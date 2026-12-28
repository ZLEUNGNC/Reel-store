// Comic book, batch b3, group 27: a fussy round table, a queue of stretchers, a shuffling queue, a tiny car park. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, rod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', GN = '#1f9e3c', RD = '#ef3329', YL = '#ffd92e', BL = '#1f6fe0'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, z = 0, az = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
const SKIN = ['#f0c29a', '#c98d62', '#8d5a3b', '#f6d3b0', '#a8714a'], HAIR = ['#2a1c14', '#6b3d1e', '#e0b040', '#15121a', '#b5522a'], SHIRT = ['#37b6ff', '#3ccf4e', '#ff8a1f', '#c065e8', '#ff5fa2', '#e8e4d8', '#4b6cf0', '#22b7a5'];
const fade = (c, u = .6, to = '#77748f') => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(c.slice(i, i + 2), 16), parseInt(to.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
// a little comic person: stands on y = 0, about 1.5 tall, faces +z
const person = ({ sk = SKIN[0], hair = HAIR[0], shirt = SHIRT[0], long, mo } = {}) => {
  const bh = .74, hy = bh + .33;
  const look = (skc, hc, sc) => G(R(.7, bh, .36, sc, 0, 0, 0, .14), S(.34, skc, 0, hy, 0, 2), S(.355, hc, 0, hy + .09, -.09, 2).sc(1.04, .82, 1), long ? [-1, 1].map(q => R(.15, .56, .2, hc, q * .32, hy - .42, -.06, .07)) : null);
  const col = look(sk, hair, shirt), grey = look(fade(sk), fade(hair), fade(shirt));
  const eyes = G([-1, 1].map(q => [S(.095, WH, q * .12, hy, .3, 1).sc(1, 1.15, .5), S(.048, K_, q * .12, hy - .005, .355, 1)])), dim = G([-1, 1].map(q => S(.045, fade(K_, .4), q * .12, hy, .34, 1)));
  const lip = G(B(.16, .04, .04, K_, 0, -.02, 0)).at(0, hy - .18, .31); const extra = G(mo ? [-1, 1].map(q => B(.17, .07, .06, hair, q * .08, hy - .14, .34).rz(-q * .25)) : null);
  const g = G(col, grey, eyes, dim, lip, extra); grey.visible = dim.visible = false;
  return { g, hy, lit(v) { col.visible = eyes.visible = lip.visible = extra.visible = v; grey.visible = dim.visible = !v; }, talk(m) { lip.scale.y = 1 + m * 4; } };
};
// where something is, given keys [time, place, duration]: it travels from the place before
const walk = (keys, t) => { let p = keys[0][1], u = 1, moving = 0; for (const [t0, to, d = .8] of keys.slice(1)) { if (t < t0) break; const q = cl((t - t0) / d), e = eio(q); p = p.map((v, i) => lerp(v, to[i], e)); if (q < 1 && keys.length) moving = q > 0 ? 1 : 0; } return [p, moving]; };

// ------------------------------------------------------------------ 181 · the fussy round table. Eight guests on the floor, arrows to their favourites, one table on the left
const FAV = [1, 0, 3, 4, 2, 4, 5, 6], HOME = [[-.45, -2.55], [1.25, -2.55], [-.5, 1.35], [.45, -.6], [1.35, 1.35], [2.95, 1.35], [3.45, -.6], [2.9, -2.45]], TX = -2.25, TH = .5, SR = 1.32, SOFA = [8.6, .2];
const seat = (deg, r = SR) => [TX + r * cos(deg * PI / 180), -.3, r * sin(deg * PI / 180)];
const PAL = [['#2a1c14', '#37b6ff'], ['#e0b040', '#ff5fa2'], ['#15121a', '#3ccf4e'], ['#6b3d1e', '#ff8a1f'], ['#b5522a', '#c065e8'], ['#2a1c14', '#ffd92e'], ['#15121a', '#22b7a5'], ['#d8702a', '#4b6cf0']];
F.QQ181 = lesson({
  skin, n: 15, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.98, .62, .36], bgb: [1, .86, .58] }, post: comic, music: 'waltz*.55', cy: [860, 960, 660], y0: 946, rowZ: 50, rowH: 62, chipZ: 42,
  facts: [['2@8', '', '8 guests', 'b'], ['2@table', '', '1 round table', 'g'], ['3@favourite', '', 'sit by your favourite', 'r']],
  work: [['6@1', 'need {n|1} favourite beside you'], ['7@loop', 'loop: {g|2 → 3 → 4 → 2}'], ["9@that's", 'the loop seats {g|3}, no more'], ['10@0', '0 and 1 seat only {b|2}']], answer: ['13@3', '3 people'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 40, '#b9774a', 0, -1, -4), ...N(22, i => B(.04, .012, 30, '#8f5530', -16 + i * 1.55, 0, -4)), B(60, 30, .3, '#8a4a6a', 0, -2, -6.5));
    // the round table
    s.add(G(C(.16, .2, TH, '#7a4a24', 0, 0, 0, 12), C(.55, .6, .08, '#7a4a24', 0, 0, 0, 20), C(1.02, 1.02, .1, '#e8e4d8', 0, TH - .06, 0, 40), C(1.05, 1.05, .05, RD, 0, TH - .09, 0, 40)).at(TX, 0, 0));
    // home: a sofa off to the right
    s.add(G(R(2.3, .42, .9, '#2f8f6a', 0, 0, 0, .14), R(2.3, 1.05, .3, '#247356', 0, 0, -.55, .12), ...[-1, 1].map(q => R(.32, .72, 1.0, '#247356', q * 1.25, 0, -.05, .12))).at(SOFA[0], 0, SOFA[1]), G(C(.035, .035, 1.6, K_, 0, 0, 0, 8), C(.22, .42, .4, YL, 0, 1.55, 0, 16)).at(SOFA[0] + 1.9, 0, -.3), G(R(1.0, .75, .06, '#bfe6ff', 0, 0, 0, .02), B(.05, .75, .08, WH, 0, 0, .01), B(1.0, .05, .08, WH, 0, .36, .01)).at(SOFA[0] - .2, 1.55, -1.4));
    const PP = N(8, i => { const p = person({ sk: SKIN[(i * 3 + 1) % 5], hair: PAL[i][0], shirt: PAL[i][1], long: i === 1 || i === 4 || i === 6 }); p.g.scale.setScalar(1.02); s.add(p.g); return p; });
    const J = s.J = { arrows: w(3, 'arrows', -.3), nb: w(6, '2', -.1), one: w(6, '1', -.1), l2: w(7, '2', -.1), l3: w(7, '3#2', -.1), l4: w(7, '4#2', -.1), sit: w(7, 'sit', -.1), five: w(8, 'Number', -.1), like: w(8, 'likes'), sq: w(8, 'sit', -.2), out2: w(8, '2', -.3), out3: w(8, '3', -.55), back5: s.u[8].s - .1,
      gone: w(10, 'only', -.2), pair: w(10, '0', -.3), chain: w(10, 'chain', -.2), no: w(11, 'nobody'), just: w(11, 'just'), swap: s.u[11].s - .35, home: w(13, 'home', -.9) };
    J.gst = s.u[13].s - .25;
    const h = i => [HOME[i][0], 0, HOME[i][1]];
    // the loop takes 3 seats: 3 at the back, 4 front right, 2 front left
    const K = s.K = N(8, i => [[0, h(i)]]);
    K[3].push([J.sit, seat(270), 1.0], [J.gone, h(3), .9], [J.swap, seat(270), .9]);
    K[4].push([J.sit + .15, seat(30), 1.0], [J.sq, seat(0), .7], [J.out3, seat(90), .7], [J.back5, seat(30), .7], [J.gone, h(4), .9], [J.swap + .1, seat(30), .9]);
    K[2].push([J.sit + .3, seat(150), 1.0], [J.sq, seat(180), .7], [J.back5, seat(150), .7], [J.gone, h(2), .9], [J.swap + .2, seat(150), .9]);
    K[5].push([J.sq, seat(90), .9], [J.out3, seat(0), .7], [J.back5, h(5), .9]);
    K[0].push([J.pair, seat(150), .9], [J.swap, h(0), .9]); K[1].push([J.pair + .15, seat(30), .9], [J.swap + .1, h(1), .9]);
    K[7].push([J.home, [SOFA[0] - 3, 0, 1.0], .7], [J.home + .7, [SOFA[0], -.05, SOFA[1] - .02], .6]);
    // arrows lying flat: a bar and a point, in a bright and a dull version
    const arrow = () => { const make = c => { const bar = B(1, .045, .16, c, .5, 0, 0), tip = poly([[0, -.27], [.36, 0], [0, .27]], .05, c, 0, 0, 0); tip.rotation.x = -PI / 2; const g = G(bar, tip); g.bar = bar; g.tip = tip; return g; }; const set = [make(K_), make('#1f9e3c'), make(RD), make('#c9a98a')]; const o = G(...set); s.add(o); return { o, set }; };
    const AR = N(8, () => arrow());
    s.PP = PP;
    intro(s, sign_('MAN GROUP', 'The fussy round table #181'), 0, 3.7, 2.2);
    const wide = () => cam(.1, .35, 126, 63, -.55);
    orbit(s, [[{ t: 0 }, { at: [0, 3.7, 2.2], h: 5.84, el: 8 }, 0], [{ t: .95 }, wide(), 1.7], [{ t: J.gst }, cam(SOFA[0], .75, 285, 8, SOFA[1]), .7]], .1);
    s.sfx.push({ n: 'pop', t: w(2, '8'), g: .5 }, { n: 'swish', t: J.arrows, g: .5 }, ...[J.l2, J.l3, J.l4].map(t => ({ n: 'ding', t, g: .3 })), { n: 'slide', t: J.sit, g: .4 }, { n: 'slide', t: J.sq, g: .4 }, { n: 'wrong', t: J.out2 + .5, g: .4 }, { n: 'slide', t: J.out3, g: .4 }, { n: 'wrong', t: J.out3 + .7, g: .35 }, { n: 'slide', t: J.pair, g: .4 }, { n: 'wrong', t: J.no, g: .4 }, { n: 'slide', t: J.swap, g: .4 }, { n: 'swoop', t: J.gst, g: .5 });
    return t => {
      // who is bright
      const litAt = i => { if (t < s.u[5].s - .1) return true; if (t < J.l2 - .4) return i === 3 || i === 4 || i === 2 ? false : false; if (t < J.five) return i >= 2 && i <= 4; if (t < J.back5 + .5) return i >= 2 && i <= 5; if (t < J.gone) return i >= 2 && i <= 4; if (t < J.swap) return i < 2; if (t < s.u[12].s) return i < 5; if (t < J.gst) return t >= w(13, '5', -.2) ? !(i >= 2 && i <= 4) : i >= 2 && i <= 4; return i === 7; };
      const pos = PP.map((p, i) => { const [q, mv] = walk(K[i], t); p.g.position.set(q[0], q[1] + (mv ? .07 * abs(sin(t * 11 + i)) : 0), q[2]); p.lit(t < s.u[5].s ? true : litAt(i)); p.talk(i === 7 ? mouth(s, 'u', t) : 0); p.g.visible = t > w(2, '8', -.3) + i * .05 || t < 2.3; return q; });
      PP[7].g.rotation.z = t > J.gst ? .03 * sin(t * 2) : 0;
      AR.forEach((a, i) => {
        const j = FAV[i], A = pos[i], Bp = pos[j], on_ = t >= J.arrows + i * .05 && !(t > J.gst);
        const atT = p => Math.hypot(p[0] - TX, p[2]) < SR + .2;
        let ax = A[0], az = A[2], bx = Bp[0], bz = Bp[2], y = .03, cut = .34;
        if (atT(A) && atT(Bp)) { const k_ = .66; ax = TX + (ax - TX) * k_; az *= k_; bx = TX + (bx - TX) * k_; bz *= k_; y = TH + .07; cut = .1; }
        if (j !== 1 && i !== 1 && atT(A) !== atT(Bp)) { a.o.visible = false; return; }
        if (FAV[j] === i) { const nx = -(bz - az), nz = bx - ax, L_ = Math.hypot(nx, nz) || 1, off = y > TH ? .14 : .2; ax += nx / L_ * off; bx += nx / L_ * off; az += nz / L_ * off; bz += nz / L_ * off; }
        const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), len = Math.max(.01, L - cut * 2) * eio((t - J.arrows - i * .05) / .4);
        a.o.visible = on_ && L > cut * 2 && !(atT(A) !== atT(Bp)); a.o.position.set(ax + dx / (L || 1) * cut, y, az + dz / (L || 1) * cut); a.o.rotation.y = -Math.atan2(dz, dx);
        // colour: 0 black, 1 green, 2 red, 3 faded
        let c = 0;
        if (t >= s.u[5].s - .1 && t < J.l2 - .1) c = 3;
        else if (t >= J.l2 - .1 && t < J.five) c = (i === 2 && t >= J.l2) || (i === 3 && t >= J.l3) || (i === 4 && t >= J.l4) ? 1 : 3;
        else if (t >= J.five && t < J.back5) { c = i >= 2 && i <= 4 ? 1 : i === 5 && t >= J.like ? 0 : 3; if (i === 4 && t >= J.sq + .7 && t < J.out3) c = 2; if (i === 3 && t >= J.out3 + .6) c = 2; }
        else if (t >= J.back5 && t < J.gone) c = i >= 2 && i <= 4 ? 1 : 3;
        else if (t >= J.gone && t < J.swap) c = i < 2 ? 1 : t >= J.no ? 0 : 3;
        else if (t >= J.swap) c = i >= 2 && i <= 4 ? 1 : i < 2 && t < s.u[12].s ? 0 : 3;
        a.set.forEach((m, n) => { m.visible = n === c; m.bar.scale.x = Math.max(.01, len - .32); m.bar.position.x = Math.max(.01, len - .32) / 2; m.tip.position.x = Math.max(0, len - .36); });
      });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, PP = s.PP; const near = 1 - cl((t - J.gst) / .3); if (near <= 0 || t < 2.3) return;
    const head = (i, up = 0) => { const p = PP[i].g.position; return P([p.x, p.y + PP[i].hy * 1.02 + .62 + up, p.z]); };
    if (past('2@8')) N(8, i => { const h = head(i), lit = !(past(6) && t < J.gst) || true; if (h[0] < 1040 && h[0] > 40) k.disc(String(i), h[0], h[1], 33, WH, { k: cl((t - at('2@8') - i * .08) / .25), tc: K_, a: near }); });
    // two neighbours, one of them is enough
    if (t > J.nb - .1 && t < s.u[6].s - .1) { const ring = (p, c, dash) => k.pts(N(33, j => P([p[0] + .42 * cos(TAU * j / 32), TH * .1, p[2] + .42 * sin(TAU * j / 32)])), c, 11, { dash });
      const me = seat(270), a = seat(205, 1.12), b = seat(335, 1.12); ring(me, 'b'); const q = P(me); k.tag('you', [q[0], q[1] - 62], 'b', { z: 54 }); [a, b].forEach((p, n) => { const v = P(p), good = n === 1 && t > J.one; ring(p, good ? 'n' : 'r', [18, 14]); k.tag(good ? 'favourite' : n === 0 && t > J.one ? 'anyone' : '?', [v[0] + (n ? 24 : -24), v[1] - 76], good ? 'n' : 'w', { z: 48 }); }); if (t > J.one) { const v = P(b); k.tick(v[0], v[1], 26, 'n', on('6@1', .3)); } }
    const over = (str, c, q) => { if (q <= 0) return; const seated = t >= J.sit + .9 && t < J.gone || t >= J.swap + .9, p = seated ? P([1.0, 0, -.4]) : P([TX - .85, 0, -2.55]); k.tag(str, [seated ? p[0] : 215, p[1]], c, { k: q, z: 58, a: near }); };
    if (past('7@loop') && t < J.sit) over('a loop!', 'n', on('7@loop', .3));
    if (past('7@happy') && t < J.five) over('all happy', 'n', on('7@happy', .3));
    // the squeeze
    const cross = (i, q) => { const a = PP[i].g.position, b = PP[FAV[i]].g.position, p = P([TX + ((a.x + b.x) / 2 - TX) * .66, TH + .12, (a.z + b.z) / 2 * .66]); k.cross(p[0] + 34, p[1] - 6, 24, 'r', q, 14); };
    if (t > J.sq + .75 && t < J.out3) { cross(4, cl((t - J.sq - .75) / .3)); over('4 lost 2', 'r', cl((t - J.sq - .75) / .3)); }
    if (t > J.out3 + .65 && t < J.back5) { cross(3, cl((t - J.out3 - .65) / .3)); over('3 lost 4', 'r', cl((t - J.out3 - .65) / .3)); }
    if (past("9@that's") && t < J.gone) over('3, and no more', 'g', on("9@that's", .3));
    // the pair, with room for a chain on each side
    if (t > J.chain && t < J.swap) [seat(225, 1.45), seat(315, 1.45)].forEach((p, n) => { const c = [p[0], .02, p[2]], v = P(c); k.pts(N(33, j => P([c[0] + .4 * cos(TAU * j / 32), c[1], c[2] + .4 * sin(TAU * j / 32)])), t > J.no ? 'r' : 'b', 10, { dash: [16, 13] }); if (t > J.no) k.cross(v[0], v[1], 28, 'r', on('11@nobody', .3), 14); else k.tag('?', [v[0], v[1]], 'b', { z: 58, plain: false, k: cl((t - J.chain - n * .15) / .25) }); });
    if (t > J.just && t < J.swap) over('just 2', 'b', cl((t - J.just) / .3));
    if (past('12@3') && !past('12@beats') && t < s.u[12].s) over('3', 'n', on('12@3', .3));
    if (past('12@2') && t < s.u[12].s) { const p = P([2.05, .9, HOME[0][1]]); k.tag('2', [p[0], p[1]], 'r', { k: on('12@2', .3), z: 56 }); const q = P([1.0, 0, -.4]); k.tag('3 > 2', [q[0], q[1]], 'g', { k: on('12@beats', .3), z: 70 }); }
    if (past('13@3') && t < J.gst) over('3 sit', 'n', on('13@3', .3));
    if (past('13@5') && t < J.gst) { const p = P([1.0, 0, .75]); k.tag('5 stay home', [p[0], p[1]], 'b', { k: on('13@5', .3), z: 60, a: near }); }
  },
});

// ------------------------------------------------------------------ 286 · sorting the queue. Nine stretchers side by side, the front on the left, three painted parts of the floor
const SP = .98, sx = i => (i - 4) * SP + (Math.floor(i / 3) - 1) * .16, COL = { R: '#ef3329', Y: '#ffd92e', G: '#2fbf4a' }, Q286 = 'RGYRYGGRY';
const stretcher = (c, i) => { const make = (fn) => G(...[-1, 1].map(q => B(.06, .06, 2.3, fn('#9aa0b4'), q * .37, .34, 0)), ...[-1, 1].flatMap(q => [-1, 1].map(r => B(.07, .34, .07, fn('#6a7086'), q * .37, 0, r * .8))), B(.76, .08, 1.85, fn('#e9e4d4'), 0, .34, 0), R(.56, .14, .34, fn(WH), 0, .42, -.72, .07), S(.25, fn(SKIN[(i * 3) % 5]), 0, .68, -.66, 2), S(.26, fn(HAIR[(i * 2 + 1) % 5]), 0, .73, -.75, 2).sc(1.02, .9, .9), R(.72, .3, 1.28, fn(c), 0, .4, .27, .13), B(.73, .07, .14, fn(shade(c, 1.2)), 0, .64, -.32));
  const a = make(x => x), b = make(x => fade(x, .66, '#8a8aa0')), eyes = G(...[-1, 1].map(q => S(.035, K_, q * .09, .93, -.6, 1))); b.visible = false; const g = G(a, b, eyes); g.lit = v => { a.visible = v; b.visible = !v; }; return g; };
F.QQ286 = lesson({
  skin, n: 16, ask: 4, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: { ...LOOK, bgt: [.45, .78, .90], bgb: [.80, .94, .98] }, post: comic, music: 'quirky*.55', cy: [860, 960, 630], y0: 946, rowZ: 50, rowH: 62, chipZ: 42,
  facts: [['2@9', '', '9 people', 'b'], ['2@left', '', 'front = left', 'g'], ['2@back', '', 'red, yellow, green', 'r']],
  work: [['10@2', 'swap 1 fixes {n|2}'], ['11@Swap', 'swap 2 fixes {n|2}'], ['12@part#2', 'swap 3 fixes {n|2}'], ['13@6', '{r|6} wrong, {n|2} a swap at most']], answer: ['14@3', '3 swaps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 30, '#c7cbd8', 0, -1, -3), ...N(20, i => B(.03, .012, 24, '#a9aec0', -15 + i * 1.6, 0, -3)), B(60, 20, .3, '#6fa9c4', 0, -2, -5.6), B(60, .5, .36, WH, 0, 1.2, -5.55));
    const ZC = ['#f08078', '#f7df6a', '#7fd28a']; const zones = N(3, z => { const o = G(B(2.92, .03, 4.1, ZC[z], 0, 0, 0)); o.position.set(sx(z * 3 + 1), 0, 0); s.add(o); return o; });
    const ST = N(9, i => { const o = stretcher(COL[Q286[i]], i); o.scale.z = 1.45; s.add(o); return o; });
    // him: in a plastic chair beside the end of the row, where she is
    const man = person({ sk: SKIN[1], hair: HAIR[1], shirt: '#8a6fd0' }); man.g.position.set(6.25, .1, .2); s.add(man.g);
    s.add(G(R(1.0, .1, .85, '#ff8a1f', 0, .5, 0, .04), R(1.0, .95, .1, '#ff8a1f', 0, .55, -.45, .04), ...[-1, 1].flatMap(q => [-1, 1].map(r => B(.09, .52, .09, '#d96a10', q * .42, 0, r * .34)))).at(6.25, 0, .15));
    s.add(G(C(.13, .1, .24, WH, 0, 0, 0, 14), C(.14, .14, .04, '#7a4a24', 0, .22, 0, 14)).at(6.62, .62, .65));
    const J = s.J = { r: w(2, 'reds'), y: w(2, 'yellows'), g: w(2, 'greens'), show: w(3, 'swap', -.1), r6: w(6, 'reds'), y6: w(6, 'yellows'), g6: w(6, 'greens'), wrong: w(7, 'wrong', -.2), alone: w(7, 'Leave'), g8: w(8, 'green', -.1), y8: w(8, 'yellow', -.1), a1: w(10, 'green', -.1), a2: w(10, 'this#2', -.1), sw1: w(10, 'swap', -.1), b1: w(11, 'yellow', -.1), b2: w(11, 'red#2', -.1), sw2: w(11, 'Swap', -.1), c1: w(12, 'green', -.1), c2: w(12, 'yellow#2', -.1), sw3: s.u[11].e - .55 };
    J.gst = s.u[14].s - .7;
    const SW = [[1, 7, J.sw1], [2, 3, J.sw2], [5, 8, J.sw3]]; s.SW = SW;
    s.slot = (i, t) => { let v = i, x = sx(i), y = 0, z = 0; for (const [a, b, t0] of SW) { if (t < t0 || (v !== a && v !== b)) continue; const to = v === a ? b : a, q = cl((t - t0) / 1.0), e = eio(q), h = sin(PI * q); x = lerp(sx(v), sx(to), e); y = h * (v === a ? 1.15 : .55); z = h * (v === a ? 1.2 : -1.0); v = to; } return [x, y, z, v]; };
    intro(s, sign_('BLACKROCK', 'Sorting the queue #286'), 0, 3.7, 2.4);
    const wide = () => cam(0, .3, 112, 60, -.1);
    orbit(s, [[{ t: 0 }, { at: [0, 3.7, 2.4], h: 5.84, el: 8 }, 0], [{ t: .95 }, wide(), 1.7], [{ t: J.gst }, cam(5.85, .95, 300, 14, .2), 1.1]], .08);
    s.sfx.push(...[J.r, J.y, J.g].map(t => ({ n: 'pop', t, g: .5 })), { n: 'swish', t: J.show, g: .4 }, ...SW.map(x => ({ n: 'whoosh', t: x[2], g: .5 })), ...SW.map(x => ({ n: 'ding', t: x[2] + 1.0, g: .4 })), { n: 'swoop', t: J.gst, g: .5 });
    s.zk = t => [0, 1, 2].map(z => { const a = [J.r, J.y, J.g][z], b = [J.r6, J.y6, J.g6][z]; return cl((t - a) / .25) * (1 - cl((t - a - .9) / .3)) + (t >= b ? cl((t - b) / .25) * (1 - cl((t - b - 1.6) / .3)) : 0); });
    return t => {
      zones.forEach((o, z) => { o.scale.z = 1 + .12 * s.zk(t)[z]; o.visible = t > [J.r, J.y, J.g][z] - .1 || t > s.u[1].e; });
      ST.forEach((o, i) => { const [x, y, z, v] = s.slot(i, t); const lift = t >= J.show && t < s.u[2].e && (i === 3 || i === 8) ? .45 * sin(PI * cl((t - J.show) / (s.u[2].e - J.show))) : 0; o.position.set(x, y + lift, z);
        let lit = true;
        if (t >= J.alone && t < J.g8) lit = !(i === 0 || i === 4 || i === 6);
        else if (t >= J.g8 && t < s.u[8].s) lit = i === 1 || (i === 2 && t >= J.y8);
        else if (t >= s.u[8].s && t < J.a1) lit = !(i === 0 || i === 4 || i === 6);
        else if (t >= J.a1 && t < s.u[10].s) lit = i === 1 || (i === 7 && t >= J.a2);
        else if (t >= s.u[10].s && t < s.u[11].s) lit = i === 2 || (i === 3 && t >= J.b2);
        else if (t >= s.u[11].s && t < s.u[12].s) lit = i === 5 || i === 8 || t < J.c1 && false;
        else if (t >= s.u[12].s && t < s.u[13].s) lit = !(i === 0 || i === 4 || i === 6);
        o.lit(lit); });
      man.talk(mouth(s, 'e', t)); man.g.rotation.z = t > J.gst ? .025 * sin(t * 2.2) : 0;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .3); if (near <= 0 || t < 2.3) return;
    const top = (i, up = 0) => { const [x, y, z] = s.slot(i, t); return P([x, .8 + y + up, z - 1.65]); };
    // the front end
    if (past('2@front')) { const a = P([sx(0) - .35, .1, -2.3]), y = a[1] - 75; const al = near * (1 - cl((t - at(13) + .3) / .3)); k.arrow(a[0] + 190, y - 30, a[0] - 5, y - 30, 'g', 15, { k: on('2@front', .4), h: 40, a: al }); k.tag('FRONT', [a[0] + 290, y - 30], 'g', { k: on('2@left', .3), z: 56, a: al }); }
    const names = ['REDS', 'YELLOWS', 'GREENS'], zc = ['r', 'g', 'n'], tz = [at('2@reds'), at('2@yellows'), at('2@greens')], tz6 = [at('6@reds'), at('6@yellows'), at('6@greens')];
    if (t < J.wrong || (t > J.gst - 9 && past('12@part#2'))) N(3, z => { if (t < tz[z]) return; const p = P([sx(z * 3 + 1), 0, 2.25]); k.tag((past(6) && !past(7) && t >= tz6[z] ? '3 ' : '') + names[z], [p[0], p[1] + 26], zc[z], { k: cl((t - tz[z]) / .3), z: 50, a: near }); });
    else N(3, z => { const p = P([sx(z * 3 + 1), 0, 2.25]); k.tag(names[z], [p[0], p[1] + 26], zc[z], { z: 44, a: near * .9 }); });
    // one go: any two change places
    const link = (i, j, q, c, str, lift = 130) => { if (q <= 0) return; const a = top(i), b = top(j), y = Math.min(a[1], b[1]) - lift, pts = N(31, n => { const u = n / 30; return [lerp(a[0], b[0], u), lerp(a[1] - 20, b[1] - 20, u) - (lift - 20) * sin(PI * u)]; }); k.pts(pts.slice(0, Math.max(2, Math.round(31 * cl(q)))), c, 11, { a: near }); if (q >= 1) { k.arrow(pts[3][0], pts[3][1], pts[0][0], pts[0][1] + 4, c, 11, { a: near, h: 30 }); k.arrow(pts[27][0], pts[27][1], pts[30][0], pts[30][1] + 4, c, 11, { a: near, h: 30 }); if (str) k.tag(str, [(a[0] + b[0]) / 2, y - 28], c, { z: 54, a: near }); } };
    if (t >= J.show && t < s.u[2].e) link(3, 8, on('3@swap', .4), 'b', 'swap any 2', 90);
    const mark = (i, ok, q) => { if (q <= 0) return; const p = top(i, .1); k.disc('', p[0], p[1] - 30, 32, ok ? GN : RD, { k: q, a: near }); if (q > .6) { if (ok) k.tick(p[0], p[1] - 30, 17, 'w', 1, 9); else k.cross(p[0], p[1] - 30, 13, 'w', 1, 9); } };
    // the ones already right
    if (past('7@Leave') && t < J.a1) [0, 4, 6].forEach(i => mark(i, true, cl((t - J.alone - i * .05) / .25)));
    if (t >= J.g8 && t < s.u[8].s) { mark(1, false, cl((t - J.g8) / .25)); mark(2, false, cl((t - J.y8) / .25)); }
    if (past('9@2') && t < J.a1) { const p = P([0, .1, -2.3]); k.tag('best swap: fixes 2', [730, p[1] - 82], 'n', { k: on('9@2', .3), z: 60 }); }
    // the three swaps
    const pair = (a, b, t1, t2, sw, end) => { if (t < t1 || t >= end) return; const done = t > sw + 1.0; if (!done) { if (t < sw) { mark(a, false, cl((t - t1) / .25)); mark(b, false, cl((t - t2) / .25)); if (t > t2) link(a, b, cl((t - t2) / .4), 'b', null); } } else { mark(a, true, cl((t - sw - 1) / .25)); mark(b, true, cl((t - sw - 1.1) / .25)); } };
    pair(1, 7, J.a1, J.a2, J.sw1, s.u[10].s); pair(2, 3, J.b1, J.b2, J.sw2, s.u[11].s); pair(5, 8, J.c1, J.c2, J.sw3, s.u[12].s);
    // six wrong, three pairs
    if (past(13) && t < J.gst) { [[1, 7, 80], [2, 3, 45], [5, 8, 62]].forEach(([a, b, l], n) => { link(a, b, cl((t - at('13@swap') - n * .25) / .4), ['b', 'r', 'n'][n], String(n + 1), l); }); }
  },
});

// ------------------------------------------------------------------ 448 · shuffling the queue. Six people, the front at the hatch on the left, a lane in front to walk round to the back
const QX = j => (j - 2.3) * 1.16, LN = 1.55, NM = 'ABCDEF', PQ = [['#6b3d1e', '#ff8a1f'], ['#e0b040', '#37b6ff'], ['#15121a', '#3ccf4e'], ['#b5522a', '#ff5fa2'], ['#2a1c14', '#c065e8'], ['#d8702a', '#22b7a5']];
F.QQ448 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Brainteasers'], mood: 'day', look: { ...LOOK, bgt: [.55, .40, .85], bgb: [.95, .78, .95] }, post: comic, music: 'funk*.55', cy: [860, 960, 630], y0: 946, rowZ: 50, rowH: 62, chipZ: 42,
  facts: [['2@6', '', '6 people', 'b'], ['2@2', '', 'first 2 can move', 'g'], ['3@many', '', 'as often as you like', 'n']],
  work: [['6@6', 'front one only: {r|6} orders'], ['10@swapped', 'A B becomes {n|B A}'], ['11@swap', 'swap any 2 neighbours'], ['12@6', '6 × 5', '12@4', ' × 4', '12@3', ' × 3', '12@2', ' × 2']], answer: ['13@720', 'all 720 orders'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 30, '#8a86a8', 0, -1, -3), B(60, .012, 1.5, '#d8d4ea', 0, 0, 0), B(60, 20, .3, '#4a3a8a', 0, -2, -5.2), ...N(14, i => B(.7, .5, .06, i % 3 ? '#ffd92e' : '#8a7ac8', -10 + i * 1.6, 1.7 + (i % 2) * .7, -5.0)));
    // the hatch at the front of the queue
    s.add(G(R(1.3, 2.0, 1.1, '#ef3329', 0, 0, 0, .08), B(.1, .8, .8, '#15121a', .64, .75, 0), B(.3, .08, .95, WH, .74, .7, 0), ...N(5, i => B(1.5, .12, .25, i % 2 ? WH : '#ffd92e', 0, 2.0, -.5 + i * .25))).at(-4.2, 0, 0));
    const PP = N(6, i => { const p = person({ sk: SKIN[(i * 3 + 2) % 5], hair: PQ[i][0], shirt: PQ[i][1], long: i === 1 || i === 3 }); p.g.scale.setScalar(1.25); s.add(p.g); return p; });
    // ---- every move: at time t, d long, the new order; who = the one who walks round the outside
    const E = []; let O = [0, 1, 2, 3, 4, 5];
    const go = (t, who, d = .9) => { O = [...O.filter(i => i !== who), who]; E.push({ t, d, O, who }); }, perm = (t, to, d = .7) => { O = to; E.push({ t, d, O, who: null }); };
    const J = s.J = {};
    go(w(2, 'send', -.2), 1, 1.3); go(w(3, 'many', -.3), 0, 1.0); perm(s.u[3].s + .1, [0, 1, 2, 3, 4, 5], 1.0);
    const a6 = w(6, 'goes', -.3), b6 = s.u[5].e - .2, st = (b6 - a6) / 6; J.rr = N(6, i => a6 + i * st); J.rr.forEach(t => go(t, O[0], st * .97));
    J.a = w(8, 'A#2', -.2); J.b = w(8, 'B#2', -.2); go(J.a, 0, 1.1); go(Math.max(J.b, J.a + 1.15), 1, 1.1);
    J.back = s.u[8].s - .15; perm(J.back, [0, 1, 2, 3, 4, 5], 1.0);
    J.b9 = Math.max(w(9, 'B', -.3), J.back + 1.05); go(J.b9, 1, 1.1); J.a9 = Math.max(w(9, 'A', -.2), J.b9 + 1.15); go(J.a9, 0, 1.1);
    J.rest = w(10, 'send', -.1); [2, 3, 4, 5].forEach((i, n) => go(J.rest + n * .8, i, .8)); J.after = J.rest + 3.3;
    J.sw = [w(11, 'sort', -.2), w(11, 'One', -.2), w(11, 'time#1', -.1)];
    perm(J.sw[0], [1, 2, 0, 3, 4, 5]); perm(J.sw[1], [1, 2, 3, 0, 4, 5]); perm(Math.max(J.sw[2], J.sw[1] + .72), [2, 1, 3, 0, 4, 5]);
    J.all = w(13, 'all', -.3); perm(J.all, [3, 5, 1, 4, 2, 0], 1.0);
    s.E = E; J.gst = s.u[13].s - .6;
    s.at = t => { let prev = [0, 1, 2, 3, 4, 5], cur = null; for (const e of E) { if (t < e.t) break; if (cur) prev = cur.O; cur = e; } return { prev, cur, q: cur ? cl((t - cur.t) / cur.d) : 1 }; };
    s.pos = (i, t) => { const { prev, cur, q } = s.at(t); if (!cur) return [QX(i), 0, 0, 0]; const a = prev.indexOf(i), b = cur.O.indexOf(i), e = eio(q), mv = q > 0 && q < 1 && a !== b ? 1 : 0;
      if (cur.who === i) { const u = cl(q / .25), v = cl((q - .25) / .5), d = cl((q - .75) / .25); return [lerp(QX(a), QX(b), eio(v)), 0, LN * (eio(u) - eio(d)), mv]; }
      return [lerp(QX(a), QX(b), e), 0, cur.who == null && a !== b ? sin(PI * q) * (b > a ? .7 : -.7) : 0, mv]; };
    s.PP = PP;
    intro(s, sign_('FIVE RINGS', 'Shuffling the queue #448'), 0, 3.7, 2.4);
    const wide = () => cam(-.66, .6, 122, 45, .8);
    orbit(s, [[{ t: 0 }, { at: [0, 3.7, 2.4], h: 5.84, el: 8 }, 0], [{ t: .95 }, wide(), 1.7], [{ t: J.gst }, cam(QX(5), 1.2, 290, 8), 1.0]], .08);
    s.sfx.push(...E.map(e => ({ n: 'slide', t: e.t, g: .3 })), { n: 'ding', t: J.after, g: .4 }, { n: 'swoop', t: J.gst, g: .5 });
    return t => {
      PP.forEach((p, i) => { const [x, y, z, mv] = s.pos(i, t); p.g.position.set(x, y + (mv ? .09 * abs(sin(t * 12 + i)) : 0), z);
        let lit = true; if (t >= s.u[6].s - .2 && t < J.rest) lit = i < 2; if (t >= J.gst) lit = i === 0; p.lit(lit); p.talk(i === 0 ? mouth(s, 'b', t) : 0); });
      PP[0].g.rotation.z = t > J.gst ? .03 * sin(t * 2.3) : 0;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, PP = s.PP; const near = 1 - cl((t - J.gst) / .3); if (t < 2.3) return;
    if (t > J.gst + .8) { const p = PP[0].g.position, v = P([p.x + .8, 1.55, p.z]); k.disc('A', v[0], v[1], 52, WH, { tc: K_ }); }
    if (near <= 0) return;
    const head = (i, up = 0) => { const p = PP[i].g.position; return P([p.x, PP[i].hy * 1.25 + .72 + up, p.z]); };
    N(6, i => { const h = head(i); k.disc(NM[i], h[0], h[1], 34, i < 2 && past(7) && t < J.rest ? YL : WH, { tc: K_, a: near }); });
    // the two ends
    if (past('2@queue') && !(past(12) && t < J.all)) { const y = P([0, 2.55, 0])[1]; k.tag('FRONT', [P([-4.2, 0, 0])[0] + 20, y - 62], 'g', { k: on('2@queue', .3), z: 52, a: near }); k.tag('BACK', [P([QX(5), 0, 0])[0], y - 62], 'w', { k: on('2@queue', .3), z: 52, a: near }); }
    const over = (str, c, q, x = 540, row = 0) => { if (q <= 0) return; const y = P([0, 0, LN])[1]; k.tag(str, [x, y + 92 + row * 68], c, { k: q, z: 52, a: near }); };
    const ring2 = (q, c = 'g') => { const a = head(0), b = head(1); if (q <= 0) return; [0, 1].forEach(i => { const p = PP[i].g.position; k.pts(N(33, j => P([p.x + .55 * cos(TAU * j / 32), .03, p.z + .55 * sin(TAU * j / 32)])), c, 10, { a: near }); }); };
    if (past('2@first') && t < J.after - 9e9 && false) ring2(1);
    if (past('2@2') && t < s.E[0].t) { ring2(on('2@2', .3)); over('either of these', 'g', on('2@2', .3), P([QX(.5), 0, 0])[0]); }
    if (past('2@back') && !past(3)) over('to the back', 'b', on('2@back', .3), 760);
    if (past('4@orders') && !past('6@Say')) over('which orders?', 'g', on('4@orders', .3));
    // front only: round and round
    if (past(6) && !past(7)) { const n = J.rr.filter(v => t >= v).length, { cur, q } = s.at(t), O = cur ? cur.O : [0, 1, 2, 3, 4, 5]; const shown = Math.min(6, Math.max(1, n)); over(n ? `order ${shown} of 6` : 'front one only', n === 6 && q >= 1 ? 'r' : 'b', on('6@first', .3)); if (past('6@6')) over('just 6 orders', 'r', on('6@6', .3), 540, 1); }
    if (past('7@change') && !past(8)) { ring2(1); over('2 to pick from?', 'g', on('7@change', .3)); }
    // the two ways
    if (past('8@A#2') && t < J.back) { over('A, then B', 'b', on('8@A#2', .3), 330); if (past('8@same')) over('A B  stays  A B', 'n', on('8@same', .3), 770); }
    if (past('9@first') && t < J.rest) { over('B, then A', 'r', on('9@first', .3), 330); if (past('9@swapped')) over('now it is B A', 'n', on('9@swapped', .3), 770); }
    if (past('10@send') && !past('10@before')) over('everybody else, one by one', 'b', on('10@send', .3));
    if (past('10@before') && !past(11)) { const q = on('10@before', .3); over('before: A B C D E F', 'w', q); over('now: B A C D E F', 'n', on('10@those', .3), 540, 1); }
    if (past('11@next') && !past(12)) { if (t < J.sw[0]) { ring2(1, 'n'); over('any 2 neighbours', 'n', on('11@next', .3)); } else over('any order you want', 'n', on('11@sort', .3)); }
    // how many choices for each place
    if (past(12) && t < J.all) { over('choices for each place', 'w', on('12@every', .3)); ['6', '5', '4', '3', '2'].forEach((v, n) => { const p = [P([QX(n), 0, 0])[0], head(0)[1] - 66]; k.disc(v, p[0], p[1], 40, YL, { k: on('12@' + v, .25), tc: K_ }); if (n < 4 && past('12@' + ['5', '4', '3', '2'][n])) k.tag('×', [(p[0] + P([QX(n + 1), 0, 0])[0]) / 2, p[1]], 'w', { z: 40, plain: true }); }); }
    if (past('13@720') && t < J.gst) over('720 orders!', 'g', on('13@720', .3));
  },
});

// ------------------------------------------------------------------ 297 · the tiny car park. 2 rows of 3 bays seen from above, the top row at the back. A sign on the ground shows the goal
const BX_ = c => (c - 1) * 1.55, BZ = r => r ? 1.1 : -1.1, bay = b => [BX_(b % 3), 0, BZ(Math.floor(b / 3))], CC = [null, '#ef3329', '#37b6ff', '#3ccf4e', '#ff8a1f', '#c065e8'], START = [4, 1, 2, 5, 0, 3];
const car = c => { const wheel = (x, z) => B(.16, .3, .36, K_, x, 0, z); const lamps = [-1, 1].map(q => S(.09, '#fff7c0', q * .33, .34, -.86, 1)); const glow = G(...[-1, 1].flatMap(q => [-.9, .9].map(z => S(.19, '#ffe23a!', q * .36, .36, z, 1)))); glow.visible = false;
  const g = G(wheel(-.52, -.52), wheel(.52, -.52), wheel(-.52, .52), wheel(.52, .52), R(1.06, .34, 1.72, c, 0, .14, 0, .14), R(.94, .3, .92, c, 0, .46, .14, .13), B(.8, .2, .06, '#bfe6ff', 0, .5, -.34), B(.8, .2, .06, '#bfe6ff', 0, .5, .61), lamps, glow); g.glow = glow; return g; };
F.QQ297 = lesson({
  skin, n: 15, ask: 5, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: { ...LOOK, bgt: [.40, .80, .55], bgb: [.82, .96, .78] }, post: comic, music: 'lofi*.55', cy: [860, 960, 640], y0: 946, rowZ: 50, rowH: 62, chipZ: 42,
  facts: [['2@6', '', '6 spaces', 'b'], ['2@5', '', '5 cars', 'g'], ['3@diagonally', '', 'no diagonals', 'r']],
  work: [['8@5#2', 'all 5 wrong: {r|at least 5}'], ['10@first', 'first: {g|5}'], ['11@comes', 'then {b|4}', '11@1', ', {b|1}', '11@2', ', {b|2}'], ['12@goes', 'last: {b|3}']], answer: ['13@5', '5 moves'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 40, '#59b866', 0, -1, -4), B(5.0, .03, 4.6, '#5d6072', 0, 0, 0), ...N(4, i => B(.07, .02, 4.4, WH, BX_(0) - .775 + i * 1.55, .03, 0)), ...[-2.2, 0, 2.2].map(z => B(4.72, .02, .07, WH, 0, .03, z)));
    s.add(...[[-6.5, -3], [-3.6, -4.2], [2.4, -4.4], [6.8, -3.4]].map(([x, z]) => G(C(.14, .18, .7, '#7a4a24', 0, 0, 0, 8), S(.75, '#2f8f46', 0, 1.2, 0, 1)).at(x, 0, z)));
    const gap = G(B(1.4, .02, 2.05, YL, 0, 0, 0)); s.add(gap);
    const CARS = N(5, i => { const o = car(CC[i + 1]); s.add(o); return o; });
    // the goal, painted on a board lying beside the car park
    s.add(B(2.75, .06, 2.5, K_, 4.3, 0, .0), B(2.6, .07, 2.35, WH, 4.3, 0, 0));
    // the man with the keys
    const man = person({ sk: SKIN[3], hair: HAIR[4], shirt: '#4b6cf0' }); const him = G(man.g); s.add(him);
    const fob = G(R(.2, .3, .1, K_, 0, 0, 0, .05), S(.045, RD + '!', 0, .2, .07, 1), rod([.0, .3, 0], [0, .46, 0], .025, '#c9ccd4')); fob.position.set(.52, .55, .4); him.add(fob, rod([.32, .62, .05], [.52, .68, .4], .07, '#4b6cf0'));
    const J = s.J = { in: w(2, '5', -.2), one: w(2, '1'), rule: w(3, 'move', -.2), diag: w(3, 'diagonally', -.2), g: [w(4, '1'), w(4, '2'), w(4, '3'), w(4, '4'), w(4, '5'), w(4, 'gap')],
      dir: [w(7, '1'), w(7, '2'), w(7, '3'), w(7, '4'), w(7, '5')], five: w(8, '5'), gapq: w(10, 'gap'), only: w(10, 'Only'), mv: [w(10, 'first', -.3), w(11, 'comes', -.15), w(11, '1', -.1), w(11, '2', -.1), w(12, 'goes', -.15)], press: s.u[13].s };
    J.gst = s.u[13].s - .7;
    // the five moves: car, to which bay
    const MV = [[5, 4], [4, 3], [1, 0], [2, 1], [3, 2]].map(([c, b], n) => [c, b, J.mv[n]]); s.MV = MV;
    s.pos = (c, t) => { let b = START.indexOf(c), p = bay(b); for (const [cc, to, t0] of MV) if (cc === c && t >= t0) { const q = eio((t - t0) / .7); p = bay(b).map((v, i) => lerp(v, bay(to)[i], q)); b = to; } return p; };
    s.gapAt = t => { let g_ = 4, p = bay(4); for (const [c, to, t0] of MV) { if (t < t0) break; const from = g_; g_ = to; const q = eio((t - t0) / .7); p = bay(from).map((v, i) => lerp(v, bay(to)[i], q)); } return p; };
    intro(s, sign_('OPTIVER', 'The tiny car park #297'), 0, 3.8, 2.6);
    const wide = () => cam(1.35, .1, 118, 66);
    orbit(s, [[{ t: 0 }, { at: [0, 3.8, 2.6], h: 5.84, el: 8 }, 0], [{ t: .95 }, wide(), 1.7], [{ t: J.gst }, cam(-.75, 1.0, 285, 11, 3.0), 1.0]], .06);
    s.sfx.push({ n: 'pop', t: J.in, g: .5 }, ...J.g.slice(0, 5).map(t => ({ n: 'pop', t, g: .35 })), ...J.dir.map(t => ({ n: 'swish', t, g: .35 })), ...MV.map(m => ({ n: 'engine', t: m[2], g: .25 })), ...MV.map(m => ({ n: 'click', t: m[2] + .7, g: .7 })), { n: 'swoop', t: J.gst, g: .5 }, { n: 'beep', t: J.press + .2, g: .4 }, { n: 'beep', t: J.press + .7, g: .4 });
    return t => {
      CARS.forEach((o, i) => { const [x, , z] = s.pos(i + 1, t); const drop = 1 - cl((t - J.in - i * .08) / .35); o.position.set(x, 4 * drop * drop, z); o.visible = t > J.in + i * .08 - .02; o.glow.visible = t > J.press && ((t - J.press) % .6) < .35; });
      const [gx, , gz] = s.gapAt(t); gap.position.set(gx, .02, gz); gap.visible = t > J.one && t < J.gst;
      const c = eio((t - J.gst) / .7); him.position.set(lerp(-6, -1.15, c), c < 1 ? .09 * abs(sin(t * 12)) : 0, 3.5); him.visible = t > J.gst; man.talk(mouth(s, 'f', t)); man.g.rotation.z = c >= 1 ? .03 * sin(t * 2.2) : 0;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .3); if (near <= 0 || t < 2.3) return;
    const roof = c => { const [x, , z] = s.pos(c, t); return P([x, .8, z + .14]); }, floor = b => P([bay(b)[0], .1, bay(b)[2]]);
    // which car is being talked about
    const active = t >= J.dir[0] && t < s.u[6].e ? J.dir.filter(v => t >= v).length : t >= J.mv[0] - .1 && t < s.u[11].e ? s.MV.filter(m => t >= m[2] - .1).pop()?.[0] : null;
    N(5, i => { const c = i + 1; if (t < J.in + i * .08 + .3) return; const p = roof(c); k.disc(String(c), p[0], p[1], active === c ? 50 : 40, active === c ? YL : WH, { tc: K_, a: near * (active && active !== c ? .6 : 1) }); });
    // six spaces, one empty
    if (past('2@6') && !past('2@5')) N(6, b => { const p = floor(b); k.disc(String(b + 1), p[0], p[1], 40, BL, { tc: WH, k: cl((t - at('2@6') - b * .09) / .2) }); });
    if (past('2@empty') && !past(3)) { const p = floor(4); k.tag('empty', [p[0], p[1]], 'g', { k: on('2@empty', .3), z: 52 }); }
    // into the gap: next to it yes, diagonal no
    const into = (from, ok, q) => { if (q <= 0) return; const a = floor(from), b = floor(4), dx = b[0] - a[0], dy = b[1] - a[1], x0 = a[0] + dx * .28, y0 = a[1] + dy * .28, x1 = a[0] + dx * .74, y1 = a[1] + dy * .74; k.arrow(x0, y0, x1, y1, ok ? 'n' : 'r', 15, { k: q, h: 36, dash: ok ? null : [20, 14] }); if (!ok) k.cross((x0 + x1) / 2, (y0 + y1) / 2, 26, 'r', cl(q * 2 - 1), 14); };
    if (past('3@move') && !past(4)) { const q = on('3@next', .4); [3, 5, 1].forEach(b => into(b, true, q)); [0, 2].forEach(b => into(b, false, on('3@diagonally', .4))); }
    // the goal
    const gp = (c, r) => P([4.3 + (c - 1) * .8, .09, (r ? .62 : -.36)]);
    { const h = P([4.3, .09, -.98]); k.tag('GOAL', [h[0], h[1] - 4], 'g', { z: 46, a: near }); N(6, i => { const c = i % 3, r = Math.floor(i / 3), t0 = J.g[i]; if (t < t0) return; const p = gp(c, r), q = cl((t - t0) / .25); if (i < 5) k.disc(String(i + 1), p[0], p[1], 36, CC[i + 1], { tc: WH, k: q, a: near }); else k.pts(N(33, j => [p[0] + 34 * cos(TAU * j / 32), p[1] + 34 * sin(TAU * j / 32)]), K_, 7, { dash: [12, 10], a: near }); }); }
    // where each one has to go
    if (past('7@1') && t < J.gapq) { const D = [[-1, 0], [-1, 0], [0, -1], [0, 1], [1, 0]]; D.forEach(([dx, dy], i) => { const q = cl((t - J.dir[i]) / .3); if (q <= 0) return; const p = roof(i + 1), dim = t < s.u[6].e && active !== i + 1 ? .55 : 1; k.arrow(p[0] + dx * 52, p[1] + dy * 52, p[0] + dx * 118, p[1] + dy * 118, 'g', 16, { k: q, h: 38, a: dim * near }); }); }
    const left = (str, c, q, y = 0) => { if (q <= 0) return; const p = P([4.3, .1, 1.55]); k.tag(str, [p[0], p[1] + y], c, { k: q, z: 54, a: near }); };
    if (past('8@5') && !past(9)) left('5 wrong', 'r', on('8@5', .3));
    if (past('8@least') && !past(9)) left('5+ moves', 'g', on('8@least', .3), 90);
    if (past('9@exactly') && !past(10)) { left('only 5?', 'g', on('9@exactly', .3)); left('no waste', 'r', on('9@waste', .3), 90); }
    // who wants the gap
    if (past('10@gap') && t < J.mv[0]) { const q = on('10@gap', .4); if (t < J.only) [3, 5, 1].forEach(b => into(b, true, q)); else { into(3, true, 1); [5, 1].forEach(b => into(b, false, on('10@Only', .35))); } }
    // the moves, counted
    const n = s.MV.filter(m => t >= m[2] + .2).length; if (past('10@first') || n) left(`move ${n}`, n === 5 ? 'n' : 'w', 1);
    if (past('12@everybody') && !past(13)) left('all home!', 'n', on('12@everybody', .3), 90);
  },
});

export default F;
