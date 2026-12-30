// b8 village 1: ten model houses in a ring round a pond in the snow, a postman who leaves footprints, and one long walk that fits any house. Runs on core/lesson.mjs
import { G, B, R, C, S, T, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, guest, plate, rich, widthOf } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const F = {}, O = (at, el, wd, fov = 12, az = 0) => ({ at, az, el, h: wd * 16 / 9, fov });
const LOOK = { sun: [-.7, .8, .45], key: [1.02, .96, .88], sky: [.48, .56, .76], ground: [.42, .46, .6], bgt: [.62, .76, .95], bgb: [.84, .9, .98], bloom: .03, vig: .08, sat: 1.15, ao: .85, aor: .3, blur: 0 };
const sign = (firm, title) => G(plate(firm, title, 3.4, 2.1, { bg: '#ffffff', c: '#0f2b57', c2: '#d0342a', frame: '#c0392b', res: 420, d: .1, fz: .072 }), ...[-1, 1].map(q => C(.08, .08, 2.4, '#8a5f3c', q * 1.3, -3.3, -.08, 8)));
const fir = (x, z, k) => G(C(.05, .07, .2, '#6b4a30', 0, 0, 0, 6), ...[0, 1, 2].map(i => C(0, .42 - i * .09, .42, i % 2 ? '#2f7f63' : '#276e58', 0, .14 + i * .25, 0, 9)), C(0, .14, .17, '#ffffff', 0, .84, 0, 9)).at(x, 0, z).sc(k);
// ---- the ring. House 0 is nearest us, house 5 is opposite it. A house's place along the walk can be any whole number: 7, -3 and -13 are all house 7
const HR = 3.0, PR = 2.14, AR = 1.62, TH = i => i * TAU / 10, at3 = (i, r, y = 0) => [r * sin(TH(i)), y, r * cos(TH(i))], mod = i => ((i % 10) + 10) % 10;
const WALL = ['#f2d9a6', '#cfe0f4', '#f4c3b4', '#d5ead0', '#e6d3ee'];
const house = i => { const roof = c => G(poly([[-.56, 0], [.56, 0], [0, .42]], .74, c, 0, .6, 0), poly([[-.25, .24], [0, .44], [.25, .24], [0, .32]], .8, '#ffffff', 0, .6, 0));
  const plain = roof('#7c8aa6'), been = roof('#e0453a'), wins = c => [-1, 1].flatMap(q => [-1, 1].map(z => B(.17, .17, .02, c, q * .27, .24, z * .315)));
  const dark = G(...wins('#33436b')), lit = G(...wins('#ffcf3a!'));
  const g = G(B(.88, .6, .6, WALL[i % 5]), plain, been, dark, lit, B(.2, .34, .03, '#7a4a2c', 0, 0, .31), B(.2, .34, .03, '#7a4a2c', 0, 0, -.31), B(.12, .32, .12, '#b0583c', .27, .74, -.1), B(.15, .05, .15, '#ffffff', .27, 1.04, -.1));
  g.position.set(...at3(i, HR)); g.rotation.y = TH(i) + PI;
  return { g, set(v) { plain.visible = dark.visible = !v; been.visible = lit.visible = v; } }; };
const flag = () => { const cloth = poly([[0, 0], [.82, -.25], [0, -.52]], .06, '#ffa600!', .03, 1.36, 0); return G(C(.05, .055, 1.38, '#33405c', 0, 0, 0, 8), S(.1, '#ffd23f', 0, 1.4, 0, 1), cloth); };
const beside = i => { const [x, , z] = at3(i, HR + .1); return [x + .62 * cos(TH(i)), 0, z - .62 * sin(TH(i))]; };
const postman = () => { const legs = [-1, 1].map(q => { const l = G(B(.1, .26, .12, '#22304d', 0, -.26, 0)); l.position.set(q * .085, .26, 0); return l; }); const o = G(...legs, C(.15, .23, .46, '#d0342a', 0, .22, 0, 12), S(.17, '#e9b48c', 0, .86, 0, 2), C(.19, .19, .05, '#1d2b52', 0, .97, 0, 14), C(.13, .15, .13, '#1d2b52', 0, 1.01, 0, 14), B(.14, .03, .12, '#1d2b52', 0, .98, .17), ...[-1, 1].map(q => S(.027, '#1c2033', q * .065, .88, .158, 1)), R(.2, .28, .3, '#a8722e', .23, .28, 0, .05), B(.13, .09, .02, '#ffffff', .23, .52, .12)); o.legs = legs; return o; };
const card = (k, p, str, c, { q = 1, z = 46, a = 1, bg = '#ffffff', tc } = {}) => { if (q <= 0 || a <= 0) return; const { g, S: K } = k, v = p.length === 3 ? k.P(p) : p, w = widthOf(g, K, str, z, K.num) + z * .8, h = z * 1.34, e = Math.max(.01, q >= 1 ? 1 : back(q)); g.save(); g.globalAlpha *= a; g.translate(v[0], v[1]); g.scale(e, e); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = bg; g.fill(); g.strokeStyle = k.C(c); g.lineWidth = 6; g.stroke(); rich(g, K, str, 0, z * .03, z, { al: 'center', font: K.num, c: tc || k.C(c) }); g.restore(); };

F.QQ537 = lesson({
  skin: SK.village, n: 13, ask: 4, feats: ['Probability', 'Brainteasers', 'Interview questions'], mood: 'snow', look: LOOK, music: 'folk*.5', cy: [820, 965, 702], y0: 1045, rowZ: 44, rowH: 58, chipZ: 38, ansH: 84,
  facts: [['2@10', '', '10 houses in a ring'], ['2@next', 'each go:', 'next door'], ['2@random', '', 'left or right', 'b'], ['3@all', 'until:', 'all 10']],
  cast: { f: ['s3 h:bob/brown lash t:hoodie/purple l:navy f:brown nomark', 0, -40, 0, { to: 'cam', arm: 'cross' }] }, acts: { 12: 'f:flat+shrug', 13: 'f:flat+cross' },
  work: [['6@next', '1. wait till he’s next door'], ['7@round', '2. he must go all the way round'], ['8@same', 'any house: {r|the same walk}'], ['10@9', '9 houses could be last']], answer: ['11@1', '1 in 9'], bullet: 0,
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the snow, the pond, the trodden way past the doors
    s.add(B(60, .3, 60, '#eaf1fb', 0, -.3, 0));
    s.add(C(1.22, 1.22, .03, '#ffffff', 0, 0, 0, 48), C(1.08, 1.08, .03, '#2f8fe0', 0, .012, 0, 48));
    for (const [x, z, r] of [[-.45, -.25, .4], [.35, .35, .3], [.3, -.5, .18]]) s.add(B(r, .005, .045, '#bfe6ff', x, .043, z));
    s.add(T(PR, .2, '#d8e3f3', 0, -.17, 0, 80).rx(PI / 2));
    const rr = rng('b8pines'); let n = 0; for (let i = 0; i < 600 && n < 58; i++) { const x = (rr() - .5) * 17, z = (rr() - .5) * 19, d = Math.hypot(x, z); if (d < 4.6 || (z > 2 && abs(x) < 3.5) || (z < -3 && z > -7 && abs(x) < 2.6)) continue; s.add(fir(x, z, .7 + rr() * .6)); n++; }
    const hs_ = N(10, i => { const h = house(i); s.add(h.g); return h; });
    const flags = N(2, () => { const f = flag(); s.add(f); f.visible = false; return f; });
    const man = postman(); s.add(man);
    // the walk: [time, place]. He only ever steps to the house next door
    const X = s.X = { in: w(2, 'postman') - .2, each: w(2, 'Each') - .1, left: w(2, 'left') - .15, right: w(2, 'right') - .1, keep: w(3, 'keeps') - .1, all: w(3, 'all') - .2, last: w(4, 'last') - .15, opp: w(4, 'opposite') - .3, start: w(4, 'started') - .2,
      wait: w(6, 'Wait') - .1, next: w(6, 'next') - .1, first: w(6, 'first') - .1, l7: w(7) - .1, cant: w(7, 'cant') - .15, round: w(7, 'round') - .6, other: w(7, 'other') - .2,
      now: w(8, 'Now') - .1, pick: w(8, 'pick') - .1, next8: w(8, 'next') - .2, same: w(8, 'same') - .2, all8: w(8, 'All') - .1, side8: w(8, 'side') + .1,
      l9: w(9) - .1, every: w(9, 'every') - .1, beside: w(9, 'beside') - .2, started9: w(9, 'started') - .1, l10: w(10) - .1, nine: w(10, '9') - .2, one: w(10, 'one') - .2, ans: w(11, 'answer') - .1, quip: s.u[11].s - .42 };
    const keys = [[0, 0]]; let cur = 0; const go = (t0, to, dur) => { const last = keys[keys.length - 1][0]; t0 = Math.max(t0, last); keys.push([t0, cur], [t0 + dur, to]); cur = to; };
    const run = (t0, t1, to) => { const d = to > cur ? 1 : -1, m = abs(to - cur), dt = (t1 - t0) / m; N(m, i => go(t0 + i * dt, cur + d, dt * .92)); };
    go(X.left, 1, .7); go(X.right, 0, .7); run(X.keep, Math.max(X.keep + 2.4, w(3, '10', 0) + .4), -2); run(X.last - 1.4, X.last - .1, 1);
    [2, 1, 2, 3, 4].forEach((to, i) => { const dt = (X.first - X.wait) / 5; go(X.wait + i * dt, to, dt * .9); });
    run(X.round, X.other + .9, -4);
    go(X.next8, -3, .8);
    run(X.all8, X.side8 + .9, -11);
    go(X.l10, -10, 1.0);
    const where = t => { let p = 0, mv = 0; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (t >= b) p = y; else { if (t > a) { const u = (t - a) / (b - a); p = lerp(x, y, u); mv = x !== y ? 1 : 0; } else p = x; break; } } return [p, mv]; };
    // footprints: two rows of dents, laid where he has walked
    const prints = []; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (x === y) continue; N(5, j => { const u = (j + .5) / 5, q = lerp(x, y, u), side = j % 2 ? 1 : -1, m = D(.06, '#8ea6cc', 0, 0, 0, 10); m.position.set(...at3(q, PR + side * .085, .036)); m.rotation.x = -PI / 2; m.rotation.z = TH(q); m.scale.set(1.45, 1, 1); s.add(m); prints.push([lerp(a, b, u), m]); }); }
    // which roofs he has been to since the count last began
    const RESET = [0, X.now, X.l9]; const seen = t => { const t0 = t >= X.l9 ? X.l9 : t >= X.now ? X.now : 0, v = new Set(); if (t0 === 0 && t > X.in) v.add(0); for (const [a, x] of keys) if (a <= t && a >= t0) v.add(mod(Math.round(x))); if (t0 === X.now && t >= X.next8 + .8) v.add(7); return v; };
    s.my = { where, seen };
    // the long way round: from next door to the flag, all the way to its other side. Drawn for house 5, then turned for any other
    const arc = G(); const M = 56, dash = N(M, i => { const q = 4 - 8 * i / (M - 1), m = B(.2, .05, .11, '#8a35d8', ...at3(q, AR, .03)); m.rotation.y = TH(q); arc.add(m); return m; });
    const head = G(poly([[-.26, -.2], [.26, 0], [-.26, .2]], .07, '#8a35d8', 0, 0, 0)); head.children[0].rotation.x = -PI / 2; arc.add(head); const dot = C(.17, .17, .07, '#8a35d8', ...at3(4, AR, .02), 20); arc.add(dot); s.add(arc);
    // which house the flag is on. The walk turns with it
    const hops = [[0, 5], [X.pick, 8], [X.every, 2], [X.every + .9, 6], [X.beside, 1]];
    const turn = t => { let v = 5; for (let i = 1; i < hops.length; i++) { const [a, h] = hops[i]; if (t < a) break; let d = mod(h - hops[i - 1][1]); if (d > 5) d -= 10; v += d * eio((t - a) / (i === 1 ? 1.1 : .55)); } return v; };
    s.my.turn = turn;
    s.sfx.push(...keys.filter((k, i) => i % 2 === 1).map(([t]) => ({ n: 'tick', t, g: .3 })), { n: 'pop', t: X.opp, g: .45 }, { n: 'swish', t: X.round, g: .35 }, { n: 'whoosh', t: X.pick, g: .4 }, { n: 'swish', t: X.every, g: .3 }, { n: 'swish', t: X.beside, g: .3 }, { n: 'ding', t: X.ans, g: .4 });
    const bd = sign('IMC TRADING', 'The last house #537'); bd.position.set(0, 3.2, 3.4); s.add(bd);
    const top = O([0, .35, .05], 47, 9.0), quip = O([-.35, .7, -2.6], 24, 5.4);
    orbit(s, [[{ t: 0 }, O([0, 3.2, 3.4], 6, 4.2, 30), 0], [{ t: 1.05 }, top, 1.7], [{ t: X.quip }, quip, 1.0]], .07);
    const lady = guest(s, 'f', { from: 'right', x: 835, y: 650, h: 215, yaw: -.3, keep: 1 });
    return t => { lady(t);
      const k = ei((t - 1.3) / .8); bd.position.y = 3.2 - 7 * k; bd.visible = k < 1;
      const [p, mv] = where(t), v = seen(t); hs_.forEach((h, i) => h.set(t > X.l10 ? (t >= X.quip ? false : i === 0) : v.has(i)));
      man.visible = t < X.quip + .2; man.position.set(...at3(p, PR, mv ? .05 * abs(sin(p * PI * 4)) : 0)); man.rotation.y = .25 * sin(TH(p)) * -1; man.legs.forEach((l, i) => l.rotation.x = mv ? .6 * sin(p * PI * 6 + i * PI) : 0);
      // only the walk being talked about keeps its footprints
      const from = t >= X.l10 ? X.l10 : t >= X.l9 ? 1e9 : t >= X.all8 ? X.all8 : t >= X.now ? 1e9 : t >= X.wait ? X.wait : 0;
      prints.forEach(([a, m]) => m.visible = a <= t && a >= from && t < X.quip);
      const H = turn(t), fon = t > X.opp && (t < X.l10); const H2 = t > X.started9 - .9 && t < X.l10;
      flags[0].visible = fon; flags[0].position.set(...beside(H)); flags[0].scale.setScalar(Math.max(.01, back(cl((t - X.opp) / .4))));
      flags[1].visible = t >= X.quip; flags[1].position.set(...beside(5));
      // the walk: drawn out as he's told to take it, then it only ever turns
      const g1 = eio((t - X.round) / Math.max(.6, X.other - X.round)), show = t > X.round && t < X.l10, n_ = Math.round(M * g1);
      arc.visible = show; arc.rotation.y = TH(H - 5); dash.forEach((m, i) => m.visible = i < n_); const q = 4 - 8 * g1; head.visible = g1 > .04; head.position.set(...at3(q, AR, .08)); head.rotation.y = TH(q) + PI; dot.visible = g1 > 0;
    };
  },
  draw(k) {
    const { g, t, s } = k, X = s.X, q = (a, d = .3) => cl((t - a) / d), { where, seen, turn } = s.my;
    const inner = (i, r = 1.72, y = .25) => at3(i, r, y);
    const ring = (i, c, a = 1, r = .72) => k.pts(N(33, j => k.P([at3(i, HR)[0] + r * cos(TAU * j / 32), .05, at3(i, HR)[2] + r * sin(TAU * j / 32)])), c, 9, { a });
    if (t > X.in && t < X.each + 2) card(k, inner(0, 1.7), 'start here', 'r', { q: q(X.in), z: 42 });
    // left or right, at random
    if (t > X.each && t < X.right + .9) { for (const [d, str, a] of [[1, 'right', X.right], [-1, 'left', X.left]]) { const lit = t > a - .05; const pts = N(9, j => at3(d * (.18 + .62 * j / 8), PR + .02, .1)); k.path(pts, 'b', lit ? 13 : 8, { k: q(X.each) }); const e = k.P(pts[8]), r = k.P(pts[7]); k.arrow(r[0], r[1], e[0] + (e[0] - r[0]), e[1] + (e[1] - r[1]), 'b', lit ? 13 : 8, { k: q(X.each + .2), h: 34 }); card(k, inner(d * 1.3, 1.1, .2), str, 'b', { q: q(a), z: 40 }); } }
    if (t > X.keep && t < X.wait) card(k, [0, .2, 0], `been to ${seen(t).size} of 10`, 'w', { q: q(X.keep), z: 40 });
    // the question: the house opposite
    if (t > X.opp && t < X.wait) { card(k, inner(5, 1.75), 'last?', 'g', { q: q(X.opp), z: 46 }); ring(5, 'g', q(X.opp)); }
    if (t > X.start && t < X.wait) card(k, inner(0, 1.6), 'start', 'r', { q: q(X.start), z: 42 });
    // wait until he's next door
    if (t > X.next && t < X.l7) { ring(5, 'g', 1); ring(4, 'b', q(X.next)); card(k, inner(4, 1.45), 'next door', 'b', { q: q(X.next), z: 42 }); }
    if (t > X.first && t < X.l7) card(k, [0, .2, .2], 'first time', 'b', { q: q(X.first), z: 42 });
    if (t > X.cant && t < X.now) { const p = k.P([at3(5, HR)[0], .45, at3(5, HR)[2]]); ring(5, 'r', 1); if (t < X.round) { k.cross(p[0] + 100, p[1] - 10, 30, 'r', q(X.cant)); card(k, inner(5, 1.6), 'not yet', 'r', { q: q(X.cant), z: 42 }); } }
    if (t > X.other && t < X.now) { ring(6, 'p', q(X.other)); if (t < X.other + 1.0) card(k, [0, .2, .2], 'its other side', 'p', { q: q(X.other), z: 42 }); if (t > X.other + 1.0) card(k, inner(5, 1.75), 'last!', 'g', { q: q(X.other + 1.0), z: 44 }); }
    // any other house: the same walk, turned
    if (t > X.pick + 1.1 && t < X.l9) { ring(8, 'g', 1); if (t > X.next8 + .7 && t < X.all8 + .8) card(k, inner(7, 1.2), 'next door', 'b', { q: q(X.next8 + .7), z: 40 }); if (t > X.side8) { ring(9, 'p', q(X.side8)); card(k, [0, .2, .2], 'its other side', 'p', { q: q(X.side8), z: 42 }); card(k, inner(8, 1.7), 'last!', 'g', { q: q(X.side8 + .7), z: 44 }); } }
    if (t > X.same && t < Math.min(X.all8 + 1.6, X.side8 - .05)) card(k, [0, .2, .1], 'same shape', 'p', { q: q(X.same), z: 42 });
    if (t > X.every && t < X.beside) card(k, [0, .2, .1], 'fits every house', 'p', { q: q(X.every), z: 40 });
    if (t > X.beside && t < X.l10) { ring(1, 'g', 1); ring(9, 'g', q(X.beside + .2)); card(k, [0, .2, .1], 'even these two', 'g', { q: q(X.beside), z: 40 }); }
    if (t > X.started9 && t < X.l10) card(k, inner(0, 1.8), 'start', 'r', { q: q(X.started9), z: 40 });
    // nine houses, one of them is last
    if (t > X.l10 && t < X.quip) { card(k, inner(0, 1.75), 'start', 'r', { q: q(X.l10 + .2), z: 40 });
      N(9, j => { const i = j + 1, a = X.nine + j * .1; if (t < a) return; const lit = t > X.one && t < X.ans && Math.floor((t - X.one) * 6) % 9 === j; if (t < X.ans) card(k, inner(i, 1.95), String(i), 'w', { q: q(a), z: 46, bg: lit ? '#ffc400' : '#ffffff' }); else card(k, inner(i, 1.95), '1/9', 'r', { q: q(X.ans + j * .06), z: 46 }); }); }
  },
});
export default F;
