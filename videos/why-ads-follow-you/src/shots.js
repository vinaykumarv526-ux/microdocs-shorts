// 2D FLAT ARCHITECTURAL MODEL: Why do ads seem to follow you around the internet?
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, rr, circle, ell, line, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as ATK from './core/adTrackerKit.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Sneakers follow you across Instagram, YouTube, and news sites
  {
    const st = cut(0);
    add({ id: 'S01', at: st, cam: [540, 760], zoom: 0.1, note: 'cross-site ad follow hook',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.crossSiteFollowHero(540, 740, 0.98, lt);
        K.pill('WHY ADS FOLLOW YOU', 540, 240, 52, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 2 · RETARGETING: Invisible bidding auction powers retargeting
  {
    const st = cut(1);
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.08, note: 'retargeting ad auction intro',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.rtbAuctionMatrix(540, 740, 0.96, lt);
        K.pill('RETARGETING AD AUCTIONS', 540, 240, 48, C.ink, '#F59E0B', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 3 · TRACKING PIXEL: 1x1 invisible pixel & first-party cookie drop
  {
    const st = cut(2);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.08, note: 'tracking pixel cookie drop',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.trackingPixelDrop(540, 740, 0.96, lt);
        K.pill('THE 1x1 TRACKING PIXEL', 540, 240, 48, C.ink, '#EF4444', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 4 · UNIQUE UID: Browser tagged with anonymous user identifier
  {
    const st = cut(3);
    add({ id: 'S04', at: st, cam: [540, 760], zoom: 0.08, note: 'anonymous user ID tagging',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.uniqueIdTagging(540, 740, 0.96, lt, false);
        K.pill('UNIQUE ANONYMOUS ID TAG', 540, 240, 48, C.ink, '#38BDF8', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 5 · AD EXCHANGE RECOGNITION: Other sites read your tracking ID
  {
    const st = cut(4);
    add({ id: 'S05', at: st, cam: [540, 760], zoom: 0.08, note: 'ad exchange network recognition',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.uniqueIdTagging(540, 740, 0.96, lt, true);
        K.pill('AD EXCHANGES MATCH YOUR ID', 540, 240, 46, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }
  // 6 · MILLISECOND AUCTION: Banner sold to sneaker brand for pennies
  {
    const st = cut(5);
    add({ id: 'S06', at: st, cam: [540, 760], zoom: 0.08, note: '100ms RTB lightning auction',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.rtbAuctionMatrix(540, 740, 0.96, lt + 1.1);
        K.pill('SOLD IN MILLISECONDS FOR PENNIES', 540, 240, 44, C.ink, '#FACC15', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'slam');
  }
  // 7 · RESOLUTION: Clear browser cache & cookies to shake off trackers
  {
    const st = cut(6);
    add({ id: 'S07', at: st, cam: [540, 760], zoom: 0.1, note: 'clear cookies shake off trackers',
      draw(lt) {
        ctx.fillStyle = C.bg; ctx.fillRect(-300, -300, W + 600, H + 600);
        ATK.cookiePurgeShield(540, 740, 0.96, lt);
        K.pill('CLEAR COOKIES TO SHAKE TRACKERS', 540, 240, 44, C.ink, '#10B981', eob(seg(lt, 0, 0.35)));
      } });
    cue(st, 'whoosh'); cue(st + 0.25, 'ding');
  }

  return { shots: S, cues: CUES };
}
