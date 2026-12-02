// Inductive Loop Kit: Drive-through bumper detection, asphalt saw-cut copper coil, EM flux lines, steel inductance shift, and headset chime trigger.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Drive-Through Arrival Hero: Front bumper over loop -> wireless chime to headset */
export function driveThruArrivalHero(x, y, s = 1, lt = 0, fastMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Road deck
  rr(-390, 95, 780, 120, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  line([[-380, 95], [380, 95]], '#94A3B8', 4);

  // Embedded glowing copper loop under front bumper
  rr(-160, 118, 190, 26, 8);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  const glow = 0.5 + 0.5 * Math.sin(lt * 8);
  ctx.lineWidth = 5;
  ctx.strokeStyle = `rgba(56, 189, 248, ${0.4 + glow * 0.6})`;
  ctx.stroke();

  // Stylized car sliding into position
  const carSlide = fastMode ? ((lt * 220) % 520) - 260 : lerp(-220, -40, clamp(lt * 1.4, 0, 1));
  ctx.save();
  ctx.translate(carSlide, 0);
  rr(-220, -25, 290, 92, 22);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  rr(-165, -75, 165, 55, 18);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  rr(-145, -62, 125, 34, 8);
  ctx.fillStyle = '#BAE6FD';
  ctx.fill();
  circle(-150, 72, 28, '#020617');
  circle(-150, 72, 13, '#CBD5E1');
  circle(10, 72, 28, '#020617');
  circle(10, 72, 13, '#CBD5E1');
  ctx.restore();

  // Menu board on right
  rr(190, -135, 135, 225, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();
  rr(208, -110, 99, 120, 8);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MENU', 257, -50);

  // Wireless chime wave from loop -> employee headset badge
  for (let r = 0; r < 3; r++) {
    const rad = 32 + ((lt * 90 + r * 35) % 105);
    ctx.beginPath();
    ctx.arc(257, -170, rad, Math.PI * 0.85, Math.PI * 1.65);
    ctx.strokeStyle = `rgba(16, 185, 129, ${1 - rad / 140})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  K.pill(fastMode ? 'THROUGHPUT: MAX SPEED' : 'HEADSET BEEP: CAR DETECTED', -35, -210, 28, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 2. Myth Buster: Not a Cashier Watching or Hidden Camera */
export function noCameraMythDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Left card: Hidden Camera Myth
  rr(-365, -210, 325, 270, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();
  rr(-275, -155, 145, 76, 14);
  ctx.fillStyle = '#475569';
  ctx.fill();
  circle(-125, -117, 24, '#38BDF8');
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OPTICAL CAMERA', -202, -32);
  K.redX(-202, -110, 0.36, 0.95);

  // Right card: Window Cashier Myth
  rr(40, -210, 325, 270, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();
  ell(202, -120, 74, 42, '#CBD5E1');
  circle(202, -120, 22, '#020617');
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('WINDOW SPOTTER', 202, -32);
  K.redX(202, -110, 0.36, 0.95);

  // Bottom pointer down to real sensor
  const pulse = 0.5 + 0.5 * Math.sin(lt * 6);
  rr(-330, 110, 660, 130, 20);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = `rgba(56, 189, 248, ${0.5 + pulse * 0.5})`;
  ctx.stroke();
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('ACTUAL TRIGGER: BURIED INDUCTOR', 0, 155);
  ctx.font = '700 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('ZERO CAMERAS NEEDED • ALL-WEATHER RELIABLE', 0, 202);

  ctx.restore();
}

/** 3. Asphalt Cutaway: Saw-Cut Trench + Insulated Copper Loop Coil */
export function asphaltCutawayLoop(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Pavement strata layers
  rr(-370, -100, 740, 150, 14);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ASPHALT / CONCRETE SLAB (2-3 INCHES DEEP)', -60, -55);

  rr(-370, 50, 740, 145, 14);
  ctx.fillStyle = '#451A03';
  ctx.fill();
  ctx.fillStyle = '#FCD34D';
  ctx.fillText('COMPACTED GRAVEL SUB-BASE', 0, 122);

  // Two saw-cut cross-section slots with epoxy sealant + 4 copper windings
  for (const sx of [-195, 195]) {
    rr(sx - 28, -105, 56, 128, 8);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#94A3B8';
    ctx.stroke();

    // 4 stacked copper wire turns
    for (let w = 0; w < 4; w++) {
      const cy = -45 + w * 22;
      circle(sx, cy, 9, '#F59E0B');
      circle(sx, cy, 4, '#FDE68A');
    }
  }

  // Connecting loop trace dashed arc
  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.lineDashOffset = -lt * 50;
  line([[-195, 10], [195, 10]], '#F59E0B', 6);
  ctx.restore();

  line([[-195, -105], [-195, -185]], '#F59E0B', 4);
  K.pill('SAW-CUT SEALANT SLOT', -195, -205, 22, '#F59E0B', '#020617', 1);
  line([[195, -105], [195, -185]], '#38BDF8', 4);
  K.pill('4-TURN COPPER COIL', 195, -205, 22, '#38BDF8', '#020617', 1);
  K.pill('AC EXCITATION FEED →', 0, 240, 26, '#1E293B', '#FACC15', 1);

  ctx.restore();
}

/** 4. Electromagnetic Field & Steel Inductance Shift (50 kHz -> 56 kHz) */
export function steelInductanceShift(x, y, s = 1, hasCar = true, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = hasCar ? '#EF4444' : '#38BDF8';
  ctx.stroke();

  // Buried loop coil bar
  rr(-240, 50, 480, 32, 12);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();

  // Concentric EM flux loops above driveway
  const maxRings = 4;
  for (let i = 1; i <= maxRings; i++) {
    const phase = ((lt * 1.6 + i * 0.25) % 1);
    const rx = 120 + i * 52;
    const ry = hasCar ? 35 + i * 26 : 55 + i * 44;
    ctx.beginPath();
    ctx.ellipse(0, 45, rx, ry, 0, Math.PI, TAU);
    ctx.strokeStyle = hasCar ? `rgba(239, 68, 68, ${1 - phase * 0.5})` : `rgba(56, 189, 248, ${1 - phase * 0.5})`;
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  if (hasCar) {
    // Steel chassis hovering over coil causing eddy currents
    rr(-200, -135, 400, 90, 20);
    ctx.fillStyle = '#64748B';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#EF4444';
    ctx.stroke();
    ctx.font = '900 28px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STEEL CHASSIS (EDDY CURRENTS)', 0, -90);
    K.pill('INDUCTANCE DROPS  •  Δf SPIKE!', 0, -215, 28, '#EF4444', '#FFFFFF', 1);
  } else {
    K.pill('INVISIBLE 50 kHz MAGNETIC FIELD', 0, -215, 28, '#38BDF8', '#020617', 1);
  }

  // Bottom Oscilloscope Frequency Strip
  rr(-360, 125, 720, 130, 16);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  const freq = hasCar ? 0.095 : 0.042;
  ctx.beginPath();
  for (let wx = -335; wx <= 335; wx += 6) {
    const wy = 190 + Math.sin(wx * freq - lt * 12) * 34;
    if (wx === -335) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = hasCar ? '#EF4444' : '#38BDF8';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.font = '800 22px Inter';
  ctx.fillStyle = hasCar ? '#F87171' : '#7DD3FC';
  ctx.textAlign = 'center';
  ctx.fillText(hasCar ? 'SHIFTED: 56.4 kHz (TRIGGER!)' : 'BASELINE: 50.0 kHz (IDLE)', 0, 232);

  ctx.restore();
}

/** 5. Detector Signal Pipeline: Frequency Shift -> Relay -> Headset Chime + Timer */
export function detectorTimerTrigger(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Pipeline connecting line
  line([[-260, -100], [260, -100]], '#38BDF8', 8);
  const packetX = -260 + ((lt * 260) % 520);
  circle(packetX, -100, 14, '#FACC15');

  // Step 1: Loop Relay Box
  rr(-360, -185, 220, 170, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#F59E0B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DETECTOR', -250, -120);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('Δf > THRESHOLD', -250, -72);

  // Step 2: Headset Chime Output
  rr(-110, -185, 220, 170, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  circle(0, -122, 28, '#10B981');
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('♪', 0, -122);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('HEADSET BEEP', 0, -68);

  // Step 3: Live Order Timer
  rr(140, -185, 220, 170, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  const sec = (lt % 60).toFixed(1).padStart(4, '0');
  ctx.font = '900 34px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText(`0:${sec}`, 250, -112);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('ORDER TIMER ON', 250, -68);

  // Bottom Speed Summary Banner
  rr(-360, 60, 720, 165, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('RESPONSE LATENCY: < 50 MILLISECONDS', 0, 118);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('AUTOMATICALLY LOGS ARRIVAL TO DRIVE-THRU QUEUE', 0, 172);

  ctx.restore();
}
