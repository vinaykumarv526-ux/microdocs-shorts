// Body Stored Energy Kit: Metabolic clock, glucose vs glycogen tanks, lipolysis switch, and ketone brain fuel schematics.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 24h Metabolic Fasting Clock + Adipose Cell Lock Hero */
export function metabolicClockHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Outer 24-hour metabolic dial
  circle(0, 0, 220, '#1E293B');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  // Active 12-16h fat burning arc
  ctx.beginPath();
  ctx.arc(0, 0, 220, -Math.PI / 2, Math.PI * 0.65);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Hour tick marks around dial
  for (let h = 0; h < 24; h++) {
    const a = (h / 24) * TAU - Math.PI / 2;
    const r1 = h % 6 === 0 ? 190 : 202;
    line([[Math.cos(a) * r1, Math.sin(a) * r1], [Math.cos(a) * 215, Math.sin(a) * 215]], h >= 12 ? '#FACC15' : '#64748B', h % 6 === 0 ? 5 : 2);
  }

  // Sweeping metabolic timer hand
  const angle = -Math.PI / 2 + ((lt * 0.7) % 1) * TAU * 0.75;
  line([[0, 0], [Math.cos(angle) * 175, Math.sin(angle) * 175]], '#38BDF8', 8);

  // Central Adipose Lipid Droplet (glowing orange energy core)
  const pulse = Math.sin(lt * 6) * 8;
  circle(0, 0, 85 + pulse, '#F59E0B');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#FEF08A';
  ctx.stroke();

  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#0F172A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FAT LOCK', 0, 0);

  K.tag('0-12h GLYCOGEN PHASE', -250, -180, -120, -120, 30, 1);
  K.tag('12h+ FAT OXIDATION ZONE', 250, 170, 120, 120, 30, 1);

  ctx.restore();
}

/** 0-4h Digestive Bloodstream Phase: Arterial Glucose & Insulin Surge */
export function digestiveGlucoseStream(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Horizontal Blood Vessel Cutaway
  rr(-380, -120, 760, 220, 24);
  ctx.fillStyle = '#450A0A';
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Flowing Glucose Hexagons + Insulin Keys
  const scroll = (lt * 160) % 160;
  for (let gx = -360; gx <= 360; gx += 110) {
    const px = ((gx + scroll + 380) % 720) - 360;
    const py = Math.sin(lt * 3 + gx * 0.02) * 35;
    // Glucose hex badge
    circle(px, py - 20, 24, '#FACC15');
    ctx.font = '900 18px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('G', px, py - 20);

    // Insulin hormone key
    rr(px + 25, py + 25, 28, 16, 6);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
  }

  // High Insulin Gauge Bar at bottom
  rr(-340, 150, 680, 90, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  rr(-330, 162, 540, 66, 12);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  ctx.font = '800 28px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'left';
  ctx.fillText('INSULIN: HIGH (FAT BURN LOCKED)', -310, 195);

  K.pill('HOURS 0 - 4: DIGESTED BLOOD GLUCOSE', 0, -230, 38, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 4-14h Liver Glycogen Tank Draining Diagram */
export function liverGlycogenTank(x, y, s = 1, drainRatio = 0.45, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = drainRatio < 0.1 ? '#EF4444' : '#10B981';
  ctx.stroke();

  // Left: Liver Glycogen Storage Reservoir
  rr(-340, -160, 300, 360, 24);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  const level = clamp(drainRatio - Math.sin(lt * 2) * 0.03, 0, 1);
  const fillH = Math.max(8, 340 * level);
  rr(-330, 190 - fillH, 280, fillH, 16);
  ctx.fillStyle = level < 0.15 ? '#EF4444' : '#38BDF8';
  ctx.fill();

  ctx.font = '900 36px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText(Math.round(level * 100) + '%', -190, 20);
  K.pill('LIVER GLYCOGEN', -190, -200, 32, '#38BDF8', '#020617', 1);

  // Right: Insulin Dropping & Glucagon Rising Meters
  rr(20, -160, 350, 155, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('INSULIN LEVEL', 195, -115);
  rr(50, -80, 290, 36, 10);
  ctx.fillStyle = '#020617';
  ctx.fill();
  rr(50, -80, 290 * (0.15 + level * 0.6), 36, 10);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  rr(20, 35, 350, 165, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '700 24px Inter';
  ctx.fillStyle = level < 0.15 ? '#EF4444' : '#F59E0B';
  ctx.fillText(level < 0.15 ? 'GLYCOGEN EXHAUSTED!' : 'RELEASING GLUCOSE...', 195, 90);
  ctx.font = '500 20px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText(level < 0.15 ? 'Hours 12-14 threshold reached' : 'Hours 4-12 backup reserve', 195, 135);

  ctx.restore();
}

/** Metabolic Switch Flip: Lipolysis (Adipose -> Fatty Acids) */
export function metabolicSwitchFlip(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Giant Mechanical Metabolic Switch at top
  rr(-240, -230, 480, 110, 55);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Switch Knob slid to RIGHT (LIPOLYSIS ON)
  circle(140, -175, 45, '#F59E0B');
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FAT BURN: ON', -40, -175);

  // Left: Adipose Fat Cell breaking apart
  const wobble = Math.sin(lt * 8) * 5;
  circle(-210, 70, 115 + wobble, '#D97706');
  circle(-210, 70, 95 + wobble, '#F59E0B');
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('ADIPOSE CELL', -210, 70);

  // Arrow pipeline from Fat Cell -> Free Fatty Acids
  line([[-70, 70], [90, 70]], '#FACC15', 10);
  line([[65, 45], [95, 70]], '#FACC15', 10);
  line([[65, 95], [95, 70]], '#FACC15', 10);

  // Right: 3 Free Fatty Acid Chains streaming out
  for (let f = -1; f <= 1; f++) {
    const fy = 70 + f * 65;
    const fx = 210 + Math.sin(lt * 6 + f) * 15;
    rr(fx - 75, fy - 20, 150, 40, 20);
    ctx.fillStyle = '#10B981';
    ctx.fill();
    ctx.font = '800 20px Inter';
    ctx.fillStyle = '#020617';
    ctx.fillText('FATTY ACID', fx, fy);
  }

  K.pill('12-14 HOURS: LIPOLYSIS ACTIVATED', 0, 240, 38, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 16h+ Ketone Fuel Pipeline: Liver -> Brain Focus */
export function ketoneBrainFuelDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Bottom: Liver Ketogenesis Factory
  rr(-220, 120, 440, 110, 24);
  ctx.fillStyle = '#7C2D12';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '800 28px Inter';
  ctx.fillStyle = '#FEF08A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LIVER KETOGENESIS', 0, 175);

  // Ascending Ketone Energy Molecules
  const rise = (lt * 90) % 180;
  for (let k = 0; k < 4; k++) {
    const ky = 100 - ((rise + k * 45) % 180);
    const kx = Math.sin(ky * 0.05 + k) * 40;
    circle(kx, ky, 18, '#38BDF8');
    ctx.font = '900 16px Inter';
    ctx.fillStyle = '#020617';
    ctx.fillText('K+', kx, ky);
  }

  // Top: Glowing Cerebral Cortex
  circle(0, -130, 120, '#1E293B');
  ctx.save();
  ctx.shadowColor = '#38BDF8';
  ctx.shadowBlur = 28;
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.restore();

  ctx.font = '900 30px Inter';
  ctx.fillStyle = '#BAE6FD';
  ctx.fillText('RAZOR FOCUS', 0, -145);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('KETONE FUEL (HOUR 16+)', 0, -105);

  ctx.restore();
}
