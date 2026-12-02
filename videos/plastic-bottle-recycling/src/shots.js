// 2D FLAT ARCHITECTURAL MODEL: What REALLY Happens to Your Recycled Plastic Bottle? ♻️
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as RCK from './core/recyclingKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Blue Recycling Bin Intake
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'recycling intake hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.recyclingIntakeHero(540, 740, 1.0, lt);
        K.pill('THE RECYCLING JOURNEY', 540, 240, 52, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · MRF ROBOTIC CONVEYOR
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'mrf conveyor sorting',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.opticalNirSorter(540, 740, 0.95, lt);
        K.pill('MATERIALS RECOVERY FACILITY', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · OPTICAL INFRARED SPECTROMETER
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'nir infrared spectrometer',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.opticalNirSorter(540, 740, 1.0, lt + 1.0);
        K.pill('NEAR-INFRARED LASER SCAN', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · HIGH-PRESSURE AIR JET & BALER
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'air jet diverter bale cube',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.flakeWashAndPelletizer(540, 740, 0.95, 'wash', lt);
        K.pill('AIR JETS & HYDRAULIC BALES', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · SHREDDED FLAKES & HOT CAUSTIC WASH
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.1, note: 'shred wash and melt pellets',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.flakeWashAndPelletizer(540, 740, 1.0, 'wash', lt + 1.5);
        K.pill('CAUSTIC WASH & EXTRUSION', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · SPUN INTO POLYESTER YARN & NEW BOTTLES
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'polyester yarn and molding',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.flakeWashAndPelletizer(540, 740, 0.95, 'energy', lt);
        K.pill('FLEECE YARN & MOLDED PET', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · ENERGY SAVINGS RESOLUTION
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: '3 hours laptop power saved',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RCK.flakeWashAndPelletizer(540, 740, 1.0, 'energy', lt + 2.0);
        K.pill('1 BOTTLE = 3H LAPTOP ENERGY', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
