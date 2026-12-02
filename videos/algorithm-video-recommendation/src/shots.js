// 2D FLAT ARCHITECTURAL MODEL: How does an app know which videos you might watch?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as ARK from './core/algoRecKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: App knows what you want before you search
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'mind read feed hook',
      draw(lt) {
        fillAll(C.bg);
        ARK.mindReadFeedHero(540, 740, 1.0, lt, false);
        K.pill('KNOWS BEFORE YOU SEARCH', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · TELEMETRY: Tracks behavior down to the millisecond
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'millisecond telemetry',
      draw(lt) {
        fillAll(C.bg);
        ARK.behaviorSignalMeters(540, 740, 0.95, lt, true);
        K.pill('TRACKED TO THE MILLISECOND', 540, 240, 46, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · SIGNALS: Watch time, scroll speed, rewatches, pauses
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'behavior signal meters',
      draw(lt) {
        fillAll(C.bg);
        ARK.behaviorSignalMeters(540, 740, 0.95, lt, false);
        K.pill('4 CORE ENGAGEMENT SIGNALS', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · CLUSTERING: Groups patterns with millions of similar users
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'high dimensional clustering',
      draw(lt) {
        fillAll(C.bg);
        ARK.userClusterVectors(540, 740, 0.95, lt);
        K.pill('HIGH-DIMENSIONAL CLUSTERS', 540, 240, 46, C.ink, '#A855F7', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · CANDIDATE GEN: Filters hundreds of thousands -> top 100
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'candidate generation funnel',
      draw(lt) {
        fillAll(C.bg);
        ARK.candidateFunnelDiagram(540, 740, 0.95, lt);
        K.pill('MILLIONS FILTERED TO TOP 100', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slide', { dur: 1.5 });
  }
  // 6 · DEEP RANKING: Neural net scores P(finish) and P(share)
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'deep ranking neural network',
      draw(lt) {
        fillAll(C.bg);
        ARK.rankingNeuralNet(540, 740, 0.95, lt);
        K.pill('DEEP RANKING NEURAL NET', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · OUTRO: Predicts habits with mathematical precision
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'mathematical habit prediction',
      draw(lt) {
        fillAll(C.bg);
        ARK.mindReadFeedHero(540, 740, 1.0, lt, true);
        K.pill('MATHEMATICAL PREDICTION', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
