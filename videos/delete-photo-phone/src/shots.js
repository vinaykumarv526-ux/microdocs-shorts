// 2D FLAT ARCHITECTURAL MODEL: What happens when you delete a photo from your phone?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as FDK from './core/flashDeleteKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Is your deleted photo truly erased forever?
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'photo trash hero',
      draw(lt) {
        fillAll(C.bg);
        FDK.photoTrashHero(540, 740, 1.0, lt, false);
        K.pill('IS IT REALLY ERASED?', 540, 240, 52, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · ANSWER: No, not immediately
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'not immediately erased',
      draw(lt) {
        fillAll(C.bg);
        FDK.photoTrashHero(540, 740, 0.95, lt, true);
        K.pill('NO — NOT IMMEDIATELY', 540, 240, 50, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 3 · HOLDING VAULT: 30 days in Recently Deleted folder
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: '30 day holding vault',
      draw(lt) {
        fillAll(C.bg);
        FDK.thirtyDayVault(540, 740, 0.95, lt);
        K.pill('30-DAY HOLDING FOLDER', 540, 240, 50, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · FLASH MEMORY: Does not overwrite raw bytes even after trash empty
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'nand flash raw bytes remain',
      draw(lt) {
        fillAll(C.bg);
        FDK.pointerUnlinkDiagram(540, 740, 0.95, lt, true);
        K.pill('RAW FLASH BYTES STAY INTACT', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · POINTER UNLINK: OS deletes index pointer, marks block available
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'file pointer unlink diagram',
      draw(lt) {
        fillAll(C.bg);
        FDK.pointerUnlinkDiagram(540, 740, 0.95, lt, false);
        K.pill('ONLY THE POINTER IS DELETED', 540, 240, 46, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 6 · OVERWRITE: Remains until new apps or 4K videos overwrite block
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'new data overwrite cycle',
      draw(lt) {
        fillAll(C.bg);
        FDK.blockOverwriteCycle(540, 740, 0.95, lt);
        K.pill('OVERWRITTEN ONLY BY NEW DATA', 540, 240, 44, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 7 · FORENSICS: Recoverable months later
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'forensic recovery scan',
      draw(lt) {
        fillAll(C.bg);
        FDK.forensicCarvingScan(540, 740, 1.0, lt);
        K.pill('RECOVERABLE MONTHS LATER', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
