// OL05B: Putnam 1992 A6, part 2, in the paper format (ZL 30 Dec 19:17-19:40: "just make the paper format OL05").
// A quick 3D swoop from behind the rows of the same 1992 exam hall down onto the student's working page, then everything is
// drawn on it: the clever way for the circle (pick lines, then ends; four little circles, exactly one ticked as the third dot slides),
// then the ball (three lines, eight little balls, exactly one ticked) and why (the three dots pull against the fourth, built tip to tail).
// Pencil and ink are written out and drawn along, every line boils (a new wobble every 0.2 s), nothing pops into place.
// The student reacts in 3D, then the usual puzzle ending.
import { K } from '../../core/player.mjs';
import { Paper, tool, view, into } from './_paper.mjs';
import { INK, gym, flight, deskAndPaper, wob, arcPts, dot, tick, cross, box, tx, pill, PAPER, SEAT_Z, track, inside, lastFlip, ddot, label } from './_ol05.mjs';
const { cl, eio, eo, back, sin, cos, abs, PI, TAU, rr } = K;

const S_LAND = .693, FOV_END = 40, H_END = (.21 * 1920 / (S_LAND * 1414)) / (2 * Math.tan(FOV_END * PI / 360));
const EYE_END = [PAPER[0], PAPER[1] + H_END, PAPER[2] - .04];   // a little behind straight-down: exactly overhead the camera can turn the picture upside down

// ---- the circle, the clever way
const CX = 440, CY = 720, CR = 200, NX = 770;
const L1 = 25, L2 = 125;                                    // the two lines through the centre, in degrees
const ENDS = [[L1, L2], [L1, L2 + 180], [L1 + 180, L2], [L1 + 180, L2 + 180]];   // the four ways to pick an end of each
const MX = [260, 560, 860, 1160], MY = 1040, MR = 78;       // the four little circles
const at = (deg, r = CR, cx = CX, cy = CY) => [cx + r * cos(deg * PI / 180), cy - r * sin(deg * PI / 180)];
// ---- the ball: three lines U V W through the centre and the fourth dot D (chosen so the picture reads clearly);
// -D = .585 U - .920 V + .493 W, so the one choice that traps the centre is +U, -V, +W (little ball number 3)
const SX = 440, SY = 1450, SR = 195, ROT = .45, TILT = .32;
const U = [.939, .054, -.341], V = [.336, .902, .270], W = [.424, -.192, .885], D = [-.449, .894, .012], CO = [.585, -.920, .493];
const pj = (p, cx = SX, cy = SY, r = SR) => { const X = p[0] * cos(ROT) + p[2] * sin(ROT), Z = -p[0] * sin(ROT) + p[2] * cos(ROT), Y = p[1] * cos(TILT) - Z * sin(TILT), dep = p[1] * sin(TILT) + Z * cos(TILT); return [cx + r * X, cy - r * Y, dep]; };
const neg = p => p.map(x => -x), add = (a, b, k = 1) => a.map((x, i) => x + b[i] * k);
const SIGNS = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i & 1 ? -1 : 1, i & 2 ? -1 : 1, i & 4 ? -1 : 1]);
const GOOD = SIGNS.findIndex(s => s[0] === Math.sign(CO[0]) && s[1] === Math.sign(CO[1]) && s[2] === Math.sign(CO[2]));
const BX = i => 175 + i * 152, BY = 1762, BR = 58;          // the eight little balls

function paperB(s) {
  const w = (n, x) => s.wt(n, x), P = new Paper(), land = w(2) - .3;
  // ---- part one of the page: the circle
  P.text('a cleverer way:', 190, 404, { t: w(2, 'cleverer') - .1, size: 66, col: INK.orange, d: .7 });
  P.ring(CX, CY, CR, CR, { t: w(2, 'circle') - .15, d: .6, w: 6, a0: -2.5 });
  P.text('pick LINES, not dots', NX - 20, 548, { t: w(2, 'Instead') + .05, size: 54, col: INK.blue, d: .9 });
  P.line(...at(L1 + 180), ...at(L1), { t: w(2, 'lines') - .05, d: .5, col: INK.blue, w: 5, pen: 'ink' });
  P.text('+', CX - 13, CY + 2, { t: w(2, 'centre') - .1, size: 50, col: INK.pencil, d: .15 });
  P.text('each line: 2 ends', NX - 20, 620, { t: w(2, 'Each') + .05, size: 54, col: INK.blue, d: .8 });
  P.line(...at(L2 + 180), ...at(L2), { t: w(3, 'two') - .05, d: .5, col: INK.purple, w: 5, pen: 'ink' });
  ENDS.flat().filter((x, i, a) => a.indexOf(x) === i).forEach((deg, i) => P.ring(...at(deg), 26, 26, { t: w(3, 'choose') + .05 + i * .22, d: .2, col: INK.green, w: 4, until: w(3, 'times') - .3 }));
  P.text('2 × 2 = 4 ways', NX - 20, 692, { t: w(3, 'times') - .3, size: 62, col: INK.purple, d: .85 });
  MX.forEach((x, i) => { P.ring(x, MY, MR, MR, { t: w(3, 'Four') - .3 + i * .21, d: .19, w: 4.5, a0: -1.6 - i }); });
  P.text('exactly 1 goes round', NX - 20, 764, { t: w(4, 'exactly') - .05, size: 54, col: INK.green, d: .9 });
  P.text('1 in 4, same as before', NX - 20, 836, { t: w(4, 'one#2') - .15, size: 54, col: INK.red, d: .95 });
  // ---- part two: the ball
  P.text('the ball: 3 lines', 190, 1192, { t: w(5) - .05, size: 66, col: INK.orange, d: .6 });
  P.ring(SX, SY, SR, SR, { t: w(5, 'Pick') - .3, d: .55, w: 6, a0: -2 });
  P.path(arcPts(SX, SY, 1, 180, 360, 30).map(([x, y]) => [SX + (x - SX) * SR, SY + (y - SY) * SR * .32]), { t: w(5, 'Pick') + .27, d: .25, w: 4 });
  const lineT = [w(5, 'lines') - .35, w(5, 'lines') + .1, w(5, 'centre') - .2];
  [U, V, W].forEach((p, i) => P.line(...pj(neg(p)).slice(0, 2), ...pj(p).slice(0, 2), { t: lineT[i], d: .4, col: [INK.blue, INK.purple, INK.green][i], w: 4.5, pen: 'ink' }));
  P.text('2 × 2 × 2 = 8 ways', NX - 20, 1268, { t: w(6, 'So') - .05, size: 62, col: INK.purple, d: 1.2 });
  SIGNS.forEach((_, i) => P.ring(BX(i), BY, BR, BR, { t: w(6, 'Eight') - .35 + i * .18, d: .16, w: 4, a0: -1.2 - i * .7 }));
  P.text('exactly 1 traps O', NX - 20, 1340, { t: w(7, 'those') - .15, size: 58, col: INK.green, d: .8 });
  // why: the three chosen dots pull against D
  const ch = [U, V, W].map((p, i) => p.map(x => x * SIGNS[GOOD][i])), O = [SX, SY];
  ch.forEach((p, i) => P.arrow(...O, ...pj(p, SX, SY, SR * .96).slice(0, 2), { t: w(8, 'three') - .1 + i * .32, d: .3, col: INK.blue, w: 5, pen: 'ink', bend: .04, headSize: 24 }));
  P.text('3 dots pull against D', NX - 20, 1412, { t: w(8, 'pull') - .05, size: 52, col: INK.blue, d: .95 });
  P.arrow(...O, ...pj(D, SX, SY, SR * .96).slice(0, 2), { t: w(8, 'fourth') - .3, d: .3, col: INK.red, w: 6, pen: 'ink', bend: .04, headSize: 26 });
  P.arrow(...O, ...pj(neg(D)).slice(0, 2), { t: w(8, 'Along') - .2, d: .35, col: 'rgba(204,43,43,.55)', w: 5, pen: 'ink', bend: 0, headSize: 24 });
  P.text('−D', ...pj(neg(D), SX, SY, SR + 40).slice(0, 2), { t: w(8, 'Along') + .2, size: 54, col: INK.red, d: .25, al: 'center' });
  { let p = [0, 0, 0]; const tt = [w(8, 'only') - .15, w(8, 'way') - .25, w(8, 'make') - .2]; [U, V, W].forEach((q, i) => { const a = pj(p), b = pj(p = add(p, q, CO[i])); P.arrow(a[0], a[1], b[0], b[1], { t: tt[i], d: .36, col: INK.green, w: 7, pen: 'ink', bend: 0, headSize: 26 }); }); }
  ch.forEach((p, i) => P.ring(...pj(p).slice(0, 2), 30, 30, { t: [w(8, 'picks'), w(8, 'end'), w(8, 'line')][i] - .1, d: .28, col: INK.green, w: 5 }));
  P.text('→ one end of each line', NX - 20, 1484, { t: w(8, 'line') + .25, size: 52, col: INK.green, d: 1.0 });
  P.text('line + end = a random dot', NX - 20, 1556, { t: w(9, 'picking') - .05, size: 52, col: INK.blue, d: 1.3 });
  P.text('so all 8 equally likely', NX - 20, 1628, { t: w(9, 'So') - .05, size: 52, col: INK.blue, d: .9 });
  SIGNS.forEach((_, i) => P.text('1/8', BX(i), BY + BR + 40, { t: w(9, 'equally') + i * .09, size: 38, col: INK.purple, d: .09, al: 'center' }));
  const a1 = P.text('1 in 8', 480, 1900, { t: w(10, 'one') - .1, size: 96, col: INK.red, d: .55, al: 'center' });
  P.text('= 12.5%', 760, 1900, { t: w(10, 'Twelve') - .05, size: 96, col: INK.red, d: .7 });
  P.ring(707, 1904, 360, 74, { t: w(10, 'cent') - .1, d: .45, col: INK.red, w: 6 });

  // ---- things that move, drawn every frame (they boil like the rest)
  const Ck = [[w(4, 'makes') - .1, 70], [w(4, 'triangle') + .45, 160], [w(4, 'centre') + .1, 160], [w(4, 'So') + .35, 340], [w(4, 'four#2') - .05, 340], [w(4, 'before') + .1, 430]];
  const cAt = t => track(Ck, t);
  const live = (g, t) => {
    // the circle: end dots, the third dot, and the four little circles that copy it
    if (t >= w(2, 'Each')) {
      const C = cAt(t);
      ddot(g, ...at(L1), t, w(2, 'two') - .05, INK.blue, 11); ddot(g, ...at(L1 + 180), t, w(2, 'ends') - .05, INK.blue, 12);
      ddot(g, ...at(L2), t, w(3, 'centre') - .1, INK.purple, 13); ddot(g, ...at(L2 + 180), t, w(3, 'centre') + .1, INK.purple, 14);
      if (t >= w(3, 'third') - .05) { ddot(g, ...at(C), t, w(3, 'third') - .05, INK.orange, 15); label(g, 'C', ...at(C, CR + 48), 60, INK.orange, t, w(3, 'third') + .1, 16); }
      ENDS.forEach(([e1, e2], i) => {
        const t0 = w(3, 'Four') - .3 + i * .21 + .2; if (t < t0) return; const m = (deg, r = MR) => at(deg, r, MX[i], MY), k = cl((t - t0) / .25);
        g.save(); g.globalAlpha = k * .35; wob(g, [m(L1 + 180), m(L1)], t, { col: INK.blue, w: 2.5, seed: 200 + i }); wob(g, [m(L2 + 180), m(L2)], t, { col: INK.purple, w: 2.5, seed: 210 + i }); g.restore();
        dot(g, ...m(e1), t, INK.blue, { r: 9 * k, seed: 220 + i }); dot(g, ...m(e2), t, INK.purple, { r: 9 * k, seed: 230 + i }); dot(g, ...m(C), t, INK.orange, { r: 9 * k, seed: 240 + i });
        const tt = w(4, 'exactly') - .1 + i * .14;
        if (t >= tt) { const ok = inside(e1, e2, C), col = t < w(4, 'four') - .1 ? INK.pencil : ok ? INK.green : INK.red, p = [m(e1), m(e2), m(C)]; for (let j = 0; j < 3; j++) wob(g, [p[j], p[(j + 1) % 3]], t, { col, w: 4, u: cl((t - tt - j * .08) / .14), seed: 250 + i * 3 + j }); }
        if (t >= w(4, 'four') - .1) { const ok = inside(e1, e2, C), f = lastFlip(x => inside(e1, e2, cAt(x)), t), u = cl((t - Math.max(f, w(4, 'four') - .1 + i * .1)) / .22); (ok ? tick : cross)(g, MX[i] + MR * .78, MY - MR * .9, t, u, ok ? INK.green : INK.red, .8, 260 + i * 2); }
      });
    }
    // the ball: six line ends, then D, then the eight little balls
    if (t >= w(6, 'two') - .1) [U, V, W].forEach((p, i) => [p, neg(p)].forEach((q, j) => { const r = pj(q); ddot(g, r[0], r[1], t, w(6, 'two') - .1 + (i * 2 + j) * .12, r[2] < -.1 ? 'rgba(28,71,201,.55)' : INK.blue, 300 + i * 2 + j, r[2] < -.1 ? 10 : 12); }));
    if (t >= w(5, 'fourth') - .1) { const r = pj(D); ddot(g, r[0], r[1], t, w(5, 'fourth') - .1, INK.red, 310, 14); label(g, 'D', r[0] - 44, r[1] - 22, 60, INK.red, t, w(5, 'fourth') + .1, 311); }
    SIGNS.forEach((sg, i) => {
      const t0 = w(6, 'Eight') - .35 + i * .18 + .15; if (t < t0) return; const k = cl((t - t0) / .25);
      const pts = [U, V, W].map((p, j) => p.map(x => x * sg[j])).concat([D]).map(p => pj(p, BX(i), BY, BR * .92));
      g.save(); g.globalAlpha = .45 * k; for (const [a, b] of [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3]]) wob(g, [pts[a].slice(0, 2), pts[b].slice(0, 2)], t, { col: INK.pencil, w: 2.4, seed: 400 + i * 6 + a * 2 + b }); g.restore();
      pts.forEach((p, j) => dot(g, p[0], p[1], t, j === 3 ? INK.red : INK.blue, { r: 7 * k, seed: 420 + i * 4 + j }));
      const tt = w(7, 'exactly') - .1 + i * .15; if (t >= tt) { const ok = i === GOOD; (ok ? tick : cross)(g, BX(i) + BR * .72, BY - BR * 1.0, t, cl((t - tt) / .2), ok ? INK.green : INK.red, .7, 440 + i); }
    });
  };

  const keys = [
    [land, 707, 1000, S_LAND, 0],
    [land + .8, 720, 760, 1.0, -.006, .75],
    [w(2, 'lines') - .2, 540, 720, 1.3, .006, .7],
    [w(2, 'Each') + .1, 735, 700, 1.04, 0, .55],
    [w(3, 'two') - .15, 540, 740, 1.32, -.006, .55],
    [w(3, 'times') - .45, 740, 820, 1.04, 0, .6],
    [w(3, 'Four') - .35, 707, 900, 1.0, .006, .5],
    [w(4, 'makes') - .2, 650, 860, 1.08, 0, .6],
    [w(5) + .4, 720, 1420, 1.0, -.006, .8],                         // down to the ball
    [w(5, 'lines') - .4, 540, 1450, 1.3, 0, .55],
    [w(6, 'So') - .15, 760, 1420, 1.04, .006, .6],
    [w(6, 'Eight') - .4, 707, 1560, 1.0, 0, .55],
    [w(8, 'three') - .35, 560, 1450, 1.34, -.006, .7],
    [w(8, 'pull') - .1, 760, 1440, 1.04, 0, .55],
    [w(8, 'fourth') - .45, 560, 1450, 1.34, .006, .55],
    [w(8, 'line') + .2, 760, 1480, 1.04, 0, .55],
    [w(9, 'equally') - .35, 707, 1650, 1.0, -.006, .7],
    [w(10, 'one') - .25, 707, 1800, 1.18, 0, .6],
    [w(10, 'cent') + .3, 707, 1040, .78, 0, 1.0],                   // the whole page of working
  ];
  return { P, live, keys, land };
}

function card(g, t, s, land) {   // the opening card over the swoop
  const out = eio(cl((t - (land - .55)) / .45)); if (out >= 1) return;
  g.save(); g.translate(0, -620 * out);
  box(g, 50, 170, 980, 380, 'rgba(10,14,40,.9)', 34); g.strokeStyle = '#ffd23f'; g.lineWidth = 5; rr(g, 64, 184, 952, 352, 26); g.stroke();
  tx(g, 'PART 2 · PUTNAM 1992 A6', 540, 260, 70, '#ffd23f', 'Anton', 880);
  const k = 1 + .08 * (1 - eo(cl(t / .45))); g.save(); g.translate(540, 410); g.scale(k, k); tx(g, '4 RANDOM DOTS ON A BALL', 0, 0, 92, '#fff', 'Anton', 900); g.restore();
  g.restore();
}

const hud = (g, t, c, S_) => {
  if (process.env.NOHUD) return;
  const s = S_.show, A = S_.pb ||= paperB(s), land = A.land, end = s.wt(11);
  if (t >= land - .25 && t < end) {
    const k = cl((t - (land - .25)) / .25), v = view(A.keys, t);
    g.save(); g.globalAlpha = k; deskAndPaper(g, v, 'W'); g.save(); into(g, v); A.P.draw(g, t); A.live(g, t); tool(g, A.P.tip(t), t); g.restore(); g.restore();
  }
  if (t < land) card(g, t, s, land);
  if (t < end) pill(g, 'PART 2/2', 150, 118, 40, '#ffd23f', '#14183a');
};

const Q_ = 's6 h:curly/ginger t:hoodie/forest l:navy';   // the same student as part 1
export default {
  OL05B: {
    mood: 'day', hook: false, nofeat: true, music: 'spy*.5', apron: false, capY: 1560, look: { bgt: [.55, .6, .7], bgb: [.8, .72, .6], bloom: .25, vig: .32, key: [1.05, 1.0, .95] }, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['shrug'] }, stk: { q: '4 random dots on a ball. Chance the centre is inside?', a: ['1/8', '1/4', '1/2'], ok: 0 },
    cast: {
      q: [Q_, 0, SEAT_Z, 0, { base: 'sit', seat: .46, x: 'focus', arm: 'chin' }],
      a: ['s2 h:bob/black t:sweater/wine l:navy', -1.6, SEAT_Z, 10, { base: 'sit', seat: .46, x: 'think', arm: 'write' }],
      b: ['s4 h:buzz/black t:shirt/sky l:char', 1.6, SEAT_Z, -10, { base: 'sit', seat: .46, x: 'tired', arm: 'chin' }],
    },
    set(s) {
      gym(s, { seats: [[-1.6, SEAT_Z], [0, SEAT_Z], [1.6, SEAT_Z]], page: 'W', seed: 'B' });
      const land = s.wt(2) - .3;
      // from behind the rows, over the student's shoulder, down onto the working page
      const swoop = flight([
        [0, [1.7, 2.75, -1.7], [0, .95, 1.3], 50],
        [(land - .3) * .55, [1.0, 1.8, .6], [0, .78, 1.55], 44],
        [land - .3, EYE_END, PAPER, FOV_END],   // there before the drawn paper fades in over it
      ]);
      s.cams.swoop = t => swoop(t);
      s.cam('top', EYE_END, PAPER, FOV_END);
      s.cam('front', [0, 2.1, 6.4], [0, 1.15, 0], 42);
      return () => {};
    },
    shots: `
1 cam swoop static | - | #swoop ; #paper@ball
2 cam top static | - | #scrib@cleverer ; #scrib@lines ; #pop@two
3 cam top static | - | #scrib@two ; #pop@third ; #tick@choose ; #ding@ways
4 cam top static | - | #scrib@exactly ; #right@four ; #swish@So ; #ding@Same
5 cam top static | - | #scrib@ball ; #scrib@lines ; #pop@fourth
6 cam top static | - | #pop@two ; #count@Eight
7 cam top static | - | #right@one
8 cam top static | - | #swish@pull ; #scrib@Along ; #ding@picks ; #ding@exactly
9 cam top static | - | #scrib@picking ; #tick@equally
10 cam top static | - | #fanfare@eight
11 cu q static | q:flat+shrug@half | #wah:.5@Everyone
12 cam front static | q:happy+rest | #ding
`,
  },
};
