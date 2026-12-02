// 2D FLAT ARCHITECTURAL MODEL: How do QR codes store information?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as QRK from './core/qrMatrixKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Instant 0.4s QR code scan beaming URL to camera
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'qr scanner hero hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.qrScannerHero(540, 740, 0.96, lt);
        K.pill('HOW QR CODES STORE DATA', 540, 240, 50, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · ORIGIN: Invented in 1994 in Japan to track auto parts
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: '1994 denso wave origin',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.densoFactoryOrigin(540, 740, 0.96, lt);
        K.pill('INVENTED IN 1994: QUICK RESPONSE', 540, 240, 44, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · FINDER SQUARES: Three large corner orientation markers
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'three corner finder squares',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.finderAndAlignmentMap(540, 740, 0.96, lt, 'finder');
        K.pill('3 CORNER POSITION MARKERS', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · ALIGNMENT MARKER: Smaller bottom-right distortion corrector
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'alignment distortion marker',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.finderAndAlignmentMap(540, 740, 0.96, lt, 'align');
        K.pill('PERSPECTIVE ALIGNMENT SQUARE', 540, 240, 46, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · BINARY GRID: Pixel grid encodes binary ones and zeros
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'binary 1s and 0s encoder',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.binaryGridEncoder(540, 740, 0.96, lt);
        K.pill('BINARY ONES & ZEROS GRID', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · ERROR CORRECTION: Reed-Solomon 30% damage recovery
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'reed-solomon 30 percent recovery',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.reedSolomonRecovery(540, 740, 0.96, lt);
        K.pill('SURVIVES 30% DAMAGE', 540, 240, 50, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · RESOLUTION: 2D barcode linking physical & digital worlds
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'physical to digital qr link',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        QRK.qrScannerHero(540, 740, 0.96, lt + 1.2);
        K.pill('PHYSICAL TO DIGITAL BRIDGE', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
