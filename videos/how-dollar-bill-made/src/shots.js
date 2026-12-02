// 2D FLAT ARCHITECTURAL MODEL: How does a dollar bill get made?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as CMK from './core/currencyMintKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Not actually made out of paper
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'dollar bill not paper hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.banknoteHeroBlueprint(540, 740, 0.96, lt, 'myth');
        K.pill('NOT MADE OF PAPER!', 540, 240, 52, C.ink, '#34D399', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · LAUNDRY TEST: Wood pulp mush vs textile currency
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'washing machine paper test',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.washingMachineTest(540, 740, 0.95, lt);
        K.pill('SURVIVES THE WASHING MACHINE', 540, 240, 44, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · COTTON & LINEN BLEND: 75% cotton, 25% linen
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '75 cotton 25 linen blend',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.cottonLinenBlend(540, 740, 0.95, lt);
        K.pill('75% COTTON · 25% LINEN', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · SECURITY FIBERS: Tiny red & blue threads woven in
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'red and blue security fibers',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.securityFiberMicroscope(540, 740, 0.95, lt);
        K.pill('EMBEDDED SECURITY FIBERS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · INTAGLIO PRESS: 20 tons of pressure & raised ink
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '20 ton intaglio press',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.intaglioPressCrossSection(540, 740, 0.95, lt);
        K.pill('20-TON INTAGLIO PRESS', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · SECURITY RIBBON: Color-shifting bells & 3D ribbon
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '3d security ribbon and bell',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.securityRibbonAndInk(540, 740, 0.95, lt);
        K.pill('3D RIBBON & SHIFTING INK', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · ENDURANCE: Folded 4,000+ times before tearing
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: '4000 folds durability finale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        CMK.banknoteHeroBlueprint(540, 740, 0.96, lt, 'endurance');
        K.pill('4,000-FOLD TOUGHNESS', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
