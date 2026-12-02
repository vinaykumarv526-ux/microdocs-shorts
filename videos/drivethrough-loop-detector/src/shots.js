// 2D FLAT ARCHITECTURAL MODEL: How does a drive-through know when your car arrives?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as ILK from './core/inductiveLoopKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Bumper pulls up -> headset chime beeps
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'drive-through arrival hook',
      draw(lt) {
        fillAll(C.bg);
        ILK.driveThruArrivalHero(540, 740, 1.0, lt, false);
        K.pill('INSTANT HEADSET CHIME', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'ding');
  }
  // 2 · MYTH: Not a cashier or hidden camera
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'no camera or spotter',
      draw(lt) {
        fillAll(C.bg);
        ILK.noCameraMythDiagram(540, 740, 0.95, lt);
        K.pill('NO CAMERAS OR SPOTTERS', 540, 240, 50, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · CUTAWAY: Buried copper wire induction loop under asphalt
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'asphalt copper coil cutaway',
      draw(lt) {
        fillAll(C.bg);
        ILK.asphaltCutawayLoop(540, 740, 0.95, lt);
        K.pill('BURIED COPPER WIRE LOOP', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · EM FIELD: Current creates invisible magnetic field above driveway
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'electromagnetic field baseline',
      draw(lt) {
        fillAll(C.bg);
        ILK.steelInductanceShift(540, 740, 0.95, false, lt);
        K.pill('ELECTROMAGNETIC FIELD', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · DISRUPTION: Car steel disrupts magnetic inductance & frequency
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'steel inductance frequency shift',
      draw(lt) {
        fillAll(C.bg);
        ILK.steelInductanceShift(540, 740, 0.95, true, lt);
        K.pill('STEEL SHIFTS FREQUENCY', 540, 240, 50, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · TRIGGER: Registers frequency shift -> headset chime & timer
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'detector relay chime and timer',
      draw(lt) {
        fillAll(C.bg);
        ILK.detectorTimerTrigger(540, 740, 0.95, lt);
        K.pill('CHIME & ORDER TIMER', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · OUTRO: Keeps drive-through lines moving fast
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'fast lane resolution',
      draw(lt) {
        fillAll(C.bg);
        ILK.driveThruArrivalHero(540, 740, 1.0, lt, true);
        K.pill('FAST-LANE AUTOMATION', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
