// Pressure Drop Kit: 50% atmospheric pressure collapse, sea-level -> Mount Everest death zone equivalence, 120s hypoxia gauge, 150°F boiling point drop, UV/meteor bombardment, and azure -> indigo sky darkening.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1 · 50% Atmospheric Pressure Drop Dial / Protective Blanket Finale */
export function pressureDropHero(x, y, s = 1, lt = 0, mode = 'drop') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'drop' ? '#EF4444' : '#38BDF8';
  ctx.stroke();

  if (mode === 'drop') {
    // Barometer Pressure Gauge dropping from 101.3 kPa -> 50.6 kPa
    ctx.beginPath();
    ctx.arc(0, 45, 195, Math.PI, TAU);
    ctx.lineWidth = 28;
    ctx.strokeStyle = '#1E293B';
    ctx.stroke();

    // Red danger left half (0.5 atm)
    ctx.beginPath();
    ctx.arc(0, 45, 195, Math.PI, Math.PI * 1.5);
    ctx.lineWidth = 28;
    ctx.strokeStyle = '#EF4444';
    ctx.stroke();

    // Animated needle snapping from right (1.0 atm) to 50% (top center)
    const swing = Math.sin(lt * 5) * 0.04;
    const ang = -Math.PI / 2 + swing;
    line([[0, 45], [Math.cos(ang) * 165, 45 + Math.sin(ang) * 165]], '#FACC15', 10);
    circle(0, 45, 22, '#FACC15');

    ctx.font = '900 58px Inter';
    ctx.fillStyle = '#EF4444';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('-50% PRESSURE', 0, -210);

    ctx.font = '800 32px Inter';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText('101.3 kPa  --->  50.6 kPa', 0, 145);

    K.pill('INSTANT ATMOSPHERIC DECOMPRESSION', 0, 235, 26, '#EF4444', '#FFFFFF', 1);
  } else {
    // Intact Earth surrounded by thick glowing blue atmosphere shield
    circle(0, 0, 175, 'rgba(56, 189, 248, 0.25)');
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();

    circle(0, 0, 118, '#1D4ED8');
    ell(-32, -15, 38, 48, '#10B981', 0.25);
    ell(40, 28, 28, 36, '#10B981', -0.3);

    K.pill('14.7 PSI LIFE-SUPPORT BLANKET', 0, -250, 27, '#38BDF8', '#020617', 1);
    K.pill('OUR ONLY SHIELD AGAINST SPACE', 0, 250, 26, '#10B981', '#020617', 1);
  }

  ctx.restore();
}

/** 2 · Sea Level Collapsing to Mount Everest Death Zone Equivalence */
export function everestEquivalenceChart(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Mountain profile
  ctx.beginPath();
  ctx.moveTo(-360, 210);
  ctx.lineTo(-10, -145);
  ctx.lineTo(260, 210);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();

  // Snow cap summit
  ctx.beginPath();
  ctx.moveTo(-10, -145);
  ctx.lineTo(-85, -65);
  ctx.lineTo(50, -65);
  ctx.closePath();
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();

  // Death zone dashed horizontal line
  line([[-380, -75], [380, -75]], '#EF4444', 5);
  K.pill('EVEREST DEATH ZONE AIR', 195, -135, 22, '#EF4444', '#FFFFFF', 1);

  // Sea level pressure collapsing upward arrow
  const lift = Math.sin(lt * 4) * 10;
  line([[-280, 190], [-280, -55 + lift]], '#FACC15', 10);
  line([[-305, -25 + lift], [-280, -60 + lift]], '#FACC15', 10);
  line([[-255, -25 + lift], [-280, -60 + lift]], '#FACC15', 10);

  K.pill('SEA LEVEL = 18,000+ FT THIN AIR', 0, 255, 26, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 3 · Acute Hypoxia Gauge: 120-Second Unconsciousness Countdown */
export function hypoxiaCountdownGauge(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Left: Alveolar Oxygen Bar dropping
  rr(-335, -160, 230, 350, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  const o2 = clamp(0.45 - Math.abs(Math.sin(lt * 1.4)) * 0.25, 0.12, 0.5);
  const fillH = 330 * o2;
  rr(-325, 180 - fillH, 210, fillH, 14);
  ctx.fillStyle = '#EF4444';
  ctx.fill();

  ctx.font = '900 30px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('O2 INTAKE', -220, -195);
  ctx.fillText('-50%', -220, 10);

  // Right: Brain Hypoxia 2-Minute Countdown Dial
  circle(155, 10, 155, '#1E293B');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  const sweep = ((lt * 0.4) % 1) * TAU;
  ctx.beginPath();
  ctx.arc(155, 10, 132, -Math.PI / 2, -Math.PI / 2 + sweep);
  ctx.lineWidth = 16;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  ctx.font = '900 54px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('2 MIN', 155, -10);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.fillText('ACUTE HYPOXIA', 155, 45);

  K.pill('BRAIN LOSES CONSCIOUSNESS IN 120s', 0, 255, 26, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4 · Low-Pressure Boiling: Water Boils at 150°F (65°C) */
export function lowPressureBoiling(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F97316';
  ctx.stroke();

  // Boiling Flask on Left
  circle(-150, 75, 145, '#1E293B');
  rr(-205, -165, 110, 140, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Water fill inside lower hemisphere
  ctx.beginPath();
  ctx.arc(-150, 75, 132, 0, Math.PI);
  ctx.fillStyle = '#0284C7';
  ctx.fill();

  // Rapid low-pressure vapor bubbles rising
  for (let b = 0; b < 8; b++) {
    const t = (lt * 1.4 + b * 0.13) % 1;
    const bx = -215 + b * 18 + Math.sin(t * 10 + b) * 8;
    const by = lerp(165, -180, t);
    circle(bx, by, 10, 'rgba(186, 230, 253, 0.85)');
  }

  // Right: Boiling Point Drop Thermometer Comparison
  rr(60, -170, 310, 360, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NORMAL: 212°F', 215, -110);

  line([[215, -70], [215, 0]], '#FACC15', 8);

  ctx.font = '900 54px Inter';
  ctx.fillStyle = '#F97316';
  ctx.fillText('150°F', 215, 65);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('NEW BOILING POINT', 215, 125);

  K.pill('COOKING & LIQUID WATER UNSTABLE', 0, 255, 26, '#F97316', '#020617', 1);

  ctx.restore();
}

/** 5 · Depleted Shield: UV/Meteor Bombardment OR Midday Indigo Sky Shift */
export function atmosphereShieldImpact(x, y, s = 1, lt = 0, mode = 'radiation') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = mode === 'indigo' ? '#1E1B4B' : '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'indigo' ? '#818CF8' : '#EF4444';
  ctx.stroke();

  if (mode === 'radiation') {
    // Thin broken shield line
    line([[-380, -110], [380, -110]], 'rgba(56, 189, 248, 0.35)', 6);
    // Ground surface
    rr(-405, 165, 810, 130, [0, 0, 20, 20]);
    ctx.fillStyle = '#451A03';
    ctx.fill();

    // Lethal UV rays & Meteors punching straight down
    for (let i = 0; i < 4; i++) {
      const mx = -270 + i * 180;
      const t = (lt * 1.1 + i * 0.25) % 1;
      const my = lerp(-240, 155, t);
      if (i % 2 === 0) {
        // Meteor fireball
        line([[mx - 20, my - 55], [mx, my]], '#F97316', 10);
        circle(mx, my, 16, '#FACC15');
      } else {
        // UV spike wave
        line([[mx, -240], [mx, 155]], '#A855F7', 7);
        circle(mx, my, 12, '#E9D5FF');
      }
    }

    K.pill('LETHAL UV RADIATION & METEOR STRIKES', 0, -255, 26, '#EF4444', '#FFFFFF', 1);
    K.pill('50% LESS SHIELDING MASS', 0, 230, 26, '#1E293B', '#FCA5A5', 1);
  } else {
    // Split Noon Sky Shift: Azure Blue (100% air) -> Dark Twilight Indigo (50% air)
    rr(-390, -210, 375, 420, 20);
    ctx.fillStyle = '#0284C7';
    ctx.fill();
    circle(-202, -95, 46, '#FEF08A');
    K.pill('100% AIR: AZURE', -202, 145, 24, '#020617', '#38BDF8', 1);

    rr(15, -210, 375, 420, 20);
    ctx.fillStyle = '#1E1B4B';
    ctx.fill();
    circle(202, -95, 46, '#FFFFFF');
    // Visible midday stars in dark indigo sky
    for (let st = 0; st < 8; st++) {
      circle(65 + st * 38, -165 + (st % 3) * 42, 3, '#FFFFFF');
    }
    K.pill('50% AIR: DARK INDIGO', 202, 145, 24, '#020617', '#818CF8', 1);

    K.pill('LESS RAYLEIGH SCATTERING AT NOON', 0, -260, 26, '#818CF8', '#020617', 1);
  }

  ctx.restore();
}
