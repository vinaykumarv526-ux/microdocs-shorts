// Fire Hydrants Sidewalks Kit: Sidewalk spacing radii, iceberg soil-line proportion, dry-barrel closed/open cutaway, frost-line thermal depth, NFPA 291 color flow caps, and pressurized hose stream.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#EF4444') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1. Sidewalk Spacing Plan View: 300-500 ft Hose Coverage Radii */
export function sidewalkSpacingPlan(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Street & Sidewalk corridor
  rr(-380, -35, 760, 145, 8);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  rr(-380, -85, 760, 50, 4);
  ctx.fillStyle = '#475569';
  ctx.fill();
  line([[-360, 38], [360, 38]], '#FACC15', 5);

  // Two hydrants spaced 300 ft apart with overlapping hose coverage circles
  for (const hx of [-210, 210]) {
    const pulse = Math.sin(lt * 4) * 8;
    circle(hx, -60, 145 + pulse, 'rgba(56, 189, 248, 0.14)');
    ctx.beginPath();
    ctx.arc(hx, -60, 145 + pulse, 0, TAU);
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.setLineDash([]);

    circle(hx, -60, 20, '#EF4444');
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
  }

  // Distance bracket
  line([[-210, 165], [210, 165]], '#FACC15', 6);
  K.pill('EVERY 300 - 500 FT ALONG CURB', 0, 215, 28, '#FACC15', '#020617', 1);
  K.pill('OVERLAPPING HOSE COVERAGE', 0, -255, 32, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 2. Tip of the Iceberg Above-Ground vs Underground Proportion */
export function icebergProportionCutaway(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Ground sidewalk line
  rr(-380, -70, 760, 28, 4);
  ctx.fillStyle = '#94A3B8';
  ctx.fill();
  rr(-380, -42, 760, 270, [0, 0, 18, 18]);
  ctx.fillStyle = '#451A03';
  ctx.fill();

  // Small visible red hydrant bonnet above sidewalk (2.5 ft)
  rr(-36, -155, 72, 85, 14);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  circle(0, -162, 22, '#EF4444');

  // Massive underground barrel extending deep (8 ft)
  rr(-42, -42, 84, 220, 8);
  ctx.fillStyle = '#991B1B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F87171';
  ctx.stroke();

  // Horizontal water main pipe at bottom
  rr(-380, 155, 760, 48, 8);
  ctx.fillStyle = '#0284C7';
  ctx.fill();

  // Vertical scale brackets
  line([[115, -165], [115, -70]], '#FACC15', 5);
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'left';
  ctx.fillText('2.5 FT VISIBLE', 135, -115);

  line([[115, -42], [115, 185]], '#38BDF8', 5);
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('8 FT UNDERGROUND', 135, 75);

  K.pill('JUST THE TIP OF AN ICEBERG', 0, -255, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3 & 5. Dry-Barrel Hydrant Cutaway: Closed Empty Barrel vs Open High-Pressure Surge */
export function dryBarrelCutaway(x, y, s = 1, lt = 0, isOpen = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel(isOpen ? '#38BDF8' : '#F59E0B');

  // Soil & pavement cross-section
  rr(-380, -85, 760, 24, 4);
  ctx.fillStyle = '#94A3B8';
  ctx.fill();
  rr(-380, -61, 760, 290, [0, 0, 18, 18]);
  ctx.fillStyle = '#292524';
  ctx.fill();

  // Hydrant outer iron shell
  rr(-54, -185, 108, 365, 14);
  ctx.fillStyle = '#7F1D1D';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Side hose nozzle
  rr(54, -148, 56, 44, 6);
  ctx.fillStyle = '#CBD5E1';
  ctx.fill();

  // Inner barrel chamber
  rr(-34, -165, 68, 330, 8);
  ctx.fillStyle = isOpen ? '#0284C7' : '#0F172A';
  ctx.fill();

  // Horizontal pressurized water main at bottom
  rr(-380, 155, 760, 52, 8);
  ctx.fillStyle = '#0284C7';
  ctx.fill();

  // Operating top nut + internal stem rod + bottom main valve
  const stemDrop = isOpen ? 26 : 0;
  rr(-24, -205, 48, 22, 6);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  line([[0, -185], [0, 145 + stemDrop]], '#E2E8F0', 10);

  // Foot valve disc at bottom
  rr(-46, 138 + stemDrop, 92, 22, 8);
  ctx.fillStyle = isOpen ? '#10B981' : '#EF4444';
  ctx.fill();

  if (isOpen) {
    // Rising water particles + jet blasting out side nozzle
    for (let i = 0; i < 6; i++) {
      const p = (lt * 2 + i * 0.16) % 1;
      circle(0, lerp(140, -130, p), 9, '#7DD3FC');
      circle(lerp(110, 360, p), -126 + Math.sin(p * 4) * 10, 11, '#38BDF8');
    }
    K.tag('VALVE PRESSED OPEN', -235, 145, -52, 165, 22, 1);
    K.pill('1,500+ GPM PRESSURIZED SURGE', 0, -255, 32, '#38BDF8', '#020617', 1);
  } else {
    K.tag('DRY EMPTY BARREL', -240, -10, -40, 10, 22, 1);
    K.tag('BOTTOM MAIN VALVE SEALED', 235, 125, 52, 148, 20, 1);
    K.pill('8-FT DRY BARREL ARCHITECTURE', 0, -255, 32, '#F59E0B', '#020617', 1);
  }

  ctx.restore();
}

/** 4. Frost Line Thermal Gradient Cutaway */
export function frostLineThermalCutaway(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Frozen topsoil zone (20°F)
  rr(-380, -165, 760, 175, [16, 16, 0, 0]);
  ctx.fillStyle = '#0C4A6E';
  ctx.fill();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#BAE6FD';
  ctx.textAlign = 'left';
  ctx.fillText('FROZEN SOIL (20°F)', -345, -105);

  // Dashed Frost Line boundary
  ctx.setLineDash([18, 12]);
  line([[-380, 10], [380, 10]], '#38BDF8', 7);
  ctx.setLineDash([]);
  K.pill('FROST LINE (~5 FT DEEP)', 210, 10, 24, '#38BDF8', '#020617', 1);

  // Warm unfrozen deep earth below (45°F)
  rr(-380, 10, 760, 210, [0, 0, 16, 16]);
  ctx.fillStyle = '#451A03';
  ctx.fill();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#FDBA74';
  ctx.textAlign = 'left';
  ctx.fillText('UNFROZEN EARTH (45°F)', -345, 75);

  // Pressurized water main safe below frost line
  rr(-380, 130, 760, 56, 8);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  // Hydrant stem passing safely down
  rr(-165, -205, 64, 345, 10);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  rr(-150, -165, 34, 285, 6);
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  K.pill('NO WATER IN UPPER BARREL = NO FREEZE', 0, -255, 30, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 6. NFPA 291 Color-Coded Hydrant Top Flow Chart */
export function nfpaColorFlowChart(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  const tiers = [
    { cx: -270, col: '#38BDF8', gpm: '1,500+', lbl: 'BLUE TOP', sub: 'HIGHEST FLOW' },
    { cx: -90, col: '#10B981', gpm: '1,000', lbl: 'GREEN', sub: 'GOOD FLOW' },
    { cx: 90, col: '#F59E0B', gpm: '500+', lbl: 'ORANGE', sub: 'MARGINAL' },
    { cx: 270, col: '#EF4444', gpm: '<500', lbl: 'RED TOP', sub: 'LOW FLOW' }
  ];

  tiers.forEach((t, i) => {
    rr(t.cx - 78, -165, 156, 365, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = t.col;
    ctx.stroke();

    // Hydrant icon with color-coded bonnet top
    rr(t.cx - 32, -55, 64, 115, 10);
    ctx.fillStyle = '#CBD5E1';
    ctx.fill();
    rr(t.cx - 36, -90, 72, 42, [24, 24, 6, 6]);
    ctx.fillStyle = t.col;
    ctx.fill();

    ctx.font = '900 28px Inter';
    ctx.fillStyle = t.col;
    ctx.textAlign = 'center';
    ctx.fillText(t.gpm, t.cx, 105);
    ctx.font = '700 18px Inter';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('GPM', t.cx, 134);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(t.lbl, t.cx, -125);
  });

  K.pill('NFPA 291 FLOW RATE COLOR CODES', 0, -255, 32, '#38BDF8', '#020617', 1);
  K.pill('INSTANT PRESSURE READOUT FOR FIRE CREWS', 0, 245, 26, '#1E293B', '#BAE6FD', 1);

  ctx.restore();
}

/** 7. Instant Life-Saving Curb Power Resolution */
export function fireResponseStream(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Curb Hydrant left
  rr(-310, 20, 84, 160, 14);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  circle(-268, 12, 32, '#38BDF8');

  // Pressurized hose arc
  ctx.beginPath();
  ctx.moveTo(-225, 65);
  ctx.bezierCurveTo(-90, 210, 40, -120, 220, -20);
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 18;
  ctx.stroke();

  // Animated water jet pulses along hose
  for (let i = 0; i < 5; i++) {
    const p = (lt * 1.6 + i * 0.2) % 1;
    const wx = lerp(-220, 220, p);
    const wy = 65 - Math.sin(p * Math.PI) * 95;
    circle(wx, wy, 10, '#FFFFFF');
  }

  // Protected Building Shield right
  rr(220, -110, 145, 270, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'center';
  ctx.fillText('INSTANT', 292, 5);
  ctx.fillText('WATER', 292, 42);

  K.pill('EVERY SECOND COUNTS', 0, -255, 34, '#10B981', '#020617', 1);

  ctx.restore();
}
