// OL09A: IMO 1972 problem 1, part 1. A street market in the morning: ten price tags hang from the rail of a stall, a brass balance on the counter takes the two groups.
import { K, randSpec } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, Q, rod, setRod, tube, texq, bake, sign, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180);   // a level camera: 240 px on screen = 1 unit at z = 0
const wx = px => (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

const VALS = [13, 22, 37, 41, 56, 64, 72, 85, 90, 98];
const SAID = ['Thirteen', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'ninety#2'];

const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  if (t < s.wt(2) - .06) {
    // the hook, on a giant price tag
    g.save(); g.beginPath(); g.moveTo(60, 330); g.lineTo(540, 215); g.lineTo(1020, 330); g.lineTo(1020, 935); g.lineTo(60, 935); g.closePath(); g.fillStyle = '#fff6dc'; g.fill(); g.strokeStyle = '#8a2a1e'; g.lineWidth = 10; g.stroke(); g.restore();
    g.beginPath(); g.arc(540, 268, 20, 0, TAU); g.fillStyle = '#8a2a1e'; g.fill();
    tx(g, 'IMO 1972 · PROBLEM 1', 540, 372, 70, '#8a2a1e', 'Anton', 880);
    if (!on(1, 'Can')) {
      tx(g, '5,000,000,000,000+', 540, 505, 130, '#1d1408', 'Anton', 880); tx(g, 'ways to pick the numbers', 540, 615, 62, '#1d1408', 'InterX', 880);
      if (on(1, 'works')) { tx(g, 'IT WORKS FOR', 540, 735, 100, '#1a7a3c', 'Anton', 880); tx(g, 'EVERY ONE', 540, 855, 120, '#1a7a3c', 'Anton', 880); }
    } else { tx(g, 'CAN YOU', 540, 565, 180, '#1d1408', 'Anton', 880); tx(g, 'SOLVE IT?', 540, 775, 180, '#c8322b', 'Anton', 880); }
  }
  // the working line, between the tags and the balance
  let line = null, col = '#fff';
  if (on(2, 'ten')) line = 'TEN different numbers';
  if (on(2, 'Anything')) line = on(2, 'ninety') ? 'each one from 10 to 99' : 'each one from 10 …';
  if (on(3, 'two')) line = on(3, 'number') ? 'two groups, no number in both' : 'two groups';
  if (on(3, 'same')) { line = 'two groups, SAME total'; col = '#ffd23f'; }
  if (on(4)) { line = 'let’s try it'; col = '#fff'; }
  if (on(5)) line = 'group 1              group 2';
  if (on(5, 'same')) { line = 'nothing shared, SAME total ✓'; col = '#8dffaa'; }
  if (on(6, 'But')) { line = 'you can’t check them all'; col = '#ffb3a6'; }
  if (on(7, 'Why')) { line = 'WHY must it ALWAYS work?'; col = '#ffd23f'; }
  if (line && !on(8) && !(on(6, 'seems') && !on(7))) { box(g, 90, 605, 900, 84, 'rgba(38,20,14,.9)', 42); tx(g, line, 540, 649, 52, col, 'InterX', 850); }
  if (on(6, 'seems') && !on(7)) {
    box(g, 60, 230, 960, 310, 'rgba(38,20,14,.92)', 36);
    if (on(6, 'five')) { const k = eo(at(6, 'five') / .7), n = Math.round(5720645481903 * k); tx(g, n.toLocaleString('en-GB'), 540, 340, 128, '#ffd23f', 'Anton', 880); tx(g, 'ways to pick your ten', 540, 455, 56, '#fff'); }
    else tx(g, 'it seems to work every time…', 540, 385, 60, '#fff', 'InterX', 880);
  }
  const e = at(8);
  if (e >= 0) {
    g.fillStyle = `rgba(30,12,8,${.82 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 480); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'the proof,', 540, 690, 80, '#fff'); tx(g, 'without checking one', 540, 790, 68, '#fff', 'InterX', 900);
    if (on(8, 'Follow')) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 970); g.scale(p, p); box(g, -300, -80, 600, 160, '#2f5bff', 80); tx(g, '+  Follow', 0, 6, 90, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1110, 52, '#fff'); }
  }
  pill(g, 'PART 1/2', 150, 135, 40, '#ffd23f', '#1d1408');
};

// a price tag: a pointed card with a hole, drawn flat so the number stays sharp
const tagFace = (val, state) => (g, W, H) => {
  const st = state();
  g.beginPath(); g.moveTo(4, H * .28); g.lineTo(W / 2, 4); g.lineTo(W - 4, H * .28); g.lineTo(W - 4, H - 4); g.lineTo(4, H - 4); g.closePath();
  g.fillStyle = st.lit ? '#ffd23f' : '#fff6dc'; g.fill(); g.strokeStyle = '#8a2a1e'; g.lineWidth = H * .06; g.stroke();
  g.beginPath(); g.arc(W / 2, H * .2, H * .065, 0, TAU); g.fillStyle = '#8a2a1e'; g.fill();
  tx(g, st.known ? String(val) : '?', W / 2, H * .66, H * .6, st.known ? '#1d1408' : '#b59a78', 'Anton', W * .9);
};

export default {
  OL09A: {
    mood: 'day', hook: false, noend: true, music: 'quirky*.5', apron: false, hud, look: { bgt: [.55, .74, .95], bgb: [.99, .9, .74], vig: .35 },
    cast: {},
    set(s) {
      const r = rng('OL09A');
      // the street: cobbles, and a terrace of shop fronts behind
      s.add(B(40, .1, 22, '#8f8478', 0, -.12, 3), bake(N(520, i => [.62, .05, .4, ['#a89c8e', '#9b9084', '#b3a797'][Math.floor(r() * 3)], -9.5 + (i % 26) * .74 + (Math.floor(i / 26) % 2) * .37, -.03, -4 + Math.floor(i / 26) * .5])));
      const L = [];
      for (let k = 0; k < 9; k++) {
        const x = -16 + k * 4, c = ['#c96f4a', '#e3c58a', '#8fa9a0', '#b5564a', '#d9b36a', '#7f95b0'][k % 6], h = 6.2 + (k % 3) * .9;
        L.push([3.9, h, .4, c, x, 0, -6], [4.0, .18, .6, shade(c, .7), x, h, -5.95], [3.3, .5, .5, shade(c, .6), x, 2.35, -5.75]);
        for (let j = 0; j < 3; j++) for (const q of [-1.1, 0, 1.1]) L.push([.66, .9, .1, '#3d5266', x + q, 3.3 + j * 1.45, -5.78], [.76, .1, .14, '#f4ead2', x + q, 3.22 + j * 1.45, -5.74]);
        L.push([2.6, 1.9, .1, '#2f3f4a', x - .3, 0, -5.78], [.8, 2.0, .12, shade(c, .55), x + 1.35, 0, -5.77]);
      }
      s.add(bake(L));
      for (const [x, txt] of [[-8, 'BAKER'], [-4, 'TEAS'], [4, 'BOOKS'], [8, 'FLOWERS']]) s.add(sign(txt, 2.4, .42, { bg: '#f4ead2', c: '#5a2418', font: 'Serif' }, x, 2.6, -5.45));
      s.add(...N(3, j => G(tube([[-12, 5.6 - j * .1, -4.6 - j * .2], [0, 4.9, -4.6], [12, 5.6, -4.6]], .012, '#4a3a30'), ...N(34, i => { const x = -11 + i * .66; return K.poly([[-.13, 0], [.13, 0], [0, -.28]], .02, ['#e0383e', '#ffd23f', '#3fa66a', '#4a7fd0'][(i + j) % 4], x, 4.9 + .7 * (x / 12) ** 2 - j * .1 * abs(x / 12), -4.6 - j * .2 * abs(x / 12)); })).at(0, j * .55, 0)));

      // the stall: posts, a scalloped awning, a rail, a counter and crates of fruit
      const AW = wy(150);
      s.add(...[-1, 1].map(q => C(.055, .065, AW + .1, '#6b4320', q * 2.42, 0, -.35, 8)));
      s.add(...N(11, i => { const x = -2.6 + i * .52, c = i % 2 ? '#f4f1ec' : '#c8322b'; return G(B(.52, .06, 1.3, c, 0, AW + .28, -.35).rx(.3), D(.26, c, 0, AW + .06, .27, 16)).at(x, 0, 0); }));
      // a canvas back cloth, so the tags and the brass stand out
      s.add(B(4.8, AW + .1 - wy(1130), .04, '#27483f', 0, wy(1130), -.75), ...N(9, i => B(.025, AW + .1 - wy(1130), .02, '#31584d', -2.2 + i * .55, wy(1130), -.72)));
      s.add(rod([-2.42, wy(285), -.08], [2.42, wy(285), -.08], .035, '#b8934a'));
      s.add(B(4.9, .16, 1.15, '#a5744a', 0, wy(1130) - .16, -.15), B(4.7, wy(1130) - .16, .12, '#7a5030', 0, 0, .3), ...N(12, i => B(.02, wy(1130) - .2, .03, '#5a3a22', -2.2 + i * .4, 0, .37)));
      const fruit = (x, z, c) => G(R(1.05, .42, .6, '#b98a55', 0, 0, 0, .03), B(1.09, .07, .64, '#8a6238', 0, .3, 0), ...N(17, i => S(.11, shade(c, .9 + r() * .2), -.4 + (i % 6) * .16 + (i > 11 ? .08 : 0), .45 + (i > 11 ? .12 : 0), -.14 + Math.floor(i / 6) % 2 * .24 + (i > 11 ? .1 : 0), 1))).at(x, 0, z);
      s.add(fruit(-1.65, .75, '#d9402e'), fruit(0, .9, '#f09a22'), fruit(1.65, .75, '#7cae3a'));
      s.add(sign('TEN FOR A QUESTION', 2.2, .36, { bg: '#2a3a30', c: '#fff6dc', font: 'Marker' }, 0, .98, .5));
      // the neighbours' stalls
      for (const [x, c] of [[-4.55, '#2f7d5a'], [4.55, '#2f5ba0']]) s.add(G(...[-1, 1].map(q => C(.05, .06, 4.4, '#6b4320', q * 1.7, 0, 0, 8)), ...N(7, i => B(.5, .06, 1.2, i % 2 ? '#f4f1ec' : c, -1.5 + i * .5, 4.45, .1).rx(.3)), B(3.6, 1.4, .8, '#8a5c38', 0, 0, 0), ...N(30, i => S(.13, ['#d9402e', '#f09a22', '#7cae3a', '#8a4a9a'][(i / 8 | 0) % 4], -1.5 + (i % 10) * .33, 1.5 + (i / 10 | 0) * .06, -.2 + (i / 10 | 0) * .22, 1))).at(x, 0, -1.2));
      // shoppers, strolling well behind the stall
      const folk = [[-7, -3.1, 1], [-2.6, -3.6, -1], [3.4, -3.2, 1], [8, -3.7, -1], [-10, -3.9, 1]].map(([x, z, d], i) => { const b = s.extra(randSpec(rng('OL09A' + i)), x, z, d * 90, { sc: .92, act: 'walk' }); b.x0 = x; b.d = d; return b; });

      // ---- the balance
      const PY = wy(765), LEN = 1.14, DROP = .93, sc = G(); s.add(sc);
      s.add(C(.34, .42, .1, '#8a6a2a', 0, wy(1130), -.12, 24), C(.045, .06, PY - wy(1130), '#d9a84e', 0, wy(1130), -.12, 12), S(.09, '#f0c860', 0, PY + .05, -.02, 2));
      const beam = G(B(LEN * 2 + .1, .07, .07, '#d9a84e', 0, -.035, 0), ...[-1, 1].map(q => S(.065, '#f0c860', q * LEN, 0, 0, 1)), K.poly([[-.05, 0], [.05, 0], [0, .32]], .03, '#8a2a1e', 0, .02, .05)).at(0, PY, -.06); sc.add(beam);
      const pans = [-1, 1].map(q => { const plate = G(C(.6, .52, .06, '#c9a050', 0, -.06, 0, 28), T(.59, .022, '#f0c860', 0, 0, 0, 30).rx(PI / 2)); const ch = [-1, 1].map(() => rod([0, 0, 0], [0, 1, 0], .012, '#e8c878')); s.add(plate, ...ch); return { q, plate, ch }; });
      // totals on cards under each pan
      const sumText = side => t => side < 0 ? (t >= s.wt(5, 'eighty') ? '13 + 72 = 85' : t >= s.wt(5, 'seventy') ? '13 + 72' : t >= s.wt(5, 'Thirteen') ? '13' : '') : (t >= s.wt(5, 'eighty#2') + .55 ? '85' : '');
      const cards = [-1, 1].map(side => { const f = sumText(side); let now = 0; const q = texq(1.24, .3, (g, W, H) => { box(g, 3, 3, W - 6, H - 6, '#2a3a30', H * .25); tx(g, f(now), W / 2, H * .53, H * .62, '#fff6dc', 'InterX', W * .9); }, 0, 0, 0, 0, { glow: 1, res: 260, cut: true, key: t => f(now = t) }); s.add(q); return { q, f }; });

      // ---- the ten tags and where each one goes
      const rail = i => [wx(140 + (i % 5) * 200), wy(i < 5 ? 385 : 517)];
      const panPos = (side, k, tl) => { const a = tl, ex = side * LEN * cos(a), ey = PY + side * LEN * sin(a); return [ex + (k % 2 ? .29 : -.29), ey - DROP + .23 + Math.floor(k / 2) * .38]; };
      const W3 = s.wt(3, 'two'), moves = VALS.map(() => []);
      // line 3: five blank tags show what two groups look like, then go back
      [[1, -1, 0], [6, -1, 1], [2, 1, 0], [8, 1, 1]].forEach(([i, side, k], j) => moves[i].push([W3 + j * .16, side, k], [s.wt(4) - .1, 0, 0]));
      moves[0].push([s.wt(5, 'Thirteen'), -1, 0]); moves[6].push([s.wt(5, 'seventy'), -1, 1]); moves[7].push([s.wt(5, 'eighty#2'), 1, 0]);
      const DUR = .6;
      const tiltAt = t => {   // the heavier pan goes down, eased after each tag lands
        const ev = [[W3 + .75, 0], [s.wt(5, 'Thirteen') + DUR, .08], [s.wt(5, 'seventy') + DUR, .11], [s.wt(5, 'eighty#2') + DUR, 0]];
        let v = 0, prev = 0; for (const [at, to] of ev) { if (t < at) break; v = lerp(prev, to, back(cl((t - at) / .45))); prev = to; } return v; };
      const tags = VALS.map((val, i) => {
        let now = 0; const st = () => ({ known: now >= s.wt(4, SAID[i]), lit: (now >= s.wt(2, 'ten') + i * .09 && now < s.wt(3)) || (now >= s.wt(5, 'eighty') && now < s.wt(5, 'eighty#2') && i === 7) || (now >= s.wt(5, 'total') && [0, 6, 7].includes(i) && now < s.wt(6)) });
        const face = texq(.7, .5, tagFace(val, st), 0, 0, 0, 0, { glow: 1, res: 260, cut: true, key: t => { now = t; const q = st(); return `${q.known}${q.lit}`; } });
        const str = rod([0, 0, 0], [0, 1, 0], .006, '#f4ead2'); const g = G(face); s.add(g, str); return { g, str };
      });

      s.cam('open', [-4.2, 4.6, 16.5], [0, 3.0, 0], 33);
      s.cam('bd', [0, Y0, DIST], [0, Y0, 0], 30);
      s.cam('far', [0, 4.6, 22], [0, 3.6, 0], 30);

      return (t) => {
        folk.forEach(b => { b.position.x = b.x0 + b.d * t * .12; });
        const tl = tiltAt(t); beam.rotation.z = tl;
        for (const p of pans) {
          const ex = p.q * LEN * cos(tl), ey = PY + p.q * LEN * sin(tl); p.plate.position.set(ex, ey - DROP, -.02);
          p.ch.forEach((m, j) => setRod(m, [ex, ey, -.05], [ex + (j ? .56 : -.56), ey - DROP, -.02]));
        }
        cards.forEach((cd, i) => { const p = pans[i].plate.position; cd.q.visible = !!cd.f(t); cd.q.position.set(p.x, p.y - .27, .5); });
        const nQ = t >= s.wt(2, 'ten') ? 10 : 0;
        tags.forEach((tg, i) => {
          let from = [0, 0, 0], to = [0, 0, 0], u = 1;
          for (const m of moves[i]) { if (t < m[0]) break; from = to; to = [m[1], m[2], 0]; u = cl((t - m[0]) / DUR); }
          const P = d => d[0] === 0 ? [...rail(i), 0] : [...panPos(d[0], d[1], tl), .12];
          const a = P(from), b = P(to), k = eio(u);
          const x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k) + sin(PI * u) * .35, z = lerp(a[2], b[2], k) + sin(PI * u) * .3;
          tg.g.position.set(x, y, z); tg.g.rotation.z = to[0] === 0 && u >= 1 ? .03 * sin(t * 1.4 + i) : 0;
          const inPan = to[0] !== 0; tg.g.scale.setScalar(lerp(from[0] ? .82 : 1, inPan ? .82 : 1, k) * (t >= s.wt(2, 'ten') + i * .09 ? 1 : .001));
          const hung = to[0] === 0 && u >= 1 && i < nQ; tg.str.visible = hung && t >= s.wt(2, 'ten') + i * .09; if (tg.str.visible) setRod(tg.str, [x, i < 5 ? wy(285) : y + .5, -.06], [x, y + .2, -.01]);
          if (i >= 5) tg.str.visible = false;
        });
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@works
.@Can cam open d.9 static | - | #ding
2 cam bd static | - | #pop@ten ; #pop@ninety
3 cam bd static | - | #swish@two ; #ding@same
4 cam bd static | - | #clack@Thirteen ; #clack@twenty ; #clack@thirty ; #clack@forty ; #clack@fifty ; #clack@sixty ; #clack@seventy ; #clack@eighty ; #clack@ninety ; #clack@ninety#2
5 cam bd static | - | #swish@Thirteen ; #swish@seventy ; #swish@eighty#2 ; #right@total
6 cam far static | - | #count@five
7 cam bd static | - | #tick ; #ding@always
8 cam far | - | #whoosh ; #ding@Follow
`,
  },
};
