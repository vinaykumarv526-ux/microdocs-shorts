// 2D FLAT ARCHITECTURAL MODEL: Why does the sky look red at sunset?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as RK from './core/rayleighKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Blue noon sky vs fiery sunset crimson
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'noon vs sunset sky split hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.noonVsSunsetHero(540, 740, 0.96, lt, 'split');
        K.pill('WHY SUNSETS TURN RED', 540, 240, 50, C.ink, '#F97316', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · OPTICAL LAW: Rayleigh scattering mechanism
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'rayleigh scattering gas molecule',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.rayleighScatteringMechanism(540, 740, 0.95, lt);
        K.pill('RAYLEIGH SCATTERING', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · RAINBOW SPECTRUM: White sunlight contains all wavelengths
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'visible rainbow spectrum prism',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.visibleSpectrumWaves(540, 740, 0.95, lt);
        K.pill('VISIBLE SPECTRUM WAVES', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · MIDDAY BLUE: Short choppy blue waves scatter everywhere
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'midday overhead 1x path',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.atmosphericPathDiagram(540, 740, 0.95, lt, 'noon');
        K.pill('NOON: SHORT BLUE SCATTERS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · LOW HORIZON: 10x atmospheric path at sunset
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'sunset oblique 10x atmosphere path',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.atmosphericPathDiagram(540, 740, 0.95, lt, 'sunset');
        K.pill('SUNSET: 10x MORE AIR MASS', 540, 240, 48, C.ink, '#F97316', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · WAVELENGTH FILTER: Blue scattered away, red & orange remain
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'wavelength filter pipeline',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.wavelengthFilterPipeline(540, 740, 0.95, lt);
        K.pill('ONLY LONG RED SURVIVES', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · RESOLUTION: Marathon winner of visible light
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'sunset wavelength marathon finish',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.noonVsSunsetHero(540, 740, 0.96, lt, 'marathon');
        K.pill('LIGHT’S MARATHON WINNER', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
