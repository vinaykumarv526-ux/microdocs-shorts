// Airport Luggage Sorting Kit: Subterranean terminal cutaway, high-speed DCV roller coaster, 10-digit IATA barcode tag, 360-degree optical laser tunnel, diverter arm + EDS CT scanner, and robotic gate loader.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#38BDF8') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1 & 2. Terminal Subterranean Cutaway & High-Speed Conveyor Roller Coaster */
export function terminalSubterraneanCutaway(x, y, s = 1, lt = 0, speedView = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Ground line dividing Terminal Check-In vs Subterranean Basement
  line([[-390, -40], [390, -40]], '#94A3B8', 6);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'left';
  ctx.fillText('TERMINAL CHECK-IN', -365, -62);
  ctx.fillText('SUBTERRANEAN BHS TUNNELS', -365, -12);

  if (!speedView) {
    // Check-in counter (left top)
    rr(-340, -140, 140, 95, 10);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.font = '800 20px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('COUNTER', -270, -92);

    // Airplane silhouette (right top)
    rr(180, -145, 175, 52, 24);
    ctx.fillStyle = '#E2E8F0';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(295, -145); ctx.lineTo(340, -190); ctx.lineTo(355, -145);
    ctx.fill();

    // Underground serpentine track connecting drop chute -> plane lift
    const pts = [[-270, -40], [-270, 85], [-60, 85], [40, 175], [265, 175], [265, -40]];
    line(pts, '#475569', 26);
    line(pts, '#38BDF8', 6);

    // Animated suitcase traveling path
    const t = (lt * 0.45) % 1;
    const segIdx = Math.min(4, Math.floor(t * 5));
    const local = (t * 5) - segIdx;
    const bx = lerp(pts[segIdx][0], pts[segIdx + 1][0], local);
    const by = lerp(pts[segIdx][1], pts[segIdx + 1][1], local);
    rr(bx - 22, by - 16, 44, 32, 6);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    K.pill('CHECK-IN TO CARGO HOLD', 0, -255, 34, '#38BDF8', '#020617', 1);
  } else {
    // High-speed banked conveyor roller coaster tracks
    for (let row = 0; row < 3; row++) {
      const ry = 40 + row * 72;
      line([[-360, ry], [360, ry - 35]], '#334155', 22);
      line([[-360, ry], [360, ry - 35]], '#F59E0B', 4);
      const bx = lerp(-340, 340, (lt * (0.9 + row * 0.2) + row * 0.3) % 1);
      const by = lerp(ry, ry - 35, (bx + 360) / 720);
      rr(bx - 26, by - 22, 52, 34, 8);
      ctx.fillStyle = row === 1 ? '#10B981' : '#38BDF8';
      ctx.fill();
    }
    K.pill('MILES OF HIGH-SPEED TRACKS', 0, 240, 30, '#1E293B', '#FACC15', 1);
    K.pill('UNDERGROUND ROLLER COASTER', 0, -255, 32, '#F59E0B', '#020617', 1);
  }

  ctx.restore();
}

/** 3. 10-Digit IATA License Plate Barcode Tag */
export function iataBagTagSchematic(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#FACC15');

  // Printed Thermal Bag Tag Card
  rr(-245, -180, 490, 355, 16);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  // Header flight code
  rr(-245, -180, 490, 75, [16, 16, 0, 0]);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.font = '900 42px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JFK ➔ LAX · UA 412', 0, -142);

  // 10-digit barcode bars
  for (let i = 0; i < 34; i++) {
    const bw = rnd(i * 11) > 0.45 ? 8 : 4;
    rr(-195 + i * 11.5, -75, bw, 130, 1);
    ctx.fillStyle = '#020617';
    ctx.fill();
  }

  // Sweeping red laser read line
  const scanY = -70 + (Math.sin(lt * 5) * 0.5 + 0.5) * 120;
  line([[-215, scanY], [215, scanY]], '#EF4444', 5);

  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('0016 849201', 0, 92);
  ctx.font = '700 20px Inter';
  ctx.fillStyle = '#475569';
  ctx.fillText('10-DIGIT IATA LICENSE PLATE ID', 0, 138);

  K.pill('ENCODED 10-DIGIT BARCODE', 0, -255, 34, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4. 360-Degree 6-Angle Optical Laser Scanner Tunnel */
export function opticalLaserTunnel(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Conveyor base
  rr(-380, 95, 760, 45, 10);
  ctx.fillStyle = '#334155';
  ctx.fill();

  // Hexagonal 360° Scanner Portal Frame
  ctx.beginPath();
  ctx.moveTo(-140, -165);
  ctx.lineTo(140, -165);
  ctx.lineTo(205, -20);
  ctx.lineTo(140, 125);
  ctx.lineTo(-140, 125);
  ctx.lineTo(-205, -20);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // 6 Laser Emitter Nodes shooting red/cyan beams onto suitcase
  const emitters = [[-130, -155], [130, -155], [-195, -20], [195, -20], [-115, 85], [115, 85]];
  const bagX = Math.sin(lt * 4) * 35;
  emitters.forEach(([ex, ey], i) => {
    circle(ex, ey, 11, '#EF4444');
    line([[ex, ey], [bagX, -15]], i % 2 === 0 ? 'rgba(239,68,68,0.75)' : 'rgba(56,189,248,0.75)', 4);
  });

  // Suitcase inside tunnel
  rr(bagX - 58, -65, 116, 90, 14);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FEF08A';
  ctx.stroke();

  K.pill('30 MPH · 6-ANGLE LASER SCAN', 0, 215, 32, '#EF4444', '#FFFFFF', 1);
  K.pill('360° OPTICAL BARCODE TUNNEL', 0, -255, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Pneumatic Pusher Arm + EDS Explosive CT Scanner */
export function diverterAndEDS(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Main horizontal track + angled spur track
  rr(-380, -120, 760, 70, 10);
  ctx.fillStyle = '#334155';
  ctx.fill();

  line([[-40, -50], [120, 120]], '#475569', 64);

  // Pneumatic Diverter Pusher Arm swinging
  const kick = clamp(Math.sin(lt * 4) * 0.5 + 0.5, 0, 1);
  ctx.save();
  ctx.translate(-95, -125);
  ctx.rotate(kick * 0.65);
  rr(-12, 0, 24, 95, 8);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.restore();

  // Suitcase diverted onto spur into EDS CT X-Ray machine
  const p = (lt * 0.7) % 1;
  const sx = lerp(-240, 140, p);
  const sy = p < 0.45 ? -85 : lerp(-85, 115, (p - 0.45) / 0.55);
  rr(sx - 28, sy - 20, 56, 40, 8);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  // EDS Explosive Detection Scanner Box (bottom right)
  rr(95, 45, 250, 155, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'center';
  ctx.fillText('EDS CT', 220, 105);
  ctx.fillText('SCANNER', 220, 140);

  K.tag('PNEUMATIC PUSHER ARM', -220, -185, -95, -120, 22, 1);
  K.pill('AUTOMATED DIVERT & SCREENING', 0, -255, 32, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 6 & 7. Robotic Destination Loader & 99%+ Delivery Accuracy Gauge */
export function roboticGateLoader(x, y, s = 1, lt = 0, summary = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  if (!summary) {
    // Overhead sortation chute
    rr(-330, -165, 350, 65, 12);
    ctx.fillStyle = '#334155';
    ctx.fill();
    // Robotic arm dropping bag into Gate B12 cart
    const drop = (lt * 0.8) % 1;
    const by = lerp(-100, 75, drop);
    rr(-32, by, 64, 46, 8);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();

    // Baggage Cart labeled FLIGHT UA412
    rr(-120, 105, 240, 100, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.font = '900 24px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('GATE B12 CART', 0, 155);

    // Aircraft cargo bay right
    rr(175, -20, 195, 210, 20);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#34D399';
    ctx.fillText('CARGO', 272, 65);
    ctx.fillText('HOLD', 272, 100);

    K.pill('ROBOTIC DESTINATION SORTATION', 0, -255, 32, '#38BDF8', '#020617', 1);
  } else {
    // 99%+ Radial Reliability Arc
    circle(0, 15, 175, '#1E293B');
    ctx.beginPath();
    ctx.arc(0, 15, 175, -Math.PI / 2, -Math.PI / 2 + TAU * 0.99);
    ctx.lineWidth = 24;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();

    ctx.font = '900 84px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('99%+', 0, 5);
    ctx.font = '800 24px Inter';
    ctx.fillStyle = '#34D399';
    ctx.fillText('ON-TIME ARRIVAL', 0, 68);
    K.pill('AUTOMATED BAGGAGE PRECISION', 0, -255, 32, '#10B981', '#020617', 1);
  }

  ctx.restore();
}
