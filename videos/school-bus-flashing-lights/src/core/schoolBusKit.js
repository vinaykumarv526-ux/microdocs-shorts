// School Bus Flashing Lights Kit: Two-way traffic halt, illegal pass enforcement, 8-way overhead strobes, amber decel, red stop-arm deploy, NHTSA danger zone, and safety index.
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

/** 1 & 2. Top-Down Two-Lane Roadway: Full Stop vs Illegal Passing Violation */
export function twoWayTrafficHalt(x, y, s = 1, lt = 0, violation = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel(violation ? '#EF4444' : '#FACC15');

  // Asphalt 2-lane road
  rr(-380, -145, 760, 290, 16);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  // Dashed yellow center line
  for (let dx = -350; dx < 350; dx += 60) {
    rr(dx, -5, 34, 10, 4);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
  }

  // Yellow School Bus stopped in upper lane
  rr(-110, -110, 220, 74, 16);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#020617';
  ctx.stroke();
  // Stop arm sticking out
  rr(-80, -36, 12, 34, 4);
  ctx.fillStyle = '#EF4444';
  ctx.fill();
  circle(-74, -2, 16, '#EF4444');

  // Trailing & Oncoming cars stopped behind red enforcement bars
  line([[140, -140], [140, -10]], '#EF4444', 7);
  line([[-140, 10], [-140, 140]], '#EF4444', 7);

  // Trailing car (right)
  rr(185, -100, 110, 56, 14);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  if (violation) {
    // Illegal passing car blowing past stop line in oncoming lane
    const vx = lerp(-320, 260, (lt * 0.85) % 1);
    rr(vx, 48, 110, 56, 14);
    ctx.fillStyle = '#EF4444';
    ctx.fill();
    K.redX(0, 75, 0.55, 0.95);
    K.pill('FELONY FINE + LICENSE POINTS', 0, 225, 30, '#EF4444', '#FFFFFF', 1);
    K.pill('ILLEGAL PASSING VIOLATION', 0, -255, 34, '#EF4444', '#FFFFFF', 1);
  } else {
    // Oncoming car halted on left
    rr(-295, 48, 110, 56, 14);
    ctx.fillStyle = '#94A3B8';
    ctx.fill();
    K.tag('ONCOMING STOP', -240, 185, -240, 106, 24, 1);
    K.tag('TRAILING STOP', 240, -185, 240, -102, 24, 1);
    K.pill('BOTH DIRECTIONS MUST HALT', 0, -255, 34, '#FACC15', '#020617', 1);
  }

  ctx.restore();
}

/** 3. 1950s 8-Way Overhead Amber & Red Light Array (Front Elevation) */
export function eightWayLightArray(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#F59E0B');

  // Bus front body silhouette
  rr(-210, -165, 420, 360, 42);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#020617';
  ctx.stroke();

  // Windshield
  rr(-175, -90, 350, 130, 18);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  line([[0, -90], [0, 40]], '#020617', 10);

  // Grill + headlights
  rr(-110, 70, 220, 70, 12);
  ctx.fillStyle = '#334155';
  ctx.fill();
  circle(-155, 105, 22, '#FEF08A');
  circle(155, 105, 22, '#FEF08A');

  // 4 Front Overhead Lights: Outer RED, Inner AMBER
  const alt = Math.sin(lt * 10) > 0;
  const pods = [
    { px: -145, col: '#EF4444', on: alt, lbl: 'RED' },
    { px: -80, col: '#F59E0B', on: !alt, lbl: 'AMBER' },
    { px: 80, col: '#F59E0B', on: alt, lbl: 'AMBER' },
    { px: 145, col: '#EF4444', on: !alt, lbl: 'RED' }
  ];
  pods.forEach((p) => {
    circle(p.px, -132, 24, '#020617');
    circle(p.px, -132, 18, p.on ? p.col : '#334155');
    if (p.on) {
      circle(p.px, -132, 36, p.col === '#EF4444' ? 'rgba(239,68,68,0.32)' : 'rgba(245,158,11,0.32)');
    }
  });

  K.tag('INNER AMBER (SLOW)', -260, -185, -80, -135, 22, 1);
  K.tag('OUTER RED (STOP)', 260, -185, 145, -135, 22, 1);
  K.pill('EST. LATE 1950s: 8-WAY STROBE SPEC', 0, 245, 28, '#1E293B', '#FACC15', 1);
  K.pill('DUAL AMBER & RED SYSTEM', 0, -255, 34, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 4 & 5. Side Profile: Amber Deceleration Phase vs Red Stop-Arm Deployment */
export function busStopSequence(x, y, s = 1, lt = 0, stopped = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel(stopped ? '#EF4444' : '#F59E0B');

  // Road surface
  line([[-380, 145], [380, 145]], '#64748B', 8);

  // Bus side profile
  rr(-230, -90, 450, 195, 26);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#020617';
  ctx.stroke();

  // Windows
  for (let wx = -195; wx <= 145; wx += 58) {
    rr(wx, -65, 44, 62, 8);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
  }
  // Wheels
  circle(-135, 110, 38, '#020617');
  circle(-135, 110, 16, '#94A3B8');
  circle(125, 110, 38, '#020617');
  circle(125, 110, 16, '#94A3B8');

  // Overhead roof beacon
  const flash = Math.sin(lt * 12) > 0;
  const beaconCol = stopped ? '#EF4444' : '#F59E0B';
  circle(175, -105, 16, flash ? beaconCol : '#475569');
  if (flash) circle(175, -105, 38, stopped ? 'rgba(239,68,68,0.35)' : 'rgba(245,158,11,0.35)');

  if (stopped) {
    // Deployed mechanical octagonal STOP arm + front crossing gate
    const swing = clamp(lt * 3, 0, 1);
    ctx.save();
    ctx.translate(-155, -20);
    ctx.scale(swing, swing);
    circle(0, 0, 56, '#EF4444');
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
    ctx.font = '900 28px Inter';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STOP', 0, 0);
    ctx.restore();

    // Yellow crossing arm extended in front
    line([[220, 60], [335, 60]], '#FACC15', 10);
    K.tag('STOP ARM DEPLOYED', -245, -160, -155, -72, 24, 1);
    K.pill('0 MPH: RED LIGHTS + STOP ARM', 0, -255, 32, '#EF4444', '#FFFFFF', 1);
  } else {
    // Speedometer dropping
    const spd = Math.round(lerp(35, 5, clamp((lt % 2.4) / 2, 0, 1)));
    K.pill(`SLOWING: ${spd} MPH`, -210, -170, 30, '#1E293B', '#FACC15', 1);
    K.tag('AMBER WARNING FLASH', 200, -175, 175, -110, 24, 1);
    K.pill('PHASE 1: AMBER CAUTION', 0, -255, 34, '#F59E0B', '#020617', 1);
  }

  ctx.restore();
}

/** 6. NHTSA 10-Foot Blind-Spot Pedestrian Safety Zone */
export function dangerZonePerimeter(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#EF4444');

  // 10-foot hazard perimeter around bus
  const pulse = 0.25 + Math.sin(lt * 5) * 0.08;
  rr(-250, -175, 500, 330, 32);
  ctx.fillStyle = `rgba(239, 68, 68, ${pulse})`;
  ctx.fill();
  ctx.setLineDash([16, 12]);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.setLineDash([]);

  // Top-down bus centered
  rr(-145, -60, 290, 120, 22);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#020617';
  ctx.stroke();
  ctx.font = '900 26px Inter';
  ctx.fillStyle = '#020617';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SCHOOL BUS', 0, 0);

  // Student crossing path in front
  const childY = lerp(-150, 150, (lt * 0.55) % 1);
  circle(205, childY, 18, '#38BDF8');
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  K.tag('10-FT BLIND DANGER ZONE', -235, 195, -195, 145, 24, 1);
  K.tag('PROTECTED CROSSING PATH', 235, -205, 205, -135, 22, 1);
  K.pill('ENFORCED PEDESTRIAN SAFETY ZONE', 0, -255, 32, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 7. Safest Passenger Transportation Safety Index */
export function safetyComparisonChart(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  panel('#10B981');

  const rows = [
    { lbl: 'SCHOOL BUS', val: 0.98, col: '#10B981', tag: '70x SAFER' },
    { lbl: 'PASSENGER CAR', val: 0.34, col: '#64748B', tag: 'BASELINE' },
    { lbl: 'MOTORCYCLE', val: 0.14, col: '#EF4444', tag: 'HIGH RISK' }
  ];

  rows.forEach((r, i) => {
    const ry = -115 + i * 125;
    ctx.font = '800 24px Inter';
    ctx.fillStyle = '#E2E8F0';
    ctx.textAlign = 'left';
    ctx.fillText(r.lbl, -340, ry - 26);

    rr(-340, ry - 4, 680, 48, 12);
    ctx.fillStyle = '#1E293B';
    ctx.fill();

    const fillW = 680 * r.val * clamp(lt * 1.4, 0.2, 1);
    rr(-340, ry - 4, fillW, 48, 12);
    ctx.fillStyle = r.col;
    ctx.fill();

    ctx.font = '900 22px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'right';
    ctx.fillText(r.tag, -340 + fillW - 18, ry + 21);
  });

  K.pill('#1 SAFEST PASSENGER TRANSPORT', 0, -255, 32, '#10B981', '#020617', 1);
  K.pill('COMPARTMENTALIZED + ENFORCED', 0, 245, 28, '#1E293B', '#34D399', 1);

  ctx.restore();
}
