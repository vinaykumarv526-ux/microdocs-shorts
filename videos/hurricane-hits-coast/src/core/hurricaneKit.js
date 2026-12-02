// Hurricane Hits Coast Kit: Cat-5 spiral radar, barometric dome bulldozer, 20-ft storm surge cross-section, and 90% fatality breakdown.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Category 5 Hurricane Spiral Vortex Radar Hero */
export function hurricaneRadarHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Coastline boundary on the right
  rr(120, -280, 270, 560, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'center';
  ctx.fillText('COASTLINE', 255, 0);

  // Rotating Hurricane Spiral Bands
  ctx.save();
  ctx.translate(-80, 0);
  ctx.rotate(-lt * 2.5);
  for (let b = 0; b < 4; b++) {
    ctx.rotate(TAU / 4);
    ctx.beginPath();
    ctx.arc(0, 0, 80 + b * 15, 0, 2.2);
    ctx.strokeStyle = b % 2 === 0 ? '#EF4444' : '#F59E0B';
    ctx.lineWidth = 18;
    ctx.stroke();
  }
  circle(0, 0, 38, '#020617');
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.restore();

  K.pill('CAT 5 EYE · 150 MPH + OCEAN SURGE', 0, -240, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 20-Foot Storm Surge Bulldozer Cross-Section */
export function stormSurgeCrossSection(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Normal Sea Level Dashed Line
  line([[-380, 120], [120, 120]], '#64748B', 4);

  // 20-Foot Storm Surge Ocean Wall crashing onto shore
  const surgeWave = Math.sin(lt * 5) * 12;
  ctx.beginPath();
  ctx.moveTo(-380, 240);
  ctx.lineTo(-380, -30 + surgeWave);
  ctx.quadraticCurveTo(-80, -90 + surgeWave, 140, 20 + surgeWave);
  ctx.lineTo(140, 240);
  ctx.closePath();
  ctx.fillStyle = 'rgba(2, 132, 199, 0.88)';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Coastal House & Bridge submerged under 20ft wall
  rr(140, 60, 160, 130, 8);
  ctx.fillStyle = '#475569';
  ctx.fill();
  rr(140, 190, 240, 50, 8);
  ctx.fillStyle = '#334155';
  ctx.fill();

  K.tag('20+ FT WALL OF SEAWATER', -180, -140, -120, -30, 32, 1);
  K.pill('1 CUBIC YARD WATER ≈ 1 TON OF FORCE', 0, -235, 36, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 90% Fatalities Breakdown & Inland Decay */
export function hurricaneFatalityStats(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  circle(0, -40, 150, '#1E293B');
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  ctx.font = '900 76px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.fillText('90%', 0, -55);
  ctx.font = '700 26px Inter';
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText('STORM SURGE FATALITIES', 0, 5);

  K.pill('WIND IS NOT THE PRIMARY KILLER', 0, 185, 38, '#FACC15', '#020617', 1);
  K.pill('WARM OCEAN FUEL DROPS RAPIDLY OVER LAND', 0, 245, 30, '#38BDF8', '#020617', 1);

  ctx.restore();
}
