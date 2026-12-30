// OL01A: IMO 1988 problem 6, part 1. A tall library by lamplight: the working goes up on a hanging blackboard, the pairs become rungs on a ladder, a frog sits on top.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, texq, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), LX = 9;   // a level camera: 240 px on screen = 1 unit at z = 0
const wx = (px, X = 0) => X + (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };

// ---- the blackboard: everything said about numbers is written here and stays
const ROWS = [   // pair, sum on top, bottom, answer, [line, word] for each
  ['1, 1', '2 ÷ 2', '1', '1²', [6, 'One'], [6, 'two#2'], [6, 'one#8'], [6, 'square']],
  ['2, 8', '68 ÷ 17', '4', '2²', [7, 'Two'], [7, 'seventeen'], [7, 'four#3'], [7, 'Square']],
  ['3, 27', '738 ÷ 82', '9', '3²', [8, 'Three'], [8, 'nine'], [8, 'nine'], [8, 'nine']],
  ['8, 30', '964 ÷ 241', '4', '2²', [8, 'Eight'], [8, 'four'], [8, 'four'], [8, 'four']],
  ['30, 112', '13444 ÷ 3361', '4', '2²', [8, 'Thirty#2'], [8, 'four#2'], [8, 'four#2'], [8, 'four#2']],
];
const board = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000);
  g.fillStyle = '#123428'; g.fillRect(0, 0, 1000, 910); g.strokeStyle = '#d9a84e'; g.lineWidth = 14; g.strokeRect(7, 7, 986, 896);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  if (t < s.wt(3)) {   // 268 teenagers, 11 full marks
    const gold = [7, 33, 58, 81, 104, 126, 149, 177, 203, 229, 256];
    tx(g, '268', 500, 100, 150, '#fff', 'Anton'); tx(g, 'of the best teenagers in the world', 500, 205, 48, '#cfe8da');
    const n = Math.round(268 * cl(at(2) / 1.6)), lit = on(2, 'eleven');
    for (let i = 0; i < n; i++) { const x = 82 + (i % 20) * 44, y = 275 + Math.floor(i / 20) * 34, q = lit ? gold.indexOf(i) : -1; g.fillStyle = q >= 0 && at(2, 'eleven') > q * .05 ? '#ffd23f' : lit ? '#3d5e50' : '#e8f4ee'; g.beginPath(); g.arc(x, y, q >= 0 ? 17 : 11, 0, TAU); g.fill(); }
    if (lit) { box(g, 90, 752, 820, 118, '#ffd23f'); tx(g, 'ONLY 11 GOT FULL MARKS', 500, 814, 68, '#14201a', 'Anton', 780); }
    return;
  }
  // the fraction, at the top for good
  if (on(3, 'numbers')) tx(g, 'a, b = two whole numbers', 500, 52, 42, '#a9d4c0');
  if (on(3, 'squared')) tx(g, on(3, 'squared#2') ? 'a² + b²' : 'a²', 500, 126, 92, '#fff');
  if (on(3, 'divide')) { g.fillStyle = '#fff'; g.fillRect(300, 180, 400, 9); }
  if (on(3, 'times')) tx(g, on(3, 'one') ? 'a × b + 1' : 'a × b', 500, 248, 92, '#fff');
  if (on(4, 'Most')) { tx(g, 'usually:', 60, 342, 42, '#ff9d8a', 'InterX', 200, 'left'); tx(g, '1, 2  →  5 ÷ 3', 500, 342, 48, '#ffd0c6'); if (on(4, 'fraction')) tx(g, 'a fraction', 940, 342, 42, '#ff9d8a', 'InterX', 240, 'right'); }
  if (on(5, 'sometimes')) {
    const ask = on(11, 'How'), p = ask ? 1 + .035 * sin(t * 6) : 1;
    g.save(); g.translate(500, 420); g.scale(p, p); if (ask) box(g, -478, -40, 956, 80, '#ffd23f');
    tx(g, on(5, 'square') ? (ask ? 'PROVE: whole number ⇒ ALWAYS a square' : 'whole number?  then it’s a SQUARE') : 'sometimes: a whole number', 0, 2, 50, ask ? '#14201a' : '#ffd23f', 'InterX', 930); g.restore();
  }
  if (on(6, 'One')) { g.fillStyle = '#5a8a75'; g.fillRect(40, 472, 920, 4); tx(g, 'a, b', 150, 506, 34, '#a9d4c0'); tx(g, 'top ÷ bottom', 500, 506, 34, '#a9d4c0'); tx(g, 'answer', 840, 506, 34, '#a9d4c0'); }
  const fours = on(9, 'fours');
  ROWS.forEach((r, i) => {
    const [pr, sum, ans, sq, p, q, a, z] = r, y = 562 + i * 74; if (!on(...p)) return;
    const isFour = ans === '4', cur = i === 0 ? on(6, 'One') && !on(7, 'Two') : i === 1 ? on(7, 'Two') && !on(8, 'Three') : i === 2 ? on(8, 'Three') && !on(8, 'Eight') : i === 3 ? on(8, 'Eight') && !on(8, 'Thirty#2') : on(8, 'Thirty#2') && !on(9);
    if (cur) box(g, 30, y - 35, 940, 70, '#2c6a50', 14); if (fours && isFour && !on(11)) box(g, 30, y - 35, 940, 70, '#5a4a12', 14);
    tx(g, pr, 150, y, 52, '#fff');
    if (i === 0 && on(6, 'two') && !on(...q)) tx(g, '2', 500, y, 52, '#fff');
    if (on(...q)) tx(g, sum, 500, y, 52, '#e8f4ee', 'InterX', 420);
    if (on(...a)) tx(g, '= ' + ans + (on(...z) ? ' = ' + sq : ''), 750, y, 52, '#ffd23f', 'InterX', 260, 'left');
  });
};

// ---- the plaques on the ladder
const PAIRS = [['2', '8'], ['8', '30'], ['30', '112']], PY = [960, 700, 440];
const plaque = (s, i) => (g, W, H, t) => {
  g.scale(W / 500, W / 500); const at = (n, w) => t - s.wt(n, w);
  g.fillStyle = '#f7ecd2'; g.fillRect(0, 0, 500, 150); g.strokeStyle = '#6b4320'; g.lineWidth = 14; g.strokeRect(7, 7, 486, 136);
  const sh = at(9, 'shares') >= 0, [a, b] = PAIRS[i];
  const col = v => sh && v === '8' ? '#d9501e' : sh && v === '30' ? '#1668d6' : '#1d1408';
  g.font = '74px InterX'; const parts = [['(', '#1d1408'], [a, col(a)], [', ', '#1d1408'], [b, col(b)], [')', '#1d1408']];
  const w = parts.reduce((q, p) => q + g.measureText(p[0]).width, 0); let x = 200 - w / 2; g.textAlign = 'left'; g.textBaseline = 'middle';
  for (const [str, c] of parts) { g.fillStyle = c; g.fillText(str, x, 79); x += g.measureText(str).width; }
  tx(g, '→ 4', 420, 79, 62, '#0c7a3c', 'InterX', 130);
};

const frogMesh = () => {
  const gr = '#4fbf3c', dk = '#2f8a2a';
  return G(S(.2, gr, 0, .17, 0, 2).sc(1.1, .85, 1), S(.13, '#c9ee8a', 0, .11, .12, 1).sc(1.1, .9, .7),
    ...[-1, 1].map(q => G(S(.085, gr, 0, 0, 0, 1), S(.058, '#ffffff', 0, .008, .045, 1), S(.03, '#101010', 0, .008, .095, 1)).at(q * .1, .34, .07)),
    R(.2, .018, .03, '#1f5a1a', 0, .17, .2, .006),
    ...[-1, 1].map(q => G(S(.12, dk, 0, 0, 0, 1).sc(.8, .65, 1.3), R(.17, .04, .1, dk, q * .05, -.09, .12, .02)).at(q * .23, .1, -.04)),
    ...[-1, 1].map(q => R(.1, .04, .09, dk, q * .1, -.01, .19, .015)));
};

// ---- the opening and the PART 2 card
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w);
  if (t < s.wt(2) - .06) {
    box(g, 50, 220, 980, 700, 'rgba(14,9,4,.88)', 36); g.strokeStyle = '#d9a84e'; g.lineWidth = 6; rr(g, 66, 236, 948, 668, 26); g.stroke();
    tx(g, 'IMO 1988 · PROBLEM 6', 540, 312, 68, '#ffd23f', 'Anton', 880);
    if (at(1, 'Can') < 0) {
      tx(g, '4 TOP PROFESSORS', 540, 455, 116, '#fff', 'Anton', 880); tx(g, '6 HOURS', 540, 605, 116, '#fff', 'Anton', 880);
      if (at(1, 'none') >= 0) tx(g, '0 SOLVED IT', 540, 775, 150, '#ff5a4a', 'Anton', 880);
    } else {
      tx(g, 'CAN YOU', 540, 500, 190, '#fff', 'Anton', 880); tx(g, 'SOLVE IT?', 540, 715, 190, '#ffd23f', 'Anton', 880);
    }
  }
  const e = at(12);
  if (e >= 0) {
    g.fillStyle = `rgba(10,6,3,${.78 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 470); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'the full solution', 540, 700, 82, '#fff');
    if (at(12, 'Follow') >= 0) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 905); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1055, 52, '#fff'); }
  }
  pill(g, 'PART 1/2', 150, 135, 40, '#ffd23f', '#1d1408');
};

export default {
  OL01A: {
    mood: 'warm', hook: false, noend: true, music: 'tense*.55', look: { bgt: [.08, .05, .04], bgb: [.2, .12, .08], bloom: .35, vig: .45 }, apron: false,
    cast: {}, hud,
    set(s) {
      // the library: floor, two long walls of books, lamps
      s.add(B(30, .1, 14, '#5a3820', 3, -.1, 3), ...N(30, i => B(.03, .006, 14, '#452a17', -11 + i, 0, 3)), B(30, 10, .2, '#2a1a10', 3, 0, -2.2));
      const r = rng('OL01A'), COL = ['#6e2a24', '#27463a', '#2c3660', '#7a5a22', '#4a2a48', '#80421f', '#3a4a52'], L = [];
      for (let k = 0; k < 11; k++) { const y = .1 + k * .72; for (let x = -5; x < 14.5;) { const w = .09 + r() * .1, h = .42 + r() * .2; L.push([w * .9, h, .3, COL[Math.floor(r() * COL.length)], x + w / 2, y + .07, -1.9]); x += w; if (r() < .03) x += .22; } L.push([19.6, .07, .44, '#8a5a30', 4.75, y, -1.88]); }
      for (const x of [-4.9, -2.45, 2.45, 6.4, 11.6, 14.4]) L.push([.16, 8.2, .5, '#9a6a38', x, 0, -1.82]);
      s.add(bake(L));
      for (const x of [-2.45, 2.45, 6.4, 11.6]) s.add(G(rod([x, 1.55, -1.6], [x, 1.55, -1.3], .025, '#d9a84e'), C(.1, .17, .2, '#ffdf9a!', x, 1.5, -1.25, 12), C(.02, .02, .1, '#d9a84e', x, 1.7, -1.25)));

      // the boards are only redrawn when a word lands or something on them is moving
      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const step = (t, a, d) => t >= a && t < a + d ? Math.floor((t - a) * 15) + 1 : t >= a + d ? 'x' : '';
      const bkey = t => [words(t), step(t, s.wt(2), 1.7), step(t, s.wt(2, 'eleven'), .7), t >= s.wt(11, 'How') ? Math.floor(t * 10) : ''].join();

      // the blackboard, hung on two chains
      s.add(texq(1000 / 240, 910 / 240, board(s), 0, wy(645), 0, 0, { key: bkey, glow: 1, res: 240 }), B(4.3, 3.91, .08, '#6b4320', 0, wy(645) - 1.955, -.06), ...[-1.7, 1.7].map(x => rod([x, wy(190), -.04], [x, 9, -.04], .02, '#b8934a')));
      // a reading desk under it
      s.add(G(R(2.6, .1, .8, '#6b4320', 0, .9, 0, .02), ...[-1.15, 1.15].map(x => B(.14, .9, .6, '#4e2f16', x, 0, 0)), B(.5, .08, .36, '#2c3660', -.7, 1.0, 0), B(.46, .07, .34, '#6e2a24', -.68, 1.08, 0), C(.03, .04, .3, '#d9a84e', .8, 1.0, 0), C(.1, .2, .16, '#2f8a5a', .8, 1.28, 0, 12), S(.06, '#fff2b0!', .8, 1.27, 0)).at(0, 0, .15));

      // the ladder, rolling on its rail
      const ry = py => wy(py);
      s.add(...[-1.2, 1.2].map(x => G(rod([LX + x * 1.08, .12, -.02], [LX + x * .94, 6.7, -.3], .07, '#b07a3e'), S(.13, '#3a2a1a', LX + x * 1.08, .12, -.02))), B(9, .09, .09, '#d9a84e', LX, 6.68, -.34),
        ...[180, 440, 700, 960, 1220, 1480].map(py => rod([LX - 1.22, ry(py) - .34, -.12], [LX + 1.22, ry(py) - .34, -.12], .055, '#c98e4c')));
      const plates = PY.map((py, i) => { const p = G(texq(500 / 240, 150 / 240, plaque(s, i), 0, 0, .04, 0, { key: t => words(t), glow: 1, res: 240 }), B(2.14, .68, .06, '#6b4320', 0, -.34, -.01)).at(LX, ry(py), 0); s.add(p); return p; });
      const frog = s.prop('frog', frogMesh()); s.add(frog);
      // four number theorists at the foot of the ladder
      const who = [['s1 h:ring/grey t:sweater/tan l:brown g', -1.75, 1.0, 18], ['s3 h:bob/grey t:shirt/olive l:char g', -.68, 1.35, 6], ['s2 h:wild/white t:vest/tan/white l:navy g', .62, 1.3, -8], ['s5 h:crop/black t:sweater/purple l:slate g', 1.72, .95, -20]];
      const profs = who.map(([spec, x, z, yaw]) => s.extra(spec, LX + x, z, yaw, { sc: 1.05 }));

      s.cam('open', [LX + .5, 2.3, 14.4], [LX, 3.6, 0], 36);
      s.cam('bd', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('lad', [LX, Y0, DIST], [LX, Y0, 0], 30);
      s.cam('lad2', [LX + 2.4, 4.0, 15], [LX, 3.15, 0], 31);
      s.cam('end', [LX - 2.4, 2.6, 11.5], [LX, 3.3, 0], 36);

      return (t) => {
        const tw = [s.wt(9, 'Two'), s.wt(9, 'Eight#2'), s.wt(9, 'Thirty#2')];
        plates.forEach((p, i) => { const u = t - tw[i]; p.visible = u >= 0; p.scale.setScalar(u >= 0 ? Math.max(.01, back(u / .22)) : .01); });
        profs.forEach((b, i) => { b.visible = t < s.wt(2); b.h.rotation.y += .25 * sin(t * 1.3 + i * 2); });
        // the frog waits on the top rung, and on "secret" hops down one
        const top = [LX + .66, ry(PY[2]) + .34], mid = [LX + .66, ry(PY[1]) + .34], u = cl((t - s.wt(10, 'secret')) / .6);
        frog.visible = t >= s.wt(9, 'ladder');
        frog.position.set(top[0] + .5 * sin(PI * u), top[1] + (mid[1] - top[1]) * u + .6 * sin(PI * u), .12);
        frog.scale.set(1.25, 1.25 * (1 + .03 * sin(t * 3)), 1.25); frog.rotation.y = -.25;
      };
    },
    shots: `
1 cam open | - | #whoosh ; #wrong:.5@none
.@Can cam open static | - | #ding
2 cam bd static | - | #count@Two ; #spark@eleven
3 cam bd static | - | #chalk@squared ; #chalk@divide
4 cam bd static | - | #wrong:.4@fraction
5 cam bd static | - | #ding@square
6 cam bd static | - | #chalk@One ; #right@square
7 cam bd static | - | #chalk@Two ; #right@Square
8 cam bd static | - | #right@nine ; #right@four ; #right@four#2
9 cam bd static | - | #ding@fours
.@Two cam lad static | - | #clack@Two ; #clack@Eight#2 ; #clack@Thirty#2 ; #pop@ladder
10 cam lad2 | - | #boing@secret
11 cam bd static | - | #tick ; #ding@always
12 cam end pull | - | #whoosh ; #ding@Follow
`,
  },
};
