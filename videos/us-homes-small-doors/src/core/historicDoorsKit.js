// Historic US Homes Small Doors Kit: Baseboard hatch elevation, milk delivery pass-through cutaway, thermal airlock seal, coal/laundry chutes, and appliance era timeline.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#F59E0B') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1. Interior Architectural Elevation: Miniature Baseboard Hatch */
export function baseboardDoorElevation(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#F59E0B');

  // Cream plaster wall + hardwood floor
  rr(-380, -210, 760, 350, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  rr(-380, 140, 760, 95, [0, 0, 14, 14]);
  ctx.fillStyle = '#78350F';
  ctx.fill();
  // Baseboard molding
  rr(-380, 100, 760, 40, 4);
  ctx.fillStyle = '#D97706';
  ctx.fill();

  // Miniature framed hatch door at floor level
  rr(-115, -65, 230, 195, 8);
  ctx.fillStyle = '#92400E';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Inner wood panel + brass latch
  rr(-85, -35, 170, 135, 4);
  ctx.fillStyle = '#B45309';
  ctx.fill();
  circle(60, 32, 10, '#FACC15');

  // Architectural dimension callouts
  line([[-165, -65], [-165, 130]], '#38BDF8', 4);
  line([[-180, -65], [-150, -65]], '#38BDF8', 4);
  line([[-180, 130], [-150, 130]], '#38BDF8', 4);
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'right';
  ctx.fillText('14 IN', -180, 35);

  const pulse = Math.sin(lt * 4) * 5;
  ctx.beginPath();
  ctx.arc(0, 32, 130 + pulse, 0, TAU);
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();

  K.tag('BRASS LATCH', 235, -30, 70, 30, 24, 1);
  K.pill('FLOOR-LEVEL WALL HATCH', 0, -255, 34, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 2. Myth-Busting Blueprint: Not for Pets or Fairies */
export function mythBustingHatch(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Blueprint grid
  for (let gx = -360; gx <= 360; gx += 60) line([[gx, -200], [gx, 200]], 'rgba(56,189,248,0.14)', 2);
  for (let gy = -200; gy <= 200; gy += 50) line([[-360, gy], [360, gy]], 'rgba(56,189,248,0.14)', 2);

  // Two debunked myth boxes
  rr(-360, -145, 320, 290, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.fillText('SECRET PET DOOR', -200, 105);
  // Stylized cat silhouette
  circle(-200, -10, 42, '#475569');
  ctx.beginPath();
  ctx.moveTo(-235, -32); ctx.lineTo(-225, -70); ctx.lineTo(-200, -45);
  ctx.moveTo(-165, -32); ctx.lineTo(-175, -70); ctx.lineTo(-200, -45);
  ctx.fillStyle = '#475569';
  ctx.fill();
  K.redX(-200, -15, 0.42, 0.95);

  rr(40, -145, 320, 290, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('FAIRY / ELF DOOR', 200, 105);
  // Pointed arch silhouette
  rr(165, -65, 70, 110, [35, 35, 4, 4]);
  ctx.fillStyle = '#475569';
  ctx.fill();
  K.redX(200, -15, 0.42, 0.95);

  K.pill('1920s ARCHITECTURAL UTILITY', 0, 240, 32, '#10B981', '#020617', 1);
  K.pill('MYTHS DEBUNKED', 0, -255, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 3 & 4. Exterior Brick Wall Milk Chute Cutaway (Blueprint or Live Delivery) */
export function milkDoorCrossSection(x, y, s = 1, lt = 0, mode = 'blueprint') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Labels: OUTSIDE vs KITCHEN
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'center';
  ctx.fillText('OUTSIDE PORCH', -250, -185);
  ctx.fillStyle = '#FACC15';
  ctx.fillText('KITCHEN INSIDE', 250, -185);

  // Exterior brick wall column in center
  rr(-110, -195, 220, 410, 10);
  ctx.fillStyle = '#7F1D1D';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F87171';
  ctx.stroke();

  // Insulated galvanized steel pass-through chamber
  rr(-120, -45, 240, 165, 12);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Outer door swinging open during delivery
  const openAmt = mode === 'delivery' ? 0.55 + Math.sin(lt * 3) * 0.25 : 0.15;
  ctx.save();
  ctx.translate(-120, -45);
  ctx.rotate(-openAmt);
  rr(-14, 0, 14, 165, 4);
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();
  ctx.restore();

  // Inner kitchen door (closed)
  rr(120, -45, 14, 165, 4);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();

  // Glass milk bottles inside compartment
  const slideX = mode === 'delivery' ? lerp(-220, -40, clamp((lt % 2.4) / 1.4, 0, 1)) : -35;
  for (const bx of [slideX, slideX + 55]) {
    rr(bx - 16, 20, 32, 82, 8);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    rr(bx - 10, 2, 20, 20, 4);
    ctx.fillStyle = '#BAE6FD';
    ctx.fill();
  }

  K.tag('INSULATED STEEL BOX', 0, -110, 0, -45, 22, 1);
  K.pill(mode === 'delivery' ? 'MILKMAN LOADS FRESH BOTTLES' : 'EXTERIOR-FACING MILK CHUTE', 0, -255, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Thermal Airlock Seal: Freezing Blizzard Outside vs Warm Kitchen */
export function thermalWallSeal(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Left: Snowing 15°F Exterior
  rr(-380, -195, 360, 400, 18);
  ctx.fillStyle = '#0C4A6E';
  ctx.fill();
  for (let i = 0; i < 14; i++) {
    const sy = -170 + ((lt * 70 + i * 47) % 350);
    const sx = -350 + rnd(i * 5) * 300;
    circle(sx, sy, 5, '#E0F2FE');
  }
  ctx.font = '900 42px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.textAlign = 'center';
  ctx.fillText('15°F SNOW', -200, -125);

  // Right: Warm 70°F Kitchen
  rr(20, -195, 360, 400, 18);
  ctx.fillStyle = '#451A03';
  ctx.fill();
  ctx.font = '900 42px Inter';
  ctx.fillStyle = '#FDBA74';
  ctx.fillText('70°F KITCHEN', 200, -125);

  // Wall barrier + airlock compartment
  rr(-45, -195, 90, 400, 8);
  ctx.fillStyle = '#334155';
  ctx.fill();
  rr(-70, -15, 140, 130, 10);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Inner latch open, outer latch sealed
  rr(-76, -15, 14, 130, 4);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.save();
  ctx.translate(70, -15);
  ctx.rotate(0.65);
  rr(0, 0, 14, 130, 4);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ctx.restore();

  // Milk bottle retrieved inside
  rr(135, 35, 36, 86, 8);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  K.pill('ZERO COLD AIR DRAFT', 0, 240, 32, '#10B981', '#020617', 1);
  K.pill('DOUBLE-DOOR THERMAL AIRLOCK', 0, -255, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 6. Coal Chute & Laundry Chute Basement Cutaway */
export function coalLaundryChutes(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#F59E0B');

  // Main floor line
  line([[-380, -30], [380, -30]], '#94A3B8', 8);
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'left';
  ctx.fillText('GROUND FLOOR', -365, -55);
  ctx.fillText('BASEMENT FURNACE ROOM', -365, 225);

  // Left: Angled Cast-Iron Coal Chute -> Coal Bin & Furnace
  ctx.beginPath();
  ctx.moveTo(-360, -120);
  ctx.lineTo(-140, 95);
  ctx.lineTo(-175, 125);
  ctx.lineTo(-360, -60);
  ctx.closePath();
  ctx.fillStyle = '#475569';
  ctx.fill();

  // Coal lumps sliding down chute
  for (let c = 0; c < 4; c++) {
    const p = (lt * 0.9 + c * 0.25) % 1;
    circle(lerp(-340, -165, p), lerp(-90, 90, p), 12, '#020617');
  }

  // Furnace box
  rr(-140, 50, 130, 145, 14);
  ctx.fillStyle = '#7F1D1D';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  circle(-75, 135, 24, '#F97316');

  // Right: Vertical Laundry Chute -> Basement Hamper
  rr(185, -170, 95, 290, 8);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  const dropY = lerp(-145, 135, (lt * 0.8) % 1);
  rr(205, dropY, 55, 36, 10);
  ctx.fillStyle = '#E0F2FE';
  ctx.fill();

  // Hamper basket
  rr(165, 125, 135, 70, 10);
  ctx.fillStyle = '#B45309';
  ctx.fill();

  K.tag('COAL CHUTE', -260, -160, -250, -70, 24, 1);
  K.tag('LAUNDRY SHAFT', 235, -195, 235, -155, 24, 1);
  K.pill('BASEMENT UTILITY CHUTES', 0, -255, 34, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 7. Era Timeline: 1920s Home Delivery -> Modern Refrigeration */
export function eraTimelineComparison(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Timeline axis
  line([[-330, 40], [330, 40]], '#64748B', 8);
  circle(-210, 40, 22, '#F59E0B');
  circle(210, 40, 22, '#38BDF8');

  // Left: 1920s Icebox & Milk Door
  rr(-360, -180, 300, 185, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.fillText('1920s ERA', -210, -135);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('ICEBOX + DAILY', -210, -75);
  ctx.fillText('MILK DELIVERY DOOR', -210, -40);

  // Right: Modern Fridge + Supermarket
  rr(60, -180, 300, 185, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('MODERN ERA', 210, -135);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('ELECTRIC FRIDGE +', 210, -75);
  ctx.fillText('GROCERY STORES', 210, -40);

  K.pill('ARCHITECTURAL TIME CAPSULE', 0, 175, 34, '#10B981', '#020617', 1);
  K.pill('BEFORE MODERN REFRIGERATION', 0, -255, 32, '#F59E0B', '#020617', 1);

  ctx.restore();
}
