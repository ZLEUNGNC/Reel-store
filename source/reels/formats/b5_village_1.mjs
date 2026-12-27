// Model village, fifth batch: huts on snowy hills by moonlight, a triangle of pine forest on a misty morning, a paper map in a flood. Runs on core/lesson.mjs
import { G, B, R, C, S, D, T, poly, rod, setRod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, col, fuse, rr, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich, widthOf, guest } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, V3 = THREE.Vector3, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov });
// the village skin with another colour at the bottom of the screen. dark = white captions
const skin = (rgb, dark) => ({ ...SK.village, scrim: g => { const q = g.createLinearGradient(0, 1390, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.34, `rgba(${rgb},.94)`); q.addColorStop(1, `rgba(${rgb},.94)`); g.fillStyle = q; g.fillRect(0, 1390, 1080, 530); }, ...(dark ? { capt: { ...SK.village.capt, c: '#ffffff', c2: '#ffcf5e', sc: `rgba(${rgb},.96)` }, capt2: { c: '#13315c', link: '#1547e0' } } : {}) });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); };
// a white card with one or more lines on it. rows: [text, size, colour]
const card = (k, p, rows, c, { k: q = 1, a = 1, dy = 0, dx = 0 } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, f = K.num, H = rows.map(r => r[1] * 1.13), w = Math.max(...rows.map(r => widthOf(g, K, r[0], r[1], f))) + 34, h = H.reduce((x, y) => x + y, 0) + 16, e = Math.max(.01, q >= 1 ? 1 : back(q)); g.save(); g.globalAlpha *= a * cl(q * 2); g.translate(v[0] + dx, v[1] + dy); g.scale(e, e); rr(g, -w / 2, -h / 2 + 6, w, h, 24); g.fillStyle = 'rgba(19,49,92,.26)'; g.fill(); rr(g, -w / 2, -h / 2, w, h, 24); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); let y = -h / 2 + 8; rows.forEach((r, i) => { rich(g, K, r[0], 0, y + H[i] / 2 + r[1] * .02, r[1], { al: 'center', font: f, c: k.C(r[2] || c) }); y += H[i]; }); g.restore(); };
const sink = (bd, t, y, d) => { const k = ei((t - 1.45) / .9); bd.position.y = y - d * k; bd.visible = k < 1; };
const posts = (w, h) => [-1, 1].map(q => C(.09, .09, h, '#8a5f3c', q * w, -h - .8, -.05, 8));
const fir = (x, z, k, c = '#2f7560', cap) => G(C(.05, .07, .18, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .36 - i * .08, .38, c, 0, .13 + i * .22, 0, 8)), cap && C(0, .15, .18, cap, 0, .76, 0, 8)).at(x, 0, z).sc(k);
// ------------------------------------------------------------------ 313 · radio mast. Huts 1..8, trails as in the check file. Hut 3 sits in the middle of the picture, and it's the wrong one
const HP = [[-3.35, 1.45], [-1.75, -.25], [.15, .45], [1.3, 2.05], [3.3, 1.0], [-2.0, -2.2], [.5, -2.55], [3.0, -1.6]];
const TR = [[1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7], [7, 8]], PEEL = [[1, 5, 8], [4, 7], [3, 6]], DIST = [1, 0, 1, 2, 3, 1, 2, 3];
F.QQ313 = lesson({
  skin: skin('22,30,68', 1), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'dusk', look: { sun: [-.5, .62, .6], key: [.82, .94, 1.3], sky: [.36, .44, .74], ground: [.3, .3, .5], bgt: [.07, .1, .28], bgb: [.32, .4, .7], bloom: .16, vig: .12, sat: 1.12, ao: .85, blur: 0 }, music: 'quirky*.45', cy: [800, 990, 650], y0: 992,
  facts: [['2@8', 'huts', '8', 'b'], ['2@7', 'trails', '7', 'n'], ['3@mast', 'masts', '1', 'r']],
  cast: { m: ['s3 h:side/brown beard:brown t:puffer/#e0662a l:navy f:black hat:beanie/#2f9b6a nomark', -30, 0, 0, { to: 'cam', arm: 'pointup' }] }, acts: { 12: 'm:sad+pointup', 13: 'm:flat+pointup' },
  work: [['7@away', 'end huts go: ', '7@end', '{r|1, 5, 8}'], ['8@away', 'then: {r|4, 7}'], ['9@more', 'then: {r|3, 6}'], ['10@3', 'from hut 2: {n|3 trails at most}']], answer: ['11@2', 'Hut 2'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('snowhuts'), qp = s.u[11].s;
    add(B(110, .5, 110, '#7f93cc', 0, -.52, 0)); const deco = G();
    for (let i = 0; i < 9; i++) { const x = -20 + i * 5 + r() * 2, h = 4 + r() * 3, z = -13 - (i % 3) * 3; deco.add(C(0, h * .72, h, '#5a6ca8', x, -.3, z, 7), C(0, h * .27, h * .38, '#e4ecff', x, h * .62 - .29, z, 7)); }
    for (let i = 0, n = 0; i < 1500 && n < 90; i++) { const x = (r() - .5) * 24, z = (r() - .5) * 24 - 1; if (abs(x) < 4.6 && z > -4 && z < 7.6) continue; if (abs(x) < 3 && z > 6) continue; deco.add(fir(x, z, .9 + r() * .9, '#2c5670', '#eef3ff')); n++; }
    for (let i = 0; i < 46; i++) deco.add(S(.2 + r() * .5, '#93a6da', (r() - .5) * 11, -.09, (r() - .5) * 9, 1).sc(1.4, .28, 1));
    for (const [x, z] of [[-.9, 1.9], [-.55, 2.2], [1.75, .05], [-3.6, -1.1], [-3.9, -.6], [1.7, -.7], [-1.2, 3.4], [3.6, -.3]]) deco.add(fir(x, z, .62, '#2c5670', '#eef3ff'));
    add(fuse(deco));
    // ---- trails: a dark walked path, and a glowing one that switches on
    const at3 = (i, y = .03) => [HP[i][0], y, HP[i][1]];
    const trails = TR.map(([a, b]) => { const A = at3(a - 1), Bb = at3(b - 1), dx = Bb[0] - A[0], dz = Bb[2] - A[2], L = Math.hypot(dx, dz), ry = Math.atan2(dx, dz), mid = [(A[0] + Bb[0]) / 2, (A[2] + Bb[2]) / 2]; const mk = (c, wd, y) => { const m = G(B(wd, .03, L, c, 0, 0, 0)).at(mid[0], y, mid[1]).ry(ry); add(m); return m; }; const dark = mk('#6d5a63', .27, .005), gone = mk('#aab7da', .2, .007), lit = mk('#ffd23f!', .2, .02), red = mk('#ff5140!', .24, .03); return { a, b, A, Bb, dark, gone, lit, red }; });
    // ---- the huts
    const huts = HP.map(([x, z], i) => { const win = c => G(...[-1, 1].map(q => B(.24, .24, .04, c, q * .28, .2, .44))); const lit = win('#ffd46a!'), off = win('#26304f'), halo = D(1.05, '#e8c98a', 0, .012, .15, 28).rx(-PI / 2), h = G(B(1.02, .58, .86, '#a9704a'), ...[.14, .3, .46].map(y => B(1.04, .03, .88, '#8a5638', 0, y, 0)), poly([[-.66, 0], [.66, 0], [0, .48]], 1.02, '#eef3ff', 0, .57, 0), B(.16, .3, .03, '#4a2d1c', 0, 0, .44), B(.14, .4, .14, '#8a4a3a', .28, .78, -.15), lit, off).at(x, 0, z).sc(1.02); halo.position.set(x, .012, z + .15); add(h, halo); return { h, lit, off, halo }; });
    // ---- the mast
    const mast = G(...[-1, 1].flatMap(a => [-1, 1].map(b => rod([a * .34, 0, b * .34], [a * .05, 1.5, b * .05], .06, '#e8362c'))), ...[.35, .75, 1.15].map((y, i) => B(.46 - i * .13, .05, .46 - i * .13, '#ffffff', 0, y, 0)), rod([0, 1.5, 0], [0, 1.95, 0], .055, '#e8ecf8'), S(.18, '#ff3d2e!', 0, 2.0, 0, 1)); mast.scale.setScalar(1.2); add(mast);
    const rings = N(3, () => { const m = T(.5, .035, '#ffe27a!', 0, 0, 0, 32).rx(PI / 2); add(m); return m; });
    // ---- the people who carry the news
    const carriers = N(7, () => { const o = G(C(.1, .15, .3, '#ff8a1f', 0, 0, 0, 10), S(.12, '#f0c9a0', 0, .42, 0, 1), C(.02, .12, .14, '#c8322b', 0, .5, 0, 8), S(.09, '#ffd23f!', .2, .24, 0, 1)); o.scale.setScalar(1.8); add(o); return o; });
    const phone = G(R(.2, .36, .05, '#1c2030', 0, 0, 0, .03), B(.16, .28, .02, '#cfe9ff!', 0, .04, .03)); add(phone);
    const bd = G(plate('STANDARD CHARTERED', 'Radio mast #313', 3.4, 2.1, { bg: '#0b3a5e', c: '#ffffff', c2: '#ffffff', frame: '#8a5f3c', res: 420, d: .1, fz: .068 }), ...posts(1.3, 2), B(3.6, .14, .3, '#ffffff', 0, 1.1, 0)); bd.at(0, 2.3, 7.4); add(bd);
    const gs = guest(s, 'm', { h: 190, y: 590, x: 560 });
    // when each hut goes dark, and when it lights again
    const outT = []; PEEL.forEach((L, k) => L.forEach((h, j) => outT[h - 1] = [w(7, 'away'), w(8, 'away'), w(9, 'more')][k] + j * .12)); outT[1] = 1e9;
    const step = d => w(10, "nobody's") + (d - 1) * ((w(10, 'away') - w(10, "nobody's")) / 3);
    s.K = { qp, outT, step };
    orbit(s, [[{ t: 0 }, O([0, 2.3, 7.4], 6, 4.0, 30), 0], [{ t: 1.0 }, O([0, .35, -.25], 52, 9.0, 16), 1.8], ['4+-.3', O([0, .35, -.25], 54, 9.2, 16), .9], [{ t: qp - .7 }, O([0, .6, -.4], 30, 10.5, 24), .9]], .15);
    s.sfx.push({ n: 'pop', t: w(3, 'mast'), g: .4 }, { n: 'slidedown', t: outT[0], g: .35 }, { n: 'slidedown', t: outT[3], g: .35 }, { n: 'slidedown', t: outT[2], g: .35 }, { n: 'ding', t: w(10, 'left'), g: .4 }, { n: 'thud', t: w(11, 'mast') + .2, g: .5 }, ...[1, 2, 3].map(d => ({ n: 'tick', t: step(d) + .2, g: .35 })));
    return t => {
      lens(s, t); sink(bd, t, 2.3, 4.4); const on = (a, b = 1e9) => t >= a && t < b;
      const relit = i => t >= step(Math.max(1, DIST[i])) + .25 && i !== 1;
      huts.forEach((q, i) => { const dark = t >= outT[i] && !relit(i); q.lit.visible = !dark; q.off.visible = dark; q.halo.visible = !dark; const pop = cl((t - w(2, 'huts') + .5 - i * .1) / .3), bump = 1 + .25 * sin(PI * cl((t - w(2, '8') - i * .07) / .35)) + (i === 1 && t >= w(10, 'left') ? .22 * back(cl((t - w(10, 'left')) / .4)) : 0); q.h.scale.setScalar(1.02 * bump * (pop < 1 ? lerp(.85, 1, pop) : 1)); });
      trails.forEach((q, j) => {
        const gone = t >= Math.min(outT[q.a - 1], outT[q.b - 1]) && t < w(10, "nobody's") - .1; q.gone.visible = gone; q.dark.visible = !gone;
        let lit = on(w(2, '7') + j * .09, w(3) - .1) || on(w(3, 'walk') + .2 + .35 * j % 1, w(4) - .1);
        const far = Math.max(DIST[q.a - 1], DIST[q.b - 1]); lit ||= on(step(far) + .2); q.lit.visible = lit;
        // red: the longest walk from the hut in the middle of the picture
        q.red.visible = [[3, 2], [2, 6], [6, 7], [7, 8]].some(([a, b], n) => (q.a === a && q.b === b || q.a === b && q.b === a) && on(w(6, 'middle') - .1 + n * .2, w(7) - .1));
      });
      // the mast: hops about while we don't know, then goes on hut 2
      let m = null, lift = 0;
      if (on(w(3, 'mast') - .2, w(4) - .1)) { m = 3; lift = 3 * (1 - eo(cl((t - w(3, 'mast') + .2) / .45))); }
      else if (on(w(4) - .1, w(6) - .2)) { const seq = [4, 0, 6, 2, 7, 5, 1, 3], n = Math.floor((t - w(4) + .1) / .55); m = seq[((n % 8) + 8) % 8]; lift = .25 * sin(PI * (((t - w(4) + .1) / .55) % 1)); }
      else if (t >= w(11, 'mast') - .3) { m = 1; lift = 4 * (1 - ei(cl((t - w(11, 'mast') + .3) / .5))); }
      mast.visible = m !== null; if (m !== null) mast.position.set(HP[m][0], .8 + lift, HP[m][1] - .12);
      rings.forEach((o, i) => { const q = (t * .8 + i / 3) % 1; o.visible = t >= w(11, '2') && t < qp - .3; o.position.set(HP[1][0], 2.6, HP[1][1] - .1); o.scale.setScalar(.2 + q * 2.4); });
      // news walks out from the mast
      const t0 = w(3, 'walk') - .15, from = 3, legs = [[[3, 2]], [[3, 4]], [[3, 2], [2, 1]], [[3, 2], [2, 6]], [[3, 2], [2, 6], [6, 7]], [[3, 4], [4, 5]], [[3, 2], [2, 6], [6, 7], [7, 8]]];
      carriers.forEach((o, i) => { const L = legs[i], q = cl((t - t0) / (w(4) - t0 - .3)) * 4, n = Math.min(L.length - 1, Math.floor(q)), f = cl(q - n), a = HP[L[n][0] - 1], b = HP[L[n][1] - 1]; o.visible = t >= t0 && t < w(4) - .1; o.position.set(lerp(a[0], b[0], f), .05 + .08 * abs(sin(t * 9 + i)) * (f < 1 ? 1 : 0), lerp(a[1], b[1], f) + .15); });
      const k = gs(t); phone.visible = k > 0; if (k > 0) { const man = s.P.m; man.root.updateMatrixWorld(true); const g = man.arms[1].grip.getWorldPosition(new V3()), sc = man.root.scale.x; phone.quaternion.copy(man.root.quaternion); phone.scale.setScalar(sc * 1.15); phone.position.copy(g).add(new V3(0, .02 * sc, .08 * sc).applyQuaternion(man.root.quaternion)); }
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o;
    const top = (i, h = 1.25) => P([HP[i][0], h, HP[i][1]]), ring = (i, c, q, a = 1) => { if (q <= 0) return; const R0 = lerp(1.5, .82, eo(q)); k.pts(N(33, j => P([HP[i][0] + cos(j / 32 * TAU) * R0, .12, HP[i][1] + .1 + sin(j / 32 * TAU) * R0])), c, 10, { a }); };
    if (t > 1.9 && past('2@huts+-.5')) HP.forEach((p, i) => { const v = P([p[0], .1, p[1] + .6]), gone = t >= K.outT[i] && t < w(10, "nobody's"); k.disc(String(i + 1), v[0], v[1] + 8, 33, gone ? '#8e99bb' : (i === 1 && past('10@left') ? 'n' : 'b'), { k: cl((t - w(2, 'huts') + .4 - i * .08) / .3), tc: '#ffffff' }); });
    if (past('4@Which+-.2') && t < s.M.s) HP.forEach((p, i) => card(k, top(i, 1.55), [['?', 54]], 'r', { k: on('4@Which', .3) * 1, a: 1 - cl((t - s.M.s + .3) / .3) }));
    if (past('6@longest') && t < w(6, 'middle') - .1) card(k, top(2, 2.3), [['longest walk?', 50]], 'r', { k: on('6@longest', .3) });
    if (past('6@middle+-.1') && t < w(6, 'Peel')) { card(k, top(2, 1.8), [['4 trails', 56]], 'r', { k: on('6@middle+.5', .3) }); const v = top(2, .7); k.cross(v[0], v[1], 55, 'r', on('6@middle+.7', .35), 16); }
    if (past('6@Peel+-.1') && t < w(7, 'away')) [0, 4, 7].forEach(i => ring(i, 'r', on('6@Peel', .5)));
    if (past('7@end+-.1') && t < w(8)) PEEL[0].forEach(h => ring(h - 1, 'r', on('7@end', .35), 1 - cl((t - w(8) + .3) / .3)));
    PEEL.forEach((L, n) => { const q = ['7@away', '8@away', '9@more'][n]; if (t < w(10, "nobody's")) L.forEach((h, j) => { if (t >= K.outT[h - 1]) { const v = top(h - 1, .75); k.cross(v[0], v[1], 30, 'r', cl((t - K.outT[h - 1]) / .3), 11); } }); });
    if (past('8@new+-.1') && t < w(8, 'away')) [3, 6].forEach(i => ring(i, 'r', on('8@new', .35)));
    if (past('9@one+-.1') && t < w(9, 'more')) [2, 5].forEach(i => ring(i, 'r', on('9@one', .35)));
    if (past('10@left+-.1') && t < s.u[11].s - .5) ring(1, 'n', on('10@left', .4));
    if (past('10@left+-.1') && t < w(10, "nobody's")) card(k, top(1, .3), [['1 left', 54]], 'n', { k: on('10@left', .3), dx: -135, dy: -25 });
    for (let i = 0; i < 8; i++) if (i !== 1) { const q = cl((t - K.step(DIST[i]) - .25) / .3); if (q > 0) card(k, top(i, 1.3), [[String(DIST[i]), 52]], DIST[i] === 3 ? 'r' : 'n', { k: q }); }
  },
});
// ------------------------------------------------------------------ 438 · the triangle forest. 6.4 units = 2 km. The three distances stack up into a strip beside the forest
const VA = [-4.05, 2.75], VB = [2.35, 2.75], VC = [-.85, 2.75 - 3.2 * Math.sqrt(3)], EDGES = [[VA, VB], [VB, VC], [VC, VA]], HT = 3.2 * Math.sqrt(3), BARX = 3.5, TC = ['#1767dd', '#e07b00', '#9a3fd0'];
const bary = (a, b, c) => [a * VA[0] + b * VB[0] + c * VC[0], a * VA[1] + b * VB[1] + c * VC[1]];
const foot = (p, [a, b]) => { const dx = b[0] - a[0], dz = b[1] - a[1], u = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz); return [a[0] + u * dx, a[1] + u * dz]; };
F.QQ438 = lesson({
  skin: skin('224,243,232'), n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: { sun: [.6, .7, .38], key: [1.3, 1.12, .82], sky: [.46, .58, .7], ground: [.34, .42, .36], bgt: [.55, .76, .82], bgb: [.9, .96, .84], bloom: .05, vig: .08, sat: 1.14, ao: .85, blur: 0 }, music: 'folk*.4', cy: [790, 1000, 660], y0: 992,
  facts: [['2@triangle', 'forest', 'triangle', 'n'], ['2@2', 'each side', '2 km', 'b'], ['3@add', 'total', 'smallest', 'r']],
  cast: { w: ['s4 h:mop/brown t:puffer/#d0342a l:navy f:brown hat:beanie/#ffd23f nomark', -30, 0, 0, { to: 'cam', arm: 'read' }] }, acts: { 12: 'w:worry+hold', 13: 'w:think+hold' },
  work: [['6@3', '3 triangles = the forest'], ['8@areas', '½ × 2 × ({b|a}+{g|b}+{p|c}) = area'], ['9@always', 'so {b|a}+{g|b}+{p|c} never changes'], ['10@height', '= the height = ', '10@1.73', '{n|1.73 km}']], answer: ['11@matter', 'Anywhere: 1.73 km'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('pines'), qp = s.u[11].s;
    add(B(110, .5, 110, '#a9d378', 0, -.56, 0));
    add(poly([VA, VB, VC], .06, '#4f9a68', 0, -.035, 0).rx(PI / 2));
    const deco = G();
    const inside = (x, z) => EDGES.every(([a, b]) => ((b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0])) / 6.4 < -.42);
    const spots = []; for (let i = 0; i < 2500 && spots.length < 62; i++) { const x = -4 + r() * 6.4, z = VC[1] + r() * HT; if (!inside(x, z) || spots.some(q => Math.hypot(q[0] - x, q[1] - z) < .56)) continue; spots.push([x, z]); deco.add(fir(x, z, .38 + r() * .14, ['#2f7d55', '#3a8a5c', '#27704e'][spots.length % 3])); }
    for (let i = 0, n = 0; i < 1500 && n < 80; i++) { const x = (r() - .5) * 26, z = (r() - .5) * 26 - 1; if (x > -5 && x < 4.6 && z > -3.8 && z < 8.4) continue; deco.add(r() < .5 ? fir(x, z, .9 + r() * .8, '#4a9060') : S(.3 + r() * .3, '#7fba5a', x, .2, z, 1)); n++; }
    for (const [x, z] of [[-3.7, -.6], [-3.9, -1.9], [-2.9, -2.4], [1.9, -.9], [1.5, -2.2], [-3.9, .5]]) deco.add(fir(x, z, .65, '#4a9060'));
    for (let i = 0; i < 60; i++) deco.add(S(.05, i % 3 ? '#ffffff' : '#ffd34d', (r() - .5) * 11, 0, (r() - .5) * 10, 0));
    add(fuse(deco));
    // ---- the roads
    const roads = EDGES.map(([a, b]) => { const dx = b[0] - a[0], dz = b[1] - a[1], ry = Math.atan2(dx, dz), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], o = G(B(.42, .05, 6.82, '#545a66', 0, -.01, 0), ...N(12, i => B(.06, .012, .26, '#fff6d8', 0, .04, -2.9 + i * .527))).at(m[0], .005, m[1]).ry(ry); const lit = B(.5, .03, 6.82, '#ffd23f!', 0, 0, 0); lit.position.set(m[0], .002, m[1]); lit.rotation.y = ry; add(o, lit); return lit; });
    // ---- the walker on the ground
    const man = G(...[-1, 1].map(q => B(.11, .24, .13, '#2b3a63', q * .09, 0, 0)), C(.19, .23, .4, '#d0342a', 0, .22, 0, 12), S(.21, '#e9b98f', 0, .82, 0, 1), S(.2, '#ffd23f', 0, .93, -.02, 1).sc(1, .65, 1), ...[-1, 1].map(q => S(.028, '#1b1626', q * .07, .83, .2, 0))); add(man);
    // ---- the strip beside the forest
    const tray = G(B(.66, .04, HT + .16, '#ffffff', 0, -.02, 0)).at(BARX, 0, VB[1] - HT / 2); add(tray);
    const seg = TC.map(c => { const m = B(.5, .16, 1, c, 0, 0, 0); add(m); return m; });
    const bd = G(plate('WINTON', 'Lost in a triangle #438', 3.4, 2.1, { bg: '#123a34', c: '#ffffff', c2: '#ffe08a', frame: '#8a5f3c', res: 420, d: .1, fz: .068 }), ...posts(1.3, 2)); bd.at(0, 2.3, 7.6); add(bd);
    const gs = guest(s, 'w', { h: 200, y: 580, x: 540 });
    const map = G(B(.66, .46, .02, '#fff1c8', 0, -.23, 0), ...[-.11, .11].map(x => B(.008, .46, .006, '#d8c08a', x, -.23, .013)), rod([-.26, -.14, .018], [-.04, .02, .018], .012, '#2f8a55'), rod([-.04, .02, .018], [.12, -.06, .018], .012, '#2f8a55'), rod([.12, -.06, .018], [.24, .13, .018], .012, '#2f8a55'), S(.04, '#e0342a', .24, .13, .03, 1)); add(map);
    // ---- where the walker stands. Barycentric points, moved between at these times
    const stops = [[.45, .3, .25, 0], [.2, .55, .25, w(4, 'Where')], [.3, .2, .5, w(4, 'total')], [.45, .3, .25, w(5)], [.62, .16, .22, w(8, 'wherever') - .3], [.2, .5, .3, w(8, 'wherever') + .55], [.3, .2, .5, w(9, 'roads')], [.55, .3, .15, w(9, '3')], [.2, .25, .55, w(9, 'always') + .25], [0, 0, 1, w(10, 'height') - .7], [.55, .2, .25, w(11)], [.15, .65, .2, w(11, 'matter')], [.34, .33, .33, w(11, 'stand')]];
    const where = t => { let p = bary(...stops[0].slice(0, 3)); for (let i = 1; i < stops.length; i++) { const q = eio((t - stops[i][3]) / .7); if (q <= 0) continue; const b = bary(...stops[i].slice(0, 3)); p = [lerp(p[0], b[0], q), lerp(p[1], b[1], q)]; } return p; };
    const stackA = w(3, 'add') - .1, stackB = w(9, '3') - .2;
    const barOn = t => t < w(4) - .1 ? cl((t - stackA) / .9) : t >= stackB ? cl((t - stackB) / .9) : 0;
    s.K = { qp, where, barOn };
    orbit(s, [[{ t: 0 }, O([0, 2.3, 7.6], 6, 4.0, 30), 0], [{ t: 1.0 }, O([0, .1, .05], 62, 9.7, 14), 1.8], ['4+-.3', O([0, .1, .05], 63, 9.8, 14), .9], [{ t: qp - .7 }, O([-.15, .3, -.2], 40, 10.5, 22), .9]], .12);
    s.sfx.push({ n: 'pop', t: w(3, 'You'), g: .4 }, { n: 'slide', t: stackA, g: .35 }, { n: 'slide', t: stackB, g: .35 }, { n: 'ding', t: w(10, '1.73'), g: .4 }, { n: 'pop', t: w(11, 'stand') + .7, g: .4 });
    return t => {
      lens(s, t); sink(bd, t, 2.3, 4.4); const gk = gs(t); map.visible = gk > 0; if (gk > 0) { const rt = s.P.w.root; rt.updateMatrixWorld(true); map.position.set(0, .93, .42).applyMatrix4(rt.matrixWorld); map.quaternion.copy(rt.quaternion); map.scale.copy(rt.scale); }
      const p = where(t); man.position.set(p[0], .02 + .12 * abs(sin(t * 8)) * (Math.hypot(...where(t + .06).map((v, i) => v - p[i])) > .01 ? 1 : 0), p[1]); man.visible = t >= w(3, 'You') - .2 && t < qp - .1; man.scale.setScalar(1.15 * Math.max(.01, back(cl((t - w(3, 'You') + .2) / .4))));
      roads.forEach((m, i) => { const on = (a, b) => t >= a && t < b; m.visible = on(w(2, 'road') + i * .3, w(3) - .1) || on(w(7, 'road') - .1 + i * .18, w(7, 'height') - .1) || on(w(9, 'roads') - .1, w(9, '3') - .1); });
      const b = barOn(t); tray.visible = b > 0; let z = VB[1];
      seg.forEach((m, i) => { const f = foot(p, EDGES[i]), d = Math.hypot(p[0] - f[0], p[1] - f[1]), q = eio(cl(b * 1.6 - i * .3)); m.visible = q > 0 && d > .02; const cx = (p[0] + f[0]) / 2, cz = (p[1] + f[1]) / 2, a = Math.atan2(f[0] - p[0], f[1] - p[1]), tz = z - d / 2; let da = a; if (da > PI / 2) da -= PI; if (da < -PI / 2) da += PI; m.position.set(lerp(cx, BARX, q), .02 + .8 * sin(PI * q), lerp(cz, tz, q)); m.rotation.y = da * (1 - q); m.scale.set(1 - .7 * (1 - q), 1, Math.max(.01, d)); z -= d; });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o, p = K.where(t), G3 = (q, h = .08) => P([q[0], h, q[1]]);
    const fade = 1 - cl((t - K.qp + .6) / .25); if (fade <= 0) return; g.globalAlpha *= fade;
    const ft = EDGES.map(e => foot(p, e));
    const fill = (pts, c, a) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.beginPath(); pts.map(q => G3(q)).forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.fillStyle = c; g.fill(); g.restore(); };
    // the three little triangles
    if (past('6@Now+-.1') && t < w(10) - .1) EDGES.forEach(([a, b], i) => { const hi = t >= w(7) && t < w(8) ? .66 + .14 * sin(t * 4 + i * 2) : .66; fill([a, b, p], ['#4fb4ff', '#ffc93c', '#d98bff'][i], hi * cl((t - w(6, 'Now') - i * .25) / .35) * (1 - cl((t - w(10) + .4) / .3))); });
    if (past('6@line+-.1') && t < w(10) - .1) [VA, VB, VC].forEach((v, i) => { const a = G3(p), b = G3(v), q = eo(on('6@line', .7)); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), 'w', 6, { a: 1 - cl((t - w(10) + .4) / .3) }); });
    // the three shortest ways to the roads
    const showPerp = past('3@shortest+-.1');
    if (showPerp) ft.forEach((f, i) => { const q = eo(cl((t - [w(3, 'each'), w(3, '3'), w(3, 'roads')][i] + .15) / .45)); if (q <= 0 || t >= w(6) - .1 && t < w(7, 'height') - .1) return; const a = G3(p), b = G3(f); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), TC[i], 14, { dash: [22, 14] }); });
    // the corner case: from the top corner, one distance is the whole height
    if (past('10@height+-.1') && t < w(11)) { const top = G3(VC), bot = G3([VC[0], VA[1]]), q = eo(on('10@height', .5)); k.seg(top[0], top[1], lerp(top[0], bot[0], q), lerp(top[1], bot[1], q), 'n', 18); card(k, [(top[0] + bot[0]) / 2, (top[1] + bot[1]) / 2], [['height', 46], ['1.73 km', 66]], 'n', { k: on('10@height+.3', .3) }); }
    if (past('7@height+-.1') && t < w(8)) ft.forEach((f, i) => card(k, G3([(p[0] + f[0]) / 2, (p[1] + f[1]) / 2]), [['height', 42]], TC[i], { k: cl((t - w(7, 'height') - i * .2) / .3), a: 1 - cl((t - w(8) + .25) / .25) }));
    if (past('2@2+-.1') && t < s.M.s || past('9@same+-.2') && t < w(9, '3')) { const L = [[-.85, 2.75, 0, -6], [.75, -.15, 74, -6], [-2.45, -.15, -74, -6]], a = past('9@same+-.2') ? on('9@same', .3) : cl((t - w(2, '2') + .1) / .3) * (1 - cl((t - s.M.s + .3) / .3)); L.forEach(([x, z, dx, dy]) => card(k, G3([x, z]), [['2 km', 48]], 'b', { k: a, dx, dy })); }
    if (past('3@You+-.1') && t < w(3, 'shortest')) card(k, P([p[0], 1.3, p[1]]), [['you', 50]], 'r', { k: on('3@You', .3), dy: -30 });
    if (past('4@stand+-.1') && t < s.M.s) card(k, P([p[0], 1.3, p[1]]), [['stand where?', 50]], 'r', { k: on('4@stand', .3), dy: -30, a: 1 - cl((t - s.M.s + .3) / .3) });
    const b = K.barOn(t);
    if (b > .9) { const a = G3([BARX, VB[1]], .2), top = G3([BARX, VB[1] - HT], .2); if (t < w(4)) card(k, [a[0] - 14, a[1]], [['total', 46]], 'r', { k: cl((b - .9) * 10), dx: -80, dy: -20 }); else { k.seg(top[0] - 70, top[1], top[0] + 50, top[1], 'r', 9, { dash: [16, 10] }); card(k, [a[0] - 14, a[1]], [[past('10@1.73+-.1') ? '1.73 km' : 'total', 46]], past('10@1.73+-.1') ? 'n' : 'r', { dx: -90, dy: -20 }); if (past('9@always+.3')) card(k, top, [['same', 46]], 'r', { k: on('9@always+.3', .3), dy: 40, dx: -90 }); } }
    if (past('11@stand+.7')) { const v = G3([BARX, VB[1] - HT / 2], .3); k.tick(v[0], v[1], 46, 'n', on('11@stand+.7', .3), 18); }
  },
});
// ------------------------------------------------------------------ 20 · is your house flooded? A map 11 cells by 9. '#' is inside the line. From the house the straight line to the right crosses 5 times
const MAP = ['...........', '.###.#####.', '.#...#...#.', '.##..##.##.', '..#...#.#..', '.##.###.##.', '.#..#....#.', '.######.##.', '...........'], CW = .76, MX = c => (c - 5) * CW, MZ = r => (r - 4) * CW;
// walk round the edge of the cells, then take the corners off
const LOOP = (() => { const is = (r, c) => MAP[r]?.[c] === '#', next = new Map(); MAP.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== '#') return; const x0 = c - .5, x1 = c + .5, z0 = r - .5, z1 = r + .5; if (!is(r - 1, c)) next.set(`${x0},${z0}`, [x1, z0]); if (!is(r, c + 1)) next.set(`${x1},${z0}`, [x1, z1]); if (!is(r + 1, c)) next.set(`${x1},${z1}`, [x0, z1]); if (!is(r, c - 1)) next.set(`${x0},${z1}`, [x0, z0]); })); let p = next.keys().next().value.split(',').map(Number), L = []; for (let i = 0; i < next.size; i++) { L.push(p); p = next.get(`${p[0]},${p[1]}`); } for (let n = 0; n < 2; n++) L = L.flatMap((a, i) => { const b = L[(i + 1) % L.length]; return [[lerp(a[0], b[0], .25), lerp(a[1], b[1], .25)], [lerp(a[0], b[0], .75), lerp(a[1], b[1], .75)]]; }); return L.map(([x, z]) => [MX(x), MZ(z)]); })();
const resample = (L, n) => { const d = [0]; L.forEach((a, i) => { const b = L[(i + 1) % L.length]; d.push(d[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }); let j = 0; return N(n, i => { const u = i / n * d[L.length]; while (d[j + 1] < u) j++; const a = L[j], b = L[(j + 1) % L.length], f = (u - d[j]) / (d[j + 1] - d[j] || 1); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; }); };
const TW = resample(LOOP, 300), RAD = 2.55, HX = MX(2), HZ = MZ(4), XS = [2.5, 5.5, 6.5, 7.5, 8.5].map(MX), XEND = 4.55;
// the circle for the first line starts where the twisty one does
const CIRC = (() => { const a0 = Math.atan2(TW[0][1], TW[0][0]); return N(300, i => { const a = a0 + i / 300 * TAU; return [cos(a) * RAD, sin(a) * RAD]; }); })();
F.QQ20 = lesson({
  skin: skin('220,234,248'), n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: { sun: [-.45, .75, .48], key: [1.12, 1.06, .96], sky: [.52, .6, .76], ground: [.4, .42, .46], bgt: [.42, .54, .72], bgb: [.74, .82, .92], bloom: .04, vig: .1, sat: 1.14, ao: .8, blur: 0 }, music: 'waltz*.4', cy: [790, 990, 645], y0: 992,
  facts: [['2@outside', 'outside', 'water', 'b'], ['2@inside', 'inside', 'dry', 'n'], ['4@wet', 'your house', '?', 'r']],
  cast: { o: ['s2 h:side/ginger t:shirt/#e0a02c l:#3a5a8c f:white nomark', -30, 0, 0, { to: 'cam', arm: 'shrug' }] }, acts: { 12: 'o:sad+shrug', 13: 'o:flat+cross' },
  work: [['7@straight', 'a straight line off the map'], ['9@5', 'crosses the flood {r|5} times'], ['10@odd', '5 is odd, so {r|not wet}'], ['11@dry', 'inside the line = {n|dry}']], answer: ['11@dry', 'Your house is dry'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('flood'), qp = s.u[11].s;
    add(B(110, .5, 110, '#3f8fd6', 0, -.62, 0));
    const waves = N(90, i => { const m = B(.3 + r() * .3, .012, .05, '#a9d6ff', 0, 0, 0); let x, z; do { x = (r() - .5) * 15; z = (r() - .5) * 17; } while (abs(x) < 4.6 && abs(z) < 3.8); add(m); return { m, x, z, p: r() * 6 }; });
    // things half under the water, off the map
    const deco = G(), roof = (x, z, c, a) => G(B(.8, .2, .66, '#e8dcc4', 0, -.12, 0), poly([[-.5, 0], [.5, 0], [0, .44]], .8, c, 0, .07, 0)).at(x, 0, z).ry(a);
    for (const [x, z, c, a] of [[-3.6, -4.7, '#c8452a', .4], [-1.2, -5.4, '#8a55b5', -.3], [2.4, -4.8, '#3f78c9', .2], [4, -6.2, '#c8452a', -.5], [-4.6, -6.5, '#2f8f6b', .1], [-3, 4.9, '#3f78c9', -.4], [3.2, 5.2, '#e0a02c', .5]]) deco.add(roof(x, z, c, a));
    for (let i = 0; i < 34; i++) { const x = (r() - .5) * 16, z = (i % 2 ? -1 : 1) * (4.4 + r() * 6); if (abs(x) < 2.5 && z > 0) continue; deco.add(S(.2 + r() * .25, '#4f9a5a', x, -.04, z, 1)); }
    add(fuse(deco));
    // the sheet of map, with faint squares
    add(G(B(8.56, .1, 7.04, '#8a6a48', 0, -.14, 0), B(8.36, .1, 6.84, '#eadfbe', 0, -.1, 0), ...N(10, i => B(.014, .004, 6.84, '#d8caa2', MX(i + .5), 0, 0)), ...N(8, i => B(8.36, .0045, .014, '#d8caa2', 0, 0, MZ(i + .5)))));
    // the simple loop for the first line: water round a round island
    const sea = G(B(8.36, .05, 6.84, '#4aa0e4', 0, 0, 0), ...N(26, () => { let x, z; do { x = (r() - .5) * 8; z = (r() - .5) * 6.4; } while (Math.hypot(x, z) < RAD + .35); return B(.34, .012, .05, '#b9e0ff', x, .05, z); })); add(sea);
    const isle = G(C(RAD, RAD, .1, '#7cc25a', 0, 0, 0, 56)); add(isle);
    // the real flood, for the answer: water over the whole map, then the land inside the line stands out of it
    const flood = G(B(8.36, .05, 6.84, '#4aa0e4', 0, 0, 0)); add(flood);
    const land = poly(LOOP, .12, '#7cc25a', 0, 0, 0).rx(PI / 2); add(land);
    // ---- your house
    const house = G(B(.66, .42, .56, '#fff1da'), poly([[-.44, 0], [.44, 0], [0, .38]], .68, '#e0342a', 0, .41, 0), B(.14, .26, .03, '#6b4128', 0, 0, .29), ...[-1, 1].map(q => B(.13, .13, .03, '#ffd072!', q * .2, .18, .29)), B(.1, .28, .1, '#8a4a3a', .18, .55, -.06)); add(house);
    const bd = G(plate('QRT', 'Is your house flooded? #20', 3.4, 2.1, { bg: '#10243f', c: '#ffffff', c2: '#9fd4ff', frame: '#8a5f3c', res: 420, d: .1, fz: .068 }), ...posts(1.3, 2)); bd.at(0, 2.3, 7.6); add(bd);
    const gs = guest(s, 'o', { h: 150, y: 620, x: 540, up: .9 });
    // the puddle he stands in (tipped up so it shows), his soggy socks and the drips
    const wet = G(G(C(.6, .6, .02, '#1d5fb8', 0, -.01, 0, 32), T(.4, .016, '#cfeaff!', 0, .014, 0, 32).rx(PI / 2), T(.55, .014, '#cfeaff!', 0, .014, 0, 40).rx(PI / 2)).at(0, -.02, -.05).rx(.42), ...[-1, 1].flatMap(q => [C(.092, .098, .24, '#ffffff', q * .12, .07, 0, 12), C(.104, .108, .1, '#6fa8e8', q * .12, .04, 0, 12), T(.094, .017, '#e0342a', q * .12, .28, 0, 16).rx(PI / 2)])); add(wet);
    const drips = N(6, () => { const m = S(.035, '#8fd0ff!', 0, 0, 0, 1).sc(.8, 1.5, .8); add(m); return m; });
    const ans = w(10, 'opposite') + .25; s.K = { qp, ans };
    orbit(s, [[{ t: 0 }, O([0, 2.3, 7.6], 6, 4.0, 30), 0], [{ t: 1.0 }, O([.1, .1, .05], 68, 9.5, 12), 1.8], [{ t: qp - .7 }, O([0, .2, -.2], 48, 10.2, 18), .9]], .1);
    s.sfx.push({ n: 'splash', t: w(2, 'water'), g: .35 }, { n: 'swoop', t: w(3, 'twisty') - .2, g: .4 }, { n: 'slide', t: w(7, 'straight'), g: .35 }, ...[1, 2, 3, 4, 5].map(i => ({ n: 'tick', t: w(9, String(i)), g: .45 })), { n: 'splash', t: ans, g: .45 }, { n: 'splash', t: qp + .2, g: .3 });
    return t => {
      lens(s, t); sink(bd, t, 2.3, 4.4);
      waves.forEach(o => { o.m.position.set(o.x + .25 * sin(t * .9 + o.p), -.11, o.z); });
      // line 2: water comes up round the island. Line 3: it all goes, as the line gets twisty
      const up = eio((t - w(2, 'outside') + .2) / .6), away = eio((t - w(3, 'twisty') + .3) / .6);
      sea.visible = up > 0 && away < 1; sea.position.y = lerp(-.08, 0, up) - .1 * away;
      const dry = eio((t - w(2, 'inside') + .2) / .5); isle.visible = dry > 0 && away < 1; isle.position.y = lerp(-.12, 0, dry) - .14 * away;
      const f = eio((t - s.K.ans) / .9); flood.visible = f > 0; flood.position.y = lerp(-.09, -.01, f); land.visible = f > 0; land.position.y = lerp(-.12, .02, f);
      house.position.set(HX, .06 + .05 * f, HZ - .06); house.visible = t >= w(3) - .1; house.scale.setScalar(1.08 * Math.max(.01, back(cl((t - w(3, 'house') + .9) / .4))) * (1 + .2 * sin(PI * cl((t - w(4, 'house')) / .5))));
      const g = gs(t); wet.visible = g > 0; drips.forEach(m => m.visible = false);
      if (g > 0) { const root = s.P.o.root; wet.position.copy(root.position); wet.quaternion.copy(root.quaternion); wet.scale.copy(root.scale); wet.updateMatrixWorld(true); drips.forEach((m, i) => { const q = (t * 1.6 + i / 6) % 1; m.visible = true; m.position.set((i % 2 ? 1 : -1) * (.2 + (i % 3) * .06), .3 * (1 - q * q) + .02, .08).applyMatrix4(wet.matrixWorld); m.scale.set(.8, 1.5, .8).multiplyScalar(root.scale.x); }); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, K = s.K, w = (n, q, o = 0) => s.wt(n, q) + o, at = (x, z, h = .12) => P([x, h, z]);
    const fade = 1 - cl((t - K.qp + .6) / .25); if (fade <= 0) return; g.globalAlpha *= fade;
    // the flood line
    const m = eio((t - w(3, 'twisty') + .35) / 1.0), draw = cl((t - w(2, 'line') + .6) / .9);
    if (draw > 0) { const L = CIRC.map((c, i) => at(lerp(c[0], TW[i][0], m), lerp(c[1], TW[i][1], m))), n = Math.floor(L.length * draw); if (n >= L.length) k.pts(L, '#d0342a', 9, { close: 1 }); else k.pts(L.slice(0, n + 1), '#d0342a', 9); }
    if (past('2@under+-.1') && t < w(3) - .1) card(k, at(2.9, -2.5), [['water', 58]], 'b', { k: on('2@under', .3) });
    if (past('2@dry+-.1') && t < w(3) - .1) card(k, at(0, 0), [['dry', 58]], 'n', { k: on('2@dry', .3) });
    if (past('2@line+-.1') && t < w(2, 'under')) card(k, at(0, -RAD), [['flood line', 50]], 'r', { k: on('2@line', .3), dy: -50 });
    if (past('3@house+-.6') && t < w(7)) card(k, at(HX, HZ, 1.05), [[past('4@wet+-.1') && t < s.M.s ? 'wet or dry?' : 'your house', 46]], 'r', { k: on('3@house+-.5', .3), dy: -40, dx: 20 });
    // a finger going the long way round
    if (past('6@follow+-.1') && t < w(7)) { const n = Math.floor(cl((t - w(6, 'follow')) / (w(7) - w(6, 'follow'))) * 100) + 1, L = TW.slice(0, n + 1).map(q => at(q[0], q[1])); k.pts(L, 'g', 15); const e = L[L.length - 1]; k.disc(' ', e[0], e[1], 26, 'g'); if (past('6@quicker+-.1')) card(k, at(.4, .4), [['too slow', 56]], 'r', { k: on('6@quicker', .3) }); }
    // the straight line out, wet and dry by turns
    if (past('7@straight+-.1')) { const reach = lerp(HX + .35, XEND, eio((t - w(7, 'straight')) / (w(7, 'edge') - w(7, 'straight') + .2))), ends = [HX + .35, ...XS, XEND]; const lit = [w(8, 'swap') - .3, ...[1, 2, 3, 4, 5].map(i => w(9, String(i)))];
      for (let i = 0; i < 6; i++) { const a = ends[i], b = Math.min(ends[i + 1], reach); if (b <= a) continue; const col = t >= lit[i] ? (i % 2 ? 'b' : 'n') : '#13315c', p = at(a, HZ, .2), q = at(b, HZ, .2); k.seg(p[0], p[1], q[0], q[1], col, 15, { cap: 'butt' }); }
      if (reach >= XEND - .01) { const a = at(XEND - .2, HZ, .2), b = at(XEND + .25, HZ, .2); k.arrow(a[0], a[1], b[0], b[1], t >= lit[5] ? 'b' : '#13315c', 12, { h: 34 }); } }
    if (past('8@swap+-.1') && t < w(9) - .1) { const q = XS[0]; card(k, at(q, HZ, .2), [['swap', 50]], 'r', { k: on('8@swap', .3), dy: -80 }); card(k, at(MX(1.6), HZ), [['dry', 46]], 'n', { k: on('8@dry', .3), dy: 92 }); card(k, at(MX(4), HZ), [['wet', 46]], 'b', { k: on('8@wet', .3), dy: 92 }); XS.forEach((x, i) => { const v = at(x, HZ, .2); k.disc(' ', v[0], v[1], 17, 'r', { k: cl((t - w(8, 'crosses') - i * .1) / .3) }); }); }
    XS.forEach((x, i) => { const q = cl((t - w(9, String(i + 1)) + .08) / .3); if (q <= 0) return; const v = at(x, HZ, .2); k.disc(String(i + 1), v[0], v[1] - (i % 2 ? -52 : 52), 37, 'r', { k: q, tc: '#ffffff' }); k.disc(' ', v[0], v[1], 13, 'r', { k: q }); });
    if (past('10@Off+-.1') && t < w(11, 'dry')) card(k, at(3.75, HZ), [['wet', 50]], 'b', { k: on('10@wet', .3), dy: 125 });
    if (past('10@odd+-.1') && t < K.ans) card(k, at(0, MZ(1.4)), [['5 swaps: odd', 54]], 'r', { k: on('10@odd', .3) });
    if (past('10@opposite+-.1') && t < K.ans) card(k, at(HX, HZ, 1.0), [['opposite: dry', 46]], 'n', { k: on('10@opposite', .3), dy: -105, dx: 70 });
    if (past('11@dry+-.1')) card(k, at(HX, HZ, 1.05), [['DRY', 62]], 'n', { k: on('11@dry', .3), dy: -50 });
  },
});
export default F;
