// 2D FLAT ARCHITECTURAL MODEL: When Does Your Body ACTUALLY Burn Stored Fat? 🔥
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as FBK from './core/fatBurnKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: 24h metabolic clock & fat lock
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'metabolic fasting clock hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.metabolicClockHero(540, 740, 1.0, lt);
        K.pill('THE FAT BURNING TIMELINE', 540, 240, 52, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · HOURS 0-4: Digested Bloodstream Glucose
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'bloodstream glucose phase',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.digestiveGlucoseStream(540, 740, 0.95, lt);
        K.pill('HOURS 0-4: GLUCOSE FUEL', 540, 240, 50, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · HOURS 4-12: Insulin drops & liver glycogen drains
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'liver glycogen release',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.liverGlycogenTank(540, 740, 0.95, 0.48, lt);
        K.pill('HOURS 4-12: LIVER GLYCOGEN', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · HOURS 12-14: Glycogen Tank Exhausted
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'glycogen tank empty threshold',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.liverGlycogenTank(540, 740, 0.95, 0.04, lt);
        K.pill('HOUR 12-14: RESERVES DEPLETED', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · METABOLIC SWITCH: Adipose broken into fatty acids
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'metabolic lipolysis switch',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.metabolicSwitchFlip(540, 740, 0.95, lt);
        K.pill('THE METABOLIC SWITCH FLIPS', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · HOUR 16+: Ketones fuel the brain
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'ketone brain fuel pipeline',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.ketoneBrainFuelDiagram(540, 740, 0.95, lt);
        K.pill('HOUR 16+: KETONE BRAIN FUEL', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · RESOLUTION: Ancestral fat-burning engine
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'fat burning resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        FBK.metabolicClockHero(540, 740, 1.0, lt + 2.0);
        K.pill('ANCIENT FAT-BURNING ENGINE', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
