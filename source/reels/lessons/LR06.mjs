// LR06 the Sharpe ratio: a theme park at sunset. Two coasters are two funds: the height gained is the return, the size of the humps is the swing.
// The big scoreboard above them fills in row by row, and B's track is stretched to twice its size when money is borrowed for it.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, setRod, poly, texq, sign, block, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const M = process.env.VARY === 'mirror' ? -1 : 1;   // mirrored (kit/vary.py): graphs still read from left to right
const X0 = -1.7 * M, X1 = 1.45 * M, U = .04, SEG = 60, RED = '#ff4b4b', BLUE = '#2f8cff';
const RIDE = { a: { base: 3.65, ret: 20, sw: 20, z: -.5, c: RED }, b: { base: 2.5, ret: 10, sw: 5, z: .1, c: BLUE } };
const px = u => lerp(X0, X1, u), py = (r, u, k = 1) => r.base + U * k * (r.ret * u + r.sw * sin(u * TAU * 2.5));
const trend = (r, u, k = 1) => r.base + U * k * r.ret * u;

export default {
  LR06: lesson('LR06', 'WHY IS EVERYTHING\nA BELL CURVE?', {
    mood: 'dusk', music: 'show*.55', look: { key: [1.45, 1.1, .85], sky: [.52, .46, .66], exp: 1.1, bloom: .45 },
    end: { mode: 'prob', who: 'v1,v2', arm: ['cheer', 'present'] }, stk: { qs: [['A fund returns 12% with an 8% swing. Cash pays 0. Sharpe ratio?', ['0.67', '1.5', '4', '20'], 1]] },
    cast: {
      v1: ['s4 h:pigtails/black t:tee/yellow l:navy lash', -1.3, .8, 20, { to: 'v2' }],
      v2: ['s2 h:mop/brown t:hoodie/mint l:slate', 1.3, .8, -20, { to: 'v1' }],
    },
    set(s) {
      const w = (n, q, k) => s.wt(n, q, k);
      // ---- the park
      s.add(PR.floor(24, 20, '#5f8a52').at(0, 0, -2), B(3.2, .01, 14, '#c9a57a', 0, .001, -3));
      const wheel = G(T(2.1, .05, '#f4f1ec', 0, 0, 0, 36), T(1.7, .03, '#ffd23f', 0, 0, 0, 36), ...N(8, i => rod([0, 0, 0], [2.1 * cos(i / 8 * TAU), 2.1 * sin(i / 8 * TAU), 0], .025, '#f4f1ec'))); const pods = N(8, i => R(.36, .36, .3, ['#ff4b4b', '#ffd23f', '#2f8cff', '#4be08a'][i % 4], 0, 0, 0, .1)); const hub = G(wheel).at(-5.2, 3.4, -9); s.add(hub, pods, rod([-6.2, 0, -9], [-5.2, 3.4, -9.1], .09, '#8a86a8'), rod([-4.2, 0, -9], [-5.2, 3.4, -9.1], .09, '#8a86a8'));
      for (const [x, z, c] of [[3.3, -5, '#e8506a'], [4.9, -7, '#3f8fd0'], [-6, -5, '#d9902a'], [1.2, -10, '#7a4fd0']]) s.add(C(1, 1, 1.1, '#f4ead8', x, 0, z, 8), C(0, 1.3, .9, c, x, 1.1, z, 8), S(.09, '#ffd23f!', x, 2.05, z, 1));
      s.add(...N(36, i => { const x = -5.4 + i * .31; return S(.05, ['#ffd23f!', '#ff8fc0!', '#8fe8ff!'][i % 3], x, 1.75 - .2 * sin((i % 9) / 8 * PI), -3.4, 0); }), ...[-5.4, -2.6, .2, 3, 5.5].map(x => rod([x, 0, -3.4], [x, 1.8, -3.4], .035, '#4a3a5a')));
      // ---- the two rides
      const make = (r, post) => {
        const rails = N(SEG, () => [0, .2].map(() => { const m = rod([0, 0, 0], [0, 1, 0], .026, r.c); s.add(m); return m; }));
        const ties = N(SEG + 1, () => { const m = B(.03, .025, .24, '#f4f1ec'); s.add(m); return m; });
        const posts = N(8, () => { const m = rod([0, 0, 0], [0, 1, 0], .01, post); s.add(m); return m; });
        const dash = N(22, () => { const m = B(.09, .016, .02, '#fff6d8!'); s.add(m); return m; });
        const level = N(24, () => { const m = B(.07, .012, .02, '#1b1626'); s.add(m); return m; });
        const train = N(3, i => { const g = G(R(.24, .13, .2, r.c, 0, .03, 0, .05), B(.2, .03, .21, '#f4f1ec', 0, .1), S(.062, '#e9b896', -.02, .24, 0, 1), S(.04, '#2a1d15', -.03, .29, 0, 1), ...[-1, 1].map(q => rod([.01, .17, q * .05], [.09, .31, q * .1], .013, '#e9b896')), ...[-.07, .07].map(x => S(.035, '#1b1626', x, .02, .1, 0))); s.add(g); return g; });
        let last = -1;
        return { r, train, draw(k) { if (abs(k - last) < .002) return; last = k; const P = u => [px(u), py(r, u, k), r.z];
          rails.forEach((q, i) => q.forEach((m, j) => { const a = P(i / SEG), b = P((i + 1) / SEG); const dz = j ? -.08 : .08; setRod(m, [a[0], a[1], a[2] + dz], [b[0], b[1], b[2] + dz]); }));
          ties.forEach((m, i) => { const p = P(i / SEG); m.position.set(p[0], p[1] - .035, p[2]); });
          posts.forEach((m, i) => { const p = P((i + .5) / 8); setRod(m, [p[0], 0, p[2] - .12], [p[0], p[1] - .03, p[2] - .06]); });
          dash.forEach((m, i) => { const u = (i + .5) / 22; m.position.set(px(u), trend(r, u, k) - .008, r.z + .16); m.rotation.z = M * Math.atan2(U * k * r.ret, Math.abs(X1 - X0)); });
          level.forEach((m, i) => m.position.set(px((i + .5) / 24), r.base - .006, r.z + .13));
        }, show(dashOn, levelOn) { dash.forEach(m => m.visible = dashOn); level.forEach(m => m.visible = levelOn); } };
      };
      const A = make(RIDE.a, '#8a6a86'), Bq = make(RIDE.b, '#6a7aa0');
      // letters on the start platforms
      const tagA = sign('A', .34, .34, { bg: RED, c: '#fff', font: 'Anton' }, X0 - .16 * M, RIDE.a.base - .17, -.3), tagB = sign('B', .34, .34, { bg: BLUE, c: '#fff', font: 'Anton' }, X0 - .16 * M, RIDE.b.base - .17, .3); s.add(tagA, tagB);
      // how far each one finished above where it started
      const rise = (r, k, label) => { const y = r.base + U * k * r.ret, a = G(rod([X1 + .1 * M, r.base, r.z + .15], [X1 + .1 * M, y, r.z + .15], .022, '#1b1626'), poly([[-.08, 0], [.08, 0], [0, .11]], .03, '#1b1626', X1 + .1 * M, y - .08, r.z + .15)); const l = sign(label, .5, .22, { bg: '#ffd23f', font: 'InterX' }, X1 + .25 * M, y + .06, r.z + .2); s.add(a, l); return [a, l]; };
      const rA = rise(RIDE.a, 1, '+20%'), rB = rise(RIDE.b, 1, '+10%'), rB2 = rise(RIDE.b, 2, '+20%');
      // the swing: from the middle path to the top of a hump
      const swing = (r, k, label, u = .5) => { const y0 = trend(r, u, k), y1 = py(r, u, k), ly = y1 < y0 ? y1 - .16 : y1 + .15; const g = G(rod([px(u), y0, r.z + .22], [px(u), y1, r.z + .22], .02, '#ffd23f!'), B(.14, .025, .02, '#ffd23f!', px(u), y0, r.z + .22), B(.14, .025, .02, '#ffd23f!', px(u), y1 - .02, r.z + .22)); const l = sign(label, .86, .19, { bg: '#1b1626', c: '#ffd23f', font: 'InterX' }, px(u), ly, r.z + .28); s.add(g, l); return [g, l]; };
      const wA = swing(RIDE.a, 1, 'swing 20%', .7), wB = swing(RIDE.b, 1, 'swing 5%', .1), wB2 = swing(RIDE.b, 2, 'swing 10%', .5);
      
      // ---- the scoreboard
      const state = t => {
        const on = (n, q) => t >= w(n, q), two = on(7, 'twice');
        return { two, made: on(7, 'twenty'), lent: on(7, 'borrow'), retA: on(3, 'twenty'), retB: on(3, 'ten'), swA: on(4, 'swings'), swB: on(4, 'five'), rows: on(5, 'return') ? 1 : 0, shA: on(6, 'one'), shB: on(6, 'two'), calc: on(6, 'twenty') ? (on(6, 'ten') ? 2 : 1) : 0,
          mode: t >= w(8, 'Return') ? 'alone' : on(8) ? 'firm' : two ? 'two' : on(7) ? 'better' : on(5, 'Sharpe') ? 'ratio' : on(5) ? 'cash' : on(4) ? (on(4, 'Not') ? 'notyet' : 'easy') : on(3) ? 'last' : 'def',
          two2: on(7, 'ten'), unit: on(2, 'risk'), ret2: on(2, 'return') };
      };
      s.add(texq(3.9, 1.75, (g, W, H, t) => {
        g.scale(W / 1000, W / 1000); const q = state(t); g.fillStyle = '#1b1633'; g.fillRect(0, 0, 1000, 450); g.strokeStyle = '#ffd23f'; g.lineWidth = 12; g.strokeRect(6, 6, 988, 437);
        for (let i = 0; i < 26; i++) { g.fillStyle = (i + Math.floor(t * 4)) % 2 ? '#fff6d8' : '#d9902a'; for (const y of [22, 427]) { g.beginPath(); g.arc(30 + i * 37.6, y, 6, 0, TAU); g.fill(); } }
        const tx = (str, x, y, size, c = '#fff', font = 'InterX', max = 940) => { fit(g, str, max, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
        if (q.mode === 'def') { tx('THE SHARPE RATIO', 500, 110, 110, '#ffd23f', 'Anton'); if (q.ret2) tx('how much RETURN', 500, 240, 76, '#7dffa8'); if (q.unit) tx('for each unit of RISK', 500, 340, 76, '#ff8a8a'); return; }
        const title = { last: 'LAST YEAR', easy: 'A IS BETTER?', notyet: 'NOT YET', cash: 'say cash pays 0%', ratio: 'SHARPE = RETURN ÷ SWING', better: 'B IS THE BETTER FUND', two: q.two2 ? 'SAME RETURN, HALF THE SWING' : 'TWICE AS MUCH OF B', firm: 'JUDGED ON SHARPE', alone: 'RETURN ALONE MEANS NOTHING' }[q.mode];
        tx(title, 500, 80, 78, '#ffd23f', 'Anton');
        const BX = q.two ? '2×B (borrowed)' : q.lent ? 'borrow…' : 'FUND B';
        g.fillStyle = RED; rr(g, 230, 140, 350, 74, 16); g.fill(); g.fillStyle = BLUE; rr(g, 610, 140, 350, 74, 16); g.fill(); tx('FUND A', 405, 179, 52); tx(BX, 785, 179, 52, '#fff', 'InterX', 320);
        const row = (y, name, a, b, c = '#fff', size = 68) => { tx(name, 118, y, 40, '#a9a4cc', 'InterX', 190); if (a) tx(a, 405, y, size, c, 'InterX', 330); if (b) tx(b, 785, y, size, c, 'InterX', 330); };
        row(258, 'RETURN', q.retA && '20%', q.retB && (q.two ? (q.made ? '20%' : '?') : '10%'), '#7dffa8');
        row(326, 'SWING', q.swA && '20%', q.swB && (q.two ? (q.two2 ? '10%' : '?') : '5%'), '#ff8a8a');
        if (q.rows) row(394, 'SHARPE', q.shA ? (q.calc ? '20÷20 = 1' : '1') : q.calc ? '20÷20' : '?', q.two ? (q.two2 ? '20÷10 = 2' : '2') : q.shB ? '10÷5 = 2' : q.calc > 1 ? '10÷5' : '?', '#ffd23f', 66);
        if (q.mode === 'firm') { g.fillStyle = '#fff'; rr(g, 230, 22, 540, 112, 14); g.fill(); block(g, 'MILLENNIUM', 250, 34, 500, 88, { c: '#1b2a63' }); }
      }, 0, 6.05, -.2, 0, { dyn: 1, glow: 1, res: 300 }), B(4.04, 1.88, .08, '#4a3a5a', 0, 5.11, -.26), ...[-1, 1].map(q => B(.1, 5.2, .1, '#4a3a5a', q * 2.04, 0, -.3)));

      const view = (name, cx, cy, width, f, z = 0) => { const h = width / .5625, d = h / (2 * Math.tan(13 * PI / 180)), ly = cy - (.5 - f) * h; s.cam(name, [cx, ly + d * .04, z + d], [cx, ly, z], 26); };
      view('park', 0, 6.05, 4.45, .2); view('rides', 0, 6.05, 4.3, .195);
      s.cams.wide = { eye: [1.2, 3.4, 12.5], look: [-.2, 3.2, -1], fov: 40 };

      return (t) => {
        wheel.rotation.z = t * .12; pods.forEach((m, i) => { const a = i / 8 * TAU + t * .12; m.position.set(-5.2 + 2.1 * cos(a), 3.4 + 2.1 * sin(a) - .36, -8.9); });
        const k = 1 + eio((t - w(7, 'twice')) / .9);
        A.draw(1); Bq.draw(k);
        A.show(t >= w(4, 'swings') - .1, t >= w(3, 'twenty')); Bq.show(t >= w(4, 'five') - .1, t >= w(3, 'ten'));
        for (const [ride, q, sp, k_] of [[A, 0, .2, 1], [Bq, .45, .16, k]]) ride.train.forEach((m, i) => { const u = (((t * sp + q - i * .075) % 1) + 1) % 1, y = py(ride.r, u, k_), y2 = py(ride.r, u + .004, k_); m.position.set(px(u), y + .02, ride.r.z); m.rotation.z = M * Math.atan2(y2 - y, Math.abs(X1 - X0) * .004); });
        const two = t >= w(7, 'twice') + .8;
        rA.forEach(m => m.visible = t >= w(3, 'twenty')); rB.forEach(m => m.visible = t >= w(3, 'ten') && t < w(7, 'twice')); rB2.forEach(m => m.visible = two && t >= w(7, 'twenty'));
        wA.forEach(m => m.visible = t >= w(4, 'swings') && t < w(5)); wB.forEach(m => m.visible = t >= w(4, 'five') && t < w(5));
        wB2.forEach(m => m.visible = two && t >= w(7, 'ten') && t < w(8));
      };
    },
    shots: `
1 wide | v1:smile, v2:smile
2 cam park static push | v1:happy+pointup, v2:smile | #whoosh ; #ding@risk
3 cam rides static | v1:wow+present | #level@twenty ; #slidedown@ten
4 cam rides static | v2:sus+chin | #boing@Easy ; #wrong@Not ; #slideup@swings ; #tick@five
5 cam park static push | v1:focus+think | #coin@cash ; #ding@divided
6 cam rides static | - | #tick@Fund ; #right@one ; #tick@Fund#2 ; #right@two
7 cam park static | v1:happy+clap, v2:wow+rest | #ding@better ; #cash@borrow ; #slideup@twice ; #level@twenty
8 cam rides static push | - | #stamp@Millennium ; #thud@Return
`,
  }),
};
