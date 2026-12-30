// LR04 linear regression: an allotment. The graph is a big garden board: the dots are tomatoes pinned to it, the lines are lengths of twine,
// and the squared gaps are real squares laid on the board. The total is chalked above and falls as the twine is tilted into place.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, setRod, texq, sign, wedge, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const M = process.env.VARY === 'mirror' ? -1 : 1;   // mirrored (kit/vary.py): graphs still read from left to right
const XH = h => .025 + M * (h / 12 * 2.45 - 1.225), YS = v => 1.3 + (v - 35) / 42 * 2.2, BZ = -1.6;
const RES = [6, -6, -6, 6, -7, 7, 7, -7, 5, -5, -5, 5];            // sums to zero and does not lean with x, so the best line is exactly 45 + 2h
const PTS = RES.map((r, i) => [i + 1, 45 + 2 * (i + 1) + r]);
const lineY = (b, h) => 58 + b * (h - 6.5);                          // every line goes through the middle of the cloud
const sse = (a, b) => PTS.reduce((q, [h, v]) => q + (v - a - b * h) ** 2, 0);

export default {
  LR04: lesson('LR04', 'WHAT IS\nOVERFITTING?', {
    mood: 'day', music: 'folk*.6', look: { bgt: [.45, .68, .95], bgb: [.86, .93, .98] },
    end: { mode: 'prob', who: 'gr,kid', arm: ['present', 'cheer'] }, stk: { qs: [['A best line has slope 2. It predicts 57 marks at 6 hours. At 10 hours?', ['61', '65', '70', '77'], 1]] },
    cast: {
      gr: ['s2 h:ring/grey t:vest/olive/cream l:brown hat:flat/brown mo:white wr f:forest', -1.88, -1.45, 30, { to: 'kid' }],
      kid: ['s6 h:bun/black t:hoodie/yellow l:navy b:.9', 1.88, -1.45, -30, { to: 'gr' }],
    },
    set(s) {
      const w = (n, q, k) => s.wt(n, q, k);
      // ---- the allotment
      s.add(PR.floor(18, 14, '#6fa04e').at(2, 0, 0));
      for (let j = 0; j < 4; j++) {
        const z = -.45 + j * .62; s.add(R(3.6, .09, .38, '#6b4428', 0, 0, z, .04));
        for (let i = 0; i < 8; i++) { const x = -1.55 + i * .44 + (j % 2) * .1, r = rng('cab' + i + '.' + j); if (j % 2) s.add(S(.11 + r() * .03, '#5fae5a', x, .16, z, 1), S(.07, '#8fd07a', x, .22, z, 1)); else s.add(...[-1, 1].map(q => C(0, .035, .24, '#3f8f3f', x + q * .03, .08, z, 5).rz(q * .4)), C(0, .03, .2, '#e8802c', x, .02, z + .1, 5)); }
      }
      // shed, canes, fence, water butt, wheelbarrow
      s.add(B(1.7, 2.0, 1.2, '#4f7f74', -3.2, 0, -2.9), wedge(1.95, .55, .75, '#7a3b2c', -3.2, 2.0, -2.9).ry(PI / 2), B(.6, 1.3, .05, '#2f5048', -2.95, 0, -2.29), B(.4, .4, .05, '#cfe8ff', -3.6, 1.2, -2.29));
      for (let i = 0; i < 26; i++) s.add(B(.16, .8, .05, '#c9a472', -5.5 + i * .46, 0, -3.8));
      s.add(B(12, .07, .07, '#a8855a', .2, .55, -3.77));
      for (const x of [2.2, 2.55, 2.9]) { s.add(rod([x - .2, 0, -2.4], [x, 2.3, -2.6], .025, '#b9975f'), rod([x + .2, 0, -2.8], [x, 2.3, -2.6], .025, '#b9975f'), ...N(10, i => S(.07, i % 4 ? '#3f8f3f' : '#d8323c', x + .08 * sin(i * 2.3), .25 + i * .2, -2.55, 0))); }
      s.add(C(.34, .3, .8, '#2f6f4a', -2.25, 0, -1.4, 14), C(.36, .36, .05, '#1f4a34', -2.25, .8, -1.4, 14));
      s.add(G(R(.8, .34, .5, '#c8402f', 0, .3, 0, .08), T(.14, .05, '#23252f', .42, .15, .1, 14), rod([-.35, .4, .2], [-.8, .62, .22], .025, '#6b4a30'), B(.05, .32, .05, '#6b4a30', -.3, 0, .2), S(.14, '#6b4428', 0, .66, 0, 1)).at(2.35, 0, -1.15).ry(-.4));
      s.add(PR.tree(-4.6, -5, { h: 3.6, c: '#4f9a4a' }), PR.tree(5.6, -5, { h: 4, c: '#3f8a44' }), PR.tree(1.8, -6, { h: 3, c: '#5aa852' }), PR.cloud(-2.6, 5.4, -8, 1.1), PR.cloud(3.2, 4.6, -9, .9));

      // ---- the graph board on two posts
      s.add(...[-1, 1].map(q => B(.14, 3.75, .14, '#6b4a30', q * 1.66, 0, BZ - .1)), B(3.3, 2.75, .08, '#8a5a34', 0, .9, BZ - .1), B(3.14, 2.6, .04, '#f6efd9', 0, .98, BZ - .05));
      for (let h = 0; h <= 12; h += 2) s.add(B(.008, YS(77) - YS(35), .006, '#b9cfa4', XH(h), YS(35), BZ - .022));
      for (let v = 35; v <= 75; v += 10) s.add(B(2.45, .008, .006, '#b9cfa4', (XH(0) + XH(12)) / 2, YS(v), BZ - .022));
      s.add(B(2.55, .03, .02, '#2b3a22', (XH(0) + XH(12)) / 2, YS(35) - .015, BZ - .01), B(.03, YS(76) - YS(35), .02, '#2b3a22', XH(0), YS(35), BZ - .01));
      const small = (t, x, y, wd = .2) => sign(t, wd, .13, { bg: '#f6efd9', c: '#2b3a22', font: 'InterX', d: 0 }, x, y, BZ - .005);
      s.add(small('0', XH(0), YS(35) - .1), small('5', XH(5), YS(35) - .1), small('10', XH(10), YS(35) - .1), small('50', XH(0) - .09 * M, YS(50), .13), small('70', XH(0) - .09 * M, YS(70), .13));
      const sun = () => s.tNow < w(3, 'Plot');
      const xl = texq(2.3, .2, (g, W, H) => { g.fillStyle = '#f6efd9'; g.fillRect(0, 0, W, H); g.fillStyle = '#1f5a2a'; g.textAlign = 'center'; g.textBaseline = 'middle'; const q = sun() ? 'HOURS OF SUN →' : 'HOURS OF REVISION →'; fit(g, q, W * .96, H * .8, 'InterX'); g.fillText(q, W / 2, H / 2); }, .08, 1.07, BZ - .002, 0, { key: t => (s.tNow = t) < w(3, 'Plot') ? 0 : 1, res: 320 });
      const yl = texq(1.7, .15, (g, W, H) => { g.fillStyle = '#f6efd9'; g.fillRect(0, 0, W, H); g.fillStyle = '#1f5a2a'; g.textAlign = 'center'; g.textBaseline = 'middle'; const q = sun() ? 'PLANT HEIGHT →' : 'TEST SCORE →'; fit(g, q, W * .96, H * .8, 'InterX'); g.fillText(q, W / 2, H / 2); }, M < 0 ? 1.52 : -1.47, 2.45, BZ - .002, 0, { key: t => (s.tNow = t) < w(3, 'side') ? 0 : 1, res: 320 }).rz(PI / 2);
      s.add(xl, yl);
      // the dots: tomatoes
      const dots = PTS.map(([h, v], i) => { const m = G(S(.052, '#d8323c', 0, 0, 0, 1), ...[0, 1, 2].map(k => C(0, .016, .04, '#2f7d3e', 0, .03, .03, 5).rz((k - 1) * .9))).at(XH(h), YS(v), BZ + .03); s.add(m); return m; });
      const ringD = T(.1, .014, '#1f5ae0!', 0, 0, BZ + .06, 20); s.add(ringD);
      // twine: three tries, then the one that moves
      const span = (a, b, c, r = .022) => rod([XH(.3), YS(a + b * .3), BZ + .06], [XH(12), YS(a + b * 12), BZ + .06], r, c);
      const tries = [span(72, -1.6, '#8a4fd0'), span(38, 2.8, '#e8802c'), span(58, 0, '#1f5ae0')]; s.add(tries);
      const main = rod([0, 0, 0], [0, 1, 0], .024, '#1f5ae0'); s.add(main);
      const gaps = PTS.map(() => { const m = rod([0, 0, 0], [0, 1, 0], .014, '#d8323c'); s.add(m); return m; });
      const squares = PTS.map(() => { const g = G(B(1, 1, .006, '#ff5a4a@.3'), B(1, .04, .012, '#c8202f'), B(1, .04, .012, '#c8202f', 0, .96), B(.04, 1, .012, '#c8202f', -.48), B(.04, 1, .012, '#c8202f', .48)); s.add(g); return g; });
      // slope step and the read-off
      const step = G(rod([XH(6), YS(57), BZ + .1], [XH(7), YS(57), BZ + .1], .018, '#e8802c'), rod([XH(7), YS(57), BZ + .1], [XH(7), YS(59), BZ + .1], .018, '#d8323c')); s.add(step);
      const s1 = sign('+1 hour', .24, .08, { bg: '#e8802c', c: '#fff', font: 'InterX' }, XH(6.5), YS(57) - .07, BZ + .13), s2 = sign('+2 marks', .27, .08, { bg: '#d8323c', c: '#fff', font: 'InterX' }, XH(7) + .17 * M, YS(58), BZ + .13); s.add(s1, s2);
      const up = N(9, i => B(.03, .08, .01, '#111a2a', XH(10), lerp(YS(35), YS(65), i / 9), BZ + .09)), across = N(13, i => B(.1, .03, .01, '#111a2a', lerp(XH(10), XH(0), (i + .5) / 13), YS(65) - .015, BZ + .09)); s.add(up, across);
      const hit = S(.07, '#ffd23f!', XH(10), YS(65), BZ + .12, 1); s.add(hit);
      const ten = sign('10 h', .3, .15, { bg: '#111a2a', c: '#fff', font: 'InterX' }, XH(10), YS(35) + .12, BZ + .12), ans = sign('65 marks', .66, .23, { bg: '#ffd23f', font: 'InterX' }, XH(2.6), YS(65) + .14, BZ + .12); s.add(ten, ans);

      // ---- the slate above the board: one headline at a time
      const head = t => {
        if (t < w(3, 'Plot')) return ['THE BEST', 'STRAIGHT LINE'];
        if (t < w(4)) return t < w(3, 'Every') ? ['revision', 'against score'] : ['1 dot =', '1 STUDENT'];
        if (t < w(5)) return ['lots of lines…', t < w(4, 'best') ? '' : 'which is BEST?'];
        if (t < w(5, 'Square')) return ['the GAP', 'straight up or down'];
        if (t < w(5, 'add')) return ['SQUARE', 'every gap'];
        if (t < w(7)) return ['total of squares', String(Math.round(58 && sse(58 - 6.5 * slope(t), slope(t)))), t >= w(6, 'small') ? 'as SMALL as it gets' : ''];
        if (t < w(7, 'two')) return ['now the SLOPE', 'means something'];
        if (t < w(8)) return ['SLOPE = 2', t < w(7, 'extra') ? '' : '+1 hour → +2 marks'];
        return t < w(8, 'Read') ? ['PREDICT:', '10 hours?'] : ['10 hours', '≈ 65 marks'];
      };
      const slope = t => { const a = w(6), b = w(6, 'makes'), c = w(6, 'small'); return t < a ? 0 : t < b + .3 ? 3.2 * eio((t - a) / (b + .3 - a)) : lerp(3.2, 2, eio((t - b - .3) / Math.max(.5, c - b - .3))); };
      s.add(texq(2.9, .92, (g, W, H, t) => {
        g.scale(W / 1000, W / 1000); g.fillStyle = '#233a2e'; g.fillRect(0, 0, 1000, 320); g.strokeStyle = '#c9a472'; g.lineWidth = 16; g.strokeRect(8, 8, 984, 301);
        const tx = (q, y, size, c, font) => { fit(g, q, 920, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, 500, y); };
        const [a, b, c] = head(t);
        if (c !== undefined) { tx(a, 56, 66, '#f1efe4', 'Hand'); tx(b, 165, 160, c ? '#ffe27a' : '#ff9fb0', 'Anton'); if (c) tx(c, 272, 62, '#f1efe4', 'Hand'); }
        else { tx(a, 98, 112, '#f1efe4', 'Hand'); if (b) tx(b, 228, 116, '#ffe27a', 'Hand'); }
      }, 0, 4.2, BZ, 0, { key: t => t > w(9) + 1 ? -1 : head(t).join('|'), res: 340 }), ...[-1, 1].map(q => B(.07, .2, .07, '#6b4a30', q * 1.2, 3.55, BZ - .06)));

      // ---- the second board: prices, hundreds of things at once
      const PX = 5.2;
      s.add(...[-1, 1].map(q => B(.14, 3.9, .14, '#6b4a30', PX + q * 1.5, 0, BZ - .1)), B(3.0, 3.5, .08, '#8a5a34', PX, .9, BZ - .1));
      const NAMES = ['oil price', 'interest rates', 'yesterday’s move', 'volume', 'exchange rate', 'news mood'];
      s.add(texq(2.84, 3.34, (g, W, H, t) => {
        g.scale(W / 1000, W / 1000); g.fillStyle = '#f6efd9'; g.fillRect(0, 0, 1000, 1180);
        const tx = (q, x, y, size, c, font = 'InterX', max = 940) => { fit(g, q, max, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y); };
        const on = (n, q) => t >= w(n, q);
        tx('PREDICT A PRICE', 500, 90, 104, '#1f5a2a', 'Anton');
        const many = cl((t - w(9, 'hundreds')) / Math.max(.6, w(9, 'once') - w(9, 'hundreds')));
        NAMES.forEach((q, i) => { if (i && t < w(9, 'hundreds') + i * .1) return; const x = 260 + (i % 2) * 480, y = 230 + Math.floor(i / 2) * 120; rr(g, x - 220, y - 48, 440, 96, 20); g.fillStyle = '#233a2e'; g.fill(); tx(q, x, y + 3, 54, '#fff', 'InterX', 400); });
        if (many > 0) { const n = Math.floor(many * 144); for (let i = 0; i < n; i++) { g.fillStyle = ['#d8323c', '#1f5ae0', '#e8802c', '#2f9d55'][i * 7 % 4]; g.beginPath(); g.arc(108 + (i % 24) * 34, 590 + Math.floor(i / 24) * 30, 10, 0, TAU); g.fill(); } tx(Math.round(6 + many * 294) + ' things at once', 500, 820, 80, '#1b2a22'); }
        if (on(9, 'same')) { const q = back((t - w(9, 'same')) / .25); g.save(); g.translate(500, 1010); g.scale(q, q); rr(g, -440, -130, 880, 260, 30); g.fillStyle = '#ffd23f'; g.fill(); tx('SAME IDEA', 0, -38, 120, '#1b1626', 'Anton', 820); tx('smallest total of squared gaps', 0, 76, 54, '#1b1626', 'InterX', 820); g.restore(); }
      }, PX, 2.65, BZ - .05, 0, { key: t => t < w(9) - 1 || t > w(10) + 1 ? -1 : Math.round(t * 30), res: 330 }));

      // ---- cameras: level on the board, its centre held above the captions
      const view = (name, cx, cy, width, f = .36, z = BZ) => { const h = width / .5625, d = h / (2 * Math.tan(13 * PI / 180)), ly = cy - (.5 - f) * h; s.cam(name, [cx, ly + d * .07, z + d], [cx, ly, z], 26); };
      view('board', 0, 2.8, 4.4, .34); view('gap', 0, 2.95, 4.4, .345); view('step', XH(7), YS(59), 1.3, .36); view('pred', 0, 2.8, 4.4, .34); view('price', PX, 2.65, 3.45, .39);
      s.cams.wide = { eye: [.6, 3.1, 9.4], look: [0, 1.9, -1.4], fov: 40 };

      return (t) => {
        dots.forEach((m, i) => { const q = back((t - w(2, 'cloud') - i * .07) / .25); m.visible = t >= w(2, 'cloud') + i * .07 || t < w(2); if (t < w(2, 'cloud')) m.visible = false; m.scale.setScalar(Math.max(.01, q)); });
        const k = t >= w(3, 'student') && t < w(4); ringD.visible = k; ringD.position.set(XH(7), YS(PTS[6][1]), BZ + .06); ringD.scale.setScalar(1 + .15 * abs(sin(t * 6)));
        const l2 = t >= w(2, 'best') && t < w(3, 'Plot'), lot = t >= w(4) && t < w(5);
        tries[0].visible = lot && t >= w(4, 'draw'); tries[1].visible = lot && t >= w(4, 'lines'); tries[2].visible = lot && t >= w(4, 'through');
        const five = t >= w(5), b = t < w(6) && five ? 0 : five ? slope(t) : 2;
        const lv = l2 || five && t < w(9); main.visible = lv; const g_ = l2 ? cl((t - w(2, 'best')) / .7) : 1;
        setRod(main, [XH(.3), YS(lineY(b, .3)), BZ + .065], [XH(lerp(.3, 12, g_)), YS(lineY(b, lerp(.3, 12, g_))), BZ + .065]);
        const meas = w(5, 'measure'), sq = w(5, 'Square'), show = five && t < w(7);
        PTS.forEach(([h, v], i) => {
          const ly = YS(lineY(b, h)), py = YS(v), q = eo((t - meas - i * .08) / .3);
          gaps[i].visible = show && t >= meas + i * .08; setRod(gaps[i], [XH(h), ly, BZ + .075], [XH(h), lerp(ly, py, Math.max(.02, q)), BZ + .075]);
          const side = abs(py - ly), m = squares[i], a = eo((t - sq - i * .06) / .35); m.visible = show && t >= sq + i * .06 && side > .01;
          m.position.set(XH(h) + M * (h > 9 ? -1 : 1) * side * a / 2, Math.min(ly, py), BZ + .012 + i * .0015); m.scale.set(Math.max(.01, side * a), Math.max(.01, side), 1);
        });
        step.visible = t >= w(7, 'two') && t < w(8); s1.visible = step.visible && t >= w(7, 'extra'); s2.visible = step.visible && t >= w(7, 'two#2');
        const p = t >= w(8, 'ten') && t < w(9); ten.visible = p; up.forEach((m, i) => m.visible = p && t >= w(8, 'ten') + i * .04); across.forEach((m, i) => m.visible = t >= w(8, 'Read') + i * .045 && t < w(9)); hit.visible = t >= w(8, 'Read') && t < w(9); ans.visible = t >= w(8, 'line') && t < w(9);
      };
    },
    shots: `
1 wide | gr:smile, kid:smile
2 cam board static | gr:smile+present | #pop@cloud ; #swoop@best
3 cam board static push | kid:focus+think | #paper@revision ; #slideup@scores ; #ding@student
4 cam board static | kid:sus+chin | #swish@draw ; #swish@lines ; #swish@through ; #tick@best
5 cam gap static | gr:focus+point | #tick@measure ; #thud@Square ; #count@add
6 cam gap static | kid:wow+rest | #slideup ; #slidedown@makes ; #right@small
7 cam board static | gr:smile+present | #ding@two
.@extra cam step static | - | #chalk ; #tick@marks
8 cam pred static | kid:happy+pointup | #boing@predict ; #slideup@ten ; #swoop@Read ; #right@line
9 cam price static | - | #whoosh ; #typefast@hundreds ; #ding@same
`,
  }),
};
