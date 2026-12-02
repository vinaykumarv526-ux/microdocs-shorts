// Plastic Bottle Recycling Kit: MRF optical NIR scanner, pneumatic air diverter, hot caustic shredder, and fiber spinneret.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Blue Recycling Intake & PET Bottle Hero */
export function recyclingIntakeHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Blue Curbside Bin Cross-Section
  rr(-180, -40, 360, 260, 20);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#BAE6FD';
  ctx.stroke();

  // PET #1 Bottle dropping into bin
  const dropY = -180 + Math.sin(lt * 3) * 20;
  rr(-36, dropY, 72, 140, 18);
  ctx.fillStyle = 'rgba(186, 230, 253, 0.85)';
  ctx.fill();
  rr(-16, dropY - 22, 32, 22, 4);
  ctx.fillStyle = '#EF4444';
  ctx.fill();

  ctx.font = '900 48px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('PET #1', 0, 110);

  K.pill('MATERIALS RECOVERY FACILITY PIPELINE', 0, -235, 36, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** MRF Conveyor Belt & Infrared NIR Optical Scanner */
export function opticalNirSorter(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Conveyor belt rollers
  rr(-360, 80, 720, 44, 22);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Overhead Infrared Spectrometer Scanner Unit
  rr(-110, -210, 220, 100, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#FCA5A5';
  ctx.textAlign = 'center';
  ctx.fillText('NIR IR BEAM', 0, -160);

  // Moving Bottle under Laser Scan Cone
  const bx = ((lt * 160) % 520) - 260;
  rr(bx - 40, 20, 80, 50, 12);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  // Pulsing IR Laser Beam
  ctx.beginPath();
  ctx.moveTo(0, -110);
  ctx.lineTo(-90, 80);
  ctx.lineTo(90, 80);
  ctx.closePath();
  ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
  ctx.fill();

  // Pneumatic Air-Jet Nozzle firing on right
  rr(220, -10, 110, 44, 10);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  K.tag('HIGH-PRESSURE AIR JET', 240, -90, 260, -10, 30, 1);

  K.pill('IDENTIFIES PET POLYMER IN MILLISECONDS', 0, 220, 36, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** Shredder Flakes -> Caustic Wash -> Extruded Pellets & Yarn */
export function flakeWashAndPelletizer(x, y, s = 1, stage = 'wash', lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  if (stage === 'wash') {
    // 3-Step Horizontal Transformation
    // 1. Crushed Bale
    rr(-350, -80, 160, 160, 14);
    ctx.fillStyle = '#0284C7';
    ctx.fill();
    ctx.font = '800 22px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText('BALED CUBE', -270, 120);

    // 2. Shredded Hot Wash Tank
    rr(-90, -100, 180, 180, 20);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.fillStyle = '#020617';
    ctx.fillText('HOT CAUSTIC', 0, -20);
    ctx.fillText('WASH & SHRED', 0, 15);

    // 3. Pure Melted PET Pellets
    for (let p = 0; p < 6; p++) {
      circle(220 + (p % 2) * 45, -50 + Math.floor(p / 2) * 50, 18, '#34D399');
    }
    ctx.fillStyle = '#34D399';
    ctx.fillText('PURE PELLETS', 245, 120);

    K.pill('SHREDDED · WASHED · PELLETIZED', 0, -230, 38, '#10B981', '#020617', 1);
  } else {
    // Energy Savings Battery Resolution
    circle(0, -30, 145, '#1E293B');
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();

    ctx.font = '900 58px Inter';
    ctx.fillStyle = '#34D399';
    ctx.textAlign = 'center';
    ctx.fillText('3 HOURS', 0, -45);
    ctx.font = '700 26px Inter';
    ctx.fillStyle = '#F8FAFC';
    ctx.fillText('LAPTOP POWER SAVED', 0, 15);

    K.pill('SPUN INTO POLYESTER FIBER & NEW BOTTLES', 0, 210, 34, '#38BDF8', '#020617', 1);
  }

  ctx.restore();
}
