// Stand on Venus Kit: Sub-second survival countdown, 96% CO2 runaway greenhouse dome, 900F/465C lead-melting thermal gauge, 92-bar crush chamber, and H2SO4 sulfuric acid virga.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(x, y, s, strokeColor = '#F59E0B', bg = '#1A0F0A') {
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

/** 1. Airlock Survival Countdown (< 1 Second Fatal Exposure) */
export function venusAirlockCountdown(x, y, s = 1, lt = 0, lethal = false) {
  panel(x, y, s, lethal ? '#EF4444' : '#F59E0B');

  // Glowing Venusian horizon sphere
  circle(0, 120, 250, '#7C2D12');
  circle(0, 120, 210, '#EA580C');
  circle(0, 120, 165, '#F59E0B');

  // Airlock Hatch Frame
  rr(-310, -230, 620, 350, 24);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = lethal ? '#EF4444' : '#94A3B8';
  ctx.stroke();

  const ms = lethal ? 0.84 : clamp((lt * 0.65) % 1.0, 0.05, 0.98);
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#FDBA74';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VENUS SURFACE EXPOSURE TIMER', 0, -165);

  ctx.font = '900 118px Inter';
  ctx.fillStyle = lethal ? '#EF4444' : '#FACC15';
  ctx.fillText(`< 1.0s`, 0, -60);

  ctx.font = '800 28px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(lethal ? 'LETHAL LIMIT: 0.84 SECONDS' : `SIMULATED: ${ms.toFixed(2)}s`, 0, 35);

  K.pill(lethal ? 'SURVIVAL TIME: UNDER 1 SECOND' : 'AIRLOCK OPENING TO VENUS', 0, 230, 30, lethal ? '#EF4444' : '#F59E0B', lethal ? '#FFFFFF' : '#020617', 1);

  ctx.restore();
}

/** 2. 96% CO2 Runaway Greenhouse Thermal Trap */
export function greenhouseCo2Trap(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  // Upper CO2 Greenhouse Canopy
  ctx.beginPath();
  ctx.arc(0, 220, 390, Math.PI * 1.12, Math.PI * 1.88);
  ctx.lineWidth = 38;
  ctx.strokeStyle = '#D97706';
  ctx.stroke();

  K.pill('96% CO₂ ATMOSPHERE CEILING', 0, -195, 26, '#F59E0B', '#020617', 1);

  // Incoming Solar Radiation Beams (penetrate down)
  for (const sx of [-190, 0, 190]) {
    line([[sx, -255], [sx, 110]], '#FACC15', 6);
  }

  // Bouncing Trapped Infrared Heat Waves inside dome
  for (let i = 0; i < 4; i++) {
    const bx = -210 + i * 140;
    const bounce = Math.abs(Math.sin(lt * 4 + i)) * 90;
    line([[bx, 110], [bx + 35, -35 - bounce], [bx + 70, 110]], '#EF4444', 6);
  }

  // Basalt Ground Slab
  rr(-370, 110, 740, 80, 14);
  ctx.fillStyle = '#451A03';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('RUNAWAY INFRARED HEAT TRAP', 0, 150);

  K.pill('SOLAR HEAT ENTERS · ZERO HEAT ESCAPES', 0, 235, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 3. 900°F / 465°C Lead-Melting Thermal Readout */
export function leadMeltingThermometer(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#EF4444');

  // Vertical Mercury/Plasma Column on Left
  rr(-310, -230, 90, 440, 45);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  const fillFrac = clamp(0.65 + Math.sin(lt * 2.5) * 0.04, 0.5, 0.94);
  const fillH = 410 * fillFrac;
  rr(-296, 195 - fillH, 62, fillH, 31);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  circle(-265, 195, 56, '#EF4444');

  // Temperature Milestones on Right
  const marks = [
    ['900°F (465°C)', 'VENUS SURFACE', -160, '#EF4444'],
    ['621°F (327°C)', 'SOLID LEAD MELTS', -35, '#FACC15'],
    ['212°F (100°C)', 'WATER BOILS', 90, '#38BDF8'],
  ];
  for (const [temp, desc, my, col] of marks) {
    line([[-215, my], [-145, my]], col, 6);
    rr(-145, my - 46, 505, 92, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = col;
    ctx.stroke();

    ctx.font = '900 30px Inter';
    ctx.fillStyle = col;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(temp, -120, my - 12);
    ctx.font = '700 20px Inter';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(desc, -120, my + 22);
  }

  K.pill('HOT ENOUGH TO MELT SOLID LEAD INSTANTLY', 0, 245, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. 92-Bar Crushing Pressure Chamber (3,000 ft Ocean Equivalent) */
export function ninetyBarCrushChamber(x, y, s = 1, lt = 0, crushed = false) {
  panel(x, y, s, '#EF4444');

  const squeeze = crushed ? 0.72 : clamp(Math.sin(lt * 3) * 0.35 + 0.35, 0, 0.75);

  // Left & Right Hydraulic Compression Arrows
  const leftX = lerp(-240, -110, squeeze);
  const rightX = lerp(240, 110, squeeze);
  K.arrow(leftX - 80, -20, 150, 0, 1);
  K.arrow(rightX + 80, -20, 150, Math.PI, 1);
  K.arrow(0, lerp(-215, -135, squeeze), 120, Math.PI / 2, 1);

  // Buckling Aluminum Soda Can / Pressure Vessel
  const canW = lerp(170, 56, squeeze);
  rr(-canW / 2, -130, canW, 240, 16);
  ctx.fillStyle = '#94A3B8';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  // Crushed crease lines
  if (squeeze > 0.35) {
    line([[-canW / 2, -30], [canW / 2, 0]], '#EF4444', 6);
    line([[canW / 2, -50], [-canW / 2, 20]], '#EF4444', 6);
  }

  // Comparison Readout Cards at Bottom
  rr(-370, 145, 340, 95, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('92 BAR / 90x EARTH', -200, 192);

  rr(30, 145, 340, 95, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('= 3,000 FT DEEP OCEAN', 200, 192);

  ctx.restore();
}

/** 5. Sulfuric Acid Rain & Virga Evaporation Layer */
export function sulfuricAcidVirga(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#FACC15');

  // Upper Sulfuric Acid Cloud Deck
  for (const cx of [-250, -90, 90, 250]) {
    circle(cx, -175, 85, '#CA8A04');
    circle(cx, -195, 72, '#FACC15');
  }
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('H₂SO₄ SULFURIC ACID CLOUD DECK', 0, -185);

  // Acid Rain Streaks evaporating mid-air (Virga)
  for (let i = 0; i < 9; i++) {
    const rx = -300 + i * 75;
    const fall = ((lt * 180 + i * 45) % 160);
    const ry = -95 + fall;
    line([[rx, ry], [rx - 8, ry + 36]], '#FACC15', 6);
  }

  // Superheated Thermal Evaporation Line
  line([[-380, 95], [380, 95]], '#EF4444', 6);
  K.pill('EVAPORATES MID-AIR (VIRGA ZONE)', 0, 95, 24, '#EF4444', '#FFFFFF', 1);

  // Scorched Basalt Volcano Floor
  ctx.beginPath();
  ctx.moveTo(-380, 250);
  ctx.lineTo(-220, 160);
  ctx.lineTo(-60, 220);
  ctx.lineTo(130, 150);
  ctx.lineTo(380, 250);
  ctx.closePath();
  ctx.fillStyle = '#451A03';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EA580C';
  ctx.stroke();

  ctx.restore();
}
