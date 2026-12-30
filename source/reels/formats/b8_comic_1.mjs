// Comic, batch b8: throw two away (QQ530). A desk full of numbered cards under two meters: the total of all the cards, and how many are left. Header as in b7_comic_1.mjs. Runs on core/lesson.mjs
import { G, B, R, C, S, T, poly, texq, rod, setRod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', GN = '#1f9e3c', RD = '#ef3329', YL = '#ffd92e', BL = '#1f6fe0'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, az = 0, z = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
// a speech or thought balloon with one or more lines; the tail points at (tx, ty)
const say_ = (k, lines, x, y, tx, ty, q, z = 46, c = K_) => { if (q <= 0) return; const { g } = k; g.save(); g.font = `${z}px Bang`; const w = Math.max(...lines.map(l => g.measureText(l).width)) / 2 + 26, h = lines.length * z * .56 + 20; const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.translate(x, y); g.scale(e, e); g.lineJoin = 'round';
  const box = () => { g.beginPath(); g.roundRect(-w, -h, w * 2, h * 2, 34); }, tail = () => { const d = ty > y ? 1 : -1, bx = Math.max(-w + 40, Math.min(w - 40, (tx - x) * .5)); g.beginPath(); g.moveTo(bx - 20, d * (h - 6)); g.lineTo(tx - x, ty - y); g.lineTo(bx + 20, d * (h - 6)); g.closePath(); };
  g.strokeStyle = K_; g.lineWidth = 12; box(); g.stroke(); tail(); g.stroke(); g.fillStyle = WH; box(); g.fill(); tail(); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * z * 1.05 + z * .06)); g.restore(); };
const SKIN = ['#f0c29a', '#c98d62', '#8d5a3b', '#f6d3b0', '#a8714a'], HAIR = ['#2a1c14', '#6b3d1e', '#e0b040', '#15121a', '#b5522a'], SHIRT = ['#37b6ff', '#3ccf4e', '#ff8a1f', '#c065e8', '#ff5fa2', '#ffd92e', '#4b6cf0', '#22b7a5'];
// dimmed = washed into the blue behind them
const fade = (c, u = .66, to = '#5f86da') => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(c.slice(i, i + 2), 16), parseInt(to.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
// a cartoon person, feet at the origin. bust = head and shoulders only. o.open(bool) eyes, o.lit(bool) colour or grey, o.hot(bool) red face, o.talk(0..1) mouth
const person = ({ sk = SKIN[0], hair = HAIR[0], shirt = SHIRT[0], long, bust, mo, white, glasses, grin } = {}) => {
  const bh = bust ? .34 : .74, hy = bh + .33;
  const look = (skc, hc, sc) => G(R(.7, bh, .36, sc, 0, 0, 0, .14), S(.36, skc, 0, hy, 0, 2), S(.38, hc, 0, hy + .15, -.07, 2).sc(1.03, .74, 1), long ? [-1, 1].map(q => R(.17, .62, .2, hc, q * .34, hy - .44, -.06, .08)) : null);
  const col = look(sk, hair, shirt), grey = look(fade(sk), fade(hair), fade(shirt)), red = look(RD, hair, shirt);
  const openE = G([-1, 1].map(q => [S(.12, WH, q * .14, hy + .03, .31, 1).sc(1, 1.15, .5), S(.06, K_, q * .14, hy + .02, .38, 1)])), dimE = G([-1, 1].map(q => S(.05, fade(K_, .5), q * .135, hy + .02, .355, 1)));
  const shut = G([-1, 1].map(q => B(.23, .085, .05, K_, q * .14, hy - .02, .36))); dimE.visible = false;
  const lip = G(B(.17, .045, .04, K_, 0, -.022, 0)).at(0, hy - .19, .33);
  const extra = G(mo ? [-1, 1].map(q => B(.17, .07, .06, '#6b3d1e', q * .08, hy - .145, .355).rz(-q * .25)) : null, glasses ? [...[-1, 1].map(q => T(.165, .01, K_, q * .15, hy + .02, .39, 20)), B(.03, .02, .02, K_, 0, hy + .02, .39)] : null, grin ? [R(.3, .12, .05, WH, 0, hy - .23, .325, .03), B(.3, .018, .02, K_, 0, hy - .175, .355)] : null);
  const g = G(col, grey, red, openE, dimE, shut, lip, extra); let isOpen = true; grey.visible = red.visible = shut.visible = false; if (grin) lip.visible = false;
  let isHot = false, isLit = true; const paint = () => { openE.visible = isOpen && isLit; dimE.visible = isOpen && !isLit; shut.visible = !isOpen; lip.visible = !grin && isLit; extra.visible = isLit; col.visible = isLit && !isHot; grey.visible = !isLit; red.visible = isLit && isHot; };
  return { g, hy, open(v) { isOpen = v; paint(); }, lit(v) { isLit = v; paint(); }, hot(v) { isHot = v; paint(); }, talk(m) { if (grin) { lip.visible = m > .08 && isLit; lip.scale.set(1.15, Math.max(.2, m * 1.7), 1); lip.position.y = hy - .17; lip.position.z = .345; } else lip.scale.y = 1 + m * 3.6; } };
};
const between = (t, a, b) => t >= a && t < b;
// ------------------------------------------------------------------ 530 · a hundred cards in ten rows. Never mind which two go: the total on the meter drops by one
const HOME = n => [108 + ((n - 1) % 10) * 96, 560 + Math.floor((n - 1) / 10) * 40];
const comma = n => n.toLocaleString('en-GB');
F.QQ530 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: { ...LOOK, bgt: [.34, .10, .48], bgb: [.55, .18, .62] }, post: comic, music: 'funk*.45', cy: [830, 830, 660], y0: 960, rowZ: 50, rowH: 62, chipZ: 40,
  facts: [['2@100', 'cards', '1 to 100', 'b'], ['2@total', 'throw 2, write', 'total − 1', 'r'], ['3@1', 'until', '1 left', 'g']],
  work: [['7@drops', 'each go: the total drops {r|1}'], ['9@99', '100 cards to 1: {r|99} goes'], ['10@101', '50 pairs × 101 = {b|5,050}'], ['11@4,951', '5,050 − 99 = {g|4,951}']],
  answer: ['12@4,951', '4,951, every time'],
  set(s) {
    const w = (n, q, nth = 1) => { const u = s.u[n - 1]; let c = nth; for (let i = 0; i < u.ws.length; i++) { const x = u.ws[i].replace(/\*/g, '').replace(/[^\w.]/g, '').replace(/\.+$/, '').toLowerCase(); if (x === q.toLowerCase() && !--c) return u.w[i][0]; } return s.wt(n, q); };
    const U = n => s.u[n - 1].s;
    const X = s.my = {
      deal: w(2, '100') - .5, pick: w(2, 'pick'), toss: w(2, 'throw'), write: w(2, 'write'), minus: w(2, 'minus'),
      keep: w(3, 'keep'), one: w(3, '1'), ask: U(4),
      dep: w(6, 'depends'), dont: w(6, "don't"), total: w(6, 'total') - .15,
      p3: w(7, '3'), p5: w(7, '5'), eight: w(7, '8'), seven: w(7, '7'), drop: w(7, 'drops'), by1: w(7, '1'),
      every: w(8, 'every') - .2, which: w(8, 'whichever'),
      fewer: w(9, 'fewer'), from: w(9, '100'), down: w(9, '1', 2), goes: w(9, '99'), lost: w(9, '99', 2),
      start: w(10, 'start'), a1: w(10, '1'), a100: w(10, '100'), sum: w(10, '5050'), fifty: w(10, '50'), each: w(10, '101'),
      take: w(11, 'take'), off: w(11, '99'), res: w(11, '4951'), slam: w(12, '4951'), time: w(12, 'every'), quip: U(13),
    };
    // the desk, with its green blotter, on a blue floor
    s.add(B(60, .2, 60, '#24387a', 0, -1.2, 0), B(11, .8, 15.6, '#8a5230', 0, -.9, .3), B(8.8, .1, 12, '#1b5c46', 0, -.1, .5));
    s.add(G(C(.5, .45, .9, RD, 0, 0, 0, 24), C(.4, .4, .05, '#6b3d1e', 0, .88, 0, 24), T(.26, .08, RD, .55, .45, 0, 20)).at(-4.6, -.1, -5.6), G(B(1.6, .35, .55, K_, 0, 0, 0), B(1.6, .15, .5, RD, 0, .36, 0)).at(4.3, -.1, -5.4).ry(.5), G(C(.09, .09, 2.6, YL, 0, 0, 0, 8), C(0, .09, .3, '#f0c29a', 0, 2.6, 0, 8)).at(-4.7, .02, 2).rx(-PI / 2));
    // the one with the paper cut, behind the far end of the desk
    const clerk = person({ sk: SKIN[0], hair: HAIR[1], shirt: '#37b6ff', bust: true, glasses: true });
    const hand = G(S(.11, SKIN[0], 0, 0, 0, 2), R(.07, .24, .07, SKIN[0], 0, .06, 0, .03), R(.09, .07, .09, RD, 0, .19, 0, .02)).at(-.5, .5, .42), paper = G(R(.34, .48, .02, WH, 0, 0, 0, .02), B(.2, .04, .02, K_, 0, .3, .02), B(.2, .04, .02, K_, 0, .2, .02)).at(.5, .22, .4).rz(-.2);
    clerk.g.add(hand, paper, rod([-.3, .2, .1], [-.5, .45, .4], .07, '#37b6ff'), rod([.3, .2, .1], [.5, .3, .38], .07, '#37b6ff'), S(.1, SKIN[0], .5, .28, .42, 2)); clerk.g.scale.setScalar(2.7); clerk.g.position.set(0, -.1, -8.3); s.add(clerk.g);
    intro(s, sign_('AKUNA CAPITAL', 'Throw two away #530'), 0, 6, 0);
    orbit(s, [[{ t: 0 }, { at: [0, 6, 0], h: 5.84 }, 0], [{ t: 1.15 }, { at: [0, 0, 0], el: 80, h: 16, fov: 20 }, 1.6], [{ t: X.quip - .6 }, { at: [0, 1.15, -8.3], el: 12, h: 9.2, fov: 28 }, .8]], .04);
    s.sfx.push(...N(8, i => ({ n: 'swish', t: X.deal + i * .12, g: .22 })), { n: 'swoop', t: X.toss, g: .4 }, { n: 'paper', t: X.write, g: .4 }, ...N(8, i => ({ n: 'swish', t: lerp(X.keep, X.one, i / 8), g: .25 })), { n: 'thud', t: X.total, g: .6 }, { n: 'paper', t: X.seven, g: .4 }, { n: 'click', t: X.by1, g: .8 }, ...N(3, i => ({ n: 'click', t: X.every + .45 + i * .55, g: .7 })), ...N(12, i => ({ n: 'tick', t: lerp(X.from, X.goes, i / 12), g: .35 })), { n: 'ding', t: X.sum, g: .4 }, { n: 'slide', t: X.take, g: .35 }, { n: 'thud', t: X.slam, g: .8 }, { n: 'ding', t: X.slam + .15, g: .4 });
    return t => { clerk.g.visible = t >= X.quip - .8; clerk.talk(mouth(s, 'j', t)); clerk.open(true); hand.rotation.z = .12 * sin(t * 9) * (mouth(s, 'j', t) > 0 ? 1 : .25); };
  },
  draw(k) {
    const { g, t, s } = k, X = s.my, U = n => s.u[n - 1].s;
    const out = 1 - cl((t - X.quip + .6) / .25); if (t < 1.6 || out <= 0) return;
    const DY = lerp(125, 0, s.pin(t)), GH = lerp(58, 40, s.pin(t)), home = n => [HOME(n)[0], 558 + DY + Math.floor((n - 1) / 10) * GH];
    const txt = (str, x, y, z, c = K_, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Bang`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y + z * .05); g.restore(); };
    // a white box with a thick line and a hard shadow. A card is one with a number on it
    const box = (x, y, bw, bh, fill = WH, { rot = 0, a = 1, lw = 6, r = 12, sh = 8, sc = 1 } = {}, inside) => { if (a <= 0 || sc <= .01) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.beginPath(); g.roundRect(-bw / 2 + sh, -bh / 2 + sh, bw, bh, r); g.fillStyle = 'rgba(21,18,26,.55)'; g.fill(); g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, r); g.fillStyle = fill; g.fill(); g.strokeStyle = K_; g.lineWidth = lw; g.stroke(); if (inside) inside(); g.restore(); };
    const card = (x, y, str, { w: cw = 190, h: ch = 250, fill = WH, rot = 0, a = 1, z, c = K_, sc = 1 } = {}) => box(x, y, cw, ch, fill, { rot, a, sc, lw: cw > 100 ? 9 : 4, r: cw > 100 ? 22 : 8, sh: cw > 100 ? 14 : 5 }, () => txt(str, 0, 0, z || cw * .46, c));
    const pop = (at, d = .3) => back(cl((t - at) / d));
    // ---- the hundred cards: where each one is now
    const rnd = rng('qq530'), J = N(100, () => [rnd() - .5, rnd() - .5, rnd() - .5]);
    const order = N(100, i => i + 1).sort((a, b) => J[a - 1][2] - J[b - 1][2]);
    const grid = (skip = new Set(), a = 1, keepOnly) => { for (let n = 1; n <= 100; n++) { if (skip.has(n)) continue; const [hx, hy] = home(n), j = J[n - 1], q = eo(cl((t - X.deal - (j[2] + .5) * .9) / .5)); if (q <= 0) continue; const fx = hx + j[0] * 1800, fy = -100 + j[1] * 500; card(lerp(fx, hx + j[0] * 6, q), lerp(fy, hy + j[1] * 4, q), String(n), { w: 88, h: GH - 4, z: 33, rot: (1 - q) * 6 * j[0] + j[1] * .08, a }); } };
    // fly a card from p to q
    const fly = (p, q, u) => [lerp(p[0], q[0], eio(u)), lerp(p[1], q[1], eio(u)) - 90 * sin(PI * cl(u))];
    // two cards leave the desk, one comes back. T: [lift, throw, write]
    const throwTwo = (a, b, T, { big = 1, hold } = {}) => { const [t0, t1, t2] = T; const A = [300, 750 + DY], B_ = [590, 750 + DY], HOMEa = home(a), HOMEb = home(b);
      for (const [n, home, mid] of [[a, HOMEa, A], [b, HOMEb, B_]]) { const up = cl((t - t0) / .4), gone = cl((t - t1) / .45); if (up <= 0 || gone >= 1) continue; const p = gone > 0 ? fly(mid, [1300, mid[1] - 300], gone) : fly(home, mid, up); const q = gone > 0 ? 1 : up; card(p[0], p[1], String(n), { w: lerp(86, 190 * big, q), h: lerp(36, 240 * big, q), z: lerp(30, 100 * big, q), fill: YL, rot: gone * 5 }); }
      const back_ = cl((t - hold) / .45); if (t >= t2) { const p = fly([855, 750 + DY], HOMEa, back_); card(p[0], p[1], String(a + b - 1), { w: lerp(210 * big, 86, back_), h: lerp(240 * big, 36, back_), z: lerp(110 * big, 30, back_), fill: '#b9f5c8', sc: pop(t2) }); } };
    // ---- the meter and the count of cards
    const meter = (x, y, bw, title, val, { fill = WH, c = K_, sc = 1, z = 92 } = {}) => box(x, y, bw, 150, fill, { sc }, () => { txt(title, 0, -44, 34, '#4b4653'); txt(val, 0, 22, z, c); });
    const My = 438;
    // ================= the rules
    if (t < X.keep - .1) {
      const a = 42, b = 17, lifted = t >= X.pick, skip = new Set(lifted ? [a, b] : []); if (t >= X.keep - .15) skip.delete(a);
      grid(skip, lifted && t < X.write + .9 ? .45 : 1);
      if (lifted) { throwTwo(a, b, [X.pick, X.toss + .1, X.write + .05], { hold: X.keep - .6 }); if (t >= X.minus - .2 && t < X.keep - .5) { box(540, 505 + DY, 520, 92, WH, { sc: pop(X.minus - .2) }, () => txt('42 + 17 − 1 = 58', 0, 0, 58)); } }
      return;
    }
    if (t < U(6) - .1) {
      // go after go, until there's one
      const u = cl((t - X.keep) / Math.max(.6, X.one - X.keep + .2)), left = Math.max(1, Math.round(99 - 98 * u));
      if (u < 1) { const gone = 99 - left; for (let n = 1; n <= 100; n++) { if (n === 17) continue; const j = J[n - 1], rank = order.indexOf(n), v = cl((gone - rank * .99) / 6); if (v >= 1) continue; const [hx, hy] = home(n); card(hx + j[0] * 1600 * v * v, hy - 700 * v * v * (j[2] + .6), String(n === 42 ? 58 : n), { w: 86, h: 36, z: 30, rot: v * 8 * j[1] }); } }
      card(540, lerp(720, 760, cl((t - X.ask) / .5)) + DY, '?', { w: 230, h: 300, z: 200, fill: YL, sc: pop(X.one - .2, .4) });
      if (t < X.ask) box(540, 505 + DY, 340, 92, WH, {}, () => txt(`cards left: ${left}`, 0, 0, 56));
      return;
    }
    // ================= the working
    const total = t < X.by1 ? 5050 : t < X.every + .45 ? 5049 : 5048 - Math.min(2, Math.floor(Math.max(0, t - X.every - 1) / .55 + (t >= X.every + 1 ? 1 : 0)));
    if (t < X.fewer - .2) {
      // don't watch the cards, watch the total
      const look = eio((t - X.total) / .3), settle = eio((t - X.p3 + .5) / .5);
      const a = 3, b = 5, skip = new Set(); if (t >= X.p3) skip.add(3); if (t >= X.p5) skip.add(5);
      const EV = [[64, 12, X.every], [88, 29, X.every + .55], [7, 51, X.every + 1.1]];
      EV.forEach(([p, q, at]) => { if (t >= at) { skip.add(p); skip.add(q); } });
      grid(skip, t < X.total ? 1 : t < X.p3 - .2 ? lerp(1, .25, look) : between(t, X.p3, X.every) ? .3 : .85);
      if (between(t, X.dep, X.total)) { box(540, 640, 640, 100, WH, { sc: pop(X.dep) }, () => txt('which 2 do you pick?', 0, 0, 60)); if (t >= X.dont) k.cross(840, 640, 42, 'r', cl((t - X.dont) / .35)); }
      if (t >= X.p3 && t < X.every) { throwTwo(a, b, [X.p3, X.drop - .2, X.seven], { hold: X.every - .45 }); }
      // the three quick goes: whichever two, one less
      EV.forEach(([p, q, at]) => { const u = (t - at) / .55; if (u > 0 && u < 1) { box(540, 720 + DY, 760, 150, '#fff6c8', { sc: pop(at, .2) }, () => txt(`throw ${p} and ${q}, write ${p + q - 1}`, 0, 0, 66)); } });
      if (t >= X.every + 1.65) box(540, 720 + DY, 660, 130, WH, { sc: pop(X.every + 1.65) }, () => txt('any 2 cards: total − 1', 0, 0, 66, RD));
      if (between(t, X.p3 - .1, X.seven - .05) && t >= X.eight) box(445, 572, 330, 84, WH, { sc: pop(X.eight) }, () => txt('3 + 5 = 8', 0, 0, 64));
      if (between(t, X.seven, X.every)) box(465, 572, 500, 84, WH, {}, () => txt('out: 8    in: 7', 0, 0, 62));
      if (t >= X.total - .05) { const sc = pop(X.total - .05, .35), big = 1 - settle; meter(540, lerp(My - 20, 700, big), lerp(520, 760, big), 'total of all the cards', comma(total), { sc: sc * (1 + .25 * big), fill: YL, c: K_ }); }
      // −1 jumps off the meter at every click
      for (const at of [X.by1, X.every + .45, X.every + 1, X.every + 1.55]) { const u = (t - at) / .5; if (u > 0 && u < 1) k.tag('−1', [870, My - 10 - 50 * u], 'r', { z: 90, a: 1 - u * u }); }
      return;
    }
    if (t < X.start - .3) {
      // one card fewer each go, so 99 goes, so 99 off the total
      const u = cl((t - X.from) / Math.max(.8, X.down - X.from + .3)), left = Math.round(100 - 99 * u), goes = 100 - left;
      for (let n = 1; n <= 100; n++) { const j = J[n - 1], rank = order.indexOf(n), v = cl((goes - rank) / 5); if (v >= 1 || (u >= 1)) continue; const [hx, hy] = HOME(n); card(hx + j[0] * 1600 * v * v, hy - 500 * v * v, String(n), { w: 86, h: 36, z: 30, rot: v * 8 * j[1] }); }
      if (u >= 1) card(540, 740, '?', { w: 190, h: 240, z: 150, fill: YL });
      meter(300, My, 420, 'cards left', String(left), { fill: WH, sc: t < X.from ? 1 + .06 * sin(PI * cl((t - X.fewer) / .4)) : 1 });
      meter(775, My, 450, 'total has dropped by', t < X.from ? '1 a go' : String(Math.min(99, goes)), { fill: YL, c: RD });
      if (t < X.from) { const q = pop(X.fewer - .1); box(300, 555, 260, 80, WH, { sc: q }, () => txt('−1 each go', 0, 0, 48, RD)); }
      if (t >= X.goes) box(540, 558, 320, 88, '#b9f5c8', { sc: pop(X.goes) }, () => txt('99 goes', 0, 0, 62));
      return;
    }
    if (t < X.take - .1) {
      // the total at the start: pair the ends
      const PR = [[1, 100], [2, 99], [3, 98], null, [50, 51]];
      if (t < X.a1 - .2) grid(); else PR.forEach((p, i) => { const y = 558 + i * 72; if (!p) { if (t >= X.fifty - .3) txt('. . .', 540, y - 8, 70, WH); return; } const at = [X.a1 - .15, X.a100 + .25, X.a100 + .5, 0, X.fifty - .1][i]; const q = eo(cl((t - at) / .45)); if (q <= 0) return; const [a, b] = p, A = [HOME(a)[0], HOME(a)[1]], B_ = [HOME(b)[0], HOME(b)[1]], pa = fly(A, [285, y], q), pb = fly(B_, [515, y], q); card(pa[0], pa[1], String(a), { w: 150, h: 68, z: 52 }); card(pb[0], pb[1], String(b), { w: 150, h: 68, z: 52 }); if (q >= 1) { txt('+', 400, y, 60, WH); if (t >= X.each - .1) box(755, y, 220, 68, YL, { sc: pop(X.each - .1 + i * .05) }, () => txt('= 101', 0, 0, 52)); } });
      meter(540, My, 620, 'total at the start: 1 to 100', t >= X.sum ? '5,050' : '?', { fill: YL, sc: t >= X.sum ? 1 + .1 * sin(PI * cl((t - X.sum) / .4)) : 1 });
      if (t >= X.fifty) box(540, 920, 330, 62, WH, { sc: pop(X.fifty) }, () => txt('50 pairs', 0, 0, 50));
      return;
    }
    // take the 99 away, and the last card slams down
    const run = cl((t - X.off) / Math.max(.5, X.res - X.off - .15)), val = Math.round(5050 - 99 * eio(run));
    meter(540, My, 620, run >= 1 ? '5,050 − 99' : 'total of all the cards', comma(t < X.res ? val : 4951), { fill: YL });
    if (between(t, X.off - .1, X.res)) box(905, My, 150, 100, WH, { sc: pop(X.off - .1) }, () => txt('−99', 0, 0, 60, RD));
    if (t < X.res - .1) card(540, 740, '?', { w: 260, h: 320, z: 210, fill: YL });
    else { const d = cl((t - X.res + .1) / .25), hit = between(t, X.slam, X.slam + .35) ? sin((t - X.slam) * 40) * 10 * (1 - (t - X.slam) / .35) : 0;
      if (t >= X.slam) { g.save(); g.translate(540 + hit, 735); g.beginPath(); for (let i = 0; i < 36; i++) { const r = i % 2 ? 250 : 330 + 25 * (i % 4), an = i / 36 * TAU; g.lineTo(cos(an) * r * 1.25, sin(an) * r * .62); } g.closePath(); g.fillStyle = RD; g.fill(); g.strokeStyle = K_; g.lineWidth = 9; g.stroke(); g.restore(); }
      card(540 + hit, 735, '4,951', { w: 430, h: 270, z: 150, sc: lerp(2.2, 1, eo(d)), a: cl(d * 2), rot: -.04 }); }
    if (t >= X.time) box(540, 915, 520, 74, WH, { sc: pop(X.time) }, () => txt('every single time', 0, 0, 50));
  },
});
export default F;
