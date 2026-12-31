// AUTO-GENERATED 3D DEEP DIVE SHOTS: Why Hitting Ocean Water at 120 MPH Feels Like Concrete 🪂💥 #Shorts
import * as THREE from 'three';
import { ctx, W, H, clamp, lerp, seg, eo, eio, eob } from './core/lib.js';
import { L, Wd, T } from './core/timing.js';
import { camera } from './core/engine.js';
import { Human } from './core/human.js';
import * as SETS from './core/sets.js';
import { label, pill, warning, blackout } from './core/look2d.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, k) => a.clone().lerp(b, k);
function screen(p, cam) { const v = p.clone().project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }

export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const cam = camera(30);

  const KLOOK = { aperture: 0.0012, maxblur: 0.004, bloom: 0.14 };
  const XLOOK = { aperture: 0.0015, bloom: 0.55, bloomThreshold: 0.35, vignette: 0.45 };
  const VLOOK = { aperture: 0.002, maxblur: 0.008, bloom: 0.45, bloomThreshold: 0.3, vignette: 0.5 };

  const K = SETS.kitchen(E);
  const hero = new Human({ skin: '#E5AA88', shirt: '#F97316', pants: '#1C1917', hair: '#1C1917' });
  hero.group.position.set(0.1, 0, -0.6);
  K.scene.add(hero.group);

  const X = SETS.xrayStage(E);
  const xh = new Human({ skin: '#E5AA88' });
  const xmat = SETS.xrayMaterial('#075985');
  xh.setBodyMaterial(xmat);
  const I = SETS.insides();
  xh.spine.add(I.group);
  X.scene.add(xh.group);

  const V = SETS.vessel(E);

  const CYAN = new THREE.Color('#075985');
  const RED = new THREE.Color('#FF2836');
  const AMBER = new THREE.Color('#FFB020');

  const reset = () => {
    hero.pose({});
    xh.pose({});
    I.heart.scale.setScalar(1);
    xmat.uniforms.uCol.value.copy(CYAN);
  };
  const CHEST = V3(0.1, 1.38, -0.6);
  const XCENTER = V3(0.05, 1.32, 0.0);

  // 1 · HOOK (CINEMATIC X-RAY REVEAL — NO BLOWN-OUT FACE CLOSE-UP)
  {
    const st = cut(0);
    add({
      id: 'S01', at: st, note: 'cinematic xray hook',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(lt / d);
        const pulse = 1 + 0.14 * Math.abs(Math.sin(t * 6.5));
        I.heart.scale.setScalar(pulse);
        xmat.uniforms.uCol.value.copy(CYAN).lerp(AMBER, k * 0.6);
        xh.pose({ head: [3, -6 + k * 10, 0], shL: [18, 0, 12], shR: [18, 0, -12] });
        cam.position.copy(lerpV(V3(-0.45, 1.48, 1.75), V3(0.28, 1.38, 1.18), k));
        cam.lookAt(XCENTER);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCENTER) });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam', { gain: 0.7 });
  }

  // 2 · MACRO BLOODSTREAM VESSEL DIVE
  {
    const st = cut(1);
    add({
      id: 'S02', at: st, note: 'macro vessel tunnel dive',
      draw(lt, d, t, blit) {
        const k = eio(lt / d);
        const cz = -k * 6.5;
        V.update(t, cz, clamp(k * 0.75, 0, 1), clamp(k * 0.55, 0, 1));
        cam.position.set(Math.sin(t * 1.4) * 0.22, Math.cos(t * 1.1) * 0.16, cz);
        cam.lookAt(0, 0, cz - 4.0);
        E.render(V.scene, cam, { ...VLOOK, focus: 3.5 });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.65 });
  }

  // 3 · CRITICAL X-RAY ESCALATION
  {
    const st = cut(2);
    add({
      id: 'S03', at: st, note: 'critical xray escalation',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(lt / d);
        const pulse = 1 + 0.22 * Math.abs(Math.sin(t * 9.0));
        I.heart.scale.setScalar(pulse);
        xmat.uniforms.uCol.value.copy(AMBER).lerp(RED, k);
        xh.pose({ head: [-4, 8 - k * 14, 2], shL: [26, 0, 16], shR: [26, 0, -16] });
        cam.position.copy(lerpV(V3(0.55, 1.44, 1.45), V3(-0.22, 1.36, 0.96), k));
        cam.lookAt(XCENTER);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCENTER) });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam', { gain: 0.7 });
  }

  // 4 · MEDIUM EXTERNAL REACTION (NO FACE BLOWOUT)
  {
    const st = cut(3);
    add({
      id: 'S04', at: st, note: 'medium external reaction',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(lt / d);
        hero.pose({ head: [-4, 8 * Math.sin(k * Math.PI), 0], shL: [28, 0, 16], shR: [22, 0, -12], lid: -0.08 });
        cam.position.copy(lerpV(V3(-0.42, 1.50, 1.52), V3(0.32, 1.46, 1.18), k));
        cam.lookAt(CHEST);
        E.render(K.scene, cam, { ...KLOOK, focus: cam.position.distanceTo(CHEST) });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.55 });
  }

  // 5 · MACRO BLOODSTREAM VESSEL DIVE
  {
    const st = cut(4);
    add({
      id: 'S05', at: st, note: 'macro vessel tunnel dive',
      draw(lt, d, t, blit) {
        const k = eio(lt / d);
        const cz = -k * 6.5;
        V.update(t, cz, clamp(k * 0.75, 0, 1), clamp(k * 0.55, 0, 1));
        cam.position.set(Math.sin(t * 1.4) * 0.22, Math.cos(t * 1.1) * 0.16, cz);
        cam.lookAt(0, 0, cz - 4.0);
        E.render(V.scene, cam, { ...VLOOK, focus: 3.5 });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.65 });
  }

  // 6 · CRITICAL X-RAY ESCALATION
  {
    const st = cut(5);
    add({
      id: 'S06', at: st, note: 'critical xray escalation',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(lt / d);
        const pulse = 1 + 0.22 * Math.abs(Math.sin(t * 9.0));
        I.heart.scale.setScalar(pulse);
        xmat.uniforms.uCol.value.copy(AMBER).lerp(RED, k);
        xh.pose({ head: [-4, 8 - k * 14, 2], shL: [26, 0, 16], shR: [26, 0, -16] });
        cam.position.copy(lerpV(V3(0.55, 1.44, 1.45), V3(-0.22, 1.36, 0.96), k));
        cam.lookAt(XCENTER);
        E.render(X.scene, cam, { ...XLOOK, focus: cam.position.distanceTo(XCENTER) });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam', { gain: 0.7 });
  }

  // 7 · MEDIUM EXTERNAL REACTION (NO FACE BLOWOUT)
  {
    const st = cut(6);
    add({
      id: 'S07', at: st, note: 'medium external reaction',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(lt / d);
        hero.pose({ head: [-4, 8 * Math.sin(k * Math.PI), 0], shL: [28, 0, 16], shR: [22, 0, -12], lid: -0.08 });
        cam.position.copy(lerpV(V3(-0.42, 1.50, 1.52), V3(0.32, 1.46, 1.18), k));
        cam.lookAt(CHEST);
        E.render(K.scene, cam, { ...KLOOK, focus: cam.position.distanceTo(CHEST) });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop', { gain: 0.55 });
  }

  // 8 · RESOLUTION & OUTRO (MEDIUM-WIDE BALANCED HERO SHOT)
  {
    const st = cut(7);
    add({
      id: 'S08', at: st, note: 'wide outro resolution',
      draw(lt, d, t, blit) {
        reset();
        const k = eio(lt / d);
        hero.pose({ head: [-2 + Math.sin(lt * 2.2) * 3, 6 - k * 10, 0], shL: [16, 0, 12], shR: [16, 0, -12], lid: 0.05 });
        cam.position.copy(lerpV(V3(0.45, 1.46, 1.42), V3(-0.18, 1.42, 1.12), k));
        cam.lookAt(CHEST);
        E.render(K.scene, cam, { ...KLOOK, focus: cam.position.distanceTo(CHEST) });
        blit();
      }
    });
    cue(st, 'whoosh'); cue(st + 0.4, 'pop', { gain: 0.6 });
  }

  return { shots: S, cues: CUES };
}
