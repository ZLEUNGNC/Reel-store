// OL04A: IMO 1993 problem 3, part 1. A cafe table on the Bosphorus at sunset; then down onto a marble board that runs off every edge.
import { K } from '../../core/player.mjs';
const { G, B, C, S, T, bake, N, rng, rr, fit, cl, eio, back, sin, cos, abs, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const INK = '#1d1420', CAFE = 40;
const sq = (i0, i1, j0 = i0, j1 = i1) => { const L = []; for (let j = j1; j >= j0; j--) for (let i = i0; i <= i1; i++) L.push([i, j]); return L; };

// ---- the boards in turn: the counters they start with, and every jump [time, from, to, time the jumped one comes off]
const games = s => {
  const w = (n, x, edge) => s.wt(n, x, 1, edge), G_ = [];
  const three = sq(-1, 1);
  G_.push({ t: 0, cells: three, moves: [[w(4, 'beyond'), [0, 0], [2, 0], w(4, 'off')]] });
  G_.push({ t: w(5), cells: three, moves: [] });
  G_.push({ t: w(7), cells: sq(-1, 0, 0, 1), moves: [[w(7, 'jumps'), [-1, 1], [1, 1]], [w(7, 'jumps#2'), [-1, 0], [1, 0]], [w(8, 'jumps'), [1, 1], [1, -1]]] });
  if (process.env.VARY === 'mirror') { const G2 = G_[2], f = ([i, j]) => [-i, j]; G2.cells = G2.cells.map(f); G2.moves = G2.moves.map(([t, a, b, ...r]) => [t, f(a), f(b), ...r]); }   // the words say "top left", so this one keeps its sides
  const stuck = [[[-1, 0], [-1, 2]], [[0, -1], [2, -1]], [[0, 0], [2, 0]], [[1, 1], [-1, 1]], [[-1, 2], [-1, 0]], [[-1, -1], [-1, 1]], [[2, -1], [2, 1]]];
  const a = w(9, 'counters', 'e') + .15, b = w(9, 'more');
  G_.push({ t: w(9), cells: three, moves: stuck.map(([p, q], k) => [a + (b - a) * k / stuck.length, p, q]), dur: Math.min(.34, (b - a) / stuck.length * .9) });
  G_.push({ t: w(11), cells: three, moves: [] });
  return G_;
};

const counter = () => G(C(.37, .4, .15, '#0f2c52', 0, 0, 0, 20), T(.33, .035, '#e8b43a', 0, .15, 0, 24).rx(PI / 2), C(.19, .21, .06, '#1f5a96', 0, .15, 0, 18), S(.05, '#e8b43a', 0, .22, 0, 1));
const arrow = (dx, dz, len, c) => { const a = Math.atan2(-dz, dx), g = G(B(len - .24, .05, .13, c, (len - .24) / 2 + .1, 0, 0), C(0, .18, .3, c, 0, 0, 0, 3).rz(-PI / 2).at(len - .16, .025, 0)); g.rotation.y = a; return g; };
const cross = () => G(B(.8, .08, .14, '#e0303c!', 0, 0, 0).ry(PI / 4), B(.8, .08, .14, '#e0303c!', 0, 0, 0).ry(-PI / 4));

const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  if (t < s.wt(2) - .06) {   // a tiled cafe sign
    box(g, 55, 215, 970, 700, '#f5efe2', 30); g.strokeStyle = '#146a8c'; g.lineWidth = 16; rr(g, 74, 234, 932, 662, 22); g.stroke();
    for (let i = 0; i < 12; i++) for (const y of [262, 868]) { g.fillStyle = i % 2 ? '#c8323c' : '#146a8c'; g.save(); g.translate(118 + i * 77, y); g.rotate(PI / 4); g.fillRect(-13, -13, 26, 26); g.restore(); }
    tx(g, 'IMO 1993 · PROBLEM 3', 540, 345, 78, '#146a8c', 'Anton', 860);
    if (at(1, 'Can') < 0) { tx(g, 'MORE THAN', 540, 470, 100, INK, 'Anton', 860); tx(g, '7 IN 10', 540, 620, 200, '#c8323c', 'Anton', 860); tx(g, 'SCORED ZERO', 540, 785, 122, INK, 'Anton', 860); }
    else { tx(g, 'CAN YOU', 540, 520, 180, INK, 'Anton', 860); tx(g, 'SOLVE IT?', 540, 740, 180, '#c8323c', 'Anton', 860); }
  }
  const panel = (h = 190) => box(g, 40, 190, 1000, h, 'rgba(24,16,32,.94)', 30);
  if (on(3) && !on(12)) {
    if (!on(6)) {
      panel();
      if (on(5)) { tx(g, on(5, 'diagonal') ? 'no diagonal jumps  ✗' : 'and…', 540, 248, 56, '#ff8a8a'); if (on(5, 'land')) tx(g, 'land only on an EMPTY square', 540, 326, 52); }
      else if (on(4)) { tx(g, 'a move = a jump', 540, 248, 62, '#ffd23f'); tx(g, on(4, 'off') ? 'the one jumped over comes OFF' : on(4, 'empty') ? 'onto the empty square beyond' : 'over a neighbour', 540, 326, 52); }
      else { tx(g, 'a board that goes on forever', 540, 248, 56); if (on(3, 'middle')) tx(g, on(3, 'three') ? 'a 3 × 3 block of counters' : 'a square block of counters', 540, 326, 52, '#ffd23f'); }
    } else if (!on(7)) { panel(); tx(g, on(6, 'one#2') || on(6, 'question') ? 'WHICH block sizes can end with' : 'every move takes one counter off', 540, 248, 58, on(6, 'question') ? '#fff' : '#ffd23f'); if (on(6, 'question')) tx(g, 'just ONE counter left?', 540, 326, 66, '#ffd23f'); }
    else {   // the scoreboard of sizes tried
      panel();
      tx(g, 'can it end with ONE counter?', 540, 240, 46, '#cfc6ee');
      const five = on(11);
      const L = five ? [['1×1', '?'], ['2×2', '✓'], ['3×3', '✗'], ['4×4', '?'], ['5×5', '?']] : [['2×2', on(8, 'works') ? '✓' : '…'], ...(on(9) ? [['3×3', on(9, 'more') ? '✗' : '…']] : [])];
      const W = five ? 190 : 320, x0 = 540 - L.length * W / 2;
      L.forEach(([n, m], i) => { const col = m === '✓' ? '#2fbf6a' : m === '✗' ? '#e0454f' : '#4a4268'; box(g, x0 + i * W + 10, 280, W - 20, 82, col, 20); tx(g, n + '  ' + m, x0 + i * W + W / 2, 323, 52, '#fff', 'InterX', W - 36); });
      if (on(10, 'colours') && !on(11)) pill(g, 'the reason: COLOURS', 540, 440, 50, '#ffd23f', INK);
      if (on(11, 'comment')) pill(g, 'comment the sizes you think work', 540, 440, 44, '#ffd23f', INK);
    }
  }
  if (on(3, 'three') && !on(12)) {
    const gm = S_.gm, G1 = [...gm].reverse().find(q => t >= q.t), n = G1.cells.length - G1.moves.filter(m => t >= (m[3] || m[0] + .3)).length;
    pill(g, 'counters: ' + n, 540, 1130, 46, '#f5efe2', INK);
  }
  const e = at(12);
  if (e >= 0) {
    g.fillStyle = `rgba(12,6,20,${.76 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 480); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -430, -200, 860, 400, '#146a8c', 40); tx(g, 'PART 2', 0, 10, 250, '#ffd23f', 'Anton', 760); g.restore();
    tx(g, 'the full answer', 540, 770, 86);
    if (at(12, 'Follow') >= 0) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 960); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92); g.restore(); tx(g, 'so you don’t miss it', 540, 1100, 52); }
  }
  pill(g, 'PART 1/2', 160, 135, 40, '#ffd23f', INK);
};

export default {
  OL04A: {
    mood: 'warm', hook: false, noend: true, music: 'lofi*.6', look: { bgt: [.32, .24, .46], bgb: [1, .62, .42], bloom: .3, vig: .35, key: [1.3, 1.12, .9], sky: [.5, .46, .6] }, apron: false,
    hud(g, t, c, S_) { S_.gm = this.gm || (this.gm = games(S_.show)); hud(g, t, c, S_); },
    cast: {},
    set(s) {
      // ---- the big marble board
      const L = [[18, .2, 28, '#bda987', 0, -.21, 1]];
      for (let i = -9; i <= 9; i++) for (let j = -13; j <= 15; j++) if ((i + j) & 1) L.push([.98, .006, .98, '#a8926d', i, -.008, j]);
      for (let i = -9; i <= 9; i++) L.push([.035, .01, 28, '#66492c', i + .5, -.004, 1]);
      for (let j = -13; j <= 15; j++) L.push([18, .01, .035, '#66492c', 0, -.004, j + .5]);
      s.add(bake(L, { cast: false }));
      // a tulip glass of tea and a simit, resting on the board's near corners
      const glass = () => G(C(.62, .62, .05, '#c8323c', 0, 0, 0, 24), C(.45, .45, .06, '#f5efe2', 0, .01, 0, 24), C(.3, .2, .34, '#9a3418', 0, .06, 0, 16), C(.19, .3, .22, '#b8461e', 0, .4, 0, 16), C(.31, .19, .26, '#d9e8ee', 0, .62, 0, 16), T(.31, .02, '#e8b43a', 0, .88, 0, 20).rx(PI / 2), C(.02, .02, .75, '#c9ccd4', 0, .35, 0, 6).rz(-.4));
      s.add(glass().at(-2.0, 0, 5.0), T(.55, .17, '#b5702a', 1.95, .17, 5.4, 22).rx(PI / 2), ...N(22, i => S(.035, '#f4e2b0', 1.95 + .55 * cos(i * .286) + .07 * sin(i * 7), .34, 5.4 + .55 * sin(i * .286), 0)));
      const coins = N(16, () => { const m = counter(); s.add(m); return m; });
      // markers for the rules
      const ring = (c, i, j) => T(.47, .05, c, i, .26, -j, 28).rx(PI / 2);
      const pick = ring('#2fbf6a!', 0, 0), over = ring('#e0303c!', 1, 0), goal = B(.92, .02, .92, '#8fe0ac!', 2, .002, 0);
      const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z]) => arrow(x, z, 1.05, '#ff9a1f!').at(0, .5, 0));
      const diag = G(arrow(1, -1, 2.5, '#e0303c!').at(0, .5, 0), cross().at(2, .55, -2)), full = G(arrow(1, 0, 1.9, '#e0303c!').at(-1, .5, 1), cross().at(1, .6, 1));
      s.add(pick, over, goal, ...dirs, diag, full);
      // the colours show through for a moment
      const tint = G(); for (let i = -4; i <= 4; i++) for (let j = -7; j <= 7; j++) tint.add(B(.94, .004, .94, ['#e06a70', '#fffaf0', '#6a94e0'][((i + j) % 3 + 3) % 3], i, .002, -j)); s.add(tint);

      // ---- the cafe by the water, for the opening
      const X = CAFE, r = rng('OL04A');
      s.add(B(14, .1, 9, '#8a5a3a', X, -.1, 1.5), ...N(14, i => B(.03, .006, 9, '#6a4028', X - 7 + i, 0, 1.5)), B(60, .1, 40, '#2a5a86', X, -.5, -23), ...N(40, i => B(.6 + r(), .012, .07, '#ffb070!', X - 9 + r() * 18, -.39, -4 - r() * 14)));
      s.add(...N(21, i => C(.04, .04, .95, '#1f2a36', X - 5 + i * .5, 0, -2.9, 8)), B(10.2, .08, .1, '#1f2a36', X, .95, -2.9));
      // the far shore: domes and minarets against the sky
      const CITY = '#3a2a52', dome = (x, rr_, y) => G(C(rr_ * 1.05, rr_ * 1.05, y, CITY, 0, 0, 0, 18), S(rr_, CITY, 0, y, 0, 2), C(.03, .08, .5, '#e8b43a', 0, y + rr_ - .05, 0, 6)).at(X + x, -.4, -19);
      const mina = (x, h) => G(C(.13, .18, h, CITY, 0, 0, 0, 10), C(.26, .2, .16, CITY, 0, h * .72, 0, 10), C(0, .16, .8, CITY, 0, h, 0, 10)).at(X + x, -.4, -19);
      s.add(B(24, 1.1, 1, CITY, X, -.4, -19.4), dome(-1.2, 1.7, 1.4), dome(-3.3, .8, 1.0), dome(.9, .8, 1.0), mina(-4.4, 5), mina(2.1, 5.6), mina(-2.7, 3.8), dome(4.3, 1.0, 1.0), mina(5.7, 4.2), ...N(26, i => B(.5 + r() * .5, .5 + r(), .5, CITY, X - 10 + i * .8, .5, -19)), ...N(30, () => B(.07, .1, .02, '#ffd27a!', X - 8 + r() * 16, .1 + r() * .8, -18.4)), S(1.1, '#ffd890!', X + 4.2, 4.4, -24, 2));
      // table, board, counters, tea and two chairs
      s.add(C(1.25, 1.25, .08, '#efe6d2', X, 1.0, 0, 36), T(1.25, .04, '#e8b43a', X, 1.04, 0, 40).rx(PI / 2), C(.09, .09, 1.0, '#2a2028', X, 0, 0, 10), C(.6, .7, .08, '#2a2028', X, 0, 0, 24));
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) s.add(B(.24, .012, .24, (i + j) & 1 ? '#7a5236' : '#f2e2bc', X + i * .24, 1.08, j * .24));
      for (const [i, j] of sq(-1, 1)) s.add(counter().sc(.24).at(X + i * .24, 1.095, -j * .24));
      s.add(glass().sc(.36).at(X - .95, 1.08, .35), glass().sc(.36).at(X + .93, 1.08, -.3));
      for (const q of [-1, 1]) s.add(G(B(.75, .09, .75, '#146a8c', 0, .6, 0), B(.75, .8, .09, '#146a8c', 0, .68, -.33), ...[-1, 1].flatMap(a => [-1, 1].map(b => C(.035, .035, .6, '#2a2028', a * .3, 0, b * .3, 8)))).at(X + q * 1.85, 0, -.2).ry(q < 0 ? 1.2 : -1.2));
      // a string of lanterns
      s.add(...N(11, i => S(.09, ['#ffcf6a!', '#ff8a5a!', '#7ae0d0!'][i % 3], X - 3 + i * .6, 3.9 - .35 * sin(PI * i / 10), -1.8, 1)), B(6.4, .02, .02, '#2a2028', X, 3.99, -1.8));

      const E = 62 * PI / 180, D = 21.5, lz = 1.5;
      s.cam('open', [X + .8, 3.6, 11.6], [X, 2.2, -3], 36);
      s.cam('cafe', [X - .3, 3.7, 7.8], [X, 1.8, -3], 38);
      s.cam('top', [0, D * sin(E), lz + D * cos(E)], [0, 0, lz], 30);

      const gm = games(s), at_ = (i, j) => [i, -j];
      return (t) => {
        const on = (n, w) => t >= s.wt(n, w), game = [...gm].reverse().find(q => t >= q.t), dur = game.dur || .45;
        const pos = game.cells.map(c => ({ c: [...c], y: 0, k: 1, x: at_(...c) }));
        for (const [mt, a, b, rm] of game.moves) {
          if (t < mt) continue;
          const m = pos.find(p => p.k > 0 && p.c[0] === a[0] && p.c[1] === a[1]), o = pos.find(p => p.k > 0 && p.c[0] === (a[0] + b[0]) / 2 && p.c[1] === (a[1] + b[1]) / 2);
          const u = cl((t - mt) / dur), A = at_(...a), Bp = at_(...b);
          m.c = [...b]; m.x = [A[0] + (Bp[0] - A[0]) * eio(u), A[1] + (Bp[1] - A[1]) * eio(u)]; m.y = 1.1 * sin(PI * u);
          const v = cl((t - (rm || mt + dur * .75)) / .22); o.y = v * 1.2; o.k = 1 - v; if (v > 0) o.c = [99, 99];
        }
        coins.forEach((m, i) => { const p = pos[i]; m.visible = !!p && p.k > .02; if (!m.visible) return; m.position.set(p.x[0], p.y, p.x[1]); m.scale.setScalar(p.k); });
        const l4 = on(4) && !on(5);
        pick.visible = l4 && on(4, 'counter') && t < s.wt(4, 'beyond'); over.visible = l4 && on(4, 'one') && t < s.wt(4, 'off'); goal.visible = l4 && on(4, 'empty');
        const dw = ['up', 'down', 'left', 'right'], order = [2, 3, 1, 0];
        order.forEach((d, k) => dirs[d].visible = l4 && on(4, dw[k]) && t < s.wt(4, 'onto'));
        diag.visible = on(5, 'diagonal') && t < s.wt(5, 'land'); full.visible = on(5, 'land') && !on(6);
        tint.visible = on(10, 'colours') && !on(11);
      };
    },
    shots: `
1 cam open | - | #whoosh ; #wrong:.4@zero
.@Can cam open static | - | #ding
2 cam cafe | - | #clack@game
3 cam top static | - | #whoosh ; #pop@block ; #ding@three#1
4 cam top static | - | #pop@counter ; #tick@up ; #tick@down ; #tick@left ; #tick@right ; #boing@beyond ; #pop@off
5 cam top static | - | #wrong:.4@diagonal ; #wrong:.4@land
6 cam top static | - | #ding@question
7 cam top static | - | #boing@jumps ; #boing@jumps#2
8 cam top static | - | #boing@jumps ; #right@works
9 cam top static | - | #clack@Nine ; #clack@However ; #clack@get ; #wrong:.5@more
10 cam top static | - | #ding@colours
11 cam top static | - | #tick ; #ding@comment
12 cam cafe pull | - | #whoosh ; #ding@Follow
`,
  },
};
