// Aurora Kit: Arctic aurora curtains, solar wind CME battle, dipole magnetosphere polar funnel, 100km altitude collisions, and O2/N2 photon emissions.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1 · Arctic Aurora Curtain Hero / Magnetic Shield Finale */
export function arcticAuroraHero(x, y, s = 1, lt = 0, mode = 'curtain') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#070B19';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'shield' ? '#38BDF8' : '#10B981';
  ctx.stroke();

  // Starfield
  for (let i = 0; i < 24; i++) {
    const sx = (rnd(i + 1) - 0.5) * 780;
    const sy = -280 + rnd(i + 30) * 320;
    circle(sx, sy, 2 + (i % 2), 'rgba(255,255,255,0.65)');
  }

  if (mode === 'curtain') {
    // Undulating emerald & violet auroral ribbons
    for (let r = 0; r < 14; r++) {
      const rx = -340 + r * 52;
      const wave = Math.sin(lt * 2.8 + r * 0.55) * 35;
      const topY = -220 + Math.cos(lt * 2 + r * 0.4) * 20;
      const grad = ctx.createLinearGradient(rx, topY, rx, 95 + wave);
      grad.addColorStop(0, 'rgba(168, 85, 247, 0.85)');
      grad.addColorStop(0.45, 'rgba(16, 185, 129, 0.9)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
      ctx.beginPath();
      ctx.moveTo(rx - 18, 95 + wave);
      ctx.lineTo(rx - 8, topY);
      ctx.lineTo(rx + 26, topY + 12);
      ctx.lineTo(rx + 18, 95 + wave);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }
    // Snowy Arctic mountain horizon silhouette
    ctx.beginPath();
    ctx.moveTo(-410, 290);
    ctx.lineTo(-410, 175);
    ctx.lineTo(-240, 95);
    ctx.lineTo(-70, 180);
    ctx.lineTo(110, 75);
    ctx.lineTo(275, 170);
    ctx.lineTo(410, 110);
    ctx.lineTo(410, 290);
    ctx.closePath();
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    K.pill('EMERALD & VIOLET AURORA RIBBONS', 0, 250, 26, '#020617', '#34D399', 1);
  } else {
    // Shield mode: Earth protected inside glowing magnetosphere deflecting CME
    circle(80, 0, 95, '#1D4ED8');
    // Continents
    ell(55, -20, 32, 42, '#10B981', 0.4);
    ell(115, 25, 24, 30, '#10B981', -0.3);

    // Glowing magnetic bow shock shield
    ctx.beginPath();
    ctx.arc(80, 0, 185, Math.PI * 0.55, Math.PI * 1.45);
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();

    // Solar flare particles deflecting around bow shock
    for (let p = 0; p < 8; p++) {
      const t = (lt * 0.9 + p * 0.125) % 1;
      const py = (p - 3.5) * 52;
      const px = lerp(-390, -105, t);
      const deflect = t > 0.7 ? (py >= 0 ? 1 : -1) * (t - 0.7) * 260 : 0;
      circle(px, py + deflect, 8, '#F59E0B');
    }
    K.pill('MAGNETOSPHERE DEFLECTS SOLAR STORMS', 0, 250, 26, '#38BDF8', '#020617', 1);
  }

  ctx.restore();
}

/** 2 · Cosmic Battle: Sun vs Earth Magnetic Bow Shock */
export function solarMagnetosphereBattle(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Left: Blazing Sun edge
  circle(-360, 0, 170, '#F59E0B');
  circle(-360, 0, 145, '#FACC15');
  K.pill('THE SUN', -310, -230, 24, '#F59E0B', '#020617', 1);

  // Right: Earth + Magnetic Shield
  circle(210, 0, 74, '#2563EB');
  ell(195, -15, 25, 32, '#10B981', 0.2);
  // Dipole field loops
  for (const r of [125, 165]) {
    ctx.beginPath();
    ctx.ellipse(210, 0, r * 0.85, r, 0, 0, TAU);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // Bow shock front
  ctx.beginPath();
  ctx.arc(210, 0, 195, Math.PI * 0.62, Math.PI * 1.38);
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Incoming plasma bolts
  for (let i = 0; i < 6; i++) {
    const t = (lt * 1.1 + i * 0.16) % 1;
    const bx = lerp(-180, 12, t);
    const by = (i - 2.5) * 48;
    line([[bx - 28, by], [bx, by]], '#FACC15', 6);
  }

  K.pill('EARTH MAGNETIC SHIELD', 195, -230, 24, '#38BDF8', '#020617', 1);
  K.pill('BOW SHOCK STANDOFF', 0, 255, 28, '#1E293B', '#F8FAFC', 1);

  ctx.restore();
}

/** 3 · Solar Wind: Charged Protons & Electrons Stream */
export function solarWindStream(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Sun flare corona left
  circle(-320, 0, 130, '#EA580C');
  circle(-320, 0, 105, '#FACC15');

  // High-speed plasma stream lanes
  for (let lane = -2; lane <= 2; lane++) {
    const ly = lane * 75;
    line([[-180, ly], [370, ly]], 'rgba(245, 158, 11, 0.22)', 4);
    for (let k = 0; k < 3; k++) {
      const t = (lt * 1.4 + k * 0.33 + Math.abs(lane) * 0.1) % 1;
      const px = lerp(-175, 360, t);
      const isProton = (lane + k) % 2 === 0;
      circle(px, ly, 18, isProton ? '#EF4444' : '#38BDF8');
      ctx.font = '900 18px Inter';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isProton ? 'p+' : 'e-', px, ly);
    }
  }

  K.pill('SOLAR WIND: 400 - 800 KM/S PLASMA', 0, -255, 28, '#FACC15', '#020617', 1);
  K.pill('CHARGED PROTONS (p+) & ELECTRONS (e-)', 0, 255, 26, '#1E293B', '#E2E8F0', 1);

  ctx.restore();
}

/** 4 · Magnetosphere Polar Cusp Funneling Particles to N/S Poles */
export function polarCuspFunnel(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#090D16';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Central Earth globe
  circle(0, 0, 115, '#1D4ED8');
  ell(-25, -10, 42, 55, '#10B981', 0.25);
  ell(45, 20, 28, 36, '#10B981', -0.4);

  // Glowing Auroral Ovals at North and South Magnetic Poles
  ell(0, -102, 58, 16, '#34D399');
  ell(0, 102, 58, 16, '#A855F7');

  // Dipole Field Lines channeling particles into poles
  for (const side of [-1, 1]) {
    for (const spread of [160, 270]) {
      ctx.beginPath();
      ctx.moveTo(0, -102);
      ctx.bezierCurveTo(side * spread, -230, side * spread, 230, 0, 102);
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    // Animated particles sliding down field curves into North Pole
    const t = (lt * 0.85 + (side > 0 ? 0.5 : 0)) % 1;
    const mt = 1 - t;
    const px = mt * mt * (side * 240) + 2 * mt * t * (side * 120) + t * t * 0;
    const py = mt * mt * 0 + 2 * mt * t * (-210) + t * t * (-102);
    circle(px, py, 10, '#FACC15');

    // South pole particle
    const pyS = mt * mt * 0 + 2 * mt * t * 210 + t * t * 102;
    circle(px, pyS, 10, '#FACC15');
  }

  K.pill('NORTH AURORAL OVAL', 0, -255, 26, '#34D399', '#020617', 1);
  K.pill('SOUTH AURORAL OVAL', 0, 255, 26, '#A855F7', '#FFFFFF', 1);

  ctx.restore();
}

/** 5 · 70-Mile Atmospheric Collision Layer & O2/N2 Photon Emission */
export function atmosphericEmissionDiagram(x, y, s = 1, lt = 0, focus = 'collision') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = focus === 'photons' ? '#A855F7' : '#34D399';
  ctx.stroke();

  if (focus === 'collision') {
    // Vertical Altitude Cross-Section (0 to 150+ miles)
    rr(-370, -240, 740, 150, 16);
    ctx.fillStyle = '#090D16';
    ctx.fill();
    rr(-370, -80, 740, 190, 16);
    ctx.fillStyle = '#1E1B4B';
    ctx.fill();
    rr(-370, 120, 740, 120, 16);
    ctx.fillStyle = '#0F172A';
    ctx.fill();

    // Target O2 & N2 atoms in 70-mile collision zone
    for (let i = 0; i < 5; i++) {
      const ax = -220 + i * 110;
      const ay = 15 + (i % 2 === 0 ? -25 : 25);
      const isO = i % 2 === 0;
      circle(ax, ay, 30, isO ? '#10B981' : '#8B5CF6');
      ctx.font = '900 22px Inter';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isO ? 'O2' : 'N2', ax, ay);

      // Incoming energetic solar electron slamming from top
      const t = (lt * 1.2 + i * 0.2) % 1;
      const ey = lerp(-225, ay - 32, t);
      circle(ax, ey, 8, '#FACC15');
    }

    K.pill('70 MILES UP: COLLISION ZONE', 0, -265, 28, '#38BDF8', '#020617', 1);
    K.pill('EARTH SURFACE (0 MI)', 0, 180, 24, '#334155', '#CBD5E1', 1);
  } else {
    // Dual Atomic Emission Panels: Oxygen Emerald vs Nitrogen Violet
    // Left: Oxygen Atom (557.7 nm Green)
    rr(-380, -220, 355, 440, 22);
    ctx.fillStyle = '#064E3B';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();

    const pulseO = 1 + Math.sin(lt * 7) * 0.08;
    circle(-202, -40, 62 * pulseO, '#34D399');
    ctx.font = '900 44px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('O', -202, -40);
    // Green photon wave
    line([[-202, 45], [-202, 115]], '#A7F3D0', 6);
    K.pill('557.7 nm EMERALD', -202, 165, 24, '#10B981', '#020617', 1);

    // Right: Nitrogen Molecule (427.8 nm Violet)
    rr(25, -220, 355, 440, 22);
    ctx.fillStyle = '#3B0764';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#A855F7';
    ctx.stroke();

    const pulseN = 1 + Math.cos(lt * 7) * 0.08;
    circle(202, -40, 62 * pulseN, '#C084FC');
    ctx.font = '900 42px Inter';
    ctx.fillStyle = '#020617';
    ctx.fillText('N2', 202, -40);
    line([[202, 45], [202, 115]], '#E9D5FF', 6);
    K.pill('427.8 nm VIOLET', 202, 165, 24, '#A855F7', '#FFFFFF', 1);

    K.pill('EXCITED ATOMS RELEASE PHOTONS', 0, -265, 28, '#FACC15', '#020617', 1);
  }

  ctx.restore();
}
