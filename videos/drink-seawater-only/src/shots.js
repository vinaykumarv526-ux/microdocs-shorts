// What Happens If You Only Drink Ocean Water? — Deep Dive 3D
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

export function buildShots(E) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera(32);

  const SEA_LOOK = { aperture: 0.0018, maxblur: 0.007, bloom: 0.35, bloomThreshold: 0.72, exposure: 1.05, vignette: 0.25, grain: 0.014 };
  const XLOOK = { aperture: 0.0014, maxblur: 0.006, bloom: 0.72, bloomThreshold: 0.35, exposure: 1.08, vignette: 0.35, grain: 0.015 };
  const VES_LOOK = { aperture: 0.0022, maxblur: 0.008, bloom: 0.55, bloomThreshold: 0.45, exposure: 1.05, vignette: 0.42, grain: 0.015 };

  // ── 1. OCEAN + LIFE-RAFT SCENE ──────────────────────────────────────────
  const SEA = new THREE.Scene();
  SEA.environment = E.envMap; SEA.environmentIntensity = 0.45;
  SEA.background = new THREE.Color('#134E7A');
  SEA.fog = new THREE.Fog('#134E7A', 9, 28);
  lightRig(SEA, { key: '#FFE7BD', keyI: 3.4, keyPos: [4, 6, 3], rimCol: '#7DD3FC', rimI: 2.0, sky: '#BAE6FD', ground: '#0A2742', hemiI: 1.0, shadowBox: 4 });

  // Displaceable ocean mesh
  const waveGeo = new THREE.PlaneGeometry(36, 36, 56, 56);
  waveGeo.rotateX(-Math.PI / 2);
  const waveBase = Float32Array.from(waveGeo.attributes.position.array);
  const oceanMat = new THREE.MeshPhysicalMaterial({
    color: '#0B538C', roughness: 0.18, metalness: 0.1, clearcoat: 0.9, clearcoatRoughness: 0.15,
    emissive: '#062847', emissiveIntensity: 0.25
  });
  const ocean = new THREE.Mesh(waveGeo, oceanMat);
  SEA.add(ocean);

  function updateWaves(t) {
    const pos = waveGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = waveBase[i * 3], z = waveBase[i * 3 + 2];
      const y = Math.sin(x * 0.65 + t * 1.9) * 0.22 + Math.cos(z * 0.55 + t * 1.4) * 0.16 + Math.sin((x + z) * 1.1 + t * 2.5) * 0.06;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    waveGeo.computeVertexNormals();
  }

  // Inflatable yellow/orange life-raft
  const raft = new THREE.Group();
  const raftMat = new THREE.MeshStandardMaterial({ color: '#F59E0B', roughness: 0.42 });
  const floorMat = new THREE.MeshStandardMaterial({ color: '#D97706', roughness: 0.65 });
  const tube = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.16, 16, 40), raftMat);
  tube.rotation.x = Math.PI / 2;
  tube.scale.set(1.15, 0.85, 1.0);
  raft.add(tube);
  const raftFloor = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 28), floorMat);
  raftFloor.scale.set(1.1, 1, 0.8);
  raftFloor.position.y = -0.05;
  raft.add(raftFloor);

  const hero = new Human({ skin: '#E5AA88', shirt: '#E2E8F0', pants: '#334155', hair: '#2A1B12' });
  hero.group.position.set(0, -0.35, 0);
  raft.add(hero.group);

  // Clear plastic cup of seawater attached to right hand
  const cup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.036, 0.11, 16),
    new THREE.MeshPhysicalMaterial({ color: '#7DD3FC', roughness: 0.1, transparent: true, opacity: 0.72, clearcoat: 1 })
  );
  cup.position.set(0, -0.31, 0.05);
  hero.arm.R.el.add(cup);
  SEA.add(raft);

  // ── 2. OSMOSIS / SALT COMPARISON STAGE ──────────────────────────────────
  const OSM = new THREE.Scene();
  OSM.background = new THREE.Color('#091322');
  OSM.add(new THREE.HemisphereLight('#9FD9FF', '#120810', 0.9));
  const oKey = new THREE.DirectionalLight('#FFFFFF', 2.8); oKey.position.set(2, 4, 4); OSM.add(oKey);

  // Salt vs Blood comparison tubes (S03)
  const cmpGroup = new THREE.Group();
  const tubeGeo = new THREE.CylinderGeometry(0.28, 0.28, 1.15, 24, 1, true);
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#93C5FD', transparent: true, opacity: 0.25, roughness: 0.1, side: THREE.DoubleSide });
  const seaTube = new THREE.Mesh(tubeGeo, glassM); seaTube.position.set(-0.42, 0, 0);
  const bloodTube = new THREE.Mesh(tubeGeo, glassM); bloodTube.position.set(0.42, 0, 0);
  const seaFill = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.85, 24), new THREE.MeshStandardMaterial({ color: '#0284C7', emissive: '#0369A1', emissiveIntensity: 0.4, transparent: true, opacity: 0.8 }));
  seaFill.position.set(-0.42, -0.12, 0);
  const bloodFill = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.85, 24), new THREE.MeshStandardMaterial({ color: '#DC2626', emissive: '#7F1D1D', emissiveIntensity: 0.4, transparent: true, opacity: 0.85 }));
  bloodFill.position.set(0.42, -0.12, 0);
  cmpGroup.add(seaTube, bloodTube, seaFill, bloodFill);

  const saltCubeGeo = new THREE.BoxGeometry(0.065, 0.065, 0.065);
  const saltMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#FDE68A', emissiveIntensity: 0.5, roughness: 0.2 });
  const saltSea = [], saltBlood = [];
  for (let i = 0; i < 24; i++) {
    const c = new THREE.Mesh(saltCubeGeo, saltMat);
    c.userData = { bx: -0.42 + ((i * 37) % 10 - 5) * 0.032, by: -0.45 + (i % 6) * 0.14, bz: ((i * 19) % 10 - 5) * 0.03 };
    c.position.set(c.userData.bx, c.userData.by, c.userData.bz);
    cmpGroup.add(c); saltSea.push(c);
  }
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(saltCubeGeo, saltMat);
    c.userData = { bx: 0.42 + (i % 2 - 0.5) * 0.12, by: -0.35 + i * 0.12, bz: 0.05 };
    c.position.set(c.userData.bx, c.userData.by, c.userData.bz);
    cmpGroup.add(c); saltBlood.push(c);
  }
  OSM.add(cmpGroup);

  // Osmosis cell + water droplets exiting toward salt cubes (S04)
  const cellGroup = new THREE.Group();
  const mainCellMat = new THREE.MeshPhysicalMaterial({ color: '#E11D48', emissive: '#881337', emissiveIntensity: 0.4, roughness: 0.25, clearcoat: 0.8, transparent: true, opacity: 0.88 });
  const mainCell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), mainCellMat);
  mainCell.scale.set(1, 0.72, 1);
  cellGroup.add(mainCell);
  const waterDrops = [], extSalts = [];
  const dropGeo = new THREE.SphereGeometry(0.036, 14, 12);
  const dropMat = new THREE.MeshPhysicalMaterial({ color: '#38BDF8', emissive: '#0EA5E9', emissiveIntensity: 0.85, roughness: 0.1 });
  for (let i = 0; i < 28; i++) {
    const d = new THREE.Mesh(dropGeo, dropMat);
    const a = (i / 28) * Math.PI * 2;
    const yOff = ((i % 5) - 2) * 0.12;
    d.userData = { dir: V3(Math.cos(a), yOff, Math.sin(a)).normalize(), ph: (i % 7) / 7 };
    cellGroup.add(d); waterDrops.push(d);
  }
  for (let i = 0; i < 18; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), saltMat);
    const a = (i / 18) * Math.PI * 2;
    s.position.set(Math.cos(a) * 0.78, ((i % 3) - 1) * 0.28, Math.sin(a) * 0.65);
    s.rotation.set(i, i * 0.5, 0);
    cellGroup.add(s); extSalts.push(s);
  }
  OSM.add(cellGroup);

  // ── 3. MACRO BLOOD VESSEL (SETS.vessel + Shriveled Spiky RBCs) ──────────
  const V = SETS.vessel(E);
  const spikeGroup = new THREE.Group();
  const spikeMat = new THREE.MeshPhysicalMaterial({ color: '#881337', emissive: '#4C0519', emissiveIntensity: 0.45, roughness: 0.35, clearcoat: 0.7 });
  const echinocytes = [];
  for (let i = 0; i < 16; i++) {
    const cell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.14, 1), spikeMat);
    // deform vertices slightly for spiky shriveled echinocyte look
    const pos = cell.geometry.attributes.position;
    if (i === 0) {
      for (let k = 0; k < pos.count; k++) {
        const vx = pos.getX(k), vy = pos.getY(k), vz = pos.getZ(k);
        const s = (k % 2 === 0) ? 1.32 : 0.68;
        pos.setXYZ(k, vx * s, vy * s * 0.65, vz * s);
      }
      cell.geometry.computeVertexNormals();
    }
    if (i > 0) cell.geometry = echinocytes[0].geometry;
    cell.userData = { a: (i / 16) * Math.PI * 2, r: 0.35 + (i % 4) * 0.18, z0: i * 1.4 };
    spikeGroup.add(cell);
    echinocytes.push(cell);
  }
  V.scene.add(spikeGroup);

  // ── 4. X-RAY STAGE: Kidneys, Brain/Skull, Heart ─────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88', hair: '#2A1B12' });
  const xmat = SETS.xrayMaterial('#4FD1E8', 0.9);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // Custom X-ray Kidneys inside torso
  const kidneyMat = new THREE.MeshPhysicalMaterial({ color: '#D62839', emissive: '#F59E0B', emissiveIntensity: 0.75, roughness: 0.25, clearcoat: 0.8 });
  const kidneys = [];
  for (const s of [-1, 1]) {
    const k = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.055, 8, 16), kidneyMat);
    k.position.set(s * 0.075, 0.18, -0.04);
    k.rotation.z = s * 0.25;
    I.group.add(k);
    kidneys.push(k);
  }

  // Translucent skull + shrinking brain for S08/S09
  const brainGroup = new THREE.Group();
  const skullMat = SETS.xrayMaterial('#4FD1E8', 1.15);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.145, 32, 24), skullMat);
  skull.scale.set(0.88, 1.08, 0.96);
  brainGroup.add(skull);
  const brain = new THREE.Group();
  const brainMat = new THREE.MeshPhysicalMaterial({ color: '#F472B6', emissive: '#DB2777', emissiveIntensity: 0.35, roughness: 0.42, clearcoat: 0.4 });
  for (const s of [-1, 1]) {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 20), brainMat);
    lobe.scale.set(0.75, 1.0, 1.28);
    lobe.position.set(s * 0.042, 0.015, -0.005);
    brain.add(lobe);
  }
  brainGroup.add(brain);
  // Seizure electric arcs
  const sparks = [];
  for (let i = 0; i < 6; i++) {
    const sp = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.004, 6, 24, Math.PI * 0.8), new THREE.MeshBasicMaterial({ color: '#FDE047' }));
    sp.rotation.set(i * 1.1, i * 0.7, i * 0.4);
    brainGroup.add(sp);
    sparks.push(sp);
  }
  brainGroup.position.set(0, 1.66, 0);
  X.scene.add(brainGroup);

  function resetAll() {
    hero.pose({}); cup.visible = false;
    cmpGroup.visible = false; cellGroup.visible = false;
    spikeGroup.visible = false;
    xh.group.visible = false; xh.pose({});
    xmat.uniforms.uCol.value.set('#4FD1E8');
    I.heart.scale.setScalar(1);
    kidneys.forEach((k) => { k.visible = false; k.scale.setScalar(1); });
    brainGroup.visible = false; brain.scale.setScalar(1);
    sparks.forEach((s) => (s.visible = false));
  }

  // ── S01 · HOOK: Hero on life-raft surrounded by rolling ocean waves ──────
  {
    const st = cut(0);
    add({ id: 'S01', at: st, note: 'life raft on rolling ocean waves', draw(lt, d, t, blit) {
      resetAll();
      updateWaves(t);
      raft.position.set(0, 0.1 + Math.sin(t * 1.8) * 0.08, 0);
      raft.rotation.set(Math.sin(t * 1.3) * 0.05, 0.15, Math.cos(t * 1.5) * 0.06);
      cup.visible = true;
      hero.pose({ spine: [12, 0, 0], head: [-6, 0, 0], shR: [62, -12, 16], elR: 82, shL: [30, 10, 16], elL: 45, hipL: [85, 0, 10], hipR: [85, 0, 10], knL: 78, knR: 78, lid: -0.1 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.55, 1.65, 2.35), V3(0.28, 1.48, 1.42), k));
      cam.lookAt(0, 1.18, 0);
      E.render(SEA, cam, { ...SEA_LOOK, focus: cam.position.distanceTo(V3(0, 1.18, 0)) });
      blit();
      pill('DRINKING SEAWATER', W / 2, 290, lerp(0.88, 1, eo(seg(lt, 0, 0.25))), '#38BDF8', 'rgba(8,14,26,0.86)', 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'pop');
  }

  // ── S02 · GULPING SEAWATER: Close-up hero tilting cup to mouth ───────────
  {
    const st = mid(0);
    add({ id: 'S02', at: st, note: 'hero gulping ocean water', draw(lt, d, t, blit) {
      resetAll();
      updateWaves(t);
      raft.position.set(0, 0.1 + Math.sin(t * 1.8) * 0.07, 0);
      raft.rotation.set(Math.sin(t * 1.3) * 0.04, 0.1, Math.cos(t * 1.5) * 0.04);
      cup.visible = true;
      const tilt = Math.sin(seg(lt, 0, 0.8) * Math.PI) * 16;
      hero.pose({ spine: [8 - tilt * 0.3, 0, 0], head: [-14 - tilt, 0, 0], shR: [85, -18, 14], elR: 98, shL: [25, 0, 16], elL: 35, hipL: [85, 0, 10], hipR: [85, 0, 10], knL: 78, knR: 78, lid: 0.25 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.48, 1.05), V3(0.16, 1.44, 0.72), k));
      cam.lookAt(0, 1.28, 0.05);
      E.render(SEA, cam, { ...SEA_LOOK, focus: cam.position.distanceTo(V3(0, 1.28, 0.05)) });
      blit();
      pill('KILLS YOU FASTER', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(8,14,26,0.88)', 54);
    } });
    cue(st, 'gulp', { gain: 0.9 }); cue(st + 0.5, 'plop');
  }

  // ── S03 · 3.5% SALT vs 0.9% BLOOD: Salinity crystal ratio ────────────────
  {
    const st = cut(1);
    add({ id: 'S03', at: st, note: 'seawater 3.5 percent salt vs blood', draw(lt, d, t, blit) {
      resetAll();
      cmpGroup.visible = true;
      cmpGroup.rotation.y = Math.sin(lt * 0.7) * 0.22;
      saltSea.forEach((c, i) => {
        c.position.y = c.userData.by + Math.sin(lt * 3 + i) * 0.03;
        c.rotation.set(lt * 1.4 + i, lt + i, 0);
      });
      saltBlood.forEach((c, i) => { c.rotation.set(lt + i, lt * 0.8, 0); });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0, 0.25, 2.75), V3(0, 0.1, 2.15), k));
      cam.lookAt(0, 0, 0);
      E.render(OSM, cam, { ...XLOOK, focus: cam.position.length() });
      blit();
      pill('3.5% SALT · 4x YOUR BLOOD', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFD43B', 'rgba(8,14,26,0.88)', 50);
      const pL = screen(V3(-0.42, 0.5, 0), cam), pR = screen(V3(0.42, 0.5, 0), cam);
      label('SEAWATER 3.5%', 290, 520, pL[0], pL[1], eob(seg(lt, 0.15, 0.4)));
      label('BLOOD 0.9%', 790, 520, pR[0], pR[1], eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'sparkle');
  }

  // ── S04 · OSMOSIS: Water violently sucked out of red cell ────────────────
  {
    const st = cut(2);
    add({ id: 'S04', at: st, note: 'osmosis pulls water out of cells', draw(lt, d, t, blit) {
      resetAll();
      cellGroup.visible = true;
      const shrink = lerp(1.0, 0.62, eo(lt / d));
      mainCell.scale.set(shrink, shrink * 0.72, shrink);
      waterDrops.forEach((drop) => {
        const ph = (lt * 1.6 + drop.userData.ph) % 1;
        drop.position.copy(drop.userData.dir).multiplyScalar(0.32 + ph * 0.52);
        drop.scale.setScalar(1 - ph * 0.5);
      });
      extSalts.forEach((s, i) => { s.rotation.x = lt + i; s.rotation.y = lt * 1.3; });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.4, 0.75, 2.1), V3(-0.2, 0.55, 1.65), k));
      cam.lookAt(0, 0, 0);
      E.render(OSM, cam, { ...XLOOK, focus: cam.position.length() });
      blit();
      pill('OSMOSIS SUCKS WATER OUT', W / 2, 290, eob(seg(lt, 0, 0.25)), '#38BDF8', 'rgba(8,14,26,0.88)', 50);
      label('H₂O EXITING CELL', 280, 540, 500, 860, eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'slide'); cue(st + 0.25, 'bubbles');
  }

  // ── S05 · VESSEL HYPERTONIC FLOOD: Salt & water draining inside artery ───
  {
    const st = mid(2);
    add({ id: 'S05', at: st, note: 'salt floods blood vessel osmosis', draw(lt, d, t, blit) {
      resetAll();
      const camZ = 4.0 - lt * 1.2;
      V.update(t, camZ, 0.35, 0.35);
      cam.position.set(0.1, 0.05, camZ);
      cam.lookAt(0, 0, camZ - 3.5);
      E.render(V.scene, cam, { ...VES_LOOK, focus: 2.2 });
      blit();
      pill('HYPERTONIC BLOODSTREAM', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FFD43B', 'rgba(30,6,10,0.86)', 50);
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'sizzle');
  }

  // ── S06 · SHRIVELED SPIKY RBCs: Raisin-like cells in thick dark blood ────
  {
    const st = cut(3);
    add({ id: 'S06', at: st, note: 'shriveled spiky red blood cells in vessel', draw(lt, d, t, blit) {
      resetAll();
      const camZ = 4.0 - lt * 0.45; // sluggish!
      V.update(t * 0.35, camZ, 0.15, 0.92);
      spikeGroup.visible = true;
      echinocytes.forEach((cell, i) => {
        const z = camZ - 1.5 - ((cell.userData.z0 + lt * 0.45) % 14);
        cell.position.set(Math.cos(cell.userData.a + lt * 0.3) * cell.userData.r, Math.sin(cell.userData.a + lt * 0.3) * cell.userData.r, z);
        cell.rotation.set(lt * 0.6 + i, lt * 0.5, i);
      });

      cam.position.set(0.05, 0.04, camZ);
      cam.lookAt(0, 0, camZ - 2.5);
      E.render(V.scene, cam, { ...VES_LOOK, focus: 2.0 });
      blit();
      pill('BLOOD CELLS SHRIVEL', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(30,6,10,0.88)', 54);
      label('THICK SLUGGISH BLOOD', W / 2, 1150, W / 2, 920, eob(seg(lt, 0.2, 0.5)));
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'thud');
  }

  // ── S07 · TOXIC X-RAY KIDNEYS: Kidneys glowing crimson/amber & draining ──
  {
    const st = cut(4);
    add({ id: 'S07', at: st, note: 'xray kidneys glowing toxic crimson sodium amber', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#F59E0B');
      xh.pose({ spine: [4, 0, 0], head: [6, 0, 0], shL: [18, 0, 12], elL: 30, shR: [18, 0, 12], elR: 30 });
      kidneys.forEach((k) => {
        k.visible = true;
        const pulse = 1 + Math.sin(lt * 10) * 0.14;
        k.scale.setScalar(pulse);
      });
      kidneyMat.emissiveIntensity = 0.8 + Math.sin(lt * 12) * 0.4;

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.24, 1.25), V3(0.14, 1.18, 0.72), k));
      cam.lookAt(0, 1.14, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.14, 0)) });
      blit();
      pill('KIDNEYS BURN WATER', W / 2, 290, eob(seg(lt, 0, 0.25)), '#F59E0B', 'rgba(8,14,26,0.88)', 54);
      const kp = screen(V3(0.075, 1.15, 0), cam);
      label('TOXIC KIDNEYS', 790, 560, kp[0], kp[1], eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'bubbles');
  }

  // ── S08 · BRAIN SHRINKS INSIDE X-RAY SKULL ───────────────────────────────
  {
    const st = cut(5);
    add({ id: 'S08', at: st, note: 'brain shrinking inside xray skull', draw(lt, d, t, blit) {
      resetAll();
      brainGroup.visible = true;
      const shrink = lerp(1.0, 0.72, eo(lt / d));
      brain.scale.setScalar(shrink);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.28, 1.74, 0.76), V3(0.14, 1.68, 0.48), k));
      cam.lookAt(0, 1.66, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.66, 0)) });
      blit();
      pill('BRAIN PHYSICALLY SHRINKS', W / 2, 290, eob(seg(lt, 0, 0.22)), '#F472B6', 'rgba(8,14,26,0.88)', 50);
      label('SHRUNKEN BRAIN', 270, 540, 540, 920, eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam');
  }

  // ── S09 · HALLUCINATIONS & SEIZURES: Electrical arcs in shrunken brain ───
  {
    const st = mid(5);
    add({ id: 'S09', at: st, note: 'seizure sparks inside shrunken brain', draw(lt, d, t, blit) {
      resetAll();
      brainGroup.visible = true;
      brain.scale.setScalar(0.72 + Math.sin(lt * 32) * 0.03);
      sparks.forEach((sp, i) => {
        sp.visible = ((Math.floor(lt * 16) + i) % 3) === 0;
        sp.rotation.z += 0.25;
      });

      const shake = Math.sin(lt * 45) * 0.012;
      cam.position.set(0.12 + shake, 1.67 - shake, 0.46);
      cam.lookAt(0, 1.66, 0);
      E.render(X.scene, cam, { ...XLOOK, bloom: 0.95, focus: 0.48 });
      blit();
      pill('HALLUCINATIONS & SEIZURES', W / 2, 290, eob(seg(lt, 0, 0.2)), '#FDE047', 'rgba(20,8,12,0.9)', 50);
      warning(W / 2, 1140, 0.72 * eob(seg(lt, 0.05, 0.3)));
    } });
    cue(st, 'alarm', { dur: 1.5 }); cue(st + 0.2, 'sizzle');
  }

  // ── S10 · RACING HEART → FLATLINE ────────────────────────────────────────
  {
    const st = cut(6);
    add({ id: 'S10', at: st, note: 'racing heart then flatline arrest', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#D62839');
      const stopK = seg(lt, d * 0.55, d * 0.78);
      const beat = stopK < 1 ? Math.abs(Math.sin(lt * 18)) * (1 - stopK) : 0;
      I.heart.scale.setScalar(1 + beat * 0.38);
      xh.pose({ spine: [10, 0, 0], head: [14, 0, 0], lid: lerp(0.2, 1.0, stopK) });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.26, 1.38, 0.98), V3(0.12, 1.34, 0.58), k));
      cam.lookAt(0.02, 1.34, 0.03);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0.02, 1.34, 0.03)) });
      blit();
      const bpm = Math.round(lerp(185, 0, eo(stopK)));
      pill(bpm > 0 ? `HEART: ${bpm} BPM` : 'CARDIAC ARREST · 0 BPM', W / 2, 290, 1, '#FF3B4E', 'rgba(20,6,10,0.9)', 54);
      if (stopK > 0.4) warning(W / 2, 1140, 0.7 * eob(seg(stopK, 0.4, 0.8)));
      blackout(stopK * 0.55);
    } });
    cue(st, 'heartbeat'); cue(st + 0.45, 'heartbeat'); cue(st + 0.9, 'heartbeat'); cue(st + 1.5, 'alarm', { dur: 1.2 });
  }

  // ── S11 · OUTRO: Slumped on raft over endless ocean ──────────────────────
  {
    const st = cut(7);
    add({ id: 'S11', at: st, note: 'hero slumped on life raft over ocean', draw(lt, d, t, blit) {
      resetAll();
      updateWaves(t);
      raft.position.set(0, 0.08 + Math.sin(t * 1.5) * 0.06, 0);
      hero.pose({ spine: [24, 0, 0], head: [26, 0, 0], shL: [15, 0, 18], elL: 25, shR: [15, 0, 18], elR: 25, hipL: [85, 0, 10], hipR: [85, 0, 10], knL: 78, knR: 78, lid: 0.9 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.25, 1.45, 1.55), V3(0.45, 2.15, 2.95), k));
      cam.lookAt(0, 0.95, 0);
      E.render(SEA, cam, { ...SEA_LOOK, focus: cam.position.distanceTo(V3(0, 0.95, 0)) });
      blit();
      pill('STARVES EVERY CELL OF WATER', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFFFFF', 'rgba(8,14,26,0.88)', 48);
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'thud');
  }

  return { shots: S, cues: CUES };
}
