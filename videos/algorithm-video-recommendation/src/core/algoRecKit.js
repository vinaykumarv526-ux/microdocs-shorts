// Algorithm Video Recommendation Kit: Mind-read feed prediction, millisecond telemetry, behavioral signal meters, vector clustering, candidate funnel, and deep ranking neural net.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Feed Prediction Hero: Target video locked onto user profile before search */
export function mindReadFeedHero(x, y, s = 1, lt = 0, precisionMode = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = precisionMode ? '#10B981' : '#38BDF8';
  ctx.stroke();

  // Smartphone Feed Frame at center
  rr(-135, -245, 270, 460, 28);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#64748B';
  ctx.stroke();

  // Active Video Card inside phone
  const pulse = Math.sin(lt * 5) * 4;
  rr(-112, -165, 224, 240, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();

  // Play triangle inside card
  ctx.beginPath();
  ctx.moveTo(-25, -80);
  ctx.lineTo(35, -45);
  ctx.lineTo(-25, -10);
  ctx.closePath();
  ctx.fillStyle = '#FACC15';
  ctx.fill();

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(precisionMode ? '99.2% MATCH' : 'NEXT UP FOR YOU', 0, 35);

  // Progress bar inside phone
  rr(-105, 115, 210, 14, 7);
  ctx.fillStyle = '#334155';
  ctx.fill();
  rr(-105, 115, 160 + pulse * 4, 14, 7);
  ctx.fillStyle = '#EF4444';
  ctx.fill();

  // Left & Right Input Vector Nodes converging into phone
  const nodes = [
    [-310, -140, 'WATCH TIME', '#38BDF8'],
    [-310, 0, 'SCROLL SPEED', '#F59E0B'],
    [-310, 140, 'REWATCHES', '#10B981'],
    [310, -140, 'PAUSE DWELL', '#A855F7'],
    [310, 0, 'PEER CLUSTER', '#38BDF8'],
    [310, 140, 'SHARE PROB', '#FACC15'],
  ];
  for (let i = 0; i < nodes.length; i++) {
    const [nx, ny, label, col] = nodes[i];
    const side = nx < 0 ? 1 : -1;
    line([[nx + side * 85, ny], [side * -135, ny * 0.45]], col, 4);
    const dotT = (lt * 0.9 + i * 0.17) % 1;
    circle(lerp(nx + side * 85, side * -135, dotT), lerp(ny, ny * 0.45, dotT), 8, '#FFFFFF');

    rr(nx - 85, ny - 32, 170, 64, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = col;
    ctx.stroke();
    ctx.font = '800 17px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(label, nx, ny);
  }

  K.pill(precisionMode ? 'PREDICTIVE HABIT MODEL' : 'ZERO SEARCH REQUIRED', 0, 245, 26, precisionMode ? '#10B981' : '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 2. Millisecond Telemetry & 4 Behavioral Signal Meters */
export function behaviorSignalMeters(x, y, s = 1, lt = 0, showTelemetry = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  if (showTelemetry) {
    // Millisecond event timeline strip
    rr(-365, -225, 730, 140, 18);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.font = '800 22px Inter';
    ctx.fillStyle = '#38BDF8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MILLISECOND TELEMETRY LOG', 0, -188);

    const ms = Math.floor((lt * 1000) % 999).toString().padStart(3, '0');
    ctx.font = '900 38px Inter';
    ctx.fillStyle = '#FACC15';
    ctx.fillText(`00:04.${ms}  •  PAUSE DWELL DETECTED`, 0, -125);
  }

  const metrics = [
    { label: 'WATCH TIME', val: 0.91, readout: '91% COMPLETE', col: '#10B981' },
    { label: 'SCROLL VELOCITY', val: 0.22, readout: 'SLOW STOP (420ms)', col: '#38BDF8' },
    { label: 'REWATCH LOOP', val: 0.78, readout: '2.4x REPLAYS', col: '#F59E0B' },
    { label: 'PAUSE DWELL', val: 0.66, readout: '+1.8s HOVER', col: '#A855F7' },
  ];

  const startY = showTelemetry ? -35 : -195;
  const stepY = showTelemetry ? 74 : 102;
  for (let i = 0; i < metrics.length; i++) {
    const m = metrics[i];
    const my = startY + i * stepY;
    const osc = Math.sin(lt * 4 + i) * 0.04;
    const ratio = clamp(m.val + osc, 0.1, 1);

    rr(-360, my, 720, showTelemetry ? 58 : 78, 14);
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    ctx.font = '800 20px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.label, -335, my + (showTelemetry ? 29 : 39));

    // Bar track
    rr(-105, my + (showTelemetry ? 14 : 21), 300, showTelemetry ? 30 : 36, 10);
    ctx.fillStyle = '#020617';
    ctx.fill();
    rr(-105, my + (showTelemetry ? 14 : 21), 300 * ratio, showTelemetry ? 30 : 36, 10);
    ctx.fillStyle = m.col;
    ctx.fill();

    ctx.font = '800 18px Inter';
    ctx.fillStyle = m.col;
    ctx.textAlign = 'right';
    ctx.fillText(m.readout, 340, my + (showTelemetry ? 29 : 39));
  }

  ctx.textAlign = 'center';
  K.pill('FEATURE VECTOR: [0.91, 0.22, 0.78, 0.66]', 0, 248, 24, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 3. High-Dimensional Embedding Space: User Pattern Clusters */
export function userClusterVectors(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  // Subtle coordinate axes
  line([[-360, 0], [360, 0]], 'rgba(148,163,184,0.2)', 2);
  line([[0, -250], [0, 220]], 'rgba(148,163,184,0.2)', 2);

  // Cluster A (Target Peer Cluster)
  ctx.beginPath();
  ctx.ellipse(-120, -45, 175, 130, -0.25, 0, TAU);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Cluster B (Other Taste Cluster)
  ctx.beginPath();
  ctx.ellipse(215, 75, 130, 95, 0.2, 0, TAU);
  ctx.fillStyle = 'rgba(168, 85, 247, 0.14)';
  ctx.fill();
  ctx.strokeStyle = '#A855F7';
  ctx.stroke();

  // Peer user dots inside Cluster A connected to YOU
  const peers = [
    [-210, -85], [-160, 15], [-55, -110], [-40, 20], [-145, -125], [-230, -10]
  ];
  for (let i = 0; i < peers.length; i++) {
    const [px, py] = peers[i];
    const jx = px + Math.sin(lt * 2.5 + i) * 5;
    const jy = py + Math.cos(lt * 2.5 + i) * 5;
    line([[-120, -45], [jx, jy]], 'rgba(56, 189, 248, 0.45)', 2);
    circle(jx, jy, 12, '#38BDF8');
  }

  // Other cluster dots
  for (let i = 0; i < 6; i++) {
    const ox = 155 + (i % 3) * 58;
    const oy = 45 + Math.floor(i / 3) * 58;
    circle(ox, oy, 10, '#A855F7');
  }

  // YOU node at center of Cluster A
  circle(-120, -45, 28, '#FACC15');
  ctx.font = '900 18px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('YOU', -120, -45);

  K.pill('SIMILAR TASTE CLUSTER (1.2M USERS)', -120, -210, 22, '#38BDF8', '#020617', 1);
  K.pill('EMBEDDING VECTOR SPACE', 0, 245, 28, '#A855F7', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. Candidate Generation Funnel: 1,000,000+ Videos -> Top 100 */
export function candidateFunnelDiagram(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Funnel Trapezoid Stages
  const stages = [
    { y: -210, wTop: 680, wBot: 500, h: 115, col: '#1E293B', stroke: '#64748B', label: '1,000,000+ CORPUS VIDEOS', sub: 'RAW UPLOAD POOL' },
    { y: -70, wTop: 480, wBot: 300, h: 115, col: '#0C4A6E', stroke: '#38BDF8', label: 'CANDIDATE GENERATION', sub: 'TWO-TOWER NEURAL RETRIEVAL' },
    { y: 70, wTop: 280, wBot: 170, h: 115, col: '#064E3B', stroke: '#10B981', label: 'TOP 100', sub: 'HIGH-MATCH SHORTLIST' },
  ];

  for (const st of stages) {
    ctx.beginPath();
    ctx.moveTo(-st.wTop / 2, st.y);
    ctx.lineTo(st.wTop / 2, st.y);
    ctx.lineTo(st.wBot / 2, st.y + st.h);
    ctx.lineTo(-st.wBot / 2, st.y + st.h);
    ctx.closePath();
    ctx.fillStyle = st.col;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = st.stroke;
    ctx.stroke();

    ctx.font = '900 24px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(st.label, 0, st.y + 42);
    ctx.font = '700 16px Inter';
    ctx.fillStyle = '#CBD5E1';
    ctx.fillText(st.sub, 0, st.y + 78);
  }

  // Animated filtered particles streaming down center
  for (let i = 0; i < 5; i++) {
    const py = -220 + ((lt * 140 + i * 90) % 440);
    circle(Math.sin(py * 0.04 + i) * 18, py, 7, '#FACC15');
  }

  K.pill('STAGE 1: COARSE FILTERING (<20ms)', 0, 238, 28, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 5. Deep Ranking Neural Network: Scoring P(Finish) & P(Share) */
export function rankingNeuralNet(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  const layers = [
    { lx: -260, ys: [-120, -40, 40, 120], col: '#38BDF8' },
    { lx: -70, ys: [-100, 0, 100], col: '#A855F7' },
    { lx: 110, ys: [-70, 70], col: '#F59E0B' },
  ];

  // Connections
  for (let l = 0; l < layers.length - 1; l++) {
    for (const y1 of layers[l].ys) {
      for (const y2 of layers[l + 1].ys) {
        line([[layers[l].lx, y1], [layers[l + 1].lx, y2]], 'rgba(148,163,184,0.35)', 3);
      }
    }
  }
  // Connect last hidden layer to output card
  for (const y1 of layers[2].ys) {
    line([[110, y1], [235, 0]], '#10B981', 4);
  }

  // Draw neurons with activation pulse
  for (let l = 0; l < layers.length; l++) {
    for (let n = 0; n < layers[l].ys.length; n++) {
      const pulse = 0.5 + 0.5 * Math.sin(lt * 7 - l * 1.4 + n);
      circle(layers[l].lx, layers[l].ys[n], 20 + pulse * 4, layers[l].col);
      circle(layers[l].lx, layers[l].ys[n], 9, '#020617');
    }
  }

  // Output Probability Score Card
  rr(205, -135, 175, 270, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FINISH PROB', 292, -85);
  ctx.font = '900 42px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('94%', 292, -35);

  ctx.font = '800 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('SHARE PROB', 292, 35);
  ctx.font = '900 36px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('38%', 292, 85);

  K.pill('DEEP RANKING SCORE: #1 NEXT UP', 0, 232, 28, '#10B981', '#020617', 1);

  ctx.restore();
}
