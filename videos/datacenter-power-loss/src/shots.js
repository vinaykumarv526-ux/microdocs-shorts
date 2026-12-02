// 2D FLAT ARCHITECTURAL MODEL: What happens when a data center loses power?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as DCK from './core/datacenterKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Hurricane knocks out utility grid to cloud data centers
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'hurricane grid outage hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.gridOutageFortress(540, 740, 0.96, lt, true);
        K.pill('WHEN DATA CENTERS LOSE POWER', 540, 240, 46, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 2 · FORTRESS: Hundreds of thousands of servers in digital fortresses
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'server rack aisle fortress',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.serverRackAisle(540, 740, 0.96, lt);
        K.pill('IMPENETRABLE DIGITAL FORTRESSES', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · UPS FAILOVER: Flywheel & battery UPS take over in 0ms
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'flywheel UPS zero-ms failover',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.flywheelUpsFailover(540, 740, 0.96, lt);
        K.pill('FLYWHEEL + UPS KICK IN AT 0ms', 540, 240, 46, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · ZERO WATT LOSS: Bridging the gap seamlessly to racks
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'zero watt loss to server racks',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.serverRackAisle(540, 740, 0.96, lt + 2.0);
        K.pill('NOT A SINGLE WATT LOST', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 5 · DIESEL GENERATORS: 2MW locomotive diesel engines roar in 15 seconds
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '2MW V16 diesel generator roar',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.dieselGeneratorRoar(540, 740, 0.96, lt);
        K.pill('2MW DIESEL GENERATORS IN 15s', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · FUEL BUNKERS: Underground fuel reserves power a small city for days
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'underground diesel fuel bunker',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.undergroundFuelBunker(540, 740, 0.96, lt);
        K.pill('UNDERGROUND FUEL FOR DAYS', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · RESOLUTION: Cloud stays online 24/7
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'cloud online 24/7 resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        DCK.gridOutageFortress(540, 740, 0.96, lt, false);
        K.pill('THE CLOUD NEVER LOSES POWER', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
