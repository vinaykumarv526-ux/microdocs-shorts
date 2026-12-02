// Datacenter Power Loss Kit: Grid outage fortress, 42U server racks, 0ms flywheel UPS failover, 15s V16 diesel generator, and underground fuel bunker.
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

/** 1. Hurricane Utility Grid Failure vs Hardened Cloud Fortress */
export function gridOutageFortress(x, y, s = 1, lt = 0, blackout = true) {
  panel(x, y, s, blackout ? '#EF4444' : '#38BDF8');

  // Left: City Power Pylon failing under storm
  line([[-330, 190], [-285, -140], [-240, 190]], '#64748B', 8);
  line([[-340, -70], [-230, -70]], '#64748B', 6);
  line([[-325, 20], [-245, 20]], '#64748B', 6);

  // Power line to fortress
  line([[-235, -70], [-40, -70]], blackout ? '#EF4444' : '#FACC15', 8);

  if (blackout) {
    // Severed spark & warning
    const spark = Math.sin(lt * 20) * 8;
    line([[-155, -105], [-130, -70 + spark], [-160, -40]], '#FACC15', 7);
    K.redX(-145, -70, 0.25, 0.95);
    K.pill('UTILITY GRID: OFFLINE', -220, 235, 24, '#EF4444', '#FFFFFF', 1);
  } else {
    K.pill('HURRICANE IMPACT ZONE', -220, 235, 24, '#F59E0B', '#020617', 1);
  }

  // Right: Concrete Cloud Fortress
  rr(-30, -180, 390, 370, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Fortress roof & server windows lit green
  rr(-10, -155, 350, 52, 10);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CLOUD FORTRESS: ONLINE', 165, -129);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const rx = 15 + col * 82;
      const ry = -75 + row * 80;
      rr(rx, ry, 64, 60, 8);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      const blink = Math.sin(lt * 8 + row * 2 + col) > 0;
      circle(rx + 18, ry + 20, 6, '#10B981');
      circle(rx + 42, ry + 20, 6, blink ? '#38BDF8' : '#065F46');
      rr(rx + 12, ry + 36, 40, 10, 4);
      ctx.fillStyle = '#334155';
      ctx.fill();
    }
  }

  K.pill('ISOLATED POWER BUS: 100%', 165, 235, 24, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 2. Server Rack Aisle & Dual Redundant A+B Power Bus */
export function serverRackAisle(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  for (let i = 0; i < 4; i++) {
    const rx = -355 + i * 190;
    rr(rx, -200, 150, 390, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#475569';
    ctx.stroke();

    // 7 server blades per rack
    for (let u = 0; u < 7; u++) {
      const uy = -180 + u * 50;
      rr(rx + 14, uy, 122, 36, 6);
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      const on = Math.sin(lt * 10 + i * 3 + u) > -0.6;
      circle(rx + 30, uy + 18, 5, '#10B981');
      circle(rx + 46, uy + 18, 5, on ? '#38BDF8' : '#1E293B');
      rr(rx + 64, uy + 13, 58, 10, 4);
      ctx.fillStyle = '#334155';
      ctx.fill();
    }
  }

  // Dual Redundant Power Busbars across top & bottom
  line([[-365, -230], [365, -230]], '#F59E0B', 10);
  line([[-365, 220], [365, 220]], '#10B981', 10);
  K.pill('DUAL REDUNDANT BUS A + B · TIER IV', 0, -255, 26, '#F59E0B', '#020617', 1);
  K.pill('ZERO PACKET DROP · ZERO WATT LOSS', 0, 248, 26, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 3. Zero-Millisecond Flywheel & Battery UPS Failover */
export function flywheelUpsFailover(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#FACC15');

  // Left: Utility Input (DEAD)
  rr(-380, -140, 175, 220, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GRID INPUT', -292, -85);
  ctx.font = '900 40px Inter';
  ctx.fillText('0 V', -292, -15);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.fillText('SEVERED', -292, 40);

  // Center: Spinning Kinetic Flywheel + Battery Bank
  circle(0, -30, 145, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Rotating flywheel spokes
  for (let k = 0; k < 6; k++) {
    const a = lt * 8 + (k * TAU) / 6;
    line([[0, -30], [Math.cos(a) * 120, -30 + Math.sin(a) * 120]], '#38BDF8', 8);
  }
  circle(0, -30, 52, '#0F172A');
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('UPS', 0, -40);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('0.0 ms', 0, -12);

  // Active energy flow from UPS -> Server Load
  line([[145, -30], [215, -30]], '#10B981', 12);
  const pulse = (lt * 2) % 1;
  circle(lerp(145, 215, pulse), -30, 11, '#FACC15');

  // Right: Server Load (480V STEADY)
  rr(215, -140, 175, 220, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#10B981';
  ctx.fillText('SERVERS', 302, -85);
  ctx.font = '900 38px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('480 V', 302, -15);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('UNINTERRUPTED', 302, 40);

  K.pill('FLYWHEEL + BATTERY BANK BRIDGE: 0ms GAP', 0, 200, 28, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4. 15-Second V16 Locomotive Diesel Generator Startup */
export function dieselGeneratorRoar(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  const sec = Math.min(15, Math.floor((lt * 3.5) % 18));
  const rpm = sec >= 4 ? 1800 : Math.floor((sec / 4) * 1800);

  // Generator Chassis
  rr(-360, -135, 500, 270, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Exhaust Pipe & Heat Plume
  rr(-310, -240, 56, 105, 10);
  ctx.fillStyle = '#475569';
  ctx.fill();
  const puff = (lt * 2) % 1;
  circle(-282, lerp(-250, -300, puff), 22 + puff * 18, 'rgba(148, 163, 184, 0.35)');

  // 6 Oscillating Engine Pistons
  for (let p = 0; p < 6; p++) {
    const px = -280 + p * 68;
    const py = -55 + Math.sin(lt * 22 + p * 1.1) * 28;
    rr(px - 20, -100, 40, 130, 8);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    rr(px - 14, py, 28, 44, 6);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
  }

  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('2.0 MW V16 DIESEL ENGINE', -110, 85);

  // Right: Startup Timer & Megawatt Meter
  rr(175, -135, 200, 270, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('SPIN-UP TIME', 275, -90);
  ctx.font = '900 46px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText(`T+${sec}s`, 275, -35);

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('OUTPUT LOAD', 275, 35);
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#10B981';
  ctx.fillText(`${rpm} RPM`, 275, 85);

  K.pill('SYNCHRONIZED TRANSFER TO DIESEL: 15 SECONDS', 0, 225, 28, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 5. Subterranean Underground Diesel Fuel Bunker */
export function undergroundFuelBunker(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#10B981');

  // Ground line dividing facility & underground vault
  rr(-380, -240, 760, 120, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#10B981';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SURFACE GENERATOR PAD · 24/7 ONLINE', 0, -180);

  line([[-400, -100], [400, -100]], '#94A3B8', 8);

  // Underground Concrete Bunker
  rr(-370, -75, 740, 260, 22);
  ctx.fillStyle = '#0B132B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  // 3 Massive Subterranean Diesel Tanks
  for (let t = 0; t < 3; t++) {
    const tx = -230 + t * 230;
    rr(tx - 95, -30, 190, 175, 36);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();

    const wave = Math.sin(lt * 3 + t) * 4;
    rr(tx - 85, 25 + wave, 170, 110 - wave, 26);
    ctx.fillStyle = '#D97706';
    ctx.fill();

    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`TANK ${t + 1}`, tx, 5);
    ctx.font = '800 18px Inter';
    ctx.fillStyle = '#FEF08A';
    ctx.fillText('50,000 GAL', tx, 80);

    // Fuel supply pipe up to generator pad
    line([[tx, -30], [tx, -120]], '#F59E0B', 8);
  }

  K.pill('MULTI-DAY UNDERGROUND FUEL RESERVES', 0, 240, 30, '#10B981', '#020617', 1);

  ctx.restore();
}
