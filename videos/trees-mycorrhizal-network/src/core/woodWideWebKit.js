// Wood Wide Web Kit: Forest biological internet, soil horizon topology, mycorrhizal hyphae junction, carbon transfer, and beetle/tannin defense network.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function drawPineTree(tx, ty, scale, crownColor = '#10B981', trunkColor = '#78350F', glowColor = null) {
  ctx.save();
  ctx.translate(tx, ty);
  ctx.scale(scale, scale);
  // Trunk
  rr(-14, -90, 28, 100, 6);
  ctx.fillStyle = trunkColor;
  ctx.fill();
  // Layered canopy triangles
  const tiers = [
    [0, -230, -68, -135, 68, -135],
    [0, -185, -86, -85, 86, -85],
    [0, -135, -102, -35, 102, -35],
  ];
  if (glowColor) {
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 22;
  }
  for (const [x1, y1, x2, y2, x3, y3] of tiers) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.fillStyle = crownColor;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#064E3B';
    ctx.stroke();
  }
  ctx.restore();
}

/** 1 · Forest Canopy + Glowing Underground Mycorrhizal Internet Hero */
export function forestInternetHero(x, y, s = 1, lt = 0, mode = 'hook') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = mode === 'superorganism' ? '#10B981' : '#38BDF8';
  ctx.stroke();

  // Sky / Above-ground zone
  rr(-410, -300, 820, 290, [20, 20, 0, 0]);
  ctx.fillStyle = '#1E293B';
  ctx.fill();

  // Underground soil strata
  rr(-410, -10, 820, 310, [0, 0, 20, 20]);
  ctx.fillStyle = '#1C130E';
  ctx.fill();
  line([[-410, -10], [410, -10]], '#10B981', 4);

  // Tree positions
  const trees = mode === 'superorganism'
    ? [[-310, 0.72], [-155, 0.92], [0, 1.15], [160, 0.88], [310, 0.7]]
    : [[-260, 0.85], [0, 1.15], [260, 0.82]];

  // Underground root hubs + fungal fiber-optic cables
  const hubs = trees.map(([tx, sc]) => [tx, 95 + sc * 40]);
  for (let i = 0; i < hubs.length; i++) {
    const [tx] = trees[i];
    const [hx, hy] = hubs[i];
    // Root branches from trunk base into hub
    line([[tx, -8], [tx - 35, 55], [hx, hy]], '#92400E', 6);
    line([[tx, -8], [tx + 30, 50], [hx, hy]], '#92400E', 6);
  }

  // Inter-tree fungal cables with animated light packets
  for (let i = 0; i < hubs.length - 1; i++) {
    const [x1, y1] = hubs[i];
    const [x2, y2] = hubs[i + 1];
    const mx = (x1 + x2) / 2;
    const my = Math.max(y1, y2) + 55;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Animated signal packet along curve
    const t = (lt * 0.75 + i * 0.31) % 1;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2;
    circle(px, py, 9, '#FACC15');
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FEF08A';
    ctx.stroke();
  }

  // Secondary deep web lattice
  for (let i = 0; i < hubs.length; i++) {
    const [hx, hy] = hubs[i];
    line([[hx, hy], [hx - 75, hy + 85]], 'rgba(16, 185, 129, 0.45)', 3);
    line([[hx, hy], [hx + 75, hy + 80]], 'rgba(16, 185, 129, 0.45)', 3);
    const pulse = 1 + Math.sin(lt * 5 + i) * 0.16;
    circle(hx, hy, 16 * pulse, '#10B981');
    circle(hx, hy, 7, '#ECFDF5');
  }

  // Draw trees on top of ground line
  for (const [tx, sc] of trees) {
    drawPineTree(tx, -12, sc, mode === 'superorganism' ? '#34D399' : '#10B981');
  }

  K.pill(
    mode === 'superorganism' ? 'COOPERATIVE FOREST SUPERORGANISM' : 'BIOLOGICAL FIBER-OPTIC GRID',
    0, 260, 28, '#020617', '#38BDF8', 1
  );

  ctx.restore();
}

/** 2 · Soil Horizon Cutaway: Boot Surface vs Wood Wide Web Strata */
export function soilCrossSectionTopology(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Forest floor grass line
  rr(-390, -240, 780, 100, [16, 16, 0, 0]);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  rr(-390, -140, 780, 26, 0);
  ctx.fillStyle = '#15803D';
  ctx.fill();

  // Stylized hiker boot sole on the surface ("beneath your feet")
  rr(-90, -210, 140, 52, 14);
  ctx.fillStyle = '#D97706';
  ctx.fill();
  rr(-95, -162, 170, 22, 8);
  ctx.fillStyle = '#111827';
  ctx.fill();
  K.pill('FOREST FLOOR (0 cm)', 210, -185, 22, '#334155', '#F8FAFC', 1);

  // Soil strata bands
  const bands = [
    { y: -114, h: 110, col: '#451A03', label: 'TOPSOIL HUMUS' },
    { y: -4, h: 140, col: '#29150A', label: 'MYCORRHIZAL ZONE' },
    { y: 136, h: 144, col: '#170D08', label: 'DEEP MINERAL LAYER' },
  ];
  for (const b of bands) {
    rr(-390, b.y, 780, b.h, 0);
    ctx.fillStyle = b.col;
    ctx.fill();
    ctx.font = '700 20px Inter';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.5)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, -370, b.y + 28);
  }

  // Dense fungal mesh topology in middle zone
  const nodes = [
    [-280, 40], [-160, 95], [-40, 35], [85, 105], [210, 45], [310, 90],
    [-210, 195], [-70, 175], [65, 215], [220, 185],
  ];
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
    [0, 6], [1, 6], [1, 7], [2, 7], [3, 7], [3, 8], [4, 8], [4, 9], [5, 9],
    [6, 7], [7, 8], [8, 9],
  ];

  for (let i = 0; i < edges.length; i++) {
    const [a, b] = edges[i];
    line([nodes[a], nodes[b]], '#38BDF8', 4);
    const t = (lt * 0.9 + i * 0.17) % 1;
    const px = lerp(nodes[a][0], nodes[b][0], t);
    const py = lerp(nodes[a][1], nodes[b][1], t);
    circle(px, py, 6, '#FACC15');
  }
  for (const [nx, ny] of nodes) {
    circle(nx, ny, 12, '#020617');
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
  }

  K.pill('WOOD WIDE WEB: 300+ METERS PER GRAM OF SOIL', 0, -278, 26, '#FACC15', '#020617', 1);
  ctx.restore();
}

/** 3 · Microscopic Root-Tip & Mycorrhizal Hyphae Sheath Junction */
export function rootHyphaeJunction(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#34D399';
  ctx.stroke();

  // Magnifier microscope ring
  circle(0, 15, 240, '#1E1B18');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Root tip entering from top-left
  ctx.beginPath();
  ctx.moveTo(-220, -140);
  ctx.quadraticCurveTo(-80, -30, 10, 20);
  ctx.lineWidth = 64;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#92400E';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-220, -140);
  ctx.quadraticCurveTo(-80, -30, 10, 20);
  ctx.lineWidth = 34;
  ctx.strokeStyle = '#D97706';
  ctx.stroke();

  // Fungal mantle sheath wrapping the root tip
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.38;
    const sx = 10 + Math.cos(a) * 45;
    const sy = 20 + Math.sin(a) * 45;
    const ex = 150 + Math.cos(a * 1.4) * 90;
    const ey = 45 + Math.sin(a * 1.4) * 140;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo((sx + ex) / 2, sy + i * 18, ex, ey);
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Nutrient dots flowing between root & hyphae
    const p = (lt * 0.8 + (i + 3) * 0.14) % 1;
    const qx = lerp(sx, ex, p);
    const qy = lerp(sy, ey, p);
    circle(qx, qy, 7, i % 2 === 0 ? '#FACC15' : '#38BDF8');
  }

  // Labels inside card
  K.pill('TREE ROOT TIP', -205, -225, 26, '#D97706', '#020617', 1);
  K.pill('HYPHAE FUNGAL THREADS', 180, -225, 24, '#34D399', '#020617', 1);
  K.pill('CARBON OUT  <--->  PHOSPHORUS & WATER IN', 0, 270, 24, '#1E293B', '#E2E8F0', 1);

  ctx.restore();
}

/** 4 · Mother Tree Nourishing Shaded Sapling via Fungal Cable */
export function motherTreeCarbonTransfer(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Sunlight rays at top-left hitting Mother Tree only
  for (let i = 0; i < 4; i++) {
    line([[-380 + i * 48, -295], [-260 + i * 48, -195]], 'rgba(250, 204, 21, 0.55)', 5);
  }
  // Shade cloud over right sapling
  ell(230, -210, 145, 48, '#334155');
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SHADED UNDERSTORY', 230, -210);

  // Ground horizon
  rr(-410, 20, 820, 280, [0, 0, 20, 20]);
  ctx.fillStyle = '#1C130E';
  ctx.fill();
  line([[-410, 20], [410, 20]], '#10B981', 4);

  // Mother tree (left, large) and Sapling (right, small)
  drawPineTree(-220, 18, 1.25, '#10B981', '#78350F', '#FACC15');
  drawPineTree(230, 18, 0.55, '#6EE7B7', '#92400E');

  // Underground fungal highway cable
  ctx.beginPath();
  ctx.moveTo(-220, 25);
  ctx.bezierCurveTo(-200, 200, 200, 200, 230, 25);
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
  ctx.lineWidth = 18;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-220, 25);
  ctx.bezierCurveTo(-200, 200, 200, 200, 230, 25);
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Flowing sugar / C-14 packets from Mother Tree -> Sapling
  for (let k = 0; k < 5; k++) {
    const t = (lt * 0.55 + k * 0.2) % 1;
    const mt = 1 - t;
    const px = mt * mt * mt * (-220) + 3 * mt * mt * t * (-200) + 3 * mt * t * t * (200) + t * t * t * (230);
    const py = mt * mt * mt * 25 + 3 * mt * mt * t * 200 + 3 * mt * t * t * 200 + t * t * t * 25;
    circle(px, py, 16, '#FACC15');
    ctx.font = '900 16px Inter';
    ctx.fillStyle = '#020617';
    ctx.fillText('C', px, py);
  }

  K.pill('MOTHER TREE', -220, 245, 26, '#FACC15', '#020617', 1);
  K.pill('SAPLING +SUGAR', 230, 245, 26, '#34D399', '#020617', 1);

  ctx.restore();
}

/** 5 · Beetle Attack Chemical Distress Signal & Neighbor Tannin Defense */
export function beetleDefenseNetwork(x, y, s = 1, lt = 0, stage = 'distress') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stage === 'distress' ? '#EF4444' : '#34D399';
  ctx.stroke();

  rr(-410, 25, 820, 275, [0, 0, 20, 20]);
  ctx.fillStyle = '#1C130E';
  ctx.fill();
  line([[-410, 25], [410, 25]], '#475569', 4);

  // Left: Attacked Tree (amber/red stressed canopy)
  drawPineTree(-235, 22, 1.0, '#D97706', '#78350F');
  // Beetle silhouettes attacking left tree
  for (let b = 0; b < 3; b++) {
    const bx = -280 + b * 42 + Math.sin(lt * 10 + b) * 6;
    const by = -140 + (b % 2) * 45;
    ell(bx, by, 14, 9, '#EF4444', 0.3);
    circle(bx + 12, by, 5, '#020617');
  }

  // Right: Neighbor Tree (normal in distress stage, glowing tannin-armored in tannin stage)
  const rightColor = stage === 'tannin' ? '#38BDF8' : '#10B981';
  drawPineTree(235, 22, 1.0, rightColor, '#78350F', stage === 'tannin' ? '#38BDF8' : null);

  if (stage === 'tannin') {
    // Defensive tannin shield dome over neighbor canopy
    ctx.beginPath();
    ctx.arc(235, -105, 130, Math.PI, TAU);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    K.pill('TANNIN DEFENSE ACTIVE!', 235, -265, 24, '#38BDF8', '#020617', 1);
  } else {
    K.pill('BEETLE ATTACK!', -235, -265, 26, '#EF4444', '#FFFFFF', 1);
  }

  // Underground distress pulse cable
  ctx.beginPath();
  ctx.moveTo(-235, 30);
  ctx.quadraticCurveTo(0, 210, 235, 30);
  ctx.strokeStyle = stage === 'distress' ? '#EF4444' : '#F59E0B';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Chemical alert waves moving left -> right
  for (let p = 0; p < 4; p++) {
    const t = (lt * 0.9 + p * 0.25) % 1;
    const mt = 1 - t;
    const px = mt * mt * (-235) + 2 * mt * t * 0 + t * t * 235;
    const py = mt * mt * 30 + 2 * mt * t * 210 + t * t * 30;
    circle(px, py, 14, '#EF4444');
    circle(px, py, 6, '#FEF08A');
  }

  K.pill(
    stage === 'distress' ? 'CHEMICAL SOS SIGNAL VIA HYPHAE' : 'NEIGHBOR PRE-ARMS TOXIC TANNINS',
    0, 250, 26, stage === 'distress' ? '#7F1D1D' : '#064E3B', '#FFFFFF', 1
  );

  ctx.restore();
}
