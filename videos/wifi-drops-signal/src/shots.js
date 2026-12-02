// 2D FLAT ARCHITECTURAL MODEL: What is actually happening when Wi-Fi drops?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as WSK from './core/wifiSignalKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Video call freezes and Wi-Fi drops
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'wifi drop freeze hook',
      draw(lt) {
        fillAll(C.bg);
        WSK.wifiDropFreezeHero(540, 740, 1.0, lt);
        K.pill('WHY DOES WI-FI DROP?', 540, 240, 50, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · SPECTRUM: 2.4 GHz and 5 GHz radio waves
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'dual band radio frequencies',
      draw(lt) {
        fillAll(C.bg);
        WSK.dualBandSpectrum(540, 740, 0.95, lt, false);
        K.pill('2.4 GHz & 5 GHz RADIO WAVES', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · PACKETS: Millions of packet bursts back and forth
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'packet bursts stream',
      draw(lt) {
        fillAll(C.bg);
        WSK.dualBandSpectrum(540, 740, 0.95, lt, true);
        K.pill('MILLIONS OF DATA PACKETS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · INTERFERENCE: Concrete walls, metal ducts, microwave collisions
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'rf obstacle attenuation',
      draw(lt) {
        fillAll(C.bg);
        WSK.rfObstacleAttenuation(540, 740, 0.95, lt);
        K.pill('BARRIERS CAUSE COLLISIONS', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · SNR DROP: Signal-to-noise ratio drops below threshold
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'snr threshold drop',
      draw(lt) {
        fillAll(C.bg);
        WSK.snrThresholdMeter(540, 740, 0.95, lt, false);
        K.pill('SIGNAL-TO-NOISE RATIO DROPS', 540, 240, 44, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · HANDSHAKE RESET: Link drops and re-negotiates channel
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'handshake reset loop',
      draw(lt) {
        fillAll(C.bg);
        WSK.snrThresholdMeter(540, 740, 0.95, lt, true);
        K.pill('FORCED LINK RESET', 540, 240, 50, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · FIX: High central shelf eliminates 60% dead zones
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'central high router fix',
      draw(lt) {
        fillAll(C.bg);
        WSK.centralRouterCoverage(540, 740, 1.0, lt);
        K.pill('HIGH & CENTRAL = -60% DROPS', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
