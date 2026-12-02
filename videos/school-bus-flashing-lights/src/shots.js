// 2D FLAT ARCHITECTURAL MODEL: Why do American school buses stop with flashing red lights?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as SBK from './core/schoolBusKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: All cars on both sides must stop
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.10, note: 'two way traffic halt hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.twoWayTrafficHalt(540, 740, 0.96, lt, false);
        K.pill('WHY ALL TRAFFIC MUST STOP', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · ENFORCEMENT: Passing brings felony-level fines
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'passing violation penalty',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.twoWayTrafficHalt(540, 740, 0.95, lt, true);
        K.pill('FELONY-LEVEL PASSING FINES', 540, 240, 46, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · ARCHITECTURE: 1950s dual amber and red 8-way lighting
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'eight way overhead strobe array',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.eightWayLightArray(540, 740, 0.95, lt);
        K.pill('1950s DUAL LIGHTING SYSTEM', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · PHASE 1: Amber lights warn bus is slowing
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'amber deceleration warning phase',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.busStopSequence(540, 740, 0.95, lt, false);
        K.pill('AMBER LIGHTS: SLOWING DOWN', 540, 240, 46, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · PHASE 2: Red lights flash + mechanical stop-sign arm deploys
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'red lights and stop arm deploy',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.busStopSequence(540, 740, 0.95, lt, true);
        K.pill('RED LIGHTS + STOP SIGN ARM', 540, 240, 46, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · SAFETY ZONE: Enforced pedestrian zone for blind traffic crossing
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'ten foot danger zone perimeter',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.dangerZonePerimeter(540, 740, 0.95, lt);
        K.pill('PROTECTED CROSSING ZONE', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · RESOLUTION: Safest form of passenger transport
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'school bus safety comparison',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SBK.safetyComparisonChart(540, 740, 0.95, lt);
        K.pill('SAFEST ROAD TRANSPORT', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
