// Why Ads Follow You Kit: Cross-site retargeting, 1x1 tracking pixel, cookie UID tagging, 100ms RTB auction, and cache purge.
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

/** 1. Cross-Site Retargeting Hero: Sneaker product card tethered to Social, Video, and News apps */
export function crossSiteFollowHero(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#38BDF8');

  // Subtle radar rings
  for (const r of [140, 220, 290]) {
    ctx.beginPath();
    ctx.arc(0, 10, r, 0, TAU);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const sites = [
    { label: 'INSTAGRAM', px: -270, py: -170, col: '#EC4899' },
    { label: 'YOUTUBE', px: 270, py: -170, col: '#EF4444' },
    { label: 'NEWS SITE', px: -270, py: 185, col: '#10B981' },
    { label: 'WEATHER APP', px: 270, py: 185, col: '#F59E0B' },
  ];

  // Animated tracking beams from center sneaker to each app
  for (let i = 0; i < sites.length; i++) {
    const st = sites[i];
    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = -lt * 90;
    line([[0, 10], [st.px, st.py]], st.col, 4);
    ctx.restore();

    // Moving ping dot along beam
    const u = (lt * 0.8 + i * 0.25) % 1;
    circle(lerp(0, st.px, u), lerp(10, st.py, u), 9, '#FACC15');

    // App window card
    rr(st.px - 115, st.py - 56, 230, 112, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = st.col;
    ctx.stroke();

    ctx.font = '800 20px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st.label, st.px, st.py - 20);

    rr(st.px - 85, st.py + 2, 170, 34, 8);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.font = '900 16px Inter';
    ctx.fillStyle = '#020617';
    ctx.fillText('AD: SNEAKERS', st.px, st.py + 19);
  }

  // Center Product Card (Amazon Sneaker View)
  rr(-130, -90, 260, 200, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Stylized flat vector sneaker silhouette
  ctx.beginPath();
  ctx.moveTo(-75, 35);
  ctx.lineTo(75, 35);
  ctx.lineTo(80, 12);
  ctx.lineTo(25, -4);
  ctx.lineTo(-10, -32);
  ctx.lineTo(-65, -24);
  ctx.closePath();
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FEF08A';
  ctx.stroke();
  rr(-78, 35, 160, 14, 6);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.fillText('VIEWED ONCE', 0, -60);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('FOLLOWING ACROSS WEB', 0, 82);

  ctx.restore();
}

/** 2. Tracking Pixel Drop: 1x1 invisible pixel drops cookie into browser storage */
export function trackingPixelDrop(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  // Top: Webpage DOM Header
  rr(-360, -260, 720, 200, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  rr(-360, -260, 720, 48, [18, 18, 0, 0]);
  ctx.fillStyle = '#334155';
  ctx.fill();
  circle(-325, -236, 9, '#EF4444');
  circle(-298, -236, 9, '#F59E0B');
  circle(-271, -236, 9, '#10B981');
  ctx.font = '700 20px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('store.example.com/sneakers', -235, -236);

  // Hidden 1x1 pixel highlighted by scanner reticle
  const pulse = 0.85 + Math.sin(lt * 7) * 0.15;
  circle(235, -135, 38 * pulse, 'rgba(239, 68, 68, 0.25)');
  rr(227, -143, 16, 16, 3);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  K.tag('1x1 TRACKING PIXEL', 20, -135, 215, -135, 24, 1);

  // Falling cookie packets into browser vault
  const drop = (lt * 0.9) % 1;
  const py = lerp(-80, 110, drop);
  line([[235, -90], [235, 115]], '#38BDF8', 6);
  rr(145, py - 24, 180, 48, 24);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  ctx.font = '900 18px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.fillText('SET-COOKIE', 235, py);

  // Bottom: Browser Cookie Storage Vault
  rr(-360, 115, 720, 145, 20);
  ctx.fillStyle = '#0B132B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'left';
  ctx.fillText('LOCAL BROWSER STORAGE', -325, 155);

  rr(-325, 185, 650, 52, 12);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('cookie_id = "USR_8F42C9"  |  item = "SNEAKER_09"', -300, 211);

  ctx.restore();
}

/** 3. Unique Anonymous Identity & Cross-Network Recognition */
export function uniqueIdTagging(x, y, s = 1, lt = 0, recognized = false) {
  panel(x, y, s, recognized ? '#10B981' : '#38BDF8');

  // Left: Browser Fingerprint / ID Badge
  rr(-370, -200, 310, 400, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  circle(-215, -95, 56, '#0F172A');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  circle(-215, -108, 20, '#38BDF8');
  rr(-248, -78, 66, 26, 13);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ANONYMOUS UID', -215, -8);

  rr(-340, 24, 250, 56, 12);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('#8F-42-C9-X1', -215, 52);

  // Barcode stripes
  for (let b = 0; b < 14; b++) {
    const bw = (b % 3 === 0) ? 10 : 5;
    rr(-325 + b * 16, 102, bw, 58, 2);
    ctx.fillStyle = '#94A3B8';
    ctx.fill();
  }

  // Right: Ad Exchange Network Nodes matching UID
  const nodes = [
    { name: 'EXCHANGE A · VIDEO', ny: -150 },
    { name: 'EXCHANGE B · SOCIAL', ny: 0 },
    { name: 'EXCHANGE C · NEWS', ny: 150 },
  ];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    const active = recognized || ((Math.floor(lt * 2) % 3) === i);
    line([[-60, 0], [65, n.ny]], active ? '#10B981' : '#334155', active ? 6 : 4);

    rr(65, n.ny - 55, 315, 110, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = active ? '#10B981' : '#475569';
    ctx.stroke();

    ctx.font = '800 21px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.fillText(n.name, 90, n.ny - 18);

    ctx.font = '800 20px Inter';
    ctx.fillStyle = active ? '#10B981' : '#94A3B8';
    ctx.fillText(active ? 'MATCH: #8F-42-C9' : 'SCANNING TAG...', 90, n.ny + 20);
  }

  ctx.restore();
}

/** 4. 100ms Real-Time Bidding (RTB) Auction Matrix */
export function rtbAuctionMatrix(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#F59E0B');

  const ms = Math.min(100, Math.floor(((lt * 0.65) % 1) * 115));

  // Top-left: Millisecond Timer Arc
  circle(-235, -10, 145, '#1E293B');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(-235, -10, 145, -Math.PI / 2, -Math.PI / 2 + (ms / 100) * TAU);
  ctx.lineWidth = 12;
  ctx.strokeStyle = ms >= 95 ? '#10B981' : '#FACC15';
  ctx.stroke();

  ctx.font = '900 54px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${ms}ms`, -235, -20);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('RTB AUCTION', -235, 32);

  // Right: 3 Competing DSP Bidders
  const bids = [
    { name: 'TRAVEL BRAND', bid: '$0.012', fill: 0.38, col: '#64748B', win: false },
    { name: 'COFFEE CO.', bid: '$0.024', fill: 0.62, col: '#38BDF8', win: false },
    { name: 'SNEAKER BRAND', bid: '$0.039', fill: 0.96, col: '#10B981', win: true },
  ];

  for (let i = 0; i < bids.length; i++) {
    const b = bids[i];
    const by = -165 + i * 135;
    rr(-45, by, 425, 105, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = b.win ? 5 : 3;
    ctx.strokeStyle = b.win ? '#10B981' : '#475569';
    ctx.stroke();

    ctx.font = '800 21px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.fillText(b.name, -20, by + 30);

    ctx.font = '900 24px Inter';
    ctx.fillStyle = b.win ? '#10B981' : '#CBD5E1';
    ctx.textAlign = 'right';
    ctx.fillText(b.bid, 355, by + 30);

    // Bid progress bar
    rr(-20, by + 54, 375, 28, 8);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    const prog = clamp((ms / 85) * b.fill, 0.05, b.fill);
    rr(-20, by + 54, 375 * prog, 28, 8);
    ctx.fillStyle = b.col;
    ctx.fill();
  }

  K.pill(ms >= 90 ? 'WINNER: SNEAKER AD SERVED!' : 'AUTOMATED BIDDING IN PROGRESS...', 0, 230, 32, ms >= 90 ? '#10B981' : '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 5. Cookie & Cache Purge Shield: Shaking off ad trackers */
export function cookiePurgeShield(x, y, s = 1, lt = 0) {
  panel(x, y, s, '#10B981');

  const sweep = clamp((lt % 2.4) / 1.4);
  const sweepX = lerp(-340, 340, sweep);

  // Browser Cache Matrix
  rr(-360, -210, 720, 340, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  const tags = [
    ['COOKIE #8F42', -240, -135],
    ['PIXEL_ID_99', 0, -135],
    ['RETARGET_SHOE', 240, -135],
    ['AD_EXCH_UID', -240, -35],
    ['SESSION_TRACK', 0, -35],
    ['DSP_BID_TAG', 240, -35],
    ['CROSS_SITE_ID', -240, 65],
    ['CACHE_TOKEN', 0, 65],
    ['BEACON_04', 240, 65],
  ];

  for (const [label, tx, ty] of tags) {
    const cleared = sweepX > tx;
    rr(tx - 102, ty - 34, 204, 68, 12);
    ctx.fillStyle = cleared ? '#064E3B' : '#450A0A';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = cleared ? '#10B981' : '#EF4444';
    ctx.stroke();

    ctx.font = '800 18px Inter';
    ctx.fillStyle = cleared ? '#34D399' : '#FCA5A5';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cleared ? 'PURGED' : label, tx, ty);
  }

  // Sweeping Cleaner Bar
  if (sweep < 1) {
    line([[sweepX, -225], [sweepX, 145]], '#38BDF8', 8);
    circle(sweepX, -225, 14, '#38BDF8');
    circle(sweepX, 145, 14, '#38BDF8');
  }

  K.pill('CACHE & COOKIES CLEARED · TRACKER RESET', 0, 220, 32, '#10B981', '#020617', 1);

  ctx.restore();
}
