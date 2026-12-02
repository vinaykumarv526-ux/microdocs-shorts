// 2D FLAT ARCHITECTURAL MODEL: What causes the Northern Lights?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as AK from './core/auroraKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Arctic green & purple ribbons of light
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'arctic aurora ribbons hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.arcticAuroraHero(540, 740, 0.96, lt, 'curtain');
        K.pill('THE NORTHERN LIGHTS', 540, 240, 50, C.ink, '#34D399', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · COSMIC BATTLE: Sun vs Earth's magnetic shield
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'sun vs earth magnetosphere',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.solarMagnetosphereBattle(540, 740, 0.95, lt);
        K.pill('COSMIC MAGNETIC BATTLE', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · SOLAR WIND: Charged solar plasma stream
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'solar wind charged plasma',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.solarWindStream(540, 740, 0.95, lt);
        K.pill('CHARGED SOLAR WIND', 540, 240, 50, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · POLAR CUSP FUNNEL: Particles channeled to poles
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'polar cusp magnetic funnel',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.polarCuspFunnel(540, 740, 0.95, lt);
        K.pill('FUNNELED TO THE POLES', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'pop');
  }
  // 5 · 70 MILES UP: Particles slam into O2 and N2
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: '70 miles atmospheric collision',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.atmosphericEmissionDiagram(540, 740, 0.95, lt, 'collision');
        K.pill('70 MILES ABOVE EARTH', 540, 240, 48, C.ink, '#34D399', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · PHOTON EMISSION: Oxygen green vs Nitrogen violet
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'oxygen green nitrogen violet photons',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.atmosphericEmissionDiagram(540, 740, 0.95, lt, 'photons');
        K.pill('OXYGEN GREEN & NITROGEN VIOLET', 540, 240, 42, C.ink, '#C084FC', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · SHIELD PROOF: Magnetosphere protects life on Earth
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'magnetic shield protection finale',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        AK.arcticAuroraHero(540, 740, 0.96, lt, 'shield');
        K.pill('EARTH’S MAGNETIC FORCE FIELD', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
