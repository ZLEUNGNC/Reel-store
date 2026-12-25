// Noir: black and white with hard light, gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, rod, THREE } from '../../core/base2.mjs'; import { lesson, view, intro, plate, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs'; import { GAME } from '../styles/noir3d.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.05, .05, .05], bgb: [.08, .08, .08], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const WH = '#f4f2ea', GO = '#e9ae2a';
// ------------------------------------------------------------------ 201 · round table. Gold coins are yours, white ones are his
const TR = 1, CR = .14, TY = .5; const coin = his => his ? G(C(CR, CR, .04, '#e8e8e8', 0, 0, 0, 32), T(CR * .78, .01, '#555555', 0, .041, 0, 32).rx(PI / 2), C(CR * .3, CR * .3, .006, '#555555', 0, .04, 0, 20)) : G(C(CR, CR, .04, GO, 0, 0, 0, 32), T(CR * .78, .01, '#8f6512', 0, .041, 0, 32).rx(PI / 2), C(CR * .3, CR * .3, .006, '#8f6512', 0, .04, 0, 20));
F.QQ201 = lesson({
  skin: SK.noir, n: 13, ask: 5, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.65', cy: [800, 930, 636], y0: 984,
  facts: [['3@overlap', 'no', 'overlapping'], ['3@hang', 'no', 'hanging off'], ['4@loses', 'no room:', 'you lose', 'g']],
  work: [['7@first', 'go first, in the exact middle'], ['8@copy', 'then copy him, straight opposite'], ['9@room', 'room for his = room for {g|yours}'], ['10@he', 'so he runs out of room first']], answer: ['10@before', 'you always win'],
  set(s) {
    const L = (n, w, o = 0) => s.wt(n, w) + o; s.add(B(40, .2, 30, '#2a2a2a', 0, -.7, 0)); const wood = (w, d) => G();
    const tab = G(C(TR, TR, .1, '#5c5c5c', 0, TY - .1, 0, 72), T(TR, .035, '#c8c8c8', 0, TY - .05, 0, 80).rx(PI / 2), C(.12, .3, 1.0, '#3a3a3a', 0, -.6, 0, 24)); s.add(tab); const sq = G(R(2, .1, 2, '#5c5c5c', 0, TY - .1, 0, .02), ...[-1, 1].flatMap(q => [B(.05, .09, 2.05, '#c8c8c8', q, TY - .1, 0), B(2.05, .09, .05, '#c8c8c8', 0, TY - .1, q)])); s.add(sq);
    const k0 = intro(s, plate('BARCLAYS', 'Round table #201', 2.6, 1.6, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .118, lw: .8, ly: .4 }), 0, 4.4, 4, { rx: -.5, up: 7 });
    const cs = GAME.map((p, i) => { const o = coin(i % 2 === 1); s.add(o); return o; }), ex = [coin(1), coin(1)]; ex.forEach(o => s.add(o)); const n = GAME.length;
    // first a few ordinary turns, then a full table, then the real game
    const d0 = L(2, 'turns'), tf = L(4, 'no') - .2, tc = L(5) - .1; s.D = [[-.38, -.3, 0], [.42, .1, 1], [-.12, .52, 0]].map(([x, z, h], i) => [x, z, h, d0 + i * .55]); const dem = s.D.map(d => { const o = coin(d[2]); s.add(o); return o; }); s.w = { ov: L(3, 'overlap', -.1), hg: L(3, 'hang', -.1), tf, tc };
    const tm = [L(7, 'middle', -.1), L(8, 'puts', .1), L(8, 'opposite', -.2), L(9, 'room', -.1), L(9, 'yours', -.35)], r0 = L(10) - .1, r1 = L(10, 'room') + .1; for (let i = tm.length; i < n; i++) tm.push(lerp(r0, r1, (i - 4) / Math.max(1, n - 5))); s.tm = tm; s.n = n; s.sfx.push(...tm.map((t, i) => ({ n: 'coin', t: t + .14, g: i < 5 ? .6 : .2 })), ...s.D.map(d => ({ n: 'coin', t: d[3] + .14, g: .5 })), { n: 'wrong', t: s.w.ov + .3, g: .3 }, { n: 'wrong', t: s.w.hg + .3, g: .3 }); s.sq = L(11, 'square') - .2; const sqc = [[0, 0], [.6, -.5], [-.6, .5], [-.7, -.62], [.7, .62], [.1, .72], [-.1, -.72], [.74, .06], [-.74, -.06], [.36, .3], [-.36, -.3], [-.3, .74], [.3, -.74]].map(([x, z], i) => { const o = coin(i % 2 === 1); o.position.set(x, TY, z); s.add(o); return o; }); s.sqc = sqc;
    view(s, [k0, [{ t: .95 }, [0, 6.4, 3.0], [0, TY, .04], 34, 1.9], [5, [0, 7.0, 3.3], [0, TY, .04], 34, 1], ['7+-.8', [0, 8.7, 3.8], [0, TY, .03], 34, 1.1]], .12);
    return t => { const drop = (o, x, z, t0, y = 0) => { const q = (t - t0) / .22; o.visible = q > 0; o.position.set(x, TY + y + .8 * (1 - cl(q)) ** 2, z); o.rotation.set(0, 0, 0); }; const onsq = t > s.sq; tab.visible = !onsq; sq.visible = onsq; sqc.forEach((o, i) => o.visible = t > s.sq + .15 + i * .07);
      dem.forEach((o, i) => { drop(o, s.D[i][0], s.D[i][1], s.D[i][3]); if (t > tf) o.visible = false; }); cs.forEach((o, i) => { if (t < s.wt(7)) { const q = (t - tf - i * .02) / .2; o.visible = q > 0 && t < tc + .5; o.position.set(GAME[i][0], TY + .7 * (1 - cl(q)) ** 2, GAME[i][1]); const a = cl((t - tc) / .4); if (a > 0) o.position.y += 0; o.scale.setScalar(Math.max(.01, 1 - a)); } else { o.scale.setScalar(1); drop(o, GAME[i][0], GAME[i][1], tm[i]); if (onsq) o.visible = false; } });
      ex.forEach(o => o.visible = false); if (t > s.w.ov && t < tf) { drop(ex[0], -.24, -.13, s.w.ov, .04); ex[0].rotation.z = .1; if (t > s.w.hg) drop(ex[1], .93, .34, s.w.hg); } };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, w = s.w, p3 = (a, y = TY + .05) => [a[0], y, a[1]]; const c = P([0, TY + .05, 0]);
    if (t > s.D[0][3] + .3 && t < w.tf) { k.tag('you', p3(s.D[0]), 'g', { k: cl((t - s.D[0][3] - .3) / .25), dy: -84, z: 40 }); k.tag('him', p3(s.D[1]), 'w', { k: cl((t - s.D[1][3] - .3) / .25), dy: -84, z: 40 }); }
    if (t > w.ov + .25 && t < w.tf) { const p = P([-.24, TY + .1, -.13]); k.cross(p[0], p[1], 40, 'w', cl((t - w.ov - .25) / .3), 13); } if (t > w.hg + .25 && t < w.tf) { const p = P([.93, TY + .05, .34]); k.cross(p[0], p[1], 40, 'w', cl((t - w.hg - .25) / .3), 13); }
    if (t > w.tf + .9 && t < w.tc) k.tag('no room left', c, 'w', { k: cl((t - w.tf - .9) / .3), z: 54 });
    if (past('7@middle') && t < s.sq) { const q = eio(on('7@middle', .6)); for (const [a, b] of [[[-1, 0], [1, 0]], [[0, -1], [0, 1]]]) { k.line([a[0] * .97, TY + .05, a[1] * .97], [a[0] * .17, TY + .05, a[1] * .17], 's', 4, { dash: [3, 13], casing: null, k: q }); k.line([b[0] * .97, TY + .05, b[1] * .97], [b[0] * .17, TY + .05, b[1] * .17], 's', 4, { dash: [3, 13], casing: null, k: q }); } }
    // his coin, a line through the middle, your coin. The first pair keeps its labels
    const pair = (i, lab) => { const a = GAME[i], b = GAME[i + 1], q = cl((t - s.tm[i + 1] + .45) / .4); if (q <= 0) return; k.line(p3(a), p3(b), 'g', 6, { k: q, dash: [16, 12] }); if (lab) { const m1 = [a[0] / 2, a[1] / 2], m2 = [b[0] / 2, b[1] / 2]; k.tag('same', p3(m1), 'g', { k: cl((t - at('8@same')) / .3), z: 32 }); k.tag('same', p3(m2), 'g', { k: cl((t - at('8@same') - .15) / .3), z: 32 }); } };
    if (t < s.sq && past('8@puts')) { pair(1, 1); k.tag('him', p3(GAME[1]), 'w', { k: cl((t - s.tm[1] - .25) / .25), dy: -80, z: 40 }); k.tag('you', p3(GAME[2]), 'g', { k: cl((t - s.tm[2] - .25) / .25), dy: 80, z: 40 }); if (past('9@room')) pair(3); }
    if (past('10@before') && t < s.sq) k.tag('no room for him', c, 'w', { k: on('10@before', .3), z: 46, dy: -4, a: 0 });
  },
});
// ------------------------------------------------------------------ 409 · five partners. One padlock for every pair, in the middle of the line that joins them
const RP = 1.36, WHO5 = 'ABCDE', AT = N(5, i => { const a = -PI / 2 + i * TAU / 5; return [RP * cos(a), RP * sin(a)]; }), PAIRS = [[0, 1], [1, 2], [0, 2], [2, 3], [3, 4], [4, 0], [0, 3], [1, 3], [1, 4], [2, 4]], FR = PAIRS.map(([a, b]) => a === 1 && b === 2 ? .3 : a === 3 && b === 4 ? .7 : .5), MID = PAIRS.map(([a, b], i) => [lerp(AT[a][0], AT[b][0], FR[i]), lerp(AT[a][1], AT[b][1], FR[i])]);
const lock = () => { const o = G(R(.2, .17, .09, GO, 0, 0, 0, .025), T(.062, .02, '#f1c65a', 0, .185, 0, 20).sc(1, 1.15, 1), C(.02, .02, .02, '#241a06', 0, 0, 0, 12).rx(PI / 2).at(0, .1, .045), B(.014, .05, .01, '#241a06', 0, .045, .046)); return o; }, key3 = () => { const o = G(T(.05, .016, GO, 0, 0, 0, 18), B(.026, .15, .02, GO, 0, -.2, 0), B(.05, .02, .02, GO, .03, -.2, 0), B(.04, .02, .02, GO, .026, -.155, 0)); return o; };
F.QQ409 = lesson({
  skin: SK.noir, n: 12, ask: 5, feats: ['Logic games', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.65', cy: [830, 975, 702], y0: 992, rowZ: 45, rowH: 63,
  facts: [['3@3', 'any 3', 'can open it', 'g'], ['3@2', 'just 2', 'never'], ['4@copies', 'keys', 'can be copied']],
  work: [['7@padlock', 'a lock that A and B can\'t open'], ['8@3', 'C, D and E all get that key'], ['9@share', 'two pairs share: 3 locked out', { b: '✗', c: '#a5a39b' }], ['10@5', '5 people = 5 × 4 ÷ 2 ', '10@10', '= {g|10 pairs}']], answer: ['11@10', '10 padlocks, 6 keys each'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 30, '#242424', 0, -.7, 0), C(1.7, 1.7, .12, '#4a4a4a', 0, -.12, 0, 80), T(1.7, .035, '#bdbdbd', 0, -.05, 0, 90).rx(PI / 2), C(.12, .4, .6, '#2c2c2c', 0, -.72, 0, 24));
    // the safe is set into the table
    s.add(C(.27, .27, .05, '#8b8b8b', 0, 0, 0, 48), T(.27, .02, '#e4e4e4', 0, .05, 0, 48).rx(PI / 2), C(.17, .19, .03, '#3a3a3a', 0, .05, 0, 40)); const wheel = G(T(.13, .018, '#f0f0f0', 0, 0, 0, 28).rx(PI / 2), ...N(3, i => B(.27, .02, .022, '#f0f0f0', 0, -.01, 0).ry(i * PI / 3)), S(.035, '#ffffff', 0, .01, 0, 2)); wheel.position.y = .11; s.add(wheel);
    const men = AT.map(([x, z]) => { const h = '#d9d7cf', o = G(C(.075, .2, .42, '#8d8d8d', 0, 0, 0, 24), S(.12, '#f0eee6', 0, .5, 0, 3), C(.21, .21, .02, h, 0, .57, 0, 30), C(.1, .125, .12, h, 0, .585, 0, 24), C(.128, .128, .035, '#2a2a2a', 0, .59, 0, 24)); o.position.set(x, 0, z); o.scale.setScalar(.86); s.add(o); return o; });
    const lk = MID.map(([x, z]) => { const o = lock(); o.position.set(x, .02, z); o.rotation.x = -.5; s.add(o); return o; }), ks = [2, 3, 4].map(i => { const o = key3(); o.scale.setScalar(1.35); s.add(o); return [o, i]; });
    const k0 = intro(s, plate('UBS', 'Five partners #409', 2.6, 1.6, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .118, lw: .7, ly: .4 }), 0, 4.4, 4.4, { rx: -.5, up: 7 });
    // when each padlock lands
    const p0 = w(10, 'every') - .1, p1 = w(10, '10') + .1; s.LT = PAIRS.map((_, i) => i ? lerp(p0, p1, (i - 1) / 8) : w(7, 'padlock') - .15); const four = s.four = w(4, 'padlocks') - .1; s.K9 = { sh: w(9, 'Two') - .1, end: w(10) - .15, k: w(8, '3', 0) - .15 }; s.sfx.push(...s.LT.map((t, i) => ({ n: 'click', t: t + .15, g: i ? .35 : .6 })), { n: 'click', t: four + .1, g: .5 }, { n: 'coin', t: s.K9.k + .3, g: .4 }, { n: 'creak', t: w(3, 'open'), g: .3 }, { n: 'wrong', t: w(3, '2') + .1, g: .3 });
    view(s, [k0, [{ t: .95 }, [0, 9.4, 9.2], [0, 0, 0], 34, 1.9], [5, [0, 9.4, 9.4], [0, 0, 0], 34, 1], ['7+-.8', [0, 9.4, 9.6], [0, 0, 0], 34, 1.1]], .1);
    return t => { const drop = (o, t0, x, z) => { const q = cl((t - t0) / .25); o.visible = q > 0; o.position.set(x, .02 + .9 * (1 - q) ** 2, z); };
      lk.forEach((o, i) => { if (t < s.wt(5)) { if (i < 3) drop(o, four + i * .14, (i - 1) * .3, .58); else o.visible = false; } else if (t < s.wt(7)) { o.visible = i < 3; o.position.set((i - 1) * .3, .02, .58); } else drop(o, s.LT[i], ...MID[i]); });
      wheel.rotation.y = 2.4 * eio((t - w(3, 'open') + .1) / .5) * (1 - eio((t - w(3, 'never') + .1) / .3)); ks.forEach(([o, i], n) => { const q = eio((t - s.K9.k - n * .14) / .55); o.visible = q > 0; const f = MID[0]; o.position.set(lerp(f[0], AT[i][0] - (i === 4 ? .16 : 0), q), .3 + .55 * sin(PI * q), lerp(f[1], AT[i][1] + .3, q)); o.rotation.set(-.5, 0, 0); }); men.forEach((o, i) => { o.position.y = 0; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, K9 = s.K9, p3 = (i, y = .28) => [AT[i][0], y, AT[i][1]]; const lit = new Set();
    // two or three people, joined to the safe
    if (past('3@3') && !past(4)) { const two = past('3@never'); const W3 = two ? [2, 3] : [0, 2, 3]; W3.forEach((i, n) => { k.line([AT[i][0] * .78, .06, AT[i][1] * .78], [AT[i][0] * .27, .06, AT[i][1] * .27], two ? 'w' : 'g', 8, { k: cl((t - at(two ? '3@never' : '3@3') - n * .12) / .3) }); if (!two) lit.add(i); }); const c = P([0, .1, 0]); if (two) k.cross(c[0], c[1], 58, 'w', cl((t - at('3@never') - .25) / .3), 16); else k.tag('opens', [c[0] + 4, c[1] + 74], 'g', { k: on('3@open', .3), z: 44 }); }
    if (past('5@padlocks') && !past(7)) k.tag('? padlocks', P([0, .05, 1.02]), 'g', { k: on('5@padlocks', .3), z: 42 });
    // the pair that can't open it, and the other three with the key
    const pair = (i, q, c = 'g', dash) => { const [a, b] = PAIRS[i].map(j => AT[j]), d = [b[0] - a[0], b[1] - a[1]]; if (q <= 0) return; const f = FR[i]; for (const [u, v] of [[.12, f - .1], [.88, f + .1]]) if (Math.abs(u - v) > .15) k.line([a[0] + d[0] * u, .05, a[1] + d[1] * u], [a[0] + d[0] * v, .05, a[1] + d[1] * v], c, 7, { k: q, dash }); };
    if (past('7@padlock')) PAIRS.forEach((_, i) => { const T_ = s.LT[i]; if (t > T_) pair(i, cl((t - T_) / .3), i && past(10) && !past(11) ? 'w' : 'g'); }); if (past('7@two') && !past(8)) [0, 1].forEach(i => lit.add(i)); if (past('8@3') && !past(9)) [2, 3, 4].forEach(i => lit.add(i));
    if (past(9) && t < K9.end) { const m = MID[0]; k.line([AT[2][0] * .86, .05, AT[2][1] * .86], [m[0], .05, m[1]], 'w', 7, { k: cl((t - K9.sh) / .4), dash: [16, 12] }); [0, 1, 2].forEach((i, n) => { const p = P(p3(i)); k.cross(p[0], p[1], 44, 'w', cl((t - at('9@keep') - n * .12) / .3), 14); }); }
    if (past(10)) { const n = s.LT.filter(q => t >= q).length; k.tag(`padlocks ${n}`, [214, 352], 'g', { k: on(10, .3), z: 46 }); if (!past('11@Each')) k.tag(`pairs ${n}`, [900, 352], 'w', { k: on(10, .3), z: 46 }); }
    // A has no key for the four on A's own lines, so A carries the other six
    if (past('11@Each')) { lit.add(0); PAIRS.forEach((q, i) => { if (!q.includes(0)) return; const p = P([MID[i][0], .1, MID[i][1]]); k.cross(p[0], p[1], 30, 'w', cl((t - at('11@Each') - i * .08) / .3), 11); }); k.tag('A: 10 − 4 = 6 keys', [806, 352], 'g', { k: on('11@Each', .3), z: 40 }); }
    WHO5.split('').forEach((c, i) => { const p = P(p3(i, .84)), q = cl((t - at('2@Five') - i * .1) / .3); k.disc(c, p[0], p[1] - 8, 34, lit.has(i) ? 'g' : 'w', { k: q }); });
  },
});
export default F;
