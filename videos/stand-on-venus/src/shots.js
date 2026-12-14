// WHAT IF YOU STOOD ON VENUS FOR 1 SECOND? : 3D Deep Dive Short
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import { camera, lightRig } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import { label, pill, warning, blackout } from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) {
  const v = p.clone().project(cam);
  return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H];
}

export function buildShots(E) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera(32);

  const VLOOK = { aperture: 0.0022, maxblur: 0.009, bloom: 0.42, bloomThreshold: 0.65, warm: 0.09 };
  const XLOOK = { aperture: 0.0015, bloom: 0.65, bloomThreshold: 0.35, vignette: 0.52, warm: 0.02 };

  // ── 1. VENUS SURFACE SCENE ────────────────────────────────────────────────
  const V = new THREE.Scene();
  V.environment = E.envMap;
  V.environmentIntensity = 0.25;
  V.background = new THREE.Color('#7C2D08');
  V.fog = new THREE.FogExp2('#8D350A', 0.058);

  lightRig(V, {
    key: '#FFB36B', keyI: 4.2, keyPos: [3.5, 5.5, 3.2],
    rimCol: '#FF5511', rimI: 2.8, sky: '#FF9838', ground: '#300E04',
    hemiI: 1.0, shadowBox: 5, target: [0, 1, 0]
  });
  const lavaLight = new THREE.PointLight('#FF4500', 18, 14, 1.5);
  lavaLight.position.set(-1.2, 0.8, 1.0);
  V.add(lavaLight);

  // Basalt terrain (flat pad around origin for hero)
  const terGeo = new THREE.PlaneGeometry(42, 42, 72, 72);
  terGeo.rotateX(-Math.PI / 2);
  const tPos = terGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i), z = tPos.getZ(i);
    const r = Math.hypot(x, z);
    const flat = clamp((r - 1.35) / 2.2, 0, 1);
    const h = (Math.sin(x * 0.8) * Math.cos(z * 0.7) * 0.35 + Math.sin(x * 2.1 + z * 1.7) * 0.14 - 0.08) * flat;
    tPos.setY(i, h);
  }
  terGeo.computeVertexNormals();
  const basalt = new THREE.Mesh(terGeo, new THREE.MeshStandardMaterial({ color: '#281813', roughness: 0.92, metalness: 0.08 }));
  basalt.receiveShadow = true;
  V.add(basalt);

  // Glowing lava fissures peeking under low spots
  const lavaPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 34),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF4400').multiplyScalar(1.4) })
  );
  lavaPlane.rotation.x = -Math.PI / 2;
  lavaPlane.position.y = -0.14;
  V.add(lavaPlane);

  // Volcanic cones on the horizon
  const coneMat = new THREE.MeshStandardMaterial({ color: '#331912', roughness: 0.95 });
  for (const [cx, cz, cr, ch] of [[-5.5, -12, 4.2, 5.2], [5.8, -14, 5.0, 6.4], [-1.0, -18, 6.5, 7.2], [11, -11, 4.5, 4.8]]) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(cr, ch, 12), coneMat);
    c.position.set(cx, ch * 0.5 - 0.4, cz);
    c.castShadow = true;
    c.receiveShadow = true;
    V.add(c);
  }

  // Scattered basalt boulders
  const rockMat = new THREE.MeshStandardMaterial({ color: '#321D16', roughness: 0.9 });
  for (const [rx, rz, rs] of [[-1.6, -1.3, 0.36], [1.7, -1.6, 0.45], [-2.2, 0.8, 0.28], [2.0, 1.1, 0.32]]) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 1), rockMat);
    r.position.set(rx, rs * 0.35, rz);
    r.rotation.set(rx, rz, 0.4);
    r.castShadow = true;
    r.receiveShadow = true;
    V.add(r);
  }

  // Sulfuric acid clouds & glowing embers (InstancedMesh)
  const NE = 150;
  const emberGeo = new THREE.SphereGeometry(0.022, 8, 6);
  const emberMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFAA33').multiplyScalar(1.6) });
  const embers = new THREE.InstancedMesh(emberGeo, emberMat, NE);
  const emberSeeds = [];
  for (let i = 0; i < NE; i++) {
    emberSeeds.push([
      (Math.random() - 0.5) * 8,
      Math.random() * 4.5,
      (Math.random() - 0.5) * 8,
      0.5 + Math.random() * 1.3,
      0.4 + Math.random() * 1.2
    ]);
  }
  V.add(embers);

  // Pressure shockwave rings (S03)
  const pRings = [];
  const ringMat = new THREE.MeshBasicMaterial({ color: '#FF922B', transparent: true, opacity: 0.65, side: THREE.DoubleSide });
  for (let i = 0; i < 4; i++) {
    const rg = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.025, 12, 48), ringMat.clone());
    rg.rotation.x = Math.PI / 2;
    V.add(rg);
    pRings.push(rg);
  }

  // Lead ingot + pedestal + molten puddle (S06)
  const leadGroup = new THREE.Group();
  leadGroup.position.set(0.58, 0, -0.25);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.58, 10), rockMat);
  ped.position.y = 0.29;
  ped.castShadow = true;
  ped.receiveShadow = true;
  leadGroup.add(ped);
  const leadMat = new THREE.MeshStandardMaterial({ color: '#9EA7B3', metalness: 0.9, roughness: 0.25, emissive: '#FF4500', emissiveIntensity: 0 });
  const leadBar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.16), leadMat);
  leadBar.position.y = 0.65;
  leadBar.castShadow = true;
  leadGroup.add(leadBar);
  const puddleMat = new THREE.MeshStandardMaterial({ color: '#B0B8C4', metalness: 0.95, roughness: 0.1, emissive: '#FF5A1F', emissiveIntensity: 0.6 });
  const leadPuddle = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.025, 24), puddleMat);
  leadPuddle.position.y = 0.59;
  leadGroup.add(leadPuddle);
  V.add(leadGroup);

  // Armored titanium Venera-style probe (S10, S11)
  const probeGroup = new THREE.Group();
  const tiMat = new THREE.MeshStandardMaterial({ color: '#B4BCC7', metalness: 0.85, roughness: 0.28, emissive: '#FF3D00', emissiveIntensity: 0 });
  const hull = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), tiMat);
  hull.position.y = 0.72;
  hull.castShadow = true;
  probeGroup.add(hull);
  const aeroRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.04, 12, 32), tiMat);
  aeroRing.rotation.x = Math.PI / 2;
  aeroRing.position.y = 0.96;
  probeGroup.add(aeroRing);
  const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.22, 16), tiMat);
  dome.position.y = 1.18;
  probeGroup.add(dome);
  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 10, 28), tiMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.14;
  probeGroup.add(baseRing);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.48, 8), tiMat);
    strut.position.set(Math.cos(a) * 0.36, 0.34, Math.sin(a) * 0.36);
    strut.rotation.z = Math.cos(a) * 0.38;
    strut.rotation.x = -Math.sin(a) * 0.38;
    probeGroup.add(strut);
  }
  V.add(probeGroup);

  // Hero character on Venus
  const hero = new Human({ skin: '#E5AA88', shirt: '#3B4452', pants: '#1F2630', hair: '#231812' });
  hero.group.position.set(0, 0, 0);
  V.add(hero.group);

  // ── 2. X-RAY STAGE SCENE ──────────────────────────────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88' });
  const xmat = SETS.xrayMaterial('#FF8A2B');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // Brain mesh inside X-ray head
  const brainMat = new THREE.MeshPhysicalMaterial({ color: '#FF70A6', emissive: '#FF4D6D', emissiveIntensity: 0.7, roughness: 0.35, transparent: true, opacity: 0.88 });
  const brainMesh = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 16), brainMat);
  brainMesh.scale.set(0.95, 0.85, 1.15);
  brainMesh.position.set(0, 0.155, -0.005);
  xh.head.add(brainMesh);

  // Eardrum shockwave rings inside head
  const earRingL = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.005, 8, 24), new THREE.MeshBasicMaterial({ color: '#FF3B30', transparent: true, opacity: 0.9 }));
  const earRingR = earRingL.clone();
  earRingL.rotation.y = Math.PI / 2;
  earRingR.rotation.y = Math.PI / 2;
  earRingL.position.set(-0.11, 0.11, -0.005);
  earRingR.position.set(0.11, 0.11, -0.005);
  xh.head.add(earRingL, earRingR);

  // ── 3. BLOOD VESSEL SCENE ─────────────────────────────────────────────────
  const B = SETS.vessel(E);

  const AMBER = new THREE.Color('#FF8A2B');
  const HOTRED = new THREE.Color('#FF2D1A');
  const FACE = V3(0, 1.66, 0);
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

  function updateEmbers(t, speed = 1.0, spread = 1.0) {
    for (let i = 0; i < NE; i++) {
      const [x0, y0, z0, sp, sz] = emberSeeds[i];
      const y = ((y0 + t * sp * speed) % 4.5);
      const x = x0 * spread + Math.sin(t * 2 + i) * 0.25;
      const z = z0 * spread + Math.cos(t * 1.7 + i) * 0.25;
      _v.set(x, y, z);
      _q.identity();
      _s.setScalar(sz * (0.7 + 0.3 * Math.sin(t * 6 + i)));
      _m.compose(_v, _q, _s);
      embers.setMatrixAt(i, _m);
    }
    embers.instanceMatrix.needsUpdate = true;
  }

  function reset() {
    hero.group.visible = true;
    hero.group.position.set(0, 0, 0);
    hero.group.scale.set(1, 1, 1);
    hero.pose({});
    leadGroup.visible = false;
    probeGroup.visible = false;
    probeGroup.position.set(0, 0, 0);
    probeGroup.scale.set(1, 1, 1);
    probeGroup.rotation.set(0, 0, 0);
    tiMat.emissiveIntensity = 0;
    pRings.forEach((r) => (r.visible = false));

    xh.pose({});
    xh.group.position.set(0, 0, 0);
    xmat.uniforms.uCol.value.copy(AMBER);
    I.heart.scale.setScalar(1);
    I.lungs.forEach((l) => {
      l.scale.set(1, 1, 1);
      l.material.color.set('#F2A3AE');
      l.material.emissive.set('#F2A3AE');
      l.material.emissiveIntensity = 0.15;
    });
    I.stomach.material.emissiveIntensity = 0.18;
    brainMesh.visible = false;
    brainMat.emissiveIntensity = 0.7;
    earRingL.visible = false;
    earRingR.visible = false;
  }

  // ── 11 FAST DYNAMIC CUTS ──────────────────────────────────────────────────

  // S01 · HOOK: Step onto Venus without a suit
  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'Venus surface hook: hero gasps in sulfuric heat',
      draw(lt, d, t, blit) {
        reset();
        updateEmbers(t, 1.4);
        const k = eo(seg(lt, 0, d));
        hero.pose({
          spine: [lerp(0, 8, k), 0, 0],
          head: [lerp(-4, 6, k), Math.sin(lt * 5) * 4, 0],
          shL: [lerp(15, 75, k), 10, 12], elL: lerp(25, 95, k),
          shR: [lerp(15, 65, k), -10, 14], elR: lerp(25, 85, k),
          lid: lerp(-0.1, 0.55, k),
          look: [Math.sin(lt * 4) * 5, -3]
        });
        cam.position.copy(lerpV(V3(0.45, 1.72, 1.65), V3(0.22, 1.66, 0.85), eio(lt / d)));
        cam.lookAt(FACE);
        E.render(V, cam, { ...VLOOK, focus: cam.position.distanceTo(FACE), t });
        blit();
        pill('VENUS: 1 SECOND', 540, 310, eob(seg(lt, 0.05, 0.35)), '#FFD43B', 'rgba(18,8,4,0.88)', 64);
      }
    });
    cue(st, 'whoosh');
  }

  // S02 · HOOK PART 2: Instant fatal countdown
  {
    const st = mid(0);
    add({
      id: 'S02', at: st, note: 'rapid orbit: under one second survival',
      draw(lt, d, t, blit) {
        reset();
        updateEmbers(t, 2.2);
        const k = eo(seg(lt, 0, d));
        hero.pose({
          spine: [12, 0, 0],
          head: [10, -8, 4],
          shL: [82, 15, 10], elL: 105,
          shR: [76, -15, 10], elR: 100,
          lid: 0.72,
          look: [0, -6]
        });
        const ang = lerp(-0.35, 0.45, eio(lt / d));
        cam.position.set(Math.sin(ang) * 0.95, lerp(1.62, 1.48, k), Math.cos(ang) * 0.95);
        cam.lookAt(V3(0, 1.56, 0));
        E.render(V, cam, { ...VLOOK, focus: 0.95, t });
        blit();
        pill('NO SUIT · NO CHANCE', 540, 310, eob(seg(lt, 0, 0.25)), '#FF5722', 'rgba(20,6,4,0.9)', 56);
        pill('DEATH IN < 1.0 SEC', 540, 1180, eob(seg(lt, 0.15, 0.45)), '#FFFFFF', 'rgba(190,24,24,0.94)', 60);
      }
    });
    cue(st, 'slam'); cue(st + 0.2, 'alarm', { dur: 1.2, gain: 0.65 });
  }

  // S03 · 92x PRESSURE SLAM
  {
    const st = cut(1);
    add({
      id: 'S03', at: st, note: '92x Earth air pressure slamming hero chest',
      draw(lt, d, t, blit) {
        reset();
        updateEmbers(t, 1.8);
        const slamK = eo(seg(lt, 0.08, 0.65));
        hero.group.scale.set(lerp(1, 1.06, slamK), lerp(1, 0.84, slamK), lerp(1, 0.9, slamK));
        hero.pose({
          spine: [lerp(6, 32, slamK), 0, 0],
          head: [lerp(4, 24, slamK), 0, 0],
          shL: [lerp(20, 68, slamK), 18, 6], elL: 112,
          shR: [lerp(20, 68, slamK), -18, 6], elR: 112,
          hipL: [-28 * slamK, 0, 4], knL: 48 * slamK,
          hipR: [-28 * slamK, 0, 4], knR: 48 * slamK,
          lid: 0.85
        });
        pRings.forEach((rg, idx) => {
          rg.visible = true;
          const phase = (lt * 1.4 + idx * 0.25) % 1;
          rg.position.set(0, lerp(2.6, 0.45, phase), 0);
          const sc = lerp(1.9, 0.55, phase);
          rg.scale.set(sc, sc, 1);
          rg.material.opacity = (1 - phase) * 0.85;
        });
        cam.position.copy(lerpV(V3(0.85, 2.35, 2.2), V3(0.45, 1.55, 1.5), eio(lt / d)));
        cam.lookAt(V3(0, 1.05, 0));
        E.render(V, cam, { ...VLOOK, focus: cam.position.distanceTo(V3(0, 1.05, 0)), t });
        blit();
        pill('92x EARTH PRESSURE', 540, 300, eob(seg(lt, 0, 0.3)), '#FFD43B', 'rgba(18,8,4,0.9)', 62);
        pill('= 3,000 FT UNDERWATER', 540, 1180, eob(seg(lt, 0.6, 1.0)), '#FF8A2B', 'rgba(20,10,5,0.9)', 56);
      }
    });
    cue(st, 'slam'); cue(st + 0.35, 'thud', { gain: 0.9 });
  }

  // S04 · EARDRUMS RUPTURE
  {
    const st = cut(2);
    add({
      id: 'S04', at: st, note: 'x-ray skull close-up: eardrum shockwaves',
      draw(lt, d, t, blit) {
        reset();
        xmat.uniforms.uCol.value.copy(HOTRED);
        earRingL.visible = true;
        earRingR.visible = true;
        const pulse = (lt * 2.5) % 1;
        const sc = lerp(0.5, 2.4, pulse);
        earRingL.scale.setScalar(sc);
        earRingR.scale.setScalar(sc);
        earRingL.material.opacity = 1 - pulse;
        earRingR.material.opacity = 1 - pulse;

        const jolt = Math.sin(lt * 28) * 2.5;
        xh.pose({ head: [4, -18 + jolt, 5], lid: 0.75 });
        cam.position.copy(lerpV(V3(0.52, 1.72, 0.95), V3(0.32, 1.67, 0.62), eio(lt / d)));
        cam.lookAt(V3(0, 1.64, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.64, 0)), t });
        blit();
        pill('EARDRUMS RUPTURE', 540, 300, eob(seg(lt, 0, 0.25)), '#FF3B30', 'rgba(25,6,6,0.92)', 62);
        const [ex, ey] = screen(V3(0.11, 1.66, 0.02), cam);
        label('PRESSURE SPIKE', 750, 500, ex, ey, eob(seg(lt, 0.15, 0.45)));
      }
    });
    cue(st, 'pop', { gain: 0.95 }); cue(st + 0.15, 'whoosh');
  }

  // S05 · LUNGS COLLAPSE FLAT & RIBS SNAP
  {
    const st = mid(2);
    add({
      id: 'S05', at: st, note: 'x-ray chest: lungs collapse flat, ribs compress',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0.05, 0.8));
        xmat.uniforms.uCol.value.copy(AMBER).lerp(HOTRED, k);
        xh.pose({ spine: [lerp(0, 18, k), 0, 0], head: [lerp(0, 12, k), 0, 0], shL: [24, 0, 4], shR: [24, 0, 4] });
        I.lungs.forEach((l) => {
          l.scale.set(lerp(1, 0.34, k), lerp(1, 0.58, k), lerp(1, 0.22, k));
          l.material.color.set('#F2A3AE').lerp(HOTRED, k);
          l.material.emissive.set('#FF2D1A');
          l.material.emissiveIntensity = 0.25 + k * 0.4;
        });
        cam.position.copy(lerpV(V3(0.28, 1.44, 1.05), V3(-0.18, 1.38, 0.72), eio(lt / d)));
        cam.lookAt(V3(0, 1.34, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.34, 0)), t });
        blit();
        const [lx, ly] = screen(V3(0.08, 1.38, 0.04), cam);
        label('LUNGS COLLAPSE', 750, 520, lx, ly, eob(seg(lt, 0.1, 0.4)));
        pill('RIBS SNAP INWARD', 540, 1180, eob(seg(lt, 0.2, 0.5)), '#FFFFFF', 'rgba(180,20,20,0.94)', 60);
      }
    });
    cue(st, 'inhale', { dur: 0.45 }); cue(st + 0.3, 'thud', { gain: 0.9 });
  }

  // S06 · 900°F MELTS SOLID LEAD
  {
    const st = cut(3);
    add({
      id: 'S06', at: st, note: '900F Venus heat melts solid lead ingot into puddle',
      draw(lt, d, t, blit) {
        reset();
        updateEmbers(t, 2.4);
        leadGroup.visible = true;
        hero.group.position.set(-0.7, 0, -0.9);
        hero.pose({ spine: [10, 20, 0], shL: [65, 10, 15], elL: 90, shR: [55, -10, 15], elR: 85, lid: 0.7 });

        const melt = eio(seg(lt, 0.35, d * 0.85));
        leadBar.scale.set(lerp(1, 1.45, melt), lerp(1, 0.12, melt), lerp(1, 1.5, melt));
        leadBar.position.y = lerp(0.65, 0.59, melt);
        leadMat.emissiveIntensity = melt * 0.8;
        leadPuddle.scale.set(lerp(0.2, 1.15, melt), 1, lerp(0.2, 1.15, melt));
        puddleMat.emissiveIntensity = 0.2 + melt * 0.9;

        cam.position.copy(lerpV(V3(1.15, 1.05, 0.95), V3(0.65, 0.88, 0.48), eio(lt / d)));
        cam.lookAt(V3(0.58, 0.64, -0.25));
        E.render(V, cam, { ...VLOOK, bloom: 0.58, focus: cam.position.distanceTo(V3(0.58, 0.64, -0.25)), t });
        blit();
        pill('900°F SURFACE HEAT', 540, 300, eob(seg(lt, 0, 0.3)), '#FFD43B', 'rgba(18,8,4,0.9)', 62);
        pill('SOLID LEAD MELTS', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#FF6B2B', 'rgba(25,8,4,0.92)', 60);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.4, 'sizzle', { dur: 1.6, gain: 0.85 });
  }

  // S07 · BLOOD OVERHEATS & ACID BLISTERS
  {
    const st = cut(4);
    add({
      id: 'S07', at: st, note: 'macro bloodstream boiling with vapor bubbles',
      draw(lt, d, t, blit) {
        const camZ = -lt * 2.2;
        B.update(t * 2.2, camZ, 0.95, 0.25);
        B.light.color.set('#FF8A3D');
        cam.position.set(Math.sin(lt * 2) * 0.14, Math.cos(lt * 1.8) * 0.14, camZ);
        cam.lookAt(0, 0, camZ - 5);
        E.render(B.scene, cam, { aperture: 0.002, maxblur: 0.008, bloom: 0.5, bloomThreshold: 0.55, focus: 3.2, warm: 0.1, t });
        blit();
        pill('BLOOD OVERHEATS', 540, 300, eob(seg(lt, 0, 0.3)), '#FF4D4D', 'rgba(28,4,6,0.9)', 62);
        pill('SULFURIC ACID BLISTERS', 540, 1180, eob(seg(lt, 1.0, 1.4)), '#FFD43B', 'rgba(25,14,4,0.9)', 54);
      }
    });
    cue(st, 'bubbles', { dur: 1.8 }); cue(st + 0.8, 'sizzle', { dur: 1.2, gain: 0.75 });
  }

  // S08 · BEFORE YOUR BRAIN REGISTERS PAIN
  {
    const st = cut(5);
    add({
      id: 'S08', at: st, note: 'x-ray brain flickering before pain signal arrives',
      draw(lt, d, t, blit) {
        reset();
        brainMesh.visible = true;
        const dim = eo(seg(lt, 0.2, d));
        xmat.uniforms.uCol.value.copy(AMBER);
        brainMat.emissiveIntensity = (1 - dim * 0.85) * (0.6 + 0.4 * Math.sin(lt * 18));
        xh.pose({ head: [6, 8, 0], lid: 0.8 });
        cam.position.copy(lerpV(V3(-0.42, 1.72, 0.92), V3(-0.22, 1.68, 0.58), eio(lt / d)));
        cam.lookAt(V3(0, 1.66, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.66, 0)), t });
        blit();
        pill('BEFORE PAIN REGISTERS', 540, 300, eob(seg(lt, 0, 0.3)), '#FFD43B', 'rgba(12,14,20,0.9)', 58);
        const [bx, by] = screen(V3(0, 1.72, 0.04), cam);
        label('SIGNAL: TOO SLOW', 740, 500, bx, by, eob(seg(lt, 0.15, 0.45)));
      }
    });
    cue(st, 'whoosh'); cue(st + 0.2, 'tock');
  }

  // S09 · ALL VITAL ORGANS SHUT DOWN
  {
    const st = mid(5);
    add({
      id: 'S09', at: st, note: 'x-ray full torso organ shutdown red alert',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0, d * 0.8));
        xmat.uniforms.uCol.value.copy(HOTRED).multiplyScalar(lerp(1.0, 0.4, k));
        const beat = k < 0.7 ? 1 + 0.2 * Math.pow(Math.sin(lt * 10), 2) * (1 - k) : 0.92;
        I.heart.scale.setScalar(beat);
        I.lungs.forEach((l) => {
          l.scale.set(0.45, 0.65, 0.35);
          l.material.emissiveIntensity = lerp(0.3, 0.02, k);
        });
        I.stomach.material.emissiveIntensity = lerp(0.2, 0.02, k);
        xh.pose({ spine: [14, 0, 0], head: [18, 0, 0], lid: 1.0 });
        cam.position.copy(lerpV(V3(0.45, 1.45, 1.35), V3(0.25, 1.35, 0.95), eio(lt / d)));
        cam.lookAt(V3(0, 1.25, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.25, 0)), vignette: 0.72, t });
        blit();
        blackout(0.15 + k * 0.42);
        warning(540, 620, eob(seg(lt, 0.05, 0.4)));
        pill('ALL ORGANS SHUT DOWN', 540, 1180, eob(seg(lt, 0.15, 0.45)), '#FFFFFF', 'rgba(180,20,20,0.95)', 60);
      }
    });
    cue(st, 'heartbeat'); cue(st + 0.3, 'alarm', { dur: 1.0, gain: 0.7 });
  }

  // S10 · ARMORED TITANIUM PROBES CRUSHED & MELTED
  {
    const st = cut(6);
    add({
      id: 'S10', at: st, note: 'titanium probe crushing and glowing hot on Venus basalt',
      draw(lt, d, t, blit) {
        reset();
        updateEmbers(t, 2.0);
        hero.group.visible = false;
        probeGroup.visible = true;
        const crush = eio(seg(lt, 0.35, d * 0.85));
        probeGroup.scale.set(lerp(1, 1.14, crush), lerp(1, 0.62, crush), lerp(1, 1.12, crush));
        probeGroup.rotation.z = lerp(0, 0.18, crush);
        probeGroup.rotation.y = lerp(-0.3, 0.25, eio(lt / d));
        tiMat.emissiveIntensity = crush * 0.75;

        cam.position.copy(lerpV(V3(1.1, 1.15, 2.35), V3(0.55, 0.92, 1.55), eio(lt / d)));
        cam.lookAt(V3(0, 0.65, 0));
        E.render(V, cam, { ...VLOOK, bloom: 0.55, focus: cam.position.distanceTo(V3(0, 0.65, 0)), t });
        blit();
        pill('TITANIUM PROBES', 540, 300, eob(seg(lt, 0, 0.3)), '#FFD43B', 'rgba(18,8,4,0.9)', 62);
        pill('CRUSHED IN < 2 HOURS', 540, 1180, eob(seg(lt, 0.75, 1.15)), '#FF453A', 'rgba(25,8,6,0.92)', 58);
      }
    });
    cue(st, 'slam'); cue(st + 0.6, 'sizzle', { dur: 1.5, gain: 0.75 });
  }

  // S11 · FINALE: PRESSURIZED VOLCANIC FURNACE
  {
    const st = cut(7);
    add({
      id: 'S11', at: st, note: 'wide pull-back across volcanic Venus caldera furnace',
      draw(lt, d, t, blit) {
        reset();
        updateEmbers(t, 2.5, 1.6);
        hero.group.visible = false;
        probeGroup.visible = true;
        probeGroup.scale.set(1.12, 0.64, 1.1);
        probeGroup.rotation.z = 0.18;
        tiMat.emissiveIntensity = 0.65;

        cam.position.copy(lerpV(V3(0.4, 1.15, 2.1), V3(-0.8, 2.4, 5.4), eio(lt / d)));
        cam.lookAt(V3(0, 0.9, -2.5));
        E.render(V, cam, { ...VLOOK, bloom: 0.6, focus: 3.5, t });
        blit();
        pill('VOLCANIC FURNACE', 540, 310, eob(seg(lt, 0.15, 0.5)), '#FFD43B', 'rgba(20,8,4,0.92)', 66);
        pill('92 ATM · 900°F · ACID SKY', 540, 1180, eob(seg(lt, 0.55, 0.95)), '#FFFFFF', 'rgba(18,10,6,0.88)', 52);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.4, 'thud', { gain: 0.8 });
  }

  return { shots: S, cues: CUES };
}
