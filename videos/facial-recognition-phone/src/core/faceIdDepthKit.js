// Face ID Depth Kit: Pitch-black IR unlock, RGB camera rejection, TrueDepth notch hardware, 30,000 IR dot projector lattice, 3D depth contour map, and Secure Enclave neural match.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Pitch-Black Unlock Hero & RGB Camera Myth Comparison */
export function pitchBlackUnlockHero(x, y, s = 1, lt = 0, rgbMyth = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = rgbMyth ? '#EF4444' : '#38BDF8';
  ctx.stroke();

  if (rgbMyth) {
    // Standard RGB selfie camera failing at 0 Lux
    rr(-350, -180, 310, 320, 20);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#EF4444';
    ctx.stroke();
    circle(-195, -55, 62, '#1E293B');
    circle(-195, -55, 36, '#020617');
    ctx.font = '800 22px Inter';
    ctx.fillStyle = '#F87171';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RGB SELFIE CAM', -195, 55);
    ctx.font = '700 18px Inter';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('0 LUX = BLIND', -195, 95);
    K.redX(-195, -55, 0.32, 0.95);

    // Right: Active 940nm Infrared Optics
    rr(40, -180, 310, 320, 20);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    circle(195, -55, 62, '#312E81');
    circle(195, -55, 34, '#A855F7');
    ctx.font = '800 22px Inter';
    ctx.fillStyle = '#34D399';
    ctx.fillText('940nm INFRARED', 195, 55);
    ctx.font = '700 18px Inter';
    ctx.fillStyle = '#E9D5FF';
    ctx.fillText('SEES IN DARKNESS', 195, 95);
    K.pill('INVISIBLE TO HUMAN EYES', 0, 220, 28, '#A855F7', '#FFFFFF', 1);
    ctx.restore();
    return;
  }

  // Left: Phone emitting IR cone in darkness
  rr(-340, -195, 195, 355, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  rr(-275, -180, 65, 22, 10);
  ctx.fillStyle = '#A855F7';
  ctx.fill();

  // IR Cone Beam
  ctx.beginPath();
  ctx.moveTo(-225, -165);
  ctx.lineTo(145, -210);
  ctx.lineTo(145, 160);
  ctx.closePath();
  ctx.fillStyle = 'rgba(168, 85, 247, 0.18)';
  ctx.fill();

  // Right: 3D Face Silhouette in darkness
  ell(185, -20, 105, 138, '#1E293B');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  // Scanning laser sweep
  const sy = -140 + ((lt * 160) % 240);
  line([[85, sy], [285, sy]], '#38BDF8', 5);

  // Unlock Badge inside phone
  circle(-242, -30, 34, '#10B981');
  ctx.font = '900 18px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OPEN', -242, -30);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('UNLOCKED', -242, 40);

  K.pill('0 LUX PITCH-BLACK UNLOCK', 0, 225, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 2. TrueDepth Notch Hardware Cutaway: Flood Illuminator + IR Cam + VCSEL Dot Projector */
export function truedepthNotchCutaway(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  // Giant Zoomed Smartphone Notch Pill
  rr(-365, -135, 730, 175, 86);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  const modules = [
    { mx: -225, title: 'IR CAMERA', sub: 'READS DOTS', col: '#38BDF8' },
    { mx: 0, title: 'FLOOD ILLUM.', sub: 'IR FLASHLIGHT', col: '#F59E0B' },
    { mx: 225, title: 'VCSEL LASER', sub: 'DOT PROJECTOR', col: '#A855F7' },
  ];

  for (let i = 0; i < modules.length; i++) {
    const m = modules[i];
    const pulse = Math.sin(lt * 6 + i * 1.5) * 6;
    circle(m.mx, -48, 50 + pulse * 0.4, '#1E293B');
    ctx.lineWidth = 4;
    ctx.strokeStyle = m.col;
    ctx.stroke();
    circle(m.mx, -48, 22, m.col);

    line([[m.mx, 8], [m.mx, 90]], m.col, 4);
    rr(m.mx - 110, 90, 220, 96, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = m.col;
    ctx.stroke();
    ctx.font = '900 20px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.title, m.mx, 122);
    ctx.font = '800 16px Inter';
    ctx.fillStyle = m.col;
    ctx.fillText(m.sub, m.mx, 158);
  }

  K.pill('TRUEDEPTH SENSOR ARRAY', 0, -215, 30, '#A855F7', '#FFFFFF', 1);
  K.pill('MICROSCOPIC LASER EMITTER (940nm)', 0, 240, 24, '#1E293B', '#E9D5FF', 1);

  ctx.restore();
}

/** 3. 30,000 IR Dot Mesh Projection onto Face Contour */
export function irDotMeshProjection(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  // Face oval base
  ell(0, -15, 165, 210, '#1E293B');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  // 30,000 IR dot grid matrix across face contour
  for (let gy = -180; gy <= 150; gy += 28) {
    for (let gx = -130; gx <= 130; gx += 28) {
      if ((gx * gx) / (150 * 150) + ((gy + 15) * (gy + 15)) / (195 * 195) <= 0.88) {
        const zShift = Math.cos(gx * 0.015) * Math.cos(gy * 0.012) * 8;
        const glow = 0.55 + 0.45 * Math.sin(lt * 8 + gx * 0.05 + gy * 0.05);
        circle(gx, gy - zShift, 4.5, `rgba(192, 132, 252, ${glow})`);
      }
    }
  }

  // Nose bridge & eye contour accents
  line([[-75, -60], [-30, -60]], '#38BDF8', 4);
  line([[30, -60], [75, -60]], '#38BDF8', 4);
  line([[0, -70], [0, 30], [18, 42]], '#FACC15', 4);

  K.pill('30,000 INVISIBLE IR DOTS', 0, 232, 30, '#A855F7', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. 3D Depth Contour Map (Reflected Disparity -> Z-Depth) */
export function depthContourMap(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Concentric Z-Depth Topographic Face Contours
  const rings = [
    { rx: 175, ry: 215, col: '#1D4ED8', z: '0mm' },
    { rx: 140, ry: 172, col: '#0284C7', z: '12mm' },
    { rx: 105, ry: 128, col: '#06B6D4', z: '24mm' },
    { rx: 70, ry: 86, col: '#10B981', z: '36mm' },
    { rx: 35, ry: 44, col: '#FACC15', z: '48mm' },
  ];

  for (let i = 0; i < rings.length; i++) {
    const r = rings[i];
    const pulse = Math.sin(lt * 4 - i * 0.6) * 4;
    ctx.beginPath();
    ctx.ellipse(-90, -15, r.rx + pulse, r.ry + pulse, 0, 0, TAU);
    ctx.strokeStyle = r.col;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Z-PEAK', -90, -15);

  // Right: Z-Depth Elevation Scale Legend
  rr(145, -185, 220, 340, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('3D CONTOUR', 255, -142);

  for (let i = 0; i < rings.length; i++) {
    const ry = -85 + i * 52;
    rr(175, ry, 42, 28, 6);
    ctx.fillStyle = rings[i].col;
    ctx.fill();
    ctx.font = '800 18px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(`Z = ${rings[i].z}`, 275, ry + 14);
  }

  K.pill('TRUE GEOMETRIC 3D DEPTH MAP', 0, 238, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Secure Enclave Neural Match & 2D Photo Anti-Spoof Rejection */
export function neuralEnclaveMatch(x, y, s = 1, lt = 0, antiSpoofFocus = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Top: Live 3D Face -> Neural Engine Match (<0.1s)
  rr(-360, -215, 315, 175, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LIVE 3D MESH', -202, -155);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('DEPTH + EYE GAZE', -202, -105);

  line([[-45, -125], [45, -125]], '#10B981', 8);

  rr(45, -215, 315, 175, 18);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('MATCH: 99.98%', 202, -155);
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('LATENCY: 0.08s', 202, -105);

  // Bottom: Flat 2D Photo Spoof Attempt Rejected
  rr(-360, 15, 720, 165, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  rr(-320, 45, 145, 105, 10);
  ctx.fillStyle = '#334155';
  ctx.fill();
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('2D PHOTO', -247, 98);
  K.redX(-247, 98, 0.22, 0.95);

  const blink = 0.65 + 0.35 * Math.sin(lt * 6);
  ctx.font = '900 28px Inter';
  ctx.fillStyle = `rgba(248, 113, 113, ${blink})`;
  ctx.fillText('SPOOF REJECTED: Z-DEPTH = 0mm', 95, 75);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText(antiSpoofFocus ? 'SLEEPING EYES & PRINTS CANNOT UNLOCK' : 'STORED INSIDE SECURE ENCLAVE CHIP', 95, 125);

  K.pill('BIOMETRIC ANTI-SPOOFING ENGINE', 0, 232, 28, '#10B981', '#020617', 1);

  ctx.restore();
}
