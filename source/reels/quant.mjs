// Quant question reels. Each one: the firm's banner fills the first frame and pulls back into the scene, then question, pause, one idea, answer, ending.
import { U, PR, randSpec, wpos, barrel, flag, G, B, R, C, S, T, Q, D, poly, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, THREE, rr } from '../core/base2.mjs';
import { quant, plate, glide, when, GOLD, BLUE, GREEN, RED, GREY, WHITE, INK } from '../core/quant.mjs'; import * as X from '../core/gfx.mjs';
const DQ = {}; const n1 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const tint = (o, k, to) => o.traverse(m => { if (!m.isMesh) return; const M = m.material; m.c0 ||= [M.r, M.g, M.b]; if (m.kk === k && !to) return; m.kk = k; const l = to ? (m.c0[0] + m.c0[1] + m.c0[2]) / 3 : 0; const c = to ? m.c0.map((x, i) => lerp(l * to[i], x, k)) : m.c0.map(x => x * k); [M.r, M.g, M.b] = c; });

// ------------------------------------------------------------------ 204 · tightrope · bright, the usual world, with the maths drawn onto it
DQ.QQ204 = quant({
  ol: 1, mood: 'day', look: { bgt: [.36, .62, .93], bgb: [.86, .94, 1], key: [1.22, 1.12, .95] }, music: 'lofi*.75', num: { 80: GOLD, 50: BLUE, 10: GREEN, 40: GOLD, 0: GOLD }, gaps: [[7, 1.6], [11, .4], [12, .45]],
  cast: { g: ['s3 h:crop/brown t:stripe/red/white l:shorts/navy f:black mo:brown', 0, 0, 0, { to: 'cam', y: 1.02, arm: 'both' }] },
  set(s) {
    s.P.g.root.scale.setScalar(.62); const X0 = 2.05, H = 5;
    s.add(PR.floor(60, 40, '#7dbb62'), B(60, .02, 2.2, '#d9c79a', 0, 0, 1.2), ...N(9, i => PR.tree(-9 + i * 2.3 + (i % 2) * .5, -6 - (i % 3) * 1.3, { h: 1.6 + (i % 3) * .4, k: i % 4 === 1 ? 1 : 0 })), ...[[-3.4, 7.2, -9, 1.2], [3.2, 8.3, -10, 1.5], [.6, 9.6, -12, 1.1]].map(a => PR.cloud(...a)));
    const tw = [-1, 1].map(q => { const o = PR.tower(0, 0, { w: 1.1, d: 1.1, h: H, c: q < 0 ? '#e07a4a' : '#d9694a', win_: '#ffe6bd', cols: 3, gap: .5, seed: 3 + q }); o.add(B(1.24, .14, 1.24, '#f4efe4', 0, H - .06, 0), B(1.24, .16, 1.24, '#8a4a34', 0, 0, 0)); s.add(o); return o; });
    const NS = 28, wire = N(NS, () => { const r = rod([0, 0, 0], [0, 1, 0], .028, '#2a2d3a', 5); s.add(r); return r; });
    const pole = G(rod([-.95, 0, 0], [.95, 0, 0], .018, '#f5e6c8'), S(.05, '#e0383e', -.95, 0, 0), S(.05, '#e0383e', .95, 0, 0)); s.prop('pole', pole, [-.15, 0, .05, 0, 0, 0]);
    const bn = plate('AMAZON', 'Tightrope #204', 3.5, 2.15, { bg: '#141b26', frame: '#ff9f1c', rule: '#ff9f1c' }); bn.at(0, 6.35, -2.6); s.add(bn, ...[-1, 1].map(q => rod([q * 1.45, 7.4, -2.66], [q * 1.2, 14, -2.66], .03, '#5a6072'))); s.banner = bn; s.bannerW = 3.5;
    const cr = [['s4 h:bun/black t:tee/yellow l:navy', -1.5, -1.3], ['s2 h:side/blond t:hoodie/teal l:char', -.95, -1.6], ['s6 h:crop/black t:shirt/lilac l:navy', 1.0, -1.6], ['s1 h:pony/ginger t:tee/orange l:navy', 1.55, -1.3]].map(([a, x, z]) => { const e = s.extra(a, x, z, 0, { sc: .5, act: 'g' }); return e; });
    const dust = PR.puff(14, .8, '#e9dcc0', { sp: 1.4, sc: .16, up: .5 }); s.add(dust); dust.visible = false;
    { const q = s.wt(11, 'touching') + .7; s.sfx.push({ n: 'slide', t: q - .7, g: .7 }, { n: 'crash', t: q, g: 1 }, { n: 'thud', t: q, g: 1 }); } s.xAt = t => { const k = s.ctl(t).cue('shut'); return k < 0 ? X0 : lerp(X0, .13, k < .75 ? ei(k / .75) : 1); };
    const far = [0, 2.6, 17.6], fl = [0, 2.42, 0];
    glide(s, [[{ t: 0 }, [0, 6.3, 6.4], [0, 6.05, -2.6], 34], [{ t: .9 }, far, fl, 34, 1.9], [2, [.5, 1.6, 4.4], [0, 1.25, 0], 30, 1.3], [3, far, fl, 34, 1.5], ['4', [0, 1.5, 6.6], [0, .95, 0], 32, 1.5], ['5', far, fl, 34, 1.5], [7, [-.6, 1.8, 5.2], [0, 1.6, 0], 32, 1.6], [8, far, fl, 34, 1.5], ['11@So', [0, 2.6, 16.2], [0, 2.45, 0], 34, 1.6], [13, [.2, 1.95, 4.7], [0, 1.72, .5], 30, .8]]);
    const hold = t => s.ctl(t).cue('shut') > .7;
    return (t, c) => {
      const W = s.xAt(t), g = s.P.g; tw.forEach((o, i) => o.position.set((i ? 1 : -1) * (W + .55), 0, 0)); const f = x => 1 + (H - 1.05) * (x / W) ** 2; for (let i = 0; i < NS; i++) { const a = -W + 2 * W * i / NS, b = -W + 2 * W * (i + 1) / NS; setRod(wire[i], [a, f(a), 0], [b, f(b), 0]); }
      const q = c.cue('shut'), sq = q > .72 ? 1 - .42 * bounce((q - .72) / .5) : 1; const cal = 1 - cl(q / .3); g.root.rotation.z = q < 0 ? .045 * sin(t * 1.7) + .02 * sin(t * 4.1) : 0; g.root.scale.set(.62 * sq, .62 * (1 + (1 - sq) * .28), .62); g.root.position.y = 1.02; g.root.position.z = q > .72 ? .5 * eo((q - .72) / .2) : 0; pole.rotation.z = -.1 * sin(t * 1.7 + .4); pole.visible = !(q > .55);
      dust.visible = q > .7 && q < 2.2; if (dust.visible) { dust.position.set(0, .1, .6); dust.run && dust.run((q - .7) / 1.5, t); }
    };
  },
  hold0: { g: 'pole' },
  draw(T, t, c, g, s) {
    const H = 5, W = s.xAt(t), f = x => 1 + (H - 1.05) * (x / W) ** 2, z = .1, wp = (a, b, n = 24) => N(n + 1, i => { const x = lerp(a, b, i / n) * W; return [x, f(x), z]; }), out = (a, d = .3) => 1 - cl((t - a) / d), in_ = (a, d = .5) => cl((t - a) / d);
    const L = (n, w) => when(s, w ? `${n}@${w}` : n);
    // the question, as it is read out
    const t3 = L(3), t3b = L(3, 'Each'), t4 = L(4), t5 = L(5), t7 = L(7), t8 = L(8), t9 = L(9), t10 = L(10), t11 = L(11), t12 = L(12); const q1 = out(t7 - .2);
    if (t > t3 && t < t8) { const a = q1 * (t > t4 - .1 && t < t5 + .6 ? .0 + cl((t - t5 - .3) / .3) : 1); T.path(wp(-1, 1), GOLD, 10, { k: eio(in_(t3 + .7, 1.4)), a }); const p = T.P([W * .62, f(W * .62), z]); T.text('80 m', p[0] - 118, p[1] + 26, 66, GOLD, { a: a * in_(t3 + 1.3), font: 'KM' }); if (t > t3b) { const p2 = T.P([-W + .62, 1.55, .3]); T.dim([-W - .28, .02, .62], [-W - .28, H, .62], '', BLUE, { k: in_(t3b + .3, .8), a }); T.text('50 m', p2[0], p2[1], 62, BLUE, { a: a * in_(t3b + .8), font: 'KM' }); } }
    if (t > t4 && t < t8) { const near = t < t5; T.dim([near ? .55 : .5, .02, .3], [near ? .55 : .5, 1.0, .3], '10 m', GREEN, { k: in_(t4 + 1.7, .6), a: q1, dx: near ? 105 : 88, z: near ? 72 : 58 }); }
    if (t > t5 && t < t8) { T.dim([-W, .02, 1.0], [W, .02, 1.0], '', WHITE, { k: in_(t5 + 1.1, .7), a: q1 }); T.row([['distance', WHITE, in_(t5 + 1.2), 'LMI'], [' = ', WHITE, in_(t5 + 1.4)], ['?', GOLD, in_(t5 + 1.5)]], 540, 800, 70, { a: q1 }); }
    // the long way round
    if (t > t7 && t < t8 + .1) { const st = L(7, "don't") - .1, a = out(t8 - .3); T.row([['y', WHITE, 1, 'KI'], [' = ', WHITE], ['a', WHITE, 1, 'KI'], [' cosh(', WHITE], ['x', WHITE, 1, 'KI'], [' / ', WHITE], ['a', WHITE, 1, 'KI'], [')', WHITE]].map((p, i) => [p[0], p[1], in_(t7 + 1.2 + i * .08), p[3]]), 540, 330, 82, { a }); T.row([['s', WHITE, 1, 'KI'], [' = ', WHITE], ['∫', WHITE], [' √(1 + sinh²(', WHITE], ['x', WHITE, 1, 'KI'], [' / ', WHITE], ['a', WHITE, 1, 'KI'], [')) d', WHITE], ['x', WHITE, 1, 'KI']].map((p, i) => [p[0], p[1], in_(t7 + 2.0 + i * .08), p[3]]), 540, 450, 70, { a }); if (t > st) { T.seg(150, 330, lerp(150, 930, eo((t - st) / .3)), 325, RED, 10, { a }); if (t > st + .2) T.seg(130, 452, lerp(130, 950, eo((t - st - .2) / .3)), 447, RED, 10, { a }); } }
    // half the wire, and the drop
    if (t > t8 && t < t12 + 9) { const fade = out(t11 + 1.2, .4); T.path(wp(0, -1), GOLD, 12, { k: eio(in_(t8 + 1.0, 1.1)), a: fade }); T.path(wp(0, 1), 'rgba(255,255,255,.75)', 8, { k: eio(in_(t8 + 1.0, 1.1)), a: fade }); const p = T.P([-W * .72, f(W * .72), z]); T.text('40 m', p[0] + 100, p[1] + 6, 62, GOLD, { a: fade * in_(t8 + 1.9), font: 'KM' });
      if (t > t9) { const k = in_(t9 + .5, .9), x = -W; T.line([x, H, .62], [x, 1.02, .62], BLUE, 12, { k: eio(k), a: fade }); T.line([x, 1.02, .3], [0, 1.02, .3], BLUE, 5, { k: in_(t9 + 1.0, .5), dash: [14, 14], a: fade }); const q = T.P([x, 3.0, .62]); T.row([['50', BLUE, in_(L(9, '50'))], [' − ', WHITE, in_(L(9, 'minus'))], ['10', GREEN, in_(L(9, '10'))], [' = ', WHITE, in_(L(9, 'also') - .1)], ['40', GOLD, in_(L(9, 'also'))]], 540, 610, 80, { a: out(t10 + .1) }); T.text('40 m', q[0] - 84, q[1], 56, WHITE, { a: fade * in_(L(9, 'also')), font: 'KM' }); }
      if (t > t10) { // swing the gold half down until it lies on the drop
        const k = eio(in_(t10 + 1.6, 1.5)), a = fade * in_(t10 + .2, .3); const th = lerp(.98, 0, k), x = -W + .02; T.line([x, H, .66], [x + sin(th) * 3.98, H - cos(th) * 3.98, .66], GOLD, 14, { a }); T.row([['wire ', WHITE, in_(t10 + .2), 'LMI'], ['40', GOLD, in_(t10 + .3)], ['  =  ', WHITE, in_(t10 + 2.4)], ['drop ', WHITE, in_(t10 + 2.6), 'LMI'], ['40', BLUE, in_(t10 + 2.7)]], 540, 610, 58, { a: out(t11 + 1.2) }); } }
    if (t > t12) T.answer('0 metres', 700, t < L(13) - .15 ? t - L(12, '0') : -1);
  },
  shots: `
1 cam path long static | g:focus | #whoosh:.6
2 cam path long static | g:happy+wave@Gary | #ding:.6
3 cam path long static | g:smile+both | #scrib:.5 ; #tick@50
4 cam path long static | g:nerv+both | #tick
5 cam path long static | g:worry+both+look>left | #count:.5
6 cam path long static | g:worry+both | -
7 cam path long static | g:scared+look>up | #scrib ; #wrong:.6@don't
8 cam path long static | g:focus+both | #tick@40
9 cam path long static | g:sus+both | #tick@50 ; #tick@10 ; #ding@also
10 cam path long static | g:think | #slidedown:.5
11 cam path long static | g:shock+look>left@So | !shut@touching
12 cam path long static | g:flat+rest | #bell@0
13 cam path long static | g:flat+rest | #boing:.5
14 cam path long static | g:smile+rest | #pop:.6@simplytk.com ; #ding@link
`,
});

// ------------------------------------------------------------------ 440 · pirate gold · black stage, one spotlight, the numbers hang over their heads
const tricorne = (c = '#15161d', tr = '#d9a92f') => G(C(.2, .235, .17, c, 0, .02, 0, 12), poly([[-.4, -.2], [.4, -.2], [0, .42]], .05, c).rx(-PI / 2).at(0, .03, .02), ...[[-.25, .02, .62], [.25, .02, -.62]].map(([x, z, a]) => R(.5, .15, .035, c, 0, 0, 0, .015).ry(PI / 2 + a).at(x, .03, z - .02)), R(.74, .15, .035, c, 0, .03, .22, .015), R(.76, .025, .04, tr, 0, .17, .22, .01), S(.055, '#f4f1ec', 0, .115, .245, 1), B(.05, .035, .03, '#f4f1ec', 0, .045, .245), ...[-1, 1].map(q => S(.014, '#15161d', q * .02, .12, .296, 0)));
DQ.QQ440 = quant({
  mood: 'stage', look: { sun: [.15, 1, .7], key: [1.55, 1.36, 1.08], sky: [.25, .26, .38], ground: [.1, .08, .1], backc: [.5, .42, .34], bgt: [.018, .02, .034], bgb: [.03, .032, .05], bloom: .34, vig: .5 }, scrim: .35, music: 'heist*.7', num: { 100: GOLD, 1: GREEN, 98: GOLD }, gaps: [[7, .35], [8, 1.6]],
  cast: { c: ['s3 h:long/black t:suit/red/white/black l:black f:black bigbeard:black', -1.6, 0, 6, { to: 'cam', arm: 'hips' }], p2: ['s2 h:buzz/ginger t:stripe/navy/white l:brown f:black beard:ginger', -.8, 0, 3, { to: 'cam', arm: 'cross' }], p3: ['s6 h:buzz/black t:vest/brown/white l:char f:brown', 0, 0, 0, { to: 'cam', arm: 'rest' }], p4: ['s1 h:long/blond t:stripe/forest/white l:tan f:brown lash', .8, 0, -3, { to: 'cam', arm: 'hip1' }], p5: ['s4 h:buzz/black t:shirt/white l:navy f:black', 1.6, 0, -6, { to: 'cam', arm: 'rest' }] },
  set(s) {
    const K_ = ['c', 'p2', 'p3', 'p4', 'p5'], Z = .8; K_.forEach(k => s.P[k].root.scale.setScalar(Z)); const band_ = (k, c) => G(R(.5, .16, .45, c, 0, .115, -.012, .06), ...[-1, 1].map(q => R(.05, .2, .02, shade(c, .85), q * .035, -.06, -.24, .01).rz(q * .3)), S(.045, shade(c, .85), 0, .13, -.24, 0), ...N(5, i => S(.018, '#ffffff', -.17 + i * .085, .2 + (i % 2) * .035, .212, 0))).in(s.P[k].head); band_('p2', '#d8343a'); band_('p3', '#e9b22e'); band_('p4', '#2b4fb0'); band_('p5', '#8a4fd0'); const hd = s.P.p3.head; R(.14, .1, .02, '#0d0b12', .092, -.02, .226, .02).in(hd); T(.25, .012, '#0d0b12', 0, .04, 0, 16).rx(PI / 2 + .16).in(hd);
    const post = K_.map((k, i) => { const o = G(C(.36, .36, .09, '#a8703f', 0, -.09, 0, 18), C(.33, .3, 6, '#5d3a22', 0, -6.09, 0, 14), ...[-.5, -1.3].map(y => C(.345, .345, .06, '#2c2f3a', 0, y, 0, 16)), PR.rope ? null : null); s.add(o); return o; });
    // the sail is the firm's banner
    const sail = plate('JANE STREET', 'Pirate gold #440', 3.3, 2.2, { bg: '#efe4cc', c: '#15171d', c2: '#2c2a2a', d: .02, rule: '#b5283a' }).at(0, 3.46, -2.6); s.add(sail, rod([-1.95, 4.66, -2.62], [1.95, 4.66, -2.62], .06, '#6b4326', 10), rod([0, 7.5, -2.75], [0, -6, -2.75], .09, '#4a2f1b', 10), ...[-1, 1].map(q => rod([q * 1.9, 4.66, -2.62], [0, 7.2, -2.7], .014, '#8a7a62'))); s.banner = sail; s.bannerW = 3.3;
    // the chest
    const chest = G(R(.78, .36, .5, '#7a4a28', 0, 0, 0, .03), ...[-.3, .3].map(x => B(.07, .37, .52, '#d9a92f', x, 0, 0)), R(.78, .1, .5, '#6b3f20', 0, .34, -.27, .03).rx(-1.0), ...N(34, i => { const r = rng('c' + i); return C(.075, .075, .02, i % 3 ? '#f5c23c' : '#ffd966', (r() - .5) * .58, .34 + r() * .1, (r() - .5) * .34, 12).rx((r() - .5) * 1.1).rz((r() - .5) * 1.1); }), C(.3, .27, 6, '#4a2f1b', 0, -6, 0, 12)); s.add(chest);
    const hat = tricorne(); s.add(hat); const coins = N(3, () => { const o = G(C(.1, .1, .03, '#f5c23c', 0, -.015, 0, 18).rx(PI / 2), C(.07, .07, .036, '#ffe08a', 0, -.018, 0, 16).rx(PI / 2)); s.add(o); return o; });
    const w = (n, q, o = 0) => s.wt(n, q) + o; const t8 = w(8), t9 = w(9), t10 = w(10), t11 = w(11);
    // [when, 1 = gone, 0 = back]
    const EV = { c: [[w(4, 'plank'), 1], [w(5) + .1, 0], [t8 + .1, 1], [t11 + .1, 0]], p2: [[t8 + .3, 1], [t10 + .1, 0]], p3: [[t8 + .5, 1], [t9 + .1, 0]] }; for (const k in EV) for (const [a, g_] of EV[k]) s.sfx.push(g_ ? { n: 'splash', t: a + .55, g: .8 } : { n: 'slideup', t: a, g: .5 });
    s.drop = (k, t) => { let v = 0; for (const [a, g_] of EV[k] || []) if (t > a) v = g_ ? ei(cl((t - a) / .55)) : 1 - eo((t - a) / .7); return v; };
    const CAP = [[-9, 'c'], [w(4, 'next'), 'p2'], [w(5) + .4, 'c'], [t8 + .3, 'p4'], [t9 + .5, 'p3'], [t10 + .5, 'p2'], [t11 + .5, 'c']];
    // who gets what, from when: [time, [c, p2, p3, p4, p5]]
    s.V = [[w(8, '100') - .1, [null, null, null, 100, 0], '2 left'], [w(9, '1') + .25, [null, null, 99, 0, 1], '3 left'], [w(10, '1') + .25, [null, 99, 0, 1, 0], '4 left'], [w(11, '1') + .25, [98, 0, 1, 0, 1], '5 left']]; const FLY = [[s.V[1][0] - .75, 2, 4], [s.V[2][0] - .75, 1, 3], [s.V[3][0] - .75, 0, 2], [s.V[3][0] - .55, 0, 4]]; FLY.forEach(f => s.sfx.push({ n: 'swoop', t: f[0], g: .5 }, { n: 'coin', t: f[0] + .7, g: .9 }));
    s.EV = EV; s.K_ = K_; const xs = i => -1.6 + .8 * i;
    const far = [0, 1.0, 12.4], fl = [0, .68, 0]; glide(s, [[{ t: 0 }, [0, 3.3, 6.5], [0, 3.17, -2.6]], [{ t: .9 }, far, fl, 34, 1.9], [2, [0, 1.0, 11.2], [0, .62, 0], 34, 2], [3, far, fl, 34, 1.4], [6, [-.9, 1.25, 4.2], [-1.45, 1.0, 0], 32, 1.3], [7, far, fl, 34, 1.5], [13, [-1.15, 1.25, 3.3], [-1.55, 1.12, 0], 30, .9]]);
    return (t, c) => {
      K_.forEach((k, i) => { const y = -7.5 * s.drop(k, t); s.P[k].root.position.y = y; s.P[k].root.scale.setScalar(Z); s.P[k].root.rotation.z = -.5 * cl(s.drop(k, t) * 5) * (i % 2 ? -1 : 1) * (s.drop(k, t) < 1 ? 1 : 0); post[i].position.set(xs(i), t > t8 ? y : 0, 0); });
      let a = CAP[0], b = CAP[0]; for (const q of CAP) if (t >= q[0]) { a = b; b = q; } const at_ = k => { const p = s.P[k]; p.root.updateMatrixWorld(true); const v = new THREE.Vector3(0, .15, -.01); p.head.localToWorld(v); return [v, p.head]; }; const [v1, h1] = at_(b[1]), [v0] = at_(a[1]); const k = eio((t - b[0]) / .55); if (s.drop(a[1], t) > .5) v0.y = 3.4; hat.position.set(lerp(v0.x, v1.x, k), lerp(v0.y, v1.y, k) + .55 * sin(PI * k), lerp(v0.z, v1.z, k)); h1.getWorldQuaternion(hat.quaternion); hat.scale.setScalar(Z);
      const cg = cl((t - s.wt(5) + .2) / .6); chest.position.set(0, -.62 - 6 * ei(cg) - 3 * (1 - eo((t - s.wt(2)) / .9)), 1.15); chest.visible = t > s.wt(2) && cg < 1;
      coins.forEach(o => o.visible = false); FLY.forEach(([a_, i, j], n) => { const q = (t - a_) / .72; if (q < 0 || q > 1) return; const o = coins[n % 3]; o.visible = true; o.position.set(lerp(xs(i), xs(j), q), 1.0 + 1.0 * sin(PI * q), .45); o.rotation.y = q * 14; });
      const dim = lerp(1, .5, cl((t - 2.6) / .8)); sail.face.material.r = sail.face.material.g = sail.face.material.b = dim;
    };
  },
  draw(T, t, c, g, s) {
    const L = (n, w) => when(s, w ? `${n}@${w}` : n), out = (a, d = .3) => 1 - cl((t - a) / d), in_ = (a, d = .35) => cl((t - a) / d); const px = i => T.P([-1.6 + .8 * i, 0, 0]); const end = L(13) - .2, close = t > L(6) - .05 && t < L(7) + .9 ? 0 : 1; const A = out(end) * close; const hy = T.P([0, 1.84, 0])[1]; const panel = (y, h, a) => { if (a <= 0) return; g.save(); g.globalAlpha = a * .8; g.fillStyle = '#0a0c13'; rr(g, 26, y, 1028, h, 20); g.fill(); g.restore(); };
    if (t > L(2) && t < L(8)) { const a = in_(L(2) + 1.0) * A; s.K_.forEach((k, i) => { const p = px(i); T.badge(String(i + 1), p[0], p[1] + 62, 28, '#2a2d38', { a, tc: '#fff' }); }); if (t < L(3)) T.text('100 coins', 540, 1412, 66, GOLD, { a: in_(L(2, '100')), font: 'KM' }); }
    if (t > L(3, 'vote') && t < L(4)) { const y = hy - 20; ['✓', '✓', '✓', '✗', '✗'].forEach((m, i) => { const k = back((t - L(3, 'vote') - i * .1) / .3); if (t < L(3, 'vote') + i * .1) return; const p = px(i); T.badge(m, p[0], y, 36, m === '✓' ? GREEN : RED, { k, tc: '#10131a' }); }); if (t > L(3, 'half')) T.row([['3', GREEN], [' out of ', WHITE], ['5', WHITE], [' passes', WHITE]], 540, 1420, 62, { a: in_(L(3, 'half')) }); }
    if (t > L(5) && t < L(6)) { panel(1172, 262, in_(L(5, 'live') - .2)); [['1.', 'stay alive', L(5, 'live')], ['2.', 'get rich', L(5, 'rich')], ['3.', 'watch a splash', L(5, 'splash')]].forEach(([n, x, a], i) => { const k = in_(a - .15); if (k) { T.text(n, 300, 1222 + i * 80, 60, GOLD, { a: k, al: 'left', font: 'KM' }); T.text(x, 366 - (1 - eo(k)) * 30, 1222 + i * 80, 60, WHITE, { a: k, al: 'left', font: 'LM' }); } }); }
    if (t > L(7) && t < L(8)) { const a = in_(L(7) + 1); s.K_.forEach((k, i) => T.text('?', px(i)[0], hy, 92, GOLD, { a: a * (.75 + .25 * sin(t * 4 + i)), font: 'KM' })); }
    if (t > L(8) && t < end + .4) { let n = -1; s.V.forEach((v, i) => { if (t >= v[0]) n = i; }); const a = A;
      // over their heads
      if (n >= 0) { const [t0, v] = s.V[n], nx = s.V[n + 1]; const f = nx ? 1 - cl((t - L(8 + n + 1) - .1) / .25) * (1 - (t > L(8 + n + 1, n < 2 ? 'nothing' : 'nothing') ? 0 : 0)) * 0 : 1; v.forEach((x, i) => { if (x === null) return; const p = px(i), k = back((t - t0) / .35); g.save(); g.translate(p[0], hy); g.scale(Math.max(.01, k), Math.max(.01, k)); T.text(String(x), 0, 0, x > 9 ? 84 : 92, x > 9 ? GOLD : x ? GREEN : GREY, { a: a * f, font: 'LMB' }); g.restore(); if (nx && x === 0 && nx[1][i] === 1 && t > L(9 + n, 'nothing') - .1) { const r = 58 + 5 * sin(t * 8); g.save(); g.globalAlpha = a * in_(L(9 + n, 'nothing') - .1); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(p[0], hy, r, 0, TAU); g.stroke(); g.restore(); } }); }
      // the table underneath grows a row at a time
      const y0 = 1196, h = 62; const ta = a * in_(s.V[0][0]); if (ta > 0) { g.save(); g.globalAlpha = ta * .78; g.fillStyle = '#0a0c13'; rr(g, 26, y0 - 40, 1028, 40 + (n + 1) * h - 8, 20); g.fill(); g.restore(); s.V.forEach((v, r) => { const q = in_(v[0], .4); if (!q) return; const y = y0 + r * h - (1 - eo(q)) * 14; T.text(v[2], 74, y, 32, r === n ? WHITE : '#b9c0d0', { a: a * q, font: 'LMB' }); v[1].forEach((x, i) => { if (x === null) return; const X_ = px(i)[0] + 34; const win = r && x === 1; T.text(String(x), X_, y, 48, x > 9 ? GOLD : win ? GREEN : GREY, { a: a * q * (r === n ? 1 : .7), font: 'KM' }); if (win) { T.seg(X_ + 26, y - h + 8, X_ + 26, y - 12, GREEN, 4, { a: a * q * .9 }); T.seg(X_ + 18, y - 22, X_ + 26, y - 12, GREEN, 4, { a: a * q * .9 }); T.seg(X_ + 34, y - 22, X_ + 26, y - 12, GREEN, 4, { a: a * q * .9 }); } }); }); } }
    if (t > L(12, '98') && t < end + .3) { const p = px(0); g.save(); g.globalAlpha = A; g.strokeStyle = GOLD; g.lineWidth = 7; const r = 74 * back((t - L(12, '98')) / .35); g.beginPath(); g.arc(p[0], hy, Math.max(1, r), 0, TAU); g.stroke(); g.restore(); }
    if (t > end) T.answer('98 · 0 · 1 · 0 · 1', 1330, t - end - .2, { z: 96 });
  },
  shots: `
1 cam path long static | c:proud+hips, p2:sus, p3:flat, p4:smug, p5:smile | #whoosh:.6 ; #creak:.5
2 cam path long static | c:money+hips, p2:star+gasp@100, p3:star+rub@100, p4:star+clap@100, p5:star+cheer@100 | #spark:.6
3 cam path long static | c:smug+present, *:sus@vote, c:happy+thumbs@vote, p2:happy+thumbs@vote, p3:happy+thumbs@vote, p4:angry+cross@vote, p5:angry+cross@vote | #count@vote ; #ding@deal
4 cam path long static | c:shock+surrender, p2:grin+hips@next, p3:laugh, p4:laugh+point>c, p5:happy+clap | #drum:.5
5 cam path long static | c:sweat+dust, p2:smile+cross, p3:smile+rest, p4:money+rub@rich, p5:laugh+cheer@splash | #tick@live ; #cash:.6@rich ; #splash:.6@splash
6 cam path long static | c:worry+think | #ding:.6
7 cam path long static | c:think+chin, p2:sus+cross, p3:bored+cross, p4:sus+hip1, p5:bored | -
8 cam path long static | c:shock+surrender, p2:shock+surrender, p3:shock+surrender, p4:proud+hips@captain's, p5:sad+droop@keeps | #ding@100
9 cam path long static | p3:smug+cross, p5:cry+droop@nothing, p5:happy+thumbs2@buys, p4:shock+headhold@buys | #tick@nothing
10 cam path long static | p2:smug+chin, p4:cry+droop@nothing, p4:happy+thumbs2@instead, p3:shock+headhold@instead, p5:sad+droop@instead | #tick@nothing
11 cam path long static | c:proud+hips, p3:sad+droop@nothing, p5:sad+droop@nothing, p3:happy+thumbs2@each, p5:happy+thumbs2@each, p2:rage+cross@each, p4:rage+cross@each | #tick@nothing
12 cam path long static | c:money+rub@98 | #count ; #fanfare:.6@98
13 cam path long static | c:smug+hips | -
14 cam path long static | c:smug+hips | #pop:.6@simplytk.com ; #ding@link
`,
});

// ------------------------------------------------------------------ 395 · bridge at night · 3D on top, a running timeline underneath
const PURP = '#c9a2ff';
DQ.QQ395 = quant({
  mood: 'night', look: { sun: [-.4, .9, .75], key: [.78, .86, 1.2], sky: [.26, .3, .52], ground: [.13, .13, .22], bgt: [.02, .03, .1], bgb: [.1, .13, .28], bloom: .55, vig: .45, exp: 1.12 }, scrim: .5, music: 'spy*.7', num: { 1: GREEN, 2: BLUE, 5: PURP, 10: GOLD, 17: GOLD, 19: RED }, gaps: [[7, 1.5], [9, .35], [12, .3]],
  cast: { a: ['s2 h:quiff/brown t:shirt/white l:navy f:black tie:red', -1.08, .3, 40, { to: 'm', arm: 'rest' }], b: ['s4 h:bun/black t:sweater/teal l:char f:white lash g', -1.42, -.3, 30, { to: 'a', arm: 'cross' }], v: ['s6 h:crop/black t:suit/navy/white/purple l:navy f:black', -1.72, .32, 30, { to: 'cam', arm: 'hips' }], m: ['s1 h:side/white t:suit/char/white/red l:char f:black mo:white', -2.05, -.25, 25, { to: 'none', arm: 'call', look: 'down' }] },
  set(s) {
    const Z = .74, K_ = ['a', 'b', 'v', 'm']; K_.forEach(k => s.P[k].root.scale.setScalar(Z)); PR.phone('oa', 0, 0, 0, { h: .2 }).at(0, -.05, .04).in(s.P.m.arms[1].grip);
    const rock = q => G(B(5, 7, 3.4, '#2f3550', q * 3.46, -7, 0), B(5.06, .12, 3.46, '#4a6b52', q * 3.46, -.1, 0), ...N(9, i => { const r = rng('r' + q + i); return S(.3 + r() * .34, i % 2 ? '#39405e' : '#272c44', q * (1.0 + r() * .2), -.5 - i * .5, (r() - .5) * 2.2 + .6, 0); })); s.add(rock(-1), rock(1));
    s.add(...N(10, i => i === 4 || i === 6 ? null : B(.16, .05, .95, i % 2 ? '#8a6238' : '#74502c', -.87 + i * .193, -.06 - .07 * sin(PI * (i + .5) / 10), 0).rz((rng('p' + i)() - .5) * .14)), B(.16, .05, .5, '#74502c', -.87 + 4 * .193, -.16, .2).rz(.5), ...[-.47, .47].flatMap(z => [tube(N(7, i => [-.98 + i * .327, .62 - .14 * sin(PI * i / 6), z]), .02, '#c8a57a'), tube(N(7, i => [-.98 + i * .327, -.02 - .07 * sin(PI * i / 6), z]), .018, '#a5845c'), ...[-1, 1].map(q => C(.05, .06, .9, '#5b4028', q * 1.0, -.1, z, 7)), ...N(5, i => rod([-.65 + i * .327, -.07, z], [-.65 + i * .327, .5, z], .008, '#a5845c', 4))]));
    s.add(S(.42, '#fdf1c9!', 2.2, 5.6, -7, 2), S(.62, '#fdf1c9+@.10', 2.2, 5.6, -7.1, 2), ...N(60, i => { const r = rng('s' + i); return S(.012 + r() * .018, '#ffffff!', (r() - .5) * 9, 1 + r() * 6.4, -8, 0); }), ...[[-3.2, 1.9, 3.4], [-1.2, 1.6, 2.4], [1.4, 2.1, 3.1], [3.4, 1.7, 3.7]].map(([x, q, h]) => PR.mount(x, -7, { r: q, h, c: '#1b2140', snow: '#46507e', y: -1.4 })));
    const bn = plate('GOLDMAN SACHS', 'Bridge at night #395', 3.1, 1.95, { bg: '#7399c6', c: '#ffffff', frame: '#1b2a4a', ly: .4, lw: .7 }).at(0, 3.3, -3.2); s.add(bn, ...[-1, 1].map(q => rod([q * 1.2, -4, -3.3], [q * 1.2, 2.4, -3.3], .05, '#3a4364')), ...[-.8, .8].map(x => G(rod([x, 4.28, -3.2], [x, 4.53, -2.7], .02, '#3a4364'), S(.05, '#fff0c0!', x, 4.51, -2.7, 0)))); s.banner = bn; s.bannerW = 3.1;
    const tor = G(C(.022, .03, .2, '#20242f', 0, -.05, 0, 8), C(.05, .03, .06, '#ffcf5a', 0, .14, 0, 8), S(.05, '#fff3c0!', 0, .21, 0, 1)); s.add(tor); s.tor = tor; tor.scale.setScalar(Z * 1.1);
    const w = (n, q, o = 0) => s.wt(n, q) + o; const T_ = s.T_ = { go1: w(9, 'go') - .2, bk1: w(9, 'runs') - .1, go2: w(10) + .1, bk2: w(11, 'brings') - .2, go3: w(12) + .1, nv: w(7) + .9 };
    // who is carrying the torch, and from when
    s.car = [[-9, 'a'], [T_.go2, 'v'], [T_.go2 + 2.4, 'b'], [T_.go3 + 1.7, 'a']]; const far = [0, .35, 14.2], fl = [0, -.12, 0];
    glide(s, [[{ t: 0 }, [0, 3.42, 5.5], [0, 3.2, -3.2]], [{ t: .9 }, far, fl, 34, 1.9], [2, [-.35, .4, 12.7], [-.3, .12, 0], 34, 1.8], [3, [-1.5, .95, 4.6], [-1.56, .72, 0], 32, 1.4], [4, far, fl, 34, 1.6], [6, [-1.45, .85, 5.6], [-1.5, .5, 0], 32, 1.7], [7, far, fl, 34, 1.4], [13, [2.2, 1.0, 3.6], [2.05, .92, -.25], 30, 1.0]]);
    return (t, c) => { let q = s.car[0]; for (const z of s.car) if (t >= z[0]) q = z; const p = s.P[q[1]]; p.root.scale.setScalar(Z); p.root.updateMatrixWorld(true); const v = new THREE.Vector3(); p.arms[1].grip.getWorldPosition(v); const prev = s.car[Math.max(0, s.car.indexOf(q) - 1)]; const k = eio((t - q[0]) / .3); if (k < 1 && prev !== q) { const P2 = s.P[prev[1]]; P2.root.updateMatrixWorld(true); const v0 = new THREE.Vector3(); P2.arms[1].grip.getWorldPosition(v0); v.lerpVectors(v0, v, k); } tor.position.copy(v); };
  },
  draw(T, t, c, g, s) {
    const L = (n, w) => when(s, w ? `${n}@${w}` : n), in_ = (a, d = .35) => cl((t - a) / d), out = (a, d = .3) => 1 - cl((t - a) / d); const u = 47, x0 = 540 - 19 * u / 2; const end = L(13) - .15, Q = s.T_;
    { const q = s.tor.position; T.glow([q.x, q.y + .16, q.z], 1.25 * (1 + .05 * sin(t * 13) + .03 * sin(t * 21))); } const COLS = { a: GREEN, b: BLUE, v: PURP, m: GOLD }, MIN = { a: '1', b: '2', v: '5', m: '10' }; const said = { a: L(3, '1'), b: L(3, '2'), v: L(3, '5'), m: L(3, '10') };
    const near = Math.max(cl((t - L(3)) / 1.4) * out(L(4) + .3, 1), cl((t - L(6)) / 1.7) * out(L(7), 1.2)); for (const k of ['m', 'v', 'b', 'a']) { const a = in_(said[k] - .1) * out(end); if (!a) continue; const v = s.headW(s.P[k]), p = T.P([v.x, v.y + .42, v.z]); T.badge(MIN[k], p[0], p[1], lerp(30, 58, near), COLS[k], { a, k: back((t - said[k] + .1) / .3) }); }
    if (t > L(5) && t < L(7)) T.row([['fastest time', WHITE, in_(L(5) + .4), 'LMI'], [' = ', WHITE, in_(L(5) + .7)], ['?', GOLD, in_(L(5) + .9)]], 540, 1300, 74);
    // one bar per walk: [minutes, colour, when it starts, how long it takes to draw, label]
    const bar = (rows, y, h, a, o = {}) => { let x = x0, tot = 0; for (const [m, col, a0, d, lb] of rows) { const k = cl((t - a0) / d); if (k <= 0) break; const w = m * u; g.save(); g.globalAlpha = a; g.fillStyle = col; rr(g, x + 2, y, Math.max(6, (w - 4) * k), h, 9); g.fill(); g.restore(); if (k > .5 && lb !== '') T.text(String(m), x + w / 2, y + h / 2 + 2, h * (m === 1 ? .5 : .62), INK, { a: a * cl((k - .5) * 4), sh: 0, font: 'LMB' }); x += w; tot += m * (k >= 1 ? 1 : 0); if (k >= 1 && o.sum) T.text(String(tot), x, y + h + 34, 40, WHITE, { a: a * cl((t - a0 - d) / .2), font: 'KM' }); } return [x, tot]; };
    if (t > L(7)) { const a = out(end), y1 = 1112, dimd = t > L(8) ? .55 : 1; const st = Q.nv, M = [[10, '#a9afc0', st, .7], [1, GREEN, st + .7, .25], [5, '#a9afc0', st + .95, .5], [1, GREEN, st + 1.45, .25], [2, '#a9afc0', st + 1.7, .3]]; const q = bar(M, y1, 54, a * dimd); if (t > L(7, '19') - .1) T.text('19', 540 + 9.5 * u - 6, y1 - 42, 56, RED, { a: a * dimd * in_(L(7, '19') - .1), font: 'LMB' }); T.text('the obvious way', x0 + 4, y1 - 36, 36, WHITE, { a: a * dimd * in_(st - .3), al: 'left', font: 'LMI' }); }
    if (t > L(8) && t < L(9) + .4) { const a = out(L(9)), y = 1286, h = 92, k = eio(cl((t - L(8, 'Hide') - .5) / .8)); const w = 10 * u, xa = 540 - w / 2; g.save(); g.globalAlpha = a * in_(L(8) + .5); g.fillStyle = GOLD; rr(g, xa, y, w, h, 12); g.fill(); g.restore(); T.text('10', xa + w - 52, y + h / 2 + 2, 60, INK, { a: a * in_(L(8) + .5), sh: 0 }); g.save(); g.globalAlpha = a * in_(L(8) + .7); g.fillStyle = PURP; rr(g, lerp(xa + 5 * u, xa + 10, k), lerp(y - 0 + 0, y + 14, k) + (1 - k) * -0, 5 * u, lerp(h, h - 28, k), 10); if (k < .02) { } g.translate(0, 0); g.fill(); g.restore(); T.text('5', lerp(xa + 5 * u, xa + 10, k) + 2.5 * u, y + h / 2 + 2, 52, INK, { a: a * in_(L(8) + .7), sh: 0 }); }
    if (t > Q.go1) { const a = out(end), y = 1262, h = 78; T.text('the trick', x0 + 4, y - 36, 36, WHITE, { a: a * in_(Q.go1 - .1), al: 'left', font: 'LMI' }); const M = [[2, BLUE, Q.go1, 1.3], [1, GREEN, Q.bk1, .8], [10, GOLD, Q.go2, 2.2, ''], [2, BLUE, Q.bk2, 1.2], [2, BLUE, Q.go3, 1.4]]; const [x, tot] = bar(M, y, h, a, { sum: 1 }); if (t > Q.go2) { const k = cl((t - Q.go2) / 2.2), xs = x0 + 3 * u + 8; g.save(); g.globalAlpha = a; g.fillStyle = PURP; rr(g, xs, y + 12, Math.max(4, Math.min(5 * u, (10 * u - 4) * k)), h - 24, 8); g.fill(); g.restore(); if (k > .5) { T.text('5', xs + 2.5 * u, y + h / 2 + 2, 42, INK, { a, sh: 0 }); g.save(); g.restore(); T.text('10', x0 + 3 * u + 8 * u, y + h / 2 + 2, 48, INK, { a, sh: 0 }); } } }
    if (t > L(12, '17')) T.answer('17 minutes', 650, t < end ? t - L(12, '17') : -1);
  },
  shots: `
1 cam path long static | a:nerv, m:flat+call | #whoosh:.6 ; #owl:.5
2 cam path long static | a:scared+show, b:sus+cross, v:bored+hips, m:flat+call | #wind:.5 ; #creak:.6@broken
3 cam path long static | a:happy+show@intern, b:smile+hip1@analyst, v:smug+hips@VP, m:flat+call | #ding:.5@1 ; #ding:.5@2 ; #ding:.5@5 ; #bell:.6@10
4 cam path long static | a:focus+show, b:sus+chin, v:sus+think | #creak:.5@holds ; #tick@torch
5 cam path long static | a:worry+show, b:focus+think, v:focus+chin | #count:.5
6 cam path long static | a:nerv+show | -
7 cam path long static | a:run>1.15/.2/90~.5+scared, a:run>-1.15/.2/-90~.45+sweat@walk, a:run>1.15/.2/90~.45@everybody, a:run>-1.08/.3/40~.5+tired@That | #paper:.5 ; #wrong:.6@19
8 cam path long static | v:smug+pointL>m@sending, m:flat+call, a:sus+show, b:happy+pointup | #ding@Hide ; #pop@inside
9 cam path long static | a:walk>1.42/.3/-20~1.4+happy+show@go, b:walk>1.1/-.3/-25~1.3+happy@go, a:run>-1.1/.3/-70~.8+focus+show@runs | #creak:.6@go ; #tick@2 ; #swish@runs ; #tick@3
10 cam path long static | v:walk>1.75/.32/-25~2.1+nerv+show, m:walk>2.05/-.25/-15~2.3+flat+call, a:happy+thumbs2 | #creak ; #tick@13
11 cam path long static | b:walk>-1.3/-.25/-60~1.2+smile+show@brings, v:tired+rest, m:flat+call | #creak:.6@brings ; #tick@15
12 cam path long static | a:walk>1.15/.32/-10~1.4+happy+show, b:walk>1.42/-.3/-10~1.4+happy | #creak:.6 ; #fanfare:.6@17
13 cam path long static | m:flat+call | #beep:.5
14 cam path long static | m:happy+call | #pop:.6@simplytk.com ; #ding@link
`,
});

// ------------------------------------------------------------------ 35 · fastest riders · a clean white board game, seen from above
const L_ = { blue: '#2f5bff', org: '#e2541b', grn: '#17914c', red: '#e0383e', gold: '#d18a00' };
DQ.QQ35 = quant({
  light: 1, mood: 'day', look: { sun: [-.5, 1, .45], key: [.86, .82, .74], sky: [.40, .43, .52], ground: [.34, .34, .38], bgt: [.74, .85, .97], bgb: [.74, .85, .97], vig: .16, bloom: .06, fogm: 0 }, floor2: '196,220,246', dark: (s, t) => t < 2.2 || t > s.wt(12) - .05, music: 'funk*.6', num: { 25: L_.blue, 3: L_.org, 5: L_.blue, 6: L_.blue, 7: L_.org }, gaps: [[6, 1.6], [7, .25], [5, .35], [11, .3]],
  cast: { l: ['s1 h:bun/ginger t:pj/lilac/white l:lilac f:pink g', 30, .12, 0, { to: 'cam', arm: 'cross' }] },
  set(s) {
    const Z = .92, GC = ['#2f5bff', '#e2541b', '#17914c', '#8a4fd0', '#e0a100'], C0 = [2, 0, 4, 1, 3], R0 = [[3, 0, 4, 2, 1], [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [2, 3, 1, 4, 0], [0, 2, 4, 1, 3]];
    s.add(B(90, .1, 70, '#c3dcf7', 0, -.36, 0, { cast: false }), R(5.1, .26, 5.1, '#ffffff', 0, -.26, 0, .12), R(4.86, .02, 4.86, '#b9c6da', 0, 0, 0, .01));
    const tiles = N(25, i => { const m = R(.84, .06, .84, (i + Math.floor(i / 5)) % 2 ? '#f7f8fb' : '#dfe7f3', 0, 0, 0, .05); m.position.set((i % 5 - 2) * Z, .02, (Math.floor(i / 5) - 2) * Z); s.add(m); m.c0 = [m.material.r, m.material.g, m.material.b]; return m; });
    const bn = plate('OPTIVER', 'Fastest riders #35', 4.4, 2.15, { bg: '#f0562a', c: '#ffffff', d: .1, ly: .36, lw: .82, fz: .1 }).at(0, 2.35, -3.5).rx(-.18); s.add(bn, ...[-1, 1].map(q => C(.07, .07, 1.75, '#15233f', q * 1.75, -.3, -3.4, 10))); s.banner = bn; s.bannerW = 4.4;
    const skin = ['s2', 's5', 's1', 's7', 's3', 's6', 's4'], hair = ['buzz/black', 'buzz/brown', 'buzz/blond', 'buzz/ginger', 'buzz/dark'], TC = ['royal', 'orange', 'green', 'purple', 'gold'];
    const ID = s.ID = []; for (let i = 0; i < 5; i++) for (let p = 0; p < 5; p++) { const e = s.extra(`${skin[(i * 3 + p) % 7]} h:${hair[(i + p * 2) % 5]} t:tee/${TC[i]} l:char f:white`, 0, 0, 0, { sc: .56, act: 'still' }); G(R(.4, .38, .3, GC[i], 0, -.02, -.3, .04), R(.41, .05, .31, shade(GC[i], .78), 0, .34, -.3, .02), B(.2, .02, .005, '#ffffff', 0, .16, -.452)).in(e.b); G(S(.285, GC[i], 0, .19, -.02, 2).sc(1, .7, .95), R(.5, .04, .14, shade(GC[i], .78), 0, .14, .22, .015), R(.07, .03, .42, '#ffffff', 0, .37, -.02, .01)).in(e.h); ID.push({ i, p, e }); }
    const crown = G(C(.21, .19, .1, '#ffc52e', 0, 0, 0, 12), ...N(6, i => C(0, .055, .13, '#ffc52e', cos(i * TAU / 6) * .17, .1, sin(i * TAU / 6) * .17, 4)), ...N(6, i => S(.025, '#e0383e', cos(i * TAU / 6) * .2, .05, sin(i * TAU / 6) * .2, 0))); s.add(crown);
    // the customer
    s.add(B(6, 4, .2, '#b8614a', 30, -.3, -.75), ...N(9, i => B(6, .02, .21, '#a4523d', 30, .1 + i * .4, -.75)), PR.door(29.42, 0, -.62, 0, { c: '#2f7f86', w: 1.16, h: 2.2 }), R(1.3, .03, .6, '#8a7a5a', 30, 0, .15, .01), sign('GO AWAY', 1.0, .22, { d: 0, bg: '#8a7a5a', c: '#f4efe4', font: 'InterX' }, 30, .035, .15).rx(-PI / 2), B(20, .1, 8, '#cfc8ba', 30, -.1, 0), PR.lampF ? PR.plant(31.3, -.2, { h: 1.1 }) : null, sign('35', .3, .3, { bg: '#ffffff', c: '#1b1626', font: 'Serif', d: .02 }, 28.95, 1.9, -.62));
    const w = (n, q, o = 0) => s.wt(n, q) + o; const A = s.A7 = { sort: w(6) + .35, line: w(6, 'line') - .1, six: w(7) + .1, col: w(7, 'winners') + .1, king: w(7, 'fastest') - .1, a4: w(8, 'home') - .1, de: w(9, 'out') - .1, db: w(9, 'everyone'), bc: w(10, 'Keep') + .3, last: w(11, 'last') - .3, top: w(11, 'top') };
    // when each rider goes home (if ever): three people are already faster
    const off = (i, p) => i + p === 0 ? 1e9 : i === 0 ? (p >= 3 ? A.a4 + (p - 3) * .15 : 1e9) : i >= 3 ? (p === 0 ? A.de + (i - 3) * .15 : A.db + (p - 1) * .13 + (i - 3) * .06) : (i + p <= 2 ? 1e9 : A.bc + (i === 1 ? p - 2 : p + 1) * .16); s.off = off;
    for (const { i, p } of ID) { const o = off(i, p); if (o < 1e8) s.sfx.push({ n: 'pop', t: o, g: .35 }); } for (let i = 0; i < 5; i++) s.sfx.push({ n: 'swish', t: A.sort + i * .42, g: .5 }); s.sfx.push({ n: 'slide', t: A.col, g: .6 });
    s.rpos = (i, p, t) => { const a = A.sort + C0[i] * .42, kr = eio((t - a) / .75), kc = eio((t - A.col) / .9); return [(lerp(C0[i], i, kc) - 2) * Z, (lerp(R0[i][p], p, kr) - 2) * Z, kr, kc]; };
    const hi = [-.12, 13.7, 11.9], lo = [-.12, .15, .32]; glide(s, [[{ t: 0 }, [0, 4.6, 8.6], [0, 2.3, -3.5], 34], [{ t: .9 }, hi, lo, 34, 2.1], [3, [1.6, 11.6, 12.4], [0, .15, .2], 34, 1.8], [4, hi, lo, 34, 1.6], [5, [-1.5, 12.2, 11.9], [0, .15, .25], 34, 3], [6, [3.4, 9.4, 12.9], [0, .2, .15], 34, 1.8], ['6@Then', hi, lo, 34, 1.8], ['7@Whoever', [-1.65, 8.5, 2.9], [-1.5, .5, -.8], 34, 1.5], [8, [-1.5, 9.1, 3.9], [-1.35, .2, .0], 34, 1.4], [9, hi, lo, 34, 1.5], ['10@only', [-.9, 8.4, 3.5], [-.9, .3, -.55], 34, 1.7], ['11@The', hi, lo, 34, 1.4], [12, [30.15, 1.55, 4.0], [30, 1.22, 0], 30, 0]]);
    return (t, c) => {
      const demo = cl((t - w(3) - .2) / .3) * (1 - cl((t - w(3, 'And')) / .3));
      for (const { i, p, e } of ID) { const [x, z, kr, kc] = s.rpos(i, p, t), o = off(i, p), g = cl((t - o) / .4); let y = .08; y += .22 * sin(PI * kr) + (p === 0 ? .34 * eio((t - A.six) / .4) * (1 - eio((t - A.king - .9) / .5)) : 0) + .12 * sin(PI * kc); if (C0[i] === 2) y += demo * .16 * abs(sin(t * 11 + p)); const five = i + p > 0 && i + p <= 2; if (five) y += .34 * eio((t - A.last) / .4) * (1 - cl((t - w(12)) / .1)) + (t > A.last + .4 && t < A.top + 1 ? .05 * abs(sin(t * 12 + i + p * 2)) : 0); e.position.set(x, y - .5 * g, z); e.scale.setScalar(.56 * Math.max(.001, 1 - ei(g))); e.visible = g < 1; e.rotation.y = g * 2; e.b.position.y += kr > 0 && kr < 1 ? .05 * abs(sin(t * 22 + p)) : 0; }
      tiles.forEach((m, q) => { const col = q % 5, row = Math.floor(q / 5); let c1 = m.c0; const set = (h, k) => { const n = parseInt(h.slice(1), 16), v = [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; c1 = c1.map((x, i) => lerp(x, v[i], k)); }; if (t > A.col + .9) { const o = off(col, row); if (o < 1e8) set('#c2c8d4', cl((t - o) / .4)); else if (col + row === 0) set('#ffd25a', cl((t - A.king) / .3)); else set('#a9d4ff', cl((t - w(10, '5') + .1) / .4)); } if (demo && col === 2) set('#bcd8ff', demo); [m.material.r, m.material.g, m.material.b] = c1; });
      const [x, z] = s.rpos(0, 0, t), ck = back((t - A.king) / .35); crown.visible = t > A.king; crown.position.set(x, 1.12 + s.ID[0].e.position.y + .3 * (1 - cl((t - A.king) / .3)), z - .02); crown.scale.setScalar(.62 * Math.max(.01, ck)); crown.rotation.y = t * .8;
    };
  },
  draw(T, t, c, g, s) {
    const L = (n, w) => when(s, w ? `${n}@${w}` : n), in_ = (a, d = .35) => cl((t - a) / d), out = (a, d = .3) => 1 - cl((t - a) / d), A = s.A7, end = L(12) - .02; if (t > end) return; const Y = 1402;
    if (t > L(3, 'stopwatch') - .5 && t < L(4)) { const k = back((t - L(3, 'stopwatch') + .3) / .35) * out(L(4) - .3), x = 540, y = 760; if (k > 0) { g.save(); g.translate(x, y); g.scale(Math.max(.01, k), Math.max(.01, k)); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 40; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 150, 0, TAU); g.fill(); g.shadowBlur = 0; g.lineWidth = 20; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; rr(g, -24, -206, 48, 46, 8); g.fill(); g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(70 * sin(t * 4), -70 * cos(t * 4)); g.stroke(); g.restore(); if (t > L(3, 'stopwatch') + .25) T.cross(x, y, 130, L_.red, cl((t - L(3, 'stopwatch') - .25) / .35), 22); } }
    if (t > L(4) && t < L(6)) T.row([['fewest races', INK, in_(L(4) + .2), 'LMI'], [' = ', INK, in_(L(4) + .5)], ['?', L_.org, in_(L(4) + .7)]], 540, Y, 78, { a: out(L(6) - .3) });
    if (t > L(2, '25') && t < L(4)) T.row([['25', L_.blue], [' riders,  fastest ', INK, 1, 'LM'], ['3', L_.org, in_(L(2, '3'))]], 540, Y, 66, { a: in_(L(2, '25')) * out(L(4) - .1) });
    // finishing places down the side
    if (t > A.line) for (let p = 0; p < 5; p++) { if (T.P([-2.56, .1, (p - 2) * .92])[1] > 1310) continue; const q = T.P([-2.56, .1, (p - 2) * .92]); T.text(['1st', '2nd', '3rd', '4th', '5th'][p], q[0] - 4, q[1], 36, '#3c465c', { a: in_(A.line + p * .08), font: 'LMB', al: 'right' }); }
    if (t > A.king + .3) for (let i = 0; i < 5; i++) { const o = s.off(i, 0); void o; }
    // who has already beaten the fourth rider
    if (t > L(8, '3') - .1 && t < L(9) + .1) { const a = out(L(9) - .2); for (let p = 0; p < 3; p++) { const k = back((t - L(8, '3') + .1 - p * .22) / .3); if (t < L(8, '3') - .1 + p * .22) continue; const q = T.P([-1.84 + .42, .5, (p - 2) * .92]); T.badge(String(p + 1), q[0] + 12, q[1], 34, L_.org, { a, k, tc: '#fff' }); } }
    // a red cross left on every tile that is out
    if (t > A.a4) for (const { i, p } of s.ID) { const o = s.off(i, p); if (t < o || o > 1e8) continue; const q = T.P([(i - 2) * .92, .1, (p - 2) * .92]); if (q[1] > 1310) continue; T.cross(q[0], q[1], 26, L_.red, cl((t - o - .1) / .3), 9); }
    // running total
    if (t > L(6)) { const a = 1, p = [['5', L_.blue, in_(L(6, '5'))], [' + ', INK, in_(A.six)], ['1', L_.blue, in_(A.six + .1)], [' + ', INK, in_(A.last)], ['1', L_.blue, in_(A.last + .1)]].filter(q => q[2] > 0); if (t < L(11, '7') - .1) { const W = T.row([['races:  ', INK, 1, 'LMI'], ...p], 540, Y, 76, { a: in_(L(6) + .2) }); void W; } else T.answer('5 + 1 + 1 = 7 races', Y - 8, t - L(11, '7') + .1, { c: L_.org, z: 82 }); }
  },
  shots: `
1 cam path long static | - | #whoosh:.6
2 cam path long static | - | #count:.5 ; #ding@3
3 cam path long static | - | #tick@5 ; #clock:.6@stopwatch ; #wrong:.5@so
4 cam path long static | - | #ding:.6
5 cam path long static | - | #count:.5
6 cam path long static | - | #whistle:.5
7 cam path long static | - | #whistle:.5 ; #fanfare:.5@fastest
8 cam path long static | - | #tick@3
9 cam path long static | - | #wrong:.4@out
10 cam path long static | - | #ding@5
11 cam path long static | - | #whistle:.5@last ; #bell@7
12 cam path long static | l:happy+clap, l:flat+cross@Where's | #door:.5
13 cam path long static | l:angry+hips | #pop:.6@simplytk.com ; #ding@link
`,
});

// ------------------------------------------------------------------ 47 · three phones · a blueprint, with one very real person on it
const CY = '#93e4ff';
DQ.QQ47 = quant({
  mood: 'night', look: { sun: [-.5, .9, .8], key: [1.1, 1.15, 1.25], sky: [.5, .6, .85], ground: [.3, .36, .55], bgt: [.03, .11, .27], bgb: [.05, .16, .36], bloom: .3, vig: .4, exp: 1 }, scrim: .4, music: 'doc*.7', num: { 9: GOLD, 37: GOLD, 8: CY, 36: CY, 29: GREEN, 129: GOLD, 92: RED, 100: WHITE, 3: GOLD }, gaps: [[6, 1.6], [7, .3], [5, .35], [10, .3], [11, .35]],
  cast: { j: ['s2 h:quiff/brown t:hoodie/orange l:navy f:white', .1, .12, 14, { to: 'cam', arm: 'hold' }] },
  set(s) {
    const F_ = .08, H = 8, LN = '#a9dcff!'; s.F_ = F_; s.P.j.root.scale.setScalar(.84);
    const grid = (g, W, HH) => { g.fillStyle = '#0c2f66'; g.fillRect(0, 0, W, HH); for (let i = 0; i <= 60; i++) { g.strokeStyle = i % 5 ? 'rgba(150,200,255,.10)' : 'rgba(150,200,255,.24)'; g.lineWidth = i % 5 ? 1.5 : 2.5; g.beginPath(); g.moveTo(i * W / 60, 0); g.lineTo(i * W / 60, HH); g.moveTo(0, i * HH / 60); g.lineTo(W, i * HH / 60); g.stroke(); } };
    s.add(texq(30, 30, grid, 0, 6, -5, 0, { glow: 1, res: 60 }), G(texq(30, 30, grid, 0, 0, 0, 0, { glow: 1, res: 60 }).rx(-PI / 2)).at(0, -.02, 0));
    // the building, drawn floor by floor
    const bx = -1.55, bw = 1.9, bd = 1.1; const face = (g, W, HH) => { g.fillStyle = '#12407f'; g.fillRect(0, 0, W, HH); for (let i = 1; i < 100; i++) { const y = HH - i * HH / 100; g.strokeStyle = i % 10 ? 'rgba(170,220,255,.28)' : 'rgba(200,232,255,.95)'; g.lineWidth = i % 10 ? 1.4 : 3; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } for (const x of [.2, .4, .6, .8]) { g.strokeStyle = 'rgba(170,220,255,.18)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x * W, 0); g.lineTo(x * W, HH); g.stroke(); } g.fillStyle = '#d7edff'; g.font = `${HH * .021}px LM`; g.textAlign = 'left'; g.textBaseline = 'bottom'; for (let i = 10; i < 100; i += 10) g.fillText(String(i), W * .04, HH - i * HH / 100 - 3); };
    s.add(B(bw, H, bd, '#0e3670', bx, 0, 0), texq(bw, H, face, bx, H / 2, bd / 2 + .005, 0, { glow: 1, res: 210 })); const X0 = bx - bw / 2, X1 = bx + bw / 2, Z1 = bd / 2 + .01; for (const [a, b] of [[[X0, 0, Z1], [X0, H, Z1]], [[X1, 0, Z1], [X1, H, Z1]], [[X0, H, Z1], [X1, H, Z1]], [[X0, 0, Z1], [X1, 0, Z1]], [[X1, 0, -Z1], [X1, H, -Z1]], [[X1, H, -Z1], [X1, H, Z1]]]) s.add(rod(a, b, .018, LN, 5));
    const bn = plate('BLOOMBERG', 'Three phones #47', 3.5, 1.5, { bg: '#05070c', c: '#ffffff', ly: .33, lw: .84, fz: .1 }).at(-1.0, 9.35, .1); s.add(bn, ...[-1, 0, 1].map(q => rod([bx + q * .8, H, 0], [bx + q * .8, 8.62, .06], .035, '#8fb7dd'))); s.banner = bn; s.bannerW = 3.5;
    // the window cleaner's cradle
    const cr = G(B(1.3, .06, .7, '#e9b22e', 0, -.06, 0), ...[-.33, .33].map(z => B(1.3, .03, .03, '#e9b22e', 0, .42, z)), ...[[-.63, -.33], [.63, -.33], [-.63, .33], [.63, .33]].map(([x, z]) => B(.035, .45, .035, '#c4931f', x, -.02, z))); s.add(cr); const cab = [-.45, .45].map(() => { const r = rod([0, 0, 0], [0, 1, 0], .01, '#d7edff', 4); s.add(r); return r; }); s.add(B(2.4, .06, .12, '#8fb7dd', -.35, H + .05, 0));
    const phone = () => { const g = G(R(.2, .4, .03, '#14161d', 0, -.2, 0, .012), Q(.17, .35, '#7fb4ff!', 0, 0, .018)); return g; }; const ph = N(3, i => { const o = phone(); s.add(o); return o; }); const crk = texq(.17, .35, (g, W, HH) => { g.fillStyle = '#10131a'; g.fillRect(0, 0, W, HH); g.strokeStyle = '#dfe9ff'; g.lineWidth = 3; const r = rng('crk'); for (let i = 0; i < 14; i++) { const a = r() * TAU; let x = W * .62, y = HH * .3; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += cos(a + (r() - .5)) * W * .2; y += sin(a + (r() - .5)) * W * .2; g.lineTo(x, y); } g.stroke(); } }, 0, 0, .021, 0, { res: 700 }); crk.in(ph[0]); crk.visible = false;
    const sh = N(16, i => { const m = B(.05, .012, .05, i % 2 ? '#9cc8ff' : '#23262f'); s.add(m); m.visible = false; const r = rng('sh' + i); m.v = [(r() - .5) * 2.6, 1.4 + r() * 1.8, r() * 1.6]; return m; });
    const w = (n, q, o = 0) => s.wt(n, q) + o; const A = s.A = { demo: w(3, 'breaks') - .6, d37: w(7, 'Drop') + .5, br: w(8, 'breaks'), up: w(9, 'go') - .1, all: w(10) + .4 };
    // drops: [release, floor, breaks?]
    s.D = [[A.demo, 62, 1], [A.br - .75, 37, 1], [w(9, 'survives') - .75, 37, 0]]; for (const [a, , k] of s.D) s.sfx.push({ n: 'slidedown', t: a, g: .4 }, { n: k ? 'crash' : 'boing', t: a + .72, g: k ? .8 : .7 });
    const LV = [[-9, 62], [A.d37 - .6, 37, .9], [A.up, 66, 1.3], [A.all + .3, 88, .8], [w(12), 37, 0]]; s.lift = t => { let v = 62; for (const [a, f, d] of LV) if (t >= a) v = d ? lerp(v, f, eio((t - a) / d)) : f; return v; };
    const far = [.42, 4.3, 25.5], fl = [.42, 3.56, 0]; glide(s, [[{ t: 0 }, [-1.0, 9.4, 9.9], [-1.0, 9.2, .1], 34], [{ t: .9 }, far, fl, 34, 2.1], [2, [.75, 6.0, 6.5], [.15, 5.7, 0], 32, 1.6], ['2@building', far, fl, 34, 1.5], [5, [.75, 5.9, 6.6], [.2, 5.45, 0], 32, 1.7], [6, far, fl, 34, 1.6], [7, [.7, 2.7, 13.6], [.5, 1.95, 0], 34, 1.6], [9, far, fl, 34, 1.6], [10, [.6, 4.6, 29.5], [.6, 4.12, 0], 34, 1.6], [12, [.55, 4.25, 3.7], [.12, 4.0, .1], 30, .9]]);
    return (t, c) => {
      const f = s.lift(t), y = f * F_; cr.position.set(.1, y, .12); cab.forEach((r, i) => setRod(r, [.1 + (i ? .6 : -.6), y + .4, .12], [.1 + (i ? .6 : -.6), H + .06, .05])); const j = s.P.j; j.root.position.y = y; j.root.scale.setScalar(.84); j.root.updateMatrixWorld(true);
      const hv = new THREE.Vector3(); j.arms[1].grip.getWorldPosition(hv); const show = t > w(2, '3') - .1 && t < w(3) + .3; ph.forEach((o, i) => { o.visible = false; o.scale.setScalar(.62); o.rotation.set(0, 0, 0); }); sh.forEach(m => m.visible = false); crk.visible = false;
      if (show) ph.forEach((o, i) => { const k = back((t - w(2, '3') + .1 - i * .16) / .35); if (t < w(2, '3') - .1 + i * .16) return; o.visible = true; o.scale.setScalar(.95 * Math.max(.01, k)); o.position.set(-.34 + i * .44, y + 1.72 + .03 * sin(t * 3 + i), .5); o.rotation.y = .5 * sin(t * 1.8 + i); }); else { ph[0].visible = true; ph[0].position.copy(hv).add(new THREE.Vector3(0, .06, .05)); }
      for (const [a, fl_, brk] of s.D) { const q = t - a; if (q < 0 || q > (brk ? 2.4 : 2.2)) continue; const o = ph[1]; o.visible = true; o.scale.setScalar(.8); const y0 = fl_ * F_ + .3, x = .98; if (q < .72) { o.position.set(x, lerp(y0, .16, (q / .72) ** 2), .5); o.rotation.z = q * 9; o.rotation.x = q * 5; } else if (brk) { o.visible = false; const e = q - .72; sh.forEach(m => { const yy = .05 + m.v[1] * e - 4.2 * e * e; m.visible = true; m.position.set(x + m.v[0] * Math.min(e, .7), Math.max(.012, yy), .5 + m.v[2] * Math.min(e, .7) * .5); m.rotation.set(yy > .012 ? e * 9 : 0, m.v[0] * 4, yy > .012 ? e * 7 : 0); m.scale.setScalar(1.5 * (1 - cl((e - 1.2) / .4))); }); } else { const e = q - .72; o.position.set(x + e * .1, .16 + abs(sin(e * 7)) * .5 * Math.exp(-e * 2.4), .5); o.rotation.z = .3 * sin(e * 8) * Math.exp(-e * 2); } }
      if (t > w(12)) { crk.visible = true; ph[0].scale.setScalar(1.05); ph[0].position.set(hv.x + .02, hv.y + .08, hv.z + .1); ph[0].rotation.set(-.1, .1, .12); }
    };
  },
  draw(T, t, c, g, s) {
    const L = (n, w) => when(s, w ? `${n}@${w}` : n), in_ = (a, d = .4) => cl((t - a) / d), out = (a, d = .3) => 1 - cl((t - a) / d), A = s.A, F_ = s.F_, end = L(12) - .1; const xb = 1.12, z = .3, Y = 1330;
    const lev = (f, col, a, label, x1 = xb + .1) => { if (a <= 0) return; T.line([-2.5, f * F_, .58], [x1, f * F_, .58], col, 5, { a, k: eio(cl(a * 1.4)), dash: [16, 12] }); if (label) { const p = T.P([-2.62, f * F_, .58]); T.text(label, p[0] - 8, p[1], 54, col, { a, al: 'right', font: 'KM' }); } };
    const span = (f0, f1, col, label, sub, a, x = xb, o = {}) => { if (a <= 0) return; T.dim([x, f0 * F_ + .02, z], [x, f1 * F_ - .02, z], '', col, { k: a, a: o.a ?? 1 }); const p = T.P([x + .16, (f0 + f1) / 2 * F_, z]); T.text(label, p[0], p[1] - (sub ? 24 : 0), o.z || 56, col, { a: cl(a * 2 - .8) * (o.a ?? 1), al: 'left', font: 'KM' }); if (sub) T.text(sub, p[0], p[1] + 30, 38, WHITE, { a: cl(a * 2 - .8) * (o.a ?? 1), al: 'left', font: 'LM' }); };
    if (t > L(2, 'building') && t < L(5) + .4) { const a = out(L(5) - .05); T.dim([1.35, 0, z], [1.35, 8, z], '', WHITE, { k: in_(L(2, '100') - .2, .8), a }); const p = T.P([1.52, 4.4, z]); T.text('100', p[0], p[1] - 28, 84, WHITE, { a: a * in_(L(2, '100') + .3), al: 'left', font: 'KM' }); T.text('floors', p[0], p[1] + 36, 46, WHITE, { a: a * in_(L(2, '100') + .3), al: 'left', font: 'LM' }); }
    if (t > L(3) && t < L(4) + .1) { const a = in_(L(3, 'highest')) * out(L(4) - .2); lev(62, GOLD, a); }
    if (t > L(4) && t < L(6)) { const a = in_(L(4)) * out(L(6) - .3), b = in_(L(5) + .5); T.panel(540, Y - 34 * b, 760, 118 + 78 * b, a); T.row([['3', GOLD], [' phones,  ', WHITE, 1, 'LM'], ['100', GOLD], [' floors', WHITE, 1, 'LM']], 540, Y - 78, 58, { a: a * b }); } if (t > L(4) && t < L(6)) T.row([['fewest drops', WHITE, in_(L(4) + .2), 'LMI'], [' = ', WHITE, in_(L(4) + .5)], ['?', GOLD, in_(L(4) + .7)]], 540, Y, 78, { a: out(L(6) - .3) });
    if (t > L(6) && t < L(7)) T.panel(540, Y, 760, 118, in_(L(6, '9') - .2) * out(L(7) - .2)); if (t > L(6) && t < L(7)) T.row([['9', GOLD, in_(L(6, '9'))], [' drops  →  ', WHITE, in_(L(6, 'drops')), 'KM'], ['?', CY, in_(L(6, 'floors'))], [' floors', WHITE, in_(L(6, 'floors')), 'KM']], 540, Y, 78, { a: out(L(7) - .2) });
    const tt = L(7, '37'), wideUp = t > L(9) + .2;
    if (t > tt - .1 && t < end) { const a = out(end); lev(37, GOLD, a * in_(tt - .1), '37'); if (t > L(8)) { span(0, 36, CY, '36 floors', '2 phones, 8 drops', in_(L(8, 'floors') - .7, .7), xb, { a: a * (t > L(10) ? .95 : 1), z: t > L(9) ? 48 : 58 }); if (t < L(9)) { const q = in_(L(8, "That's") - .1) * out(L(9) - .2); g.save(); g.globalAlpha = q * .9; g.fillStyle = '#081d42'; rr(g, 60, Y - 92, 960, 92, 18); g.fill(); g.restore(); T.text('8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 36', 540, Y - 44, 58, CY, { a: q, font: 'KM' }); } }
      if (t > L(9)) { const b = L(9, '29'); T.dim([-1.75, 37.6 * F_, .6], [-1.75, 65.4 * F_, .6], '', GREEN, { k: in_(b - .1, .7), a: a * out(L(10) + .1) }); const p = T.P([-1.62, 51.5 * F_, .6]); T.text('+29', p[0], p[1], 64, GREEN, { a: a * in_(b + .3) * out(L(10) + .1), al: 'left', font: 'KM' }); lev(66, GOLD, a * in_(b + .3), '66'); span(38, 65, CY, '28 floors', '2 phones, 7 drops', in_(b + .7, .6), xb, { a, z: 48 }); }
      if (t > L(10)) { const b = L(10) + .3; [[88, 67, 87], [104, 89, 103], [115, 105, 114], [122, 116, 121], [126, 123, 125], [128, 127, 127.8], [129, 128.4, 129]].forEach(([f, lo, hi], i) => { const q = in_(b + i * .17, .25); if (f <= 88) lev(f, GOLD, a * q, '88'); if (q) T.dim([xb, lo * F_ + .02, z], [xb, hi * F_, z], '', CY, { k: q, a }); }); const p = T.P([xb + .2, 129 * F_, z]); T.text('129', p[0], p[1], 78, GOLD, { a: a * in_(L(10, '129') - .1), al: 'left', font: 'KM' }); const h = in_(L(10, '8') - .1); T.line([-2.5, 8, .58], [4.7, 8, .58], WHITE, 4, { a: a * h, k: h, dash: [6, 12] }); T.dim([4.1, 0, z], [4.1, 92 * F_, z], '', RED, { k: in_(L(10, '8'), .8), a }); const r = T.P([3.1, 92 * F_, z]); T.text('92', r[0], r[1] + 60, 62, RED, { a: a * in_(L(10, '92') - .1) * 0, font: 'KM' }); const m = T.P([4.26, 58 * F_, z]); T.text('92', m[0], m[1], 66, RED, { a: a * in_(L(10, '92') - .1), al: 'left', font: 'KM' }); const e = T.P([4.1, -.25, z]); T.text('8 drops', e[0], e[1] + 8, 38, RED, { a: a * h, font: 'LM' }); const e2 = T.P([xb, -.25, z]); T.text('9 drops', e2[0], e2[1] + 8, 38, GOLD, { a: a * in_(b), font: 'LM' }); } }
    if (t > L(11, '9')) T.answer('9 drops', 1230, t < end - .1 ? t - L(11, '9') + .05 : -1);
  },
  shots: `
1 cam path long static | j:nerv+hold | #whoosh:.6 ; #wind:.4
2 cam path long static | j:happy+present@3, j:shock+hold+look>down@building | #pop@3 ; #tick@100
3 cam path long static | j:focus+hold, j:nerv+offer@survive, j:shock+headhold@breaks | #tick@highest
4 cam path long static | j:worry+hold | #ding:.6
5 cam path long static | j:worry+think | #count:.5
6 cam path long static | j:focus+think | #tick@9
7 cam path long static | j:focus+offer@from | #tick ; #ding@37
8 cam path long static | j:nerv+offer, j:sad+headhold@you've | #tick@two ; #ding@That's
9 cam path long static | j:happy+cheer@survives, j:smile+hold@go | #ding@29
10 cam path long static | j:focus+count | #count ; #ding@129 ; #wrong:.5@92
11 cam path long static | j:proud+hold | #bell@9
12 cam path long static | j:sad+hold+look>cam | #sad:.4
13 cam path long static | j:sad+hold | #pop:.6@simplytk.com ; #ding@link
`,
});
export default DQ;
