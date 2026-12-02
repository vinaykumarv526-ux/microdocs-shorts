// 2D FLAT ARCHITECTURAL MODEL: What happens when a bank transfer is sent?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as CRK from './core/clearingRailKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: 1s message vs 3-day bank transfer
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: '1s message vs 3 day bank transfer',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.latencyRaceHero(540, 740, 0.96, lt);
        K.pill('WHY TRANSFERS TAKE 3 DAYS', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · ACH ARCHITECTURE: 50-year-old banking protocol
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: '50 year old ach architecture',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.achLegacyTimeline(540, 740, 0.95, lt, 'ach');
        K.pill('THE 50-YEAR-OLD ACH SYSTEM', 540, 240, 44, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · PAPER CHECKS: Designed in 1970s to replace checks
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '1970s paper check replacement',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.achLegacyTimeline(540, 740, 0.95, lt, 'checks');
        K.pill('REPLACING PAPER CHECKS', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · GIANT BATCHES: Processed only a few times a day
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'ach daily batch queue',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.achBatchWindowQueue(540, 740, 0.95, lt);
        K.pill('DAILY BATCH WINDOWS', 540, 240, 50, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · FEDERAL RESERVE: Verifies reserves & settles overnight
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'federal reserve overnight settlement',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.fedReserveClearingLedger(540, 740, 0.95, lt);
        K.pill('FEDERAL RESERVE CLEARING', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 6 · FRAUD & FLOAT: Catching overdrafts + earning float interest
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'fraud check and interest float',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.fraudFloatGate(540, 740, 0.95, lt);
        K.pill('FRAUD CHECKS & FLOAT', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · FEDNOW INSTANT: Real-time payment rails
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'fednow real time instant rail',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CRK.fedNowInstantRail(540, 740, 0.96, lt);
        K.pill('FEDNOW INSTANT RAILS', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
