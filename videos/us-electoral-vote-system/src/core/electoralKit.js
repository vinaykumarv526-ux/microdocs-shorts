// U.S. Electoral Vote System Kit: Popular vs Electoral split, indirect elector ballot filter, 538/270 majority grid, Congressional allocation formula, Winner-Take-All sweep, and federal balance beam.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

function panel(stroke = '#38BDF8') {
  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** 1. Hook: Popular Vote Majority vs <270 Electoral Loss */
export function popularVsElectoralSplit(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#F59E0B');

  // Top Bar: National Popular Vote (51.5% WIN)
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'left';
  ctx.fillText('NATIONAL POPULAR VOTE', -350, -145);
  rr(-350, -115, 700, 64, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  rr(-350, -115, 385, 64, 14);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  rr(35, -115, 315, 64, [0, 14, 14, 0]);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('51.5% (WIN)', -330, -80);

  // Bottom Bar: Electoral College (260 vs 278)
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('ELECTORAL COLLEGE VOTES (538 TOTAL)', -350, 25);
  rr(-350, 55, 700, 74, 14);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  rr(-350, 55, 325, 74, [14, 0, 0, 14]);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  rr(-25, 55, 375, 74, [0, 14, 14, 0]);
  ctx.fillStyle = '#EF4444';
  ctx.fill();

  // 270 threshold vertical marker
  const threshX = -350 + 700 * (270 / 538);
  line([[threshX, 30], [threshX, 155]], '#FACC15', 6);
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.fillText('270 TO WIN', threshX, 185);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('260', -190, 92);
  ctx.fillText('278 WINS!', 160, 92);

  K.pill('POPULAR WIN ≠ ELECTORAL WIN', 0, -255, 32, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 2 & 3. Indirect Ballot Routing: Voter -> State Elector Slate -> President */
export function indirectBallotFilter(x, y, s = 1, lt = 0, showSlate = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#38BDF8');

  // Node 1: Citizen Ballot (left)
  rr(-370, -85, 190, 170, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CITIZEN', -275, -20);
  ctx.fillText('BALLOT', -275, 16);

  // Node 2: Slate of State Electors (center)
  rr(-105, -135, 220, 270, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('STATE ELECTORS', 5, -95);

  // Elector token grid inside slate
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const pulse = Math.sin(lt * 5 + r + c) > 0;
      circle(-48 + c * 34, -30 + r * 42, 12, showSlate && pulse ? '#FACC15' : '#38BDF8');
    }
  }

  // Node 3: Presidency (right)
  rr(180, -85, 190, 170, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('WHITE', 275, -20);
  ctx.fillText('HOUSE', 275, 16);

  // Flow arrows through Electors
  line([[-180, 0], [-108, 0]], '#38BDF8', 8);
  line([[115, 0], [176, 0]], '#10B981', 8);

  if (!showSlate) {
    // Crossed-out direct arrow over top
    ctx.setLineDash([12, 10]);
    line([[-275, -100], [0, -195], [275, -100]], '#EF4444', 5);
    ctx.setLineDash([]);
    K.redX(0, -185, 0.28, 0.95);
    K.pill('NOT A DIRECT NATIONAL VOTE', 0, 225, 30, '#EF4444', '#FFFFFF', 1);
    K.pill('INDIRECT ELECTORAL FILTER', 0, -255, 34, '#38BDF8', '#020617', 1);
  } else {
    K.pill('PARTY-DESIGNATED ELECTOR SLATES', 0, 225, 28, '#FACC15', '#020617', 1);
    K.pill('SLATE OF STATE ELECTORS', 0, -255, 34, '#FACC15', '#020617', 1);
  }

  ctx.restore();
}

/** 4. Congressional Allocation Formula: 2 Senators + House Reps */
export function congressionalFormula(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  // Formula equation boxes at top
  rr(-360, -165, 200, 130, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '900 44px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.fillText('2', -260, -110);
  ctx.font = '700 20px Inter';
  ctx.fillStyle = '#E2E8F0';
  ctx.fillText('SENATORS', -260, -65);

  ctx.font = '900 48px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('+', -125, -100);

  rr(-90, -165, 240, 130, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '900 32px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('HOUSE REPS', 30, -115);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('BASED ON POPULATION', 30, -65);

  ctx.font = '900 48px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('=', 185, -100);

  rr(220, -165, 145, 130, 18);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('STATE', 292, -115);
  ctx.fillText('VOTES', 292, -80);

  // Example comparison: Wyoming (2+1=3) vs California (2+52=54)
  rr(-360, 20, 340, 185, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('SMALL STATE: 3', -190, 65);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('2 Senators + 1 Rep (Min)', -190, 135);

  rr(20, 20, 340, 185, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 26px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('LARGE STATE: 54', 190, 65);
  ctx.font = '700 22px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('2 Senators + 52 Reps', 190, 135);

  K.pill('ELECTORAL VOTE ALLOCATION', 0, -255, 34, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 5. 538 Electoral Grid & 270 Majority Line */
export function threshold538Meter(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#FACC15');

  // 27x20 cell grid representing 538 electors (2 cells blank)
  const cols = 27, rows = 20;
  const cw = 24, ch = 16;
  const startX = -(cols * cw) / 2, startY = -160;
  const fillCount = Math.round(lerp(180, 282, clamp((lt % 3) / 1.8, 0, 1)));

  let idx = 0;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (idx >= 538) break;
      const gx = startX + c * cw;
      const gy = startY + r * ch;
      rr(gx + 2, gy + 2, cw - 4, ch - 4, 3);
      ctx.fillStyle = idx < fillCount ? (idx < 270 ? '#38BDF8' : '#10B981') : '#1E293B';
      ctx.fill();
      idx++;
    }
  }

  // 270 Threshold Line halfway across grid
  const midX = startX + 13.5 * cw;
  line([[midX, startY - 14], [midX, startY + rows * ch + 14]], '#FACC15', 6);
  K.pill(`270 MAJORITY THRESHOLD (LIVE: ${fillCount}/538)`, 0, 225, 28, '#FACC15', '#020617', 1);
  K.pill('538 TOTAL ELECTORAL VOTES', 0, -255, 34, '#38BDF8', '#020617', 1);

  ctx.restore();
}

/** 6. 48-State Winner-Take-All Sweep vs 2 Split States */
export function winnerTakeAllSweep(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // Left: State popular split 51% vs 49%
  rr(-365, -145, 290, 290, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.textAlign = 'center';
  ctx.fillText('STATE VOTE SPLIT', -220, -100);

  rr(-335, -45, 230, 58, 10);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('51% WINNER', -220, -15);

  rr(-335, 35, 220, 58, 10);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('49% RUNNER-UP', -220, 65);

  // Sweep arrow
  line([[-60, 0], [50, 0]], '#FACC15', 12);
  line([[25, -24], [55, 0]], '#FACC15', 12);
  line([[25, 24], [55, 0]], '#FACC15', 12);

  // Right: 100% of State Electors awarded to winner
  rr(75, -145, 290, 290, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();
  ctx.font = '800 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('100% OF ELECTORS', 220, -100);
  for (let i = 0; i < 12; i++) {
    const col = i % 4, row = Math.floor(i / 4);
    circle(135 + col * 56, -20 + row * 52, 18, '#38BDF8');
  }

  K.pill('48 STATES: WINNER-TAKE-ALL (EXCEPT ME & NE)', 0, 225, 26, '#1E293B', '#FACC15', 1);
  K.pill('WINNER-TAKE-ALL RULE', 0, -255, 34, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 7. Constitutional Balance Beam: High-Density Cities vs States */
export function federalBalanceScale(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  const tilt = Math.sin(lt * 2) * 0.04;
  // Fulcrum triangle
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.lineTo(-55, 165);
  ctx.lineTo(55, 165);
  ctx.closePath();
  ctx.fillStyle = '#FACC15';
  ctx.fill();

  ctx.save();
  ctx.translate(0, 40);
  ctx.rotate(tilt);
  line([[-280, 0], [280, 0]], '#E2E8F0', 14);

  // Left Pan: Metro Cities
  rr(-335, -145, 210, 125, 16);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.fillText('MAJOR CITIES', -230, -95);
  ctx.font = '700 18px Inter';
  ctx.fillText('HIGH DENSITY', -230, -58);

  // Right Pan: Broad States Coalition
  rr(125, -145, 210, 125, 16);
  ctx.fillStyle = '#10B981';
  ctx.fill();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#020617';
  ctx.fillText('ALL 50 STATES', 230, -95);
  ctx.font = '700 18px Inter';
  ctx.fillText('BROAD COALITION', 230, -58);
  ctx.restore();

  K.pill('CONSTITUTIONAL FEDERAL BALANCE', 0, -255, 32, '#10B981', '#020617', 1);
  K.pill('ARTICLE II DESIGNED CHECK', 0, 230, 30, '#1E293B', '#BAE6FD', 1);

  ctx.restore();
}
