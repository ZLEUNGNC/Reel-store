// OL13B: the lion and the man, part 2. The same arena at night by torchlight, seen almost straight down: the escape is drawn burst by burst on the sand.
import { K, X } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, setRod, bake, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const AR = 4, DEG = PI / 180;   // the wall is "1" on screen
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.1; x = cl(x, w / 2 + 16, 1064 - w / 2); box(g, x - w / 2, y - size * .75, w, size * 1.5, bg, size * .75); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, u] = keys[i - 1], [b, v] = keys[i]; return u + (v - u) * (t - a) / (b - a); } return keys[keys.length - 1][1]; };
const len = p => Math.hypot(p[0], p[1]), add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], unit = p => [p[0] / len(p), p[1] / len(p)];

// ---- the escape itself: burst n is AR/(n+1) long, at right angles to the line to the lion, on the side that does not head for the wall.
// The lion follows its own plan from part 1: just off the line from the centre, close behind.
const N_ = 30, BURSTS = (() => {
  const M = [[0, -1.6]], L = [], V = [];
  for (let n = 1; n <= N_ + 1; n++) {
    const m = M[n - 1], h = unit(m), gap = n === 1 ? 1.2 : .9, d = -(n === 2 ? 11 : 3.5) * DEG;
    // the lion: from the man, back towards the centre, turned a little so that one side is clearly "in" and one "out"
    const u = [-h[0] * cos(d) - h[1] * sin(d), h[0] * sin(d) - h[1] * cos(d)], l = add(m, u, gap); L.push(l);
    const q = unit(sub(m, l)); let v = [-q[1], q[0]]; if (v[0] * m[0] + v[1] * m[1] > 0) v = [-v[0], -v[1]]; V.push(v);
    if (n <= N_) M.push(add(m, v, AR / (n + 1)));
  }
  return { M, L, V };
})();
const along = (pts, p) => { const i = Math.min(Math.floor(p), pts.length - 2), f = p - i; return add(pts[i], sub(pts[i + 1], pts[i]), f); };
const dist = n => (len(BURSTS.M[n]) / AR).toFixed(2);

const plan = s => {
  const w = (n, x, e) => s.wt(n, x, 1, e);
  const man = [[w(4, 'When'), 0], [w(4, 'was', 'e'), 1], [w(5, 'goes'), 1], [w(5, 'He') + .3, 2], [w(6, 'quarter'), 2], [w(6, 'fifth'), 3], [w(6, 'on'), 4], [w(6, 'on', 'e') + .4, 6], [w(7, 'so'), 6], [w(7, 'never'), 12], [w(7, 'keep'), 14], [w(7, 'forever#2', 'e'), 30]];
  const lion = [[w(4, 'And'), 0], [w(4, 'So'), 1], [w(5, 'He'), 1], [w(5, 'wall', 'e'), 2], ...man.slice(4).map(([t, p]) => [t + .45, p])];
  return { mp: t => track(man, t), lp: t => track(lion, t) };
};

const lionMesh = () => {
  const c = '#e8961f', dk = '#7a3208', cr = '#ffe2a8';
  const body = G(R(.44, .36, .82, c, 0, .24, -.04, .17), S(.33, dk, 0, .55, .36, 2).sc(1.05, 1, .8), S(.21, c, 0, .57, .53, 2), S(.1, cr, 0, .51, .71, 1).sc(1.2, .8, 1), S(.04, '#2a1206', 0, .55, .81, 1),
    ...[-1, 1].map(q => G(S(.034, '#ffe23a!', q * .085, .65, .715, 1), S(.07, c, q * .15, .78, .48, 1))), rod([0, .48, -.42], [0, .66, -.8], .045, c), S(.1, dk, 0, .68, -.83, 1));
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => G(R(.13, .3, .15, c, 0, -.3, 0, .05), R(.15, .08, .2, cr, 0, -.31, .03, .03)).at(x * .15, .3, z * .28));
  const l = G(body, ...legs); l.legs = legs; return l;
};

const seg = (s, c, r = .035) => { const m = rod([0, .03, 0], [.01, .03, 0], r, c); m.visible = false; s.add(m); return m; };
const lay = (m, p, q, y = .04) => { m.visible = len(sub(q, p)) > .004; if (m.visible) setRod(m, [p[0], y, p[1]], [q[0], y, q[1]]); };
const dashes = (ms, p, q, y = .05) => ms.forEach((m, i) => { const a = i / ms.length, d = sub(q, p); lay(m, add(p, d, a), add(p, d, a + .6 / ms.length), y); });
const ringMesh = (c, tube = .02) => G(T(1, tube, c, 0, 0, 0, 80).rx(PI / 2));
const setRing = (o, r, p = [0, 0], y = .03) => { o.visible = r > .02; o.position.set(p[0], y, p[1]); o.scale.set(r, 1, r); };

const PILL = '#10162e', hud = (g, t, c, S_) => {
  const s = S_.show, W = s.u13, on = (n, w) => t >= s.wt(n, w);
  const pr = (p, y = .05) => X.project(s.camL, [p[0], y, p[1]]);
  const tag = (str, p, bg, col = '#fff', size = 38, y = .05, dx = 0, dy = 0) => { const q = pr(p, y); pill(g, str, q[0] + dx, q[1] + dy, size, bg, col); };
  const { M, L, V } = BURSTS, mp = W.mp(t), lp = W.lp(t), m = along(M, mp), l = along(L, lp);
  const close = on(11);
  // ---- labels on the sand
  if (on(3) && !on(8) && !close) { tag('LION', l, '#c2410c', '#fff', 36, 1.2); tag('MAN', m, '#1d4ed8', '#fff', 36, 1.9); }
  if ((on(8) && !on(11))) { tag('LION', l, '#c2410c', '#fff', 30, 1.2); tag('MAN', m, '#1d4ed8', '#fff', 30, 1.9); }
  if (on(3, 'right') && !on(4)) tag('right angle', add(M[0], V[0], 1.3), '#fff', PILL, 38, .05, 0, 45);
  if (on(4, 'When') && !on(5)) {
    const x = Math.min(mp, 1) * .5;
    if (mp > .15) { tag('run: ' + x.toFixed(2), add(M[0], sub(m, M[0]), .5), '#1d4ed8', '#fff', 36, .05, 0, -52); if (on(4, 'further')) tag(Math.hypot(.3, x).toFixed(2), add(L[0], sub(m, L[0]), .62), '#ffd23f', PILL, 40, .05, 40, 20); }
    if (on(4, 'only')) tag('lion’s reach: ' + x.toFixed(2), add(L[0], [0, 1], x * AR), '#c2410c', '#fff', 36, .05, 0, -32);
  }
  if (on(5, 'right') && !on(6)) {
    const a = add(M[1], V[1], 1.45), b = add(M[1], V[1], -1.45);
    tag(on(5, 'He') ? '✓ away from the wall' : 'this way…', a, on(5, 'He') ? '#1f8f4e' : '#1d4ed8', '#fff', 34, .05, -20, 45);
    if (on(5, 'picks')) tag(on(5, 'He') ? '✗ toward the wall' : '…or this way?', b, on(5, 'He') ? '#b3261e' : '#1d4ed8', '#fff', 34, .05, 30, -45);
  }
  if (on(6, 'half') && !on(8)) [[6, 'half', '1/2'], [6, 'third', '1/3'], [6, 'quarter', '1/4'], [6, 'fifth', '1/5']].forEach(([n, w, str], i) => { if (on(n, w)) { const mid = add(M[i], sub(M[i + 1], M[i]), .5), h = unit(mid); tag(str, add(mid, h, .48), '#fff', PILL, 40); } });
  if (on(8, 'Two') && !on(11)) {
    const R_ = [[8, 'Two'], [8, 'outwards'], [8, 'quarter'], [8, 'ninth'], [8, 'sixteenth']];
    const at_ = [[-75, -5], [85, 0], [80, 25], [55, 60], [-72, -34]];
    R_.forEach(([n, w], i) => { if (on(n, w)) tag(dist(i), M[i], '#ffd23f', PILL, 34, .05, ...at_[i]); });
    tag('centre', [0, 0], '#fff', PILL, 28, .05, -20, 34);
  }
  if (on(9, 'never') && !on(11)) tag('never past 0.90', [-.64 * AR, -.63 * AR], '#1f8f4e', '#fff', 36);
  if (on(8) && !on(11)) tag('wall = 1', [.74 * AR, -.67 * AR], '#fff', PILL, 30, .6);
  if (on(10, 'close') && !close) tag('close… but never there', add(m, sub(l, m), .5), '#fff', PILL, 34, .05, 0, 90);

  // ---- the board above
  const panel = (h = 330, y = 190) => { box(g, 40, y, 1000, h, 'rgba(10,14,34,.94)', 28); g.strokeStyle = '#8fb0ff'; g.lineWidth = 5; rr(g, 52, y + 12, 976, h - 24, 20); g.stroke(); };
  const row = (str, y, col = '#fff', size = 44) => tx(g, str, 90, y, size, col, 'InterX', 900, 'left');
  if (on(2) && !on(3)) {
    panel(280); tx(g, 'THE ESCAPE', 540, 265, 76, '#ffd23f', 'Anton');
    if (on(2, 'Abram')) { tx(g, 'ABRAM BESICOVITCH', 540, 360, 72, '#fff', 'Anton'); tx(g, 'a mathematician at Cambridge', 540, 425, 40, '#b9c8f2'); }
  } else if (on(3) && !on(6)) {
    panel(330); tx(g, on(4) && !on(5) ? 'WHY IT WORKS' : 'THE MAN’S RULE', 540, 250, 58, '#ffd23f', 'Anton');
    if (on(4) && !on(5)) {
      if (on(4, 'further')) row('he runs x → he is MORE than x', 320, '#fff', 46);
      if (on(4, 'further')) row('from where the lion was', 372, '#fff', 46);
      if (on(4, 'only')) row('the lion can only run x', 430, '#ffb08a');
      if (on(4, 'So')) row('so it can’t be where he is ✓', 482, '#7fe0a0');
    } else {
      if (on(3, 'bursts')) row('• short straight bursts', 320);
      if (on(3, 'right')) row('• at right angles to the line to the lion', 376);
      if (on(5, 'always')) row('• never turned toward the wall', 432);
    }
  } else if (on(6) && !on(11)) {
    panel(415, 185);
    row('bursts:  ' + [['half', '1/2'], ['third', '1/3'], ['quarter', '1/4'], ['fifth', '1/5'], ['on', '…']].filter(([w]) => on(6, w)).map(q => q[1]).join(',  '), 243);
    if (on(7, 'One')) {
      const tot = on(7, 'forever#2') ? 'a million bursts: 13.39 … ∞' : on(7, 'never') ? '1,000 bursts: 6.49' : on(7, 'so') ? '10 bursts: 2.02' : on(7, 'quarter') ? '1/2 + 1/3 + 1/4 = 1.08' : on(7, 'third') ? '1/2 + 1/3 = 0.83' : on(7, 'half') ? '1/2 = 0.50' : '';
      row('① total run never stops growing', 303, '#8fd0ff');
      if (tot) row(on(8) ? '1/2 + 1/3 + 1/4 + … = ∞' : '     ' + tot, 355, '#fff', 42);
    }
    if (on(8, 'Two')) {
      row('② (distance from centre)² grows by at most', 415, '#ffd23f', 40);
      const q = [['quarter', '1/4'], ['ninth', '1/9'], ['sixteenth', '1/16']].filter(([w]) => on(8, w)).map(x => x[1]);
      if (q.length) row('     ' + q.join(' + ') + (on(8, 'forever') ? ' + … ' : '') + (on(8, 'below') ? '= 0.645' : '') + (on(8, 'one') ? ' < 1 ✓' : ''), 470, '#fff', 46);
    }
    if (on(9, 'starts')) row('③ start 0.4 out:' + (on(9, 'middle') ? '  0.4² + 0.645 = 0.81 = 0.9²' : ''), 522, '#7fe0a0', 42);
    if (on(10, 'never')) { box(g, 80, 548, 920, 44, '#ffd23f', 12); tx(g, 'THE LION NEVER CATCHES HIM', 540, 571, 38, PILL, 'Anton', 880); }
  }
  // ---- the opening
  if (t < s.wt(2) - .06) {
    box(g, 50, 205, 980, 640, 'rgba(8,12,30,.92)', 36); g.strokeStyle = '#8fb0ff'; g.lineWidth = 6; rr(g, 66, 221, 948, 608, 26); g.stroke();
    tx(g, 'CAMBRIDGE’S FAMOUS PUZZLE BOOK', 540, 295, 58, '#ffd23f', 'Anton', 880);
    tx(g, 'THE LION', 540, 420, 130, '#fff', 'Anton'); tx(g, 'AND THE MAN', 540, 560, 130, '#fff', 'Anton');
    tx(g, 'same top speed · round wall', 540, 665, 46, '#b9c8f2'); tx(g, 'CAN THE LION CATCH HIM?', 540, 765, 74, '#ffd23f', 'Anton', 880);
  }
  if (on(12, 'simplytk')) pill(g, 'simplytk.com', 540, 330, 72, '#2f5bff', '#fff');
  pill(g, 'PART 2/2', 150, 135, 40, '#ffd23f', PILL);
};

export default {
  OL13B: {
    mood: 'night', hook: false, nofeat: true, music: 'tense*.55', look: { key: [.95, .95, 1.15], sky: [.42, .44, .62], bgt: [.02, .03, .09], bgb: [.07, .08, .2], bloom: .35, vig: .42 }, apron: false, hud,
    end: { mode: 'puzzle', who: 'q', arm: ['present'] }, stk: { q: 'Lion and man, same top speed, round wall. Can the lion always catch him?', a: ['Yes', 'No', 'Only at the wall'], ok: 1 },
    cast: { q: ['s2 h:crop/brown t:sweater/blue l:navy', 0, -1.6, 0] },
    set(s) {
      s.u13 = plan(s); const W = s.u13, r = rng('OL13B'), L_ = [];
      // the arena at night: dark sand, a tall wall, a dark colonnade and a ring of torches
      s.add(B(44, .1, 44, '#181a2e', 0, -.3, 0), C(AR + .3, AR + .3, .2, '#8d7658', 0, -.2, 0, 80), D(.09, '#ffffff!', 0, .012, 0, 20).rx(-PI / 2));
      for (let i = 0; i < 420; i++) { const a = r() * TAU, d = Math.sqrt(r()) * (AR - .1); L_.push([.03 + r() * .05, .008, .03 + r() * .04, r() < .5 ? '#77624a' : '#a38c6c', d * sin(a), 0, d * cos(a), r() * 3]); }
      const ring = (rad, n, h, d, c, y = 0, wk = 1) => { for (let i = 0; i < n; i++) { const a = i * TAU / n; L_.push([rad * TAU / n * wk + (wk === 1 ? .03 : 0), h, d, typeof c === 'function' ? c(i) : c, rad * sin(a), y - .2, rad * cos(a), a]); } };
      ring(AR + .17, 80, .6, .3, i => i % 2 ? '#8b8fa8' : '#7a7e98'); ring(AR + .17, 80, .07, .38, '#b9bdd6', .6);
      ring(AR + .75, 90, .7, .8, i => i % 2 ? '#3a3c56' : '#34364e'); ring(AR + 1.5, 36, 1.3, .5, '#54587a', 0, .42); ring(AR + 1.5, 100, .2, .6, '#656a8e', 1.3); ring(AR + 2.4, 100, .9, 1.2, i => i % 2 ? '#24263c' : '#282a42'); ring(AR + 3.6, 110, 1.3, 1.2, '#1e2034');
      s.add(bake(L_));
      const flames = Array.from({ length: 18 }, (_, i) => { const a = (i + .5) * TAU / 18, rad = AR + .75, f = G(S(.13, '#ffb13a!', 0, .12, 0, 1).sc(1, 1.6, 1), S(.07, '#fff3b0!', 0, .1, .02, 1)); f.at(rad * sin(a), .78, rad * cos(a)); s.add(C(.05, .07, .42, '#4a3020', rad * sin(a), .4, rad * cos(a)), f, D(.55, '#ff8a2a+@.13', rad * sin(a), .515, rad * cos(a), 20).rx(-PI / 2)); return f; });

      const lion = lionMesh(); s.add(lion); s.prop('lion', lion);
      const mRing = ringMesh('#4d86ff!', .05), lRing = ringMesh('#ff6a1f!', .05), reach = ringMesh('#ff8a3a!', .013), limit = ringMesh('#4fe08a!', .012); s.add(mRing, lRing, reach, limit);
      const disc = D(1, '#ff7a2a+@.2', 0, .02, 0, 64).rx(-PI / 2); s.add(disc);
      const mTr = Array.from({ length: N_ }, () => seg(s, '#5c95ff!', .045)), lTr = Array.from({ length: N_ }, () => seg(s, '#ff6a1f!', .03));
      const radii = Array.from({ length: 5 }, () => seg(s, '#ffd23f!', .022)), sight = Array.from({ length: 9 }, () => seg(s, '#ffffff!', .022));
      const hyp = seg(s, '#ffd23f!', .032), angle = [seg(s, '#ffffff!', .025), seg(s, '#ffffff!', .025)];
      const arrow = () => { const a = [seg(s, '#ffffff!', .03), seg(s, '#ffffff!', .03), seg(s, '#ffffff!', .03)]; return (p, v, l) => { if (!v) return a.forEach(m => m.visible = false); const e = add(p, v, l), n = [-v[1], v[0]]; lay(a[0], p, e, .07); lay(a[1], e, add(add(e, v, -.25), n, .15), .07); lay(a[2], e, add(add(e, v, -.25), n, -.15), .07); }; };
      const arrowA = arrow(), arrowB = arrow();

      // camera: [x, z of the point, frame height, screen y of the point]
      const whole = [0, 0, 21, 940], views = [[0, whole], [s.wt(3) - .3, [.55, -1.15, 10.5, 900]], [s.wt(6) - .4, whole]];
      const TOP = 75 * DEG;
      s.cams.main = t => { let v = views[0][1]; for (let i = 1; i < views.length; i++) { const u = eio(cl((t - views[i][0]) / 1.0)); if (u > 0) v = v.map((x, k) => x + (views[i][1][k] - x) * u); } const [cx, cz, fh, sy] = v, d = fh / 2 / Math.tan(14 * DEG), z = cz + (960 - sy) / 1920 * fh / sin(TOP); return { eye: [cx, d * sin(TOP), z + d * cos(TOP)], look: [cx, 0, z], fov: 28 }; };
      // down on the sand beside him for his one line: from outside, so the lion is behind him
      s.cams.man = () => { const m = along(BURSTS.M, W.mp(s.wt(11))), h = unit(m), x = m[0] + 1.7 * h[1], z = m[1] - 1.7 * h[0]; return { eye: [x + h[0] * 3.3, 3.3, z + h[1] * 3.3], look: [m[0], .65, m[1]], fov: 30 }; };

      return t => {
        const { M, L, V } = BURSTS, mp = W.mp(t), lp = W.lp(t), m = along(M, mp), l = along(L, lp), on = (n, w) => t >= s.wt(n, w);
        const man = s.P.q.root, mm = len(sub(along(M, W.mp(t + .05)), along(M, W.mp(t - .05)))) > .02, lm = len(sub(along(L, W.lp(t + .05)), along(L, W.lp(t - .05)))) > .02;
        const face = (o, p, to, moving, ahead) => o.rotation.set(0, moving ? Math.atan2(ahead[0], ahead[1]) : Math.atan2(to[0] - p[0], to[1] - p[1]), 0);
        man.position.set(m[0], 0, m[1]); man.scale.setScalar(.82); face(man, m, l, mm, V[Math.min(N_ - 1, Math.floor(mp))]);
        if (on(11)) man.rotation.y = Math.atan2(m[0], m[1]);
        lion.position.set(l[0], 0, l[1]); lion.scale.setScalar(.82); face(lion, l, m, lm, sub(along(L, W.lp(t + .06)), along(L, W.lp(t - .06))));
        lion.legs.forEach((q, i) => q.rotation.x = lm ? .6 * sin(t * 13 + (i === 0 || i === 3 ? 0 : PI)) : 0);
        const lit = w => { const u = t - s.wt(1, w); return u >= 0 && u < .9 ? 1 + .4 * abs(sin(u * PI * 2.2)) : 1; };
        setRing(mRing, .32 * lit('man'), m); setRing(lRing, .42 * lit('lion'), l);
        flames.forEach((f, i) => f.scale.set(1, 1 + .18 * sin(t * 11 + i * 2.3), 1));
        // the paths, burst by burst; they stay
        mTr.forEach((o, i) => { const f = cl(mp - i); lay(o, M[i], add(M[i], sub(M[i + 1], M[i]), f), .045); });
        lTr.forEach((o, i) => { const f = cl(lp - i); lay(o, L[i], add(L[i], sub(L[i + 1], L[i]), f), .03); });
        // line of sight and the right angle
        const see = on(3, 'line') && !on(6);
        if (see) { const a = on(5, 'new') ? M[1] : M[0], b = on(5, 'new') ? L[1] : L[0]; dashes(sight, b, a); } else sight.forEach(o => o.visible = false);
        const k = on(5, 'right') && !on(6) ? 1 : on(3, 'right') && !on(5) ? 0 : -1;
        if (k >= 0) { const p = M[k], v = V[k], h = unit(sub(L[k], p)), c1 = add(p, v, .3), c2 = add(c1, h, .3), c3 = add(p, h, .3); lay(angle[0], c1, c2, .06); lay(angle[1], c2, c3, .06); } else angle.forEach(o => o.visible = false);
        // the arrows: the burst to come
        if (on(3, 'right') && !on(4, 'When')) arrowA(M[0], V[0], 2); else if (on(5, 'right') && !on(5, 'goes')) arrowA(M[1], V[1], AR / 3); else arrowA();
        if (on(5, 'picks') && !on(6)) arrowB(M[1], [-V[1][0], -V[1][1]], AR / 3); else arrowB();
        // why: how far he is from where the lion was, against how far the lion can get
        const why = on(4, 'When') && !on(5), x = Math.min(mp, 1) * AR / 2;
        setRing(reach, why ? x : 0, L[0], .05); disc.visible = why && on(4, 'only') && x > .05; disc.position.set(L[0][0], .02, L[0][1]); disc.scale.set(x, x, 1);
        if (why && on(4, 'further')) lay(hyp, L[0], add(M[0], sub(M[1], M[0]), Math.min(mp, 1)), .065); else hyp.visible = false;
        // distances from the centre
        const R_ = [[8, 'Two'], [8, 'outwards'], [8, 'quarter'], [8, 'ninth'], [8, 'sixteenth']];
        radii.forEach((o, i) => { if (on(...R_[i]) && !on(11)) lay(o, [0, 0], M[i], .08); else o.visible = false; });
        setRing(limit, on(9, 'never') && !on(11) ? .897 * AR : 0);
      };
    },
    shots: `
1 cam main static | - | #whoosh ; #gong
2 cam main static | - | #chalk@Besicovitch
3 cam main static | - | #ding@bursts ; #chalk@right
4 cam main static | q:run+run@When | #swish@When ; #tick@further ; #tick@only ; #right@So
.@And cam main static | q:stand+rest | #rumble:.3
5 cam main static | q:run+run@goes | #tick@picks ; #swish@goes ; #right@wall
6 cam main static | q:stand+rest, q:run+run@quarter | #pop@half ; #pop@third ; #swish@quarter ; #swish@fifth ; #swish@on
7 cam main static | q:stand+rest, q:run+run@so | #chalk@One ; #count@so ; #spark@forever#2
8 cam main static | q:stand+rest | #chalk@Two ; #tick@quarter ; #tick@ninth ; #tick@sixteenth ; #right@one
9 cam main static | - | #chalk@starts ; #ding@wall
10 cam main static | - | #flatline:.3 ; #ding@catches
11 cam man static | q:present+smug | -
12 cam main static | q:stand+rest | #whoosh ; #pop@simplytk
`,
  },
};
