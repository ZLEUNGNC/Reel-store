// LT05 make a market: an interview room high in a glass tower at sunset. The whiteboard keeps the quote on a number line, and it narrows; a second camera outside counts the building's windows.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const INK = '#1b2340', BLUE = '#1f56c4', RED = '#c8362c', GRN = '#1d7f4a';
const pen = g => (s, x, y, size, c = INK, font = 'Marker', max = 940) => { fit(g, s, max, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };

const whiteboard = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const Hh = H * 1000 / W, tx = pen(g);
  g.fillStyle = '#fbfcfd'; g.fillRect(0, 0, 1000, Hh);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const line = (x0, y0, x1, y1, c = INK, w = 8) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const pop = (n, w, x, y, f) => { if (!on(n, w)) return; const q = back(at(n, w) / .22); g.save(); g.translate(x, y); g.scale(q, q); f(); g.restore(); };
  if (!on(5, 'twenty')) {
    tx('MAKE A MARKET', 500, 100, 110, BLUE); line(150, 180, 850, 180, BLUE);
    if (!on(4, 'They')) { if (on(3, 'many')) { tx('how many WINDOWS', 500, 350, 100); tx('does this building have?', 500, 470, 78); } return; }
    if (on(4, 'right')) { tx('the right answer', 500, 300, 90, '#8a8f9c'); line(170, 300, 830, 300, RED, 12); }
    pop(4, 'two', 500, 500, () => tx('TWO PRICES', 0, 0, 150, GRN));
    pop(4, 'reason', 500, 690, () => tx('+ a REASON', 0, 0, 140, GRN));
    return;
  }
  if (on(11, 'worst')) {
    tx('WORST ANSWERS', 500, 100, 110, RED); line(150, 180, 850, 180, RED);
    const cross = (x, y, r) => { line(x - r, y - r, x + r, y + r, RED, 22); line(x + r, y - r, x - r, y + r, RED, 22); };
    if (on(11, 'single')) { tx('"600."', 500, 330, 170); tx('one number, no prices', 500, 455, 66, '#5a6072'); }
    if (on(11, 'number')) cross(150, 330, 60);
    if (on(11, 'second')) { tx('"1  at  1,000,000"', 530, 620, 104, INK, 'Marker', 820); line(110, 720, 950, 720, INK, 16); }
    if (on(11, 'trade')) { tx('nobody would ever trade', 500, 805, 66, '#5a6072'); cross(62, 620, 34); }
    return;
  }
  tx(on(5, 'six') ? '20 floors × 30 windows = about 600' : '20 floors × 30 windows', 500, 70, 72, INK, 'Marker', 950);
  // the number line, 0 to 1,200
  const X = v => 80 + v / 1200 * 840;
  const quote = (y, lo, hi, c, showLo, showHi, label) => {
    if (showLo) line(X(lo), y, X(hi), y, c, 26);
    for (const [v, show, dx] of [[lo, showLo, -1], [hi, showHi, 1]]) if (show) { g.fillStyle = c; g.beginPath(); g.arc(X(v), y, 24, 0, TAU); g.fill(); tx(String(v), X(v) + dx * (hi - lo < 300 ? 36 : 0), y - 66, 86, c, 'Marker', 230); }
    if (label && showHi) tx(label, (X(lo) + X(hi)) / 2, y + 58, 56, c, 'Marker', 560);
  };
  const scale = y => { line(X(0), y, X(1200), y, '#c6cad4', 6); for (let v = 0; v <= 1200; v += 200) { line(X(v), y - 14, X(v), y + 14, '#c6cad4', 6); tx(String(v), X(v), y + 46, 36, '#8a8f9c', 'InterB'); } };
  scale(820);
  // first quote
  const first = on(5, 'four');
  if (first) {
    quote(260, 400, 800, BLUE, true, on(5, 'eight'), on(6, 'Wide') ? (on(6, 'fine') ? "gap 400: unsure, that's fine" : 'gap 400') : 'bid  ·  ask');
  }
  if (on(7, 'buy')) pop(7, 'buy', X(800), 260, () => { g.strokeStyle = RED; g.lineWidth = 12; g.beginPath(); g.arc(0, -66, 82, 0, TAU); g.stroke(); });
  if (on(7, 'buy') && !on(9, 'seven')) { tx('THEY BUY AT 800', 500, 440, 96, RED); }
  if (on(8, 'more') && !on(9, 'seven')) { tx("so they think it's MORE", 500, 570, 76, INK); }
  if (on(8, 'up') && !on(9, 'seven')) { const q = eo(at(8, 'up') / .4), x1 = 300 + 400 * q; line(300, 690, x1, 690, GRN, 20); g.fillStyle = GRN; g.beginPath(); g.moveTo(x1 + 70, 690); g.lineTo(x1, 645); g.lineTo(x1, 735); g.fill(); }
  if (on(9, 'seven')) quote(490, 750, 950, GRN, true, on(9, 'nine'), 'gap 200');
  if (on(10, 'Every')) {
    if (on(10, 'listen') && !on(10, 'narrow')) tx('listen  →  move', 500, 690, 88);
    if (on(10, 'narrow')) { const q = eio(at(10, 'narrow') / .7), lo = lerp(750, 830, q), hi = lerp(950, 890, q); line(X(lo), 670, X(hi), 670, '#7a4fd0', 26); for (const v of [lo, hi]) { g.fillStyle = '#7a4fd0'; g.beginPath(); g.arc(X(v), 670, 24, 0, TAU); g.fill(); } tx('narrower', 250, 670, 74, '#7a4fd0', 'Marker', 300); }
  }
};

// the building outside: 20 floors of 30 windows, counted as they are said
const facade = s => (g, W, H, t) => {
  g.scale(W / 900, W / 900); const tx = pen(g);
  g.fillStyle = '#1c2a48'; g.fillRect(0, 0, 900, 1400);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const floors = on(5, 'about') ? Math.min(20, Math.floor(at(5, 'about') / Math.max(.05, (s.wt(5, 'floors') - s.wt(5, 'about')) / 20))) : 0;
  const win = on(5, 'thirty') ? Math.min(30, Math.floor(at(5, 'thirty') / .03)) : 0;
  const all = on(5, 'six');
  for (let f = 0; f < 20; f++) for (let i = 0; i < 30; i++) {
    const x = 40 + i * 27.4, y = 1340 - (f + 1) * 52;
    let c = '#4a6290'; if (f < floors) c = '#8fb0e0'; if (all) c = '#ffd96a';
    if (f === 9 && i < win) c = '#ff5a4a';
    g.fillStyle = c; g.fillRect(x, y + 8, 20, 36);
  }
  g.fillStyle = '#0d1430'; g.fillRect(0, 0, 900, 260);
  if (!on(5, 'twenty')) { tx('HOW MANY', 450, 75, 110, '#fff', 'Anton'); tx('WINDOWS?', 450, 190, 120, '#ffd96a', 'Anton'); return; }
  tx(on(5, 'floors') ? '20 floors' : floors + ' floors', 450, 70, 100, '#fff', 'Anton');
  if (on(5, 'thirty')) tx('× ' + win + ' windows', 450, 185, 100, '#ff8a7a', 'Anton');
  if (all) { const q = back(at(5, 'six') / .25); g.save(); g.translate(450, 640); g.scale(q, q); rr(g, -330, -110, 660, 220, 30); g.fillStyle = '#fff'; g.fill(); tx('about 600', 0, 8, 160, INK, 'Anton', 600); g.restore(); }
};

export default {
  LT05: lesson('LT05', 'WHAT IS\nCONDITIONAL\nPROBABILITY?', {
    mood: 'dusk', music: 'spy*.7', look: { key: [1.3, 1.05, .9], sky: [.56, .54, .72], exp: 1.08, bloom: .35, vig: .25 },
    end: { mode: 'market', who: 'y,i', arm: ['cheer', 'thumbs2'] }, stk: { q: 'Windows in this building', b: 750, k: 950 },
    cast: {
      y: ['s3 h:curtain/black t:suit/navy/white/sky l:navy', -1.3, -.55, 30, { to: 'i' }],
      i: ['s1 h:slick/grey t:suit/char/white/red l:char wr w:1.12', 1.42, .25, -48, { base: 'sit', seat: .5, to: 'y' }],
    },
    set(s) {
      // the room, high up: glass all round the back, the city far below
      s.add(PR.floor(9, 6, '#8d7a68').at(0, 0, .8), ...N(8, i => B(.015, .012, 6, '#7a6857', -3.6 + i * 1.03, .001, .8)), B(9, .16, .2, '#3a3f4c', 0, 0, -2.2), B(9, .2, .2, '#3a3f4c', 0, 4.6, -2.2), ...N(7, i => B(.07, 4.6, .1, '#3a3f4c', -4.2 + i * 1.4, 0, -2.2)), B(9, .05, .06, '#3a3f4c', 0, 1.0, -2.2));
      const r = rng('city');
      s.add(B(80, .1, 40, '#5a5f7a', 0, -9, -25), ...N(46, i => { const h = 3 + r() * 6.5; return PR.tower(-17 + (i % 12) * 3 + r() * 1.4, -9 - Math.floor(i / 12) * 4.5 - r() * 2, { h, w: 1.4 + r() * .8, d: 1.3, y: -9, c: ['#6a6f96', '#8a7a98', '#56628c', '#9a8a94'][i % 4], win_: '#ffd9a0!', seed: i + 2 }); }), B(60, .06, 3, '#f0a878!', 0, -8.85, -17), S(1.6, '#ffc58a!', 8, 1.2, -34, 2), PR.cloud(-6, 3.4, -20, 1.6, '#ffc8c0'), PR.cloud(5, 4.6, -24, 2, '#f0b4c8'), PR.cloud(1, -.5, -14, .8, '#ffd8d0'));
      // whiteboard on its stand
      const bd = texq(2.15, 2.0, whiteboard(s), 0, 2.2, -1.15, 0, { dyn: 1, res: 460 }); s.add(bd, B(2.27, 2.12, .06, '#aeb4c2', 0, 1.14, -1.2), B(2.0, .05, .14, '#aeb4c2', 0, 1.1, -1.12), ...[-1, 1].map(q => G(rod([q * .95, 0, -1.25], [q * .95, 1.15, -1.22], .035, '#6a7080'), B(.08, .06, .7, '#6a7080', q * .95, 0, -1.2))));
      // the table he sits at
      s.add(R(.9, .07, 1.5, '#5a3a2a', .85, .78, .75, .03), ...[[-.35, -.6], [.35, -.6], [-.35, .6], [.35, .6]].map(([x, z]) => B(.06, .78, .06, '#2f323c', .85 + x, 0, .75 + z)), PR.mug(.7, .86, .35, { c: '#f4f1ec' }), PR.laptop('oa', 1.0, .86, .9, -2.2, { w: .42 }), B(.55, .06, .5, '#23252f', 1.55, .42, .22), B(.08, .6, .5, '#23252f', 1.82, .48, .1).ry(-.8), C(.05, .05, .42, '#6a7080', 1.55, 0, .22), PR.plant(-2.7, 0, -1.4, {}));
      // the same building from outside, with its twenty floors
      const X0 = 40; s.add(B(3.5, 5.6, 1.2, '#2a3a60', X0, 0, -.7), texq(3.3, 5.133, facade(s), X0, 2.75, -.08, 0, { dyn: 1, glow: 1, res: 280 }), B(3.7, .14, 1.4, '#8a94b0', X0, 5.6, -.7), rod([X0, 5.7, -.7], [X0, 6.6, -.7], .03, '#8a94b0'), PR.floor(16, 12, '#4a4e66').at(X0, 0, 0), ...N(8, i => PR.tower(X0 + (i < 4 ? -1 : 1) * (3 + (i % 4) * 1.7), -4 - (i % 3), { h: 2.4 + (i * 5 % 7) * .6, w: 1.3, d: 1.2, c: ['#6a6f96', '#8a7a98', '#56628c'][i % 3], win_: '#ffd9a0!', seed: i + 20 })), PR.cloud(X0 - 3.4, 6.4, -6, 1.1, '#ffc8c0'), PR.cloud(X0 + 3.2, 5.3, -5, .9, '#f0b4c8'));

      s.cam('bd', [0, 2.15, 5.55], [0, 1.67, -1.15], 36); s.cam('bdc', [-.35, 2.25, 5.25], [0, 1.69, -1.15], 36);
      s.cam('ext', [X0 + .2, 3.2, 11.6], [X0, 2.85, 0], 36); s.cam('ext2', [X0 - 1.6, 2.4, 11.6], [X0, 3.0, 0], 36);
      s.cam('both', [1.0, 2.25, 6.6], [-.3, 1.62, -.9], 40);
      s.cams.wide = { eye: [-.5, 2.4, 8.4], look: [.05, 1.55, -.6], fov: 44 };
      return () => { };
    },
    shots: `
1 wide | y:smile, i:flat+steeple
2 wide long push | y:worry+behind, i:sus+steeple | #tick@question
3 cu i long push | i:sus+steeple
.@windows cam ext2 long push | - | #whoosh
4 cam bd static | y:think+chin | #scrib@right ; #ding@two ; #ding@reason
5 cam ext long push | y:focus+think | #count@about ; #count@thirty ; #ding@six
.@I'm cam both static | y:smile+present | #chalk@four ; #chalk@eight
6 mcu y long push | y:sweat+scratch
.@That's cam bdc static | - | #right@fine
7 cu i long push | i:smug+pointcam | #sting
.@buy cam bd static | - | #clack@buy
8 cu y long push | y:think+chin
.@They cam bd static | - | #chalk@think ; #slideup@up
9 cu y long push | y:smile+pointup | #tick
.@seven cam bd static | - | #chalk@seven ; #chalk@nine
10 mcu i long push | i:smile+nod | #tick@clue
.@Good cam both static | y:focus+rest | #tick@listen
.@narrow cam bd static | - | #slideup@narrow ; #ding@learn
11 cam bdc static | y:neutral+rest | #wrong:.6@single ; #wrong:.6@wide
`,
  }),
};
