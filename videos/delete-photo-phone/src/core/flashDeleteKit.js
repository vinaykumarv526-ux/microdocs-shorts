// Flash Delete Kit: Photo trash illusion, 30-day holding vault, NAND flash floating-gate blocks, pointer unlink vs raw bytes, block overwrite, and forensic hex carving.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll } from './lib.js';
import * as K from './kit.js';

/** 1. Photo Trash Hero: Tap Delete -> Hidden Binary Bytes Still Intact Underneath */
export function photoTrashHero(x, y, s = 1, lt = 0, immediateNo = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = immediateNo ? '#EF4444' : '#38BDF8';
  ctx.stroke();

  // Photo card on left
  rr(-340, -185, 280, 320, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Mountain + sun photo icon
  rr(-315, -160, 230, 185, 12);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  circle(-135, -115, 22, '#FACC15');
  ctx.beginPath();
  ctx.moveTo(-315, 25);
  ctx.lineTo(-240, -65);
  ctx.lineTo(-180, 25);
  ctx.lineTo(-130, -35);
  ctx.lineTo(-85, 25);
  ctx.closePath();
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('IMG_4092.JPG', -200, 75);

  if (immediateNo) {
    K.redX(-200, -55, 0.35, 0.9);
  }

  // Arrow -> Raw NAND hex bytes still sitting in memory
  line([[-35, -25], [60, -25]], '#FACC15', 8);
  line([[38, -45], [64, -25]], '#FACC15', 8);
  line([[38, -5], [64, -25]], '#FACC15', 8);

  rr(85, -185, 285, 320, 20);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('RAW FLASH BYTES', 227, -145);

  const hexRows = ['FF D8 FF E0 00 10', '4A 46 49 46 00 01', '9C 3B A7 11 8F 02', '44 E1 7D 09 C2 88', '10110100 01101011'];
  ctx.font = '700 18px Inter';
  for (let r = 0; r < hexRows.length; r++) {
    const blink = 0.65 + 0.35 * Math.sin(lt * 5 + r);
    ctx.fillStyle = `rgba(52, 211, 153, ${blink})`;
    ctx.fillText(hexRows[r], 227, -85 + r * 44);
  }

  K.pill(immediateNo ? 'NOT IMMEDIATELY ERASED!' : 'DELETED FROM UI — STILL ON CHIP', 0, 215, 28, immediateNo ? '#EF4444' : '#38BDF8', immediateNo ? '#FFFFFF' : '#020617', 1);

  ctx.restore();
}

/** 2. 30-Day Recently Deleted Holding Vault */
export function thirtyDayVault(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  // 30-Day Circular Countdown Ring
  circle(-165, -20, 150, '#1E293B');
  ctx.lineWidth = 10;
  ctx.strokeStyle = '#334155';
  ctx.stroke();

  const prog = (lt * 0.35) % 1;
  ctx.beginPath();
  ctx.arc(-165, -20, 150, -Math.PI / 2, -Math.PI / 2 + prog * TAU);
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();

  const day = 1 + Math.floor(prog * 29);
  ctx.font = '900 66px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${day}d`, -165, -35);
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('OF 30 DAYS', -165, 25);

  // Right: Quarantined Hidden Folder Box
  rr(45, -170, 320, 300, 22);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#38BDF8';
  ctx.fillText('RECENTLY DELETED', 205, -120);
  rr(110, -70, 190, 120, 12);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('PHOTO INTACT', 205, -10);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('1-TAP RESTORE READY', 205, 85);

  K.pill('STAGE 1: HIDDEN IN HOLDING FOLDER', 0, 225, 28, '#F59E0B', '#020617', 1);

  ctx.restore();
}

/** 3. NAND Flash Chip Grid & Index Pointer Unlink */
export function pointerUnlinkDiagram(x, y, s = 1, lt = 0, chipView = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = chipView ? '#38BDF8' : '#EF4444';
  ctx.stroke();

  if (chipView) {
    // NAND Flash Memory Die showing blocks still charged
    rr(-340, -210, 680, 370, 22);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#38BDF8';
    ctx.stroke();
    ctx.font = '900 24px Inter';
    ctx.fillStyle = '#38BDF8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('NAND FLASH CHIP (EVEN AFTER EMPTY TRASH)', 0, -172);

    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 4; c++) {
        const bx = -280 + c * 150;
        const by = -120 + r * 85;
        const isPhoto = (r === 1 && c >= 1 && c <= 2) || (r === 0 && c === 2);
        rr(bx, by, 128, 66, 10);
        ctx.fillStyle = isPhoto ? '#F59E0B' : '#334155';
        ctx.fill();
        ctx.font = '800 16px Inter';
        ctx.fillStyle = isPhoto ? '#020617' : '#94A3B8';
        ctx.fillText(isPhoto ? 'PHOTO BYTES' : 'SYSTEM', bx + 64, by + 33);
      }
    }
    K.pill('RAW DATA CELLS ARE NOT ERASED!', 0, 225, 28, '#EF4444', '#FFFFFF', 1);
    ctx.restore();
    return;
  }

  // Left: OS File Index Table (Pointer deleted)
  rr(-365, -190, 300, 330, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#EF4444';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FILE INDEX TABLE', -215, -145);

  rr(-335, -90, 240, 74, 12);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#F87171';
  ctx.fillText('IMG_4092 [UNLINKED]', -215, -53);

  rr(-335, 10, 240, 74, 12);
  ctx.fillStyle = '#064E3B';
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.fillText('STATUS: AVAILABLE', -215, 47);

  // Severed pointer line
  line([[-65, -53], [65, -53]], '#EF4444', 6);
  K.redX(0, -53, 0.16, 1);

  // Right: Physical NAND Data Block still intact
  rr(65, -190, 300, 330, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FACC15';
  ctx.fillText('FLASH BLOCK #84A', 215, -145);

  const pulse = 0.6 + 0.4 * Math.sin(lt * 5);
  rr(95, -90, 240, 175, 14);
  ctx.fillStyle = `rgba(245, 158, 11, ${pulse * 0.35})`;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#F59E0B';
  ctx.stroke();
  ctx.font = '900 24px Inter';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('PHOTO PAYLOAD', 215, -25);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#FDE68A';
  ctx.fillText('STILL INTACT ON CHIP', 215, 22);

  K.pill('OS ONLY REMOVES THE ADDRESS POINTER', 0, 225, 26, '#EF4444', '#FFFFFF', 1);

  ctx.restore();
}

/** 4. Block Overwrite Cycle: New 4K Video / App Data Overwriting Old Bytes */
export function blockOverwriteCycle(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  // Incoming 4K Video / App Download stream at top
  K.pill('NEW 4K VIDEO / APP DOWNLOAD STREAM', 0, -215, 28, '#38BDF8', '#020617', 1);
  const progress = Math.floor(((lt * 2.2) % 1) * 16);

  // 16 memory pages being overwritten one by one
  for (let i = 0; i < 16; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const px = -305 + col * 162;
    const py = -135 + row * 78;
    const overwritten = i < progress;

    rr(px, py, 140, 60, 10);
    ctx.fillStyle = overwritten ? '#38BDF8' : '#F59E0B';
    ctx.fill();
    ctx.font = '800 16px Inter';
    ctx.fillStyle = '#020617';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(overwritten ? '4K DATA' : 'OLD PHOTO', px + 70, py + 30);
  }

  K.pill('GONE ONLY WHEN NEW DATA OVERWRITES IT', 0, 232, 26, '#10B981', '#020617', 1);

  ctx.restore();
}

/** 5. Forensic Hex Carving Scan: Reconstructing Deleted Photos Months Later */
export function forensicCarvingScan(x, y, s = 1, lt = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);

  rr(-430, -320, 860, 640, 28);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  // Left: Unallocated sector hex dump with moving scanner bar
  rr(-365, -200, 355, 345, 20);
  ctx.fillStyle = '#020617';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#10B981';
  ctx.stroke();

  const scanY = -140 + ((lt * 120) % 240);
  rr(-355, scanY, 335, 34, 8);
  ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
  ctx.fill();

  ctx.font = '800 20px Inter';
  ctx.fillStyle = '#34D399';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FORENSIC FILE CARVER', -187, -165);
  ctx.font = '700 18px Inter';
  ctx.fillStyle = '#94A3B8';
  ctx.fillText('SECTOR 0x84A1: FFD8 JPEG', -187, -85);
  ctx.fillText('SECTOR 0x84A2: EXIF DATA', -187, -25);
  ctx.fillText('SECTOR 0x84A3: PIXEL STREAM', -187, 35);
  ctx.fillText('SECTOR 0x84A4: FFD9 EOF', -187, 95);

  // Arrow -> Recovered Photo
  line([[15, -25], [85, -25]], '#10B981', 8);
  line([[65, -45], [90, -25]], '#10B981', 8);
  line([[65, -5], [90, -25]], '#10B981', 8);

  rr(105, -170, 260, 290, 20);
  ctx.fillStyle = '#1E293B';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#FACC15';
  ctx.stroke();
  rr(130, -140, 210, 155, 12);
  ctx.fillStyle = '#0284C7';
  ctx.fill();
  circle(290, -100, 18, '#FACC15');
  ctx.font = '900 22px Inter';
  ctx.fillStyle = '#34D399';
  ctx.fillText('RECOVERED!', 235, 65);

  K.pill('RECOVERABLE MONTHS AFTER DELETION', 0, 225, 28, '#10B981', '#020617', 1);

  ctx.restore();
}
