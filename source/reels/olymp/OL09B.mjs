// OL09B: IMO 1972 problem 1, part 2. The covered market at closing time: a counting bench, a long measure, a wall of pigeonholes and the weighmaster's iron balance.
import { K, randSpec } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, Q, rod, setRod, tube, texq, bake, sign, poly, N, rng, rr, fit, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, shade } = K;

const Y0 = 3.2, DIST = 4 / Math.tan(15 * PI / 180);   // a level camera: 240 px on screen = 1 unit at z = 0
const X = [0, 9, 18, 27, 36];                           // the five pitches along the hall
const wx = (px, o = 0) => o + (px - 540) / 240, wy = py => Y0 + (960 - py) / 240;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 940, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.2; box(g, x - w / 2, y - size * .8, w, size * 1.6, bg, size * .8); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };

// ---- the ledger: every result is written here once and stays
const hud = (g, t, c, S_) => {
  const s = S_.show, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  if (t < s.wt(2) - .06) {
    box(g, 50, 235, 980, 720, 'rgba(12,16,24,.93)', 36); g.strokeStyle = '#d9a84e'; g.lineWidth = 7; rr(g, 68, 253, 944, 684, 24); g.stroke();
    tx(g, 'IMO 1972 · PROBLEM 1', 540, 335, 70, '#ffd23f', 'Anton', 880);
    tx(g, 'NO CHECKING.', 540, 470, 135, '#fff', 'Anton', 880); tx(g, 'JUST COUNTING.', 540, 615, 135, '#fff', 'Anton', 880);
    if (on(1, 'Any')) { tx(g, 'ten two-digit numbers:', 540, 750, 56, '#cfe0ff'); tx(g, 'why are there always two groups', 540, 825, 52, '#fff'); tx(g, 'with the same total?', 540, 892, 52, '#fff'); }
  } else if (!on(11)) {
    const rows = [];
    if (on(2, 'count')) rows.push([on(2, 'thousand') ? 'groups:  2¹⁰ = 1,024' : on(2, 'ten#2') ? 'groups:  2¹⁰' : 'groups:  …', '#fff']);
    if (on(3, 'thousand')) rows[0] = ['groups:  1,024 − 1 = 1,023', '#fff'];
    if (on(4, 'count')) rows.push([on(5, 'nine') ? 'totals: 10 to 945, at most 936' : on(4, 'ten') ? 'totals:  10  to  945' : on(4, 'Nine') ? 'totals:  …  to  945' : 'totals:  …', '#8fd0ff']);
    if (on(6, 'So')) rows.push(['1,023 > 936:  two SAME totals', '#ffd23f']);
    if (on(8, 'equal')) rows.push(['take out shared: still equal ✓', '#8dffaa']);
    if (on(9, 'zero')) rows.push(['neither group is empty ✓', '#8dffaa']);
    if (rows.length) { box(g, 45, 215, 990, 26 + rows.length * 60, 'rgba(12,16,24,.92)', 26); rows.forEach((r, i) => tx(g, r[0], 540, 258 + i * 60, 46, r[1], 'InterX', 930)); }
  }
  pill(g, 'PART 2/2', 150, 135, 40, '#ffd23f', '#1d1408');
};

const tagFace = (label, state) => (g, W, H) => {
  const st = state();
  g.beginPath(); g.moveTo(4, H * .26); g.lineTo(W / 2, 4); g.lineTo(W - 4, H * .26); g.lineTo(W - 4, H - 4); g.lineTo(4, H - 4); g.closePath();
  g.fillStyle = st === 'lit' ? '#ffd23f' : st === 'in' ? '#8dffaa' : st === 'shared' ? '#ff9a3c' : st === 'out' ? '#8f897c' : '#fff6dc'; g.fill(); g.strokeStyle = '#6a2418'; g.lineWidth = H * .06; g.stroke();
  g.beginPath(); g.arc(W / 2, H * .18, H * .06, 0, TAU); g.fillStyle = '#6a2418'; g.fill();
  tx(g, label, W / 2, H * .63, H * .58, '#1d1408', 'Anton', W * .9);
};

const pigeonMesh = () => {
  const body = '#8d97ad', wing = '#6c7690';
  const w = [-1, 1].map(q => { const m = G(S(.13, wing, 0, 0, 0, 1).sc(.3, .55, 1.15), B(.03, .02, .2, '#3c4256', q * .035, -.02, -.02)); m.position.set(q * .13, .02, -.03); m.q = q; return m; });
  const g = G(S(.17, body, 0, 0, 0, 2).sc(.9, .85, 1.25), ...w,
    G(S(.095, '#7b86a0', 0, 0, 0, 2), S(.082, '#3f9a80', 0, -.055, -.015, 1), ...[-1, 1].map(q => S(.022, '#ff8a2a!', q * .066, .025, .055, 1)), poly([[-.028, 0], [.028, 0], [0, -.04]], .09, '#e8b04a', 0, -.005, .11)).at(0, .15, .15),
    poly([[-.05, 0], [.05, 0], [.11, -.19], [-.11, -.19]], .03, '#4a5068', 0, .01, -.19).rx(1.25),
    ...[-1, 1].map(q => rod([q * .055, -.12, .02], [q * .06, -.23, .03], .016, '#d9605a')));
  g.wings = w; return g;
};

export default {
  OL09B: {
    mood: 'nightin', hook: false, nofeat: true, music: 'heist*.45', apron: false, hud,
    look: { key: [1.3, 1.08, .85], sky: [.45, .42, .55], bgt: [.07, .07, .14], bgb: [.2, .13, .16], bloom: .35, vig: .42 },
    end: { mode: 'puzzle', who: 'q', arm: ['shrug'] }, stk: { q: 'Ten numbers. How many non-empty groups can you pick?', a: ['1,023', '100', '936'], ok: 0 },
    cast: { q: ['s2 h:crop/ginger t:shirt/white l:char hat:cap/brown mo:ginger w:1.2', 36, .2, 0, { to: 'cam' }] },
    set(s) {
      const r = rng('OL09B');
      // the hall: flagstones, a brick wall with tall dusk windows, iron columns, lanterns
      s.add(B(62, .1, 16, '#4a4440', 18, -.12, 2), bake(N(560, i => [.9, .04, .7, ['#57504a', '#635b53', '#504942'][Math.floor(r() * 3)], -9 + (i % 62) * .94 - .02, -.03, -2 + Math.floor(i / 62) * .76])));
      const L = [];
      for (let j = 0; j < 30; j++) for (let x = -10 + (j % 2) * .4; x < 47; x += .82) L.push([.78, .27, .2, ['#6e3a30', '#7a4234', '#62342c'][Math.floor(r() * 3)], x, j * .3, -2.6]);
      s.add(bake(L));
      for (let k = 0; k < 11; k++) {
        const x = -4.5 + k * 4.5;
        s.add(C(.09, .11, 7.6, '#2c4a44', x, 0, -1.8, 10), C(.17, .2, .25, '#2c4a44', x, 0, -1.8, 10), T(2.25, .06, '#2c4a44', x + 2.25, 5.4, -1.85, 24, {}, PI),
          G(rod([0, .5, 0], [0, 1.9, 0], .008, '#1b1626'), C(.05, .2, .12, '#2c4a44', 0, .42, 0, 12), S(.11, '#ffd98a!', 0, .34, 0, 2), S(.3, '#ffcf70+@.16', 0, .34, 0, 2)).at(x, 6.0, -1.3));
      }
      for (const x of [-4.5, 4.5, 13.5, 22.5, 31.5, 40.5]) s.add(G(B(1.6, 2.6, .1, '#8a5a7a!', 0, 0, 0), D(.8, '#8a5a7a!', 0, 2.6, .06, 24), B(.06, 3.4, .06, '#2a1c1a', 0, 0, .1), B(1.6, .06, .06, '#2a1c1a', 0, 1.3, .1), B(1.6, .06, .06, '#2a1c1a', 0, 2.6, .1)).at(x, 1.8, -2.5));
      const crates = (x, z, n) => N(n, i => G(R(.62, .42, .5, i % 2 ? '#9a7040' : '#8a6236', 0, 0, 0, .02), B(.66, .05, .54, '#6a4a28', 0, .3, 0)).at(x + (i % 2) * .66 + (i > 1 ? .3 : 0), i > 1 ? .43 : 0, z));
      s.add(...X.flatMap((x, i) => [...crates(x - 3.6, -.9, 3), ...crates(x + 2.9, -1.0, i % 2 ? 2 : 3)]));

      const starts = s.u.flatMap(u => u.w.map(w => w[0])), words = t => starts.reduce((n, x) => n + (x <= t), 0);
      const card = (w, h, draw, x, y, z, key = words, res = 260) => { let now = 0; const q = texq(w, h, (g, W, H) => draw(g, W, H, now), x, y, z, 0, { glow: 1, res, cut: true, key: t => { now = t; return key(t); } }); s.add(q); return q; };
      const tag = (label, w, h, state, x, y, z) => card(w, h, (g, W, H, now) => tagFace(label, () => state(now))(g, W, H), x, y, z, t => state(t));
      const T_ = (n, w) => s.wt(n, w);

      // ---- pitch 0: ten tags on a counting bench, each one in or out
      s.add(B(4.5, .14, .9, '#8a5c38', X[0], wy(1140) - .14, -.1), ...[-2.05, 2.05].map(x => B(.16, wy(1140) - .14, .7, '#5a3a22', X[0] + x, 0, -.1)), B(4.5, .1, .5, '#8a5c38', X[0], wy(860), -.35), ...[-2.15, 2.15].map(x => B(.12, wy(860) - wy(1140), .4, '#5a3a22', X[0] + x, wy(1140), -.35)));
      const pattern = (k, i) => ((k * 397 + 113) % 1024 >> i) & 1;
      N(10, i => {
        const px = 140 + (i % 5) * 200, py = i < 5 ? 710 : 950;
        const state = t => {
          if (t >= T_(3, 'empty')) return 'out';
          if (t >= T_(2, 'two') && t < T_(2, 'thousand')) return pattern(Math.floor((t - T_(2, 'two')) / .22), i) ? 'in' : 'out';
          if (t >= T_(2, 'thousand')) return 'plain';
          if (i === 0 && t >= T_(2, 'either')) return 'in';
          if (i === 1 && t >= T_(2, 'out')) return 'out';
          return 'plain';
        };
        const g = tag('?', .68, .56, state, wx(px, X[0]), wy(py), 0);
        const word = card(.68, .24, (gg, W, H, now) => { const st = state(now), two = now >= T_(2, 'two') + i * .12; const str = st === 'in' ? 'IN' : st === 'out' ? 'OUT' : two ? '× 2' : ''; if (!str) return; box(gg, W * .12, 2, W * .76, H - 4, st === 'in' ? '#1f8a4c' : st === 'out' ? '#4a4650' : '#ffd23f', H * .4); tx(gg, str, W / 2, H * .54, H * .66, str.startsWith('×') ? '#1d1408' : '#fff'); }, wx(px, X[0]), wy(py + 98), .05, t => state(t) + (t >= T_(2, 'two') + i * .12));
        s.prop('b' + i, g);
      });
      const empty = card(3.4, .42, (g, W, H, now) => { box(g, 3, 3, W - 6, H - 6, '#ffd23f', H * .3); tx(g, 'all ten OUT = empty group:  − 1', W / 2, H * .54, H * .5, '#1d1408', 'InterX', W * .94); }, X[0], wy(570), .1);

      // ---- pitch 1: a long measure from the smallest total to the biggest
      const MY = wy(920);
      s.add(B(4.1, .3, .1, '#e8c060', X[1], MY - .15, -.08), ...N(41, i => B(.014, i % 5 ? .1 : .18, .02, '#3a2a10', X[1] - 2 + i * .1, MY - .14, -.02)), ...[-2.1, 2.1].map(x => G(B(.12, MY + .25, .16, '#5a3a22', 0, 0, -.1), S(.1, '#d9a84e', 0, MY + .3, -.05)).at(X[1] + x, 0, 0)));
      const small = tag('10', .56, .48, () => 'lit', X[1] - 1.62, wy(775), 0);
      const smallSum = card(1.0, .34, (g, W, H) => { box(g, 3, 3, W - 6, H - 6, '#12351f', H * .3); tx(g, '= 10', W / 2, H * .54, H * .66); }, X[1] - 1.62, wy(1030), .08);
      const big = N(10, i => tag(String(90 + i), .4, .34, () => 'lit', X[1] + .12 + (i % 5) * .43, wy(i < 5 ? 690 : 785), 0));
      const bigSum = card(1.5, .34, (g, W, H, now) => { box(g, 3, 3, W - 6, H - 6, '#12351f', H * .3); tx(g, now >= T_(4, 'Nine') ? '= 945' : '90 + … + 99', W / 2, H * .54, H * .66, '#fff', 'InterX', W * .9); }, X[1] + 1.26, wy(1030), .08);
      const range = card(4.1, .5, (g, W, H) => { g.strokeStyle = '#8fd0ff'; g.lineWidth = H * .08; g.beginPath(); g.moveTo(W * .02, 2); g.lineTo(W * .02, H * .3); g.lineTo(W * .98, H * .3); g.lineTo(W * .98, 2); g.stroke(); box(g, W * .14, H * .4, W * .72, H * .58, '#8fd0ff', H * .25); tx(g, 'at most 936 different totals', W / 2, H * .7, H * .4, '#10162e', 'InterX', W * .68); }, X[1], wy(1140), .1);

      // ---- pitch 2: nine pigeonholes, ten pigeons
      const HX = i => wx(300 + (i % 3) * 240, X[2]), HY = i => wy(720 + Math.floor(i / 3) * 170);
      s.add(B(3.1, 2.2, .1, '#2a1a12', X[2], wy(1145), -.55), ...N(4, j => B(3.2, .08, .6, '#9a6a3a', X[2], wy(1145) + j * 170 / 240 - .04, -.25)), ...N(4, j => B(.08, 2.14, .6, '#9a6a3a', X[2] - 1.5 + j, wy(1145), -.25)));
      s.add(rod([X[2] - 2.0, wy(585) - .24, -.1], [X[2] + 2.0, wy(585) - .24, -.1], .04, '#8a6238'));
      s.add(sign('holes = totals      pigeons = groups', 3.1, .28, { bg: '#f2e6c8', c: '#231708', font: 'InterX' }, X[2], wy(1185), .1));
      const birds = N(10, i => { const b = pigeonMesh(); s.add(b); return b; });
      const two = card(1.9, .32, (g, W, H) => { box(g, 3, 3, W - 6, H - 6, '#ffd23f', H * .3); tx(g, 'TWO in one hole', W / 2, H * .54, H * .66, '#1d1408', 'InterX', W * .9); }, X[2], wy(635), .45);
      const glow = G(...[[0, .33, 1.0, .06], [0, -.37, 1.0, .06], [-.48, -.37, .06, .76], [.48, -.37, .06, .76]].map(([x, y, w, h]) => B(w, h, .05, '#ffd23f!', x, y, 0))).at(HX(4), HY(4), .09); s.add(glow);

      // ---- pitch 3: the weighmaster's iron balance
      const O = X[3], PY = wy(690), LEN = 1.15, DROP = .9;
      s.add(B(4.6, .16, 1.0, '#4a4650', O, wy(1130) - .16, -.15), B(4.3, wy(1130) - .16, .5, '#5a3a22', O, 0, -.2), B(.5, .12, .5, '#2a2830', O, wy(1130), -.15), C(.06, .09, PY - wy(1130), '#3a3844', O, wy(1130), -.15, 12), S(.12, '#d9a84e', O, PY + .06, -.02, 2));
      s.add(B(4.5, 3.0, .06, '#1f2c3c', O, wy(1130), -.8));
      const beam = G(B(LEN * 2 + .12, .09, .09, '#8a8896', 0, -.045, 0), ...[-1, 1].map(q => S(.075, '#d9a84e', q * LEN, 0, 0, 1))).at(O, PY, -.08); s.add(beam);
      const pans = [-1, 1].map(q => { const plate = G(C(.68, .62, .08, '#6c6a78', 0, -.08, 0, 6), T(.66, .025, '#d9a84e', 0, 0, 0, 30).rx(PI / 2)); const ch = [-1, 1].map(() => rod([0, 0, 0], [0, 1, 0], .016, '#b0aebc')); s.add(plate, ...ch); return { q, plate, ch }; });
      // left {13, 22, 72}, right {22, 85}: both 107
      const ITEMS = [[13, -1, -.42], [22, -1, 0], [72, -1, .42], [22, 1, -.25], [85, 1, .25]];
      const weighTags = ITEMS.map(([v, side, dx]) => {
        const state = t => v === 22 && t >= T_(7, 'share') ? 'shared' : 'plain';
        return { v, side, dx, g: tag(String(v), .4, .42, state, 0, 0, .15) };
      });
      const sumOf = side => t => {
        if (t >= T_(9, 'Neither') && t < T_(10)) return side < 0 ? '0' : '85';
        if (t >= T_(8, 'drop') + .3) return '13 + 72 = 85';
        return side < 0 ? '13+22+72 = 107' : '22 + 85 = 107';
      };
      const sums = [-1, 1].map(side => card(1.55, .34, (g, W, H, now) => { box(g, 3, 3, W - 6, H - 6, '#12351f', H * .3); const v = side > 0 && now >= T_(8, 'drop') + .3 && !(now >= T_(9, 'Neither') && now < T_(10)) ? '85' : sumOf(side)(now); tx(g, v, W / 2, H * .54, H * .6, '#fff', 'InterX', W * .92); }, 0, 0, .5));
      const note = card(4.2, .42, (g, W, H, now) => {
        const on = (n, w) => now >= T_(n, w);
        const str = on(10) ? 'it ALWAYS works ✓' : on(9, 'every') ? 'but every number is at least 10  ✗' : on(9, 'zero') ? 'the other side would be 0 too' : on(9, 'Neither') ? 'what if one side were empty?' : on(8, 'And') ? 'no number is in both ✓' : on(7, 'Take') ? 'take the shared ones out of BOTH' : on(7, 'share') ? 'what if they share a number?' : 'for example';
        box(g, 3, 3, W - 6, H - 6, on(10) ? '#1f8a4c' : on(9, 'every') ? '#b3261e' : '#f2e6c8', H * .35); tx(g, str, W / 2, H * .54, H * .56, on(10) || on(9, 'every') ? '#fff' : '#231708', 'InterX', W * .93);
      }, O, wy(595), .1);

      // ---- pitch 4: the stallholder who has a comment
      s.add(G(R(1.5, .85, .7, '#8a6236', 0, 0, 0, .03), B(1.6, .08, .8, '#a5744a', 0, .85, 0)).at(X[4] - 1.4, 0, .3), ...crates(X[4] + .7, -.2, 4));
      s.add(sign('POTATOES  £1', .9, .3, { bg: '#2a3a30', c: '#fff6dc', font: 'Marker' }, X[4] - 1.4, 1.35, .7));
      const logo = G(sign('simplytk.com', 2.3, .46, { bg: '#2f5bff', c: '#fff', font: 'Bricolage' })).at(X[4], 3.0, -.8); s.add(logo);
      const pets = N(3, i => { const b = pigeonMesh(); b.position.set(X[4] + [-.75, 1.1, -1.55][i], [.23, .23, 1.16][i], [.9, .6, .4][i]); b.rotation.y = [.7, -.9, .3][i]; s.add(b); return b; });

      X.forEach((x, i) => s.cam('st' + i, [x, Y0, DIST], [x, Y0, 0], 30));
      s.cam('open', [-3.2, 4.4, 15.5], [.4, 3.0, 0], 34);
      s.cam('fin', [36, 2.3, 9.5], [36, 1.9, 0], 32);

      return (t) => {
        empty.visible = t >= T_(3, 'empty');
        // the measure
        const bk = t - T_(4, 'ninety');
        big.forEach((m, i) => { const u = bk - i * .09; m.visible = u >= 0; m.scale.setScalar(u >= 0 ? Math.max(.01, back(u / .25)) : .01); });
        bigSum.visible = bk >= 0; small.visible = smallSum.visible = t >= T_(4, 'smallest'); range.visible = t >= T_(5, 'nine');
        // the pigeons: they wait on the perch, then walk off it into the holes one by one
        const t0 = T_(6, 'So'), t1 = T_(6, 'holes') - .5;
        birds.forEach((b, i) => {
          const go = i < 9 ? t0 + (t1 - t0 - .5) * i / 9 : t1, u = cl((t - go) / .55), k = eio(u), hole = i < 9 ? i : 4;
          const a = [wx(120 + i * 93, X[2]), wy(585), 0], z = [HX(hole) + (i === 4 ? -.2 : i === 9 ? .2 : 0), HY(hole) - .1, i === 9 ? .12 : -.02];
          b.position.set(lerp(a[0], z[0], k), lerp(a[1], z[1], k) + .3 * sin(PI * u), lerp(a[2], z[2], k) + .5 * sin(PI * u));
          const flap = u > 0 && u < 1 ? sin(t * 38) * .9 : 0; b.wings.forEach(w => w.rotation.z = w.q * flap);
          b.rotation.y = u > 0 && u < 1 ? Math.atan2(z[0] - a[0], .8) : (i % 2 ? .35 : -.35);
          b.scale.setScalar(1.05 * (u >= 1 ? 1 + .015 * sin(t * 4 + i) : 1));
        });
        glow.visible = two.visible = t >= t1 + .55;
        // the balance
        const gone = t >= T_(9, 'Neither') && t < T_(10);
        const tilt = gone ? -.13 * eo((t - T_(9, 'Neither') - .5) / .5) : 0;
        beam.rotation.z = tilt;
        for (const p of pans) {
          const ex = O + p.q * LEN * cos(tilt), ey = PY + p.q * LEN * sin(tilt); p.plate.position.set(ex, ey - DROP, -.02);
          p.ch.forEach((m, j) => setRod(m, [ex, ey, -.07], [ex + (j ? .64 : -.64), ey - DROP, -.02]));
        }
        sums.forEach((q, i) => { const p = pans[i].plate.position; q.position.set(p.x, p.y - .3, .6); });
        weighTags.forEach(w => {
          const p = pans[w.side < 0 ? 0 : 1].plate.position;
          let x = p.x + w.dx, y = p.y + .22, z = .12, sc = 1;
          if (w.v === 22) { const u = cl((t - T_(7, 'Take')) / .8); y += .55 * eio(u); x += w.side * .15 * eio(u); sc = 1 - eio(cl((t - T_(8, 'drop')) / .35)); }
          else { const dx = w.v === 13 ? -.25 : w.v === 72 ? .25 : 0; x = p.x + lerp(w.dx, dx, eio((t - T_(8, 'drop')) / .4)); }
          if (w.side < 0 && gone && w.v !== 22) { const u = eio((t - T_(9, 'Neither') - (w.v === 13 ? 0 : .18)) / .5); y += u * 1.2; sc *= 1 - u; }
          w.g.position.set(x, y, z); w.g.scale.setScalar(Math.max(.001, sc)); w.g.visible = sc > .02;
        });
        logo.visible = t >= T_(12, 'Over');
        pets.forEach((b, i) => b.children[2].rotation.x = .25 * Math.max(0, sin(t * 3 + i * 2)));
      };
    },
    shots: `
1 cam open | - | #whoosh ; #ding@Any
2 cam st0 static | - | #tick@either ; #tick@out ; #count@two ; #ding@thousand
3 cam st0 static | - | #pop@empty ; #chalk@thousand
4 cam st1 static | - | #whoosh ; #pop@ninety ; #ding@Nine ; #pop@ten
5 cam st1 static | - | #chalk@nine ; #ding@totals
6 cam st2 static | - | #whoosh ; #swish@So ; #swish@two ; #swish@must ; #ding@holes
7 cam st3 static | - | #tick@share ; #swish@Take
8 cam st3 static | - | #pop@drop ; #right@equal
9 cam st3 static | - | #swish@Neither ; #clack@zero ; #wrong:.5@ten
10 cam st3 static | - | #right@works
11 cu q static | q:smug+shrug | #creak
12 cam fin static | q:happy+present | #whoosh
`,
  },
};
