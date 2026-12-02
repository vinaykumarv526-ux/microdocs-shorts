// 2D FLAT ARCHITECTURAL MODEL: How do birds know where to migrate?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as ACK from './core/avianCompassKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: 5,000 miles across oceans to the exact same tree
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: '5000 mile flyway hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.flywayGlobeHero(540, 740, 0.96, lt, 'route');
        K.pill('5,000 MILES WITHOUT GPS', 540, 240, 50, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · GUIDANCE SYSTEMS: Surpasses military guidance
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'avian multi sensor hud',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.avianGuidanceHud(540, 740, 0.95, lt);
        K.pill('SUPERHUMAN GUIDANCE SUITE', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · CELESTIAL COMPASS: Sun by day, stars by night
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'solar and star constellation compass',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.celestialStarCompass(540, 740, 0.95, lt);
        K.pill('SUN & STAR CONSTELLATIONS', 540, 240, 46, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · OLFACTORY MAP: Smelling coastal & river odor gradients
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'olfactory coastline scent map',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.olfactoryCoastlineMap(540, 740, 0.95, lt);
        K.pill('ODOR GRADIENT MAPPING', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · QUANTUM EYES: Quantum compass inside their retinas
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'cryptochrome eye quantum compass',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.cryptochromeRetinaCompass(540, 740, 0.95, lt, 'eye');
        K.pill('QUANTUM COMPASS IN EYES', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · CRYPTOCHROMES: Seeing magnetic field lines as light
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'seeing magnetic field lines',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.cryptochromeRetinaCompass(540, 740, 0.95, lt, 'field');
        K.pill('SEEING MAGNETIC FIELDS', 540, 240, 48, C.ink, '#34D399', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · RESOLUTION: Quantum physics built into retinas
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'quantum retina globe finale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ACK.flywayGlobeHero(540, 740, 0.96, lt, 'quantum');
        K.pill('QUANTUM PHYSICS IN RETINAS', 540, 240, 46, C.ink, '#34D399', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
