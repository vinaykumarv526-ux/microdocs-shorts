// 2D FLAT ARCHITECTURAL MODEL: Could a volcano change the world's climate?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as VCK from './core/volcanoClimateKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Could one volcano plunge Earth into an icy volcanic winter?
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'volcanic winter globe hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.volcanicWinterHero(540, 740, 0.96, lt, false);
        K.pill('COULD A VOLCANO FREEZE EARTH?', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · HISTORY PROVES YES: Undeniable planetary cooling
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'history proves volcanic cooling',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.volcanicWinterHero(540, 740, 0.96, lt + 1.0, true);
        K.pill('HISTORY PROVES YES!', 540, 240, 52, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 3 · 1815 TAMBORA: 60M tons SO2 blasted into stratosphere
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '1815 tambora stratospheric so2 plume',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.stratosphereSo2Plume(540, 740, 0.96, lt);
        K.pill('1815: 60M TONS OF SULFUR DIOXIDE', 540, 240, 42, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 4 · SULFATE AEROSOLS: Sulfur + water vapor -> global reflective blanket
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'sulfate aerosol chemistry',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.sulfateAerosolReaction(540, 740, 0.96, lt);
        K.pill('SULFATE AEROSOL BLANKET', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · ALBEDO REFLECTION: Reflected sunlight cooled Earth for 3 years
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'solar albedo reflection veil',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.solarAlbedoVeil(540, 740, 0.96, lt);
        K.pill('SUNLIGHT BOUNCED FOR 3 YEARS', 540, 240, 44, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · 1816 YEAR WITHOUT A SUMMER: July blizzards in New England
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '1816 year without a summer',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.yearWithoutSummer1816(540, 740, 0.96, lt);
        K.pill('1816: YEAR WITHOUT A SUMMER', 540, 240, 44, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · RESOLUTION: Raw power to rewrite global climate overnight
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'volcano climate rewrite resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VCK.volcanicWinterHero(540, 740, 0.96, lt + 2.0, true);
        K.pill('REWRITING GLOBAL CLIMATE', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
