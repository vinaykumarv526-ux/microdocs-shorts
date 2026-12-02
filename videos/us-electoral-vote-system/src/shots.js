// 2D FLAT ARCHITECTURAL MODEL: How does the U.S. electoral vote system work?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as EVK from './core/electoralKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Win popular vote but lose presidency
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.10, note: 'popular vs electoral vote split',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.popularVsElectoralSplit(540, 740, 0.96, lt);
        K.pill('POPULAR VOTE VS ELECTORAL VOTE', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · INDIRECT BALLOT: Not voting directly for candidate
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'indirect ballot filter',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.indirectBallotFilter(540, 740, 0.95, lt, false);
        K.pill('YOU DO NOT VOTE DIRECTLY', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · ELECTOR SLATE: Voting for slate of state electors
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'party slate of state electors',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.indirectBallotFilter(540, 740, 0.95, lt, true);
        K.pill('SLATE OF STATE ELECTORS', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · FORMULA: 2 Senators + House Reps by population
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'congressional allocation formula',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.congressionalFormula(540, 740, 0.95, lt);
        K.pill('2 SENATORS + HOUSE REPS', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · 538 & 270: First to reach 270 out of 538 wins
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '538 grid 270 majority threshold',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.threshold538Meter(540, 740, 0.95, lt);
        K.pill('RACE TO 270 OUT OF 538', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 6 · WINNER-TAKE-ALL: 48 states award all electors
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '48 states winner take all',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.winnerTakeAllSweep(540, 740, 0.95, lt);
        K.pill('48 STATES: WINNER-TAKE-ALL', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · RESOLUTION: Founders' constitutional balance
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'constitutional federal balance scale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        EVK.federalBalanceScale(540, 740, 0.95, lt);
        K.pill('DESIGNED FOR STATE BALANCE', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
