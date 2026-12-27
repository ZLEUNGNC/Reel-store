// Blueprint: white and cyan lines on blue, everything measured. Runs on core/lesson.mjs
import { G, B, R, C, S, T, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, rod, setRod, THREE } from '../../core/base2.mjs';
import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const grid = (g, W, H) => { g.fillStyle = '#0c3474'; g.fillRect(0, 0, W, H); for (let i = 0; i <= 60; i++) { g.strokeStyle = i % 5 ? 'rgba(160,210,255,.09)' : 'rgba(160,210,255,.22)'; g.lineWidth = i % 5 ? 1.5 : 2.5; g.beginPath(); g.moveTo(i * W / 60, 0); g.lineTo(i * W / 60, H); g.moveTo(0, i * H / 60); g.lineTo(W, i * H / 60); g.stroke(); } };
const wallSheet = (z = -6) => texq(44, 44, grid, 0, 6, z, 0, { glow: 1, res: 48 }), floorSheet = (y = -.03) => texq(44, 44, grid, 0, y, 0, 0, { glow: 1, res: 48 }).rx(-PI / 2);
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
const F = {}, rad = PI / 180;
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y, e = eio] = K[i]; if (t >= a) v = b > a ? lerp(x, y, e(cl((t - a) / (b - a)))) : y; } return v; };
const lin = q => q;
const front = (s, sign, at, az, d, up, t0 = 1.1) => { const a = az * rad, p = [at[0] + d * sin(a), at[1], at[2] + d * cos(a)]; intro(s, sign, ...p, { up, t0 }); sign.rotation.y = a; return [{ t: 0 }, { at: p, az, el: 0, h: 7, fov: 30 }, 0]; };
const firm = (n, title) => plate(n, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .37, lw: .72, fz: .092, res: 560 });
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
const txt = (k, s, x, y, z, c = 'w', a = 1, q = 1) => { if (a <= 0 || q <= 0) return; const g = k.g; g.save(); g.globalAlpha *= a; g.translate(x, y); const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.scale(e, e); g.font = `${z}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#0a2f68'; g.lineWidth = z * .2; g.strokeText(s, 0, z * .04); g.fillStyle = k.C(c); g.fillText(s, 0, z * .04); g.restore(); };
const box2 = (k, x, y, w, h, fill, line = '#d6efff', a = 1, lw = 3) => { if (a <= 0) return; const g = k.g; g.save(); g.globalAlpha *= a; g.fillStyle = fill; g.fillRect(x - w / 2, y - h / 2, w, h); if (lw) { g.strokeStyle = line; g.lineWidth = lw; g.strokeRect(x - w / 2, y - h / 2, w, h); } g.restore(); };
const BASE = { skin: SKIN, mood: 'night', look: LOOK };

// ------------------------------------------------------------------ 88 · four sheets on a car park. Plan: x 0..9, y -1..9, one square = 1 m. Each square shows how many times it has been counted
const SH = [[0, 0, 6, 4, '#4fb8ff'], [3, 2, 9, 7, '#5fe0a8'], [5, -1, 8, 3, '#c6a8ff'], [1, 5, 4, 9, '#ff9a8f']];
const OV = [[3, 2, 6, 4], [5, 0, 6, 3], [5, 2, 8, 3], [3, 5, 4, 7]];   // 6, 3, 3, 2
const inR = (r, x, y) => x >= r[0] && x < r[2] && y >= r[1] && y < r[3], W3 = (x, y, h = 0) => [x - 4.5, h, 4 - y];
const CELLS = []; for (let x = 0; x < 9; x++) for (let y = -1; y < 9; y++) { const n = SH.filter(r => inR(r, x, y)).length; if (n) CELLS.push({ x, y, n }); }
F.QQ88 = lesson({
  ...BASE, n: 14, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], music: 'lofi*.55', cy: [800, 900, 640], y0: 1002,
  facts: [['3@24', 'sheets', '24, 30, 12, 12', 'b'], ['3@78', 'total', '78', 'g']],
  cast: { c: ['s2 h:side/brown t:shirt/white l:navy f:black nomark', 3.6, 9.6, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 13: 'c:sad+present+look>cam', 14: 'c:pout+shrug+look>cam' },
  work: [['8@6', 'overlaps: {r|6}', '8@3', '{r| + 3}', '8@3#2', '{r| + 3}', '8@2', '{r| + 2}', '8@14', ' = {r|14}'], ['8@64', '78 − 14 = {b|64}'], ['10@not', '3-sheet square: {r|counted 0 times}'], ['11@65', 'put it back: 64 + 1 = {g|65}']], answer: ['12@65', '65 square metres'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(floorSheet(-.05));
    // the car park: bays, and cars under where the sheets will land
    for (let x = 0; x <= 9; x++) s.add(edge([x - 4.5, 0, -5], [x - 4.5, 0, 5], .012, '#3f7fd0!')); for (let y = -1; y <= 9; y++) s.add(edge([-4.5, 0, 4 - y], [4.5, 0, 4 - y], .012, '#3f7fd0!'));
    const car = (c = '#dcebff', dent) => G(R(1.0, .34, 1.9, c, 0, .16, 0, .14), R(.86, .3, 1.0, '#a9d3f5', 0, .48, -.05, .14), ...[-1, 1].flatMap(q => [-.6, .6].map(z => C(.2, .2, .14, '#0a1f48', q * .5 - q * .02, .2, z, 14).rz(PI / 2).at(q * .5 + .07, .2, z))), ...[-1, 1].map(q => B(.2, .1, .05, '#ffd45e!', q * .3, .28, .95)), ...(dent ? [[-.22, .787, -.2, .14], [.2, .787, .1, .17], [-.05, .787, -.42, .11], [.2, .787, -.4, .09], [-.24, .506, .66, .15], [.18, .506, .72, .12], [.3, .506, .52, .08]].flatMap(([x, y, z, r]) => [D(r, '#56759f!', x, y, z, 7).rx(-PI / 2), D(r * .55, '#2c4a78!', x + r * .12, y + .004, z - r * .1, 6).rx(-PI / 2)]) : []));
    const cars = [[1.5, 1.5], [4.5, 2.5], [6.5, 1], [7.5, 5], [2.5, 7]].map(([x, y], i) => { const c = car(i % 2 ? '#dcebff' : '#8fb8ee'); c.position.set(...W3(x, y)); c.scale.setScalar(.72); s.add(c); return c; });
    // the sheets
    const drop = N(4, i => w(2, 'sheets') - .25 + i * .24);
    const sheets = SH.map(([x0, y0, x1, y1, c], i) => { const W = x1 - x0, H = y1 - y0, sh = B(W, .03, H, c + '!', 0, 0, 0), o = G(sh, ...[[[-W / 2, -H / 2], [W / 2, -H / 2]], [[W / 2, -H / 2], [W / 2, H / 2]], [[W / 2, H / 2], [-W / 2, H / 2]], [[-W / 2, H / 2], [-W / 2, -H / 2]]].map(([a, b]) => rod([a[0], .05, a[1]], [b[0], .05, b[1]], .045, c + '!', 6))); sh.op = .34; s.add(o); s.sfx.push({ n: 'swoop', t: drop[i], g: .25 }); return { o, sh, i, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; });
    // hail
    const r = rng('hail88'), hail = N(60, () => { const m = S(.07 + r() * .04, '#ffffff!', 0, 0, 0, 1); m.v = [(r() - .5) * 12, r(), (r() - .5) * 13]; s.add(m); return m; });
    // his car, just outside the sheets
    const mine = car('#dcebff', 1); mine.position.set(2.5, 0, 9.5); mine.rotation.y = -.35; mine.scale.setScalar(1.15); s.add(mine);
    const loose = N(9, i => { const m = S(.07, '#ffffff!', 1.5 + r() * 2.8, .07, 8.6 + r() * 2.6, 1); s.add(m); return m; });
    const k0 = front(s, firm('PWC', 'Overlapping covers #88'), [0, 2, 1], 0, 6, 8);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, .1], az: 0, el: 55, h: 21.6, fov: 16 }, 1.6], ['7+-.4', { at: [0, 0, .1], az: 0, el: 55, h: 22.6, fov: 16 }, .8], ['9@look', { at: [1, 0, 1.5], az: 0, el: 66, h: 11.5, fov: 16 }, 1.0], ['11@Put', { at: [0, 0, .1], az: 0, el: 55, h: 22.6, fov: 16 }, 1.0], ['13+-.5', { at: [3.1, .95, 9.6], az: 0, el: 13, h: 7.4, fov: 26 }, 1.0]], .1);
    s.labA = t => 1 - cl((t - w(13) + .5) / .3);
    s.sfx.push({ n: 'slide', t: w(8, '6'), g: .3 }, { n: 'slide', t: w(8, '3'), g: .3 }, { n: 'slide', t: w(8, '3#2'), g: .3 }, { n: 'slide', t: w(8, '2'), g: .3 }, { n: 'wrong', t: w(10, 'not'), g: .3 }, { n: 'coin', t: w(11, '65'), g: .5 });
    s.X = { drop, tq: w(13) - .5 };
    return t => {
      const down = eio((t - M.s) / .8), quiet = eio((t - w(7) + .1) / .5);
      cars.forEach(c => { c.visible = down < .98; c.op = 1 - down; });
      sheets.forEach(({ o, sh, i, cx, cy }) => { const k = cl((t - drop[i]) / .6), e = 1 - eo(k); o.visible = k > 0; const p = W3(cx, cy, lerp(.74 + i * .05, .02 + i * .012, down)); o.position.set(p[0] + e * (i % 2 ? 8 : -8), p[1] + e * 3, p[2] - e * 2); o.rotation.y = e * (i % 2 ? 1.4 : -1.4);
        const hot = sin(PI * cl((t - w(3, ['24', '30', '12', '12#2'][i])) / .7)); sh.op = lerp(.34, .2, quiet) + .42 * hot + .25 * eio((t - w(12, 'covered')) / .4); });
      const hk = cl((t - w(2, 'hail') + .5) / .3) * (1 - cl((t - w(4) + .3) / .5)); hail.forEach(m => { m.visible = hk > 0; const y = 7 - ((t * 7 + m.v[1] * 7) % 7); m.position.set(m.v[0], Math.max(.9, y), m.v[2]); });
      const me = t > w(13) - .9; mine.visible = me; loose.forEach(m => m.visible = me); s.P.c.root.visible = me;
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k, X = s.X;
    const sq = (x0, y0, x1, y1, h = .1) => [W3(x0, y0, h), W3(x1, y0, h), W3(x1, y1, h), W3(x0, y1, h)].map(P), mid = (x, y, h = .1) => P(W3(x, y, h));
    // ---- the four sizes, and what they add up to
    if (!past(7)) {
      const q = ['24', '30', '12', '12#2'], v = [24, 30, 12, 12];
      [[1.7, 1.6], [7.4, 5], [6.8, .2], [2.5, 7.6]].forEach(([x, y], i) => { const p = mid(x, y, .9); k.tag(v[i] + ' m²', p, 'w', { k: on('3@' + q[i], .3), z: 54 }); });
      // where they overlap
      if (past('4@some')) OV.forEach(r => k.pts(sq(...r, .9), 'g', 6, { close: 1, fill: 'rgba(255,212,94,.55)', a: on('4@some', .3) * (.75 + .25 * sin(t * 7)), casing: null }));
      if (past('5@really')) { const p = mid(4.4, 3.2, 1); k.tag('?', p, 'g', { k: on('5@really', .3), a: 1 - cl((t - s.M.s) / .3), z: 130, plain: 1 }); }
    }
    // the running total sits in the empty corner
    if (past('3@78')) { const p = mid(7.1, 8.4), steps = [['8@6', 72], ['8@3', 69], ['8@3#2', 66], ['8@2', 64], ['11@65', 65]]; let v = 78, last = at('3@78'); for (const [q, n] of steps) if (past(q)) { v = n; last = at(q); } const bump = 1 + .25 * sin(PI * cl((t - last) / .4)); k.tag(v + ' m²', p, v === 65 ? 'n' : v === 78 ? 'g' : 'b', { k: on('3@78', .3), z: 70 * bump }); }
    if (!past(7)) return;
    // ---- every square says how many times it has been counted
    const off = ['8@6', '8@3', '8@3#2', '8@2'].map(q => at(q)), a0 = on('7@Wherever', .4), zoom = cl((t - at('9@look')) / .6) * (1 - cl((t - at('11@Put')) / .5));
    for (const c of CELLS) {
      let n = c.n; OV.forEach((r, i) => { if (inR(r, c.x, c.y) && t >= off[i] + .25) n--; }); const tri = c.x === 5 && c.y === 2; if (tri && past('11@back')) n = 1;
      const fill = n === 0 ? 'rgba(255,120,110,.35)' : n === 1 ? (past('12@covered') ? 'rgba(141,245,189,.55)' : 'rgba(10,47,104,.45)') : n === 2 ? 'rgba(255,212,94,.62)' : 'rgba(255,110,100,.75)';
      const Q = sq(c.x + .04, c.y + .04, c.x + .96, c.y + .96); const dim = tri ? 1 : 1 - .65 * zoom; k.pts(Q, n === 0 ? 'r' : 's', n === 0 ? 5 : 2, { close: 1, fill, a: a0 * dim, casing: null });
      const m = mid(c.x + .5, c.y + .5), h = Q[0][1] - Q[3][1], two = n === 2 ? 1 + .25 * sin(PI * cl((t - at('7@twice') - (c.x + c.y) * .02) / .5)) : 1; const hide = (tri && past('9@3') && !past('11@back')) || m[1] < 305; if (!hide) txt(k, String(n), m[0], m[1], Math.abs(h) * .72 * two, n === 0 ? 'r' : 'w', a0 * dim);
    }
    if (past('7@off') && !past('8@6')) OV.forEach(r => k.pts(sq(...r), 'w', 7, { close: 1, a: on('7@off', .3), dash: [16, 12] }));
    // each overlap is lifted off and carried to the total
    OV.forEach((r, i) => { const q = (t - off[i]) / .75; if (q <= 0 || q >= 1) return; const e = eio(q), to = mid(7.1, 8.4), c = mid((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), Q = sq(...r).map(p => [lerp(c[0], to[0], e) + (p[0] - c[0]) * (1 - .8 * e), lerp(c[1], to[1], e) + (p[1] - c[1]) * (1 - .8 * e) - 90 * sin(PI * e)]); k.pts(Q, 'g', 7, { close: 1, fill: 'rgba(255,212,94,.8)' }); txt(k, '−' + [6, 3, 3, 2][i], lerp(c[0], to[0], e), lerp(c[1], to[1], e) - 90 * sin(PI * e), 76, 'w'); });
    // ---- the square under three sheets
    if (past('9@look') && !past(12)) {
      const Q = sq(5, 2, 6, 3, .14), m = mid(5.5, 2.5, .14), a = 1 - cl((t - at(12) + .3) / .3);
      k.pts(Q, 'w', 9 + 4 * sin(t * 8), { close: 1, a: on('9@this', .3) * a });
      if (past('9@3') && !past('11@back')) { // its three layers, lifted apart
        const u = eio((t - at('9@3')) / .5);
        [0, 1, 2].forEach(i => { const dy = -(i + 1) * 92 * u, L = Q.map(p => [p[0], p[1] + dy]); k.pts(L, 'w', 4, { close: 1, fill: SH[i][4] + 'dd', casing: null }); txt(k, String(i + 1), m[0], m[1] + dy, 60, 'w', on('9@3', .3)); });
        for (let i = 0; i < 3; i++) { const y = m[1] - (i + 1) * 92; txt(k, '+1', m[0] - 215, y, 68, 'g', 1, cl((t - at('10@3') - i * .2) / .25)); txt(k, '−1', m[0] + 215, y, 68, 'r', 1, cl((t - at('10@off') - i * .2) / .25)); }
        if (past('10@not')) txt(k, '0', m[0], m[1], 130, 'r', 1, on('10@not', .35)); else txt(k, past('10@off') ? '…' : past('10@3') ? '3' : '', m[0], m[1], 110, 'g');
      }
      if (past('11@back')) k.tag('+ 1', [m[0] + 190, m[1] - 90], 'n', { k: on('11@back', .3), z: 76, a });
      if (past('11@back')) k.arrow(m[0] + 140, m[1] - 60, m[0] + 40, m[1] - 14, 'n', 11, { k: on('11@back', .4), a });
    }
  },
});

// ------------------------------------------------------------------ 400 · marks on a 13 m pole. x = metres - 6.5
const MK = [0, 1, 2, 6, 10, 13], PAIR = [null, [0, 1], [0, 2], [10, 13], [2, 6], [1, 6], [0, 6], [6, 13], [2, 10], [1, 10], [0, 10], [2, 13], [1, 13], [0, 13]];
const pairsOf = a => a.flatMap((x, i) => a.slice(i + 1).map(y => [x, y])).sort((p, q) => (p[1] - p[0]) - (q[1] - q[0]));
F.QQ400 = lesson({
  ...BASE, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], music: 'folk*.5', cy: [800, 900, 650], y0: 1002,
  facts: [['2@13', 'pole', '13 m', 'b'], ['3@every', 'measure', 'every length 1 to 13', 'g']],
  cast: { t: ['s3 h:side/grey t:apron/red l:char f:black mo:grey g:round nomark', 3.4, 3.5, 4, { to: 'cam', arm: 'rest', y: -2.6 }] },
  acts: { 12: 't:smug+present+hold=tape+look>cam', 13: 't:happy+present+look>cam' },
  work: [['6@pair', 'one pair of marks = one length'], ['7@10', '5 marks: {r|only 10 pairs}'], ['8@15', '6 marks: {g|15 pairs}'], ['9@0', 'at {b|0, 1, 2, 6, 10, 13}']], answer: ['11@6', '6 marks'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(wallSheet(-4), B(40, .06, 8, '#0f3f8a', 0, -2.66, 0), edge([-14, -2.6, 2.6], [14, -2.6, 2.6], .03));
    const pole = G(C(.32, .32, 13, '#e4f1ff', 0, 0, 0, 24).rz(-PI / 2).at(-6.5, 0, 0), ...N(14, i => T(.325, .03, '#1f6fd0', i - 6.5, 0, 0, 20).ry(PI / 2))); s.add(pole);
    for (const x of [-4.7, 4.7]) s.add(G(rod([-.55, -2.6, .3], [0, -.2, 0], .1, '#a9d3f5', 8), rod([.55, -2.6, .3], [0, -.2, 0], .1, '#a9d3f5', 8), rod([-.3, -1.5, .2], [.3, -1.5, .2], .06, '#a9d3f5', 6)).at(x, 0, 0));
    // the marks
    const mark = () => G(C(.43, .43, .24, '#ffd45e!', 0, 0, 0, 24).rz(-PI / 2).at(-.12, 0, 0)); const marks = N(6, () => { const m = mark(); s.add(m); return m; });
    const F5 = [0, 3, 5, 9, 13], F6 = [0, 3, 5, 7, 9, 13];
    const times = { 0: w(9, '0'), 1: w(9, '1'), 2: w(9, '2'), 6: w(9, '6'), 10: w(9, '10'), 13: w(9, '13') };
    const xs = [track([[0, 0]]), track([[times[1] - .1, 3], [times[1] + .25, 1]]), track([[times[2] - .1, 5], [times[2] + .25, 2]]), track([[times[6] - .1, 7], [times[6] + .25, 6]]), track([[times[10] - .1, 9], [times[10] + .25, 10]]), track([[0, 13]])];
    // the shop man's tape measure, and the tape he pulls along the pole
    s.prop('tape', G(C(.22, .22, .14, '#ffd45e!', 0, 0, 0, 20).rx(PI / 2), C(.1, .1, .16, '#0a2f68', 0, 0, -.005, 16).rx(PI / 2), B(.3, .07, .04, '#ffffff!', -.28, -.2, .02)), [0, -.02, .12, 0, 0, 0, 1.2]);
    const stall = G(B(1.7, .75, .06, '#0a2f68', 0, 0, 0), texq(1.6, .65, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.fillStyle = '#0a2f68'; g.font = `${H * .5}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TOOL SHOP', W / 2, H * .54, W * .9); }, 0, .375, .035, 0, { glow: 1, res: 300 }), edge([-.6, 0, 0], [-.6, -1.2, 0], .04), edge([.6, 0, 0], [.6, -1.2, 0], .04)).at(4.75, -1.35, 3.2); stall.scale.setScalar(.82); s.add(stall);
    const tape = G(B(1.9, .2, .03, '#ffd45e!', 0, 0, 0), ...N(18, i => B(.018, i % 3 ? .07 : .12, .01, '#0a2f68!', -.88 + i * .1, .08, .022)), B(.05, .3, .05, '#ffffff!', -.96, -.05, 0)).at(2.0, -1.33, 4.05); s.add(tape);
    const k0 = front(s, firm('BLOOMBERG', 'Marks on a pole #400'), [0, 1.5, .5], 0, 5, 8);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 2.6, 0], az: 0, el: 5, h: 27, fov: 14 }, 1.6], ['12+-.5', { at: [3.35, -.75, 3.5], az: 0, el: 7, h: 8.2, fov: 26 }, 1.0]], .1);
    s.labA = t => 1 - cl((t - w(12) + .5) / .3);
    s.sfx.push({ n: 'slide', t: w(7, '5'), g: .25 }, { n: 'pop', t: w(8, '6'), g: .4 }, ...Object.values(times).map(tt => ({ n: 'click', t: tt, g: .45 })), ...['1', '2', '3', '4', '5', '13'].map(q => ({ n: 'coin', t: w(10, q), g: .3 })), { n: 'swish', t: w(12) - .2, g: .3 });
    s.X = { F5, F6, times };
    return t => {
      const scatter = [2, 11, 4, 8];
      marks.forEach((m, i) => {
        let x = null, q = 0;
        if (t < w(3, 'between') - .1) { if (i >= 1 && i <= 4) { x = scatter[i - 1]; q = cl((t - w(2, 'marks') - (i - 1) * .15) / .35) * (1 - cl((t - w(3) + .1) / .3)); } if (i === 0 || i === 5) { x = i ? 13 : 0; q = cl((t - w(2, 'marks')) / .35) * (1 - cl((t - w(3) + .1) / .3)); } }
        else if (t < M.s) { x = i ? 13 : 0; q = cl((t - w(4, 'counting') + .2) / .3); if (i && i < 5) q = 0; }
        else if (t < w(7, '5') - .1) { x = [2, 9, 0, 13, 0, 0][i]; q = i < 2 ? 1 : 0; if (i === 0 && t > w(6, 'one')) x = 4; if (i === 1 && t > w(6, 'one')) x = 12; }
        else if (t < w(9, 'Put') - .2) { const j = [0, 1, 2, 3, 4, 5][i]; x = F6[j]; q = i === 3 ? cl((t - w(8, '6')) / .35) : cl((t - w(7, '5') - i * .1) / .35); }
        else { const fi = [0, 1, 2, 3, 4, 5][i]; const from = F6[fi], to = MK[fi]; const tt = [times[0], times[1], times[2], times[6], times[10], times[13]][fi]; x = lerp(from, to, eio((t - tt + .15) / .35)); q = 1; }
        m.visible = x !== null && q > 0; if (m.visible) { const pop = q >= 1 ? 1 : back(q); const hi = t > w(4, 'ends') && t < w(4, 'ends') + 1 ? 1 + .4 * sin(PI * cl((t - w(4, 'ends')) / .8)) : 1; m.position.set(x - 6.5, 0, 0); m.scale.set(1, pop * hi, pop * hi); }
      });
      const me = t > w(12) - .22; if (me) marks.forEach(m => { m.visible = false; }); s.P.t.root.visible = me; s.P.t.root.scale.setScalar(1.25); stall.visible = me; s.p.tape.visible = me; tape.visible = me;
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k, X = s.X;
    const pt = m => P([m - 6.5, .4, 0]), foot = m => P([m - 6.5, -.5, 0]);
    const num = (m, a = 1, q = 1, c = 'g') => { const p = foot(m); txt(k, String(m), p[0], p[1] + 34, 52, c, a, q); };
    const span = (a, b, str, c, q = 1, al = 1, lift = 0, z = 56) => { if (q <= 0 || al <= 0) return; const p = pt(a), r = pt(b), y = p[1] - 52 - lift; k.seg(p[0], p[1] - 4, p[0], y - 16, c, 5, { a: al }); k.seg(r[0], r[1] - 4, r[0], y - 16, c, 5, { a: al * cl(q * 3 - 2) }); k.seg(p[0], y, lerp(p[0], r[0], eo(q)), y, c, 9, { a: al }); if (str) k.tag(str, [(p[0] + r[0]) / 2, y - 46], c, { k: cl(q * 1.6 - .5), a: al, z }); };
    // ---- the facts
    if (past('2@13') && !past(3)) { const p = foot(0), r = foot(13), y = p[1] + 96; k.seg(p[0], y, lerp(p[0], r[0], on('2@13', .6)), y, 'b', 8); for (const q of [p, r]) k.seg(q[0], y - 18, q[0], y + 18, 'b', 8, { a: on('2@13', .3) }); k.tag('13 m', [540, y], 'b', { k: on('2@13', .4), z: 66 }); }
    // the thirteen lengths, one box each
    const slot = i => i <= 7 ? [540 + (i - 4) * 128, 372] : [540 + (i - 11.5) * 118, 478];
    const spare = i => [540 + (i + 2.5) * 118, 478];
    const t7 = at('7@10'), t8 = at('8@15'), in9 = past(9), in10 = past('10@tick');
    const boxes = past('3@every');
    if (boxes) for (let i = 1; i <= 13; i++) {
      const [x, y] = slot(i), a = cl((t - at('3@every') - i * .05) / .25) * (1 - cl((t - s.M.q) / .3) * (1 - cl((t - at(7) + .2) / .3))); if (a <= 0) continue;
      const five = past(7) && !past(8), six = past(8) && !in9, done = in10 && t >= at('10@' + (i <= 5 ? i : 13)) - (i > 5 && i < 13 ? (13 - i) * .09 : 0);
      let fill = 'rgba(10,47,104,.9)', c = 'w', str = String(i);
      if (five && t > t7 - .8 + Math.min(i, 10) * .07 && i <= 10) fill = 'rgba(143,227,255,.55)';
      if (five && i > 10 && past('7@not')) { fill = 'rgba(255,110,100,.75)'; str = '✗'; }
      if (six && t > t8 - .5 + i * .04) fill = 'rgba(143,227,255,.55)';
      if (done) { fill = '#8df5bd'; c = '#0a2f68'; }
      const pop = done ? 1 + .25 * sin(PI * cl((t - at('10@' + (i <= 5 ? i : 13)) + (i > 5 && i < 13 ? (13 - i) * .09 : 0)) / .35)) : 1;
      box2(k, x, y, 106 * pop, 90 * pop, fill, '#d6efff', a); txt(k, str, x, y, 58, c, a);
    }
    if (past('8@2') && !in9) for (let i = 0; i < 2; i++) { const [x, y] = spare(i); box2(k, x, y, 106, 90, 'rgba(255,212,94,.85)', '#ffffff', on('8@2', .3)); txt(k, '+1', x, y, 52, '#0a2f68', on('8@2', .3)); }
    if (past('8@2') && !in9) k.tag('2 to spare', [spare(.5)[0] - 20, 570], 'g', { k: on('8@spare', .3), z: 48 });
    // line 3: two marks, and whatever is between them
    if (past('3@between') && !past(4)) { const a = 1; span(3, 8, '5 m', 'g', on('3@between', .5), a); for (const m of [3, 8]) { const p = pt(m); k.disc('', p[0], p[1] + 14, 22, 'g', { k: on('3@between', .3) }); } }
    if (past('4@fewest') && !past(6)) { k.tag('how few marks?', [540, 640], 'g', { k: on('4@fewest', .35), a: 1 - cl((t - s.M.s) / .3), z: 70 }); num(0, on('4@ends', .2), on('4@ends', .3)); num(13, on('4@ends', .2), on('4@ends', .3)); }
    // line 6: a pair is a length
    if (past(6) && !past(7)) { const second = past('6@one'), a = second ? 4 : 2, b = second ? 12 : 9; span(a, b, (b - a) + ' m', 'g', second ? on('6@one', .5) : on('6@pair', .5)); num(a); num(b); }
    // lines 7 and 8: count the pairs, one arc each
    const arcs = (M_, q0, dur, total) => { const L = pairsOf(M_); let n = 0; L.forEach(([a, b], i) => { const q = cl((t - q0 - i * dur / total) / .25); if (q <= 0) return; n++; const p = pt(a), r = pt(b), h = 40 + (b - a) * 17; const Q = N(25, j => { const u = j / 24 * eo(q); return [lerp(p[0], r[0], u), p[1] - 4 * h * u * (1 - u)]; }); k.pts(Q, ['g', 'b', 'n', 'p', 'w'][i % 5], 6, { casing: null }); }); return n; };
    if (past('7@5') && !past(8)) { const n = arcs(X.F5, at('7@5') + .3, Math.max(.6, t7 - at('7@5') + .1), 10); if (n) k.tag(n + (n === 1 ? ' pair' : ' pairs'), [540, 640], 'g', { z: 76 }); }
    if (past('8@6') && !in9) { const n = arcs(X.F6, at('8@6') + .2, Math.max(.8, t8 - at('8@6') + .1), 15); if (n) k.tag(n + ' pairs', [540, 640], 'g', { z: 76 }); }
    // line 9 onwards: the six marks
    if (in9) MK.forEach(m => { const q = cl((t - X.times[m]) / .3); num(m, 1, q); });
    if (in10 && !past(12)) {
      const q = ['1', '2', '3', '4', '5'].filter(v => past('10@' + v)).length; let n = q; if (past('10@13')) n = 13; else if (q === 5) n = 5 + Math.floor(cl((t - at('10@13') + .75) / .75) * 7);
      if (past('11')) n = 0;
      if (n) { const [a, b] = PAIR[n], u = n <= 5 ? '10@' + n : '10@13'; const fresh = n <= 5 ? on(u, .25) : 1; span(a, b, n + ' m', 'n', fresh, 1, n === 13 ? 30 : 0, 72); for (const m of [a, b]) { const p = pt(m); k.disc('', p[0], p[1] + 14, 24, 'n'); } }
    }
    if (past(11) && !past(12)) MK.forEach((m, i) => { const p = pt(m); k.disc(String(i + 1), p[0], p[1] - 70, 36, 'g', { k: cl((t - at(11) - i * .1) / .3) }); });
  },
});

// ------------------------------------------------------------------ 128 · a bath cut open. Water depth = H × (time left / 12)²
const BH = 3, BX0 = -3.7, BX1 = 1.3, BM = (BX0 + BX1) / 2;
F.QQ128 = lesson({
  ...BASE, n: 13, ask: 4, feats: ['Quant puzzles', 'Probability', 'Interview questions'], music: 'waltz*.5', cy: [820, 920, 665], y0: 1002,
  facts: [['2@12', 'full to empty', '12 min', 'b'], ['3@faster', 'deeper', 'drains faster', 'g']],
  cast: { m: ['s2 h:side/white t:stripe/red l:navy f:black bigbeard:white g:round nomark', BM, .1, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 12: 'm:sad+show+hold=plug+look>cam', 13: 'm:pout+show+look>cam' },
  work: [['7@speed', 'speed falls steadily to {b|0}'], ['8@water', 'area under the line = water'], ['10@quarter', 'half as long: only {r|¼}'], ['10@8.5', 'half the water: {b|8.5} min left']], answer: ['11@3.5', '3.5 minutes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(wallSheet(-4), B(40, .06, 7, '#0f3f8a', 0, -1.06, 0), edge([-14, -1, 2], [14, -1, 2], .03));
    const wall = (a, b) => [rod(a, b, .09, '#ffffff!', 10), S(.09, '#ffffff!', ...a, 1), S(.09, '#ffffff!', ...b, 1)];
    // the tub in section: white rim, rounded corners, two feet, a tap
    const T0 = BH + .35, out = [[BX0 - .25, T0], [BX0, T0], [BX0, .35], [BX0 + .12, .1], [BX0 + .4, 0], [BM - .25, 0]], out2 = [[BM + .25, 0], [BX1 - .4, 0], [BX1 - .12, .1], [BX1, .35], [BX1, T0], [BX1 + .25, T0]];
    for (const L of [out, out2]) for (let i = 0; i + 1 < L.length; i++) s.add(...wall([L[i][0], L[i][1], .5], [L[i + 1][0], L[i + 1][1], .5]));
    s.add(B(BX1 - BX0, BH + .3, .06, '#12479a!', BM, .05, -.55));
    for (const x of [BX0 + .7, BX1 - .7]) s.add(C(.12, .24, .75, '#dcebff', x, -1, .3, 12));
    s.add(rod([BX0 - .5, T0 - .1, 0], [BX0 - .5, T0 + .5, 0], .1, '#dcebff', 10), rod([BX0 - .5, T0 + .5, 0], [BX0 + .35, T0 + .5, 0], .1, '#dcebff', 10), rod([BX0 + .35, T0 + .5, 0], [BX0 + .35, T0 + .2, 0], .1, '#dcebff', 10));
    const water = B(BX1 - BX0 - .16, 1, .8, '#2f8fe8!', BM, .06, -.05), top = B(BX1 - BX0 - .16, .07, .86, '#bfeaff!', BM, 0, -.05); water.op = .85; s.add(water, top);
    const stream = C(1, 1, .98, '#4fb8ff!', BM, -.98, .5, 12); s.add(stream);
    const plug = G(C(.24, .2, .2, '#ffd45e!', 0, 0, 0, 20), T(.09, .025, '#ffd45e!', 0, .28, 0, 14)); s.add(plug);
    // at the end: the front of the bath is back on, and somebody is in it
    const frontW = G(R(BX1 - BX0 + .1, 1.85, .35, '#e4f1ff', BM, -.05, 0, .3), R(BX1 - BX0 + .5, .2, .55, '#ffffff!', BM, 1.75, 0, .09), edge([BX0 + .5, .3, .19], [BX1 - .5, .3, .19], .02, '#2a6fd8!'), edge([BX0 + .5, 1.45, .19], [BX1 - .5, 1.45, .19], .02, '#2a6fd8!')).at(0, 0, .75); s.add(frontW);
    const duck = G(S(.24, '#ffd45e!', 0, .2, 0, 2).sc(1.3, .85, 1), S(.16, '#ffd45e!', .16, .48, 0, 2), poly([[0, -.04], [.18, 0], [0, .05]], .12, '#ff8a3a!', .28, .47, 0)).at(BX1 - .65, 1.93, .8); s.add(duck);
    s.prop('plug', G(C(.13, .11, .1, '#ffd45e!', 0, .1, 0, 16), ...N(5, i => S(.028, '#dcebff!', 0, .05 - i * .07, 0, 0))), [0, .02, .08, 0, 0, 0, 1.1]);
    // time gone, in minutes, through the whole reel
    const half = 12 * (1 - Math.SQRT1_2);
    s.tau = track([[w(2, 'pull') + .2, 0], [s.u[1].e, 12, lin], [w(3) - .02, 12], [w(3) + .35, 0], [w(3, 'faster') - .5, 0], [s.u[2].e + .1, 9, lin], [w(4) - .02, 9], [w(4) + .5, 0],
      [w(6, '6') - .5, 0], [w(6, '6') + .35, 6, lin], [w(6, 'drains') - .15, 6], [w(6, 'drains') + .3, 0], [s.u[6].s + .1, 0], [w(7, 'zero'), 12, lin], [w(8) - .02, 12], [w(8) + .5, 0],
      [w(9, 'left') - .2, 0], [w(9, 'left') + .5, 3], [w(9, 'smaller') - .1, 3], [w(9, 'end') + .2, 8], [w(9, 'half') - .3, 8], [w(9, 'half') + .3, 6], [w(10, 'half#3'), 6], [w(10, '8.5') + .2, half]]);
    const k0 = front(s, firm('WINTON', 'Draining the bath #128'), [-.4, 1.6, .5], 0, 5, 8);
    orbit(s, [k0, [{ t: 1.05 }, { at: [-.35, 1.75, 0], az: 0, el: 6, h: 14.8, fov: 16 }, 1.6], ['7+-.2', { at: [BM, 3.8, 0], az: 0, el: 4, h: 21.8, fov: 16 }, 1.0], ['12+-.5', { at: [BM + .1, 2.55, .3], az: 8, el: 9, h: 10.2, fov: 24 }, 1.0]], .1);
    s.labA = t => 1 - cl((t - w(12) + .5) / .3);
    s.sfx.push({ n: 'pop', t: w(2, 'pull'), g: .6 }, { n: 'splash', t: w(2, 'pull') + .2, g: .35 }, { n: 'wrong', t: w(6, '6') + .5, g: .35 }, { n: 'slideup', t: w(7, 'draw'), g: .4 }, { n: 'pop', t: w(10, 'quarter'), g: .4 }, { n: 'tick', t: w(10, '8.5'), g: .5 });
    s.X = { half };
    return t => {
      const tau = s.tau(t), d = BH * Math.pow(1 - tau / 12, 2), me = t > w(12) - .22;
      water.visible = d > .015 && !me; water.scale.y = Math.max(.001, d); top.visible = d > .015 && !me; top.position.y = .06 + d - .035;
      const pulled = t > w(2, 'pull'), flowing = pulled && !me && s.tau(t + .04) > tau + .001 && d > .02; stream.visible = flowing; const r = .04 + .15 * Math.sqrt(d / BH); stream.scale.set(r, 1, r);
      const up = eio((t - w(2, 'pull')) / .35); plug.visible = !me; plug.position.set(BM + lerp(0, 1.15, up), .02 + .28 * sin(PI * up), .55); plug.rotation.z = -.5 * up;
      s.P.m.root.visible = me; frontW.visible = me; duck.visible = me; s.p.plug.visible = me; s.P.m.root.scale.setScalar(2.05);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k, X = s.X, tau = s.tau(t), d = BH * Math.pow(1 - tau / 12, 2), Y = y => P([BM, .06 + y, .55])[1], xl = P([BX0 + .1, 0, .55])[0], xr = P([BX1 - .1, 0, .55])[0], cx = (xl + xr) / 2;
    const dash = (y, c, a = 1, x0 = xl, x1 = xr) => k.seg(x0, y, x1, y, c, 6, { dash: [18, 14], a, casing: null });
    // ---- the clock: minutes gone
    if (past('2@12') && !past(7) && !(t >= s.M.q && t < s.u[5].s)) {
      const ck = on('2@12', .35), x = 292, y = 382, r = 84, ang = m => -PI / 2 + m / 12 * TAU; g.save(); g.globalAlpha *= ck; g.fillStyle = '#0a2f68'; g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
      const sector = (a, b, c) => { if (b <= a) return; g.fillStyle = c; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r - 9, ang(a), ang(b)); g.closePath(); g.fill(); };
      sector(0, tau, 'rgba(143,227,255,.75)');
      for (let i = 0; i < 12; i++) { g.lineWidth = i % 3 ? 3 : 6; g.beginPath(); g.moveTo(x + cos(ang(i)) * (r - 18), y + sin(ang(i)) * (r - 18)); g.lineTo(x + cos(ang(i)) * (r - 5), y + sin(ang(i)) * (r - 5)); g.stroke(); }
      g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(ang(tau)) * (r - 20), y + sin(ang(tau)) * (r - 20)); g.stroke(); g.restore();
      k.tag(Math.round(tau) + ' min', [x + r + 26, y], 'w', { z: 62, al: 'left', a: ck });
    }
    // deeper, so faster
    if (past('3@deeper') && !past(4)) { const y = Y(d), L = 40 + 190 * Math.sqrt(d / BH); k.arrow(cx, y + 12, cx, y + 12 + L * .6, 'w', 16, { a: cl(d * 2), h: 40 }); k.tag(tau < 3 ? 'fast' : tau < 6 ? 'slower' : 'slow', [cx, y - 48], 'g', { k: on('3@deeper', .3), z: 62 }); }
    if (past('4@half') && !past(6)) { const y = Y(BH / 2), a = 1 - cl((t - s.M.s) / .3); dash(y, 'g', a * on('4@half', .3)); k.tag('half', [cx, y], 'g', { k: on('4@half', .3), a, z: 64 }); k.tag('? min', [xr + 130, y], 'g', { k: on('4@empty', .3), a, z: 70 }); }
    // ---- not 6 minutes
    if (past(6) && !past('6@drains')) { dash(Y(BH / 2), 's', 1); k.tag('half', [xr + 70, Y(BH / 2)], 's', { z: 48 }); if (past('6@6')) { k.tag('6 min?', [xr + 150, Y(BH * .82)], 'w', { k: on('6@6', .25), z: 62 }); if (t > at('6@6') + .4) { k.tag('only ¼ left!', [cx, Y(BH / 4) - 56], 'r', { k: cl((t - at('6@6') - .4) / .3), z: 62 }); k.cross(xr + 150, Y(BH * .82), 66, 'r', cl((t - at('6@6') - .5) / .3)); } } }
    if (past('6@drains') && !past(7)) { const y = Y(d); k.arrow(cx, y + 14, cx, y + 190, 'g', 22, { k: on('6@fastest', .35), h: 52 }); k.tag('fastest', [cx, y - 52], 'g', { k: on('6@fastest', .3), z: 66 }); }
    // ---- the graph: speed up the side, 12 minutes along. The space under the line is the water
    if (past(7) && !past(12)) {
      const x0 = 190, x1 = 930, y0 = 560, H = 215, gx = m => x0 + m / 12 * (x1 - x0), gy = m => y0 - H * (1 - m / 12), a = on(7, .3), half = X.half;
      const fill = (pts, c, al = 1) => k.pts(pts, c, 0, { a: al, close: 1, fill: c, casing: null });
      box2(k, (x0 + x1) / 2, (y0 + 390) / 2, x1 - x0 + 110, y0 - 390 + 180, 'rgba(8,38,92,.92)', '#6fa8e8', a, 3);
      k.arrow(x0, y0, x0, y0 - H - 30, 'w', 6, { a, h: 24 }); k.arrow(x0, y0, x1 + 40, y0, 'w', 6, { a, h: 24 });
      txt(k, 'speed', x0 + 90, y0 - H - 14, 46, 'w', a);
      // under the line
      if (past('8@space')) { const q = past(9) ? 1 : eio(on('8@space', 1.0)), from = past(9) ? tau : 0, to = past(9) ? 12 : 12 * q;
        if (from > .05) fill([[gx(0), gy(0)], [gx(from), gy(from)], [gx(from), y0], [gx(0), y0]], '#31598f', .7);
        if (to > from + .02) fill([[gx(from), gy(from)], [gx(to), gy(to)], [gx(to), y0], [gx(from), y0]], '#2f8fe8');
        if (!past(9) && past('8@water')) k.tag('all the water', [gx(3.4), y0 - 62], 'w', { z: 52, k: on('8@water', .3) }); }
      // the line itself
      if (past('7@draw')) { const q = past(8) ? 1 : eio(on('7@draw', .9)); k.seg(gx(0), gy(0), gx(12 * q), gy(12 * q), 'g', 11); }
      if (!past(8)) { const y = gy(tau); for (let m = 0; m <= 12; m += 2) if (tau >= m - .05) k.disc('', gx(m), gy(m), 11, 'g'); k.seg(gx(tau), y0, gx(tau), y, 'g', 14); k.disc('', gx(tau), y, 18, 'g'); if (past('7@zero')) txt(k, '0', gx(12), y0 - 44, 66, 'g', on('7@zero', .3)); }
      // a length along the bottom
      const span = (m0, m1, str, c, q = 1, dx = 0) => { if (q <= 0) return; const y = y0 + 26, p = gx(m0), r = gx(m1); k.seg(p, y, r, y, c, 7, { a: q }); k.seg(p, y - 14, p, y + 14, c, 7, { a: q }); k.seg(r, y - 14, r, y + 14, c, 7, { a: q }); txt(k, str, (p + r) / 2 + dx, y + 36, 50, c, q); };
      if (past('8@12') && !past('10')) span(0, 12, '12 minutes', 'w', on('8@12', .3));
      // what's left: a smaller triangle at the right-hand end
      if (past(9)) { const m = tau; k.pts([[gx(m), gy(m)], [gx(12), y0], [gx(m), y0]], 'w', 6, { close: 1 }); }
      if (past('9@smaller') && !past('9@half')) k.tag('water left', [gx(10.6), y0 - 135], 'w', { z: 48, k: on('9@smaller', .3) });
      if (past('9@half') && !past(10)) k.tag('half the water?', [gx(8.6), y0 - 170], 'g', { z: 52, k: on('9@half', .3) });
      if (past(10) && !past('10@half#3')) {
        span(6, 12, '6 minutes', 'w', on('10@half', .3));
        if (past('10@tall') && !past('10@quarter')) { const x = gx(6) - 22; k.seg(x, gy(6), x, y0, 'g', 9); k.seg(x - 14, gy(6), x + 14, gy(6), 'g', 7); k.tag('half as tall', [x - 20, y0 - 62], 'g', { z: 48, al: 'right', k: on('10@tall', .3) }); }
        if (past('10@quarter')) { const mid = y0 - H / 2, T4 = [[[gx(6), y0], [gx(6), mid], [gx(12), y0]], [[gx(0), y0], [gx(0), mid], [gx(6), y0]], [[gx(0), mid], [gx(6), mid], [gx(6), y0]], [[gx(0), mid], [gx(0), y0 - H], [gx(6), mid]]], cen = [[8, y0 - 36], [2, y0 - 36], [4, mid + 36], [2, mid - 36]];
          T4.forEach((tr, i) => { const q = on('10@quarter+' + (i * .22), .25); if (q <= 0) return; k.pts(tr, 'w', 6, { a: q, close: 1 }); txt(k, String(i + 1), gx(cen[i][0]), cen[i][1], i ? 52 : 64, i ? 'w' : 'g', 1, q); });
          k.tag('only ¼', [gx(8.4), y0 - 150], 'r', { z: 58, k: on('10@quarter', .3) }); }
      }
      if (past('10@half#3') && !past(11)) { span(tau, 12, past('10@8.5') ? '8.5 minutes' : '?', 'b', 1); if (past('10@8.5')) k.tag('half the water', [gx(8.8), y0 - 160], 'g', { z: 52, k: on('10@8.5', .3) }); }
      if (past(11)) { span(half, 12, '8.5 min left', 'b', 1); if (past('11@3.5')) span(0, half - .08, '3.5 gone', 'g', on('11@3.5', .35)); }
    }
    // the same moment in the bath
    if (past('9@half') && !past(12)) { const y = Y(BH / 2); dash(y, 'g', on('9@half', .3)); k.tag('half full', [xr + 110, y], 'g', { k: on('9@half', .3), z: 50 }); }
  },
});

// ------------------------------------------------------------------ 240 · 100 m of fence and a long wall. 1 unit = 10 m. The wall runs along x at z = 0
const RR = 10 / PI, rectAt = (u, w) => { const d = (10 - w) / 2; return u < d ? [-w / 2, u] : u < d + w ? [-w / 2 + u - d, d] : [w / 2, 10 - u]; }, semiAt = u => [-RR * cos(u / RR), RR * sin(u / RR)];
F.QQ240 = lesson({
  ...BASE, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], music: 'funk*.45', cy: [820, 920, 650], y0: 1002,
  facts: [['2@100', 'fence', '100 m', 'b'], ['2@wall', 'wall', 'very long', 'g']],
  cast: { s: ['s2 h:bob/ginger t:shirt/red l:navy f:brown hat:bucket/yellow lash nomark', .2, 1.75, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 12: 's:worry+shrug+look>cam', 13: 's:flat+hips+look>cam' },
  work: [['6@1,250', 'best rectangle: {b|1,250 m²}'], ['7@mirror', 'mirror: a 200 m loop, 2× land'], ['8@circle', 'best loop: a {g|circle}'], ['10@1,592', 'half circle: {g|1,592 m²}']], answer: ['11@semicircle', 'a semicircle'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M; s.add(floorSheet(-.05));
    // the wall: long, bricked. Or a mirror
    const bricks = (g, W, H) => { g.fillStyle = '#dcebff'; g.fillRect(0, 0, W, H); g.strokeStyle = '#1550a6'; g.lineWidth = H * .035; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(0, j * H / 4); g.lineTo(W, j * H / 4); g.stroke(); for (let x = (j % 2) * H / 4; x < W; x += H / 2) { g.beginPath(); g.moveTo(x, j * H / 4); g.lineTo(x, (j + 1) * H / 4); g.stroke(); } } };
    const wall = G(B(40, .8, .28, '#a9c8ee', 0, 0, -.16), texq(40, .8, bricks, 0, .4, 0, 0, { glow: 1, res: 70 }), B(40, .1, .36, '#ffffff!', 0, .8, -.16)); s.add(wall);
    const glass = G(B(9, .5, .05, '#bfeaff!', 0, 0, 0), ...N(9, i => rod([-4 + i, .08, .04], [-3.6 + i, .42, .04], .025, '#ffffff!', 5)), edge([-4.5, .5, 0], [4.5, .5, 0], .05, '#ffffff!')); glass.children[0].op = .28; s.add(glass);
    // fences: the real one, and its reflection
    const NP = 40; const fence = (c, rc) => { const P_ = N(NP + 1, () => { const m = G(C(.055, .055, .55, c, 0, 0, 0, 8), S(.075, rc, 0, .56, 0, 1)); s.add(m); return m; }), R_ = N(NP, () => [.22, .45].map(y => { const m = rod([0, y, 0], [1, y, 0], .032, rc, 6); s.add(m); return m; })); return (pts, k, vis) => { P_.forEach((m, i) => { m.visible = vis && i / NP <= k + .001; m.position.set(pts[i][0], 0, pts[i][1]); }); R_.forEach((L, i) => L.forEach((m, j) => { m.visible = vis && (i + 1) / NP <= k + .001; const y = [.22, .45][j]; if (m.visible) setRod(m, [pts[i][0], y, pts[i][1]], [pts[i + 1][0], y, pts[i + 1][1]]); })); }; };
    const real = fence('#ffffff!', '#ffd45e!'), refl = fence('#8fe3ff!', '#8fe3ff!');
    const coil = G(T(.45, .09, '#ffd45e!', 0, 0, 0, 24).rx(PI / 2), T(.32, .08, '#ffd45e!', 0, .14, 0, 20).rx(PI / 2)).at(-3, .1, 1.6); s.add(coil);
    // shapes: the rectangle's width, then how round
    s.wd = track([[w(3), 5], [w(3, 'much'), 8], [w(3, 'can'), 2], [w(3, 'wall'), 5], [w(4) , 5], [w(4, 'shape'), 8], [w(4, 'gives'), 2], [w(4, 'most'), 7], [w(4, 'land'), 3], [M.s + .3, 5]]);
    s.round = track([[w(4, 'shape') - .2, 0], [w(4, 'shape') + .1, 0], [w(8, 'closed') , 0], [w(8, 'circle') + .1, 1]]);
    s.pt = (i, t) => { const u = i / NP * 10, a = rectAt(u, s.wd(t)), b = semiAt(u), q = s.round(t); return [lerp(a[0], b[0], q), lerp(a[1], b[1], q)]; };
    s.mir = t => eio((t - w(7, 'mirror') + .1) / .5) * (1 - eio((t - w(9, 'half') + .1) / .5));
    // her sheep
    const sheep = G(S(.34, '#ffffff', 0, .52, 0, 1).sc(1.35, 1, 1), ...[[-.3, .7], [0, .78], [.28, .7]].map(([x, y]) => S(.2, '#ffffff', x, y, 0, 1)), ...[-1, 1].flatMap(q => [-.24, .24].map(x => C(.05, .05, .3, '#0a1f48', x, 0, q * .16, 8))), S(.19, '#1b2a4a', .52, .72, .06, 1).sc(1, 1.15, 1), ...[-1, 1].map(q => S(.045, '#ffffff!', .52 + q * .07, .78, .235, 1)), ...[-1, 1].map(q => S(.07, '#1b2a4a', .52 + q * .2, .82, .04, 1).sc(1.5, .6, 1))).at(1.35, 0, 1.9); s.add(sheep);
    const k0 = front(s, firm('BLACKROCK', 'Fence and a wall #240'), [0, 1.6, 2], 0, 6, 8);
    const V = { az: 0, el: 52, h: 14.6, fov: 18 };
    orbit(s, [k0, [{ t: 1.05 }, { ...V, at: [0, 0, 1.5] }, 1.6], ['7@Now', { ...V, at: [0, 0, 0], h: 16 }, 1.0], ['9@half', { ...V, at: [0, 0, 1.3], h: 14 }, 1.0], ['12+-.5', { at: [.6, 1.05, 1.8], az: 0, el: 17, h: 6.6, fov: 26 }, 1.0]], .1);
    s.labA = t => 1 - cl((t - w(12) + .5) / .3);
    s.sfx.push({ n: 'slide', t: w(2, '100'), g: .35 }, { n: 'swish', t: w(4, 'shape'), g: .25 }, { n: 'ding', t: w(7, 'mirror'), g: .35 }, { n: 'swoop', t: w(8, 'circle') - .3, g: .4 }, { n: 'coin', t: w(10, '1,592'), g: .45 });
    return t => {
      const lay = eio((t - w(2, '100') + .3) / (w(2, 'metres') - w(2, '100') + 1)), pts = N(NP + 1, i => s.pt(i, t)), mir = s.mir(t);
      real(pts, lay, t > w(2, '100') - .3); refl(pts.map(([x, z]) => [x, -z * mir]), 1, mir > .03);
      coil.visible = t > w(2, '100') - .5 && lay < .98; coil.rotation.y = t * 4; const e = pts[Math.round(cl(lay) * NP)]; coil.position.set(e[0], .1, e[1]);
      wall.visible = mir < .5; wall.scale.y = 1 - mir; glass.visible = mir > .05; glass.scale.y = Math.max(.01, mir);
      const me = t > w(12) - .22; s.P.s.root.visible = me; sheep.visible = me; s.P.s.root.scale.setScalar(1);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k, NP = 40, pts = N(NP + 1, i => s.pt(i, t)), Q = pts.map(([x, z]) => P([x, .05, z])), mir = s.mir(t);
    const shape = (L, fill, a, c = null, w = 0, o = {}) => k.pts(L, c, w, { close: 1, fill, a, casing: null, ...o });
    const lab = (str, x, z, c, q, Z = 60, a = 1) => k.tag(str, [x, .4, z], c, { k: q, z: Z, a });
    if (past('2@wall') && !past(4)) lab('wall', 0, -1.2, 'w', on('2@wall', .3), 56, 1);
    if (past('3@fence')) shape(Q, mir > .1 ? 'rgba(255,212,94,.28)' : 'rgba(141,245,189,.3)', on('3@fence', .4));
    if (mir > .05) shape(pts.map(([x, z]) => P([x, .05, -z * mir])), 'rgba(143,227,255,.28)', mir);
    if (past('3@wall') && !past(4)) k.line([-2.5, .85, 0], [2.5, .85, 0], 'g', 12, { k: on('3@wall', .4) });
    if (past('4@most') && !past(6)) lab('?', 0, 1.6, 'g', on('4@most', .3), 130, 1 - cl((t - s.M.s) / .3));
    if (past(6) && !past('7@loop')) { const a = 1 - mir * .9; if (past('6@rectangle')) { k.dim([-2.5, .6, 2.95], [2.5, .6, 2.95], '50 m', 'b', { k: on('6@rectangle', .5), a, z: 52, dy: 40 }); k.dim([2.1, .6, .1], [2.1, .6, 2.4], '25 m', 'b', { k: on('6@rectangle+.3', .5), a, z: 52, dx: -76 }); } lab('1,250 m²', -.6, 1.25, 'g', on('6@1,250', .35), 68); }
    if (past('7@loop') && !past(8)) { k.tag('200 m loop', [0, .4, -3.1], 'b', { k: on('7@200', .3), z: 62 }); lab('1,250', 0, 1.25, 'g', 1, 62); lab('1,250', 0, -1.25, 'b', on('7@twice', .3), 62); }
    if (past('8@closed') && !past(9)) { if (past('8@circle')) { lab('circle', 0, 0, 'g', on('8@circle', .35), 90); } }
    if (past('9@best') && !past(10)) { lab('half a circle', 0, 1.4, 'g', on('9@half', .35), 70); if (past('9@flat')) { k.line([-RR, .85, 0], [RR, .85, 0], 'g', 12, { k: on('9@flat', .4) }); lab('wall', 0, -.7, 'w', on('9@wall', .3), 54); } }
    if (past(10) && !past(12)) {
      const rect = [[-2.5, 0], [-2.5, 2.5], [2.5, 2.5], [2.5, 0]].map(([x, z]) => P([x, .1, z])); const q = on('10@quarter', .4);
      if (q > 0) { shape(rect, 'rgba(10,47,104,.55)', q, 'w', 7, { dash: [18, 12] }); lab('1,250', 0, 1.75, 'w', q, 56); }
      lab('1,592 m²', 0, q > 0 ? .7 : 1.4, 'g', on('10@1,592', .35), 74);
      if (past('10@more')) lab('+ a quarter', 0, -.8, 'n', on('10@more', .3), 62);
      if (past('10@same')) lab('same 100 m', 0, 4.1, 'b', on('10@same', .3), 52);
    }
  },
});
export default F;
