// Total Solar Eclipse Kit: Umbra/penumbra shadow geometry, silvery twilight lux curve, thermal plunge, wildlife clock, Baily's Beads, and corona bloom.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#F59E0B') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1. Sun-Moon-Earth Umbra & Penumbra Cone Geometry */
export function eclipseGeometryHero(x, y, s = 1, lt = 0, isFinal = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#F59E0B');

  // Starfield dots
  for (let i = 0; i < 24; i++) {
    circle(-380 + rnd(i * 3) * 760, -270 + rnd(i * 7) * 540, 2.5, 'rgba(255,255,255,0.45)');
  }

  // Sun (left)
  circle(-290, 0, 95, '#F59E0B');
  circle(-290, 0, 75, '#FACC15');

  // Penumbra cone (wide pale shadow)
  ctx.beginPath();
  ctx.moveTo(-290, -95);
  ctx.lineTo(310, 110);
  ctx.lineTo(310, -110);
  ctx.lineTo(-290, 95);
  ctx.closePath();
  ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.fill();

  // Umbra cone (dark core converging onto Earth)
  const sweep = isFinal ? 0 : Math.sin(lt * 1.4) * 14;
  ctx.beginPath();
  ctx.moveTo(-30, -36 + sweep);
  ctx.lineTo(255, 0 + sweep * 0.4);
  ctx.lineTo(-30, 36 + sweep);
  ctx.closePath();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
  ctx.fill();
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Moon (center-left)
  circle(-30, sweep, 36, '#64748B');
  circle(-36, sweep - 6, 26, '#475569');

  // Earth (right)
  circle(285, 0, 74, '#1D4ED8');
  // Continents accent
  ell(275, -18, 28, 18, '#10B981', 0.3);
  ell(305, 22, 22, 26, '#10B981', -0.2);
  // Moving totality shadow spot on Earth
  circle(214, sweep * 0.4, 14, '#020617');
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  K.tag('UMBRA CORE SHADOW', 70, -145, 110, -10, 24, 1);
  K.tag('TOTALITY ZONE', 250, 160, 214, 15, 24, 1);
  K.pill(isFinal ? 'COSMIC ALIGNMENT: 400:1 RATIO' : 'SUN - MOON - EARTH ALIGNMENT', 0, -255, 32, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 2. Silvery Twilight Horizon & Exponential Lux Plunge */
export function silveryTwilightSky(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // 360-degree horizon band (orange sunset ring around dark zenith)
  const dim = clamp(0.4 + Math.sin(lt * 1.5) * 0.35, 0.1, 0.9);
  rr(-380, -200, 760, 340, 20);
  const grad = ctx.createLinearGradient(0, -200, 0, 140);
  grad.addColorStop(0, '#020617');
  grad.addColorStop(0.65, '#1E293B');
  grad.addColorStop(1, '#EA580C');
  ctx.fillStyle = grad;
  ctx.fill();

  // Landscape silhouette
  ctx.beginPath();
  ctx.moveTo(-380, 140);
  ctx.lineTo(-220, 85);
  ctx.lineTo(-70, 115);
  ctx.lineTo(120, 75);
  ctx.lineTo(280, 110);
  ctx.lineTo(380, 90);
  ctx.lineTo(380, 140);
  ctx.closePath();
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  // Shrinking solar crescent in upper sky
  circle(0, -110, 42, '#FACC15');
  circle(14 - dim * 12, -110, 42, '#020617');

  // Lux meter bar at bottom
  rr(-350, 175, 700, 80, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  const luxW = lerp(640, 45, dim);
  rr(-338, 190, luxW, 50, 10);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SOLAR LUX: ' + Math.round(lerp(100000, 2, dim)) + ' lx', 0, 215);
  K.pill('EERIE SILVERY TWILIGHT', 0, -255, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3. Sudden 10-15°F Temperature Plunge & Eclipse Wind Vectors */
export function thermalDropWind(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Left: Vertical Thermometer dropping
  rr(-310, -170, 76, 360, 38);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  const drop = clamp((lt % 3) / 2.2, 0, 1);
  const mercH = lerp(290, 145, drop);
  rr(-292, 175 - mercH, 40, mercH, 20);
  ctx.fillStyle = drop > 0.5 ? '#38BDF8' : '#F59E0B';
  ctx.fill();
  circle(-272, 185, 42, drop > 0.5 ? '#38BDF8' : '#F59E0B');

  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.fillText('-15°F DROP', -200, -110);
  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('WITHIN MINUTES OF SHADOW', -200, -65);

  // Right/Bottom: Cold Downdraft Wind Streamlines
  for (let w = 0; w < 4; w++) {
    const wy = 15 + w * 48;
    const shift = ((lt * 220 + w * 90) % 420);
    const x1 = -160 + shift;
    const x2 = x1 + 140;
    if (x2 < 380) {
      line([[x1, wy], [x2, wy]], '#38BDF8', 7);
      line([[x2 - 18, wy - 12], [x2, wy]], '#38BDF8', 7);
      line([[x2 - 18, wy + 12], [x2, wy]], '#38BDF8', 7);
    }
  }
  K.pill('ECLIPSE COLD DOWNDRAFT WINDS', 110, 225, 28, '#1E293B', '#BAE6FD', 1);
  K.pill('RAPID THERMAL PLUNGE', 0, -255, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 4. Wildlife Confused Circadian Response */
export function wildlifeCircadianShift(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  const cards = [
    { cx: -255, title: 'CRICKETS', sub: 'CHIRP AT NOON', col: '#10B981' },
    { cx: 0, title: 'BIRDS', sub: 'ROOST IN SILENCE', col: '#38BDF8' },
    { cx: 255, title: 'FLOWERS', sub: 'PETALS CLOSE', col: '#F59E0B' }
  ];

  cards.forEach((c, idx) => {
    rr(c.cx - 115, -170, 230, 380, 20);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = c.col;
    ctx.stroke();

    ctx.font = '900 26px Inter';
    ctx.fillStyle = c.col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.title, c.cx, -120);
    ctx.font = '700 18px Inter';
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(c.sub, c.cx, 165);

    if (idx === 0) {
      // Acoustic chirp wave
      for (let b = -3; b <= 3; b++) {
        const amp = 20 + Math.abs(Math.sin(lt * 10 + b)) * 65;
        rr(c.cx + b * 24 - 6, 15 - amp / 2, 12, amp, 6);
        ctx.fillStyle = '#10B981';
        ctx.fill();
      }
    } else if (idx === 1) {
      // Roosting bird on branch
      line([[c.cx - 80, 65], [c.cx + 80, 65]], '#64748B', 8);
      ell(c.cx, 30, 42, 28, '#38BDF8', -0.2);
      circle(c.cx + 35, 12, 18, '#38BDF8');
      ctx.font = '800 22px Inter';
      ctx.fillStyle = '#94A3B8';
      ctx.fillText('Z z', c.cx + 48, -32 + Math.sin(lt * 3) * 6);
    } else {
      // Flower petals folding shut
      const fold = 0.25 + (Math.sin(lt * 2.5) * 0.5 + 0.5) * 0.6;
      for (let p = -2; p <= 2; p++) {
        ctx.save();
        ctx.translate(c.cx, 65);
        ctx.rotate(p * (0.45 - fold * 0.32));
        ell(0, -52, 18, 46, '#F59E0B', 0);
        ctx.restore();
      }
      line([[c.cx, 65], [c.cx, 130]], '#10B981', 8);
    }
  });

  K.pill('BIOLOGICAL FALSE NIGHTFALL', 0, -255, 34, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 5. Baily's Beads Through Lunar Limb Valleys */
export function bailysBeadsTopography(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#FACC15');

  // Glowing solar photosphere behind lunar limb
  circle(60, 0, 210, '#F59E0B');
  circle(60, 0, 195, '#FEF08A');

  // Jagged Moon limb occluding from left
  ctx.save();
  ctx.beginPath();
  ctx.arc(-45, 0, 215, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.lineTo(-350, 250);
  ctx.lineTo(-350, -250);
  ctx.closePath();
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  // Lunar crater valleys along eastern limb letting sunlight bead through
  const beads = [-115, -45, 22, 88];
  beads.forEach((by, i) => {
    const bx = 165 - Math.abs(by) * 0.28;
    const flicker = 14 + Math.sin(lt * 9 + i * 2) * 5;
    circle(bx, by, flicker * 1.4, 'rgba(250, 204, 21, 0.35)');
    circle(bx, by, flicker * 0.7, '#FFFFFF');
  });
  ctx.restore();

  K.tag("BAILY'S BEADS", -210, -140, 130, -45, 28, 1);
  K.tag('LUNAR CRATER VALLEYS', -220, 140, 135, 88, 24, 1);
  K.pill('SUNLIGHT THROUGH LUNAR VALLEYS', 0, -255, 32, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 6. Totality: Ghostly White Solar Corona Bloom */
export function totalityCoronaBloom(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#FFFFFF');

  // Pitch-black sky + sweeping corona streamers
  for (let i = 0; i < 16; i++) {
    const an = (i / 16) * TAU + lt * 0.08;
    const len = 185 + Math.sin(i * 2.7 + lt * 2) * 55;
    ctx.save();
    ctx.rotate(an);
    const g = ctx.createLinearGradient(90, 0, len, 0);
    g.addColorStop(0, 'rgba(255,255,255,0.85)');
    g.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.beginPath();
    ctx.moveTo(90, -26);
    ctx.lineTo(len, 0);
    ctx.lineTo(90, 26);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  // Chromosphere crimson prominences
  for (const ang of [0.4, 2.5, 4.9]) {
    circle(Math.cos(ang) * 102, Math.sin(ang) * 102, 13, '#EF4444');
  }

  // Pitch-black lunar silhouette
  circle(0, 0, 100, '#020617');
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  K.tag('SOLAR CORONA (2,000,000°F)', -245, -170, -145, -75, 22, 1);
  K.tag('CHROMOSPHERE PROMINENCE', 240, 170, 92, 52, 22, 1);
  K.pill('TOTALITY: CORONA REVEALED', 0, -255, 34, '#FFFFFF', '#020617', 1);

  ctx.restore();
}
