// ALIEN CREATURES LIVING 5 MILES UNDERWATER : 3D Deep Dive Short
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

  const HLOOK = { aperture: 0.002, maxblur: 0.008, bloom: 0.55, bloomThreshold: 0.5, warm: -0.05 };
  const XLOOK = { aperture: 0.0015, bloom: 0.68, bloomThreshold: 0.35, vignette: 0.52, warm: -0.04 };

  // ── 1. PITCH-BLACK HADAL OCEAN FLOOR SCENE ────────────────────────────────
  const H3 = new THREE.Scene();
  H3.environment = E.envMap;
  H3.environmentIntensity = 0.16;
  H3.background = new THREE.Color('#020712');
  H3.fog = new THREE.FogExp2('#020712', 0.068);

  lightRig(H3, {
    key: '#4DA6FF', keyI: 2.2, keyPos: [2, 6, 3],
    rimCol: '#0EA5E9', rimI: 2.0, sky: '#0C2D4D', ground: '#010409',
    hemiI: 0.85, shadowBox: 6, target: [0, 1, 0]
  });

  // Hadal seabed + towering trench wall
  const floorGeo = new THREE.PlaneGeometry(40, 40, 60, 60);
  floorGeo.rotateX(-Math.PI / 2);
  const fp = floorGeo.attributes.position;
  for (let i = 0; i < fp.count; i++) {
    const x = fp.getX(i), z = fp.getZ(i);
    const r = Math.hypot(x, z);
    const flat = clamp((r - 1.5) / 2.2, 0, 1);
    fp.setY(i, (Math.sin(x * 1.1) * Math.cos(z * 0.9) * 0.22) * flat);
  }
  floorGeo.computeVertexNormals();
  const seabed = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({ color: '#08121E', roughness: 0.94 }));
  seabed.receiveShadow = true;
  H3.add(seabed);

  const wallMat = new THREE.MeshStandardMaterial({ color: '#07101C', roughness: 0.96 });
  for (const [wx, wz, wr, wh] of [[-4.2, -5.5, 2.5, 11], [4.6, -6.5, 2.8, 12], [-1.5, -11, 4.0, 14]]) {
    const w = new THREE.Mesh(new THREE.ConeGeometry(wr, wh, 8), wallMat);
    w.position.set(wx, wh * 0.45, wz);
    H3.add(w);
  }

  // Marine snow particles
  const NS = 150;
  const snowMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.016, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#7DD3FC', transparent: true, opacity: 0.6 }),
    NS
  );
  const snowSeeds = [];
  for (let i = 0; i < NS; i++) snowSeeds.push([(Math.random() - 0.5) * 9, Math.random() * 5.5, (Math.random() - 0.5) * 9, 0.3 + Math.random() * 0.6]);
  H3.add(snowMesh);

  // Bathyscaphe / Research Submersible + Spotlight beam (S01, S02)
  const subGroup = new THREE.Group();
  const subYellow = new THREE.MeshStandardMaterial({ color: '#EAB308', metalness: 0.45, roughness: 0.35 });
  const subSteel = new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.8, roughness: 0.3 });
  const subBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.85, 8, 16), subYellow);
  subBody.rotation.z = Math.PI / 2;
  subGroup.add(subBody);
  const cabin = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 14), subSteel);
  cabin.position.set(0.42, -0.05, 0);
  subGroup.add(cabin);
  const viewport = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 12),
    new THREE.MeshBasicMaterial({ color: '#BAE6FD' })
  );
  viewport.position.set(0.66, -0.05, 0);
  subGroup.add(viewport);
  // Volumetric spotlight cone
  const coneGeo = new THREE.ConeGeometry(1.35, 4.6, 24, 1, true);
  coneGeo.translate(0, -2.3, 0);
  coneGeo.rotateZ(-Math.PI / 2 + 0.32);
  const beamCone = new THREE.Mesh(
    coneGeo,
    new THREE.MeshBasicMaterial({ color: '#7DD3FC', transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
  );
  beamCone.position.set(0.65, -0.08, 0);
  subGroup.add(beamCone);
  const subLight = new THREE.PointLight('#7DD3FC', 22, 10, 1.4);
  subLight.position.set(1.6, -0.4, 0.4);
  subGroup.add(subLight);
  H3.add(subGroup);

  // 3D Human Diver beside towering trench wall (S01)
  const diver = new Human({ skin: '#E0A88A', shirt: '#1E3A5F', pants: '#0F172A', hair: '#1A1410' });
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.065, 0.055),
    new THREE.MeshPhysicalMaterial({ color: '#7DD3FC', transparent: true, opacity: 0.78, roughness: 0.1 })
  );
  visor.position.set(0, 0.125, 0.11);
  diver.head.add(visor);
  H3.add(diver.group);

  // Translucent 3D Mariana Snailfish + X-ray soft skull (S03, S04, S10, S11)
  const snailfish = new THREE.Group();
  const sfGel = new THREE.MeshPhysicalMaterial({
    color: '#FBCFE8', roughness: 0.15, transmission: 0.45, transparent: true, opacity: 0.62,
    emissive: '#38BDF8', emissiveIntensity: 0.32
  });
  const sfSkullMat = new THREE.MeshBasicMaterial({ color: '#E0F2FE', transparent: true, opacity: 0.92 });
  const sfHead = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 18), sfGel);
  sfHead.scale.set(1.35, 0.92, 1.08);
  snailfish.add(sfHead);
  const sfSkull = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), sfSkullMat);
  sfSkull.scale.set(1.25, 0.8, 0.92);
  sfSkull.position.set(0.06, 0.02, 0);
  snailfish.add(sfSkull);
  // Flexible cartilage spine inside translucent body
  const sfTailSegs = [];
  for (let k = 0; k < 7; k++) {
    const r = lerp(0.2, 0.035, k / 6);
    const segM = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), sfGel);
    segM.position.set(-0.22 - k * 0.14, 0, 0);
    segM.scale.set(1.25, 0.85, 0.65);
    const bone = new THREE.Mesh(new THREE.SphereGeometry(r * 0.32, 8, 8), sfSkullMat);
    segM.add(bone);
    snailfish.add(segM);
    sfTailSegs.push(segM);
  }
  const sfFinL = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), sfGel.clone());
  sfFinL.material.side = THREE.DoubleSide;
  sfFinL.position.set(0.02, -0.05, 0.24);
  sfFinL.rotation.x = 0.5;
  const sfFinR = sfFinL.clone();
  sfFinR.position.z = -0.24;
  sfFinR.rotation.x = -0.5;
  snailfish.add(sfFinL, sfFinR);
  snailfish.add(new THREE.PointLight('#67E8F9', 9, 5));
  H3.add(snailfish);

  // Sunken Whale Skeleton + Plate-sized Giant Amphipods (S06)
  const whaleGroup = new THREE.Group();
  const boneMat = new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.78 });
  const spineBar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 2.8, 12), boneMat);
  spineBar.rotation.z = Math.PI / 2;
  spineBar.position.y = 0.25;
  whaleGroup.add(spineBar);
  for (let i = 0; i < 7; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.035, 8, 20, Math.PI * 1.1), boneMat);
    rib.position.set(-1.0 + i * 0.34, 0.18, 0);
    rib.rotation.y = Math.PI / 2;
    rib.rotation.z = -0.2;
    whaleGroup.add(rib);
  }
  const amphipods = [];
  const ampMat = new THREE.MeshStandardMaterial({ color: '#E2C2A2', roughness: 0.45, metalness: 0.1 });
  for (let a = 0; a < 3; a++) {
    const ag = new THREE.Group();
    for (let s = 0; s < 5; s++) {
      const segA = new THREE.Mesh(new THREE.SphereGeometry(lerp(0.11, 0.07, s / 4), 12, 10), ampMat);
      segA.position.set(-s * 0.11, Math.sin(s * 0.4) * 0.03, 0);
      segA.scale.set(1.2, 0.8, 1.0);
      ag.add(segA);
    }
    for (let l = 0; l < 4; l++) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.008, 0.18, 6), ampMat);
      leg.position.set(-l * 0.1, -0.06, 0.09);
      leg.rotation.x = 0.5;
      ag.add(leg);
      const legR = leg.clone();
      legR.position.z = -0.09;
      legR.rotation.x = -0.5;
      ag.add(legR);
    }
    whaleGroup.add(ag);
    amphipods.push(ag);
  }
  H3.add(whaleGroup);

  // 3D Deep-Sea Anglerfish with glowing bioluminescent lure (S07, S11)
  const angler = new THREE.Group();
  const angMat = new THREE.MeshStandardMaterial({ color: '#1F1B24', roughness: 0.72 });
  const angBody = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), angMat);
  angBody.scale.set(1.25, 1.05, 0.92);
  angler.add(angBody);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), angMat);
  jaw.position.set(0.24, -0.14, 0);
  jaw.rotation.z = -0.35;
  angler.add(jaw);
  const toothMat = new THREE.MeshBasicMaterial({ color: '#E2E8F0' });
  for (let t = 0; t < 8; t++) {
    const ang = lerp(-0.85, 0.85, t / 7);
    const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.14, 6), toothMat);
    tooth.position.set(0.45 + Math.cos(ang) * 0.08, -0.1 + Math.sin(t * 2) * 0.04, Math.sin(ang) * 0.22);
    tooth.rotation.z = -0.25;
    angler.add(tooth);
  }
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.65, 8), angMat);
  stalk.position.set(0.35, 0.46, 0);
  stalk.rotation.z = -0.58;
  angler.add(stalk);
  const lureBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 16, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#22D3EE').multiplyScalar(1.8) })
  );
  lureBulb.position.set(0.62, 0.62, 0);
  angler.add(lureBulb);
  const lureLight = new THREE.PointLight('#22D3EE', 18, 5, 1.3);
  lureLight.position.copy(lureBulb.position);
  angler.add(lureLight);
  H3.add(angler);

  // Blind Eyeless Hadal Fish + Heartbeat/Sonar Vibration Rings (S08, S09)
  const blindFish = new THREE.Group();
  const bfMat = new THREE.MeshPhysicalMaterial({ color: '#CBD5E1', roughness: 0.35, clearcoat: 0.5 });
  const bfHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 22, 16), bfMat);
  bfHead.scale.set(1.45, 0.88, 0.85);
  blindFish.add(bfHead);
  for (let k = 0; k < 5; k++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(lerp(0.18, 0.04, k / 4), 14, 10), bfMat);
    s.position.set(-0.22 - k * 0.14, 0, 0);
    blindFish.add(s);
  }
  H3.add(blindFish);

  const hbRings = [];
  for (let i = 0; i < 4; i++) {
    const r = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.02, 10, 44),
      new THREE.MeshBasicMaterial({ color: '#38BDF8', transparent: true, opacity: 0.75 })
    );
    H3.add(r);
    hbRings.push(r);
  }

  // ── 2. X-RAY & TMAO MOLECULAR STAGE SCENE ────────────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E0A88A' });
  const xmat = SETS.xrayMaterial('#38BDF8');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // TMAO protective molecular cage around cell sphere (S05)
  const tmaoGroup = new THREE.Group();
  const cellSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 28, 22),
    new THREE.MeshPhysicalMaterial({ color: '#38BDF8', transparent: true, opacity: 0.45, roughness: 0.15, emissive: '#0EA5E9', emissiveIntensity: 0.4 })
  );
  tmaoGroup.add(cellSphere);
  const molMat = new THREE.MeshBasicMaterial({ color: '#F472B6' });
  const molSpheres = [];
  for (let i = 0; i < 18; i++) {
    const ph = Math.acos(1 - 2 * (i + 0.5) / 18), th = Math.PI * (1 + Math.sqrt(5)) * i;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 10), molMat);
    m.position.set(0.46 * Math.sin(ph) * Math.cos(th), 0.46 * Math.cos(ph), 0.46 * Math.sin(ph) * Math.sin(th));
    tmaoGroup.add(m);
    molSpheres.push(m);
  }
  const molRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.022, 10, 40),
    new THREE.MeshBasicMaterial({ color: '#FF5722', transparent: true, opacity: 0.85 })
  );
  tmaoGroup.add(molRing);
  tmaoGroup.position.set(0, 1.38, 0);
  X.scene.add(tmaoGroup);

  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

  function updateSnow(t) {
    for (let i = 0; i < NS; i++) {
      const [x0, y0, z0, sp] = snowSeeds[i];
      const y = ((y0 - t * sp * 0.5) % 5.5 + 5.5) % 5.5;
      _v.set(x0 + Math.sin(t + i) * 0.12, y, z0);
      _q.identity();
      _s.setScalar(0.8 + 0.4 * Math.sin(t * 2 + i));
      _m.compose(_v, _q, _s);
      snowMesh.setMatrixAt(i, _m);
    }
    snowMesh.instanceMatrix.needsUpdate = true;
  }

  function reset() {
    subGroup.visible = false;
    diver.group.visible = false;
    diver.pose({});
    snailfish.visible = false;
    whaleGroup.visible = false;
    angler.visible = false;
    blindFish.visible = false;
    hbRings.forEach((r) => (r.visible = false));

    xh.group.visible = true;
    xh.pose({});
    tmaoGroup.visible = false;
    xmat.uniforms.uCol.value.set('#38BDF8');
  }

  // ── 11 FAST DYNAMIC CUTS ──────────────────────────────────────────────────

  // S01 · HOOK: 5 miles down, bathyscaphe spotlight & diver by trench wall
  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'bathyscaphe spotlight sweeps across diver & towering trench wall',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        subGroup.visible = true;
        diver.group.visible = true;
        diver.group.position.set(0.35, 0, 0);
        diver.pose({ spine: [6, -15, 0], shL: [25, 0, 18], shR: [20, 0, 18] });
        subGroup.position.set(lerp(-1.5, -0.85, eio(lt / d)), 1.95 + Math.sin(lt * 2) * 0.06, -0.6);
        subGroup.rotation.y = lerp(-0.15, 0.12, eio(lt / d));

        cam.position.copy(lerpV(V3(1.1, 1.85, 3.6), V3(0.45, 1.5, 2.3), eio(lt / d)));
        cam.lookAt(V3(0.1, 1.3, -0.2));
        E.render(H3, cam, { ...HLOOK, focus: cam.position.distanceTo(V3(0.1, 1.3, -0.2)), t });
        blit();
        pill('5 MILES UNDERWATER', 540, 300, eob(seg(lt, 0.05, 0.35)), '#38BDF8', 'rgba(4,10,22,0.9)', 62);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.3, 'bubbles', { dur: 1.4 });
  }

  // S02 · WHERE SUBMARINES IMPLODE, MONSTERS HUNT
  {
    const st = mid(0);
    add({
      id: 'S02', at: st, note: 'submersible buckling vs creature shadow in pitch black',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        subGroup.visible = true;
        const crush = eo(seg(lt, 0.1, d * 0.8));
        subGroup.position.set(0, 1.45, 0);
        subGroup.scale.set(lerp(1, 0.86, crush), lerp(1, 0.78, crush), lerp(1, 0.88, crush));
        hbRings.forEach((r, idx) => {
          r.visible = true;
          const ph = (lt * 2.0 + idx * 0.25) % 1;
          r.position.set(0, 1.45, 0);
          r.rotation.set(Math.PI / 2, 0, 0);
          r.scale.setScalar(lerp(2.2, 0.5, ph));
          r.material.color.set('#FF453A');
          r.material.opacity = (1 - ph) * 0.8;
        });
        cam.position.copy(lerpV(V3(1.4, 1.7, 2.4), V3(0.75, 1.5, 1.55), eio(lt / d)));
        cam.lookAt(V3(0.1, 1.45, 0));
        E.render(H3, cam, { ...HLOOK, focus: cam.position.distanceTo(V3(0.1, 1.45, 0)), t });
        blit();
        pill('SUBMARINES IMPLODE HERE', 540, 1180, eob(seg(lt, 0.1, 0.45)), '#FF453A', 'rgba(20,6,10,0.92)', 54);
      }
    });
    cue(st, 'slam');
  }

  // S03 · MARIANA SNAILFISH & SOFT CARTILAGE SKULL
  {
    const st = cut(1);
    add({
      id: 'S03', at: st, note: 'translucent Mariana snailfish showing soft cartilage skull',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        snailfish.visible = true;
        snailfish.position.set(0, 1.4 + Math.sin(lt * 2.5) * 0.05, 0);
        snailfish.rotation.y = lerp(-0.3, 0.25, eio(lt / d));
        sfTailSegs.forEach((sg, idx) => {
          sg.position.z = Math.sin(lt * 7 - idx * 0.65) * (0.015 + idx * 0.014);
        });
        sfFinL.rotation.z = Math.sin(lt * 6) * 0.35;
        sfFinR.rotation.z = -Math.sin(lt * 6) * 0.35;

        cam.position.copy(lerpV(V3(0.55, 1.55, 1.75), V3(0.25, 1.45, 1.15), eio(lt / d)));
        cam.lookAt(snailfish.position);
        E.render(H3, cam, { ...HLOOK, focus: cam.position.distanceTo(snailfish.position), t });
        blit();
        pill('MARIANA SNAILFISH', 540, 300, eob(seg(lt, 0, 0.3)), '#F9A8D4', 'rgba(10,12,24,0.9)', 60);
        const [sx, sy] = screen(V3(0.08, 1.45, 0.05), cam);
        label('SOFT CARTILAGE SKULL', 740, 520, sx, sy, eob(seg(lt, 0.4, 0.8)));
      }
    });
    cue(st, 'sparkle'); cue(st + 0.3, 'bubbles', { dur: 1.5 });
  }

  // S04 · TRANSLUCENT BODY, ZERO SCALES
  {
    const st = cut(2);
    add({
      id: 'S04', at: st, note: 'close-up on translucent flexing snailfish body',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        snailfish.visible = true;
        snailfish.position.set(0.1, 1.38, 0);
        snailfish.rotation.y = lerp(0.1, -0.45, eio(lt / d));
        sfTailSegs.forEach((sg, idx) => {
          sg.position.z = Math.sin(lt * 9 - idx * 0.7) * (0.02 + idx * 0.016);
        });
        cam.position.copy(lerpV(V3(0.25, 1.52, 1.25), V3(-0.32, 1.44, 0.92), eio(lt / d)));
        cam.lookAt(V3(-0.1, 1.38, 0));
        E.render(H3, cam, { ...HLOOK, focus: 1.05, t });
        blit();
        pill('NO SCALES · TRANSLUCENT', 540, 300, eob(seg(lt, 0, 0.3)), '#67E8F9', 'rgba(6,12,24,0.9)', 56);
      }
    });
    cue(st, 'slide');
  }

  // S05 · SPECIAL MOLECULES SHIELDING CELLS
  {
    const st = mid(2);
    add({
      id: 'S05', at: st, note: 'TMAO molecules surrounding cell sphere under pressure',
      draw(lt, d, t, blit) {
        reset();
        xh.group.visible = false;
        tmaoGroup.visible = true;
        tmaoGroup.rotation.y = lt * 1.1;
        tmaoGroup.rotation.x = Math.sin(lt * 1.5) * 0.25;
        const pulse = (lt * 2.2) % 1;
        molRing.scale.setScalar(lerp(1.4, 0.72, pulse));
        molRing.material.opacity = (1 - pulse) * 0.9;

        cam.position.copy(lerpV(V3(0.45, 1.55, 1.85), V3(0.15, 1.42, 1.25), eio(lt / d)));
        cam.lookAt(tmaoGroup.position);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(tmaoGroup.position), t });
        blit();
        pill('CELL-SHIELD MOLECULES', 540, 1180, eob(seg(lt, 0.1, 0.45)), '#F472B6', 'rgba(14,8,24,0.92)', 56);
      }
    });
    cue(st, 'pop'); cue(st + 0.2, 'sparkle');
  }

  // S06 · FOOTBALL-SIZED GIANT AMPHIPODS SHRED WHALES
  {
    const st = cut(3);
    add({
      id: 'S06', at: st, note: 'giant amphipods scavenging sunken whale ribcage',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        whaleGroup.visible = true;
        whaleGroup.position.set(0, 0.05, -0.3);
        amphipods.forEach((ag, idx) => {
          const ang = lt * 0.8 + idx * 2.1;
          ag.position.set(Math.cos(ang) * 0.65, 0.24 + Math.abs(Math.sin(lt * 8 + idx)) * 0.04, Math.sin(ang) * 0.45);
          ag.rotation.y = -ang + Math.PI / 2;
        });

        cam.position.copy(lerpV(V3(1.5, 1.35, 2.25), V3(0.65, 0.95, 1.45), eio(lt / d)));
        cam.lookAt(V3(0, 0.35, -0.3));
        E.render(H3, cam, { ...HLOOK, focus: cam.position.distanceTo(V3(0, 0.35, -0.3)), t });
        blit();
        pill('GIANT AMPHIPODS', 540, 300, eob(seg(lt, 0, 0.3)), '#FDE047', 'rgba(10,12,20,0.9)', 62);
        pill('SHRED SUNKEN WHALES', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#FFFFFF', 'rgba(18,12,16,0.92)', 54);
      }
    });
    cue(st, 'thud'); cue(st + 0.4, 'bubbles', { dur: 1.5 });
  }

  // S07 · DEEP-SEA ANGLERFISH BIOLUMINESCENT LURE
  {
    const st = cut(4);
    add({
      id: 'S07', at: st, note: '3D anglerfish emerging from darkness with glowing lure',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        angler.visible = true;
        const lunge = eio(seg(lt, 0.2, d * 0.85));
        angler.position.set(lerp(-0.45, 0.12, lunge), 1.32 + Math.sin(lt * 3) * 0.05, lerp(-0.85, 0.15, lunge));
        angler.rotation.y = lerp(-0.3, -0.1, lunge);
        lureLight.intensity = 16 + 8 * Math.sin(lt * 10);

        cam.position.copy(lerpV(V3(0.85, 1.48, 1.75), V3(0.45, 1.38, 1.25), eio(lt / d)));
        cam.lookAt(angler.position);
        E.render(H3, cam, { ...HLOOK, bloom: 0.75, focus: cam.position.distanceTo(angler.position), t });
        blit();
        pill('DEEP-SEA ANGLERFISH', 540, 300, eob(seg(lt, 0, 0.3)), '#22D3EE', 'rgba(4,10,20,0.92)', 58);
        pill('BIOLUMINESCENT AMBUSH', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#FF453A', 'rgba(20,6,10,0.92)', 54);
      }
    });
    cue(st, 'sparkle'); cue(st + 0.6, 'gulp');
  }

  // S08 · ZERO EYES NEEDED
  {
    const st = cut(5);
    add({
      id: 'S08', at: st, note: 'eyeless blind predator gliding through darkness',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        blindFish.visible = true;
        blindFish.position.set(0, 1.42, 0);
        blindFish.rotation.y = lerp(0.25, -0.15, eio(lt / d));

        cam.position.copy(lerpV(V3(0.65, 1.52, 1.45), V3(0.32, 1.45, 0.92), eio(lt / d)));
        cam.lookAt(V3(0.1, 1.42, 0));
        E.render(H3, cam, { ...HLOOK, focus: 1.0, t });
        blit();
        pill('ZERO EYES NEEDED', 540, 300, eob(seg(lt, 0, 0.3)), '#93C5FD', 'rgba(6,12,24,0.9)', 62);
      }
    });
    cue(st, 'whoosh');
  }

  // S09 · FEEL EVERY HEARTBEAT VIBRATION
  {
    const st = mid(5);
    add({
      id: 'S09', at: st, note: 'pulsing concentric sonar heartbeat vibration rings',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        blindFish.visible = true;
        blindFish.position.set(-0.25, 1.42, -0.2);
        blindFish.rotation.y = -0.2;
        hbRings.forEach((r, idx) => {
          r.visible = true;
          const ph = (lt * 1.8 + idx * 0.25) % 1;
          r.position.set(0.35, 1.42, 0.1);
          r.rotation.set(0, 0, 0);
          r.scale.setScalar(lerp(0.18, 2.2, ph));
          r.material.color.set('#38BDF8');
          r.material.opacity = (1 - ph) * 0.88;
        });

        cam.position.copy(lerpV(V3(0.15, 1.52, 1.75), V3(0, 1.45, 1.25), eio(lt / d)));
        cam.lookAt(V3(0.05, 1.42, 0));
        E.render(H3, cam, { ...HLOOK, bloom: 0.72, focus: 1.35, t });
        blit();
        pill('FEEL EVERY HEARTBEAT', 540, 1180, eob(seg(lt, 0.1, 0.45)), '#38BDF8', 'rgba(4,12,24,0.92)', 58);
      }
    });
    cue(st, 'heartbeat'); cue(st + 0.3, 'pop');
  }

  // S10 · EQUALIZE WITH 16,000 PSI
  {
    const st = cut(6);
    add({
      id: 'S10', at: st, note: 'snailfish equalizing with passing 16,000 PSI shockwave rings',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        snailfish.visible = true;
        snailfish.position.set(0, 1.4, 0);
        snailfish.rotation.y = Math.sin(lt * 1.4) * 0.2;
        const breathe = 1 + 0.05 * Math.sin(lt * 5);
        snailfish.scale.setScalar(breathe);
        sfTailSegs.forEach((sg, idx) => {
          sg.position.z = Math.sin(lt * 6 - idx * 0.6) * (0.015 + idx * 0.012);
        });
        hbRings.forEach((r, idx) => {
          r.visible = true;
          const ph = (lt * 1.5 + idx * 0.25) % 1;
          r.position.set(0, 1.4, 0);
          r.rotation.set(Math.PI / 2, 0, 0);
          r.scale.setScalar(lerp(2.1, 0.35, ph));
          r.material.color.set('#67E8F9');
          r.material.opacity = (1 - ph) * 0.7;
        });

        cam.position.copy(lerpV(V3(0.65, 1.68, 1.95), V3(0.3, 1.5, 1.35), eio(lt / d)));
        cam.lookAt(snailfish.position);
        E.render(H3, cam, { ...HLOOK, focus: cam.position.distanceTo(snailfish.position), t });
        blit();
        pill('EQUALIZED AT 16,000 PSI', 540, 300, eob(seg(lt, 0, 0.3)), '#67E8F9', 'rgba(4,12,24,0.9)', 56);
        pill('SOFT BODIES DON\'T CRUSH', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#4ADE80', 'rgba(6,22,16,0.92)', 54);
      }
    });
    cue(st, 'slide'); cue(st + 0.5, 'thud', { gain: 0.7 });
  }

  // S11 · FINALE: ALIENS ON PLANET EARTH
  {
    const st = cut(7);
    add({
      id: 'S11', at: st, note: 'deep-sea creatures together on glowing Hadal floor',
      draw(lt, d, t, blit) {
        reset();
        updateSnow(t);
        snailfish.visible = true;
        angler.visible = true;
        snailfish.position.set(-0.45, 1.55, 0.15);
        snailfish.rotation.y = 0.25;
        angler.position.set(0.55, 1.15, -0.35);
        angler.rotation.y = -0.35;

        cam.position.copy(lerpV(V3(0.1, 1.45, 1.75), V3(-0.25, 1.75, 2.85), eio(lt / d)));
        cam.lookAt(V3(0, 1.32, 0));
        E.render(H3, cam, { ...HLOOK, bloom: 0.72, focus: 2.2, t });
        blit();
        pill('ALIENS ON EARTH', 540, 310, eob(seg(lt, 0.1, 0.45)), '#22D3EE', 'rgba(4,10,22,0.92)', 66);
        pill('5 MILES BENEATH THE SEA', 540, 1180, eob(seg(lt, 0.5, 0.9)), '#FFD43B', 'rgba(4,12,24,0.9)', 54);
      }
    });
    cue(st, 'sparkle'); cue(st + 0.35, 'whoosh');
  }

  return { shots: S, cues: CUES };
}
