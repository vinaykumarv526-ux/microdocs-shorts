// Microphone Privacy Kit: Hiking boots ad echo, wiretap myth vs network packet audit, OS orange mic indicator + getUserMedia permission gate, and predictive ad triangulation.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Ad Echo Hero: Spoken phrase ("hiking boots") -> instant targeted phone ad */
export function adEchoMythHero(x, y, s = 1, lt = 0, wiretapView = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = wiretapView ? '#EF4444' : '#F59E0B';
  ctx.stroke();

  // Left: Voice speech bubble + acoustic rings
  rr(-360, -145, 260, 145, 24);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('"HIKING BOOTS"', -230, -72);

  for (let w = 0; w < 3; w++) {
    const r = 35 + ((lt * 80 + w * 32) % 95);
    ctx.beginPath();
    ctx.arc(-85, -72, r, -0.7, 0.7);
    ctx.strokeStyle = `rgba(56, 189, 248, ${1 - r / 135})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  // Right: Smartphone popping up Hiking Boots Ad
  rr(85, -210, 265, 385, 28);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = wiretapView ? '#EF4444' : '#FACC15';
  ctx.stroke();

  rr(110, -150, 215, 220, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('SPONSORED AD', 217, -110);
  rr(135, -75, 165, 85, 12);
  ctx.fillStyle = '#B45309';
  ctx.fill();
  ctx.font = '900 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('TRAIL BOOTS', 217, -32);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('$129 • BUY NOW', 217, 42);

  if (wiretapView) {
    // Suspicious red eavesdropping waveform overlay
    ctx.beginPath();
    for (let wx = -340; wx <= 60; wx += 8) {
      const wy = 140 + Math.sin(wx * 0.08 + lt * 12) * 32;
      if (wx === -340) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 6;
    ctx.stroke();
    K.pill('FEELS LIKE A HIDDEN WIRETAP?', 0, 232, 28, '#EF4444', '#FFFFFF', 1);
  } else {
    K.pill('COINCIDENCE OR EAVESDROPPING?', 0, 232, 28, '#F59E0B', '#020617', 1);
  }

  ctx.restore();
}

/** 2. Network Packet Audit: Zero Voice Audio Streamed in Background */
export function packetAuditInspect(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  K.pill('SECURITY PACKET AUDIT (TLS/HTTPS)', 0, -225, 26, '#38BDF8', '#020617', 1);

  // Packet analyzer stream rows
  const rows = [
    { label: 'BACKGROUND VOICE STREAM', val: '0.0 KB/s', ok: true },
    { label: 'CONTINUOUS AUDIO UPLOAD', val: 'NONE DETECTED', ok: true },
    { label: 'TELEMETRY / AD BEACONS', val: '4.2 KB (JSON)', ok: false },
  ];

  for (let i = 0; i < rows.length; i++) {
    const ry = -125 + i * 105;
    const r = rows[i];
    rr(-360, ry, 720, 82, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = r.ok ? '#10B981' : '#F59E0B';
    ctx.stroke();

    ctx.font = '800 22px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(r.label, -330, ry + 41);

    ctx.font = '900 22px Inter';
    ctx.fillStyle = r.ok ? '#34D399' : '#FACC15';
    ctx.textAlign = 'right';
    ctx.fillText(r.val, 330, ry + 41);
  }

  // Animated scanner sweep line
  const sx = -350 + ((lt * 240) % 700);
  line([[sx, -145], [sx, 175]], 'rgba(56, 189, 248, 0.5)', 4);

  ctx.textAlign = 'center';
  K.pill('CONSTANT AUDIO UPLOAD WOULD DRAIN BATTERY & DATA', 0, 232, 22, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 3. OS Hardware Permission Gate & Orange Privacy Indicator Dot */
export function osMicPermissionGate(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F97316';
  ctx.stroke();

  // Top Status Bar Zoom showing Orange Mic Dot
  rr(-340, -230, 680, 120, 24);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  ctx.font = '900 34px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('9:41', -295, -170);

  // Glowing Orange Dot
  const pulse = 0.5 + 0.5 * Math.sin(lt * 7);
  circle(235, -170, 26 + pulse * 6, 'rgba(249, 115, 22, 0.3)');
  circle(235, -170, 16, '#F97316');
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FB923C';
  ctx.textAlign = 'right';
  ctx.fillText('MIC ACTIVE', 200, -170);

  // Hardware Gate: App -> OS Kernel Gate -> Microphone Capsule
  ctx.textAlign = 'center';
  rr(-355, -40, 200, 175, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('BROWSER / APP', -255, 22);
  ctx.font = '700 16px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.fillText('getUserMedia()', -255, 68);

  // Center Gate
  rr(-110, -55, 220, 205, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F97316';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#F97316';
  ctx.fillText('OS PRIVACY GATE', 0, 15);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('PROMPT + DOT', 0, 62);

  // Right: Mic Hardware
  rr(155, -40, 200, 175, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('MEMS MIC', 255, 22);
  ctx.font = '700 16px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('HARDWARE BUS', 255, 68);

  line([[-155, 45], [-110, 45]], '#38BDF8', 6);
  line([[110, 45], [155, 45]], '#F97316', 6);

  K.pill('OS FORCES VISIBLE ORANGE MIC INDICATOR', 0, 225, 26, '#F97316', '#020617', 1);

  ctx.restore();
}

/** 4. No Mic Needed: Ad Networks Have Better Data */
export function adGraphNoMic(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Microphone capsule icon crossed out
  rr(-60, -195, 120, 185, 60);
  ctx.fillStyle = '#334155';
  ctx.fill();
  line([[0, -10], [0, 55]], '#94A3B8', 10);
  line([[-75, 55], [75, 55]], '#94A3B8', 10);
  K.redX(0, -85, 0.5, 0.95);

  const pulse = 0.5 + 0.5 * Math.sin(lt * 5);
  ctx.font = '900 34px Inter';
  ctx.fillStyle = `rgba(248, 113, 113, ${0.7 + pulse * 0.3})`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MICROPHONE NOT REQUIRED', 0, 125);

  K.pill('BEHAVIORAL DATA IS MORE ACCURATE', 0, 225, 28, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** 5. Predictive Ad Triangulation: GPS + Browse History + Friend Purchases */
export function adGraphTriangulation(x, y, s = 1, lt = 0, finale = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  const sources = [
    { sx: -245, sy: -150, title: 'GPS LOCATION', sub: 'TRAILHEAD / MALL', col: '#38BDF8' },
    { sx: 0, sy: -185, title: 'SEARCH & CLICKS', sub: 'OUTDOOR GEAR', col: '#F59E0B' },
    { sx: 245, sy: -150, title: 'FRIEND BOUGHT', sub: 'SHARED IP / GRAPH', col: '#10B981' },
  ];

  // Converging beams onto Ad Prediction Engine
  for (let i = 0; i < sources.length; i++) {
    const src = sources[i];
    line([[src.sx, src.sy + 50], [0, 85]], src.col, 5);
    const t = (lt * 1.1 + i * 0.3) % 1;
    circle(lerp(src.sx, 0, t), lerp(src.sy + 50, 85, t), 9, '#FFFFFF');

    rr(src.sx - 115, src.sy - 48, 230, 96, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = src.col;
    ctx.stroke();
    ctx.font = '900 18px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(src.title, src.sx, src.sy - 14);
    ctx.font = '700 15px Inter';
    ctx.fillStyle = src.col;
    ctx.fillText(src.sub, src.sx, src.sy + 20);
  }

  // Target Output Engine
  rr(-195, 65, 390, 120, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#E9D5FF';
  ctx.fillText('PREDICTED: HIKING BOOTS', 0, 108);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('CONFIDENCE: 97.4% (ZERO AUDIO)', 0, 152);

  K.pill(finale ? 'PREDICTION BEATS ANY WIRETAP' : 'CROSS-DEVICE AD GRAPH', 0, 240, 28, '#A855F7', '#FFFFFF', 1);

  ctx.restore();
}
