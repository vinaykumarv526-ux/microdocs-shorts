// 2D FLAT ARCHITECTURAL MODEL: What would happen if you stood on Venus?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as VHK from './core/venusHellKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Step out of spaceship onto Venus surface
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'venus airlock hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.venusAirlockCountdown(540, 740, 0.96, lt, false);
        K.pill('SURVIVAL TIME ON VENUS', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · ANSWER: Less than one single second
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'less than one second lethal timer',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.venusAirlockCountdown(540, 740, 0.96, lt, true);
        K.pill('LESS THAN 1 SINGLE SECOND', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · GREENHOUSE TRAP: Runaway 96% CO2 atmosphere
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '96 percent CO2 greenhouse trap',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.greenhouseCo2Trap(540, 740, 0.96, lt);
        K.pill('96% CO₂ RUNAWAY GREENHOUSE', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · 900F / 465C: Hot enough to melt solid lead
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: '900F lead melting temperature',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.leadMeltingThermometer(540, 740, 0.96, lt);
        K.pill('900°F (465°C) MELTS LEAD', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · 92 BAR PRESSURE: 90x Earth = 3,000 ft underwater
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '92 bar atmospheric pressure',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.ninetyBarCrushChamber(540, 740, 0.96, lt, false);
        K.pill('90x EARTH PRESSURE (92 BAR)', 540, 240, 46, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · CRUSHED FLAT: Crushed like an aluminum soda can
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'soda can crush comparison',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.ninetyBarCrushChamber(540, 740, 0.96, lt, true);
        K.pill('CRUSHED LIKE A SODA CAN', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · ACID RAIN: Sulfuric acid clouds evaporating before ground
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.08, note: 'sulfuric acid rain virga',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.sulfuricAcidVirga(540, 740, 0.96, lt);
        K.pill('CORROSIVE SULFURIC ACID RAIN', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 8 · RESOLUTION: Literal hell in our solar system
  {
    const st = cut(7);
    add({ id: 'S08', at: st, cam: [540, 760], zoom: 0.1, note: 'venus literal hell resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VHK.leadMeltingThermometer(540, 740, 0.96, lt + 1.0);
        K.pill('SOLAR SYSTEM HELLSCAPE', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
