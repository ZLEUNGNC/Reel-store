// Blueprint: white and cyan lines on blue, everything measured. Runs on core/lesson.mjs
import { U, PR, G, B, R, C, S, T, Q, D, poly, texq, bake, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, tube, lathe, rod, setRod, THREE } from '../../core/base2.mjs';
import { lesson, view, orbit, guest, place, mouth, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const F = {}, rad = PI / 180;
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
const frame = (x0, y0, z0, x1, y1, z1, r, c) => { const X = [x0, x1], Y = [y0, y1], Z = [z0, z1], o = []; for (const y of Y) for (const z of Z) o.push(edge([x0, y, z], [x1, y, z], r, c)); for (const x of X) for (const z of Z) o.push(edge([x, y0, z], [x, y1, z], r, c)); for (const x of X) for (const y of Y) o.push(edge([x, y, z0], [x, y, z1], r, c)); return G(...o); };
const box = (w, h, d, c, x = 0, y = 0, z = 0, r = .014, l = LN) => G(B(w, h, d, c), frame(-w / 2, 0, -d / 2, w / 2, h, d / 2, r, l)).at(x, y, z);
const track = K => t => { let v = K[0][1]; for (let i = 1; i < K.length; i++) { const [a, x] = K[i - 1], [b, y, e = eio] = K[i]; if (t >= a) v = b > a ? lerp(x, y, e(cl((t - a) / (b - a)))) : y; } return v; };
const lin = q => q;
const SKIN = { ...SK.blueprint, pinZ: 42, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
// the firm's sign, out in front of the first view. Gives the first camera key
const front = (s, sign, at, d, up, t0 = 1.1) => { const p = [at[0], at[1], at[2] + d]; intro(s, sign, ...p, { up, t0 }); return [{ t: 0 }, { at: p, az: 0, el: 0, h: 7, fov: 30 }, 0]; };
const PL = (firm, title, o = {}) => plate(firm, title, 3.5, 1.75, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .38, lw: .84, fz: .092, res: 560, ...o });
const hang = sg => G(sg, ...[-1, 1].map(q => rod([q * 1.45, .87, 0], [q * 1.45, 8, 0], .02, LN, 6)));
const pop = q => Math.max(.001, q >= 1 ? 1 : q <= 0 ? .001 : back(q));
// text drawn straight on the screen
const txt = (k, str, x, y, z, c = 'w', a = 1) => { if (a <= 0) return; const g = k.g; g.save(); g.globalAlpha *= a; g.font = `${z}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#0a2f68'; g.lineWidth = z * .22; g.strokeText(str, x, y); g.fillStyle = k.C(c); g.fillText(str, x, y); g.restore(); };

// ------------------------------------------------------------------ 257 · round the world. p = how far round, 0 to 1, going east from the island. A full tank is half way round
const RG = 2.35, RAD = [RG, 2.9, 1.93];
const plane = c => { const g = G(rod([0, 0, -.36], [0, 0, .34], .085, c, 10), S(.085, c, 0, 0, .34, 2), B(.86, .035, .17, c, 0, -.02, .04), B(.34, .03, .11, c, 0, 0, -.3), B(.035, .2, .12, c, 0, .02, -.31), frame(-.43, -.022, -.045, .43, .018, .125, .011, '#0a2f68!'), edge([0, .088, -.3], [0, .088, .3], .012, '#0a2f68!'), frame(-.17, -.002, -.355, .17, .032, -.245, .009, '#0a2f68!')); return g; };
const PC = ['#ffd45e!', '#8fe3ff!', '#8df5bd!'], PK = ['g', 'b', 'n'], PN = ['main plane', 'helper 1', 'helper 2'];
const nice = f => { for (const [v, s] of [[0, '0'], [.25, '1/4'], [.5, '1/2'], [.75, '3/4'], [1, 'full'], [1 / 3, '1/3'], [2 / 3, '2/3']]) if (abs(f - v) < .012) return s; return ''; };
F.QQ257 = lesson({
  skin: SKIN, n: 14, ask: 5, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'night', look: LOOK, music: 'epic*.45', cy: [820, 920, 645], y0: 992,
  facts: [['2@halfway', 'tank', 'half way', 'g'], ['3@fuel', 'fuel', 'shared', 'b'], ['4@safely', 'all', 'land', 'n']],
  cast: { p: ['s3 h:side/black t:shirt/red l:navy f:black nomark', 0, -30, 0, { to: 'cam', arm: 'rest' }] }, acts: { 13: 'p:flat+hold=nuts+look>cam', 14: 'p:sad+hold=nuts+look>cam' },
  work: [['7@eighth', 'at {g|1/8}: helper 1 tops up both'], ['8@quarter', 'at {g|1/4}: helper 2 fills the main'], ['9@quarters', 'main flies alone to {g|3/4}'], ['10@share', 'at {g|3/4} and {g|7/8}: met and fed']], answer: ['12@3', '3 planes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    // the globe
    s.add(S(1.68, '#12458f!', 0, 0, 0, 4)); for (let i = 0; i < 6; i++) s.add(T(1.69, .008, '#4f8fd8!', 0, 0, 0, 72).ry(i * PI / 6)); for (const a of [-60, -30, 0, 30, 60]) s.add(T(1.69 * cos(a * rad), .008, '#4f8fd8!', 0, 1.69 * sin(a * rad), 0, 72).rx(PI / 2));
    const pt = (p, r = RG, y = 0) => [r * sin(p * TAU), y, r * cos(p * TAU)];
    // the one island
    const isl = [[-.95, 1.55], [-.4, 1.4], [.5, 1.5], [1.05, 1.9], [.9, 2.65], [.35, 3.1], [-.55, 3.05], [-1.1, 2.5]];
    s.add(poly(isl.map(([x, z]) => [x, -z]), .12, '#d8ecc0!').rx(-PI / 2).at(0, -.3, 0), ...isl.map((a, i) => { const b = isl[(i + 1) % isl.length]; return edge([a[0], -.23, a[1]], [b[0], -.23, b[1]], .022, '#ffffff!'); }));
    // the route round the world
    s.add(...N(72, i => edge(pt(i / 72), pt((i + .5) / 72), .012, '#a9d3f5!')));
    const full = N(96, i => { const m = rod(pt(i / 96, RG, -.04), pt((i + 1.1) / 96, RG, -.04), .045, '#ffd45e!', 6); s.add(m); return m; }), gap = N(20, i => { const a = 2 / 3 + i / 120; const m = rod(pt(a), pt(a + 1 / 120 * 1.1), .085, '#ff7a70!', 6); s.add(m); return m; });
    const pl = N(3, i => { const o = plane(PC[i]); s.add(o); return o; }), hose = N(2, () => { const m = rod([0, 0, 0], [0, 1, 0], .03, '#ffffff!', 6); s.add(m); return m; }), drops = N(8, () => { const m = S(.075, '#ffd45e!', 0, 0, 0, 1); s.add(m); return m; });
    // ---- when things happen
    const X = s.my = { d0: w(2, 'gets') - .15, d1: w(2, 'world'), isl: w(2, 'island') - .1, two: w(3) - .1, give: [w(3, 'pass'), w(3, 'air')], want: w(4, 'one'), go: w(7) - .05 };
    X.k = [[w(7, 'fills'), w(7, 'fills') + .9], [w(8, 'fills'), w(8, 'fills') + .8], [w(10, 'meet'), w(10, 'meet') + .5], [w(10, 'share'), w(10, 'share') + .7]];
    const Tm = track([[w(7, 'take'), 0], [X.k[0][0] - .05, .125, lin], [X.k[0][1], .125], [w(8, 'quarter'), .235, lin], [X.k[1][0] - .05, .25, lin], [X.k[1][1], .25], [w(9), .34, lin], [w(9, 'full'), .46, lin], [w(9, 'round'), .68, lin], [w(10, 'out'), .7, lin], [X.k[2][0] - .05, .75, lin], [X.k[2][1], .75], [X.k[3][0] - .05, .875, lin], [X.k[3][1], .875], [w(10, 'home') + .25, 1, lin]]);
    X.one = w(11) - .1; X.g1 = [w(11, '1') - .1, w(11, '1') + .7]; const T2 = track([[X.one, 0], [X.g1[0] - .05, 1 / 6, lin], [X.g1[1], 1 / 6], [w(11, 'gap') - .1, 2 / 3, lin]]); X.gapT = w(11, 'gap') - .1; X.end = w(12) - .15;
    s.fly = t => {
      const P = (p, f, dir = 1, vis = 1) => ({ p, f: cl(f), dir, vis }); let tr = null, o;
      if (t < X.two) { const d = .5 * cl((t - X.d0) / (X.d1 - X.d0)), back_ = t > X.isl; o = [P(back_ ? 0 : d, back_ ? 1 : 1 - 2 * d), P(0, 1, 1, 0), P(0, 1, 1, 0)]; }
      else if (t < X.want - .2) { const u = (t - X.two) * .035 - .02, q = cl((t - X.give[0]) / (X.give[1] - X.give[0] + .3)); o = [P(u, .5 + .25 * q), P(u, .75 - .25 * q), P(0, 1, 1, 0)]; if (q > 0 && q < 1) tr = [[1, 0]]; }
      else if (t < X.go) { o = [P(0, 1), P(0, 1, 1, 0), P(0, 1, 1, 0)]; }
      else if (t < X.one) { const T_ = Tm(t), K = X.k.map(([a, b]) => cl((t - a) / (b - a))); K.forEach((q, i) => { if (q > 0 && q < 1) tr = [[[1, 0], [1, 2]], [[2, 0]], [[1, 0]], [[2, 0], [2, 1]]][i]; });
        const A = T_ <= .125 ? 1 - 2 * T_ + .25 * K[0] : T_ <= .25 ? 1 - 2 * (T_ - .125) + .25 * K[1] : T_ <= .75 ? 1 - 2 * (T_ - .25) + .25 * K[2] : T_ <= .875 ? .25 - 2 * (T_ - .75) + .25 * K[3] : .25 - 2 * (T_ - .875);
        const c = T_ < .125 || (T_ === .125 && K[0] === 0) ? P(T_, 1 - 2 * T_) : T_ <= .125 ? P(T_, .75 - .5 * K[0]) : T_ < .25 ? P(.25 - T_, .25 - 2 * (T_ - .125), -1) : T_ < .5 ? P(0, (T_ - .25) / .08) : T_ < .75 || (T_ === .75 && K[2] === 0) ? P(.5 - T_, 1 - 2 * (T_ - .5), -1) : T_ <= .75 ? P(-.25, .5 - .25 * K[2]) : T_ <= .875 ? P(T_ - 1, .25 - 2 * (T_ - .75) + .25 * K[3]) : P(T_ - 1, .25 - 2 * (T_ - .875));
        const b = T_ <= .125 ? P(T_, 1 - 2 * T_ + .25 * K[0]) : T_ < .25 ? P(T_, 1 - 2 * (T_ - .125)) : T_ <= .25 ? P(T_, .75 - .25 * K[1]) : T_ < .5 ? P(.5 - T_, .5 - 2 * (T_ - .25), -1) : T_ < .75 ? P(0, (T_ - .5) / .08) : T_ < .875 || (T_ === .875 && K[3] === 0) ? P(.75 - T_, 1 - 2 * (T_ - .75), -1) : T_ <= .875 ? P(-.125, .75 - .5 * K[3]) : P(T_ - 1, .25 - 2 * (T_ - .875));
        o = [P(T_, A), c, b]; }
      else if (t < X.end) { const T_ = T2(t), q = cl((t - X.g1[0]) / (X.g1[1] - X.g1[0])); if (q > 0 && q < 1) tr = [[1, 0]]; const A = T_ <= 1 / 6 ? 1 - 2 * T_ + q / 3 : 1 - 2 * (T_ - 1 / 6); let h; if (T_ < 1 / 6 || q === 0) h = P(T_, 1 - 2 * T_); else if (q < 1) h = P(1 / 6, 2 / 3 - q / 3); else if (T_ < 1 / 3) h = P(1 / 3 - T_, 1 / 3 - 2 * (T_ - 1 / 6), -1); else h = P(-(T_ - 1 / 3) * .5, 1 - (T_ - 1 / 3), -1); if (T_ >= 2 / 3 - .001) h = P(-1 / 6, 2 / 3, -1); o = [P(T_, A), h, P(0, 1, 1, 0)]; }
      else o = [P(0, 1), P(0, 1), P(0, 1)];
      return { o, tr };
    };
    s.where = (i, t) => pt(s.fly(t).o[i].p, t >= X.two && t < X.want - .2 ? (i ? 2.95 : 2.2) : RAD[i]);
    s.sfx.push({ n: 'engine', t: X.d0, g: .25 }, { n: 'ding', t: X.isl, g: .25 }, { n: 'engine', t: X.go + .4, g: .3 }, ...X.k.map(([a]) => ({ n: 'slideup', t: a, g: .3 })), { n: 'slideup', t: X.give[0], g: .3 }, { n: 'slideup', t: X.g1[0], g: .3 }, { n: 'wrong', t: X.gapT + .1, g: .35 }, { n: 'ding', t: X.end + .3, g: .3 });
    const nuts = G(poly([[-.09, 0], [.09, 0], [.11, .24], [-.11, .24]], .06, '#e4f1ff'), texq(.17, .1, (g, W, H) => { g.fillStyle = '#d6484a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = `${H * .6}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NUTS', W / 2, H * .55); }, 0, .12, .034, 0, { glow: 1, res: 600 }), S(.035, '#d8a45c', -.03, .27, 0, 1), S(.035, '#d8a45c', .04, .26, 0, 1)); s.prop('nuts', nuts, [0, -.06, .06, 0, 0, 0]);
    // his seat, with the window
    const seat = G(R(1.15, 1.75, .18, '#1f62c4', 0, 0, 0, .25), R(.7, .42, .22, '#e4f1ff', 0, 1.38, .02, .12), frame(-.575, 0, -.09, .575, 1.75, .09, .018)); s.add(seat);
    const sg = hang(PL('D. E. SHAW', 'Round the world #257'));
    const top = (az, el = 56, h = 15.6, at = [0, 0, 0]) => ({ at, az, el, h, fov: 20 });
    orbit(s, [front(s, sg, [0, 0, 0], 3.6, 6), [{ t: 1.05 }, top(-14, 42, 12.6), 1.7], ['3+-.3', top(-6, 50, 11.6, [0, 0, 1.2]), 1.1], ['4+-.3', top(8, 56, 13.6), 1.2], ['7+-.3', top(-10), 1.4], ['8', top(10), 3], ['9', top(0, 58), 2], ['10@out', top(-8), 2], ['11+-.3', top(8, 58), 1.5], ['12', top(0, 54), 1.2], [{ t: s.u[s.u.length - 2].s - .5 }, top(0, 50, 16, [1.9, 0, 0]), .9]], .2);
    const own = guest(s, 'p', { from: 'right', x: 770, y: 660, h: 236, roll: -.02 });
    return t => { const q = s.fly(t), st = own(t); seat.visible = t >= s.gst; if (seat.visible) place(s, t, seat, { x: 770 + 760 * (1 - st), y: 745, h: 236, up: 1.0, near: .6 });
      const at = q.o.map((_, i) => s.where(i, t)); pl.forEach((o, i) => { const a = q.o[i]; o.visible = a.vis > 0; o.position.set(...at[i]); const th = a.p * TAU; o.rotation.y = th + (a.dir > 0 ? PI / 2 : -PI / 2); o.scale.setScalar(1.38 * (i && t >= X.go - .1 && t < X.go + .5 ? pop((t - X.go + .1) / .4) : 1)); });
      hose.forEach((m, j) => { const e = q.tr && q.tr[j]; m.visible = !!e; if (e) setRod(m, at[e[0]], at[e[1]]); }); drops.forEach((m, j) => { const e = q.tr && q.tr[j >> 2]; m.visible = !!e; if (e) { const u = ((t * 1.8 + (j % 4) / 4) % 1); m.position.set(...at[e[0]].map((v, a) => lerp(v, at[e[1]][a], u) + (a === 1 ? .04 : 0))); } });
      const ring = t >= X.end ? eio((t - X.end) / 1) : t >= X.one ? 0 : t >= X.go ? cl(Tm(t)) : t >= X.want - .2 ? eio((t - X.want) / 1.4) * (1 - cl((t - M.s) / .5)) : 0; full.forEach((m, i) => m.visible = i < ring * 96 - .5); const gq = cl((t - X.gapT) / .5) * (t < X.end ? 1 : 0); gap.forEach((m, i) => m.visible = i < gq * 20); };
  },
  draw(k) {
    const { g, t, s, on, P } = k, X = s.my; if (t < s.u[1].s) return; const q = s.fly(t);
    // the three tanks
    const show = [1, cl((t - X.two) / .3) * (t < X.want - .2 || t >= X.go ? 1 : 0), cl((t - X.go) / .3) * (t >= X.one && t < X.end ? 0 : 1)];
    show.forEach((a, i) => { if (a <= 0) return; const x = 195 + i * 345, y = lerp(350, 345, s.pin(t)), f = q.o[i].f, a0 = a * cl((t - s.u[1].s) / .3); g.save(); g.globalAlpha *= a0; g.fillStyle = '#0a2f68'; g.fillRect(x - 158, y - 52, 316, 116); g.strokeStyle = k.C(PK[i]); g.lineWidth = 4; g.strokeRect(x - 158, y - 52, 316, 116);
      const bw = 190, bx = x - 146; g.fillStyle = '#123f86'; g.fillRect(bx, y + 6, bw, 42); g.fillStyle = k.C(PK[i]); g.fillRect(bx, y + 6, bw * f, 42); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.strokeRect(bx, y + 6, bw, 42); for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(bx + bw * j / 4, y + 6); g.lineTo(bx + bw * j / 4, y + 20); g.stroke(); } g.restore();
      txt(k, PN[i], x, y - 24, 42, PK[i], a0); txt(k, t < X.one && /\/3/.test(nice(f)) ? '' : nice(f), x + 102, y + 29, 46, f < .01 ? 'r' : 'w', a0); });
    if (t < s.gst) {
      // where on the way round
      const lab = (p, str, a, r = 3.1) => { if (a > 0) k.tag(str, [r * sin(p * TAU), 0, r * cos(p * TAU)], 'w', { z: 48, a, k: 1 }); };
      lab(.5, 'half way', cl((t - X.d1 + .3) / .3) * (t < X.two ? 1 : 0), 2.75); lab(0, 'island', cl((t - X.isl) / .3) * (t < X.go ? 1 : 0), 2.75);
      const after = a => cl((t - a) / .3) * (t < X.one ? 1 : 0); lab(.125, '1/8', after(X.k[0][0] - .3), 3.15); lab(.25, '1/4', after(X.k[1][0] - .3), 3.1); lab(.75, '3/4', after(s.wt(9, 'quarters')), 3.05); lab(.875, '7/8', after(X.k[3][0] - .3), 3.15);
      if (t >= X.one && t < X.end) { lab(1 / 6, '1/6', cl((t - X.g1[0]) / .3), 3.15); lab(2 / 3, '2/3', cl((t - X.gapT) / .3), 3.1); lab(5 / 6, '5/6', cl((t - X.gapT) / .3), 3.1); k.tag('no fuel here', [2.35 * sin(.75 * TAU), 0, 2.35 * cos(.75 * TAU)], 'r', { k: cl((t - X.gapT - .2) / .3), z: 50, dx: 120, dy: -85 }); }
      if (t >= X.two && t < X.want - .2) k.tag('fuel', s.where(0, t), 'w', { k: cl((t - X.give[0]) / .3), z: 46, dy: -95 });
    }
  } });

// ------------------------------------------------------------------ 24 · cameras in the gallery. Two rooms of 12 walls: a twisty one and a comb
const room = (P, tri, col, mid) => ({ P: P.map(([x, y]) => [x - mid[0], mid[1] - y]), tri, col });
const ROOMS = [room([[.4, -.2], [2.5, 1.5], [4.6, .2], [6.7, .1], [5.6, 2.8], [7.5, 5.3], [4.9, 4.8], [4, 6.3], [3.2, 4], [.6, 6.7], [1, 3], [.3, 1.9]], [[11, 0, 1], [1, 10, 11], [1, 8, 10], [8, 9, 10], [1, 4, 8], [1, 2, 4], [2, 3, 4], [4, 6, 8], [6, 7, 8], [4, 5, 6]], [2, 1, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0], [3.9, 3.25]),
  room([[0, 0], [7.2, 0], [6.75, 3.8], [5.8, 1], [5.3, 1], [4.7, 3.8], [4, 1], [3.5, 1], [2.5, 3.8], [2.2, 1], [1.7, 1], [.45, 3.8]], [[1, 2, 3], [0, 1, 3], [0, 3, 4], [4, 5, 6], [0, 4, 6], [0, 6, 7], [7, 8, 9], [0, 7, 9], [0, 9, 10], [0, 10, 11]], [1, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 2], [3.6, 1.9])];
const CC = ['#ffd45e!', '#ff9a8f!', '#8df5bd!'], CK = ['g', 'r', 'n'];
// a point just inside corner i
const inward = (rm, i, d = .09) => { const P = rm.P, a = P[(i + 11) % 12], b = P[i], c = P[(i + 1) % 12], u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v); let n = [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv]; const ln = Math.hypot(...n) || 1; n = [n[0] / ln, n[1] / ln]; const inside = q => { let r = false; for (let j = 0; j < 12; j++) { const e = P[j], f = P[(j + 1) % 12]; if ((e[1] > q[1]) !== (f[1] > q[1]) && q[0] < (f[0] - e[0]) * (q[1] - e[1]) / (f[1] - e[1]) + e[0]) r = !r; } return r; }; const q = [b[0] + n[0] * d, b[1] + n[1] * d]; return inside(q) ? q : [b[0] - n[0] * d, b[1] - n[1] * d]; };
// what can be seen from a point: throw rays at the walls
const sight = (rm, o, a0 = 0, a1 = TAU) => { const P = rm.P, angs = []; for (let i = 0; i <= 120; i++) angs.push(a0 + (a1 - a0) * i / 120); for (const p of P) { let a = Math.atan2(p[1] - o[1], p[0] - o[0]); while (a < a0) a += TAU; for (const e of [-.0008, .0008]) if (a + e <= a1 && a + e >= a0) angs.push(a + e); } angs.sort((a, b) => a - b);
  return angs.map(a => { const d = [cos(a), sin(a)]; let best = 20; for (let j = 0; j < 12; j++) { const p = P[j], q = P[(j + 1) % 12], ex = q[0] - p[0], ey = q[1] - p[1], den = d[0] * ey - d[1] * ex; if (abs(den) < 1e-9) continue; const u = ((p[0] - o[0]) * ey - (p[1] - o[1]) * ex) / den, v = ((p[0] - o[0]) * d[1] - (p[1] - o[1]) * d[0]) / den; if (u > 1e-4 && v >= -1e-6 && v <= 1 + 1e-6 && u < best) best = u; } return [o[0] + d[0] * best, o[1] + d[1] * best]; }); };
const cctv = c => { const head = G(B(.3, .2, .24, '#e4f1ff', .06, 0, 0), C(.075, .075, .12, '#0a2f68!', 0, 0, 0, 12).rz(-PI / 2).at(.2, .1, 0), S(.035, c, -.02, .24, 0, 1), frame(-.09, 0, -.12, .21, .2, .12, .012, '#0a2f68!')); const g = G(C(.03, .03, .34, LN, 0, .4, 0, 6), head.at(0, .72, 0), S(.13, c, 0, 1.06, 0, 2)); g.head = head; return g; };
F.QQ24 = lesson({
  skin: SKIN, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'night', look: LOOK, music: 'spy*.55', cy: [820, 910, 625], y0: 992,
  facts: [['2@12', 'walls', '12', 'g'], ['3@all', 'camera', 'turns all round', 'b'], ['3@through', 'through walls', 'no', 'r']],
  cast: { g: ['s4 h:buzz/black t:shirt/navy l:char f:black hat:police/navy mo:black nomark', 0, -30, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'g:sleep+limp', 13: 'g:sleep+limp' },
  work: [['6@triangles', 'cut it into {b|triangles}'], ['7@3', 'corners: {g|3} colours in every one'], ['8@one', 'camera on each corner of one colour'], ['9@4', '12 ÷ 3 = {g|4} at most']], answer: ['11@4', '4 cameras'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    s.add(texq(30, 30, (g, W, H) => { g.fillStyle = '#0a2c66'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(160,210,255,.12)'; g.lineWidth = 2; for (let i = 0; i <= 30; i++) { g.beginPath(); g.moveTo(i * W / 30, 0); g.lineTo(i * W / 30, H); g.moveTo(0, i * H / 30); g.lineTo(W, i * H / 30); g.stroke(); } }, 0, -.12, 0, 0, { glow: 1, res: 40 }).rx(-PI / 2));
    const r0 = rng('art24'), R_ = ROOMS.map(rm => { const floor = G(...rm.tri.map(t_ => poly(t_.map(i => [rm.P[i][0], -rm.P[i][1]]), .08, '#17509f!').rx(-PI / 2).at(0, -.05, 0))); s.add(floor);
      const walls = N(12, i => { const a = rm.P[i], b = rm.P[(i + 1) % 12], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), m = G(box(L, .42, .09, '#2f74d0', 0, 0, 0, .016, '#ffffff!'), ...(L > 1.3 ? [-1, 1].map(q => G(B(.46, .24, .02, ['#ffd45e', '#e4f1ff', '#8df5bd'][(r0() * 3) | 0], 0, .09, 0), frame(-.23, .09, -.01, .23, .33, .01, .012, '#0a2f68!')).at((r0() - .5) * .3, 0, q * .06)) : [])); m.position.set((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2); m.rotation.y = Math.atan2(-dz, dx); s.add(m); return m; });
      return { floor, walls }; });
    const cams = N(4, i => { const c = cctv(CC[0]); s.add(c); return c; });
    // the desk of screens the guard sleeps at
    const scr = x => G(B(.66, .48, .08, '#0a1d46', 0, .08, 0), texq(.58, .4, (g, W, H) => { g.fillStyle = '#2a6fd8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#eaf6ff'; g.lineWidth = W * .025; const P = ROOMS[1].P; g.beginPath(); P.forEach((p, i) => { const X_ = W / 2 + p[0] * W * .11, Y = H * .55 + p[1] * H * .2; i ? g.lineTo(X_, Y) : g.moveTo(X_, Y); }); g.closePath(); g.stroke(); g.fillStyle = '#ff6a60'; g.beginPath(); g.arc(W * .1, H * .13, H * .06, 0, TAU); g.fill(); }, 0, .32, .045, 0, { glow: 1, res: 400 }), frame(-.33, .08, -.04, .33, .56, .045, .013), B(.1, .1, .08, '#8ba3cf', 0, 0, 0)).at(x, .16, 0);
    const desk = G(box(2.5, .16, .5, '#1f62c4', 0, 0, 0, .018), scr(-.82), scr(.82), box(.5, .12, .3, '#e4f1ff', -.05, .16, .05, .012, '#0a2f68!')); s.add(desk);
    const X = s.my = { up: w(2, 'gallery') - .15, any: [w(2, 'any'), w(2, 'like') + .25], turn: [w(3, 'turn') - .25, w(3, 'but') + .1], cut: N(9, i => w(6, 'Cut') + i * .14), one: w(6, 'camera') - .05, col: w(7, 'colour') - .1, pick: w(8, 'Pick'), put: N(4, i => w(8, 'put') + i * .16), every: w(8, 'Now') - .05, cnt: w(9, 'colours') - .1, four: w(9, '4'), comb: w(10) - .15, lone: [w(10, 'no') - .1, w(10, '2') - .2], two: w(10, '2') - .1, all: N(4, i => w(11) - .1 + i * .22) };
    s.sfx.push(...N(6, i => ({ n: 'thud', t: X.up + i * .12, g: .15 })), ...X.cut.map(t => ({ n: 'swish', t, g: .1 })), ...X.put.map(t => ({ n: 'click', t: t + .2, g: .4 })), ...X.all.map(t => ({ n: 'click', t: t + .2, g: .4 })), { n: 'whoosh', t: X.comb, g: .3 }, { n: 'wrong', t: X.two + .2, g: .3 }, { n: 'pop', t: X.col, g: .3 }, { n: 'slide', t: X.turn[0], g: .2 });
    s.which = t => t >= X.comb ? 1 : t >= X.any[0] && t < X.any[1] ? 1 : 0;
    const v = (az, el = 60, h = 16.4, at = [0, 0, 0]) => ({ at, az, el, h, fov: 20 });
    const sg = G(PL('HUDSON RIVER TRADING', 'Cameras in the gallery #24', { fz: .074, lw: .9 }), ...[-1.3, 1.3].map(x => G(C(.05, .05, .9, LN, x, -1.72, 0, 8), C(.2, .24, .1, '#8ba3cf', x, -1.72, 0, 14))));
    orbit(s, [front(s, sg, [0, 1.65, 0], 5, 8), [{ t: 1.05 }, v(-24, 48, 16), 1.9], ['3+-.2', v(-8, 56, 16), 1.4], ['4+-.4', v(10, 60, 16.6), 1.4], ['6+-.6', v(-7, 62, 18.4, [0, 0, .25]), 1.6], ['8', v(8, 62, 18.4, [0, 0, .25]), 3], ['9', v(0, 64, 23, [0, 0, -1.05]), 1.4], ['10+-.1', v(-10, 58, 14.6, [0, 0, -.5]), 1.2], ['11', v(8, 60, 14.8, [0, 0, -.5]), 2.4], [{ t: s.u[s.u.length - 2].s - .5 }, v(0, 56, 18, [2.6, 0, -.2]), .9]], .2);
    const own = guest(s, 'g', { from: 'right', x: 765, y: 650, h: 240, roll: .2, sfx: 'swoop' });
    s.camsAt = t => { const out = []; const add = (r, i, c, t0) => out.push({ r, i, c, t0 }); if (t >= X.turn[0] - .4 && t < M.q) add(0, 11, 1, X.turn[0] - .4); if (t >= X.one && t < X.pick) add(0, 4, 0, X.one); if (t >= X.put[0] && t < X.comb) [2, 5, 8, 11].forEach((i, j) => add(0, i, 0, X.put[j])); if (t >= X.lone[0] && t < X.all[0]) add(1, t < X.two + 9 ? 4 : 4, 0, X.lone[0]); if (t >= X.all[0]) [1, 4, 7, 10].forEach((i, j) => add(1, i, 0, X.all[j])); return out; };
    return t => { const st = own(t); desk.visible = t >= s.gst; if (desk.visible) place(s, t, desk, { x: 740 + 760 * (1 - st), y: 870, h: 225, up: .3, near: .47 });
      const r = s.which(t); R_.forEach((o, j) => { o.floor.visible = j === r && t >= X.up - .1; o.walls.forEach((m, i) => { const q = j === 0 && t < X.any[0] ? cl((t - X.up - i * .09) / .3) : 1; m.visible = j === r && q > 0; m.scale.y = pop(q); }); });
      const L = s.camsAt(t); cams.forEach((c, j) => { const a = L[j]; c.visible = !!a && a.r === r; if (!c.visible) return; const rm = ROOMS[a.r], p = inward(rm, a.i, .25), e = cl((t - a.t0) / .3); c.position.set(p[0], 1.6 * (1 - eo(e)), p[1]); c.scale.setScalar(.95); const aim = rm.tri.filter(q => q.includes(a.i)).flat().reduce((m, i, _, A) => [m[0] + rm.P[i][0] / A.length, m[1] + rm.P[i][1] / A.length], [0, 0]); c.head.rotation.y = a.t0 === X.turn[0] - .4 ? -s.sweep(t) : -Math.atan2(aim[1] - p[1], aim[0] - p[0]); }); };
  },
  draw(k) {
    const { g, t, s, P } = k, X = s.my, M = s.M; if (t < s.u[1].s || t >= s.gst + .35) return; const r = s.which(t), rm = ROOMS[r];
    const F3 = (p, y = .03) => P([p[0], y, p[1]]).slice(0, 2), fill = (pts, c, a) => k.pts(pts.map(p => F3(p)), c, 0, { close: 1, fill: c, a, casing: null });
    const sweep = s.sweep || (s.sweep = t => TAU * eio((t - X.turn[0]) / (X.turn[1] - X.turn[0])) - 1);
    const tri = (i, c, a) => fill(rm.tri[i].map(j => rm.P[j]), c, a), edges = () => { for (let i = 0; i < 12; i++) k.seg(...F3(rm.P[i], .42), ...F3(rm.P[(i + 1) % 12], .42), 'w', 4, { casing: null }); };
    const cone = (i, c, a) => { const o = inward(rm, i, .06); fill([o, ...sight(rm, o)], c, a); };
    // one camera turning right round
    if (r === 0 && t >= X.turn[0] && t < M.q) { const o = inward(rm, 11, .25), a1 = sweep(t); if (a1 > -1 + .02) fill([o, ...sight(rm, o, -1, a1)], 'g', .5); const hid = [rm.P[5][0] - .7, rm.P[5][1] + .25], e = cl((t - s.wt(3, "can't")) / .3); if (e > 0) { k.seg(...F3(o, .5), ...F3(hid), 'r', 7, { dash: [18, 14], a: e }); k.cross(...F3(hid), 40, 'r', e, 12); } }
    // any shape, then the 12 walls counted
    if (r === 0 && t < s.wt(3)) for (let i = 0; i < 12; i++) { const e = cl((t - s.wt(2, '12') - i * .045) / .25); if (e > 0 && (t < X.any[0])) { const a = rm.P[i], b = rm.P[(i + 1) % 12]; k.disc(String(i + 1), ...F3([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], .5), 30, 'w', { k: e }); } }
    if (t >= M.q && t < M.s + .2) k.tag('?', [0, .4, 0], 'g', { k: cl((t - M.q) / .3), z: 130, a: 1 - cl((t - M.s) / .2) });
    if (t < X.cut[0]) return;
    // cut into triangles
    if (r === 0) {
      if (t >= X.one && t < X.col) { rm.tri.forEach((q, i) => { if (q.includes(4)) tri(i, 'g', .6 * cl((t - X.one - .3) / .4)); }); }
      if (t >= X.every && t < X.cnt) [2, 5, 8, 11].forEach((c, j) => rm.tri.forEach((q, i) => { if (q.includes(c)) tri(i, 'g', .45 * cl((t - X.every - j * .25) / .3)); }));
      const diag = []; rm.tri.forEach(q => { for (let j = 0; j < 3; j++) { const a = q[j], b = q[(j + 1) % 3], d = abs(a - b); if (d !== 1 && d !== 11 && !diag.some(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a))) diag.push([a, b]); } });
      diag.forEach(([a, b], i) => { const e = cl((t - X.cut[i]) / .25); if (e > 0) k.line([rm.P[a][0], .04, rm.P[a][1]], [rm.P[b][0], .04, rm.P[b][1]], 'w', 6, { k: e, dash: [20, 12], casing: null }); });
    } else {
      if (t >= X.lone[0] && t < X.all[0]) { const e = cl((t - X.lone[0] - .25) / .4); cone(4, 'g', .55 * e); }
      [1, 4, 7, 10].forEach((c, j) => { const e = cl((t - X.all[j] - .2) / .3); if (e > 0) cone(c, ['g', 'b', 'n', 'p'][j], .5 * e); });
      if (t >= X.two && t < X.all[0]) [5, 8, 11, 2].forEach((i, j) => { const m = [0, 1].map(a => (rm.P[i - 1][a] + rm.P[i][a] + rm.P[(i + 1) % 12][a]) / 3), q = cl((t - X.two - j * .15) / .3); if (!q) return; if (i === 5) k.tick(...F3(m), 40, 'n', q, 14); else k.cross(...F3(m), 40, 'r', q, 13); });
    }
    edges();
    // three colours on the corners
    const order = []; rm.tri.forEach(q => q.forEach(i => { if (!order.includes(i)) order.push(i); }));
    if (r === 0 && t >= X.col) order.forEach((i, n) => { const e = cl((t - X.col - n * .15) / .25); if (e <= 0) return; const c = rm.col[i], picked = t >= X.pick && c !== 0 ? .28 : 1; k.disc(String(c + 1), ...F3(rm.P[i], .45), c === 0 && t >= X.pick && t < X.cnt ? 40 : 33, CK[c], { k: e, a: t >= X.cnt ? 1 : picked }); });
    // how often each colour is used
    if (r === 0 && t >= X.cnt) [0, 1, 2].forEach(c => { const e = cl((t - X.cnt - c * .2) / .3), x = 300 + c * 240; k.disc(String(c + 1), x - 55, 345, 36, CK[c], { k: e }); txt(k, '× 4', x + 35, 345, c === 0 && t >= X.four ? 66 : 54, CK[c], e); });
    if (r === 1) { if (t >= X.all[0]) [1, 4, 7, 10].forEach((i, j) => k.disc(String(j + 1), ...F3(rm.P[i], 1.55), 34, 'g', { k: cl((t - X.all[j] - .25) / .25) })); txt(k, 'a room that needs 4', 540, 365, 54, 'w', cl((t - s.wt(10, 'need')) / .3)); }
  } });

// ------------------------------------------------------------------ 48 · bumps and pi. Heavy 100, light 1, run for real
const TH = Math.atan(1 / 10);
const SIM = (() => { let q1 = 1.1, q2 = 2.5, u = 0, v = -1, T_ = 0; const ev = [{ T: 0, q1, q2, u, v }]; for (let n = 0; n < 60; n++) { const tb = u > v ? (q2 - q1) / (u - v) : Infinity, tw = u < 0 ? -q1 / u : Infinity, d = Math.min(tb, tw); if (!isFinite(d)) break; q1 += u * d; q2 += v * d; T_ += d; if (tb < tw) [u, v] = [(-99 * u + 200 * v) / 101, (2 * u + 99 * v) / 101]; else u = -u; ev.push({ T: T_, q1, q2, u, v, wall: tw < tb }); } return ev; })();
const at48 = T_ => { let i = 0; while (i < SIM.length - 1 && SIM[i + 1].T <= T_) i++; const e = SIM[i], d = T_ - e.T; return [e.q1 + e.u * d, e.q2 + e.v * d, i]; };
const RD = 1.75, CY = 3.15, WX = -3.35, WL = .62, WH_ = 1.25, U_ = .72;
// where the dot sits after n bumps: the heavy speed times 10 across, the light speed up
const phi = n => { const e = SIM[n]; return Math.atan2(e.u, 10 * e.v); };
const dotAt = a => [RD * cos(a), CY + RD * sin(a), .12];
F.QQ48 = lesson({
  skin: SKIN, n: 15, ask: 4, feats: ['Quant puzzles', 'Mental maths', 'Interview questions'], mood: 'night', look: LOOK, music: 'lofi*.55', cy: [820, 910, 625], y0: 992,
  facts: [['3@100', 'weight', '100 : 1', 'g'], ['3@perfectly', 'bounce', 'perfect', 'b'], ['3@nothing', 'drag', 'none', 'n']],
  work: [['8@slope', 'a bump = a jump of the dot'], ['9@same', 'every jump: the same bit of edge'], ['10@fifth', 'one bit ≈ radius ÷ 5'], ['10@31', '6.28 ÷ 0.2: room for {g|31}']], answer: ['13@31', '31 bumps'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M;
    // the track and the wall
    s.add(box(7.4, .22, 1.5, '#12479a', .15, -.22, 0), box(.32, 1.9, 1.5, '#1f62c4', WX - .16, 0, 0, .02), ...N(7, i => edge([WX - .31, i * .27, .76], [WX - .01, i * .27 + .28, .76], .012)), ...N(24, i => edge([WX + .1 + i * .29, .004, -.75], [WX + .1 + i * .29, .004, .75], .006, '#4f86d0!')));
    const face = str => texq(1.15, 1.15, (g, W, H) => { g.fillStyle = '#2a6fd8'; g.fillRect(0, 0, W, H); g.strokeStyle = '#eaf6ff'; g.lineWidth = W * .03; g.strokeRect(W * .08, H * .08, W * .84, H * .84); g.fillStyle = '#ffffff'; g.font = `${W * (str.length > 3 ? .24 : .38)}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, W / 2, H / 2); }, 0, WH_ / 2, .63, 0, { glow: 1, res: 320 });
    const heavy = G(box(WH_, WH_, 1.25, '#2a6fd8', 0, 0, 0, .022, '#ffffff!')), f100 = face('100'), f10k = face('10,000'); heavy.add(f100, f10k); s.add(heavy);
    // the light one has a face
    const eyes = [-1, 1].map(q => G(S(.105, '#ffffff!', 0, 0, 0, 2), S(.05, '#0a2f68!', 0, 0, .085, 1)).at(q * .13, .4, .34)), lip = S(.1, '#0a2f68!', 0, .17, .31, 2), lid = [-1, 1].map(q => B(.22, .05, .03, '#0a2f68!', 0, 0, 0).at(q * .13, .47, .46)), one = texq(.4, .3, (g, W, H) => { g.fillStyle = '#0a2f68'; g.font = `${H * .95}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', W / 2, H * .55); }, 0, .72, 0, 0, { cut: true, glow: 1, res: 300 });
    const light = G(box(WL, WL, .62, '#ffd45e!', 0, 0, 0, .022, '#0a2f68!'), ...eyes, lip, ...lid, texq(.42, .3, (g, W, H) => { g.fillStyle = '#0a2f68'; g.font = `${H * .95}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', W / 2, H * .55); }, 0, WL + .002, 0, 0, { cut: true, glow: 1, res: 300 }).rx(-PI / 2)); s.add(light);
    const spark = N(6, () => { const m = rod([0, 0, 0], [0, 1, 0], .025, '#ffffff!', 5); s.add(m); return m; });
    // the circle, on a stand
    const dial = G(C(RD + .14, RD + .14, .14, '#0d3a80!', 0, 0, 0, 64).rx(PI / 2).at(0, CY, -.22), T(RD, .03, LN, 0, CY, .02, 96), T(RD + .16, .014, '#a9d3f5!', 0, CY, -.08, 96)); s.add(dial); const axX = rod([0, 0, 0], [0, 1, 0], .016, '#9fd0ff!', 5), axY = rod([0, 0, 0], [0, 1, 0], .016, '#9fd0ff!', 5); s.add(axX, axY);
    const arcs = N(31, i => { const n = i + 1, a = phi(n), b = a - Math.sign(a) * 2 * TH, lo = PI * 0 + Math.min(a, b); const m = T(RD, .085, ((i >> 1) % 2) ? '#ffffff!' : '#ffd45e!', 0, CY, .06, 6, {}, 2 * TH * .84).rz(lo + 2 * TH * .08); s.add(m); return m; });
    const many = N(314, i => { const a = PI + i * TAU / 314.16, m = rod([RD * .95 * cos(a), CY + RD * .95 * sin(a), .1], [RD * 1.07 * cos(a), CY + RD * 1.07 * sin(a), .1], .007, i % 10 ? '#8fe3ff!' : '#ffffff!', 4); s.add(m); return m; });
    const dot = S(.14, '#ff6a60!', 0, 0, 0, 2); s.add(dot);
    // ---- when each bump happens (tb) and when the dot moves for it (td)
    const tb = [0], td = [0], dur = [0]; const put = (n, t, d = t, q = .35) => { tb[n] = t; td[n] = d; dur[n] = q; };
    put(1, w(8, 'hit'), w(8, 'jumps'), .7); put(2, w(8, 'turns'), w(8, 'straight'), .7); put(3, w(9, 'zigzags')); put(4, w(9, 'zigzags') + .5);
    const a9 = tb[4] + .5, b9 = Math.max(a9 + 1.2, w(9, 'slope') - .1); for (let n = 5; n <= 31; n++) { const t = lerp(a9, b9, (n - 5) / 26); put(n, t, t, (b9 - a9) / 26); }
    const X = s.my = { tb, td, dur, b9, p: [w(2, 'slides') - .2, w(3, 'bouncy') - .1, w(3, 'slows') + .5], plot: s.u[5].s + .1, ax: w(6, 'heavy'), ay: w(6, 'light'), dot: w(6, 'dot'), ring: w(7, 'leave'), ringE: w(7, 'circle') + .35, big: w(12, 'Make') - .1, n314: w(12, '314'), back: w(13) - .15, away: s.u[10].s };
    // before the question: a look at the first few bumps, then back to the start
    const Sim = t => { if (t < M.q - .1) { return track([[X.p[0], 0], [X.p[1], SIM[1].T, lin], [w(3, 'slows'), SIM[2].T + .15, lin], [X.p[2] + 1.3, SIM[3].T, lin]])(t); } if (t < tb[1] - 1.2) return 0; let n = 0; while (n < 31 && tb[n + 1] <= t) n++; if (n === 0) return SIM[1].T * cl((t - tb[1] + 1.2) / 1.2); if (n < 31) return lerp(SIM[n].T, SIM[n + 1].T, cl((t - tb[n]) / (tb[n + 1] - tb[n]))); return SIM[31].T + (t - tb[31]) * .35; };
    s.count = t => { let n = 0; while (n < 31 && tb[n + 1] <= t) n++; return n; }; s.dots = t => { let n = 0; while (n < 31 && td[n + 1] <= t) n++; return n; };
    s.sfx.push(...tb.slice(1).map((t, i) => ({ n: 'click', t, g: i < 6 ? .5 : .22 })), { n: 'thud', t: X.p[1], g: .4 }, { n: 'pop', t: X.dot, g: .5 }, { n: 'whoosh', t: X.ring, g: .3 }, { n: 'ding', t: b9, g: .4 }, { n: 'slideup', t: X.big + .4, g: .3 }, { n: 'ding', t: X.n314, g: .4 });
    const sg = G(PL('JANE STREET', 'Bumps and pi #48'), ...[-1.35, 1.35].map(x => box(.3, .3, .3, '#2a6fd8', x, -1.19, 0, .016)), box(4.4, .1, .6, '#12479a', 0, -1.3, 0));
    const near = { at: [-.1, .8, 0], az: -9, el: 12, h: 14, fov: 24 }, wide = { at: [0, 2.45, 0], az: 9, el: 7, h: 14.8, fov: 18 };
    orbit(s, [front(s, sg, [0, 1.4, 0], 4, 6), [{ t: 1.05 }, near, 1.6], ['3', { ...near, az: 6, h: 13.6 }, 3], ['6+-.7', wide, 1.3], ['8', { ...wide, az: 3, h: 14.6 }, 1.4], ['12', { ...wide, az: -7 }, 1.5], [{ t: s.u[s.u.length - 2].s - .5 }, { at: [-2.35, .4, .2], az: 16, el: 8, h: 6.6, fov: 24 }, .9]], .2);
    s.labA = t => 1 - cl((t - s.u[s.u.length - 2].s + .5) / .3);
    return t => { const end = s.u[s.u.length - 2].s - .5, T_ = Sim(t), [q1, q2] = at48(T_); let xl = WX + q1 * U_, xh = WX + q2 * U_ + WL; if (t >= end) { xl = -2.35; xh = 2.6; } if (t >= X.away && t < end) { const d = 2.3 * cl((t - X.away) / (s.u[10].e - X.away)); xh = -.45 + d; xl = -2.5 + d * .478; } light.position.set(xl + WL / 2, 0, .2); heavy.position.set(Math.min(xh + WH_ / 2, 3.1), 0, 0);
      const big = t >= X.big && t < X.back; f100.visible = !big; f10k.visible = big; heavy.scale.setScalar(big ? 1 + .12 * eio((t - X.big) / .5) : 1);
      const talking = t >= end, m = mouth(s, 'k', t); eyes.forEach((e, i) => e.scale.setScalar(talking ? 1.05 : 1)); lid.forEach((l, i) => { l.visible = talking; l.rotation.z = (i ? -1 : 1) * .2; }); lip.scale.set(1, talking ? .25 + m * 1.1 : .25, .5); light.rotation.z = talking ? .06 * sin(t * 5) : 0; light.scale.setScalar(talking ? 1.5 : 1);
      const ga = eio((t - X.ax) / .7), gb = eio((t - X.ay) / .7), R_ = RD + .3; axX.visible = t >= X.ax; axY.visible = t >= X.ay; setRod(axX, [-R_ * ga, CY, -.04], [R_ * ga + .001, CY, -.04]); setRod(axY, [0, CY - R_ * gb, -.04], [0, CY + R_ * gb + .001, -.04]);
      dial.visible = t >= X.ringE; const n = s.count(t), nd = s.dots(t);
      // which pieces of edge are lit
      const c9 = s.wt(9, 'same'), l10 = s.u[9].s, f5 = s.wt(10, 'fifth'), room = s.wt(10, 'room'), all = s.wt(10, '31');
      const K = Math.round(31 * cl((t - room) / (all - room))), order = X.order ||= N(31, i => i).sort((i, j) => (phi(i + 1) - Math.sign(phi(i + 1)) * TH + TAU) % TAU - (phi(j + 1) - Math.sign(phi(j + 1)) * TH + TAU) % TAU), rank = i => order.indexOf(i);
      arcs.forEach((a, i) => { let on = false; if (!big) { if (t >= room) on = rank(i) < K; else if (t >= f5) on = i === 7; else if (t >= c9 && t < l10) on = i % 2 === 1 && i < 12 && t >= c9 + (i >> 1) * .22; } a.visible = on; });
      const nb = lerp(0, 314, cl((t - X.big - .4) / (X.n314 - X.big - .4))); many.forEach((m_, i) => m_.visible = big && i < nb);
      dot.visible = t >= X.dot && !big; let p = dotAt(phi(nd)), prev = dotAt(phi(Math.max(0, nd - 1))), q = nd ? eio((t - td[nd]) / Math.max(.01, dur[nd])) : 1; const pos = prev.map((v, j) => lerp(v, p[j], q));
      // it can slide round, but never leave
      if (nd === 0 && t > X.ringE) { const a = PI - 1.1 * sin(PI * cl((t - X.ringE) / Math.max(.6, tb[1] - X.ringE - .1))); pos.splice(0, 3, ...dotAt(a)); } dot.position.set(...pos); dot.scale.setScalar(pop((t - X.dot) / .3)); X.pos = pos;
      spark.forEach((m_, i) => { const tt = t >= M.q ? n && tb[n] : null, age = tt ? t - tt : 9; m_.visible = age < .16 && t < X.away; if (m_.visible) { const e = SIM[n], x = e.wall ? WX + .02 : WX + e.q1 * U_ + WL, y = e.wall ? .32 : .5, a = i * TAU / 6 + .3, r0 = .15 + age * 2; setRod(m_, [x + r0 * cos(a), y + r0 * sin(a), .7], [x + (r0 + .18) * cos(a), y + (r0 + .18) * sin(a), .7]); } }); };
  },
  draw(k) {
    const { g, t, s, P } = k, X = s.my, M = s.M; if (t < s.u[1].s) return; const tb = X.tb, n = s.count(t), big = t >= X.big && t < X.back;
    if (t < X.plot) { if (t >= s.wt(3, '100') && t < M.q) k.tag('100 times heavier', [1.4, 2.1, 0], 'g', { k: cl((t - s.wt(3, '100')) / .3), z: 54 }); if (t < s.wt(2, 'wall') + 1.2 && t >= s.wt(2, 'wall')) k.tag('wall', [WX - .1, 2.25, 0], 'w', { z: 50, k: cl((t - s.wt(2, 'wall')) / .3), dx: 30 }); if (t >= M.q && t < X.plot - .7) k.tag('how many bumps?', [0, 2.5, 0], 'w', { z: 58, k: cl((t - M.q) / .3) }); return; }
    const fade = (a, d = .3) => cl((t - a) / d), l8 = s.u[7].s, l9 = s.u[8].s, l10 = s.u[9].s, f5 = s.wt(10, 'fifth'), whole = s.wt(10, 'whole'), room = s.wt(10, 'room'), all = s.wt(10, '31'), nd = s.dots(t);
    // the two speeds, and the dot they make
    if (t < l8) { if (t >= X.ax) k.tag('heavy speed →', [RD + .35, CY, .1], 'b', { z: 44, k: fade(X.ax), al: 'right', dx: 60, dy: 52 }); if (t >= X.ay) k.tag('light speed ↑', [0, CY + RD - .2, .1], 'g', { z: 44, k: fade(X.ay), al: 'left', dx: 20 }); }
    if (t >= X.ax && t < l8) { const q = eio((t - X.ax - .2) / .8); k.line([0, CY, .1], [-RD * q, CY, .1], 'b', 14); }
    if (t >= X.ay && t < X.ringE) k.disc('', P([0, CY, .15])[0], P([0, CY, .15])[1], 17, 'g', { k: fade(X.ay + .2) });
    if (t >= X.dot && t < X.ring) { k.tag('start', dotAt(PI), 'w', { z: 48, k: fade(X.dot + .2), dx: -20, dy: -66 }); }
    if (t >= X.ax && t < l8) { const h = P([WX + 2.5 * U_ + WL, .62, .65]); k.arrow(h[0] - 6, h[1], h[0] - 120, h[1], 'b', 16, { k: fade(X.ax), h: 40 }); if (t >= X.ay) k.tag('still', [-2.3, 1.05, .3], 'g', { z: 46, k: fade(X.ay) }); }
    // the circle draws itself round
    if (t >= X.ring && t < X.ringE + .1) k.path(N(97, i => dotAt(PI + i * TAU / 96)), 'w', 10, { k: fade(X.ring, X.ringE - X.ring) });
    // every jump so far
    if (!big && t < l10 + .3 && nd >= 0 && t >= s.wt(8, 'jumps')) {
      const slope = s.wt(9, 'slope'), same = s.wt(9, 'same'), out = 1 - fade(l10);
      for (let n = 1; n <= nd + 1 && n <= 31; n++) { if (t < X.td[n]) break; const a = dotAt(phi(n - 1)), c = n === nd && X.pos ? X.pos : dotAt(phi(n)), sl = n % 2 === 1; k.line(a, c, sl ? 'g' : 'b', nd > 4 ? 6 : 10, { a: out * (t >= same ? .28 : t >= slope && !sl ? .2 : 1) }); }
      if (nd === 1) k.tag('slope', dotAt(PI), 'g', { z: 48, k: fade(X.td[1] + .3), dx: -5, dy: 80 });
      if (nd === 2) k.tag('straight across', dotAt(PI), 'b', { z: 46, k: fade(X.td[2] + .2), dx: 40, dy: -135 });
      if (t >= slope && t < same) k.tag('same slope', [0, CY, .2], 'g', { z: 58, k: fade(slope) });
      if (t >= same) k.tag('equal pieces', [0, CY, .2], 'w', { z: 56, k: fade(same), a: out });
    }
    // one piece is a fifth of the radius
    if (t >= f5 && t < room) { const a = phi(8), m = a - Math.sign(a) * TH, pt = f => [RD * f * cos(m), CY + RD * f * sin(m), .14], q = fade(f5);
      for (let i = 0; i < 5; i++) k.line(pt(i / 5 + .012), pt((i + 1) / 5 - .012), i === 4 ? 'g' : 'w', i === 4 ? 18 : 8, { k: q });
      if (t < whole) { k.tag('1 piece', dotAt(m), 'g', { z: 46, k: q, dx: -110, dy: m > 0 ? 10 : -10 }); k.tag('≈ radius ÷ 5', pt(.8), 'g', { z: 52, k: fade(f5 + .3), dx: 190, dy: m > 0 ? 45 : -45 }); } }
    if (t >= whole && t < room) { k.path(N(97, i => { const a = PI / 2 - i * TAU / 96; return [(RD + .2) * cos(a), CY + (RD + .2) * sin(a), .14]; }), 'n', 10, { k: fade(whole, 1.2) }); const q = s.wt(10, '6.28'); k.tag(t < q ? '2π × radius' : '6.28 radiuses', [0, CY - .5, .2], 'n', { z: 56, k: fade(whole + .3) }); }
    if (t >= room && t < X.away) { const p = P([0, CY, .2]); txt(k, String(Math.round(31 * cl((t - room) / (all - room)))), p[0], p[1] - 20, 140, 'g'); txt(k, 'pieces', p[0], p[1] + 80, 50, 'w'); }
    // the heavy one gets away
    if (t >= X.away && t < s.u[11].s) { const d = 2.3 * cl((t - X.away) / (s.u[10].e - X.away)), x0 = -2.5 + d * .478 + WL + .06, x1 = -.45 + d - .06, p = P([x0, .42, .5]), r = P([x1, .42, .5]); if (r[0] - p[0] > 30) { k.arrow((p[0] + r[0]) / 2, p[1], r[0], r[1], 'g', 10, { h: 26 }); k.arrow((p[0] + r[0]) / 2, p[1], p[0], p[1], 'g', 10, { h: 26 }); } k.tag('getting away', [(x0 + x1) / 2, 1.02, .5], 'g', { z: 46, k: fade(X.away + .5) }); }
    // the counter: beside the circle while it's busy, in the middle afterwards
    if (t >= tb[1] - .2 && (t < l10 || t >= X.away)) { const mid = t >= s.u[11].s, num = big ? Math.round(lerp(0, 314, cl((t - X.big - .4) / (X.n314 - X.big - .4)))) : n, p = P(mid ? [0, CY, .2] : [-2.85, CY + .25, .2]), land = big ? X.n314 : tb[31], z = (mid ? 150 : 104) * (1 + .3 * Math.max(0, 1 - abs(t - land - .15) * 4)); txt(k, String(num), p[0], p[1] - 10, z, 'g'); txt(k, num === 1 ? 'bump' : 'bumps', p[0], p[1] + (mid ? 85 : 62), 44, 'w'); }
    if (t >= s.wt(12, 'digits') - .3 && t < X.big) { const p = P([0, CY, .2]); txt(k, 'π = 3.14…', p[0], p[1] + 160, 56, 'w', cl((t - s.wt(12, 'digits') + .3) / .3)); }
    if (big && t >= X.n314) txt(k, 'π = 3.14…', P([0, CY, .2])[0], P([0, CY, .2])[1] + 160, 56, 'w', cl((t - X.n314) / .3));
  } });

// ------------------------------------------------------------------ 68 · rain on the roof. 12 blocks, one unit = one square
const HT = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1], WT = HT.map((h, i) => Math.min(Math.max(...HT.slice(0, i + 1)), Math.max(...HT.slice(i))) - h);
const CW = .64, bx = i => (i - 5.5) * CW, LM = HT.map((_, i) => Math.max(...HT.slice(0, i + 1))), RM = HT.map((_, i) => Math.max(...HT.slice(i)));
F.QQ68 = lesson({
  skin: SKIN, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Timed OA prep'], mood: 'night', look: LOOK, music: 'folk*.5', cy: [820, 910, 660], y0: 992,
  facts: [['2@12', 'blocks', '12', 'g'], ['3@rains', 'rain', 'stays in dips', 'b']],
  cast: { b: ['s5 h:crop/brown t:tee/green l:navy f:brown hat:cap/red beard:ginger nomark', 0, -30, 0, { to: 'cam', arm: 'rest' }] }, acts: { 12: 'b:flat+hold=scoop+look>cam', 13: 'b:sad+hold=scoop+look>cam' },
  work: [['7@tallest', 'one column: tallest {g|left}, {p|right}'], ['7@shorter', 'water up to the {b|shorter} one'], ['8@take', 'water = that − the block'], ['9@first', '{b|1 + (1 + 2 + 1) + 1}', '10@6', ' = {g|6}']], answer: ['11@6', '6 squares'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, M = s.M, W = 12 * CW;
    // the house under the roof
    const house = G(box(W + .1, 2.6, 1.0, '#0f3f8a', 0, -2.78, -.06, .018), box(W + .5, .18, 1.35, '#2a6fd8', 0, -.18, 0, .018, '#ffffff!'), ...[-2.6, -.9, .9, 2.6].map(x => G(B(.8, .9, .05, '#0a2a62!'), frame(-.4, 0, -.03, .4, .9, .03, .018), edge([0, 0, .035], [0, .9, .035], .012), edge([-.4, .45, .035], [.4, .45, .035], .012)).at(x, -1.9, .46)), tube([[W / 2 + .2, -.14, .66], [W / 2 + .22, -.6, .6], [W / 2 + .2, -2.7, .55]], .06, '#cfeaff', {}, 6), edge([-W / 2 - .25, -.2, .7], [W / 2 + .25, -.2, .7], .05, '#8fe3ff!'), box(W + 1.4, .1, 2, '#12479a', 0, -2.88, 0)); s.add(house);
    const blocks = HT.map((h, i) => { if (!h) return null; const g = G(...N(h, j => G(B(CW - .03, CW - .02, .8, '#3f86e0'), frame(-(CW - .03) / 2, 0, -.4, (CW - .03) / 2, CW - .02, .4, .016, '#ffffff!')).at(0, j * CW, 0))); g.position.x = bx(i); s.add(g); return g; });
    const water = HT.map((h, i) => N(2, j => { const g = G(B(CW - .06, CW - .03, .6, '#63d9ff!'), frame(-(CW - .06) / 2, 0, -.3, (CW - .06) / 2, CW - .03, .3, .012, '#e8fbff!')); g.position.set(bx(i), (h + j) * CW, 0); s.add(g); return g; }));
    const rr_ = rng('rain68'), drops = N(70, () => { const m = rod([0, 0, 0], [.03, .2, 0], .014, '#bfefff!', 4); s.add(m); m.u = [rr_() * (W + .6) - W / 2 - .3, rr_(), (rr_() - .5) * .9]; return m; });
    const cloud = G(...[[-.75, 0, .42], [-.2, .22, .56], [.5, .12, .48], [1.0, -.05, .34], [.1, -.1, .5]].map(([x, y, r]) => G(S(r, '#a9cdf5!', 0, 0, 0, 2), T(r + .006, .02, '#ffffff!', 0, 0, 0, 32)).at(x, y, 0))); s.add(cloud);
    const beam = c => { const m = G(B(1, .07, .9, c, 0, 0, 0)); s.add(m); return m; }, bl = beam('#ffd45e!'), br = beam('#d9a8ff!'), tl = G(B(CW + .03, .09, .86, '#ffd45e!')), tr = G(B(CW + .03, .09, .86, '#d9a8ff!')); s.add(tl, tr);
    const span = (m, x0, x1, y, z) => { m.position.set((x0 + x1) / 2, y - .035, z); m.scale.x = Math.max(.01, x1 - x0); };
    const sweep = [w(8, 'Now') + .2, w(8, 'take') - .15];
    const X = s.my = { num: N(12, i => w(2, 'numbers') - .1 + i * .09), rain: w(3, 'rains') - .1, fill: w(3, 'water'), dry: w(6) - .2, one: w(6, 'one'), l: w(7, 'left') - .25, r: w(7, 'right') - .25, up: w(7, 'water') - .05, sweep, take: w(8, 'take'), c: [[2, 0, w(9, '1')], [4, 0, w(9, '1#2')], [5, 0, w(9, '2') - .25], [5, 1, w(9, '2') + .05], [6, 0, w(9, '1#3')], [9, 0, w(10, '1')]], six: w(10, '6') };
    s.col = i => X.sweep[0] + i * (X.sweep[1] - X.sweep[0]) / 11;
    s.sfx.push({ n: 'splash', t: X.fill, g: .25 }, { n: 'slide', t: X.l, g: .35 }, { n: 'slide', t: X.r, g: .35 }, { n: 'slideup', t: X.up, g: .4 }, ...N(12, i => ({ n: 'pop', t: s.col(i), g: .16 })), ...X.c.map(c => ({ n: 'coin', t: c[2], g: .3 })), { n: 'ding', t: X.six, g: .35 });
    const scoop = G(R(.3, .14, .2, '#8ba3cf', 0, 0, 0, .04), S(.09, '#6b4a2a', -.05, .15, 0, 1), S(.07, '#3f7a3a', .07, .15, 0, 1), frame(-.15, 0, -.1, .15, .14, .1, .01, '#0a2f68!')); s.prop('scoop', scoop, [0, -.05, .08, 0, 0, 0]);
    const lad = G(...[-1, 1].map(q => box(.09, 1.75, .09, '#e4f1ff', q * .42, -.1, 0, .012, '#0a2f68!')), ...N(6, i => edge([-.42, .05 + i * .29, 0], [.42, .05 + i * .29, 0], .035))); s.add(lad);
    const sg = hang(PL('GOLDMAN SACHS', 'Rain on the roof #68', { lw: .86 }));
    const v = (az, el, h, at = [0, .35, 0]) => ({ at, az, el, h, fov: 20 });
    orbit(s, [front(s, sg, [0, .7, 0], 4, 6), [{ t: 1.05 }, v(-30, 14, 15.4), 1.7], ['2+1.2', v(-3, 3, 14.4), 2.2], ['4+-.4', v(12, 8, 15), 1.3], ['6+-.3', v(0, 2, 14, [0, .55, 0]), 1.3], ['8+-.2', v(0, 3, 14.6), 1.2], ['9+-.2', v(-7, 7, 14.2, [0, .7, 0]), 1.1], ['10+-.2', v(7, 6, 14.2, [0, .7, 0]), 1.0], ['10@6+-.3', v(0, 4, 14.6), .9], [{ t: s.u[s.u.length - 2].s - .5 }, v(-14, 6, 15.5, [2.4, .2, 0]), .9]], .2);
    const own = guest(s, 'b', { from: 'right', x: 790, y: 650, h: 230, roll: .05, sfx: 'thud' });
    return t => { const st = own(t); lad.visible = t >= s.gst; if (lad.visible) place(s, t, lad, { x: 790 + 760 * (1 - st), y: 700, h: 230, up: .9, near: .575 });
      blocks.forEach((b, i) => { if (!b) return; const q = cl((t - s.wt(2) + .1 - i * .06) / .3); b.visible = t > 1.2; b.scale.y = t < s.wt(2) - .1 ? 1 : pop(.3 + q * .7); });
      water.forEach((col, i) => col.forEach((m, j) => { let f = 0; if (j < WT[i]) { if (t >= X.rain && t < X.dry) f = (j === 0 ? .45 * eo((t - X.fill) / 2) : 0) * (1 - cl((t - X.dry + .4) / .4)); else if (i === 5 && t >= X.up && t < X.sweep[0]) f = cl((t - X.up) / .9 * 2 - j); else if (t >= X.sweep[0]) f = cl((t - s.col(i)) / .25 - j * .5); } m.visible = f > .02; m.scale.y = Math.max(.01, f); }));
      const rn = t >= X.rain && t < M.s + .2 || (t >= s.wt(11) && t < s.gst); cloud.visible = t >= X.rain - .3 && t < M.s + .2; cloud.position.set(lerp(-6, -.4, eo((t - X.rain + .3) / .8)), 3.05, -.2);
      drops.forEach(m => { m.visible = rn && t > X.rain; if (!m.visible) return; const i = Math.max(0, Math.min(11, Math.round(m.u[0] / CW + 5.5))), floor = HT[i] * CW + .05, u = (m.u[1] + (t - X.rain) * .9) % 1; const y = lerp(3.2, floor, u); m.position.set(m.u[0] - u * .1, y, m.u[2]); });
      // the two levels for one column
      const one = t >= X.one && t < X.sweep[0]; const xl = bx(3) - CW / 2, xr = bx(7) + CW / 2;
      bl.visible = one && t >= X.l; if (bl.visible) span(bl, xl, lerp(xl + CW, bx(5) + CW / 2, eio((t - X.l - .25) / .6)), 2 * CW + .04, .2); br.visible = one && t >= X.r; if (br.visible) span(br, lerp(xr - CW, bx(5) - CW / 2, eio((t - X.r - .25) / .6)), xr, 3 * CW + .04, .2);
      // then column by column
      const sw = t >= X.sweep[0] && t < X.take + 1.1, ci = Math.max(0, Math.min(11, Math.floor((t - X.sweep[0]) / ((X.sweep[1] - X.sweep[0]) / 11))));
      tl.visible = sw || (one && t >= X.l); tr.visible = sw || (one && t >= X.r); if (sw) { tl.position.set(bx(ci), LM[ci] * CW, 0); tr.position.set(bx(ci), RM[ci] * CW + .1, 0); } else { tl.position.set(bx(3), 2 * CW, 0); tr.position.set(bx(7), 3 * CW, 0); } };
  },
  draw(k) {
    const { g, t, s, P } = k, X = s.my, M = s.M; if (t < s.u[1].s || t >= s.gst) return;
    HT.forEach((h, i) => { const e = cl((t - X.num[i]) / .25), one = t >= X.one && t < X.sweep[0]; k.tag(String(h), [bx(i), -.09, .72], one && i === 5 ? 'b' : one && i === 3 ? 'g' : one && i === 7 ? 'p' : 'w', { k: e, z: 46, dy: 30 }); });
    if (t >= M.q && t < M.s + .2) [2, 5, 9].forEach((i, j) => k.tag('?', [bx(i), (HT[i] + .7) * CW, .5], 'g', { k: cl((t - M.q - j * .15) / .3), z: 80, plain: 1 }));
    if (t >= X.one && t < X.sweep[0]) { k.tag('this one', [bx(5), 2.9 * CW, .4], 'w', { k: cl((t - X.one) / .3), z: 52, a: 1 - cl((t - X.l) / .3) }); k.tag('left: 2', [bx(3), 2 * CW, .45], 'g', { k: cl((t - X.l) / .3), z: 50, dy: -55, dx: -40 }); k.tag('right: 3', [bx(7), 3 * CW, .45], 'p', { k: cl((t - X.r) / .3), z: 50, dy: -55, dx: 20 });
      if (t >= s.wt(7, 'shorter')) k.tag('up to 2', [bx(5), 2 * CW, .45], 'b', { k: cl((t - s.wt(7, 'shorter')) / .3), z: 50, dy: -50 }); }
    if (t >= X.take && t < s.wt(9)) WT.forEach((v, i) => { if (v) k.tag(`${Math.min(LM[i], RM[i])}−${HT[i]}`, [bx(i), (i % 2 ? 3.6 : 4.45) * CW, .4], 'b', { k: cl((t - X.take - i * .04) / .3), z: 40 }); });
    let n = 0; X.c.forEach(([i, j, at]) => { if (t < at) return; n++; const num = i === 5 ? j + 1 : 1; k.disc(String(n), ...P([bx(i), (HT[i] + j + .5) * CW, .42]).slice(0, 2), 31, 'w', { k: cl((t - at) / .25) }); });
    if (n) txt(k, `${n} ${n > 1 ? 'squares' : 'square'}`, 540, 345, t >= X.six ? 96 : 68, 'g');
  } });
export default F;
