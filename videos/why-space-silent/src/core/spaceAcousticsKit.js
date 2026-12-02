// Why Space Is Silent Kit: Earth air vs Space vacuum split, longitudinal air molecule collision chain, 1m^3 particle density meter, silent supernova viewport, and acoustic 0 dB flatline.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(x, y, s, strokeColor = '#38BDF8', bg = '#090D1A') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = strokeColor;
  ctx.stroke();
}

/** 1. Earth Acoustic Medium vs Outer Space Zero-Sound Vacuum */
export function earthVsSpaceCompare(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Left: Earth Air (Waves Propagate)
  rr(-385, -220, 360, 380, 20);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EARTH · 1 ATM AIR', -205, -180);

  for (let w = 0; w < 4; w++) {
    const r = ((lt * 90 + w * 40) % 160) + 20;
    ctx.beginPath();
    ctx.arc(-280, -10, r, -0.7, 0.7);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  circle(-280, -10, 24, '#FACC15');
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#10B981';
  ctx.fillText('SOUND TRAVELS', -205, 120);

  // Right: Outer Space Vacuum (Exploding Starship = 0 dB)
  rr(25, -220, 360, 380, 20);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('SPACE · VACUUM', 205, -180);

  // Silent starship burst
  const burstR = 45 + Math.sin(lt * 6) * 8;
  circle(205, -10, burstR, '#EA580C');
  circle(205, -10, burstR * 0.55, '#FACC15');
  K.redX(205, -10, 0.28, 0.9);

  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('0.0 dB · SILENT', 205, 120);

  K.pill('HOLLYWOOD EXPLOSIONS VS REAL PHYSICS', 0, 230, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 2. Air Molecule Longitudinal Collision Chain */
export function moleculeCollisionChain(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Vibrating Speaker Cone on Left
  const vib = Math.sin(lt * 18) * 10;
  rr(-365, -80, 54, 160, 12);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-311, -55);
  ctx.lineTo(-270 + vib, -95);
  ctx.lineTo(-270 + vib, 95);
  ctx.lineTo(-311, 55);
  ctx.closePath();
  ctx.fillStyle = '#FACC15';
  ctx.fill();

  // Rows of colliding air molecules passing longitudinal compression wave
  for (let row = -1; row <= 1; row++) {
    const my = row * 80;
    for (let col = 0; col < 9; col++) {
      const baseX = -210 + col * 62;
      const phase = lt * 12 - col * 0.75;
      const dx = Math.sin(phase) * 18;
      const compressed = Math.cos(phase) > 0.4;
      circle(baseX + dx, my, 18, compressed ? '#FACC15' : '#38BDF8');
    }
  }

  // Receiver Ear / Sensor on Right
  rr(315, -75, 65, 150, 20);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 20px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('EAR', 347, 0);

  K.pill('MOLECULES BUMP NEIGHBORS TO CARRY SOUND', 0, 225, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3. Vacuum Particle Density Comparison (1 m^3 Cube) */
export function vacuumDensityMeter(x, y, s = 1, lt = 0, noPropagate = false) {
  panel(x, y, s, '#F59E0B');

  // Left Cube: Earth Air (2.5 x 10^25 molecules/m3)
  rr(-360, -180, 300, 300, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  for (let i = 0; i < 36; i++) {
    const px = -330 + (i % 6) * 48 + Math.sin(lt * 8 + i) * 6;
    const py = -150 + Math.floor(i / 6) * 44 + Math.cos(lt * 7 + i) * 6;
    circle(px, py, 9, '#38BDF8');
  }
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('AIR: 10²⁵ MOLECULES / m³', -210, 155);

  // Right Cube: Deep Space Vacuum (~3 hydrogen atoms/m3)
  rr(60, -180, 300, 300, 18);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Only 3 lonely drifting hydrogen atoms
  const atoms = [
    [130, -90],
    [285, 35],
    [175, 70],
  ];
  for (let a = 0; a < atoms.length; a++) {
    const [ax, ay] = atoms[a];
    circle(ax + Math.sin(lt * 2 + a) * 10, ay + Math.cos(lt * 1.5 + a) * 8, 10, '#FACC15');
  }
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.fillText('SPACE: ~3 ATOMS / m³', 210, 155);

  K.pill(
    noPropagate ? 'ZERO COLLISIONS = WAVES CANNOT PROPAGATE' : 'NEAR-PERFECT VACUUM: ALMOST ZERO MATTER',
    0,
    235,
    26,
    noPropagate ? '#EF4444' : '#F59E0B',
    noPropagate ? '#FFFFFF' : '#020617',
    1
  );

  ctx.restore();
}

/** 4. Supernova Outside Spaceship Window (Light Yes, Sound Zero) */
export function supernovaSilentWindow(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  // Spacecraft Viewport Frame
  rr(-360, -220, 720, 380, 36);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  // Expanding Supernova Rings outside window
  const pulse = (lt * 0.6) % 1;
  circle(0, -30, 50 + pulse * 130, 'rgba(249, 115, 22, 0.28)');
  circle(0, -30, 82, '#EA580C');
  circle(0, -30, 48, '#FACC15');
  circle(0, -30, 22, '#FFFFFF');

  // Cabin Acoustic Readout Overlay
  K.tag('LIGHT PHOTONS: VISIBLE', -210, -145, -55, -55, 22, 1);
  K.tag('ACOUSTIC LEVEL: 0.0 dB', 200, 95, 60, 10, 22, 1);
  K.pill('SUPERNOVA OUTSIDE WINDOW = DEAD SILENCE', 0, 235, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 5. Acoustic Oscilloscope Flatline (Medium vs Vacuum) */
export function acousticMediumFlatline(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#EF4444');

  // Channel 1: Air Wave Active
  rr(-360, -220, 720, 175, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.beginPath();
  for (let wx = -330; wx <= 330; wx += 8) {
    const wy = -132 + Math.sin(wx * 0.045 - lt * 10) * 42;
    wx === -330 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 6;
  ctx.stroke();
  K.pill('EARTH MEDIUM: SOUND WAVE', -165, -190, 20, '#10B981', '#020617', 1);

  // Channel 2: Space Vacuum Flatline
  rr(-360, -15, 720, 175, 18);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  line([[-330, 72], [330, 72]], '#EF4444', 6);
  K.pill('SPACE VACUUM: 0 Hz FLATLINE', -165, 15, 20, '#EF4444', '#FFFFFF', 1);

  K.pill('NO ONE CAN HEAR YOU SCREAM IN SPACE', 0, 235, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}
