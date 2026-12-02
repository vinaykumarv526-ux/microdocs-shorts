// 2D FLAT ARCHITECTURAL MODEL: What happens during the first minutes of a total solar eclipse?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as ECK from './core/eclipseKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Sun-Moon-Earth alignment before totality
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.10, note: 'eclipse orbital geometry hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.eclipseGeometryHero(540, 740, 0.96, lt, false);
        K.pill('FINAL SECONDS BEFORE TOTALITY', 540, 240, 46, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · TWILIGHT: Daylight dims to silvery twilight
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'silvery twilight lux plunge',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.silveryTwilightSky(540, 740, 0.95, lt);
        K.pill('DAYLIGHT TURNS TO TWILIGHT', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · THERMAL DROP: 10-15°F drop + sudden chilly breezes
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'thermal drop and eclipse wind',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.thermalDropWind(540, 740, 0.95, lt);
        K.pill('TEMPERATURE DROPS 15 DEGREES', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · WILDLIFE: Crickets chirp, birds roost, flowers close
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'wildlife circadian shift',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.wildlifeCircadianShift(540, 740, 0.95, lt);
        K.pill('WILDLIFE RESPONDS INSTANTLY', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · BAILY'S BEADS: Sunlight beads through lunar valleys
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'bailys beads lunar valleys',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.bailysBeadsTopography(540, 740, 0.95, lt);
        K.pill("BAILY'S BEADS ON THE LIMB", 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 6 · TOTALITY: Ghostly white solar corona blooms
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'totality corona bloom',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.totalityCoronaBloom(540, 740, 0.96, lt);
        K.pill('TOTALITY: CORONA BLOOMS', 540, 240, 50, C.ink, '#FFFFFF', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · RESOLUTION: Unforgettable cosmic spectacle
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.10, note: 'eclipse alignment summary',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ECK.eclipseGeometryHero(540, 740, 0.96, lt, true);
        K.pill('A RARE COSMIC ALIGNMENT', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
