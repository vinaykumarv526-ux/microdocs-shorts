// Volcano Climate Change Kit: Volcanic winter Earth freeze, 1815 Tambora 60M tons SO2 stratospheric plume, SO2 + H2O sulfate aerosol chemistry, solar albedo reflection veil, and 1816 Year Without a Summer.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(x, y, s, strokeColor = '#38BDF8', bg = '#0B132B') {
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

/** 1. Global Volcanic Winter Planet Hero */
export function volcanicWinterHero(x, y, s = 1, lt = 0, cooled = false) {
  panel(x, y, s, cooled ? '#38BDF8' : '#F59E0B');

  // Earth Globe covered in icy cyan / ash veil
  circle(0, -10, 175, cooled ? '#0284C7' : '#1E3A8A');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#7DD3FC';
  ctx.stroke();

  // Frost ice caps & equatorial ash belt
  ctx.beginPath();
  ctx.arc(0, -10, 170, -Math.PI * 0.85, -Math.PI * 0.15);
  ctx.fillStyle = '#E0F2FE';
  ctx.fill();

  rr(-168, -42, 336, 48, 24);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.78)';
  ctx.fill();

  // Erupting Caldera Crown at bottom of globe
  ctx.beginPath();
  ctx.moveTo(-65, 165);
  ctx.lineTo(-24, 90);
  ctx.lineTo(24, 90);
  ctx.lineTo(65, 165);
  ctx.closePath();
  ctx.fillStyle = '#451A03';
  ctx.fill();
  circle(0, 86, 16 + Math.sin(lt * 8) * 4, '#F97316');

  // Global Temp Drop Badge
  K.tag('GLOBAL TEMP: -1°C TO -3°C', -215, -185, -75, -90, 22, 1);
  K.tag('STRATOSPHERIC ASH BELT', 215, 45, 110, -18, 22, 1);

  K.pill(
    cooled ? 'VOLCANOES REWRITE GLOBAL CLIMATE' : 'PLANETARY VOLCANIC WINTER EFFECT',
    0,
    240,
    28,
    cooled ? '#38BDF8' : '#F59E0B',
    '#020617',
    1
  );

  ctx.restore();
}

/** 2. 1815 Mount Tambora 60M Tons SO2 Stratospheric Plume */
export function stratosphereSo2Plume(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  // Atmospheric Layers
  rr(-380, -230, 760, 165, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('STRATOSPHERE (15 - 50 KM) · NO RAIN WASHOUT', -355, -195);

  line([[-380, -65], [380, -65]], '#FACC15', 4);

  rr(-380, -60, 760, 230, 14);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('TROPOSPHERE (0 - 12 KM) · WEATHER LAYER', -355, -25);

  // Mount Tambora Volcano Cone
  ctx.beginPath();
  ctx.moveTo(-175, 170);
  ctx.lineTo(-42, 45);
  ctx.lineTo(42, 45);
  ctx.lineTo(175, 170);
  ctx.closePath();
  ctx.fillStyle = '#78350F';
  ctx.fill();

  // Rising SO2 Column punching into Stratosphere
  const rise = Math.sin(lt * 5) * 6;
  rr(-34, -145 + rise, 68, 195, 20);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ell(0, -145 + rise, 260, 44, '#FACC15');

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.fillText('60 MILLION TONS SO₂', 0, -145 + rise);

  K.pill('1815 MOUNT TAMBORA · STRATOSPHERIC INJECTION', 0, 235, 26, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 3. SO2 + H2O -> Sulfate Aerosol Reflective Droplets */
export function sulfateAerosolReaction(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#FACC15');

  // Reactant 1: SO2
  circle(-255, -55, 76, '#F59E0B');
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SO₂', -255, -65);
  ctx.font = '800 18px Inter';
  ctx.fillText('SULFUR GAS', -255, -28);

  // Plus sign
  ctx.font = '900 54px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('+', -145, -55);

  // Reactant 2: H2O Vapor
  circle(-35, -55, 76, '#38BDF8');
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('H₂O', -35, -65);
  ctx.font = '800 18px Inter';
  ctx.fillText('WATER VAPOR', -35, -28);

  // Arrow ->
  line([[65, -55], [140, -55]], '#10B981', 10);
  line([[118, -75], [145, -55], [118, -35]], '#10B981', 10);

  // Product: Reflective H2SO4 Sulfate Aerosol Veil Droplets
  rr(165, -165, 215, 220, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#E0F2FE';
  ctx.stroke();

  for (let d = 0; d < 5; d++) {
    const dx = 215 + (d % 2) * 110;
    const dy = -110 + Math.floor(d / 2) * 58 + Math.sin(lt * 4 + d) * 6;
    circle(dx, dy, 22, '#E0F2FE');
    circle(dx - 6, dy - 6, 7, '#FFFFFF');
  }

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.fillText('SULFATE AEROSOLS', 272, 95);

  K.pill('SHIMMERING GLOBAL REFLECTIVE VEIL FORMED', 0, 225, 28, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4. Solar Albedo Reflection Veil (Sunlight Bounced Back to Space) */
export function solarAlbedoVeil(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Stratospheric Aerosol Mirror Layer
  rr(-380, -75, 760, 44, 22);
  ctx.fillStyle = '#E0F2FE';
  ctx.fill();
  ctx.font = '900 20px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SULFATE AEROSOL REFLECTION VEIL', 0, -53);

  // Incoming & Reflected Sunlight Rays
  for (let i = -1; i <= 1; i++) {
    const rx = i * 210;
    // Incoming ray
    line([[rx - 70, -230], [rx, -78]], '#FACC15', 8);
    // Reflected ray back to space
    line([[rx, -78], [rx + 70, -230]], '#F59E0B', 8);
    const bounce = (lt * 1.1 + i * 0.25) % 1;
    circle(lerp(rx, rx + 70, bounce), lerp(-78, -230, bounce), 9, '#FFFFFF');
  }

  // Shaded & Cooling Earth Surface below
  rr(-380, 45, 760, 120, 18);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.fillText('SHADED SURFACE · 3-YEAR GLOBAL COOLING', 0, 105);

  K.pill('INCOMING SUNLIGHT BOUNCED BACK TO SPACE', 0, 235, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. 1816: The Year Without a Summer (July Snow in New England) */
export function yearWithoutSummer1816(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Left: July 1816 Calendar Card
  rr(-360, -200, 290, 350, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  rr(-360, -200, 290, 90, [24, 24, 0, 0]);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JULY 1816', -215, -155);

  ctx.font = '900 72px Inter';
  ctx.fillStyle = '#0F172A';
  ctx.fillText('SNOW', -215, -15);
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#0284C7';
  ctx.fillText('NEW ENGLAND BLIZZARDS', -215, 80);

  // Right: Falling Snowflakes & Temperature Dip Graph
  rr(-30, -200, 390, 350, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#7DD3FC';
  ctx.stroke();

  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.fillText('YEAR WITHOUT A SUMMER', 165, -155);

  // Temperature Dip Curve (1815 -> 1816 -> 1818)
  line([[15, -40], [115, -35], [175, 75], [245, 50], [325, -25]], '#38BDF8', 8);
  circle(175, 75, 14, '#EF4444');
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.fillText('1816 CROP FREEZE', 175, 115);

  // Falling snowflakes
  for (let sIdx = 0; sIdx < 6; sIdx++) {
    const sx = 20 + sIdx * 55;
    const sy = -110 + ((lt * 80 + sIdx * 40) % 210);
    circle(sx, sy, 6, '#E0F2FE');
  }

  K.pill('GLOBAL FAMINE & JULY FROST ACROSS HEMISPHERE', 0, 230, 26, '#38BDF8', '#020617', 1);

  ctx.restore();
}
