// 2D FLAT ARCHITECTURAL MODEL: How can AI create a realistic image from a sentence?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as DMK from './core/diffusionModelKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Sentence -> photorealistic image in 10 seconds
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'prompt to image hook',
      draw(lt) {
        fillAll(C.bg);
        DMK.promptToImageHero(540, 740, 1.0, lt, false);
        K.pill('WORDS INTO PHOTOREALISM', 540, 240, 48, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · MYTH: Does not cut and paste from Google Images
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'no copy paste myth',
      draw(lt) {
        fillAll(C.bg);
        DMK.noCopyPasteMyth(540, 740, 0.95, lt);
        K.pill('NO COPY-PASTE COLLAGES', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · PROCESS: Latent diffusion inspired by thermodynamics
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'latent diffusion thermodynamics',
      draw(lt) {
        fillAll(C.bg);
        DMK.forwardNoisingChain(540, 740, 0.95, lt, true);
        K.pill('LATENT DIFFUSION PHYSICS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · TRAINING: Destroys millions of pictures with static noise
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'forward noising training chain',
      draw(lt) {
        fillAll(C.bg);
        DMK.forwardNoisingChain(540, 740, 0.95, lt, false);
        K.pill('FORWARD NOISING TRAINING', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · U-NET: Mathematically reverses degradation from pure fuzz
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'reverse denoising u-net',
      draw(lt) {
        fillAll(C.bg);
        DMK.reverseDenoisingUnet(540, 740, 0.95, lt);
        K.pill('REVERSING PIXEL STATIC', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · SCULPTING: Starts with random static, carves shapes step by step
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'iterative sculpting steps',
      draw(lt) {
        fillAll(C.bg);
        DMK.iterativeSculptSteps(540, 740, 0.95, lt);
        K.pill('SCULPTED STEP BY STEP', 540, 240, 50, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slide', { dur: 1.5 });
  }
  // 7 · OUTRO: Dreams an image out of mathematical noise
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'dreams image from noise',
      draw(lt) {
        fillAll(C.bg);
        DMK.promptToImageHero(540, 740, 1.0, lt, true);
        K.pill('DREAMED FROM PURE NOISE', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
