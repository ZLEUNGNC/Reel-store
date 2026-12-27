// Video call, sixth batch: QQ138 party jobs, QQ153 three friends and a clock, QQ180 the secret, QQ331 fair pay. Header as in b5_call_1.mjs; the big window goes to whoever says the joke. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [(x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: 46, y: top, w: 988, h: bot - top, cx: 46 + (988 - TWD - 28) / 2, cy: (top + bot) / 2, tile: i => [1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
// near the end the call switches to whoever is talking, the way these apps do: straight to a full window
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? 1 : 0;
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = s.TL[i][0] === s.JK ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { s.sfx.push({ n: 'pop', t: s.u[s.u.length - 2].s - .3, g: .5 }); const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h, q] = rect_(s, t, L, i), zg = lerp(-1.2, 3.2, q), zp = lerp(-.4, 5.4, q), a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * lerp(.56, .5, q), y + h * lerp(.46, .4, q), zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * lerp(1, 3.3 * (1 - .06 * Math.pow(1 - cl((t - s.u[s.u.length - 2].s + .3) / .35), 3)), q) * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t, S } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, L.x, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall, jk = 's') => { s.JK = jk; people(s); s.add(Q(12, 14, wall + '!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
// where the window is now. ky stretches heights while the window is still tall
const geo = (s, t) => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), ky = 1 + .5 * cl((L.h - 658) / 496); return { L, c, ky, X: v => c[0] + U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const frame = (s, t) => { const G_ = geo(s, t); pose(s, t, G_.L); if (bigK(s, t)) s.TL['msl'.indexOf(s.JK)][1].scale.x *= .86; return G_; };
// a block given by its edges, in window pixels
const slab = (c, d = .12) => G(B(1, 1, d, c, 0, -.5, 0));
const fit = (o, Z, x0, y0, x1, y1, z = 0) => { o.visible = x1 - x0 > 1 && y1 - y0 > 1; o.position.set(Z.X((x0 + x1) / 2), Z.Y((y0 + y1) / 2), z); o.scale.set(U(x1 - x0), U(y1 - y0), 1); };
// something held up in front of Sam in the big window
const front = (o, L, fx, fy, sz = 1, z = 7) => { o.position.set(...wp(L.x + 764 * fx, L.y + L.h * fy, z)); o.scale.setScalar(sz * (DZ - z) / DZ); };
const joking = s => s.u[s.u.length - 2].s - .3;
const word = (g, str, x, y, z, c, font = 'InterX') => { g.font = `${z}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y); };
const box2 = (k, x0, y0, x1, y1, c, w = 8, a = 1, fill) => k.pts([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, w, { close: 1, a, fill, casing: null });
const span = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
const hide = p => { p.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = false; }); p.hips.children.forEach(m => { if (m.isMesh) m.visible = false; }); };
const bust = (p, Z, x, y, sc, z = .1) => { p.root.scale.setScalar(sc); p.root.position.set(Z.X(x), Z.Y(y) - 1.42 * sc, z); };
const disc3 = (c, r, d = .05) => C(r, r, d, c, 0, 0, 0, 40).rx(PI / 2);
const note = (k, W, str, x, y, c, q, z = 40, o = {}) => { const [a, b] = W(x, y); return k.tag(str, [a, b], c, { k: q, z, ...o }); };
const text = (k, W, str, x, y, z, c, a = 1) => { if (a <= 0) return; const [u, v] = W(x, y); k.g.save(); k.g.globalAlpha *= a; word(k.g, str, u, v, z, c); k.g.restore(); };
const pop = (t, a, d = .3) => back(cl((t - a) / d));
// ------------------------------------------------------------------ 138 · getting ready. Eight job blocks: a map of arrows first, then they slide onto a timeline
const DUR = { A: 3, B: 7, C: 4, D: 8, E: 7, F: 8, G: 7, H: 6 }, JK8 = 'ABCDEFGH', ARW = ['AB', 'AC', 'CD', 'BF', 'DF', 'DG'], CHAIN = 'ACDF';
const GRAPH = { A: [-285, -60], B: [-95, -170], C: [-95, 40], D: [95, 40], F: [285, -170], G: [285, 40], E: [-95, 205], H: [95, 205] };
const PX = 29, T0 = -334, at_ = (q, start, row) => [T0 + start * PX + 2, T0 + (start + DUR[q]) * PX - 2, -232 + row * 64, 56];
F.QQ138 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Logic games'], mood: 'office', look: LOOK, music: 'lofi*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@8', 'jobs', '8', 'g'], ['3@arrows', 'arrow', 'wait for it', 'b'], ['3@minutes', 'numbers', 'minutes', 'w']],
  work: [['6@50', 'all on your own: {g|50}'], ['8@one', 'A, C, D, F must queue up'], ['9@3', '{g|3}', '9@4', ' + {g|4}', '9@8', ' + {g|8}', '9@8#2', ' + {g|8}', '9@23', ' = {g|23}'], ['11@No', 'no other line is longer']], answer: ['12@23', '23 minutes'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 4: 'm:think+chin', 6: 's:think+count', 7: 'l:sus+chin, s:worry', 8: 's:shock, l:happy+rest', 9: 'l:happy+point', 10: 's:think+show', 11: 'l:smug', 12: 'm:happy, l:happy, s:happy', 13: 's:happy+show, m&l:sus', 14: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#3b2450'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const C0 = { n: '#5c78d8', g: '#d98a1c' }, blk = [...JK8].map(q => { const a = slab(C0.n, .2), b = slab(C0.g, .2); s.add(a, b); return [a, b]; });
    const balloon = G(S(.42, '#ff4d5e', 0, 0, 0, 3).sc(1, 1.22, 1), C(.02, .09, .1, '#d9364a', 0, -.6, 0, 10), S(.08, '#ffb3bc', -.16, .2, .34, 2)), string = rod([0, 0, 0], [0, 1, 0], .012, '#f4f1e8'); s.add(balloon, string);
    const lerp4 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
    s.blocks = (G_, t) => [...JK8].map((q, i) => {
      const gr = [GRAPH[q][0] - 66, GRAPH[q][0] + 66, GRAPH[q][1] * G_.ky, 94];
      let x = 0; for (const p of JK8) { if (p === q) break; x += DUR[p]; }
      const one = [-340 + x * 13.6 + 1, -340 + (x + DUR[q]) * 13.6 - 1, 0, 84];
      const row = 'ACDFBGEH'.indexOf(q), flat = at_(q, 0, row);
      let v = gr; const go = (to, a, d = .55) => { v = lerp4(v, to, eio((t - a - i * .025) / d)); };
      go(one, w(6, 'own')); go(flat, w(6, 'loads'));
      // the chain pushes itself to the right, one "wait" at a time
      if (q === 'F') go(at_(q, 8, row), w(7, "D's")); if (q === 'D') go(at_(q, 4, row), w(7, 'C'), .45); if (q === 'F') go(at_(q, 12, row), w(7, 'C'), .45);
      if (q === 'C') go(at_(q, 3, row), w(7, 'A'), .4); if (q === 'D') go(at_(q, 7, row), w(7, 'A'), .4); if (q === 'F') go(at_(q, 15, row), w(7, 'A'), .4);
      const st = { A: 0, C: 3, D: 7, F: 15, B: 3, G: 15, E: 0, H: 0 }, fr = { B: 1, G: 2, E: 3, H: 4 }[q];
      if (CHAIN.includes(q)) go(at_(q, st[q], 0), w(8, 'one'));
      else { go(at_(q, 0, fr + .6), w(8, 'one')); go(at_(q, st[q], fr + .6), w(11, 'fit'), .7); }
      const gold = CHAIN.includes(q) && (t > w(7, { F: 'F', D: "D's", C: 'C', A: 'A' }[q])) || (t > w(6, '8') && t < w(7) && (q === 'D' || q === 'F'));
      let a = 1; if (!CHAIN.includes(q) && t > w(8) && t < w(10)) a = .28;
      return { q, x0: v[0], x1: v[1], y: v[2], h: v[3], gold, a };
    });
    s.sfx.push({ n: 'slide', t: w(6, 'own'), g: .4 }, { n: 'slide', t: w(6, 'loads'), g: .35 }, { n: 'wrong', t: w(7, 'But'), g: .3 }, { n: 'click', t: w(7, "D's"), g: .5 }, { n: 'click', t: w(7, 'C'), g: .5 }, { n: 'click', t: w(7, 'A'), g: .5 }, { n: 'slide', t: w(11, 'fit'), g: .35 }, { n: 'pop', t: w(13, 'balloon'), g: .5 });
    return t => {
      const Z = frame(s, t), J = joking(s), L = s.blocks(Z, t);
      L.forEach((b, i) => blk[i].forEach((o, j) => { fit(o, Z, b.x0, b.y - b.h / 2, b.x1, b.y + b.h / 2); if ((j === 1) !== b.gold) o.visible = false; }));
      balloon.visible = string.visible = t >= J; if (balloon.visible) { const u = pop(t, J + .05, .4), fx = .8 + .012 * sin(t * 1.7), fy = .27 + .012 * sin(t * 2.3); front(balloon, Z.L, fx, fy, Math.max(.01, .95 * u)); balloon.rotation.z = -.1 + .04 * sin(t * 1.7); const p = wp(Z.L.x + 764 * fx, Z.L.y + Z.L.h * fy + 88, 7), h = wp(Z.L.x + 764 * .66, Z.L.y + Z.L.h * .86, 7); setRod(string, h, p); }
    };
  },
  draw(k) {
    const { g, t, s, past, on } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, B_ = s.blocks(G_, t), by = Object.fromEntries(B_.map(b => [b.q, b])), mid = q => (by[q].x0 + by[q].x1) / 2;
    if (t > 2.2) {
      // the arrows, while the jobs are still a map
      const gA = 1 - cl((t - w(6, 'own') + .15) / .25);
      if (gA > 0) ARW.forEach(([a, b], i) => { const P = by[a], Q_ = by[b], same = Math.abs(P.y - Q_.y) < 8, [x0, y0] = W(P.x1 + 4, P.y + (same ? 0 : Math.sign(Q_.y - P.y) * 20)), [x1, y1] = W(Q_.x0 - 6, Q_.y - (same ? 0 : Math.sign(Q_.y - P.y) * 20)); const first = a + b === 'AC', q = first ? cl((t - w(2, "can't")) / .4) : cl((t - w(3, 'arrows') - i * .12) / .4); k.arrow(x0, y0, x1, y1, first && t < w(3) ? 'r' : 'w', 8, { k: q, a: gA, h: 24 }); });
      if (t > w(2, "can't") && t < w(3)) note(k, W, 'wait!', mid('C'), by.C.y - 76, 'r', on('2@start', .25), 40);
      B_.forEach((b, i) => { const one = b.x1 - b.x0, z = cl((b.h - 56) / 38); const q = cl((t - 2.25 - i * .07) / .2) * b.a; text(k, W, b.q, one > 60 && z < .5 ? b.x0 + 26 : mid(b.q), b.y + 2, lerp(38, one < 60 ? 34 : 54, z), '#ffffff', q);
        // minutes: under the block on the map, inside it on the timeline
        const m = cl((t - w(3, 'numbers') - i * .08) / .25) * b.a; if (t < w(6, 'own')) note(k, W, `${DUR[b.q]} min`, mid(b.q), b.y + 80, 'g', m, 38, { a: 1 - cl((t - w(6, 'own') + .2) / .2) }); else if (one > 80) text(k, W, String(DUR[b.q]), b.x1 - 30, b.y + 2, 34, '#ffe9b0', b.a); });
    }
    const ax = (n, a) => { if (a <= 0) return; const [x0, y] = W(T0, 262), [x1] = W(T0 + 23 * PX, 262); k.seg(x0, y, x1, y, 's', 5, { a }); for (const m of [0, 5, 10, 15, 20]) { const [x] = W(T0 + m * PX, 262); k.seg(x, y - 9, x, y + 9, 's', 4, { a }); text(k, W, String(m), T0 + m * PX, 292, 28, '#9fb0cc', a); } };
    ax(0, cl((t - w(6, 'loads') - .2) / .3) * (1 - cl((t - joking(s)) / .1)));
    if (past('6@own') && t < w(6, 'loads')) { note(k, W, '50 minutes', 0, -120, 'g', on('6@50', .3), 62); const u = cl((t - w(6, 'own') - .4) / 1.6), [x, y] = W(lerp(-340, 340, u), 80); g.save(); g.fillStyle = '#6fd3ff'; g.beginPath(); g.arc(x, y - 6, 17, 0, TAU); g.fill(); g.beginPath(); g.roundRect(x - 18, y + 14, 36, 34, 12); g.fill(); g.restore(); note(k, W, 'just me', 0, 158, 'b', on('6@own', .3), 38); }
    if (past('6@8') && t < w(7)) { note(k, W, '8 min?', T0 + 8 * PX + 100, by.D.y + 32, 'g', on('6@8', .25), 48); const [x, y] = W(T0 + 8 * PX, -268), [, y1] = W(0, 240); k.seg(x, y, x, lerp(y, y1, on('6@8', .3)), 'g', 6, { dash: [14, 12] }); }
    if (past('7@But') && t < w(8)) { const link = (a, b, q) => { if (q <= 0) return; const [x0, y0] = W(by[a].x1 - 16, by[a].y + 22), [x1, y1] = W(by[b].x0 + 16, by[b].y - 22); k.arrow(x0, y0, x1, y1, 'w', 8, { k: q, h: 20 }); }; link('D', 'F', on("7@D's", .3)); link('C', 'D', on('7@C', .3)); link('A', 'C', on('7@A', .3)); }
    // adding the chain up
    if (past('8@one') && t < w(10)) { note(k, W, 'one after another', -40, -150, 'g', on('8@after', .3), 44); [['3', 'A', 3], ['4', 'C', 7], ['8', 'D', 15], ['8#2', 'F', 23]].forEach(([q, j, sum], i) => { if (!past('9@' + q)) return; const b = by[j]; const [x0, y0] = W(b.x0 + 3, b.y - 36), [x1, y1] = W(b.x1 - 3, b.y + 36); box2(k, x0, y0, x1, y1, 'w', 6, cl((t - w(9, q)) / .2)); note(k, W, `${DUR[j]}`, mid(j), b.y + 80, 'g', on('9@' + q, .25), 52); }); const sum = past('9@23') ? 23 : past('9@8#2') ? 23 : past('9@8') ? 15 : past('9@4') ? 7 : past('9@3') ? 3 : 0; if (sum) note(k, W, `${sum} min`, 0, 130, 'g', 1, 84); }
    if (past('10@other') && t < w(11, 'fit')) note(k, W, 'and these?', 140, 30, 'b', on('10@other', .3), 48);
    if (past('11@fit')) { const [x, y] = W(T0 + 23 * PX + 4, -272), [, y1] = W(0, 250); k.seg(x, y, x, lerp(y, y1, on('11@No', .4)), 'n', 7, { dash: [16, 12] }); }
    if (past('11@No') && t < w(12)) note(k, W, 'all done by 23', 60, 130, 'n', on('11@longer', .3), 50);
    if (past('12@23')) note(k, W, '23 minutes', 0, 140, 'n', on('12@23', .3), 76);
    slide(k, L, '#ffffff', '#24102f');
  },
});
// ------------------------------------------------------------------ 153 · three friends, one clock. Each friend has a ring of the clock; a gold slice is the time you'd stand there
const LIST = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]], COL = ['#ff8fb1', '#6fd3ff', '#8ff0a4'], RING = [266, 207, 148], CX = 40;
const ang = m => m * PI / 30 - PI / 2, on_ = (m, r) => [CX + cos(ang(m)) * r, sin(ang(m)) * r];
F.QQ153 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Interview questions', 'Brainteasers', 'Logic games'], mood: 'office', look: LOOK, music: 'spy*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@3', 'friends', '3', 'g'], ['2@minutes', 'clock', 'minutes', 'b'], ['3@see', 'you want to see', 'all 3', 'n']],
  work: [['7@from', 'first ones: 0 to 5 = {g|5}'], ['9@from', 'drop the 0: 4 to 9 = {g|5}'], ['10@furthest', 'keep moving the one behind'], ['11@4', '20, 22, 24 = {g|4}']], answer: ['12@4', '4 minutes'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:smile', 4: 'm:think+chin', 6: 's:worry+headhold', 7: 'l:happy+rest', 8: 'l:happy+point', 9: 's:think', 10: 'l:smug', 11: 's:happy', 12: 'm:happy, l:happy, s:happy', 13: 's:smug+show, m&l:sus', 14: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#14424a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const face = G(disc3('#c9a04a', 2.08, .1).at(0, 0, -.2), disc3('#f6efdc', 1.99, .1).at(0, 0, -.14), ...N(60, i => { const big = i % 5 === 0, a = i * TAU / 60; return B(big ? .035 : .016, big ? .14 : .07, .02, '#3a3226', 0, big ? -.07 : -.035, 0).at(sin(a) * 1.87, cos(a) * 1.87, -.02).rz(-a); })); s.add(face);
    const phone = G(R(1.1, .42, .55, '#e0383e', 0, -.45, 0, .14), R(.7, .2, .5, '#c4262c', 0, -.08, 0, .08), disc3('#f6efdc', .17, .05).at(0, -.24, .28), ...N(8, i => S(.028, '#3a3226', cos(i * TAU / 9) * .11, -.24 + sin(i * TAU / 9) * .11, .34, 1)), R(1.15, .17, .2, '#e0383e', 0, .24, 0, .08), ...[-1, 1].map(q => R(.28, .28, .3, '#e0383e', q * .48, .1, 0, .1)), ...[-1, 1].map(q => B(.12, .14, .15, '#8a1a20', q * .24, .1, 0))); s.add(phone);
    // who is at which place in their list, and since when
    const at3 = s.wt(10), d = (s.u[9].e - at3) / 4.4;
    const Kf = [[0, [0, 0, 0]], [w(8, 'next'), [0, 1, 0]], [w(9, 'move'), [1, 1, 0]], [at3 + .5 * d, [1, 1, 1]], [at3 + 1.5 * d, [1, 2, 1]], [at3 + 2.5 * d, [2, 2, 1]], [at3 + 3.5 * d, [2, 3, 1]], [w(11, '20'), [3, 3, 1]], [w(11, '22'), [3, 3, 2]]];
    s.kf = t => { let i = 0; while (i + 1 < Kf.length && t >= Kf[i + 1][0]) i++; const a = Kf[Math.max(0, i - 1)], b = Kf[i], e = i ? eio((t - b[0]) / .3) : 1; return { a: a[1], b: b[1], e }; };
    Kf.slice(1).forEach(q => s.sfx.push({ n: 'click', t: q[0], g: .45 }));
    s.sfx.push({ n: 'tick', t: w(2, 'walking'), g: .4 }, { n: 'ding', t: w(11, '4'), g: .4 }, { n: 'ding', t: w(13, 'ring'), g: .6 });
    return t => {
      const Z = frame(s, t), J = joking(s); face.position.set(Z.X(CX), Z.Y(0), 0); face.scale.setScalar(1);
      phone.visible = t >= J; if (phone.visible) { front(phone, Z.L, .72, .8, Math.max(.01, 1.15 * pop(t, J + .05, .4))); phone.rotation.z = -.08 + (t > w(13, 'ring') ? .06 * sin(t * 40) * (1 - cl((t - w(13, 'ring') - .6) / .3)) : 0); }
    };
  },
  draw(k) {
    const { g, t, s, past, on } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const u2 = cl((t - w(2, 'friends')) / (s.u[1].e - w(2, 'friends') - .2)) * 31, walked = t > s.u[1].e ? 99 : u2;
    const wedge = (lo, hi, c, a = 1) => { if (a <= 0 || hi - lo <= 0) return; const [x, y] = W(CX, 0); g.save(); g.globalAlpha *= a; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 296, ang(lo), ang(hi)); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = '#8a5a00'; g.lineWidth = 6; g.stroke(); g.restore(); };
    const ringAt = (i, m, q = 1, c = '#1b1626', r = 33) => { if (q <= 0) return; const [x, y] = W(...on_(m, RING[i])); g.save(); g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.arc(x, y, r * back(q), 0, TAU); g.stroke(); g.restore(); };
    const { a, b, e } = s.kf(t), walking = past('7@first'), vals = i => lerp(LIST[i][a[i]], LIST[i][b[i]], e);
    const flick = past('6@try') && t < w(7); let pick = null;
    if (t > 2.3) {
      if (past('3@see') && t < w(4)) { wedge(9, 18, 'rgba(255,198,77,.55)', on('3@see', .3)); note(k, W, 'all 3 in here', CX + 190, -304, 'g', on('3@all', .3), 38); }
      if (flick) { const r = rng('mix' + Math.floor((t - w(6)) * 7)); pick = LIST.map(l => l[Math.floor(r() * l.length) % l.length]); wedge(Math.min(...pick), Math.max(...pick), 'rgba(160,140,200,.5)'); }
      if (walking) { const v = [0, 1, 2].map(vals), lo = Math.min(...v), hi = Math.max(...v), q = on('7@from', .5); wedge(lo, lerp(lo, hi, past('8') ? 1 : q), past('11@24') ? 'rgba(79,224,140,.65)' : 'rgba(255,190,60,.6)'); }
      // every time each friend goes past
      LIST.forEach((l, i) => l.forEach((m, j) => { const q = cl((walked - m) / 1.6); if (q <= 0) return; const [x, y] = W(...on_(m, RING[i])), gone = walking && j < b[i]; g.save(); g.globalAlpha *= gone ? .3 : 1; g.translate(x, y); const z = back(q); g.scale(z, z); g.fillStyle = COL[i]; g.strokeStyle = '#2a2233'; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 27, 0, TAU); g.fill(); g.stroke(); word(g, String(m), 0, 2, 31, '#14101c'); g.restore(); }));
      // the walkers
      if (walked < 31) [0, 1, 2].forEach(i => { const m = Math.min(30, walked), [x, y] = W(...on_(m, RING[i])), sw = sin(t * 14 + i) * 11, a_ = cl((t - w(2, 'friends')) / .2) * (1 - cl((walked - 29.5) / 1.5)); g.save(); g.globalAlpha *= a_; g.lineCap = 'round'; g.strokeStyle = '#1b1626'; g.lineWidth = 9; g.beginPath(); g.moveTo(x, y - 46); g.lineTo(x, y - 22); g.moveTo(x, y - 22); g.lineTo(x - sw, y); g.moveTo(x, y - 22); g.lineTo(x + sw, y); g.moveTo(x, y - 36); g.lineTo(x + sw * .8, y - 26); g.stroke(); g.fillStyle = COL[i]; g.beginPath(); g.arc(x, y - 60, 16, 0, TAU); g.fill(); g.lineWidth = 4; g.stroke(); g.restore(); });
      // the three lists
      LIST.forEach((l, i) => { const x = -224 + i * 80, [hx, hy] = W(x, -148); g.save(); g.fillStyle = '#10182a'; g.beginPath(); g.roundRect(hx - 37, hy - 44, 74, 370, 18); g.fill(); g.fillStyle = COL[i]; g.beginPath(); g.arc(hx, hy - 14, 17, 0, TAU); g.fill(); g.beginPath(); g.roundRect(hx - 22, hy + 6, 44, 24, [20, 20, 6, 6]); g.fill(); g.restore();
        l.forEach((m, j) => { const q = cl((walked - m) / 1.6); if (q <= 0) return; const [px, py] = W(x, -76 + j * 57), cur = walking && j === b[i], gone = walking && j < b[i]; g.save(); g.globalAlpha *= q; if (cur) { g.fillStyle = COL[i]; g.beginPath(); g.roundRect(px - 32, py - 26, 64, 52, 14); g.fill(); } word(g, String(m), px, py + 2, 42, cur ? '#10182a' : gone ? '#56627e' : '#ffffff'); g.restore(); if (gone) { const c = i === 1 && j === 0 ? on('8@cross', .3) : i === 0 && j === 0 ? on('9@move', .3) : 1; if (c > 0) k.seg(px - 30, py + 16, px - 30 + 60 * c, py + 16 - 32 * c, 'r', 8); } }); });
      if (pick) { pick.forEach((m, i) => ringAt(i, m)); note(k, W, past('6@80') ? '80 mixes!' : 'every mix?', CX + 70, 40, past('6@80') ? 'r' : 'w', on('6@try', .3), past('6@80') ? 46 : 38); }
      if (past('7@first') && t < w(8)) [0, 1, 2].forEach(i => ringAt(i, LIST[i][0], cl((t - w(7, ['4', '0', '5'][i])) / .25)));
      if (past('8@earliest') && t < w(8, 'next')) { ringAt(1, 0, on('8@earliest', .25), '#e0383e', 36); note(k, W, 'earliest', CX + 100, -250, 'r', on('8@earliest', .25), 38); }
      if (past('9@4#2') && t < w(9, 'move')) ringAt(0, 4, on('9@earliest', .25), '#e0383e', 36);
      if (walking && past('7@from') && !past('12@4')) { const v = [0, 1, 2].map(i => LIST[i][b[i]]), n = Math.max(...v) - Math.min(...v); if (e >= 1 || past('10')) note(k, W, `${n} min`, CX + 66, 4, n === 4 ? 'n' : 'g', 1, 50); }
      if (past('10@furthest') && t < w(11)) { const v = [0, 1, 2].map(i => LIST[i][b[i]]), i = v.indexOf(Math.min(...v)); ringAt(i, v[i], 1, '#e0383e', 36); }
      if (past('11@24')) [0, 1, 2].forEach(i => ringAt(i, [24, 20, 22][i], on('11@24', .3), '#0f7a42'));
      if (past('12@4')) note(k, W, '4 min', CX + 66, 4, 'n', on('12@4', .3), 66);
    }
    slide(k, L, '#ffffff', '#0d3238');
  },
});
// ------------------------------------------------------------------ 180 · who never finds out. Six desks round a clock; the secret travels desk to desk as an envelope
const PPL = 'ABCDEF', POS = [[-250, -112], [0, -208], [250, -112], [250, 134], [0, 214], [-250, 134]], MEET = [['AB', 1], ['BC', 2], ['CD', 3], ['DE', 2], ['EF', 1], ['FA', 4]], HUE = ['#c9793a', '#5a66b0', '#58aab2', '#a8577f', '#6d9a55', '#b07a5a'];
const envelope = () => G(R(.46, .3, .05, '#fffdf2', 0, -.15, 0, .03), poly([[-.22, .14], [.22, .14], [0, -.03]], .012, '#e3d9bd', 0, 0, .035), disc3('#ffb400', .055, .02).at(0, -.01, .05));
F.QQ180 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'office', look: LOOK, music: 'heist*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@secret', 'secret', 'only A', 'g'], ['2@meeting', 'meet someone who knows', 'you know', 'b']],
  work: [['8@tells', '1:00   A tells {g|B}'], ['9@tells', '2:00   B tells {g|C}'], ['10@tells', '3:00   C tells {g|D}'], ['10@tells#2', '4:00   A tells {g|F}']], answer: ['12@E', 'E never finds out'],
  cast: { ...cast, pA: ['s5 h:parted/black t:shirt/yellow l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], pB: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], pC: ['s3 h:bob/ginger t:turtle/red l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], pD: ['s7 h:curly/black t:hoodie/purple l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], pE: ['s1 h:spiky/ginger t:tee/blue l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], pF: ['s4 h:pony/black t:tee/green l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] },
  acts: { 1: 'm:smile+rest', 2: 'pA:smug', 4: 'm:think+chin', 6: 's:happy+show', 7: 'l:sus+chin', 8: 'pB:shock@tells, l:happy+rest', 9: 'pC:shock@tells, pD:neutral', 10: 'pD:shock@tells, pF:shock@tells#2', 11: 'pE:sad, s:think', 12: 'm:happy, pE:sad', 13: 'l:sad+cross, m&s:neutral', 14: 'm:smile, l:flat, s:laugh' },
  set(s) {
    stage(s, '#2c2c58', 'l'); const w = (n, q, o = 0) => s.wt(n, q) + o; const who = [...PPL].map(q => s.P['p' + q]); who.forEach(hide);
    const back_ = HUE.map(c => disc3(c + '!', .5)), desk = HUE.map(() => R(1.02, .2, .2, '#e8d9b8', 0, -.1, 0, .05)), env = N(6, envelope), fly = envelope(), demo = envelope(); s.add(...back_, ...desk, ...env, fly, demo);
    const clock = G(disc3('#c9a04a', .62, .08).at(0, 0, -.1), disc3('#f6efdc', .55, .08).at(0, 0, -.05), ...N(12, i => S(.025, '#3a3226', sin(i * TAU / 12) * .45, cos(i * TAU / 12) * .45, .05, 1))), hand = G(B(.06, .34, .03, '#1b1626', 0, 0, 0)).at(0, 0, .08), min = G(B(.035, .43, .02, '#d9362c', 0, 0, 0)).at(0, 0, .07); clock.add(min, hand, disc3('#1b1626', .06, .03).at(0, 0, .09)); s.add(clock);
    // when each one finds out, and the trips the envelope makes
    const got = { A: w(2, 'secret'), B: w(8, 'B') + .15, C: w(9, 'C') + .15, D: w(10, 'D') + .15, F: w(10, 'F') + .15 };
    const TRIP = [['A', 'B', w(8, 'tells')], ['B', 'C', w(9, 'tells')], ['C', 'D', w(10, 'tells')], ['A', 'F', w(10, 'tells#2')]];
    s.has = (q, t) => got[q] !== undefined && t >= got[q];
    s.hour = t => { let h = 0; [[w(8, '1'), 1], [w(9, '2'), 2], [w(10, '3'), 3], [w(10, '4'), 4]].forEach(([a, v]) => { h = lerp(h, v, eio((t - a) / .4)); }); return h; };
    s.spots = G_ => POS.map(([x, y]) => [x, y * G_.ky]);
    s.sfx.push({ n: 'paper', t: w(2, 'secret'), g: .5 }, ...TRIP.map(q => ({ n: 'swoop', t: q[2], g: .4 })), { n: 'wrong', t: w(11, 'early'), g: .35 });
    return t => {
      const Z = frame(s, t), J = joking(s), P = s.spots(Z);
      P.forEach(([x, y], i) => { const q = PPL[i]; back_[i].position.set(Z.X(x), Z.Y(y - 4), -.5); bust(who[i], Z, x, y - 2, .62, .1); desk[i].position.set(Z.X(x), Z.Y(y + 58), .6);
        const has = s.has(q, t); env[i].visible = has; env[i].position.set(Z.X(x + 52), Z.Y(y + 40), .95); env[i].scale.setScalar(.8 * Math.max(.01, has ? pop(t, got[q]) : 0)); env[i].rotation.z = -.14; });
      fly.visible = false; for (const [a, b, t0] of TRIP) { const u = (t - t0) / Math.max(.3, got[b] - t0); if (u > 0 && u < 1) { const p = P[PPL.indexOf(a)], q = P[PPL.indexOf(b)]; fly.visible = true; fly.position.set(Z.X(lerp(p[0], q[0], eio(u))), Z.Y(lerp(p[1], q[1], eio(u)) - 60 * sin(PI * u)), 1.4); fly.rotation.z = .3 * sin(u * 9); } }
      // the little example in the middle: one passes it to the other
      const d0 = w(2, 'meeting'), da = cl((t - d0) / .3) * (1 - cl((t - w(3)) / .2)); demo.visible = da > 0; if (da > 0) { const u = eio((t - w(2, 'find') + .2) / .5); demo.position.set(Z.X(lerp(-52, 52, u)), Z.Y(30 - 34 * sin(PI * u)), 1.2); demo.scale.setScalar(.9 * da); }
      const ca = cl((t - w(3, 'time')) / .3); clock.visible = ca > 0; clock.position.set(Z.X(0), Z.Y(4), 0); clock.scale.setScalar(Math.max(.01, back(ca)));
      const h = t < w(7) ? 0 : s.hour(t); hand.rotation.z = -h * TAU / 12; min.rotation.z = t < w(7) ? 0 : -h * TAU;
    };
  },
  draw(k) {
    const { g, t, s, past, on } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, P = s.spots(G_), of = q => P[PPL.indexOf(q)];
    if (t > 2.3) {
      // the meetings, with their times
      const LIT = { AB: ['8@At', 9], BC: ['9@At', 10], CD: ['10@At', '10@4'], FA: ['10@4', 11], EF: ['8@E', 9], DE: ['9@D', 10] };
      MEET.forEach(([m, h], i) => { const a = of(m[0]), b = of(m[1]), d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, q = cl((t - w(3, 'meetings') - i * .12) / .35); if (q <= 0) return;
        const [x0, y0] = W(a[0] + ux * 82, a[1] + uy * 82), [x1, y1] = W(b[0] - ux * 82, b[1] - uy * 82), [c0, c1] = LIT[m], lit = past(c0) && !(typeof c1 === 'string' ? past(c1) : past(String(c1))), early = past('11@early') && m.includes('E') && t < w(13), dud = m === 'EF' || m === 'DE', told = past(c0) && !dud;
        k.seg(x0, y0, lerp(x0, x1, q), lerp(y0, y1, q), early ? 'r' : lit ? (dud ? 'b' : 'g') : told ? 'g' : 's', early || lit ? 14 : 7);
        note(k, W, `${h}:00`, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, early ? 'r' : lit ? (dud ? 'b' : 'g') : 'w', cl((t - w(3, 'time') - i * .1) / .25), lit || early ? 48 : 40); });
      P.forEach(([x, y], i) => { const q = PPL[i], [bx, by] = W(x - 60, y - 48); if (s.has(q, t)) { const [cx, cy] = W(x, y - 4); g.save(); g.strokeStyle = '#ffc64d'; g.lineWidth = 11; g.beginPath(); g.arc(cx, cy, 82, 0, TAU); g.stroke(); g.restore(); } k.disc(q, bx, by, 29, 'w', { k: cl((t - 2.35 - i * .08) / .25) }); });
      // the example
      const da = cl((t - w(2, 'meeting')) / .3) * (1 - cl((t - w(3)) / .2)); if (da > 0) { g.save(); g.globalAlpha *= da; for (const q of [-1, 1]) { const [x, y] = W(q * 56, 74); g.fillStyle = q < 0 || past('2@find') ? '#ffc64d' : '#9fb0cc'; g.beginPath(); g.arc(x, y, 22, 0, TAU); g.fill(); g.beginPath(); g.roundRect(x - 28, y + 26, 56, 32, [24, 24, 8, 8]); g.fill(); } g.restore(); }
      if (past('2@secret') && t < w(3)) note(k, W, 'secret', of('A')[0] + 40, of('A')[1] - 112, 'g', on('2@secret', .3), 44);
      // the first guess
      if (past('6@joined') && t < w(7)) { P.forEach(([x, y], i) => { if (i === 0) return; const [cx, cy] = W(x, y - 4); g.save(); g.globalAlpha *= cl((t - w(6, 'joined') - i * .1) / .25); g.strokeStyle = '#ffc64d'; g.lineWidth = 9; g.setLineDash([18, 14]); g.beginPath(); g.arc(cx, cy, 82, 0, TAU); g.stroke(); g.restore(); }); note(k, W, 'all 6?', 0, 110, 'g', on('6@all', .3), 52); }
      if (past('8@neither') && t < w(9)) for (const q of ['E', 'F']) note(k, W, '?', of(q)[0] + 66, of(q)[1] - 52, 'b', on('8@neither', .3), 56);
      if (past('9@still') && t < w(10)) for (const q of ['D', 'E']) note(k, W, '?', of(q)[0] + 66, of(q)[1] - 52, 'b', on('9@still', .3), 56);
      if (past('11@early') && t < w(12)) note(k, W, 'too early!', 0, 112, 'r', on('11@early', .3), 46);
      if (past('12@E') && t < w(13)) { const [x, y] = W(of('E')[0], of('E')[1] - 4), q = on('12@E', .35); g.save(); g.strokeStyle = '#ff5a66'; g.lineWidth = 14; g.beginPath(); g.arc(x, y, 90 + 10 * sin(t * 6), -PI / 2, -PI / 2 + TAU * q); g.stroke(); g.restore(); note(k, W, 'E never hears', 0, 112, 'r', q, 46); }
    }
    slide(k, L, '#ffffff', '#1c1c44');
    if (bigK(s, t)) { const J = joking(s), q = pop(t, J + .05, .4); g.save(); g.globalAlpha = 1; const x = L.x + 764 * .76, y = L.y + L.h * .72; g.translate(x, y); g.rotate(.07); g.scale(Math.max(.01, q), Math.max(.01, q)); g.fillStyle = '#10131c'; g.beginPath(); g.roundRect(-92, -150, 184, 300, 30); g.fill(); g.fillStyle = '#eef2fb'; g.beginPath(); g.roundRect(-78, -132, 156, 264, 16); g.fill(); word(g, 'Messages', 0, -96, 29, '#10131c'); word(g, '0', 0, -5, 118, '#e0383e'); word(g, 'no new', 0, 82, 30, '#5a6478'); g.restore(); }
  },
});
// ------------------------------------------------------------------ 331 · fair pay. Five packers, each under their own stack of boxes; one price a box goes on every box
const BOXN = [3, 1, 10, 10, 1], WANT = [4, 8, 2, 2, 7], colX = i => -300 + i * 150;
const carton = () => G(B(1, 1, .22, '#c98f4e', 0, -.5, 0), B(.2, 1.01, .23, '#e9d3a0', 0, -.505, 0));
F.QQ331 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Mental maths', 'Interview questions', 'Brainteasers'], mood: 'office', look: LOOK, music: 'funk*.55', cy: [960, 960, 960], y0: 968,
  facts: [['2@3', 'hire', '3 of 5', 'g'], ['3@same', 'pay', 'same for every box', 'b']],
  work: [['6@£2', 'take both 10s (they want £2)'], ['8@£1.33', '3rd: £4 ÷ 3 = {g|£1.33} a box'], ['10@£7', 'others: £7+ a box, no'], ['11@23', '{g|23} boxes × £1.33']], answer: ['12@£30.67', '£30.67'],
  cast: { ...cast, p0: ['s5 h:parted/black t:shirt/yellow l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], p1: ['s2 h:curly/black t:hoodie/purple l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], p2: ['s3 h:bob/ginger t:turtle/red l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], p3: ['s7 h:crop/brown t:tee/blue l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], p4: ['s1 h:spiky/ginger t:tee/green l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }] },
  acts: { 1: 'm:smile+rest', 2: 'm:think', 4: 'm:think+chin', 6: 's:smug+point, p2&p3:happy', 7: 'l:sus+chin, s:worry', 8: 'l:happy+rest, p0:happy', 9: 's:shock, p2&p3:love', 10: 'l:flat, p1&p4:sad', 11: 's:think', 12: 'm:happy, p0&p2&p3:happy, p1&p4:sad', 13: 's:happy+show, m&l:sus', 14: 'm:smile, l:laugh, s:smug' },
  set(s) {
    stage(s, '#24384f'); const w = (n, q, o = 0) => s.wt(n, q) + o; const who = N(5, i => s.P['p' + i]); who.forEach(hide);
    const stacks = BOXN.map(n => N(n, () => { const c = carton(); s.add(c); return c; })), belt = N(5, () => slab('#4a5468', .3)), mini = G(carton(), texq(.8, .5, (g, a, b) => { g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(0, 0, a, b, b * .2); g.fill(); word(g, '£7', a / 2, b * .55, b * .72, '#1b2440'); }, 0, -.02, .15, 0, { res: 500, glow: 1 })); s.add(...belt, mini);
    s.bh = G_ => 29 * G_.ky; s.base = G_ => 112 * G_.ky;
    // when box j of packer i lands
    s.land = (i, j) => w(2, 'different') + i * .1 + j * .09;
    s.sfx.push({ n: 'thud', t: w(2, 'different'), g: .35 }, { n: 'coin', t: w(2, 'lowest'), g: .4 }, { n: 'coin', t: w(8, '£1.33'), g: .45 }, { n: 'coin', t: w(9, '£1.33'), g: .45 }, { n: 'wrong', t: w(10, 'worse'), g: .35 });
    return t => {
      const Z = frame(s, t), J = joking(s), bh = s.bh(Z), y0 = s.base(Z);
      who.forEach((p, i) => { bust(p, Z, colX(i), y0 + 76 * Z.ky, .62); fit(belt[i], Z, colX(i) - 66, y0, colX(i) + 66, y0 + 16, .7); });
      stacks.forEach((st, i) => st.forEach((c, j) => { const u = cl((t - s.land(i, j)) / .25), drop = 130 * (1 - eo(u)); fit(c, Z, colX(i) - 56, y0 - (j + 1) * bh + 2 - drop, colX(i) + 56, y0 - j * bh - 2 - drop, .5); c.visible = u > 0; }));
      mini.visible = t >= J; if (mini.visible) { front(mini, Z.L, .72, .8, Math.max(.01, pop(t, J + .05, .4))); mini.rotation.set(.12, -.3, -.06); }
    };
  },
  draw(k) {
    const { g, t, s, past, on } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, bh = s.bh(G_), y0 = s.base(G_), ky = G_.ky, top = i => y0 - BOXN[i] * bh;
    const hired = i => (i === 2 || i === 3) && past('6@fastest') || i === 0 && past('8@best'), head = -272 * ky;
    const frameOf = (i, c, a, wd = 8) => { if (a <= 0) return; const [x0, yA] = W(colX(i) - 70, top(i) - 12), [x1, yB] = W(colX(i) + 70, y0 + 196 * ky); box2(k, x0, yA, x1, yB, c, wd, a); };
    if (t > 2.3) {
      // the price written on every box
      BOXN.forEach((n, i) => N(n, j => { const y = y0 - (j + .5) * bh; let str = null, c = '#2a1a06', a = 1;
        if (past('3@same') && t < w(6)) { str = '£?'; a = cl((t - w(3, 'same') - (i + j) * .05) / .2); }
        const fast = i === 2 || i === 3; if (i === 0 && past('8@£1.33')) { str = '£1.33'; a = cl((t - w(8, '£1.33') - j * .08) / .2); } if (fast && past('9@£1.33')) { str = '£1.33'; a = cl((t - w(9, '£1.33') - j * .06) / .2); } if (fast && past('6@£2') && !past('9@£1.33')) { str = '£?'; a = .8; }
        if (str && a > 0) text(k, W, str, colX(i), y + 1, 26, c, a); }));
      BOXN.forEach((n, i) => { if (t > s.land(i, n - 1)) note(k, W, `${n}`, colX(i), top(i) - 32, 'w', cl((t - s.land(i, n - 1)) / .2), 40); });
      // the lowest each one will take
      WANT.forEach((v, i) => { const q = cl((t - w(2, 'lowest') - i * .1) / .25); text(k, W, 'wants', colX(i), y0 + 137 * ky, 28, '#9fb0cc', q); note(k, W, `£${v}`, colX(i), y0 + 172 * ky, 'g', q, 46); });
      if (past('2@3') && t < w(2, 'different')) note(k, W, 'hire any 3', 0, -110 * ky, 'g', on('2@3', .3), 56);
      for (let i = 0; i < 5; i++) if (hired(i)) frameOf(i, 'n', on(i ? '6@fastest' : '8@best', .3));
      if (past('6@both') && t < w(7)) note(k, W, '2 hired', 150 * .5, head, 'n', on('6@both', .3), 48);
      if (past('7@third') && t < w(8)) { const i = [0, 1, 4][Math.floor((t - w(7, 'third')) / .45) % 3]; frameOf(i, 'g', 1, 9); note(k, W, '3rd one sets the price', 0, head, 'g', on('7@third', .3), 48); }
      if (past('8@best') && t < w(9)) note(k, W, past('8@£1.33') ? '£4 ÷ 3 = £1.33 a box' : '3 boxes for £4', 0, head, 'g', on('8@best', .3), 48);
      if (past('9@£1.33') && t < w(10)) { note(k, W, '£1.33 a box for all', 0, head, 'g', on('9@£1.33', .3), 48); for (const i of [2, 3]) note(k, W, '£13.33', colX(i), top(i) - 86, 'n', on('9@10', .3), 42); }
      if (past('10@other') && t < w(11)) { for (const i of [1, 4]) { frameOf(i, 'r', on('10@other', .3)); note(k, W, `£${WANT[i]} a box`, colX(i), -64 * ky - (i === 4 ? 0 : 70), 'r', on('10@£7', .3), 40); } note(k, W, past('10@worse') ? '21 × £7 = £147' : 'the other 2?', 0, head, 'r', on('10@other', .3), 48); }
      if (past('11@23') && t < w(12)) { note(k, W, '10 + 10 + 3 = 23 boxes', 0, head, 'g', on('11@23', .3), 48); }
      if (past('12@£30.67') && t < w(13)) { note(k, W, 'total £30.67', 0, head, 'n', on('12@£30.67', .3), 60); }
      if (past('12@£30.67')) for (const i of [0, 2, 3]) note(k, W, i ? '£13.33' : '£4', colX(i), top(i) - 86, 'n', on('12@£30.67', .3), 42);
    }
    slide(k, L, '#ffffff', '#14263c');
  },
});
export default F;
