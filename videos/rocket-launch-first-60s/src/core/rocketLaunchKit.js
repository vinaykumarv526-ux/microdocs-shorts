// Rocket Launch First 60s Kit: Orbital vehicle on pad, turbopump propellant flow, 400k gal deluge trench, Mach 1 shock cone, Max Q stress & throttle down.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Orbital Rocket Liftoff & Ignition Telemetry Hero */
export function rocketLiftoffHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Launch Tower Umbilical Arm
  rr(-190, -180, 50, 360, 6);
  ctx.fillStyle = '#334155';
  ctx.fill();
  line([[-140, -80], [-45, -80]], '#94A3B8', 8);

  // Rocket Vehicle Airframe rising slightly with flame vibration
  const vib = Math.sin(lt * 45) * 3;
  const liftY = -20 - (lt * 12) % 40;
  // Payload Fairing Nosecone
  ctx.beginPath();
  ctx.moveTo(vib, liftY - 210);
  ctx.lineTo(vib - 38, liftY - 120);
  ctx.lineTo(vib + 38, liftY - 120);
  ctx.closePath();
  ctx.fillStyle = '#F8FAFC';
  ctx.fill();

  // Main Cylinder Booster Body
  rr(vib - 38, liftY - 120, 76, 220, 4);
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Engine Bell & Exhaust Plume
  ctx.beginPath();
  ctx.moveTo(vib - 26, liftY + 100);
  ctx.lineTo(vib + 26, liftY + 100);
  ctx.lineTo(vib + 42, liftY + 135);
  ctx.lineTo(vib - 42, liftY + 135);
  ctx.closePath();
  ctx.fillStyle = '#334155';
  ctx.fill();

  // Supersonic Exhaust Plume
  const plumeH = 120 + Math.sin(lt * 30) * 25;
  ctx.beginPath();
  ctx.moveTo(vib - 35, liftY + 135);
  ctx.lineTo(vib, liftY + 135 + plumeH);
  ctx.lineTo(vib + 35, liftY + 135);
  ctx.closePath();
  ctx.fillStyle = '#F59E0B';
  ctx.fill();

  K.pill('T+00:00 TO T+00:60 · MAX AERODYNAMIC LOAD', 0, -250, 32, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** Propellant Flow & 400,000-Gallon Water Deluge Trench */
export function propellantAndDelugeDiagram(x, y, s = 1, mode = 'propellant', lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  if (mode === 'propellant') {
    // LOX & Fuel Pressurized Tanks
    rr(-220, -200, 180, 210, 40);
    ctx.fillStyle = '#0284C7';
    ctx.fill();
    ctx.font = '800 28px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('LOX (-183°C)', -130, -95);

    rr(40, -200, 180, 210, 40);
    ctx.fillStyle = '#D97706';
    ctx.fill();
    ctx.fillText('RP-1 FUEL', 130, -95);

    // Turbopump Manifold Pipes downward
    line([[-130, 10], [-40, 100]], '#38BDF8', 18);
    line([[130, 10], [40, 100]], '#F59E0B', 18);

    // Combustion Chamber Nozzle
    circle(0, 120, 56, '#EF4444');
    K.pill('THOUSANDS OF GALLONS PER SECOND', 0, 230, 36, '#F59E0B', '#020617', 1);
  } else {
    // Concrete Flame Trench with Water Deluge Spray
    rr(-360, 60, 720, 140, 16);
    ctx.fillStyle = '#334155';
    ctx.fill();

    // High-pressure water nozzles flooding trench
    const spray = (lt * 80) % 40;
    for (let sx = -260; sx <= 260; sx += 130) {
      line([[sx, -110], [sx, 50]], '#38BDF8', 14);
      circle(sx, 50 + spray * 0.4, 38, 'rgba(56, 189, 248, 0.45)');
    }
    K.pill('400,000 GAL WATER ACOUSTIC DAMPENER', 0, -200, 36, '#38BDF8', '#020617', 1);
    K.pill('ABSORBS 200+ dB SHOCKWAVES AT LIFTOFF', 0, 240, 32, '#10B981', '#020617', 1);
  }

  ctx.restore();
}

/** Mach 1 Condensation Shock Cone & Max Q Structural Stress */
export function machConeAndMaxQ(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Rocket Nosecone rushing upward through dense air
  rr(-45, -180, 90, 260, 18);
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();

  // Prandtl-Glauert Vapor Shock Cone
  ctx.beginPath();
  ctx.moveTo(0, -210);
  ctx.lineTo(-270, 90);
  ctx.lineTo(270, 90);
  ctx.closePath();
  ctx.fillStyle = 'rgba(224, 242, 254, 0.25)';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Max Q Aerodynamic Load Arrows slamming fairing
  const pulse = Math.sin(lt * 12) * 8;
  for (const sx of [-1, 1]) {
    line([[sx * (220 - pulse), -130], [sx * 60, -90]], '#EF4444', 10);
    line([[sx * (240 - pulse), -30], [sx * 60, -10]], '#EF4444', 10);
  }

  K.tag('MACH 1.0 SHOCK CONE (T+30s)', -240, -190, -120, -80, 30, 1);
  K.pill('MAX Q · THROTTLE DOWN TO 65% THRUST', 0, 220, 36, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** Orbital Max Q Clearance Resolution */
export function orbitalAscentResolution(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Green telemetry ascent curve passing Max Q peak
  ctx.beginPath();
  ctx.moveTo(-340, 140);
  ctx.quadraticCurveTo(-80, -140, 340, -80);
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 10;
  ctx.stroke();

  circle(-80, -35, 22, '#FACC15');
  K.tag('MAX Q CLEARED (T+60s)', -100, -150, -80, -35, 32, 1);

  K.pill('THROTTLE BACK TO 100% · SPACE ASCENT', 0, 225, 36, '#10B981', '#020617', 1);

  ctx.restore();
}
