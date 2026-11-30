// Brain Freeze Explainer Kit: Clean 2D flat architectural vector components for palate neurovascular anatomy & referred pain optics.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Ice cream palate contact & stabbing forehead headache hero */
export function brainFreezeHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Background medical blueprint container
  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Anatomical Head Silhouette (Side Profile)
  ctx.beginPath();
  // Forehead & Cranium dome
  ctx.arc(-30, -50, 180, -2.8, -0.2, false);
  // Nose
  ctx.lineTo(180, 20);
  ctx.lineTo(145, 50);
  // Upper Lip & Mouth Cavity
  ctx.lineTo(160, 80);
  ctx.lineTo(110, 80); // Into mouth
  // Roof of mouth (Palate)
  ctx.quadraticCurveTo(40, 65, 0, 95);
  // Lower jaw & Chin
  ctx.lineTo(110, 130);
  ctx.lineTo(145, 140);
  ctx.lineTo(135, 175);
  // Mandible back to neck
  ctx.lineTo(0, 195);
  ctx.lineTo(-50, 250);
  ctx.lineTo(-170, 250);
  ctx.lineTo(-200, 30);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Ice Cream Cone in mouth
  rr(110, 70, 70, 35, 8);
  ctx.fillStyle = '#38BDF8'; // Cold ice scoop
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#E0F2FE';
  ctx.stroke();

  // Ice cream cone waffle
  ctx.beginPath();
  ctx.moveTo(180, 70);
  ctx.lineTo(260, 110);
  ctx.lineTo(180, 105);
  ctx.closePath();
  ctx.fillStyle = '#D97706';
  ctx.fill();

  // Cold Frost Crystalline Spikes radiating from Palate (roof of mouth)
  const frostPulse = Math.sin(lt * 12) * 6;
  const palateX = 40, palateY = 70;
  circle(palateX, palateY, 20 + frostPulse, '#0284C7');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Stabbing Neurological Pain Line: Palate -> Forehead
  const painProg = (lt * 3) % 1;
  ctx.save();
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 8;
  ctx.shadowColor = '#F87171';
  ctx.shadowBlur = 24;
  ctx.beginPath();
  // Palate up to Trigeminal Ganglion
  ctx.moveTo(palateX, palateY);
  ctx.lineTo(0, -10);
  // Trigeminal Ganglion up to Forehead / Temple
  ctx.lineTo(85, -120);
  ctx.stroke();
  ctx.restore();

  // Forehead Pain Burst Lightning
  const foreheadX = 85, foreheadY = -120;
  for (let l = 0; l < 8; l++) {
    const la = (l / 8) * TAU + lt * 3;
    const lr = 25 + Math.sin(lt * 15 + l) * 15;
    line([[foreheadX, foreheadY], [foreheadX + Math.cos(la) * lr, foreheadY + Math.sin(la) * lr]], '#EF4444', 4);
  }
  circle(foreheadX, foreheadY, 16, '#FEE2E2');

  K.tag('COLD PALATE CONTACT (-5°C)', -240, 120, palateX, palateY, 32, 1);
  K.tag('REFERRED FOREHEAD PAIN', 220, -160, foreheadX, foreheadY, 34, 1);
  K.tag('SPHENOPALATINE GANGLION', -220, -70, 0, -10, 32, 1);

  ctx.restore();
}

/** Palate Neurovascular Anatomy: Arteries and Nerve Bundles */
export function palateAnatomyBlueprint(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Sagittal Cutaway of Roof of Mouth & Cranial Base
  rr(-360, -120, 720, 260, 24);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#475569';
  ctx.stroke();

  // Hard Palate Bone Profile
  ctx.beginPath();
  ctx.moveTo(-340, 40);
  ctx.quadraticCurveTo(0, 10, 340, 30);
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#F1F5F9'; // Palate bone
  ctx.stroke();

  // Soft Mucous Membrane Tissue
  ctx.beginPath();
  ctx.moveTo(-340, 58);
  ctx.quadraticCurveTo(0, 28, 340, 48);
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#FB7185'; // Vascular mucosa
  ctx.stroke();

  // Palatine Artery Network branching along palate
  for (let a = -260; a <= 260; a += 80) {
    const pulse = Math.sin(lt * 8 + a * 0.05) * 4;
    // Artery loop
    circle(a, 0, 18 + pulse, '#EF4444');
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FCA5A5';
    ctx.stroke();
    line([[a, -40], [a, 0]], '#EF4444', 6);
  }

  // Sphenopalatine Ganglion Nerve Hub
  circle(0, -70, 32, '#FACC15');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#FEF08A';
  ctx.stroke();

  // Nerve connections radiating
  for (let n = -240; n <= 240; n += 80) {
    line([[0, -70], [n, -5]], '#FACC15', 3);
  }

  K.pill('SPHENOPALATINE GANGLION (NERVE HUB)', 0, -230, 38, '#FACC15', '#020617', 1);
  K.tag('PALATINE ARTERIES', -240, 160, -180, 5, 32, 1);
  K.tag('HARD PALATE ROOF', 240, 160, 180, 35, 32, 1);

  ctx.restore();
}

/** Vasoconstriction vs Vasodilation Artery Physics */
export function vasoconstrictionDilationDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Left Panel: Stage 1 Constriction
  rr(-430, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Right Panel: Stage 2 Rebound Dilation
  rr(20, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  K.pill('1. INSTANT CONSTRICTION', -225, -240, 34, '#38BDF8', '#020617', 1);
  K.pill('2. REBOUND EMERGENCY DILATION', 225, -240, 34, '#EF4444', '#FFFFFF', 1);

  // Stage 1: Artery squeezed tight by freezing cold
  circle(-225, -30, 110, '#1E293B');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Constricted lumen (tiny pinhole)
  circle(-225, -30, 24, '#0284C7');
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Compression arrows squeezing in
  for (let a = 0; a < 4; a++) {
    const an = (a / 4) * TAU;
    const ax = -225 + Math.cos(an) * 80;
    const ay = -30 + Math.sin(an) * 80;
    line([[ax, ay], [-225 + Math.cos(an) * 45, -30 + Math.sin(an) * 45]], '#38BDF8', 5);
  }

  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.textAlign = 'center';
  ctx.fillText('TEMPERATURE DEFENSE', -225, 140);
  ctx.font = '500 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Arteries clamp shut to keep brain warm', -225, 180);

  // Stage 2: Rebound Dilation (Artery violently engorged with hot blood)
  circle(225, -30, 110, '#1E293B');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Dilated lumen (massive expanded diameter)
  const dilatePulse = Math.sin(lt * 10) * 8;
  circle(225, -30, 85 + dilatePulse, '#EF4444');
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#FCA5A5';
  ctx.stroke();

  // Expansion burst lines stretching artery wall
  for (let a = 0; a < 6; a++) {
    const an = (a / 6) * TAU + lt * 2;
    line([[225 + Math.cos(an) * 85, -30 + Math.sin(an) * 85], [225 + Math.cos(an) * 125, -30 + Math.sin(an) * 125]], '#EF4444', 4);
  }

  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.fillText('MASSIVE BLOOD SURGE', 225, 140);
  ctx.font = '500 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Vessel wall stretch triggers pain receptors', 225, 180);

  ctx.restore();
}

/** Trigeminal Nerve Referred Pain Neurological Routing */
export function trigeminalReferredPainMap(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Central Brain & Nerve Root Schematic
  // Brain Cortex (Interpretation Center)
  circle(-140, -80, 120, '#1E293B');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();
  K.tag('SENSORY CORTEX', -140, -220, -140, -140, 32, 1);

  // Trigeminal Ganglion (CN V) Junction Root
  circle(60, 20, 42, '#FACC15');
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#FEF08A';
  ctx.stroke();
  K.tag('TRIGEMINAL GANGLION (ROOT)', 240, -40, 100, 10, 32, 1);

  // Branch 1: Ophthalmic Branch V1 (Forehead & Eyes)
  line([[60, 20], [280, -130]], '#EF4444', 7);
  circle(280, -130, 20, '#EF4444');
  K.tag('V1: FOREHEAD & EYES (FALSE ALARM)', 240, -190, 280, -130, 32, 1);

  // Branch 2: Maxillary Branch V2 (Roof of Mouth / Palate)
  line([[60, 20], [280, 150]], '#0284C7', 7);
  circle(280, 150, 20, '#0284C7');
  K.tag('V2: PALATE (TRUE COLD SOURCE)', 240, 210, 280, 150, 32, 1);

  // Common Highway into Brain
  line([[60, 20], [-40, -60]], '#A855F7', 10);

  // Confusion question mark badge
  circle(-140, -80, 48, '#EF4444');
  ctx.font = '900 48px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', -140, -80);

  K.pill('SHARED NERVE PATHWAY CONFUSES THE BRAIN', 0, 270, 36, '#FACC15', '#020617', 1);

  ctx.restore();
}

/** The Instant Cure: Tongue warming roof of mouth */
export function brainFreezeCureDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Roof of mouth palate profile
  ctx.beginPath();
  ctx.moveTo(-320, -50);
  ctx.quadraticCurveTo(0, -90, 320, -60);
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#F1F5F9';
  ctx.stroke();

  // Warm muscular tongue pressing UP against palate
  ctx.beginPath();
  ctx.moveTo(-280, 80);
  ctx.quadraticCurveTo(0, -65, 280, 70);
  ctx.quadraticCurveTo(0, 180, -280, 80);
  ctx.closePath();
  ctx.fillStyle = '#F43F5E';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#FDA4AF';
  ctx.stroke();

  // Heat Waves radiating from tongue into palate (37°C)
  const heatPulse = (lt * 5) % 2;
  for (let h = 1; h <= 4; h++) {
    const hy = -65 - h * 18 - heatPulse * 8;
    ctx.beginPath();
    ctx.moveTo(-180, hy);
    ctx.quadraticCurveTo(0, hy - 15, 180, hy);
    ctx.strokeStyle = `rgba(251, 113, 133, ${0.8 / h})`;
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  // Large Green Checkmark Badge
  circle(0, 160, 52, '#10B981');
  ctx.beginPath();
  ctx.moveTo(-22, 160);
  ctx.lineTo(-6, 176);
  ctx.lineTo(24, 146);
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  K.pill('PRESS WARM TONGUE FLAT AGAINST PALATE', 0, -230, 42, '#10B981', '#020617', 1);
  K.pill('37°C BODY HEAT IMMEDIATELY STABILIZES ARTERIES', 0, 250, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}
