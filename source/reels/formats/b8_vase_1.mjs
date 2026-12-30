// b8 vase 1: two archers painted round a big jar, a man holding the target, and one round as a bar in thirds (filter: vase). The jar is 3D; the painted figures are drawn sharp on its belly. Runs on core/lesson.mjs
import { G, B, C, S, T, lathe, N, sin, cos, PI, TAU, cl, lerp, eio, eo, ei, back } from '../../core/base2.mjs'; import { lesson, orbit, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from '../styles/vase.mjs';
const LOOK = { sun: [-.5, .8, .8], key: [1.2, 1.18, 1.14], sky: [.5, .5, .52], ground: [.42, .40, .39], bgt: [.30, .29, .28], bgb: [.30, .29, .28], bloom: 0, vig: 0, ao: .3, aor: .2, sat: 1 }; const FIN = { ...SK.vase.fin, back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; } }; const skin = { ...SK.vase, fin: FIN }; const F = {};
const BK = '#1c110d', CR = '#f8e8c6', RED = '#a81e0c', CLAY = '#e39a5e';

// ---- the painting, in picture pixels: u right of the middle, v down from the middle of the free space
const sheet = k => { const { g, P } = k; const o = P([0, 0, 0]), m = (P([1, 0, 0])[0] - o[0]) / 100; return { o, m, paint(fn) { g.save(); g.translate(o[0], o[1]); g.scale(m, m); g.lineJoin = g.lineCap = 'round'; fn(); g.restore(); }, at: (u, v) => [o[0] + u * m, o[1] + v * m] }; };
const line = (g, pts, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
const shape = (g, pts, c, edge, w = 6) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (edge) { g.strokeStyle = edge; g.lineWidth = w; g.stroke(); } g.fillStyle = c; g.fill(); };
const disc = (g, x, y, r, c, edge, w = 5) => { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, TAU); if (edge) { g.strokeStyle = edge; g.lineWidth = w; g.stroke(); } if (c) { g.fillStyle = c; g.fill(); } };
const words = (g, str, x, y, z, c, q = 1, halo = CR) => { if (q <= 0) return; g.save(); g.translate(x, y); const e = q >= 1 ? 1 : Math.max(.01, back(q)); g.scale(e, e); g.font = `${z}px Serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (halo) { g.strokeStyle = halo; g.lineWidth = z * .28; g.strokeText(str, 0, 0); } g.fillStyle = c; g.fillText(str, 0, 0); g.restore(); };
// an arrow with its point at x, y, flying at angle a
const arrowAt = (g, x, y, a, len = 118, al = 1) => { if (al <= 0) return; g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(a); line(g, [[-len, 0], [-8, 0]], CR, 13); line(g, [[-len, 0], [-8, 0]], BK, 7); shape(g, [[6, 0], [-20, -11], [-20, 11]], BK, CR, 3); for (const q of [-1, 1]) shape(g, [[-len, 0], [-len - 20, q * 16], [-len + 16, q * 16], [-len + 34, 0]], BK, CR, 3); g.restore(); };
// an archer in profile. feet at x, y; dir 1 = faces right. draw 0..1 = how far the string is pulled
const BOW = [72, -176];
const archer = (g, x, y, dir, c, draw, nocked, sway) => {
  const inc = c === BK ? CR : BK, edge = c === BK ? CR : BK;
  g.save(); g.translate(x, y); g.scale(dir, 1);
  for (const [a, b] of [[[-12, -104], [-46, -8]], [[10, -104], [44, -8]]]) { line(g, [a, [(a[0] + b[0]) / 2 + 9, (a[1] + b[1]) / 2], b], edge, 31); line(g, [a, [(a[0] + b[0]) / 2 + 9, (a[1] + b[1]) / 2], b], c, 23); line(g, [b, [b[0] + 24, -6]], edge, 22); line(g, [b, [b[0] + 24, -6]], c, 15); }
  shape(g, [[-30, -192], [26, -192], [22, -130], [34, -86], [-36, -86], [-24, -132]], c, edge, 7);
  line(g, [[-32, -100], [30, -100]], inc, 5); line(g, [[-26, -132], [22, -132]], inc, 7); for (let i = -2; i <= 2; i++) line(g, [[i * 12, -98], [i * 14, -88]], inc, 3);
  // quiver
  line(g, [[-34, -190], [-52, -124]], edge, 24); line(g, [[-34, -190], [-52, -124]], c, 17); for (const q of [-9, 2, 13]) line(g, [[-34 + q * .5, -190], [-26 + q, -218]], BK, 5);
  // a Greek helmet in profile: brush crest close over the dome, cheek guard, eye slot
  const hc = c === BK ? '#3a2118' : '#7c1408';
  g.beginPath(); g.arc(-2, -232, 58, PI * .86, PI * 1.82); g.arc(-2, -232, 40, PI * 1.82, PI * .86, true); g.closePath(); g.strokeStyle = edge; g.lineWidth = 6; g.stroke(); g.fillStyle = CR; g.fill();
  for (let i = 0; i <= 8; i++) { const a = PI * (.93 + i * .103); line(g, [[-2 + 42 * cos(a), -232 + 42 * sin(a)], [-2 + 55 * cos(a), -232 + 55 * sin(a)]], BK, 3.5); }
  line(g, [[-4, -200], [-4, -184]], edge, 26); line(g, [[-4, -200], [-4, -184]], c, 18);
  g.beginPath(); g.moveTo(-40, -194); g.quadraticCurveTo(-48, -270, -2, -272); g.quadraticCurveTo(36, -270, 36, -232); g.lineTo(33, -196); g.lineTo(14, -186); g.lineTo(10, -206); g.lineTo(-16, -200); g.closePath(); g.strokeStyle = edge; g.lineWidth = 6; g.stroke(); g.fillStyle = hc; g.fill();
  shape(g, [[8, -238], [34, -238], [34, -226], [14, -226]], CR); disc(g, 24, -232, 4, BK);
  // bow arm, bow and string
  const pull = lerp(BOW[0] - 30, 8, draw);
  line(g, [[0, -180], [BOW[0], BOW[1]]], edge, 23); line(g, [[0, -180], [BOW[0], BOW[1]]], c, 16);
  g.beginPath(); g.moveTo(46, -266); g.quadraticCurveTo(118, -176 + sway, 46, -86); g.strokeStyle = CR; g.lineWidth = 16; g.stroke(); g.strokeStyle = BK; g.lineWidth = 9; g.stroke();
  line(g, [[46, -266], [pull, BOW[1]], [46, -86]], BK, 3.5);
  if (nocked) arrowAt(g, pull + 112, BOW[1], 0, 108);
  // string arm
  line(g, [[-8, -184], [-40, -158], [pull, BOW[1]]], edge, 22); line(g, [[-8, -184], [-40, -158], [pull, BOW[1]]], c, 15); disc(g, pull, BOW[1], 10, c, edge, 4);
  g.restore();
};
// the man who holds the target. open = mouth, fear 0..1
const SH = [0, -112];
const holder = (g, y, open, fear, t) => {
  g.save(); g.translate(0, y);
  for (const q of [-1, 1]) { line(g, [[q * 20, -70], [q * 30, -6]], CR, 34); line(g, [[q * 20, -70], [q * 30, -6]], BK, 26); line(g, [[q * 30, -6], [q * 52, -6]], BK, 18); }
  const hx = fear * 2 * sin(t * 23);
  g.save(); g.translate(hx, 0);
  disc(g, 0, -232, 54, CR, BK, 8);
  g.beginPath(); g.arc(0, -240, 58, PI, TAU); g.closePath(); g.fillStyle = BK; g.fill(); line(g, [[-58, -240], [58, -240]], BK, 12); g.beginPath(); g.moveTo(-13, -292); g.quadraticCurveTo(-20, -330, 0, -336); g.quadraticCurveTo(20, -330, 13, -292); g.closePath(); g.fillStyle = CR; g.fill(); g.strokeStyle = BK; g.lineWidth = 6; g.stroke(); shape(g, [[-7, -240], [7, -240], [7, -204], [-7, -204]], BK);
  for (const q of [-1, 1]) { disc(g, q * 20, -221, 9 + 5 * fear, '#fff8e8', BK, 4); disc(g, q * 20 - q * fear * 2, -221, 4.5, BK); line(g, [[q * 34, -238 + 2 * fear], [q * 10, -238 - 9 * fear]], BK, 6); }
  g.beginPath(); g.ellipse(0, -194, 14, 4 + 13 * open + 3 * fear, 0, 0, TAU); g.fillStyle = BK; g.fill();
  if (fear > .3) { g.beginPath(); g.moveTo(55, -235); g.quadraticCurveTo(70, -212, 58, -208); g.quadraticCurveTo(46, -212, 55, -235); g.fillStyle = '#fff8e8'; g.fill(); g.strokeStyle = BK; g.lineWidth = 3; g.stroke(); }
  g.restore();
  // the shield is the target
  disc(g, SH[0], SH[1], 82, BK, CR, 7); disc(g, SH[0], SH[1], 66, CR); disc(g, SH[0], SH[1], 48, BK); disc(g, SH[0], SH[1], 31, CR); disc(g, SH[0], SH[1], 15, RED);
  for (const q of [-1, 1]) disc(g, q * 80, SH[1] + 4, 17, CR, BK, 6);
  g.restore();
};

F.QQ536 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Probability', 'Interview questions'], mood: 'day', look: LOOK, post: vase(clay), music: 'epic*.4', cy: [800, 935, 645], y0: 990, rowZ: 43, rowH: 53,
  facts: [['2@1', 'red hits', '1 in 3', 'r'], ['2@1#2', 'black hits', '1 in 2'], ['3@first', '', 'red shoots first'], ['3@wins', '', 'first hit wins']],
  work: [['7@1', 'one round, red wins: {r|1/3}'], ['8@black#3', 'black wins: ', '8@1', '{r|1/3} as well'], ['9@both', 'both miss: 1/3, ', '9@again', 'start again'], ['10@equally', 'red and black: {r|equally likely}']], answer: ['11@half', 'red wins: 1/2'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the jar: foot, belly, shoulder and neck, turned on a wheel
    const jar = G(); const part = (pts, c) => jar.add(lathe(pts, c, 0, 0, 0, 72));
    part([[2.2, -6.6], [2.6, -6.2], [1.8, -5.6]], '#17110f'); part([[1.8, -5.6], [3.9, -4.4], [4.7, -3.6]], '#8c847c'); part([[4.7, -3.6], [4.95, -2.9]], '#17110f'); part([[4.95, -2.9], [5.15, -1], [5.2, 1], [5.0, 2.7], [4.7, 3.5]], '#9b938b'); part([[4.7, 3.5], [4.2, 4.3], [3.0, 5.0]], '#17110f'); part([[3.0, 5.0], [1.9, 5.5], [1.7, 7.0], [2.4, 7.6], [2.3, 7.9]], '#17110f');
    const rings = G(); for (const [y, r] of [[-3.3, 4.85], [3.9, 4.48]]) N(56, i => { const a = TAU * i / 56; rings.add(B(.3, .3, .08, '#fff8e8', r * sin(a), y - .15, r * cos(a)).ry(a)); }); jar.add(rings);
    for (const q of [-1, 1]) jar.add(T(1.15, .22, '#17110f', q * 3.1, 5.6, 0, 20));
    jar.position.set(0, 0, -6.4); s.add(jar);
    const sg = G(plate('SIG', 'The worse archer #536', 8.6, 4.6, { bg: '#fff8ea', c: '#17110f', c2: '#17110f', frame: '#17110f', res: 230, fz: .082, lw: .5 })); s.add(sg); s.bnr = t => { const k = ei((t - 1.15) / 1.0); sg.position.set(0, 17 * k, 3); sg.visible = k < 1; };
    const X = s.X = { in: w(2, '2') - .2, red: w(2, 'Red') - .1, r3: w(2, '1') - .2, black: w(2, 'Black') - .1, b2: w(2, '1', 0) , first: w(3, 'Red') - .1, wins: w(3, 'wins') - .2,
      one: w(6, 'one') - .2, s1: w(6, 'shot') - .5, s2: w(6, 'each') - .25, r7: w(7, 'Red') - .1, hit: w(7, '1') - .35, other: w(8, 'other') - .1, miss8: w(8, 'misses') - .6, shot8: w(8, 'black') - .2, half: w(8, 'half') - .5, bw: w(8, 'black#3') - .2,
      last: w(9, 'last') - .1, m9a: w(9, 'both') - .5, again: w(9, 'again') - .2, start: w(9, 'start') - .2, dead: w(10, 'miss') - .2, help: w(10, 'help') - .2, eq: w(10, 'equally') - .5, ans: w(11, 'half') - .15, fair: w(11, 'fair') - .2, zoom: s.u[11].s - .9, thunk: s.u[11].s - .35 };
    X.b2 = w(2, '1#2') - .2;
    s.sfx.push(...[X.r3, X.b2, X.s1, X.s2, X.hit, X.miss8, X.half, X.m9a].map(t => ({ n: 'swish', t, g: .4 })), { n: 'thud', t: X.hit + .45, g: .5 }, { n: 'thud', t: X.half + .45, g: .5 }, { n: 'whoosh', t: X.again, g: .4 }, { n: 'slide', t: X.eq, g: .4 }, { n: 'thud', t: X.thunk + .4, g: .6 });
    orbit(s, [[{ t: 0 }, { at: [0, 0, 0], h: 19.2, fov: 9 }, 0], [{ t: X.zoom }, { at: [0, 1.45, 0], h: 8.8, fov: 9 }, .9]], .04);
    return t => { rings.rotation.y = .03 * t + TAU * 2 / 56 * 7 * eio((t - X.again) / 1.3); };
  },
  draw(k) {
    const { g, t, s } = k, X = s.X, o = sheet(k); const q = (a, d = .3) => cl((t - a) / d);
    const FY = -18, RX = -370, BX_ = 370, AY = FY + BOW[1];
    // the shot that is in the air: which archer, when, and how it ends
    const shots = [ // [who, start, result, gone]
      [0, X.r3, 'miss', X.r3 + 1.3], [1, X.b2, 'miss', X.b2 + 1.3], [0, X.s1, 'short', X.r7], [1, X.s2, 'short', X.r7], [0, X.hit, 'hit', X.other], [0, X.miss8, 'miss', X.shot8 + .3], [1, X.half, 'hit', X.last], [0, X.m9a, 'miss', X.dead], [1, X.m9a + .55, 'miss', X.dead], [0, X.thunk, 'hit', 1e9]];
    const aim = who => shots.some(([a, t0]) => a === who && t > t0 - .5 && t < t0) || (who === 0 && t > X.first && t < X.one);
    o.paint(() => {
      g.globalAlpha = q(1.75, .3); // the sign has to be clear first
      // the ground line they stand on
      line(g, [[-500, FY + 4], [500, FY + 4]], BK, 12); line(g, [[-500, FY + 18], [500, FY + 18]], CR, 5);
      const quip = t > X.thunk;
      holder(g, FY, mouth(s, 'g', t), t > X.zoom ? 1 : .15, t);
      const d = who => cl((aim(who) ? 1 : .25));
      const dr = who => { let v = .2; for (const [a, t0] of shots) if (a === who && t > t0 - .45 && t < t0) v = .2 + .8 * eio((t - t0 + .45) / .35); if (who === 0 && t > X.first && t < X.one) v = .2 + .8 * eio((t - X.first) / .5); return v; };
      const free = who => !shots.some(([a, t0, , gone]) => a === who && t >= t0 && t < Math.min(gone, t0 + 1.2));
      // the one whose turn it is stands bright; the other steps back
      const turn = (t > X.r7 && t < X.shot8) || (t > X.first && t < s.u[3].s) ? 0 : (t > X.shot8 && t < X.last) ? 1 : -1;
      for (const [who, x, dir, c] of [[0, RX, 1, RED], [1, BX_, -1, BK]]) { g.save(); g.globalAlpha *= (turn >= 0 && turn !== who ? .45 : 1) * (1 - q(X.zoom, .35)); archer(g, x, FY, dir, c, dr(who), free(who) && t < X.zoom, 3 * sin(t * 1.4 + who * 2)); g.restore(); }
      // arrows
      for (const [who, t0, res, gone] of shots) { if (t < t0 || t >= gone) continue; const dir = who ? -1 : 1, x0 = who ? BX_ - 130 : RX + 130, p = cl((t - t0) / .45);
        if (res === 'hit') { const x = lerp(x0, SH[0] - dir * 20, p), y = lerp(AY, FY + SH[1] - 4, p); arrowAt(g, x, y, (dir > 0 ? 0 : PI) + dir * .1, p < 1 ? 118 : 80); }
        else if (res === 'short') { const x = lerp(x0, SH[0] - dir * 150, p), y = AY - 34 * sin(PI * p) + (who ? 6 : -6); arrowAt(g, x, y, (dir > 0 ? 0 : PI), 100); words(g, who ? '2' : '1', x - dir * 40, y - 48, 54, who ? BK : RED, 1); }
        else { // over the man's head, and into the ground on the far side
          const x = lerp(x0, SH[0] + dir * (who ? 185 : 215), p), y = lerp(AY, FY - 8, p * p) - 640 * p * (1 - p); const dx = SH[0] + dir * (who ? 185 : 215) - x0, dy = (FY - 8 - AY) * 2 * p - 640 * (1 - 2 * p); arrowAt(g, x, y, Math.atan2(dy, dx), 96, 1 - cl((t - gone + .25) / .25)); }
      }
      // who shoots when
      if (t > X.first + .2 && t < X.one + .3) { words(g, '1st', RX, FY - 312, 52, RED, q(X.first + .2)); words(g, '2nd', BX_, FY - 312, 52, BK, q(X.first + .6)); }
      // how often each one hits: one mark of three, one of two
      g.globalAlpha *= 1 - q(X.zoom, .35);
      if (t > X.red) { words(g, 'RED', RX, FY + 46, 40, RED, q(X.red)); }
      if (t > X.black) words(g, 'BLACK', BX_, FY + 46, 40, BK, q(X.black));
      const pips = (x, n, a, c) => { if (t < a) return; N(n, i => { const e = q(a + i * .1); if (e <= 0) return; const px = x + (i - (n - 1) / 2) * 36; disc(g, px, FY + 88, 13 * e, i === 0 ? c : CR, BK, 4); }); };
      pips(RX, 3, X.r3, RED); pips(BX_, 2, X.b2, BK);
    });
    // ---- one round, as a bar
    if (t > X.one && t < X.zoom + .2) o.paint(() => {
      g.globalAlpha = 1 - q(X.zoom, .2);
      const W = 780, x0 = -390, y0 = 104, H = 74, g2 = eio((t - X.eq) / .8), dead = q(X.dead, .4), out = q(X.help, .6);
      const third = lerp(W / 3, W / 2, g2), grow = q(X.one, .5);
      shape(g, [[x0 - 8, y0 - 8], [x0 + W * grow + 8, y0 - 8], [x0 + W * grow + 8, y0 + H + 8], [x0 - 8, y0 + H + 8]], BK);
      shape(g, [[x0, y0], [x0 + W * grow, y0], [x0 + W * grow, y0 + H], [x0, y0 + H]], CR);
      const cell = (a, b, c, al = 1) => { if (al <= 0 || b - a < 2) return; g.save(); g.globalAlpha *= al; shape(g, [[a, y0], [b, y0], [b, y0 + H], [a, y0 + H]], c, CR, 4); g.restore(); };
      const rk = eo((t - X.hit - .4) / .4), bk = eo((t - X.half - .4) / .4), mk = eo((t - X.last) / .4);
      if (rk > 0) cell(x0, x0 + third * rk, RED);
      if (bk > 0) cell(x0 + third, x0 + third + third * bk, BK);
      if (mk > 0 && out < 1) { const a = x0 + 2 * W / 3, b = a + W / 3 * mk; cell(a, b, CLAY, 1 - out); g.save(); g.globalAlpha *= 1 - out; g.beginPath(); g.rect(a, y0, b - a, H); g.clip(); for (let x = a - H; x < b; x += 34) line(g, [[x, y0 + H], [x + H, y0]], BK, 6); g.restore(); }
      if (t < X.hit) words(g, 'one round', 0, y0 + H / 2 + 2, 56, BK, q(X.one + .3));
      // after red's third: the two thirds that are left, and black takes half of them
      if (t > X.other && t < X.bw) { const a = x0 + W / 3, b = x0 + W; line(g, [[a + 6, y0 - 16], [a + 6, y0 - 30], [b - 6, y0 - 30], [b - 6, y0 - 16]], BK, 6); words(g, t < X.shot8 ? 'red misses: 2/3' : t < X.half ? 'black’s turn' : 'black hits half', (a + b) / 2, y0 - 58, 40, BK, q(X.other)); if (t > X.half) line(g, [[(a + b) / 2, y0 - 6], [(a + b) / 2, y0 + H + 6]], BK, 7); }
      const lab = (cx, top, sub, c, a, al = 1) => { if (t < a) return; g.save(); g.globalAlpha *= al; words(g, top, cx, y0 + H + 34, 50, c, q(a)); words(g, sub, cx, y0 + H + 76, 36, c, q(a)); g.restore(); };
      lab(x0 + third / 2, g2 > .6 ? '1/2' : '1/3', 'red wins', RED, X.hit + .5);
      lab(x0 + third * 1.5, g2 > .6 ? '1/2' : '1/3', 'black wins', BK, X.bw);
      lab(x0 + 2 * W / 3 + W / 6, '1/3', t > X.dead ? 'helps nobody' : 'both miss', BK, X.last + .2, 1 - out);
      // back to the start
      if (t > X.again && out < 1) { const e = eio((t - X.again) / .8), a = [x0 + W * 5 / 6, y0 - 12], b = [x0 + 40, y0 - 12], mid = [(a[0] + b[0]) / 2, y0 - 118]; const pts = N(31, i => { const u = i / 30 * e; return [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * mid[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * mid[1] + u * u * b[1]]; }); g.save(); g.globalAlpha *= 1 - out; line(g, pts, CR, 17); line(g, pts, BK, 10); const p = pts[30], r = pts[28], A = Math.atan2(p[1] - r[1], p[0] - r[0]); shape(g, [[p[0] + 12 * cos(A), p[1] + 12 * sin(A)], [p[0] - 26 * cos(A - .6), p[1] - 26 * sin(A - .6)], [p[0] - 26 * cos(A + .6), p[1] - 26 * sin(A + .6)]], BK, CR, 4); words(g, 'same again', mid[0], y0 - 82, 38, BK, q(X.start)); g.restore(); }
      if (t > X.fair) words(g, 'fair', 0, y0 - 40, 56, BK, q(X.fair));
    });
  },
});
export default F;
