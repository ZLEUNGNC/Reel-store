// 9 · runaway train · the 3D look as a four-colour Swiss poster (filter: swiss)
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, sign, THREE } from '../../core/base2.mjs';
import { flat, W, H, box, text, row, stroke, ring, arc3, dot, fill, hs, floor } from '../../core/flat.mjs'; import { plate, glide } from '../../core/quant.mjs'; import * as PX from '../../core/gfx.mjs'; import { swiss } from '../../core/filters.mjs'; import { X } from './poster.mjs';
const RR = '#e8261c', K_ = '#111111', P_ = '#f4f1ea', Y = '#ffc400'; const RED = '#f0281e', BLK = '#0c0c0c', WHT = '#ffffff', YEL = '#ffc814'; const U = .5, X0 = -2;
function train() { const o = G(), car = (x, L, front) => G(R(L, 1.02, .92, RED, x - L / 2, .2, 0, front ? .16 : .08), B(L - .1, .1, .94, YEL, x - L / 2, .42, 0), ...N(front ? 3 : 5, i => B(.27, .34, .94, front && !i ? BLK : WHT, x - .42 - i * .42, .68, 0)), ...N(front ? 4 : 5, i => C(.15, .15, .98, BLK, 0, -.49, 0, 16).rx(PI / 2).at(x - .3 - i * (L - .6) / (front ? 3 : 4), .15, 0)), B(L - .2, .08, .8, BLK, x - L / 2, .2, 0)); o.add(car(0, 2.0, 1), B(.04, .36, .62, BLK, .0, .72, 0), S(.09, WHT, .0, .4, .3, 1), S(.09, WHT, .0, .4, -.3, 1), ...N(5, i => car(-2.08 - i * 2.28, 2.2, 0))); return o; }
export default flat({
  solid: true, mood: 'day', look: { sun: [-.5, 1, .7], key: [1.25, 1.25, 1.25], sky: [.62, .62, .62], ground: [.45, .45, .45], bgt: [.97, .97, .97], bgb: [.97, .97, .97], bloom: 0, vig: 0, ao: .3, aor: .2, sat: 1.1, blur: 0 }, deep: 90, post: swiss, music: 'techno*.55', gaps: [[2, .3], [5, .25], [6, .45], [8, .35], [9, .2], [11, .2]],
  num: {}, capt: { font: 'InterX', z: 92, c: (s, t) => t > s.wt(2, 'train') - .3 && t < s.wt(3) - .02 ? P_ : K_, c2: RR, mode: 'one', y: 1560, sp: -4, link: RR, mw: 3, mc: 15, max: 700 }, capt2: { c: P_, link: '#ffffff' },
  fin: { back: (g, a) => { g.fillStyle = RR; g.fillRect(0, 0, W * eo(a), H); }, w1: P_, w2: K_, w3: 'rgba(244,241,234,.7)', bell: P_, chip: P_, chipT: K_, chipI: K_, box: P_, boxT: K_, go: K_, font: 'InterX', r: 0, way: 0, rows: ['Quant questions', 'OA prep', 'Interview prep'] },
  cast: { y: ['s1 h:side/black t:suit/black/white/red l:black f:black nomark', -.5, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], v: ['s1 h:buzz/black t:shirt/white l:black f:black nomark hat:cap/black mo:black', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  setup(s) {
    const L = (n, w, o = 0) => s.wt(n, w) + o; s.P.y.root.scale.setScalar(.82); s.P.v.root.scale.setScalar(.62); s.add(D(2.05, YEL, .3, 1.55, -7, 60));
    const seg = N(8, i => { const o = B(U - .035, .13, 1.1, BLK, X0 + (i + .5) * U, -.13, 0); s.add(o); return o; }); s.add(B(4, .05, 1.12, BLK, 0, -.13, 0)); const rails = [-1, 1].map(q => B(40, .05, .05, BLK, 0, 0, q * .3)); s.add(...rails); const mark = N(8, i => { const o = B(U - .035, .02, 1.12, YEL, X0 + (i + .5) * U, .004, 0); o.visible = false; s.add(o); return o; });
    s.add(B(16, 7, 1.12, BLK, X0 - 8, -7, 0), B(16, 7, 1.12, BLK, 2 + 8, -7, 0)); // the two cliffs, and struts under the bridge
    const bn = plate('JANE STREET', 'Runaway train #9', 3.5, 1.7, { bg: '#ffffff', c: BLK, c2: BLK, frame: BLK, res: 460, fz: .125, lw: .8, ly: .4 }).at(0, 4.5, -.9); s.add(bn, ...[-1, 1].map(q => B(.1, 5.2, .1, BLK, q * 1.72, 0, -1.02))); const tr = train(); s.add(tr); const path = G(...N(9, i => B(.62, .1, .7, YEL, -2.7 + i * .68, 0, 0)), ...[-1, 1].map(q => B(6.1, .05, .05, BLK, 0, .42, q * .33)), ...N(10, i => B(.05, .44, .05, BLK, -3 + i * .67, 0, .33))).at(1.4, -1.0, 1.5); s.add(path); const sg = G(sign('FOOTPATH', 1.5, .42, { bg: YEL, c: BLK, font: 'InterX', d: .04 }, 0, .62, 0), B(.07, 1.1, .07, BLK, 0, -.5, 0)).at(1.75, -.62, 1.62); s.add(sg);
    // tau = pieces of bridge you have run. The train's front is 12 pieces short of the bridge when you start
    const A3b = L(3), A3f = L(3, 'Run#2'), t7 = L(7), e7 = L(7, 'moment', .1), t8 = L(8, 'run'), e8 = L(8, '6', .1), t9 = L(9), e9 = L(9, 'together', .25), t10 = L(10); s.M = { t7, e7, t8, e8, t9, e9 };
    s.run = t => { if (t < A3b) return { d: 0, tau: 0 }; if (t < A3f) return { d: -1, tau: 3 * cl((t - A3b - .1) / (A3f - A3b - .55)) }; if (t < L(4) - .05) return { d: 1, tau: 5 * cl((t - A3f - .1) / (L(4) - A3f - .55)) }; if (t < t7) return { d: 0, tau: 0 }; if (t < t8 - .15) return { d: -1, tau: 3 * cl((t - t7 - .15) / (e7 - t7 - .15)) }; if (t < t9 + .3) return { d: 1, tau: 3 * cl((t - t8) / (e8 - t8)) }; return { d: 1, tau: 3 + 2 * cl((t - t9 - .3) / (e9 - t9 - .3)) }; };
    s.wipes = [A3f - .22, L(4) - .2, t8 - .3, t7 - .12]; s.sfx.push({ n: 'train', t: L(2, 'train', -.1), g: .7 }, { n: 'horn', t: A3b + .5, g: .5 }, { n: 'whoosh', t: A3f - .2, g: .5 }, { n: 'train', t: t7 + .3, g: .5 }, { n: 'whoosh', t: t8 - .3, g: .5 }, { n: 'train', t: t9 + .3, g: .6 }, ...N(8, i => ({ n: 'tick', t: L(6, '8') + i * .07, g: .5 })));
    const far = [0, 2.3, 14.8], fl = [0, 1.42, 0]; glide(s, [[{ t: 0 }, [0, 4.5, 10.4], [0, 4.46, -.9], 34], [{ t: .95 }, far, fl, 34, 1.9], [2, [-.3, 1.5, 6.4], [-.4, .82, 0], 34, 1.6], ['2@train', [-5.8, 1.7, 9.2], [-8.6, 1.0, 0], 34, 1.0], [3, far, fl, 34, .8], [11, [1.75, 1.1, 8.4], [1.75, .02, 0], 34, .9]], .4);
    return t => { const m = s.run(t), end = t > t10 - .1; const tau = m.tau; let x = -.5 + m.d * tau * U, z = 0, y = 0; const offb = m.d < 0 ? cl((t - (t < A3f ? A3f - .55 : e7) - .02) / .3) : tau >= 5 ? cl((t - (t < L(4) ? L(4) - .5 : e9) - .02) / .35) : 0; if (offb > 0) { x += m.d * .35 * offb; z = 1.15 * offb; y = .5 * sin(PI * offb); } if (end) { x = 2.55; z = 1.05; }
      const extra = m.d < 0 ? (t < A3f ? 0 : 5 * Math.max(0, t - e7)) : tau >= 5 && t > e9 && t < t10 + .8 ? 0 : 0; let fx = X0 - 12 * U + tau * 4 * U + Math.min(extra, 0); if (t > L(2, 'train', -.4) && t < A3b - .2) fx = -8.6 + 1.1 * eo((t - L(2, 'train', -.4)) / 1.6); if (end) fx = 2 + .55 * eo((t - t10 + .1) / 1.0); tr.position.set(fx, .02 + .012 * sin(t * 31) * (tau > 0 && tau < 5 ? 1 : 0), 0);
      const r = s.P.y.root; r.position.set(x, y, z); const mv = tau > 0 && offb < 1 && !end && !(m.d > 0 && tau === 3 && t < t9 + .3 && t > e8 + .1); r.rotation.y = mv ? m.d * 1.2 : t > L(2, 'train') && t < A3b ? -1.0 : 0; s.fast = mv; const v = s.P.v.root; v.position.set(fx - .42, .34, .3); v.visible = t > L(10, 'So'); const cut = L(6, '8') - .1; seg.forEach((o, i) => { const k = cl((t - cut - i * .07) / .15); o.position.y = -.13 + (t > cut && k < 1 ? .1 * sin(PI * k) : 0); }); const cnt = t > t7 && t < t8 - .15 ? [0, 1, 2].filter(i => 2 - i < tau + .02) : t > t8 && t < t9 ? [3, 4, 5].filter(i => i - 3 < tau + .02) : t > t9 && !end ? [6, 7].filter(i => i - 3 < tau + .02) : []; mark.forEach((o, i) => { o.visible = cnt.includes(i); }); path.visible = sg.visible = t > L(11) - .35; const pk = eo((t - L(11) + .35) / .4); path.position.y = -1.0 - 2 * (1 - pk); sg.position.y = -.62 - 2 * (1 - pk); };
  },
  draw(k) { const { g, t, L, on, off, said, s } = k; const P = p => PX.project(s.camL, p), e = t >= k.tE, M = s.M; const big = (str, x, y, z, c, kk, o = {}) => { if (kk <= 0) return; X(g, str, x, y, z, c, { k: kk, ...o }); };
    // labels that belong to the bridge
    if (said(6, '8', -.1) && !said(10)) { for (let i = 0; i < 8; i++) { const kk = back((t - L(6, '8', -.1) - i * .07) / .25), p = P([X0 + (i + .5) * U, -.42, .55]); big(String(i + 1), p[0], p[1], 58, K_, kk); } }
    if (said(6, '3', -.1) && !said(7)) { const p = P([-.5, 1.62, 0]), b = 12 * abs(sin(t * 5)); fill(g, [[p[0] - 44, p[1] - 90 - b], [p[0] + 44, p[1] - 90 - b], [p[0], p[1] - 20 - b]], RR, { smooth: 0 }); }
    if (said(2) && !said(2, 'train', -.2)) big('3/8', 540, 300, 330, RR, back(on(2, '3/8', .3, .35)));
    if (said(2, 'train') && !said(3)) big('TRAIN', 540, 330, 300, K_, back(on(2, 'train')), { max: 980 });
    if (said(3) && !said(4)) { const bk = !said(3, 'Run#2'); big(bk ? '← BACK' : 'FORWARD →', 540, 760, 150, K_, back((t - (bk ? L(3) : L(3, 'Run#2'))) / .25), { max: 900 }); }
    if (said(4) && !said(6)) { big('? ×', 540, 770, 300, RR, back(on(4, 'fast', .3, -.2))); }
    if (said(5) && !said(6)) { const a = back(on(5)); for (const q of [-1, 1]) { g.fillStyle = RR; g.fillRect(740 + q * 74 - 44 * a, 975, 88 * a, 210); } }
    if (said(7) && !said(8, 'run', -.15)) { big('3 pieces', 540, 750, 190, K_, back(on(7, '3', .3, -.1)), { max: 940 }); }
    if (said(8, 'run') && !said(9)) { big('3 pieces', 540, 750, 190, K_, back(on(8, '3', .3, -.1)), { max: 940 }); }
    // two bars side by side: you and the train, over the last stretch
    if (said(9) && !said(10)) { const q = cl((s.run(t).tau - 3) / 2), a = eo(on(9)); g.fillStyle = K_; g.fillRect(70, 640, 235 * a * Math.max(.02, q), 92); X(g, 'you 2', 330 + 0, 690, 84, K_, { al: 'left', a: on(9, '2') }); g.fillStyle = RR; g.fillRect(70, 770, 940 * a * Math.max(.005, q), 92); if (said(9, '8', -.1)) X(g, 'train 8', 100, 818, 84, q > .45 ? P_ : K_, { al: 'left', a: on(9, '8') }); }
    if (said(10) && !said(11)) { big('8 ÷ 2', 540, 700, 230, K_, back(on(10, '8', .3, -.1)) * (said(10, 'So') ? 0 : 1)); if (said(10, 'So')) big('4 ×', 540, 760, 470, RR, back(on(10, '4', .3, -.35))); }
    if (said(11, null, -.3) && t < k.tE + .5) { g.fillStyle = P_; g.fillRect(0, 1478, W, 170); }
    if (!e) for (const w of s.wipes) { const q = (t - w) / .44; if (q > 0 && q < 1) { g.fillStyle = RR; const x = q < .5 ? 0 : W * eo((q - .5) * 2), wd = q < .5 ? W * eo(q * 2) : W - x; g.fillRect(x, 0, wd, H); } } },
  shots: `
1 cam path long static | y:neutral+rest | #punch:.5
2 cam path long static | y:neutral+rest, y:shock+gasp@train | -
3 cam path long static | y:scared+run+run@+0 | -
4 cam path long static | y:think+chin+stand | #tick
5 cam path long static | y:think+think | #tick
6 cam path long static | y:neutral+rest | #tick@3
7 cam path long static | y:scared+run+run | #ding:.4@moment
8 cam path long static | y:scared+run+run@run, y:shock+rest+stand@6 | #ding:.4@6
9 cam path long static | y:scared+run+run@+.3 | #ding:.5@together
10 cam path long static | y:tired+rest+stand | #punch:.7@4
11 cam path long static | y:sus+rest, v:sus+point | -
12 cam path long static | y:flat+facepalm | #pop:.6@simplytk.com ; #ding@link
`,
});
