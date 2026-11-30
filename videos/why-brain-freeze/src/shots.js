// 2D FLAT ARCHITECTURAL MODEL: What REALLY Causes a Brain Freeze? 🍦🧠
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as FK from './core/freezeKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Ice cream contact & stabbing forehead headache
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'ice cream palate headache hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.brainFreezeHero(540, 740, 1.0, lt);
        K.pill('STABBING ICE CREAM HEADACHE', 540, 240, 52, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 2 · MEDICAL DIAGNOSIS: Sphenopalatine Ganglioneuralgia
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'medical diagnosis blueprint',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.palateAnatomyBlueprint(540, 740, 0.95, lt);
        K.pill('SPHENOPALATINE GANGLIONEURALGIA', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 3 · PALATE THERMAL SHOCK: Cold slush chilling palate arteries
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'palate thermal shock anatomy',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.brainFreezeHero(540, 740, 0.95, lt + 1.2);
        K.pill('SUBZERO PALATE THERMAL SHOCK', 540, 240, 48, C.ink, '#0284C7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam');
  }

  // 4 · ARTERY CONSTRICTION & DILATION SURGE
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'artery vasoconstriction vs vasodilation',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.vasoconstrictionDilationDiagram(540, 740, 0.95, lt);
        K.pill('VIOLENT ARTERIAL EXPANSION', 540, 240, 52, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 5 · TRIGEMINAL NERVE OVERLOAD: Cranial Nerve V
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'trigeminal nerve pain pathway',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.trigeminalReferredPainMap(540, 740, 0.95, lt);
        K.pill('TRIGEMINAL NERVE SENSORY OVERLOAD', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 6 · REFERRED PAIN CONFUSION: Brain feeling pain in forehead
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'referred pain cortical illusion',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.trigeminalReferredPainMap(540, 740, 1.0, lt + 1.5);
        K.pill('REFERRED PAIN: CORTICAL CONFUSION', 540, 240, 46, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  // 7 · THE EMERGENCY CURE: Tongue pressed to palate
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'instant tongue warmth cure resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FK.brainFreezeCureDiagram(540, 740, 1.0, lt);
        K.pill('PRESS WARM TONGUE TO ROOF OF MOUTH', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
