// 2D FLAT ARCHITECTURAL MODEL: What Happens When a Major Bridge Suddenly Closes? 🌉
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as BTK from './core/bridgeTrafficKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Peak Rush Hour Bridge Closure
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'bridge closure hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.suspensionBridgeClosureHero(540, 740, 1.0, lt);
        K.pill('5 PM BRIDGE SHUTDOWN', 540, 240, 52, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · HYDRAULIC HIGHWAY NETWORK
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'hydraulic highway pressure',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.hydraulicShockwaveJam(540, 740, 0.95, lt);
        K.pill('HYDRAULIC TRAFFIC PRESSURE', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · BACKWARD SHOCKWAVE DETONATION
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'backward traffic shockwave',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.hydraulicShockwaveJam(540, 740, 1.0, lt + 1.2);
        K.pill('100,000 CARS BACKWARD WAVE', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 4 · GPS ALGORITHM REROUTING SPILLOVER
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'gps rerouting side streets',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.gpsSpilloverGridlock(540, 740, 0.95, lt);
        K.pill('GPS SPILLOVER DETOUR', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · EMERGENCY GRIDLOCK TRAP
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'trapped ambulances gridlock',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.gpsSpilloverGridlock(540, 740, 1.0, lt + 2.0);
        K.pill('EMERGENCY GRIDLOCK TRAP', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · 20-MILE METRO PARALYSIS
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '20 mile metro paralysis',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.metroParalysisMap(540, 740, 0.95, lt);
        K.pill('20-MILE ECONOMIC PARALYSIS', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · STEEL & CONCRETE ARTERIES RESOLUTION
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'artery infrastructure resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        BTK.suspensionBridgeClosureHero(540, 740, 1.0, lt + 2.5);
        K.pill('CRITICAL URBAN ARTERIES', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
