// LT07 Bayes: a floodlit football stadium with exactly 1,000 people in one stand (40 across, 25 up). Ten are ill (red shirts);
// the positive tests stand up: 9 red, 89 healthy in yellow. The big screen over the stand keeps the working.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, bake, texq, sign, N, rng, fit, rr, cl, eio, eo, sin, cos, abs, PI, TAU } = K;

const COLS = 40, ROWS = 25, DX = .36, DY = .3, DZ = .42;
const px = i => (i - (COLS - 1) / 2) * DX, py = j => .95 + j * DY, pz = j => -j * DZ;
const SKINS = ['#f0cbb0', '#d9a066', '#a86f4a', '#8e5236', '#eebf9b'], HAIR = ['#1c1717', '#3b2a20', '#d9ac5a', '#c4602c', '#9a9a9f'], SHIRT = ['#5b6c9c', '#4a5a86', '#6d7ea8', '#44507a', '#7a86a6'];

// who is who: the ten ill sit together in one row near the front; 89 of the other 990 are false alarms
const ILL = N(10, k => 6 * COLS + 15 + k);            // row 7, seats 16-25; the last one tests negative
const FALSE = (() => { const r = rng('lt07fp'); const pool = N(1000, i => i).filter(i => !ILL.includes(i)); for (let i = pool.length - 1; i > 0; i--) { const q = Math.floor(r() * (i + 1)); [pool[i], pool[q]] = [pool[q], pool[i]]; } return pool.slice(0, 89); })();

const fan = (i, { shirt, up, dim }) => {
  const r = rng('f' + i), x = px(i % COLS), j = Math.floor(i / COLS), y = py(j), z = pz(j);
  const sk = SKINS[Math.floor(r() * 5)], hr = HAIR[Math.floor(r() * 5)], sh = shirt || SHIRT[Math.floor(r() * 5)];
  const k = c => dim ? K.mix(c, '#0a0e1c', .72) : c;
  if (!up) return [[.25, .2, .16, k(sh), x, y, z], [.15, .14, .14, k(sk), x, y + .2, z + .01], [.165, .055, .155, k(hr), x, y + .33, z]];
  return [[.17, .14, .1, '#1c2140', x, y, z + .06], [.27, .28, .17, sh, x, y + .13, z + .06], [.17, .16, .15, sk, x, y + .41, z + .07], [.185, .06, .17, hr, x, y + .56, z + .06],
    ...[-1, 1].map(q => [.065, .27, .08, sh, x + q * .165, y + .34, z + .06]), ...[-1, 1].map(q => [.07, .07, .08, sk, x + q * .165, y + .61, z + .06])];
};

const board = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000);
  const on = (n, w) => t >= s.wt(n, w);
  const tx = (str, x, y, size, c = '#fff', font = 'InterX', max = 940, al = 'center') => { size = fit(g, str, max, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const box = (x, y, w, h, c) => { rr(g, x, y, w, h, 18); g.fillStyle = c; g.fill(); };
  g.fillStyle = '#070b1a'; g.fillRect(0, 0, 1000, 560); g.strokeStyle = '#3dff8b'; g.lineWidth = 10; g.strokeRect(5, 5, 990, 550);
  if (!on(3, 'One')) {
    tx("BAYES' THEOREM", 500, 90, 104, '#3dff8b', 'Anton');
    if (on(2, 'update')) { box(40, 200, 330, 150, '#27345e'); tx('what you', 205, 245, 52); tx('BELIEVE', 205, 305, 66); }
    if (on(2, 'new')) { tx('+', 420, 275, 90, '#ffd23f'); box(470, 200, 490, 150, '#5a4710'); tx('NEW EVIDENCE', 715, 277, 68, '#ffd23f', 'InterX', 450); }
    if (on(2, 'comes')) { tx('= an UPDATED belief', 500, 455, 82, '#3dff8b'); }
    return;
  }
  // the facts, kept across the top
  tx('1 in 100 have the illness', 500, 58, 56);
  if (on(3, 'test')) tx('test catches 9 in 10 who have it', 500, 126, 48, '#ff8a94');
  if (on(4, 'nine')) tx('false alarm: 9 in 100 who don’t', 500, 190, 48, '#ffd23f');
  g.fillStyle = '#2b3563'; g.fillRect(30, 228, 940, 5);
  if (!on(6, 'Take')) {
    if (on(5, 'positive')) tx('YOU TEST POSITIVE', 500, 310, 92, '#fff', 'Anton');
    if (on(5, 'ninety')) { tx('90% ill?', 500, 420, 100, '#ff5a6a', 'Anton'); if (on(5, 'count')) { g.fillStyle = '#ff5a6a'; g.fillRect(320, 418, 360, 12); tx('LET’S COUNT', 500, 505, 66, '#3dff8b', 'Anton'); } }
    return;
  }
  if (on(9, 'Start')) {
    tx('CHANCE YOU’RE ILL', 500, 270, 54, '#aab4e8');
    box(40, 310, 340, 190, '#27345e'); tx('before the test', 210, 345, 36, '#c9d2ff', 'InterX', 300); tx('1%', 210, 435, 112, '#fff', 'Anton');
    if (on(9, 'evidence')) { tx('→', 500, 415, 110, '#3dff8b'); box(620, 310, 340, 190, '#14502f'); tx('after it', 790, 345, 36, '#bfffd8'); tx('9%', 790, 435, 112, '#3dff8b', 'Anton'); }
    if (on(9, 'replace')) { tx('not 90%', 500, 530, 44, '#ff5a6a'); }
    return;
  }
  const row = (y, c, a, b, p, q) => { box(30, y - 46, 940, 92, c); tx(a, 56, y + 2, 46, '#fff', 'InterX', 400, 'left'); if (p) tx('→', 500, y, 56, '#fff'); if (p) tx(b, 944, y + 2, 50, q, 'InterX', 410, 'right'); };
  tx('1,000 people', 500, 270, 50, '#aab4e8');
  if (on(6, 'Ten')) row(345, '#8a1f33', '10 ill', '9 test +', on(6, 'nine'), '#fff');
  if (on(7, 'Nine')) row(445, '#5a4710', '990 healthy', '89 test +', on(7, 'eighty'), '#ffd23f');
  if (on(8, 'So')) {
    g.fillStyle = '#070b1a'; g.fillRect(14, 240, 972, 300);
    tx('9 + 89 = 98 positive tests', 500, 295, 66);
    if (on(8, 'only')) tx('only 9 are real', 500, 380, 66, '#ff8a94');
    if (on(8, 'about')) { box(180, 430, 640, 110, '#3dff8b'); tx('9 ÷ 98 ≈ 9%', 500, 488, 90, '#04100b', 'Anton'); }
  }
};

export default {
  LT07: lesson('LT07', 'HOW MUCH\nSHOULD YOU BET?', {
    mood: 'night', music: 'epic*.6', look: { key: [1.35, 1.3, 1.25], sky: [.52, .55, .74], ground: [.3, .34, .3], exp: 1.12, bloom: .45, bgt: [.02, .03, .1], bgb: [.1, .14, .3] },
    end: { mode: 'prob', who: 'you,doc', arm: ['cheer', 'present'] }, stk: { qs: [['1 in 100 are ill. Test catches 90%, false alarm 9%. You test +. Chance ill?', ['90%', '50%', '9%', '1%'], 2]] },
    cast: { you: ['s2 h:quiff/ginger t:sweater/white l:navy', -1.0, 2.6, 24, { to: 'doc' }], doc: ['s6 h:bun/black t:tee/white/teal l:slate g', .95, 2.5, -30, { to: 'you' }] },
    set(s) {
      // pitch, lines, advertising boards
      s.add(PR.floor(34, 44, '#2f8a46').at(0, 0, 9), ...N(12, i => B(34, .006, 1.3, '#38994f', 0, .002, 1 + i * 2.6)), B(20, .012, .09, '#eaf5ea', 0, .004, 1.5), B(.09, .012, 26, '#eaf5ea', 0, .004, 14), T(2.4, .045, '#eaf5ea', 0, .02, 9, 40).rx(PI / 2));
      const ads = [['UPDATE F.C.', '#1f6b3c'], ['HOT PIES', '#b5283a'], ['COUNT FIRST', '#24346b'], ['TEA £1', '#8a5a14'], ['UPDATE F.C.', '#1f6b3c']];
      ads.forEach(([a, c], i) => s.add(sign(a, 2.95, .62, { bg: c, c: '#fff', font: 'Anton', d: .08 }, -6 + i * 3, .4, .55)));
      // the terrace: 25 steps, a seat for everyone, rails at the sides
      const steps = N(ROWS, j => [COLS * DX + .4, py(j) - .02, DZ, j % 2 ? '#3a4266' : '#333a5c', 0, 0, pz(j) - .02]);
      const seats = N(1000, i => [.29, .27, .05, '#202a52', px(i % COLS), py(Math.floor(i / COLS)) - .02, pz(Math.floor(i / COLS)) - .13]);
      s.add(bake(steps), bake(seats));
      for (const q of [-1, 1]) s.add(rod([q * 7.45, 1.0, .2], [q * 7.45, py(24) + .9, pz(24)], .06, '#c9ccd4'), ...N(9, i => rod([q * 7.45, py(i * 3) - .1, pz(i * 3)], [q * 7.45, py(i * 3) + .9, pz(i * 3) + .06], .035, '#8a8f9c')));
      // the people
      const nobody = new Set([...ILL, ...FALSE]);
      const rest = N(1000, i => i).filter(i => !nobody.has(i));
      const lit = bake(rest.flatMap(i => fan(i, {}))), dim = bake(rest.flatMap(i => fan(i, { dim: 1 }))); s.add(lit, dim);
      const one = (i, o) => { const m = bake(fan(i, o), o.glow ? { em: o.glow } : undefined); s.add(m); return m; };
      // [seat, plain, red sitting, standing]
      const ill = ILL.map((i, k) => ({ plain: one(i, {}), red: one(i, { shirt: '#ff2f45', glow: .08 }), up: k < 9 ? one(i, { shirt: '#ff2f45', up: 1, glow: .08 }) : null, k }));
      const fps = FALSE.map(i => ({ sit: one(i, {}), up: one(i, { shirt: '#ffd23f', up: 1, glow: .35 }), col: i % COLS, row: Math.floor(i / COLS) }));
      // roof, screen, floodlights, sky
      s.add(B(17, .25, 2.4, '#1a2140', 0, 15.9, -11.2), ...[-1, 1].map(q => rod([q * 7.8, 0, -10.6], [q * 7.8, 16, -10.6], .14, '#4a527a')));
      s.add(B(12.4, 6.7, .25, '#141a33', 0, 9.05, -10.95), texq(11.9, 6.66, board(s), 0, 12.4, -10.78, 0, { glow: 1, res: 92, key: t => { let n = 0; for (const [l, w] of MARKS) if (t >= s.wt(l, w)) n++; return n; } }));
      const MARKS = [[2, 'update'], [2, 'new'], [2, 'comes'], [3, 'One'], [3, 'test'], [4, 'nine'], [5, 'positive'], [5, 'ninety'], [5, 'count'], [6, 'Take'], [6, 'Ten'], [6, 'nine'], [7, 'Nine'], [7, 'eighty'], [8, 'So'], [8, 'only'], [8, 'about'], [9, 'Start'], [9, 'evidence'], [9, 'replace']];
      for (const q of [-1, 1]) { s.add(rod([q * 9.4, 0, -8], [q * 8.4, 15.6, -8], .16, '#5a628a'), B(2.1, 1.2, .3, '#2a3050', q * 8.3, 15.3, -8), ...N(12, i => S(.19, '#fffbe0!', q * 8.3 - .66 + (i % 4) * .44, 15.55 + Math.floor(i / 4) * .36, -7.8, 1))); }
      const r = rng('lt07sky'); s.add(...N(70, () => S(.05 + r() * .05, '#ffffff!', -14 + r() * 28, 14 + r() * 10, -16, 0)));
      // the test result
      const card = G(R(.34, .44, .03, '#ffffff', 0, -.22, 0, .02), sign('TEST\n+', .3, .4, { d: 0, bg: '#ffffff', c: '#c8202f', font: 'InterX' }, 0, 0, .025));
      s.prop('card', card, [0, .02, .1, 0, 0, 0]); card.at(0, -6, 0);

      s.cams.wide = { eye: [0, 11.5, 39], look: [0, 6.3, -5], fov: 40 };
      s.cam('low', [-4.5, 2.0, 21], [0, 6.6, -6], 46);
      s.cam('all', [0, 12.2, 37.5], [0, 5.2, -5], 40);
      s.cam('screen', [0, 8.5, 28.5], [0, 9.9, -10.8], 34);
      s.cam('ten', [0, 6.0, 11.2], [px(19.5), 2.35, pz(6)], 33);
      s.cam('you', [-.3, 1.55, 6.8], [-.98, 1.25, 2.6], 32);

      const tTen = s.wt(6, 'Ten'), tNine = s.wt(6, 'nine'), tF = s.wt(7, 'nine'), tF2 = Math.max(tF + 1.2, s.wt(7, 'eighty')), tOnly = s.wt(8, 'only'), t9 = s.wt(9, 'Start');
      return (t, c) => {
        const dimmed = t >= tOnly && t < t9; lit.visible = !dimmed; dim.visible = dimmed;
        ill.forEach(p => {
          const red = t >= tTen + p.k * .05; const upAt = tNine + p.k * .07; const up = p.up && t >= upAt;
          p.plain.visible = !red; p.red.visible = red && !up; if (p.up) { p.up.visible = !!up; p.up.position.y = -.16 * (1 - eo((t - upAt) / .25)); }
        });
        fps.forEach(p => { const at = tF + (tF2 - tF) * (p.col + p.row * .3) / 48; const up = t >= at; p.sit.visible = !up; p.up.visible = up; p.up.position.y = -.16 * (1 - eo((t - at) / .25)); });
        card.visible = t >= s.wt(5) - .1 && t < s.wt(6);
      };
    },
    shots: `
1 wide | you:smile, doc:smile
2 cam low long push | - | #crowd:.7 ; #whistle:.5
3 cam screen static | - | #ding@One ; #tick@test
4 cam screen static | - | #wrong:.5@wrongly ; #tick@don't
5 cam you long push | you:sweat+hold=card+show, doc:flat+chin | #sting:.6@positive
.@Most cam you static | you:scared+hold=card+show | pop:90%?~red~300~200@ninety ; #heart@ninety
.@Let's cam screen static | - | #ding@count
6 cam all long push | - | #crowd:.6 ; !x
.@Ten cam ten long push | - | #ding@Ten ; #pop@nine
7 cam all static | - | #swoop@nine ; #crowd@nine ; #count@eighty
8 cam all long push | - | #tick@ninety ; #thud@only ; #ding@about
.@That's cam screen static | - | #right@nine
9 cam all static | - | #chalk@Start
.@let cam screen static | - | #ding@evidence ; #wrong:.4@replace
`,
  }),
};
