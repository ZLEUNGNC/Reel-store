// OL01B: IMO 1988 problem 6, part 2. Up in the library's stone tower by moonlight: a slate for the trick, a ladder the frog jumps down, a scroll for the three facts.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, texq, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180), FX = -9, LX = 9;   // a level camera: 240 px on screen = 1 unit at z = 0
const wx = (px, X = 0) => X + (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };

// ---- board one: the question, then the trick
const slate = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); g.fillStyle = '#171b26'; g.fillRect(0, 0, 1000, 910);
  const on = (n, w) => t >= s.wt(n, w);
  // the question, on top for good
  tx(g, 'a² + b²', 420, 58, 82); g.fillStyle = '#fff'; g.fillRect(220, 107, 400, 9); tx(g, 'a × b + 1', 420, 172, 82); tx(g, '=', 695, 112, 90); tx(g, on(3, 'k') ? 'k' : '?', 800, 112, 110, '#ffd23f');
  if (on(2, 'whole')) tx(g, on(2, 'square') ? 'whole number ⇒ prove it’s a SQUARE' : 'a whole number', 500, 270, 52, '#ffd23f');
  if (on(3, 'bigger')) { box(g, 30, 322, 940, 80, '#27304a', 14); tx(g, on(3, 'hundred') ? (on(3, 'thirty') ? 'a = 112    b = 30' : 'a = 112') + (on(3, 'four') ? '    k = 4' : '') : 'a = the bigger number', 500, 364, 56); }
  if (on(4, 'Keep')) tx(g, on(4, 'other') ? 'keep b and k.  ( ? , 30 ) → 4' : 'keep b and k the same', 500, 450, 52, '#8fd0ff');
  if (on(5, 'quadratic')) tx(g, 'a quadratic in a:', 500, 532, 40, '#9aa6c4');
  if (on(5, 'squared')) { const q = ['a²', on(5, 'minus') ? ' − (k×b)a' : '', on(5, 'plus') ? ' + b²' : '', on(5, 'minus#2') ? ' − k' : '', on(5, 'zero') ? ' = 0' : ''].join(''); tx(g, q, 500, 602, 68); }
  if (on(6, 'two')) tx(g, 'it has TWO answers', 500, 700, 48, '#9aa6c4');
  if (on(6, 'add')) tx(g, 'a  +  other  =  k × b', 500, 766, 58);
  if (on(6, 'other')) { box(g, 130, 820, 740, 78, '#ffd23f', 16); tx(g, on(6, 'minus') ? 'other  =  k × b  −  a' : 'other  =', 500, 861, 60, '#171b26', 'InterX', 700); }
};

// ---- the scroll: three facts about the new number
const scroll = s => (g, W, H, t) => {
  g.scale(W / 1000, W / 1000); g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, 1000, 910);
  const on = (n, w) => t >= s.wt(n, w), ink = '#231708', red = '#b3261e', green = '#14703a';
  tx(g, 'new number = k × b − a', 500, 56, 62, ink); g.fillStyle = '#8a6a3a'; g.fillRect(90, 100, 820, 6);
  const head = (str, y, lit) => { if (lit) box(g, 30, y - 40, 940, 80, '#ffd23f', 14); tx(g, str, 60, y + 2, 56, ink, 'InterX', 900, 'left'); };
  if (on(11, 'One')) { head('1.  WHOLE', 160, !on(12, 'Two')); if (on(11, 'whole')) tx(g, 'k, b, a are whole, so k×b − a is too', 500, 238, 46, green); }
  if (on(12, 'Two')) {
    head('2.  NEVER NEGATIVE', 330, !on(13, 'Three'));
    if (on(12, 'bottom')) tx(g, 'if it were:  new × b + 1 ≤ 0', 500, 406, 48, ink);
    if (on(12, 'top')) tx(g, 'but the top, new² + b², is positive', 500, 470, 46, ink);
    if (on(12, 'couldn’t') ) tx(g, 'so k couldn’t be a positive whole number  ✗', 500, 534, 44, red);
  }
  if (on(13, 'Three')) {
    head('3.  SMALLER than a', 630, !on(14));
    if (on(13, 'multiply')) tx(g, 'a × new = b² − k', 500, 708, 56, ink);
    if (on(13, 'less')) { tx(g, '< b²', 820, 708, 56, red, 'InterX', 200); tx(g, '(here: 112 × 8 = 30² − 4)', 500, 773, 38, '#6d5a3a'); }
    if (on(13, 'So')) tx(g, on(13, 'bigger') ? 'so new < b,  and b ≤ a  ✓' : 'so new < b', 500, 850, 60, green);
  }
};

// ---- the ladder's plaques and the working beside them
const RUNGS = [['(112, 30)', 7, 'For'], ['(30, 8)', 7, 'works'], ['(8, 2)', 8, 'Two'], ['(2, 0)', 8, 'Zero']], PY = [345, 535, 725, 915];
const plaque = i => (g, W) => { g.scale(W / 420, W / 420); g.fillStyle = '#e9efff'; g.fillRect(0, 0, 420, 130); g.strokeStyle = '#c49a4a'; g.lineWidth = 14; g.strokeRect(7, 7, 406, 116); tx(g, RUNGS[i][0], 188, 68, 66, '#10162e', 'InterX', 220); tx(g, '→ 4', 355, 68, 52, '#0c7a3c', 'InterX', 100); };
const calc = s => (g, W, H, t) => {   // px 540..1050, 270..980
  g.scale(W / 510, W / 510); g.fillStyle = '#10162e'; g.fillRect(0, 0, 510, 710); g.strokeStyle = '#c49a4a'; g.lineWidth = 8; g.strokeRect(4, 4, 502, 702);
  const on = (n, w) => t >= s.wt(n, w);
  tx(g, 'k stays 4', 255, 75, 60, '#ffd23f');
  const row = (y, sum, res, a, b) => { if (on(...a)) tx(g, sum + (on(...b) ? ' = ' + res : ''), 255, y, 58, '#fff', 'InterX', 480); };
  row(265, '4×30 − 112', '8', [7, 'four'], [7, 'Eight']);
  row(455, '4×8 − 30', '2', [8, 'Four'], [8, 'Two']);
  row(645, '4×2 − 8', '0', [8, 'Then'], [8, 'Zero']);
};
const foot = s => (g, W, H, t) => {   // px 40..1040, 990..1140
  g.scale(W / 1000, W / 1000); const on = (n, w) => t >= s.wt(n, w);
  box(g, 0, 0, 1000, 150, '#10162e', 20);
  if (on(9, 'fraction')) tx(g, on(9, 'two') ? 'at zero:  (2² + 0²) ÷ 1 = 4' + (on(9, 'square#3') ? ' = 2²' : '') : 'one number 0:  k = b² ÷ 1', 500, 42, 52, '#fff');
  if (on(15, 'zero')) { box(g, 120, 78, 760, 66, on(15, 'square#2') ? '#ffd23f' : '#27304a', 14); tx(g, on(15, 'squared') ? 'ALWAYS:  k = b²,  a SQUARE' : 'at zero:  k = …', 500, 113, 46, on(15, 'square#2') ? '#10162e' : '#fff'); }
};

const frogMesh = () => {
  const gr = '#58d046', dk = '#31922c';
  return G(S(.2, gr, 0, .17, 0, 2).sc(1.1, .85, 1), S(.13, '#d5f59a', 0, .11, .12, 1).sc(1.1, .9, .7),
    ...[-1, 1].map(q => G(S(.085, gr, 0, 0, 0, 1), S(.058, '#ffffff', 0, .008, .045, 1), S(.03, '#101010', 0, .008, .095, 1)).at(q * .1, .34, .07)),
    R(.2, .018, .03, '#1f5a1a', 0, .17, .2, .006),
    ...[-1, 1].map(q => G(S(.12, dk, 0, 0, 0, 1).sc(.8, .65, 1.3), R(.17, .04, .1, dk, q * .05, -.09, .12, .02)).at(q * .23, .1, -.04)),
    ...[-1, 1].map(q => R(.1, .04, .09, dk, q * .1, -.01, .19, .015)));
};

const hud = (g, t, c, S_) => {
  const s = S_.show;
  if (t < s.wt(2) - .06) {
    box(g, 50, 250, 980, 660, 'rgba(8,12,30,.9)', 36); g.strokeStyle = '#8fb0ff'; g.lineWidth = 6; rr(g, 66, 266, 948, 628, 26); g.stroke();
    tx(g, 'IMO 1988 · PROBLEM 6', 540, 350, 72, '#ffd23f', 'Anton', 880);
    tx(g, 'IT BEAT', 540, 490, 120, '#fff', 'Anton'); tx(g, '4 PROFESSORS', 540, 640, 150, '#fff', 'Anton', 880);
    if (t >= s.wt(1, 'olympiad')) tx(g, 'NOW: THE SOLUTION', 540, 805, 90, '#8fd0ff', 'Anton', 880);
  }
  box(g, 40, 100, 220, 70, '#ffd23f', 35); tx(g, 'PART 2/2', 150, 137, 40, '#10162e');
};

export default {
  OL01B: {
    mood: 'nightin', hook: false, nofeat: true, music: 'spy*.55', look: { key: [1.05, .95, .9], sky: [.4, .42, .62], bgt: [.03, .04, .1], bgb: [.08, .1, .22], bloom: .4, vig: .42 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: 'a² + b² over ab + 1 is 4, and b = 30. a is 112 or…?', a: ['8', '12', '16'], ok: 0 },
    cast: { q: ['s2 h:ring/white t:vest/forest/white l:brown g mo:white', 13.3, .3, -12, { to: 'cam' }] },
    set(s) {
      // the tower: stone courses, moon windows, narrow bookcases, floorboards and a rug
      const r = rng('OL01B'), L = [];
      for (let j = 0; j < 22; j++) for (let x = -14 + (j % 2) * .45; x < 19; x += .92) { const v = r(); L.push([.88, .44, .24, v < .33 ? '#333a52' : v < .66 ? '#3b425c' : '#2c3248', x, j * .47, -2.2]); }
      L.push([36, .1, 12, '#3a2618', 2.5, -.1, 2]);
      for (const x0 of [-12.3, -5.4, 3.6, 16.6]) { for (let k = 0; k < 9; k++) { const y = .1 + k * .74; L.push([1.5, .07, .4, '#4a2c1a', x0, y, -1.9]); for (let x = x0 - .68; x < x0 + .62;) { const w = .08 + r() * .08; L.push([w * .9, .4 + r() * .24, .28, ['#5a2a30', '#23405a', '#3a3068', '#6a5024', '#22503c'][Math.floor(r() * 5)], x + w / 2, y + .07, -1.92]); x += w; } } for (const e of [-.78, .78]) L.push([.08, 6.8, .46, '#5a3620', x0 + e, 0, -1.88]); }
      s.add(bake(L));
      for (const [x, y] of [[2.35, 5.9], [-10.8, 6.0], [11.6, 5.6]]) s.add(G(D(.95, '#b9ccff!', 0, 0, 0, 28), S(.34, '#fffbe0!', .25, .2, .02, 2), T(.98, .09, '#6a5a48', 0, 0, .04, 28), B(.07, 1.9, .06, '#6a5a48', 0, -.95, .06), B(1.9, .07, .06, '#6a5a48', 0, -.035, .06)).at(x, y, -2.0));
      s.add(D(2.2, '#6a2430', LX + 3, .012, 1.0, 32).rx(-PI / 2), D(1.7, '#8a3a3a', LX + 3, .02, 1.0, 32).rx(-PI / 2));

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const panel = (draw, X, x0, y0, w, h, z = 0) => { const q = texq(w / 240, h / 240, draw, wx(x0 + w / 2, X), wy(y0 + h / 2), z, 0, { key: words, glow: 1, res: 240 }); s.add(q); return q; };
      // board one: a slate on an easel
      panel(slate(s), 0, 40, 190, 1000, 910); s.add(B(4.32, 3.95, .08, '#7a5030', 0, wy(1100) - .08, -.07), ...[-1, 1].map(q => rod([q * 2.3, 0, .1], [q * 1.5, 5.9, -.3], .06, '#7a5030')), rod([0, 0, -1.3], [0, 5.6, -.35], .05, '#6a4428'), B(4.5, .1, .3, '#8a5c38', 0, wy(1100) - .17, .05));
      // the scroll of facts
      panel(scroll(s), FX, 40, 190, 1000, 910); s.add(...[190, 1100].map(py => G(rod([FX - 2.3, wy(py), .02], [FX + 2.3, wy(py), .02], .1, '#8a6a3a'), ...[-1, 1].map(q => S(.14, '#c49a4a', FX + q * 2.33, wy(py), .02)))), ...[-1.7, 1.7].map(x => rod([FX + x, wy(190), -.05], [FX + x, 9, -.05], .015, '#c49a4a')));
      // the ladder, the working beside it
      const RX = wx(290, LX);
      s.add(...[-1, 1].map(q => rod([RX + q * 1.02, 0, .1], [RX + q * .86, 7, -.4], .065, '#8a5c38')), ...PY.map(py => rod([RX - .98, wy(py) - .32, -.08], [RX + .98, wy(py) - .32, -.08], .045, '#a8764a')), rod([RX - 1.0, .7, .03], [RX + 1.0, .7, .03], .045, '#a8764a'), rod([RX - 1.02, 1.5, -.02], [RX + 1.02, 1.5, -.02], .045, '#a8764a'));
      const plates = RUNGS.map((q, i) => { const p = G(texq(420 / 240, 130 / 240, plaque(i), 0, 0, .04, 0, { glow: 1, res: 260 }), B(1.8, .58, .05, '#5a3a1c', 0, -.29, -.01)).at(RX, wy(PY[i]), 0); s.add(p); return p; });
      panel(calc(s), LX, 540, 270, 510, 710);
      const ft = panel(foot(s), LX, 40, 990, 1000, 150, .06);
      const vieta = G(texq(900 / 240, 120 / 240, (g, W, H) => { g.fillStyle = '#ffd23f'; g.fillRect(0, 0, W, H); tx(g, 'VIETA JUMPING', W / 2, H / 2, H * .72, '#10162e', 'Anton', W * .92); }, 0, 0, 0, 0, { glow: 1, res: 240 })).at(LX, wy(205), .3); s.add(vieta);
      const frog = s.prop('frog', frogMesh()); s.add(frog);
      // the old professor's armchair
      s.add(G(R(1.5, .5, 1.0, '#6a2a3a', 0, 0, -.1, .12), R(1.5, 1.7, .34, '#7a3244', 0, .3, -.62, .16), ...[-1, 1].map(q => R(.3, .85, 1.0, '#7a3244', q * .78, 0, -.1, .12))).at(13.3, 0, -.15), G(C(.04, .06, 1.3, '#c49a4a', 0, 0, 0), C(.16, .32, .3, '#ffdf9a!', 0, 1.3, 0, 14)).at(14.6, 0, -.6));

      s.cam('open', [1.6, 4.4, 17.5], [0, 3.1, 0], 30);
      s.cam('bd', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('facts', [FX, Y0, DIST], [FX, Y0, 0], 30);
      s.cam('lad', [LX, Y0, DIST], [LX, Y0, 0], 30);
      s.cam('fin', [13.4, 2.1, 11.6], [13.4, 1.25, 0], 31);

      const seat = i => [wx(115, LX), wy(PY[i]) + .27];
      // jumps: [when it takes off, from rung, to rung]
      const J = [[s.wt(7, 'jumped'), 0, 1], [s.wt(8, 'Two'), 1, 2], [s.wt(8, 'Zero'), 2, 3], [s.wt(14) - .08, 0, 0], [s.wt(14, 'jump'), 0, 1], [s.wt(14, 'smaller'), 1, 2], [s.wt(14, 'zero') - .4, 2, 3]];
      return (t) => {
        ft.visible = t >= s.wt(9, 'fraction');
        plates.forEach((p, i) => { const u = t - s.wt(RUNGS[i][1], RUNGS[i][2]); const v = i === 0 || u >= 0; p.visible = v; p.scale.setScalar(i && v ? Math.max(.01, back(u / .22)) : 1); });
        let j = null; for (const q of J) if (t >= q[0]) j = q;
        const u = j ? cl((t - j[0]) / .55) : 1, a = seat(j ? j[1] : 0), b = seat(j ? j[2] : 0);
        frog.position.set(a[0] + (b[0] - a[0]) * u - .25 * sin(PI * u) * (j && j[1] !== j[2]), a[1] + (b[1] - a[1]) * eio(u) + (j && j[1] !== j[2] ? .55 * sin(PI * u) : 0), .18);
        frog.scale.set(1.05, 1.05 * (1 + .03 * sin(t * 3)), 1.05); frog.rotation.y = .15;
        const v = t - s.wt(16, 'Vieta'); vieta.visible = v >= 0 && t < s.wt(17); vieta.scale.setScalar(v >= 0 ? Math.max(.01, back(v / .25)) : .01);
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@professors
2 cam bd static | - | #chalk ; #ding@square
3 cam bd static | - | #chalk@bigger ; #pop@hundred
4 cam bd static | - | #ding@other
5 cam bd static | - | #chalk@squared ; #chalk@plus ; #ding@zero
6 cam bd static | - | #chalk@add ; #right@minus
7 cam lad static | - | #chalk@four ; #ding@Eight ; #boing@jumped
8 cam lad static | - | #boing@Two ; #boing@Zero ; #chalk@Four ; #chalk@Then
9 cam lad static | - | #chalk@fraction ; #right@square#3
10 cam facts static | - | #slideup
11 cam facts static | - | #chalk@One ; #right@whole
12 cam facts static | - | #chalk@Two ; #wrong:.5@couldn’t
13 cam facts static | - | #chalk@Three ; #chalk@multiply ; #right@bigger
14 cam lad static | - | #boing@jump ; #boing@smaller ; #boing@zero
15 cam lad static | - | #ding@squared ; #fanfare@square#2
16 cam lad static | - | #spark@Vieta ; #boing@jumping
17 cu q static | q:smug+present | #creak
18 cam fin static | q:happy+rest | #whoosh
`,
  },
};
