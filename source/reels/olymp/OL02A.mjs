// OL02A: IMO 2011 problem 2, part 1. Dutch tulip fields by day: the dots are posts in a bare patch of soil, the line is a long windmill sail.
import { K, X } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, texq, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

// seven dots (u to the right, v away from the camera): five round the outside, two in the middle
const P = [[1.25, -.58], [-.27, -1.03], [-.88, -.01], [.78, 1.46], [.47, .15], [1.56, .71], [-1.84, .73]].map(([u, v]) => [u * 1.18, v * 1.18]);
const LOW = 1, IN = [2, 4], LETTER = 'ABCDEFG';

// the windmill process: every switch of pivot, as (angle swept clockwise, new pivot)
const events = (piv, A0, max) => {
  const out = [{ s: 0, piv }]; let s = 0;
  while (s < max) {
    let best = null;
    P.forEach((q, j) => { if (j === piv) return; let d = ((A0 - s - Math.atan2(q[1] - P[piv][1], q[0] - P[piv][0])) % PI + PI) % PI; if (d < 1e-9) d = PI; if (!best || d < best[0]) best = [d, j]; });
    s += best[0]; piv = best[1]; out.push({ s, piv });
  }
  return out;
};
const DEMO = { A0: PI / 2 + .2, ev: events(2, PI / 2 + .2, 5 * PI) }, HULL = { A0: 0, ev: events(LOW, 0, 4 * PI) };
const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * (t - a) / (b - a); } return keys[keys.length - 1][1]; };

// what is on the field at time t
const makeState = s => {
  const w = (n, x) => s.wt(n, x), e = DEMO.ev, h = HULL.ev;
  const demo = [[w(4, 'spins'), 0], [w(5) - .1, e[1].s * .6], [w(5, 'hits') + .5, e[1].s], [w(5, 'keeps'), e[1].s + .02], [w(5, 'around'), e[2].s + .05], [w(5, 'Forever'), e[3].s + .1], [s.u[4].e + .4, e[5].s + .1]];
  const hull = [[w(7, 'Watch'), 0], [w(8, 'Edge'), h[1].s + .03], [w(8, 'edge#2'), h[2].s + .03], [w(8, 'edge#3'), h[3].s + .03], [w(8, 'middle'), h[4].s + .03], [w(8, 'turn'), h[5].s + .03], [s.u[7].e + .5, h[5].s + .35]];
  return t => {
    const run = t >= w(7) - .08 ? (t < w(9) - .08 ? [HULL, hull, w(7, 'dot')] : null) : t >= w(4, 'line') ? [DEMO, demo, w(4, 'line')] : null;
    if (!run) return { line: null, seen: new Set() };
    const [W_, keys, from] = run; if (t < from) return { line: null, seen: new Set() };
    const sw = track(keys, t); const seen = new Set(); let cur = W_.ev[0], tSince = 9;
    for (const q of W_.ev) { if (q.s > sw + 1e-6) break; cur = q; seen.add(q.piv); }
    return { line: { piv: cur.piv, A: W_.A0 - sw, k: eo((t - from) / .5) }, seen };
  };
};

const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 920) => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };

let STATE = null;
const hud = (g, t, c, S_) => {
  const s = S_.show, on = (n, w) => t >= s.wt(n, w);
  if (!on(2)) {
    box(g, 50, 200, 980, 580, 'rgba(20,30,70,.9)', 36); g.strokeStyle = '#ffd23f'; g.lineWidth = 6; rr(g, 66, 216, 948, 548, 26); g.stroke();
    tx(g, 'IMO 2011 · PROBLEM 2', 540, 292, 72, '#ffd23f', 'Anton');
    if (!on(1, 'Can')) {
      if (on(1, 'sixty')) tx(g, '563 of the best teenagers', 540, 400, 64, '#fff');
      tx(g, on(1, 'ninety') ? '390' : '', 540, 545, 200, '#ff6a5a', 'Anton');
      if (on(1, 'zero')) tx(g, 'SCORED ZERO', 540, 690, 116, '#fff', 'Anton');
    } else { tx(g, 'CAN YOU', 540, 455, 150, '#fff', 'Anton'); tx(g, 'SOLVE IT?', 540, 645, 150, '#ffd23f', 'Anton'); }
  } else if (on(3) && !on(11)) {
    const st = STATE(t);
    const msg = on(10) ? ['COMMENT YOUR START', 'A to G'] : on(9) ? ['WHERE YOU START MATTERS', on(9, 'Where') ? 'where would you start?' : ''] : on(8, 'middle') ? ['THE MIDDLE ONES', on(8, 'never') ? 'never get a turn' : ''] : on(8) ? ['ROUND THE OUTSIDE', 'edge → edge → edge'] : on(7) ? ['START ON THE EDGE', on(7, 'touching') ? 'every other dot on one side' : '']
      : on(6) ? ['CAN EVERY DOT BE THE PIVOT,', 'again and again, forever?'] : on(5) ? ['HIT A DOT?', on(5, 'becomes') ? 'it is the NEW pivot' : ''] : on(4, 'spins') ? ['GOLD = THE PIVOT', 'the line spins clockwise ↻'] : on(4, 'pivot') ? ['GOLD = THE PIVOT', ''] : on(4) ? ['ONE LINE, THROUGH ONE DOT', ''] : ['SOME DOTS ON A PAGE', on(3, 'No') ? 'no three on one straight line' : ''];
    box(g, 60, 190, 960, 180, 'rgba(20,30,70,.9)', 30);
    tx(g, msg[0], 540, msg[1] ? 244 : 280, 58, '#fff'); if (msg[1]) tx(g, msg[1], 540, 322, 52, '#ffd23f');
  }
  const e = t - s.wt(11);
  if (e >= 0) {
    g.fillStyle = `rgba(14,22,60,${.72 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 470); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'the full solution', 540, 700, 82, '#fff');
    if (on(11, 'Follow')) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 905); g.scale(p, p); box(g, -300, -82, 600, 164, '#e8402f', 82); tx(g, '+  Follow', 0, 6, 92, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1055, 52, '#fff'); }
  }
  box(g, 40, 100, 220, 70, '#ffd23f', 35); tx(g, 'PART 1/2', 150, 137, 40, '#141c3c');
};

export default {
  OL02A: {
    mood: 'day', hook: false, noend: true, music: 'folk*.55', look: { bgt: [.38, .66, .95], bgb: [.86, .94, 1], bloom: .25 }, apron: false, cast: {}, hud,
    set(s) {
      STATE = makeState(s);
      // the fields: stripes of tulips all round a bare square of soil
      const r = rng('OL02A'), COL = ['#e8332f', '#ffd21f', '#ff6fae', '#8a4fd0', '#ff8a1f'], L = [];
      for (let i = 0; i < 112; i++) { const x = -15.5 + i * .28; for (let j = 0; j < 84; j++) { const z = -13 + j * .26 + r() * .08; if (abs(x) < 2.95 && z > -2.75 && z < 2.6) continue; const col = COL[Math.floor((x + 15.5) / 1.4) % 5]; L.push([.035, .14, .035, '#2f7d32', x, 0, z], [.12, .12, .12, col, x, .12, z, r()]); } }
      s.add(B(70, .1, 60, '#4e8a3a', 0, -.1, -8), B(5.9, .03, 5.35, '#b08a5c', 0, 0, -.07), bake(L, { cast: false }));
      // the windmill, far end of the field, and two poplars
      const sails = G(...[0, 1, 2, 3].map(i => G(B(.14, 3.0, .08, '#5a3a22', 0, .1, 0), B(.62, 2.2, .04, '#f4ecd8', .36, .8, 0), ...N(7, k => B(.66, .04, .06, '#8a6a42', .36, .85 + k * .34, .02))).rz(i * PI / 2)), S(.24, '#c8302a', 0, 0, .05, 1)).at(0, 3.9, 1.05);
      const mill = G(C(.78, 1.35, 3.5, '#f1e9da', 0, 0, 0, 8), C(.1, .95, .9, '#6a2f22', 0, 3.5, 0, 8), R(.6, .9, .1, '#1f5a3a', 0, 0, 1.27, .04), ...[1.6, 2.5].map(y => R(.3, .36, .06, '#2a4a7a', 0, y, 1.13 - y * .1, .02)), sails).at(-2.2, 0, -9.5); s.add(mill);
      s.add(...[[3.6, -9], [4.5, -10.2], [-6, -8]].map(([x, z]) => G(C(.1, .14, .8, '#5a3a22', 0, 0, 0), S(.6, '#2f6a34', 0, 1.9, 0, 1).sc(.75, 2.1, .75)).at(x, 0, z)));
      // posts
      const posts = P.map(([u, v], i) => {
        const cap = (c, rad, extra) => G(C(rad, rad, .09, c, 0, .34, 0, 18), C(rad * .55, rad * .55, .02, '#ffffff', 0, .43, 0, 14), extra);
        const plain = cap('#22305e', .17), had = cap('#17a058', .21), piv = cap('#ffc21a', .23), ring = T(.36, .04, '#ffc21a!', 0, .06, 0, 28).rx(PI / 2), red = T(.36, .045, '#e8332f!', 0, .06, 0, 28).rx(PI / 2);
        const tag = texq(.42, .42, (g, W, H) => { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(W / 2, H / 2, W * .47, 0, TAU); g.fill(); tx(g, LETTER[i], W / 2, H * .54, H * .66, '#141c3c', 'InterX', W); }, u < 0 ? -.45 : .45, .07, 0, 0, { glow: 1, cut: true, res: 240 }).rx(-PI / 2);
        const q = G(C(.06, .08, .36, '#7a5232', 0, 0, 0, 8), plain, had, piv, ring, red, tag).at(u, .02, -v); s.add(q); return { q, plain, had, piv, ring, red, tag };
      });
      // the sail: a long lattice, the middle of it on the pivot
      const sail = G(B(16, .045, .045, '#8a2a1f', 0, -.02, -.09), B(16, .045, .045, '#8a2a1f', 0, -.02, .09), ...N(54, i => B(.05, .03, .2, '#fbf1da', -7.9 + i * .3, -.01, 0)), B(16, .035, .05, '#e8332f!', 0, .01, 0)); s.add(sail);

      const PITCH = 72 * PI / 180, top = (z, d = 18) => [[0, d * sin(PITCH), z + d * cos(PITCH)], [0, 0, z]];
      s.cam('top', ...top(1.2), 32);
      s.cam('est', [.4, 4.2, 12], [-.4, 4.3, -4], 38);
      s.cam('mill', [-3.6, 2.6, 2.6], [-2.2, 3.0, -9.5], 33);
      s.cam('fin', [5.5, 6, 9.5], [-1, 1.0, -3], 36);

      return (t) => {
        X.MIR.turn = t >= s.wt(3) - .15 && t < s.wt(11) - .1; sails.rotation.z = -t * .5;   // mirrored (kit/vary.py): the line still has to spin clockwise
        const st = STATE(t), w = (n, x) => s.wt(n, x), from3 = t - w(3, 'dots');
        const line = st.line; sail.visible = !!line;
        if (line) { const [u, v] = P[line.piv]; sail.position.set(u, .29, -v); sail.rotation.y = line.A; sail.scale.set(Math.max(.001, line.k), 1, 1); }
        const hullOn = t >= w(7) - .08 && t < w(9) - .08;
        const six = t >= w(6, 'every') && t < w(7) - .08 ? Math.floor((t - w(6, 'every')) / .32) : -1;
        posts.forEach((p, i) => {
          const vis = t >= w(3) - .1 && from3 > i * .2; p.q.visible = vis; if (vis) p.q.scale.setScalar(Math.max(.01, t < w(4) ? back((from3 - i * .2) / .25) : 1));
          const isPiv = line && line.piv === i, hadTurn = (hullOn && st.seen.has(i)) || (six >= 0 && six % 9 >= i && six % 9 < 8);
          p.piv.visible = !!isPiv; p.had.visible = !isPiv && hadTurn; p.plain.visible = !isPiv && !hadTurn; p.ring.visible = !!isPiv;
          p.red.visible = hullOn && t >= w(8, 'middle') && IN.includes(i) && Math.floor((t - w(8, 'middle')) * 3) % 2 === 0;
          p.tag.visible = t >= w(9, 'Where') + i * .08 && t < w(11);
        });
      };
    },
    shots: `
1 cam est | - | #wind ; #wrong:.5@zero
.@Can cam est static | - | #ding
2 cam mill push | - | #creak
3 cam top static | - | #pop@dots ; #pop@page
4 cam top static | - | #swish@line ; #ding@pivot ; #swoop@spins
5 cam top static | - | #clack@hits ; #clack@around ; #clack@Forever
6 cam top static | - | #tick@every ; #ding@forever
7 cam top static | - | #swish@dot ; #swoop@Watch
8 cam top static | - | #clack@Edge ; #clack@edge#2 ; #clack@edge#3 ; #wrong:.5@never
9 cam top static | - | #ding@Where
10 cam top static | - | #tick ; #tick@Comment
11 cam fin pull | - | #whoosh ; #ding@Follow
`,
  },
};
