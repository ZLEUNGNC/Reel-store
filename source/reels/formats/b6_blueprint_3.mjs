// Blueprint: white and cyan lines on blue, everything measured. Runs on core/lesson.mjs
import { G, B, C, T, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, rod, THREE } from '../../core/base2.mjs';
import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const F = {}, rad = PI / 180;
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y, e = eio] = K[i]; if (t >= a) v = b > a ? lerp(x, y, e(cl((t - a) / (b - a)))) : y; } return v; };
const SIGN = (firm, title) => plate(firm, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .36, lw: .76, fz: .086, res: 560 });
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
const BASE = { skin: SKIN, mood: 'night', look: LOOK, y0: 1002, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'] };
// the sign, held square to a camera that looks down at el degrees. It leaves up the screen, not up the world
const front = (s, sign, at, el, d = 6) => { const e = el * rad, p = [at[0], at[1] + d * sin(e), at[2] + d * cos(e)]; intro(s, sign, ...p, { t0: 1.1 }); sign.rotation.x = -e; s.bnr = t => { const k = ei((t - 1.1) / 1.1); sign.position.set(p[0], p[1] + 7 * k * cos(e), p[2] - 7 * k * sin(e)); sign.visible = k < 1; }; return [{ t: 0 }, { at: p, az: 0, el, h: 7, fov: 30 }, 0]; };
// water: blue, with little white waves
const water = (s, y, x = 0, z = 0) => s.add(texq(60, 60, (g, W, H) => { g.fillStyle = '#0d3d86'; g.fillRect(0, 0, W, H); const u = W / 60, r = rng('sea'); g.strokeStyle = 'rgba(175,222,255,.34)'; g.lineWidth = u * .07; g.lineCap = 'round'; for (let j = 0; j < 40; j++) for (let i = 0; i < 24; i++) { const px = (i * 2.5 + (j % 2) * 1.25 + r() * .7) * u, py = (j * 1.5 + r() * .6) * u; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + .25 * u, py - .22 * u, px + .5 * u, py); g.quadraticCurveTo(px + .75 * u, py + .22 * u, px + u, py); g.stroke(); } }, x, y, z, 0, { glow: 1, res: 34 }).rx(-PI / 2));
// a soft ring that goes out from a point once
const ring = (k, p, t0, c, r0 = 16, r1 = 90, d = .7) => { const q = (k.t - t0) / d; if (q <= 0 || q >= 1) return; const g = k.g, v = k.P(p); g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = k.C(c); g.lineWidth = 8; g.beginPath(); g.arc(v[0], v[1], lerp(r0, r1, eo(q)), 0, TAU); g.stroke(); g.restore(); };

// ------------------------------------------------------------------ 29 · a triangle raft. 1 unit = 1 m. Flat maths coords (x, y) lie on the deck as (x, -y). A = the 3 m corner, B = the 4 m one, C = the 5 m one
const SD = Math.sqrt(25 + 12 * Math.sqrt(3)), HT = SD * Math.sqrt(3) / 2, PX = (9 - 16 + SD * SD) / (2 * SD), PY = Math.sqrt(9 - PX * PX);
const rot = (p, a) => [p[0] * cos(a) - p[1] * sin(a), p[0] * sin(a) + p[1] * cos(a)];
const A = [0, 0], Bc = [SD, 0], Cc = [SD / 2, HT], Pp = [PX, PY], P2 = rot(Pp, PI / 3), Dc = rot(Cc, PI / 3);
const triRaft = (deck, plank, log, y) => { const tex = texq(SD, HT, (g, W, H) => { const u = W / SD; g.beginPath(); g.moveTo(0, H); g.lineTo(W, H); g.lineTo(W / 2, 0); g.closePath(); g.save(); g.clip(); g.fillStyle = deck; g.fillRect(0, 0, W, H); g.strokeStyle = plank; g.lineWidth = u * .035; for (let x = .42; x < SD; x += .42) { g.beginPath(); g.moveTo(x * u, 0); g.lineTo(x * u, H); g.stroke(); } g.restore(); }, SD / 2, y, -HT / 2, 0, { glow: 1, res: 130, cut: true }).rx(-PI / 2);
  return G(tex, ...[[A, Bc], [Bc, Cc], [Cc, A]].map(([a, b]) => rod([a[0], y - .04, -a[1]], [b[0], y - .04, -b[1]], .1, log, 8))); };
F.QQ29 = lesson({
  ...BASE, n: 15, ask: 4, music: 'waltz*.5', cy: [880, 982, 640],
  facts: [['3@3', 'corner 1:', '3 m', 'b'], ['3@4', 'corner 2:', '4 m', 'g'], ['3@5', 'corner 3:', '5 m', 'n']],
  cast: { t: ['s1 h:mop/ginger t:puffer/red l:navy f:brown hat:beanie/green beard:ginger nomark', PX, -PY, 0, { look: 'none' }] },
  acts: { 1: 't:happy+rest', 3: 't:smile+point', 4: 't:think+chin', 6: 't:focus+rest', 14: 't:worry+shrug+look>cam', 15: 't:smile+rest+look>cam' },
  work: [['7@60', 'spin a copy {b|60°} round a corner'], ['9@little', 'little triangle: sides 3, 3, 3'], ['10@right', '3, 4, 5: a {n|right angle}'], ['11@150', '60° + 90° = {g|150°}']], answer: ['13@6.77', 'about 6.77 metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, P = s.P.t;
    water(s, -.36, 2, -3); s.add(poly([A, Bc, Cc], .26, '#0b3170').rx(-PI / 2).at(0, -.2, 0), triRaft('#2064b8', 'rgba(200,232,255,.45)', '#cfe6ff', 0));
    const copy = triRaft('#35b5d8', 'rgba(255,255,255,.55)', '#aef4ff', .03); s.add(copy);
    const th = track([[w(7, 'spin') - .05, 0], [w(7, '60') + .35, PI / 3]]); s.my = { th };
    s.sfx.push({ n: 'pop', t: w(3, 'standing'), g: .3 }, { n: 'swish', t: w(7, 'copy'), g: .3 }, { n: 'slide', t: w(7, 'spin'), g: .45 }, { n: 'thud', t: w(8, 'lands'), g: .4 }, { n: 'swish', t: w(9, 'spins'), g: .3 }, { n: 'wrong', t: w(6, 'all'), g: .25 }, { n: 'ding', t: w(10, 'right'), g: .35 }, { n: 'splash', t: w(14, 'shore') - .5, g: .25 });
    const FACT = { at: [SD / 2, 0, -2.45], az: 0, el: 66, h: 15.4, fov: 20 }, WORK = { at: [SD / 4 - .05, 0, -HT / 2 + .1], az: 0, el: 68, h: 20.3, fov: 14 }, Q = { at: [PX, 1.15, -PY], az: 4, el: 9, h: 5.9, fov: 28 };
    orbit(s, [front(s, SIGN('JANE STREET', 'The raft with three sides #29'), [SD / 2, 0, -2.45], 66), [{ t: 1.05 }, FACT, 1.5], ['6+-.8', WORK, 1.1], [{ t: s.u[13].s - .75 }, Q, .9]], .12);
    s.labA = t => 1 - cl((t - s.u[13].s + .7) / .35);
    return t => { const a = th(t), k = cl((t - w(7, 'copy') + .15) / .4); copy.visible = k > 0; copy.op = .8 * k; copy.rotation.y = a; copy.position.y = .12 * sin(PI * cl(a / (PI / 3)));
      const sc = track([[s.M.s - .2, .9], [s.M.s + .6, .72], [s.u[13].s - .7, .72], [s.u[13].s - .1, 1]])(t); P.root.position.set(PX, .03, -PY); P.root.scale.setScalar(sc); P.root.rotation.set(0, P.cur.yaw, 0); };
  },
  draw(k) {
    const { g, t, s, on, past, at } = k, V = (p, y = .09) => [p[0], y, -p[1]], mid = (a, b, u = .5) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
    const P = p => k.P(V(p));
    const ln = (a, b, c, al = 1, q = 1, wd = 9, dash) => { if (al > 0 && q > 0) k.line(V(a), V(b), c, wd, { k: q, a: al, dash }); };
    const tg = (str, p, c, o = {}) => k.tag(str, V(p), c, o);
    const arc = (o, r, a0, a1, c, al, wd = 7, fill) => { if (al <= 0) return; const L = N(25, i => { const u = lerp(a0, a1, i / 24) * rad; return P([o[0] + r * cos(u), o[1] + r * sin(u)]); }); if (fill) k.pts([P(o), ...L], c, 0, { a: al * .35, fill: c, close: 1, casing: null }); k.pts(L, c, wd, { a: al }); };
    const ang = (o, p) => Math.atan2(p[1] - o[1], p[0] - o[0]) / rad;
    const w6 = past(6), w7 = past(7), w9 = past(9), w10 = past(10), w11 = past(11), w12 = past(12), w13 = past(13);
    // the three sides are the same: one tick on each
    if (past('2@3') && !w7) for (const [a, b] of [[A, Bc], [Bc, Cc], [Cc, A]]) { const m = mid(a, b), L = SD, n = [-(b[1] - a[1]) / L * .28, (b[0] - a[0]) / L * .28]; ln([m[0] - n[0], m[1] - n[1]], [m[0] + n[0], m[1] + n[1]], 'w', 1 - on(3, .3) * .65, on('2@3', .4), 10); }
    if (past('2@triangle') && !past(3)) for (const [a, b] of [[A, Bc], [Bc, Cc], [Cc, A]]) ln(a, b, 'w', 1, on('2@triangle', .8), 8);
    // your three lines
    if (past('3@standing')) { ring(k, V(Pp), at('3@standing'), 'w', 30, 120); }
    const now3 = past('3@5') ? 2 : past('3@4') ? 1 : 0, speak3 = t < s.u[2].e + .1;
    const fa = i => speak3 ? (now3 === i ? 1 : .45) : 1;
    const a3 = w12 ? (w13 ? .2 : .25) : w11 ? .25 : w10 ? (past('10@3') && !past('10@4') ? .25 : .2) : w9 ? 1 : w7 ? .25 : 1;
    const a4 = w7 ? .2 : 1, a5 = w12 ? .2 : w11 ? .25 : w10 ? (past('10@5') ? 1 : .25) : w7 ? .2 : 1;
    ln(Pp, A, 'b', a3 * fa(0), on('3@3', .45)); ln(Pp, Bc, 'g', a4 * fa(1), on('3@4', .45)); ln(Pp, Cc, 'n', a5 * fa(2), on('3@5', .45), past('10@5') && !w11 ? 13 : 9);
    if (past('3@3') && !w7) tg('3 m', mid(A, Pp), 'b', { k: on('3@3', .3), a: fa(0), dy: 58, z: 52 });
    if (past('3@4') && !w7) tg('4 m', mid(Pp, Bc), 'g', { k: on('3@4', .3), a: fa(1), dy: 58, z: 52 });
    if (past('3@5') && !w7) tg('5 m', mid(Pp, Cc, .48), 'n', { k: on('3@5', .3), a: fa(2), dx: 78, z: 52 });
    if (past('10@5') && !w11) tg('5', mid(Pp, Cc, .62), 'n', { k: on('10@5', .3), dx: 52, z: 60 });
    // how long?
    if (past('4@long') && !w6) for (const [p, dx, dy] of [[mid(A, Bc), 0, 60], [mid(A, Cc, .56), -76, -10], [mid(Bc, Cc, .56), 76, -10]]) tg('?', p, 'w', { k: on('4@long', .35), z: 70, dx, dy });
    // 3, 4, 5 is a triangle... but not these lines
    if (w6 && !w7) { const a = 1 - cl((t - at(7) + .2) / .2), G0 = [-2.6, 3.5], G1 = [1.4, 3.5], G2 = [-2.6, 6.5], q = on('6@famous', .7), bad = past('6@all'), col = bad ? 's' : 'w';
      if (past('6@famous')) { ln(G0, G1, bad ? 's' : 'g', a, cl(q * 3)); ln(G1, G2, bad ? 's' : 'n', a, cl(q * 3 - 1)); ln(G2, G0, bad ? 's' : 'b', a, cl(q * 3 - 2));
        tg('4', mid(G0, G1), bad ? 's' : 'g', { a, dy: 48, z: 46, k: cl(q * 3) }); tg('5', mid(G1, G2), bad ? 's' : 'n', { a, dx: 34, dy: -34, z: 46, k: cl(q * 3 - 1) }); tg('3', mid(G2, G0), col === 's' ? 's' : 'b', { a, dx: -44, z: 46, k: cl(q * 3 - 2) });
        if (past('6@right')) k.path([V([G0[0] + .45, G0[1]]), V([G0[0] + .45, G0[1] + .45]), V([G0[0], G0[1] + .45])], 'w', 6, { a: a * on('6@right', .3) }); }
      if (past('6@spot')) { ring(k, V(Pp), at('6@spot'), 'w', 24, 130); ring(k, V(Pp), at('6@spot') + .4, 'w', 24, 130); const p = P(Pp); k.disc('', p[0], p[1], 16, 'w', { a }); }
      if (bad) { const p = P([.4, 6.1]); k.cross(p[0], p[1], 38, 'r', on('6@all', .35), 15); } }
    // the copy, swung round corner 1
    if (past('7@corners') && !w9) { const p = P(A); k.disc('', p[0], p[1], 17, 'w', { k: on('7@corners', .3) }); }
    if (past('7@spin') && !w9) { const d = s.my.th(t) / rad; if (d > 1) { const a = 1 - on(8, .3) * .5; arc(A, 2.0, 60, 60 + d, 'w', a); arc(A, 2.0, 0, d, 'w', a * .0); if (past('7@60')) tg('60°', [2.55 * cos(90 * rad), 2.55 * sin(90 * rad)], 'w', { k: on('7@60', .3), a, z: 52 }); } }
    // this side lands on that one
    if (past('8@this') && !w9) { const fl = .6 + .4 * abs(sin((t - at('8@this')) * 5)); ln(A, Cc, 'g', past('8@lands') ? 1 : fl, on('8@this', .4), past('8@top') ? 18 : 12); if (past('8@that')) ring(k, V(mid(A, Cc)), at('8@that'), 'g', 30, 130); }
    // your 3 m line spins too
    if (past('9@spins')) { const u = eio((t - at('9@spins')) / .8), q = rot(Pp, u * PI / 3), a = w12 ? 1 : w11 ? .9 : w10 ? .3 : 1; ln(A, q, 'b', w13 ? .2 : a);
      if (!w10) { if (past('9@old')) tg('3', mid(A, Pp), 'b', { k: on('9@old', .3), dy: 52, z: 58 }); if (past('9@new')) tg('3', mid(A, q), 'b', { k: on('9@new', .3), dx: -46, z: 58 });
        if (past('9@60')) { arc(A, 1.15, ang(A, Pp), ang(A, P2), 'w', 1, 7, 1); tg('60°', [1.75 * cos(47 * rad), 1.75 * sin(47 * rad)], 'w', { k: on('9@60', .3), z: 44 }); } } }
    // ... so: a little triangle, every side 3
    if (past('9@little')) { const a = w11 ? .25 : w10 ? (past('10@4') && !past('10@right') ? .4 : 1) : 1; if (!w11) k.pts([P(A), P(Pp), P(P2)], 'w', 0, { a: .22 * on('9@little', .3) * a, fill: 'w', close: 1, casing: null }); ln(Pp, P2, 'w', w12 ? .2 : a, on('9@little', .45), past('10@3') && !past('10@4') ? 14 : 9);
      if (!w12) tg('3', mid(Pp, P2), 'w', { k: on('9@little', .3), a: w11 ? .3 : a, dx: past('10') ? -36 : 34, dy: past('10') ? -30 : -28, z: 58 }); }
    // the 4 m line, swung round with the copy
    if (past('10@next')) { const u = eio((t - at('10@next')) / .9), a = u * PI / 3, p0 = rot(Pp, a), p1 = rot(Bc, a); ln(p0, p1, 'g', w13 ? .2 : past('10@3') && !past('10@4') && u >= 1 ? .35 : 1, 1, past('10@4') && !past('10@5') ? 14 : 9);
      if (past('10@4') && !w13) tg('4', mid(P2, Cc, .5), 'g', { k: on('10@4', .3), dx: -44, dy: -20, z: 60 }); }
    if (past('10@right') && !w13) { const u = 1 / Math.hypot(Pp[0] - P2[0], Pp[1] - P2[1]), v = 1 / 4, e1 = [(Pp[0] - P2[0]) * u * .5, (Pp[1] - P2[1]) * u * .5], e2 = [(Cc[0] - P2[0]) * v * .5, (Cc[1] - P2[1]) * v * .5];
      k.path([V([P2[0] + e1[0], P2[1] + e1[1]]), V([P2[0] + e1[0] + e2[0], P2[1] + e1[1] + e2[1]]), V([P2[0] + e2[0], P2[1] + e2[1]])], 'w', 8, { a: w12 ? .25 : 1, k: on('10@right', .4) }); if (!w11) ring(k, V(P2), at('10@right'), 'w', 20, 100); }
    // 60 and 90 make 150
    if (w11 && !w12) { const a0 = ang(P2, A) + 360, a1 = ang(P2, Pp) + 360, a2 = ang(P2, Cc) + 360;
      if (past('11@60') && !past('11@150')) { arc(P2, .85, a0, a1, 'w', 1, 7, 1); tg('60°', [P2[0] + 1.45 * cos((a0 + a1) / 2 * rad), P2[1] + 1.45 * sin((a0 + a1) / 2 * rad)], 'w', { k: on('11@60', .3), z: 44 }); }
      if (past('11@90') && !past('11@150')) { arc(P2, .85, a1, a2, 'n', 1, 7, 1); tg('90°', [P2[0] + 1.35 * cos((a1 + a2) / 2 * rad), P2[1] + 1.35 * sin((a1 + a2) / 2 * rad)], 'n', { k: on('11@90', .3), z: 44 }); } }
    if (past('11@150') && !w13) { const a0 = ang(P2, A) + 360, a2 = ang(P2, Cc) + 360; arc(P2, .95, a0, a2, 'g', 1, 9, 1); tg('150°', [P2[0] + 1.75 * cos(-22 * rad), P2[1] + 1.75 * sin(-22 * rad)], 'g', { k: on('11@150', .35), z: 54 }); }
    // two sides and the angle: the third
    if (w12 && !w13) { ln(A, P2, 'b', 1, 1, 14); ln(P2, Cc, 'g', 1, 1, 14); tg('3', mid(A, P2), 'b', { dx: -46, z: 60, k: on('12@2', .3) }); if (past('12@last')) { ln(A, Cc, 'w', 1, on('12@last', .5), 14); tg('?', mid(A, Cc, .6), 'w', { k: on('12@last', .3), dx: 62, z: 76 }); } }
    if (w13) { const q = on('13@6.77', .5); ln(A, Cc, 'g', 1, 1, 14); ln(A, Bc, 'g', .9, q, 10); ln(Bc, Cc, 'g', .9, q, 10);
      if (past('13@6.77')) { tg('6.77 m', mid(A, Cc, .56), 'g', { k: on('13@6.77', .35), dx: -112, z: 58 }); tg('6.77 m', mid(A, Bc), 'g', { k: on('13@6.77', .35), dy: 58, z: 52 }); tg('6.77 m', mid(Bc, Cc), 'g', { k: on('13@6.77', .35), dx: 70, z: 52 }); } }
  },
});

// ------------------------------------------------------------------ 123 · a round raft. w = 60 kg, b = 70 kg, c = 90 kg. Angles are flat maths angles on the deck (0 = right, 90 = away)
const KG = [60, 70, 90], PC = ['b', 'g', 'n'], RP = 3.0, U = 1 / 36;
const circ = (a, r) => [r * cos(a * rad), r * sin(a * rad)];
F.QQ123 = lesson({
  ...BASE, n: 14, ask: 3, music: 'lofi*.55', cy: [900, 960, 672],
  facts: [['2@60', '', '60 kg', 'b'], ['2@70', '', '70 kg', 'g'], ['2@90', '', '90 kg', 'n']],
  cast: { w: ['s2 h:bob/black t:tee/teal l:navy f:brown lash nomark', 0, 0, 0, { look: 'none' }], b: ['s4 h:crop/brown t:hoodie/yellow l:navy f:brown nomark', 0, 0, 0, { look: 'none' }], c: ['s6 h:buzz/black t:vest/orange l:navy f:brown mo:black nomark', 0, 0, 0, { look: 'none' }] },
  acts: { 1: 'w:smile+rest, b:smile+rest, c:smile+rest', 3: 'w:worry+rest, b:worry+rest, c:worry+rest', 5: 'w:scared+stop2@heavy, b:scared+stop2@heavy, c:cringe+shrug@heavy', 6: 'w:neutral+rest, b:neutral+rest, c:neutral+rest', 12: 'w:happy+rest, b:happy+rest, c:happy+thumbs', 13: 'w:scared+chin+look>cam', 14: 'w:nerv+chin+look>cam, b:flat+rest+look>cam, c:flat+rest+look>cam' },
  work: [['7@cancel', 'level: the 3 arrows cancel out'], ['8@triangle', 'end to end: a closed triangle'], ['10@93', '60 to 70: {b|93°}'], ['11@138', '70 to 90: {g|138°}', '11@129', ',  90 to 60: {n|129°}']], answer: ['12@93', '93°, 138° and 129° apart'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, who = ['w', 'b', 'c'].map(q => s.P[q]), SC = [.92, 1, 1.14];
    water(s, -.52);
    const deck = G(C(3.45, 3.25, .7, '#0f468f', 0, -.71, 0, 48), texq(6.9, 6.9, (g, W, H) => { const u = W / 6.9; g.beginPath(); g.arc(W / 2, H / 2, W / 2 - 2, 0, TAU); g.save(); g.clip(); g.fillStyle = '#2064b8'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(200,232,255,.42)'; g.lineWidth = u * .035; for (let x = .3; x < 6.9; x += .42) { g.beginPath(); g.moveTo(x * u, 0); g.lineTo(x * u, H); g.stroke(); } g.restore(); }, 0, .012, 0, 0, { glow: 1, res: 110, cut: true }).rx(-PI / 2), T(3.45, .09, '#e4f1ff', 0, .0, 0, 48).rx(PI / 2), C(.17, .17, .05, '#ffffff!', 0, .02, 0, 20));
    s.add(deck);
    // where each one stands
    const go = [w(5, 'space') - .1, w(5, 'evenly') + .35], back_ = [w(10, 'read'), w(10, '93') + .1];
    // order: w (60 kg), b (70 kg), c (90 kg)
    const start = [250, 140, 20], even = [330, 210, 90], fin = [321, 228, 90];
    const ang = start.map((a, i) => track([[go[0], a], [go[1], even[i]], [back_[0], even[i]], [back_[1], fin[i]]]));
    const same = t => cl((t - w(5, 'same') + .1) / .3) * (1 - cl((t - w(5, 'heavy') + .1) / .3));
    const tilt = t => { let x = 0, y = 0; const m = same(t); ang.forEach((f, i) => { const kg = lerp(KG[i], 220 / 3, m), p = circ(f(t), 1); x += kg * p[0]; y += kg * p[1]; }); const L = Math.hypot(x, y), q = new THREE.Quaternion(); if (L > .05) q.setFromAxisAngle(new THREE.Vector3(-y / L, 0, -x / L), Math.min(.15, L * .0062) * (1 + .1 * sin(t * 3))); return { q, L }; };
    s.my = { ang, tilt, same };
    s.sfx.push({ n: 'swish', t: go[0], g: .3 }, { n: 'creak', t: w(5, 'heavy'), g: .5 }, { n: 'splash', t: w(5, 'tip'), g: .4 }, { n: 'slide', t: w(8, 'end'), g: .35 }, { n: 'wrong', t: w(8, 'cancel') - .25, g: .25 }, { n: 'ding', t: w(8, 'closed'), g: .3 }, { n: 'slide', t: back_[0], g: .35 }, { n: 'coin', t: w(12, '93'), g: .4 });
    const FACT = { at: [0, .6, 0], az: 0, el: 46, h: 14.6, fov: 22 }, WORK = { at: [0, .5, -.3], az: 0, el: 70, h: 21.6, fov: 16 }, LEVEL = { at: [0, .7, -.1], az: 0, el: 52, h: 18.2, fov: 16 }, Q = { az: -6, el: 10, h: 4.8, fov: 28 };
    const wp = circ(fin[0], RP);
    orbit(s, [front(s, SIGN('DRW', 'Keeping the raft level #123'), [0, .6, 0], 46), [{ t: 1.05 }, FACT, 1.5], ['5+-.8', { ...LEVEL, el: 40, h: 17.5 }, 1], ['6+-.4', WORK, 1.1], [{ t: w(12, 'answer') - .2 }, LEVEL, 1.2], [{ t: s.u[12].s - .75 }, { ...Q, at: [wp[0], 1.15, -wp[1]] }, .9]], .12);
    s.labA = t => 1 - cl((t - s.u[12].s + .7) / .35);
    return t => { const { q } = tilt(t); deck.quaternion.copy(q);
      const dim = t > w(8, 'end') - .2 && t < w(10, 'read') ? .3 : 1;
      who.forEach((P, i) => { const p = circ(ang[i](t), RP), v = new THREE.Vector3(p[0], .02, -p[1]).applyQuaternion(q); P.root.position.copy(v); P.root.scale.setScalar(SC[i]); P.root.rotation.set(0, P.cur.yaw, 0); P.root.quaternion.premultiply(q); P.root.op = dim; }); };
  },
  draw(k) {
    const { g, t, s, on, past, at } = k, X = s.my, { q, L } = X.tilt(t);
    const V = (p, y = .12) => { const v = new THREE.Vector3(p[0], y, -p[1]).applyQuaternion(q); return [v.x, v.y, v.z]; }, P = p => k.P(V(p));
    const ang = X.ang.map(f => f(t));
    // each one's weight, over their head
    if (past('2@60') && !past(14)) ['2@60', '2@70', '2@90'].forEach((wd, i) => { if (!past(wd)) return; const p = circ(ang[i], RP), m = X.same(t), a = t > at('8@end') - .2 && t < at('10@read') ? .25 : 1, bk = sin(ang[i] * rad) > .75; k.tag(m > .5 ? 'same' : KG[i] + ' kg', V(p, bk ? 1 : [1.95, 2.1, 2.4][i]), PC[i], { k: on(wd, .3), a, z: 48, dx: bk ? 130 : 0, dy: bk ? 0 : -26 }); });
    if (past('2@edge') && !past(3)) { const E = N(61, i => P(circ(i * 6, 3.45))); k.pts(E.slice(0, 1 + Math.round(60 * on('2@edge', .9))), 'w', 9, { a: 1 - on('2@weigh', .4) }); }
    // will it tip?
    if (past('3@tip') && !past(5)) k.tag('?', [0, 1.2, 0], 'w', { k: on('3@tip', .3), z: 100 });
    // the heavy end goes down
    if (past('5@tip') && !past(6)) { const p = P(circ(100, 4.15)); k.arrow(p[0] - 130, p[1] - 60, p[0] - 130, p[1] + 45, 'r', 13, { k: on('5@tip', .4), h: 36 }); k.tag('tips!', [p[0] - 130, p[1] - 108], 'r', { k: on('5@tip', .3), z: 56 }); }
    if (!past('6@arrow') || past(14)) return;
    // ---- the arrows: from the middle, then end to end, then back
    const u = eio((t - at('8@end') + .05) / .7), back_ = eio((t - at('10@read')) / 1.0), chain = u * (1 - back_);
    // the directions they point while chained: first as the people stand, then turned until the chain closes
    const c = eio((t - at('8@back') + .05) / .8), dir = past('10@read') ? [321, 228, 90] : past('8@end') ? [lerp(330, 321, c), lerp(210, 228, c), 90] : ang;
    const vec = dir.map((a, i) => circ(a, KG[i] * U * (1 + .7 * chain)));
    const tail = [[0, 0], vec[0], [vec[0][0] + vec[1][0], vec[0][1] + vec[1][1]]], off = [-.73, 2.0];
    const draw1 = i => { const wd = ['8@60', '8@70', '8@90'][i], v = vec[i];
      // each joins the chain at its own word
      const ui = eio((t - at(wd) + .15) / .6) * (1 - back_), a0 = [(tail[i][0] + off[0]) * ui, (tail[i][1] + off[1]) * ui], a1 = [a0[0] + v[0], a0[1] + v[1]];
      const p = P(a0), r = P(a1);
      const lit = past(10) && !past(11) ? (i === 2 ? .35 : 1) : past(11) && !past(12) ? (past('11@129') ? (i === 1 ? .35 : 1) : (i === 0 ? .35 : 1)) : past('8@end') && !past('8@cancel') && !past(wd) ? .45 : 1;
      k.arrow(p[0], p[1], r[0], r[1], PC[i], 14, { k: on('6@arrow', .6), a: lit, h: 40 });
      return [a0, a1]; };
    const ends = [0, 1, 2].map(draw1);
    // how long each one is
    if (past('6@long') && !past(10)) ends.forEach(([a, b], i) => { if (past('8@end') && !past(['8@60', '8@70', '8@90'][i])) return; const m = [lerp(a[0], b[0], .5), lerp(a[1], b[1], .5)], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), n = [-d[1] / l, d[0] / l]; const p = P(m), r = P([m[0] + n[0], m[1] + n[1]]), len = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1; k.tag(String(KG[i]), [p[0] + (r[0] - p[0]) / len * 62, p[1] + (r[1] - p[1]) / len * 62], PC[i], { k: on('6@long', .3), z: 48 }); });
    // not back where we started
    if (past('8@cancel') && !past('8@closed')) { const a = ends[2][1], b = ends[0][0], p = P(a), r = P(b), gap = Math.hypot(r[0] - p[0], r[1] - p[1]); k.disc('', r[0], r[1], 15, 'w', { k: on('8@cancel', .3) }); if (gap > 14) { k.seg(p[0], p[1], r[0], r[1], 'r', 9, { dash: [14, 12] }); k.tag('gap', [r[0] - 110, r[1] - 10], 'r', { z: 48, k: on('8@cancel', .3) }); } }
    if (past('8@closed') && !past('10@read')) { const r = P(ends[0][0]); k.disc('', r[0], r[1], 15, 'w'); ring(k, V(ends[0][0]), at('8@closed'), 'n', 20, 110); }
    if (past('9@1') && !past('10@read')) k.pts(ends.map(([a]) => P(a)), 'w', 0, { a: .25 * on('9@1', .3), fill: 'w', close: 1, casing: null });
    // the angles
    const arc = (a0, a1, r, lab, c2, wd, al = 1) => { if (!past(wd) || al <= 0) return; const Lp = N(30, i => P(circ(lerp(a0, a1, eo(on(wd, .5)) * i / 29), r))); k.pts([P([0, 0]), ...Lp], c2, 0, { a: .2 * al, fill: c2, close: 1, casing: null }); k.pts(Lp, c2, 8, { a: al }); k.tag(lab, V(circ((a0 + a1) / 2, r + .75)), c2, { k: on(wd, .35), z: 58, a: al }); };
    const fade = past(12) ? 1 : past('11') ? .45 : 1;
    arc(228, 321, .85, '93°', 'w', '10@93', fade);
    arc(90, 228, .7, '138°', 'g', '11@138', past('11@129') && !past(12) ? .45 : 1);
    arc(-39, 90, .7, '129°', 'n', '11@129');
    if (past('12@degrees')) { ring(k, [0, .1, 0], at('12@degrees'), 'n', 40, 420, 1.1); }
  },
});

// ------------------------------------------------------------------ 459 · seen from above. You're at 0, 0. A friend every 1.8 m on a square grid: 0, 45, 45 (behind), 90 and 135 degrees. The sixth is right next to you
const Gd = 1.8, FR = [[1, 0], [1, 1], [2, 2], [0, 2], [-1, 1]].map(([x, y]) => [x * Gd, y * Gd]), BUD = [-1.02, -.05], AN = [0, 45, 45, 90, 135], CR = 4.7;
F.QQ459 = lesson({
  ...BASE, n: 15, ask: 4, music: 'funk*.45', cy: [930, 960, 662],
  facts: [['2@quarter', 'camera', '90°', 'g'], ['3@next', 'beside you', '1', 'n'], ['3@edge', 'on the edge', 'counts', 'b']],
  cast: { y: ['s3 h:crop/brown t:tee/white l:navy f:brown nomark', 0, 0, 0, { look: 'none' }], f: ['s2 h:pigtails/brown t:dress/red l:navy f:brown lash nomark', BUD[0], -BUD[1], 0, { look: 'none' }],
    a: ['s4 h:spiky/black t:hoodie/yellow l:navy f:brown nomark', FR[0][0], -FR[0][1], 0, { look: 'none' }], b: ['s6 h:curly/black t:tee/teal l:navy f:brown nomark', FR[1][0], -FR[1][1], 0, { look: 'none' }], c: ['s1 h:long/blond t:puffer/purple l:navy f:brown lash nomark', FR[2][0], -FR[2][1], 0, { look: 'none' }], d: ['s5 h:afro/black t:shirt/green l:navy f:brown nomark', FR[3][0], -FR[3][1], 0, { look: 'none' }], e: ['s2 h:quiff/ginger t:stripe/orange/white l:navy f:brown nomark', FR[4][0], -FR[4][1], 0, { look: 'none' }] },
  acts: { 1: 'y:happy+phone, f:grin+thumbs, a:smile+wave, b:happy+rest, c:smile+wave, d:grin+rest, e:happy+wave', 3: 'f:grin+wave', 4: 'y:think+phone', 6: 'y:focus+phone, a:smile+rest, c:smile+rest, e:smile+rest, f:smile+rest', 13: 'y:happy+phone, a:happy+cheer, b:happy+cheer, c:happy+wave, d:happy+cheer, f:grin+cheer', 14: 'f:sleep+shrug+look>cam', 15: 'f:sleep+rest+look>cam' },
  work: [['8@0', 'angles: 0, 45, 45, 90, 135'], ['10@4', '0° to 90°: {g|4} friends'], ['11@4', '45° to 135°: {g|4} friends'], ['12@add', '{g|4} + the one beside you']], answer: ['13@5', '5 friends'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, who = ['a', 'b', 'c', 'd', 'e'].map(q => s.P[q]);
    // the floor: a square grid through you, so anyone can read off where each friend is
    s.add(texq(36, 36, (g, W, H) => { g.fillStyle = '#0d3a80'; g.fillRect(0, 0, W, H); const u = W / 36; for (let i = -10; i <= 10; i++) { g.strokeStyle = 'rgba(175,218,255,.3)'; g.lineWidth = u * .045; const p = (18 + i * Gd) * u; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, H); g.moveTo(0, p); g.lineTo(W, p); g.stroke(); } }, 0, -.02, 0, 0, { glow: 1, res: 48 }).rx(-PI / 2));
    // what the camera sees: a quarter of a circle. It points between a0 and a0 + 90
    const sec = [[0, 0], ...N(31, i => circ(i * 3, CR))], cone = poly(sec, .02, '#e0b445!'); cone.rotation.x = -PI / 2; const turn = G(cone); s.add(turn);
    const a0 = track([[w(2, 'quarter'), 45], [w(4, 'most') - .1, 45], [w(4, 'fit') + .2, 15], [w(4, 'photo') + .3, 70], [s.u[3].e + .6, 45], [w(9, 'spin') - .1, 45], [w(9, 'slowly') + .2, -30], [w(9, 'start') + .1, -30], [w(9, '0') + .15, 0], [w(11, 'spin') - .05, 0], [w(11, '135') + .1, 45]]);
    s.my = { a0, far: track([[w(6, 'far') - .15, 2], [w(6, 'far') + .5, 2.55], [w(6, 'away') + .45, 1.4], [w(6, 'direction') - .1, 2]]) };
    s.sfx.push({ n: 'swish', t: w(2, 'quarter'), g: .3 }, { n: 'slide', t: w(6, 'far') - .1, g: .35 }, { n: 'slide', t: w(9, 'spin'), g: .35 }, { n: 'slide', t: w(11, 'spin'), g: .4 }, { n: 'coin', t: w(12, 'add'), g: .35 }, { n: 'ding', t: w(13, '5'), g: .35 });
    const FACT = { at: [.55, .6, -1.5], az: 0, el: 52, h: 14.6, fov: 20 }, WORK = { at: [.55, .5, -1.65], az: 0, el: 62, h: 17.2, fov: 16 }, Q = { at: [BUD[0] / 2, 1.15, -BUD[1]], az: -6, el: 10, h: 5.1, fov: 28 };
    orbit(s, [front(s, SIGN('HUDSON RIVER TRADING', 'Fitting in the selfie #459'), [.55, .6, -1.5], 52), [{ t: 1.05 }, FACT, 1.5], ['6+-.8', WORK, 1.1], [{ t: s.u[13].s - .75 }, Q, .9]], .12);
    s.labA = t => 1 - cl((t - s.u[13].s + .7) / .35);
    return t => { const a = a0(t), show = cl((t - w(2, 'camera') + .1) / .4), q = cl((t - s.u[13].s + .8) / .5); turn.visible = show > 0 && q < 1; turn.rotation.y = a * rad; cone.op = .42 * show * (1 - q);
      const far = s.my.far(t) * Gd; s.P.c.root.position.set(far, 0, -far);
      // whoever is being talked about is bright, and who the camera misses is faint once it's counting
      const counting = t > w(9, '0') + .2 && t < s.u[13].s - .5;
      who.forEach((P, i) => { const inside = AN[i] >= a - .8 && AN[i] <= a + 90.8; let op = 1; if (counting) op = inside ? 1 : .35; if (t > w(12, 'add') - .1 && t < w(13, '5')) op = .4; const gone = cl((t - s.u[13].s + .75) / .45); P.root.op = op * (1 - gone); P.root.visible = gone < 1; P.root.rotation.set(0, P.cur.yaw, 0); });
      s.P.y.root.rotation.set(0, s.P.y.cur.yaw, 0); };
  },
  draw(k) {
    const { g, t, s, on, past, at } = k, X = s.my, a = X.a0(t), V = (p, y = .04) => [p[0], y, -p[1]], P = p => k.P(V(p));
    const far = X.far(t) * Gd, pos = i => i === 2 ? [far, far] : FR[i];
    if (past(14)) return;
    // the edges of what the camera sees
    if (past('2@camera')) { const al = on('2@camera', .4); for (const u of [a, a + 90]) k.line(V([0, 0]), V(circ(u, CR)), 'g', 7, { a: al }); k.path(N(31, i => V(circ(a + i * 3, CR))), 'g', 7, { a: al });
      if (past('2@quarter') && !past(6)) { const u = a + 45; k.tag('90°', V(circ(u, 1.25)), 'g', { k: on('2@quarter', .3), z: 56 }); k.path(N(19, i => V(circ(a + i * 5, .75))), 'g', 6, {}); } }
    { const p = P([0, 0]); k.tag('you', [p[0] + 20, p[1] + 58], 'w', { k: on('2@standing', .3), a: past(6) ? .7 : 1, z: 46 }); }
    if (past('3@next') && !past(6)) { const p = P(BUD); k.tag('always in', [p[0] - 130, p[1] + 58], 'n', { k: on('3@next', .3), z: 44 }); }
    if (past('4@most') && !past(5)) FR.forEach((p, i) => ring(k, V(p), at('4@most') + i * .12, 'w', 20, 90));
    // a line from you to each, and its angle
    if (past('7@line')) FR.forEach((_, i) => { const p = pos(i), q = cl((t - at('7@line') - i * .22) / .45); if (i === 1) return; const dim = past(9) ? .55 : 1; k.line(V([0, 0]), V(i === 2 ? p : p), 'w', 6, { k: q, a: dim }); });
    const lab = (i, txt, wd, dx, dy) => { if (!past(wd)) return; const p = P(pos(i)); const hot = past(8) && !past(9) ? (t - at(wd) < 1.4 ? 1 : .6) : 1; k.tag(txt, [p[0] + dx, p[1] + dy], 'w', { k: on(wd, .3), z: 50, a: hot }); };
    lab(0, '0°', '8@0', 14, 56); lab(1, '45°', '8@45', 96, 6); lab(2, '45°', '8@45', 96, -10); lab(3, '90°', '8@90', 92, -6); lab(4, '135°', '8@135', -14, 56);
    if (past('6@direction') && !past(7)) { k.line(V([0, 0]), V(circ(45, 6)), 'w', 7, { k: on('6@direction', .5), dash: [18, 13] }); }
    if (past('6@far') && !past('6@direction')) k.line(V([0, 0]), V([far, far]), 'w', 6, { dash: [12, 12] });
    // counting: a number beside each one the camera has
    const count = (i, n, wd, c = 'g') => { if (!past(wd)) return; const p = P(pos(i)); k.disc(String(n), p[0] + (i === 4 ? 66 : -62), p[1] - (i === 4 ? 100 : 96), 33, c, { k: on(wd, .3) }); };
    if (past('10@catches') && !past(11)) { count(0, 1, '10@0'); count(1, 2, '10@45'); count(2, 3, '10@45#2'); count(3, 4, '10@90'); }
    if (past(11) && !past(12)) { const gain = past('11@gain'), lose = past('11@lose'); if (past('11@4')) { count(1, 1, '11@4'); count(2, 2, '11@4'); count(3, 3, '11@4'); count(4, 4, '11@4'); }
      if (gain) { const p = P(pos(4)); k.tag('+1', [p[0], p[1] - 190], 'n', { k: on('11@gain', .3), z: 60 }); ring(k, V(pos(4)), at('11@gain'), 'n', 30, 110); }
      if (lose) { const p = P(pos(0)); k.tag('−1', [p[0] + 118, p[1] - 62], 'r', { k: on('11@lose', .3), z: 60 }); ring(k, V(pos(0)), at('11@lose'), 'r', 30, 110); } }
    if (past(12)) { [1, 2, 3].forEach((i, n) => count(i, n + 1, '12@4')); count(4, 4, '12@4');
      if (past('12@add')) { const p = P(BUD); k.disc('5', p[0] - 72, p[1] + 18, 40, 'n', { k: on('12@add', .35) }); ring(k, V(BUD), at('12@add'), 'n', 30, 130); } }
  },
});
export default F;
