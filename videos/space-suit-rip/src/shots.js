// What Happens If Your Spacesuit Rips in Space? — Deep Dive 3D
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

function makeStarfield(count = 700, radius = 50) {
  const g = new THREE.Group();
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const th = (i * 2.39996) % (Math.PI * 2);
    const ph = Math.acos(1 - 2 * ((i + 0.5) / count));
    const r = radius * (0.7 + ((i * 17) % 100) / 300);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph);
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: '#E2E8F0', size: 0.16, transparent: true, opacity: 0.9 })));
  return g;
}

export function buildShots(E) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera(32);

  const ORBIT_LOOK = { aperture: 0.0014, maxblur: 0.006, bloom: 0.58, bloomThreshold: 0.55, exposure: 1.08, vignette: 0.25, grain: 0.014 };
  const XLOOK = { aperture: 0.0014, maxblur: 0.006, bloom: 0.72, bloomThreshold: 0.35, exposure: 1.08, vignette: 0.35, grain: 0.015 };
  const VES_LOOK = { aperture: 0.0022, maxblur: 0.008, bloom: 0.55, bloomThreshold: 0.45, exposure: 1.05, vignette: 0.4, grain: 0.015 };

  // ── 1. LOW EARTH ORBIT SCENE ────────────────────────────────────────────
  const ORB = new THREE.Scene();
  ORB.environment = E.envMap; ORB.environmentIntensity = 0.4;
  ORB.background = new THREE.Color('#030712');
  ORB.add(makeStarfield(850, 52));
  ORB.add(new THREE.HemisphereLight('#93C5FD', '#0A1020', 0.85));
  const sunKey = new THREE.DirectionalLight('#FFF6E5', 3.6); sunKey.position.set(4, 5, 4); ORB.add(sunKey);
  const earthRim = new THREE.DirectionalLight('#38BDF8', 2.4); earthRim.position.set(-2, -4, -2); ORB.add(earthRim);

  // Glowing curved Earth limb below astronaut
  const earthGroup = new THREE.Group();
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(14, 64, 48),
    new THREE.MeshStandardMaterial({ color: '#0369A1', emissive: '#075985', emissiveIntensity: 0.35, roughness: 0.65 })
  );
  earthGroup.add(earth);
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(14.32, 64, 48),
    new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.28, side: THREE.BackSide })
  );
  earthGroup.add(atmo);
  earthGroup.position.set(0, -14.2, -5.5);
  ORB.add(earthGroup);

  // Suited Astronaut
  const astro = new Human({ skin: '#E5AA88', shirt: '#E8EDF5', pants: '#D9E2EC', shoes: '#64748B', hair: '#241710' });
  const shellMat = new THREE.MeshPhysicalMaterial({ color: '#EEF2F7', roughness: 0.28, clearcoat: 0.7 });
  const visorMat = new THREE.MeshPhysicalMaterial({ color: '#38BDF8', roughness: 0.1, metalness: 0.3, transparent: true, opacity: 0.36, clearcoat: 1 });
  const helmShell = new THREE.Mesh(new THREE.SphereGeometry(0.175, 28, 22), shellMat);
  helmShell.position.set(0, 0.14, -0.015);
  const helmVisor = new THREE.Mesh(new THREE.SphereGeometry(0.168, 28, 22, -Math.PI * 0.4, Math.PI * 0.8, Math.PI * 0.16, Math.PI * 0.6), visorMat);
  helmVisor.position.set(0, 0.135, 0.025);
  helmVisor.rotation.y = Math.PI * 0.5;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 12, 32), new THREE.MeshStandardMaterial({ color: '#64748B', metalness: 0.7, roughness: 0.3 }));
  collar.rotation.x = Math.PI / 2;
  astro.head.add(helmShell, helmVisor, collar);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.38, 0.15), shellMat);
  pack.position.set(0, 0.31, -0.17);
  astro.spine.add(pack);

  // Rip slash + hissing pressurized vapor particles on left forearm
  const ripSlash = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.018, 0.06), new THREE.MeshBasicMaterial({ color: '#EF4444' }));
  ripSlash.position.set(0, -0.16, 0.028);
  astro.arm.L.el.add(ripSlash);

  const hissGroup = new THREE.Group();
  const hissMat = new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.75 });
  const hissDrops = [];
  for (let i = 0; i < 26; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), hissMat);
    p.userData = { ph: i / 26, spreadX: ((i % 5) - 2) * 0.06, spreadY: ((i % 7) - 3) * 0.05 };
    hissGroup.add(p);
    hissDrops.push(p);
  }
  astro.arm.L.el.add(hissGroup);
  hissGroup.position.set(0, -0.16, 0.03);
  ORB.add(astro.group);

  // Infrared heat waves for S10
  const heatRings = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.28 + i * 0.12, 0.008, 8, 32),
      new THREE.MeshBasicMaterial({ color: '#F97316', transparent: true, opacity: 0.45 })
    );
    heatRings.add(r);
  }
  heatRings.position.set(0, 1.35, 0);
  ORB.add(heatRings);

  // ── 2. X-RAY STAGE: Lungs, Alveoli, Boiling Tongue, Ebullism Swelling ───
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88', hair: '#241710' });
  const xmat = SETS.xrayMaterial('#4FD1E8', 0.92);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // Oxygen droplets escaping upward out of lungs (S03)
  const o2EscGroup = new THREE.Group();
  const o2Mat = new THREE.MeshBasicMaterial({ color: '#38BDF8' });
  const o2Dots = [];
  for (let i = 0; i < 24; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), o2Mat);
    d.userData = { x: ((i % 5) - 2) * 0.025, ph: i / 24 };
    o2EscGroup.add(d);
    o2Dots.push(d);
  }
  X.scene.add(o2EscGroup);

  // Ruptured Alveoli cluster (S05)
  const alvGroup = new THREE.Group();
  const alvMat = new THREE.MeshPhysicalMaterial({ color: '#FB7185', emissive: '#E11D48', emissiveIntensity: 0.45, roughness: 0.3, transparent: true, opacity: 0.88 });
  const alvSpheres = [];
  for (let i = 0; i < 16; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 16), alvMat);
    const a = (i / 16) * Math.PI * 2;
    const bx = Math.cos(a) * (0.14 + (i % 2) * 0.1), by = ((i % 4) - 1.5) * 0.11, bz = Math.sin(a) * 0.12;
    s.position.set(bx, by, bz);
    s.userData = { bx, by, bz, dir: V3(bx, by, bz).normalize() };
    alvGroup.add(s);
    alvSpheres.push(s);
  }
  alvGroup.position.set(0, 1.35, 0);
  X.scene.add(alvGroup);

  // Boiling saliva on tongue stage (S06)
  const tongueGroup = new THREE.Group();
  const tongue = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.055, 0.1, 8, 16),
    new THREE.MeshPhysicalMaterial({ color: '#F43F5E', emissive: '#BE123C', emissiveIntensity: 0.25, roughness: 0.25, clearcoat: 0.9 })
  );
  tongue.rotation.x = Math.PI / 2;
  tongue.scale.set(1.25, 1.0, 0.48);
  tongueGroup.add(tongue);
  const boilDrops = [];
  const boilMat = new THREE.MeshPhysicalMaterial({ color: '#BAE6FD', emissive: '#38BDF8', emissiveIntensity: 0.8, roughness: 0.1, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 24; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), boilMat);
    b.userData = { bx: ((i % 5) - 2) * 0.025, bz: ((i % 4) - 1.5) * 0.032, ph: (i * 0.19) % 1 };
    tongueGroup.add(b);
    boilDrops.push(b);
  }
  tongueGroup.position.set(0, 1.66, 0.08);
  X.scene.add(tongueGroup);

  // Ebullism nitrogen bubbles inside bloated limbs (S07)
  const n2Group = new THREE.Group();
  const n2Dots = [];
  for (let i = 0; i < 36; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), boilMat);
    b.userData = { x: ((i % 7) - 3) * 0.09, y: 0.55 + (i % 9) * 0.12, z: ((i % 3) - 1) * 0.06, ph: (i * 0.13) % 1 };
    n2Group.add(b);
    n2Dots.push(b);
  }
  X.scene.add(n2Group);

  // ── 3. MACRO BLOOD VESSEL (SETS.vessel) ─────────────────────────────────
  const V = SETS.vessel(E);

  function resetAll() {
    astro.group.position.set(0, 0, 0); astro.group.rotation.set(0, 0, 0); astro.pose({});
    ripSlash.visible = true; hissGroup.visible = false; heatRings.visible = false;
    xh.group.visible = false; xh.pose({});
    xh.arm.L.sh.scale.setScalar(1); xh.arm.R.sh.scale.setScalar(1);
    xh.leg.L.hip.scale.setScalar(1); xh.leg.R.hip.scale.setScalar(1);
    xh.spine.scale.setScalar(1);
    xmat.uniforms.uCol.value.set('#4FD1E8');
    I.lungs.forEach((l) => l.scale.setScalar(1));
    I.heart.scale.setScalar(1);
    o2EscGroup.visible = false; alvGroup.visible = false;
    tongueGroup.visible = false; n2Group.visible = false;
  }

  function updateHiss(lt) {
    hissGroup.visible = true;
    hissDrops.forEach((p) => {
      const ph = (lt * 2.4 + p.userData.ph) % 1;
      p.position.set(p.userData.spreadX * ph, p.userData.spreadY * ph, ph * 0.55);
      p.scale.setScalar(0.5 + ph * 1.4);
    });
  }

  // ── S01 · HOOK: Astronaut above Earth limb, suit rips open ───────────────
  {
    const st = cut(0);
    add({ id: 'S01', at: st, note: 'spacesuit tears above Earth limb', draw(lt, d, t, blit) {
      resetAll();
      astro.group.position.set(0, Math.sin(lt * 1.6) * 0.04, 0);
      astro.group.rotation.set(0.08, -0.25, -0.06);
      astro.pose({ head: [4, -15, 0], spine: [6, 0, 0], shL: [52, -10, 22], elL: 58, shR: [25, 0, 18], elR: 35, lid: -0.28 });
      updateHiss(lt);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.42, 1.56, 2.05), V3(0.18, 1.45, 1.15), k));
      cam.lookAt(0, 1.38, 0);
      E.render(ORB, cam, { ...ORBIT_LOOK, focus: cam.position.distanceTo(V3(0, 1.38, 0)) });
      blit();
      pill('SUIT RIPS IN OPEN SPACE', W / 2, 290, lerp(0.88, 1, eo(seg(lt, 0, 0.22))), '#FF4D5A', 'rgba(6,10,22,0.88)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'zip');
  }

  // ── S02 · HISSING PRESSURE LEAK: Torn wrist/forearm seal ─────────────────
  {
    const st = mid(0);
    add({ id: 'S02', at: st, note: 'hissing particles from torn suit', draw(lt, d, t, blit) {
      resetAll();
      astro.group.rotation.set(0.05, 0.15, 0);
      astro.pose({ head: [8, -22, 0], shL: [65, 15, 18], elL: 68, shR: [25, 0, 16], elR: 30, lid: -0.2 });
      updateHiss(lt);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(-0.32, 1.48, 0.92), V3(-0.18, 1.42, 0.62), k));
      cam.lookAt(-0.18, 1.35, 0.18);
      E.render(ORB, cam, { ...ORBIT_LOOK, focus: 0.68 });
      blit();
      pill("YOU DON'T EXPLODE", W / 2, 290, eob(seg(lt, 0, 0.22)), '#FFD43B', 'rgba(6,10,22,0.88)', 54);
      const rp = screen(ripSlash.getWorldPosition(V3(0, 0, 0)), cam);
      label('PRESSURE LEAK', 780, 560, rp[0], rp[1], eob(seg(lt, 0.15, 0.4)));
    } });
    cue(st, 'sizzle', { dur: 1.4 }); cue(st + 0.3, 'pop');
  }

  // ── S03 · OXYGEN RIPPED FROM LUNGS: X-ray lungs rapidly decompressing ────
  {
    const st = cut(1);
    add({ id: 'S03', at: st, note: 'xray lungs decompressing oxygen ripped out', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      const def = lerp(1.15, 0.52, eo(lt / d));
      I.lungs.forEach((l) => l.scale.set(def, def, def));
      o2EscGroup.visible = true;
      o2Dots.forEach((dot) => {
        const ph = (lt * 2.2 + dot.userData.ph) % 1;
        dot.position.set(dot.userData.x * (1 - ph * 0.5), lerp(1.32, 1.78, ph), lerp(0, 0.18, ph));
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.5, 1.18), V3(0.14, 1.45, 0.72), k));
      cam.lookAt(0, 1.4, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.4, 0)) });
      blit();
      pill('O₂ RIPPED IN MILLISECONDS', W / 2, 290, eob(seg(lt, 0, 0.22)), '#38BDF8', 'rgba(8,14,26,0.88)', 50);
      label('DECOMPRESSING LUNGS', 280, 550, 520, 920, eob(seg(lt, 0.15, 0.4)));
    } });
    cue(st, 'inhale'); cue(st + 0.25, 'whoosh');
  }

  // ── S04 · HOLDING BREATH EXPANDS LUNGS: Danger pressure buildup ──────────
  {
    const st = cut(2);
    add({ id: 'S04', at: st, note: 'holding breath over-expands lungs', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#EF4444');
      const sw = lerp(1.0, 1.48, eo(lt / d));
      I.lungs.forEach((l) => l.scale.set(sw, sw * 1.08, sw));
      xh.pose({ head: [8, 0, 0], shL: [35, 0, 16], elL: 55, shR: [35, 0, 16], elR: 55, lid: -0.25 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.28, 1.44, 0.96), V3(0.12, 1.38, 0.62), k));
      cam.lookAt(0, 1.36, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.36, 0)) });
      blit();
      pill("DON'T HOLD YOUR BREATH", W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(20,6,10,0.88)', 50);
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'heartbeat');
  }

  // ── S05 · RUPTURED ALVEOLI: Macro lung tissue tearing open ───────────────
  {
    const st = mid(2);
    add({ id: 'S05', at: st, note: 'macro ruptured alveoli lung tissue', draw(lt, d, t, blit) {
      resetAll();
      alvGroup.visible = true;
      const tear = eo(seg(lt, 0.1, d * 0.85));
      alvSpheres.forEach((s, i) => {
        s.position.copy(V3(s.userData.bx, s.userData.by, s.userData.bz)).addScaledVector(s.userData.dir, tear * 0.22);
        s.scale.setScalar(1 + Math.sin(lt * 12 + i) * 0.08);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.22, 1.42, 0.92), V3(0.08, 1.36, 0.65), k));
      cam.lookAt(0, 1.35, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.35, 0)) });
      blit();
      pill('ALVEOLI RUPTURE OPEN', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF3B4E', 'rgba(20,6,10,0.9)', 52);
      warning(W / 2, 1140, 0.68 * eob(seg(lt, 0.15, 0.4)));
    } });
    cue(st, 'slam'); cue(st + 0.2, 'pop');
  }

  // ── S06 · BOILING SALIVA ON TONGUE: Bubbles off tongue at body heat ──────
  {
    const st = cut(3);
    add({ id: 'S06', at: st, note: 'saliva boiling on tongue at body heat', draw(lt, d, t, blit) {
      resetAll();
      tongueGroup.visible = true;
      boilDrops.forEach((b) => {
        const ph = (lt * 2.0 + b.userData.ph) % 1;
        b.position.set(b.userData.bx, 0.03 + ph * 0.18, b.userData.bz);
        b.scale.setScalar(lerp(0.6, 1.5, Math.sin(ph * Math.PI)));
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.22, 1.76, 0.56), V3(0.12, 1.72, 0.4), k));
      cam.lookAt(0, 1.67, 0.08);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.67, 0.08)) });
      blit();
      pill('SALIVA BOILS AT 37°C', W / 2, 290, eob(seg(lt, 0, 0.22)), '#38BDF8', 'rgba(8,14,26,0.88)', 52);
      label('VACUUM EBULLITION', 760, 560, 540, 920, eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'bubbles', { dur: 1.8 }); cue(st + 0.35, 'sizzle');
  }

  // ── S07 · EBULLISM 2x LIMB EXPANSION: Nitrogen swells soft tissue ────────
  {
    const st = cut(4);
    add({ id: 'S07', at: st, note: 'ebullism swells body 2x bigger', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#38BDF8');
      const sw = lerp(1.0, 1.65, eo(lt / d));
      xh.arm.L.sh.scale.set(sw, 1.0, sw);
      xh.arm.R.sh.scale.set(sw, 1.0, sw);
      xh.leg.L.hip.scale.set(sw * 0.85, 1.0, sw * 0.85);
      xh.leg.R.hip.scale.set(sw * 0.85, 1.0, sw * 0.85);
      xh.spine.scale.set(lerp(1, 1.38, eo(lt / d)), 1, lerp(1, 1.38, eo(lt / d)));
      xh.pose({ head: [8, 0, 0], shL: [25, 0, 26], elL: 20, shR: [25, 0, 26], elR: 20, lid: 0.4 });
      n2Group.visible = true;
      n2Dots.forEach((b) => {
        const ph = (lt * 1.2 + b.userData.ph) % 1;
        b.position.set(b.userData.x, b.userData.y + ph * 0.08, b.userData.z);
        b.scale.setScalar(0.8 + ph * 0.9);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.24, 2.25), V3(0.15, 1.18, 1.68), k));
      cam.lookAt(0, 1.1, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.1, 0)) });
      blit();
      pill('EBULLISM · 2x SWELLING', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FFD43B', 'rgba(8,14,26,0.88)', 52);
      label('N₂ GAS BUBBLES', 260, 560, 540, 880, eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'boing'); cue(st + 0.3, 'bubbles', { dur: 1.5 });
  }

  // ── S08 · 15-SECOND HYPOXIC COUNTDOWN IN VESSEL: Gas bubbles + dark blood ─
  {
    const st = cut(5);
    add({ id: 'S08', at: st, note: '15 second countdown nitrogen bubbles in vessel', draw(lt, d, t, blit) {
      resetAll();
      const camZ = 4.0 - lt * 1.4;
      V.update(t, camZ, 0.92, clamp(0.4 + (lt / d) * 0.55, 0, 1));
      cam.position.set(0.05, 0.04, camZ);
      cam.lookAt(0, 0, camZ - 3.2);
      E.render(V.scene, cam, { ...VES_LOOK, focus: 2.2 });
      blit();
      const sec = Math.max(4, Math.round(lerp(15, 4, lt / d)));
      pill(`CONSCIOUS: ${sec}s LEFT`, W / 2, 290, 1, '#FF4D5A', 'rgba(26,6,10,0.9)', 54);
    } });
    cue(st, 'tock'); cue(st + 0.45, 'heartbeat'); cue(st + 0.95, 'tock');
  }

  // ── S09 · 00s HYPOXIC BLACKOUT: Astronaut drifts unconscious ───────────────
  {
    const st = mid(5);
    add({ id: 'S09', at: st, note: '15s ends in hypoxic blackout', draw(lt, d, t, blit) {
      resetAll();
      const p = clamp(lt / d, 0, 1);
      astro.group.rotation.set(0.15, -0.15 + p * 0.25, 0.12);
      astro.pose({ spine: [18, 0, 4], head: [22, 6, 8], shL: [28, 0, 22], elL: 45, shR: [20, 0, 20], elR: 35, lid: lerp(0.3, 1.0, eo(p)) });
      ripSlash.visible = true;

      cam.position.copy(lerpV(V3(0.22, 1.62, 0.85), V3(0.12, 1.56, 0.65), p));
      cam.lookAt(0, 1.55, 0);
      E.render(ORB, cam, { ...ORBIT_LOOK, exposure: lerp(1.0, 0.65, p), focus: 0.7 });
      blit();
      blackout(lerp(0.25, 0.85, eo(p)));
      const sec = Math.max(0, Math.round(lerp(3, 0, p)));
      pill(`OXYGEN DEPLETED · 0${sec}s`, W / 2, 290, 1, '#FF3B4E', 'rgba(20,6,10,0.92)', 52);
    } });
    cue(st, 'tock'); cue(st + 0.3, 'alarm', { dur: 1.1 }); cue(st + 0.9, 'thud');
  }

  // ── S10 · SLOW HEAT LOSS: Freezing takes hours in vacuum ─────────────────
  {
    const st = cut(6);
    add({ id: 'S10', at: st, note: 'vacuum insulates heat freezing takes hours', draw(lt, d, t, blit) {
      resetAll();
      astro.group.rotation.set(-0.08, 0.25, 0.08);
      astro.pose({ spine: [12, 0, 0], head: [15, 0, 0], shL: [22, 0, 20], elL: 35, shR: [22, 0, 20], elR: 35, lid: 1.0 });
      heatRings.visible = true;
      heatRings.children.forEach((r, i) => {
        const ph = (lt * 0.7 + i * 0.25) % 1;
        r.scale.setScalar(1 + ph * 1.4);
        r.material.opacity = (1 - ph) * 0.45;
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.35, 1.48, 1.55), V3(-0.2, 1.42, 1.85), k));
      cam.lookAt(0, 1.32, 0);
      E.render(ORB, cam, { ...ORBIT_LOOK, focus: cam.position.distanceTo(V3(0, 1.32, 0)) });
      blit();
      pill('FREEZING TAKES HOURS', W / 2, 290, eob(seg(lt, 0, 0.25)), '#38BDF8', 'rgba(6,10,22,0.88)', 54);
      label('SLOW RADIATION ONLY', 740, 560, 540, 920, eob(seg(lt, 0.2, 0.5)));
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'sparkle');
  }

  // ── S11 · OUTRO: Orbit pullback above glowing Earth limb ─────────────────
  {
    const st = cut(7);
    add({ id: 'S11', at: st, note: 'vacuum suffocates long before freezing', draw(lt, d, t, blit) {
      resetAll();
      astro.group.position.set(0.15, Math.sin(lt) * 0.05, 0);
      astro.group.rotation.set(0.12, -0.35 + lt * 0.12, 0.14);
      astro.pose({ spine: [14, 0, 0], head: [18, 0, 0], shL: [25, 0, 22], elL: 38, shR: [25, 0, 22], elR: 38, lid: 1.0 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.25, 1.48, 1.55), V3(0.45, 1.72, 2.75), k));
      cam.lookAt(0, 1.15, -0.4);
      E.render(ORB, cam, { ...ORBIT_LOOK, focus: cam.position.distanceTo(V3(0.15, 1.3, 0)) });
      blit();
      pill('SUFFOCATION BEFORE FREEZE', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFFFFF', 'rgba(6,10,22,0.88)', 50);
    } });
    cue(st, 'whoosh'); cue(st + 0.45, 'thud');
  }

  return { shots: S, cues: CUES };
}
