// Deepest Ocean Kit: 10,984m Mariana Trench bathymetry, submerged Everest comparison, 16,000 PSI / 50 jumbo jets gauge, translucent snailfish radar, and Moon vs Seafloor mapping gap.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(x, y, s, strokeColor = '#38BDF8', bg = '#040B16') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = strokeColor;
  ctx.stroke();
}

/** 1. Mariana Trench Bathymetry Profile (0m -> 10,984m Challenger Deep) */
export function trenchBathymetryHero(x, y, s = 1, lt = 0, showDepth = true) {
  panel(x, y, s, '#38BDF8');

  // Ocean Depth Bands
  const bands = [
    ['0m SUNLIGHT ZONE', '#0284C7', -260, 80],
    ['1,000m MIDNIGHT', '#1E3A8A', -180, 100],
    ['4,000m ABYSSAL', '#0F172A', -80, 130],
    ['10,984m HADAL TRENCH', '#020617', 50, 190],
  ];
  for (const [label, col, by, bh] of bands) {
    rr(-390, by, 780, bh, 0);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.font = '800 19px Inter';
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, -365, by + bh / 2);
  }

  // V-Shaped Trench Rock Walls
  ctx.beginPath();
  ctx.moveTo(-390, -40);
  ctx.lineTo(-140, -40);
  ctx.lineTo(-55, 240);
  ctx.lineTo(-390, 240);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(390, -40);
  ctx.lineTo(140, -40);
  ctx.lineTo(55, 240);
  ctx.lineTo(390, 240);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();

  // Descending Sonar Ping at Challenger Deep
  const r = 18 + ((lt * 70) % 90);
  ctx.beginPath();
  ctx.arc(0, 200, r, 0, TAU);
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
  ctx.lineWidth = 4;
  ctx.stroke();
  circle(0, 200, 14, '#FACC15');

  if (showDepth) {
    K.pill('CHALLENGER DEEP: 36,037 FT (10,984 M)', 0, 255, 26, '#38BDF8', '#020617', 1);
  }

  ctx.restore();
}

/** 2. Mount Everest Submerged Inside Mariana Trench (> 1 Mile Underwater) */
export function everestSubmergedScale(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Water Column
  rr(-380, -250, 760, 480, 16);
  ctx.fillStyle = '#0B2545';
  ctx.fill();

  // Sea Surface Wave Line
  line([[-380, -220], [380, -220]], '#38BDF8', 8);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('OCEAN SURFACE (0 m)', -350, -245);

  // Submerged Mount Everest Triangle seated at 10,984m floor
  ctx.beginPath();
  ctx.moveTo(-250, 220);
  ctx.lineTo(0, -100);
  ctx.lineTo(250, 220);
  ctx.closePath();
  ctx.fillStyle = '#475569';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Snowcap Peak
  ctx.beginPath();
  ctx.moveTo(-62, -20);
  ctx.lineTo(0, -100);
  ctx.lineTo(62, -20);
  ctx.lineTo(18, -36);
  ctx.lineTo(-18, -24);
  ctx.closePath();
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();

  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('MT. EVEREST', 0, 80);
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('8,849 m (29,032 FT)', 0, 120);

  // > 1 Mile Water Gap Dimension Bracket above Everest Peak
  line([[140, -220], [140, -100]], '#FACC15', 6);
  line([[120, -220], [160, -220]], '#FACC15', 5);
  line([[120, -100], [160, -100]], '#FACC15', 5);

  K.pill('> 1 MILE UNDERWATER!', 250, -160, 22, '#FACC15', '#020617', 1);
  K.pill('TRENCH FLOOR: 10,984 METERS', 0, 250, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3. 16,000+ PSI Hydrostatic Pressure & 50 Jumbo Jets */
export function hadalPressureGauge(x, y, s = 1, lt = 0, showJets = false) {
  panel(x, y, s, '#EF4444');

  // Left: Redlined PSI Dial
  circle(-195, -10, 160, '#1E293B');
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  const sweep = clamp(0.88 + Math.sin(lt * 10) * 0.04, 0.7, 0.96);
  ctx.beginPath();
  ctx.arc(-195, -10, 140, Math.PI * 0.75, Math.PI * 0.75 + sweep * Math.PI * 1.5);
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  ctx.font = '900 46px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('16,000+', -195, -25);
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('PSI', -195, 28);

  // Right: 50 Stacked Jumbo Jets Equivalent
  rr(10, -185, 370, 350, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = showJets ? '#FACC15' : '#38BDF8';
  ctx.stroke();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText(showJets ? 'WEIGHT ON YOUR CHEST:' : 'HYDROSTATIC LOAD:', 195, -135);

  // 5 Stylized Jet Silhouettes Stacked
  for (let j = 0; j < 5; j++) {
    const jy = -75 + j * 44;
    rr(95, jy, 200, 18, 9);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
    line([[165, jy - 10], [215, jy + 28]], '#7DD3FC', 8);
  }

  ctx.font = '900 36px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('50 JUMBO JETS', 195, 130);

  K.pill('1,086x SURFACE ATMOSPHERIC PRESSURE', 0, 235, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. Translucent Hadal Snailfish & Amphipod Radar */
export function hadalSnailfishRadar(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8', '#020617');

  // Submersible Spotlight Cone
  const sway = Math.sin(lt * 2) * 25;
  ctx.beginPath();
  ctx.moveTo(-370, -180);
  ctx.lineTo(350, -140 + sway);
  ctx.lineTo(350, 190 + sway);
  ctx.closePath();
  ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.fill();

  // Translucent Mariana Snailfish Vector Silhouette
  const fy = Math.sin(lt * 3) * 14;
  ctx.save();
  ctx.translate(20, fy);
  ell(0, 0, 165, 58, 'rgba(186, 230, 253, 0.35)');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#7DD3FC';
  ctx.stroke();
  // Tail fin
  ctx.beginPath();
  ctx.moveTo(150, 0);
  ctx.lineTo(240, -45);
  ctx.lineTo(225, 0);
  ctx.lineTo(240, 45);
  ctx.closePath();
  ctx.fillStyle = 'rgba(186, 230, 253, 0.45)';
  ctx.fill();
  // Inner spine & eye
  line([[-95, 0], [135, 0]], 'rgba(255,255,255,0.65)', 5);
  circle(-105, -14, 9, '#FACC15');
  ctx.restore();

  K.tag('NO SWIM BLADDER', -170, -165, -20, fy - 45, 22, 1);
  K.tag('TMAO FLEXIBLE CELLS', 200, -165, 90, fy - 35, 22, 1);
  K.pill('HADAL GHOST FISH THRIVE AT 8,000+ METERS', 0, 235, 26, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Moon Surface vs Ocean Floor Mapping Comparison */
export function moonVsOceanMap(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#FACC15');

  // Left: Moon 100% High-Res Mapped
  rr(-380, -210, 355, 380, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  circle(-202, -45, 110, '#94A3B8');
  circle(-235, -80, 22, '#64748B');
  circle(-165, -25, 30, '#64748B');
  circle(-215, 5, 16, '#64748B');

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#10B981';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MOON: 100% MAPPED', -202, 118);

  // Right: Earth Seafloor <25% Mapped
  rr(25, -210, 355, 380, 20);
  ctx.fillStyle = '#0B132B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Sweeping sonar scan bar over dark seafloor
  const scanX = 55 + ((lt * 140) % 295);
  rr(55, -155, 295, 220, 12);
  ctx.fillStyle = '#020617';
  ctx.fill();
  line([[scanX, -155], [scanX, 65]], '#38BDF8', 6);

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('SEAFLOOR: <25% HIGH-RES', 202, 118);

  K.pill('WE KNOW THE MOON BETTER THAN OUR OCEANS', 0, 235, 26, '#FACC15', '#020617', 1);

  ctx.restore();
}
