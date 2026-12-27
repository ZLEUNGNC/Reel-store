// Video call: QQ311 don't invite the boss, QQ71 two tables, QQ328 cheapest barbecue. Header as in b5_call_1.mjs; whoever makes the joke gets the big window. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE, rr } from '../../core/base2.mjs'; import { lesson, view, hs } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { board } from '../../core/flat.mjs';
const LOOK = { sun: [-.3, .7, 1], key: [1.08, 1.05, 1.02], sky: [.54, .56, .64], ground: [.38, .36, .38], bgt: [.06, .08, .14], bgb: [.06, .08, .14], bloom: .12, vig: 0, ao: .4, aor: .25, sat: 1.08 }; const F = {}; const WHO = { m: ['Maya', '#ff8fb1'], s: ['Sam', '#6fd3ff'], l: ['Liz', '#8ff0a4'] };
// the camera never moves, so a point on the screen is a point in the scene. PU pixels = 1 unit at z = 0
const DZ = 20, PU = 960 / Math.tan(17 * PI / 180) / DZ, wp = (x, y, z = 0) => { const k = (DZ - z) / DZ; return [(x - 540) / PU * k, (960 - y) / PU * k, z]; };
const cast = { m: ['s5 h:long/black t:hoodie/purple/white l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }], s: ['s2 h:crop/brown t:tee/teal l:navy nomark', 0, 0, 0, { to: 'cam', nolook: 1 }], l: ['s7 h:bun/black t:tee/orange l:navy nomark lash', 0, 0, 0, { to: 'cam', nolook: 1 }] };
const TWD = 196, THT = 158;   // one person's window
const layout = (s, t, y0) => { const q = eio((t - s.M.q) / .8), p = s.pin(t), top = lerp(lerp(212, 508, q), 296, p), bot = lerp(1366, y0 - 14, p); return { x: 46, y: top, w: 988, h: bot - top, cx: 46 + (988 - TWD - 28) / 2, cy: (top + bot) / 2, tile: i => [1034 - TWD - 14, top + 16 + i * (THT + 14)] }; };
// near the end the call switches to whoever is talking, the way these apps do: straight to a full window
const bigK = (s, t) => t >= s.u[s.u.length - 2].s - .3 ? 1 : 0;
const rect_ = (s, t, L, i) => { const [x, y] = L.tile(i), k = s.TL[i][0] === s.jk ? bigK(s, t) : 0; return [lerp(x, L.x, k), lerp(y, L.y, k), lerp(TWD, L.w - TWD - 28, k), lerp(THT, L.h, k), k]; };
const people = s => { s.sfx.push({ n: 'pop', t: s.u[s.u.length - 2].s - .3, g: .5 }); const rooms = { m: '#5a66b0', s: '#58aab2', l: '#b07a5a' }; s.TL = Object.keys(rooms).map((k, i) => { const bg = Q(TWD / PU * 1.13, THT / PU * 1.2, rooms[k] + '!', 0, 0, 0), sh = B(.3, .03, .02, '#ffffff', -.28, .2, .05), g = G(bg, sh, ...N(4, j => B(.05, .13 + .03 * (j % 3), .03, ['#ffc64d', '#ff8fb1', '#ffffff', '#4fe08c'][j], -.38 + j * .065, .23, .05))); s.add(g); s.P[k].root.scale.setScalar(.98); return [k, g]; }); };
const pose = (s, t, L) => s.TL.forEach(([k, g], i) => { const [x, y, w, h, q] = rect_(s, t, L, i), zg = lerp(-1.2, 3.2, q), zp = lerp(-.4, 5.4, q), a = wp(x + w / 2, y + h / 2, zg), b = wp(x + w * lerp(.56, .5, q), y + h * lerp(.46, .4, q), zp); g.position.set(...a); g.scale.setScalar(Math.max(w / TWD, h / THT) * (DZ - zg) / (DZ + 1.2)); const sc = .98 * lerp(1, 3.3 * (1 - .06 * Math.pow(1 - cl((t - s.u[s.u.length - 2].s + .3) / .35), 3)), q) * (DZ - zp) / (DZ + .4); s.P[k].root.scale.setScalar(sc); s.P[k].root.position.set(b[0], b[1] - 1.42 * sc, b[2]); });
// everything outside the windows is the app
const app = (k, L) => { const { g, s, t, S } = k; g.save(); g.fillStyle = '#0d1220'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(L.x, L.y, L.w - TWD - 28, L.h, 26); const R_ = s.TL.map((q, i) => rect_(s, t, L, i)), big = R_.some(q => q[4] > 0); R_.forEach(([x, y, w, h, q]) => { if (!q) g.roundRect(x, y, TWD, THT, 16); }); g.fill('evenodd'); if (big) { const i = R_.findIndex(q => q[4] > 0), [x, y] = L.tile(i); g.fillStyle = '#131a2c'; if (R_[i][4] >= 1) { g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.fill(); } } g.restore(); s.TL.forEach(([w], i) => { const [x, y, TWD, THT] = R_[i], u = s.speaker(t), on = u && u.who === w; g.save(); g.lineWidth = on ? 7 : 3; g.strokeStyle = on ? '#4fe08c' : '#3a4a6e'; g.beginPath(); g.roundRect(x, y, TWD, THT, 16); g.stroke(); g.font = '24px InterB'; const tw = g.measureText(WHO[w][0]).width; g.fillStyle = 'rgba(8,12,22,.85)'; g.beginPath(); g.roundRect(x + 8, y + THT - 40, tw + 22, 33, 9); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(WHO[w][0], x + 19, y + THT - 22); g.restore(); }); g.globalAlpha *= 1 - cl(bigK(s, t) * 3); };
// opening: the firm's slide fills the screen, then shrinks into the shared window and lifts away
const slide = (k, L, c, bg) => { const { g, s, t } = k, q = eio((t - .95) / .9), a = 1 - cl((t - 1.75) / .35); if (a <= 0) return; const x = lerp(0, L.x, q), y = lerp(0, L.y, q), w = lerp(1080, L.w, q), h = lerp(1920, L.h, q); g.save(); g.globalAlpha *= a; g.fillStyle = bg; g.beginPath(); g.roundRect(x, y, w, h, 26 * q); g.fill(); const bw = Math.min(w * .8, h * .8), bh = bw * .52; board(g, s, x + w / 2 - bw / 2, y + h * .43 - bh / 2, bw, bh, c, { font: 'InterX', fz: .085, lw: .92, lh: .46, ly: .34, ty: .8 }); g.restore(); };
// everything in the shared picture is measured in pixels from the middle of that window, y down
const U = v => v / PU;
const stage = (s, wall) => { people(s); s.add(Q(12, 14, wall + '!', 0, 0, -2.5)); view(s, [[{ t: 0 }, [0, 0, DZ], [0, 0, 0], 34, 0]], 0); };
// where the window is now. ky stretches heights while the window is still tall
const geo = (s, t) => { const L = layout(s, t, 968), c = wp(L.cx, L.cy), ky = 1 + .5 * cl((L.h - 658) / 496); return { L, c, ky, X: v => c[0] + U(v), Y: v => c[1] - U(v), W: (x, y) => [L.cx + x, L.cy + y] }; };
const frame = (s, t) => { const G_ = geo(s, t); pose(s, t, G_.L); if (bigK(s, t)) { const i = s.TL.findIndex(q => q[0] === s.jk); s.TL[i][1].scale.x *= .86; if (i === 2) s.P.l.root.position.y -= .42; else s.P[s.jk].root.position.y -= s.low || .36; } hands(s, G_.L); return G_; };
// hands hang lower than their own little window, and would show at the top of the next one down
const hands = (s, L) => { const v = new THREE.Vector3(); s.TL.forEach(([k], i) => { const p = s.P[k], y0 = wp(0, L.tile(i)[1] + THT + 6)[1]; p.root.updateMatrixWorld(true); p.arms.forEach(a => { a.h.getWorldPosition(v); a.h.visible = k === s.jk && bigK(s, s.t_) > 0 || v.y > y0; }); }); };
// a block given by its edges, in window pixels
const slab = (c, d = .12) => G(B(1, 1, d, c, 0, -.5, 0));
const fit = (o, Z, x0, y0, x1, y1, z = 0) => { o.visible = x1 - x0 > 1 && y1 - y0 > 1; o.position.set(Z.X((x0 + x1) / 2), Z.Y((y0 + y1) / 2), z); o.scale.set(U(x1 - x0), U(y1 - y0), 1); };
// something held up in front of Sam in the big window
const front = (o, L, fx, fy, sz = 1, z = 7) => { o.position.set(...wp(L.x + 764 * fx, L.y + L.h * fy, z)); o.scale.setScalar(sz * (DZ - z) / DZ); };
const joking = s => s.u[s.u.length - 2].s - .3;
const word = (g, str, x, y, z, c, font = 'InterX') => { g.font = `${z}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y); };
const box2 = (k, x0, y0, x1, y1, c, w = 8, a = 1, fill) => k.pts([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c, w, { close: 1, a, fill, casing: null });
const span = (t, a, b, d = .25) => cl((t - a) / d) * (1 - cl((t - b) / d));
// ---- shared by these three: a little person, seen from the front (about 100 pixels tall around its own middle)
const guy = (cols, { skin = '#e8b48a', hair = '#3a2a20', tie } = {}) => { const bodies = cols.map(c => G(C(U(22), U(35), U(50), c, 0, U(-50), 0, 16), S(U(22), c, 0, U(-2), 0, 2))), o = G(...bodies, S(U(29), skin, 0, U(28), 0, 2), S(U(30), hair, 0, U(38), U(-9), 2), ...[-1, 1].map(q => S(U(4), '#1b1626', U(q * 10), U(29), U(28), 1)), B(U(14), U(3), U(3), '#7a3b30', 0, U(14), U(28)), tie && poly([[U(-7), U(8)], [U(7), U(8)], [U(11), U(-28)], [0, U(-40)], [U(-11), U(-28)]], U(5), tie, 0, 0, U(34)), tie && poly([[U(-18), U(12)], [0, U(-4)], [U(18), U(12)]], U(4), '#ffffff', 0, 0, U(31))); o.paint = i => bodies.forEach((b, j) => b.visible = i === j); o.paint(0); return o; };
const partyHat = (c = '#ff5f8f') => G(C(U(2), U(21), U(44), c, 0, 0, 0, 16), C(U(12), U(15), U(8), '#ffd23f', 0, U(14), 0, 16), S(U(8), '#ffffff', 0, U(46), 0, 1));
const pop_ = (t, a, d = .3) => Math.max(.001, back(cl((t - a) / d)));
// ------------------------------------------------------------------ 311 · don't invite the boss. The office tree as little people; whoever is invited gets a party hat
const AT = [[0, -200], [-190, -60], [190, -60], [-285, 88], [-95, 88], [95, 88], [285, 88], [-322, 234], [-200, 234]], BOSS = [-1, 0, 0, 1, 1, 2, 2, 3, 3], LEAF = [4, 5, 6, 7, 8], MID_ = [1, 2, 3], ROW = [[0], [1, 2], [3, 4, 5, 6], [7, 8]];
F.QQ311 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'office', look: LOOK, music: 'funk*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@people', 'at work', '9', 'g'], ['3@boss', 'boss there', '= they stay home', 'r']],
  work: [['6@row', 'by row: ', '6@5', '1 + 4 = {r|5}'], ['8@invite', 'nobody under them: invite {g|5}'], ['9@bosses', 'their {r|3} bosses stay home'], ['11@come', 'the big boss can come: {n|+1}']], answer: ['12@6', 'the most is 6 people'],
  cast: { ...cast, s: ['s2 h:crop/brown t:tee/teal l:navy nomark hat:party', 0, 0, 0, { to: 'cam', nolook: 1 }] },
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:worry', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:sus+chin, s:worry', 8: 's:happy', 9: 'l:smug', 10: 's:think', 11: 'l:happy+rest', 12: 'm:happy, l:happy, s:happy', 13: 's:shock+rest, m&l:sus', 14: 'm:smile, l:laugh, s:nerv' },
  set(s) {
    s.jk = 's'; s.low = .62; stage(s, '#2b2350'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const folk = AT.map((p, i) => guy(['#6c8cff', '#7b8196', '#4fbf7a'], { skin: ['#f0c29a', '#b9784f', '#e8b48a', '#8a5638', '#f3cba6', '#c98d63', '#e8b48a', '#a86c46', '#f0c29a'][i], hair: ['#d8d8de', '#2a1c16', '#7a4a22', '#14100e', '#c9702e', '#2a1c16', '#e0b64a', '#3a2a20', '#14100e'][i], tie: i === 0 ? '#e0383e' : MID_.includes(i) ? '#ffc64d' : null }));
    const hats = AT.map((p, i) => partyHat(['#ff5f8f', '#4fd2ff', '#ff5f8f', '#4fd2ff', '#ff5f8f', '#4fe08c', '#b78bff', '#ffb13d', '#4fd2ff'][i])), halos = AT.map(() => D(U(64), '#ffc64d!', 0, 0, U(-50), 32)), links = AT.map((p, i) => i ? [rod([0, 0, 0], [0, 1, 0], U(5), '#8fa3dd'), rod([0, 0, 0], [0, 1, 0], U(8), '#ff5560!')] : null);
    const balloon = c => G(S(U(30), c, 0, 0, 0, 2).sc(1, 1.2, 1), B(U(3), U(80), U(3), '#c9d2ee', 0, U(-112), 0)), bal = [balloon('#ff5f8f'), balloon('#ffc64d'), balloon('#4fe08c')];
    const big = G(guy(['#6c8cff'], { skin: '#f0c29a', hair: '#d8d8de', tie: '#e0383e' }), partyHat('#ff5f8f').at(0, U(60), 0));
    s.add(...halos, ...links.filter(Boolean).flat(), ...folk, ...hats, ...bal, big);
    // ---- who wears a hat (is coming), from when to when
    const E = s.E = { demoA: w(3, 'nobody'), demoB: w(3, 'boss'), demoX: w(3, 'there'), gone: w(4) - .15, row1: w(6, 'Invite'), skip: w(6, 'skip'), row3: w(6, 'so'), skip2: w(6, 'so') + .45, clear: w(7, 'better'), leaf: w(7, 'people'), one: w(7, '1'), inv: w(8, 'invite'), bosses: w(9, 'bosses'), three: w(9, '3'), big: w(10, 'big'), dir: w(11, 'directly'), come: w(11, 'come'), six: w(12, '6') };
    const on = AT.map(() => []); on[4].push([E.demoA, E.demoX]); on[1].push([E.demoB, E.gone]); on[0].push([E.row1, E.clear]); [3, 4, 5, 6].forEach((i, j) => on[i].push([E.row3 + j * .08, E.clear])); LEAF.forEach((i, j) => on[i].push([E.inv + j * .13, 1e9])); on[0].push([E.come, 1e9]);
    const out = AT.map(() => []); out[4].push([E.demoX, E.gone]); [1, 2].forEach(i => out[i].push([E.skip, E.clear])); [7, 8].forEach(i => out[i].push([E.skip2, E.clear])); MID_.forEach((i, j) => out[i].push([E.bosses + j * .14, 1e9]));
    const inn = s.inn = (L_, t) => L_.find(q => t >= q[0] && t < q[1]); s.on_ = on; s.out_ = out;
    s.pt = (G_, i) => [AT[i][0], AT[i][1] * G_.ky + 8 * (G_.ky - 1)];
    s.sfx.push(...LEAF.map((i, j) => ({ n: 'pop', t: E.inv + j * .13, g: .35 })), { n: 'wrong', t: E.demoX, g: .3 }, { n: 'wrong', t: E.bosses, g: .3 }, { n: 'coin', t: E.come, g: .4 });
    return t => {
      s.t_ = t; const Z = frame(s, t), sz = 1.18 + (Z.ky - 1) * .4;
      folk.forEach((o, i) => { const [x, y] = s.pt(Z, i), a = 1.9 + i * .07, hop = t > E.six && on[i].some(q => inn([q], t)) ? 9 * abs(sin((t - E.six) * 7 + i)) * (1 - cl((t - E.six - 1.4) / .4)) : 0; o.visible = t > a; o.position.set(Z.X(x), Z.Y(y - hop), 0); o.scale.setScalar(sz * pop_(t, a)); o.paint(inn(out[i], t) ? 1 : inn(on[i], t) ? 2 : 0); o.rotation.y = .12 * sin(t * 1.3 + i);
        const h = hats[i], q = inn(on[i], t), off = on[i].find(q => t >= q[1] && t < q[1] + .5); h.visible = !!(q || off); if (q) { const k = cl((t - q[0]) / .3); h.position.set(Z.X(x), Z.Y(y - hop - 50 * sz - 90 * (1 - eo(k))), U(10)); h.rotation.z = -.14; } else if (off) { const k = (t - off[1]) / .5; h.position.set(Z.X(x + 90 * k), Z.Y(y - 50 * sz - 130 * sin(PI * k * .8)), U(10)); h.rotation.z = -.14 - 5 * k; } h.scale.setScalar(sz * cl((t - (q ? q[0] : 0)) / .12));
        const gold = LEAF.includes(i) && t > E.leaf + LEAF.indexOf(i) * .08 && t < E.inv + LEAF.indexOf(i) * .13 ? 1 : 0, boss = i === 0 && t > E.big && t < E.come + .5 ? 1 : 0, red = MID_.includes(i) && t > E.three && t < E.three + 1.1 ? 1 : 0, demo = (i === 1 && t > E.demoB && t < E.demoX + .5) ? 1 : 0; const h_ = halos[i]; h_.visible = !!(gold || boss || red || demo); h_.position.set(Z.X(x), Z.Y(y), U(-50)); h_.scale.setScalar(sz * (1 + .07 * sin(t * 6)));
        if (links[i]) { const [px, py] = s.pt(Z, BOSS[i]), g = cl((t - w(2, 'whose') + .15 - i * .08) / .35), A = [Z.X(px), Z.Y(py + 20), U(-40)], B_ = [Z.X(lerp(px, x, g)), Z.Y(lerp(py + 20, y - 5, g)), U(-40)]; const hot = (LEAF.includes(i) && t > E.one && t < E.inv) || (i === 4 && t > E.demoX - .5 && t < E.gone) || ((i === 1 || i === 2) && t > E.dir && t < E.come + 1); links[i].forEach((m, j) => { m.visible = g > 0 && (j === 1) === hot; if (m.visible) setRod(m, A, B_); }); } });
      bal.forEach((o, i) => { const a = w(2, 'party') + i * .12, k = cl((t - a) / .5); o.visible = t > a && t < s.M.q; const [x, y] = [[-285, -215], [285, -240], [235, -190]][i]; o.position.set(Z.X(x), Z.Y(y * Z.ky + 160 * (1 - eo(k)) + 6 * sin(t * 2 + i)), U(-60)); o.scale.setScalar(pop_(t, a) * (1 - cl((t - s.M.q + .4) / .3))); });
      big.visible = t >= joking(s); if (big.visible) { const k = cl((t - joking(s) - .15) / .45); front(big, Z.L, .77, .68 + .34 * (1 - eo(k)) + .008 * sin(t * 3), 3); big.rotation.set(0, -.3, .1 + .04 * sin(t * 2.6)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_, E = s.E; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const P = i => s.pt(G_, i), at_ = (i, dx = 0, dy = 0) => { const [x, y] = P(i); return W(x + dx, y + dy); };
    s.out_.forEach((L_, i) => { const q = s.inn(L_, t); if (q) { const [x, y] = at_(i, 0, -8); k.cross(x, y, 40, 'r', cl((t - q[0]) / .3), 12); } });
    if (past('2@whose') && t < w(3)) k.tag('boss', at_(0, 118, 8), 'g', { k: on('2@boss', .25), z: 44 });
    if (t > w(6, 'row') - .05 && t < E.clear) ROW.forEach((r, j) => { const a = cl((t - w(6, 'row') - j * .1) / .2), [, y] = P(r[0]); const [x0, y0] = W(-376, y - 82), [x1, y1] = W(376, y + 58); box2(k, x0, y0, x1, y1, j % 2 ? '#56648f' : '#8ff0a4', 4, a * (t > (j === 0 ? E.row1 : j === 1 ? E.skip : j === 2 ? E.row3 : E.skip2) ? 1 : .45)); });
    if (past('6@5') && t < E.clear) [0, 3, 4, 5, 6].forEach((i, j) => k.disc(String(j + 1), ...at_(i, 34, 34), 23, 'w', { k: cl((t - w(6, '5') + .2 - j * .1) / .2) }));
    if (t > E.leaf + .3 && t < w(8)) k.tag('nobody under them', W(128, 242 * G_.ky), 'g', { k: cl((t - E.leaf - .3) / .25), z: 46 });
    if (past('8@5')) LEAF.forEach((i, j) => k.disc(String(j + 1), ...at_(i, 34, 36), 23, 'g', { k: cl((t - w(8, '5') + .1 - j * .1) / .2) }));
    if (t > E.three && t < w(10)) k.tag('3 bosses', W(0, 244 * G_.ky), 'r', { k: cl((t - E.three) / .25), z: 46 });
    if (t > E.big && t < E.dir) k.tag('big boss', at_(0, 130, 0), 'g', { k: cl((t - E.big) / .25), z: 46 });
    if (past('12@6')) k.disc('6', ...at_(0, 38, 36), 26, 'n', { k: on('12@6', .3) });
    slide(k, L, '#ffffff', '#c4161c');
  },
});
// ------------------------------------------------------------------ 71 · two tables. Eight guests, a line between those who clash, and two tables to colour them by
const NAME = ['Ann', 'Bo', 'Cy', 'Di', 'Ed', 'Fay', 'Gus', 'Hal'], SEAT = [[0, 226], [-226, 140], [-278, -58], [0, -20], [278, -58], [226, 140], [-126, -232], [126, -232]];
const EDGE = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 6], [6, 7], [7, 4]], LOOP = [0, 5, 4, 7, 6, 2, 1], TAB = ['#7b8196', '#f0525c', '#3f86ff', '#2fbf6a'];
const table = c => G(C(U(62), U(62), U(14), c, 0, U(8), 0, 28), C(U(64), U(70), U(10), shade(c, .72), 0, 0, 0, 28), C(U(9), U(9), U(46), '#c9d2ee', 0, U(-46), 0, 10), C(U(30), U(36), U(9), '#c9d2ee', 0, U(-52), 0, 20), ...[-1, 1].map(q => C(U(14), U(14), U(5), '#ffffff', U(q * 30), U(23), 0, 18)), C(U(8), U(6), U(26), '#ffe08a', 0, U(23), 0, 10));
const car = () => { const red = '#e0473f'; return G(R(U(800), U(190), U(40), red, 0, U(-330), 0, U(30)), B(U(800), U(22), U(46), '#ffd9d4', 0, U(-146), 0), ...[-1, 1].map(q => rod([U(q * 385), U(-140), 0], [U(q * 275), U(330), 0], U(26), red)), R(U(610), U(62), U(40), red, 0, U(302), 0, U(28)), R(U(120), U(24), U(46), '#ffffff', U(215), U(-228), 0, U(10)), C(U(34), U(34), U(14), '#fff2b0', U(-300), U(-225), U(30), 20).rx(PI / 2)); };
const sandwich = () => G(...[[-22, '#e9b867', 26], [-4, '#6fbf4a', 12], [6, '#e0504a', 12], [16, '#ffd23f', 8], [28, '#e9b867', 26]].map(([y, c, h]) => R(U(h > 20 ? 130 : 140), U(h), U(60), c, 0, U(y - h / 2), 0, U(9))));
F.QQ71 = lesson({
  skin: SK.call, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Daily challenges'], mood: 'office', look: LOOK, music: 'quirky*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@8', 'guests', '8', 'g'], ['2@2', 'tables', '2', 'g'], ['3@line', 'line', '= not together', 'r']],
  work: [['6@red', 'Ann {r|red}, so Bo, Fay {b|blue}'], ['7@red', 'Cy, Ed {r|red}, so Di {b|blue}'], ['8@blue', 'Gus, Hal {b|blue}: ', '9@together', '{r|clash}'], ['11@7', 'loop of {g|7}: ', '11@never', 'odd, can\'t swap']], answer: ['12@no', 'no: you need a 3rd table'], cast,
  acts: { 1: 'm:smile+rest', 2: 'm:think', 3: 'm:worry', 4: 'm:think+chin', 6: 's:happy+rest, m&l:neutral', 7: 'l:happy+rest', 8: 's:smug', 9: 'l:sus+chin, s:shock', 10: 's:think+chin', 11: 'l:smug+rest, s:sad', 12: 'm:sad, s:sad', 13: 'l:flat+hold, m&s:sus', 14: 'm:smile, s:laugh, l:flat' },
  set(s) {
    s.jk = 'l'; stage(s, '#20304a'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const folk = NAME.map((n, i) => guy(TAB, { skin: ['#f0c29a', '#b9784f', '#e8b48a', '#8a5638', '#f3cba6', '#c98d63', '#a86c46', '#e8b48a'][i], hair: ['#7a4a22', '#14100e', '#e0b64a', '#2a1c16', '#c9702e', '#14100e', '#d8d8de', '#3a2a20'][i] }));
    const tabs = [table(TAB[1]), table(TAB[2]), table(TAB[3])], halos = NAME.map(() => D(U(64), '#ffffff!', 0, 0, U(-50), 32)), ride = car(), food = sandwich(); const wheel = G(T(U(105), U(17), '#232838', 0, 0, 0, 36), B(U(200), U(20), U(16), '#232838', 0, U(-10), 0), B(U(20), U(105), U(16), '#232838', 0, U(-105), 0), S(U(30), '#c9d2ee', 0, 0, 0, 2)); s.add(...halos, ...folk, ...tabs, ride, food, wheel);
    // ---- who sits where, when
    const ev = NAME.map(() => []), put = (t, i, c) => ev[i].push([t, c]);
    put(w(6, 'red'), 0, 1); put(w(6, 'blue'), 1, 2); put(w(6, 'blue') + .12, 5, 2); put(w(7, 'red'), 2, 1); put(w(7, 'red') + .12, 4, 1); put(w(7, 'blue'), 3, 2); put(w(8, 'blue'), 6, 2); put(w(8, 'blue#2'), 7, 2);
    NAME.forEach((n, i) => put(w(10, 'start') + i * .04, i, 0));
    const a = w(11, 'swap'), step = Math.max(.22, (w(11, 'round') + .5 - a) / 7); LOOP.forEach((i, j) => put(a + j * step, i, 1 + j % 2));
    [1, 2, 1, 2, 1, 2, 2, 3].forEach((c, i) => put((w(12, 'no') + .3) + i * .06, i, c));
    ev.forEach(L_ => L_.sort((p, q) => p[0] - q[0]));
    const col = s.col_ = (i, t) => ev[i].reduce((c, q) => t >= q[0] ? q : c, [-9, 0]);
    s.pt = (G_, i) => [SEAT[i][0], SEAT[i][1] * G_.ky]; s.tp = (G_, j) => [[-322, 278], [322, 278], [-318, -240]][j].map((v, q) => q ? v * G_.ky : v);
    s.sfx.push(...[w(6, 'red'), w(6, 'blue'), w(7, 'red'), w(7, 'blue'), w(8, 'blue'), w(8, 'blue#2')].map(t => ({ n: 'pop', t, g: .4 })), { n: 'wrong', t: w(9, 'together'), g: .4 }, { n: 'wrong', t: w(11, 'odd'), g: .4 }, { n: 'horn', t: s.u[12].s + 1.1, g: .2 });
    return t => {
      s.t_ = t; const Z = frame(s, t), sz = 1.2 + (Z.ky - 1) * .35;
      folk.forEach((o, i) => { const [x, y] = s.pt(Z, i), a0 = w(2, '8') > 2.6 ? 1.9 + i * .08 : 1.9, q = col(i, t), bump = sin(PI * cl((t - q[0]) / .35)), mad = (i === 6 || i === 7) && t > w(2, 'refuse') && t < w(3) ? 1 : 0, seat = sin(PI * cl((t - w(4, 'seat') - i * .05) / .35)); o.visible = t > a0; o.position.set(Z.X(x + (mad ? (i === 6 ? -8 : 8) + 5 * sin(t * 30) : 0)), Z.Y(y - 16 * bump - 18 * seat - 14 * sin(PI * cl((t - w(2, '8') - i * .06) / .35))), 0); o.scale.setScalar(sz * pop_(t, a0) * (1 + .12 * bump)); o.paint(q[1]); o.rotation.y = mad ? (i === 6 ? -.7 : .7) : .1 * sin(t * 1.2 + i); o.op = 1;
        let ring = null; if (i === 0 && t > w(6, 'pick') && t < w(6, 'red') + .3) ring = 1; if (t > w(10, 'start') && t < w(11)) { const turn = [3, 6, 4][t < w(10, 'somebody') ? 0 : t < w(10, 'else') ? 1 : 2]; if (i === turn) ring = 1; } halos[i].visible = !!ring; halos[i].position.set(Z.X(x), Z.Y(y), U(-50)); halos[i].scale.setScalar(sz * (1 + .08 * sin(t * 7))); });
      tabs.forEach((o, j) => { const [x, y] = s.tp(Z, j), a0 = j < 2 ? w(2, '2') + j * .15 : (w(12, 'no') + .3); o.visible = j < 2 ? t > 1.95 : t > a0; o.position.set(Z.X(x), Z.Y(y), 0); o.rotation.x = .42; o.scale.setScalar((j < 2 ? .82 * pop_(t, 1.95) * (1 + .3 * sin(PI * cl((t - a0) / .5))) : .82 * pop_(t, a0, .4)) * sz); });
      const J = joking(s); ride.visible = food.visible = wheel.visible = t >= J; if (t >= J) { const k = eo(cl((t - J - .1) / .5)); front(ride, Z.L, .5 + .9 * (1 - k), .52 + .004 * sin(t * 23), 1, 7.2); ride.scale.y *= Z.L.h / 660; const bite = sin(PI * cl((t - s.u[12].e - .1) / .5)); front(food, Z.L, .64 - .08 * bite + .9 * (1 - k), .7 - .1 * bite, 1.25, 7.6); food.rotation.set(.3, -.25, -.1); front(wheel, Z.L, .34 + .9 * (1 - k), .8, 1, 7.7); wheel.rotation.set(-.35, 0, .06 * sin(t * 1.7)); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_; app(k, L); const w = (n, q, o = 0) => s.wt(n, q) + o, sz = 1.2 + (G_.ky - 1) * .35; if (t < 1.9) { slide(k, L, '#ffffff', '#000000'); return; }
    const P = i => W(...s.pt(G_, i));
    const loopOn = t > w(11, 'loop') && t < (w(12, 'no') + .3), inLoop = (a, b) => LOOP.some((v, j) => (v === a && LOOP[(j + 1) % 7] === b) || (v === b && LOOP[(j + 1) % 7] === a));
    const seg = (a, b, c, wd, q = 1, al = 1) => { if (q <= 0) return; const A = P(a), B_ = P(b), dx = B_[0] - A[0], dy = B_[1] - A[1], l = Math.hypot(dx, dy), m = 56 * sz / l, p0 = [A[0] + dx * m, A[1] + dy * m], p1 = [B_[0] - dx * m, B_[1] - dy * m]; k.seg(p0[0], p0[1], lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q), c, wd, { a: al }); };
    EDGE.forEach(([a, b], j) => { const q = cl((t - w(3, 'line') + .15 - j * .12) / .3), red = j === 0 && t > w(3, '2') && t < w(3, 'table') + .5; const g_ = loopOn && inLoop(a, b); seg(a, b, red ? 'r' : g_ ? 'g' : '#a9bbf0', red || g_ ? 14 : 9, q, loopOn && !g_ ? .22 : 1); });
    const clash = (a, b, from, to) => { if (t < from || t > to) return; const q = cl((t - from) / .25); seg(a, b, 'r', 17, q); const A = P(a), B_ = P(b); k.cross((A[0] + B_[0]) / 2, (A[1] + B_[1]) / 2, 34, 'r', cl((t - from - .15) / .3), 14); };
    clash(6, 7, w(9, 'Gus'), w(10, 'start')); clash(1, 0, w(11, 'odd'), (w(12, 'no') + .3));
    NAME.forEach((n, i) => { const [x, y] = s.pt(G_, i); k.tag(n, W(x, y + 64 * sz), 'w', { k: cl((t - 2.2 - i * .06) / .25), z: 40 }); });
    if (t > w(9, 'together') && t < w(10, 'start')) k.tag('both blue', W(0, -298 * G_.ky), 'r', { k: cl((t - w(9, 'together')) / .25), z: 46 });
    if (t > w(11, '7') && t < (w(12, 'no') + .3)) LOOP.forEach((i, j) => { const [x, y] = s.pt(G_, i); k.disc(String(j + 1), ...W(x + 46 * sz, y - 40 * sz), 25, 'g', { k: cl((t - w(11, '7') + .1 - j * .1) / .2) }); });
    if (t > w(11, 'odd') && t < (w(12, 'no') + .3)) k.tag('both red', W(0, 130 * G_.ky), 'r', { k: cl((t - w(11, 'odd')) / .25), z: 46 });
    if (t > w(12, 'no') + .3) k.tag('3rd table', W(s.tp(G_, 2)[0] + 22, s.tp(G_, 2)[1] + 80), 'n', { k: cl((t - w(12, 'no') - .3) / .3), z: 44 });
    slide(k, L, '#ffffff', '#000000');
  },
});
// ------------------------------------------------------------------ 328 · cheapest barbecue. Four hours as four grills with 3 places each; the fourth burger has nowhere to go
const WANT = [3, 2, 4, 1], HY = [-228, -74, 80, 234], SX = [-182, -60, 62, 196];
const burger = (bun = '#f0a94a', meat = '#7a3b22', leaf = '#5cc24a', ch = '#ffd23f') => G(C(U(48), U(42), U(18), bun, 0, U(-32), 0, 24), C(U(54), U(54), U(8), leaf, 0, U(-14), 0, 12), C(U(50), U(50), U(17), meat, 0, U(-7), 0, 24), B(U(72), U(6), U(72), ch, 0, U(9), 0).ry(.7), S(U(49), bun, 0, U(14), 0, 2).sc(1, .6, 1), ...[[-18, 36, 22], [10, 40, 16], [22, 31, 30], [-4, 30, 40]].map(([x, y, z]) => S(U(4), '#fff1c9', U(x), U(y), U(z), 1)));
const grill = () => { const lit = G(B(U(372), U(16), U(70), '#ff7a2a!', 0, U(-26), 0), ...N(9, i => S(U(10), i % 2 ? '#ffd23f!' : '#ff5a2a!', U(-166 + i * 41.5), U(-14), U(34), 1))), dead = B(U(372), U(16), U(70), '#3d4252', 0, U(-26), 0); const o = G(R(U(392), U(34), U(80), '#565d74', 0, U(-58), 0, U(10)), lit, dead, ...N(13, i => B(U(7), U(8), U(84), '#9098b0', U(-180 + i * 30), U(-10), 0))); o.lit = lit; o.dead = dead; return o; };
F.QQ328 = lesson({
  skin: SK.call, n: 13, ask: 4, feats: ['Brainteasers', 'Interview questions', 'Daily challenges'], mood: 'office', look: LOOK, music: 'surf*.5', cy: [960, 960, 960], y0: 968,
  facts: [['2@3', 'want', '3, 2, 4, 1', 'g'], ['3@fits', 'grill', '3, 1h', 'b'], ['3@£2', 'on', '£2/h', 'r'], ['3@£1', 'warm', '£1/h', 'r']],
  work: [['6@off', 'grill off 1 hour: save £2?'], ['7@9', 'on 3 hours: 9 burgers, need {r|10}'], ['8@£8', 'on all 4 hours: ', '8@£8', '{g|£8}'], ['10@warm', '1 made early, kept warm: ', '10@£1', '{g|£1}']], answer: ['11@£9', '£8 + £1 = £9'],
  cast: { ...cast, s: ['s2 h:crop/brown t:tee/teal l:navy nomark hat:chef', 0, 0, 0, { to: 'cam', nolook: 1 }] },
  acts: { 1: 'm:smile+rest', 2: 'm:happy', 3: 'm:think', 4: 'm:think+chin', 6: 's:smug+rest, m&l:neutral', 7: 'l:sus+chin, s:worry', 8: 's:happy', 9: 'l:smug+rest, s:shock', 10: 's:smug', 11: 'm:happy, l:happy, s:happy', 12: 's:smug+hold, m&l:sus', 13: 'm:cringe, l:cringe, s:nerv' },
  set(s) {
    s.jk = 's'; stage(s, '#24402f'); const w = (n, q, o = 0) => s.wt(n, q) + o;
    const grills = N(4, () => grill()), food = N(4, () => N(4, () => burger())), spare = burger(), demo = burger(), lid = G(S(U(66), '#cfe4ff@.28', 0, U(-6), 0, 2), S(U(10), '#e8eefc', 0, U(62), 0, 1)), heat = B(U(124), U(12), U(70), '#ffb13d!', 0, U(-46), 0);
    const old = G(C(U(105), U(80), U(14), '#f4f6fb', 0, U(-56), 0, 32), burger('#8f8468', '#2f241e', '#6d6a35', '#9a8640').rz(.12).sc(1.15, .8, 1.15), ...[[-30, -16, 36], [14, -12, 46], [34, -24, 30], [-6, -2, 34]].map(([x, y, z]) => S(U(9), '#5f8f4a', U(x), U(y), U(z), 1)), ...[-1, 1].map(q => G(S(U(9), '#14161f', 0, 0, 0, 1), S(U(8), '#e8eefc', U(-8), U(7), 0, 1), S(U(8), '#e8eefc', U(8), U(7), 0, 1)).at(U(q * 72), U(q > 0 ? 58 : 34), U(40)))); s.add(...grills, ...food.flat(), spare, demo, lid, heat, old);
    const E = s.E = { fits: w(3, 'fits'), two: w(3, '£2'), one: w(3, '£1'), gone: w(4) - .2, six: s.u[5].s, off: w(6, 'off'), seven: s.u[6].s, ten: w(7, '10'), three: w(7, '3'), make: w(7, 'make'), eight: s.u[7].s, all: w(8, 'all'), cash: w(8, '£8'), cook: w(8, 'cook'), third: w(9, 'third'), four: w(9, '4'), can: w(9, '3'), extra: w(10, 'extra'), warm: w(10, 'warm'), pound: w(10, '£1') };
    // ---- which burgers are on which grill, and when
    const has = N(4, () => N(4, () => [])); [0, 1, 2].forEach(j => has[0][j].push([E.fits + j * .12, E.gone]));
    let n = 0; [0, 2, 3].forEach(r => [0, 1, 2].forEach(j => has[r][j].push([E.make - .35 + n++ * .07, E.eight])));
    [[0, 3], [1, 2], [2, 3], [3, 1]].forEach(([r, c]) => N(c, j => has[r][j].push([E.cook + r * .28 + j * .08, 1e9])));
    s.has = has; s.lit = (r, t) => t >= E.all + r * .1 ? 1 : t >= E.eight ? 0 : t >= E.three && t >= E.seven ? r !== 1 : t >= E.seven ? 0 : t >= E.six ? !(r === 1 && t >= E.off) : r === 0 && t > E.two && t < E.gone;
    s.y = (G_, r) => HY[r] * G_.ky;
    s.sfx.push({ n: 'fire', t: E.two, g: .25 }, { n: 'fire', t: E.all, g: .35 }, ...[0, 1, 2, 3].map(r => ({ n: 'pop', t: E.cook + r * .28, g: .35 })), { n: 'wrong', t: E.make + .6, g: .3 }, { n: 'slide', t: E.warm, g: .45 }, { n: 'coin', t: E.pound, g: .5 });
    return t => {
      s.t_ = t; const Z = frame(s, t), sz = 1.08 + (Z.ky - 1) * .2;
      grills.forEach((o, r) => { const a0 = 1.9 + r * .12; o.visible = t > a0; o.position.set(Z.X(-60), Z.Y(s.y(Z, r)), 0); o.rotation.x = .3; o.scale.setScalar(pop_(t, a0)); const on = !!s.lit(r, t); o.lit.visible = on; o.dead.visible = !on; });
      food.forEach((row, r) => row.forEach((o, j) => { const q = has[r][j].find(q => t >= q[0] && t < q[1]); o.visible = !!q; if (!q) return; const e = cl((t - q[0]) / .3); o.position.set(Z.X(SX[j]), Z.Y(s.y(Z, r) - 8 - 60 * (1 - eo(e))), U(30)); o.rotation.x = .34; o.scale.setScalar(sz * cl(e * 3)); }));
      // the one made early
      { const m = eio((t - E.warm) / .7), a = t > E.extra; spare.visible = a; if (a) { const x = lerp(SX[2], SX[3], m), y = lerp(s.y(Z, 1), s.y(Z, 2), m); spare.position.set(Z.X(x), Z.Y(y - 8 - 70 * sin(PI * m) - 50 * (1 - eo(cl((t - E.extra) / .3)))), U(40)); spare.rotation.x = .34; spare.scale.setScalar(sz * pop_(t, E.extra)); } }
      const d = t > E.one && t < E.gone; demo.visible = d; if (d) { demo.position.set(Z.X(SX[3]), Z.Y(s.y(Z, 0) - 8), U(30)); demo.rotation.x = .34; demo.scale.setScalar(sz * pop_(t, E.one)); }
      const lr = d ? 0 : 2, la = d ? E.one : E.warm + .7; lid.visible = heat.visible = d || t > E.warm + .7; if (lid.visible) { const k = eo(cl((t - la - .1) / .3)); lid.position.set(Z.X(SX[3]), Z.Y(s.y(Z, lr) - 8 - 90 * (1 - k)), U(40)); lid.scale.setScalar(sz); heat.position.set(Z.X(SX[3]), Z.Y(s.y(Z, lr)), U(20)); }
      const J = joking(s); old.visible = t >= J; if (old.visible) { const k = cl((t - J - .1) / .4); front(old, Z.L, .66, .76 + .3 * (1 - eo(k)) + .006 * sin(t * 2.5), 1.5); old.rotation.set(.38, -.2, -.05); }
    };
  },
  draw(k) {
    const { g, t, s, on, past } = k, G_ = geo(s, t), { L, W } = G_, E = s.E; app(k, L); if (t < 1.9) { slide(k, L, '#ffffff', '#0b1f4d'); return; } const w = (n, q, o = 0) => s.wt(n, q) + o, sz = 1.08 + (G_.ky - 1) * .2;
    const Y = r => s.y(G_, r), shown = [w(2, '3'), w(2, '2'), w(2, '4'), w(2, '1')];
    const ring = (x, y, c, wd, a, dash) => { if (a > 0) k.pts(N(28, i => W(x + 56 * sz * cos(i / 28 * TAU), y - 4 + 42 * sz * sin(i / 28 * TAU))), c, wd, { close: 1, a, dash, casing: null }); };
    const filled = (r, j) => s.has[r][j].some(q => t >= q[0] && t < q[1]) || (r === 2 && j === 3 && t > E.warm + .7) || (r === 1 && j === 2 && t > E.extra && t < E.warm) || (r === 0 && j === 3 && t > E.one && t < E.gone);
    for (let r = 0; r < 4; r++) { k.tag(`hour ${r + 1}`, W(-318, Y(r) - 34), 'w', { k: cl((t - 2.1 - r * .1) / .25), z: 34 }); k.tag(`wants ${WANT[r]}`, W(-318, Y(r) + 18), 'g', { k: cl((t - shown[r]) / .25), z: 34 }); for (let j = 0; j < WANT[r]; j++) if (!filled(r, j)) { const miss = (j === 3 && t > E.can && t < E.warm + .7) || (r === 1 && t > E.three && t < E.eight); ring(SX[j], Y(r), miss ? 'r' : '#ffffff', miss ? 9 : 5, cl((t - shown[r] - j * .1) / .2), [14, 12]); } }
    if (t > E.two && t < E.gone) k.tag('£2', W(320, Y(0)), 'g', { k: cl((t - E.two) / .25), z: 48 });
    if (t > E.one && t < E.gone) k.tag('warm £1', W(236, Y(0) + 76), 'r', { k: cl((t - E.one) / .25), z: 40 });
    if (t > E.off && t < E.seven) { k.tag('OFF', W(-60, Y(1) - 16), 'r', { k: cl((t - E.off) / .25), z: 56 }); if (past('6@£2')) k.tag('+£2', W(318, Y(1)), 'n', { k: on('6@£2', .3), z: 48 }); }
    // ten wanted, three hours makes nine
    if (t > E.ten && t < E.eight) { let n = 0; for (let r = 0; r < 4; r++) for (let j = 0; j < WANT[r]; j++) { const i = n++; k.disc(String(i + 1), ...W(SX[j] + 38 * sz, Y(r) - 34 * sz), 24, 'w', { k: cl((t - E.ten - i * .06) / .2) }); } }
    if (t > E.three && t < E.eight) { if (!past('7@9')) k.tag('OFF', W(318, Y(1)), 'r', { k: cl((t - E.three) / .25), z: 48 }); if (past('7@9')) k.tag('9, not 10', W(150, Y(1) - 4), 'r', { k: on('7@9', .3), z: 56 }); }
    if (t > E.all) for (let r = 0; r < 4; r++) k.tag('£2', W(320, Y(r)), 'g', { k: cl((t - E.all - r * .12) / .25), z: 46 });
    if (t > E.third && t < E.extra) { const [x0, y0] = W(-268, Y(2) - 70), [x1, y1] = W(270, Y(2) + 68); box2(k, x0, y0, x1, y1, 'g', 8, cl((t - E.third) / .25)); }
    if (t > E.four && t < E.extra) N(4, j => k.disc(String(j + 1), ...W(SX[j], Y(2) - 4), 30, j === 3 && t > E.can ? 'r' : 'g', { k: cl((t - E.four - j * .08) / .2) }));
    if (t > E.can && t < E.extra) k.tag('grill fits 3', W(-60, Y(2) - 82), 'b', { k: cl((t - E.can) / .25), z: 46 });
    if (t > E.extra && t < E.warm) k.tag('extra', W(SX[2] + 112, Y(1) - 8), 'n', { k: cl((t - E.extra) / .25), z: 44 });
    if (t > E.pound) k.tag('+£1', W(212, Y(2) - 82 * sz), 'r', { k: cl((t - E.pound) / .25), z: 46 });
    slide(k, L, '#ffffff', '#0b1f4d');
  },
});
export default F;
