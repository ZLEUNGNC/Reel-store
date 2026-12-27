// Video call: QQ403 gossip phones, QQ410 flatmates vote, QQ125 food on your face. Header as in b2_call_a.mjs; whoever says the quip (s.jk: 0 Maya, 1 Sam, 2 Liz) gets the big window. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [(x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: 46, y: top, w: 988, h: bot - top, cx: 46 + (988 - TWD - 28) / 2, cy: (top + bot) / 2, tile: i => [1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
// near the end the call switches to whoever is talking, the way these apps do: straight to a full window
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? 1 : 0;
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = i === s.jk ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { s.sfx.push({ n: 'pop', t: s.u[s.u.length - 2].s - .3, g: .5 }); const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h, q] = rect_(s, t, L, i), zg = lerp(-1.2, 3.2, q), zp = lerp(-.4, 5.4, q), a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * lerp(.56, .5, q), y + h * lerp(.46, .4, q), zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * lerp(1, 3.3 * (1 - .06 * Math.pow(1 - cl((t - s.u[s.u.length - 2].s + .3) / .35), 3)), q) * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t, S } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, L.x, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall, jk) => { s.jk = jk; people(s); s.add(Q(12, 14, wall + '!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
// where the window is now. ky spreads things out while the window is still tall
const geo = (s, t) => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), ky = 1 + .7 * Math.max(0, L.h / 658 - 1); return { L, c, ky, X: v => c[0] + U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const frame = (s, t) => { const Z = geo(s, t); pose(s, t, Z.L); const big = bigK(s, t); if (big) { s.TL[s.jk][1].scale.x *= .87; if (s.jk === 2) s.P.l.root.position.y -= .42; }
  // hands that hang below their own little window would show at the top of the next one down
  const v = new THREE.Vector3(); s.TL.forEach(([k], i) => { const p = s.P[k], y0 = wp(0, Z.L.tile(i)[1] + THT + 6)[1]; p.root.updateMatrixWorld(true); p.arms.forEach(a => { a.h.getWorldPosition(v); a.h.visible = (i === s.jk && big > 0) || v.y > y0; }); }); return Z; };
// something held up in front of whoever is joking, in the big window
const front = (o, L, fx, fy, sz = 1, z = 7) => { o.position.set(...wp(L.x + 764 * fx, L.y + L.h * fy, z)); o.scale.setScalar(Math.max(.01, sz) * (DZ - z) / DZ); };
const joking = s => s.u[s.u.length - 2].s - .3;
const word = (g, str, x, y, z, c, font = 'InterX') => { g.font = `${z}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y); };
const label = (str, w, h, c, x, y, z) => texq(U(w), U(h), (g, W, H) => word(g, str, W / 2, H * .54, H * .8, c), U(x), U(y), z, 0, { cut: true, res: 560, glow: 1 });
const span = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
const bust = bg => { const o = G(), halo = D(.555, '#4fe08c!', 0, .14, -.42, 48), disc = D(.5, bg + '!', 0, .14, -.4, 48); o.add(halo, disc); return Object.assign(o, { halo }); };
// ------------------------------------------------------------------ 403 · gossip. Six phones, each with six empty spots; a call is a wire, and both ends fill up with what the other one knows
const GC = ['#ff5d6c', '#ffb02e', '#39b8ff', '#43d675', '#b079ff', '#ff7ac4'], NM = ['A', 'B', 'C', 'D', 'E', 'F'];
const RING = [[0, -228], [235, -115], [0, 228], [235, 115], [-235, 115], [-235, -115]], HUB = [[0, 0], [0, -228], [245, -70], [165, 205], [-165, 205], [-245, -70]], MIDS = [[-105, -112], [105, -112], [-105, 128], [105, 128], [-295, 8], [295, 8]];
const phone = i => { const o = G(R(U(140), U(196), .1, '#0b0e16', 0, -U(98), -.06, .08), R(U(126), U(182), .04, '#f4f6ff!', 0, -U(91), -.015, .05), D(U(36), GC[i] + '!', 0, U(42), .02, 32), label(NM[i], 60, 52, '#ffffff', 0, 42, .03));
  const lit = N(6, j => { const x = U((j % 3 - 1) * 40), y = U(j < 3 ? -22 : -62); D(U(13), '#c3cadd!', x, y, .02, 20).in(o); return D(U(18), GC[j] + '!', x, y, .035, 24).in(o); }); return Object.assign(o, { lit }); };
const chat = () => G(R(1.9, 2.1, .12, '#0b0e16', 0, -1.05, -.08, .14), texq(1.76, 1.96, (g, w, h) => { g.fillStyle = '#e9edf7'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f9d63'; g.fillRect(0, 0, w, h * .2); word(g, 'GOSSIP CHAT', w / 2, h * .11, h * .09, '#ffffff'); GC.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(w * (.14 + i * .144), h * .31, w * .062, 0, TAU); g.fill(); word(g, NM[i], w * (.14 + i * .144), h * .315, w * .07, '#ffffff'); }); const bub = (x, y, bw, c, str) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, bw, h * .17, h * .06); g.fill(); word(g, str, x + bw / 2, y + h * .09, h * .082, '#10131c'); }; bub(w * .06, h * .43, w * .72, '#ffffff', 'guess what…'); bub(w * .24, h * .63, w * .7, '#b9f2cf', 'WHAT?!'); bub(w * .06, h * .81, w * .5, '#ffffff', 'omg'); }, 0, 0, .06, 0, { res: 380, glow: 1 }));
F.QQ403 = lesson({
  skin: SK.call, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'quirky*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@6', 'friends', '6', 'g'], ['3@2', 'per call', '2', 'b'], ['3@everything', 'they swap', 'everything', 'n']],
  work: [['6@5', 'all ring me: 5 + 4 = ', '6@9', '{r|9} calls'], ['7@2#2', 'other 2 ring in: {g|2} calls'], ['8@4', 'the middle 4 swap: {g|4} calls'], ['9@back', 'ring the 2 back: {g|2} calls']], answer: ['10@2#2', '2 + 4 + 2 = 8 calls'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:happy, s&l:smile', 3: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:smug+rest, s:sus', 8: 'l:happy+rest, m:think', 9: 's:happy', 10: 'l:happy+rest', 11: 'm:happy', 12: 's:smug+shrug, m&l:sus', 13: 's:grin, m:smile, l:laugh' },
  set(s) {
    stage(s, '#2b2350', 1); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const ph = N(6, i => phone(i)), wires = N(8, () => rod([0, 0, 0], [0, 1, 0], U(5), '#4fe08c!')), pkts = N(16, i => S(U(12), '#ffffff!', 0, 0, 0, 1)), ch = chat(); s.add(...ph, ...wires, ...pkts, ch);
    // every call: [when, who, who]. A phase starts with everybody knowing only their own
    const spread = (a, b, n) => N(n, i => a + (b - a) * (n > 1 ? i / (n - 1) : 0));
    const inn = spread(w(6, 'ring') - .15, w(6, '5') + .15, 5), ret = spread(w(6, '4') - .1, w(6, '9') - .35, 4);
    const P = s.P3 = [
      { t: 0, at: RING, calls: [[w(3, '2') + .1, 0, 1]] },
      { t: s.u[3].s - .15, at: RING, calls: [] },
      { t: s.u[5].s - .2, at: HUB, hub: 1, calls: [...inn.map((t, i) => [t, i + 1, 0]), ...ret.map((t, i) => [t, 0, i + 1])] },
      { t: s.u[6].s - .15, at: MIDS, calls: [[w(7, 'other') + .1, 4, 0], [w(7, 'first') - .1, 5, 1], [w(8, 'B') - .2, 0, 1], [w(8, 'D') - .2, 2, 3], [w(8, 'C#2') - .15, 0, 2], [w(8, 'D#2') - .15, 1, 3], [w(9, 'ring') + .1, 0, 4], [w(9, 'back') - .1, 1, 5]] },
    ];
    s.phase = t => { let k = 0; P.forEach((p, i) => { if (t >= p.t) k = i; }); return k; };
    s.pp = t => { const Z = geo(s, t), k = s.phase(t), m = k ? eio((t - P[k].t) / .5) : 1; return NM.map((_, i) => { const a = P[Math.max(0, k - 1)].at[i], b = P[k].at[i]; return [lerp(a[0], b[0], m), lerp(a[1], b[1], m) * Z.ky]; }); };
    for (const p of P) for (const c of p.calls) s.sfx.push({ n: 'click', t: c[0], g: .4 }); s.sfx.push({ n: 'pop', t: w(2, '6'), g: .4 }, { n: 'swoop', t: s.u[6].s, g: .3 }, { n: 'wrong', t: w(10, 'less'), g: .25 });
    return t => {
      const Z = frame(s, t), k = s.phase(t), p = P[k], pos = s.pp(t);
      const know = NM.map((_, i) => ({ set: new Set([i]), at: {} })); for (const [c, a, b] of p.calls) if (t >= c + .35) { const u = new Set([...know[a].set, ...know[b].set]); for (const q of [a, b]) { for (const j of u) if (!know[q].set.has(j)) know[q].at[j] = c + .35; know[q].set = new Set(u); } }
      ph.forEach((o, i) => { const q = cl((t - 1.15 - i * .09) / .35); o.visible = q > 0; const [x, y] = pos[i]; const ringing = p.calls.some(c => (c[1] === i || c[2] === i) && t >= c[0] && t < c[0] + .5); o.position.set(Z.X(x), Z.Y(y), 0); o.scale.setScalar(Math.max(.01, back(q))); o.rotation.z = ringing ? .06 * sin(t * 45) : 0;
        o.lit.forEach((d, j) => { const has = know[i].set.has(j); d.visible = has && (t > w(2, 'bit') - .1 + i * .08 || k > 0); if (!d.visible) return; const a = know[i].at[j]; d.scale.setScalar(a ? 1 + .7 * Math.max(0, 1 - (t - a) / .35) : 1); }); });
      // wires stay once a call is made; dots run both ways while it is on
      let w_ = 0, q_ = 0; const seen = new Set(); for (const [c, a, b] of p.calls) { if (t < c || w_ >= wires.length) continue; const A = [Z.X(pos[a][0]), Z.Y(pos[a][1]), -.25], B_ = [Z.X(pos[b][0]), Z.Y(pos[b][1]), -.25], key = [a, b].sort().join(''), q = cl((t - c) / .2); if (!seen.has(key)) { seen.add(key); const m = wires[w_++]; m.visible = true; setRod(m, A, [lerp(A[0], B_[0], q), lerp(A[1], B_[1], q), -.25]); const hot = t < c + .7 ? 1.8 : 1; m.scale.x = m.scale.z = hot; }
        if (t < c + .55 && q_ + 1 < pkts.length) { const f = eio((t - c) / .5); for (const [m, n] of [[A, B_], [B_, A]]) { const d = pkts[q_++]; d.visible = true; d.position.set(lerp(m[0], n[0], f), lerp(m[1], n[1], f), .2); } } }
      for (let i = w_; i < wires.length; i++) wires[i].visible = false; for (let i = q_; i < pkts.length; i++) pkts[i].visible = false;
      const j = cl((t - joking(s) - .35) / .35); ch.visible = j > 0; if (j > 0) { front(ch, Z.L, .5, .76, back(j)); ch.rotation.z = .02 * sin(t * 2); }
    };
  },
  draw(k) {
    const { s, t, on, past } = k, Z = geo(s, t), P = s.P3, ph = s.phase(t), pos = s.pp(t), W = (x, y) => Z.W(x, y), w = (n, q, o = 0) => s.wt(n, q) + o; app(k, Z.L);
    if (t < joking(s) + .3) {
      // the question, and the goal
      if (t >= w(4, 'fewest') - .1 && ph === 1) k.tag('everybody knows all 6?', W(0, 0), 'n', { k: on('4@everybody', .3), z: 46 });
      if (ph === 2) { const me = pos[0]; k.tag('me', W(me[0], me[1] - 118), 'g', { k: cl((t - P[2].t - .4) / .3), z: 46 }); const n = P[2].calls.filter(c => t >= c[0] + .1).length; if (n) k.tag(`calls: ${n}`, W(-255, -262 * Z.ky), n >= 9 ? 'r' : 'w', { z: 54 }); }
      if (ph === 3) {
        const calls = P[3].calls, n = calls.filter(c => t >= c[0] + .1).length;
        calls.forEach(([c, a, b], i) => { if (t < c + .1) return; const x = (pos[a][0] + pos[b][0]) / 2, y = (pos[a][1] + pos[b][1]) / 2 + (i > 5 ? 34 : i < 2 ? -22 : 0); const hi = span(t, i < 2 || i > 5 ? (i < 2 ? w(10, '2') : w(10, '2#2')) : w(10, '4'), i < 2 ? w(10, '4') : i < 6 ? w(10, '2#2') : w(10, 'proved'), .15); k.disc(String(i + 1), ...W(x, y), 27 + 9 * hi, hi > .5 ? 'n' : 'g', { k: cl((t - c - .1) / .25) }); });
        if (t >= w(7, '4') - .1 && t < s.u[8].s) { const a = span(t, w(7, '4') - .1, s.u[8].s - .3), m = 222 * Z.ky; k.pts([W(-188, -m), W(188, -m), W(188, m + 10), W(-188, m + 10)], 'g', 6, { close: 1, a, dash: [20, 16], casing: null }); }
        if (n) k.tag(`calls: ${n}`, W(0, -275 * Z.ky), n >= 8 ? 'n' : 'w', { z: 54 });
        if (t >= w(8, 'everything') - .1 && t < s.u[8].s) k.tag('all four know everything', W(0, 8 * Z.ky + 285), 'n', { k: on('8@everything', .3), z: 46, a: 1 - cl((t - s.u[8].s + .2) / .2) });
        if (past('10@less')) { const y = 285 * Z.ky; k.tag('7 calls? proved impossible', W(0, y), 'r', { k: on('10@less', .3), z: 46 }); }
      }
    }
    slide(k, Z.L, '#ffffff', '#5b1f4a');
  },
});
// ------------------------------------------------------------------ 410 · the vote. A see-saw with a 6-high stone on one side; flatmates' votes pile up on the other till it tips. Then all 24 orders, sorted by who tipped it
const V = [4, 3, 2, 1], VC = ['#ff5d6c', '#ffb02e', '#39b8ff', '#43d675'], BX4 = [-282, -94, 94, 282], UNIT = 32;
const PERM = (() => { const out = [], go = (a, r) => r.length ? r.forEach(x => go([...a, x], r.filter(y => y !== x))) : out.push(a); go([], [0, 1, 2, 3]); return out.map(o => { let sum = 0, piv = -1; for (const i of o) { sum += V[i]; if (sum >= 6) { piv = i; break; } } return { o, piv }; }); })();
const strip = ({ o, piv }) => { const g = G(); let x = -50; for (const i of o) { const wd = V[i] * 10; if (i === piv) g.add(B(U(wd + 5), U(52), .02, '#ffffff!', U(x + wd / 2), -U(26), -.02)); g.add(B(U(wd - 2), U(42), .05, i === piv ? VC[i] + '!' : shade(VC[i], .42), U(x + wd / 2), -U(21), 0)); x += wd; } return g; };
const vblock = i => { const n = V[i], o = G(); N(n, j => o.add(R(U(146), U(UNIT - 3), .3, VC[i], 0, U(j * UNIT), 0, .02))); o.add(label(String(n), 60, Math.min(56, n * UNIT + 8), '#ffffff', 0, n * UNIT / 2, .17)); return o; };
const binBag = (sz = 1) => G(C(.62, .5, 1.25, '#7f8ba3', 0, -.62, 0, 14), C(.67, .67, .12, '#5d6880', 0, .63, 0, 14), S(.5, '#23262f', -.12, .9, 0, 1).sc(1.1, .9, .8), S(.36, '#2d313c', .3, .98, .05, 1), C(.1, .1, .42, '#e8403a', -.38, 1.02, .2, 10).rz(.6), C(.09, .09, .38, '#39b8ff', .42, 1.08, .15, 10).rz(-.7), poly([[-.16, 0], [.16, 0], [0, .34]], .05, '#ffd23f', .05, 1.18, .25), label('BINS', 130, 60, '#ffffff', 0, -2, .66)).sc(sz);
const rcast = { r0: ['s1 h:curly/ginger t:tee/red l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], r1: ['s4 h:quiff/black t:shirt/yellow l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], r2: ['s6 h:bob/brown t:turtle/blue l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], r3: ['s3 h:side/blond t:tee/green l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }] };
F.QQ410 = lesson({
  skin: SK.call, n: 13, ask: 3, feats: ['Brainteasers', 'Probability', 'Interview questions'], mood: 'office', look: LOOK, music: 'heist*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@4', 'flatmates', '4', 'g'], ['2@3', 'votes', '4, 3, 2, 1', 'b'], ['2@6', 'to win', '6', 'r']],
  work: [['8@24', 'orders they can come in: {g|24}'], ['9@10', '4 votes: {r|10}', '9@6', '   3 votes: {g|6}'], ['9@2', '2 votes: {b|6}', '9@twice', '   1 vote: {n|2}'], ['10@better', '3 votes are no better than 2']], answer: ['11@10', '10 : 6 : 6 : 2 out of 24'],
  cast: { ...cast, ...rcast },
  acts: { 1: 'm:smile+rest, r0&r1&r2&r3:smile', 2: 'm:happy, r0:smug@4#2', 3: 'm:think+chin, r0&r1&r2&r3:think', 5: 's:think+chin, m&l:neutral', 6: 'l:sus+chin, s:worry, r3:happy@difference', 7: 'l:happy+rest, r0:grin@power', 8: 's:shock', 9: 'l:happy+rest, r0:smug@10, r1&r2:neutral, r3:sad@twice', 10: 's:sus+chin, r1:shock, r2:smug', 11: 'm:happy, r0:grin, r3:sad', 12: 's:flat+cross, m&l:sus', 13: 's:flat, m:smug, l:laugh' },
  set(s) {
    stage(s, '#243456', 1); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const busts = VC.map(c => bust(shade(c, .55))), folk = N(4, i => s.P['r' + i]); folk.forEach(p => { p.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = false; }); p.hips.children.forEach(m => { if (m.isMesh) m.visible = false; }); });
    const pips = V.map((n, i) => N(n, j => R(U(28), U(28), .1, VC[i] + '!', 0, 0, 0, .02))), blocks = N(4, i => vblock(i));
    const beam = R(U(590), U(18), .3, '#c9a06a', 0, -U(9), -.05, .03), foot = poly([[-U(48), 0], [U(48), 0], [0, U(54)]], .3, '#8b93a8'), stone = G(R(U(150), U(6 * UNIT - 8), .28, '#9aa3b8', 0, 0, 0, .05), label('6', 120, 96, '#1a2030', 0, 118, .16), label('TO WIN', 130, 34, '#1a2030', 0, 46, .16));
    const bin = binBag(.55), strips = PERM.map(strip), big = binBag(.92); s.add(...busts, ...pips.flat(), ...blocks, beam, foot, stone, bin, ...strips, big);
    // who steps on and when. Three goes: the 1 tipping it, then the 4 tipping it
    const G1 = [[w(6, 'about#2') - .05, 1], [w(6, 'often') - .05, 2], [w(6, 'makes') - .1, 3]], G2 = [[w(7, 'come') - .1, 1], [w(7, 'add') - .1, 2], [w(7, 'Whoever') - .05, 0]];
    s.goes = [{ a: s.u[5].s - .3, b: s.u[6].s - .25, list: G1 }, { a: s.u[6].s - .25, b: s.u[7].s - .2, list: G2 }];
    // where each strip goes: first a 6 by 4 grid, then a column under whoever tipped it
    const count = [0, 0, 0, 0]; const spot = PERM.map((p, i) => { const n = count[p.piv]++; return { g: [-305 + (i % 6) * 122, -18 + Math.floor(i / 6) * 92], c: [BX4[p.piv] + (n % 2 ? 45 : -45), -5 + Math.floor(n / 2) * 60], n }; });
    s.T4 = { grid: s.u[7].s - .2, sort: s.u[8].s - .25, say: [w(9, '4'), w(9, '3'), w(9, '2'), w(9, '1')] };
    if (process.env.DBG) console.log(JSON.stringify(s.goes), s.u.map(u => u.s.toFixed(1)).join(" "));
    for (const g of s.goes) for (const [t] of g.list) s.sfx.push({ n: 'thud', t: t + .45, g: .45 }); s.sfx.push({ n: 'pop', t: w(2, '4'), g: .4 }, { n: 'thud', t: w(2, '6') + .2, g: .5 }, { n: 'swish', t: s.T4.grid + .1, g: .5 }, { n: 'slide', t: s.T4.sort + .1, g: .5 }, ...s.T4.say.map(t => ({ n: 'coin', t, g: .35 })));
    return t => {
      const Z = frame(s, t), ky = Z.ky, T_ = s.T4;
      busts.forEach((o, i) => { const q = cl((t - 1.2 - i * .1) / .35), z = .84 * Math.max(.01, back(q)), x = Z.X(BX4[i]), hop = sin(PI * cl((t - [w(2, '4#2'), w(2, '3'), w(2, '2'), w(2, '1')][i]) / .4)) * .14 + sin(PI * cl((t - T_.say[i]) / .4)) * .14, y = Z.Y(-238 * ky) + hop; o.visible = q > 0; o.position.set(x, y, 0); o.scale.setScalar(z); const g = s.goes.find(g => t >= g.a && t < g.b); o.halo.visible = !!g && g.list[2][1] === i && t > g.list[2][0] + .5; const p = folk[i]; p.root.visible = q > 0; p.root.scale.setScalar(.82 * z / .84); p.root.position.set(x, y - 1.02 * z / .84 * .86, 0); });
      pips.forEach((row, i) => { const at = [w(2, '4#2'), w(2, '3'), w(2, '2'), w(2, '1')][i]; row.forEach((o, j) => { const q = cl((t - at - j * .09) / .25); o.visible = q > 0; o.position.set(Z.X(BX4[i] + (j - (V[i] - 1) / 2) * 34), Z.Y(-135 * ky) - U(14), 0); o.scale.setScalar(Math.max(.01, back(q))); }); });
      // the see-saw
      const show = t < T_.grid + .15, go = s.goes.find(g => t >= g.a && t < g.b), tip = go ? eio((t - go.list[2][0] - .42) / .3) : 0, th = lerp(.085, -.085, tip), PY = 262 * ky, cs = cos(th), sn = sin(th);
      const onBeam = (o, x, h) => { o.position.set(Z.X(x * cs - h * sn), Z.Y(PY) + U(x * sn + h * cs), .02); o.rotation.z = th; };
      beam.visible = foot.visible = show && t > 1.2; beam.position.set(Z.X(0), Z.Y(PY) - U(9), -.05); beam.rotation.z = th; foot.position.set(Z.X(0), Z.Y(PY + 62), 0);
      const sq = cl((t - w(2, '6') + .25) / .45); stone.visible = show && sq > 0; onBeam(stone, -200, 9 + 260 * (1 - ei(sq)));
      let h = 9; const used = [0, 0, 0, 0]; if (go) for (const [at, i] of go.list) { if (t < at) continue; used[i] = 1; const q = cl((t - at) / .45), o = blocks[i], e = eio(q); o.visible = show; onBeam(o, 200, h); if (q < 1) { const to = [o.position.x, o.position.y]; o.position.set(lerp(Z.X(BX4[i]), to[0], e), lerp(Z.Y(-135 * ky), to[1], e) + U(60) * sin(PI * e), .3); o.scale.setScalar(lerp(.35, 1, e)); } else o.scale.setScalar(1); h += V[i] * UNIT; }
      blocks.forEach((o, i) => { if (!used[i]) o.visible = false; });
      const bq = cl((t - w(2, 'vote') + .1) / .3) * (1 - cl((t - s.u[5].s + .4) / .25)); bin.visible = bq > 0; bin.position.set(Z.X(0), Z.Y(96 * ky), 0); bin.scale.setScalar(.6 * Math.max(.01, back(bq)));
      // the 24 orders
      strips.forEach((o, i) => { const q = cl((t - T_.grid - .15 - i * .045) / .25); o.visible = q > 0; if (!o.visible) return; const P_ = PERM[i], m = eio((t - T_.sort - .012 * i) / .6), a = spot[i].g, b = spot[i].c, named = t >= T_.say[P_.piv], same = t > w(10, '3') - .1 && t < s.u[10].s - .2 && (P_.piv === 1 || P_.piv === 2); o.position.set(Z.X(lerp(a[0], b[0], m)), Z.Y(lerp(a[1], b[1], m) * ky) + (same ? .06 * sin(t * 9) : 0), 0); const sz = lerp(1.08, .84, m) * (m >= 1 && !named ? .8 : 1) * Math.max(.01, back(q)); o.scale.set(sz, sz * lerp(1, 1.12, m), 1); });
      const j = cl((t - joking(s) - .35) / .35); big.visible = j > 0; if (j > 0) front(big, Z.L, .5, .86, .92 * back(j));
    };
  },
  draw(k) {
    const { s, t, on, past } = k, Z = geo(s, t), W = (x, y) => Z.W(x, y), ky = Z.ky, T_ = s.T4, w = (n, q, o = 0) => s.wt(n, q) + o; app(k, Z.L);
    if (t < joking(s) + .3) {
      if (t > w(2, 'vote') && t < s.u[5].s - .3) k.tag('vote: bins', W(0, 170 * ky), 'w', { k: cl((t - w(2, 'vote')) / .3), z: 44 });
      if (past('3@power') && t < s.u[4].s - .2) BX4.forEach((x, i) => k.tag('power?', W(x, -70 * ky), 'p', { k: cl((t - w(3, 'power') - i * .1) / .3), z: 44 }));
      if (t >= w(5, '10') - .1 && t < s.u[5].s + 1) { const off = 1 - cl((t - w(6, 'about#2') + .1) / .25); if (t < w(5, '40') - .1) k.tag('10 votes', W(0, -70 * ky), 'w', { k: on('5@10', .3), z: 56 }); ['40', '30', '20', '10'].forEach((n, i) => { const at = w(5, i === 3 ? '10#2' : n); if (t < at - .05) return; k.tag(n + '%?', W(BX4[i], -70 * ky), 'w', { k: cl((t - at) / .25), z: 48, a: off }); if (t > w(6, 'votes') - .1) { const [x, y] = W(BX4[i], -70 * ky); k.cross(x, y, 34, 'r', cl((t - w(6, 'votes') + .1) / .3) * off, 11); } }); }
      const go = s.goes.find(g => t >= g.a && t < g.b);
      if (go) { const done = go.list.filter(([at]) => t >= at + .42), sum = done.reduce((a, [, i]) => a + V[i], 0), last = go.list[2]; if (sum) k.tag(`${sum}`, W(200, 262 * ky - sum * UNIT - 58), sum >= 6 ? 'n' : 'w', { z: 58 }); if (t > last[0] + .65) k.tag('tips it!', W(Math.min(282, Math.max(-282, BX4[last[1]])), -100 * ky), 'n', { k: cl((t - last[0] - .65) / .3), z: 48 }); }
      if (t > T_.grid + .2 && t < T_.sort) k.tag('24 orders', W(0, -75 * ky), 'w', { k: on('8@24', .3), z: 56 });
      if (t > T_.sort) BX4.forEach((x, i) => { if (t < T_.say[i]) return; const same = (i === 1 || i === 2) && t > w(10, '3') - .1 && t < s.u[10].s - .2; k.tag(['10', '6', '6', '2'][i], W(x, -75 * ky), same ? 'n' : ['r', 'g', 'b', 'n'][i], { k: cl((t - T_.say[i]) / .3), z: same ? 68 : 58 }); });
      if (t > w(10, 'better') - .2 && t < s.u[10].s - .2) k.tag('=', W(0, -238 * ky), 'n', { k: on('10@better', .3), z: 70 });
    }
    slide(k, Z.L, '#ffffff', '#002b51');
  },
});
// ------------------------------------------------------------------ 125 · food on faces. The call itself: twenty little tiles, three with sauce on them, cameras going dark minute by minute
const SKIN = ['#f1c7a5', '#c98f65', '#8d5a3b', '#e8b48f', '#a9714b'], HAIR = ['#2b1d16', '#6b4126', '#d9a94a', '#15141a', '#a8492b'], TILE = ['#5a66b0', '#3f8f98', '#8a6aa8', '#57794e', '#8b6350'], FOOD = [5, 10, 16];
const sauce = (x, y, z, k) => G(S(k, '#ff2a14!', 0, 0, 0, 2).sc(1.15, .9, .35), S(k * .62, '#ff2a14!', k * .95, -k * .55, 0, 2).sc(1, 1, .35), S(k * .5, '#ffd814!', -k * .35, k * .2, k * .4, 2).sc(1.3, .8, .35), S(k * .36, '#ff2a14!', -k * .75, -k * .9, 0, 2).sc(1, 1.4, .35)).at(x, y, z);
const face = i => { const sk = SKIN[(i * 3 + 1) % 5], hr = HAIR[(i * 2 + (i >> 2)) % 5], long = i % 3 === 1, o = G();
  const bg = R(U(174), U(110), .03, TILE[(i + (i >> 2)) % 5] + '!', 0, -U(55), -.12, .03);
  const head = G(R(U(88), U(80), .12, sk, 0, -U(38), -.06, .07), R(U(96), U(27), .15, hr, 0, U(27), -.06, .04), long && R(U(20), U(70), .1, hr, -U(48), -U(28), -.05, .03), long && R(U(20), U(70), .1, hr, U(48), -U(28), -.05, .03), D(U(6), '#1b1626!', -U(19), U(9), .065, 16), D(U(6), '#1b1626!', U(19), U(9), .065, 16), R(U(28), U(7), .02, '#7a2b2b', 0, -U(24), .05, .01), R(U(60), U(14), .08, ['#ffc64d', '#e8e8f0', '#ff8fb1', '#43d675'][i % 4], 0, -U(55), -.06, .03));
  const dirt = sauce(U(i % 2 ? 24 : -24), -U(12), .08, U(17)), dark = G(R(U(174), U(110), .03, '#05070d!', 0, -U(55), 0, .03), D(U(34), '#3a4258!', -U(4), 0, .04, 32), R(U(34), U(24), .02, '#ffffff!', -U(9), -U(12), .05, .01), poly([[0, 0], [U(17), U(12)], [U(17), -U(12)]], .02, '#ffffff!', U(7), 0, .06), B(U(64), U(8), .02, '#ff4d5e!', 0, -U(4), .08).rz(.75)).at(0, 0, .16); o.add(bg, head, dirt, dark); return Object.assign(o, { bg, head, dirt, dark }); };
const napkin = () => G(R(.8, .8, .05, '#ffffff', 0, -.4, 0, .04), S(.14, '#ff2a14', .08, .05, .04, 1).sc(1.2, .9, .3), S(.07, '#ffd814', -.14, -.14, .05, 1).sc(1, 1, .3));
F.QQ125 = lesson({
  skin: SK.call, n: 12, ask: 4, feats: ['Brainteasers', 'Logic games', 'Daily challenges'], mood: 'office', look: LOOK, music: 'lofi*.6', cy: [960, 960, 960], y0: 968,
  facts: [['2@20', 'people', '20', 'g'], ['2@3', 'with food', '3', 'r'], ['3@sure', 'sure it\'s you?', 'camera off', 'b']],
  work: [['6@first', '1 with food: off at minute {g|1}'], ['8@second', '2 with food: off at minute {g|2}'], ['9@nothing', '3: nobody goes at minute {r|2}']], answer: ['10@third', 'all 3 go off in minute 3'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think, s:sus', 3: 'm:smug', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:sus+chin', 8: 's:happy', 9: 'l:think', 10: 'm:happy, s:happy', 11: 'l:flat+hips, m:shock, s:nerv', 12: 'l:flat+cross, m:cringe, s:sweat' },
  set(s) {
    stage(s, '#10192c', 2); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const tiles = N(20, i => face(i)), nap = napkin(); s.add(...tiles, nap);
    // Liz has had sauce on her face the whole call
    const mess = sauce(.115, -.085, .212, .058); let stuck = 0;
    const E = s.E5 = { one: s.u[5].s - .2, two: s.u[6].s - .2, three: s.u[8].s - .2, off1: w(6, 'off') - .1, off2: w(8, 'off') - .1, off3: w(10, 'off') - .1 };
    // who has food, and whose camera is off
    s.food = t => t >= E.one && t < E.two ? [5] : t >= E.two && t < E.three ? [5, 10] : FOOD;
    s.isOff = (i, t) => { if (t >= E.one && t < E.two) return i === 5 && t >= E.off1; if (t >= E.two && t < E.three) return (i === 5 || i === 10) && t >= E.off2; if (t >= E.three) return FOOD.includes(i) && t >= E.off3; return i === 5 && t >= w(3, 'camera') && t < w(3, 'camera') + 1.1; };
    s.tpos = (i, t) => { const Z = geo(s, t); return [(i % 4 - 1.5) * 184, (30 + (Math.floor(i / 4) - 2) * 120) * Z.ky]; };
    s.sfx.push({ n: 'pop', t: w(2, '20'), g: .4 }, { n: 'splash', t: w(2, '3'), g: .3 }, ...[w(3, 'camera'), E.off1, E.off2, E.off3].map(t => ({ n: 'click', t, g: .7 })));
    return t => {
      const Z = frame(s, t); if (!stuck) { s.P.l.head.add(mess); stuck = 1; }
      const fd = s.food(t);
      tiles.forEach((o, i) => { const q = cl((t - 1.05 - (i % 4 + Math.floor(i / 4)) * .08) / .3); o.visible = q > 0; const [x, y] = s.tpos(i, t); o.position.set(Z.X(x), Z.Y(y), 0); o.scale.setScalar(Math.max(.01, back(q))); o.bg.scale.y = Math.min(1.3, Z.ky);
        const has = fd.includes(i), at = FOOD.includes(i) ? w(2, '3') + FOOD.indexOf(i) * .2 : 0; o.dirt.visible = has && t >= at; if (o.dirt.visible) o.dirt.scale.setScalar(1 + .8 * Math.max(0, 1 - (t - at) / .3));
        const off = s.isOff(i, t); o.dark.visible = off; o.dark.scale.y = Math.min(1.3, Z.ky); });
      const j = cl((t - joking(s) - .35) / .35); nap.visible = j > 0; if (j > 0) { front(nap, Z.L, .72, .82, back(j)); nap.rotation.z = .2 + .05 * sin(t * 3); }
    };
  },
  draw(k) {
    const { g, s, t, on, past } = k, Z = geo(s, t), W = (x, y) => Z.W(x, y), ky = Z.ky, E = s.E5, w = (n, q, o = 0) => s.wt(n, q) + o; app(k, Z.L);
    if (t < joking(s)) {
      const at = i => W(...s.tpos(i, t)), ring = (i, c, a = 1) => { const [x, y] = at(i), hw = 89, hh = 55 * Math.min(1.3, ky) + 2; if (a > 0) k.pts([[x - hw, y - hh], [x + hw, y - hh], [x + hw, y + hh], [x - hw, y + hh]], c, 8, { close: 1, a, casing: null }); };
      const top = -296 * ky, head = (str, c, a, z = 52) => { if (a > 0) k.tag(str, W(0, top), c, { z, a, k: cl(a * 1.5) }); };
      // you can't see your own
      { const a = span(t, w(2, 'see') - .1, s.u[2].s - .2); if (a > 0) { ring(5, 'g', a); const [x, y] = at(5); k.tag('?', [x, y], 'g', { k: cl((t - w(2, 'own') + .1) / .25), z: 74, a }); head('the green one is you', 'g', a, 46); } }
      head('“at least 1 has food!”', 'w', span(t, w(3, 'least') - .2, w(3, 'minute') - .2), 48); head('every minute…', 'w', span(t, w(3, 'minute'), s.u[3].s - .3));
      head('when do they go off?', 'w', span(t, s.u[3].s, s.u[4].s), 46);
      const link = (a, b, c, q, off) => { if (q <= 0) return; const A = at(a), B_ = at(b), dx = B_[0] - A[0], dy = B_[1] - A[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = -uy * off, ny = ux * off; k.arrow(A[0] + ux * 58 + nx, A[1] + uy * 58 + ny, B_[0] - ux * 62 + nx, B_[1] - uy * 62 + ny, c, 9, { k: q }); };
      if (t >= E.one && t < E.two) { ring(5, 'g'); if (t >= w(6, 'see') - .1 && t < E.off1) for (let i = 0; i < 20; i++) if (i !== 5) { const [x, y] = at(i), q = cl((t - w(6, 'see') - i * .03) / .25); k.tick(x + 58, y - 24, 17, 'n', q, 9); } head(t < E.off1 ? (past('6@them') ? 'so it has to be me' : '1 with food') : 'minute 1: off', t < E.off1 ? 'w' : 'g', 1); }
      if (t >= E.two && t < E.three) { ring(5, 'g'); ring(10, 'g'); const a = cl((t - w(7, '1') + .2) / .3) * (1 - cl((t - E.off2) / .2)); link(5, 10, 'g', a, 16); link(10, 5, 'g', a, 16); head(t < w(7, '1') - .2 ? '2 with food' : t < w(7, 'nobody') - .1 ? 'each sees 1' : t < w(8, 'know') - .1 ? 'minute 1: nobody goes' : t < E.off2 ? 'so it’s me too' : 'minute 2: both off', t >= E.off2 ? 'g' : t >= w(7, 'nobody') - .1 && t < w(8, 'know') - .1 ? 'r' : 'w', 1); }
      if (t >= E.three) { FOOD.forEach(i => ring(i, 'g', 1)); const a = cl((t - w(9, '2') + .2) / .3) * (1 - cl((t - E.off3) / .2)); for (const [p, q] of [[5, 10], [10, 16], [16, 5]]) { link(p, q, 'g', a, 14); link(q, p, 'g', a, 14); } head(t < w(9, '2') - .2 ? '3 with food' : t < w(9, 'wait') - .1 ? 'each sees 2' : t < w(9, 'nothing') - .1 ? 'wait for minute 2…' : t < E.off3 ? 'minute 2: nothing' : 'minute 3: all 3 off', t >= E.off3 ? 'g' : t >= w(9, 'nothing') - .1 ? 'r' : 'w', 1); }
    }
    slide(k, Z.L, '#ffffff', '#141416');
  },
});
export default F;
