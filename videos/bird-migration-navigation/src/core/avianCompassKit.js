// Avian Compass Kit: 5,000-mile oceanic flyway arc, multi-sensor guidance HUD, solar & star constellation compass, olfactory coastline map, and cryptochrome quantum retina magnetoreception.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function drawSongbird(bx, by, sc = 1, col = '#38BDF8', wingFlap = 0) {
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(sc, sc);
  // Body
  ell(0, 0, 32, 16, col, -0.2);
  // Head & beak
  circle(28, -10, 11, col);
  ctx.beginPath();
  ctx.moveTo(38, -12);
  ctx.lineTo(50, -8);
  ctx.lineTo(38, -4);
  ctx.closePath();
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  // Wing
  ctx.beginPath();
  ctx.moveTo(-6, -4);
  ctx.lineTo(-22, -32 + wingFlap * 18);
  ctx.lineTo(10, -8);
  ctx.closePath();
  ctx.fillStyle = '#E0F2FE';
  ctx.fill();
  ctx.restore();
}

/** 1 · 5,000-Mile Trans-Oceanic Flyway Globe Arc / Quantum Globe Finale */
export function flywayGlobeHero(x, y, s = 1, lt = 0, mode = 'route') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'quantum' ? '#34D399' : '#38BDF8';
  ctx.stroke();

  // Ocean Globe Sector
  circle(0, 40, 235, '#0C4A6E');
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Continents (North -> South landmasses)
  ell(-135, -75, 85, 55, '#15803D', 0.3);
  ell(125, 130, 80, 65, '#15803D', -0.25);

  if (mode === 'quantum') {
    // Magnetic latitude field arcs across globe
    for (let f = -2; f <= 2; f++) {
      ctx.beginPath();
      ctx.arc(0, 40, 190, Math.PI * (0.85 + f * 0.06), Math.PI * (2.15 - f * 0.06));
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  // 5,000-mile migratory arc across ocean
  ctx.beginPath();
  ctx.moveTo(-150, -90);
  ctx.quadraticCurveTo(35, -195, 145, 115);
  ctx.setLineDash([14, 10]);
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.setLineDash([]);

  // Animated migrating bird along arc
  const t = (lt * 0.45) % 1;
  const mt = 1 - t;
  const bx = mt * mt * (-150) + 2 * mt * t * 35 + t * t * 145;
  const by = mt * mt * (-90) + 2 * mt * t * (-195) + t * t * 115;
  drawSongbird(bx, by, 1.15, '#38BDF8', Math.sin(lt * 14));

  // Precision backyard tree target lock
  circle(145, 115, 22, 'rgba(250, 204, 21, 0.25)');
  circle(145, 115, 9, '#FACC15');

  K.pill(
    mode === 'quantum' ? 'QUANTUM RETINA GLOBAL COMPASS' : '5,000-MILE NONSTOP OCEAN FLYWAY',
    0, -255, 26, mode === 'quantum' ? '#34D399' : '#FACC15', '#020617', 1
  );

  ctx.restore();
}

/** 2 · Avian Multi-Sensor Guidance Suite vs Military GPS/INS */
export function avianGuidanceHud(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Central radar reticle around songbird
  circle(0, 15, 155, '#1E293B');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  drawSongbird(0, 15, 1.5, '#38BDF8', Math.sin(lt * 10));

  const sensors = [
    { x: -255, y: -120, label: 'SOLAR COMPASS', col: '#FACC15' },
    { x: 255, y: -120, label: 'STAR MAPPER', col: '#A855F7' },
    { x: -255, y: 150, label: 'SCENT PLUMES', col: '#10B981' },
    { x: 255, y: 150, label: 'QUANTUM MAG', col: '#38BDF8' },
  ];

  for (let i = 0; i < sensors.length; i++) {
    const sn = sensors[i];
    line([[sn.x * 0.55, sn.y * 0.65], [sn.x * 0.15, sn.y * 0.15 + 15]], sn.col, 4);
    rr(sn.x - 125, sn.y - 42, 250, 84, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = sn.col;
    ctx.stroke();
    ctx.font = '900 22px Inter';
    ctx.fillStyle = sn.col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sn.label, sn.x, sn.y);
  }

  K.pill('4 REDUNDANT BIOLOGICAL GUIDANCE SENSORS', 0, -260, 25, '#38BDF8', '#020617', 1);
  K.pill('ZERO SATELLITES REQUIRED', 0, 260, 26, '#1E293B', '#FACC15', 1);

  ctx.restore();
}

/** 3 · Dual Celestial Compass: Daytime Sun Azimuth + Nighttime Star Constellations */
export function celestialStarCompass(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Left Dial: Daytime Solar Arc
  rr(-395, -210, 375, 420, 22);
  ctx.fillStyle = '#0C4A6E';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-208, 120, 155, Math.PI, TAU);
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 5;
  ctx.setLineDash([10, 8]);
  ctx.stroke();
  ctx.setLineDash([]);
  const sunA = Math.PI + (0.25 + 0.5 * ((Math.sin(lt * 1.5) + 1) / 2)) * Math.PI;
  circle(-208 + Math.cos(sunA) * 155, 120 + Math.sin(sunA) * 155, 28, '#FACC15');
  K.pill('DAY: SOLAR AZIMUTH', -208, 165, 22, '#020617', '#FACC15', 1);

  // Right Dial: Nighttime Polaris Star Rotation
  rr(20, -210, 375, 420, 22);
  ctx.fillStyle = '#1E1B4B';
  ctx.fill();
  // Polaris North Star center
  circle(208, -35, 16, '#FFFFFF');
  for (let r = 0; r < 3; r++) {
    const rad = 52 + r * 42;
    ctx.beginPath();
    ctx.arc(208, -35, rad, lt * 0.4 + r, lt * 0.4 + r + Math.PI * 1.4);
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();
    circle(208 + Math.cos(lt * 0.4 + r) * rad, -35 + Math.sin(lt * 0.4 + r) * rad, 6, '#E9D5FF');
  }
  K.pill('NIGHT: POLARIS STAR MAP', 208, 165, 22, '#020617', '#C084FC', 1);

  K.pill('INTERNAL CLOCK + CELESTIAL NAVIGATION', 0, -260, 26, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4 · Olfactory Coastline Scent Gradient Map */
export function olfactoryCoastlineMap(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Ocean left, Coastline & River delta right
  rr(-395, -220, 790, 440, 20);
  ctx.fillStyle = '#0C4A6E';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(80, -220);
  ctx.quadraticCurveTo(160, -80, 90, 40);
  ctx.quadraticCurveTo(175, 130, 120, 220);
  ctx.lineTo(395, 220);
  ctx.lineTo(395, -220);
  ctx.closePath();
  ctx.fillStyle = '#15803D';
  ctx.fill();

  // River outflow mouth
  ctx.beginPath();
  ctx.moveTo(395, -15);
  ctx.quadraticCurveTo(220, 10, 110, 35);
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 18;
  ctx.stroke();

  // Olfactory scent plumes blowing from coast over ocean
  for (let p = 0; p < 5; p++) {
    const t = (lt * 0.65 + p * 0.2) % 1;
    const px = lerp(110, -290, t);
    const py = -120 + p * 65 + Math.sin(t * 8 + p) * 14;
    const r = 14 + t * 22;
    circle(px, py, r, `rgba(52, 211, 153, ${(1 - t) * 0.6})`);
  }

  drawSongbird(-185, 20, 1.35, '#34D399', Math.sin(lt * 12));

  K.pill('ATMOSPHERIC SCENT GRADIENTS', 0, -260, 27, '#10B981', '#020617', 1);
  K.pill('SMELLS COASTLINES & RIVER DELTAS', 0, 255, 26, '#1E293B', '#A7F3D0', 1);

  ctx.restore();
}

/** 5 · Avian Eye Cryptochrome Quantum Compass (Eye Zoom or Magnetic Field HUD) */
export function cryptochromeRetinaCompass(x, y, s = 1, lt = 0, detail = 'eye') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  if (detail === 'eye') {
    // Avian eyeball cross-section on left
    circle(-165, 0, 150, '#1E293B');
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    // Cornea lens front
    ell(-305, 0, 28, 78, '#BAE6FD');
    // Retina back lining with Cryptochrome protein receptors
    ctx.beginPath();
    ctx.arc(-165, 0, 134, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Zoom callout lines to right Quantum Radical Pair box
    line([[-35, -55], [75, -145]], '#FACC15', 4);
    line([[-35, 55], [75, 145]], '#FACC15', 4);

    rr(75, -155, 310, 310, 24);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#FACC15';
    ctx.stroke();

    // Radical pair entangled electrons spinning
    const spin = lt * 4;
    circle(230 - 55, -20, 28, '#38BDF8');
    circle(230 + 55, -20, 28, '#34D399');
    line([[230 - 55, -20], [230 - 55 + Math.cos(spin) * 35, -20 + Math.sin(spin) * 35]], '#FFFFFF', 5);
    line([[230 + 55, -20], [230 + 55 - Math.cos(spin) * 35, -20 - Math.sin(spin) * 35]], '#FACC15', 5);

    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#FEF08A';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CRYPTOCHROME', 230, 65);
    ctx.fillText('RADICAL PAIR', 230, 98);

    K.pill('QUANTUM COMPASS INSIDE THE RETINA', 0, -260, 26, '#FACC15', '#020617', 1);
  } else {
    // Bird's-eye HUD: literally seeing Earth's magnetic field lines as glowing brightness bands
    rr(-380, -210, 760, 420, 22);
    const sky = ctx.createLinearGradient(0, -210, 0, 210);
    sky.addColorStop(0, '#0F172A');
    sky.addColorStop(0.65, '#1D4ED8');
    sky.addColorStop(1, '#064E3B');
    ctx.fillStyle = sky;
    ctx.fill();

    // Glowing magnetic inclination shadow/light bands overlaid on vision
    for (let i = -3; i <= 3; i++) {
      const xOff = i * 95 + Math.sin(lt * 2) * 18;
      ctx.beginPath();
      ctx.moveTo(xOff, -205);
      ctx.quadraticCurveTo(xOff * 0.4, 0, xOff * 0.8, 205);
      ctx.strokeStyle = i === 0 ? 'rgba(52, 211, 153, 0.85)' : 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = i === 0 ? 18 : 8;
      ctx.stroke();
    }

    K.pill('MAGNETIC NORTH LOCKED', 0, -145, 28, '#34D399', '#020617', 1);
    K.pill('BIRDS LITERALLY SEE MAGNETIC LINES AS LIGHT', 0, 255, 24, '#38BDF8', '#020617', 1);
  }

  ctx.restore();
}
