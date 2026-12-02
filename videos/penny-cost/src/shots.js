// 2D FLAT ARCHITECTURAL MODEL: Why are pennies still around if they cost more to make?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as PMK from './core/pennyMintKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: US Mint loses tens of millions making pennies
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'mint deficit hero',
      draw(lt) {
        fillAll(C.bg);
        PMK.mintLossHero(540, 740, 1.0, lt, false);
        K.pill('THE 3-CENT PENNY DEFICIT', 540, 240, 50, C.ink, '#FFD43B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · COST BREAKDOWN: 3.07c to produce a 1c coin
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: '3.07c cost breakdown',
      draw(lt) {
        fillAll(C.bg);
        PMK.pennyCostBreakdown(540, 740, 0.95, lt);
        K.pill('COSTS 3.07¢ PER PENNY', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · METALLURGY CUTAWAY: 97.5% zinc + thin copper plating since 1982
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '97.5% zinc core cutaway',
      draw(lt) {
        fillAll(C.bg);
        PMK.zincCoreCutaway(540, 740, 0.95, lt);
        K.pill('97.5% ZINC SINCE 1982', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · BILLIONS MINTED: Why keep printing unprofitable coins?
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'billions minted pipeline',
      draw(lt) {
        fillAll(C.bg);
        PMK.pennyPoliticsTriad(540, 740, 0.95, lt, 'mint');
        K.pill('BILLIONS MINTED AT A LOSS', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · TRIAD: Zinc lobbying, charity drives, price rounding fear
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'lobbying charity rounding triad',
      draw(lt) {
        fillAll(C.bg);
        PMK.pennyPoliticsTriad(540, 740, 0.95, lt, 'triad');
        K.pill('LOBBYING & ROUNDING FEAR', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · GLOBAL PRECEDENT: Canada & Australia abolished 1c coins
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'canada australia elimination',
      draw(lt) {
        fillAll(C.bg);
        PMK.globalEliminationMap(540, 740, 0.95, lt);
        K.pill('CANADA & AUSTRALIA QUIT', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · OUTRO: Should the US retire the penny?
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'retire the penny question',
      draw(lt) {
        fillAll(C.bg);
        PMK.mintLossHero(540, 740, 1.0, lt, true);
        K.pill('RETIRE THE PENNY?', 540, 240, 52, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
