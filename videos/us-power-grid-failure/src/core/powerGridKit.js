// US Power Grid Failure Kit: Interconnect schematic, cold-chain failure, water tower drop, hospital backup, and 300-ton transformer.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** US Grid Interconnect Collapse Hero */
export function gridBlackoutHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Simplified Continental US Interconnect Topology Nodes
  const nodes = [
    [-250, -100], [-220, 60], [-80, -110], [0, 30], [180, -110], [240, 40], [100, 130]
  ];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [3, 6], [5, 6], [1, 3]];
  const failIndex = Math.floor((lt * 2.5) % (edges.length + 2));

  edges.forEach(([a, b], idx) => {
    const active = idx > failIndex;
    line([nodes[a], nodes[b]], active ? '#FACC15' : '#334155', active ? 6 : 3);
  });

  nodes.forEach(([nx, ny], idx) => {
    const alive = idx > failIndex;
    circle(nx, ny, 24, alive ? '#FACC15' : '#1E293B');
    ctx.lineWidth = 4;
    ctx.strokeStyle = alive ? '#FFFFFF' : '#EF4444';
    ctx.stroke();
  });

  K.pill('330 MILLION CITIZENS · 0 WATTS', 0, 230, 40, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** Cold Chain Refrigeration & Municipal Water Tower Failure */
export function coldChainAndWaterFailure(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Left: Cold Storage Thermal Rise
  rr(-430, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  K.pill('COLD STORAGE SPOILAGE', -225, -240, 32, '#F59E0B', '#020617', 1);
  // Thermometer
  rr(-250, -120, 50, 240, 25);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  const mercury = 60 + ((lt * 40) % 150);
  rr(-242, 110 - mercury, 34, mercury, 17);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  circle(-225, 115, 38, '#EF4444');
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.fillText('TEMP CLIMBING', -225, 200);

  // Right: Water Pumping Station Draining
  rr(20, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  K.pill('WATER PUMPS: 24H LIMIT', 225, -240, 32, '#38BDF8', '#020617', 1);
  // Water Tank
  rr(125, -130, 200, 210, 24);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  const waterH = Math.max(12, 190 - ((lt * 35) % 180));
  rr(133, 72 - waterH, 184, waterH, 16);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  line([[165, 80], [165, 160]], '#64748B', 10);
  line([[285, 80], [285, 160]], '#64748B', 10);
  ctx.fillStyle = '#EF4444';
  ctx.fillText('DIESEL PUMPS EMPTY', 225, 200);

  ctx.restore();
}

/** Hospital Diesel Fuel & Cell Tower Drain */
export function hospitalAndTelecomDrain(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Left: Hospital Emergency Generator Battery Bar
  rr(-360, -160, 320, 340, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.fillText('+ HOSPITAL', -200, -100);

  // Fuel segments draining
  const activeBars = Math.max(1, 5 - Math.floor((lt * 1.5) % 5));
  for (let b = 0; b < 5; b++) {
    rr(-310, 110 - b * 36, 220, 26, 6);
    ctx.fillStyle = b < activeBars ? (activeBars === 1 ? '#EF4444' : '#10B981') : '#020617';
    ctx.fill();
  }

  // Right: Cell Tower Signal Loss
  rr(40, -160, 320, 340, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  // Tower triangle
  line([[200, -100], [130, 130]], '#94A3B8', 8);
  line([[200, -100], [270, 130]], '#94A3B8', 8);
  line([[160, 30], [240, 30]], '#94A3B8', 6);
  circle(200, -110, 18, '#EF4444');
  K.redX(200, -110, 0.5, 1);

  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('NO CELLULAR NETWORK', 200, 155);

  K.pill('CRITICAL BACKUP POWER DEPLETION', 0, 240, 36, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 300-Ton High-Voltage Step-Up Transformer Blueprint */
export function highVoltageTransformerBlueprint(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Heavy Steel Transformer Tank
  rr(-220, -40, 440, 210, 18);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Cooling Fins
  for (let fx = -190; fx <= 190; fx += 38) {
    line([[fx, -25], [fx, 155]], '#1E293B', 14);
  }

  // High-Voltage Ceramic Bushings (Top)
  for (const bx of [-120, 0, 120]) {
    rr(bx - 18, -170, 36, 130, 8);
    ctx.fillStyle = '#B45309';
    ctx.fill();
    line([[bx - 24, -135], [bx + 24, -135]], '#FDE68A', 5);
    line([[bx - 24, -100], [bx + 24, -100]], '#FDE68A', 5);
  }

  K.tag('300-TON CUSTOM COILS', -220, -210, -120, -120, 32, 1);
  K.pill('LEAD TIME: 12 TO 24 MONTHS PER UNIT', 0, 235, 36, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 60 Hz Stabilized Grid Frequency Resolution */
export function gridHeartbeatOscilloscope(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  rr(-360, -170, 720, 280, 20);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  // Clean 60 Hz AC Sine Wave
  ctx.beginPath();
  for (let wx = -340; wx <= 340; wx += 8) {
    const wy = -30 + Math.sin(wx * 0.035 - lt * 10) * 95;
    if (wx === -340) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 8;
  ctx.stroke();

  K.pill('60.00 Hz GRID SYNCHRONIZATION', 0, 180, 42, '#10B981', '#020617', 1);
  K.pill('THE FRAGILE HEARTBEAT OF MODERN SOCIETY', 0, 245, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}
