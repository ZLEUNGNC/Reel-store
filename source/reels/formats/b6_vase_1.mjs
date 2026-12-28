// Greek vase, sixth batch (filter: vase). Works from brightness: near white = cream, mid grey = clay, near black = black. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, lathe, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rod, setRod } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.2, 1.2, .4], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', CR = '#f8e8c6', INKR = '#9c1c08', LT = '#d5cdc0';
const sign_ = (s, firm, title, y, z, fz = .12) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, y, z);
const word = (g, str, p, z, c, a = 1) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, p[0], p[1] + z * .04); g.restore(); };
const disc = (g, x, y, r, str, { a = 1, fill = CR, c = BK, z = r * 1.35, e = 1 } = {}) => { if (a <= .01 || e <= .01) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(e, e); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = BK; g.fill(); g.beginPath(); g.arc(0, 0, r - 6, 0, TAU); g.fillStyle = fill; g.fill(); g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .05); g.restore(); };
const oval = (k, x, y, rx, ry, q = 1, lw = 10, c = 'r') => { if (q <= 0) return; k.pts(N(37, i => { const a = -PI / 2 + TAU * cl(q) * i / 36; return [x + rx * cos(a), y + ry * sin(a)]; }), c, lw); };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? 0 : q >= 1 ? 1 : back(q); };
// 1 while t is between a and b
const during = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// a path through keys [time, [x, y, z], seconds]
const along = (keys, t) => { let v = keys[0][1], moving = 0; for (const [a, b, d = .6] of keys.slice(1)) { if (t < a) break; const q = cl((t - a) / d); moving = q < 1 ? q : 0; v = v.map((x, i) => lerp(x, b[i], eio(q))); } return { v, moving }; };

// ------------------------------------------------------------------ 12 · ten people stand in a ring on a round floor, as five couples. Handshakes are bars on the floor between them
const RR = 2.6, ang = j => (18 + 36 * j) * PI / 180, at12 = (j, r = RR, y = 0) => [r * sin(ang(j)), y, -r * cos(ang(j))];
const IDS = ['p8', 'p0', 'p7', 'p1', 'me', 'w', 'p6', 'p2', 'p5', 'p3'], NUM = { p8: '8', p0: '0', p7: '7', p1: '1', w: '4', p6: '6', p2: '2', p5: '5', p3: '3' };
const man = (skinTone, hair) => `${skinTone} h:${hair} t:robe/char/white l:white f:brown nomark`, wom = (skinTone, hair) => `${skinTone} h:${hair} t:robe/white l:white f:brown lash nomark`;
const SPEC = [man('s2', 'curly/black'), wom('s3', 'bun/black'), wom('s2', 'long/black'), man('s4', 'crop/black'), man('s3', 'crop/brown'), wom('s2', 'bun/brown'), man('s2', 'mop/black'), wom('s4', 'braids/black'), wom('s3', 'pony/black'), man('s2', 'spiky/black')];
F.QQ12 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'folk*.45', cy: [830, 940, 655], y0: 990,
  facts: [['2@4', 'couples', '5', 'r'], ['2@nobody', 'never', 'your own partner'], ['3@9#2', '9 answers', 'all different', 'r']],
  work: [['8@couple', 'a couple: {r|8 + 0}'], ['10@7#2', 'then {r|7 + 1}', '10@6', ', {r|6 + 2}', '10@5', ', {r|5 + 3}'], ['11@4#2', 'left over: your partner, {r|4}']], answer: ['12@4', 'your partner shook 4'],
  cast: Object.fromEntries(IDS.map((id, j) => [id, [SPEC[j], at12(j)[0], at12(j)[2], -at12(j)[0] * 4, { to: 'cam', arm: 'rest', nolook: 1 }]])),
  acts: { 2: 'me:happy, w:happy', 3: 'me:think', 4: 'w:smile', 7: 'p8:happy', 11: 'w:smile', 13: 'w:flat+sit+rub+look>cam', 14: 'w:sad+sit+rub' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, -.6, 0));
    s.add(C(3.5, 3.5, .4, LT, 0, -.4, 0, 64), T(3.5, .06, BK, 0, 0, 0, 72).rx(PI / 2), T(3.25, .03, BK, 0, .005, 0, 72).rx(PI / 2), T(.5, .04, BK, 0, .005, 0, 40).rx(PI / 2));
    // ---- when
    const J = s.J = {
      come: w(2, 'other', -.3), shake: w(2, 'shake'), own: w(2, 'own'), asked: w(3, '9'), diff: w(3, 'different'), q: w(4, 'partner'),
      most: w(6, '8', -.3), list: w(6, 'So'), z0: w(6, '0'), z1: w(6, '1'), z2: w(6, '2'), up: w(6, 'way'),
      t8: w(7, '8'), fan8: w(7, 'everybody'), but: w(7, 'except'), nob: w(8, 'nobody'), t0: w(8, '0'), tie8: w(8, 'couple'),
      home: w(9, 'home'), lost: w(9, 'lost'),
      t7: w(10, '7', -.3), fan7: w(10, 'shaken'), t1: w(10, '1', -.3), tie7: w(10, 'couple'), go7: w(10, 'And'),
      t6: w(10, '6', -.3), t2: w(10, '2', -.2), go6: w(10, 'Then'), t5: w(10, '5', -.3), t3: w(10, '3', -.2), go5: w(11, 'gone', -.3),
      t4: w(11, '4#2', -.3), mine: w(11, 'partner'), quip: w(13, null, -.6),
    };
    J.fan6 = J.t6 + .35; J.fan5 = J.t5 + .35; J.tie6 = J.t2 + .45; J.tie5 = J.t3 + .45;
    s.tok = { p8: J.t8, p0: J.t0, p7: J.t7, p1: J.t1, p6: J.t6, p2: J.t2, p5: J.t5, p3: J.t3, w: J.t4 };
    const leave = s.leave = { p8: J.home, p0: J.home, p7: J.go7, p1: J.go7, p6: J.go6, p2: J.go6, p5: J.go5, p3: J.go5 };
    // ---- where everybody is: couples walk in from the sides, and go home the same way
    s.spot = (j, t) => { const id = IDS[j], home = at12(j), side = home[0] > 0 ? 1 : -1; let k = 0; if (id !== 'me' && id !== 'w') { k = 1 - eo((t - J.come - (j % 5) * .06) / 1.1); if (leave[id]) k = Math.max(k, ei((t - leave[id]) / 1.0)); } return { x: home[0] + side * 4.6 * k, y: k > 0 && k < 1 ? .09 * abs(sin(t * 11 + j)) : 0, z: home[2], k }; };
    const pose = s.posePeople; s.posePeople = function (t, only) { IDS.forEach((id, j) => { const p = this.P[id], o = this.spot(j, t); p.home.x = o.x; p.home.y = o.y; p.home.z = o.z; p.root.visible = o.k < .995; }); return pose.call(this, t, only); };
    // ---- handshakes on the floor. [from slot, to slot, grow at, shrink at]
    const L = []; const fan = (a, list, on, off) => list.forEach((b, i) => L.push({ a, b, on: on + i * .07, off }));
    fan(0, [2, 3, 4, 5, 6, 7, 8, 9], J.most, J.list - .2);
    L.push({ a: 4, b: 1, on: J.shake, off: J.own - .2 }, { a: 2, b: 7, on: J.shake + .15, off: J.own - .2 }, { a: 8, b: 6, on: J.shake + .3, off: J.own - .2 }, { a: 4, b: 5, on: J.own, off: J.asked - .4 });
    fan(0, [2, 3, 4, 5, 6, 7, 8, 9], J.fan8, J.home + .15);
    fan(2, [4, 5, 6, 7, 8, 9], J.fan7, J.go7); fan(6, [4, 5, 8, 9], J.fan6, J.go6); fan(8, [4, 5], J.fan5, J.go5);
    L.forEach(l => { l.m = rod(at12(l.a), at12(l.b), .045, BK, 6); s.add(l.m); });
    const stool = G(C(.3, .26, .1, BK, 0, .36, 0, 20), C(.22, .22, .03, CM, 0, .46, 0, 20), ...[-1, 1].flatMap(a => [-1, 1].map(b => rod([a * .26, 0, b * .2], [a * .15, .4, b * .12], .04, BK, 6)))); s.add(stool);
    s.sfx.push({ n: 'swish', t: J.come, g: .3 }, { n: 'wrong', t: J.own + .3, g: .3 }, { n: 'pop', t: J.asked, g: .4 }, ...['t8', 't0', 't7', 't1', 't6', 't2', 't5', 't3'].map(n => ({ n: 'coin', t: J[n] + .45, g: .3 })), ...[J.home, J.go7, J.go6, J.go5].map(t => ({ n: 'swoop', t, g: .35 })), { n: 'ding', t: J.t4 + .5, g: .5 });
    const k0 = sign_(s, 'DEUTSCHE BANK', 'Nine different answers #12', 6, 3, .085), cam = (ppu, el = 33, x = 0, y = .8, z = 0) => ({ at: [x, y, z], el, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 6, 3], h: 6.04 }, 0], [{ t: 1.0 }, cam(150), 1.8], ['5+-.6', cam(160), 1.1], [{ t: J.quip }, cam(298, 14, at12(5)[0] + .1, .6, at12(5)[2]), 1]], .12);
    return t => {
      for (const l of L) { const g = eo((t - l.on) / .3) * (1 - eio((t - l.off) / .35)); l.m.visible = g > .01; if (g > .01) { const A = s.spot(l.a, t), Bt = s.spot(l.b, t), a = [A.x * .84, .04, A.z * .84], b = [Bt.x * .84, .04, Bt.z * .84]; setRod(l.m, a, a.map((v, i) => lerp(v, b[i], g))); } }
      const h = s.spot(5, t); stool.position.set(h.x - .02, 0, h.z - .06); stool.visible = t > J.quip;
    };
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J;
    const chest = j => { const o = s.spot(j, t); return P([o.x, o.y + .72, o.z + .34]); }, floor = (x, z) => P([x, .04, z]);
    const quip = cl((t - J.quip) / .3);
    // ---- you, and your partner
    const names = during(t, 1.6, w_(s, 4) - .3); const me = P([at12(4)[0], -.05, at12(4)[2] + .75]), her = P([at12(5)[0], -.05, at12(5)[2] + .75]);
    k.tag('you', me, 'w', { k: cl((t - w_(s, 2, 'You')) / .3), a: names, z: 48 }); k.tag('partner', her, 'w', { k: cl((t - w_(s, 2, 'partner')) / .3), a: names, z: 48 }); k.tag('partner', P([at12(5)[0] - 1.05, .5, at12(5)[2]]), 'r', { k: cl((t - J.mine) / .3), a: during(t, J.mine, J.quip), z: 48 });
    // ---- you can't shake your own partner
    const x = during(t, J.own + .25, J.asked - .4); if (x > 0) { const m = floor(0, at12(4)[2] * .84); k.cross(m[0], m[1], 38, 'r', x, 14); }
    // ---- numbers on shields
    const hi = during(t, J.q, J.most - .4);
    IDS.forEach((id, j) => {
      if (id === 'me') return; const o = s.spot(j, t); if (o.k > .9) return; const c = chest(j), tk = s.tok[id], got = cl((t - tk - .45) / .15);
      const q = pop(t, J.asked + j * .05); if (got < 1) disc(g, c[0], c[1], 44 * (id === 'w' ? 1 + .35 * hi : 1), '?', { e: q, a: (1 - got) * (id === 'w' ? 1 : 1 - .65 * hi) * (1 - .6 * during(t, J.most - .3, J.t8 - .1)), fill: id === 'w' && hi > .5 ? '#eeb27c' : CR });
      // the number flies out of the middle of the floor to whoever said it
      if (t >= tk) { const e = eio((t - tk) / .55), m = floor(0, 0); disc(g, lerp(m[0], c[0], e), lerp(m[1] - 30, c[1], e) - 60 * sin(PI * e), lerp(58, 46, e), NUM[id], { e: pop(t, tk, .2), a: id === 'w' ? 1 - quip : 1 }); }
    });
    if (hi > 0) { const c = floor(at12(5)[0], at12(5)[2]); oval(k, c[0], c[1], 100, 48, hi, 11); }
    // ---- the nine answers, laid out in the middle
    const list = during(t, J.list, J.t8 - .15); if (list > 0) for (let n = 0; n < 9; n++) { const a = n === 0 ? J.z0 : n === 1 ? J.z1 : n === 2 ? J.z2 : lerp(J.up, J.up + 1.1, (n - 3) / 5), m = floor(0, 0); disc(g, m[0] + (n % 3 - 1) * 112, m[1] + (Math.floor(n / 3) - 1) * 100 - 10, 46, String(n), { e: pop(t, a), a: list }); }
    const most = during(t, J.most + .5, J.list - .2); if (most > 0) { const m = floor(0, .3); disc(g, m[0], m[1], 66, '8', { a: most, fill: '#eeb27c' }); }
    // the 8's partner is the one with no line
    const lone = during(t, J.but, J.tie8); if (lone > 0) { const c = floor(at12(1)[0], at12(1)[2]); oval(k, c[0], c[1], 92, 44, lone, 11); }
    // ---- a couple: a red band joins the two
    const tie = (a, b, on, off) => { const q = during(t, on, off); if (q <= 0) return; const A = s.spot(a, t), Bt = s.spot(b, t); k.pts(N(9, i => { const u = i / 8, r = 1 + .14 + .06 * sin(PI * u); return P([lerp(A.x, Bt.x, u) * r, .06, lerp(A.z, Bt.z, u) * r]); }), 'r', 18, { a: q }); };
    tie(0, 1, J.tie8, J.home + .7); tie(2, 3, J.tie7, J.go7 + .6); tie(6, 7, J.tie6, J.go6 + .6); tie(8, 9, J.tie5, J.go5 + .6); tie(4, 5, J.mine, J.quip);
    // ---- everybody left has lost one
    const lost = during(t, J.lost, J.t7 - .1); if (lost > 0) [2, 3, 4, 5, 6, 7, 8, 9].forEach(j => { const c = chest(j); disc(g, c[0] + 66, c[1] - 30, 34, '−1', { a: lost, e: pop(t, J.lost + (j - 2) * .04), fill: INKR, c: CR, z: 36 }); });
  },
});
const w_ = (s, n, q) => s.wt(n, q);

// ------------------------------------------------------------------ 319 · a courtyard of 8 by 8. A watched square goes dark, a square watched twice gets a cream dot. Column 0 is on the left, row 0 at the front
const SQ = .5, cx319 = c => (c - 3.5) * SQ, cz319 = r => (3.5 - r) * SQ;
const sees = ([c, r], x, y) => x === c || y === r || abs(x - c) === abs(y - r);
const DIAG = [[0, 0], [2, 2], [3, 3], [4, 4], [6, 6]];
const guard = () => G(C(.215, .23, .018, BK, 0, 0, 0, 28), C(.185, .185, .022, CM, 0, 0, 0, 28), C(.085, .16, .34, BK, 0, 0, 0, 16), C(.125, .14, .05, CM, 0, .07, 0, 16), S(.105, CM, 0, .44, 0, 2), C(.112, .112, .07, BK, 0, .47, 0, 16), ...N(5, i => B(.05, .07, .17 - abs(i - 2) * .03, i % 2 ? CM : BK, (i - 2) * .045, .53, 0)), C(.11, .11, .04, CM, -.11, .24, .14, 20).rx(PI / 2), C(.045, .045, .05, BK, -.11, .24, .145, 14).rx(PI / 2), C(.016, .016, .85, BK, .16, 0, .03, 8), poly([[-.04, 0], [0, -.05], [.04, 0], [0, .13]], .03, BK, .16, .88, .03));
F.QQ319 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'spy*.45', cy: [800, 930, 585], y0: 990,
  facts: [['2@8', 'courtyard', '8 × 8', 'r'], ['2@every', 'watch', 'every square'], ['3@queen', 'guards see', 'like a queen']],
  work: [['6@28', 'middle: {r|28}', '6@22', ', corner: {r|22}'], ['8@62', '4 guards: {r|62} at best'], ['9@5', 'so at least {r|5}'], ['11@covered', '5 on a diagonal: all {r|64}']], answer: ['12@5', '5 guards'],
  cast: { k: ['s3 h:crop/black t:robe/char/white l:white f:brown mo:black nomark', 2.3, -1.3, -20, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 13: 'k:sus+point+look>cam', 14: 'k:smug+shrug' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, -.5, 0)); s.add(B(4.36, .3, 4.36, BK, 0, -.32, 0), B(4.18, .02, 4.18, CM, 0, -.02, 0), B(4.1, .02, 4.1, BK, 0, -.012, 0));
    const tiles = [], covs = [], dots = [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { s.add(B(SQ - .02, .03, SQ - .02, (x + y) % 2 ? CM : '#c0b5a6', cx319(x), 0, cz319(y))); const c = B(SQ - .02, .012, SQ - .02, (x + y) % 2 ? '#4d4039' : '#3a302b', cx319(x), .032, cz319(y)); s.add(c); covs.push(c); const d = C(.055, .055, .012, CM, cx319(x), .046, cz319(y), 14); s.add(d); dots.push(d); }
    // the pillar by the side wall
    s.add(G(C(.26, .3, .14, BK, 0, 0, 0, 24), C(.17, .19, 1.7, CM, 0, .14, 0, 24), ...N(6, i => B(.02, 1.66, .02, BK, .175 * sin(i * TAU / 6), .16, .175 * cos(i * TAU / 6))), B(.52, .12, .52, BK, 0, 1.84, 0), B(.44, .05, .44, CM, 0, 1.96, 0)).at(2.3, -.02, -.9).sc(.88));
    const J = s.J = {
      walk: w(2, 'putting'), cover: w(2, 'every'), up: w(3, 'Up'), side: w(3, 'sideways'), dg: w(3, 'diagonals'), clear: w(4),
      mid: w(6, 'middle', -.2), cnt: w(6, '28'), corner: w(6, 'corner', -.4), cornerC: w(6, '22'), back: w(6, 'So'),
      three: w(7, '3'), times: w(7, '3#2'), cross: w(7, 'lines'), twice: w(7, 'twice'),
      four: w(8, '4', -.2), best: w(8, '62'), bare: w(8, '2'), five: w(9, '5'), neat: w(9, 'neat'),
      diag: w(10, 'diagonal'), g0: w(10, '1', .1), sk1: w(10, 'Skip'), g2: w(10, '3'), sk2: w(10, 'Skip#2'), g6: w(10, '1#2'),
      row: w(11, 'row'), col: w(11, 'column'), dia: w(11, 'diagonal'), done: w(11, 'covered'), quip: w(13, null, -.6),
    };
    // ---- the five guards: where each one stands, from when. OFF = waiting outside the front wall
    const OFF = i => [(i - 2) * .7, -.02, 3.6], at = (c, r) => [cx319(c), .03, cz319(r)];
    const P0 = i => [[0, OFF(i), 0]];
    const G_ = [
      [...P0(0), [J.walk, at(3, 3), 1.1], [J.corner, at(0, 0), .7], [J.back, at(3, 3), .7], [J.three, at(2, 5), .6], [J.four, at(0, 0), .7], [J.neat, OFF(0), .7], [J.g0 - .5, at(0, 0), .5]],
      [...P0(1), [J.three + .15, at(5, 4), .6], [J.four, at(4, 1), .7], [J.neat, OFF(1), .7], [J.g2 - .4, at(2, 2), .5]],
      [...P0(2), [J.three + .3, at(3, 1), .6], [J.four, at(7, 4), .7], [J.neat, OFF(2), .7], [J.g2 - .15, at(3, 3), .5]],
      [...P0(3), [J.four, at(1, 7), .8], [J.neat, OFF(3), .7], [J.g2 + .1, at(4, 4), .5]],
      [...P0(4), [J.g6 - .4, at(6, 6), .6]],
    ];
    const men = G_.map(() => { const m = guard(); m.scale.setScalar(1.12); s.add(m); return m; });
    // ---- which squares are watched: [from, guards, how]
    const ST = [[0, []], [J.up, [[3, 3]], 'demo'], [J.clear, []], [J.mid + .5, [[3, 3]]], [J.corner, []], [J.corner + .65, [[0, 0]]], [J.back, []], [J.back + .65, [[3, 3]]], [J.three, []], [J.three + .9, [[2, 5], [5, 4], [3, 1]]], [J.four, []], [J.four + .8, [[0, 0], [4, 1], [7, 4], [1, 7]]], [J.neat, []], [J.row, DIAG, 'sweep']];
    s.state = t => { let a = ST[0]; for (const q of ST) if (t >= q[0]) a = q; return a; };
    const lit = s.lit = (t, x, y) => { const [from, gs, how] = s.state(t); let n = 0, when = 1e9; for (const [c, r] of gs) { if (!sees([c, r], x, y)) continue; const dist = Math.max(abs(x - c), abs(y - r)); let a; if (how === 'demo') a = x === c && y === r ? J.up : (x === c ? J.up : y === r ? J.side : J.dg) + dist * .08; else if (how === 'sweep') a = y === r ? J.row + x * .05 : x === c ? J.col + y * .05 : J.dia + dist * .09; else a = from + dist * .07; if (t >= a) { n++; when = Math.min(when, a); } } return { n, when }; };
    s.count = t => { let n = 0; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (lit(t, x, y).n) n++; return n; };
    // sight lines, shown while the voice talks about them
    const rays = []; const DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, -1], [1, -1], [-1, 1]]; DIRS.forEach(([dx, dy], i) => { let n = 0; while (3 + dx * (n + 1) >= 0 && 3 + dx * (n + 1) < 8 && 3 + dy * (n + 1) >= 0 && 3 + dy * (n + 1) < 8) n++; const a = [cx319(3), .075, cz319(3)], b = [cx319(3 + dx * n), .075, cz319(3 + dy * n)], m = rod(a, b, .028, CM, 6); s.add(m); rays.push({ m, a, b, on: i < 2 ? J.up : i < 4 ? J.side : J.dg }); });
    const pose = s.posePeople; s.posePeople = function (t, only) { const p = this.P.k, e = eio((t - J.quip - .2) / .7); p.home.x = lerp(2.36, 1.75, e); p.home.z = lerp(-1.3, -.45, e); p.home.y = e > 0 && e < 1 ? .05 * abs(sin(t * 12)) : 0; p.home.yaw = lerp(-.35, .95, e); p.root.scale.setScalar(.78); p.root.visible = t > J.quip; return pose.call(this, t, only); };
    s.sfx.push(...[J.walk + 1.1, J.corner + .7, J.back + .7, J.g0, J.g2, J.g6].map(t => ({ n: 'thud', t, g: .3 })), ...[J.mid + .5, J.corner + .65, J.back + .65, J.three + .9, J.four + .8, J.row, J.col, J.dia].map(t => ({ n: 'slide', t, g: .35 })), { n: 'wrong', t: J.bare, g: .3 }, { n: 'ding', t: J.done, g: .4 });
    const k0 = sign_(s, 'AKUNA CAPITAL', 'Guards who see everything #319', 7, 2, .082), cam = (ppu, el = 46, x = 0, y = .1, z = 0) => ({ at: [x, y, z], el, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 7, 2], h: 6.04 }, 0], [{ t: 1.0 }, cam(197), 1.8], [{ t: J.quip }, cam(330, 16, 1.85, .85, -.7), 1.1]], .12);
    return t => {
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const i = y * 8 + x, q = lit(t, x, y), e = q.n ? eo((t - q.when) / .2) : 0; covs[i].visible = e > .02; covs[i].scale.set(Math.max(.01, e), 1, Math.max(.01, e)); dots[i].visible = q.n > 1 && t > J.cross && t < J.four; }
      G_.forEach((keys, i) => { const o = along(keys, t); men[i].position.set(o.v[0], o.v[1] + .25 * sin(PI * o.moving), o.v[2]); men[i].visible = o.v[2] < 2.6; });
      for (const r of rays) { const g = eo((t - r.on) / .45) * (1 - cl((t - J.clear) / .3)); r.m.visible = g > .01; if (g > .01) setRod(r.m, r.a, r.a.map((v, i) => lerp(v, r.b[i], g))); }
    };
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J;
    const sqr = (x, y, q, lw = 12) => { if (q <= 0) return; const h = SQ * .46, X = cx319(x), Z = cz319(y); k.pts([[X - h, Z - h], [X + h, Z - h], [X + h, Z + h], [X - h, Z + h]].map(([a, b]) => P([a, .06, b])), 'r', lw, { close: 1, a: q }); };
    // 8 by 8
    const size = during(t, w_(s, 2, '8'), J.up - .2); if (size > 0) { k.tag('8', P([0, 0, 2.45]), 'w', { k: size, a: size, z: 60 }); k.tag('8', P([-2.25, 0, 0]), 'w', { k: size, a: size, z: 60 }); }
    // the count of watched squares, in front of the courtyard
    const foot = P([0, 0, 2.42]); const show = Math.max(during(t, J.cnt, J.three), during(t, J.best, J.five - .2), during(t, J.done, J.quip));
    if (show > 0) { const st = s.state(t), busy = st[2] === 'sweep'; const n = s.count(t); const full = !busy ? (st[1].length ? (st[1].length === 4 ? 62 : st[1][0][0] === 0 ? 22 : 28) : 0) : n; if (full) k.tag(`${full} of 64`, [foot[0], 938], full === 64 ? 'r' : 'w', { k: 1, a: show, z: 62 }); }
    // three of them
    k.tag('3 × 28 = 84', [foot[0], 938], 'w', { k: cl((t - J.times) / .3), a: during(t, J.times, J.cross), z: 58 }); k.tag('watched twice', [foot[0], 938], 'r', { k: cl((t - J.cross) / .3), a: during(t, J.cross, J.four), z: 56 });
    const bare = during(t, J.bare, J.five); sqr(2, 5, bare); sqr(3, 6, bare);
    k.tag('at least 5', [foot[0], 938], 'r', { k: cl((t - J.five) / .3), a: during(t, J.five, J.neat + .5), z: 60 });
    // the diagonal, and the squares skipped
    const dg = during(t, J.diag, J.row - .1); if (dg > 0) k.line([cx319(0) - .2, .07, cz319(0) + .2], [cx319(7) + .2, .07, cz319(7) - .2], 'r', 10, { k: eo((t - J.diag) / .6), a: dg });
    for (const [c, a] of [[1, J.sk1], [5, J.sk2]]) { const q = during(t, a, J.row - .1); if (q > 0) { const p = P([cx319(c), .08, cz319(c)]); oval(k, p[0], p[1], 40, 30, q, 8); k.tag('skip', [p[0] + 104, p[1] + 8], 'w', { k: cl((t - a) / .3), a: q, z: 40 }); } }
  },
});

// ------------------------------------------------------------------ 370 · eight jars on a rack, and a shelf with eight places. Pairs come down and an arc counts the jars between them
const PX = i => (i - 3.5) * .52, RY = 1.45, RX = j => (Math.floor(j / 2) - 1.5) * 1.04 + (j % 2 ? .23 : -.23), VAL = j => Math.floor(j / 2) + 1;
const jar = v => G(lathe([[0, 0], [.1, 0], [.08, .05], [.17, .16], [.225, .32], [.2, .45], [.1, .52], [.085, .6], [.13, .63], [.11, .66], [0, .66]], BK, 0, 0, 0, 28), T(.21, .012, CM, 0, .41, 0, 36).rx(PI / 2), T(.152, .012, CM, 0, .14, 0, 36).rx(PI / 2), ...[-1, 1].map(q => T(.07, .022, BK, q * .14, .5, 0, 16)),
  texq(.3, .3, (g, W, H) => { g.fillStyle = BK; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, TAU); g.fill(); g.fillStyle = CM; g.beginPath(); g.arc(W / 2, H / 2, W * .45, 0, TAU); g.fill(); g.fillStyle = BK; g.font = `${H * .78}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(v), W / 2, H * .53); }, 0, .29, .238, 0, { res: 700, cut: true }));
F.QQ370 = lesson({
  skin, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'waltz*.45', cy: [850, 940, 650], y0: 990,
  facts: [['2@8', 'jars', '8', 'r'], ['2@1', 'two each of', '1 2 3 4'], ['3@1', 'between a pair', 'its number', 'r']],
  work: [['7@first', '4s in places {r|1} and {r|6}'], ['9@too', '3s in 4, 8: the 1s don’t fit'], ['10@third', 'so 3s in {r|3} and {r|7}'], ['11@5', '2s in {r|5, 8}', '11@2#2', ', 1s in {r|2, 4}']], answer: ['12@yes', 'yes: 4 1 3 1 2 4 3 2'],
  cast: { e: ['s2 h:bun/black t:robe/white l:white f:brown lash nomark', 0, 8, 0, { to: 'cam', arm: 'chin', nolook: 1 }] }, acts: { 14: 'e:think+chin+look>cam', 15: 'e:smile+chin' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, -1.3, 0)); s.add(B(12, 5, .1, '#8b8379', 0, -1.1, -.6));
    // the shelf with its eight places, and the rack above
    s.add(B(4.36, .07, .62, BK, 0, -.07, 0), B(4.36, .24, .05, CM, 0, -.33, .28), B(4.36, .025, .06, BK, 0, -.35, .285), ...N(9, i => B(.025, .24, .06, BK, (i - 4) * .52, -.33, .29)), ...N(8, i => C(.19, .19, .008, '#6d625a', PX(i), 0, 0, 24)));
    s.add(B(4.36, .06, .5, BK, 0, RY - .06, -.1), B(4.36, .03, .52, CM, 0, RY - .09, -.1)); for (const q of [-1, 1]) s.add(B(.09, 2.4, .09, BK, q * 2.22, -.7, -.15));
    const J = s.J = {
      jars: w(2, '8'), p: [w(2, '1'), w(2, '2#3'), w(2, '3'), w(2, '4')],
      d1: w(3, '1s', -.2), d2: w(3, '2s', -.2), d3: w(3, '3s', -.2), d4: w(3, '4s', -.2), dEnd: w(4, null, -.1),
      four: w(6, '4s'), six: w(6, '6'), first: w(7, 'first', -.3), sixth: w(7, 'sixth', -.3),
      apart: w(8, '4'), a3: w(8, 'third'), a7: w(8, 'seventh'), a4: w(8, 'fourth'), a8: w(8, 'eighth'),
      try3: w(9, 'fourth', -.2), left: w(9, '2'), try2: w(9, '2s', -.1), try1: w(9, '1s', -.1), stuck: w(9, 'too'),
      goback: w(10, 'go'), put3: w(10, '3s'), left2: w(10, '2#1', -.05), put2: w(11, '2s'), put1: w(11, '1s'), fits: w(11, 'everything'),
      read: [1, 2, 3, 4, 5, 6, 7, 8].map((_, i) => 0), rev: w(13, 'backwards', -.3), quip: w(14, null, -.5),
    };
    J.read = ['4', '1', '3', '1#2', '2', '4#2', '3#2', '2#2'].map(q => w(12, q));
    // ---- jar j (two of each number) goes: rack -> shelf places -> rack ...
    const rack = j => [RX(j), RY, -.05], pl = i => [PX(i), 0, .02];
    const keys = N(8, j => [[0, [RX(j) + (VAL(j) < 2.5 ? -4 : 4), RY, -.05]]]);
    N(8, j => keys[j].push([J.jars - .7 + j * .07, rack(j), .7]));
    const to = (j, t, p, d = .55) => keys[j].push([t + (j % 2) * .06, p == null ? rack(j) : pl(p), d]);
    // the rule, one pair at a time
    const demo = (v, t, a, b, off) => { to(2 * v - 2, t, a, .45); to(2 * v - 1, t, b, .45); to(2 * v - 2, off, null, .4); to(2 * v - 1, off, null, .4); };
    demo(1, J.d1, 2, 4, J.d2 - .2); demo(2, J.d2, 2, 5, J.d3 - .2); demo(3, J.d3, 2, 6, J.d4 - .2); demo(4, J.d4, 1, 6, J.dEnd);
    to(6, J.first - .1, 0); to(7, J.sixth - .1, 5);
    to(4, J.try3, 3); to(5, J.try3, 7); to(2, J.try2, 1); to(3, J.try2, 4); to(0, J.try1, 2); to(1, J.try1, 6);
    to(0, J.stuck + .5, null); to(1, J.stuck + .5, null); to(2, J.goback, null); to(3, J.goback, null); to(4, J.goback + .2, null); to(5, J.goback + .2, null);
    to(4, J.put3, 2); to(5, J.put3, 6); to(2, J.put2, 4); to(3, J.put2, 7); to(0, J.put1, 1); to(1, J.put1, 3);
    const jars = N(8, j => { const m = jar(VAL(j)); s.add(m); return m; });
    s.jarAt = (j, t) => { const o = along(keys[j], t); return { x: o.v[0], y: o.v[1] + .28 * sin(PI * o.moving) * (o.v[1] < 1 ? 1 : .3), z: o.v[2] + .15 * sin(PI * o.moving) }; };
    const pose = s.posePeople; s.posePeople = function (t, only) { const p = this.P.e; p.root.visible = t > J.quip; p.home.x = lerp(3.6, .55, eio((t - J.quip) / .7)); p.home.y = -1.05; p.home.z = 1.3; return pose.call(this, t, only); };
    s.sfx.push(...[J.d1, J.d2, J.d3, J.d4, J.first, J.sixth, J.try3, J.try2, J.try1, J.put3, J.put2, J.put1].map(t => ({ n: 'thud', t: t + .5, g: .28 })), { n: 'wrong', t: J.stuck, g: .4 }, { n: 'swoop', t: J.goback, g: .35 }, { n: 'ding', t: J.fits, g: .4 });
    const k0 = sign_(s, 'DRW', 'Eight jars in a row #370', 6, 2, .1), cam = (ppu, x = 0, y = .8, el = 6) => ({ at: [x, y, 0], el, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 6, 2], h: 6.04 }, 0], [{ t: 1.0 }, cam(228), 1.8], [{ t: J.quip }, cam(420, .55, .3, 4), .9]], .1);
    return t => { jars.forEach((m, j) => { const o = s.jarAt(j, t); m.position.set(o.x, o.y, o.z); }); };
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J;
    // the pair being named
    J.p.forEach((a, v) => { const q = during(t, a, v < 3 ? J.p[v + 1] - .1 : a + 1); if (q > 0) { const p = P([(v - 1.5) * 1.04, RY + .33, .1]); oval(k, p[0], p[1], 112, 100, q, 11); } });
    // the eight places. red ring = the one being talked about
    const quip = cl((t - J.quip) / .3);
    const num = i => P([PX(i), -.19, .32]);
    for (let i = 0; i < 8; i++) { const p = num(i); word(g, String(i + 1), p, 50, BK, cl((t - 1.6) / .3) * (1 - quip)); }
    const ring_ = (i, a, b) => { const q = during(t, a, b); if (q > 0) { const p = num(i); oval(k, p[0], p[1], 42, 36, q, 10); } };
    ring_(0, J.first, J.apart - .2); ring_(5, J.sixth, J.apart - .2);
    ring_(2, J.a3, J.a4 - .1); ring_(6, J.a7, J.a4 - .1); ring_(3, J.a4, J.try2); ring_(7, J.a8, J.try2);
    for (const i of [1, 2, 4, 6]) ring_(i, J.left + .12 * [1, 2, 4, 6].indexOf(i), J.try2 + .5);
    for (const i of [1, 3, 4, 7]) ring_(i, J.left2 + .15 * [1, 3, 4, 7].indexOf(i), J.put2);
    // an arc over two places, with words above it
    const arc = (a, b, str, on, off, c = 'r', h = .3) => { const q = during(t, on, off); if (q <= 0) return; const pts = N(17, i => { const u = i / 16; return P([lerp(PX(a), PX(b), u), .72 + h * sin(PI * u), .1]); }); k.pts(pts.slice(0, Math.max(2, Math.ceil(17 * eo((t - on) / .4)))), c, 10, { a: q }); k.pts([pts[0], P([PX(a), .66, .1])], c, 10, { a: q }); if (t > on + .35) k.pts([pts[16], P([PX(b), .66, .1])], c, 10, { a: q }); if (str) k.tag(str, P([lerp(PX(a), PX(b), .5), .72 + h + .14, .1]), c, { k: cl((t - on - .15) / .3), a: q, z: 52 }); };
    arc(2, 4, '1 between', J.d1 + .45, J.d2 - .2); arc(2, 5, '2 between', J.d2 + .45, J.d3 - .2); arc(2, 6, '3 between', J.d3 + .45, J.d4 - .2); arc(1, 6, '4 between', J.d4 + .45, J.dEnd);
    // 4s take six places
    const six = during(t, J.six - .1, J.first - .2); if (six > 0) { const y = .2; k.pts([P([PX(0) - .2, y - .1, .3]), P([PX(0) - .2, y, .3]), P([PX(5) + .2, y, .3]), P([PX(5) + .2, y - .1, .3])], 'r', 12, { a: six }); k.tag('6 places', P([PX(2.5), .45, .3]), 'r', { k: cl((t - J.six) / .3), a: six, z: 56 }); }
    arc(2, 6, '4 apart', J.a3, J.a4 - .1); arc(3, 7, '4 apart', J.a4, J.try3);
    // the 1s are stuck in 3 and 7
    arc(2, 6, 'too far', J.stuck - .1, J.stuck + .5); const no = during(t, J.stuck, J.stuck + .5); if (no > 0) { const p = P([PX(4), 1.16, .1]); k.cross(p[0] + 150, p[1], 30, 'r', no, 13); }
    // everything fits: each pair checked
    arc(1, 3, '1', J.fits, J.fits + .35, 'r', .22); arc(4, 7, '2', J.fits + .35, J.fits + .7, 'r', .22); arc(2, 6, '3', J.fits + .7, J.fits + 1.05, 'r', .26); arc(0, 5, '4', J.fits + 1.05, J.read[0] - .05, 'r', .3);
    // read it out, then backwards
    J.read.forEach((a, i) => { const q = during(t, a, i < 7 ? J.read[i + 1] : a + .5, .1); if (q > 0) { const p = P([PX(i), .3, .28]); oval(k, p[0], p[1], 66, 100, q, 11); } });
    const rv = during(t, J.rev, J.quip - .1); if (rv > 0) { const a = P([PX(7), .95, .1]), b = P([PX(0), .95, .1]); k.arrow(a[0], a[1], b[0], b[1], 'r', 13, { k: cl((t - J.rev) / .9), a: rv, h: 40 }); k.tag('same row, backwards', [540, a[1] - 62], 'w', { k: cl((t - J.rev) / .3), a: rv, z: 50 }); }
  },
});

// ------------------------------------------------------------------ 347 · two temple porches. People with numbers wait on the step below and climb up
const HX = { A: -1.18, B: 1.18 }, QY = -1.78, QZ = .9;
F.QQ347 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'quirky*.45', cy: [820, 940, 645], y0: 990,
  facts: [['2@shelter', 'shelters', 'A or B', 'r'], ['3@rule', 'never', 'x + y = z inside one', 'r']],
  work: [['6@B', '1 in A, so 2 in B'], ['7@A', '2 + 2 = 4, so {r|4 in A}'], ['8@B', '1 + 3 = 4, so {r|3 in B}'], ['11@nowhere', '5 fits in {r|neither}']], answer: ['12@4', '4 people'],
  cast: { p1: [man('s2', 'curly/black'), -1.5, QZ, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p2: [wom('s3', 'bun/black'), -.5, QZ, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p3: [man('s4', 'crop/black'), .5, QZ, 0, { to: 'cam', arm: 'rest', nolook: 1 }], p4: [wom('s2', 'long/brown'), 1.5, QZ, 0, { to: 'cam', arm: 'rest', nolook: 1 }], j: ['s2 h:crop/ginger t:robe/char/white l:white f:brown nomark', 4, QZ, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 8: 'p3:think', 9: 'p1:happy, p2:happy, p3:happy, p4:happy', 10: 'j:smile', 11: 'j:sad', 13: 'j:flat+look>cam+point@five', 14: 'j:sad' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, QY - .25, 0)); s.add(B(14, 8, .1, '#8b8379', 0, QY - .2, -1.1));
    s.add(B(4.6, .12, 1.3, CM, 0, -.12, -.25), B(4.6, .33, 1.2, '#b4a99b', 0, -.45, -.3), B(4.6, .035, 1.22, BK, 0, -.47, -.3), B(5, .1, 1.5, CM, 0, QY - .1, .7));
    for (const [n, x] of Object.entries(HX)) {
      s.add(B(1.96, 1.66, .06, BK, x, 0, -.8), B(1.72, 1.52, .03, '#b4a99b', x, .03, -.76));
      for (const q of [-1, 1]) s.add(C(.085, .1, 1.62, CM, x + q * .99, 0, -.25, 18), B(.26, .08, .26, BK, x + q * .99, 1.62, -.25), B(.26, .08, .26, BK, x + q * .99, 0, -.25), ...[-1, 1].map(u => B(.016, 1.5, .02, BK, x + q * .99 + u * .035, .08, -.15)));
      s.add(B(2.3, .14, .5, BK, x, 1.7, -.3), poly([[-1.15, 0], [1.15, 0], [0, .62]], .3, BK, x, 1.84, -.28), poly([[-.86, 0], [.86, 0], [0, .46]], .32, CM, x, 1.89, -.27));
    }
    const J = s.J = {
      nums: [w(2, '1'), w(2, '2'), w(2, '3'), w(2, '4')], sa: w(2, 'A'), sb: w(2, 'B'),
      try: w(3, '1', -.5), sum11: w(3, 'plus', -.3), no11: w(3, 'plus', .5),
      one: w(6, '1', -.2), two: w(6, '2', -.2),
      s22: w(7, '2'), no4: w(7, "can't"), four: w(7, 'go#2', -.2),
      look: w(8, '3'), s13: w(8, '1', -.1), no3: w(8, 'not'), three: w(8, 'goes', -.1),
      fine: w(9, 'fine'), five: w(10, '5', -.7), tryA: w(10, 'A', -.3), s14: w(10, '1', -.1), tryB: w(10, 'B', -.3), s23: w(10, '2', -.1), none: w(11, 'nowhere'), quip: w(13, null, -.6),
    };
    // ---- where everybody stands, and when they move
    const q = x => [x, QY, QZ], inn = (h, k) => [HX[h] + k * .42, 0, -.3], door = h => [HX[h] * .42, -.02, .35];
    const keys = {
      p1: [[0, q(-6.5)], [J.nums[0] - .5, q(-1.5), .7], [J.try, inn('A', -1), .7], [J.no11 + .6, q(-1.5), .6], [J.one, inn('A', -1), .7]],
      p2: [[0, q(-5.5)], [J.nums[1] - .5, q(-.5), .7], [J.try + .1, inn('A', 1), .7], [J.no11 + .6, q(-.5), .6], [J.two, inn('B', -1), .7]],
      p3: [[0, q(5.5)], [J.nums[2] - .5, q(.5), .7], [J.look, [-.3, QY, QZ], .5], [J.s13 + .1, [HX.A + .42, -.45, .2], .6], [J.no3 + .5, q(.5), .4], [J.three, inn('B', 1), .7]],
      p4: [[0, q(6.5)], [J.nums[3] - .5, q(1.5), .7], [J.no4 - .2, [HX.B + .42, -.45, .2], .6], [J.no4 + .9, q(1.5), .4], [J.four, inn('A', 1), .9]],
      j: [[0, q(5)], [J.five, q(0), .9], [J.tryA, [HX.A + .9, -.95, .7], .6], [J.tryB, [HX.B - .9, -.95, .7], .9], [J.none - .1, q(0), .6]],
    };
    s.man = (n, t) => { const o = along(keys[n], t); return { x: o.v[0], y: o.v[1] + (o.moving ? .06 * abs(sin(t * 12)) : 0), z: o.v[2] }; };
    const pose = s.posePeople; s.posePeople = function (t, only) { for (const n in keys) { const p = this.P[n], o = this.man(n, t); p.home.x = o.x; p.home.y = o.y; p.home.z = o.z; p.root.scale.setScalar(.74); p.root.visible = abs(o.x) < 4; } return pose.call(this, t, only); };
    s.sfx.push(...[J.one, J.two, J.four, J.three].map(t => ({ n: 'thud', t: t + .7, g: .3 })), ...[J.no11, J.no4, J.no3, J.s14 + .5, J.s23 + .5].map(t => ({ n: 'wrong', t, g: .32 })), { n: 'ding', t: J.fine, g: .4 });
    const k0 = sign_(s, 'VIRTU FINANCIAL', 'Two shelters #347', 7, 2, .11), cam = (ppu, el = 5, x = 0, y = .15, z = 0) => ({ at: [x, y, z], el, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 7, 2], h: 6.04 }, 0], [{ t: 1.0 }, cam(172), 1.8], ['5+-.6', cam(157, 5, 0, .22), 1.1], [{ t: J.quip }, cam(420, 4, .05, QY + .9, QZ), 1]], .1);
    return () => {};
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J, quip = cl((t - J.quip) / .3);
    // the letters over the porches
    for (const [n, x] of Object.entries(HX)) { const p = P([x, 2.06, -.1]); word(g, n, p, 62, BK, 1 - quip); }
    // the porch being talked about
    const porch = (h, a, b) => { const q = during(t, a, b); if (q <= 0) return; const x = HX[h]; k.pts([[x - 1.18, -.05], [x - 1.18, 1.82], [x, 2.5], [x + 1.18, 1.82], [x + 1.18, -.05]].map(([u, v]) => P([u, v, 0])), 'r', 13, { close: 1, a: q }); };
    porch('A', J.sa, J.sb - .05); porch('B', J.sb, J.sb + .8);
    porch('A', J.try, J.no11 + .6); porch('A', J.one, J.two - .05); porch('B', J.two, J.s22 - .1);
    porch('B', J.s22, J.four - .05); porch('A', J.four, J.look - .1); porch('A', J.look, J.three - .05); porch('B', J.three, J.fine - .2); porch('A', J.tryA, J.tryB - .05); porch('B', J.tryB, J.none);
    // numbers: each one carries their own
    for (const [n, v, a] of [['p1', '1', J.nums[0]], ['p2', '2', J.nums[1]], ['p3', '3', J.nums[2]], ['p4', '4', J.nums[3]], ['j', '5', J.five + .5]]) { const o = s.man(n, t); if (abs(o.x) > 3 || (t > J.quip + .5 && n !== 'j')) continue; const p = P([o.x, o.y + .6, o.z + .3]); disc(g, p[0], p[1], lerp(46, 68, n === 'j' ? eio((t - J.quip) / 1) : 0), v, { e: pop(t, a) }); }
    // the sums, on the step under the porch they block
    const sum = (h, str, a, b, noAt) => { const q = during(t, a, b); if (q <= 0) return; const p = P([HX[h], -.27, .4]); const box = k.tag(str, [p[0], p[1]], 'w', { k: cl((t - a) / .3), a: q, z: 52 }); if (box && t > noAt) k.cross(p[0] + (h === 'A' ? -1 : 1) * (box[2] / 2 + 38), p[1], 24, 'r', cl((t - noAt) / .25) * q, 11); };
    sum('A', '1 + 1 = 2', J.sum11, w_(s, 4) - .3, J.no11);
    sum('B', '2 + 2 = 4', J.s22, J.look - .1, J.no4);
    sum('A', '1 + 3 = 4', J.s13, J.fine - .2, J.no3);
    sum('A', '1 + 4 = 5', J.s14, J.quip, J.s14 + .5); sum('B', '2 + 3 = 5', J.s23, J.quip, J.s23 + .5);
    for (const h of ['A', 'B']) { const q = during(t, J.fine, J.five); if (q > 0) { const p = P([HX[h], -.27, .4]); k.tick(p[0], p[1], 36, 'r', q, 15); } }
  },
});
export default F;
