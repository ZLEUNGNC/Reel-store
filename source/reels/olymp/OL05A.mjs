// OL05A: Putnam 1992 A6, part 1, in the paper format (ZL 30 Dec 19:17-19:40: "just make the paper format OL05").
// Lines 1-2 are our normal 3D style: a university gym on a December morning in 1992, set out as an exam hall, puzzled students,
// the countdown on the scoreboard. Then the camera comes over one student's shoulder and down onto the question paper, and from
// line 3 everything is drawn on that paper in pencil and coloured ink: written out with the pen moving, lines drawn along their
// length, dots sliding round the circle, every line boiling (a new wobble every 0.2 s). Nothing pops into place.
import { K } from '../../core/player.mjs';
import { Paper, tool, view, into } from './_paper.mjs';
import { INK, gym, flight, deskAndPaper, wob, arcPts, dot, tick, cross, box, tx, pill, PAPER, SEAT_Z, track, inside, lastFlip, ddot, label } from './_ol05.mjs';
const { cl, eio, eo, back, sin, cos, abs, PI, TAU, rr } = K;

// ---- where the 3D camera ends, straight above the paper, so the drawn paper takes over at the same size (view scale .693)
const S_LAND = .693, FOV_END = 40, H_END = (.21 * 1920 / (S_LAND * 1414)) / (2 * Math.tan(FOV_END * PI / 360));
const EYE_END = [PAPER[0], PAPER[1] + H_END, PAPER[2] - .04];   // a little behind straight-down: exactly overhead the camera can turn the picture upside down

// ---- the drawing on the paper
const SX = 470, SY = 930, SR = 215, TILT = .36;   // the ball
const CX = 450, CY = 1600, CR = 205;               // the warm-up circle
const NX = 770;                                     // the notes column
const nrm = v => { const n = Math.hypot(...v); return v.map(x => x / n); };
const DOT3 = [[-.15, .95, .25], [-.9, -.3, .35], [.85, -.2, .48], [.2, -.35, -.92]].map(nrm);
const EDGES = [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3]], FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]];
const FC = ['rgba(230,80,110,.16)', 'rgba(240,190,30,.2)', 'rgba(40,170,100,.16)', 'rgba(130,80,210,.16)'];
const AA = 150;   // the first dot on the circle, in degrees (counter-clockwise on the page)
const at = (deg, r = CR) => [CX + r * cos(deg * PI / 180), CY - r * sin(deg * PI / 180)];

function paperA(s) {
  const w = (n, x) => s.wt(n, x), P = new Paper(), mg = P.mg, land = w(3) - .35;
  // the problem, highlighted as it is said
  mg.font = '46px Type'; const tw = str => mg.measureText(str).width;
  P.hilite(120 + tw('A6.  ') - 8, 120 + tw('A6.  Four points are chosen at random') + 8, 264, { t: w(3, 'four') - .05, d: .55 });
  P.hilite(120 - 8, 120 + tw('spot equally likely') + 8, 392, { t: w(3, 'Anywhere') - .1, d: .4 });
  // L3: the ball, outline then equator (the back half faint), then four dots (drawn live, below)
  P.ring(SX, SY, SR, SR, { t: w(3, 'ball') - .05, d: .7, w: 6, a0: -1.9 });
  P.path(arcPts(SX, SY, 1, 180, 360, 30).map(([x, y], i) => [SX + (x - SX) * SR, SY + (y - SY) * SR * .34]), { t: w(3, 'surface') - .2, d: .35, w: 4.5 });
  P.path(arcPts(SX, SY, 1, 0, 180, 30).map(([x, y]) => [SX + (x - SX) * SR, SY + (y - SY) * SR * .34]), { t: w(3, 'surface') + .15, d: .3, w: 3.5, col: 'rgba(59,59,69,.45)', pen: 'pencil' });
  P.text('4 random dots', NX, 760, { t: w(3, 'likely') + .25, size: 64, col: INK.blue });
  P.text('anywhere, all equally likely', NX, 834, { t: w(4, 'Join') + .9, size: 46, col: INK.blue, d: .7 });
  P.text('join up: a pyramid', NX, 906, { t: w(4, 'pyramid') + .1, size: 54, col: INK.purple, d: .6 });
  P.text('4 triangle faces', NX, 978, { t: w(4, 'faces') + .1, size: 54, col: INK.purple, d: .55 });
  // L5: the centre, ringed in red, and the question
  P.ring(SX, SY, 11, 11, { t: w(5, 'centre') - .1, d: .2, col: INK.red, w: 9 });
  P.text('O', SX + 18, SY - 30, { t: w(5, 'centre') + .12, size: 58, col: INK.red, d: .2 });
  P.ring(SX, SY, 78, 70, { t: w(5, 'inside') - .05, d: .45, col: INK.red, w: 5 });
  P.text('P(O inside) = ?', NX, 1060, { t: w(5, 'pyramid') - .05, size: 70, col: INK.red, d: .75 });
  // L6: the warm-up circle
  P.text('WARM-UP: a circle', 190, 1272, { t: w(6, 'start') - .05, size: 66, col: INK.orange, d: .7 });
  P.line(190, 1300, 640, 1296, { t: w(6, 'flatter') + .45, col: INK.orange, w: 5, d: .3, pen: 'ink' });
  P.ring(CX, CY, CR, CR, { t: w(6, 'Three') - .45, d: .6, w: 6, a0: -2.6 });
  P.text('+', CX - 13, CY + 2, { t: w(6, 'Three') + .15, size: 50, col: INK.pencil, d: .15 });
  P.text('P(goes round centre) = ?', NX - 10, 1420, { t: w(6, 'chance') - .05, size: 50, col: INK.red, d: .9 });
  // L7: fix A and B, and A's line through the centre (B's line moves with B, below)
  P.ring(...at(AA), 30, 30, { t: w(7, 'first') - .05, d: .3, col: INK.blue, w: 4.5 });
  P.ring(...at(60), 30, 30, { t: w(7, 'two') - .05, d: .3, col: INK.blue, w: 4.5, until: w(9, 'average') - .2 });
  P.line(...at(AA), ...at(AA + 180), { t: w(7, 'draw'), d: .65, col: INK.red, w: 5, pen: 'ink' });
  // L9-L10: what it means, and the answer
  P.text('far arc = gap AB', NX + 30, 1500, { t: w(9, 'same') - .1, size: 56, col: INK.green, d: .8 });
  P.text('average gap = ¼ circle', NX - 10, 1580, { t: w(9, 'quarter') - .55, size: 54, col: INK.blue, d: .95 });
  const ans = P.text('circle: 1 in 4', NX + 10, 1720, { t: w(10, 'circle') - .05, size: 86, col: INK.red, d: .8 });
  P.ring(NX + 10 + ans.w / 2, 1722, ans.w / 2 + 44, 70, { t: w(10, 'four') - .05, d: .5, col: INK.red, w: 6 });
  // L11: the question for the ball, next to it
  const q = P.text('ball: ?', NX + 40, 1150, { t: w(11, 'comment') - .1, size: 88, col: INK.red, d: .55 });
  P.ring(NX + 40 + q.w / 2, 1152, q.w / 2 + 40, 66, { t: w(11, 'ball') - .3, d: .45, col: INK.red, w: 6 });

  // ---- things that move, drawn every frame (they boil like the rest)
  const rot = t => .24 * (t - land);
  const proj = (p, a) => { const x = p[0] * cos(a) + p[2] * sin(a), z = -p[0] * sin(a) + p[2] * cos(a), y = p[1] * cos(TILT) - z * sin(TILT), d = p[1] * sin(TILT) + z * cos(TILT); return [SX + SR * x, SY - SR * y, d]; };
  const tDot = [w(3, 'every'), w(3, 'spot'), w(3, 'equally'), w(3, 'likely')].map(x => x - .05);
  const tEdge = EDGES.map((_, i) => w(4, 'Join') + .05 + i * .16), tFace = FACES.map((_, i) => w(4, 'faces') - .35 + i * .14);
  // the warm-up dots: B moves in line 9, C slides about in lines 6 and 8
  const Bk = [[w(9, 'average') + .05, 60], [w(9, 'average') + .75, 128], [w(9, 'gap#2') + .25, 8], [w(9, 'quarter') - .1, 60]];
  const Ck = [[w(6, 'chance'), 290], [w(6, 'chance') + 1.0, 380], [w(6, 'centre') + .1, 300], [w(8, 'lands') - .25, 300], [w(8, 'lands') + .55, 380], [w(8, 'arc') + .5, 380], [w(8, 'between') + .35, 285], [w(8, 'two') + .1, 205], [w(8, 'ends') + .1, 300]];   // it slides in and out of the far arc across its ends, never over A or B
  const bAt = t => track(Bk, t), cAt = t => track(Ck, t);
  const showC = t => (t >= w(6, 'random') + .05 && t < w(7, 'Fix') + .4) || (t >= w(8, 'third') - .1 && t < w(9) + .3);
  const cFade = t => t < w(7) ? 1 - cl((t - w(7, 'Fix')) / .4) : t < w(9) ? 1 : 1 - cl((t - w(9)) / .3);
  const triOn = t => (t >= w(6, 'triangle') - .1 && t < w(7, 'Fix') + .4) || (t >= w(8, 'third') + .1 && t < w(9) + .3);
  const judged = t => t >= w(6, 'round') - .1;
  const live = (g, t) => {
    // the ball
    if (t >= tDot[0]) {
      const a = rot(t), Pp = DOT3.map(p => proj(p, a));
      FACES.forEach((f, i) => { const k = eo((t - tFace[i]) / .45); if (k <= 0) return; g.save(); g.globalAlpha = k; g.fillStyle = FC[i]; g.beginPath(); f.forEach((j, n) => g[n ? 'lineTo' : 'moveTo'](Pp[j][0], Pp[j][1])); g.closePath(); g.fill(); g.restore(); });
      EDGES.forEach(([i, j], n) => { const u = cl((t - tEdge[n]) / .3); if (u <= 0) return; const back_ = Pp[i][2] + Pp[j][2] < -.15; wob(g, [Pp[i].slice(0, 2), Pp[j].slice(0, 2)], t, { col: INK.pencil, w: back_ ? 3.5 : 5.5, u, seed: 40 + n, pencil: 1, dash: back_ ? [14, 12] : null, alpha: back_ ? .6 : 1 }); });
      Pp.forEach((p, i) => ddot(g, p[0], p[1], t, tDot[i], p[2] < -.1 ? 'rgba(28,71,201,.55)' : INK.blue, 20 + i, p[2] < -.1 ? 11 : 14));
    }
    // the circle
    if (t < w(6, 'Three') - .1) return;
    const B = bAt(t), C = cAt(t), A = at(AA), Bp = at(B), Cp = at(C), ok = inside(AA, B, C);
    // B's line through the centre, and the two arcs (they follow B)
    { const u = cl((t - w(7, 'centre') + .05) / .6); if (u > 0) wob(g, [Bp, at(B + 180)], t, { col: INK.red, w: 5, u, seed: 61 }); }
    { const u = cl((t - w(8, 'arc') + .1) / .55); if (u > 0) wob(g, arcPts(CX, CY, CR, B + 180, AA + 180, 36), t, { col: 'rgba(18,133,74,.55)', w: 20, u, seed: 62 }); }
    { const u = cl((t - w(9, 'gap') + .1) / .55); if (u > 0) wob(g, arcPts(CX, CY, CR, B, AA, 36), t, { col: 'rgba(28,71,201,.45)', w: 20, u, seed: 63 }); }
    // the triangle, green when it goes round the centre, red when it misses
    if (triOn(t) && showC(t)) {
      const k = cFade(t), col = !judged(t) ? INK.pencil : ok ? INK.green : INK.red, pts = [A, Bp, Cp];
      const t0 = t < w(7) ? w(6, 'triangle') - .1 : w(8, 'third') + .1;
      g.save(); g.globalAlpha = k; for (let i = 0; i < 3; i++) wob(g, [pts[i], pts[(i + 1) % 3]], t, { col, w: 5.5, u: cl((t - t0 - i * .14) / .25), seed: 70 + i }); g.restore();
      if (judged(t)) { const f = lastFlip(x => inside(AA, bAt(x), cAt(x)), t), u = cl((t - Math.max(f, w(6, 'round') - .1)) / .22), m = at(C, CR + 74); g.save(); g.globalAlpha = k; (ok ? tick : cross)(g, m[0], m[1], t, u, ok ? INK.green : INK.red, 1.1, 80 + (ok ? 0 : 3)); g.restore(); }
    }
    // the dots and their letters
    ddot(g, ...A, t, w(6, 'Three') - .05, INK.blue, 90); label(g, 'A', ...at(AA, CR + 52), 60, INK.blue, t, w(6, 'Three') + .1, 91);
    ddot(g, ...Bp, t, w(6, 'dots') + .1, INK.blue, 92); label(g, 'B', ...at(B, CR + 52), 60, INK.blue, t, w(6, 'dots') + .25, 93);
    if (showC(t)) { g.save(); g.globalAlpha = cFade(t); const t0 = t < w(7) ? w(6, 'random') + .05 : w(8, 'third') - .1; ddot(g, ...Cp, t, t0, INK.orange, 94); label(g, 'C', ...at(C, CR - 48), 60, INK.orange, t, t0 + .15, 95); g.restore(); }
    if (t >= w(7, 'other') - .1) { ddot(g, ...at(AA + 180), t, w(7, 'other') - .1, INK.red, 96, 11); label(g, 'A′', ...at(AA + 180, CR + 56), 56, INK.red, t, w(7, 'other'), 97); }
    if (t >= w(7, 'side') - .1) { ddot(g, ...at(B + 180), t, w(7, 'side') - .1, INK.red, 98, 11); label(g, 'B′', ...at(B + 180, CR + 56), 56, INK.red, t, w(7, 'side'), 99); }
  };

  // ---- the camera on the paper: [arrive at, x, y, scale, tilt, seconds to get there]
  const keys = [
    [land, 707, 1000, S_LAND, 0],
    [land + .9, 720, 720, .98, -.008, .85],                              // the problem and the space for the ball
    [w(3, 'surface'), 600, 930, 1.32, .006, 1.0],                        // in on the ball as it is drawn
    [w(3, 'likely') + .4, 790, 930, 1.04, 0, .6],                         // across to the notes
    [w(4, 'Join') + .1, 560, 930, 1.34, -.006, .55],                      // back in as the pyramid is joined up
    [w(4, 'pyramid') + .25, 790, 930, 1.04, 0, .55],
    [w(5, 'centre') - .15, 520, 950, 1.42, .006, .7],                     // the centre
    [w(5, 'pyramid') + .1, 780, 960, 1.0, 0, .6],
    [w(6, 'start') + .15, 700, 1450, 1.0, -.006, .75],                   // down to the warm-up
    [w(6, 'Three') - .2, 520, 1590, 1.3, 0, .55],
    [w(6, 'chance'), 760, 1520, 1.02, .006, .6],
    [w(7, 'first'), 520, 1600, 1.34, 0, .7],
    [w(8, 'third') - .3, 500, 1610, 1.4, -.006, .9],
    [w(9, 'same') - .2, 760, 1560, 1.0, 0, .7],
    [w(9, 'average') - .05, 540, 1600, 1.3, .006, .55],
    [w(9, 'quarter') - .7, 790, 1590, 1.04, 0, .55],
    [w(10, 'circle') - .1, 830, 1680, 1.2, -.006, .6],
    [w(11, 'Pause') + .5, 707, 1080, .8, 0, .9],                          // the whole page
    [w(12, 'two'), 707, 1180, .9, 0, .6],
  ];
  return { P, live, keys, land };
}

// ---- the opening card (3D part), and the screen-space bits on top of the paper
function card(g, t, s, land) {
  const w = (n, x) => s.wt(n, x), on = (n, x) => t >= w(n, x);
  const out = eio(cl((t - (land - .75)) / .5)); if (out >= 1) return;
  g.save(); g.translate(0, -760 * out);
  box(g, 50, 170, 980, 520, 'rgba(10,14,40,.9)', 34); g.strokeStyle = '#ffd23f'; g.lineWidth = 5; rr(g, 64, 184, 952, 492, 26); g.stroke();
  tx(g, 'PUTNAM 1992 · A6', 540, 250, 66, '#ffd23f', 'Anton', 880);
  const slide = (t0, d = .3) => { const k = eo(cl((t - t0) / d)); return [(1 - k) * -60, k]; };
  if (t < w(1, 'Can') - .05) {
    { const k = 1 + .08 * (1 - eo(cl(t / .5))); g.save(); g.translate(540, 335); g.scale(k, k); tx(g, 'AMERICA’S HARDEST MATHS EXAM', 0, 0, 58, '#cdd8ff', 'Anton', 860); g.restore(); }
    if (on(1, 'half')) { const [dx, k] = slide(w(1, 'half') - .05); g.save(); g.globalAlpha = k; tx(g, 'HALF SCORE', 540 + dx, 455, 116, '#fff', 'Anton', 860); g.restore(); }
    if (on(1, 'one')) { const k = back(cl((t - w(1, 'one') + .05) / .3)), sc = 1.5 - .5 * k; g.save(); g.globalAlpha = cl(k * 2); g.translate(540, 575); g.rotate(-.04); g.scale(sc, sc); tx(g, '1 POINT OR LESS', 0, 0, 104, '#ff5a4a', 'Anton', 860); g.restore(); }
    if (on(1, 'out')) { const [dx, k] = slide(w(1, 'out') - .05); g.save(); g.globalAlpha = k; tx(g, 'out of 120', 540 - dx, 645, 50, '#cdd8ff', 'InterX', 600); g.restore(); }
  } else if (t < w(2) - .05) {
    const k = back(cl((t - w(1, 'Can') + .05) / .35)), sc = Math.max(.01, k); g.save(); g.translate(540, 470); g.scale(sc, sc); tx(g, 'CAN YOU', 0, -75, 150, '#fff', 'Anton', 880); tx(g, 'SOLVE IT?', 0, 95, 150, '#ffd23f', 'Anton', 880); g.restore();
  } else {
    const [dx, k] = slide(w(2) - .05); g.save(); g.globalAlpha = k; tx(g, 'THE MORNING PAPER', 540 + dx, 340, 64, '#fff', 'Anton'); g.restore();
    for (let i = 0; i < 6; i++) { const ki = eo(cl((t - w(2) - i * .07) / .25)); if (ki <= 0) continue; const x = 105 + i * 148, lit = i === 5 && on(2, 'six'), pulse = lit ? 1 + .08 * Math.exp(-(t - w(2, 'six')) * 4) * sin((t - w(2, 'six')) * 18) : 1;
      g.save(); g.globalAlpha = ki; g.translate(x + 66, 470 + (1 - ki) * 30); g.scale(pulse, pulse); box(g, -66, -66, 132, 132, lit ? '#ffd23f' : '#2a3466', 20); tx(g, 'A' + (i + 1), 0, 2, 66, lit ? '#14183a' : '#dfe6ff', 'Anton', 110); g.restore(); }
    if (on(2, 'last')) { const k = back(cl((t - w(2, 'last') + .05) / .3)); g.save(); g.translate(540, 615); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, on(2, 'hardest') ? 'THE LAST. THE HARDEST.' : 'THE LAST.', 0, 0, 84, '#ff5a4a', 'Anton', 880); g.restore(); }
  }
  g.restore();
}

function screen(g, t, s) {
  const w = (n, x) => s.wt(n, x), on = (n, x) => t >= w(n, x);
  if (on(11, 'comment') && !on(12)) { const k = back(cl((t - w(11, 'comment') + .05) / .3)); g.save(); g.translate(540, 300); g.scale(Math.max(.01, k), Math.max(.01, k)); pill(g, 'comment your guess', 0, 0, 58, '#2f5bff', '#fff'); g.restore(); }
  const e = t - w(12) + .05;
  if (e >= 0) {   // a sticky note slides onto the paper: PART 2, and the follow button
    const k = back(cl(e / .45)), x = 540 + (1 - k) * 900, r = -.05 + (1 - k) * .3;
    g.save(); g.translate(x, 760); g.rotate(r); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-300 + 14, -250 + 18, 600, 500); g.fillStyle = '#ffe25a'; g.fillRect(-300, -250, 600, 500); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-300, -250, 600, 60);
    const wr = (str, y, size, col, t0, d) => { const u = cl((t - t0) / d); if (u <= 0) return; g.save(); g.font = `${size}px Hand`; const ww = g.measureText(str).width; g.beginPath(); g.rect(-ww / 2 - 8, y - size, (ww + 16) * u, size * 2); g.clip(); g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, 0, y); g.restore(); };
    wr('PART 2', -60, 170, '#1d1a24', w(12, 'two') - .1, .5); wr('the ball, solved', 110, 76, INK.red, w(12, 'solves') - .05, .55);
    g.restore();
    if (on(12, 'Follow')) { const p = 1 + .05 * sin(t * 7), kk = back(cl((t - w(12, 'Follow')) / .3)); g.save(); g.translate(540, 1190); g.scale(p * Math.max(.01, kk), p * Math.max(.01, kk)); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92); g.restore(); pill(g, 'so you don’t miss it', 540, 1335, 48, 'rgba(20,24,58,.85)', '#fff'); }
  }
}

const hud = (g, t, c, S_) => { if (process.env.NOHUD) return;
  const s = S_.show, A = S_.pa ||= paperA(s), land = A.land;
  if (t >= land - .25) {
    const k = cl((t - (land - .25)) / .25), v = view(A.keys, t);
    g.save(); g.globalAlpha = k; deskAndPaper(g, v, 'A6'); g.save(); into(g, v); A.P.draw(g, t); A.live(g, t); tool(g, A.P.tip(t), t); g.restore(); g.restore();
    screen(g, t, s);
  }
  if (t < land) card(g, t, s, land);
  pill(g, 'PART 1/2', 150, 118, 40, '#ffd23f', '#14183a');
};

const Q_ = 's6 h:curly/ginger t:hoodie/forest l:navy';   // the same student holds the paper in part 2
export default {
  OL05A: {
    mood: 'day', hook: false, noend: true, music: 'lofi*.5', apron: false, capY: 1560, look: { bgt: [.55, .6, .7], bgb: [.8, .72, .6], bloom: .25, vig: .32, key: [1.05, 1.0, .95] }, hud,
    cast: {
      q: [Q_, 0, SEAT_Z, 0, { base: 'sit', seat: .46, x: 'worry', arm: 'chin' }],
      a: ['s2 h:bob/black t:sweater/wine l:navy', -1.6, SEAT_Z, 10, { base: 'sit', seat: .46, x: 'think', arm: 'scratch' }],
      b: ['s4 h:buzz/black t:shirt/sky l:char', 1.6, SEAT_Z, -10, { base: 'sit', seat: .46, x: 'sweat', arm: 'headhold' }],
    },
    set(s) {
      gym(s, { seats: [[-1.6, SEAT_Z], [0, SEAT_Z], [1.6, SEAT_Z]], page: 'A6' });
      const w = (n, x) => s.wt(n, x), land = w(3) - .35;
      // over the hall, down the front row (two puzzled students), and in on the one whose paper we will read
      const fly = flight([
        [0, [0, 6.6, 8.6], [0, 2.4, -2.6], 50],
        [3.1, [-3.1, 3.3, 5.6], [-1.1, 1.25, .3], 44],
        [w(1, 'half') + .5, [-2.35, 1.75, 3.5], [-1.6, 1.62, 1.16], 42],
        [w(1, 'out') - .1, [.85, 1.75, 3.5], [1.6, 1.62, 1.16], 42],
        [w(1, 'Can') + .5, [0, 1.7, 3.2], [0, 1.64, 1.16], 38],
        [w(2) + .05, [0, 1.68, 2.95], [0, 1.62, 1.16], 36],
      ]);
      // over the student's shoulder, then straight down onto the paper
      const down = flight([
        [w(2) - .05, [.52, 1.7, .5], [0, .74, 1.56], 44],
        [w(2, 'last'), [.5, 1.48, 1.12], [0, .742, 1.6], 42],
        [land - .25, EYE_END, PAPER, FOV_END],   // there before the drawn paper fades in over it
      ]);
      s.cams.fly = t => fly(t); s.cams.down = t => down(t);
      s.cam('top', EYE_END, PAPER, FOV_END);
      return () => {};
    },
    shots: `
1 cam fly static | a:worry+scratch, b:sweat+headhold, q:worry+chin, q:spiral+think@Can | #whoosh ; #wrong:.4@hundred ; #ding@Can
2 cam down static | q:nerv+chin | #pop@six ; #gong:.4@hardest ; #swoop@morning
3 cam top static | - | #paper ; #scrib@ball ; #pop@every ; #pop@equally
4 cam top static | - | #scrib@Join ; #swish@faces
5 cam top static | - | #ding@centre ; #riser:.4@inside
6 cam top static | - | #scrib@start ; #pop@Three ; #scrib@triangle ; #swish@chance
7 cam top static | - | #tick@two ; #scrib@draw ; #scrib@centre
8 cam top static | - | #wrong:.4@lands ; #ding@arc ; #right@ends
9 cam top static | - | #ding@gap ; #swish@average ; #right@quarter
10 cam top static | - | #fanfare@four
11 cam top static | - | #ding@ball
12 cam top static | - | #whoosh ; #ding@Follow
`,
  },
};
