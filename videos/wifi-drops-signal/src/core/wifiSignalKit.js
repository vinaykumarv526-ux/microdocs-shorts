// Wi-Fi Drops Signal Kit: Call freeze drop hero, 2.4 vs 5 GHz dual-band waves, packet burst exchange, RF wall/microwave interference, SNR floor drop, handshake reset, and central router coverage.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Video Call Freeze & Signal Drop Hero */
export function wifiDropFreezeHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Left: Router emitting weakening arcs
  rr(-345, 55, 185, 65, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  line([[-305, 55], [-305, -25]], '#94A3B8', 8);
  line([[-200, 55], [-200, -25]], '#94A3B8', 8);
  ctx.font = '900 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ROUTER', -252, 87);

  // Broken Wi-Fi arcs
  for (let a = 1; a <= 3; a++) {
    ctx.beginPath();
    ctx.arc(-252, -45, a * 34, -Math.PI * 0.8, -Math.PI * 0.2);
    ctx.strokeStyle = a === 3 ? '#EF4444' : '#38BDF8';
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  K.redX(-95, -55, 0.22, 0.95);

  // Right: Frozen Video Call Window
  rr(10, -195, 345, 320, 22);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Spinning buffer wheel
  ctx.save();
  ctx.translate(182, -55);
  ctx.rotate(lt * 5);
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 1.4);
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#F87171';
  ctx.fillText('CALL FROZEN', 182, 42);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('RECONNECTING...', 182, 82);

  K.pill('SIGNAL LOST IN MID-AIR', 0, 225, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 2. Dual Band Spectrum (2.4 GHz vs 5 GHz) & Packet Burst Stream */
export function dualBandSpectrum(x, y, s = 1, lt = 0, packetMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  if (packetMode) {
    // Router -> Phone bidirectional packet burst exchange
    rr(-360, -90, 145, 145, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ROUTER', -287, -18);

    rr(215, -90, 145, 145, 18);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillText('PHONE', 287, -18);

    // Flying packet bursts
    for (let p = 0; p < 5; p++) {
      const px = -190 + ((lt * 340 + p * 80) % 380);
      rr(px - 22, -62, 44, 24, 6);
      ctx.fillStyle = '#38BDF8';
      ctx.fill();
      const px2 = 190 - ((lt * 340 + p * 80) % 380);
      rr(px2 - 22, 6, 44, 24, 6);
      ctx.fillStyle = '#10B981';
      ctx.fill();
    }

    ctx.font = '800 22px Inter';
    ctx.fillStyle = '#7DD3FC';
    ctx.fillText('DATA FRAMES →', 0, -120);
    ctx.fillStyle = '#34D399';
    ctx.fillText('← ACK PACKETS', 0, 82);
    K.pill('MILLIONS OF PACKET BURSTS / SEC', 0, 225, 28, '#38BDF8', '#020617', 1);
    ctx.restore();
    return;
  }

  // Top lane: 2.4 GHz (Longer Wavelength, Greater Penetration)
  rr(-365, -215, 730, 175, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.beginPath();
  for (let wx = -335; wx <= 335; wx += 6) {
    const wy = -105 + Math.sin(wx * 0.032 - lt * 7) * 38;
    if (wx === -335) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('2.4 GHz BAND  •  LONGER WAVE / LONGER RANGE', 0, -180);

  // Bottom lane: 5 GHz (Tighter Wavelength, Higher Bandwidth)
  rr(-365, -5, 730, 175, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();
  ctx.beginPath();
  for (let wx = -335; wx <= 335; wx += 4) {
    const wy = 105 + Math.sin(wx * 0.085 - lt * 12) * 36;
    if (wx === -335) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FDE047';
  ctx.fillText('5.0 GHz BAND  •  HIGH SPEED / SHORTER REACH', 0, 30);

  K.pill('DUAL-BAND RADIO FREQUENCIES', 0, 232, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3. Physical Obstacles & Interference: Concrete Wall, Metal Duct, Microwave */
export function rfObstacleAttenuation(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Incoming Strong Wave from left
  ctx.beginPath();
  for (let wx = -365; wx <= -140; wx += 6) {
    const wy = -25 + Math.sin(wx * 0.06 - lt * 9) * 55;
    if (wx === -365) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Three physical barriers in center
  const barriers = [
    { bx: -120, label: 'CONCRETE', col: '#64748B' },
    { bx: -20, label: 'METAL DUCT', col: '#94A3B8' },
    { bx: 80, label: 'MICROWAVE', col: '#F59E0B' },
  ];
  for (const b of barriers) {
    rr(b.bx, -170, 74, 290, 12);
    ctx.fillStyle = b.col;
    ctx.fill();
    ctx.font = '900 14px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.translate(b.bx + 37, -25);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(b.label, 0, 0);
    ctx.restore();
  }

  // Attenuated weak wave + colliding red packets on right
  ctx.beginPath();
  for (let wx = 175; wx <= 365; wx += 6) {
    const wy = -25 + Math.sin(wx * 0.09 - lt * 9) * 14 + (rnd(wx + Math.floor(lt * 10)) - 0.5) * 16;
    if (wx === 175) ctx.moveTo(wx, wy);
    else ctx.lineTo(wx, wy);
  }
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#F87171';
  ctx.textAlign = 'center';
  ctx.fillText('PACKET COLLISIONS!', 270, 75);

  K.pill('WALLS & MICROWAVES CORRUPT PACKETS', 0, 225, 26, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. SNR Threshold Meter & Handshake Reset Cycle */
export function snrThresholdMeter(x, y, s = 1, lt = 0, resetMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = resetMode ? '#FACC15' : '#EF4444';
  ctx.stroke();

  if (resetMode) {
    // 3-step handshake reset state loop
    const steps = [
      { sx: -245, title: '1. SYNC LOST', sub: 'ACK TIMEOUT', col: '#EF4444' },
      { sx: 0, title: '2. LINK RESET', sub: 'DROP SESSION', col: '#F59E0B' },
      { sx: 245, title: '3. RE-NEGOTIATE', sub: 'NEW CHANNEL', col: '#10B981' },
    ];
    line([[-245, -35], [245, -35]], '#475569', 6);
    const dotX = -245 + ((lt * 240) % 490);
    circle(dotX, -35, 12, '#FACC15');

    for (const st of steps) {
      rr(st.sx - 110, -140, 220, 210, 20);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = st.col;
      ctx.stroke();
      ctx.font = '900 22px Inter';
      ctx.fillStyle = st.col;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.title, st.sx, -65);
      ctx.font = '800 18px Inter';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(st.sub, st.sx, 0);
    }
    K.pill('HANDSHAKE RE-NEGOTIATION LOOP', 0, 210, 28, '#FACC15', '#020617', 1);
    ctx.restore();
    return;
  }

  // SNR Spectrum Analyzer
  rr(-360, -210, 720, 360, 20);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  // Receiver threshold line
  line([[-340, 25], [340, 25]], '#EF4444', 4);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#F87171';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('MIN THRESHOLD (10 dB)', -330, 0);

  // Signal Peak vs Noise Floor
  const drop = Math.sin(lt * 3) * 18;
  rr(-180, 40 + drop, 120, 100 - drop, 10);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.textAlign = 'center';
  ctx.fillText('SIGNAL', -120, -145);

  rr(60, 5, 180, 135, 10);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  ctx.fillText('RF NOISE FLOOR', 150, -145);

  K.pill('SNR DROPPED BELOW RECEIVER LIMIT', 0, 225, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 5. Central High-Shelf Router Placement (-60% Dead Zones) */
export function centralRouterCoverage(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // House Floorplan Cross-Section
  rr(-340, -195, 680, 355, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Interior floor & wall
  line([[-340, -20], [340, -20]], '#475569', 6);
  line([[0, -20], [0, 160]], '#475569', 6);

  // Router placed HIGH & CENTRAL on top shelf
  rr(-48, -95, 96, 40, 10);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 18px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ROUTER', 0, -75);

  // Expanding Green Omni-directional Coverage Rings
  for (let r = 1; r <= 3; r++) {
    const rad = ((lt * 70 + r * 75) % 240) + 45;
    ctx.beginPath();
    ctx.arc(0, -75, rad, 0, TAU);
    ctx.strokeStyle = `rgba(16, 185, 129, ${clamp(1 - rad / 290, 0.1, 0.85)})`;
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  K.pill('HIGH + CENTRAL: -60% DEAD ZONES', 0, 225, 28, '#10B981', '#020617', 1);

  ctx.restore();
}
