// The normal format, sixth batch: rooftops at dusk, a flooded street after the storm, a moor in thick fog and a long wall in the dark. The firm's sign stands in each place. Runs on core/lesson.mjs
import { PR, Tex, G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, mix, rod, setRod, rr, bake, fuse, mat, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { posePerson } from '../../core/people.mjs';
const F = {}; const NC = { cast: false }, V3 = p => new THREE.Vector3(...p);
// the firm's sign on two posts. It is where the reel starts, then it goes up and away
const board = (s, firm, title, x, y, z, w, h, o) => { const g = G(plate(firm, title, w, h, o), ...[-1, 1].map(q => C(.07, .07, 5, '#8a90a0', q * w * .36, -h / 2 - 5, -.08, 8))).at(x, y, z); s.add(g); s.gone = t => eio((t - 1.5) / 1.1); return t => { const k = ei((t - 1.5) / 1.1); g.position.y = y + 9 * k; g.visible = k < 1; }; };
const signKey = (x, y, z, w) => [{ t: 0 }, { at: [x, y, z], az: 0, el: 1, h: w * 1.95, fov: 34 }, 0];
// a sky all round
const sky = (s, stops) => { const t = new Tex(16, 512, (g, W, H) => { const q = g.createLinearGradient(0, H, 0, 0); stops.forEach(([k, c]) => q.addColorStop(k, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); }, false); s.add(new THREE.Mesh(new THREE.CylinderGeometry(90, 90, 100, 32, 1, true).translate(0, 15, 0), mat('#ffffff!', { ds: true, tex: t, nofog: true }))); };
// put a person somewhere, facing a way, doing something
const put = (p, at, yaw, sc, ex = {}) => { p.root.scale.setScalar(sc); p.root.position.set(...at); p.root.rotation.set(0, yaw, 0); p.root.updateMatrixWorld(true); posePerson(p, { ...p.st, ...ex }); };
const WALK = t => ({ base: 'walk', baseT: t - 9, pbase: null, arm: 'rest', lookW: null });
// keys [[time, value]] joined smoothly
const track = keys => t => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (t >= b) v = y; else if (t > a) return lerp(x, y, (t - a) / (b - a)); else break; } return v; };
const num = (k, str, p, z, c, a = 1, line) => { const g = k.g, v = p.length === 3 ? k.P(p) : p; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (line) { g.lineJoin = 'round'; g.strokeStyle = line; g.lineWidth = z * .2; g.strokeText(str, v[0], v[1]); } g.fillStyle = c; g.fillText(str, v[0], v[1]); g.restore(); };

// ------------------------------------------------------------------ 7 · rooftop escape. Twenty five towers, the height of each is its number
const HT = ['71343', '83412', '54178', '51965', '68822'].map(r => [...r].map(Number)), GAP = 1.3, rx7 = c => (c - 2) * GAP, rz7 = r => (r - 2) * GAP, top7 = (r, c) => .25 + HT[r][c] * .11;
const ROUTE = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [3, 2], [3, 3], [3, 4], [4, 4]];
const TRY_A = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]], TRY_B = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4]];
F.QQ7 = lesson({
  skin: SK.night, n: 14, ask: 5, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'dusk', music: 'spy*.6', cy: [800, 900, 700], y0: 1040, rowH: 58, rowZ: 46,
  look: { sun: [-.5, .8, .55], key: [1.35, 1.1, .95], sky: [.55, .52, .75], ground: [.34, .3, .36], bloom: .2, vig: .2, exp: 1.05, fog: [.55, .42, .55], fogn: 40, fogf: 130, fogm: .6 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['3@25', 'roofs', '25', 'g'], ['3@next', 'step', 'next door', 'b'], ['4@small', 'biggest jump', 'small', 'r']],
  work: [['7@6', 'only forwards: a jump of {r|6}'], ['9@1', 'limit {b|1}: one roof. ', '9@2', '{b|2}: the same'], ['10@3', 'limit {g|3}: the way opens up'], ['11@nothing', 'longer, but never over {g|3}']], answer: ['12@3', 'the biggest jump is 3'],
  cast: { p: ['s3 h:crop/brown t:hoodie/red l:navy f:white nomark', 0, 0, 0, { to: 'cam' }], r: ['s5 h:flat/black t:suit/navy l:navy f:black g nomark', 0, 0, 0, { to: 'cam', arm: 'hips' }] },
  acts: { 2: 'p:worry+wave', 4: 'p:scared@dangerous', 5: 'p:think+chin', 7: 'p:worry+rest', 10: 'p:happy+rest', 11: 'p:grin', 12: 'p:proud+cheer@3', 13: 'r:smug+shrug' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, p = s.P.p, man = s.P.r;
    sky(s, [[0, '#2a1f3d'], [.35, '#6b3f6a'], [.45, '#f08a6a'], [.55, '#c97a9a'], [.75, '#54508a'], [1, '#232a55']]);
    s.add(B(60, .2, 60, '#1d1a2c', 0, -3.2, 0, NC));
    // towers further off, with lit windows
    { const r = rng('city7'), L = [], W = []; for (let i = 0; i < 70; i++) { const x = (r() - .5) * 34, z = -18 + r() * 24; if (abs(x) < 6 && z > -7.5) continue; const h = 1 + r() * 3.2, d = 1 + r() * .8; L.push([d, h, d, ['#3b3358', '#453a60', '#332f50'][i % 3], x, -3.1, z]); for (let j = 0; j < 4; j++) W.push([.14, .2, .02, '#ffd58a!', x + (r() - .5) * d * .7, -3 + r() * (h - .4), z + d / 2 + .01]); } s.add(bake(L, NC), bake(W, NC)); }
    // the 25 roofs: each has a plain, a lit, a dim and a red version
    const roofs = HT.map((row, r) => row.map((n, c) => { const h = top7(r, c), x = rx7(c), z = rz7(r); const body = (side, cap) => { const q = G(B(1, h + 3.1, 1, side, x, -3.1, z), B(1.08, .08, 1.08, cap, x, h - .08, z), ...N(Math.floor((h + 1.4) / .45), j => B(.16, .2, .02, side === '#2b2742' ? '#3d3760' : '#f7c77a', x - .22 + (j % 2) * .44, h - .5 - j * .45, z + .501))); s.add(q); return q; }; return { plain: body('#7d6a96', '#eadfe6'), lit: body('#8f6f8a', '#ffd766'), dim: body('#2b2742', '#6d6784'), red: body('#8a4a66', '#ff8a7a') }; }));
    // the helicopter over the far corner
    const heli = G(S(.3, '#f2c230', 0, 0, 0, 1).sc(1.35, .9, .95), S(.19, '#bfe8ff!', .24, .03, .06, 1), rod([-.3, .05, 0], [-.95, .16, 0], .06, '#f2c230'), B(.04, .34, .2, '#d8453a', -.98, .06, 0), ...[-1, 1].map(q => B(.8, .05, .06, '#3a3f52', 0, -.4, q * .22)), C(.03, .03, .16, '#3a3f52', 0, .24, 0)), blade = G(B(1.7, .025, .09, '#2b2f3a'), B(.09, .025, 1.7, '#2b2f3a')).at(0, .42, 0); heli.add(blade); s.add(heli);
    // another roof behind, with a door to the stairs
    const SX = 1.3, SZ = -5.2, SH = 1.1; const hut = G(B(2.6, SH + 3.1, 1.8, '#63557f', SX, -3.1, SZ), B(2.7, .1, 1.9, '#d8cbd6', SX, SH - .1, SZ), R(.85, 1.15, .7, '#9a86ac', SX + .55, SH, SZ - .4, .03), B(.5, .9, .04, '#3a2c28', SX + .55, SH, SZ - .03), S(.04, '#ffd766!', SX + .72, SH + .45, SZ + .01), B(.6, .14, .05, '#7dffa0!', SX + .55, SH + .94, SZ - .02)); s.add(hut);
    const BZ = -9.5, bs = board(s, 'OPTIVER', 'Rooftop escape #7', 0, 5.2, BZ, 4.8, 2.7, { bg: '#10131f', frame: '#ffca45' });
    // where the runner is
    const hops = [[0, [0, 0]]], T10 = ['7', '8', '5#1', '5#2', '6#1', '8#1', '8#2', '9', '6#2', '5#3', '2'].map(q => w(10, q)); ROUTE.slice(1).forEach((c, i) => hops.push([T10[i + 1], c])); s.T10 = T10;
    const spot = t => { let a = ROUTE[0], b = ROUTE[0], q = 1; for (const [tt, c] of hops.slice(1)) { if (t < tt - .28) break; a = b; b = c; q = cl((t - tt + .28) / .3); } const e = eio(q); return [lerp(rx7(a[1]), rx7(b[1]), e), lerp(top7(...a), top7(...b), e) + (q < 1 ? .55 * sin(PI * q) : 0), lerp(rz7(a[0]), rz7(b[0]), e) - .26, q]; };
    s.sfx.push({ n: 'engine', t: w(2, 'helicopter'), g: .3 }, { n: 'wrong', t: w(7, '6'), g: .3 }, { n: 'wrong', t: w(9, 'still'), g: .25 }, ...T10.slice(1).map(t => ({ n: 'pop', t: t - .03, g: .35 })), { n: 'ding', t: w(12, '3'), g: .4 });
    orbit(s, [signKey(0, 5.2, BZ, 4.8), [{ t: .95 }, { at: [0, .5, 0], az: 0, el: 63, h: 15.8, fov: 30 }, 1.8], [{ t: w(3, 'how') - .5 }, { at: [0, .6, 0], az: 20, el: 46, h: 15.6, fov: 30 }, 1.0], [{ t: w(3, 'He') - .2 }, { at: [0, .4, 0], az: 0, el: 63, h: 15.8, fov: 30 }, 1.0], [{ t: s.u[12].s - .8 }, { at: [SX + .15, SH + .55, SZ], az: -6, el: 14, h: 5.2, fov: 30 }, 1.0]], .2);
    return t => {
      bs(t); hut.visible = man.root.visible = t < 2.6 || t > s.u[12].s - .85;
      // which roofs are bright
      const look = (r, c) => {
        if (t >= w(2) && t < w(3)) { const heliT = w(2, 'helicopter'); return t < heliT ? (r === 0 && c === 0 ? 'lit' : 'dim') : (r === 4 && c === 4 ? 'lit' : 'dim'); }
        if (t >= w(3, 'He') && t < w(4)) return (r === 0 && c === 0) ? 'lit' : (r + c === 1 && t > w(3, 'next')) ? 'lit' : 'dim';
        if (t >= w(4) && t < s.u[4].s) return (r === 0 && c <= 1) ? (t > w(4, 'dangerous') - .2 ? 'red' : 'plain') : 'dim';
        if (t >= w(7) && t < w(8)) { const P_ = t < w(7, 'However') ? TRY_A : TRY_B; return P_.some(q => q[0] === r && q[1] === c) ? 'plain' : 'dim'; }
        if (t >= w(8) && t < w(9)) return t < w(8, 'Now') ? ((abs(r - 2) + abs(c - 2)) <= 1 ? 'plain' : 'dim') : (r === 0 && c === 0 ? 'lit' : 'plain');
        if (t >= w(9) && t < w(10, '3') - .1) return (c === 0 && r <= 1) ? (r === 1 && t < w(9, '1') + .8 ? 'dim' : 'lit') : (r === 0 && c === 0) ? 'lit' : 'dim';
        if (t >= w(10, '3') - .1 && t < T10[0] - .05) return 'lit';
        if (t >= T10[0] - .05 && t < s.u[12].s - .8) { if (t >= w(12) && t < w(12, 'So')) return (c === 0 && r <= 1) ? 'lit' : 'dim'; const i = ROUTE.findIndex(q => q[0] === r && q[1] === c); return i >= 0 && t >= T10[i] - .05 ? 'lit' : 'dim'; }
        return 'plain';
      };
      roofs.forEach((row, r) => row.forEach((o, c) => { const v = look(r, c); for (const k in o) o[k].visible = k === v; }));
      const hq = eo((t - w(2, 'helicopter') + .6) / 1.0); heli.position.set(rx7(4) + .95 + (1 - hq) * 4, 1.7 + .06 * sin(t * 3) + (1 - hq) * 2, rz7(4) - .1); heli.rotation.y = 1.35; blade.rotation.y = t * 17; heli.scale.setScalar(.82);
      const [x, y, z, q] = spot(t), eye = V3(s.cams.path(t).eye); put(p, [x, y, z], .1, .5, { lookW: t > w(2, 'helicopter') && t < w(3) ? heli.position.clone() : eye, camW: eye, ...(q < 1 ? { arm: 'run' } : {}) });
      put(man, [SX - .35, SH, SZ + .2], .12, .66, { lookW: eye, camW: eye });
    };
  },
  draw(k) {
    const { t, s, on, past, P, S, g } = k, w = (n, q) => s.wt(n, q); if (t < 2.0 || t > s.u[12].s - .7) return;
    const mid = (r, c, dy = 0, dz = 0) => [rx7(c), top7(r, c) + dy, rz7(r) + dz];
    const lit = (r, c) => { if (t >= w(3, 'He') && t < w(4)) return r + c <= 1; if (t >= w(4) && t < s.u[4].s) return r === 0 && c <= 1; if (t >= w(2) && t < w(3)) return false; if (t >= w(9) && t < w(10, '3') - .1) return c === 0 && r <= 1; if (t >= s.T10[0] && t < w(12)) return ROUTE.some((q, i) => q[0] === r && q[1] === c && t >= s.T10[i] - .05); return true; };
    // the heights, rising in one row at a time
    HT.forEach((row, r) => row.forEach((n, c) => { const a = cl((t - w(3, '25') + .3 - (r * 5 + c) * .035) / .2); num(k, String(n), mid(r, c, .02, .15), 56, lit(r, c) ? '#1c1430' : '#c9c3da', a); }));
    const arr = (a, b, col, q, o = {}) => { const A = P(mid(...a, .12)), B_ = P(mid(...b, .12)), L = Math.hypot(B_[0] - A[0], B_[1] - A[1]) || 1, ux = (B_[0] - A[0]) / L, uy = (B_[1] - A[1]) / L; k.arrow(A[0] + ux * 34, A[1] + uy * 34, B_[0] - ux * 34, B_[1] - uy * 34, col, 11, { k: q, h: 30, ...o }); return [(A[0] + B_[0]) / 2, (A[1] + B_[1]) / 2]; };
    if (t >= w(2, 'corner') - .2 && t < w(3)) { const heli = t >= w(2, 'helicopter'), p = P(heli ? mid(4, 4, 1.5) : mid(0, 0, 1.2)); k.tag(heli ? 'helicopter' : 'runner', p, heli ? 'g' : 'r', { z: 50, dy: heli ? -60 : -40, dx: heli ? -40 : 30 }); }
    if (t >= w(3, 'next') - .1 && t < w(4)) { arr([0, 0], [0, 1], 'g', on('3@next', .3)); arr([0, 0], [1, 0], 'g', on('3@next', .3)); }
    if (t >= w(4, 'Big') && t < s.u[4].s) { const q = cl((t - w(4, 'dangerous') + .3) / .4), m = arr([0, 0], [0, 1], 'r', q); k.tag('7 to 1: jump of 6', [m[0] + 70, m[1] - 120], 'r', { k: q, z: 48 }); }
    // only forwards: two tries, each with its big jump
    if (t >= w(7) && t < w(8)) { const second = t >= w(7, 'However'), R_ = second ? TRY_B : TRY_A, t0 = second ? w(7, 'However') : w(7, 'heads') - .2, dur = second ? w(7, '6') - .1 - t0 : 1.4; R_.slice(1).forEach((c, i) => { const a = R_[i], j = abs(HT[c[0]][c[1]] - HT[a[0]][a[1]]), q = cl((t - t0 - i * dur / 8) * 8 / dur), bad = j >= 6; const m = arr(a, c, bad ? 'r' : 'w', q); if (bad && q >= 1) k.cross(m[0], m[1], 22, 'r', 1, 10); }); }
    if (t >= w(8, 'backwards') - .1 && t < w(8, 'Now')) { const q = on('8@backwards', .3); for (const c of [[1, 2], [3, 2], [2, 1], [2, 3]]) arr([2, 2], c, 'g', q); }
    // limit 1 and 2: the one step that works, and the ones that are too big
    if (t >= w(9, '1') - .05 && t < w(10, '3') - .1) { const m = arr([0, 0], [1, 0], 'n', on('9@1', .3)), a = on('9@only', .3); if (a > 0) { const q = arr([0, 0], [0, 1], 'r', a); k.cross(q[0], q[1], 22, 'r', a, 10); } const b = t >= w(9, '2') ? on('9@still', .3) : 0; if (b > 0) { const q = arr([1, 0], [2, 0], 'r', b), u = arr([1, 0], [1, 1], 'r', b); k.cross(q[0], q[1], 22, 'r', b, 10); k.cross(u[0], u[1], 22, 'r', b, 10); } }
    if (t >= w(12) && t < w(12, 'So')) { const q = arr([1, 0], [2, 0], 'r', 1); k.cross(q[0], q[1], 22, 'r', 1, 10); }
    // the way through, one hop at a time
    if (t >= s.T10[0] && !(t >= w(12) && t < w(12, 'So'))) ROUTE.slice(1).forEach((c, i) => { const q = cl((t - s.T10[i + 1] + .2) / .25); if (q <= 0) return; let col = 'g'; if (t >= w(11) && t < w(12)) { const a = i < 4 ? w(11, 'side') : i < 6 ? w(11, 'bottom') : w(11, 'middle'), b = i < 4 ? w(11, 'bottom') : i < 6 ? w(11, 'middle') - .4 : w(11, 'longer'); col = (t >= a - .3 && t < b) || t >= w(11, "nothing") ? 'g' : 'w'; } arr(ROUTE[i], c, col, q); });
  },
});

// ------------------------------------------------------------------ 74 · four boats, four roofs. The roofs run along the back, each boat has its own lane, and the minutes float where lane and roof meet
const CX = [-1.35, .05, 1.45, 2.85], RZ = [-.5, .85, 2.2, 3.55], DOCK = -3.05, HZ = -2.45, MIN = [[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]], BC = ['#e8473c', '#ffc62e', '#3fbf6f', '#9a5cf0'], LC = ['#e0332a', '#e8a400', '#139a4a', '#7a35d6'], RN = 'ABCD', BEST = [1, 0, 2, 3];
F.QQ74 = lesson({
  skin: SK.night, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', music: 'quirky*.55', cy: [830, 910, 675], y0: 1040, rowH: 56, rowZ: 44,
  look: { sun: [-.4, .9, .5], key: [1.25, 1.18, 1.0], sky: [.52, .6, .72], ground: [.34, .4, .45], bloom: .1, vig: .14, exp: 1.0, fog: [.75, .85, .92], fogn: 36, fogf: 120, fogm: .5 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@4', 'boats', '4', 'g'], ['2@One', 'one boat', 'each', 'b'], ['3@minutes', 'numbers', 'minutes', 'p']],
  work: [['6@14', 'nearest first: {r|14}'], ['8@10', 'everyone’s best: {b|10}, but 2 want C'], ['11@13', '2 + 6 + 1 + 4 = {g|13}'], ['12@more', 'boat 3 moves: {r|4 more} at least']], answer: ['13@13', '13 minutes'],
  cast: { a: ['s2 h:bun/grey t:tee/purple l:char f:black lash nomark', 0, 0, 0, { to: 'cam' }], b: ['s6 h:buzz/black t:hoodie/royal l:navy f:white nomark', 0, 0, 0, { to: 'cam' }], c: ['s3 h:bob/chest t:tee/orange l:navy f:white lash nomark', 0, 0, 0, { to: 'cam' }], d: ['s1 h:crop/grey t:shirt/forest l:char f:brown mo:grey beard:grey g nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'a&b&c&d:wave@roofs', 5: 'a&b&c&d:think', 13: 'a&b&c&d:happy+cheer', 14: 'd:worry+point', 15: 'd:worry' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, PEOPLE = ['a', 'b', 'c', 'd'].map(n => s.P[n]);
    sky(s, [[0, '#cfe6f2'], [.45, '#dcefff'], [.6, '#9cc8f0'], [1, '#5b94d8']]);
    // water, with light lying on it
    s.add(B(60, .2, 60, '#2a7fb8', 0, -.22, 0, NC)); const gl = []; { const r = rng('water74'); for (let i = 0; i < 90; i++) { const o = B(.2 + r() * .5, .008, .035, i % 3 ? '#6fc0e6' : '#bfeaff', -9 + r() * 18, 0, -6 + r() * 13, NC); s.add(o); gl.push([o, o.position.x, r() * TAU]); } }
    // the four houses, only the tops showing, and a few further off
    const house = (x, z, wall, roof, big = 1) => G(B(1.12, .42, 1, wall, 0, -.04, 0), B(1.2, .12, 1.08, roof, 0, .38, 0), B(.2, .5, .2, '#a0533a', .36, .5, -.3), Q(.22, .24, '#1f3550', -.25, .17, .503), Q(.22, .24, '#1f3550', .25, .17, .503)).at(x, 0, z).sc(big);
    CX.forEach((x, i) => s.add(house(x, HZ, ['#e8c9a0', '#d99a82', '#c9d3c0', '#e2b6b0'][i], ['#8a4a3c', '#54607a', '#7a5a46', '#70464e'][i])));
    s.add(...[[-6, -5, 1.3], [-7.4, -2.6, 1], [7.3, 1.6, 1.2], [6.6, -5.0, 1.1], [6.6, -1.4, .9], [-6.8, 1.4, 1]].map(([x, z, q], i) => house(x, z, ['#d8b48c', '#c98a70', '#b8c4b4'][i % 3], ['#7a4436', '#4a5670'][i % 2], q)), ...[[-5, -3], [4.6, -3.6], [-4.6, 4.6], [4.9, 3]].map(([x, z]) => G(C(.1, .12, .7, '#7a5a3a', 0, -.1, 0, 8), S(.5, '#4f8a46', 0, .85, 0, 1), S(.32, '#5f9a50', .3, .65, .1, 1)).at(x, 0, z)));
    // where each boat meets each roof
    const cells = MIN.map((row, i) => row.map((m, j) => { const q = (c, e) => { const o = G(C(.42, .42, .06, e, 0, 0, 0, 22), C(.35, .35, .075, c, 0, 0, 0, 22)).at(CX[j], 0, RZ[i]); s.add(o); return o; }; return { plain: q('#e9f4fb', '#2a6a98'), dim: q('#6f9cba', '#2a6a98'), pick: q('#ffffff', LC[i]), good: q('#bdf7cf', '#1f9a52'), bad: q('#ffb1a8', '#c8342a') }; }));
    const boats = BC.map((c, i) => { const g = G(poly([[-.55, .24], [-.42, 0], [.34, 0], [.66, .24]], .6, c), B(1.0, .04, .46, '#8a5a35', -.02, .22, 0), R(.18, .2, .22, '#2b3650', -.55, .1, 0, .03), B(1.06, .05, .63, shade(c, .75), 0, .17, 0)); s.add(g); return g; });
    const dog = PR.dog({ c: '#d9a066' }); s.add(dog);
    const bs = board(s, 'JPMORGAN CHASE', 'Four boats four roofs #74', 0, 4.6, -7.5, 5.4, 2.8, { bg: '#f7f3ea', c: '#2a1d14', frame: '#5a3a22' });
    // at the end each boat goes to its roof and takes its person off
    const go = w(13, 'answer') - .1, arr = go + 1.3; s.go = go;
    s.sfx.push({ n: 'splash', t: w(2, 'flood'), g: .35 }, { n: 'engine', t: go, g: .3 }, { n: 'wrong', t: w(8, "isn't"), g: .35 }, { n: 'bark', t: w(14, 'dog'), g: .5 });
    orbit(s, [signKey(0, 4.6, -7.5, 5.4), [{ t: .95 }, { at: [-.1, .2, .55], az: 0, el: 52, h: 16.4, fov: 30 }, 1.8], [{ t: s.u[13].s - .8 }, { at: [2.85, .65, -1.7], az: 0, el: 24, h: 5.2, fov: 30 }, 1.0]], .2);
    return t => {
      bs(t); gl.forEach(([o, x, p]) => { o.position.x = x + .14 * sin(t * .9 + p); });
      cells.forEach((row, i) => row.forEach((o, j) => { const v = cellState(s, t, i, j); for (const n in o) o[n].visible = n === v; o[v || 'plain'].visible = v !== 'none' && t > w(3, 'numbers') - .3 + i * .12; }));
      const eye = V3(s.cams.path(t).eye), k = eio((t - go) / 1.3);
      boats.forEach((o, i) => { const j = BEST[i], a = eio(cl(k * 1.7)), b = eio(cl(k * 1.7 - .7)); o.position.set(lerp(DOCK, CX[j] - .22, a), .02 + .025 * sin(t * 2 + i * 2), lerp(RZ[i], HZ + 1.0, b)); o.rotation.y = lerp(0, PI / 2, cl(b * 2) * (b < 1 ? 1 : 0)) + (b >= 1 ? 0 : 0); o.rotation.z = .025 * sin(t * 1.7 + i); });
      // the people: on the roofs, then down into the boats
      PEOPLE.forEach((p, j) => { const q = eio((t - arr - .1) / .45), i = BEST.indexOf(j), bx = boats[i].position, from = [CX[j] - .25, .5, HZ + .15], to = [bx.x - .05, .2, bx.z]; put(p, from.map((v, n) => lerp(v, to[n], q) + (n === 1 ? .4 * sin(PI * q) : 0)), 0, .55, { lookW: t > w(14) - .2 && j === 3 ? V3([CX[3] + .48, .7, HZ]) : eye, camW: eye }); });
      dog.position.set(CX[3] + .48, .5 + .16, HZ + .12); dog.scale.setScalar(.85); dog.rotation.y = -.15; dog.visible = t > go - 2; dog.position.y += t > w(14, 'dog') ? .08 * abs(sin((t - w(14, 'dog')) * 9)) * Math.exp(-(t - w(14, 'dog')) * 1.5) : 0;
    };
  },
  draw(k) {
    const { t, s, on, past, P, S, g } = k, w = (n, q) => s.wt(n, q); if (t < 2.0 || t > s.u[13].s - .6) return;
    const at = (i, j) => P([CX[j], .09, RZ[i]]), boatP = i => P([DOCK + .45, .2, RZ[i]]), a0 = cl((t - 2.2) / .4), gone = 1 - cl((t - s.go) / .3);
    // names of the roofs and the boats
    CX.forEach((x, j) => { const p = P([x, 0, HZ + .75]), own = links(s, t).find(l => l[1] === j && l[3] > .5); k.tag(RN[j], p, t >= w(8, 'C') - .2 && t < w(9) && j === 2 ? 'r' : own ? own[2] : 'g', { z: 50, a: a0 * cl((t - w(2, 'roofs') + .3) / .3) * gone }); });
    RZ.forEach((z, i) => { const p = P([DOCK - .95, .2, z]); k.tag(String(i + 1), p, 'w', { z: 52, a: a0 * cl((t - w(2, 'boats') + .3) / .3) * gone }); });
    // the roof a boat takes gets a ring in that boat's colour
    const ring = (i, j, col, q) => { if (q <= 0) return; const p = at(i, j); g.save(); g.beginPath(); g.ellipse(p[0], p[1], 62, 52, 0, -PI / 2, -PI / 2 + TAU * cl(q)); g.lineWidth = 13; g.strokeStyle = col; g.stroke(); g.restore(); };
    links(s, t).forEach(([i, j, col, q]) => ring(i, j, col, q));
    if (t >= w(3, 'each') - .5 && t < s.u[3].s) { const a = boatP(0), b = at(0, 0); k.arrow(a[0] + 30, a[1], b[0] - 66, b[1], LC[0], 11, { k: on('3@each', .4), h: 26 }); }
    // the minutes
    MIN.forEach((row, i) => row.forEach((m, j) => { const v = cellState(s, t, i, j); if (v === 'none') return; const q = cl((t - w(3, 'numbers') + .3 - i * .12) / .25) * gone; num(k, String(m), at(i, j), v === 'plain' || v === 'dim' ? 54 : 64, v === 'dim' ? '#e4f2fb' : '#10233a', q); }));
    const big = (str, col, q) => k.tag(str, [540, 372], col, { k: q, z: 58 });
    if (t >= w(3, 'numbers') && t < w(4) - .2) { if (t >= w(3, 'each') - .2) big('boat 1 to roof A: 9 min', 'g', cl((t - w(3, 'each') + .2) / .3)); }
    if (past(6) && !past(7)) { const sum = [['2', 2, 'so far 2'], ['3', 3, '2 + 3'], ['5', 5, '2 + 3 + 5'], ['4', 4, '2 + 3 + 5 + 4']]; let cur = ''; for (const [q, , str] of sum) if (t >= w(6, q)) cur = str; if (t >= w(6, '14')) cur = '2 + 3 + 5 + 4 = 14'; if (cur) big(cur, 'w', 1); if (t >= w(6, '5') - .5 && t < w(6, '4')) { const p = at(2, 2); k.cross(p[0] + 46, p[1] - 30, 18, 'r', cl((t - w(6, '5') + .5) / .3), 9); } }
    if (past(7) && !past(9)) { const str = t >= w(8, '10') ? '2 + 3 + 1 + 4 = 10' : t >= w(7, '4') ? '2 + 3 + 1 + 4' : t >= w(7, '1') ? '2 + 3 + 1' : t >= w(7, '3') ? '2 + 3' : t >= w(7, '2') ? '2' : ''; if (str) big(str, 'b', 1); if (t >= w(8, "isn't") - .1) { const q = cl((t - w(8, "isn't") + .1) / .3); k.cross(860, 372, 28, 'r', q, 12); } }
    if (past(9) && !past(10)) { if (t >= w(9, 'B') - .1) big('boat 2’s next best: B, 4', 'g', on('9@B', .3)); if (t >= w(9, 'wanted') - .6) { const p = at(0, 1); k.cross(p[0] + 50, p[1] - 34, 20, 'r', cl((t - w(9, 'wanted') + .6) / .3), 9); } }
    if (past(11) && !past(12)) { const str = t >= w(11, '13') ? '2 + 6 + 1 + 4 = 13' : t >= w(11, '4') ? '2 + 6 + 1 + 4' : t >= w(11, '1') ? '2 + 6 + 1' : t >= w(11, '6') ? '2 + 6' : '2'; big(t >= w(11, 'long') - .4 ? 'boat 2 goes the long way' : str, 'g', 1); }
    if (past(12) && !past(13)) { if (t >= w(12, 'more') - .5 && t < w(12, 'beat') - .5) big('its next best is 5: 4 more', 'r', on('12@more', .3)); if (t >= w(12, 'beat') - .5) big('13 is the best', 'g', on('12@beat', .3)); }
    if (past(13)) big('13 minutes', 'g', 1);
  },
});
// which lines from a boat to a roof are showing: [boat, roof, colour, how far drawn]
function links(s, t) {
  const w = (n, q) => s.wt(n, q), L = [], q = (a, d = .45) => cl((t - a) / d), U = n => s.u[n - 1].s;
  if (t >= w(3, 'each') - .2 && t < U(4)) L.push([0, 0, LC[0], q(w(3, 'each') - .2)]);
  else if (t >= U(6) && t < U(7)) [[0, 1, '2'], [1, 2, '3'], [2, 0, '5'], [3, 3, '4']].forEach(([i, j, n]) => { const a = w(6, n) - .45; if (t >= a) L.push([i, j, LC[i], q(a)]); });
  else if (t >= U(10) && t < U(12)) { [[2, 2, w(10, 'C')], [0, 1, w(10, 'B')], [3, 3, w(10, 'D')], [1, 0, w(10, 'A')]].forEach(([i, j, a]) => { if (t >= a - .5 && (t < U(11) || t >= w(11, 'long') - .4 ? (t < U(11) || i === 1) : true)) L.push([i, j, LC[i], q(a - .5)]); }); }
  else if (t >= U(13) && t < s.go) BEST.forEach((j, i) => L.push([i, j, LC[i], 1]));
  return L;
}
// how each floating number looks right now
function cellState(s, t, i, j) {
  const w = (n, q) => s.wt(n, q), U = n => s.u[n - 1].s, is = (a, b) => i === a && j === b;
  if (t < U(3)) return 'plain';
  if (t < U(4)) return t < w(3, 'each') - .5 ? 'plain' : is(0, 0) ? 'pick' : (i === 0 || j === 0) ? 'plain' : 'dim';
  if (t < U(6)) return 'plain';
  if (t < U(7)) { const P_ = [[0, 1, '2'], [1, 2, '3'], [2, 0, '5'], [3, 3, '4']]; if (P_.some(([a, b, n]) => is(a, b) && t >= w(6, n) - .1)) return 'pick'; if (is(2, 2) && t >= w(6, '5') - .5 && t < w(6, '4')) return 'bad'; const n = P_.filter(([, , n]) => t >= w(6, n) - .5).length - 1; return n < 0 || i === n ? 'plain' : 'dim'; }
  if (t < U(9)) { const M_ = [[1, '2'], [2, '3'], [2, '1'], [3, '4']]; if (t >= w(8, 'both') - .1) return (is(1, 2) || is(2, 2)) ? 'bad' : j === M_[i][0] ? 'good' : 'dim'; if (j === M_[i][0] && t >= w(7, M_[i][1]) - .1) return 'good'; const n = M_.filter(([, v]) => t >= w(7, v) - .8).length - 1; return n < 0 || i === n ? 'plain' : 'dim'; }
  if (t < U(10)) { if (is(1, 1) && t >= w(9, 'B') - .1) return t >= w(9, 'wanted') - .6 ? 'bad' : 'pick'; if (is(0, 1) && t >= w(9, 'wanted') - .6) return 'bad'; return i === 1 ? 'plain' : j === 1 ? 'plain' : 'dim'; }
  if (t < U(12)) { const got = [[2, 2, w(10, 'C')], [0, 1, w(10, 'B')], [3, 3, w(10, 'D')], [1, 0, w(10, 'A')]].some(([a, b, v]) => is(a, b) && t >= v - .15); return got ? 'pick' : 'dim'; }
  if (t < U(13)) { if (is(2, 0) && t >= w(12, 'more') - .5) return 'bad'; return i === 2 ? (j === 2 ? 'pick' : 'plain') : 'dim'; }
  return BEST[i] === j ? 'pick' : 'dim';
}

// ------------------------------------------------------------------ 464 · lost in the fog. A moor from above. The circle is one kilometre round where she started
const KM = 2.5, at464 = (a, r = KM, y = 0) => [-r * sin(a), y, -r * cos(a)], A0 = -PI / 2, TRUE = A0 + .92 * TAU;
F.QQ464 = lesson({
  skin: SK.light, n: 14, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', music: 'doc*.6', cy: [830, 910, 650], y0: 1000, rowH: 52, rowZ: 44,
  look: { sun: [-.4, 1, .4], key: [1.0, 1.0, .98], sky: [.62, .68, .72], ground: [.4, .42, .38], bloom: .06, vig: .1, exp: 1.0, fog: [.82, .86, .87], fogn: 30, fogf: 70, fogm: .7 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@1', 'road', '1 km', 'g'], ['3@direction', 'way', '?', 'r'], ['3@standing', 'seen', 'on it', 'b']],
  work: [['8@circle', 'the road touches a {g|1 km} circle'], ['10@1', 'walk {g|1} km any way'], ['11@6.28', 'all the way round: {b|6.28} km'], ['11@7.28', 'at worst: 1 + 6.28 = {g|7.28}']], answer: ['12@circle', '1 km out, then the circle'],
  cast: { w: ['s4 h:long/brown t:puffer/orange l:char f:brown lash nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'w:worry+rest', 3: 'w:scared@no', 5: 'w:think+chin', 6: 'w:focus+rest', 7: 'w:think+chin', 8: 'w:think', 10: 'w:focus+rest', 11: 'w:happy', 12: 'w:happy+thumbs', 13: 'w:tired+shrug' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, you = s.P.w;
    sky(s, [[0, '#cfd8da'], [.5, '#e4eaec'], [1, '#c8d4da']]);
    s.add(B(60, .2, 60, '#8c9a78', 0, -.21, 0, NC));
    { const r = rng('moor'), L = []; for (let i = 0; i < 150; i++) { const x = -9 + r() * 18, z = -9 + r() * 17; if (i % 4) L.push(C(0, .07, .14 + r() * .14, ['#6f7f55', '#7d8a5c', '#86708a'][i % 3], x, 0, z, 4)); else L.push(S(.08 + r() * .14, '#9a9c98', x, .02, z, 0).sc(1.3, .7, 1)); } s.add(fuse(G(L))); }
    // fog: soft flat puffs, thin over where she is and thick further out
    const fog = []; { const r = rng('fog464'); for (let i = 0; i < 110; i++) { const a = r() * TAU, d = 3.7 + r() * 4.5, o = G(...[1, .72, .45].map((q, j) => D(q * (1 + r() * .7), '#eef2f3@.085!', 0, j * .012, 0, 20).rx(-PI / 2))); s.add(o); fog.push([o, cos(a) * d, sin(a) * d, r() * TAU]); } }
    // a small pile of stones where she started
    const cairn = G(S(.14, '#6c6f74', 0, .07, 0, 0), S(.1, '#83878c', .02, .19, 0, 0), S(.06, '#9a9ea2', 0, .28, 0, 0)); s.add(cairn);
    const road = (c, line, y) => { const g = G(B(16, .02, .46, c, 0, y, -KM), ...N(22, i => B(.3, .022, .05, line, -7.7 + i * .72, y + .004, -KM))); s.add(g); return g; };
    const ghost = road('#4b5058@.4', '#ffffff@.6', .02), real = road('#3f434c', '#f4f0e4', .035);
    // the circle, drawn a bit at a time
    const ring = N(72, i => { const a = A0 + i * TAU / 72, o = B(TAU * KM / 72 + .02, .02, .1, '#ffb01f!', ...at464(a, KM, .05), NC); o.rotation.y = a; s.add(o); return o; });
    const dot = G(S(.17, '#ff4a3c!', 0, 0, 0, 1)); s.add(dot);
    const pack = G(R(.6, .4, .5, '#3f6fb0', 0, 0, 0, .12), R(.42, .24, .08, '#2f558a', 0, .07, .26, .03), R(.62, .1, .52, '#e8b33a', 0, .34, 0, .04)); s.add(pack);
    const bs = board(s, 'SQUAREPOINT CAPITAL', 'Lost in the fog #464', 0, 4.4, -8, 5.4, 2.8, { bg: '#1c2630', frame: '#e8ecee' });
    // where she is: how far from the stones (r) and in which direction (a)
    const out = w(10, '1') - .2, outE = w(10, 'Then') - .1, c0 = w(10, 'turn') + .1, c1 = w(11, 'worst') + .2; Object.assign(s, { out, outE, c0, c1 });
    const away = track([[w(6, 'direction') - .3, 0], [w(6, 'going') + .2, 1.6], [w(6, 'away') + .3, 3.1], [w(7) - .1, 3.1], [w(7, 'road') + .3, 0]]);
    const sweep = t => eio((t - c0) / (c1 - c0));
    s.where = t => { if (t < out) return { r: away(t), a: A0, moving: (t > w(6, 'direction') - .3 && t < w(6, 'away') + .3) ? 1 : (t > w(7) - .1 && t < w(7, 'road') + .3) ? 2 : 0 }; if (t < c0) return { r: KM * eio((t - out) / (outE - out)), a: A0, moving: t < outE ? 1 : 0 }; return { r: KM, a: A0 + (TRUE - A0) * sweep(t), moving: t < c1 ? 3 : 0 }; };
    s.sfx.push({ n: 'wind', t: w(2), g: .3 }, { n: 'wrong', t: w(6, 'away'), g: .3 }, { n: 'swoop', t: w(8, 'circle'), g: .3 }, { n: 'ding', t: w(9, 'cross'), g: .4 }, { n: 'bell', t: c1, g: .4 });
    orbit(s, [signKey(0, 4.4, -8, 5.4), [{ t: .95 }, { at: [0, 0, -.3], az: 0, el: 62, h: 15.2, fov: 30 }, 1.8], [{ t: s.u[12].s - .8 }, { at: [...at464(TRUE, KM, .5)], az: 14, el: 20, h: 4.6, fov: 30 }, 1.0]], .2);
    const hide = V3([0, 0, 0]);
    return t => {
      bs(t); const P_ = s.where(t), pos = at464(P_.a, P_.r), eye = V3(s.cams.path(t).eye), quip = t >= s.u[12].s - .9;
      // the ghost roads: the places it might be
      let g = null, op = 1; const ang = (list, t0, d) => list[Math.min(list.length - 1, Math.max(0, Math.floor((t - t0) / d)))];
      if (t >= w(3, 'direction') - .5 && t < w(3, 'standing') - .3) g = ang([0, 2.2, 4.1, 1.2, 5.3], w(3, 'direction') - .5, .55);
      else if (t >= s.u[4].s && t < w(6) - .1) g = ang([0, 1.3, 2.6, 3.9, 5.2], s.u[4].s, .8);
      else if (t >= w(7, 'road') && t < w(8, 'circle')) g = ang([.5, 5.6, 1.3, 4.9], w(7, 'road'), 1.0);
      else if (t >= w(8, 'Wherever') - .1 && t < w(9)) g = ang([0, .9, 2.0, 3.1, 4.3], w(8, 'Wherever') - .1, .45);
      else if (t >= w(9) && t < w(10) - .1) g = 2.3;
      ghost.visible = g !== null; if (g !== null) ghost.rotation.y = g; s.g = g;
      // the road itself: first where she can see it, then at the other side when she walks the wrong way, and where it really is at the end
      let rr_ = null; if (t >= w(2, 'road') - .4 && t < w(3, 'direction') - .5) rr_ = .25; if (t >= w(6, 'away') - .5 && t < w(7) + .2) rr_ = PI / 2; if (t >= s.c1 - .5) rr_ = TRUE;
      real.visible = rr_ !== null; if (rr_ !== null) real.rotation.y = rr_;
      const q = t < s.c0 ? cl((t - w(8, 'circle') + .1) / 1.2) : 1; ring.forEach((o, i) => { o.visible = t >= w(8, 'circle') - .1 && i < 72 * q; o.scale.y = t >= w(11, '2') - .1 && t < w(11, 'first') ? 3 : 1; });
      // a try round the ring, to show it has to cross the spot
      const dq = cl((t - w(9, 'walk') + .2) / (w(9, 'cross') - w(9, 'walk') + .2)); dot.visible = t >= w(9, 'walk') - .2 && t < w(10) - .1; dot.position.set(...at464(2.3 - 4.4 + 4.4 * eio(dq), KM, .2));
      cairn.position.set(0, 0, 0);
      pack.visible = quip; pack.position.set(pos[0], 0, pos[2]); pack.rotation.y = .25;
      const yaw = P_.moving === 3 ? P_.a + PI + PI / 2 + PI / 2 : P_.moving === 1 ? PI / 2 : P_.moving === 2 ? -PI / 2 : t >= w(3, 'direction') - .5 && t < w(3, 'standing') ? .9 * sin((t - w(3)) * 2.4) : 0;
      // walking round the circle she faces along it
      const fwd = [at464(P_.a + .02)[0] - at464(P_.a)[0], at464(P_.a + .02)[2] - at464(P_.a)[2]];
      if (quip) put(you, [pos[0], -.02, pos[2] + .05], -.75, .85, { base: 'sit', baseT: t - 9, pbase: null, seat: .5, lookW: eye, camW: eye });
      else put(you, pos, P_.moving === 3 ? Math.atan2(fwd[0], fwd[1]) : yaw, .8, P_.moving ? WALK(t) : { lookW: eye, camW: eye });
      // the fog drifts, and draws back a little while she works it out
      fog.forEach(([o, x, z, p]) => { o.position.set(x + .35 * sin(t * .23 + p), .55 + .1 * sin(t * .31 + p), z + .25 * cos(t * .19 + p)); });
    };
  },
  draw(k) {
    const { t, s, on, past, P, S, g } = k, w = (n, q) => s.wt(n, q); if (t < 2.0 || t > s.u[12].s - .7) return;
    const spoke = (a, str, col, q, dash) => { if (q <= 0) return; const c = P([0, .12, 0]), e = P(at464(a, KM, .12)); k.seg(c[0], c[1], lerp(c[0], e[0], q), lerp(c[1], e[1], q), col, 9, { dash }); if (str && q > .8) k.tag(str, [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2 - 46], col, { z: 52 }); };
    const big = (str, col, a = 1) => k.tag(str, [540, 372], col, { z: 58, a });
    if (t >= w(2, 'road') - .2 && t < w(3, 'direction') - .5) spoke(.25, '1 km', 'g', on('2@1', .4));
    if (s.g !== null && s.g !== undefined && (t < w(8, 'circle'))) { spoke(s.g, '1 km', 'g', 1, [14, 16]); const p = P(at464(s.g, KM + .75, .1)); k.tag('?', p, 'r', { z: 56 }); }
    if (t >= w(3, 'standing') - .3 && t < w(4)) big('can’t see it until you’re on it', 'b', on('3@standing', .3));
    if (t >= w(6, 'away') - .4 && t < w(7)) { const q = on('6@away', .3), p = P(at464(PI / 2, KM, .3)); k.tag('road is back here', [p[0] + 40, p[1] - 80], 'r', { k: q, z: 48 }); const m = P(at464(A0, 3.1, .5)); k.cross(m[0], m[1] - 140, 30, 'r', q, 12); }
    if (t >= w(8, '1') - .2 && t < w(9)) spoke(A0, '1 km', 'g', on('8@1', .4));
    if (s.g !== null && s.g !== undefined && t >= w(8, 'Wherever') - .1 && t < w(10) - .1) { const p = P(at464(s.g, KM, .1)), hit = t >= w(9, 'cross') - .05; g.save(); g.beginPath(); g.arc(p[0], p[1], hit ? 36 : 24, 0, TAU); g.lineWidth = 10; g.strokeStyle = S.col.r; g.stroke(); g.restore(); if (t >= w(8, 'touch') - .1) k.tag(hit ? 'crossed it' : 'touches here', [p[0], p[1] - 72], 'r', { z: 48 }); }
    // the distance walked
    if (t >= s.out && t < w(12)) { const P_ = s.where(t), d = P_.r / KM + (t >= s.c0 ? P_.a - A0 : 0); if (t < w(11, '7.28') - .1) big(`walked ${d.toFixed(2)} km`, 'b'); else big('at worst: 7.28 km', 'g'); }
    if (t >= s.out && t < w(12) + 9) { const c = P([0, .1, 0]), e = P(at464(A0, Math.min(KM, s.where(t).r), .1)); k.seg(c[0], c[1], e[0], e[1], 'g', 9); if (t >= s.outE - .2 && t < w(12)) k.tag(t >= w(11, 'first') - .1 ? 'the first 1' : '1 km', [(c[0] + e[0]) / 2, (c[1] + e[1]) / 2 - 48], 'g', { z: 50 }); }
    if (t >= w(11, '6.28') - .2 && t < w(12)) { const p = P([0, 0, KM * .5]); k.tag('circle: 6.28 km', p, 'g', { k: on('11@6.28', .3), z: 50 }); }
  },
});

// ------------------------------------------------------------------ 477 · the door in the dark. A long wall, a torch, and every trip drawn on the floor
const U7 = .5, sx = n => n * U7, TRIPS = [[-1, 'go 1'], [2, 'go 2'], [-4, 'go 4'], [8, 'go 8']];
F.QQ477 = lesson({
  skin: SK.night, n: 14, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'night', music: 'heist*.55', cy: [830, 920, 600], y0: 1040, rowH: 58, rowZ: 46,
  look: { sun: [-.25, .7, .75], key: [1.0, .92, .82], sky: [.38, .42, .6], ground: [.2, .2, .28], bloom: .22, vig: .3, exp: 1.05, fog: [.04, .05, .09], fogn: 26, fogf: 60, fogm: .7 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@door', 'door', 'somewhere', 'g'], ['3@left', 'side', 'left or right', 'b'], ['3@far', 'how far', '?', 'r']],
  work: [['8@double', 'go 1, 2, 4, 8 …'], ['8@Then#2', 'swap sides, walk back each time'], ['10@less', 'before: 1 + 2 + 4 = {g|7}, under 8'], ['11@9', 'at worst: {g|9×} as far as the door']], answer: ['12@double', 'swap sides and double'],
  cast: { y: ['s3 h:crop/black t:hoodie/teal l:navy f:white nomark', 0, 0, 0, { to: 'cam' }], m: ['s2 h:bald t:tee/red l:char f:brown mo:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 2: 'y:scared', 3: 'y:think+scratch', 4: 'y:think+chin', 6: 'y:worry+rest', 7: 'y:focus', 8: 'y:focus', 9: 'y:focus, y:happy+thumbs@straight', 10: 'y:happy', 12: 'y:happy+rest', 13: 'y:smile+rest, m:smug+point', 14: 'm:smug+shrug' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, you = s.P.y, man = s.P.m;
    s.add(B(60, .2, 20, '#191c2a', 0, -.2, 4, NC), B(60, .2, 20, '#05060b', 0, -.2, -17, NC));
    // the wall, dark and lit
    const wall = (base, mortar, floor) => { const r = rng('bricks477'), L = [[60, 3.3, .3, mortar, 0, 0, -.8]]; for (let j = 0; j < 9; j++) for (let i = -22; i < 30; i++) L.push([.76, .31, .06, shade(base, .9 + r() * .18), i * .8 + (j % 2) * .4, .03 + j * .36, -.62]); L.push([60, .14, .46, mortar, 0, 3.3, -.8], [60, .012, 2.6, floor, 0, 0, .65]); const g = bake(L, NC); s.add(g); return g; };
    const dark = wall('#272d45', '#161a2c', '#20243a'), bright = wall('#c98a62', '#8a5c46', '#b9a284');
    const torch = G(D(1.55, '#ffd98f@.13!'), D(1.1, '#ffd98f@.12!', 0, 0, .004), D(.65, '#ffe8b0@.14!', 0, 0, .008)), pool = G(D(1.0, '#ffd98f@.2!'), D(.6, '#ffe8b0@.2!', 0, 0, .004)).rx(-PI / 2); s.add(torch, pool);
    const door = (frame, leaf) => { const g = G(B(1.06, 1.95, .1, frame, 0, 0, 0), B(.86, 1.83, .12, leaf, 0, 0, .02), B(.62, .6, .13, shade(leaf, .82), 0, .2, .02), B(.62, .7, .13, shade(leaf, .82), 0, .98, .02), S(.065, '#ffd766!', -.3, .9, .12)); g.position.z = -.6; s.add(g); return g; };
    const real = door('#d9b98a', '#a9552f'), maybe = door('#4a5378', '#343c60');
    const slit = B(.05, 1.83, .02, '#fff2b0!', sx(5) + .46, 0, -.45); s.add(slit);
    // a switch on the wall, beside the door
    const sw = G(R(.3, .42, .07, '#f4f1ea', 0, 0, 0, .03), B(.09, .16, .05, '#c9ccd4', 0, .13, .06)).at(sx(5) + 1.0, .95, -.55); s.add(sw);
    const bs = board(s, 'HUDSON RIVER TRADING', 'Finding the door in the dark #477', 0, 5.6, -.5, 5.4, 2.8, { bg: '#f2efe6', c: '#16203a', frame: '#c9902a' });
    // where you are, in steps
    const K = [[0, 0]], go = (a, b, n) => { const last = K[K.length - 1][1]; K.push([a, last], [b, n]); }, trip = (a, b, n) => { const m = (a + b) / 2; go(a, m, n); go(m + .02, b, 0); };
    go(w(6, 'side') - .3, w(6, 'forever') + .5, -3.6); go(w(6, 'turning') - .5, w(6, 'round') + .5, 0);
    go(w(7, '1') - .2, w(7, '1') + .3, -1); go(w(7, '2') - .2, w(7, '2') + .5, 1); go(w(7, '3') - .2, w(7, '3') + .7, -2); go(w(8) - .4, w(8) + .2, 0);
    trip(w(8, '1') - .2, w(8, '2') - .5, -1); trip(w(8, '2') - .2, w(8, '4') - .25, 2); trip(w(8, '4') - .1, w(8, '8') - .2, -4);
    trip(w(9, '1') - .25, w(9, '2') - .2, -1); trip(w(9, '2') - .15, w(9, '4') - .2, 2); trip(w(9, '4') - .15, w(9, 'Now') + .1, -4); go(w(9, 'Now') + .3, w(9, 'straight') + .55, 5);
    const pos = track(K); s.pos = pos; const hit = w(9, 'straight') + .55; s.hit = hit;
    s.sfx.push({ n: 'click', t: .9, g: .3 }, { n: 'wrong', t: w(6, 'forever') + .2, g: .3 }, { n: 'thud', t: hit, g: .6 }, { n: 'creak', t: hit + .2, g: .4 }, { n: 'click', t: s.u[12].s - .5, g: .8 });
    orbit(s, [signKey(0, 5.6, -.5, 5.4), [{ t: .95 }, { at: [sx(1.6), .9, 0], az: 0, el: 17, h: 13.4, fov: 30 }, 1.8], [{ t: w(2, 'very') - .2 }, { at: [sx(1.6), 1.0, 0], az: 24, el: 17, h: 14.5, fov: 34 }, 1.0], [{ t: w(3) - .2 }, { at: [sx(1.6), .9, 0], az: 0, el: 17, h: 13.6, fov: 30 }, 1.0], [{ t: s.u[12].s - .9 }, { at: [sx(5) + .85, 1.0, 0], az: -8, el: 8, h: 5.4, fov: 30 }, 1.0]], .15);
    return t => {
      bs(t); const lit = t >= s.u[12].s - .5; dark.visible = !lit; bright.visible = lit; sw.visible = t > s.u[12].s - 2;
      const n = pos(t), x = sx(n), v = pos(t + .05) - pos(t - .05), eye = V3(s.cams.path(t).eye);
      torch.visible = pool.visible = !lit; torch.position.set(x, 1.0, -.55); pool.position.set(x, .02, .2);
      // the door: a shadow that could be anywhere, until we say where
      let m = null; if (t >= w(2, 'door') - .2 && t < w(3, 'left')) m = 4; else if (t >= w(3, 'left') && t < w(3, 'right')) m = -4; else if (t >= w(3, 'right') && t < w(3, 'far')) m = 3.5; else if (t >= w(3, 'far') && t < s.u[4].s) m = 8; else if (t >= s.u[4].s && t < w(6)) m = [-4, 6, 3, -3][Math.floor((t - s.u[4].s) / .9) % 4]; else if (t >= w(6) && t < w(6, 'turning')) m = 5;
      maybe.visible = m !== null; if (m !== null) maybe.position.x = sx(m); s.m = m;
      real.visible = t >= w(9) - .1; real.position.x = sx(5); slit.visible = t >= hit && !lit; slit.scale.x = 1 + 3 * cl((t - hit) / .5);
      const walking = abs(v) > .02; put(you, [lit ? sx(4.3) : x, 0, .15], walking ? (v > 0 ? PI / 2 : -PI / 2) : lit ? .35 : 0, .82, walking ? WALK(t) : { lookW: lit ? V3([sx(5) + 1.3, 1.4, 0]) : eye, camW: eye });
      man.root.visible = lit; if (lit) put(man, [sx(5) + 1.5, 0, -.1], -.2, .9, { lookW: eye, camW: eye });
    };
  },
  draw(k) {
    const { t, s, on, past, P, S, g } = k, w = (n, q) => s.wt(n, q); if (t < 2.0 || t > s.u[12].s - .8) return;
    const foot = n => P([sx(n), 0, .5]), y0 = foot(0)[1] + 22;
    const big = (str, col, a = 1) => k.tag(str, [540, 372], col, { z: 58, a });
    if (s.m !== null && s.m !== undefined && !(t >= w(6, 'forever') - .2 && t < w(7))) { const p = P([sx(s.m), 2.3, -.55]); k.tag('door?', p, 'g', { z: 54 }); }
    if (t >= w(2, 'standing') - .2 && t < w(2, 'Somewhere')) k.tag('you', P([sx(0), 2.0, .15]), 'b', { z: 52 });
    if (t >= w(3, 'far') - .1 && t < s.u[3].s) { const a = foot(0), b = foot(8); k.seg(a[0], y0, b[0], y0, 'r', 8, { dash: [12, 14] }); k.tag('how far?', [(a[0] + b[0]) / 2, y0 + 56], 'r', { z: 52 }); }
    // a trip: out, then back, on its own line under your feet
    const trip = (row, n, q, str, col, back_ = true, a = 1) => { if (q <= 0) return; const y = y0 + row * 64, x0 = foot(0)[0], x1 = foot(n)[0], o = cl(q * 2), b = cl(q * 2 - 1); k.arrow(x0, y, lerp(x0, x1, Math.max(.05, o)), y, col, 10, { h: 28, a }); if (back_ && b > 0) { k.seg(x1, y, x1, y + 28, col, 10, { a }); k.arrow(x1, y + 28, lerp(x1, x0, b), y + 28, col, 10, { h: 28, a }); } if (str) k.tag(str, n > 6 ? [(x0 + x1) / 2, y + 40] : [x1 + (n > 0 ? 24 : -24), y + 14], col, { z: 44, al: n > 6 ? 'center' : n > 0 ? 'left' : 'right', a }); };
    if (t >= w(6, 'side') - .3 && t < w(6, 'turning')) { const n = s.pos(t), q = cl((t - w(6, 'side') + .3) / .5); if (q > 0) k.arrow(foot(0)[0], y0, foot(n)[0] - 60, y0, 'r', 10, { h: 30 }); if (t >= w(6, 'forever') - .1) big('just keep going: could be forever', 'r'); }
    if (t >= w(6, 'turning') - .2 && t < w(7)) big('so keep turning round', 'g');
    if (past(7) && !past(8)) { let from = 0; [[-1, '1', 1], [1, '2', 2], [-2, '3', 3]].forEach(([to, word], i) => { const q = cl((t - w(7, word) + .2) / .5); if (q > 0) { const y = y0 + i * 64, a = foot(from)[0], b = foot(to)[0]; k.arrow(a, y, lerp(a, b, Math.max(.05, q)), y, 'w', 10, { h: 28 }); k.tag(word, [b + (to > from ? 26 : -26), y], 'w', { z: 44, al: to > from ? 'left' : 'right' }); } from = to; }); if (t >= w(7, 'far') - .1) big(t >= w(7, 'adds') - .1 ? 'walked 1 + 2 + 3 … it piles up' : 'far door? lots of trips', 'r'); }
    const seg = (a, b) => cl((t - a) / (b - a));
    if (past(8) && !past(9)) { const T_ = [seg(w(8, '1') - .2, w(8, '2') - .5), seg(w(8, '2') - .2, w(8, '4') - .25), seg(w(8, '4') - .1, w(8, '8') - .2), seg(w(8, '8') - .2, w(8, '8') + .5) * .5]; let cur = 0; T_.forEach((q, i) => { if (q > 0) cur = i; }); TRIPS.forEach(([n, str], i) => trip(i, n, T_[i], str, i === cur ? 'g' : 'w', i < 3, i === cur ? 1 : .6)); }
    if (past(9) && !past(10)) { const d = on('9@5', .4); if (d > 0) { const a = P([0, 2.35, -.55]), b = P([sx(5), 2.35, -.55]); k.seg(a[0], a[1], lerp(a[0], b[0], d), a[1], 'g', 9); k.seg(a[0], a[1] - 18, a[0], a[1] + 18, 'g', 9); if (d > .9) { k.seg(b[0], a[1] - 18, b[0], a[1] + 18, 'g', 9); k.tag('5 steps', [(a[0] + b[0]) / 2, a[1] - 48], 'g', { z: 54 }); } } const T_ = [seg(w(9, '1') - .25, w(9, '2') - .2), seg(w(9, '2') - .15, w(9, '4') - .2), seg(w(9, '4') - .15, w(9, 'Now') + .1), seg(w(9, 'Now') + .3, s.hit)]; let cur = 0; T_.forEach((q, i) => { if (q > 0) cur = i; }); [[-1, '1'], [2, '2'], [-4, '4'], [5, '8']].forEach(([n, str], i) => trip(i, n, i < 3 ? T_[i] : T_[i] * .5, str, i === cur ? 'g' : 'w', i < 3, i === cur ? 1 : .55)); }
    // blocks, one for each step
    const blocks = (x, y, n, bw, col, q, hh = 58) => { for (let i = 0; i < n; i++) { if (i >= q * n) break; g.save(); g.fillStyle = col; g.strokeStyle = '#0b0e18'; g.lineWidth = 5; rr(g, x + i * bw, y, bw - 6, hh, 9); g.fill(); g.stroke(); g.restore(); } };
    const B0 = y0 + 6;
    if (past(10) && !past(11)) { const q = cl((t - w(10, 'before') + .5) / .8), q2 = cl((t - w(10, 'next') + .2) / .5), x = 180, bw = 92; k.tag('all before: 1 + 2 + 4 = 7', [540, B0], 'w', { z: 46, k: cl(q * 3) }); blocks(x, B0 + 34, 1, bw, '#78c8ff', q * 7); blocks(x + bw, B0 + 34, 2, bw, '#cfa8ff', cl(q * 3.5 - .5)); blocks(x + 3 * bw, B0 + 34, 4, bw, '#6fe6a6', cl(q * 1.75 - .75)); blocks(x, B0 + 108, 8, bw, '#ffca45', q2); if (q2 > .9) k.tag('next one: 8', [540, B0 + 204], 'g', { z: 46 }); }
    if (past(11) && !past(12)) { const q = cl((t - w(11, '9') + .7) / .9), bw = 96, x = 108; k.tag('to the door: 1', [x, B0], 'g', { z: 46, al: 'left' }); blocks(x, B0 + 34, 1, bw, '#ffca45', on('11@worst', .2)); k.tag('you walk: under 9', [x, B0 + 130], 'w', { z: 46, al: 'left' }); blocks(x, B0 + 164, 9, bw, '#78c8ff', q); }
    if (past(12)) TRIPS.forEach(([n, str], i) => trip(i, n, seg(w(12, 'swapping') - .2 + i * .35, w(12, 'swapping') + .35 + i * .35), str, 'g', i < 3));
  },
});
export default F;
