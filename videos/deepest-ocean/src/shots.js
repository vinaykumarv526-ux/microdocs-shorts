// WHAT HAPPENS TO YOUR BODY AT THE BOTTOM OF THE OCEAN? : 3D Deep Dive Short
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

  const OLOOK = { aperture: 0.002, maxblur: 0.008, bloom: 0.45, bloomThreshold: 0.6, warm: -0.06 };
  const XLOOK = { aperture: 0.0015, bloom: 0.65, bloomThreshold: 0.35, vignette: 0.52, warm: -0.04 };

  // ── 1. ABYSSAL MARIANA TRENCH SCENE ───────────────────────────────────────
  const O = new THREE.Scene();
  O.environment = E.envMap;
  O.environmentIntensity = 0.25;
  O.background = new THREE.Color('#041E3A');
  O.fog = new THREE.FogExp2('#041E3A', 0.055);

  const oLights = lightRig(O, {
    key: '#66C7FF', keyI: 3.4, keyPos: [2.5, 8, 3.5],
    rimCol: '#1E88E5', rimI: 2.6, sky: '#1A5F9C', ground: '#020B18',
    hemiI: 1.0, shadowBox: 6, target: [0, 1, 0]
  });
  const abyssSpot = new THREE.PointLight('#38BDF8', 16, 14, 1.4);
  abyssSpot.position.set(0, 3.2, 2.0);
  O.add(abyssSpot);

  // Trench floor + flanking canyon walls
  const floorGeo = new THREE.PlaneGeometry(44, 44, 68, 68);
  floorGeo.rotateX(-Math.PI / 2);
  const fPos = floorGeo.attributes.position;
  for (let i = 0; i < fPos.count; i++) {
    const x = fPos.getX(i), z = fPos.getZ(i);
    const r = Math.hypot(x, z);
    const flat = clamp((r - 1.4) / 2.5, 0, 1);
    const canyon = Math.max(0, Math.abs(x) - 3.6) * 1.4;
    const h = (Math.sin(x * 0.9) * Math.cos(z * 0.8) * 0.25 + canyon) * flat;
    fPos.setY(i, h);
  }
  floorGeo.computeVertexNormals();
  const seabed = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({ color: '#0B1A2A', roughness: 0.92 }));
  seabed.receiveShadow = true;
  O.add(seabed);

  // Jagged trench rock spires
  const cliffMat = new THREE.MeshStandardMaterial({ color: '#091624', roughness: 0.95 });
  for (const [cx, cz, cr, ch] of [[-5.2, -7, 2.2, 9], [5.4, -8, 2.4, 10], [-6.8, -14, 3.2, 13], [6.5, -15, 3.0, 12]]) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(cr, ch, 9), cliffMat);
    c.position.set(cx, ch * 0.45, cz);
    O.add(c);
  }

  // Marine snow & bubbles (InstancedMesh)
  const NS = 160;
  const snowGeo = new THREE.SphereGeometry(0.018, 6, 6);
  const snowMat = new THREE.MeshBasicMaterial({ color: '#8AE2FF', transparent: true, opacity: 0.65 });
  const snow = new THREE.InstancedMesh(snowGeo, snowMat, NS);
  const snowSeeds = [];
  for (let i = 0; i < NS; i++) {
    snowSeeds.push([(Math.random() - 0.5) * 9, Math.random() * 6, (Math.random() - 0.5) * 9, 0.3 + Math.random() * 0.8, 0.5 + Math.random() * 1.2]);
  }
  O.add(snow);

  // Diver (Human in deep-sea wetsuit + visor + air tank)
  const diver = new Human({ skin: '#E0A88A', shirt: '#163A54', pants: '#0D2233', shoes: '#0B1722', hair: '#1C1612' });
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.145, 0.068, 0.06),
    new THREE.MeshPhysicalMaterial({ color: '#7DD3FC', roughness: 0.1, metalness: 0.2, transmission: 0.5, transparent: true, opacity: 0.78 })
  );
  visor.position.set(0, 0.125, 0.11);
  diver.head.add(visor);
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 0.42, 16),
    new THREE.MeshStandardMaterial({ color: '#FACC15', metalness: 0.5, roughness: 0.35 })
  );
  tank.position.set(0, 0.32, -0.17);
  diver.spine.add(tank);
  O.add(diver.group);

  // Submerged Mount Everest cone (S03)
  const everestGroup = new THREE.Group();
  everestGroup.position.set(0, 0, -5.5);
  const evRock = new THREE.Mesh(
    new THREE.ConeGeometry(3.2, 4.4, 7),
    new THREE.MeshStandardMaterial({ color: '#1E2D3D', roughness: 0.92 })
  );
  evRock.position.y = 2.2;
  everestGroup.add(evRock);
  const evSnow = new THREE.Mesh(
    new THREE.ConeGeometry(1.35, 1.85, 7),
    new THREE.MeshStandardMaterial({ color: '#CFE8FA', roughness: 0.7 })
  );
  evSnow.position.y = 3.55;
  everestGroup.add(evSnow);
  const mileBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 2.2, 8),
    new THREE.MeshBasicMaterial({ color: '#38BDF8' })
  );
  mileBar.position.set(1.6, 5.5, 0);
  everestGroup.add(mileBar);
  O.add(everestGroup);

  // Pressure shockwave sphere/rings (S02, S04, S05)
  const pRings = [];
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.024, 10, 44),
      new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.7 })
    );
    r.rotation.x = Math.PI / 2;
    O.add(r);
    pRings.push(r);
  }

  // Stacked 3D Jumbo Jets (S06)
  const jetsGroup = new THREE.Group();
  const jetMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', metalness: 0.65, roughness: 0.3, emissive: '#1D4ED8', emissiveIntensity: 0.25 });
  for (let j = 0; j < 6; j++) {
    const jet = new THREE.Group();
    const fuse = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.95, 6, 12), jetMat);
    fuse.rotation.z = Math.PI / 2;
    jet.add(fuse);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 1.05), jetMat);
    wing.position.set(-0.05, 0, 0);
    jet.add(wing);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.02), jetMat);
    tail.position.set(-0.46, 0.11, 0);
    jet.add(tail);
    jet.position.set(0, 1.25 + j * 0.44, 0);
    jet.rotation.y = 0.25;
    jetsGroup.add(jet);
  }
  O.add(jetsGroup);

  // Translucent 3D Mariana Ghost Fish (S10)
  const ghostFish = new THREE.Group();
  const gelMat = new THREE.MeshPhysicalMaterial({
    color: '#A5F3FC', roughness: 0.15, transmission: 0.45, transparent: true, opacity: 0.62,
    emissive: '#22D3EE', emissiveIntensity: 0.38
  });
  const innerBoneMat = new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.9 });
  const gfHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), gelMat);
  gfHead.scale.set(1.3, 0.95, 1.05);
  ghostFish.add(gfHead);
  const gfSkull = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), innerBoneMat);
  gfSkull.scale.set(1.2, 0.85, 0.9);
  gfSkull.position.set(0.05, 0.01, 0);
  ghostFish.add(gfSkull);
  const gfTailSegs = [];
  for (let k = 0; k < 6; k++) {
    const rad = lerp(0.18, 0.04, k / 5);
    const segM = new THREE.Mesh(new THREE.SphereGeometry(rad, 16, 12), gelMat);
    segM.position.set(-0.2 - k * 0.14, 0, 0);
    segM.scale.set(1.2, 0.85, 0.65);
    ghostFish.add(segM);
    gfTailSegs.push(segM);
  }
  const gfFinL = new THREE.Mesh(new THREE.CircleGeometry(0.18, 16), gelMat);
  gfFinL.material.side = THREE.DoubleSide;
  gfFinL.position.set(0.02, -0.05, 0.22);
  gfFinL.rotation.x = 0.5;
  const gfFinR = gfFinL.clone();
  gfFinR.position.z = -0.22;
  gfFinR.rotation.x = -0.5;
  ghostFish.add(gfFinL, gfFinR);
  const gfLight = new THREE.PointLight('#67E8F9', 8, 5);
  ghostFish.add(gfLight);
  O.add(ghostFish);

  // ── 2. X-RAY STAGE SCENE ──────────────────────────────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E0A88A' });
  const xmat = SETS.xrayMaterial('#38BDF8');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // ── 3. BLOOD VESSEL SCENE ─────────────────────────────────────────────────
  const B = SETS.vessel(E);

  const CYAN = new THREE.Color('#38BDF8');
  const ICE = new THREE.Color('#BAE6FD');
  const RED = new THREE.Color('#EF4444');
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

  function updateSnow(t, speed = 1.0, up = true) {
    for (let i = 0; i < NS; i++) {
      const [x0, y0, z0, sp, sz] = snowSeeds[i];
      const dir = up ? 1 : -1;
      const y = ((y0 + t * sp * speed * dir) % 6 + 6) % 6;
      _v.set(x0 + Math.sin(t + i) * 0.15, y, z0 + Math.cos(t * 0.8 + i) * 0.15);
      _q.identity();
      _s.setScalar(sz);
      _m.compose(_v, _q, _s);
      snow.setMatrixAt(i, _m);
    }
    snow.instanceMatrix.needsUpdate = true;
  }

  function setWaterDepth(darkK) {
    const col = new THREE.Color('#072E54').lerp(new THREE.Color('#010814'), darkK);
    O.background.copy(col);
    O.fog.color.copy(col);
    O.fog.density = lerp(0.038, 0.072, darkK);
  }

  function reset() {
    setWaterDepth(0.5);
    diver.group.visible = true;
    diver.group.position.set(0, 0, 0);
    diver.group.rotation.set(0, 0, 0);
    diver.group.scale.set(1, 1, 1);
    diver.pose({});
    everestGroup.visible = false;
    jetsGroup.visible = false;
    ghostFish.visible = false;
    pRings.forEach((r) => (r.visible = false));

    xh.pose({});
    xmat.uniforms.uCol.value.copy(CYAN);
    I.heart.scale.setScalar(1);
    I.heart.material.color.set('#D62839');
    I.heart.material.emissive.set('#D62839');
    I.lungs.forEach((l) => {
      l.scale.set(1, 1, 1);
      l.material.color.set('#F2A3AE');
      l.material.emissive.set('#F2A3AE');
    });
  }

  // ── 11 FAST DYNAMIC CUTS ──────────────────────────────────────────────────

  // S01 · HOOK: Plunging 36,000 ft down
  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'diver plunging down abyssal water column',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0, d));
        setWaterDepth(lerp(0.15, 0.72, k));
        updateSnow(t, 3.2, true);
        diver.group.position.set(0, lerp(1.6, 0.3, k), 0);
        diver.pose({
          spine: [12, 0, 0],
          shL: [140 + Math.sin(lt * 7) * 14, 0, 22], elL: 20,
          shR: [140 - Math.sin(lt * 7) * 14, 0, 22], elR: 20,
          hipL: [Math.sin(lt * 8) * 18, 0, 4], knL: 22,
          hipR: [-Math.sin(lt * 8) * 18, 0, 4], knR: 22
        });
        cam.position.copy(lerpV(V3(0.55, 3.2, 2.5), V3(0.28, 1.75, 1.5), eio(lt / d)));
        cam.lookAt(V3(0, diver.group.position.y + 1.1, 0));
        E.render(O, cam, { ...OLOOK, focus: cam.position.distanceTo(V3(0, diver.group.position.y + 1.1, 0)), t });
        blit();
        pill('36,000 FEET DOWN', 540, 310, eob(seg(lt, 0.05, 0.35)), '#38BDF8', 'rgba(4,12,24,0.9)', 62);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.3, 'bubbles', { dur: 1.4 });
  }

  // S02 · WATER TURNS INTO A HAMMER
  {
    const st = mid(0);
    add({
      id: 'S02', at: st, note: 'diver hits trench floor, pressure hammer wave',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.82);
        updateSnow(t, 1.2, true);
        const k = eo(seg(lt, 0, 0.5));
        diver.pose({
          spine: [lerp(10, 26, k), 0, 0],
          shL: [72, 18, 8], elL: 105,
          shR: [72, -18, 8], elR: 105,
          hipL: [-24, 0, 4], knL: 42,
          hipR: [-24, 0, 4], knR: 42
        });
        pRings.forEach((rg, idx) => {
          rg.visible = true;
          const ph = (lt * 1.8 + idx * 0.25) % 1;
          rg.position.set(0, lerp(2.2, 0.8, ph), 0);
          const sc = lerp(1.8, 0.4, ph);
          rg.scale.set(sc, sc, 1);
          rg.material.opacity = (1 - ph) * 0.8;
        });
        cam.position.copy(lerpV(V3(0.45, 1.35, 1.6), V3(0.22, 1.15, 1.05), eio(lt / d)));
        cam.lookAt(V3(0, 1.05, 0));
        E.render(O, cam, { ...OLOOK, focus: cam.position.distanceTo(V3(0, 1.05, 0)), t });
        blit();
        pill('MARIANA TRENCH FLOOR', 540, 1180, eob(seg(lt, 0.1, 0.4)), '#FFD43B', 'rgba(4,12,24,0.92)', 56);
      }
    });
    cue(st, 'slam');
  }

  // S03 · MOUNT EVEREST SUBMERGED
  {
    const st = cut(1);
    add({
      id: 'S03', at: st, note: 'submerged Mount Everest inside trench canyon',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.68);
        updateSnow(t, 0.9, false);
        diver.group.visible = false;
        everestGroup.visible = true;
        cam.position.copy(lerpV(V3(-2.4, 2.2, 3.8), V3(1.6, 5.2, 2.8), eio(lt / d)));
        cam.lookAt(V3(0, 3.3, -5.5));
        E.render(O, cam, { ...OLOOK, focus: 8.5, t });
        blit();
        pill('MT. EVEREST SUBMERGED', 540, 300, eob(seg(lt, 0, 0.35)), '#38BDF8', 'rgba(4,12,24,0.9)', 58);
        const [mx, my] = screen(V3(0, 4.4, -5.5), cam);
        label('29,031 FT PEAK', 740, 520, mx, my, eob(seg(lt, 0.35, 0.7)));
        pill('+1 MILE DARKNESS ABOVE', 540, 1180, eob(seg(lt, 1.2, 1.6)), '#FFFFFF', 'rgba(6,16,32,0.92)', 52);
      }
    });
    cue(st, 'slide'); cue(st + 0.5, 'thud', { gain: 0.7 });
  }

  // S04 · 16,000 PSI CRUSHING FORCE
  {
    const st = cut(2);
    add({
      id: 'S04', at: st, note: '16,000 PSI crushing diver from every direction',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.86);
        updateSnow(t, 1.5, true);
        const c = eo(seg(lt, 0, d * 0.7));
        diver.group.scale.set(lerp(1, 1.06, c), lerp(1, 0.88, c), lerp(1, 0.88, c));
        diver.pose({
          spine: [20, 0, 0], head: [15, 0, 0],
          shL: [65, 22, 4], elL: 115,
          shR: [65, -22, 4], elR: 115
        });
        pRings.forEach((rg, idx) => {
          rg.visible = true;
          const ph = (lt * 2.2 + idx * 0.25) % 1;
          rg.position.set(0, 1.15, 0);
          rg.rotation.set(Math.PI / 2 + idx * 0.4, idx * 0.6, lt);
          const sc = lerp(1.8, 0.42, ph);
          rg.scale.setScalar(sc);
          rg.material.color.set('#FF5722');
          rg.material.opacity = (1 - ph) * 0.85;
        });
        cam.position.copy(lerpV(V3(0.65, 1.48, 1.75), V3(0.32, 1.38, 1.1), eio(lt / d)));
        cam.lookAt(V3(0, 1.2, 0));
        E.render(O, cam, { ...OLOOK, focus: cam.position.distanceTo(V3(0, 1.2, 0)), t });
        blit();
        pill('16,000 PSI PRESSURE', 540, 300, eob(seg(lt, 0, 0.3)), '#FF453A', 'rgba(20,6,8,0.92)', 62);
      }
    });
    cue(st, 'slam'); cue(st + 0.3, 'alarm', { dur: 1.0, gain: 0.6 });
  }

  // S05 · CRUSHING EVERY SQUARE INCH
  {
    const st = mid(2);
    add({
      id: 'S05', at: st, note: 'tight close-up on diver visor buckling under pressure',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.9);
        const shake = Math.sin(lt * 34) * 0.006;
        diver.group.position.x = shake;
        diver.pose({ spine: [18, 0, 0], head: [14, -8, 4], shL: [85, 25, 0], elL: 120, shR: [85, -25, 0], elR: 120 });
        cam.position.copy(lerpV(V3(0.32, 1.56, 0.88), V3(-0.18, 1.52, 0.56), eio(lt / d)));
        cam.lookAt(V3(0, 1.48, 0.05));
        E.render(O, cam, { ...OLOOK, focus: cam.position.distanceTo(V3(0, 1.48, 0.05)), t });
        blit();
        pill('1,100x SURFACE PRESSURE', 540, 1180, eob(seg(lt, 0.1, 0.4)), '#FFD43B', 'rgba(8,14,24,0.92)', 54);
      }
    });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.25, 'pop');
  }

  // S06 · 50 JUMBO JETS STACKED ON CHEST
  {
    const st = cut(3);
    add({
      id: 'S06', at: st, note: 'stack of 3D jumbo jets pressing down on diver chest',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.75);
        updateSnow(t, 0.8, false);
        jetsGroup.visible = true;
        const drop = eo(seg(lt, 0.1, 0.85));
        jetsGroup.position.y = lerp(1.6, -0.35, drop);
        diver.group.position.set(0, -0.45, 0);
        diver.group.rotation.x = -Math.PI / 2; // lying flat on seabed
        diver.pose({ shL: [30, 0, 25], shR: [30, 0, 25], knL: 18, knR: 18 });

        cam.position.copy(lerpV(V3(1.5, 2.2, 3.6), V3(0.95, 1.15, 2.4), eio(lt / d)));
        cam.lookAt(V3(0, 1.2, 0));
        E.render(O, cam, { ...OLOOK, focus: cam.position.distanceTo(V3(0, 1.2, 0)), t });
        blit();
        pill('50 JUMBO JETS', 540, 300, eob(seg(lt, 0, 0.3)), '#FFD43B', 'rgba(4,12,24,0.9)', 66);
        pill('STACKED ON YOUR CHEST', 540, 1180, eob(seg(lt, 0.5, 0.9)), '#FFFFFF', 'rgba(180,25,25,0.92)', 54);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.55, 'slam');
  }

  // S07 · LUNGS IMPLODE & RIBCAGE SNAPS FLAT
  {
    const st = cut(4);
    add({
      id: 'S07', at: st, note: 'x-ray chest: lungs implode, ribcage snaps inward',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0.1, 0.75));
        xmat.uniforms.uCol.value.copy(CYAN).lerp(RED, k);
        xh.pose({ spine: [lerp(0, 20, k), 0, 0], head: [lerp(0, 14, k), 0, 0] });
        I.lungs.forEach((l) => {
          l.scale.set(lerp(1, 0.24, k), lerp(1, 0.45, k), lerp(1, 0.16, k));
          l.material.color.set('#F2A3AE').lerp(RED, k);
        });
        cam.position.copy(lerpV(V3(0.32, 1.44, 1.15), V3(0.14, 1.38, 0.72), eio(lt / d)));
        cam.lookAt(V3(0, 1.36, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.36, 0)), t });
        blit();
        pill('LUNGS & SINUSES IMPLODE', 540, 300, eob(seg(lt, 0, 0.3)), '#FF453A', 'rgba(22,6,10,0.92)', 54);
        const [lx, ly] = screen(V3(0.08, 1.38, 0.04), cam);
        label('RIBCAGE SNAPS FLAT', 750, 520, lx, ly, eob(seg(lt, 0.35, 0.7)));
      }
    });
    cue(st, 'inhale', { dur: 0.4 }); cue(st + 0.35, 'slam');
  }

  // S08 · NITROGEN DISSOLVES INTO BLOOD
  {
    const st = cut(5);
    add({
      id: 'S08', at: st, note: 'macro bloodstream flooded with nitrogen gas bubbles',
      draw(lt, d, t, blit) {
        const camZ = -lt * 2.0;
        B.update(t * 1.8, camZ, 0.95, 0.7);
        B.light.color.set('#67E8F9');
        cam.position.set(Math.sin(lt * 2) * 0.12, Math.cos(lt * 1.5) * 0.12, camZ);
        cam.lookAt(0, 0, camZ - 5);
        E.render(B.scene, cam, { aperture: 0.002, maxblur: 0.008, bloom: 0.45, focus: 3.0, warm: -0.08, t });
        blit();
        pill('NITROGEN DISSOLVES', 540, 300, eob(seg(lt, 0, 0.3)), '#38BDF8', 'rgba(4,12,24,0.9)', 60);
      }
    });
    cue(st, 'bubbles', { dur: 1.8 }); cue(st + 0.2, 'whoosh');
  }

  // S09 · NEAR-FREEZING WATER STOPS HEART
  {
    const st = mid(5);
    add({
      id: 'S09', at: st, note: 'x-ray freezing blue heart slowing and stopping',
      draw(lt, d, t, blit) {
        reset();
        const freeze = eo(seg(lt, 0.1, d * 0.85));
        xmat.uniforms.uCol.value.copy(ICE);
        const beat = freeze < 0.65 ? 1 + 0.25 * Math.pow(Math.sin(lt * 7 * (1 - freeze * 0.6)), 2) : 0.94;
        I.heart.scale.setScalar(beat);
        I.heart.material.color.set('#D62839').lerp(ICE, freeze);
        I.heart.material.emissive.set('#38BDF8');
        I.heart.material.emissiveIntensity = 0.25 + freeze * 0.45;
        xh.pose({ head: [10, -4, 0], lid: 0.8 });

        cam.position.copy(lerpV(V3(0.32, 1.44, 1.05), V3(0.16, 1.38, 0.68), eio(lt / d)));
        cam.lookAt(V3(0.02, 1.36, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0.02, 1.36, 0)), t });
        blit();
        const [hx, hy] = screen(V3(0.02, 1.38, 0.05), cam);
        label('HEART STOPS (34°F)', 740, 500, hx, hy, eob(seg(lt, 0.15, 0.45)));
        pill('NEAR-FREEZING WATER', 540, 1180, eob(seg(lt, 0.2, 0.5)), '#7DD3FC', 'rgba(4,14,28,0.92)', 58);
      }
    });
    cue(st, 'heartbeat'); cue(st + 0.8, 'tock');
  }

  // S10 · TRANSLUCENT GHOST FISH SURVIVE
  {
    const st = cut(6);
    add({
      id: 'S10', at: st, note: 'translucent glowing ghost fish gliding past camera',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.84);
        updateSnow(t, 1.4, false);
        diver.group.visible = false;
        ghostFish.visible = true;

        const glide = eio(lt / d);
        ghostFish.position.set(lerp(-0.9, 0.75, glide), 1.35 + Math.sin(lt * 3) * 0.08, lerp(-0.6, 0.25, glide));
        ghostFish.rotation.y = lerp(0.35, -0.25, glide);
        gfTailSegs.forEach((sg, idx) => {
          sg.position.z = Math.sin(lt * 8 - idx * 0.7) * (0.02 + idx * 0.015);
        });
        gfFinL.rotation.z = Math.sin(lt * 7) * 0.35;
        gfFinR.rotation.z = -Math.sin(lt * 7) * 0.35;

        cam.position.copy(lerpV(V3(0.35, 1.5, 1.8), V3(-0.15, 1.42, 1.15), glide));
        cam.lookAt(ghostFish.position);
        E.render(O, cam, { ...OLOOK, bloom: 0.62, focus: cam.position.distanceTo(ghostFish.position), t });
        blit();
        pill('GHOST FISH THRIVE HERE', 540, 300, eob(seg(lt, 0, 0.3)), '#67E8F9', 'rgba(4,12,24,0.9)', 58);
        pill('JELLY SKULLS · ZERO AIR', 540, 1180, eob(seg(lt, 0.8, 1.2)), '#FFFFFF', 'rgba(6,16,32,0.9)', 54);
      }
    });
    cue(st, 'sparkle'); cue(st + 0.3, 'bubbles', { dur: 1.5 });
  }

  // S11 · FINALE: PHYSICS ERASES HUMAN BODY
  {
    const st = cut(7);
    add({
      id: 'S11', at: st, note: 'wide abyssal pull-back: empty trench floor',
      draw(lt, d, t, blit) {
        reset();
        setWaterDepth(0.92);
        updateSnow(t, 1.0, false);
        diver.group.visible = false;
        ghostFish.visible = true;
        ghostFish.position.set(lerp(0.6, 1.8, eio(lt / d)), 1.5, -1.8);
        ghostFish.rotation.y = 0.2;

        cam.position.copy(lerpV(V3(0.1, 1.2, 1.4), V3(-0.5, 2.2, 4.4), eio(lt / d)));
        cam.lookAt(V3(0, 1.0, -2.5));
        E.render(O, cam, { ...OLOOK, focus: 3.5, t });
        blit();
        pill('AT THE OCEAN FLOOR', 540, 310, eob(seg(lt, 0.1, 0.4)), '#38BDF8', 'rgba(4,12,24,0.92)', 62);
        pill('PHYSICS ERASES THE BODY', 540, 1180, eob(seg(lt, 0.5, 0.9)), '#FF453A', 'rgba(20,6,8,0.92)', 56);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.4, 'thud', { gain: 0.85 });
  }

  return { shots: S, cues: CUES };
}
