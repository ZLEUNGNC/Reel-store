// OL03A: IMO 2000 problem 4, part 1. A theatre stage under a red valance: a rack of 100 cards, three boxes on a velvet table, a magician in a top hat.
import { K } from '../../core/player.mjs';
const { G, B, C, S, T, texq, N, rr, fit, cl, eio, back, sin, abs, PI, TAU } = K;

const Y0 = 1.5, DIST = 4 / Math.tan(15 * PI / 180);   // a level camera: 240 px on screen = 1 unit at z = 0
const wx = px => (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const RED = '#e0303c', WHITE = '#ffffff', BLUE = '#2f6ae0', INK = '#17101f', COL = [RED, WHITE, BLUE], FG = ['#fff', INK, '#fff'];
const panel = (draw, px, py, w, h, z, key) => { const k = (DIST - z) / DIST; return texq(w / 240 * k, h / 240 * k, draw, wx(px + w / 2) * k, Y0 + (wy(py + h / 2) - Y0) * k, z, 0, { key, glow: 1, res: 240 }); };

// ---- the rack: 100 cards, and the question once it is asked
const rack = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const on = (n, w) => t >= s.wt(n, w), at = (n, w) => t - s.wt(n, w);
  box(g, 0, 0, 1000, 500, '#221a33', 26); g.strokeStyle = '#d9a84e'; g.lineWidth = 8; rr(g, 6, 6, 988, 488, 22); g.stroke();
  if (on(6, 'How')) { box(g, 20, 14, 960, 62, '#ffd23f', 14); tx(g, on(6, 'always') ? 'HOW MANY WAYS make it ALWAYS work?' : 'HOW MANY WAYS to fill the boxes?', 500, 47, 44, INK, 'InterX', 930); }
  else tx(g, on(3, 'numbered') ? '100 CARDS:  1 to 100' : '100 CARDS', 500, 47, 46, '#ffd23f');
  const n = Math.round(100 * cl(at(3, 'hundred') / 1.5));
  for (let i = 0; i < n; i++) {
    const v = i + 1, x = 34 + (i % 10) * 94, y = 92 + Math.floor(i / 10) * 39;
    let c = -1;
    if (v === 1 && on(8, 'red')) c = 0;
    if (v === 100 && on(8, 'white')) c = 1;
    if (v > 1 && v < 100 && at(8, 'blue') >= (v - 2) * .006) c = 2;
    box(g, x, y, 86, 34, c < 0 ? '#e9ddc0' : COL[c], 7);
    tx(g, String(v), x + 43, y + 18, 27, c < 0 ? INK : FG[c], 'InterX', 70);
  }
};

// ---- the front cloth of the table: the working
const cloth = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const on = (n, w) => t >= s.wt(n, w);
  box(g, 0, 0, 1000, 250, '#140d24', 22); g.strokeStyle = '#d9a84e'; g.lineWidth = 6; rr(g, 4, 4, 992, 242, 20); g.stroke();
  if (!on(8)) {
    if (!on(4)) { tx(g, on(3, 'three') ? '100 cards  →  3 boxes' : 'the magician’s trick', 500, on(3, 'least') ? 80 : 125, 66); if (on(3, 'least')) tx(g, 'every box gets at least one card', 500, 176, 48, '#ffd23f'); return; }
    if (!on(6)) {
      if (on(4, 'one')) tx(g, on(4, 'total') ? 'you only say:  a + b = TOTAL' : 'you take  a  and  b', 500, on(5, 'tells') ? 75 : 125, 62);
      else tx(g, 'you pick TWO boxes', 500, 125, 62);
      if (on(5, 'tells')) tx(g, on(5, 'didn’t') ? '→ he names the box you DIDN’T touch' : '→ from the total alone…', 500, 175, 50, '#ffd23f');
      return;
    }
    tx(g, 'any two boxes, any two cards', 500, 80, 54); tx(g, 'the total must give away the third box', 500, 170, 48, '#ffd23f'); return;
  }
  // one way: three rows of totals, then the number line
  const row = (y, a, b, range, word) => {
    box(g, 30, y - 20, 40, 40, COL[a], 8); tx(g, '+', 90, y, 40); box(g, 110, y - 20, 40, 40, COL[b], 8);
    tx(g, ['red', 'white', 'blue'][a] + ' + ' + ['red', 'white', 'blue'][b], 175, y + 2, 38, '#cfc6ee', 'InterX', 290, 'left');
    if (word) tx(g, range, 965, y + 2, 46, '#ffd23f', 'InterX', 470, 'right');
  };
  if (on(8, 'Everything')) tx(g, on(9) ? '' : 'trick 1:   1  |  100  |  2 to 99', 500, 125, 56);
  if (on(9, 'Red')) row(36, 0, 2, on(9, 'hundred') ? 'totals 3 to 100' : 'from 3', on(9, 'three'));
  if (on(10, 'White')) row(90, 1, 2, on(10, 'nine#4') ? 'totals 102 to 199' : 'from 102', on(10, 'hundred#2'));
  if (on(11, 'Red')) row(144, 0, 1, on(11, 'Only') ? 'ONLY 101' : 'total 101', on(11, 'hundred'));
  const lineOn = !on(13, 'Swap'), X = v => 40 + (v - 3) / 196 * 920;
  if (lineOn) {
    g.fillStyle = '#41365c'; g.fillRect(40, 196, 920, 26);
    const seg = (a, b, c) => { g.fillStyle = c; g.fillRect(X(a) - 2, 188, Math.max(8, X(b) - X(a) + 4), 42); };
    if (on(9, 'hundred')) seg(3, 100, '#a54ad0');
    if (on(10, 'nine#4')) seg(102, 199, '#59c8e8');
    if (on(11, 'hundred')) seg(101, 101, '#ffd23f');
    if (on(12, 'works')) { box(g, 250, 178, 500, 62, '#1fa35a', 31); tx(g, 'no overlap  ✓ WORKS', 500, 211, 40); }
  } else {   // the six colourings: who gets 1, who gets 100, who gets the rest
    const P = [[0, 1, 2], [1, 0, 2], [0, 2, 1], [2, 0, 1], [1, 2, 0], [2, 1, 0]], n = Math.min(6, 1 + Math.floor((t - s.wt(13, 'Swap')) / .2));
    for (let i = 0; i < n; i++) { const x = 40 + i * 124; P[i].forEach((c, j) => box(g, x + [0, 28, 56][j], 182, j === 2 ? 54 : 25, 56, COL[c], 5)); }
    if (on(13, 'six')) tx(g, '= 6 ways', 965, 212, 46, '#ffd23f', 'InterX', 180, 'right');
  }
};

const label = (s, i) => (g, W, H, t) => {
  g.scale(W / 240, W / 240); const on = (n, w) => t >= s.wt(n, w);
  box(g, 0, 0, 240, 110, '#140d24', 18); g.strokeStyle = '#d9a84e'; g.lineWidth = 8; rr(g, 4, 4, 232, 102, 16); g.stroke();
  const trick = [on(8, 'red'), on(8, 'white'), on(8, 'blue')][i];
  const v = trick ? ['1', '100', '2–99'][i] : ['RED', 'WHITE', 'BLUE'][i];
  const lit = on(5, 'didn’t') && !on(6) && i === 1;
  tx(g, lit ? 'THIS ONE' : v, 120, 58, lit ? 44 : trick ? 62 : 52, lit ? '#ffd23f' : COL[i] === BLUE ? '#8db4ff' : COL[i] === RED ? '#ff8088' : '#fff', 'InterX', 214);
};

const card3 = (text, c, fg) => G(B(.34, .48, .03, c, 0, -.24, 0), texq(.34, .48, (g, W, H) => { g.fillStyle = c; g.fillRect(0, 0, W, H); g.strokeStyle = '#d9a84e'; g.lineWidth = W * .08; g.strokeRect(0, 0, W, H); tx(g, text, W / 2, H / 2, H * .5, fg, 'InterX', W * .8); }, 0, 0, .018, 0, { glow: 1, res: 320 }));

const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const bulbs = (g, x, y, w, h, t) => { const P = []; for (let i = 0; i <= 14; i++) P.push([x + w * i / 14, y], [x + w * i / 14, y + h]); for (let j = 1; j < 11; j++) P.push([x, y + h * j / 11], [x + w, y + h * j / 11]); P.forEach(([a, b], i) => { g.fillStyle = (i + Math.floor(t * 5)) % 3 ? '#fff0b0' : '#c99a30'; g.beginPath(); g.arc(a, b, 11, 0, TAU); g.fill(); }); };
const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w);
  if (t < s.wt(2) - .06) {   // a playbill
    box(g, 55, 215, 970, 750, '#3a0c18', 20); g.strokeStyle = '#d9a84e'; g.lineWidth = 8; g.strokeRect(80, 240, 920, 700); bulbs(g, 80, 240, 920, 700, t);
    tx(g, 'IMO 2000 · PROBLEM 4', 540, 340, 76, '#ffd23f', 'Anton', 840);
    if (at(1, 'Can') < 0) { tx(g, 'FEWER THAN', 540, 475, 104, '#fff', 'Anton', 840); tx(g, '1 IN 5', 540, 650, 210, '#ff5a5a', 'Anton', 840); tx(g, 'GOT FULL MARKS', 540, 830, 108, '#fff', 'Anton', 840); }
    else { tx(g, 'CAN YOU', 540, 530, 190, '#fff', 'Anton', 840); tx(g, 'SOLVE IT?', 540, 760, 190, '#ffd23f', 'Anton', 840); }
  }
  if (at(14, 'comment') >= 0 && at(15) < 0) { box(g, 60, 690, 960, 250, '#ffd23f', 40); tx(g, 'HOW MANY WAYS?', 540, 775, 100, INK, 'Anton', 900); tx(g, 'comment your number', 540, 885, 54, INK); }
  const e = at(15);
  if (e >= 0) {
    g.fillStyle = `rgba(20,4,10,${.8 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 480); g.scale(Math.max(.01, k), Math.max(.01, k)); bulbs(g, -440, -230, 880, 460, t); tx(g, 'PART 2', 0, 0, 280, '#ffd23f', 'Anton', 760); g.restore();
    tx(g, 'the full answer', 540, 800, 86, '#fff');
    if (at(15, 'Follow') >= 0) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 990); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92); g.restore(); tx(g, 'so you don’t miss it', 540, 1130, 52); }
  }
  pill(g, 'PART 1/2', 160, 135, 40, '#ffd23f', INK);
};

export default {
  OL03A: {
    mood: 'stage', hook: false, noend: true, music: 'spy*.55', look: { bgt: [.04, .01, .04], bgb: [.14, .03, .08], bloom: .35, vig: .45, key: [1.35, 1.2, 1.05], sky: [.42, .36, .46] }, apron: false, hud,
    cast: { m: ['s2 h:slick/black t:tux/black/white/red l:black hat:top/black mo:black cape:#8a1030', .9, 1.3, -10, { to: 'cam' }] },
    set(s) {
      // boards of the stage, footlights, velvet drapes and a valance
      s.add(B(24, .2, 14, '#6a4226', 0, -.2, 0), ...N(34, i => B(.025, .006, 14, '#4a2c18', -8.5 + i * .5, 0, 0)), B(24, 14, .2, '#1c0a1c', 0, 0, -4));
      for (const q of [-1, 1]) for (let i = 0; i < 12; i++) s.add(C(.26, .34, 9, i % 2 ? '#8e1426' : '#a81c30', q * (2.95 + i * .4), 0, -2.4 + (i % 2) * .22, 10));
      for (let i = 0; i < 19; i++) s.add(S(.34, i % 2 ? '#8e1426' : '#a81c30', -3.8 + i * .42, 6.75 - (i % 2) * .1, -1.6, 1).sc(1, 1.5, .7));
      s.add(B(9, 1.3, .3, '#8e1426', 0, 6.8, -1.75), B(9, .08, .34, '#d9a84e', 0, 6.85, -1.7));
      for (let i = 0; i < 9; i++) s.add(G(C(.13, .16, .08, '#3a2a1a', 0, 0, 0, 10), S(.075, '#ffe9a8!', 0, .1, 0, 1)).at(-2.4 + i * .6, 0, 2.3));

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const step = (t, a, d) => t >= a && t < a + d ? Math.floor((t - a) * 15) + 1 : t >= a + d ? 'x' : '';
      const rk = panel(rack(s), 40, 185, 1000, 500, 0, t => [words(t), step(t, s.wt(3, 'hundred'), 1.6), step(t, s.wt(8, 'blue'), .7)].join());
      const cl_ = panel(cloth(s), 40, 945, 1000, 250, .62, t => [words(t), step(t, s.wt(13, 'Swap'), 1.3)].join());
      // the velvet table
      const table = G(B(4.5, .1, 1.1, '#5a1030', 0, wy(940) - .1, 0), B(4.4, wy(940) - .1, .8, '#3a0a22', 0, 0, -.05), B(4.5, .04, 1.12, '#d9a84e', 0, wy(940) - .14, 0));
      s.add(table, rk, cl_);
      // three boxes with lids, each with its name plate
      const BX = [-1.4, 0, 1.4], TOP = wy(940), H_ = .62;
      const boxes = BX.map((x, i) => {
        const c = COL[i], d = ['#a51c28', '#c9c6d6', '#1d48a8'][i];
        const lid = G(B(1.08, .12, .72, d, 0, 0, .36), S(.07, '#d9a84e', 0, .16, .36, 1)).at(0, H_, -.36);
        const g = G(B(1.0, H_, .66, c, 0, 0, 0), B(1.02, .07, .68, '#d9a84e', 0, .06, 0), lid, panel0(label(s, i), words)).at(x, TOP, 0);
        g.lid = lid; s.add(g); return g;
      });
      function panel0(draw, key) { return texq(.82, .375, draw, 0, H_ * .52, .336, 0, { key, glow: 1, res: 300 }); }
      // cards in flight
      const one = N(3, i => { const m = card3('?', '#f4ead2', INK); s.add(m); return m; });
      const ab = [card3('a', '#f4ead2', INK), card3('b', '#f4ead2', INK)]; s.add(...ab);

      s.cam('open', [-.9, 2.3, 11.6], [0, 1.6, 0], 36);
      s.cam('trick', [.2, 2.1, 9.4], [.25, 1.45, 0], 34);
      s.cam('main', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('mag', [-2.6, 1.55, 5.4], [-3.35, 1.18, .4], 30);
      s.cam('fin', [1.8, 2.4, 11], [0, 1.9, 0], 36);

      return (t) => {
        const on = (n, w) => t >= s.wt(n, w), at = (n, w) => t - s.wt(n, w);
        const staged = on(3);
        rk.visible = staged; cl_.visible = staged;
        const show = [s.wt(3, 'red'), s.wt(3, 'white'), s.wt(3, 'blue')];
        boxes.forEach((b, i) => {
          b.visible = !staged || t >= show[i];
          if (staged) { const u = cl((t - show[i]) / .25); b.scale.setScalar(Math.max(.01, back(u))); } else b.scale.setScalar(1);
          let open = 0, lift = 0;
          if (on(3, 'least') && !on(4)) open = 1;
          if (i !== 1 && on(4, 'two') && !on(6)) open = 1;
          if (i === 1 && on(5, 'didn’t') && !on(6)) lift = eio(at(5, 'didn’t') / .3) * .22;
          b.lid.rotation.x = -1.15 * open; b.position.y = TOP + lift;
        });
        // "at least one card": one card drops into each box in turn
        const drop = [s.wt(3, 'Every'), s.wt(3, 'gets'), s.wt(3, 'least')];
        one.forEach((m, i) => { const u = (t - drop[i]) / .5; m.visible = u >= 0 && u < 1; m.position.set(BX[i], wy(720) - eio(cl(u)) * 1.0, .1); });
        ab.forEach((m, i) => { const u = eio(at(4, 'one') / .5); m.visible = on(4, 'one') && !on(6); m.position.set(BX[i * 2], TOP + .45 + u * .3, .45); });
      };
    },
    shots: `
1 cam open | - | #whoosh ; #count:.5@Fewer
.@Can cam open static | - | #ding
2 cam trick | m:smug+present | #spark@trick
3 cam main static | m:at>-3.4/.4/20 | #count@hundred ; #pop@red ; #pop@white ; #pop@blue ; #swish@Every ; #swish@gets ; #swish@least
4 cam main static | - | #creak@two ; #swish@one ; #pop@total
5 cam main static | - | #ding@didn’t
6 cam main static | - | #slideup@How
7 cam mag | m:smug+present | #spark@show
8 cam main static | - | #pop@red ; #pop@white ; #swish@blue
9 cam main static | - | #chalk@Red ; #chalk@hundred
10 cam main static | - | #chalk@White ; #chalk@nine#4
11 cam main static | - | #chalk@Red ; #ding@Only
12 cam main static | - | #right@works
13 cam main static | - | #pop@Swap ; #ding@six ; #tick@more
14 cam main static | - | #tick ; #ding@comment
15 cam fin pull | - | #whoosh ; #ding@Follow
`,
  },
};
