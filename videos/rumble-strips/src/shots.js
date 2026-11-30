// 2D FLAT ARCHITECTURAL MODEL: Why Highways Have Those Loud Rumble Strips 🛣️🔊
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as RK from './core/rumbleKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Highway shoulder drift & violent acoustic vibration
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'highway rumble strip drift hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.highwayRumbleHero(540, 740, 1.0, lt);
        K.pill('THE HIGHWAY BUZZING SHOCK', 540, 240, 52, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 2 · THE ENGINEERING INVENTION: Civil engineering rumble strip specs
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'civil engineering milled groove specs',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.rumbleStripBlueprint(540, 740, 0.95, lt);
        K.pill('MILLED PAVEMENT GEOMETRY', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 3 · DRIVER FATIGUE & UNINTENTIONAL DRIFT
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'driver drowsiness and road drift',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.highwayRumbleHero(540, 740, 0.95, lt + 1.5);
        K.pill('DRIVER FATIGUE & DRIFT VECTOR', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam');
  }

  // 4 · TIRE DYNAMICS & ACOUSTIC RESONANCE: Wheel dropping into milled groove
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: 'tire drop acoustic resonance physics',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.tireAcousticResonance(540, 740, 1.0, lt);
        K.pill('80 - 120 Hz ACOUSTIC BLAST', 540, 240, 52, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 5 · SENSORY ALERT REFLEX: Tactile steering wheel jolt shocks driver awake
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'tactile nervous system reflex',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.tireAcousticResonance(540, 740, 0.95, lt + 1.2);
        K.pill('INSTANT NEUROLOGICAL AWAKENING', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 6 · CRASH REDUCTION DATA: FHWA 35% fatal crash drop
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'fhwa crash reduction statistics',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.rumbleSafetyStatsDiagram(540, 740, 0.95, lt);
        K.pill('-35% TO -50% FATAL OFF-ROAD CRASHES', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  // 7 · RESOLUTION: Silent life-saving highway engineering
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'life saving engineering resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RK.highwayRumbleHero(540, 740, 1.05, lt + 3.0);
        K.pill('SAVING THOUSANDS OF LIVES ANNUALLY', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
