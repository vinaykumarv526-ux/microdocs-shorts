// 2D FLAT ARCHITECTURAL MODEL: What Happens in the First 60 Seconds of a Rocket Launch? 🚀
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as RLK from './core/rocketLaunchKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Orbital Rocket Liftoff
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'orbital rocket liftoff hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.rocketLiftoffHero(540, 740, 1.0, lt);
        K.pill('FIRST 60 SECONDS OF LAUNCH', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · PROPELLANT FLOW RATE
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'turbopump liquid propellant',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.propellantAndDelugeDiagram(540, 740, 0.95, 'propellant', lt);
        K.pill('LIQUID PROPELLANT TURBOPUMPS', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · 400,000-GAL WATER DELUGE SYSTEM
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'water deluge trench suppression',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.propellantAndDelugeDiagram(540, 740, 0.95, 'deluge', lt);
        K.pill('400,000 GALLON ACOUSTIC DAMPENER', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slam');
  }
  // 4 · T+30s MACH 1 VAPOR CONE
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'mach 1 shock cone',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.machConeAndMaxQ(540, 740, 0.95, lt);
        K.pill('T+30s: BREAKING SOUND BARRIER', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · T+60s MAX Q AERODYNAMIC STRESS
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.1, note: 'max q dynamic pressure peak',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.machConeAndMaxQ(540, 740, 1.0, lt + 1.5);
        K.pill('T+60s: MAX Q AERODYNAMIC PEAK', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · THROTTLE DOWN TO PROTECT AIRFRAME
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '2000 mph throttle down',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.orbitalAscentResolution(540, 740, 0.95, lt);
        K.pill('2,000 MPH THROTTLE BUCKET', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · ORBITAL ASCENT RESOLUTION
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'reaching outer space resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        RLK.orbitalAscentResolution(540, 740, 1.0, lt + 2.0);
        K.pill('CLEARED MAX Q · ORBITAL ASCENT', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
