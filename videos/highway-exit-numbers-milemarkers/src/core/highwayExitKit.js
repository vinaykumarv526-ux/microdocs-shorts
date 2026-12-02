// Highway Exit Numbers Kit: Skipping interstate exit gantries, sequential vs milepost comparison, mile marker alignment, state border Mile 0 origin, driver subtraction HUD, and seamless exit insertion.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#10B981') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1. Hook: Interstate Green Gantries Jumping Exit 12 -> Exit 25 */
export function skippingExitSigns(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Perspective highway asphalt
  ctx.beginPath();
  ctx.moveTo(-360, 250);
  ctx.lineTo(-90, -40);
  ctx.lineTo(90, -40);
  ctx.lineTo(360, 250);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  line([[0, -40], [0, 250]], '#FACC15', 6);

  // Left Exit 12 Sign
  rr(-345, -165, 250, 145, 16);
  ctx.fillStyle = '#065F46';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EXIT 12', -220, -92);

  // Right Exit 25 Sign
  rr(95, -165, 250, 145, 16);
  ctx.fillStyle = '#065F46';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.fillText('EXIT 25', 220, -92);

  // Pulsing gap indicator between 12 and 25
  const pulse = Math.sin(lt * 6) * 4;
  K.pill('13-24 SKIPPED?!', 0, -92 + pulse, 28, '#FACC15', '#020617', 1);
  K.pill('HIGHWAY EXIT NUMBER GAP', 0, -255, 34, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 2. Sequential Exit Counting (Debunked) vs Milepost Indexing */
export function sequentialVsMilepost(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Top Row: Sequential Counting (Crossed Out)
  rr(-365, -170, 730, 155, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'left';
  ctx.fillText('OLD SEQUENTIAL COUNT (NO DISTANCE INFO)', -335, -135);
  for (let i = 0; i < 4; i++) {
    rr(-320 + i * 175, -100, 130, 60, 10);
    ctx.fillStyle = '#065F46';
    ctx.fill();
    ctx.font = '900 26px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('EXIT ' + (i + 1), -255 + i * 175, -70);
  }
  K.redX(0, -85, 0.35, 0.95);

  // Bottom Row: Milepost-Based Numbers
  rr(-365, 20, 730, 175, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'left';
  ctx.fillText('US INTERSTATE MILE-MARKER SYSTEM', -335, 58);

  const miles = [4, 12, 25, 31];
  miles.forEach((m, i) => {
    const bx = -320 + i * 175;
    rr(bx, 95, 130, 64, 10);
    ctx.fillStyle = '#065F46';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.font = '900 26px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('EXIT ' + m, bx + 65, 128);
  });

  K.pill('NOT BAD MATH — IT IS MILEAGE', 0, -255, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3 & 4. Mile-Marker Highway Alignment & State Border Mile 0 Origin */
export function mileMarkerAlignment(x, y, s = 1, lt = 0, showBorder = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Horizontal highway ribbon
  rr(-380, -35, 760, 75, 10);
  ctx.fillStyle = '#334155';
  ctx.fill();
  line([[-370, 2], [370, 2]], '#FACC15', 5);

  // State border dashed vertical line at x = -310
  if (showBorder) {
    ctx.setLineDash([12, 10]);
    line([[-310, -180], [-310, 190]], '#F59E0B', 6);
    ctx.setLineDash([]);
    K.pill('STATE BORDER (MILE 0)', -225, -195, 22, '#F59E0B', '#020617', 1);
  }

  // Green vertical milepost signs along road
  const posts = [
    { px: -310, mi: 0, exit: false },
    { px: -170, mi: 5, exit: false },
    { px: -25, mi: 12, exit: true },
    { px: 135, mi: 18, exit: false },
    { px: 280, mi: 25, exit: true }
  ];

  posts.forEach((p) => {
    rr(p.px - 26, 65, 52, 76, 8);
    ctx.fillStyle = '#065F46';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.font = '800 16px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.textAlign = 'center';
    ctx.fillText('MILE', p.px, 88);
    ctx.font = '900 24px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(String(p.mi), p.px, 118);

    if (p.exit) {
      // Off-ramp spur + green Exit sign above
      line([[p.px, -35], [p.px + 35, -100]], '#64748B', 14);
      rr(p.px - 58, -165, 116, 56, 10);
      ctx.fillStyle = '#065F46';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#10B981';
      ctx.stroke();
      ctx.font = '900 24px Inter';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('EXIT ' + p.mi, p.px, -137);
    }
  });

  if (showBorder) {
    // 25-mile span bracket
    line([[-310, 175], [280, 175]], '#38BDF8', 6);
    K.pill('EXACTLY 25 MILES FROM BORDER', 0, 225, 28, '#38BDF8', '#020617', 1);
    K.pill('MILE 0 STARTS AT STATE LINE', 0, -255, 32, '#F59E0B', '#020617', 1);
  } else {
    K.pill('EXIT NUMBER = NEAREST MILEPOST', 0, -255, 32, '#10B981', '#020617', 1);
    K.pill('MATCHES MILEAGE, NOT COUNT', 0, 225, 28, '#1E293B', '#34D399', 1);
  }

  ctx.restore();
}

/** 5. Driver Instant Distance Subtraction HUD */
export function driverDistanceCalc(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Top progress track from Mile 12 to Exit 25
  line([[-310, -85], [310, -85]], '#334155', 16);
  const carX = lerp(-260, 180, clamp((lt % 3) / 2.2, 0, 1));
  line([[-310, -85], [carX, -85]], '#38BDF8', 16);

  // Car marker
  rr(carX - 32, -105, 64, 40, 12);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  const curMi = Math.round(lerp(12, 23, clamp((lt % 3) / 2.2, 0, 1)));
  const remMi = 25 - curMi;

  // Target Exit 25 marker
  rr(240, -145, 120, 60, 10);
  ctx.fillStyle = '#065F46';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT 25', 300, -115);

  // Live subtraction calculation box
  rr(-340, 15, 680, 175, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.font = '900 46px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText(`25 - ${curMi} = ${remMi} MILES LEFT`, 0, 80);
  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('NO GPS REQUIRED — INSTANT MENTAL MATH', 0, 142);

  K.pill('INSTANT DISTANCE CALCULATOR', 0, -255, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 6 & 7. Seamless New Exit Insertion & Giant Highway Odometer Ruler */
export function insertNewExitDemo(x, y, s = 1, lt = 0, rulerMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#FACC15');

  // Highway ribbon
  rr(-380, 20, 760, 80, 12);
  ctx.fillStyle = '#334155';
  ctx.fill();
  line([[-370, 60], [370, 60]], '#FACC15', 5);

  // Existing Exit 12 & Exit 25
  for (const [ex, num] of [[-260, 12], [260, 25]]) {
    rr(ex - 65, -135, 130, 64, 10);
    ctx.fillStyle = '#065F46';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.font = '900 28px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('EXIT ' + num, ex, -103);
    line([[ex, 20], [ex, -70]], '#64748B', 10);
  }

  if (rulerMode) {
    // Giant golden ruler / odometer ticks underneath
    rr(-360, 130, 720, 85, 12);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    for (let tx = -340; tx <= 340; tx += 34) {
      const tall = tx % 68 === 0;
      line([[tx, 130], [tx, tall ? 172 : 155]], '#020617', tall ? 5 : 3);
    }
    K.pill('BUILT-IN INTERSTATE ODOMETER', 0, -255, 34, '#FACC15', '#020617', 1);
  } else {
    // Brand new Exit 18 dropping seamlessly between 12 and 25
    const drop = lerp(-215, -135, clamp((lt % 2.4) / 1.2, 0, 1));
    rr(-75, drop, 150, 68, 12);
    ctx.fillStyle = '#10B981';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#FEF08A';
    ctx.stroke();
    ctx.font = '900 28px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.fillText('NEW: 18', 0, drop + 35);

    K.pill('ZERO SIGN RENUMBERING NEEDED!', 0, 205, 30, '#10B981', '#020617', 1);
    K.pill('SEAMLESS NEW INTERCHANGE', 0, -255, 34, '#FACC15', '#020617', 1);
  }

  ctx.restore();
}
