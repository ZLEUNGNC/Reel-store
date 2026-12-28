// Paper, batch 6 (2): frogs on a beach at noon, a terraced field seen from above, a viaduct over a valley and an autumn tree being cut up (filter: paper). Runs on core/lesson.mjs
import { G, B, C, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, guest, mouth, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
// the WorldQuant logo is hairline thin and can't be read on paper, so that firm's name is written in solid letters, on the sign and in the header
const solid = (g, str, x, y, z, c, max) => { g.save(); g.font = `${z}px Bricolage`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y, max); g.restore(); };
const wqSkin = { ...skin, head: g => { SK.paper.panel(g, 205, 110, 670, 80, 'board'); solid(g, 'WorldQuant · The longest stream #143', 540, 152, 40, INK, 620); } };
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
// an upright piece of paper (facing +z) and a flat one lying on the ground
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const lie = (pts, c, x, y, z, d = .05) => G(poly(pts, d, c).rx(-PI / 2)).at(x, y, z);
const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), cl(k))).toString(16).padStart(2, '0')).join('');
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el, name) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .7, ly: .4 }); if (name) sg.add(texq(2.3, .5, (g, W, H) => { solid(g, name, W / 2, H / 2, H * .78, INK, W * .96); }, 0, .17, .09, 0, { res: 560, cut: true })); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const keys = (at, el, rest, first, wide, ask, wk) => [[{ t: 0 }, { at, az: 0, el, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { ...rest, h: first }, 1.7], [ask, { ...rest, h: wide }, 1], [`${wk}+-.8`, rest, 1.1]];
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));
const pop = (o, k, sc = 1) => { o.visible = k > .01; o.scale.setScalar(Math.max(.01, k >= 1 ? sc : back(k) * sc)); };
// piecewise path through [time, value] points, each move easing into its point
const along = (K, t) => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x, d = .4] = K[i]; if (t >= a) v = lerp(v, x, eio(cl((t - a) / d))); } return v; };

// ------------------------------------------------------------------ 11 · frogs up the beach. Squares are CS wide, the line of shells is y = 0, row r (1 = first above the line) has its middle at (r - .5) * CS
const CS = .66, FX = i => i * CS, FY = r => (r - .5) * CS;
// the fewest frogs that reach each row, and the jumps that do it: [the jumper, the one jumped over, where it lands]
const SOLVE = [null,
  { s: [[0, -1], [0, 0]], m: [[[0, -1], [0, 0], [0, 1]]] },
  { s: [[-2, 0], [-1, 0], [0, -1], [0, 0]], m: [[[0, -1], [0, 0], [0, 1]], [[-2, 0], [-1, 0], [0, 0]], [[0, 0], [0, 1], [0, 2]]] },
  { s: [[-2, 0], [-1, 0], [0, -3], [0, -2], [0, -1], [0, 0], [1, 0], [2, 0]], m: [[[0, -1], [0, 0], [0, 1]], [[2, 0], [1, 0], [0, 0]], [[0, -3], [0, -2], [0, -1]], [[0, 0], [0, 1], [0, 2]], [[-2, 0], [-1, 0], [0, 0]], [[0, -1], [0, 0], [0, 1]], [[0, 1], [0, 2], [0, 3]]] },
  { s: [[-1, -3], [0, -3], [-3, -2], [-2, -2], [-1, -2], [0, -2], [1, -2], [-2, -1], [-1, -1], [0, -1], [1, -1], [-4, 0], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [4, 0]], m: [[[0, -1], [0, 0], [0, 1]], [[-2, -1], [-1, -1], [0, -1]], [[-2, 0], [-1, 0], [0, 0]], [[-1, -3], [-1, -2], [-1, -1]], [[-4, 0], [-3, 0], [-2, 0]], [[-3, -2], [-2, -2], [-1, -2]], [[-1, -2], [-1, -1], [-1, 0]], [[0, 0], [0, 1], [0, 2]], [[2, 0], [1, 0], [0, 0]], [[0, -1], [0, 0], [0, 1]], [[1, -2], [1, -1], [1, 0]], [[-2, 0], [-1, 0], [0, 0]], [[4, 0], [3, 0], [2, 0]], [[0, 1], [0, 2], [0, 3]], [[0, -3], [0, -2], [0, -1]], [[0, -1], [0, 0], [0, 1]], [[2, 0], [1, 0], [0, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 2], [0, 3], [0, 4]]] }];
const little = (c, belly, ink) => G(up(soft([[-.25, .02], [-.27, .26], [-.14, .34], [.14, .34], [.27, .26], [.25, .02]], 4), c, 0, 0, 0, .12), up(soft([[-.14, .04], [-.14, .15], [0, .2], [.14, .15], [.14, .04]], 4), belly, 0, 0, .09, .02),
  ...[-1, 1].map(q => G(up(circ(.105, 14), c, 0, 0, 0, .08), up(circ(.07, 12), '#ffffff', 0, 0, .06, .02), up(circ(.038, 10), ink, 0, 0, .08, .02)).at(q * .14, .37, .03)), up(rect(.22, .025), ink, 0, .25, .1, .02), ...[-1, 1].map(q => up(soft([[q * .14, .12], [q * .3, .0], [q * .1, .0]], 3), c, 0, 0, .11, .04)));
// a frog flat on its back at the bottom of the beach, for the quip
const lounger = () => {
  const jaw = G(up(soft([[-.2, 0], [.2, 0], [.14, -.1], [-.14, -.1]], 4), '#8cc63f', 0, 0, 0, .08), up(soft([[-.16, 0], [.16, 0], [0, -.05]], 4), '#8a2a3a', 0, 0, .05, .02)).at(-.52, .4, .22);
  const o = G(up(soft([[-.95, -.06], [.95, -.06], [.9, .06], [-.9, .06]], 3), '#2a9fc0', 0, 0, .05, .2), up(soft([[-.3, .08], [-.18, .44], [.3, .46], [.62, .26], [.6, .08]], 6), '#6fae2e', 0, 0, .06, .24), up(soft([[-.08, .14], [.04, .34], [.34, .34], [.46, .14]], 5), '#d9ec8a', 0, 0, .2, .04),
    up(soft([[.4, .14], [.66, .62], [.84, .58], [.66, .18]], 4), '#5c9a28', 0, 0, .14, .1), up(soft([[.7, .6], [.98, .3], [1.04, .38], [.84, .66]], 3), '#8cc63f', 0, 0, .2, .08),
    up(soft([[-.86, .14], [-.88, .54], [-.62, .7], [-.28, .62], [-.2, .24], [-.5, .1]], 5), '#6fae2e', 0, 0, .1, .2),
    ...[-.7, -.36].map(x => G(up(circ(.17, 18), '#6fae2e', 0, 0, 0, .12), up(circ(.125, 14), '#1b1626', 0, 0, .09, .02), up(circ(.03, 8), '#ffffff', -.04, .05, .11, .02)).at(x, .74, .12)), up(rect(.2, .04), '#1b1626', -.53, .76, .24, .02), jaw,
    up(soft([[-.24, .3], [.12, .2], [.14, .28], [-.2, .42]], 3), '#8cc63f', 0, 0, .28, .06));
  o.jaw = jaw; return o; };
F.QQ11 = lesson({
  skin, n: 14, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.55, .8, .92], [.98, .86, .58], { key: [1.08, 1.05, .98] }), post: paper, music: 'surf*.5', cy: [870, 960, 656], y0: 992, rowZ: 46, rowH: 60,
  facts: [['2@one', 'a frog on', 'every square', 'n'], ['3@jumps', 'jump over 1,', 'not diagonal', 'b'], ['3@home', 'it goes', 'home', 'r']],
  work: [['6@2#1', 'frogs needed: {b|2}', '6@4#1', ', {b|4}', '6@8', ', {b|8}', '6@20', ', {b|20}'], ['9@lands', '0.24 + 0.38 = {g|0.62}'], ['10@never', 'the total never goes up'], ['11@1', 'whole beach = exactly {r|1}']], answer: ['12@4', '4 rows'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(up(rect(30, 30), '#f6d694', 0, 0, -.42, .05), up(rect(30, 2.6), '#2a93bd', 0, 5.0, -.38, .05), up(soft([[-9, 3.9], [-6, 3.62], [-3, 3.9], [0, 3.62], [3, 3.9], [6, 3.62], [9, 3.9], [9, 4.3], [-9, 4.3]], 4), '#e9f8ff', 0, 0, -.34, .05), up(rect(30, 12), '#a8dcef', 0, 12.2, -.36, .05));
    const tile = [];
    for (let r = -9; r <= 5; r++) for (let i = -5; i <= 5; i++) { const alt = (i + r + 40) % 2; const base = up(rect(CS - .045, CS - .045), r > 0 ? (alt ? '#ffeec4' : '#fbe3ac') : (alt ? '#dfa862' : '#d69c54'), FX(i), FY(r), -.3, .05); s.add(base);
      const d = abs(i) + 5 - r, v = Math.pow(.618, d), glow = up(rect(CS - .045, CS - .045), mixc('#fbe6b4', '#ff7a1a', Math.pow(v, .55)), FX(i), FY(r), -.22, .05), sum = up(rect(CS - .045, CS - .045), '#ffb52e', FX(i), FY(r), -.18, .05), gold = up(rect(CS - .045, CS - .045), '#ffd02e', FX(i), FY(r), -.14, .05); s.add(glow, sum, gold); tile.push({ i, r, d, glow, sum, gold }); }
    // the line of shells
    s.add(up(rect(20, .09), '#ffffff', 0, 0, -.08, .05));
    for (let i = -11; i <= 11; i++) s.add(G(up([[-.15, .08], [-.12, -.02], [-.05, -.1], [.05, -.1], [.12, -.02], [.15, .08], [.06, .11], [-.06, .11]], i % 2 ? '#ff9d86' : '#fff4ee', 0, 0, 0, .06), ...[-.06, 0, .06].map(x => up(rect(.018, .13), '#c96a58', x, .01, .04, .02))).at(i * .36, 0, .02));
    const frog = []; for (let r = -9; r <= 0; r++) for (let i = -5; i <= 5; i++) { const lit = little('#57a62a', '#d9ec8a', '#14210c'), dim = little('#a59a5e', '#c9bd86', '#5a5230'), o = G(lit, dim); s.add(o); frog.push({ i, r, o, lit, dim }); }
    const jumper = N(2, () => { const o = little('#57a62a', '#d9ec8a', '#14210c'); s.add(o); return o; }), mate = N(2, () => { const o = little('#57a62a', '#d9ec8a', '#14210c'); s.add(o); return o; });
    // ---- line 6: the four crowds
    const A = [w(6, 'To'), w(6, 'For#1'), w(6, 'For#2'), w(6, 'For#3', -.15)], J = [[w(6, '2#1', .1), A[1] - .3], [w(6, '4#1', -.3), A[2] - .25], [w(6, '8', -.3), A[3] - .25], [A[3] + .45, s.u[5].e + .35]];
    const jb = w(3, 'jumps'), rew3 = s.u[3].s - .55;
    const all = s.u[6].s - .1, more = w(7, 'many'), gone8 = s.u[7].s - .1;
    const g9 = w(9, 'jumps'), o9 = w(9, 'Any'), back11 = w(11, "you'd", -.1), r12 = s.u[11].s - .1, up12 = [r12 + .35, w(12, '4', .25)];
    s.T = { A, J, jb, rew3, all, g9, o9, up12 };
    s.sfx.push(...[jb, ...J.map(j => j[0]), g9, o9 + .4, up12[0]].map(t => ({ n: 'pop', t, g: .4 })), { n: 'wrong', t: w(9, 'loses'), g: .3 }, { n: 'ding', t: up12[1], g: .5 }, { n: 'wrong', t: w(12, 'impossible'), g: .35 });
    const rest = { at: [0, .33, 0], az: 0, el: 1, fov: 34, h: 16.7 }; orbit(s, keys([0, 1.2, 0], 1, rest, 16, 17.2, 4, 6), .05);
    const sg = signboard(s, 'QRT', 'Frogs up the beach #11', [0, 1.2, 0], 1);
    const lz = lounger(); s.add(lz); const come = guest(s, 'd', { obj: lz, from: 'below', x: 540, y: 830, h: 300, unit: 1.4, up: .35, early: .05 });
    return t => { sg(t);
      // which crowd is on the beach, and how many of its jumps have happened
      let set = null, p = 0, grow = 1, everyone = 1;
      if (t < s.u[5].s) { if (t > jb - .4 && t < rew3 + .5) { set = SOLVE[1]; p = cl((t - jb) / .7) * (1 - cl((t - rew3) / .4)); } }
      else if (t < all) { let k = 0; while (k < 3 && t >= A[k + 1]) k++; set = SOLVE[k + 1]; p = cl((t - J[k][0]) / Math.max(.3, J[k][1] - J[k][0])) * set.m.length; grow = cl((t - A[k]) / .25); everyone = 0; }
      else if (t < gone8) { everyone = cl((t - all) / .5); }
      else if (t < back11) everyone = 1 - cl((t - gone8) / .35);
      else if (t < r12) everyone = cl((t - back11) / .5);
      else { set = SOLVE[4]; p = cl((t - up12[0]) / Math.max(.3, up12[1] - up12[0])) * 19; grow = cl((t - r12) / .3); everyone = 0; }
      const where = new Map(), homes = new Map();
      if (set) { const at = new Map(set.s.map(q => [q + '', q + ''])); set.s.forEach(q => where.set(q + '', { x: q[0], y: q[1], h: 0, sc: 1 }));
        set.m.forEach(([a, b, c], j) => { const f = cl(p - j); if (f <= 0) return; const ia = at.get(a + ''), ib = at.get(b + ''), e = eio(f); where.set(ia, { x: lerp(a[0], c[0], e), y: lerp(a[1], c[1], e), h: sin(PI * f) * .42, sc: 1 }); where.set(ib, { x: b[0] + .35 * e, y: b[1] - .35 * e, h: sin(PI * f) * .2, sc: 1 - cl((f - .35) / .6) }); at.delete(a + ''); at.delete(b + ''); at.set(c + '', ia); }); }
      const demo3 = t > jb - .45 && t < rew3 + .45, hello = t > w(2, 'get') && t < s.u[2].s;
      frog.forEach((q, j) => { const key = q.i + ',' + q.r, m = where.get(key); let x = q.i, y = q.r, h = 0, sc = 1, lit = true;
        if (m) { x = m.x; y = m.y; h = m.h; sc = m.sc; if (t > s.u[5].s) sc *= grow; }
        else if (t >= s.u[5].s) sc = everyone; else lit = !demo3;
        const rows = cl((t - w(2, 'every', -.2) - (-q.r) * .12) / .25); if (t < s.u[2].s && q.r < -1) sc *= t < 2.4 ? 1 : rows;
        q.lit.visible = lit; q.dim.visible = !lit; q.o.visible = sc > .02; q.o.scale.setScalar(Math.max(.02, sc * 1.1));
        q.o.position.set(FX(x), FY(y) - .24 + h + (hello ? hop(t, w(2, 'get') + abs(q.i) * .04, .35, .12) : 0) + (t > more && t < more + 1 ? hop(t, more + (q.i + 5) * .05, .35, .14) : 0), h > 0 ? .25 : .03); });
      // line 9: a jump towards the target keeps the score, a jump away loses it
      const show9 = [[t > s.u[8].s + 1 && t < o9 - .1, 0, [2, 3, 4], g9], [t > o9 - .1 && t < s.u[9].s, 2, [4, 3, 2], o9 + .45]];
      show9.forEach(([on, col, rows, t0], k) => { const f = cl((t - t0) / .7), e = eio(f); jumper[k].visible = on; mate[k].visible = on && f < .95; jumper[k].position.set(FX(col), FY(lerp(rows[0], rows[2], e)) - .24 + sin(PI * f) * .4, .25); mate[k].position.set(FX(col) + .3 * e, FY(rows[1]) - .24 - .2 * e, .05); mate[k].scale.setScalar(Math.max(.02, 1 - cl((f - .35) / .6))); });
      // the squares: scores glow outwards, then the whole beach below the line is added up
      const t8 = w(8, 'give', -.1), sh = w(8, 'shrinks', -.1), add = w(11, 'add'), one = w(11, '1', -.1);
      tile.forEach(q => { q.glow.visible = t > t8 && t < r12 && (q.d === 0 ? true : t > sh + q.d * .11) && !(t > s.u[10].s && q.r <= 0) && q.r > -10;
        q.sum.visible = q.r <= 0 && t > add - q.r * (one - add) / 9 && t < s.u[11].s - .1;
        const k6 = [1, 2, 3, 4].find(k => q.i === 0 && q.r === k && t > J[k - 1][1] - .05 && t < all);
        const tgt = q.i === 0 && q.r === 5 && t > w(7, '5', -.1) && t < t8;
        q.gold.visible = !!k6 || tgt || (q.i === 0 && q.r === 4 && t > up12[1] - .1); });
      come(t); lz.jaw.rotation.z = .45 * mouth(s, 'd', t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return;
    const at = (x, r, dy = 0) => P([x, FY(r) + dy, .1]), fade = (a, d = .3) => cl((t - a) / d);
    // how many rows past the line, down the left side
    if (t > (s.wt(2, 'line') + -.1)) for (let r = 1; r <= 5; r++) k.tag(String(r), at(-3.98, r), t > s.wt(12, '4') && r === 4 ? 'n' : 'b', { z: 48, k: fade((s.wt(2, 'line') + -.1) + r * .08) });
    if (t > (s.wt(2, 'up') + -.1) && t < s.u[2].s) [-2.4, 0, 2.4].forEach(x => { const a = at(x, 0, .1), b = at(x, 3); k.arrow(a[0], a[1], b[0], b[1], 'r', 18, { k: fade((s.wt(2, 'up') + -.1), .5), h: 46 }); });
    if (t > s.u[2].s && t < s.u[3].s - .5) { const a = at(0, 1); if (t > s.wt(3, 'empty') - .1 && t < T.jb) k.tag('empty', [a[0] + 200, a[1]], 'g', { z: 46 }); if (t > s.wt(3, 'home') - .1) k.tag('gone home', at(2.1, 0), 'r', { z: 46, k: fade(s.wt(3, 'home') - .1) }); }
    if (t > s.u[3].s && t < s.u[5].s) { k.tag('how far?', at(2.3, 3), 'r', { z: 54, k: fade(s.u[3].s + .3) }); }
    // the crowds it takes
    if (t > s.u[5].s && t < s.u[7].s) [['2 frogs', '2#1'], ['4 frogs', '4#1'], ['8 frogs', '8'], ['20 frogs', '20']].forEach(([str, q], i) => { const a = s.wt(6, q) - .1; if (t > a) k.tag(str, at(2.2, i + 1), t < T.all && (i === 3 || t < T.A[i + 1]) ? 'b' : 's', { z: 46, k: fade(a) }); });
    if (t > s.wt(7, '5') - .1 && t < s.u[7].s) k.tag('? frogs', at(2.2, 5), 'r', { z: 50, k: fade(s.wt(7, '5') - .1) });
    if (t > s.wt(7, 'many') - .1 && t < s.u[7].s) k.tag('as many as you like', at(0, 2.5), 'g', { z: 50, k: fade(s.wt(7, 'many') - .1) });
    // the scores
    const num = (x, r, str, a, c = 'w') => { if (t > a) k.tag(str, at(FX(x), r), c, { z: str.length > 1 ? 46 : 62, plain: true, k: fade(a, .25) }); };
    const t8 = (s.wt(8, 'worth') + -.1), sh = (s.wt(8, 'shrinks') + -.1), a62 = (s.wt(8, '0.62') + -.3);
    if (t > s.u[7].s && t < s.u[10].s) { num(0, 5, '1', t8); const V = ['1', '.62', '.38', '.24', '.15', '.09'];
      for (let d = 1; d <= 5; d++) num(0, 5 - d, V[d], d === 1 ? a62 : sh + d * .14);
      if (t < s.u[8].s) for (let d = 1; d <= 3; d++) for (const q of [-1, 1]) num(q * d, 5, V[d], d === 1 ? a62 : sh + d * .14);
      if (t > T.o9 - .1 && t < s.u[9].s) [[4, '.24'], [3, '.15'], [2, '.09']].forEach(([r, str]) => num(2, r, str, T.o9 - .1)); }
    if (t > s.wt(8, 'aiming') - .1 && t < s.u[8].s) k.tag('target', at(2.9, 4), 'r', { z: 48, k: fade(s.wt(8, 'aiming') - .1) });
    if (t > s.wt(9, '2') - .1 && t < T.o9 - .1) k.tag('.24 + .38', at(2.05, 2.5), 'b', { z: 50, k: fade(s.wt(9, '2') - .1) });
    if (t > s.wt(9, 'lands') - .1 && t < T.o9 - .1) k.tag('= .62  same', at(2.05, 4), 'n', { z: 50, k: fade(s.wt(9, 'lands') - .1) });
    if (t > T.o9 + .2 && t < s.u[9].s) { k.tag('.39 used', at(-1.7, 3.5), 'w', { z: 48, k: fade(T.o9 + .2) }); k.tag('.09 back', at(-1.7, 2.3), 'r', { z: 48, k: fade(T.o9 + .9) }); if (t > s.wt(9, 'loses') - .1) { const v = at(FX(3), 2); k.cross(v[0] + 6, v[1], 30, 'r', fade(s.wt(9, 'loses') - .1)); } }
    if (t > s.u[9].s && t < s.u[10].s) { k.tag('total score', at(2.3, 3), 'w', { z: 48 }); k.tag('never up', at(2.3, 2), 'r', { z: 54, k: fade(s.wt(10, 'never') - .1) }); const v = at(2.3, 4.6); if (t > s.wt(10, 'up') - .15) k.cross(v[0], v[1] + 20, 34, 'r', fade(s.wt(10, 'up') - .15)); k.arrow(v[0] - 70, v[1] + 62, v[0] - 70, v[1] - 14, 'r', 16, { k: fade(s.wt(10, 'go') - .15), h: 40 }); }
    if (t > s.u[10].s && t < s.u[11].s - .1) { num(0, 5, '1', s.u[10].s, 'r');
      const add = s.wt(11, 'add'), one = (s.wt(11, '1') + -.1), n = Math.min(8, Math.max(0, Math.floor((t - add) / (one - add) * 9)));
      const cum = ['0', '0.38', '0.62', '0.76', '0.85', '0.91', '0.94', '0.97', '0.98'];
      k.tag('all below the line', at(2.05, 3.4), 'w', { z: 40 }); k.tag(t < one ? cum[n] : 'exactly 1', at(2.05, 2.2), t < one ? 'g' : 'r', { z: 62 });
      if (t > s.wt(11, 'endless') - .1) [-3.98, 3.98].forEach(x => { const a = at(x, 0, -.2), b = at(x, -3); k.arrow(a[0], a[1], b[0], b[1], 'r', 18, { k: fade(s.wt(11, 'endless') - .1, .4), h: 40 }); });
      if (t > s.wt(11, 'never') - .1) k.tag('never enough', at(-1.95, 3), 'r', { z: 50, k: fade(s.wt(11, 'never') - .1) }); }
    if (t > s.u[11].s - .1 && t < s.gst) { if (t > T.up12[1]) { const v = at(FX(1.7), 4); k.tick(v[0], v[1], 28, 'n', fade(T.up12[1])); k.tag('20 frogs', at(2.4, 4), 'n', { z: 46, k: fade(T.up12[1]) }); }
      if (t > s.wt(12, 'fifth') - .1) { const v = at(FX(1.2), 5); k.cross(v[0], v[1], 30, 'r', fade(s.wt(12, 'fifth') - .1)); k.tag('never', at(2.3, 5), 'r', { z: 50, k: fade(s.wt(12, 'impossible') - .2) }); } }
  },
});

// ------------------------------------------------------------------ 143 · the longest stream. HT = the heights, LEN = longest path from that square (row 0 at the back)
const HT = [[9, 9, 4, 7], [6, 6, 8, 5], [2, 1, 1, 3], [7, 2, 3, 0]], LEN = [[4, 3, 1, 4], [3, 2, 4, 3], [2, 1, 1, 2], [3, 2, 3, 1]];
const W4 = 1.5, VX = c => (c - 1.5) * W4, VZ = r => (r - 1.5) * W4, TOP = h => .09 + h * .15;
const mop = () => G(up(rect(.09, 1.7), '#b9783f', 0, .62, 0, .08), up(soft([[-.36, -.28], [-.2, .02], [0, .08], [.2, .02], [.36, -.28], [.2, -.22], [.1, -.34], [0, -.24], [-.1, -.34], [-.2, -.22]], 3), '#f1ead8', 0, 0, .06, .1), up(rect(.24, .12), '#2f7d8a', 0, .06, .12, .08), ...[[-.55, -.3, .09], [.5, -.33, .11], [.28, -.42, .07]].map(([x, y, r]) => up(circ(r, 14), '#4aa8e0', x, y, .08, .04)));
F.QQ143 = lesson({
  skin: wqSkin, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.68, .84, .92], [.84, .9, .7], { key: [1.08, 1.06, 1.0] }), post: paper, music: 'folk*.5', cy: [880, 960, 700], y0: 992, rowZ: 46, rowH: 60,
  cast: { h: ['s3 h:bob/brown t:apron/blue l:navy f:black nomark lash', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, acts: { 14: 'h:flat+hold' },
  facts: [['2@4#1', '', '4 × 4 field', 'g'], ['3@lower', 'only lower,', 'not diagonal', 'b'], ['3@up', 'never', 'up or flat', 'r']],
  work: [['7@1#1', 'the 0: path of {g|1}'], ['8@add', 'best lower neighbour, + 1'], ['9@2#2', '2 gets {b|2}', '9@3', ',  6 gets {b|3}', '10@4', ',  9 gets {b|4}'], ['12@4', 'no square beats {g|4}']], answer: ['13@4', '4 squares'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(lie(rect(40, 40), '#a9c766', 0, -.3, 0), lie(soft([[-3.5, -3.5], [0, -3.7], [3.5, -3.5], [3.65, 0], [3.5, 3.5], [0, 3.7], [-3.5, 3.5], [-3.65, 0]], 5), '#7fa84a', 0, -.14, 0, .12));
    const tree = (x, z, q) => { const o = G(up(rect(.16, .5), '#7a4a2a', 0, .2, 0, .08), up(circ(.46, 24, .08), '#3f7f3a', 0, .72, .03, .08), up(circ(.3, 20, .1, 2), '#5a9e48', -.06, .8, .1, .04)).at(x, -.2, z); o.scale.setScalar(q); o.rotation.x = -.7; s.add(o); };
    for (const [x, z, q] of [[-4.4, -3.4, 1.1], [-3.2, -5, 1.3], [-1, -4.8, .9], [1.4, -5.2, 1.2], [3.4, -4.8, 1.4], [4.5, -2.6, 1], [-4.5, .6, .9], [4.5, 1.6, 1.1], [-4.2, 3.9, 1.2], [3.9, 4.6, 1], [-1.8, 5.2, 1], [1.6, 5.6, .9]]) tree(x, z, q);
    const PAL = h => h < 1 ? '#8fd0c0' : mixc(mixc('#bfe39a', '#f6e08c', h / 6), '#e9a86a', (h - 5) / 4);
    const cell = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const h = HT[r][c], H = TOP(h), body = G(); const n = Math.max(1, h); for (let i = 0; i < n; i++) body.add(B(1.38 - (i % 2) * .05, H / n + .002, 1.38 - (i % 2) * .05, i % 2 ? '#b98552' : '#d3a066', 0, H / n * i, 0));
      const mk = col => lie(soft([[-.69, -.69], [0, -.7], [.69, -.69], [.7, 0], [.69, .69], [0, .7], [-.69, .69], [-.7, 0]], 3), col, 0, 0, 0, .06);
      const m = { base: mk(PAL(h)), gold: mk('#ffd02e'), dim: mk(mixc(PAL(h), '#76805e', .55)), blue: mk('#8fd4f5') }; const top = G(...Object.values(m)); const o = G(body, top); o.position.set(VX(c), 0, VZ(r)); s.add(o); cell.push({ r, c, h, H, body, top, m }); }
    const drop = G(up(soft([[0, .34], [.17, .06], [.13, -.12], [0, -.17], [-.13, -.12], [-.17, .06]], 5), '#1e8fd8', 0, 0, 0, .1), up(circ(.045, 10), '#d9f3ff', -.06, 0, .08, .02)); drop.rotation.x = -.8; s.add(drop);
    // ---- when each square gets its path length
    const fill = N(4, () => N(4, () => 1e9)); const put = (r, c, t) => fill[r][c] = t;
    put(3, 3, w(7, '1#1')); put(2, 1, w(8, 'For')); put(2, 2, w(8, 'For', .45)); put(2, 0, w(9, '2#2')); put(1, 0, w(9, '3')); put(0, 0, w(10, '4'));
    const restS = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (fill[r][c] > 1e8) restS.push([r, c]); restS.sort((a, b) => HT[a[0]][a[1]] - HT[b[0]][b[1]]);
    const t11 = w(11, 'Every'), d11 = (s.u[10].e - .1 - t11) / restS.length; restS.forEach(([r, c], i) => put(r, c, t11 + i * d11));
    const P1 = [[0, 0], [1, 0], [2, 0], [2, 1]], P2 = [[3, 0], [2, 0], [2, 1]], P3 = [[1, 0], [2, 0], [2, 1]];
    const tries = [[P1, w(6, 'start'), 1.5], [P2, w(6, 'every#2', -.1), 1.1], [P3, w(6, 'same', -.2), 1.0]];
    const t12 = [w(12, '9'), w(12, '6'), w(12, '2'), w(12, '1')];
    s.T = { fill, tries, t12, restS };
    s.sfx.push(...tries.map(a => ({ n: 'splash', t: a[1], g: .2 })), ...[fill[3][3], fill[2][1], fill[2][0], fill[1][0], fill[0][0]].map(t => ({ n: 'pop', t, g: .4 })), ...restS.map(([r, c]) => ({ n: 'click', t: fill[r][c], g: .3 })), { n: 'wrong', t: w(3, 'up'), g: .25 }, { n: 'splash', t: t12[0], g: .35 }, { n: 'ding', t: t12[3], g: .5 });
    const rest = { at: [0, .35, .15], az: 0, el: 58, fov: 26, h: 17.8 }; orbit(s, keys([0, 2.3, 0], 58, rest, 15.4, 17.4, 4, 6), .05);
    const sg = signboard(s, ' ', 'The longest stream #143', [0, 2.3, 0], 58, 'WorldQuant');
    const come = guest(s, 'h', { x: 380, y: 620, h: 210, early: .08 }); const mp = mop(); s.add(mp);
    return t => { sg(t);
      cell.forEach(q => { const g = eo(cl((t - w(2, 'number', -.5) - (q.r + q.c) * .07) / .6)), k = t < 2.4 ? 1 : lerp(.12, 1, g); q.body.scale.y = k; q.top.position.y = q.H * k + .01; });
      // which squares are bright
      let lit = null; const gold = new Set(), blue = new Set(), key = (r, c) => r * 4 + c;
      const only = (...L) => lit = new Set(L.map(([r, c]) => key(r, c)));
      if (t > w(3, 'Water', -.1) && t < s.u[3].s) { if (t < w(3, 'up', -.3)) only([1, 2], [1, 3]); else if (t < w(3, 'flat', -.5)) only([1, 3], [0, 3]); else only([1, 0], [1, 1]); }
      if (t > s.u[5].s && t < s.u[6].s - .1) { only(...tries.filter(a => t >= a[1] - .1).flatMap(a => a[0])); if (t < tries[0][1]) lit = null; }
      if (t > w(7, "0's", -.2) && t < s.u[7].s) { only([3, 3]); gold.add(key(3, 3)); }
      if (t > w(8, 'For') && t < s.u[8].s) { only([2, 1], [2, 2], [3, 3]); if (t > w(8, 'lower', -.1) && t < w(8, 'Take', -.1)) only([3, 1], [2, 1]); }
      if (t > s.u[8].s && t < s.u[9].s) { if (t < w(9, 'This#2', -.1) && t < w(9, '6', -.3)) { only([2, 0], [2, 1]); gold.add(key(2, 0)); } else { only([1, 0], [2, 0]); gold.add(key(1, 0)); } }
      if (t > s.u[9].s && t < s.u[10].s) { only([0, 0], [1, 0]); gold.add(key(0, 0)); }
      if (t > s.u[10].s && t < s.u[11].s) { s.T.restS.forEach(([r, c]) => { if (t >= fill[r][c] && t < fill[r][c] + d11) gold.add(key(r, c)); }); }
      if (t > w(12, '4', -.15) && t < t12[0] - .1) [[0, 0], [0, 3], [1, 2]].forEach(([r, c]) => gold.add(key(r, c)));
      if (t >= t12[0] - .1 && t < s.gst) { only(...P1); P1.forEach(([r, c], i) => { if (t >= t12[i] - .05) blue.add(key(r, c)); }); }
      cell.forEach(q => { const k = key(q.r, q.c), c = blue.has(k) ? 'blue' : gold.has(k) ? 'gold' : lit && !lit.has(k) ? 'dim' : 'base'; for (const n in q.m) q.m[n].visible = n === c; });
      // the drop of water
      let path = null, f = 0;
      if (t > w(3, 'run', -.1) && t < w(3, 'up', -.3)) { path = [[1, 2], [1, 3]]; f = cl((t - w(3, 'run')) / .9); }
      if (t > s.u[5].s && t < s.u[6].s - .1) tries.forEach(([p, a, d]) => { if (t >= a) { path = p; f = cl((t - a) / d); } });
      if (t >= t12[0] && t < s.gst) { path = P1; let v = 0; for (let i = 1; i < 4; i++) v = Math.max(v, i - 1 + eio(cl((t - t12[i] + .3) / .3))); f = v / 3; }
      drop.visible = !!path; if (path) { const v = f * (path.length - 1), i = Math.min(path.length - 2, Math.floor(v)), e = v - i, a = path[i], b = path[i + 1]; const x = lerp(VX(a[1]), VX(b[1]), e), z = lerp(VZ(a[0]), VZ(b[0]), e), y = lerp(TOP(HT[a[0]][a[1]]), TOP(HT[b[0]][b[1]]), eio(e)) + .3 + sin(PI * e) * .3; drop.position.set(x - .5, y, z - .22); }
      const k = come(t); mp.visible = k > 0; if (k > 0) place(s, t, mp, { x: 660, y: 640 + (1 - cl(k)) * 760, h: 250, unit: 1.4, up: .4, near: .53, roll: .12 * sin(t * 3) * mouth(s, 'h', t) - .18 }); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return;
    const fade = (a, d = .3) => cl((t - a) / d), mid = (r, c, dx = 0, dz = 0) => P([VX(c) + dx, TOP(HT[r][c]) + .08, VZ(r) + dz]);
    // heights in the middle of each square
    const t2 = (s.wt(2, 'number') + -.3);
    if (t > t2) for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { if (t >= s.gst && r >= 2 && c <= 2) continue; k.tag(String(HT[r][c]), mid(r, c, 0, .08), 'w', { z: 62, plain: true, k: fade(t2 + (r + c) * .07) }); }
    // path lengths on a red dot in the far right corner
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (t > T.fill[r][c] && !(t >= s.gst && r >= 2 && c <= 2)) { const v = mid(r, c, .45, -.43); k.disc(String(LEN[r][c]), v[0], v[1], 30, 'r', { k: fade(T.fill[r][c], .25), tc: '#ffffff' }); }
    const arrow = (a, b, col, at, c0 = .3, c1 = .68) => { if (t < at) return; const p = mid(...a), q = mid(...b); k.arrow(lerp(p[0], q[0], c0), lerp(p[1], q[1], c0), lerp(p[0], q[0], c1), lerp(p[1], q[1], c1), col, 16, { k: fade(at), h: 36 }); };
    const between = (a, b) => { const p = mid(...a), q = mid(...b); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
    if (t > s.wt(2, 'high') - .1 && t < s.u[2].s) k.tag('number = height', [540, 330], 'g', { z: 46, k: fade(s.wt(2, 'high') - .1) });
    // lower: yes. up: no. flat: no
    if (t > s.u[2].s && t < s.u[3].s) { const u = (s.wt(3, 'up') + -.3), f = (s.wt(3, 'flat') + -.5);
      if (t < u) { arrow([1, 2], [1, 3], 'b', (s.wt(3, 'run') + -.1)); if (t > s.wt(3, 'lower') - .1) { const v = between([1, 2], [1, 3]); k.tick(v[0], v[1] - 60, 26, 'n', fade(s.wt(3, 'lower') - .1)); } }
      else if (t < f) { arrow([1, 3], [0, 3], 'r', u); const v = between([1, 3], [0, 3]); if (t > s.wt(3, 'up') - .05) { k.cross(v[0] - 62, v[1], 26, 'r', fade(s.wt(3, 'up') - .05)); k.tag('uphill', [v[0] - 180, v[1]], 'r', { z: 44 }); } }
      else { arrow([1, 0], [1, 1], 'r', f); const v = between([1, 0], [1, 1]); if (t > s.wt(3, 'flat') - .05) { k.cross(v[0], v[1] - 66, 26, 'r', fade(s.wt(3, 'flat') - .05)); k.tag('flat', [v[0], v[1] - 124], 'r', { z: 44 }); } } }
    // every way down from every square repeats the same bit
    if (t > s.u[5].s && t < s.u[6].s - .1) { T.tries.forEach(([p, a, d], n) => { if (t < a) return; p.slice(1).forEach((q, i) => arrow(p[i], q, i === p.length - 2 ? 'r' : 'b', a + i * d / (p.length - 1))); });
      const n = T.tries.filter(([, a, d]) => t >= a + d * .8).length; if (n) k.tag(n === 1 ? '2 → 1: done once' : `2 → 1: done ${n} times`, [540, 330], n > 1 ? 'r' : 'w', { z: 46 }); }
    if (t > s.wt(7, "can't") - .1 && t < s.u[7].s) k.tag('lowest: stuck here', [540, 330], 'g', { z: 46, k: fade(s.wt(7, "can't") - .1) });
    if (t > s.u[7].s && t < s.u[8].s) { if (t > s.wt(8, 'lower') - .1) { if (t < s.wt(8, 'Take') - .1) arrow([3, 1], [2, 1], 'b', s.wt(8, 'lower') - .1); k.tag('look at lower neighbours', [540, 330], 'b', { z: 46, k: fade(s.wt(8, 'lower') - .1) }); } }
    if (t > s.u[8].s && t < s.u[9].s) { if (t < (s.wt(9, '6') + -.3)) arrow([2, 0], [2, 1], 'b', (s.wt(9, 'run') + -.1)); else arrow([1, 0], [2, 0], 'b', (s.wt(9, 'runs') + -.1)); }
    if (t > s.u[9].s && t < s.u[10].s) arrow([0, 0], [1, 0], 'b', (s.wt(10, 'runs') + -.1));
    if (t > s.u[10].s && t < s.u[11].s) { const n = 6 + T.restS.filter(([r, c]) => t >= T.fill[r][c]).length; k.tag(`${n} of 16 done, once each`, [540, 330], 'g', { z: 46 }); }
    if (t >= T.t12[0] - .1 && t < s.gst) { const P1 = T.tries[0][0]; P1.slice(1).forEach((q, i) => arrow(P1[i], q, 'b', T.t12[i + 1] - .25)); const n = T.t12.filter(a => t >= a - .05).length; if (n) k.tag(['9', '9 → 6', '9 → 6 → 2', '9 → 6 → 2 → 1'][n - 1], [540, 330], 'b', { z: 50 }); }
  },
});

// ------------------------------------------------------------------ 252 · the tallest arch. Arch i (1..10) is at x = AX(i), h metres tall
const AX = i => (i - 5.5) * .76, GY = -1.55, AT = h => GY + .36 + .8 * h;
const lorry = () => G(up(rect(1.7, 1.2), '#f4efe2', -.3, .9, 0, .2), up(rect(1.7, .16), COR, -.3, .5, .12, .04), up(soft([[.62, .3], [.62, 1.2], [1.02, 1.2], [1.3, .74], [1.3, .3]], 2), '#2f7d8a', 0, 0, .02, .22), up([[.72, .78], [.72, 1.08], [.98, 1.08], [1.14, .78]], '#cfeaf8', 0, 0, .15, .02), up(rect(2.5, .12), '#3a2216', .07, .28, .05, .16),
  ...[-.85, -.38, 1.0].map(x => G(up(circ(.24, 20), '#2a2126', 0, 0, 0, .14), up(circ(.09, 12), '#c9c4b8', 0, 0, .1, .02)).at(x, .2, .14)));
F.QQ252 = lesson({
  skin, n: 14, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.93, .72, .72], [.98, .88, .72], { key: [1.14, 1.06, 1.02] }), post: paper, music: 'lofi*.6', cy: [860, 940, 655], y0: 992, rowZ: 46, rowH: 60,
  cast: { t: ['s4 h:crop/black t:tee/orange l:navy f:brown nomark hat:cap/red beard:black', 0, 0, 0, { to: 'cam', arm: 'shrug' }] }, acts: { 13: 't:worry+shrug' },
  facts: [['2@10', '', '10 arches', 'b'], ['2@1', 'next door:', '1 m apart at most', 'r'], ['3@0', 'arch 1:', '0 m', 'g']],
  work: [['6@0', 'go up: 0 1 2 3', '6@3#3', ' 3', '6@4', ' 4'], ['8@2', 'back from 7: arch 6 is {r|2}'], ['10@2', 'on: 2', '10@3', ' 3', '10@4', ' {g|4}']], answer: ['12@4', '4 metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(up(rect(30, 40), '#f7d4c4', 0, 0, -3, .05), up(circ(.55), '#ffe39a!', -2.6, 4.6, -2.8, .03));
    const ridge = (y, a, p, c, z) => s.add(up([[-9, -14], ...N(37, i => [-9 + i * .5, y + a * sin(i * .5 + p) + a * .4 * sin(i * 1.3 + p)]), [9, -14]], c, 0, 0, z, .06));
    ridge(.5, .5, 1, '#c79ab0', -2.4); ridge(-.4, .35, 3, '#9aa878', -2);
    s.add(up(rect(20, 14), '#5f8a3c', 0, GY - 7, -.3, .2), up(rect(20, .14), '#86b254', 0, GY - .06, -.1, .3), up(soft([[-9, -3.9], [-3, -3.5], [2, -4.1], [9, -3.7], [9, -4.9], [2, -5.3], [-3, -4.7], [-9, -5.1]], 6), '#3fa0d8', 0, 0, -.1, .05));
    for (let i = 0; i < 12; i++) { const x = -5 + i * .92 + (i % 3) * .1, y = GY - 1.9 - (i % 4) * .9; s.add(G(up(rect(.1, .4), '#6b4226', 0, .2, 0, .06), up([[-.3, .3], [.3, .3], [0, 1.0]], i % 2 ? '#3f7a3a' : '#55923f', 0, 0, .04, .06)).at(x, y, .02)); }
    const arch = N(10, j => { const i = j + 1; const mk = (body, hole, deck) => { const b = up([[-.35, 0], [.35, 0], [.35, 1], [-.35, 1]], body, 0, 0, 0, .3), h = up([[-.2, 0], [.2, 0], [.2, .55], [.17, .68], [.1, .78], [0, .82], [-.1, .78], [-.17, .68], [-.2, .55]], hole, 0, 0, .17, .02), d = up(rect(.75, .15), deck, 0, 0, .04, .42); const o = G(b, h, d); o.position.set(AX(i), GY, .02); s.add(o); return { o, b, h, d }; };
      return { pale: mk('#e6c3ae', '#c9a28e', '#d3b09c'), solid: mk('#cf6a45', '#8a3c2a', '#f0d9a8'), gold: mk('#ffbf2e', '#c4801a', '#fff0b8') }; });
    // ---- height of each arch against time: [time, height, seconds]
    const up2 = w(2, 'different', -.2), bad = w(2, 'most', -.3), fix = s.u[1].e + .1;
    const H = N(10, () => [[0, 1]]);
    H[3].push([up2, 2], [bad, 3], [fix, 1]);
    H[0].push([w(3, 'ground', -.2), 0, .5]);
    H[1].push([w(6, '1#2', -.15), 1]); H[2].push([w(6, '2', -.15), 2]); H[3].push([w(6, '3#1', -.15), 3]); H[4].push([w(6, '3#3', -.15), 3]); H[5].push([w(6, '4', -.15), 4]);
    H[6].push([w(7, '7', -.1), 4], [w(7, 'crashing'), 1, .3]); H[5].push([w(8, '2', -.15), 2]); H[4].push([w(8, '3', -.15), 3]);
    H[7].push([w(10, '2', -.15), 2]); H[8].push([w(10, '3', -.15), 3]); H[9].push([w(10, '4', -.15), 4]);
    // when each arch's height is settled (drawn solid, with its number)
    const known = [w(3, '0'), w(6, '1#2'), w(6, '2'), w(6, '3#1'), w(6, '3#3'), w(6, '4'), w(7, '7'), w(10, '2'), w(10, '3'), w(10, '4')].map(v => v - .1);
    const LIM = [[2, 1, w(3, '2', -.1), w(3, '1#1', -.1)], [5, 3, w(3, '5', -.1), w(3, '3', -.1)], [7, 1, w(3, '7', -.1), w(3, '1#2', -.1)]];
    const hgt = (j, t) => along(H[j], t);
    s.T = { hgt, known, LIM, up2, bad, fix };
    s.sfx.push(...known.map(t => ({ n: 'pop', t, g: .3 })), ...LIM.map(a => ({ n: 'click', t: a[2], g: .4 })), { n: 'wrong', t: bad + .2, g: .3 }, { n: 'thud', t: w(7, 'crashing') + .2, g: .6 }, { n: 'wrong', t: w(7, 'drop'), g: .3 }, { n: 'ding', t: known[9] + .2, g: .5 }, { n: 'horn', t: s.u[12].s - .2, g: .35 });
    const rest = { at: [0, .15, 0], az: 0, el: 1, fov: 34, h: 16 }; orbit(s, keys([0, 1.2, 0], 1, rest, 15.4, 16.2, 4, 6), .05);
    const sg = signboard(s, 'STANDARD CHARTERED', 'The tallest arch #252', [0, 1.2, 0], 1);
    const come = guest(s, 't', { x: 290, y: 640, h: 210, early: .08 }); const lr = lorry(); s.add(lr);
    return t => { sg(t);
      arch.forEach((a, j) => { const h = hgt(j, t), top = AT(h) - GY, grow = t < 2.4 ? 1 : cl((t - w(2, '10', -.6) - j * .08) / .35);
        const which = j === 9 && t > w(12, '4', -.1) ? 'gold' : t >= known[j] || (j === 0 && t >= w(3, 'first')) ? 'solid' : 'pale';
        for (const n in a) { const q = a[n]; q.o.visible = n === which; q.o.scale.y = 1; q.b.scale.y = Math.max(.05, (top - .15) * grow); q.h.scale.y = Math.max(.05, (top - .15) * grow * .9); q.d.position.y = (top - .15) * grow + .075; } });
      const k = come(t); lr.visible = k > 0; if (k > 0) place(s, t, lr, { x: 730 + (1 - cl(k)) * 700, y: 690, h: 300, unit: 1.6, up: .7, near: .54 }); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return;
    const fade = (a, d = .3) => cl((t - a) / d), pt = (i, y, dx = 0) => P([AX(i) + dx, y, .3]), top = i => AT(T.hgt(i - 1, t));
    // which arch is which
    if (t > s.wt(2, '10') - .1) for (let i = 1; i <= 10; i++) k.tag(String(i), pt(i, GY - .38), 's', { z: 40, k: fade(s.wt(2, '10') - .1 + i * .05) });
    // limits: a red dashed lid over the arch, and the words under its number
    T.LIM.forEach(([i, m, a, b]) => { if (t < a) return; k.line([AX(i) - .4, AT(m), .35], [AX(i) + .4, AT(m), .35], 'r', 14, { k: fade(b), dash: [20, 12] }); k.tag(t < b ? '?' : `max ${m}`, pt(i, GY - .92), 'r', { z: i === 7 && t > s.u[8].s && t < s.u[9].s ? 58 : 42, k: fade(a) }); });
    // heights
    for (let i = 1; i <= 10; i++) if (t >= T.known[i - 1] && !(t >= s.gst)) k.tag(String(Math.round(T.hgt(i - 1, t))), pt(i, top(i) + .34), i === 10 && t > s.wt(12, '4') - .1 ? 'n' : 'w', { z: 58, k: fade(T.known[i - 1]) });
    const at = (x, y) => P([x, y, .3]);
    // next door can only differ by 1
    if (t > T.up2 && t < T.fix) { const good = t < T.bad + .15; const v = at((AX(3) + AX(4)) / 2, AT(good ? 2 : 3) + .75); k.tag(good ? '1 m apart' : '2 m apart', [v[0], v[1]], good ? 'n' : 'r', { z: 48 }); if (good) k.tick(v[0] + 150, v[1], 24, 'n', fade(T.up2 + .2)); else k.cross(v[0] + 150, v[1], 24, 'r', fade(T.bad + .3)); }
    // left to right
    if (t > s.wt(6, 'left') - .1 && t < s.u[6].s) { const v = at(AX(1), 2.3), q = at(AX(4), 2.3); k.arrow(v[0], v[1], q[0], q[1], 'b', 18, { k: fade(s.wt(6, 'left') - .1, .6), h: 44 }); }
    if (t > s.wt(6, '5') - .1 && t < s.wt(6, '3#3') + .5) { const v = pt(5, AT(3) + .95); k.arrow(v[0], v[1] - 70, v[0], v[1] + 12, 'r', 16, { k: fade(s.wt(6, '5') - .1), h: 38 }); }
    // too big a drop
    const drop = (s.wt(7, 'drop') + -.4);
    if (t > drop && t < s.u[7].s + .3) { const x = (AX(6) + AX(7)) / 2; k.dim([x, AT(4), .4], [x, AT(1), .4], '', 'r', { k: fade(drop), w: 11 }); k.tag('drop of 3', at(AX(8) + .35, AT(2.7)), 'r', { z: 50, k: fade(drop + .1) }); k.cross(at(AX(8) + .35, 0)[0], at(0, AT(3.6))[1], 32, 'r', fade(s.wt(7, 'drop'))); }
    // right to left from 7
    if (t > s.wt(8, 'back') - .1 && t < s.u[8].s) { const v = at(AX(7), 3.05), q = at(AX(4), 3.05); k.arrow(v[0], v[1], q[0], q[1], 'b', 18, { k: fade(s.wt(8, 'back') - .1, .6), h: 44 }); }
    if (t > s.wt(8, 'fits') - .1 && t < s.u[8].s) [4.5, 5.5, 6.5].forEach((i, n) => { const v = at(AX(i), AT([3, 3, 2][n]) + .85); k.tick(v[0], v[1], 22, 'n', fade(s.wt(8, 'fits') - .1 + n * .1)); });
    if (t > s.u[8].s && t < s.u[9].s) { const a = (s.wt(9, 'pulls') + -.1), b = (s.wt(9, 'both') + -.1); [[6, a], [5, a + .2], [8, b], [9, b + .2]].forEach(([i, u]) => { if (t < u) return; const v = pt(i, AT(T.hgt(i - 1, t)) + 1.5); k.arrow(v[0], v[1] - 60, v[0], v[1] + 30, 'r', 16, { k: fade(u), h: 38 }); }); }
    if (t > s.wt(11, 'limit') - .1 && t < s.u[11].s) { if (t < (s.wt(11, 'climbing') + -.2)) k.tag('no limits here', at(AX(6.3), 2.8), 'g', { z: 46, k: fade(s.wt(11, 'limit') - .1) }); const a = at(AX(7), AT(1) + 1.2), b = at(AX(9.3), AT(3.7) + 1.1); k.arrow(a[0], a[1], b[0], b[1], 'n', 18, { k: fade((s.wt(11, 'climbing') + -.2), .7), h: 44 });
      if (t > s.wt(11, 'run') - .1) { const x = AX(10) + .46; k.line([x, GY, .3], [x, GY + 4.2, .3], 'r', 12, { k: fade(s.wt(11, 'run') - .1) }); k.tag('end', at(AX(9.7), 2.95), 'r', { z: 46 }); } }
    if (t > s.wt(12, '4') - .1 && t < s.gst) k.tag('tallest', at(AX(9.4), AT(4) + .95), 'n', { z: 52, k: fade(s.wt(12, '4') - .1) });
  },
  // the height painted on the lorry
  over(k) { const { t, s } = k; if (t >= s.gst + .5) k.tag('4½ m', [690, 572], 'r', { z: 58, plain: true }); },
});

// ------------------------------------------------------------------ 498 · cutting up the tree. Pieces 0..4 weigh 6 2 2 2 6; joins 0-1, 1-2, 1-3, 3-4
const WT = [6, 2, 2, 2, 6];
F.QQ498 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.56, .68, .8], [.82, .84, .84], { key: [1.14, 1.08, .98] }), post: paper, music: 'quirky*.5', cy: [870, 950, 668], y0: 992, rowZ: 46, rowH: 60,
  cast: { s: ['s2 h:side/blond t:hoodie/green l:brown f:brown nomark hat:beanie/red', 0, 0, 0, { to: 'cam', arm: 'wave' }] }, acts: { 14: 's:worry+wave' },
  facts: [['2@5', '', '5 pieces', 'b'], ['3@joins', 'cut', 'at the joins', 'r'], ['3@same', 'every bit', 'weighs the same', 'g']],
  work: [['6@18', '6 + 2 + 2 + 2 + 6 = {r|18}'], ['8@less', 'no bit can be under {r|6}'], ['9@3', '18 ÷ 6 = {g|3} bits'], ['12@2', '3 bits take {g|2} cuts']], answer: ['13@2', '2 cuts'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(up(rect(30, 44), '#b9cbe0', 0, 0, -3, .05));
    const ridge = (y, a, p, c, z) => s.add(up([[-9, -14], ...N(37, i => [-9 + i * .5, y + a * sin(i * .55 + p) + a * .4 * sin(i * 1.3 + p)]), [9, -14]], c, 0, 0, z, .06));
    ridge(-.5, .25, 2, '#e6cba6', -2.4); ridge(-1.35, .18, 4, '#d9b27c', -2);
    for (const [x, c] of [[-4.3, '#c8602c'], [-3.6, '#e0952c'], [3.7, '#e0952c'], [4.4, '#c8602c']]) s.add(G(up(rect(.14, .8), '#6b4226', 0, .4, 0, .06), up(circ(.55, 24, .09), c, 0, 1.1, .04, .06)).at(x, -1.9, -1.4));
    s.add(up(rect(20, 12), '#8a7a34', 0, -8.02, -.4, .2), up(rect(20, .14), '#b3a044', 0, -2.04, -.1, .4));
    const lr = rng('s498'); for (let i = 0; i < 46; i++) { const x = (lr() - .5) * 9, y = -3.3 - lr() * 4; s.add(up(soft([[-.14, 0], [0, .08], [.14, 0], [0, -.07]], 3), ['#e0952c', '#c8602c', '#d9b03a'][i % 3], x, y, -.1, .04).rz(lr() * 3)); }
    const WOOD = ['#8a5a32', '#a36d3c'], GOLD = ['#e8a01e', '#ffc63a'];
    const limb = (ax, ay, bx, by, wa, wb, cs, z) => { const d = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / d, ny = (bx - ax) / d; return G(up([[ax + nx * wa, ay + ny * wa], [ax - nx * wa, ay - ny * wa], [bx - nx * wb, by - ny * wb], [bx + nx * wb, by + ny * wb]], cs[0], 0, 0, z, .2), up([[ax + nx * wa * .2, ay + ny * wa * .2], [ax - nx * wa * .15, ay - ny * wa * .15], [bx - nx * wb * .15, by - ny * wb * .15], [bx + nx * wb * .2, by + ny * wb * .2]], cs[1], 0, 0, z + .12, .02)); };
    const clump = (x, y, r, cs, z) => G(up(circ(r, 34, .09), cs[0], x, y, z, .08), up(circ(r * .66, 28, .1, 2), cs[1], x - r * .12, y + r * .1, z + .07, .03));
    const shapes = [
      c => G(limb(-.2, .98, -2.05, 1.9, .27, .17, c ? GOLD : WOOD, .06), clump(-2.3, 2.15, .92, c ? ['#f0b428', '#ffd45c'] : ['#c8602c', '#e07c34'], -.06)),
      c => G(up([[-.36, .22], [.36, .22], [.52, .98], [.2, 1.16], [0, .94], [-.2, 1.16], [-.52, .98]], (c ? GOLD : WOOD)[0], 0, 0, .1, .2), up(rect(.2, .62), (c ? GOLD : WOOD)[1], 0, .56, .22, .02)),
      c => G(limb(.3, 1.02, 1.6, 1.95, .2, .12, c ? GOLD : WOOD, .02), clump(1.85, 2.15, .6, c ? ['#f0b428', '#ffd45c'] : ['#e0952c', '#f0ae3c'], -.1)),
      c => limb(0, -.78, 0, .18, .38, .34, c ? GOLD : WOOD, .06),
      c => G(limb(0, -2.0, 0, -.84, .55, .42, c ? GOLD : WOOD, .06))];
    const piece = shapes.map(f => { const lit = f(false), gold = f(true), o = G(lit, gold); s.add(o); return { o, lit, gold }; });
    // the nest, in the big branch, with a bird in it
    const nest = G(up(soft([[-.36, .1], [-.24, -.14], [.24, -.14], [.36, .1]], 4), '#6b4a26', 0, 0, 0, .1), ...[-.02, -.08].map((y, i) => up(rect(.62 - i * .12, .03), '#c9a05a', 0, y, .07, .02)), up(circ(.14, 18), '#2f7fb8', .02, .2, -.02, .06), up(circ(.035, 8), '#ffffff', .07, .24, .04, .02), up(circ(.018, 8), '#1b1626', .075, .24, .06, .02), up([[.14, .22], [.27, .18], [.14, .15]], '#f2b02c', 0, 0, .03, .04)); s.add(nest);
    // the four joins
    const J = [[-.34, 1.07, -1.1], [.34, 1.07, 1.0], [0, .2, 0], [0, -.81, 0]];
    const dash = J.map(([x, y, r]) => { const o = G(...[-.3, -.1, .1, .3].map(q => up(rect(.13, .08), '#ffffff', q, 0, 0, .03))); o.position.set(x, y, .34); o.rotation.z = r; s.add(o); return o; });
    const saw = G(up([[-.5, -.02], [.45, .02], [.45, .26], [-.5, .16]], '#c9ced6', 0, 0, 0, .06), ...N(9, i => up([[-.05, 0], [.05, 0], [0, -.09]], '#8f96a0', -.44 + i * .105, -.01, .02, .04)), up(soft([[.4, -.08], [.78, -.02], [.74, .34], [.42, .3]], 4), '#b9502c', 0, 0, .03, .12)); s.add(saw);
    const c1 = w(10, 'cut#1', -.1), c2 = w(10, 'cut#2', -.1);
    const sawAt = [[w(8, "can't", -.3), w(8, "can't", .9), -1.25, 1.6, -1.1], [c1, c1 + .8, J[0][0], J[0][1], J[0][2]], [c2, c2 + .8, J[3][0], J[3][1], J[3][2]]];
    s.T = { J, c1, c2 };
    s.sfx.push({ n: 'wrong', t: w(8, 'split', .1), g: .35 }, { n: 'whoosh', t: c1 + .2, g: .4 }, { n: 'whoosh', t: c2 + .2, g: .4 }, { n: 'thud', t: c1 + .7, g: .4 }, { n: 'thud', t: c2 + .7, g: .4 }, { n: 'ding', t: w(11, '6'), g: .5 }, { n: 'ding', t: w(6, '18'), g: .3 });
    const rest = { at: [0, .12, 0], az: 0, el: 1, fov: 34, h: 17.4 }; orbit(s, keys([0, 1.2, 0], 1, rest, 15.4, 17.2, 4, 6), .05);
    const sg = signboard(s, 'WINTON', 'Cutting up the tree #498', [0, 1.2, 0], 1);
    const come = guest(s, 's', { x: 300, y: 690, h: 215, early: .08 });
    return t => { sg(t);
      // the two cuts: the big branch moves off to the left, and everything above the bottom log lifts
      const a = eio((t - c1 - .55) / .5), b = eio((t - c2 - .55) / .5), lift = .3 * b; s.T.a = a; s.T.b = b;
      const off = [[-.4 * a, .1 * a + lift], [0, lift], [0, lift], [0, lift], [0, 0]]; s.T.off = off;
      piece.forEach((p, i) => p.o.position.set(off[i][0], off[i][1], 0));
      // which pieces are lit
      let lit = [];
      if (t > w(2, '5') && t < w(2, 'numbers')) lit = [Math.floor((t - w(2, '5')) / .22) % 5];
      if (t > s.u[5].s && t < s.u[6].s) { const words = ['6#1', '2#1', '2#2', '2#3', '6#2']; words.forEach((q, i) => { if (t >= w(6, q) - .08 && (i === 4 || t < w(6, words[i + 1]) - .08)) lit = [i]; }); if (t > w(6, '18') - .1) lit = [0, 1, 2, 3, 4]; }
      if (t > w(8, '6#1', -.2) && t < s.u[8].s) lit = [0];
      if (t > w(9, 'ends', -.1) && t < s.u[9].s) lit = [0, 2, 4];
      if (t > s.u[9].s && t < s.u[10].s) lit = t < w(10, 'This#2', -.2) ? [0] : [4];
      if (t > s.u[10].s && t < s.u[11].s) lit = [1, 2, 3].filter((_, i) => t >= w(11, ['2#1', '2#2', '2#3'][i]) - .1);
      piece.forEach((p, i) => { p.gold.visible = lit.includes(i); p.lit.visible = !lit.includes(i); });
      nest.position.set(-2.7 + off[0][0], 2.32 + off[0][1], .3);
      dash.forEach((o, i) => { const gone = (i === 0 && t > c1 + .4) || (i === 3 && t > c2 + .4); o.visible = !gone && t > w(3, 'joins', -.3) && t < s.gst; o.scale.setScalar(t < s.u[3].s && t > w(3, 'joins', -.1) ? 1.2 + .15 * sin(t * 8) : 1); o.position.set(J[i][0] + (i === 0 ? off[0][0] / 2 : 0), J[i][1] + off[i === 3 ? 4 : 1][1], .34); });
      saw.visible = false; sawAt.forEach(([t0, t1, x, y, r], i) => { if (t < t0 || t > t1) return; const f = (t - t0) / (t1 - t0); saw.visible = true; const sw = sin(f * 18) * .22 * (i ? 1 : .4), lf = i === 1 ? 0 : i === 2 ? off[4][1] : 0; saw.position.set(x + cos(r) * sw, y + sin(r) * sw + lf + (i ? 0 : .12), .5); saw.rotation.z = r; });
      come(t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.T; if (t < 2.4) return;
    const fade = (a, d = .3) => cl((t - a) / d), off = T.off || [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]], pt = (x, y, i) => P([x + (i === undefined ? 0 : off[i][0]), y + (i === undefined ? 0 : off[i][1]), .4]);
    // the weights, each beside its piece
    const WP = [[-2.3, .82], [-1.02, .34], [2.15, 1.05], [.92, -.3], [1.08, -1.45]], tw = (s.wt(2, 'numbers') + -.1);
    WP.forEach(([x, y], i) => { if (t > tw) { const v = pt(x, y, i); k.disc(String(WT[i]), v[0], v[1], 42, 'b', { k: fade(tw + i * .12), tc: '#ffffff' }); } });
    if (t > s.wt(3, 'same') - .1 && t < s.u[3].s) k.tag('every bit weighs the same', pt(0, -2.32), 'g', { z: 46, k: fade(s.wt(3, 'same') - .1) });
    // adding them up
    if (t > s.u[5].s && t < s.u[6].s) { const words = ['6#1', '2#1', '2#2', '2#3', '6#2'], n = words.filter(q => t >= s.wt(6, q) - .08).length, sum = WT.slice(0, n).reduce((a, b) => a + b, 0); if (n) k.tag(`total ${sum}`, pt(0, -2.32), t > s.wt(6, '18') - .1 ? 'r' : 'g', { z: 62 }); }
    // the numbers that go into 18
    const D = [['1', '1#2'], ['2', '2'], ['3', '3'], ['6', '6'], ['9', '9'], ['18', '18#2']];
    if (t > s.u[6].s && t < s.u[9].s) { D.forEach(([str, q], i) => { const a = s.wt(7, q) - .08; if (t < a) return; const v = pt(-2.75 + i * 1.1, -2.32), six = str === '6' && t > s.wt(9, '6') - .1; k.disc(str, v[0], v[1] - (six ? 10 : 0), six ? 52 : 40, six ? 'n' : t > s.u[8].s && str !== '6' ? 's' : 'g', { k: fade(a), tc: '#ffffff' });
        if (i < 3 && t > s.wt(8, 'less') - .1) k.cross(v[0], v[1], 36, 'r', fade(s.wt(8, 'less') - .1 + i * .1)); });
      if (t < s.wt(7, '1#2') - .1) k.tag('18 ÷ ? has to work', pt(0, -2.32), 'w', { z: 46 }); }
    if (t > s.wt(8, 'split') - .1 && t < s.u[8].s) { const v = pt(-1.2, 2.3); k.cross(v[0] + 40, v[1] - 10, 36, 'r', fade(s.wt(8, 'split') - .1)); }
    if (t > s.wt(9, '3') - .1 && t < s.u[9].s) k.tag('3 bits of 6', pt(2.45, -.85), 'n', { z: 50, k: fade(s.wt(9, '3') - .1) });
    // still joined: 2 + 2 + 2
    if (t > s.wt(11, '6') - .1 && t < s.u[11].s) k.tag('2 + 2 + 2 = 6', pt(0, -2.32), 'n', { z: 54, k: fade(s.wt(11, '6') - .1) });
    if (t > s.u[11].s && t < s.gst) { const three = (s.wt(12, '3') + -.1), two = (s.wt(12, '2') + -.1);
      [[-2.75, .12, 0], [2.3, .15, 1], [2.3, -1.45, 4]].forEach(([x, y, i], n) => { if (t < three + n * .15) return; k.tag(`bit ${n + 1}: 6`, pt(x, y, i === 1 ? 1 : i), 'n', { z: 44, k: fade(three + n * .15) }); });
      if (t > two) [[T.J[0], -1.05, 1.6], [T.J[3], -1.3, -.55]].forEach(([, x, y], n) => k.tag(`cut ${n + 1}`, pt(x, y + .0, n ? undefined : 1), 'r', { z: 46, k: fade(two + n * .2) })); }
  },
});

export default F;
