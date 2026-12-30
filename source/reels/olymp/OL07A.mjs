// OL07A: IMO 1976 problem 4, part 1. An Alpine sweet shop: a jar of 1976 sweets, then ten sweets split into paper bags on the counter, the working on the menu board.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, Q, poly, rod, texq, bake, N, rng, rr, fit, cl, eio, back, sin, cos, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180);   // a level camera: 240 px on screen = 1 unit at z = 0
const wx = px => (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 920, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };

// ---- the menu board (960 x 610): the question on top, one row for every way of splitting ten
const ROWS = [   // split, product, answer, [line, word] for the split, the answer
  ['5+5', '5×5', '25', [6, 'Five'], [6, 'Twenty']],
  ['2+2+2+2+2', '2×2×2×2×2', '32', [6, 'Five#4'], [6, 'Thirty']],
  ['3+3+4', '3×3×4', '36', [6, 'Three'], [6, 'Thirty#2']],
  ['3+3+2+2', '3×3×2×2', '36', [6, 'Three#3'], [6, 'Also']],
  ['10', '10', '10', [7, 'Ten'], [7, 'ten#2']],
  ['9+1', '9×1', '9', [7, 'one'], [7, 'part']],
];
const board = s => (g, W, H, t) => {
  g.scale(W / 960, W / 960);
  g.fillStyle = '#2b1a14'; g.fillRect(0, 0, 960, 685); g.strokeStyle = '#e8b85a'; g.lineWidth = 12; g.strokeRect(6, 6, 948, 673);
  const on = (n, w) => t >= s.wt(n, w);
  if (!on(3)) { tx(g, 'THE YEAR', 480, 115, 90, '#ffd9a0', 'Anton'); tx(g, '1976', 480, 370, 350, '#fff', 'Anton'); if (on(2, 'itself')) tx(g, 'is part of the problem', 480, 610, 62, '#ffd23f'); return; }
  tx(g, on(3, 'add') ? '1976 = a + b + c + …' : 'split 1976 into whole numbers', 480, 55, 66, '#fff');
  if (on(3, 'multiply')) tx(g, (on(4, 'biggest') ? 'BIGGEST ' : 'multiply: ') + 'a × b × c × …' + (on(4, 'biggest') ? ' = ?' : ''), 480, 133, 60, '#ffd23f');
  if (on(5, 'Try')) { g.fillStyle = '#8a6440'; g.fillRect(30, 180, 900, 4); tx(g, 'first, a small one:  split 10', 480, 220, 46, '#ffd9a0'); }
  ROWS.forEach(([a, b, c, p, q], i) => {
    if (!on(...p)) return; const y = 280 + i * 62;
    const next = ROWS[i + 1], cur = next ? !on(...next[3]) : !on(8);
    if (cur) box(g, 20, y - 30, 920, 60, '#5a3826', 10);
    if (c === '36' && on(...q) && on(6, 'Also') && !on(7)) box(g, 20, y - 30, 920, 60, '#7a5a12', 10);
    tx(g, a, 180, y, 48, '#fff', 'InterX', 310);
    if (on(...q)) { tx(g, b, 540, y, 48, '#ffd9a0', 'InterX', 370); tx(g, '= ' + c, 750, y, 54, c === '36' ? '#7dffa0' : '#ffd23f', 'InterX', 180, 'left'); }
  });
  if (on(8, 'big') && !on(9)) { tx(g, 'too big ✗', 150, 648, 46, '#ff8a7a', 'InterX', 260); if (on(8, 'small')) tx(g, 'too small ✗', 440, 648, 46, '#ff8a7a', 'InterX', 280); if (on(8, 'best')) tx(g, 'BEST SIZE = ?', 760, 648, 52, '#ffd23f', 'InterX', 330); }
  if (on(9)) { box(g, 40, 614, 880, 58, '#ffd23f', 10); tx(g, on(9, 'nineteen') ? '1976:  biggest product = ?' : 'best size = ?', 480, 644, 46, '#2b1a14'); }
};

// ---- the card over the opening, and the PART 2 card
const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w);
  if (t < s.wt(2) - .06) {
    box(g, 60, 225, 960, 660, '#fff6e6', 46); g.strokeStyle = '#b5283a'; g.lineWidth = 22; rr(g, 60, 225, 960, 660, 46); g.stroke();
    box(g, 130, 270, 820, 116, '#b5283a', 58); tx(g, 'IMO 1976', 540, 331, 82, '#fff', 'Anton');
    if (at(1, 'Can') < 0) {
      tx(g, 'THE ANSWER HAS', 540, 480, 96, '#2b1a14', 'Anton', 860); tx(g, '315', 540, 660, 260, '#b5283a', 'Anton'); tx(g, 'DIGITS', 540, 822, 100, '#2b1a14', 'Anton');
    } else { tx(g, 'CAN YOU', 540, 520, 170, '#2b1a14', 'Anton', 860); tx(g, 'SOLVE IT?', 540, 725, 170, '#b5283a', 'Anton', 860); }
  }
  const e = at(10);
  if (e >= 0) {
    g.fillStyle = `rgba(30,12,8,${.8 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 480); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, '1976 sweets: the biggest product', 540, 710, 56, '#fff');
    if (at(10, 'Follow') >= 0) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 905); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1055, 52, '#fff'); }
  }
  box(g, 40, 100, 220, 70, '#ffd23f', 35); tx(g, 'PART 1/2', 150, 137, 40, '#2b1a14');
};

const SW = ['#e0383e', '#ffd23f', '#3fbf6a', '#3f8fe0', '#ff7ab0', '#ff8a2a', '#9a6ae0', '#4ad0d0', '#f4f1ec', '#c8e04a'];
const RS = .122, CTOP = wy(1150), RIM = CTOP + .63;
const sweet = c => G(S(RS, c, 0, 0, 0, 1), S(.032, '#ffffff!', -.045, .045, .105, 0));
// where the ten sweets and their bags sit for a split
const layout = parts => {
  if (!parts) return { pos: N(10, i => [(i - 4.5) * .39, CTOP + RS, .1]), bags: [] };
  const cols = n => n < 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : 5, width = n => cols(n) * .25 + .1, gap = parts.length > 6 ? .03 : .18;
  const total = parts.reduce((a, n) => a + width(n), 0) + gap * (parts.length - 1); let x = -total / 2; const pos = [], bags = [];
  for (const n of parts) { const w = width(n), k = cols(n), cx = x + w / 2; for (let i = 0; i < n; i++) pos.push([cx + (i % k - (k - 1) / 2) * .25, RIM + .04 + Math.floor(i / k) * .24, -.02]); bags.push({ x: cx, w, n }); x += w + gap; }
  return { pos, bags };
};

export default {
  OL07A: {
    mood: 'warm', hook: false, noend: true, music: 'folk*.5', look: { bgt: [.16, .08, .06], bgb: [.4, .22, .14], bloom: .25, vig: .4 }, apron: false,
    cast: {}, hud,
    set(s) {
      // the shop: floorboards, panelled wall, shelves of sweet jars, a window on the mountains, striped awning
      const r = rng('OL07A'), L = [];
      for (let i = 0; i < 40; i++) L.push([.48, .1, 12, i % 2 ? '#8a5c34' : '#7c5030', -10 + i * .5, -.1, 2]);
      for (let i = 0; i < 40; i++) L.push([.49, 9, .2, i % 2 ? '#b5764a' : '#a96b42', -10 + i * .5, 0, -2.4]);
      for (let k = 0; k < 8; k++) { const y = 1.0 + k * .82; L.push([13, .08, .5, '#6b4320', 0, y, -2.1]); for (let x = -6.3; x < 6.4; x += .46) { const c = SW[Math.floor(r() * SW.length)]; L.push([.34, .34, .3, c, x, y + .08, -2.05], [.36, .1, .32, '#e8f0f4', x, y + .42, -2.05], [.26, .06, .26, '#b5283a', x, y + .52, -2.05]); } }
      s.add(bake(L));
      // window with snow peaks, seen in the wide shot
      s.add(G(texq(2.4, 2.4, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#5a8ad8'); q.addColorStop(1, '#ffd7b0'); g.fillStyle = q; g.fillRect(0, 0, W, H); const pk = (x, y, w, c) => { g.fillStyle = c; g.beginPath(); g.moveTo((x - w) * W, H); g.lineTo(x * W, y * H); g.lineTo((x + w) * W, H); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(x * W, y * H); g.lineTo((x - w * .28) * W, (y + (1 - y) * .28) * H); g.lineTo((x + w * .28) * W, (y + (1 - y) * .28) * H); g.fill(); }; pk(.28, .34, .42, '#5a6690'); pk(.72, .2, .5, '#47527c'); g.fillStyle = '#e8f0ff'; g.fillRect(0, H * .9, W, H * .1); g.fillStyle = '#6b4320'; g.fillRect(W * .485, 0, W * .03, H); g.fillRect(0, H * .485, W, H * .03); }, 0, 0, 0, 0, { glow: 1, res: 200 })).at(3.7, 4.6, -1.7), T(.02, .001, '#000', 0, 0, -3, 4), ...[-1, 1].map(q => B(.14, 2.6, .14, '#6b4320', 3.7 + q * 1.27, 3.3, -1.66)), ...[3.3, 5.8].map(y => B(2.68, .14, .14, '#6b4320', 3.7, y, -1.66)));
      s.add(...N(22, i => poly([[-.25, 0], [.25, 0], [.25, -.35], [0, -.55], [-.25, -.35]], .08, i % 2 ? '#b5283a' : '#fff1de', -5.25 + i * .5, 7.75, -1.2)));
      // the counter
      s.add(B(5.2, CTOP - .08, .9, '#8a5a30', 0, 0, -.2), B(5.5, .09, 1.1, '#e8d2a8', 0, CTOP - .09, -.16), ...N(9, i => R(.42, CTOP - .55, .05, '#a56c3a', -2.1 + i * .525, .22, .27, .02)), B(5.3, .1, .06, '#e8b85a', 0, CTOP - .26, .27));
      // the menu board on two ribbons
      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      s.add(texq(960 / 240, 685 / 240, board(s), 0, wy(522), 0, 0, { key: words, glow: 1, res: 240 }), B(4.14, 2.99, .08, '#6b4320', 0, wy(522) - 1.495, -.06), ...[-1.6, 1.6].map(x => rod([x, wy(182), -.04], [x, 9, -.04], .03, '#b5283a')));
      // the big jar: all 1976 sweets
      const inJar = []; for (let i = 0; i < 420; i++) { const a = r() * TAU, q = Math.sqrt(r()) * .58; inJar.push([.09, .09, .09, SW[i % SW.length], cos(a) * q, .05 + (i / 420) * .72, sin(a) * q * .4, r() * 3]); }
      const jar = G(bake(inJar), C(.7, .7, .98, '#cfefff+@.18', 0, .01, 0, 20), C(.52, .6, .1, '#b5283a', 0, .99, 0, 20), texq(.95, .34, (g, W, H) => { g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); tx(g, '1976 sweets', W / 2, H / 2, H * .6, '#2b1a14', 'InterX', W * .9); }, 0, .46, .75, 0, { glow: 1, res: 260 })).at(0, CTOP, .05).sc(1.1); s.add(jar);
      // the ten sweets and up to ten bags
      const sweets = N(10, i => { const m = sweet(SW[i]); s.add(m); return m; });
      const CFG = [[s.wt(5, 'ten'), null], [s.wt(6, 'Five'), [5, 5]], [s.wt(6, 'Five#4'), [2, 2, 2, 2, 2]], [s.wt(6, 'Three'), [3, 3, 4]], [s.wt(6, 'Three#3'), [3, 3, 2, 2]], [s.wt(7, 'Ten'), [10]], [s.wt(7, 'one'), [9, 1]], [s.wt(8, 'big'), [10]], [s.wt(8, 'small'), N(10, () => 1)], [s.wt(8, 'best'), null]];
      const LY = CFG.map(q => layout(q[1])); let now = 0;
      const bags = N(10, i => {
        const body = G(B(1, .6, .3, '#d9b27a', 0, 0, -.02), ...N(6, k => poly([[-.085, 0], [.085, 0], [0, .09]], .02, '#e8c48c', -.417 + k * .167, .6, .12)));
        const lab = texq(.32, .44, (g, W, H) => { const b = LY[now].bags[i]; g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); if (b) tx(g, String(b.n), W / 2, H / 2 + 2, H * .8, '#8a1a2a', 'Anton', W * .9); }, 0, .3, .15, 0, { key: () => now, glow: 1, res: 260 });
        const q = G(body, lab); q.body = body; s.add(q); return q;
      });
      // shopkeeper and a child, at the side of the wide shot
      const folk = [s.extra('s2 h:bob/ginger t:shirt/red l:brown', -1.75, 1.3, 25, { sc: 1.2 }), s.extra('s5 h:crop/brown t:sweater/forest l:navy', 1.7, 1.6, -30, { sc: .9 })];

      s.cam('shop', [3.4, 4.2, 15.5], [0, 3.0, 0], 36);
      s.cam('shop2', [-2.0, 3.6, 12.5], [0, 3.0, 0], 36);
      s.cam('front', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('end', [-3.0, 4.0, 13.5], [0, 3.0, 0], 36);

      return (t) => {
        folk.forEach(f => f.visible = t < s.wt(2));
        jar.visible = t < s.wt(5, 'ten');
        let k = -1; CFG.forEach((q, i) => { if (t >= q[0]) k = i; }); now = Math.max(0, k);
        const a = LY[Math.max(0, k - 1)], b = LY[now];
        sweets.forEach((m, i) => { m.visible = k >= 0; if (k < 0) return; const u = eio((t - CFG[k][0] - i * .015) / .4), p = k ? a.pos[i] : [b.pos[i][0], CTOP + RS, .1], q = b.pos[i]; m.position.set(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + .28 * sin(PI * cl(u)), p[2] + (q[2] - p[2]) * u + .2 * sin(PI * cl(u))); });
        bags.forEach((o, i) => { const q = k >= 0 && b.bags[i]; o.visible = !!q; if (!q) return; o.position.set(q.x, CTOP, 0); o.body.scale.x = q.w; o.scale.y = Math.max(.01, back((t - CFG[k][0]) / .25)); });
      };
    },
    shots: `
1 cam shop | - | #whoosh ; #ding@three
.@Can cam shop2 static | - | #pop
2 cam front static | - | #ding@itself
3 cam front static | - | #chalk@add ; #chalk@multiply
4 cam front static | - | #ding@biggest
5 cam front static | - | #pop@ten
6 cam front static | - | #clack@Five ; #right@Twenty ; #clack@Five#4 ; #right@Thirty ; #clack@Three ; #right@Thirty#2 ; #clack@Three#3 ; #right@Also
7 cam front static | - | #clack@Ten ; #clack@one ; #wrong:.4@nothing
8 cam front static | - | #wrong:.4@big ; #wrong:.4@small ; #ding@best
9 cam front static | - | #tick ; #ding@nineteen
10 cam end pull | - | #whoosh ; #ding@Follow
`,
  },
};
