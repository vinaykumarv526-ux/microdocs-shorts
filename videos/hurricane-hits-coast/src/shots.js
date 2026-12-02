// 2D FLAT ARCHITECTURAL MODEL: What REALLY Happens When a Hurricane Hits the Coast? 🌀🌊
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as HK from './core/hurricaneKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Cat 5 Hurricane Coastline Impact
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'hurricane coast landfall hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.hurricaneRadarHero(540, 740, 1.0, lt);
        K.pill('CATEGORY 5 LANDFALL PHYSICS', 540, 240, 50, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · WIND MYTH VS TRUE KILLER
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: '150 mph wind vs surge',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.hurricaneRadarHero(540, 740, 0.95, lt + 1.5);
        K.pill('WIND IS NOT THE PRIMARY KILLER', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · LOW PRESSURE OCEAN BULLDOZER
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'low pressure pushing ocean',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.stormSurgeCrossSection(540, 740, 0.95, lt);
        K.pill('BAROMETRIC OCEAN BULLDOZER', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · 20-FOOT WALL OF SEAWATER
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: '20 foot storm surge wall',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.stormSurgeCrossSection(540, 740, 1.0, lt + 1.2);
        K.pill('20+ FT STORM SURGE WALL', 540, 240, 50, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · 1 TON PER CUBIC YARD WATER FORCE
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'hydrodynamic 1 ton per yd3 force',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.stormSurgeCrossSection(540, 740, 0.95, lt + 2.0);
        K.pill('1 TON PER CUBIC YARD IMPACT', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · INLAND DECAY & RAIN DELUGE
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'inland fuel cutoff',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.hurricaneFatalityStats(540, 740, 0.95, lt);
        K.pill('INLAND OCEAN FUEL CUTOFF', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · 90% STORM SURGE FATALITIES
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: '90 percent surge fatalities stat',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HK.hurricaneFatalityStats(540, 740, 1.0, lt + 2.0);
        K.pill('90% CAUSED BY STORM SURGE', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
