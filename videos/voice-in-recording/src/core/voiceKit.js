// Voice In Recording Explainer Kit: Clean 2D flat architectural vector components for acoustic bone conduction & audio psychology.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Studio recording microphone with audio waveform & cringe reaction hero */
export function recordingStudioHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Studio acoustic panel backdrop
  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Acoustic foam wedges pattern
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
  ctx.lineWidth = 2;
  for (let fx = -380; fx <= 380; fx += 80) {
    line([[fx, -280], [fx, 280]], 'rgba(56, 189, 248, 0.15)', 2);
  }

  // Large Diaphragm Studio Condenser Microphone
  // Stand
  rr(-20, 80, 40, 180, 8);
  ctx.fillStyle = '#334155';
  ctx.fill();

  // Shockmount ring
  circle(0, 0, 110, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Mic body
  rr(-45, -90, 90, 170, 24);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Metallic grille mesh
  rr(-38, -80, 76, 75, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 2;
  for (let my = -70; my <= -15; my += 12) {
    line([[-32, my], [32, my]], '#94A3B8', 2);
  }

  // Circular Pop Filter in front
  circle(-140, -40, 65, 'rgba(15, 23, 42, 0.7)');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Live Sound Waves emitting from left
  const wavePulse = (lt * 3) % 2;
  for (let w = 1; w <= 3; w++) {
    const r = 140 + w * 45 + wavePulse * 15;
    const op = Math.max(0, 1 - (r - 140) / 160);
    ctx.beginPath();
    ctx.arc(-140, -40, r, -0.6, 0.6);
    ctx.strokeStyle = `rgba(245, 158, 11, ${op * 0.8})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  // Animated Audio Waveform Meter at bottom
  rr(-320, 190, 640, 80, 16);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  for (let b = 0; b < 28; b++) {
    const bx = -290 + b * 21;
    const bh = Math.sin(lt * 10 + b * 0.4) * 22 + 28;
    rr(bx, 230 - bh / 2, 12, bh, 4);
    ctx.fillStyle = b > 20 ? '#EF4444' : b > 14 ? '#F59E0B' : '#10B981';
    ctx.fill();
  }

  // Cringe psychological pill callout
  K.tag('AIRBORNE CAPTURE ONLY', 240, -180, 45, -50, 34, 1);
  K.tag('AUDIO FREQUENCY ANALYSIS', -200, 150, -160, 190, 30, 1);

  ctx.restore();
}

/** Human Skull & Vocal Tract Dual-Path Conduction Blueprint */
export function dualConductionAnatomy(x, y, s = 1, highlightPath = 'both', lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Technical blueprint container
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Skull & Head Profile Silhouette
  ctx.beginPath();
  // Forehead & Cranium dome
  ctx.arc(-20, -60, 190, -2.8, -0.2, false);
  // Nose
  ctx.lineTo(190, 20);
  ctx.lineTo(150, 50);
  // Lips & Mouth
  ctx.lineTo(165, 80);
  ctx.lineTo(140, 110);
  // Chin
  ctx.lineTo(155, 150);
  // Jawbone (Mandible) contour back to ear
  ctx.lineTo(10, 180);
  ctx.lineTo(-40, 80);
  // Neck
  ctx.lineTo(-60, 240);
  ctx.lineTo(-180, 240);
  // Back of head
  ctx.lineTo(-210, 20);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Vocal Cords (Larynx) in throat
  const vocalY = 170;
  circle(30, vocalY, 24, '#EF4444');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FCA5A5';
  ctx.stroke();
  K.tag('VOCAL CORDS (LARYNX)', -180, 190, 10, vocalY, 32, 1);

  // Inner Ear (Cochlea & Eardrum)
  const earX = -30, earY = 20;
  circle(earX, earY, 26, '#38BDF8');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#BAE6FD';
  ctx.stroke();
  K.tag('COCHLEA (HEARING SENSOR)', -220, -50, earX, earY, 32, 1);

  // PATH 1: AIR CONDUCTION (Mouth -> Room Air -> Outer Ear)
  if (highlightPath === 'air' || highlightPath === 'both') {
    ctx.save();
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 6;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.moveTo(145, 95);
    ctx.quadraticCurveTo(280, 80, 290, -40);
    ctx.quadraticCurveTo(260, -120, 140, -80);
    ctx.quadraticCurveTo(20, -60, earX + 15, earY - 10);
    ctx.stroke();
    ctx.restore();

    K.pill('PATH 1: AIR CONDUCTION (THINNER WAVES)', 140, -240, 36, '#F59E0B', '#020617', 1);
  }

  // PATH 2: BONE CONDUCTION (Throat -> Mandible / Skull -> Cochlea)
  if (highlightPath === 'bone' || highlightPath === 'both') {
    ctx.save();
    // Glowing resonant vibration through skull bone
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 10;
    ctx.shadowColor = '#34D399';
    ctx.shadowBlur = 20;
    ctx.beginPath();
    // Direct bone line up mandible
    ctx.moveTo(30, vocalY);
    ctx.lineTo(50, 140);
    ctx.lineTo(20, 90);
    ctx.lineTo(earX, earY);
    ctx.stroke();
    ctx.restore();

    // Skull resonance waves
    for (let r = 0; r < 3; r++) {
      const boneWave = Math.sin(lt * 8 + r * 1.5) * 8;
      circle(-20, -60, 120 + r * 25 + boneWave, 'rgba(16, 185, 129, 0.08)');
    }

    K.pill('PATH 2: BONE CONDUCTION (DEEP RESONANCE)', -160, 260, 36, '#10B981', '#020617', 1);
  }

  ctx.restore();
}

/** Acoustic Frequency Analyzer: Head voice (low-pass boosted) vs Mic voice (airborne only) */
export function voiceSpectrumComparison(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Left Panel: In-Head Voice
  rr(-430, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Right Panel: Recorded Mic Voice
  rr(20, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  K.pill('WHAT YOU HEAR IN YOUR HEAD', -225, -240, 34, '#10B981', '#FFFFFF', 1);
  K.pill('WHAT THE MICROPHONE HEARS', 225, -240, 34, '#F59E0B', '#020617', 1);

  // Left Equalizer: Rich low frequencies + boosted bass
  for (let i = 0; i < 9; i++) {
    const fx = -380 + i * 36;
    // Massive bass at 80-250 Hz (first 4 bars)
    const baseH = i < 4 ? 260 - i * 35 : 110 - (i - 4) * 18;
    const pulse = Math.sin(lt * 6 + i) * 20;
    const h = baseH + pulse;
    rr(fx, 140 - h, 24, h, 6);
    ctx.fillStyle = i < 4 ? '#10B981' : '#38BDF8';
    ctx.fill();
  }
  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#10B981';
  ctx.textAlign = 'center';
  ctx.fillText('+6dB BONE BASS BOOST', -225, 190);
  ctx.font = '500 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Skull filters out shrill high tones', -225, 225);

  // Right Equalizer: Thin bass, prominent mids & highs
  for (let i = 0; i < 9; i++) {
    const fx = 70 + i * 36;
    // Weak bass, loud shrill highs
    const baseH = i < 4 ? 70 + i * 15 : 220 - Math.abs(i - 6) * 25;
    const pulse = Math.sin(lt * 6 + i * 1.2) * 20;
    const h = baseH + pulse;
    rr(fx, 140 - h, 24, h, 6);
    ctx.fillStyle = i < 4 ? '#64748B' : '#F59E0B';
    ctx.fill();
  }
  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#F59E0B';
  ctx.textAlign = 'center';
  ctx.fillText('AIRBORNE ONLY (THINNER)', 225, 190);
  ctx.font = '500 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Microphones lack skull resonance', 225, 225);

  ctx.restore();
}

/** Resolution Badge: To others, your recorded voice is 100% normal */
export function voiceResolutionDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Central acoustic checkmark badge
  circle(0, -20, 160, '#020617');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#10B981';
  ctx.shadowColor = '#34D399';
  ctx.shadowBlur = 24;
  ctx.stroke();

  // Green checkmark
  ctx.beginPath();
  ctx.moveTo(-60, -20);
  ctx.lineTo(-15, 25);
  ctx.lineTo(65, -60);
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#10B981';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Outer radial sound waves
  for (let r = 1; r <= 3; r++) {
    const rad = 170 + r * 40 + Math.sin(lt * 4) * 8;
    ctx.beginPath();
    ctx.arc(0, -20, rad, 0, TAU);
    ctx.strokeStyle = `rgba(52, 211, 153, ${0.4 / r})`;
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  K.pill('EVERYONE ELSE THINKS YOU SOUND GREAT', 0, 200, 42, '#10B981', '#020617', 1);
  K.pill('ONLY YOU EXPERIENCE THE BONE CONDUCTION SHIFT', 0, 260, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}
