// Greek vase, ninth batch (filter: vase). Works from brightness: near white = cream, mid grey = clay, near black = black. Water is drawn on top so it stays blue
import { G, B, C, S, T, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.45, .9, .8], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {};
const BK = '#17110f', CM = '#fff8e8', CR = '#f8e8c6', RED = '#9c1c08', WALL = '#8b8379', BLUE = '#2b78c8', BLUE2 = '#9fd0f2';
const word = (g, str, p, z, c, a = 1) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, p[0], p[1] + z * .04); g.restore(); };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? .001 : Math.max(.001, back(q)); };
const ring = (k, x, y, rx, ry, q = 1, lw = 10, c = 'r') => { if (q <= 0) return; k.pts(N(37, i => { const a = -PI / 2 + TAU * cl(q) * i / 36; return [x + rx * cos(a), y + ry * sin(a)]; }), c, lw, { casing: null }); };
// the firm's sign, then the camera pulls back to the scene
const open = (s, firm, title, keys, y = .6, fz = .11) => { intro(s, plate(firm, title, 7, 4.1, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 270, fz, lw: .86 }), 0, y, 4, { up: 17 }); orbit(s, [[{ t: 0 }, { at: [0, y, 4], h: 14.4 }, 0], ...keys], .1); };
// a column with a flat cap, for the sides of a room
const column = (x, z, y0, h, r = .3) => G(C(r, r * 1.1, h, CM, x, y0, z, 16), B(r * 3, .28, r * 2.4, BK, x, y0 + h, z), ...[-2, -1, 0, 1, 2].map(j => B(.04, h - .3, .03, BK, x + j * r * .36, y0 + .15, z + r * 1.02)));

// ------------------------------------------------------------------ 200 · a wedding frieze: sixty guests, each with the number of people they know under their feet
const GX = i => (i % 10 - 4.5) * 1.03, GY = i => (2.5 - Math.floor(i / 10)) * 1.12;
const little = (dark, woman) => { const c = dark ? BK : CM, d = dark ? CM : BK; return G(poly([[-.27, 0], [.27, 0], [.15, .34], [-.15, .34]], .14, c), B(.4, .035, .02, d, 0, .08, .08), S(.14, BK, 0, .46, -.04, 2), S(.115, CM, 0, .43, .05, 2), woman ? S(.08, BK, 0, .62, -.03, 1) : poly([[-.08, .4], [.08, .4], [0, .3]], .05, BK, 0, 0, .13)); };
const groomFig = () => G(little(true, false), ...[-1, 1].flatMap(q => N(5, j => { const a = .25 + j * .27; return poly([[0, 0], [.035, .05], [0, .11], [-.035, .05]], .03, CM, q * .16 * cos(a), .43 + .16 * sin(a), .14).rz(q > 0 ? -1 + a : 1 - a); })));
const brideFig = () => G(little(false, true), T(.13, .018, BK, 0, .52, .08, 24), poly([[-.1, .58], [-.3, .02], [-.18, .02], [-.05, .56]], .04, CM, 0, 0, -.1));
F.QQ200 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'waltz*.45', cy: [830, 960, 645], y0: 990, rowH: 62, gaps: [[12, .9]],
  facts: [['2@60', '', '60 guests', 'r'], ['3@counts', '', 'count who you know', 's']],
  work: [['6@60', 'knows 0 to 59: {r|60} numbers'], ['7@know', '59 knows all, ', '8@zero', 'so {r|no 0}'], ['10@leaves', '{r|59} numbers, {r|60} guests']], answer: ['11@yes', 'yes, 2 always match'],
  cast: { g: ['s2 h:curly/black t:robe/white l:white f:brown beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 12: 'g:worry+present', 13: 'g:smile+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, 30, .2, WALL, 0, -14, -1.5));
    for (const q of [-1, 1]) s.add(column(q * 5.9, -.5, -6, 10.5));
    const men = N(60, i => { const m = little(i % 3 !== 1, i % 4 === 1 || i % 7 === 3); s.add(m); return m; });
    const ledges = G(...N(6, r => B(10.6, .05, .4, BK, 0, (2.5 - r) * 1.12 - .06, -.1))); s.add(ledges);
    const groom = groomFig(), bride = brideFig(); s.add(groom, bride);
    const garland = G(...N(25, i => { const x = -3 + i * .25; return S(.09, i % 2 ? BK : CM, x, 5.6 - .5 * sin(PI * i / 24), -.2, 1); })); s.add(garland);
    const J = s.my = { in: w(2, '60'), some: w(2, 'Some'), count: w(3, 'counts'), how: w(3, 'how'), two: w(4, '2'), no: w(6, 'nobody'), all: w(6, '59'), diff: w(6, '60'), could: w(6, 'everybody'), l7: w(7, '59'), every: w(7, 'everyone'), l8: w(8, 'everybody'), z: w(8, 'zero'), big: w(9) - .15, b59: w(9, '59'), same: w(9, 'same'), back: w(10) - .1, sixty: w(10, '60'), m2: w(11, 'yes'), match: w(11, '2') };
    s.my.pair = t => eio((t - J.big) / .45) * (1 - eio((t - J.back) / .45));
    s.sfx.push(...N(8, i => ({ n: 'pop', t: J.in + i * .09, g: .2 })), { n: 'slide', t: J.count, g: .4 }, { n: 'swoop', t: J.diff, g: .5 }, { n: 'swish', t: J.every, g: .5 }, { n: 'wrong', t: J.z + .2, g: .35 }, { n: 'thud', t: J.same, g: .5 }, { n: 'ding', t: J.match, g: .5 });
    const cup = G(C(.14, .07, .17, BK, 0, 0, 0, 20), C(.02, .02, .09, BK, 0, -.09, 0, 8)).at(0, .72, .5); s.P.g.root.add(cup);
    const him = guest(s, 'g', { x: 330, y: 570, h: 225, keep: 1, from: 'left', early: .15 }); const g0 = s.gst;
    open(s, 'ACCENTURE', 'Sixty wedding guests #200', [[{ t: .95 }, { at: [0, 0, 0], h: 19.2 }, 1.75]]);
    return t => { him(t); const q = J.pair(t), end = t >= g0;
      men.forEach((m, i) => { const ex = i === 0 || i === 59, wave = .14 * sin(PI * cl((t - J.in - (i % 10) * .06 - Math.floor(i / 10) * .05) / .35)); let x = GX(i), y = GY(i) + wave, z = 0, sc = 1; if (ex) { x = lerp(x, i ? 2.3 : -2.3, q); y = lerp(y, -1.0, q); z = q * .5; sc = lerp(1, 4, q); } else sc = 1 - q; if (i === 59) sc *= 1 + .35 * cl((t - J.l7) / .25) * (1 - cl((t - J.l8) / .3)); m.position.set(x, y, z); m.scale.setScalar(end ? .001 : Math.max(.001, sc)); });
      ledges.visible = !end && q < .5;
      const top = 1 - eio((t - s.u[3].s + .5) / .4), e = eio((t - g0) / .45);
      if (end) { groom.position.set(lerp(7, 2.3, e), -2.6, 0); groom.scale.setScalar(4.6); bride.scale.setScalar(.001); garland.visible = false; }
      else { groom.position.set(-.65, 4.05, 0); groom.scale.setScalar(Math.max(.001, 1.8 * top)); bride.position.set(.65, 4.05, 0); bride.scale.setScalar(Math.max(.001, 1.8 * top)); garland.visible = top > .5; } };
  },
  draw(k) {
    const { g, t, s } = k, J = s.my, P = k.P;
    if (t >= s.gst) { k.tag('the groom', [2.3, -3.0, .5], 'r', { k: cl((t - s.gst - .4) / .3), z: 58 }); return; }
    const q = J.pair(t), at = i => P([GX(i), GY(i) + .3, .1]);
    const line = (i, j, a, w = 6, casing = skin.casing) => { if (a <= 0) return; const p = at(i), r = at(j); k.seg(p[0], p[1], lerp(p[0], r[0], a), lerp(p[1], r[1], a), 'r', w, { casing }); };
    // some know each other
    if (t > J.some && t < J.count) [[2, 3], [11, 22], [14, 5], [26, 27], [33, 44], [38, 29], [50, 41], [47, 57], [18, 9]].forEach(([a, b], n) => line(a, b, cl((t - J.some - n * .09) / .25), 10));
    // one guest counts
    const C0 = 24, KNOWS = [13, 15, 26, 33, 31];
    if (t > J.count && t < J.two) KNOWS.forEach((j, n) => line(C0, j, cl((t - J.how - n * .22) / .2), 10));
    // everybody knows 59
    if (t > J.every && t < J.big) { const a = 1 - cl((t - J.l8 - .8) / .5) * .5; g.save(); g.globalAlpha *= a; for (let i = 0; i < 59; i++) line(59, i, cl((t - J.every - (58 - i) * .008) / .3), 4, null); g.restore(); }
    if (q < .6 && t > J.count) {
      for (let i = 0; i < 60; i++) {
        const c = P([GX(i), GY(i) - .28, .1]); let str = '?', hot = false, a = cl((t - J.count - i * .006) / .2) * (1 - q / .6);
        if (i === C0 && t > J.how && t < J.two) str = String(KNOWS.filter((_, n) => t > J.how + n * .22 + .15).length);
        const given = i === 0 ? J.no : i === 59 ? J.all : J.diff + i * .012; if (t > given) str = String(i);
        if (i === 0 && t > J.no && t < J.diff) hot = true; if (i === 59 && ((t > J.all && t < J.diff) || (t > J.l7 && t < J.l8))) hot = true;
        if (i === C0 && t > J.how && t < J.two) hot = true;
        if (t > J.two && t < J.no - .4 && (i === 22 || i === 37)) hot = true;
        if (t > J.back) { if (i === 0) { str = t > J.m2 ? '15' : '?'; hot = true; } if (i === 15 && t > J.m2) hot = true; }
        const bump = t > J.could && t < J.could + 1.8 ? 5 * sin(PI * cl((t - J.could - i * .016) / .3)) : t > J.l8 && t < J.l8 + 1.5 ? 6 * sin(PI * cl((t - J.l8 - i * .012) / .3)) : 0;
        if (a <= .01) continue; const h = 23 + bump, wd = 40 + bump;
        k.pts([[c[0] - wd, c[1] - h], [c[0] + wd, c[1] - h], [c[0] + wd, c[1] + h], [c[0] - wd, c[1] + h]], BK, 4, { close: 1, fill: hot ? RED : CR, casing: null, a });
        word(g, str, c, 44, hot ? CR : BK, a);
      }
      // nobody can have zero
      if (t > J.z && t < J.big) { const c = P([GX(0), GY(0) - .28, .1]); k.cross(c[0], c[1], 40, BK, cl((t - J.z) / .3), 12); }
    }
    if (t > J.two && t < J.no - .4) { for (const i of [22, 37]) { const c = P([GX(i), GY(i) + .05, .1]); ring(k, c[0], c[1], 62, 72, cl((t - J.two) / .3), 9); } k.tag('same?', [540, P([0, 0, .2])[1]], 'r', { k: cl((t - J.two - .2) / .3), z: 70 }); }
    if (t > J.back && t > J.sixty && t < J.m2) { const c = P([GX(0), GY(0) + .05, .1]); ring(k, c[0], c[1], 62, 72, cl((t - J.sixty) / .3), 9); k.tag('1 left over', [GX(0) + 1.4, GY(0) + .1, .3], 'r', { k: cl((t - J.sixty) / .3), z: 52 }); }
    if (t > J.m2) { const a = at(0), b = at(15); k.seg(a[0], a[1], lerp(a[0], b[0], cl((t - J.m2) / .35)), lerp(a[1], b[1], cl((t - J.m2) / .35)), 'r', 9); for (const i of [0, 15]) { const c = P([GX(i), GY(i) + .02, .1]); ring(k, c[0], c[1], 60, 70, cl((t - J.m2 - .2) / .3), 10); }
      for (const i of [0, 15]) { const c = P([GX(i), GY(i) - .28, .1]), e = cl((t - J.match) / .3); if (e > 0) { const h = 23 + 16 * back(e), wd = 40 + 24 * back(e); k.pts([[c[0] - wd, c[1] - h], [c[0] + wd, c[1] - h], [c[0] + wd, c[1] + h], [c[0] - wd, c[1] + h]], BK, 5, { close: 1, fill: RED, casing: null }); word(g, '15', c, 44 + 22 * e, CR); } } }
    // the two that can't both be there
    if (q > .8) { const a = cl((q - .8) * 5); k.tag('0', [-2.3, -1.7, .7], 'w', { k: a, z: 130 }); k.tag('59', [2.3, -1.7, .7], 'w', { k: a, z: 130 });
      k.tag('knows nobody', [-2.4, 2.0, .7], 'w', { k: a, z: 46 }); k.tag('knows everyone', [2.3, 2.0, .7], 'w', { k: a * cl((t - J.b59) / .3), z: 46 });
      if (t > J.b59) { const p = P([1.8, .7, .9]), r = P([-1.8, .7, .9]); k.arrow(p[0], p[1], r[0], r[1], 'r', 13, { k: cl((t - J.b59) / .5), h: 40 }); }
      if (t > J.same) { const m = P([0, .7, 1]); k.cross(m[0], m[1], 75, BK, cl((t - J.same) / .3), 24); k.tag('never both', [0, -.6, 1], 'r', { k: cl((t - J.same - .2) / .3), z: 54 }); } }
  },
});

// ------------------------------------------------------------------ 466 · eight plates, four stone stands. The real 33 moves: top four in 9, bottom four in 15, top four in 9
const hanoi = (d, a, b, via, out) => { if (!d.length) return out; const big = d[d.length - 1], rest = d.slice(0, -1); hanoi(rest, a, via, b, out); out.push([big, a, b]); hanoi(rest, via, b, a, out); return out; };
const four = (d, a, b, x, y, out) => { hanoi(d.slice(0, 2), a, x, y, out); hanoi(d.slice(2), a, b, y, out); hanoi(d.slice(0, 2), x, b, y, out); return out; };
const M1 = four([0, 1, 2, 3], 0, 1, 2, 3, []), M2 = hanoi([4, 5, 6, 7], 0, 3, 2, []), M3 = four([0, 1, 2, 3], 1, 3, 0, 2, []), ALL = [...M1, ...M2, ...M3], M255 = hanoi([0, 1, 2, 3, 4, 5, 6, 7], 0, 2, 1, []).slice(0, 14);
const statesOf = mv => { let st = [[7, 6, 5, 4, 3, 2, 1, 0], [], [], []]; const out = [st]; for (const [p, a, b] of mv) { st = st.map(x => [...x]); if (st[a].pop() !== p) throw new Error('bad move'); if (st[b].length && st[b][st[b].length - 1] < p) throw new Error('big on small'); st[b].push(p); out.push(st); } return out; };
const ST = statesOf(ALL), ST3 = statesOf(M255), PX = j => (j - 1.5) * 2.55, BASE = -1.7, TH = .42, PR_ = i => .42 + i * .11;
const plateFig = i => { const r = PR_(i), dark = i < 4, c = dark ? BK : CM, d = dark ? CM : BK; return G(C(r, r * .9, TH * .8, c, 0, 0, 0, 36), C(r * 1.02, r * 1.02, TH * .14, c, 0, TH * .8, 0, 36), T(r * .97, .022, d, 0, TH * .5, 0, 48).rx(PI / 2)); };
// where every plate is, p moves into a list
const spread = (mv, states, p) => { const n = Math.min(mv.length, Math.floor(p)), f = n < mv.length ? p - n : 0, st = states[n], at = []; st.forEach((col, j) => col.forEach((i, h) => at[i] = [PX(j), BASE + h * TH])); if (f > 0) { const [i, a, b] = mv[n], y0 = at[i][1], y1 = BASE + states[n + 1][b].indexOf(i) * TH, top = 2.1; const u = cl(f / .3), v = eio(cl((f - .25) / .5)), d = cl((f - .7) / .3); at[i] = [lerp(PX(a), PX(b), v), f < .5 ? lerp(y0, top, eio(u)) : lerp(top, y1, eio(d))]; } return at; };
F.QQ466 = lesson({
  skin, n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Sequences'], mood: 'day', look: LOOK, post: vase(clay), music: 'march*.45', cy: [820, 960, 640], y0: 990, rowH: 62,
  facts: [['2@8', '', '8 plates', 'r'], ['4@255', '3 spots', '255', 'r'], ['5@4', '4 spots', '?', 'r']],
  work: [['8@Get', 'top 4, four spots: ', '8@9', '{r|9}'], ['9@Now', 'bottom 4, three spots: ', '9@15', '{r|15}'], ['10@Then', 'top 4 back: ', '10@9', '{r|9}'], ['11@9', '9 + 15 + 9']], answer: ['12@33', '33 moves'],
  cast: { w: ['s3 h:curly/black t:robe/white l:white f:brown mo:black nomark', 0, 0, 0, { to: 'cam', arm: 'shrug', nolook: 1 }] }, acts: { 13: 'w:flat+shrug', 14: 'w:flat+hips' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, 30, .2, WALL, 0, -14, -2), B(30, .1, 5, BK, 0, -3.45, -.5), B(40, 6, 5, '#a39a8f', 0, -9.5, -.5));
    // a row of shelves with jars behind, a kitchen
    for (const q of [-1, 1]) s.add(column(q * 5.9, -1.4, -3.4, 8.2));
    s.add(B(12.4, .18, .6, BK, 0, 4.55, -1.6), B(12.4, .5, .4, CM, 0, 4.73, -1.7), ...N(15, i => B(.12, .4, .05, BK, -5.6 + i * .8, 4.78, -1.48)));
    const stand = j => G(B(2.42, .16, 2.1, CM, 0, BASE - .16, 0), B(2.46, .05, 2.14, BK, 0, BASE - .21, 0), C(.72, .82, 1.54, CM, 0, -3.4, 0, 24), ...[-2, -1, 0, 1, 2].map(i => B(.05, 1.3, .04, BK, i * .26, -3.28, .8))).at(PX(j), 0, 0);
    const stands = N(4, j => { const o = stand(j); s.add(o); return o; }); const plates = N(8, i => { const o = plateFig(i); s.add(o); return o; });
    const J = s.my = { big: w(2, 'biggest'), other: w(2, 'another'), one: w(3, '1'), nev: w(3, 'never'), l4: w(4), n255: w(4, '255'), l5: w(5), four: w(5, '4'), split: w(7, 'Split'), l7: w(7), g: w(8, 'Get'), e8: s.u[7].e - .15, now: w(9, 'bottom'), e9: s.u[8].e - .1, then: w(10, 'bring'), e10: s.u[9].e - .1, a: w(11, '9'), b: w(11, '15'), c: w(11, '9#2'), ans: w(12, '33') };
    s.my.p = t => t < J.now ? 9 * cl((t - J.g) / (J.e8 - J.g)) : t < J.then ? 9 + 15 * cl((t - J.now) / (J.e9 - J.now)) : 24 + 9 * cl((t - J.then) / (J.e10 - J.then));
    s.sfx.push({ n: 'click', t: J.one + .4, g: .5 }, { n: 'wrong', t: J.nev + .45, g: .35 }, { n: 'swoop', t: J.four, g: .5 }, { n: 'slide', t: J.split, g: .5 });
    for (const [a, b, n] of [[J.g, J.e8, 9], [J.now, J.e9, 15], [J.then, J.e10, 9]]) N(n, i => s.sfx.push({ n: 'click', t: a + (b - a) * (i + .95) / n, g: .25 }));
    const him = guest(s, 'w', { x: 330, y: 575, h: 230, from: 'left', keep: 1 });
    open(s, 'AQR', 'Eight plates, four spots #466', [[{ t: .95 }, { at: [0, 0, 0], el: 7, h: 19.3 }, 1.75]], .6, .1);
    return t => { him(t);
      stands[3].position.y = -5 * (1 - eo((t - J.four + .1) / .5)); stands[3].visible = t > J.four - .1;
      let at;
      if (t >= J.g) at = spread(ALL, ST, J.p(t));
      else if (t >= J.l4 && t < J.l5) { const p = 14 * Math.min(cl((t - J.l4) / Math.max(.6, J.n255 - J.l4)), 1 - cl((t - J.l5 + .7) / .65)); at = spread(M255, ST3, p); }
      else { at = spread([], ST, 0);
        // one at a time, and never a big one on a small one
        const go = eio((t - J.one) / .5) - eio((t - J.l4 + .5) / .4); if (go > 0) at[0] = [lerp(PX(0), PX(1), go), lerp(BASE + 7 * TH, BASE, go) + 2.2 * sin(PI * go)];
        const tr = eio((t - J.nev) / .55) - eio((t - J.nev - 1.3) / .4); if (tr > 0 && t < J.l4) at[1] = [lerp(PX(0), PX(1), tr), lerp(BASE + 6 * TH, BASE + TH, tr) + 2.0 * sin(PI * tr)]; }
      const lift = eio((t - J.split) / .4) * (1 - eio((t - J.g + .4) / .35));
      plates.forEach((o, i) => { let [x, y] = at[i]; if (i < 4 && t < J.g) y += .75 * lift; let sc = 1; if (i === 7 && t > J.big && t < J.big + 1) sc += .12 * sin(PI * (t - J.big)); o.position.set(x, y, 0); o.scale.set(sc, 1, sc); }); };
  },
  draw(k) {
    const { g, t, s } = k, J = s.my, P = k.P; if (t >= s.gst) return;
    if (t > J.big && t < J.one) k.tag('biggest', [PX(1), BASE + .2, 1], 'r', { k: cl((t - J.big) / .3), z: 50 });
    if (t > J.other && t < J.one) { const a = P([PX(0) + .4, 2.0, 0]), b = P([PX(2), -.2, 0]); k.arrow(a[0], a[1], b[0], b[1], 'r', 12, { k: cl((t - J.other) / .4), h: 36 }); }
    if (t > J.nev + .45 && t < J.nev + 1.7) { const c = P([PX(1), BASE + TH, 1]); k.cross(c[0], c[1], 70, 'r', cl((t - J.nev - .45) / .25), 20); }
    if (t > J.l4 && t < J.l5) { const v = Math.round(255 * cl((t - J.l4) / Math.max(.6, J.n255 - J.l4))); k.tag(`3 spots: {r|${v}} moves`, [0, 3.1, 0], 'w', { z: 62 }); }
    if (t > J.four && t < J.l7) { k.tag('4 spots: {r|?} moves', [0, 3.1, 0], 'w', { k: cl((t - J.four) / .3), z: 62 }); const c = P([PX(3), -.2, 0]); ring(k, c[0], c[1], 118, 150, cl((t - J.four - .2) / .4), 9); }
    const lift = cl((t - J.split) / .4) * (1 - cl((t - J.g + .4) / .35));
    if (lift > 0) { k.line([PX(0) - 1.3, BASE + 4 * TH + .35, 1.2], [PX(0) + 1.6, BASE + 4 * TH + .35, 1.2], 'r', 10, { k: lift }); k.tag('top 4', [PX(1) - .2, BASE + 6 * TH + .75, 1], 'r', { k: lift, z: 58 }); k.tag('bottom 4', [PX(1), BASE + 2 * TH, 1], 'w', { k: lift, z: 58 }); }
    const count = (a, b, n, label) => k.tag(`${label}: {r|${Math.floor(n * cl((t - a) / (b - a)) + 1e-6)}} moves`, [0, 3.1, 0], 'w', { z: 60 });
    if (t > J.g && t < J.now) count(J.g, J.e8, 9, 'top 4');
    else if (t >= J.now && t < J.then) { count(J.now, J.e9, 15, 'bottom 4'); k.tag('top 4 wait here', [PX(1), BASE - .75, 1.2], 'w', { z: 40 }); }
    else if (t >= J.then && t < J.a) count(J.then, J.e10, 9, 'top 4');
    if (t > J.a) { const gone = 1 - cl((t - J.ans) / .25); [['9', J.a, -2.6], ['+ 15', J.b, 0], ['+ 9', J.c, 2.5]].forEach(([str, a, x]) => k.tag(str, [x, 3.0, 0], 'w', { k: cl((t - a) / .25), a: gone, z: 76 })); if (t > J.ans) k.tag('{r|33} moves', [0, 3.0, 0], 'w', { k: cl((t - J.ans) / .3), z: 96 }); }
  },
});

// ------------------------------------------------------------------ 402 · two painted jugs under a lion spout. The water is real: it stays level while a jug tips
const LH = .25, JW = 1.1, FLOOR = -2.15, HOME = [[-2.45, 11], [2.15, 12]];
const inner = cap => { const H = cap * LH; return [[-JW + .25, 0], [JW - .25, 0], [JW, .25], [JW, H], [-JW, H], [-JW, .25]].map(([x, y]) => [x, y - H / 2]); };
const jug = cap => { const H = cap * LH, h = H / 2; const out = [[-.95, -h - .16], [.95, -h - .16], [JW + .16, -h + .22], [JW + .16, h - .05], [JW + .34, h + .26], [JW + .08, h + .26], [JW - .02, h + .04], [-JW + .02, h + .04], [-JW - .08, h + .26], [-JW - .34, h + .26], [-JW - .16, h - .05], [-JW - .16, -h + .22]];
  return G(poly(out, .16, BK, 0, 0, -.12), poly(inner(cap), .02, CM, 0, 0, -.02), poly([[-.62, -h - .16], [.62, -h - .16], [.85, -h - .42], [-.85, -h - .42]], .2, BK, 0, 0, -.1), B(1.6, .05, .05, CM, 0, -h - .34, .02), ...[-1, 1].map(q => T(.42, .09, BK, q * (JW + .2), h - .7, -.14, 20, undefined, PI).rz(-q * PI / 2))); };
const area = p => abs(p.reduce((a, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return a + x * v - u * y; }, 0)) / 2;
const below = (p, L) => { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (a[1] <= L) o.push(a); if ((a[1] <= L) !== (b[1] <= L)) o.push([lerp(a[0], b[0], (L - a[1]) / (b[1] - a[1])), L]); }); return o; };
// the jug's inside, moved and tipped, then filled level with this many litres
const water = (cap, amt, [cx, cy, th]) => { const p = inner(cap).map(([x, y]) => [cx + x * cos(th) - y * sin(th), cy + x * sin(th) + y * cos(th)]); if (amt <= .02) return { p: [], L: Math.min(...p.map(q => q[1])) }; const want = area(p) * Math.min(1, amt / cap); let lo = Math.min(...p.map(q => q[1])), hi = Math.max(...p.map(q => q[1])); for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; area(below(p, m)) < want ? lo = m : hi = m; } return { p: below(p, hi), L: hi }; };
// where the jugs are at time t, what is in them, and what is running
const jugs = (J, t) => { const amt = [0, 0], pose = HOME.map(([x, cap]) => [x, FLOOR + cap * LH / 2, 0]), flow = []; let steps = 0;
  for (const e of J.ev) { if (t < e.t) break; const u = cl((t - e.t) / e.d), m = eio(cl(u / .3)) * (1 - eio(cl((u - .75) / .25))), f = cl((u - .28) / .47); if (e.count && u > .6) steps++;
    const was = [...amt]; if (e.k === 'fa') amt[0] = lerp(was[0], 11, f); else if (e.k === 'fb') amt[1] = lerp(was[1], 12, f); else if (e.k === 'da') amt[0] = lerp(was[0], 0, f); else if (e.k === 'db') amt[1] = lerp(was[1], 0, f); else { const v = Math.min(was[0], 12 - was[1]); amt[0] = was[0] - v * f; amt[1] = was[1] + v * f; }
    if (u < 1) { const i = e.k === 'fb' || e.k === 'db' ? 1 : 0; const to = e.k === 'ab' ? [HOME[1][0] - 2.0, 2.05, -1.5] : e.k === 'da' ? [-2.9, 1.0, 1.9] : e.k === 'db' ? [2.3, 1.3, -1.9] : null; if (to) pose[i] = pose[i].map((v, n) => lerp(v, to[n], m)); if (f > 0 && f < 1) flow.push(e.k); } }
  return { amt, pose, flow, steps }; };
F.QQ402 = lesson({
  skin, n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Brainteasers'], mood: 'day', look: LOOK, post: vase(clay), music: 'quirky*.45', cy: [830, 960, 662], y0: 990, rowH: 62,
  facts: [['2@11', '', '11 L jug', 'r'], ['2@12', '', '12 L jug', 'r'], ['3@step', '', 'each move: 1 step', 's']],
  work: [['7@4', 'first 4 steps: {r|10} L'], ['8@9', 'next 4 steps: {r|9} L'], ['10@8', 'again: {r|8} L, ', '10@7', 'again: {r|7} L'], ['11@4', '4 lots of 4 steps']], answer: ['12@16', '16 steps'],
  cast: { v: ['s2 h:bun/black t:robe/white l:white f:brown lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 13: 'v:sus+shrug', 14: 'v:happy+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, 30, .2, WALL, 0, -14, -1.8), B(30, .12, 3, BK, 0, FLOOR - .6, -.3), B(40, 8, 3, '#a39a8f', 0, FLOOR - 8.6, -.3));
    for (const q of [-1, 1]) s.add(column(q * 5.9, -1.2, FLOOR - .5, 7.4));
    s.add(B(12.4, .16, .4, BK, 0, 4.75, -1.4), B(12.4, .5, .3, CM, 0, 4.91, -1.45), ...N(15, i => B(.12, .4, .05, BK, -5.6 + i * .8, 4.96, -1.28)));
    // the lion's head the water comes from
    const lion = G(...N(12, i => { const a = TAU * i / 12; return poly([[-.14, 0], [.14, 0], [0, .34]], .1, BK, .48 * cos(a), .48 * sin(a), -.06).rz(a - PI / 2); }), S(.52, BK, 0, 0, -.2, 2), S(.38, CM, 0, 0, .12, 2), ...[-1, 1].flatMap(q => [S(.06, BK, q * .15, .1, .49, 1), S(.1, CM, q * .3, .33, .2, 1)]), S(.13, BK, 0, -.19, .44, 2)).at(HOME[0][0], 2.35, -.4); s.add(lion);
    const A = jug(11), Bj = jug(12); s.add(A, Bj);
    const J = s.my = { lines: w(2, 'lines'), a: w(2, '11'), b: w(2, '12'), l4: w(4), seven: w(4, '7'), room: w(6, 'room'), ten: w(7, '10'), four: w(7, '4'), nine: w(8, '9'), every: w(9, 'every'), lose: w(9, 'lose'), eight: w(10, '8'), sev: w(10, '7'), lots: w(11, '4'), ans: w(12, '16') };
    const raw = [['fa', w(3, 'fill')], ['da', w(3, 'tip')], ['fa', w(3, 'pour') - .35], ['ab', w(3, 'pour') + .35], ['db', J.l4 - .1],
      ['fa', w(6, 'Fill'), 1], ['ab', w(6, 'pour'), 1], ['fa', w(7, 'fill'), 1], ['ab', w(7, 'top'), 1], ['db', w(8, 'tip'), 1], ['ab', w(8, 'pour'), 1], ['fa', w(8, 'Fill'), 1], ['ab', w(8, 'top'), 1]];
    const quick = (a, b) => ['db', 'ab', 'fa', 'ab'].forEach((q, i) => raw.push([q, a + i * (b - a) / 4, 1])); quick(w(10, 'Do'), Math.max(w(10, 'Do') + 1.4, J.eight)); quick(w(10, 'again#2') - .15, Math.max(w(10, 'again#2') + 1.25, J.sev));
    J.ev = raw.map(([k, t, count], i) => ({ k, t, count, d: Math.max(.18, Math.min(1.0, (raw[i + 1] ? raw[i + 1][1] : t + 9) - t)) }));
    for (const e of J.ev) s.sfx.push({ n: e.k[0] === 'd' ? 'whoosh' : 'splash', t: e.t + e.d * .3, g: e.count ? .25 : .2 });
    const cup = G(C(.14, .07, .17, BK, 0, 0, 0, 20), C(.02, .02, .09, BK, 0, -.09, 0, 8)).at(0, .72, .5); s.P.v.root.add(cup);
    const her = guest(s, 'v', { x: 310, y: 570, h: 225, from: 'left', keep: 1 }); const g0 = s.gst;
    open(s, 'BARCLAYS', 'Seven litres #402', [[{ t: .95 }, { at: [0, 0, 0], h: 19.2 }, 1.75]]);
    J.now = t => { const q = jugs(J, t); if (t >= g0) { const e = eio((t - g0) / .45); q.amt = [lerp(q.amt[0], 11, e), q.amt[1]]; q.pose = [[lerp(HOME[0][0], 2.4, e), q.pose[0][1], 0], [lerp(HOME[1][0], 9, e), q.pose[1][1], 0]]; q.flow = []; } return q; };
    return t => { her(t); const q = J.now(t); [A, Bj].forEach((o, i) => { const [x, y, th] = q.pose[i]; o.position.set(x, y, i === 0 && abs(th) > .05 ? .4 : 0); o.rotation.z = th; }); lion.visible = t < g0; };
  },
  draw(k) {
    const { g, t, s } = k, J = s.my, P = k.P, q = J.now(t), quip = t >= s.gst; if (t < 2.4) return;
    const W = [water(11, q.amt[0], q.pose[0]), water(12, q.amt[1], q.pose[1])];
    W.forEach(w => { if (w.p.length < 3) return; const pts = w.p.map(([x, y]) => P([x, y, .03])); k.pts(pts, BLUE, 3, { close: 1, fill: BLUE, casing: null }); const top = w.p.filter(p => abs(p[1] - w.L) < 1e-4).map(([x, y]) => P([x, y - .05, .03])); if (top.length > 1) { top.sort((a, b) => a[0] - b[0]); k.seg(top[0][0] + 8, top[0][1], top[top.length - 1][0] - 8, top[top.length - 1][1], BLUE2, 7, { casing: null }); } });
    const stream = (a, b) => { const pts = N(9, i => { const u = i / 8; return P([lerp(a[0], b[0], u), lerp(a[1], b[1], u * u), .5]); }); k.pts(pts, BLUE, 16, { casing: '#10447a' }); k.pts(pts.map(([x, y], i) => [x + 3 * sin(t * 25 + i), y]), BLUE2, 4, { casing: null }); };
    const lip = i => { const [x, y, th] = q.pose[i], cap = HOME[i][1], sg = th < 0 ? 1 : -1, lx = sg * (JW + .1), ly = cap * LH / 2 + .15; return [x + lx * cos(th) - ly * sin(th), y + lx * sin(th) + ly * cos(th)]; };
    for (const f of q.flow) { if (f === 'fa') stream([HOME[0][0], 2.15], [HOME[0][0], W[0].L]); else if (f === 'fb') stream([HOME[0][0] + .1, 2.15], [HOME[1][0], W[1].L]); else if (f === 'ab') stream(lip(0), [HOME[1][0] - .2, W[1].L]); else { const i = f === 'db' ? 1 : 0, a = lip(i); stream(a, [a[0] + (i ? .7 : -.5), FLOOR - .5]); } }
    // what each jug holds
    if (!quip) HOME.forEach(([x, cap], i) => k.tag(`${cap} litres`, [x, FLOOR - .14, .3], 'w', { k: cl((t - (i ? J.b : J.a)) / .3), z: 48 }));
    else { k.tag('{r|11}', [2.4, FLOOR + 1.4, .3], 'w', { k: cl((t - s.gst - .45) / .3), z: 110 }); return; }
    if (t > J.lines && t < J.lines + 1.5) HOME.forEach(([x, cap]) => { for (const n of [3, 6, 9]) k.line([x - .8, FLOOR + n * LH, .1], [x - .1, FLOOR + n * LH, .1], BK, 7, { casing: null, dash: [12, 10] }); const c = P([x - .45, FLOOR + 6 * LH, .1]); k.cross(c[0], c[1], 66, 'r', cl((t - J.lines - .1) / .25), 16); });
    // litres in each jug
    if (t > s.u[5].s) HOME.forEach(([x, cap], i) => { const [px, py, th] = q.pose[i], a = q.amt[i]; if (abs(th) > .05 || a < .5 || abs(a - Math.round(a)) > .05) return; k.tag(String(Math.round(a)), [x, FLOOR + Math.max(.5, a * LH / 2), .4], 'w', { z: 72 }); });
    if (t > J.l4 && t < s.u[5].s) { const y = FLOOR + 7 * LH; HOME.forEach(([x]) => k.line([x - JW, y, .2], [x + JW, y, .2], 'r', 9, { k: cl((t - J.seven) / .35), dash: [20, 14] })); HOME.forEach(([x]) => k.tag('{r|7 L ?}', [x, y + .5, .3], 'w', { k: cl((t - J.seven - .1) / .3), z: 58 })); }
    if (t > J.room && t < s.u[6].s + .5) { k.dim([HOME[1][0] + JW - .25, FLOOR + 11 * LH, .3], [HOME[1][0] + JW - .25, FLOOR + 12 * LH, .3], '', 'r', { k: cl((t - J.room) / .3) }); k.tag('room for {r|1}', [HOME[1][0], FLOOR + 12 * LH + .65, .3], 'w', { k: cl((t - J.room) / .3), z: 52 }); }
    // the step counter and what's left every four steps
    if (t > s.u[5].s && t < J.lots) k.tag(`step {r|${q.steps}}`, [3.3, 2.75, .3], 'w', { z: 56 });
    [['10', J.ten], ['9', J.nine], ['8', J.eight], ['7', J.sev]].forEach(([str, a], i) => { const x = -3.6 + i * 2.4, y = -2.98; if (t < a) return; const four_ = t > J.lots + i * .18; k.tag(four_ ? '{r|4} steps' : `${str} L left`, [x, y, .3], i === 3 ? 'r' : 'w', { k: cl((t - a) / .3), z: 46 });
      if (i === 1 && t > J.lose && t < J.eight) k.tag('{r|1} less every 4 steps', [-.7, 3.05, .3], 'w', { k: cl((t - J.lose) / .3), z: 46 }); });
    if (t > J.lots) k.tag('4 × 4 = {r|16}', [.1, 2.3, .3], 'w', { k: cl((t - J.lots - .5) / .3), z: 80 });
  },
});
export default F;
