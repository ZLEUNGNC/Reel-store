// Paper, batch 5 (4): five stones in a zen sand garden, a slice through the sea and three robots on the moon (filter: paper). Runs on core/lesson.mjs
import { G, B, R, C, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { lesson, orbit, guest, mouth, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
// an upright piece of paper (facing +z) and a flat one lying on the ground
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const lie = (pts, c, x, y, z, d = .05) => G(poly(pts, d, c).rx(-PI / 2)).at(x, y, z);
const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .66, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const keys = (at, el, rest, wide, ask, wk) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: wide }, 1.7], [ask, { ...rest, h: wide * 1.03 }, 1], [`${wk}+-.8`, rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));
const pop = (o, k, sc = 1) => { o.visible = k > .01; o.scale.setScalar(Math.max(.01, k >= 1 ? sc : back(k) * sc)); };
// piecewise path through [time, value, straight?] points
const along = (K, t) => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x, lin] = K[i - 1], [b, y, l2] = K[i]; if (t >= a) { const f = cl((t - a) / Math.max(.01, b - a)); v = lerp(x, y, l2 ? f : eio(f)); } } return v; };

// ------------------------------------------------------------------ 436 · evenly spaced. Five stones in a sand garden
const SX = i => (i - 2) * 1.45;
const WAYS = [[0, 1, 2], [1, 2, 3], [2, 3, 4], [0, 1, 2, 3], [1, 2, 3, 4], [0, 1, 2, 3, 4], [0, 2, 4]], WC = ['g', 'g', 'g', 'b', 'b', 'n', 'r'];
const tortoise = () => {
  const o = G(), leg = x => up(soft([[-.13, .28], [.13, .28], [.16, 0], [-.16, 0]], 4), '#6f9a45', x, 0, -.06, .14);
  const jaw = G(up(soft([[-.02, .02], [.3, .03], [.26, -.08], [.04, -.09]], 4), '#86b255', 0, 0, 0, .1), up([[0, .02], [.27, .03], [.2, -.015], [.03, -.015]], '#7a2233', 0, 0, .06, .02)).at(.72, .57, .05);
  o.add(leg(-.42), leg(.3), up([[-.62, .28], [-.86, .2], [-.6, .42]], '#86b255', 0, 0, -.05),
    up(soft([[-.68, .24], [-.56, .72], [-.1, .98], [.36, .78], [.52, .26]], 6), '#8a5a2c', 0, 0, .04, .2), up(soft([[-.72, .2], [.56, .2], [.56, .34], [-.7, .34]], 3), '#c99a55', 0, 0, .1, .2),
    ...[[-.34, .56], [.02, .72], [.24, .48], [-.1, .45]].map(([x, y]) => up(circ(.14, 6), '#b07a3c', x, y, .16, .03)),
    up(soft([[.4, .3], [.5, .62], [.62, .9], [.9, .96], [1.06, .78], [1.0, .62], [.76, .56], [.66, .34]], 5), '#86b255', 0, 0, .02, .16), jaw,
    up(circ(.085, 16), '#ffffff', .82, .82, .13, .03), up(circ(.045, 12), '#2a1c12', .84, .81, .16, .02),
    up([[0, -.03], [.04, .03], [-.55, .62], [-.61, .57]], '#7a4a2a', .2, .35, -.14), up(circ(.24, 20, .08), '#e8603c', -.45, 1.05, -.11, .1));
  o.jaw = jaw; return o; };
F.QQ436 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.9, .8, .6], [.93, .85, .68], { key: [1.14, 1.1, 1.02] }), post: paper, music: 'spy*.5', cy: [830, 890, 640], y0: 992, rowZ: 46, rowH: 58,
  facts: [['2@5', '', '5 stones', 'b'], ['2@same', '', 'equal gaps'], ['3@3', 'pick', '3 or more', 'g'], ['3@same', 'picks', 'evenly spaced', 'n']], chipZ: 40,
  work: [['6@3', '3 stones in a row: {g|3} ways'], ['7@2', '4 stones: {b|2}, all 5: {n|1}'], ['9@Skip', 'skip one: 1, 3, 5 is {r|1} more'], ['11@7', '3 + 2 + 1 + 1 = 7']], answer: ['11@7', '7 ways'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lie(rect(40, 44), '#ecd7a4', 0, -.4, 0));
    // raked sand, faint
    for (let j = -16; j <= 16; j++) { if (abs(j * .62) < .2) continue; s.add(lie([...N(25, i => [-9 + i * .75, .1 * sin(i * .9)]), ...N(25, i => [9 - i * .75, .1 * sin((24 - i) * .9) + .09])], '#dcc38c', 0, -.19, j * .62, .02)); }
    const moss = (x, z, r, sd) => s.add(lie(soft(circ(r, 9, .22, sd), 3), '#7da250', x, -.14, z, .08), lie(soft(circ(r * .6, 9, .2, sd + 2), 3), '#98bd5e', x - r * .15, -.08, z - r * .2, .06));
    moss(-4.2, -6.2, 1.5, 1); moss(4.3, -7, 1.2, 3); moss(4.2, 3.2, 1.1, 5); moss(-4.4, 5, 1.3, 2);
    const rock = (x, z, k) => s.add(G(lie(soft(circ(.55 * k, 7, .25, x), 3), '#8d8f8a', 0, 0, 0, .3), lie(soft(circ(.36 * k, 7, .2, z), 3), '#b3b4aa', -.07, .2, -.07, .1)).at(x, 0, z));
    rock(-3.6, -6, 1.3); rock(-2.8, -6.5, .8); rock(4, 3.4, 1); rock(3.3, -6.8, .7);
    // a maple and a bamboo fence at the back
    for (let i = -9; i <= 9; i++) s.add(G(R(.3, 1.15, .2, i % 2 ? '#c99a4a' : '#d9ac5a', 0, 0, 0, .08), B(.32, .06, .22, '#8a6228', 0, .7, 0)).at(i * .48, -.3, -8.4).rx(-.4));
    for (const [x, y, z, r, c] of [[3.4, .5, -6.2, .85, '#c9432c'], [4.1, .6, -5.5, .7, '#e8603c'], [2.7, .55, -5.6, .55, '#f08a3c'], [3.6, .75, -5.2, .5, '#d9502c']]) s.add(lie(N(18, i => { const a = i / 18 * TAU, q = i % 2 ? r * .55 : r; return [q * cos(a), q * sin(a)]; }), c, x, y, z, .07));
    const lr = rng('z436'); for (let i = 0; i < 16; i++) { const x = (lr() - .5) * 8, z = lr() < .5 ? -3.4 - lr() * 4 : 2.6 + lr() * 4; s.add(lie([[0, -.2], [.07, -.06], [.2, -.05], [.08, .04], [.12, .18], [0, .08], [-.12, .18], [-.08, .04], [-.2, -.05], [-.07, -.06]], i % 3 ? '#e8603c' : '#c9432c', x, -.14, z, .02)); }
    const stone = N(5, i => { const o = G(lie(soft(circ(.6, 8, .07, i * 2), 4), '#6f716d', 0, -.1, 0, .2), lie(soft(circ(.53, 8, .06, i * 2), 4), '#b9bbb2', -.02, .05, -.02, .12)); o.position.set(SX(i), 0, 0); const ring = N(4, c => { const r = lie(circ(.69, 34), ['#ffc21c', '#3b82d6', '#3fa04a', '#e8442c'][c], 0, -.16, 0, .04); o.add(r); return r; }); s.add(o); return { o, ring }; });
    // a little bird that hops along the chosen stones
    const bird = G(up(soft([[-.32, .12], [-.18, .5], [.14, .56], [.34, .34], [.18, .08], [-.12, .04]], 5), '#3b82d6', 0, 0, 0, .14), up(soft([[-.2, .34], [.08, .34], [-.06, .14], [-.28, .2]], 4), '#2a62a8', 0, 0, .09, .04), up([[-.28, .2], [-.56, .36], [-.3, .34]], '#2a62a8'), up([[.3, .4], [.5, .33], [.3, .27]], '#ffc21c', 0, 0, .02, .08), up(circ(.05, 10), '#ffffff', .17, .42, .09, .02), up(circ(.026, 8), '#1b1626', .18, .42, .11, .02), up(soft([[-.02, .08], [.16, .14], [.1, .26], [-.04, .2]], 3), '#f6e2b0', 0, 0, .09, .03));
    bird.rotation.x = -.7; s.add(bird);
    const a6 = s.u[5].s, e6 = s.u[5].e, t1 = [w(6, '3'), lerp(w(6, '3'), e6, .5), lerp(w(6, '3'), e6, .95)];
    const tw = [...t1, w(7, '2'), w(7, '2', .55), w(7, '1'), w(9, 'fifth')];
    const skip = [w(9, 'first'), w(9, 'third'), w(9, 'fifth')];
    const k1 = w(10, 'Skip'), k2 = w(10, 'time'), k3 = w(10, 'run');
    const ex = [w(3, '3'), w(3, '3', .25), w(3, '3', .5)], bad = w(3, 'gaps', -.1), t4 = s.u[3].s - .2;
    // every visit the bird makes: [when, stone]
    const V = [[1.9, 0], ...ex.map((t, i) => [t, i]), ...WAYS.slice(0, 6).flatMap((y, i) => y.map((st, j) => [tw[i] - .1 + j * (i < 3 ? .2 : .13), st])), [skip[0], 0], [skip[1], 2], [skip[2], 4], [k1, 0], [k2, 3], [k3, 6]];
    V.sort((a, b) => a[0] - b[0]);
    s.T = { tw, skip, k1, k2, k3, ex, bad, t4 };
    s.sfx.push(...N(5, i => ({ n: 'pop', t: w(2, '5') + i * .18, g: .25 })), ...tw.map(t => ({ n: 'click', t, g: .45 })), { n: 'wrong', t: bad + .2, g: .3 }, { n: 'whistle', t: k3, g: .25 }, { n: 'wrong', t: k3 + .45, g: .35 });
    const rest = { at: [0, 0, -2.2], az: 0, el: 55, fov: 34, h: 15 }; orbit(s, keys([0, .5, -1.5], 55, rest, 14.8, 4, 6), .08);
    const sg = signboard(s, 'UBS', 'Evenly spaced #436', [0, .5, -1.5], 55);
    const walker = tortoise(); s.add(walker); walker.rotation.x = -.6;
    const big = tortoise(); s.add(big); const come = guest(s, 'p', { obj: big, from: 'left', x: 500, y: 620, h: 300, unit: 1, up: .55 });
    return t => { sg(t);
      walker.visible = t < s.gst; walker.position.set(lerp(-3.9, -2.6, cl(t / 30)), .05 + .04 * abs(sin(t * 3)), 1.9); walker.jaw.rotation.z = 0;
      // which way is being shown
      let cur = null, col = 0; if (t >= ex[0] && t < bad) cur = [0, 1, 2]; else if (t >= bad && t < t4) { cur = [0, 1, 3]; col = 3; }
      tw.slice(0, 6).forEach((a, i) => { if (t >= a - .1 && t < s.u[7].s) { cur = WAYS[i]; col = i < 3 ? 0 : i < 5 ? 1 : 2; } });
      if (t >= skip[0] && t < k1) { cur = [0, 2, 4].filter((_, j) => t >= skip[j]); col = 0; }
      if (t >= k1 && t < s.u[10].s) { cur = [0, 3].filter((_, j) => t >= [k1, k2][j]); col = 3; }
      stone.forEach((q, i) => { const born = cl((t - w(2, '5') - i * .18) / .3), on = cur && cur.includes(i), early = t < w(2, '5'); pop(q.o, early ? 1 : born); q.o.position.y = on ? .08 : 0; q.ring.forEach((r, c) => r.visible = !!on && c === col); });
      // the bird
      let i = 0; while (i + 1 < V.length && t >= V[i + 1][0] - .24) i++;
      const [at, to] = V[i], from = i ? V[i - 1][1] : to, f = cl((t - at + .24) / .24), x = lerp(SX(from), SX(to), eio(f));
      const fall = to === 6 ? cl((t - k3 - .15) / .4) : 0; bird.position.set(x, .42 - .4 * fall + (from === to ? 0 : hop(f, 0, 1, .8)) + .05 * abs(sin(t * 4)) * (1 - fall), .1);
      bird.scale.set(SX(to) < SX(from) ? -1 : 1, 1, 1); bird.visible = t > 1.7 && t < s.gst && !(to === 6 && t > s.u[10].s);
      come(t); big.jaw.rotation.z = -.55 * mouth(s, 'p', t); };
  },
  draw(k) {
    const { t, s, P, g } = k, T = s.T; if (t < 2.3) return;
    const sp = i => P([SX(i), .25, 0]);
    for (let i = 0; i < 5; i++) if (t > s.wt(2, '5') + i * .18 + .15 || t < s.wt(2, '5')) { const v = sp(i); k.tag(String(i + 1), [v[0], v[1] + 16], 'w', { z: 52, plain: true }); }
    // a curve under the stones from one pick to the next
    const arc = (a, b, c, q, label) => { if (q <= 0) return; const A = P([SX(a), 0, .55]), Z = P([SX(b), 0, .55]), pts = N(21, j => { const f = j / 20 * cl(q); return [lerp(A[0], Z[0], f), lerp(A[1], Z[1], f) + (20 + 14 * (b - a)) * sin(PI * f)]; }); k.pts(pts, c, 11); if (label && q >= 1) k.tag(label, [(A[0] + Z[0]) / 2, A[1] + 34 + 14 * (b - a)], c, { z: 42 }); };
    if (t > s.wt(2, 'same') - .1 && t < T.ex[0] - .1) for (let i = 0; i < 4; i++) arc(i, i + 1, 'b', cl((t - s.wt(2, 'same') - i * .12) / .25), 'same');
    if (t > T.ex[1] && t < T.bad) { arc(0, 1, 'n', cl((t - T.ex[1]) / .25), '1'); arc(1, 2, 'n', cl((t - T.ex[2]) / .25), '1'); }
    if (t > T.bad && t < T.t4) { arc(0, 1, 'r', cl((t - T.bad) / .2), '1'); arc(1, 3, 'r', cl((t - T.bad - .25) / .25), '2'); const v = sp(2); k.cross(v[0], v[1] - 90, 48, 'r', cl((t - T.bad - .5) / .3), 17); }
    if (t > T.skip[0] && t < T.k1) { arc(0, 2, 'n', cl((t - T.skip[1] + .24) / .25), '2'); arc(2, 4, 'n', cl((t - T.skip[2] + .24) / .25), '2'); }
    if (t > T.k1 && t < s.u[10].s) { arc(0, 3, 'r', cl((t - T.k2 + .24) / .25), '3'); if (t > T.k3 - .2) { const a = sp(3), q = cl((t - T.k3 + .2) / .35); k.arrow(a[0] + 20, a[1] - 95, 1040, a[1] - 95, 'r', 12, { k: q }); k.cross(985, a[1] + 10, 42, 'r', cl((t - T.k3 - .35) / .3), 16); if (q >= 1) k.tag('no stone', [862, a[1] - 170], 'r', { z: 50 }); } }
    // the tally: one row for each way, lined up over the stones
    const shown = T.tw.filter((a, i) => t >= (i === 6 ? a + .15 : a)).length;
    if (shown) { const h = 34 + shown * 58; g.save(); g.fillStyle = 'rgba(60,24,8,.25)'; g.fillRect(52, 364, 984, h); g.fillStyle = '#fff4dc'; g.fillRect(44, 354, 984, h); g.restore();
      for (let r = 0; r < shown; r++) { const y = 400 + r * 58, a = T.tw[r] + (r === 6 ? .15 : 0), q = cl((t - a) / .3), flash = t > s.u[10].s ? hop(t, s.u[10].s + r * .13, .3, 9) : 0;
        k.tag(String(r + 1), [86, y], WC[r], { z: 36, plain: true });
        for (let i = 0; i < 5; i++) { const x = sp(i)[0]; if (WAYS[r].includes(i)) k.disc('', x, y, 24 + flash, WC[r], { k: q }); else { g.save(); g.globalAlpha *= q; g.fillStyle = '#e2cfa8'; g.beginPath(); g.arc(x, y, 11, 0, TAU); g.fill(); g.restore(); } } } }
    if (t > s.wt(8, '6') - .1 && t < s.u[8].s) { k.tag(t > s.wt(8, 'stop') - .1 ? '6... stop?' : '6 ways', [540, 800], 'r', { z: 66, k: cl((t - s.wt(8, '6') + .1) / .3) }); }
  },
});

// ------------------------------------------------------------------ 235 · running out of air. Depth d metres is at y = 2.7 - .27 d
const DY = d => 2.7 - .27 * d, TX = 2.75;
F.QQ235 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'day', look: look([.62, .83, .96], [.1, .25, .42], { key: [1.12, 1.1, 1.08] }), post: paper, music: 'doc*.6', cy: [860, 920, 668], y0: 992, rowZ: 46, rowH: 58, chipZ: 38,
  cast: { d: ['s4 h:buzz/black t:tee/black l:black f:black beard:brown nomark hat:swim/yellow', 0, 0, 0, { to: 'cam', arm: 'point' }] },
  acts: { 12: 'd:worry+point' },
  facts: [['2@20', '', '20 m down', 'b'], ['2@3', '', '3 min air', 'g'], ['3@10', 'up', '10 m/min'], ['3@wait', '5 m:', 'wait 3 min', 'r']],
  work: [['7@9', '3 min at 20 m = {g|9} at the top'], ['8@4', 'going up: 2 × 2 min = {b|4}'], ['9@4.5', 'stop: 1.5 × 3 min = {r|4.5}'], ['10@8.5', 'needs 8.5, has 9']], answer: ['11@yes', 'yes, just'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the sea in bands of paper, darker the deeper
    const band = (y0, y1, c, z, p) => s.add(up([[-12, y0], [12, y0], ...N(33, i => [12 - i * .75, y1 + .12 * sin(i * 1.1 + p)])], c, 0, 0, z, .05));
    band(1.35, 2.7, '#4fb8d8', -1.0, 0); band(0, 1.6, '#3396c0', -.95, 2); band(-1.35, .25, '#2576a6', -.9, 4); band(-2.7, -1.1, '#1a5a88', -.85, 1); band(-12, -2.45, '#123f66', -.8, 3);
    s.add(up(circ(.6), '#ffd23c', -3.6, 5.7, -1.2), up(soft([[-.9, 0], [-.3, .35], [.2, .2], [.9, .3], [1.1, -.05], [-.6, -.15]], 5), '#ffffff', 2.4, 5.2, -1.2), up(soft([[-.7, 0], [-.2, .25], [.6, .15], [.7, -.1]], 5), '#ffffff', -1.6, 6.4, -1.2));
    const foam = N(16, i => { const o = up([[-.5, 0], [0, .14], [.5, 0], [.5, -.12], [-.5, -.12]], i % 2 ? '#ffffff' : '#d8f2fb', 0, 2.7, -.6 + (i % 2) * .03); s.add(o); return o; });
    const boat = G(up(soft([[-1.0, .42], [1.0, .42], [.7, -.05], [-.7, -.05]], 4), '#c8442c', 0, 0, 0, .4), up(rect(2.05, .12), '#fff4dc', 0, .42, .06, .4), up(rect(.07, 1.0), '#7a4a2a', -.45, .95, 0), up([[-.42, 1.45], [.2, 1.25], [-.42, 1.05]], '#ffffff')).at(.2, 2.72, -.45); s.add(boat);
    // the bottom, weed, a few fish, and the phone somebody dropped
    s.add(up(soft([[-8, -3.3], [-3, -3.05], [0, -3.2], [1.1, -2.85], [2.4, -3.15], [8, -3], [8, -12], [-8, -12]], 4), '#d8b46a', 0, 0, -.35, .3));
    const weed = [[-3.5, 1.1], [-2.7, .7], [3.9, 1.3], [-4.4, .8]].map(([x, h], i) => { const o = up(soft([[-.1, 0], [-.22, h * .5], [0, h], [.02, h * .55], [.14, 0]], 6), i % 2 ? '#3f9a5a' : '#2f7a4c', x, -3.15, -.1); s.add(o); return o; });
    s.add(up(soft(circ(.45, 8, .18, 2), 3), '#8d8f8a', .95, -3.0, -.12, .3));
    const phone = G(R(.62, .36, .1, '#1b1626', 0, -.18, 0, .07), B(.5, .26, .02, '#8ff0ff!', 0, -.13, .055), up(circ(.05, 10), '#ff5a4a', .14, 0, .08)).at(.95, -2.58, .15).rz(.12); s.add(phone);
    const fish = [['#ffb02c', 1.5, -1.9], ['#f58fb4', -2.6, .6], ['#ffe14d', .4, 1.7]].map(([c, x, y], i) => { const o = G(up(soft([[-.3, 0], [0, .16], [.3, 0], [0, -.16]], 5), c), up([[-.26, 0], [-.48, .16], [-.48, -.16]], c), up(circ(.035, 8), INK, .16, .03, .05)); s.add(o); return { o, x, y }; });
    // her
    const her = G(), BK = '#2b2540', SK_ = '#e8a87c', fl = q => G(up(rect(.17, .52), BK, 0, -.26, 0, .1), up([[-.1, -.48], [.1, -.48], [.24, -.92], [-.2, -.92]], '#ffc21c', 0, 0, 0, .08)).at(q * .15, -.3, q * .02);
    const legs = [fl(-1), fl(1)];
    her.add(...legs, up(soft([[-.46, .5], [-.2, .5], [-.2, -.28], [-.46, -.28]], 3), '#ffc21c', -.06, 0, -.08, .14), up(rect(.14, .1), '#8a8d96', -.39, .55, -.08),
      up(soft([[-.3, .42], [0, .5], [.3, .42], [.2, -.1], [.25, -.34], [-.25, -.34], [-.2, -.1]], 4), BK, 0, 0, .03, .16), up(rect(.06, .66), COR, .17, .06, .13, .02),
      up(soft([[-.3, 1.08], [-.12, 1.14], [.24, 1.1], [.34, .9], [.3, .66], [-.2, .48], [-.42, .56], [-.38, .86]], 5), '#5a2e1a', 0, 0, .0, .12), up(circ(.25, 24), SK_, .02, .76, .1, .1),
      up(soft([[-.2, .9], [.28, .9], [.28, .72], [-.2, .72]], 3), '#1b1626', .01, 0, .18, .03), up(soft([[-.15, .86], [.23, .86], [.23, .76], [-.15, .76]], 3), '#9fe8ff', .01, 0, .21, .02), up(rect(.14, .045), '#a9443c', .05, .62, .17, .02),
      G(up(rect(.13, .56), BK, 0, .26, 0, .1), up(circ(.085, 14), SK_, 0, .56, .03, .08)).at(.24, .3, .12).rz(-.55));
    s.add(her);
    const bub = N(18, i => { const o = up(circ(.075, 14), '#e8fbff', 0, 0, .3); s.add(o); return o; });
    // the air: nine slices, three to each minute on her gauge
    s.add(B(1.12, 5.56, .12, '#fff4dc', TX, -2.78, -.15), B(.98, 5.44, .08, '#1b2a44', TX, -2.72, -.06), B(.4, .22, .12, '#8a8d96', TX, 2.78, -.1));
    const slice = N(9, i => { const o = B(.9, .6, .12, ['#ffc21c', '#ffd85a', '#f2a81c'][Math.floor(i / 3)], TX, -2.7 + i * .6, .02); s.add(o); return o; });
    const t6 = s.u[5].s, t7 = s.u[6].s, split = w(7, '9', -.3), t8 = s.u[7].s, t9 = s.u[8].s, t10 = s.u[9].s, t11 = s.u[10].s;
    const up3 = w(3, 'go', -.1), st3 = w(3, 'stop', -.1);
    const depth = [[0, 20], [up3, 20], [up3 + .9, 10], [st3, 5], [s.u[3].s - .5, 5], [s.u[3].s + .3, 20], [w(8, 'up', .1), 20], [w(8, 'uses', .1), 0, 1], [t9 - .05, 0], [t9 + .6, 5], [t11, 5], [w(11, 'makes', .1), 0], [w(11, 'just', .5), -.5]];
    const used = t => along([[0, 0], [w(8, 'uses', -.4), 0], [w(8, '4#1', .2), 4], [w(9, '3', -.1), 4], [w(9, '4.5', .2), 8.5]], t);
    s.T = { t6, t7, split, t8, t9, t10, t11, up3, st3, depth, used };
    s.sfx.push({ n: 'splash', t: w(2, '20'), g: .25 }, { n: 'click', t: split, g: .6 }, { n: 'slidedown', t: w(8, 'uses', -.4), g: .35 }, { n: 'slidedown', t: w(9, '3'), g: .35 }, { n: 'splash', t: w(11, 'makes'), g: .5 });
    const rest = { at: [0, 0, 0], az: 0, el: 0, fov: 34, h: 18.2 }; orbit(s, keys([0, .2, 0], 0, rest, 15.6, 4, 6), .05);
    const sg = signboard(s, 'JPMORGAN CHASE', 'Running out of air #235', [0, .2, 0], 0);
    const come = guest(s, 'd', { from: 'below', x: 420, y: 560, h: 250 });
    return t => { sg(t);
      const d = along(depth, t), y = DY(d), out = t > t11 ? cl((t - w(11, 'makes')) / .5) : 0;
      her.position.set(-1.25 + .06 * sin(t * 1.3), y + .05 * sin(t * 2), .25); her.scale.setScalar(1.12); her.rotation.z = -.06 + .05 * sin(t * 1.1);
      legs.forEach((l, i) => l.rotation.z = .22 * sin(t * 4 + i * PI));
      // more bubbles the deeper she is
      const n = d > 15 ? 18 : d > 8 ? 12 : d > 2 ? 9 : 0, show7 = t >= t7 && t < t8;
      bub.forEach((o, i) => { const f = (t * .55 + i / 18) % 1; o.visible = i < n && out < .5; o.position.set(-.95 + .28 * sin(i * 2.3 + t * 2) * (.4 + f), y + .95 + f * Math.max(0, 2.6 - y - .95), .4); o.scale.setScalar((.55 + .7 * f) * (show7 ? 1.25 : 1)); });
      const u = used(t), gap = cl((t - split) / .35);
      slice.forEach((o, i) => { const f = cl(9 - u - i), edge = (i % 3 === 2) ? .9 : lerp(1, .86, gap); o.visible = f > .01; o.scale.set(1, f * edge, 1); });
      weed.forEach((o, i) => o.rotation.z = .1 * sin(t * 1.2 + i));
      fish.forEach((f, i) => { const x = ((f.x + t * (.22 + i * .07) + 6) % 12) - 6; f.o.position.set(x, f.y + .1 * sin(t * 1.7 + i), -.5); });
      foam.forEach((o, i) => o.position.set(-7.5 + i + .25 * sin(t * 1.2 + i % 2 * 2), 2.7 + .03 * sin(t * 2 + i), o.position.z));
      boat.rotation.z = .03 * sin(t * 1.4);
      phone.scale.setScalar(1 + (t > s.gst ? .14 * abs(sin(t * 6)) : 0));
      come(t); };
  },
  draw(k) {
    const { t, s, P, g } = k, T = s.T; if (t < 2.4) return;
    const Y = d => P([0, DY(d), 0])[1], X = x => P([x, 0, 0])[0];
    // depth marks
    [0, 5, 10, 20].forEach(d => { const y = Y(d), five = d === 5 && t > T.st3; k.seg(34, y, five ? X(1.8) : 90, y, five ? 'r' : 'w', five ? 9 : 7, { dash: five ? [22, 18] : null }); k.tag(`${d} m`, [112, y], five ? 'r' : 'w', { z: 42 }); });
    // gauge: her three minutes
    [0, 1, 2].forEach(i => { if (t >= T.split) return; const p = P([TX, -1.8 + i * 1.8, .1]); k.tag(`${i + 1} min`, p, 'w', { z: 40, k: cl((t - s.wt(2, '3') - i * .12) / .25) }); });
    if (t > s.wt(2, '3') - .1) { const n = t < T.split ? 'air: 3 min' : `left: ${String(Math.round((9 - T.used(t)) * 2) / 2)}`; k.tag(n, [X(TX), P([TX, 3.25, 0])[1]], 'g', { z: 46 }); }
    if (t > T.split && t < s.gst) for (let i = 0; i < 9; i++) if (9 - T.used(t) - i > .7) { const p = P([TX, -2.4 + i * .6, .12]); k.tag(String(i + 1), p, 'w', { z: 36, plain: true, k: cl((t - T.split - i * .05) / .2) }); }
    // the climb and the stop
    if (t > T.up3 && t < s.u[5].s) { k.arrow(X(.35), Y(18), X(.35), Y(7), 'g', 13, { k: cl((t - T.up3) / .5) }); k.tag('10 m a minute', [X(.3), Y(13)], 'g', { z: 44, k: cl((t - T.up3) / .3) }); }
    if (t > s.wt(3, 'wait') - .1 && t < s.u[5].s) k.tag('wait 3 min', [X(.4), Y(5) - 42], 'r', { z: 48, k: cl((t - s.wt(3, 'wait') + .1) / .3) });
    // five minutes of swimming, three of air
    if (t > T.t6 && t < T.t7) { const box = (x, y, c, q) => { if (q <= 0) return; g.save(); g.translate(x, y); const e = Math.max(.01, back(q)); g.scale(e, e); g.fillStyle = '#fff4dc'; g.fillRect(-42, -42, 84, 84); g.fillStyle = k.C(c); g.fillRect(-34, -34, 68, 68); g.restore(); };
      const a = s.wt(6, '2'), b = s.wt(6, '3#1'), c = s.wt(6, 'only'); for (let i = 0; i < 5; i++) box(230 + i * 92, Y(8), i < 2 ? 'b' : 'r', cl((t - (i < 2 ? a + i * .12 : b + (i - 2) * .12)) / .25));
      if (t > s.wt(6, '5')) k.tag('needs 5 min', [414, Y(8) - 90], 'r', { z: 50 }); for (let i = 0; i < 3; i++) box(230 + i * 92, Y(15), 'g', cl((t - c - i * .1) / .25)); if (t > c) k.tag('has 3 min', [322, Y(15) + 90], 'g', { z: 50 }); }
    // how fast the air goes at each depth
    const rate = (d, str, c, at, x = .45) => k.tag(str, [X(x), Y(d)], c, { z: 52, k: cl((t - at) / .3) });
    if (t > T.t7 && t < T.t8) { rate(19, 'uses × 3', 'r', (s.wt(7, '20') - .1)); rate(1.4, 'uses × 1', 'b', (s.wt(7, 'top') - .1)); }
    if (t >= T.t8 && t < T.t9) { rate(19, '× 3', 'r', T.t8); rate(1.4, '× 1', 'b', (s.wt(8, 'normal') - .1)); rate(10, 'average × 2', 'g', (s.wt(8, '2#1') - .1), .55); }
    if (t >= T.t9 && t < T.t10) rate(5, '× 1.5', 'r', (s.wt(9, '1.5') - .1));
    // what each part takes out of the nine
    const lv = v => P([1.75, -2.7 + v * .6, .1]), br = (a, b, str, c, q) => { if (q <= 0) return; const A = lv(a), B_ = lv(b); k.seg(A[0], A[1], B_[0], B_[1], c, 11); k.seg(A[0], A[1], A[0] + 30, A[1], c, 11); k.seg(B_[0], B_[1], B_[0] + 30, B_[1], c, 11); k.tag(str, [A[0] - 14, (A[1] + B_[1]) / 2], c, { z: 58, k: q, al: 'right' }); };
    if (t < s.gst) { if (t > (s.wt(8, 'uses') - .1)) br(5, 9, t > T.t11 ? '4' : 'climb 4', 'b', cl((t - s.wt(8, 'uses') + .1) / .3)); if (t > (s.wt(9, '4.5') - .1)) br(.5, 5, t > T.t11 ? '4.5' : 'stop 4.5', 'r', cl((t - s.wt(9, '4.5') + .1) / .3)); }
    if (t > T.t10 && t < T.t11) { k.tag(t > s.wt(10, '9') - .1 ? 'needs 8.5, has 9' : 'needs 8.5', [430, Y(10)], t > s.wt(10, '9') - .1 ? 'g' : 'r', { z: 58, k: cl((t - s.wt(10, '8.5') + .2) / .3) }); }
    if (t > s.wt(11, 'makes') && t < s.gst) k.tag('0.5 to spare', [430, Y(10)], 'g', { z: 60, k: cl((t - s.wt(11, 'makes')) / .3) });
  },
});

// ------------------------------------------------------------------ 126 · three robots. Side 6, centre to corner 3.46
const R0 = 6 / Math.sqrt(3), TH = [PI / 2 + TAU / 3, PI / 2 - TAU / 3 + TAU, PI / 2];   // A bottom left, B bottom right, C top: each walks at the next
const where = (i, p) => { const r = lerp(R0, .72, p / 4), a = TH[i] + Math.log(R0 / Math.max(.5, R0 * (1 - p / 4))) / Math.sqrt(3); return [r * cos(a), -r * sin(a)]; };
const robot = (c, eye) => {
  const o = G(), k = shade(c, .7), mouthHole = B(.24, .07, .04, '#1b1626', 0, -.035, 0), mo = G(mouthHole).at(0, .77, .16);
  o.add(...[-1, 1].map(q => up(rect(.16, .26), k, q * .17, .13, 0, .12)), ...[-1, 1].map(q => up(rect(.24, .09), '#3b3550', q * .19, .04, .02, .16)),
    R(.72, .46, .2, c, 0, .22, 0, .1), up(rect(.34, .2), '#fff4dc', 0, .45, .11, .02), up(circ(.05, 10), '#e8442c', -.07, .45, .13, .02), up(circ(.05, 10), '#3fa04a', .08, .45, .13, .02),
    ...[-1, 1].map(q => up(rect(.13, .38), k, q * .44, .46, -.02, .1)), R(.66, .46, .22, c, 0, .69, 0, .12),
    ...[-1, 1].map(q => up(circ(.1, 16), '#ffffff', q * .16, .99, .12, .03)), ...[-1, 1].map(q => up(circ(.05, 10), '#1b1626', q * .15, .985, .145, .02)), mo,
    up(rect(.05, .22), k, 0, 1.25, 0), up(circ(.09, 14), eye, 0, 1.4, .02, .06));
  o.mo = mo; return o; };
F.QQ126 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Mental maths'], mood: 'night', look: look([.06, .07, .18], [.14, .13, .3], { key: [1.16, 1.12, 1.1] }), post: paper, music: 'techno*.45', cy: [840, 930, 668], y0: 992, rowZ: 46, rowH: 58,
  facts: [['2@3', '', '3 robots'], ['2@6', 'sides', '6 m', 'g'], ['3@1', 'walk', '1 m/s', 'b'], ['3@next', 'at', 'the next one']],
  work: [['8@1#2', 'the one behind: {b|1 m/s}'], ['9@half', 'the one in front: {n|0.5 m/s}'], ['10@1.5', 'gap shrinks {g|1.5 m/s}'], ['10@4', '6 ÷ 1.5 = 4']], answer: ['11@4', '4 seconds'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lie(rect(44, 48), '#8f8aae', 0, -.4, 0));
    const q = rng('m126'); const crater = (x, z, r) => s.add(lie(soft(circ(r, 11, .1, x), 3), '#aaa6c6', x, -.3, z, .06), lie(soft(circ(r * .72, 11, .1, z), 3), '#6f6a90', x, -.25, z, .04), lie(soft(circ(r * .55, 11, .1, z + 1), 3), '#7d789e', x + r * .08, -.22, z + r * .1, .03));
    crater(-3.7, -5, 1.1); crater(3.9, -4.2, .7); crater(4.1, 4.3, 1.3); crater(-3.9, 4.6, .8); crater(.6, -6.6, .7); crater(-1, 5.8, .9);
    for (let i = 0; i < 40; i++) { const x = (q() - .5) * 11, z = (q() - .5) * 18; if (abs(x) < 3.8 && z > -4.2 && z < 2.8) continue; s.add(lie(circ(.05 + q() * .13, 9, .2, i), i % 2 ? '#b9b5d4' : '#716c92', x, -.18, z, .04)); }
    // a rocket and a flag
    const rocket = G(up(soft([[-.42, 0], [-.45, .9], [0, 1.75], [.45, .9], [.42, 0]], 5), '#fff4dc', 0, 0, 0, .2), up([[-.4, .5], [-.85, -.15], [-.4, 0]], COR), up([[.4, .5], [.85, -.15], [.4, 0]], COR), up(circ(.19, 18), '#4aa8e0', 0, .85, .12, .03), up([[-.25, -.02], [0, -.45], [.25, -.02]], '#ffc21c')).at(3.2, .4, -5.6); rocket.rotation.x = -1.1; s.add(rocket);
    const flag = G(up(rect(.07, 1.5), '#e8e8f2', 0, .75, 0), up([[0, 1.5], [.9, 1.3], [0, 1.02]], '#3fa04a')).at(-3.2, 0, -4.4); flag.rotation.x = -1.0; s.add(flag);
    // the three of them, each with an arrow on the ground showing where it faces
    const cols = [['#e8603c', '#ffd23c'], ['#2fa3a0', '#ff6a8a'], ['#f2b324', '#4aa8e0']];
    const bot = cols.map(([c, e]) => { const o = G(), lean = robot(c, e); o.add(lie(circ(.46, 26), '#565078', 0, -.2, 0, .03), lean); s.add(o); const arr = G(poly([[.5, -.14], [.95, -.14], [.95, -.3], [1.35, 0], [.95, .3], [.95, .14], [.5, .14]], .05, c).rx(-PI / 2)); s.add(arr); return { o, lean, arr }; });
    const strip = (c, y) => { const o = G(B(1, .05, .09, c, .5, 0, 0)); s.add(o); return o; };
    const span = (o, a, b, y) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); o.position.set(a[0], y, a[1]); o.rotation.y = Math.atan2(-dz, dx); o.scale.set(L, 1, 1); };
    const sides = N(3, () => strip('#fff4dc')), ghosts = N(9, () => strip('#c9c4e6'));
    const t6 = s.u[5].s, t7 = s.u[6].s, t8 = s.u[7].s, t9 = s.u[8].s, t10 = s.u[9].s, t11 = s.u[10].s, t12 = s.u[11].s;
    const walk = w(3, 'walks', -.1), run = w(10, '6', -.1), bump = w(11, '4', .15);
    const P_ = [[0, 0], [walk, 0], [s.u[2].e + .1, 1, 1], [s.u[3].s + .5, 0], [t6 + .2, 0], [w(6, 'curve', .2), 3.4, 1], [t7, 3.4], [t7 + .55, 0], [t7 + .7, 0], [s.u[6].e, 2.4, 1], [t8, 2.4], [t8 + .6, 0], [run, 0], [bump, 4, 1]];
    s.T = { t6, t7, t8, t9, t10, t11, t12, walk, run, bump, P: P_ };
    s.sfx.push({ n: 'engine', t: walk, g: .2 }, { n: 'whoosh', t: t6 + .2, g: .3 }, { n: 'wrong', t: w(6, "don't"), g: .25 }, { n: 'thud', t: bump, g: .7 }, { n: 'beep', t: bump + .1, g: .3 });
    const rest = { at: [0, 0, -.7], az: 0, el: 68, fov: 34, h: 15.4 };
    orbit(s, [...keys([0, .5, -.7], 68, rest, 15, 4, 6).slice(0, 3), ['6+-.8', { ...rest, at: [0, 0, -.95], h: 19.4 }, 1.1], ['12+-.75', { at: [0, .75, 0], az: 0, el: 22, fov: 34, h: 6.8 }, .9]], .08);
    const sg = signboard(s, 'IMC TRADING', 'Three robots #126', [0, .5, -.7], 68);
    const quip = N(3, i => w(12, `Sorry#${i + 1}`));
    s.gst = t12 - .7; s.labA = t => 1 - cl((t - s.gst) / .3);
    return t => { sg(t);
      const p = along(P_, t), z = eio((t - t12 + .75) / .9), pts = N(3, i => where(i, p));
      const el = lerp(68, 22, z) * PI / 180;
      bot.forEach((b, i) => { const born = cl((t - 1.75 - i * .15) / .35), a = pts[i], n = pts[(i + 1) % 3], saying = t >= quip[i] && t < (quip[i + 1] ?? s.u[11].e + .1);
        const x = lerp(a[0], (i - 1) * 1.12, z), zz = lerp(a[1], 0, z); pop(b.o, born); b.o.position.set(x, .05 * abs(sin(t * 9 + i)) * (p > 0 && p < 4 ? 1 : 0), zz);
        b.lean.rotation.x = -el * .85 + (z > .9 && saying ? .35 * sin(PI * cl((t - quip[i]) / .45)) : 0); b.lean.scale.setScalar(1.12);
        b.o.rotation.z = p >= 4 && z < .5 ? .14 * sin((t - bump) * 18) * Math.max(0, 1 - (t - bump) / .8) : 0;
        b.lean.mo.scale.y = .5 + (z > .5 && saying ? 2.6 * mouth(s, 'r', t) : 0);
        const ang = Math.atan2(-(n[1] - a[1]), n[0] - a[0]); b.arr.position.set(a[0], -.1, a[1]); b.arr.rotation.y = ang; b.arr.visible = born >= 1 && t > (s.wt(3, 'walks') - .3) && p < 3.2 && z < .1 && !(t > t8 && t < run); });
      sides.forEach((o, i) => { o.visible = t > w(2, '6', -.3) && p < 3.9 && z < .1; if (o.visible) span(o, pts[i], pts[(i + 1) % 3], -.14); });
      // earlier triangles left behind as it turns and shrinks
      const g7 = t > w(7, 'spins', -.4) && t < t8; ghosts.forEach((o, i) => { const n = Math.floor(i / 3), at = .8 * n, j = i % 3; o.visible = g7 && p > at + .2; if (o.visible) span(o, where(j, at), where((j + 1) % 3, at), -.17); });
      flag.visible = rocket.visible = z < .5; };
  },
  draw(k) {
    const { t, s, P, g } = k, T = s.T; if (t < 2.4) return; const p = along(T.P, t);
    const at = (i, q = p, y = .15) => { const a = where(i, q); return [a[0], y, a[1]]; };
    // the sides are 6 metres
    if (t > s.wt(2, '6') - .1 && p < .05 && !(t > T.t8 && t < T.run)) [[0, 1, 0, 58], [1, 2, 74, -24], [2, 0, -74, -24]].forEach(([a, b, dx, dy]) => { const A = P(at(a, 0, -.1)), B_ = P(at(b, 0, -.1)); k.tag('6 m', [(A[0] + B_[0]) / 2 + dx, (A[1] + B_[1]) / 2 + dy], 'g', { z: 48 }); });
    if (t > s.wt(3, '1') && t < s.u[3].s) { const v = P(at(0, p, 1.2)); k.tag('1 m/s', [v[0] + 30, v[1] - 80], 'b', { z: 52 }); }
    // the curves they trace
    const trail = (c, a) => [0, 1, 2].forEach(i => k.path(N(41, j => at(i, a * j / 40, -.05)), c[i], 10, { dash: [20, 14] }));
    if (t > T.t6 && t < T.t7 + .2 && p > .1) { trail(['r', 'b', 'g'], p); const no = s.wt(6, "don't"); if (t > s.wt(6, 'length') - .1) { const v = P([0, .1, .1]); k.tag('how long is the curve?', [v[0], 930], 'w', { z: 52 }); if (t > no) k.cross(v[0], 930, 64, 'r', cl((t - no) / .3), 18); } }
    if (t > s.wt(7, 'triangle') - .1 && t < T.t8) k.tag(t > s.wt(7, 'smaller') - .1 ? 'spins and shrinks' : 'always a triangle', [540, 920], 'g', { z: 54 });
    // one side on its own
    if (t > T.t8 && t < T.run) {
      const A = P(at(0, 0, 0)), B_ = P(at(1, 0, 0)), C_ = P(at(2, 0, 0)), only = cl((t - s.wt(8, 'only')) / .3);
      k.seg(A[0], A[1], B_[0], B_[1], 'g', 20, { a: only });
      const one = (B_[0] - A[0]) / 6, q1 = cl((t - (s.wt(8, 'back') - .1)) / .4), y1 = A[1] + 62;
      k.arrow(A[0], y1, A[0] + one * 1.7, y1, 'b', 16, { k: q1, h: 40 }); if (q1 >= 1) k.tag('1 m/s', [A[0] + one * .85, y1 + 62], 'b', { z: 52 });
      // the one in front walks at the third one; only the sideways part counts
      const q2 = cl((t - (s.wt(9, "isn't") - .1)) / .5), ex = B_[0] + (C_[0] - B_[0]) / 6 * 2.2, ey = B_[1] + (C_[1] - B_[1]) / 6 * 2.2;
      k.arrow(B_[0], B_[1], ex, ey, 'n', 14, { k: q2, h: 36 });
      const q3 = cl((t - (s.wt(9, 'comes') - .1)) / .4); if (q3 > 0) { k.seg(ex, ey, ex, y1, 'w', 6, { dash: [14, 12], a: q3 }); k.arrow(B_[0], y1, ex, y1, 'n', 16, { k: q3, h: 40 }); if (q3 >= 1) k.tag('½ m/s', [(B_[0] + ex) / 2 + 30, y1 + 62], 'n', { z: 52 }); }
      if (t > s.wt(10, '1.5') - .1) k.tag('gap: 1.5 m every second', [540, (A[1] + C_[1]) / 2 + 60], 'g', { z: 56, k: cl((t - s.wt(10, '1.5') + .1) / .3) });
      else if (t > (s.wt(8, '1#2') - .1)) k.tag('gap 6 m', [540, A[1] - 44], 'g', { z: 48 });
    }
    // the race, with a clock
    if (t > T.run && t < s.gst) { trail(['r', 'b', 'g'], p); const clock = P([0, 0, 1.75]); k.tag(p >= 4 ? '4 s' : `${p.toFixed(1)} s`, [540, 930], p >= 4 ? 'g' : 'w', { z: 76 });
      if (p < 3.6) { const gapm = 6 * (1 - p / 4); const A = P(at(0)), B_ = P(at(1)); k.tag(`${gapm.toFixed(1)} m`, [(A[0] + B_[0]) / 2, (A[1] + B_[1]) / 2 + 44], 'g', { z: 44 }); }
      if (p >= 4) { const c = P([0, .5, 0]), q = cl((t - T.bump) / .25) * (1 - cl((t - T.bump - .7) / .3)); if (q > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; k.seg(c[0] + cos(a) * 150, c[1] + sin(a) * 120, c[0] + cos(a) * (150 + 70 * q), c[1] + sin(a) * (120 + 60 * q), 'g', 12, { a: q }); } } }
  },
});
export default F;
