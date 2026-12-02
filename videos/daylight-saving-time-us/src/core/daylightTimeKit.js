// Daylight Saving Time Kit: Dual clock split, US opt-out map (HI & AZ), 1966 Uniform Time Act, equatorial tilt, and Phoenix AC grid load.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Dual Clock Split Hero: Spring +1h / Fall -1h vs Locked 2-State Exempt */
export function usClockSplitHero(x, y, s = 1, lt = 0, debateMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Left Clock: 48 States Shifting
  circle(-195, -40, 150, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU - Math.PI / 2;
    line([[-195 + Math.cos(a) * 124, -40 + Math.sin(a) * 124], [-195 + Math.cos(a) * 140, -40 + Math.sin(a) * 140]], '#94A3B8', 4);
  }
  const spin = lt * 2.4;
  line([[-195, -40], [-195 + Math.cos(spin) * 100, -40 + Math.sin(spin) * 100]], '#FACC15', 8);
  circle(-195, -40, 14, '#FFFFFF');
  K.pill(debateMode ? 'PERMANENT DST?' : '48 STATES: +1H / -1H', -195, 165, 24, '#38BDF8', '#020617', 1);

  // Center VS Divider
  line([[0, -230], [0, 220]], '#334155', 4);

  // Right Clock: 2 States Locked (Static)
  circle(195, -40, 150, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU - Math.PI / 2;
    line([[195 + Math.cos(a) * 124, -40 + Math.sin(a) * 124], [195 + Math.cos(a) * 140, -40 + Math.sin(a) * 140]], '#94A3B8', 4);
  }
  line([[195, -40], [195, -135]], '#10B981', 8);
  line([[195, -40], [265, -40]], '#10B981', 8);
  circle(195, -40, 14, '#FFFFFF');
  K.pill(debateMode ? 'END CLOCK CHANGES?' : '2 STATES: NO CHANGE', 195, 165, 24, '#10B981', '#020617', 1);

  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(debateMode ? 'ANNUAL MARCH & NOVEMBER SHIFT' : 'EXEMPT UNDER FEDERAL LAW', 0, 248);

  ctx.restore();
}

/** 2. Opt-Out States Schematic: Hawaii & Arizona (+ Uniform Time Act 1966) */
export function optOutStatesMap(x, y, s = 1, lt = 0, lawMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  if (lawMode) {
    // 1966 Uniform Time Act Branching Tree
    K.pill('1966 UNIFORM TIME ACT', 0, -210, 32, '#FACC15', '#020617', 1);
    line([[0, -165], [0, -85]], '#94A3B8', 6);
    line([[-200, -85], [200, -85]], '#94A3B8', 6);
    line([[-200, -85], [-200, -15]], '#38BDF8', 6);
    line([[200, -85], [200, -15]], '#10B981', 6);

    rr(-365, -15, 330, 235, 20);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.font = '900 26px Inter';
    ctx.fillStyle = '#38BDF8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('OBSERVE DST', -200, 45);
    ctx.font = '700 20px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText('48 STATES + DC', -200, 100);
    ctx.fillText('SPRING +1H / FALL -1H', -200, 145);

    rr(35, -15, 330, 235, 20);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.font = '900 26px Inter';
    ctx.fillStyle = '#10B981';
    ctx.fillText('STATE OPT-OUT', 200, 45);
    ctx.font = '700 20px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText('YEAR-ROUND STANDARD', 200, 100);
    ctx.fillText('HAWAII & ARIZONA', 200, 145);
    ctx.restore();
    return;
  }

  // Stylized US Grid highlighting AZ and HI
  rr(-140, -230, 500, 320, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MAINLAND U.S. (DST ACTIVE)', 110, -190);

  // Arizona highlight box inside mainland
  const pulse = 0.5 + 0.5 * Math.sin(lt * 6);
  rr(-105, -110, 155, 165, 14);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = `rgba(254, 240, 138, ${0.5 + pulse * 0.5})`;
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('ARIZONA', -27, -55);
  ctx.font = '800 15px Inter';
  ctx.fillText('NO DST', -27, -20);

  // Navajo Nation exception corner inside AZ
  rr(-18, -105, 62, 50, 8);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.font = '800 12px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('NAVAJO', 13, -86);
  ctx.fillText('DST', 13, -70);

  // Hawaii inset card on left
  rr(-365, -120, 195, 210, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  for (let d = 0; d < 4; d++) {
    circle(-315 + d * 32, -40 + (d % 2) * 18, 12, '#10B981');
  }
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('HAWAII', -267, 25);
  ctx.font = '800 16px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('NO DST', -267, 58);

  K.pill('PERMANENT STANDARD TIME', 0, 210, 30, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 3. Equator Daylight Stability: Earth Axial Tilt vs Hawaii 21°N */
export function equatorDaylightTilt(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Left: Sun rays
  circle(-280, -30, 72, '#FACC15');
  for (let r = -2; r <= 2; r++) {
    line([[-185, -30 + r * 42], [-95, -30 + r * 42]], '#FDE047', 4);
  }

  // Center: Tilted Earth Sphere
  ctx.save();
  ctx.translate(45, -30);
  ctx.rotate(0.41); // 23.5 deg axial tilt
  circle(0, 0, 130, '#1D4ED8');
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  // Equator band
  line([[-130, 0], [130, 0]], '#10B981', 6);
  // Axis pole
  line([[0, -165], [0, 165]], '#CBD5E1', 4);
  ctx.restore();

  // Right: Day-length swing comparison
  rr(205, -180, 185, 310, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DAYLIGHT SWING', 297, -140);

  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('NORTH (45°N)', 297, -85);
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('8.5h ↔ 15.5h', 297, -45);

  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#10B981';
  ctx.fillText('HAWAII (21°N)', 297, 30);
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('11h ↔ 13h', 297, 70);

  const pulse = 0.5 + 0.5 * Math.sin(lt * 4);
  circle(297, 105, 8 + pulse * 4, '#10B981');
  K.pill('NEAR EQUATOR: CLOCK SHIFT POINTLESS', 0, 225, 28, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 4. Arizona Scorching Evening Heat: 7 PM Standard vs 8 PM DST Sunset */
export function arizonaEveningHeat(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Blazing Desert Sun
  const flare = Math.sin(lt * 5) * 6;
  circle(0, -145, 76 + flare, '#F97316');
  circle(0, -145, 54, '#FACC15');
  ctx.font = '900 30px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('112°F', 0, -145);

  // Two Evening Sunset Comparison Cards
  rr(-365, -20, 330, 210, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('STANDARD TIME (AZ)', -200, 30);
  ctx.font = '900 38px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('SUNSET 7:30 PM', -200, 95);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('DESERT COOLS EARLIER', -200, 148);

  rr(35, -20, 330, 210, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#F87171';
  ctx.fillText('WITH DST (+1 HR)', 200, 30);
  ctx.font = '900 38px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('SUNSET 8:30 PM', 200, 95);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.fillText('+1 HR SCORCHING SUNLIGHT', 200, 148);

  K.pill('NO EXTRA EVENING HEAT WANTED', 0, 240, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 5. Phoenix AC Grid Load: +1 Hour Sunlight Spikes Cooling Power Bill */
export function phoenixAcLoadChart(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Left: AC Compressor Unit with spinning fan
  rr(-360, -180, 270, 270, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  circle(-225, -60, 82, '#020617');
  ctx.save();
  ctx.translate(-225, -60);
  ctx.rotate(lt * 7);
  for (let b = 0; b < 4; b++) {
    ctx.rotate(Math.PI / 2);
    rr(-10, -70, 20, 60, 8);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
  }
  ctx.restore();
  circle(-225, -60, 16, '#FACC15');
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A/C PEAK LOAD', -225, 54);

  // Right: Evening Kilowatt-Hour Demand Bar Chart
  rr(-45, -180, 415, 270, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  const hours = ['5P', '6P', '7P', '8P', '9P'];
  const vals = [0.65, 0.78, 0.92, 0.98, 0.60];
  for (let i = 0; i < hours.length; i++) {
    const bx = 10 + i * 74;
    const bh = vals[i] * 140;
    const isPeak = i === 3;
    rr(bx, 35 - bh, 46, bh, 8);
    ctx.fillStyle = isPeak ? '#EF4444' : '#38BDF8';
    ctx.fill();
    ctx.font = '800 18px Inter';
    ctx.fillStyle = isPeak ? '#F87171' : '#CBD5E1';
    ctx.fillText(hours[i], bx + 23, 58);
  }
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('PHOENIX COOLING DEMAND', 162, -145);

  K.pill('SAVES MILLIONS IN SUMMER POWER', 0, 200, 30, '#F59E0B', '#020617', 1);

  ctx.restore();
}
