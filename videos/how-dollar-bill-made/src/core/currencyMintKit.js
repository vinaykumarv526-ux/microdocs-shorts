// Currency Mint Kit: USD banknote blueprint, wood-pulp vs textile laundry test, 75% cotton / 25% linen blend, red & blue synthetic fibers, 20-ton intaglio press, 3D security ribbon + OVI bell, and 4,000-fold endurance test.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1 · USD Banknote Technical Blueprint / 4,000-Fold Endurance Test */
export function banknoteHeroBlueprint(x, y, s = 1, lt = 0, mode = 'myth') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'endurance' ? '#10B981' : '#34D399';
  ctx.stroke();

  if (mode === 'myth') {
    // Crisp Banknote Blueprint vector
    rr(-330, -145, 660, 280, 14);
    ctx.fillStyle = '#064E3B';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#34D399';
    ctx.stroke();
    rr(-305, -120, 610, 230, 8);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#A7F3D0';
    ctx.stroke();

    circle(0, -5, 76, '#047857');
    ctx.font = '900 58px Inter';
    ctx.fillStyle = '#ECFDF5';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$100', 0, -5);

    // Crossed-out "WOOD PAPER" badge
    K.pill('NOT WOOD PAPER!', 0, 195, 32, '#EF4444', '#FFFFFF', 1);
    K.pill('ENGINEERED SECURITY FABRIC', 0, -245, 28, '#34D399', '#020617', 1);
  } else {
    // 4,000+ Double-Fold Endurance Tester
    const fold = Math.sin(lt * 8) * 18;
    // Left half of folded bill
    ctx.beginPath();
    ctx.moveTo(-280, -40);
    ctx.lineTo(0, -40 + fold);
    ctx.lineTo(0, 100 + fold);
    ctx.lineTo(-280, 100);
    ctx.closePath();
    ctx.fillStyle = '#10B981';
    ctx.fill();
    // Right half flexing
    ctx.beginPath();
    ctx.moveTo(0, -40 + fold);
    ctx.lineTo(280, -40);
    ctx.lineTo(280, 100);
    ctx.lineTo(0, 100 + fold);
    ctx.closePath();
    ctx.fillStyle = '#059669';
    ctx.fill();

    // Crease stress line
    line([[0, -55 + fold], [0, 115 + fold]], '#FACC15', 6);

    ctx.font = '900 62px Inter';
    ctx.fillStyle = '#FACC15';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('4,000+ FOLDS', 0, -175);

    K.pill('ZERO TEAR · DOUBLE-FOLD RATED', 0, 235, 26, '#10B981', '#020617', 1);
  }

  ctx.restore();
}

/** 2 · Washing Machine Durability Test: Wood Pulp Mush vs Currency Fabric */
export function washingMachineTest(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Left: Wood Pulp Paper dissolving in spin cycle
  rr(-380, -195, 355, 390, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  circle(-202, -15, 115, '#0C4A6E');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Dissolving pulp shreds rotating
  for (let i = 0; i < 6; i++) {
    const a = lt * 4 + i * 1.05;
    rr(-202 + Math.cos(a) * 55 - 16, -15 + Math.sin(a) * 55 - 10, 32, 20, 6);
    ctx.fillStyle = '#CBD5E1';
    ctx.fill();
  }
  K.redX(-202, -15, 0.42, 0.9);
  K.pill('WOOD PAPER = MUSH', -202, 145, 24, '#EF4444', '#FFFFFF', 1);

  // Right: Cotton/Linen Currency surviving wash cycle intact
  rr(25, -195, 355, 390, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  circle(202, -15, 115, '#0C4A6E');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.save();
  ctx.translate(202, -15);
  ctx.rotate(Math.sin(lt * 5) * 0.25);
  rr(-72, -36, 144, 72, 8);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$100', 0, 0);
  ctx.restore();

  K.pill('CURRENCY FABRIC = INTACT', 202, 145, 22, '#10B981', '#020617', 1);
  K.pill('LAUNDRY WASH CYCLE TEST', 0, -255, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3 · 75% Cotton / 25% Linen Blend Schematic */
export function cottonLinenBlend(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Proportioned Blend Bar (75% Cotton / 25% Linen)
  rr(-360, -145, 540, 170, [18, 0, 0, 18]);
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();
  rr(180, -145, 180, 170, [0, 18, 18, 0]);
  ctx.fillStyle = '#D97706';
  ctx.fill();

  ctx.font = '900 46px Inter';
  ctx.fillStyle = '#0F172A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('75% COTTON', -90, -60);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 32px Inter';
  ctx.fillText('25% LINEN', 270, -60);

  // Woven fiber grid below
  for (let row = 0; row < 5; row++) {
    const wy = 75 + row * 34;
    line([[-340, wy], [340, wy]], row % 2 === 0 ? '#CBD5E1' : '#F59E0B', 6);
  }
  for (let col = 0; col < 10; col++) {
    const wx = -315 + col * 70;
    line([[wx, 60], [wx, 225]], 'rgba(148, 163, 184, 0.55)', 5);
  }

  K.pill('FLEXIBILITY (COTTON) + STRENGTH (LINEN)', 0, -255, 25, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4 · Red & Blue Synthetic Security Fibers Microscope */
export function securityFiberMicroscope(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Microscope circular field showing beige/green cotton substrate
  circle(0, 15, 225, '#D6D3C4');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Randomly woven red & blue synthetic threads inside substrate
  for (let i = 0; i < 16; i++) {
    const fx = (rnd(i + 1) - 0.5) * 310;
    const fy = 15 + (rnd(i + 20) - 0.5) * 310;
    const ang = rnd(i + 50) * TAU + Math.sin(lt * 2 + i) * 0.05;
    const isRed = i % 2 === 0;
    ctx.beginPath();
    ctx.moveTo(fx - Math.cos(ang) * 28, fy - Math.sin(ang) * 28);
    ctx.quadraticCurveTo(fx + 10, fy - 12, fx + Math.cos(ang) * 28, fy + Math.sin(ang) * 28);
    ctx.strokeStyle = isRed ? '#DC2626' : '#2563EB';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  K.pill('RED & BLUE SYNTHETIC FIBERS WOVEN IN', 0, -260, 26, '#38BDF8', '#020617', 1);
  K.pill('IMPOSSIBLE TO MIMIC WITH INKJET PRINTERS', 0, 265, 24, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 5 · 20-Ton Intaglio Printing Press Embossing Raised Ink */
export function intaglioPressCrossSection(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Top Engraved Steel Cylinder pressing down
  const pressY = -65 + Math.abs(Math.sin(lt * 3)) * 18;
  circle(0, pressY, 125, '#475569');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();
  circle(0, pressY, 45, '#1E293B');

  // Downward 20-ton force arrows
  line([[-175, -180], [-175, -55]], '#F59E0B', 10);
  line([[175, -180], [175, -55]], '#F59E0B', 10);

  // Currency sheet below press with tactile raised ink ridges
  rr(-340, 105, 680, 44, 8);
  ctx.fillStyle = '#D6D3C4';
  ctx.fill();

  for (let r = -240; r <= 240; r += 48) {
    rr(r - 12, 87, 24, 20, 6);
    ctx.fillStyle = '#065F46';
    ctx.fill();
  }

  K.pill('20 TONS OF INTAGLIO PRESSURE', 0, -255, 28, '#F59E0B', '#020617', 1);
  K.pill('RAISED TACTILE INK RIDGES', 0, 225, 28, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 6 · 3D Security Ribbon & Color-Shifting Ink Bell */
export function securityRibbonAndInk(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Banknote surface section
  rr(-360, -185, 720, 360, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#34D399';
  ctx.stroke();

  // Woven 3D Blue Micro-Lens Security Ribbon
  rr(-110, -185, 68, 360, 0);
  ctx.fillStyle = '#1D4ED8';
  ctx.fill();
  const shift = Math.sin(lt * 4) * 18;
  for (let yPos = -140; yPos <= 140; yPos += 65) {
    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#93C5FD';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('100', -76 + shift * 0.4, yPos);
  }

  // Color-shifting OVI Liberty Bell (shifts Copper <-> Emerald Green)
  const isGreen = Math.sin(lt * 3) > 0;
  const bellCol = isGreen ? '#10B981' : '#D97706';
  ctx.beginPath();
  ctx.moveTo(155, -75);
  ctx.quadraticCurveTo(225, -75, 240, 55);
  ctx.lineTo(70, 55);
  ctx.quadraticCurveTo(85, -75, 155, -75);
  ctx.closePath();
  ctx.fillStyle = bellCol;
  ctx.fill();
  circle(155, 68, 16, '#FACC15');

  K.pill('3D MICRO-LENS RIBBON', -160, 235, 24, '#38BDF8', '#020617', 1);
  K.pill('COLOR-SHIFTING INK', 185, 235, 24, bellCol, '#020617', 1);
  K.pill('OPTICAL ANTI-COUNTERFEIT TECH', 0, -255, 27, '#FACC15', '#020617', 1);

  ctx.restore();
}
