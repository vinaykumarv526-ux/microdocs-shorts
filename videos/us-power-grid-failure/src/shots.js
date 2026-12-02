// 2D FLAT ARCHITECTURAL MODEL: What If the Entire U.S. Power Grid Failed? ⚡🇺🇸
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as PGK from './core/powerGridKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Continental US Blackout Collapse
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'nationwide grid collapse hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.gridBlackoutHero(540, 740, 1.0, lt);
        K.pill('NATIONWIDE GRID FAILURE', 540, 240, 52, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · PITCH BLACK CASCADE
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: '330 million plunge into dark',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.gridBlackoutHero(540, 740, 0.95, lt + 2.0);
        K.pill('330M AMERICANS IN DARKNESS', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slam');
  }
  // 3 · COLD CHAIN FOOD SPOILAGE
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'cold chain refrigeration failure',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.coldChainAndWaterFailure(540, 740, 0.95, lt);
        K.pill('REFRIGERATION COLLAPSE', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · 24H MUNICIPAL WATER LOSS
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: '24 hour water pressure drop',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.coldChainAndWaterFailure(540, 740, 0.95, lt + 1.5);
        K.pill('HOUR 24: TAPS RUN DRY', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · HOSPITAL DIESEL & CELL TOWERS
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'hospital diesel and telecom loss',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.hospitalAndTelecomDrain(540, 740, 0.95, lt);
        K.pill('BACKUP GENERATORS EXHAUSTED', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · HIGH VOLTAGE TRANSFORMER BOTTLENECK
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '300 ton custom transformers',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.highVoltageTransformerBlueprint(540, 740, 0.95, lt);
        K.pill('TRANSFORMER SUPPLY BOTTLENECK', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · 60 HZ GRID HEARTBEAT RESOLUTION
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: '60hz synchronized heartbeat',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PGK.gridHeartbeatOscilloscope(540, 740, 0.95, lt);
        K.pill('THE 60 Hz ELECTRIC HEARTBEAT', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
