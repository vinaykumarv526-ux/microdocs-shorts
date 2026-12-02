// 2D FLAT ARCHITECTURAL MODEL: How deep is the deepest part of the ocean?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as MK from './core/marianaKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Deepest, darkest point on planet Earth
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'mariana trench hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.trenchBathymetryHero(540, 740, 0.96, lt, false);
        K.pill('EARTH\'S DEEPEST ABYSS', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · CHALLENGER DEEP: 36,000 ft / 10,984 m plunge
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'challenger deep 10984m bathymetry',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.trenchBathymetryHero(540, 740, 0.96, lt, true);
        K.pill('CHALLENGER DEEP: 10,984 METERS', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · EVEREST COMPARISON: Mount Everest submerged > 1 mile underwater
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'mount everest submerged scale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.everestSubmergedScale(540, 740, 0.96, lt);
        K.pill('EVEREST + 1 MILE OF WATER', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · 16,000 PSI: Crushing water pressure
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: '16000 psi pressure gauge',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.hadalPressureGauge(540, 740, 0.96, lt, false);
        K.pill('16,000+ POUNDS PER SQ INCH', 540, 240, 46, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · 50 JUMBO JETS: Stacked directly on your chest
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '50 jumbo jets pressure comparison',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.hadalPressureGauge(540, 740, 0.96, lt + 1.0, true);
        K.pill('50 JUMBO JETS ON YOUR CHEST', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · HADAL LIFE: Translucent ghost fish & amphipods thrive
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'translucent hadal snailfish radar',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.hadalSnailfishRadar(540, 740, 0.96, lt);
        K.pill('GHOST FISH THRIVE IN DARKNESS', 540, 240, 44, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · RESOLUTION: Moon craters vs Earth seafloor mapping gap
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'moon vs seafloor mapping gap',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        MK.moonVsOceanMap(540, 740, 0.96, lt);
        K.pill('MOON MAPPED MORE THAN OCEANS', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
