// OL05A: Putnam 1992 A6, part 1. A planetarium dome: the ball floats over the star projector, the circle warm-up is a clock face thrown on the dome.
import { K } from '../../core/player.mjs';
const { G, B, C, S, T, D, Q, rod, setRod, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU, THREE } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), CX = 14;   // a level camera: 240 px = 1 unit at z = 0
const wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

// ---- the ball and its four dots
const BR = 1.25, BY = wy(660);
const unit = v => { const n = Math.hypot(...v); return v.map(x => x / n * BR); };
const DOTS = [[-.15, .95, .25], [-.9, -.3, .35], [.85, -.2, .48], [.2, -.35, -.92]].map(unit);
const EDGES = [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3]], FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]];
const FC = ['#ff6a8a', '#ffd23f', '#4be08a', '#b07aff'];
const tri = (a, b, c, col) => { const m = Q(1, 1, col); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1], 2)); g.computeVertexNormals(); m.geometry = g; return m; };

// ---- the clock: angles in degrees
const R0 = 1.4, CY = wy(590);
const at = (deg, r = R0) => [CX + r * cos(deg * PI / 180), CY + r * sin(deg * PI / 180), .06];
const px = p => [540 + (p[0] - CX) * 240, 960 - (p[1] - Y0) * 240];
const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * eio((t - a) / (b - a)); } return keys[keys.length - 1][1]; };
const AA = 150;
const clock = s => {
  const w = (n, x) => s.wt(n, x);
  const Bk = [[w(9, 'average'), 40], [w(9, 'average') + .8, 128], [w(9, 'gap#2') + .3, -8], [w(9, 'circle') - .1, 60]];
  const Ck = [[w(6, 'chance'), 278], [w(6, 'chance') + 1.1, 362], [w(8, 'lands') - .2, 362], [w(8, 'arc') + .2, 275]];
  return t => ({ b: track(Bk, t), c: track(Ck, t), showC: (t >= w(6, 'Three') + .5 && t < w(7)) || (t >= w(8, 'third') && t < w(9)), lines: t >= w(7, 'draw'), arcG: t >= w(8, 'arc'), arcB: t >= w(9, 'gap'), tri: (t >= w(6, 'triangle') && t < w(7)) || (t >= w(8, 'third') && t < w(9)) });
};
const inside = (a, b, c) => { const p = [a, b, c].map(d => [cos(d * PI / 180), sin(d * PI / 180)]); const x = (u, v) => u[0] * v[1] - u[1] * v[0]; const q = [x(p[0], p[1]), x(p[1], p[2]), x(p[2], p[0])]; return q.every(v => v > 0) || q.every(v => v < 0); };

const hud = (g, t, c, S_) => {
  const s = S_.show, w = (n, x, k) => s.wt(n, x, k), on = (n, x) => t >= w(n, x);
  if (t < w(3) - .06) {
    box(g, 50, 220, 980, 720, 'rgba(8,10,34,.9)', 36); g.strokeStyle = '#8fa8ff'; g.lineWidth = 6; rr(g, 66, 236, 948, 688, 26); g.stroke();
    tx(g, 'PUTNAM 1992 · A6', 540, 325, 84, '#ffd23f', 'Anton', 880);
    if (t < w(1, 'Can')) {
      tx(g, 'AMERICA’S HARDEST MATHS EXAM', 540, 435, 60, '#cdd8ff', 'Anton', 860);
      tx(g, 'HALF SCORE', 540, 560, 130, '#fff', 'Anton', 880); tx(g, '1 POINT OR LESS', 540, 710, 130, '#ff5a4a', 'Anton', 880);
      tx(g, 'out of 120', 540, 850, 76, '#fff', 'InterX', 800);
    } else if (t < w(2) - .06) { tx(g, 'CAN YOU', 540, 540, 190, '#fff', 'Anton', 880); tx(g, 'SOLVE IT?', 540, 760, 190, '#ffd23f', 'Anton', 880); }
    else {
      tx(g, 'THE MORNING PAPER', 540, 460, 76, '#fff', 'Anton');
      for (let i = 0; i < 6; i++) { const x = 105 + i * 148, lit = i === 5 && on(2, 'six'); box(g, x, 540, 132, 132, lit ? '#ffd23f' : '#2a3466', 20); tx(g, 'A' + (i + 1), x + 66, 610, 68, lit ? '#14183a' : '#dfe6ff', 'Anton', 110); }
      if (on(2, 'last')) tx(g, on(2, 'hardest') ? 'THE LAST. THE HARDEST.' : 'THE LAST.', 540, 790, 92, '#ff5a4a', 'Anton', 880);
    }
  } else if (t < w(6) - .06) {
    if (on(3, 'four')) pill(g, '4 random dots on a ball', 540, 225, 54, '#1c2452', '#fff');
    if (on(3, 'every')) pill(g, 'every spot equally likely', 540, 1040, 46, '#1c2452', '#cdd8ff');
    if (on(4, 'faces')) pill(g, '4 triangle faces', 540, 1115, 46, '#1c2452', '#ffd23f');
    if (on(5, 'centre')) pill(g, on(5, 'inside') ? 'chance the centre is INSIDE?' : 'the centre', 540, 298, 56, '#ffd23f', '#14183a');
  } else if (t < w(11) - .06) {
    const ck = S_.clk ||= clock(s), q = ck(t);
    if (!on(10, 'one')) pill(g, 'WARM-UP: a circle', 540, 180, 46, '#ffd23f', '#14183a');
    const lab = (deg, str, col = '#fff', r = R0 + .25) => { const [x, y] = px(at(deg, r)); box(g, x - 34, y - 34, 68, 68, '#14183a', 34); tx(g, str, x, y + 2, 46, col, 'InterX', 60); };
    lab(AA, 'A'); lab(q.b, 'B'); if (q.showC) lab(q.c, 'C', '#ffd23f');
    if (q.lines && t >= w(7, 'other')) { lab(AA + 180, 'A′', '#ff9d8a'); lab(q.b + 180, 'B′', '#ff9d8a'); }
    { const [x, y] = px(at(0, 0)); tx(g, 'centre', x + 22, y - 30, 36, '#cdd8ff', 'InterX', 200, 'left'); }
    if (q.tri && t < w(7)) { const yes = inside(AA, q.b, q.c); if (on(6, 'round')) pill(g, yes ? 'goes round the centre ✓' : 'misses the centre ✗', 540, 1010, 50, yes ? '#1f8a4a' : '#b3261e', '#fff'); if (on(6, 'chance')) pill(g, 'chance it goes round = ?', 540, 1105, 50, '#1c2452', '#ffd23f'); }
    if (t >= w(8, 'third') && t < w(9)) { const yes = inside(AA, q.b, q.c); pill(g, yes ? 'C on the far arc: goes round ✓' : 'C elsewhere: misses ✗', 540, 1045, 50, yes ? '#1f8a4a' : '#b3261e', '#fff'); }
    if (on(9, 'arc')) {
      box(g, 60, 975, 960, on(9, 'average') ? 170 : 80, 'rgba(14,20,52,.95)', 22);
      if (on(9, 'gap')) { tx(g, 'far arc  A′B′', 300, 1015, 46, '#ffd23f', 'InterX', 420); tx(g, '=', 540, 1015, 56); tx(g, 'gap  AB', 780, 1015, 46, '#6fc4ff', 'InterX', 420); }
      else tx(g, 'far arc  A′B′', 540, 1015, 46, '#ffd23f');
      if (on(9, 'average')) tx(g, on(9, 'quarter') ? 'average gap = ¼ of the circle' : 'gap: from 0 up to half a circle', 540, 1100, 48, '#fff', 'InterX', 900);
    }
    if (on(10, 'one')) { const k = back((t - w(10, 'one')) / .25); g.save(); g.translate(540, 162); g.scale(Math.max(.01, k), Math.max(.01, k)); box(g, -285, -55, 570, 110, '#ffd23f', 55); tx(g, 'CIRCLE: 1 in 4', 0, 4, 70, '#14183a', 'Anton', 520); g.restore(); }
  } else {
    box(g, 190, 180, 700, 90, '#1c2452', 45); tx(g, 'circle: 1 in 4', 540, 227, 54, '#cdd8ff');
    pill(g, 'BALL: ?', 540, 345, 80, '#ffd23f', '#14183a');
    if (on(11, 'comment') && !on(12)) pill(g, 'comment your guess', 540, 1080, 56, '#2f5bff', '#fff');
    const e = t - w(12);
    if (e >= 0) {
      g.fillStyle = `rgba(6,8,26,${.82 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
      const k = back(e / .25); g.save(); g.translate(540, 470); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
      tx(g, 'the ball, solved', 540, 700, 82);
      if (on(12, 'Follow')) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 905); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92); g.restore(); tx(g, 'so you don’t miss it', 540, 1055, 52); }
    }
  }
  pill(g, 'PART 1/2', 150, 118, 40, '#ffd23f', '#14183a');
};

export default {
  OL05A: {
    mood: 'night', hook: false, noend: true, music: 'lofi*.5', apron: false, look: { bgt: [.01, .015, .06], bgb: [.04, .05, .14], bloom: .45, vig: .42, key: [.9, .95, 1.15] }, cast: {}, hud,
    set(s) {
      // the planetarium: dome ribs, a field of stars, a horizon ledge, rings of seats, the star projector
      const r = rng('OL05A'), L = [];
      for (let i = 0; i < 420; i++) { const x = -11 + r() * 37, y = .9 + r() * 12, v = .016 + r() * r() * .05; L.push([v, v, v, r() < .2 ? '#ffe2a8!' : '#e8efff!', x, y, -5 - r() * 2]); }
      s.add(bake(L, { cast: false }));
      for (const X of [0, CX]) for (const q of [4.9, 7.6]) s.add(T(q, .045, '#2c3670', X, .9, -4.6, 48, {}, PI));
      s.add(B(44, .1, 16, '#171a34', 7, -.1, 2), B(44, .9, .3, '#10132a', 7, 0, -4.5), B(44, .06, .32, '#5a6ad0!', 7, .9, -4.5));
      const seat = (x, z, ry) => G(B(.6, .12, .6, '#4a2350', 0, .38, 0), B(.6, .72, .14, '#6a2f6a', 0, .42, -.3).rx(-.45), B(.08, .5, .5, '#2a2440', -.33, 0, 0), B(.08, .5, .5, '#2a2440', .33, 0, 0)).at(x, 0, z).ry(ry);
      for (const X of [0, CX]) for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 11; i++) { const a = -1.9 + i * .38, q = 3.0 + ring * 1.2; s.add(seat(X + sin(a) * q, 1.0 - cos(a) * q * .8, -a)); }
      s.add(G(C(.5, .75, .5, '#2b2f4a', 0, 0, 0, 16), C(.1, .14, 1.0, '#8a90b0', 0, .5, 0, 10), rod([-.55, 1.6, 0], [.55, 1.6, 0], .09, '#8a90b0'), ...[-1, 1].map(q => G(S(.34, '#353a5c', 0, 0, 0, 2), ...N(14, i => { const a = i * 2.4, y = 1 - 2 * (i + .5) / 14, m = Math.sqrt(1 - y * y); return S(.045, '#fff4c0!', cos(a) * m * .34, y * .34, sin(a) * m * .34, 0); })).at(q * .72, 1.6, 0))).at(0, 0, -.2));

      // ---- the ball
      const ball = G(); ball.position.set(0, BY, 0);
      ball.add(S(BR, '#5f8fff@.10', 0, 0, 0, 3), ...[0, .6, -.6].map(y => T(Math.sqrt(1 - y * y) * BR, .012, '#6f86d8!', 0, y * BR, 0, 48).rx(PI / 2)), ...N(3, i => T(BR, .012, '#6f86d8!', 0, 0, 0, 48).ry(i * PI / 3)));
      const centre = S(.08, '#ffffff!', 0, 0, 0, 2), halo = S(.18, '#ffd23f!@.3', 0, 0, 0, 2); ball.add(centre, halo);
      const dots = DOTS.map(p => G(S(.11, '#ffd23f!', 0, 0, 0, 2), S(.19, '#ffd23f!@.25', 0, 0, 0, 2)).at(...p)); ball.add(...dots);
      const edges = EDGES.map(([a, b]) => rod(DOTS[a], DOTS[b], .022, '#ffffff!')); ball.add(...edges);
      const faces = FACES.map((f, i) => tri(DOTS[f[0]], DOTS[f[1]], DOTS[f[2]], FC[i] + '!@.2')); ball.add(...faces);
      s.add(ball);

      // ---- the clock
      const ck = clock(s);
      s.add(D(R0 + .12, '#141c48', CX, CY, -.06, 64), T(R0, .035, '#cdd8ff!', CX, CY, 0, 72), T(R0 + .14, .05, '#b8934a', CX, CY, -.04, 72), ...N(12, i => rod(at(i * 30, R0 - .16).map((v, k) => k === 2 ? 0 : v), at(i * 30, R0 - .06).map((v, k) => k === 2 ? 0 : v), .018, '#8a96c8!')), S(.085, '#ffffff!', CX, CY, .06, 2), rod([CX, 0, -.2], [CX, CY - R0 - .15, -.1], .09, '#2b2f4a'));
      const dot = c => { const m = G(S(.11, c + '!', 0, 0, 0, 2), S(.2, c + '!@.25', 0, 0, 0, 2)); s.add(m); return m; };
      const dA = dot('#ffffff'), dB = dot('#ffffff'), dC = dot('#ffd23f'), eA = dot('#ff8a70'), eB = dot('#ff8a70');
      const line = c => { const m = rod([0, 0, 0], [0, 1, 0], .025, c); s.add(m); return m; };
      const ab = line('#ffffff!'), good = N(2, () => line('#4be08a!')), bad = N(2, () => line('#ff6a5a!')), lA = line('#ff8a70!'), lB = line('#ff8a70!');
      const beads = c => N(180, i => { const m = S(.05, c + '!', ...at(i * 2), 1); s.add(m); return m; });
      const gold = beads('#ffd23f'), blue = beads('#4fb8ff');
      const arc = (list, from, to, show, grow) => { const span = ((to - from) % 360 + 360) % 360; list.forEach((m, i) => { const d = ((i * 2 - from) % 360 + 360) % 360; m.visible = show && d <= span * grow; }); };

      s.cam('open', [0, 2.4, 19], [0, 3.7, 0], 34);
      s.cam('ball', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('clock', [CX, Y0, DIST], [CX, Y0, 0], 30);
      s.cam('guess', [-4.2, 3.6, 16], [0, 3.5, 0], 31);

      const w = (n, x) => s.wt(n, x);
      return (t) => {
        // ball: dots land one by one, then edges, then faces
        const t4 = w(3, 'four');
        dots.forEach((m, i) => { const u = t < w(3) - .1 ? 9 : t - t4 - i * .45; m.visible = u >= 0; m.scale.setScalar(Math.max(.01, back(u / .25))); });
        const joined = t < w(3) - .1;
        edges.forEach((m, i) => { const u = joined ? 9 : t - w(4) - i * .2; m.visible = u >= 0; if (u >= 0) { const [a, b] = EDGES[i], k = eo(u / .3); setRod(m, DOTS[a], DOTS[a].map((v, j) => v + (DOTS[b][j] - v) * k)); } });
        faces.forEach((m, i) => m.visible = joined || t >= w(4, 'triangle') + i * .22);
        const ask = t >= w(5, 'centre'); centre.visible = halo.visible = ask; halo.scale.setScalar(1 + .25 * sin(t * 5));
        ball.rotation.y = .3 * sin(t * .45);
        // clock
        const q = ck(t);
        const put = (m, deg, show) => { m.position.set(...at(deg)); m.visible = show; };
        put(dA, AA, t >= w(6, 'Three')); put(dB, q.b, t >= w(6, 'Three') + .25); put(dC, q.c, q.showC);
        const pts = [at(AA), at(q.b), at(q.c)], yes = inside(AA, q.b, q.c);
        ab.visible = t >= w(6, 'triangle'); if (ab.visible) setRod(ab, pts[0], pts[1]);
        [good, bad].forEach((set, j) => set.forEach((m, i) => { m.visible = q.tri && yes === (j === 0); if (m.visible) setRod(m, pts[i + 1], pts[(i + 2) % 3]); }));
        const k = eo((t - w(7, 'draw')) / .7), k2 = eo((t - w(7, 'through')) / .8);
        [[lA, AA, eA, k], [lB, q.b, eB, k2]].forEach(([m, a, e, u]) => { m.visible = q.lines && u > 0; if (m.visible) { const p = at(a), o = at(a + 180); setRod(m, p, p.map((v, j) => v + (o[j] - v) * u)); } put(e, a + 180, q.lines && u >= 1); });
        arc(gold, q.b + 180, AA + 180, q.arcG, eo((t - w(8, 'arc')) / .5));
        arc(blue, q.b, AA, q.arcB, eo((t - w(9, 'gap')) / .5));
      };
    },
    shots: `
1 cam open static | - | #whoosh ; #wrong:.4@hundred
.@Can cam open static | - | #ding
2 cam open static | - | #pop@six ; #gong:.4@hardest
3 cam ball static | - | #pop@four ; #pop@dots ; #tick@random#1 ; #ding@equally
4 cam ball static | - | #swish ; #pop@faces
5 cam ball static | - | #ding@centre ; #riser:.4@inside
6 cam clock static | - | #pop@Three ; #tick@triangle ; #swish@chance
7 cam clock static | - | #tick@two ; #swish@draw ; #swish@through
8 cam clock static | - | #ding@arc ; #wrong:.4@third ; #right@arc
9 cam clock static | - | #ding@gap ; #swish@average ; #right@quarter
10 cam clock static | - | #fanfare@four
11 cam guess static | - | #ding@ball
12 cam guess pull | - | #whoosh ; #ding@Follow
`,
  },
};
