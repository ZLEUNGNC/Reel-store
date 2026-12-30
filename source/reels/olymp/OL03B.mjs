// OL03B: IMO 2000 problem 4, part 2. Backstage after the show: brick, ropes and sandbags; a chalkboard for the remainders, cards pegged on a line for the proof.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, rod, texq, bake, N, rng, rr, fit, cl, eio, back, sin, abs, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), PX = 12, AX = 24, QX = 34;   // level cameras, 240 px = 1 unit at z = 0
const wx = (px, X = 0) => X + (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const RED = '#e0303c', WHITE = '#ffffff', BLUE = '#2f6ae0', INK = '#17101f', COL = [RED, WHITE, BLUE], FG = ['#fff', INK, '#fff'], NAME = ['red', 'white', 'blue'];
const slate = (g, w, h) => { box(g, 0, 0, w, h, '#16302a', 22); g.strokeStyle = '#b5874a'; g.lineWidth = 16; rr(g, 8, 8, w - 16, h - 16, 16); g.stroke(); };

// ---- station one: the first trick, then the remainders
const rem = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const on = (n, w) => t >= s.wt(n, w); slate(g, 1000, 930);
  tx(g, 'TRICK 1', 40, 66, 44, '#ffd23f', 'InterX', 200, 'left');
  if (on(2, 'one#2')) { box(g, 250, 36, 110, 64, RED, 12); tx(g, '1', 305, 70, 46); }
  if (on(2, 'hundred')) { box(g, 376, 36, 130, 64, WHITE, 12); tx(g, '100', 441, 70, 46, INK); }
  if (on(2, 'rest')) { box(g, 522, 36, 190, 64, BLUE, 12); tx(g, '2 to 99', 617, 70, 42); }
  if (on(2, 'Six')) tx(g, '6 ways', 965, 70, 52, '#ffd23f', 'InterX', 220, 'right');
  g.fillStyle = '#5a8a75'; g.fillRect(40, 122, 920, 4);
  if (on(3, 'completely')) tx(g, on(3, 'remainder') ? (on(3, 'three') ? 'TRICK 2:  remainder after ÷ 3' : 'TRICK 2:  the remainder') : 'TRICK 2', 500, 172, 56, '#fff');
  const cols = [[[1, 4, 7], 1, 'Red', 4], [[2, 5, 8], 2, 'White', 4], [[3, 6, 9], 0, 'Blue', 4]];
  cols.forEach(([v, r, w, n], i) => {
    const x = 70 + i * 300; if (!on(n, w)) return;
    box(g, x, 215, 260, 66, COL[i], 14); tx(g, NAME[i].toUpperCase(), x + 130, 250, 40, FG[i]);
    const words = [['one', 'four', 'seven'], ['two', 'five', 'eight'], ['three', 'six', 'nine']][i];
    v.forEach((q, j) => { if (on(4, words[j])) tx(g, String(q), x + 55 + j * 75, 326, 50, '#e8f4ee', 'InterX', 70); });
    if (on(4, words[2])) { tx(g, '… ' + [100, 98, 99][i], x + 130, 385, 36, '#a9d4c0'); tx(g, 'remainder ' + r, x + 130, 436, 40, '#ffd23f', 'InterX', 260); }
  });
  const sum = (y, a, b, r, n, w, wr) => { if (!on(n, w)) return; box(g, 140, y - 28, 56, 56, COL[a], 10); tx(g, '+', 228, y, 50); box(g, 260, y - 28, 56, 56, COL[b], 10); tx(g, on(5, wr) ? '→  remainder ' + r : '→', 350, y + 2, 50, '#fff', 'InterX', 500, 'left'); };
  sum(516, 0, 1, 0, 5, 'Red', 'zero'); sum(588, 0, 2, 1, 5, 'Red#2', 'one'); sum(660, 1, 2, 2, 5, 'White', 'two');
  if (on(6, 'remainder')) tx(g, on(6, 'box') ? 'remainder → the pair → the box you missed' : on(6, 'pair') ? 'remainder → the pair' : 'the remainder…', 500, 742, 44, '#a9d4c0');
  if (on(6, 'six')) { box(g, 70, 790, 860, 100, '#ffd23f', 18); tx(g, on(6, 'Twelve') ? '6 + 6 more = 12 ways so far' : '+ 6 more ways', 500, 843, 56, INK, 'InterX', 820); }
};

// ---- station two: the working under the pegged cards
const eqs = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const on = (n, w) => t >= s.wt(n, w); slate(g, 1000, 330);
  const row = (y, a, b, bc) => { if (a) tx(g, a, 40, y, 44, '#fff', 'InterX', 600, 'left'); if (b) tx(g, b, 962, y, 40, bc || '#ffd23f', 'InterX', 320, 'right'); };
  if (!on(8, 'Seven')) { tx(g, on(7, 'different') ? 'two neighbours in different boxes' : '…somewhere…', 500, 100, 52); if (on(8, 'blue')) tx(g, 'c = any blue card', 500, 190, 52, '#8db4ff'); return; }
  row(62, '7 + c' + (on(8, 'Eight') ? '  =  8 + (c−1)' : ''), on(9, 'white') ? '→ c−1 white' : on(9, 'red') ? 'c−1 not red, blue' : '');
  if (on(9, 'same')) row(128, '7 + (c+1)  =  8 + c', on(9, 'red#2') ? '→ c+1 red' : '');
  if (on(11, 'anywhere')) row(194, '(c−1) + (c+2) = c + (c+1)', on(11, 'remainder') ? '→ c+2 white' : on(11, 'same') ? 'blue / red ✗' : '');
  if (on(11, 'remainder')) for (let i = 0; i < 12; i++) { if (t < s.wt(11, 'remainder') + i * .09) break; const x = 36 + i * 78; box(g, x, 236, 70, 66, COL[i % 3], 10); tx(g, String(i + 1), x + 35, 271, 36, FG[i % 3], 'InterX', 60); }
};

// ---- station three: the last case, then the answer
const answer = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const on = (n, w) => t >= s.wt(n, w); slate(g, 1000, 930);
  tx(g, 'no white–blue–red run anywhere?', 500, 68, 48, '#a9d4c0');
  const card = (x, w, label, c, fg) => { box(g, x, 130, w, 150, c, 16); tx(g, label, x + w / 2, 208, 74, fg, 'InterX', w - 20); };
  if (on(12, 'blue')) {
    const trick = on(12, 'first');
    card(70, 200, '1', trick ? RED : on(12, 'one#1') ? BLUE : '#4a5f58', '#fff');
    card(295, 410, '2 … 99', trick ? BLUE : '#4a5f58', '#fff');
    card(730, 200, '100', trick ? WHITE : on(12, 'hundred') ? BLUE : '#4a5f58', trick ? INK : '#fff');
    tx(g, trick ? (on(12, 'alone#2') ? '1 alone · 100 alone · rest together' : 'only the FIRST trick is left') : 'the third box: only end cards, 1 or 100', 500, 330, 46, trick ? '#ffd23f' : '#fff');
  }
  if (on(13, 'twelve')) { g.fillStyle = '#5a8a75'; g.fillRect(40, 385, 920, 4); tx(g, 'ANSWER', 500, 445, 60, '#fff', 'Anton'); tx(g, '12', 500, 615, 270, '#ffd23f', 'Anton'); }
  const half = (x, str, a, b) => { box(g, x, 765, 430, 125, '#27483f', 16); tx(g, str, x + 215, 805, 44, '#fff', 'InterX', 400); tx(g, b, x + 215, 858, 36, '#ffd23f', 'InterX', 400); };
  if (on(13, 'Six')) half(55, '6', 0, 'from the remainders');
  if (on(13, 'six#2')) half(515, '6', 0, 'from the ends');
};

const card3 = (label, c, fg, w = .68, h = .9) => G(B(w, h, .05, c, 0, -h / 2, 0), texq(w, h, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.strokeStyle = '#d9a84e'; g.lineWidth = W * .07; g.strokeRect(0, 0, W, H); tx(g, label, W / 2, H / 2, H * .34, fg, 'InterX', W * .84); }, 0, 0, .029, 0, { glow: 1, res: 260 }), R(.09, .2, .09, '#c98e4c', 0, h / 2 - .08, .03, .02));

const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const hud = (g, t, c, S_) => {
  const s = S_.show;
  if (t < s.wt(2) - .06) {   // a stencilled flight case lid
    box(g, 55, 250, 970, 640, '#23262f', 26); g.strokeStyle = '#b9bfcc'; g.lineWidth = 14; rr(g, 70, 265, 940, 610, 18); g.stroke();
    for (const [x, y] of [[100, 295], [980, 295], [100, 845], [980, 845]]) { g.fillStyle = '#b9bfcc'; g.beginPath(); g.arc(x, y, 14, 0, TAU); g.fill(); }
    tx(g, 'IMO 2000 · PROBLEM 4', 540, 365, 76, '#ffd23f', 'Anton', 840);
    tx(g, 'THE MAGICIAN’S', 540, 505, 120, '#fff', 'Anton', 840); tx(g, '100 CARDS', 540, 655, 170, '#ff5a5a', 'Anton', 840);
    if (t >= s.wt(1, 'hundred')) tx(g, 'NOW: THE ANSWER', 540, 800, 86, '#8fd0ff', 'Anton', 840);
  }
  pill(g, 'PART 2/2', 160, 135, 40, '#ffd23f', INK);
};

export default {
  OL03B: {
    mood: 'nightin', hook: false, nofeat: true, music: 'tense*.5', look: { key: [1.25, 1.08, .9], sky: [.4, .4, .56], bgt: [.04, .03, .07], bgb: [.1, .07, .12], bloom: .35, vig: .42 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'm', arm: ['present'] }, stk: { q: '100 cards, 3 boxes. How many ways can the trick always work?', a: ['6', '100', '12'], ok: 2 },
    cast: { m: ['s2 h:slick/black t:tux/black/white/red l:black hat:top/black mo:black cape:#8a1030', 1.45, 1.6, -20, { to: 'cam' }] },
    set(s) {
      // brick wall, plank floor
      const r = rng('OL03B'), L = [];
      for (let j = 0; j < 30; j++) for (let x = -8 + (j % 2) * .35; x < 42; x += .72) { const v = r(); L.push([.69, .27, .2, v < .33 ? '#6e3a30' : v < .66 ? '#7a4236' : '#5c302a', x, j * .3, -2.4]); }
      L.push([60, .1, 12, '#33261d', 17, -.1, 2]);
      for (let x = -8; x < 42; x += .6) L.push([.02, .006, 12, '#20170f', x, 0, 2]);
      s.add(bake(L));
      // ropes, sandbags and pulleys beside each station; a trunk under the chalkboard
      for (const X of [-2.75, 2.8, PX - 2.75, PX + 2.8, AX - 2.75, AX + 2.8, QX + 2.6]) s.add(rod([X, .9, -1.6], [X, 9, -1.6], .025, '#d8c08a'), S(.24, '#8a7a5a', X, .7, -1.6, 1).sc(1, 1.4, 1), T(.14, .035, '#b9bfcc', X, 6.3, -1.6, 14));
      const trunk = X => G(R(2.6, .7, .9, '#2c3660', 0, 0, 0, .06), B(2.64, .08, .94, '#d9a84e', 0, .5, 0), ...[-1, 1].map(q => B(.1, .7, .94, '#d9a84e', q * 1.1, 0, 0))).at(X, 0, -.3);
      const small = (X, i) => G(B(.6, .46, .46, COL[i], 0, 0, 0), B(.64, .09, .5, ['#a51c28', '#c9c6d6', '#1d48a8'][i], 0, .46, 0)).at(X, .7, -.3);
      s.add(trunk(0), small(-.78, 0), small(0, 1), small(.78, 2), trunk(PX), trunk(AX).at(AX + .2, 0, -.6));

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const panel = (draw, X, x0, y0, w, h, key = words) => { const q = texq(w / 240, h / 240, draw, wx(x0 + w / 2, X), wy(y0 + h / 2), 0, 0, { key, glow: 1, res: 240 }); s.add(q); return q; };
      panel(rem(s), 0, 40, 190, 1000, 930);
      const step = (t, a, d) => t >= a && t < a + d ? Math.floor((t - a) * 15) + 1 : t >= a + d ? 'x' : '';
      panel(eqs(s), PX, 40, 835, 1000, 330, t => [words(t), step(t, s.wt(11, 'remainder'), 1.2)].join());
      panel(answer(s), AX, 40, 190, 1000, 930);

      // the pegged cards: two lines of rope
      const rope = py => rod([PX - 2.6, wy(py), -.08], [PX + 2.6, wy(py), -.08], .018, '#d8c08a');
      s.add(rope(212), rope(525));
      const peg = (label, c, fg, px, py, w = .68, h = .9) => { const m = card3(label, c, fg, w, h).at(wx(px, PX), wy(py) - h / 2 + .03, 0); s.add(m); return m; };
      const c7 = peg('7', RED, '#fff', 400, 212), c8 = peg('8', WHITE, INK, 680, 212);
      const P4 = [150, 410, 670, 930], Q = '#5a5566';
      const slot = (i, label, c, fg) => peg(label, c, fg, P4[i], 525, .84, 1.12);
      const a0 = slot(0, 'c−1', Q, '#fff'), a1 = slot(0, 'c−1', WHITE, INK), b1 = slot(1, 'c', BLUE, '#fff'), d0 = slot(2, 'c+1', Q, '#fff'), d1 = slot(2, 'c+1', RED, '#fff'), e0 = slot(3, 'c+2', Q, '#fff'), e1 = slot(3, 'c+2', WHITE, INK);
      // a gold bar under the three that are in three different boxes
      const under = B(3.02, .07, .06, '#ffd23f!', wx(410, PX), wy(525) - 1.2, 0); s.add(under);
      // the dressing-table mirror for the last word
      s.add(G(B(1.9, 2.5, .1, '#d9a84e', 0, 0, 0), B(1.66, 2.26, .02, '#9fb6d8', 0, .12, .07), ...N(7, i => S(.07, '#fff2b0!', -1.05, .2 + i * .35, .06, 1)), ...N(7, i => S(.07, '#fff2b0!', 1.05, .2 + i * .35, .06, 1)), ...N(5, i => S(.07, '#fff2b0!', -.7 + i * .35, 2.62, .06, 1))).at(QX - .4, .75, -1.5), G(B(2.4, .09, .7, '#7a5030', 0, .72, 0), B(.1, .72, .6, '#5a3620', -1.1, 0, 0), B(.1, .72, .6, '#5a3620', 1.1, 0, 0)).at(QX - .4, 0, -1.1));

      s.cam('open', [1.8, 3.4, 15.6], [0, 2.75, 0], 31);
      s.cam('rem', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('line', [PX, Y0, DIST], [PX, Y0, 0], 30);
      s.cam('ans', [AX, Y0, DIST], [AX, Y0, 0], 30);
      s.cam('mir', [QX - .3, 1.75, 6.2], [QX + .4, 1.25, 0], 31);

      return (t) => {
        const on = (n, w) => t >= s.wt(n, w), pop = (m, at) => { const u = t - at; m.visible = u >= 0; m.scale.setScalar(u >= 0 ? Math.max(.01, back(u / .22)) : .01); };
        pop(c7, s.wt(7, 'seven')); pop(c8, s.wt(7, 'eight'));
        pop(b1, s.wt(8, 'blue'));
        const w1 = s.wt(9, 'white'), w2 = s.wt(9, 'red#2'), w3 = s.wt(11, 'remainder');
        pop(a0, s.wt(8, 'Eight')); a0.visible &&= t < w1; pop(a1, w1);
        pop(d0, s.wt(9, 'same')); d0.visible &&= t < w2; pop(d1, w2);
        pop(e0, s.wt(11, 'forces')); e0.visible &&= t < w3; pop(e1, w3);
        under.visible = on(10, 'Three') && !on(11, 'forces');
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@cards
2 cam rem static | m:at>34.55/.3/-18 | #chalk@one#2 ; #chalk@hundred ; #chalk@rest ; #ding@Six
3 cam rem static | - | #chalk@remainder
4 cam rem static | - | #pop@Red ; #pop@White ; #pop@Blue ; #chalk@nine
5 cam rem static | - | #chalk@Red ; #chalk@Red#2 ; #chalk@White
6 cam rem static | - | #ding@box ; #right@Twelve
7 cam line static | - | #slideup ; #clack@seven ; #clack@eight
8 cam line static | - | #clack@blue ; #chalk@Seven ; #chalk@Eight
9 cam line static | - | #wrong:.4@red ; #clack@white ; #chalk@same ; #clack@red#2
10 cam line static | - | #ding@Three
11 cam line static | - | #pop@forces ; #wrong:.4@same ; #clack@remainder ; #count:.4@along
12 cam ans static | - | #chalk@blue ; #chalk@hundred ; #ding@first
13 cam ans static | - | #fanfare@twelve ; #pop@Six ; #pop@six#2
14 cu m static | m:smug+present | #spark@magic
15 cam mir static | m:happy+rest | #whoosh
`,
  },
};
