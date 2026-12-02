// 2D FLAT ARCHITECTURAL MODEL: How does facial recognition unlock a phone?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as FID from './core/faceIdDepthKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Instant unlock in pitch-black darkness
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'pitch black unlock hook',
      draw(lt) {
        fillAll(C.bg);
        FID.pitchBlackUnlockHero(540, 740, 1.0, lt, false);
        K.pill('UNLOCKS IN PITCH DARKNESS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · NOT RGB: Doesn't use normal visual selfie camera
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'not normal rgb camera',
      draw(lt) {
        fillAll(C.bg);
        FID.pitchBlackUnlockHero(540, 740, 0.95, lt, true);
        K.pill('NOT A NORMAL SELFIE CAM', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · HARDWARE: Notch houses flood illuminator + VCSEL dot projector
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'truedepth notch cutaway',
      draw(lt) {
        fillAll(C.bg);
        FID.truedepthNotchCutaway(540, 740, 0.95, lt);
        K.pill('FLOOD & LASER PROJECTOR', 540, 240, 48, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · DOT MATRIX: Beams 30,000 invisible infrared dots onto face
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: '30000 ir dot mesh projection',
      draw(lt) {
        fillAll(C.bg);
        FID.irDotMeshProjection(540, 740, 0.95, lt);
        K.pill('30,000 INFRARED DOTS', 540, 240, 50, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · 3D CONTOUR: IR camera captures 3D mathematical depth contour
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '3d depth contour map',
      draw(lt) {
        fillAll(C.bg);
        FID.depthContourMap(540, 740, 0.95, lt);
        K.pill('3D MATHEMATICAL CONTOUR', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · NEURAL ENGINE: Compares depth map against template in <0.1s
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'neural engine biometric match',
      draw(lt) {
        fillAll(C.bg);
        FID.neuralEnclaveMatch(540, 740, 0.95, lt, false);
        K.pill('VERIFIED IN UNDER 0.1s', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · OUTRO: Photos or sleeping eyes can never unlock it
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'anti spoof resolution',
      draw(lt) {
        fillAll(C.bg);
        FID.neuralEnclaveMatch(540, 740, 1.0, lt, true);
        K.pill('FLAT PHOTOS CANNOT FOOL IT', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
