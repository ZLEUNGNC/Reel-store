// Greek vase, fifth batch (filter: vase). Works from brightness: near white = cream, mid grey = clay, near black = black. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.45, .9, .8], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', GR = '#8d857b', LT = '#a39a8f', CR = '#f8e8c6', RED = '#9c1c08';
const sign_ = (s, firm, title, y, z, fz = .12) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, y, z);
const word = (g, str, p, z, c, a = 1) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, p[0], p[1] + z * .04); g.restore(); };
const ring = (k, x, y, rx, ry, q = 1, lw = 10, c = 'r') => { if (q <= 0) return; k.pts(N(37, i => { const a = -PI / 2 + TAU * cl(q) * i / 36; return [x + rx * cos(a), y + ry * sin(a)]; }), c, lw, { casing: null }); };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? .001 : back(q); };
// ------------------------------------------------------------------ 60 · a feast. The outer rim (seat numbers) stays, the top (name cards) turns. The ten dials in the middle are the ten ways to turn it
const AT60 = [4, 9, 8, 3, 7, 10, 2, 6, 5, 1], SPIN = N(10, c => ((c - AT60.indexOf(c + 1)) % 10 + 10) % 10);   // card c+1 comes right after SPIN[c] notches
const ang = i => i * TAU / 10, rp = (i, r, y = 0) => [r * sin(ang(i)), y, -r * cos(ang(i))];
F.QQ60 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'folk*.5', cy: [800, 930, 612], y0: 990, rowH: 62,
  facts: [['2@10', 'people', '10', 'r'], ['2@wrong', 'name cards', 'all wrong', 'r'], ['3@spins', '', 'the top spins', 's']],
  work: [['6@exactly', 'each card: exactly {r|1} good spin'], ['7@matches', '{r|10} cards, so {r|10} matches'], ['8@nobody\'s', 'as it is now: {r|0} matches'], ['9@9', '10 matches into {r|9} spins']], answer: ['11@yes', 'yes, one spin gets 2'],
  cast: { g: ['s2 h:bun/black t:robe/white l:white f:brown lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 12: 'g:smile+hold', 13: 'g:smug+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -.9, 0));
    s.add(C(2.3, 2.3, .14, LT, 0, -.16, 0, 90), C(.8, 1.1, .7, BK, 0, -.86, 0, 30), T(2.3, .04, BK, 0, -.02, 0, 100).rx(PI / 2));
    const top = G(C(1.83, 1.83, .06, '#c4bbae', 0, -.02, 0, 80), T(1.83, .025, BK, 0, .045, 0, 90).rx(PI / 2), T(1.24, .016, BK, 0, .045, 0, 80).rx(PI / 2)); s.add(top);
    const cards = N(10, j => { const c = R(.5, .05, .44, CM, 0, .05, 0, .02); top.add(c); return c; });
    const seats = N(10, i => { const p = rp(i, 2.07); s.add(C(.2, .2, .04, BK, p[0], -.02, p[2], 28)); const d = rp(i, 2.48), m = G(C(.12, .24, .42, BK, 0, 0, 0, 18), T(.15, .022, CM, 0, .3, 0, 20).rx(PI / 2), S(.15, CM, 0, .56, 0, 2), S(.155, BK, d[0] * .02, .62, d[2] * .02, 2)).at(d[0], -.02, d[2]); s.add(m); return m; });
    const dial = N(10, k => { const p = rp(k, .9); const d = C(.245, .245, .05, BK, p[0], .05, p[2], 28); s.add(d); return d; });
    // ---- when things happen. turn = how many notches the top has gone round
    const K = [[0, 0]], go = (t, v, d = .5) => K.push([t, v, d]); go(w(3, 'spins'), 10, 1.5); go(w(4) + .2, 12, .6); go(w(4, 'spin') + .6, 10, .6);
    go(w(6, 'exactly'), 13, .9); go(w(7) - .1, 10, .6); go(w(10, '2') - .5, 15, 1.1);
    const turn = s.turn = t => { let v = 0; for (const [a, b, d] of K.slice(1)) { if (t < a) break; v = lerp(v, b, eio((t - a) / d)); } return v; };
    const J = s.J = { sit: w(2, '10'), card: w(2, 'name'), wrong: w(2, 'wrong'), one: w(6, 'card'), pile: w(7, 'matches', -.1), dial: w(7, 'different', -.15), ways: w(8, 'ways'), zero: w(8, 'nobody\'s'), fly: w(9, '10'), last: w(10, '2') - .25 };
    s.sfx.push(...N(10, i => ({ n: 'pop', t: J.sit + i * .05, g: .18 })), ...N(9, i => ({ n: 'coin', t: J.fly + i * .14 + .45, g: .25 })), { n: 'coin', t: J.last + .45, g: .5 }, { n: 'whoosh', t: w(3, 'spins'), g: .35 });
    const hold = G(R(.34, .27, .02, BK, 0, -.012, -.012, .01), texq(.31, .24, (g, W, H) => { g.fillStyle = CM; g.fillRect(0, 0, W, H); g.fillStyle = BK; g.font = `${H * .72}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('4', W / 2, H * .54); }, 0, .123, .002, 0, { res: 700 })).at(0, .78, .46); s.P.g.root.add(hold); const her = guest(s, 'g', { x: 540, y: 570, h: 225 });
    const k0 = sign_(s, 'STANDARD CHARTERED', 'Wrong name cards #60', 3.4, 2.4, .09), cam = (el, h, y = 0) => ({ at: [0, y, 0], el, h });
    orbit(s, [[{ t: 0 }, { at: [0, 3.4, 2.4], h: 6.04 }, 0], [{ t: .95 }, cam(50, 10.6), 1.8], [4, cam(52, 11), 1], ['6+-.8', cam(63, 10.9), 1.1]], .12);
    return t => { her(t); const v = turn(t); top.rotation.y = -v * TAU / 10; cards.forEach((c, j) => { const p = rp(j, 1.53, .05); c.position.set(...p); c.rotation.y = -ang(j); c.scale.setScalar(pop(t, J.card + j * .05)); }); seats.forEach((m, i) => { m.scale.setScalar(pop(t, J.sit + i * .05)); m.position.y = -.02 + (i % 2 ? 0 : .02) * sin(t * 2 + i); }); dial.forEach((d, i) => d.scale.setScalar(pop(t, J.dial + i * .06))); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, v = s.turn(t), whole = abs(v - Math.round(v)) < .06, n = ((Math.round(v) % 10) + 10) % 10;
    for (let i = 0; i < 10; i++) { const q = P(rp(i, 2.07, .03)); word(g, String(i + 1), q, q[3] * .25, CR, cl((t - J.sit - i * .05) / .2)); }
    for (let j = 0; j < 10; j++) { const c = AT60[j], seat = j + v, q = P(rp(seat, 1.53, .11)), a = cl((t - J.card - j * .05) / .2); word(g, String(c), q, q[3] * .34, BK, a);
      const right = whole && (j + n) % 10 === c - 1 && n !== 0; if (right && t > J.one) { ring(k, q[0], q[1], q[3] * .33, q[3] * .28, 1, 11); const z = P(rp(seat, 2.07, .03)); ring(k, z[0], z[1], z[3] * .24, z[3] * .2, 1, 9); }
      // every one of them is wrong
      if (t > J.wrong + j * .07 && t < s.wt(3, 'spins')) k.cross(q[0] + q[3] * .2, q[1] + q[3] * .14, q[3] * .1, '#9c1c08', cl((t - J.wrong - j * .07) / .2), 9); }
    // one card and the one seat it wants
    if (t > J.one && t < s.wt(7) - .2) { const j = AT60.indexOf(4), a = P(rp(j + v, 1.53, .11)), z = P(rp(3, 2.07, .03)); ring(k, z[0], z[1], z[3] * .27, z[3] * .23, on('6@card', .3), 9); if (v < 12.7) { ring(k, a[0], a[1], a[3] * .34, a[3] * .29, on('6@card', .3), 9); k.arrow(a[0], a[1], lerp(a[0], z[0], .72), lerp(a[1], z[1], .72), 'r', 8, { k: on('6@somewhere', .4) }); } }
    // the ten ways to turn it
    for (let i = 0; i < 10; i++) { const q = P(rp(i, .9, .11)), a = cl((t - J.dial - i * .06) / .2); word(g, String(i), q, q[3] * .26, CR, a); if (t > J.ways && t < J.zero - .1) { const lit = cl((t - J.ways - i * .09) / .1) * (1 - cl((t - J.ways - i * .09 - .25) / .15)); if (lit > 0) ring(k, q[0], q[1], q[3] * .3, q[3] * .26, 1, 9 * lit); } }
    { const q = P(rp(0, .9, .11)); if (past('8@nobody\'s')) k.cross(q[0], q[1], q[3] * .2, '#9c1c08', on('8@nobody\'s', .35), 12); }
    if (t > J.dial + .4 && t < J.pile && !past(9)) k.tag('10 ways to turn', P([0, .1, 0]), 'w', { k: cl((t - J.dial - .4) / .3), z: 40 });
    // the ten matches: one to a card, each flies to the turn that makes it right
    if (t > J.pile) { const seen = {}; const order = [0, 1, 2, 3, 4, 5, 6, 8, 9, 7]; order.forEach((c, m) => { const d = SPIN[c], nth = (seen[d] = (seen[d] || 0) + 1) - 1, t0 = m < 9 ? J.fly + m * .14 : J.last, e = eio((t - t0) / .5);
      const home = P([((m % 4) - 1.5) * .34 + (m > 7 ? .34 : 0), .15, (Math.floor(m / 4) - 1) * .34]), to = P(rp(d, nth ? 1.2 : .88, .12)), r = home[3] * .155, hop = -70 * sin(PI * e); const x = lerp(home[0], to[0], e), y = lerp(home[1], to[1] - (nth ? 0 : to[3] * .2), e) + hop;
      k.disc(String(c + 1), x, y, r, t > t0 + .5 && m === 9 ? 'r' : CR, { k: cl((t - J.pile - m * .05) / .25), tc: m === 9 && t > t0 + .5 ? CR : BK }); });
      if (past('10@2')) { const q = P(rp(5, .9, .11)); ring(k, q[0], q[1], q[3] * .34, q[3] * .3, on('10@2', .35), 13); }
      if (!past(8)) k.tag('10 matches', P([0, .15, .66]), 'w', { k: cl((t - J.pile - .3) / .3), z: 42 }); if (past('10@2')) k.tag(past('11@yes') ? '2 right!' : 'turn 5', P([0, .1, 0]), 'r', { k: on('10@2', .35), z: 48 }); }
  },
});
// ------------------------------------------------------------------ 62 · sixteen wrestlers. They stand in a block, then one goes to the middle and the circle turns. The red holds stay where they are
const RW = 2.15, slot = j => [RW * sin(j * TAU / 15), 0, -RW * cos(j * TAU / 15)], block4 = i => [((i % 4) - 1.5) * 1.12, 0, (Math.floor(i / 4) - 1.5) * 1.05];
const fighter = () => G(C(.25, .25, .04, GR, 0, 0, 0, 24), C(.19, .14, .34, BK, 0, .04, 0, 18), T(.165, .032, CM, 0, .13, 0, 22).rx(PI / 2), ...[-1, 1].map(q => S(.085, BK, q * .2, .31, .02, 1)), S(.135, BK, 0, .52, 0, 2), S(.06, BK, 0, .66, -.02, 1));
const PAIRS = [[15, 0], ...N(7, j => [j + 1, 14 - j])];   // by place: 15 = middle
F.QQ62 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Sequences'], mood: 'day', look: LOOK, post: vase(clay), music: 'march*.45', cy: [800, 930, 602], y0: 990, rowH: 62,
  facts: [['2@16', 'wrestlers', '16', 'r'], ['2@else', '', 'everyone fights everyone', 's'], ['3@once', 'fights a day', '1 each']],
  work: [['6@15', '15 to fight: at least {r|15} days'], ['7@middle', '1 in the middle, 15 round him'], ['9@turn', 'turn 1 place: all new pairs'], ['10@15', '15 days, no fight twice']], answer: ['11@15', '15 days'],
  cast: { w: ['s2 h:buzz/black t:tee/white l:black f:brown beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] }, acts: { 12: 'w:tired+droop', 13: 'w:sad+droop' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -.45, 0), C(2.75, 2.75, .2, '#c4bbae', 0, -.2, 0, 90), T(2.75, .05, BK, 0, 0, 0, 110).rx(PI / 2), T(2.55, .016, BK, 0, .004, 0, 100).rx(PI / 2));
    const men = N(16, () => { const m = fighter(); s.add(m); return m; });
    const J = s.J = { in: w(2, '16'), all: w(2, 'else', -.2), same: w(3, 'same'), once: w(3, 'once'), fan: w(6, '15'), mid: w(7, 'middle', -.3), circ: w(7, 'circle', -.4), top: w(8, 'top'), acr: w(8, 'across', -.3), t1: w(9, 'turn'), run: w(10) + .1, end: w(10, 'way') + .6 };
    // the day (0 = the first), sliding while the circle turns
    s.day = t => { if (t < J.run) return eio((t - J.t1) / .8); const u = cl((t - J.run) / (J.end - J.run)) * 13, i = Math.floor(u); return Math.min(14, 1 + i + eio((u - i) / .65)); };
    s.where = (i, t) => { const a = block4(i), m = i === 15 ? eio((t - J.mid) / .8) : eio((t - J.circ - i * .03) / .8); const d = s.day(t), j = i + d; const b = i === 15 ? [0, 0, 0] : slot(j); return [lerp(a[0], b[0], m), 0, lerp(a[2], b[2], m)]; };
    s.sfx.push(...N(16, i => ({ n: 'pop', t: J.in + i * .04, g: .15 })), { n: 'thud', t: J.same, g: .5 }, { n: 'swoop', t: J.mid, g: .4 }, { n: 'swish', t: J.t1, g: .5 }, ...N(13, i => ({ n: 'tick', t: J.run + (J.end - J.run) * i / 13, g: .4 })));
    const towel = G(...[-1, 1].map(q => R(.11, .36, .05, BK, q * .17, .72, .2, .02)), T(.17, .045, BK, 0, 1.1, .03, 20).rx(PI / 2)); s.P.w.root.add(towel, S(.3, BK, 0, .66, .07, 2).sc(1, .9, .75), T(.27, .045, CM, 0, .56, .07, 26).rx(PI / 2)); const him = guest(s, 'w', { x: 540, y: 565, h: 220 });
    const k0 = sign_(s, 'FLOW TRADERS', 'Everybody fights everybody #62', 3.6, 2.6, .1), cam = (el, h) => ({ at: [0, .25, 0], el, h });
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 6.04 }, 0], [{ t: .95 }, cam(46, 10.6), 1.8], [4, cam(48, 10.8), 1], ['6+-.8', cam(52, 12.2), 1.1]], .12);
    return t => { him(t); const fight = Math.max(cl((t - J.same) / .2) * (1 - cl((t - w(4) + .2) / .3)), 0); men.forEach((m, i) => { const p = s.where(i, t); const b = fight * .06 * abs(sin(t * 9 + (i % 2) * 1.5)); m.position.set(p[0], b, p[2]); m.scale.setScalar(1.28 * pop(t, J.in + i * .04)); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const mid = i => { const p = s.where(i, t); return P([p[0], .26, p[2]]); }, Q_ = N(16, mid);
    const hold = (a, b, q, lw = 11, c = 'r', al = 1) => { if (q <= 0 || al <= 0) return; k.seg(a[0], a[1], lerp(a[0], b[0], cl(q)), lerp(a[1], b[1], cl(q)), c, lw, { a: al, casing: CR }); };
    // everybody against everybody
    if (t > J.all && t < J.same) { const al = 1 - cl((t - J.same + .3) / .3); let n = 0; for (let i = 0; i < 16; i++) for (let j = i + 1; j < 16; j++, n++) { const q = cl((t - J.all - n * .008) / .25); if (q > 0) k.seg(Q_[i][0], Q_[i][1], lerp(Q_[i][0], Q_[j][0], q), lerp(Q_[i][1], Q_[j][1], q), BK, 2.5, { a: al * .75, casing: null }); } }
    if (t > J.same && !past(4)) for (let i = 0; i < 8; i++) hold(Q_[2 * i], Q_[2 * i + 1], cl((t - J.same - i * .05) / .25), 14, 'r', 1 - cl((t - s.wt(4) + .25) / .25));
    // one man's list
    if (t > J.fan && t < J.mid) { for (let j = 0; j < 15; j++) hold(Q_[15], Q_[j], cl((t - J.fan - j * .07) / .2), 7, 'r', 1 - cl((t - J.mid + .25) / .25)); }
    // the holds in the circle: the same places every day
    const d = s.day(t), still = abs(d - Math.round(d)) < .12; if (t > J.top) { const who = p => p === 15 ? 15 : ((p - Math.round(d)) % 15 + 15) % 15, Z = p => p === 15 ? P([0, .26, 0]) : (q => P([q[0], .26, q[2]]))(slot(p)); PAIRS.forEach(([a, b], n) => hold(Z(a), Z(b), n ? cl((t - J.acr - n * .05) / .3) : cl((t - J.top) / .3), n ? 12 : 16, 'r', still ? 1 : .25)); }
    // names, and a mark on everyone the middle one has fought
    for (let i = 0; i < 16; i++) { const q = Q_[i], p = s.where(i, t), a = cl((t - J.in - i * .04) / .2), hi = i === 15 && t > J.fan - .3; k.disc(String(i + 1), q[0], q[1] + q[3] * .02, q[3] * .2, hi ? 'r' : CR, { k: a, tc: hi ? CR : BK });
      if (i < 15 && t > J.top + .3) { const first = ((-i) % 15 + 15) % 15, got = d >= first - .05 && (first > 0 || t > J.top + .3); if (got && past(9)) k.tick(q[0] + q[3] * .2, q[1] - q[3] * .34, q[3] * .11, '#fff8e8', 1, 8); } }
    if (t > J.fan && t < J.mid) { const n = Math.min(15, Math.floor((t - J.fan) / .07) + 1); k.tag(`${n} to fight`, P([0, .5, 0]), 'r', { k: on('6@15', .3), z: 62 }); }
    // the calendar
    if (t > J.fan + .4) { const y = 946, done = t < J.top ? 0 : Math.floor(d + .12) + 1; for (let n = 0; n < 15; n++) { const x = 540 + (n - 7) * 64, q = cl((t - J.fan - .4 - n * .03) / .2); if (q <= 0) continue; const fill = n < done; k.pts([[x - 28, y - 30], [x + 28, y - 30], [x + 28, y + 30], [x - 28, y + 30]], BK, 4, { close: 1, fill: fill ? RED : CR, casing: null, a: q }); word(g, String(n + 1), [x, y], 34, fill ? CR : BK, q); } }
  },
});
// ------------------------------------------------------------------ 113 · giant scales. Heavier = wider, and his side goes down
const WT = [4, 9, 2, 7, 10, 1, 6, 3, 8, 5], PX = [-1.7, 0, 1.7, -.9, .9], PY = [2.05, 2.05, 2.05, .55, .55];
const sumo = v => { const r = .19 + v * .012; return G(...[-1, 1].map(q => C(.06, .075, .2, BK, q * r * .55, 0, 0, 12)), S(r, BK, 0, .17 + r * .9, 0, 2).sc(1, .92, .8), T(r * .9, .03, CM, 0, .15 + r * .5, 0, 26).rx(PI / 2), ...[-1, 1].map(q => S(.07, BK, q * (r + .02), .24 + r * 1.2, .03, 1)), S(.13, CM, 0, .22 + r * 1.9, 0, 2), S(.135, BK, 0, .27 + r * 1.9, -.035, 2), ...[-1, 1].map(q => S(.022, BK, q * .045, .23 + r * 1.9, .127, 1)), S(.055, BK, 0, .37 + r * 1.9, -.02, 1)); };
const balance = (hw, ph, pw, hang) => { const o = G(), post = C(.04, .07, ph, BK, 0, 0, -.22, 12), base = R(.5, .09, .3, BK, 0, 0, -.22, .03), beam = G(B(hw * 2, .075, .08, BK, 0, -.037, 0), ...[-1, 1].map(q => S(.065, CM, q * hw, 0, .02, 1)), S(.09, CM, 0, 0, .04, 1)); beam.position.set(0, ph, -.22); const pans = [-1, 1].map(q => { const p = G(R(pw, .07, .5, CM, 0, -.07, 0, .02), B(pw, .02, .52, BK, 0, -.075, 0), ...[-1, 1].map(e => C(.012, .012, 1, BK, e * (pw / 2 - .03), 0, -.23, 6))); o.add(p); return p; }); o.add(post, base, beam); o.tilt = (v, drop) => { beam.rotation.z = -v * Math.atan(drop / hw); pans.forEach((p, i) => { const q = i ? 1 : -1; p.position.set(q * hw, ph - hang - q * v * drop, 0); p.children.slice(2).forEach(c => { c.scale.y = Math.max(.01, hang + q * v * drop); }); }); }; o.pans = pans; return o; };
F.QQ113 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Mental maths'], mood: 'day', look: LOOK, post: vase(clay), music: 'epic*.45', cy: [800, 925, 585], y0: 946, rowH: 62,
  facts: [['2@10', 'wrestlers', '10', 'r'], ['2@heaviest', 'find', 'heaviest + lightest'], ['3@tell', '1 go', 'which of 2 is heavier', 's']],
  work: [['6@18', 'one at a time: 9 + 9 = {r|18}'], ['7@5', 'pairs first: {r|5} goes'], ['9@4', 'heaviest of the 5 down: {r|4}'], ['9@4#2', 'lightest of the 5 up: {r|4}']], answer: ['11@13', '13 goes'],
  cast: { w: ['s2 h:slick/black t:vest/white l:black f:brown beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] }, acts: { 12: 'w:happy+hips', 13: 'w:proud+hips' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -.3, 0), B(6, .1, 2.2, '#c4bbae', 0, -.1, 0), B(6, .03, 2.22, BK, 0, -.13, 0));
    for (const x of [-3.05, 3.05]) s.add(C(.17, .2, 4.2, LT, x, 0, -1.3, 20), B(.55, .14, .55, BK, x, 4.2, -1.3), B(.55, .14, .55, BK, x, 0, -1.3));
    const men = WT.map(v => { const m = sumo(v); s.add(m); return m; });
    const big = balance(1.35, 3.55, 1.15, 1.25); s.add(big); const minis = N(5, i => { const m = G(R(1.55, .1, .6, CM, 0, -.1, 0, .03), B(1.57, .035, .62, BK, 0, -.11, 0), ...[-1, 1].map(q => S(.06, BK, q * .76, -.05, .31, 1))), foot = poly([[-.3, -.45], [.3, -.45], [0, -.08]], .4, BK, 0, 0, 0), o = G(m, foot); o.position.set(PX[i], PY[i], 0); o.plank = m; s.add(o); return o; });
    const J = s.J = { in: w(2, '10'), heavy: w(2, 'heaviest'), light: w(2, 'lightest'), up: w(3, 'scales', -.3), tip: w(3, 'tell'), down: w(4) - .1, h1: w(6, '9', -.2), h2: w(6, 'again'), pairs: w(7, 'pairs', -.35), go5: w(7, '5'), sort: w(8, 'heaviest', -.2), sortU: w(8, 'lightest', -.2), a4: w(9, 'heaviest'), b4: w(9, 'lightest') };
    const line = i => [((i % 5) - 2) * 1.02, i < 5 ? 1.15 : 0, i < 5 ? -.35 : .35]; 
    const shelf = B(5.3, .09, .5, BK, 0, 1.06, -.45); s.add(shelf); const step = G(B(5.3, .09, .6, BK, 0, 1.56, 0)); s.add(step);
    const H = N(5, p => WT[2 * p] > WT[2 * p + 1] ? 2 * p : 2 * p + 1), L = N(5, p => H[p] === 2 * p ? 2 * p + 1 : 2 * p);
    s.H = H; s.L = L; 
    s.where = (i, t) => { let [x, y, z] = line(i); const mv = (to, a, d = .7, hop = .25) => { const m = eio((t - a) / d); if (m <= 0) return; x = lerp(x, to[0], m); y = lerp(y, to[1], m) + hop * sin(PI * m); z = lerp(z, to[2], m); };
      // two of them try the big scale
      if (i === 6 || i === 8) { const side = i === 8 ? -1 : 1, tip = eio((t - J.tip) / .5); mv([side * 1.35, 2.3 - (-side) * 0, -.22], J.up, .6); const m = eio((t - J.up) / .6) * (1 - eio((t - J.down) / .5)); if (m >= 1) y = 2.3 + (i === 8 ? -.22 : .22) * tip; if (t > J.down) { const [x0, y0, z0] = line(i), e = eio((t - J.down) / .5); x = lerp(side * 1.35, x0, e); y = lerp(2.3 + (i === 8 ? -.22 : .22), y0, e); z = lerp(-.22, z0, e); } }
      const p = i >> 1, side = i % 2 ? 1 : -1; mv([PX[p] + side * .41, PY[p], 0], J.pairs + p * .04);
      if (t > J.go5) { y += (H.includes(i) ? -.2 : .2) * eio((t - J.go5 - p * .12) / .35) * (1 - eio((t - J.sort) / .3)); }
      const heavy = H.includes(i); mv([(p - 2) * 1.05, heavy ? 0 : 1.65, .15], (heavy ? J.sort : J.sortU) + p * .05); return [x, y, z]; };
    s.sfx.push(...N(10, i => ({ n: 'pop', t: J.in + i * .05, g: .18 })), { n: 'thud', t: J.tip + .3, g: .6 }, ...N(5, p => ({ n: 'thud', t: J.go5 + p * .12 + .2, g: .3 })), ...N(4, i => ({ n: 'tick', t: J.a4 + .3 + i * .35, g: .45 })), ...N(4, i => ({ n: 'tick', t: J.b4 + .3 + i * .35, g: .45 })));
    // his own pan of the big scale comes down with him
    const pan = G(R(1.25, .1, .7, CM, 0, -.1, 0, .03), B(1.27, .03, .72, BK, 0, -.11, 0), ...[-1, 1].map(q => rod([q * .58, 0, -.1], [0, 2.5, -.3], .018, BK)), S(.34, BK, 0, .66, .06, 2).sc(1, .9, .75), T(.3, .035, CM, 0, .52, .06, 26).rx(PI / 2)); s.P.w.root.add(pan); const him = guest(s, 'w', { x: 540, y: 560, h: 200, from: 'above', sfx: 'thud' });
    const k0 = sign_(s, 'DRW', 'Heaviest and lightest #113', 5.6, 1.6, .12), cam = (y, h) => ({ at: [0, y, 0], el: 6, h });
    orbit(s, [[{ t: 0 }, { at: [0, 5.6, 1.6], h: 6.04 }, 0], [{ t: .95 }, cam(1.85, 10.2), 1.8], ['6+-.8', cam(1.75, 10), 1.1]], .12);
    return t => { him(t); const gone = eio((t - J.pairs + .3) / .5); big.position.y = 5 * gone; big.visible = gone < 1 && t > .9; big.tilt(-(eio((t - J.tip) / .5) * (1 - eio((t - J.down) / .4))), .22); step.visible = t > J.sortU - .1; step.scale.x = Math.max(.01, eio((t - J.sortU) / .4));
      shelf.visible = t < J.pairs; const gm = cl((t - J.pairs - .1) / .4) * (1 - cl((t - J.sort) / .3)); minis.forEach((m, p) => { m.visible = gm > 0; m.scale.setScalar(Math.max(.01, back(gm))); m.plank.rotation.z = -(H[p] % 2 ? 1 : -1) * Math.atan(.2 / .41) * eio((t - J.go5 - p * .12) / .35); });
      men.forEach((m, i) => { const [x, y, z] = s.where(i, t); m.position.set(x, y, z); const champ = (i === H.reduce((a, b) => WT[a] > WT[b] ? a : b) ? J.a4 + 1.7 : i === L.reduce((a, b) => WT[a] < WT[b] ? a : b) ? J.b4 + 1.7 : 1e9); m.scale.setScalar(1.18 * pop(t, J.in + i * .05) * (1 + .15 * eio((t - champ) / .3))); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, H = s.H, L = s.L; const body = i => { const [x, y, z] = s.where(i, t); return P([x, y + .42, z]); }; const mark = (i, c = 'r', q = 1, lw = 9) => { const p = body(i); ring(k, p[0], p[1], p[3] * .46, p[3] * .55, q, lw, c); };
    if (past('2@heaviest') && !past(3)) { mark(4, 'r', on('2@heaviest', .3)); const a = body(4); k.tag('heaviest?', a, 'r', { dy: -a[3] * .72, k: on('2@heaviest', .3), z: 44 }); if (past('2@lightest')) { mark(5, 'r', on('2@lightest', .3)); const b = body(5); k.tag('lightest?', b, 'r', { dy: b[3] * .66, k: on('2@lightest', .3), z: 44 }); } }
    if (t > J.tip + .3 && t < J.down) { const a = body(8); k.tag('heavier', a, 'r', { dy: a[3] * .72, k: cl((t - J.tip - .3) / .3), z: 48 }); }
    // the slow way: the ring goes along the line, then does it again
    if (t > J.h1 && t < J.pairs - .1) { for (const [t0, t1, lab_, off, best] of [[J.h1, J.h2 - .2, 'heaviest', 0, (a, b) => WT[a] > WT[b] ? a : b], [J.h2, J.h2 + 1.6, 'lightest', 9, (a, b) => WT[a] < WT[b] ? a : b]]) { if (t < t0 || t > (off ? J.pairs : J.h2)) continue; const n = Math.min(9, 1 + Math.floor(9 * cl((t - t0) / (t1 - t0)) * .999)); let c = 0; for (let j = 1; j < n; j++) c = best(c, j); mark(c, 'r', 1, 11); mark(n, BK, 1, 9); k.tag(`goes: ${off + n}`, P([0, 2.75, 0]), 'r', { z: 76 }); k.tag(`find the ${lab_}`, P([0, 2.33, 0]), 'w', { z: 48 }); } }
    if (t > J.go5 && t < J.sort) { for (let p = 0; p < 5; p++) { const q = P([PX[p], PY[p] - .33, .45]); k.disc(String(p + 1), q[0], q[1], 40, CR, { k: cl((t - J.go5 - p * .12) / .25), tc: BK }); } k.tag('5 goes', P([0, 3.05, 0]), 'r', { k: on('7@5', .3), z: 72 }); }
    // two groups
    const sum = past('10@5'); if (t > J.sort + .4) { k.tag('went down', P([-1.55, 1.3, 0]), 'w', { k: cl((t - J.sort - .4) / .3), z: 44 }); if (t > J.sortU + .4 && !sum) k.tag('went up', P([-1.65, 2.95, 0]), 'w', { k: cl((t - J.sortU - .4) / .3), z: 44 }); }
    for (const [t0, list, best, y, word_] of [[J.a4, H, (a, b) => WT[a] > WT[b] ? a : b, 1.3, 'heaviest'], [J.b4, L, (a, b) => WT[a] < WT[b] ? a : b, 2.95, 'lightest']]) { if (t < t0 + .2) continue; const u = (t - t0 - .3) / .35, n = Math.max(1, Math.min(4, 1 + Math.floor(u))); let c = list[0]; for (let j = 1; j < n; j++) c = best(c, list[j]); if (u < 4) { mark(c, 'r', 1, 10); mark(list[n], BK, 1, 8); } else { c = best(c, list[4]); mark(c, 'r', 1, 13); const p = body(c); if (!(sum && word_ === 'lightest')) k.tag(word_, p, 'r', { dy: -p[3] * .78, k: cl((u - 4) / .8), z: 46 }); } if (!(sum && word_ === 'lightest')) k.tag(`${Math.max(0, Math.min(4, Math.floor(u) + 1))} goes`, P([1.55, y, 0]), 'r', { k: cl((t - t0 - .2) / .3), z: 52 }); }
    if (past('10@5')) { const a = [['10@5', '5', 0], ['10@4', '+ 4', 1], ['10@4#2', '+ 4', 2]]; for (const [w_, str, i] of a) if (past(w_) && !past('11@13')) k.tag(str, P([(i - 1) * 1.05, 3.14, 0]), 'r', { k: on(w_, .3), z: 64 }); if (past('11@13')) k.tag('13 goes', P([0, 3.14, 0]), 'r', { k: on('11@13', .3), z: 68 }); }
  },
});
// ------------------------------------------------------------------ 114 · a knockout painted on a giant vase. Seat 0 wins; the four he raced are seats 1, 2, 5 and 11
const seat = i => [i < 8 ? -2.3 : 2.3, 3.62 - (i % 8) * .47]; const WIN = [[0, 2, 5, 6, 8, 11, 13, 14], [0, 5, 11, 14], [0, 11], [0]];
const NODE = [N(16, seat)]; for (let r = 0; r < 3; r++) NODE.push(N(8 >> r, i => { const a = NODE[r][2 * i], b = NODE[r][2 * i + 1]; return [a[0] < 0 ? -2.3 + .56 * (r + 1) : 2.3 - .56 * (r + 1), (a[1] + b[1]) / 2]; })); NODE.push([[0, NODE[3][0][1]]]);
const FOUR = [1, 2, 5, 11], MINI = { 0: [[-1.65, .55], [-.55, .55], [.55, .55], [1.65, .55]], 1: [[-1.1, 1.75], [1.1, 1.75]], 2: [[0, 2.85]] };
const LIMBS = [[.015, .06, -.02, -.025], [-.02, -.025, .065, -.045], [.065, -.045, .065, -.14], [-.02, -.025, -.065, -.09], [-.065, -.09, -.145, -.085], [.012, .045, .07, .005], [.07, .005, .115, .06], [.012, .045, -.065, .05], [-.065, .05, -.095, -.005]];
const medal = (bg, fg) => G(C(.22, .22, .07, BK, 0, 0, 0, 30).rx(PI / 2).at(0, 0, -.035), D(.195, bg, 0, 0, .041, 30), S(.042, fg, .045, .122, .05, 1), ...LIMBS.map(([a, b, c, d], i) => rod([a, b, .055], [c, d, .055], i ? .019 : .034, fg)));
F.QQ114 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Mental maths'], mood: 'day', look: LOOK, post: vase(clay), music: 'heist*.45', cy: [800, 925, 610], y0: 990, rowH: 62,
  facts: [['2@16', 'runners', '16', 'r'], ['2@faster', '', 'faster always wins', 's'], ['3@15', 'races so far', '15']],
  work: [['7@beat', 'only the winner can beat him'], ['8@4', 'winner ran {r|4} races: {r|4} names'], ['10@4', 'a knockout of those {r|4}'], ['10@3', '4 runners need {r|3} races']], answer: ['11@3', '3 more races'],
  cast: { r: ['s2 h:curly/black t:tee/white l:white f:white nomark', 0, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] }, acts: { 12: 'r:cry+droop', 13: 'r:sad+droop' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#7d746a', 0, -.5, 0));
    // the vase behind: foot, belly, neck and two handles, with a running track round its foot
    const belly = [[-1.3, -.2], [1.3, -.2], [2.3, .5], [2.75, 1.4], [2.78, 3.2], [2.45, 3.9], [1.3, 4.25], [.75, 4.4], [.7, 4.75], [1.05, 5.0], [-1.05, 5.0], [-.7, 4.75], [-.75, 4.4], [-1.3, 4.25], [-2.45, 3.9], [-2.78, 3.2], [-2.75, 1.4], [-2.3, .5]];
    s.add(poly(belly, .2, BK, 0, 0, -.45), B(2.2, .2, .5, BK, 0, -.42, -.45), B(2.8, .045, .1, CM, 0, 4.27, -.33), B(2.3, .03, .1, CM, 0, -.08, -.33), ...[-1, 1].map(q => T(.55, .1, BK, q * 1.45, 4.35, -.45, 30)), C(2.9, 2.9, .12, LT, 0, -.56, -.2, 60).sc(1, 1, .5), T(2.6, .02, CM, 0, -.43, -.2, 80).rx(PI / 2).sc(1, .5, 1));
    const men = N(16, i => { const a = medal(CM, BK), b = medal(GR, BK); s.add(a, b); return [a, b]; });
    const J = s.J = { in: w(2, '16'), pairs: w(2, 'pairs'), win: w(2, 'faster'), r2: w(3) + .1, champ: w(3, 'fastest'), fin: w(6, 'final'), met: w(6, 'first', -.6), lose: w(7, 'lose', -.3), beat: w(7, 'beat'), four: w(8, '4'), out: w(9, 'lost'), mini: w(10, 'knockout', -.35), three: w(10, '3') };
    s.rt = [J.win + .25, J.r2, J.r2 + (J.champ - J.r2) * .45, J.champ - .1];   // when each round is run
    s.where = (i, t) => { let [x, y] = seat(i); if (i === 0) for (let r = 0; r < 4; r++) { const m = eio((t - s.rt[r]) / .5); x = lerp(x, NODE[r + 1][0][0], m); y = lerp(y, NODE[r + 1][0][1], m); }
      const n = FOUR.indexOf(i); if (n >= 0) { const m = eio((t - J.mini - n * .06) / .7); x = lerp(x, MINI[0][n][0], m); y = lerp(y, MINI[0][n][1], m); } return [x, y]; };
    s.m1 = [J.mini + .85, J.mini + 1.25, J.three - .05];
    s.sfx.push(...s.rt.map(t => ({ n: 'whoosh', t, g: .35 })), { n: 'bell', t: J.champ + .4, g: .4 }, ...N(4, n => ({ n: 'pop', t: J.four + n * .15, g: .4 })), { n: 'slide', t: J.mini, g: .5 }, ...s.m1.map(t => ({ n: 'click', t, g: .6 })));
    const wrap = G(R(.19, .13, .19, CM, .1, .3, .01, .03), B(.2, .02, .2, BK, .1, .365, .01)); s.P.r.root.add(wrap); s.wrap = wrap; const him = guest(s, 'r', { x: 540, y: 560, h: 200, up: 1.2, yaw: -.25, roll: -.08 });
    const k0 = sign_(s, 'WINTON', 'Second fastest #114', 7.1, 1.4, .13), cam = (y, h) => ({ at: [0, y, 0], el: 3, h });
    orbit(s, [[{ t: 0 }, { at: [0, 7.1, 1.4], h: 6.04 }, 0], [{ t: .95 }, cam(2.1, 10), 1.8], ['6+-.8', cam(2.05, 9.8), 1.1]], .12);
    return t => { him(t); men.forEach(([a, b], i) => { const [x, y] = s.where(i, t), q = pop(t, J.in + i * .04), n = FOUR.indexOf(i), dim = i !== 0 && n < 0 && t > J.out + (i % 8) * .06, mv = eio((t - J.mini) / .5); const gone = dim || i === 0 ? eio((t - J.mini) / .4) : 0, sc = q * (1 - gone) * (n >= 0 ? lerp(1, 1.75, mv) : 1); for (const [o, on_] of [[a, !dim], [b, dim]]) { o.visible = on_ && sc > .01; o.position.set(x, y, n >= 0 || i === 0 ? .15 : 0); o.scale.setScalar(Math.max(.01, sc)); } }); };
  },
  // where it hurts
  over(k) { const { t, s, P } = k; if (t < s.gst + .5) return; const v = new THREE.Vector3(); s.wrap.updateMatrixWorld(true); s.wrap.children[0].getWorldPosition(v); const p = P([v.x, v.y, v.z]), r = 62 + 8 * sin(t * 9); for (const a of [-.5, 0, .5, PI - .5, PI, PI + .5]) k.seg(p[0] + r * cos(a), p[1] + r * sin(a), p[0] + (r + 42) * cos(a), p[1] + (r + 42) * sin(a), 'r', 11, { casing: CM }); },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t < .9) return; const S_ = p => P([p[0], p[1], -.3]); const mini = eio((t - J.mini) / .4), al = 1 - mini;
    const poly_ = (pts, c, lw, q, a) => { if (q <= 0 || a <= 0) return; const v = pts.map(S_); let L = 0; const d = v.slice(1).map((p, i) => Math.hypot(p[0] - v[i][0], p[1] - v[i][1])); d.forEach(x => L += x); let left = L * cl(q); const out = [v[0]]; for (let i = 0; i < d.length && left > 0; i++) { const f = Math.min(1, left / d[i]); out.push([lerp(v[i][0], v[i + 1][0], f), lerp(v[i][1], v[i + 1][1], f)]); left -= d[i]; } k.pts(out, c, lw, { a, casing: null }); };
    const path = (r, i) => { const a = NODE[r][i], b = NODE[r + 1][i >> 1]; return r < 3 ? [a, [b[0], a[1]], b] : [a, b]; };
    // the bracket: cream lines, then each winner's run goes brighter
    for (let r = 0; r < 4; r++) for (let i = 0; i < NODE[r].length; i++) { poly_(path(r, i), '#8d8277', 6, cl((t - J.pairs - r * .12) / .4), al); const who = r ? WIN[r - 1][i] : i, won = WIN[r].includes(who); if (won) poly_(path(r, i), CR, 8, cl((t - s.rt[r]) / .45), al); }
    // everyone who got through a round stands there as a dot
    for (let r = 1; r < 4; r++) WIN[r - 1].forEach((who, i) => { if (who === 0 || t < s.rt[r - 1] + .4) return; const p = S_(NODE[r][i]); k.disc(' ', p[0], p[1], p[3] * .085, t > J.out ? '#8d8277' : CR, { k: cl((t - s.rt[r - 1] - .4) / .2), a: al }); });
    const tagm = (i, str, c, q, dy, z = 46, dx = 0) => { const [x, y] = s.where(i, t), p = P([x, y, .2]); k.tag(str, p, c, { k: q, dy: dy * p[3], dx: dx * p[3], z }); }; const mk_ = (i, q, c = 'r', lw = 11) => { const [x, y] = s.where(i, t), p = P([x, y, .2]), r = p[3] * (.255 + .18 * ((FOUR.includes(i) || i === 0) ? mini : 0)); ring(k, p[0], p[1], r, r, q, lw, c); };
    if (t > J.champ && t < J.mini) { mk_(0, cl((t - J.champ - .3) / .3)); tagm(0, 'fastest', 'r', cl((t - J.champ - .3) / .3), mini > .5 ? -.62 : .5, 48); }
    if (past('3@15') && !past(6)) k.tag(past('4@second') ? 'who is 2nd?' : '15 races done', P([0, past(4) ? .55 : .5, .2]), 'r', { k: on('3@15', .3), z: 60 });
    // the loser of the final might not be it
    if (past('6@final') && t < J.lose) { const p = S_(NODE[3][1]); ring(k, p[0], p[1], 34, 34, on('6@final', .3), 10); k.tag('2nd? maybe not', P([.45, NODE[3][1][1] - .95, .2]), 'w', { k: on('6@final', .3), z: 46 }); }
    if (t > J.met && t < J.lose) { mk_(1, cl((t - J.met) / .3)); tagm(1, 'met him first', 'r', cl((t - J.met - .2) / .3), 0, 46, 1.28); }
    // the four he beat
    if (t > J.lose && t < J.mini) { FOUR.forEach((i, n) => { const q = cl((t - J.beat - n * .12) / .4); if (q > 0) { const [x, y] = seat(i); mk_(i, q); poly_([NODE[n + 1][0], NODE[n][n === 3 ? 1 : [1, 1, 1][n]]], 'r', 9, q, 1); } if (t > J.four + n * .15) { const p = P([...seat(i), .2]); k.disc(String(n + 1), p[0] + (i < 8 ? 1 : -1) * p[3] * .36, p[1], p[3] * .15, 'r', { k: cl((t - J.four - n * .15) / .25), tc: CR }); } }); }
    // their little knockout
    if (t > J.mini + .5) { const M = MINI, q0 = cl((t - J.mini - .5) / .35); const join = (a, b, to, t0) => { for (const p of [a, b]) poly_([p, [p[0], to[1] - .55], [to[0], to[1] - .55], to], '#8d8277', 7, q0, 1); poly_([a, [a[0], to[1] - .55], [to[0], to[1] - .55], to], CR, 9, cl((t - t0) / .4), 1); };
      const M1 = [M[1][0], M[1][1]]; join(M[0][0], M[0][1], M1[0], s.m1[0]); join(M[0][2], M[0][3], M1[1], s.m1[1]); join(M1[0], M1[1], M[2][0], s.m1[2]);
      [[M1[0], 0], [M1[1], 1], [M[2][0], 2]].forEach(([p, n]) => { const v = S_([p[0], p[1] - .55]); k.disc(String(n + 1), v[0], v[1], v[3] * .17, 'r', { k: cl((t - s.m1[n]) / .25), tc: CR }); const d = S_(p); k.disc(t > s.m1[n] + .35 ? ' ' : '?', d[0], d[1], d[3] * .17, CR, { k: q0, tc: BK }); });
      if (t > s.m1[2] + .4) { const d = S_(M[2][0]); k.disc('2nd', d[0], d[1], d[3] * .34, 'r', { k: cl((t - s.m1[2] - .4) / .3), tc: CR }); }
      if (past('10@3')) k.tag('3 races', P([1.6, 2.85, .2]), 'r', { k: on('10@3', .3), z: 56 }); }
  },
});
export default F;
