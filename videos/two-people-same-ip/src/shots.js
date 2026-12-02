// 2D FLAT ARCHITECTURAL MODEL: Can two people have the same IP address?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as NRK from './core/natRouterKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Can two different people share the exact same IP?
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'two homes same IP hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.sharedIpComparison(540, 740, 0.96, lt, false);
        K.pill('CAN TWO PEOPLE SHARE AN IP?', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · ANSWER YES: Millions do every single day
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'millions share same IP confirmation',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.sharedIpComparison(540, 740, 0.96, lt, true);
        K.pill('YES — MILLIONS DO EVERY DAY!', 540, 240, 48, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 3 · PRIVATE LAN: Home routers assign 192.168.1.x
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'home router private LAN subnet',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.homeLanSubnet(540, 740, 0.96, lt);
        K.pill('PRIVATE LOCAL ROUTER SUBNET', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · ZERO CONFLICT: Private IP reuse across millions of homes
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'private IP reuse zero conflict',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.sharedIpComparison(540, 740, 0.96, lt + 1.5, true);
        K.pill('PRIVATE IPs NEVER CONFLICT', 540, 240, 48, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · NAT: Network Address Translation groups devices into one public IP
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'NAT public IP translation',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.natTranslationGate(540, 740, 0.96, lt);
        K.pill('NETWORK ADDRESS TRANSLATION', 540, 240, 44, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · CGNAT: Mobile carriers bundle thousands under one IP
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: 'carrier-grade NAT cellular pool',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.carrierGradeNatTower(540, 740, 0.96, lt);
        K.pill('CARRIER-GRADE NAT (CGNAT)', 540, 240, 46, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · RESOLUTION: Shared apartment lobby analogy
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'apartment lobby IP analogy',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        NRK.apartmentLobbyAnalogy(540, 740, 0.96, lt);
        K.pill('LIKE A SHARED APARTMENT LOBBY', 540, 240, 44, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
