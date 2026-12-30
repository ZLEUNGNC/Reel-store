// OL08B: IMO 1986 problem 3, part 2. The same Warsaw square at night, seen from high above: strings of light join the lamps that are not neighbours, and each string carries its square.
import { K } from '../../core/player.mjs';
const { THREE, G, B, C, S, T, rod, setRod, poly, texq, bake, N, rng, rr, fit, cl, eio, back, sin, cos, PI, TAU } = K;

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
// looking almost straight down
const PITCH = 68 * PI / 180, D = 16.5, FOV = 34, LOOK = [0, .5, .22], EYE = [0, LOOK[1] + D * sin(PITCH), LOOK[2] + D * cos(PITCH)];
const F = new THREE.Vector3(0, -sin(PITCH), -cos(PITCH)), RT = new THREE.Vector3(1, 0, 0), UP = new THREE.Vector3().crossVectors(RT, F);
const face = o => { o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(RT, UP, F.clone().negate())); return o; };
const put = (o, px, py, dist) => { const k = 2 * dist * Math.tan(FOV * PI / 360) / 1920; o.position.set(...EYE).addScaledVector(F, dist).addScaledVector(RT, (px - 540) * k).addScaledVector(UP, (960 - py) * k); o.scale.setScalar(k * 240); return face(o); };
const RAD = 1.5, V = N(5, i => [RAD * sin(i * TAU / 5), -RAD * cos(i * TAU / 5)]), LH = .55, QX = 14;
const PAIRS = [[0, 2], [1, 3], [2, 4], [3, 0], [4, 1]];   // the five pairs that are not next to each other
const BEFORE = [2, 3, -4, 1, -1], AFTER = [2, -1, 4, -3, -1], sq = (v, [a, b]) => (v[a] - v[b]) ** 2, num = n => String(n).replace('-', '−');
const paren = n => n < 0 ? `(${num(n)})` : String(n);

// ---- the board (1000 x 390)
const board = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); g.fillStyle = '#121a36'; g.fillRect(0, 0, 1000, 390); g.strokeStyle = '#8fb0ff'; g.lineWidth = 10; g.strokeRect(5, 5, 990, 380);
  const on = (n, w) => t >= s.wt(n, w);
  tx(g, 'move:  x, y, z  →  x+y, −y, z+y   (y < 0)', 500, 40, 40, '#c8d4ff'); g.fillStyle = '#35467a'; g.fillRect(30, 72, 940, 4);
  // line 2 of the board: the claim, then the score
  if (!on(4, 'pair')) {
    if (on(2, 'stops')) tx(g, 'IT ALWAYS STOPS', 500, 122, 66, '#ffd23f');
    if (on(3, 'score')) tx(g, 'find a SCORE that goes down every move' , 500, 200, 46, '#fff');
    if (on(3, 'zero')) tx(g, '…and can never go below 0', 500, 262, 46, '#fff');
    if (on(3, 'forever')) tx(g, 'so it can’t go down forever', 500, 338, 48, '#8dffb0');
    return;
  }
  tx(g, 'SCORE = add (difference)² of the 5 non-neighbour pairs', 500, 112, 42, '#ffd23f');
  if (on(5, 'difference') && !on(5, 'Add')) tx(g, on(5, 'square') ? '(2 − (−4))² = 36' : '2 − (−4) = 6', 500, 180, 56, '#fff');
  if (on(5, 'Add')) { const after = on(9, 'fifty'); tx(g, 'score = 36+4+9+1+16 = 66', 500, after ? 162 : 180, after ? 46 : 54, after ? '#9fb0e0' : '#fff'); if (after) tx(g, 'after: 4+4+25+25+0 = 58', 500, 214, 50, '#fff'); }
  if (on(6, 'two')) { const parts = 'drop = 2' + (on(6, 'total') ? ' × total' : '') + (on(6, 'size') ? ' × |y|' : ''); tx(g, parts + (on(7, 'two') ? '  ≥ 2' : ''), 500, 278, 56, '#8fd0ff'); }
  if (on(7, 'one') && !on(8)) tx(g, on(7, 'negative') ? 'total ≥ 1   and   |y| ≥ 1' : 'total ≥ 1', 500, 345, 46, '#fff');
  if (on(8, 'zero') && !on(9)) tx(g, on(8, 'moves') ? 'score ≥ 0  →  only so many moves' : 'score ≥ 0, always', 500, 345, 46, '#8dffb0');
  if (on(9, 'total') && !on(9, 'Down')) tx(g, on(9, 'minus') ? 'here:  total = 1,  |y| = 4' : 'here:  total = 1', 500, 345, 48, '#fff');
  if (on(9, 'Down') && !on(10)) tx(g, '66 − 58 = 2 × 1 × 4' + (on(9, 'Eight#2') ? ' = 8' : ''), 500, 345, 52, '#8dffb0');
  if (on(10, 'ends')) { box(g, 60, 312, 880, 66, '#ffd23f', 14); tx(g, 'THE GAME ALWAYS ENDS  ✓', 500, 346, 52, '#121a36', 'InterX', 840); }
};

const hud = (g, t, c, S_) => {
  const s = S_.show;
  if (t < s.wt(2) - .06) {
    box(g, 60, 240, 960, 640, 'rgba(8,12,34,.92)', 40); g.strokeStyle = '#8fb0ff'; g.lineWidth = 8; rr(g, 76, 256, 928, 608, 30); g.stroke();
    tx(g, 'IMO 1986 · PROBLEM 3', 540, 345, 76, '#ffd23f', 'Anton', 860);
    tx(g, '12 OF 210', 540, 500, 170, '#fff', 'Anton', 860); tx(g, 'GOT FULL MARKS', 540, 660, 110, '#fff', 'Anton', 860);
    tx(g, 'the pentagon game: the answer', 540, 800, 60, '#8fd0ff', 'InterX', 860);
  }
  box(g, 40, 100, 220, 70, '#ffd23f', 35); tx(g, 'PART 2/2', 150, 137, 40, '#121a36');
};

export default {
  OL08B: {
    mood: 'night', hook: false, nofeat: true, music: 'lofi*.55', look: { key: [.85, .9, 1.15], sky: [.4, .44, .66], bloom: .4, vig: .45 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: '2, 3, −4, 1, −1 scores 66. After fixing the −4 it scores…', a: ['58', '64', '74'], ok: 0 },
    cast: { q: ['s3 h:bun/black t:sweater/purple l:slate', QX, .3, -8, { to: 'cam' }] },
    set(s) {
      // cobbles in rings round the middle of the square
      const r = rng('OL08B'), L = [];
      for (let k = 1; k < 24; k++) { const R_ = k * .34, n = Math.floor(TAU * R_ / .36); for (let j = 0; j < n; j++) { const a = j / n * TAU + k; L.push([.31, .06, .3, ['#454a6a', '#3c4160', '#505676', '#424868'][Math.floor(r() * 4)], sin(a) * R_, -.06, cos(a) * R_, a]); } }
      s.add(B(50, .1, 30, '#262a44', 5, -.16, 0), bake(L, { cast: false }));
      // the five sides of the square: tenement roofs with lit windows
      const H = [], COL = ['#8a4a50', '#8a7040', '#40685a', '#70405a', '#4a5a80'];
      for (let i = 0; i < 5; i++) { const a = (i + .5) * TAU / 5 + PI, px = sin(a), pz = cos(a); for (let k = -3; k <= 3; k++) { const d = 3.75, x = px * d + pz * k * .72, z = pz * d - px * k * .72, h = .55 + r() * .5; H.push([.68, h, .75, COL[(i + k + 8) % 5], x, 0, z, a], [.74, .12, .84, '#5a2c30', x, h, z, a], [.74, .12, .42, '#6a3638', x, h + .12, z, a]); for (const q of [-.17, .17]) H.push([.14, .18, .05, r() < .6 ? '#ffd27a' : '#20203a', x - px * .39 + pz * q, h * .35, z - pz * .39 - px * q, a]); } }
      s.add(bake(H));
      s.add(...N(5, i => rod([V[i][0], .03, V[i][1]], [V[(i + 1) % 5][0], .03, V[(i + 1) % 5][1]], .045, '#6a78b0!')));

      let now = 0;
      const value = i => now >= s.wt(9, 'fifty') ? AFTER[i] : BEFORE[i];
      const glows = V.map(([x, z], i) => {
        s.add(G(C(.22, .28, .12, '#14182a', 0, 0, 0, 10), C(.07, .09, LH - .1, '#14182a', 0, .08, 0, 8), T(.44, .04, '#ffe9a0!', 0, .05, 0, 24).rx(PI / 2)).at(x, 0, z));
        const plate = texq(.66, .66, (g, W, Hh) => { const v = value(i), neg = v < 0; g.clearRect(0, 0, W, Hh); g.beginPath(); g.arc(W / 2, Hh / 2, W * .47, 0, TAU); g.fillStyle = neg ? '#c8202f' : '#fff3d6'; g.fill(); g.lineWidth = W * .07; g.strokeStyle = '#ffd27a'; g.stroke(); tx(g, num(v), W / 2, Hh / 2 + W * .03, W * .6, neg ? '#fff' : '#121a36', 'InterX', W * .76); }, 0, 0, 0, 0, { key: () => value(i), glow: 1, cut: true, res: 280 });
        face(plate).position.set(x, LH + .1, z); s.add(plate);
        const gl = T(.56, .06, '#ffe45a!', x, LH - .1, z, 32).rx(PI / 2); s.add(gl); return gl;
      });
      // strings of light between non-neighbours, each with its square
      const A = i => [V[i][0], .3, V[i][1]];
      const strings = PAIRS.map(([a, b], k) => { const m = rod(A(a), A(b), .03, '#ffc23f!'); s.add(m); return m; });
      const tags = PAIRS.map(([a, b], k) => {
        const tag = texq(.5, .34, (g, W, Hh) => { g.clearRect(0, 0, W, Hh); box(g, 0, 0, W, Hh, '#ffd23f', Hh * .28); tx(g, String(sq(now >= s.wt(9, 'fifty') ? AFTER : BEFORE, PAIRS[k])), W / 2, Hh / 2 + 3, Hh * .76, '#121a36', 'InterX', W * .85); }, 0, 0, 0, 0, { key: () => now >= s.wt(9, 'fifty') ? 1 : 0, glow: 1, cut: true, res: 280 });
        face(tag).position.set((V[a][0] + V[b][0]) / 2, .6, (V[a][1] + V[b][1]) / 2); s.add(tag); return tag;
      });
      // the light that carries the minus four to its neighbours
      const orbs = [1, 3].map(to => { const o = G(S(.16, '#ff4a3a!', 0, 0, 0, 1)); const lab = texq(.5, .34, (g, W, Hh) => { g.clearRect(0, 0, W, Hh); box(g, 0, 0, W, Hh, '#c8202f', Hh / 2); tx(g, '−4', W / 2, Hh / 2 + 3, Hh * .74, '#fff'); }, 0, 0, 0, 0, { glow: 1, cut: true, res: 280 }); face(lab).position.set(0, .3, .1); o.add(lab); o.to = to; s.add(o); return o; });

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const panel = texq(1000 / 240, 390 / 240, board(s), 0, 0, 0, 0, { key: words, glow: 1, res: 240 }); put(panel, 540, 385, 8); s.add(panel);

      // the corner of the square where the last word is had
      const Q_ = [[8, .1, 6, '#2a2c48', QX, -.1, 0]];
      for (let k = -4; k <= 4; k++) { const x = QX + k * .9, h = 2.4 + r() * 1.4, c = COL[(k + 9) % 5]; Q_.push([.86, h, .8, c, x, 0, -3.4]); for (let j = 0; j < 4; j++) for (const q of [-.2, .2]) if (.5 + j * .6 < h - .4) Q_.push([.2, .3, .06, r() < .5 ? '#ffd27a' : '#20203a', x + q, .5 + j * .6, -2.97]); Q_.push([.96, .16, .9, '#5a2c30', x, h, -3.4]); }
      s.add(bake(Q_), G(C(.05, .07, 2.3, '#14182a'), S(.16, '#ffe9a0!', 0, 2.4, 0, 1), T(.2, .03, '#14182a', 0, 2.25, 0, 16).rx(PI / 2)).at(QX + 1.1, 0, -.6));

      s.cam('top', EYE, LOOK, FOV);
      s.cam('wide2', [3.6, 12, 14], [0, 0, 0], 34);
      s.cam('fin', [QX - .6, 2.4, 11], [QX, 2.0, 0], 31);

      return (t) => {
        now = t; panel.visible = t >= s.wt(2) - .06;
        const on = (n, w) => t >= s.wt(n, w);
        // the strings go up one at a time during line 4, then stay
        const t0 = s.wt(4, 'not'), gap = (s.wt(4, 'pairs') - t0) / 5;
        strings.forEach((m, k) => { const u = eio((t - t0 - k * gap) / Math.max(.2, gap)); m.visible = u > 0; if (u > 0) { const [a, b] = PAIRS[k], p = A(a), q = A(b); setRod(m, p, p.map((v, j) => v + (q[j] - v) * u)); const cur = (k === 0 && on(5, 'difference') && !on(5, 'Add')) || (u < 1); m.scale.x = m.scale.z = cur ? 2.2 : 1; } });
        const tg = k => k === 0 ? s.wt(5, 'square') : s.wt(5, 'Add') + (k - 1) * .22;
        tags.forEach((m, k) => { const u = t - tg(k); m.visible = u >= 0; if (u >= 0) m.scale.setScalar(Math.max(.01, back(u / .22))); });
        const hi = [on(5, 'difference') && !on(5, 'Add') ? [0, 2] : [], on(9, 'minus') && !on(9, 'sixty') ? [2] : [], on(6, 'size') && !on(7) ? [2] : []].flat();
        glows.forEach((o, i) => { o.visible = hi.includes(i); o.scale.setScalar(1 + .08 * sin(t * 8)); });
        const a = s.wt(9, 'After'), b = s.wt(9, 'fifty');
        orbs.forEach(o => { const u = (t - a) / (b - a); o.visible = u >= 0 && u < 1; if (o.visible) { const e = eio(u), p = V[2], q = V[o.to]; o.position.set(p[0] + (q[0] - p[0]) * e, LH + .2 + .4 * sin(PI * e), p[1] + (q[1] - p[1]) * e); } });
      };
    },
    shots: `
1 cam wide2 pull | - | #whoosh ; #ding
2 cam top static keep | - | #ding@stops
3 cam top static keep | - | #chalk@score ; #chalk@zero ; #right@forever
4 cam top static keep | - | #ding@not ; #pop@five
5 cam top static keep | - | #chalk@difference ; #pop@square ; #count@Add
6 cam top static keep | - | #tick@two ; #tick@total ; #tick@size
7 cam top static keep | - | #chalk@one ; #right@two
8 cam top static keep | - | #chalk@zero ; #ding@moves
9 cam top static keep | - | #whoosh@After ; #right@fifty ; #ding@Eight#2
10 cam top static keep | - | #fanfare@ends
11 cu q static | q:smug+present | #creak
12 cam fin static | q:happy+rest | #whoosh
`,
  },
};
