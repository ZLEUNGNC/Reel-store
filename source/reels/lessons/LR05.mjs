// LR05 overfitting: a tailor's shop. A suit cut round every lump of one mannequin, and a pattern board where the data are pins,
// the straight line is a measuring tape and the overfit curve is a pink thread taken round every single pin.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, setRod, tube, lathe, texq, sign, N, rng, rr, fit, wrap, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const M = process.env.VARY === 'mirror' ? -1 : 1;   // mirrored (kit/vary.py): graphs still read from left to right
const BZ = -1.6, X = x => M * (x / 15 * 2.9 - 1.45), Y = v => 1.3 + v / 14 * 2.35;
const PX = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11.3, 12.3, 13.3, 14.3];
const PY = [4.7, 2.5, 5.4, 6.9, 4.0, 6.7, 5.7, 8.9, 9.4, 7.0, 9.2, 9.9, 9.6, 11.0];
// the straight line: least squares on the first ten
const MX = 5.5, MY = PY.slice(0, 10).reduce((a, b) => a + b) / 10;
const SL = PY.slice(0, 10).reduce((q, v, i) => q + (i + 1 - MX) * (v - MY), 0) / 82.5, line = x => MY + SL * (x - MX);
// the thread: a natural spline through all ten, then it carries on diving
const M2 = (() => { const n = 10, c = [], d = []; c[0] = 0; d[0] = 0; for (let i = 1; i < n - 1; i++) { const r = 6 * (PY[i + 1] - 2 * PY[i] + PY[i - 1]), m = 4 - c[i - 1]; c[i] = 1 / m; d[i] = (r - d[i - 1]) / m; } const M = Array(n).fill(0); for (let i = n - 2; i > 0; i--) M[i] = d[i] - c[i] * M[i + 1]; return M; })();
const END = PY[9] - PY[8] + M2[8] / 6;
const wig = x => { if (x >= 10) { const d = x - 10; return PY[9] + END * d - 3 * d * d; } const i = Math.min(8, Math.floor(x - 1)), a = i + 2 - x, b = x - i - 1; return a * PY[i] + b * PY[i + 1] + ((a ** 3 - a) * M2[i] + (b ** 3 - b) * M2[i + 1]) / 6; };
const XEND = (() => { let x = 10; while (wig(x) > .25 && x < 14) x += .02; return x; })();

export default {
  LR05: lesson('LR05', 'WHAT IS THE\nSHARPE RATIO?', {
    mood: 'warm', music: 'waltz*.6', look: { key: [1.3, 1.12, .9], sky: [.52, .48, .52], exp: 1.08, bloom: .35 },
    end: { mode: 'prob', who: 'tl,cu', arm: ['present', 'facepalm'] }, stk: { qs: [['A model scores 99% on data it trained on and 52% on hidden data. It is…', ['excellent', 'overfit', 'too simple', 'unbiased'], 1]] },
    cast: {
      tl: ['s3 h:side/grey t:vest/black/white/wine l:char g:round mo:grey', -4.05, -.75, 50, { to: 'cu' }],
      cu: ['s2 h:curtain/ginger t:shirt/white/navy l:navy', -2.45, -.7, -12, { to: 'cam' }],
    },
    set(s) {
      const w = (n, q, k) => s.wt(n, q, k);
      // ---- the shop: boards underfoot, a green panelled wall, rolls of cloth on shelves
      s.add(PR.floor(16, 10, '#8a5a38').at(-1, 0, 0), ...N(30, i => B(.02, .006, 10, '#6e4428', -8 + i * .5, .001, 0)));
      s.add(B(16, 6.4, .2, '#1f4a40', -1, 0, BZ - .45), B(16, .12, .26, '#c9a04e', -1, .95, BZ - .42), ...N(20, i => B(.07, .95, .24, '#c9a04e', -8.5 + i * .8, 0, BZ - .42)));
      const COL = ['#8e2b3a', '#24346b', '#d9a92f', '#5b6670', '#e8dcc0', '#2f7f86', '#6a3fa0', '#c4602c'];
      for (const [x0, x1] of [[1.85, 3.9], [-6.6, -4.8]]) for (let row = 0; row < 5; row++) { s.add(B(x1 - x0 + .2, .06, .34, '#5a3822', (x0 + x1) / 2, .9 + row * .7, BZ - .18)); for (let i = 0, x = x0 + .12; x < x1; i++, x += .25) { const c = COL[(i * 3 + row * 5) % 8]; s.add(C(.11, .11, .34, c, x, 1.08 + row * .7, BZ - .35, 12).rx(PI / 2), C(.035, .035, .36, '#c9a472', x, 1.08 + row * .7, BZ - .36, 8).rx(PI / 2)); } }
      for (const x of [-3.4, 0]) s.add(rod([x, 5.2, -.7], [x, 6.4, -.7], .015, '#3a2a1a'), lathe([[.05, .24], [.14, .2], [.4, 0]], '#c9a04e', x, 4.95, -.7, 16), S(.09, '#fff3c4!', x, 4.97, -.7, 1));

      // ---- the mannequin and the suit cut to every one of its lumps
      const LUMP = [[-.27, 1.21, 0, .14], [.22, .82, .05, .14], [.09, 1.0, .12, .11]];
      s.add(C(.28, .32, .06, '#3a2a1a', -3.45, 0, -.8, 16), C(.035, .035, .7, '#3a2a1a', -3.45, 0, -.8, 8), R(.42, .64, .26, '#e8d3ac', -3.45, .66, -.8, .12), C(.06, .08, .12, '#e8d3ac', -3.45, 1.3, -.8, 10), S(.07, '#3a2a1a', -3.45, 1.46, -.8, 1), ...LUMP.map(([x, y, z, r]) => S(r, '#e8d3ac', -3.45 + x, y, -.8 + z, 1)));
      const jacket = () => [R(.48, .66, .32, '#24346b', 0, .65, 0, .07), ...[-1, 1].map(q => R(.13, .58, .16, '#1d2a57', q * .31, .68, 0, .05).rz(q * .12)), B(.17, .3, .02, '#f4f1ea', 0, 1.0, .162), B(.05, .27, .02, '#8e2b3a', 0, 1.0, .176), ...[-1, 1].map(q => B(.05, .36, .02, '#3a4d8c', q * .11, .96, .178).rz(-q * .2)), ...[0, 1].map(i => S(.025, '#d9a92f', .03, .9 - i * .1, .17, 1))];
      const fitted = G(...jacket()); s.add(fitted);
      const suit = G(...jacket(), ...LUMP.map(([x, y, z, r]) => S(r + .02, '#24346b', x, y, z, 1)),);
      s.add(suit);
      const card = (x, y, wd, h, key, draw) => s.add(texq(wd, h, (g, W, H, t) => {
        const u = W / 1000; g.scale(u, u); const hh = H / u; g.fillStyle = '#f7efdc'; g.fillRect(0, 0, 1000, hh); g.strokeStyle = '#8e2b3a'; g.lineWidth = 7; g.setLineDash([24, 14]); g.strokeRect(18, 18, 964, hh - 36); g.setLineDash([]);
        const tx = (q, y_, size, c, font = 'Serif') => { fit(g, q, 900, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, 500, y_); }; draw(tx, t, hh);
      }, x, y, BZ, 0, { key, res: 340 }), B(wd + .1, h + .1, .04, '#5a3822', x, y - h / 2 - .05, BZ - .05));
      const fitText = t => t >= w(6) - .1 ? (t < w(6, 'noise') ? ['not patterns…', ''] : t < w(6, 'curve') ? ['it was', 'NOISE'] : ['learned', 'BY HEART']) : t < w(2, 'instead') ? ['MEMORISE', t < w(2, 'past') ? 'every lump' : 'fits ONE shape'] : t < w(2, 'learning') ? ['someone NEW?', 'DOESN’T FIT'] : ['LEARN', 'the real shape'];
      card(-3.0, 2.6, 2.1, 1.0, t => t > w(3) + 1 && t < w(6) - 1 || t > w(7) + 1 ? -1 : fitText(t).join('|'), (tx, t) => { const [a, b] = fitText(t); tx(a, b ? 140 : 236, 130, '#1b2a63'); if (b) tx(b, 322, 130, '#8e2b3a', 'Anton'); });

      // ---- the pattern board
      s.add(B(3.36, 2.78, .06, '#c9a04e', 0, 1.09, BZ - .12), B(3.24, 2.66, .05, '#8b6440', 0, 1.15, BZ - .085));
      for (let i = 0; i <= 15; i++) s.add(B(.006, Y(14) - Y(0), .004, '#a88a66', X(i), Y(0), BZ - .032));
      for (let v = 0; v <= 14; v += 2) s.add(B(2.9, .006, .004, '#a88a66', 0, Y(v), BZ - .032));
      s.add(B(2.96, .025, .012, '#f4ead0', 0, Y(0) - .012, BZ - .025), B(.025, Y(14) - Y(0), .012, '#f4ead0', X(0), Y(0), BZ - .025));
      const pins = PX.map((x, i) => { const big = i === 10; const m = G(rod([0, 0, -.04], [0, 0, .05], .008, '#d8d8de'), S(big ? .075 : .052, big ? '#ffd23f' : i > 9 ? '#7fd0ff' : '#f7f3ea', 0, 0, .075, 1)).at(X(x), Y(PY[i]), BZ); s.add(m); return m; });
      // the measuring tape
      const tape = G(rod([0, 0, 0], [0, 1, 0], .03, '#f2c230')), marks = N(30, i => B(.008, .03, .012, '#1b1626')); s.add(tape, marks);
      const setTape = (k, to) => { const x0 = .4, x1 = lerp(x0, to, k); tape.visible = k > 0; setRod(tape.children[0], [X(x0), Y(line(x0)), BZ + .03], [X(x1), Y(line(x1)), BZ + .03]); marks.forEach((m, i) => { const x = x0 + i * .5; m.visible = k > 0 && x < x1; m.position.set(X(x), Y(line(x)) - .015, BZ + .062); }); };
      // the thread
      const SEG = 150, xs = N(SEG + 1, i => 1 + i / SEG * (XEND - 1));
      const thread = N(SEG, i => { const m = rod([X(xs[i]), Y(wig(xs[i])), BZ + .05], [X(xs[i + 1]), Y(wig(xs[i + 1])), BZ + .05], .017, '#ff2f7e'); s.add(m); return m; });
      const setThread = to => thread.forEach((m, i) => m.visible = xs[i + 1] <= to + 1e-6);
      // gaps to the two curves
      const small = PY.slice(0, 10).map((v, i) => { const m = rod([X(PX[i]), Y(v), BZ + .06], [X(PX[i]), Y(line(PX[i])), BZ + .06], .012, '#1b1626'); s.add(m); return m; });
      const gS = rod([X(11.3), Y(PY[10]), BZ + .07], [X(11.3), Y(line(11.3)), BZ + .07], .03, '#38e08a!'), gW = rod([0, 0, 0], [0, 1, 0], .022, '#ff3a2a!'); s.add(gS, gW);
      const close = sign('CLOSE', .38, .15, { bg: '#1f7a45', c: '#fff', font: 'InterX' }, X(10.2), Y(11.2), BZ + .12), miles = sign('MILES OFF', .62, .17, { bg: '#c8202f', c: '#fff', font: 'InterX' }, X(13.6), Y(4.2), BZ + .12); s.add(close, miles);
      // the fitting-room curtain over the pins it has not seen
      const curt = G(...N(8, i => C(.085, .095, Y(14) - Y(0) + .06, i % 2 ? '#8e1f35' : '#b02a44', M * i * .13, 0, 0, 10)), B(1.06, .07, .05, '#c9a04e', M * .455, Y(14) - Y(0) + .08)); s.add(curt);
      const lab = (t, x, v, bg, wd = .8) => { const m = sign(t, wd, .2, { bg, c: '#fff', font: 'InterX' }, X(x), Y(v), BZ + .25); s.add(m); return m; };
      const build = lab('BUILD on this', 4.2, 12.7, '#24346b', 1.05), hid = lab('HIDDEN', 13, 6.6, '#1b1626', .7), good = lab('BRILLIANT ✓', 4.2, 1.7, '#1f7a45', 1.05), bad = lab('RUBBISH ✗', 13, 1.7, '#c8202f', .82);
      const stamp = sign('OVERFIT', 1.7, .55, { bg: '#f7efdc', c: '#c8202f', font: 'Anton', b: .06, bc: '#c8202f' }, 0, 2.55, BZ + .35); stamp.rz(.12); s.add(stamp);
      // the basket, and the tangle that goes in it
      s.add(lathe([[0, 0], [.26, 0], [.36, .55], [.32, .56]], '#b98a4a', 1.2, 0, -.6, 16), T(.355, .03, '#8a6432', 1.2, .55, -.6, 20).rx(PI / 2), T(.3, .025, '#8a6432', 1.2, .25, -.6, 20).rx(PI / 2));
      const r = rng('tangle'); const ball = tube(N(40, i => { const a = r() * TAU, b = r() * PI, q = .1 + r() * .14; return [q * sin(b) * cos(a), q * cos(b), q * sin(b) * sin(a)]; }), .016, '#ff2f7e'); s.add(ball);

      const note = t => {
        if (t < w(3, 'straight')) return ['TEN POINTS', ''];
        if (t < w(4)) return ['STRAIGHT LINE', t < w(3, 'exactly') ? 'near most of them' : 'not exactly'];
        if (t < w(5)) return ['WIGGLY CURVE', t < w(4, 'every') ? '' : t < w(4, 'perfect') ? 'through every one' : 'perfect… on these ten'];
        if (t < w(6) - .1) return ['THE 11TH POINT', t < w(5, 'straight') ? '' : t < w(5, 'wiggly') ? 'straight line: close' : 'wiggly curve: miles off'];
        if (t < w(8)) return ['HIDE SOME DATA', t < w(7, 'Build') ? '' : t < w(7, 'test') ? 'build on one part' : 'test on the unseen part'];
        return t < w(8, 'overfit') ? ['SEEN v HIDDEN', ''] : t < w(8, 'Throw') ? ['IT’S OVERFIT', ''] : ['THROW IT AWAY', ''];
      };
      card(0, 4.3, 2.9, .72, t => t < w(3) - 1 || t > w(9) + 1 ? -1 : note(t).join('|'), (tx, t, hh) => { const [a, b] = note(t); tx(a, b ? hh * .34 : hh * .53, b ? 98 : 120, '#1b2a63', 'Anton'); if (b) tx(b, hh * .72, 68, '#8e2b3a'); });

      const view = (name, cx, cy, width, f, z = BZ) => { const h = width / .5625, d = h / (2 * Math.tan(13 * PI / 180)), ly = cy - (.5 - f) * h; s.cam(name, [cx, ly + d * .05, z + d], [cx, ly, z], 26); };
      view('board', 0, 2.75, 3.45, .36); view('near', X(10.6), Y(6.6), 2.3, .37); view('fit', -3.05, 1.7, 2.5, .37, -.8); view('suit', -3.2, 1.75, 2.15, .39, -.8);
      s.cams.wide = { eye: [-1.5, 2.6, 8.6], look: [-1.6, 1.8, -1], fov: 42 };

      const cu = s.P.cu;
      return (t) => {
        // the suit: on the mannequin, then tried on a customer (it keeps the mannequin's lumps)
        const k = eio((t - w(2, 'instead')) / .7), back_ = t >= w(6) - .1; const q = back_ ? 0 : k;
        suit.position.set(lerp(-3.45, -2.45, q), sin(q * PI) * .7, lerp(-.8, -.64, q)); const fits = !back_ && t >= w(2, 'learning'); fitted.visible = fits; fitted.position.set(-2.45, 0, -.64); suit.visible = !fits;
        // pins
        const reset = t >= w(7) - .1;
        pins.forEach((m, i) => { let on = i < 10 ? t >= w(3, 'ten') + i * .07 : i === 10 ? t >= w(5, 'eleventh') : reset; if (reset) on = true; m.visible = on; let y = Y(PY[i]); if (i === 10 && !reset) y += .9 * (1 - eo((t - w(5, 'eleventh')) / .4)); m.position.y = y; m.scale.setScalar(i < 10 && t >= w(4, 'every') && t < w(5) ? 1 + .5 * Math.max(0, sin(cl((t - w(4, 'every') - i * .12) / .3) * PI)) : 1); });
        // tape and thread
        if (!reset) { setTape(cl((t - w(3, 'straight')) / .7), 12.2); setThread(t < w(4, 'wiggly') ? 0 : t < w(5, 'wiggly') ? 1 + 9 * cl((t - w(4, 'wiggly')) / Math.max(1, w(4, 'perfect') - w(4, 'wiggly'))) : 10 + (XEND - 10) * cl((t - w(5, 'wiggly')) / .6)); }
        else { setTape(cl((t - w(7, 'Build')) / .7), t < w(7, 'test') ? 10.4 : 14.6); setThread(t < w(7, 'Build') || t >= w(8, 'Throw') ? 0 : t < w(7, 'test') ? 1 + 9 * cl((t - w(7, 'Build')) / .9) : 10 + (XEND - 10) * cl((t - w(7, 'seen')) / .5)); }
        small.forEach((m, i) => m.visible = t >= w(3, 'exactly') && t < w(4));
        const e = !reset && t >= w(5, 'straight') && t < w(6) - .1; gS.visible = close.visible = e;
        const mi = !reset && t >= w(5, 'miles') && t < w(6) - .1, mi2 = reset && t >= w(8, 'rubbish') && t < w(8, 'Throw'); gW.visible = mi || mi2; miles.visible = mi; if (gW.visible) setRod(gW, [X(11.3), Y(PY[10]), BZ + .07], [X(11.3), Y(Math.max(.25, wig(11.3))), BZ + .07]);
        // the curtain: draws across at "hide", pulls back at "seen"
        const cIn = eo((t - w(7, 'hide')) / .6), cOut = eio((t - w(7, 'seen')) / .7); curt.visible = reset && t >= w(7, 'hide') && cOut < 1;
        curt.position.set(X(10.65) + M * ((1 - cIn) * 1.2 + cOut * 1.3), Y(0), BZ + .13); curt.scale.x = Math.max(.05, 1 - .85 * cOut);
        build.visible = t >= w(7, 'Build') && t < w(8); hid.visible = curt.visible && t >= w(7, 'hide') + .5 && cOut < .2;
        good.visible = t >= w(8, 'brilliant') && t < w(8, 'Throw'); bad.visible = t >= w(8, 'rubbish') && t < w(8, 'Throw');
        stamp.visible = t >= w(8, 'overfit') && t < w(8, 'Throw'); if (stamp.visible) stamp.scale.setScalar(Math.max(.01, back((t - w(8, 'overfit')) / .22)));
        const th = cl((t - w(8, 'Throw')) / .75); ball.visible = t >= w(8, 'Throw'); ball.position.set(lerp(X(6), 1.2, th), lerp(Y(6), .42, th) + sin(th * PI) * .8, lerp(BZ + .2, -.6, th)); ball.rotation.set(th * 7, th * 5, 0);
      };
    },
    shots: `
1 wide | tl:smile, cu:smile
2 cam fit static | tl:proud+present, cu:smile | #paper@memorises ; #whoosh@instead ; #boing@learning
3 cam board static | - | #pop@ten ; #swish@straight ; #tick@exactly
4 cam board static push | - | #slide@wiggly ; #ding@every ; #spark@perfect
5 cam board static | - | #drop@eleventh ; #right@close ; #slidedown@wiggly ; #wrong@miles
6 cam suit static | tl:sad+facepalm, cu:flat | #wah@noise ; #typefast@learned
7 cam board static | - | #swoop@hide ; #swish@Build ; #slideup@seen
8 cam board static | - | #right@brilliant ; #wrong@rubbish ; #stamp@overfit ; #whoosh@Throw ; #thud@away
`,
  }),
};
