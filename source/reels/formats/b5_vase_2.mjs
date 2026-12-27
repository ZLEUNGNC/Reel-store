// Greek vase, sixth batch (filter: vase). Works from brightness: near white = cream, mid grey = clay, near black = black. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, mouth, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.45, .9, .8], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', GR = '#8d857b', LT = '#a39a8f', CR = '#f8e8c6', RED = '#9c1c08';
const sign_ = (s, firm, title, y, z, fz = .12) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, y, z);
const word = (g, str, p, z, c, a = 1) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, p[0], p[1] + z * .04); g.restore(); };
const ring = (k, x, y, rx, ry, q = 1, lw = 10, c = 'r') => { if (q <= 0) return; k.pts(N(37, i => { const a = -PI / 2 + TAU * cl(q) * i / 36; return [x + rx * cos(a), y + ry * sin(a)]; }), c, lw, { casing: null }); };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? .001 : back(q); };
// an arrow from a to b on screen, leaving a gap at both ends
const link = (k, a, b, q, c = 'r', lw = 10, gap = .2, al = 1, dash) => { if (q <= 0 || al <= 0) return; k.arrow(lerp(a[0], b[0], gap), lerp(a[1], b[1], gap), lerp(a[0], b[0], 1 - gap), lerp(a[1], b[1], 1 - gap), c, lw, { k: q, a: al, h: 30, dash }); };
function slab(k, L, x, y, tx, ty, q, a, z = 46) { if (q <= 0 || a <= 0) return; const { g } = k, lh = z * 1.12; g.save(); g.globalAlpha *= a; g.translate(x, y); const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.scale(e, e); g.font = `${z}px Serif`; const w = Math.max(...L.map(l => g.measureText(l).width)) + 44, h = L.length * lh + 34; const box = o => { g.beginPath(); g.moveTo(-w / 2 - o, -h / 2 - o); g.lineTo(w / 2 + o, -h / 2 - o); g.lineTo(w / 2 + o, h / 2 + o); g.lineTo(22 + o, h / 2 + o); g.lineTo(tx - x, ty - y + o * 1.6); g.lineTo(-22 - o, h / 2 + o); g.lineTo(-w / 2 - o, h / 2 + o); g.closePath(); g.fill(); }; g.fillStyle = BK; box(6); g.fillStyle = CR; box(0); g.fillStyle = BK; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach((l, i) => g.fillText(l, 0, (i - (L.length - 1) / 2) * lh + 2)); g.restore(); }

// ------------------------------------------------------------------ 211 · a wedding. Men on the left ledges, women on the right, a red ribbon when he asks. Dashed = maybe
const MEN = ['BCDA', 'BCAD', 'BDAC', 'CBDA'], WOM = ['1342', '2431', '3214', '2143'], RY = i => (3 - i) * .8;
const bust = man => { const c = man ? BK : CM, d = man ? CM : BK; const o = G(B(.78, .08, .42, CM, 0, -.08, 0), B(.8, .025, .43, BK, 0, -.1, 0), poly([[-.24, 0], [.24, 0], [.19, .25], [.08, .3], [-.08, .3], [-.19, .25]], .16, c, 0, 0, 0), B(.4, .025, .02, d, 0, .05, .09), S(.135, CM, 0, .41, .02, 2)); if (man) o.add(S(.145, BK, 0, .46, -.04, 2), poly([[-.11, .4], [.11, .4], [.07, .3], [0, .26], [-.07, .3]], .05, BK, 0, 0, .14)); else o.add(S(.15, BK, 0, .44, -.06, 2), S(.085, BK, 0, .6, -.05, 2), ...[-1, 1].map(q => R(.055, .24, .08, BK, q * .13, .24, 0, .02)), T(.11, .014, CM, 0, .5, .02, 24).rx(PI / 2 - .25)); o.add(...[-1, 1].map(q => S(.018, BK, q * .048, .42, .153, 1))); return o; };
F.QQ211 = lesson({
  skin, n: 14, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'waltz*.45', cy: [790, 890, 632], y0: 990, rowH: 62,
  facts: [['2@4', '', '4 men', 'r'], ['2@4#2', '', '4 women', 'r'], ['3@nobody', '', 'nobody runs off', 's']],
  work: [['6@asks', 'men ask down their lists'], ['7@maybe', 'women keep the best: {r|maybe}'], ['8@next', 'a no? ask the next one'], ['10@already', 'he asked her: she said {r|no}']], answer: ['12@yes', 'yes, always'],
  cast: { u: ['s2 h:curly/black t:robe/white l:white f:brown beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 13: 'u:happy+hold', 14: 'u:smug+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -1.6, 0), B(12, 9, .2, '#7f776e', 0, -1.6, -1.2));
    for (const q of [-1, 1]) { s.add(C(.16, .18, 4.6, CM, q * 2.5, -1.5, -.6, 18), B(.55, .14, .5, BK, q * 2.5, 3.1, -.6)); for (let j = -2; j <= 2; j++) s.add(B(.02, 4.3, .02, BK, q * 2.5 + j * .06, -1.3, -.43)); }
    // the cake, on its table
    const tier = (r, y, h) => G(C(r, r, h, CM, 0, y, 0, 28), T(r, .025, BK, 0, y + .06, 0, 36).rx(PI / 2)); s.add(G(B(1.6, .09, .7, BK, 0, -.95, 0), ...[-1, 1].map(q => B(.1, .65, .1, BK, q * .65, -1.6, 0)), tier(.46, -.86, .24), tier(.32, -.62, .2), tier(.19, -.42, .17), S(.07, BK, 0, -.2, 0, 2)));
    const men = N(4, i => { const m = bust(true); s.add(m); return m; }), wom = N(4, i => { const m = bust(false); s.add(m); return m; });
    const a9 = s.u[8].s, d9 = s.u[8].e - a9;
    // every time somebody asks: man, woman, when he asks, when she answers, yes?, when she drops him
    const P_ = (m, f, t0, t1, yes, drop = 1e9) => ({ m, f, t0, t1, yes, drop });
    const t6 = w(6, 'asks'), mb = w(7, 'maybe'), no = w(7, 'no'), nx = w(8, 'next'), ch = w(8, 'change');
    s.E = [P_(0, 1, t6, no, 0), P_(1, 1, t6 + .12, mb, 1), P_(2, 1, t6 + .24, no + .12, 0), P_(3, 2, t6 + .36, mb + .12, 1, ch + .2), P_(0, 2, nx, ch, 1), P_(2, 3, nx + .2, nx + .7, 1, a9 + d9 * .62), P_(3, 1, a9, a9 + d9 * .22, 0), P_(3, 3, a9 + d9 * .42, a9 + d9 * .62, 1), P_(2, 0, a9 + d9 * .72, a9 + d9 * .92, 1)];
    s.J = { in: w(2, '4'), inw: w(2, '4#2'), list: w(2, 'list'), pair: w(3, 'pair'), run: w(3, "can't"), rather: w(3, 'rather'), back: w(4), ra: w(10, 'rather'), al: w(10, 'already'), down: w(10, 'turned'), more: w(10, 'liked'), never: w(11, 'never'), yes: w(12, 'yes') };
    const J = s.J; s.sfx.push(...N(8, i => ({ n: 'pop', t: (i < 4 ? J.in : J.inw) + (i % 4) * .08, g: .2 })), ...s.E.map(e => ({ n: 'swish', t: e.t0, g: .2 })), ...s.E.map(e => ({ n: e.yes ? 'ding' : 'thud', t: e.t1, g: .25 })), { n: 'bell', t: J.yes, g: .4 });
    // the two who'd run off step towards each other
    s.run = t => eio((t - J.rather) / .5) * (1 - eio((t - J.back + .3) / .4));
    const cake = G(C(.3, .3, .03, BK, 0, 0, 0, 26), C(.23, .23, .17, CM, 0, .03, 0, 24), T(.23, .022, BK, 0, .11, 0, 28).rx(PI / 2), C(.14, .14, .13, CM, 0, .2, 0, 20), S(.055, BK, 0, .37, 0, 2)).at(0, .68, .5); s.P.u.root.add(cake); const him = guest(s, 'u', { x: 540, y: 555, h: 215 });
    const k0 = sign_(s, 'PWC', 'Nobody runs off #211', 4.6, 1.4, .11), cam = (y, h) => ({ at: [0, y, 0], el: 2, h });
    orbit(s, [[{ t: 0 }, { at: [0, 4.6, 1.4], h: 6.04 }, 0], [{ t: .95 }, cam(1.3, 9.1), 1.75], ['4+-.6', cam(1.3, 9.2), 1]], .1);
    return t => { him(t); const r = s.run(t); men.forEach((m, i) => { m.position.set(-1.72 + (i === 2 ? 1.0 * r : 0), RY(i) - (i === 2 ? .4 * r : 0), i === 2 ? .3 * r : 0); m.scale.setScalar(pop(t, J.in + i * .08) * (1 + (i === 2 ? .2 * r : 0))); }); wom.forEach((m, i) => { m.position.set(1.72 - (i === 1 ? 1.0 * r : 0), RY(i) + (i === 1 ? .4 * r : 0), i === 1 ? .3 * r : 0); const shake = i === 1 && t > J.never && t < J.never + .9 ? .06 * sin((t - J.never) * 18) : 0; m.position.x += shake; m.scale.setScalar(pop(t, J.inw + i * .08) * (1 + (i === 1 ? .2 * r : 0))); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, r = s.run(t);
    const M = i => P([-1.72 + (i === 2 ? 1.0 * r : 0), RY(i) + .18 - (i === 2 ? .4 * r : 0), .2]), W_ = i => P([1.72 - (i === 1 ? 1.0 * r : 0), RY(i) + .18 + (i === 1 ? .4 * r : 0), .2]);
    const seg = (a, b, q, c, lw, al = 1, dash) => { if (q <= 0 || al <= 0) return; const x0 = lerp(a[0], b[0], .11), y0 = lerp(a[1], b[1], .11), x1 = lerp(a[0], b[0], .89), y1 = lerp(a[1], b[1], .89); k.seg(x0, y0, lerp(x0, x1, cl(q)), lerp(y0, y1, cl(q)), c, lw, { a: al, casing: CR, dash }); };
    // two couples, and the two who'd both rather
    if (t > J.pair && !past(5)) { const a = 1 - cl((t - J.back + .2) / .3); seg(M(2), W_(0), on('3@pair', .3), BK, 9, a); seg(M(0), W_(1), on('3@pair', .3), BK, 9, a); if (t > J.run) { seg(M(2), W_(1), cl((t - J.run) / .4), 'r', 11, a, [24, 18]); const p = M(2), q = W_(1); k.tag('run off!', [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 70], 'r', { k: cl((t - J.rather) / .3), z: 52, a }); } }
    // the asking
    const settled = past('12@yes');
    for (const e of s.E) { if (t < e.t0) continue; const q = cl((t - e.t0) / .35), ans = t >= e.t1; const gone = e.yes ? cl((t - e.drop) / .35) : cl((t - e.t1 - .45) / .3); if (gone >= 1) continue; const a = M(e.m), b = W_(e.f);
      seg(a, b, q * (1 - gone), e.yes || !ans ? 'r' : BK, settled ? 13 : 9, 1, ans && e.yes && !settled ? [26, 16] : undefined);
      if (ans && !e.yes) k.cross(lerp(a[0], b[0], .5), lerp(a[1], b[1], .5), 26, '#9c1c08', cl((t - e.t1) / .2), 11);
      if (!e.yes && ans) word(g, 'no', [lerp(a[0], b[0], .8), lerp(a[1], b[1], .8) - 30], 44, RED, 1 - gone);
      if (e.yes && ans && t < e.t1 + 1.1) k.tag('maybe', [lerp(a[0], b[0], .72), lerp(a[1], b[1], .72) - 30], 'r', { k: cl((t - e.t1) / .2), z: 36, a: 1 - cl((t - e.t1 - .8) / .3) });
      if (e.yes && e.drop < 1e8 && t > e.drop) word(g, 'sorry!', [b[0] - 130, b[1] - 34], 40, RED, 1 - cl((t - e.drop - .5) / .3)); }
    // names, and everyone's list
    const lists = cl((t - J.list) / .3);
    for (let i = 0; i < 4; i++) {
      const a = M(i), b = W_(i); k.disc(String(i + 1), a[0], a[1] + a[3] * .06, 27, CR, { k: cl((t - J.in - i * .08) / .2), tc: BK }); k.disc('ABCD'[i], b[0], b[1] + b[3] * .06, 27, BK, { k: cl((t - J.inw - i * .08) / .2), tc: CR });
      if (lists <= 0) continue;
      for (const [man, x0, str] of [[true, -1.72, MEN[i]], [false, 1.72, WOM[i]]]) { const c = P([x0, RY(i) - .19, .25]); k.pts([[c[0] - 92, c[1] - 25], [c[0] + 92, c[1] - 25], [c[0] + 92, c[1] + 25], [c[0] - 92, c[1] + 25]], BK, 4, { close: 1, fill: CR, casing: null, a: lists });
        [...str].forEach((ch, j) => { const x = c[0] - 66 + j * 44, p = [x, c[1]]; let off = 0; if (man) for (const e of s.E) if (e.m === i && 'ABCD'[e.f] === ch) off = Math.max(off, e.yes ? cl((t - e.drop) / .25) : cl((t - e.t1) / .25));
          word(g, ch, p, 42, off > .5 ? '#9a8a70' : BK, lists); if (off > 0) k.seg(x - 15, c[1] + 12, x - 15 + 30 * off, c[1] - 12, 'r', 6, { casing: null }); }); }
    }
    // the one who'd rather be somewhere else: man 4, who fancies B
    if (t > J.ra && t < s.wt(12)) { const a = M(3), b = W_(1), al = 1 - cl((t - s.wt(12) + .3) / .3); seg(a, b, cl((t - J.ra) / .4), BK, 8, al, [14, 16]); ring(k, a[0], a[1], 62, 70, cl((t - J.ra) / .3), 9);
      if (t > J.al) { const c = P([-1.72, RY(3) - .19, .25]); ring(k, c[0] - 22, c[1], 28, 34, cl((t - J.al) / .3), 8); }
      if (t > J.down) { ring(k, b[0], b[1], 62, 70, cl((t - J.down) / .3), 9); const c = P([1.72, RY(1) - .19, .25]); ring(k, c[0] - 66, c[1], 26, 32, cl((t - J.more) / .3), 8); ring(k, c[0] - 22, c[1], 26, 32, cl((t - J.down - .2) / .3), 6, 'w'); }
      k.tag('rather B?', [540, P([0, RY(3) - .15, .2])[1]], 'w', { k: cl((t - J.ra - .2) / .3), z: 44, a: al * (1 - cl((t - J.al) / .3)) });
      if (t > J.more) k.tag('B likes 2 more', [540, P([0, RY(3) - .15, .2])[1]], 'r', { k: cl((t - J.more) / .3), z: 48, a: al });
      if (t > J.never) k.cross(lerp(a[0], b[0], .5), lerp(a[1], b[1], .5), 48, '#9c1c08', cl((t - J.never) / .3), 17); }
    if (settled) for (let i = 0; i < 4; i++) { const b = W_(i); k.tick(b[0] - 92, b[1], 24, '#9c1c08', cl((t - J.yes - i * .1) / .25), 11); }
  },
});

// ------------------------------------------------------------------ 298 · black-figure fighters in a line. Front is on the left. An arrow means "beat"
const warrior = (c, d) => { const o = G(poly([[-.2, 0], [-.04, 0], [.02, .42], [-.1, .44]], .08, c, -.02, 0, .03), poly([[.1, 0], [.26, 0], [.1, .44], [-.02, .42]], .08, c, .02, 0, -.03), poly([[-.2, .38], [.18, .38], [.11, .86], [-.11, .86]], .14, c), B(.34, .035, .02, d, 0, .44, .075), B(.27, .035, .02, d, 0, .62, .075), S(.13, c, -.02, 1.0, .02, 2), poly([[-.13, 1.0], [-.22, .94], [-.11, .92]], .06, c, 0, 0, .03), B(.03, .03, .02, d, -.08, 1.01, .145), poly([[-.19, 1.06], [-.1, 1.24], [.08, 1.28], [.23, 1.15], [.26, .86], [.18, .86], [.14, 1.07], [.02, 1.15], [-.12, 1.11]], .07, c, 0, 0, -.02), ...[0, 1, 2, 3].map(i => B(.018, .07, .02, d, -.06 + i * .065, 1.16 - abs(i - 1) * .012, .02)), rod([-.3, .12, -.06], [-.3, 1.42, -.06], .018, c), poly([[-.34, 1.4], [-.3, 1.56], [-.26, 1.4]], .03, c, 0, 0, -.06), C(.21, .21, .05, c, 0, 0, 0, 30).rx(PI / 2).at(.04, .66, .1), T(.17, .018, d, .04, .66, .16, 30)); return o; };
const G16 = i => { const row = Math.floor(i / 4), col = row % 2 ? 3 - i % 4 : i % 4; return [(col - 1.5) * 1.2, 1.55 - row * 1.03]; };
const TRI = [[0, 1.0], [1.5, -1.05], [-1.5, -1.05]], THREE_ = [5, 6, 9], LN = 5, LY = .75, NY = -1.0;
F.QQ298 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Sequences'], mood: 'day', look: LOOK, post: vase(clay), music: 'march*.45', cy: [800, 895, 625], y0: 990, rowH: 62,
  facts: [['2@16', 'fighters', '16', 'r'], ['2@once', '', 'all fought once', 's'], ['2@draws', '', 'no draws', 'r']],
  work: [['6@green#2', 'wins can go in a circle'], ['7@one', 'add them {r|one} at a time'], ['8@squeeze', 'step in above the 1st you beat'], ['10@end', 'beat nobody? join the end']], answer: ['11@yes', 'yes, always'],
  cast: { f: ['s3 h:buzz/black t:robe/white l:white f:brown beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'shrug', nolook: 1 }] }, acts: { 12: 'f:smug+shrug', 13: 'f:proud+hips' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -3.2, 0));
    const ledges = G(...[0, 1, 2, 3].map(r => B(5.2, .06, .5, BK, 0, 1.49 - r * 1.03, 0))); s.add(ledges);
    const base = G(B(9, .09, .5, BK, 0, LY - .09, 0), B(9, .05, .5, BK, 0, NY - .05, 0)); s.add(base);
    const men = N(16, () => { const m = warrior(BK, CM); s.add(m); return m; }); const nu = warrior(CM, BK), nu2 = warrior(CM, BK); nu.add(poly([[0, 1.26], [.06, 1.52], [.3, 1.42], [.16, 1.2]], .05, BK)); s.add(nu, nu2);
    const J = s.J = { in: w(2, '16'), fight: w(2, 'fought'), draws: w(2, 'draws'), line: w(3, 'line'), behind: w(3, 'behind'), tri: w(6) - .1, r: w(6, 'red'), rb: w(6, 'beat'), bg: w(6, 'beat#2'), gr: w(6, 'beats'), row: w(7) - .1, works: w(7, 'works'), next: w(7, 'next'), walk: w(8, 'Walk'), beat: w(8, 'beat'), sq: w(8, 'squeeze'), b1: w(9, 'beat'), fr: w(9, 'front'), st: w(9, 'stopped'), nv: w(10) - .1, nb: w(10, 'beat'), end: w(10, 'end', -.5) };
    s.step = (t) => [J.walk, lerp(J.walk, J.beat, .55), J.beat - .1];
    // where the newcomers are
    const slot6 = i => -2.0 + i * .8, slot7 = i => -2.1 + i * .7;
    s.lineX = (i, t) => { let x = slot6(i); x = lerp(x, slot6(i + (i >= 2 ? 1 : 0)), eio((t - J.sq) / .4)); const i6 = i + (i >= 2 ? 1 : 0); return lerp(x, slot7(i6), eio((t - J.nv) / .5)); };
    s.scl = t => lerp(.92, .82, eio((t - J.nv) / .5));
    s.nu = t => { const st = s.step(t); let x = slot6(0) - .15; x = lerp(x, slot6(1), eio((t - st[1]) / .4)); x = lerp(x, slot6(2), eio((t - st[2]) / .4)); let y = NY; const m = eio((t - J.sq - .1) / .5); y = lerp(y, LY, m); x = lerp(x, slot7(2), eio((t - J.nv) / .5)); return [x, y]; };
    s.nu2 = t => { const q = cl((t - J.nv - .5) / Math.max(.5, J.end - J.nv - .5)); let x = lerp(slot7(0), slot7(6), eio(q)), y = NY; y = lerp(y, LY, eio((t - J.end) / .5)); return [x, y]; };
    // where everybody is: a block of 16, then three, then a line of five
    s.man = (i, t) => { let [x, y] = G16(i), sc = .62 * pop(t, J.in + i * .04); const n = THREE_.indexOf(i), a = eio((t - J.tri) / .6); if (n >= 0) { x = lerp(x, TRI[n][0], a); y = lerp(y, TRI[n][1], a); sc = lerp(sc, 1.05, a); } else sc *= 1 - a; const b = eio((t - J.row) / .6); if (i < LN) { if (b > 0) { x = lerp(G16(i)[0], s.lineX(i, t), b); y = lerp(G16(i)[1], LY, b); sc = lerp(n >= 0 ? sc : .01, s.scl(t), b); } } else sc *= 1 - b; return [x, y, sc]; };
    s.sfx.push(...N(16, i => ({ n: 'pop', t: J.in + i * .04, g: .15 })), ...N(5, i => ({ n: 'click', t: J.fight + i * .28, g: .35 })), { n: 'swoop', t: J.row, g: .4 }, { n: 'slide', t: J.sq, g: .5 }, { n: 'coin', t: J.sq + .5, g: .4 }, { n: 'coin', t: J.end + .4, g: .4 });
    // the one who lost, up close: a black eye and a bandage
    const hd = s.P.f.head; hd.add(T(.075, .032, BK, -.105, -.035, .235, 24), B(.53, .085, .5, CM, 0, .1, 0).rz(-.12), B(.14, .05, .02, CM, .14, -.13, .235).rz(.6), B(.14, .05, .02, CM, .14, -.13, .237).rz(-.6)); const him = guest(s, 'f', { x: 540, y: 560, h: 240 });
    const k0 = sign_(s, 'MAN GROUP', 'Beat the one behind you #298', 4.7, 1.4, .085), cam = (y, h) => ({ at: [0, y, 0], el: 2, h });
    orbit(s, [[{ t: 0 }, { at: [0, 4.7, 1.4], h: 6.04 }, 0], [{ t: .95 }, cam(.75, 9.6), 1.75], ['6+-.6', cam(.75, 9.6), 1]], .1);
    return t => { him(t); ledges.visible = t < J.tri + .15; base.visible = t > J.row + .1 && t < s.gst; men.forEach((m, i) => { const [x, y, sc] = s.man(i, t); const n = i >> 1, f = t > J.fight && t < s.wt(3) ? abs(sin((t - J.fight) * 5 + (n % 3))) : 0; m.position.set(x + (i % 2 ? -1 : 1) * .2 * f, y, 0); m.scale.setScalar(Math.max(.01, sc)); m.scale.x *= (i % 2 && t < J.row ? -1 : 1) * (t > J.line - .3 ? (i % 2 ? -1 : 1) : 1); const lose = i % 2 === ((n * 3) % 5 > 1 ? 1 : 0) && t > J.draws && t < s.wt(3); m.rotation.z = lose ? (i % 2 ? -1 : 1) * .5 * eio((t - J.draws) / .3) : 0; m.visible = sc > .02 && t < s.gst; });
      const p = s.nu(t), q = s.nu2(t); nu.position.set(p[0], p[1], .15); nu.scale.setScalar(Math.max(.01, s.scl(t) * pop(t, J.next))); nu.visible = t > J.next && t < s.gst; nu2.position.set(q[0], q[1], .25); nu2.scale.setScalar(Math.max(.01, s.scl(t) * pop(t, J.nv + .3))); nu2.visible = t > J.nv + .3 && t < s.gst; };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const chest = (x, y, sc) => P([x, y + .66 * sc, .3]); const M = i => { const [x, y, sc] = s.man(i, t); return chest(x, y, sc); };
    if (t > J.fight && t < s.wt(3)) { for (let n = 0; n < 8; n++) { const a = M(2 * n), b = M(2 * n + 1), x = (a[0] + b[0]) / 2, y = a[1] - 50, f = abs(sin((t - J.fight) * 5 + (n % 3))); if (f > .8) for (let j = 0; j < 8; j++) { const q = j * TAU / 8; k.seg(x + 14 * cos(q), y + 14 * sin(q), x + 34 * cos(q), y + 34 * sin(q), 'r', 7, { casing: CR }); } if (t > J.draws) { const w = (n * 3) % 5 > 1 ? a : b; k.tick(w[0], w[1] - 92, 24, '#9c1c08', cl((t - J.draws - n * .04) / .2), 11); } } }
    // one long line, snaking: each beat the next
    if (t > J.line && t < J.tri) { for (let i = 0; i < 15; i++) { const a = M(i), b = M(i + 1); const turn = abs(a[0] - b[0]) < 20; link(k, a, b, cl((t - J.line - i * .07) / .2), 'r', 9, turn ? .26 : .28, 1); } const a = M(0); k.tag('front', [a[0], a[1] + 100], 'r', { k: on('3@line', .3), z: 46 }); if (past('3@behind')) { const b = M(1); k.tag('beat', [(a[0] + b[0]) / 2, a[1] - 62], 'w', { k: on('3@behind', .3), z: 42 }); } }
    // red beats blue beats green beats red
    if (t > J.r && t < J.row) { const al = 1 - cl((t - J.row + .3) / .3), Q_ = THREE_.map(M), col = ['#c0261a', '#1f56c4', '#23803a']; Q_.forEach((q, n) => { const t0 = [J.r, J.rb + .2, J.bg + .2][n]; k.disc(' ', q[0] + q[3] * .03, q[1], q[3] * .19, col[n], { k: cl((t - t0) / .25), a: al }); });
      [[0, 1, J.rb], [1, 2, J.bg], [2, 0, J.gr]].forEach(([a, b, t0]) => link(k, Q_[a], Q_[b], cl((t - t0) / .35), 'r', 14, .24, al)); if (t > J.gr + .4) k.tag('a circle!', [540, (Q_[0][1] + 2 * Q_[1][1]) / 3], 'r', { k: cl((t - J.gr - .4) / .3), z: 52, a: al }); }
    if (t < J.row + .5) return;
    // the line: who beat whom
    const L = N(LN, M), N1 = (() => { const p = s.nu(t); return chest(p[0], p[1], s.scl(t)); })(), N2 = (() => { const p = s.nu2(t); return chest(p[0], p[1], s.scl(t)); })(), up = P([0, LY + 1.5, 0])[1];
    const qw = cl((t - J.works) / .3); for (let i = 0; i < LN - 1; i++) { const inGap = i === 1 ? 1 - cl((t - J.sq) / .2) : 1; link(k, [L[i][0], up + 42], [L[i + 1][0], up + 42], cl((t - J.works - i * .1) / .25), 'r', 9, .1, inGap); }
    k.tag('front', [L[0][0], up - 8], 'w', { k: qw, z: 42 }); if (qw > 0 && !past(8)) k.tag('each beat the next', [(L[1][0] + L[3][0]) / 2, up - 8], 'r', { k: qw, z: 44 });
    if (past('7@next') && !past('8@squeeze')) k.tag('new', [N1[0], N1[1] + 105], 'r', { k: on('7@next', .3), z: 46 });
    const st = s.step(t);
    [0, 1].forEach(i => { if (t < st[i] + .15 || t > J.sq) return; link(k, L[i], N1.length && [L[i][0], N1[1] - 40], cl((t - st[i] - .15) / .3), 'w', 9, .24, 1 - cl((t - J.sq + .2) / .2)); if (t > st[i] + .4) k.cross(L[i][0] + 55, (L[i][1] + N1[1]) / 2, 22, '#9c1c08', cl((t - st[i] - .4) / .2), 10); });
    if (t > J.beat + .3 && t < J.sq) { link(k, N1, L[2], cl((t - J.beat - .3) / .3), 'r', 14, .25); k.tag('beats!', [N1[0] + 135, (N1[1] + L[2][1]) / 2], 'r', { k: cl((t - J.beat - .4) / .3), z: 46 }); }
    if (t > J.sq + .5) { const a = [N1[0], up + 42], b = [L[2][0], up + 42], f = [L[1][0], up + 42]; const q1 = cl((t - Math.max(J.b1, J.sq + .5)) / .25), q2 = cl((t - J.fr) / .25); link(k, a, b, q1 || cl((t - J.sq - .5) / .25), 'r', past('9@beat') && !past('9@front') ? 16 : 9, .1); link(k, f, a, q2 || cl((t - J.sq - .5) / .25), 'r', past('9@front') && !past(10) ? 16 : 9, .1); if (past('9@front') && !past(10)) k.tag('they beat you', [f[0] - 45, up - 8], 'r', { k: on('9@front', .3), z: 40 }); if (past('9@beat') && !past(10)) k.tag('you beat', [b[0] + 75, up - 8], 'r', { k: on('9@beat', .3), z: 40 }); }
    // the one who never beat anybody
    if (t > J.nv + .6 && t < J.end) { const near = [0, 1, 2, 3, 4].map(i => L[i]).concat([N1]).sort((a, b) => a[0] - b[0]); near.forEach(q => { if (N2[0] > q[0] - 20) k.cross(q[0], (q[1] + N2[1]) / 2, 20, '#9c1c08', 1, 9); }); k.tag('beat nobody', [N2[0] < 300 ? 250 : Math.min(830, N2[0]), N2[1] - 160], 'r', { k: cl((t - J.nb) / .3), z: 46 }); }
    if (t > J.end + .4) { const a = [Math.max(...L.map(q => q[0]), N1[0]), up + 42]; link(k, a, [N2[0], up + 42], cl((t - J.end - .4) / .3), 'r', 9, .1); }
    if (past('11@yes')) for (let i = 0; i < 7; i++) k.tick(L[0][0] + i * (N2[0] - L[0][0]) / 6, L[0][1] + 165, 22, '#9c1c08', cl((t - s.wt(11, 'yes') - i * .08) / .2), 10);
  },
});

// ------------------------------------------------------------------ 379 · nine tiles, four chess horses. The jumps untangle into one ring
const CYC = [[0, 0], [1, 2], [2, 0], [0, 1], [2, 2], [1, 0], [0, 2], [2, 1]], RR = 1.28;
const cellP = ([c, r]) => [c - 1, 1 - r], ringP = i => { const a = -PI / 4 + i * PI / 4; return [RR * sin(a), RR * cos(a)]; };
const HEAD = [[-.2, 0], [.22, 0], [.18, .2], [.06, .34], [.14, .39], [.33, .32], [.4, .41], [.36, .52], [.14, .72], [.1, .88], [.01, .75], [-.14, .69], [-.27, .53], [-.3, .28]];
const knight = white => { const c = white ? CM : BK, d = white ? BK : CM; const big = HEAD.map(([x, y]) => [x * 1.13, (y - .4) * 1.11 + .4]); return G(poly(big, .06, d, 0, .12, -.02), poly(HEAD, .1, c, 0, .12, .02), B(.62, .13, .2, d, 0, -.01, -.01), B(.55, .08, .22, c, 0, .02, .02), S(.036, d, .1, .72, .09, 1), ...[0, 1, 2, 3].map(i => B(.11, .022, .02, d, -.17 + i * .015, .38 + i * .11, .08).rz(.35)), B(.1, .02, .02, d, .29, .47, .08).rz(-.5)); };
F.QQ379 = lesson({
  skin, n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'spy*.45', cy: [800, 895, 630], y0: 990, rowH: 62,
  facts: [['2@2', 'top', '2 white'], ['2@2#2', 'bottom', '2 black'], ['3@2', 'jumps', '2 then 1', 'r']],
  work: [['6@middle', 'the middle is no use: {r|8} left'], ['8@ring', 'the jumps make {r|one ring}'], ['9@same', 'no passing: all go one way'], ['10@4', '{r|4} jumps × {r|4} horses']], answer: ['11@16', '16 moves'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, 40, .2, '#7d746a', 0, -20, -1));
    const frame = G(B(3.3, 3.3, .1, BK, 0, -1.65, -.25)); s.add(frame);
    const tile = (c, r) => G(R(.94, .94, .14, (c + r) % 2 ? '#8f867b' : '#b5ab9d', 0, -.47, -.1, .03));
    const tiles = CYC.map(c => { const o = tile(...c); s.add(o); return o; }); const mid = tile(1, 1); s.add(mid);
    const men = N(4, i => { const o = G(knight(i < 2)); o.children[0].position.y = -.44; s.add(o); return o; });
    const J = s.J = { w: w(2, '2'), b: w(2, '2#2'), nine: w(2, '9'), mv: w(3, '2'), one: w(3, '1'), emp: w(3, 'empty'), mid: w(6, 'middle'), draw: w(7, 'line'), mess: w(7, 'mess'), un: w(8, 'untangle'), rg: w(8, 'ring'), way: w(8, 'way'), other: w(8, 'other'), past: w(9, 'past'), go: w(9, 'round'), each: w(10, '4'), h: w(10, '4#2'), ans: w(11, '16') };
    const last = s.u[8].e + .1; s.mt = N(16, i => lerp(J.go, last - .25, i / 15));
    // which horse moves on move number i: the one in front first
    const ORDER = [3, 2, 1, 0];
    s.moves = t => { const pos = [0, 2, 4, 6]; let count = 0; for (let i = 0; i < 16; i++) { const q = cl((t - s.mt[i]) / .24); if (q <= 0) break; pos[ORDER[i % 4]] += eio(q); count = i + 1; } return { pos, count }; };
    s.unt = t => eio((t - J.un) / 1.3);
    s.tileAt = (i, t) => { const a = cellP(CYC[i]), b = ringP(i), u = s.unt(t); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
    // an L shaped hop for the demonstration
    s.demo = t => eio((t - J.mv) / .9) * (1 - eio((t - w(4) + .5) / .45));
    s.at = (h, t) => { const p = s.moves(t).pos[h]; let x, y; if (p % 1 === 0) [x, y] = s.tileAt(p % 8, t); else { const i = Math.floor(p), f = p - i, a = s.tileAt(i % 8, t), b = s.tileAt((i + 1) % 8, t); x = lerp(a[0], b[0], f); y = lerp(a[1], b[1], f) + .12 * sin(PI * f); }
      if (h === 0) { const d = s.demo(t); if (d > 0) { const a = [-1, 1], m = [-1, -1], e = [0, -1]; [x, y] = d < .67 ? [a[0], lerp(a[1], m[1], d / .67)] : [lerp(m[0], e[0], (d - .67) / .33), m[1]]; } }
      // they can't get past each other
      if (t > J.past && t < J.go && (h === 0 || h === 1)) { const q = sin(PI * cl((t - J.past) / Math.max(.4, J.go - J.past))); const a = ringP(h * 2), b = ringP(1); x = lerp(a[0], b[0], .62 * q); y = lerp(a[1], b[1], .62 * q); }
      return [x, y]; };
    s.sfx.push({ n: 'slide', t: J.mv, g: .5 }, { n: 'thud', t: J.mid, g: .5 }, ...N(8, i => ({ n: 'tick', t: J.draw + i * .14, g: .3 })), { n: 'whoosh', t: J.un, g: .5 }, ...s.mt.map(t => ({ n: 'click', t, g: .35 })), { n: 'thud', t: J.past + .3, g: .5 });
    // the one who minds: a big horse with a jaw
    const E = p => p.map(([x, y]) => [x * 2, y * 2]);
    const skull = [[-.2, 0], [.22, 0], [.18, .2], [.06, .34], [.1, .4], [.41, .42], [.36, .53], [.14, .72], [.1, .9], [.01, .75], [-.14, .69], [-.27, .53], [-.3, .28]];
    const jaw = G(poly(E([[-.04, -.02], [.27, -.05], [.29, -.12], [.02, -.11]]), .18, BK), poly(E([[-.02, -.035], [.255, -.062], [.27, -.103], [.03, -.095]]), .2, CM)).at(.16, .8, .02);
    const big = G(poly(E(skull.map(([x, y]) => [x * 1.1, (y - .4) * 1.08 + .4])), .1, BK, 0, 0, -.06), poly(E(skull), .2, CM, 0, 0, .04), B(1.1, .2, .3, BK, 0, -.16, 0), S(.1, BK, .2, 1.4, .17, 2), S(.03, CM, .23, 1.43, .27, 1), S(.04, BK, .7, .96, .17, 1), ...[0, 1, 2, 3, 4].map(i => B(.28, .05, .03, BK, -.36 + i * .03, .5 + i * .2, .17).rz(.35)), jaw); s.add(big);
    const him = guest(s, 'h', { obj: big, x: 500, y: 620, h: 500, unit: 2, up: 1, yaw: -.2 });
    const k0 = sign_(s, 'MORGAN STANLEY', 'Swapping horses #379', 4.2, 1.4, .1), cam = (y, h) => ({ at: [0, y, 0], el: 0, h });
    orbit(s, [[{ t: 0 }, { at: [0, 4.2, 1.4], h: 6.04 }, 0], [{ t: .95 }, cam(0, 8.9), 1.75]], .06);
    return t => { him(t); const m = mouth(s, 'h', t); jaw.rotation.z = -.5 * m; const u = s.unt(t), show = t < s.gst; frame.visible = show && t < J.un + .1; tiles.forEach((o, i) => { const [x, y] = s.tileAt(i, t); o.position.set(x, y, 0); o.scale.setScalar(Math.max(.01, lerp(1, .68, u) * pop(t, .9 + i * .04))); o.visible = show; });
      const gone = eio((t - J.mid - .2) / .5); mid.position.set(0, -3 * gone, -gone * .3); mid.visible = show && gone < 1;
      men.forEach((o, h) => { const [x, y] = s.at(h, t); o.position.set(x, y, .15); const j = h < 2 ? J.w : J.b, hop = t > j && t < j + .5 ? .1 * sin(PI * (t - j) / .5) : 0; o.position.y += hop; o.scale.setScalar(lerp(.95, .66, u) * (t < j - .3 ? 1 : 1)); o.visible = show; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, u = s.unt(t); const Q_ = i => { const [x, y] = s.tileAt(i, t); return P([x, y, .1]); };
    if (past('2@9') && !past(3)) { [...CYC, [1, 1]].forEach(([c, r], n) => { const p = P([c - 1 - .33, 1 - r + .32, .2]), i = r * 3 + c; word(g, String(i + 1), p, 40, RED, cl((t - J.nine - i * .06) / .15)); }); }
    // one jump
    if (t > J.mv && !past(4)) { const a = P([-1, 1, .3]), m = P([-1, -1, .3]), e = P([0, -1, .3]), al = 1 - cl((t - s.wt(4) + .3) / .3); const q = cl((t - J.mv) / .6); k.seg(a[0], a[1], lerp(a[0], m[0], q), lerp(a[1], m[1], q), 'r', 14, { a: al, casing: CR }); if (t > J.one) k.arrow(m[0], m[1], e[0] - 40, e[1], 'r', 14, { k: cl((t - J.one) / .3), a: al }); word(g, '2', [a[0] - 62, (a[1] + m[1]) / 2], 80, RED, al * on('3@2', .3)); if (past('3@1')) word(g, '1', [(m[0] + e[0]) / 2, m[1] + 72], 80, RED, al * on('3@1', .3)); if (past('3@empty')) k.tick(e[0] + 66, e[1] - 62, 30, '#9c1c08', on('3@empty', .3), 13); }
    if (past('6@middle') && !past(7)) { const c = P([0, 0, .2]); k.cross(c[0], c[1], 66, '#9c1c08', on('6@middle', .35), 18); if (past('6@8')) { for (let i = 0; i < 8; i++) { const [c_, r] = CYC[i]; const p = P([c_ - 1 + .32, 1 - r + .31, .2]); k.disc(String(i + 1), p[0], p[1], 27, CR, { k: cl((t - s.wt(6, '8') - i * .07) / .2), tc: BK }); } } }
    // every jump there is
    if (t > J.draw && t < s.gst) { for (let i = 0; i < 8; i++) { const a = Q_(i), b = Q_((i + 1) % 8), q = cl((t - J.draw - i * .14) / .25); if (q <= 0) continue; const x0 = lerp(a[0], b[0], .06), y0 = lerp(a[1], b[1], .06), x1 = lerp(a[0], b[0], .94), y1 = lerp(a[1], b[1], .94); k.seg(x0, y0, lerp(x0, x1, q), lerp(y0, y1, q), 'r', lerp(9, 13, u), { casing: CR, a: past('9@round') ? .5 : 1 }); } }
    if (t > J.mess && t < J.un) k.tag('a mess!', P([0, 0, .5]), 'r', { k: cl((t - J.mess) / .3), z: 66 });
    if (past('8@ring') && !past('8@way')) k.tag('one ring', P([0, 0, .5]), 'r', { k: on('8@ring', .3), z: 66 });
    // round one way, or the other
    if (t > J.way && t < J.past) { const c = P([0, 0, .2]), r = c[3] * .62; for (const [dir, t0] of [[1, J.way], [-1, J.other]]) { if (t < t0) continue; const R_ = dir > 0 ? r : r * .62, q = cl((t - t0) / .5); const pts = N(20, j => { const a = -PI / 2 + dir * TAU * .78 * q * j / 19; return [c[0] + R_ * cos(a), c[1] + R_ * sin(a)]; }); k.pts(pts, dir > 0 ? 'r' : 'w', 12, { casing: CR }); const p = pts[19], o = pts[17]; if (q > .2) k.arrow(o[0], o[1], p[0] + (p[0] - o[0]) * .8, p[1] + (p[1] - o[1]) * .8, dir > 0 ? 'r' : 'w', 12, { h: 36 }); } }
    if (t > J.past && t < J.go) { const p = P([...ringP(1), .4]); k.tag("can't pass!", [540, P([0, 0, .4])[1]], 'r', { k: cl((t - J.past - .2) / .3), z: 58 }); }
    // the count
    const m = s.moves(t); if (t > J.go && t < J.each) { const c = P([0, 0, .4]); word(g, String(m.count), [c[0], c[1] - 14], 150, RED); word(g, 'jumps', [c[0], c[1] + 70], 46, BK); }
    if (t > J.each && t < s.gst) { for (let h = 0; h < 4; h++) { const [x, y] = s.at(h, t), p = P([x * 1.02, y, .5]); k.disc('4', p[0] + p[3] * .3, p[1] - p[3] * .27, 40, 'r', { k: cl((t - J.each - h * .08) / .2), tc: CR }); } const c = P([0, 0, .4]); if (!past('11@16')) k.tag(past('10@4#2') ? '4 × 4' : '4 each', c, 'r', { k: on('10@4', .3), z: 74 }); else k.tag('16 moves', c, 'r', { k: on('11@16', .3), z: 74 }); }
  },
});

// ------------------------------------------------------------------ 384 · three guards at a city gate, each with a mask over him: cream and smiling = honest, black and frowning = liar
const mask = kind => { const c = kind === 2 ? BK : kind === 1 ? CM : GR, d = kind === 2 ? CM : BK; const o = G(poly([[-.3, .34], [.3, .34], [.34, .05], [.22, -.26], [0, -.38], [-.22, -.26], [-.34, .05]].map(([x, y]) => [x * 1.1, y * 1.08]), .06, d, 0, 0, -.02), poly([[-.3, .34], [.3, .34], [.34, .05], [.22, -.26], [0, -.38], [-.22, -.26], [-.34, .05]], .09, c, 0, 0, .01)); if (kind) { for (const q of [-1, 1]) o.add(B(.14, .065, .02, d, q * .12, .07, .065).rz(kind === 2 ? q * .45 : 0), B(.17, .035, .02, d, q * .12, .19, .065).rz(kind === 2 ? q * .5 : -q * .15)); const m = kind === 1 ? [[-.18, -.07], [0, -.1], [.18, -.07], [.1, -.21], [0, -.24], [-.1, -.21]] : [[-.18, -.22], [-.1, -.11], [0, -.08], [.1, -.11], [.18, -.22], [0, -.16]]; o.add(poly(m, .02, d, 0, 0, .065)); } return o; };
const GXS = [-1.5, 0, 1.5], MY = 2.55;
const helm = i => { const o = G(R(.56, .15, .5, BK, 0, .16, -.01, .07), R(.56, .5, .2, BK, 0, -.25, -.17, .07), B(.045, .12, .03, BK, 0, .05, .22), B(.52, .022, .02, CM, 0, .17, .245), ...[-1, 1].map(q => R(.07, .36, .3, BK, q * .26, -.2, .02, .03))); if (i === 0) o.add(poly([[-.06, .3], [-.13, .55], [0, .5], [.13, .55], [.06, .3]], .06, BK)); else if (i === 1) o.add(...[-1, 1].map(q => poly([[q * .2, .27], [q * .42, .5], [q * .3, .24]], .06, BK))); else o.add(poly([[-.27, .3], [-.18, .48], [0, .54], [.18, .48], [.27, .3]], .07, BK), ...[-2, -1, 0, 1, 2].map(j => B(.022, .12, .02, CM, j * .085, .34, .045))); return o; };
F.QQ384 = lesson({
  skin, n: 12, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'quirky*.45', cy: [800, 895, 625], y0: 990, rowH: 62,
  facts: [['2@3', 'guards', '3', 'r'], ['2@truth', '', 'always truth or always lies', 's']],
  work: [['7@liar', '1 honest → 2 lies'], ['7@liar#2', '1 and 3 differ → 3 {r|lies}'], ['8@honest', '1 lies → 2 honest'], ['8@lying#2', '1 and 3 same → 3 {r|lies}']], answer: ['10@liar', 'the third one lies'],
  cast: { a: ['s2 h:crop/black t:robe/white l:white f:brown nomark', GXS[0], 0, 6, { to: 'cam', arm: 'rest', nolook: 1 }], b: ['s2 h:crop/black t:robe/char/white l:white f:brown beard:black nomark', GXS[1], 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], c: ['s2 h:crop/black t:robe/white l:white f:brown mo:black nomark', GXS[2], 0, -6, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 2: 'a&b&c:neutral+look>cam', 3: 'a:smug+pointL@first, b:sus+cross@second#2', 4: 'c:smile+look>cam', 6: 'a&b:shrug', 7: 'a:happy, b:worry@liar, c:sad@liar#2', 8: 'a:sus, b:happy@honest, c:sad@lying#2', 9: 'c:sweat+look>cam', 11: 'c:angry+cross+look>cam', 12: 'c:angry+cross' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -.2, 0));
    // the city wall: blocks, battlements, a round arched gate
    s.add(B(12, 3.3, .3, '#978e83', 0, 0, -1.5)); for (let i = -7; i <= 7; i++) s.add(B(.42, .38, .34, '#978e83', i * .72, 3.3, -1.5), B(.44, .05, .36, BK, i * .72, 3.66, -1.5));
    for (let r = 1; r < 7; r++) s.add(B(12, .02, .02, '#4a423b', 0, r * .48, -1.34));
    const arch = w_ => [[-w_, 0], [w_, 0], [w_, 1.9], ...N(9, i => { const a = i / 8 * PI; return [w_ * cos(a), 1.9 + w_ * sin(a)]; }), [-w_, 1.9]];
    s.add(poly(arch(1.05), .08, CM, 0, 0, -1.31), poly(arch(.92), .1, BK, 0, 0, -1.28), B(.03, 2.8, .02, CM, 0, 0, -1.22), ...[-1, 1].flatMap(q => N(5, j => S(.045, CM, q * .14, .3 + j * .48, -1.21, 1))));
    ['a', 'b', 'c'].forEach((n, i) => { s.P[n].head.add(helm(i)); const x = GXS[i] + (i === 0 ? -.55 : .55); if (i !== 1) s.add(C(.018, .018, 2.4, BK, x, 0, .1, 8), poly([[-.06, 0], [0, -.08], [.06, 0], [0, .24]], .03, CM, x, 2.42, .1)); s.add(B(.9, .14, .6, BK, GXS[i], -.14, 0)); });
    const M = N(3, i => N(3, k_ => { const o = mask(k_); s.add(o); return o; }));
    const J = s.J = { in: w(2, '3'), tr: w(2, 'truth'), li: w(2, 'lies'), sa: w(3, 'says'), sb: w(3, 'says#2'), h: w(4, 'honest'), l: w(4, 'liar'), cant: w(6, 'first'), both: w(6, 'both'), h1: w(7, 'honest'), l2: w(7, 'liar'), dif: w(7, "aren't"), l3: w(7, 'liar#2'), r2: w(8) - .1, l1: w(8, 'lying'), h2: w(8, 'honest'), same: w(8, 'same'), l3b: w(8, 'lying#2'), two: w(9, 'same'), fin: w(10, 'liar'), no: w(11) - .25 };
    // what each mask shows: 0 unknown, 1 honest, 2 liar. [from when, kind]
    s.K = [[[0, 0], [J.tr, 1], [J.li, 2], [w(3) - .1, 0], [J.both, 1], [J.both + .35, 2], [J.both + .75, 0], [J.h1, 1], [J.r2, 0], [J.l1, 2], [s.u[8].s, 0]],
      [[0, 0], [J.tr + .12, 1], [J.li + .12, 2], [w(3) - .1, 0], [J.l2, 2], [J.r2, 0], [J.h2, 1], [s.u[8].s, 0]],
      [[0, 0], [J.tr + .24, 1], [J.li + .24, 2], [w(3) - .1, 0], [J.h, 1], [J.l, 2], [s.u[4].s - .2, 0], [J.l3, 2], [J.r2, 0], [J.l3b, 2]]];
    s.kind = (i, t) => { let v = s.K[i][0]; for (const e of s.K[i]) if (t >= e[0]) v = e; return v; };
    s.sfx.push(...[J.h1, J.l2, J.l3, J.l1, J.h2, J.l3b].map(t => ({ n: 'pop', t, g: .5 })), { n: 'thud', t: J.l3, g: .4 }, { n: 'thud', t: J.l3b, g: .4 }, { n: 'bell', t: J.two, g: .3 }, { n: 'swish', t: J.no, g: .4 });
    const k0 = sign_(s, 'BANK OF AMERICA', 'Three guards #384', 4.9, 1.6, .11), cam = (x, y, h) => ({ at: [x, y, 0], el: 3, h });
    orbit(s, [[{ t: 0 }, { at: [0, 4.9, 1.6], h: 6.04 }, 0], [{ t: .95 }, cam(0, 1.86, 10.1), 1.75], [{ t: J.no }, cam(1.42, 2.05, 5.0), .8]], .1);
    return t => { M.forEach((set_, i) => { const [t0, kd] = s.kind(i, t); set_.forEach((o, k_) => { o.visible = k_ === kd && t > .9; o.position.set(GXS[i], MY + .025 * sin(t * 2 + i), .1); o.scale.setScalar(Math.max(.01, t0 ? pop(t, t0) : 1)); }); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t < .95) return; const quip = t > J.no;
    for (let i = 0; i < 3; i++) { const kd = s.kind(i, t)[1], p = P([GXS[i], MY, .2]); if (!kd) { if (!quip || i === 2) word(g, '?', p, p[3] * .46, CM); } else if (!quip || i === 2) k.tag(kd === 1 ? 'honest' : 'liar', [p[0], p[1] - p[3] * .56], kd === 1 ? 'w' : 'r', { k: 1, z: quip ? 62 : 46 });
      if (!quip) k.disc(String(i + 1), ...P([GXS[i], .42, .5]).slice(0, 2), 34, CR, { tc: BK }); }
    // what they say
    if (t > J.sa && !past(9)) { const top = P([0, 3.47, 0])[1], a = 1 - cl((t - s.wt(9) + .3) / .3); const A = P([GXS[0], MY + .72, 0]), B_ = P([GXS[1], MY + .72, 0]);
      slab(k, ['2 is a', 'liar'], A[0] + 20, top, A[0] + 40, A[1] - 6, on('3@says', .3), a, 42); slab(k, ['1 and 3 are', 'the same'], B_[0] + 60, top, B_[0] + 60, B_[1] - 6, on('3@says#2', .3), a, 42); }
    // are 1 and 3 the same? a bar under the three of them
    for (const [t0, t1, sign] of [[J.dif, J.r2, '≠'], [J.same, s.u[8].s, '=']]) { if (t < t0 || t > t1) continue; const q = cl((t - t0) / .35), a = P([GXS[0], .98, .6]), b = P([GXS[2], .98, .6]); k.seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), 'r', 12, { casing: CR }); for (const e of [a, b]) k.disc(' ', e[0], e[1], 16, 'r', { k: q }); k.tag(sign === '=' ? '= same' : '≠ differ', [(a[0] + b[0]) / 2, a[1]], 'r', { k: cl((t - t0 - .2) / .3), z: 54 }); }
    if (past('4@honest') && !past(5)) { const p = P([GXS[2], 1.0, .6]); k.tag(past('4@liar') ? 'liar?' : 'honest?', p, 'r', { k: on('4@honest', .3), z: 54 }); }
    if (t > J.cant && t < J.both) for (const i of [0, 1]) k.tag("can't tell", P([GXS[i], 1.0, .6]), 'w', { k: cl((t - J.cant - i * .15) / .3), z: 44 });
    if (t > J.both && !past(9)) k.tag(past('8') ? 'try 2: 1 lies' : past('7') ? 'try 1: 1 honest' : 'try both ways', P([-.75, .3, .6]), 'r', { k: on('6@both', .3), z: 48 });
    // what the third one came out as, each time
    if (!quip) { const p = P([GXS[2], 1.55, .6]), hi = past('9@same'); for (const [t0, n, dy] of [[J.l3 + .3, 1, -34], [J.l3b + .3, 2, 42]]) { if (t < t0) continue; const y = p[1] + dy + 40; k.tag(`try ${n}: liar`, [p[0], y], 'r', { k: cl((t - t0) / .3), z: hi ? 48 : 42 }); } if (hi && !past('10@liar')) ring(k, p[0], p[1] + 44, 150, 92, on('9@same', .4), 11); }
  },
});
export default F;
