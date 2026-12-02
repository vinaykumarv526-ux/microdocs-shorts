// 2D FLAT ARCHITECTURAL MODEL: Why do some U.S. states change clocks while others don't?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as DTK from './core/daylightTimeKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Americans change clocks except in two states
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'dual clock split hook',
      draw(lt) {
        fillAll(C.bg);
        DTK.usClockSplitHero(540, 740, 1.0, lt, false);
        K.pill('2 STATES NEVER CHANGE CLOCKS', 540, 240, 46, C.ink, '#FFD43B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · OPT-OUT STATES: Hawaii and almost all of Arizona
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'hawaii and arizona opt out',
      draw(lt) {
        fillAll(C.bg);
        DTK.optOutStatesMap(540, 740, 0.95, lt, false);
        K.pill('HAWAII & ARIZONA OPT OUT', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · FEDERAL LAW: Uniform Time Act of 1966
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'uniform time act 1966',
      draw(lt) {
        fillAll(C.bg);
        DTK.optOutStatesMap(540, 740, 0.95, lt, true);
        K.pill('UNIFORM TIME ACT OF 1966', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · HAWAII: Near the equator, equal daylight year-round
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'equator daylight stability',
      draw(lt) {
        fillAll(C.bg);
        DTK.equatorDaylightTilt(540, 740, 0.95, lt);
        K.pill('HAWAII: EQUATORIAL DAYLIGHT', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · ARIZONA: Scorching evening heat makes extra sunset miserable
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'arizona evening heat',
      draw(lt) {
        fillAll(C.bg);
        DTK.arizonaEveningHeat(540, 740, 0.95, lt);
        K.pill('ARIZONA: NO EXTRA SUNSET', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · PHOENIX POWER: Extra daylight spikes AC electricity costs
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'phoenix ac grid load',
      draw(lt) {
        fillAll(C.bg);
        DTK.phoenixAcLoadChart(540, 740, 0.95, lt);
        K.pill('HIGHER SUMMER A/C BILLS', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · OUTRO: Permanent DST or keep changing clocks?
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'permanent dst debate',
      draw(lt) {
        fillAll(C.bg);
        DTK.usClockSplitHero(540, 740, 1.0, lt, true);
        K.pill('END CLOCK CHANGES FOREVER?', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
