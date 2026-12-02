// Hadal Trench Kit: Mariana Trench bathymetry & steel hull crush, 1086-bar hydrothermal environment, snailfish gelatinous anatomy, whale-fall giant amphipods, and anglerfish bioluminescence + vibration sensors.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1 · Mariana Trench Bathymetric Depth Profile / Alien Abyssal Ecosystem */
export function marianaDepthHero(x, y, s = 1, lt = 0, mode = 'crush') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#030712';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'crush' ? '#EF4444' : '#22D3EE';
  ctx.stroke();

  if (mode === 'crush') {
    // V-shaped Mariana Trench bathymetry walls
    ctx.beginPath();
    ctx.moveTo(-400, -220);
    ctx.lineTo(-140, -120);
    ctx.lineTo(-55, 220);
    ctx.lineTo(55, 220);
    ctx.lineTo(140, -120);
    ctx.lineTo(400, -220);
    ctx.lineTo(400, 280);
    ctx.lineTo(-400, 280);
    ctx.closePath();
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    // Depth lines
    for (const [dy, lbl] of [[-170, '2,000 m'], [-40, '6,000 m'], [95, '10,935 m CHALLENGER DEEP']]) {
      line([[-380, dy], [380, dy]], 'rgba(56, 189, 248, 0.25)', 2);
      ctx.font = '800 20px Inter';
      ctx.fillStyle = '#38BDF8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(lbl, -370, dy - 16);
    }

    // Crushed submarine hull in trench center
    const shake = Math.sin(lt * 16) * 2;
    ell(shake, 110, 68, 32, '#64748B');
    line([[-35, 85], [35, 135]], '#EF4444', 6);
    line([[35, 85], [-35, 135]], '#EF4444', 6);
    // Inward pressure arrows
    line([[-135, 110], [-80, 110]], '#EF4444', 8);
    line([[135, 110], [80, 110]], '#EF4444', 8);

    K.pill('1,086 BAR: CRUSHES STEEL SUBS', 0, -255, 28, '#EF4444', '#FFFFFF', 1);
  } else {
    // Alien abyssal ecosystem: glowing hydrothermal chimneys & bioluminescent motes
    for (const [vx, vh] of [[-210, 210], [0, 255], [220, 190]]) {
      ctx.beginPath();
      ctx.moveTo(vx - 55, 240);
      ctx.lineTo(vx - 22, 240 - vh);
      ctx.lineTo(vx + 22, 240 - vh);
      ctx.lineTo(vx + 55, 240);
      ctx.closePath();
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      circle(vx, 240 - vh, 14, '#F97316');
      for (let b = 0; b < 4; b++) {
        const by = 240 - vh - ((lt * 80 + b * 40) % 160);
        circle(vx + Math.sin(by * 0.08) * 14, by, 7, 'rgba(34, 211, 238, 0.7)');
      }
    }
    K.pill('AN ALIEN BIOSPHERE INSIDE OUR OCEAN', 0, -255, 26, '#22D3EE', '#020617', 1);
  }

  ctx.restore();
}

/** 2 · Hadal Extreme Environment: Pressure Gauge, Freezing Dark & Thermal Vents */
export function hadalExtremeEnvironment(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  const cards = [
    { cx: -245, title: 'PRESSURE', val: '15,750 PSI', sub: '1,086x Surface', col: '#EF4444' },
    { cx: 0, title: 'TEMPERATURE', val: '2°C (35°F)', sub: 'Near Freezing', col: '#38BDF8' },
    { cx: 245, title: 'SUNLIGHT', val: '0.00%', sub: 'Pitch Black Void', col: '#A855F7' },
  ];

  for (let i = 0; i < cards.length; i++) {
    const c = cards[i];
    rr(c.cx - 110, -170, 220, 350, 22);
    ctx.fillStyle = '#111827';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = c.col;
    ctx.stroke();

    const pulse = 1 + Math.sin(lt * 5 + i) * 0.06;
    circle(c.cx, -50, 56 * pulse, c.col);
    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.title, c.cx, -140);

    ctx.font = '900 30px Inter';
    ctx.fillStyle = c.col;
    ctx.fillText(c.val, c.cx, 60);

    ctx.font = '600 20px Inter';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(c.sub, c.cx, 115);
  }

  K.pill('HADAL ZONE SURVIVAL PARAMETERS', 0, -255, 28, '#FACC15', '#020617', 1);
  K.pill('ONLY EXTREME EVOLUTION SURVIVES HERE', 0, 250, 26, '#1E293B', '#E2E8F0', 1);

  ctx.restore();
}

/** 3 · Mariana Snailfish Gelatinous Tissue & Flexible Uncalcified Skeleton */
export function marianaSnailfishAnatomy(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F472B6';
  ctx.stroke();

  const swim = Math.sin(lt * 4) * 12;

  // Translucent Gelatinous Outer Body
  ctx.beginPath();
  ctx.ellipse(-40, swim, 230, 105, 0, 0, TAU);
  ctx.fillStyle = 'rgba(244, 114, 182, 0.25)';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#F472B6';
  ctx.stroke();

  // Flowing ribbon tail
  ctx.beginPath();
  ctx.moveTo(175, swim - 45);
  ctx.quadraticCurveTo(300, swim - 25 + Math.sin(lt * 6) * 20, 345, swim);
  ctx.quadraticCurveTo(300, swim + 25 + Math.sin(lt * 6) * 20, 175, swim + 45);
  ctx.closePath();
  ctx.fillStyle = 'rgba(244, 114, 182, 0.35)';
  ctx.fill();

  // Flexible soft cartilage spine (non-brittle, unsealed skull)
  ctx.beginPath();
  ctx.moveTo(-190, swim);
  ctx.quadraticCurveTo(0, swim + Math.sin(lt * 4) * 18, 290, swim);
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 10;
  ctx.setLineDash([14, 10]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Eye & Pectoral Fin
  circle(-185, swim - 20, 14, '#020617');
  ell(-95, swim + 55, 45, 22, 'rgba(244, 114, 182, 0.55)', 0.4);

  K.pill('NO SCALES · GELATINOUS TISSUE', -130, -210, 24, '#F472B6', '#020617', 1);
  K.pill('FLEXIBLE CARTILAGE SPINE', 140, 195, 24, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 4 · Giant Amphipods (Dinner-Plate Scale) + Whale Fall Marine Snow */
export function giantAmphipodScale(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Marine snow particles sinking from above
  for (let i = 0; i < 12; i++) {
    const sx = -350 + i * 64;
    const sy = -240 + ((lt * 70 + i * 55) % 450);
    circle(sx, sy, 4, 'rgba(226, 232, 240, 0.45)');
  }

  // Left: Standard 28 cm Dinner Plate comparison ring
  circle(-180, 10, 130, '#E2E8F0');
  circle(-180, 10, 92, '#CBD5E1');
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#0F172A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DINNER PLATE', -180, -10);
  ctx.fillText('(28 cm / 11 in)', -180, 25);

  // Right: Segmented Giant Deep-Sea Amphipod (Alicella gigantea)
  ctx.save();
  ctx.translate(160, 10);
  for (let segIdx = -3; segIdx <= 3; segIdx++) {
    const sx = segIdx * 28;
    const sy = Math.abs(segIdx) * 8;
    ell(sx, sy, 26, 46 - Math.abs(segIdx) * 5, '#F59E0B', segIdx * 0.08);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#78350F';
    ctx.stroke();
    // Legs
    line([[sx, sy + 35], [sx - 12, sy + 72]], '#FACC15', 4);
  }
  // Antennae
  line([[-105, 10], [-185, -30]], '#FACC15', 4);
  ctx.restore();

  K.pill('GIANT AMPHIPOD: UP TO 34 CM', 160, -210, 24, '#F59E0B', '#020617', 1);
  K.pill('FEEDS ON SINKING WHALE CARCASSES', 0, 245, 26, '#1E293B', '#F8FAFC', 1);

  ctx.restore();
}

/** 5 · Anglerfish Bioluminescent Lure OR Eyeless Pressure-Vibration Sonar */
export function abyssalSensorsAndLure(x, y, s = 1, lt = 0, mode = 'lure') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#030712';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'lure' ? '#22D3EE' : '#A855F7';
  ctx.stroke();

  if (mode === 'lure') {
    // Anglerfish silhouette
    ell(95, 45, 155, 115, '#1E293B');
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#475569';
    ctx.stroke();
    // Open jaw & needle teeth
    ctx.beginPath();
    ctx.moveTo(-45, 55);
    ctx.lineTo(45, 85);
    ctx.lineTo(-35, 125);
    ctx.closePath();
    ctx.fillStyle = '#020617';
    ctx.fill();
    for (let t = 0; t < 4; t++) {
      line([[-30 + t * 18, 62 + t * 5], [-25 + t * 18, 86 + t * 4]], '#F8FAFC', 4);
    }

    // Illicium rod curving forward to glowing bacterial lure (esca)
    ctx.beginPath();
    ctx.moveTo(20, -55);
    ctx.bezierCurveTo(-90, -210, -210, -140, -205, -20);
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 7;
    ctx.stroke();

    const glow = 1 + Math.sin(lt * 7) * 0.16;
    circle(-205, -15, 46 * glow, 'rgba(34, 211, 238, 0.25)');
    circle(-205, -15, 22 * glow, '#22D3EE');
    circle(-205, -15, 10, '#FFFFFF');

    K.pill('BIOLUMINESCENT BACTERIA LURE', -150, -245, 24, '#22D3EE', '#020617', 1);
  } else {
    // Blind abyssal fish / crustacean sensing lateral pressure ripples
    for (let r = 0; r < 4; r++) {
      const rad = 60 + ((lt * 110 + r * 65) % 260);
      const a = clamp(1 - (rad - 60) / 260, 0, 1);
      ctx.beginPath();
      ctx.arc(-200, 0, rad, -Math.PI * 0.35, Math.PI * 0.35);
      ctx.strokeStyle = `rgba(168, 85, 247, ${a.toFixed(2)})`;
      ctx.lineWidth = 5;
      ctx.stroke();
    }

    // Blind creature with crossed-out eye + glowing lateral sensor line
    ell(115, 0, 165, 72, '#334155');
    line([[55, -8], [235, -8]], '#38BDF8', 7);
    for (let p = 0; p < 5; p++) {
      circle(65 + p * 40, -8, 8, '#A855F7');
    }
    K.pill('NO EYES · VIBRATION SENSORS', 110, -195, 24, '#A855F7', '#FFFFFF', 1);
    K.pill('WATER PRESSURE WAVE RADAR', 0, 245, 26, '#1E293B', '#E2E8F0', 1);
  }

  ctx.restore();
}
