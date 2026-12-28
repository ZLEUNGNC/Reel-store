// Noir, batch 3: QQ407 five tickets, QQ416 the walk in fog, QQ388 a thousand keys, QQ484 three taxis. Gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, THREE } from '../../core/base2.mjs'; import { lesson, view, intro, guest, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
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
const bez = (a, c, b, q) => [0, 1].map(i => (1 - q) * (1 - q) * a[i] + 2 * (1 - q) * q * c[i] + q * q * b[i]);
// an arrow along points in the scene, with a head at the end
const way = (k, pts, c, w, a = 1, dash) => { const Q_ = pts.map(p => k.P([p[0], p[1], 0])); k.pts(Q_, c, w, { a, dash }); const [x, y] = Q_[Q_.length - 1], [u, v] = Q_[Q_.length - 3] || Q_[0], A = Math.atan2(y - v, x - u), h = 14 + w * 1.6; k.pts([[x + 4 * cos(A), y + 4 * sin(A)], [x - h * cos(A - .5), y - h * sin(A - .5)], [x - h * cos(A + .5), y - h * sin(A + .5)]], c, 2, { a, close: 1, fill: c }); };
const ring = (k, x, y, r, c, w = 9, q = 1) => { if (q <= 0) return; k.pts(N(49, i => [x + r * cos(-PI / 2 + TAU * q * i / 48), y + r * sin(-PI / 2 + TAU * q * i / 48)]), c, w); };

// ------------------------------------------------------------------ 407 · five used tickets
const CITY = { L: [-3.25, 2.05], A: [3.25, 2.05], M: [0, .35] }, CN = { L: 'LONDON', A: 'ATHENS', M: 'MADRID' }, SHORT = { L: 'LON', A: 'ATH', M: 'MAD' };
const TK = [['L', 'M'], ['L', 'A'], ['M', 'A'], ['A', 'L'], ['A', 'M']], CTRL = [[-2.3, .2], [0, 3.15], [1.05, 1.95], [0, .95], [2.3, .2]];
const TPOS = [[-2.42, -1.15], [2.42, -1.15], [-2.42, -2.05], [2.42, -2.05], [0, -2.95]];
const legPts = (i, a = .14, b = .86, n = 24) => N(n + 1, j => bez(CITY[TK[i][0]], CTRL[i], CITY[TK[i][1]], lerp(a, b, j / n)));
const ticket = (from, to, bg) => card(4.6, .82, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = '#0a0a0a'; g.lineWidth = H * .05; g.strokeRect(H * .09, H * .09, W - H * .18, H - H * .18); txt(g, CN[from], W * .24, H * .56, H * .5); txt(g, CN[to], W * .76, H * .56, H * .5); g.lineWidth = H * .08; g.beginPath(); g.moveTo(W * .45, H * .5); g.lineTo(W * .545, H * .5); g.moveTo(W * .52, H * .32); g.lineTo(W * .55, H * .5); g.lineTo(W * .52, H * .68); g.stroke(); });
F.QQ407 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@5', '', '5 used tickets'], ['3@exactly', '', 'each used once', 'g'], ['3@London', '', 'starts in London']],
  cast: { t: ['s2 h:long/black t:dress/grey l:char f:black g:shades lash lips:#777777 nomark', 0, -9, 0, { to: 'cam', arm: 'rest' }] }, acts: { 14: 't:smug+talk' },
  work: [['8@cancel', 'pass through: 1 in, 1 out'], ['9@Athens', 'Athens: 2 in, 2 out'], ['10@London', 'London: 1 in, {g|2 out}: start'], ['11@Madrid', 'Madrid: {g|2 in}, 1 out: end']], answer: ['13@Madrid', 'Madrid'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(backdrop(.5, .46));
    const cities = Object.keys(CITY).map(key => { const g = G(C(.5, .5, .1, '#bdbbb4!', 0, 0, 0, 36).rx(PI / 2), card(.62, .62, (c, W, H) => { c.fillStyle = '#bdbbb4'; c.fillRect(0, 0, W, H); txt(c, key, W / 2, H * .56, H * .8); }).at(0, 0, .12)); g.position.set(...CITY[key], -.2); s.add(g); return { key, g }; });
    const ticks = TK.map(([a, b]) => { const v = { w: ticket(a, b, '#e6e3da'), g: ticket(a, b, GO) }; const g = G(v.w, v.g); s.add(g); return { g, v }; });
    const bin = G(poly([[-.75, -.9], [.75, -.9], [.95, .7], [-.95, .7]], .3, '#8a8a8a'), ...N(5, i => B(.07, 1.45, .05, '#3a3a3a', -.56 + i * .28, -.82, .18)), B(2.1, .16, .4, '#b0b0b0', 0, .68, 0)); s.add(bin);
    const strips = [['L', 'A', 'L', 'M', 'A', 'M'], ['L', 'A', 'M', 'A', 'L', 'M'], ['L', 'M', 'A', 'L', 'A', 'M']].map(o => { const m = card(9.2, .76, (g, W, H) => { g.fillStyle = '#e6e3da'; g.fillRect(0, 0, W, H); g.strokeStyle = g.fillStyle = '#0a0a0a'; o.forEach((c, i) => { txt(g, SHORT[c], W * (.075 + i * .17), H * .56, H * .5); if (i < 5) txt(g, '>', W * (.16 + i * .17), H * .53, H * .42, '#555555'); }); }); s.add(m); return m; });
    // the traveller
    const her = G(poly([[-.27, 0], [.27, 0], [.09, .56], [-.09, .56]], .2, GO + '!'), S(.17, GO + '!', 0, .72, 0, 2), C(.3, .3, .05, GO + '!', 0, .84, 0, 20), C(.16, .17, .15, GO + '!', 0, .86, 0, 16), R(.3, .25, .12, '#f4f2ea!', .38, .02, .08, .04), T(.07, .022, '#f4f2ea!', .38, .29, .08, 10, {}, PI)); s.add(her);
    const T_ = s.my = {
      land: [w(2, 'London'), w(2, 'London#2'), w(2, 'Madrid#2'), w(2, 'Athens#3'), w(2, 'Athens#4')], her: w(3, 'London', -.1),
      order: w(6, 'order'), o: [w(6, '3', -.1), w(6, 'different'), w(6, 'orders')], count: w(7, 'count'),
      in_: w(8, 'land', -.3), out: w(8, 'take', -.2), cancel: w(8, 'cancel'),
      aIn: w(9, 'going'), aOut: w(9, 'coming'), aDone: w(9, 'through'), lIn: w(10, 'going'), lOut: w(10, 'coming'), lX: w(10, 'extra'), lS: w(10, 'started'),
      mIn: w(11, 'going'), mOut: w(11, 'only'), mX: w(11, 'more'), go: w(12, 'trip', -.6), ans: w(13, 'Madrid'),
    };
    // which tickets are being talked about
    s.my.hot = t => {
      if (t < s.u[2].s) return N(5, i => i).filter(i => between(t, T_.land[i], i < 4 ? T_.land[i + 1] : s.u[2].s));
      if (between(t, T_.in_, s.u[8].s)) return t < T_.out ? [1] : [1, 3];
      if (between(t, s.u[8].s, s.u[9].s)) return t < T_.aIn ? [] : t < T_.aOut ? [1, 2] : [1, 2, 3, 4];
      if (between(t, s.u[9].s, s.u[10].s)) return t < T_.lIn ? [] : t < T_.lOut ? [3] : [3, 0, 1];
      if (between(t, s.u[10].s, s.u[11].s)) return t < T_.mIn ? [] : t < T_.mOut ? [0, 4] : [0, 4, 2];
      if (t >= T_.go) return [0];
      return [];
    };
    s.sfx.push(...T_.land.map(t => ({ n: 'paper', t, g: .45 })), ...T_.o.map(t => ({ n: 'slide', t, g: .3 })), { n: 'swish', t: T_.in_, g: .3 }, { n: 'swish', t: T_.out, g: .3 }, { n: 'pop', t: T_.cancel, g: .4 }, { n: 'swoop', t: T_.go, g: .4 }, { n: 'coin', t: T_.ans, g: .4 });
    const k0 = sgn(s, 'TWO SIGMA', 'Five used tickets #407', .6, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, 0, 100), 1.3]], .12);
    const suit = G(R(.36, .34, .16, '#8a8a8a', 0, 0, 0, .05), T(.08, .022, '#b0b0b0', 0, .36, 0, 12, {}, PI)).at(-.5, .55, .1); s.P.t.root.add(suit);
    const g_ = guest(s, 't', { y: 560, h: 225 });
    return t => {
      const q = g_(t), hot = T_.hot(t), strip = between(t, T_.o[0], s.u[6].s);
      cities.forEach(c => { let dim = false; if (between(t, s.u[8].s, s.u[9].s)) dim = c.key !== 'A'; if (between(t, s.u[9].s, s.u[10].s)) dim = c.key !== 'L'; if (between(t, s.u[10].s, s.u[11].s)) dim = c.key !== 'M'; if (t >= T_.go) dim = c.key !== 'M'; c.g.op = q > 0 ? .08 : dim ? .35 : 1; });
      ticks.forEach((k, i) => {
        const e = eio((t - T_.land[i] + .15) / .6); k.g.visible = e > 0 && !strip && q < .95;
        k.g.position.set(lerp(0, TPOS[i][0], e), lerp(-1.3, TPOS[i][1], e) + .9 * sin(PI * e), .2 + .1 * i * (1 - e)); k.g.scale.setScalar(lerp(.2, 1, e)); k.g.rotation.z = (1 - e) * (i - 2) * .4;
        const lit = hot.includes(i); k.v.w.visible = !lit; k.v.g.visible = lit;
        k.g.op = (1 - q) * (lit ? 1 : (hot.length || t >= T_.count) && t >= s.u[5].s ? .28 : 1);
      });
      const out = ei((t - T_.land[4] - .35) / .7); bin.visible = out < 1; bin.position.set(0, -1.6 - 7 * out, -.4); bin.rotation.z = .25 * sin(PI * cl((t - T_.land[0] + .2) / .5));
      strips.forEach((m, i) => { const e = eo((t - T_.o[i]) / .35); m.visible = strip && e > 0; m.position.set(-9 * (1 - e), TPOS[i * 2][1], .2); });
      // where she is
      let p = CITY.L; const leg = (i, t0, d) => { if (t >= t0) p = bez(CITY[TK[i][0]], CTRL[i], CITY[TK[i][1]], eio((t - t0) / d)); };
      leg(0, T_.order, .7); leg(2, T_.order + .75, .6); leg(3, T_.order + 1.4, .6);
      leg(1, T_.in_, .8); leg(3, T_.out, .8); leg(0, T_.go, 1.3);
      const see = cl((t - T_.her) / .3); her.visible = see > 0 && q < .95; her.scale.setScalar(Math.max(.01, back(see))); her.position.set(p[0], p[1] - .12, .45); her.op = (1 - q) * (between(t, s.u[8].s, s.u[9].s) || between(t, s.u[10].s, T_.go) ? .3 : 1);
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my, hot = M.hot(t);
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]);
    // the five flights on the map. A pair of cities only gets its line once its ticket is out
    TK.forEach((_, i) => { if (t < M.land[i] + .25) return; const lit = hot.includes(i), a = lit ? 1 : (hot.length || t >= M.count) && t >= s.u[5].s ? .22 : .6; way(k, legPts(i), lit ? 'g' : 'w', lit ? 13 : 7, a * on('2@5', .3)); });
    for (const key in CITY) { const [x, y] = CITY[key]; let a = 1; if (between(t, s.u[8].s, s.u[9].s) && key !== 'A') a = .35; if (between(t, s.u[9].s, s.u[10].s) && key !== 'L') a = .35; if (between(t, s.u[10].s, s.u[11].s) && key !== 'M') a = .35; if (t >= M.go && key !== 'M') a = .35; const p = key === 'M' ? at(-1.75, .2) : at(x, 3.03); k.tag(CN[key], p, key === 'M' && t >= M.ans ? 'g' : 'w', { a, z: 46 }); }
    if (past(4) && !past(6)) for (const [x, y] of [[-2.3, 2.05], [2.3, 2.05], [1.05, .2]]) k.tag('?', at(x, y), 'g', { k: on(4, .3), z: 58 });
    if (past('3@London') && !past(4)) k.tag('start', at(-4.25, 2.05), 'g', { k: on('3@London', .3), z: 44 });
    // the count beside each city
    if (t >= M.count) {
      const demo = between(t, M.in_, s.u[8].s);
      const box = (key, x, y, i, o, hotKey) => { const str = i === null ? 'in ?  out ?' : o === null ? `in ${i}  out ?` : `in ${i}  out ${o}`; const active = hotKey; k.tag(str, at(x, y), active ? 'g' : 'w', { k: cl((t - M.count) / .3), a: active || t >= M.go || t < s.u[7].s ? 1 : .45, z: 44 }); };
      const l1 = t >= M.lIn ? 1 : null, l2 = t >= M.lOut ? 2 : null, a1 = t >= M.aIn ? 2 : null, a2 = t >= M.aOut ? 2 : null, m1 = t >= M.mIn ? 2 : null, m2 = t >= M.mOut ? 1 : null;
      if (t < s.u[7].s || t >= s.u[9].s) box('L', -3.7, 1.1, l1, l2, between(t, s.u[9].s, s.u[10].s));
      if (!demo) box('A', 3.7, 1.1, a1, a2, between(t, s.u[8].s, s.u[9].s));
      if (t < s.u[7].s || t >= s.u[10].s) box('M', 2.0, -.08, m1, m2, between(t, s.u[10].s, s.u[11].s) || t >= M.go);
      if (demo) { const a = at(3.6, 1.15), b = at(3.6, .45), gone = t >= M.cancel; k.tag('+1 in', a, gone ? 'w' : 'g', { k: cl((t - M.in_) / .3), a: gone ? .4 : 1, z: 46 }); if (t >= M.out) k.tag('−1 out', b, gone ? 'w' : 'g', { k: cl((t - M.out) / .3), a: gone ? .4 : 1, z: 46 }); if (gone) k.tag('= 0', at(3.6, -.25), 'g', { k: cl((t - M.cancel) / .3), z: 52 }); }
      if (between(t, M.aDone, s.u[9].s)) k.tag('passed through', at(3.15, .38), 'w', { k: cl((t - M.aDone) / .3), z: 42 });
      if (between(t, M.lX, s.u[10].s)) k.tag('1 extra', at(-3.9, .45), 'g', { k: cl((t - M.lX) / .3), z: 42 });
      if (t >= M.lS) k.tag('start', at(-4.3, 2.05), 'g', { k: cl((t - M.lS) / .3), a: t < s.u[10].s ? 1 : .6, z: 42 });
      if (between(t, M.mX, M.go)) k.tag('1 extra', at(4.22, -.08), 'g', { k: cl((t - M.mX) / .3), z: 42 });
    }
    if (t >= M.go + 1.3) { const p = at(...CITY.M); ring(k, p[0], p[1] - 20, 86, 'g', 11, cl((t - M.go - 1.3) / .4)); }
  },
});
// ------------------------------------------------------------------ 416 · walking in the fog
const WALK = [[0, 0], [0, 1], [-1, 1], [-1, -1], [1, -1], [1, 2], [-2, 2], [-2, -2], [0, -2], [0, 1]];
const LEN = [1, 1, 2, 2, 3, 3, 4, 2, 3], DIR = ['N', 'W', 'S', 'E', 'N', 'W', 'S', 'E', 'N'], ANG = { N: -PI / 2, W: PI, S: PI / 2, E: 0 };
const CPOS = i => i < 5 ? [(i - 2) * 1.88, -2.25] : [(i - 6.5) * 1.88, -3.15];
const legCard = (i, bg) => card(1.72, .78, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); txt(g, `${LEN[i]}`, W * .2, H * .56, H * .72); txt(g, DIR[i], W * .48, H * .56, H * .6); g.translate(W * .78, H * .5); g.rotate(ANG[DIR[i]]); g.strokeStyle = g.fillStyle = '#0a0a0a'; g.lineWidth = H * .11; g.beginPath(); g.moveTo(-H * .3, 0); g.lineTo(H * .14, 0); g.stroke(); g.beginPath(); g.moveTo(H * .36, 0); g.lineTo(H * .04, -H * .22); g.lineTo(H * .04, H * .22); g.fill(); });
F.QQ416 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.55', cy: [790, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@fog', '', 'thick fog'], ['2@left', '', 'always turn left', 'g']],
  cast: { a: ['s1 w:1.1 h:curly/ginger beard:ginger t:hoodie/grey l:char f:black hat:beanie/grey nomark', 0, -9, 0, { to: 'cam', arm: 'rest' }] }, acts: { 14: 'a:sus+point' },
  work: [['6@longer', 'longer than 2 before: {g|outside}'], ['8@shorter', 'then 2, after 3: {g|shorter}'], ['11@there', '1 step up: your old path']], answer: ['13@yes', 'yes, on the last bit'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(backdrop(.5, .47));
    // fog: soft banks that drift, thinner once we work it out
    const fog = texq(18, 24, (g, W, H) => { g.fillStyle = '#1c1c1c'; g.fillRect(0, 0, W, H); const r = rng('fogbank'); for (let i = 0; i < 90; i++) { const x = W * r(), y = H * r(), q = W * (.05 + .09 * r()); const f = g.createRadialGradient(x, y, 0, x, y, q); f.addColorStop(0, 'rgba(235,235,235,.13)'); f.addColorStop(1, 'rgba(235,235,235,0)'); g.fillStyle = f; g.fillRect(x - q, y - q, q * 2, q * 2); } }, 0, 0, -1.0, 0, { res: 30, glow: 1 }); s.add(fog);
    const dots = []; for (let x = -3; x <= 2; x++) for (let y = -2; y <= 2; y++) { const d = D(.055, '#6a6a6a!', 0, 0, -.3, 10); s.add(d); dots.push({ d, x, y }); }
    const cards = N(9, i => { const v = { w: legCard(i, '#e6e3da'), g: legCard(i, GO) }; const g = G(v.w, v.g); g.position.set(...CPOS(i), .1); s.add(g); return { g, v }; });
    const man = G(C(.25, .25, .06, GO + '!', 0, 0, 0, 24).rx(PI / 2), C(.15, .15, .06, '#f4f2ea!', 0, 0, .07, 20).rx(PI / 2), poly([[.27, -.13], [.48, 0], [.27, .13]], .04, GO + '!')); s.add(man);
    const word = ['north', 'west', 'south', 'east', 'north#2', 'west#2', 'south#2', 'east#2', 'north#3'].map(q => w(3, q, -.1));
    const T_ = s.my = { word, left: w(2, 'left'), back: s.u[5].s - .1, grow: w(6, 'longer'), grown: w(6, 'bump', .1), num: ['1', '1#2', '2', '2#2', '3', '3#2', '4'].map(q => w(7, q, -.05)), good: w(7, 'good'),
      e: w(8, '2', -.2), last: w(8, '3', -.2), short: w(8, 'shorter'), under: w(9, 'underneath'), north: w(10, 'north', -.1), up: w(10, 'middle'), hit: w(11, 'up', -.1), east: w(11, 'walked'), in_: w(12, "you're"), yes: w(13, 'yes'), bit: w(13, 'last') };
    T_.dur = i => Math.min(.6, i < 8 ? word[i + 1] - word[i] : .6);
    T_.g = i => lerp(s.u[5].s + .5, T_.grown - .1, i / 7);
    // the map: it gets bigger once the cards have gone
    const big = t => eio((t - T_.back) / .9);
    s.my.map = (x, y, t) => { const b = big(t), U = lerp(1.1, 1.36, b); return [(x + .5) * U, lerp(.85, .02, b) + y * U]; };
    // how far along each leg we have walked (0..1)
    s.my.walked = (i, t) => {
      if (t < T_.back) return cl((t - word[i]) / T_.dur(i));
      if (i < 7) return cl((t - T_.g(i)) / (T_.g(i + 1) - T_.g(i)));
      if (i === 7) return eio((t - T_.e) / .9);
      const a = .375 * eio((t - T_.north) / Math.max(.5, T_.up - T_.north)), b = (1 / 3 - .375) * eio((t - T_.hit) / .3); return (t < T_.hit ? a : a + b) + (2 / 3) * eio((t - T_.in_) / 1.2);
    };
    s.my.where = t => {
      if (between(t, T_.back, T_.g(0))) { const k = eio((t - T_.back) / .6); return [0, lerp(1, 0, k), PI / 2]; }
      let p = [0, 0, PI / 2]; for (let i = 0; i < 9; i++) { const q = s.my.walked(i, t); if (q > 0) { const a = WALK[i], b = WALK[i + 1]; p = [lerp(a[0], b[0], q), lerp(a[1], b[1], q), Math.atan2(b[1] - a[1], b[0] - a[0])]; } } return p;
    };
    s.sfx.push(...word.map(t => ({ n: 'tick', t, g: .35 })), ...N(7, i => ({ n: 'tick', t: T_.g(i), g: .3 })), { n: 'wrong', t: T_.short, g: .3 }, { n: 'ding', t: T_.hit + .25, g: .4 }, { n: 'bell', t: T_.bit, g: .3 });
    const k0 = sgn(s, 'KPMG', 'Walking in the fog #416', .6, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, 0, 100), 1.3]], .12);
    const post = G(C(.045, .06, 1.95, '#8a8a8a', 0, 0, 0, 10), B(.42, .06, .1, '#8a8a8a', -.18, 1.9, 0), C(.1, .2, .18, '#b8b8b8', -.36, 1.72, 0, 16), S(.11, '#ffffff!', -.36, 1.7, 0, 2)).at(.66, 0, -.15); s.P.a.root.add(post);
    const g_ = guest(s, 'a', { y: 590, h: 225 });
    return t => {
      const q = g_(t);
      fog.position.set(1.2 * sin(t * .23), .5 * sin(t * .17), -1.0); fog.op = q > 0 ? Math.max(0, .99 - q) : .99 - .55 * big(t); fog.visible = fog.op > .02;
      dots.forEach(o => { o.d.position.set(...s.my.map(o.x, o.y, t), -.3); o.d.visible = q === 0; });
      const gone = ei((t - T_.back) / .7);
      cards.forEach((c, i) => { c.g.visible = gone < 1 && t > 2.15; c.g.scale.setScalar(.6 + .4 * eo((t - 2.15) / .4)); c.g.position.y = CPOS(i)[1] - 5 * gone; const lit = between(t, T_.word[i], i < 8 ? T_.word[i + 1] : s.u[3].s); c.v.g.visible = lit; c.v.w.visible = !lit; c.g.op = between(t, T_.word[0], s.u[3].s) && !lit ? .4 : 1; });
      const [x, y, a] = s.my.where(t), p = s.my.map(x, y, t); man.visible = q === 0; man.position.set(p[0], p[1], .3); man.rotation.z = a;
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => { const p = M.map(x, y, t); return P([p[0], p[1], 0]); };
    const line = (i, q, c, w, a = 1, dash) => { if (q <= 0 || a <= 0) return; const A = WALK[i], B_ = WALK[i + 1], p = at(...A), r = at(lerp(A[0], B_[0], q), lerp(A[1], B_[1], q)); k.seg(p[0], p[1], r[0], r[1], c, w, { a, dash }); };
    // compass
    { const p = P([3.85, 1.9, 0]); k.arrow(p[0], p[1] + 45, p[0], p[1] - 45, 'w', 9, { a: .7 }); k.tag('N', [p[0], p[1] - 82], 'w', { z: 44, a: .8 }); }
    if (between(t, M.left, M.word[0])) { const p = at(0, 0), q = cl((t - M.left) / .5); const arc = N(25, i => { const a = -PI * .75 * q * i / 24; return [p[0] + 90 * cos(a), p[1] + 90 * sin(a)]; }); k.pts(arc, 'g', 10); const [x, y] = arc[24], [u, v] = arc[20]; const A = Math.atan2(y - v, x - u); if (q > .2) k.pts([[x + 14 * cos(A), y + 14 * sin(A)], [x + 22 * cos(A + 2.4), y + 22 * sin(A + 2.4)], [x + 22 * cos(A - 2.4), y + 22 * sin(A - 2.4)]], 'g', 2, { close: 1, fill: 'g' }); k.tag('turn left', [p[0] + 210, p[1] - 80], 'g', { k: q, z: 46 }); }
    if (t < M.back) {
      // in fog you only see the bit you are on: it fades as soon as you turn
      for (let i = 0; i < 9; i++) { const q = M.walked(i, t); if (q <= 0) continue; const a = 1 - cl((t - M.word[i] - M.dur(i) - .1) / .6); line(i, q, 'g', 12, a); }
      if (past(4)) { const p = at(0, 1); k.tag('?', [p[0] + 90, p[1] - 30], 'g', { k: on(4, .3), z: 66 }); }
      return;
    }
    const n = i => M.walked(i, t);
    // which legs are bright right now
    let hot = [], white = [];
    if (t < s.u[6].s) { for (let i = 0; i < 7; i++) if (n(i) > 0 && n(i) < 1) { hot = [i]; if (i > 1) white = [i - 2]; } }
    else if (t < s.u[7].s) hot = [M.num.reduce((a, v, i) => t >= v ? i : a, -1)].filter(i => i >= 0 && t < M.good);
    else if (t < s.u[8].s) { if (t >= M.e) hot = [7]; if (t >= M.last) white = [5]; }
    else if (t < s.u[9].s) { if (t >= M.under) white = [3]; }
    else if (t < s.u[11].s) { hot = [8]; if (t >= M.east) white = [3]; }
    else if (t >= M.bit) { hot = [8]; white = [3]; }
    else hot = [8];
    const calm = !hot.length && !white.length;
    for (let i = 0; i < 9; i++) if (!hot.includes(i) && !white.includes(i)) line(i, n(i), 'w', 7, calm ? .65 : .28);
    for (const i of white) line(i, n(i), 'w', 13); for (const i of hot) line(i, n(i), 'g', 14);
    { const p = at(0, 0); ring(k, p[0], p[1], 15, 'w', 6); if (t < s.u[5].s + .1) k.tag('start', [p[0] + 105, p[1] + 30], 'w', { z: 40 }); }
    // the length of each bit, on its outside
    for (let i = 0; i < 9; i++) { if (n(i) < (i === 8 ? .3 : .99)) continue; if (i === 8 && t < M.in_ + 1) continue; const A = WALK[i], B_ = WALK[i + 1], dx = Math.sign(B_[0] - A[0]), dy = Math.sign(B_[1] - A[1]); const f = i === 8 ? .84 : i === 0 ? .5 : i === 4 ? .65 : .5; const p = at(lerp(A[0], B_[0], f), lerp(A[1], B_[1], f)); const lit = hot.includes(i) || white.includes(i); k.tag(`${LEN[i]}`, [p[0] + dy * 46, p[1] + dx * 46], hot.includes(i) ? 'g' : 'w', { z: lit ? 54 : 40, a: lit || calm || (between(t, s.u[6].s, s.u[7].s) && t < M.num[i]) ? 1 : .5 }); }
    if (past('6@outside') && !past(7)) k.tag('always outside', [222, 350], 'g', { k: on('6@outside', .3), z: 48 });
    if (between(t, M.good, s.u[7].s)) { const p = at(1.9, -1.6); k.tick(p[0] + 30, p[1], 40, 'g', cl((t - M.good) / .3), 16); }
    // one step short of getting past the old bit
    if (between(t, M.short, s.u[9].s)) { const a = at(0, -2), b = at(1, -2), q = cl((t - M.short) / .35); k.seg(a[0], a[1], lerp(a[0], b[0], q), a[1], 'w', 9, { dash: [14, 16] }); ring(k, b[0], b[1], 17, 'w', 7, q); k.tag('1 short', [b[0] + 135, b[1]], 'g', { k: q, z: 46 }); }
    if (between(t, M.under, s.u[9].s)) { const p = at(1, -1), a = at(0, -2), b = at(0, -1); k.tag('old path', [p[0] + 120, p[1]], 'w', { k: cl((t - M.under) / .3), z: 46 }); k.arrow(a[0], a[1] - 30, b[0], b[1] + 22, 'g', 8, { k: cl((t - M.under - .3) / .4), dash: [8, 12] }); }
    if (t >= M.hit + .3) { const p = at(0, -1), q = cl((t - M.hit - .3) / .35); ring(k, p[0], p[1], 40, 'g', 10, q); if (t < s.u[11].s) { k.tag('1 step up', [p[0] + 270, p[1] + 36], 'g', { k: q, z: 46 }); k.arrow(p[0] + 140, p[1] + 30, p[0] + 52, p[1] + 6, 'g', 7, { k: q, h: 22 }); } if (t >= M.yes) { k.tag('crossed!', [p[0] + 260, p[1] + 40], 'g', { k: cl((t - M.yes) / .3), z: 58 }); ring(k, p[0], p[1], 58, 'g', 7, cl((t - M.bit) / .4)); } }
    if (between(t, M.east, s.u[11].s)) { const p = at(-1, -1); k.tag('walked east', [p[0] - 10, p[1] + 52], 'w', { k: cl((t - M.east) / .3), z: 40 }); }
  },
});
// ------------------------------------------------------------------ 388 · a thousand keys
const LI = [6, 2, 7, 4, 3, 1, 5], KI = [3, 6, 4, 1, 7, 5, 2];   // sizes, in the order they lie on the bench
const X9 = i => (i - 3) * 1.28, RANK = r => [-4.1, -2.85, -1.6, 0, 1.6, 2.85, 4.1][r - 1];
const LY = .55, KY = -2.1, KS = 1.3;
const lockM = () => { const make = c => G(R(.74, .6, .24, c, 0, -.46, 0, .08), C(.085, .085, .04, '#0a0a0a!', 0, 0, 0, 14).rx(PI / 2).at(0, -.1, .14), B(.055, .17, .03, '#0a0a0a!', 0, -.34, .14)); const v = { a: make('#c4c4c4'), g: make(GO + '!') }; const sh = G(T(.21, .06, '#d8d8d8', 0, .16, 0, 16, {}, PI), ...[-1, 1].map(q => C(.06, .06, .17, '#d8d8d8', q * .21, 0, 0, 10))).at(0, .12, 0); const g = G(v.a, v.g, sh); return { g, v, sh }; };
const keyM = () => { const make = c => G(T(.19, .075, c, 0, .28, 0, 18), B(.11, .6, .08, c, 0, -.48, 0), B(.2, .1, .08, c, .13, -.48, 0), B(.15, .09, .08, c, .11, -.29, 0)); const v = { a: make('#b4b4b4'), g: make(GO + '!') }; return { g: G(v.a, v.g), v }; };
F.QQ388 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'heist*.6', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@keys', '', '1,000 keys'], ['2@locks', '', '1,000 locks'], ['3@fits', '', 'too big, too small, fits', 'g']],
  cast: { l: ['s2 w:1.2 h:slick/black mo:black t:suit/grey/black/white l:char f:black hat:bowler/black nomark', 0, -9, 0, { to: 'cam', arm: 'rest' }] }, acts: { 14: 'l:smug+shrug' },
  work: [['7@every', '1 key in every lock: 1,000 goes'], ['8@left', 'small locks left, big right'], ['10@nothing', '2 piles that never mix'], ['12@23,000', 'about 23,000, not 250,000']], answer: ['13@split', 'every match splits the rest'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(backdrop(.5, .48));
    s.add(B(11.4, .2, 1, '#4a4a4a', 0, LY - .72, -.6), B(11.4, .2, 1, '#4a4a4a', 0, KY - .76, -.6));
    const locks = LI.map((size, i) => { const l = lockM(); s.add(l.g); return { ...l, size, i }; });
    const keys = KI.map((size, i) => { const k = keyM(); k.g.scale.setScalar(KS); s.add(k.g); return { ...k, size, i }; });
    const L = size => LI.indexOf(size), K_ = size => KI.indexOf(size);
    const T_ = s.my = {
      big: w(3, 'big', -.25), small: w(3, 'small', -.25), fits: w(3, 'fits', -.2), same: w(3, 'tell'),
      brute: w(6, 'take', -.1), bEnd: w(6, 'fits'), q250: w(6, 'quarter'),
      sweep: w(7, 'try', -.2), sEnd: w(7, 'One', .1), fit7: w(7, 'fits'), found: w(7, 'found'),
      left: w(8, 'left', -.45), right: w(8, 'right', -.45),
      take: w(9, 'take'), oth: w(9, 'other'), ks: w(9, 'small', -.2), kb: w(9, 'big', -.2),
      two: w(10, '2'), noth: w(10, 'nothing'), again: w(11, 'again', -.2), pile: w(11, 'pile'), fast: w(11, 'smaller'), q23: w(12, '23,000', -.2), ten: w(12, '10'), split: w(13, 'split'),
    };
    // the two rounds of splitting again: where each lock and key slides to, and when
    const after1 = { l: {}, k: {} }; LI.filter(v => v < 4).forEach((v, j) => after1.l[v] = RANK(j + 1)); LI.filter(v => v > 4).forEach((v, j) => after1.l[v] = RANK(j + 5)); KI.filter(v => v < 4).forEach((v, j) => after1.k[v] = RANK(j + 1)); KI.filter(v => v > 4).forEach((v, j) => after1.k[v] = RANK(j + 5));
    const split = (o, groups) => { const r = { ...o }; for (const [list, piv] of groups) { const xs = list.map(v => o[v]).sort((a, b) => a - b); const next = [...list.filter(v => v < piv).sort((a, b) => o[a] - o[b]), piv, ...list.filter(v => v > piv).sort((a, b) => o[a] - o[b])]; next.forEach((v, j) => r[v] = xs[j]); } return r; };
    const G2 = [[[1, 2, 3], 2], [[5, 6, 7], 6]];
    const after2 = { l: split(after1.l, G2), k: split(after1.k, G2) };
    T_.t2 = T_.again; T_.t3 = Math.max(T_.again + 1.1, T_.fast);
    const done = t => { const d = [4]; if (t >= T_.t2 + .6) d.push(2, 6); if (t >= T_.t3 + .6) d.push(1, 3, 5, 7); return d; }; s.my.done = done;
    const mix = (a, b, k) => [0, 1, 2].map(j => lerp(a[j] || 0, b[j] || 0, k));
    const lockAt = (l, t) => {
      const v = l.size; let p = [X9(l.i), LY, 0];
      if (v === 4) { p = mix(p, [0, LY, 0], eio((t - T_.left) / .7)); p = mix(p, [0, -.75, .3], eio((t - T_.take) / .7)); p = mix(p, [0, LY, 0], eio((t - s.u[9].s + .1) / .6)); return p; }
      const t0 = v < 4 ? T_.left : T_.right, k = eio((t - t0 - (v % 4) * .05) / .7); p = mix(p, [after1.l[v], LY, 0], k); p[1] += (v < 4 ? .5 : .85) * sin(PI * k);
      const q = eio((t - T_.t2) / .7); if (q > 0 && after1.l[v] !== after2.l[v]) { p[0] = lerp(after1.l[v], after2.l[v], q); p[1] += (after2.l[v] > after1.l[v] ? .6 : -.35) * sin(PI * q); }
      return p;
    };
    const trip = (t, from, stops) => { let p = from; for (const [t0, to, d, up = 0] of stops) { const k = eio((t - t0) / d); if (k > 0) { p = mix(p, to, k); p[1] += up * sin(PI * k); } } return p; };
    const above = i => [X9(i), LY - 1.15, .5];
    const others = KI.filter(v => v !== 4);
    const keyAt = (k, t) => {
      const v = k.size, home = [X9(k.i), KY, 0];
      // the first try: one key, three locks
      let p = home;
      if (v === 6 && t < s.u[3].s + .5) return trip(t, home, [[T_.big, above(L(2)), .35], [T_.small, above(L(7)), .35], [T_.fits, above(L(6)), .35], [s.u[3].s - .2, home, .5]]);
      // the slow way: one lock after another
      if (v === 7 && between(t, T_.brute, s.u[6].s + .6)) { const d = (T_.bEnd - T_.brute) / 3; return trip(t, home, [[T_.brute, above(0), d * .7], [T_.brute + d, above(1), d * .5], [T_.brute + 2 * d, above(2), d * .5], [s.u[6].s - .1, home, .6]]); }
      if (v === 4) { const d = (T_.sEnd - T_.sweep) / 7, st = N(7, i => [T_.sweep + i * d, above(i), d * .9]); return trip(t, home, [...st, [T_.fit7, above(L(4)), .4], [T_.left, [0, LY - 1.15, .5], .7], [T_.take, [0, -1.85, .5], .7], [s.u[9].s - .1, [0, -.75, .2], .6]]); }
      // try the other keys in the lock that fitted: small ones go left, big ones right
      const small = v < 4, n = others.filter(x => (x < 4) === small).indexOf(v), t0 = (small ? T_.ks : T_.kb) + n * .28;
      p = trip(t, home, [[t0 - .35, [0, -1.75, .6], .35], [t0 + .05, [after1.k[v], KY, 0], .45, .25]]);
      const q = eio((t - T_.t2) / .7); if (q > 0) p = [lerp(after1.k[v], after2.k[v], q), KY + (after1.k[v] === after2.k[v] ? 0 : (after2.k[v] > after1.k[v] ? .5 : -.35) * sin(PI * q)), .2];
      return p;
    };
    s.my.lockAt = lockAt; s.my.keyAt = keyAt;
    s.sfx.push({ n: 'wrong', t: T_.big + .3, g: .25 }, { n: 'wrong', t: T_.small + .3, g: .25 }, { n: 'click', t: T_.fits + .3, g: .6 }, ...N(7, i => ({ n: 'tick', t: T_.sweep + (i + .9) * (T_.sEnd - T_.sweep) / 7, g: .3 })), { n: 'click', t: T_.fit7, g: .6 }, { n: 'slide', t: T_.left, g: .4 }, { n: 'slide', t: T_.right, g: .4 }, { n: 'slide', t: T_.ks, g: .3 }, { n: 'slide', t: T_.kb, g: .3 }, { n: 'wrong', t: T_.noth + .4, g: .25 }, { n: 'click', t: T_.t2 + .6, g: .5 }, { n: 'click', t: T_.t3 + .6, g: .6 }, { n: 'coin', t: T_.split, g: .5 });
    const k0 = sgn(s, 'IMC TRADING', 'A thousand keys #388', .6, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, 0, 100), 1.3]], .12);
    const door = G(R(.95, 2.0, .1, '#8f8f8f', 0, 0, 0, .03), ...[.2, 1.15].map(y => R(.66, .68, .03, '#6a6a6a', 0, y, .06, .02)), S(.06, '#e8e8e8', .33, 1.0, .1, 1), ...[0, 1, 2].map(i => B(.035, .34, .02, '#101010!', -.05 + i * .1, 1.55 - abs(i - 1) * .06, .1).rz((i - 1) * .7))).at(-.7, .3, -.45).sc(.62); door.rotation.z = .2; s.P.l.root.add(door, B(.07, 1.65, .07, '#b0b0b0', -1.14, 0, -.55), B(.75, .07, .07, '#b0b0b0', -.8, 1.65, -.55));
    const g_ = guest(s, 'l', { y: 560, h: 225 });
    return t => {
      const q = g_(t), d = done(t);
      const bars = t >= T_.q23;
      locks.forEach(l => {
        const v = l.size, p = lockAt(l, t); l.g.position.set(...p); l.g.scale.setScalar(1.3 + v * .022);
        let gold = d.includes(v) && t >= T_.fit7 && !(v === 4 && t < T_.fit7); if (between(t, T_.fits + .35, s.u[3].s) && v === 6) gold = true; if (between(t, T_.bEnd, s.u[6].s) && v === 7) gold = true;
        let open = gold ? 1 : 0; if (t >= T_.split) { gold = true; open = cl((t - T_.split - l.i * .05) / .25); }
        l.v.a.visible = !gold; l.v.g.visible = gold; l.sh.position.y = .12 + .2 * open;
        let op = 1; if (between(t, T_.take, s.u[9].s) && v !== 4) op = .45; if (between(t, T_.t2, s.u[11].s) && !gold) op = .65; if (bars && t < T_.split) op = .3;
        l.g.op = q > 0 ? .08 : op;
      });
      keys.forEach(k => {
        const v = k.size, p = keyAt(k, t); k.g.position.set(p[0], p[1] + (between(t, T_.same, s.u[3].s) && v !== 6 ? .14 * abs(sin((t - T_.same) * 7 + k.i)) : 0), p[2]);
        let gold = false; if (v === 6 && between(t, T_.big, s.u[3].s)) gold = true; if (v === 7 && between(t, T_.brute, s.u[6].s)) gold = true; if (v === 4 && t >= T_.sweep) gold = true; if (t >= T_.t2 && d.includes(v)) gold = true; if (t >= T_.split) gold = true;
        k.v.a.visible = !gold; k.v.g.visible = gold;
        let op = 1; if (between(t, T_.brute, s.u[6].s) && v !== 7) op = .35; if (between(t, T_.sweep, T_.take) && v !== 4) op = .35; if (between(t, T_.t2, s.u[11].s) && !gold) op = .65; if (bars && t < T_.split) op = .3;
        k.g.op = q > 0 ? .08 : op;
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]);
    const above = (str, c, o) => k.tag(str, at(0, 1.75), c, o);
    if (past('2@1,000') && !past(3)) { above('1,000 locks (7 drawn)', 'w', { k: on('2@1,000', .3), z: 48 }); k.tag('1,000 keys', at(0, -.85), 'w', { k: on('2@keys', .3), z: 48 }); }
    if (past('2@size') && !past(3)) k.tag('every lock a different size', at(0, 2.55), 'g', { k: on('2@size', .3), z: 46 });
    // too big, too small, fits
    const say = (size, str, c, from) => { const x = M.lockAt({ size, i: LI.indexOf(size) }, t)[0]; k.tag(str, at(x, 1.65), c, { k: cl((t - from - .3) / .25), z: 46 }); };
    if (between(t, M.big + .3, M.small + .3)) say(2, 'key too big', 'w', M.big);
    if (between(t, M.small + .3, M.fits + .3)) say(7, 'key too small', 'w', M.small);
    if (between(t, M.fits + .3, M.same)) say(6, 'fits', 'g', M.fits);
    if (between(t, M.same, s.u[3].s)) k.tag('the keys all look the same', at(0, -1.0), 'w', { k: cl((t - M.same) / .3), z: 46 });
    if (past(4) && !past(6)) k.tag('which key opens which?', at(0, -.9), 'g', { k: on(4, .3), z: 48 });
    // the slow way
    if (between(t, M.brute, s.u[6].s)) { const d = (M.bEnd - M.brute) / 3; [0, 1].forEach(i => { const p = at(X9(i), 1.4); if (t > M.brute + (i + .7) * d) k.cross(p[0], p[1], 24, 'w', cl((t - M.brute - (i + .7) * d) / .25), 11); }); if (past('6@quarter')) { k.tag('all 1,000 keys:', at(0, 2.75), 'w', { k: on('6@quarter', .3), z: 50 }); k.tag('about 250,000 goes', at(0, 2.05), 'g', { k: on('6@quarter', .3), z: 56 }); } }
    // one key in every lock, and what it says about each
    if (t >= M.sweep && t < s.u[8].s) { const d = (M.sEnd - M.sweep) / 7; LI.forEach((v, i) => { if (t < M.sweep + (i + .9) * d) return; const p = M.lockAt({ size: v, i }, t); if (v !== 4 && t > M.left - .1 && abs(p[0]) < 1) return; if (v === 4) { if (t >= M.fit7) k.tag('fits', at(p[0], 1.5), 'g', { k: cl((t - M.fit7) / .3), z: 46 }); } else { const lit = between(t, M.left, M.right) ? v < 4 : t >= M.right ? v > 4 : true; k.tag(v < 4 ? 'small' : 'big', at(p[0], p[1] + .95), 'w', { k: cl((t - M.sweep - (i + .9) * d) / .2), z: 44, a: lit ? 1 : .35 }); } }); }
    if (between(t, M.found, M.left)) k.tag('every lock: small or big', at(0, 2.45), 'g', { k: cl((t - M.found) / .3), z: 48 });
    if (between(t, M.oth, s.u[9].s)) { if (t >= M.ks) k.tag('small keys', at(-2.85, -1.05), 'w', { k: cl((t - M.ks) / .3), z: 46 }); if (t >= M.kb) k.tag('big keys', at(2.85, -1.05), 'w', { k: cl((t - M.kb) / .3), z: 46 }); }
    // two piles that never mix
    if (between(t, M.two, s.u[10].s)) { const q = cl((t - M.two) / .35); for (const sx of [-1, 1]) { const a = at(sx * 4.8, 1.4), b = at(sx * .85, KY - .8); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], 'g', 8, { close: 1, a: q }); k.tag(sx < 0 ? '3 small' : '3 big', [(a[0] + b[0]) / 2, a[1] - 48], 'g', { k: q, z: 48 }); } if (t >= M.noth) { const a = at(-2.85, KY + .75), b = at(2.85, LY - .75), e = cl((t - M.noth) / .5); k.seg(a[0], a[1], lerp(a[0], b[0], e), lerp(a[1], b[1], e), 'w', 8, { dash: [16, 14] }); k.cross((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 2, 38, 'w', cl((t - M.noth - .4) / .3), 16); k.tag('never a match', at(0, 2.5), 'w', { k: cl((t - M.noth) / .3), z: 46 }); } }
    if (between(t, M.again, s.u[11].s)) { above('split each pile again', 'g', { k: cl((t - M.again) / .3), z: 48 }); if (t >= M.t3 + .6) k.tag('all matched', at(0, 2.45), 'w', { k: cl((t - M.t3 - .6) / .3), z: 46 }); }
    // the two counts, side by side
    if (t >= M.q23 - .3 && t < s.u[12].s) { const x0 = at(-4.6, 0)[0], full = 880; const bar = (y, f, c, str, q) => { const py = at(0, y)[1]; k.seg(x0, py, x0 + full * f * eo(q), py, c, 30, { cap: 'butt' }); k.tag(str, [x0, py - 56], c, { k: q, z: 46, al: 'left' }); }; bar(2.45, 1, 'w', 'one by one: 250,000', cl((t - M.q23 + .3) / .4)); bar(1.45, .092, 'g', 'splitting: about 23,000', cl((t - M.q23) / .5)); if (t >= M.ten) k.tag('10 times quicker', [x0 + 745, at(0, 1.45)[1] - 50], 'g', { k: cl((t - M.ten) / .3), z: 46 }); }
  },
});
// ------------------------------------------------------------------ 484 · three taxis home
const TX = [-3.35, 0, 3.35], PAY = [2, 5, 4], BACK = [1, 0, 2];
const WX = i => (i - 4.5) * .92, WY = -2.1, UY = -.5;
const UP = (tx, j, n) => [TX[tx] + (j - (n - 1) / 2) * .58, UY];
const taxiM = () => { const make = (body, dk) => G(R(2.6, .6, .5, body, 0, .3, 0, .18), poly([[-.85, 0], [.85, 0], [.5, .52], [-.55, .52]], .4, body, -.05, .86, 0), poly([[-.68, .06], [-.05, .06], [-.05, .42], [-.46, .42]], .03, '#101010!', -.05, .86, .22), poly([[.05, .06], [.66, .06], [.42, .42], [.05, .42]], .03, '#101010!', -.05, .86, .22), R(.5, .2, .2, '#f4f2ea!', -.05, 1.38, 0, .05), ...[-.82, .82].map(x => G(C(.3, .3, .56, '#141414', 0, 0, 0, 22).rx(PI / 2).at(0, 0, -.28), C(.13, .13, .04, '#bbbbbb!', 0, 0, 0, 16).rx(PI / 2).at(0, 0, .29)).at(x, .3, 0)), ...N(8, i => B(.14, .13, .02, i % 2 ? '#101010!' : dk, -.49 + i * .14, .53, .26))); const v = { a: make('#9a9a9a', '#eeeeee!'), g: make(GO + '!', '#eeeeee!') }; return { g: G(v.a, v.g), v }; };
const priceB = (i, bg) => card(3.15, 1.14, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = '#0a0a0a'; g.lineWidth = H * .045; g.strokeRect(H * .07, H * .07, W - H * .14, H - H * .14); txt(g, `pay £${PAY[i]}`, W / 2, H * .34, H * .46); txt(g, BACK[i] ? `get £${BACK[i]} back` : 'nothing back', W / 2, H * .74, H * .34); });
const coinM = () => card(.82, .82, (g, W, H) => { g.fillStyle = GO; g.beginPath(); g.arc(W / 2, H / 2, W * .48, 0, TAU); g.fill(); g.strokeStyle = '#3a2a08'; g.lineWidth = W * .05; g.beginPath(); g.arc(W / 2, H / 2, W * .39, 0, TAU); g.stroke(); txt(g, '£1', W / 2, H * .56, H * .46, '#17130a'); }, { cut: true });
F.QQ484 = lesson({
  skin: SK.noir, n: 15, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'quirky*.55', cy: [800, 890, 640], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@3', '', '3 taxis'], ['2@order', '', 'any order', 'g'], ['3@front', '', 'cash up front']],
  cast: { c: ['s2 w:1.15 h:crop/grey mo:grey t:shirt/grey l:char f:black hat:cap/black nomark', 0, -9, 0, { to: 'cam', arm: 'rest' }] }, acts: { 14: 'c:flat+shrug' },
  work: [["9@haven't", '£8 fails: £2 left, £4 wanted'], ['11@£10', '£4 last: £6 lost + £4 = {g|£10}'], ['12@£8', '£5 last: £3 lost + £5 = £8'], ['12@£9', '£2 last: £7 lost + £2 = £9']], answer: ['13@£10', '£10'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(backdrop(.5, .47));
    // a wet street: kerb, and the cabs smeared in the puddles
    s.add(B(12, .09, .4, '#8a8a8a', 0, .0, -.2), ...N(26, i => { const r = rng('wet' + i); return B(.5 + 1.4 * r(), .025, .02, '#5a5a5a!', -5 + 10 * r(), -3.6 + 3.3 * r(), -1.2); }), ...N(40, i => { const r = rng('rain' + i); return B(.014, .34, .014, '#6a6a6a!', -5.4 + 10.8 * r(), -3 + 8 * r(), -1.25).rz(-.2); }));
    const cabs = TX.map((x, i) => { const c = taxiM(); c.g.position.set(x, .09, 0); c.g.scale.setScalar(1.1); s.add(c.g); const b = { w: priceB(i, '#e6e3da'), g: priceB(i, GO) }; const bg = G(b.w, b.g).at(x, 2.44, .1); s.add(bg); return { ...c, b, bg }; });
    const coins = N(10, i => { const m = coinM(); s.add(m); return m; });
    // every move of the money: who holds which coins, and from when
    const ids = (a, b) => N(b - a, i => a + i);
    const st = [], put = (t, o, d = .45) => st.push({ t, d, w: [], 0: [], 1: [], 2: [], ...o });
    const t3 = [w(3, '£2', -.2), w(3, '£1', -.15), w(3, '£5', -.2), w(3, '£4', -.2), w(3, '£2#2', -.15)];
    put(0, {});
    put(t3[0], { 0: ids(0, 2) }); put(t3[1], { 0: [0], w: [1] }); put(t3[2], { 0: [0], 1: ids(1, 6) }); put(t3[3], { 0: [0], 1: ids(1, 6), 2: ids(6, 10) }); put(t3[4], { 0: [0], 1: ids(1, 6), 2: [6, 7], w: [8, 9] });
    put(s.u[3].s, {});
    const c1 = w(6, '£1', -.15), c5 = w(6, '£5', -.15), c2 = w(6, '£2', -.15), c8 = w(6, '£8', -.1);
    put(c1, { 0: [0] }); put(c5, { 0: [0], 1: ids(1, 6) }); put(c2, { 0: [0], 1: ids(1, 6), 2: [6, 7] });
    put(c8, { w: ids(0, 8) }, .6);
    const l0 = w(7, 'lucky'), l1 = w(7, 'But', -.45), dl = Math.max(.12, (l1 - l0) / 5);
    put(l0, { 2: ids(0, 4), w: ids(4, 8) }, dl * .9); put(l0 + dl, { 2: [2, 3], w: [0, 1, 4, 5, 6, 7] }, dl * .9); put(l0 + 2 * dl, { 2: [2, 3], 0: [4, 5], w: [0, 1, 6, 7] }, dl * .9); put(l0 + 3 * dl, { 2: [2, 3], 0: [5], w: [0, 1, 4, 6, 7] }, dl * .9); put(l0 + 4 * dl, { 2: [2, 3], 0: [5], 1: [0, 1, 4, 6, 7] }, dl * .9);
    put(w(7, 'try', -.1), { w: ids(0, 8) }, .5);
    const p5 = w(8, '£5', -.1), p3 = w(8, '£3', -.2), p2 = w(8, '£2', -.1), p1 = w(8, '£1', -.1), p4 = w(9, '£4', -.1);
    put(p5, { 1: ids(0, 5), w: [5, 6, 7] }); put(p2, { 1: ids(0, 5), 0: [5, 6], w: [7] }); put(p1, { 1: ids(0, 5), 0: [6], w: [5, 7] }, .4);
    put(p4, { 1: ids(0, 5), 0: [6], 2: [5, 7] });
    const need = w(11, 'need'), five = w(12, '£5', -.1), two = w(12, '£2', -.1);
    put(need, { 1: ids(0, 5), 0: [6], w: [5, 7, 8, 9] }, .6);
    put(five, { 0: [0], 2: [1, 2], w: ids(3, 8) }, .6);
    put(two, { 1: ids(0, 5), 2: [5, 6], w: [7, 8] }, .6);
    put(s.u[12].s, { w: ids(0, 10) }, .7);
    st.sort((a, b) => a.t - b.t);
    const spot = (state, i) => { for (const tx of [0, 1, 2]) { const j = state[tx].indexOf(i); if (j >= 0) return [...UP(tx, j, state[tx].length), .69]; } const j = state.w.indexOf(i); return j >= 0 ? [WX(j), WY, 1] : null; };
    const T_ = s.my = { st, t3, c1, c5, c2, c8, l0, l1, p5, p3, p2, p1, p4, short: w(9, "haven't"), late: w(9, 'matter'), lost: w(10, 'lost'), lot: w(10, 'lot'), six: w(11, '£6', -.1), need, ten: w(11, '£10'), five, eight: w(12, '£8'), two, nine: w(12, '£9'), ans: w(13, '£10') };
    T_.now = t => st.reduce((a, q) => t >= q.t ? q : a, st[0]);
    // which cab is being talked about
    T_.lit = t => {
      if (between(t, s.u[2].s, s.u[3].s)) return t >= t3[3] ? [2] : t >= t3[2] ? [1] : t >= t3[0] ? [0] : [];
      if (between(t, s.u[5].s, s.u[6].s)) return t >= c8 ? [] : t >= c2 ? [2] : t >= c5 ? [1] : t >= c1 ? [0] : [];
      if (between(t, l0, w(7, 'try'))) return t >= l0 + 4 * dl ? [1] : t >= l0 + 2 * dl ? [0] : [2];
      if (between(t, s.u[7].s, s.u[8].s)) return t >= p2 ? [0] : t >= p5 ? [1] : [];
      if (between(t, s.u[8].s, s.u[9].s)) return [2];
      if (between(t, T_.lot, s.u[10].s)) return [2];
      if (between(t, s.u[10].s, s.u[11].s)) return [2];
      if (between(t, s.u[11].s, s.u[12].s)) return t >= two ? [0] : [1];
      return [];
    };
    s.sfx.push(...st.filter(q => q.t > 0 && q.t !== s.u[3].s).map(q => ({ n: 'coin', t: q.t + .1, g: .3 })), { n: 'wrong', t: T_.short, g: .4 });
    const k0 = sgn(s, 'DA VINCI', 'Three taxis home #484', .6, 100);
    view(s, [k0, [{ t: 1.4 }, ...front(0, 0, 100), 1.3]], .12);
    const behind = taxiM(); behind.v.g.visible = false; behind.g.position.set(.6, .2, -.9); behind.g.scale.setScalar(.8); s.P.c.root.add(behind.g);
    const g_ = guest(s, 'c', { y: 560, h: 225 });
    return t => {
      const q = g_(t), lit = T_.lit(t);
      cabs.forEach((c, i) => { const on = lit.includes(i); c.v.a.visible = !on; c.v.g.visible = on; c.b.w.visible = !on; c.b.g.visible = on; const op = q > 0 ? .08 : lit.length && !on ? .4 : 1; c.g.op = op; c.bg.op = op; });
      let n = 0; st.forEach((x, i) => { if (t >= x.t) n = i; });
      coins.forEach((m, i) => {
        const cur = st[n], to = spot(cur, i), prev = n > 0 ? spot(st[n - 1], i) : null;
        m.visible = !!to && q < .95; m.op = 1 - q; if (!to) return;
        const from = prev || [WX(9.5), WY, 1], e = eio((t - cur.t - (to && prev && to[0] === prev[0] && to[1] === prev[1] ? 0 : (i % 5) * .025)) / cur.d);
        m.position.set(lerp(from[0], to[0], e), lerp(from[1], to[1], e) + .35 * sin(PI * e) * (from[1] !== to[1] ? 1 : 0), .5 + i * .004); m.scale.setScalar(lerp(from[2], to[2], e));
      });
    };
  },
  draw(k) {
    const { t, s, P, past, on } = k, M = s.my;
    if (t < 2.3) return;
    const at = (x, y) => P([x, y, 0]), cur = M.now(t), cash = cur.w.length;
    const bottom = (str, c = 'w', q = 1) => k.tag(str, at(0, -2.98), c, { k: q, z: 52 });
    const under = (i, str, c = 'w', q = 1) => k.tag(str, at(TX[i], -1.2), c, { k: q, z: 44 });
    // the money the cab holds on to
    if (between(t, M.t3[0], s.u[3].s)) { if (t >= M.t3[1] + .4) under(0, 'keeps £1'); if (t >= M.t3[2] + .4) under(1, 'keeps £5'); if (t >= M.t3[4] + .4) under(2, 'keeps £2'); }
    if (past(4) && !past(6)) { bottom('your cash: £ ?', 'g', on(4, .3)); const a = at(-4.5, WY + .55), b = at(4.5, WY - .55); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], 'g', 7, { close: 1, dash: [20, 18], a: on(4, .3) }); }
    if (between(t, M.c1, M.c8)) { under(0, 'costs £1'); if (t >= M.c5) under(1, 'costs £5'); if (t >= M.c2) under(2, 'costs £2'); }
    if (between(t, M.c8, M.l0)) bottom('£8 enough?', 'g', cl((t - M.c8) / .3));
    // the order they come in
    const badge = (i, str, q) => { if (q <= 0) return; const p = at(TX[i] - 1.22, 1.62); k.disc(str, p[0], p[1] - 8, 33, 'g', { k: q }); };
    if (between(t, M.l0, M.st.find(q => q.t > M.l0 + .2 && q.w.length === 8)?.t ?? s.u[7].s)) { badge(2, '1', 1); if (t >= M.st.filter(q => q.t >= M.l0)[2].t) badge(0, '2', 1); if (t >= M.st.filter(q => q.t >= M.l0)[4].t) badge(1, '3', 1); bottom(`lucky order: ${cash ? `£${cash} left` : 'you make it'}`, 'w'); }
    if (between(t, s.u[7].s, s.u[11].s)) { if (t >= M.p5) badge(1, '1', cl((t - M.p5) / .3)); if (t >= M.p2) badge(0, '2', cl((t - M.p2) / .3)); if (t >= M.p4) badge(2, '3', cl((t - M.p4) / .3)); }
    if (between(t, M.st.find(q => q.t > M.l0 + .2 && q.w.length === 8).t, M.p4)) bottom(`your cash: £${cash}`, 'g');
    if (between(t, M.p4, s.u[9].s)) { // two coins there, two missing
      for (const j of [2, 3]) { const p = at(TX[2] + (j - 1.5) * .58 + .58, UY); if (t >= M.short) ring(k, p[0], p[1], 22, 'w', 6, cl((t - M.short) / .3)); }
      if (t >= M.short) under(2, '£2 short', 'g', cl((t - M.short) / .3));
      if (t >= M.late) bottom('money back comes too late', 'w', cl((t - M.late) / .3)); }
    if (between(t, s.u[9].s, s.u[10].s)) { if (t >= M.lost) { under(0, 'lost £1', 'w', cl((t - M.lost) / .3)); under(1, 'lost £5', 'w', cl((t - M.lost) / .3)); } if (t >= M.lot) under(2, 'wants £4', 'g', cl((t - M.lot) / .3)); }
    if (between(t, s.u[10].s, s.u[11].s)) { badge(2, '3', 1); if (t >= M.six) { under(0, 'lost £1'); under(1, 'lost £5'); } if (t >= M.need) { under(2, 'needs £4', 'g', cl((t - M.need) / .3)); bottom(t >= M.ten ? '£6 lost + £4 = £10' : `your cash: £${cash}`, 'g'); } }
    if (between(t, M.five, M.two)) { badge(1, '3', 1); under(0, 'lost £1'); under(2, 'lost £2'); under(1, 'needs £5', 'g'); if (t >= M.eight) bottom('£3 lost + £5 = £8', 'g', cl((t - M.eight) / .3)); }
    if (between(t, M.two, s.u[12].s)) { badge(0, '3', 1); under(1, 'lost £5'); under(2, 'lost £2'); under(0, 'needs £2', 'g'); if (t >= M.nine) bottom('£7 lost + £2 = £9', 'g', cl((t - M.nine) / .3)); }
    if (past(13)) bottom(`your cash: £${cash}`, 'g', on(13, .3));
  },
});
export default F;
