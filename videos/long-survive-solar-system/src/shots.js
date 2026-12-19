// PARAMETRIC DEEP DIVE 3D SHOTS (16:9 WIDESCREEN): long-survive-solar-system
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Le, T } from './core/timing.js';
import { camera, lightRig } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import { label, pill, warning, blackout } from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }

function buildCustomWorld(E) {
  const scene = new THREE.Scene();
  scene.environment = E.envMap;
  scene.background = new THREE.Color('#2B110B');
  scene.fog = new THREE.FogExp2('#5B1E12', 0.085);
  lightRig(scene, {
    key: '#FF9A66', keyI: 3.4, keyPos: [2.6, 4.2, 3.2],
    rimCol: '#FF4D2E', rimI: 2.5,
    sky: '#FF9A66', ground: '#2B110B', hemiI: 0.85, shadowBox: 4
  });

  const floorMat = new THREE.MeshStandardMaterial({ color: '#7C2D12', roughness: 0.88, metalness: 0.1 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 36), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Landmark backdrop sphere + atmospheric ring
  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 28, 20),
    new THREE.MeshStandardMaterial({ color: '#FF4D2E', emissive: '#FF4D2E', emissiveIntensity: 0.42, roughness: 0.5 })
  );
  orb.position.set(1.9, 3.1, -6.2);
  scene.add(orb);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.8, 0.14, 14, 48),
    new THREE.MeshStandardMaterial({ color: '#FCA5A5', emissive: '#FF4D2E', emissiveIntensity: 0.3, roughness: 0.35 })
  );
  ring.position.set(1.9, 3.1, -6.2);
  ring.rotation.set(1.15, 0.35, 0);
  scene.add(ring);

  // Animated particle swarm
  const parts = [];
  const pMat = new THREE.MeshBasicMaterial({ color: '#FCA5A5' });
  const pGeo = new THREE.SphereGeometry(0.032, 8, 8);
  for (let i = 0; i < 48; i++) {
    const m = new THREE.Mesh(pGeo, pMat);
    const ang = i * 2.39996;
    const rad = 0.7 + (i % 7) * 0.42;
    m.userData = { ang, rad, y0: 0.25 + (i % 9) * 0.32, spd: 0.6 + (i % 5) * 0.25 };
    m.position.set(Math.cos(ang) * rad, m.userData.y0, Math.sin(ang) * rad - 0.6);
    scene.add(m);
    parts.push(m);
  }

  const update = (t, intensity = 1) => {
    ring.rotation.z = t * 0.22;
    orb.position.y = 3.1 + Math.sin(t * 0.9) * 0.12;
    parts.forEach((m, idx) => {
      const u = m.userData;
      const a = u.ang + t * u.spd * (0.4 + intensity * 0.8);
      m.position.x = Math.cos(a) * u.rad;
      m.position.z = Math.sin(a) * u.rad - 0.6;
      const shape = 'dust';
      if (shape === 'snow') {
        m.position.y = 3.2 - ((t * u.spd + idx * 0.21) % 3.1);
      } else if (shape === 'bubbles' || shape === 'sparks') {
        m.position.y = 0.15 + ((t * u.spd * 1.1 + idx * 0.19) % 2.9);
      } else {
        m.position.y = u.y0 + Math.sin(t * 2.2 + idx) * 0.18;
      }
    });
  };
  return { scene, update, orb, ring };
}

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const mid = (i) => (L(i) + Le(i)) * 0.5;
  const cam = camera(34);

  const WLOOK = { aperture: 0.0022, maxblur: 0.009, bloom: 0.42 };
  const XLOOK = { aperture: 0.0014, bloom: 0.72, bloomThreshold: 0.3, vignette: 0.55 };
  const VLOOK = { aperture: 0.002, bloom: 0.55, bloomThreshold: 0.35, vignette: 0.45 };

  const ENV = buildCustomWorld(E);
  const hero = new Human({ skin: '#E5AA88', shirt: '#F8FAFC', pants: '#171C28', hair: '#1B140E' });
  hero.group.position.set(0, 0, -0.5);
  ENV.scene.add(hero.group);

  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88' });
  const xmat = SETS.xrayMaterial('#D97706', 1.05);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  // Translucent pulsing brain orb inside skull for neural shots
  const brainMat = new THREE.MeshBasicMaterial({ color: '#FF5D8F', transparent: true, opacity: 0.78 });
  const brainOrb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 20, 16), brainMat);
  brainOrb.position.set(0, 0.145, -0.005);
  xh.head.add(brainOrb);
  X.scene.add(xh.group);

  const V = SETS.vessel(E);

  const CYAN = new THREE.Color('#D97706');
  const AMBER = new THREE.Color('#FFB020');
  const RED = new THREE.Color('#FF2836');

  const reset = () => {
    hero.group.position.set(0, 0, -0.5);
    hero.group.rotation.set(0, 0, 0);
    hero.pose({});
    xh.group.position.set(0, 0, 0);
    xh.pose({});
    I.heart.scale.setScalar(1);
    I.lungs.forEach((l) => l.scale.setScalar(1));
    I.stomach.scale.setScalar(1);
    brainOrb.scale.setScalar(1);
    xmat.uniforms.uCol.value.copy(CYAN);
  };
  const FACE = V3(0, 1.66, -0.5);
  const CHEST = V3(0, 1.32, -0.5);
  const XFACE = V3(0, 1.64, 0);
  const XCHEST = V3(0, 1.32, 0);

  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'line 1 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 1.3);
        const k = eio(lt / d);
        hero.pose({ head: [-5, Math.sin(lt * 2.5) * 6, 0], shL: [28, 0, 14], shR: [28, 0, -14], elL: 45, elR: 45, lid: -0.25 });
        cam.position.copy(lerpV(V3(0.45, 1.76, 0.9), V3(0.16, 1.68, 0.25), k));
        cam.lookAt(FACE);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(FACE), t });
        blit();
        pill('PLANET 1: MERCURY +800°F', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.2, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(1);
    add({
      id: 'S02', at: st, note: 'line 2 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 1.7);
        const jolt = Math.sin(lt * 26) * 0.012;
        hero.group.position.x = jolt;
        hero.pose({ head: [8, -8, -4], spine: [10, 0, 0], shL: [52, 12, 10], shR: [52, -12, 10], elL: 85, elR: 85, lid: 0.15 });
        cam.position.copy(lerpV(V3(-0.35, 1.65, 0.45), V3(0.28, 1.52, 0.85), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(CHEST), t });
        blit();
        pill('ONLY EARTH  ·  SUSTAINS LIFE', 960, 115, eob(seg(lt, 0.0, 0.3)), '#FFFFFF', 'rgba(180,25,25,0.88)', 38);
      }
    });
    cue(st, 'slam'); cue(st + 0.15, 'pop', { gain: 0.65 });
  }

  {
    const st = cut(2);
    add({
      id: 'S03', at: st, note: 'line 3 3D visual',
      draw(lt, d, t, blit) {
        reset();
        xmat.uniforms.uCol.value.lerpColors(CYAN, AMBER, eio(lt / d));
        I.lungs.forEach((l) => l.scale.set(1 + 0.22 * Math.sin(lt * 7), 1 - 0.15 * Math.sin(lt * 7), 1 + 0.22 * Math.sin(lt * 7)));
        xh.pose({ head: [5, -6, 0], spine: [6, 0, 0], shL: [18, 0, 8], shR: [18, 0, -8] });
        cam.position.copy(lerpV(V3(0.45, 1.55, 1.35), V3(0.18, 1.44, 0.78), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCHEST), t });
        blit();
        const [sx, sy] = screen(XCHEST, cam);
        label('PLANET 2: VENUS 92 ATM', 1280, 340, sx, sy, eob(seg(lt, 0.12, 0.45)));
      }
    });
    cue(st, 'whoosh'); cue(st + 0.25, 'alarm', { gain: 0.75 });
  }

  {
    const st = cut(3);
    add({
      id: 'S04', at: st, note: 'line 4 3D visual',
      draw(lt, d, t, blit) {
        V.update(t, lt * 1.9, 0.45, 0.1);
        cam.position.copy(lerpV(V3(0.08, 0.04, 1.6), V3(-0.06, -0.02, -0.2), eio(lt / d)));
        cam.lookAt(0, 0, -2.5);
        E.render(V.scene, cam, { ...VLOOK, focus: 1.8, t });
        blit();
        pill('PLANET 3: MARS 0.6% AIR', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FF6B6B', 'rgba(28,8,10,0.9)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.18, 'bubbles', { dur: 1.2, gain: 0.65 });
  }

  {
    const st = cut(4);
    add({
      id: 'S05', at: st, note: 'line 5 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 2.2);
        const k = eo(lt / d);
        hero.group.position.set(Math.sin(lt * 32) * 0.015, -lerp(0, 0.14, k), -0.5);
        hero.pose({ spine: [lerp(6, 26, k), 0, 0], head: [lerp(4, 18, k), -6, 0], shL: [65, 18, 22], shR: [65, -18, 22], hipL: [25, 0, 4], hipR: [25, 0, 4], knL: 42, knR: 42, lid: 0.5 });
        cam.position.copy(lerpV(V3(0.85, 1.75, 1.65), V3(0.32, 1.28, 0.92), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(CHEST), t });
        blit();
        pill('HALF BLISTERS  ·  LUNGS BOIL DRY', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 38);
      }
    });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.25, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(5);
    add({
      id: 'S06', at: st, note: 'line 6 3D visual',
      draw(lt, d, t, blit) {
        reset();
        const pulse = 0.65 + 0.35 * Math.sin(lt * 11);
        xmat.uniforms.uCol.value.copy(RED).multiplyScalar(pulse);
        I.heart.scale.setScalar(1 + 0.38 * Math.pow(Math.sin(lt * 14), 2));
        xh.pose({ head: [16, 0, 0], spine: [18, 0, 0], shL: [24, 0, 14], shR: [24, 0, -14], lid: 0.82 });
        cam.position.copy(lerpV(V3(0.62, 1.38, 1.9), V3(0.24, 1.28, 1.05), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCHEST), vignette: 0.72, t });
        blit();
        
        
        pill('PLANET 4: JUPITER CRUSH', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(185,20,25,0.94)', 46);
      }
    });
    cue(st, 'slam', { gain: 0.85 });
  }

  {
    const st = cut(6);
    add({
      id: 'S07', at: st, note: 'line 7 3D visual',
      draw(lt, d, t, blit) {
        reset();
        xmat.uniforms.uCol.value.lerpColors(AMBER, RED, eio(lt / d));
        brainOrb.scale.setScalar(1 + 0.35 * Math.abs(Math.sin(lt * 9)));
        xh.pose({ head: [10 + Math.sin(lt * 8) * 3, 5, -4], lid: 0.45 });
        cam.position.copy(lerpV(V3(-0.36, 1.72, 0.75), V3(0.12, 1.66, 0.48), eio(lt / d)));
        cam.lookAt(XFACE);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XFACE), t });
        blit();
        const [bx, by] = screen(V3(0, 1.74, 0.04), cam);
        label('PLANET 2: VENUS 92 ATM', 620, 260, bx, by, eob(seg(lt, 0.1, 0.4)));
        pill('92X PRESSURE  ·  CRUSHES CHEST', 960, 755, eob(seg(lt, 0.25, 0.55)), '#FFD43B', 'rgba(18,12,18,0.88)', 38);
      }
    });
    cue(st, 'pop', { gain: 0.7 }); cue(st + 0.2, 'heartbeat', { gain: 0.85 });
  }

  {
    const st = cut(7);
    add({
      id: 'S08', at: st, note: 'line 8 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 2.2);
        const k = eo(lt / d);
        hero.group.position.set(Math.sin(lt * 32) * 0.015, -lerp(0, 0.14, k), -0.5);
        hero.pose({ spine: [lerp(6, 26, k), 0, 0], head: [lerp(4, 18, k), -6, 0], shL: [65, 18, 22], shR: [65, -18, 22], hipL: [25, 0, 4], hipR: [25, 0, 4], knL: 42, knR: 42, lid: 0.5 });
        cam.position.copy(lerpV(V3(0.85, 1.75, 1.65), V3(0.32, 1.28, 0.92), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(CHEST), t });
        blit();
        pill('900°F AIR  ·  MELTS SOLID LEAD', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 38);
      }
    });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.25, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(8);
    add({
      id: 'S09', at: st, note: 'line 9 3D visual',
      draw(lt, d, t, blit) {
        V.update(t, lt * 1.9, 0.85, 0.4);
        cam.position.copy(lerpV(V3(0.08, 0.04, 1.6), V3(-0.06, -0.02, -0.2), eio(lt / d)));
        cam.lookAt(0, 0, -2.5);
        E.render(V.scene, cam, { ...VLOOK, focus: 1.8, t });
        blit();
        pill('PLANET 4: JUPITER CRUSH', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FF6B6B', 'rgba(28,8,10,0.9)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.18, 'bubbles', { dur: 1.2, gain: 0.65 });
  }

  {
    const st = cut(9);
    add({
      id: 'S10', at: st, note: 'line 10 3D visual',
      draw(lt, d, t, blit) {
        reset();
        const pulse = 0.65 + 0.35 * Math.sin(lt * 11);
        xmat.uniforms.uCol.value.copy(RED).multiplyScalar(pulse);
        I.heart.scale.setScalar(1 + 0.38 * Math.pow(Math.sin(lt * 14), 2));
        xh.pose({ head: [16, 0, 0], spine: [18, 0, 0], shL: [24, 0, 14], shR: [24, 0, -14], lid: 0.82 });
        cam.position.copy(lerpV(V3(0.62, 1.38, 1.9), V3(0.24, 1.28, 1.05), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCHEST), vignette: 0.72, t });
        blit();
        blackout(0.25 + 0.2 * Math.sin(lt * 7));
        warning(960, 470, eob(seg(lt, 0.15, 0.45)));
        pill('PLANET 4: JUPITER CRUSH', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(185,20,25,0.94)', 46);
      }
    });
    cue(st, 'alarm', { gain: 0.85 });
  }

  {
    const st = cut(10);
    add({
      id: 'S11', at: st, note: 'line 11 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 1.3);
        const k = eio(lt / d);
        hero.pose({ head: [-5, Math.sin(lt * 2.5) * 6, 0], shL: [28, 0, 14], shR: [28, 0, -14], elL: 45, elR: 45, lid: -0.25 });
        cam.position.copy(lerpV(V3(0.45, 1.76, 0.9), V3(0.16, 1.68, 0.25), k));
        cam.lookAt(FACE);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(FACE), t });
        blit();
        pill('PLANET 1: MERCURY +800°F', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.2, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(11);
    add({
      id: 'S12', at: st, note: 'line 12 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 1.7);
        const jolt = Math.sin(lt * 26) * 0.012;
        hero.group.position.x = jolt;
        hero.pose({ head: [8, -8, -4], spine: [10, 0, 0], shL: [52, 12, 10], shR: [52, -12, 10], elL: 85, elR: 85, lid: 0.15 });
        cam.position.copy(lerpV(V3(-0.35, 1.65, 0.45), V3(0.28, 1.52, 0.85), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(CHEST), t });
        blit();
        pill('15 SECONDS  ·  TOTAL BLACKOUT', 960, 115, eob(seg(lt, 0.0, 0.3)), '#FFFFFF', 'rgba(180,25,25,0.88)', 38);
      }
    });
    cue(st, 'slam'); cue(st + 0.15, 'pop', { gain: 0.65 });
  }

  {
    const st = cut(12);
    add({
      id: 'S13', at: st, note: 'line 13 3D visual',
      draw(lt, d, t, blit) {
        reset();
        xmat.uniforms.uCol.value.lerpColors(CYAN, AMBER, eio(lt / d));
        I.lungs.forEach((l) => l.scale.set(1 + 0.22 * Math.sin(lt * 7), 1 - 0.15 * Math.sin(lt * 7), 1 + 0.22 * Math.sin(lt * 7)));
        xh.pose({ head: [5, -6, 0], spine: [6, 0, 0], shL: [18, 0, 8], shR: [18, 0, -8] });
        cam.position.copy(lerpV(V3(0.45, 1.55, 1.35), V3(0.18, 1.44, 0.78), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCHEST), t });
        blit();
        const [sx, sy] = screen(XCHEST, cam);
        label('PLANET 2: VENUS 92 ATM', 1280, 340, sx, sy, eob(seg(lt, 0.12, 0.45)));
      }
    });
    cue(st, 'whoosh'); cue(st + 0.25, 'alarm', { gain: 0.75 });
  }

  {
    const st = cut(13);
    add({
      id: 'S14', at: st, note: 'line 14 3D visual',
      draw(lt, d, t, blit) {
        V.update(t, lt * 1.9, 0.45, 0.1);
        cam.position.copy(lerpV(V3(0.08, 0.04, 1.6), V3(-0.06, -0.02, -0.2), eio(lt / d)));
        cam.lookAt(0, 0, -2.5);
        E.render(V.scene, cam, { ...VLOOK, focus: 1.8, t });
        blit();
        pill('PLANET 3: MARS 0.6% AIR', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FF6B6B', 'rgba(28,8,10,0.9)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.18, 'bubbles', { dur: 1.2, gain: 0.65 });
  }

  {
    const st = cut(14);
    add({
      id: 'S15', at: st, note: 'line 15 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 2.2);
        const k = eo(lt / d);
        hero.group.position.set(Math.sin(lt * 32) * 0.015, -lerp(0, 0.14, k), -0.5);
        hero.pose({ spine: [lerp(6, 26, k), 0, 0], head: [lerp(4, 18, k), -6, 0], shL: [65, 18, 22], shR: [65, -18, 22], hipL: [25, 0, 4], hipR: [25, 0, 4], knL: 42, knR: 42, lid: 0.5 });
        cam.position.copy(lerpV(V3(0.85, 1.75, 1.65), V3(0.32, 1.28, 0.92), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(CHEST), t });
        blit();
        pill('HYDROGEN TURNS  ·  LIQUID METAL', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 38);
      }
    });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.25, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(15);
    add({
      id: 'S16', at: st, note: 'line 16 3D visual',
      draw(lt, d, t, blit) {
        reset();
        const pulse = 0.65 + 0.35 * Math.sin(lt * 11);
        xmat.uniforms.uCol.value.copy(RED).multiplyScalar(pulse);
        I.heart.scale.setScalar(1 + 0.38 * Math.pow(Math.sin(lt * 14), 2));
        xh.pose({ head: [16, 0, 0], spine: [18, 0, 0], shL: [24, 0, 14], shR: [24, 0, -14], lid: 0.82 });
        cam.position.copy(lerpV(V3(0.62, 1.38, 1.9), V3(0.24, 1.28, 1.05), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCHEST), vignette: 0.72, t });
        blit();
        
        
        pill('PLANET 4: JUPITER CRUSH', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(185,20,25,0.94)', 46);
      }
    });
    cue(st, 'slam', { gain: 0.85 });
  }

  {
    const st = cut(16);
    add({
      id: 'S17', at: st, note: 'line 17 3D visual',
      draw(lt, d, t, blit) {
        reset();
        xmat.uniforms.uCol.value.lerpColors(AMBER, RED, eio(lt / d));
        brainOrb.scale.setScalar(1 + 0.35 * Math.abs(Math.sin(lt * 9)));
        xh.pose({ head: [10 + Math.sin(lt * 8) * 3, 5, -4], lid: 0.45 });
        cam.position.copy(lerpV(V3(-0.36, 1.72, 0.75), V3(0.12, 1.66, 0.48), eio(lt / d)));
        cam.lookAt(XFACE);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XFACE), t });
        blit();
        const [bx, by] = screen(V3(0, 1.74, 0.04), cam);
        label('PLANET 2: VENUS 92 ATM', 620, 260, bx, by, eob(seg(lt, 0.1, 0.4)));
        pill('THICK AIR LETS  ·  HUMANS FLY', 960, 755, eob(seg(lt, 0.25, 0.55)), '#FFD43B', 'rgba(18,12,18,0.88)', 38);
      }
    });
    cue(st, 'pop', { gain: 0.7 }); cue(st + 0.2, 'heartbeat', { gain: 0.85 });
  }

  {
    const st = cut(17);
    add({
      id: 'S18', at: st, note: 'line 18 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 2.2);
        const k = eo(lt / d);
        hero.group.position.set(Math.sin(lt * 32) * 0.015, -lerp(0, 0.14, k), -0.5);
        hero.pose({ spine: [lerp(6, 26, k), 0, 0], head: [lerp(4, 18, k), -6, 0], shL: [65, 18, 22], shR: [65, -18, 22], hipL: [25, 0, 4], hipR: [25, 0, 4], knL: 42, knR: 42, lid: 0.5 });
        cam.position.copy(lerpV(V3(0.85, 1.75, 1.65), V3(0.32, 1.28, 0.92), eio(lt / d)));
        cam.lookAt(CHEST);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(CHEST), t });
        blit();
        pill('NEPTUNE  ·  RAINS SOLID DIAMONDS', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 38);
      }
    });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.25, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(18);
    add({
      id: 'S19', at: st, note: 'line 19 3D visual',
      draw(lt, d, t, blit) {
        V.update(t, lt * 1.9, 0.85, 0.4);
        cam.position.copy(lerpV(V3(0.08, 0.04, 1.6), V3(-0.06, -0.02, -0.2), eio(lt / d)));
        cam.lookAt(0, 0, -2.5);
        E.render(V.scene, cam, { ...VLOOK, focus: 1.8, t });
        blit();
        pill('PLANET 4: JUPITER CRUSH', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FF6B6B', 'rgba(28,8,10,0.9)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.18, 'bubbles', { dur: 1.2, gain: 0.65 });
  }

  {
    const st = cut(19);
    add({
      id: 'S20', at: st, note: 'line 20 3D visual',
      draw(lt, d, t, blit) {
        reset();
        const pulse = 0.65 + 0.35 * Math.sin(lt * 11);
        xmat.uniforms.uCol.value.copy(RED).multiplyScalar(pulse);
        I.heart.scale.setScalar(1 + 0.38 * Math.pow(Math.sin(lt * 14), 2));
        xh.pose({ head: [16, 0, 0], spine: [18, 0, 0], shL: [24, 0, 14], shR: [24, 0, -14], lid: 0.82 });
        cam.position.copy(lerpV(V3(0.62, 1.38, 1.9), V3(0.24, 1.28, 1.05), eio(lt / d)));
        cam.lookAt(XCHEST);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCHEST), vignette: 0.72, t });
        blit();
        blackout(0.25 + 0.2 * Math.sin(lt * 7));
        warning(960, 470, eob(seg(lt, 0.15, 0.45)));
        pill('PLANET 4: JUPITER CRUSH', 960, 115, eob(seg(lt, 0.05, 0.35)), '#FFFFFF', 'rgba(185,20,25,0.94)', 46);
      }
    });
    cue(st, 'alarm', { gain: 0.85 });
  }

  {
    const st = cut(20);
    add({
      id: 'S21', at: st, note: 'line 21 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 1.3);
        const k = eio(lt / d);
        hero.pose({ head: [-5, Math.sin(lt * 2.5) * 6, 0], shL: [28, 0, 14], shR: [28, 0, -14], elL: 45, elR: 45, lid: -0.25 });
        cam.position.copy(lerpV(V3(0.45, 1.76, 0.9), V3(0.16, 1.68, 0.25), k));
        cam.lookAt(FACE);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(FACE), t });
        blit();
        pill('PLANET 1: MERCURY +800°F', 960, 115, eob(seg(lt, 0.05, 0.35)), '#F59E0B', 'rgba(10,12,18,0.88)', 46);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.2, 'alarm', { gain: 0.7 });
  }

  {
    const st = cut(21);
    add({
      id: 'S22', at: st, note: 'line 22 3D visual',
      draw(lt, d, t, blit) {
        reset();
        ENV.update(t, 1.1);
        const k = eo(seg(lt, 0, 0.85));
        hero.pose({ head: [lerp(12, -2, k), 0, 0], spine: [lerp(10, 0, k), 0, 0], lid: lerp(0.7, -0.1, k), look: [0, 0] });
        cam.position.copy(lerpV(V3(0.25, 1.55, 0.95), V3(0.0, 1.62, 2.35), eio(lt / d)));
        cam.lookAt(0, 1.25, -0.5);
        E.render(ENV.scene, cam, { ...WLOOK, focus: cam.position.distanceTo(V3(0, 1.25, -0.5)), t });
        blit();
        pill('PLANET 1: MERCURY +800°F', 960, 115, eob(seg(lt, 0.1, 0.45)), '#F59E0B', 'rgba(10,12,18,0.88)', 46);
        pill('BUILT ONLY  ·  FOR EARTH', 960, 755, eob(seg(lt, 0.35, 0.7)), '#FFFFFF', 'rgba(15,23,42,0.85)', 38);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.25, 'sparkle', { gain: 0.55 });
  }
  return { shots: S, cues: CUES };
}
