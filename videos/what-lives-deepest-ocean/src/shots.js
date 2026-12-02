// 2D FLAT ARCHITECTURAL MODEL: What lives in the deepest ocean?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as HK from './core/hadalKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Mariana Trench pressure crushes steel submarines
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'mariana trench crush hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.marianaDepthHero(540, 740, 0.96, lt, 'crush');
        K.pill('THE MARIANA TRENCH', 540, 240, 50, C.ink, '#22D3EE', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · EXTREME ENVIRONMENT: Crushing pressure & freezing darkness
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'hadal extreme parameters',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.hadalExtremeEnvironment(540, 740, 0.95, lt);
        K.pill('CRUSHING PRESSURE & DARKNESS', 540, 240, 44, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · MARIANA SNAILFISH: Gelatinous tissue & flexible cartilage
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'mariana snailfish anatomy',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.marianaSnailfishAnatomy(540, 740, 0.95, lt);
        K.pill('THE MARIANA SNAILFISH', 540, 240, 50, C.ink, '#F472B6', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · GIANT AMPHIPODS: Dinner-plate scale scavengers
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'giant amphipod dinner plate scale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.giantAmphipodScale(540, 740, 0.95, lt);
        K.pill('DINNER-PLATE AMPHIPODS', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · ANGLERFISH: Bioluminescent bacterial lure
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'anglerfish bioluminescence lure',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.abyssalSensorsAndLure(540, 740, 0.95, lt, 'lure');
        K.pill('LIVING BACTERIAL LURES', 540, 240, 48, C.ink, '#22D3EE', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · BLIND CREATURES: Vibration & pressure sensors
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'eyeless vibration radar',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.abyssalSensorsAndLure(540, 740, 0.95, lt, 'sonar');
        K.pill('EYELESS PRESSURE SONAR', 540, 240, 48, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · ALIEN WORLD: Bottom of ocean vs another planet
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'alien abyssal biosphere finale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.marianaDepthHero(540, 740, 0.96, lt, 'alien');
        K.pill('AN ALIEN PLANET ON EARTH', 540, 240, 48, C.ink, '#22D3EE', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
