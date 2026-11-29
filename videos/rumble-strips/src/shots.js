// AUTO-GENERATED 2D FLAT ARCHITECTURAL MODEL: Why Highways Have Those Loud Rumble Strips 🛣️🔊 #Shorts
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Technical Aperture & Hero Entity
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 780], zoom: 0.12, note: 'hook opening aperture',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        // Outer technical inspection aperture
        rr(100, 360, 880, 760, 32);
        ctx.fillStyle = '#0F172A'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        // Pulsing circular core
        const pulse = Math.sin(lt * 6) * 0.15 + 0.85;
        circle(540, 740, 180 * pulse, '#1E293B');
        ctx.lineWidth = 8; ctx.strokeStyle = '#F59E0B'; ctx.stroke();
        circle(540, 740, 70, '#38BDF8');
        // Inspection reticle ticks
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'; ctx.lineWidth = 4;
        for (let a = 0; a < 8; a++) {
          const an = (a / 8) * Math.PI * 2 + lt * 0.5;
          line([[540 + Math.cos(an) * 190, 740 + Math.sin(an) * 190], [540 + Math.cos(an) * 220, 740 + Math.sin(an) * 220]], '#38BDF8', 4);
        }
        K.pill('HIGHWAY RUMBLE STRIPS', 540, 240, 52, C.ink, '#FFD43B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · THE FLAWED MYTH: Flat Intuitive Assumption
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 780], note: 'flawed myth assumption',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28);
        ctx.fillStyle = '#1E293B'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#94A3B8'; ctx.stroke();
        // Wireframe assumption grid
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)'; ctx.lineWidth = 2;
        for (let gx = 160; gx <= 920; gx += 60) line([[gx, 420], [gx, 1060]], 'rgba(148, 163, 184, 0.2)', 2);
        for (let gy = 420; gy <= 1060; gy += 60) line([[160, gy], [920, gy]], 'rgba(148, 163, 184, 0.2)', 2);
        circle(540, 740, 110, '#334155');
        ctx.font = '900 84px Inter'; ctx.fillStyle = '#CBD5E1'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('?', 540, 740);
        K.pill('THE COMMON ASSUMPTION', 540, 250, 48, C.ink, '#FFFFFF', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · THE FAILURE POINT: Catastrophic Breakdown & Red X
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 780], note: 'failure point breakdown',
      draw(lt) {
        ctx.fillStyle = '#1A1829'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28);
        ctx.fillStyle = '#0F172A'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#EF4444'; ctx.stroke();
        // Jagged failure fracture lines
        ctx.beginPath();
        ctx.moveTo(320, 520); ctx.lineTo(480, 680); ctx.lineTo(440, 800); ctx.lineTo(620, 940);
        ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 10; ctx.stroke();
        K.warning(540, 240, 1.1);
        K.redX(540, 740, 1.25, 0.95);
        K.pill('SYSTEM COLLAPSE POINT', 540, 1020, 42, '#EF4444', '#FFFFFF');
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 4 · THE ARCHITECTURAL SECRET: Blueprint Layer Cutaway
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 780], note: 'architectural secret cutaway',
      draw(lt) {
        ctx.fillStyle = '#0F172A'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28);
        ctx.fillStyle = '#0B132B'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        // Nested mechanical layers
        rr(180, 460, 720, 560, 20); ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        rr(260, 540, 560, 400, 14); ctx.fillStyle = '#334155'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#F59E0B'; ctx.stroke();
        K.tag('PRIMARY LAYER', 320, 510, 220, 470, 28);
        K.tag('INTERNAL MECHANISM', 760, 510, 840, 470, 28);
        K.pill('THE INTERNAL MECHANISM', 540, 250, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · DYNAMICS / FLOW: High Velocity Motion Vectors
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 780], note: 'dynamics flow paths',
      draw(lt) {
        ctx.fillStyle = '#0B132B'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28); ctx.fillStyle = '#0F172A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#38BDF8'; ctx.stroke();
        // Flow stream lines
        for (let l = 0; l < 5; l++) {
          const ly = 520 + l * 100;
          ctx.beginPath();
          for (let lx = 140; lx <= 940; lx += 10) {
            const wave = Math.sin((lx * 0.02) - (lt * 8) + l) * 25;
            if (lx === 140) ctx.moveTo(lx, ly + wave);
            else ctx.lineTo(lx, ly + wave);
          }
          ctx.strokeStyle = l % 2 === 0 ? '#38BDF8' : '#F59E0B'; ctx.lineWidth = 6; ctx.stroke();
        }
        K.pill('DYNAMICS & FORCE DISTRIBUTION', 540, 250, 44, C.ink, '#FBBF24', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'slide', { dur: 2.0 });
  }
  // 6 · SELF-BALANCING LOOP: Equilibrium Feedback Correction
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 780], note: 'self balancing loop',
      draw(lt) {
        ctx.fillStyle = '#0F172A'; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 380, 880, 720, 28); ctx.fillStyle = '#1E293B'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#10B981'; ctx.stroke();
        // Dial equilibrium meter
        circle(540, 740, 200, '#0F172A');
        ctx.lineWidth = 10; ctx.strokeStyle = '#10B981'; ctx.stroke();
        // Oscillating needle self-centering
        const needleAngle = Math.sin(lt * 8) * Math.exp(-lt * 0.8) * 0.6;
        ctx.save(); ctx.translate(540, 740); ctx.rotate(needleAngle);
        line([[0, 20], [0, -150]], '#10B981', 8);
        ctx.restore();
        circle(540, 740, 22, '#FFFFFF');
        K.pill('AUTOMATIC SELF-STABILIZATION', 540, 250, 46, '#10B981', '#FFFFFF', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 7 · LOOP OUTRO: Core Architectural Resolution
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 780], zoom: 0.12, note: 'loop outro resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        rr(100, 360, 880, 760, 32);
        ctx.fillStyle = '#0F172A'; ctx.fill();
        ctx.lineWidth = 6; ctx.strokeStyle = '#10B981'; ctx.stroke();
        circle(540, 740, 190, '#10B981');
        circle(540, 740, 160, '#0F172A');
        ctx.beginPath();
        ctx.moveTo(490, 740); ctx.lineTo(525, 775); ctx.lineTo(595, 705);
        ctx.strokeStyle = '#10B981'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
        K.pill('THE ARCHITECTURAL PRINCIPLE', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  return { shots: S, cues: CUES };
}
