// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, place, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// every scene faces the camera. At h = 19.2 one unit is 100 pixels and x = 0, y = 0 sits in the middle of the free space
const MAIN = { at: [0, 0, 0], el: 0, h: 19.2, fov: 30 };
const unit = k => k.P([1, 0, 0])[0] - k.P([0, 0, 0])[0];
const txt = (k, str, p, z, c = WH, a = 1, al = 'center') => { const v = k.P(p); mono(k.g, str, v[0], v[1], z, c, al, a); };
const frame = (w, h, y = 0, c = '#5a5a5a') => G(R(w, h, .3, '#101010', 0, y - h / 2, -.75, .2), ...[-1, 1].flatMap(q => [R(w + .14, .14, .34, c, 0, y + q * h / 2 - .07, -.65, .05), R(.14, h, .34, c, q * w / 2, y - h / 2, -.65, .05)]));
const seen = (o, v) => { o.visible = !!v; };
const grow = (o, q) => { o.visible = q > 0; o.scale.setScalar(Math.max(.01, back(cl(q)))); };
// a tile that can be plain, lit or dead
const tile3 = (w, h, x, y, plain = '#2a2a2a', hot = '#8a5a10', dead = '#080808') => { const m = [plain, hot, dead].map(c => R(w, h, .24, c, 0, -h / 2, 0, .06)); const o = G(...m); o.position.set(x, y, -.12); o.set = i => m.forEach((q, j) => q.visible = i === j); o.set(0); return o; };
// ================================================================== 396 · find the submarine. A sonar console: the line, then a grid of start and speed numbered in a spiral. The quip is on the dock
{
const sub = () => { const g = G(); const hull = C(.42, .42, 1.7, '#8f8f8f', 0, -.85, 0, 20); const body = G(hull, S(.42, '#8f8f8f', 0, .85, 0, 2), S(.42, '#8f8f8f', 0, -.85, 0, 2)); body.rotation.z = -PI / 2; g.add(body, R(.7, .5, .45, '#a8a8a8', .15, .3, 0, .14), C(.05, .05, .5, '#d0d0d0', .25, .75, 0, 10), B(.24, .1, .1, '#d0d0d0', .34, 1.2, 0), B(.14, .7, .08, '#c8861c', -1.34, -.35, 0), ...[-.55, -.1, .35, .8].map(x => S(.09, '#ffc44d!', x, 0, .42, 1))); return g; };
const SP = [[0, 0]]; { let x = 0, y = 0, dx = 1, dy = 0, n = 1; while (SP.length < 529) { for (let q = 0; q < 2; q++) { for (let i = 0; i < n; i++) { x += dx; y += dy; SP.push([x, y]); } [dx, dy] = [-dy, dx]; } n++; } }
const CX = c => c * .9 + .4, CY = r => .45 - r * .74;   // start -2..2, speed -2..2 (top to bottom)
F.QQ396 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 84 }, n: 13, ask: 4, feats: ['brainteasers', 'quant_puzzles', 'interview_questions'], music: 'spy*.5', cy: [800, 900, 645], y0: 1000,
  cast: { s: ['s5 h:curly/black t:hoodie/white l:navy f:black beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest', talk: 'point' }] }, acts: { 12: 's:flat+present+look>cam', 13: 's:smile+hips+look>cam' },
  facts: [['2@same', 'moves', 'same steps', 'g'], ['3@started', 'start, speed', '?', 'w'], ['3@check', 'check', '1 spot', 'b']],
  work: [['7@grid', 'grid: every start, every speed'], ['8@spiral', 'spiral: every box gets a number'], ['9@1', 'minute n: check for box n'], ['10@500', 'box 500: found on minute {g|500}']], answer: ['11@always', 'yes, always'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const T_ = s.T_ = { grid: w(7, 'grid') - .25, top: w(7, 'top'), side: w(7, 'side'), spir: w(8, 'spiral') - .2, all: w(8, 'Every'), m1: w(9, '1'), m2: w(9, '2'), big: w(10, 'If') - .2, n5: w(10, '500#2'), found: w(11) - .15 };
    const console_ = frame(9.8, 6.8, -.05); s.add(console_, ...N(5, i => S(.14, i % 2 ? '#c8861c' : '#777777', -3.2 + i * 1.6, 3.55, -.5, 1)));
    const water = G(); s.add(water);
    const line = G(B(9.4, .07, .1, '#c0c0c0', 0, -.035, 0), ...N(9, i => B(.06, .34, .1, '#c0c0c0', (i - 4) * 1.05, -.17, 0))); s.add(line);
    const a = sub(); s.add(a); const ghosts = N(5, () => { const o = sub(); s.add(o); return o; });
    const rings = N(3, () => { const o = T(1, .035, '#9a9a9a', 0, 0, .3, 40); s.add(o); return o; });
    const cells = N(25, i => { const o = tile3(.78, .66, CX(i % 5 - 2), CY(Math.floor(i / 5) - 2)); s.add(o); return o; });
    // the harbour for the end
    const dock = G(); s.add(dock);
    const boat = sub(); boat.scale.setScalar(1.75); boat.position.set(-1.9, -.3, -.4); dock.add(boat);
    dock.add(B(5.4, 1.3, .5, '#123a5a', -2.5, -1.9, .1), ...N(4, j => G(...N(7, i => T(.36, .05, '#8f8f8f', -4.8 + i * .78 + (j % 2) * .39, -.9 - j * .4, .4, 12, {}, PI * .8).rz(PI * .1)))),
      B(4.4, .34, 1.4, '#6a6a6a', 2.9, -1.95, .2), ...[1.1, 2.6, 4.2].map(x => C(.16, .16, 2.2, '#4a4a4a', x, -4.1, .3, 10)), C(.17, .22, .55, '#b0b0b0', 1.05, -1.65, .8, 12), rod([.4, -.05, .1], [1.05, -1.2, .8], .05, '#e0e0e0'));
    const k0 = opening(s, 'JUMP TRADING', 'Find the submarine #396', 0, 0, 5, .86);
    const own = guest(s, 's', { from: 'right', x: 800, y: 640, h: 285, yaw: -.35 });
    orbit(s, [k0, [{ t: 1.05 }, MAIN, 1.2]], .12);
    // where the hidden one is on the line: a hop a minute
    s.hop = t => { const t0 = w(2, 'moves') - .1, i = Math.max(0, (t - t0) / .9), n = Math.floor(i), q = eio(cl((i - n) * 1.8)); const m = (n % 6) + q; return { x: -3.6 + 1.05 * m, up: sin(PI * q) * (i > 0 ? 1 : 0), n, q: i - n }; };
    s.ly = t => lerp(-.5, -2.45, eio((t - T_.grid + .3) / .6));
    s.sfx.push({ n: 'ding', t: w(3, 'check') + .2, g: .35 }, { n: 'whoosh', t: T_.grid, g: .35 }, { n: 'slide', t: T_.spir, g: .4 }, { n: 'ding', t: T_.m1 + .5, g: .35 }, { n: 'ding', t: T_.m2 + .5, g: .35 }, { n: 'whoosh', t: T_.big, g: .35 }, { n: 'ding', t: T_.n5 + .3, g: .6 }, { n: 'splash', t: s.u[11].s - .4, g: .5 }, ...N(8, i => ({ n: 'tick', t: T_.spir + i * .2, g: .2 })));
    return t => {
      own(t); const quay = t >= s.gst; seen(dock, quay); seen(console_, !quay);
      const ly = s.ly(t); line.position.y = ly; seen(line, !quay && !(t > T_.big && t < T_.n5 - .2));
      const h = s.hop(t), vanish = t > w(2, 'hiding') + .4 && t < w(2, 'moves') - .1;
      // the hidden sub: hops before the grid, then only shows when it is found
      let x = h.x, y = ly + .75 + h.up * .5, sc = 1, v = !vanish && t < T_.grid - .3 && !(t > w(6) && t < w(7));
      if (t > T_.n5 && t < T_.found) { v = true; x = 2.1; y = ly + .5; sc = .75; }
      if (t >= T_.found) { v = !quay; const q = eio((t - T_.found) / .6); x = lerp(2.1, 0, q); y = lerp(ly + .5, .2, q); sc = lerp(.75, 2, q); }
      seen(a, v); a.position.set(x, y, .2); a.scale.setScalar(sc);
      // endless starts, then endless speeds
      ghosts.forEach((o, i) => { const q = cl((t - w(6, 'places') - i * .12) / .3), on = t > w(6, 'places') && t < w(7) - .1; o.visible = on && q > 0; const sp = cl((t - w(6, 'speeds')) / .4), gx = -3.6 + i * 1.8, gy = lerp(ly + .55, 2.1 - i * .98, eio(sp)); o.position.set(lerp(gx, -3.2 + ((t - w(6, 'speeds')) * (i + 1) * .9) % 6.2 * sp + (1 - sp) * (gx + 3.2), sp), gy, .2); o.scale.setScalar(.55 * Math.max(.01, back(q))); });
      // sonar rings on the spot being checked
      let pt = null; if (t > w(3, 'check') && t < w(4) - .2) pt = [2.1, ly]; if (t > T_.m1 + .2 && t < T_.big) pt = [(t < T_.m2 ? 0 : 1) * 1.05, ly]; if (t > T_.n5) pt = t < T_.found ? [2.1, ly + .4] : [0, .2];
      rings.forEach((o, i) => { seen(o, pt && !quay); if (!pt) return; const q = (t * .8 + i / 3) % 1; o.position.set(pt[0], pt[1], .4); o.scale.setScalar((t > T_.found ? 3.2 : t > T_.n5 ? 1.5 : .85) * (.15 + q)); });
      cells.forEach((o, i) => { const q = cl((t - T_.grid - (i % 5 + Math.floor(i / 5)) * .08) / .3), a5 = i % 5 - 2, b5 = Math.floor(i / 5) - 2, n = SP.findIndex(p => p[0] === a5 && p[1] === b5); o.visible = q > 0 && t < T_.big; o.scale.setScalar(Math.max(.01, back(q))); o.set((t > T_.m1 - .1 && t < T_.m2 - .1 && n === 0) || (t >= T_.m2 - .1 && n === 1) ? 1 : 0); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, T_ = s.T_, u = unit(k); if (t < 2.05) return; const ly = s.ly(t);
    const lineNums = !(t > T_.big && t < T_.n5 - .2);
    if (lineNums && t > w0(s, 2, 'line') && t < T_.found) { [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach(i => txt(k, String(i), [i * 1.05, ly - .48, .1], 40, G1)); if (t < T_.grid - .3) { txt(k, '← forever', [-3.1, ly - 1.05, 0], 46, WH); txt(k, 'forever →', [3.1, ly - 1.05, 0], 46, WH); } }
    const h = s.hop(t);
    if (past('2@moves') && !past(3)) { k.tag('same steps each minute', P([0, 2.3, 0]), 'g', { z: 50, k: on('2@moves', .3) }); N(Math.min(5, h.n % 6), i => { const a = -3.6 + 1.05 * i; k.path(N(9, j => [a + 1.05 * j / 8, ly + 1.5 + .45 * sin(PI * j / 8), .2]), AM, 7); }); }
    if (past('2@hiding') && !past('2@moves')) txt(k, '?', [-1.5, ly + .9, 0], 140, AM, on('2@hiding', .4));
    if (past('3@started') && !past(4)) { k.tag('started where?', P([-2.2, 2.7, 0]), 'w', { z: 48, k: on('3@started', .3) }); if (past('3@far')) k.tag('how far each?', P([2.2, 2.0, 0]), 'w', { z: 48, k: on('3@far', .3) }); if (past('3@way')) k.tag('← or →', P([-1.6, 1.3, 0]), 'g', { z: 56, k: on('3@way', .3) }); if (past('3@check')) k.tag('check here: empty', P([1.8, ly - 1.75, 0]), 'b', { z: 44, k: on('3@check', .4) }); }
    if (past(6) && !past(7)) { if (!past('6@speeds')) k.tag('endless starts', P([0, 2.2, 0]), 'w', { z: 60, k: on('6@places', .3) }); else { k.tag(past('6@hopeless') ? 'hopeless?' : 'endless speeds', P([0, 2.95, 0]), past('6@hopeless') ? 'g' : 'w', { z: past('6@hopeless') ? 80 : 60 }); } }
    // the grid: headers, then the spiral
    if (t > T_.grid && t < T_.big) {
      if (past('7@top')) { txt(k, 'where it started', [.4, 3.08, 0], 44, AM, on('7@top', .3)); N(5, i => txt(k, String(i - 2), [CX(i - 2), 2.55, 0], 42, WH, cl((t - T_.top - i * .08) / .2))); }
      if (past('7@side')) { const p = P([-3.75, .45, 0]); g.save(); g.translate(p[0], p[1]); g.rotate(-PI / 2); mono(g, 'steps a minute', 0, 0, 44, AM, 'center', on('7@side', .3)); g.restore(); N(5, i => txt(k, String(i - 2), [-2.4, CY(i - 2), 0], 42, WH, cl((t - T_.side - i * .08) / .2))); }
      const nAt = i => i < 9 ? T_.spir + i * .22 : T_.all + (i - 9) * .06;
      const pts = []; for (let i = 0; i < 25 && t > nAt(i); i++) pts.push([CX(SP[i][0]), CY(SP[i][1]), .15]); if (pts.length > 1 && t < T_.m1 - .2) k.path(pts, G2, 9);
      for (let i = 0; i < 25; i++) { if (t <= nAt(i)) continue; const hot = (i === 0 && t > T_.m1 - .1 && t < T_.m2 - .1) || (i === 1 && t >= T_.m2 - .1); txt(k, String(i + 1), [CX(SP[i][0]), CY(SP[i][1]), .15], 50, hot ? AM : WH); }
      if (past('8@Every') && !past(9)) txt(k, '… and on outwards', [.4, -1.66, 0], 40, G1, on('8@Every', .4));
      if (past('9@1')) { const two = t > T_.m2 - .1; k.tag(two ? 'minute 2: check 1' : 'minute 1: check 0', P([-2.4, ly + .62, .3]), 'g', { z: 42 }); }
    }
    // a much bigger grid, numbered round to 500
    if (t > T_.big && t < T_.found) {
      const c = .22, X = q => q * c, Y = q => .75 - q * c, n = Math.floor(lerp(25, 500, eio((t - T_.big - .3) / (at('10@500') - T_.big - .3)))), cs = u * c;
      for (let i = 0; i < 529; i++) { const [a, b] = SP[i], p = P([X(a), Y(b), 0]); g.fillStyle = i < n ? '#1f7a4a' : '#0a2a1a'; g.fillRect(p[0] - cs * .42, p[1] - cs * .42, cs * .84, cs * .84); }
      k.path(N(Math.max(2, n), i => [X(SP[i][0]), Y(SP[i][1]), 0]), G1, 3, { casing: null });
      if (past('10@500')) { const p = P([X(SP[499][0]), Y(SP[499][1]), 0]); g.fillStyle = AM; g.fillRect(p[0] - cs, p[1] - cs, cs * 2, cs * 2); k.tag('box 500', [p[0], p[1] - 66], 'g', { z: 52, k: on('10@500', .3) }); }
      if (past('10@500#2')) k.tag('minute 500: there it is', P([-.6, ly + 1.45, .3]), 'g', { z: 46, k: on('10@500#2', .3) });
      else txt(k, 'box ' + Math.min(500, n), [0, -2.25, 0], 64, WH);
    }
    if (t >= T_.found) k.tag('found!', P([0, 2.3, 0]), 'g', { z: 100, k: cl((t - T_.found - .3) / .3) });
  },
});
}
function w0(s, n, q) { return s.wt(n, q) - .3; }
// ================================================================== 474 · nine units of battery. A dying keypad: the battery bars are the sum, the typed digits sit under the blocks they use
{
const COST = [4, 3, 2, 5, 6, 7, 2, 5, 5], BX_ = i => (i - 4) * .88 - .12, KX = i => (i % 3 - 1) * 2.55, KY = i => -.05 - Math.floor(i / 3) * 1.22, DY = 1.25, BY = 2.38;
const BLK = [[0, 2], [2, 2], [4, 2], [6, 3]], MID = BLK.map(([a, n]) => (BX_(a) + BX_(a + n - 1)) / 2);
F.QQ474 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 88 }, n: 13, ask: 4, feats: ['brainteasers', 'mental_maths', 'timed_oa_prep'], music: 'funk*.45', cy: [800, 900, 645], y0: 1000,
  cast: { k: ['s3 h:bun/brown t:puffer/white l:navy f:white lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 12: 'k:sad+hold+look>cam', 13: 'k:smile+hold+look>cam' },
  facts: [['2@9', 'battery', '9 units', 'g'], ['3@small', 'small number', '= cost', 'g'], ['3@exactly', 'use', 'exactly 9', 'w']],
  work: [['7@most', 'cheapest cost 2: 4 digits'], ['8@swap', '1 spare: 2 + 2 + 2 + 3'], ['9@7', 'costs 2: {g|7}', '9@3', '   costs 3: {g|2}'], ['10@front', 'big ones first: 7 7 7 2']], answer: ['11@7', '7,772'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(frame(9.8, 6.9, 0));
    // the battery
    s.add(...[-1, 1].map(q => B(8.2, .1, .3, '#b0b0b0', -.12, BY + q * .42 - .05, -.2)), ...[-1, 1].map(q => B(.1, .94, .3, '#b0b0b0', -.12 + q * 4.1, BY - .47, -.2)), R(.28, .46, .3, '#b0b0b0', 4.2, BY - .23, -.2, .06));
    const seg = N(9, i => { const o = tile3(.76, .62, BX_(i), BY, '#141414', '#d89420', '#6a6a6a'); s.add(o); return o; });
    const extra = [0, 1].map(i => { const o = tile3(.76, .62, BX_(8) + .88 * i, BY, '#141414', '#d89420', '#6a6a6a'); s.add(o); return o; });
    const slots = MID.map(x => { const o = R(1.3, 1.02, .2, '#050505', 0, -.51, 0, .08); const rim = R(1.42, 1.14, .14, '#8a8a8a', 0, -.57, -.08, .1); const q = G(rim, o); q.position.set(x, DY, -.2); s.add(q); return q; });
    const keys = N(9, i => { const o = tile3(2.3, 1.08, KX(i), KY(i), '#333333', '#8a5a10', '#161616'); s.add(o); return o; });
    const k0 = opening(s, 'IBM', 'Nine units of battery #474', 0, 0, 5, .8);
    const own = guest(s, 'k', { from: 'right', x: 660, y: 600, h: 290, yaw: -.12 });
    // a dead phone on a loose cable, in her hand
    const phone = G(R(.42, .78, .08, '#e0e0e0', 0, -.3, 0, .07), texq(.36, .68, (g, W, H) => { g.fillStyle = '#050505'; g.fillRect(0, 0, W, H); g.strokeStyle = '#ffffff'; g.lineWidth = W * .05; g.strokeRect(W * .2, H * .38, W * .54, H * .2); g.fillStyle = '#ffffff'; g.fillRect(W * .74, H * .44, W * .08, H * .08); g.fillStyle = '#ffb030'; g.fillRect(W * .23, H * .4, W * .07, H * .16); mono(g, '0%', W / 2, H * .72, W * .3, '#ffb030'); }, 0, .09, .045, 0, { glow: 1, res: 500 }), rod([0, -.3, 0], [.05, -.62, .05], .025, '#d0d0d0'), rod([.05, -.62, .05], [.36, -.7, .08], .025, '#d0d0d0'), B(.14, .09, .06, '#ffb838', .42, -.75, .08));
    s.add(phone);
    orbit(s, [k0, [{ t: 1.05 }, MAIN, 1.2]], .12);
    // which bars are lit at time t
    s.bars = t => {
      if (t < w(2, '9')) return N(9, i => i < 1 && (t * 2 % 1) < .6 ? 1 : 0);
      if (t < w(7) - .1) { let n = Math.floor(cl((t - w(2, '9')) / .7) * 9); if (t > w(2, 'press') && t < w(3) - .2) n = 9 - COST[1] * (t > w(2, 'uses')); return N(9, i => i < n ? 1 : 0); }
      if (t < w(8, 'swap')) { const b = Math.floor(cl((t - w(7, '4')) / .9) * 4 + .001); return N(9, i => i < b * 2 ? (Math.floor(i / 2) % 2 ? 2 : 1) : (i === 8 && t > w(8, '1') && (t * 3 % 1) < .65 ? 1 : 0)); }
      return N(9, i => (i < 6 ? Math.floor(i / 2) % 2 : 1) ? 2 : 1);
    };
    s.sfx.push(...N(5, i => ({ n: 'tick', t: w(2, '9') + i * .13, g: .3 })), { n: 'wrong', t: w(7, '5') + .2, g: .35 }, { n: 'swish', t: w(8, 'swap'), g: .4 }, { n: 'click', t: w(9, '7'), g: .6 }, { n: 'click', t: w(9, '2#2'), g: .6 }, ...['7', '7#2', '7#3', '2'].map(q => ({ n: 'click', t: w(10, q), g: .55 })), { n: 'ding', t: w(11, '7'), g: .6 });
    return t => {
      const g_ = own(t); const quip = t >= s.gst; phone.visible = quip; if (quip) place(s, t, phone, { x: 470, y: lerp(1500, 830, g_), h: 340, unit: .78, up: 0, near: .42, roll: .1 }); const b = quip ? N(9, i => i < 1 && (t * 2 % 1) < .6 ? 1 : 0) : s.bars(t); seg.forEach((o, i) => o.set(b[i]));
      const five = cl((t - w(7, '5')) / .3) * (1 - cl((t - w(7, 'So') + .1) / .2)); extra.forEach((o, i) => { o.position.x = BX_(8) + .88 * i; o.visible = five > 0 && i === 1; o.set(1); });
      const show = t > w(7, 'digits') - .3 && !quip; slots.forEach((o, i) => grow(o, show ? (t - w(7, 'digits') + .3 - i * .1) / .3 : 0));
      const press = t > w(2, 'uses') - .1 && t < w(3) - .2;
      keys.forEach((o, i) => { const d = i + 1; let v = 0; if (press && d === 2) v = 1; if (t > w(7, 'cheapest') && t < w(8) && COST[i] === 2) v = 1; if (t > w(8, 'costs') && t < w(9) && COST[i] === 3) v = 1; if (t > w(9, '7') && (d === 7)) v = 1; if (t > w(9, '2#2') && d === 2) v = 1; o.set(v); o.position.z = v ? .05 : -.12; o.visible = !quip; });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k; if (t < 2.05) return;
    N(9, i => { const x = KX(i), y = KY(i), hi = (past('3@small') && !past(4) && (t * 2.2 % 1) < .7); txt(k, String(i + 1), [x - .35, y, .1], 76, WH); const p = P([x + .62, y, .1]); if (past('3@small')) { const q = cl((t - at('3@small') - i * .05) / .25); k.disc(String(COST[i]), p[0], p[1], 31 + (hi ? 4 : 0), AM, { k: q }); } });
    // the battery's count
    const lit = s.bars(t).filter(v => v).length;
    if (past('2@9') && !past(6)) k.tag(past('2@uses') && !past(3) ? 'press 2: −3' : lit + (lit === 1 ? ' unit' : ' units') + ' left', P([-.12, DY, .2]), 'g', { z: 56 });
    if (past(6) && !past(7)) { k.tag(past('6@many') ? '1111  beats  999' : '111  beats  99', P([-.12, DY, .2]), past('6@many') ? 'g' : 'w', { z: 62, k: on('6@longer', .3) }); }
    // blocks of the bars: what each key takes
    const bl = (i, str, q, c = WH) => { if (q <= 0) return; const [a, n] = BLK[i], p = P([BX_(a) - .4, BY - .55, .1]), r = P([BX_(a + n - 1) + .4, BY - .55, .1]); k.pts([[p[0] + 8, p[1] - 18], [p[0] + 8, p[1]], [r[0] - 8, r[1]], [r[0] - 8, r[1] - 18]], c, 6, { a: q }); txt(k, str, [MID[i], BY + .76, .1], 52, c, q); };
    if (past('7@4') && !past('8@swap')) N(4, i => bl(i, '2', cl((t - at('7@4') - i * .22) / .2)));
    if (past('7@5') && !past('7@So')) { k.tag('10: too many', P([2.4, DY + .02, .3]), 'g', { z: 48, k: on('7@5', .3) }); const p = P([BX_(9), BY, .2]); k.cross(Math.min(1020, p[0]), p[1], 28, AM, on('7@5', .4)); }
    if (past('8@1') && !past('8@swap')) k.tag('1 spare', P([BX_(8), BY + .76, .2]), 'g', { z: 44, k: on('8@1', .3) });
    if (past('8@swap')) { N(3, i => bl(i, '2', 1)); bl(3, '3', on('8@swap', .4), AM); }
    // the digits in the slots
    const put = (i, str, q, c = AM) => { if (q <= 0) return; const e = eo(q); txt(k, str, [MID[i], DY + (1 - e) * -1.2, .25], 92, c, cl(q * 2)); };
    if (past('7@digits') && !past('9@7')) N(4, i => txt(k, '_', [MID[i], DY - .08, .2], 64, G1, cl((t - at('7@digits') - i * .1) / .2)));
    if (past('9@7') && !past('10@7')) { N(3, i => put(i + 1, '7', cl((t - at('9@7') - i * .1) / .3))); put(0, '2', on('9@2#2', .3)); }
    if (past('10@7')) { put(0, '7', on('10@7', .3)); put(1, '7', past('10@7#2') ? 1 : 1); put(2, '7', 1); put(3, past('10@2') ? '2' : '7', 1); }
    if (past('11@7')) { const q = on('11@7', .5); const a = P([MID[0] - .8, DY + .66, .3]), b = P([MID[3] + .8, DY - .66, .3]); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], AM, 9, { close: 1, a: q }); }
  },
});
}
// ================================================================== 389 · is it in the grid. A wall of numbers: a cursor steps left and down, rows and columns go dark
{
const V = (r, c) => r + c <= 4 ? (r + c === 4 ? 42 + r : [4, 12, 21, 30][r + c] + r) : 48 + (r + c - 5) * 9 + r;
const X = c => (c - 2.5) * .96 + .42, Y = r => (2.5 - r) * .95 - .5;
const WALK = [[0, 5], [0, 4], [1, 4], [1, 3], [2, 3], [2, 2], [3, 2], [3, 1], [4, 1], [4, 0], [5, 0]];
F.QQ389 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 84 }, n: 13, ask: 4, feats: ['brainteasers', 'logic_games', 'interview_questions'], music: 'lofi*.55', cy: [800, 900, 645], y0: 1000,
  cast: { u: ['s2 h:side/blond t:shirt/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'both', talk: 'both' }] }, acts: { 12: 'u:smug+both+look>cam', 13: 'u:happy+both+look>cam' },
  facts: [['2@100', 'sorted', '100×100', 'w'], ['3@47', 'find', '47', 'g'], ['3@one', 'see', '1 at a time', 'b']],
  work: [['7@cross', 'too big: lose a column'], ['8@cross', 'too small: lose a row'], ['9@200', '100 rows + 100 columns = 200'], ['10@both', 'last look takes 2: 200 − 1']], answer: ['11@199', '199 looks'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(14, .3, 4, '#1a1a1a', 0, -4.35, -.5), R(6.2, 6.1, .2, '#0c0c0c', .42, -3.55, -.5, .1));
    s.add(...[-4.65, 4.95].flatMap((x, j) => [B(1.1, 7.6, .6, '#181818', x, -4.1, -.9), ...N(13, i => S(.06, (i * 7 + j) % 3 ? '#777777' : '#ffc44d!', x + (j ? -.2 : .2), -3.6 + i * .55, -.55, 1))]));
    const tiles = N(36, i => { const o = tile3(.86, .85, X(i % 6), Y(Math.floor(i / 6)), '#2c2c2c', '#a86c12', '#060606'); s.add(o); return o; });
    const k0 = opening(s, 'GOOGLE', 'Is it in the grid? #389', 0, 0, 5, .8);
    // when each look happens, and when the row or column goes
    const L = [w(6, 'top'), w(7, 'left'), w(8, 'down')], E = [w(7, 'cross'), w(8, 'cross')]; const t0 = w(9) + .2, t1 = w(9, '200'), dt = (t1 - t0) / 8;
    for (let i = 2; i < 10; i++) { E[i] = i < 9 ? t0 + (i - 2) * dt : w(10, 'last') - .35; L[i + 1] = E[i] + Math.min(.25, dt * .5); }
    L[10] = w(10, 'last'); E[10] = w(10, 'both');
    s.L = L; s.E = E;
    // row or column lost by look i: even looks take the column, odd take the row. The last takes both
    s.dead = (r, c, t) => { for (let i = 0; i < 11; i++) { if (t < E[i]) continue; const [a, b] = WALK[i]; if (i === 10 ? (r === a || c === b) : i % 2 ? r === a : c === b) return true; } return false; };
    s.cur = t => { let n = -1; L.forEach((q, i) => { if (t >= q) n = i; }); return n; };
    s.sfx.push(...L.map(q => ({ n: 'click', t: q, g: .5 })), ...E.map(q => ({ n: 'slidedown', t: q, g: .25 })), { n: 'ding', t: w(11, '199') + .1, g: .6 });
    const own = guest(s, 'u', { from: 'left', x: 450, y: 590, h: 290, yaw: .1 });
    // a keyboard in his hands with two keys lit
    const kb = G(R(1.5, .62, .1, '#555555', 0, -.31, 0, .06), ...[['CTRL', -.37], ['F', .37]].map(([txt_, x]) => G(R(.62, .48, .1, '#ffb838', x, -.24, .06, .07), texq(.56, .42, (g, W, H) => { g.fillStyle = '#ffd060'; g.fillRect(0, 0, W, H); mono(g, txt_, W / 2, H / 2, txt_.length > 1 ? H * .5 : H * .75, '#000000'); }, x, 0, .165, 0, { glow: 1, res: 500 }))));
    s.add(kb);
    orbit(s, [k0, [{ t: 1.05 }, MAIN, 1.2]], .12);
    return t => {
      const g_ = own(t); kb.visible = t >= s.gst; if (kb.visible) place(s, t, kb, { x: lerp(-400, 450, g_), y: 830, h: 520, unit: 1.5, up: 0, near: .42, roll: .04 }); const cur = s.cur(t);
      tiles.forEach((o, i) => { const r = Math.floor(i / 6), c = i % 6, q = cl((t - 2.0 - (r + c) * .09) / .3), dead = s.dead(r, c, t), hot = cur >= 0 && WALK[cur][0] === r && WALK[cur][1] === c && t < w(12) - .5; o.visible = q > 0; o.scale.setScalar(Math.max(.01, back(q))); o.set(dead && !(cur === 10 && hot && t < E[10]) ? 2 : hot ? 1 : 0); o.position.z = dead ? -.3 : hot ? .1 : -.12; });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k; if (t < 2.05) return; const cur = s.cur(t), hide = at('3@one') - .1;
    N(36, i => { const r = Math.floor(i / 6), c = i % 6; if (t < 2.15 + (r + c) * .09) return; const step = WALK.findIndex(([a, b]) => a === r && b === c), looked = step >= 0 && step <= cur, dead = s.dead(r, c, t);
      const open = t < hide || looked; txt(k, open ? String(V(r, c)) : '?', [X(c), Y(r), .2], open ? 48 : 40, looked && step === cur ? WH : dead ? '#2f7d55' : open ? WH : G2); });
    const outline = (r0, c0, r1, c1, col, a = 1) => { const p = P([X(c0) - .46, Y(r0) + .45, .2]), q = P([X(c1) + .46, Y(r1) - .45, .2]); k.pts([[p[0], p[1]], [q[0], p[1]], [q[0], q[1]], [p[0], q[1]]], col, 8, { close: 1, a }); };
    if (cur >= 0 && !past(12)) outline(...WALK[cur], ...WALK[cur], AM);
    // the size of it
    if (past('2@100') && !past(3)) k.tag('100 across →', P([.42, 2.9, 0]), 'g', { z: 52, k: on('2@100', .3) });
    if (past('2@100#2') && !past(6)) { const p = P([-3.1, -.5, 0]); g.save(); g.translate(p[0], p[1]); g.rotate(-PI / 2); k.tag('100 down', [0, 0], 'g', { z: 50, k: on('2@100#2', .3) }); g.restore(); }
    if (past('2@bigger') && !past('2@bigger#2')) { const q = on('2@bigger', .8); const a = P([X(0) - .4, Y(2) - .48, .3]), b = P([X(5) + .4, Y(2) - .48, .3]); k.arrow(a[0], a[1], b[0], b[1], AM, 12, { k: q, h: 40 }); }
    if (past('2@bigger#2') && !past(3)) { const q = on('2@bigger#2', .8); const a = P([X(2) + .46, Y(0) + .4, .3]), b = P([X(2) + .46, Y(5) - .4, .3]); k.arrow(a[0], a[1], b[0], b[1], AM, 12, { k: q, h: 40 }); }
    if (past('3@47') && !past(6)) k.tag('is 47 in here?', P([.42, 2.9, 0]), 'g', { z: 58, k: on('3@47', .3) });
    if (past(6) && !past(7)) { k.tag(past('6@start') ? 'start: top right' : '10,000 numbers', P([.42, 2.9, 0]), 'g', { z: 54 }); if (past('6@biggest')) outline(0, 0, 0, 5, G1, on('6@biggest', .3)); if (past('6@smallest')) outline(0, 5, 5, 5, AM, on('6@smallest', .3)); }
    if (past(7) && !past(8)) { k.tag(past('7@cross') ? 'cross out the column' : '48: too big', P([.42, 2.9, 0]), 'g', { z: 54 }); if (past('7@under') && !past('7@cross')) outline(0, 5, 5, 5, AM); }
    if (past(8) && !past(9)) { k.tag(past('8@cross') ? 'cross out the row' : '42: too small', P([.42, 2.9, 0]), 'g', { z: 54 }); if (past('8@left') && !past('8@cross')) outline(0, 0, 0, 4, AM); }
    if (past(9) && !past(11)) { const n = cur + 1; k.tag(past('9@200') && !past(10) ? '200 rows and columns' : past(10) ? (past('10@both') ? 'one look, both gone' : '1 row, 1 column left') : `looks: ${n}`, P([.42, 2.9, 0]), 'g', { z: 54 }); }
    if (past(11) && !past(12)) { const n = Math.round(lerp(1, 199, eio((t - at(11)) / (at('11@199') - at(11) + .2)))); k.tag(`most: ${n} looks`, P([.42, 2.9, 0]), 'g', { z: 72 }); }
  },
});
}
// ================================================================== 422 · same nine steps. A robot vacuum on a living room floor, its four trips closing into a loop
{
const W_ = (x, y, z = .1) => [(x + 3) * .93 + .75, (y - 2) * .93 - .35, z];
// every instruction of four rounds: where it starts and ends, and which way it faces (quarter turns to the left of up)
const OPS = [['F', 3], ['L'], ['F', 1], ['R'], ['F', 2], ['L']], RND = []; { let x = 0, y = 0, h = 0; for (let r = 0; r < 4; r++) RND.push(OPS.map(([o, n]) => { const a = [x, y], h0 = h; if (o === 'F') { x += [0, -1, 0, 1][h % 4] * n; y += [1, 0, -1, 0][h % 4] * n; } else h += o === 'L' ? 1 : -1; return { o, a, b: [x, y], h0, h1: h }; })); }
const LIST = ['↑ 3', '↶ left', '↑ 1', '↷ right', '↑ 2', '↶ left'], LY = i => 2.5 - i * 1.02, LX = -3.85;
const COL = [WH, G1, AM, '#6fd8ff'];
F.QQ422 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 78 }, n: 13, ask: 4, feats: ['brainteasers', 'logic_games', 'quant_puzzles'], music: 'quirky*.5', cy: [800, 900, 645], y0: 1000,
  cast: { r: ['s4 h:mop/brown t:apron/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hips', talk: 'point' }] }, acts: { 12: 'r:flat+point+look>cam', 13: 'r:smile+hips+look>cam' },
  facts: [['2@9', 'repeats', '9 steps', 'w'], ['3@Forward', 'do', '↑3 ↶ ↑1 ↷ ↑2 ↶', 'g']],
  work: [['7@quarter', 'each round: turns {g|¼ left}'], ['8@cancel', 'round 3 undoes round 1'], ['9@second', 'round 4 undoes round 2'], ['10@home', 'after 4 rounds: home']], answer: ['11@close', 'stays close'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the floor: boards, a rug, the legs of a table
    const floor = G(); s.add(floor); floor.add(B(14, 14, .2, '#121212', 0, -7, -.6), ...N(9, i => B(.04, 14, .02, '#262626', -5.6 + i * 1.4, -7, -.39)), R(7.6, 7.4, .06, '#1d1d1d', .9, -3.7, -.34, .02));
    const chips = N(6, i => { const o = tile3(1.85, .86, LX, LY(i), '#2a2a2a', '#8a5a10', '#2a2a2a'); s.add(o); return o; });
    const home = G(poly([[-.42, -.4], [.42, -.4], [.42, .12], [0, .52], [-.42, .12]], .1, '#b0b0b0'), B(.24, .34, .06, '#101010', 0, -.4, .08)); home.position.set(...W_(0, 0, -.1)); s.add(home);
    const bot = G(); const body = G(C(.52, .52, .24, '#a8a8a8', 0, 0, 0, 30), C(.34, .34, .06, '#5a5a5a', 0, .24, 0, 26), C(.1, .1, .05, '#ffc44d!', 0, .3, 0, 16)); body.rx(PI / 2); const nose = poly([[-.3, .34], [.3, .34], [0, .78]], .2, '#ffc44d', 0, 0, .16); bot.add(body, nose); s.add(bot);
    const crumbs = G(...N(16, i => { const r = rng('cr422' + i), a = r() * TAU, q = Math.sqrt(r()); const o = S(.1 + r() * .1, '#ffb838', q * .72 * cos(a), q * .5 * sin(a), 0, 0); o.rotation.set(r() * 3, r() * 3, 0); return o; })); s.add(crumbs);
    const k0 = opening(s, 'JPMORGAN CHASE', 'Same nine steps #422', 0, 0, 5, .9);
    const own = guest(s, 'r', { from: 'right', x: 750, y: 590, h: 290, yaw: -.5 });
    orbit(s, [k0, [{ t: 1.05 }, MAIN, 1.2], [{ t: w(6, 'drift') - .5 }, { at: [0, 2.6, 0], el: 0, h: 30, fov: 30 }, .8], [{ t: w(7) - .3 }, MAIN, .8]], .12);
    // when every instruction is carried out
    const said = ['Forward', 'Turn', 'Forward#2', 'Turn#2', 'Forward#3', 'Turn#3'].map(q => w(3, q));
    const span = (a, b) => { const len = [3, 1, 1, 1, 2, 1], sum = 9; let acc = 0; return len.map(n => { const q = [a + (b - a) * acc / sum, (b - a) * n / sum]; acc += n; return q; }); };
    const TIMES = [said.map((q, i) => [q, [.9, .5, .5, .5, .8, .5][i]]), span(w(8, 'second') - .2, w(8, 'third') - .3), span(w(8, 'third') - .1, w(8, 'cancel') - .2), span(w(9) - .1, w(10, 'home'))];
    s.TIMES = TIMES;
    s.state = t => { let x = 0, y = 0, h = 0, r = 0, i = -1; for (let a = 0; a < 4; a++) for (let j = 0; j < 6; j++) { const [t0, d] = TIMES[a][j]; if (t < t0) continue; const q = eio((t - t0) / d), o = RND[a][j]; x = lerp(o.a[0], o.b[0], q); y = lerp(o.a[1], o.b[1], q); h = lerp(o.h0, o.h1, q); r = a; i = t < t0 + d + .15 ? j : -1; }
      // after line 11: once round the whole loop again
      const t2 = w(11) - .1; if (t > t2) { const u = cl((t - t2) / Math.max(1.5, s.u[10].e - t2)) * 23.999, n = Math.floor(u), o = RND[Math.floor(n / 6)][n % 6], q = u - n; x = lerp(o.a[0], o.b[0], q); y = lerp(o.a[1], o.b[1], q); h = lerp(o.h0, o.h1, q); r = 3; i = -1; }
      return { x, y, h, r, i }; };
    s.face = t => { if (t > w(7, 'facing') - .1 && t < w(8) - .1) { const k = q => eio((t - w(7, q) + .05) / .3); return k('Left') - k('right') + k('Left#2'); } return s.state(t).h; };
    s.sfx.push(...said.map(q => ({ n: 'click', t: q, g: .4 })), { n: 'engine', t: w(8, 'second'), g: .2 }, { n: 'swish', t: w(8, 'cancel'), g: .4 }, { n: 'swish', t: w(9, 'second'), g: .4 }, { n: 'ding', t: w(10, 'home'), g: .6 }, { n: 'pop', t: s.u[11].s - .3, g: .4 });
    return t => {
      own(t); const quip = t >= s.gst, st = s.state(t);
      chips.forEach((o, i) => { seen(o, !quip && t > w(2, '9') - .2 + i * .1); const hot = st.i === i || (t > w(7, 'Left') - .05 && t < w(8) && ((i === 1 && t < w(7, 'right')) || (i === 3 && t >= w(7, 'right') && t < w(7, 'Left#2')) || (i === 5 && t >= w(7, 'Left#2')))); o.set(hot ? 1 : 0); });
      seen(home, !quip);
      if (quip) { bot.position.set(-1.1, -1.25, .4); bot.scale.setScalar(2); bot.rotation.z = PI / 2 + .06 * sin(t * 2); crumbs.position.set(-3.5, -1.3, .3); crumbs.scale.setScalar(1.35); }
      else { bot.position.set(...W_(st.x, st.y, .2)); bot.scale.setScalar(t < w(3) ? 1.1 + .06 * sin(t * 5) : 1); bot.rotation.z = s.face(t) * PI / 2; }
      seen(crumbs, quip);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k; if (t < 2.05) return; const u = unit(k) / 100, st = s.state(t), TM = s.TIMES;
    if (past('2@9')) LIST.forEach((str, i) => { const q = cl((t - at('2@9') + .2 - i * .1) / .25); txt(k, str, [LX, LY(i), .2], 44 * u, WH, q); });
    if (past('2@forever') && !past(3)) { txt(k, '↻ forever', [LX, -3.35, .2], 46, AM, on('2@forever', .3)); }
    // the trail of each round
    for (let a = 0; a < 4; a++) { const pts = [W_(0, 0)]; let p0 = [0, 0]; RND[a].forEach((o, j) => { const [t0, d] = TM[a][j]; if (j === 0) pts[0] = W_(...o.a); if (t < t0 || o.o !== 'F') return; const q = eio((t - t0) / d); pts.push(W_(lerp(o.a[0], o.b[0], q), lerp(o.a[1], o.b[1], q))); }); if (pts.length > 1) { const faded = (past('8@cancel') && !past(11)) || (past(7) && !past(8)); k.path(pts, COL[a], faded ? 6 : 10, { a: faded ? .55 : 1 }); } }
    const vec = (a, col, q) => { if (q <= 0) return; const p = P(W_(...RND[a][0].a, .3)), r = P(W_(...RND[a][5].b, .3)); k.arrow(p[0], p[1], r[0], r[1], col, 13, { k: q, h: 40 }); };
    if (!past(11)) { const h = P(W_(0, 0, .2)); if (!past(9) || past('10@home')) k.tag('home', [h[0], h[1] + 72 * u], past('10@home') ? 'g' : 'w', { z: 44 }); }
    if (past(4) && !past(6)) { k.line(W_(0, 0), W_(-1, 5), AM, 8, { k: on(4, .8), dash: [18, 18] }); if (past('4@close')) k.tag('wanders off?', P(W_(-3.6, 3.2)), 'g', { z: 52, k: on('4@close', .3) }); }
    if (past(6) && !past(7)) { k.line(W_(0, 0), W_(-1, 5), AM, 8, { k: on('6@finish', .5), dash: [18, 18] }); if (past('6@drift')) { const G_ = RND[0], pts = [W_(-1, 5), ...G_.filter(o => o.o === 'F').map(o => W_(o.b[0] - 1, o.b[1] + 5))]; k.path(pts, G2, 8, { k: on('6@drift', 1), dash: [14, 16] }); k.tag('further and further?', P(W_(-3.6, 8.2)), 'g', { z: 50, k: on('6@further', .3) }); } }
    if (past(7) && !past(8)) { const lab_ = past('7@quarter') ? 'turned ¼ left' : past('7@Left#2') ? 'left again' : past('7@right') ? 'then right' : past('7@Left') ? 'left' : 'facing?'; k.tag(lab_, P(W_(-3.2, 4.0)), 'g', { z: 54 });
      if (past('7@quarter')) { const c = W_(-1, 5); k.path(N(13, i => { const a = PI / 2 + PI / 2 * i / 12; return [c[0] + .8 * cos(a), c[1] + .8 * sin(a), .4]; }), AM, 10, { k: on('7@quarter', .5) }); const e = P([c[0] - .8, c[1], .4]); k.arrow(e[0], e[1] - 20, e[0], e[1] + 28, AM, 10, { k: on('7@quarter', .7), h: 30 }); } }
    if (past(8) && !past(11)) {
      if (past('8@sideways') && !past('8@third')) k.tag('same trip, sideways', P(W_(-2.6, 2.6)), 'g', { z: 46, k: on('8@sideways', .3) });
      if (past('8@opposite') && !past('8@cancel')) k.tag('opposite of round 1', P(W_(-2.8, 2.2)), 'g', { z: 46, k: on('8@opposite', .3) });
      if (past('8@cancel')) { vec(0, WH, on('8@cancel', .4)); vec(2, AM, on('8@cancel', .4)); }
      if (past('9@second')) { vec(1, G1, on('9@second', .4)); vec(3, COL[3], on('9@second', .4)); }
      if (past('8@cancel') && !past(10)) k.tag(past('9@second') ? '2 and 4 cancel' : '1 and 3 cancel', P(W_(-3, 2)), 'g', { z: 50 });
      // round numbers at the start of each
      [['1', 0, 0, 2], ['2', 1, -3, 5], ['3', 2, -6, 2.5], ['4', 3, -3.4, -1]].forEach(([n, a, x, y]) => { if (t < TM[a][0][0] + .5 || !past(8)) return; const p = P(W_(x, y, .3)); k.disc(n, p[0], p[1], 30, COL[a]); });
    }
    if (past(11) && !past(12)) { const q = on('11@close', .4); const a = P(W_(-6.6, 5.55)), b = P(W_(.6, -1.55)); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], AM, 9, { close: 1, a: q, dash: [20, 16] }); }
  },
});
}
export default F;
