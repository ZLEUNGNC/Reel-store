// Comic book: a height line at a theme park, a street of wheelie bins, ten hats in a circus ring. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, lathe, tube, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, THREE } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, guest, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
import { mat } from '../../core/gfx.mjs';
const K_ = '#15121a', WH = '#ffffff', OR = '#ff8a1f', GN = '#3ccf4e', RD = '#ef3329', YL = '#ffd92e'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bgt: [.98, .82, .28], bgb: [1, .92, .55], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, z = 0, az = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
const talk = (k, str, x, y, tx, ty, q, z = 60, c = K_) => { if (q <= 0) return; const { g } = k; g.save(); g.translate(x, y); const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.scale(e, e); g.font = `${z}px Bang`; const w = g.measureText(str).width / 2 + 30, h = z * .8; const shape = () => { g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, TAU); }, tail = () => { g.beginPath(); g.moveTo(-18, h * .7); g.lineTo(tx - x, ty - y); g.lineTo(20, h * .7); g.closePath(); }; g.lineJoin = 'round'; g.strokeStyle = K_; g.lineWidth = 14; shape(); g.stroke(); tail(); g.stroke(); g.fillStyle = WH; shape(); g.fill(); tail(); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .05); g.restore(); };
const star = (r, c, n = 11, d = .62) => poly(N(n * 2, i => { const a = TAU * i / (n * 2), q = r * (i % 2 ? d : 1.15); return [q * cos(a), q * sin(a)]; }), .03, c);
const burst = (o, t, t0, d = .5) => { const q = t - t0; o.visible = q > 0 && q < d; o.scale.setScalar(Math.max(.001, back(cl(q / .14)) * (1 - ei((q - d + .14) / .14)))); };
const wp = o => { const v = new THREE.Vector3(); o.updateMatrixWorld(true); o.getWorldPosition(v); return [v.x, v.y, v.z]; };

// ------------------------------------------------------------------ 339 · ten people in a height line at a theme park. A person is their height rank, 0 shortest to 9 (she wears heels)
const W9 = [2, 1, 0, 5, 4, 3, 8, 7, 6, 9], O0 = [6, 3, 8, 1, 5, 9, 2, 7, 0, 4], OA = [4, 1, 7, 2, 9, 5, 0, 8, 3, 6], OB = [5, 9, 2, 7, 8, 4, 6, 1, 3, 0];
const UPS = [1, 1, 1, 2, 2, 2, 3, 3, 3, 4], DNS = [1, 2, 3, 1, 2, 3, 1, 2, 3, 1];   // by place in the line W9
const KY = ['p0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'l'], X9 = j => (j - 4.5) * .65, SY = r => .62 + .09 * r, SX = r => .66 + .033 * r, HEEL = .24;
const LOOKS = ['s3 h:crop/brown t:tee/blue l:navy f:black', 's6 h:bob/black t:tee/green l:char f:white lash', 's1 h:spiky/blond t:tee/orange l:navy f:white', 's5 h:afro/black t:tee/yellow l:char f:white', 's2 h:pony/ginger t:tee/purple l:navy f:black lash', 's4 h:side/black t:hoodie/teal l:char f:brown', 's7 h:buzz/black t:tee/red l:navy f:white', 's1 h:curly/brown t:shirt/white l:char f:black', 's3 h:flat/black t:tee/navy l:brown f:white', 's2 h:long/blond t:dress/red l:char f:red lash'];
const ALL339 = KY.join('&');
F.QQ339 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.36, .72, .96], bgb: [.80, .93, 1] }, post: comic, music: 'funk*.55', cy: [930, 960, 618], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@10', '', '10 people', 'b'], ['2@different', '', 'all different heights', 'g'], ['3@4', '', '4 going up', 'n'], ['3@down', '', 'or 4 going down', 'r']],
  work: [['6@count', 'two scores: {n|up} and {r|down}'], ['9@never', 'no two pairs are the same'], ['10@9', 'only 1, 2, 3: just {b|9} pairs'], ['11@10', '{g|10} people, so someone has 4']], answer: ['12@yes', 'Yes, always'],
  cast: Object.fromEntries(KY.map((k, r) => [k, [LOOKS[r] + ' nomark', X9(W9.indexOf(r)), 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }]])),
  acts: { 1: `${ALL339}:smile+rest`, 4: `${ALL339}:think+rest`, 6: `${ALL339}:neutral+rest`, 10: `${ALL339}:worry+rest`, 12: `${ALL339}:happy+rest`, 13: 'l:smug+hips+look>cam', 14: 'l:grin+wave+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- a theme park: the queue for a ride. Grass, a paved strip, a coaster behind, a height board
    s.add(B(80, 1, 90, '#58c46a', 0, -1.3, 14), B(9, .06, 3.4, '#f2d9a8', 0, -.34, .3), B(7.2, .3, 1.5, '#d9a86a', 0, -.3, 0));
    const park = G(); s.add(park);
    const hump = x => 2.2 + 1.5 * sin(x * .55) + .5 * sin(x * 1.3 + 1), TX = N(41, i => -12 + i * .6);
    park.add(tube(TX.map(x => [x, hump(x), -6]), .11, RD), tube(TX.map(x => [x, hump(x) + .3, -6]), .05, RD), ...N(15, i => { const x = -10.5 + i * 1.5; return C(.07, .07, hump(x) + .3, WH, x, -.3, -6.1, 6); }));
    const car = G(R(.8, .45, .5, YL, 0, 0, 0, .14), ...[-.2, .2].map(q => S(.15, '#c98d62', q, .58, 0, 1))); park.add(car);
    park.add(...[[-5.8, '#ff6f91'], [5.8, '#8a5cd8']].map(([x, c]) => G(C(1.1, 1.1, 1.5, c, 0, -.3, 0, 10), C(0, 1.4, 1.1, WH, 0, 1.2, 0, 10), C(.03, .03, .7, K_, 0, 2.3, 0, 6), poly([[0, 0], [.55, .16], [0, .32]], .03, YL, 0, 2.7, 0)).at(x, 0, -3.2)));
    s.add(...N(6, i => S(.6 + (i % 3) * .2, WH, -9 + i * 3.6, 6.4 + (i % 2) * 1.1, -12, 1).sc(1.8, .7, .6)));
    // her heels
    const l = s.P.l.root; [-1, 1].forEach(q => l.add(G(poly([[-.14, .11], [-.14, .02], [-.05, -.01], [.09, -.21], [.15, -HEEL], [.26, -HEEL], [.25, -.18], [.15, -.11], [.07, .08]], .1, RD)).ry(-PI / 2).at(q * .11, 0, 0), C(.04, .014, HEEL + .02, RD, q * .11, -HEEL, -.12, 8)));
    const pads = N(10, () => { const m = G(C(.3, .3, .05, YL, 0, 0, 0, 20)); s.add(m); return m; });
    const J = s.J = { sA: w(2, 'order', -.3), upA: w(3, '4', -.1), sB: w(3, 'Or', -.15), dnB: w(3, 'down', -.2), sW: s.u[3].s - .1, give: w(6, 'score', -.2), find: w(6, 'Find', -.1), count: w(6, 'count', -.2), sh: w(6, 'shorter', -.2), lead: w(6, 'leading', -.1), three: w(6, '3', -.15), allUp: s.u[6].s - .05, second: w(7, 'second', -.2), same: w(7, 'same', -.1), longest: w(7, 'longest', -.1), allDn: w(7, 'down', -.1),
      p1: w(8, '2', -.2), tall: w(8, 'taller', -.1), join: w(8, 'join', -.15), big1: w(8, 'bigger', -.25), p2: w(8, 'shorter', -.3), big2: w(8, 'bigger#2', -.3), end7: s.u[8].s - .1, never: w(9, 'never', -.2), nine: w(10, '9', -.3), ten: w(11, '10', -.1), four: w(11, '4', -.15), yes: w(12, 'yes', -.2) };
    // who is picked out (by place in the line); everybody else is washed out
    s.picked = t => t > J.find && t < J.allUp ? [0, 3, 6] : t > J.same && t < J.allDn ? [0, 1, 2] : t > J.p1 && t < J.p2 ? [1, 4] : t >= J.p2 && t < J.end7 ? [3, 5] : null;
    const wash = mat('#9fb8d0'); const skins = KY.map(key => { const L = []; s.P[key].root.traverse(o => { if (!o.isMesh || Array.isArray(o.material)) return; const d = o.material.clone(); d.r = lerp(d.r, wash.r, .8); d.g = lerp(d.g, wash.g, .8); d.b = lerp(d.b, wash.b, .8); L.push([o, o.material, d]); }); return L; });
    const moves = [[J.sA, O0, OA], [J.sB, OA, OB], [J.sW, OB, W9]];
    const chosen = t => t > J.upA && t < J.sB ? [1, 2, 5, 8] : t > J.dnB && t < J.sW ? [9, 7, 4, 1] : t > J.yes && t < s.u[12].s - .5 ? [2, 5, 8, 9] : [];
    const at339 = s.at339 = (r, t) => { let x = X9(O0.indexOf(r)), z = 0, y = 0; for (const [t0, a, b] of moves) if (t >= t0) { const u = cl((t - t0 - r * .025) / .6); x = lerp(X9(a.indexOf(r)), X9(b.indexOf(r)), eio(u)); z = a.indexOf(r) !== b.indexOf(r) ? (b.indexOf(r) > a.indexOf(r) ? .7 : -.6) * sin(PI * u) : 0; y = .15 * sin(PI * u); }
      const j = W9.indexOf(r); for (const [t0, t1, pair] of [[J.p1, J.p2, [1, 4]], [J.p2, J.end7, [3, 5]]]) if (pair.includes(j) && t > t0 && t < t1 + .3) z += .55 * eio((t - t0) / .3) * (1 - eio((t - t1) / .3));
      if (chosen(t).includes(r)) y += .14 * abs(sin((t - J.upA) * 6)); return [x, y, z]; };
    s.chosen = chosen; s.top = (r, t) => { const [x, y, z] = at339(r, t); return [x, y + (r === 9 ? HEEL * SY(9) : 0) + 1.9 * SY(r), z]; };
    const q = guest(s, 'l', { x: 540, y: 440, h: 158, from: 'right', near: .5, yaw: -.45 });
    intro(s, sign_('SIG', 'Ten in a line #339'), 0, 4.2, 2.2);
    orbit(s, [[{ t: 0 }, { at: [0, 4.2, 2.2], h: 5.84 }, 0], [{ t: .95 }, cam(0, 1.45, 160, 6), 1.7], ['4+-.45', cam(0, 1.5, 158, 6), 1], [{ t: s.u[5].s - .2 }, cam(0, 1.75, 160, 6), 1.1], [{ t: s.u[8].s - .2 }, cam(0, 2.0, 150, 6), .8], [{ t: s.u[9].s - .2 }, cam(0, 3.0, 112, 5), 1.1]], .15);
    s.sfx.push(...moves.map(m => ({ n: 'swoop', t: m[0], g: .45 })), { n: 'pop', t: J.upA, g: .6 }, { n: 'pop', t: J.dnB, g: .6 }, { n: 'slideup', t: J.sh, g: .4 }, { n: 'pop', t: J.three, g: .6 }, { n: 'slidedown', t: J.allDn, g: .4 }, { n: 'pop', t: J.p1, g: .5 }, { n: 'pop', t: J.p2, g: .5 }, ...N(9, i => ({ n: 'tick', t: J.nine + i * .14, g: .4 })), { n: 'wrong', t: J.ten + .5, g: .4 }, { n: 'ding', t: J.four, g: .6 });
    return t => {
      const sink = eio((t - s.u[5].s + .4) / .8); park.position.y = -11 * sink; park.visible = sink < 1;
      const who = s.picked(t); skins.forEach((L, r) => { const dim = who && !who.includes(W9.indexOf(r)); L.forEach(([o, m, d]) => o.material = dim ? d : m); });
      car.position.set(-8 + ((t * 2.2) % 16), hump(-8 + ((t * 2.2) % 16)) + .3, -6);
      KY.forEach((key, r) => { const root = s.P[key].root, [x, y, z] = at339(r, t); root.visible = true; root.rotation.set(0, 0, 0); root.scale.set(SX(r), SY(r), SX(r)); root.position.set(x, y + (r === 9 ? HEEL * SY(9) : 0), z); pads[r].visible = chosen(t).includes(r); pads[r].position.set(x, 0, z); });
      if (t >= s.gst) q(t);   // before that she's just the tenth one in the line
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, quip = s.u[s.u.length - 2].s - .45; if (t > quip + .3 || t < 2.5) return; const near = 1 - cl((t - quip) / .3);
    const top = (r, up = .06) => { const [x, y, z] = s.top(r, t); return [x, y + up, z]; };
    const chain = (rs, c, t0, a = 1) => { if (t < t0) return; k.path(rs.map(r => top(r)), c, 13, { k: cl((t - t0) / .6), a: a * near }); rs.forEach((r, i) => { const p = P(top(r)); k.disc(String(i + 1), p[0], p[1] - 44, 32, c, { k: cl((t - t0 - i * .15) / .2), tc: WH, a: a * near }); }); };
    if (t > J.upA && t < J.sB) chain([1, 2, 5, 8], 'n', J.upA);
    if (t > J.dnB && t < J.sW) chain([9, 7, 4, 1], 'r', J.dnB);
    const fly = j => cl((t - J.nine - j * .14) / .45), R = 45;
    const head = (str, c, q) => k.tag(str, [540, 326], c, { k: q, z: 62 });
    const mid = j => P(top(W9[j], .02));
    const dot = (j, str, c, q, dy = -56, r = R, a = 1) => { const p = mid(j); k.disc(str, p[0], p[1] + dy, r, c, { k: q, tc: WH, a: a * near }); };
    // one score for everybody
    const row = (V, c, t0, t1) => { if (t < t0 || t > t1 + .25) return; N(10, j => dot(j, V ? String(V[j]) : '?', c, cl((t - t0 - j * .03) / .2), -56, R, 1 - cl((t - t1) / .2))); };
    // one person's score: the line that ends with them, counted
    const example = (rs, c, t0, times) => { if (t < t0) return; k.path(rs.map(j => top(W9[j], .02)), c, 13, { k: cl((t - t0) / .6), a: near * .9 }); rs.forEach((j, i) => dot(j, String(i + 1), c, cl((t - times[i]) / .25), -56, i === 2 ? R + 14 : R)); };
    row(null, 'n', J.give, J.find);
    if (t >= J.find && t < J.allUp) { if (t < J.count) dot(6, '?', 'n', cl((t - J.find) / .25), -56, R + 14); else { example([0, 3, 6], 'n', J.count, [J.sh, J.lead, J.three]); if (t < J.sh) dot(6, '?', 'n', 1, -56, R + 14); } head(t > J.three ? 'up score: 3' : t > J.sh ? '2 shorter lead up' : 'line going up to them', 'n', cl((t - J.find) / .25)); }
    row(UPS, 'n', J.allUp, J.second);
    if (t >= J.allUp && t < J.second) head('up scores', 'n', cl((t - J.allUp) / .25));
    if (t >= J.second && t < J.same) row(null, 'r', J.second, J.same);
    if (t >= J.same && t < J.allDn) example([0, 1, 2], 'r', J.same, [J.longest - .1, J.longest + .2, J.longest + .5]);
    row(DNS, 'r', J.allDn, J.p1 - .1);
    if (t >= J.second && t < J.p1) head(t > J.allDn ? 'down scores' : 'same, but going down', 'r', cl((t - J.second) / .25));
    // any two people: the second joins on the end of the first one's line
    const pair = (a, b, c, V, t0, t1, tj, ts) => { if (t < t0 || t >= t1) return; const A = mid(a), Bp = mid(b), y = Math.min(A[1], Bp[1]) - 190;
      if (t > tj) { const q = cl((t - tj) / .5); k.pts(N(Math.max(2, Math.round(24 * q) + 1), i => { const u = i / 24; return [lerp(A[0], Bp[0], u), lerp(A[1] - 110, Bp[1] - 110, u) - 80 * sin(PI * u)]; }), c, 13, { a: near }); if (q >= 1) k.arrow(lerp(A[0], Bp[0], .93), lerp(A[1] - 110, Bp[1] - 110, .93) - 17, Bp[0], Bp[1] - 110, c, 13, { a: near, h: 34 }); }
      dot(a, String(V[a]), c, cl((t - tj + .25) / .25)); dot(b, t < ts ? '?' : String(V[b]), c, cl((t - tj - .3) / .25), -56, t > ts ? R + 12 : R); };
    pair(1, 4, 'n', UPS, J.p1, J.p2, J.join, J.big1); pair(3, 5, 'r', DNS, J.p2, J.end7, J.p2 + .5, J.big2);
    if (t > J.p1 && t < J.p2) { if (t > J.big1) head('taller: up is bigger', 'n', cl((t - J.big1) / .25)); else if (t > J.tall) head('second one taller', 'g', cl((t - J.tall) / .25)); else head('pick any 2', 'g', cl((t - J.p1) / .25)); }
    if (t >= J.p2 && t < J.end7) head(t > J.big2 ? 'shorter: down is bigger' : 'second one shorter', t > J.big2 ? 'r' : 'g', 1);
    // both scores together: nobody has the same two
    if (t >= J.end7 && t < s.u[9].s) { N(10, j => { dot(j, String(UPS[j]), 'n', cl((t - J.end7 - j * .03) / .2), -140, 43); dot(j, String(DNS[j]), 'r', cl((t - J.end7 - .1 - j * .03) / .2), -50, 43);
      const q = t - J.never - j * .11; if (q > 0 && q < .45) { const p = mid(j); k.pts([[p[0] - 49, p[1] - 190], [p[0] + 49, p[1] - 190], [p[0] + 49, p[1] - 2], [p[0] - 49, p[1] - 2]], '#ffd92e', 10, { close: 1, a: near }); } }); }
    // the board: three up scores by three down scores
    if (t > s.u[9].s - .1) { const CW = 172, CH = 108, x0 = 540 - CW * 1.5 + 30, y0 = 352, a = near * cl((t - s.u[9].s + .1) / .3) * (1 - cl((t - at(12) - .1) / .3));
      if (a > 0) { g.save(); g.globalAlpha *= a; g.fillStyle = K_; g.fillRect(x0 - 76, y0 - 58, CW * 3 + 86, CH * 3 + 68); g.fillStyle = WH; g.fillRect(x0 - 68, y0 - 50, CW * 3 + 70, CH * 3 + 52); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '46px Bang';
        N(3, i => { g.fillStyle = '#0f8a45'; g.fillText('UP ' + (i + 1), x0 + CW * (i + .5), y0 - 22); g.fillStyle = '#e0211c'; g.fillText(String(i + 1), x0 - 36, y0 + CH * (i + .5)); });
        N(9, c => { const u = c % 3, d = Math.floor(c / 3); g.fillStyle = fly(u * 3 + d) >= 1 ? '#ffe98a' : '#eceef4'; g.fillRect(x0 + CW * u + 5, y0 + CH * d + 5, CW - 10, CH - 10); g.strokeStyle = K_; g.lineWidth = 5; g.strokeRect(x0 + CW * u + 5, y0 + CH * d + 5, CW - 10, CH - 10); }); g.restore(); }
      // each of the first nine flies into their own place
      N(9, j => { const u = UPS[j] - 1, d = DNS[j] - 1, p = P(top(W9[j], .02)), e = eio(fly(j)), cx = x0 + CW * (u + .5), cyy = y0 + CH * (d + .5); k.disc(String(UPS[j]), lerp(p[0], cx - 41, e), lerp(p[1] - 140, cyy, e), lerp(43, 40, e), 'n', { tc: WH, a }); k.disc(String(DNS[j]), lerp(p[0], cx + 41, e), lerp(p[1] - 50, cyy, e), lerp(43, 40, e), 'r', { tc: WH, a }); });
      // the tenth person: no place left for her
      const p = P(top(9, .02)), go = eio((t - J.ten - .1) / .5), back_ = eio((t - J.ten - 1) / .4), four = t > J.four; const qx = lerp(lerp(p[0], x0 + CW * 3 - 20, go), p[0], back_), qy = lerp(lerp(p[1] - 50, y0 + CH * 3 + 20, go), p[1] - 50, back_);
      if (!four) { k.disc('?', qx, qy, 46, 'p', { k: cl((t - s.u[9].s) / .2), tc: WH, a: near }); if (t > J.ten + .55 && t < J.ten + 1.1) k.cross(qx, qy, 46, 'r', cl((t - J.ten - .55) / .25), 16); }
      else { k.disc('4', p[0], p[1] - 60, 52, 'n', { k: cl((t - J.four) / .25), tc: WH, a: near }); if (t < J.yes) bam(g, 'A 4!', 935, 420, 84, YL, { k: back(cl((t - J.four) / .3)) }); } }
    if (t > J.yes) chain([2, 5, 8, 9], 'n', J.yes);
  },
});

// ------------------------------------------------------------------ 346 · fourteen wheelie bins on bin day morning
const N14 = 14, BX = i => (i - 6.5) * .8, PUSH = { 1: -1, 3: 1, 7: -1, 8: 1, 11: -1 };
// which way each bin ends up going, how far it tips (degrees), and when it starts, counted from the push of its group
const FALL = { 0: [-1, 88], 1: [-1, 56], 3: [1, 48], 4: [1, 17], 6: [-1, 17], 7: [-1, 48], 8: [1, 46], 9: [1, 25], 10: [-1, 25], 11: [-1, 46] };
F.QQ346 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.99, .66, .52], bgb: [1, .90, .70] }, post: comic, music: 'heist*.55', cy: [920, 960, 630], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@14', '', '14 bins', 'b'], ['2@5', '', '5 pushed', 'r'], ['3@second', '', 'one a second', 'n'], ['3@both', '', 'both sides: stays up', 'g']],
  work: [['7@away', 'pushed apart: {n|1} stays up'], ['8@3', 'gap of {b|3}: middle stays up'], ['9@2', 'gap of {b|2}: both go over'], ['10@2', 'far end: {n|2} never touched']], answer: ['11@4', '4 still standing'],
  cast: { m: ['s2 h:side/grey t:robe/purple l:char f:brown beard:grey nomark', -14, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'm:neutral+rest', 12: 'm:flat+shrug+look>cam', 13: 'm:smile+wave+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- the street: pavement, road in front, a row of houses with front doors and hedges behind
    s.add(B(60, 1, 30, '#8fce6a', 0, -1.1, -10), B(40, .1, 2.2, '#cfc6bd', 0, -.1, .1), B(40, .06, 3.6, '#5d5f6e', 0, -.14, 3), ...N(18, i => B(1.1, .02, .14, WH, -16 + i * 2, -.08, 3)), ...N(34, i => B(.04, .01, 2.2, '#a9a099', -16 + i, .001, .1)));
    const HC = ['#ef7a5a', '#6aa8e8', '#f2c14e', '#9bd17a', '#c78ad6', '#5cc4bc'];
    s.add(...N(8, i => { const x = -11.2 + i * 3.2; return G(B(2.7, 2.5, 1, HC[i % 6], 0, 0, 0), poly([[-1.55, 0], [1.55, 0], [0, 1.2]], 1.2, '#7b4a42', 0, 2.5, 0), B(.6, 1.2, .06, shade(HC[(i + 3) % 6], .7), -.6, 0, .52), ...[[.55, .35], [.55, 1.5], [-.6, 1.55]].map(([wx, wy]) => G(B(.66, .66, .05, WH, 0, 0, 0), B(.52, .52, .07, '#bfe6ff', 0, .07, 0)).at(wx, wy, .52))).at(x, 0, -3.6); }), S(.9, '#fff2a8', 5.5, 7.2, -14, 2));
    const bin = (c, lid) => G(R(.42, 1.12, .46, c, 0, .12, 0, .07), R(.5, .14, .54, lid, 0, 1.23, 0, .05), B(.36, .07, .08, K_, 0, 1.2, -.31), B(.3, .05, .02, shade(c, 1.35), 0, .92, .235), B(.3, .05, .02, shade(c, 1.35), 0, .8, .235), ...[-1, 1].map(q => C(.11, .11, .08, K_, 0, -.04, 0, 14).rz(PI / 2).at(q * .19 + .04, .11, -.14)), ...[-1, 1].map(q => B(.07, .14, .1, K_, q * .14, 0, .17)));
    const BN = N(N14, i => { const z = i === 9 ? .07 : i === 10 ? -.07 : 0; const up = bin('#3c4a78', '#2a355a'), down = bin('#e8673a', '#b94a26'), safe = bin('#f4c21f', '#c99a10'); const inner = G(up, down, safe).sc(1, 1.28, 1), o = G(inner); s.add(o); return { o, inner, up, down, safe, z }; });
    const J = s.J = { arrows: w(2, 'pushed', -.2), knock: w(3, 'knocks', -.2), both: w(3, 'both', -.3), gaps: w(6, 'gaps', -.2), g1: w(7, 'falling', -.2), g2: w(8, 'falling', -.2), g3: w(9, 'go', -.4), end: w(10, 'nobody', -.2), count: w(11, '4', -.5) };
    // when each bin starts going over, during the working
    const T0 = { 1: J.g1, 3: J.g1, 0: J.g1 + .5, 4: J.g2, 7: J.g2 - .0, 6: J.g2 + .5, 8: J.g3, 11: J.g3, 9: J.g3 + .45, 10: J.g3 + .45 }; T0[4] = J.g2; T0[3] = J.g1;
    const tip = (i, t) => { // [which way, degrees]
      let d = 0, a = 0; const f = FALL[i]; if (f && t > T0[i]) { d = f[0]; const u = cl((t - T0[i]) / .55); a = f[1] * ei(u) * 1; if (u >= 1) a = f[1] - 3 * abs(sin((t - T0[i] - .55) * 14)) * Math.exp(-(t - T0[i] - .55) * 6); }
      // little shows of the two rules, then everything stands up again
      const demo = (t0, dir, deg, len = 1.5) => { const u = t - t0; if (u <= 0 || u > len) return; d = dir; a = deg * ei(cl(u / .4)) * (1 - eio((u - len + .45) / .4)); };
      if (i === 3) demo(J.knock, 1, 36); if (i === 4) demo(J.knock + .4, 1, 30); if (i === 11) demo(J.both, 1, 17, s.u[3].s - J.both - .1); if (i === 13) demo(J.both, -1, 17, s.u[3].s - J.both - .1);
      if (i === 12 && t > J.both + .35 && t < J.both + 1.2) return [Math.sign(sin((t - J.both) * 30)) || 1, 4 * (1.2 - (t - J.both))];
      if (PUSH[i] && t > J.arrows && t < J.knock - .1) return [PUSH[i], 9 * sin(PI * cl((t - J.arrows) / .7))];
      return [d, a]; };
    s.tip = tip; s.T0 = T0;
    const q = guest(s, 'm', { x: 340, y: 590, h: 270, from: 'left' }), gst = s.u[s.u.length - 2].s - .45;
    const full = G(bin('#3c4a78', '#2a355a'), ...[['#2a2a34', -.09, 1.45, .2], ['#34343f', .11, 1.47, .17], ['#2a2a34', .02, 1.66, .07]].map(([c, x, y, r]) => S(r, c, x, y, 0, 1))); s.add(full);
    intro(s, sign_('BCG', 'Falling bins #346'), 0, 4.3, 2.4);
    const wide = cam(0, .85, 92, 12), zoom = (i, p = 190) => cam(BX(i), .75, p, 14);
    orbit(s, [[{ t: 0 }, { at: [0, 4.3, 2.4], h: 5.84 }, 0], [{ t: .95 }, wide, 1.7], [{ t: J.knock - .5 }, zoom(3.7, 215), .7], [{ t: J.both - .35 }, zoom(12, 215), .6], [{ t: s.u[3].s - .2 }, wide, .9], [{ t: s.u[6].s - .15 }, zoom(2), 1], [{ t: s.u[7].s - .2 }, zoom(5), .9], [{ t: s.u[8].s - .2 }, zoom(9.5), .9], [{ t: s.u[9].s - .2 }, zoom(11.4), .9], [{ t: s.u[10].s - .45 }, wide, .7]], .1);
    s.sfx.push({ n: 'pop', t: J.arrows, g: .6 }, { n: 'thud', t: J.knock + .4, g: .5 }, { n: 'thud', t: J.both + .35, g: .5 }, ...Object.values(T0).map(t => ({ n: 'thud', t: t + .5, g: .55 })), { n: 'ding', t: J.count, g: .5 });
    return t => {
      BN.forEach(({ o, inner, up, down, safe, z }, i) => { const [d, a] = tip(i, t); o.position.set(BX(i) + d * .21, 0, z); inner.position.x = -d * .21; o.rotation.z = -d * a * PI / 180;
        const fallen = FALL[i] && t > T0[i] + .25, lit = !FALL[i] && ((i === 2 && t > J.g1 + 1) || (i === 5 && t > J.g2 + 1.1) || (i > 11 && t > J.end)); up.visible = !fallen && !lit; down.visible = !!fallen; safe.visible = lit; });
      q(t); full.visible = t >= gst; if (full.visible) place(s, t, full, { x: 790 + 700 * (1 - eo(cl((t - gst) / .5))), y: 690, h: 190, unit: .56, up: .8, near: .55 });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, quip = s.u[s.u.length - 2].s - .45; if (t > quip + .3 || t < 2.5) return; const near = 1 - cl((t - quip) / .3), ppu = P([0, 0, 0])[3];
    // the arrows over the five that were pushed
    Object.entries(PUSH).forEach(([i, d], n) => { if (t < J.arrows + n * .08) return; const a = near * (1 - cl((t - s.T0[i] - .1) / .3)); if (a <= 0) return; const p = P([BX(+i), 2.15, 0]), L = Math.min(70, p[3] * .44); k.arrow(p[0] - d * L, p[1], p[0] + d * L, p[1], 'r', Math.min(24, p[3] * .18), { k: cl((t - J.arrows - n * .08) / .3), a, h: Math.min(56, p[3] * .45) }); });
    if (t > J.knock + .35 && t < J.knock + 1.5) { const p = P([BX(3.6), 2.6, 0]); k.tag('1 second later', p.slice(0, 2), 'n', { k: on('3@knocks', .3), z: 60 }); }
    if (t > J.both + .3 && t < s.u[3].s - .2) { const p = P([BX(12), 2.5, 0]); k.tag('stays up', p.slice(0, 2), 'g', { k: cl((t - J.both - .35) / .25), z: 66 }); }
    // the gaps between the pushed ones
    const gap = (a, b, str, c, q, o) => { if (q <= 0 || o <= 0) return; k.dim([BX(a) - .28, -.02, .5], [BX(b) + .28, -.02, .5], str, c, { k: q, a: o * near, z: 58, w: 9, dy: 46 }); };
    if (t > J.gaps && t < s.u[6].s) { [[2, 2], [4, 6], [9, 10], [12, 13]].forEach(([a, b], i) => gap(a, b, '', 'b', cl((t - J.gaps - i * .2) / .3), 1)); }
    const during = (n, o = .2) => near * (1 - cl((t - s.u[n].s + o) / .2));
    if (t > s.u[6].s) gap(2, 2, '1 in between', 'b', on('7@2', .3), during(7));
    if (t > s.u[7].s) gap(4, 6, 'gap of 3', 'b', on('8@3', .3), during(8));
    if (t > s.u[8].s) gap(9, 10, 'gap of 2', 'b', on('9@2', .3), during(9));
    if (t > s.u[9].s) gap(12, 13, '2 at the end', 'b', on('10@2', .3), during(10));
    const mark = (i, str, t0, o) => { if (t < t0 || o <= 0) return; const p = P([BX(i), 2.35, 0]); k.tag(str, p.slice(0, 2), 'n', { k: cl((t - t0) / .25), z: 60, a: o }); };
    mark(2, 'safe', J.g1 + 1.1, during(7)); mark(5, 'safe', at('8@stays'), during(8));
    if (t > J.g2 + 1 && t < at('8@stays')) { const p = P([BX(5), 2.55, 0]); k.arrow(p[0] - 150, p[1], p[0] - 30, p[1], 'r', 16, { k: on('8@hit', .3) }); k.arrow(p[0] + 150, p[1], p[0] + 30, p[1], 'r', 16, { k: on('8@hit', .3) }); }
    // count the ones still up
    const c0 = s.u[10].s + .1; if (t > c0) [2, 5, 12, 13].forEach((i, n) => { const p = P([BX(i), 2.3, 0]); k.disc(String(n + 1), p[0], p[1] - 16, 36, YL, { k: cl((t - c0 - n * .12) / .15), tc: K_, a: near }); });
  },
});

// ------------------------------------------------------------------ 359 · ten hats in a circus ring. Person i pretends the total ends in i
const HATS = [4, 9, 1, 7, 7, 0, 3, 8, 2, 5], TOT = 46, GUESS = HATS.map((h, i) => ((i - (TOT - h)) % 10 + 10) % 10), WIN = 6;
const RR = 2.75, ang = i => TAU * (i + .5) / 10, RX = (i, r = RR) => r * sin(ang(i)), RZ = (i, r = RR) => r * cos(ang(i));
const HK = ['p0', 'p1', 'j', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'], HC = ['#37b6ff', '#ef3329', '#3ccf4e', '#c065e8', '#ff8a1f', '#ff5fa2', '#22c1b5', '#2f5bff', '#a0522d', '#8a8f9c'];
const PEOPLE = ['s3 h:crop/brown t:tee/blue l:navy f:black', 's6 h:bob/black t:tee/red l:char f:white lash', 's5 h:crop/black t:hoodie/green l:char f:white', 's1 h:long/blond t:tee/purple l:navy f:white lash', 's4 h:side/black t:tee/orange l:char f:brown', 's2 h:pony/ginger t:tee/pink l:navy f:black lash', 's7 h:buzz/black t:shirt/teal l:navy f:white', 's1 h:curly/brown t:tee/navy l:char f:black', 's3 h:flat/black t:tee/brown l:navy f:white lash', 's8 h:spiky/black t:tee/grey l:char f:black'];
const ALL359 = HK.join('&');
F.QQ359 = lesson({
  skin, n: 14, ask: 5, feats: ['Brainteasers', 'Quant puzzles', 'Logic games'], mood: 'night', look: { ...LOOK, bgt: [.20, .10, .38], bgb: [.46, .22, .56] }, post: comic, music: 'quirky*.55', cy: [800, 940, 630], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@10', '', '10 people', 'b'], ['2@0', '', 'hats 0 to 9', 'g'], ['3@except', '', "can't see your own", 'r'], ['4@win', '', '1 right: all win', 'n']],
  work: [['7@ends', 'total ends in {b|0} to {b|9}'], ['8@10', '{b|10} endings, {g|10} people'], ['9@first', 'each takes one ending'], ['10@guess', 'guess the hat that fits it']], answer: ['12@different', 'All pick a different ending'],
  cast: Object.fromEntries(HK.map((k, i) => [k, [PEOPLE[i] + ' nomark', RX(i), RZ(i), 0, { to: 'cam', arm: 'rest', nolook: 1 }]])),
  acts: { 1: `${ALL359}:smile+rest`, 3: `${ALL359}:think+rest, ${ALL359}:worry+shrug@guess`, 4: `${ALL359}:happy+cheer@win, ${ALL359}:smile+rest@plan`, 6: `${ALL359}:think+rest`, 10: `${ALL359}:neutral+rest`, 11: `${ALL359}:worry+rest, p6:happy+cheer@got`, 13: 'j:sad+shrug+look>cam', 14: 'j:flat+rest+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- the ring: sawdust, a red and white kerb, tent stripes behind, a drum in the middle
    s.add(C(3.7, 3.7, .3, '#e8b45a', 0, -.3, 0, 40), C(14, 14, .2, '#3a2368', 0, -.6, 0, 32), ...N(28, i => { const a = TAU * i / 28; return B(.86, .26, .34, i % 2 ? WH : RD, 3.75 * sin(a), -.12, 3.75 * cos(a)).ry(a); }));
    s.add(...N(15, i => B(1.05, 12, .1, i % 2 ? '#b02a3a' : '#e8d9c4', -7.35 + i * 1.05, -.5, -8.5)), ...[-1, 1].map(q => S(.34, YL + '!', q * 3.6, 3.6, -5, 1)), ...N(13, i => S(.1, [YL, '#7fe0ff', '#ff7fa3'][i % 3] + '!', -4.8 + i * .8, 4.9 - .5 * sin(PI * i / 12), -5, 1)));
    s.add(G(C(.66, .76, .5, '#2f5bff', 0, 0, 0, 24), C(.7, .7, .08, YL, 0, .5, 0, 24), C(.79, .79, .08, YL, 0, 0, 0, 24)));
    const hats = HK.map((key, i) => { const h = G(C(.25, .25, .5, WH, 0, 0, 0, 20), C(.37, .37, .06, HC[i], 0, -.03, 0, 20), C(.262, .262, .08, HC[i], 0, .02, 0, 20), C(.262, .262, .05, HC[i], 0, .46, 0, 20)).at(0, .25, 0); s.P[key].head.add(h); return h; });
    const spot = G(C(.55, .55, .04, YL, 0, 0, 0, 28)); s.add(spot);
    const bits = N(46, i => { const m = poly([[-.07, 0], [.07, .03], [0, .13]], .03, [YL, RD, GN, '#37b6ff', '#ff5fa2'][i % 5]); s.add(m); return m; }), r = rng('conf359'), BP = bits.map(() => [-3 + r() * 6, 3 + r() * 2.4, -2 + r() * 4, r() * 6]);
    const J = s.J = { hats: w(2, 'hat', -.2), num: w(2, 'number', -.2), same: w(2, 'same', -.3), see: w(3, 'see', -.2), own: w(3, 'except', -.2), guess: w(3, 'guess', -.1), win: w(4, 'win', -.2), plan: w(4, 'plan', -.3), add: w(7, 'adding', -.1), ends: w(7, 'ends', -.1), ten: w(8, '10', -.1), you: w(8, 'you', -.5), first: w(9, 'first', -.2), mine: w(10, 'work', -.1), say: w(10, 'guess', -.3), only: w(11, 'Only', -.2), got: w(11, 'got', -.3), diff: w(12, 'different', -.4) };
    s.hat = hats; const q = guest(s, 'j', { x: 470, y: 680, h: 205, from: 'left' });
    intro(s, sign_('FIVE RINGS', 'Ten hats, one guess #359'), 0, 6.4, 2.4, { rx: -18 * PI / 180 });
    orbit(s, [[{ t: 0 }, { at: [0, 6.4, 2.4], h: 5.84, el: 18 }, 0], [{ t: .95 }, cam(0, 1.3, 165, 36), 1.8], ['5+-.45', cam(0, 1.3, 162, 36), 1], [{ t: s.u[6].s - .2 }, cam(0, 1.25, 126, 37), 1.1]], .12);
    s.sfx.push({ n: 'pop', t: J.hats, g: .6 }, { n: 'pop', t: J.num, g: .5 }, { n: 'swish', t: J.own, g: .4 }, { n: 'pop', t: J.guess, g: .6 }, { n: 'ding', t: J.win, g: .5 }, { n: 'whoosh', t: J.add, g: .5 }, ...N(10, i => ({ n: 'tick', t: J.first + i * .2, g: .45 })), ...N(10, i => ({ n: 'tick', t: J.say + i * .07, g: .3 })), { n: 'ding', t: J.got, g: .7 });
    return t => {
      HK.forEach((key, i) => { const root = s.P[key].root; const huddle = eio((t - J.plan) / .4) * (1 - eio((t - J.plan - 1.1) / .4)); const rr_ = RR - .7 * huddle; const hop = i === WIN && t > J.got && t < s.u[11].s ? .18 * abs(sin((t - J.got) * 7)) : 0; root.visible = true; root.scale.setScalar(1); root.rotation.set(0, 0, 0); root.position.set(RX(i, rr_), hop, RZ(i, rr_));
        const e = cl((t - J.hats - i * .07) / .3); hats[i].visible = e > 0; hats[i].position.y = .25 + 1.2 * (1 - eo(e)); });
      spot.visible = (t > J.own && t < J.guess) || (t > J.mine && t < J.say) || (t > J.got && t < s.u[11].s); const si = t > J.got ? WIN : 0; spot.position.set(RX(si), .01, RZ(si));
      const cf = [J.win, J.got].filter(x => t > x).pop(); bits.forEach((m, i) => { const d = cf === undefined ? 9 : t - cf; m.visible = d < 1.7 && i % 1 === 0; if (!m.visible) return; const [x, y, z, a] = BP[i]; m.position.set(x, y - 1.9 * d * d * .6, z); m.rotation.set(a + d * 5, a, a + d * 7); });
      if (t >= s.gst) q(t);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, quip = s.u[s.u.length - 2].s - .45; if (t > quip + .3 || t < 2.5) return; const near = 1 - cl((t - quip) / .3);
    const body = (i, y) => { const p = s.P[HK[i]].root.position; return P([p.x, p.y + y, p.z + .25]); };
    const hatP = i => { const v = wp(s.hat[i]); return P([v[0], v[1] + .25, v[2] + .26]); };
    const mid = P([0, .9, 0]);
    // the numbers on the hats
    N(10, i => { const e = cl((t - J.num - i * .08) / .25); if (e <= 0) return; const p = hatP(i), hide = i === 0 && t > J.own && t < J.guess + 1; k.tag(hide ? '?' : String(HATS[i]), [p[0], p[1]], hide ? 'r' : 'w', { k: e, z: 76, plain: true, a: near }); });
    if (t > J.same && t < J.see) [3, 4].forEach(i => { const p = hatP(i); k.pts(N(25, j => [p[0] + 46 * cos(TAU * j / 24), p[1] + 50 * sin(TAU * j / 24)]), 'r', 10, { a: on('2@same', .25) }); });
    // seeing everyone else
    if (t > J.see && t < J.guess) { const a = hatP(0); N(9, n => { const p = hatP(n + 1); k.seg(a[0], a[1] - 40, p[0], p[1] + 20, 'g', 7, { a: cl((t - J.see - n * .05) / .2) * .9, dash: [20, 18] }); }); }
    const bubble = (i, str, q, c = K_, dy = 0, z = 62) => { if (q <= 0) return; const p = body(i, .75); talk(k, str, p[0], p[1] + dy, p[0], p[1] - 40 + dy, q, z, c); };
    if (t > J.guess && t < J.win) N(10, i => bubble(i, '?', cl((t - J.guess) / .25), RD, 0, 70));
    if (t > J.win && t < J.plan) { const p = body(3, .9); k.tick(p[0], p[1], 56, 'n', on('4@win', .3), 22); bam(g, 'ALL WIN!', 540, mid[1], 120, YL, { k: back(on('4@win', .3)) }); }
    if (t > J.plan && t < s.u[4].s) bam(g, 'PLAN FIRST', 540, mid[1] - 20, 96, WH, { k: back(on('4@plan', .3)) });
    // adding them all up: the numbers fly into the middle
    if (t > J.add && t < J.add + 1.3) N(10, i => { const a = hatP(i), e = eio((t - J.add - i * .05) / .6); if (e > 0 && e < 1) k.disc(String(HATS[i]), lerp(a[0], mid[0], e), lerp(a[1], mid[1], e), 34, WH, { tc: K_ }); });
    if (t > J.add + .5 && t < J.ten) { const last = Math.floor((t * 7) % 10); k.tag(t < J.ends ? 'total = ??' : `total = ?${last}`, [mid[0], mid[1]], 'b', { k: cl((t - J.add - .5) / .3), z: 80 }); }
    // ten endings, one for each person
    if (t > J.ten) N(10, i => { const e = cl((t - J.ten - i * .06) / .25); if (e <= 0) return; const c0 = P([RX(i, 1.25), .75, RZ(i, 1.25)]), c1 = body(i, .8), go = eio((t - J.first - i * .2) / .35);
      if (t > J.you && go < 1) k.seg(c0[0], c0[1], c1[0], c1[1], 'g', 7, { a: cl((t - J.you - i * .05) / .2) * (1 - go), dash: [18, 16] });
      const x = lerp(c0[0], c1[0], go), y = lerp(c0[1], c1[1], go); const win = i === WIN && t > J.only + .8, sweep = t > J.diff && t < J.diff + 1.6 && Math.floor((t - J.diff) / .14) === i;
      k.disc(String(i), x, y, (win || sweep ? 46 : 33), win ? GN : sweep ? YL : '#1547e0', { k: e, tc: sweep ? K_ : WH, a: near }); });
    if (t > J.ten && t < J.first) k.tag('10 endings', [mid[0], mid[1]], 'b', { k: on('8@10', .3), z: 62, a: 1 - cl((t - J.first + .3) / .3) });
    // one person works theirs out
    if (t > J.mine && t < J.say) { const a = 1 - cl((t - J.say + .2) / .2); k.tag('others add to 42', [mid[0], mid[1] - 46], 'w', { k: cl((t - J.mine) / .25), z: 58, a }); k.tag('to end in 0: me = 8', [mid[0], mid[1] + 40], 'r', { k: cl((t - at('10@own')) / .25), z: 58, a }); bubble(0, '8', cl((t - at('10@true')) / .25), RD, 76, 66); }
    // everybody's guess
    if (t > J.say) N(10, i => { const p = body(i, .2), win = i === WIN && t > J.got; k.tag(`"${GUESS[i]}"`, [p[0], p[1]], win ? 'n' : 'r', { k: cl((t - J.say - i * .07) / .2), z: win ? 84 : 58, a: near }); });
    if (t > J.only && t < J.diff) { k.tag('real total: 46', [mid[0], mid[1]], 'n', { k: on('11@Only', .3), z: 76 }); if (t > J.got) { const p = hatP(WIN); k.tick(p[0] + 76, p[1], 36, 'n', cl((t - J.got) / .3), 18); bam(g, 'RIGHT!', body(WIN, .9)[0] + 40, hatP(WIN)[1] - 84, 90, YL, { k: back(cl((t - J.got) / .3)) }); } }
  },
  over(k) {
    const { t, s } = k, u = s.u[s.u.length - 2]; if (t < u.s + .1) return; talk(k, '"7"!', 790, 500, 580, 690, cl((t - u.s - .1) / .25), 120, RD);
  },
});
export default F;
