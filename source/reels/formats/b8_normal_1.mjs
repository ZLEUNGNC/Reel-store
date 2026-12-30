// The normal format, eighth batch: a giant outdoor chess set in a park at dusk, the firm's sign in the park gate. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, guest, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const F = {};
const KM = [[1, 2], [2, 1], [-1, 2], [2, -1], [1, -2], [-2, 1], [-1, -2], [-2, -1]];
const nb = ([c, r]) => KM.map(([a, b]) => [c + a, r + b]).filter(([x, y]) => x >= 0 && x < 8 && y >= 0 && y < 8);
const SQ = ([c, r]) => [c - 3.5, 3.5 - r];   // square to (x, z). (0, 0) is the near left corner
const ALL = N(64, i => [i % 8, Math.floor(i / 8)]), ID = ([c, r]) => r * 8 + c;
// a horse's head on a round foot, facing +x. jaw opens when it talks
const knight = () => {
  const c = '#f3ead4', dk = '#8a6a48';
  const head = poly([[-.3, .12], [.3, .12], [.18, .48], [.2, .74], [.62, .72], [.7, .86], [.62, 1.0], [.26, 1.18], [.14, 1.46], [.03, 1.22], [-.08, 1.4], [-.17, 1.16], [-.36, .9], [-.4, .5]], .34, c);
  const mane = poly([[-.4, .48], [-.36, .9], [-.17, 1.16], [-.05, 1.22], [-.14, 1.0], [-.24, .8], [-.27, .46]], .42, dk);
  const eyes = [-1, 1].map(q => G(S(.075, '#ffffff', 0, 0, 0, 1), S(.045, '#15131c', .015, 0, q * .045, 1)).at(.2, 1.02, q * .17));
  const jaw = G(poly([[0, 0], [.4, -.015], [.34, -.1], [.02, -.11]], .3, shade(c, .9))).at(.2, .72, 0);
  const nose = [-1, 1].map(q => S(.04, '#5a3a30', .6, .9, q * .17, 0));
  const g = G(C(.4, .44, .13, c, 0, 0, 0, 24), C(.33, .33, .07, dk, 0, .11, 0, 24), head, mane, jaw, ...eyes, ...nose); g.jaw = jaw; return g;
};
F.QQ533 = teased({
  skin: SK.night, n: 13, ask: 4, feats: ['Probability', 'Quant puzzles', 'Interview questions'], mood: 'night', music: 'folk*.5', cy: [830, 930, 682], y0: 992, rowH: 52, rowZ: 43,
  look: { sun: [-.5, .8, .5], key: [1.22, 1.05, .9], sky: [.56, .54, .72], ground: [.34, .3, .32], bgt: [.16, .15, .34], bgb: [.9, .52, .36], bloom: .16, vig: .18, exp: 1.02 },
  cast: { r: ['s3 h:crop/brown t:tee/white l:navy f:black nomark', 0, -60, 0, { to: 'cam', arm: 'rest' }] },
  facts: [['2@2', 'jumps', '2 and 1', 'b'], ['2@corner', 'from a', 'corner', 'g'], ['3@random', '', 'at random']],
  work: [['7@backwards', 'every jump works backwards'], ['8@4', 'more jumps, more visits'], ['9@336', 'all the squares: {g|336} jumps'], ['10@168', 'corner: 2 in 336 = {g|1 in 168}']], answer: ['11@168', '168 jumps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the park: lawn, a gravel square round the board, a wooden frame
    s.add(B(80, .2, 80, '#2f5238', 0, -.75, 0), B(10.6, .1, 10.6, '#8d7c6c', 0, -.56, 0), R(8.7, .3, 8.7, '#6a4228', 0, -.47, 0, .06));
    const tiles = ALL.map(q => { const [x, z] = SQ(q), t = B(.99, .1, .99, (q[0] + q[1]) % 2 ? '#e9dcbc' : '#557257', x, -.14, z); s.add(t); return t; });
    const lit = ALL.map(q => { const [x, z] = SQ(q), t = B(.94, .02, .94, '#ffbe2e!', x, -.035, z); s.add(t); return t; });
    // trees, lamp posts, benches and hedges round about
    const tree = (x, z, k) => G(C(.22 * k, .3 * k, 1.6 * k, '#5a3c2a', 0, -.6, 0, 8), S(1.1 * k, '#24482f', 0, 1.7 * k, 0, 2), S(.8 * k, '#2d5738', .7 * k, 1.2 * k, .3, 2)).at(x, 0, z);
    for (const [x, z, k] of [[-8, -6, 1.3], [8.2, -5, 1.5], [-7.6, 1.5, 1.0], [8, 3.2, 1.0], [-11, -16, 1.8], [10.5, -17, 1.9], [-6, -17, 1.2], [6, -16.5, 1.3]]) s.add(tree(x, z, k));
    for (const [x, z] of [[-5.7, -4.8], [5.7, -4.8], [-5.9, 4.6], [5.9, 4.6]]) s.add(G(C(.07, .1, 2.4, '#1c1c26', 0, -.6, 0, 8), S(.24, '#ffe2a0!', 0, 1.95, 0, 2), C(.3, .2, .14, '#1c1c26', 0, 2.14, 0, 12)).at(x, 0, z));
    for (const q of [-1, 1]) s.add(G(B(.5, .12, 2.2, '#8a5a34', 0, -.05, 0), B(.1, .7, 2.2, '#8a5a34', q * .28, .15, 0), ...[-.9, .9].map(z => B(.45, .5, .1, '#222228', 0, -.55, z))).at(q * 6.4, 0, -.8));
    // the gate: two stone pillars, an iron arch and the firm's sign hung in it
    for (const q of [-1, 1]) s.add(B(.8, 4.6, .8, '#9a8a78', q * 2.55, -.6, -16), B(1.0, .25, 1.0, '#c2b29c', q * 2.55, 4.0, -16), S(.28, '#ffe2a0!', q * 2.55, 4.55, -7.8, 2), ...N(9, i => C(.05, .05, 2.6, '#1c1c26', q * (3.2 + i * .45), -.6, -7.8, 6)), B(4.2, .08, .08, '#1c1c26', q * 4.9, 1.7, -16));
    s.add(T(2.55, .09, '#1c1c26', 0, 3.4, -16.05, 32, undefined, PI), plate('TWO SIGMA', 'The knight comes home #533', 4.2, 2.3, { bg: '#f7f0df', c: '#16203a', c2: '#16203a', frame: '#1c1c26', res: 320, fz: .062, lw: .8, ly: .4 }).at(0, 2.45, -15.9));
    // ---- the knight's jumps. [time, from, to, seconds]
    const J = [], jump = (t, a, b, d = .5) => J.push([t, a, b, d]);
    jump(w(3, 'picks') - .05, [0, 0], [1, 2], .6);
    // jumping around for ages: a real random walk, then home
    const R_ = rng('walk533'); let p = [1, 2]; const walk = [p];
    for (let i = 0; i < 24; i++) { const o = nb(p); p = o[Math.floor(R_() * o.length)]; walk.push(p); }
    { const prev = new Map([[0, null]]), todo = [[0, 0]]; while (!prev.has(ID(p))) { const a = todo.shift(); for (const b of nb(a)) if (!prev.has(ID(b))) { prev.set(ID(b), a); todo.push(b); } } while (ID(p) !== 0) { p = prev.get(ID(p)); walk.push(p); } }   // the shortest way home
    const A0 = w(6, 'Let') - .1, A1 = w(6, 'ask'), step = (A1 - A0) / (walk.length - 1);
    for (let i = 1; i < walk.length; i++) jump(A0 + (i - 1) * step, walk[i - 1], walk[i], Math.min(.4, step));
    jump(w(7, 'Every'), [0, 0], [1, 2], .55); jump(w(7, 'backwards'), [1, 2], [0, 0], .55);
    const OUT = w(9) - .2, AWAY = w(7, 'So') - .15;
    // long run: the piles are in step with the number of jumps
    const HOW = w(6, 'how'), STACK = .16;
    const seen = t => { const v = N(64, () => 0); for (const [q, , b, d] of J) if (q >= A0 - .01 && q < A1 && t >= q + d) v[ID(b)]++; return v; };
    const tall = t => { const v = seen(t), k = eio((t - HOW) / .8), gone = eio((t - OUT) / .5); return ALL.map((q, i) => lerp(Math.min(1.2, v[i] * .22), nb(q).length * STACK, k) * (1 - gone)); };
    const piles = ALL.map(q => { const [x, z] = SQ(q); const mk = c => { const g = G(C(.3, .3, 1, c, 0, 0, 0, 20), ...N(4, i => T(.3, .012, '#6a4a10', 0, (i + .6) / 4.4, 0, 20).rx(PI / 2))).at(x, -.03, z); s.add(g); return g; }; return { on: mk('#ffbe2e'), off: mk('#8d8a82') }; });
    const K = knight(); s.add(K);
    const hay = G(R(.75, .45, .55, '#e3b946', 0, 0, 0, .1), ...[-.18, .18].map(x => B(.05, .47, .57, '#8a5a24', x, -.01, 0)), ...N(14, i => B(.34, .022, .022, '#f4d571', -.3 + (i * .37) % .62, .44 + (i % 3) * .03, .2 - (i * .13) % .4).rz((i % 5 - 2) * .35))).at(1.02, .0, .1); K.add(hay);
    s.my = { J, A0, A1, HOW, OUT, AWAY, STACK };
    s.sfx.push(...J.filter((q, i) => q[0] < A0 || q[0] >= A1 || i % 3 === 0).map(q => ({ n: 'thud', t: q[0] + q[3] * .85, g: .25 })), { n: 'ding', t: HOW + .5, g: .4 }, { n: 'slideup', t: w(9, 'count'), g: .4 }, { n: 'ding', t: w(9, '336'), g: .5 });
    const own = guest(s, 'r', { obj: K, from: 'left', x: 340, y: 700, h: 330, unit: 1.45, up: .75, near: .5, yaw: -.35 });
    const AT = [0, 0, 0], VIEW = { at: AT, el: 49, h: 20.6, fov: 24 };
    orbit(s, [[{ t: 0 }, { at: [0, 2.45, -15.9], el: 5, h: 8.4, fov: 30 }, 0], [{ t: 1.1 }, VIEW, 1.6], [{ t: s.u[4].s - .82 }, { ...VIEW, h: 20.8 }, .9]], .05);
    return t => {
      const H = tall(t), past = q => t >= q;
      // which squares are lit
      const L = new Set(), add = (...q) => q.forEach(x => L.add(ID(x)));
      if (past(w(2, '2')) && !past(w(3))) add(...(past(w(2, 'corner')) ? [[0, 0]] : []));
      if (past(w(3, 'every')) && !past(s.u[3].s)) add(...(past(w(3, 'picks')) ? [[1, 2]] : [[1, 2], [2, 1]]));
      if (past(w(4, 'back'))  && !past(w(6))) add([0, 0]);
      if (past(HOW) && !past(w(7))) add([0, 0]);
      if (past(w(7, 'So')) && !past(w(8))) add([3, 3], [0, 0]);
      if (past(w(8)) && !past(OUT)) add(...(past(w(8, '2')) ? [[3, 3], [0, 0]] : [[3, 3]]));
      if (past(w(9, 'corner')) && !past(w(9, 'middle'))) add([0, 0], [7, 0], [0, 7], [7, 7]);
      if (past(w(9, 'middle')) && !past(w(9, 'whole'))) add(...ALL.filter(([c, r]) => c > 1 && c < 6 && r > 1 && r < 6));
      if (past(w(9, '336'))&& !past(w(10))) add(...ALL);
      if (past(w(10))) add([0, 0]);
      lit.forEach((o, i) => o.visible = L.has(i));
      // the piles
      const hot = past(w(7, 'So')) && !past(OUT) ? L : null;
      piles.forEach((o, i) => { const h = H[i], on = !hot || hot.has(i); o.on.visible = h > .01 && on; o.off.visible = false; o.on.scale.y = Math.max(.001, h); o.off.scale.y = Math.max(.001, Math.min(h, .07)); });
      // the knight
      let pos = [0, 0], a = null; for (const j of J) { if (t < j[0]) break; const e = cl((t - j[0]) / j[3]); if (e < 1) a = [j, e]; pos = j[2]; }
      const [x, z] = SQ(pos); let X = x, Z = z, Y = H[ID(pos)], lean = 0, face = x > .6 ? PI : 0;
      if (a) { const [[, from, to], e] = a, f = SQ(from), g = SQ(to), k = eio(e); X = lerp(f[0], g[0], k); Z = lerp(f[1], g[1], k); Y = lerp(H[ID(from)], H[ID(to)], k) + sin(PI * e) * 1.25; lean = sin(TAU * e) * .25; face = g[0] > f[0] ? 0 : PI; }
      if (t >= AWAY) { const k = eio((t - AWAY) / .7); X = lerp(x, -4.75, k); Z = lerp(z, 3.0, k); Y = lerp(Y, -.45, k) + sin(PI * k) * 1.2; face = 0; }
      K.visible = true; hay.visible = false; K.position.set(X, Y, Z); K.quaternion.identity(); K.rotation.set(0, face - .25 * cos(face), lean * cos(face)); K.scale.setScalar(1.3); K.jaw.rotation.z = 0;
      if (t >= s.gst) { own(t); hay.visible = true; K.jaw.rotation.z = -.55 * mouth(s, 'r', t); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.4) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0];
    const sq = (q, y = .05) => { const [x, z] = SQ(q); return P([x, y, z]); };
    const top = (txt, col, q, z = 52) => k.tag(txt, [540, 374], col, { z, k: q });
    // the L: two along, one to the side
    const L = (a, b, c, col, q1, q2) => { const [x0, z0] = SQ(a), [x1, z1] = SQ(b), d = Math.hypot(x1 - x0, z1 - z0); k.path([[x0 + (x1 - x0) / d * .55, .08, z0 + (z1 - z0) / d * .55], [x1, .08, z1]], col, 13, { k: q1 }); if (q2 > 0) { k.path([SQ(b), SQ(c)].map(([x, z]) => [x, .08, z]), col, 13, { k: q2 }); } };
    const head = (q, col, r = 24) => { const p = sq(q, .08); k.disc('', p[0], p[1], r, col); };
    if (past('2@2') && !past(3)) { L([0, 0], [0, 2], [1, 2], 'g', on('2@2', .5), on('2@1', .35)); const a = sq([0, 1]), b = sq([1, 2]); k.tag('2', [a[0] + u * .55, a[1]], 'g', { z: 54, k: on('2@2', .3) }); if (past('2@1')) { k.tag('1', [b[0], b[1] - u * .65], 'g', { z: 54, k: on('2@1', .3) }); if (on('2@1', .35) >= 1) head([1, 2], 'g'); } }
    if (past('3@every') && !past(4)) { if (!past('3@picks')) { L([0, 0], [0, 2], [1, 2], 'w', on('3@every', .4), on('3@every+.3', .3)); L([0, 0], [2, 0], [2, 1], 'w', on('3@jump', .4), on('3@jump+.3', .3)); } if (past('3@random')) top('pick one at random', 'w', on('3@random', .3), 46); }
    if (past('4@back') && !past(6)) { const q = on('4@back', .8); const pts = [[1, 2], [3, 3], [4, 5], [2, 4], [1, 2], [2, 0], [0, 0]].map(c => { const [x, z] = SQ(c); return [x, .1, z]; }); if (!past(5)) k.path(pts, 'w', 8, { k: q, dash: [18, 16] }); }
    if (past(6) && !past(7)) { if (!past(m.HOW ? '6@how' : 6)) top('jumping for ages ...', 'w', 1, 46); else { top('how often is it in the corner?', 'g', on('6@how', .3), 46); } }
    // backwards too
    if (past('7@Every') && !past('7@So')) { const a = sq([0, 0]), b = sq([1, 2]); k.arrow(a[0], a[1], b[0], b[1], 'w', 10, { k: on('7@Every', .5) }); if (past('7@backwards')) k.arrow(b[0], b[1], a[0], a[1], 'g', 10, { k: on('7@backwards', .5) }); top(past('7@backwards') ? 'there, and back' : 'there ...', 'w', 1, 46); }
    const into = (q, col, a) => nb(q).forEach(n => { const p = sq(n), r = sq(q); k.arrow(p[0], p[1], lerp(p[0], r[0], .72), lerp(p[1], r[1], .72), col, 9, { k: a, h: 22 }); });
    if (past('7@So') && !past(8)) { into([3, 3], 'w', on('7@So', .5)); into([0, 0], 'g', on('7@more#2', .5)); top('more ways in, more visits', 'g', on('7@So', .3), 46); }
    if (past(8) && !past(9)) { const a = sq([3, 3], 8 * m.STACK), b = sq([0, 0], 2 * m.STACK); k.tag('8 jumps', [a[0], a[1] - u * .75], 'g', { z: 48, k: on('8@8', .3) }); if (past('8@2')) k.tag('2 jumps', [b[0] + u * 1.35, b[1]], 'g', { z: 48, k: on('8@2', .3) }); if (past('8@4')) top('4 × the visits', 'g', on('8@4', .3), 54); }
    // the number of jumps from every square
    if (past('9@count')) { const t0 = at('9@count'); ALL.forEach(q => { const d = nb(q).length, i = q[0] + q[1]; const a = cl((t - t0 - i * .07) / .2); if (a <= 0) return; const [c, r] = q, corner = (c === 0 || c === 7) && (r === 0 || r === 7), mid = c > 1 && c < 6 && r > 1 && r < 6;
      const hot = past(10) ? (c === 0 && r === 0) : past('9@336') ? true : past('9@whole') ? false : past('9@middle') ? mid : past('9@corner') ? corner : false; const p = sq(q); const dark = hot || (c + r) % 2;
      g.save(); g.globalAlpha *= a * (hot || !past('9@corner') || past('9@whole') && !past(10) ? 1 : .6); g.font = `${u * (hot ? .64 : .52)}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = dark ? '#1b1626' : '#ffffff'; g.fillText(String(d), p[0], p[1] + 2); g.restore(); }); }
    if (past('9@corner') && !past(10)) top(past('9@336') ? '336 jumps in all' : past('9@whole') ? 'add them all up' : past('9@middle') ? 'middle: 8 each' : 'corner: just 2', 'g', 1, 52);
    if (past(10)) top(past('11@168') ? 'back every 168 jumps' : past('10@168') ? '1 time in every 168' : past('10@336') ? '2 of those 336' : "the corner's 2", 'g', on(10, .3), 52);
  },
});
export default F;
