// Comic book, fourth batch: rocks on a mountain road, two festival loos, a hundred suspects, a birthday party. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, lathe, tube, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, THREE } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, guest, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', OR = '#ff8a1f', GN = '#3ccf4e', RD = '#ef3329', YL = '#ffd92e'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bgt: [.98, .82, .28], bgb: [1, .92, .55], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, z = 0, az = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
const talk = (k, str, x, y, tx, ty, q, z = 60, c = K_) => { if (q <= 0) return; const { g } = k; g.save(); g.translate(x, y); const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.scale(e, e); g.font = `${z}px Bang`; const w = g.measureText(str).width / 2 + 30, h = z * .8; const shape = () => { g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, TAU); }, tail = () => { g.beginPath(); g.moveTo(-18, h * .7); g.lineTo(tx - x, ty - y); g.lineTo(20, h * .7); g.closePath(); }; g.lineJoin = 'round'; g.strokeStyle = K_; g.lineWidth = 14; shape(); g.stroke(); tail(); g.stroke(); g.fillStyle = WH; shape(); g.fill(); tail(); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .05); g.restore(); };
const star = (r, c, n = 11, d = .62) => poly(N(n * 2, i => { const a = TAU * i / (n * 2), q = r * (i % 2 ? d : 1.15); return [q * cos(a), q * sin(a)]; }), .03, c);
const burst = (o, t, t0, d = .5) => { const q = t - t0; o.visible = q > 0 && q < d; o.scale.setScalar(Math.max(.001, back(cl(q / .14)) * (1 - ei((q - d + .14) / .14)))); };
const card = (txt, w, h, bg = WH, c = K_) => texq(w, h, (g, W, H) => { g.fillStyle = K_; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(H * .07, H * .07, W - H * .14, H * .86); g.fillStyle = c; g.font = `${H * .8}px Bang`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .56, W * .86); }, 0, 0, 0, 0, { res: 420 });
const jump = (a, b, u, h = .5) => { const e = eio(cl(u)); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + h * sin(PI * cl(u)), lerp(a[2], b[2], e)]; };

// ------------------------------------------------------------------ 67 · five rocks on a road. 1 metre = M units. A sunset on a mountain road, seen from high up
const M = 1.7, at_ = (x, z, y = .3) => [x * M, y, z * M];
F.QQ67 = lesson({
  skin, n: 12, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.98, .48, .28], bgb: [1, .80, .38] }, post: comic, music: 'western*.55', cy: [800, 920, 618], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@5', '', '5 rocks', 'r'], ['2@metres', '', '2 m by 2 m', 'b'], ['3@see', '', "you can't see them", 'n']],
  work: [['6@4', '4 squares, {b|1 m} by {b|1 m}'], ['7@same', '5 rocks: {r|2} share a square'], ['8@corner', 'corner to corner: {g|1.41 m}'], ['9@corner', '4 corners + middle: no closer']], answer: ['10@1.41', 'within 1.41 m'],
  cast: { c: ['s2 h:crop/ginger t:vest/orange/white/navy l:navy f:black beard:ginger hat:cap/navy nomark', 9.4, .7, -8, { to: 'cam', arm: 'hips', nolook: 1 }] },
  acts: { 1: 'c:smile+rest', 11: 'c:flat+shrug+look>cam, c:sus+point+look>cam@fix', 12: 'c:flat+cross+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- the road along x, a drop on the near side, a cliff and mountains behind
    s.add(B(60, 1, 6.4, '#5d5f6e', 0, -1, 0), B(60, .03, .14, WH, 0, 0, -2.75), B(60, .03, .14, WH, 0, 0, 2.75), ...N(16, i => B(1.2, .03, .18, YL, -20 + i * 2.7, 0, -2.3)).filter((m, i) => abs(-20 + i * 2.7) > 2.6));
    s.add(B(60, 1, 8, '#c9713d', 0, -1.1, -7), B(60, .5, 2, '#e08c4a', 0, -.3, 4.2), ...N(14, i => B(.16, .6, .16, WH, -13 + i * 2, 0, 3.4)), B(28, .12, .1, RD, 0, .42, 3.4));
    const r = rng('cliff67'); s.add(...N(17, i => { const x = -20 + i * 2.5 + r(), h = 1.6 + r() * 2.2; return S(1.7, ['#b4552f', '#c9673a', '#9d4a2c'][i % 3], x, 0, -6.2 - r(), 0).sc(1, h / 1.7, .8).ry(r() * 3); }), ...[[-9, 7, -18], [1, 9.5, -20], [11, 8, -18]].map(([x, h, z]) => G(C(0, 6, h, '#7b4a78', 0, 0, 0, 6), C(0, 1.55, h * .26, WH, 0, h * .745, 0, 6)).at(x, 0, z)), S(1.5, YL, 7.5, 9.5, -24, 2));
    s.add(G(C(.06, .06, 1.7, '#8a8f9c', 0, 0, 0, 8), poly([[-.75, 0], [.75, 0], [0, 1.2]], .08, RD, 0, 1.6, 0), poly([[-.54, .12], [.54, .12], [0, .98]], .1, WH, 0, 1.6, .02), ...[[-.14, .45, .13], [.18, .34, .1], [.06, .66, .08]].map(([x, y, q]) => S(q, K_, x, 1.6 + y, .09, 0))).at(-4.6, 0, -2.4));
    // ---- the patch: paint round it, and the lines that cut it into four
    const P2 = 2 * M, edge = (w_, d, x, z, c) => B(w_, .05, d, c, x, 0, z); s.add(B(P2, .012, P2, '#777a8c', 0, 0, 0), edge(P2 + .14, .14, 0, -M, YL), edge(P2 + .14, .14, 0, M, YL), edge(.14, P2, -M, 0, YL), edge(.14, P2, M, 0, YL));
    const cutA = B(.11, .06, P2, WH), cutB = B(P2, .06, .11, WH), lit = B(M - .14, .03, M - .14, YL, M / 2, .005, M / 2); s.add(cutA, cutB, lit);
    // ---- the five rocks
    const rock = i => { const o = G(S(.34, ['#b9bcc9', '#a9adbd', '#c6c3bd'][i % 3], 0, 0, 0, 0).sc(1.1, .86, 1).rx(.4 * i).ry(1.3 * i)); s.add(o); return o; }; const RK = N(5, rock), sh = N(5, () => { const m = C(.34, .34, .012, '#45465a', 0, .012, 0, 14); s.add(m); return m; });
    const A = [[-.62, -.5], [.55, -.68], [-.22, .18], [.68, .3], [-.7, .72]], Bp = [[-.2, -.75], [.75, -.2], [-.75, -.1], [.1, .45], [.45, .72]], Cp = [[-.55, -.35], [.3, -.55], [.05, .0], [.62, .55], [-.45, .6]];
    const Q4 = [[-.5, -.5], [.5, -.5], [-.5, .5], [.35, .35], [.68, .68]], DG = [[-.5, -.5], [.5, -.5], [-.5, .5], [.08, .08], [.92, .92]], FV = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]];
    const J = s.J = { land: N(5, i => w(2, '5', -.1 + i * .22)), mv1: w(3, 'anywhere', -.2), mv2: w(3, 'anywhere', .45), fog: w(3, 'see', -.2), clear: w(4, null, .1), cut: w(6, 'Cut', .1), up: w(6, 'square', .5), drop: w(7, '5', -.15), share: w(7, 'same', -.1), diag: w(8, 'furthest', 0), five: w(9, 'Put', 0), mid: w(9, 'middle', -.35) };
    const where = (i, t) => { if (t < J.mv1) { const fall = cl((t - J.land[i] + .3) / .3); return [A[i][0], .3 + 6 * (1 - fall * fall), A[i][1]]; }
      if (t >= J.up && t < J.diag) { const t0 = J.drop + i * .24, q = cl((t - t0 + .28) / .28), up = eio((t - J.up) / .35); return t < t0 - .28 ? [Cp[i][0], .3 + 8 * up * up, Cp[i][1]] : [Q4[i][0], .3 + 6 * (1 - q * q), Q4[i][1]]; }
      const steps = [[J.mv1, A, Bp], [J.mv2, Bp, Cp], [J.diag, Q4, DG], [J.five, DG, FV]]; let a = A[i], b = A[i], u = 1; for (const [t0, from, to] of steps) if (t >= t0) { a = from[i]; b = to[i]; u = (t - t0 - (t0 === J.five ? i * .09 : 0)) / .5; } return jump([a[0], .3, a[1]], [b[0], .3, b[1]], u, u > 0 && u < 1 && (a[0] !== b[0] || a[1] !== b[1]) ? .7 : 0); };
    s.where = where;
    // ---- the cloud that hides them
    const fog = G(...N(17, i => { const a = TAU * i / 12, q = i < 12 ? 1.25 : .55; return S(.85 + .25 * ((i * 7) % 3) / 2, i % 2 ? '#eef0f8' : '#d9dce8', q * M * cos(a), .7 + .25 * (i % 3), q * M * sin(a), 2); })); s.add(fog);
    // ---- the driver's car, waiting further up the road for the end
    const wheel = (x, z) => G(C(.34, .34, .24, K_, 0, -.12, 0, 16), C(.14, .14, .26, '#c9ccd4', 0, -.13, 0, 12)).rx(PI / 2).at(x, .34, z);
    const car = G(R(2.5, .62, 1.2, RD, 0, .3, 0, .16), R(1.35, .6, 1.1, RD, -.2, .86, 0, .2), B(.52, .38, 1.14, '#bfe6ff', -.5, .98, 0), B(.45, .38, 1.14, '#bfe6ff', .12, .98, 0), wheel(-.8, .6), wheel(.8, .6), S(.11, YL, 1.26, .66, .4, 1), S(.6, '#a9adbd', -.2, 1.62, 0, 0).sc(1, .75, .9), ...[-1, 1].map(q => B(.55, .05, .04, K_, -.2 + q * .42, 1.3, .57).rz(q * .7))).at(7.6, 0, -.1); s.add(car);
    s.P.c.root.position.x = 9.4;
    intro(s, sign_('BNP PARIBAS', 'Five rocks on a road #67'), 0, 3.4, 3.6, { rx: -28 * PI / 180 });
    const top = (p, x = 0, z = 0, el = 52) => cam(x, 0, p, el, z);
    orbit(s, [[{ t: 0 }, { at: [0, 3.4, 3.6], h: 5.84, el: 28 }, 0], [{ t: .95 }, top(215, 0, 0, 46), 1.8], ['4+-.45', top(225, 0, 0, 50), 1], [{ t: J.cut - .2 }, top(188, 0, 0, 62), 1.2], [{ t: J.diag + .3 }, top(215, .3, .25, 62), 1.1], [{ t: J.five - .2 }, top(172, 0, 0, 64), 1.1], [{ t: s.u[10].s - .9 }, cam(8.6, 1.15, 285, 7), 1.2]], .2);
    s.sfx.push(...J.land.map(t => ({ n: 'thud', t, g: .6 })), { n: 'swoop', t: J.mv1, g: .4 }, { n: 'swoop', t: J.mv2, g: .4 }, { n: 'whoosh', t: J.fog, g: .5 }, { n: 'slide', t: J.cut, g: .5 }, ...N(5, i => ({ n: 'thud', t: J.drop + i * .24, g: .5 })), { n: 'ding', t: J.share, g: .4 }, { n: 'swish', t: J.diag, g: .4 }, { n: 'swoop', t: J.five, g: .4 }, { n: 'horn', t: s.u[10].s - .55, g: .35 });
    return t => {
      RK.forEach((o, i) => { const [x, y, z] = where(i, t); o.position.set(x * M, y, z * M); o.visible = y < 6; sh[i].position.set(x * M, .012, z * M); sh[i].visible = y < 5.5; });
      const q = eio((t - J.cut) / .5); cutA.visible = cutB.visible = q > 0 && t < J.five; cutA.scale.z = cutB.scale.x = Math.max(.001, q);
      lit.visible = t > J.share && t < J.five;
      const f = back(cl((t - J.fog) / .45)) * (1 - eio((t - J.clear) / .5)); fog.visible = f > .02; fog.scale.setScalar(Math.max(.001, f)); fog.rotation.y = t * .25;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, ppu = P([0, 0, 0])[3], quip = s.u[10].s - .9, near = 1 - cl((t - quip) / .3); if (near <= 0) return;
    const rk = i => { const [x, y, z] = s.where(i, t); return [x * M, y, z * M]; }, dim = (a, b, str, c, q, o = {}) => k.dim([a[0] * M, .5, a[1] * M], [b[0] * M, .5, b[1] * M], str, c, { k: q, w: 11, z: 60, a: near, ...o });
    if (past('2@2') && t < J.diag) { const q = on('2@2', .5), a = 1 - cl((t - J.diag + .3) / .3); k.dim([-M, .05, M + .34], [M, .05, M + .34], t < J.cut ? '2 m' : '', 'b', { k: q, z: 64, a, w: 10 }); k.dim([-M - .34, .05, -M], [-M - .34, .05, M], t < J.cut ? '2 m' : '', 'b', { k: on('2@by', .5), z: 64, a, w: 10 }); }
    if (t > J.fog + .2 && t < J.clear + .2) { const p = P([0, 1.8, 0]); bam(g, '?', p[0], p[1] - 20, 210, RD, { k: back(cl((t - J.fog - .2) / .3)) * (1 - cl((t - J.clear) / .2)) }); }
    // how close? a dashed line between two of them
    if (past(4) && t < J.cut) { const a = rk(2), b = rk(1), q = on('4@close', .5), o = 1 - cl((t - J.cut + .3) / .3); k.line(a, b, 'r', 13, { k: q, dash: [24, 22], a: o }); if (past('4@close')) { const p = P([(a[0] + b[0]) / 2, .5, (a[2] + b[2]) / 2]); bam(g, '?', p[0] + 20, p[1] - 30, 150, RD, { k: back(on('4@2', .3)) * o }); } }
    // one metre by one metre
    if (past('6@1') && t < J.up + .2) { const o = 1 - cl((t - J.up) / .2); dim([-1, -1.16], [0, -1.16], '1 m', 'w', on('6@1', .3), { a: o }); dim([-1.16, -1], [-1.16, 0], '1 m', 'w', on('6@1#2', .3), { a: o }); }
    // five rocks, numbered
    if (t > J.drop - .1 && t < J.diag) { N(5, i => { const [x, y, z] = s.where(i, t), p = P([x * M, y + .4, z * M]); k.disc(String(i + 1), p[0], p[1] - 14, 30, i > 2 && t > J.share ? RD : WH, { k: cl((t - J.drop - i * .24) / .2), tc: i > 2 && t > J.share ? WH : K_ }); });
      if (t > J.share) { const q = on('7@same', .4); [3, 4].forEach(i => { const c = rk(i); k.pts(N(25, j => P([c[0] + .46 * cos(TAU * j / 24), .05, c[2] + .46 * sin(TAU * j / 24)])), 'r', 8, { a: q }); }); } }
    // corner to corner
    if (t > J.diag && t < J.five) { const q = on('8@corner', .5); dim([.08, .08], [.92, .92], '', 'r', q); if (past('8@1.41')) { const p = P([.9 * M, .6, .15 * M]); k.tag('1.41 m', [p[0] + 30, p[1]], 'r', { k: on('8@1.41', .3), z: 78 }); } }
    // four corners and the middle
    if (t > J.mid && t < quip + .3) { const E = [[-1, -1], [1, -1], [-1, 1], [1, 1]]; E.forEach((c, i) => dim([0, 0], c, '', t > at('10@2') && i !== 3 ? 's' : 'r', cl((t - at('9@Now') - i * .18) / .35)));
      if (past('9@closer')) E.forEach((c, i) => { if (t > at('10@2') && i !== 3) return; k.tag('1.41', P([c[0] * M * .5, .6, c[1] * M * .5]).slice(0, 2), 'r', { k: cl((t - at('9@closer') - i * .08) / .25), z: t > at('10@2') && i === 3 ? 76 : 52, a: near }); }); }
  },
});

// ------------------------------------------------------------------ 248 · two loos, six people. A festival field at dusk. The blocks on each roof are time: MN units to a minute
const MIN = [2, 3, 4, 5, 7, 8], PC = ['#37b6ff', '#3ccf4e', '#ffd92e', '#ff8a1f', '#c065e8', '#ef3329'], KEY = ['p2', 'p3', 'p4', 'p5', 'p7', 'b'], MN = .215, LX = 1.55, TOP = 2.62;
const loo = (c, x) => { const o = G(R(1.6, 2.45, 1.0, c, 0, 0, 0, .1), R(1.8, .17, 1.2, WH, 0, 2.45, 0, .06), B(.94, 1.96, .03, '#10233f', 0, .06, .49)); const door = G(B(.94, 1.96, .06, shade(c, 1.18), .47, 0, 0), B(.5, .26, .07, WH, .47, 1.5, .005), S(.06, YL, .8, .9, .06, 1)).at(-.47, .06, .53); o.add(door); o.add(card('WC', .56, .28).at(0, 2.2, .515)); o.door = door; return o.at(x, 0, -.9); };
F.QQ248 = lesson({
  skin, n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.42, .30, .72], bgb: [1, .62, .60] }, post: comic, music: 'quirky*.55', cy: [820, 940, 622], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@6', '', '6 people', 'b'], ['2@2', '', '2 loos', 'g'], ['3@minutes', '', 'card = minutes', 'n'], ['4@waiting', '', 'waiting + own turn', 'r']],
  work: [['7@quick', 'quick ones first'], ['9@2', 'left: {b|2}, {b|6}, {b|13}'], ['9@3', 'right: {g|3}, {g|8}, {g|16}'], ['10@48', 'add them all up: {r|48}']], answer: ['12@48', '48 minutes'],
  cast: { p2: ['s3 h:crop/brown t:tee/blue l:navy f:black nomark', 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p3: ['s6 h:bob/black t:tee/green l:char f:white nomark lash', 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p4: ['s1 h:long/blond t:tee/yellow l:navy f:white nomark lash', 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p5: ['s5 h:afro/black t:tee/orange l:char f:white nomark', 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p7: ['s2 h:pony/ginger t:tee/purple l:navy f:black nomark lash', 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }], b: ['s4 h:side/black t:tee/red l:char f:brown mo:black nomark', 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'p2&p3&p4&p5&p7&b:neutral+rest', 2: 'p2&p3&p4&p5&p7&b:worry+rest, p4&b:sweat+hips@need', 3: 'p2&p3&p4&p5&p7&b:smile+rest', 5: 'p2&p3&p4&p5&p7&b:think+rest', 6: 'p2&p3&p4&p5&p7&b:worry+rest', 7: 'p2&p3&p4&p5&p7:angry+cross, b:happy+wave, p2&p3&p4&p5&p7&b:smile+rest@quick', 8: 'p2&p3&p4&p5&p7&b:happy+rest', 13: 'b:sweat+hips+look>cam', 14: 'b:cry+hips+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(90, 1, 40, '#3f9f5c', 0, -1, -8), B(7.4, .03, 4.6, '#c9a06a', 0, -.005, .3));
    const r = rng('fest248'); s.add(...[[-10, 3.4, '#ff6f91'], [-6.6, 2.4, '#35b7d9'], [6.6, 2.7, '#ffb02e'], [10.2, 3.6, '#8a5cd8']].map(([x, h, c]) => G(C(1.9, 1.9, h * .5, c, 0, 0, 0, 10), C(0, 2.3, h * .7, shade(c, .8), 0, h * .5, 0, 10), C(.03, .03, .6, WH, 0, h * 1.2, 0, 6), poly([[0, 0], [.6, .18], [0, .36]], .03, YL, 0, h * 1.2 + .25, 0)).at(x, 0, -8)), ...N(26, i => S(.07, YL + '!', -13 + r() * 26, 6 + r() * 8, -12, 1)), S(1.1, '#fff2c0', -6.5, 9.5, -14, 2));
    s.add(tube(N(9, i => [-9 + i * 2.25, 4.6 - .5 * sin(PI * (i % 4) / 4), -4.5]), .02, K_), ...N(17, i => S(.13, [YL, '#ff7fa3', '#7fe0ff'][i % 3] + '!', -9 + i * 1.12, 4.4 - .5 * sin(PI * ((i / 2) % 4) / 4), -4.5, 1)));
    const L = [loo('#2f86e0', -LX), loo('#23a866', LX)]; L.forEach(o => s.add(o));
    const clock = x => { const o = G(C(.34, .34, .1, K_, 0, -.05, 0, 20).rx(PI / 2), C(.28, .28, .03, WH, 0, -.015, 0, 20).rx(PI / 2).at(0, 0, .06)); const h = G(B(.05, .23, .02, RD)).at(0, 0, .1); o.add(h); o.h = h; return o.at(x, 2.95, -.6); }; const CK = [clock(-LX), clock(LX)]; CK.forEach(o => s.add(o));
    // ---- time blocks on the roofs: left 2, 4, 7 and right 3, 5, 8
    const blocks = [0, 1, 2, 3, 4, 5].map(i => { const side = i % 2, below = MIN.slice(0, i).filter((v, j) => j % 2 === side).reduce((a, b) => a + b, 0), h = MIN[i] * MN; const o = G(R(1.15, h - .03, .5, PC[i], 0, 0, 0, .05), card(String(MIN[i]), .62, Math.min(.56, h - .06)).at(0, h / 2, .262)).at(side ? LX : -LX, TOP + below * MN, -.9); s.add(o); return o; });
    // the first one's two minutes, once for every finishing time they're part of
    const cols = [2, 6, 13].map((v, i) => { const o = G(B(.3, 2 * MN - .02, .3, PC[0]), v > 2 ? B(.3, (v - 2) * MN, .3, '#d9dbe6', 0, 2 * MN, 0) : null).at(-4.15 + i * .45, TOP, -.9); s.add(o); return o; });
    // ---- the queue
    const cards = MIN.map((m, i) => { const c = card(String(m), .56, .5, PC[i] === '#ffd92e' ? YL : WH).at(0, .78, .36); s.P[KEY[i]].root.add(c); return c; });
    const slot = j => (j - 2.5) * 1.0, START = [4, 0, 5, 2, 1, 3], SWAP = [4, 3, 5, 2, 1, 0], SLOW = [1, 2, 3, 4, 5, 0], FAST = [0, 1, 2, 3, 4, 5];   // slot of the person with 2, 3, 4, 5, 7, 8
    const J = s.J = { run: w(2, '6', -.2), loos: w(2, '2', -.1), num: w(3, 'numbers', -.1), swap: w(3, 'choose', -.1), turn: w(4, 'waiting', -.2), slow: w(7, 'slow', -.2), fast: w(7, 'quick', -.15), go: [w(8, '2', -.05), w(8, '3', -.05), w(8, '4', -.05), w(8, '5', -.05), w(8, '7', -.05), w(8, '8', -.05)] };
    const q = guest(s, 'b', { x: 540, y: 530, h: 240, from: 'right', keep: 1 }), gst = s.u[s.u.length - 2].s - .45;
    intro(s, sign_('DELOITTE', 'Two loos, six people #248'), 0, 3.6, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, 1.45, 165, 8), 1.7], ['5+-.45', cam(0, 1.7, 160, 8), 1], [{ t: J.go[0] - .9 }, cam(0, 3.1, 100, 5), 1.2], ['11+-.3', cam(-1.1, 3.1, 102, 4), 1], ['12+-.3', cam(0, 3.1, 100, 4), 1]], .2);
    s.sfx.push({ n: 'pop', t: J.num, g: .5 }, { n: 'swoop', t: J.swap, g: .5 }, { n: 'whoosh', t: J.slow, g: .5 }, { n: 'swoop', t: J.fast, g: .5 }, ...J.go.map((t, i) => ({ n: 'slide', t, g: .35 })), ...J.go.map(t => ({ n: 'pop', t: t + .4, g: .5 })), { n: 'creak', t: gst, g: .5 });
    return t => {
      KEY.forEach((key, i) => { const P = s.P[key], root = P.root; let x = slot(START[i]), y = 0, z = 1.0;
        const run = eo(cl((t - J.run - START[i] * .09) / .7)); x += (1 - run) * (i % 2 ? 7 : -7);
        for (const [t0, a, b] of [[J.swap, START, SWAP], [J.slow, SWAP, SLOW], [J.fast, SLOW, FAST]]) if (t >= t0) { const u = cl((t - t0) / .7); x = lerp(slot(a[i]), slot(b[i]), eio(u)); z = 1.0 + (a[i] !== b[i] ? .7 * sin(PI * u) * (b[i] > a[i] ? 1 : -.6) : 0); }
        y = t < J.run + 1.3 || (t > J.go[0] - 1 ? false : false) ? .09 * abs(sin(t * 9 + i)) : (t < J.turn ? .03 * abs(sin(t * 5 + i * 2)) : 0);
        let vis = true; if (t >= J.go[i]) { const u = cl((t - J.go[i]) / .55); x = lerp(slot(i), i % 2 ? LX : -LX, eio(u)); z = lerp(1.0, -.62, eio(u)); y = .05 * abs(sin(u * 14)); vis = u < 1; }
        root.position.set(x, y, z); root.rotation.y = 0; root.visible = vis; cards[i].visible = t > J.num; cards[i].scale.setScalar(Math.max(.001, back(cl((t - J.num - i * .08) / .3)))); });
      L.forEach((o, side) => { let open = eio((t - J.loos) / .3) * (1 - eio((t - J.loos - .9) / .3)); J.go.forEach((t0, i) => { if (i % 2 === side) open = Math.max(open, eio((t - t0) / .25) * (1 - eio((t - t0 - .6) / .2))); }); o.door.rotation.y = -1.9 * open; });
      CK.forEach((o, i) => o.h.rotation.z = -(t > J.go[0] && t < J.go[5] + 1.2 ? (t - J.go[0]) * 5 : i));
      blocks.forEach((o, i) => { const e = cl((t - J.go[i] - .4) / .35); o.visible = e > 0; o.scale.set(1, Math.max(.001, back(e)), 1); });
      cols.forEach((o, i) => { const e = cl((t - w(11, '3', -.1) - i * .25) / .35); o.visible = e > 0 && t < s.u[11].s - .2; o.scale.set(1, Math.max(.001, back(e)), 1); });
      if (t >= gst) q(t); if (t >= gst) { s.P.b.root.visible = true; cards[5].visible = true; cards[5].scale.setScalar(1); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, gst = s.u[s.u.length - 2].s - .45, near = 1 - cl((t - gst) / .3); if (near <= 0) return;
    const hd = (j, z = 1) => P([(j - 2.5) * 1.0, 2.1, z]);
    if (past('2@2') && !past(3)) [-LX, LX].forEach((x, i) => { const p = P([x, 3.75, -.9]); k.disc(String(i + 1), p[0], p[1], 46, YL, { k: on('2@2', .3), tc: K_, a: 1 - cl((t - at('3') + .3) / .3) }); });
    if (past('3@minutes') && !past(4)) k.tag('minutes each', [540, hd(0)[1] - 40], 'b', { k: on('3@minutes', .3), z: 60 });
    // one person's time: the wait, then their own turn
    if (past('4@waiting') && !past(5)) { const i = 2, p = hd(2), x0 = p[0] - 190, y = p[1] - 62, q = on('4@waiting', .4), q2 = on('4@turn', .4); const bar = (x, w_, c, str, e) => { if (e <= 0) return; g.fillStyle = K_; g.fillRect(x - 6, y - 42, w_ * e + 12, 84); g.fillStyle = c; g.fillRect(x, y - 36, w_ * e, 72); if (e > .6) { g.font = '48px Bang'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = K_; g.fillText(str, x + w_ / 2, y + 3); } }; bar(x0, 220, '#d9dbe6', 'WAITING', q); bar(x0 + 226, 160, YL, '+ TURN', q2); k.arrow(p[0], y + 48, p[0], p[1] + 6, 'w', 9, { k: q }); }
    if (past(5) && t < J.slow) { const q = on('5@smallest', .4), o = 1 - cl((t - J.slow + .3) / .3); bam(g, 'TOTAL = ?', 540, hd(0)[1] - 70, 112, YL, { k: back(q) * o }); }
    // the slow one at the front: everybody behind waits 8 more
    if (t > J.slow + .5 && t < J.fast) N(5, i => { const p = hd(i + 1); k.tag('+8', [p[0], p[1] - 10 - (i % 2) * 74], 'r', { k: cl((t - at('7@behind') - i * .12) / .25), z: 66 }); });
    if (t > J.fast + .6 && t < J.go[0]) N(6, i => { const p = P([(i - 2.5), .1, 1.5]); k.disc(String(i + 1), p[0], p[1] + 26, 28, WH, { k: cl((t - J.fast - .6 - i * .08) / .2), tc: K_ }); });
    // when each one is finished
    const fin_ = [2, 3, 6, 8, 13, 16]; N(6, i => { const side = i % 2, c = side ? 'n' : 'b', t0 = at(['9@2', '9@3', '9@6', '9@8', '9@13', '9@16'][i]); if (t < t0 || t > at(11) - .2 && !(t > at(12) - .2)) return; const x = side ? LX + .74 : -LX - .74, y = TOP + fin_[i] * MN, e = cl((t - t0) / .3), a = P([side ? LX - .57 : -LX + .57, y, -.6]), b = P([x, y, -.6]); k.seg(a[0], a[1], b[0], b[1], K_, 7, { casing: null, a: e * near }); k.tag(String(fin_[i]), [b[0], b[1]], c, { k: e, z: 60, al: side ? 'left' : 'right', a: near }); });
    if (past('10@48') && !past(11)) { const p = P([0, TOP + 9.5 * MN, -.9]); bam(g, '48!', p[0], p[1], 120, YL, { k: back(on('10@48', .3)) }); }
    if (past('11@3') && !past('12')) { [2, 6, 13].forEach((v, i) => { const p = P([-4.15 + i * .45, TOP + v * MN, -.9]); k.disc(String(v), p[0], p[1] - 32, 27, WH, { k: cl((t - at('11@3') - .2 - i * .25) / .25), tc: K_ }); }); const p = P([-3.7, TOP - .1, -.7]); k.tag('the 2: 3 times', [p[0] + 60, p[1] + 36], 'b', { k: on('11@times', .3), z: 52 }); }
  },
});

// ------------------------------------------------------------------ 32 · a hundred suspects in ten rows, read like a page: number 1 top left, number 100 bottom right
const DX = .66, DY = .62, sx = i => (i % 10 - 4.5) * DX, sy = i => (9 - Math.floor(i / 10)) * DY, sz = i => (Math.floor(i / 10) - 9) * .22;
F.QQ32 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'night', look: { ...LOOK, bgt: [.16, .24, .48], bgb: [.30, .42, .70] }, post: comic, music: 'spy*.6', cy: [800, 930, 614], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@100', '', '100 people', 'b'], ['2@lie', '', 'liars always lie', 'r'], ['2@truth', '', 'the rest never do', 'n'], ['3@2', '', 'number k says "at least k liars"', 'g']],
  work: [['6@10', 'try {r|10} liars: {n|10} tell the truth'], ['8@90', 'that leaves {r|90} liars. {r|No!}'], ['10@same', '{n|honest} and {r|liars}: same size']], answer: ['11@50', '50 liars'],
  cast: { s: ['s2 h:side/brown t:shirt/navy l:navy f:black mo:brown hat:police nomark', -12, 0, 12, { to: 'cam', arm: 'rest', nolook: 1 }], z: ['s5 h:spiky/black t:stripe/white/black l:char f:white nomark', -14, 0, -10, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 's&z:neutral+rest', 12: 's:flat+point+look>cam, s:sus+shrug+look>cam@51, z:smug+rest+look>cam', 13: 's:flat+rest+look>cam, z:grin+wave+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the station: wall, floor, a stand with ten steps
    s.add(B(50, 30, .3, '#35508f', 0, -5, -4), B(50, 1, 14, '#1d2a4f', 0, -1.7, 0), ...[-1, 1].flatMap(q => N(9, i => B(1.4, .07, .06, '#8fa8e0', q * 4.8, -.4 + i * .8, -3.8))), ...N(10, r => B(6.9, .16 + (9 - r) * DY, .24, r % 2 ? '#1c2850' : '#27366a', 0, -.16, (r - 9) * .22 - .02)));
    const skins = ['#f0c29a', '#c98d62', '#8d5a3b', '#f6d3b0', '#a8714a'];
    const fig = i => { const sk = skins[(i * 7 + (i >> 2)) % 5]; const body = c => R(.4, .3, .18, c, 0, 0, 0, .09); const g_ = G(), plain = body('#c9cfdd'), good = body(GN), bad = body(RD), eyes = [-1, 1].map(q => B(.04, .055, .02, K_, q * .058, .41, .165)), head = S(.165, sk, 0, .43, 0, 1), hair = S(.17, ['#2a1c14', '#6b3d1e', '#e0b040', '#15121a'][(i * 3) % 4], 0, .48, -.035, 1).sc(1.03, .82, 1), nose = G(C(.022, .045, .26, '#ff9a4a', 0, 0, 0, 7).rx(PI / 2)).at(0, .37, .13); g_.add(plain, good, bad, head, hair, ...eyes, nose); g_.at(sx(i), sy(i), sz(i)); s.add(g_); return { g: g_, plain, good, bad, nose }; };
    const FG = N(100, fig);
    const J = s.J = { in: w(2, '100', -.2), lie: w(2, 'lie', -.3), true: w(2, 'truth', -.3), reset: w(3, null, -.1), t10: w(6, 'ALL', .1) || 0, a: w(7, '10', -.1), b: w(7, 'everybody', -.05), mv1: w(9, 'Whatever', 0), mv2: w(9, 'many', 0), mv3: w(10, 'halves', -.1) };
    J.t10 = w(6, '10', .2);
    const some = i => (i * 37 + 11) % 10 < 3;   // who is shown as a liar while the rules are explained
    // how many are taken to be honest at time t (the split), or -1 before anybody has been sorted
    const split = s.split = t => { if (t < J.a) return -1; if (t < J.mv1) return 10; if (t < J.mv2) return lerp(10, 30, eio((t - J.mv1) / .5)); if (t < J.mv3) return lerp(30, 70, eio((t - J.mv2) / .8)); return lerp(70, 50, eio((t - J.mv3) / .5)); };
    const gst = s.u[s.u.length - 2].s - .55, gz = guest(s, 's', { x: 350, y: 570, h: 290, from: 'left', keep: 1, yaw: .12 });
    const bigNose = G(C(.03, .07, .55, '#ff9a4a', 0, 0, 0, 9).rx(PI / 2)).at(0, 1.36, .24); s.P.z.root.add(bigNose);
    intro(s, sign_('McKinsey', 'Hundred suspects #32'), 0, 3.5, 3.0);
    orbit(s, [[{ t: 0 }, { at: [0, 3.5, 3.0], h: 5.84 }, 0], [{ t: .95 }, cam(0, 3.1, 138, 9), 1.8], ['4+-.45', cam(0, 3.1, 118, 9), 1], [{ t: J.t10 - .8 }, cam(0, 3.25, 99, 9), 1.1]], .15);
    s.sfx.push({ n: 'whoosh', t: J.in, g: .4 }, { n: 'wrong', t: J.lie, g: .3 }, { n: 'ding', t: J.true, g: .35 }, { n: 'pop', t: J.a, g: .6 }, { n: 'swoop', t: J.b, g: .5 }, { n: 'slideup', t: J.mv1, g: .4 }, { n: 'slideup', t: J.mv2, g: .4 }, { n: 'slidedown', t: J.mv3, g: .5 }, { n: 'swish', t: gst, g: .5 });
    return t => {
      const n = split(t);
      FG.forEach((f, i) => {
        const e = cl((t - .1) / .2); let st = 0;   // 0 nobody knows, 1 honest, 2 liar
        if (t > J.lie && t < J.reset && some(i)) st = 2; else if (t > J.true && t < J.reset) st = 1;
        if (t > J.t10 && i < 10 && t < J.a) st = 1;
        if (n >= 0) st = i < Math.round(n) ? 1 : t > J.b + (i - 10) * .006 || t >= J.mv1 ? 2 : 0;
        f.plain.visible = st === 0; f.good.visible = st === 1; f.bad.visible = st === 2;
        const tl = t < J.reset ? J.lie + (i % 9) * .02 : n >= 0 && t < J.mv1 ? J.b + (i - 10) * .006 : 0; const nk = st === 2 ? back(cl((t - tl) / .3)) : 0; f.nose.visible = nk > 0; f.nose.scale.set(1, 1, Math.max(.001, nk));
        const hop = .06 * sin(PI * cl((t - J.in - i * .006) / .35)); f.g.position.y = sy(i) + hop; f.g.visible = e > 0; });
      gz(t); const z = s.P.z.root; z.visible = t >= gst + .1; if (z.visible) { const c = cl((t - gst - .1) / .45); place(s, t, z, { x: 800 + 560 * (1 - eo(c)), y: 570, h: 290, yaw: -.55 }); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, gst = s.u[s.u.length - 2].s - .55; if (t > gst + .3) return; const near = 1 - cl((t - gst) / .3);
    const hd = i => P([sx(i), sy(i) + .62, sz(i)]), say = (i, str, x, y, q, z = 56) => { const p = hd(i); talk(k, str, x, y, p[0], p[1], q, z); };
    // what they say
    if (past('3@first') && !past(4)) { const out = 1 - cl((t - at(4) + .2) / .2); const p0 = hd(0), p1 = hd(1), p9 = hd(99); say(0, 'AT LEAST 1 LIAR', 280, p0[1] - 80, on('3@at', .3) * out, 48); say(1, 'AT LEAST 2 LIARS', 780, p0[1] - 80, on('3@2', .3) * out, 48); say(99, 'AT LEAST 100!', 690, p9[1] + 110, on('3@100', .3) * out, 64); }
    if (past(4) && !past(6)) { const p = P([0, sy(45), 0]); bam(g, '?', p[0], p[1], 330, YL, { k: back(on('4@liars', .4)) }); }
    // row numbers down the left side
    if (t > at(6) - .2) N(10, r => { const p = P([-3.75, sy(r * 10) + .27, sz(r * 10)]); k.tag(String(r * 10 + 10), [p[0] - 4, p[1]], 'w', { k: cl((t - at(6) - r * .05) / .2), z: 34, a: near }); });
    // the ten claims that would be true
    if (past('6@least') && t < J.a) { const q = on('6@1', .4), q2 = on('6@10#2', .4); if (q > 0) { const p = P([sx(0), sy(0) + .9, sz(0)]); talk(k, '1: TRUE', 300, p[1] + 170, hd(0)[0], hd(0)[1], q, 50, '#0f8a45'); } if (q2 > 0) talk(k, '10: TRUE', 780, hd(9)[1] + 170, hd(9)[0], hd(9)[1], q2, 50, '#0f8a45'); }
    // the split, with how many on each side of it
    const n = s.split(t); if (n >= 0) { const rows = Math.round(n) / 10, y = sy(0) + DY - rows * DY - .04, a = P([-3.4, y, 0]), b = P([3.4, y, 0]), m = Math.round(n); if (t > J.b - .1) k.seg(a[0], a[1], b[0], b[1], YL, 14, { a: near });
      const up = P([3.55, sy(0) + DY - rows * DY / 2, 0]), dn = P([3.55, (DY * (10 - rows)) / 2, 0]); k.tag(String(m), [up[0] + 14, up[1]], 'n', { k: cl((t - J.a) / .3), z: 76, al: 'left', a: near }); if (t > J.b) k.tag(String(100 - m), [dn[0] + 14, dn[1]], 'r', { k: cl((t - J.b) / .3), z: 76, al: 'left', a: near }); }
    if (past('8@90') && t < J.mv1) { const q = on('8@10', .3), p = P([0, sy(55), .5]); k.tag('we said 10, got 90', [540, p[1] - 70], 'r', { k: on('8@said', .3), z: 62 }); if (past('8@right')) k.cross(540, p[1] + 80, 110, 'r', on('8@right', .4), 30); }
    if (past('10@same') && t < gst) { const p = P([0, sy(45) + .3, .5]); bam(g, '50 = 50', 540, p[1], 150, YL, { k: back(on('10@same', .35)) * near }); }
  },
});

// ------------------------------------------------------------------ 90 · seven balloons, three arrows. A birthday party. Heights are UH units each
const UH = .25, BL = [[10, 16], [2, 8], [1, 6], [7, 12], [14, 20], [5, 9], [18, 22]], ORD = [1, 3, 2, 0, 5, 4, 6], BX_ = BL.map((b, i) => (ORD.indexOf(i) - 3) * 1.02), BC = ['#ef3329', '#2f86ff', '#ffd92e', '#3ccf4e', '#c065e8', '#ff8a1f', '#ff5fa2'];
const balloon90 = (h, c) => { const r = Math.min(.45, h / 2); const pts = [...N(7, i => { const a = PI / 2 * i / 6; return [r * sin(a) + .001, r * (1 - cos(a))]; }), ...N(7, i => { const a = PI / 2 * i / 6; return [r * cos(a) + .001, h - r + r * sin(a)]; })]; return G(lathe(pts, c, 0, 0, 0, 18, { smooth: true }), C(.03, .09, .09, shade(c, .8), 0, -.08, 0, 8), S(.09, WH, -r * .42, h - r * .75, r * .84, 1).sc(.8, 1.5, .4)); };
const arrow90 = () => G(C(.04, .04, 1.3, '#8a5a30', 0, -.65, 0, 8).rz(PI / 2).at(0, 0, 0), C(0, .14, .34, '#c9ccd4', 0, 0, 0, 8).rz(-PI / 2).at(.62, 0, 0), ...[-1, 1].map(q => poly([[0, 0], [.34, 0], [.18, q * .2], [-.14, q * .2]], .03, RD, -.8, 0, 0)));
F.QQ90 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [1, .56, .70], bgb: [1, .80, .86] }, post: comic, music: 'waltz*.6', cy: [800, 940, 616], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@7', '', '7 balloons', 'r'], ['2@overlap', '', 'some overlap', 'b'], ['3@pops', '', 'pops all at its height', 'n']],
  work: [['6@lowest', 'aim at the {r|lowest top}'], ['8@3', 'arrow 1 pops {b|3}'], ['9@2', 'arrow 2 pops {b|2} more'], ['10@both', 'arrow 3 pops the last {b|2}']], answer: ['11@3', '3 arrows'],
  cast: { k: ['s3 h:pigtails/brown t:dress/purple l:char f:white hat:party nomark lash', -14, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'k:happy+rest', 12: 'k:cry+rest+look>cam', 13: 'k:sad+rest+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the party room
    s.add(B(40, 24, .3, '#7fd8d0', 0, -4, -2.6), B(40, 1, 9, '#c98a55', 0, -1, 0), ...N(22, i => B(.5, 24, .04, '#96e4dc', -12.6 + i * 1.2, -4, -2.43)), ...N(17, i => poly([[-.26, 0], [.26, 0], [0, -.55]], .04, BC[i % 7], -6.4 + i * .8, 6.55 - .45 * sin(PI * ((i % 8) + .5) / 8), -2.3)), tube(N(17, i => [-6.4 + i * .8, 6.58 - .45 * sin(PI * ((i % 8) + .5) / 8), -2.3]), .02, K_));
    const cake = G(R(1.0, .5, .8, '#fff1d8', 0, 0, 0, .1), R(1.04, .14, .84, '#ff5fa2', 0, .44, 0, .06), ...N(5, i => G(C(.03, .03, .26, BC[i], 0, 0, 0, 6), S(.06, YL + '!', 0, .32, 0, 1)).at(-.32 + i * .16, .56, 0))); s.add(B(1.6, .12, 1.0, '#e8d5b0', 4.9, .6, -.6), B(.14, .6, .14, '#b98a5a', 4.9, 0, -.6), cake.at(4.9, .72, -.6));
    s.add(...[[-4.9, '#2f86ff'], [-5.7, '#3ccf4e']].map(([x, c], i) => G(B(.6, .5 + i * .2, .6, c), B(.12, .52 + i * .2, .62, YL), S(.13, YL, 0, .56 + i * .2, 0, 1)).at(x, 0, -.8 + i * .5)));
    // balloons on strings, their pops, and what's left of them
    const BG = BL.map(([a, b], i) => { const o = balloon90((b - a) * UH, BC[i]).at(BX_[i], a * UH, 0); s.add(o); const str = B(.022, a * UH - .08, .022, '#6a5560', BX_[i], 0, -.05); s.add(str); const st = star(.62, WH, 10, .5); st.position.set(BX_[i], (a + b) / 2 * UH, .5); s.add(st); const bits = N(5, j => poly([[-.1, 0], [.1, .04], [0, .2]], .03, BC[i])); bits.forEach(m => s.add(m)); return { o, str, st, bits }; });
    const AR = N(4, () => { const a = arrow90(); s.add(a); return a; });
    const J = s.J = { in: w(2, '7', -.3), demo: w(3, 'arrow', -.1), back: w(3, 'height', .75), a1: w(8, 'gets', -.1), a2: w(9, '2', -.35), a3: w(10, 'arrow', -.05) }; J.back = Math.max(J.back, w(4, null, -.5));
    const SP = 14, X0 = -5, shots = [[J.demo, 11], [J.a1, 6], [J.a2, 12], [J.a3, 20]];
    // when balloon i gets popped by each arrow (or never)
    const hitT = (j, i) => { const [t0, h] = shots[j], [a, b] = BL[i]; return h >= a && h <= b ? t0 + (BX_[i] - X0) / SP : 1e9; };
    const popped = (i, t) => { let p = hitT(0, i); if (t >= J.back) p = Math.min(hitT(1, i), hitT(2, i), hitT(3, i)); return t >= p ? p : 0; };
    s.popped = popped;
    const q = guest(s, 'k', { x: 500, y: 590, h: 280, from: 'left' }), gst = s.u[s.u.length - 2].s - .45;
    const limp = G(tube([[0, 0, 0], [.05, .3, 0], [0, .6, 0]], .014, K_), poly([[0, .02], [.13, -.08], [.17, -.36], [.06, -.28], [-.04, -.44], [-.1, -.16]], .05, RD, 0, .6, .02)); s.add(limp);
    intro(s, sign_('JUMP TRADING', 'Seven balloons, three arrows #90'), 0, 3.6, 2.4);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.4], h: 5.84 }, 0], [{ t: .95 }, cam(0, 2.9, 138, 4), 1.7], ['4+-.45', cam(0, 2.9, 128, 4), 1], ['6+-.6', cam(0, 2.85, 112, 3), 1]], .15);
    s.sfx.push({ n: 'slideup', t: J.in, g: .4 }, ...shots.map(([t]) => ({ n: 'swish', t, g: .6 })), ...[0, 1, 2, 3].flatMap(j => BL.map((b, i) => hitT(j, i)).filter(t => t < 1e8).map(t => ({ n: 'pop', t, g: .8 }))), { n: 'rewind', t: J.back - .2, g: .35 });
    return t => {
      BG.forEach(({ o, str, st, bits }, i) => { const [a, b] = BL[i], p = popped(i, t); const rise = eo(cl((t - .15 - ORD.indexOf(i) * .06) / .9)), up = back(cl((t - J.in - ORD.indexOf(i) * .1) / .4)); const y = a * UH + .035 * sin(t * 1.6 + i * 2) * (t < s.J.a1 - 2 ? 1 : 0);
        o.visible = !p; str.visible = !p; o.position.y = y - (1 - rise) * .3; const re = t >= J.back && hitT(0, i) < 1e8 ? Math.max(.01, back(cl((t - J.back - .05) / .35))) : 1; const big = t > J.in && t < J.in + 1.2 ? 1 + .08 * sin(PI * cl((t - J.in - ORD.indexOf(i) * .1) / .35)) : 1; o.scale.set(re * big, re, re * big);
        burst(st, t, p || 1e9, .35); bits.forEach((m, j) => { const d = t - p; m.visible = !!p && d < 1.3; if (!m.visible) return; const A = TAU * j / 5 + i; m.position.set(BX_[i] + cos(A) * 1.1 * d, Math.max(.05, (a + b) / 2 * UH + sin(A) * 1.4 * d - 3 * d * d), .3); m.rotation.z = A + d * 7; }); });
      AR.forEach((m, j) => { const [t0, h] = shots[j], x = X0 + (t - t0) * SP; m.visible = t > t0 - (j ? .5 : .25) && x < 7; m.position.set(t < t0 ? X0 + .1 - .5 * eio((t - t0 + .5) / .5) * (j ? 1 : .5) : x, h * UH, .55); });
      q(t); limp.visible = t >= gst + .2; if (limp.visible) place(s, t, limp, { x: 790, y: 600 + 700 * (1 - eo(cl((t - gst) / .5))), h: 300, unit: .56, up: .4, near: .5 });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, gst = s.u[s.u.length - 2].s - .45; if (t > gst + .3) return; const near = 1 - cl((t - gst) / .3);
    const across = (h, c, q, a = 1, dash = [26, 20], w = 10) => k.line([-4.1, h * UH, .6], [3.9, h * UH, .6], c, w, { k: q, a: a * near, dash });
    const mark = (i, c, q, a = 1) => { const [lo, hi] = BL[i]; k.pts(N(33, j => { const A = TAU * j / 32; return P([BX_[i] + .56 * cos(A), (lo + hi) / 2 * UH + ((hi - lo) / 2 * UH + .12) * sin(A), .5]); }), c, 9, { a: q * a * near }); };
    // long, short, overlapping
    if (past('2@long') && !past(3)) { const lab_ = (i, str, q, dy = -46) => { const p = P([BX_[i], BL[i][1] * UH, 0]); k.tag(str, [p[0], p[1] + dy], 'w', { k: q, z: 56 }); mark(i, 'w', q); }; lab_(0, 'long', on('2@long', .3)); lab_(5, 'short', on('2@short', .3)); if (past('2@overlap')) { mark(1, 'b', on('2@overlap', .3)); mark(2, 'b', on('2@overlap', .3)); across(4, 'b', on('2@overlap', .4)); } }
    if (past('3@height') && t < J.back) across(11, 'r', on('3@height', .3), 1, [8, 16], 7);
    if (past(4) && !past(6)) { const q = on('4@fewest', .4); [4.4, 11, 18.5].forEach((h, i) => across(h, 'r', cl((t - at('4@fewest') - i * .15) / .4), 1 - cl((t - at(5)) / .3) * .0, [10, 30], 8)); }
    // not the biggest crowd
    if (past('6@biggest') && t < at('6@lowest')) { const q = on('6@biggest', .4), o = 1 - cl((t - at('6@lowest') + .2) / .2); across(7.5, 's', q, o); const p = P([0, 7.5 * UH, .6]); k.cross(540, p[1], 90, 'r', on('6@crowd', .4) * o, 28); }
    // the lowest top, then aim as high on it as you can
    if (past('6@lowest') && t < J.a1 + .5) { const o = 1 - cl((t - J.a1 - .2) / .3); mark(2, 'r', on('6@lowest', .3), o); const h = lerp(3.5, 6, eio((t - at('7@high') + .1) / .6)); if (past('7@pop')) across(h, 'r', on('7@pop', .4), o); else { const p = P([BX_[2], 6 * UH, .6]); k.tag('lowest top', [p[0], p[1] - 66], 'r', { k: on('6@top', .3), z: 58, a: o }); k.seg(p[0] - 70, p[1], p[0] + 70, p[1], 'r', 12, { a: on('6@top', .3) }); } }
    // where each arrow went
    [[J.a1, 6, '1', 1], [J.a2, 12, '2', 1], [J.a3, 20, '3', 1]].forEach(([t0, h, str]) => { if (t < t0) return; across(h, 'r', cl((t - t0) / .45), 1, [26, 20], 9); const p = P([-4.1, h * UH, .6]); k.disc(str, p[0] + 6, p[1], 40, RD, { k: cl((t - t0) / .25), tc: WH, a: near }); });
    // the next lowest top
    if (past('9@lowest') && t < J.a2 + .3) { mark(3, 'r', on('9@lowest', .3), 1 - cl((t - J.a2) / .3)); }
    if (past('10@overlap') && t < J.a3 + .3) { const o = 1 - cl((t - J.a3) / .3); mark(4, 'b', on('10@last', .3), o); mark(6, 'b', on('10@last', .3), o); }
    // how many each one got
    const got = (w0, str, h, t1) => { if (!past(w0) || t > t1) return; const p = P([2.9, h * UH, .6]); bam(g, str, Math.min(930, p[0]), p[1] + 64, 104, YL, { k: back(on(w0, .3)) }); }; got('8@3', '3!', 6, J.a2); got('9@2', '+2', 12, J.a3 - .2); got('10@both', '+2', 20, at(11));
  },
});
export default F;
