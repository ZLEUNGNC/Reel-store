// LT01 expected value: a seaside arcade at night, a dice booth under a neon "6 WINS £10" sign. The booth's light board keeps all the working.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, texq, sign, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const PIPS = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, 1], [-1, -1], [1, -1]], 5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]], 6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]] };
// a real die: 6 on top when unrotated; TOP[n] is the rotation that shows n
const TOP = { 6: [0, 0], 1: [PI, 0], 3: [-PI / 2, 0], 4: [PI / 2, 0], 2: [0, PI / 2], 5: [0, -PI / 2] };
const die = (s = .36) => { const h = s / 2, a = s * .26, g = G(R(s, s, s, '#fff6e6', 0, -h, 0, s * .14)); const F = { 6: (u, v) => [u, h, -v], 1: (u, v) => [u, -h, v], 3: (u, v) => [u, v, h], 4: (u, v) => [-u, v, -h], 2: (u, v) => [h, v, -u], 5: (u, v) => [-h, v, u] }; for (const n in F) for (const [u, v] of PIPS[n]) g.add(S(s * .085, n === '6' ? '#d9202f' : '#1b1626', ...F[n](u * a, v * a), 1)); return g; };

// the 600 rolls: exactly 100 sixes, shuffled, so the till ends on +£500
const R600 = (() => { const r = rng('lt01'); const a = N(600, i => i < 100 ? 10 : -1); for (let i = 599; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const c = [0]; for (const v of a) c.push(c[c.length - 1] + v); return c; })();

const board = s => (g, W, H, t) => {
  const k = W / 1000; g.scale(k, k); const Hh = H / k;
  g.fillStyle = '#0c0f24'; g.fillRect(0, 0, 1000, Hh); g.strokeStyle = '#ffd23f'; g.lineWidth = 12; g.strokeRect(6, 6, 988, Hh - 12);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const tx = (str, x, y, size, c = '#fff', font = 'InterX', maxW = 940) => { fit(g, str, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const box = (x, y, w, h, c, r = 20) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
  const face = (n, x, y, z, bg) => { box(x - z / 2, y - z / 2, z, z, bg, z * .18); g.fillStyle = '#14101f'; for (const [u, v] of PIPS[n]) { g.beginPath(); g.arc(x + u * z * .25, y - v * z * .25, z * .085, 0, TAU); g.fill(); } };
  tx('EXPECTED VALUE', 500, 74, 92, '#ffd23f', 'Anton');
  if (!on(3, 'Get')) {
    tx('what a bet is worth', 500, 260, 78); if (on(2, 'average')) tx('ON AVERAGE', 500, 390, 130, '#4be08a', 'Anton');
    if (on(2, 'play')) tx('if you played it', 500, 540, 62, '#c9d2ff'); if (on(2, 'forever')) tx('FOREVER  ∞', 500, 670, 130, '#ff8fc0', 'Anton');
    return;
  }
  // the rules of the game
  box(30, 150, 455, 140, '#123d27'); tx('ROLL A 6', 257, 188, 46, '#bfffd8'); tx('you get £10', 257, 252, 66, '#4be08a', 'InterX', 420);
  if (on(3, 'Anything')) { box(515, 150, 455, 140, '#4a1420'); tx('ANYTHING ELSE', 742, 188, 46, '#ffc9c9', 'InterX', 420); tx('you pay £1', 742, 252, 66, '#ff6a6a', 'InterX', 420); }
  const counting = on(7, 'play');
  if (!counting && !on(5, 'One')) {
    if (on(4, 'Most') && !on(4, 'What')) tx('Will I win?', 500, 500, 110, '#c9d2ff');
    if (on(4, 'What')) { tx('Will I win?', 500, 380, 62, '#6d739c'); if (at(4, 'trader') > 0) { g.fillStyle = '#ff6a6a'; g.fillRect(300, 376, 400, 9); } tx("WHAT'S IT WORTH,", 500, 530, 110, '#fff', 'Anton'); if (on(4, 'per')) tx('PER ROLL?', 500, 670, 140, '#ffd23f', 'Anton'); }
    return;
  }
  if (!counting) {
    // the six faces, one roll each
    for (let n = 1; n <= 6; n++) {
      const x = 102 + (n - 1) * 159, win = n === 6, lit = win ? on(5, 'One') : on(5, 'Five');
      face(n, x, 390, 130, lit ? (win ? '#4be08a' : '#ff8a8a') : '#e8e4da');
      if (lit) tx(win ? '+£10' : '−£1', x, 500, 56, win ? '#4be08a' : '#ff6a6a', 'InterX', 150);
    }
    if (on(6, 'ten')) tx('10/6', on(6, 'minus') ? 330 : 500, 615, 104, '#4be08a', 'Mono');
    if (on(6, 'minus')) { tx('−', 500, 615, 104, '#fff', 'Mono'); tx('5/6', 670, 615, 104, '#ff6a6a', 'Mono'); }
    if (on(6, 'Five#2')) tx('= 5/6 of £1', 500, 730, 92, '#fff', 'Mono');
    if (on(6, '83p')) { const q = back(at(6, '83p') / .25); g.save(); g.translate(500, 875); g.scale(q, q); box(-420, -70, 840, 140, '#ffd23f'); tx('≈ 83p per roll', 0, 4, 100, '#14101f', 'InterX', 800); g.restore(); }
    return;
  }
  tx('10/6 − 5/6 = 5/6 of £1', 500, 345, 56, '#c9d2ff', 'Mono'); box(180, 385, 640, 84, '#ffd23f'); tx('≈ 83p per roll', 500, 429, 62, '#14101f');
  // the counter
  const dur = Math.max(1, s.wt(7, 'five') - s.wt(7, 'play')), q = cl(at(7, 'play') / dur), n = Math.round(600 * eio(q));
  tx('ROLLS', 250, 525, 40, '#9fb0ff'); box(60, 556, 380, 130, '#000'); tx(String(n).padStart(3, '0'), 250, 625, 118, '#fff', 'Mono');
  tx('YOU ARE UP', 750, 525, 40, '#9fb0ff'); box(560, 556, 380, 130, '#000'); const v = R600[n]; tx((v < 0 ? '−£' : '£') + abs(v), 750, 625, 118, v < 0 ? '#ff6a6a' : '#4be08a', 'Mono', 350);
  const gx = 60, gw = 880, gy = 915, gh = 190; g.fillStyle = '#555d8a'; g.fillRect(gx, gy, gw, 4);
  g.strokeStyle = '#4be08a'; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= n; i += 2) { const x = gx + gw * i / 600, y = gy - gh * R600[i] / 540; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  if (on(8, 'average')) { g.setLineDash([22, 14]); g.strokeStyle = '#ffd23f'; g.lineWidth = 7; g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + gw, gy - gh * 500 / 540); g.stroke(); g.setLineDash([]); box(70, 715, 500, 76, '#ffd23f'); tx('the average: +83p a roll', 320, 755, 44, '#14101f', 'InterX', 470); }
};

export default {
  LT01: lesson('LT01', 'WHAT IS LINEARITY\nOF EXPECTATION?', {
    mood: 'night', music: 'funk*.8', look: { key: [1.15, .95, 1.05], sky: [.42, .4, .66], bloom: .5, exp: 1.15 },
    end: { mode: 'prob', who: 'p,k', arm: ['cheer', 'present'] }, stk: { qs: [['A six wins £10, else pay £1. Worth per roll?', ['£0', '83p', '£1.67', '£10'], 1]] },
    cast: { k: ['s1 h:slick/grey t:shirt/red l:char mo:grey hat:bowler/black w:1.15', 1.35, -.55, -20, { to: 'p' }], p: ['s2 h:curtain/brown t:hoodie/teal l:slate', -1.2, .7, 62, { to: 'k' }] },
    set(s) {
      const bulbs = ['#ff5a4a!', '#ffd23f!', '#4be08a!', '#5fa8ff!', '#ff8fc0!'];
      // boardwalk, sea, moon
      s.add(PR.floor(12, 7, '#7a5236').at(0, 0, .5), ...N(16, i => B(.03, .012, 7, '#4e3222', -5.6 + i * .75, .002, .5)), B(30, .1, 12, '#123056', 0, -.35, -10), ...N(14, i => B(1.4, .02, .08, '#6f9ad0!', -7 + (i * 5 % 14), -.22, -5.2 - (i % 5) * 1.6)), B(12, .08, .1, '#c9a27a', 0, .85, -3), ...N(13, i => B(.1, .9, .1, '#c9a27a', -6 + i, 0, -3)), S(.55, '#fff4cc!', -3.6, 6.4, -12, 2), ...N(40, i => { const r = rng('st' + i); return S(.02 + r() * .02, '#ffffff!', -7 + r() * 14, 2.6 + r() * 6, -12.5, 0); }));
      // ferris wheel out on the pier
      const wheel = G(T(1.7, .045, '#ff8fc0!', 0, 0, 0, 40), T(1.35, .025, '#5fa8ff!', 0, 0, 0, 40), ...N(12, i => { const a = i / 12 * TAU; return G(rod([0, 0, 0], [cos(a) * 1.7, sin(a) * 1.7, 0], .018, '#8a90c0'), S(.15, bulbs[i % 5], cos(a) * 1.7, sin(a) * 1.7, 0, 1)); })).at(3.1, 3.4, -8.5); s.add(wheel, rod([2.4, 0, -8.5], [3.1, 3.4, -8.5], .07, '#4a4a6a'), rod([3.8, 0, -8.5], [3.1, 3.4, -8.5], .07, '#4a4a6a'));
      // the booth
      s.add(B(2.9, 3.75, .14, '#2a1f4a', 0, 0, -1.34), ...[-1, 1].map(q => G(C(.07, .07, 3.8, '#e8e0d0', q * 1.48, 0, -1.22, 10), ...N(7, i => C(.076, .076, .2, '#d9323f', q * 1.48, .25 + i * .5, -1.22, 10)))), ...N(12, i => R(.256, .28, .3, i % 2 ? '#d9323f' : '#f6efe0', -1.41 + i * .256, 3.76, -1.14, .1)), ...N(15, i => S(.045, bulbs[i % 5], -1.45 + i * .207, 3.73, -.94, 0)));
      s.add(R(2.9, .95, .8, '#1f6f8f', 0, 0, .05, .04), B(3.0, .07, .9, '#e9d9a8', 0, .93, .05), ...N(9, i => B(.12, .9, .02, i % 2 ? '#2a86a8' : '#185a74', -1.28 + i * .32, .02, .46)), B(1.9, .012, .6, '#1f7a45', -.1, 1.0, .08));
      const neon = sign('6 WINS £10', 2.5, .56, { bg: '#140c24', c: '#ff4fa0', font: 'Neon', glow: 1 }, 0, 4.4, -1.15); s.add(neon, ...[-1, 1].map(q => B(2.62, .045, .06, '#5ff0ff!', 0, 4.4 + q * .31 - .022, -1.13)));
      const bd = texq(2.3, 2.19, board(s), 0, 2.55, -1.24, 0, { dyn: 1, glow: 1, res: 430 }); s.add(bd, B(2.42, 2.3, .05, '#8a6a2a', 0, 1.4, -1.29));
      const sg = sign('WORK IT OUT, THEN SAY YES', 1.65, .26, { bg: '#ffd23f', font: 'InterX' }, 0, .76, .5); s.add(sg);
      // neighbours on the front
      const claw = G(R(.9, .85, .7, '#7a3fd0', 0, 0, 0, .05), B(.86, 1.0, .66, '#bfe8ff@.22', 0, .85, 0), R(.94, .3, .74, '#7a3fd0', 0, 1.85, 0, .05), sign('CLAW', .7, .2, { bg: '#ffd23f', font: 'InterX' }, 0, 2.0, .39), ...N(14, i => S(.13, ['#ff8fc0', '#5fd0ff', '#ffd23f', '#4be08a'][i % 4], -.3 + (i % 5) * .15, .96 + Math.floor(i / 5) * .14, (i % 3) * .12 - .12, 1)), rod([0, 1.85, 0], [0, 1.55, 0], .012, '#ccc')).at(-2.45, 0, -.9).ry(.3); s.add(claw);
      s.add(G(R(.95, 1.0, .7, '#d9602a', 0, 0, 0, .05), B(.88, .55, .6, '#bfe8ff@.2', 0, 1.0, 0), sign('PENNY FALLS', .86, .22, { bg: '#140c24', c: '#ffd23f', font: 'InterX', glow: 1 }, 0, 1.7, .32), ...N(30, i => C(.055, .055, .02 + (i % 4) * .02, '#e8c060', -.34 + (i % 6) * .135, 1.0, -.2 + Math.floor(i / 6) * .1, 10))).at(2.5, 0, -.8).ry(-.3));
      for (const [x0, x1] of [[-4.5, -1.55], [1.55, 4.5]]) s.add(...N(11, i => { const u = i / 10; return S(.05, bulbs[i % 5], x0 + (x1 - x0) * u, 3.4 - .4 * sin(PI * u), -1.2, 0); }), rod([x0, 3.45, -1.2], [(x0 + x1) / 2, 3.04, -1.2], .006, '#333'), rod([(x0 + x1) / 2, 3.04, -1.2], [x1, 3.45, -1.2], .006, '#333'));
      // the die and the money on the counter
      const dc = s.prop('die', die(.34)).at(-.1, 1.18, .1); s.add(dc);
      const win = N(10, i => { const m = C(.075, .075, .026, '#ffd23f', -.47, 1.01 + i * .028, .18, 14); s.add(m); return m; }), lose = C(.075, .075, .03, '#e8c060', .27, 1.01, .18, 14); s.add(lose);
      s.cam('bd', [0, 2.2, 4.55], [0, 2.05, -1.24], 40); s.cam('die', [.15, 2.05, 2.75], [-.1, 1.02, .08], 36); s.cam('tb', [.1, 2.45, 6.7], [0, 2.0, -.2], 42);
      s.cams.wide = { eye: [.2, 2.4, 8.0], look: [0, 2.15, -.6], fov: 42 };
      // rolls: [start, land, face]
      const r = (n, a, b, f) => [s.wt(n, a), s.wt(n, b), f];
      const ROLLS = [r(3, 'Roll', 'six', 6), r(3, 'Anything', 'else', 3), [s.wt(7), s.wt(7, 'rolls'), 2], r(8, 'Not', 'every', 4), r(8, 'Being', 'average', 6)];
      return (t, c) => {
        let cur = null; for (const q of ROLLS) if (t >= q[0]) cur = q;
        let rx = 0, rz = 0, y = 1.18, x = -.1;
        if (cur) { const [a, b, f] = cur, u = cl((t - a) / Math.max(.5, b - a)), rem = 1 - eo(u); [rx, rz] = TOP[f]; rx += rem * 4 * PI; rz += rem * 2 * PI; y += .55 * abs(sin(u * PI * 2.5)) * (1 - u); x += .35 * rem; }
        dc.rotation.set(rx, cur ? (1 - eo(cl((t - cur[0]) / Math.max(.5, cur[1] - cur[0])))) * 3 : .5, rz); dc.position.set(x, y, .1);
        const w = t - s.wt(3, 'ten'), l = t - s.wt(3, 'one'), gone = t >= s.wt(4);
        win.forEach((m, i) => m.visible = !gone && w > i * .045); lose.visible = !gone && l > 0;
        sg.visible = t >= s.wt(9, 'before'); wheel.rotation.z = t * .12;
      };
    },
    shots: `
1 wide | k:smile, p:smile
2 wide push | k:happy+present | #whoosh ; #gull:.4
.@average cam bd static | - | #ding ; #spark@forever
3 cam tb push | k:grin+present, p:happy | #tick
.@Roll cam die static | - | #roll:.7 ; #clack@six ; pop:+£10~green~300~190@ten ; #cash@ten
.@Anything cam die long | - | #roll:.5 ; #clack@else ; pop:−£1~red~300~190@one ; #coin@one
4 cu p push | p:think+chin | #tick
.@trader cu k | k:smug+pointup | #ding
.@What cam bd static | - | #slideup
5 cam bd static | - | #ding@One ; #wrong:.5@Five
6 cam bd static | - | #chalk@ten ; #chalk@minus ; #chalk@Five#2 ; #right@83p
7 cam die static | p:sad+droop | #roll:.6 ; pop:−£1~red~300~190@rolls ; #coin@rolls
.@But cam bd static | p:neutral+rest | #count@play ; #count@hundred ; #count@times ; #cash@five
8 cam tb push | p:think+chin, k:smug+cross | #roll:.5
.@Being cam bd static | - | #clack@Being ; #ding@average
9 cu p push | p:focus+think | #tick
.@work cam bd static | p:happy+pointup | #ding@before
`,
  }),
};
