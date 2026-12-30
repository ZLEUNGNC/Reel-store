// Model village, batch seven: a terraced snow town at dusk with a hundred doors, and a summer square whose paving is the whole puzzle. Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, col, rod, fuse, rr, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich, widthOf } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, V3 = THREE.Vector3, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov }), hue = (m, c) => { const q = col(c); m.r = q.r; m.g = q.g; m.b = q.b; };
// the village skin with another colour at the bottom of the screen. dark = white captions
const skin = (rgb, dark) => ({ ...SK.village, scrim: g => { const q = g.createLinearGradient(0, 1390, 0, 1920); q.addColorStop(0, `rgba(${rgb},0)`); q.addColorStop(.34, `rgba(${rgb},.94)`); q.addColorStop(1, `rgba(${rgb},.94)`); g.fillStyle = q; g.fillRect(0, 1390, 1080, 530); }, ...(dark ? { capt: { ...SK.village.capt, c: '#ffffff', c2: '#ffcf5e', sc: `rgba(${rgb},.96)` }, capt2: { c: '#13315c', link: '#1547e0' } } : {}) });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); return h; };
// a white card with one or more lines on it. rows: [text, size, colour]
const card = (k, p, rows, c, { k: q = 1, a = 1, sc = 1, bg = '#ffffff', dy = 0 } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, f = K.num, H = rows.map(r => r[1] * 1.13), w = Math.max(...rows.map(r => widthOf(g, K, r[0], r[1], f))) + 34, h = H.reduce((x, y) => x + y, 0) + 16, e = Math.max(.01, q >= 1 ? 1 : back(q)) * sc; g.save(); g.globalAlpha *= a * cl(q * 2); g.translate(v[0], v[1] + dy); g.scale(e, e); rr(g, -w / 2, -h / 2 + 6, w, h, 24); g.fillStyle = 'rgba(19,49,92,.26)'; g.fill(); rr(g, -w / 2, -h / 2, w, h, 24); g.fillStyle = bg; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); let y = -h / 2 + 8; rows.forEach((r, i) => { rich(g, K, r[0], 0, y + H[i] / 2 + r[1] * .02, r[1], { al: 'center', font: f, c: k.C(r[2] || c) }); y += H[i]; }); g.restore(); };
const nope = (k, x, y, r, q = 1, a = 1) => { if (q <= 0 || a <= 0) return; const { g } = k, z = Math.max(.01, back(q)); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(z, z); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = k.C('r'); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = r * .18; g.stroke(); g.lineWidth = r * .3; g.lineCap = 'round'; g.beginPath(); for (const u of [-1, 1]) { g.moveTo(-r * .38, -r * .38 * u); g.lineTo(r * .38, r * .38 * u); } g.stroke(); g.restore(); };
// words with no plate, outlined so they read over the scene
const word = (k, str, x, y, z, c, { a = 1, rot = 0, line = '#13315c' } = {}) => { if (a <= 0) return; const { g } = k; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); rich(g, k.S, str, 0, 0, z, { al: 'center', font: k.S.num, c, line }); g.restore(); };
const fir = (x, z, k, c = '#2f7560', cap, y = 0) => G(C(.05, .07, .18, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .36 - i * .08, .38, c, 0, .13 + i * .22, 0, 8)), cap && C(0, .15, .18, cap, 0, .76, 0, 8)).at(x, y, z).sc(k);
const sink = (bd, t, y, d) => { const k = ei((t - 1.45) / .9); bd.position.y = y - d * k; bd.visible = k < 1; };
const sign = (firm, title, o = {}) => G(plate(firm, title, 3.4, 2.1, { bg: '#10243f', c: '#ffffff', c2: '#ffd76a', frame: '#f2ead8', res: 420, d: .1, fz: .068, ...o }), ...[-1, 1].map(q => C(.09, .09, 2.8, '#8a5f3c', q * 1.3, -3.6, -.08, 8)));
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
// ------------------------------------------------------------------ 506 · a hundred doors. One street that climbs a snowy hill in ten terraces of ten. A picked house slides down to the little square at the bottom
const HX = c => (c - 4.5) * 1.04, HY = r => (9 - r) * .62, HZ = r => -(9 - r) * .6, rc = n => [Math.floor((n - 1) / 10), (n - 1) % 10];
const slot = n => { const [r, c] = rc(n); return [HX(c), HY(r), HZ(r)]; };
const ZP = 4.6, GY = -2.1, BASE = -1.05;
// a house: the doorway glows when the leaf swings away. v = 0 shut, 1 open
const home = (wall, roof) => { const body = B(.92, .56, .4, wall), top = poly([[-.52, 0], [.52, 0], [0, .24]], .46, roof, 0, .56, 0), cap = poly([[-.22, .14], [0, .25], [.22, .14], [0, .19]], .5, '#eef3ff', 0, .56, 0), frame = B(.4, .49, .02, '#e8dcc0', -.23, 0, .2), hole = B(.32, .44, .02, '#ffd23f!', -.23, 0, .212), leaf = B(.32, .44, .03, '#1b2440', .16, 0, 0), hinge = G(leaf, S(.028, '#f0d27a', .27, .22, .03, 1)), patch = poly([[-.18, 0], [.18, 0], [.28, -.14], [-.28, -.14]], .005, '#ffd873!', -.23, .006, .2).rx(-PI / 2), plq = B(.44, .36, .02, '#232d4e', .21, .11, .205); hinge.position.set(-.39, 0, .232);
  const g = G(body, top, cap, frame, hole, hinge, patch, plq), mats = [body, top, cap, frame, hole, leaf, patch, plq].map(m => [m.material, { r: m.material.r, g: m.material.g, b: m.material.b }]);
  return { g, set(v, dim = 0) { hinge.rotation.y = -1.95 * v; hole.visible = v > .02; patch.visible = v > .3; const f = 1 - .6 * dim; for (const [m, c] of mats) { if (m === hole.material) { m.g = c.g * (1 - .85 * dim); m.r = c.r * (1 - .8 * dim); m.b = c.b; continue; } m.r = c.r * f; m.g = c.g * f; m.b = c.b * (1 - .45 * dim); } } }; };
const walker = (coat, hat = '#e0453a') => G(...[-1, 1].map(q => B(.08, .14, .09, '#22304d', q * .07, 0, 0)), C(.11, .17, .34, coat, 0, .12, 0, 10), S(.13, '#e9b48c', 0, .57, 0, 1), C(0, .13, .16, hat, 0, .66, 0, 10), ...[-1, 1].map(q => S(.022, '#1c2033', q * .05, .58, .125, 1)));
const WALL = ['#56648f', '#5f6b92', '#4f608a', '#63688c', '#586a94'], ROOF = ['#8a5a6c', '#5b6c98', '#6d628e', '#587088', '#7a6482'], COAT = ['#e8a13c', '#3f8fe0', '#e0453a', '#3fae6a', '#a86ad8', '#e86aa0'];
F.QQ506 = teased({
  skin: skin('28,36,76', 1), n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'dusk', look: { sun: [-.5, .62, .6], key: [1.08, .98, .98], sky: [.56, .6, .86], ground: [.38, .38, .52], bgt: [.14, .18, .4], bgb: [.48, .46, .72], bloom: .1, vig: .1, sat: 1.12, ao: .8, blur: 0 }, music: 'waltz*.45', cy: [800, 975, 690], y0: 1085, rowH: 60, chipZ: 40,
  facts: [['2@100', '', '100 doors, all shut'], ['3@2nd', 'person n:', 'every nth door'], ['3@changes', '', 'open ↔ shut', 'g']],
  cast: { p: ['s3 h:curly/#e6e8ee lash t:robe/#d8567a l:navy f:brown nomark', 0, -40, 0, { to: 'cam', arm: 'cross' }] }, acts: { 13: 'p:flat+cross, p:cringe+cross@heat' },
  work: [['8@6#3', 'door 12: 6 changes, {r|shut}'], ['10@odd', 'door 16: 5 changes, {n|open}'], ['11@square', 'open: 1, 4, 9, 16 … {g|100}']], answer: ['12@10', '10 doors'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('doors'), u = i => s.u[i - 1];
    // the hill: a ledge of snow under each terrace
    add(B(90, .5, 90, '#aebbe0', 0, GY - .5, 0));
    const hill = G(); for (let i = 0; i < 10; i++) hill.add(B(11.5, HY(i) - GY - .04, .6, i % 2 ? '#93a3cf' : '#9dacd6', 0, GY, HZ(i)), B(11.5, .04, .6, '#dfe7fb', 0, HY(i) - .04, HZ(i)));
    for (let i = 0; i < 10; i++) for (const q of [-1, 1]) hill.add(fir(q * (6.1 + r() * .5), HZ(i), .9 + r() * .4, '#2f5f66', '#eef3ff', HY(i)), fir(q * (7.2 + r()), HZ(i) + .3, 1.3 + r() * .5, '#2a5460', '#eef3ff', HY(i) - .5));
    for (let i = 0; i < 26; i++) hill.add(fir(-7 + i * .56 + r() * .2, -6.1 - r() * .5, .8 + r() * .7, '#2a5460', '#dfe7fb', HY(0) - .1));
    for (let i = 0; i < 240; i++) { const x = (r() - .5) * 17, z = 1 + r() * 9; if (abs(x) < 3 && z > 3 && z < 7) continue; hill.add(i % 9 ? S(.05 + r() * .12, '#e6edff', x, GY, z, 1).sc(1.5, .6, 1) : fir(x, z, .9 + r() * .5, '#2f5f66', '#eef3ff', GY)); }
    add(fuse(hill));
    const H_ = N(100, i => { const h = home(WALL[(i * 3 + Math.floor(i / 10)) % 5], ROOF[(i + Math.floor(i / 10) * 2) % 5]); h.g.position.set(...slot(i + 1)); add(h.g); return h; });
    const plinth = G(B(3.1, BASE - GY, 1.3, '#dfe7fb', 0, GY, ZP), B(3.16, .06, 1.36, '#ffffff', 0, BASE - .06, ZP)); add(plinth);
    const kerb = G(B(6.6, BASE - GY, .8, '#dfe7fb', 0, GY, ZP), B(6.66, .06, .86, '#ffffff', 0, BASE - .06, ZP)); add(kerb);
    // the walkers: a queue on the top terrace, then persons 1, 2 and 3, then the ones who call at a picked house
    const queue = N(16, i => { const m = walker(COAT[i % 6], COAT[(i + 2) % 6]); m.scale.setScalar(.9); add(m); return m; });
        const callers = {}; for (const n of [1, 2, 3, 4, 5, 6, 8, 12, 16]) { const m = walker(COAT[n % 6], COAT[(n + 3) % 6]); add(m); callers[n] = m; }
    const P123 = [callers[1], callers[2], callers[3]];
    // ---- what each door does: [time, open]
    const K = N(100, () => []), tog = (n, t) => { const L = K[n - 1], v = L.length ? L[L.length - 1][1] : 0; L.push([t, 1 - v]); };
    const shutAll = (t, sp = .004) => K.forEach((L, i) => { if (L.length && L[L.length - 1][1]) L.push([t + i * sp, 0]); });
    const a1 = w(3, 'opens'), a2 = w(3, 'changes') - .15, a3 = w(4, 'changes');
    for (let n = 1; n <= 100; n++) { const [, c] = rc(n); tog(n, a1 + c * .3); }
    const t2 = { 2: w(3, 'changes'), 4: w(3, 'shut#1'), 6: w(3, 'shut#1') + .7, 8: w(3, 'shut#1') + 1, 10: w(3, 'shut#1') + 1.3 };
    for (let n = 2; n <= 100; n += 2) tog(n, t2[((n - 1) % 10) + 1] + .05);
    const t3 = { 3: a3, 6: w(4, '3rd') + .15, 9: w(4, '3rd') + .55 };
    for (let n = 3; n <= 100; n += 3) { const [, c] = rc(n); tog(n, t3[c + 1] ?? a3 + c * .09); }
    // "all the way up": doors changing all over, then every one shut again for the question
    const f0 = w(4, 'way'), f1 = w(4, '100') + .25;
    for (let q = 0, x = f0; x < f1; x += .22, q++) for (let n = 1; n <= 100; n++) if (r() < .22) tog(n, x + r() * .2);
    shutAll(f1 + .25);
    // door 12 in the square
    const call8 = [[1, w(8, '1#1')], [2, w(8, '2#1')], [3, w(8, '3#1')], [4, w(8, '4#1')], [6, w(8, '6#1')], [12, w(8, '12#1')]];
    for (const [, x] of call8) tog(12, x);
    const pairs = [[1, 12, w(8, '1#3') - .1, w(8, '12#2')], [2, 6, w(8, '2#2') - .1, w(8, '6#2')], [3, 4, w(8, '3#2') - .1, w(8, '4#2')]];
    // every door changed twice, in a wave
    const e9 = w(9, 'changed') - .2; for (let n = 1; n <= 100; n++) { if (n === 12) continue; const [ro, c] = rc(n), x = e9 + (ro + c) * .05; tog(n, x); tog(n, x + .75); }
    const t16 = [[1, w(10, 'has') - .1], [16, w(10, 'has') + .1], [2, w(10, '4#1') - .35], [8, w(10, '4#1') - .15], [4, w(10, '4#3')]];
    tog(16, t16[0][1] + .05); tog(16, t16[1][1] + .3); tog(16, t16[2][1] + .05); tog(16, t16[3][1] + .3); tog(16, t16[4][1] + .1);
    // the squares
    const sq = N(10, i => (i + 1) ** 2), open11 = [w(11, '1#1'), w(11, '4'), w(11, '9'), ...N(7, i => lerp(w(11, 'all'), w(11, '100'), i / 6))];
    const s11 = u(11).s - .3; shutAll(s11 - .3, 0);
    sq.forEach((n, i) => K[n - 1].push([open11[i], 1]));
    K.forEach(L => L.sort((a, b) => a[0] - b[0]));
    const val = (n, t) => { let v = 0; for (const [a, to] of K[n - 1]) { if (t < a) break; v = lerp(v, to, eio((t - a) / .2)); } return v; };
    // ---- the picked houses: [number, leaves its terrace, goes back, size]
    const HERO = [[12, w(7, '12#1') - .1, u(9).s + .1, 2.6], [16, w(10, '16') - .1, u(11).s - .3, 2.6], [100, u(13).s - .55, 1e9, 3.0]];
    const down = (n, t) => { for (const [m, a, b] of HERO) if (m === n && t >= a) return eio((t - a) / .8) * (1 - eio((t - b) / .7)); return 0; };
    const st0 = u(3).s - .25, st1 = w(4, 'And') - .15, street = t => eio((t - st0) / .8) * (1 - eio((t - st1) / .7));
    const bd = sign('MORGAN STANLEY', 'A hundred doors #506'); bd.position.set(0, 3.6, 3); add(bd);
    const puffs = N(10, () => { const m = S(.09, '#fff1d0!', 0, 0, 0, 1); add(m); return m; });
    const full = O([0, 3.15, -2.7], 22, 10.9), wide = O([0, 3.15, -2.7], 22, 12.2), top = O([0, -1.1, ZP + .4], 10, 6.7), mid = O([0, 3.5, -2.7], 22, 11.8), plaza = O([0, -.45, ZP + .5], 14, 5.2), quip = O([0, BASE + 1.45, ZP], 9, 4.0, 22);
    orbit(s, [[{ t: 0 }, O([0, 3.6, 3], 8, 4.2, 30), 0], [{ t: 1.0 }, O([-1.5, 4, -3.6], 20, 7), 1.2], [{ t: 2.3 }, full, 1.6], [{ t: u(3).s - .2 }, top, 1.2], [{ t: w(4, 'And') - .15 }, mid, 1.1], [{ t: w(5) - .25 }, wide, .9], [{ t: u(6).s - .2 }, full, .9], [{ t: w(7, '12#1') - .1 }, plaza, 1.1], [{ t: u(9).s + .1 }, mid, 1.1], [{ t: w(10, '16') - .1 }, plaza, 1.0], [{ t: u(11).s - .35 }, full, 1.0], [{ t: u(13).s - .55 }, quip, .9]], .12);
    s.sfx.push({ n: 'creak', t: a1, g: .3 }, { n: 'creak', t: t2[2], g: .25 }, { n: 'thud', t: f1 + .3, g: .4 }, ...call8.map(([, x]) => ({ n: 'creak', t: x, g: .22 })), { n: 'slide', t: HERO[0][1], g: .4 }, { n: 'slide', t: HERO[1][1], g: .4 }, { n: 'creak', t: t16[4][1], g: .3 }, { n: 'ding', t: w(10, 'open'), g: .45 }, ...open11.map(x => ({ n: 'pop', t: x, g: .25 })), { n: 'wrong', t: w(7, 'divides') + .1, g: .25 }, { n: 'wind', t: u(13).s - .2, g: .3 });
    s.my = { callers, H_, street, st0, st1, val, down, HERO, call8, pairs, t16, f0, f1, t2, t3, a1, a3, sq, open11, s11 };
    return t => {
      lens(s, t); sink(bd, t, 3.6, 7);
      const hero = HERO.find(([n, a, b]) => t >= a && t < b + .7), hk = hero ? down(hero[0], t) : 0;
      // which houses are dimmed
      const sk = street(t), d11 = cl((t - s11) / .4);
      H_.forEach((h, i) => { const n = i + 1, [ro] = rc(n), p = slot(n); let dim = 0;
        if (n > 6) dim = sk * .75;
        if (t >= w(7, 'one') && t < w(7, '12#1') + 1 && n !== 12) dim = .75 * cl((t - w(7, 'one')) / .3);
        if (hero && n !== hero[0]) dim = Math.max(dim, hk * .7);
        if (d11 > 0 && !(hero && n === hero[0])) dim = Math.max(dim, sq.includes(n) && t >= open11[sq.indexOf(n)] ? 0 : .7 * d11);
        const inSt = n <= 6 && sk > 0, d = hero && n === hero[0] ? hk : inSt ? sk : 0, sq_ = sq.indexOf(n), grow = d11 > 0 && sq_ >= 0 && !(hero && n === hero[0]) ? 1 + .18 * cl((t - open11[sq_]) / .3) : 1, sc = hero && n === hero[0] ? hero[3] : grow, tx = inSt ? (n - 3.5) * 1.06 : n === 100 ? .23 * sc : 0;
        h.g.position.set(lerp(p[0], tx, d), lerp(p[1], BASE, d) + .6 * sin(PI * d), lerp(p[2], ZP, d)); h.g.scale.setScalar(hero && n === hero[0] ? lerp(1, sc, d) : grow);
        h.set(val(n, t), d > .5 ? 0 : dim);
         });
      show_(plinth, hero ? cl(hk * 1.6 - .4) : 0); show_(kerb, cl(sk * 1.6 - .4));
      // the queue: in from the left, along the top terrace
      const q0 = w(2, '100#2') - .5; queue.forEach((m, i) => { const x = -6.2 + (t - q0) * 2.6 - i * .66; m.visible = t > q0 && t < u(3).s && x > -6.2 && x < 6; m.position.set(x, HY(0) + .05 * abs(sin(t * 9 + i)), HZ(0) + .4); });
      // the callers: in from the side to their place in front of the picked house
      const PX = { 12: { 1: -2.0, 2: -1.2, 3: -.4, 4: .4, 6: 1.2, 12: 2.0 }, 16: { 1: -1.8, 2: -.9, 4: 0, 8: .9, 16: 1.8 } };
      for (const n in callers) { const m = callers[n]; m.visible = false; }
      const place_ = (n, x, a, b, hop) => { const m = callers[n], k = eio((t - a + .55) / .55), o = eio((t - b) / .5); if (t < a - .55 || o >= 1) return; m.visible = true; const from = x < 0 ? -4.4 : 4.4; m.position.set(lerp(lerp(from, x, k), from, o), GY + .06 * abs(sin(t * 10)) * (k < 1 || o > 0 ? 1 : 0) + .22 * sin(PI * cl((t - hop) / .4)), ZP + .95); m.scale.setScalar(1.15); };
      if (t < w(10)) { for (const [n, a] of call8) place_(n, PX[12][n], a, u(9).s, a); for (const [a, b, x0, x1] of pairs) if (t >= x0 && t < x1 + .5) for (const n of [a, b]) callers[n].position.y = GY + .2 * abs(sin((t - x0) * 6));
        const t5 = w(7, 'divides'); if (t >= t5 - 1.1 && t < w(8) - .05) { const m = callers[5]; m.visible = true; m.position.set(lerp(-4.2, 0, eio((t - t5 + 1.1) / 1)) + lerp(0, 4.4, eio((t - t5 - .7) / .7)), GY, ZP + .95); m.scale.setScalar(1.15); } }
      else if (t < u(11).s + .4) for (const [n, a] of t16) place_(n, PX[16][n], a, u(11).s - .3, a);
      // persons 1, 2 and 3 along the street of six
      if (t >= u(3).s - .1 && t < w(4, 'And') + .5) {
        const at_ = c => (c - 2.5) * 1.06 + .3, walk = (m, stops, a, b) => { if (t < a || t >= b) return; m.visible = true; let x = stops[0][1]; for (let i = 1; i < stops.length; i++) { const [t0, x0] = stops[i - 1], [t1, x1] = stops[i]; if (t >= t0) x = lerp(x0, x1, cl((t - t0) / (t1 - t0))); } m.position.set(x, GY + .05 * abs(sin(t * 10)), ZP + .95); m.scale.setScalar(1.4); };
        walk(P123[0], [[a1 - .7, -4.4], [a1, at_(0)], [a1 + 1.5, at_(5)], [a1 + 2.3, 4.4]], a1 - .7, a1 + 2.3);
        walk(P123[1], [[w(3, 'Person#2'), -4.4], [t2[2], at_(1)], [t2[4], at_(3)], [t2[6], at_(5)], [t2[6] + .8, 4.4]], w(3, 'Person#2'), t2[6] + .8);
        walk(P123[2], [[a3 - .8, -4.4], [t3[3], at_(2)], [t3[6], at_(5)], [t3[6] + .8, 4.4]], a3 - .8, t3[6] + .8);
      }
      // the one who lives at door 100, standing in the doorway, and the warmth leaving
      const man = s.P.p, q = t >= u(13).s - .55 && down(100, t) > .9; man.root.visible = q; if (q) { man.root.position.set(0, BASE, ZP + .78); man.root.scale.setScalar(.7); }
      puffs.forEach((m, i) => { const k = ((t * .55 + i / 10) % 1); m.visible = t >= u(13).s - .1; m.position.set(sin(i * 2.4) * .65 + .18 * sin(t + i), BASE + .7 + k * 1.7, ZP + .7 + .1 * cos(i)); m.scale.setScalar(.2 + .5 * sin(PI * k)); });
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, u = i => s.u[i - 1];
    if (t < 2.0) return;
    const hero = M_.HERO.find(([n, a, b]) => t >= a && t < b + .7), hk = hero ? M_.down(hero[0], t) : 0, far = 1 - cl(hk * 2);
    const cam = s.cams.path(t), tall = 2 * Math.hypot(...cam.look.map((v, i) => v - cam.eye[i])) * Math.tan(cam.fov * PI / 360), px = 1920 / tall;
    // house numbers, on the plate beside each door, wherever the house is
    const sk = M_.street(t);
    M_.H_.forEach((h, i) => { const n = i + 1, p = h.g.position, z = h.g.scale.x, v = P([p.x + .21 * z, p.y + .29 * z, p.z + .22 * z]); if (v[1] > 1900 || v[0] < -50 || v[0] > 1130) return;
      const mine = hero && n === hero[0], sq = M_.sq.indexOf(n), gold = sq >= 0 && t >= M_.open11[sq] && !mine;
      let a = cl((t - w(2, '100#1') - (n % 10) * .03 - Math.floor((n - 1) / 10) * .05) / .3); if (!mine) { a *= far; if (t >= M_.s11 && !gold) a *= .35; if (n > 6) a *= 1 - cl(sk * 1.5); } if (a <= 0) return;
      const size = Math.max(31, Math.min(96, (n === 100 ? .17 : .25) * z * px));
      if (gold) { const b = 1 + .25 * sin(PI * cl((t - M_.open11[sq]) / .5)) + (t > w(12) ? .12 * sin(PI * cl((t - w(12) - sq * .11) / .35)) : 0); card(k, [v[0] + 4, v[1]], [[String(n), 38]], 'g', { a, sc: b, bg: '#ffe27a' }); }
      else word(k, String(n), v[0], v[1], size, '#ffffff', { a }); });
    if (t >= u(3).s && t < w(4, 'And')) {
      const lbl = (str, c, a, b) => { if (t >= a && t < b) card(k, [540, 470], [[str, 54]], c, { k: cl((t - a) / .25) }); };
      lbl('person 1: opens every door', 'g', w(3) - .05, w(3, 'Person#2'));
      lbl('person 2: every 2nd door', 'b', w(3, 'Person#2'), w(3, 'If#1') - .05);
      lbl('person 3: every 3rd door', 'r', w(4) - .05, w(4, 'And'));
      // the rule, with a door of its own
      const rule = (x, y, from, a, c, label) => { if (t < a - .15) return; const v = eio((t - a - .35) / .5), o = from ? 1 - v : v; g.save(); g.translate(x, y); const e = back(cl((t - a + .15) / .3)); g.scale(e, e); rr(g, -190, -130, 380, 260, 30); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 7; g.stroke(); g.fillStyle = '#ffd23f'; g.fillRect(-60, -108, 120, 156); g.fillStyle = '#22304d'; g.fillRect(-60, -108, 120 * (1 - .8 * o), 156); g.restore(); word(k, label, x, y + 92 * e, 50, '#13315c', { line: '#ffffff' }); };
      if (t >= w(3, 'If#1') - .1 && t < w(4) - .1) { rule(330, 1140, true, w(3, 'If#1'), 'r', 'open → shut'); rule(750, 1140, false, w(3, 'If#2'), 'n', 'shut → open'); }
      for (const n of [1, 2, 3]) { const q = [[M_.a1 - .7, M_.a1 + 2.2], [w(3, 'Person#2'), M_.t2[6] + .7], [M_.a3 - .8, M_.t3[6] + .7]][n - 1]; if (t < q[0] || t >= q[1]) continue; const m = s.P && M_.callers[n], v = P([m.position.x, GY + .42, ZP + 1.2]); if (v[0] > 70 && v[0] < 1000) k.disc(String(n), v[0], v[1], 33, 'b', { tc: '#ffffff' }); }
    }
    if (t >= w(4, 'And') && t < M_.f1 + .35) { const n = t < M_.f0 ? 4 : Math.round(lerp(4, 100, cl((t - M_.f0) / (w(4, '100') - M_.f0)))); card(k, [540, 328], [[`person ${n}`, 60]], 'r', { k: cl((t - w(4, 'And')) / .25) }); }
    if (t >= w(7, 'one') && t < w(7, '12#1') - .1) { const p = slot(12), v = P([p[0], p[1] + .38, p[2] + .25]); g.save(); g.strokeStyle = '#ffd23f'; g.lineWidth = 12; g.beginPath(); g.arc(v[0], v[1], 80 * back(cl((t - w(7, 'one')) / .35)), 0, TAU); g.stroke(); g.restore(); }
    // the callers' numbers and the pairs
    const bib = (n, x, a, b, c = 'b') => { if (t < a - .1 || t >= b) return; const v = P([x, GY + .26, ZP + 1.12]); k.disc(String(n), v[0], v[1], 37, c, { k: cl((t - a + .1) / .25), tc: '#ffffff' }); };
    const arc = (x0, x1, lift, c, q) => { if (q <= 0) return; const A = P([x0, GY + .76, ZP + .95]), B_ = P([x1, GY + .76, ZP + .95]); k.pts(N(25, i => { const f = i / 24 * cl(q); return [lerp(A[0], B_[0], f), lerp(A[1], B_[1], f) - lift * sin(PI * f)]; }), c, 11); };
    const count = (n, open, a) => { card(k, [150, 520], [['changes', 38, 's'], [String(n), 100]], 'b', { k: a }); card(k, [150, 690], [[open ? 'open' : 'shut', 56]], open ? 'n' : 'r', { k: a }); };
    if (hero && hero[0] === 12 && t < u(9).s) {
      const X = { 1: -2.0, 2: -1.2, 3: -.4, 4: .4, 6: 1.2, 12: 2.0 };
      for (const [n, a] of M_.call8) { const pr = M_.pairs.find(q => q[0] === n || q[1] === n), lit = M_.pairs.some(q => t >= q[2] && t < q[3] + .5) ? (t >= pr[2] && t < pr[3] + .5 ? 'g' : 's') : 'b'; bib(n, X[n], a, u(9).s, lit); }
      for (const [a, b, x0, x1] of M_.pairs) if (t >= x0) { const now = t < x1 + .5; arc(X[a], X[b], 30 + (b - a) * 5, now ? 'g' : '#8fa4cc', cl((t - x0) / .4)); if (now) card(k, [870, 600], [[`${a} × ${b}`, 62], ['= 12', 56]], 'g', { k: cl((t - x0) / .25) }); }
      const t5 = w(7, 'divides'); if (t >= t5 - .1 && t < w(8) - .05) { const v = P([0, GY + .95, ZP + .95]); nope(k, v[0] + 90, v[1], 40, on('7@divides', .25)); const x5 = M_.callers[5].position.x; if (abs(x5) < 2.2) bib(5, x5, t5 - .9, t5 + 1.3, 'r'); }
      if (t >= w(7, 'touches') && t < w(8) - .05) card(k, [160, 580], past('7@Only+-.05') ? [['12 ÷ person', 40], ['= whole', 48]] : [['who touches', 40], ['it?', 48]], 'b', { k: on('7@touches', .25) });
      const n = M_.call8.filter(([, a]) => t >= a).length; if (n) count(n, n % 2 === 1, on('8@1#1', .25));
    }
    if (hero && hero[0] === 16 && t < u(11).s - .3) {
      const X = { 1: -1.8, 2: -.9, 4: 0, 8: .9, 16: 1.8 };
      for (const [n, a] of M_.t16) bib(n, X[n], a, u(11).s - .3, n === 4 && t >= w(10, '4#1') - .05 ? 'g' : 'b');
      if (t >= M_.t16[1][1] + .1) arc(-1.8, 1.8, 105, '#8fa4cc', cl((t - M_.t16[1][1] - .1) / .3));
      if (t >= M_.t16[3][1] + .1) arc(-.9, .9, 60, '#8fa4cc', cl((t - M_.t16[3][1] - .1) / .3));
      if (t >= w(10, '4#1') - .05) { const v = P([0, GY + .8, ZP + .95]), q = cl((t - w(10, '4#1') + .05) / .4); k.pts(N(25, i => { const f = i / 24 * q * TAU; return [v[0] + 36 * sin(f), v[1] - 30 + 30 * cos(f)]; }), 'g', 11); }
      if (t >= w(10, '4#1') - .05 && t < w(10, 'once') - .1) card(k, [870, 600], [['4 × 4', 62], ['= 16', 56]], 'g', { k: on('10@4#1', .25) });
      const n = M_.t16.filter(([, a]) => t >= a + .1).length; if (n) count(n, n % 2 === 1, cl((t - M_.t16[0][1]) / .25));
      if (t >= w(10, 'once') - .1 && t < w(10, 'odd')) card(k, [890, 600], [['only one', 44], ['person 4', 44]], 'g', { k: on('10@once', .25) });
      if (t >= w(10, 'odd')) card(k, [870, 600], [['5 is', 56], ['odd', 62]], 'n', { k: on('10@odd', .25) });
    }
    if (t >= w(9, 'Except') && t < w(10, '16') - .1) card(k, [540, 328], [['except: number × itself', 52]], 'g', { k: on('9@Except', .25) });
    else if (t >= w(9, 'changed') - .1 && t < w(9, 'Except')) card(k, [540, 328], [['each door: open, then shut', 52]], 'b', { k: on('9@changed', .25) });
  },
});
const show_ = (o, k) => { o.visible = k > .02; o.scale.set(1, Math.max(.02, k), 1); };
// ------------------------------------------------------------------ 516 · meet me at the fountain. A summer square: the camera tips over and the paving turns out to be every way the day can go. u = your time, v = your friend's, 0 is 12:00 and 1 is 1:00
const SL = 4, SD = 4.12, PX = u => -SL / 2 + SL * u, PZ = v => SD / 2 - SD * v, FZ = -3.5, SEG = (u, v, y = .05) => [PX(u), y, PZ(v)];
const house = (x, z, k, roof, wall = '#f6e7d2', ry = 0) => G(B(.9, .6, .72, wall), poly([[-.56, 0], [.56, 0], [0, .46]], .86, roof, 0, .6, -.43), B(.16, .32, .03, '#6b4128', 0, 0, .37), ...[-1, 1].map(q => B(.19, .19, .03, '#5a86b8', q * .28, .24, .37)), B(.13, .38, .13, '#a5533a', .24, .76, -.1)).at(x, 0, z).ry(ry).sc(k);
// a flat shape lying on the paving, given in (u, v)
const lay = (pts, c, y, th = .04) => poly(pts.map(([u, v]) => [PX(u), -PZ(v)]), th, c, 0, y, 0).rx(-PI / 2);
F.QQ516 = teased({
  skin: skin('232,240,222'), n: 13, ask: 4, feats: ['Probability', 'Quant puzzles', 'Interview questions'], mood: 'day', look: { sun: [-.55, .7, .45], key: [1.18, 1.04, .86], sky: [.52, .58, .72], ground: [.4, .4, .32], bgt: [.42, .68, .96], bgb: [.92, .95, .82], bloom: .05, vig: .08, sat: 1.14, ao: .85, blur: 0 }, music: 'folk*.45', cy: [800, 1000, 655], y0: 1085, rowH: 60, chipZ: 40,
  facts: [['2@random', 'random time,', '12 to 1'], ['3@15', 'first one waits', '15 min', 'g']],
  cast: { y: ['s3 h:crop/brown t:tee/#2f6fd0 l:navy f:brown nomark', -9, -2.4, 0, { to: 'cam', arm: 'rest' }], f: ['s4 h:bob/black t:tee/#ef7a2a l:char f:black lash nomark', 9, -2.4, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'f:nerv+chin, f:cringe+shrug@Don\'t' },
  work: [['8@3#1', 'each corner: ¾ by ¾'], ['9@9', 'both corners miss: {r|9/16}'], ['10@7', 'you meet: 16 − 9 = {g|7/16}']], answer: ['11@7', '7 in 16, about 44%'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, add = (...o) => s.add(...o), r = rng('fountain'), u = i => s.u[i - 1];
    add(B(90, .5, 90, '#86b862', 0, -.56, 0));
    const deco = G(B(8.4, .02, 8.2, '#d9c9a6', 0, -.075, -.9));
    for (let i = 0; i < 300; i++) { const x = (r() - .5) * 24, z = (r() - .5) * 24; if (abs(x) < 4.6 && z > -5.6 && z < 3.6) continue; deco.add(i % 6 ? S(.05 + r() * .06, ['#a6d077', '#6f9f50', '#fbe27a', '#f4f0ff'][i % 4], x, -.04, z, 0) : fir(x, z, 1 + r() * .7, '#3d8a58')); }
    for (const [x, z, k, roof, ry] of [[-4.3, -5.6, 1.7, '#c9473a', .2], [1.5, -6.6, 1.6, '#3f78c9', -.1], [3.9, -5.4, 1.8, '#d9892c', -.3], [-5.2, -1.4, 1.5, '#2f8f6b', 1.2], [5.3, -.8, 1.5, '#8a55b5', -1.2], [-5.1, 2.6, 1.4, '#d9548a', 1.3], [5.1, 2.8, 1.4, '#c9473a', -1.3], [-1.0, -7.4, 1.7, '#8a55b5', 0]]) deco.add(house(x, z, k, roof, '#f6e7d2', ry));
    for (const [x, z] of [[-3.1, -3.0], [3.0, -3.1], [-3.3, -5.3], [2.9, -4.9]]) deco.add(fir(x, z, 1.5, '#2f7a4c'));
    // the clock tower, noon to one
    deco.add(B(1.0, 2.5, .8, '#e9d3ae', -1.9, 0, -5.0), B(1.14, .12, .94, '#b08c66', -1.9, 2.5, -5.0), poly([[-.66, 0], [.66, 0], [0, .7]], .96, '#c9473a', -1.9, 2.62, -5.48), B(.34, .55, .04, '#6b4128', -1.9, 0, -4.58));
    add(fuse(deco));
    add(C(.44, .44, .04, '#fffdf4', 0, 0, 0, 28).at(-1.9, 1.95, -4.6).rx(PI / 2));
    // the fountain
    add(G(C(.86, .92, .32, '#c4cbd8', 0, 0, 0, 24), C(.74, .74, .02, '#3f9ae8!', 0, .32, 0, 24), C(.13, .18, .7, '#d8dee8', 0, .3, 0, 12), C(.34, .12, .18, '#c4cbd8', 0, .92, 0, 20), C(.28, .28, .02, '#3f9ae8!', 0, 1.09, 0, 20), S(.1, '#d8dee8', 0, 1.22, 0, 1)).at(0, 0, FZ));
    const drops = N(36, i => { const m = S(.045, '#bfe6ff!', 0, 0, 0, 0); add(m); return m; });
    // the paving: sixteen slabs, a quarter of an hour each way
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) add(B(SL / 4 - .035, .07, SD / 4 - .035, (i + j) % 2 ? '#efe4c8' : '#e8dbba', PX((i + .5) / 4), -.07, PZ((j + .5) / 4)));
    const band = lay([[0, 0], [.25, 0], [1, .75], [1, 1], [.75, 1], [0, .25]], '#7fdc8f', .02, .02);
    const t1 = lay([[0, .25], [.75, 1], [0, 1]], '#ff8f7a', .06), t2 = lay([[.25, 0], [1, 0], [1, .75]], '#ff8f7a', .04); add(band, t1, t2);
    const rest = []; for (let j = 0; j < 4; j++) rest.push([0, j]); for (let i = 1; i < 4; i++) rest.push([i, 3]);
    const ell = rest.map(([i, j]) => { const m = B(SL / 4 - .06, .03, SD / 4 - .06, '#7fdc8f', PX((i + .5) / 4), .03, PZ((j + .5) / 4)); add(m); return m; });
    const bd = sign('D. E. SHAW', 'Meet me at the fountain #516'); bd.position.set(0, 2.6, 2.2); add(bd);
    const dots = []; for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) dots.push([(i + .2 + .6 * r()) / 13, (j + .2 + .6 * r()) / 13, r()]);
    // where the two of you are: [time, x, z]; you walk there at a steady pace
    const Lx = -2.42, Bz = PZ(0);
    const Y = [[0, -6, -2.6], [w(2, 'You') - .2, -6, -2.6], [w(2, 'fountain') + .1, -1.25, FZ + .5], [w(3) - .1, -1.25, FZ + .5], [w(3, 'leave') - .15, -1.25, FZ + .5], [w(3, 'leave') + 1.0, -5.2, -2.2], [w(4) - .2, -5.2, -2.2], [w(4) + 1.0, -1.25, FZ + .5], [w(6, 'Draw') - .1, -1.25, FZ + .5], [w(6, 'Your') - .1, PX(0), PZ(0) + .42], [w(6, 'bottom') + .2, PX(1) + .36, PZ(0) + .1]];
    const Fr_ = [[0, 6, -2.6], [w(2, 'friend') - .3, 6, -2.6], [w(2, 'fountain') + .1, 1.25, FZ + .5], [u(2).e - .5, 1.25, FZ + .5], [u(2).e + .2, 5.6, -2.2], [w(3, 'other') - .1, 5.6, -2.2], [w(3, 'leave') + 1.6, 1.25, FZ + .5], [w(6, 'Draw') - .1, 1.25, FZ + .5], [w(6, 'friend') - .1, PX(0) - .42, PZ(0)], [w(6, 'side') + .2, PX(0) - .64, PZ(.55)], [u(12).s - .35, PX(0) - .64, PZ(.55)], [u(12).s + .2, .5, FZ + 1.25]];
    const at_ = (L, t) => { let a = L[0]; for (const b of L) { if (t < b[0]) { const k = cl((t - a[0]) / Math.max(.01, b[0] - a[0])); return [lerp(a[1], b[1], eio(k)), lerp(a[2], b[2], eio(k)), abs(a[1] - b[1]) + abs(a[2] - b[2]) > .05 && k < 1 ? 1 : 0, b[1] - a[1], b[2] - a[2]]; } a = b; } return [a[1], a[2], 0, 0, 0]; };
    const q0 = u(12).s - .3, over = w(6, 'Draw') - .15;
    const fac = O([0, .7, -2.9], 24, 6.0, 20), mid = O([0, .9, -2.9], 34, 7.6, 16), flat = O([0, 0, 0], 76, 6.5, 8), joke = O([.5, 1.05, FZ + 1.25], 12, 3.3, 22);
    orbit(s, [[{ t: 0 }, O([0, 2.6, 2.2], 10, 4.2, 30), 0], [{ t: 1.0 }, fac, 1.8], [{ t: w(4) - .3 }, mid, 1.2], [{ t: over }, flat, 1.6], [{ t: q0 }, joke, .9]], .1);
    s.sfx.push({ n: 'splash', t: 1.6, g: .25 }, { n: 'tick', t: w(3, '15'), g: .5 }, { n: 'wrong', t: w(3, 'leave') + 1.7, g: .25 }, { n: 'slide', t: w(9, 'Put'), g: .45 }, { n: 'ding', t: w(9, '9'), g: .4 }, { n: 'ding', t: w(10, '7'), g: .45 });
    s.my = { dots, q0, over, at_, Y, Fr_ };
    return t => {
      lens(s, t); sink(bd, t, 2.6, 6);
      drops.forEach((m, i) => { const k = (t * .7 + i / 36 * 5) % 1, a = (i % 12) / 12 * TAU, rr_ = .14 + .5 * k; m.position.set(cos(a) * rr_, 1.28 + .9 * k - 1.75 * k * k, FZ + sin(a) * rr_); });
      // the people: standing in the square, then lying back on the paving so that from overhead we still see them whole
      const tip = eio((t - over - .3) / 1.0) * (1 - eio((t - q0) / .8));
      [['y', Y], ['f', Fr_]].forEach(([id, L]) => { const P = s.P[id], [x, z, mv, dx, dz] = at_(L, t); P.root.position.set(x, .02 + tip * .1 + mv * .07 * abs(sin(t * 10)), z); P.root.rotation.set(-1.05 * tip, mv && tip < .5 ? Math.atan2(dx, dz) : 0, 0, 'XYZ'); P.root.scale.setScalar(lerp(.74, .4, tip)); });
      // the strip, the two corners, and the move that makes them one square
      const bk = cl((t - w(7, 'strip') + .1) / .3) * (1 - cl((t - w(9, 'Put') + .2) / .3)) + cl((t - u(11).s - .5) / .3);
      band.visible = bk > .02; band.position.y = .02 - .04 * (1 - cl(bk));
      const c1 = t >= w(8, 'corners') - .1, slide = eio((t - w(9, 'Put')) / 1.0) * (1 - eio((t - u(11).s) / .7));
      t1.visible = t2.visible = c1 && t < q0 + .6; t1.position.set(.25 * SL * slide, .06 + .28 * sin(PI * cl((t - w(9, 'Put')) / 1.0)), .25 * SD * slide);
      ell.forEach((m, i) => { m.visible = t >= w(10, 'other') - .1 + i * .05 && t < u(11).s; });
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, M_ = s.my, w = (n, q, o = 0) => s.wt(n, q) + o, u = i => s.u[i - 1];
    if (t < 2.0) return;
    const fac = 1 - cl((t - M_.over) / .4);
    const tagAt = (id, str, c, a = 1) => { const [x, z] = M_.at_(id === 'y' ? M_.Y : M_.Fr_, t); const v = P([x, 1.75, z]); card(k, [Math.max(190, Math.min(880, v[0])), v[1]], [[str, 44]], c, { a }); };
    // the tower clock, 12:00 to 1:00
    const clock = (p, rad, min, from, a = 1) => { const c = P(p), R_ = Math.abs(P([p[0] + rad, p[1], p[2]])[0] - c[0]); if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(c[0], c[1]); g.beginPath(); g.arc(0, 0, R_, 0, TAU); g.fillStyle = '#fffdf4'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#13315c'; g.stroke(); if (from !== null) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R_ - 6, from / 60 * TAU - PI / 2, min / 60 * TAU - PI / 2); g.closePath(); g.fillStyle = '#ffc93a'; g.fill(); } for (let i = 0; i < 12; i++) { const a_ = i / 12 * TAU; g.lineWidth = i % 3 ? 3 : 7; g.beginPath(); g.moveTo(sin(a_) * R_ * .8, -cos(a_) * R_ * .8); g.lineTo(sin(a_) * R_ * .92, -cos(a_) * R_ * .92); g.stroke(); } const m = min / 60 * TAU; g.lineCap = 'round'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(sin(m) * R_ * .76, -cos(m) * R_ * .76); g.stroke(); g.restore(); };
    const hm = m => m >= 60 ? '1:00' : `12:${String(Math.round(m)).padStart(2, '0')}`;
    // line 2: two random times. line 3: you come at 12:10 and wait, your friend comes at 12:40
    let min = 0, from = null;
    if (t >= w(2, 'random') && t < w(3)) min = t < w(2, 'between') ? (t * 137) % 60 : 25;
    if (t >= w(3)) min = 10;
    if (t >= w(3, '15')) { from = 10; min = lerp(10, 25, cl((t - w(3, '15')) / (w(3, 'minutes') + .4 - w(3, '15')))); }
    if (t >= w(3, 'other')) min = lerp(25, 40, cl((t - w(3, 'leave') - .5) / 1.0));
    if (t >= w(4)) { from = null; min = 0; }
    if (fac > 0) clock([-1.9, 1.95, -4.55], .43, min, from, fac);
    if (t >= w(2, 'random') && t < w(3)) { const spin = t < w(2, 'between'); tagAt('y', spin ? hm((t * 97) % 60) : 'you: 12:?', 'b'); tagAt('f', spin ? hm((t * 71 + 23) % 60) : 'friend: 12:?', 'g'); }
    else if (t >= w(2, 'You') && t < w(2, 'random')) { tagAt('y', 'you', 'b', on('2@You', .25)); tagAt('f', 'friend', 'g', on('2@friend', .25)); }
    if (t >= w(3) && t < w(4) - .2) {
      if (t < w(3, 'other')) tagAt('y', past('3@15+-.1') ? `waiting: ${Math.round(min - 10)} min` : 'you: 12:10', 'b');
      else if (t < w(3, 'leave') + .5) tagAt('y', 'gone at 12:25', 'r');
      if (t >= w(3, 'leave') + 1.2) { tagAt('f', 'friend: 12:40', 'g'); card(k, [-.9, 1.1, FZ], [['missed!', 58]], 'r', { k: on('3@leave+1.5', .25) }); }
    }
    if (t < M_.over + .9 || t >= M_.q0) {
      // the joke: sixteen minutes on a clock of their own
      if (t >= M_.q0 + .5) { const q = cl((t - M_.q0 - .5) / .4); g.save(); g.globalAlpha *= q; const x = 850, y = 560; g.translate(x, y); g.beginPath(); g.arc(0, 0, 128, 0, TAU); g.fillStyle = '#fffdf4'; g.fill(); g.lineWidth = 9; g.strokeStyle = '#13315c'; g.stroke(); const m = lerp(0, 16, cl((t - w(12, 'waited')) / .7)) / 60 * TAU; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 118, -PI / 2, Math.min(m, TAU / 4) - PI / 2); g.closePath(); g.fillStyle = '#ffc93a'; g.fill(); if (m > TAU / 4) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 118, 0, m - PI / 2); g.closePath(); g.fillStyle = k.C('r'); g.fill(); } for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(sin(a) * 100, -cos(a) * 100); g.lineTo(sin(a) * 114, -cos(a) * 114); g.stroke(); } g.restore(); card(k, [x, y + 190], [['16 min', 56]], 'r', { k: q }); }
      return;
    }
    // ---- the square of every day
    const out = 1 - cl((t - M_.q0 + .2) / .3), Q_ = (u_, v) => P(SEG(u_, v, .08)), ln = (a, b, c, wd, q = 1, o) => k.line(SEG(...a, .08), SEG(...b, .08), c, wd, { k: q, a: out, ...o });
    const C4 = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], dq = cl((t - w(6, 'Draw') - .2) / 1.0); if (dq > 0) k.path(C4.map(c => SEG(...c, .08)), 'w', 12, { k: dq, a: out });
    const word_ = (str, x, y, z, c, a, rot) => word(k, str, x, y, z, c, { a: a * out, rot, line: '#ffffff' });
    const tx = cl((t - w(6, 'time') + .1) / .3), ty = cl((t - w(6, 'friend')) / .3), axis = (t < w(8, '3#1') - .1 || t >= u(10).s ? 1 : 0);
    const bl = Q_(0, 0), br = Q_(1, 0), tl = Q_(0, 1);
    if (tx > 0) { word_('12:00', bl[0] + 10, bl[1] + 45, 40, '#1767dd', tx * axis); word_(process.env.VARY === 'mirror' ? '←  your time' : 'your time  →', (bl[0] + br[0]) / 2, bl[1] + 47, 46, '#1767dd', tx * axis); word_('1:00', br[0] - 20, br[1] + 45, 40, '#1767dd', tx * axis); ln([0, -.012], [1, -.012], 'b', 10, cl((t - w(6, 'Your')) / Math.max(.3, w(6, 'bottom') - w(6, 'Your')))); }
    if (ty > 0) { word_("friend’s time  →", bl[0] - 44, (bl[1] + tl[1]) / 2, 46, '#c96a00', ty, -PI / 2); word_('1:00', tl[0] - 56, tl[1] + 14, 40, '#c96a00', ty); ln([-.012, 0], [-.012, 1], 'g', 10, cl((t - w(6, 'friend')) / Math.max(.3, w(6, 'side') - w(6, 'friend')))); }
    // the dots
    const dk = (t < w(8, 'corners') - .1 ? 1 : 1 - cl((t - w(9, 'Put') + .25) / .25)) + cl((t - u(11).s - .65) / .3);
    if (dk > 0) M_.dots.forEach(([a, b, q]) => { const e = cl((t - w(6, 'dot') - q * .7) / .2); if (e <= 0) return; const v = Q_(a, b), inS = Math.abs(a - b) < .25; let c = '#13315c', rad = 6.5; if (t >= w(7, 'strip') - .1) { c = inS ? '#0f7a3c' : '#9aa2b4'; rad = inS ? 8 : 5.5; } if (t >= w(8, 'corners') - .1 && t < w(9, 'Put')) { c = inS ? '#8fa68f' : '#a81f18'; rad = inS ? 5 : 8; } g.save(); g.globalAlpha *= out * cl(dk); g.beginPath(); g.arc(v[0], v[1], rad * e, 0, TAU); g.fillStyle = c; g.fill(); g.restore(); });
    // one dot read off both sides
    if (t >= w(6, 'way') - .5 && t < w(7)) { const a = .3, b = .7, v = Q_(a, b), q = cl((t - w(6, 'way') + .5) / .3); ln([a, b], [a, 0], 'b', 8, q, { dash: [18, 14] }); ln([a, b], [0, b], 'g', 8, q, { dash: [18, 14] }); k.disc('', v[0], v[1], 22, 'p', { k: q }); card(k, [v[0] + 210, v[1]], [['you 12:18', 46, 'b'], ['friend 12:42', 46, 'g']], 'p', { k: q }); }
    // the strip: same time down the middle, a quarter of an hour either side
    if (t >= w(7, 'meet') - .1 && t < w(8) - .1) {
      ln([0, 0], [1, 1], 'w', 9, cl((t - w(7, 'meet')) / .5), { dash: [22, 16] });
      const q = cl((t - w(7, '15') + .1) / .5); ln([.25, 0], [1, .75], 'n', 12, q); ln([0, .25], [.75, 1], 'n', 12, q);
      if (q > 0) { ln([.5, .5], [.75, .5], 'p', 11, q); ln([.5, .5], [.25, .5], 'p', 11, q); card(k, Q_(.625, .41), [['15 min', 44]], 'p', { k: q }); card(k, Q_(.375, .59), [['15 min', 44]], 'p', { k: q }); }
      card(k, Q_(.12, .06), [['same time', 40]], 'w', { k: on('7@meet', .25), a: 1 - q });
      card(k, Q_(.8, .9), [['meet', 56]], 'n', { k: on('7@strip', .25) });
    }
    const tri = (pts, c, q) => { if (q > 0) k.pts(pts.map(p => Q_(...p)), c, 11, { close: 1, a: out * q }); };
    if (t >= w(8, 'corners') - .1 && t < w(9, 'Put')) { const a = t >= w(8, 'triangle') - .1; tri([[0, .25], [.75, 1], [0, 1]], 'r', 1); tri([[.25, 0], [1, 0], [1, .75]], 'r', 1); if (!a) { card(k, Q_(.22, .8), [['miss', 52]], 'r', { k: on('8@corners', .25) }); card(k, Q_(.78, .2), [['miss', 52]], 'r', { k: on('8@corners', .25) }); } }
    const span = (a, b, str, at, off, q) => { if (q <= 0) return; const A = Q_(...a), B_ = Q_(...b); k.seg(A[0] + off[0], A[1] + off[1], lerp(A[0], B_[0], q) + off[0], lerp(A[1], B_[1], q) + off[1], 'p', 11); for (const e of [A, B_]) k.seg(e[0] + off[0] - off[1] * .8 - (off[0] ? 0 : 0), e[1] + off[1] - off[0] * .8, e[0] + off[0] + off[1] * .8, e[1] + off[1] + off[0] * .8, 'p', 9, { a: q }); card(k, at, [[str, 60]], 'p', { k: q }); };
    const br_ = Q_(1, 0), bm = Q_(.625, 0), rm = Q_(1, .375);
    if (t >= w(8, '3#1') - .1 && t < u(10).s) {
      span([.25, 0], [1, 0], '¾', [bm[0], br_[1] + 54], [0, 16], cl((t - w(8, '3#1') + .1) / .3));
      span([1, 0], [1, .75], '¾', [rm[0] + 68, rm[1]], [16, 0], cl((t - w(8, '3#2') + .1) / .3));
    }
    if (t >= w(9, 'square') - .1 && t < u(11).s) tri([[.25, 0], [1, 0], [1, .75], [.25, .75]], 'w', cl((t - w(9, 'square') + .1) / .3));
    // the tiles, counted
    const lines = cl((t - w(9, "That's")) / .25);
    if (lines > 0 && t < u(11).s) for (let i = 1; i < 4; i++) { ln([i / 4, 0], [i / 4, 1], 'w', 4, lines); ln([0, i / 4], [1, i / 4], 'w', 4, lines); }
    if (t >= w(9, "That's") && t < u(11).s) { let n = 0; for (let j = 2; j >= 0; j--) for (let i = 1; i < 4; i++) { const v = Q_((i + .5) / 4, (j + .5) / 4); k.disc(String(++n), v[0], v[1], 44, 'r', { k: cl((t - w(9, "That's") - n * .04) / .2), tc: '#ffffff' }); } }
    if (t >= w(10, 'other') - .1 && t < u(11).s) { const rest = []; for (let j = 0; j < 4; j++) rest.push([0, j]); for (let i = 1; i < 4; i++) rest.push([i, 3]); rest.forEach(([i, j], n) => { const v = Q_((i + .5) / 4, (j + .5) / 4); k.disc(String(n + 1), v[0], v[1], 44, 'n', { k: cl((t - w(10, 'other') + .1 - n * .05) / .2), tc: '#ffffff' }); }); }
    if (t >= u(11).s + .6) { tri([[0, 0], [.25, 0], [1, .75], [1, 1], [.75, 1], [0, .25]], 'n', on('11@7', .3)); card(k, Q_(.5, .5), past('11@44') ? [['7 in 16', 70], ['≈ 44%', 56]] : [['7 in 16', 70]], 'n', { k: on('11@7', .3) }); }
  },
});
export default F;
// VARY only moves labels here, not the scene, so the mirrored version is drawn together with the others (kit/vary.py own_mirror)
