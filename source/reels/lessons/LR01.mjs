// LR01 what a quant researcher does: a long research lab at night, walls of charts. The camera walks down it, one station per line of the job:
// the pattern screen, the data wall, the Monday paper trade, the ideas pinboard, the signal bench, and the 90/10 wall.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, tube, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const X = [0, 6, 12, 18, 24, 30], TOP = 4.22, BW = 2.5, BH = 2.2, BZ = -2.2, BY = TOP - BH / 2;
const GREEN = '#4be08a', RED = '#ff6a6a', GOLD = '#ffd23f', DIM = '#8f9ccc';

// a board is 1000 x 880 units
const screen = draw => (g, W, H, t) => {
  g.save(); g.scale(W / 1000, W / 1000);
  g.fillStyle = '#0c1126'; g.fillRect(0, 0, 1000, 880); g.strokeStyle = 'rgba(120,150,255,.10)'; g.lineWidth = 2; for (let x = 50; x < 1000; x += 50) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 880); g.stroke(); } for (let y = 40; y < 880; y += 50) { g.beginPath(); g.moveTo(0, y); g.lineTo(1000, y); g.stroke(); }
  const tx = (str, x, y, size, c = '#fff', font = 'InterX', maxW = 940) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const box = (x, y, w, h, c, r = 18) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
  const line = (P, k, c, w = 9, dash) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.setLineDash(dash || []); g.beginPath(); const n = (P.length - 1) * cl(k); P.forEach((p, i) => { if (i > n) return; i ? g.lineTo(...p) : g.moveTo(...p); }); const i = Math.floor(n), f = n - i; if (f > 0) g.lineTo(lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)); if (n > 0) g.stroke(); g.setLineDash([]); };
  draw(g, t, { tx, box, line });
  g.restore();
};

// the repeating shape hiding in a noisy price
const PAT = (() => { const r = rng('lr01p'), P = []; let y = 560; const shape = [0, 70, 120, 40, -40]; for (let i = 0; i <= 44; i++) { const k = i >= 7 && i < 12 ? i - 7 : i >= 22 && i < 27 ? i - 22 : i >= 37 && i < 42 ? i - 37 : -1; if (k >= 0) y = 560 + shape[k]; else y += (r() - .5) * 46 + (560 - y) * .25; P.push([60 + i * 17, 500 + (y - 560) * 1.8]); } return P; })();

export default {
  LR01: lesson('LR01', 'MEAN OR MEDIAN:\nWHICH ONE LIES?', {
    mood: 'night', music: 'spy*.6', look: { key: [1.0, 1.0, 1.25], sky: [.40, .42, .66], bloom: .5, exp: 1.18 },
    end: { mode: 'prob', who: 'r,j', arm: ['cheer', 'present'] }, stk: { qs: [['You pretend to buy 3 losers. Next week: +3%, −2%, +2%. Average?', ['−1%', '+1%', '+2%', '+3%'], 1]] },
    cast: { r: ['s4 h:bun/black t:sweater/red l:char g:round', -.84, -1.45, 25, { to: 'cam' }], j: ['s1 h:curtain/ginger t:shirt/white/navy l:brown', X[1] - .84, -1.45, 25, { to: 'cam' }] },
    set(s) {
      const at = (n, w) => s.wt(n, w);
      // ---- the lab: one long room, its back wall papered with charts
      s.add(PR.floor(40, 7, '#3a3550').at(15, 0, .6), B(40, 6.4, .14, '#232848', 15, 0, -2.5));
      const r = rng('lr01w'), inks = ['#4be08a', '#5fa8ff', '#ffb45a', '#ff7a9a', '#b58cff'];
      const sheets = N(10, i => (g, W, H) => { g.fillStyle = i % 3 ? '#e9e4d4' : '#14193a'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(100,120,180,.35)'; g.lineWidth = 1; for (let x = 0; x < W; x += W / 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } const q = rng('sh' + i); g.strokeStyle = i % 3 ? '#1b2a63' : inks[i % 5]; g.lineWidth = 4; if (i % 4 === 3) { for (let k = 0; k < 7; k++) { const h = H * (.15 + q() * .7); g.fillStyle = inks[(i + k) % 5]; g.fillRect(W * (.06 + k * .13), H - h, W * .09, h); } } else { let y = H * .6; g.beginPath(); g.moveTo(0, y); for (let k = 1; k <= 16; k++) { y = cl(y + (q() - .52) * H * .3, H * .1, H * .9); g.lineTo(W * k / 16, y); } g.stroke(); } });
      let n = 0;
      for (let x = -3.5; x < 34; x += .86) for (let row = 0; row < 6; row++) {
        const y = .65 + row * .72 + (r() - .5) * .1; if (X.some(q => abs(x - q) < 1.62 && y > 1.45 && y < 4.6)) continue;
        s.add(texq(.6 + r() * .14, .44 + r() * .1, sheets[n++ % 10], x + (r() - .5) * .12, y, -2.41, 0, { res: 150 }).rz((r() - .5) * .08), S(.022, inks[n % 5] + '!', x, y + .27, -2.39, 0));
      }
      for (let i = 0; i < 6; i++) { const x = X[i]; s.add(B(BW + .12, BH + .12, .08, '#8a90b8', x, TOP - BH - .06, BZ - .09), R(2.3, .07, .7, '#6b4a36', x, .78, -1.75, .02), ...[-1, 1].map(q => B(.08, .8, .6, '#4a3226', x + q * 1.05, 0, -1.75)), PR.stack(x + .65, .85, -1.7, .2, { seed: i + 2 }), PR.mug(x + .25, .85, -1.55, { c: '#f4f1ec' }), PR.laptop('seq', x + .95, .85, -1.65, -.4, { w: .34, dyn: 0 }), PR.pend(x - 1.55, 4.9, -1.0, { r: .22, len: .9 }), rod([x + 1.3, 4.2, -2.3], [x + 1.3, 6.4, -2.3], .02, '#555a7a')); }
      // a screen is only redrawn while the camera is near it (from line a to line b)
      const live = (a, b) => t => t < at(a) - 1 ? -1 : b && t > at(b) + 1 ? -2 : Math.round(t * 30);
      const board = (i, draw) => s.add(texq(BW, BH, screen(draw), X[i], BY, BZ, 0, { key: live([2, 4, 5, 6, 7, 8][i], [4, 5, 6, 7, 8, 0][i]), glow: 1, res: 440 }));

      // ---- 1: patterns, then the idea
      board(0, (g, t, { tx, box, line }) => {
        if (t < at(3, 'idea')) {
          tx('HUNT FOR PATTERNS', 500, 90, 84, GOLD, 'Anton');
          line(PAT, cl((t - at(2)) / 1.6), '#cfd8ff', 8);
          [7, 22, 37].forEach((a, i) => { if (t < at(2, 'patterns') + i * .25) return; const P = PAT.slice(a, a + 5); g.strokeStyle = GOLD; g.lineWidth = 8; rr(g, P[0][0] - 20, 330, P[4][0] - P[0][0] + 40, 440, 30); g.stroke(); line(P, 1, GOLD, 13); });
          if (t >= at(2, 'patterns') + .75) tx('same shape, three times', 450, 820, 48, GOLD);
          if (t >= at(2, 'predict')) { const e = PAT[44]; line([e, [e[0] + 40, e[1] - 70], [e[0] + 85, e[1] - 125], [e[0] + 130, e[1] - 60]], cl((t - at(2, 'predict')) / .7), GREEN, 11, [20, 14]); tx('predict?', 865, 230, 58, GREEN); }
          return;
        }
        tx('AN IDEA', 500, 90, 96, GOLD, 'Anton'); tx('one share', 500, 180, 46, DIM);
        g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(498, 230, 5, 520); tx('THIS WEEK', 270, 260, 52, '#cfd8ff'); tx('NEXT WEEK', 730, 260, 52, '#cfd8ff');
        line([[70, 400], [140, 380], [200, 430], [270, 410], [340, 560], [420, 610], [500, 700]], cl((t - at(3, 'share')) / Math.max(.6, at(3, 'week') - at(3, 'share'))), RED, 13);
        if (t >= at(3, 'drops')) tx('big drop', 230, 640, 58, RED);
        if (t >= at(3, 'bounces')) { line([[500, 700], [590, 610], [660, 630], [750, 520], [850, 500], [930, 430]], cl((t - at(3, 'bounces')) / .9), GREEN, 13, [24, 16]); tx('bounce back?', 745, 660, 62, GREEN, 'InterX', 420); }
        if (t >= at(3, 'next')) { box(150, 770, 700, 86, GOLD); tx('BIG FALL → BOUNCE ?', 500, 815, 54, '#14101f', 'InterX', 660); }
      });

      // ---- 2: test it on the data
      const YRS = 20, ROWS = 14;
      board(1, (g, t, { tx, box, line }) => {
        if (t < at(4, 'test')) { tx('BIG FALL → BOUNCE ?', 500, 340, 78, '#fff'); if (t >= at(4, 'believe')) { const q = back((t - at(4, 'believe')) / .25); g.save(); g.translate(500, 530); g.rotate(-.1); g.scale(q, q); g.strokeStyle = RED; g.lineWidth = 12; rr(g, -330, -80, 660, 160, 20); g.stroke(); tx('NOT PROVEN', 0, 6, 100, RED, 'Anton', 600); g.restore(); } return; }
        tx('TEST IT', 500, 76, 100, GOLD, 'Anton');
        const k = cl((t - at(4, 'twenty')) / 1.4), many = cl((t - at(4, 'Thousands')) / 1.2), rows = Math.round(lerp(1, ROWS, many));
        const rh = 580 / Math.max(3, rows), y0 = 170;
        for (let j = 0; j < rows; j++) for (let i = 0; i < YRS; i++) {
          const on = i / YRS < k, x = 60 + i * 44, y = y0 + j * rh, q = rng('t' + i + '.' + j); box(x, y, 39, rh - 6, on ? '#24408a' : '#161c38', 5);
          if (on) { g.strokeStyle = q() < .5 ? GREEN : RED; g.lineWidth = 3; g.beginPath(); let v = .5; for (let p = 0; p <= 4; p++) { v = cl(v + (q() - .5) * .6, .1, .9); const X_ = x + 4 + p * 7.8, Y_ = y + 3 + v * (rh - 12); p ? g.lineTo(X_, Y_) : g.moveTo(X_, Y_); } g.stroke(); }
        }
        if (t >= at(4, 'twenty')) { box(60, 776, 415, 80, GOLD); tx('20 YEARS', 267, 818, 60, '#14101f', 'InterX', 390); }
        if (t >= at(4, 'Thousands')) { box(525, 776, 415, 80, GREEN); tx('1,000s OF FIRMS', 732, 818, 52, '#14101f', 'InterX', 390); }
      });

      // ---- 3: every Monday, pretend
      const LOSE = [['share A', -14, 3], ['share B', -11, -2], ['share C', -9, 2], ['share D', 1, null], ['share E', 4, null]];
      board(2, (g, t, { tx, box }) => {
        tx('EVERY MONDAY', 500, 72, 92, GOLD, 'Anton'); tx('pretend money · made-up example', 500, 148, 36, DIM);
        tx('LAST WEEK', 440, 222, 40, '#cfd8ff'); if (t >= at(5, 'see')) tx('NEXT WEEK', 800, 222, 40, '#cfd8ff');
        LOSE.forEach(([nm, a, b], i) => {
          if (t < at(5, 'Monday') + i * .12) return; const y = 260 + i * 92, pick = i < 3 && t >= at(5, 'losers') + i * .15;
          box(50, y, 520, 80, pick ? '#6a2030' : '#1b2246'); tx(nm, 165, y + 42, 46, '#fff'); tx((a > 0 ? '+' : '−') + abs(a) + '%', 440, y + 42, 52, a < 0 ? RED : GREEN, 'Mono', 200);
          if (i < 3 && t >= at(5, 'buy') + i * .15) { box(590, y + 8, 100, 64, GOLD, 12); tx('BUY', 640, y + 42, 36, '#14101f', 'InterX', 80); }
          if (b !== null && t >= at(5, 'see') + i * .25) tx((b > 0 ? '+' : '−') + abs(b) + '%', 830, y + 42, 52, b < 0 ? RED : GREEN, 'Mono', 200);
        });
        if (t >= at(5, 'happened')) { box(120, 760, 760, 100, GREEN); tx('(3 − 2 + 2) ÷ 3 = +1%', 500, 812, 60, '#14101f', 'Mono', 710); }
      });

      // ---- 4: the pinboard. twenty ideas; on "die" all but three fall off
      s.add(B(BW, BH, .05, '#8a5f3c', X[3], TOP - BH, BZ - .03));
      s.add(texq(2.4, .34, (g, W, H, t) => { g.fillStyle = '#14101f'; g.fillRect(0, 0, W, H); const dead = t >= at(6, 'die'); g.fillStyle = dead ? RED : GOLD; g.textAlign = 'center'; g.textBaseline = 'middle'; fit(g, dead ? 'DIED IN TESTING' : 'DAY ONE: AMAZING!', W * .94, H * .68, 'Anton'); g.fillText(dead ? 'DIED IN TESTING' : 'DAY ONE: AMAZING!', W / 2, H * .55); }, X[3], TOP - .22, BZ + .03, 0, { key: live(6, 7), glow: 1, res: 420 }));
      const LIVE = [6, 9, 17];
      const card = (i, dead) => (g, W, H) => { g.fillStyle = dead ? '#c9c2b4' : '#fffdf2'; g.fillRect(0, 0, W, H); g.fillStyle = '#1b2a63'; g.font = `${H * .17}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('IDEA ' + (i + 1), W / 2, H * .16); const q = rng('c' + i); g.strokeStyle = dead ? '#8a2a2a' : '#1f9d55'; g.lineWidth = H * .05; g.beginPath(); for (let p = 0; p <= 6; p++) { const x = W * (.1 + p * .133), y = H * (.88 - p * .09 - q() * .1); p ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); if (dead) { g.strokeStyle = '#e0252f'; g.lineWidth = H * .09; g.beginPath(); g.moveTo(W * .12, H * .14); g.lineTo(W * .88, H * .88); g.moveTo(W * .88, H * .14); g.lineTo(W * .12, H * .88); g.stroke(); } };
      const order = N(20, i => i).filter(i => !LIVE.includes(i)).sort((a, b) => (a * 7) % 20 - (b * 7) % 20);
      const cards = N(20, i => {
        const x = X[3] - .9 + (i % 4) * .6, y = TOP - .68 - Math.floor(i / 4) * .37;
        const a = texq(.52, .32, card(i, false), 0, 0, 0, 0, { res: 300 }), b = texq(.52, .32, card(i, true), 0, 0, 0, 0, { res: 300 });
        const c = G(a, b, S(.022, '#e0252f', 0, .15, .02, 1)).at(x, y, BZ + .06 + (i % 3) * .004); s.add(c); return { c, a, b, x, y, k: order.indexOf(i) };
      });
      const stamp = sign('THAT’S NORMAL', 1.7, .34, { bg: GOLD, font: 'Anton' }, X[3], TOP - 1.79, BZ + .2); s.add(stamp);

      // ---- 5: the bench: signals, combined, sized, sent
      board(4, (g, t, { tx, box, line }) => {
        const step = [at(7, 'signals'), at(7, 'combined'), at(7, 'sized'), at(7, 'handed')];
        tx('THE SURVIVORS', 500, 72, 90, GOLD, 'Anton');
        ['SIGNALS', 'COMBINE', 'SIZE', 'TRADE'].forEach((w, i) => { const on = t >= step[i]; box(30 + i * 240, 150, 220, 90, on ? GREEN : '#1b2246'); tx(w, 140 + i * 240, 197, 44, on ? '#0c1126' : DIM, 'InterX', 200); });
        if (t < step[1]) { [0, 1, 2].forEach(i => { const y = 380 + i * 160, q = rng('sg' + i); tx('signal ' + (i + 1), 190, y, 52, '#fff'); line(N(9, p => [360 + p * 70, y + 40 - p * 8 - q() * 45]), cl((t - at(7, 'survive') - i * .15) / .6), [GREEN, '#5fa8ff', '#ff9ad0'][i], 9); }); return; }
        const k = eio((t - step[1]) / .8);
        [0, 1, 2].forEach(i => { const q = rng('sg' + i), P = N(9, p => [180 + p * 80, lerp(380 + i * 160 + 40 - p * 8 - q() * 45, 560 - p * 24, k)]); line(P, 1, k < 1 ? [GREEN, '#5fa8ff', '#ff9ad0'][i] : GOLD, k < 1 ? 9 : 14); });
        if (k >= 1) tx('one stronger signal', 500, 300, 50, GOLD);
        if (t >= step[2]) { const v = eio((t - step[2]) / .7); tx('how much money?', 500, 640, 46, DIM); box(180, 680, 640, 46, '#1b2246', 23); box(180, 680, Math.max(46, 640 * .6 * v), 46, GOLD, 23); g.fillStyle = '#fff'; g.beginPath(); g.arc(180 + 640 * .6 * v, 703, 38, 0, TAU); g.fill(); }
        if (t >= step[3]) { box(180, 770, 640, 92, GREEN); tx('→ TRADING SYSTEM', 500, 818, 54, '#0c1126', 'InterX', 600); }
      });
      const orbs = [GREEN, '#5fa8ff', '#ff9ad0'].map((c, i) => { const m = S(.11, c + '!', 0, 0, 0, 1); s.add(m); return m; });
      const big = S(.19, GOLD + '!', 0, 0, 0, 1); s.add(big);
      // the server rack that takes it, and the wire to it
      const rack = G(R(.55, 1.5, .5, '#2c3050', 0, 0, 0, .04), ...N(9, i => B(.48, .02, .02, '#14172e', 0, .14 + i * .15, .255)), sign('TRADING', .5, .16, { bg: '#14172e', c: GREEN, font: 'Mono', glow: 1 }, 0, 1.64, .26)).at(X[4] + .72, 0, -1.2); s.add(rack);
      const leds = N(36, i => { const m = S(.022, (i % 5 ? GREEN : GOLD) + '!', X[4] + .72 - .17 + (i % 4) * .11, .21 + Math.floor(i / 4) * .15, -.93, 0); s.add(m); return m; });
      s.add(tube([[X[4] - .2, .9, -1.45], [X[4] + .2, .95, -1.2], [X[4] + .5, 1.2, -1.15]], .018, '#8a90b8'));

      // ---- 6: a hundred tries. ninety crossed out, ten lit
      board(5, (g, t, { tx, box }) => {
        const w = at(8, 'ninety'), te = at(8, 'ten'), nb = at(8, 'nobody');
        tx('THE JOB', 500, 68, 92, GOLD, 'Anton');
        for (let i = 0; i < 100; i++) {
          const x = 245 + (i % 10) * 57, y = 160 + Math.floor(i / 10) * 49, gold = i >= 90, q = (i * 37) % 90;
          const bad = !gold && t >= w + q / 90 * 1.3, good = gold && t >= te + (i - 90) * .05, faded = !gold && t >= nb;
          box(x, y, 46, 40, good ? GOLD : bad ? (faded ? '#4a1c2a' : '#a02a3c') : '#2a335c', 8);
          if (bad) { g.strokeStyle = faded ? '#8a5a66' : '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(x + 12, y + 9); g.lineTo(x + 34, y + 31); g.moveTo(x + 34, y + 9); g.lineTo(x + 12, y + 31); g.stroke(); }
          if (good && t >= at(8, 'noticed')) { g.strokeStyle = '#fff'; g.lineWidth = 5; rr(g, x - 3, y - 3, 52, 46, 10); g.stroke(); }
        }
        if (t >= w) { box(30, 670, 940, 88, '#a02a3c'); tx('90%  PROVING YOURSELF WRONG', 500, 716, 56, '#fff', 'InterX', 890); }
        if (t >= te) { box(30, 772, 940, 88, GOLD); tx(t >= nb ? '10%  RIGHT, AND NOBODY SAW IT' : '10%  BEING RIGHT', 500, 818, 56, '#14101f', 'InterX', 890); }
      });
      // the glass that finds what nobody noticed
      const glass = G(T(.2, .032, '#d9a92f', 0, 0, 0, 28), D(.19, '#bfe8ff@.16', 0, 0, 0, 24), rod([.14, -.14, 0], [.38, -.4, 0], .035, '#6b4226')); s.add(glass);

      // ---- the camera walks the lab
      const at6 = i => ({ eye: [X[i] + (i % 2 ? .35 : -.35), 2.55, BZ + 6.7], look: [X[i], TOP - 1.88, BZ], fov: 40 });
      const KEYS = [
        [0, { eye: [-3.2, 1.5, 4.6], look: [1.2, 2.3, -2.2], fov: 46 }, 0],
        [at(2) - .1, at6(0), 1.4],
        [at(4) - .1, { eye: [3.9, 2.0, 3.4], look: [6, 2.2, -2.2], fov: 42 }, .7],
        [at(4, 'test') - .1, at6(1), .7],
        [at(5) - .15, at6(2), .8],
        [at(6) - .15, at6(3), .8],
        [at(7) - .15, at6(4), .8],
        [at(8) - .15, at6(5), .8],
      ];
      const cam = t => {
        let i = 0; while (i < KEYS.length - 1 && t >= KEYS[i + 1][0]) i++;
        const [t0, b, d] = KEYS[i], a = i ? KEYS[i - 1][1] : b, u = d ? eio((t - t0) / d) : 1;
        const mixv = k => a[k].map((v, j) => lerp(v, b[k][j], u)); const eye = mixv('eye'), look = mixv('look');
        const push = .045 * cl((t - t0 - d) / 6); for (let j = 0; j < 3; j++) eye[j] = lerp(eye[j], look[j], push);
        return { eye, look, fov: lerp(a.fov, b.fov, u) };
      };
      cam.deep = 30; s.cams.go = cam;
      // where the two of them stand: each goes ahead to a station while the camera is elsewhere
      X.forEach((x, i) => s.mark('m' + i, x - .84, -1.45, 25));
      return (t, c) => {
        cards.forEach(q => {
          const fall = q.k >= 0 ? t - (at(6, 'die') + q.k * .06) : -1; q.a.visible = fall < 0; q.b.visible = fall >= 0;
          const d = Math.max(0, fall - .28); q.c.position.set(q.x + d * ((q.k % 3) - 1) * .2, Math.max(.95, q.y - 3.2 * d * d), BZ + .06 + Math.min(.55, d * .7)); q.c.rotation.z = d * ((q.k % 2) ? 3 : -3);
          q.c.scale.setScalar(q.k < 0 && t >= at(6, 'die') + 1.2 ? 1 + .06 * abs(sin(t * 4)) : 1);
        });
        stamp.visible = t >= at(6, 'normal'); if (stamp.visible) stamp.scale.setScalar(Math.max(.01, back((t - at(6, 'normal')) / .25)));
        const comb = at(7, 'combined'), send = at(7, 'handed'), k = eio((t - comb) / .8);
        orbs.forEach((m, i) => { const q = eo((t - at(7, 'survive') - i * .15) / .5); m.visible = q > 0 && k < 1; m.position.set(lerp(X[4] - .65 + i * .45, X[4] - .2, k), lerp(1.75, 1.05, q) + .03 * sin(t * 3 + i * 2), -1.45); });
        const v = eio((t - send) / Math.max(.6, at(7, 'systems') - send + .3));
        big.visible = k >= 1 && v < 1; big.position.set(lerp(X[4] - .2, X[4] + .55, v), 1.06 + .12 * sin(v * PI) + .2 * v, -1.45 + .35 * v); big.scale.setScalar((1 + .25 * eio((t - at(7, 'sized')) / .5)) * (1 - .6 * cl((v - .7) / .3)));
        leds.forEach((m, i) => m.visible = v >= 1 && t > at(7, 'systems') + Math.floor(i / 4) * .05 && sin(t * 9 + i * 7) > -.6);
        const gk = eio((t - at(8, 'nobody')) / 1.1), gx = X[5] + lerp(-1.6, -.5, gk), gy = TOP - (160 + 9 * 49 + 20) * BH / 880;
        glass.visible = t >= at(8, 'nobody'); glass.position.set(lerp(gx, X[5] + .55, eio((t - at(8, 'noticed')) / .8)), gy, BZ + .25);
      };
    },
    shots: `
1 cam go static | - |
2 cam go static | r:focus+point>up@patterns | #whoosh ; #spark@patterns ; #slideup@predict
3 cam go static | r:think+chin | #chalk@idea ; #slidedown@drops ; #boing@bounces
4 cam go static | r:sus+cross, j:focus+type@test | #wrong:.4@believe ; #whoosh@test ; #typefast@twenty ; #slot@Thousands
5 cam go static | j:smile+rest, r:at>m2+focus+point>up@Monday | #whoosh ; #tick@Monday ; #clack@losers ; #cash@buy ; #right@happened
6 cam go static | j:at>m3+happy+present, j:shock+shrug@die, j:smug+rest@normal | #whoosh ; #spark@amazing ; #crash:.45@die ; #stamp@normal
7 cam go static | r:at>m4+smile+present | #whoosh ; #ding@signals ; #bubble@combined ; #click@sized ; #level@systems
8 cam go static | j:at>m5+focus+think, r:at>45/1/0, j:wow+point>up@noticed | #whoosh ; #wrong:.5@wrong ; #coin@ten ; #chalk@nobody ; #ding@noticed
`,
  }),
};
