// 911 Find Location Kit: E911 emergency telemetry uplink, landline vs mobile grid, E911/AML protocol activation, 3-tower triangulation, GPS+Wi-Fi+Barometer fusion, high-rise Z-axis floor stack, and dispatch checklist.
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

/** 1. Hook: Mobile 911 Call -> PSAP Dispatcher Radar Pinpoint */
export function e911CallHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Dispatch Radar Grid
  for (const r of [75, 145, 215]) {
    ctx.beginPath();
    ctx.arc(110, 0, r, 0, TAU);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  // Sweeping radar beam
  const ang = lt * 2.4;
  line([[110, 0], [110 + Math.cos(ang) * 215, Math.sin(ang) * 215]], '#38BDF8', 5);
  // Target lock dot
  circle(165, -45, 16, '#EF4444');
  circle(165, -45, 30 + Math.sin(lt * 8) * 6, 'rgba(239,68,68,0.28)');

  // Left: Smartphone dialing 911
  rr(-345, -130, 165, 270, 24);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('911', -262, -20);
  circle(-262, 75, 24, '#10B981');

  // Uplink beam from phone to radar lock
  ctx.setLineDash([12, 8]);
  line([[-175, -20], [150, -45]], '#FACC15', 5);
  ctx.setLineDash([]);

  K.pill('MOBILE EMERGENCY PINPOINT', 0, -255, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 2. Fixed Landline Address vs Moving Mobile Phone */
export function landlineVsMobile(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Left: Fixed Landline -> Copper wire to Database
  rr(-380, -175, 345, 360, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.fillText('LANDLINE', -207, -130);
  rr(-275, -75, 135, 95, 12);
  ctx.fillStyle = '#475569';
  ctx.fill();
  line([[-207, 20], [-207, 90]], '#F59E0B', 8);
  K.pill('FIXED STREET ADDRESS', -207, 130, 22, '#10B981', '#020617', 1);

  // Right: Moving Mobile Phone across grid
  rr(35, -175, 345, 360, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('MOBILE PHONE', 207, -130);

  const mx = 207 + Math.sin(lt * 2.5) * 85;
  const my = -10 + Math.cos(lt * 3.2) * 45;
  rr(mx - 24, my - 40, 48, 80, 10);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  K.pill('CONSTANTLY IN MOTION', 207, 130, 22, '#38BDF8', '#020617', 1);

  K.pill('WHY MOBILE NEEDS DYNAMIC TECH', 0, -255, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3 & 4. Enhanced 911 Protocol & 3-Tower Radio Triangulation */
export function towerTriangulation(x, y, s = 1, lt = 0, showTriangulation = true) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#FACC15');

  const towers = [[-250, -110], [250, -110], [0, 165]];

  if (showTriangulation) {
    // Intersecting timing-advance rings around caller at (25, -15)
    towers.forEach(([tx, ty], i) => {
      const dist = Math.hypot(25 - tx, -15 - ty);
      ctx.beginPath();
      ctx.arc(tx, ty, dist, 0, TAU);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.lineWidth = 4;
      ctx.stroke();
      line([[tx, ty], [25, -15]], '#FACC15', 3);
    });
    // Narrowed city block highlight
    rr(-20, -60, 90, 90, 12);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.35)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    circle(25, -15, 14, '#EF4444');
    K.pill('RADIO PING TRIANGULATION (BLOCK LEVEL)', 0, -255, 30, '#FACC15', '#020617', 1);
  } else {
    // E911 Protocol Trigger handshake from cell tower to phone
    circle(0, -120, 24, '#38BDF8');
    ctx.beginPath();
    ctx.moveTo(-45, 75); ctx.lineTo(0, -120); ctx.lineTo(45, 75);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 8; ctx.stroke();
    for (let r = 1; r <= 3; r++) {
      ctx.beginPath();
      ctx.arc(0, -120, 45 + ((lt * 90 + r * 40) % 130), 0, TAU);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    K.pill('ENHANCED 911 PROTOCOL ACTIVE', 0, 185, 34, '#EF4444', '#FFFFFF', 1);
    K.pill('CARRIER TOWER HANDSHAKE', 0, -255, 34, '#38BDF8', '#020617', 1);
    ctx.restore();
    return;
  }

  // Draw 3 tower masts
  towers.forEach(([tx, ty]) => {
    ctx.beginPath();
    ctx.moveTo(tx - 18, ty + 35);
    ctx.lineTo(tx, ty - 22);
    ctx.lineTo(tx + 18, ty + 35);
    ctx.closePath();
    ctx.fillStyle = '#CBD5E1';
    ctx.fill();
    circle(tx, ty - 26, 10, '#38BDF8');
  });

  ctx.restore();
}

/** 5. Multi-Sensor AML Fusion: GPS + Wi-Fi + Barometer */
export function multiSensorFusion(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  const sensors = [
    { cx: -255, title: 'GPS SATELLITE', metric: 'OUTDOOR X/Y', col: '#38BDF8' },
    { cx: 0, title: 'WI-FI BEACONS', metric: 'INDOOR MESH', col: '#FACC15' },
    { cx: 255, title: 'BAROMETER', metric: 'ALTITUDE Z-AXIS', col: '#10B981' }
  ];

  sensors.forEach((sn) => {
    rr(sn.cx - 115, -165, 230, 175, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = sn.col;
    ctx.stroke();

    ctx.font = '900 22px Inter';
    ctx.fillStyle = sn.col;
    ctx.textAlign = 'center';
    ctx.fillText(sn.title, sn.cx, -110);
    ctx.font = '700 18px Inter';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(sn.metric, sn.cx, -45);

    // Converging beams down to phone
    line([[sn.cx, 12], [0, 115]], sn.col, 6);
  });

  // Phone chip at bottom center receiving fused coordinates
  rr(-135, 115, 270, 95, 16);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('AML PINPOINT LOCK', 0, 163);

  K.pill('MULTI-SENSOR LOCATION FUSION', 0, -255, 32, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 6. High-Rise Barometric Pressure Z-Axis Floor Detection */
export function barometricFloorStack(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // High-rise tower cutaway (left-center)
  rr(-140, -185, 240, 410, 12);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Floor slabs
  for (let f = 0; f < 6; f++) {
    const fy = 165 - f * 62;
    const active = f === 4;
    rr(-122, fy - 24, 204, 48, 6);
    ctx.fillStyle = active ? '#10B981' : '#334155';
    ctx.fill();
    ctx.font = '800 20px Inter';
    ctx.fillStyle = active ? '#020617' : '#CBD5E1';
    ctx.textAlign = 'center';
    ctx.fillText('FLOOR ' + (f * 3 + 2), -20, fy + 2);
  }

  // Right: Barometric pressure hPa gradient gauge
  line([[175, -165], [175, 185]], '#38BDF8', 8);
  const scanY = -83 + Math.sin(lt * 3) * 4;
  circle(175, scanY, 18, '#FACC15');
  K.tag('1011.4 hPa = FLOOR 14', 240, -145, 175, scanY, 22, 1);
  K.tag('Z-AXIS ELEVATION LOCK', -255, -83, -125, -83, 22, 1);
  K.pill('BAROMETER DETECTS EXACT FLOOR', 0, -255, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 7. Actionable Rule: State Exact Address First */
export function dispatchPinpointChecklist(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Dispatcher terminal card
  rr(-335, -165, 670, 345, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '900 38px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.fillText('1. STATE EXACT ADDRESS FIRST', 0, -85);

  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('2. VERIFY CROSS-STREET OR FLOOR #', 0, -10);
  ctx.fillText('3. STAY ON LINE FOR GPS / AML SYNC', 0, 55);

  const pulse = Math.sin(lt * 6) * 0.04 + 1;
  K.pill('FASTEST RESPONDER DISPATCH', 0, 125, 28, '#10B981', '#020617', pulse);
  K.pill('CRITICAL 911 PROTOCOL', 0, -255, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}
