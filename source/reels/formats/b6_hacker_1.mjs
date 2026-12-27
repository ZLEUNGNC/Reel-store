// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const com = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',');
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// a value that moves in steps: keys [[t, value, seconds]] in time order
const glide = (keys, t, v0 = 0) => keys.reduce((v, [q, to, d = .35]) => t < q ? v : lerp(v, to, eio((t - q) / d)), v0);
const last = (keys, t, v0) => keys.reduce((v, [q, x]) => t >= q ? x : v, v0);
const arcPts = (cx, cy, r, a0, a1) => N(25, i => { const a = lerp(a0, a1, i / 24) - PI / 2; return [cx + r * cos(a), cy + r * sin(a)]; });
// ================================================================== 147 · the safe dial. A safe in a vault; the dial turns under a fixed pointer
{
const LET = 'SAFEDOOR', CY = 1.5, RD = 1.95, RL = 1.48, STEP = TAU / 8;
F.QQ147 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 14, ask: 4, feats: ['brainteasers', 'quant_puzzles', 'interview_questions'], music: 'spy*.55', cy: [800, 930, 640], y0: 990,
  cast: { p: ['s3 h:slick/dark t:shirt/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 13: 'p:flat+hold+look>cam', 14: 'p:smile+hold+look>cam' },
  facts: [['2@8', 'dial', 'S A F E D O O R', 'w'], ['3@1', 'turn or press', '1 second', 'g'], ['3@either', 'turns', 'either way', 'b']],
  work: [['7@3', 'F: 2 turns + press = {g|3}'], ['8@7', 'near O: 3 turns + press = {g|7}'], ['9@press', 'same O: just press = {g|8}'], ['10@10', 'D: 1 turn + press = {g|10}']], answer: ['12@10', '10 seconds'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the vault: rows of deposit boxes behind, a floor
    s.add(B(16, .3, 9, '#161616', 0, -4.6, 0), ...N(9, i => N(12, j => G(B(1.25, .9, .2, '#141414', -5.4 + i * 1.35, -4.2 + j * 1.0, -3), B(.22, .07, .05, '#3c3c3c', -5.4 + i * 1.35, -3.8 + j * 1.0, -2.87)))).flat());
    // the safe: a thick frame, a dark inside with one shelf, and the door on a hinge at the left
    s.add(B(5.9, 6.9, .2, '#060606', 0, -2.4, -1.7), ...[-1, 1].map(q => R(.5, 7.2, 1.8, '#4e4e4e', q * 3.15, -2.55, -.8, .08)), R(6.8, .5, 1.8, '#4e4e4e', 0, 4.4, -.8, .08), R(6.8, .5, 1.8, '#4e4e4e', 0, -2.75, -.8, .08), B(5.8, .12, 1.4, '#6a6a6a', 0, -.2, -1), C(.62, .62, .06, '#b8b8b8', .2, -.08, -.8, 28), ...[0, 1, 2].map(i => R(1.1, .32, .7, '#c8861c', -1.7 + i * .06, -2.25 + i * .34, -.9, .05)));
    const door = G(); door.position.set(-2.9, 0, 0); s.add(door); const face = G(); face.position.set(2.9, 0, 0); door.add(face);
    face.add(R(5.8, 6.9, .42, '#2b2b2b', 0, -2.42, -.25, .18), ...[-1, 1].flatMap(q => N(5, i => S(.08, '#8a8a8a', q * 2.6, -2.0 + i * 1.5, -.02, 1))));
    const knob = G(); knob.position.set(0, CY, 0); face.add(knob);
    const dial = G(C(RD, RD, .3, '#6e6e6e', 0, -.15, 0, 56).rx(PI / 2).at(0, 0, .02), T(RD, .07, '#d8d8d8', 0, 0, .18, 64), ...N(40, i => B(.035, i % 5 ? .1 : .2, .03, '#d0d0d0', 0, RD - .22, .19)).map((o, i) => G(o).rz(i * TAU / 40)), ...N(8, i => { const a = i * STEP; return C(.34, .34, .08, '#262626', 0, 0, 0, 28).rx(PI / 2).at(RL * sin(a), RL * cos(a), .15); }));
    const hub = G(C(.78, .78, .3, '#111111', 0, -.15, 0, 40).rx(PI / 2).at(0, 0, .25), T(.79, .05, '#b0b0b0', 0, 0, .4, 40)); knob.add(dial, hub);
    face.add(poly([[-.28, .5], [.28, .5], [0, 0]], .2, '#ffb838!', 0, CY + RD - .02, .42));
    const slots = N(4, i => { const x = (i - 1.5) * 1.02, o = G(R(.86, .86, .12, '#0c0c0c', 0, -.43, 0, .08), ...[-1, 1].flatMap(q => [B(.9, .05, .05, '#9a9a9a', 0, q * .44 - .025, .08), B(.05, .9, .05, '#9a9a9a', q * .44, -.45, .08)])); o.position.set(x, CY - 2.52, .05); face.add(o); return o; });
    const k0 = opening(s, 'HUDSON RIVER TRADING', 'The safe dial #147', 0, CY, 2.4, .9);
    // the dial position, in letters. every step is one second
    const turns = [[w(3, 'letter'), 1], [w(3, 'either') - .1, -1, .45], [w(3, 'way') + .35, 0, .4], [w(7, '2') - .1, 1, .3], [w(7, '2') + .35, 2, .3], [w(8, 'Turn'), 3, .28], [w(8, 'Turn') + .34, 4, .28], [w(8, 'Turn') + .68, 5, .28], [w(9, 'looking'), 6, .45], [w(9, 'already') - .1, 5, .45], [w(10, 'Turn') + .05, 4, .35]];
    const press = [w(3, 'Pressing'), w(7, 'press'), Math.max(w(8, 'press'), w(8, 'Turn') + .98), w(9, 'press'), w(10, 'press')];
    const secs = [[w(7, '2') + .2, 1], [w(7, '2') + .65, 2], [press[1] + .15, 3], [w(8, 'Turn') + .28, 4], [w(8, 'Turn') + .62, 5], [w(8, 'Turn') + .96, 6], [press[2] + .15, 7], [press[3] + .15, 8], [w(10, 'Turn') + .4, 9], [press[4] + .15, 10]];
    s.my = { r: t => glide(turns, t), turns, press, secs, open: w(13) - .9 };
    s.sfx.push(...turns.map(([q]) => ({ n: 'click', t: q + .15, g: .45 })), ...press.map(q => ({ n: 'thud', t: q, g: .45 })), { n: 'creak', t: s.my.open, g: .5 });
    const own = guest(s, 'p', { from: 'right', x: 730, y: 640, h: 225, yaw: -.3 });
    const sw = G(R(.7, .16, .2, '#e8e8e8', 0, .09, 0, .07), B(.78, .07, .22, '#ffb838!', 0, .02, 0), poly([[-.2, 0], [.08, 0], [-.04, -.17]], .05, '#ffb838!', .14, .03, .12), B(.74, .05, .21, '#555555', 0, -.03, 0), R(.7, .13, .2, '#e8e8e8', 0, -.16, 0, .05)); s.add(sw);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, CY, 0], el: 0, h: 14.6, fov: 28 }, 1.4], [{ t: s.u[4].s - .82 }, { at: [0, CY - .42, 0], h: 18.2, fov: 28 }, .9], [{ t: s.my.open }, { at: [0, CY - .2, 0], az: 7, el: 3, h: 15.6, fov: 30 }, .9]], .12);
    return t => { own(t); sw.visible = t >= s.gst + .45; if (sw.visible) place(s, t, sw, { x: 620, y: 770, h: 170, up: 0, near: .4, roll: .15 }); knob.children[0].rotation.z = s.my.r(t) * STEP; const p = press.reduce((a, q) => a + (t > q && t < q + .35 ? sin(PI * (t - q) / .35) : 0), 0); hub.scale.set(1 - p * .14, 1 - p * .14, 1); knob.position.z = -p * .16;
      door.rotation.y = -1.95 * eio((t - s.my.open) / .8); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const r = m.r(t), u = P([.5, CY, .2])[0] - P([-.5, CY, .2])[0], c = P([0, CY, .45]);
    const ang = i => (i - r) * STEP, spot = (i, rr = RL) => P([rr * sin(ang(i)), CY + rr * cos(ang(i)), .25]);
    // which letters are being talked about
    let hot = null;
    if (past(6) && !past(7)) hot = past('6@which') ? [(t - at('6@which')) % .9 < .45 ? 5 : 6] : [5, 6];
    if (past(7) && !past(8)) hot = [2];
    if (past(8) && !past(9)) hot = past('8@So') ? [5] : past('8@other') ? [6] : [5];
    if (past(9) && !past(10)) hot = past('9@already') ? [5] : past('9@looking') ? [6] : [5];
    if (past(10) && !past(11)) hot = [4];
    if (past(11) && !past(12)) hot = past('11@D') ? [5, 4] : [5];
    const shown = i => cl((t - 2.05) / .2) * (t < s.u[1].e && past('2@8') ? (() => { const L = s.u[1], j = L.ws.findIndex(x => /^S,/.test(x)); return j >= 0 && t >= L.w[j][0] && t < L.w[j + 7][1] + .1 ? (t >= L.w[j + i][0] ? 1 : .25) : 1; })() : 1);
    N(8, i => { const p = spot(i), lit = !hot || hot.includes(i); const L = s.u[1], j = L.ws.findIndex(x => /^S,/.test(x)); const said = j >= 0 && t >= L.w[j + i][0] && t < L.w[j + i][1] + .15; const em = ((hot && lit) || said) && t < m.open; if (em) { g.beginPath(); g.arc(p[0], p[1], u * .36, 0, TAU); g.fillStyle = AM; g.fill(); } mono(g, LET[i], p[0], p[1], u * .52, em ? BG : lit ? WH : '#b9ecd0', 'center', shown(i) * (1 - cl((t - m.open) / .15))); });
    if (past('2@top') && !past(3)) k.tag('start: S', [c[0] + u * 1.55, c[1] - u * 2.25], 'g', { z: 50, k: on('2@top', .3) });
    // an arc outside the dial, from the pointer round to a letter, with the number of turns beside it
    const arc = (a0, a1, txt, col, q, { rr = 2.28, spot: lbl } = {}) => { if (q <= 0) return; const R_ = u * rr, A = lerp(a0, a1, eo(q)); k.pts(arcPts(c[0], c[1], R_, a0, A), col, 11); const e = arcPts(c[0], c[1], R_, a0, A); const [x, y] = e[24], [x0, y0] = e[22]; const d = Math.atan2(y - y0, x - x0); k.pts([[x, y], [x - 30 * cos(d - .5), y - 30 * sin(d - .5)], [x - 30 * cos(d + .5), y - 30 * sin(d + .5)]], col, 2, { close: 1, fill: col }); const mm = (a0 + a1) / 2, side = (mm < 0 ? -1 : 1) * Math.max(Math.abs(mm), 1.0); k.tag(txt, lbl || [Math.max(150, Math.min(930, c[0] + (R_ + 70) * sin(side))), c[1] - (R_ + 40) * cos(side)], col, { z: 62, k: q }); };
    if (past('7@2') && !past('7@press')) arc(0, ang(2) || .001, '2', 'g', on('7@2', .2) * (Math.abs(ang(2)) > .2 ? 1 : 0));
    if (past('8@3') && !past('8@other')) arc(0, ang(5), '3', 'g', on('8@3', .3));
    if (past('8@other') && !past('8@So')) arc(0, ang(6), '4', 'w', on('8@other', .3));
    if (past('8@So') && !past('8@Turn')) arc(0, ang(5), '3', 'g', 1);
    if (past('9@looking') && !past('9@turn')) { const p = [c[0] + u * 1.8, c[1] - u * 2.2]; k.tag('+1 second', p, 'w', { z: 52, k: on('9@looking', .3) }); if (past('9@already')) k.cross(p[0], p[1] - 75, 34, 'r', on('9@already', .3)); }
    if (past('9@turn') && !past(10)) k.tag('0 turns', [c[0] + u * 1.8, c[1] - u * 2.2], 'g', { z: 56, k: on('9@turn', .3) });
    if (past('10@next') && !past('10@Turn')) arc(0, ang(4), '1', 'g', on('10@next', .3));
    if (past('11@D') && !past('11@closer')) arc(ang(4), ang(5), 'next to D', 'g', on('11@D', .3), { spot: [c[0] + u * 1.75, c[1] - u * 2.6] });
    if (past('11@closer') && !past(12)) { const tg = (txt, i, col, dy) => k.tag(txt, [c[0] + u * i, c[1] - u * 2.45 + dy], col, { z: 46, k: on('11@closer', .3) }); tg('this O: 3+1', -1.6, 'g', 0); tg('other: 4+2', 1.6, 'w', 0); }
    // the counter in the middle of the dial
    let v = null; if (past(3) && !past(4)) v = past('3@Pressing') ? (past('3@either') ? null : '1') : past('3@1') ? '1' : null; if (past(4)) v = '?'; if (past(7)) v = String(last(m.secs, t, 0));
    if (v !== null && t < m.open) { mono(g, v, c[0], c[1] - u * .1, u * .72, past(7) ? AM : WH); mono(g, past('12@10') ? 'SECONDS' : 'sec', c[0], c[1] + u * .4, u * .25, G1); }
    if (past('3@1') && !past('3@Pressing')) k.tag('1 turn = 1 sec', [c[0], c[1] - u * 2.75], 'g', { z: 48 });
    if (past('3@Pressing') && !past('3@either')) k.tag('1 press = 1 sec', [c[0], c[1] - u * 2.75], 'g', { z: 48 });
    if (past('3@either') && !past(4)) k.tag('either way', [c[0], c[1] - u * 2.75], 'g', { z: 48 });
    // the word, one box a letter
    if (past(4) && t < m.open) { const got = [m.press[1], m.press[2], m.press[3], m.press[4]]; 'FOOD'.split('').forEach((ch, i) => { const p = P([(i - 1.5) * 1.02, CY - 2.52, .2]); const done = t >= got[i] + .1; mono(g, ch, p[0], p[1], u * .6, done ? AM : G2, 'center', done ? 1 : on('4@food', .3) * .8); }); }
  },
});
}
// ================================================================== 479 · three lights at a time. A runway at night, twelve lamps in a row, a frame that covers three
{
const LX = i => (i - 6.5) * .98, LY = 1.5, START = [1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 1], PR_ = [2, 5, 7, 8, 9];
F.QQ479 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 15, ask: 4, feats: ['logic_games', 'brainteasers', 'timed_oa_prep'], music: 'doc*.6', cy: [800, 930, 640], y0: 990,
  cast: { q: ['s4 h:curly/brown t:hoodie/slate l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 14: 'q:sad+hold+look>cam', 15: 'q:flat+hold+look>cam' },
  facts: [['2@12', 'lights', '12 in a row', 'w'], ['3@flip', '1 press', 'flips 3 in a row', 'g'], ['4@all', 'goal', 'all on', 'b']],
  work: [['7@leave', 'light 1 is on: skip switch 1'], ['8@press', 'light 2 off: press at {g|2}'], ['10@press', 'light 5 off: press at {g|5}'], ['11@7', 'then at {g|7}, {g|8}, {g|9}']], answer: ['13@5', '5 presses'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the airfield: grass, the strip, its centre line, a control tower, stars
    s.add(B(40, .3, 16, '#101010', 0, -1.0, -2), B(14, .34, 3.4, '#2a2a2a', 0, -1.0, 0), ...[-1, 1].map(q => B(14, .36, .08, '#8a8a8a', 0, -1.0, q * 1.6)), ...N(9, i => B(.8, .37, .14, '#6a6a6a', -6 + i * 1.5, -1.0, 1.05)), ...N(50, i => { const r = rng('st479' + i); return S(.05, '#888888!', -8 + r() * 16, 2.5 + r() * 8, -9, 0); }), ...N(30, i => { const r = rng('gr479' + i); return B(.05, .25 + r() * .2, .05, '#333333', -8 + r() * 16, -.7, 2.4 + r() * 3); }));
    s.add(G(B(.7, 3.4, .7, '#242424'), R(1.6, .9, 1.2, '#3a3a3a', 0, 3.4, 0, .1), ...[-.45, 0, .45].map(x => B(.3, .4, .05, '#a0a0a0!', x, 3.65, .62)), B(.06, .8, .06, '#777777', 0, 4.3, 0)).at(-5.0, -.8, -5));
    const plane = G(S(.5, '#9a9a9a', 0, 0, 0, 2).sc(3.0, .62, .7), S(.3, '#d0d0d0', 1.25, .06, 0, 1), poly([[-.2, 0], [.6, 0], [-.5, -.9]], .1, '#8a8a8a', 0, -.05, .45), poly([[-.3, 0], [.5, 0], [-.6, .6]], .1, '#8a8a8a', .2, .1, -.3), poly([[-1.6, 0], [-1.0, 0], [-1.6, .9]], .1, '#b8b8b8', 0, .1, 0), ...[-.4, .1, .6].map(x => S(.07, '#ffffff!', x, .06, .36, 0))); plane.scale.setScalar(.8); s.add(plane);
    const lamps = N(12, i => { const x = LX(i + 1), dome = c => { const o = S(.43, c, x, LY, 0, 2); s.add(o); return o; }; s.add(C(.1, .14, 1.8, '#777777', x, -.7, 0, 10), C(.3, .36, .24, '#9a9a9a', x, -.7, 0, 16), C(.3, .24, .22, '#9a9a9a', x, LY - .5, 0, 16), T(.46, .04, '#b0b0b0', x, LY, .1, 24)); return { on: dome('#ffb838!'), done: dome('#9a6414!'), off: dome('#141414') }; });
    const frame = G(...[-1, 1].map(q => R(2.94, .12, .2, '#ffffff!', 0, q * .66 - .06, 0, .05)), ...[-1, 1].map(q => R(.12, 1.44, .2, '#ffffff!', q * 1.42, -.72, 0, .05))); s.add(frame);
    const k0 = opening(s, 'CITADEL', 'Three lights at a time #479', 0, LY + .5, 2.6, .8);
    // every flip: [time, first light]
    const demoA = w(3, 'flip'), demoB = w(4) - .5;
    const press = [w(8, 'press'), w(10, 'press'), w(11, '7'), w(11, '8'), w(11, '9')];
    const flips = [[demoA, 4], [demoB, 4], ...PR_.map((p, i) => [press[i], p])];
    s.my = { press, state: t => { const L = [...START]; for (const [q, p] of flips) for (let j = 0; j < 3; j++) if (t >= q + j * .12) L[p - 1 + j] ^= 1; return L; }, flips };
    // where the frame sits
    const hop = [3, 8, 1, 6, 10, 4, 7].map((p, i) => [w(6, 'loads') - .2 + i * .28, p, .2]);
    const fk = [[w(3, 'switch'), 1, 0], [w(3, '3'), 2, .25], [w(3, 'row'), 3, .25], [w(3, 'press') - .2, 4, .3], ...hop, [w(7, 'first') - .2, 1, .4], [w(8, 'starts') - .2, 2, .45], [w(10, 'press') - .5, 5, .45], [w(11, 'press'), 7, .4], [w(11, '8') - .35, 8, .3], [w(11, '9') - .35, 9, .3]];
    s.my.fp = t => glide(fk, t, 1);
    s.my.shown = t => (t >= w(3, 'switch') && t < w(4) - .1) || (t >= w(6, 'loads') - .2 && t < w(6, 'one')) || (t >= w(7, 'first') && t < w(9) - .1) || (t >= w(10, 'press') - .5 && t < w(12) - .1);
    s.sfx.push(...flips.map(([q]) => ({ n: 'click', t: q, g: .6 })), { n: 'engine', t: w(12, 'now'), g: .25 }, { n: 'ding', t: w(12, 'now') + .2, g: .5 });
    const own = guest(s, 'q', { from: 'left', x: 420, y: 760, h: 200, yaw: .12 });
    const bag = G(R(.62, .5, .22, '#ffb838', 0, -.5, 0, .07), T(.13, .03, '#d8d8d8', 0, .0, 0, 16, {}, PI), ...[-.18, .18].map(x => B(.05, .5, .24, '#303030', x, -.5, 0))); const arm = s.P.q.arms[1].grip; bag.in(arm); bag.position.y = -.05; bag.scale.setScalar(.7);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 1.7, 0], el: 8, h: 21, fov: 26 }, 1.4], [{ t: s.u[4].s - .82 }, { at: [0, 1.3, 0], el: 7, h: 21, fov: 26 }, .9], [{ t: w(14) - .8 }, { at: [0, -.4, 0], az: 3, el: 10, h: 21, fov: 28 }, .9]], .1);
    return t => { own(t); const L = s.my.state(t);
      lamps.forEach((o, i) => { const n = i + 1; const done = (t > w(9, 'Now') && n <= 4) || (t > w(11, '7') + .6 && n <= 6); const allOn = t > w(12, 'now'); const wave = allOn && t > w(12, 'now') + i * .07; o.on.visible = !!L[i] && (!done || wave); o.done.visible = !!L[i] && done && !wave; o.off.visible = !L[i];
        const b = 1 + flips.reduce((a, [q, p]) => { const j = n - p; if (j < 0 || j > 2) return a; const e = (t - q - j * .12) / .3; return a + (e > 0 && e < 1 ? .3 * sin(PI * e) : 0); }, 0); for (const m of [o.on, o.done, o.off]) m.scale.setScalar(b); });
      frame.visible = s.my.shown(t); frame.position.set(LX(s.my.fp(t) + 1), LY, .5);
      const land = eio((t - w(12, 'now')) / 2.4); plane.position.set(lerp(-3.6 + 1.2 * sin(t * .25), 2.6, land), lerp(5.1, 3.0, land), lerp(-4, -3, land)); plane.rotation.z = -.14 * sin(PI * land); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const L = m.state(t), u = P([.5, LY, 0])[0] - P([-.5, LY, 0])[0], X_ = i => P([LX(i), LY, 0])[0], Y = y => P([0, y, .4])[1];
    let focus = [];
    if (past(7) && !past(8)) focus = [1];
    if (past(8) && !past(9)) focus = past('8@press') ? [2, 3, 4] : [2];
    if (past(9) && !past(10)) focus = past('9@Now') ? [] : [2, 3, 4].filter((n, j) => past('9@' + n));
    if (past(10) && !past(11)) focus = past('10@7') ? [7] : past('10@6') ? [5, 6] : past('10@5') ? [5] : [];
    if (past(12) && past('12@last') && !past(13)) focus = [11, 12];
    N(12, i => { const n = i + 1, a = cl((t - at('2@12') + .3 - i * .06) / .2), f = focus.includes(n); if (!past('2@12+-.3')) return; const x = X_(n), y = Y(-.3) + 16; g.save(); g.globalAlpha *= a; g.beginPath(); g.arc(x, y, 38, 0, TAU); g.fillStyle = f ? AM : BG; g.fill(); g.restore(); mono(g, String(n), x, y, 48, f ? BG : focus.length ? '#8fcfa8' : WH, 'center', a); });
    // on and off, under their own words
    if (past('2@on') && !past(3)) N(12, i => { const want = past('2@off') ? 0 : 1; if (START[i] !== want) return; const x = X_(i + 1); k.pts([[x - 22, Y(LY + 1.2)], [x, Y(LY + 1.2) + 28], [x + 22, Y(LY + 1.2)]], want ? 'g' : 'w', 9); });
    if (past('2@on') && !past(3)) k.tag(past('2@off') ? 'off' : 'on', [540, Y(LY + 2.4)], past('2@off') ? 'w' : 'g', { z: 70, k: 1 });
    // a number for each press, where its switch starts
    const made = m.press.map((q, i) => [q, PR_[i]]).filter(([q]) => t >= q);
    made.forEach(([q, p], i) => { const all = past('13@5'); k.tag('#' + (i + 1), [X_(p), Y(-.3) + 82], 'g', { z: all ? 44 : 36, k: cl((t - q) / .3) }); });
    // the count, high up
    if (past(8) && !past(14) && t < s.wt(14) - .8) { const n = made.length; k.tag('presses: ' + n, [540, Y(4.6)], past('13@5') ? 'g' : 'w', { z: 66, k: on(8, .3) }); }
    // words over the frame
    const over = (txt, col, q) => { const x = Math.max(325, Math.min(755, X_(m.fp(t) + 1))); k.tag(txt, [x, Y(LY + 1.55)], col, { z: 50, k: q }); };
    if (past('3@3') && !past('3@press')) over('1 switch: 3 lights', 'w', on('3@3', .3));
    if (past('3@flip') && !past(4)) over('all 3 flip', 'g', on('3@flip', .3));
    if (past('6@loads') && !past('6@one')) over('this one? this one?', 'w', 1);
    if (past('6@one') && !past(7)) k.tag('only 1 way', [540, Y(LY + 1.8)], 'g', { z: 64, k: on('6@one', .3) });
    if (past('7@1') && !past('7@leave')) over(past('7@already') ? '1 is already on' : 'only switch for 1', 'w', on('7@1', .3));
    if (past('7@leave') && !past(8)) { over('leave it', 'g', on('7@leave', .3)); k.cross(X_(2), Y(LY), 80, 'r', on('7@leave', .35), 16); }
    if (past('8@starts') && !past('8@press')) over('switch at 2', 'g', on('8@starts', .3));
    if (past('8@press') && !past(9)) over('press!', 'g', 1);
    if (past('9@Now') && !past(10)) [1, 2, 3, 4].forEach(n => k.tick(X_(n), Y(LY + 1.25), 24, 'n', on('9@Now', .3)));
    if (past('10@press') && !past('10@fixes')) over('press at 5', 'g', 1);
    if (past('10@fixes') && !past('10@breaks')) [5, 6].filter(n => n === 5 || past('10@6')).forEach(n => k.tick(X_(n), Y(LY + 1.25), 28, 'n', 1));
    if (past('10@breaks') && !past(11)) { k.cross(X_(7), Y(LY + 1.3), 30, 'r', on('10@breaks', .3)); k.tag('7 broke', [X_(7), Y(LY + 2.05)], 'w', { z: 52, k: on('10@breaks', .3) }); }
    if (past('11@press') && !past(12)) over('press at ' + Math.round(m.fp(t)), 'g', 1);
    if (past('12@choice') && !past('12@now')) k.tag('no choice, ever', [540, Y(LY + 1.8)], 'w', { z: 58, k: on('12@choice', .3) });
    if (past('12@now') && !past('12@last')) k.tag('all on!', [540, Y(LY + 1.8)], 'g', { z: 84, k: on('12@now', .3) });
    if (past('12@last') && !past(13)) { k.tag('no switch starts here', [760, Y(LY + 1.8)], 'w', { z: 46, k: on('12@last', .3) }); if (past('12@hadn')) [11, 12].forEach(n => { g.beginPath(); g.arc(X_(n), Y(LY), u * .4, 0, TAU); g.fillStyle = BG; if ((t - at('12@hadn')) < 1.1) { g.fill(); k.cross(X_(n), Y(LY), 26, 'w', 1, 8); } }); }
  },
});
}
// ================================================================== 83 · vacuum on the table. A four by four table of arrows seen from above
{
const TS = 1.5, TX = c => (c - 1.5) * TS, TZ = r => (r - 1.5) * TS, GRID = ['RDLR', 'LURD', 'DLUL', 'RRUL'], ROT = { R: 0, U: PI / 2, L: PI, D: -PI / 2 };
F.QQ83 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 86 }, n: 15, ask: 4, feats: ['logic_games', 'quant_puzzles', 'interview_questions'], music: 'quirky*.5', cy: [820, 930, 610], y0: 990,
  cast: { v: ['s2 h:bun/brown t:apron/orange l:navy f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'point', talk: 'point' }] }, acts: { 14: 'v:smug+point+look>cam', 15: 'v:smile+point+look>cam' },
  facts: [['2@arrow', 'it goes', 'where the arrow says', 'w'], ['3@corner', 'start', 'top left', 'g'], ['3@charger', 'charger', 'bottom right', 'b']],
  work: [['7@1', 'stuck on 3 tiles: change {g|1}'], ['8@nothing', 'nothing points in: change {g|1}'], ['9@2', 'so at least {g|2} changes'], ['12@there', '2 changes: it gets there']], answer: ['13@2', '2 arrows'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the table and its legs, a floor under it
    s.add(B(20, .3, 20, '#0c0c0c', 0, -4, 0), R(6.6, .4, 6.6, '#5a5a5a', 0, -.5, 0, .15), ...[-1, 1].flatMap(a => [-1, 1].map(b => B(.35, 3.5, .35, '#3a3a3a', a * 2.8, -4, b * 2.8))));
    const tiles = N(16, i => { const r = Math.floor(i / 4), c = i % 4, mk = col => { const o = R(TS - .1, .1, TS - .1, col, TX(c), -.1, TZ(r), .04); s.add(o); return o; }; return { plain: mk('#2c2c2c'), hot: mk('#7a4a08'), lit: mk('#8a8a8a') }; });
    const arrow = col => { const o = G(poly([[-.5, -.11], [.05, -.11], [.05, -.33], [.52, 0], [.05, .33], [.05, .11], [-.5, .11]], .06, col)); o.children[0].rotation.x = -PI / 2; return o; };
    const arrows = N(15, i => { const r = Math.floor(i / 4), c = i % 4, a = arrow('#d8d8d8!'), h = arrow('#ffd060!'), g_ = G(a, h); g_.position.set(TX(c), .05, TZ(r)); s.add(g_); return { g: g_, a, h, r, c }; });
    // the charger: a dock with a post
    const dock = G(R(1.0, .14, 1.0, '#c8861c', 0, 0, 0, .06), R(1.0, .55, .2, '#c8861c', 0, 0, .45, .05), poly([[-.05, .3], [.2, .3], [.03, .06], [.18, .06], [-.14, -.3], [-.03, -.04], [-.18, -.04]], .05, '#101010', 0, .2, 0).rx(-PI / 2)); dock.position.set(TX(3), 0, TZ(3)); s.add(dock);
    const bot = G(C(.52, .55, .28, '#b8b8b8', 0, 0, 0, 36), C(.36, .36, .06, '#3a3a3a', 0, .28, 0, 32), C(.1, .1, .08, '#ffb838!', 0, .32, -.02, 16), T(.53, .04, '#ffffff', 0, .14, 0, 36).rx(PI / 2), ...[-.16, .16].map(x => S(.07, '#ffffff!', x, .34, .2, 1))); s.add(bot);
    const crumbs = G(...[[0, 0, .11], [.24, .12, .07], [-.18, .17, .06], [.06, -.2, .05]].map(([x, z, r]) => S(r, '#ffb838', x, r * .5, z, 0))); crumbs.position.set(TX(1) - .1, .05, TZ(2) + .45); s.add(crumbs);
    const k0 = opening(s, 'TWO SIGMA', 'Vacuum on the table #83', 0, 2.2, 3.2, .8);
    // the robot's moves: [leave, to row, to col, seconds]
    const mv = [], go = (q, r, c, d = .45) => mv.push([q, r, c, d]);
    go(w(6, 'Right'), 0, 1); go(w(6, 'down'), 1, 1); go(w(6, 'up'), 0, 1); const loop = w(6, 'stuck'); N(5, i => go(loop + i * .5, i % 2 ? 0 : 1, 1, .42));
    const home = w(10) - .1; go(Math.max(loop + 2.6, home - .5), 0, 1, .3); go(home, 0, 0, .55);
    const a1 = w(11, 'take'), a2 = w(11, 'down'); go(a1 - .5, 0, 1, .4); go(a1, 1, 1, .4); go(a1 + .45, 1, 2, .4); go(w(11, 'edge') - .15, 1, 3, .4); go(a2, 2, 3, .45);
    const back_ = w(11, 'change'); go(w(12) - .95, 1, 3, .16); go(w(12) - .78, 1, 2, .16); go(w(12) - .61, 1, 1, .16); go(w(12) - .44, 0, 1, .16); go(w(12) - .27, 0, 0, .2);
    const R2 = [w(12, 'Right'), w(12, 'down'), w(12, 'right#2'), w(12, 'right#3'), w(12, 'down#2'), w(12, 'down#3')]; [[0, 1], [1, 1], [1, 2], [1, 3], [2, 3], [3, 3]].forEach(([r, c], i) => go(R2[i] - .08, r, c, .32));
    const c1 = w(10, 'right'), c2 = w(11, 'down#2') - .15;
    s.my = { at: t => { let r = 0, c = 0; for (const [q, tr, tc, d] of mv) { if (t < q) break; const e = eio((t - q) / d); r = lerp(r, tr, e); c = lerp(c, tc, e); } return [r, c]; }, c1, c2, R2 };
    s.sfx.push(...[w(6, 'Right'), w(6, 'down'), w(6, 'up'), ...R2].map(q => ({ n: 'slide', t: q, g: .3 })), { n: 'click', t: c1, g: .6 }, { n: 'click', t: c2, g: .6 }, { n: 'ding', t: R2[5] + .35, g: .6 }, { n: 'wrong', t: loop + 1.2, g: .3 });
    const own = guest(s, 'v', { from: 'left', x: 190, y: 760, h: 185, yaw: .55 });
    s.my.hot = t => { const k_ = (a, b) => t >= a && t < b; if (k_(w(3, 'starts'), w(3, 'charger'))) return [0]; if (k_(w(3, 'charger'), w(4))) return [15];
      if (k_(w(6, 'stuck'), w(7))) return [1, 5]; if (k_(w(7), w(8))) return [0, 1, 5];
      if (k_(w(8), w(9))) return t > w(8, 'nothing') ? [15] : t > w(8, 'up') ? [14] : t > w(8, 'left') - .4 ? [11] : [11, 14];
      if (k_(w(9), w(9, 'not'))) return [11, 14]; if (k_(w(9, 'not'), w(10))) return t > w(9, '2') ? [0, 1, 5, 11, 14] : [0, 1, 5];
      if (k_(w(10, 'Change'), w(11))) return [5]; if (k_(w(11, 'change'), w(12))) return [11]; if (t >= R2[5] + .3) return [15]; return []; };
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], el: 52, h: 14.4, fov: 28 }, 1.4], [{ t: s.u[4].s - .82 }, { at: [0, 0, 0], el: 53, h: 16.8, fov: 28 }, .9], [{ t: w(14) - .8 }, { at: [-.4, 0, .2], az: -5, el: 50, h: 16.2, fov: 30 }, .9]], .08);
    return t => { own(t); const H = s.my.hot(t);
      tiles.forEach((o, i) => { const h = H.includes(i), two = t >= w(9, '2') && t < w(10) && (i === 11 || i === 14); o.hot.visible = h && !two; o.lit.visible = h && two; o.plain.visible = !h; });
      arrows.forEach((o, i) => { let a = ROT[GRID[o.r][o.c]]; if (i === 5) a = lerp(a, 0, eio((t - c1) / .45)); if (i === 11) a = lerp(ROT.L, ROT.L + PI / 2, eio((t - c2) / .45)); o.g.rotation.y = a; const h = H.includes(i) || (i === 5 && t > c1) || (i === 11 && t > c2 + .1); o.h.visible = h; o.a.visible = !h; const q = (t - w(2, 'arrow') - (o.r + o.c) * .09) / .35; o.g.scale.setScalar(q > 0 && q < 1 ? 1 + .4 * sin(PI * q) : 1); });
      const [r, c] = s.my.at(t); bot.position.set(TX(c), .06, TZ(r)); const nudge = (t - w(2, 'goes')) / .7; if (nudge > 0 && nudge < 1) bot.position.x += .45 * sin(PI * nudge);
      const q3 = (t - w(3, 'starts')) / .5; bot.scale.setScalar(q3 > 0 && q3 < 1 ? 1 + .25 * sin(PI * q3) : 1); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const T3 = (r, c, y = .1) => P([TX(c), y, TZ(r)]), below = (txt, col, q) => k.tag(txt, P([0, 0, TZ(3) + 1.25]), col, { z: 50, k: q });
    const beside = (txt, r, c, col, dx, dy, q) => { const p = T3(r, c); k.tag(txt, [p[0] + dx, p[1] + dy], col, { z: 46, k: q }); };
    if (past('3@starts') && !past('3@charger')) below('starts: top left', 'g', on('3@starts', .3));
    if (past('3@charger') && !past(4)) below('charger: bottom right', 'g', on('3@charger', .3));
    if (past(6) && !past(7)) { const said = ['Right', 'down', 'up'].filter(x => past('6@' + x)).join(', ').toLowerCase(); if (said) below(past('6@stuck') ? 'round and round' : said, past('6@stuck') ? 'g' : 'w', 1); }
    if (past('7@first') && !past(8)) below(past('7@change') ? 'change at least 1' : 'only ever these 3', 'g', on('7@first', .3));
    if (past('8@2') && !past(9)) below(past('8@nothing') ? 'nothing points in' : past('8@up') ? 'this one: up' : past('8@left') ? 'this one: left' : '2 tiles next to it', past('8@nothing') ? 'g' : 'w', on('8@2', .3));
    if (past('8@nothing') && !past(9)) { const a = T3(2, 3), b = T3(3, 3), c = T3(3, 2); k.cross((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 30, 'r', on('8@nothing', .3)); k.cross((c[0] + b[0]) / 2, (c[1] + b[1]) / 2, 30, 'r', on('8@nothing', .3)); }
    if (past(9) && !past(10)) below(past('9@2') ? 'at least 2' : past('9@not') ? '1 here... 1 there' : 'change one of these', 'g', on(9, .3));
    if (past('10@see') && !past(11)) below(past('10@Change') ? 'change 1: up to right' : 'is 2 enough?', 'g', on('10@see', .3));
    if (past('11@change') && !past(12)) below('change 2: left to down', 'g', on('11@change', .3));
    if (past('12@Right') && !past(14)) { const words = ['right', 'down', 'right', 'right', 'down', 'down'].filter((x, i) => t >= m.R2[i] - .05); if (!past('12@there')) below(words.join(' '), 'w', 1); else below('charged!', 'g', on('12@there', .3)); }
    // the way it has gone
    const trail = (cells, col) => { if (cells.length > 1) k.pts(cells.map(([r, c]) => T3(r, c, .08)), col, 9, { a: .9, dash: [20, 18] }); };
    if (past('12@Right') && !past(14)) trail([[0, 0], ...[[0, 1], [1, 1], [1, 2], [1, 3], [2, 3], [3, 3]].filter((x, i) => t >= m.R2[i] + .2)], 'g');
  },
  over(k) { if (k.past(14)) { const p = k.P([1.5 * -.5 - .1, .1, 1.5 * .5 + .45]); k.pts(arcPts(p[0], p[1], 58, 0, TAU), 'g', 8, { a: k.on(14, .3) }); } },
});
}
// ================================================================== 121 · sixteen doors and one lie. A wall of doors, then three overlapping circles
{
const DX = i => (i % 4 - 1.5) * 1.2 - .35, DY = i => 3.15 - Math.floor(i / 4) * 1.34, CY = 1.2;
const CIR = [[-1.12, 1.75], [1.12, 1.75], [0, -.15]], RC = 2.05;
// 0 in all three, 1 top two, 2 left and bottom, 3 right and bottom. 4 5 6: one circle each
const CK = .84, W_ = (x, y) => [x * CK, (y - .8) * CK + 1.2, 0];
const AT = [[0, 1.05], [0, 2.5], [-1.15, .45], [1.15, .45], [-2.2, 2.3], [2.2, 2.3], [0, -1.35]], IN = [[0, 1, 2, 4], [0, 1, 3, 5], [0, 2, 3, 6]], TRUE = [1, 0, 1, 0, 1, 0, 1];
F.QQ121 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 90 }, n: 15, ask: 4, feats: ['brainteasers', 'logic_games', 'interview_questions'], music: 'heist*.5', cy: [820, 940, 645], y0: 990,
  cast: { g: ['s5 h:buzz/dark t:shirt/slate l:navy f:black hat:police/navy nomark', 0, 0, 0, { to: 'cam', arm: 'rest', talk: 'talk' }] }, acts: { 2: 'g:neutral+rest', 14: 'g:nerv+shrug+look>cam', 15: 'g:smile+rest+look>cam' },
  facts: [['2@16', 'doors', '16, 1 way out', 'w'], ['2@yes', 'guard says', 'yes or no', 'b'], ['3@once', 'he may', 'lie once', 'g']],
  work: [['6@4', 'no lies: {b|4} questions'], ['7@12', 'each asked 3 times: {r|12}'], ['9@3', '{g|3} more: one per circle'], ['12@6', '6 questions: not enough']], answer: ['13@7', '7 questions'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(16, .3, 9, '#161616', 0, -4.0, 0), B(16, 13, .2, '#0a0a0a', 0, -4, -1.6), ...N(9, i => B(.05, 13, .05, '#222222', -6.4 + i * 1.6, -4, -1.45)));
    const doors = N(16, i => { const x = DX(i), y = DY(i), frame = R(1.08, 1.24, .2, '#8a8a8a', x, y - .62, -.15, .04), mk = c => { const o = G(R(.9, 1.1, .16, c, 0, -.55, 0, .03), S(.07, '#e8e8e8', .28, -.05, .12, 1)); o.position.set(x, y - .02, 0); s.add(o); return o; }; s.add(frame); return { frame, open: mk('#4a4a4a'), shut: mk('#101010'), exit: mk('#c8861c') }; });
    const k0 = opening(s, 'D. E. SHAW', 'Sixteen doors and one lie #121', 0, CY, 2.4, .8);
    const half = [w(6, '16'), w(6, '8'), w(6, '4#2'), w(6, '2'), w(6, '1')];
    s.my = { half, away: w(8) - .5 };
    s.sfx.push(...half.slice(1).map(q => ({ n: 'slide', t: q, g: .4 })), { n: 'wrong', t: w(7, 'better'), g: .35 }, { n: 'swish', t: s.my.away, g: .4 }, { n: 'wrong', t: w(10, 'lie'), g: .3 }, ...['11@all', '11@2', '11@only'].map(q => ({ n: 'pop', t: s.wt(11, q.slice(3)), g: .5 })), { n: 'ding', t: w(12, 'flip') + .3, g: .5 });
    const G_ = s.P.g.root; s.my.quip = s.u[13].s - .55; s.labA = t => 1 - cl((t - s.my.quip) / .3); s.sfx.push({ n: 'swish', t: s.my.quip, g: .4 });
    const lan = G(rod([-.13, .12, .17], [0, -.22, .2], .018, '#ffb838!'), rod([.13, .12, .17], [0, -.22, .2], .018, '#ffb838!'), B(.16, .2, .03, '#ffffff!', 0, -.42, .21)); s.P.g.neck.add(lan);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, CY, 0], el: 0, h: 14.6, fov: 26 }, 1.4], [{ t: s.u[4].s - .82 }, { at: [0, CY, 0], h: 14.6, fov: 26 }, .9], [{ t: w(6) - .9 }, { at: [0, CY + .3, 0], h: 16.7, fov: 26 }, .9]], .1);
    // the guard stands by the doors, walks off when the working starts, and walks back for his line
    return t => { const out = eio((t - (w(6) - .5)) / .7), inn = eio((t - s.my.quip) / .6); G_.visible = t < w(6) + .2 || t >= s.my.quip;
      G_.visible = G_.visible && t > 1.9; if (t < s.my.quip) place(s, t, G_, { x: lerp(958, 1320, out), y: s.cy(t) + 175, h: 205, yaw: -.25, near: .8 }); else place(s, t, G_, { x: lerp(1320, 590, inn), y: 610, h: 250, yaw: -.12 });
      const moved = eio((t - s.my.away) / .7);
      doors.forEach((o, i) => { const n = half.filter((q, j) => j > 0 && t >= q).length; const keep = [() => true, i => i < 8, i => i < 8 && i % 4 < 2, i => i < 4 && i % 4 < 2, i => i === 1][n](i); const sel = n === 4 && keep; const born = t < 2.2 || t > w(2, '16') - .3 + i * .05 || t < w(2, '16') - .6;
        const vis = t < s.my.away + .75; o.frame.visible = vis; o.exit.visible = vis && sel; o.open.visible = vis && born && keep && !sel; o.shut.visible = vis && !o.open.visible && !o.exit.visible; const dy = 11 * moved; for (const m of [o.open, o.shut, o.exit]) m.position.y = DY(i) - .02 + dy; o.frame.position.y = DY(i) - .62 + dy; }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, CY, 0])[0] - P([-.5, CY, 0])[0];
    if (t < m.away + .4) {
      const a = 1 - cl((t - m.away) / .3); g.save(); g.globalAlpha *= a;
      N(16, i => { if (!past('2@16+-.3') || past(7)) return; const p = P([DX(i), DY(i) + .25, .2]); const n = m.half.filter((q, j) => j > 0 && t >= q).length; const keep = [() => true, i => i < 8, i => i < 8 && i % 4 < 2, i => i < 4 && i % 4 < 2, i => i === 1][n](i); mono(g, String(i + 1), p[0], p[1], 46, keep ? WH : G2, 'center', keep ? cl((t - at('2@16') - i * .04) / .2) : .5); });
      const say_ = (txt, col, q) => k.tag(txt, [885, 440], col, { z: 52, k: q });
      if (past('2@yes') && !past(3)) say_(past('2@no') ? 'yes / no' : 'yes', 'w', on('2@yes', .3));
      if (past('3@once') && !past(4)) say_('one lie', 'g', on('3@once', .3));
      if (past('3@tell') && !past(4)) say_('which one?', 'g', on('3@tell', .3));
      const bar = (txt, col, q) => k.tag(txt, [540, 338], col, { z: 54, k: q });
      if (past(6) && !past(7)) { const n = m.half.filter((q, j) => j > 0 && t >= q).length; bar(past('6@16') ? [16, 8, 4, 2, 1].slice(0, n + 1).join('  ') : 'no lies', 'g', on(6, .3)); }
      g.restore();
    }
    // asking everything three times
    if (past(7) && !past(8)) { const a = 1 - cl((t - at(8) + .4) / .3); g.save(); g.globalAlpha *= a; const c = P([0, CY, .4]); k.S.panel(g, c[0] - 370, c[1] - 260, 740, 520, 'board');
      N(4, i => N(3, j => { const q = cl((t - at('7@3') - j * .18 - i * .05) / .25); if (q <= 0) return; const x = c[0] - 270 + i * 180, y = c[1] - 100 + j * 100; k.disc('?', x, y, 40, '#9fdcb8', { k: q }); })); N(4, i => mono(g, 'Q' + (i + 1), c[0] - 270 + i * 180, c[1] - 185, 44, WH));
      if (past('7@12')) mono(g, '12 questions', c[0], c[1] + 205, 62, AM); if (past('7@better')) k.cross(c[0], c[1], 210, 'r', on('7@better', .35), 20); g.restore(); }
    // the circles
    const show = past(8) && !(past('12@6') && !past(13)); if (show) {
      const C_ = i => P(W_(...CIR[i])), pos = i => P(W_(...AT[i]));
      // which answer is the lie right now
      let lie = -1; if (past('10@lie')) lie = 2; if (past(11)) lie = past('11@only') ? 4 : past('11@2') ? 2 : past('11@all') ? 0 : -1; if (past('12@flip')) lie = -1;
      const val = i => TRUE[i] ^ (i === lie ? 1 : 0), ok = c => val(IN[c][3]) === ((IN[c].slice(0, 3).reduce((a, i) => a + val(i), 0) % 2) ? 0 : 1);
      let focus = -1; if (past('9@One') && !past('9@Should')) focus = Math.min(2, Math.floor((t - at('9@One')) / .4)); if (past('9@Should') && !past(10)) focus = 0;
      const judged = past('10@all') && !past(13);
      [0, 1, 2].forEach(c => { const q = cl((t - at(8) - .1 - c * .25) / .5); if (q <= 0) return; const p = C_(c), bad = judged && !ok(c), col = bad ? AM : focus === c ? WH : focus >= 0 ? '#1d5c3d' : G1; if (bad) { g.beginPath(); g.arc(p[0], p[1], u * CK * RC, 0, TAU); g.fillStyle = 'rgba(255,190,70,.13)'; g.fill(); } if (focus === c) { g.beginPath(); g.arc(p[0], p[1], u * CK * RC, 0, TAU); g.fillStyle = 'rgba(230,255,240,.13)'; g.fill(); } k.pts(arcPts(p[0], p[1], u * CK * RC, 0, TAU * eo(q)), col, bad || focus === c ? 13 : 7); });
      // the tick or cross for each circle, outside it
      if (judged) [0, 1, 2].forEach(c => { const p = P(W_(...[[-3.0, 3.4], [3.0, 3.4], [2.4, -1.7]][c])); const x = Math.max(70, Math.min(1010, p[0])); if (ok(c)) k.tick(x, p[1], 34, 'n', 1); else k.cross(x, p[1], 30, 'r', 1); });
      N(7, i => { const born = i < 4 ? cl((t - at('8@4') - i * .25) / .5) : cl((t - at('9@3') - (i - 4) * .25) / .5); if (born <= 0) return; const to = pos(i), from = [to[0], i < 4 ? to[1] - 420 : to[1] + 120]; const e = eo(born), x = lerp(from[0], to[0], e), y = lerp(from[1], to[1], e); const dim = focus >= 0 && !IN[focus].includes(i); const isLie = i === lie; const flipQ = (t - (i === 2 && !past(11) ? at('10@lie') : past('11@only') ? at('11@only') : past('11@2') ? at('11@2') : at('11@all'))) / .35; const sq = isLie && flipQ > 0 && flipQ < 1 ? Math.abs(cos(PI * flipQ)) : 1;
        g.save(); g.globalAlpha *= dim ? .25 : 1; g.translate(x, y); g.scale(Math.max(.05, sq), 1); if (i >= 4) { k.pts([[-44, -44], [44, -44], [44, 44], [-44, 44]], isLie ? AM : WH, 7, { close: 1, fill: isLie ? AM : BG }); mono(g, val(i) ? 'Y' : 'N', 0, 0, 54, isLie ? BG : WH); } else { k.disc(val(i) ? 'Y' : 'N', 0, 0, 50, isLie ? AM : '#9fdcb8', {}); } g.restore(); });
      const top = (txt, col, q) => k.tag(txt, [540, 338], col, { z: 48, k: q });
      if (past('8@4') && !past('8@Each')) top('your 4 answers', 'w', on('8@4', .3)); if (past('8@Each') && !past(9)) top('each circle holds 3', 'g', on('8@Each', .3));
      if (past('9@3') && !past('9@Should')) top('3 new questions', 'g', on('9@3', .3)); if (past('9@Should') && !past(10)) top(past('9@even') ? '2 yeses: even, so Y' : 'even number of yeses?', 'g', on('9@Should', .3));
      if (past('10@truth') && !past('10@lie')) top('truth: all 3 match', 'w', on('10@truth', .3)); if (past('10@lie') && !past(11)) top('a lie: some don\'t', 'g', on('10@lie', .3));
      if (past('11@which') && !past('11@all')) top('which ones are wrong?', 'w', on('11@which', .3)); if (past('11@all') && !past('11@2')) top('all 3 wrong: middle one', 'g', 1); if (past('11@2') && !past('11@only')) top('these 2 wrong: this one', 'g', 1); if (past('11@only') && !past(12)) top('only 1 wrong: this one', 'g', 1);
      if (past(12) && !past('12@flip')) top('found the lie', 'g', 1); if (past('12@flip') && !past('12@6')) top('flip it back', 'g', 1);
      if (past(13)) top('4 + 3 = 7', 'g', on(13, .3));
    }
    if (past('12@6') && !past(13)) { const c = P([0, CY, 0]); k.S.panel(g, c[0] - 420, c[1] - 220, 840, 440, 'board'); [['16 ways out', WH, '12@6'], ['× 7 ways to lie (or not)', WH, '12@too'], ['= 112 stories', AM, '12@different'], ['6 yes/nos tell apart 64', AM, '12@lied']].forEach(([txt, col, q], i) => mono(g, txt, c[0], c[1] - 140 + i * 95, 52, col, 'center', on(q, .25))); }
  },
});
}
export default F;
