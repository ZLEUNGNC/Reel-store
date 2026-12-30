// LT08 Kelly: a racecourse betting ring. A bookie's chalk board keeps the working, a glass bowl of £2 coins grows and shrinks with
// every bet, and three horses called 1%, 20% and 100% run the long run behind, under a tote board.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, setRod, lathe, bake, poly, texq, sign, N, rng, fit, rr, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const POT = [-.22, .92, .3], BAG = [1.28, .95, .1], MAT = [.5, .93, .52];

const board = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000);
  const on = (n, w) => t >= s.wt(n, w);
  const tx = (str, x, y, size, c = '#f6f4e8', font = 'Hand', max = 930, al = 'center') => { fit(g, str, max, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  const line = (x0, y0, x1, y1, c, w = 6, dash) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); };
  g.fillStyle = '#1d3129'; g.fillRect(0, 0, 1000, 720);
  const Y = '#ffd96a', GR = '#7dffa0', RD = '#ff8a7a';
  if (!on(3, 'Here\'s')) {
    tx('A GOOD BET?', 500, 130, 140, Y, 'Marker');
    if (on(2, 'half')) tx('that is only HALF the job', 500, 290, 96);
    if (on(2, 'other')) tx('HOW MUCH', 500, 470, 170, '#fff', 'Marker'); if (on(2, 'bet')) tx('do you bet?', 500, 620, 130, GR);
    return;
  }
  if (!on(4, 'So')) {
    tx('THE COIN', 500, 85, 100, Y, 'Marker');
    if (on(3, 'sixty')) tx('HEADS  60%', 260, 260, 100, GR, 'Marker', 450);
    if (on(3, 'Heads')) tx('you win your stake', 745, 260, 80, GR, 'Hand', 450);
    if (on(3, 'Tails')) { tx('TAILS  40%', 260, 430, 100, RD, 'Marker', 450); tx('you lose it', 745, 430, 90, RD, 'Hand', 450); }
    if (on(3, 'lose')) { line(60, 530, 940, 530, '#f6f4e8', 4); tx('£10 on it: +£10 or −£10', 500, 625, 90); }
    return;
  }
  if (!on(5, 'Bet')) {
    tx('BET EVERYTHING?', 500, 90, 108, Y, 'Marker');
    if (on(4, 'everything')) { tx('start', 150, 240, 66); tx('£100', 150, 350, 130); }
    if (on(4, 'everything')) { tx('heads', 500, 240, 66, GR); tx('£200', 500, 350, 130, GR); tx('→', 325, 350, 100); }
    if (on(4, 'tails')) { tx('tails', 850, 240, 66, RD); tx('£0', 850, 350, 140, RD); tx('→', 675, 350, 100); }
    if (on(4, 'nothing')) tx('nothing to bet with.', 500, 520, 100);
    if (on(4, 'Forever')) tx('FOREVER.', 500, 645, 120, RD, 'Marker');
    return;
  }
  if (!on(6, 'Kelly')) {
    tx('BET 1%', 500, 90, 120, Y, 'Marker');
    tx('stake £1 of £100', 500, 230, 96);
    if (on(5, 'never')) tx('never bust', 500, 370, 110, GR, 'Marker');
    if (on(5, 'rich')) tx('after 100 flips, typically:', 500, 500, 80);
    if (on(5, 'slowly')) tx('£100 → about £122', 500, 620, 110, '#fff', 'Marker');
    return;
  }
  if (!on(7, 'Over')) {
    tx('THE KELLY RULE', 500, 80, 100, Y, 'Marker');
    if (on(6, 'edge')) tx('bet your edge', 500, 195, 96);
    if (on(6, 'Sixty')) { tx('60% − 40%', on(6, 'twenty') ? 340 : 500, 330, 110, '#fff', 'Marker', 560); if (on(6, 'twenty')) tx('= 20%', 800, 330, 120, GR, 'Marker', 340); }
    if (on(6, 'every')) { tx('of £100 → bet £20', 500, 470, 90); tx('of £120 → bet £24', 500, 575, 90); }
    if (on(6, 'every')) tx('(for a win-or-lose-your-stake bet)', 500, 675, 50, '#b9cfc4');
    return;
  }
  if (!on(8, 'Real')) {
    tx('THE LONG RUN', 500, 90, 110, Y, 'Marker');
    tx('same coin, three bettors', 500, 230, 80);
    tx('20% of the pot, every flip', 500, 390, 90, GR, 'Marker');
    if (on(7, 'faster')) tx('grows fastest', 500, 520, 110, '#fff', 'Marker');
    if (on(7, 'other')) tx('of any fixed fraction', 500, 640, 80);
    return;
  }
  // growth per flip against the fraction bet: what you believe (60%) and what may be true (55%)
  const X = f => 90 + f * 2150, Yg = v => 375 - v * 9000;   // v = typical growth per flip
  const gr = (p, f) => p * Math.log(1 + f) + (1 - p) * Math.log(1 - f);
  const curve = (p, f1, c, dash) => { g.strokeStyle = c; g.lineWidth = 9; g.setLineDash(dash || []); g.beginPath(); for (let f = 0; f <= f1 + 1e-9; f += .005) f ? g.lineTo(X(f), Yg(gr(p, f))) : g.moveTo(X(f), Yg(0)); g.stroke(); g.setLineDash([]); };
  tx('GROWTH vs HOW MUCH YOU BET', 500, 52, 62, Y, 'Marker');
  line(X(0), Yg(0), X(.41), Yg(0), '#f6f4e8', 4); line(X(0), 150, X(0), 515, '#f6f4e8', 4); tx('no growth', 985, Yg(0) - 30, 36, '#b9cfc4', 'Hand', 200, 'right');
  for (const f of [.1, .2, .3, .4]) tx(f * 100 + '%', X(f), 545, 46);
  curve(.6, .4, GR); tx('if it really is 60%', 800, 190, 46, GR, 'Hand', 330);
  const dot = (p, f, c) => { g.fillStyle = c; g.beginPath(); g.arc(X(f), Yg(gr(p, f)), 17, 0, TAU); g.fill(); };
  const half = on(8, 'half');
  if (half) { line(X(.1), Yg(0), X(.1), Yg(gr(.6, .1)), Y, 4, [10, 9]); dot(.6, .1, Y); tx('HALF 10%', X(.1) - 90, Yg(gr(.6, .1)) - 44, 46, Y, 'Marker', 220); dot(.6, .2, GR); tx('KELLY 20%', X(.2), Yg(gr(.6, .2)) - 48, 46, GR, 'Marker', 250); }
  if (on(8, 'edge')) { curve(.55, .3, RD, [22, 14]); dot(.55, .1, Y); dot(.55, .2, RD); }
  if (on(8, 'edge')) tx('if it is only 55%:', 500, 597, 52, RD);
  if (on(8, 'too')) tx('bet 20%: no growth at all', 500, 652, 58, RD);
  if (on(8, 'little')) tx('bet 10%: still grows', 500, 700, 52, Y);
};

const tote = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000);
  g.fillStyle = '#101418'; g.fillRect(0, 0, 1000, 560); g.strokeStyle = '#ffd23f'; g.lineWidth = 12; g.strokeRect(6, 6, 988, 548);
  const tx = (str, x, y, size, c, al = 'center', max = 920, font = 'Mono') => { fit(g, str, max, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(str, x, y); };
  tx('TYPICAL POT AFTER 100 FLIPS', 500, 62, 62, '#ffd23f', 'center', 920, 'Anton'); tx('everyone starts with £100', 500, 135, 46, '#aab4c8');
  [['bet 1%', '£122', '#8fd8ff'], ['bet 20%', '£749', '#7dffa0'], ['bet 50%', '£3', '#ff9a8a'], ['bet 100%', '£0', '#ff6a5a']].forEach(([a, b, c], i) => { const y = 225 + i * 92; if (i === 1) { g.fillStyle = '#153a24'; g.fillRect(20, y - 44, 960, 88); } tx(a, 60, y, 64, c, 'left', 460); tx(b, 940, y, 70, c, 'right', 400); });
};

const horse = (coat, silk, label) => {
  const g = G(), body = G(R(.9, .4, .36, coat, 0, .5, 0, .17), rod([.3, .75, 0], [.6, 1.14, 0], .12, coat), R(.4, .22, .22, coat, .7, 1.04, 0, .09), ...[-1, 1].map(q => C(0, .05, .14, coat, .58, 1.24, q * .07, 5)), S(.025, '#111', .75, 1.19, .115, 0), rod([.3, .86, 0], [.56, 1.22, 0], .05, '#1c1410'), rod([-.43, .84, 0], [-.68, .5, 0], .07, '#1c1410'));
  const legs = [[.32, -1], [.32, 1], [-.32, -1], [-.32, 1]].map(([x, z]) => { const l = G(rod([0, 0, 0], [0, -.55, 0], .06, coat), B(.14, .1, .13, '#1c1410', .02, -.6, 0)).at(x, .6, z * .12); body.add(l); return l; });
  const jock = G(R(.26, .32, .24, silk, 0, 0, 0, .08), S(.13, '#e9b896', .06, .44, 0, 1), S(.135, silk, .05, .52, 0, 1), rod([.04, .24, .13], [.4, .1, .1], .045, silk)).at(-.02, .9, 0).rz(-.35); body.add(jock);
  const tag = sign(label, .96, .32, { bg: silk, c: '#fff', font: 'InterX', pad: .1, d: .03 }, 0, 1.9, 0);
  g.add(body, tag); g.body = body; g.legs = legs; g.jock = jock; return g;
};

const brolly = (x, z, a, b) => G(rod([0, 0, 0], [0, 2.3, 0], .025, '#6b4226'), ...N(10, i => { const m = poly([[0, 0], [-.3, -.34], [.3, -.34]], .02, i % 2 ? a : b); const p = G(m.rx(-1.05)).at(0, 2.55, 0).ry(i / 10 * TAU); return p; }), S(.05, '#d9a92f', 0, 2.57, 0, 0)).at(x, 0, z);
const pitch = (x, z, name, c, ry) => G(R(.7, .8, .5, c, 0, 0, 0, .05), sign(name, .66, .3, { bg: '#fff8e6', font: 'InterX' }, 0, .55, .27), B(.8, .9, .06, '#1d3129', 0, 1.0, -.1), sign('2/1  5/1\nEVENS', .72, .7, { bg: '#1d3129', c: '#f6f4e8', font: 'Hand', d: 0 }, 0, 1.45, -.06), brolly(.45, -.25, c, '#f4f1ec')).at(x, 0, z).ry(ry);

export default {
  LT08: lesson('LT08', 'WHAT IS\nAN OPTION?', {
    mood: 'day', music: 'western*.65', look: { key: [1.3, 1.16, .95], sky: [.54, .6, .76], bgt: [.42, .66, .96], bgb: [.86, .93, 1], exp: 1.04 },
    end: { mode: 'market', who: 'pun,bk', arm: ['cheer', 'present'] }, stk: { q: 'A coin that lands heads 60%: your stake?', b: 10, k: 20, unit: '%' },
    cast: { bk: ['s1 h:crop/grey t:vest/forest/wine l:brown f:black hat:bowler/black mo:grey w:1.15', 1.5, .25, -32, { to: 'pun' }], pun: ['s3 h:curly/black t:suit/tan/white/forest l:tan hat:flat/brown', -1.55, .35, 36, { to: 'bk' }] },
    set(s) {
      // turf, sandy track, white rails, a stand, hills
      s.add(PR.floor(30, 30, '#5f9a3f').at(0, 0, -4), ...N(10, i => B(30, .004, .8, '#69a847', 0, .001, -3 + i * 1.6)), B(30, .012, 3.6, '#c9a26a', 0, .002, -6.9));
      for (const z of [-4.9, -8.95]) s.add(B(30, .07, .07, '#ffffff', 0, .72, z), B(30, .05, .05, '#ffffff', 0, .42, z), ...N(30, i => B(.07, .75, .07, '#ffffff', -14.5 + i, 0, z)));
      const r = rng('lt08');
      s.add(bake(N(5, j => [15, .3, .7, j % 2 ? '#8a8f9c' : '#7b8090', 0, .1 + j * .3, -11.4 - j * .5])), bake(N(190, i => { const j = i % 5; return [.2, .26, .14, ['#c8202f', '#24346b', '#e3a12e', '#f4f1ec', '#2f7d3e', '#6a3fa0'][Math.floor(r() * 6)], -7.2 + Math.floor(i / 5) * .38 + r() * .08, .4 + j * .3, -11.4 - j * .5]; })), bake(N(190, i => { const j = i % 5; return [.13, .13, .12, ['#f0cbb0', '#c98e66', '#8e5236'][i % 3], -7.16 + Math.floor(i / 5) * .38, .66 + j * .3, -11.4 - j * .5]; })));
      s.add(B(16, .2, 3.6, '#8a3a32', 0, 3.1, -12.6), ...N(7, i => rod([-7.6 + i * 2.53, 0, -11], [-7.6 + i * 2.53, 3.1, -11], .06, '#f4f1ec')), ...N(8, i => G(rod([0, 0, 0], [0, .9, 0], .02, '#ccc'), poly([[0, 0], [.45, -.13], [0, -.26]], .02, i % 2 ? '#d8453c' : '#ffd23f', 0, .9, 0)).at(-7 + i * 2, 3.3, -11)), PR.cloud(-4, 6.4, -14, 1.4), PR.cloud(3.6, 7.2, -15, 1.1), S(5, '#7fae55', -9, -2.4, -19, 2), S(6, '#8dbb60', 8, -3, -20, 2));
      // the ring: rival pitches and punters
      s.add(pitch(-3.0, -2.6, 'BIG TED', '#24346b', .4), pitch(2.9, -2.9, 'LUCKY LIL', '#b5283a', -.35), pitch(-4.6, -.8, 'HONEST AL', '#6a3fa0', .7), pitch(4.6, -1.0, 'MO’S ODDS', '#2f7d3e', -.7));
      [[-2.2, -1.7, 40], [-2.6, .2, 70], [2.3, -1.6, -50], [2.7, .3, -80], [-3.8, -3.4, 20], [3.9, -3.6, -30]].forEach(([x, z, y], i) => s.add(s.extra(`s${1 + i} h:${['crop', 'bob', 'side', 'bun'][i % 4]}/${['black', 'brown', 'ginger', 'grey'][i % 4]} t:sweater/${['rust', 'teal', 'wine', 'navy', 'olive', 'slate'][i]} l:char hat:flat/${['brown', 'forest', 'slate'][i % 3]}`, x, z, y)));
      // the bookie's board and table
      s.add(B(2.24, 1.66, .08, '#8a5a32', 0, 1.42, -.45), texq(2.12, 1.53, board(s), 0, 2.25, -.405, 0, { res: 450, em: .2, key: t => { let n = 0; for (const [l, w] of MARKS) if (t >= s.wt(l, w)) n++; return n; } }), ...[-1, 1].map(q => rod([q * 1.0, 0, -.5], [q * 1.0, 1.45, -.5], .045, '#6b4226')));
      const MARKS = [[2, 'half'], [2, 'other'], [2, 'bet'], [3, 'Here\'s'], [3, 'sixty'], [3, 'Heads'], [3, 'Tails'], [3, 'lose'], [4, 'So'], [4, 'everything'], [4, 'tails'], [4, 'nothing'], [4, 'Forever'], [5, 'Bet'], [5, 'never'], [5, 'rich'], [5, 'slowly'], [6, 'Kelly'], [6, 'edge'], [6, 'Sixty'], [6, 'twenty'], [6, 'every'], [7, 'Over'], [7, 'faster'], [7, 'other'], [8, 'Real'], [8, 'half'], [8, 'edge'], [8, 'too'], [8, 'little']];
      s.add(R(1.9, .07, .85, '#7a4a2a', 0, .85, .3, .02), B(1.8, .012, .76, '#1f6b42', 0, .92, .3), ...[-1, 1].flatMap(a => [-1, 1].map(b => rod([a * .85, 0, .3 + b * .34], [a * .8, .86, .3 + b * .3], .04, '#5a3620'))), R(.34, .26, .2, '#5a3620', BAG[0], BAG[1] - .2, BAG[2], .08));
      // the bowl and its coins (£2 each)
      s.add(lathe([[.001, 0], [.3, 0], [.42, .07], [.47, .24]], '#bfe4ff@.22', POT[0], POT[1] + .005, POT[2], 24), T(.47, .012, '#e8f6ff', POT[0], POT[1] + .245, POT[2], 28).rx(PI / 2));
      const spot = []; { const cr = rng('coins'); for (let L = 0; spot.length < 100; L++) { const R0 = .27 + .025 * L; for (const [n, q] of [[1, 0], [6, .4], [12, .75], [6, 1]]) for (let i = 0; i < n && spot.length < 100 && !(q === 1 && L < 2); i++) { const a = i / n * TAU + L * .5 + cr() * .2; spot.push([POT[0] + cos(a) * R0 * q, POT[1] + .012 + L * .036 + cr() * .006, POT[2] + sin(a) * R0 * q]); } } }
      const coins = spot.map((p, i) => { const m = C(.066, .066, .03, i % 3 ? '#f2c02e' : '#ffd95a', ...p, 12); s.add(m); return m; });
      const amount = texq(.5, .17, (g, W, H, t) => { const v = potAt(t).v; g.fillStyle = '#fff8e6'; rr(g, 0, 0, W, H, H * .25); g.fill(); fit(g, '£' + v, W * .9, H * .8, 'InterX'); g.fillStyle = v ? '#14502f' : '#c8202f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('£' + v, W / 2, H * .54); }, POT[0], 1.31, .32, 0, { res: 500, key: t => potAt(t).v, em: .25 }); s.add(amount);
      // the bettor's stake, on a red mat
      s.add(B(.4, .006, .3, '#b5283a', MAT[0], MAT[1], MAT[2]));
      const stake = N(12, i => { const m = C(.066, .066, .03, '#f2c02e', MAT[0] - .08 + (i % 2) * .16, MAT[1] + .008 + Math.floor(i / 2) * .034, MAT[2], 12); s.add(m); return m; });
      const big = PR.coin(.17, 'H', 'T'); s.add(big);
      // the race
      const HS_ = [horse('#8a5a2a', '#2a54e8', 'BET 1%'), horse('#3a2a22', '#1f8a4a', 'BET 20%'), horse('#b98452', '#c8202f', 'BET 100%')]; HS_[2].children[1].position.set(.1, .24, .85); HS_.forEach(h => { s.add(h); h.visible = false; });
      s.add(B(3.3, 1.9, .1, '#3a3d48', 0, 2.25, -10.1), texq(3.15, 1.764, tote(s), 0, 3.2, -10.03, 0, { res: 320, glow: 1 }), ...[-1, 1].map(q => rod([q * 1.4, 0, -10.15], [q * 1.4, 2.3, -10.15], .07, '#3a3d48')), ...N(9, i => B(.06, .9, .06, i % 2 ? '#111' : '#fff', 1.75, i * .0, -5.6 - i * .36)));

      // the money: [time, what's in the bowl, what's on the mat]
      const P = [[0, 100, 0]];
      const at = (n, w, d = 0) => s.wt(n, w) + d;
      P.push([at(4, 'everything'), 0, 100], [at(4, 'everything', .75), 200, 0], [at(4, 'One'), 0, 200], [at(4, 'tails', .7), 0, 0]);
      P.push([at(5, 'Bet'), 99, 1], [at(5, 'never'), 101, 0], [at(5, 'bust'), 100, 1], [at(5, 'rich'), 102, 0], [at(5, 'very'), 101, 1], [at(5, 'slowly'), 103, 0]);
      P.push([at(6, 'Kelly'), 100, 0], [at(6, 'twenty'), 80, 20], [at(6, 'every'), 120, 0], [at(6, 'time'), 96, 24]);
      const potAt = t => { let k = 0; while (k + 1 < P.length && P[k + 1][0] <= t) k++; const [t0, v, m] = P[k]; const [, pv, pm] = P[Math.max(0, k - 1)]; return { t0, v, m, pv, pm }; };
      // coin tosses: [leaves the hand, lands, tails?]
      const toss = [[s.wt(3, 'coin'), s.wt(3, 'sixty'), 0], [s.wt(3, 'Heads'), s.wt(3, 'double'), 0], [s.wt(3, 'Tails'), s.wt(3, 'lose'), 1], [at(4, 'everything', .15), at(4, 'everything', .75), 0], [at(4, 'One'), at(4, 'tails'), 1], [at(6, 'twenty', .5), at(6, 'every'), 0]];
      const z0 = s.wt(7, 'Over'), z1 = s.wt(7, 'end') + .3;

      s.cam('bd', [0, 2.05, 5.9], [0, 1.42, 0], 40);
      s.cam('pot', [.45, 3.45, 2.7], [.02, .98, .28], 36);
      s.cam('race', [-.3, 4.5, -.7], [0, 1.15, -7.6], 52);
      s.cam('all', [2.6, 3.0, 8.4], [0, 1.5, -1.5], 42);
      s.cams.wide = { eye: [.3, 2.5, 8.2], look: [0, 1.7, -1.2], fov: 42 };
      return (t, c) => {
        const q = potAt(t), k = t - q.t0;
        coins.forEach((m, i) => {
          const u = cl((k - (i % 25) * .016) / .45), was = i < q.pv / 2, is = i < Math.floor(q.v / 2);
          const from = was ? spot[i] : [BAG[0], BAG[1], BAG[2]], to = is ? spot[i] : BAG;
          const moving = was !== is && u < 1; m.visible = is || moving;
          if (moving) { const a = was ? spot[i] : BAG, b = is ? spot[i] : BAG; m.position.set(lerp(a[0], b[0], eio(u)), lerp(a[1], b[1], eio(u)) + .5 * sin(u * PI), lerp(a[2], b[2], eio(u))); } else m.position.set(...spot[i]);
        });
        const ns = q.m ? Math.min(12, Math.max(1, Math.round(q.m / 10))) : 0; stake.forEach((m, i) => m.visible = i < ns);
        let cur = null; for (const z of toss) if (t >= z[0]) cur = z;
        const u = cur ? cl((t - cur[0]) / Math.max(.35, cur[1] - cur[0])) : 1;
        big.position.set(.62, 1.27 + .42 * sin(u * PI), .55); big.rotation.set(-.12, cur ? (cur[2] ? PI : 0) + (1 - eo(u)) * TAU * 3 : 0, 0);
        big.visible = t < s.wt(7);
        // the race: 20% runs away, 1% plods, 100% goes down at the second stride
        const run = cl((t - z0) / (z1 - z0));
        HS_.forEach((h, i) => {
          h.visible = t >= s.wt(7) - .1 && t < s.wt(8);
          const fall = i === 2 ? eio((run - .16) / .14) : 0;
          const x = -1.35 + [run * .5, run * 2.5, Math.min(run, .16) * 5][i];
          h.position.set(x, 0, [-7.9, -6.6, -5.45][i]);
          const sp = run > 0 && run < 1 && !fall ? [6, 17, 17][i] : 0, ph = t * sp;
          h.legs.forEach((l, j) => l.rotation.z = fall ? (j < 2 ? 1.3 : -1.1) * fall : sp ? .65 * sin(ph + [0, .7, PI, PI + .7][j]) : 0);
          h.body.position.y = (sp ? .06 * abs(sin(ph)) : 0) - .42 * fall; h.body.rotation.z = -.35 * fall;
          h.jock.position.set(-.02 + .95 * fall, .9 - .35 * fall, 0); h.jock.rotation.z = -.35 - 1.3 * fall;
        });
      };
    },
    shots: `
1 wide | bk:smile, pun:smile
2 cam all long push | bk:grin+present | #horse:.6 ; #crowd:.5
.@The cam bd static | - | #chalk@other ; #ding@bet
3 cam bd static | - | #coin@coin ; #clack@sixty ; #coin@Heads ; #right@double ; #coin@Tails ; #wrong:.6@lose
4 cam bd static | - | #coin@everything ; #cash@everything
.@One cam pot static | - | #roll:.5 ; #clack@tails ; #crash:.5@nothing
.@Forever cam bd static | - | #sad:.7
5 cam pot static | - | #coin@never ; #coin@rich ; #coin@slowly
.@But cam bd static | - | #tick@slowly
6 cam bd static | - | #chalk@edge ; #chalk@Sixty ; #ding@twenty ; #coin@twenty
.@every - | - | #cash ; #coin@time
7 cam race static | - | #horse ; #crowd@faster ; #crash:.35@grows ; #ding@fraction
8 cam bd static | - | #chalk@half ; #chalk@edge ; #wrong:.5@too ; #right@little
`,
  }),
};
