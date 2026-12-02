// 2D FLAT ARCHITECTURAL MODEL: What would happen if Earth's atmosphere became thinner?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as PDK from './core/pressureDropKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Lost half of its air pressure
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: '50 percent pressure drop hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.pressureDropHero(540, 740, 0.96, lt, 'drop');
        K.pill('50% THINNER ATMOSPHERE', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · EVEREST DEATH ZONE: Sea level air becomes Everest thin
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'everest death zone equivalence',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.everestEquivalenceChart(540, 740, 0.95, lt);
        K.pill('SEA LEVEL = MOUNT EVEREST', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · ACUTE HYPOXIA: Unconsciousness within 2 minutes
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '2 minute hypoxia countdown',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.hypoxiaCountdownGauge(540, 740, 0.95, lt);
        K.pill('2-MINUTE HYPOXIA LIMIT', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slam');
  }
  // 4 · WATER BOILS AT 150°F: Low pressure boiling
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'water boils at 150F',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.lowPressureBoiling(540, 740, 0.95, lt);
        K.pill('WATER BOILS AT 150°F', 540, 240, 50, C.ink, '#F97316', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · RADIATION & METEORS: Unchecked bombardment
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'uv radiation and meteor bombardment',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.atmosphereShieldImpact(540, 740, 0.95, lt, 'radiation');
        K.pill('UNCHECKED UV & METEORS', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · SKY DARKENING: Azure shifts to eerie dark indigo
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'sky shifts to dark indigo',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.atmosphereShieldImpact(540, 740, 0.95, lt, 'indigo');
        K.pill('EERIE INDIGO MIDDAY SKY', 540, 240, 48, C.ink, '#818CF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · RESOLUTION: Thick blanket protecting us from space
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'atmosphere protective shield finale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PDK.pressureDropHero(540, 740, 0.96, lt, 'shield');
        K.pill('EARTH’S FRAGILE AIR SHIELD', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
