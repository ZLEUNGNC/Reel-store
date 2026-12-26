// Blueprint: white and cyan lines on blue, everything measured. Runs on core/lesson.mjs
import { U, PR, G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, tube, rod, setRod, THREE } from '../../core/base2.mjs';
import { lesson, orbit, intro, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs';
const LN = '#cfeaff!', LOOK = { sun: [-.5, .9, .8], key: [1.05, 1.1, 1.2], sky: [.55, .64, .86], ground: [.34, .4, .58], bgt: [.035, .14, .34], bgb: [.05, .19, .42], bloom: .05, vig: .16, exp: 1 };
const edge = (a, b, r = .02, c = LN) => rod(a, b, r, c, 5);
const F = {}, rad = PI / 180;
const fade = (o, a) => { o.visible = a > .02; if (o.visible) o.op = a; };
const pop = (o, q) => { o.visible = q > 0; o.scale.setScalar(Math.max(.01, q >= 1 ? 1 : back(q))); };
// keeps the top of the picture quiet, so the firm and the title can be read
const SKIN = { ...SK.blueprint, scrim: (g, pin) => { SK.blueprint.scrim(g); if (pin <= 0) return; const q = g.createLinearGradient(0, 0, 0, 236); q.addColorStop(0, 'rgba(7,34,86,.96)'); q.addColorStop(.84, 'rgba(7,34,86,.94)'); q.addColorStop(1, 'rgba(7,34,86,0)'); g.save(); g.globalAlpha *= pin; g.fillStyle = q; g.fillRect(0, 0, 1080, 236); g.restore(); } };
// the firm's sign, out in front of the first view. Gives the first camera key
const front = (s, firm, title, at) => { const p = [at[0], at[1], at[2] + 3.4]; intro(s, plate(firm, title, 3.5, 1.65, { bg: '#ffffff', c: '#0a2f68', c2: '#0a2f68', ly: .38, lw: .84, fz: .095, res: 560 }), ...p, { up: 9, t0: 1.1 }); return [{ t: 0 }, { at: p, az: 0, el: 0, h: 7, fov: 30 }, 0]; };
// a flat panel with words on it
const word = (txt, w, h, { c = '#ffffff', bg = '#10469a', line = '#d6efff', z = .66, res = 180 } = {}) => texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = line; g.lineWidth = res * .05; g.strokeRect(res * .025, res * .025, W - res * .05, H - res * .05); g.fillStyle = c; g.font = `${H * z}px LMB`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .54, W * .9); }, 0, 0, 0, 0, { glow: 1, res });
const block = (txt, w, h, d, o = {}) => { const t = word(txt, w, h, o); t.position.set(0, 0, d / 2 + .006); return G(B(w, h, d, o.bg || '#10469a', 0, -h / 2, 0), t); };
// somebody who stands in the scene, at any size
const stand = (s, k, x, y, z, sc, yaw, a = 1) => { const r = s.P[k].root; r.visible = a > 0; r.position.set(x, y, z); r.scale.setScalar(sc); r.rotation.set(0, yaw, 0); };
// the moment the person who says the quip is brought in
const quipAt = (s, lead = .55) => { const tq = s.u[s.u.length - 2].s - lead; s.gst = tq; s.sfx.push({ n: 'swish', t: tq, g: .4 }); s.labA = t => 1 - cl((t - tq) / .3); return tq; };
const dot = (k, p, r, c, a = 1) => { const q = k.P(p); if (a > 0) k.disc('', q[0], q[1], r, c, { a }); };
const floorGrid = (s, y, size = 30, a = .5) => { const g = G(); for (let i = -size / 2; i <= size / 2; i += 2) { g.add(edge([i, y, -size / 2], [i, y, size / 2], .008, '#2f66b4!'), edge([-size / 2, y, i], [size / 2, y, i], .008, '#2f66b4!')); } g.op = a; s.add(g); return g; };

// ------------------------------------------------------------------ 462 · cube of wire. In at the front bottom left corner, out at the back top right one
const CA = 2.95;
F.QQ462 = lesson({
  skin: SKIN, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'night', look: LOOK, music: 'techno*.45', cy: [810, 935, 650], y0: 1010,
  facts: [['2@1', 'each edge', '1 Ω', 'g'], ['3@in', 'in and out', 'opposite corners', 'b']],
  cast: { e: ['s5 h:crop/black t:overall/orange/navy l:navy f:black hat:hard/yellow beard:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 1: 'e:neutral+rest', 12: 'e:scared+surrender+look>cam', 13: 'e:nerv+surrender+look>cam' },
  work: [['6@third', '3 edges from the start: {g|1/3} each'], ['7@sixth', '6 in the middle: {b|1/6} each'], ['8@third', '3 into the end: {g|1/3} each'], ['9@third', '1/3 + 1/6 + 1/3', '10@5', ' = {n|5/6}']], answer: ['11@5', '5/6 of an ohm'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const Qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -25 * rad);
    const V = N(8, i => new THREE.Vector3(((i & 1) - .5) * CA, ((i >> 1 & 1) - .5) * CA, (.5 - (i >> 2 & 1)) * CA).applyQuaternion(Qy).toArray()); s.V = V;
    const bits = i => (i & 1) + (i >> 1 & 1) + (i >> 2 & 1);
    const E = []; for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) if (!(a >> b & 1)) E.push([a, a | 1 << b, bits(a)]); s.E = E;
    const at = (a, b, q) => V[a].map((x, i) => lerp(x, V[b][i], q));
    floorGrid(s, -3.9, 30, .45);
    const cube = G(), lit = [], res = [];
    for (const [a, b, L] of E) { cube.add(edge(V[a], V[b], .065)); const r = rod(at(a, b, .39), at(a, b, .61), .13, '#e8f4ff', 8); cube.add(r); res.push(r); const l = rod(V[a], V[b], .085, L === 1 ? '#7fe0ff!' : '#ffd45e!', 8); l.visible = false; cube.add(l); lit.push(l); }
    cube.add(...V.map((v, i) => S(i === 0 || i === 7 ? .2 : .13, i === 0 || i === 7 ? '#ffd45e!' : '#ffffff', ...v, 2))); s.add(cube);
    const lo = V[0], hi = V[7], IN = s.IN = [lo[0] - .7, lo[1] - .42, lo[2] + .2], OUT = s.OUT = [hi[0] + .7, hi[1] + .45, hi[2] - .2], inW = rod(IN, lo, .08, '#ffd45e!', 8), outW = rod(hi, OUT, .08, '#ffd45e!', 8); s.add(inW, outW);
    const dots = E.flatMap(([a, b, L], j) => N(L === 1 ? 2 : 4, i => { const m = S(L === 1 ? .1 : .12, '#fff2b0!', 0, 0, 0, 1); s.add(m); return { m, a, b, L, q: i / (L === 1 ? 2 : 4) + j * .07 }; }));
    const lead = N(6, i => { const m = S(.13, '#fff2b0!', 0, 0, 0, 1); s.add(m); return m; });
    // one resistor that does the same job
    const one = G(rod([-3, 0, 0], [-1.2, 0, 0], .09, '#ffd45e!', 8), rod([1.2, 0, 0], [3, 0, 0], .09, '#ffd45e!', 8), R(2.4, 1.1, .6, '#2a6fd8', 0, -.55, 0, .08), ...N(4, i => B(.16, 1.14, .64, '#ffffff', -.75 + i * .45, -.57, 0))); s.add(one);
    const sparks = N(6, i => { const m = G(...N(3, j => edge([0, 0, 0], [.34 * cos(j * TAU / 3 + i), .34 * sin(j * TAU / 3 + i), 0], .03, '#ffe27a!'))); s.add(m); return m; });
    const path = s.path = [[0, 1], [1, 3], [3, 7]];
    const tq = quipAt(s, .15); s.T = { tq };
    s.sfx.push({ n: 'click', t: w(3, 'in'), g: .5 }, { n: 'click', t: w(3, 'out'), g: .5 }, { n: 'swoop', t: s.u[10].s, g: .4 }, { n: 'wrong', t: w(12, 'touch') - .1, g: .25 });
    const BASE = { at: [0, 0, 0], az: 0, el: 20, h: 13, fov: 20 };
    orbit(s, [front(s, 'XTX MARKETS', 'Cube of wire #462', [0, 0, 0]), [{ t: 1.05 }, { ...BASE, h: 11.8 }, 1.5], ['4+-.4', { ...BASE, at: [0, -.2, 0], h: 13.4 }, 1], ['6+-.8', BASE, 1], [{ t: tq - .15 }, { at: [1.15, -.35, 0], az: 0, el: 12, h: 13, fov: 22 }, .8]], .2);
    return t => {
      const merge = eio((t - s.u[10].s + .1) / .6) * (1 - cl((t - tq) / .35)), cubeA = 1 - merge; fade(cube, cubeA); fade(one, merge); one.scale.setScalar(merge || .01);
      const L1 = cl((t - w(6, 'third') + .3) / .4), L2 = cl((t - w(7, 'sixth') + .5) / .4), L3 = cl((t - w(8, 'third') + .4) / .4), path9 = cl((t - w(9, 'path')) / .4) * (1 - cl((t - tq) / .3));
      E.forEach(([a, b, L], j) => { const on = [L1, L2, L3][L], inP = path.some(p => p[0] === a && p[1] === b); lit[j].visible = cubeA > .5 && (path9 > .5 ? inP : on > .5) && t < tq; res[j].visible = cubeA > .02; });
      const iA = cl((t - w(3, 'in') + .1) / .3), oA = cl((t - w(3, 'out') + .1) / .3); fade(inW, iA * cubeA); fade(outW, oA * cubeA);
      dots.forEach(d => { const q = (d.q + t * .42) % 1, on = oA > 0 && cubeA > .6 && !(path9 > .5); d.m.visible = on; d.m.position.set(...at(d.a, d.b, q)); });
      lead.forEach((m, i) => { const top = i >= 3, q = ((i % 3) / 3 + t * .9) % 1; m.visible = top ? oA > 0 : iA > 0; m.position.set(...[0, 1, 2].map(c => top ? lerp(hi[c], s.OUT[c], q) : lerp(s.IN[c], lo[c], q))); if (merge > .5) m.visible = false; });
      sparks.forEach((m, i) => { const v = V[[1, 2, 4, 3, 5, 6][i]]; m.visible = t > tq + .2 && sin(t * 17 + i * 2.3) > .1; m.position.set(v[0], v[1], v[2] + .3); m.rotation.z = t * 5 + i; });
      stand(s, 'e', lerp(7, 3.35, eio((t - tq) / .45)) + .3 * eio((t - w(12, 'touch') + .1) / .4), -3.3, .9, 2.25, -.22, t >= tq ? 1 : 0);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, V = s.V, E = s.E, mid = (a, b, q = .5) => V[a].map((x, i) => lerp(x, V[b][i], q)), lo = V[0], hi = V[7];
    const m11 = cl((t - at(11) + .1) / .5);
    // ---- the facts
    if (past('2@1') && !past(6)) { const a = 1 - on('4', .3) * 0; [[0, 1], [0, 4], [3, 7]].forEach(([x, y], i) => k.tag('1 Ω', mid(x, y), 'g', { k: on('2@1', .3), a, z: 52 })); }
    if (past('3@in') && !past(6)) { k.tag('in', s.IN, 'g', { k: on('3@in', .3), dy: 48, z: 56 }); k.tag('out', s.OUT, 'g', { k: on('3@out', .3), dy: -46, z: 56 }); }
    if (past('4@resistance') && !past(6)) k.dim(lo, hi, '? Ω', 'g', { k: on('4@resistance', .5), z: 80, dash: [20, 16] });
    // ---- the current shares itself out
    const path9 = past('9@path'); const groups = [['6@third', '1/3', 'g'], ['7@sixth', '1/6', 'b'], ['8@third', '1/3', 'g']];
    const MQ = {}; E.filter(e => e[2] === 1).forEach(e => MQ[E.indexOf(e)] = [.5, .3, .7, .66, .34, .5][E.filter(q => q[2] === 1).indexOf(e)]);
    if (!path9) E.forEach(([a, b, L], j) => { const [w, str, c] = groups[L]; if (past(w)) k.tag(str, mid(a, b, L === 1 ? MQ[j] || .5 : L ? .56 : .44), c, { k: on(w, .3), z: L === 1 ? 48 : 58 }); });
    if (path9 && m11 < 1) { const W = ['9@third', '9@sixth', '9@third#2'], p5 = on('10@5', .3); s.path.forEach(([a, b], i) => { k.tag(['1/3', '1/6', '1/3'][i], mid(a, b), i === 1 ? 'b' : 'g', { k: on(W[i], .3), a: 1 - m11, z: 70 }); });
      if (!past('9@third')) k.tag('3 edges', mid(1, 3), 'w', { k: on('9@3', .3), dx: 150, z: 52 });
      if (p5 > 0) k.tag('total 5/6', [0, 0, 0], 'n', { k: p5, a: 1 - m11, dx: -20, z: 62 }); }
    if (m11 > 0) k.tag('5/6 Ω', [0, .55, .3], 'n', { k: cl((t - at('11@5')) / .3), a: 1 - cl((t - s.T.tq) / .3), dy: -80, z: 96 });
  },
});

// ------------------------------------------------------------------ 262 · the building with no 9s
F.QQ262 = lesson({
  skin: SKIN, n: 13, ask: 4, feats: ['Quant puzzles', 'Sequences', 'Interview questions'], mood: 'night', look: LOOK, music: 'quirky*.5', cy: [800, 930, 640], y0: 1012,
  facts: [['2@skips', 'skips', '9s', 'r'], ['3@10', '8 →', '10', 'b'], ['4@1,000th', 'floor', '1,000th', 'g']],
  cast: { l: ['s7 h:side/black t:suit/red/white l:navy f:black hat:cap/red moustache nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 12: 'l:sad+present+look>cam', 13: 'l:flat+present+look>cam' },
  work: [['6@left', 'no 9: only {g|9} digits, 0 to 8'], ['8@729', 'columns: {b|729,  81,  9,  1}'], ['9@lot', '1000 = 729 + 3×81 + 3×9 + 1'], ['10@1', 'write it: {g|1 3 3 1}']], answer: ['11@1,331', 'floor 1,000 says 1,331'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; floorGrid(s, -.05, 30, .4);
    const FH = 1.05, flr = (txt, h = 1) => { const g = block(String(txt), 4.3, h * FH - .07, 1, { z: h > 1 ? .4 : .68 }); g.add(...[-1, 1].flatMap(q => [B(.5, .5, .04, '#8fd0ff', q * 1.55, -.25, .53), edge([q * 1.55, -.25, .56], [q * 1.55, .25, .56], .02, '#0a2f68!')])); return g; };
    const A = [7, 8, 9, 10, 11].map(n => flr(n)), Bk = [flr(87), flr(88), flr(89), flr('90 to 99'), flr(100)]; s.add(...A, ...Bk);
    const roof = G(B(4.6, .16, 1.2, '#2a6fd8'), B(1.3, .5, .7, '#10469a', .9, .16, 0), rod([-1.2, .16, 0], [-1.2, 1.0, 0], .04, LN, 6)); s.add(roof);
    // the whole tower
    const face = texq(3.2, 4.4, (g, W, H) => { g.fillStyle = '#12479a'; g.fillRect(0, 0, W, H); g.fillStyle = '#8fd0ff'; for (let j = 0; j < 22; j++) for (let i = 0; i < 6; i++) g.fillRect(W * (.07 + i * .155), H * (j / 22 + .012), W * .085, H / 22 * .5); }, 0, 2.2, .57, 0, { glow: 1, res: 150 });
    const topQ = block('?', 3.5, .9, 1.2, { bg: '#ffd45e', c: '#0a2f68', line: '#0a2f68', z: .82 }), topA = block('1,331', 3.5, .9, 1.2, { bg: '#ffd45e', c: '#0a2f68', line: '#0a2f68', z: .82 }); topQ.position.y = topA.position.y = 4.9;
    const tower = G(B(3.2, 4.4, 1.1, '#12479a'), face, topQ, topA, edge([0, 5.35, 0], [0, 5.9, 0], .045)); s.add(tower);
    // the buttons for the digits
    const keys = N(10, i => { const g = block(String(i), .98, .98, .4, { bg: i === 9 ? '#b8403c' : '#10469a', z: .72 }); s.add(g); return g; });
    // a counter that carries after 8
    const wheel = N(2, () => { const a = N(9, d => { const g = block(String(d), 1.7, 2.3, .5, { z: .75 }); s.add(g); return g; }); return a; });
    // four columns
    const CX = [-2.25, -.75, .75, 2.25], LOT = [1, 3, 3, 1], VAL = ['729', '81', '9', '1'];
    const cols = CX.map((x, i) => { const tub = G(...[-.62, .62].map(q => edge([q, 0, .5], [q, 2.05, .5], .03)), edge([-.62, 0, .5], [.62, 0, .5], .03), B(1.28, .06, 1, '#10469a', 0, -.06, 0)).at(x, 1.5, 0); const head = block(VAL[i], 1.36, .8, .3, { z: .6 }); const dig = block(String(LOT[i]), 1.2, 1.1, .3, { bg: '#ffd45e', c: '#0a2f68', line: '#0a2f68', z: .8 }); const bl = N(LOT[i], j => block(VAL[i], 1.08, .61, .7, { bg: '#2a6fd8', z: .66 })); s.add(tub, head, dig, ...bl); return { x, tub, head, dig, bl }; });
    // the lift's buttons, with a gap
    const panel = G(R(2.0, 3.6, .25, '#10469a', 0, 0, 0, .08), edge([-1, 0, .14], [-1, 3.6, .14], .03), edge([1, 0, .14], [1, 3.6, .14], .03), edge([-1, 3.6, .14], [1, 3.6, .14], .03)); [[7, -.45, .3], [8, .45, .3], [10, .45, 1.25], [11, -.45, 2.2], [12, .45, 2.2]].forEach(([n, x, y]) => { const m = block(String(n), .76, .76, .12, { z: .6, bg: '#2a6fd8' }); m.position.set(x, y + .4, .2); panel.add(m); }); const hole = G(T(.36, .06, '#ff9a8f!', 0, 0, 0, 20)).at(-.45, 1.65, .18); panel.add(hole); const hq = word('no 9', .66, .4, { c: '#ff9a8f', bg: '#0a2f68', line: '#ff9a8f', z: .7 }); hq.position.set(-.45, 1.65, .2); panel.add(hq); s.add(panel);
    const tq = quipAt(s, .15);
    const T9 = w(2, '9#2'), Tb = w(3, 'After#2') - .2, Tp = w(3, '100') - .3, Tt = w(4, 'What') - .2, Tk = s.M.s - .1, Tc = w(7, 'So') - .25, Tn = w(8, 'In') - .3, Te = w(11, 'So') - .15;
    s.T = { T9, Tb, Tp, Tt, Tk, Tc, Tn, Te, tq }; const DROP = [w(9, '1#1'), w(9, '3'), w(9, '3#2'), w(9, '1#2')];
    s.sfx.push({ n: 'swoop', t: T9, g: .5 }, { n: 'thud', t: T9 + .55, g: .35 }, { n: 'swoop', t: Tp, g: .5 }, { n: 'thud', t: Tp + .55, g: .35 }, { n: 'pop', t: w(6, '9#1'), g: .4 }, ...DROP.map(t => ({ n: 'thud', t: t + .2, g: .3 })), { n: 'click', t: w(7, 'nines'), g: .5 });
    orbit(s, [front(s, 'CITI', 'No number nine #262', [0, 2.6, 0]), [{ t: 1.05 }, { at: [0, 2.7, 0], az: -12, el: 8, h: 12, fov: 20 }, 1.4], [{ t: Tt }, { at: [0, 2.9, 0], az: -12, el: 7, h: 12.6, fov: 20 }, .9], [{ t: Tk }, { at: [0, 2.5, 0], az: 0, el: 6, h: 11.6, fov: 20 }, .8], [{ t: Tn }, { at: [0, 2.75, 0], az: 0, el: 4, h: 13.4, fov: 20 }, .7], [{ t: Te }, { at: [0, 3.3, 0], az: -10, el: 6, h: 12.2, fov: 20 }, .8], [{ t: tq - .1 }, { at: [0, 2.3, 0], az: 0, el: 5, h: 11.2, fov: 20 }, .6]], .2);
    return t => {
      // floors 7 to 11: the 9 goes
      const q = cl((t - T9) / .7), out = eio((t - Tb) / .5), up = -11 * (1 - eio((t - 1.05) / .8)); A.forEach((m, i) => { m.visible = out < 1 && t < Tt; let y = .55 + i * FH, x = 0; if (i === 2) { x = 5.6 * ei(q); y -= 3 * ei(cl((t - T9 - .25) / .7)); m.rotation.z = -.7 * q; m.visible = m.visible && t < T9 + .95; } else if (i > 2) y -= FH * eio((t - T9 - .45) / .35); m.position.set(x - 8 * out, y + up, 0); });
      // 87, 88, then 89 and all the 90s go
      const into = eio((t - Tb) / .55), gone = cl((t - Tp) / .7); Bk.forEach((m, i) => { m.visible = t > Tb && t < Tt; let y = .55 + i * FH, x = 8 * (1 - into); if (i === 2 || i === 3) { x += (i === 2 ? -5.8 : 5.8) * ei(gone); m.rotation.z = (i === 2 ? .7 : -.7) * gone; m.visible = m.visible && gone < 1; } else if (i === 4) y -= 2 * FH * eio((t - Tp - .45) / .35); m.position.set(x, y, 0); });
      roof.visible = t < Tt; const nA = t < Tb ? 5 - eio((t - T9 - .45) / .35) : 5 - 2 * eio((t - Tp - .45) / .35); roof.position.set(t < Tb + .25 ? -8 * out : 8 * (1 - into), nA * FH + up, 0);
      tower.visible = (t >= Tt && t < Tk) || (t >= Te && t < tq); const rise = eio((t - (t < Te ? Tt : Te)) / .6); tower.position.y = -6 * (1 - rise); const got = t > w(11, '1,331') - .1; topQ.visible = !got; topA.visible = got; topA.scale.setScalar(got ? lerp(1.2, 1, eo(cl((t - w(11, '1,331') + .1) / .4))) : 1);
      // ten digits, and the 9 drops off
      keys.forEach((m, i) => { m.visible = t >= Tk && t < Tc; const x = (i % 5 - 2) * 1.14; let y = i < 5 ? 3.25 : 2.05, z = 0; const p = cl((t - Tk - i * .03) / .3); m.scale.setScalar(Math.max(.01, back(p))); if (i === 9) { const d = cl((t - w(6, '9#1') - .1) / .8); y -= 5 * ei(d); m.rotation.z = -1.4 * d; m.visible = m.visible && d < 1; } else { const h = t - w(6, '0') - i * .09; if (h > 0 && h < .35) z = .7 * sin(h / .35 * PI); } m.position.set(x, y, z); });
      // the counter goes 7, 8, then 10
      const steps = [[Tc, 6], [w(7, "doesn't"), 7], [w(7, 'tens') - .1, 8], [w(7, 'nines') - .05, 9], [w(7, 'nines') + .55, 10]]; let v = 6; for (const [a, x] of steps) if (t >= a) v = x; s.cv = v;
      wheel.forEach((a, c) => a.forEach((m, d) => { const dv = c ? v % 9 : Math.floor(v / 9); m.visible = t >= Tc && t < Tn && d === dv; m.position.set(c ? 1.0 : -1.0, 2.6, 0); }));
      cols.forEach((c, i) => { const vis = t >= Tn && t < Te; c.tub.visible = vis; pop(c.head, cl((t - w(8, VAL[i])) / .3 + .0)); c.head.visible = c.head.visible && vis; c.head.position.set(c.x, 4.02, 0); c.bl.forEach((b, j) => { const d = cl((t - DROP[i] - j * .16 + .1) / .4); b.visible = vis && d > 0; b.position.set(c.x, lerp(5.6, 1.83 + j * .66, d * d), 0); }); const dq = cl((t - w(10, ['1#1', '3', '3#2', '1#2'][i]) + .05) / .3); pop(c.dig, dq); c.dig.visible = c.dig.visible && t < Te; c.dig.position.set(c.x, .82, .3); });
      panel.visible = t >= tq; panel.position.set(-1.15 - 6 * (1 - eio((t - tq) / .45)), .3, 0);
      stand(s, 'l', 1.15 + 5 * (1 - eio((t - tq) / .45)), 0, .5, 2.2, -.2, t >= tq ? 1 : 0);
    };
  },
  draw(k) {
    const { t, s, on, past, at } = k, { T9, Tb, Tp, Tt, Tk, Tc, Tn, Te } = s.T;
    if (t > T9 - .3 && t < T9 + .35) k.cross(...k.P([0, .55 + 2 * 1.05, .6]), 46, 'r', cl((t - T9 + .3) / .25));
    if (past('3@10') && t < Tb) k.tag('8, then 10', [2.15, .55 + 1.5 * 1.05, .5], 'b', { k: on('3@10', .3), dx: -10, z: 54 });
    if (t > Tp + .7 && t < Tt) k.tag('88, then 100', [2.15, .55 + 1.5 * 1.05, .5], 'b', { k: cl((t - Tp - .7) / .3), dx: -30, z: 54 });
    if (t >= Tt + .4 && t < Tk) k.tag('1,000th floor', [0, 4.45, .75], 'g', { k: cl((t - Tt - .4) / .3), dy: 46, z: 58 });
    if (t >= Te + .4) k.tag('1,000th floor', [0, 4.45, .75], 'g', { k: cl((t - Te - .4) / .3), dy: 46, z: 58 });
    if (past('6@9#2') && t < Tc) k.tag('9 digits: 0 to 8', [0, 1.1, 0], 'g', { k: on('6@9#2', .3), z: 62 });
    if (t >= Tc && t < Tn) { k.tag('nines', [-1.0, 3.95, .3], 'g', { k: on('7@nines', .3), dy: -20, z: 58 }); k.tag('ones', [1.0, 3.95, .3], 'b', { k: cl((t - Tc) / .3), dy: -20, z: 58 }); const n = s.cv; k.tag(n < 9 ? `floor ${n}` : n === 9 ? '9th floor says 10' : '10th floor says 11', [0, .85, .3], 'w', { k: cl((t - Tc) / .3), z: 56 }); }
    if (past('9@1,000') && t < Te) { const L = past('9@left') ? '1 left over' : past('9@3#2') ? '28 − 27 = 1' : past('9@3') ? '271 − 243 = 28' : past('9@1#1') ? '1,000 − 729 = 271' : '1,000'; k.tag(L, [0, 4.76, 0], 'n', { k: on('9@1,000', .3), z: 62 }); }
  },
});

// ------------------------------------------------------------------ 363 · swept downstream. 1 unit = 10 m. You start at 0,0 and the far bank is at z = -3. The river goes to the right
F.QQ363 = lesson({
  skin: SKIN, n: 13, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'night', look: LOOK, music: 'surf*.45', cy: [800, 940, 640], y0: 1002,
  facts: [['2@30', 'river', '30 m wide', 'b'], ['2@2', 'flows at', '2 m/s', 'n'], ['3@1', 'you swim', '1 m/s', 'g']],
  cast: { d: ['s2 h:side/grey t:puffer/green l:brown f:brown moustache hat:cap/navy nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 1: 'd:neutral+rest', 12: 'd:happy+present+look>cam', 13: 'd:smile+present+look>cam' },
  work: [['6@straight', 'straight over: swept {r|60 m}'], ['7@circle', 'river {b|2} + swim {g|1}: a circle'], ['8@touches', 'steepest line just {g|touches} it'], ['10@52', 'aim {g|30°} upstream: swept {n|52 m}']], answer: ['11@30', 'aim 30° upstream'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    const water = G(B(60, .1, 3, '#1a72cc', 0, -.2, -1.5)), banks = G(B(60, .24, 1.3, '#0e3a82', 0, -.2, .65), B(60, .24, 2.2, '#0e3a82', 0, -.2, -4.1), edge([-30, .05, 0], [30, .05, 0], .035), edge([-30, .05, -3], [30, .05, -3], .035)); s.add(water, banks);
    const flow = N(24, i => { const r = rng('fl' + i), m = G(edge([-.3, 0, 0], [.1, 0, 0], .022, '#9fe0ff!'), edge([.1, 0, 0], [-.06, 0, -.1], .022, '#9fe0ff!'), edge([.1, 0, 0], [-.06, 0, .1], .022, '#9fe0ff!')); s.add(m); return { m, x: (i % 8) * 1.6 + r() * .6, z: -.45 - (i / 8 | 0) * 1.0 - r() * .15 }; });
    // the swimmer, seen from above: head, shoulders, two arms, two kicking feet. Faces -z at heading 0
    const sw = G(); const arms = [-1, 1].map(q => { const a = G(rod([0, 0, 0], [q * .1, 0, -.42], .06, '#f0c39a', 8), S(.085, '#f0c39a', q * .1, 0, -.43, 1)).at(q * .2, .02, -.02); sw.add(a); return a; }); sw.add(R(.42, .16, .5, '#ffd45e', 0, -.08, .12, .07), S(.2, '#f0c39a', 0, .08, -.2, 2), S(.205, '#e0533c', 0, .13, -.17, 2), ...[-1, 1].map(q => rod([q * .1, 0, .35], [q * .15, 0, .72], .065, '#f0c39a', 8))); sw.sc(1.15); s.add(sw);
    // the bridge, upstream of you, with somebody on it
    const BX = -1.55, bridge = G(B(.9, .12, 4.3, '#5f97e0', 0, .72, -1.5), ...N(8, i => edge([-.45, .85, -3.35 + i * .53], [.45, .85, -3.35 + i * .53], .016)), ...[-.55, -2.45].map(z => B(.5, .95, .3, '#2a6fd8', 0, -.2, z)), ...[-1, 1].flatMap(q => [edge([q * .43, 1.22, -3.6], [q * .43, 1.22, .6], .035), ...N(8, i => edge([q * .43, .84, -3.55 + i * .59], [q * .43, 1.22, -3.55 + i * .59], .025))])).at(BX, 0, 0); s.add(bridge);
    const tq = quipAt(s);
    const Ts = w(6, 'Swim') - .1, Td = w(7, 'Now') - .1, Tr = w(10, 'It') - .2;
    s.T = { Ts, Td, Tr, tq };
    // where the swimmer is, and which way they face (radians, positive turns upstream)
    s.sw = t => {
      if (t < w(3, 'So') - .2) return [0, -.3, 0];
      if (t < s.M.q) { const q = cl((t - w(3, 'So') + .2) / 2.6); return [1.7 * q, -.3 - .5 * q, 1.1 * eio(q * 2)]; }
      if (t < Ts) return [0, -.3, .9 * sin((t - s.M.q) * 1.7) * eio((t - s.M.q) / .6)];
      if (t < Tr) { const q = cl((t - Ts - .3) / (w(6, '60') - Ts - .1)); return [6 * q, -3 * q, 0]; }
      const q = cl((t - Tr - .25) / (w(10, '52') - Tr - .2)); return [5.196 * q, -3 * q, 30 * rad];
    };
    s.sfx.push({ n: 'splash', t: w(3, 'swept'), g: .4 }, { n: 'splash', t: Ts + .3, g: .4 }, { n: 'splash', t: Tr + .25, g: .4 }, { n: 'ding', t: w(8, 'touches'), g: .35 });
    const RIV = { at: [2.15, 0, -1.5], az: 0, el: 58, h: 15.4, fov: 16 }, DIA = { at: [3, 0, -.6], az: 0, el: 87, h: 14.2, fov: 12 };
    orbit(s, [front(s, 'IMC TRADING', 'Swept downstream #363', [1.2, .6, -1]), [{ t: 1.05 }, RIV, 1.6], [{ t: Td }, DIA, 1.0], [{ t: Tr - .1 }, RIV, .9], [{ t: tq - .1 }, { at: [BX, 1.55, -1.2], az: 62, el: 11, h: 7, fov: 22 }, .9]], .2);
    return t => {
      const dia = cl((t - Td) / .7) * (1 - cl((t - Tr + .1) / .6)); water.op = 1 - .72 * dia; banks.op = 1 - .5 * dia; flow.forEach(f => { f.m.visible = dia < .5; f.m.position.set(((f.x + t * .9) % 12.8) - 4.4, -.06, f.z); });
      const [x, z, h] = s.sw(t); sw.visible = dia < .5; sw.position.set(x, .02, z); sw.rotation.y = h; arms.forEach((a, i) => a.rotation.y = .55 * sin(t * 6 + i * PI));
      bridge.visible = dia < .5; stand(s, 'd', BX + .05, .84, -1.2, .82, t > tq - .1 ? lerp(PI / 2, 1.0, eio((t - tq) / .5)) : PI / 2, dia < .5 ? 1 : 0);
    };
  },
  draw(k) {
    const { t, s, on, past, P, at } = k, { Ts, Td, Tr } = s.T, [x, z] = s.sw(t);
    const facts = 1 - cl((t - Ts) / .3);
    if (facts > 0) { k.dim([4.3, .1, 0], [4.3, .1, -3], '30 m', 'w', { k: on('2@30', .6), a: facts, z: 58 }); k.line([1.3, .1, -2.2], [3.2, .1, -2.2], 'n', 11, { k: on('2@2', .4), a: facts }); if (past('2@2')) { const p = P([3.2, .1, -2.2]); k.arrow(p[0] - 30, p[1], p[0] + 34, p[1], 'n', 11, { a: facts }); } k.tag('2 m/s', [2.2, .1, -2.2], 'n', { k: on('2@2', .3), a: facts, dy: -54, z: 56 }); if (t < s.M.q) k.tag('1 m/s', [x, .2, z], 'g', { k: on('3@1', .3), a: facts, dy: 92, z: 54 }); }
    // which way?
    if (past('4@way') && t < Ts) [150, 120, 90, 60, 30].forEach((d, i) => { const p = P([0, .1, -.3]), q = P([1.5 * cos(d * rad), .1, -.3 - 1.5 * sin(d * rad)]); k.arrow(lerp(p[0], q[0], .4), lerp(p[1], q[1], .4), q[0], q[1], 's', 7, { k: cl((t - at('4@way') - i * .08) / .3), a: 1 - cl((t - Ts + .2) / .2), h: 24 }); if (i === 2) k.tag('?', q, 'g', { k: on('4@way', .3), dy: -44, z: 70 }); });
    // straight across
    if (t > Ts && t < Td) { k.line([0, .1, 0], [x, .1, z], 'r', 8, { dash: [18, 14] }); k.line([0, .1, 0], [0, .1, -3], 's', 5, { dash: [10, 14] }); const sec = Math.round(30 * cl(-z / 3)); k.tag(`${sec} s`, [0, .2, -3], 'w', { k: on('6@straight', .3), dy: -56, z: 58 }); k.dim([0, .1, -3.3], [6, .1, -3.3], 'swept 60 m', 'r', { k: on('6@60', .5), z: 56, dy: -34 }); }
    // ---- draw it: the river, then your stroke in any direction
    if (t > Td && t < Tr) { const a = 1 - cl((t - Tr + .3) / .3), O = [0, .1, 0], Cn = [4, .1, 0], on7 = (d, r = 2) => [4 + r * cos(d * rad), .1, -r * sin(d * rad)];
      const arrow = (A, B_, c, q, al = a, wd = 12) => { if (q <= 0) return; const p = P(A), r = P(B_); k.arrow(p[0], p[1], r[0], r[1], c, wd, { k: q, a: al, h: 34 }); };
      arrow(O, Cn, 'b', on('7@river', .6)); k.tag('river 2', [1.9, .1, 0], 'b', { k: on('7@2', .3), a, dy: 52, z: 52 }); dot(k, O, 17, 'w', a * cl((t - Td - .5) / .3)); k.tag('start', O, 'w', { k: cl((t - Td - .5) / .3), a, dx: -20, dy: 56, z: 46 });
      if (past('7@swimming')) { const spin = past('7@direction') && !past('7@So') ? 90 + (t - at('7@direction')) * 260 : past(9) ? 120 : 90; const th = past(9) ? lerp(90, 120, eio((t - at(9)) / .6)) : spin; if (!past('8@steepest') || past(9)) { arrow(Cn, on7(th), 'g', on('7@swimming', .4)); if (!past(9)) k.tag('swim 1', on7(th, 1), 'g', { k: on('7@1', .3), a, dx: 104, z: 52 }); } }
      if (past('7@somewhere')) k.path(N(73, i => on7(90 + i * 5)), 'g', 7, { k: on('7@somewhere', .9), a, dash: past('7@circle') ? null : [14, 12] });
      // the line from the start gets steeper until it only just touches
      if (past('8@steepest')) { const d = past('8@touches') ? 30 : past('8@That') ? lerp(12, 30, eio((t - at('8@That')) / Math.max(.3, at('8@touches') - at('8@That')))) : 12 * eio((t - at('8@steepest')) / .6); const L = d >= 29.9 ? 4.3 : 6.2, E_ = [L * cos(d * rad), .1, -L * sin(d * rad)]; k.line(O, E_, 'w', 10, { k: on('8@steepest', .4), a }); if (past('8@touches')) { const T_ = [3, .1, -1.732]; dot(k, T_, 19, 'n', a * on('8@touches', .3)); } }
      if (past(9)) { k.line(Cn, [4, .1, -2.6], 's', 6, { dash: [12, 12], a: a * on(9, .3) }); k.path(N(13, i => [4 + .95 * cos((90 + i * 2.5) * rad), .1, -.95 * sin((90 + i * 2.5) * rad)]), 'n', 9, { k: on('9@30', .5), a }); k.tag('30°', [3.62, .1, -1.28], 'n', { k: on('9@30', .3), a, z: 58, dx: 8 }); k.tag('upstream', [2.1, .1, -.62], 'n', { k: on('9@upstream', .3), a, z: 54 }); } }
    // ---- and swim it
    if (t > Tr) { k.line([0, .1, 0], [6, .1, -3], 'r', 6, { dash: [14, 14], a: .8 }); k.line([0, .1, 0], [x, .1, z], 'n', 9); const q = on('10@52', .5); k.dim([0, .1, -3.3], [5.196, .1, -3.3], '52 m', 'n', { k: q, z: 62, dy: -36 }); if (q > 0) k.tag('60 m', [6, .1, -3], 'r', { k: q, dx: -46, dy: 62, z: 46 }); if (past(11)) { k.line([0, .1, 0], [0, .1, -2], 's', 5, { dash: [10, 12] }); k.path(N(13, i => [1.2 * cos((90 - i * 2.5) * rad), .1, -1.2 * sin((90 - i * 2.5) * rad)]), 'g', 8, { k: on('11@30', .4) }); k.tag('30°', [.42, .1, -1.6], 'g', { k: on('11@30', .3), dx: -76, z: 62 }); } }
  },
});

// ------------------------------------------------------------------ 441 · two pipes crossing. 1 m = 2 units, so each pipe has radius 1
const half = y => Math.sqrt(Math.max(0, 1 - y * y)), NS = 14, HY = 2 / NS;
F.QQ441 = lesson({
  skin: SKIN, n: 12, ask: 3, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'night', look: LOOK, music: 'funk*.45', cy: [820, 940, 640], y0: 1002,
  facts: [['2@right', 'pipes cross', 'at right angles', 'b'], ['2@1', 'each', '1 m wide', 'g']],
  cast: { p: ['s3 h:buzz/ginger t:overall/royal/white l:navy f:brown beard:ginger hat:cap/red nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 1: 'p:neutral+rest', 11: 'p:happy+present+look>cam', 12: 'p:grin+present+look>cam' },
  work: [['6@square', 'every slice: a {g|square}'], ['7@circle', 'ball’s slice: the circle inside'], ['8@bigger', 'shape = {g|4/π} × ball'], ['9@Multiply', '{g|4/π} × π/6 = ', '9@disappears', '{n|2/3}']], answer: ['10@two', '2/3 of a cubic metre'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o; floorGrid(s, -2.45, 24, .4);
    const pipe = (c, lc) => { const g = G(); const skin = C(1, 1, 6, c, 0, -3, 0, 28); skin.op = .2; g.add(skin, ...[-3, -2.1, 2.1, 3].map(y => T(1.01, abs(y) > 2.5 ? .09 : .035, lc, 0, y, 0, 40).rx(PI / 2)), ...[0, 1, 2, 3].map(i => edge([cos(i * PI / 2 + PI / 4), -3, sin(i * PI / 2 + PI / 4)], [cos(i * PI / 2 + PI / 4), 3, sin(i * PI / 2 + PI / 4)], .026, lc))); g.skin = skin; return g; };
    const P1 = pipe('#5fb0ff', LN), P2 = pipe('#7ff0e0', '#8fffe0!'), W1 = G(P1), W2 = G(P2); P1.rotation.z = PI / 2; P2.rotation.x = PI / 2; s.add(W1, W2);
    // the shape they share, in thin flat slices: every one is a square
    const sl = N(NS, i => { const y = -1 + (i + .5) * HY, a = half(y), m = G(B(2 * a, HY * .98, 2 * a, '#ffd45e', 0, -HY * .49, 0)); s.add(m); return { m, y }; });
    // one slice: two strips, the square where they cross, the circle inside
    const st1 = B(4.4, .04, 2, '#3f9cff', 0, -.02, 0), st2 = B(2, .04, 4.4, '#8fe3ff', 0, -.01, 0), sq = B(2, .08, 2, '#ffd45e', 0, 0, 0), disc = C(1, 1, .1, '#e8473f', 0, .01, 0, 44), ring = G(T(1, .035, LN, 0, .12, 0, 48).rx(PI / 2)); s.add(st1, st2, sq, disc, ring);
    const ball = S(1, '#e8473f', 0, 0, 0, 3), lat = G(...[-.6, 0, .6].map(y => T(half(y) + .012, .018, LN, 0, y, 0, 40).rx(PI / 2))); s.add(ball, lat);
    // a cube one metre each way, filled two thirds of the way up
    const cube = G(); for (const a of [-1, 1]) for (const b of [-1, 1]) cube.add(edge([-1, a, b], [1, a, b], .03), edge([a, -1, b], [a, 1, b], .03), edge([a, b, -1], [a, b, 1], .03)); const fill = B(1.96, 1, 1.96, '#ffd45e', 0, 0, 0); s.add(cube, fill);
    // the bill
    const bill = word('£90', .62, .44, { bg: '#ffffff', c: '#0a2f68', line: '#0a2f68', z: .66, res: 300 });
    const tq = quipAt(s, .2); s.add(bill);
    const Tc = w(5, 'So') - .1, T1 = w(6, 'Slice') - .15, T7 = w(7, 'Now') - .1, T8 = w(8, 'A') - .1, T9 = w(9, 'Multiply') - .2, T10 = w(10, 'So') - .1;
    s.T = { Tc, T1, T7, T8, T9, T10, tq };
    // how high the slice we are looking at is
    s.yc = t => { if (t < w(7, 'Every')) return 0; const a = w(7, 'Every'), d = T8 - a; const q = cl((t - a) / d); return .82 * sin(q * TAU); };
    s.sfx.push({ n: 'slide', t: w(2, '2'), g: .4 }, { n: 'swoop', t: Tc + .4, g: .4 }, { n: 'pop', t: w(7, 'ball'), g: .5 }, { n: 'splash', t: T10 + .2, g: .3 }, { n: 'coin', t: w(11, '90'), g: .5 });
    const V = { at: [0, 0, 0], az: 45, el: 36, h: 12.2, fov: 14 }, TOP = { at: [0, 0, 0], az: 0, el: 74, h: 11.6, fov: 14 };
    orbit(s, [front(s, 'CITADEL SECURITIES', 'Two pipes crossing #441', [0, 0, 0]), [{ t: 1.05 }, V, 1.5], [{ t: Tc }, { ...V, az: 30, el: 20, h: 9.6 }, 1], [{ t: T1 }, TOP, .8], [{ t: w(7, 'Every') - .2 }, { at: [0, 0, 0], az: 24, el: 34, h: 6.6, fov: 16 }, 1], [{ t: T8 }, { at: [0, 0, 0], az: 8, el: 24, h: 9.6, fov: 16 }, .7], [{ t: T10 }, { at: [0, 0, 0], az: 30, el: 20, h: 8.6, fov: 18 }, .8], [{ t: tq - .1 }, { at: [.8, -.25, 0], az: 8, el: 11, h: 12.4, fov: 22 }, .8]], .2);
    return t => {
      const q = t >= tq, inQ = eio((t - tq) / .45);
      // the pipes come together, go away for the cutting, and come back for the bill
      const c1 = eio((t - w(2, '2') + .5) / .8), pa = q ? inQ : 1 - cl((t - Tc) / .5); [W1, W2].forEach((g, i) => { g.visible = pa > .02 && (t > 1.2); g.op = pa; }); [P1, P2].forEach(p => p.skin.op = .2 * pa); W1.position.x = -9 * (1 - c1) * (q ? 0 : 1); W2.position.z = -9 * (1 - c1) * (q ? 0 : 1);
      // the slices
      const whole = (t >= w(3, 'inside') - .25 && t < T1) || (t >= T8 && t < T9) || q; const sep = eio((t - w(5, 'cut') + .1) / .6) * (1 - cl((t - T8) / .3)); const ghost = t >= w(7, 'Every') - .2 && t < T8;
      sl.forEach(({ m, y }) => { const show = whole && !(q && false); m.visible = show; const apart = t >= T8 && t < T9 ? eio((t - T8 - .2) / .5) : 0, shift = 1.4 * apart; m.position.set(shift, y * (1 + .7 * sep) + .55 * apart, 0); m.scale.setScalar(t < Tc && !q ? Math.max(.01, back(cl((t - w(3, 'inside') + .25) / .4))) : 1); });
      // one slice on its own
      const one = t >= T1 && t < T8, y = s.yc(t), a = half(y); const s1 = cl((t - w(6, 'one') + .2) / .35), s2 = cl((t - w(6, 'both') + .1) / .35), sqq = cl((t - w(6, 'square') + .15) / .3), cir = cl((t - w(7, 'circle') + .1) / .3);
      st1.visible = one && t < T7 && s1 > 0; st1.scale.set(s1 || .01, 1, 1); st2.visible = one && t < T7 && s2 > 0; st2.scale.set(1, 1, s2 || .01);
      const flat = one && sqq > 0; sq.visible = flat; sq.position.y = y; sq.scale.set(a, 1, a); disc.visible = ring.visible = one && cir > 0; disc.position.y = y + .01; disc.scale.set(a * cir || .01, 1, a * cir || .01); ring.position.y = y; ring.scale.set(a * cir || .01, 1, a * cir || .01);
      // the ball
      const b7 = cl((t - w(7, 'ball') + .1) / .35), bshow = b7 > 0 && t < T10; ball.visible = bshow; ball.op = one ? lerp(1, .2, cl((t - w(7, 'Every') + .4) / .4)) : 1; lat.visible = bshow; ball.scale.setScalar(Math.max(.01, back(b7))); const ap = t >= T8 && t < T9 ? eio((t - T8 - .2) / .5) : 0; ball.position.set(-1.4 * ap, .55 * ap, 0); lat.position.copy(ball.position); lat.scale.setScalar(Math.max(.01, back(b7))); if (t >= T9 && t < T10) { ball.visible = false; lat.visible = false; }
      // the cube
      const cq = cl((t - T10) / .4) * (q ? 0 : 1); cube.visible = cq > 0; cube.scale.setScalar(Math.max(.01, back(cq))); const h = 4 / 3 * eio((t - w(10, 'two') + .2) / .8); fill.visible = cq > 0 && h > .01; fill.position.set(0, -.99, 0); fill.scale.y = Math.max(.01, h);
      // the plumber
      const px = lerp(8, 2.9, inQ); stand(s, 'p', px, -2.45, 1.3, 2.2, -.12, q ? 1 : 0); bill.visible = q; bill.scale.setScalar(2.1); bill.position.set(px - .2, -.55, 2.55);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, { Tc, T1, T7, T8, T9, T10 } = s.T;
    if (past('2@1') && t < Tc) { k.dim([2.75, -1, 0], [2.75, 1, 0], '1 m', 'g', { k: on('2@1', .5), z: 58, dx: 44, dy: -40 }); k.dim([0, -1, 2.75], [0, 1, 2.75], '1 m', 'g', { k: on('2@wide', .5), z: 58, dx: -56 }); }
    if (past('3@inside') && t < Tc) k.tag('? m³', [0, 1.1, 0], 'g', { k: on('3@inside', .3), dy: -86, z: 72 });
    if (t >= T1 && t < T7) { k.tag('strip', [1.65, 0, 0], 'b', { k: on('6@strip', .3), a: 1 - on('6@square', .3), z: 56 }); k.tag('square', [0, .1, -1], 'g', { k: on('6@square', .3), dy: -52, z: 64 }); }
    if (past('7@circle') && t < T8) { const y = s.yc(t), a = half(y); k.pts([[-a, y + .12, -a], [a, y + .12, -a], [a, y + .12, a], [-a, y + .12, a]].map(P), 'g', 9, { close: 1 }); k.pts(N(48, i => P([a * cos(i / 48 * TAU), y + .13, a * sin(i / 48 * TAU)])), 'w', 7, { close: 1 }); if (past('7@exactly')) [[a, 0], [-a, 0], [0, a], [0, -a]].forEach(([x, z]) => dot(k, [x, y + .13, z], 14, 'n', on('7@exactly', .3))); }
    if (t >= T8 && t < T9) { k.tag('ball', [-1.4, -.6, 0], 'r', { k: on('8@bigger', .3), dy: 40, z: 60 }); k.tag('shape', [1.4, -.6, 0], 'g', { k: on('8@bigger', .3), dy: 40, z: 60 }); k.tag('× 4/π', [0, -.6, 0], 'g', { k: on('8@4#2', .3), dy: 40, z: 60 }); }
    // ---- multiply it out: the two pies cancel
    if (t >= T9 && t < T10) { const q = cl((t - T9) / .3), y = 640; k.tag('4/π  ×  π/6', [540, y - 90], 'w', { k: q, z: 104 }); k.tag('shape        ball', [540, y - 210], 's', { k: q, z: 54, plain: 1 }); const c = on('9@pi', .4); if (c > 0) { k.cross(422, y - 90, 34, 'r', c, 11); k.cross(637, y - 90, 34, 'r', c, 11); } k.tag('= 4/6 = 2/3', [540, y + 80], 'n', { k: on('9@disappears', .3), z: 92 }); }
    if (t >= T10) { k.tag('1 m³ cube', [0, 1.05, 0], 'w', { k: on('10@So', .3), dy: -70, z: 56 }); k.tag('2/3 m³', [0, -.34, 1.02], 'n', { k: on('10@two', .3), z: 76 }); }
  },
});
export default F;
