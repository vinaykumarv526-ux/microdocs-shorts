// QR Code Kit: 21x21 QR scanner hero, 1994 Denso auto-parts conveyor, Finder & Alignment geometry, Binary encoder, and 30% Reed-Solomon recovery.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(x, y, s, strokeColor = '#38BDF8') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = strokeColor;
  ctx.stroke();
}

function drawFinderSquare(cx, cy, cell, fill = '#0F172A', accent = '#0F172A') {
  rr(cx - 3.5 * cell, cy - 3.5 * cell, 7 * cell, 7 * cell, 4);
  ctx.fillStyle = accent;
  ctx.fill();
  rr(cx - 2.5 * cell, cy - 2.5 * cell, 5 * cell, 5 * cell, 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  rr(cx - 1.5 * cell, cy - 1.5 * cell, 3 * cell, 3 * cell, 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawQrMatrix(ox, oy, size, opts = {}) {
  const N = 21;
  const cell = size / N;
  const x0 = ox - size / 2;
  const y0 = oy - size / 2;

  // White quiet zone card
  rr(x0 - 18, y0 - 18, size + 36, size + 36, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  const inFinder = (r, c) =>
    (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8);
  const inAlign = (r, c) => r >= 13 && r <= 17 && c >= 13 && c <= 17;

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (inFinder(r, c) || inAlign(r, c)) continue;
      // Timing strips
      const isTiming = (r === 6 || c === 6);
      const dark = isTiming ? ((r + c) % 2 === 0) : rnd(r * 31 + c * 17 + 5) > 0.48;
      if (dark) {
        ctx.fillStyle = opts.dimData ? '#94A3B8' : '#0F172A';
        ctx.fillRect(x0 + c * cell, y0 + r * cell, cell + 0.5, cell + 0.5);
      }
    }
  }

  // 3 Corner Finder Patterns
  const fCol = opts.highlightFinders ? '#EF4444' : '#0F172A';
  drawFinderSquare(x0 + 3.5 * cell, y0 + 3.5 * cell, cell, fCol, fCol);
  drawFinderSquare(x0 + (N - 3.5) * cell, y0 + 3.5 * cell, cell, fCol, fCol);
  drawFinderSquare(x0 + 3.5 * cell, y0 + (N - 3.5) * cell, cell, fCol, fCol);

  // Alignment Pattern (5x5 at bottom-right)
  const aCol = opts.highlightAlign ? '#F59E0B' : '#0F172A';
  const ax = x0 + 15.5 * cell;
  const ay = y0 + 15.5 * cell;
  rr(ax - 2.5 * cell, ay - 2.5 * cell, 5 * cell, 5 * cell, 3);
  ctx.fillStyle = aCol;
  ctx.fill();
  rr(ax - 1.5 * cell, ay - 1.5 * cell, 3 * cell, 3 * cell, 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  rr(ax - 0.5 * cell, ay - 0.5 * cell, cell, cell, 1);
  ctx.fillStyle = aCol;
  ctx.fill();
}

/** 1. QR Scanner Hero: Instant laser scan & 0.4s URL decode */
export function qrScannerHero(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  drawQrMatrix(-150, 0, 336);

  // Sweeping laser scan beam across QR matrix
  const sy = -170 + ((lt * 220) % 340);
  line([[-340, sy], [40, sy]], '#38BDF8', 8);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
  ctx.fillRect(-340, sy - 22, 380, 22);

  // Right: Instant Decode Readout
  line([[40, 0], [105, 0]], '#10B981', 8);
  rr(105, -145, 285, 290, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#10B981';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAMERA LOCKED', 247, -95);

  ctx.font = '900 48px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('0.4s', 247, -25);

  rr(130, 30, 235, 62, 12);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('HTTPS://LINK.IO', 247, 61);

  ctx.restore();
}

/** 2. 1994 Japan Auto-Parts Origin (Denso Wave Conveyor) */
export function densoFactoryOrigin(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  // Conveyor Belt Track
  rr(-380, 60, 760, 90, 45);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  for (let r = -330; r <= 330; r += 110) {
    circle(r, 105, 26, '#475569');
    circle(r, 105, 10, '#94A3B8');
  }

  // Moving Auto-Part Crate with 2D QR Tag
  const cx = -280 + ((lt * 160) % 560);
  rr(cx - 85, -75, 170, 130, 14);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  drawQrMatrix(cx, -10, 74);

  // Overhead Scanner Arch & Laser Cone
  rr(-70, -245, 140, 56, 12);
  ctx.fillStyle = '#0B132B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 18px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1994 SCANNER', 0, -217);

  ctx.beginPath();
  ctx.moveTo(-25, -189);
  ctx.lineTo(25, -189);
  ctx.lineTo(95, 55);
  ctx.lineTo(-95, 55);
  ctx.closePath();
  ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.fill();

  K.pill('DENSO WAVE · QUICK RESPONSE (1994)', 0, 225, 30, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 3. Finder Squares & Alignment Perspective Geometry */
export function finderAndAlignmentMap(x, y, s = 1, lt = 0, mode = 'finder') {
  const isFinder = mode === 'finder';
  panel(x, y, s, isFinder ? '#EF4444' : '#F59E0B');

  drawQrMatrix(0, -10, 360, {
    dimData: true,
    highlightFinders: isFinder,
    highlightAlign: !isFinder,
  });

  if (isFinder) {
    // 3 Corner Orientation Callouts
    K.tag('POSITION 1', -290, -205, -135, -145, 22, 1);
    K.tag('POSITION 2', 290, -205, 135, -145, 22, 1);
    K.tag('POSITION 3', -290, 185, -135, 125, 22, 1);
    K.pill('3 CORNER SQUARES LOCK ORIENTATION & ANGLE', 0, 250, 26, '#EF4444', '#FFFFFF', 1);
  } else {
    // Alignment Marker & Perspective Grid Warp Correction
    const pulse = Math.sin(lt * 6) * 10;
    circle(95, 85, 64 + pulse, 'rgba(245, 158, 11, 0.25)');
    K.tag('ALIGNMENT MARKER', 285, 160, 115, 95, 22, 1);
    K.pill('CORRECTS LENS TILT & PERSPECTIVE WARP', 0, 250, 26, '#F59E0B', '#020617', 1);
  }

  ctx.restore();
}

/** 4. Binary 1s & 0s Grid Encoder */
export function binaryGridEncoder(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  const cols = 6, rows = 6, cell = 58;
  const gx0 = -345, gy0 = -175;
  const bits = [1, 0, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bit = bits[r * cols + c];
      const bx = gx0 + c * cell;
      const by = gy0 + r * cell;
      rr(bx + 2, by + 2, cell - 4, cell - 4, 6);
      ctx.fillStyle = bit ? '#020617' : '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();

      ctx.font = '900 22px Inter';
      ctx.fillStyle = bit ? '#38BDF8' : '#020617';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(bit), bx + cell / 2, by + cell / 2);
    }
  }

  // Arrow -> Binary Stream -> Text Characters
  line([[25, 0], [105, 0]], '#FACC15', 10);
  line([[85, -20], [110, 0], [85, 20]], '#FACC15', 10);

  rr(125, -170, 260, 340, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('BINARY STREAM', 255, -125);
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('01001000', 255, -65);
  ctx.fillText('01010100', 255, -15);
  ctx.fillText('01010100', 255, 35);

  rr(155, 78, 200, 62, 12);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 30px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('"HTTP"', 255, 109);

  K.pill('BLACK = 1 · WHITE = 0 · 8-BIT BYTES', 0, 240, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Reed-Solomon 30% Damage Recovery Matrix */
export function reedSolomonRecovery(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#10B981');

  drawQrMatrix(-140, -10, 336);

  // Diagonal 30% Torn / Dirty Damage Mask over right third of QR
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-45, -185);
  ctx.lineTo(42, -185);
  ctx.lineTo(42, 165);
  ctx.lineTo(-95, 165);
  ctx.lineTo(-60, 10);
  ctx.closePath();
  ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FCA5A5';
  ctx.stroke();
  ctx.restore();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('30%', -20, -25);
  ctx.font = '800 18px Inter';
  ctx.fillText('TORN', -20, 10);

  // Right: Reed-Solomon Parity Reconstruction Panel
  rr(95, -165, 295, 310, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('REED-SOLOMON ECC', 242, -115);

  const bars = [
    ['DATA BLOCKS', 0.7, '#38BDF8'],
    ['PARITY BACKUP', 0.3, '#FACC15'],
    ['INTEGRITY', 1.0, '#10B981'],
  ];
  for (let i = 0; i < bars.length; i++) {
    const [lbl, frac, col] = bars[i];
    const by = -65 + i * 70;
    ctx.font = '700 17px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.textAlign = 'left';
    ctx.fillText(lbl, 120, by);
    rr(120, by + 16, 245, 22, 6);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    rr(120, by + 16, 245 * frac, 22, 6);
    ctx.fillStyle = col;
    ctx.fill();
  }

  K.pill('ERROR CORRECTION LEVEL H: 100% RECOVERED', 0, 235, 28, '#10B981', '#020617', 1);

  ctx.restore();
}
