// OL04B: IMO 1993 problem 3, part 2. Inside the cafe at night: a whole wall of tiles is the board, painted in diagonal stripes; brass counters jump across it.
import { K } from '../../core/player.mjs';
const { G, B, C, S, T, rod, bake, N, rr, fit, cl, eio, back, sin, cos, abs, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), U = .55, CY = Y0 + (960 - 720) / 240, QX = 14;   // tile i, j sits at (i U, CY + j U)
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const INK = '#1d1420', TILE = ['#b8323c', '#eee8da', '#2a52a8'], NAME = ['RED', 'WHITE', 'BLUE'];
const col = (i, j) => ((i + j) % 3 + 3) % 3;
const sq = (i0, i1, j0 = i0, j1 = i1) => { const L = []; for (let j = j1; j >= j0; j--) for (let i = i0; i <= i1; i++) L.push([i, j]); return L; };

// a line of three goes, with a helper beside one end and an empty square on the other side: three jumps, and the helper is back
const three = (end, far, h, e) => [[h, e], [far, end], [e, h]];
const triples = (list, o) => list.flatMap(([L, end, h, e]) => { const m = v => [v[0] + o, v[1] + o]; const far = L[0][0] === end[0] && L[0][1] === end[1] ? L[2] : L[0]; return three(m(end), m(far), m(h), m(e)); });
const FOUR = [[[[0, 0], [0, 1], [0, 2]], [0, 0], [1, 0], [-1, 0]], [[[1, 0], [1, 1], [1, 2]], [1, 0], [2, 0], [0, 0]], [[[3, 1], [3, 2], [3, 3]], [3, 1], [2, 1], [4, 1]], [[[0, 3], [1, 3], [2, 3]], [2, 3], [2, 2], [2, 4]], [[[2, 0], [2, 1], [2, 2]], [2, 0], [3, 0], [1, 0]]];
const FIVE = [[[[0, 0], [0, 1], [0, 2]], [0, 0], [1, 0], [-1, 0]], [[[1, 0], [1, 1], [1, 2]], [1, 0], [2, 0], [0, 0]], [[[4, 1], [4, 2], [4, 3]], [4, 1], [3, 1], [5, 1]], [[[3, 1], [3, 2], [3, 3]], [3, 1], [2, 1], [4, 1]], [[[2, 0], [3, 0], [4, 0]], [2, 0], [2, 1], [2, -1]], [[[2, 4], [3, 4], [4, 4]], [2, 4], [2, 3], [2, 5]], [[[2, 1], [2, 2], [2, 3]], [2, 3], [1, 3], [3, 3]]];

// ---- the boards in turn: the counters they start with, and every jump [time, from, to]
const games = s => {
  const w = (n, x, edge) => s.wt(n, x, 1, edge), G_ = [{ t: -1, cells: [], moves: [] }];
  const spread = (from, a, b) => ({ moves: from.map(([p, q], k) => [a + (b - a) * k / from.length, p, q]), dur: Math.min(.36, (b - a) / from.length * .92) });
  G_.push({ t: w(5, 'Two'), cells: [[-1, 0], [0, 0]], moves: [[w(5, 'ends'), [-1, 0], [1, 0]]], dur: .5 });
  G_.push({ t: w(8, 'block'), cells: sq(-1, 1), moves: [[w(9, 'flip'), [0, 0], [2, 0]], [w(9, 'matching'), [0, 1], [2, 1]]], dur: .45 });
  G_.push({ t: w(10), cells: [[0, 0]], moves: [] });
  G_.push({ t: w(11, 'two'), cells: sq(-1, 0, 0, 1), moves: [] });
  const line = [[[1, -1], [-1, -1]], [[0, 1], [0, -1]], [[-1, -1], [1, -1]]];
  G_.push({ t: w(12), cells: [[0, -1], [0, 0], [0, 1], [1, -1]], ...spread(line, w(12, 'clears'), w(12, 'it', 'e') + .2) });
  G_.push({ t: w(12, 'Use') - .05, cells: sq(-2, 1), ...spread(triples(FOUR, -2), w(12, 'Use') + .3, w(12, 'Four') - .1) });
  G_.push({ t: w(12, 'Five'), cells: sq(-2, 2), ...spread(triples(FIVE, -2), w(12, 'Five') + .4, w(13) + 2.2) });
  return G_;
};
const state = (game, t) => {   // where every counter is at time t
  const pos = game.cells.map(c => ({ c: [...c], x: [...c], z: 0, k: 1 })), dur = game.dur || .45;
  for (const [mt, a, b] of game.moves) {
    if (t < mt) continue;
    const at = v => pos.find(p => p.k > 0 && p.c[0] === v[0] && p.c[1] === v[1]), m = at(a), o = at([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
    const u = cl((t - mt) / dur); m.c = [...b]; m.x = [a[0] + (b[0] - a[0]) * eio(u), a[1] + (b[1] - a[1]) * eio(u)]; m.z = .9 * sin(PI * u);
    const v = cl((t - mt - dur * .7) / (dur * .5)); o.k = 1 - v; o.z = v * .7; if (v > 0) o.c = [99, 99];
  }
  return pos;
};
const count = list => { const n = [0, 0, 0]; for (const [i, j] of list) n[col(i, j)]++; return n; };
const live = (game, t) => { const L = game.cells.map(c => [...c]); for (const [mt, a, b] of game.moves) { if (t < mt + (game.dur || .45) * .7) continue; const find = v => L.findIndex(c => c[0] === v[0] && c[1] === v[1]); L.splice(find([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), 1); L[find(a)] = [...b]; } return L; };

const counter = () => G(C(.215, .215, .07, '#3a2208', 0, 0, 0, 22).rx(PI / 2), C(.175, .175, .1, '#f4b62a', 0, 0, 0, 22).rx(PI / 2), C(.085, .085, .13, '#ffdf85', 0, 0, 0, 16).rx(PI / 2));

const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const chips = (g, L, y) => { const W = 1000 / L.length; L.forEach(([n, m], i) => { box(g, 40 + i * W + 5, y, W - 10, 92, m === '✓' ? '#1f9a55' : m === '✗' ? '#c8323c' : '#4a4268', 16); tx(g, n, 40 + i * W + W / 2, y + 28, 38, '#fff', 'InterX', W - 18); tx(g, m, 40 + i * W + W / 2, y + 68, 38, '#fff', 'InterX', W - 18); }); };
const counts = (g, n, y, sub) => n.forEach((v, i) => { const x = 70 + i * 320; box(g, x, y, 300, 100, TILE[i], 18); const c = i === 1 ? INK : '#fff'; tx(g, NAME[i], x + 95, y + 52, 40, c, 'InterX', 170); tx(g, String(v), x + 240, y + 54, 72, c, 'InterX', 100); if (sub) tx(g, sub[i], x + 150, y + 138, 40, '#ffd23f', 'InterX', 290); });
const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  if (t < s.wt(2) - .06) {   // a painted menu board
    box(g, 60, 230, 960, 660, '#12302c', 16); g.strokeStyle = '#d9a84e'; g.lineWidth = 18; g.strokeRect(78, 248, 924, 624);
    tx(g, 'IMO 1993 · PROBLEM 3', 540, 345, 78, '#ffd23f', 'Anton', 840);
    tx(g, 'ONE COUNTER', 540, 505, 148, '#fff', 'Anton', 840); tx(g, 'LEFT', 540, 660, 148, '#fff', 'Anton', 840);
    if (on(1, 'forever') || on(1, 'board')) tx(g, 'NOW: THE ANSWER', 540, 800, 90, '#8fe0ff', 'Anton', 840);
  } else if (!on(14)) {
    const game = [...(S_.gm)].reverse().find(q => t >= q.t), n = count(live(game, t));
    const P = h => box(g, 30, 180, 1020, h, 'rgba(20,12,28,.95)', 28);
    if (!on(3)) { P(200); tx(g, on(2, 'except') ? 'every size works, EXCEPT multiples of 3' : 'can it end with ONE counter?', 540, 225, 46, '#ffd23f'); if (on(2, 'every')) chips(g, N(9, i => [String(i + 1), i % 3 !== 2 ? '✓' : on(2, ['Three', 'six', 'nine'][(i - 2) / 3]) ? '✗' : '?']), 268); }
    else if (!on(5)) { P(150); tx(g, on(4) ? 'any 3 in a row, across or down:' : 'colour it in diagonal stripes', 540, 228, 52); tx(g, on(4) ? (on(4, 'each') ? 'ONE of EACH colour' : '…') : 'red · white · blue', 540, 292, 52, '#ffd23f'); }
    else if (!on(8)) {
      P(on(7) ? 300 : 250); tx(g, on(7) ? 'all three flip ODD ⇄ EVEN together' : on(6, 'one#2') ? 'every colour changes by ONE' : 'a jump uses 3 squares in a row', 540, 226, 46, on(6) ? '#ffd23f' : '#fff');
      const moved = t >= game.moves[0]?.[0] + .35;
      counts(g, n, 262, on(6, 'lose') && moved ? ['1 → 0  (−1)', '0 → 1  (+1)', '1 → 0  (−1)'] : null);
      if (on(7)) ['odd → even', 'even → odd', 'odd → even'].forEach((v, i) => tx(g, v, 220 + i * 320, 448, 40, '#8fe0ff', 'InterX', 290));
    } else if (!on(11)) {
      P(280); const odd = n.filter(v => v % 2).length;
      tx(g, on(10) ? 'one counter left:' : on(8, 'same') ? '3 × 3: the same number of each' : 'a side that’s a multiple of 3', 540, 226, 46);
      counts(g, on(10) && !on(10, 'one#2') ? ['?', '?', '?'] : n, 262, null);
      let note = '', colr = '#ffd23f';
      if (on(10)) { if (on(10, 'odd')) note = on(10, 'match') ? (on(10, 'never') ? 'they DON’T match ✗ so it can NEVER happen' : 'they don’t match ✗') : 'one odd, two even'; colr = '#ff8a8a'; }
      else if (on(8, 'start')) note = odd === 3 ? 'all ODD: matching ✓' : odd === 0 ? 'all EVEN: matching ✓' : '';
      if (note) tx(g, note, 540, 414, 44, colr);
    } else if (!on(13)) {
      P(on(12) ? 230 : 200);
      if (!on(12)) { tx(g, 'why the other sizes work:', 540, 230, 50); chips(g, [['1 × 1', '✓'], ['2 × 2', on(11, 'two') ? '✓' : '?']], 268); }
      else {
        tx(g, on(12, 'Use') ? (on(12, 'shrinks') ? 'each side shrinks by 3' : 'clear lines of three along two edges') : on(12, 'using') ? 'a helper counter clears a line of 3' : 'bigger blocks:', 540, 232, 48);
        if (on(12, 'Four')) tx(g, '4 × 4  →  1 × 1  ✓', 540, 303, 48, '#7ae59a');
        if (on(12, 'Five')) tx(g, '5 × 5  →  2 × 2  ✓', 540, 366, 48, '#7ae59a');
      }
    } else { P(240); tx(g, on(13, 'unless') ? 'every block works unless its side is ×3' : 'every block works…', 540, 228, 46, '#ffd23f'); chips(g, N(9, i => [String(i + 1), i % 3 !== 2 ? '✓' : on(13, 'multiple') ? '✗' : '?']), 280); }
  }
  pill(g, 'PART 2/2', 160, 135, 40, '#ffd23f', INK);
};

export default {
  OL04B: {
    mood: 'nightin', hook: false, nofeat: true, music: 'quirky*.45', look: { key: [1.2, 1.05, .9], sky: [.42, .42, .56], bgt: [.05, .04, .1], bgb: [.1, .08, .16], bloom: .25, vig: .4 }, apron: false,
    hud(g, t, c, S_) { S_.gm = this.gm || (this.gm = games(S_.show)); hud(g, t, c, S_); },
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: 'Jump counters off a square block. Which side length can’t end with one?', a: ['4', '5', '6'], ok: 2 },
    cast: { q: ['s1 h:bob/grey t:sweater/purple l:slate lash g', QX + .25, .2, -12, { to: 'cam' }] },
    set(s) {
      // the tiled wall: plain first, then each diagonal can be painted on its own
      const W = 7, J0 = -7, J1 = 9, L = [];
      for (let i = -W; i <= W; i++) for (let j = J0; j <= J1; j++) L.push([U - .025, U - .025, .08, (i + j) & 1 ? '#c2b8a4' : '#cfc6b2', i * U, CY + j * U - (U - .025) / 2, -.1]);
      s.add(bake(L, { cast: false }), B(9, 10, .05, '#5a5060', 0, 0, -.19));
      const diag = [];
      for (let d = -W + J0; d <= W + J1; d++) {
        const M = []; for (let i = -W; i <= W; i++) { const j = d - i; if (j >= J0 && j <= J1) M.push([U - .025, U - .025, .03, TILE[((d % 3) + 3) % 3], i * U, CY + j * U - (U - .025) / 2, -.045]); }
        if (!M.length) continue; const m = bake(M, { cast: false }); s.add(m); diag.push([d, m]);
      }
      // a cafe table under the wall, a floor, lanterns at the sides
      const glass = x => G(C(.16, .16, .03, '#c8323c', 0, 0, 0, 18), C(.09, .06, .11, '#9a3418', 0, .02, 0, 12), C(.06, .09, .07, '#b8461e', 0, .13, 0, 12), C(.095, .06, .08, '#d9e8ee', 0, .2, 0, 12)).at(x, 1.19, .9);
      s.add(B(30, .1, 8, '#3a2618', 4, -.1, 1.5), C(1.0, 1.0, .08, '#efe6d2', 0, 1.1, .8, 32), T(1.0, .035, '#e8b43a', 0, 1.14, .8, 36).rx(PI / 2), C(.08, .08, 1.1, '#2a2028', 0, 0, .8, 10), glass(-.45), glass(.5));
      const lantern = (x, y, c) => G(rod([0, .2, 0], [0, 4, 0], .008, '#2a2028'), C(.1, .17, .1, '#d9a84e', 0, .12, 0, 8), C(.19, .19, .26, c, 0, -.14, 0, 8), C(.17, .08, .1, '#d9a84e', 0, -.24, 0, 8)).at(x, y, .45);
      s.add(lantern(-2.15, 2.2, '#ffcf6a!'), lantern(2.15, 2.5, '#ff8a5a!'));
      // frames around three in a row
      const frame = (w, h, x, y) => G(B(w, .05, .05, '#ffd23f!', 0, h / 2 - .025, 0), B(w, .05, .05, '#ffd23f!', 0, -h / 2 - .025, 0), B(.05, h, .05, '#ffd23f!', -w / 2, -h / 2, 0), B(.05, h, .05, '#ffd23f!', w / 2, -h / 2, 0)).at(x, y, .12);
      const across = frame(3 * U, U, 0, CY), down = frame(U, 3 * U, -2 * U, CY);
      s.add(across, down);
      const coins = N(27, () => { const m = counter(); s.add(m); return m; });

      // the corner table where the quip is delivered, against a second patch of tiles
      const Q = []; for (let i = -7; i <= 7; i++) for (let j = -1; j <= 13; j++) Q.push([U - .025, U - .025, .08, TILE[col(i, j)], QX + i * U, j * U, -1.6]);
      s.add(bake(Q, { cast: false }), C(.6, .6, .06, '#efe6d2', QX - .55, .78, .55, 28), C(.06, .06, .78, '#2a2028', QX - .55, 0, .55, 8), glass(QX - .7).at(QX - .7, .84, .6), ...N(9, i => counter().sc(.45).at(QX - .5 + (i % 3 - 1) * .2, .9 + Math.floor(i / 3) * .2, .45)), lantern(QX - 1.4, 2.4, '#7ae0d0!'), lantern(QX + 1.5, 2.6, '#ffcf6a!'));

      s.cam('open', [1.4, 3.2, 13.4], [0, 2.9, 0], 36);
      s.cam('wall', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('q', [QX - .5, 1.6, 5.4], [QX + .05, 1.15, 0], 31);
      s.cam('fin', [QX + .3, 1.8, 6.4], [QX, 1.2, 0], 32);

      const gm = games(s);
      return (t) => {
        const on = (n, w) => t >= s.wt(n, w), game = [...gm].reverse().find(q => t >= q.t);
        // the stripes go on one diagonal to a word, then all the rest
        const spoken = ['Red', 'white', 'blue', 'Red#2', 'white#2', 'blue#2'];
        diag.forEach(([d, m]) => { const k = d + 3; m.visible = k >= 0 && k < 6 ? on(3, spoken[k]) : t >= s.wt(3, 'blue#2') + .25 + abs(d) * .025; });
        across.visible = (on(4, 'three') && !on(4, 'down')) || (on(5, 'three') && !on(6)); down.visible = on(4, 'down') && !on(5);
        const pos = state(game, t);
        coins.forEach((m, i) => { const p = pos[i]; m.visible = !!p && p.k > .03; if (!m.visible) return; m.position.set(p.x[0] * U, CY + p.x[1] * U, .02 + p.z); m.scale.setScalar(p.k); });
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@forever
2 cam wall static | - | #ding@every ; #wrong:.4@Three
3 cam wall static | - | #pop@Red ; #pop@white ; #pop@blue ; #pop@Red#2 ; #pop@white#2 ; #pop@blue#2
4 cam wall static | - | #tick@across ; #tick@down ; #ding@each
5 cam wall static | - | #pop@Two ; #boing@ends
6 cam wall static | - | #ding@lose ; #tick@one#2
7 cam wall static | - | #ding@together
8 cam wall static | - | #pop@block ; #tick@start
9 cam wall static | - | #boing@flip ; #boing@matching
10 cam wall static | - | #pop@one ; #wrong:.5@match ; #flatline:.3@never
11 cam wall static | - | #right@one ; #right@two
12 cam wall static | - | #boing@clears ; #count:.5@Use ; #right@Four ; #count:.5@Five
13 cam wall static | - | #ding@multiple
14 cu q static | q:smug+present | #creak
15 cam fin static | q:happy+rest | #whoosh
`,
  },
};
