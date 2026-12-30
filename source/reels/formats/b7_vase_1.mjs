// Greek vase, batch 4: QQ504 two cards, QQ515 ant on a box, QQ525 last coin standing (filter: vase). Near white = cream, mid grey = clay, near black = black. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, lathe, texq, rod, setRod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.2, 1.2, .5], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', CR = '#f8e8c6', RED = '#a81e0c', LT = '#d5cdc0', WALL = '#8b8379';
const sign_ = (s, firm, title, y, z, fz = .1) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, y, z);
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? 0 : q >= 1 ? 1 : back(q); };
const during = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// a path through keys [time, [x, y, z], seconds]
const along = (keys, t) => { let v = keys[0][1], moving = 0; for (const [a, b, d = .6] of keys.slice(1)) { if (t < a) break; const q = cl((t - a) / d); moving = q < 1 ? q : 0; v = v.map((x, i) => lerp(x, b[i], eio(q))); } return { v, moving }; };
// a fluted column, and a band of black with cream teeth
const column = (x, z, h, r = .2) => G(C(r * 1.35, r * 1.35, .14, BK, 0, 0, 0, 20), C(r * .86, r, h, CM, 0, .14, 0, 24), ...N(5, i => B(.018, h - .08, .02, BK, r * .9 * sin((i - 2) * .55), .18, r * .9 * cos((i - 2) * .55))), B(r * 2.7, .1, r * 2.4, CM, 0, h + .14, 0), B(r * 3.1, .09, r * 2.7, BK, 0, h + .24, 0)).at(x, 0, z);
const frieze = (y, z, w = 9) => G(B(w, .24, .06, BK, 0, y, z), B(w, .03, .07, CM, 0, y + .26, z), B(w, .03, .07, CM, 0, y - .05, z), ...N(Math.round(w / .24), i => B(.11, .11, .02, CM, -w / 2 + .12 + i * .24, y + .065, z + .045)));

// ------------------------------------------------------------------ 504 · a gaming stall under a colonnade. The house wears a crested helmet. Cards go up on the wall above, and higher up the 51 that are left are laid out
const suit = (g, red, x, y, r) => { g.save(); g.translate(x, y); g.scale(r, r); g.fillStyle = red ? RED : BK; g.beginPath(); if (red) { g.moveTo(0, .9); g.bezierCurveTo(-.55, .4, -1, 0, -1, -.4); g.bezierCurveTo(-1, -.95, -.25, -1.05, 0, -.5); g.bezierCurveTo(.25, -1.05, 1, -.95, 1, -.4); g.bezierCurveTo(1, 0, .55, .4, 0, .9); } else { g.moveTo(0, -.95); g.bezierCurveTo(.3, -.5, 1, -.2, 1, .25); g.bezierCurveTo(1, .75, .35, .8, .1, .4); g.lineTo(.32, .95); g.lineTo(-.32, .95); g.lineTo(-.1, .4); g.bezierCurveTo(-.35, .8, -1, .75, -1, .25); g.bezierCurveTo(-1, -.2, -.3, -.5, 0, -.95); } g.fill(); g.restore(); };
// a playing card facing us. face: 'R', 'B' or '' (its back)
const card = (g, p, w, h, face, { a = 1, sx = 1, rot = 0, sc = 1 } = {}) => { if (a <= .01 || sc <= .01) return; const W = w * p[3] * sc, H = h * p[3] * sc, r = W * .1; g.save(); g.globalAlpha *= a; g.translate(p[0], p[1]); g.rotate(rot); g.scale(Math.max(.03, sx), 1); const box = (d, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(-W / 2 - d, -H / 2 - d, W + 2 * d, H + 2 * d, r + d); g.fill(); }; box(Math.max(2.5, W * .045), BK); box(0, face ? '#fff6df' : '#241813'); if (face) suit(g, face === 'R', 0, 0, W * .32); else { g.strokeStyle = CR; g.lineWidth = Math.max(2, W * .04); g.strokeRect(-W * .38, -H * .41, W * .76, H * .82); g.fillStyle = CR; g.beginPath(); g.moveTo(0, -H * .2); g.lineTo(W * .2, 0); g.lineTo(0, H * .2); g.lineTo(-W * .2, 0); g.fill(); } g.restore(); };
const PAIR = [[-1.15, 7.62, 'R', 'R'], [1.15, 7.62, 'B', 'B'], [-1.15, 6.05, 'R', 'B'], [1.15, 6.05, 'B', 'R']];
const spot51 = i => { const red = i < 25, j = red ? i : i - 25; return j < 25 ? [(red ? -1.1 : 1.1) + (j % 5 - 2) * .36, 7.46 - Math.floor(j / 5) * .44] : [1.1, 7.46 - 5 * .44]; };
F.QQ504 = teased({
  skin, n: 12, ask: 4, feats: ['Quant puzzles', 'Probability', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'heist*.45', cy: [800, 940, 645], y0: 990,
  facts: [['2@2', '', '2 cards'], ['2@same', 'same colour:', 'you win £1'], ['2@different', 'different:', 'I win £1', 'r'], ['3@red', '', '26 red, 26 black']],
  work: [['7@first', 'first card: any colour, gone'], ['8@25', '51 left: {r|25} match, ', '8@26', '{r|26} don’t'], ['9@25', 'match: 25 ÷ 51 = {r|49%}']], answer: ['10@no', 'no, don’t play'],
  cast: { d: ['s3 h:crop/black t:robe/char/white l:white f:brown beard:black nomark', -.35, -.55, 8, { to: 'cam', arm: 'rest', nolook: 1 }], w: ['s2 h:bun/black t:robe/white l:white f:brown lash nomark', 1.3, .35, -22, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 2: 'w:smile, d:smile', 4: 'w:think+chin', 6: 'w:think', 10: 'd:smug', 11: 'w:sus+point+look>d, d:smug', 12: 'w:flat+rest, d:grin' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, -.2, 0), B(14, 12, .2, WALL, 0, 0, -1.8));
    s.add(column(-2.55, -1.4, 10, .24), column(2.55, -1.4, 10, .24), frieze(3.45, -1.65), frieze(9.75, -1.65));
    // the table
    const table = G(B(2.3, .09, .9, CM, 0, .6, .15), B(2.34, .035, .94, BK, 0, .57, .15), ...[-1, 1].map(q => G(B(.22, .57, .7, CM, q * .85, 0, .15), B(.26, .08, .74, BK, q * .85, 0, .15), B(.02, .4, .02, BK, q * .85, .1, .51))), B(1.5, .06, .05, BK, 0, .3, .15)); s.add(table);
    // the deck, and the coins the bet is played for
    const deck = G(B(.26, .1, .34, CM, 0, 0, 0), B(.27, .025, .35, BK, 0, .1, 0), B(.14, .005, .2, CM, 0, .127, 0)).at(-.02, .69, .3); s.add(deck);
    const coin = () => G(C(.13, .13, .045, BK, 0, 0, 0, 24), C(.1, .1, .055, CM, 0, 0, 0, 24), C(.03, .03, .062, BK, 0, 0, 0, 12));
    const c1 = coin(), c2 = coin(), pile = N(4, i => coin().at(-.85 + (i % 2) * .02, .7 + i * .06, .35)); s.add(c1, c2, ...pile);
    // the helmet
    G(S(.265, CM, 0, .06, -.02, 2).sc(1, .92, 1), T(.262, .03, BK, 0, .07, -.02, 24).rx(PI / 2), B(.05, .2, .04, CM, 0, -.08, .25), ...[-1, 1].map(q => B(.07, .24, .14, CM, q * .235, -.19, .1)), ...N(15, i => { const a = (i - 7) * .15; return B(.075, .2, .07, i % 2 ? CM : BK, .34 * sin(a), .34 * cos(a) - .04, -.02).rz(-a); }), ...N(9, i => { const a = (i - 4) * .2; return B(.07, .07, .1, BK, .29 * sin(a), .29 * cos(a) - .05, -.02).rz(-a); })).in(s.P.d.head);
    const J = s.J = {
      take: w(2, '2', -.2), same: w(2, 'same'), you: w(2, 'win'), diff: w(2, 'different'), mine: w(2, 'I#2'),
      half: w(3), red: w(3, 'red'), black: w(3, 'black'), q: s.u[3].s,
      wall: s.u[5].s - .85, fifty: w(6, 'fifty'), pair: [w(6, 'Red'), w(6, 'Black'), w(6, 'Red#3'), w(6, 'Black#4')],
      but: w(7), eq: w(7, 'equally'), look: w(7, 'Look'), first: w(7, 'first'), what: w(7, 'Whatever'), gone: w(7, 'gone'),
      left: w(8, '51', -.3), match: w(8, '25'), dont: w(8, '26'), so: w(9), m25: w(9, '25'), of: w(9, '51'), pc: w(9, '49'),
      no: w(10, 'no'), win: w(10, 'I', -.2), quip: w(11, null, -.55),
    };
    // while we're up at the wall, the stall is left out of the picture below the captions
    const away = t => t > J.wall + .8 && t < J.win + .15, pose = s.posePeople; s.posePeople = function (t, only) { for (const id in this.P) this.P[id].root.visible = !away(t); return pose.call(this, t, only); };
    s.sfx.push({ n: 'swish', t: J.take, g: .35 }, { n: 'swish', t: J.same, g: .3 }, { n: 'coin', t: J.you + .4, g: .4 }, { n: 'swish', t: J.diff, g: .3 }, { n: 'coin', t: J.mine + .4, g: .4 }, ...J.pair.map(t => ({ n: 'pop', t, g: .35 })), { n: 'wrong', t: J.eq, g: .3 }, { n: 'swoop', t: J.gone, g: .35 }, { n: 'slide', t: J.left, g: .4 }, { n: 'coin', t: J.win + .9, g: .45 });
    const k0 = sign_(s, 'TWO SIGMA', 'Two cards, one colour #504', 9.4, 3, .08), cam = (ppu, x, y, el = 7, z = 0) => ({ at: [x, y, z], el, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 9.4, 3], h: 6.04 }, 0], [{ t: 1.0 }, cam(295, 0, 1.75), 1.8], [{ t: J.wall }, cam(190, 0, 6.85, 0), 1.1], [{ t: J.win }, cam(310, .1, 1.45), 1.0], [{ t: J.quip }, cam(410, .48, 1.2, 6), .9]], .08);
    return t => {
      table.visible = deck.visible = !away(t);
      // one coin goes to the player, then one to the house
      const a = eio((t - J.you) / .6), b = eio((t - J.mine) / .6);
      c1.visible = t > J.you - .1 && t < J.half; c1.position.set(lerp(0, .85, a), .69, .45);
      c2.visible = t > J.mine - .1 && t < J.half; c2.position.set(lerp(0, -.75, b), .69, .45);
      const e = eio((t - J.win - .4) / .8);
      pile.forEach((m, i) => { m.visible = t > J.win && (i < 3 || t > J.win + .4); if (i === 3) m.position.set(lerp(.8, -.83, e), lerp(.7, .88, e) + .3 * sin(PI * e), .35); });
    };
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J, at = (x, y) => P([x, y, 0]);
    const tag = (str, x, y, c, a0, b0, z = 50) => k.tag(str, at(x, y), c, { k: cl((t - a0) / .3), a: during(t, a0, b0), z });
    // the two cards dealt up from the deck
    if (t > J.take && t < J.half + .5) for (const [i, x] of [-.44, .44].entries()) {
      const fly = eio((t - J.take - i * .18) / .6), home = eio((t - J.half) / .45), q = eio((t - J.same - i * .15) / .4), q2 = i ? eio((t - J.diff) / .4) : 0;
      const u = fly * (1 - home), p = at(lerp(-.02, x, u), lerp(.82, 2.66, u)); const face = q < .5 ? '' : q2 < .5 ? 'R' : 'B';
      card(g, p, .72, .98, face, { sx: abs(cos(PI * (q2 > 0 ? q2 : q))), sc: lerp(.3, 1, u), a: cl(fly * 8) * (1 - cl((t - J.half - .35) / .1)) });
    }
    tag('same: you win £1', 0, 3.38, 'w', J.same, J.diff - .1); tag('different: I win £1', 0, 3.38, 'r', J.diff, J.half - .1);
    // half and half: two fans
    for (const [face, x, a0, str] of [['R', -.86, J.red, '26 red'], ['B', .86, J.black, '26 black']]) {
      const e = during(t, a0 - .25, J.q - .15); if (e > 0) for (let i = 0; i < 9; i++) { const u = (i - 4) * .16 * eo((t - a0 + .25) / .5); card(g, at(x + u * .75, 2.55 - u * u * .35), .5, .7, face, { rot: u * .8, a: e }); }
      tag(str, x, 3.34, face === 'R' ? 'r' : 'w', a0, J.q - .15, 54);
    }
    // the question: two cards still face down
    const q = during(t, J.q, J.wall + .2); if (q > 0) for (const x of [-.44, .44]) card(g, at(x, 2.66), .72, .98, '', { a: q });
    // "fifty-fifty": four pairs, one lit at a time
    const four = during(t, J.fifty - .2, J.look - .1); if (four > 0) {
      const lit = J.pair.filter(a => t >= a).length - 1;
      PAIR.forEach(([x, y, l, r], i) => { const e = pop(t, J.pair[i]); if (e <= 0) return; const a = four * (t > J.but || lit === i || t > J.pair[3] + .8 ? 1 : .4); card(g, at(x - .37, y), .66, .9, l, { sc: e, a }); card(g, at(x + .37, y), .66, .9, r, { sc: e, a }); k.tag(i < 2 ? 'you win' : 'I win', at(x, y - .68), i < 2 ? 'w' : 'r', { k: cl((t - J.pair[i]) / .3), a, z: 40 }); });
      tag('fifty-fifty?', 0, 8.42, 'w', J.fifty, J.eq - .1, 54); tag('not equally likely', 0, 8.42, 'r', J.eq, J.look - .1, 54);
    }
    // the first card: either colour, then it's gone
    if (t > J.look && t < J.win + .6) {
      const e = eio((t - J.gone) / .6), flips = [J.first, J.what + .15, J.what + .7]; let face = '', sx = 1; flips.forEach((a, i) => { const v = cl((t - a) / .3); if (v >= .5) face = ['R', 'B', 'R'][i]; if (v > 0 && v < 1) sx = abs(cos(PI * v)); });
      const p = at(lerp(0, 0, e), lerp(6.6, 8.28, e)); card(g, p, lerp(1.15, .32, e), lerp(1.55, .43, e), face, { sx, sc: pop(t, J.look), a: 1 - .25 * e });
      tag('first card', 0, 7.72, 'w', J.first, J.gone, 50); tag('gone', .55, 8.28, 'w', J.gone + .5, J.win, 40);
    }
    // the 51 that are left
    if (t > J.left - .1 && t < J.win + .6) {
      for (let i = 0; i < 51; i++) {
        const red = i < 25, [x, y] = spot51(i), e = eo((t - J.left - (red ? i : i - 25) * .022) / .4); if (e <= 0) continue;
        let a = 1; if (t >= J.match && t < J.dont) a = red ? 1 : .3; else if (t >= J.dont && t < J.so) a = red ? .3 : 1; else if (t >= J.m25 && t < J.of) a = red ? 1 : .3; else if (t >= J.no) a = i === 50 ? 1 : .35;
        card(g, at(lerp(0, x, e), lerp(6.6, y, e)), .3, .39, red ? 'R' : 'B', { a });
      }
      tag('51 left', 0, 7.9, 'w', J.left + .2, J.match, 52);
      k.tag(t < J.m25 ? '25 match' : '25', at(-1.1, 7.9), 'r', { k: cl((t - J.match) / .3), a: t < J.no ? 1 : .5, z: 48 });
      k.tag(t < J.so ? '26 don’t' : '26', at(1.1, 7.9), 'w', { k: cl((t - J.dont) / .3), a: t < J.no ? 1 : .5, z: 48 });
      if (t >= J.m25) { const str = t < J.of ? '25' : t < J.pc ? '25 of 51' : '25 of 51 = 49%'; k.tag(str, at(-1.02, 5.22), 'r', { k: cl((t - J.m25) / .3), a: t < J.no ? 1 : .5, z: 50 }); }
      const x = during(t, J.no, J.win + .5); if (x > 0) { const p = at(...spot51(50)); k.pts(N(33, i => [p[0] + 52 * cos(TAU * i / 32), p[1] + 56 * sin(TAU * i / 32)]), 'r', 10, { a: x, k: 1 }); k.tag('extra', at(1.78, 5.26), 'r', { k: cl((t - J.no - .2) / .3), a: x, z: 40 }); }
    }
    tag('I win a little', -.55, 2.2, 'r', J.win + 1.0, J.quip - .1, 50);
  },
});

// ------------------------------------------------------------------ 515 · a painted chest, one metre each way, and an ant. The lid folds up flat with the front, the flat sheet turns on its side, then it all folds back
const A = 1.6;
const faceArt = (g, W, H) => { g.fillStyle = BK; g.fillRect(0, 0, W, H); g.fillStyle = '#d9d0c2'; g.fillRect(W * .03, H * .03, W * .94, H * .94); g.strokeStyle = BK; g.lineWidth = W * .012; g.strokeRect(W * .11, H * .11, W * .78, H * .78); const n = 11, u = W * .86 / n, h = W * .045; for (let side = 0; side < 4; side++) { g.save(); g.translate(W / 2, H / 2); g.rotate(side * PI / 2); g.translate(-W * .43, -H * .43); for (let i = 0; i < n; i++) { const x = i * u; g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x, -h / 2); g.lineTo(x + u * .78, -h / 2); g.lineTo(x + u * .78, h / 2 - h * .2); g.lineTo(x + u * .34, h / 2 - h * .2); g.lineTo(x + u * .34, 0); g.stroke(); } g.restore(); } };
const face = () => texq(A, A, faceArt, 0, 0, 0, 0, { res: 500 });
// a point of the flat net: u 0..1 across, v 0..1 up the front, 1..2 over the top. th = how far the top has swung up, ph = how far the flat sheet has turned
const net = (u, v, th, ph, lift = 0) => { let x = (u - .5) * A, y, z; if (v <= 1) { y = (v - 1) * A; z = lift; } else { const d = (v - 1) * A; y = d * sin(th) + lift * cos(th); z = -d * cos(th) + lift * sin(th); } return [x * cos(ph) + y * sin(ph), A - x * sin(ph) + y * cos(ph), A / 2 + z]; };
const theAnt = () => {
  const legs = [-1, 1].flatMap(q => [-1, 0, 1].map(j => { const knee = [q * .15, j * .085, .09], foot = [q * .23, j * .16, -.04]; return G(rod([q * .035, j * .045, .04], knee, .017, BK, 5), rod(knee, foot, .013, BK, 5)); }));
  const eyes = [-1, 1].map(q => G(S(.038, CM, 0, 0, 0, 2), S(.018, BK, 0, .032, .006, 1)).at(q * .048, .215, .12));
  const jaw = S(.038, CM, 0, .245, .045, 2), feel = [-1, 1].map(q => G(rod([q * .04, .2, .14], [q * .1, .29, .23], .011, BK, 5), S(.022, BK, q * .1, .29, .23, 1)));
  const g = G(S(.115, BK, 0, -.17, .08, 2).sc(.9, 1.15, .85), S(.065, BK, 0, 0, .06, 2), S(.102, BK, 0, .15, .095, 2), ...legs, ...eyes, jaw, ...feel);
  return { g, jaw, legs };
};
const orient = (o, p, head, up) => { const h = new THREE.Vector3(...head).normalize(), n = new THREE.Vector3(...up).normalize(), r = new THREE.Vector3().crossVectors(h, n).normalize(); h.crossVectors(n, r); o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(r, h, n)); o.position.set(...p); };
F.QQ515 = teased({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'quirky*.45', cy: [820, 960, 645], y0: 990,
  facts: [['2@1', 'a cube:', '1 m sides'], ['3@opposite', 'to the', 'opposite corner'], ['3@outside', '', 'outside only', 'r']],
  work: [['6@3', 'along the edges: {r|3 m}'], ['8@2', 'unfolded: {r|2 m} by {r|1 m}'], ['9@square', '√(2² + 1²) = √5', '9@2.24', ' = {r|2.24 m}'], ['10@halfway', 'crosses the edge halfway']], answer: ['11@root', '√5, about 2.24 m'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, -.29, 0), B(16, 12, .2, WALL, 0, -.2, -3.6));
    s.add(column(-3.0, -2.6, 4.6, .24), column(3.0, -2.6, 4.6, .24), frieze(5.1, -3.45, 10));
    const plinth = G(B(2.4, .09, 2.4, BK, 0, -.09, 0), B(2.2, .02, 2.2, CM, 0, -.006, 0)); s.add(plinth);
    // the net: front and lid. The other four sides go down out of sight when the box is unfolded
    const front = face(), lid = face(), sheet = G(front, lid); s.add(sheet);
    const rest = G(face().at(0, A / 2, -A / 2).ry(PI), face().at(-A / 2, A / 2, 0).ry(-PI / 2), face().at(A / 2, A / 2, 0).ry(PI / 2), B(A, .02, A, BK, 0, 0, 0)); s.add(rest);
    const honey = G(S(.11, CM, 0, 0, .02, 2).sc(1, 1, .7), S(.05, BK, 0, 0, .09, 1)); s.add(honey);
    const ant = theAnt(); ant.g.scale.setScalar(1.35); s.add(ant.g);
    const J = s.J = {
      arrive: w(2, 'ant'), cube: w(2, 'cube'), one: w(2, '1'), goal: w(3, 'opposite'), out: w(3, 'outside'),
      e1: w(6, 'Walking'), e3: w(6, '3', .25), thru: w(6, 'Straight'), cant: w(6, "can't"),
      unfold: w(7, 'unfold'), lay: w(7, 'Lay'), spin: w(8, 'flat'), two: w(8, '2'), wide: w(8, '1'), line: w(8, 'straight'),
      sq: w(9, 'square'), t2: w(9, '2'), t1: w(9, '1'), r5: w(9, '5'), m: w(9, '2.24'), half: w(10, 'edge'), ans: s.u[10].s, fold: w(11, 'root'), quip: w(12, null, -.55),
    };
    J.seg = [J.e1, lerp(J.e1, J.e3, .34), lerp(J.e1, J.e3, .67), J.e3];
    // how far the lid is up, how far the sheet has turned, how much of the rest of the box is gone
    const pose = s.pose = t => ({ th: PI / 2 * eio((t - J.lay) / 1.0) * (1 - eio((t - J.fold - .5) / .9)), ph: PI / 2 * eio((t - J.spin) / .9) * (1 - eio((t - J.fold) / .7)), gone: eio((t - J.unfold) / .8) * (1 - eio((t - J.fold - .7) / .8)) });
    // the ant: along three edges, back to the start, along the straight line to the middle, and there it stops
    s.antAt = t => {
      const { th, ph } = pose(t); const E = [net(0, 0, 0, 0, .05), net(1, 0, 0, 0, .05), net(1, 1, 0, 0, .05), net(1, 2, 0, 0, .05)];
      const back_ = J.lay - .9; if (t >= J.seg[0] && t < back_) { const i = t < J.seg[1] ? 0 : t < J.seg[2] ? 1 : 2, u = cl((t - J.seg[i]) / (J.seg[i + 1] - J.seg[i])); const p = E[i].map((v, j) => lerp(v, E[i + 1][j], u)); return { p, head: E[i + 1].map((v, j) => v - E[i][j]), up: i === 2 ? [0, 1, 0] : [0, 0, 1], walk: u < 1 }; }
      // it goes back to where it began while the box unfolds
      const u = t >= back_ ? eio((t - back_) / .8) : 0, go = eio((t - J.half) / 1.3) * .5;
      if (t >= back_ && u < 1) { const p = E[3].map((v, j) => lerp(v, E[0][j], u)); p[2] += .5 * sin(PI * u); return { p, head: [0, 1, 0], up: [0, 0, 1], walk: 1 }; }
      const v = 2 * go, p = net(go, v, th, ph, .07), n = v > 1 ? [0, cos(th), sin(th)] : [0, 0, 1], a = net(go, v, th, ph, 0), b = net(go + .02, v + .04, th, ph, 0); let head = a.map((x, j) => b[j] - x); if (t < J.line) head = [.5, 1, 0];
      return { p, head, up: [n[0] * cos(ph) + n[1] * sin(ph), -n[0] * sin(ph) + n[1] * cos(ph), n[2]], walk: go > 0 && go < .5 };
    };
    s.sfx.push({ n: 'pop', t: J.goal, g: .4 }, ...[0, 1, 2].map(i => ({ n: 'click', t: J.seg[i + 1], g: .5 })), { n: 'wrong', t: J.cant, g: .35 }, { n: 'slide', t: J.lay, g: .4 }, { n: 'swoop', t: J.spin, g: .35 }, { n: 'ding', t: J.half + 1.2, g: .35 }, { n: 'slide', t: J.fold, g: .4 });
    const k0 = sign_(s, 'HUDSON RIVER TRADING', 'Ant on a box #515', 9, 3, .072);
    const cube = (ppu, x = 0, y = .85) => ({ at: [x, y, 0], az: 27, el: 25, h: 1920 / ppu }), flat_ = (ppu, x = 0, y = A) => ({ at: [x, y, A / 2], az: 0, el: 0, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 9, 3], h: 6.04 }, 0], [{ t: 1.0 }, cube(330), 1.8], [{ t: J.e1 - .7 }, cube(238), .7], [{ t: J.lay - .3 }, flat_(180), 1.2], [{ t: J.spin }, flat_(232, -.05, A - .05), .9], [{ t: J.fold }, cube(245), 1.3], [{ t: J.quip }, { at: [0, A + .12, A / 2], az: 0, el: 14, h: 1920 / 900 }, 1.0]], .06);
    return t => {
      const { th, ph, gone } = pose(t);
      front.position.set(...net(.5, .5, th, ph)); front.rotation.set(0, 0, -ph);
      lid.position.set(...net(.5, 1.5, th, ph)); orient(lid, net(.5, 1.5, th, ph), [sin(ph) * sin(th), cos(ph) * sin(th), -cos(th)], [cos(th) * sin(ph), cos(th) * cos(ph), sin(th)]);
      rest.visible = gone < .98; rest.position.set(0, -2.2 * gone, -1.2 * gone); rest.scale.setScalar(1 - .5 * gone); plinth.visible = gone < .3 && t < J.quip + .6;
      honey.position.set(...net(1, 2, th, ph, .04)); honey.scale.setScalar(pop(t, J.goal)); honey.visible = t > J.goal;
      const a = s.antAt(t), q = eio((t - J.quip) / .8);
      if (q > 0) { orient(ant.g, [a.p[0], lerp(a.p[1], A + .02, q), lerp(a.p[2], A / 2 - .04, q)], a.head.map((v, i) => lerp(v / Math.hypot(...a.head), [0, 0, 1][i], q)), [0, 1, lerp(0, 0, q)]); }
      else orient(ant.g, a.p, a.head, a.up);
      ant.g.visible = t > J.arrive - .2; if (t < J.arrive + .5) ant.g.position.x -= .8 * (1 - eo((t - J.arrive + .2) / .7));
      ant.legs.forEach((l, i) => { l.position.y = a.walk ? .025 * sin(t * 26 + i * 2.1) : 0; });
      const m = mouth(s, 'a', t); ant.jaw.scale.set(1.05, .45, .14 + .65 * m); ant.jaw.position.z = .045 - .02 * m;
    };
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J, { th, ph } = s.pose(t), N_ = (u, v, l = .02) => P(net(u, v, th, ph, l)), quip = cl((t - J.quip) / .3); if (quip >= 1) return;
    const tag = (str, p, c, a0, b0, z = 48) => k.tag(str, p, c, { k: cl((t - a0) / .3), a: during(t, a0, b0) * (1 - quip), z });
    const ring = (p, r, a) => { if (a > 0) k.pts(N(33, i => [p[0] + r * cos(TAU * i / 32), p[1] + r * sin(TAU * i / 32)]), 'r', 9, { a }); };
    const h = A / 2;
    // one metre each way
    const m = during(t, J.one, J.goal - .1); if (m > 0) { k.dim([-h, -.17, h + .1], [h, -.17, h + .1], '1 m', 'w', { a: m, k: cl((t - J.one) / .4), z: 46 }); k.dim([-h - .16, 0, h], [-h - .16, A, h], '1 m', 'w', { a: m, k: cl((t - J.one - .2) / .4), z: 46 }); k.dim([-h - .16, A, h], [-h - .16, A, -h], '1 m', 'w', { a: m, k: cl((t - J.one - .4) / .4), z: 46 }); }
    const gp = N_(1, 2, .05); ring(gp, 52, during(t, J.goal, J.e1 - .3)); tag('opposite corner', [Math.max(230, gp[0] - 60), gp[1] - 100], 'r', J.goal, J.out - .1, 46);
    // outside only: the three faces we can see, one after another
    const out = during(t, J.out, s.u[3].s - .1); if (out > 0) { [[[-h, 0, h], [h, 0, h], [h, A, h], [-h, A, h]], [[-h, A, h], [h, A, h], [h, A, -h], [-h, A, -h]], [[h, 0, h], [h, 0, -h], [h, A, -h], [h, A, h]]].forEach((q, i) => k.pts(q.map(P), 'r', 11, { close: 1, a: out * cl((t - J.out - i * .25) / .2) })); tag('outside only', P([0, -.35, h]), 'r', J.out, s.u[3].s - .1); }
    // three edges, a metre each
    const E = [[-h, 0, h + .05], [h, 0, h + .05], [h, A, h + .05], [h, A, -h]]; const eg = during(t, J.e1, J.lay - .9);
    if (eg > 0) { for (let i = 0; i < 3; i++) { const u = cl((t - J.seg[i]) / (J.seg[i + 1] - J.seg[i])); if (u > 0) k.line(E[i], E[i + 1], 'r', 13, { k: u, a: eg }); } [[[0, -.13, h + .05], 0], [[h + .3, A * .5, h], 1], [[h + .34, A + .12, 0], 2]].forEach(([p, i]) => tag('1 m', P(p), 'w', J.seg[i + 1] - .15, J.lay - .9, 44)); tag('3 m', P([-h - .5, A * .55, h]), 'r', J.e3, J.lay - .9, 70); }
    // straight through: shorter, but no
    const th_ = during(t, J.thru, J.unfold); if (th_ > 0) { const a = [-h, 0, h], b = [h, A, -h]; k.line(a, b, 'w', 11, { k: cl((t - J.thru) / .7), a: th_, dash: [26, 20] }); const mid = P([0, h, 0]); k.cross(mid[0], mid[1], 46, 'r', cl((t - J.cant) / .3) * th_, 15); tag('can’t go inside', [mid[0] - 40, mid[1] - 130], 'r', J.cant, J.unfold, 46); }
    // which piece is which
    tag('front', N_(.73, .24), 'w', J.lay, J.two - .2, 42); tag('top', N_(.27, 1.76), 'w', J.lay + .5, J.two - .2, 42);
    // the flat rectangle: 2 long, 1 wide. Turned on its side, v runs across and u runs down
    const fl = during(t, J.two - .1, J.fold); if (fl > 0) {
      const tl = N_(0, 0), br = N_(1, 2), bl = N_(1, 0);
      if (t >= J.line - .2) k.seg(N_(.0, 1)[0], N_(0, 1)[1], N_(1, 1)[0], N_(1, 1)[1], 'w', 6, { a: fl, dash: [18, 16] });
      const two = t >= J.sq ? (t >= J.t2 ? '2 m' : '2 m') : '2 m', hot2 = t >= J.t2 && t < J.t1;
      k.arrow(0, 0, 0, 0, 'w', 0, { a: 0 });
      k.seg(bl[0], bl[1] + 46, br[0], br[1] + 46, hot2 ? 'r' : 'w', 9, { a: fl }); for (const p of [bl, br]) k.seg(p[0], p[1] + 28, p[0], p[1] + 64, hot2 ? 'r' : 'w', 9, { a: fl }); k.tag(two, [(bl[0] + br[0]) / 2, bl[1] + 92], hot2 ? 'r' : 'w', { k: cl((t - J.two) / .3), a: fl, z: 52 });
      const hot1 = t >= J.t1 && t < J.r5; const e1 = cl((t - J.wide) / .3) * fl; if (e1 > 0) { k.seg(tl[0] - 36, tl[1], bl[0] - 36, bl[1], hot1 ? 'r' : 'w', 9, { a: e1 }); for (const p of [tl, bl]) k.seg(p[0] - 54, p[1], p[0] - 18, p[1], hot1 ? 'r' : 'w', 9, { a: e1 }); k.tag('1 m', [tl[0] - 92, (tl[1] + bl[1]) / 2], hot1 ? 'r' : 'w', { k: e1, a: fl, z: 46 }); }
    }
    // the straight line, on the flat and then round the box
    if (t >= J.line) { const q = cl((t - J.line) / .8), go = eio((t - J.half) / 1.3) * .5, gap = (u0, u1) => { if (u1 > u0) k.pts(N(17, i => { const u = lerp(u0, u1, i / 16); return N_(u, 2 * u, .025); }), 'r', 12, { a: 1 - quip }); }; if (go > 0) { gap(0, Math.min(q, go - .11)); gap(go + .11, q); } else gap(0, q); // the line stops short of the ant, never across it
      ring(N_(1, 2, .05), 40, during(t, J.line + .7, J.half)); }
    if (t >= J.m && t < J.half - .1) tag('2.24 m', [N_(.5, 1)[0] + 130, N_(.5, 1)[1] - 150], 'r', J.m, J.half - .2, 62); else if (t >= J.r5) tag('√5', [N_(.5, 1)[0] + 130, N_(.5, 1)[1] - 150], 'r', J.r5, J.m, 62);
    if (t >= J.sq && t < J.r5) tag(t < J.t1 ? '2²' : '2² + 1²', [N_(.5, 1)[0] + 130, N_(.5, 1)[1] - 150], 'w', J.t2 - .1, J.r5, 58);
    // the middle of the shared edge
    const hf = during(t, J.half, J.ans); if (hf > 0) { for (const [u, a] of [[.25, 0], [.75, .2]]) { const q = N_(u, 1, .03); k.tag('½', [q[0] - 56, q[1]], 'r', { k: cl((t - J.half - a) / .3), a: hf, z: 56 }); } }
  },
});

// ------------------------------------------------------------------ 525 · four round stones in a row: nothing, £1, £2 and £3. Where you stand is what you've got, with your coins beside you
const SX = [-1.74, -.58, .58, 1.74], TOP = .34;
const bigCoin = (g, x, y, r, str, { sx = 1, a = 1 } = {}) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(Math.max(.05, sx), 1); for (const [q, c] of [[1.09, BK], [1, CR], [.82, BK], [.76, CR]]) { g.beginPath(); g.arc(0, 0, r * q, 0, TAU); g.fillStyle = c; g.fill(); } if (str) { g.font = `${r * 1.05}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = BK; g.fillText(str, 0, r * .06); } g.restore(); };
F.QQ525 = teased({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Probability', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'march*.4', cy: [820, 940, 645], y0: 1012,
  facts: [['2@£1', 'start with', '£1'], ['2@bet', 'each fair coin:', 'win or lose £1'], ['3@£3', 'stop at', '£3 or £0', 'r']],
  work: [['7@exactly', 'a fair bet keeps the average'], ['8@£1', 'so on average: still {r|£1}'], ['10@3#1', 'chance × £3 = £1'], ['10@1#1', 'chance = {r|1 in 3}']], answer: ['11@1', '1 in 3'],
  cast: { g: ['s2 h:curly/black t:robe/white l:white f:brown beard:black nomark', SX[1], 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 2: 'g:smile', 4: 'g:think+chin', 6: 'g:worry', 7: 'g:think', 9: 'g:neutral+rest', 11: 'g:happy', 12: 'g:flat+shrug', 13: 'g:sad+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(30, .2, 30, '#86796e', 0, -.2, 0), B(16, 12, .2, WALL, 0, 0, -2.2));
    s.add(frieze(4.55, -2.05, 10));
    SX.forEach(x => s.add(C(.5, .52, .06, BK, x, 0, 0, 36), C(.46, .46, .24, CM, x, .05, 0, 36), C(.51, .5, .05, BK, x, .29, 0, 36), C(.43, .43, .01, CM, x, .335, 0, 36)));
    // the far end: a little temple, the prize. The near end: a broken stump, nothing
    s.add(G(column(-.46, 0, 1.15, .1), column(.46, 0, 1.15, .1), B(1.4, .14, .4, BK, 0, 1.46, 0), poly([[-.72, 0], [.72, 0], [0, .38]], .3, BK, 0, 1.6, 0), poly([[-.5, 0], [.5, 0], [0, .26]], .32, CM, 0, 1.63, .02)).at(SX[3], 0, -.9));
    s.add(G(C(.15, .17, .7, CM, 0, 0, 0, 20), C(.24, .24, .1, BK, 0, 0, 0, 20), poly([[-.16, 0], [.16, 0], [.15, .22], [.02, .08], [-.08, .2]], .24, CM, 0, .68, 0)).at(SX[0] - .1, 0, -.9), G(C(.13, .13, .42, CM, 0, 0, 0, 16).rz(PI / 2)).at(SX[0] + .55, .12, -.8));
    const J = s.J = {
      got: w(2, '£1'), bet: w(2, 'bet'), H: w(2, 'Heads'), T: w(2, 'Tails'), stop3: w(3, '£3'), stop0: w(3, 'nothing'), q: w(4, '£3'),
      all: w(6, 'draw'), ever: w(6, 'forever'), bounce: w(6, 'bounce'), fair: w(7, 'fair'), avg: w(7, 'average'), had: w(7, 'exactly'),
      long: w(8, 'long'), still: w(8, '£1'), ways: w(9, '2'), w3: w(9, '£3'), w0: w(9, 'nothing'),
      ch: w(10, 'chance'), x3: w(10, '3#1'), has: w(10, '£1'), share: w(10, 'makes'), third: w(10, '1#1'), ans: w(11, '1'), quip: w(12, null, -.45),
    };
    const jump = .45; const hops = s.hops = [[J.H + .35, 2], [J.T + .35, 1], [J.all, 2], [J.ever, 1], [J.bounce, 2], [J.bounce + .5, 1], [J.long, 2], [lerp(J.long, J.still, .5), 1], [J.quip - .1, 0]];
    s.man = t => { let at = 1, x = SX[1], y = 0; for (const [a, to] of hops) { if (t < a) break; const q = cl((t - a) / jump); x = lerp(SX[at], SX[to], eio(q)); y = q < 1 ? .5 * sin(PI * q) : 0; at = to; } return { x: x - .1, y: TOP + y, at, cx: x }; };
    const pose = s.posePeople; s.posePeople = function (t, only) { const p = this.P.g, o = this.man(t); p.home.x = o.x; p.home.y = o.y; p.home.z = 0; p.root.scale.setScalar(.98); return pose.call(this, t, only); };
    s.sfx.push(...hops.map(h => ({ n: 'thud', t: h[0] + jump, g: .3 })), ...[J.H, J.T].map(t => ({ n: 'coin', t, g: .45 })), { n: 'pop', t: J.w3, g: .4 }, { n: 'pop', t: J.w0, g: .4 }, { n: 'slide', t: J.share, g: .45 }, { n: 'wrong', t: J.quip + .4, g: .25 });
    const k0 = sign_(s, 'HUDSON RIVER TRADING', 'Last coin standing #525', 9, 3, .072), cam = (ppu, x, y, el = 11) => ({ at: [x, y, 0], el, h: 1920 / ppu });
    orbit(s, [[{ t: 0 }, { at: [0, 9, 3], h: 6.04 }, 0], [{ t: 1.0 }, cam(228, 0, 1.25), 1.8], [{ t: s.u[5].s - .8 }, cam(203, 0, 1.56), 1.0], [{ t: J.ch - .4 }, cam(198, 0, 1.6), 1.0], [{ t: J.quip }, cam(370, SX[0] + .2, 1.4, 8), .9]], .08);
    return () => {};
  },
  draw(k) {
    const { g, t, s, P } = k, J = s.J, quip = cl((t - J.quip) / .3);
    const at = (x, y, z = 0) => P([x, y, z]);
    const tag = (str, p, c, a0, b0, z = 46) => k.tag(str, p, c, { k: cl((t - a0) / .3), a: during(t, a0, b0), z });
    const ring = (i, a) => { if (a > 0) k.pts(N(41, j => at(SX[i] + .6 * cos(TAU * j / 40), TOP, .6 * sin(TAU * j / 40))), 'r', 11, { a }); };
    tag('you: £0', at(SX[0] + .75, 1.0), 'r', J.quip + .7, 1e9, 46);
    // the price of each stone
    ['£0', '£1', '£2', '£3'].forEach((str, i) => k.tag(str, at(SX[i], .17, .56), 'w', { k: cl((t - 1.6 - i * .08) / .3), z: 52, a: 1 - quip }));
    tag('you', at(SX[1] - .1, 1.95), 'w', J.got - .5, J.bet, 44);
    // your coins: as many as you've got pounds, carried beside you
    const me = s.man(t), have = during(t, J.got - .4, J.x3 - .3) + cl((t - J.quip) / .3); if (have > 0) for (let i = 0; i < me.at; i++) { const p = at(me.cx + .39, me.y + .24 + i * .36, .2); bigCoin(g, p[0], p[1], .19 * p[3], '£', { a: have }); }
    // the coin in the air, and what each side does
    const flip = (a, side, b) => { const e = during(t, a - .5, b); if (e <= 0) return; const spin = t < a, p = at(0, 2.45); bigCoin(g, p[0], p[1] - (spin ? 30 * sin(PI * cl((t - a + .5) / .5)) : 0), 70, spin ? '' : side, { sx: spin ? abs(cos((t - a) * 17)) : 1, a: e }); };
    flip(J.H, 'H', J.T - .55); flip(J.T, 'T', J.stop3 - .2);
    tag('heads: +£1', at(1.15, 2.45), 'w', J.H, J.T - .5); tag('tails: −£1', at(-1.15, 2.45), 'w', J.T, J.stop3 - .2);
    const bet = during(t, J.bet, J.H - .55); if (bet > 0) { const p = at(0, 2.45); bigCoin(g, p[0], p[1], 70, '?', { a: bet, sx: abs(cos((t - J.bet) * 4)) }); }
    // where it stops
    ring(3, during(t, J.stop3, J.stop0 - .1)); tag('stop', at(SX[3], 2.35, -.9), 'r', J.stop3, s.u[3].s - .1); ring(0, during(t, J.stop0, s.u[3].s - .1)); tag('stop', at(SX[0], 1.5), 'r', J.stop0, s.u[3].s - .1);
    tag('chance?', at(SX[3], 2.35, -.9), 'r', J.q, s.u[5].s - .2, 50);
    // there and back, for ever
    const arc = (a, b, h, c, q, al, w = 10) => { if (q <= 0 || al <= 0) return; const n = Math.max(2, Math.ceil(25 * q)), pts = N(n, i => { const u = i / 24 * Math.min(1, q * 25 / n); return at(lerp(a, b, u), 2.3 + h * sin(PI * u)); }); k.pts(pts, c, w, { a: al }); const p = pts[n - 1], o = pts[n - 2]; if (q >= 1) k.arrow(o[0], o[1], p[0] + (p[0] - o[0]), p[1] + (p[1] - o[1]), c, w, { a: al, h: 34 }); };
    const loop = during(t, J.all, J.fair - .2); if (loop > 0) { arc(SX[1], SX[2], .35, 'w', cl((t - J.all) / .5), loop); const q = cl((t - J.ever) / .5); if (q > 0) { const pts = N(25, i => { const u = i / 24 * q; return at(lerp(SX[2], SX[1], u), 2.3 - .14 * sin(PI * u)); }); k.pts(pts, 'w', 10, { a: loop }); } tag('and again, and again...', at(0, 2.85), 'r', J.ever, J.fair - .2, 46); }
    // one fair bet, from £1: half the time £2, half the time nothing
    const one = during(t, J.fair, J.long - .1); if (one > 0) {
      arc(SX[1], SX[2], .35, 'w', cl((t - J.fair) / .45), one); arc(SX[1], SX[0], .35, 'w', cl((t - J.fair - .2) / .45), one);
      tag('half: £2', at(SX[2] + .2, 2.7), 'w', J.fair + .3, J.long - .1, 44); tag('half: £0', at(SX[0], 2.7), 'w', J.fair + .5, J.long - .1, 44);
      tag('average: £1', at(SX[1] + .2, 3.0), 'r', J.had, J.long - .1, 56);
    }
    if (during(t, J.long, J.ways) > 0) { tag('average: still £1', at(SX[1] + .25, 2.65), 'r', J.long, J.ways - .1, 52); ring(1, during(t, J.still, J.ways - .1)); }
    // two endings
    ring(3, during(t, J.w3, J.ch - .2)); ring(0, during(t, J.w0, J.ch - .2));
    tag('end: £3', at(SX[3], 2.35, -.9), 'r', J.w3, J.ch - .2); tag('end: £0', at(SX[0], 1.55), 'r', J.w0, J.ch - .2);
    // three games that average £1: one ends with £3, two with nothing
    const three = during(t, J.x3, J.quip - .1); if (three > 0) {
      const X = [-1.36, 0, 1.36], e = eio((t - J.share) / .7), back_ = eio((t - J.ans + .2) / .6);
      X.forEach((x, i) => { const p = at(x, 2.55), r = .42 * p[3], on = pop(t, J.x3 + i * .12); if (on <= 0) return; g.save(); g.globalAlpha *= three; for (const [q, c] of [[1.06, BK], [1, CR], [.88, BK], [.84, '#eeb27c']]) { g.beginPath(); g.arc(p[0], p[1], r * q * on, 0, TAU); g.fillStyle = c; g.fill(); } g.restore(); });
      // the three coins: in the winner's shield, then one each, then back to the winner
      const p0 = X.map(x => at(x, 2.55)); for (let i = 0; i < 3; i++) { const u = e * (1 - back_), a = [p0[0][0], p0[0][1] + (1 - i) * 52], b = [p0[i][0], p0[i][1]]; bigCoin(g, lerp(a[0], b[0], u), lerp(a[1], b[1], u) - 60 * sin(PI * u) * (i > 0), 40, '£', { a: three * cl((t - J.x3 - .3) / .2) }); }
      tag('3 games', at(0, 3.14), 'w', J.x3, J.share + .3, 48); tag('shared: £1 each', at(0, 3.14), 'r', J.share + .6, J.ans - .2, 48); tag('1 win in 3', at(0, 3.14), 'r', J.ans + .2, J.quip - .1, 54);
      
      if (t > J.ans) { const p = p0[0], r = .42 * p[3] * 1.14; k.pts(N(41, j => [p[0] + r * cos(TAU * j / 40), p[1] + r * sin(TAU * j / 40)]), 'r', 11, { a: three * cl((t - J.ans) / .3) }); }
    }
  },
});
export default F;
