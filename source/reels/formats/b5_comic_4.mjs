// Comic book: a thief in a little grid city, six lifejackets on a flooded roof, four pizza boxes on movie night. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', OR = '#ff8a1f', GN = '#3ccf4e', RD = '#ef3329', YL = '#ffd92e', BL = '#1f6fe0'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bgt: [.98, .82, .28], bgb: [1, .92, .55], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, z = 0, az = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });

// ------------------------------------------------------------------ 487 · a thief in a city of 5 streets by 5. Corner (i, j): i across, j from the back
const GAP = 1.5, gx = i => (i - 2) * GAP;
const ringM = c => T(.4, .06, c, 0, .05, 0, 24).rx(PI / 2);
const thiefFig = () => G(ringM(RD), ...[-1, 1].map(q => B(.15, .3, .18, K_, q * .11, 0, 0)), ...N(5, i => C(.25, .25, .11, i % 2 ? K_ : WH, 0, .3 + i * .11, 0, 16)), S(.24, '#f0c29a', 0, 1.08, 0, 2), B(.42, .11, .1, K_, 0, 1.08, .19), ...[-1, 1].map(q => S(.035, WH, q * .09, 1.135, .25, 1)), S(.25, K_, 0, 1.18, -.03, 2).sc(1, .7, 1), G(S(.25, '#c9a06a', 0, 0, 0, 2), C(.05, .1, .14, '#c9a06a', 0, .2, 0, 8)).at(.34, .6, -.08).rz(-.3));
const copFig = () => G(ringM(BL), ...[-1, 1].map(q => B(.16, .3, .18, '#18244f', q * .11, 0, 0)), R(.52, .55, .34, BL, 0, .29, 0, .14), S(.07, YL, .12, .66, .18, 1), S(.24, '#c98d62', 0, 1.08, 0, 2), ...[-1, 1].map(q => B(.05, .07, .03, K_, q * .085, 1.07, .23)), C(.24, .24, .16, '#18244f', 0, 1.22, 0, 16), C(.32, .32, .04, '#18244f', 0, 1.22, .05, 18), S(.05, YL, 0, 1.31, .24, 1));
// a walker's way: [when it sets off, i, j]
const way = (keys, t) => { let i = keys[0][1], j = keys[0][2], h = 0; for (const [w, a, b] of keys.slice(1)) { if (t < w) break; const u = cl((t - w) / .34), e = eio(u); if (a !== i || b !== j) h = sin(PI * u) * .3; i = lerp(i, a, e); j = lerp(j, b, e); } return [gx(i), h, gx(j)]; };
F.QQ487 = lesson({
  skin, n: 12, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.34, .26, .62], bgb: [.98, .62, .46] }, post: comic, music: 'spy*.55', cy: [800, 960, 624], y0: 960, rowZ: 50, rowH: 60, chipZ: 44,
  facts: [['2@thief', '', '1 thief', 'r'], ['2@5', '', '5 by 5 streets', 'b'], ['3@1', '', '1 block a turn', 'g']],
  work: [['6@square', '1 guard: thief circles {r|4} corners'], ['7@level', 'match him {b|across} and {b|up-down}'], ['8@copies', 'he runs: 1 copies, 1 closes in'], ['9@corner', 'pushed into a {r|corner}']], answer: ['10@2', '2 guards'],
  cast: { o: ['s2 h:slick/black t:suit/char l:char f:black mo:black hat:bowler/black nomark', -1.2, 5.5, 8, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'o:flat+cross', 11: 'o:smug+point+look>cam', 12: 'o:flat+shrug+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .5, 30, '#4b4766', 0, -.62, -4), B(7.2, .1, 7.2, '#e9e0cc', 0, -.12, 0), ...N(5, i => B(.05, .02, 6.4, '#b9ad90', gx(i), -.02, 0)), ...N(5, i => B(6.4, .02, .05, '#b9ad90', 0, -.02, gx(i))), ...N(25, n => C(.14, .14, .03, '#8d8270', gx(n % 5), -.02, gx(n / 5 | 0), 14)));
    const roofs = ['#d1583e', '#3f9d8f', '#e0a12f', '#8a5fb5'], r = rng('city487');
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { const x = gx(a + .5), z = gx(b + .5), h = .16 + r() * .2, c = roofs[(a + 2 * b) % 4]; s.add(B(.86, h, .86, '#f4efe0', x, -.02, z), B(.94, .09, .94, c, x, h - .02, z), B(.22, .12, .22, K_, x + .2, h + .07, z - .18), ...[-1, 1].map(q => B(.16, .1, .03, '#ffd92e!', x + q * .2, .03, z + .44))); }
    // the streets round the outside, and the tall city behind
    s.add(...N(11, i => { const x = -9 + i * 1.8, h = 1.2 + r() * 2.4; return G(B(1.4, h, 1.4, ['#6a5a92', '#54487c', '#7d6aa0'][i % 3], 0, 0, 0), ...N(8, k => B(.24, .24, .05, k % 3 ? '#ffd92e!' : '#2a2540', -.35 + (k % 2) * .7, .2 + (k / 2 | 0) * h * .22, .72))).at(x, -.12, -6.8 - r()); }));
    // the bus stop in front of the city
    s.add(G(C(.05, .05, 2.1, '#c9ccd4', 0, 0, 0, 8), C(.34, .34, .08, RD, 0, 2.1, 0, 20).rx(PI / 2), B(.44, .12, .1, WH, 0, 2.05, .02)).at(-2.05, -.12, 5.4), B(9, .04, 1.5, '#2d2a40', 0, -.12, 3.9));
    const busThief = thiefFig().at(.45, .35, .72).sc(.95); busThief.children[0].visible = false;
    const bus = G(R(3.4, 1.55, 1.1, RD, 0, .35, 0, .2), B(3.42, .14, 1.12, WH, 0, .75, 0), ...[-1.15, -.35, .45, 1.25].map(x => B(.66, .66, .06, '#bfe6ff', x, 1.03, .55)), ...[-1.05, 1.05].map(x => C(.33, .33, 1.2, K_, 0, -.6, 0, 18).rx(PI / 2).at(x, .33, -.6))); s.add(bus);
    const face = G(S(.25, '#f0c29a', 0, 0, 0, 2), B(.45, .12, .1, K_, 0, -.02, .2), ...[-1, 1].map(q => S(.04, WH, q * .095, .035, .27, 1)), S(.27, K_, 0, .12, -.04, 2).sc(1, .65, 1), B(.14, .04, .03, K_, 0, -.15, .23)).at(.45, 1.36, .66); bus.add(face);
    const th = thiefFig(), A = copFig(), Bc = copFig(); [th, A, Bc].forEach(o => { o.scale.setScalar(1.12); s.add(o); });
    // the square of 4 corners, the lines that show level, the trap
    const sq = G(...[[0, -.5, GAP, .14], [0, .5, GAP, .14]].map(([x, z, a, b]) => B(a, .05, b, YL + '!', x * GAP, 0, z * GAP)), ...[-.5, .5].map(x => B(.14, .05, GAP, YL + '!', x * GAP, 0, 0))).at(gx(1.5), .01, gx(1.5)); s.add(sq);
    const lvA = B(.16, .04, 1, '#5fd0ff!'), lvB = B(1, .04, .16, '#5fd0ff!'); s.add(lvA, lvB);
    const J = s.J = { five: w(2, '5', -.1), gm: w(3, '1', -.1), tm: w(3, 'thief', .1), back: w(4, null, -.2), sq: w(6, 'square', -.1), go: w(6, 'keeps', -.3), safe: w(6, 'safe', -.1), two: w(7, '2', -.2), lvx: w(7, 'level', -.3), lvy: w(7, 'other', .1), run: w(8, 'runs', -.1), stop: w(8, 'stops', 0), edge: w(9, 'edge', -.5), c1: w(9, 'then', -.1), catch: w(10, '2', .1), bus: s.u[s.u.length - 2].s - 1.0, one: w(6, null, -.1) };
    // thief and guards: [when, across, back-to-front]
    const TH = [[0, 2, 2], [w(2, 'loose', -.3), 3, 2], [w(2, 'city'), 3, 1], [w(2, 'streets'), 2, 1], [w(2, '5', .2), 2, 2], [J.tm, 2, 1], [J.back, 2, 2]];
    const GA = [[0, 0, 4], [J.gm, 1, 4], [J.back, 0, 4]], GB = [[0, 4, 4], [J.gm, 4, 3], [J.back, 4, 4]];
    // one guard: the thief always takes the far corner of the square from him
    const gp = [[0, 1], [1, 1], [2, 1], [2, 2], [1, 2], [1, 1], [2, 1], [2, 2], [1, 2]], t6 = J.go, dt = (s.u[5].e - .1 - t6) / (gp.length - 1); const cl2 = v => Math.max(1, Math.min(2, v));
    GA.push([J.one + .2, 0, 1]); gp.slice(1).forEach(([i, j], n) => { GA.push([t6 + n * dt, i, j]); TH.push([t6 + n * dt + dt * .5, 3 - cl2(i), 3 - cl2(j)]); });
    // two guards
    TH.push([J.two, 2, 2]); GA.push([J.two, 0, 4], [J.lvx, 1, 4], [J.lvx + .4, 2, 4]); GB.push([J.two, 0, 4], [J.lvy, 0, 3], [J.lvy + .4, 0, 2]);
    TH.push([J.run, 3, 2]); GA.push([J.run + .6, 3, 4]); GB.push([J.run + .6, 1, 2]);
    GA.push([J.stop + .5, 3, 3]); GB.push([J.stop + .5, 2, 2]);
    TH.push([J.edge, 4, 2]); GA.push([J.edge + .42, 4, 3]); GB.push([J.edge + .42, 3, 2]);
    TH.push([J.edge + .95, 4, 1]); GB.push([J.edge + 1.35, 3, 1]); GA.push([J.edge + 1.35, 4, 2]);
    TH.push([J.c1 + .2, 4, 0]); GB.push([J.c1 + .65, 3, 0]); GA.push([J.c1 + .65, 4, 1]);
    GA.push([J.catch, 4, .45]); GB.push([J.catch, 3.55, 0]);
    s.TH = TH; s.GA = GA; s.GB = GB; s.sfx.push(...TH.slice(1).map(k => ({ n: 'tick', t: k[0], g: .2 })), { n: 'thud', t: J.catch + .3, g: .5 }, { n: 'horn', t: J.bus + .2, g: .3 });
    const el = 52, k0 = intro(s, sign_('XTX MARKETS', 'Catch the thief #487'), 0, 3.6, 2.6, { rx: -el * PI / 180 });
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 5.84, el }, 0], [{ t: .95 }, cam(0, .4, 132, el), 1.8], ['4+-.45', cam(0, .4, 134, el), 1], [{ t: s.u[5].s - .82 }, cam(0, .85, 103, el, .4), .7], [{ t: J.bus - .1 }, cam(-.35, 1.2, 255, 9, 5.2), 1.0]], .1);
    s.labA = t => 1 - cl((t - J.bus + .1) / .3);
    return t => {
      th.position.set(...way(TH, t)); A.position.set(...way(GA, t)); Bc.position.set(...way(GB, t));
      const one = t > J.one && t < J.two; const bk = one ? 1 - cl((t - J.one) / .3) : t >= J.two ? back(cl((t - J.two) / .3)) : 1; Bc.visible = bk > 0; Bc.scale.setScalar(Math.max(.001, bk) * 1.12);
      const gone = t > J.bus; th.visible = !gone; th.rotation.z = t > J.catch + .3 ? .16 * sin(t * 14) * (1 - cl((t - J.catch - .3) / .8)) : 0;
      sq.visible = t > J.sq && t < J.two;
      const a = A.position, b = Bc.position, c = th.position; lvA.visible = t > J.lvx + .7 && t < J.catch; lvA.position.set(c.x, .03, (a.z + c.z) / 2); lvA.scale.z = Math.max(.01, abs(a.z - c.z)); lvB.visible = t > J.lvy + .7 && t < J.catch; lvB.position.set((b.x + c.x) / 2, .03, c.z); lvB.scale.x = Math.max(.01, abs(b.x - c.x));
      bus.visible = t > J.bus - .2; bus.position.set(lerp(-7, .15, eo(cl((t - J.bus) / .9))) + .1 * Math.max(0, t - J.bus - 1.2), -.1, 3.9);
      s.P.o.root.position.set(-1.05, -.12, 5.5);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, J = s.J; const head = (keys, y = 1.9) => { const p = way(keys, t); return P([p[0], y, p[2]]); };
    if (past('2@thief') && !past('3')) { const p = head(s.TH); k.tag('THIEF', [p[0], p[1]], 'r', { k: on('2@thief', .3), z: 46 }); }
    if (past('2@5') && !past('3@take')) N(5, i => { const q = cl((t - J.five - i * .1) / .25); const a = P([gx(i), 0, gx(0) - .75]), b = P([gx(0) - .65, 0, gx(i)]); k.disc(String(i + 1), a[0], a[1] - 30, 28, YL, { k: q }); k.disc(String(i + 1), Math.max(34, b[0]), b[1], 28, YL, { k: q }); });
    if (past('3@guards') && !past(4)) { if (!past('3@thief')) [s.GA, s.GB].forEach(q => { const p = head(q); k.tag('GUARD', [p[0], p[1]], 'b', { k: on('3@guards', .3), z: 40 }); }); else { const p = head(s.TH); k.tag('then him', [p[0], p[1]], 'r', { k: on('3@thief', .3), z: 44 }); } }
    if (past(4) && !past(6)) { const q = head(s.TH, 2.15); k.disc('?', q[0], q[1], 40, RD, { k: on(4, .3), tc: WH }); }
    if (past('6@square') && t < J.two) { const i0 = J.sq; [[1, 1], [2, 1], [2, 2], [1, 2]].forEach(([i, j], n) => { const p = P([gx(i), .08, gx(j)]); k.disc(String(n + 1), p[0], p[1], 24, YL, { k: cl((t - i0 - n * .12) / .25) }); }); }
    if (past('6@safe') && t < J.two) { const p = head(s.TH, 1.6); k.tag('SAFE', [p[0], p[1]], 'n', { k: on('6@safe', .3), z: 48 }); }
    if (past('7@level') && t < J.run) { const p = head(s.GA, 1.95); k.tag('same across', [p[0], p[1]], 'b', { k: on('7@level', .3), z: 40 }); if (t > J.lvy + .7) { const q = head(s.GB, 1.95); k.tag('same up-down', [Math.max(150, q[0]), q[1]], 'b', { k: cl((t - J.lvy - .7) / .3), z: 40 }); } }
    const lab_ = (keys, str, q, y) => { if (q <= 0) return; const p = head(keys, y); k.tag(str, [Math.min(930, Math.max(150, p[0])), p[1]], 'b', { k: q, z: 42 }); };
    if (past('8@copies') && t < J.stop) { lab_(s.GA, 'copies', on('8@copies', .3)); lab_(s.GB, 'closes in', on('8@closes', .3)); }
    if (past('8@closer') && !past(9)) { lab_(s.GA, 'closer', on('8@closer', .3)); lab_(s.GB, 'closer', on('8@closer', .3)); }
    if (past('9@corner') && t < J.catch + .2) { const p = P([gx(4), .1, gx(0)]); k.pts(N(33, i => [p[0] + 80 * cos(TAU * i / 32), p[1] - 30 + 84 * sin(TAU * i / 32)]), RD, 12, { a: on('9@corner', .3) }); }
    if (t > J.catch + .3 && !past(11)) { const p = P([gx(3.2), 2.2, gx(0)]); bam(g, 'GOT HIM!', p[0] - 40, p[1], 100, YL, { k: back(cl((t - J.catch - .3) / .3)) }); }
  },
});

// ------------------------------------------------------------------ 110 · six people, six lifejackets, a roof in a flood. Who fits what is drawn as lines
const X = i => (i - 2.5) * 1.03, LT = 'ABCDEF', FIT = ['BC', 'E', 'BE', 'AC', 'AF', 'B'], JS = [1.0, .8, .94, 1.08, .86, .9];
const jacket = () => G(...[-1, 1].map(q => R(.34, .72, .2, OR, q * .2, -.36, 0, .1)), R(.74, .34, .18, OR, 0, -.36, -.03, .08), ...[-1, 1].map(q => R(.2, .24, .24, '#ffb03a', q * .2, .26, 0, .08)), B(.76, .09, .23, K_, 0, -.2, 0), B(.09, .09, .26, '#c9ccd4', 0, -.2, 0), ...[-1, 1].map(q => B(.28, .06, .22, '#fff6c0', q * .2, -.02, .005)));
const HY = 3.15;
F.QQ110 = lesson({
  skin, n: 12, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.42, .52, .70], bgb: [.78, .86, .94] }, post: comic, music: 'epic*.45', cy: [930, 955, 622], y0: 958, rowZ: 50, rowH: 60, chipZ: 44,
  facts: [['2@6', '', '6 people', 'b'], ['2@6#2', '', '6 jackets', 'r'], ['3@line', '', 'line = fits', 'g']],
  work: [['6@4', 'first that fits: only {r|4}'], ['7@swap', '1 takes C, 6 takes B: {g|5}'], ['9@only', '2, 3 and 6 only fit {b|B} and {b|E}']], answer: ['10@5', '5 people'],
  cast: { p1: ['s3 h:crop/brown t:tee/blue l:navy f:black nomark', X(0), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p2: ['s6 h:bob/black t:tee/green l:char f:white nomark lash', X(1), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], h: ['s1 h:quiff/black t:turtle/black l:char f:black nomark', X(2), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p4: ['s5 h:afro/black t:tee/purple l:char f:white nomark lash', X(3), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p5: ['s2 h:curly/ginger t:tee/yellow l:navy f:white nomark', X(4), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p6: ['s4 h:pony/brown t:tee/red l:char f:brown nomark lash', X(5), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'p1&p2&h&p4&p5&p6:worry+rest', 6: 'p1&p2&p4&p5:happy+rest, h&p6:worry+rest', '7': 'p1:smile+rest', 8: 'p6:happy+rest, h:sad+rest', 9: 'p2&h&p6:worry+rest', 11: 'h:smug+hold+look>cam', 12: 'h:flat+hold+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the roof they stand on, the flood round it, other roofs, rain clouds
    s.add(B(6.9, .4, 1.5, '#b8452f', 0, -.4, 0), ...N(17, i => B(.34, .12, .08, '#d9633f', -3.25 + i * .406, -.2, .78)), B(.7, 1.0, .6, '#c9713d', -3.9, -.4, -1.2), B(.82, .16, .72, K_, -3.9, .6, -1.2));
    const water = G(B(40, 2, 30, '#1f7fd6', 0, -2.55, -8), ...N(46, i => { const r = rng('w110' + i); return S(.22, '#9fdcff', -9 + r() * 18, -.55, -7 + r() * 10, 2).sc(1.8, .16, .5); })); s.add(water);
    s.add(...[[-4.6, -6, 1], [-.6, -7.5, 1.3], [4.3, -5.5, 1]].map(([x, z, q]) => G(B(2, .9, 1.4, '#f4ead2', 0, -.9, 0), poly([[-1.2, 0], [1.2, 0], [0, .9]], 1.5, '#7b4a78', 0, 0, 0), B(.4, .4, .05, '#2a3a60', 0, -.45, .72)).at(x, 0, z).sc(q)));
    s.add(...[[-3, 5.3], [2.4, 5.9]].map(([x, y]) => G(...[[0, 0, .6], [.65, -.1, .45], [-.65, -.12, .42]].map(([a, b, r]) => S(r, '#e4e9f4', a, b, 0, 2))).at(x, y, -5)));
    // the rail of hooks
    const rail = G(B(6.5, .16, .18, '#8a5a34', 0, HY + .57, -.15), ...[-1, 1].map(q => B(.14, HY + .9, .14, '#8a5a34', q * 3.2, -.4, -.3)), ...N(6, i => B(.07, .2, .07, '#c9ccd4', X(i), HY + .42, -.05))); s.add(rail);
    // number blocks at their feet
    s.add(...N(6, i => R(.66, .4, .1, WH, X(i), -.42, .84, .04)));
    const JK = N(6, i => { const o = jacket(); s.add(o); return o; });
    const J = s.J = { fit: w(3, 'shows', -.1), g: w(6, 'grabs', -.2), none: w(6, 'nothing', -.1), took: w(7, 'took', -.1), could: w(7, 'could', 0), swap: w(7, 'swap', -.05), free: w(7, 'free', -.05), count: w(8, '5', -.1), all: w(8, 'all', -.1), three: w(9, '3', -.2), two: w(9, '2', -.1), miss: w(9, 'misses', -.2), ans: w(10, '5', -.1), q: s.u[s.u.length - 2].s - .65, hang: w(2, 'lifejacket', -.3) };
    // where each jacket goes: [when, person or -1 for the hook]
    const off = J.three - .3, on_ = J.ans; s.mv = [[[J.g + 1.2, 3], [off, -1], [on_, 3]], [[J.g, 0], [J.swap, -1], [J.free, 5], [off, -1], [on_, 5]], [[J.swap + .3, 0], [off, -1], [on_, 0]], [], [[J.g + .6, 1], [off, -1], [on_, 1]], [[J.g + 1.8, 4], [off, -1], [on_, 4]]];
    s.sfx.push(...s.mv.flat().map(m => ({ n: 'swoop', t: m[0], g: .35 })), { n: 'wrong', t: J.none, g: .3 }, { n: 'wrong', t: J.miss, g: .3 }, { n: 'splash', t: .9, g: .3 }, { n: 'swish', t: J.q, g: .4 });
    const k0 = intro(s, sign_('KPMG', 'Six lifejackets #110'), 0, 3.0, 3.0);
    orbit(s, [[{ t: 0 }, { at: [0, 3.0, 3.0], h: 5.84, el: 6 }, 0], [{ t: .95 }, cam(0, 1.6, 156, 6), 1.8], ['4+-.45', cam(0, 1.6, 157, 6), 1], [{ t: s.u[5].s - .82 }, cam(0, 1.55, 152, 6), .7], [{ t: J.q }, cam(X(2), 1.12, 370, 5), .8]], .1);
    s.labA = t => 1 - cl((t - J.q) / .3);
    const spot = (who, i) => who < 0 ? [X(i), HY, .05, JS[i]] : [X(who), .78, .34, .66];
    return t => {
      water.position.y = lerp(-.12, .02, cl(t / 30)) + .025 * sin(t * 1.7); rail.visible = t < J.q + .5;
      JK.forEach((o, i) => { let from = spot(-1, i), p = from; for (const [t0, who] of s.mv[i]) { if (t < t0) break; const to = spot(who, i), u = cl((t - t0) / .45), e = eio(u); p = [lerp(from[0], to[0], e), lerp(from[1], to[1], e), lerp(from[2], to[2], e) + .5 * sin(PI * u), lerp(from[3], to[3], e)]; from = to; }
        const hop = (i === 1 || i === 4) && t > J.two && t < J.q ? .07 * abs(sin((t - J.two) * 5)) : 0; let y = p[1] + hop;
        if (i === 3 && t > J.q) { const u = eio((t - J.q) / .55); p = [lerp(p[0], X(2) + .2, u), 0, lerp(p[2], .55, u) + .3 * sin(PI * u), lerp(p[3], .62, u)]; y = lerp(HY, .86, u); }
        o.position.set(p[0], y + (s.mv[i].length || i === 3 ? 0 : .02 * sin(t * 2 + i)), p[2]); o.scale.setScalar(p[3]); o.visible = t > J.q + .6 ? i === 3 || i === 2 : true; });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, J = s.J; if (t < 1.6) return;
    const top = i => P([X(i), HY - .4 * JS[i], .1]), head = i => P([X(i), 1.72, .1]);
    N(6, i => { const p = P([X(i), -.22, .9]); k.tag(String(i + 1), [p[0], p[1]], 'w', { z: 48, plain: true }); });
    N(6, i => { const home = !s.mv[i].some((m, n) => t >= m[0] && m[1] >= 0 && !(s.mv[i][n + 1] && t >= s.mv[i][n + 1][0])); const who = s.mv[i].filter(m => t >= m[0] + .4).pop()?.[1] ?? -1; const p = who < 0 ? P([X(i), HY - .02, .2]) : P([X(who), .78, .5]); k.disc(LT[i], p[0], p[1] + (who < 0 ? -16 : -6), who < 0 ? 34 : 28, WH, { k: cl((t - J.hang - i * .08) / .25) }); });
    // the lines: who fits which
    const only = t > J.three && t < J.q; const owner = {}; s.mv.forEach((m, j) => { const who = m.filter(x => t >= x[0]).pop()?.[1] ?? -1; if (who >= 0) owner[who] = j; });
    FIT.forEach((f, i) => [...f].forEach(ch => { const j = LT.indexOf(ch); const q = cl((t - J.fit - i * .22) / .4); if (q <= 0) return; const a = head(i), b = top(j); const mine = owner[i] === j, hi = only && [1, 2, 5].includes(i);
      const c = hi ? BL : mine ? GN : K_, al = only && !hi ? .12 : owner[i] != null && !mine && !only ? .2 : 1; k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), c, mine || hi ? 12 : 7, { a: al }); }));
    if (past('6@nothing') && t < J.free) [2, 5].forEach(i => { const p = P([X(i), .72, .5]); k.cross(p[0], p[1], 42, RD, on('6@nothing', .3), 18); });
    if (past('7@could') && t < J.swap + .5) { const a = head(0), b = top(2); k.arrow(a[0], a[1], b[0], b[1], YL, 14, { k: on('7@could', .4), h: 34 }); }
    if (past('8@5') && t < J.three) [0, 1, 3, 4, 5].forEach((i, n) => { const p = P([X(i), 2.05, .3]); k.disc(String(n + 1), p[0], p[1], 34, YL, { k: cl((t - J.count - n * .14) / .25) }); });
    if (past('8@all') && t < J.three) { const p = P([X(2), 2.05, .3]); k.disc('?', p[0], p[1], 42, RD, { k: on('8@all', .3), tc: WH }); }
    if (only && t < J.ans) { [1, 2, 5].forEach((i, n) => { const p = P([X(i), .7, .5]); k.pts(N(33, m => [p[0] + 68 * cos(TAU * m / 32), p[1] + 130 * sin(TAU * m / 32)]), BL, 11, { a: cl((t - J.three - n * .15) / .25) }); }); [1, 4].forEach(j => { const p = P([X(j), HY, .2]); k.pts(N(33, m => [p[0] + 76 * cos(TAU * m / 32), p[1] + 92 * sin(TAU * m / 32)]), BL, 11, { a: cl((t - J.two) / .3) }); }); }
    if (past('9@misses')) { const p = P([X(2), .72, .5]); k.cross(p[0], p[1], 46, RD, on('9@misses', .3), 20); }
    if (past('10@5')) { const p = P([1.0, 2.15, .3]); bam(g, '5, NOT 6', p[0], p[1], 100, YL, { k: back(on('10@5', .35)) }); }
  },
});

// ------------------------------------------------------------------ 164 · four pizza boxes on a coffee table. Yours go to the front left, your friend's to the front right
const SL = [3, 9, 1, 2], BXp = i => -1.65 + i * 1.1, TY = .66;
const wedgeP = (r, a0, a1, c, d, y) => { const m = poly([[0, 0], ...N(5, i => { const a = a0 + (a1 - a0) * i / 4; return [r * cos(a), r * sin(a)]; })], d, c); m.rotation.x = -PI / 2; m.position.y = y; return m; };
const pbox = n => G(R(1.0, .12, 1.0, '#d99a52', 0, 0, 0, .03), B(.9, .02, .9, '#f6e3bd', 0, .11, 0), R(1.0, .66, .09, '#d99a52', 0, .06, -.53, .03).rx(-.16), B(.84, .5, .02, '#f6e3bd', 0, .15, -.47).rx(-.16),
  ...N(n, i => { const a = PI / 2 - TAU / 9 * (i + 1) + .05, b = PI / 2 - TAU / 9 * i - .05, m = (a + b) / 2, off = [.03 * cos(m), .03 * sin(m)]; return G(wedgeP(.43, a, b, '#b8621f', .08, .17), wedgeP(.35, a, b, '#ffd23f', .1, .175), C(.052, .052, .03, RD, .23 * cos(m), .225, -.23 * sin(m), 12)).at(off[0], 0, -off[1]); }));
F.QQ164 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.32, .22, .52], bgb: [.62, .40, .66] }, post: comic, music: 'lofi*.55', cy: [800, 965, 624], y0: 958, rowZ: 50, rowH: 60, chipZ: 44,
  facts: [['2@4', '', '4 boxes', 'b'], ['3@ends', '', 'end boxes only', 'r'], ['3@first', '', 'you go first', 'g']],
  work: [['7@3', 'take 3: friend gets the {r|9}'], ['8@2', 'take 2: they get 3 or 1'], ['9@whichever', 'either way, the {g|9} is yours'], ['10@11', 'you {g|2 + 9}, friend {r|3 + 1}']], answer: ['11@2', 'take the 2'],
  cast: { u: ['s3 h:crop/brown t:hoodie/blue l:navy f:black nomark', -1.25, -1.55, 6, { to: 'f', arm: 'rest', nolook: 1 }], f: ['s5 h:bob/black t:hoodie/teal l:char f:white nomark lash', 1.25, -1.55, -6, { to: 'u', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'u&f:smile+rest', 6: 'u:love+reach, u:sad+rest@but', 7: 'u:think+chin, f:grin+rest@friend', 8: 'u:smug+rest, f:sus+chin@your', 9: 'f:worry+headhold', 10: 'u:happy+cheer@11, f:sad+rest', 11: 'u:grin+thumbs', 12: 'f:flat+shrug+look>cam', 13: 'f:flat+cross+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a living room: wall, window with the moon, lamp, sofa, rug
    s.add(B(30, .3, 16, '#7a3f55', 0, -.3, 0), B(6, .02, 4.6, '#e0b04a', 0, 0, .2), B(30, 10, .3, '#4d3a78', 0, 0, -3.4));
    s.add(G(B(1.9, 1.7, .1, K_, 0, 0, 0), B(1.7, 1.5, .12, '#16255c', 0, .1, 0), S(.26, '#fff3b0!', .35, 1.15, .07, 2), B(.07, 1.5, .14, K_, 0, .1, 0), B(1.7, .07, .14, K_, 0, .85, 0)).at(-1.7, 1.45, -3.2), G(C(.04, .04, 2.1, K_, 0, 0, 0, 8), C(.28, .55, .55, '#ffd92e!', 0, 2.05, 0, 18)).at(2.55, 0, -2.8));
    s.add(G(R(5.2, 1.25, .5, '#e8663a', 0, .2, -.45, .2), R(5.2, .5, 1.0, '#f07a48', 0, .1, 0, .2), ...[-1, 1].map(q => R(.55, .95, 1.1, '#d9552e', q * 2.75, .1, -.05, .2))).at(0, 0, -2.45));
    // the table
    s.add(R(4.9, .14, 3.3, '#8a5a34', 0, TY - .14, .45, .06), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.16, TY - .14, .16, '#5f3a20', a * 2.2, 0, .45 + b * 1.4))));
    const BX_ = SL.map(n => { const o = pbox(n); s.add(o); return o; });
    const J = s.J = { boxes: w(2, '4', -.3), want: w(6, '9', -.1), cant: w(6, "can't", -.1), t3: w(7, '3', -.1), end: w(7, 'end', -.2), turn: w(7, 'turn', -.2), gone: w(7, 'gone', -.2), reset: w(8, null, -.15), t2: w(8, '2', -.1), has: w(8, 'has', -.1), or1: w(8, '1', -.1), a: w(9, 'whichever', 0), mid: w(9, "9's", .1), you: w(9, 'your', -.1), f3: w(10, null, -.05), y9: w(10, 'finish', 0), f1: w(10, 'they', -.1), q: s.u[s.u.length - 2].s - .7 };
    const Q1 = [.55, -.5], Q2 = [1.75, -.5]; const home = i => [BXp(i), 0], Y1 = [-1.75, 1.58], Y2 = [-.6, 1.58], F1 = [1.75, 1.58], F2 = [.6, 1.58];
    // [when, where] for each box
    const mv = s.mv = [[[J.t3, Y1], [J.reset, home(0)], [J.f3, F1], [J.q, Q1]], [[J.turn + .2, F1], [J.reset, home(1)], [J.y9, Y2]], [[J.f1, F2], [J.q + .1, Q2]], [[J.t2, Y1]]];
    s.at = (i, t) => { let from = home(i), p = from, y = 0; for (const [t0, to] of mv[i]) { if (t < t0) break; const u = cl((t - t0) / .5), e = eio(u); p = [lerp(from[0], to[0], e), lerp(from[1], to[1], e)]; y = .5 * sin(PI * u); from = to; }
      const lift = (x0, x1) => t > x0 && t < x1 ? .38 * sin(PI * cl((t - x0) / (x1 - x0))) : 0; if (i === 0) y += lift(J.a, J.mid + .5); if (i === 2) y += lift(J.mid + .5, J.you + .5); if (i === 1 && t > J.want && t < J.t3) y += .12 * abs(sin((t - J.want) * 5)); return [p[0], TY + y, p[1]]; };
    s.sfx.push(...mv.flat().map(m => ({ n: 'swoop', t: m[0], g: .35 })), { n: 'wrong', t: J.cant, g: .3 }, { n: 'ding', t: J.y9 + .4, g: .4 });
    const el = 44, k0 = intro(s, sign_('AKUNA CAPITAL', 'Fighting over pizza #164'), 0, 3.6, 2.8, { rx: -el * PI / 180 });
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.8], h: 5.84, el }, 0], [{ t: .95 }, cam(0, .95, 205, el, .2), 1.8], ['4+-.45', cam(0, .95, 206, el, .2), 1], [{ t: s.u[5].s - .82 }, cam(0, 1.3, 163, el, .2), .7], [{ t: J.q }, cam(1.15, 1.12, 340, 14, -1.3), .9]], .1);
    s.labA = t => 1 - cl((t - J.q) / .3);
    return t => {
      BX_.forEach((o, i) => { const p = s.at(i, t); const q = back(cl((t - .8 - i * .1) / .3)); o.position.set(...p); o.scale.setScalar(Math.max(.001, q)); });
      s.P.u.root.position.set(-1.25, 0, -1.6); s.P.f.root.position.set(1.25, 0, -1.6); s.P.u.root.scale.setScalar(1.15); s.P.f.root.scale.setScalar(1.15);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, J = s.J; if (t < 1.8) return;
    const box = (i, dy = .5, dz = -.5) => { const p = s.at(i, t); return P([p[0], p[1] + dy, p[2] + dz]); };
    SL.forEach((n, i) => { const p = box(i, .42, -.5); k.disc(String(n), p[0], p[1], 40, WH, { k: cl((t - J.boxes - i * .2) / .25) }); });
    const who = (str, x, y, c, q) => { const p = P([x, y, -1.45]); k.tag(str, [p[0], p[1]], c, { k: q, z: 46 }); };
    who('YOU', -1.25, .95, 'b', cl((t - 2.2) / .3)); who('FRIEND', 1.25, .95, 'r', cl((t - 2.2) / .3));
    const ring = (i, c, q) => { if (q <= 0) return; const p = box(i, .12, 0); k.pts(N(33, m => [p[0] + 116 * cos(TAU * m / 32), p[1] + 84 * sin(TAU * m / 32)]), c, 12, { a: q }); };
    const point = (i, c, q) => { if (q <= 0) return; const p = box(i, .2, .5); k.arrow(p[0], p[1] + 130, p[0], p[1] + 30, c, 18, { k: q, h: 44 }); };
    if (past('3@2') && !past('3@first')) [0, 3].forEach(i => ring(i, YL, on('3@2', .3)));
    if (past('3@first') && !past(4)) point(0, BL, on('3@first', .3));
    if (past(4) && !past(6)) [0, 3].forEach(i => { ring(i, YL, on(4, .3)); });
    if (past('6@9') && t < J.t3) ring(1, YL, on('6@9', .3));
    if (past("6@can't") && t < J.t3) { const p = box(1, .25, .1); k.cross(p[0], p[1], 52, RD, on("6@can't", .3), 20); [0, 3].forEach(i => ring(i, BL, on("6@can't", .3))); }
    if (t > J.end && t < J.turn + .2) { point(1, RD, cl((t - J.end) / .3)); }
    if (t > J.turn && t < J.reset) { const p = P([1.0, TY, 1.0]); bam(g, t > J.gone ? "9's GONE" : "FRIEND'S TURN", Math.min(p[0], 760), p[1] - 10, 76, t > J.gone ? RD : YL, { k: back(cl((t - J.turn) / .3)) }); }
    if (past('8@bad') && t < J.has) { const p = box(3, 1.3, -.5); k.tag('looks bad…', [Math.max(190, p[0]), p[1] - 30], 'r', { k: on('8@bad', .3), z: 46 }); }
    if (t > J.has && t < J.a) { ring(0, RD, cl((t - J.has) / .3)); ring(2, RD, cl((t - J.or1) / .3)); }
    if (t > J.mid && t < J.f3) { point(1, GN, cl((t - J.mid) / .3)); if (t > J.you) { const p = P([0, TY, 1.45]); bam(g, 'YOUR TURN', p[0] + 60, p[1], 80, YL, { k: back(cl((t - J.you) / .3)) }); } }
    const total = (str, x, c, q) => { if (q <= 0) return; const p = P([x, TY, .35]); k.tag(str, [p[0], p[1] - 60], c, { k: q, z: 58 }); };
    if (past('10@11')) total('YOU: 11', -1.15, 'b', on('10@11', .3)); if (past('10@4')) total('THEM: 4', 1.15, 'r', on('10@4', .3));
  },
});
export default F;
