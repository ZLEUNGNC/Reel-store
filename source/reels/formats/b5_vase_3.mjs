// Greek vase, fifth batch (filter: vase). Works from brightness: near white = cream, mid grey = clay, near black = black. Runs on core/lesson.mjs
// 401 a potter's wheel, 457 an arena from above, 108 a painted party plate
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, setRod, THREE, lathe } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate, hs, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.45, .9, .8], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.46, .44, .42], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .5, aor: .22, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {}; const BK = '#17110f', CM = '#fff8e8', GR = '#8d857b', LT = '#a39a8f', CR = '#f8e8c6', RED = '#9c1c08';
const sign_ = (s, firm, title, y, z, fz = .12) => intro(s, plate(firm, title, 2.9, 1.7, { bg: '#fff8ea', c: BK, c2: BK, frame: BK, res: 640, fz, lw: .84 }), 0, y, z);
const word = (g, str, p, z, c, a = 1) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, p[0], p[1] + z * .04); g.restore(); };
const at3 = (p, y) => [p[0], y, p[1]];
const disc2 = (g, x, y, r, fill, line = BK, lw = 4) => { if (r <= .5) return; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = line; g.lineWidth = lw; g.stroke(); } };
const ring = (k, x, y, rx, ry, q = 1, lw = 10, c = 'r') => { if (q <= 0) return; k.pts(N(37, i => { const a = -PI / 2 + TAU * cl(q) * i / 36; return [x + rx * cos(a), y + ry * sin(a)]; }), c, lw, { casing: null }); };
const pop = (t, a, d = .3) => { const q = cl((t - a) / d); return q <= 0 ? .001 : back(q); };
// ------------------------------------------------------------------ 401 · a potter's workshop. Four coins on the wheel (cream = heads, black = tails), a bell on a post. The seven turns are seven tiles
const POS = p => [sin(PI / 4 + p * PI / 2), cos(PI / 4 + p * PI / 2)];   // 0 front right, 1 back right, 2 back left, 3 front left
const MOVES = [[0, 2], [0, 3], [0]], PLAN = [0, 1, 0, 2, 0, 1, 0];
const tile = (g, x, y, w, m, { lit = 0, num, a = 1, sz = 1 } = {}) => { if (a <= .01) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(sz, sz); g.fillStyle = lit ? RED : CR; g.strokeStyle = BK; g.lineWidth = 6; g.beginPath(); g.roundRect(-w / 2, -w / 2, w, w, 12); g.fill(); g.stroke();
  for (let p = 0; p < 4; p++) { const q = POS(p), on = MOVES[m].includes(p); g.beginPath(); g.arc(q[0] * w * .3, q[1] * w * .3, w * .15, 0, TAU); g.fillStyle = on ? (lit ? CR : RED) : (lit ? RED : CR); g.fill(); g.lineWidth = 4; g.strokeStyle = lit ? CR : BK; g.stroke(); } g.restore(); if (num) { g.save(); g.globalAlpha *= a; g.beginPath(); g.arc(x, y + w * .8 * sz, 25, 0, TAU); g.fillStyle = CR; g.fill(); g.lineWidth = 4; g.strokeStyle = BK; g.stroke(); g.restore(); word(g, num, [x, y + w * .8 * sz], 36, BK, a); } };
F.QQ401 = lesson({
  skin, n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'quirky*.45', cy: [800, 930, 540], y0: 920, rowH: 56, chipZ: 38,
  facts: [['2@4', 'coins', '4', 'r'], ['2@blindfold', 'you', 'blindfolded', 'r'], ['3@flip', 'each turn', 'flip any, then a spin', 's'], ['4@same', 'win', 'all the same way up']],
  work: [['7@3', 'only {r|3} moves to choose from'], ['8@gets', '2 and 2: these 3 turns do it'], ['9@flip', '3 and 1: flip one, now 2 and 2'], ['11@3', '{r|3} + {r|1} + {r|3}']], answer: ['12@7', '7 turns'],
  cast: { p: ['s2 h:bun/ginger t:robe/white l:white f:brown lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }], b: ['s2 h:bun/ginger t:robe/white l:white f:brown lash nomark', 6, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] },
  acts: { 3: 'p:focus+reach@flip', 8: 'p:focus+reach', 9: 'p:think+chin, p:focus+reach@flip', 10: 'p:focus+reach@So', 12: 'p:happy+cheer@7', 13: 'b:sad+hold', 14: 'b:sad+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#8d857b', 0, -1.4, 0));
    // the wheel: flywheel below, spindle, the turning head with the coins on it
    s.add(C(1.05, 1.15, .2, BK, 0, -1.2, 0, 48), C(.22, .3, 1.35, BK, 0, -1.0, 0, 20), T(1.12, .04, CM, 0, -1.05, 0, 60).rx(PI / 2));
    const head = G(C(1.62, 1.5, .26, '#c4bbae', 0, .2, 0, 70), T(1.6, .045, BK, 0, .46, 0, 90).rx(PI / 2), T(1.42, .016, BK, 0, .462, 0, 80).rx(PI / 2), T(.22, .02, BK, 0, .462, 0, 30).rx(PI / 2), ...N(12, i => S(.055, BK, 1.55 * sin(i * TAU / 12), .33, 1.55 * cos(i * TAU / 12), 1))); s.add(head);
    const coins = N(4, () => { const o = G(C(.5, .5, .06, CM, 0, 0, 0, 36), C(.5, .5, .06, BK, 0, -.06, 0, 36), T(.4, .028, BK, 0, .066, 0, 36).rx(PI / 2), T(.4, .028, CM, 0, -.066, 0, 36).rx(PI / 2)); s.add(o); return o; });
    // shelves of pots on the back wall
    const pot = (x, y, z, sc, c, c2) => { const o = G(lathe([[0, 0], [.14, 0], [.27, .16], [.3, .34], [.2, .5], [.1, .58], [.1, .68], [.16, .72]], c, 0, 0, 0, 20), T(.29, .02, c2, 0, .3, 0, 24).rx(PI / 2), ...[-1, 1].map(q => T(.12, .025, c, q * .2, .53, 0, 16))).at(x, y, z); o.scale.setScalar(sc); s.add(o); };
    s.add(B(12, 8, .2, '#a39a8f', 0, -1.4, -3.6), B(7, .14, .5, BK, 0, 1.55, -3.3));
    [[-2.3, 1, BK, CM], [-1.35, .75, CM, BK], [.1, .9, BK, CM], [1.1, .65, CM, BK], [2.25, 1.05, BK, CM]].forEach(([x, sc, c, c2]) => pot(x, 1.69, -3.25, sc, c, c2)); pot(-2.45, -1.2, -1.2, 1.9, BK, CM); pot(2.55, -1.2, -1.9, 1.5, CM, BK);
    // the bell
    s.add(C(.07, .09, 2.9, BK, 2.55, -1.2, -.9, 12), B(.75, .1, .1, BK, 2.25, 1.6, -.9)); const bell = G(lathe([[.4, -.62], [.33, -.55], [.26, -.3], [.22, -.1], [.12, 0], [0, .02]], '#c4bbae', 0, 0, 0, 24), T(.39, .04, BK, 0, -.6, 0, 30).rx(PI / 2), T(.245, .022, BK, 0, -.27, 0, 30).rx(PI / 2), S(.1, BK, 0, -.66, 0, 1)); bell.position.set(2.0, 1.6, -.9); s.add(bell);
    // ---- the turns. Each event: coins that flip (by world position), then quarter turns of the wheel. state = [coin][cream?]
    const J = s.J = { in: w(2, '4'), bf: w(2, 'blindfold'), demo: w(3, 'flip'), spin: w(3, 'spins'), same: w(4, 'same'), bell: w(4, 'bell'), aim: w(7, 'aim'), three: w(7, '3'), opp: w(7, 'opposite'), adj: w(7, 'next'), one: w(7, '1'), t1: w(8, 'Start'), t2: w(8, 'Then'), t3: w(8, 'Then#2'), two: w(8, 'heads', -.3), ring1: w(8, 'gets', .15), reset: w(9, 'If'), odd: w(9, '3'), t4: w(9, 'flip'), even: w(10, '2'), t5: w(10, 'So'), ring2: w(10, 'again', .25), p3: w(11, '3'), p1: w(11, '1'), p3b: w(11, '3#2'), ans: w(12, '7') };
    J.t6 = lerp(J.t5, J.ring2, .34); J.t7 = lerp(J.t5, J.ring2, .68);
    const ev = []; let st = [1, 0, 0, 1], rot = 0;   // coin j starts at world position j
    const world = (p, r = rot) => ((p - r) % 4 + 4) % 4, vals = () => N(4, p => st[world(p)]);
    const push = (t, ps, q, d = .7, dur = .45) => { const js = ps.map(p => world(p)); js.forEach(j => st[j] ^= 1); ev.push({ t, js, q, d, dur }); rot += q; };
    const force = (t, target, d = .6) => { const js = N(4, j => j).filter(j => st[j] !== target[j]); js.forEach(j => st[j] = target[j]); ev.push({ t, js, q: 0, d: 0, dur: d }); };
    const spinTo = ok => [1, 3, 2].find(q => ok(N(4, p => st[world(p, rot + q)]))) || 1;
    const turn = (t, m, ok, d, dur) => { const js = MOVES[m].map(p => world(p)); js.forEach(j => st[j] ^= 1); const q = ok ? spinTo(ok) : 1; ev.push({ t, js, q, d: d ?? .7, dur: dur ?? .45 }); rot += q; };
    // the examples before the working
    push(J.demo, [0, 3], 0, 0); ev.push({ t: J.spin, js: [], q: 5, d: 1.6, dur: .1 }); rot += 5;
    force(J.same - .2, [1, 1, 1, 1]); force(w(5) - .2, [1, 0, 1, 0]);
    push(J.opp, [0, 2], 0, 0, .4); push(J.opp + .55, [0, 2], 0, 0, .3); push(J.adj, [0, 3], 0, 0, .4); push(J.adj + .55, [0, 3], 0, 0, .3); push(J.one, [0], 0, 0, .4); push(J.one + .55, [0], 0, 0, .3);
    // two and two, the worst way: it rings on the third turn
    force(J.t1 - .7, [1, 1, 0, 0].map((v, j, a) => a[(j + rot) % 4]), .35);   // next to each other
    const mixed = v => v[0] !== v[3], diag = v => v[0] === v[2];
    turn(J.t1, 0, mixed, .5, .35); turn(J.t2, 1, diag, .5, .35); turn(J.t3, 0, null, .35, .35);
    // three and one
    { const odd = world(1); force(J.reset, N(4, j => j === odd ? 0 : 1)); }
    turn(J.t4, 2, mixed, .7, .4); turn(J.t5, 0, mixed, .3, .25); turn(J.t6, 1, diag, .3, .25); turn(J.t7, 0, null, .3, .25);
    s.sfx.push(...ev.filter(e => e.js.length).map(e => ({ n: 'coin', t: e.t + .2, g: .3 })), ...ev.filter(e => e.q).map(e => ({ n: 'whoosh', t: e.t + e.dur, g: .25 })), ...[J.bell, J.ring1, J.ring2].map(t => ({ n: 'ding', t, g: .7 })));
    s.rings = [J.bell, J.ring1, J.ring2];
    s.spinAt = t => { let r = 0, v = 0; for (const e of ev) { if (!e.q) continue; const u = (t - e.t - e.dur) / e.d; r += e.q * eio(u); if (u > 0 && u < 1) v = 1; } return [r, v]; };
    const init = [1, 0, 0, 1]; s.coinAt = [];
    const band = G(R(.53, .12, .49, BK, 0, -.095, -.012, .03), ...[-1, 1].map(q => B(.07, .24, .03, BK, q * .07, -.27, -.27).rz(q * .3))), band2 = band.clone(); s.P.p.head.add(band); s.P.b.head.add(band2);
    const jar = G(lathe([[0, 0], [.14, 0], [.25, .13], [.27, .28], [.19, .4], [.22, .46]], '#8d857b', 0, 0, 0, 20), T(.265, .03, BK, 0, .24, 0, 24).rx(PI / 2), T(.215, .03, BK, 0, .46, 0, 24).rx(PI / 2)).at(0, .4, .46); s.P.b.root.add(jar);
    const her = guest(s, 'b', { x: 540, y: 560, h: 215 });
    const k0 = sign_(s, 'DELOITTE', 'Coins on a spinning table #401', 4.0, 1.2, .075), cam = (y, h) => ({ at: [0, y, -.4], el: 37, h });
    orbit(s, [[{ t: 0 }, { at: [0, 4.0, 1.2], h: 6.04 }, 0], [{ t: .95 }, cam(.55, 8.8), 1.8], [5, cam(.55, 9.2), 1], ['7+-.8', cam(.5, 10.2), 1.1]], .12);
    return t => { her(t); if (t >= s.gst) s.P.b.root.position.x += .05 * sin(t * 2.6);
      const P_ = s.P.p.root; P_.position.set(-1.92, -1.0, -.75); P_.scale.setScalar(1.45); P_.visible = t < s.gst + .3;
      const [r] = s.spinAt(t); head.rotation.y = r * PI / 2;
      coins.forEach((o, j) => { let v = init[j] ? 0 : PI, hop = 0; for (const e of ev) { if (!e.js.includes(j)) continue; const u = cl((t - e.t) / e.dur); v += PI * eio(u); hop += .75 * sin(PI * u); }
        const a = PI / 4 + (j + r) * PI / 2; o.position.set(.9 * sin(a), .54 + hop, .9 * cos(a)); o.rotation.set(v, 0, 0, 'YXZ'); o.rotation.y = r * PI / 2; o.scale.setScalar(pop(t, J.in + j * .1)); s.coinAt[j] = [o.position.x, o.position.y + .08, o.position.z, cos(v) > 0]; });
      let swing = 0; for (const t0 of s.rings) { const d = t - t0; if (d > 0 && d < 1.6) swing += .5 * sin(d * 13) * (1 - d / 1.6); } bell.rotation.z = swing; };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const [r, moving] = s.spinAt(t);
    if (t > J.in) s.coinAt.forEach((c, j) => { if (!c) return; const q = P([c[0], c[1], c[2]]); word(g, c[3] ? 'H' : 'T', q, q[3] * .5, c[3] ? BK : CR, cl((t - J.in - j * .1) / .2)); });
    for (const t0 of s.rings) { const d = t - t0; if (d > 0 && d < 1.6) { const b = P([2.0, 1.25, -.9]), a = 1 - cl((d - 1.1) / .5); for (const q of [-1, 1]) for (let i = 0; i < 2; i++) k.pts(N(9, j => { const an = (q > 0 ? 0 : PI) - .6 + j * .15, rr = b[3] * (.55 + i * .18 + .05 * sin(d * 20)); return [b[0] + rr * cos(an), b[1] + rr * sin(an)]; }), CR, 8, { a, casing: BK }); k.tag(t0 === J.bell ? 'ding!' : 'you win!', [Math.min(b[0], 930), b[1] + b[3] * .8], 'r', { k: cl(d / .25), a, z: 56 }); } }
    // the spin, drawn as arrows round the wheel
    if (moving) for (const q of [0, PI]) { const A = N(14, i => { const a = q + r * PI / 2 - 1.2 + i * .09; return [1.95 * sin(a), .4, 1.95 * cos(a)]; }); k.path(A, BK, 11); const a = P(A[12]), b = P(A[13]); k.arrow(a[0], a[1], lerp(a[0], b[0], 2), lerp(a[1], b[1], 2), BK, 11, { h: 34 }); }
    if (past('2@blindfold') && !past(3)) k.tag('you', P([-1.92, 1.6, -.75]), 'w', { k: on('2@blindfold', .3), z: 52 });
    // the three moves
    if (t > J.three && !past(8)) [['across', J.opp], ['next to', J.adj], ['just one', J.one]].forEach(([name, t0], m) => { const x = 540 + (m - 1) * 300, q = cl((t - J.three - m * .1) / .25), lit = t > t0 - .05 && t < t0 + 1.1; tile(g, x, 776, 120, m, { lit, a: q, sz: lit ? 1.1 : 1 }); k.tag(name, [x, 878], 'w', { k: q, z: 40 }); });
    // the seven turns
    if (past(8)) { const T_ = [J.t1, J.t2, J.t3, J.t4, J.t5, J.t6, J.t7]; const out = 1; for (let i = 0; i < 7; i++) { const x = 540 + (i - 3) * 138, a = cl((t - (i < 3 ? T_[i] - .15 : i === 3 ? J.t4 - .15 : T_[i] - .15)) / .2); const lit = (t > T_[i] && t < T_[i] + .9 && !past(11)) || (past('11@3') && i < 3 && !past('11@1')) || (past('11@1') && i === 3 && !past('11@3#2')) || (past('11@3#2') && i > 3 && !past(12)) || past('12@7');
          if (a <= 0) { k.pts([[x - 52, 726], [x + 52, 726], [x + 52, 830], [x - 52, 830]], BK, 4, { close: 1, casing: null, a: .5, dash: [10, 10] }); continue; } tile(g, x, 778, 108, PLAN[i], { lit, a, num: String(i + 1) }); } }
    if (t > J.two && t < J.reset) k.tag('2 heads, 2 tails', [540, 684], 'w', { k: cl((t - J.two) / .3), z: 50 });
    if (t > J.odd && t < J.even) k.tag('3 and 1', [540, 684], 'r', { k: cl((t - J.odd) / .3), z: 58 });
    if (t > J.even && t < J.ring2) k.tag('now 2 and 2', [540, 684], 'r', { k: cl((t - J.even) / .3), z: 54 });
  },
  over(k) { const { t, s } = k; if (t < s.gst + .4) return; const a = cl((t - s.gst - .4) / .3);
    for (const q of [-1, 1]) k.pts(N(40, i => { const u = i / 39, an = q * (u * 11 + t * 5), r = 12 + 52 * u; return [540 + q * 215 + r * cos(an), 430 + r * sin(an) * .85]; }), BK, 10, { a, casing: CR }); },
});
// ------------------------------------------------------------------ 457 · an arena seen from above. The man runs at a right angle to the lion, each run shorter than the last
const RA = 2.6, ME = .75 / 1, CH = (() => { const L = k => 1.25 / k, m = [[.75, 0]], u = [], lp = [[-.95, .45]]; let l = [...lp[0]]; const K_ = 60;
  for (let k = 0; k < K_; k++) { const a = m[k], dx = a[0] - l[0], dz = a[1] - l[1], d = Math.hypot(dx, dz) || 1; let v = [-dz / d, dx / d]; if (v[0] * a[0] + v[1] * a[1] > 0) v = [-v[0], -v[1]]; u.push(v); const len = L(k + 1);
    for (let i = 1; i <= 20; i++) { const p = [a[0] + v[0] * len, a[1] + v[1] * len], ex = p[0] - l[0], ez = p[1] - l[1], e = Math.hypot(ex, ez) || 1, step = Math.min(len / 20, e); l = [l[0] + ex / e * step, l[1] + ez / e * step]; lp.push([...l]); }
    m.push([a[0] + v[0] * len, a[1] + v[1] * len]); }
  const man = p => { const k = Math.min(K_ - 1, Math.floor(p)), f = p - k; return [lerp(m[k][0], m[k + 1][0], f), lerp(m[k][1], m[k + 1][1], f)]; };
  const lion = p => { const q = p * 20, i = Math.min(K_ * 20 - 1, Math.floor(q)), f = q - i; return [lerp(lp[i][0], lp[i + 1][0], f), lerp(lp[i][1], lp[i + 1][1], f)]; };
  return { m, u, L, man, lion, far: Math.max(...m.map(a => Math.hypot(...a))) }; })();
const manFig = () => { const legs = [-1, 1].map(q => G(C(.05, .045, .34, BK, 0, -.34, 0, 10), B(.1, .05, .17, BK, 0, -.35, .04)).at(q * .09, .36, 0)); const arms = [-1, 1].map(q => G(C(.038, .034, .3, BK, 0, -.3, 0, 8)).at(q * .19, .66, 0).rz(q * .35)); const o = G(...legs, ...arms, C(.12, .2, .42, CM, 0, .3, 0, 18), T(.17, .022, BK, 0, .42, 0, 22).rx(PI / 2), S(.15, CM, 0, .87, 0, 2), S(.158, BK, 0, .91, -.035, 2), ...[-1, 1].map(q => S(.025, BK, q * .055, .88, .14, 1))); o.legs = legs; o.arms = arms; return o; };
const lionFig = () => { const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => G(C(.065, .06, .3, BK, 0, -.3, 0, 10), S(.075, BK, 0, -.3, .03, 1)).at(a * .15, .32, b * .24));
  const tail = G(rod([0, 0, 0], [0, .28, -.3], .035, BK), S(.1, BK, 0, .31, -.33, 1)).at(0, .42, -.36);
  const headG = G(S(.3, '#c4bbae', 0, 0, -.06, 2).sc(1, 1, .7), ...N(14, i => poly([[-.085, 0], [.085, 0], [0, .19]], .05, i % 2 ? CM : '#a39a8f', 0, 0, 0).rz(-i * TAU / 14).at(.25 * sin(i * TAU / 14), .25 * cos(i * TAU / 14), -.07)), S(.205, CM, 0, -.01, .09, 2).sc(1, 1, .75), ...[-1, 1].map(q => S(.075, BK, q * .2, .24, 0, 1)), ...[-1, 1].map(q => S(.033, BK, q * .075, .05, .25, 1)), S(.05, BK, 0, -.04, .27, 1).sc(1.3, .8, 1)); headG.position.set(0, .64, .42); headG.rotation.x = -.75;
  const jaw = G(S(.085, BK, 0, -.02, 0, 1).sc(1.1, .5, .8)).at(0, -.12, .23); headG.add(jaw);
  const o = G(...legs, S(.24, BK, 0, .42, 0, 2).sc(.95, .9, 1.75), tail, headG); o.legs = legs; o.tail = tail; o.jaw = jaw; o.hd = headG; return o; };
F.QQ457 = lesson({
  skin, n: 14, ask: 3, feats: ['Brainteasers', 'Logic games', 'Quant puzzles'], mood: 'day', look: LOOK, post: vase(clay), music: 'epic*.4', cy: [800, 930, 590], y0: 920, rowH: 56, chipZ: 38,
  facts: [['2@lion', 'the arena', 'you and a lion', 'r'], ['2@same', 'speed', 'exactly the same', 'r'], ['2@tired', '', 'neither gets tired', 's']],
  work: [['5@edge', 'round the edge: {r|caught}'], ['6@right', 'run at a {r|right angle} to it'], ['7@gap', 'its way: yours {r|+ the gap}'], ['9@shorter', 'runs: 1, 1/2, 1/3, 1/4 …']], answer: ['12@no', 'no, you can always get away'],
  cast: { y: ['s2 h:curly/black t:robe/white l:white f:brown beard:black nomark', 6, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] }, acts: { 13: 'y:worry+point', 14: 'y:nerv+shrug' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, .2, 40, '#8d857b', 0, -.45, 0), C(RA, RA, .24, '#d8d2c6', 0, -.24, 0, 90), T(1.3, .012, '#a39a8f', 0, .004, 0, 80).rx(PI / 2));
    // the wall, then two rows of seats with heads watching
    s.add(T(RA + .1, .13, BK, 0, .08, 0, 120).rx(PI / 2), T(RA + .1, .03, CM, 0, .22, 0, 120).rx(PI / 2), ...N(44, i => B(.09, .1, .09, CM, (RA + .1) * sin(i * TAU / 44), .18, (RA + .1) * cos(i * TAU / 44)).ry(i * TAU / 44)));
    s.add(C(RA + .75, RA + .75, .3, '#a39a8f', 0, -.5, 0, 80), T(RA + .75, .06, BK, 0, -.2, 0, 100).rx(PI / 2), ...N(46, i => { const a = i * TAU / 46, r = RA + .47; return G(C(.07, .14, .2, i % 3 ? BK : CM, 0, -.2, 0, 10), S(.095, i % 3 ? CM : BK, 0, .08, 0, 1)).at(r * sin(a), 0, r * cos(a)); }));
    const man = manFig(), lion = lionFig(); s.add(man, lion); man.scale.setScalar(.92); lion.scale.setScalar(.92);
    const J = s.J = { lion: w(2, 'lion'), same: w(2, 'same'), tired: w(2, 'tired'), q: w(3), ppl: w(5, 'years'), run: w(5, 'run'), cut: w(5, 'cuts'), dont: w(6, 'edge'), look: w(6, 'Look'), side: w(6, 'sideways'), right: w(6, 'right'), pick: w(6, 'Pick'), mid: w(6, 'middle'), say4: w(7, '4'), its: w(7, 'lion'), those: w(7, '4#2'), gap: w(7, 'gap'), far: w(7, 'gap'), go: w(7, 'So'), stop: w(8, 'stop'), look2: w(8, 'Work'), same2: w(8, 'same'), nearer: w(9, 'closer'), short: w(9, 'shorter'), half: w(9, 'Half'), third: w(9, 'third'), quarter: w(9, 'quarter'), sum: w(10, 'half'), sum3: w(10, 'third'), sum4: w(10, 'quarter'), grow: w(10, 'never'), bit: w(10, 'bit'), shr: w(10, 'shrinks'), nog: w(10, 'never#2'), c1: w(11, 'closer'), never: w(11, 'never'), end: s.wt(13) };
    // p = how many runs have been made
    const KP = [[0, 0], [J.go, 1, Math.max(.6, w(7, 'run', .2) - J.go)], [J.same2, 2, .7], [J.third - .2, 3, .6], [J.quarter - .2, 4, .6], [J.grow, 40, J.c1 - J.grow, 1], [J.c1, 60, J.end - J.c1, 1]];
    const prog = s.prog = t => { let v = 0; for (const [a, b, d, lin] of KP.slice(1)) { if (t < a) break; const u = cl((t - a) / d); v = lerp(v, b, lin ? u : eio(u)); } return v; };
    const circle = (a, r) => [r * cos(a), -r * sin(a)], front = (a, r) => [r * cos(a), r * sin(a)];
    const edge = s.edge = t => (PI / 2) * cl((t - J.run) / (J.cut + .25 - J.run));
    const small = t => 1 - .38 * eio((t - s.wt(6) + .2) / .8) * (1 - eio((t - s.wt(12) + .2) / .8));
    // where each of them is
    const where = s.where = t => { const run = a => (.95 * (a - 0)); let m, l, mv = 0;
      const a = run(Math.min(t, J.q)); m = circle(a, 1.9); l = circle(a - 1.15, 1.9);
      const go = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
      const k1 = eio((t - J.q) / .9); m = go(m, CH.m[0], k1); l = go(l, [-1.3, .2], k1);
      const k2 = eio((t - J.ppl) / Math.max(.6, J.run - J.ppl - .1)); m = go(m, front(0, 2.25), k2); l = go(l, [0, 0], k2);
      if (t >= J.run) { const th = edge(t); m = front(th, 2.25); l = front(th, 2.25 * sin(th) - 1.25 * eio((th - .9) / .6)); }
      // from here the lion's nose is the point that's measured, and its body is behind it
      const k3 = eio((t - s.wt(6) + .1) / .8); let n = l, h = [m[0] - l[0], m[1] - l[1]]; if (k3 > 0) { const p = prog(t), cm = CH.man(p); let q = CH.lion(p), aim = go(go(CH.man(0), CH.man(1), eio((t - J.go + .15) / .4)), CH.man(2), eio((t - J.same2 + .15) / .4));
        if (t > J.short - .2) { const g_ = lerp(lerp(1.3, .42, eio((t - J.c1) / (J.never - J.c1))), .95, eio((t - s.wt(12) + .2) / .8)); q = [cm[0] - .97 * g_, cm[1] + .243 * g_]; aim = cm; }
        const dx = aim[0] - q[0], dz = aim[1] - q[1], d = Math.hypot(dx, dz) || 1, R_ = .78 * small(t); h = [dx / d, dz / d]; m = go(m, cm, k3); l = go(l, [q[0] - h[0] * R_, q[1] - h[1] * R_], k3); n = go(n, q, k3); }
      return [m, l, n, h]; };
    s.sfx.push({ n: 'pop', t: J.lion, g: .4 }, { n: 'wrong', t: J.cut + .25, g: .4 }, { n: 'swish', t: J.go, g: .5 }, ...[J.same2, J.third - .2, J.quarter - .2].map(t => ({ n: 'swish', t, g: .4 })), ...N(10, i => ({ n: 'tick', t: J.grow + i * .25, g: .3 })));
    const li2 = lionFig(); li2.jaw.scale.setScalar(1); li2.hd.add(poly([[-.22, 0], [.22, 0], [0, -.34]], .03, CM, 0, -.17, .2), ...[-1, 1].map(q => S(.02, BK, q * .06, -.25, .235, 1))); s.add(li2);
    const him = guest(s, 'y', { x: 340, y: 560, h: 205 });
    const k0 = sign_(s, 'MAVEN SECURITIES', 'Lion in the arena #457', 4.0, 2.2, .075), cam = (x, z, h, el = 58) => ({ at: [x, 0, z], el, h });
    const [mc, lc] = where(J.never - .2);
    orbit(s, [[{ t: 0 }, { at: [0, 4.0, 2.2], h: 6.04 }, 0], [{ t: .95 }, cam(0, 0, 12.2), 1.8], [4, cam(0, 0, 13), 1], ['5+-.3', cam(.2, .2, 12), 1.1], ['6+-.3', cam(-.1, -.78, 7.8), 1], [8, cam(0, -.95, 9), 1], [9, cam(0, 0, 11.6, 68), 1], ['9@shorter', cam(.35, -.55, 6.2, 66), 1.1], [11, cam((mc[0] + lc[0]) / 2, (mc[1] + lc[1]) / 2, 7.4, 60), 1.4], [12, cam(0, 0, 12.6, 62), 1]], .1);
    return t => { const k = him(t); const [m, l, , hd] = where(t), [m0, l0] = where(t - .08), [m1, l1] = where(t + .08);
      const face = (o, p, a, b, look, ph) => { const vx = b[0] - a[0], vz = b[1] - a[1], v = Math.hypot(vx, vz), sp = cl(v / .12); o.position.set(p[0], 0, p[1]); o.rotation.y = v > .015 ? Math.atan2(vx, vz) : Math.atan2(look[0] - p[0], look[1] - p[1]); o.legs.forEach((g_, i) => g_.rotation.x = sp * .7 * sin(t * 13 + (i % 3 ? PI : 0) + ph)); return sp; };
      face(man, m, m0, m1, l, 0); face(lion, l, l0, l1, m, 1); if (t > s.wt(6) + .7) lion.rotation.y = Math.atan2(hd[0], hd[1]); const q = pop(t, .9); man.scale.setScalar(1.3 * q * small(t)); lion.scale.setScalar(1.15 * pop(t, J.lion - .5) * small(t)); man.visible = k < .5; lion.visible = k < .5 && !(t > J.short - .2 && t < J.c1 - .5); lion.tail.rotation.y = .5 * sin(t * 3);
      li2.visible = k > 0; if (k > 0) { place(s, t, li2, { x: lerp(1300, 805, k), y: 610, h: 200, unit: .5, up: .55, yaw: -.4, near: .57 }); li2.jaw.position.y = -.12 - .03 * (1 + sin(t * 5)); } };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, p = s.prog(t), [m, l, n_] = s.where(t), Mm = P(at3(m, 1.05)), Ll = P(at3(l, 1.0));
    const flat_ = (q, y = .03) => at3(q, y);
    if (t > J.lion && !past(4)) { k.tag('you', Mm, 'w', { dy: -45, k: on('2@lion', .3), z: 46 }); k.tag('lion', Ll, 'w', { dy: -45, k: on('2@lion', .3), z: 46 }); }
    if (t > J.same && !past(3)) k.tag('same speed', P([0, .1, 0]), 'r', { k: on('2@same', .3), z: 58 });
    // round the edge
    if (t > J.run && !past(6)) { const th = s.edge(t), c = q => [q * cos(q), 0]; const arc = N(30, i => { const a = th * i / 29; return [2.25 * cos(a), .03, 2.25 * sin(a)]; }); k.path(arc, BK, 9, { dash: [18, 16], casing: null }); k.path(N(30, i => { const a = th * i / 29, r = 2.25 * sin(a); return [r * cos(a), .03, r * sin(a)]; }), 'r', 10); k.line([0, .03, 0], flat_(m), CM, 6);
      if (t > J.cut + .25) { const q = P(at3(m, .6)); ring(k, q[0], q[1], 120, 100, cl((t - J.cut - .25) / .3), 11); k.tag('cut off!', q, 'r', { dy: -170, k: cl((t - J.cut - .25) / .3), z: 60 }); } }
    if (t > J.dont && t < J.look) { const q = P([2.6, .2, 0]); k.cross(q[0] - 40, q[1], 55, 'r', cl((t - J.dont) / .3), 15); }
    // the right angle: a triangle. Your run is one side, the lion's way is the long side
    const L1 = CH.L(1), end = CH.man(1), m0 = CH.m[0], l0 = CH.lion(0), hyp = Math.hypot(end[0] - l0[0], end[1] - l0[1]), part = [lerp(l0[0], end[0], L1 / hyp), lerp(l0[1], end[1], L1 / hyp)], q_ = a => cl((t - a) / .3);
    const mid = (a, b) => P(flat_([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], .06));
    if (t > J.look && !past(8)) {
      if (t > J.say4) { const Q_ = [m0, l0, end].map(q => P(flat_(q, .03))); k.pts(Q_, BK, 0, { close: 1, fill: 'rgba(255,248,232,.75)', casing: null }); }
      k.line(flat_(m0, .06), flat_(l0, .06), BK, t > J.gap ? 14 : 7, { k: on('6@Look', .4), dash: [16, 14], casing: CR });
      if (t > J.pick) { const c = P([0, .05, 0]); disc2(g, c[0], c[1], 16 * back(q_(J.pick)), BK, CR, 6); if (t < J.say4) { const v = CH.u[0], a = P(flat_(m0, .06)), o = P(flat_([m0[0] - v[0] * L1 * .8, m0[1] - v[1] * L1 * .8], .06)); k.arrow(a[0], a[1], o[0], o[1], BK, 7, { k: q_(J.pick), h: 28, dash: [14, 12] }); k.cross(o[0], o[1], 30, 'r', q_(J.pick + .4), 11); k.tag('the middle', c, 'w', { dy: 62, k: q_(J.mid - .2), z: 46 }); } }
      if (t > J.side) { const a = P(flat_(m0, .06)), b = P(flat_(end, .06)); k.arrow(a[0], a[1], b[0], b[1], 'r', 15, { k: on('6@sideways', .4), h: 40 }); }
      if (t > J.right) { const v = CH.u[0], d = [l0[0] - m0[0], l0[1] - m0[1]], n = Math.hypot(...d), e = .22, a = [m0[0] + d[0] / n * e, m0[1] + d[1] / n * e], b = [a[0] + v[0] * e, a[1] + v[1] * e], c = [m0[0] + v[0] * e, m0[1] + v[1] * e]; k.path([a, b, c].map(q => flat_(q, .06)), 'r', 8, { k: on('6@right', .3) }); }
      if (t > J.say4) k.tag('4 m', mid(m0, end), 'r', { dx: 105, k: q_(J.say4), z: 62 });
      if (t > J.its) { k.line(flat_(l0, .06), flat_(end, .06), BK, 14, { k: q_(J.its), casing: CR }); }
      if (t > J.those) { k.line(flat_(l0, .06), flat_(part, .06), 'r', 15, { k: cl((t - J.those) / .6), casing: CR }); k.tag('its 4 m', mid(l0, part), 'r', { dx: -125, dy: -10, k: q_(J.those + .2), z: 52 }); }
      if (t > J.gap) { k.tag('the gap', mid(m0, l0), 'w', { dy: 66, k: q_(J.gap), z: 52 }); const a = P(flat_(part, .06)), b = P(flat_(end, .06)); ring(k, b[0], b[1], 34, 28, q_(J.gap), 8); ring(k, a[0], a[1], 16, 14, q_(J.gap), 8, 'w'); k.tag(t > J.go + .5 ? 'not there!' : 'still short', mid(part, end), t > J.go + .5 ? 'r' : 'w', { dx: -150, dy: -20, k: q_(J.gap + .35), z: 52 }); }
      }
    // the runs so far, each with its size
    if (past(8) && p > 0 && !past(10)) { const n = Math.ceil(p); for (let i = 0; i < n; i++) k.line(flat_(CH.m[i]), flat_(i + 1 <= p ? CH.m[i + 1] : m), 'r', 11, { casing: CR });
      for (let i = 0; i <= n && i < 5; i++) { const q = P(flat_(CH.m[i])); if (i <= p + .02) disc2(g, q[0], q[1], 11, BK, CR, 4); }
      if (t > J.look2 && t < J.nearer) k.line(flat_(m, .06), flat_(n_, .06), BK, 7, { dash: [16, 14], casing: CR });
      if (t > J.nearer && t < J.short) { const r0 = Math.hypot(...m), u = [m[0] / r0, m[1] / r0]; const a = P(flat_(m)), b = P(flat_([u[0] * RA, u[1] * RA])); k.path(N(61, i => [r0 * cos(i * TAU / 60), .03, r0 * sin(i * TAU / 60)]), BK, 6, { k: q_(J.nearer), dash: [14, 14], casing: CR }); k.arrow(a[0], a[1], b[0], b[1], 'r', 12, { k: q_(J.nearer), h: 32 }); k.tag('closer to the wall', [540, 860], 'r', { k: q_(J.nearer), z: 56 }); }
      if (t > J.short) { const cen = [.8, -.62]; [[0, J.short + .5, '1'], [1, J.half, '1/2'], [2, J.third, '1/3'], [3, J.quarter, '1/4']].forEach(([i, a, str]) => { if (t < a) return; const c = mid(CH.m[i], CH.m[i + 1]), o = P(flat_(cen)), dx = c[0] - o[0], dy = c[1] - o[1], d = Math.hypot(dx, dy) || 1, far = i ? 78 : 66; k.tag(str, [c[0] + dx / d * far, c[1] + dy / d * far], 'r', { k: q_(a), z: 58 }); }); } }
    // all the runs end to end, and the little steps they take you towards the wall
    if (past(10) && !past(11)) { const a = q_(s.wt(10)); g.save(); g.globalAlpha *= a; g.fillStyle = '#fff8e8'; g.strokeStyle = BK; g.lineWidth = 7; g.beginPath(); g.roundRect(34, 318, 1012, 570, 26); g.fill(); g.stroke(); g.restore();
      const box = (x, y, w, h, c) => { g.save(); g.fillStyle = c; g.strokeStyle = BK; g.lineWidth = 4; g.beginPath(); g.rect(x, y, w, h); g.fill(); g.stroke(); g.restore(); };
      word(g, 'all your runs, end to end', [540, 372], 52, BK, a);
      const shown = [J.sum, J.sum3, J.sum4].filter(v => t >= v).length, n = t < J.grow ? shown + 1 : Math.max(4, Math.min(40, p)); let x = 66; for (let i = 2; i <= n + .001; i++) { const w = 280 / i; box(x, 420, w, 92, i % 2 ? '#9c1c08' : '#c4230d'); if (i <= 4) word(g, `1/${i}`, [x + w / 2, 466], 40, CR); x += w; }
      if (t > J.grow) { k.arrow(x, 466, Math.min(1030, x + 60), 466, 'r', 16, { h: 34 }); k.tag('never stops growing', [540, 564], 'r', { k: q_(J.grow), z: 54 }); }
      if (t > J.bit) { const c = q_(J.bit); word(g, 'how far each takes you to the wall', [540, 648], 44, BK, c);
        g.save(); g.globalAlpha *= c; g.strokeStyle = BK; g.lineWidth = 7; g.setLineDash([14, 14]); g.beginPath(); g.moveTo(70, 735); g.lineTo(940, 735); g.stroke(); g.restore(); box(940, 685, 70, 100, BK); word(g, 'wall', [975, 818], 40, BK, c); word(g, 'you', [96, 818], 40, BK, c);
        let y = 70; for (let i = 2; i <= 14; i++) { const w = 578 * (1 / (i * i)) / .645, e = cl((t - (i === 2 ? J.bit + .2 : J.shr + (i - 3) * .16)) / .2); if (e <= 0) break; box(y, 706, w * e, 58, i % 2 ? '#9c1c08' : '#c4230d'); y += w; }
        if (t > J.nog) { k.arrow(y + 14, 736, 926, 736, 'r', 9, { k: q_(J.nog), h: 26 }); k.tag('never there', [(y + 940) / 2, 828], 'r', { k: q_(J.nog), z: 52 }); } } }
    if (past(11) && !past(12)) { k.line(flat_(m, .3), flat_(n_, .3), 'r', 12); k.tag('closer...', [540, 370], 'r', { k: on('11@closer', .3), z: 62 }); if (past('11@never')) k.tag('never there', P(at3(m, 0)), 'w', { dy: 170, k: on('11@never', .3), z: 60 }); }
  },
});
// ------------------------------------------------------------------ 108 · a great painted plate on the wall of a party. Black line = they know each other, cream dashes = never met
const HEX = i => [2.0 * sin(i * TAU / 6), 1.55 * cos(i * TAU / 6)], PEN = i => [1.85 * sin(i * TAU / 5), 1.6 * cos(i * TAU / 5)];
const guestFig = i => { const c = i % 2 ? CM : BK, d = i % 2 ? BK : CM; const o = G(poly([[-.27, -.5], [.27, -.5], [.17, .1], [-.17, .1]], .16, c, 0, 0, -.08), B(.56, .05, .18, d, 0, -.46, -.08), rod([-.14, -.3, .09], [-.07, .08, .09], .016, d), rod([.06, -.34, .09], [.04, -.02, .09], .016, d), S(.19, CM, 0, .31, .02, 2), S(.2, BK, 0, .37, -.06, 2), ...[-1, 1].map(q => S(.019, BK, q * .068, .32, .205, 1)), T(.06, .016, BK, 0, .27, .2, 12, {}, PI).rz(PI));
  if (i === 0) o.add(T(.17, .035, CM, 0, .46, 0, 20).rx(PI / 2.6)); if (i === 1) o.add(S(.1, BK, 0, .58, -.05, 1)); if (i === 2) o.add(poly([[-.14, 0], [.14, 0], [0, -.26]], .08, BK, 0, .2, .13)); if (i === 3) o.add(...[-1, 1].map(q => S(.09, BK, q * .2, .24, -.02, 1))); if (i === 4) o.add(C(.02, .17, .2, BK, 0, .49, -.02, 16), T(.16, .022, CM, 0, .51, -.02, 20).rx(PI / 2)); if (i === 5) o.add(B(.4, .06, .08, CM, 0, .42, .12), S(.07, BK, .2, .5, 0, 1));
  const cup = G(C(.11, .02, .09, CM, 0, 0, 0, 16), C(.015, .015, .08, CM, 0, -.08, 0, 8), C(.06, .06, .015, CM, 0, -.09, 0, 12), T(.11, .012, BK, 0, .09, 0, 18).rx(PI / 2)); cup.position.set(.24, -.1, .12); o.add(cup, rod([.13, .02, .09], [.23, -.14, .11], .03, BK)); return o; };
const PAIR = [...N(6, i => N(i, j => [j, i])).flat()];
F.QQ108 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Probability'], mood: 'day', look: LOOK, post: vase(clay), music: 'folk*.45', cy: [800, 930, 590], y0: 920, rowH: 56, chipZ: 38,
  facts: [['2@2', 'any 2', 'know each other, or not'], ['3@3', 'want', '3 who all do', 'r'], ['3@Or', 'or', '3 who never met', 'r']],
  work: [['6@friends', '5 in a ring: no 3 either way'], ['7@least', '6: one has {r|3} of the same kind'], ['8@friends', 'any 2 of them know: 3 friends'], ['9@strangers', 'none do: 3 strangers']], answer: ['11@6', '6 people'],
  cast: { g: ['s2 h:long/brown t:robe/white l:white f:brown lash nomark', 6, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] }, acts: { 12: 'g:nerv+hold', 13: 'g:sad+hold' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; s.add(B(40, 40, .2, '#8d857b', 0, -20, -1.1));
    s.add(C(2.62, 2.62, .2, '#a39a8f', 0, 0, 0, 90).rx(PI / 2).at(0, 0, -.5), T(2.62, .09, BK, 0, 0, -.3, 110), T(2.42, .025, BK, 0, 0, -.28, 100), ...N(48, i => { const a = i * TAU / 48; return B(.13, .13, .03, i % 2 ? BK : CM, 0, -.065, 0).at(2.52 * sin(a), 2.52 * cos(a) - .065, -.27).rz(-a); }));
    // a garland above and wine jars below
    s.add(...N(23, i => { const a = -1.15 + i * .105; return S(.13, i % 2 ? BK : '#c4bbae', 3.0 * sin(a), 3.0 * cos(a), -.5, 1).sc(1, .6, .5).rz(-a + (i % 2 ? .5 : -.5)); }));
    const men = N(6, i => { const m = guestFig(i); s.add(m); return m; });
    const lines = PAIR.map(() => { const solid = rod([0, 0, 0], [0, 1, 0], .042, BK), dash = N(9, () => { const d = rod([0, 0, 0], [0, 1, 0], .062, CM); s.add(d); return d; }); s.add(solid); return { solid, dash }; });
    const J = s.J = { two: w(2, '2'), know: w(2, 'know'), dont: w(2, "don't"), three: w(3, '3'), all: w(3, 'know'), or: w(3, 'Or'), never: w(3, 'never'), how: w(4), five: w(6, '5'), ring: w(6, 'ring', -.2), only: w(6, 'only'), nf: w(6, 'friends'), ns: w(6, 'strangers'), six: w(7, '6'), pick: w(7, 'Pick'), other: w(7, '5'), least: w(7, 'least'), or3: w(7, 'or'), say: w(8, '3'), any: w(8, 'any'), made: w(8, 'friends'), none: w(9, 'none'), str: w(9, 'strangers'), flip: w(10, 'other'), away: w(10, 'away'), ans: w(11, '6') };
    // where everybody stands
    const where = s.where = (i, t) => { const two = [[-1.25, -.3], [1.25, -.3]], tri = [[-1.4, -.85], [1.4, -.85], [0, 1.2]]; const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
      let p = i < 2 ? two[i] : i === 2 ? tri[2] : HEX(i); if (i < 3) p = mix(p, tri[i], eio((t - J.three + .3) / .5)); p = mix(p, HEX(i), eio((t - J.how) / .6)); if (i < 5) p = mix(p, PEN(i), eio((t - w(6) + .1) / .6)); return mix(p, HEX(i), eio((t - J.six + .2) / .6)); };
    const born = s.born = i => i < 2 ? J.two + i * .12 - .6 : i === 2 ? J.three - .2 : i < 5 ? J.how + (i - 3) * .15 : J.how + .3;
    // which line each pair has: 0 none, 1 they know, 2 never met. and how much of it is drawn
    const ringAdj = (a, b) => (b - a) === 1 || (b - a) === 4;
    s.edge = (a, b, t) => { const q = (t0, d = .35) => cl((t - t0) / d), k = `${a}${b}`;
      if (t < J.three - .3) { if (k !== '01') return [0, 0]; if (t > J.dont) return [2, q(J.dont)]; return t > J.know ? [1, q(J.know)] : [0, 0]; }
      if (t < J.how) { if (b > 2) return [0, 0]; if (t > J.never - .3) return [2, q(J.never - .3)]; return t > J.all ? [1, q(J.all)] : [0, 0]; }
      if (t < s.wt(6)) return [0, 0];
      if (t < J.six - .2) { if (b > 4) return [0, 0]; return ringAdj(a, b) ? (t > J.ring ? [1, q(J.ring)] : [0, 0]) : (t > J.only ? [2, q(J.only, .5)] : [0, 0]); }
      const mine = a === 0, inner = [1, 3, 5].includes(a) && [1, 3, 5].includes(b), know = [1, 3, 5].includes(b);
      if (t >= s.gst - .2) return mine ? [2, 1] : [0, 0];
      if (t >= J.flip) { if (mine && know) return [2, q(J.flip, .5)]; if (inner) return t > J.flip + .9 ? [a === 1 && b === 3 ? 1 : 2, q(J.flip + .9)] : [0, 0]; return [0, 0]; }
      if (mine) { if (t < J.other) return [0, 0]; if (t >= J.say && !know) return [0, 0]; if (t < J.least) return [1, q(J.other + b * .08)]; return [know ? 1 : 2, 1]; }
      if (inner) { if (t >= J.none) return [2, q(J.none + .15)]; if (t >= J.any && a === 1 && b === 3) return [1, q(J.any + .2)]; return [0, 0]; }
      return [0, 0]; };
    s.sfx.push(...N(6, i => ({ n: 'pop', t: born(i), g: .25 })), ...[J.know, J.all, J.ring, J.other, J.any, J.none, J.flip].map(t => ({ n: 'slide', t, g: .3 })), { n: 'wrong', t: J.nf + .2, g: .3 }, { n: 'bell', t: J.made, g: .35 }, { n: 'bell', t: J.str, g: .35 });
    const her = guest(s, 'g', { x: 540, y: 570, h: 225 }); const cup = G(C(.15, .03, .12, CM, 0, 0, 0, 20), C(.02, .02, .1, CM, 0, -.1, 0, 8), C(.09, .09, .02, CM, 0, -.12, 0, 14), T(.15, .018, BK, 0, .12, 0, 22).rx(PI / 2)).at(0, .72, .46); s.P.g.root.add(cup); s.P.g.head.add(T(.29, .04, CM, 0, .16, 0, 26).rx(PI / 2));
    const k0 = sign_(s, 'EY', 'Friends or strangers #108', 3.7, 2.0, .09), cam = (y, h) => ({ at: [0, y, 0], el: 0, h });
    orbit(s, [[{ t: 0 }, { at: [0, 3.7, 2.0], h: 6.04 }, 0], [{ t: .95 }, cam(0, 10.8), 1.8], [4, cam(0, 11), 1], ['6+-.8', cam(.05, 14.6), 1.1]], .08);
    return t => { her(t); men.forEach((m, i) => { const [x, y] = where(i, t); m.position.set(x, y, .05); m.scale.setScalar(1.35 * pop(t, born(i))); m.visible = t > born(i); m.rotation.z = .03 * sin(t * 2 + i * 2); });
      PAIR.forEach(([a, b], n) => { const [type, q] = s.edge(a, b, t), A = where(a, t), Bp = where(b, t), P_ = u => [lerp(A[0], Bp[0], u), lerp(A[1], Bp[1], u), -.16]; const L = lines[n]; L.solid.visible = type === 1 && q > 0; if (L.solid.visible) setRod(L.solid, P_(0), P_(q));
        L.dash.forEach((d, i) => { const u0 = (i + .2) / 9, u1 = Math.min(q, (i + .75) / 9); d.visible = type === 2 && u1 > u0; if (d.visible) setRod(d, P_(u0), P_(u1)); }); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const pt = i => { const [x, y] = s.where(i, t); return P([x, y, .05]); };
    const tri = (ids, q, c = 'r', lw = 12) => { if (q <= 0) return; const A = ids.map(pt); for (let i = 0; i < 3; i++) { const a = A[i], b = A[(i + 1) % 3], d = Math.hypot(b[0] - a[0], b[1] - a[1]), e = Math.min(.3, a[3] * .5 / d); k.seg(lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[0], b[0], lerp(e, 1 - e, cl(q))), lerp(a[1], b[1], lerp(e, 1 - e, cl(q))), c, lw, { casing: CR }); } };
    const mid = () => P([0, 0, 0]);
    if (t > J.know && t < J.three - .3) k.tag(t > J.dont ? 'never met' : 'know each other', P([0, .55, .1]), t > J.dont ? 'r' : 'w', { k: cl((t - J.know) / .3), z: 54 });
    if (t > J.all && t < J.how) k.tag(t > J.never - .3 ? '3 strangers' : '3 friends', P([0, -1.95, .1]), 'r', { k: cl((t - J.all) / .3), z: 58 });
    if (past(4) && !past(6)) k.tag('how many?', P([0, 0, .2]), 'r', { k: on(4, .3), z: 76 });
    // the ring of 5: try every trio, each is mixed
    if (past(6) && t < J.six - .2) { if (t < J.ring) k.tag('5?', mid(), 'r', { k: on('6@5', .3), z: 90 });
      if (t > J.nf - .35) { const L = t < J.ns - .35 ? [[0, 1, 2], [0, 1, 3], [1, 2, 3], [2, 3, 4]] : [[0, 2, 4], [1, 3, 4], [0, 2, 3], [1, 2, 4]], t0 = t < J.ns - .35 ? J.nf - .35 : J.ns - .35, n = Math.min(3, Math.floor((t - t0) / .4)); tri(L[n], 1, 'r', 11); const c = mid(); k.cross(c[0], c[1], 38, 'r', 1, 12); }
      if (t > J.nf) k.tag('no 3 friends', [225, 865], 'r', { k: cl((t - J.nf) / .3), z: 46 }); if (t > J.ns) k.tag('no 3 strangers', [840, 865], 'r', { k: cl((t - J.ns) / .3), z: 46 }); }
    // six
    if (t > J.six && t < J.pick) k.tag('6?', mid(), 'r', { k: cl((t - J.six) / .3), z: 90 });
    if (t > J.pick && t < J.flip) { const a = pt(0); ring(k, a[0], a[1], a[3] * .5, a[3] * .66, cl((t - J.pick) / .35), 11); }
    if (t > J.other && t < J.least) for (let i = 1; i < 6; i++) { const a = pt(0), b = pt(i); word(g, String(i), [lerp(a[0], b[0], .66), lerp(a[1], b[1], .66)], 60, CR, cl((t - J.other - i * .08) / .2)); }
    if (t > J.least && t < J.say) { k.tag('3 they know', [240, 865], 'r', { k: cl((t - J.least) / .3), z: 54 }); if (t > J.or3) for (const i of [2, 4]) { const a = pt(0), b = pt(i), m = [lerp(a[0], b[0], .55), lerp(a[1], b[1], .55)]; ring(k, m[0], m[1], 40, 40, 1, 7); } }
    if (t > J.say && t < J.none) for (const i of [1, 3, 5]) { const a = pt(i); ring(k, a[0], a[1], a[3] * .45, a[3] * .6, cl((t - J.say) / .3), 8); }
    if (t > J.made - .3 && t < J.none) { tri([0, 1, 3], cl((t - J.made + .3) / .4)); k.tag('3 friends', [250, 865], 'r', { k: cl((t - J.made + .1) / .3), z: 64 }); }
    if (t > J.str - .3 && t < J.flip) { tri([1, 3, 5], cl((t - J.str + .3) / .4)); k.tag('3 strangers', [250, 865], 'r', { k: cl((t - J.str + .1) / .3), z: 64 }); }
    if (t > J.flip + 1.2 && t < s.gst) { tri([0, 3, 5].map(i => i), 0); tri(t > J.flip + 2 ? [1, 3, 5] : [1, 3, 5], 0); tri([0, 1, 5], cl((t - J.flip - 1.2) / .4)); k.tag(past(11) ? '6 is enough' : '3 strangers again', [250, 865], 'r', { k: cl((t - J.flip - 1.2) / .3), z: 58 }); }
  },
});
export default F;
