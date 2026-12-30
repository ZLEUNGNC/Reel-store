// LT06 conditional probability: a casino table. Two dice under a leather cup, and all 36 results laid out on the felt; the ones ruled out go dark.
import { K, PR } from '../../core/player.mjs';
import { lesson } from './_series.mjs';
const { G, B, R, C, S, T, D, rod, lathe, texq, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0]] };
const pen = g => (s, x, y, size, c = '#fff', font = 'InterX', max = 940) => { fit(g, s, max, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const face = (g, n, x, y, z, red) => { rr(g, x - z / 2, y - z / 2, z, z, z * .2); g.fillStyle = red ? '#d8323c' : '#fbf7ee'; g.fill(); g.fillStyle = red ? '#fff' : '#1b1626'; for (const [u, v] of PIPS[n]) { g.beginPath(); g.arc(x + u * z * .26, y + v * z * .26, z * .09, 0, TAU); g.fill(); } };

// the six results with a total of at least ten, in the order they are read out
const TEN = [[4, 6, 'Four'], [5, 5, 'Five'], [6, 4, 'Six'], [5, 6, 'Five#2'], [6, 5, 'Six#2'], [6, 6, 'six#3']];

const felt = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const tx = pen(g);
  g.fillStyle = '#116a3c'; g.fillRect(0, 0, 1000, 950); g.strokeStyle = '#e8c35a'; g.lineWidth = 8; g.strokeRect(10, 10, 980, 930);
  const at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const pill = (str, y, size, bg, c, w = 860, h = 100) => { rr(g, 500 - w / 2, y - h / 2, w, h, 24); g.fillStyle = bg; g.fill(); tx(str, 500, y + 3, size, c, 'InterX', w - 40); };
  if (!on(3, 'Roll')) {
    if (on(2, 'chance')) { tx('the CHANCE of', 500, 260, 100); tx('something', 500, 385, 130, '#ffd23f', 'Anton'); }
    if (on(2, 'know')) { tx('once you already know', 500, 570, 84); tx('SOMETHING ELSE', 500, 710, 130, '#8ff0ff', 'Anton'); }
    return;
  }
  const ten = on(4, 'least'), rule = eio((t - s.wt(8, 'shrink')) / .9);
  // the working, along the top
  if (on(8, 'rule')) {
    tx('1. SHRINK the world to what you know', 500, 75, 56, '#ffd23f'); if (on(8, 'count')) tx('2. COUNT again inside it', 500, 165, 66, '#8ff0ff');
  } else if (on(7, 'Two')) {
    tx('doubles: 2 of the 6', 500, 72, 76, '#ffd23f'); if (on(7, 'two#2')) tx('2/6', on(7, 'One') ? 290 : 500, 170, 100, '#fff', 'Mono'); if (on(7, 'One')) tx('=  1/3', 640, 170, 110, '#ffd23f', 'Mono', 500);
  } else if (on(5, 'That')) {
    if (on(5, 'Forget')) tx('forget the 36', 500, 72, 76, '#bfe8cc'); if (on(5, 'six')) pill('only 6 ways left', 170, 76, '#ffd23f', '#14261c');
    else if (!on(5, 'Forget')) pill('TOTAL IS AT LEAST 10', 100, 76, '#ffd23f', '#14261c');
  } else if (ten) {
    tx('someone peeked:', 500, 72, 70, '#bfe8cc'); pill('TOTAL IS AT LEAST 10', 170, 76, '#ffd23f', '#14261c');
  } else {
    tx('chance of a DOUBLE?', 500, 72, 80); if (on(3, 'Six')) tx(on(3, 'thirty') ? '6 ways out of 36' : '6 ways', on(3, 'One') ? 330 : 500, 170, 66, '#ffd23f', 'InterX', 560); if (on(3, 'One')) tx('= 1/6', 760, 170, 104, '#fff', 'Mono', 380);
  }
  // headings: white die across, red die down
  const S_ = 112, x0 = 215, y0 = 262;
  if (rule < .05) for (let n = 1; n <= 6; n++) { face(g, n, x0 + (n - .5) * S_, y0 - 32, 46, false); face(g, n, x0 - 40, y0 + (n - .5) * S_, 46, true); }
  const cell = (a, b, x, y, w, bg, ring) => { rr(g, x - w / 2 + 4, y - w / 2 + 4, w - 8, w - 8, w * .12); g.fillStyle = bg; g.fill(); face(g, a, x - w * .215, y, w * .38, false); face(g, b, x + w * .215, y, w * .38, true); if (ring) { g.strokeStyle = '#ff3d81'; g.lineWidth = 12; rr(g, x - w / 2 + 6, y - w / 2 + 6, w - 12, w - 12, w * .12); g.stroke(); } };
  const nDark = on(5, 'Forget') ? Math.floor(at(5, 'Forget') / .03) : 0; let dark = 0;
  const live = [];
  for (let b = 1; b <= 6; b++) for (let a = 1; a <= 6; a++) {
    const x = x0 + (a - .5) * S_, y = y0 + (b - .5) * S_, k = TEN.findIndex(q => q[0] === a && q[1] === b);
    if (k < 0) {
      const gone = ten && dark++ < nDark;
      const dbl = a === b && !on(4, 'Now') && on(3, 'Six') && at(3, 'Six') > (a - 1) * .18;
      if (rule < 1) { g.globalAlpha = 1 - rule; cell(a, b, x, y, S_, gone ? '#0b3b24' : dbl ? '#ffd23f' : '#1d8a52'); if (gone) { g.fillStyle = 'rgba(6,30,18,.82)'; g.fillRect(x - S_ / 2 + 4, y - S_ / 2 + 4, S_ - 8, S_ - 8); } g.globalAlpha = 1; }
    } else live.push([a, b, k, x, y]);
  }
  for (const [a, b, k, x, y] of live) {
    const said = on(6, TEN[k][2]), dbl = a === b;
    const before = !on(4, 'Now') && on(3, 'Six') && dbl && at(3, 'Six') > (a - 1) * .18;
    const bg = said ? '#ffd23f' : before ? '#ffd23f' : on(5, 'six') ? '#8fe0ff' : '#1d8a52';
    // shrinking the world: the six slide together and grow
    const tx_ = 240 + (k % 3) * 260, ty_ = 420 + Math.floor(k / 3) * 290;
    const X = lerp(x, tx_, rule), Y = lerp(y, ty_, rule), w = lerp(S_, 250, rule) * (said && at(6, TEN[k][2]) < .2 ? 1.12 : 1);
    cell(a, b, X, Y, w, bg, dbl && on(7, 'doubles'));
    if (said && on(8, 'count')) { g.fillStyle = '#14261c'; g.beginPath(); g.arc(X, Y - w * .32, 34, 0, TAU); g.fill(); tx(String(k + 1), X, Y - w * .32 + 2, 46, '#fff'); }
  }
};

const news = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); const tx = pen(g), on = (n, w) => t >= s.wt(n, w);
  g.fillStyle = '#0c1226'; g.fillRect(0, 0, 1000, 900);
  if (on(9, 'news')) { g.fillStyle = '#d8323c'; g.fillRect(0, 0, 1000, 150); tx('NEWS: profits beat forecasts', 500, 78, 70); } else { tx('MARKETS', 500, 78, 90, '#9fb0ff', 'Anton'); }
  const r = rng('lt06'); let y = 400; g.strokeStyle = '#4be08a'; g.lineWidth = 10; g.lineJoin = 'round'; g.beginPath(); g.moveTo(60, y); for (let i = 1; i <= 22; i++) { y = cl(y + (r() - .5) * 90, 270, 520); g.lineTo(60 + i * 30, y); } g.stroke(); tx('?', 850, y - 20, 170, '#ffd23f', 'Anton'); g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 4; g.beginPath(); g.moveTo(40, 560); g.lineTo(960, 560); g.stroke();
  if (on(9, 'chance')) tx('CHANCE the share goes UP', 500, 650, 80, '#fff');
  if (on(9, 'given')) { tx('GIVEN', 500, 755, 100, '#ffd23f', 'Anton'); }
  if (on(9, 'news')) tx('the news', 500, 850, 80, '#ff8a8a');
};

const chips = (x, z, c, n) => G(...N(n, i => G(C(.075, .075, .028, c, 0, i * .032, 0, 16), C(.04, .04, .03, '#f4f1ec', 0, i * .032, 0, 12)))).at(x, .96, z);
const slot = (x, z, c, ry) => G(R(.8, 1.7, .6, c, 0, 0, 0, .08), texq(.62, .42, (g, W, H) => { g.fillStyle = '#fff6e6'; g.fillRect(0, 0, W, H); const tx = pen(g); ['7', '7', '7'].forEach((q, i) => tx(q, W * (.2 + i * .3), H * .53, H * .8, '#d8323c', 'Anton', W * .28)); }, 0, 1.22, .31, 0, { glow: 1 }), S(.13, '#ffd23f!', 0, 1.84, 0, 1), rod([.42, .8, 0], [.55, 1.35, 0], .025, '#c9ccd4'), S(.07, '#d8323c', .55, 1.38, 0, 1)).at(x, 0, z).ry(ry);

export default {
  LT06: lesson('LT06', "WHAT IS\nBAYES' THEOREM?", {
    mood: 'court', music: 'heist*.75', look: { key: [1.3, 1.1, .85], sky: [.44, .4, .46], exp: 1.06, bloom: .4 },
    end: { mode: 'prob', who: 'cr,pl', arm: ['present', 'cheer'] }, stk: { qs: [['Two dice total at least 10. Chance of a double?', ['1/6', '1/3', '1/2', '1/4'], 1]] },
    cast: {
      cr: ['s5 h:side/black t:vest/black/white/red l:black', .95, -1.62, -6, { to: 'pl' }],
      pl: ['s2 h:bob/ginger t:sweater/forest l:slate lash', -1.25, -1.55, 18, { to: 'cr' }],
    },
    set(s) {
      s.add(PR.floor(14, 12, '#5a1c2c'), ...N(90, i => { const r = rng('cp' + i); return B(.16, .006, .16, i % 2 ? '#7a2c3c' : '#c99a3a', -5 + r() * 10, .001, -3.5 + r() * 6).ry(PI / 4); }), B(14, 5, .2, '#173f34', 0, 0, -3.6), B(14, .1, .24, '#c99a3a', 0, 1.1, -3.6), ...N(9, i => B(.08, 3.8, .24, '#c99a3a', -5.2 + i * 1.3, 1.2, -3.62)));
      s.add(slot(-2.9, -2.7, '#7a3fd0', .35), slot(-1.95, -3.0, '#1f6f8f', .15), slot(2.6, -2.8, '#b5283a', -.3), slot(3.5, -2.3, '#d9902a', -.6));
      for (const x of [-1.1, 1.1]) s.add(rod([x, 3.9, -1.9], [x, 5, -1.9], .012, '#222'), lathe([[.06, .22], [.16, .18], [.42, 0]], '#1f7a45', x, 3.7, -1.9, 16), S(.1, '#fff1c0!', x, 3.72, -1.9, 1));
      // the table
      s.add(R(3.5, .16, 2.55, '#6b3a22', 0, .76, 0, .07), R(3.25, .05, 2.3, '#0f5a34', 0, .9, 0, .02), ...[-1, 1].map(q => R(.24, .76, .9, '#4a2616', q * 1.1, 0, 0, .06)), B(3.4, .06, .14, '#8a5232', 0, .93, -1.22), B(3.4, .06, .14, '#8a5232', 0, .93, 1.22), ...[-1, 1].map(q => B(.14, .06, 2.55, '#8a5232', q * 1.7, .93, 0)));
      s.add(texq(2.0, 1.9, felt(s), 0, .962, 0, 0, { dyn: 1, res: 520, em: .25 }).rx(-PI / 2));
      s.add(chips(-1.35, .35, '#d8323c', 6), chips(-1.45, .6, '#2a54e8', 4), chips(-1.25, .75, '#1b1626', 7), chips(1.32, .55, '#e3a12e', 5), chips(1.45, .3, '#d8323c', 3), chips(-1.35, -.65, '#2f9d55', 5));
      // the cup and the two dice
      const d1 = PR.die(.14).at(1.28, 1.04, -.55).ry(.4), d2 = PR.die(.14, '#d8323c', '#ffffff').at(1.46, 1.04, -.4).ry(-.3); s.add(d1, d2);
      const cup = G(lathe([[.3, 0], [.27, .06], [.22, .38], [.19, .41], [0, .42]], '#5a3018', 0, 0, 0, 18), T(.285, .022, '#c99a3a', 0, .02, 0, 24).rx(PI / 2), T(.245, .016, '#c99a3a', 0, .22, 0, 24).rx(PI / 2)); s.add(cup);
      // the market screen behind the table
      s.add(texq(2.3, 2.07, news(s), -.15, 2.8, -3.42, 0, { dyn: 1, glow: 1, res: 340 }), B(2.44, 2.2, .06, '#c99a3a', -.15, 1.7, -3.48));

      s.cam('felt', [0, 7.51, 3.51], [0, .96, .59], 30); s.cam('felt2', [-.5, 7.2, 4.0], [0, .96, .56], 30);
      s.cam('cup', [.35, 2.75, 3.4], [1.15, .86, -.75], 36); s.cam('mkt', [-.15, 2.95, 4.6], [-.15, 2.35, -3.4], 36);
      s.cams.wide = { eye: [.2, 3.4, 6.6], look: [0, 1.35, -.7], fov: 42 };
      return (t, c) => {
        const roll = t - s.wt(3, 'Roll'), back_ = t - s.wt(4), peek = t - s.wt(4, 'peeks');
        let x = 1.37, y = .96, z = -.47, rx = 0, rz = 0;
        if (roll >= 0 && back_ < 0) { const lift = eio((roll - .5) / .35); if (roll < .5) { x += .05 * sin(roll * 38); y += .08 * abs(sin(roll * 25)); } y += lift * .12; x += lift * .42; z -= lift * .25; rz = -lift * .55; }
        if (peek >= 0 && t < s.wt(5)) { const k = eio(peek / .35); rx = .42 * k; y += .1 * k; }
        cup.position.set(x, y, z); cup.rotation.set(rx, 0, rz);
        const shown = roll >= .5 && back_ < 0; d1.visible = d2.visible = shown;
      };
    },
    shots: `
1 wide | cr:smile, pl:smile
2 wide long push | cr:smile+present | #cards:.6
.@chance cam felt static | - | #ding@know
3 cam cup long push | cr:smile+reach, pl:focus | #roll@Roll
.@What cam felt static | - | #slideup ; #ding@Six ; #right@One
4 cam cup long push | cr:sus+reach, pl:sus+chin | #tick@peeks
.@they cam felt static | - | #sting@least
5 cam felt static | - | #whoosh@Forget ; #ding@six
6 cam felt2 static | - | #tick@Four ; #tick@Five ; #tick@Six ; #tick@Five#2 ; #tick@Six#2 ; #right@six#3
7 cam felt static | - | #ding@doubles ; #chalk@two#2 ; #right@three
8 cam felt2 static | - | #swoop@shrink ; #ding@count
9 cam mkt static | - | #beep@up ; #paper@given ; #ding@news
`,
  }),
};
