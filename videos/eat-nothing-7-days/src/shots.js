// What Happens If You Eat Nothing for 7 Days? — Deep Dive 3D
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

  const KLOOK = { aperture: 0.0022, maxblur: 0.007, bloom: 0.32, bloomThreshold: 0.72, exposure: 1.04, vignette: 0.22, grain: 0.014 };
  const XLOOK = { aperture: 0.0014, maxblur: 0.006, bloom: 0.72, bloomThreshold: 0.35, exposure: 1.08, vignette: 0.34, grain: 0.015 };
  const VES_LOOK = { aperture: 0.0022, maxblur: 0.008, bloom: 0.6, bloomThreshold: 0.45, exposure: 1.06, vignette: 0.38, grain: 0.015 };

  // ── 1. KITCHEN HERO SCENE ───────────────────────────────────────────────
  const K = SETS.kitchen(E);
  const hero = new Human({ skin: '#E5AA88', shirt: '#2563EB', pants: '#1E293B', hair: '#231710' });
  hero.group.position.set(0.05, 0, -0.55);
  K.scene.add(hero.group);

  // Empty ceramic dinner plate on counter / table
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.12, 0.025, 28),
    new THREE.MeshPhysicalMaterial({ color: '#F8FAFC', roughness: 0.15, clearcoat: 0.9 })
  );
  plate.position.set(-0.22, 0.97, -1.52);
  K.scene.add(plate);

  // ── 2. X-RAY STAGE: Liver, Stomach Acid, Brain + Ketones, Heart Shield ──
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88', hair: '#231710' });
  const xmat = SETS.xrayMaterial('#4FD1E8', 0.92);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // 3D Liver wedge inside right upper abdomen
  const liverMat = new THREE.MeshPhysicalMaterial({ color: '#B45309', emissive: '#F59E0B', emissiveIntensity: 0.65, roughness: 0.3, clearcoat: 0.7 });
  const liver = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.16, 16), liverMat);
  liver.rotation.z = -Math.PI * 0.62;
  liver.scale.set(1.0, 1.15, 0.7);
  liver.position.set(-0.065, 0.21, 0.035);
  I.group.add(liver);

  // Glycogen sugar spheres draining out of liver (S03)
  const glycGroup = new THREE.Group();
  const glycMat = new THREE.MeshBasicMaterial({ color: '#FDE047' });
  const glycDots = [];
  for (let i = 0; i < 18; i++) {
    const g = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), glycMat);
    g.userData = { bx: -0.065 + ((i % 4) - 1.5) * 0.02, by: 1.18 + (i % 3) * 0.03, ph: i / 18 };
    glycGroup.add(g);
    glycDots.push(g);
  }
  X.scene.add(glycGroup);

  // Stomach acid bubbles churning inside shrinking stomach (S05)
  const acidGroup = new THREE.Group();
  const acidMat = new THREE.MeshBasicMaterial({ color: '#A3E635' });
  const acidDots = [];
  for (let i = 0; i < 16; i++) {
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), acidMat);
    a.userData = { ang: (i / 16) * Math.PI * 2, r: 0.025 + (i % 3) * 0.012, ph: i / 16 };
    acidGroup.add(a);
    acidDots.push(a);
  }
  acidGroup.position.set(0.03, 1.13, 0.03);
  X.scene.add(acidGroup);

  // Translucent brain lobes inside X-ray head + glowing emerald/cyan ketone spheres (S06)
  const brainGroup = new THREE.Group();
  const brainMat = new THREE.MeshPhysicalMaterial({ color: '#10B981', emissive: '#22D3EE', emissiveIntensity: 0.85, roughness: 0.3, transparent: true, opacity: 0.85 });
  for (const s of [-1, 1]) {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.056, 20, 16), brainMat);
    lobe.scale.set(0.75, 1.0, 1.25);
    lobe.position.set(s * 0.036, 0.145, -0.005);
    brainGroup.add(lobe);
  }
  xh.head.add(brainGroup);

  const ketoneGroup = new THREE.Group();
  const ketoneMat = new THREE.MeshBasicMaterial({ color: '#34D399' });
  const ketoneDots = [];
  for (let i = 0; i < 28; i++) {
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.017, 12, 10), ketoneMat);
    k.userData = { x: ((i % 5) - 2) * 0.028, z: ((i % 3) - 1) * 0.022, ph: i / 28 };
    ketoneGroup.add(k);
    ketoneDots.push(k);
  }
  X.scene.add(ketoneGroup);

  // Protective cyan ring around heart (S08)
  const heartShield = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.007, 10, 32),
    new THREE.MeshBasicMaterial({ color: '#22D3EE', transparent: true, opacity: 0.85 })
  );
  heartShield.position.set(0.025, 0.36, 0.05);
  I.group.add(heartShield);

  // ── 3. MACRO BLOOD VESSEL (SETS.vessel + Autophagy Recycling & Ketones) ─
  const V = SETS.vessel(E);
  const autoGroup = new THREE.Group();
  const autoOrbMat = new THREE.MeshPhysicalMaterial({ color: '#10B981', emissive: '#34D399', emissiveIntensity: 1.0, roughness: 0.15, transparent: true, opacity: 0.72 });
  const junkMat = new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.7 });
  const autoPairs = [];
  for (let i = 0; i < 14; i++) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), autoOrbMat);
    const junk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), junkMat);
    const a = (i / 14) * Math.PI * 2;
    autoGroup.add(orb, junk);
    autoPairs.push({ orb, junk, a, r: 0.35 + (i % 4) * 0.16, z0: i * 1.5 });
  }
  V.scene.add(autoGroup);

  const FACE = V3(0.05, 1.66, -0.55);

  function resetAll() {
    hero.pose({});
    xh.pose({});
    xmat.uniforms.uCol.value.set('#4FD1E8');
    I.stomach.scale.setScalar(1);
    I.heart.scale.setScalar(1);
    liver.visible = true;
    liverMat.color.set('#B45309'); liverMat.emissive.set('#F59E0B'); liverMat.emissiveIntensity = 0.65;
    glycGroup.visible = false; acidGroup.visible = false;
    brainGroup.visible = false; ketoneGroup.visible = false;
    heartShield.visible = false;
    autoGroup.visible = false;
  }

  // ── S01 · HOOK: Day 0 in Kitchen beside empty plate ─────────────────────
  {
    const st = cut(0);
    add({ id: 'S01', at: st, note: 'day 0 zero calories in kitchen', draw(lt, d, t, blit) {
      resetAll();
      hero.pose({ head: [-3, -4, 0], shL: [24, 0, 14], elL: 45, shR: [24, 0, 14], elR: 45, lid: -0.15 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.68, 0.75), V3(0.14, 1.62, 0.35), k));
      cam.lookAt(FACE);
      E.render(K.scene, cam, { ...KLOOK, focus: cam.position.distanceTo(FACE) });
      blit();
      pill('DAY 0 · 0 CALORIES', W / 2, 290, lerp(0.88, 1, eo(seg(lt, 0, 0.22))), '#FFD43B', 'rgba(10,16,28,0.86)', 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'pop');
  }

  // ── S02 · ENGINE REWIRES: X-ray metabolic overview ────────────────────────
  {
    const st = mid(0);
    add({ id: 'S02', at: st, note: 'body rewires metabolic engine', draw(lt, d, t, blit) {
      resetAll();
      I.heart.scale.setScalar(1 + Math.abs(Math.sin(lt * 8)) * 0.22);
      liverMat.emissive.set('#22D3EE');
      liverMat.emissiveIntensity = 0.7 + Math.sin(lt * 10) * 0.3;

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.36, 1.38, 1.45), V3(0.15, 1.28, 0.92), k));
      cam.lookAt(0, 1.25, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.25, 0)) });
      blit();
      pill('METABOLIC ENGINE REWIRES', W / 2, 290, eob(seg(lt, 0, 0.22)), '#4FD1E8', 'rgba(8,14,26,0.88)', 50);
    } });
    cue(st, 'slide'); cue(st + 0.25, 'sparkle');
  }

  // ── S03 · HOUR 24: Liver Glycogen Burns Dry ──────────────────────────────
  {
    const st = cut(1);
    add({ id: 'S03', at: st, note: 'hour 24 liver glycogen drains dry', draw(lt, d, t, blit) {
      resetAll();
      const drain = eo(lt / d);
      liverMat.emissiveIntensity = lerp(0.95, 0.1, drain);
      liverMat.color.set('#B45309').lerp(new THREE.Color('#475569'), drain * 0.7);
      glycGroup.visible = true;
      glycDots.forEach((g) => {
        const ph = (lt * 1.4 + g.userData.ph) % 1;
        g.position.set(g.userData.bx + ph * 0.14, g.userData.by + ph * 0.16, 0.05);
        g.scale.setScalar(Math.max(0.01, (1 - drain * 0.75) * (1 - ph * 0.6)));
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(-0.28, 1.26, 0.96), V3(-0.14, 1.21, 0.62), k));
      cam.lookAt(-0.04, 1.18, 0.03);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(-0.04, 1.18, 0.03)) });
      blit();
      pill('HOUR 24 · GLYCOGEN EMPTY', W / 2, 290, eob(seg(lt, 0, 0.22)), '#F59E0B', 'rgba(8,14,26,0.88)', 52);
      const lp = screen(V3(-0.065, 1.18, 0.035), cam);
      label('LIVER SUGAR DRY', 780, 560, lp[0], lp[1], eob(seg(lt, 0.15, 0.4)));
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'sizzle');
  }

  // ── S04 · DAY 2 GHRELIN PEAKS: Hero clutching empty stomach ──────────────
  {
    const st = cut(2);
    add({ id: 'S04', at: st, note: 'day 2 hunger hormones peak hero clutches belly', draw(lt, d, t, blit) {
      resetAll();
      hero.pose({ spine: [16, 0, 0], head: [14, 0, 0], shL: [48, -22, 10], elL: 85, shR: [48, 22, 10], elR: 85, lid: 0.38 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.48, 1.15), V3(0.14, 1.38, 0.78), k));
      cam.lookAt(0.05, 1.28, -0.52);
      E.render(K.scene, cam, { ...KLOOK, focus: cam.position.distanceTo(V3(0.05, 1.28, -0.52)) });
      blit();
      pill('DAY 2 · GHRELIN SPIKES', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF6B6B', 'rgba(10,16,28,0.88)', 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'boing');
  }

  // ── S05 · CHURNING ACIDIC STOMACH SHRINKING ──────────────────────────────
  {
    const st = mid(2);
    add({ id: 'S05', at: st, note: 'empty stomach churning acid and shrinking', draw(lt, d, t, blit) {
      resetAll();
      const sq = lerp(1.0, 0.72, eo(lt / d)) + Math.sin(lt * 16) * 0.04;
      I.stomach.scale.setScalar(sq);
      acidGroup.visible = true;
      acidDots.forEach((a) => {
        const ph = (lt * 2.1 + a.userData.ph) % 1;
        a.position.set(Math.cos(a.userData.ang + lt * 6) * a.userData.r, Math.sin(ph * Math.PI) * 0.06 - 0.02, Math.sin(a.userData.ang + lt * 6) * a.userData.r);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.26, 1.24, 0.85), V3(0.12, 1.18, 0.54), k));
      cam.lookAt(0.03, 1.13, 0.03);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0.03, 1.13, 0.03)) });
      blit();
      pill('STOMACH CHURNS EMPTY', W / 2, 290, eob(seg(lt, 0, 0.22)), '#A3E635', 'rgba(8,14,26,0.88)', 52);
      const sp = screen(V3(0.03, 1.13, 0.03), cam);
      label('STOMACH ACID', 260, 560, sp[0], sp[1], eob(seg(lt, 0.15, 0.4)));
    } });
    cue(st, 'bubbles', { dur: 1.5 }); cue(st + 0.4, 'plop');
  }

  // ── S06 · DAY 3 KETOSIS: Emerald/cyan ketones light up brain in skull ────
  {
    const st = cut(3);
    add({ id: 'S06', at: st, note: 'day 3 emerald cyan ketones light up brain', draw(lt, d, t, blit) {
      resetAll();
      xmat.uniforms.uCol.value.set('#10B981');
      liverMat.color.set('#10B981'); liverMat.emissive.set('#34D399'); liverMat.emissiveIntensity = 1.25;
      brainGroup.visible = true;
      brainMat.emissiveIntensity = 0.5 + eo(lt / d) * 1.1;
      ketoneGroup.visible = true;
      ketoneDots.forEach((dot) => {
        const ph = (lt * 1.1 + dot.userData.ph) % 1;
        dot.position.set(lerp(-0.05, dot.userData.x, ph), lerp(1.18, 1.72, ph), dot.userData.z);
        dot.scale.setScalar(0.8 + Math.sin(ph * Math.PI) * 0.5);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.38, 1.38), V3(0.16, 1.56, 0.88), k));
      cam.lookAt(0, lerp(1.32, 1.58, k), 0);
      E.render(X.scene, cam, { ...XLOOK, bloom: 0.9, focus: cam.position.distanceTo(V3(0, 1.48, 0)) });
      blit();
      pill('DAY 3 · KETOSIS FUELS BRAIN', W / 2, 290, eob(seg(lt, 0, 0.22)), '#34D399', 'rgba(6,18,22,0.88)', 50);
      const bp = screen(V3(0, 1.7, 0), cam);
      label('KETONE FUEL', 760, 560, bp[0], bp[1], eob(seg(lt, 0.2, 0.5)));
    } });
    cue(st, 'sparkle'); cue(st + 0.5, 'pop');
  }

  // ── S07 · DAY 4 AUTOPHAGY: Cellular recycling particles in vessel ────────
  {
    const st = cut(4);
    add({ id: 'S07', at: st, note: 'day 4 autophagy recycles cellular junk in vessel', draw(lt, d, t, blit) {
      resetAll();
      const camZ = 4.0 - lt * 1.3;
      V.update(t * 0.8, camZ, 0.0, 0.12);
      autoGroup.visible = true;
      autoPairs.forEach((p, i) => {
        const z = camZ - 1.6 - ((p.z0 + lt * 1.3) % 14);
        const x = Math.cos(p.a + lt * 0.4) * p.r, y = Math.sin(p.a + lt * 0.4) * p.r;
        const cycle = (lt * 0.9 + i * 0.15) % 1;
        p.orb.position.set(x, y, z);
        p.orb.scale.setScalar(0.85 + Math.sin(cycle * Math.PI) * 0.35);
        p.junk.position.set(x + lerp(0.18, 0, eo(cycle)), y, z);
        p.junk.rotation.set(lt * 2 + i, lt * 1.5, 0);
        p.junk.scale.setScalar(Math.max(0.05, 1 - cycle));
      });

      cam.position.set(0.06, 0.04, camZ);
      cam.lookAt(0, 0, camZ - 3.0);
      E.render(V.scene, cam, { ...VES_LOOK, focus: 2.2 });
      blit();
      pill('DAY 4 · AUTOPHAGY CLEANUP', W / 2, 290, eob(seg(lt, 0, 0.22)), '#34D399', 'rgba(8,20,18,0.88)', 50);
      label('RECYCLING DAMAGED JUNK', W / 2, 1140, W / 2, 920, eob(seg(lt, 0.2, 0.5)));
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'bubbles', { dur: 1.5 }); cue(st + 0.9, 'sparkle');
  }

  // ── S08 · DAY 5 HEART PROTECTED: Strong glowing heart shield ─────────────
  {
    const st = cut(5);
    add({ id: 'S08', at: st, note: 'body protects heart muscle day 5', draw(lt, d, t, blit) {
      resetAll();
      xmat.uniforms.uCol.value.set('#22D3EE');
      heartShield.visible = true;
      const beat = 1 + Math.abs(Math.sin(lt * 6.5)) * 0.22;
      I.heart.scale.setScalar(beat);
      heartShield.scale.setScalar(1 + Math.sin(lt * 4) * 0.08);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.24, 1.38, 0.88), V3(0.1, 1.34, 0.55), k));
      cam.lookAt(0.02, 1.34, 0.03);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0.02, 1.34, 0.03)) });
      blit();
      pill('DAY 5 · HEART PROTECTED', W / 2, 290, eob(seg(lt, 0, 0.22)), '#22D3EE', 'rgba(8,14,26,0.88)', 52);
    } });
    cue(st, 'heartbeat'); cue(st + 0.45, 'sparkle');
  }

  // ── S09 · METABOLISM SLOWS: Calm slow-motion ketone flow in vessel ───────
  {
    const st = mid(5);
    add({ id: 'S09', at: st, note: 'metabolism slows down to conserve energy', draw(lt, d, t, blit) {
      resetAll();
      const camZ = 4.0 - lt * 0.65;
      V.update(t * 0.4, camZ, 0.0, 0.05);
      autoGroup.visible = true;
      autoPairs.forEach((p) => {
        const z = camZ - 1.6 - ((p.z0 + lt * 0.65) % 14);
        p.orb.position.set(Math.cos(p.a + lt * 0.2) * p.r, Math.sin(p.a + lt * 0.2) * p.r, z);
        p.orb.scale.setScalar(0.7);
        p.junk.scale.setScalar(0.01);
      });

      cam.position.set(0.04, 0.02, camZ);
      cam.lookAt(0, 0, camZ - 3.2);
      E.render(V.scene, cam, { ...VES_LOOK, focus: 2.2 });
      blit();
      pill('RESTING METABOLISM SLOWS', W / 2, 290, eob(seg(lt, 0, 0.22)), '#34D399', 'rgba(8,20,18,0.88)', 50);
    } });
    cue(st, 'slide'); cue(st + 0.4, 'heartbeat');
  }

  // ── S10 · DAY 7 ELECTROLYTE WARNING: Irregular heartbeat & dizzy pulse ───
  {
    const st = cut(6);
    add({ id: 'S10', at: st, note: 'day 7 electrolyte drop irregular heartbeat warning', draw(lt, d, t, blit) {
      resetAll();
      xmat.uniforms.uCol.value.set('#EF4444');
      // Irregular arrhythmic twitch
      const ph = (lt * 2.2) % 1;
      const err = (ph < 0.14 || (ph > 0.22 && ph < 0.34) || (ph > 0.72 && ph < 0.8)) ? 0.36 : 0;
      I.heart.scale.setScalar(1 + err);
      xh.pose({ spine: [10, 0, 0], head: [14, 0, 4], lid: 0.6 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.28, 1.38, 0.96), V3(0.12, 1.35, 0.62), k));
      cam.lookAt(0.02, 1.34, 0.03);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0.02, 1.34, 0.03)) });
      blit();
      blackout(Math.max(0, Math.sin(lt * 3.5) * 0.35));
      pill('DAY 7 · ELECTROLYTE DROP', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(20,6,10,0.9)', 52);
      warning(W / 2, 1140, 0.68 * eob(seg(lt, 0.1, 0.35)));
    } });
    cue(st, 'heartbeat'); cue(st + 0.3, 'alarm', { dur: 1.4 }); cue(st + 0.9, 'heartbeat');
  }

  // ── S11 · OUTRO: Hero standing strong in warm sunlit kitchen ─────────────
  {
    const st = cut(7);
    add({ id: 'S11', at: st, note: 'humans built to survive famine', draw(lt, d, t, blit) {
      resetAll();
      hero.pose({ head: [-2, 0, 0], shL: [14, 0, 12], elL: 25, shR: [14, 0, 12], elR: 25, lid: -0.1 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.16, 1.64, 0.55), V3(0.25, 1.66, 1.15), k));
      cam.lookAt(FACE);
      E.render(K.scene, cam, { ...KLOOK, focus: cam.position.distanceTo(FACE) });
      blit();
      pill('BUILT TO SURVIVE FAMINE', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFFFFF', 'rgba(10,16,28,0.88)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'sparkle');
  }

  return { shots: S, cues: CUES };
}
