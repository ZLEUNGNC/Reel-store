// Noir, batch 3: QQ39 cloakroom, QQ343 vault, QQ58 scales, QQ369 plank over the water. Gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, rod, setRod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, THREE } from '../../core/base2.mjs'; import { lesson, view, intro, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.02, .02, .02], bgb: [.03, .03, .03], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a';
const FOC = 960 / Math.tan(17 * PI / 180);
// a camera straight in front: the point (x, y) in the middle of the free space, ppu pixels to one unit
const front = (x, y, ppu) => [[x, y + .02 * FOC / ppu, FOC / ppu], [x, y, 0], 34];
const sgn = (s, firm, title, y, ppu) => intro(s, plate(firm, title, 900 / ppu * .96, 900 / ppu * .6, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#141414', res: 200, fz: .085, lw: .76, ly: .4 }), 0, y, 3, { up: 16, t0: 1.45, fill: 900 });
const between = (t, a, b) => t >= a && t < b;
const num = (txt, w, h, bg = '#f4f2ea', c = '#0a0a0a') => texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${H * .82}px Type`; g.fillText(txt, W / 2, H * .55); }, 0, 0, 0, 0, { res: 300, glow: 1 });
const hex = (p, q) => [p, q];
// ------------------------------------------------------------------ 39 · coats in the dark
const COAT = [[-.11, .42], [.11, .42], [.31, .29], [.38, -.14], [.25, -.17], [.21, .12], [.27, -.5], [-.27, -.5], [-.21, .12], [-.25, -.17], [-.38, -.14], [-.31, .29]];
const coat = (kind) => { const c = { w: '#f6f6f6!', wd: '#8d8d8d!', n: '#7a7a7a!', nd: '#484848!', u: '#666666!', ud: '#424242!' }[kind]; const g = G(poly(COAT, .06, c)); const ink = kind[0] === 'w' ? '#333333!' : '#1c1c1c!';
  if (kind[0] === 'w') g.add(B(.025, .84, .02, ink, 0, -.47, .08), B(.14, .09, .02, ink, .09, .17, .08), ...[-1, 1].map(q => B(.02, .3, .02, ink, q * .25, -.05, .08).rz(q * .12)));
  else if (kind[0] === 'n') g.add(poly([[-.11, .42], [0, .12], [.11, .42]], .02, ink, 0, 0, .06), ...[0, 1, 2].map(i => S(.033, '#e8e8e8!', .05, -.02 - i * .15, .09, 1)));
  g.add(T(.07, .018, '#c8c8c8!', 0, .5, .02, 10, {}, PI * 1.3).rz(-.3)); return g; };
const KINDS = ['w', 'wd', 'n', 'nd', 'u', 'ud'];
F.QQ39 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [790, 850, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@1,000', '', '1,000 coats'], ['2@exactly', '', '20 inside out', 'g'], ['3@lights', '', 'in the dark']],
  cast: { c: ['s1 h:slick/black mo:black t:stripe/white/black l:char f:black hat:beanie/black nomark', 0, -9, 0, { to: 'cam', arm: 'rest' }] }, acts: { 14: 'c:smug+point' },
  work: [['7@Take', 'take any {g|20} off the rack'], ['8@6', 'say 6 of them are inside out'], ['8@14', 'the rack has 20 − 6 = {g|14}'], ['10@turn', 'flip yours: 20 − 6 = {g|14}']], answer: ['13@take', 'take 20, turn them all'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the cloakroom
    s.add(G(B(40, 40, .2, '#1d1d1d', 0, -18, -1.2), ...N(19, i => B(.06, 40, .05, '#0c0c0c!', -13 + i * 1.45, -18, -1.08))));
    N(4, j => s.add(rod([-4.9, 4.45 - j * .88, -.1], [4.9, 4.45 - j * .88, -.1], .045, '#8a8a8a', 8)));
    const lamp = G(C(.03, .03, 4, '#2a2a2a', 0, .45, 0, 8), C(.14, .7, .45, '#4a4a4a', 0, 0, 0, 30), C(.66, .66, .03, '#ffffff!', 0, -.01, 0, 30)).at(0, 5.6, -.4), bulbOff = C(.67, .67, .05, '#222222!', 0, 5.58, -.4, 30); s.add(lamp, bulbOff);
    // 56 coats stand for the 1,000. 20 are inside out; the 20 we take have 6 of them
    const r = rng('coats39'), slot = N(56, i => [(i % 14 - 6.5) * .68, 4 - Math.floor(i / 14) * .88, 0]);
    const order = N(56, i => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); const taken = order.slice(0, 20), left = order.slice(20);
    const wi = [2, 5, 9, 11, 13, 17]; const white = new Set([...wi.map(i => taken[i]), ...left.slice(0, 14)]);
    const coats = N(56, i => { const g = G(), v = {}; for (const k of KINDS) { v[k] = coat(k); g.add(v[k]); } const gold = poly(COAT, .03, GO + '!', 0, 0, -.06).sc(1.17, 1.13, 1); g.add(gold); s.add(g); return { g, v, gold, ti: taken.indexOf(i), li: left.indexOf(i) }; });
    const glove = G(R(.34, .34, .16, '#ffffff!', 0, -.17, 0, .1), ...N(4, i => R(.07, .26, .12, '#ffffff!', -.12 + i * .08, .1, 0, .03)), R(.08, .2, .12, '#ffffff!', -.22, -.06, 0, .03).rz(.6)); s.add(glove);
    const T_ = s.my = { off: w(3, 'lights'), feel: w(3, 'feel', -.2), take: w(7, 'Take'), took: w(7, 'pile'), six: w(8, '6'), rk: w(8, '14', -.25), oth: w(9, 'other'), f6: w(10, '6'), f14: w(10, '14'), turn: w(10, 'turn'), k2: w(12, 'matter'), k15: w(12, 'missing'), k6: w(12, 'matches', -.2), slot, taken };
    const go = i => lerp(T_.take, T_.took - .5, i / 19);
    const pileSlot = i => [(i % 10 - 4.5) * .93, -.2 - Math.floor(i / 10) * 1.05, .2];
    s.sfx.push({ n: 'thud', t: T_.off, g: .7 }, ...N(7, i => ({ n: 'swish', t: go(i * 3), g: .2 })), { n: 'paper', t: T_.f6, g: .5 }, { n: 'paper', t: T_.f14, g: .5 });
    const k0 = sgn(s, 'MAN GROUP', 'Coats in the dark #39', 2.5, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, 3.0, 101), 1.3], ['6+-.8', ...front(0, 1.84, 92), 1.2]], .2);
    const g_ = guest(s, 'c', { y: 560, h: 225 });
    return t => {
      const q = g_(t); const lit = t < T_.off; lamp.visible = true; lamp.children[2].visible = lit; bulbOff.visible = !lit;
      // how many inside out are in the pile at first, in the "it doesn't matter" part
      const kk = between(t, T_.k2, T_.k15) ? 2 : between(t, T_.k15, T_.k6) ? 15 : 6;
      coats.forEach((c, i) => {
        const mine = c.ti >= 0; let p = slot[i], face = white.has(i) ? 'w' : 'n', dim = false, gold = false, sx = 1, sc = .77, dz = 0;
        if (t >= T_.off + (i % 7) * .03) face = 'u';
        if (mine) { const k = eio((t - go(c.ti)) / .5), b = pileSlot(c.ti); p = [0, 1, 2].map(j => lerp(slot[i][j], b[j], k)); p[2] += 1.2 * sin(PI * k); sc = lerp(.77, 1.02, k); }
        if (mine) {
          if (t >= T_.six && wi.includes(c.ti)) face = 'w';
          if (t >= T_.oth && !wi.includes(c.ti)) face = 'n';
          const inW = wi.includes(c.ti), tf = (inW ? T_.f6 : T_.f14) + (inW ? wi.indexOf(c.ti) * .07 : (c.ti % 10) * .05 + Math.floor(c.ti / 10) * .1);
          if (t >= T_.turn && t < T_.f6) dz = .12 * sin(PI * cl((t - T_.turn - c.ti * .02) / .5));
          if (t >= tf - .15) { const u = cl((t - tf + .15) / .34); sx = Math.max(.06, abs(cos(PI * u))); if (u > .5) face = inW ? 'n' : 'w'; }
          if (t >= T_.k2) face = c.ti < 20 - kk ? 'w' : 'n';
          if (between(t, T_.six, T_.rk)) dim = !wi.includes(c.ti);
          if (between(t, T_.rk, s.u[8].s)) dim = true;
          if (between(t, T_.f6 - .1, T_.f14 - .2)) dim = !wi.includes(c.ti);
          if (between(t, T_.f14 - .2, w(11, "that's", -.1))) dim = wi.includes(c.ti);
          if (between(t, w(11, 'rack', -.45), s.u[11].s)) dim = true;
        } else {
          if (t >= T_.rk) face = white.has(i) ? 'w' : 'n';
          if (t >= T_.k2) face = c.li < 20 - kk ? 'w' : 'n';
          if (t >= T_.take + .3 && t < T_.rk) dim = true;
          if (between(t, T_.rk, s.u[8].s)) dim = face !== 'w';
          if (between(t, s.u[8].s, w(11, 'rack', -.45))) dim = true;
          if (between(t, w(11, 'rack', -.45), s.u[11].s)) dim = face !== 'w';
          if (t >= s.u[12].s) dim = true;
        }
        if (lit && white.has(i) && t >= w(2, 'exactly')) gold = true;
        if (lit && !white.has(i) && t >= w(2, 'exactly')) dim = true;
        if (q > 0) { dim = true; }
        const kind = face + (dim ? 'd' : ''); for (const k of KINDS) c.v[k].visible = k === kind; c.gold.visible = gold;
        c.g.position.set(p[0], p[1] + dz, p[2]); c.g.scale.set(sc * sx, sc, sc); c.g.rotation.z = .02 * sin(t * 1.4 + i);
      });
      // a hand feels along the second rail: every coat feels the same
      const gu = cl((t - T_.feel) / 1.6); glove.visible = gu > 0 && t < T_.feel + 1.9; glove.position.set(lerp(-3.6, 1.2, gu), 3.04 + .09 * sin(gu * 22), .5); glove.scale.setScalar(.95);
    };
  },
  draw(k) {
    const { t, s, P, past, on, g } = k, M = s.my;
    if (past('2@1,000') && !past(4)) k.tag('1,000 coats (56 drawn)', P([0, 4.82, 0]), 'w', { k: on('2@1,000', .3), z: 46 });
    if (past('2@exactly') && t < M.off) k.tag('20 inside out', P([0, .5, 0]), 'g', { k: on('2@exactly', .3), z: 56 });
    if (past('3@see') && !past('3@feel')) k.tag('which ones?', P([0, .5, 0]), 'w', { k: on('3@see', .3), z: 52 });
    if (past('3@feel') && !past(4)) k.tag('they all feel the same', P([0, .5, 0]), 'w', { k: on('3@feel', .3), z: 50 });
    if (past('4@2') && !past(6)) { const a = P([-3.4, .4, 0]), b = P([3.4, -1.4, 0]), q = on('4@2', .4); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], 'g', 8, { close: 1, dash: [22, 18], a: q }); k.tag('pile 2: empty', [540, (a[1] + b[1]) / 2], 'g', { k: q, z: 50 }); k.tag('pile 1: the rack', P([0, 4.82, 0]).map((v, i) => i ? v - 62 : v), 'w', { k: q, z: 44 }); }
    // the search that never finds them
    if (past('6@never') && !past('6@nobody')) { const u = (t - s.wt(6, 'never')) / 1.4, p = P([sin(u * 2.3) * 3.4, 2.5 + 1.3 * sin(u * 4.1), 0]), pts = N(33, i => [p[0] + 80 * cos(i / 32 * TAU), p[1] + 80 * sin(i / 32 * TAU)]); k.pts(pts, 'g', 10); k.tag('?', [p[0] + 112, p[1] - 70], 'g', { z: 62 }); }
    if (past('7@Take')) {
      const R_ = P([0, 4.75, 0]), Y = P([0, .62, 0]);
      let top = 'the rack'; if (past(M && '8@14')) top = 'the rack: {g|14} inside out';
      let bot = 'your pile: any 20'; if (past('8@6')) bot = 'your pile: {g|6} inside out'; if (past('9@other')) bot = '6 inside out · {g|14} right way'; if (past('10@6')) bot = '6 turn right way'; if (past('10@14')) bot = '14 turn inside out'; if (past('11@14')) bot = 'your pile: {g|14} inside out';
      if (t >= M.k2) { const kk = t < M.k15 ? 2 : t < M.k6 ? 15 : 6; top = `the rack: {g|${20 - kk}} inside out`; bot = `your pile: {g|${20 - kk}} inside out`; if (t < M.k6) bot = `grabbed ${kk}? yours: {g|${20 - kk}} inside out`; }
      k.tag(top, R_, 'w', { k: on('7@Take', .3), z: 46 }); k.tag(bot, Y, 'w', { k: on('7@Take', .3), z: 46 });
    }
  },
});
// ------------------------------------------------------------------ 343 · the vault with too many locks
const PAIRS = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]];
const LK = i => [(i % 5 - 2) * 1.95, i < 5 ? 2.7 : 1.15];
const lockShape = () => { const make = c => G(R(1.0, .7, .3, c, 0, -.35, 0, .1), C(.1, .1, .05, '#0a0a0a!', 0, 0, .16, 14).rx(PI / 2), B(.07, .2, .03, '#0a0a0a!', 0, -.2, .17)); const v = { a: make('#c9c9c9'), b: make('#5a5a5a'), g: make(GO + '!') }; const sh = G(T(.29, .075, '#e0e0e0', 0, .16, 0, 18, {}, PI), ...[-1, 1].map(q => C(.075, .075, .18, '#e0e0e0', q * .29, 0, 0, 10))).at(0, .33, 0); const g = G(v.a, v.b, v.g, sh); return { g, v, sh }; };
const keyShape = () => G(T(.17, .07, GO + '!', 0, .2, 0, 18), B(.11, .46, .08, GO + '!', 0, -.42, 0), B(.19, .09, .08, GO + '!', .13, -.42, 0), B(.15, .08, .08, GO + '!', .11, -.24, 0));
const GUARD = (sk, hair, extra = '') => `${sk} h:${hair}/black t:shirt/grey tie:black l:char f:black hat:police/black ${extra} nomark`;
const GN = ['a', 'b', 'c', 'd', 's'];
F.QQ343 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'heist*.6', cy: [800, 880, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@5', '', '5 guards, 1 vault'], ['3@3', '', '3 can open it', 'g'], ['3@2', '', '2 can\'t']],
  cast: { a: [GUARD('s1', 'crop'), -3.9, 0, 0, { arm: 'rest' }], b: [GUARD('s1', 'buzz', 'mo:black'), -1.95, 0, 0, { arm: 'rest' }], c: [GUARD('s1', 'side'), 0, 0, 0, { arm: 'rest' }], d: [GUARD('s1', 'crop'), 1.95, 0, 0, { arm: 'rest' }], s: [GUARD('s1', 'bun', 'lash'), 3.9, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 13: 's:sad+shrug' },
  work: [['6@lock', '2 guards: a lock {g|neither} opens'], ['7@everybody', 'the other 3 all have its key'], ['10@every', 'every pair: {g|its own} lock'], ['10@10', 'pairs from 5 guards = {g|10}']], answer: ['12@10', '10 locks'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the vault: a round steel door in a stone wall
    s.add(G(B(40, 40, .2, '#262626', 0, -18, -2.2), ...N(12, i => B(40, .06, .05, '#101010!', 0, -6 + i * 1.3, -2.08))));
    const rim = R(10.1, 3.5, .25, '#8f8f8f', 0, 0, -1.8, .35), rimG = R(10.4, 3.8, .2, GO + '!', 0, -.15, -1.9, .4), face = R(9.7, 3.1, .3, '#333333', 0, .2, -1.65, .25); s.add(rim, rimG, face, ...N(16, i => S(.09, '#b0b0b0', (i % 8 - 3.5) * 1.3, i < 8 ? 3.4 : .1, -1.45, 1)));
    const wheel = G(T(1.0, .13, '#c4c4c4', 0, 0, 0, 36), ...N(3, i => B(.13, 2.0, .13, '#c4c4c4', 0, -1.0, 0)).map((m, i) => G(m).rz(i * PI / 3)), S(.3, '#dddddd', 0, 0, 0, 2)).at(0, 1.75, -1.2); s.add(wheel);
    s.add(B(12, .3, 3, '#1a1a1a', 0, -3.1, .2));
    const locks = N(10, i => { const l = lockShape(); l.g.position.set(...LK(i), -.6); s.add(l.g); return l; });
    const keys = N(5, i => { const k = keyShape(); s.add(k); return k; });
    GN.forEach((n, i) => { const b = num(String(i + 1), .26, .26); b.position.set(0, .26, .25); s.P[n].torso.add(b); });
    const T_ = s.my = {
      three: w(3, '3'), two: w(3, '2', -.15), can: w(3, "can't"), pick: w(6, '2'), lockA: w(6, 'lock'), else_: w(7, 'anybody'), keys: w(7, 'everybody'), own: w(8, 'belongs'), pick2: w(9, 'different'), need: w(9, 'lock'), same: w(9, 'same'), got: w(9, 'least'), lb: w(9, 'key') + .35, rest: w(10, 'every'), ten: w(10, '10'), t1: w(11, 'works', -.2), t2: w(11, 'Any'), t3: w(11, 'every', -.1),
    };
    T_.appear = i => i === 0 ? T_.lockA : i === 1 ? T_.lb : lerp(T_.rest, T_.ten, (i - 2) / 7);
    s.sfx.push({ n: 'click', t: T_.lockA, g: .6 }, { n: 'click', t: T_.lb, g: .6 }, ...N(8, i => ({ n: 'click', t: T_.appear(i + 2), g: .35 })), { n: 'slide', t: T_.three, g: .35 }, { n: 'wrong', t: T_.can, g: .3 }, { n: 'coin', t: T_.keys, g: .4 }, { n: 'coin', t: T_.t1, g: .5 }, { n: 'coin', t: T_.t2, g: .5 }, { n: 'coin', t: T_.t3, g: .5 });
    const k0 = sgn(s, 'POINT72', 'The vault with too many locks #343', .8, 100);
    const q0 = s.u[s.u.length - 2].s - .5;
    view(s, [k0, [{ t: 1.4 }, ...front(0, .75, 101), 1.3], ['6+-.8', ...front(0, .6, 97), 1.2], [{ t: q0 }, ...front(3.55, -1.0, 215), .9]], .15);
    s.labA = t => 1 - cl((t - q0) / .25); s.sfx.push({ n: 'whoosh', t: q0, g: .4 });
    return t => {
      // who has stepped up to the door
      let up = [], focus = null;
      if (t >= T_.three - .2) up = [1, 2, 3]; if (t >= T_.two) up = [1, 2]; if (t >= s.u[3].s) up = [];
      if (t >= T_.pick) up = [0, 1]; if (t >= T_.else_) up = [0, 1, 2];
      if (t >= T_.own) up = [0, 1]; if (t >= T_.pick2) up = [0, 2];
      if (t >= T_.rest) up = []; if (t >= T_.t1) up = [0, 1, 2]; if (t >= T_.t2) up = [1, 3, 4]; if (t >= T_.t3) up = [0, 2, 4]; if (t >= s.u[11].s) up = [];
      // smooth steps: average the recent past
      const stepAt = (tt, i) => { let u = []; if (tt >= T_.three - .2) u = [1, 2, 3]; if (tt >= T_.two) u = [1, 2]; if (tt >= s.u[3].s) u = []; if (tt >= T_.pick) u = [0, 1]; if (tt >= T_.else_) u = [0, 1, 2]; if (tt >= T_.own) u = [0, 1]; if (tt >= T_.pick2) u = [0, 2]; if (tt >= T_.rest) u = []; if (tt >= T_.t1) u = [0, 1, 2]; if (tt >= T_.t2) u = [1, 3, 4]; if (tt >= T_.t3) u = [0, 2, 4]; if (tt >= s.u[11].s) u = []; return u.includes(i) ? 1 : 0; };
      const quip = t >= q0;
      GN.forEach((n, i) => { const P_ = s.P[n].root; let k = 0; for (let j = 0; j < 8; j++) k += stepAt(t - j * .05, i) / 8; P_.position.set((i - 2) * 1.95, -2.8, .25 + .7 * k); P_.scale.setScalar(1.55); P_.rotation.y = 0; P_.op = quip ? (i === 4 ? 1 : .25) : up.length && !up.includes(i) ? (t >= T_.keys && t < T_.own && i > 2 ? 1 : .3) : 1; });
      // the door
      const opened = between(t, T_.three, T_.two) || (t >= T_.t1 + .9 && t < s.u[11].s); rimG.visible = opened;
      const shake = between(t, T_.can, T_.can + .7) ? sin((t - T_.can) * 40) * .1 : 0; wheel.visible = t < T_.lockA - .2; wheel.rotation.z = shake + (between(t, T_.three, T_.two) ? 2.5 * eio((t - T_.three) / .8) : 0);
      // the locks
      locks.forEach((l, i) => {
        const a = T_.appear(i), q = cl((t - a) / .3); l.g.visible = q > 0; l.g.scale.setScalar(q > 0 ? Math.max(.01, back(q)) : .01);
        let v = 'a', open = 0;
        if (i === 0) { if (between(t, T_.pick2, T_.same)) v = 'b'; if (between(t, T_.same, T_.lb)) v = 'a'; }
        if (i === 0 && between(t, T_.lb, T_.rest)) v = 'b';
        const tr = t >= T_.t3 ? T_.t3 : t >= T_.t2 ? T_.t2 : T_.t1;
        if (t >= T_.t1 && t < s.u[11].s) { const u = t - tr - i * .09; if (u > 0) { v = 'g'; open = cl(u / .2); } else v = 'a'; }
        if (t >= s.u[11].s) v = 'g';
        if (quip) v = 'b';
        for (const n of ['a', 'b', 'g']) l.v[n].visible = n === v; l.sh.position.y = .33 + .24 * open;
      });
      // keys held up over the guards who have one
      keys.forEach((k, i) => {
        let a = null;
        if (i >= 2 && between(t, T_.keys, T_.own + 2)) a = T_.keys + (i - 2) * .25;
        
        if (i >= 2 && t >= T_.own && t < T_.pick2) a = T_.keys + (i - 2) * .25;
        if (t >= T_.own + 2 && i >= 2 && t < T_.pick2) a = T_.keys;
        if (t >= T_.pick2) a = i === 2 && between(t, T_.got, T_.rest) ? T_.got : null;
        const q = a === null ? 0 : cl((t - a) / .3); k.visible = q > 0; const P_ = s.P[GN[i]].root.position; k.position.set(P_.x, .45 + .05 * sin(t * 3 + i), P_.z); k.scale.setScalar(Math.max(.01, back(q)) * .95);
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    const door = (str, c, at) => k.tag(str, [540, P([0, 3.68, 0])[1]], c, { k: at, z: 52 });
    if (past('3@3') && t < M.two) door('3 guards: it opens', 'g', on('3@3', .3));
    if (t >= M.two && !past(4)) door('2 guards: stays shut', 'w', cl((t - M.two) / .3));
    if (past(4) && t < M.pick) { const p = P([0, .45, 0]); if (!past('6+-.8')) k.tag('how many locks?', [p[0], p[1]], 'g', { k: on(4, .3), z: 56 }); }
    // the two who must stay locked out
    const no = (i, a) => { const p = s.P[GN[i]].root.position, q = P([p.x, .5, p.z]); k.cross(q[0], q[1], 30, 'w', a, 14); };
    if (t >= M.lockA && t < M.else_) { no(0, cl((t - M.lockA) / .3)); no(1, cl((t - M.lockA) / .3)); }
    if (t >= M.keys && t < M.pick2) { no(0, 1); no(1, 1); }
    if (t >= M.need && t < M.rest) { no(0, cl((t - M.need) / .3)); if (t < M.same) no(2, cl((t - M.need) / .3)); }
    if (past('7@3') && t < M.keys) { const p = P([-1.95, .7, .9]); k.tag('3 guards: must get in', p, 'g', { k: on('7@3', .3), z: 48 }); }
    // whose lock is whose
    PAIRS.forEach(([a, b], i) => { const at = i === 0 ? M.own : i === 1 ? M.lb + .2 : M.appear(i) + .1; if (t < at || (i === 1 && t < M.lb)) return; const [x, y] = LK(i), p = P([x, y - .65, -.45]); const hot = (i === 0 && t < M.pick2) || (i === 1 && t < M.rest); k.tag(`not ${a + 1},${b + 1}`, p, hot ? 'g' : 'w', { k: cl((t - at) / .25), z: 38 }); });
    if (t >= M.same && t < M.lb) { const p = P([LK(0)[0], LK(0)[1] + .1, -.4]); if (t >= M.got) { k.line([0, .7, .3], [LK(0)[0] + .55, LK(0)[1] - .05, -.4], 'g', 9, { k: cl((t - M.got) / .35) }); k.tag('3 has its key', [p[0] + 300, p[1]], 'g', { k: cl((t - M.got) / .3), z: 44 }); } else k.tag('same lock?', [p[0] + 240, p[1]], 'w', { k: cl((t - M.same) / .3), z: 46 }); }
    if (past('10@10') && t < M.t1) door('5 guards: 10 pairs', 'g', on('10@10', .3));
    if (t >= M.t1 && !past(12)) { const who = t >= M.t3 ? '1, 3, 5' : t >= M.t2 ? '2, 4, 5' : '1, 2, 3'; door(`guards ${who}: all open`, 'g', cl((t - M.t1) / .3)); }
    if (past(12)) door('10 locks', 'g', on(12, .3));
  },
});
// ------------------------------------------------------------------ 58 · one go on the scales
const SX = i => (i % 5 - 2) * 1.97, SY = i => i < 5 ? .45 : -1.95;
const sackShape = (i) => { const prof = [[0, 0], [.5, 0], [.6, .22], [.55, .6], [.3, .92], [.14, 1.02], [.26, 1.22], [0, 1.2]]; const v = { a: '#8c8c8c', b: '#4a4a4a', g: GO }; const g = G(), o = {}; for (const k in v) { o[k] = G(); for (let j = 0; j + 1 < prof.length; j++) { const [r0, y0] = prof[j], [r1, y1] = prof[j + 1]; if (y1 > y0) o[k].add(C(Math.max(.01, r1), Math.max(.01, r0), y1 - y0, v[k] + (k === 'g' ? '!' : ''), 0, y0, 0, 14)); } o[k].add(T(.17, .035, '#1a1a1a', 0, 1.02, 0, 14).rx(PI / 2)); g.add(o[k]); } const n = num(String(i + 1), .46, .42); n.position.set(0, .4, .62); g.add(n); return { g, v: o }; };
const coinS = (c = GO) => G(C(.27, .27, .082, c + '!', 0, 0, 0, 20), T(.25, .012, '#4a350c!', 0, .082, 0, 20).rx(PI / 2));
F.QQ58 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Timed OA prep'], mood: 'stage', look: LOOK, post: noir, music: 'quirky*.55', cy: [800, 860, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@10', '', '10 sacks'], ['2@real', '', 'real 10 g'], ['2@fake', '', 'fake 9 g', 'g'], ['3@once', '', 'weigh once']],
  cast: { y: ['s1 w:1.2 h:slick/black t:suit/grey/black/white l:char f:black hat:bowler/black mo:black nomark', 0, -9, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'y:smug+rub' },
  work: [['6@3', '1 from each: 3 short, but {g|which 3?}'], ['7@first', 'try 1,2,3: 3 is {g|3} or {g|1+2}'], ['8@doubling', 'double: 1, 2, 4, 8 … 512'], ['10@8', '13 = {g|8 + 4 + 1}']], answer: ['12@double', 'double, weigh once'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a back room: panelled wall and a long table
    s.add(G(B(40, 40, .2, '#222222', 0, -18, -2.4), ...N(9, i => R(2.3, 12, .1, '#2b2b2b', -11 + i * 2.75, -5, -2.25, .1))));
    s.add(B(11.5, .25, 1.8, '#3a3a3a', 0, .2, -.2), B(11.5, .25, 1.8, '#3a3a3a', 0, -2.2, -.2));
    const sacks = N(10, i => { const k = sackShape(i); k.g.position.set(SX(i) - .32, SY(i), 0); k.g.scale.setScalar(1.3); s.add(k.g); return k; });
    const stacks = N(10, i => { const g = G(...N(15, j => coinS().at(0, j * .092, 0))); s.add(g); return g; });
    // the scales: a long tray with a dial above it
    const tray = G(B(9.6, .16, 1.0, '#b8b8b8', 0, 0, 0), B(.5, .5, .5, '#777777', 0, -.5, 0)).at(0, 2.35, 0); s.add(tray);
    const dial = G(C(.82, .82, .25, '#c9c9c9', 0, 0, 0, 40).rx(PI / 2), C(.68, .68, .04, '#f4f4f4!', 0, 0, 0, 40).rx(PI / 2).at(0, 0, .26), ...N(11, i => B(.04, .14, .02, '#101010!', 0, .48, .31)).map((m, i) => G(m).rz(1.9 - i * .38))).at(0, 3.75, -.1); const needle = G(B(.075, .58, .03, GO + '!', 0, 0, 0)).at(0, 3.75, .28); s.add(dial, needle, S(.09, '#101010!', 0, 3.75, .34, 1));
    const real = G(coinS().rx(PI / 2)).sc(1.9).at(-2.7, 3.55, .2), fake = G(coinS().rx(PI / 2)).sc(1.9).at(2.7, 3.55, .2); s.add(real, fake);
    const T_ = s.my = {
      one: w(6, '1'), short: w(6, '3'), which: w(6, 'which'), try_: w(7, 'Try'), s3: w(7, 'third', -.1), s12: w(7, 'first', -.1), dbl: [w(8, '1'), w(8, '2'), w(8, '4'), w(8, '8')], d0: w(8, 'way'), d1: w(8, '512'), put: w(9, 'Put'), r13: w(9, '13'), back_: w(10, "There's"), g8: w(10, '8'), g4: w(10, '4'), g1: w(10, '1#2'), any: w(11, 'any'), ans: s.u[11].s,
    };
    T_.dt = i => i < 4 ? T_.dbl[i] : lerp(T_.d0, T_.d1, (i - 4) / 5);
    const coinsAt = (t, i) => { if (t >= T_.dt(i)) return [[1, 2, 4, 8, 10, 11, 12, 13, 14, 15][i], 1 << i, T_.dt(i)]; if (t >= s.u[7].s) return [0, 0, 0]; if (t >= T_.try_) return i < 3 ? [i + 1, i + 1, T_.try_ + i * .3] : [0, 0, 0]; if (t >= s.u[6].s) return [0, 0, 0]; if (t >= T_.one) return [1, 1, T_.one + i * .05]; return [0, 0, 0]; };
    s.my.coinsAt = coinsAt;
    s.sfx.push({ n: 'coin', t: T_.one, g: .5 }, { n: 'coin', t: T_.try_, g: .4 }, ...N(10, i => ({ n: 'coin', t: T_.dt(i), g: .3 })), { n: 'slide', t: T_.put, g: .5 }, { n: 'thud', t: T_.r13 - .1, g: .5 }, { n: 'coin', t: T_.g8, g: .5 }, { n: 'coin', t: T_.g4, g: .5 }, { n: 'coin', t: T_.g1, g: .5 });
    const k0 = sgn(s, 'GOLDMAN SACHS', 'One go on the scales #58', 1.0, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, 2.0, 101), 1.3], ['6+-.8', ...front(0, .95, 95), 1.2]], .15);
    const g_ = guest(s, 'y', { y: 560, h: 225 });
    return t => {
      const q = g_(t);
      // which sacks are lit
      let gold = [], dim = [];
      if (between(t, T_.try_, s.u[7].s)) dim = [3, 4, 5, 6, 7, 8, 9];
      if (between(t, T_.s3, T_.s12)) gold = [2]; if (between(t, T_.s12, s.u[7].s)) gold = [0, 1];
      if (t >= T_.g8) gold = [3]; if (t >= T_.g4) gold = [3, 2]; if (t >= T_.g1) gold = [3, 2, 0];
      if (between(t, T_.any, T_.ans)) gold = [1, 2];
      if (t >= T_.g8) dim = N(10, i => i).filter(i => !gold.includes(i));
      if (q > 0) { dim = N(10, i => i); gold = []; }
      sacks.forEach((k, i) => { const v = gold.includes(i) ? 'g' : dim.includes(i) ? 'b' : 'a'; for (const n in k.v) k.v[n].visible = n === v; const hop = between(t, T_.which, s.u[6].s) && Math.floor((t - T_.which) * 5) % 10 === i; k.g.position.y = SY(i) + (hop ? .25 : 0) + (gold.includes(i) ? .12 : 0); });
      stacks.forEach((g, i) => {
        const [n, , at] = coinsAt(t, i); g.visible = n > 0 && t >= at && q === 0; g.children.forEach((c, j) => c.visible = j < n);
        const pop = eo((t - at) / .35), home = [SX(i) + .68, SY(i), .45], pan = [(i - 4.5) * .9, 2.52, .1];
        const go = eio((t - T_.put - i * .04) / .6) * (1 - eio((t - T_.back_ - i * .03) / .5));
        g.position.set(lerp(lerp(SX(i) - .32, home[0], pop), pan[0], go), lerp(lerp(SY(i) + 1.6, home[1], pop), pan[1], go) + .7 * sin(PI * go), lerp(home[2], pan[2], go)); g.scale.setScalar(lerp(1, .9, go)); g.op = dim.includes(i) ? .25 : 1;
        if (go > .98) g.scale.y = .45;
      });
      const rd = between(t, T_.short, s.u[6].s) ? 3 : between(t, w(7, "it's"), s.u[7].s) ? 3 : between(t, T_.any, T_.ans) ? 6 : t >= T_.r13 ? 13 : 0; s.my.rd = rd;
      needle.rotation.z = -Math.min(2, rd * .15) * cl(1) + .012 * sin(t * 5); tray.position.y = 2.35 - (t >= T_.put + .5 && t < T_.back_ ? .08 : 0);
      real.visible = t >= w(2, 'real', -.2) && t < s.u[2].s; fake.visible = t >= w(2, 'fake', -.2) && t < s.u[2].s;
      needle.visible = dial.visible = q === 0; tray.visible = q === 0;
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (past('2@real') && !past(3)) { const p = P([-2.7, 2.85, 0]); k.tag('real: 10 g', p, 'w', { k: on('2@real', .3), z: 48 }); }
    if (past('2@fake') && !past(3)) { const p = P([2.7, 2.85, 0]); k.tag('fake: 9 g', p, 'g', { k: on('2@fake', .3), z: 48 }); }
    const side = (str, c, q, dy = 0) => { const p = P([2.6, 3.55, 0]); k.tag(str, [p[0], p[1] + dy], c, { k: q, z: 48 }); };
    if (past('3@once') && !past(4)) side('1 weighing', 'g', on('3@once', .3));
    if (t >= M.short && t < s.u[5].e) { side('3 g short', 'g', cl((t - M.short) / .3)); if (past('6@know')) side('3 fakes', 'w', on('6@know', .3), 82); if (t >= M.which) side('which 3?', 'w', cl((t - M.which) / .3), 164); }
    if (between(t, s.wt(7, "it's"), s.u[7].s)) { side('3 g short', 'g', 1); if (t >= M.s3) side(t >= M.s12 ? 'or 1 + 2?' : 'sack 3?', 'w', 1, 82); }
    if (t >= M.r13 && t < M.any) side('13 g short', 'g', cl((t - M.r13) / .3));
    if (between(t, M.g8, M.any)) side(t >= M.g1 ? '8 + 4 + 1' : t >= M.g4 ? '8 + 4' : '8', 'w', 1, 82);
    if (past('11@1') && t < M.any) side('sacks 1, 3, 4', 'g', on('11@1', .3), -80);
    if (between(t, M.any, M.ans)) { side('say 6 g short', 'g', 1); side('2 + 4: sacks 2, 3', 'w', 1, 82); }
    if (t >= M.ans) { side('13 g short', 'g', 1); side('sacks 1, 3, 4', 'w', 1, 82); }
    for (let i = 0; i < 10; i++) { const [n, v, at] = M.coinsAt(t, i); if (!n || t < at) continue; const p = P([SX(i) + .68, SY(i) - .28, .5]); const hot = (t >= M.g8 && i === 3) || (t >= M.g4 && i === 2) || (t >= M.g1 && i === 0); k.tag(`×${v}`, p, hot && t < M.any ? 'g' : 'w', { k: cl((t - at) / .25), z: 40 }); }
  },
});
// ------------------------------------------------------------------ 369 · three hats on the plank
const PX = [-3.1, 0, 3.1]; const HN = ['k', 'm', 'b'];
const hatOn = (c, band, rim) => G(C(.42, .42, .05, c, 0, 0, 0, 30), C(.23, .27, .36, c, 0, .04, 0, 24), C(.272, .276, .08, band, 0, .06, 0, 24), rim && T(.42, .022, rim, 0, .03, 0, 30).rx(PI / 2), rim && T(.23, .018, rim, 0, .4, 0, 24).rx(PI / 2));
const HATS = () => ({ u: hatOn('#808080', '#404040'), w: hatOn('#f7f7f7!', '#777777!'), k: hatOn('#050505!', '#3a3a3a!', '#e8e8e8!'), g: hatOn('#f7f7f7!', GO + '!', GO + '!') });
F.QQ369 = lesson({
  skin: SK.noir, n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'doc*.55', cy: [800, 880, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@white', '', '3 white'], ['2@black', '', '2 black'], ['3@front', '', 'see ahead'], ['4@middle', '', '2 silent', 'g']],
  cast: { k: ['s1 h:crop/black t:suit/grey/white/black l:char f:black nomark', -3.1, 0, 90, { nolook: true, arm: 'rest' }], m: ['s1 h:bob/brown lash t:turtle/grey l:char f:black nomark', 0, 0, 90, { nolook: true, arm: 'rest' }], b: ['s1 h:side/grey mo:grey beard:grey g:round t:vest/char/white l:char f:black nomark', 3.1, 0, 90, { nolook: true, to: 'cam', arm: 'rest' }] },
  acts: { 13: 'b:nerv+stop' },
  work: [['8@know', 'back sees 2 black: says white'], ['9@both', 'silent: {g|not both} black'], ['10@theirs', 'middle sees black: says white'], ['11@isn\'t', 'silent: front is {g|not black}']], answer: ['12@white', 'white'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // night over the water
    s.add(Q(60, 30, '#404040!', 0, 9.5, -9)); s.add(S(1.0, '#e8e8e8!', -3.8, 6.3, -8.5, 2));
    s.add(Q(60, 14, '#101010!', 0, -8.4, -4), ...N(46, i => { const r = rng('wave' + i); return B(.5 + r() * 1.2, .045, .05, '#8a8a8a!', -6.5 + r() * 13, -1.45 - r() * 2.6, -3.5 + r()); }));
    const waves = s.scene.children.slice(-46);
    s.add(R(10.6, .32, 1.6, '#9a9a9a', 0, -.32, 0, .05), ...N(9, i => B(.03, .33, .03, '#222222!', -4.4 + i * 1.1, -.33, .81)), ...[-1, 1].map(q => B(.4, 3, .4, '#2a2a2a', q * 5.1, -3.3, -.3)));
    const heads = HN.map(n => { const h = HATS(); for (const x in h) { h[x].position.set(0, .17, -.01); h[x].rotation.x = -.04; s.P[n].head.add(h[x]); } return h; });
    // the five hats to start with: three white, two black
    const five = N(5, i => { const h = hatOn(i < 3 ? '#f7f7f7!' : '#050505!', i < 3 ? '#777777!' : '#3a3a3a!', i < 3 ? null : '#e8e8e8!'); h.rotation.x = .25; s.add(h); return h; });
    const drops = N(14, i => { const d = S(.075, '#e8e8e8!', 0, 0, 0, 0); s.add(d); return d; });
    const T_ = s.my = { wh: w(2, 'white', -.2), bk: w(2, 'black', -.2), on: w(2, "Everybody's"), gone: w(2, 'gone', -.3), see: w(3, 'see'), fall: w(3, 'wrong'), q1: w(4, 'nothing'), q2: w(4, 'nothing#2'), bl: w(8, '2', -.1), mine: w(8, 'theirs'), no1: w(9, "didn't"), both: w(9, 'both'), one: w(9, 'least'), m2: w(10, 'black', -.1), mw: w(10, 'theirs'), no2: w(11, "didn't"), clr: w(11, "isn't"), white: w(12, 'white') };
    s.sfx.push({ n: 'swish', t: T_.on, g: .5 }, { n: 'splash', t: T_.fall + .35, g: .5 }, { n: 'pop', t: T_.bl, g: .5 }, { n: 'wrong', t: T_.no1 + .2, g: .3 }, { n: 'pop', t: T_.m2, g: .5 }, { n: 'wrong', t: T_.no2 + .2, g: .3 });
    const k0 = sgn(s, 'SIG', 'Three hats on the plank #369', 1.4, 100);
    const q0 = s.u[s.u.length - 2].s - .5;
    view(s, [k0, [{ t: 1.4 }, ...front(0, 2.5, 101), 1.3], ['7+-.8', ...front(0, 2.2, 98), 1.2], [{ t: q0 }, ...front(3.1, 2.65, 185), .9]], .15);
    s.labA = t => 1 - cl((t - q0) / .25); s.sfx.push({ n: 'whoosh', t: q0, g: .4 });
    const HY = 3.43;
    return t => {
      const quip = t >= q0, qk = eio((t - q0) / .7);
      // who is being talked about
      let lit = [0, 1, 2];
      if (between(t, s.u[3].s, T_.q2 - .5)) lit = [0]; if (between(t, T_.q2 - .5, s.u[4].s)) lit = [1];
      if (between(t, s.u[6].s, w(7, 'heard'))) lit = [2]; if (between(t, w(7, 'heard'), s.u[7].s)) lit = [0, 1];
      if (between(t, s.u[7].s, T_.bl)) lit = [0]; if (between(t, T_.bl, T_.both + .9)) lit = [0, 1, 2];
      if (between(t, T_.both + .9, s.u[9].s)) lit = [1, 2]; if (between(t, s.u[9].s, T_.m2)) lit = [1]; if (between(t, T_.m2, s.u[11].s)) lit = [1, 2]; if (t >= s.u[11].s) lit = [2];
      HN.forEach((n, i) => {
        const P_ = s.P[n].root; P_.position.set(PX[i], 0, 0); P_.scale.setScalar(1.9); P_.rotation.y = i === 2 ? lerp(PI / 2, 0, qk) : PI / 2; P_.rotation.z = i === 2 && quip ? .09 * sin((t - q0) * 5) : 0; P_.op = lit.includes(i) ? 1 : .32;
        // which hat this head shows: unknown, or the one being imagined
        let h = 'u';
        if (between(t, T_.bl + (i === 2 ? .25 : 0), T_.both + .9) && i > 0) h = 'k';
        if (between(t, T_.mine, T_.no1) && i === 0) h = 'w';
        if (between(t, T_.m2, T_.no2 + 1) && i === 2) h = 'k';
        if (between(t, T_.mw, T_.no2 + 1) && i === 1) h = 'w';
        if (t >= T_.white && i === 2) h = 'g';
        const on = t >= T_.on + i * .12 + .7; for (const x in heads[i]) heads[i][x].visible = on && x === h; if (lit.includes(i)) for (const x in heads[i]) heads[i][x].op = 1;
      });
      // the five hats: shown in a row, three go to heads, two are taken away
      const to = [0, 2, 3], gone = [1, 4];
      five.forEach((h, i) => { const tin = i < 3 ? T_.wh + i * .12 : T_.bk + (i - 3) * .12; const q = cl((t - tin) / .3); let x = (i - 2) * 1.35, y = 5.0, k = 0; const j = [0, 2, 3].indexOf(i); if (j >= 0) { k = eio((t - T_.on - j * .12) / .7); x = lerp(x, PX[j], k); y = lerp(y, HY, k); h.visible = q > 0 && t < T_.on + j * .12 + .7; } else { const g = ei((t - T_.gone) / .7); x += g * (i < 2 ? -8 : 8); h.visible = q > 0 && g < 1; } h.position.set(x, y, 0); h.scale.setScalar(Math.max(.01, back(q)) * 1.75); });
      // wrong answer: a splash under the plank
      const sp = t - T_.fall - .3; drops.forEach((d, i) => { d.visible = sp > 0 && sp < 1; const a = (i / 14 - .5) * 2.6; d.position.set(sin(a) * sp * 2.2, -.6 + cos(a) * sp * 3 - sp * sp * 4.2, 1); });
      waves.forEach((m, i) => m.position.x += 0);
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    const top = i => [PX[i], 3.0, 0], eye = i => [PX[i] + .45, 2.85, .3];
    const sight = (a, b, lift, c, q) => k.path(N(25, i => { const u = i / 24, p = eye(a), r = [PX[b], 4.0, .3]; return [lerp(p[0], r[0], u), lerp(p[1], r[1], u) + lift * sin(PI * u), .3]; }), c, 8, { k: q, dash: [4, 18] });
    const say = (i, str, c, q, y = 4.45) => k.tag(str, [PX[i], y, 0], c, { k: q, z: 46 });
    const tag = (str, c, q, y = 5.15, x = 0) => k.tag(str, [x, y, 0], c, { k: q, z: 48 });
    if (between(t, M.wh + .2, M.on)) tag('3 white, 2 black', 'w', cl((t - M.wh - .2) / .3), 5.7);
    if (between(t, M.gone + .2, s.u[2].s)) tag('2 hats gone', 'w', cl((t - M.gone - .2) / .3));
    if (t >= M.on + 1 && t < M.white) for (let i = 0; i < 3; i++) { const busy = (between(t, M.bl, M.both + .9)) || (i > 0 && between(t, M.m2, M.no2 + 1)); if (!busy && !(past(3) && !past(5))) k.tag('?', [PX[i] - 1.0, 3.5, 0], 'w', { k: cl((t - M.on - 1) / .3), z: 50 }); }
    if (past('3@see') && !past(4)) { sight(0, 1, .55, 'w', on('3@see', .4)); sight(0, 2, 1.35, 'w', on('3@hats', .4)); sight(1, 2, .5, 'g', on('3@front', .4)); if (past('3@wrong')) tag('wrong: you fall in', 'g', on('3@wrong', .3)); else if (past('3@say')) tag('know yours? say it', 'w', on('3@know', .3)); }
    if (past('4@nothing') && !past(5)) say(0, '…', 'w', on('4@nothing', .3));
    if (past('4@nothing#2') && !past(5)) say(1, '…', 'w', on('4@nothing#2', .3));
    if (past('5') && !past(7)) k.tag('front: ?', [PX[2], 4.5, 0], 'g', { k: on(5, .3), z: 52 });
    if (past('7@see') && !past('7@heard')) { say(2, 'sees nothing', 'w', on('7@see', .3)); }
    if (past('7@heard') && !past(8)) { say(0, '…', 'g', on('7@heard', .3)); say(1, '…', 'g', on('7@2', .3)); tag('that\'s enough', 'g', past('7@enough') ? on('7@enough', .3) : 0); }
    // the back one's reasoning
    if (between(t, M.bl, M.no1)) { sight(0, 1, .55, 'g', cl((t - M.bl) / .3)); sight(0, 2, 1.35, 'g', cl((t - M.bl - .25) / .3)); tag('if I saw 2 black…', 'w', 1, 5.15, -1.5); if (t >= M.mine) say(0, '…mine is white', 'g', cl((t - M.mine) / .3)); if (t >= s.wt(8, 'only')) tag('only 2 black hats', 'g', cl((t - s.wt(8, 'only')) / .3), 4.5, 1.8); }
    if (between(t, M.no1, M.one)) { say(0, 'says nothing', 'w', cl((t - M.no1) / .3)); if (t >= M.no1 + .3) { const a = P([1.55, 4.5, 0]); k.cross(a[0], a[1], 60, 'w', cl((t - M.no1 - .3) / .3), 18); tag('not both black', 'g', cl((t - s.wt(9, 'both')) / .3), 5.15, 1.55); } }
    if (between(t, M.one, s.u[9].s)) { const a = P([-.6, 4.4, 0]), b = P([3.7, 4.4, 0]); k.pts([[a[0], a[1] + 30], [a[0], a[1]], [b[0], b[1]], [b[0], b[1] + 30]], 'g', 10); tag('at least 1 white', 'g', cl((t - M.one) / .3), 5.0, 1.55); }
    // the middle one's reasoning
    if (between(t, s.u[9].s, M.no2)) { tag('at least 1 of us is white', 'w', t < M.m2 ? cl((t - s.u[9].s) / .3) : 0); if (t >= M.m2) { sight(1, 2, .5, 'g', cl((t - M.m2) / .3)); tag('if I saw black…', 'w', 1, 5.15, .6); } if (t >= M.mw) say(1, '…mine is white', 'g', cl((t - M.mw) / .3)); }
    if (between(t, M.no2, s.u[11].s)) { say(1, 'says nothing', 'w', cl((t - M.no2) / .3)); const a = P([3.1, 4.75, 0]); if (t < M.no2 + 1) k.cross(a[0], a[1] - 30, 45, 'w', cl((t - M.no2 - .2) / .3), 16); if (t >= M.clr) say(2, 'not black', 'g', cl((t - M.clr) / .3), 5.1); }
    if (t >= M.white) say(2, 'white', 'g', cl((t - M.white) / .3), 4.6);
  },
});
export default F;
