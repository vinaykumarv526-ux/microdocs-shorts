// Rumble Strips Explainer Kit: Clean 2D flat architectural vector components for highway civil engineering & acoustic resonance physics.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Highway perspective hero with shoulder milled rumble strip grooves & drifting car */
export function highwayRumbleHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Highway container
  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Dark asphalt roadway
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.moveTo(-400, 280);
  ctx.lineTo(-400, -280);
  ctx.lineTo(400, -280);
  ctx.lineTo(400, 280);
  ctx.closePath();
  ctx.fill();

  // Dashed lane divider lines
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 8;
  const dashOffset = (lt * 350) % 120;
  ctx.setLineDash([60, 60]);
  ctx.lineDashOffset = -dashOffset;
  line([[-120, -280], [-120, 280]], '#FACC15', 8);

  // Solid white fog line (shoulder edge)
  ctx.setLineDash([]);
  line([[140, -280], [140, 280]], '#FFFFFF', 10);

  // Milled Rumble Strip Grooves on Shoulder (Right side of fog line)
  const grooveScroll = (lt * 350) % 70;
  for (let gy = -320 + grooveScroll; gy <= 320; gy += 70) {
    // Milled indentations
    rr(180, gy, 140, 32, 8);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#64748B';
    ctx.stroke();

    // Shadow drop inside groove
    rr(185, gy + 4, 130, 10, 4);
    ctx.fillStyle = '#000000';
    ctx.fill();
  }

  // Vehicle Car Wheel Drifting onto Rumble Strips
  const driftShake = Math.sin(lt * 40) * 8;
  const carX = 130 + driftShake;
  const carY = 60;

  // Car chassis shadow
  rr(carX - 110, carY - 140, 220, 260, 24);
  ctx.fillStyle = 'rgba(2, 6, 23, 0.7)';
  ctx.fill();

  // Vehicle body (aerodynamic sedan profile top-down)
  rr(carX - 90, carY - 130, 180, 240, 28);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#E0F2FE';
  ctx.stroke();

  // Windshield & roof
  rr(carX - 70, carY - 60, 140, 120, 16);
  ctx.fillStyle = '#0369A1';
  ctx.fill();

  // Right tires directly riding over the rumble grooves!
  rr(carX + 80, carY - 110, 36, 75, 10);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  rr(carX + 80, carY + 35, 36, 75, 10);
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  // Vibration sound wave shockwaves around tire
  for (let sw = 1; sw <= 3; sw++) {
    const swR = 40 + sw * 25 + Math.sin(lt * 25) * 6;
    ctx.beginPath();
    ctx.arc(carX + 100, carY + 70, swR, -1.2, 1.2);
    ctx.strokeStyle = `rgba(245, 158, 11, ${0.8 / sw})`;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  K.tag('MILLED SHOULDER GROOVES', 260, -180, 250, -40, 32, 1);
  K.tag('85dB VIBRATIONAL SHOCK', -200, 180, carX - 60, carY, 32, 1);

  ctx.restore();
}

/** Civil Engineering Blueprint: Precise Milled Rumble Strip Cross-Section */
export function rumbleStripBlueprint(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Cross section baseline: Asphalt Pavement Slab
  rr(-380, 20, 760, 220, 12);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  // Cutaway milled grooves in asphalt profile
  const grooveSpecs = [-240, 0, 240];
  grooveSpecs.forEach(gx => {
    // Concave cylindrical cut (0.5 in depth, 7 in width)
    ctx.beginPath();
    ctx.ellipse(gx, 20, 80, 42, 0, 0, Math.PI);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#F59E0B';
    ctx.stroke();

    // Measurement Dimension Arrows
    line([[gx - 80, -20], [gx + 80, -20]], '#38BDF8', 3);
    line([[gx - 80, -30], [gx - 80, -10]], '#38BDF8', 3);
    line([[gx + 80, -30], [gx + 80, -10]], '#38BDF8', 3);
  });

  // Center-to-center spacing bracket (12 in / 300 mm)
  line([[-240, -90], [0, -90]], '#10B981', 3);
  line([[-240, -100], [-240, -80]], '#10B981', 3);
  line([[0, -100], [0, -80]], '#10B981', 3);

  // Depth callout arrow (0.5 in / 13 mm)
  line([[80, 20], [80, 62]], '#EF4444', 3);
  line([[70, 20], [90, 20]], '#EF4444', 3);
  line([[70, 62], [90, 62]], '#EF4444', 3);

  // Dimension labels
  K.pill('WIDTH: 7 INCHES (180mm)', -10, -50, 28, '#38BDF8', '#020617', 1);
  K.pill('SPACING: 12 INCHES (300mm)', -120, -130, 28, '#10B981', '#020617', 1);
  K.pill('DEPTH: 0.5 INCHES (13mm)', 220, 90, 28, '#EF4444', '#FFFFFF', 1);

  K.pill('FEDERAL HIGHWAY ADMINISTRATION (FHWA) SPEC', 0, 200, 36, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** Tire Dynamics & Acoustic Cavity Resonance Physics */
export function tireAcousticResonance(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Heavy Rubber Tire Cross-Section
  const bounceY = Math.sin(lt * 35) * 12;
  const tireY = -30 + bounceY;

  // Rim wheel hub
  circle(0, tireY - 80, 90, '#334155');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Rubber tire profile
  ctx.beginPath();
  ctx.arc(0, tireY - 80, 190, 0.4, 2.74, false);
  ctx.lineWidth = 48;
  ctx.strokeStyle = '#020617';
  ctx.stroke();

  // Tire deep tread blocks
  for (let t = 0.5; t < 2.65; t += 0.22) {
    const tx = Math.cos(t) * 190;
    const ty = tireY - 80 + Math.sin(t) * 190;
    circle(tx, ty, 8, '#64748B');
  }

  // Asphalt road surface & milled groove below
  rr(-380, 110, 760, 140, 12);
  ctx.fillStyle = '#1E293B';
  ctx.fill();

  // Groove drop pocket
  ctx.beginPath();
  ctx.ellipse(0, 110, 100, 45, 0, 0, Math.PI);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Acoustic Cavity Resonance Sound Burst (100 Hz bass drone)
  const pulse = (lt * 15) % 3;
  for (let r = 1; r <= 3; r++) {
    const rad = 60 + r * 35 + pulse * 10;
    ctx.beginPath();
    ctx.arc(0, 110, rad, Math.PI * 1.1, Math.PI * 1.9);
    ctx.strokeStyle = `rgba(239, 68, 68, ${0.9 / r})`;
    ctx.lineWidth = 7;
    ctx.stroke();
  }

  // Callouts
  K.tag('COMPRESSED AIR POP & RESONANCE', -200, 200, 0, 130, 32, 1);
  K.tag('80 - 120 Hz ACOUSTIC DRONE', 200, -160, 80, tireY, 32, 1);
  K.tag('STEERING COLUMN JOLT', -240, -180, -90, tireY - 80, 32, 1);

  ctx.restore();
}

/** Crash Reduction Statistics & Life Saving Resolution */
export function rumbleSafetyStatsDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Central Safety Badge
  circle(0, -60, 150, '#020617');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#10B981';
  ctx.shadowColor = '#34D399';
  ctx.shadowBlur = 24;
  ctx.stroke();

  // Huge -35% to -50% text
  ctx.font = '900 78px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('-35%', 0, -85);

  ctx.font = '700 28px Inter';
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText('FATAL DRIFT CRASHES', 0, -25);

  // Life-saving shield icon / checkmark
  ctx.beginPath();
  ctx.moveTo(-50, 40);
  ctx.lineTo(-12, 75);
  ctx.lineTo(55, 10);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#10B981';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  K.pill('FEDERAL HIGHWAY ADMINISTRATION SAFETY STUDY', 0, 160, 36, '#38BDF8', '#020617', 1);
  K.pill('OVER 2,500 LIVES SAVED ANNUALLY IN THE US', 0, 230, 34, '#10B981', '#020617', 1);

  ctx.restore();
}
