// Clearing Rail Kit: 1s packet vs 3-day bank lag, 1970s ACH legacy paper-check architecture, ACH batch window queue, Federal Reserve overnight net settlement, fraud/float hold gate, and FedNow instant RTGS rail.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1 · Latency Race: 1-Second Global Message vs 3-Business-Day Bank Transfer */
export function latencyRaceHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Top Lane: Global Text Message (1 second)
  rr(-370, -210, 740, 170, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  line([[-310, -100], [310, -100]], '#334155', 8);
  const msgX = lerp(-300, 300, (lt * 1.3) % 1);
  circle(msgX, -100, 18, '#10B981');
  K.pill('TEXT MESSAGE: 1 SECOND', -135, -165, 24, '#10B981', '#020617', 1);

  // Bottom Lane: Standard Bank Transfer (3 Days / 72 Hours)
  rr(-370, 30, 740, 200, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  line([[-310, 150], [310, 150]], '#334155', 8);
  const bankX = lerp(-300, 60, (lt * 0.2) % 1);
  rr(bankX - 24, 130, 48, 40, 8);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  K.pill('BANK TRANSFER: 3 DAYS (72h)', -110, 80, 24, '#EF4444', '#FFFFFF', 1);

  K.pill('SAME FIBER-OPTIC INTERNET · DIFFERENT RAILS', 0, -265, 24, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 2 · 1970s ACH Architecture / Paper Check Replacement Blueprint */
export function achLegacyTimeline(x, y, s = 1, lt = 0, era = 'ach') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  if (era === 'ach') {
    // 1970s Mainframe Tape Reels representing 50-year-old ACH core
    rr(-320, -180, 640, 340, 24);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();

    for (const rx of [-145, 145]) {
      circle(rx, -20, 92, '#334155');
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#94A3B8';
      ctx.stroke();
      const ang = lt * 2.5;
      line([[rx, -20], [rx + Math.cos(ang) * 75, -20 + Math.sin(ang) * 75]], '#FACC15', 8);
      circle(rx, -20, 20, '#020617');
    }

    K.pill('1972 ACH ARCHITECTURE', 0, 115, 30, '#F59E0B', '#020617', 1);
    K.pill('50-YEAR-OLD BATCH PROTOCOL', 0, 245, 26, '#1E293B', '#E2E8F0', 1);
  } else {
    // Physical Paper Check -> Digital Batch File conversion
    rr(-365, -140, 280, 180, 14);
    ctx.fillStyle = '#E2E8F0';
    ctx.fill();
    line([[-335, -75], [-120, -75]], '#475569', 6);
    line([[-335, -20], [-160, -20]], '#475569', 6);
    K.pill('1970s PAPER CHECK', -225, 100, 22, '#334155', '#FFFFFF', 1);

    // Arrow to NACHA Batch Ledger
    line([[-55, -50], [65, -50]], '#FACC15', 10);
    line([[40, -75], [70, -50]], '#FACC15', 10);
    line([[40, -25], [70, -50]], '#FACC15', 10);

    rr(95, -140, 270, 180, 14);
    ctx.fillStyle = '#064E3B';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.font = '900 32px Inter';
    ctx.fillStyle = '#A7F3D0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NACHA FILE', 230, -50);
    K.pill('DIGITAL CHECK BATCH', 230, 100, 22, '#10B981', '#020617', 1);

    K.pill('BUILT TO DIGITIZE PAPER CHECKS', 0, -250, 28, '#FACC15', '#020617', 1);
  }

  ctx.restore();
}

/** 3 · ACH Batch Processing Windows Queue */
export function achBatchWindowQueue(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Left: Thousands of individual transfers stacking in waiting queue
  rr(-365, -180, 290, 360, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  for (let i = 0; i < 6; i++) {
    const py = 120 - i * 44;
    rr(-335, py, 230, 32, 8);
    ctx.fillStyle = i === 5 ? '#FACC15' : '#38BDF8';
    ctx.fill();
    ctx.font = '800 18px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`TX #${1042 + i} QUEUED`, -220, py + 16);
  }

  // Center Gate: Closed until batch cutoff time
  const gateOpen = Math.sin(lt * 2.5) > 0.4;
  rr(-25, -150, 50, 300, 12);
  ctx.fillStyle = gateOpen ? '#10B981' : '#EF4444';
  ctx.fill();

  // Right: Scheduled Batch Windows (3x Daily)
  const windows = ['8:30 AM BATCH', '1:00 PM BATCH', '5:00 PM BATCH'];
  for (let w = 0; w < 3; w++) {
    const wy = -135 + w * 125;
    rr(85, wy, 285, 85, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = w === 1 ? '#FACC15' : '#64748B';
    ctx.stroke();
    ctx.font = '900 24px Inter';
    ctx.fillStyle = w === 1 ? '#FACC15' : '#CBD5E1';
    ctx.fillText(windows[w], 227, wy + 42);
  }

  K.pill('TRANSFERS BUNDLED INTO GIANT BATCHES', 0, -255, 26, '#FACC15', '#020617', 1);
  K.pill('NO REAL-TIME DISPATCH', 0, 250, 26, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4 · Federal Reserve Overnight Net Settlement Ledger */
export function fedReserveClearingLedger(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Bank A (left) <-> Federal Reserve Clearing House (center) <-> Bank B (right)
  rr(-375, -90, 190, 180, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BANK A', -280, -20);
  ctx.fillStyle = '#EF4444';
  ctx.fillText('DEBIT -$', -280, 25);

  rr(-115, -135, 230, 270, 24);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.fillStyle = '#ECFDF5';
  ctx.fillText('FEDERAL', 0, -45);
  ctx.fillText('RESERVE', 0, -5);
  ctx.font = '700 20px Inter';
  ctx.fillStyle = '#A7F3D0';
  ctx.fillText('NET SETTLEMENT', 0, 45);

  rr(185, -90, 190, 180, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('BANK B', 280, -20);
  ctx.fillStyle = '#10B981';
  ctx.fillText('CREDIT +$', 280, 25);

  // Flowing reserve settlement pulses
  line([[-185, 0], [-115, 0]], '#38BDF8', 6);
  line([[115, 0], [185, 0]], '#10B981', 6);
  const p = (lt * 0.9) % 1;
  circle(lerp(-180, 180, p), 0, 10, '#FACC15');

  K.pill('OVERNIGHT RESERVE VERIFICATION', 0, -255, 27, '#38BDF8', '#020617', 1);
  K.pill('DEBITS & CREDITS CLEARED NEXT DAY', 0, 245, 26, '#1E293B', '#A7F3D0', 1);

  ctx.restore();
}

/** 5 · 3-Day Float Inspection Gate: Fraud Check + Bank Interest Float */
export function fraudFloatGate(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Left: Fraud & Overdraft Scanner
  rr(-375, -185, 355, 370, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  const scanY = -120 + Math.abs(Math.sin(lt * 3)) * 180;
  line([[-335, scanY], [-60, scanY]], '#EF4444', 6);
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FRAUD & NSF', -197, -30);
  ctx.fillText('OVERDRAFT CHECK', -197, 15);
  K.pill('CLAWBACK WINDOW', -197, 130, 22, '#EF4444', '#FFFFFF', 1);

  // Right: Bank Interest Float Vault
  rr(20, -185, 355, 370, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  circle(197, -25, 76, '#D97706');
  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#FEF08A';
  ctx.fillText('+$%', 197, -25);
  K.pill('BANK INTEREST FLOAT', 197, 130, 22, '#FACC15', '#020617', 1);

  K.pill('WHY THE 3-DAY LAG PERSISTS', 0, -255, 28, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 6 · FedNow Real-Time Gross Settlement (RTGS) Instant Rail */
export function fedNowInstantRail(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Direct Express Laser Rail (No batch queue!)
  rr(-360, -90, 170, 180, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SENDER', -275, 0);

  rr(190, -90, 170, 180, 20);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.fillText('INSTANT', 275, -18);
  ctx.fillText('SETTLED', 275, 18);

  // Glowing express rail line
  line([[-185, 0], [185, 0]], '#10B981', 14);
  for (let p = 0; p < 3; p++) {
    const t = (lt * 1.8 + p * 0.33) % 1;
    circle(lerp(-175, 175, t), 0, 14, '#FACC15');
  }

  K.pill('FEDNOW REAL-TIME RAIL: < 5 SECONDS', 0, -225, 28, '#10B981', '#020617', 1);
  K.pill('24 / 7 / 365 FINALITY · ZERO BATCH DELAY', 0, 225, 25, '#38BDF8', '#020617', 1);

  ctx.restore();
}
