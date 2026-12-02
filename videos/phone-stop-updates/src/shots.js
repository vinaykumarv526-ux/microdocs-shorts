// 2D FLAT ARCHITECTURAL MODEL: Why Phones STOP Getting Updates After 5 Years 📱🛑
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as PUK from './core/phoneUpdateKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Blocked OS Update on Working Phone
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.12, note: 'blocked phone update hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.phoneUpdateHero(540, 740, 1.0, lt);
        K.pill('5-YEAR UPDATE CUTOFF', 540, 240, 52, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · NOT JUST GREED: Firmware stack reality
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'firmware stack reality',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.chipsetBottleneckStack(540, 740, 0.95, lt);
        K.pill('BEYOND PLANNED OBSOLESCENCE', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · CHIPSET BOTTLENECK: Processor & Vendor Drivers
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'chipset manufacturer bottleneck',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.chipsetBottleneckStack(540, 740, 1.0, lt + 1.0);
        K.pill('CHIPMAKER BINARY BLOB LIMIT', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · 4-5 YEAR QUALCOMM DRIVER SUPPORT WINDOW
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'qualcomm driver cliff',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.phoneUpdateHero(540, 740, 0.95, lt + 1.5);
        K.pill('4-5 YEAR DRIVER EXPIRATION', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 5 · HARDWARE DEMANDS: Neural Engine, RAM & GPU gap
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'hardware spec comparison',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.hardwareSpecCliff(540, 740, 0.95, lt);
        K.pill('NEURAL, RAM & GPU DEMANDS', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · THERMAL OVERHEAT & CRASHES
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'thermal spike and crash',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.thermalCrashAndSecurity(540, 740, 0.95, 'crash', lt);
        K.pill('UNSUPPORTED OS = LAG & HEAT', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · SECURITY VULNERABILITIES & UPGRADE
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.12, note: 'cve vulnerability resolution',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        PUK.thermalCrashAndSecurity(540, 740, 0.95, 'security', lt);
        K.pill('SECURITY PATCH LIFECYCLE END', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
