// AI Image Diffusion Kit: Prompt-to-image hero, no copy-paste myth, latent space thermodynamics, forward noise Markov chain, U-Net reverse denoiser, and iterative static sculpting.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Prompt-to-Image Hero: Sentence Token -> Diffusion Pipeline -> Photorealistic Canvas */
export function promptToImageHero(x, y, s = 1, lt = 0, dreamMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = dreamMode ? '#10B981' : '#A855F7';
  ctx.stroke();

  // Top Prompt Input Chip
  rr(-350, -230, 700, 84, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#7DD3FC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PROMPT: "CYBERPUNK CITY AT GOLDEN HOUR"', 0, -188);

  // Downward neural arrow
  line([[0, -145], [0, -85]], '#A855F7', 8);

  // Left: Initial Gaussian Static Patch -> Right: Crisp Output Frame
  rr(-340, -80, 260, 260, 18);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();
  for (let i = 0; i < 90; i++) {
    const nx = -320 + rnd(i + Math.floor(lt * 8)) * 220;
    const ny = -60 + rnd(i + 50 + Math.floor(lt * 8)) * 220;
    circle(nx, ny, 4, i % 2 === 0 ? '#94A3B8' : '#38BDF8');
  }
  K.pill('PURE STATIC', -210, 145, 20, '#334155', '#FFFFFF', 1);

  line([[-60, 50], [60, 50]], '#10B981', 10);
  line([[35, 28], [64, 50]], '#10B981', 10);
  line([[35, 72], [64, 50]], '#10B981', 10);

  // Right: Generated Architectural Painting
  rr(80, -80, 260, 260, 18);
  ctx.fillStyle = '#1E1B4B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  circle(255, -20, 34, '#F59E0B');
  rr(115, 30, 50, 110, 4);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  rr(180, -5, 55, 145, 4);
  ctx.fillStyle = '#A855F7';
  ctx.fill();
  rr(250, 45, 55, 95, 4);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  K.pill('10 SEC OUTPUT', 210, 145, 20, '#10B981', '#020617', 1);

  K.pill(dreamMode ? 'DREAMED OUT OF MATHEMATICAL NOISE' : 'SYNTHESIZED FROM TEXT EMBEDDINGS', 0, 232, 26, dreamMode ? '#10B981' : '#A855F7', dreamMode ? '#020617' : '#FFFFFF', 1);

  ctx.restore();
}

/** 2. Myth Buster: Does NOT Cut & Paste from Google Images */
export function noCopyPasteMyth(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();

  // Three cut-and-paste image fragments crossed out
  const frags = [
    { fx: -225, fy: -65, label: 'IMG_A.JPG' },
    { fx: 0, fy: -65, label: 'IMG_B.JPG' },
    { fx: 225, fy: -65, label: 'IMG_C.JPG' },
  ];
  for (let i = 0; i < frags.length; i++) {
    const f = frags[i];
    rr(f.fx - 95, f.fy - 115, 190, 210, 16);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#64748B';
    ctx.stroke();
    ctx.font = '800 20px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(f.label, f.fx, f.fy + 55);
    K.redX(f.fx, f.fy - 20, 0.25, 0.95);
  }

  const pulse = 0.6 + 0.4 * Math.sin(lt * 5);
  ctx.font = '900 30px Inter';
  ctx.fillStyle = `rgba(248, 113, 113, ${pulse})`;
  ctx.fillText('NO PHOTO COLLAGE OR DATABASE LOOKUP', 0, 125);
  K.pill('ZERO STORED IMAGES INSIDE MODEL', 0, 220, 28, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 3. Latent Diffusion Thermodynamics & Forward Noising Markov Chain */
export function forwardNoisingChain(x, y, s = 1, lt = 0, thermoMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  if (thermoMode) {
    // Ink drop diffusion physics analogy -> Latent Space
    K.pill('INSPIRED BY THERMODYNAMIC DIFFUSION', 0, -215, 26, '#38BDF8', '#020617', 1);
    const stages = [
      { sx: -250, spread: 18, title: 't = 0', sub: 'ORDERED' },
      { sx: 0, spread: 58, title: 't = 500', sub: 'DIFFUSING' },
      { sx: 250, spread: 95, title: 't = 1000', sub: 'ENTROPY' },
    ];
    for (let i = 0; i < stages.length; i++) {
      const st = stages[i];
      circle(st.sx, -20, 108, '#1E293B');
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#38BDF8';
      ctx.stroke();
      for (let p = 0; p < 24; p++) {
        const ang = rnd(p + i * 31) * TAU;
        const rad = rnd(p + 10 + i * 31) * st.spread;
        circle(st.sx + Math.cos(ang + lt * 0.4) * rad, -20 + Math.sin(ang + lt * 0.4) * rad, 6, '#A855F7');
      }
      ctx.font = '900 22px Inter';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st.title, st.sx, 125);
      ctx.font = '800 18px Inter';
      ctx.fillStyle = '#7DD3FC';
      ctx.fillText(st.sub, st.sx, 160);
    }
    K.pill('LATENT SPACE COMPRESSION (64x64)', 0, 232, 26, '#A855F7', '#FFFFFF', 1);
    ctx.restore();
    return;
  }

  // Forward Noising Training Chain: Clean Image -> Gradual Static Destruction
  const steps = [
    { sx: -270, noise: 0.05, label: 't=0 CLEAN' },
    { sx: -90, noise: 0.35, label: 't=300 +NOISE' },
    { sx: 90, noise: 0.70, label: 't=700 +NOISE' },
    { sx: 270, noise: 1.0, label: 't=1000 STATIC' },
  ];

  for (let i = 0; i < steps.length; i++) {
    const st = steps[i];
    rr(st.sx - 75, -135, 150, 195, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = i === 3 ? '#EF4444' : '#38BDF8';
    ctx.stroke();

    // Base geometric subject fading under noise
    ctx.globalAlpha = 1 - st.noise * 0.85;
    circle(st.sx, -55, 38, '#FACC15');
    rr(st.sx - 45, -15, 90, 55, 8);
    ctx.fillStyle = '#10B981';
    ctx.fill();
    ctx.globalAlpha = 1;

    // Static noise speckles proportional to st.noise
    const count = Math.floor(st.noise * 70);
    for (let n = 0; n < count; n++) {
      const nx = st.sx - 64 + rnd(n + i * 97) * 128;
      const ny = -124 + rnd(n + 43 + i * 97) * 172;
      circle(nx, ny, 3.5, n % 2 === 0 ? '#E2E8F0' : '#475569');
    }

    ctx.font = '800 16px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st.label, st.sx, 95);
  }

  K.pill('TRAINING: ADD NOISE TO MILLIONS OF PHOTOS', 0, 215, 26, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 4. Reverse Denoising U-Net Architecture */
export function reverseDenoisingUnet(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // U-Net Hourglass Blocks (Encoder -> Bottleneck -> Decoder)
  const blocks = [
    { bx: -290, bw: 90, bh: 230, col: '#38BDF8', label: 'ENC' },
    { bx: -165, bw: 85, bh: 165, col: '#0284C7', label: 'DOWN' },
    { bx: -45, bw: 90, bh: 110, col: '#A855F7', label: 'ATTN' },
    { bx: 80, bw: 85, bh: 165, col: '#10B981', label: 'UP' },
    { bx: 200, bw: 90, bh: 230, col: '#34D399', label: 'DEC' },
  ];

  // Skip connection bars across top
  line([[-245, -135], [245, -135]], '#FACC15', 4);
  line([[-122, -100], [122, -100]], '#FACC15', 4);

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const pulse = 0.5 + 0.5 * Math.sin(lt * 6 - i * 0.9);
    rr(b.bx, -b.bh / 2, b.bw, b.bh, 12);
    ctx.fillStyle = b.col;
    ctx.globalAlpha = 0.65 + pulse * 0.35;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.font = '900 18px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, b.bx + b.bw / 2, 0);
  }

  K.pill('U-NET PREDICTS & SUBTRACTS NOISE (ε)', 0, -215, 26, '#FACC15', '#020617', 1);
  K.pill('PURE FUZZ → CRISP DETAILS', 0, 225, 28, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 5. Iterative Denoising Sculpting Steps (Step 1 -> 10 -> 25 -> 50) */
export function iterativeSculptSteps(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  const frames = [
    { fx: -270, step: 'STEP 1', clarity: 0.1, col: '#64748B' },
    { fx: -90, step: 'STEP 10', clarity: 0.4, col: '#38BDF8' },
    { fx: 90, step: 'STEP 25', clarity: 0.75, col: '#A855F7' },
    { fx: 270, step: 'STEP 50', clarity: 1.0, col: '#10B981' },
  ];

  const activeIdx = Math.floor((lt * 1.4) % 4);
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i];
    rr(f.fx - 75, -135, 150, 195, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = i === activeIdx ? 6 : 3;
    ctx.strokeStyle = i === activeIdx ? '#FACC15' : f.col;
    ctx.stroke();

    // Emerging subject clarity
    ctx.globalAlpha = f.clarity;
    circle(f.fx, -55, 36, '#F59E0B');
    rr(f.fx - 42, -12, 84, 52, 10);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
    ctx.globalAlpha = 1;

    // Remaining noise inversely proportional to clarity
    const noiseCount = Math.floor((1 - f.clarity) * 65);
    for (let n = 0; n < noiseCount; n++) {
      circle(f.fx - 60 + rnd(n + i * 71) * 120, -120 + rnd(n + 19 + i * 71) * 165, 3.5, '#CBD5E1');
    }

    ctx.font = '900 18px Inter';
    ctx.fillStyle = f.col;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(f.step, f.fx, 95);
  }

  K.pill('CARVES SHAPES OUT OF STATIC STEP BY STEP', 0, 215, 26, '#A855F7', '#FFFFFF', 1);

  ctx.restore();
}
