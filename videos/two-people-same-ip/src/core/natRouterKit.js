// Two People Same IP Kit: RFC 1918 local 192.168.1.x subnets, NAT translation gateway, CGNAT cellular pool, and Shared Apartment Lobby analogy.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(x, y, s, strokeColor = '#38BDF8') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = strokeColor;
  ctx.stroke();
}

/** 1. Two Different Homes Sharing the Exact Same Private IP */
export function sharedIpComparison(x, y, s = 1, lt = 0, confirmed = false) {
  panel(x, y, s, confirmed ? '#10B981' : '#38BDF8');

  const houses = [
    { label: 'HOUSE A · NEW YORK', hx: -230, col: '#38BDF8' },
    { label: 'HOUSE B · TOKYO', hx: 230, col: '#F59E0B' },
  ];

  for (const h of houses) {
    rr(h.hx - 145, -180, 290, 320, 20);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = h.col;
    ctx.stroke();

    // House roof triangle
    ctx.beginPath();
    ctx.moveTo(h.hx - 90, -70);
    ctx.lineTo(h.hx, -140);
    ctx.lineTo(h.hx + 90, -70);
    ctx.closePath();
    ctx.fillStyle = h.col;
    ctx.fill();

    ctx.font = '800 20px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.label, h.hx, -20);

    rr(h.hx - 115, 25, 230, 70, 14);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.font = '900 26px Inter';
    ctx.fillStyle = '#FACC15';
    ctx.fillText('192.168.1.10', h.hx, 60);
  }

  // Center Equality Bridge
  const pulse = 1 + Math.sin(lt * 6) * 0.06;
  circle(0, 60, 48 * pulse, confirmed ? '#10B981' : '#38BDF8');
  ctx.font = '900 42px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('=', 0, 62);

  K.pill(
    confirmed ? 'MILLIONS SHARE THIS EXACT IP EVERY DAY' : 'IDENTICAL IP ADDRESS · ZERO CONFLICT',
    0,
    220,
    28,
    confirmed ? '#10B981' : '#38BDF8',
    '#020617',
    1
  );

  ctx.restore();
}

/** 2. Home Router Local Subnet (RFC 1918 Private IP Space) */
export function homeLanSubnet(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Center Home Router
  rr(-140, -230, 280, 110, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  line([[-90, -230], [-90, -275]], '#38BDF8', 8);
  line([[90, -230], [90, -275]], '#38BDF8', 8);

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HOME WI-FI ROUTER', 0, -192);
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('192.168.1.1', 0, -152);

  const devices = [
    ['LAPTOP', '.10', -270],
    ['PHONE', '.11', -90],
    ['SMART TV', '.12', 90],
    ['TABLET', '.13', 270],
  ];

  for (let i = 0; i < devices.length; i++) {
    const [name, suffix, dx] = devices[i];
    line([[0, -120], [dx, 25]], '#38BDF8', 4);
    const u = (lt * 0.9 + i * 0.25) % 1;
    circle(lerp(0, dx, u), lerp(-120, 25, u), 8, '#FACC15');

    rr(dx - 78, 25, 156, 130, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();

    ctx.font = '800 19px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(name, dx, 62);
    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#10B981';
    ctx.fillText(`192.168.1${suffix}`, dx, 108);
  }

  K.pill('RFC 1918 PRIVATE LAN · REUSED GLOBALLY', 0, 230, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 3. Network Address Translation (NAT) Gateway */
export function natTranslationGate(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  // Left: 3 Private Devices
  const priv = ['192.168.1.10 :5101', '192.168.1.11 :5102', '192.168.1.12 :5103'];
  for (let i = 0; i < 3; i++) {
    const py = -150 + i * 130;
    rr(-380, py - 42, 230, 84, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();

    ctx.font = '800 19px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(priv[i], -265, py);

    line([[-150, py], [-55, 0]], '#38BDF8', 5);
    const u = (lt * 0.85 + i * 0.3) % 1;
    circle(lerp(-150, -55, u), lerp(py, 0, u), 8, '#FACC15');
  }

  // Center: NAT Translation Table Box
  rr(-65, -155, 165, 300, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#F59E0B';
  ctx.fillText('NAT', 17, -105);
  ctx.font = '700 17px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('PORT MAP', 17, -70);
  ctx.fillStyle = '#FACC15';
  ctx.fillText(':5101 → :8001', 17, -15);
  ctx.fillText(':5102 → :8002', 17, 25);
  ctx.fillText(':5103 → :8003', 17, 65);

  // Right: Single Shared Public IPv4
  line([[100, 0], [165, 0]], '#10B981', 10);
  rr(165, -105, 225, 210, 20);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('ONE PUBLIC IP', 277, -45);
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('203.0.113.45', 277, 10);
  ctx.font = '700 17px Inter';
  ctx.fillStyle = '#A7F3D0';
  ctx.fillText('PORTS :8001-8003', 277, 55);

  K.pill('NETWORK ADDRESS TRANSLATION CONVERTS ALL TRAFFIC', 0, 230, 26, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 4. Carrier-Grade NAT (CGNAT) Cellular Pool */
export function carrierGradeNatTower(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Left: Grid of Cellular Users
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const px = -350 + c * 78;
      const py = -125 + r * 105;
      rr(px, py, 56, 82, 10);
      ctx.fillStyle = '#1E293B';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();
      circle(px + 28, py + 41, 8, (r + c + Math.floor(lt * 4)) % 2 === 0 ? '#FACC15' : '#38BDF8');
    }
  }

  // Cell Tower Antenna Funneling to CGNAT
  line([[-125, -10], [0, -10]], '#38BDF8', 8);
  rr(-5, -125, 165, 230, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#F59E0B';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CGNAT', 77, -45);
  ctx.font = '800 19px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('CARRIER', 77, 5);
  ctx.fillText('POOL', 77, 35);

  line([[160, -10], [210, -10]], '#10B981', 10);
  rr(210, -105, 180, 190, 18);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '800 19px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('SHARED IPv4', 300, -55);
  ctx.font = '900 23px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('198.51.100.7', 300, -5);
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('4,000+ PHONES', 300, 45);

  K.pill('CARRIER-GRADE NAT BUNDLES THOUSANDS UNDER 1 IP', 0, 230, 26, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Shared Apartment Lobby Analogy */
export function apartmentLobbyAnalogy(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#10B981');

  // Building Frame
  rr(-310, -230, 620, 410, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#94A3B8';
  ctx.stroke();

  // Upper 3 Private Apartments (Local IPs / Ports)
  const units = [
    ['APT 101', '.10', -195],
    ['APT 102', '.11', 0],
    ['APT 103', '.12', 195],
  ];
  for (const [apt, ip, ux] of units) {
    rr(ux - 82, -195, 164, 150, 14);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();

    ctx.font = '900 24px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(apt, ux, -145);
    ctx.font = '800 19px Inter';
    ctx.fillStyle = '#38BDF8';
    ctx.fillText(`ROOM ${ip}`, ux, -95);
    line([[ux, -45], [ux, 20]], '#FACC15', 5);
  }

  // Bottom Shared Lobby (Single Public IP)
  rr(-275, 20, 550, 125, 16);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('SHARED FRONT LOBBY', 0, 60);
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('STREET ADDRESS = PUBLIC IP: 203.0.113.45', 0, 108);

  K.pill('ONE SHARED LOBBY · MANY PRIVATE ROOMS', 0, 235, 30, '#10B981', '#020617', 1);

  ctx.restore();
}
