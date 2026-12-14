// Why Explosions in Space Make ZERO Sound — Deep Dive 3D
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import { camera, lightRig } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import { label, pill, warning, blackout } from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }

function makeStarfield(count = 700, radius = 45) {
  const g = new THREE.Group();
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const th = (i * 2.39996) % (Math.PI * 2);
    const ph = Math.acos(1 - 2 * ((i + 0.5) / count));
    const r = radius * (0.65 + ((i * 17) % 100) / 250);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph);
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    const tint = (i % 5 === 0) ? [0.75, 0.9, 1.0] : (i % 7 === 0) ? [1.0, 0.9, 0.72] : [1, 1, 1];
    col[i * 3] = tint[0]; col[i * 3 + 1] = tint[1]; col[i * 3 + 2] = tint[2];
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.16, vertexColors: true, transparent: true, opacity: 0.92 }));
  g.add(pts);
  return g;
}

function attachHelmet(human, visorColor = '#F59E0B') {
  const grp = new THREE.Group();
  const shellMat = new THREE.MeshPhysicalMaterial({ color: '#EEF2F7', roughness: 0.28, clearcoat: 0.7 });
  const ringMat = new THREE.MeshStandardMaterial({ color: '#64748B', roughness: 0.35, metalness: 0.7 });
  const visorMat = new THREE.MeshPhysicalMaterial({
    color: visorColor, roughness: 0.12, metalness: 0.55, clearcoat: 1.0,
    transparent: true, opacity: 0.62, emissive: visorColor, emissiveIntensity: 0.18
  });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.175, 32, 24), shellMat);
  shell.position.set(0, 0.14, -0.01);
  grp.add(shell);

  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.168, 32, 24, -Math.PI * 0.38, Math.PI * 0.76, Math.PI * 0.18, Math.PI * 0.56), visorMat);
  visor.position.set(0, 0.135, 0.025);
  visor.rotation.y = Math.PI * 0.5;
  grp.add(visor);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 12, 32), ringMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, -0.01, 0);
  grp.add(collar);

  human.head.add(grp);

  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.38, 0.15), shellMat);
  pack.position.set(0, 0.31, -0.17);
  human.spine.add(pack);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.05, 0.16), new THREE.MeshStandardMaterial({ color: '#EF4444', roughness: 0.4 }));
  stripe.position.set(0, 0.39, -0.17);
  human.spine.add(stripe);

  return { grp, visor, visorMat, shell };
}

export function buildShots(E) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera(32);

  const SPACE_LOOK = { aperture: 0.0014, maxblur: 0.006, bloom: 0.65, bloomThreshold: 0.55, exposure: 1.08, vignette: 0.28, grain: 0.014 };
  const XLOOK = { aperture: 0.0015, maxblur: 0.006, bloom: 0.68, bloomThreshold: 0.35, exposure: 1.05, vignette: 0.35, grain: 0.015 };

  // ── 1. DEEP SPACE SCENE (Starfield + Exploding Star/Asteroid + Astronauts) ──
  const SP = new THREE.Scene();
  SP.environment = E.envMap; SP.environmentIntensity = 0.35;
  SP.background = new THREE.Color('#040814');
  SP.add(makeStarfield(800, 48));
  SP.add(new THREE.HemisphereLight('#90B8FF', '#080C18', 0.85));
  const spKey = new THREE.DirectionalLight('#FFF0D4', 3.4); spKey.position.set(3, 4, 4); SP.add(spKey);
  const spRim = new THREE.DirectionalLight('#4FD1E8', 2.2); spRim.position.set(-4, 2, -3); SP.add(spRim);

  // Exploding star/asteroid core + fiery shards + shockwave rings
  const blastGroup = new THREE.Group();
  blastGroup.position.set(-1.35, 1.85, -3.6);
  SP.add(blastGroup);
  const blastCoreMat = new THREE.MeshBasicMaterial({ color: '#FFF4CC' });
  const blastCore = new THREE.Mesh(new THREE.SphereGeometry(0.45, 32, 24), blastCoreMat);
  blastGroup.add(blastCore);
  const blastAuraMat = new THREE.MeshBasicMaterial({ color: '#FF6B1A', transparent: true, opacity: 0.55 });
  const blastAura = new THREE.Mesh(new THREE.SphereGeometry(0.85, 32, 24), blastAuraMat);
  blastGroup.add(blastAura);
  const shockRingMat = new THREE.MeshBasicMaterial({ color: '#FFAE42', transparent: true, opacity: 0.7, side: THREE.DoubleSide });
  const shockRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.08, 48), shockRingMat);
  blastGroup.add(shockRing);

  const blastLight = new THREE.PointLight('#FF7A2F', 18, 20, 1.2);
  blastLight.position.copy(blastGroup.position);
  SP.add(blastLight);

  const shards = [];
  const shardGeo = new THREE.DodecahedronGeometry(0.11, 0);
  const shardMat = new THREE.MeshStandardMaterial({ color: '#5A3A2E', emissive: '#FF5500', emissiveIntensity: 1.4, roughness: 0.65 });
  for (let i = 0; i < 24; i++) {
    const m = new THREE.Mesh(shardGeo, shardMat);
    const a = (i / 24) * Math.PI * 2;
    const elev = ((i % 5) - 2) * 0.35;
    m.userData = { dir: V3(Math.cos(a), elev, Math.sin(a)).normalize(), spd: 0.9 + (i % 4) * 0.45, rot: V3((i % 3) + 1, (i % 5) + 1, 2) };
    blastGroup.add(m);
    shards.push(m);
  }

  // Sleek spaceship wing/hull frame
  const ship = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.35, metalness: 0.55 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.5, metalness: 0.4 });
  const hullBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 2.2, 16), hullMat);
  hullBody.rotation.z = Math.PI / 2;
  ship.add(hullBody);
  const hullWindow = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.68), new THREE.MeshBasicMaterial({ color: '#38BDF8' }));
  hullWindow.position.set(0.35, 0.18, 0);
  ship.add(hullWindow);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.05, 1.6), trimMat);
  wing.position.set(-0.2, -0.05, 0);
  ship.add(wing);
  ship.position.set(1.05, 0.65, -2.1);
  ship.rotation.set(0.18, -0.55, 0.15);
  SP.add(ship);

  // Two astronauts in Space
  const astro1 = new Human({ skin: '#E6AE8C', shirt: '#E8EDF5', pants: '#DCE3EE', shoes: '#64748B', hair: '#231710' });
  const helm1 = attachHelmet(astro1, '#F59E0B');
  SP.add(astro1.group);

  const astro2 = new Human({ skin: '#D49472', shirt: '#E2E8F0', pants: '#CBD5E1', shoes: '#475569', hair: '#1A110B' });
  const helm2 = attachHelmet(astro2, '#38BDF8');
  SP.add(astro2.group);

  // Visor silent shockwave rings for S09
  const visorWaves = new THREE.Group();
  const vwMats = [];
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.7, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12 + i * 0.05, 0.008, 8, 36), mat);
    visorWaves.add(ring);
    vwMats.push(mat);
  }
  SP.add(visorWaves);

  // 1m^3 Vacuum Cube + lone atom for S06
  const vacCubeGroup = new THREE.Group();
  const vacEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(0.85, 0.85, 0.85)),
    new THREE.LineBasicMaterial({ color: '#4FD1E8', transparent: true, opacity: 0.75 })
  );
  vacCubeGroup.add(vacEdges);
  const loneAtom = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 20, 16),
    new THREE.MeshStandardMaterial({ color: '#FFD43B', emissive: '#FF9F1C', emissiveIntensity: 1.5, roughness: 0.2 })
  );
  vacCubeGroup.add(loneAtom);
  SP.add(vacCubeGroup);

  // Bone conduction shockwave rings for S10
  const boneRings = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.06 + i * 0.04, 0.009, 10, 32),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? '#FFD43B' : '#4FD1E8', transparent: true, opacity: 0.9 })
    );
    r.rotation.y = Math.PI / 2;
    boneRings.add(r);
  }
  SP.add(boneRings);

  // ── 2. MOLECULAR WAVE & SPLIT ATMOSPHERE SCENE ───────────────────────────
  const MOL = new THREE.Scene();
  MOL.background = new THREE.Color('#071324');
  MOL.add(new THREE.HemisphereLight('#B8E3FF', '#081220', 0.95));
  const mKey = new THREE.DirectionalLight('#FFFFFF', 2.8); mKey.position.set(2, 4, 4); MOL.add(mKey);
  MOL.add(makeStarfield(300, 35));

  // Molecule lattice for S03
  const molGroup = new THREE.Group();
  const molMatCyan = new THREE.MeshPhysicalMaterial({ color: '#4FD1E8', emissive: '#0EA5E9', emissiveIntensity: 0.55, roughness: 0.2, clearcoat: 0.8 });
  const molMatHot = new THREE.MeshPhysicalMaterial({ color: '#FFD43B', emissive: '#F59E0B', emissiveIntensity: 0.9, roughness: 0.2, clearcoat: 0.8 });
  const molSpheres = [];
  for (let ix = -4; ix <= 4; ix++) {
    for (let iy = -2; iy <= 2; iy++) {
      for (let iz = -1; iz <= 1; iz++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.068, 18, 14), molMatCyan.clone());
        const bx = ix * 0.26, by = iy * 0.26, bz = iz * 0.26;
        s.position.set(bx, by, bz);
        s.userData = { bx, by, bz, ix, iy, iz };
        molGroup.add(s);
        molSpheres.push(s);
      }
    }
  }
  MOL.add(molGroup);

  // Split stage (Earth Air left vs Vacuum right) for S04
  const splitGroup = new THREE.Group();
  const divider = new THREE.Mesh(new THREE.PlaneGeometry(0.025, 3.2), new THREE.MeshBasicMaterial({ color: '#FFFFFF', side: THREE.DoubleSide }));
  splitGroup.add(divider);
  const airPanel = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.2), new THREE.MeshBasicMaterial({ color: '#0B3556', transparent: true, opacity: 0.45 }));
  airPanel.position.set(-1.32, 0, -0.8);
  splitGroup.add(airPanel);
  const airDots = [];
  for (let i = 0; i < 64; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), molMatCyan);
    const bx = -1.25 + ((i * 37) % 100) / 100 * 1.15;
    const by = -1.0 + ((i * 53) % 100) / 100 * 2.0;
    const bz = -0.3 + ((i * 19) % 100) / 100 * 0.6;
    d.position.set(bx, by, bz);
    d.userData = { bx, by, bz, ph: i * 0.7 };
    splitGroup.add(d);
    airDots.push(d);
  }
  const vacAtom = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), molMatHot);
  vacAtom.position.set(0.65, 0.1, 0);
  splitGroup.add(vacAtom);
  MOL.add(splitGroup);

  // ── 3. X-RAY EARDRUM & VOCAL CORDS STAGE ─────────────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88', hair: '#261A12' });
  const xmat = SETS.xrayMaterial('#4FD1E8', 0.95);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // Translucent skull + vibrating eardrum membrane for S05
  const earGroup = new THREE.Group();
  const headGhost = new THREE.Mesh(new THREE.SphereGeometry(0.135, 32, 24), SETS.xrayMaterial('#4FD1E8', 1.1));
  headGhost.scale.set(0.88, 1.08, 0.96);
  earGroup.add(headGhost);
  const canal = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.11, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#38BDF8', transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
  canal.rotation.z = Math.PI / 2;
  canal.position.set(0.07, 0, 0);
  earGroup.add(canal);
  const eardrumMat = new THREE.MeshPhysicalMaterial({ color: '#FF6B8B', emissive: '#E11D48', emissiveIntensity: 0.65, roughness: 0.25, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
  const eardrum = new THREE.Mesh(new THREE.CircleGeometry(0.036, 32), eardrumMat);
  eardrum.rotation.y = Math.PI / 2;
  eardrum.position.set(0.015, 0, 0);
  earGroup.add(eardrum);
  const earWaves = [];
  for (let i = 0; i < 4; i++) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.0035, 8, 24), new THREE.MeshBasicMaterial({ color: '#FFD43B', transparent: true, opacity: 0.8 }));
    w.rotation.y = Math.PI / 2;
    earGroup.add(w);
    earWaves.push(w);
  }
  earGroup.position.set(0, 1.68, 0);
  X.scene.add(earGroup);

  // Glowing vocal cords + fizzling wave rings for S07
  const vocalGroup = new THREE.Group();
  const vCordMat = new THREE.MeshBasicMaterial({ color: '#FFD43B' });
  const vCordL = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.036, 6, 12), vCordMat);
  const vCordR = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.036, 6, 12), vCordMat);
  vCordL.rotation.x = Math.PI / 2; vCordR.rotation.x = Math.PI / 2;
  vCordL.position.set(-0.012, 0, 0); vCordR.position.set(0.012, 0, 0);
  vocalGroup.add(vCordL, vCordR);
  const mouthWaves = [];
  for (let i = 0; i < 3; i++) {
    const mw = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.004, 8, 24), new THREE.MeshBasicMaterial({ color: '#EF4444', transparent: true, opacity: 0.8 }));
    vocalGroup.add(mw);
    mouthWaves.push(mw);
  }
  vocalGroup.position.set(0, 1.54, 0.02);
  X.scene.add(vocalGroup);

  function resetAll() {
    astro1.group.visible = false; astro1.group.position.set(0, 0, 0); astro1.group.rotation.set(0, 0, 0); astro1.pose({});
    astro2.group.visible = false; astro2.group.position.set(0, 0, 0); astro2.group.rotation.set(0, 0, 0); astro2.pose({});
    blastGroup.visible = false; blastLight.intensity = 0; ship.visible = false;
    visorWaves.visible = false; vacCubeGroup.visible = false; boneRings.visible = false;
    molGroup.visible = false; splitGroup.visible = false;
    xh.group.visible = false; xh.pose({}); I.lungs.forEach((l) => l.scale.setScalar(1));
    earGroup.visible = false; vocalGroup.visible = false;
  }

  function updateBlast(lt, speed = 1) {
    blastGroup.visible = true;
    blastLight.intensity = 18 + Math.sin(lt * 14) * 5;
    const pulse = 1 + lt * 0.45 * speed;
    blastCore.scale.setScalar(0.95 + Math.sin(lt * 18) * 0.12);
    blastAura.scale.setScalar(pulse * 1.15);
    blastAuraMat.opacity = clamp(0.65 - lt * 0.08, 0.2, 0.7);
    shockRing.scale.setScalar(0.7 + ((lt * 1.1) % 1.8) * 1.7);
    shockRingMat.opacity = clamp(1 - ((lt * 1.1) % 1.8) / 1.8, 0, 0.85);
    shockRing.lookAt(cam.position);
    shards.forEach((s) => {
      const dist = 0.45 + lt * s.userData.spd * speed;
      s.position.copy(s.userData.dir).multiplyScalar(dist);
      s.rotation.set(lt * s.userData.rot.x, lt * s.userData.rot.y, lt * s.userData.rot.z);
    });
  }

  // ── S01 · HOOK: Star explodes right beside spaceship in dead silence ───────
  {
    const st = cut(0);
    add({ id: 'S01', at: st, note: 'star explodes beside spaceship in silence', draw(lt, d, t, blit) {
      resetAll();
      ship.visible = true;
      ship.position.set(0.88, 1.05, -1.9);
      astro1.group.visible = true;
      astro1.group.position.set(0.18, 0.0, -0.3);
      astro1.group.rotation.set(0.06, -0.35, -0.05);
      astro1.pose({ head: [-6, -24, 0], spine: [4, -10, 0], shL: [35, 10, 18], elL: 45, shR: [20, -10, 16], elR: 35, lid: -0.25, look: [-18, 0] });
      blastGroup.position.set(-1.15, 1.88, -3.1);
      blastLight.position.copy(blastGroup.position);
      updateBlast(lt + 0.35, 0.9);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.45, 1.62, 1.35), V3(0.15, 1.56, 0.65), k));
      cam.lookAt(-0.15, 1.55, -1.2);
      E.render(SP, cam, { ...SPACE_LOOK, focus: cam.position.distanceTo(V3(0.18, 1.52, -0.3)) });
      blit();
      pill('0 dB · SPACE VACUUM', W / 2, 290, lerp(0.88, 1, eo(seg(lt, 0, 0.25))), '#FFD43B', 'rgba(8,12,24,0.86)', 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'pop', { gain: 0.7 });
  }

  // ── S02 · SILENT FRAGMENTS: Burning asteroid debris tumbles past helmet ──
  {
    const st = cut(0) + (mid(0) - cut(0)); // strictly mid(0)
    add({ id: 'S02', at: mid(0), note: 'burning debris in dead silence', draw(lt, d, t, blit) {
      resetAll();
      astro1.group.visible = true;
      astro1.group.position.set(0.15, -0.05, 0);
      astro1.group.rotation.set(0, -0.2, 0);
      astro1.pose({ head: [4, -12, 4], shL: [50, 0, 22], elL: 65, shR: [40, 0, 18], elR: 50, lid: -0.15 });
      blastGroup.position.set(-0.75, 1.72, -1.6);
      blastLight.position.copy(blastGroup.position);
      updateBlast(lt + 1.2, 1.4);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(-0.32, 1.74, 0.72), V3(0.28, 1.66, 0.56), k));
      cam.lookAt(0.05, 1.64, -0.2);
      E.render(SP, cam, { ...SPACE_LOOK, focus: cam.position.distanceTo(V3(0.1, 1.66, 0)) });
      blit();
      pill('0.000 dB · NO AIR', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FF6B6B', 'rgba(8,12,24,0.86)', 54);
    } });
    cue(mid(0), 'slam', { gain: 0.5 }); cue(mid(0) + 0.15, 'whoosh');
  }

  // ── S03 · ATOMS BUMPING: Molecular collision wave chain ──────────────────
  {
    const st = cut(1);
    add({ id: 'S03', at: st, note: 'sound is atoms slamming neighbors', draw(lt, d, t, blit) {
      resetAll();
      molGroup.visible = true;
      const waveX = lerp(-1.3, 1.3, (lt * 0.95) % 1);
      molSpheres.forEach((s) => {
        const dist = Math.abs(s.userData.bx - waveX);
        const hit = clamp(1 - dist / 0.42, 0, 1);
        const push = Math.sin(hit * Math.PI) * 0.16;
        s.position.set(s.userData.bx + push, s.userData.by + Math.sin(lt * 8 + s.userData.ix) * 0.015, s.userData.bz);
        s.material.color.set(hit > 0.35 ? '#FFD43B' : '#4FD1E8');
        s.material.emissive.set(hit > 0.35 ? '#F59E0B' : '#0EA5E9');
        s.material.emissiveIntensity = 0.45 + hit * 1.4;
        s.scale.setScalar(1 + hit * 0.32);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(-0.35, 0.28, 2.35), V3(0.35, 0.12, 1.75), k));
      cam.lookAt(0, 0, 0);
      E.render(MOL, cam, { ...XLOOK, focus: cam.position.length() });
      blit();
      pill('SOUND = ATOM COLLISIONS', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFD43B', 'rgba(6,14,28,0.88)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.45, 'tock'); cue(st + 0.9, 'tock'); cue(st + 1.35, 'pop');
  }

  // ── S04 · SPLIT STAGE: Earth Air Wave vs Space Vacuum Void ───────────────
  {
    const st = cut(2);
    add({ id: 'S04', at: st, note: 'split earth air vs space vacuum', draw(lt, d, t, blit) {
      resetAll();
      splitGroup.visible = true;
      airDots.forEach((dot) => {
        const w = Math.sin(lt * 10 - dot.userData.bx * 6 + dot.userData.ph);
        dot.position.set(dot.userData.bx + w * 0.055, dot.userData.by + Math.cos(lt * 5 + dot.userData.ph) * 0.02, dot.userData.bz);
      });
      vacAtom.position.set(0.65 + Math.sin(lt * 0.8) * 0.08, 0.1 + Math.cos(lt * 0.6) * 0.06, 0);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0, 0.05, 3.1), V3(0, 0, 2.65), k));
      cam.lookAt(0, 0, 0);
      E.render(MOL, cam, { ...XLOOK, aperture: 0.0008, focus: 2.8 });
      blit();
      pill('EARTH AIR vs SPACE VOID', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FFFFFF', 'rgba(6,14,28,0.88)', 52);
      label('AIR MOLECULES', 260, 540, 320, 760, eob(seg(lt, 0.15, 0.4)));
      label('EMPTY VACUUM', 820, 540, 760, 760, eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'slide'); cue(st + 0.35, 'pop');
  }

  // ── S05 · EARDRUM VIBRATION: X-ray translucent head & tympanic membrane ──
  {
    const st = mid(2);
    add({ id: 'S05', at: st, note: 'xray eardrum vibrating under air wave', draw(lt, d, t, blit) {
      resetAll();
      earGroup.visible = true;
      earGroup.position.set(0, 1.65, 0);
      const vib = Math.sin(lt * 42) * 0.012;
      eardrum.position.x = 0.015 + vib;
      eardrum.scale.setScalar(1 + Math.sin(lt * 42) * 0.12);
      earWaves.forEach((w, idx) => {
        const ph = (lt * 2.4 + idx * 0.25) % 1;
        w.position.set(lerp(0.28, 0.02, ph), 0, 0);
        w.scale.setScalar(lerp(1.4, 0.85, ph));
        w.material.opacity = Math.sin(ph * Math.PI) * 0.9;
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.72, 0.56), V3(0.22, 1.67, 0.36), k));
      cam.lookAt(0.02, 1.65, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0.02, 1.65, 0)) });
      blit();
      pill('PRESSURE WAVES SHAKE EARDRUM', W / 2, 290, eob(seg(lt, 0, 0.25)), '#4FD1E8', 'rgba(8,14,26,0.88)', 48);
      const sp = screen(V3(0.02, 1.65, 0), cam);
      label('EARDRUM', 290, 560, sp[0], sp[1], eob(seg(lt, 0.15, 0.4)));
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'boing');
  }

  // ── S06 · VACUUM DENSITY: 1 Atom per Cubic Meter ─────────────────────────
  {
    const st = cut(3);
    add({ id: 'S06', at: st, note: '1 atom per cubic meter vacuum cube', draw(lt, d, t, blit) {
      resetAll();
      vacCubeGroup.visible = true;
      vacCubeGroup.position.set(0, 1.4, 0);
      vacCubeGroup.rotation.set(0.22 + lt * 0.25, 0.45 + lt * 0.45, 0);
      loneAtom.position.set(Math.sin(lt * 1.1) * 0.18, Math.cos(lt * 0.9) * 0.16, Math.sin(lt * 0.7) * 0.14);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.25, 1.55, 2.55), V3(-0.15, 1.48, 1.95), k));
      cam.lookAt(0, 1.4, 0);
      E.render(SP, cam, { ...SPACE_LOOK, focus: cam.position.distanceTo(V3(0, 1.4, 0)) });
      blit();
      pill('~1 ATOM PER CUBIC METER', W / 2, 290, eob(seg(lt, 0, 0.25)), '#4FD1E8', 'rgba(8,12,24,0.86)', 52);
      const ap = screen(loneAtom.getWorldPosition(V3(0, 0, 0)), cam);
      label('1 ATOM', 260, 550, ap[0], ap[1], eob(seg(lt, 0.2, 0.5)));
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'plop');
  }

  // ── S07 · VOCAL CORDS & LUNGS: Vibrating in X-ray, Waves Fizzling Out ────
  {
    const st = cut(4);
    add({ id: 'S07', at: st, note: 'xray vocal cords vibrate waves fizzle', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#4FD1E8');
      xh.pose({ head: [-5, 15, 0], spine: [3, 0, 0], shL: [15, 0, 10], elL: 20, shR: [15, 0, 10], elR: 20, lid: -0.2 });
      const breath = 1 + Math.sin(lt * 5) * 0.08;
      I.lungs.forEach((l) => l.scale.set(breath, breath, breath));
      vocalGroup.visible = true;
      const vib = Math.sin(lt * 55) * 0.005;
      vCordL.position.x = -0.011 + vib;
      vCordR.position.x = 0.011 - vib;
      mouthWaves.forEach((mw, idx) => {
        const ph = (lt * 1.8 + idx * 0.33) % 1;
        mw.position.set(0, 0.09, 0.14 + ph * 0.26);
        mw.scale.setScalar(1 + ph * 1.4);
        mw.material.opacity = clamp((1 - ph) * 0.85, 0, 1);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.45, 1.62, 1.05), V3(0.28, 1.56, 0.68), k));
      cam.lookAt(0, 1.52, 0.04);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.52, 0.04)) });
      blit();
      pill('LUNGS PUSH · 0 SOUND CARRIERS', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FF6B6B', 'rgba(8,14,26,0.88)', 48);
      const vp = screen(V3(0, 1.54, 0.02), cam);
      label('VOCAL CORDS', 260, 560, vp[0], vp[1], eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'inhale'); cue(st + 0.5, 'pop');
  }

  // ── S08 · BLINDING LIGHT FLASH: Supernova illuminates helmet visor ───────
  {
    const st = cut(5);
    add({ id: 'S08', at: st, note: 'blinding supernova flash on helmet', draw(lt, d, t, blit) {
      resetAll();
      astro1.group.visible = true;
      astro1.group.position.set(0, 0, 0);
      astro1.pose({ head: [6, -15, 4], spine: [-6, -10, 0], shL: [95, -18, 22], elL: 92, shR: [25, 0, 16], elR: 35, lid: 0.75 });
      blastGroup.position.set(-0.9, 1.85, -1.7);
      blastLight.position.copy(blastGroup.position);
      updateBlast(lt + 0.1, 1.2);
      blastLight.intensity = 28 + Math.sin(lt * 25) * 10;

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.25, 1.72, 0.78), V3(0.08, 1.68, 0.48), k));
      cam.lookAt(0, 1.66, 0);
      E.render(SP, cam, { ...SPACE_LOOK, bloom: 0.95, exposure: 1.2 + Math.sin(lt * 12) * 0.12, focus: cam.position.distanceTo(V3(0, 1.66, 0)) });
      blit();
      pill('BLINDING FLASHES · SILENCE', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FFD43B', 'rgba(8,12,24,0.86)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.2, 'sparkle');
  }

  // ── S09 · VISOR SHOCKWAVE VANISHES: Wave hits visor and dies ─────────────
  {
    const st = mid(5);
    add({ id: 'S09', at: st, note: 'shockwave silently vanishes on visor', draw(lt, d, t, blit) {
      resetAll();
      astro1.group.visible = true;
      astro1.pose({ head: [2, 18, 0], shL: [20, 0, 12], elL: 25, shR: [20, 0, 12], elR: 25, lid: -0.15 });
      visorWaves.visible = true;
      visorWaves.position.set(0.03, 1.68, 0.18);
      visorWaves.rotation.y = 0.25;
      visorWaves.children.forEach((ring, idx) => {
        const ph = (lt * 2.2 + idx * 0.25) % 1;
        ring.position.z = lerp(0.45, 0.0, ph);
        ring.scale.setScalar(lerp(1.7, 0.7, ph));
        vwMats[idx].opacity = clamp((1 - ph) * 0.85, 0, 0.9);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.38, 1.72, 0.65), V3(0.24, 1.69, 0.44), k));
      cam.lookAt(0.02, 1.68, 0.06);
      E.render(SP, cam, { ...SPACE_LOOK, focus: cam.position.distanceTo(V3(0.02, 1.68, 0.06)) });
      blit();
      pill('0 VIBRATION ON VISOR', W / 2, 290, eob(seg(lt, 0, 0.22)), '#4FD1E8', 'rgba(8,12,24,0.86)', 52);
    } });
    cue(st, 'slide'); cue(st + 0.25, 'thud', { gain: 0.45 });
  }

  // ── S10 · TOUCHING HELMETS: Skull Bone-Conduction Shockwave ────────────────
  {
    const st = cut(6);
    add({ id: 'S10', at: st, note: 'two helmets touching skull bone conduction', draw(lt, d, t, blit) {
      resetAll();
      astro1.group.visible = true;
      astro2.group.visible = true;
      const touchK = eo(seg(lt, 0, 0.45));
      const gap = lerp(0.44, 0.31, touchK);
      astro1.group.position.set(-gap, 0, 0);
      astro1.group.rotation.y = Math.PI * 0.44;
      astro1.pose({ head: [4, 0, 0], spine: [10, 0, 0], shL: [45, 10, 12], elL: 55, shR: [45, -10, 12], elR: 55, lid: -0.2 });

      astro2.group.position.set(gap, 0, 0);
      astro2.group.rotation.y = -Math.PI * 0.44;
      astro2.pose({ head: [4, 0, 0], spine: [10, 0, 0], shL: [45, 10, 12], elL: 55, shR: [45, -10, 12], elR: 55, lid: -0.2 });

      boneRings.visible = touchK > 0.7;
      boneRings.position.set(0, 1.68, 0.02);
      boneRings.children.forEach((r, idx) => {
        const ph = (lt * 2.5 + idx * 0.25) % 1;
        r.position.x = (idx % 2 === 0 ? -1 : 1) * ph * 0.28;
        r.scale.setScalar(0.8 + ph * 1.4);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0, 1.72, 1.45), V3(0, 1.69, 0.92), k));
      cam.lookAt(0, 1.66, 0);
      E.render(SP, cam, { ...SPACE_LOOK, focus: cam.position.distanceTo(V3(0, 1.66, 0)) });
      blit();
      pill('BONE CONDUCTION: AUDIBLE!', W / 2, 290, eob(seg(lt, 0.1, 0.35)), '#FFD43B', 'rgba(8,12,24,0.88)', 52);
      label('SKULL CONDUCTION', W / 2, 540, W / 2, 880, eob(seg(lt, 0.35, 0.65)));
    } });
    cue(st + 0.35, 'thud'); cue(st + 0.55, 'sparkle'); cue(st + 0.9, 'pop');
  }

  // ── S11 · OUTRO: Massive silent explosion behind lone floating astronaut ──
  {
    const st = cut(7);
    add({ id: 'S11', at: st, note: 'deadliest cosmic explosions in total silence', draw(lt, d, t, blit) {
      resetAll();
      astro1.group.visible = true;
      astro1.group.position.set(0.25, -0.05 + Math.sin(lt * 1.2) * 0.04, 0.15);
      astro1.group.rotation.set(-0.08, -0.3, 0.08);
      astro1.pose({ head: [-6, -15, 0], spine: [-4, 0, 0], shL: [25, 0, 22], elL: 30, shR: [20, 0, 18], elR: 25, lid: -0.1 });
      ship.visible = true;
      ship.position.set(1.35, 0.95, -2.5);
      blastGroup.position.set(-0.95, 1.85, -3.2);
      blastLight.position.copy(blastGroup.position);
      updateBlast(lt + 1.8, 1.1);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.2, 1.56, 1.1), V3(0.1, 1.58, 1.95), k));
      cam.lookAt(0, 1.48, -0.6);
      E.render(SP, cam, { ...SPACE_LOOK, focus: cam.position.distanceTo(V3(0.2, 1.45, 0)) });
      blit();
      pill('TOTAL COSMIC SILENCE', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFFFFF', 'rgba(8,12,24,0.88)', 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'thud', { gain: 0.6 });
  }

  return { shots: S, cues: CUES };
}
