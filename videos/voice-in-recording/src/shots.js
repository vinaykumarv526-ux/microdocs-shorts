// 2D FLAT ARCHITECTURAL MODEL: Why Your Voice Sounds WEIRD in Recordings 🎙️
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as VK from './core/voiceKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Studio microphone playback & the cringe factor
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'studio recording microphone hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.recordingStudioHero(540, 740, 1.0, lt);
        K.pill('THE RECORDING CRINGE', 540, 240, 52, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 2 · DUAL PATHWAY DISCOVERY: Air vs Bone conduction pathways
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'dual acoustic pathways blueprint',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.dualConductionAnatomy(540, 740, 0.95, 'both', lt);
        K.pill('TWO SEPARATE SOUND PATHWAYS', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 3 · AIR CONDUCTION: Sound waves through outer ear canal
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'airborne sound transmission',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.dualConductionAnatomy(540, 740, 0.95, 'air', lt);
        K.pill('AIRBORNE TRANSMISSION (EXTERNAL)', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.35, 'slam');
  }

  // 4 · BONE CONDUCTION: Vocal cords vibrating jaw and cranium
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.1, note: 'cranial bone conduction',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.dualConductionAnatomy(540, 740, 0.95, 'bone', lt);
        K.pill('MECHANICAL BONE CONDUCTION', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 5 · BASS BOOST PHYSICS: Dense bone acts as an acoustic low-pass filter
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'frequency analyzer bass boost',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.voiceSpectrumComparison(540, 740, 0.95, lt);
        K.pill('+6dB CRANIAL BASS BOOST', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }

  // 6 · MICROPHONE REALITY: Mic captures air waves only
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'microphone pure airborne capture',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.recordingStudioHero(540, 740, 1.0, lt + 2.0);
        K.pill('THE OUTSIDE WORLD HEARS AIRBORNE ONLY', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  // 7 · RESOLUTION: To everyone else, your voice sounds completely normal
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'psychological reassurance resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        VK.voiceResolutionDiagram(540, 740, 1.0, lt);
        K.pill('YOU SOUND 100% NORMAL TO EVERYONE ELSE', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
