// Model village, fourth batch: salt on a long road, a ring road with a tank that goes below nothing, a fence round an orchard, a courier's yard. Runs on core/lesson.mjs
import { G, B, R, C, S, T, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, mix, rod, setRod, fuse, rr, texq, block, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, rich } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, V3 = THREE.Vector3;
const O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov });
const lens = (s, t) => { const c = s.cams.path(t), h = 2 * Math.hypot(...c.look.map((v, i) => v - c.eye[i])) * Math.tan(c.fov * PI / 360); s.lk.aor = Math.min(.9, h * .027); s.lk.maxsh = Math.max(16, h * .62); };
const LOOK = { sun: [-.7, .95, .5], key: [1.04, .98, .88], sky: [.46, .55, .76], ground: [.42, .48, .6], bgt: [.55, .73, .94], bgb: [.76, .87, .98], bloom: .03, vig: .08, sat: 1.2, ao: .85, aor: .3, blur: 0 };
const DAY = { ...LOOK, key: [1.3, 1.1, .8], ground: [.36, .45, .38], bgt: [.4, .66, .92], bgb: [.95, .92, .76] };
const pine = (x, z, s) => G(C(.03, .035, .1, '#7a4a2c', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .17 - i * .04, .2, i % 2 ? '#2f7f63' : '#3a9272', 0, .08 + i * .12, 0, 9)), C(0, .07, .09, '#ffffff', 0, .43, 0, 9)).at(x, 0, z).sc(s);
const bush = (x, z, s, c = '#4f9f48') => G(C(.03, .04, .16, '#84583a', 0, 0, 0, 6), S(.17, c, 0, .27, 0, 1), S(.12, shade(c, 1.12), .06, .4, .03, 1)).at(x, 0, z).sc(s);
const home = (x, z, s, wall, roof, ry = 0) => G(B(.5, .34, .4, wall), poly([[-.31, 0], [.31, 0], [0, .27]], .46, roof, 0, .34, 0), B(.11, .2, .02, '#7a4a2c', 0, 0, .205), ...[-1, 1].map(q => B(.09, .09, .02, '#ffd76a!', q * .16, .15, .205))).at(x, 0, z).ry(ry).sc(s);
const ground = (s, c) => s.add(B(150, .2, 90, c, 15, -.21, 0));
// the firm's sign stands in the place itself. The camera is already on the move when it lifts away. at = where its posts are, el and wd = the first view
const stand = (s, firm, title, o, [x, z], el, wd) => { const p = plate(firm, title, 3.6, 2.07, { bg: '#ffffff', frame: '#13315c', res: 560, fz: .1, tf: 'Bricolage', ...o }); const q = G(p.at(0, 1.75, 0), ...[-1.3, 1.3].map(v => C(.07, .07, .9, '#7a5236', v, 0, -.06, 8))); q.at(x, 0, z); p.rotation.x = -el * PI / 180 * .7; s.add(q); return [[{ t: 0 }, O([x, 1.6, z], el, wd, 20), 0], t => { const k = ei((t - 1.45) / 1.1); q.position.y = 14 * k; q.visible = k < 1; }]; };
const key = L => t => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) return lerp(L[i - 1][1], L[i][1], eio((t - L[i - 1][0]) / (L[i][0] - L[i - 1][0]))); return L[L.length - 1][1]; };
const lin = L => t => { if (t <= L[0][0]) return L[0].slice(1); for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const u = cl((t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[i].slice(1).map((v, j) => lerp(L[i - 1][j + 1], v, u)); } return L[L.length - 1].slice(1); };
const grip = (p, i = 1) => { p.root.updateMatrixWorld(true); return p.arms[i].grip.getWorldPosition(new V3()); };
// a small white card of text drawn on the picture
const board = (k, x, y, str, z, c = 'w', q = 1, a = 1) => k.tag(str, [x, y], c, { k: q, z, a });

// ------------------------------------------------------------------ 174 · two salt depots. One road, 7 houses
const HK = [1, 3, 7, 8, 10, 20, 22], KX = km => (km - 11.5) * .44, HZ = i => i === 3 ? -2.45 : -1.05, GOLD = [1, .7, .08], ORA = [.95, .36, .08], GREY = [.45, .5, .62];
F.QQ174 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'snow', look: LOOK, music: 'quirky*.55', cy: [790, 930, 640], y0: 992,
  facts: [['2@7', 'houses', '7', 'b'], ['3@2', 'salt depots', '2', 'g'], ['4@smallest', 'distance', 'smallest', 'n']],
  work: [['7@move', 'best spot: the middle house'], ['8@split#2', 'split at the big gap'], ['9@14', 'left: 6 + 4 + 0 + 1 + 3 = {g|14}'], ['10@2#3', 'right: 0 + 2 = {g|2}']], answer: ['11@16', '16 km'],
  cast: { v: ['s2 h:side/brown t:shirt/#3f86d8 l:navy f:black mo:brown nomark', 30, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'v:happy+show' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; ground(s, '#cfdff4'); const [sk, hideSign] = stand(s, 'BANK OF AMERICA', 'Two salt depots #174', { c: '#0f2b57', c2: '#d0342a', lw: .9 }, [0, -1.35], 20, 4.6);
    s.add(B(12.4, .04, .85, '#59637c', 0, 0, 0), ...N(31, i => B(.18, .045, .04, '#ffffff', -6 + i * .4, 0, 0)), ...N(24, i => B(.03, .05, .14, '#13315c', KX(i), 0, .5)));
    const r = rng('salt'); for (let i = 0; i < 56; i++) { const x = (r() - .5) * 15, z = i < 34 ? -4.2 - r() * 4 : 4.6 + r() * 4; s.add(pine(x, z, 1 + r() * .9)); }
    const WALL = ['#ffd9a0', '#ffc2a8', '#b8d8ff', '#ffd9a0', '#d8c4ff', '#ffd9a0', '#bfeac9'];
    const hs_ = HK.map((km, i) => { const base_ = home(0, 0, 1.45, WALL[i], '#8a94ad'), roof = fuse(G(poly([[-.34, -.005], [.34, -.005], [0, .29]], .48, '#ffffff', 0, .34, 0))), g = G(base_, roof.sc(1.45)); base_.children[1].visible = false; g.at(KX(km), 0, HZ(i)); s.add(g); roof.position.y = 0; g.roof = roof.children[0].material; return g; });
    const heap = c => { const q = rng('h' + c), g = G(C(0, .34, .46, c, 0, .02, 0, 12), ...N(14, () => { const a = q() * TAU, d = .12 + q() * .26; return S(.035, '#fff4c2', cos(a) * d, .04 + (.34 - d) * .7, sin(a) * d, 0); })); g.scale.setScalar(1.6); s.add(g); return g; }; const hA = heap('#ffbe14'), hB = heap('#f9781c');
    const bar = G(...[-1, 1].map(q => C(.035, .035, .62, '#d0342a', 0, 0, q * .5, 8)), ...N(6, i => B(.07, .11, .17, i % 2 ? '#ffffff' : '#d0342a', 0, .4, -.43 + i * .17))); s.add(bar);
    // the man and his door
    s.add(B(2.2, 1.7, .5, '#ffe1d0', 29.2, 0, -1.6), poly([[-1.35, 0], [1.35, 0], [0, .85]], .7, '#c8452f', 29.2, 1.7, -1.6), B(.6, 1.15, .06, '#7a4a2c', 29.2, 0, -1.33), B(.42, .42, .05, '#ffd76a!', 30.55, .75, -1.6), ...[[31.9, -1.9], [27.3, -2], [33, -3], [26, -3.4], [32.4, -.9]].map(([x, z]) => pine(x, z, 2.6)));
    const shaker = G(C(.13, .15, .36, '#ffffff', 0, 0, 0, 20), C(.11, .135, .09, '#aab4c6', 0, .36, 0, 20), S(.11, '#c3ccdb', 0, .44, 0, 2).sc(1, .5, 1), texq(.25, .13, (g, W, H) => { g.fillStyle = '#17467f'; g.fillRect(0, 0, W, H); block(g, 'SALT', 4, 2, W - 8, H - 4, { font: 'Bricolage', c: '#ffffff' }); }, 0, .18, .153, 0, { res: 700, glow: 1 })); s.add(shaker);
    const t3 = w(3, '2'), aw = w(3, 'anywhere'), nr = w(3, 'nearest'), av = w(6, "isn't"), md = w(6, 'middle'), mv = w(7, 'move'), b6 = w(6, 'Start'), ret = w(8, 'choose') - .3;
    s.dA = key([[aw - .2, 5], [aw + .45, 14], [aw + 1.0, 2], [nr, 4], [b6, 4], [b6 + .6, 3], [av - .3, 3], [av + .3, 5.8], [md - .2, 5.8], [md + .4, 7], [mv, 7], [mv + .9, 8], [w(8) - .3, 8], [w(8) + .2, 7]]);
    s.dB = key([[aw - .2, 18], [aw + .45, 9], [aw + 1.0, 21], [nr, 17], [w(10) - .2, 17], [w(10) + .5, 20]]);
    s.bOn = t => t >= t3 - .15 && (t < b6 - .1 || t >= w(8, 'first', 0) || false);
    const bBack = w(10, 'other') - .3; s.bOn = t => t >= t3 - .15 && t < b6 - .1 || t >= bBack;
    s.two = t => t < b6 - .1 || t >= ret; const tq = s.u[11].s - .35; s.tq = tq; s.ret = ret; s.b6 = b6;
    s.col = (i, t) => { if (t < nr) return GREY; if (t < b6) return abs(HK[i] - s.dA(t)) <= abs(HK[i] - s.dB(t)) ? GOLD : ORA; if (t < w(8, 'split#2')) return GREY; return i < 5 ? GOLD : ORA; };
    orbit(s, [sk, [{ t: .55 }, O([0, 0, .25], 34, 10.2), 2.2], [{ t: tq }, O([30.1, 1.25, 0], 7, 3.3, 20), 0]], .12);
    s.sfx.push(...N(7, i => ({ n: 'pop', t: w(2, '7') + i * .12, g: .3 })), { n: 'thud', t: t3, g: .5 }, { n: 'slide', t: aw, g: .4 }, { n: 'wrong', t: av + .3, g: .4 }, { n: 'slide', t: md, g: .4 }, { n: 'slide', t: mv, g: .4 }, { n: 'thud', t: w(8, 'split#2') + .1, g: .7 });
    return t => {
      lens(s, t); hideSign(t); const man = s.P.v;
      hs_.forEach((g, i) => { const k = back(cl((t - w(2, '7') - i * .12 + .1) / .35)), away = i >= 5 && !s.two(t); g.visible = k > .01 && !away; g.scale.setScalar(Math.max(.01, k)); const c = s.col(i, t); g.roof.r = c[0]; g.roof.g = c[1]; g.roof.b = c[2]; });
      const dk = cl((t - t3 + .15) / .35); hA.visible = t >= t3 - .15; hA.position.set(KX(s.dA(t)), 1.6 * (1 - eo(dk)), 0); hB.visible = s.bOn(t); const dk2 = t < b6 ? dk : cl((t - bBack) / .35); hB.position.set(KX(s.dB(t)), 1.6 * (1 - eo(dk2)), 0);
      const bt = w(8, 'split#2') - .15, bk = cl((t - bt) / .3); bar.visible = t > bt; bar.position.set(KX(15), 2 * (1 - ei(bk)), 0);
      man.root.visible = shaker.visible = t >= tq; if (t >= tq) { const g = grip(man); shaker.position.set(g.x, g.y - .3, g.z + .12); shaker.rotation.z = .12 * sin(t * 3); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k; if (t > s.tq) return; const w = (n, q, o = 0) => s.wt(n, q) + o, hx = km => P([KX(km), 0, 0])[0], road = P([0, 0, .5])[1];
    HK.forEach((km, i) => { const q = cl((t - w(2, 'numbers') - i * .09 + .1) / .3); if (q <= 0 || i >= 5 && !s.two(t)) return; const p = P([KX(km), .95, HZ(i)]); k.disc(String(km), p[0], p[1] - 38, 42, 'b', { k: q, tc: '#ffffff' }); });
    if (past('2@kilometres') && !past(3)) board(k, 540, road + 90, 'km along the road', 48, 'b', on('2@kilometres', .3));
    // who goes where, while the heaps are still wandering
    if (past('3@nearest') && t < s.b6) HK.forEach((km, i) => { const d = abs(km - s.dA(t)) <= abs(km - s.dB(t)) ? s.dA(t) : s.dB(t), y = road + 22 + (i % 3) * 22; k.seg(hx(km), y, lerp(hx(km), hx(d), on('3@nearest', .5)), y, d === s.dA(t) ? '#e09a00' : '#e8660c', 11); k.seg(hx(km), road + 4, hx(km), y, '#7b8db0', 4, { casing: null }); });
    if (past('4@smallest') && t < s.b6) board(k, 540, road + 150, 'total distance = ?', 58, 'w', on('4@smallest', .3));
    if (past('6@average') && !past('6@middle', )) { const p = P([KX(5.8), .5, 0]); board(k, p[0], road + 70, 'average 5.8', 46, 'r', on('6@average', .25)); }
    if (past("6@isn't") && !past('6@middle')) k.cross(hx(5.8), road + 70, 62, 'r', on("6@average+.25", .25), 14);
    if (past('6@middle') && !past(7, )) board(k, hx(7), road + 70, 'middle house', 48, 'g', on('6@middle', .3));
    // move off the middle: three get further, two get closer
    if (past('7@further') && !past(8)) { [0, 1, 2].forEach(i => board(k, hx(HK[i]), road + 62, '+1', 54, 'r', on('7@further', .3))); if (past('7@closer')) [3, 4].forEach(i => board(k, hx(HK[i]) + 18, road + (i === 3 ? 134 : 62), '−1', 54, 'n', on('7@closer', .3))); board(k, hx(3), road + 210, '3 further', 56, 'r', on('7@further', .3)); if (past('7@closer')) board(k, hx(11), road + 210, '2 closer', 56, 'n', on('7@closer', .3)); }
    if (past('8@gap') && !past(9)) k.dim([KX(10), .02, .55], [KX(20), .02, .55], 'gap: 10 km', 'r', { k: on('8@gap', .5), z: 50, dy: 56, w: 10 });
    // every house's distance, one under another
    const bars = (list, d, col, t0, step, out) => list.forEach((i, j) => { const q = cl((t - t0 - j * step) / .3); if (q <= 0) return; const km = HK[i], y = road + 42 + j * 52, x0 = hx(km), x1 = hx(d); k.seg(x0, road + 4, x0, y, '#7b8db0', 4, { casing: null, a: q }); if (km !== d) k.seg(x0, y, lerp(x0, x1, eo(q)), y, col, 20); else k.disc('', x0, y, 9, col, {}); board(k, km === d ? x0 + 36 : (x0 + x1) / 2, y, String(abs(km - d)), 48, 'w', q); });
    if (past('9@7')) { bars([0, 1, 2, 3, 4], 7, '#e09a00', w(9, 'All') - .1, (w(9, '14') - w(9, 'All')) / 5); }
    if (past('10@2')) bars([5, 6], 20, '#e8660c', w(10, '2#2') - .2, .45);
    if (past('9@14')) { board(k, hx(15), 372, past('11@16') ? '14 + 2 = 16 km' : '14 km', past('11@16') ? 74 : 62, past('11@16') ? 'n' : 'g', on(past('11@16') ? '11@16' : '9@14', .3)); if (past('10@more') && !past('11@16')) board(k, hx(20.5), 372, '+2 km', 62, 'g', on('10@more', .3)); }
  },
});

// ------------------------------------------------------------------ 371 · running on empty. A ring road: station 1 at the top, then clockwise. u = how far round, in legs
const RX = 3.3, RZ = 2.55, at_ = (u, k = 1) => { const a = -PI / 2 + u * PI / 2; return [cos(a) * RX * k, sin(a) * RZ * k]; }, ST = [4, 8, 7, 3], RD = [7, 5, 4, 5], SPOS = [[0, -3.15], [4.05, 0], [0, 3.15], [-4.05, 0]];
F.QQ371 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Mental maths'], mood: 'day', look: DAY, music: 'funk*.5', cy: [790, 930, 640], y0: 992,
  facts: [['2@empty', 'tank', 'empty', 'r'], ['2@4', 'stations', '4', 'b'], ['3@roads', 'roads', 'use fuel', 'n']],
  work: [['6@22', 'petrol {n|22} L, ring {r|21} L'], ['8@minus', 'from 1: {r|−3}, ', '9@zero', '0, ', '9@3', '+3, ', '9@1', '+1'], ['10@after', 'start just after the lowest']], answer: ['11@second', 'Station 2'],
  cast: { a: ['s3 h:crop/ginger t:apron/#2f9a72 l:navy f:black hat:cap/red nomark', 29.65, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'a:flat+point' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; ground(s, '#8cc65a'); const [sk, hideSign] = stand(s, 'SQUAREPOINT CAPITAL', 'Running on empty #371', { c: '#0f2b57', c2: '#1f6fe0', lw: .94 }, [0, 0], 30, 5.2);
    s.add(...N(72, i => { const [x, z] = at_(i / 18), [x2, z2] = at_((i + 1) / 18), L = Math.hypot(x2 - x, z2 - z); return B(.56, .04 + (i % 2) * .002, L + .06, '#59637c', (x + x2) / 2, 0, (z + z2) / 2).ry(Math.atan2(x2 - x, z2 - z)); }), ...N(36, i => { const [x, z] = at_(i / 9), [x2, z2] = at_(i / 9 + .04); return B(.05, .05, .2, '#ffffff', x, 0, z).ry(Math.atan2(x2 - x, z2 - z)); }));
    const r = rng('ring'); for (let i = 0; i < 90; i++) { const x = (r() - .5) * 17, z = (r() - .5) * 15; if (abs(x) < 5.2 && abs(z) < 3.9) continue; s.add(bush(x, z, 1.2 + r(), ['#3f9a50', '#5db04c', '#2f8a56'][i % 3])); }
    const sts = SPOS.map(([x, z], i) => { const g = G(R(1.15, .06, .7, '#d8dde8', 0, 0, 0, .02), ...[-.45, .45].map(q => C(.035, .035, .62, '#ffffff', q, 0, -.18, 8)), R(1.2, .13, .55, ['#e2523f', '#3f86d8', '#e7a51f', '#8a5cc8'][i], 0, .62, -.12, .03), ...[-.2, .2].map(q => G(R(.17, .34, .15, '#ffffff', 0, 0, 0, .03), B(.11, .09, .02, '#2b3246', 0, .2, .08), B(.17, .06, .15, ['#e2523f', '#3f86d8', '#e7a51f', '#8a5cc8'][i], 0, .34, 0)).at(q, .06, .1))).at(x, 0, z); s.add(g); return g; });
    const car = G(R(.34, .18, .62, '#e2332b', 0, .09, 0, .06), R(.3, .17, .32, '#e2332b', 0, .24, -.05, .06), B(.31, .09, .22, '#bfe6ff', 0, .29, -.05), ...[-1, 1].flatMap(q => [-.19, .19].map(z => C(.085, .085, .07, '#232733', q * .17, .085, z, 14).rz(PI / 2)))); s.add(car);
    // the man from the till, and pump 2
    s.add(B(2.0, 1.5, .5, '#f4efe4', 29.1, 0, -1.7), B(2.3, .28, .8, '#e2523f', 29.1, 1.5, -1.6), B(1.3, .7, .05, '#bfe6ff', 29.1, .55, -1.43), texq(.62, .24, (g, W, H) => { g.fillStyle = '#e2523f'; g.fillRect(0, 0, W, H); block(g, 'TILL', 4, 2, W - 8, H - 4, { font: 'Bricolage', c: '#ffffff' }); }, 28.8, 1.64, -1.19, 0, { res: 400, glow: 1 }), ...[[27, -2.4], [32.8, -2.2], [33.6, -3.4], [26, -3]].map(([x, z]) => bush(x, z, 4)));
    s.add(R(.75, .72, .4, '#c2783a', 28.8, 0, .25, .03), B(.83, .06, .48, '#fff6e4', 28.8, .72, .25), R(.34, .2, .26, '#47506a', 28.8, .78, .25, .04), R(.26, .14, .05, '#8fd4ff!', 28.8, .98, .18, .02));
    const pump = G(R(.72, 1.5, .42, '#ffffff', 0, 0, 0, .08), R(.76, .22, .46, '#3f86d8', 0, 1.46, 0, .06), texq(.4, .34, (g, W, H) => { g.fillStyle = '#13315c'; g.fillRect(0, 0, W, H); block(g, '2', 0, 0, W, H, { font: 'Bricolage', c: '#ffffff' }); }, 0, 1.24, .214, 0, { res: 500, glow: 1 }), texq(.66, .46, (g, W, H) => { g.fillStyle = '#ffe15c'; g.fillRect(0, 0, W, H); g.strokeStyle = '#d0342a'; g.lineWidth = H * .07; g.strokeRect(0, 0, W, H); block(g, 'OUT OF\nORDER', W * .06, H * .08, W * .88, H * .84, { font: 'Bricolage', c: '#b3261c' }); }, 0, .72, .22, 0, { res: 500, glow: 1 }).rz(-.08), rod([.37, 1.0, 0], [.5, .5, .15], .03, '#232733'), rod([.5, .5, .15], [.37, .2, 0], .03, '#232733')).at(30.55, 0, .05); s.add(pump);
    const t1 = w(7, 'first') - .2, d8 = w(8, 'use'), m3 = w(8, 'minus') + .25, z0 = w(9, 'zero'), p3 = w(9, '3'), p1 = w(9, '1'), after = w(10, 'after') - .2;
    const hop = i => w(4) + i * .42;
    const LAP = lin([[t1, 0, 0], [w(8, '4'), 0, 0], [w(8, '4') + .4, 0, 4], [d8, 0, 4], [m3, 1, -3], [m3 + .15, 1, -3], [m3 + .45, 1, 5], [z0 + .15, 2, 0], [z0 + .25, 2, 0], [z0 + .45, 2, 7], [p3 + .2, 3, 3], [p3 + .3, 3, 3], [p3 + .5, 3, 6], [p1 + .2, 4, 1]]);
    const g0 = after + .4, legs = [], dur = (w(11, 'station') - g0) / 4; let g_ = 0; for (let j = 0; j < 4; j++) { const st = (1 + j) % 4, a = g0 + j * dur; g_ += ST[st]; legs.push([a, 1 + j, g_ - ST[st]], [a + dur * .3, 1 + j, g_]); g_ -= RD[st]; legs.push([a + dur, 2 + j, g_]); } const AG = lin(legs);
    s.run = t => { if (t >= after) return AG(t); if (t >= t1) return LAP(t); let u = t < 3 ? 1.6 + 2.9 * t / 3 : .5; if (t >= w(4)) u = [0, 1, 2, 3][Math.floor(cl((t - w(4)) / 6, 0, .999) * 14) % 4]; return [u, 0]; };
    s.Tm = { t1, m3, z0, p3, p1, after, g0, dur }; const tq = s.u[11].s - .35; s.tq = tq;
    orbit(s, [sk, [{ t: .55 }, O([0, 0, -.3], 55, 10.2), 2.2], [{ t: tq }, O([30.05, 1.15, 0], 7, 3.4, 20), 0]], .12);
    s.sfx.push({ n: 'engine', t: d8, g: .3 }, { n: 'engine', t: z0 - 1, g: .3 }, { n: 'engine', t: g0, g: .3 }, { n: 'wrong', t: m3, g: .4 }, ...N(4, i => ({ n: 'coin', t: w(3, ['4', '8', '7', '3'][i]), g: .3 })));
    return t => {
      lens(s, t); hideSign(t); const [u] = s.run(t), [x, z] = at_(u), [x2, z2] = at_(u + .03), k = 1; car.visible = k > .01; car.scale.setScalar(Math.max(.01, k * 1.7)); car.position.set(x, .05, z); car.rotation.y = Math.atan2(x2 - x, z2 - z);
      sts.forEach((o, i) => { const q = back(cl((t - w(2, '4') - i * .14 + .1) / .4)); o.visible = q > .01; o.scale.setScalar(Math.max(.01, q) * 1.3 * (1 + (i === 1 && t > w(11, 'second') ? .14 * sin(PI * cl((t - w(11, 'second')) / .6)) : 0))); });
      s.P.a.root.visible = pump.visible = t >= tq;
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k; if (t > s.tq) return; const Tm = s.Tm;
    // stations: number and litres
    if (past('2@4')) SPOS.forEach(([x, z], i) => { const p = P([x, 1.0, z]), q = on('2@4', .3), lit = past(['3@4', '3@8', '3@7#2', '3@3'][i]) ? ST[i] : null; k.disc(String(i + 1), cl(p[0] - (lit === null ? 0 : 76), 46, 950), p[1] - 8, 40, past('11@second') && i === 1 ? 'n' : 'b', { k: q, tc: '#ffffff' }); if (lit !== null) board(k, cl(p[0] + 40, 160, 990), p[1] - 8, `+${lit} L`, 56, 'n', on(['3@4', '3@8', '3@7#2', '3@3'][i], .3)); });
    ['3@7', '3@5', '3@4#2', '3@5#2'].forEach((wd, i) => { if (!past(wd)) return; const [x, z] = at_(i + .5), p = P([x, .05, z]); board(k, p[0], p[1], `−${RD[i]}`, 60, 'r', on(wd, .3)); });
    // the gauge in the middle of the ring
    const c = P([0, 0, 0]), cx = c[0], cy = c[1] + 22, R_ = 155; const [u, val] = s.run(t); const below = cl((t - at('7@below') + .1) / .4), ang = v => PI + (v + 4) / 13 * PI;
    if (past('2@empty') && !(past('6@22') && !past(7))) { const q = on('2@empty', .3); g.save(); g.globalAlpha *= q; g.beginPath(); g.arc(cx, cy, R_ + 22, PI, TAU); g.lineTo(cx + R_ + 22, cy + 66); g.lineTo(cx - R_ - 22, cy + 66); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = '#13315c'; g.lineWidth = 6; g.stroke(); g.lineWidth = 26; g.strokeStyle = '#8fd6a5'; g.beginPath(); g.arc(cx, cy, R_ - 8, ang(0), ang(9)); g.stroke(); g.strokeStyle = below > 0 ? `rgba(226,70,58,${below})` : 'rgba(0,0,0,0)'; g.beginPath(); g.arc(cx, cy, R_ - 8, ang(-4), ang(0)); g.stroke(); rich(g, k.S, 'E', cx + cos(ang(0)) * (R_ - 48), cy + sin(ang(0)) * (R_ - 48), 40, { al: 'center', font: k.S.num }); const A = ang(Math.max(-4, Math.min(9, val))); k.seg(cx, cy, cx + cos(A) * (R_ - 24), cy + sin(A) * (R_ - 24), '#13315c', 11); k.disc('', cx, cy, 18, '#13315c', {}); const n = Math.round(val); rich(g, k.S, t < Tm.t1 ? 'empty' : `${n < 0 ? '−' : n > 0 ? '+' : ''}${abs(n)} L`, cx, cy + 40, 50, { al: 'center', font: k.S.num, c: n < 0 ? k.C('r') : k.C('w') }); g.restore(); }
    if (past(4) && !past(6)) { const [x, z] = at_(u), p = P([x, .8, z]); k.disc('?', p[0], p[1] - 30, 40, 'g', { tc: '#ffffff' }); }
    if (past('6@22') && !past(7)) { board(k, cx, cy - 110, '22 L of petrol', 58, 'n', on('6@22', .3)); if (past('6@21')) board(k, cx, cy - 20, 'ring uses 21 L', 58, 'r', on('6@21', .3)); if (past('6@enough')) k.tick(cx, cy + 78, 44, 'n', on('6@enough', .3), 18); }
    // what is in the tank each time you roll in
    const second = t >= Tm.after, V_ = second ? [3, 6, 4, 1] : [-3, 0, 3, 1], T_ = second ? N(4, i => Tm.g0 + (i + 1) * Tm.dur) : [Tm.m3, Tm.z0 + .15, Tm.p3 + .2, Tm.p1 + .2];
    V_.forEach((v, i) => { const q = cl((t - T_[i]) / .3); if (q <= 0) return; const [x, z] = at_(i + .86 + (second ? 1 : 0), .7), p = P([x, .1, z]); k.disc(`${v < 0 ? '−' : v > 0 ? '+' : ''}${abs(v)}`, p[0], p[1], 48, v < 0 ? 'r' : second ? 'n' : 'w', { k: q, tc: '#ffffff' }); });
    if (past('9@here') && !second) { const [x, z] = at_(.86, .7), p = P([x, .1, z]); k.pts(N(30, i => [p[0] + 62 * cos(i / 29 * TAU), p[1] + 62 * sin(i / 29 * TAU)]), 'r', 11, { a: on('9@here', .3) }); board(k, p[0] - 20, p[1] + 96, 'lowest', 48, 'r', on('9@here', .3)); }
    if (past('11@second')) { const p = P([4.05, 0, .55]); board(k, p[0] - 40, p[1] + 34, 'start', 52, 'n', on('11@second', .3)); }
  },
});

// ------------------------------------------------------------------ 166 · fence round the fires
const FIRE = [[6, 8], [7, 8], [6, 9], [4, 6], [3, 7], [0, 4], [0, 5], [4, 3]], FW = ([x, y]) => [x - 3.5, -(y - 6) * .82], HULL = [[4, 3], [7, 8], [6, 9], [0, 5], [0, 4]].map(FW), LEN = ['5.8', '1.4', '7.2', '1', '4.1'];
const CEN = [-.2, 0], TH = (() => { const a = N(96, i => -PI + i / 96 * TAU); HULL.forEach(p => a.push(Math.atan2(p[1] - CEN[1], p[0] - CEN[0]))); return a.sort((x, y) => x - y); })();
const hullR = th => { const d = [cos(th), sin(th)]; let best = 99; HULL.forEach((a, i) => { const b = HULL[(i + 1) % 5], ex = b[0] - a[0], ey = b[1] - a[1], den = d[0] * ey - d[1] * ex; if (abs(den) < 1e-6) return; const r = ((a[0] - CEN[0]) * ey - (a[1] - CEN[1]) * ex) / den, u = ((a[0] - CEN[0]) * d[1] - (a[1] - CEN[1]) * d[0]) / den; if (r > 0 && u >= -.001 && u <= 1.001) best = Math.min(best, r); }); return best; };
const HR_ = TH.map(hullR);
const flame = () => G(C(0, .19, .5, '#ff6a14!', 0, 0, 0, 7), C(0, .12, .34, '#ffc21f!', .05, 0, .1, 6), C(0, .09, .3, '#ff8a1a!', -.12, 0, .04, 6));
F.QQ166 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: DAY, music: 'folk*.5', cy: [790, 930, 640], y0: 992,
  facts: [['2@8', 'fires', '8', 'r'], ['3@one', 'fences', '1', 'b'], ['3@short', 'make it', 'short', 'n']],
  work: [['6@stretch', 'stretch a band and let go'], ['9@skip', 'inside fire? {r|skip it}'], ['10@19.6', '5.8+1.4+7.2+1+4.1 = {n|19.6}']], answer: ['10@metres', '19.6 m of fence'],
  cast: { f: ['s2 h:side/ginger t:vest/#8a5a34 l:#3d5a80 f:brown hat:cowboy/#a5742f beard:ginger nomark', 29.6, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'f:flat+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; ground(s, '#93cc5f'); const [sk, hideSign] = stand(s, 'POINT72', 'Fence round the fires #166', { c: '#0f2b57', c2: '#d0342a' }, [0, .3], 24, 4.8); const smoke = N(9, () => { const m = S(.2, '#8d93a0', 0, 0, 0, 1); s.add(m); return m; });
    const r = rng('orchard'); for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = i * 1.45 + .2, z = j * 1.3 + .4; if (FIRE.some(f => { const p = FW(f); return Math.hypot(p[0] - x, p[1] - z) < .6; })) continue; const out = abs(x) > 4.8 || abs(z) > 3.5; s.add(G(C(.025, .035, .1, '#84583a', 0, 0, 0, 5), S(out ? .24 : .12, out ? '#4f9f48' : '#80bd58', 0, .22, 0, 1), ...(out ? [S(.035, '#e2432f', .12, .3, .14, 0), S(.035, '#e2432f', -.14, .22, .12, 0)] : [])).at(x, 0, z).sc(out ? 1.3 : 1)); }
    const fires = FIRE.map(f => { const [x, z] = FW(f), sc = C(.3, .32, .02, '#4a3a30', x, 0, z, 16), fl = flame(); fl.rotation.order = 'YXZ'; s.add(sc, fl); const nail = G(C(.05, .05, .6, '#47506a', 0, 0, 0, 8), C(.18, .18, .09, '#e8eefb', 0, .6, 0, 14)); s.add(nail); return { x, z, sc, fl, nail }; });
    const band = N(TH.length, () => { const m = rod([0, 0, 0], [1, 0, 0], .055, '#e2332b'); s.add(m); return m; }), loose = N(TH.length, () => { const m = rod([0, 0, 0], [1, 0, 0], .045, '#8a5a34'); s.add(m); return m; });
    const posts = []; HULL.forEach((a, i) => { const b = HULL[(i + 1) % 5], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / .42)); for (let j = 0; j < n; j++) { const u = j / n, x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u), p = G(B(.09, .34, .09, '#fff6e4'), B(.11, .06, .11, '#c2783a', 0, .34, 0)).at(x, 0, z); p.ord = i + u; s.add(p); posts.push(p); } const m = rod([a[0], .23, a[1]], [b[0], .23, b[1]], .035, '#fff6e4'); m.ord = i + .9; s.add(m); posts.push(m); });
    const man = G(C(.1, .14, .28, '#3f86d8', 0, .06, 0, 10), S(.12, '#f0c29a', 0, .45, 0, 2), C(.2, .2, .03, '#a5742f', 0, .52, 0, 14), C(.1, .11, .1, '#a5742f', 0, .54, 0, 12)).sc(2.3).rx(-.75); s.add(man);
    // the farmer and his hose
    s.add(...[[27, -2.2], [32.2, -2.4], [33.2, -1.4], [26, -.9], [28.4, -3.2], [30.6, -3.4]].map(([x, z]) => G(C(.05, .07, .3, '#84583a', 0, 0, 0, 6), S(.34, '#4f9f48', 0, .55, 0, 1), ...[[.2, .7, .24], [-.22, .5, .24], [.05, .42, .33]].map(([a, b, c]) => S(.06, '#e2432f', a, b, c, 1))).at(x, 0, z).sc(2.2)), B(.5, .03, .5, '#4a3a30', 30.85, 0, .2));
    const bon = flame().at(30.85, 0, .2).sc(1.7); s.add(bon);
    const hose = N(14, () => { const m = rod([0, 0, 0], [1, 0, 0], .045, '#2f9a52'); s.add(m); return m; }), nozzle = rod([0, 0, 0], [.2, 0, 0], .07, '#e7a51f'); s.add(nozzle); const drops = N(26, () => { const m = S(.045, '#8fd4ff!', 0, 0, 0, 1); s.add(m); return m; });
    const nl = w(6, 'nail'), st = w(6, 'stretch') - .1, go = w(6, 'let') - .05, sn = w(7, 'snaps'), wo = w(8, 'without') - .1, rd = w(11, 'round') - .1, tq = s.u[11].s - .35; s.tq = tq;
    // the walk: up to each corner in turn
    const wA = w(8, 'walk'), sk_ = w(9, 'skip'); s.path = lin([[wA, 0], [w(8, 'turning') + .5, 1], [sk_ + .15, 1], [sk_ + .7, 2], [w(10) - .0, 2], [w(10, '5') + .1, 5]]); s.wA = wA;
    orbit(s, [sk, [{ t: .55 }, O([-.05, 0, .12], 62, 9.7), 2.2], [{ t: tq }, O([30.15, 1.15, 0], 9, 3.5, 20), 0]], .1);
    s.sfx.push(...N(8, i => ({ n: 'fire', t: w(2, '8') - .1 + i * .12, g: .25 })), ...N(4, i => ({ n: 'tick', t: nl + i * .1, g: .35 })), { n: 'creak', t: st, g: .5 }, { n: 'swoop', t: go, g: .5 }, { n: 'thud', t: sn + .1, g: .7 }, { n: 'wrong', t: w(9, 'turn'), g: .4 }, { n: 'splash', t: tq + .2, g: .3 });
    return t => {
      lens(s, t); hideSign(t);
      { const f = fires[7]; smoke.forEach((m, i) => { const v = (i / 9 + t * .55) % 1; m.visible = t < w(2, '8') + .6; m.position.set(f.x + .25 * sin(i * 2.4) * v + .5 * v, (.3 + .85 * v), f.z); m.scale.setScalar((.35 + v) * (1 - v * v) * (1 - cl((t - w(2, '8')) / .6)) + .001); }); }
      fires.forEach((f, i) => { const k = Math.max(i === 7 ? .75 : 0, back(cl((t - w(2, '8') - i * .12 + .15) / .35))); f.sc.visible = f.fl.visible = k > .01; f.fl.position.set(f.x, 0, f.z); const z_ = Math.max(.01, k) * 1.45; f.fl.scale.set(z_, z_ * (1.1 + .18 * sin(t * 9 + i * 2) + .08 * sin(t * 23 + i)), z_); f.fl.rotation.set(-.8, 0, .08 * sin(t * 5 + i)); const n = cl((t - nl - i * .06) / .25); f.nail.visible = n > 0 && t < wo; f.nail.position.set(f.x, 1.2 * (1 - ei(n)), f.z + .34); });
      // a fence that could be anywhere, then the band
      const lk = cl((t - w(3, 'one') + .15) / .5), sh = eio((t - w(3, 'short')) / .6), lOn = lk > 0 && t < st; loose.forEach((m, i) => { m.visible = lOn && i / TH.length <= lk; if (!m.visible) return; const pt = j => { const th = TH[j % TH.length], wob = 1 + .045 * sin(th * 5 + t * (t > w(4) - .2 ? 5 : 1.4)), k = lerp(1.04, .96, sh) * wob; return [CEN[0] + cos(th) * 4.35 * k, .15, CEN[1] + sin(th) * 3.3 * k]; }; setRod(m, pt(i), pt(i + 1)); });
      const q = cl((t - go) / Math.max(.3, sn + .15 - go)), sq = ei(q), grow = back(cl((t - st) / .5)), bOn = t >= st && t < wo || t >= w(11, 'elastic') - .15; const re = t >= wo;
      band.forEach((m, i) => { m.visible = bOn; if (!bOn) return; const pt = j => { const J = j % TH.length, th = TH[J], e = 1 / Math.hypot(cos(th) / 4.45, sin(th) / 3.35), big = lerp(e * .9, e, grow), rr_ = re ? HR_[J] + .02 : lerp(big, HR_[J] + .02, sq) - (t > sn + .15 ? .12 * sin((t - sn - .15) * 28) * Math.exp(-(t - sn - .15) * 7) : 0); return [CEN[0] + cos(th) * rr_, .3, CEN[1] + sin(th) * rr_]; }; setRod(m, pt(i), pt(i + 1)); });
      const up1 = w(7, 'shortest') - .1; posts.forEach(p => { const k = t < wo ? cl((t - up1 - p.ord * .1) / .25) : cl((t - rd - p.ord * .2) / .25); p.visible = k > .01; if (p.children.length) p.scale.set(1, Math.max(.01, back(k)), 1); });
      const u = s.path(t)[0], i = Math.min(4, Math.floor(u)), f = u - i, a = HULL[i], b = HULL[(i + 1) % 5]; man.visible = t > w(8, 'Start') - .1 && t < w(10, '19.6'); man.position.set(lerp(a[0], b[0], f), .04 * abs(sin(t * 9)), lerp(a[1], b[1], f) + .6);
      const F_ = s.P.f, on_ = t >= tq; F_.root.visible = bon.visible = nozzle.visible = on_; bon.scale.set(1.7, 1.7 * (1 + .18 * sin(t * 9) + .08 * sin(t * 23)), 1.7); hose.forEach(m => m.visible = on_); drops.forEach(m => m.visible = on_);
      if (on_) { const g = grip(F_), tip = [g.x + .3, g.y - .02, g.z + .08]; setRod(nozzle, [g.x - .05, g.y - .02, g.z + .08], tip); const H = [[27.6, .05, .5], [28.6, .05, 1.0], [29.3, .1, .8], [g.x - .05, g.y - .02, g.z + .08]], bz = u_ => [0, 1, 2].map(c => (1 - u_) ** 3 * H[0][c] + 3 * u_ * (1 - u_) ** 2 * H[1][c] + 3 * u_ * u_ * (1 - u_) * H[2][c] + u_ ** 3 * H[3][c]); hose.forEach((m, j) => setRod(m, bz(j / 14), bz((j + 1) / 14))); drops.forEach((m, j) => { const v = (j / 26 + t * 1.7) % 1; m.position.set(lerp(tip[0], 30.85, v), lerp(tip[1], .35, v * v) + .35 * sin(PI * v), lerp(tip[2], .25, v) + .03 * sin(j * 7)); }); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k; if (t > s.tq) return; const H3 = HULL.map(([x, z]) => [x, .1, z]), p2 = f => { const [x, z] = FW(f); return [x, .1, z]; };
    if (past('2@8') && !past(3)) board(k, 250, P([0, 0, -2.6])[1], '8 fires', 56, 'r', on('2@8', .3));
    if (past('4@Where') && !past(6)) k.disc('?', P([0, 0, .4])[0] - 20, P([0, 0, .4])[1], 64, 'g', { k: on('4@Where', .3), tc: '#ffffff' });
    // the walk round
    if (t >= s.wA - .3) { const u = s.path(t)[0]; for (let i = 0; i < 5; i++) { const f = cl(u - i); if (f > 0) k.line(H3[i], H3[(i + 1) % 5], 'g', 13, { k: f, a: past('11@round') ? 1 - on('11@round', .5) : 1 }); } }
    if (past('8@lowest') && !past('10@5')) { const p = P(H3[0]); k.disc('1', p[0] + 56, p[1] + 6, 34, 'b', { k: on('8@lowest', .3), tc: '#ffffff' }); board(k, p[0] + 230, p[1] + 6, 'lowest: start', 46, 'b', on('8@lowest', .3), past(9) ? 0 : 1); }
    // turning the wrong way
    if (past('9@turn') && !past(10)) { const a = 1 - cl((t - at('9@skip') - .5) / .4), x = p2([6, 8]), y = p2([6, 9]), c = p2([7, 8]); k.line(c, x, 'r', 11, { k: on('9@turn', .25), a, dash: [6, 18] }); k.line(x, y, 'r', 11, { k: cl((t - at('9@turn') - .25) / .25), a, dash: [6, 18] }); const q = P(x); if (past('9@inside')) k.cross(q[0], q[1], 40, 'r', on('9@inside', .3), 15); if (!past('9@skip')) board(k, q[0] - 210, q[1] + 30, 'turning back!', 48, 'r', on('9@turn', .3)); else board(k, q[0] - 150, q[1] + 40, 'skip it', 52, 'r', on('9@skip', .3), a); }
    if (past('9@skip+.9')) [[6, 8], [4, 6], [3, 7]].forEach(f => { const q = P(p2(f)); k.cross(q[0], q[1], 24, '#7b8db0', on('9@skip+.9', .3), 10); });
    if (past('10@5')) H3.forEach((p, i) => { const q = P(p), [dx, dy] = [[62, 8], [52, 16], [6, -62], [-30, -54], [-28, 56]][i]; k.disc(String(i + 1), q[0] + dx * .9, q[1] + dy * .9, 30, 'b', { k: cl((t - at('10@5') - i * .12) / .3), tc: '#ffffff' }); });
    if (past('10@whole') && !past('11@like')) H3.forEach((p, i) => { const b = H3[(i + 1) % 5], q = P([(p[0] + b[0]) / 2, .1, (p[2] + b[2]) / 2]), [dx, dy] = [[50, 26], [62, -30], [-20, -36], [44, 0], [-30, 40]][i]; board(k, q[0] + dx, q[1] + dy, LEN[i], 46, 'w', cl((t - at('10@whole') - i * .14) / .3)); });
    if (past('10@19.6')) { const q = P([.7, 0, .2]); board(k, q[0] + 20, q[1], '19.6 m', 82, 'n', on('10@19.6', .3)); }
  },
});

// ------------------------------------------------------------------ 170 · five parcels. A street with the five pick ups behind and the five drop offs in front, and the courier's yard below it
const PCOL = ['#e2332b', '#1f6fe0', '#1f9a52', '#f0a010', '#8a3fc0'], DX = i => -3.6 + i * 1.8, ZP = -2.3, ZD = 1.35, YZ = 14, NUM = ['3,628,800', '1,814,400', '907,200', '453,600', '226,800', '113,400'];
const stop = (g, x, y, i, up, w = 88, h = 112) => { g.save(); g.translate(x, y); rr(g, -w / 2, -h / 2, w, h, 16); g.fillStyle = PCOL[i]; g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#ffffff'; const q = up ? -1 : 1, z = w * .34; g.beginPath(); g.moveTo(0, q * z * 1.3); g.lineTo(-z, q * z * .1); g.lineTo(-z * .4, q * z * .1); g.lineTo(-z * .4, -q * z * 1.2); g.lineTo(z * .4, -q * z * 1.2); g.lineTo(z * .4, q * z * .1); g.lineTo(z, q * z * .1); g.closePath(); g.fill(); g.restore(); };
const van = () => G(R(.52, .46, .8, '#ffffff', 0, .14, -.12, .05), R(.5, .32, .34, '#ffc21f', 0, .14, .44, .08), B(.46, .13, .02, '#bfe6ff', 0, .29, .615), B(.54, .09, .7, '#e2332b', 0, .28, -.12), ...[-1, 1].flatMap(q => [-.34, .42].map(z => C(.11, .11, .09, '#232733', q * .25, .11, z, 16).rz(PI / 2))));
F.QQ170 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Quant puzzles', 'Probability', 'Interview questions'], mood: 'day', look: DAY, music: 'quirky*.55', cy: [790, 930, 640], y0: 992,
  facts: [['2@5', 'parcels', '5', 'b'], ['2@picked', 'first', 'pick up', 'n'], ['3@10', 'stops', '10', 'r']],
  work: [['6@3.6', '10 stops: 3,628,800 orders'], ['8@half', 'one parcel: {r|÷ 2}'], ['9@5', 'five parcels: {r|÷ 32}']], answer: ['11@113,400', '113,400 orders'],
  cast: { c: ['s4 h:crop/black t:vest/#f08a24 l:navy f:black hat:cap/#e2332b nomark', 29.65, 0, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'c:happy+show' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; ground(s, '#93cc5f'); const [sk, hideSign] = stand(s, 'GOOGLE', 'Five parcels #170', { c: '#0f2b57', c2: '#1f6fe0', lw: .7 }, [0, 2.5], 26, 4.8);
    s.add(B(12, .03, 1.2, '#59637c', 0, 0, -.45), ...N(20, i => B(.3, .034, .07, '#ffffff', -5.7 + i * .6, 0, -.45)));
    DX; for (let i = 0; i < 5; i++) for (const [z, q] of [[ZP, 0], [ZD, 1]]) { const h = home(DX(i), z, q ? 2.0 : 2.3, q ? '#e2f0ff' : '#fff3df', PCOL[(i + (q ? 0 : 0)) % 5]); s.add(h); }
    const r = rng('post'); for (let i = 0; i < 90; i++) { const x = (r() - .5) * 17, z = -10 + r() * 36; if (z > 2.6 && z < 5.2 && abs(x) < 8 || z > -3.6 && z < 3.2 && abs(x) < 5 || z > 10.5 && z < 18 && abs(x) < 5) continue; s.add(bush(x, z, 1 + r(), ['#3f9a50', '#5db04c', '#2f8a56'][i % 3])); }
    const parcel = c => G(B(.3, .22, .3, '#d8a86a'), B(.31, .225, .07, c), B(.07, .227, .31, c));
    const ps = N(5, i => { const p = parcel(PCOL[i]); s.add(p); return p; }); const v = van(); s.add(v);
    const P1 = [DX(1), 0, ZP + .95], P2 = [DX(1), 0, ZD + .85];
    const pk = w(2, 'picked'), dr = w(2, 'dropped'); s.van = lin([[w(2, '5'), -5.2, -.45], [pk, DX(1), -.45], [pk + .5, DX(1), -.45], [dr + .2, DX(1), -.45], [w(3) + .2, DX(1), -.45], [w(3) + 1.6, 3.9, -.45]]);
    // the yard: every possible order, in 32 equal blocks
    s.add(R(9.6, .08, 5.0, '#66728f', 0, -.02, YZ, .04));
    const env = (c) => G(R(.96, .16, .8, '#ffffff', 0, 0, 0, .04), B(.8, .02, .1, c, 0, .16, -.2), B(.8, .02, .05, '#aab4c6', 0, .16, .03), B(.55, .02, .05, '#aab4c6', -.12, .16, .18));
    const H = [[(c) => c >= 4], [c => c >= 2], [c => c >= 1], [(c, r_) => r_ >= 2], [(c, r_) => r_ >= 1]].map(x => x[0]);
    const tiles = []; for (let c = 0; c < 8; c++) for (let r_ = 0; r_ < 4; r_++) { const g = fuse(env('#3f86d8')); const x = -3.85 + c * 1.1, z = YZ - 1.62 + r_ * 1.08; const lvl = H.findIndex(f => f(c, r_)); const tint = fuse(G(R(.98, .17, .82, '#ffffff', 0, -.003, 0, .04))); s.add(g, tint); tiles.push({ g, tint, m: tint.children[0].material, x, z, c, r: r_, lvl }); }
    const last = tiles.find(q => q.lvl < 0);
    // the courier by his van
    s.add(B(2.0, 1.6, .5, '#e2f0ff', 27.6, 0, -2.6), poly([[-1.2, 0], [1.2, 0], [0, .8]], .7, '#c8452f', 27.6, 1.6, -2.6), ...[[32.6, -2.6], [26, -2], [30, -3.8], [33.8, -1.2]].map(([x, z]) => bush(x, z, 4)));
    const big = van().at(30.85, 0, -.55).sc(2.0).ry(-.55); s.add(big);
    const nav = G(R(.52, .36, .05, '#232733', 0, 0, 0, .04), texq(.46, .3, (g, W, H_) => { g.fillStyle = '#d9f0d0'; g.fillRect(0, 0, W, H_); g.strokeStyle = '#ffffff'; g.lineWidth = H_ * .09; g.beginPath(); g.moveTo(0, H_ * .3); g.lineTo(W, H_ * .42); g.moveTo(W * .3, 0); g.lineTo(W * .36, H_); g.moveTo(W * .72, 0); g.lineTo(W * .66, H_); g.stroke(); g.strokeStyle = '#1f6fe0'; g.lineWidth = H_ * .08; g.lineJoin = 'round'; g.beginPath(); g.moveTo(W * .14, H_ * .92); g.lineTo(W * .33, H_ * .66); g.lineTo(W * .33, H_ * .34); g.lineTo(W * .68, H_ * .39); g.lineTo(W * .72, H_ * .16); g.stroke(); g.fillStyle = '#d0342a'; g.beginPath(); g.arc(W * .72, H_ * .16, H_ * .09, 0, TAU); g.fill(); }, 0, .18, .028, 0, { res: 600, glow: 1 })); s.add(nav);
    const c1 = w(8, 'cuts') - .1, a9 = w(9, 'And') - .1, b9 = w(9, '5') + .5, HT = [c1, ...N(4, i => lerp(a9, b9, i / 4))], tq = s.u[11].s - .35, go = w(6) - .35, half = w(7, 'half'), oth = w(7, 'other'), end = w(10, 'same') - .1; Object.assign(s, { HT, tq, go });
    orbit(s, [sk, [{ t: .55 }, O([0, 0, .1], 46, 9.6), 2.2], [{ t: go }, O([0, 0, YZ + .35], 58, 10.0), 1.1], [{ t: tq }, O([30.15, 1.15, 0], 7, 3.5, 20), 0]], .1);
    s.sfx.push({ n: 'engine', t: w(2, '5') + .2, g: .3 }, { n: 'swoop', t: pk, g: .4 }, { n: 'thud', t: dr + .4, g: .4 }, ...N(8, i => ({ n: 'paper', t: w(6, '10') + i * .15, g: .35 })), ...HT.map(x => ({ n: 'swish', t: x, g: .55 })));
    return t => {
      lens(s, t); hideSign(t); const early = t < w(2, '5') - .1, [vx, vz] = early ? [t < 1.5 ? lerp(-4.2, -.5, eo(t / 1.3)) : lerp(-.5, 7, ei((t - 1.6) / 1.2)), 3.55] : s.van(t); v.position.set(vx, .03, vz); v.rotation.y = PI / 2; v.visible = true; v.scale.setScalar(1.7);
      ps.forEach((p, i) => { const k = back(cl((t - w(2, '5') - i * .1 + .1) / .35)); p.visible = k > .01; p.scale.setScalar(Math.max(.01, k) * 2); let pos = [DX(i), 0, ZP + .95]; if (i === 1) { const a = eio((t - pk - .05) / .45), b = eio((t - dr - .05) / .5); if (b > 0) pos = [lerp(vx, P2[0], b), lerp(1.0, 0, b) + .5 * sin(PI * b), lerp(vz, P2[2], b)]; else if (a > 0) pos = [lerp(P1[0], vx, a), lerp(0, 1.0, a) + .6 * sin(PI * a), lerp(P1[2], vz, a)]; } p.position.set(...pos); });
      tiles.forEach((q, j) => { const k = cl((t - w(6, '10') + .2 - (q.c * 4 + q.r) * .04) / .3); let x = q.x, y = .08 + 2.5 * (1 - eo(k)), z = q.z, sc = 1, ry = 0; let vis = k > 0; if (q.lvl >= 0) { const f = cl((t - HT[q.lvl] - (q.r + q.c % 4) * .025) / .6); if (f > 0) { x += ei(f) * 9; y += sin(PI * f) * 1.3; ry = f * 3; sc = 1 - .4 * f; if (f >= 1) vis = false; } }
        if (q === last) { const e = eio((t - w(10, 'dividing')) / .6); x = lerp(x, 0, e); z = lerp(z, YZ, e); sc = lerp(1, 2.6, e); y += .2 * e; }
        q.g.visible = vis; q.g.position.set(x, y, z); q.g.scale.set(sc, sc, sc * 1.2); q.g.rotation.y = ry;
        // which half goes next
        let tc = null; const n = HT.findIndex(h => t < h + .05); if (n === 0 && t > half) { if (q.lvl !== 0) tc = [.25, .75, .35]; else if (t > oth) tc = [.95, .25, .2]; } else if (n > 0 && q.lvl === n && t > HT[n] - .28) { const c = [[.1, .35, .9], [.1, .55, .25], [1, .65, .05], [.5, .2, .75]][n - 1]; tc = c; } if (q.lvl === 0 && t >= HT[0]) tc = [.95, .25, .2];
        q.tint.visible = !!tc && vis; if (tc) { q.tint.position.set(x, y + .012, z); q.tint.scale.set(sc, sc, sc * 1.2); q.tint.rotation.y = ry; q.m.r = tc[0]; q.m.g = tc[1]; q.m.b = tc[2]; } });
      const on_ = t >= tq; s.P.c.root.visible = nav.visible = big.visible = on_; if (on_) { const g = grip(s.P.c); nav.position.set(g.x + .05, g.y - .22, g.z + .14); nav.rotation.set(-.15, .12, .04 * sin(t * 2)); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k; if (t > s.tq) return; const w = (n, q, o = 0) => s.wt(n, q) + o;
    if (t < s.go + .4) { const out = 1 - cl((t - s.go) / .3);
      if (past('2@picked')) board(k, 540, P([0, 1.0, ZP])[1] - 105, 'pick up', 56, 'b', on('2@picked', .3), out);
      if (past('2@dropped')) board(k, 540, P([0, 0, ZD + .9])[1] + 40, 'drop off', 56, 'b', on('2@dropped', .3), out);
      if (past('3@10')) for (let i = 0; i < 10; i++) { const p = P([DX(i % 5) + .55, i < 5 ? 1.3 : 1.15, i < 5 ? ZP : ZD]); k.disc(String(i + 1), p[0], p[1] - 6, 40, 'w', { k: cl((t - at('3@10') - i * .07) / .25), a: out, tc: '#ffffff' }); }
      // an order: ten stops in a line, dealt again and again
      if (past('4@How')) { const n = Math.floor((t - at('4@How')) / .8), r = rng('o' + n), a = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]; for (let i = 9; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const seen = {}, y = P([0, 0, ZD + .9])[1] + 165, e = cl((t - at('4@How') - n * .8) / .2); g.save(); g.globalAlpha *= out * on('4@How', .3); a.forEach((c, i) => { stop(g, 78 + i * 102.7, y - 22 * (1 - eo(e)) * (i % 2 ? 1 : -1), c, !seen[c]); seen[c] = 1; }); g.restore(); }
    }
    if (past('6@3.6')) { const n = s.HT.filter(h => t >= h + .12).length, big = n === 5; const y = P([0, 0, YZ - 1.9])[1] - 78; board(k, 540, y, big && !past('11@113,400') ? '? orders' : `${NUM[n]} orders`, big && past('11@113,400') ? 96 : 76, big && past('11@113,400') ? 'n' : 'w', on('6@3.6', .3)); if (n > 0 && !past('11@113,400')) board(k, 930, y + 104, `÷ 2${n > 1 ? ' × ' + n : ''}`, 46, 'r', 1); }
    // one parcel, both ways round
    if (past('7@parcel') && !past(9)) { const y = P([0, 0, YZ + 1.9])[1] + 96, a = 1 - cl((t - w(8, 'cuts') - .3) / .3); g.save(); g.globalAlpha *= a; if (past('7@first')) { const q = on('7@first', .3); g.save(); g.globalAlpha *= q; stop(g, 180, y, 0, true); stop(g, 330, y, 0, false); g.restore(); k.tick(435, y, 34, 'n', q, 16); } else if (past('7@one')) stop(g, 255, y, 0, true); if (past('7@dropping')) { const q = on('7@dropping', .3); g.save(); g.globalAlpha *= q; stop(g, 690, y, 0, false); stop(g, 840, y, 0, true); g.restore(); k.cross(950, y, 30, 'r', q, 14); } g.restore(); }
    // the other four
    if (past('9@every') && !past(10)) { const y = P([0, 0, YZ + 1.9])[1] + 96; for (let i = 1; i < 5; i++) { const q = cl((t - s.HT[i] + .25) / .25); if (q <= 0) continue; g.save(); g.globalAlpha *= q; const x = 130 + (i - 1) * 260; stop(g, x, y, i, true, 76, 100); stop(g, x + 86, y, i, false, 76, 100); g.restore(); } }
    if (past('10@32')) { const y = P([0, 0, YZ + 1.9])[1] + 96; board(k, 540, y, '3,628,800 ÷ 32', 70, 'r', on('10@32', .3)); }
  },
});
export default F;
