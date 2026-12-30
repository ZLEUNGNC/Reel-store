// OL05B: Putnam 1992 A6, part 2. The observatory under the copper dome: a brass astrolabe for the circle, a brass armillary sphere for the ball.
import { K } from '../../core/player.mjs';
const { G, B, C, S, T, D, rod, setRod, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), AX = -14;   // a level camera: 240 px = 1 unit at z = 0
const wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const line2 = (g, a, b, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); };
const disc = (g, p, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.fill(); };

// ---- the circle: two lines through the centre (degrees), the third dot
const R0 = 1.15, CY = wy(567), L1 = 160, L2 = 55, THIRD = [285, 112];
const COMBOS = [[0, 0], [0, 1], [1, 0], [1, 1]];
const dir = d => [cos(d * PI / 180), sin(d * PI / 180)];
const inside = (a, b, c) => { const p = [a, b, c].map(dir); const x = (u, v) => u[0] * v[1] - u[1] * v[0]; const q = [x(p[0], p[1]), x(p[1], p[2]), x(p[2], p[0])]; return q.every(v => v > 0) || q.every(v => v < 0); };
const ends = k => [L1 + 180 * COMBOS[k][0], L2 + 180 * COMBOS[k][1]];
const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * eio((t - a) / (b - a)); } return keys[keys.length - 1][1]; };
const circle = s => {
  const w = (n, x) => s.wt(n, x);
  const third = [[w(4) + .1, THIRD[0]], [w(4, 'is,') + .3, THIRD[1]]];
  return t => {
    const c = track(third, t);
    let pick = 0;
    if (t >= w(3, 'choose')) pick = [0, 2, 0, 1][Math.min(3, Math.floor((t - w(3, 'choose')) / .8))];
    if (t >= w(3, 'ways')) pick = 0;
    // line 4: walk the four ways, and stop on the one that works
    const win = [0, 1, 2, 3].find(k => inside(...ends(k), c));
    if (t >= w(4, 'exactly')) { const i = Math.floor((t - w(4, 'exactly')) / .45); pick = i < 4 ? i : win; }
    return { c, pick, win };
  };
};

// ---- the ball: three lines, the fourth dot, and which end of each line traps the centre
const BR = 1.1, BY = wy(610);
const norm = v => { const n = Math.hypot(...v); return v.map(x => x / n); };
const U3 = [norm([.99, .12, .1]), norm([-.09, .99, .12]), norm([-.32, -.22, .92])];
const DD = norm([.34, .61, .72]);   // the fourth dot
const det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - b[0] * (a[1] * c[2] - a[2] * c[1]) + c[0] * (a[1] * b[2] - a[2] * b[1]);
const NEG = DD.map(x => -x);
const CO = (() => { const d = det(...U3); return [det(NEG, U3[1], U3[2]) / d, det(U3[0], NEG, U3[2]) / d, det(U3[0], U3[1], NEG) / d]; })();   // -D = c1 u1 + c2 u2 + c3 u3
const GOOD = CO.map(c => c > 0 ? 1 : -1);
const EIGHT = N(8, i => [i & 4 ? -1 : 1, i & 2 ? -1 : 1, i & 1 ? -1 : 1]);
const WIN = EIGHT.findIndex(e => e.every((v, j) => v === GOOD[j]));
const end = (j, e, r = BR) => U3[j].map(x => x * e * r);
const TURN = -.42, LC = ['#ff6a5a', '#4fb8ff', '#4be08a'];
const flat = (p, cx, cy, r) => [cx + (p[0] * .92 - p[2] * .45) * r, cy - (p[1] - (p[2] * .92 + p[0] * .39) * .2) * r];   // a small drawing of a 3D point
const thumb = (g, e, x, y, w, h, st) => {
  box(g, x, y, w, h, st === 'win' ? '#1f8a4a' : '#1a2140', 18); if (st === 'win') { g.strokeStyle = '#ffd23f'; g.lineWidth = 6; rr(g, x, y, w, h, 18); g.stroke(); }
  const cx = x + w / 2, cy = y + h / 2, r = h * .44, P = [...e.map((v, j) => flat(U3[j].map(q => q * v), cx, cy, r)), flat(DD, cx, cy, r)];
  g.strokeStyle = '#9aa8d8'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r * 1.04, 0, TAU); g.stroke();
  for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) line2(g, P[a], P[b], '#dfe6ff', 3);
  P.forEach((p, j) => disc(g, p, 13, j < 3 ? LC[j] : '#ffffff')); disc(g, [cx, cy], 6, '#ffd23f');
};

const hud = (g, t, c, S_) => {
  const s = S_.show, w = (n, x, k) => s.wt(n, x, k), on = (n, x) => t >= w(n, x);
  const sx = (X, p) => { const k = DIST / (DIST - (p[2] || 0)); return [540 + (p[0] - X) * 240 * k, 960 - (p[1] - Y0) * 240 * k]; };
  if (t < w(2) - .06) {
    box(g, 50, 230, 980, 690, 'rgba(24,12,6,.92)', 36); g.strokeStyle = '#e0a860'; g.lineWidth = 6; rr(g, 66, 246, 948, 658, 26); g.stroke();
    tx(g, 'PUTNAM 1992 · A6', 540, 335, 88, '#ffd23f', 'Anton', 880);
    tx(g, 'HALF SCORE ≤ 1 OUT OF 120', 540, 450, 64, '#ff8a6a', 'Anton', 880);
    tx(g, '4 RANDOM DOTS', 540, 585, 124, '#fff', 'Anton', 880); tx(g, 'ON A BALL', 540, 720, 124, '#fff', 'Anton', 880);
    if (on(1, 'Four')) tx(g, 'centre inside the pyramid?', 540, 845, 60, '#ffe2b0', 'InterX', 860);
  } else if (t < w(5) - .06) {
    const ck = S_.circ ||= circle(s), q = ck(t);
    if (!on(4, 'one')) pill(g, 'circle again: pick LINES', 540, 180, 46, '#ffd23f', '#2a1608');
    const X = AX, pt = (d, r = R0 + .24) => sx(X, [X + r * cos(d * PI / 180), CY + r * sin(d * PI / 180), 0]);
    const lab = (d, str, col, r) => { const [x, y] = pt(d, r); box(g, x - 36, y - 36, 72, 72, '#2a1608', 36); tx(g, str, x, y + 2, 44, col, 'InterX', 62); };
    if (t < w(3)) { if (on(2, 'two')) { lab(L1, '1', '#ff8a70'); lab(L1 + 180, '2', '#ff8a70'); } }
    else {
      const e = ends(q.pick); if (on(3, 'third')) lab(q.c, 'C', '#ffd23f', q.c > 180 ? R0 - .27 : undefined); if (on(3, 'choose')) { lab(e[0], 'A', '#ff8a70'); lab(e[1], 'B', '#6fc4ff'); }
      if (on(3, 'four')) COMBOS.forEach((cm, k) => {
        const x = 62 + k * 244, y = 872, cx = x + 112, cy = y + 78, r = 58, ev = on(4, 'exactly') && t >= w(4, 'exactly') + k * .45, yes = inside(...ends(k), q.c);
        if (!on(3, 'ways') && k > (t - w(3, 'four')) / .25) return;
        box(g, x, y, 224, 156, ev && yes ? '#1f8a4a' : '#2a1a10', 18); if (q.pick === k && on(4, 'exactly')) { g.strokeStyle = '#ffd23f'; g.lineWidth = 7; rr(g, x, y, 224, 156, 18); g.stroke(); }
        g.strokeStyle = '#d9b080'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
        const P = [...ends(k), q.c].map(d => [cx + r * cos(d * PI / 180), cy - r * sin(d * PI / 180)]);
        for (let i = 0; i < 3; i++) line2(g, P[i], P[(i + 1) % 3], '#fff', 4); disc(g, P[0], 10, '#ff6a5a'); disc(g, P[1], 10, '#4fb8ff'); disc(g, P[2], 10, '#ffd23f'); disc(g, [cx, cy], 6, '#ffffff');
        if (ev) tx(g, yes ? '✓' : '✗', x + 196, y + 32, 44, yes ? '#fff' : '#ff6a5a');
      });
      if (on(3, 'two#4')) pill(g, on(3, 'ways') ? '2 × 2 = 4 ways' : '2 × 2', 540, 1088, 56, '#2a1608', '#fff');
    }
    if (on(4, 'one')) { const k = back((t - w(4, 'one')) / .25); g.save(); g.translate(540, 162); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -360, -56, 720, 112, '#1f8a4a', 56); tx(g, on(4, 'Same') ? 'CIRCLE: 1 in 4  ✓ same' : 'CIRCLE: 1 in 4', 0, 4, 66, '#fff', 'Anton', 660); g.restore(); }
  } else if (t < w(11) - .06) {
    const P = p => sx(0, [p[0] * cos(TURN) + p[2] * sin(TURN), BY + p[1], p[2] * cos(TURN) - p[0] * sin(TURN)]), dl = P(DD.map(x => x * BR));
    const lab = (p, str, col = '#fff', size = 40) => { g.font = `${size}px InterX`; const wd = g.measureText(str).width + 26; box(g, p[0] - wd / 2, p[1] - size * .72, wd, size * 1.44, 'rgba(22,12,8,.9)', size * .7); tx(g, str, p[0], p[1] + 2, size, col); };
    if (on(5, 'fourth')) lab([dl[0] + 40, dl[1] - 46], '4th dot');
    if (t < w(9) - .06) {
      if (on(6, 'two')) { const str = on(6, 'Eight') ? '2 × 2 × 2 = 8 ways' : on(6, 'two#4') ? '2 × 2 × 2' : on(6, 'two#3') ? '2 × 2' : '2'; pill(g, str, 540, 205, 62, '#2a1608', '#fff'); }
      else pill(g, 'now the ball', 540, 205, 54, '#ffd23f', '#2a1608');
    }
    // the eight choices
    if (on(6, 'Eight')) EIGHT.forEach((e, i) => {
      if (t < w(6, 'Eight') + i * .14) return;
      const x = 62 + (i % 4) * 244, y = 872 + Math.floor(i / 4) * 140, solved = on(7, 'one');
      thumb(g, e, x, y, 224, 132, solved && i === WIN ? 'win' : '');
      if (solved && i !== WIN) { box(g, x, y, 224, 132, 'rgba(8,5,3,.55)', 18); }
      if (on(9, 'equally')) tx(g, '⅛', x + 190, y + 32, 44, '#ffd23f');
    });
    if (on(7, 'one') && t < w(8)) pill(g, 'exactly 1 of the 8 traps it', 540, 312, 48, '#1f8a4a', '#fff');
    if (t >= w(8) && t < w(9) - .06) {
      if (on(8, 'pull')) { const p = P(DD.map(x => x * BR * .55)); lab([p[0] + 118, p[1]], 'pull', '#ffd23f'); }
      if (on(8, 'picks')) { const p = P(NEG.map(x => x * BR)); lab([p[0] - 250, p[1] + 6], 'must cancel it', '#ff9d8a'); }
      if (on(8, 'one')) pill(g, on(8, 'exactly#2') ? 'each line: only ONE end works' : 'each line: one end', 540, 312, 48, '#2a1608', '#ffd23f');
    }
    if (t >= w(9) - .06) {
      if (t < w(10)) pill(g, on(9, 'same') ? 'random line + random end = random dot' : 'random line + random end', 540, 205, 46, '#2a1608', '#fff');
      else { const k = back((t - w(10, 'eight')) / .25); pill(g, 'circle: 1 in 4', 540, 128, 40, '#2a1608', '#d9c4a8'); if (on(10, 'eight')) { g.save(); g.translate(540, 245); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -420, -62, 840, 124, '#ffd23f', 62); tx(g, on(10, 'Twelve') ? 'BALL: 1 in 8 = 12.5%' : 'BALL: 1 in 8', 0, 4, 80, '#2a1608', 'Anton', 780); g.restore(); } }
    }
  } else if (t >= w(12) - .06) {
    pill(g, 'BALL: 1 in 8', 540, 215, 70, '#ffd23f', '#2a1608');
    if (on(12, '15000')) pill(g, '15,000+ students', 540, 1015, 54, '#2a1608', '#fff');
    if (on(12, 'simplytk.com')) pill(g, 'simplytk.com', 540, 1105, 54, '#2f5bff', '#fff');
  }
  pill(g, 'PART 2/2', 150, 100, 40, '#ffd23f', '#2a1608');
};

export default {
  OL05B: {
    mood: 'warm', hook: false, nofeat: true, music: 'spy*.5', apron: false, look: { bgt: [.02, .02, .07], bgb: [.1, .07, .08], bloom: .35, vig: .45, key: [1.2, 1.02, .82] }, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['shrug'] }, stk: { q: '4 random dots on a ball. Chance the centre is inside?', a: ['1/8', '1/4', '1/2'], ok: 0 },
    cast: { q: ['s6 h:curly/ginger t:hoodie/forest l:navy', 13.6, .5, -8, { to: 'cam' }] },
    set(s) {
      // the observatory: panelled wall, the copper dome with its open slit, plank floor
      const r = rng('OL05B'), L = [];
      for (let x = -19; x < 20; x += .8) { if (abs(x - 3.4) < 1.1 || abs(x + 10.6) < 1.1) continue; L.push([.77, 9, .2, r() < .5 ? '#2c1c22' : '#261820', x, 0, -3]); }
      for (const X of [3.4, -10.6]) { L.push([2.3, 1.4, .2, '#261820', X, 0, -3]); for (let i = 0; i < 90; i++) { const v = .02 + r() * .035; L.push([v, v, v, '#eef2ff!', X - 1.6 + r() * 3.2, 1.4 + r() * 7, -4.5]); } for (const e of [-1.12, 1.12]) L.push([.14, 9, .34, '#c07a48', X + e, 0, -2.9]); }
      L.push([42, .34, .36, '#b06a3c', 0, 1.35, -2.82], [42, .24, .3, '#b06a3c', 0, 6.9, -2.82], [42, .1, 14, '#6a4428', 0, -.1, 3]);
      for (let i = 0; i < 60; i++) L.push([.03, .006, 14, '#4e3018', -20 + i * .7, 0, 3]);
      s.add(bake(L));
      for (const x of [-16.5, -2.9, 2.2, 11.4, 16]) s.add(G(C(.11, .18, .24, '#ffdf9a!', 0, 0, 0, 12), rod([0, .1, 0], [0, .1, -.3], .03, '#c49a4a')).at(x, 4.9, -2.55));
      // the telescope
      s.add(G(rod([0, 0, .4], [.1, 1.5, 0], .07, '#5a3a1c'), rod([-.6, 0, -.2], [.1, 1.5, 0], .07, '#5a3a1c'), rod([.7, 0, -.2], [.1, 1.5, 0], .07, '#5a3a1c'), rod([-.5, 1.1, 0], [1.3, 2.9, -.5], .2, '#c49a4a', 14), rod([1.3, 2.9, -.5], [1.75, 3.34, -.62], .27, '#8a6428', 14)).at(2.45, 0, -1.3));
      // ---- the astrolabe (circle)
      const ck = circle(s);
      const P = (d, r_ = R0) => [AX + r_ * cos(d * PI / 180), CY + r_ * sin(d * PI / 180), .08];
      s.add(D(R0 + .1, '#f1e2bc', AX, CY, -.04, 64), T(R0, .03, '#3a2210', AX, CY, .02, 72), T(R0 + .14, .07, '#c49a4a', AX, CY, 0, 72), ...N(36, i => rod(P(i * 10, R0 - (i % 3 ? .07 : .14)), P(i * 10, R0 - .03), .01, '#8a6a3a')), S(.075, '#1a0e06', AX, CY, .08, 2), T(.3, .05, '#c49a4a', AX, CY + R0 + .45, 0, 24), rod([AX, 0, -.2], [AX, CY - R0 - .1, -.1], .1, '#8a6428'), C(.6, .8, .2, '#5a3a1c', AX, 0, -.2, 20));
      const line = (c, rad = .032) => { const m = rod([0, 0, 0], [0, 1, 0], rad, c); s.add(m); return m; };
      const dot = c => { const m = S(.11, c, 0, 0, 0, 2); s.add(m); return m; };
      const l1 = line('#c8332a'), l2 = line('#1668d6'), sides = N(3, () => line('#3a2210', .026));
      const e1 = dot('#c8332a!'), e2 = dot('#c8332a!'), dA = dot('#e8453a!'), dB = dot('#2f8fff!'), dC = dot('#e8a000!');

      // ---- the armillary sphere (ball)
      const ball = G(); ball.position.set(0, BY, 0);
      ball.add(S(BR, '#ffcf8a@.08', 0, 0, 0, 3), T(BR, .016, '#a07c3a', 0, 0, 0, 56), T(BR, .016, '#a07c3a', 0, 0, 0, 56).rx(PI / 2), T(BR, .012, '#a07c3a', 0, 0, 0, 56).ry(PI / 2), S(.09, '#ffd23f!', 0, 0, 0, 2));
      const glow = c => G(S(.105, c + '!', 0, 0, 0, 2), S(.18, c + '!@.25', 0, 0, 0, 2));
      const lines = U3.map((u, j) => { const m = rod(end(j, -1), end(j, 1), .034, LC[j] + '!'); ball.add(m); return m; });
      const caps = U3.map((u, j) => [1, -1].map(e => { const m = glow(LC[j]).at(...end(j, e)); ball.add(m); return m; }));
      const dD = glow('#ffffff').at(...DD.map(x => x * BR)); ball.add(dD);
      const pts = [0, 1, 2].map(j => end(j, GOOD[j])).concat([DD.map(x => x * BR)]);
      const pyr = []; for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) { const m = rod(pts[a], pts[b], .016, '#ffffff!'); ball.add(m); pyr.push(m); }
      const arrow = (a, b, c) => { const d = [0, 1, 2].map(i => b[i] - a[i]), n = Math.hypot(...d), u = d.map(x => x / n), neck = a.map((v, i) => v + u[i] * (n - .2)); const head = rod(neck, b, .09, c); const g = G(rod(a, neck, .04, c), head); head.geometry = new K.THREE.ConeGeometry(1, 1, 12).translate(0, .5, 0); head.scale.x = head.scale.z = .1; ball.add(g); return g; };
      const pull = arrow([0, 0, 0], DD.map(x => x * BR * .85), '#ffd23f!');
      // three steps, tip to tail, that together cancel the pull
      let p0 = [0, 0, 0]; const steps = CO.map((v, j) => { const p1 = p0.map((q, i) => q + U3[j][i] * v * BR); const a = arrow(p0, p1, LC[j] + '!'); p0 = p1; return a; });
      const anti = S(.13, '#ff9d8a!@.6', ...NEG.map(x => x * BR), 2); ball.add(anti);
      // random line, then random end: the dots it leaves behind
      const rr_ = rng('ends'), tries = N(5, i => { const z = -.8 + rr_() * 1.6, a = -1.4 + i * 1.33, m = Math.sqrt(1 - z * z), u = [m * cos(a) * BR, m * sin(a) * BR, z * BR], e = [1, -1, -1, 1, -1][i]; const ln = rod(u.map(x => -x), u, .018, '#ffffff!'), d = glow('#ffd23f').at(...u.map(x => x * e)); ball.add(ln, d); return { ln, d }; });
      s.add(ball);
      // its stand
      s.add(G(T(BR + .12, .06, '#8a6428', 0, BY, 0, 40, {}, PI).rz(0), rod([0, 0, -.1], [0, BY - BR - .08, -.1], .09, '#8a6428'), C(.55, .8, .2, '#5a3a1c', 0, 0, -.1, 20)));
      const arc_ = s.scene.children[s.scene.children.length - 1].children[0]; arc_.position.set(0, BY, 0); arc_.rotation.z = PI;
      // the visitor's corner: a star chart on an easel
      s.add(G(B(1.7, 1.3, .08, '#f1e2bc', 0, 1.1, 0), ...N(16, i => S(.025, '#3a2a6a', -.7 + (i * .618 % 1) * 1.4, 1.2 + (i * .377 % 1) * 1.1, .06, 0)), rod([-.6, 0, .2], [-.3, 2.5, -.1], .05, '#7a5030'), rod([.6, 0, .2], [.3, 2.5, -.1], .05, '#7a5030')).at(15.1, 0, -1.2));

      s.cam('open', [1.2, 3.9, 17], [.3, 3.2, 0], 31);
      s.cam('astro', [AX, Y0, DIST], [AX, Y0, 0], 30);
      s.cam('arm', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('visit', [14.2, 2.0, 9.6], [13.8, 1.3, 0], 30);

      const w = (n, x) => s.wt(n, x);
      return (t) => {
        // circle
        const q = ck(t), e = t < w(3) ? [L1, L2] : ends(q.pick);
        const show1 = t >= w(2, 'lines'), two = t >= w(3, 'two');
        l1.visible = show1; if (show1) { const u = eo((t - w(2, 'lines')) / .6), a = P(L1), b = P(L1 + 180); setRod(l1, a, a.map((v, i) => v + (b[i] - v) * u)); }
        l2.visible = two; if (two) setRod(l2, P(L2), P(L2 + 180));
        [[e1, L1], [e2, L1 + 180]].forEach(([m, d], i) => { m.visible = t >= w(2, 'two') + i * .35 && t < w(3); m.position.set(...P(d)); });
        const ch = t >= w(3, 'choose'), hasC = t >= w(3, 'third');
        dA.visible = dB.visible = ch; dA.position.set(...P(e[0])); dB.position.set(...P(e[1]));
        dC.visible = hasC; dC.position.set(...P(q.c));
        const tp = [P(e[0]), P(e[1]), P(q.c)]; sides.forEach((m, i) => { m.visible = ch && hasC; if (m.visible) setRod(m, tp[i], tp[(i + 1) % 3]); });
        // ball
        const eight = t >= w(5) - .1, rnd = t >= w(9) - .06 && t < w(10), why = t >= w(8) && t < w(9) - .06;
        lines.forEach((m, j) => m.visible = !rnd && t >= w(5, 'three') + j * .45);
        dD.visible = !rnd && t >= w(5, 'fourth');
        // line 6 runs through the eight choices on the big sphere; line 7 stops on the one that works
        let pick = null;
        if (t >= w(6, 'Eight') && t < w(7, 'one')) pick = EIGHT[Math.floor((t - w(6, 'Eight')) / .4) % 8];
        else if (t >= w(7, 'one') && !why) pick = GOOD;
        caps.forEach((c, j) => [1, -1].forEach((v, k) => {
          let show = !rnd && t >= w(6, 'Each') + k * .4 && t < w(6, 'Eight');
          if (pick) show = pick[j] === v;
          if (why) show = t >= w(8, 'line') + j * .55 && GOOD[j] === v;
          if (rnd) show = false;
          c[k].visible = show; c[k].scale.setScalar(why && show ? 1.15 + .1 * sin(t * 6) : 1);
        }));
        pyr.forEach(m => m.visible = t >= w(7, 'traps') && !why && !rnd && eight);
        pull.visible = why && t >= w(8, 'pull');
        anti.visible = why && t >= w(8, 'picks');
        steps.forEach((m, j) => m.visible = why && t >= w(8, 'line') + j * .55);
        const k = rnd ? Math.floor((t - w(9) + .06) / .8) : -1, frac = rnd ? (t - w(9) + .06) / .8 - k : 0;
        tries.forEach((o, i) => { o.ln.visible = rnd && i === k && k < 5; o.d.visible = rnd && (i < k || i === k && frac > .45); });
        ball.rotation.y = TURN + (why ? 0 : .08 * sin(t * .5));
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@Four
2 cam astro static | - | #swish@lines ; #pop@two
3 cam astro static | - | #swish@two ; #pop@third ; #tick@choose ; #ding@ways
4 cam astro static | - | #swish@Whatever ; #tick@exactly ; #right@four ; #ding@Same
5 cam arm static | - | #pop@three ; #pop@fourth
6 cam arm static | - | #tick@two ; #count@Eight
7 cam arm static | - | #right@one
8 cam arm static | - | #swish@pull ; #ding@picks ; #pop@line ; #ding@exactly#2
9 cam arm static | - | #tick@picking ; #tick@random#2 ; #ding@equally
10 cam arm static | - | #fanfare@eight
11 cu q static | q:flat+shrug@half | #wah:.5@Everyone
12 cam open static | q:happy+rest | #ding
`,
  },
};
