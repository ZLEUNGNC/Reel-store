// OL07B: IMO 1976 problem 4, part 2. The sweet shop's back room on a snowy night: three rules tried out with bags on the work table, then the store wall with 658 little bags.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, Q, poly, rod, texq, bake, N, rng, rr, fit, cl, eio, back, sin, cos, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), SX = -9, QX = 9;   // a level camera: 240 px on screen = 1 unit at z = 0
const wx = (px, X = 0) => X + (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const SW = ['#e0383e', '#ffd23f', '#3fbf6a', '#3f8fe0', '#ff7ab0', '#ff8a2a', '#9a6ae0', '#4ad0d0', '#f4f1ec', '#c8e04a', '#e0383e', '#ffd23f', '#3f8fe0'];

// ---- the slate with the three rules (1000 x 540)
const slate = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); g.fillStyle = '#1d2630'; g.fillRect(0, 0, 1000, 540); g.strokeStyle = '#c98a4a'; g.lineWidth = 12; g.strokeRect(6, 6, 988, 528);
  const on = (n, w) => t >= s.wt(n, w);
  tx(g, on(1, 'big') ? '1976 = a+b+c+… :  biggest a×b×c×… ?' : 'split 1976', 500, 46, 50, '#fff'); g.fillStyle = '#5a6a7c'; g.fillRect(40, 84, 920, 4);
  if (!on(3, 'Rule')) { if (on(2, 'Three')) tx(g, 'THREE RULES', 500, 300, 130, '#ffd23f', 'Anton'); return; }
  const rule = (str, y, lit) => { if (lit) box(g, 24, y - 33, 952, 66, '#3a4a60', 12); tx(g, str, 50, y, 52, '#ffd23f', 'InterX', 900, 'left'); };
  rule('1.  no 1s', 125, !on(4));
  if (on(3, 'one#4')) tx(g, '1 × 4 = 4' + (on(3, 'five#2') ? ',  but  5  on its own is 5' : ''), 90, 185, 44, '#e8f0ff', 'InterX', 880, 'left');
  if (on(4, 'Rule')) {
    rule('2.  nothing bigger than 4', 260, !on(6, 'Rule'));
    if (on(4, 'six')) tx(g, '5 → 2 × 3 = 6', 90, 320, 44, '#e8f0ff', 'InterX', 420, 'left');
    if (on(5, 'twos')) tx(g, '4 = 2 + 2', 590, 320, 44, '#e8f0ff', 'InterX', 360, 'left');
  }
  if (on(6, 'Rule')) { rule('3.  never three 2s', 395, !on(7)); if (on(6, 'eight')) tx(g, '2×2×2 = 8' + (on(6, 'nine') ? '   <   3×3 = 9' : ''), 90, 455, 44, '#e8f0ff', 'InterX', 880, 'left'); }
  if (on(7, 'use')) { box(g, 40, 488, 920, 46, '#ffd23f', 10); tx(g, on(7, 'most') ? 'so: all 3s, and at most two 2s' : 'so: as many 3s as you can', 500, 512, 38, '#1d2630'); }
};

// ---- what the bags on the table are saying
const EQ = [[3, 'ones', 'a 1 and a 4'], [3, 'one#4', '1 × 4 = 4'], [3, 'five', 'one bag of 5  →  5'], [4, 'Split', 'split the 5'], [4, 'six', '2 × 3 = 6  >  5  ✓'],
  [4, 'Any', 'any piece over 4, say 7'], [4, 'rest', '2 × 5 = 10  >  7  ✓'], [5, 'And', 'and a 4?'], [5, 'twos', '2 × 2 = 4 : the same'], [5, 'only', 'so only 2s and 3s'],
  [6, 'Never', 'three 2s'], [6, 'six', '2+2+2 = 6 = 3+3'], [6, 'eight', '2×2×2 = 8'], [6, 'nine', '2×2×2 = 8  <  3×3 = 9'], [6, 'swap', 'swap them: two 3s'], [7, 'use', 'lots of 3s, at most two 2s'],
  [11, 'Check', 'check: split 10'], [11, 'Ten#2', '3 + 3 + 3 + 1'], [11, 'good', 'a 1 is no good  ✗'], [11, 'So', '3 + 3 + 2 + 2'], [11, 'Thirty', '3×3×2×2 = 36'], [11, 'Same', '36, same as part 1  ✓']];
const BAGS = [[3, 'ones', [1, 4]], [3, 'five', [5]], [4, 'two#2', [2, 3]], [4, 'Any', [7]], [4, 'rest', [2, 5]], [5, 'And', [4]], [5, 'twos', [2, 2]], [6, 'Never', [2, 2, 2]], [6, 'swap', [3, 3]], [7, 'threes', [3, 3, 3, 2, 2]],
  [11, 'Ten#2', [3, 3, 3, 1]], [11, 'So', [3, 3, 2, 2]]];
const RS = .11, TOP = wy(1135), RIM = TOP + .6;
const layout = parts => {
  const cols = n => n < 2 ? 1 : n <= 4 ? 2 : n <= 6 ? 3 : 4, width = n => cols(n) * .23 + .14, gap = .12;
  const total = parts.reduce((a, n) => a + width(n), 0) + gap * (parts.length - 1); let x = -total / 2; const pos = [], bags = [];
  for (const n of parts) { const w = width(n), k = cols(n), cx = x + w / 2; for (let i = 0; i < n; i++) pos.push([cx + (i % k - (k - 1) / 2) * .23, RIM + .03 + Math.floor(i / k) * .21, -.02]); bags.push({ x: cx, w, n }); x += w + gap; }
  return { pos, bags };
};

// ---- the working in the store room (1000 x 390)
const calc = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); g.fillStyle = '#fff6e6'; g.fillRect(0, 0, 1000, 390); g.strokeStyle = '#b5283a'; g.lineWidth = 12; g.strokeRect(6, 6, 988, 378);
  const on = (n, w) => t >= s.wt(n, w), ink = '#2b1a14';
  tx(g, '1976 ÷ 3 = ' + (on(8, 'six') ? '658' : '?') + (on(8, 'remainder') ? '  remainder ' + (on(8, 'two') ? '2' : '…') : ''), 500, 58, 62, ink);
  if (on(8, 'two')) tx(g, '1976 = 658 × 3  +  2', 500, 137, 58, '#14703a');
  if (on(9, 'threes')) tx(g, '658 bags of 3' + (on(9, 'two') ? '  and one bag of 2' : ''), 500, 215, 56, ink);
  if (on(9, 'Two#2')) {
    box(g, 110, 262, 780, 108, '#ffd23f', 20);
    const base = on(9, 'three') ? '2 × 3' : '2', ex = on(9, 'power') ? '658' : '';
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = ink; g.font = '84px InterX'; const w1 = g.measureText(base).width; g.font = '50px InterX'; const x = 500 - (w1 + g.measureText(ex).width) / 2;
    g.fillText(ex, x + w1 + 4, 296); g.font = '84px InterX'; g.fillText(base, x, 324);
  }
};
const DIGITS = String(2n * 3n ** 658n);
const number = s => (g, W, H, t) => {   // 1000 x 560
  g.scale(W / 1000, W / 1000); g.fillStyle = '#10141c'; g.fillRect(0, 0, 1000, 560); g.strokeStyle = '#ffd23f'; g.lineWidth = 10; g.strokeRect(5, 5, 990, 550);
  const u = cl((t - s.wt(10)) / (s.wt(10, 'digits') - s.wt(10))), rows = Math.ceil(9 * u);
  g.font = '43px Mono'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff';
  for (let i = 0; i < rows; i++) g.fillText(DIGITS.slice(i * 35, i * 35 + 35), 500, 50 + i * 50);
  if (t >= s.wt(10, 'digits')) { box(g, 250, 494, 500, 56, '#ffd23f', 14); tx(g, DIGITS.length + ' DIGITS', 500, 524, 48, '#10141c', 'Anton'); }
};

const hud = (g, t, c, S_) => {
  const s = S_.show;
  if (t < s.wt(2) - .06) {
    box(g, 60, 240, 960, 640, 'rgba(14,18,30,.92)', 40); g.strokeStyle = '#ffd23f'; g.lineWidth = 8; rr(g, 76, 256, 928, 608, 30); g.stroke();
    tx(g, 'IMO 1976', 540, 345, 92, '#ffd23f', 'Anton');
    tx(g, 'SPLIT 1976', 540, 500, 150, '#fff', 'Anton', 860); tx(g, 'BIGGEST PRODUCT?', 540, 655, 110, '#fff', 'Anton', 860);
    tx(g, 'the answer has 315 digits', 540, 795, 66, '#8fd0ff', 'InterX', 860);
  }
  box(g, 40, 100, 220, 70, '#ffd23f', 35); tx(g, 'PART 2/2', 150, 137, 40, '#10162e');
};

export default {
  OL07B: {
    mood: 'nightin', hook: false, nofeat: true, music: 'waltz*.5', look: { key: [1.2, 1.0, .8], sky: [.46, .44, .56], bgt: [.04, .05, .12], bgb: [.12, .12, .22], bloom: .3, vig: .42 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: 'Split 14 into whole numbers. The biggest product is…', a: ['144', '162', '128'], ok: 1 },
    cast: { q: ['s1 h:ring/white t:vest/forest/white l:brown mo:white hat:bowler/black', QX, .4, -8, { to: 'cam' }] },
    set(s) {
      // stone floor and whitewashed-timber walls
      const r = rng('OL07B'), L = [];
      for (let i = 0; i < 44; i++) for (let j = 0; j < 10; j++) L.push([.77, .1, .77, (i + j) % 2 ? '#4a4652' : '#555060', -17 + i * .8, -.1, -2 + j * .8]);
      for (let i = 0; i < 68; i++) L.push([.49, 9, .2, i % 2 ? '#5c4a58' : '#544452', -17 + i * .5, 0, -2.4]);
      for (const x of [-12.2, -5.8, -3.6, 3.6, 5.8, 12.2]) L.push([.26, 9, .34, '#4a2c1a', x, 0, -2.2]);
      s.add(bake(L));
      const window_ = (x, y) => G(texq(1.7, 2.0, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#0c1440'); q.addColorStop(1, '#35508a'); g.fillStyle = q; g.fillRect(0, 0, W, H); const rr_ = rng('snow' + x); g.fillStyle = '#c8d4f0'; g.beginPath(); g.moveTo(0, H); g.lineTo(W * .3, H * .45); g.lineTo(W * .55, H * .75); g.lineTo(W * .72, H * .55); g.lineTo(W, H); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rr_() * W, rr_() * H, 1.5 + rr_() * 3, 0, TAU); g.fill(); } g.fillStyle = '#7a5030'; g.fillRect(W * .48, 0, W * .04, H); g.fillRect(0, H * .48, W, H * .03); }, 0, 0, 0, 0, { glow: 1, res: 200 }), B(1.9, .12, .14, '#7a5030', 0, 1.0, .03), B(1.9, .12, .14, '#7a5030', 0, -1.12, .03), ...[-1, 1].map(q => B(.12, 2.2, .14, '#7a5030', q * .9, -1.1, .03))).at(x, y, -2.2);
      s.add(window_(3.0, 5.6), window_(QX - 1.2, 2.6), window_(-3.0, 5.9));
      // copper pans and lamps
      for (const [x, y] of [[-2.2, 6.6], [-1.4, 6.4], [-.6, 6.6], [.4, 6.4]]) s.add(G(rod([0, .25, 0], [0, .8, 0], .02, '#3a2a20'), C(.3, .26, .2, '#c87a3a', 0, 0, 0, 16).rx(PI / 2)).at(x, y, -2.1));
      for (const x of [2.45, -11.35, QX + 1.3]) s.add(G(rod([0, .3, 0], [0, 6, 0], .015, '#222'), C(.08, .26, .3, '#2f5a4a', 0, .05, 0, 14), S(.11, '#ffe9b0!', 0, .06, 0, 1)).at(x, 4.6, -.6));
      // the work table
      s.add(B(5.4, .16, 1.3, '#c8965a', 0, TOP - .16, -.1), B(5.0, .3, 1.0, '#8a5a30', 0, TOP - .46, -.1), ...[-2.4, 2.4].flatMap(x => [B(.22, TOP - .2, .22, '#7a4a28', x, 0, -.5), B(.22, TOP - .2, .22, '#7a4a28', x, 0, .35)]), ...[[-1.35, '#c8a878'], [1.3, '#b89868']].map(([x, c]) => G(C(.34, .48, .95, c, 0, 0, 0, 12), S(.35, c, 0, .93, 0, 1).sc(1, .6, 1), T(.17, .045, '#8a1a2a', 0, 1.12, 0, 14).rx(PI / 2)).at(x, 0, -.3)));

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const panel = (draw, X, y0, h, z = 0, key = words) => { const q = texq(1000 / 240, h / 240, draw, X, wy(y0 + h / 2), z, 0, { key, glow: 1, res: 240 }); s.add(q); return q; };
      panel(slate(s), 0, 180, 540); s.add(B(4.3, 2.37, .08, '#7a5030', 0, wy(720) - .06, -.07));
      // the equation card over the bags
      const eqAt = t => { let k = -1; EQ.forEach(([n, w], i) => { if (t >= s.wt(n, w)) k = i; }); return k; }; let ek = 0;
      const eq = texq(1000 / 240, 96 / 240, (g, W, H) => { g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); if (EQ[ek]) tx(g, EQ[ek][2], W / 2, H / 2 + 2, H * .6, /✗/.test(EQ[ek][2]) ? '#b3261e' : /✓/.test(EQ[ek][2]) ? '#14703a' : '#2b1a14', 'InterX', W * .94); }, 0, wy(792), .02, 0, { key: () => ek, glow: 1, res: 240 }); s.add(eq);
      // the sweets and their bags
      const sweets = N(13, i => { const m = G(S(RS, SW[i], 0, 0, 0, 1), S(.03, '#ffffff!', -.04, .04, .095, 0)); s.add(m); return m; });
      const LY = BAGS.map(q => layout(q[2])); let now = 0;
      const bags = N(5, i => {
        const body = G(B(1, .57, .3, '#d9b27a', 0, 0, -.02), ...N(6, k => poly([[-.085, 0], [.085, 0], [0, .08]], .02, '#e8c48c', -.417 + k * .167, .57, .12)));
        const lab = texq(.3, .4, (g, W, H) => { const b = LY[now].bags[i]; g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); if (b) tx(g, String(b.n), W / 2, H / 2 + 2, H * .8, '#8a1a2a', 'Anton', W * .9); }, 0, .28, .15, 0, { key: () => now, glow: 1, res: 260 });
        const q = G(body, lab); q.body = body; s.add(q); return q;
      });

      // the store room: 658 little bags of three on the shelves, and one bag of two
      panel(calc(s), SX, 180, 390);
      const rows = N(24, j => { const R_ = []; for (let i = 0; i < 28; i++) { if (j * 28 + i >= 658) break; const x = SX - 2.04 + i * .151, y = wy(622) - j * .093; R_.push([.11, .062, .08, (i + j) % 2 ? '#e0b880' : '#d0a468', x, y - .03, 0], [.045, .022, .082, '#b5283a', x, y + .032, 0]); } const m = bake(R_); s.add(m); return m; });
      const two = G(B(.5, .34, .2, '#ffd23f', 0, 0, 0), texq(.3, .28, (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); tx(g, '2', W / 2, H / 2 + 2, H * .85, '#8a1a2a', 'Anton'); }, 0, .17, .11, 0, { glow: 1, res: 260 }), poly([[-.14, 0], [.14, 0], [0, .09]], .06, '#ffe680', 0, .34, 0)).at(SX + 1.45, wy(622) - 23 * .093 - .12, .12); s.add(two);
      s.add(B(4.4, .09, .4, '#7a4a28', SX, wy(1160), -.05), ...[-1, 1].map(q => B(.12, 2.6, .34, '#7a4a28', SX + q * 2.22, wy(1160), -.1)), B(4.4, 2.5, .06, '#3a2a30', SX, wy(1155), -.14));
      const num = panel(number(s), SX, 580, 560, .16, t => t < s.wt(10) ? 0 : t > s.wt(10, 'digits') + .1 ? -1 : Math.floor(t * 15));
      // sacks in the quiet corner
      s.add(...[[-1.5, -.6, '#c8a878'], [-.85, -1.0, '#b89868'], [1.5, -.8, '#c8a878']].map(([x, z, c]) => G(C(.28, .4, .8, c, 0, 0, 0, 12), S(.29, c, 0, .78, 0, 1).sc(1, .6, 1), T(.14, .04, '#8a1a2a', 0, .94, 0, 14).rx(PI / 2)).at(QX + x, 0, z)));

      s.cam('open', [-2.6, 4.6, 16], [0, 2.9, 0], 33);
      s.cam('bench', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('fin', [QX + .4, 2.6, 12], [QX, 2.2, 0], 31);
      s.cam('store', [SX, Y0, DIST], [SX, Y0, 0], 30);

      return (t) => {
        let k = -1; BAGS.forEach(([n, w], i) => { if (t >= s.wt(n, w)) k = i; }); now = Math.max(0, k); ek = eqAt(t);
        eq.visible = ek >= 0 && (t < s.wt(8) || t >= s.wt(11, 'Check'));
        const show = k >= 0 && (t < s.wt(8) || t >= s.wt(11, 'Ten#2'));
        const at = k >= 0 ? s.wt(BAGS[k][0], BAGS[k][1]) : 0, b = LY[now], a = k > 0 && LY[k - 1].pos.length === b.pos.length ? LY[k - 1] : null;
        sweets.forEach((m, i) => { const q = b.pos[i]; m.visible = show && !!q; if (!m.visible) return; const u = a ? eio((t - at - i * .02) / .45) : 1, p = a ? a.pos[i] : q; m.position.set(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u + .35 * sin(PI * cl(u)), p[2] + (q[2] - p[2]) * u + .25 * sin(PI * cl(u))); m.scale.setScalar(a ? 1 : Math.max(.01, back((t - at) / .25))); });
        bags.forEach((o, i) => { const q = show && b.bags[i]; o.visible = !!q; if (!q) return; o.position.set(q.x, TOP, 0); o.body.scale.x = q.w; o.scale.y = Math.max(.01, back((t - at) / .25)); });
        const filled = 24 * cl((t - s.wt(8, 'six')) / 1.6), big = t >= s.wt(10);
        rows.forEach((m, j) => m.visible = !big && j < filled); two.visible = !big && t >= s.wt(8, 'remainder'); two.scale.setScalar(Math.max(.01, back((t - s.wt(8, 'remainder')) / .3)));
        num.visible = big;
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@product
2 cam bench static | - | #ding@Three
3 cam bench static | - | #wrong:.4@ones ; #chalk@one#4 ; #right@five#2
4 cam bench static | - | #clack@two#2 ; #right@six ; #pop@Any ; #clack@rest
5 cam bench static | - | #pop@And ; #clack@twos ; #ding@threes
6 cam bench static | - | #pop@Never ; #chalk@eight ; #chalk@nine ; #clack@swap ; #right@swap
7 cam bench static | - | #clack@threes ; #ding@twos
8 cam store static | - | #chalk@divided ; #count@six ; #ding@remainder
9 cam store static | - | #chalk@threes ; #pop@two ; #chalk@power
10 cam store static | - | #count ; #fanfare@digits
11 cam bench static | - | #clack@Ten#2 ; #wrong:.4@good ; #clack@So ; #right@Same
12 cu q static | q:smug+present | #creak
13 cam fin static | q:happy+rest | #whoosh
`,
  },
};
