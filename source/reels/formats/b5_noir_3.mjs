// Noir, seventh set: black and white with hard light, gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, N, rod, rng, shade, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, view, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.04, .04, .04], bgb: [.06, .06, .06], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a';
const SIGN = { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .112, lw: .78, ly: .4 };
// a flat face with words on it
const face = (w, h, bg, lines, res = 300) => texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [str, y, size, c = '#0a0a0a', font = 'InterX'] of lines) { g.fillStyle = c; g.font = `${H * size}px ${font}`; g.fillText(str, W / 2, H * y, W * .9); } }, 0, 0, 0, 0, { res, glow: 1 });
// a camera that looks at a point from D away, el degrees up and az degrees round
const cam = (when, at, D, el = 0, az = 0, fov = 34, d = 1.2) => { const e = el * PI / 180, a = az * PI / 180; return [when, [at[0] + D * cos(e) * sin(a), at[1] + D * sin(e), at[2] + D * cos(e) * cos(a)], at, fov, d]; };

// ------------------------------------------------------------------ 205 · nine different answers. A dinner table from above: couples are found and go home two at a time
const RX = 2.55, RZ = 1.9, seat = (i, m = 1) => { const a = PI / 2 + i * TAU / 10; return [RX * m * cos(a), RZ * m * sin(a)]; };
const PAIR = [[3, 6, 8, 0], [7, 2, 7, 1], [1, 8, 6, 2], [9, 4, 5, 3]];
F.QQ205 = lesson({
  skin: SK.noir, n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'quirky*.55', cy: [810, 930, 690], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@10', '', '10 people'], ['3@partner', 'never', 'your partner', 'g'], ['4@different', '9', 'different answers']],
  cast: { w: ['s1 h:bob/black t:apron/white/grey l:char f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, hold0: { w: 'dish' }, acts: { 13: 'w:flat+hold', 14: 'w:smug+hold' },
  work: [['7@8', 'the 9 answers: {g|0} to {g|8}'], ['8@So#2', '{g|8} and {g|0} are a couple'], ['10@7', '{g|7+1}, ', '10@6', '{g|6+2}, ', '10@5', '{g|5+3}'], ['11@4', 'only {g|4} is left over']], answer: ['12@4', 'your partner: 4'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the dining room: boards, a rug, the table with a cloth
    s.add(B(60, .2, 40, '#232323', 0, -1.5, 0), ...N(30, i => B(.05, .01, 40, '#101010', -22 + i * 1.55, -1.3, 0)), C(3.9, 3.9, .03, '#3b3b3b', 0, -1.29, 0, 60).sc(1.08, 1, .82));
    s.add(C(2.05, 2.15, .16, '#8d8d8d', 0, -.16, 0, 72).sc(1, 1, .74), T(2.06, .035, '#d6d4cc', 0, 0, 0, 96).rx(PI / 2).sc(1, .74, 1), C(.3, .55, 1.15, '#2a2a2a', 0, -1.3, 0, 20));
    // a candle stick in the middle
    s.add(G(C(.2, .26, .08, '#cfcdc5', 0, 0, 0, 24), C(.05, .07, .42, '#cfcdc5', 0, .06, 0, 12), C(.07, .07, .18, '#f4f2ea', 0, .48, 0, 12))); const flame = S(.09, GO + '!', 0, .76, 0, 2); s.add(flame);
    const men = N(10, i => { const [x, z] = seat(i), c = i === 0 ? '#d8d6ce' : i === 5 ? '#c4c2ba' : ['#6f6f6f', '#8a8a8a', '#575757', '#7c7c7c'][i % 4];
      const chair = G(C(.36, .36, .1, '#161616', 0, -.55, 0, 24), B(.66, .85, .08, '#161616', 0, -.55, .34), ...[-1, 1].map(q => B(.07, .75, .07, '#111111', q * .24, -1.3, 0))); chair.position.set(...[x * 1.04, 0, z * 1.04]); chair.rotation.y = Math.atan2(x, z); s.add(chair);
      const o = G(C(.2, .34, .62, c, 0, -.45, 0, 24), S(.25, '#eeece4', 0, .43, 0, 3), S(.26, i % 2 ? '#242424' : '#4a4a4a', 0, .49, -.04, 3).sc(1, .78, 1)); o.rotation.y = Math.atan2(-x, -z); s.add(o); return o; });
    N(10, i => { const [x, z] = seat(i, .6); s.add(C(.2, .2, .025, '#f4f2ea', x, .005, z, 30), T(.13, .008, '#777777', x, .032, z, 30).rx(PI / 2)); });
    // the kitchen end, off to the right: the sink, the plates, a window
    const K = G(B(6, 4.6, .2, '#333333', 0, -1.4, -1.1), B(1.5, 1.2, .06, '#c9c7bf', .9, 1.5, -.98), B(1.4, .06, .08, '#222222', .9, 2.08, -.94), B(.06, 1.2, .08, '#222222', .9, 1.5, -.94),
      B(3.6, 1.55, 1.1, '#4c4c4c', 0, -1.4, .55), B(3.75, .12, 1.25, '#bdbbb3', 0, .15, .55), B(1.3, .02, .8, '#151515', -.1, .28, .55), rod([-.55, .27, .05], [-.55, .95, .05], .05, '#e8e6de'), rod([-.55, .95, .05], [-.15, .95, .35], .05, '#e8e6de'),
      ...N(7, i => C(.34 - (i % 2) * .03, .34, .055, i % 2 ? '#d9d7cf' : '#f4f2ea', 1.2 + (i % 3) * .03, .27 + i * .065, .5, 30)), ...N(14, i => { const r = rng('foam' + i); return S(.07 + r() * .08, '#ffffff', -.55 + r() * .95, .31, .35 + r() * .45, 2); }));
    K.position.set(7.4, 0, -1.2); s.add(K);
    const bubbles = N(9, i => { const o = S(.045 + (i % 3) * .02, '#ffffff', 0, 0, 0, 2); s.add(o); return o; });
    const dish = G(C(.2, .2, .02, '#f4f2ea', 0, 0, 0, 30), T(.13, .008, '#666666', 0, .025, 0, 30).rx(PI / 2)); dish.rotation.x = PI / 2; s.prop('dish', G(dish), [0, .02, .08, 0, 0, 0, 1]);
    const k0 = intro(s, plate('ROLAND BERGER', 'Nine different answers #205', 3.6, 2.25, { ...SIGN, fz: .078 }), 0, 4.0, 3.4, { rx: -.6, up: 9 });
    const q0 = s.u[12].s - .5; s.q0 = q0;
    view(s, [k0, cam({ t: .95 }, [2.0, 0, 0], 21, 46, 10, 34, 1.3), cam({ t: 2.3 }, [0, 0, 0], 18.6, 52, 0, 34, 1.3), cam(5, [0, 0, 0], 19.6, 54, 0, 34, 1), cam('7+-.8', [0, .1, 0], 19.8, 54, 0, 34, 1), cam({ t: q0 }, [7.15, .75, -.8], 11.8, 9, -4, 34, .9)], .08);
    const T_ = s.T = { home: [w(9, 'home', -.15), w(10, '7', .7), w(10, '6', .7), w(10, '5', .7)] };
    s.sfx.push(...N(5, i => ({ n: 'thud', t: w(2, '4') + i * .28, g: .25 })), ...T_.home.map(t => ({ n: 'swoop', t, g: .35 })), { n: 'wrong', t: w(3, 'partner'), g: .3 }, { n: 'whoosh', t: q0, g: .4 }, { n: 'splash', t: q0 + .5, g: .35 });
    s.labA = t => 1 - cl((t - q0) / .2);
    return t => {
      flame.scale.set(1, 1.5 + .2 * sin(t * 11), 1);
      // you first, then the other couples two at a time
      const t2 = w(2, '4') - .2; men.forEach((o, i) => { const [x, z] = seat(i); let g = 0; const pr = PAIR.findIndex(p => p[0] === i || p[1] === i); const tin = pr < 0 ? 1.3 : t2 + pr * .3; const q = cl((t - tin) / .3);
        if (pr >= 0) g = eio((t - T_.home[pr]) / .8);
        o.visible = q > 0 && g < 1 && !(i === 5 && t > q0 + .1); const m = 1 + .75 * g; o.position.set(x * m, 1.4 * (1 - q) ** 2 + .12 * abs(sin(g * PI * 4)), z * m); o.scale.setScalar(Math.max(.01, 1 - g * g)); });
      bubbles.forEach((o, i) => { const q = (t * .35 + i / 9) % 1; o.position.set(6.85 + .5 * sin(i * 2.4) + .08 * sin(t * 2 + i), .5 + q * 1.4, -.55 + .1 * cos(i)); o.visible = q < .9; });
      const see = t > q0 - .05, p = s.P.w.root; p.visible = see; p.scale.setScalar(1.75); p.position.set(6.55, -1.3, -1.45); p.rotation.y = .1; };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, T_ = s.T, hp = i => { const [x, z] = seat(i); return P([x, .55, z]); }, num = i => { const [x, z] = seat(i); return P([x * 1.02, .98, z * 1.02]); };
    const hand = (a, b, c, q, wd = 9) => { const A = seat(a), B_ = seat(b); if (q <= 0) return; const pts = N(17, j => { const u = j / 16; return [lerp(A[0], B_[0], u), .45 + .55 * sin(PI * u), lerp(A[1], B_[1], u)]; }); k.path(pts, c, wd, { k: q }); };
    const you = num(0), her = num(5);
    if (t < s.wt(7) - .3 && t > s.wt(2, 'You')) { k.tag('you', [you[0], you[1] - 6], 'g', { k: cl((t - s.wt(2, 'You')) / .25), z: 46 }); if (t < s.wt(4, '9') - .2) k.tag('partner', her, 'g', { k: cl((t - s.wt(2, 'partner')) / .25), z: 46 }); }
    if (past('2@10') && !past(3)) k.tag('10 of you', P([0, 1.3, 0]), 'w', { k: on('2@10', .25), z: 56 });
    // a few handshakes, never your own partner
    if (past('3@shake') && !past(4)) { [[1, 4], [2, 8], [6, 9]].forEach((p, j) => hand(p[0], p[1], 'w', cl((t - at('3@shake') - j * .3) / .4))); if (past('3@nobody')) { hand(0, 5, 'g', on('3@nobody', .5)); const c = P([0, 1.0, 0]); k.cross(c[0], c[1], 54, 'w', cl((t - at('3@partner')) / .35), 16); } }
    // nine people to ask
    const asking = past('4@9') && t < s.wt(7) - .2; if (asking) N(9, j => { const i = j + 1, p = num(i); k.disc('?', p[0], p[1], 40, i === 5 ? 'g' : 'w', { k: cl((t - at('4@9') - j * .08) / .25) }); });
    if (past('4@different') && !past(5)) k.tag('all different', P([0, 1.2, 0]), 'g', { k: on('4@different', .25), z: 56 });
    if (past(5) && !past(6)) k.tag('partner shook ?', [her[0], her[1] - 82], 'g', { k: on(5, .3), z: 46 });
    if (t < s.wt(7) - .2) return;
    // the nine answers: a row at the top, each one flies down to whoever said it
    const RY = 392, rx = n => 108 + n * 108, home = T_.home;
    const fly = [null, null, null, null, null, null, null, null, null]; const sit = (n, i, when) => fly[n] = [i, when];
    sit(8, 3, k.at('8@8')); sit(0, 6, k.at('8@0')); sit(7, 7, k.at('10@7')); sit(1, 2, k.at('10@1')); sit(6, 1, k.at('10@6')); sit(2, 8, k.at('10@2')); sit(5, 9, k.at('10@5')); sit(3, 4, k.at('10@3')); sit(4, 5, k.at('11@4'));
    const less = t > k.at('9@take') && t < s.wt(10) - .15;
    // couples that have been found are joined
    PAIR.forEach(([a, b], j) => { const t0 = fly[PAIR[j][3]][1]; if (t > t0 + .3 && t < home[j] + .5) hand(a, b, 'g', cl((t - t0 - .3) / .3), 16); });
    // the one who said 8
    if (past('8@shook') && t < home[0]) { [0, 1, 2, 4, 5, 7, 8, 9].forEach((i, j) => { const q = cl((t - at('8@shook') - j * .09) / .35); hand(3, i, 'w', q, 6); if (past('8@least')) { const p = hp(i); k.disc('+1', p[0], p[1] + 22, 30, 'g', { k: cl((t - at('8@least') - j * .05) / .25) }); } }); }
    if (past('9@take') && t < s.wt(10) - .15) [0, 1, 2, 4, 5, 7, 8, 9].forEach((i, j) => { if (i === 6) return; const p = hp(i); k.disc('−1', p[0], p[1] + 22, 30, 'w', { k: cl((t - at('9@take') - j * .05) / .25) }); });
    if (past('12@4')) [3, 7, 1, 9].forEach((i, j) => hand(5, i, 'g', cl((t - at('12@4') - j * .12) / .35), 11));
    N(9, n => { const [i, t0] = fly[n], q = eio((t - t0 + .15) / .45), born = cl((t - s.wt(7) - .1 - (n > 0 ? lerp(0, k.at('7@8#2') - s.wt(7), n / 8) : 0)) / .25); const p = num(i), x = lerp(rx(n), p[0], q), y = lerp(RY, p[1], q);
      let str = String(n); if (less && q <= 0 && n >= 1 && n <= 7) str = String(n - 1); const big = n === 4 && past('12@4');
      k.disc(str, x, y, big ? 66 : lerp(44, 40, q), n === 4 && q > .5 ? 'g' : (n === 8 || n === 0) && past('8@8') ? 'g' : 'w', { k: born }); });
    if (past('9@0') && less) k.tag('now 0 to 6', P([0, 1.25, 0]), 'g', { k: on('9@0', .25), z: 54 });
    if (past('11@one') && !past(12)) k.tag('partner', [her[0], her[1] + 82], 'g', { k: on('11@one', .25), z: 46 });
    if (past('12@4')) k.tag('partner', [her[0], her[1] + 106], 'g', { k: on('12@4', .25), z: 46 });
    k.tag('you', [you[0], you[1] - 4], 'w', { k: past('11@one') ? on('11@one', .25) : 0, z: 44 });
  },
});

// ------------------------------------------------------------------ 259 · settling up. A pavement at night after the game: winners up on the step, losers below, a car at the side
const CX = [-1.65, 0, 1.65], WY = 1.75, WZ = -1.1, LZ = .5, WIN = ['£30', '£10', '£15'], LOSE = ['£20', '£20', '£15'];
const car = () => G(R(3.3, .62, 1.3, '#8c8c8c', 0, .28, 0, .2), poly([[-.95, 0], [1.15, 0], [.72, .62], [-.55, .62]], 1.18, '#8c8c8c', 0, .88, 0), ...[[-.4, -.83], [.18, .2]].map(([a]) => B(.56, .38, 1.22, '#17171a', a + .12, .98, 0)), ...[-1, 1].map(q => G(C(.36, .36, 1.42, '#0c0c0c', 0, 0, -.71, 30).rx(PI / 2), C(.16, .16, 1.46, '#d9d7cf', 0, 0, -.73, 20).rx(PI / 2)).at(q * 1.08, .34, 0)), B(.06, .16, .3, '#ffffff!', -1.66, .62, .35), B(.06, .14, .24, GO + '!', 1.66, .62, .4));
F.QQ259 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Mental maths'], mood: 'stage', look: LOOK, post: noir, music: 'lofi*.6', cy: [830, 920, 630], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@3', '3', 'won, 3 lost'], ['4@fewest', '', 'fewest payments', 'g']],
  cast: { a: ['s1 h:slick/black t:suit/grey/white/black l:char f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], b: ['s2 h:bun/black t:shirt/white l:char f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], c: ['s1 h:crop/grey t:turtle/grey l:char f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }],
    d: ['s2 h:curly/black t:shirt/grey l:char f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], g: ['s1 h:crop/black t:hoodie/white l:char f:black hat:cap/black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], f: ['s2 h:long/black t:suit/char/white/black l:char f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 2: 'a:happy+cheer@won, b:happy+cheer@won, c:happy+cheer@won, d:sad+rest@lost, g:sad+rest@lost, f:sad+rest@lost', 6: 'a:happy+rest, b:happy+rest, c:happy+rest', 13: 'g:worry+thumbs', 14: 'g:cringe+shrug' },
  work: [['7@5', 'all 6 together: 5 payments'], ['9@takes', '£15 pays £15: {g|1} payment'], ['10@3', 'the other 4: {g|3} payments'], ['11@1', '1 + 3 = {g|4}']], answer: ['12@4', '4 payments'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .2, 30, '#2b2b2b', 0, -.2, 0), ...N(16, i => B(.04, .005, 8, '#141414', -12 + i * 1.6, 0, 1)));
    // the step the winners stand on, and the card room behind it
    s.add(B(5.3, WY, 1.2, '#454545', 0, 0, WZ - .15), B(5.45, .08, 1.3, '#a9a79f', 0, WY - .07, WZ - .15), B(24, 9, .2, '#262626', 0, 0, -2.4), ...N(22, i => B(24, .03, .02, '#171717', 0, .5 + i * .38, -2.29)));
    s.add(G(B(2.5, .62, .1, '#0c0c0c', 0, 0, 0), face(2.4, .54, '#0c0c0c', [['CARD ROOM', .55, .56, '#ffc02e', 'Type']]).at(0, .31, .06)).at(0, 4.35, -2.2));
    const motor = car(); motor.position.set(5.5, 0, -.6); s.add(motor, G(C(.07, .09, 4.6, '#161616', 0, 0, 0, 12), B(.7, .12, .3, '#161616', -.3, 4.55, 0), B(.45, .05, .22, '#ffffff!', -.4, 4.5, 0)).at(7.7, 0, -1.2));
    const k0 = intro(s, plate('MAVEN SECURITIES', 'Settling up #259', 3.6, 2.25, { ...SIGN, fz: .09 }), 0, 3.4, 4.4, { rx: -.25, up: 9 });
    const q0 = s.q0 = s.u[12].s - .5;
    view(s, [k0, cam({ t: .95 }, [2.2, 1.6, 0], 20, 14, 14, 34, 1.3), cam({ t: 2.4 }, [0, 1.75, -.3], 17.2, 11, 0, 34, 1.3), cam(4, [0, 1.75, -.3], 17.6, 11, 0, 34, 1), cam({ t: s.u[4].s - .82 }, [0, 1.75, -.3], 18.2, 11, 0, 34, 1), cam({ t: q0 }, [4.6, 1.15, 0], 11.5, 7, -8, 34, .9)], .08);
    s.sfx.push({ n: 'coin', t: w(3, '£30'), g: .3 }, { n: 'coin', t: w(3, '£20'), g: .3 }, ...N(5, i => ({ n: 'swish', t: w(7, '5') - .8 + i * .2, g: .18 })), { n: 'coin', t: w(9, 'takes'), g: .5 }, { n: 'coin', t: w(10, '3'), g: .5 }, { n: 'whoosh', t: q0, g: .4 });
    s.labA = t => 1 - cl((t - q0) / .2);
    return t => {
      ['a', 'b', 'c'].forEach((n, i) => { const p = s.P[n].root; p.visible = true; p.scale.setScalar(.85); p.position.set(CX[i], WY, WZ); });
      ['d', 'g', 'f'].forEach((n, i) => { const p = s.P[n].root; p.visible = true; const m = n === 'g' ? eio((t - q0) / .7) : 0; p.scale.setScalar(.85 + .25 * m); p.position.set(lerp(CX[i], 3.85, m), .1 * abs(sin(m * PI * 4)), lerp(LZ, 1.0, m)); p.rotation.y = -.12 * m; });
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k;
    const wp = i => P([CX[i], WY + 1.72, WZ]), lp = i => P([CX[i], .46, LZ + .4]);
    const from = i => P([CX[i], 1.5, LZ]), to = i => P([CX[i], WY + .42, WZ + .5]);
    // who has what
    [0, 2, 1].forEach((i, j) => { if (past('3@' + WIN[i])) { const p = wp(i); k.tag('+' + WIN[i], p, 'g', { k: cl((t - at('3@' + WIN[i])) / .25), z: 56 }); } });
    const owe = ['3@£20', '3@£20#2', '3@£15#2']; [0, 1, 2].forEach(i => { if (past(owe[i])) k.tag('−' + LOSE[i], lp(i), 'w', { k: on(owe[i], .25), z: 56 }); });
    if (past('2@won') && !past(3)) { k.tag('won', P([0, WY + 1.95, WZ]), 'g', { k: on('2@won', .25), z: 60 }); if (past('2@lost')) k.tag('lost', P([0, .5, LZ + .4]), 'w', { k: on('2@lost', .25), z: 60 }); }
    if (past('4@fewest') && !past(6)) { const q = 'how few?'; k.tag(q, P([0, 1.65, 0]), 'g', { k: on('4@fewest', .25), z: 54 }); }
    const pay = (l, w_, str, q, c = 'w', m = .5, wd = 10) => { if (q <= 0) return; const a = from(l), b = to(w_); k.arrow(a[0], a[1], b[0], b[1], c, wd, { k: q }); if (str) k.tag(str, [lerp(a[0], b[0], m), lerp(a[1], b[1], m)], c, { k: cl(q * 2 - 1), z: 42 }); };
    const box = (idx, c, q, pad = 0) => { for (const [l, w_] of idx) { if (w_ !== null) { const a = wp(w_); k.pts([[a[0] - 135, a[1] - 52], [a[0] + 135, a[1] - 52], [a[0] + 135, a[1] + 52], [a[0] - 135, a[1] + 52]], c, 9, { close: 1, a: q }); } if (l !== null) { const b = lp(l); k.pts([[b[0] - 135, b[1] - 52], [b[0] + 135, b[1] - 52], [b[0] + 135, b[1] + 52], [b[0] - 135, b[1] + 52]], c, 9, { close: 1, a: q }); } } };
    // one fewer payment than people
    if (past('6@group') && t < s.wt(7)) { N(6, j => { const p = j < 3 ? P([CX[j], WY + 1.2, WZ + .5]) : P([CX[j - 3], 1.0, LZ + .5]); k.disc(String(j + 1), p[0], p[1], 36, 'w', { k: cl((t - at('6@group') - j * .12) / .25) }); }); if (past('6@1')) k.tag('6 people: 5 payments', P([0, 1.75, 0]), 'g', { k: on('6@1', .25), z: 52 }); }
    // all six as one lot
    if (past(7) && t < s.wt(8)) { const a = at('7@5') - .8; [[0, 0, '£20', .5], [1, 0, '£10', .66], [1, 2, '£10', .66], [2, 2, '£5', .4], [2, 1, '£10', .32]].forEach(([l, w_, str, m], j) => pay(l, w_, str, cl((t - a - j * .2) / .35), 'w', m)); if (past('7@5')) k.tag('5 payments', [540, 385], 'w', { k: on('7@5', .25), z: 54 }); }
    if (past('8@split') && !past(9)) { box([[2, 2]], 'g', on('8@split', .3)); box([[0, 0], [1, 1]], 'w', on('8@2', .3)); if (past('8@save')) k.tag('2 groups: save 1', P([0, 1.7, 0]), 'g', { k: on('8@save', .25), z: 52 }); }
    // the pair
    if (past(9)) { const q = cl((t - at('9@owes')) / .25); if (t < s.wt(10)) box([[2, null]], 'g', q); if (past('9@needs') && t < s.wt(10)) box([[null, 2]], 'g', on('9@needs', .25)); pay(2, 2, '£15', cl((t - at('9@group')) / .5), 'g', .5, 13); }
    if (past('10@4')) { if (t < at('10@3')) box([[0, 0], [1, 1]], 'w', on('10@4', .25)); const a = at('10@work'); [[0, 0, '£20', .5], [1, 0, '£10', .68], [1, 1, '£10', .4]].forEach(([l, w_, str, m], j) => pay(l, w_, str, cl((t - a - j * .35) / .4), 'w', m, 11)); }
    if (past('11@1') && !past(13)) { const c = (l, w_) => { const a = from(l), b = to(w_); return [lerp(a[0], b[0], .15), lerp(a[1], b[1], .15)]; }; [[2, 2], [0, 0], [1, 0], [1, 1]].forEach(([l, w_], j) => { const p = c(l, w_), t0 = j ? at('11@3') + (j - 1) * .15 : at('11@1'); k.disc(String(j + 1), p[0] + (j === 2 ? 34 : 0), p[1], 32, 'g', { k: cl((t - t0) / .25) }); }); }
  },
});

// ------------------------------------------------------------------ 304 · seven cases. A detective's office: the files stand in a rack on her desk, four days hang on the wall above
const CASES = [[4, 6], [2, 59], [1, 29], [1, 58], [4, 41], [4, 10], [1, 7]];
const FW = 1.16, FH = 1.0, SX = i => -1.95 + i * 1.3, slot = d => [SX(d - 1), 2.95], HOMEF = i => i < 4 ? [SX(i), 1.38] : [SX(i - 4), .16];
const file = (pay, days, gold) => { const bg = gold ? GO : '#e4e2da'; return G(B(FW, FH, .05, gold ? '#8f6512' : '#8a8a8a', 0, -FH / 2, -.03), B(.46, .14, .05, gold ? '#8f6512' : '#8a8a8a', -.3, FH / 2 - .02, -.03), face(FW - .06, FH - .06, bg, [['£' + pay, .36, .46], [days + (days > 1 ? ' days' : ' day'), .78, .25, '#0a0a0a', 'Type']], 320).at(0, 0, .024)); };
F.QQ304 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Logic games', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [830, 900, 646], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@7', '', '7 cases'], ['2@day', 'each:', '1 day'], ['3@nothing', 'late:', '£0', 'g']],
  cast: { b: ['s2 h:quiff/black t:shirt/white l:char f:black mo:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'b:smug+point', 14: 'b:grin+rest' },
  work: [['6@4', '4 days, so only 4 cases'], ['7@most', 'best pay first, ', '8@late', 'as late as it can'], ['9@£58', '£58 on day 1, ', '9@£41', '£41 on day 4'], ['10@throw', '£29: no room. ', '11@£10', '£10 on day 3']], answer: ['12@£168', 'she can make £168'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, .2, 30, '#161616', 0, -2.9, 0), B(30, 14, .2, '#343434', 0, -2.9, -1.3), ...N(24, i => B(.04, 14, .02, '#2a2a2a', -14 + i * 1.2, -2.9, -1.19)));
    // the desk and the two shelves of the rack
    s.add(B(6.2, .16, 2.0, '#6a6a6a', 0, -.7, .1), ...[-1, 1].map(q => B(.3, 2.1, 1.6, '#3a3a3a', q * 2.8, -2.8, 0)), B(5.4, .09, .42, '#8a8a8a', 0, -.45, 0), B(5.4, .09, .42, '#8a8a8a', 0, .77, -.15), ...[-1, 1].map(q => B(.1, 1.9, .1, '#555555', q * 2.68, -.56, -.3)));
    // her things
    s.add(G(C(.62, .62, .05, '#8a8a8a', 0, 0, 0, 30), C(.3, .38, .36, '#8a8a8a', 0, .04, 0, 30), C(.385, .39, .1, '#141414', 0, .08, 0, 30)).at(-2.2, -.52, .8), G(T(.26, .035, '#d9d7cf', 0, 0, 0, 30).rx(PI / 2), B(.6, .06, .09, '#222222', .56, -.03, 0)).at(.3, -.48, .85).ry(-.4), C(.19, .17, .4, '#e8e6de', 2.3, -.54, .7, 24));
    // the calendar: four days
    N(4, i => { const [x, y] = slot(i + 1); s.add(G(B(FW + .08, FH + .5, .05, '#141414', 0, -FH / 2 - .04, -.12), face(FW + .02, .34, '#f4f2ea', [['DAY ' + (i + 1), .55, .72]], 300).at(0, FH / 2 + .22, -.06), Q(FW, FH, '#4c4c4c', 0, 0, -.065), S(.05, '#d9d7cf', 0, FH / 2 + .5, -.05, 1)).at(x, y, 0)); });
    const files = CASES.map(([d, p], i) => { const a = file(p, d, false), b = file(p, d, true), o = G(a, b); s.add(o); return { o, a, b }; });
    const bin = G(C(.42, .34, .72, '#5c5c5c', 0, 0, 0, 28), T(.42, .035, '#d9d7cf', 0, .72, 0, 30).rx(PI / 2), C(.39, .39, .02, '#0a0a0a', 0, .71, 0, 28)); bin.position.set(SX(3), -.36, .05); s.add(bin);
    // the door, off to the right, with light behind it
    const DX = 6.4; s.add(B(2.3, 4.6, .08, '#d9d7cf!', DX, -2.8, -1.16), B(.16, 4.75, .2, '#0c0c0c', DX - 1.22, -2.8, -1.05), B(.16, 4.75, .2, '#0c0c0c', DX + 1.22, -2.8, -1.05), B(2.6, .16, .2, '#0c0c0c', DX, 1.85, -1.05));
    const door = G(B(2.24, 4.55, .08, '#5c5c5c', 1.12, -2.8, 0), B(1.6, 1.5, .03, '#bdbbb3', 1.12, -.1, .06), face(1.5, .4, '#bdbbb3', [['DETECTIVE', .55, .7, '#0a0a0a', 'Type']]).at(1.12, .65, .09), S(.09, GO, 1.95, -.55, .1, 2)); door.position.set(DX - 1.12, 0, -.95); s.add(door);
    const lamp = G(C(.03, .03, 3, '#1a1a1a', 0, .4, 0, 8), C(.14, .7, .45, '#4a4a4a', 0, 0, 0, 30), C(.64, .64, .03, '#ffffff!', 0, -.01, 0, 30)); lamp.position.set(-3.6, 3.6, -.6); s.add(lamp);
    const k0 = intro(s, plate('ACCENTURE', 'Seven cases #304', 3.6, 2.25, SIGN), 0, 2.6, 4.4, { rx: -.2, up: 9 });
    const q0 = s.q0 = s.u[12].s - .5;
    view(s, [k0, cam({ t: .95 }, [2.6, .8, 0], 20, 10, -16, 34, 1.3), cam({ t: 2.4 }, [0, 1.45, 0], 17.2, 7, 0, 34, 1.3), cam(4, [0, 1.45, 0], 17.4, 7, 0, 34, 1), cam({ t: s.u[4].s - .82 }, [0, 1.45, 0], 18, 7, 0, 34, 1), cam({ t: q0 }, [6.1, .35, -.8], 10.5, 5, -10, 34, .9)], .08);
    // when each file moves
    const M = s.T = { m: { 1: [w(8, 'put'), 2], 3: [w(9, 'day'), 1], 4: [w(9, 'wait'), 4], 5: [w(11, 'goes'), 3] }, bin: w(10, 'throw') - .05 };
    s.sfx.push(...N(7, i => ({ n: 'paper', t: 1.9 + i * .2, g: .3 })), ...Object.values(M.m).map(m => ({ n: 'swish', t: m[0], g: .35 })), { n: 'paper', t: M.bin, g: .5 }, { n: 'thud', t: M.bin + .7, g: .3 }, { n: 'creak', t: q0 + .15, g: .5 });
    s.labA = t => 1 - cl((t - q0) / .2);
    const t2 = w(2, '7') - .3;
    return t => {
      files.forEach(({ o, a, b }, i) => { const [hx, hy] = HOMEF(i), q = cl((t - t2 - i * .14) / .3); let x = hx, y = hy + 2.5 * (1 - q) ** 2, z = 0, sc = 1, gold = false; const m = M.m[i];
        if (m) { const e = eio((t - m[0]) / .7), [sx, sy] = slot(m[1]); x = lerp(x, sx, e); y = lerp(y, sy, e); z = .8 * sin(PI * e); gold = t > m[0] - .05; }
        if (i === 1 && t > w(7, '£59') - .1) gold = true;
        if (i === 2) { const e = cl((t - M.bin) / .75); x = lerp(x, SX(3), e); y = lerp(y, .2, ei(e)) + 1.1 * sin(PI * e); z = .5 * sin(PI * e); sc = 1 - .65 * e; o.rotation.z = -5 * e; if (e >= 1) q > 0 && (sc = .001); }
        o.visible = q > 0 && sc > .01; a.visible = !gold; b.visible = gold; o.position.set(x, y, z); o.scale.setScalar(Math.max(.001, sc)); });
      door.rotation.y = -1.9 * eio((t - q0 - .1) / .5);
      const see = t > q0 - .05, p = s.P.b.root; p.visible = see; p.scale.setScalar(1.9); p.position.set(lerp(DX + 1.2, DX - .15, eo((t - q0 - .3) / .5)), -2.45, -1.0); p.rotation.set(0, -.1, .07 * eo((t - q0 - .5) / .5)); };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, M = s.T, F_ = (x, y, z = .05) => P([x, y, z]);
    const frame = (x, y, c, q, wd = FW, ht = FH, lw = 11) => { if (q <= 0) return; const a = F_(x - wd / 2 - .04, y + ht / 2 + .04), b = F_(x + wd / 2 + .04, y - ht / 2 - .04); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], c, lw, { close: 1, a: q }); };
    if (past('2@day') && !past(3)) N(7, i => { const [x, y] = HOMEF(i), p = F_(x, y - .2); k.tag('1 day', p, 'g', { k: cl((t - at('2@day') - i * .05) / .25), z: 40 }); });
    if (past('3@late') && !past(4)) { const p = F_(...HOMEF(2)); k.cross(p[0], p[1], 66, 'w', cl((t - at('3@late')) / .3), 18); if (past('3@nothing')) k.tag('late: £0', [p[0], p[1] + 120], 'g', { k: on('3@nothing', .25), z: 46 }); }
    if (past('4@most') && !past(6)) { const p = F_(SX(3), .25); k.tag('£ ?', p, 'g', { k: on('4@most', .3), z: 60 }); }
    if (past('6@4') && !past(7)) N(4, i => { const [x, y] = slot(i + 1); frame(x, y, 'g', cl((t - at('6@4') - i * .12) / .25)); });
    if (past('6@only') && !past(7)) k.tag('only 4 of the 7', F_(0, 2.05, .3), 'g', { k: on('6@only', .25), z: 52 });
    if (past('7@urgent') && t < at('7@Start')) for (const i of [2, 3, 6]) { const p = F_(...HOMEF(i)); k.cross(p[0], p[1], 56, 'w', cl((t - at('7@urgent')) / .3), 14); }
    if (past('7@£59') && t < M.m[1][0]) { frame(...HOMEF(1), 'w', on('7@£59', .25)); const p = F_(...HOMEF(1)); k.tag('pays most', [p[0], p[1] - 125], 'g', { k: on('7@£59', .25), z: 46 }); }
    if (past('8@day') && !past(10)) { frame(...slot(2), 'w', on('8@day', .25)); }
    if (past('8@free') && t < M.m[3][0] + .5) { frame(...slot(1), 'g', on('8@free', .25)); k.tag('free', F_(...slot(1)), 'g', { k: on('8@free', .25) * (1 - cl((t - M.m[3][0]) / .2)), z: 52 }); }
    if (past('10@today') && t < M.m[5][0]) { if (past('10@taken')) { frame(...slot(1), 'w', on('10@taken', .2)); k.tag('taken', F_(slot(1)[0], slot(1)[1] - .78), 'w', { k: on('10@taken', .2), z: 46 }); } if (t < M.bin) { frame(...HOMEF(2), 'w', on('10@today', .25)); } }
    if (past('10@throw')) { const p = F_(SX(3), -.05, .5); k.tag('£29', p, 'w', { k: cl((t - M.bin - .7) / .25), z: 40 }); }
    if (past(12)) { [[1, 58], [2, 59], [3, 10], [4, 41]].forEach(([d], i) => frame(...slot(d), 'g', cl((t - at(12) - i * .12) / .25))); if (past('12@£168')) k.tag('58 + 59 + 10 + 41 = 168', F_(0, 2.05, .3), 'g', { k: on('12@£168', .25), z: 52 }); }
  },
});
export default F;
