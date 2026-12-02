// 2D FLAT ARCHITECTURAL MODEL: Why is space silent?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as SAK from './core/spaceAcousticsKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Sci-fi explosions vs real space zero sound
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'earth vs space explosions hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.earthVsSpaceCompare(540, 740, 0.96, lt);
        K.pill('WHY SPACE IS COMPLETELY SILENT', 540, 240, 44, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · PHYSICAL MEDIUM: Sound requires physical matter to vibrate
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'acoustic medium wave flatline',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.acousticMediumFlatline(540, 740, 0.96, lt);
        K.pill('SOUND NEEDS A PHYSICAL MEDIUM', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · EARTH AIR COLLISION: Vibrating speaker bumps neighboring air molecules
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'air molecule collision chain',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.moleculeCollisionChain(540, 740, 0.96, lt);
        K.pill('ON EARTH: MOLECULE COLLISION CHAIN', 540, 240, 42, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · VACUUM DENSITY: Only a handful of hydrogen atoms per cubic meter
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'space vacuum density meter',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.vacuumDensityMeter(540, 740, 0.96, lt, false);
        K.pill('DEEP SPACE IS A NEAR-VACUUM', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · NO PROPAGATION: No molecules to bump means zero wave propagation
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'no collisions zero wave propagation',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.vacuumDensityMeter(540, 740, 0.96, lt + 1.0, true);
        K.pill('SOUND CANNOT PROPAGATE', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · SUPERNOVA WINDOW: Giant supernova explodes in dead silence
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'supernova silent viewport',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.supernovaSilentWindow(540, 740, 0.96, lt);
        K.pill('SUPERNOVA = ZERO SOUND', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · RESOLUTION: No one can hear you scream
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'zero db vacuum resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        SAK.acousticMediumFlatline(540, 740, 0.96, lt + 1.5);
        K.pill('ABSOLUTE SILENCE: 0.0 dB', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
