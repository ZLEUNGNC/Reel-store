// OL02B: IMO 2011 problem 2, part 2. The same tulip country at dusk, seen almost straight down: a meadow between two canals, the two sides of the sail coloured blue and orange.
import { K } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, texq, bake, N, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const K_ = 1.1, P = [[1.23, -1.27], [-1.5, -.55], [-1.6, .99], [1.13, .15], [-.23, -.48], [-.64, 1.44], [1.7, 1.29], [-.63, -1.58]].map(([u, v]) => [u * K_, v * K_]);
const MID = 4, X = 2, EXTRA = 7, SEVEN = [0, 1, 2, 3, 4, 5, 6], EIGHT = [0, 1, 2, 3, 4, 5, 6, 7], TH = 2.0573;   // TH: how far a line on dot X turns from upright to have 3 on each side
const dirOf = A => [cos(A), sin(A)], off = (i, A) => -sin(A) * P[i][0] + cos(A) * P[i][1];   // off > 0: left of a line pointing along A
const sides = (set, o) => [set.filter(j => off(j, o.A) > o.at + 1e-6).length, set.filter(j => off(j, o.A) < o.at - 1e-6).length];
const events = (set, piv, A0, max) => {
  const out = [{ s: 0, piv }]; let s = 0;
  while (s < max) {
    let best = null;
    for (const j of set) { if (j === piv) continue; let d = ((A0 - s - Math.atan2(P[j][1] - P[piv][1], P[j][0] - P[piv][0])) % PI + PI) % PI; if (d < 1e-9) d = PI; if (!best || d < best[0]) best = [d, j]; }
    s += best[0]; piv = best[1]; out.push({ s, piv });
  }
  return out;
};
const W7 = events(SEVEN, MID, PI / 2, 14 * PI), W8 = events(EIGHT, MID, PI / 2, 3 * PI);
const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * eio((t - a) / (b - a)); } return keys[keys.length - 1][1]; };
const lin = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * (t - a) / (b - a); } return keys[keys.length - 1][1]; };
const run = (ev, sw) => { let i = 0; while (i + 1 < ev.length && ev[i + 1].s <= sw + 1e-6) i++; return i; };

// what is on the field at time t: the sail (red), the trial line (white), the side colours and the counts
const makeState = s => {
  const w = (n, x) => s.wt(n, x), s1 = W7[1].s, s5 = Math.min(W7[2].s - .03, s1 + .22), s6 = s1 + TAU;
  const hit = TH + PI * (Math.ceil((s6 - TH) / PI) + 1);   // the next time the sail points the trial line's way (at least half a turn on)
  const keys = [[w(4, 'watch'), 0], [w(4, 'hits') + .3, s1 - .2], [w(5, 'After'), s1 - .2], [w(5, 'switch'), s1], [w(5, 'old'), s1], [w(5, 'same'), s5]];
  const order = [...SEVEN].sort((a, b) => off(b, PI / 2 - TH) - off(a, PI / 2 - TH));   // left to right across the slide
  const slide = (() => { const a = w(8, 'Slide'), b = w(8, 'middle'), k = [[w(8) - .1, order.indexOf(X)]]; k.push([a - .35, order.indexOf(X)], [a, 0]); const d = (b - a) / 7; for (let i = 1; i < 7; i++) k.push([a + d * i - d * .45, i - 1], [a + d * i, i]); k.push([b, 6], [b + .5, order.indexOf(X)]); return k; })();
  return t => {
    const st = { set: t >= w(11, 'even') ? EIGHT : SEVEN, red: null, white: null, tint: null, count: null, tally: null };
    if (t >= w(11) - .08) {
      if (t >= w(11, 'even')) {
        const sw = lin([[w(11, 'same'), 0], [s.u[10].e + .3, TAU]], t), i = run(W8, sw), piv = W8[i].piv, A = PI / 2 - sw;
        st.red = { piv, A }; st.tint = st.red; const m = PI / 2 - (W8[i].s + W8[i + 1].s) / 2; st.count = sides(EIGHT, { A: m, at: off(W8[i].piv, m) });
        st.tally = EIGHT.map(j => W8.filter((q, k) => q.piv === j && q.s <= sw + 1e-6).length);
      }
    } else if (t >= w(10) - .08) {
      const sw = lin([[w(10, 'spins'), hit], [s.u[9].e + .2, hit + 4 * PI]], t), i = run(W7, sw); st.red = { piv: W7[i].piv, A: PI / 2 - sw }; st.tint = st.red; st.count = [3, 3];
      st.tally = SEVEN.map(j => W7.filter(q => q.piv === j && q.s >= hit - 1e-6 && q.s <= sw + 1e-6).length);
    } else if (t >= w(9) - .08) {
      const sw = lin([[w(9), s6], [w(9, 'exact'), hit]], t), i = run(W7, sw + 1e-4); st.red = { piv: W7[i].piv, A: PI / 2 - sw }; st.tint = st.red; st.count = [3, 3];
      st.white = { piv: X, A: PI / 2 - TH };
    } else if (t >= w(8) - .08) {
      const q = track(slide, t), i = Math.floor(q), f = q - i, A = PI / 2 - TH, a = off(order[i], A), b = off(order[Math.min(6, i + 1)], A);
      st.white = { at: a + (b - a) * f, A }; st.tint = st.white; const on = f < .02 || f > .98; const j = order[Math.round(q)];
      if (on) st.white.piv = j; st.count = sides(SEVEN, { A, at: on ? off(j, A) : st.white.at });
    } else if (t >= w(7) - .08) {
      if (t >= w(7, 'Spin') - .3) {
        const sw = track([[w(7, 'Spin') + .2, 0], [w(7, 'swap') + .5, PI], [w(7, 'So'), PI], [w(7, 'angle') + .5, TH]], t), A = PI / 2 - sw;
        st.white = { piv: X, A }; st.tint = st.white; st.count = sides(SEVEN, { A, at: off(X, A) });
      }
    } else if (t >= w(3, 'line')) {
      const sw = t >= w(6) - .05 ? lin([[w(6), s5], [s.u[5].e + .3, s6]], t) : track(keys, t), i = run(W7, sw), A = PI / 2 - sw;
      st.red = { piv: W7[i].piv, A, grow: eo((t - w(3, 'line')) / .5) }; if (t >= w(3, 'side')) { st.tint = st.red; st.count = [3, 3]; }
    }
    return st;
  };
};

const BLUE = '#2f7bff', ORANGE = '#ff8a1f';
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 920) => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };

let STATE = null;
const hud = (g, t, c, S_) => {
  const s = S_.show, on = (n, w) => t >= s.wt(n, w);
  if (!on(2)) {
    box(g, 50, 220, 980, 640, 'rgba(46,18,60,.9)', 36); g.strokeStyle = '#ffb35a'; g.lineWidth = 6; rr(g, 66, 236, 948, 608, 26); g.stroke();
    tx(g, 'IMO 2011 · PROBLEM 2', 540, 318, 72, '#ffd23f', 'Anton'); tx(g, 'THE WINDMILL', 540, 450, 136, '#fff', 'Anton');
    tx(g, 'Can EVERY dot be the pivot,', 540, 620, 66); tx(g, 'again and again, forever?', 540, 710, 66, '#ffb35a');
  } else if (!on(12)) {
    const msg = on(11) ? (on(11, 'even') ? (on(11, 'turn') ? 'EVEN: it needs a FULL turn' : 'EVEN number: 4 and 3') : 'what if the number is even?') : on(10) ? (on(10, 'Every') ? 'EVERY dot gets its turns' : 'it points every way, again and again') : on(9) ? (on(9, 'exact') ? 'it IS that line: your dot is the pivot ✓' : 'the sail is always 3 and 3')
      : on(8) ? (on(8, 'only#2') ? 'only ONE line gives 3 and 3' : 'slide a line, same direction') : on(7) ? (on(7, 'between') ? 'somewhere in between: 3 and 3' : on(7, 'swap') ? 'half a turn: left and right swap' : 'pick ANY dot. Spin a line round it') : on(6) ? 'the count NEVER changes' : on(5) ? (on(5, 'same') ? 'the old pivot joins the SAME side' : 'the pivot changes…') : on(4) ? (on(4, 'Say') ? 'that dot: on the RIGHT' : 'watch the pivot change') : on(3) ? (on(3, 'seven') ? '7 dots' : '') : 'THE TRICK: start in the middle';
    box(g, 60, 188, 960, 96, 'rgba(46,18,60,.92)', 30); tx(g, msg, 540, 239, 56);
    const st = STATE(t);
    if (on(3, 'side')) {
      const cnt = st.count, show = i => cnt && (on(3, i ? 'right' : 'left') || on(4));
      box(g, 60, 296, 440, 108, BLUE, 26); tx(g, 'LEFT ' + (show(0) ? cnt[0] : ''), 280, 353, 68);
      box(g, 580, 296, 440, 108, ORANGE, 26); tx(g, 'RIGHT ' + (show(1) ? cnt[1] : ''), 800, 353, 68);
    }
  }
  box(g, 40, 100, 220, 70, '#ffb35a', 35); tx(g, 'PART 2/2', 150, 137, 40, '#2e123c');
};

export default {
  OL02B: {
    mood: 'dusk', hook: false, nofeat: true, music: 'orch*.55', look: { key: [1.35, 1.0, .72], sky: [.55, .48, .7], bloom: .3 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: '7 dots, 3 each side of the line. After the pivot changes?', a: ['3 and 3', '4 and 2', '2 and 4'], ok: 0 },
    cast: { q: ['s1 h:curtain/blond t:sweater/red l:navy hat:beanie/navy w:1.1', .2, -6.4, 0, { to: 'cam' }] },
    set(s) {
      STATE = makeState(s);
      // the meadow, its two canals, rows of tulips running across
      const r = rng('OL02B'), COL = ['#d8262f', '#ffb81f', '#e8559a', '#6f3fc0', '#f26a12', '#f7e9c8'], L = [];
      for (let j = 0; j < 90; j++) { const z = -15 + j * .27; for (let i = 0; i < 100; i++) { const x = -13.5 + i * .27 + r() * .07; if (abs(x) < 4.1 && z > -3.2 && z < 3.1) continue; if (abs(abs(x) - 4.6) < .7 || (abs(x - .2) < 1.1 && z > -7.6 && z < -5.2)) continue; L.push([.035, .14, .035, '#2a6a2e', x, 0, z], [.12, .12, .12, COL[Math.floor(j / 6) % 6], x, .12, z, r()]); } }
      s.add(B(70, .1, 60, '#3f6f34', 0, -.1, -8), bake(L, { cast: false }), B(7.4, .03, 6.0, '#5f8f4a', 0, 0, -.05), ...N(60, i => B(.06, .03, .02, '#7aa85a', -3.3 + r() * 6.6, .02, -2.8 + r() * 5.4)));
      s.add(...[-1, 1].map(q => G(B(1.3, .03, 40, '#3a6ea8', 0, 0, -8), B(.14, .12, 40, '#8a6a4a', -.72, 0, -8), B(.14, .12, 40, '#8a6a4a', .72, 0, -8), ...N(22, i => B(.5 + r() * .4, .035, .04, '#9fd0f0', -.3 + r() * .6, .002, -20 + i * 1.3))).at(q * 4.6, 0, 0)));
      // the windmill beyond, and a little bridge over one canal
      const sails = G(...[0, 1, 2, 3].map(i => G(B(.16, 3.2, .08, '#3a2418', 0, .1, 0), B(.66, 2.3, .04, '#efe0c0', .38, .85, 0), ...N(8, k => B(.7, .04, .06, '#7a5a38', .38, .9 + k * .31, .02))).rz(i * PI / 2)), S(.26, '#e8b030', 0, 0, .06, 1)).at(0, 4.3, 1.1);
      s.add(G(C(.9, 1.5, 3.9, '#8a3a2c', 0, 0, 0, 8), C(.12, 1.1, 1.0, '#2a2a30', 0, 3.9, 0, 8), R(.66, 1.0, .1, '#f1e9da', 0, 0, 1.4, .04), ...[1.8, 2.8].map(y => R(.32, .38, .06, '#ffdf8a!', 0, y, 1.27 - y * .11, .02)), sails).at(3.0, 0, -11.5));
      s.add(G(...N(9, i => { const u = i / 8 * 2 - 1; return B(.24, .08, 1.0, '#8a5a34', u * .9, .12 + .32 * (1 - u * u), 0); })).at(-4.6, 0, -6));
      // posts, their tallies, and the page's middle
      const posts = P.map(([u, v], i) => {
        const cap = c => G(C(.19, .19, .09, c, 0, .34, 0, 20), C(.1, .1, .02, '#ffffff', 0, .43, 0, 14));
        const plain = cap('#f4efe2'), left = cap(BLUE), right = cap(ORANGE), piv = G(C(.25, .25, .09, '#ffd21f!', 0, .34, 0, 24), C(.11, .11, .02, '#ffffff', 0, .43, 0, 14)), ring = T(.38, .045, '#ffffff!', 0, .08, 0, 30).rx(PI / 2);
        const c = { n: 0 }; const tally = texq(.46, .4, (g, W, H) => { box(g, 0, 0, W, H, '#ffffff', H * .3); tx(g, '×' + c.n, W / 2, H * .54, H * .72, '#2e123c', 'InterX', W * .9); }, 0, .12, .48, 0, { key: () => c.n, glow: 1, res: 240 }).rx(-PI / 2);
        const q = G(C(.06, .08, .36, '#5a3a22', 0, 0, 0, 8), plain, left, right, piv, ring, tally).at(u, .02, -v); s.add(q); return { q, plain, left, right, piv, ring, tally, c };
      });
      const flat = (w, h, str, bg, c, x, z) => { const q = texq(w, h, (g, W, H) => { box(g, 0, 0, W, H, bg, H * .3); tx(g, str, W / 2, H * .54, H * .6, c, 'InterX', W * .9); }, x, .09, z, 0, { glow: 1, res: 240 }).rx(-PI / 2); s.add(q); return q; };
      const cross = G(B(.5, .03, .1, '#ff4a3a!').ry(PI / 4), B(.5, .03, .1, '#ff4a3a!').ry(-PI / 4)).at(.45, .08, -.5); s.add(cross);
      const tagPage = flat(2.5, .48, 'middle of the page', '#ffffff', '#c8202a', .85, -1.02), tagDots = flat(2.5, .48, 'middle of the dots', '#ffd21f', '#2e123c', P[MID][0], -P[MID][1] + .72);
      // the sail (red), the trial line (white), and the colour of each side
      const line = (main, rail) => { const g = G(B(16, .045, .045, rail, 0, -.02, -.085), B(16, .045, .045, rail, 0, -.02, .085), ...N(54, i => B(.05, .03, .19, '#fbf1da', -7.9 + i * .3, -.01, 0)), B(16, .035, .05, main, 0, .01, 0)); s.add(g); return g; };
      const red = line('#ff3a2a!', '#7a1f18'), white = line('#ffffff!', '#46c8e8');
      const tint = G(B(16, .002, 7, BLUE + '@.3', 0, 0, -3.5, { cast: false }), B(16, .002, 7, ORANGE + '@.3', 0, 0, 3.5, { cast: false })); s.add(tint);

      const PITCH = 83 * PI / 180, D_ = 19, Z = 1.15;
      s.cam('top', [0, D_ * sin(PITCH), Z + D_ * cos(PITCH)], [0, 0, Z], 30);
      s.cam('est', [-6.5, 4.4, 8.5], [.6, 1.6, -4.5], 42);
      s.cam('fin', [-2.6, 2.7, 1.8], [.5, 1.35, -7.5], 36);

      return (t) => {
        sails.rotation.z = -t * .4;
        const st = STATE(t), w = (n, x) => s.wt(n, x);
        const L_ = st.tint;
        const place = (g, o) => { g.visible = !!o; if (!o) return; if (o.at !== undefined && o.piv === undefined) g.position.set(-sin(o.A) * o.at, .3, -cos(o.A) * o.at); else g.position.set(P[o.piv][0], .3, -P[o.piv][1]); g.rotation.y = o.A; };
        place(red, st.red); place(white, st.white); if (st.red) red.scale.x = Math.max(.001, st.red.grow ?? 1);
        tint.visible = !!L_; if (L_) { const o = L_; if (o.at !== undefined && o.piv === undefined) tint.position.set(-sin(o.A) * o.at, .06, -cos(o.A) * o.at); else tint.position.set(P[o.piv][0], .06, -P[o.piv][1]); tint.rotation.y = o.A; }
        const pivot = st.red ? st.red.piv : st.white ? st.white.piv : -1;
        const at = L_ ? (L_.at !== undefined && L_.piv === undefined ? L_.at : off(L_.piv, L_.A)) : 0;
        posts.forEach((p, i) => {
          const vis = i < 7 || t >= w(11, 'even'); p.q.visible = vis;
          const isPiv = i === pivot, sd = L_ && !isPiv ? Math.sign(off(i, L_.A) - at) : 0;
          p.piv.visible = isPiv; p.left.visible = !isPiv && sd > 0; p.right.visible = !isPiv && sd < 0; p.plain.visible = !isPiv && !sd;
          const ringMid = i === MID && t >= w(2, 'dots') && t < w(3, 'line');
          const ringNew = i === W7[1].piv && t >= w(4, 'new') && t < w(5, 'switch');
          const ringOld = i === MID && t >= w(5, 'old') && t < w(6) - .08;
          const ringX = i === X && t >= w(7, 'dot') && t < w(10) - .08;
          p.ring.visible = ringMid || ringNew || ringOld || ringX;
          const n = st.tally ? st.tally[i] : 0; p.c.n = n; p.tally.visible = n > 0;
        });
        cross.visible = tagPage.visible = t >= w(2, 'page') - .2 && t < w(3) - .08;
        tagDots.visible = t >= w(2, 'dots') && t < w(3) - .08;
      };
    },
    shots: `
1 cam est | - | #whoosh
2 cam top static | - | #wrong:.5@page ; #ding@dots
3 cam top static | - | #swish@line ; #pop@Three ; #pop@Three#2
4 cam top static | - | #swoop@watch ; #tick@dot
5 cam top static | - | #clack@switch ; #right@same
6 cam top static | - | #roll:.4 ; #ding@forever
7 cam top static | - | #swish@Spin ; #rewind:.5@So ; #ding@side
8 cam top static | - | #slideup@Slide ; #ding@middle
9 cam top static | - | #swoop ; #right@exact
10 cam top static | - | #roll:.5 ; #ding@Every
11 cam top static | - | #pop@even ; #swoop@same
12 cu q static | q:smug+shrug | #gull:.5
13 cam fin static | q:happy+wave | #whoosh
`,
  },
};
