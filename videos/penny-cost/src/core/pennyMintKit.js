// Penny Cost Kit: US Mint loss ledger, 3.07c cost breakdown, 97.5% zinc core cutaway, lobbying/rounding triad, and global 1c retirement.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. US Mint Penny Deficit Hero: 1c coin vs -$56M/yr minting loss */
export function mintLossHero(x, y, s = 1, lt = 0, retired = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = retired ? '#10B981' : '#EF4444';
  ctx.stroke();

  // Left: Copper-plated Penny Emblem
  const pulse = Math.sin(lt * 5) * 4;
  circle(-180, -20, 148 + pulse, '#9A3412');
  circle(-180, -20, 134 + pulse, '#D97706');
  circle(-180, -20, 114 + pulse, '#B45309');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FDBA74';
  ctx.stroke();

  ctx.font = '900 84px Inter';
  ctx.fillStyle = '#FEF3C7';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1¢', -180, -26);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FDE68A';
  ctx.fillText('FACE VALUE', -180, 48);

  if (retired) {
    K.redX(-180, -20, 0.55, 0.9);
  }

  // Right: US Mint Deficit Meter
  rr(10, -210, 370, 380, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('U.S. MINT LEDGER', 195, -165);

  // Animated falling loss bars
  const drop = clamp((lt * 1.4) % 1, 0, 1);
  rr(50, -115, 290, 64, 14);
  ctx.fillStyle = '#020617';
  ctx.fill();
  rr(50, -115, retired ? 290 : 94, 64, 14);
  ctx.fillStyle = retired ? '#10B981' : '#38BDF8';
  ctx.fill();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(retired ? 'SAVINGS MODE' : 'VALUE: 1.00¢', 195, -83);

  rr(50, -25, 290, 64, 14);
  ctx.fillStyle = '#020617';
  ctx.fill();
  rr(50, -25, retired ? 40 : 290, 64, 14);
  ctx.fillStyle = retired ? '#334155' : '#EF4444';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(retired ? 'MINTING: $0' : 'COST: 3.07¢', 195, 7);

  // Big readout
  ctx.font = '900 44px Inter';
  ctx.fillStyle = retired ? '#34D399' : '#F87171';
  ctx.fillText(retired ? '+$56M / YR' : '-$56M / YR', 195, 105);

  // Flowing coin ticks along bottom
  for (let i = 0; i < 6; i++) {
    const cx = -340 + ((i * 140 + lt * 90) % 720);
    circle(cx, 235, 22, '#B45309');
    ctx.font = '900 16px Inter';
    ctx.fillStyle = '#FEF3C7';
    ctx.fillText('1¢', cx, 235);
    ctx.font = '800 16px Inter';
    ctx.fillStyle = retired ? '#34D399' : '#EF4444';
    ctx.fillText(retired ? '0¢' : '-2.07¢', cx + 48, 235);
  }
  void drop;

  ctx.restore();
}

/** 2. Production Cost Breakdown: 1.00c Face Value vs 3.07c Production Stack */
export function pennyCostBreakdown(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Horizontal baseline
  line([[-340, 175], [340, 175]], '#475569', 5);

  // Left Bar: 1.00c Face Value
  const h1 = 110;
  rr(-240, 175 - h1, 150, h1, 14);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.font = '900 34px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1.00¢', -165, 175 - h1 - 34);
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('FACE VALUE', -165, 215);

  // Right Stacked Bar: 3.07c Production Cost (Metal + Minting)
  const anim = clamp(0.3 + Math.sin(lt * 2.5) * 0.03 + 0.7, 0, 1);
  const hMetal = 258 * anim;
  const hMint = 80 * anim;

  // Metal cost segment (bottom)
  rr(50, 175 - hMetal, 190, hMetal, [0, 0, 12, 12]);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();
  // Minting & distribution segment (top)
  rr(50, 175 - hMetal - hMint, 190, hMint, [12, 12, 0, 0]);
  ctx.fillStyle = '#EF4444';
  ctx.fill();

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('2.34¢ METAL', 145, 175 - hMetal / 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('0.73¢ MINTING', 145, 175 - hMetal - hMint / 2);

  ctx.font = '900 40px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('3.07¢ TOTAL', 145, 175 - hMetal - hMint - 36);
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('UNIT COST', 145, 215);

  // Red deficit bracket between 1.00c and 3.07c
  line([[-70, 175 - h1], [25, 175 - h1]], '#94A3B8', 3);
  line([[-70, 175 - hMetal - hMint], [25, 175 - hMetal - hMint]], '#EF4444', 3);
  line([[-22, 175 - h1], [-22, 175 - hMetal - hMint]], '#EF4444', 6);
  K.pill('-2.07¢ LOSS / COIN', -22, -45, 24, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 3. Cross-Section Cutaway: 1982 Solid Copper vs Modern 97.5% Zinc Core */
export function zincCoreCutaway(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Top comparison: Pre-1982 Solid Copper slab
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#FDBA74';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PRE-1982: 95% SOLID COPPER', 0, -245);

  rr(-310, -215, 620, 74, 16);
  ctx.fillStyle = '#B45309';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FDBA74';
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#FEF3C7';
  ctx.fillText('Cu  95% COPPER  /  5% ZINC', 0, -178);

  // Bottom Main Cutaway: Post-1982 Zinc Core + 2.5% Copper Plating
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('POST-1982: COPPER-PLATED ZINC', 0, -85);

  // Outer copper shell (thin 2.5% cladding)
  rr(-330, -45, 660, 220, 28);
  ctx.fillStyle = '#D97706';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FDBA74';
  ctx.stroke();

  // Massive inner 97.5% Zinc core
  const scan = Math.sin(lt * 3) * 140;
  rr(-308, -23, 616, 176, 18);
  ctx.fillStyle = '#64748B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#CBD5E1';
  ctx.stroke();

  // Metallic scan sheen inside zinc core
  rr(scan - 30, -18, 60, 166, 10);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();

  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#F8FAFC';
  ctx.fillText('97.5% ZINC CORE (Zn)', 0, 52);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('MELTING POINT: 419°C  •  LOW COST ALLOY', 0, 104);

  // Pointer callout to thin 2.5% plating
  line([[-260, -34], [-260, -110]], '#FDBA74', 4);
  K.pill('2.5% COPPER PLATING (Cu)', 0, 232, 30, '#D97706', '#020617', 1);

  ctx.restore();
}

/** 4. Billions Minted Conveyor + Political Triad (Lobbying, Charity, Price Rounding) */
export function pennyPoliticsTriad(x, y, s = 1, lt = 0, mode = 'triad') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  if (mode === 'mint') {
    // High-speed coin press conveyor
    rr(-360, -210, 720, 160, 22);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#64748B';
    ctx.stroke();

    const pressY = -170 + Math.abs(Math.sin(lt * 8)) * 45;
    rr(-90, pressY, 180, 70, 12);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.font = '900 24px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MINT STAMP', 0, pressY + 35);

    // Conveyor belt
    rr(-360, 40, 720, 42, 20);
    ctx.fillStyle = '#334155';
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      const cx = -320 + ((i * 130 + lt * 180) % 680);
      circle(cx, 12, 26, '#D97706');
      ctx.font = '900 18px Inter';
      ctx.fillStyle = '#FEF3C7';
      ctx.fillText('1¢', cx, 12);
    }

    ctx.font = '900 44px Inter';
    ctx.fillStyle = '#FACC15';
    ctx.fillText('3.2 BILLION+ / YEAR', 0, 155);
    K.pill('WHY KEEP PRINTING LOSSES?', 0, 232, 30, '#EF4444', '#FFFFFF', 1);
    ctx.restore();
    return;
  }

  // Three structural pillars keeping the penny alive
  const cards = [
    { cx: -255, title: 'ZINC LOBBY', sub: 'RAW METAL', stat: 'MINING CONTRACTS', col: '#38BDF8', icon: 'Zn' },
    { cx: 0, title: 'CHARITY JARS', sub: 'PENNY DRIVES', stat: 'MICRO DONATIONS', col: '#10B981', icon: '♥' },
    { cx: 255, title: 'ROUNDING FEAR', sub: '$4.99 → $5.00', stat: 'RETAIL ANXIETY', col: '#F59E0B', icon: '¢' },
  ];

  // Center connector lines
  line([[-255, 10], [0, -150], [255, 10]], '#475569', 5);
  K.pill('3 FORCES BLOCKING RETIREMENT', 0, -210, 30, '#FACC15', '#020617', 1);

  for (let i = 0; i < cards.length; i++) {
    const c = cards[i];
    const bob = Math.sin(lt * 4 + i * 1.4) * 6;
    rr(c.cx - 115, -70 + bob, 230, 300, 22);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = c.col;
    ctx.stroke();

    circle(c.cx, 10 + bob, 44, c.col);
    ctx.font = '900 32px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.icon, c.cx, 10 + bob);

    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(c.title, c.cx, 95 + bob);
    ctx.font = '800 18px Inter';
    ctx.fillStyle = c.col;
    ctx.fillText(c.sub, c.cx, 138 + bob);
    ctx.font = '700 15px Inter';
    ctx.fillStyle = '#94A3B8';
    ctx.fillText(c.stat, c.cx, 182 + bob);
  }

  ctx.restore();
}

/** 5. Global Comparison: Canada & Australia Abolished 1c Coins */
export function globalEliminationMap(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  const countries = [
    { cx: -195, name: 'AUSTRALIA', year: '1992', saved: 'NO 1¢ / 2¢', col: '#10B981' },
    { cx: 195, name: 'CANADA', year: '2012', saved: '$11M+ / YR SAVED', col: '#38BDF8' },
  ];

  for (let i = 0; i < countries.length; i++) {
    const ct = countries[i];
    rr(ct.cx - 170, -230, 340, 270, 22);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = ct.col;
    ctx.stroke();

    ctx.font = '900 30px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ct.name, ct.cx, -180);

    circle(ct.cx, -100, 42, '#B45309');
    ctx.font = '900 26px Inter';
    ctx.fillStyle = '#FEF3C7';
    ctx.fillText('1¢', ct.cx, -100);
    K.redX(ct.cx, -100, 0.22, 0.95);

    ctx.font = '800 22px Inter';
    ctx.fillStyle = ct.col;
    ctx.fillText(`RETIRED ${ct.year}`, ct.cx, -25);
    ctx.font = '700 18px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(ct.saved, ct.cx, 12);
  }

  // Bottom Swedish Rounding Bar
  rr(-365, 80, 730, 175, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('CASH ROUNDING RULE (ELECTRONIC EXACT)', 0, 122);

  const pulse = 0.5 + 0.5 * Math.sin(lt * 4);
  ctx.font = '900 30px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('1¢ / 2¢ → 0¢     •     3¢ / 4¢ → 5¢', 0, 185);
  circle(-310, 185, 8 + pulse * 4, '#10B981');
  circle(310, 185, 8 + pulse * 4, '#10B981');

  ctx.restore();
}
