// 2D FLAT ARCHITECTURAL MODEL: Why Do Cats' Eyes Glow in the Dark? 🐱✨
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as CEK from './core/catEyeKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Dark night, sweeping headlights & glowing emerald cat eyes
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'night headlights cat eye glow',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.catNightHeadlightHero(540, 740, 1.0, lt);
        K.pill('THE NIGHT EYE GLOW', 540, 240, 52, C.ink, '#34D399', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 2 · THE BIOLOGICAL MIRROR: Tapetum Lucidum anatomy
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'tapetum lucidum anatomy',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.felineEyeCrossSection(540, 740, 0.95, true, lt);
        K.pill('TAPETUM LUCIDUM MIRROR', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 3 · HUMAN EYE COMPARISON: Photons absorbed & lost in dark pigment
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.06, note: 'human eye single pass',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.humanVsCatEyeComparison(540, 740, 0.95, lt);
        K.pill('HUMAN VS FELINE EYE OPTICS', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam');
  }

  // 4 · THE DOUBLE EXPOSURE BOUNCE: Light reflects back through retina a second time
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: 'double photon exposure bounce',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.felineEyeCrossSection(540, 740, 1.0, true, lt + 1.5);
        K.pill('DOUBLE PHOTON EXPOSURE', 540, 240, 52, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 5 · NIGHT VISION POWER: Feline lux sensitivity boost
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'night vision hunting amplification',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.retroreflectorPhysicsDiagram(540, 740, 0.95, lt);
        K.pill('6X LIGHT AMPLIFICATION', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 6 · RETROREFLECTOR OPTICS: Photons bounce straight back to the flashlight
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'retroreflective optics diagram',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.retroreflectorPhysicsDiagram(540, 740, 1.0, lt + 1.2);
        K.pill('TRUE RETROREFLECTION', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  // 7 · LOOP OUTRO: Millions of years of biological night vision goggles
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'biological night vision resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CEK.catNightHeadlightHero(540, 740, 1.05, lt + 3.0);
        K.pill('BIOLOGICAL NIGHT VISION GOGGLES', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
