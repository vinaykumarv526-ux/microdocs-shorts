// What 10G Acceleration Does to the Human Body — Deep Dive 3D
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

  const JET_LOOK = { aperture: 0.0016, maxblur: 0.006, bloom: 0.45, bloomThreshold: 0.65, exposure: 1.08, vignette: 0.28, grain: 0.014 };
  const XLOOK = { aperture: 0.0014, maxblur: 0.006, bloom: 0.7, bloomThreshold: 0.35, exposure: 1.08, vignette: 0.35, grain: 0.015 };
  const VES_LOOK = { aperture: 0.0022, maxblur: 0.008, bloom: 0.55, bloomThreshold: 0.45, exposure: 1.05, vignette: 0.4, grain: 0.015 };

  // ── 1. FIGHTER JET COCKPIT + SPEED STREAKS SCENE ────────────────────────
  const JET = new THREE.Scene();
  JET.environment = E.envMap; JET.environmentIntensity = 0.4;
  JET.background = new THREE.Color('#1B4D7E');
  JET.fog = new THREE.Fog('#3B78A8', 8, 36);
  lightRig(JET, { key: '#FFF4DC', keyI: 3.5, keyPos: [2.5, 4.5, 3], rimCol: '#93C5FD', rimI: 2.2, sky: '#BAE6FD', ground: '#1E293B', hemiI: 1.0, shadowBox: 3.5 });

  // Roaring speed streaks outside canopy
  const streaks = new THREE.Group();
  const streakMat = new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.72 });
  const streakList = [];
  for (let i = 0; i < 65; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 1.4 + (i % 4) * 0.7), streakMat);
    const a = (i * 2.3999) % (Math.PI * 2);
    const r = 1.6 + (i % 7) * 0.65;
    m.userData = { x: Math.cos(a) * r, y: 0.8 + Math.sin(a) * r, z0: (i * 1.7) % 24 };
    streaks.add(m);
    streakList.push(m);
  }
  JET.add(streaks);

  // Cockpit assembly (ejection seat, console, HUD glass, canopy frame)
  const cockpit = new THREE.Group();
  const metalDark = new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.45, metalness: 0.6 });
  const seatMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.75 });
  const hudMat = new THREE.MeshBasicMaterial({ color: '#22C55E', transparent: true, opacity: 0.38, side: THREE.DoubleSide });

  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.54, 1.02, 0.14), seatMat);
  seatBack.position.set(0, 1.05, -0.22);
  seatBack.rotation.x = -0.22;
  cockpit.add(seatBack);

  const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.16), new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.6 }));
  headrest.position.set(0, 1.62, -0.34);
  cockpit.add(headrest);

  const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.56), seatMat);
  seatBase.position.set(0, 0.54, 0.05);
  cockpit.add(seatBase);

  // Armrests & flight stick
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.55), metalDark);
    arm.position.set(s * 0.34, 0.82, 0.08);
    cockpit.add(arm);
  }
  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.26, 12), metalDark);
  stick.position.set(0, 0.74, 0.36);
  stick.rotation.x = -0.15;
  cockpit.add(stick);

  // Instrument panel & glowing green HUD glass
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.38, 0.36), metalDark);
  dash.position.set(0, 0.88, 0.58);
  cockpit.add(dash);
  const hudGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.34), hudMat);
  hudGlass.position.set(0, 1.24, 0.55);
  hudGlass.rotation.x = -0.35;
  cockpit.add(hudGlass);

  // Canopy arch ribs + jet nose
  const canopyArch = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.035, 10, 32, Math.PI), metalDark);
  canopyArch.position.set(0, 1.32, 0.24);
  cockpit.add(canopyArch);
  const sideRailL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 1.5), metalDark);
  sideRailL.position.set(-0.56, 1.06, 0.12);
  const sideRailR = sideRailL.clone(); sideRailR.position.x = 0.56;
  cockpit.add(sideRailL, sideRailR);

  // Pilot in flight suit + helmet
  const pilot = new Human({ skin: '#E5AA88', shirt: '#475E3B', pants: '#3A4D31', shoes: '#1E293B', hair: '#241710' });
  pilot.group.position.set(0, -0.34, 0.02);
  const pHelm = new THREE.Mesh(new THREE.SphereGeometry(0.145, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.68), new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.3, metalness: 0.2 }));
  pHelm.position.set(0, 0.155, -0.015);
  pHelm.rotation.x = -0.15;
  pilot.head.add(pHelm);
  cockpit.add(pilot.group);

  // Downward G-force arrows for S02
  const gArrows = new THREE.Group();
  const arrowMat = new THREE.MeshBasicMaterial({ color: '#FF3B4E' });
  for (const x of [-0.32, 0.32]) {
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 12), arrowMat);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.12, 14), arrowMat);
    tip.position.y = -0.2;
    tip.rotation.x = Math.PI;
    const arr = new THREE.Group();
    arr.add(shaft, tip);
    arr.position.set(x, 1.55, 0.1);
    gArrows.add(arr);
  }
  cockpit.add(gArrows);
  JET.add(cockpit);

  // ── 2. MACRO BLOOD VESSEL (SETS.vessel) ─────────────────────────────────
  const V = SETS.vessel(E);

  // ── 3. X-RAY STAGE (Draining skull blood, pooling legs, G-suit squeeze) ─
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88', hair: '#241710' });
  const xmat = SETS.xrayMaterial('#4FD1E8', 0.92);
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // Blood drainage droplets inside X-ray body (S06 & S10)
  const bloodDrops = new THREE.Group();
  const bdMat = new THREE.MeshBasicMaterial({ color: '#FF2438' });
  const bdGeo = new THREE.SphereGeometry(0.022, 12, 10);
  const bdItems = [];
  for (let i = 0; i < 36; i++) {
    const b = new THREE.Mesh(bdGeo, bdMat);
    const side = (i % 2 === 0 ? -1 : 1) * (0.04 + (i % 3) * 0.025);
    b.userData = { x: side, z: ((i % 5) - 2) * 0.015, ph: (i / 36) };
    bloodDrops.add(b);
    bdItems.push(b);
  }
  X.scene.add(bloodDrops);

  // Inflatable G-suit leg cuffs around thighs & shins for S10
  const gCuffs = [];
  const cuffMat = new THREE.MeshStandardMaterial({ color: '#FACC15', emissive: '#EAB308', emissiveIntensity: 0.45, roughness: 0.3, transparent: true, opacity: 0.82 });
  for (const leg of [xh.leg.L, xh.leg.R]) {
    const thighCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.34, 20, 1, true), cuffMat);
    thighCuff.position.set(0, -0.21, 0);
    leg.hip.add(thighCuff);
    const shinCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.058, 0.32, 20, 1, true), cuffMat);
    shinCuff.position.set(0, -0.19, 0);
    leg.kn.add(shinCuff);
    gCuffs.push(thighCuff, shinCuff);
  }

  function updateStreaks(t, speed = 22) {
    streakList.forEach((m) => {
      const z = 4 - ((m.userData.z0 + t * speed) % 24);
      m.position.set(m.userData.x, m.userData.y, z);
    });
  }

  function resetAll() {
    cockpit.rotation.set(0, 0, 0);
    pilot.pose({ spine: [-12, 0, 0], head: [-4, 0, 0], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, shL: [35, 0, 14], elL: 72, shR: [35, 0, 14], elR: 72 });
    gArrows.visible = false;
    xh.group.visible = false; xh.pose({});
    xmat.uniforms.uCol.value.set('#4FD1E8');
    I.heart.scale.setScalar(1);
    I.lungs.forEach((l) => l.scale.setScalar(1));
    bloodDrops.visible = false;
    gCuffs.forEach((c) => { c.visible = false; c.scale.setScalar(1); });
  }

  // ── S01 · HOOK: 10G inside roaring fighter jet cockpit ───────────────────
  {
    const st = cut(0);
    add({ id: 'S01', at: st, note: '10G inside fighter jet cockpit', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 28);
      cockpit.rotation.z = Math.sin(lt * 3) * 0.04;
      const shake = Math.sin(lt * 48) * 0.008;
      pilot.pose({ spine: [-16, 0, 0], head: [-10, 0, 0], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, shL: [40, 0, 16], elL: 75, shR: [40, 0, 16], elR: 75, lid: 0.2 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.45, 1.56, 1.75), V3(0.18, 1.48, 0.92), k)).add(V3(shake, -shake, 0));
      cam.lookAt(0, 1.38, 0.04);
      E.render(JET, cam, { ...JET_LOOK, focus: cam.position.distanceTo(V3(0, 1.38, 0.04)) });
      blit();
      pill('10 G-FORCE · 1,700 LBS', W / 2, 290, lerp(0.88, 1, eo(seg(lt, 0, 0.22))), '#FFD43B', 'rgba(10,16,28,0.88)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam');
  }

  // ── S02 · CRUSHING WEIGHT: Side shot showing 10G arrows pinning pilot ────
  {
    const st = mid(0);
    add({ id: 'S02', at: st, note: 'body crushed into ejection seat at 10G', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 32);
      gArrows.visible = true;
      gArrows.children.forEach((a, i) => { a.position.y = 1.58 - ((lt * 1.6 + i * 0.4) % 0.35); });
      pilot.pose({ spine: [-18, 0, 0], head: [-12, 0, 0], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, shL: [25, 0, 18], elL: 45, shR: [25, 0, 18], elR: 45, lid: 0.35 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(-0.78, 1.55, 0.95), V3(-0.52, 1.48, 0.65), k));
      cam.lookAt(0, 1.32, 0.05);
      E.render(JET, cam, { ...JET_LOOK, focus: cam.position.distanceTo(V3(0, 1.32, 0.05)) });
      blit();
      pill('10x YOUR BODY WEIGHT', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(10,16,28,0.88)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.25, 'thud');
  }

  // ── S03 · ARMS PINNED LIKE LEAD: Pilot fails to lift heavy arms ──────────
  {
    const st = cut(1);
    add({ id: 'S03', at: st, note: 'heavy arms pinned helplessly to seat', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 26);
      const lift = Math.sin(lt * 5) * 4;
      pilot.pose({ spine: [-16, 0, 0], head: [10, 0, 0], hipL: [85, 0, 8], hipR: [85, 0, 8], knL: 85, knR: 85, shL: [15 + lift, 0, 18], elL: 32, shR: [15 + lift, 0, 18], elR: 32, lid: 0.45 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.45, 1.38, 0.98), V3(0.28, 1.24, 0.66), k));
      cam.lookAt(0.15, 1.02, 0.12);
      E.render(JET, cam, { ...JET_LOOK, focus: cam.position.distanceTo(V3(0.15, 1.02, 0.12)) });
      blit();
      pill('ARMS WEIGH LIKE FRIDGES', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FFD43B', 'rgba(10,16,28,0.88)', 48);
      const hp = screen(V3(0.24, 0.95, 0.15), cam);
      label('PINNED TO SEAT', 740, 560, hp[0], hp[1], eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'slide'); cue(st + 0.35, 'thud');
  }

  // ── S04 · LIQUID IRON BLOOD: Macro blood vessel plunging downward ────────
  {
    const st = cut(2);
    add({ id: 'S04', at: st, note: 'blood vessel heavy liquid iron downward pull', draw(lt, d, t, blit) {
      resetAll();
      const camZ = 4.0 - lt * 2.2;
      V.update(t * 1.6, camZ, 0.0, 0.55);
      cam.position.set(0.1, 0.12, camZ);
      cam.lookAt(0, -0.55, camZ - 3.0);
      E.render(V.scene, cam, { ...VES_LOOK, focus: 2.2 });
      blit();
      pill('BLOOD = LIQUID IRON', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(28,6,10,0.88)', 54);
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slam');
  }

  // ── S05 · X-RAY HEAVY ARTERIAL POOL: Blood surging down torso ────────────
  {
    const st = mid(2);
    add({ id: 'S05', at: st, note: 'xray blood weight surging downward', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#EF4444');
      bloodDrops.visible = true;
      bdItems.forEach((b) => {
        const ph = (b.userData.ph + lt * 0.9) % 1;
        b.position.set(b.userData.x, lerp(1.62, 0.25, ph), b.userData.z);
      });
      I.heart.scale.setScalar(1 + Math.abs(Math.sin(lt * 14)) * 0.28);

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.32, 1.55), V3(0.12, 1.18, 1.15), k));
      cam.lookAt(0, 1.12, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.12, 0)) });
      blit();
      pill('10x ARTERIAL WEIGHT', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(8,14,26,0.88)', 52);
    } });
    cue(st, 'heartbeat'); cue(st + 0.45, 'thud');
  }

  // ── S06 · BLOOD DRAINS FROM SKULL: Pan from empty skull down to legs ─────
  {
    const st = cut(3);
    add({ id: 'S06', at: st, note: 'blood drains downward out of skull to legs', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#4FD1E8');
      bloodDrops.visible = true;
      bdItems.forEach((b) => {
        const ph = (b.userData.ph + lt * 1.1) % 1;
        b.position.set(b.userData.x * (ph > 0.55 ? 1.45 : 0.75), lerp(1.72, 0.18, ph), b.userData.z);
      });
      I.heart.scale.setScalar(1 + Math.abs(Math.sin(lt * 17)) * 0.34);

      const k = eio(lt / d);
      const lookY = lerp(1.62, 0.75, k);
      cam.position.set(lerp(0.24, 0.36, k), lerp(1.68, 0.95, k), lerp(1.05, 1.65, k));
      cam.lookAt(0, lookY, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, lookY, 0)) });
      blit();
      pill('BLOOD DRAINS FROM SKULL', W / 2, 290, eob(seg(lt, 0, 0.22)), '#FF4D5A', 'rgba(8,14,26,0.88)', 50);
      const spHead = screen(V3(0, 1.68, 0), cam);
      if (k < 0.55) label('BRAIN STARVED', 760, 560, spHead[0], spHead[1], eob(seg(lt, 0.1, 0.35)));
      else label('POOLS IN LEGS', 760, 1140, W / 2, 960, eob(seg(k, 0.55, 0.75)));
    } });
    cue(st, 'heartbeat'); cue(st + 0.45, 'slide'); cue(st + 0.9, 'heartbeat');
  }

  // ── S07 · GRAY TUNNEL VISION: Pilot eyes + HUD grayscale iris closing ────
  {
    const st = cut(4);
    add({ id: 'S07', at: st, note: 'color fades into gray tunnel vision', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 28);
      pilot.pose({ spine: [-16, 0, 0], head: [-2, 0, 0], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, lid: -0.25, look: [0, 0] });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.08, 1.56, 0.52), V3(0.02, 1.54, 0.36), k));
      cam.lookAt(0, 1.52, 0.1);
      E.render(JET, cam, { ...JET_LOOK, exposure: lerp(1.08, 0.75, k), focus: cam.position.distanceTo(V3(0, 1.52, 0.1)) });
      blit();
      // Tunnel vision gray/dark iris overlay
      const tk = seg(lt, 0.1, d * 0.9);
      const rad = lerp(850, 210, eo(tk));
      const g = ctx.createRadialGradient(W / 2, 860, rad * 0.5, W / 2, 860, rad);
      g.addColorStop(0, 'rgba(120,125,135,0)');
      g.addColorStop(0.65, `rgba(90,95,105,${0.55 * tk})`);
      g.addColorStop(1, `rgba(12,14,18,${0.92 * tk})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      pill('GRAY TUNNEL VISION', W / 2, 290, eob(seg(lt, 0, 0.22)), '#CBD5E1', 'rgba(10,14,22,0.9)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.3, 'alarm', { dur: 1.5 });
  }

  // ── S08 · 4 SECONDS NO OXYGEN: Eyelids droop shut ────────────────────────
  {
    const st = cut(5);
    add({ id: 'S08', at: st, note: '4 seconds zero brain oxygen eyelids drop', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 24);
      const p = clamp(lt / d, 0, 1);
      pilot.pose({ spine: [-12, 0, 0], head: [lerp(0, 18, eo(p)), 0, lerp(0, 6, p)], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, lid: lerp(0.1, 1.0, eo(p)) });

      cam.position.copy(lerpV(V3(0.06, 1.56, 0.44), V3(0, 1.52, 0.34), p));
      cam.lookAt(0, 1.5, 0.08);
      E.render(JET, cam, { ...JET_LOOK, focus: 0.36 });
      blit();
      const sec = (p * 4.0).toFixed(1);
      pill(`NO OXYGEN: ${sec}s / 4.0s`, W / 2, 290, 1, '#FF4D5A', 'rgba(16,8,12,0.9)', 52);
    } });
    cue(st, 'tock'); cue(st + 0.4, 'tock'); cue(st + 0.8, 'tock'); cue(st + 1.2, 'tock');
  }

  // ── S09 · G-LOC BLACKOUT: Total unconsciousness ──────────────────────────
  {
    const st = mid(5);
    add({ id: 'S09', at: st, note: 'instant G-LOC unconscious blackout', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 20);
      pilot.pose({ spine: [10, 0, 5], head: [28, 8, 12], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, shL: [10, 0, 20], elL: 25, shR: [10, 0, 20], elR: 25, lid: 1.0 });

      cam.position.set(0.12, 1.48, 0.56);
      cam.lookAt(0, 1.42, 0.08);
      E.render(JET, cam, { ...JET_LOOK, exposure: 0.82, focus: 0.52 });
      blit();
      blackout(lerp(0.35, 0.82, eo(lt / d)));
      pill('G-LOC · UNCONSCIOUS', W / 2, 290, 1, '#FF3B4E', 'rgba(20,6,10,0.92)', 54);
      warning(W / 2, 1140, 0.72 * eob(seg(lt, 0.05, 0.25)));
    } });
    cue(st, 'thud'); cue(st + 0.2, 'alarm', { dur: 1.2 });
  }

  // ── S10 · G-SUIT SQUEEZE: Leg bladders push blood upward to heart/brain ──
  {
    const st = cut(6);
    add({ id: 'S10', at: st, note: 'G suit leg squeeze pushes blood upward', draw(lt, d, t, blit) {
      resetAll();
      xh.group.visible = true;
      xmat.uniforms.uCol.value.set('#4FD1E8');
      gCuffs.forEach((c) => {
        c.visible = true;
        const sq = 1 + Math.sin(lt * 8) * 0.08;
        c.scale.set(sq, 1, sq);
      });
      const lungSq = 0.72 + seg(lt, 0.35, d) * 0.28;
      I.lungs.forEach((l) => l.scale.setScalar(lungSq));
      bloodDrops.visible = true;
      bdItems.forEach((b) => {
        const ph = (b.userData.ph + lt * 1.25) % 1;
        b.position.set(b.userData.x * 0.8, lerp(0.25, 1.68, ph), b.userData.z);
      });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.42, 0.92, 2.25), V3(0.18, 1.15, 1.55), k));
      cam.lookAt(0, 0.95, 0);
      E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 0.95, 0)) });
      blit();
      pill('G-SUIT PUSHES BLOOD UP', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FACC15', 'rgba(8,14,26,0.88)', 52);
      const cp = screen(V3(0.12, 0.65, 0), cam);
      label('LEG SQUEEZE CUFFS', 740, 1140, cp[0], cp[1], eob(seg(lt, 0.2, 0.45)));
    } });
    cue(st, 'zip'); cue(st + 0.35, 'inhale'); cue(st + 0.8, 'heartbeat');
  }

  // ── S11 · OUTRO: Fighter jet banking away, pilot out cold ───────────────
  {
    const st = cut(7);
    add({ id: 'S11', at: st, note: '10G knocks untrained human out cold', draw(lt, d, t, blit) {
      resetAll();
      updateStreaks(t, 30);
      cockpit.rotation.z = lerp(0.05, 0.28, eio(lt / d));
      pilot.pose({ spine: [12, 0, 6], head: [26, 6, 10], hipL: [85, 0, 6], hipR: [85, 0, 6], knL: 85, knR: 85, lid: 1.0 });

      const k = eio(lt / d);
      cam.position.copy(lerpV(V3(0.32, 1.52, 1.15), V3(0.65, 1.85, 2.35), k));
      cam.lookAt(0, 1.25, 0);
      E.render(JET, cam, { ...JET_LOOK, focus: cam.position.distanceTo(V3(0, 1.25, 0)) });
      blit();
      pill('10G STEALS BRAIN BLOOD', W / 2, 290, eob(seg(lt, 0, 0.25)), '#FFFFFF', 'rgba(10,16,28,0.88)', 52);
    } });
    cue(st, 'whoosh'); cue(st + 0.4, 'thud');
  }

  return { shots: S, cues: CUES };
}
