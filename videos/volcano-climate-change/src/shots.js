// HOW ONE SUPER VOLCANO FROZE THE ENTIRE WORLD : 3D Deep Dive Short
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
  g.fillStyle = '#317D4C';
  for (const [x, y, rx, ry, rot] of [
    [130, 92, 44, 34, 0.3], [162, 155, 24, 38, -0.2],
    [275, 84, 40, 28, 0.1], [295, 136, 30, 38, 0.2],
    [378, 92, 56, 34, -0.1], [428, 166, 26, 20, 0.2]
  ]) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  g.fillStyle = '#E8F4FA';
  g.fillRect(0, 0, 512, 22);
  g.fillRect(0, 234, 512, 22);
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

  const VLOOK = { aperture: 0.002, maxblur: 0.008, bloom: 0.52, bloomThreshold: 0.6, warm: 0.06 };
  const XLOOK = { aperture: 0.0015, bloom: 0.65, bloomThreshold: 0.35, vignette: 0.52 };
  const PLOOK = { aperture: 0.001, bloom: 0.58, bloomThreshold: 0.52, vignette: 0.44 };
  const FLOOK = { aperture: 0.002, maxblur: 0.008, bloom: 0.35, warm: -0.06 };

  // ── 1. ERUPTING CALDERA & ASHFALL SCENE ───────────────────────────────────
  const V3D = new THREE.Scene();
  V3D.environment = E.envMap;
  V3D.environmentIntensity = 0.22;
  V3D.background = new THREE.Color('#2B1610');
  V3D.fog = new THREE.FogExp2('#38221B', 0.036);

  lightRig(V3D, {
    key: '#FF9E5E', keyI: 3.6, keyPos: [4, 7, 3],
    rimCol: '#FF4500', rimI: 2.6, sky: '#704436', ground: '#1E110E',
    hemiI: 0.9, shadowBox: 6, target: [0, 1, 0]
  });
  const magmaLight = new THREE.PointLight('#FF4D00', 30, 18, 1.4);
  magmaLight.position.set(0, 3.6, -7.5);
  V3D.add(magmaLight);

  const groundV = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 44),
    new THREE.MeshStandardMaterial({ color: '#29211E', roughness: 0.95 })
  );
  groundV.rotation.x = -Math.PI / 2;
  groundV.receiveShadow = true;
  V3D.add(groundV);

  // Mount Tambora Caldera cone
  const volcano = new THREE.Group();
  volcano.position.set(0, -0.2, -8.5);
  const vBody = new THREE.Mesh(
    new THREE.ConeGeometry(5.6, 3.8, 14, 1, true),
    new THREE.MeshStandardMaterial({ color: '#2E231F', roughness: 0.94, side: THREE.DoubleSide })
  );
  vBody.position.y = 1.9;
  volcano.add(vBody);
  const magmaCore = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 0.9, 0.4, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF5500').multiplyScalar(1.8) })
  );
  magmaCore.position.y = 3.55;
  volcano.add(magmaCore);

  // Pyroclastic billowing ash plume spheres
  const plumeMat = new THREE.MeshStandardMaterial({ color: '#4A4340', roughness: 0.95, emissive: '#FF5500', emissiveIntensity: 0.18 });
  const plumeSpheres = [];
  for (let i = 0; i < 18; i++) {
    const sp = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65 + (i % 4) * 0.25, 1), plumeMat);
    sp.position.set(Math.sin(i * 1.7) * 0.45, 3.8 + i * 0.45, Math.cos(i * 1.3) * 0.45);
    volcano.add(sp);
    plumeSpheres.push(sp);
  }
  V3D.add(volcano);

  // Ash & glowing ember particles (InstancedMesh)
  const NA = 160;
  const ashInst = new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(0.025, 0),
    new THREE.MeshBasicMaterial({ color: '#D6CFC7' }),
    NA
  );
  const ashSeeds = [];
  for (let i = 0; i < NA; i++) ashSeeds.push([(Math.random() - 0.5) * 9, Math.random() * 5.5, (Math.random() - 0.5) * 9, 0.6 + Math.random() * 1.4]);
  V3D.add(ashInst);

  const heroV = new Human({ skin: '#E5AA88', shirt: '#3B3028', pants: '#221D1A', hair: '#2A1D15' });
  heroV.group.position.set(0, 0, 0);
  V3D.add(heroV.group);

  // ── 2. X-RAY LUNG TRAUMA SCENE ────────────────────────────────────────────
  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88' });
  const xmat = SETS.xrayMaterial('#FF6B35');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  // Microscopic volcanic glass shards inside lungs (S05)
  const glassShards = [];
  const shardMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF4500').multiplyScalar(1.6) });
  for (let i = 0; i < 16; i++) {
    const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 0), shardMat);
    const side = i % 2 === 0 ? -1 : 1;
    sh.position.set(side * (0.06 + (i % 4) * 0.015), 0.36 + ((i % 5) - 2) * 0.03, (i % 3 - 1) * 0.02);
    I.group.add(sh);
    glassShards.push(sh);
  }

  // ── 3. ORBITAL EARTH + SULFATE MIRROR + SOLAR RAYS SCENE ──────────────────
  const P3D = new THREE.Scene();
  P3D.background = new THREE.Color('#02050E');
  const pStars = [];
  for (let i = 0; i < 380; i++) {
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1), r = 35;
    pStars.push(r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th));
  }
  const pStarGeo = new THREE.BufferGeometry();
  pStarGeo.setAttribute('position', new THREE.Float32BufferAttribute(pStars, 3));
  P3D.add(new THREE.Points(pStarGeo, new THREE.PointsMaterial({ color: '#FFFFFF', size: 0.14 })));

  const sunL = new THREE.DirectionalLight('#FFF6E0', 3.4);
  sunL.position.set(7, 2.5, 4);
  P3D.add(sunL);
  P3D.add(new THREE.AmbientLight('#334155', 0.5));

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1.4, 48, 36),
    new THREE.MeshStandardMaterial({ map: makeEarthTex(), roughness: 0.62 })
  );
  P3D.add(earth);

  const iceMat = new THREE.MeshStandardMaterial({
    color: '#E2F1FC', emissive: '#7DD3FC', emissiveIntensity: 0.2,
    roughness: 0.45, transparent: true, opacity: 0
  });
  const iceShell = new THREE.Mesh(new THREE.SphereGeometry(1.41, 40, 28), iceMat);
  P3D.add(iceShell);

  // Golden-gray stratospheric sulfate mirror shell
  const mirrorMat = new THREE.MeshPhysicalMaterial({
    color: '#D4B872', metalness: 0.88, roughness: 0.22,
    transparent: true, opacity: 0.48, emissive: '#9E8547', emissiveIntensity: 0.25
  });
  const mirrorShell = new THREE.Mesh(new THREE.SphereGeometry(1.52, 42, 30), mirrorMat);
  P3D.add(mirrorShell);

  // Bouncing solar rays (incoming + reflected cylinders)
  const rayGroups = [];
  const rayMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FACC15').multiplyScalar(1.6) });
  for (let i = 0; i < 5; i++) {
    const rg = new THREE.Group();
    const yOff = (i - 2) * 0.45;
    const hitPt = new THREE.Vector3(Math.sqrt(Math.max(0.2, 1.54 * 1.54 - yOff * yOff)), yOff, 0.2);
    const inRay = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 2.4, 8), rayMat);
    inRay.rotation.z = Math.PI / 2;
    inRay.position.set(hitPt.x + 1.2, hitPt.y, hitPt.z);
    const outRay = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2, 8), rayMat);
    outRay.rotation.z = Math.PI / 2 - 0.55 - yOff * 0.35;
    outRay.position.set(hitPt.x + 1.05, hitPt.y + 0.55 * (yOff >= 0 ? 1 : -1), hitPt.z);
    rg.add(inRay, outRay);
    P3D.add(rg);
    rayGroups.push(rg);
  }

  // ── 4. JULY NEW ENGLAND FROZEN PINES & BLIZZARD SCENE ─────────────────────
  const F3D = new THREE.Scene();
  F3D.environment = E.envMap;
  F3D.environmentIntensity = 0.28;
  F3D.background = new THREE.Color('#8BA4BD');
  F3D.fog = new THREE.FogExp2('#96AEC4', 0.048);

  lightRig(F3D, {
    key: '#E2F1FF', keyI: 3.0, keyPos: [3, 6, 4],
    rimCol: '#BAE6FD', rimI: 2.0, sky: '#CBD5E1', ground: '#64748B',
    hemiI: 1.05, shadowBox: 6, target: [0, 1, 0]
  });

  const snowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(44, 44),
    new THREE.MeshStandardMaterial({ color: '#E6F0F8', roughness: 0.85 })
  );
  snowFloor.rotation.x = -Math.PI / 2;
  snowFloor.receiveShadow = true;
  F3D.add(snowFloor);

  // Snow-covered pine trees
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#3F2E21', roughness: 0.9 });
  const pineMat = new THREE.MeshStandardMaterial({ color: '#1F4D3A', roughness: 0.85 });
  const snowCapMat = new THREE.MeshStandardMaterial({ color: '#F1F5F9', roughness: 0.7 });
  for (const [px, pz, sc] of [[-1.6, -2.5, 1.0], [1.8, -3.0, 1.2], [-2.8, -5.2, 1.4], [2.6, -5.8, 1.3], [0.2, -6.5, 1.5], [-4.2, -3.5, 1.1]]) {
    const tree = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.8, 8), trunkMat);
    tr.position.y = 0.4;
    tree.add(tr);
    for (let t = 0; t < 3; t++) {
      const tier = new THREE.Mesh(new THREE.ConeGeometry(0.72 - t * 0.16, 1.15, 9), pineMat);
      tier.position.y = 1.15 + t * 0.72;
      tier.castShadow = true;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.55 - t * 0.12, 0.45, 9), snowCapMat);
      cap.position.y = 1.52 + t * 0.72;
      tree.add(tier, cap);
    }
    tree.position.set(px, 0, pz);
    tree.scale.setScalar(sc);
    F3D.add(tree);
  }

  // Blizzard snowflakes
  const NF = 180;
  const flakeInst = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.022, 6, 6),
    new THREE.MeshBasicMaterial({ color: '#FFFFFF' }),
    NF
  );
  const flakeSeeds = [];
  for (let i = 0; i < NF; i++) flakeSeeds.push([(Math.random() - 0.5) * 9, Math.random() * 5.5, (Math.random() - 0.5) * 9, 1.2 + Math.random() * 1.8]);
  F3D.add(flakeInst);

  const heroF = new Human({ skin: '#E5AA88', shirt: '#3B4A59', pants: '#1E293B', hair: '#2C1E16' });
  F3D.add(heroF.group);

  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

  function updateAsh(t, speed = 1.0) {
    for (let i = 0; i < NA; i++) {
      const [x0, y0, z0, sp] = ashSeeds[i];
      const y = ((y0 - t * sp * speed) % 5.5 + 5.5) % 5.5;
      _v.set(x0 + Math.sin(t * 2 + i) * 0.2, y, z0);
      _q.identity();
      _s.setScalar(0.7 + 0.5 * Math.sin(t * 3 + i));
      _m.compose(_v, _q, _s);
      ashInst.setMatrixAt(i, _m);
    }
    ashInst.instanceMatrix.needsUpdate = true;
  }

  function updateBlizzard(t) {
    for (let i = 0; i < NF; i++) {
      const [x0, y0, z0, sp] = flakeSeeds[i];
      const y = ((y0 - t * sp * 1.4) % 5.5 + 5.5) % 5.5;
      const x = ((x0 + t * sp * 1.8) % 9 + 13.5) % 9 - 4.5;
      _v.set(x, y, z0);
      _q.identity();
      _s.setScalar(0.8 + 0.4 * Math.sin(t * 4 + i));
      _m.compose(_v, _q, _s);
      flakeInst.setMatrixAt(i, _m);
    }
    flakeInst.instanceMatrix.needsUpdate = true;
  }

  function reset() {
    heroV.group.visible = false;
    heroV.pose({});
    xh.pose({});
    xmat.uniforms.uCol.value.set('#FF6B35');
    I.lungs.forEach((l) => {
      l.scale.set(1, 1, 1);
      l.material.color.set('#F2A3AE');
      l.material.emissive.set('#F2A3AE');
    });
    glassShards.forEach((g) => (g.visible = false));
    rayGroups.forEach((r) => (r.visible = false));
    mirrorMat.opacity = 0.48;
    iceMat.opacity = 0;
    heroF.group.visible = false;
    heroF.pose({});
  }

  // ── 11 FAST DYNAMIC CUTS ──────────────────────────────────────────────────

  // S01 · HOOK: Caldera blasting pyroclastic glow
  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'erupting caldera volcano blasting pyroclastic glow',
      draw(lt, d, t, blit) {
        reset();
        updateAsh(t, 1.5);
        plumeSpheres.forEach((sp, idx) => {
          sp.position.y = 3.8 + ((idx * 0.45 + lt * 1.6) % 7.5);
          const sc = 0.8 + (sp.position.y - 3.8) * 0.18;
          sp.scale.setScalar(sc);
        });
        cam.position.copy(lerpV(V3(0.4, 2.2, 3.6), V3(-0.2, 2.8, 0.2), eio(lt / d)));
        cam.lookAt(V3(0, 3.5, -8.5));
        E.render(V3D, cam, { ...VLOOK, focus: 8.5, t });
        blit();
        pill('1 EXPLOSION · 3-YEAR FREEZE?', 540, 300, eob(seg(lt, 0.05, 0.35)), '#FFD43B', 'rgba(20,8,4,0.9)', 56);
      }
    });
    cue(st, 'slam'); cue(st + 0.3, 'whoosh');
  }

  // S02 · FREEZE ENTIRE PLANET EARTH
  {
    const st = mid(0);
    add({
      id: 'S02', at: st, note: 'orbital Earth freezing under volcanic ash veil',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0, d));
        earth.rotation.y = lt * 0.4;
        iceShell.rotation.y = earth.rotation.y;
        iceMat.opacity = lerp(0.15, 0.72, k);
        mirrorMat.opacity = 0.35;

        cam.position.copy(lerpV(V3(0.4, 0.3, 5.0), V3(0, 0.15, 4.1), eio(lt / d)));
        cam.lookAt(V3(0, 0, 0));
        E.render(P3D, cam, { ...PLOOK, focus: cam.position.length(), t });
        blit();
        pill('MOUNT TAMBORA · 1815', 540, 1180, eob(seg(lt, 0.1, 0.45)), '#FF6B2B', 'rgba(18,8,6,0.92)', 58);
      }
    });
    cue(st, 'thud');
  }

  // S03 · 60 MILLION TONS OF SULFUR SKYWARD
  {
    const st = cut(1);
    add({
      id: 'S03', at: st, note: 'massive sulfur and pyroclastic column blasting skyward',
      draw(lt, d, t, blit) {
        reset();
        updateAsh(t, 2.4);
        plumeSpheres.forEach((sp, idx) => {
          sp.position.y = 3.8 + ((idx * 0.5 + lt * 3.2) % 8.5);
          sp.scale.setScalar(1.0 + (sp.position.y - 3.8) * 0.22);
        });
        cam.position.copy(lerpV(V3(-0.8, 1.2, 0.8), V3(-0.2, 1.8, -1.8), eio(lt / d)));
        cam.lookAt(V3(0, 5.2, -8.5));
        E.render(V3D, cam, { ...VLOOK, bloom: 0.65, focus: 8.5, t });
        blit();
        pill('1815 · MOUNT TAMBORA', 540, 300, eob(seg(lt, 0, 0.3)), '#FF6B2B', 'rgba(20,8,4,0.9)', 58);
        pill('60 MILLION TONS SULFUR', 540, 1180, eob(seg(lt, 0.8, 1.2)), '#FFD43B', 'rgba(20,10,4,0.92)', 56);
      }
    });
    cue(st, 'slam'); cue(st + 0.4, 'sizzle', { dur: 1.6 });
  }

  // S04 · HERO COUGHING AMIDST VOLCANIC ASH
  {
    const st = cut(2);
    add({
      id: 'S04', at: st, note: 'hero coughing violently in thick volcanic ashfall',
      draw(lt, d, t, blit) {
        reset();
        updateAsh(t, 2.2);
        heroV.group.visible = true;
        const cough = Math.sin(lt * 14) * 5;
        heroV.pose({
          spine: [18 + cough * 0.5, 0, 0],
          head: [14 + cough, -6, 0],
          shL: [75, 18, 8], elL: 112,
          shR: [45, -10, 14], elR: 70,
          lid: 0.72
        });
        cam.position.copy(lerpV(V3(0.55, 1.68, 1.55), V3(0.24, 1.56, 0.9), eio(lt / d)));
        cam.lookAt(V3(0, 1.48, 0));
        E.render(V3D, cam, { ...VLOOK, focus: cam.position.distanceTo(V3(0, 1.48, 0)), t });
        blit();
        pill('TOXIC ASHFALL', 540, 300, eob(seg(lt, 0, 0.3)), '#FF8A2B', 'rgba(20,10,6,0.9)', 62);
      }
    });
    cue(st, 'inhale', { dur: 0.6 }); cue(st + 0.35, 'whoosh');
  }

  // S05 · X-RAY LUNGS INFLAMED BY VOLCANIC GLASS
  {
    const st = mid(2);
    add({
      id: 'S05', at: st, note: 'x-ray lungs inflamed red with jagged volcanic glass shards',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0.05, d * 0.8));
        xmat.uniforms.uCol.value.set('#FF6B35').lerp(new THREE.Color('#FF2836'), k);
        glassShards.forEach((g, idx) => {
          g.visible = true;
          g.rotation.set(lt * 3 + idx, lt * 2, idx);
        });
        I.lungs.forEach((l) => {
          l.material.color.set('#F2A3AE').lerp(new THREE.Color('#FF2D1A'), k);
          l.material.emissive.set('#FF2D1A');
          l.material.emissiveIntensity = 0.25 + k * 0.55;
        });
        xh.pose({ spine: [10, 0, 0], head: [12, 0, 0], lid: 0.75 });
        cam.position.copy(lerpV(V3(0.32, 1.45, 1.08), V3(0.15, 1.38, 0.72), eio(lt / d)));
        cam.lookAt(V3(0, 1.36, 0));
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(V3(0, 1.36, 0)), t });
        blit();
        const [lx, ly] = screen(V3(0.08, 1.38, 0.04), cam);
        label('VOLCANIC GLASS', 740, 510, lx, ly, eob(seg(lt, 0.1, 0.4)));
        pill('SHREDS LUNGS NEARBY', 540, 1180, eob(seg(lt, 0.2, 0.5)), '#FFFFFF', 'rgba(180,25,25,0.94)', 56);
      }
    });
    cue(st, 'pop'); cue(st + 0.2, 'heartbeat');
  }

  // S06 · STRATOSPHERIC SULFATE MIRROR FORMS
  {
    const st = cut(3);
    add({
      id: 'S06', at: st, note: 'orbital Earth wrapped in golden-gray stratospheric sulfate mirror',
      draw(lt, d, t, blit) {
        reset();
        const k = eo(seg(lt, 0.1, d * 0.85));
        earth.rotation.y = lt * 0.3;
        mirrorShell.rotation.y = -lt * 0.45;
        mirrorMat.opacity = lerp(0.1, 0.58, k);

        cam.position.copy(lerpV(V3(-0.3, 0.4, 5.1), V3(0.2, 0.2, 4.0), eio(lt / d)));
        cam.lookAt(V3(0, 0, 0));
        E.render(P3D, cam, { ...PLOOK, focus: cam.position.length(), t });
        blit();
        pill('STRATOSPHERIC MIRROR', 540, 300, eob(seg(lt, 0, 0.3)), '#FDE047', 'rgba(16,14,8,0.92)', 58);
        pill('SULFUR + VAPOR SHIELD', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#FFFFFF', 'rgba(20,16,10,0.9)', 54);
      }
    });
    cue(st, 'slide'); cue(st + 0.4, 'sparkle');
  }

  // S07 · SUNLIGHT BOUNCED STRAIGHT BACK TO SPACE
  {
    const st = cut(4);
    add({
      id: 'S07', at: st, note: 'solar rays bouncing off sulfate mirror around Earth',
      draw(lt, d, t, blit) {
        reset();
        earth.rotation.y = 0.6 + lt * 0.2;
        mirrorMat.opacity = 0.62;
        rayGroups.forEach((rg, idx) => {
          rg.visible = true;
          const pulse = 0.7 + 0.3 * Math.sin(lt * 7 + idx);
          rg.scale.setScalar(pulse);
        });

        cam.position.copy(lerpV(V3(1.1, 0.6, 5.2), V3(0.75, 0.25, 4.2), eio(lt / d)));
        cam.lookAt(V3(0.85, 0, 0));
        E.render(P3D, cam, { ...PLOOK, bloom: 0.72, focus: 4.5, t });
        blit();
        const [rx, ry] = screen(V3(1.65, 0.45, 0.2), cam);
        label('SUNLIGHT REFLECTED', 700, 480, rx, ry, eob(seg(lt, 0.2, 0.55)));
        pill('GLOBAL CROPS STARVED', 540, 1180, eob(seg(lt, 0.9, 1.3)), '#FF6B2B', 'rgba(20,10,6,0.92)', 56);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.35, 'pop');
  }

  // S08 · NEW ENGLAND SNOWSTORMS IN JULY
  {
    const st = cut(5);
    add({
      id: 'S08', at: st, note: 'snow-covered New England pine forest in July blizzard',
      draw(lt, d, t, blit) {
        reset();
        updateBlizzard(t);
        cam.position.copy(lerpV(V3(-1.4, 1.6, 1.8), V3(0.8, 1.25, -0.8), eio(lt / d)));
        cam.lookAt(V3(0, 1.3, -4.5));
        E.render(F3D, cam, { ...FLOOK, focus: 4.0, t });
        blit();
        pill('NEW ENGLAND · JULY 1816', 540, 300, eob(seg(lt, 0, 0.3)), '#7DD3FC', 'rgba(8,18,32,0.92)', 56);
      }
    });
    cue(st, 'slide'); cue(st + 0.2, 'whoosh');
  }

  // S09 · HERO SHIVERING IN JULY KILLING FROST
  {
    const st = mid(5);
    add({
      id: 'S09', at: st, note: 'hero shivering violently in heavy July snowstorm',
      draw(lt, d, t, blit) {
        reset();
        updateBlizzard(t);
        heroF.group.visible = true;
        const shiv = Math.sin(lt * 40) * 0.008;
        heroF.group.position.set(shiv, 0, 0);
        heroF.pose({
          spine: [18, 0, 0],
          head: [14, Math.sin(lt * 20) * 4, 0],
          shL: [52, 32, -8], elL: 118,
          shR: [52, -32, -8], elR: 118,
          lid: 0.72
        });
        cam.position.copy(lerpV(V3(0.45, 1.55, 1.45), V3(0.22, 1.48, 0.92), eio(lt / d)));
        cam.lookAt(V3(0, 1.42, 0));
        E.render(F3D, cam, { ...FLOOK, focus: cam.position.distanceTo(V3(0, 1.42, 0)), t });
        blit();
        pill('KILLING FROST IN JULY', 540, 1180, eob(seg(lt, 0.1, 0.45)), '#FFFFFF', 'rgba(14,32,62,0.94)', 58);
      }
    });
    cue(st, 'inhale', { dur: 0.5 }); cue(st + 0.3, 'thud');
  }

  // S10 · HIGH-ALTITUDE DUST REWRITES CLIMATE
  {
    const st = cut(6);
    add({
      id: 'S10', at: st, note: 'shadowed Earth dimmed by high-altitude dust veil',
      draw(lt, d, t, blit) {
        reset();
        earth.rotation.y = 1.2 + lt * 0.25;
        iceShell.rotation.y = earth.rotation.y;
        iceMat.opacity = 0.62;
        mirrorMat.opacity = 0.65;
        sunL.intensity = 1.65;

        cam.position.copy(lerpV(V3(-0.6, 0.4, 4.9), V3(-0.15, 0.15, 3.8), eio(lt / d)));
        cam.lookAt(V3(0, 0, 0));
        E.render(P3D, cam, { ...PLOOK, focus: cam.position.length(), t });
        blit();
        sunL.intensity = 3.4;
        pill('GLOBAL FAMINE', 540, 300, eob(seg(lt, 0, 0.3)), '#FF453A', 'rgba(20,6,8,0.92)', 62);
        pill('SUNLIGHT BLOCKED BY DUST', 540, 1180, eob(seg(lt, 0.7, 1.1)), '#FDE047', 'rgba(18,14,8,0.92)', 54);
      }
    });
    cue(st, 'alarm', { dur: 1.2, gain: 0.6 }); cue(st + 0.4, 'tock');
  }

  // S11 · FINALE: VOLCANIC WINTER
  {
    const st = cut(7);
    add({
      id: 'S11', at: st, note: 'frozen Earth locked inside golden-gray volcanic winter veil',
      draw(lt, d, t, blit) {
        reset();
        earth.rotation.y = 2.0 + lt * 0.22;
        iceShell.rotation.y = earth.rotation.y;
        iceMat.opacity = 0.82;
        mirrorMat.opacity = 0.55;

        cam.position.copy(lerpV(V3(0.2, 0.25, 4.1), V3(-0.45, 0.45, 5.1), eio(lt / d)));
        cam.lookAt(V3(0, 0, 0));
        E.render(P3D, cam, { ...PLOOK, focus: cam.position.length(), t });
        blit();
        pill('VOLCANIC WINTER', 540, 310, eob(seg(lt, 0.1, 0.45)), '#7DD3FC', 'rgba(4,12,26,0.92)', 66);
        pill('ONE ERUPTION LOCKS EARTH', 540, 1180, eob(seg(lt, 0.55, 0.95)), '#FFD43B', 'rgba(14,12,8,0.92)', 54);
      }
    });
    cue(st, 'whoosh'); cue(st + 0.45, 'thud', { gain: 0.85 });
  }

  return { shots: S, cues: CUES };
}
