// WHAT IF EARTH SUDDENLY LOST HALF ITS AIR? : 3D Deep Dive Short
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

function makeEarthTex() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#0D4A8A';
  g.fillRect(0, 0, 512, 256);
  // Continents
  g.fillStyle = '#2E7D4A';
  for (const [x, y, rx, ry, rot] of [
    [130, 95, 42, 34, 0.3], [160, 155, 24, 40, -0.2],
    [275, 85, 38, 28, 0.1], [295, 138, 30, 38, 0.2],
    [375, 92, 58, 36, -0.1], [425, 168, 26, 20, 0.2]
  ]) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  // Polar ice caps
  g.fillStyle = '#E8F4FA';
  g.fillRect(0, 0, 512, 24);
  g.fillRect(0, 232, 512, 24);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildShots(E) {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera(32);

  const ALOOK = { aperture: 0.002, maxblur: 0.008, bloom: 0.42, bloomThreshold: 0.65 };
  const XLOOK = { aperture: 0.0015, bloom: 0.65, bloomThreshold: 0.35, vignette: 0.52 };
  const PLOOK = { aperture: 0.001, bloom: 0.55, bloomThreshold: 0.5, vignette: 0.45 };

  // ── 1. BEACH / EVEREST / SKY HORIZON SCENE ────────────────────────────────
  const A = new THREE.Scene();
  A.environment = E.envMap;
  A.environmentIntensity = 0.3;
  const AZURE = new THREE.Color('#4BA3E3');
  const INDIGO = new THREE.Color('#0E1138');
  A.background = AZURE.clone();
  A.fog = new THREE.FogExp2('#4BA3E3', 0.018);

  const aLights = lightRig(A, {
    key: '#FFF1D6', keyI: 3.8, keyPos: [4, 7, 4],
    rimCol: '#99CCFF', rimI: 1.8, sky: '#88C8F2', ground: '#C4A87E',
    hemiI: 1.0, shadowBox: 6, target: [0, 1, 0]
  });

  // Beach sand & ocean plane
  const sand = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 20),
    new THREE.MeshStandardMaterial({ color: '#E2CDA0', roughness: 0.9 })
  );
  sand.rotation.x = -Math.PI / 2;
  sand.position.z = 4;
  sand.receiveShadow = true;
  A.add(sand);

  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 30),
    new THREE.MeshPhysicalMaterial({ color: '#1B6CA8', roughness: 0.25, clearcoat: 0.6 })
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.set(0, -0.04, -14);
  A.add(ocean);

  // Towering Mount Everest rocky snow peak on horizon (S02)
  const everest = new THREE.Group();
  everest.position.set(0, -0.2, -14);
  const mRock = new THREE.Mesh(
    new THREE.ConeGeometry(5.5, 7.6, 6),
    new THREE.MeshStandardMaterial({ color: '#394352', roughness: 0.92 })
  );
  mRock.position.y = 3.8;
  everest.add(mRock);
  const mSnow = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 3.2, 6),
    new THREE.MeshStandardMaterial({ color: '#F1F5F9', roughness: 0.65 })
  );
  mSnow.position.y = 6.0;
  everest.add(mSnow);
  A.add(everest);

  // Midday stars (fade in as sky shifts to bruised indigo in S06/S08/S09)
  const starsGeo = new THREE.BufferGeometry();
  const starPts = [];
  for (let i = 0; i < 240; i++) {
    starPts.push((Math.random() - 0.5) * 45, 4 + Math.random() * 22, -18 - Math.random() * 14);
  }
  starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPts, 3));
  const starMat = new THREE.PointsMaterial({ color: '#FFFFFF', size: 0.14, transparent: true, opacity: 0 });
  const skyStars = new THREE.Points(starsGeo, starMat);
  A.add(skyStars);

  // Air shockwave ring (S01)
  const airWave = new THREE.Mesh(
    new THREE.TorusGeometry(1.1, 0.04, 12, 48),
    new THREE.MeshBasicMaterial({ color: '#93C5FD', transparent: true, opacity: 0.7 })
  );
  airWave.rotation.x = Math.PI / 2;
  A.add(airWave);

  // Boiling water bubbles & steam plumes (S07)
  const NB = 140;
  const boilMat = new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.75 });
  const boilMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.055, 10, 8), boilMat, NB);
  const boilSeeds = [];
  for (let i = 0; i < NB; i++) {
    boilSeeds.push([(Math.random() - 0.5) * 10, Math.random() * 2.5, -2.5 - Math.random() * 10, 0.6 + Math.random() * 1.6, 0.5 + Math.random() * 1.4]);
  }
  A.add(boilMesh);

  // UV Beams (S08)
  const uvBeams = [];
  const uvMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#C026D3').multiplyScalar(1.6), transparent: true, opacity: 0.75 });
  for (let i = 0; i < 8; i++) {
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 14, 12), uvMat);
    beam.position.set((i - 3.5) * 0.75, 5, -0.5 - (i % 3) * 0.9);
    beam.rotation.z = 0.24;
    A.add(beam);
    uvBeams.push(beam);
  }

  // Streaking Meteors (S09)
  const meteors = [];
  const meteorRockMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF6B1A').multiplyScalar(1.8) });
  const trailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FACC15').multiplyScalar(1.5), transparent: true, opacity: 0.75 });
  for (let i = 0; i < 6; i++) {
    const mg = new THREE.Group();
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), meteorRockMat);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 2.4, 10), trailMat);
    tail.position.y = 1.2;
    mg.add(rock, tail);
    mg.rotation.z = 0.48;
    A.add(mg);
    meteors.push(mg);
  }

  // Hero on beach
  const hero = new Human({ skin: '#E5AA88', shirt: '#E05A47', pants: '#334155', hair: '#2A1B12' });
  hero.group.position.set(0, 0, 0);
  A.add(hero.group);

  // ── 2. X-RAY STAGE SCENE ──────────────────────────────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88' });
  const xmat = SETS.xrayMaterial('#38BDF8');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  const brainMat = new THREE.MeshPhysicalMaterial({
    color: '#F472B6', emissive: '#EC4899', emissiveIntensity: 0.75,
    roughness: 0.35, transparent: true, opacity: 0.9
  });
  const brainMesh = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 16), brainMat);
  brainMesh.scale.set(0.95, 0.85, 1.15);
  brainMesh.position.set(0, 0.155, -0.005);
  xh.head.add(brainMesh);

  // ── 3. BLOOD VESSEL SCENE ─────────────────────────────────────────────────
  const B = SETS.vessel(E);

  // ── 4. ORBITAL PLANET EARTH SCENE ─────────────────────────────────────────
  const P = new THREE.Scene();
  P.background = new THREE.Color('#02050D');
  const pStarPts = [];
  for (let i = 0; i < 400; i++) {
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1), r = 35;
    pStarPts.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
  }
  const pStarGeo = new THREE.BufferGeometry();
  pStarGeo.setAttribute('position', new THREE.Float32BufferAttribute(pStarPts, 3));
  P.add(new THREE.Points(pStarGeo, new THREE.PointsMaterial({ color: '#FFFFFF', size: 0.14 })));

  const sunLight = new THREE.DirectionalLight('#FFF5E0', 3.4);
  sunLight.position.set(6, 3, 5);
  P.add(sunLight);
  P.add(new THREE.AmbientLight('#1E3A5F', 0.45));

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 48, 36),
    new THREE.MeshStandardMaterial({ map: makeEarthTex(), roughness: 0.65 })
  );
  P.add(earth);

  const iceMat = new THREE.MeshStandardMaterial({
    color: '#E0F2FE', emissive: '#7DD3FC', emissiveIntensity: 0.18,
    roughness: 0.45, transparent: true, opacity: 0
  });
  const iceShell = new THREE.Mesh(new THREE.SphereGeometry(1.41, 40, 28), iceMat);
  P.add(iceShell);

  const atmoMat = new THREE.MeshBasicMaterial({
    color: '#38BDF8', transparent: true, opacity: 0.28, side: THREE.BackSide
  });
  const atmoShell = new THREE.Mesh(new THREE.SphereGeometry(1.56, 40, 28), atmoMat);
  P.add(atmoShell);

  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

  function setSkyShift(k) {
    const c = AZURE.clone().lerp(INDIGO, k);
    A.background.copy(c);
    A.fog.color.copy(c);
    starMat.opacity = clamp((k - 0.35) / 0.65, 0, 1);
    aLights.key.intensity = lerp(3.8, 1.9, k);
  }

  function reset() {
    setSkyShift(0);
    hero.group.visible = true;
    hero.group.position.set(0, 0, 0);
    hero.pose({});
    everest.visible = true;
    airWave.visible = false;
    boilMesh.visible = false;
    uvBeams.forEach((b) => (b.visible = false));
    meteors.forEach((m) => (m.visible = false));

    xh.pose({});
    xmat.uniforms.uCol.value.set('#38BDF8');
    I.lungs.forEach((l) => l.scale.set(1, 1, 1));
    I.heart.scale.setScalar(1);
    brainMesh.visible = false;
    brainMat.color.set('#F472B6');
    brainMat.emissive.set('#EC4899');
    brainMat.emissiveIntensity = 0.75;
  }

  // ── 11 FAST DYNAMIC CUTS ──────────────────────────────────────────────────

  // S01 · HOOK: Beach loses 50% of its air
  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'beach shockwave: Earth loses half its atmosphere',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0, d));
        setSkyShift(k * 0.25);
        airWave.visible = true;
        const sc = lerp(0.5, 4.5, k);
        airWave.position.set(0, 1.3, 0);
        airWave.scale.setScalar(sc);
        airWave.material.opacity = (1 - k) * 0.8;
        hero.pose({
          spine: [lerp(0, 10, k), 0, 0],
          head: [lerp(0, -10, k), Math.sin(lt * 5) * 6, 0],
          shL: [lerp(10, 72, k), 16, 10], elL: 95,
          shR: [lerp(10, 48, k), -10, 16], elR: 75,
          lid: -0.2
        });
        cam.position.copy(lerpV(V3(0.55, 1.72, 1.8), V3(0.24, 1.62, 0.92), eio(lt / d)));
        cam.lookAt(V3(0, 1.56, 0));
        E.render(A, cam, { ...ALOOK, focus: cam.position.distanceTo(V3(0, 1.56, 0)), t });
        blit();
        pill('-50% ATMOSPHERE', 540, 310, eob(seg(lt, 0.05, 0.35)), '#38BDF8', 'rgba(8,14,28,0.9)', 62);
      }
    });
    cue(st, 'whoosh');
  }

  // S02 · EVERY BEACH FEELS LIKE EVEREST
  {
    const st = mid(0);
    add({
      id: 'S02', at: st, note: 'camera sweeps to jagged Mount Everest peak behind shore',
      draw(lt, d, t, blit) {
        reset();
        setSkyShift(0.32);
        hero.pose({ spine: [14, 0, 0], shL: [75, 15, 8], elL: 105, shR: [65, -15, 10], elR: 95, lid: 0.3 });
        cam.position.copy(lerpV(V3(-0.35, 1.55, 1.65), V3(0.55, 2.25, 2.35), eio(lt / d)));
        cam.lookAt(V3(0, 2.5, -8));
        E.render(A, cam, { ...ALOOK, focus: 6.5, t });
        blit();
        pill('EVERY BEACH = MT. EVEREST', 540, 1180, eob(seg(lt, 0.1, 0.45)), '#FFD43B', 'rgba(8,14,28,0.92)', 54);
      }
    });
    cue(st, 'slide'); cue(st + 0.3, 'thud', { gain: 0.7 });
  }

  // S03 · LUNGS STARVE FOR OXYGEN
  {
    const st = cut(1);
    add({
      id: 'S03', at: st, note: 'x-ray lungs struggling to inflate under 50% pressure',
      draw(lt, d, t, blit) {
        reset();
        const k = Math.sin(lt * 7) * 0.08;
        xh.pose({ spine: [8, 0, 0], head: [-6, 0, 0], shL: [18, 0, 10], shR: [18, 0, 10] });
        I.lungs.forEach((l) => {
          l.scale.set(0.68 + k, 0.74 + k, 0.68 + k);
        });
        cam.position.copy(lerpV(V3(0.34, 1.44, 1.15), V3(0.18, 1.38, 0.78), eio(lt / d)));
        cam.lookAt(V3(0, 1.36, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.36, 0)), t });
        blit();
        pill('50% AIR PRESSURE', 540, 300, eob(seg(lt, 0, 0.3)), '#38BDF8', 'rgba(8,14,28,0.9)', 60);
        const [lx, ly] = screen(V3(0.08, 1.38, 0.04), cam);
        label('OXYGEN STARVED', 750, 520, lx, ly, eob(seg(lt, 0.25, 0.55)));
      }
    });
    cue(st, 'inhale', { dur: 0.9 }); cue(st + 0.4, 'pop');
  }

  // S04 · BLOOD OXYGEN CRASHES
  {
    const st = cut(2);
    add({
      id: 'S04', at: st, note: 'bloodstream macro: red cells turn dark deoxygenated',
      draw(lt, d, t, blit) {
        const camZ = -lt * 1.9;
        const dark = eo(seg(lt, 0.1, d * 0.85));
        B.update(t * 1.6, camZ, 0.35 * dark, dark * 0.95);
        cam.position.set(Math.sin(lt * 1.8) * 0.1, Math.cos(lt * 1.6) * 0.1, camZ);
        cam.lookAt(0, 0, camZ - 5);
        E.render(B.scene, cam, { aperture: 0.002, maxblur: 0.008, bloom: 0.42, focus: 3.0, t });
        blit();
        pill('BLOOD OXYGEN CRASHES', 540, 300, eob(seg(lt, 0, 0.3)), '#FF453A', 'rgba(24,6,8,0.92)', 58);
      }
    });
    cue(st, 'heartbeat'); cue(st + 0.2, 'whoosh');
  }

  // S05 · HYPOXIA BLACKOUT IN 2 MINUTES
  {
    const st = mid(2);
    add({
      id: 'S05', at: st, note: 'x-ray skull: hypoxic brain fading + blackout vignette',
      draw(lt, d, t, blit) {
        reset();
        brainMesh.visible = true;
        const fade = eo(seg(lt, 0.1, d * 0.85));
        xmat.uniforms.uCol.value.set('#38BDF8').lerp(new THREE.Color('#6366F1'), fade);
        brainMat.color.set('#F472B6').lerp(new THREE.Color('#3B2F63'), fade);
        brainMat.emissive.set('#6366F1');
        brainMat.emissiveIntensity = lerp(0.85, 0.06, fade);
        xh.pose({ head: [lerp(0, 22, fade), -6, 0], lid: lerp(0.2, 0.95, fade) });

        cam.position.copy(lerpV(V3(0.36, 1.72, 0.92), V3(0.18, 1.66, 0.62), eio(lt / d)));
        cam.lookAt(V3(0, 1.65, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.65, 0)), t });
        blit();
        blackout(0.2 + fade * 0.48);
        const [bx, by] = screen(V3(0, 1.72, 0.03), cam);
        label('HYPOXIA BLACKOUT', 740, 500, bx, by, eob(seg(lt, 0.1, 0.4)));
        pill('BLACKOUT IN 2 MINUTES', 540, 1180, eob(seg(lt, 0.2, 0.5)), '#FFFFFF', 'rgba(120,20,20,0.94)', 56);
      }
    });
    cue(st, 'alarm', { dur: 1.0, gain: 0.65 }); cue(st + 0.6, 'tock');
  }

  // S06 · NOON SKY SHIFTS TO BRUISED INDIGO
  {
    const st = cut(3);
    add({
      id: 'S06', at: st, note: 'sky dome shifts from midday azure to bruised dark indigo',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(seg(lt, 0.1, d * 0.8));
        setSkyShift(k);
        hero.pose({ head: [-28, 8, 0], shL: [25, 0, 18], shR: [25, 0, 18], lid: -0.25 });
        cam.position.copy(lerpV(V3(0.45, 1.15, 1.45), V3(0.2, 0.72, 1.15), eio(lt / d)));
        cam.lookAt(V3(0, 2.35, -3.5));
        E.render(A, cam, { ...ALOOK, focus: 3.5, t });
        blit();
        pill('MIDDAY SKY AT NOON', 540, 300, eob(seg(lt, 0, 0.3)), '#93C5FD', 'rgba(8,10,28,0.9)', 58);
        pill('TURNS BRUISED INDIGO', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#A855F7', 'rgba(14,10,32,0.92)', 56);
      }
    });
    cue(st, 'slide'); cue(st + 0.4, 'whoosh');
  }

  // S07 · WATER BOILING POINT DROPS
  {
    const st = cut(4);
    add({
      id: 'S07', at: st, note: 'low pressure boiling bubbles and vapor rising off ocean',
      draw(lt, d, t, blit) {
        reset();
        setSkyShift(0.85);
        hero.group.visible = false;
        boilMesh.visible = true;
        for (let i = 0; i < NB; i++) {
          const [x0, y0, z0, sp, sz] = boilSeeds[i];
          const y = ((y0 + t * sp * 1.8) % 2.6);
          _v.set(x0 + Math.sin(t * 3 + i) * 0.15, y, z0);
          _q.identity();
          _s.setScalar(sz * (0.6 + 0.4 * (y / 2.6)));
          _m.compose(_v, _q, _s);
          boilMesh.setMatrixAt(i, _m);
        }
        boilMesh.instanceMatrix.needsUpdate = true;
        cam.position.copy(lerpV(V3(-0.6, 0.85, -1.0), V3(0.5, 0.55, -2.5), eio(lt / d)));
        cam.lookAt(V3(0, 0.4, -7.5));
        E.render(A, cam, { ...ALOOK, focus: 4.5, t });
        blit();
        pill('LOWER BOILING POINT', 540, 300, eob(seg(lt, 0, 0.3)), '#FFD43B', 'rgba(8,12,24,0.9)', 60);
        pill('LAKES & OCEANS VAPORIZE', 540, 1180, eob(seg(lt, 0.8, 1.2)), '#67E8F9', 'rgba(8,14,28,0.92)', 54);
      }
    });
    cue(st, 'bubbles', { dur: 1.8 }); cue(st + 0.5, 'sizzle', { dur: 1.3 });
  }

  // S08 · BLAZING UV RAYS SLAM THROUGH
  {
    const st = cut(5);
    add({
      id: 'S08', at: st, note: 'scorching violet UV rays slashing down onto hero',
      draw(lt, d, t, blit) {
        reset();
        setSkyShift(0.92);
        uvBeams.forEach((b, idx) => {
          b.visible = true;
          b.position.x = (idx - 3.5) * 0.65 + Math.sin(lt * 8 + idx) * 0.08;
        });
        hero.pose({
          spine: [14, 0, 0],
          head: [10, 0, 0],
          shL: [115, 25, 10], elL: 105,
          shR: [115, -25, 10], elR: 105,
          lid: 0.9
        });
        cam.position.copy(lerpV(V3(0.65, 1.45, 2.1), V3(0.28, 1.52, 1.2), eio(lt / d)));
        cam.lookAt(V3(0, 1.38, 0));
        E.render(A, cam, { ...ALOOK, bloom: 0.72, focus: cam.position.distanceTo(V3(0, 1.38, 0)), t });
        blit();
        pill('SHIELDING GONE', 540, 300, eob(seg(lt, 0, 0.3)), '#E879F9', 'rgba(20,6,28,0.92)', 62);
        pill('LETHAL UV RAYS', 540, 1180, eob(seg(lt, 0.35, 0.7)), '#FFFFFF', 'rgba(130,20,160,0.92)', 58);
      }
    });
    cue(st, 'sizzle', { dur: 1.3 }); cue(st + 0.2, 'alarm', { dur: 1.0, gain: 0.6 });
  }

  // S09 · STREAKING METEORS SLAM EARTH
  {
    const st = mid(5);
    add({
      id: 'S09', at: st, note: 'fiery meteors streaking down across dark sky',
      draw(lt, d, t, blit) {
        reset();
        setSkyShift(0.95);
        hero.group.visible = false;
        meteors.forEach((mg, idx) => {
          mg.visible = true;
          const ph = ((lt * 1.3 + idx * 0.22) % 1);
          mg.position.set(lerp(-3.5 + idx * 1.4, -0.5 + idx * 1.1, ph), lerp(7.5, -0.5, ph), -5 - (idx % 3) * 2.5);
        });
        cam.position.copy(lerpV(V3(-0.4, 1.2, 2.2), V3(0.3, 1.8, 1.6), eio(lt / d)));
        cam.lookAt(V3(0, 2.4, -6));
        E.render(A, cam, { ...ALOOK, bloom: 0.78, focus: 6.5, t });
        blit();
        pill('METEORS SLAM UNCHECKED', 540, 300, eob(seg(lt, 0, 0.3)), '#FF6B2B', 'rgba(24,8,4,0.92)', 56);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.45, 'slam');
  }

  // S10 · EARTH PLUNGES INTO DEEP FREEZE
  {
    const st = cut(6);
    add({
      id: 'S10', at: st, note: 'orbital 3D Earth freezing over as atmosphere thins',
      draw(lt, d, t, blit) {
        const freeze = eio(seg(lt, 0.1, d * 0.85));
        earth.rotation.y = lt * 0.35;
        iceShell.rotation.y = earth.rotation.y;
        iceMat.opacity = lerp(0.05, 0.78, freeze);
        atmoMat.opacity = lerp(0.28, 0.08, freeze);

        cam.position.copy(lerpV(V3(0.5, 0.4, 5.2), V3(0.1, 0.2, 4.1), eio(lt / d)));
        cam.lookAt(V3(0, 0, 0));
        E.render(P, cam, { ...PLOOK, focus: cam.position.length(), t });
        blit();
        pill('WITHIN HOURS', 540, 300, eob(seg(lt, 0, 0.3)), '#7DD3FC', 'rgba(4,12,26,0.92)', 62);
        pill('EARTH PLUNGES INTO FREEZE', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#FFFFFF', 'rgba(12,35,68,0.92)', 52);
      }
    });
    cue(st, 'slide'); cue(st + 0.5, 'thud', { gain: 0.8 });
  }

  // S11 · FINALE: INVISIBLE BLANKET OF AIR
  {
    const st = cut(7);
    add({
      id: 'S11', at: st, note: 'Earth with vibrant protective atmosphere blanket',
      draw(lt, d, t, blit) {
        earth.rotation.y = 0.8 + lt * 0.25;
        iceMat.opacity = 0;
        atmoMat.opacity = 0.38 + 0.06 * Math.sin(lt * 3);

        cam.position.copy(lerpV(V3(0.1, 0.15, 4.1), V3(-0.35, 0.35, 4.8), eio(lt / d)));
        cam.lookAt(V3(0, 0, 0));
        E.render(P, cam, { ...PLOOK, bloom: 0.65, focus: cam.position.length(), t });
        blit();
        pill('INVISIBLE BLANKET OF AIR', 540, 310, eob(seg(lt, 0.1, 0.45)), '#38BDF8', 'rgba(4,12,26,0.92)', 58);
        pill('KEEPS YOUR BLOOD ALIVE', 540, 1180, eob(seg(lt, 0.55, 0.95)), '#4ADE80', 'rgba(6,24,14,0.92)', 56);
      }
    });
    cue(st, 'sparkle'); cue(st + 0.4, 'heartbeat');
  }

  return { shots: S, cues: CUES };
}
