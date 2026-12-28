// Noir, batch 3: QQ361 one odd coin, QQ184 the biggest code, QQ154 couples at the table, QQ119 the secret alphabet. Gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, view, intro, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.02, .02, .02], bgb: [.03, .03, .03], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a';
const FOC = 960 / Math.tan(17 * PI / 180);
// a camera straight in front: the point (x, y) in the middle of the free space, ppu pixels to one unit
const front = (x, y, ppu) => [[x, y + .02 * FOC / ppu, FOC / ppu], [x, y, 0], 34];
const sgn = (s, firm, title, y, ppu) => intro(s, plate(firm, title, 900 / ppu * .96, 900 / ppu * .6, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#141414', res: 200, fz: .085, lw: .76, ly: .4 }), 0, y, 3, { up: 16, t0: 1.45, fill: 900 });
const between = (t, a, b) => t >= a && t < b;
const card = (w, h, draw, o = {}) => texq(w, h, draw, 0, 0, 0, 0, { res: 200, glow: 1, ...o });
const txt = (g, str, x, y, z, c = '#0a0a0a') => { g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${z}px Type`; g.fillText(str, x, y); };
// a table or a wall with one pool of light on it
const backdrop = (cx = .5, cy = .5) => texq(22, 34, (g, W, H) => { g.fillStyle = '#0a0a0a'; g.fillRect(0, 0, W, H); const q = g.createRadialGradient(W * cx, H * cy, 0, W * cx, H * cy, H * .34); q.addColorStop(0, '#404040'); q.addColorStop(.5, '#2c2c2c'); q.addColorStop(1, '#0a0a0a'); g.fillStyle = q; g.fillRect(0, 0, W, H); }, 0, 0, -1.4, 0, { res: 30, glow: 1 });
// when a word is said, matching the whole word only ('T' is not 'the', '1' is not '13')
const ex = (s, n, w, k = 1, o = 0) => { const u = s.u[n - 1], b = w.toLowerCase(); let c = k; for (let i = 0; i < u.ws.length; i++) if (u.ws[i].toLowerCase().replace(/[^a-z0-9]/g, '') === b && !--c) return u.w[i][0] + o; throw new Error(`${s.id}: no word ${w} (${k}) in line ${n}`); };
// a tile with a letter or a number, plain and gold
const tile = (w, h, str) => { const v = [['#e6e3da'], [GO]].map(([bg]) => card(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = '#0a0a0a'; g.lineWidth = H * .05; g.strokeRect(H * .06, H * .06, W - H * .12, H - H * .12); txt(g, str, W / 2, H * .56, H * .7); })); const m = G(...v); m.lit = on => { v[0].visible = !on; v[1].visible = !!on; }; m.lit(false); return m; };

// ------------------------------------------------------------------ 361 · one odd coin. A pair of scales on a back-room table; the 81 results are a wall of squares
const PILE = []; [[9, -3.0], [7, -2.66], [5, -2.32], [2, -1.98]].forEach(([n, y]) => N(n, i => PILE.push([(i - (n - 1) / 2) * .4, y])));
const HEAP = []; [[5, .2], [4, .55], [3, .9], [1, 1.25]].forEach(([n, y]) => N(n, i => HEAP.push([(i - (n - 1) / 2) * .4, y])));
const OFF = []; [[7, -2.8], [6, -2.4]].forEach(([n, y]) => N(n, i => OFF.push([(i - (n - 1) / 2) * .42, y])));
const coin = (r = .19) => { const v = [['#cfccc4', '#4a4a4a'], [GO + '!', '#5a3f0c']].map(([c, d]) => G(C(r, r, .08, c, 0, 0, 0, 24).rx(PI / 2), T(r * .68, r * .08, d, 0, 0, .09, 24))); const m = G(...v); m.lit = on => { v[0].visible = !on; v[1].visible = !!on; }; m.lit(false); return m; };
F.QQ361 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@fake', '', '1 fake coin', 'g'], ['2@heavy', '', 'heavy or light'], ['3@4', '', '4 weighings', 'g']],
  cast: { a: ['s1 w:1.1 h:side/brown t:shirt/white l:char f:black mo:black nomark', 0, -9, 0, { to: 'cam', arm: 'hold' }] }, hold0: { a: 'choc' }, acts: { 14: 'a:happy+hold' },
  work: [['6@So', '3 × 3 × 3 × 3 = {g|81} results'], ['7@2', '2 for each coin: about {g|40}?'], ['10@13', 'on the scales: {g|13} and {g|13}'], ['11@13', 'left off: {g|13}']], answer: ['13@39', '39 coins'],
  set(s) {
    const w = (n, q, k = 1, o = 0) => ex(s, n, q, k, o);
    s.add(backdrop(.5, .47));
    // the scales
    const post = G(B(.18, 2.7, .1, '#8f8c84', 0, -1.55, -.2), B(1.5, .2, .4, '#a5a29a', 0, -1.65, -.2), S(.2, '#e6e3da', 0, 1.15, -.1, 2)); s.add(post);
    const beam = G(B(5.6, .14, .12, '#cfccc4', 0, -.07, 0)); beam.position.set(0, 1.15, -.2); s.add(beam);
    const pans = [-1, 1].map(() => { const g = G(B(2.3, .1, .3, '#cfccc4', 0, -.1, -.1), B(1.9, .08, .3, '#8f8c84', 0, -.18, -.1), ...[-1, 1].map(q => { const L = Math.hypot(1.1, 1.6); return B(.035, L, .03, '#8f8c84', 0, 0, -.15).at(q * 1.1, 0, -.15).rz(q * Math.atan2(1.1, 1.6)); })); s.add(g); return g; });
    const scales = [post, beam, ...pans];
    // the four goes
    const goes = N(4, i => { const m = tile(.72, .72, `${i + 1}`); m.position.set((i - 1.5) * .95, 2.45, 0); s.add(m); return m; });
    const pile = PILE.map(() => { const c = coin(); s.add(c); return c; });
    const heaps = [0, 1].map(() => HEAP.map(() => { const c = coin(); s.add(c); return c; }));
    const off = OFF.map(() => { const c = coin(); s.add(c); return c; });
    // the 27th coin, whole and then in two halves
    const odd = coin(.32); s.add(odd); const halves = [-1, 1].map(q => { const pts = N(13, i => { const a = q > 0 ? -PI / 2 + PI * i / 12 : PI / 2 + PI * i / 12; return [.32 * cos(a), .32 * sin(a)]; }); const m = poly(pts, .08, GO + '!'); s.add(m); return m; });
    // one square for each result
    const cells = N(81, i => { const v = ['#8a877f', '#e6e3da!', GO + '!'].map(c => B(.4, .4, .06, c, 0, -.2, 0)); const g = G(...v); s.add(g); return { g, v, r: Math.floor(i / 9), c: i % 9, i }; });
    // the man with the coin: a bite out of it
    const bite = N(49, i => { const a = TAU * i / 48, d = abs(a - .75); const r = d < .75 ? .2 - .085 * cos(d / .75 * PI / 2) - .022 * abs(sin(d * 8)) : .2; return [r * cos(a), r * sin(a)]; });
    const choc = G(poly(bite, .05, GO + '!'), T(.11, .012, '#6a4a10', 0, 0, .03, 30)); s.prop('choc', choc, [0, .12, .07, PI / 2, 0, 0]);
    const T_ = s.my = {
      pile: w(2, 'pile'), fake: w(2, 'fake'), heavy: w(2, 'heavy'), light: w(2, 'light'), know: w(2, 'know'), sc: w(3, 'scales'), four: w(3, '4'), which: w(3, 'which'),
      tl: w(6, 'left'), tr: w(6, 'right'), tv: w(6, 'level'), n3: [1, 2, 3, 4].map(k => w(6, '3', k)), n81: w(6, '81'),
      two: w(7, '2'), h1: w(7, 'heavy'), l1: w(7, 'light'), n40: w(7, '40'),
      first: w(8, 'first'), left3: w(8, '3'), n27: w(8, '27'),
      tip: w(9, 'tips'), hv: w(9, 'heavy'), lt: w(9, 'light'), most: w(9, '27'),
      same: w(10, 'same'), t13: w(10, '13'), half: w(10, 'half'),
      lvl: w(11, 'level'), offT: w(11, 'ones'), o13: w(11, '13'),
      tri: [1, 2, 3].map(k => w(12, '13', k)), ans: w(13, '39'),
    };
    s.sfx.push({ n: 'coin', t: T_.pile, g: .5 }, { n: 'coin', t: T_.fake, g: .4 }, { n: 'slide', t: T_.sc, g: .3 }, ...[T_.tl, T_.tr, T_.tv].map(t => ({ n: 'creak', t, g: .3 })), ...T_.n3.map(t => ({ n: 'pop', t, g: .4 })), { n: 'creak', t: T_.tip, g: .35 }, { n: 'wrong', t: T_.half + .3, g: .3 }, { n: 'creak', t: T_.lvl, g: .3 }, ...T_.tri.map(t => ({ n: 'coin', t, g: .4 })), { n: 'swoop', t: T_.ans - .3, g: .4 });
    const k0 = sgn(s, 'GOLDMAN SACHS', 'One odd coin #361', .4, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, -.05, 112), 1.3]], .12);
    const g_ = guest(s, 'a', { y: 560, h: 225 });
    // the beam's tilt: positive drops the left pan
    s.my.tilt = t => { let a = 0; const to = (t0, v) => { a = lerp(a, v, eio((t - t0) / .45)); }; to(T_.tl, .16); to(T_.tr, -.16); to(T_.tv, 0); to(T_.tip, .16); to(T_.lvl, 0); return a; };
    s.my.pan = (i, t) => { const a = s.my.tilt(t), q = i ? 1 : -1; return [q * 2.7 * cos(a), 1.15 + q * 2.7 * sin(a) - 1.6]; };
    return t => {
      const q = g_(t), dim = 1 - .75 * q;
      const grid = between(t, T_.n3[0] - .1, s.u[8].s), sc = !grid;
      const join = eio((t - T_.ans + .35) / .7);
      const scOp = (between(t, s.u[1].s, s.u[2].s) ? .3 : 1) * (1 - join);
      scales.forEach(o => { o.visible = sc && scOp > .02 && q < .5; o.op = scOp; });
      const a = s.my.tilt(t); beam.rotation.z = a; pans.forEach((p, i) => p.position.set(...s.my.pan(i, t), 0));
      goes.forEach((m, i) => {
        const e = cl((t - T_.four - i * .09) / .3); m.visible = e > 0 && join < 1 && q < .5; m.scale.setScalar(Math.max(.01, back(e)));
        let lit = false, op = 1; if (between(t, s.u[5].s, s.u[6].s)) lit = t >= T_.n3[i]; if (between(t, s.u[7].s, s.u[8].s)) { if (i === 0 && t >= T_.first) op = .3; if (i && t >= T_.left3) lit = true; } if (between(t, s.u[6].s, s.u[7].s)) op = .3; if (t >= s.u[8].s) { if (i === 0) { lit = t < s.u[10].s; op = lit ? 1 : .35; } else lit = between(t, T_.o13 - 1, s.u[11].s); }
        m.lit(lit); m.op = op * (1 - join);
      });
      // the pile nobody knows anything about
      pile.forEach((c, i) => {
        const [x, y] = PILE[i], e = eo((t - T_.pile - i * .025) / .4), gone = ei((t - s.u[5].s + .1) / .5);
        c.visible = gone < 1 && e > 0; let px = x, py = lerp(-4.6, y, e) - 2.5 * gone, lit = false;
        if (i === 18) { const out = eio((t - T_.fake) / .5) * (1 - eio((t - T_.know) / .5)); px = lerp(x, 3.5, out); py = lerp(py, -2.45, out) - .4 * eio((t - T_.heavy) / .3) * (1 - eio((t - T_.light) / .3)) * out + .45 * eio((t - T_.light) / .3) * out; lit = between(t, T_.fake, T_.know + .2); c.scale.setScalar(1 + .25 * out); }
        c.position.set(px, py, i === 18 ? .3 : 0); c.lit(lit); c.op = dim;
      });
      // thirteen on each pan
      heaps.forEach((h, side) => {
        const [px, py] = s.my.pan(side, t);
        h.forEach((c, i) => {
          const e = eo((t - T_.tip - .1 - i * .025) / .35); c.visible = sc && e > 0 && q < .5;
          let x = px + HEAP[i][0], y = py + HEAP[i][1] + 2 * (1 - e); const j = side * 13 + i;
          x = lerp(x, (j % 13 - 6) * .4, join); y = lerp(y, -.25 - Math.floor(j / 13) * .48, join);
          c.position.set(x, y, .1); c.lit(t >= T_.ans || between(t, T_.tri[side], side ? T_.tri[2] : T_.tri[1]) && t < s.u[12].s); c.op = e * dim * (between(t, T_.lvl, s.u[11].s) ? .3 : 1);
        });
      });
      off.forEach((c, i) => {
        const e = eo((t - T_.offT - i * .03) / .4); c.visible = sc && e > 0 && q < .5; let [x, y] = OFF[i]; y -= 2 * (1 - e);
        x = lerp(x, (i - 6) * .4, join); y = lerp(y, -1.21, join); c.position.set(x, y, .1); c.lit(t >= T_.ans || between(t, T_.lvl, s.u[11].s) && t >= T_.o13 || between(t, T_.tri[2], s.u[12].s)); c.op = dim;
      });
      // the twenty seventh coin, then cut in half to try thirteen and a half
      { const e = eo((t - T_.most) / .4), cut = t >= T_.half - .5, go = eio((t - T_.half + .5) / .55), back_ = eio((t - s.u[10].s + .55) / .5);
        const one = between(t, T_.two, T_.n40) && q === 0;   // the one coin that needs two squares
        odd.visible = one || sc && e > 0 && !cut; if (one) odd.position.set(-3.6, 1.55, .3); else odd.position.set(0, 1.85 + 1.5 * (1 - e), .3); odd.lit(true);
        halves.forEach((h, i) => { h.visible = sc && cut && back_ < 1; const [px, py] = s.my.pan(i, t), sg = i ? 1 : -1; h.position.set(lerp(sg * .03, px + sg * .95, go), lerp(1.85, py + 1.15, go) + .5 * sin(PI * go), .35); h.scale.setScalar(Math.max(.01, 1 - back_)); });
      }
      cells.forEach(c => {
        const k = c.r === 0 && c.c < 3 ? 0 : c.r < 3 && c.c < 3 ? 1 : c.r < 3 ? 2 : 3, e = cl((t - T_.n3[k]) / .3);
        c.g.visible = grid && e > 0; const split = eio((t - T_.first) / .5), band = Math.floor(c.r / 3);
        c.g.position.set((c.c - 4) * .46, 1.35 - c.r * .46 + (1 - band) * .24 * split, 0); c.g.scale.setScalar(Math.max(.01, back(e)));
        let col = 1, op = 1;
        if (between(t, T_.two, s.u[7].s)) { col = 0; if (c.i === 0 && t >= T_.h1) col = 2; if (c.i === 1 && t >= T_.l1) col = 2; if (t >= T_.n40 - .3 + c.i * .006) col = c.i === 80 ? 0 : Math.floor(c.i / 2) % 2 ? 1 : 2; }
        if (t >= s.u[7].s && t >= T_.n27) { col = band === 0 ? 2 : 1; op = band === 0 ? 1 : .3; }
        c.v.forEach((m, j) => m.visible = j === col); c.g.op = op;
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]);
    if (past(2) && !past(3)) {
      if (between(t, M.heavy, M.light)) k.tag('too heavy?', at(3.4, -1.75), 'g', { k: cl((t - M.heavy) / .3), z: 46 });
      if (between(t, M.light, M.know)) k.tag('too light?', at(3.4, -1.35), 'g', { k: cl((t - M.light) / .3), z: 46 });
      if (t >= M.know) k.tag('which one?', at(0, -1.45), 'g', { k: cl((t - M.know) / .3), z: 46 });
    }
    if (between(t, M.four, s.u[3].s)) k.tag('weighings', at(3.35, 2.45), 'w', { k: cl((t - M.four) / .3), z: 44 });
    if (between(t, M.which, s.u[5].s)) { k.tag('which coin?', at(-2.2, -1.45), 'w', { k: cl((t - M.which) / .3), z: 44 }); if (past('3@heavy')) k.tag('heavy or light?', at(2.4, -1.45), 'w', { k: on('3@heavy', .3), z: 44 }); }
    if (between(t, M.tl, M.n3[0])) { const [str, x] = t < M.tr ? ['left', -3.2] : t < M.tv ? ['right', 3.2] : ['level', 0]; k.tag(str, at(x, str === 'level' ? 1.8 : 2.0), 'g', { z: 54 }); }
    if (between(t, M.n3[0], s.u[6].s)) { const n = M.n3.filter(v => t >= v).length; k.tag(`${3 ** n}`, at(3.5, .1), 'g', { z: 72 }); if (t >= M.n81) k.tag('results', at(3.5, -.8), 'g', { k: cl((t - M.n81) / .3), z: 46 }); if (n) M.n3.forEach((v, i) => { if (t >= v) k.tag('×3', at((i - 1.5) * .95, 1.83), 'w', { k: cl((t - v) / .2), z: 40, a: i ? 1 : 1 }); }); }
    if (between(t, s.u[6].s, s.u[7].s)) {
      if (t >= M.h1) k.tag('heavy', at(-3.6, .9), 'g', { k: cl((t - M.h1) / .3), z: 46 });
      if (t >= M.l1) k.tag('light', at(-3.6, .2), 'g', { k: cl((t - M.l1) / .3), z: 46 });
      if (t >= M.n40) { k.tag('about', at(3.55, .35), 'w', { k: cl((t - M.n40) / .3), z: 46 }); k.tag('40?', at(3.55, -.4), 'g', { k: cl((t - M.n40) / .3), z: 72 }); }
    }
    if (between(t, s.u[7].s, s.u[8].s) && t >= M.first) {
      ['left', 'right', 'level'].forEach((str, b) => k.tag(str, at(-3.35, .89 - b * 1.62), b === 0 && t >= M.n27 ? 'g' : 'w', { k: cl((t - M.first) / .3), z: 44, a: b && t >= M.n27 ? .45 : 1 }));
      if (t >= M.n27) k.tag('27', at(3.35, .89), 'g', { k: cl((t - M.n27) / .3), z: 72 });
    }
    if (between(t, s.u[8].s, s.u[9].s)) {
      const a = M.pan(0, t), b = M.pan(1, t);
      if (t >= M.hv) k.tag('heavy?', at(a[0] - .3, a[1] + 2.0), 'g', { k: cl((t - M.hv) / .3), z: 50 });
      if (t >= M.lt) k.tag('light?', at(b[0] + .3, b[1] + 1.85), 'g', { k: cl((t - M.lt) / .3), z: 50 });
      if (t >= M.most) k.tag('27 at most', at(0, -2.3), 'g', { k: cl((t - M.most) / .3), z: 52 });
    }
    if (between(t, s.u[9].s, s.u[10].s)) {
      if (t >= M.same) k.tag('same number each side', at(0, -2.3), 'w', { k: cl((t - M.same) / .3), z: 46 });
      [0, 1].forEach(i => { const p = M.pan(i, t); if (t >= M.t13 && t < M.half - .5 || t >= M.half + .5) k.tag('13', at(p[0], p[1] - .7), 'g', { k: cl((t - M.t13) / .3), z: 60 }); if (between(t, M.half - .2, M.half + .5)) k.tag('13½', at(p[0], p[1] - .7), 'w', { z: 54 }); });
      if (between(t, M.half, M.half + .5)) { const c = at(0, .2); k.cross(c[0], c[1], 55, 'g', cl((t - M.half) / .3), 16); }
    }
    if (between(t, s.u[10].s, s.u[11].s)) {
      if (t >= M.offT) k.tag('left off', at(-2.6, -2.6), 'w', { k: cl((t - M.offT) / .3), z: 46 });
      if (t >= M.o13) k.tag('13', at(2.35, -2.6), 'g', { k: cl((t - M.o13) / .3), z: 64 });
    }
    if (between(t, s.u[11].s, s.u[12].s)) [[-2.7, -1.35], [2.7, -1.35], [2.35, -2.6]].forEach(([x, y], i) => { if (t >= M.tri[i]) k.tag('13', at(x, y), 'g', { k: cl((t - M.tri[i]) / .3), z: 64 }); });
    if (t >= M.ans) k.tag('39 coins', at(0, .65), 'g', { k: cl((t - M.ans) / .3), z: 70 });
  },
});

// ------------------------------------------------------------------ 184 · the biggest code. A safe with five windows, two strips of paper under it
const SA = [3, 4, 6, 5], SC = [9, 1, 2, 5, 8, 3], SX = i => -3.1 + i * 1.24, YA = -.58, YC = -2.18, WX = i => (i - 2) * 1.45, WY = 1.6;
F.QQ184 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'heist*.55', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@2', '', '2 strips'], ['3@5', '', '5 digit code', 'g'], ['3@own', '', 'keep each order']],
  cast: { r: ['s2 w:1.1 h:crop/black t:suit/grey/white/black l:char f:black hat:party nomark', 0, -9, 0, { to: 'cam', arm: 'hold' }] }, hold0: { r: 'cake' }, acts: { 14: 'r:happy+hold' },
  work: [['6@9', '1st: the biggest, {g|9}'], ['7@skip', 'the {g|8} skips 1 2 5'], ['9@plenty', 'need 3 more: 5 left'], ['11@5', 'then {g|6}, {g|5} and the last {g|3}']], answer: ['13@9', '9 8 6 5 3'],
  set(s) {
    const w = (n, q, k = 1, o = 0) => ex(s, n, q, k, o);
    s.add(backdrop(.5, .45));
    const safe = G(R(8.3, 2.4, .2, '#4a4a48', 0, .4, -.45, .12), R(7.8, 2.0, .1, '#2a2a29', 0, .6, -.3, .08), ...N(5, i => B(1.3, 1.5, .05, '#0b0b0b', WX(i), WY - .75, -.22)), ...[-1, 1].flatMap(x => [-1, 1].map(y => S(.09, '#cfccc4', x * 3.95, 1.6 + y * 1.0, -.2, 1))), B(.14, .9, .14, '#a5a29a', -3.82, 1.15, -.2), T(.24, .06, '#cfccc4', 3.82, 1.6, -.15, 24), B(.5, .07, .07, '#cfccc4', 3.82, 1.565, -.12), B(.07, .5, .07, '#cfccc4', 3.82, 1.35, -.12)); s.add(safe);
    const strip = (n, y) => { const L = SX(0) - .68, R_ = SX(n - 1) + .68; const m = poly([[L, -.66], [R_ - .06, -.66], [R_ + .05, -.3], [R_ - .08, .05], [R_ + .04, .4], [R_ - .03, .66], [L, .66], [L + .09, .25], [L - .05, -.2]], .06, '#8a877f'); m.position.set(0, y, -.35); s.add(m); return m; };
    const sa = strip(4, YA), sc = strip(6, YC);
    const mk = (d, i, y) => { const m = tile(1.12, 1.12, `${d}`); s.add(m); return { m, d, x: SX(i), y }; };
    const A = SA.map((d, i) => mk(d, i, YA)), Cc = SC.map((d, i) => mk(d, i, YC));
    const cake = G(C(.2, .2, .13, '#e6e3da', 0, 0, 0, 24), C(.205, .205, .035, GO + '!', 0, .08, 0, 24), C(.018, .018, .13, '#f4f2ea!', 0, .13, 0, 8), S(.038, GO + '!', 0, .29, 0, 1)); s.prop('cake', cake, [0, .1, .06, PI / 2, 0, 0]);
    const T_ = s.my = {
      a: [w(2, '3'), w(2, '4'), w(2, '6'), w(2, '5')], c: [w(2, '9'), w(2, '1'), w(2, '2', 1), w(2, '5', 2), w(2, '8'), w(2, '3', 2)],
      five: w(3, '5'), either: w(3, 'either'), order: w(3, 'order'), first: w(6, 'first'), nine: w(6, '9'),
      eight: w(7, '8s'), sk: [w(7, '1'), w(7, '2'), w(7, '5')], back: w(7, 'back'), need: w(8, '3'),
      after: w(9, '3'), whole: w(9, 'whole'), plenty: w(9, 'plenty'),
      t8: w(10, '8'), six: w(10, '6'), s3: w(10, '3'), s4: w(10, '4'), t6: w(10, 'take', 2), five2: w(11, '5'), done: w(11, 'finished'), last: w(12, '3'),
      ans: [w(13, '9'), w(13, '8'), w(13, '6'), w(13, '5'), w(13, '3')],
    };
    // which tile goes to which window, and when
    const GOES = [[Cc[0], T_.nine + .25], [Cc[4], T_.t8], [A[2], T_.t6], [A[3], T_.five2], [Cc[5], T_.last]];
    s.sfx.push(...[...T_.a, ...T_.c].map(t => ({ n: 'paper', t, g: .35 })), ...GOES.map(g => ({ n: 'swoop', t: g[1], g: .3 })), ...GOES.map(g => ({ n: 'click', t: g[1] + .55, g: .5 })), ...T_.sk.map(t => ({ n: 'tick', t, g: .4 })), { n: 'wrong', t: T_.back, g: .25 });
    const k0 = sgn(s, 'CITADEL', 'The biggest code #184', .4, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, -.08, 112), 1.3]], .12);
    const g_ = guest(s, 'r', { y: 750, h: 200 });
    return t => {
      const q = g_(t), dim = 1 - .7 * q;
      safe.op = 1 - .4 * q; sa.op = (t >= T_.done ? .35 : 1) * dim; sc.op = (between(t, s.u[10].s, s.u[11].s) ? .35 : 1) * dim;
      A.forEach((c, i) => c.from = T_.a[i]); Cc.forEach((c, i) => c.from = T_.c[i]);
      [...A, ...Cc].forEach(c => {
        const e = cl((t - c.from + .05) / .3); c.m.visible = e > 0; c.m.scale.setScalar(Math.max(.01, back(e)));
        const j = GOES.findIndex(g => g[0] === c), go = j < 0 ? 0 : eio((t - GOES[j][1]) / .6);
        c.m.position.set(j < 0 ? c.x : lerp(c.x, WX(j), go), (j < 0 ? c.y : lerp(c.y, WY, go)) + .4 * sin(PI * go), .1 + .4 * sin(PI * go));
        const inA = c.y === YA, i = (inA ? A : Cc).indexOf(c);
        let lit = false, op = 1;
        // skipped digits go dark
        if (!inA && i >= 1 && i <= 3 && t >= T_.sk[i - 1]) op = .22;
        if (inA && i === 0 && t >= T_.s3) op = .22; if (inA && i === 1 && t >= T_.s4) op = .22;
        if (c === Cc[0]) lit = t >= T_.nine;
        if (c === Cc[4]) lit = t >= T_.eight;
        if (c === Cc[5]) lit = between(t, T_.after, s.u[9].s) || t >= T_.last;
        if (inA) lit = between(t, T_.whole, s.u[9].s);
        if (c === A[2]) lit = lit || t >= T_.six; if (c === A[3]) lit = lit || t >= T_.five2;
        if (j >= 0 && t >= s.u[12].s) lit = t >= T_.ans[j];
        if (between(t, s.u[6].s, s.u[7].s) && inA && t < T_.s3) op *= .35;
        if (between(t, s.u[11].s, s.u[12].s) && inA && j < 0) op = .15;
        c.m.lit(lit); c.m.op = op * (j >= 0 && go > .5 ? 1 - .3 * q : dim);
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]);
    const box = (x, y, hw, hh, c, q, wd = 9) => { if (q <= 0) return; const a = at(x - hw, y + hh), b = at(x + hw, y - hh); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], c, wd, { close: 1, a: q }); };
    if (between(t, M.five, s.u[3].s)) N(5, i => box(WX(i), WY, .66, .76, 'g', cl((t - M.five - i * .08) / .25)));
    if (between(t, M.order, s.u[5].s)) for (const [y, n] of [[.27, 4], [-1.36, 6]]) { const a = at(SX(0) - .4, y), b = at(SX(n - 1) + .4, y); k.arrow(a[0], a[1], b[0], b[1], 'g', 8, { k: cl((t - M.order) / .4) }); }
    if (between(t, M.first, M.nine + .9)) box(WX(0), WY, .68, .78, 'g', cl((t - M.first) / .3));
    if (between(t, M.back, s.u[7].s)) { const a = at(SX(4), -3.07), b = at(SX(1), -3.07), q = cl((t - M.back) / .35); k.arrow(a[0], a[1], b[0], b[1], 'w', 8, { k: q, dash: [14, 14] }); const c = at(SX(0) - .1, -3.07); k.cross(c[0], c[1], 22, 'g', q, 13); }
    if (between(t, M.need, s.u[8].s)) { N(3, i => box(WX(i + 2), WY, .66, .76, 'g', cl((t - M.need - i * .1) / .25))); k.tag('3 more', at(3.4, -.65), 'g', { k: cl((t - M.need) / .3), z: 52 }); }
    if (between(t, s.u[8].s, s.u[9].s)) { N(3, i => box(WX(i + 2), WY, .66, .76, 'w', .6, 7)); k.tag(t >= M.plenty ? '5 left' : 'need 3', at(3.4, -.65), 'g', { z: 52 }); }
    if (between(t, M.done, s.u[11].s)) k.tag('finished', at(3.0, -.65), 'w', { k: cl((t - M.done) / .3), z: 46 });
  },
});

// ------------------------------------------------------------------ 154 · couples at the table. A restaurant from above: five little tables, a seat each side
const RY = [2.0, .8, -.4, -1.6, -2.8], SEAT = i => [i % 2 ? 1.6 : -1.6, RY[Math.floor(i / 2)]];
const SEATS = [0, 2, 1, 3, 5, 6, 4, 7, 9, 8];   // who is on each seat at the start
const LET = p => 'ABCDE'[p >> 1];
F.QQ154 = lesson({
  skin: SK.noir, n: 14, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'lofi*.55', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@10', '', '10 people'], ['2@5', '', '5 pairs of seats'], ['3@swap', '1 move:', '2 swap seats', 'g']],
  cast: { p: ['s1 h:long/black t:dress/grey l:char f:black lash lips:#777777 nomark', 0, -9, 0, { to: 'cam', arm: 'hold' }] }, hold0: { p: 'glass' }, acts: { 13: 'p:smug+hold' },
  work: [['7@partner', 'A and B are mixed up: {g|1 swap}'], ['9@1', 'C and D, the same: {g|1 swap}'], ['10@already', 'E: already together'], ['11@4', '4 couples, at most 2 a swap']], answer: ['12@2', '2 swaps'],
  set(s) {
    const w = (n, q, k = 1, o = 0) => ex(s, n, q, k, o);
    s.add(backdrop(.5, .47));
    const tables = RY.map(y => { const g = G(R(1.85, .88, .08, '#6a6861', 0, -.44, -.3, .08), D(.24, '#cfccc4!', 0, 0, -.2, 24), D(.15, '#8a877f!', 0, 0, -.19, 24)); g.position.y = y; s.add(g); return g; });
    const people = N(10, p => { const g = G(poly([[-.62, -.52], [.62, -.52], [.58, -.12], [.3, .07], [-.3, .07], [-.58, -.12]], .16, '#c9c6be'), S(.25, '#e6e3da', 0, .27, 0, 2), S(.255, ['#5a5a58', '#1c1c1c', '#8a877f'][p % 3], 0, .36, -.08, 2), p === 2 && G(poly([[0, 0], [-.22, .13], [-.22, -.13]], .08, GO + '!'), poly([[0, 0], [.22, .13], [.22, -.13]], .08, GO + '!')).sc(1.15).at(.22, .48, .25), card(.56, .48, (c, W, H) => { c.fillStyle = '#111111'; c.fillRect(0, 0, W, H); txt(c, LET(p), W / 2, H * .57, H * .88, '#f4f2ea'); }).at(0, -.24, .12)); s.add(g); return g; });
    const glass = G(C(.012, .012, .13, '#e6e3da!', 0, 0, 0, 8), C(.055, .055, .012, '#e6e3da!', 0, 0, 0, 14), C(.085, .03, .13, '#f4f2ea!', 0, .13, 0, 16)); s.prop('glass', glass, [0, .1, .04, PI / 2, 0, 0]);
    G(poly([[0, 0], [-.17, .1], [-.17, -.1]], .06, GO + '!'), poly([[0, 0], [.17, .1], [.17, -.1]], .06, GO + '!'), S(.05, GO + '!', 0, 0, .03, 1)).sc(.65).at(.17, .2, .24).in(s.P.p.head);
    const T_ = s.my = {
      sit: w(2, '10'), five: w(2, '5'), not: w(2, 'partner'), sw: w(3, 'swap'), rnd: w(6, 'random'), line: w(6, 'line'),
      look: w(7, '2'), tA: w(7, 'this'), tB: w(7, 'other'), four: w(8, '4'), s1: w(8, 'swap', 1, .1), fix: w(8, 'fixed'),
      more: w(9, '4'), s2: w(9, '1'), last: w(10, '2'), tog: w(10, 'already'), one: w(11, '1'), mv: w(11, '2'), c4: w(11, '4'), max: w(11, '2', 2), ans: w(12, '2'),
    };
    const move = t => [eio((t - T_.s1) / 1.1), eio((t - T_.s2) / 1.1)];
    // where person p is
    s.my.where = (p, t) => {
      const [a, b] = move(t), from = SEATS.indexOf(p); let to = from, k = 0;
      if (from === 1) { to = 2; k = a; } else if (from === 2) { to = 1; k = a; } else if (from === 5) { to = 6; k = b; } else if (from === 6) { to = 5; k = b; }
      const u = SEAT(from), v = SEAT(to), dx = v[0] - u[0], dy = v[1] - u[1], L = Math.hypot(dx, dy) || 1, o = .7 * sin(PI * k);
      return [lerp(u[0], v[0], k) - dy / L * o, lerp(u[1], v[1], k) + dx / L * o];
    };
    // which rows are being talked about
    s.my.rows = t => between(t, s.u[6].s, s.u[8].s) ? [0, 1] : between(t, s.u[8].s, s.u[9].s) ? [2, 3] : between(t, s.u[9].s, s.u[10].s) ? [4] : [0, 1, 2, 3, 4];
    s.sfx.push({ n: 'slide', t: T_.sit, g: .35 }, { n: 'swish', t: T_.line, g: .3 }, { n: 'swoop', t: T_.s1, g: .4 }, { n: 'ding', t: T_.fix, g: .4 }, { n: 'swoop', t: T_.s2, g: .4 }, { n: 'ding', t: T_.s2 + 1.1, g: .35 }, { n: 'pop', t: T_.tog, g: .35 });
    const k0 = sgn(s, 'JANE STREET', 'Couples at the table #154', .4, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, -.08, 104), 1.3]], .12);
    const g_ = guest(s, 'p', { y: 560, h: 225 });
    return t => {
      const q = g_(t), rows = s.my.rows(t);
      tables.forEach((g, i) => { g.op = (rows.includes(i) ? 1 : .35) * (1 - .7 * q); const e = between(t, T_.five, T_.five + 1) ? sin(PI * cl((t - T_.five - i * .1) / .4)) : 0; g.scale.setScalar(1 + .18 * e); });
      people.forEach((g, p) => {
        const [x, y] = s.my.where(p, t), seat = SEATS.indexOf(p), e = eo((t - T_.sit - seat * .08) / .9), side = seat % 2 ? 1 : -1;
        g.visible = e > 0; g.position.set(lerp(side * 6.5, x, e), y, .1);
        const row = Math.floor(seat / 2), r2 = [1, 2].includes(seat) ? 1 - Math.floor(seat / 2) : [5, 6].includes(seat) ? (seat === 5 ? 3 : 2) : row;
        g.op = (rows.includes(row) || rows.includes(r2) ? 1 : .3) * (1 - .75 * q);
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]);
    const rows = M.rows(t);
    // a thread from each person to their partner
    if (t >= M.line) N(5, c => {
      const a = M.where(2 * c, t), b = M.where(2 * c + 1, t), across = abs(a[1] - b[1]) < .35 && abs(a[0] - b[0]) > 2;
      const side = (a[0] + b[0]) / 2 < -.1 ? -1 : (a[0] + b[0]) / 2 > .1 ? 1 : c % 2 ? 1 : -1, far = cl(abs(a[1] - b[1]) / 1.2);
      const A = [a[0] + (across ? (a[0] < b[0] ? .66 : -.66) : side * .66), a[1] - .24], B_ = [b[0] + (across ? (b[0] < a[0] ? .66 : -.66) : side * .66), b[1] - .24];
      const ctrl = [(A[0] + B_[0]) / 2 + side * 1.7 * far, (A[1] + B_[1]) / 2], q = eio((t - M.line - c * .08) / .5);
      const pts = N(21, i => { const u = q * i / 20; return at(...[0, 1].map(j => (1 - u) ** 2 * A[j] + 2 * (1 - u) * u * ctrl[j] + u * u * B_[j])); });
      const row = [[0, 1], [0, 1], [2, 3], [2, 3], [4]][c], seen = row.some(r => rows.includes(r));
      let lit = false; if (between(t, s.u[6].s, s.u[8].s)) lit = c === 0 ? t >= M.tA : c === 1 && t >= M.tB; if (between(t, s.u[8].s, s.u[9].s)) lit = c === 2 || c === 3; if (between(t, s.u[9].s, s.u[10].s)) lit = c === 4; if (t >= M.ans) lit = true;
      // a thread is put away while its two are walking, so it never runs over a name
      const t0 = c < 2 ? M.s1 : c < 4 ? M.s2 : 1e9, still = 1 - cl((t - t0 + .15) / .15) * (1 - cl((t - t0 - 1.1) / .2));
      k.pts(pts, lit ? 'g' : 'w', lit ? 11 : 7, { a: (lit ? 1 : seen ? .65 : .18) * still });
    });
    const two = (i, j, c, q, a = 1) => { if (q <= 0) return; const u = SEAT(i), v = SEAT(j), d = [v[0] - u[0], v[1] - u[1]], L = Math.hypot(...d), e = d.map(x => x / L * .7); const p = at(u[0] + e[0], u[1] + e[1]), r = at(v[0] - e[0], v[1] - e[1]), m = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2]; k.arrow(m[0], m[1], r[0], r[1], c, 9, { k: q, a }); k.arrow(m[0], m[1], p[0], p[1], c, 9, { k: q, a }); };
    if (between(t, M.sw, s.u[3].s)) { two(1, 2, 'g', cl((t - M.sw) / .3)); k.tag('swap', at(3.6, 1.4), 'g', { k: cl((t - M.sw) / .3), z: 50 }); }
    if (between(t, M.rnd, M.line)) { const pick = [[0, 7], [3, 8], [2, 9], [1, 4]][Math.floor((t - M.rnd) / .4) % 4]; two(pick[0], pick[1], 'w', 1, .8); k.tag('?', at(3.7, -.4), 'g', { z: 80 }); }
    // the four who belong together
    const ring4 = (y0, y1, q) => { if (q <= 0) return; const a = at(-3.3, y0), b = at(3.3, y1); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], 'w', 5, { close: 1, a: q * .8, dash: [16, 16] }); };
    if (between(t, M.four, M.s1)) ring4(2.62, .2, cl((t - M.four) / .3));
    if (between(t, M.more, M.s2)) ring4(.22, -2.2, cl((t - M.more) / .3));
    const ok = (r, t0) => { if (t < t0) return; const p = at(3.75, RY[r]); k.tick(p[0], p[1], 30, 'g', cl((t - t0 - (r % 2) * .1) / .3), 13); };
    if (t < s.u[10].s) { ok(0, M.s1 + 1.1); ok(1, M.s1 + 1.1); ok(2, M.s2 + 1.1); ok(3, M.s2 + 1.1); ok(4, M.tog); }
    if (between(t, M.s1 + 1, s.u[10].s)) k.tag(t < M.s2 + 1 ? 'swaps: 1' : 'swaps: 2', at(-3.9, 2.35), 'g', { z: 46 });
    if (between(t, s.u[10].s, s.u[11].s)) {
      if (t >= M.one) two(1, 2, 'g', cl((t - M.one) / .3), t < M.c4 ? 1 : .5);
      if (t >= M.mv) k.tag('moves 2', at(-3.8, 1.4), 'g', { k: cl((t - M.mv) / .3), z: 46 });
      if (t >= M.c4) { k.tag('A  B', at(3.8, 1.45), t >= M.max ? 'g' : 'w', { k: cl((t - M.c4) / .3), z: 52 }); k.tag('C  D', at(3.8, -.95), t >= M.max ? 'g' : 'w', { k: cl((t - M.c4 - .15) / .3), z: 52 }); }
      if (t >= M.max) { k.tag('swap 1', at(3.8, .8), 'g', { k: cl((t - M.max) / .3), z: 44 }); k.tag('swap 2', at(3.8, -1.6), 'g', { k: cl((t - M.max - .2) / .3), z: 44 }); }
    }
    if (t >= M.ans) k.tag('2 swaps', at(-3.9, 2.35), 'g', { k: cl((t - M.ans) / .3), z: 52 });
  },
});

// ------------------------------------------------------------------ 119 · the secret alphabet. A detective's desk: five torn strips, and the clues pulled out beside them
const WORDS = ['WRT', 'WRF', 'ER', 'ETT', 'RFTT'], LY = i => 1.9 - i * 1.05, LX = j => -3.2 + j * .85;
// each clue: the two strips (from 0), the column where they first differ, and the line it is said on
const CL = [{ a: 0, col: 2, n: 7, x: 'T', y: 'F' }, { a: 1, col: 0, n: 8, x: 'W', y: 'E' }, { a: 2, col: 1, n: 9, x: 'R', y: 'T' }, { a: 3, col: 0, n: 10, x: 'E', y: 'R' }];
F.QQ119 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.55', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@5', '', '5 words'], ['2@different', '', 'new alphabet order', 'g'], ['3@top', '', 'first one on top']],
  cast: { s: ['s1 h:bob/black t:shirt/white l:char f:black lash lips:#777777 nomark', 0, -9, 0, { to: 'cam', arm: 'type' }] }, acts: { 14: 's:smug+type' },
  work: [['7@F', 'T comes before F'], ['8@E', 'W comes before E'], ['9@T', 'R comes before T'], ['10@R', 'E comes before R']], answer: ['13@W', 'W E R T F'],
  set(s) {
    const w = (n, q, k = 1, o = 0) => ex(s, n, q, k, o);
    s.add(backdrop(.45, .45));
    const strips = WORDS.map((wd, i) => { const L = LX(0) - .55, R_ = LX(wd.length - 1) + .55; const g = poly([[L, -.47], [R_ - .05, -.47], [R_ + .06, -.2], [R_ - .07, .02], [R_ + .05, .27], [R_ - .02, .47], [L, .47], [L + .1, .15], [L - .04, -.2]], .06, '#8a877f'); g.position.set(0, LY(i), -.3); s.add(g); return g; });
    const letters = WORDS.map((wd, i) => [...wd].map((c, j) => { const m = tile(.76, .82, c); m.position.set(LX(j), LY(i), .05); s.add(m); return m; }));
    // the desk lamp
    const lamp = G(R(.9, .14, .3, '#8a877f', 0, 0, 0, .05), B(.09, .62, .09, '#a5a29a', 0, .1, 0), poly([[-.62, 0], [.62, 0], [.38, .36], [-.38, .36]], .3, '#5a5a58').at(0, .66, 0), B(1.0, .06, .32, '#f4f2ea!', 0, .62, 0)); lamp.position.set(3.3, -3.45, -.2); lamp.scale.setScalar(1.15); s.add(lamp);
    const clue = CL.map(c => [tile(.8, .82, c.x), tile(.8, .82, c.y)].map(m => { s.add(m); return m; }));
    const T_ = s.my = {
      up: WORDS.map((_, i) => w(2, 'words', 1, -.3 + i * .14)), order: w(3, 'order'), top: w(3, 'top'),
      two: w(6, '2'), first: w(6, 'first'), diff: w(6, 'different'),
      same: w(7, 'same'), x: [w(7, 't'), w(8, 'w'), w(9, 'r'), w(10, 'e', 1)], y: [w(7, 'f'), w(8, 'e'), w(9, 't'), w(10, 'r', 2)],
      got: [w(7, 't', 2), w(8, 'w', 2), w(9, 'r'), w(10, 'e', 2)],
      ign: w(11, 'after'), ig2: w(11, 'ignore'), join: w(12, 'join', 1, -.2), chain: ['w', 'e', 'r', 't', 'f'].map(c => w(12, c)), ans: ['w', 'e', 'r', 't', 'f'].map(c => w(13, c)),
    };
    s.my.got[2] = w(9, 'r', 2);
    // the typewriter: W E R T sit next to each other on the top row
    const key = (c, x, y, gold) => card(.22, .22, (g, W, H) => { g.fillStyle = gold ? GO : '#e6e3da'; g.beginPath(); g.arc(W / 2, H / 2, W * .48, 0, TAU); g.fill(); txt(g, c, W / 2, H * .57, H * .7); }, { cut: true }).at(x, y, .2);
    const type = G(R(1.7, .5, .3, '#5a5a58', 0, 0, 0, .08), R(1.45, .14, .22, '#2a2a29', 0, .48, 0, .05), B(1.2, .2, .02, '#f4f2ea!', 0, .6, -.05), ...[...'QWERTY'].map((c, i) => key(c, -.6 + i * .24, .34, i > 0 && i < 5)), ...[...'ASDFG'].map((c, i) => key(c, -.52 + i * .24, .11, false))); s.add(type);
    s.sfx.push(...T_.up.map(t => ({ n: 'paper', t, g: .4 })), ...T_.x.map(t => ({ n: 'tick', t, g: .4 })), ...T_.y.map(t => ({ n: 'tick', t, g: .4 })), ...T_.got.map(t => ({ n: 'slide', t, g: .3 })), { n: 'swoop', t: T_.join, g: .4 }, ...T_.chain.map(t => ({ n: 'pop', t, g: .35 })));
    const k0 = sgn(s, 'POINT72', 'The secret alphabet #119', .4, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, -.2, 107), 1.3]], .12);
    const g_ = guest(s, 's', { y: 540, h: 215 });
    const t_ = guest(s, 's', { obj: type, x: 540, y: 950, h: 165, up: 0, near: .45, sfx: 'click' });
    // which pair of strips is being looked at
    s.my.pair = t => between(t, s.u[5].s, s.u[6].s) ? (t >= T_.two ? [0, 1] : null) : between(t, s.u[6].s, s.u[7].s) ? [0, 1] : between(t, s.u[7].s, s.u[8].s) ? [1, 2] : between(t, s.u[8].s, s.u[9].s) ? [2, 3] : between(t, s.u[9].s, s.u[11].s) ? [3, 4] : null;
    return t => {
      const q = g_(t); t_(t);
      const pair = s.my.pair(t), join = eio((t - T_.join) / .8), fade = eio((t - T_.join + .2) / .5);
      lamp.visible = q < .5; lamp.op = 1 - fade * .5;
      strips.forEach((g, i) => { const e = eo((t - T_.up[i]) / .35); g.visible = e > 0 && fade < 1; g.position.x = -8 * (1 - e); g.op = (pair && !pair.includes(i) ? .25 : 1) * (1 - fade); });
      letters.forEach((row, i) => row.forEach((m, j) => {
        const e = eo((t - T_.up[i]) / .35); m.visible = e > 0 && fade < 1; m.position.x = LX(j) - 8 * (1 - e);
        let op = pair && !pair.includes(i) ? .2 : 1, lit = false;
        CL.forEach((c, n) => { const said = between(t, s.u[c.n - 1].s, s.u[c.n].s) || (n === 3 && between(t, s.u[9].s, s.u[10].s)); if (!said) return; if (i === c.a && j === c.col) lit = t >= T_.x[n]; if (i === c.a + 1 && j === c.col) lit = t >= T_.y[n]; });
        if (between(t, T_.same, s.u[7].s) && i < 2 && j < 2) op = .45;
        if (between(t, T_.ign, s.u[11].s) && (i === 3 || i === 4) && j > 0) op = .18;
        m.lit(lit); m.op = op * (1 - fade);
      }));
      // the clue: a copy of the two letters is pulled out beside the strips, then they all join into one line
      const SLOT = c => -3 + 'WERTF'.indexOf(c) * 1.5;
      clue.forEach((two, n) => two.forEach((m, h) => {
        const c = CL[n], e = eio((t - T_.got[n]) / .6); m.visible = e > 0;
        const from = [LX(c.col), LY(c.a + h)], to = [h ? 3.5 : 1.7, (LY(c.a) + LY(c.a + 1)) / 2], ch = h ? c.y : c.x;
        let x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e); x = lerp(x, SLOT(ch), join); y = lerp(y, -.2, join);
        m.position.set(x, y, .3 + .01 * n);
        const i = 'WERTF'.indexOf(ch); let lit = t >= s.u[11].s && t >= T_.chain[i]; if (between(t, s.u[12].s, s.u[13].s)) lit = t >= T_.ans[i];
        m.lit(lit); m.op = (between(t, s.u[c.n - 1].s, s.u[c.n].s) || t < s.u[c.n - 1].s || t >= s.u[10].s ? 1 : .4) * (1 - .6 * q);
      }));
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]);
    // first word at the top
    if (between(t, M.order, s.u[5].s)) { const a = at(.7, 2.0), b = at(.7, -2.4), q = cl((t - M.order) / .5); k.arrow(a[0], a[1], b[0], b[1], 'g', 9, { k: q }); k.tag('1st', at(1.7, 1.9), 'g', { k: cl((t - M.top) / .3), z: 50 }); k.tag('last', at(1.7, -2.3), 'w', { k: cl((t - M.top - .2) / .3), z: 46 }); }
    // a frame that walks along two words until they differ
    if (between(t, M.first, s.u[6].s)) { const col = Math.min(2, Math.floor((t - M.first) / .45)), a = at(LX(col) - .44, LY(0) + .52), b = at(LX(col) + .44, LY(1) - .52); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], col === 2 ? 'g' : 'w', 9, { close: 1 }); k.tag(col === 2 ? 'different!' : 'same', at(.6, 1.4), col === 2 ? 'g' : 'w', { z: 46 }); }
    if (between(t, M.same, M.x[0])) k.tag('same', at(.6, 1.4), 'w', { k: cl((t - M.same) / .3), z: 46 });
    const fade = cl((t - M.join + .2) / .3);
    if (fade < 1) CL.forEach((c, n) => { if (t < M.got[n] + .55) return; const y = (LY(c.a) + LY(c.a + 1)) / 2, a = at(2.2, y), b = at(3.0, y), lit = between(t, s.u[c.n - 1].s, s.u[c.n].s) || t >= s.u[10].s; k.arrow(a[0], a[1], b[0], b[1], lit ? 'g' : 'w', 8, { a: (lit ? 1 : .4) * (1 - fade), h: 24 }); });
    if (between(t, M.got[0] + .4, M.join)) k.tag('before → after', at(2.6, 2.35), 'w', { z: 38 });
    if (between(t, M.ig2, s.u[11].s)) k.tag('ignore', at(.4, (LY(3) + LY(4)) / 2), 'w', { k: cl((t - M.ig2) / .3), z: 40 });
    if (t >= M.join + .8) N(4, i => { const a = at(-3 + i * 1.5 + .48, -.2), b = at(-3 + i * 1.5 + 1.04, -.2); k.arrow(a[0], a[1], b[0], b[1], 'w', 7, { k: cl((t - M.join - .8 - i * .08) / .3), h: 20 }); });
    if (between(t, M.join + .8, s.u[13].s)) { k.tag('first', at(-3, -1.25), 'w', { z: 44 }); k.tag('last', at(3, -1.25), 'w', { z: 44 }); }
  },
});
export default F;
