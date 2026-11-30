// Cat's Eyes Explainer Kit: Clean 2D architectural vector components for feline ocular optics & tapetum lucidum physics.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** Cat head silhouette with sweeping headlight cone & glowing retroreflective eyes */
export function catNightHeadlightHero(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Night environment vignette
  rr(-420, -320, 840, 640, 32);
  ctx.fillStyle = '#0B0F19';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#1E293B';
  ctx.stroke();

  // Headlight beam cone sweeping across from upper-left
  const sweep = Math.sin(lt * 2.5) * 60;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-360, -260);
  ctx.lineTo(80 + sweep, 240);
  ctx.lineTo(-120 + sweep, 260);
  ctx.closePath();
  const grad = ctx.createRadialGradient(-360, -260, 40, 0, 0, 480);
  grad.addColorStop(0, 'rgba(255, 245, 180, 0.45)');
  grad.addColorStop(0.7, 'rgba(255, 230, 100, 0.15)');
  grad.addColorStop(1, 'rgba(255, 230, 100, 0)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Cat head silhouette (architectural flat blueprint)
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  // Left ear
  ctx.moveTo(-160, -60);
  ctx.lineTo(-210, -220);
  ctx.lineTo(-90, -140);
  // Crown
  ctx.lineTo(90, -140);
  // Right ear
  ctx.lineTo(210, -220);
  ctx.lineTo(160, -60);
  // Cheeks and chin
  ctx.quadraticCurveTo(230, 80, 120, 180);
  ctx.quadraticCurveTo(0, 210, -120, 180);
  ctx.quadraticCurveTo(-230, 80, -160, -60);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  // Whiskers
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.5)';
  ctx.lineWidth = 3;
  line([[-60, 110], [-240, 90]], 'rgba(203, 213, 225, 0.4)', 3);
  line([[-60, 125], [-250, 135]], 'rgba(203, 213, 225, 0.4)', 3);
  line([[60, 110], [240, 90]], 'rgba(203, 213, 225, 0.4)', 3);
  line([[60, 125], [250, 135]], 'rgba(203, 213, 225, 0.4)', 3);

  // Feline eyes (glowing emerald & yellow retroreflection)
  const glowPulse = Math.sin(lt * 8) * 0.15 + 0.85;
  const eyeCoords = [[-90, -10], [90, -10]];

  eyeCoords.forEach(([ex, ey]) => {
    // Outer eye socket
    ctx.beginPath();
    ctx.ellipse(ex, ey, 50, 36, ex < 0 ? -0.15 : 0.15, 0, TAU);
    ctx.fillStyle = '#064E3B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#10B981';
    ctx.stroke();

    // Intense glowing retroreflector core
    const eyeGrad = ctx.createRadialGradient(ex, ey, 5, ex, ey, 45);
    eyeGrad.addColorStop(0, '#FFFFFF');
    eyeGrad.addColorStop(0.3, '#A7F3D0');
    eyeGrad.addColorStop(0.7, '#34D399');
    eyeGrad.addColorStop(1, '#059669');

    ctx.save();
    ctx.shadowColor = '#34D399';
    ctx.shadowBlur = 35 * glowPulse;
    ctx.beginPath();
    ctx.ellipse(ex, ey, 44, 30, ex < 0 ? -0.15 : 0.15, 0, TAU);
    ctx.fillStyle = eyeGrad;
    ctx.fill();
    ctx.restore();

    // Vertical feline slit pupil (dilating slightly in darkness)
    const slitW = 6 + Math.sin(lt * 3) * 2;
    ctx.beginPath();
    ctx.ellipse(ex, ey, slitW, 28, 0, 0, TAU);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
  });

  // Technical reticle callout
  K.tag('RETROREFLECTIVE TAPETUM', 260, -160, 90, -10, 34, 1);

  ctx.restore();
}

/** Detailed 2D sagittal cross section of Feline Eye showing Tapetum Lucidum layer */
export function felineEyeCrossSection(x, y, s = 1, showTapetum = true, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Background blueprint panel
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Eyeball outer sclera
  ctx.beginPath();
  ctx.arc(-40, 0, 240, -1.1, 1.1, false);
  ctx.quadraticCurveTo(240, 0, 185, -200);
  ctx.closePath();
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Cornea (clear frontal dome)
  ctx.beginPath();
  ctx.arc(120, 0, 120, -1.2, 1.2, false);
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Anterior chamber fluid
  ctx.fillStyle = 'rgba(56, 189, 248, 0.12)';
  ctx.fill();

  // Feline crystalline lens
  ell(105, 0, 42, 110, '#38BDF8');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#BAE6FD';
  ctx.stroke();

  // Iris plates (vertical aperture)
  rr(98, -135, 14, 55, 6);
  ctx.fillStyle = '#059669';
  ctx.fill();
  rr(98, 80, 14, 55, 6);
  ctx.fillStyle = '#059669';
  ctx.fill();

  // Retina layer (photoreceptors: rods and cones)
  ctx.beginPath();
  ctx.arc(-40, 0, 222, -1.4, 1.4, false);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Tapetum Lucidum: Glowing reflective mirror layer behind retina
  if (showTapetum) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(-40, 0, 236, -1.25, 1.25, false);
    ctx.lineWidth = 16;
    ctx.strokeStyle = '#10B981';
    ctx.shadowColor = '#34D399';
    ctx.shadowBlur = 24;
    ctx.stroke();
    ctx.restore();

    // Guanine crystal microstructure callout
    K.tag('TAPETUM LUCIDUM (GUANINE MIRROR)', -220, -250, -180, -160, 36, 1);
  }

  // Incoming photon beam bouncing off Tapetum
  const rayProg = (lt * 2.5) % 3;
  ctx.save();
  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.moveTo(340, 0);
  ctx.lineTo(105, 0);
  ctx.lineTo(-190, 0);
  ctx.stroke();

  // Reflected ray bouncing forward
  if (showTapetum) {
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-190, 0);
    ctx.lineTo(105, -35);
    ctx.lineTo(340, -70);
    ctx.stroke();
    K.tag('2ND CHANCE PHOTON BOUNCE', 220, -180, 140, -45, 34, 1);
  }
  ctx.restore();

  // Labels
  K.tag('CORNEA', 240, 150, 170, 70, 32, 1);
  K.tag('RETINA (RODS & CONES)', -140, 240, -120, 170, 32, 1);

  ctx.restore();
}

/** Human Eye vs Feline Eye: Side-by-side absorption diagram */
export function humanVsCatEyeComparison(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  // Dual comparison panels
  // Panel Left: Human Eye
  rr(-430, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Panel Right: Feline Eye
  rr(20, -300, 410, 600, 24);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Titles
  K.pill('HUMAN EYE (SINGLE PASS)', -225, -240, 36, '#EF4444', '#FFFFFF', 1);
  K.pill('CAT EYE (TAPETUM DOUBLE PASS)', 225, -240, 36, '#10B981', '#FFFFFF', 1);

  // Left Eye (Human): Light enters -> hits black pigment -> LOST
  ctx.beginPath();
  ctx.arc(-225, -20, 130, 0, TAU);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Human dark choroid (absorbs everything)
  ctx.beginPath();
  ctx.arc(-225, -20, 120, 0.4, 2.7, false);
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#020617';
  ctx.stroke();

  // Light ray absorbed
  line([[-120, -20], [-280, -20]], '#FACC15', 5);
  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#EF4444';
  ctx.textAlign = 'center';
  ctx.fillText('NO REFLECTION', -225, 140);
  ctx.font = '500 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Unabsorbed photons lost to black pigment', -225, 180);

  // Right Eye (Cat): Light enters -> hits Tapetum -> BOUNCES BACK
  ctx.beginPath();
  ctx.arc(225, -20, 130, 0, TAU);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Cat tapetum mirror (emerald green reflection)
  ctx.save();
  ctx.beginPath();
  ctx.arc(225, -20, 120, 0.4, 2.7, false);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#10B981';
  ctx.shadowColor = '#34D399';
  ctx.shadowBlur = 18;
  ctx.stroke();
  ctx.restore();

  // Double light path
  line([[330, -20], [170, -20]], '#FACC15', 5);
  line([[170, -20], [330, 20]], '#34D399', 5);

  ctx.font = '700 24px Inter';
  ctx.fillStyle = '#10B981';
  ctx.textAlign = 'center';
  ctx.fillText('2X PHOTON EXPOSURE', 225, 140);
  ctx.font = '500 20px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('Photons bounce back through retina again', 225, 180);

  ctx.restore();
}

/** Technical Retroreflector Physics Diagram: Why you see the flashlight bounce back */
export function retroreflectorPhysicsDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // Flashlight / Headlight source on the left
  rr(-380, -60, 90, 120, 16);
  ctx.fillStyle = '#334155';
  ctx.fill();
  circle(-290, 0, 35, '#FACC15');
  K.tag('CAR HEADLIGHT', -330, -110, -330, -60, 30, 1);

  // Incoming parallel rays
  const offset = (lt * 120) % 240;
  for (let r = -2; r <= 2; r++) {
    const ry = r * 30;
    line([[-250, ry], [160, ry]], 'rgba(250, 204, 21, 0.7)', 4);
    // Animated photons
    const px = -250 + ((offset + (r + 2) * 50) % 410);
    circle(px, ry, 6, '#FFFFFF');
  }

  // Feline eye retroreflector aperture on the right
  ctx.save();
  ctx.beginPath();
  ctx.arc(200, 0, 140, -1.2, 1.2, false);
  ctx.lineWidth = 16;
  ctx.strokeStyle = '#10B981';
  ctx.shadowColor = '#34D399';
  ctx.shadowBlur = 25;
  ctx.stroke();
  ctx.restore();

  // Guanine crystal microscopic prisms
  for (let g = -4; g <= 4; g++) {
    const gy = g * 25;
    const gx = 200 - Math.abs(g) * 6;
    rr(gx, gy - 8, 16, 16, 3);
    ctx.fillStyle = '#34D399';
    ctx.fill();
  }

  // Direct return reflection beam back to observer
  for (let r = -2; r <= 2; r++) {
    const ry = r * 30;
    line([[180, ry], [-250, ry + 10]], 'rgba(52, 211, 153, 0.85)', 4);
  }

  K.tag('TAPETUM CRYSTALS (RETROREFLECTOR)', 180, -220, 200, -80, 34, 1);
  K.tag('180° PARALLEL BOUNCE TO DRIVER', -40, 180, -80, 20, 34, 1);

  ctx.restore();
}
