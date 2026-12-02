// 2D FLAT ARCHITECTURAL MODEL: Can a website hear you through your microphone?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as MPK from './core/micPrivacyKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Talk about hiking boots -> ads appear everywhere
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'ad echo myth hook',
      draw(lt) {
        fillAll(C.bg);
        MPK.adEchoMythHero(540, 740, 1.0, lt, false);
        K.pill('IS YOUR PHONE LISTENING?', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · SUSPICION: Feels like eavesdropping
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'eavesdropping suspicion',
      draw(lt) {
        fillAll(C.bg);
        MPK.adEchoMythHero(540, 740, 0.95, lt, true);
        K.pill('FEELS LIKE EAVESDROPPING', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · AUDIT: Packet inspection shows apps rarely stream voice
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'network packet audit',
      draw(lt) {
        fillAll(C.bg);
        MPK.packetAuditInspect(540, 740, 0.95, lt);
        K.pill('PACKET AUDIT: NO VOICE STREAM', 540, 240, 44, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · OS GATE: Strict permissions & orange privacy dot
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'os mic permission dot',
      draw(lt) {
        fillAll(C.bg);
        MPK.osMicPermissionGate(540, 740, 0.95, lt);
        K.pill('ORANGE PRIVACY DOT ENFORCED', 540, 240, 44, C.ink, '#F97316', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · REALITY: Ad networks don't need your microphone
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'ad networks dont need mic',
      draw(lt) {
        fillAll(C.bg);
        MPK.adGraphNoMic(540, 740, 0.95, lt);
        K.pill("THEY DON'T NEED YOUR MIC", 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · TRIANGULATION: GPS, browsing history, friend purchases
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'ad graph triangulation',
      draw(lt) {
        fillAll(C.bg);
        MPK.adGraphTriangulation(540, 740, 0.95, lt, false);
        K.pill('GPS + CLICKS + FRIEND DATA', 540, 240, 46, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · OUTRO: Predictive algorithms beat a wiretap
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'predictive algorithms resolution',
      draw(lt) {
        fillAll(C.bg);
        MPK.adGraphTriangulation(540, 740, 1.0, lt, true);
        K.pill('PREDICTION > WIRETAP', 540, 240, 52, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
