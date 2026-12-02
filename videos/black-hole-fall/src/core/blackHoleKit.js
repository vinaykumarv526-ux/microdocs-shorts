// Black Hole Fall Kit: Singularity & accretion disk, spacetime funnel, tidal force gradient, spaghettification, and time dilation.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Supermassive Black Hole & Glowing Accretion Disk Hero */
export function blackHoleHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Glowing Photon Sphere Rings
  for (let r = 3; r >= 1; r--) {
    ctx.save();
    ctx.shadowColor = '#F59E0B';
    ctx.shadowBlur = 20 * r;
    ctx.beginPath();
    ctx.ellipse(0, 0, 260 + r * 35, 85 + r * 12, -0.18, 0, TAU);
    ctx.strokeStyle = r === 1 ? '#FEF08A' : r === 2 ? '#F59E0B' : '#EA580C';
    ctx.lineWidth = 10 / r;
    ctx.stroke();
    ctx.restore();
  }

  // Event Horizon Pitch-Black Sphere
  circle(0, 0, 125, '#000000');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#FBBF24';
  ctx.stroke();

  // Falling Astronaut Marker
  const ax = -220 + ((lt * 35) % 100);
  const ay = -160 + ((lt * 35) % 100) * 0.6;
  circle(ax, ay, 18, '#E2E8F0');
  line([[ax, ay + 18], [ax, ay + 48]], '#E2E8F0', 8);

  K.tag('SCHWARZSCHILD EVENT HORIZON', 220, -190, 90, -80, 30, 1);

  ctx.restore();
}

/** Warped Spacetime Grid Funnel */
export function spacetimeGravityFunnel(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Funnel coordinate ellipses descending to singularity
  for (let d = 0; d < 7; d++) {
    const t = d / 6;
    const fy = lerp(-170, 190, t * t);
    const rx = lerp(350, 48, Math.pow(t, 0.7));
    const ry = rx * 0.28;
    ctx.beginPath();
    ctx.ellipse(0, fy, rx, ry, 0, 0, TAU);
    ctx.strokeStyle = d > 4 ? '#EF4444' : '#38BDF8';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  // Geodesic radial lines dropping down funnel
  for (let a = 0; a < 8; a++) {
    const an = (a / 8) * TAU + lt * 0.3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(an) * 350, -170 + Math.sin(an) * 98);
    ctx.quadraticCurveTo(Math.cos(an) * 140, 20, Math.cos(an) * 48, 190 + Math.sin(an) * 14);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  K.pill('EXTREME GRAVITATIONAL CURVATURE', 0, -245, 36, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** Tidal Gravity Gradient & Spaghettification Cross-Section */
export function spaghettificationDiagram(x, y, s = 1, stretched = true, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Black hole pull floor at bottom
  rr(-430, 210, 860, 110, 0);
  ctx.fillStyle = '#000000';
  ctx.fill();
  line([[-430, 210], [430, 210]], '#F59E0B', 6);
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#F59E0B';
  ctx.textAlign = 'center';
  ctx.fillText('SINGULARITY DIRECTION (DOWNWARD)', 0, 265);

  const stretch = stretched ? 1 + (Math.sin(lt * 4) * 0.15 + 0.85) * 0.9 : 1;
  const widthScale = stretched ? 0.38 : 1.0;

  // Human Silhouette being vertically stretched & horizontally compressed
  // Head
  ell(0, -160 / stretch, 32 * widthScale, 32 * stretch, '#38BDF8');
  // Torso stretched into noodle ribbon
  rr(-24 * widthScale, -120 / stretch, 48 * widthScale, 190 * stretch, 14);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();

  // Force Vectors: Weak Pull at Head vs Massive Pull at Feet
  // Head arrow
  line([[140, -150], [140, -85]], '#38BDF8', 6);
  K.tag('WEAK PULL AT HEAD (1x G)', -240, -140, -40, -140, 30, 1);

  // Feet massive pull arrow
  line([[140, 20], [140, 185]], '#EF4444', 12);
  line([[115, 155], [140, 190]], '#EF4444', 10);
  line([[165, 155], [140, 190]], '#EF4444', 10);
  K.tag('MASSIVE PULL AT FEET (1,000,000x G)', -230, 130, -25, 130, 30, 1);

  // Horizontal compression inward arrows
  line([[-130, 0], [-45, 0]], '#EF4444', 6);
  line([[130, 0], [45, 0]], '#EF4444', 6);

  ctx.restore();
}

/** Time Dilation Frozen Clock & One-Way Horizon Boundary */
export function timeDilationSplit(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  rr(20, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  K.pill('OUTSIDE OBSERVER CLOCK', -225, -240, 32, '#38BDF8', '#020617', 1);
  K.pill('AT THE EVENT HORIZON', 225, -240, 32, '#EF4444', '#FFFFFF', 1);

  // Left spinning fast clock
  circle(-225, -20, 120, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  const a1 = lt * 4;
  line([[-225, -20], [-225 + Math.cos(a1) * 90, -20 + Math.sin(a1) * 90]], '#38BDF8', 8);
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'center';
  ctx.fillText('TIME RACES FORWARD', -225, 160);

  // Right frozen redshifted clock
  circle(225, -20, 120, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  line([[225, -20], [225, -110]], '#EF4444', 8);
  ctx.fillStyle = '#EF4444';
  ctx.fillText('APPEARS FROZEN FOREVER', 225, 160);

  K.pill('ONE-WAY EXIT BEYOND KNOWN PHYSICS', 0, 245, 34, '#F59E0B', '#020617', 1);

  ctx.restore();
}
