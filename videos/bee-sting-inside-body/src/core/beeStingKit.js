// Bee Sting Inside Body Kit: Stinger barb pump, melittin pore punch, histamine cascade, capillary vasodilation, and card scrape schematics.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#F59E0B') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1. Hook: Skin Cross-Section Impact + Venom Shockwave */
export function stingImpactHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#F59E0B');

  // Skin layers (Epidermis + Dermis + Bloodstream)
  rr(-390, -20, 780, 90, [14, 14, 0, 0]);
  ctx.fillStyle = '#D97706';
  ctx.fill();
  rr(-390, 70, 780, 190, [0, 0, 18, 18]);
  ctx.fillStyle = '#7F1D1D';
  ctx.fill();

  // Capillary tube in dermis
  rr(-370, 155, 740, 58, 29);
  ctx.fillStyle = '#450A0A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Bee abdomen descending at top
  const thrust = Math.sin(lt * 5) * 8;
  ctx.save();
  ctx.translate(0, -145 + thrust);
  ell(0, -40, 95, 58, '#FACC15', -0.15);
  // Stripes
  for (const sx of [-40, 0, 40]) {
    rr(sx - 10, -88, 20, 94, 8);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
  }
  ctx.restore();

  // Stinger piercing epidermis
  ctx.beginPath();
  ctx.moveTo(-14, -95 + thrust);
  ctx.lineTo(14, -95 + thrust);
  ctx.lineTo(0, 65);
  ctx.closePath();
  ctx.fillStyle = '#E2E8F0';
  ctx.fill();

  // Expanding shockwave rings at impact point
  for (let i = 0; i < 3; i++) {
    const p = ((lt * 1.4 + i * 0.33) % 1);
    ctx.beginPath();
    ctx.arc(0, 55, 25 + p * 140, 0, TAU);
    ctx.strokeStyle = `rgba(239, 68, 68, ${1 - p})`;
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  K.tag('EPIDERMIS', -260, -70, -180, 10, 26, 1);
  K.tag('BLOODSTREAM', 250, 225, 160, 185, 26, 1);
  K.pill('MICROSCOPIC IMMUNE WAR', 0, -255, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 2. Detached Barbed Stinger + Autonomous Ganglion Venom Pump */
export function barbedStingerPump(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Dermis background
  rr(-390, -20, 780, 260, 18);
  ctx.fillStyle = '#451A1A';
  ctx.fill();
  line([[-390, -20], [390, -20]], '#F59E0B', 6);

  // Detached venom sac pulsing at top
  const squeeze = Math.sin(lt * 8) * 10;
  ell(-10, -145, 72 - squeeze * 0.4, 54 + squeeze * 0.5, '#10B981', -0.2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#6EE7B7';
  ctx.stroke();
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VENOM SAC', -10, -145);

  // Autonomous nerve ganglion badge
  circle(85, -155, 28, '#FACC15');
  ctx.font = '900 18px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('PUMP', 85, -155);

  // Barbed lancet shaft driven into tissue
  ctx.beginPath();
  ctx.moveTo(-22, -92);
  ctx.lineTo(22, -92);
  ctx.lineTo(0, 165);
  ctx.closePath();
  ctx.fillStyle = '#CBD5E1';
  ctx.fill();

  // Reverse barbs anchoring into skin
  for (let by = 10; by <= 115; by += 32) {
    const w = lerp(22, 7, by / 140);
    ctx.beginPath();
    ctx.moveTo(-w, by);
    ctx.lineTo(-w - 22, by - 14);
    ctx.lineTo(-w + 2, by + 10);
    ctx.closePath();
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w, by);
    ctx.lineTo(w + 22, by - 14);
    ctx.lineTo(w - 2, by + 10);
    ctx.closePath();
    ctx.fill();
  }

  // Flowing venom drops down central canal
  for (let d = 0; d < 4; d++) {
    const p = (lt * 1.2 + d * 0.25) % 1;
    circle(0, lerp(-80, 185, p), 9, '#34D399');
  }

  K.tag('BACKWARD BARBS LOCK IN SKIN', -240, 90, -34, 65, 24, 1);
  K.tag('DETACHED GANGLION PUMP', 240, -195, 112, -160, 24, 1);
  K.pill('PUMPS VENOM FOR MINUTES', 0, 245, 32, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 3. Melittin Peptide Punching Pores Through Cell Membrane */
export function melittinCellPore(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Top: Extracellular fluid, Bottom: Cytoplasm
  ctx.font = '800 22px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'left';
  ctx.fillText('EXTRACELLULAR VENOM ZONE', -360, -240);
  ctx.fillText('CELL INTERIOR (CYTOPLASM)', -360, 220);

  // Phospholipid bilayer heads (with gap in center for pore!)
  for (let hx = -360; hx <= 360; hx += 34) {
    if (Math.abs(hx) < 75) continue;
    circle(hx, -35, 13, '#38BDF8');
    circle(hx, 35, 13, '#38BDF8');
    line([[hx, -20], [hx, 20]], '#64748B', 3);
  }

  // Melittin peptide cylinders wedging open the pore
  const wedge = Math.sin(lt * 5) * 4;
  for (const side of [-1, 1]) {
    rr(side * (64 + wedge) - 18, -75, 36, 150, 14);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FEF08A';
    ctx.stroke();
  }

  // Cytoplasmic contents leaking out through the punched hole
  for (let k = 0; k < 6; k++) {
    const p = (lt * 0.9 + k * 0.17) % 1;
    const py = lerp(110, -180, p);
    const px = Math.sin(k * 2.1 + p * 4) * (15 + p * 55);
    circle(px, py, 10, '#EF4444');
  }

  K.tag('LIPID BILAYER', -270, -135, -240, -48, 24, 1);
  K.tag('MELITTIN PORE', 240, -135, 78, -50, 24, 1);
  K.pill('LYSIS: CELL MEMBRANE PUNCTURED', 0, 260, 32, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. Nociceptor Pain Signal + Mast Cell Histamine Flood */
export function histamineAlarmCascade(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Left: Mast Cell degranulating histamine waves
  circle(-185, 60, 115, '#7C2D12');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '900 28px Inter';
  ctx.fillStyle = '#FEF08A';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MAST CELL', -185, 60);

  // Radiating histamine granules
  for (let i = 0; i < 8; i++) {
    const an = (i / 8) * TAU + lt * 0.4;
    const dist = 125 + ((lt * 80 + i * 25) % 90);
    circle(-185 + Math.cos(an) * dist, 60 + Math.sin(an) * dist, 11, '#EF4444');
  }

  // Right: Pain Nerve Fiber sending electrical spikes to Spinal Cord
  rr(105, -220, 230, 100, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#BAE6FD';
  ctx.fillText('SPINAL CORD', 220, -170);

  // Nerve axon path
  line([[220, -120], [220, 190]], '#FACC15', 14);
  for (let p = 0; p < 3; p++) {
    const t = (lt * 1.6 + p * 0.33) % 1;
    const sy = lerp(180, -110, t);
    circle(220, sy, 18, '#FFFFFF');
    circle(220, sy, 10, '#EF4444');
  }
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('PAIN RECEPTOR', 220, 225);

  K.pill('HISTAMINE FLOOD + PAIN ALARM', 0, -255, 34, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 5. Capillary Vasodilation & White Blood Cell Cleanup */
export function capillaryVasodilation(x, y, s = 1, lt = 0, cleanupMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel(cleanupMode ? '#10B981' : '#EF4444');

  // Expanded Blood Vessel at bottom
  const vesselH = cleanupMode ? 110 : 155;
  rr(-380, 60, 760, vesselH, 24);
  ctx.fillStyle = '#450A0A';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Swollen Tissue Zone above
  rr(-380, -210, 760, 230, 20);
  ctx.fillStyle = cleanupMode ? '#134E4A' : '#7F1D1D';
  ctx.fill();

  // Flowing Red Blood Cells inside vessel
  const flow = (lt * 180) % 760;
  for (let r = 0; r < 6; r++) {
    const rx = ((r * 130 + flow) % 720) - 360;
    ell(rx, 60 + vesselH * 0.55, 22, 12, '#F87171', 0.2);
  }

  // White Blood Cells (Macrophages) migrating up and gobbling green venom fragments
  for (let w = 0; w < 3; w++) {
    const wx = -220 + w * 220 + Math.sin(lt * 2 + w) * 20;
    const wy = cleanupMode ? -95 + Math.cos(lt * 3 + w) * 18 : lerp(100, -80, (lt * 0.6 + w * 0.3) % 1);
    circle(wx, wy, 44, '#F8FAFC');
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    // Nucleus
    ell(wx - 8, wy, 18, 13, '#6366F1', 0.4);
    ctx.font = '800 18px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.fillText('WBC', wx + 10, wy + 5);

    if (cleanupMode) {
      // Venom fragment being engulfed
      const fragDist = 65 - ((lt * 40 + w * 15) % 45);
      circle(wx + fragDist, wy - 10, 10, '#34D399');
    }
  }

  if (cleanupMode) {
    K.pill('DAYS 1 - 3: MACROPHAGE CLEANUP', 0, -255, 32, '#10B981', '#020617', 1);
    K.tag('SWELLING RECEDES', 230, -160, 140, -110, 24, 1);
  } else {
    K.pill('VASODILATION: IMMUNE SURGE', 0, -255, 34, '#EF4444', '#FFFFFF', 1);
    K.tag('FLUID + WBC LEAKAGE', -210, 20, -120, 65, 24, 1);
  }

  ctx.restore();
}

/** 6. Credit Card Lateral Scrape vs Tweezers Squeeze */
export function creditCardScrape(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Left: WRONG - Tweezers squeezing venom sac
  rr(-395, -210, 365, 420, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  line([[-380, 110], [-45, 110]], '#D97706', 8);
  // Venom sac pinched
  circle(-215, 25, 32, '#10B981');
  line([[-265, -80], [-240, 20]], '#94A3B8', 10);
  line([[-165, -80], [-190, 20]], '#94A3B8', 10);
  K.redX(-215, -10, 0.45, 0.9);
  K.pill('PINCHING SQUEEZES VENOM', -215, 165, 22, '#EF4444', '#FFFFFF', 1);

  // Right: RIGHT - Credit Card scraping flat along skin
  rr(30, -210, 365, 420, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  line([[45, 110], [380, 110]], '#D97706', 8);
  const slide = ((lt * 90) % 130) - 65;
  ctx.save();
  ctx.translate(215 + slide, 45);
  ctx.rotate(-0.45);
  rr(-70, -45, 140, 90, 10);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  rr(-70, -25, 140, 18, 0);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.restore();

  // Stinger flicked away
  circle(295, 92, 8, '#E2E8F0');
  K.pill('SCRAPE FLAT WITH CARD', 215, 165, 24, '#10B981', '#020617', 1);
  K.pill('FIRST AID REMOVAL RULE', 0, -255, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}
