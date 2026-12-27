// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// ================================================================== 325 · rows and columns. A floodlight tower at night: 16 lamps in a square, and the man with the main switch
{
const D_ = 1.15, lx = j => (j - 1.5) * D_, ly = i => (1.5 - i) * D_, ALL = N(16, n => n), ri = n => Math.floor(n / 4), cj = n => n % 4;
const inLine = p => ALL.filter(n => ri(n) === ri(p) || cj(n) === cj(p));
const PA = 5, PB = 10, CH = 6;
F.QQ325 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 92 }, n: 14, ask: 4, gaps: [[13, 1.6]], feats: ['brainteasers', 'logic_games', 'interview_questions'], music: 'heist*.5', cy: [800, 930, 640], y0: 990,
  cast: { m: ['s2 h:crop/grey t:vest/white l:navy f:black hat:cap/slate beard:grey nomark', 0, 0, 0, { to: 'cam', arm: 'present', talk: 'present' }] }, acts: { 13: 'm:smug+present+look>cam', 14: 'm:happy+present+look>cam' },
  facts: [['2@16', 'lamps', '16, all on', 'g'], ['2@press', 'one press', 'flips row + column', 'b']],
  work: [['7@count', 'count one light’s flips'], ['8@odd', '{g|odd} flips: it ends off'], ['9@itself', '1 itself', '9@3', ' + 3 row', '9@3#2', ' + 3 column'], ['10@7', '= {g|7}, odd', '11@same', ', for all 16']], answer: ['12@press', 'press all 16 once'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1];
    // the tower: a frame round the lamps, the mast, the stands and the pitch far below
    s.add(...[-1, 1].flatMap(q => [R(4.95, .16, .3, '#6a6a6a', 0, q * 2.4 - .08, -.25, .04), R(.16, 4.96, .3, '#6a6a6a', q * 2.4, -2.48, -.25, .04), rod([q * 1.0, -2.4, -.4], [q * 1.6, -8, -.4], .13, '#555555', 8)]), ...N(5, i => { const y = -2.7 - i * 1.0, a = 1.02 + i * .11; return G(rod([-a, y, -.4], [a + .11, y - 1, -.4], .045, '#3c3c3c'), rod([a, y, -.4], [-a - .11, y - 1, -.4], .045, '#3c3c3c')); }),
      B(30, .3, 8, '#141414', 0, -8.4, -3), ...N(3, i => B(30, .5, .4, ['#1c1c1c', '#181818', '#141414'][i], 0, -6.2 + i * .55, -6 - i)), ...N(34, i => { const r = rng('c325' + i); return S(.035, '#8a8a8a!', -7 + r() * 14, -5.9 + r() * 1.4, -4.5, 0); }));
    // the switch box on the mast
    const swbox = (sc = 1) => { const lever = G(rod([0, 0, 0], [0, .34, 0], .045, '#d8d8d8', 8), S(.1, '#ffb838!', 0, .36, 0, 1)); const o = G(R(.66, .84, .2, '#7a7a7a', 0, -.42, 0, .05), texq(.56, .2, (g, W, H) => { g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, W, H); mono(g, 'MAIN', W / 2, H / 2, H * .92, '#ffffff'); }, 0, -.27, .105, 0, { glow: 1, res: 420 }), R(.12, .42, .04, '#111111', 0, -.12, .11, .02), lever.at(0, .06, .18)); o.lever = lever; o.scale.setScalar(sc); return o; };
    const box = swbox(1).at(1.55, -2.95, -.1); box.lever.rotation.z = -.5; s.add(box);
    const lamps = ALL.map(n => { const o = G(R(1.02, 1.02, .32, '#262626', 0, -.51, -.18, .1)); const lens = ['#ffb838!', '#050505', '#050505'].map((c, i) => { const q = i === 2 ? .09 : .37; const m = C(q, q, .12, c, 0, 0, 0, 28).rx(PI / 2).at(0, 0, .02); o.add(m); return m; }); o.add(T(.4, .04, '#b0b0b0', 0, 0, .06, 28)); o.position.set(lx(cj(n)), ly(ri(n)), 0); s.add(o); return { o, lens }; });
    // every change of every lamp, in order. 0 = on, 1 = off, 2 = set aside
    const ev = N(16, () => [{ t: -9, v: 0 }]), presses = []; const set = (n, t, v) => ev[n].push({ t, v }); const last = (n, t) => { let v = 0; for (const e of ev[n]) if (e.t <= t) v = e.v; return v; }; const flip = (n, t) => set(n, t, 1 - last(n, t));
    const all = (t, v, step = .03) => ALL.forEach(n => set(n, t + (ri(n) + cj(n)) * step, v));
    // line 2: one press, the row then the column
    const t2 = w(2, 'press'); presses.push({ p: PA, t: t2, bars: 1 }); flip(PA, t2 + .12); inLine(PA).filter(n => ri(n) === ri(PA) && n !== PA).forEach((n, i) => flip(n, Math.max(t2 + .3, w(2, 'row')) + i * .09)); inLine(PA).filter(n => cj(n) === cj(PA) && n !== PA).forEach((n, i) => flip(n, w(2, 'column') + i * .09));
    // line 3: a second press. First the lit ones go out, then the dark ones come back
    const t3 = U(3).s + .1; presses.push({ p: PB, t: t3, bars: 1 }); const backs = inLine(PB).filter(n => last(n, t3) === 1); inLine(PB).filter(n => !backs.includes(n)).forEach((n, i) => flip(n, w(3, 'goes') + i * .07)); backs.forEach((n, i) => flip(n, w(3, 'comes') + i * .15));
    all(U(4).s, 0);
    // line 6: the same two presses, counted
    const t6 = w(6, 'press'); presses.push({ p: PA, t: t6, bars: 1 }); const seven = inLine(PA); seven.forEach((n, i) => flip(n, t6 + .2 + i * .09));
    const t6c = w(6, 'press#2'); presses.push({ p: PB, t: t6c, bars: 1 }); inLine(PB).filter(n => !backs.includes(n)).forEach((n, i) => flip(n, t6c + .2 + i * .07)); backs.forEach((n, i) => flip(n, w(6, 'come') + i * .15));
    // line 7: all back on, then only one light matters
    all(U(7).s, 0); const pick = w(7, 'pick'); ALL.forEach(n => n !== CH && set(n, pick + Math.abs(n - CH) * .025, 2));
    const demo = [w(8, 'if') + .15, w(8, 'odd') - .1, w(8, 'ends')]; demo.forEach(t => flip(CH, t));
    set(CH, U(9).s + .05, 0);
    const rowN = ALL.filter(n => ri(n) === ri(CH) && n !== CH), colN = ALL.filter(n => cj(n) === cj(CH) && n !== CH);
    const seq = [{ p: CH, t: w(9, 'itself') - .1 }, ...rowN.map((p, i) => ({ p, t: w(9, '3') + i * .28 })), ...colN.map((p, i) => ({ p, t: w(9, '3#2') + i * .28 }))];
    seq.forEach(q => { presses.push({ ...q, to: CH }); flip(CH, q.t + .1); });
    const others = ALL.filter(n => n !== CH), sm = others.map((n, i) => w(11, 'exactly') - .1 + i * .1); others.forEach((n, i) => set(n, sm[i], 1));
    // line 12: all on, every lamp pressed once, one after another
    const t12 = U(12).s + .05; all(t12, 0, .01); const go = w(12, 'just') - .1, step = Math.min(.1, (U(13).s - 1.3 - go) / 16); ALL.forEach(p => { const t = go + p * step; presses.push({ p, t, bars: 1, fast: 1 }); inLine(p).forEach(n => flip(n, t + .03)); });
    // line 13: somebody turns them back on, and there is the switch
    all(U(13).s - .35, 0, .01); const off = w(13, 'switch') + .1; all(off, 1, 0);
    const T_ = s.T_ = { seq, sm, pick, demo, presses, last, ev, go, step, off, end: go + 15 * step + .1 };
    s.sfx.push(...presses.filter(q => !q.fast).map(q => ({ n: 'click', t: q.t, g: .5 })), ...ALL.filter(p => !(p % 2)).map(p => ({ n: 'tick', t: go + p * step, g: .4 })), ...demo.map(t => ({ n: 'click', t, g: .4 })), { n: 'ding', t: T_.end, g: .45 }, { n: 'thud', t: off, g: .8 });
    const own = guest(s, 'm', { from: 'left', x: 400, y: 610, h: 250, yaw: .1 });
    const gb = swbox(.8); gb.position.set(.66, 1.06, .2); s.P.m.root.add(gb);
    const k0 = opening(s, 'BLOOMBERG', 'Rows and columns #325', 0, 0, 2.6, .86);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], az: -12, el: 5, h: 12, fov: 30 }, 1.4], ['4+-.4', { at: [0, 0, 0], az: -5, el: 3, h: 12.4, fov: 30 }, 1], ['6+-.8', { at: [0, 0, 0], az: 0, el: 0, h: 13.4, fov: 28 }, 1.1], [{ t: U(13).s - .7 }, { at: [0, 0, 0], az: 7, el: 3, h: 13.4, fov: 30 }, .8]], .15);
    return t => { own(t); gb.lever.rotation.z = lerp(-.7, -2.45, eio((t - off + .3) / .3)); box.lever.rotation.z = -.5;
      lamps.forEach((l, n) => { let v = 0, at = -9; for (const e of ev[n]) if (e.t <= t) { if (e.v !== v) at = e.t; v = e.v; } const k = cl((t - at) / .24); l.lens.forEach((m, i) => { m.visible = i === v; }); l.o.scale.setScalar(1 + .12 * sin(PI * k)); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, u = P([.5, 0, .1])[0] - P([-.5, 0, .1])[0];
    const c = n => P([lx(cj(n)), ly(ri(n)), .12]);
    const box = (x0, y0, x1, y1, col, a, lw = 9) => { const A = P([x0, y0, .15]), B_ = P([x1, y1, .15]); k.pts([[A[0], A[1]], [B_[0], A[1]], [B_[0], B_[1]], [A[0], B_[1]]], col, lw, { close: 1, a }); };
    // where a press lands: a ring, and the row and the column it takes with it
    T_.presses.forEach(q => { const d = t - q.t; const life = q.fast ? .22 : 1.3; if (d < 0 || d > life) return; const p = c(q.p), a = 1 - cl((d - life * .7) / (life * .3));
      if (q.bars) { const i = ri(q.p), j = cj(q.p); box(-2.28, ly(i) - .53, 2.28, ly(i) + .53, AM, a * (q.fast ? .7 : 1)); box(lx(j) - .53, -2.28, lx(j) + .53, 2.28, AM, a * (q.fast ? .7 : 1)); }
      g.save(); g.globalAlpha *= a; g.strokeStyle = WH; g.lineWidth = 12; g.beginPath(); g.arc(p[0], p[1], u * (.3 + .3 * eo(cl(d / .3))), 0, TAU); g.stroke(); g.restore();
      if (q.to !== undefined && q.p !== q.to) { const e = c(q.to); k.arrow(p[0], p[1], lerp(p[0], e[0], .72), lerp(p[1], e[1], .72), WH, 10, { k: cl(d / .2), a }); } });
    if (past('2@16') && !past('2@press')) k.tag('16 lights, all on', P([0, 0, .2]), 'g', { z: 64, k: on('2@16', .3) });
    // line 6: count the dark ones, then mark the ones that come back
    if (past('6@7') && !past('6@press#2')) [1, 4, 5, 6, 7, 9, 13].forEach((n, i) => { const q = cl((t - at('6@7') - i * .1) / .2); if (q <= 0) return; const p = c(n); mono(g, String(i + 1), p[0], p[1], u * .55, WH, 'center', q); });
    if (past('6@come') && !past(7)) [6, 9].forEach(n => { box(lx(cj(n)) - .53, ly(ri(n)) - .53, lx(cj(n)) + .53, ly(ri(n)) + .53, WH, on('6@come', .3), 13); k.tag('back on', [c(n)[0], c(n)[1]], 'g', { z: 46, k: on('6@come', .3) }); });
    // one light, and its count
    if (t > T_.pick && t < T_.go - .9 && !past(12)) { const x = lx(cj(CH)), y = ly(ri(CH)); box(x - .57, y - .57, x + .57, y + .57, WH, on('7@pick', .3), 13);
      const n = past(9) ? T_.seq.filter(q => t >= q.t + .1).length : T_.demo.filter(q => t >= q).length, p = c(CH); if (past('7@count')) { g.save(); g.beginPath(); g.arc(p[0], p[1], u * .29, 0, TAU); g.fillStyle = BG; g.globalAlpha *= on('7@count', .25); g.fill(); g.restore(); mono(g, String(n), p[0], p[1], u * .5, AM, 'center', on('7@count', .25)); } }
    const tagY = P([0, ly(2.0), .25]);
    if (past('7@count') && !past(8)) k.tag('count its flips', tagY, 'w', { z: 58, k: on('7@count', .3) });
    if (past('8@odd') && !past(9)) k.tag(past('8@ends') ? '3 flips: off' : 'odd number...', tagY, 'g', { z: 58, k: on('8@odd', .3) });
    if (past('9@every') && !past('9@itself')) k.tag('press all 16 once', tagY, 'w', { z: 58, k: on('9@every', .3) });
    if (past('9@itself') && !past(10)) k.tag(past('9@3#2') ? '1 + 3 + 3 column' : past('9@3') ? '1 + 3 in its row' : '1: itself', tagY, 'g', { z: 58 });
    if (past('10@7') && !past(11)) k.tag(past('10@odd') ? '7 is odd: off' : '7 flips', tagY, 'g', { z: 72, k: on('10@7', .3) });
    if (past(11) && !past(12)) { ALL.forEach(n => { if (n === CH) return; const i = n > CH ? n - 1 : n; const q = cl((t - T_.sm[i]) / .2); if (q <= 0) return; const p = c(n); mono(g, '7', p[0], p[1], u * .55, AM, 'center', q); }); if (past('11@others')) k.tag('all 16: 7 flips', P([0, 0, .3]), 'g', { z: 66, k: on('11@others', .3) }); }
    if (t > T_.end && !past(13)) k.tag('all off', P([0, 0, .3]), 'n', { z: 100, k: cl((t - T_.end) / .25) });
  },
});
}
// ================================================================== 471 · free money. A dealing board: the price can go anywhere, but the two tickets hold what you get on one line
{
const PY = p => (p - 100) * .042, mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
F.QQ471 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 13, ask: 5, gaps: [[9, .9]], feats: ['quant_puzzles', 'brainteasers', 'interview_questions'], music: 'lofi*.6', cy: [800, 930, 640], y0: 990,
  cast: { c: ['s4 h:slick/black t:puffer/slate l:dark f:black hat:bowler/slate beard:dark nomark', 0, 0, 0, { to: 'cam', arm: 'shrug', talk: 'shrug' }] }, acts: { 12: 'c:smug+shrug+look>cam', 13: 'c:sus+shrug+look>cam' },
  facts: [['2@£100', 'share', '£100', 'w'], ['3@£10#2', 'buy ticket', '£10', 'g'], ['4@£7', 'sell ticket', '£7', 'b']],
  work: [['7@£107', 'share + sell ticket = {b|£107}'], ['8@97', 'sell the £10 ticket: {g|£97}'], ['9@£100', 'price up: they buy, {b|£100}'], ['9@£100#2', 'price down: you sell, {b|£100}']], answer: ['11@£3', '100 − 97 = £3 free'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1];
    // the board: faint price lines behind everything
    s.add(B(11, 11, .1, '#0b0b0b', 0, -5.5, -1.2), B(12, .3, 3, '#1c1c1c', 0, -5.8, -.4));
    const card = (wd, ht, edge, lines) => { const o = G(R(wd + .12, ht + .12, .1, edge, 0, -ht / 2 - .06, -.06, .05), texq(wd, ht, (g, W, H) => { g.fillStyle = '#0c0c0c'; g.fillRect(0, 0, W, H); for (const [txt, y, z, c = '#ffffff'] of lines) { let q = z * H; g.font = `${q}px Mono`; const m = g.measureText(txt).width; if (m > W * .92) q *= W * .92 / m; mono(g, txt, W / 2, y * H, q, c); } }, 0, 0, .002, 0, { glow: 1, res: 260 })); s.add(o); return o; };
    const share = card(2.9, 1.4, '#d8d8d8', [['SHARE', .27, .3], ['£100', .68, .52]]);
    const buy = card(2.8, 1.75, '#ffb838', [['BUY', .2, .27, '#ffc44d'], ['at £100', .52, .3], ['in 1 year', .82, .2]]);
    const sell = card(2.8, 1.75, '#d8d8d8', [['SELL', .2, .27], ['at £100', .52, .3], ['in 1 year', .82, .2]]);
    const blank = [1, 2].map(n => card(2.8, 1.75, '#8a8a8a', [['TICKET ' + n, .35, .2], ['?', .7, .4]]));
    // them: whoever is on the other side
    const them = G(S(.36, '#8a8a8a', 0, .85, 0, 2), C(.3, .62, 1.1, '#6a6a6a', 0, -.7, 0, 20)); s.add(them);
    const coins = N(6, () => { const o = G(C(.24, .24, .08, '#ffb838!', 0, -.04, 0, 20), T(.17, .02, '#5a3a00', 0, .05, 0, 20).rx(PI / 2)); o.rotation.x = PI / 2; s.add(o); return o; });
    // the one line you always get, and the price rail beside it
    const bar = G(B(5.6, .09, .1, '#ffb838!', .35, -.045, -.25)); const rail = G(B(.09, 4.2, .1, '#9a9a9a', -2.95, -2.1, -.2), ...[-40, -20, 0, 20, 40].map(d => B(.3, .05, .1, '#9a9a9a', -2.95, d * .042 - .025, -.15))); const mark = G(poly([[-.28, -.2], [.12, -.2], [.38, 0], [.12, .2], [-.28, .2]], .14, '#ffffff!', 0, 0, .05)); s.add(bar, rail, mark);
    // paid against got back
    const stacks = G(B(5.8, .1, .8, '#8a8a8a', 0, -2.06, 0)); s.add(stacks); const slabs = [-1.35, 1.35].map(x => N(10, i => { const o = G(R(1.7, .21, .5, '#6a6a6a', 0, 0, 0, .04)); o.position.set(x, -1.95 + i * .24, 0); stacks.add(o); return o; })); const extra = G(R(1.7, .55, .55, '#ffb838!', 0, 0, 0, .06)); extra.position.set(1.35, .46, 0); stacks.add(extra);
    const T_ = s.T_ = { share: w(2, 'share') - .2, buy: w(3, 'lets') - .2, sell: w(4, 'lets') - .2, own: w(7, 'buy') - .1, own2: w(7, 'ticket') - .1, give: w(8, 'sell') - .1, pay: w(8, '£10') + .25,
      B: U(9).s - .15, up: w(9, 'up') - .15, use: w(9, 'use') - .1, take: w(9, 'buy') - .1, back1: w(9, '£100') - .3, dn: w(9, 'down') - .3, use2: w(9, 'use#2') - .1, take2: w(9, 'sell') - .1, back2: w(9, '£100#2') - .3, any: U(10).s, C: U(11).s - .15, three: w(11, '£3') - .15 };
    T_.price = t => t < T_.up ? 100 : t < T_.dn ? lerp(100, 140, eio((t - T_.up) / .7)) : t < T_.any ? lerp(140, 60, eio((t - T_.dn) / .7)) : lerp(60, 100 + 40 * sin((t - T_.any) * 4.2 - PI / 2), eio((t - T_.any) / .4));
    s.sfx.push({ n: 'swish', t: T_.share, g: .4 }, { n: 'paper', t: T_.buy, g: .5 }, { n: 'paper', t: T_.sell, g: .5 }, { n: 'swoop', t: T_.own, g: .4 }, { n: 'swoop', t: T_.own2, g: .4 }, { n: 'swish', t: T_.give, g: .4 }, { n: 'coin', t: T_.pay, g: .5 }, { n: 'slideup', t: T_.up, g: .4 }, { n: 'coin', t: T_.back1 + .4, g: .5 }, { n: 'slidedown', t: T_.dn, g: .4 }, { n: 'coin', t: T_.back2 + .4, g: .5 }, { n: 'ding', t: T_.three + .1, g: .6 });
    const own = guest(s, 'c', { from: 'right', x: 560, y: 590, h: 235, yaw: -.1 });
    // the big coat: long, wide at the bottom, with a collar stood up
    const coat = G(C(.33, .52, 1.12, '#585858', 0, .14, 0, 14).sc(1, 1, .72), ...[-1, 1].flatMap(q => [poly([[q * .03, 1.22], [q * .3, 1.36], [q * .36, 1.08], [q * .1, .84]], .04, '#a0a0a0', 0, 0, .27), poly([[q * .02, 1.0], [q * .07, 1.0], [q * .11, .16], [q * .02, .16]], .02, '#262626', 0, 0, .32)]), ...N(3, i => S(.035, '#e0e0e0', .14, .72 - i * .17, .36 + i * .02, 1))); s.P.c.root.add(coat);
    const k0 = opening(s, 'MAKO', 'Free money #471', 0, 0, 2.6, .7);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], az: -10, el: 3, h: 12.4, fov: 30 }, 1.4], ['5+-.4', { at: [0, 0, 0], az: -3, el: 2, h: 12.5, fov: 28 }, 1], ['7+-.8', { at: [0, 0, 0], az: 0, el: 0, h: 12.5, fov: 26 }, 1], [{ t: U(12).s - .7 }, { at: [0, 0, 0], az: 6, el: 2, h: 12.5, fov: 30 }, .8]], .15);
    return t => { own(t); const A = t < T_.B, Bs = t >= T_.B && t < T_.C, Cs = t >= T_.C, pop = (o, k, sc = 1) => { o.visible = k > 0; o.scale.setScalar(Math.max(.01, back(cl(k))) * sc); };
      const o1 = eio((t - T_.own) / .7), o2 = eio((t - T_.own2) / .7), gv = eio((t - T_.give) / .8);
      bar.visible = rail.visible = mark.visible = Bs; stacks.visible = Cs;
      them.visible = (A && t > T_.give - .2) || Bs; them.position.set(A ? 1.75 : 2.35, A ? -.85 : -.15, -.1); them.scale.setScalar(A ? Math.max(.01, back(cl((t - T_.give + .2) / .3))) : .7);
      if (A) {
        share.visible = true; share.scale.setScalar(1); blank.forEach((o, i) => { pop(o, (t - w(2, '2') - i * .2) / .3); o.visible = o.visible && t < (i ? T_.sell : T_.buy); o.position.set(i ? 1.65 : -1.65, -.75, 0); }); pop(buy, (t - T_.buy) / .4); pop(sell, (t - T_.sell) / .4);
        share.position.set(...mix3([0, 1.3, 0], [-1.65, 1.05, 0], o1));
        sell.position.set(...mix3([1.65, -.75, 0], [-1.65, -.6, .1], o2)); sell.position.y += .5 * sin(PI * o2); sell.position.z += .5 * sin(PI * o2);
        buy.position.set(...mix3(mix3([-1.65, -.75, 0], [1.75, .85, 0], o1), [1.75, .65, 0], gv)); buy.scale.multiplyScalar(lerp(1, .82, gv)); buy.position.z += .6 * sin(PI * o1);
        coins.forEach((c, i) => { const q = cl((t - T_.pay - i * .09) / .6); c.visible = q > 0 && q < 1; c.position.set(lerp(1.4, -1.2, eio(q)), lerp(-.7, -1.55, q) + 1.4 * sin(PI * q), .6); });
      } else if (Bs) {
        blank.forEach(o => o.visible = false);
        const enter = eio((t - T_.B) / .5); bar.scale.x = Math.max(.01, enter); mark.position.set(-2.95, PY(T_.price(t)), .05);
        const lit1 = t > T_.use && t < T_.dn, lit2 = t > T_.use2 && t < T_.any;
        sell.visible = buy.visible = true; sell.position.set(-1.0, -1.35, .1); sell.scale.setScalar(.68 * (lit2 ? 1.18 + .03 * sin(t * 9) : 1)); buy.position.set(1.7, 1.4, .1); buy.scale.setScalar(.68 * (lit1 ? 1.18 + .03 * sin(t * 9) : 1));
        // the share goes over at the line, the money comes back along it, then both reset for the other case
        const go = t < T_.dn ? eio((t - T_.take) / .6) : eio((t - T_.take2) / .6), ret = t < T_.dn ? eio((t - T_.back1) / .6) : eio((t - T_.back2) / .6), w_ = t > T_.any ? 0 : go;
        share.visible = true; share.scale.setScalar(.65); share.position.set(lerp(-1.0, 1.15, w_), .57, .3);
        coins.forEach((c, i) => { const q = t > T_.any ? 1 : cl((ret - i * .05) / .75); c.visible = q > 0; c.position.set(lerp(2.0, -1.45 + i * .22, q), .06 + (t > T_.any ? .06 * sin(t * 5 + i) : .5 * sin(PI * q)), .35 + i * .02); });
      } else {
        share.visible = buy.visible = sell.visible = false; blank.forEach(o => o.visible = false); coins.forEach(c => c.visible = false);
        slabs.forEach((col, j) => col.forEach((o, i) => pop(o, (t - T_.C + .2 - i * .03 - j * .1) / .2))); pop(extra, (t - T_.three) / .35); extra.position.y = .46 + .08 * sin(t * 4);
      }
      if (t >= s.gst) coins.forEach(c => c.visible = false); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_;
    const tag = (str, p, c, z, q = 1) => k.tag(str, P(p), c, { z, k: q });
    if (t < T_.B) {
      const o1 = eio((t - T_.own) / .7), o2 = eio((t - T_.own2) / .7);
      if (t > T_.buy + .3 && !past('7@buy')) tag(past('3@costs') ? 'costs £10' : 'ticket 1', [-1.65, -2.05, .2], 'g', 56, cl((t - T_.buy - .3) / .3));
      if (t > T_.sell + .3 && !past('7@buy')) tag(past('4@£7') ? 'costs £7' : 'ticket 2', [1.65, -2.05, .2], 'w', 56, cl((t - T_.sell - .3) / .3));
      if (past('3@year') && !past('3@costs')) tag('1 year later', [0, .25, .3], 'w', 54, on('3@year', .3));
      if (past('7@buy') && !past(8)) { tag('yours', [-1.65, 1.95, .2], 'n', 50, on('7@buy', .3)); tag('£7', [-.02, -.6, .4], 'w', 50, cl((o2 - .7) / .3)); tag('£100', [-.02, 1.05, .4], 'w', 50, cl((o1 - .7) / .3)); tag(past('7@£107') ? 'you paid £107' : 'you pay...', [0, -1.87, .3], 'b', 66, on('7@ticket', .3)); }
      if (past(8)) { tag('yours', [-1.65, 1.95, .2], 'n', 50); tag('somebody else', [1.75, -1.87, .4], 'w', 46, on('8@somebody', .3)); if (past('8@£10') && t < T_.pay + 1.4) tag('£10 to you', [.1, .25, .7], 'g', 60, on('8@£10', .3)); tag(past('8@97') ? 'you paid £97' : past('8@£10') ? '£107 − £10' : 'you paid £107', [-1.65, -1.85, .5], past('8@97') ? 'g' : 'b', 62); }
    } else if (t < T_.C) {
      const a = cl((t - T_.B - .2) / .3), p = T_.price(t);
      tag('price', [-2.85, 2.2, .2], 'w', 46, a); tag('£' + Math.round(p), [-2.5 + .12, PY(p), .3], 'w', 52, a);
      tag('always £100', [.45, -.42, .4], 'g', past(10) ? 70 : 52, a);
      tag('you', [-1.0, 1.3, .3], 'n', 52, a); tag('them', [2.3, -1.35, .3], 'w', 52, a);
      if (t > T_.use && t < T_.dn) tag('they use theirs', [-.9, 1.95, .4], 'g', 50, cl((t - T_.use) / .3));
      if (t > T_.use2 && t < T_.any) tag('you use yours', [1.3, -1.7, .4], 'g', 50, cl((t - T_.use2) / .3));
      if (past('10@whatever') && !past(11)) tag('up or down', [-.8, 1.95, .4], 'w', 52, on('10@whatever', .3));
    } else {
      tag('you paid', [-1.35, 1.5, .4], 'w', 52, cl((t - T_.C - .2) / .3)); tag('£97', [-1.35, .92, .4], 'b', 76, cl((t - T_.C - .3) / .3));
      tag('you get', [1.35, 1.95, .4], 'w', 52, cl((t - T_.C - .5) / .3)); tag('£100', [1.35, 1.38, .4], 'n', 76, cl((t - T_.C - .6) / .3));
      if (t > T_.three) { tag('+£3', [1.35, .73, .6], 'g', 70, cl((t - T_.three) / .3)); }
      if (past('11@nothing')) tag('no risk', [0, -.6, .9], 'g', 66, on('11@nothing', .3));
    }
  },
});
}
export default F;
