// Rayleigh Scattering Kit: Noon azure vs sunset crimson split, gas molecule scattering physics, visible spectrum dispersion, 1x vs 10x atmospheric path, and wavelength filter marathon.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function drawWave(x0, y0, len, amp, freq, color, phase = 0, lw = 5) {
  ctx.beginPath();
  for (let dx = 0; dx <= len; dx += 4) {
    const wy = y0 + Math.sin(dx * freq - phase) * amp;
    if (dx === 0) ctx.moveTo(x0 + dx, wy);
    else ctx.lineTo(x0 + dx, wy);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.stroke();
}

/** 1 · Noon Blue vs Sunset Crimson Split Hero / Marathon Finish */
export function noonVsSunsetHero(x, y, s = 1, lt = 0, mode = 'split') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'marathon' ? '#F97316' : '#38BDF8';
  ctx.stroke();

  if (mode === 'split') {
    // Left half: Noon Sky
    rr(-405, -295, 395, 590, [20, 0, 0, 20]);
    ctx.fillStyle = '#0284C7';
    ctx.fill();
    circle(-208, -145, 58, '#FEF08A');
    K.pill('12:00 NOON', -208, 195, 28, '#020617', '#38BDF8', 1);

    // Right half: Sunset Sky
    rr(10, -295, 395, 590, [0, 20, 20, 0]);
    const g = ctx.createLinearGradient(0, -295, 0, 295);
    g.addColorStop(0, '#4C1D95');
    g.addColorStop(0.55, '#DC2626');
    g.addColorStop(1, '#F97316');
    ctx.fillStyle = g;
    ctx.fill();
    circle(208, 95, 62, '#FACC15');
    // Horizon silhouette
    rr(10, 125, 395, 170, [0, 0, 20, 0]);
    ctx.fillStyle = '#1E1B4B';
    ctx.fill();
    K.pill('6:30 SUNSET', 208, 195, 28, '#020617', '#FB923C', 1);

    line([[0, -295], [0, 295]], '#FFFFFF', 6);
  } else {
    // Marathon finish: Long red/orange waves crossing finish tape at observer eye
    const sky = ctx.createLinearGradient(-400, 0, 400, 0);
    sky.addColorStop(0, '#0F172A');
    sky.addColorStop(1, '#7C2D12');
    rr(-405, -240, 810, 480, 20);
    ctx.fillStyle = sky;
    ctx.fill();

    // Finish line vertical marker
    line([[260, -210], [260, 210]], '#F8FAFC', 5);
    K.pill('OBSERVER EYE', 260, -245, 22, '#FACC15', '#020617', 1);

    // Short blue waves stopped early
    drawWave(-360, -110, 250, 16, 0.14, '#38BDF8', lt * 6, 4);
    K.redX(-70, -110, 0.16, 0.9);

    // Long red & orange waves crossing finish line
    drawWave(-360, 20, 620, 22, 0.05, '#EF4444', lt * 5, 7);
    drawWave(-360, 110, 620, 20, 0.06, '#F97316', lt * 5 + 1, 6);

    K.pill('650 nm RED WINS THE ATMOSPHERIC MARATHON', 0, 260, 25, '#EF4444', '#FFFFFF', 1);
  }

  ctx.restore();
}

/** 2 · Rayleigh Scattering Mechanism: Photon Wavelet Hits N2/O2 Molecule */
export function rayleighScatteringMechanism(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Incoming light beam from left
  drawWave(-370, 0, 270, 18, 0.12, '#F8FAFC', lt * 6, 6);
  K.pill('SUNLIGHT PHOTON', -235, -80, 22, '#1E293B', '#F8FAFC', 1);

  // Central Nitrogen Gas Molecule (smaller than wavelength!)
  const pulse = 1 + Math.sin(lt * 10) * 0.08;
  circle(0, 0, 48 * pulse, '#3B82F6');
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N2', 0, 0);

  // 360-degree Rayleigh scattering wave rings (blue dominant)
  for (let r = 0; r < 3; r++) {
    const rad = 75 + ((lt * 120 + r * 65) % 195);
    const alpha = clamp(1 - (rad - 75) / 195, 0, 1);
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, TAU);
    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(2)})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  // Scattered blue rays in all directions
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * TAU + 0.35;
    line([[Math.cos(ang) * 65, Math.sin(ang) * 65], [Math.cos(ang) * 190, Math.sin(ang) * 190]], '#38BDF8', 4);
  }

  K.pill('RAYLEIGH LAW: SCATTER ~ 1 / WAVELENGTH^4', 0, 255, 26, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3 · Visible Spectrum Prism Dispersion (400nm Violet to 700nm Red) */
export function visibleSpectrumWaves(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // White incoming sunlight ray
  line([[-380, 0], [-145, 0]], '#FFFFFF', 14);
  K.pill('WHITE SUNLIGHT', -275, -55, 22, '#334155', '#FFFFFF', 1);

  // Optical prism triangle
  ctx.beginPath();
  ctx.moveTo(-110, -140);
  ctx.lineTo(-190, 120);
  ctx.lineTo(-30, 120);
  ctx.closePath();
  ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Dispersed rainbow sine waves
  const bands = [
    { label: '700 nm RED (LONG)', col: '#EF4444', y: -165, freq: 0.045 },
    { label: '600 nm ORANGE', col: '#F97316', y: -85, freq: 0.065 },
    { label: '570 nm YELLOW', col: '#FACC15', y: -5, freq: 0.085 },
    { label: '520 nm GREEN', col: '#10B981', y: 75, freq: 0.11 },
    { label: '450 nm BLUE (SHORT)', col: '#38BDF8', y: 155, freq: 0.15 },
  ];

  for (const b of bands) {
    line([[-70, 0], [30, b.y]], b.col, 5);
    drawWave(30, b.y, 290, 15, b.freq, b.col, lt * 6, 5);
    ctx.font = '800 18px Inter';
    ctx.fillStyle = b.col;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, 385, b.y - 26);
  }

  K.pill('ALL COLORS HIDDEN INSIDE WHITE LIGHT', 0, -265, 26, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4 · Noon (1x Air Mass) vs Sunset (10x Air Mass) Atmospheric Path */
export function atmosphericPathDiagram(x, y, s = 1, lt = 0, angle = 'noon') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = angle === 'noon' ? '#38BDF8' : '#F97316';
  ctx.stroke();

  // Curved Earth Horizon Arc at bottom
  ctx.beginPath();
  ctx.arc(0, 600, 480, Math.PI * 1.25, Math.PI * 1.75);
  ctx.lineWidth = 48;
  ctx.strokeStyle = '#15803D';
  ctx.stroke();

  // Atmosphere Shell Arc above Earth
  ctx.beginPath();
  ctx.arc(0, 600, 640, Math.PI * 1.22, Math.PI * 1.78);
  ctx.lineWidth = 110;
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.stroke();

  // Observer standing at top of curve
  circle(0, 102, 14, '#FFFFFF');
  K.pill('YOU', 0, 155, 22, '#1E293B', '#FFFFFF', 1);

  if (angle === 'noon') {
    // Overhead sun directly above
    circle(0, -210, 48, '#FACC15');
    line([[0, -150], [0, 88]], '#38BDF8', 10);
    // Short blue scatter puffs around vertical ray
    for (let i = 0; i < 6; i++) {
      const sy = -110 + i * 32;
      const sx = Math.sin(lt * 7 + i * 2) * 38;
      circle(sx, sy, 9, '#38BDF8');
    }
    K.pill('1x ATMOSPHERE THICKNESS (SHORT PATH)', 0, 250, 26, '#38BDF8', '#020617', 1);
  } else {
    // Low horizon grazing sun on left
    circle(-340, -10, 46, '#F97316');
    line([[-290, 0], [-12, 96]], '#EF4444', 10);
    // Blue scattering along long grazing path
    for (let i = 0; i < 7; i++) {
      const px = lerp(-260, -40, i / 6);
      const py = lerp(8, 86, i / 6);
      circle(px, py - 24 - Math.abs(Math.sin(lt * 5 + i)) * 22, 8, '#38BDF8');
    }
    K.pill('10x MORE ATMOSPHERE AT HORIZON!', 0, 250, 26, '#F97316', '#020617', 1);
  }

  ctx.restore();
}

/** 5 · Progressive Wavelength Attenuation Pipeline (Blue Scattered Out, Red Survives) */
export function wavelengthFilterPipeline(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Dense Air Molecule Field in center
  rr(-240, -200, 480, 390, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  for (let m = 0; m < 18; m++) {
    const mx = -200 + (m % 6) * 80;
    const my = -140 + Math.floor(m / 6) * 125;
    circle(mx, my, 10, '#475569');
  }

  // Violet & Blue waves deflected upward/downward mid-field
  drawWave(-380, -120, 210, 14, 0.16, '#A855F7', lt * 7, 5);
  line([[-170, -120], [-95, -220]], '#A855F7', 5);
  drawWave(-380, -35, 290, 14, 0.14, '#38BDF8', lt * 7, 5);
  line([[-90, -35], [15, -185]], '#38BDF8', 5);

  // Orange & Red waves punching all the way through to Observer
  drawWave(-380, 65, 730, 18, 0.06, '#F97316', lt * 5, 6);
  drawWave(-380, 145, 730, 20, 0.045, '#EF4444', lt * 5, 7);

  K.pill('BLUE SCATTERED AWAY EARLY', -120, -255, 24, '#38BDF8', '#020617', 1);
  K.pill('RED & ORANGE REACH YOUR EYES', 0, 255, 26, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}
