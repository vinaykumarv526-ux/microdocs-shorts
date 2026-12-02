// Phone Stop Updates Kit: Silicon stack cutaway, Qualcomm binary driver window, RAM/NPU gap, and CVE vulnerability diagrams.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Smartphone Chassis & Blocked Update Shield Hero */
export function phoneUpdateHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Smartphone Architectural Frame
  rr(-160, -250, 320, 500, 36);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Inner Screen
  rr(-140, -220, 280, 440, 24);
  ctx.fillStyle = '#020617';
  ctx.fill();

  // OS Update Card on Phone Screen
  rr(-115, -130, 230, 170, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#F8FAFC';
  ctx.textAlign = 'center';
  ctx.fillText('OS UPDATE v18', 0, -85);

  const blink = Math.sin(lt * 8) > 0 ? '#EF4444' : '#FCA5A5';
  rr(-95, -45, 190, 52, 12);
  ctx.fillStyle = blink;
  ctx.fill();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('BLOCKED (YEAR 5)', 0, -19);

  // Motherboard chip glowing underneath screen
  rr(-60, 75, 120, 110, 12);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('SoC CHIP', 0, 130);

  K.tag('EXPIRED CHIPSET DRIVERS', 260, 120, 65, 130, 32, 1);

  ctx.restore();
}

/** Layered Firmware Stack: OS -> OEM -> Chipset Manufacturer */
export function chipsetBottleneckStack(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Stack Layer 1 (Top): Operating System (iOS / Android)
  rr(-320, -220, 640, 95, 16);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  ctx.font = '800 28px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1. NEW OPERATING SYSTEM (APPS & UI)', 0, -172);

  // Stack Layer 2 (Middle): Phone Brand (Apple / Samsung / Google)
  rr(-320, -90, 640, 95, 16);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText('2. PHONE BRAND HARDWARE DRIVERS', 0, -42);

  // Stack Layer 3 (Bottom Bottleneck): Silicon Chip Maker (Qualcomm / ARM)
  const pulse = Math.sin(lt * 8) * 4;
  rr(-320, 45, 640, 120, 16);
  ctx.fillStyle = '#7F1D1D';
  ctx.fill();
  ctx.lineWidth = 6 + pulse * 0.4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.fillStyle = '#FECACA';
  ctx.fillText('3. CHIPMAKER FIRMWARE (QUALCOMM)', 0, 90);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('PROPRIETARY BINARY BLOBS LOCKED AFTER 4-5 YRS', 0, 132);

  K.pill('THE SILICON BOTTLENECK', 0, 230, 38, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 5-Year Support Cliff & Hardware Spec Comparison */
export function hardwareSpecCliff(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Dual Panel Comparison
  rr(-430, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  rr(20, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  K.pill('5-YEAR OLD SILICON', -225, -240, 34, '#F59E0B', '#020617', 1);
  K.pill('MODERN OS DEMANDS', 225, -240, 34, '#10B981', '#020617', 1);

  const metrics = ['RAM SIZE', 'AI NEURAL TOPS', 'GPU SHADERS'];
  const oldVals = [0.35, 0.15, 0.30];
  const newVals = [0.95, 0.92, 0.88];

  for (let i = 0; i < 3; i++) {
    const my = -110 + i * 115;
    // Old phone
    ctx.font = '700 22px Inter';
    ctx.fillStyle = '#94A3B8';
    ctx.textAlign = 'center';
    ctx.fillText(metrics[i], -225, my - 25);
    rr(-390, my, 330, 34, 8);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    rr(-390, my, 330 * oldVals[i], 34, 8);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();

    // New OS demand
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(metrics[i], 225, my - 25);
    rr(60, my, 330, 34, 8);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    rr(60, my, 330 * newVals[i], 34, 8);
    ctx.fillStyle = '#10B981';
    ctx.fill();
  }

  K.pill('MISSING INSTRUCTIONS -> LAG & HEAT', 0, 235, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** Thermal Throttling & Security Vulnerability Matrix */
export function thermalCrashAndSecurity(x, y, s = 1, mode = 'crash', lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  if (mode === 'crash') {
    // CPU Thermal Spike Graph
    rr(-340, -180, 680, 280, 20);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.beginPath();
    for (let px = -320; px <= 320; px += 20) {
      const py = 40 - ((px + 320) / 640) * 160 + Math.sin(lt * 18 + px) * 22;
      if (px === -320) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 8;
    ctx.stroke();

    K.warning(0, -10, 1.1);
    K.pill('OVERHEATING · BATTERY DRAIN · CRASHES', 0, 180, 36, '#EF4444', '#FFFFFF', 1);
  } else {
    // Security Vulnerability Shield Broken
    circle(0, -30, 150, '#1E293B');
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#EF4444';
    ctx.stroke();
    K.redX(0, -30, 1.1, 0.95);
    K.pill('UNPATCHED CVE EXPLOITS', 0, 175, 40, '#EF4444', '#FFFFFF', 1);
    K.pill('TIME FOR SUPPORTED SILICON UPGRADE', 0, 240, 32, '#10B981', '#020617', 1);
  }

  ctx.restore();
}
