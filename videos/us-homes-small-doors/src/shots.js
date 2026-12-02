// 2D FLAT ARCHITECTURAL MODEL: Why do U.S. homes have those little doors near the floor?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as HDK from './core/historicDoorsKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Mysterious tiny door near the floor
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.10, note: 'baseboard hatch door hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.baseboardDoorElevation(540, 740, 0.96, lt);
        K.pill('TINY FLOOR-LEVEL DOORS', 540, 240, 50, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · DEBUNK: Not for pets or fairy visitors
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'pet and fairy myths debunked',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.mythBustingHatch(540, 740, 0.95, lt);
        K.pill('NOT FOR PETS OR FAIRIES', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · REVEAL: Early 20th century milk delivery doors
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'exterior milk door cutaway',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.milkDoorCrossSection(540, 740, 0.95, lt, 'blueprint');
        K.pill('1920s MILK DELIVERY DOORS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · DELIVERY: Milkman placing fresh bottles from outside
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'milkman placing glass bottles',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.milkDoorCrossSection(540, 740, 0.95, lt, 'delivery');
        K.pill('OUTSIDE-TO-INSIDE PASS-THROUGH', 540, 240, 44, C.ink, '#FFFFFF', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · THERMAL SEAL: Retrieved inside without winter snow
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'thermal airlock winter protection',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.thermalWallSeal(540, 740, 0.95, lt);
        K.pill('SEALED AGAINST WINTER SNOW', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · COAL & LAUNDRY: Floor-level chutes to basement furnace room
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'coal and laundry chutes cutaway',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.coalLaundryChutes(540, 740, 0.95, lt);
        K.pill('COAL & LAUNDRY CHUTES', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · RESOLUTION: Relics before modern grocery stores
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'era timeline before refrigerators',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        HDK.eraTimelineComparison(540, 740, 0.95, lt);
        K.pill('HISTORIC HOME TIME CAPSULES', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
