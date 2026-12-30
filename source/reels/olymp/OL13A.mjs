// OL13A: the lion and the man, part 1. A Roman arena at noon seen from high up: the sand, the two paths drawn on it, a stone board of facts above.
import { K, X } from '../../core/player.mjs';
const { G, B, R, C, S, T, D, rod, setRod, bake, rng, rr, fit, cl, eio, eo, back, sin, cos, abs, PI, TAU } = K;

const AR = 3.2, RM = 2.75;   // arena radius, the man's circle round the edge
const P = (r, a) => [r * cos(a), -r * sin(a)];   // [x, z]; a = 0 is to the right, anticlockwise on screen
const DEG = PI / 180, A0 = -18 * DEG;
const tx = (g, s, x, y, size, c = '#fff', font = 'InterX', maxW = 960, al = 'center') => { fit(g, s, maxW, size, font); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); };
const box = (g, x, y, w, h, c, r = 24) => { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); };
const pill = (g, s, x, y, size, bg, c) => { g.font = `${size}px InterX`; const w = g.measureText(s).width + size * 1.1; box(g, x - w / 2, y - size * .75, w, size * 1.5, bg, size * .75); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 2); };
const track = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, u] = keys[i - 1], [b, v] = keys[i]; return u + (v - u) * (t - a) / (b - a); } return keys[keys.length - 1][1]; };

// ---- where the two of them are, at any moment
const world = s => {
  const w = (n, x, e) => s.wt(n, x, 1, e);
  const M0 = [1.05, -.55], M1 = [1.65, .45], L0 = [-1.5, .75], L1 = [-.55, 1.55], rim = P(RM, A0);
  const run0 = w(3, 'They'), run1 = w(3, 'speed', 'e') + .2, go = w(5, 'Go'), atC = w(5, 'centre', 'e') + .25, th0 = w(5, 'Then'), th1 = w(5, 'man', 'e');
  const TH = [[w(6, 'If'), 0], [w(6, 'smaller'), 17], [w(6, 'slowly'), 32], [w(6, 'towards', 'e'), 42], [w(7, 'closes'), 47], [w(7, 'agreed', 'e'), 56]];
  const theta = t => track(TH, t) * DEG;
  const mix = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const man = t => t >= TH[0][0] ? P(RM, A0 + theta(t)) : t >= th0 ? mix(M1, rim, cl((t - th0) / (th1 - th0))) : mix(M0, M1, cl((t - run0) / (run1 - run0)));
  const lion = t => t >= TH[0][0] ? P(RM * sin(theta(t)), A0 + theta(t)) : t >= go ? mix(L1, [0, 0], eio((t - go) / (atC - go))) : mix(L0, L1, cl((t - run0) / (run1 - run0)));
  return { man, lion, theta, run0, run1, go, atC, th0, th1, M0, M1, L0, L1, start: TH[0][0], stop: TH[TH.length - 1][0] };
};

const lionMesh = () => {
  const c = '#d9861f', dk = '#6b2e0c', cr = '#f6d9a0';
  const body = G(R(.44, .36, .82, c, 0, .24, -.04, .17), S(.33, dk, 0, .55, .36, 2).sc(1.05, 1, .8), S(.21, c, 0, .57, .53, 2), S(.1, cr, 0, .51, .71, 1).sc(1.2, .8, 1), S(.04, '#2a1206', 0, .55, .81, 1),
    ...[-1, 1].map(q => G(S(.032, '#1a0c04', q * .085, .65, .71, 1), S(.07, c, q * .15, .78, .48, 1))), rod([0, .48, -.42], [0, .66, -.8], .045, c), S(.1, dk, 0, .68, -.83, 1));
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => G(R(.13, .3, .15, c, 0, -.3, 0, .05), R(.15, .08, .2, cr, 0, -.31, .03, .03)).at(x * .15, .3, z * .28));
  const l = G(body, ...legs); l.legs = legs; return l;
};

const trail = (s, c, n, r = .05) => Array.from({ length: n }, () => { const m = rod([0, .03, 0], [.01, .03, 0], r, c); m.visible = false; s.add(m); return m; });
const draw = (segs, f, t0, t1, y = .035) => { const n = segs.length; segs.forEach((m, i) => { const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n; const p = f(a), q = f(b); m.visible = Math.hypot(q[0] - p[0], q[1] - p[1]) > .003; if (m.visible) setRod(m, [p[0], y, p[1]], [q[0], y, q[1]]); }); };
const ringMesh = (c, tube = .02) => G(T(1, tube, c, 0, 0, 0, 72).rx(PI / 2));
const setRing = (o, r, x = 0, z = 0, y = .03) => { o.visible = r > .02; o.position.set(x, y, z); o.scale.set(r, 1, r); };

const hud = (g, t, c, S_) => {
  const s = S_.show, W = s.u13, at = (n, w) => t - s.wt(n, w), on = (n, w) => at(n, w) >= 0;
  const pr = (p, y) => X.project(s.camL, [p[0], y, p[1]]);
  // names over their heads
  if (on(3, 'lion') && !on(9)) {
    const names = [['LION', W.lion(t), 1.25, '#c2410c', on(3, 'lion')], ['MAN', W.man(t), 1.9, '#1d4ed8', on(3, 'man')]];
    for (const [n, p, h, col, v] of names) if (v) { const q = pr(p, h); pill(g, n, q[0], q[1], 38, col, '#fff'); }
    if (on(3, 'same') && !on(4)) { const q = pr([(W.M0[0] + W.M1[0]) / 2, (W.M0[1] + W.M1[1]) / 2], 0), r = pr([(W.L0[0] + W.L1[0]) / 2, (W.L0[1] + W.L1[1]) / 2], 0); for (const p of [q, r]) pill(g, 'same speed', p[0] + 40, p[1] + 55, 32, '#fff', '#1d1408'); }
  }
  // the board above the arena
  const panel = (h) => { box(g, 40, 205, 1000, h, 'rgba(30,18,10,.93)', 28); g.strokeStyle = '#e0b060'; g.lineWidth = 5; rr(g, 52, 217, 976, h - 24, 20); g.stroke(); };
  if (on(2) && !on(3)) {
    panel(280);
    if (on(2, 'Rado')) { tx(g, '1920s: RICHARD RADO', 540, 270, 66, '#ffd23f', 'Anton'); tx(g, 'asked the question', 540, 326, 40); }
    if (on(2, 'Littlewood')) { tx(g, 'J. E. LITTLEWOOD, Cambridge', 540, 395, 52); if (on(2, 'book')) tx(g, 'put it in his famous puzzle book', 540, 450, 40, '#e8d5b0'); }
  } else if (on(3) && !on(5)) {
    panel(280);
    if (on(3, 'round')) tx(g, '● round arena, wall all round', 90, 262, 42, '#fff', 'InterX', 900, 'left');
    if (on(3, 'same')) tx(g, '● same top speed', 90, 318, 42, '#fff', 'InterX', 900, 'left');
    if (on(3, 'always')) tx(g, '● they always see each other', 90, 374, 42, '#fff', 'InterX', 900, 'left');
    if (on(4)) tx(g, 'CAN THE LION ALWAYS CATCH HIM?', 540, 443, 62, '#ffd23f', 'Anton', 900);
  } else if (on(5) && !on(8)) {
    panel(280);
    if (!on(5, "lion's")) { if (on(5, 'yes')) tx(g, 'MOST PEOPLE SAY: YES', 540, 345, 80, '#ffd23f', 'Anton'); else tx(g, 'CAN THE LION CATCH HIM?', 540, 345, 70, '#fff', 'Anton'); }
    else {
      tx(g, 'THE LION’S PLAN', 540, 262, 54, '#ffd23f', 'Anton');
      if (on(5, 'centre')) tx(g, '1. go to the centre', 90, 326, 40, '#fff', 'InterX', 900, 'left');
      if (on(5, 'straight')) tx(g, '2. stay on the line from centre to man', 90, 381, 40, '#fff', 'InterX', 900, 'left');
      if (on(7, 'everyone')) { box(g, 80, 410, 920, 62, '#ffd23f', 14); tx(g, 'FOR YEARS, EVERYONE AGREED', 540, 443, 46, '#1d1408', 'Anton', 880); }
      else if (on(7, 'closes')) tx(g, 'so the lion always closes in…', 90, 438, 40, '#ffb08a', 'InterX', 900, 'left');
      else if (on(6, 'smaller')) tx(g, on(6, 'slowly') ? 'smaller circle: keeps up AND moves out' : 'lion’s circle is smaller than his', 90, 438, 40, '#ffb08a', 'InterX', 900, 'left');
    }
  }
  if (on(6, 'smaller') && !on(8)) { const q = pr(P(RM * sin(W.theta(t)) / 2 + .001, A0 + 215 * DEG), 0); const m = pr(P(RM, A0 + 245 * DEG), 0); pill(g, 'man’s circle', m[0], m[1] - 30, 34, '#1d4ed8', '#fff'); pill(g, 'lion’s circle', q[0], q[1], 34, '#c2410c', '#fff'); }
  if (on(8) && !on(9)) { box(g, 40, 205, 1000, 280, '#ffd23f', 28); tx(g, 'HOW CAN THE MAN', 540, 285, 96, '#1d1408', 'Anton'); tx(g, on(8, 'survive') ? 'SURVIVE?' : '…', 540, 390, 110, '#b3261e', 'Anton'); if (on(8, 'comment')) tx(g, 'pause + comment', 540, 462, 34, '#1d1408'); }
  // the opening
  if (t < s.wt(2) - .06) {
    box(g, 50, 205, 980, 660, 'rgba(24,12,5,.9)', 36); g.strokeStyle = '#e0b060'; g.lineWidth = 6; rr(g, 66, 221, 948, 628, 26); g.stroke();
    tx(g, 'CAMBRIDGE’S MOST FAMOUS', 540, 300, 62, '#ffd23f', 'Anton', 880); tx(g, 'PUZZLE BOOK', 540, 374, 62, '#ffd23f', 'Anton', 880);
    if (!on(1, 'Can')) {
      tx(g, 'EVERYONE THOUGHT', 540, 500, 110, '#fff', 'Anton', 880); tx(g, 'IT WAS OBVIOUS', 540, 625, 110, '#fff', 'Anton', 880);
      if (on(1, 'Then')) tx(g, 'THEY WERE WRONG', 540, 770, 120, '#ff5a4a', 'Anton', 880);
    } else {
      tx(g, 'THE LION AND THE MAN', 540, 500, 96, '#fff', 'Anton', 880); tx(g, 'CAN YOU', 540, 635, 130, '#ffd23f', 'Anton', 880); tx(g, 'SOLVE IT?', 540, 775, 130, '#ffd23f', 'Anton', 880);
    }
  }
  const e = at(9);
  if (e >= 0) {
    g.fillStyle = `rgba(20,10,4,${.78 * cl(e / .25)})`; g.fillRect(0, 0, 1080, 1920);
    const k = back(e / .25); g.save(); g.translate(540, 480); g.scale(Math.max(.01, k), Math.max(.01, k)); tx(g, 'PART 2', 0, 0, 290, '#ffd23f', 'Anton'); g.restore();
    tx(g, 'how the man escapes', 540, 710, 76, '#fff');
    if (on(9, 'Follow')) { const p = 1 + .05 * sin(t * 7); g.save(); g.translate(540, 920); g.scale(p, p); box(g, -300, -82, 600, 164, '#2f5bff', 82); tx(g, '+  Follow', 0, 6, 92, '#fff'); g.restore(); tx(g, 'so you don’t miss it', 540, 1070, 52, '#fff'); }
  }
  pill(g, 'PART 1/2', 150, 135, 40, '#ffd23f', '#1d1408');
};

export default {
  OL13A: {
    mood: 'day', hook: false, noend: true, music: 'epic*.5', look: { bgt: [.55, .7, .92], bgb: [.93, .82, .62], bloom: .08, vig: .3, key: [1.05, .98, .86] }, apron: false, hud,
    cast: { man: ['s2 h:crop/brown t:sweater/blue l:navy', 1.05, -.55, 0] },
    set(s) {
      const W = s.u13 = world(s), r = rng('OL13A'), L = [];
      // sand, the wall all the way round, stone tiers with the crowd, red awnings
      s.add(B(44, .1, 44, '#9a7450', 0, -.3, 0), C(AR + .45, AR + .45, .2, '#c79d62', 0, -.2, 0, 72), ringMesh('#a67f48', .012).at(0, .004, 0).sc(1.6, 1, 1.6), C(.09, .09, .02, '#7a5630', 0, 0, 0, 20));
      for (let i = 0; i < 260; i++) { const a = r() * TAU, d = Math.sqrt(r()) * (AR - .15); L.push([.03 + r() * .05, .008, .03 + r() * .04, r() < .5 ? '#b08850' : '#dcb87e', d * sin(a), 0, d * cos(a), r() * 3]); }
      const ring = (rad, n, h, d, c, y = 0) => { for (let i = 0; i < n; i++) { const a = i * TAU / n; L.push([rad * TAU / n + .03, h, d, typeof c === 'function' ? c(i) : c, rad * sin(a), y - .2, rad * cos(a), a]); } };
      ring(AR + .16, 72, .55, .28, i => i % 2 ? '#bfae90' : '#b3a182'); ring(AR + .16, 72, .07, .36, '#8c7a60', .55);
      for (let k = 0; k < 4; k++) ring(AR + .75 + k * .55, 72 + k * 10, .5 + k * .24, .56, i => (i + k) % 2 ? '#a8957a' : '#b5a388');
      const COL = ['#b3261e', '#f2ead8', '#2c4a8a', '#d9a32f', '#5a7a3a', '#7a3a6a', '#e8e0c8'];
      for (let k = 0; k < 4; k++) for (let i = 0; i < 80 + k * 14; i++) { if (r() < .12) continue; const a = (i + r() * .4) * TAU / (80 + k * 14), rad = AR + .75 + k * .55, y = .3 + k * .24, col = COL[Math.floor(r() * COL.length)]; L.push([.17, .2, .14, col, rad * sin(a), y, rad * cos(a), a], [.11, .11, .11, r() < .6 ? '#e8b48a' : '#8a5a3a', rad * sin(a), y + .2, rad * cos(a), a]); }
      ring(AR + 3.05, 96, 1.5, .5, i => i % 8 < 5 ? '#c9b796' : '#4a3626');
      for (let i = 0; i < 16; i++) { const a = i * TAU / 16 + .2, rad = AR + 3.1; L.push([.95, .06, .7, i % 2 ? '#b3261e' : '#d9452f', rad * sin(a), 1.35, rad * cos(a), a]); }
      s.add(bake(L));

      // the two of them, their spots on the sand, and everything drawn on it
      const lion = lionMesh(); s.add(lion); s.prop('lion', lion);
      const mRing = ringMesh('#2563ff!', .06), lRing = ringMesh('#e0480f!', .06), wallRing = ringMesh('#ffd23f!', .02), manC = ringMesh('#ffffff!', .012), lionC = ringMesh('#e0480f!', .014);
      s.add(mRing, lRing, wallRing, manC, lionC);
      const mTr = trail(s, '#2563ff!', 60), lTr = trail(s, '#e0480f!', 60), sight = trail(s, '#ffffff!', 14, .022), line = rod([0, 0, 0], [1, 0, 0], .028, '#ffd23f!'); s.add(line);

      // camera: [x, z of the point, frame height, tilt, screen y of the point]
      const views = [[0, [0, 0, 17, 46, 1130]], [s.wt(2) - .5, [0, 0, 13.6, 62, 900]]];
      s.cams.main = t => { let v = views[0][1]; for (let i = 1; i < views.length; i++) { const u = eio(cl((t - views[i][0]) / .9)); if (u > 0) v = v.map((x, k) => x + (views[i][1][k] - x) * u); } const [cx, cz, fh, pit, sy] = v, p = pit * DEG, d = fh / 2 / Math.tan(14 * DEG), yaw = t < s.wt(2) - .5 ? .25 * (1 - t / s.wt(2)) : 0, z = cz + (960 - sy) / 1920 * fh / sin(p), look = [cx, 0, z]; return { eye: [cx + d * sin(yaw) * cos(p), d * sin(p), z + d * cos(yaw) * cos(p)], look, fov: 28 }; };

      const put = (o, f, t, to, sc) => {   // stand it at f(t), facing the way it moves, otherwise facing "to"
        const p = f(t), q = f(t + .06), a = f(t - .06), dx = q[0] - a[0], dz = q[1] - a[1], moving = Math.hypot(dx, dz) > .02;
        o.position.set(p[0], 0, p[1]); o.rotation.set(0, moving ? Math.atan2(dx, dz) : Math.atan2(to[0] - p[0], to[1] - p[1]), 0); o.scale.setScalar(sc); return moving;
      };
      return t => {
        const m = W.man(t), l = W.lion(t), man = s.P.man.root;
        put(man, W.man, t, l, .9);
        const mv = put(lion, W.lion, t, m, .88);
        lion.legs.forEach((q, i) => q.rotation.x = mv ? .6 * sin(t * 13 + (i === 0 || i === 3 ? 0 : PI)) : 0);
        const lit = (n, w) => { const u = t - s.wt(n, w); return u >= 0 && u < .9 ? 1 + .5 * abs(sin(u * PI * 2.2)) : 1; };
        setRing(mRing, t >= s.wt(3, 'man') ? .34 * lit(3, 'man') : 0, m[0], m[1]); setRing(lRing, t >= s.wt(3, 'lion') ? .46 * lit(3, 'lion') : 0, l[0], l[1]);
        setRing(wallRing, t >= s.wt(3, 'wall') && t < s.wt(3, 'same') ? AR : 0, 0, 0, .09);
        // line 3: the same distance each, in the same time
        if (t < s.wt(5)) { draw(mTr, W.man, W.run0, Math.max(W.run0, Math.min(t, W.run1))); draw(lTr, W.lion, W.run0, Math.max(W.run0, Math.min(t, W.run1))); }
        else { draw(mTr, W.man, W.start, Math.max(W.start, Math.min(t, W.stop))); draw(lTr, W.lion, W.start, Math.max(W.start, Math.min(t, W.stop))); }
        const see = t >= s.wt(3, 'see') && t < s.wt(5);
        sight.forEach((o, i) => { o.visible = see && i % 2 === 0; if (o.visible) { const a = .08 + i / 15 * .84, b = a + .06; setRod(o, [l[0] + (m[0] - l[0]) * a, .06, l[1] + (m[1] - l[1]) * a], [l[0] + (m[0] - l[0]) * b, .06, l[1] + (m[1] - l[1]) * b]); } });
        line.visible = t >= s.wt(5, 'straight') && t < s.wt(9); if (line.visible) setRod(line, [0, .05, 0], [m[0], .05, m[1]]);
        setRing(manC, t >= s.wt(6, 'edge') ? RM : 0, 0, 0, .025);
        setRing(lionC, t >= s.wt(6, 'smaller') && t < s.wt(8) ? Math.hypot(l[0], l[1]) : 0, 0, 0, .045);
      };
    },
    shots: `
1 cam main static | - | #whoosh ; #gong@Then ; #ding@Can
2 cam main static | - | #chalk@Rado ; #chalk@Littlewood
3 cam main static | man:run+run@They | #pop@lion ; #pop@man ; #ding@wall ; #swish@They
.@see cam main static | man:stand+rest | #tick
4 cam main static | - | #ding@catch
5 cam main static | man:walk@Then | #right@yes ; #tick@centre ; #chalk@straight
6 cam main static | man:run+run@If | #swish@edge ; #pop@smaller ; #ding@towards
7 cam main static | - | #rumble:.5@closes ; #cheer:.5@everyone
8 cam main static | man:stand+scared | #clock ; #pop@survive
9 cam main static | - | #whoosh ; #ding@Follow
`,
  },
};
