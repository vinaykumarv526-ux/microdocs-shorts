// Bridge Closes Rush Hour Kit: Suspension bridge barrier, hydraulic pipe model, backward jam shockwave, GPS spillover, and gridlock topology.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Suspension Bridge Cross-Section with Red Closure Barrier at 5 PM */
export function suspensionBridgeClosureHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // River water at bottom
  rr(-400, 170, 800, 110, 12);
  ctx.fillStyle = '#0369A1';
  ctx.fill();

  // Steel Suspension Towers
  for (const tx of [-180, 180]) {
    rr(tx - 16, -180, 32, 350, 4);
    ctx.fillStyle = '#64748B';
    ctx.fill();
    line([[tx - 16, -100], [tx + 16, -100]], '#94A3B8', 8);
  }

  // Main Catenary Suspension Cables
  ctx.beginPath();
  ctx.moveTo(-390, 40);
  ctx.quadraticCurveTo(-280, -40, -180, -170);
  ctx.quadraticCurveTo(0, 20, 180, -170);
  ctx.quadraticCurveTo(280, -40, 390, 40);
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Vertical hanger cables
  for (let hx = -340; hx <= 340; hx += 45) {
    line([[hx, -40], [hx, 70]], 'rgba(148, 163, 184, 0.5)', 3);
  }

  // Bridge Roadway Deck
  rr(-395, 65, 790, 26, 4);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#CBD5E1';
  ctx.stroke();

  // Red Closure X & Barrier Gate
  K.redX(0, 65, 0.9, 0.95);
  K.pill('5:00 PM PEAK CLOSURE · 100K CARS/DAY', 0, -235, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** Hydraulic Pipe Pressure Analogy & Backward Jam Shockwave */
export function hydraulicShockwaveJam(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Pressurized Highway Pipe Conduit
  rr(-360, -70, 720, 120, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Valve Gate slammed shut on the right
  rr(180, -85, 28, 150, 6);
  ctx.fillStyle = '#EF4444';
  ctx.fill();

  // Backward Shockwave Queue Cars piling up to the left
  const jamWave = (lt * 80) % 60;
  for (let c = 0; c < 7; c++) {
    const cx = 140 - c * 68;
    rr(cx - 24, -22, 48, 30, 8);
    ctx.fillStyle = '#EF4444';
    ctx.fill();
  }

  // Backward Detonation Shockwave Arcs propagating left
  for (let w = 1; w <= 3; w++) {
    const rx = 180 - w * 90 - jamWave;
    ctx.beginPath();
    ctx.arc(rx, -10, 55, Math.PI * 0.65, Math.PI * 1.35);
    ctx.strokeStyle = `rgba(250, 204, 21, ${0.9 / w})`;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  K.tag('VALVE SHUTDOWN', 280, -140, 195, -50, 30, 1);
  K.pill('TRAFFIC DETONATES BACKWARD (SHOCKWAVE)', 0, 190, 36, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** GPS Algorithmic Reroute Flooding Suburban Grid & Trapping Ambulances */
export function gpsSpilloverGridlock(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Blocked Main 6-Lane Highway on left
  rr(-370, -140, 220, 280, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  K.redX(-260, 0, 0.7, 0.95);

  // GPS Detour Arrows spilling into tiny 2-lane side streets on right
  for (let sy = -120; sy <= 120; sy += 80) {
    line([[-150, sy], [340, sy]], '#EF4444', 12);
    // Congestion blocks
    for (let cx = -40; cx <= 280; cx += 65) {
      rr(cx, sy - 10, 34, 20, 4);
      ctx.fillStyle = '#FACC15';
      ctx.fill();
    }
  }

  // Emergency Ambulance Flashing Siren trapped at intersection
  const flash = Math.sin(lt * 16) > 0 ? '#EF4444' : '#38BDF8';
  rr(40, -30, 90, 60, 12);
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = flash;
  ctx.stroke();
  circle(85, -10, 12, flash);

  K.tag('TRAPPED EMERGENCY VEHICLES', 140, -170, 85, -35, 30, 1);
  K.pill('NARROW SIDE STREETS OVERFLOW INSTANTLY', 0, 225, 36, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 20-Mile Metro Paralysis & Single-Point Node Redundancy */
export function metroParalysisMap(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Expanding 20-mile red impact rings
  for (let r = 1; r <= 3; r++) {
    const rad = 60 + r * 65 + Math.sin(lt * 3) * 8;
    circle(0, -30, rad, `rgba(239, 68, 68, ${0.22 / r})`);
    ctx.beginPath();
    ctx.arc(0, -30, rad, 0, TAU);
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Central Bottleneck Bridge Node
  circle(0, -30, 42, '#EF4444');
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('20 MI', 0, -30);

  K.pill('SINGLE POINT OF FAILURE: 20-MILE GRIDLOCK', 0, 200, 36, '#FACC15', '#020617', 1);
  K.pill('STEEL & CONCRETE ARTERIES SUSTAIN CITIES', 0, 255, 30, '#10B981', '#020617', 1);

  ctx.restore();
}
