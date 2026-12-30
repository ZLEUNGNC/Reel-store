// NB09: firms as flatmates. A cut-away doll's house: four floors, two rooms a floor, one firm per room; BlackRock owns the lot.
import { PR, G, B, R, C, S, T, Q, D, poly, sign, texq, block, rod, shade, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const CX = 1.65, RW = 3.2, FH = 2.45, FL = [.12, .12 + FH, .12 + 2 * FH, .12 + 3 * FH];
const ROOMS = { kit: [-CX, FL[0]], liv: [CX, FL[0]], js: [-CX, FL[1]], ms: [CX, FL[1]], opt: [-CX, FL[2]], hrt: [CX, FL[2]], gs: [-CX, FL[3]], ts: [CX, FL[3]] };
const D_ = {};
D_.NB09 = {
  mood: 'dusk', look: { key: [1.45, 1.16, .92], sky: [.56, .52, .70], ground: [.40, .30, .28], bloom: .3 },
  title: 'IF FIRMS WERE YOUR\n*FLATMATES*', music: 'quirky*.9',
  end: { mode: 'firms', who: 'you,js', arm: ['shrug', 'cross'], x: ['worry', 'smug'] }, stk: { firm: 'Optiver' },
  cast: {
    you: ['s2 h:mop/brown t:hoodie/grey l:navy f:white', 2.1, .05, -8, { y: FL[0] + .02, base: 'sit', seat: .5, x: 'tired' }],
    cit: ['s4 h:slick/black t:vest/navy/white l:char lan:navy/CITADEL', -.6, .2, -18, { y: FL[0], x: 'focus' }],
    js: ['s1 h:curtain/sand t:sweater/forest l:tan g lan:royal/JANE_STREET', -2.65, .1, 14, { y: FL[1], x: 'smug', arm: 'cross' }],
    ms: ['s8 h:bob/black t:suit/navy/white l:navy g lash lan:navy/MORGAN_STANLEY', 2.85, .15, -16, { y: FL[1], x: 'smile' }],
    opt: ['s3 h:buzz/brown t:hoodie/orange l:char hat:cap/black/OPTIVER', -2.55, -.05, 12, { y: FL[2], x: 'focus' }],
    br: ['s5 h:side/grey t:suit/char/white l:char w:1.15 mo:grey lan:black/BLACKROCK', 0, 2.15, 0, { x: 'smug' }],
  },
  set(s) {
    s.add(PR.floor(30, 22, '#6d6a74'), B(30, .02, 1.6, '#8e8a92', 0, 0, 2.2));
    // the house: shell, floors, walls
    const wallC = { kit: '#8fb8a8', liv: '#d9a066', js: '#7aa06a', ms: '#c99aa8', opt: '#e0a25a', hrt: '#8a96c8', gs: '#b7a9d6', ts: '#6fa6b8' };
    for (const [k, [x, y]] of Object.entries(ROOMS)) s.add(B(RW, 2.34, .1, wallC[k], x, y, -.85), B(RW, .02, 1.7, k === 'kit' ? '#cfc6b4' : '#a5744a', x, y, 0));
    s.add(...[0, 1, 2, 3, 4].map(i => B(2 * RW + .3, .14, 1.85, '#f4ead8', 0, i * FH - .02, 0)), ...[-RW - .1, 0, RW + .1].map(x => B(.12, 4 * FH + .1, 1.8, '#f4ead8', x, 0, -.02)));
    // roof with BlackRock's name across the gable
    const RY = 4 * FH + .12;
    s.add(poly([[-3.65, 0], [3.65, 0], [0, 1.75]], 1.7, '#8e3b30', 0, RY, -.1), B(.5, 1.0, .5, '#7a3428', 2.1, RY + .55, -.3), sign('BLACKROCK', 3.0, .52, { bg: '#111111', c: '#ffffff', d: .06 }, 0, RY + .46, .8));
    const plate = (tx, k, c, w = 1.7) => { const [x, y] = ROOMS[k]; const q = sign(tx, w, .34, { bg: c, c: '#ffffff', font: 'InterX', d: .03 }, x, y + 2.08, -.77); s.add(q); return q; };
    plate('CITADEL', 'kit', '#0b1f3a'); plate('JANE STREET', 'js', '#14321f', 1.9); plate('MORGAN STANLEY', 'ms', '#0a2a5c', 2.1); plate('OPTIVER', 'opt', '#1c1c24'); plate('HUDSON RIVER TRADING', 'hrt', '#1d1f3a', 2.3); plate('GOLDMAN SACHS', 'gs', '#1f4a7a', 2.0); plate('TWO SIGMA', 'ts', '#123a46');
    const at = (k, o, dx = 0, dy = 0, z = 0) => { const [x, y] = ROOMS[k]; o.position.set(x + dx, y + dy, z); s.add(o); return o; };
    const T0 = {}; const W = (n, w) => s.wt(n, w);
    T0.fridge = W(4, 'Labelled'); T0.yours = W(4, 'yours'); T0.game = W(3, 'game'); T0.all = W(3, 'all'); T0.gs = W(2, 'Never'); T0.loud = W(2, 'loudest'); T0.notes = W(6, 'Leaves'); T0.font = W(6, 'font'); T0.split = W(7, 'Splits'); T0.two = W(7, 'two'); T0.wifi = W(8, 'faster'); T0.seen = W(8, 'Nobody'); T0.model = W(9, 'model'); T0.right = W(9, 'right'); T0.own = W(5, 'Owns'); T0.now = W(10, 'now'); T0.diff = W(11, 'same'); T0.pick = W(11, 'pick'); T0.oa = W(11, 'its'); T0.su = W(11, 'SimplyTK');

    // ---- kitchen: the fridge, every item labelled
    const fr = G(B(1.5, 2.0, .12, '#e8ebf0', 0, 0, -.28), B(.08, 2.0, .5, '#e8ebf0', -.75, 0, 0), B(.08, 2.0, .5, '#e8ebf0', .75, 0, 0), B(1.56, .1, .52, '#c9ced8', 0, 1.95, 0), B(1.56, .14, .52, '#c9ced8', 0, 0, 0), ...[.66, 1.3].map(y => B(1.42, .05, .46, '#b9d3e6', 0, y, 0)), B(.14, 1.9, .9, '#dfe3ea', -.95, .03, .2).ry(-.5));
    const item = (x, y, c, h, w = .24) => G(R(w, h, .2, c, 0, 0, 0, .05), R(w * .5, .06, .1, shade(c, .8), 0, h, 0, .02)).at(x, y, .02);
    const items = [[-.52, .71, '#f4f1ec', .46], [-.17, .71, '#e3a12e', .28], [.18, .71, '#b5283a', .36], [.52, .14, '#7cc4a4', .24], [-.52, 1.35, '#e2702d', .38], [-.17, 1.35, '#9cc13a', .26], [.18, 1.35, '#a892d8', .34], [.52, .71, '#ff8fc0', .3]];
    items.forEach(([x, y, c, h]) => fr.add(item(x, y, c, h)));
    const tags = items.map(([x, y], i) => { const q = sign('CITADEL', .31, .11, { bg: i === 7 ? '#ffd23f' : '#fffdf7', c: '#0b1f3a', d: .008, res: 700 }, x, y + .13, .135); fr.add(q); return q; });
    const yours = sign('YOURS', .34, .13, { bg: '#ffd23f', c: '#1b1626', font: 'Marker', d: .008, res: 700 }, .52, .84, .13); fr.add(yours);
    at('kit', fr, -.45, .02, -.45);
    at('kit', G(B(.95, .8, .5, '#c8a57a'), B(1.0, .05, .55, '#f4f1ec', 0, .8, 0), PR.mug(-.2, .85, 0, { c: '#24346b' })), 1.0, 0, -.55);
    const gun = G(R(.2, .12, .1, '#e3a12e', 0, 0, 0, .03), B(.06, .12, .06, '#1e1e26', -.04, -.11, 0)); s.prop('gun', gun, [0, 0, .09, 0, 0, 0]); gun.position.set(0, -9, 0); s.P.cit.ev.hold.push({ t: -9, v: 'gun', h: 'R' }); s.P.cit.ev.arm[0].v = 'hold';

    // ---- living room: you on the sofa
    at('liv', PR.sofa(0, 0, { c: '#4d6aa8' }), .45, 0, -.3);
    at('liv', G(B(.7, .5, .06, '#15161d', 0, .75, 0), B(.08, .3, .08, '#8a8d96', 0, .5, 0), B(.8, .5, .35, '#6b4f30', 0, 0, 0)), -.95, 0, -.55);
    at('liv', G(PR.plate(.2), B(.3, .06, .3, '#e2702d', 0, .02, 0)), -.2, .03, .45);
    const tolet = G(rod([-.35, 1.6, 0], [-.35, 0, 0], .03, '#c9ccd4'), rod([.35, 1.6, 0], [.35, 0, 0], .03, '#c9ccd4'), sign('TO LET\nBLACKROCK', 1.2, .8, { bg: '#111111', c: '#ffffff', font: 'InterX', d: .04 }, 0, 0, 0));
    at('liv', tolet, -.55, 1.2, .5);

    // ---- Jane Street: the chore rota is now a game
    const wheel = G(); const cols = ['#e0383e', '#ffd23f', '#4be08a', '#5fb0ff', '#ff8fc0', '#a892d8'];
    cols.forEach((c, i) => { const a = i * TAU / 6, b = a + TAU / 6, m = (a + b) / 2; wheel.add(poly([[0, 0], [cos(a) * .52, sin(a) * .52], [cos(m) * .54, sin(m) * .54], [cos(b) * .52, sin(b) * .52]], .05, c, 0, 0, 0)); wheel.add(texq(.3, .14, (g, w, h) => block(g, ['BINS', 'DISHES', 'HOOVER', 'BATH', 'MOP', 'OVEN'][i], 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), cos(m) * .34, sin(m) * .34, .06, 0, { cut: true })); });
    at('js', wheel, -.3, 1.32, -.74);
    s.add(poly([[-.08, .12], [.08, .12], [0, -.08]], .04, '#f4f1ec', -CX - .3, FL[1] + 1.88, -.68));
    const rota = texq(1.0, 1.25, (g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'SCOREBOARD', 0, h * .02, w, h * .13, { font: 'InterX', c: '#14321f' }); g.fillStyle = '#14321f'; g.fillRect(w * .5, h * .18, 3, h * .8); block(g, 'JS', 0, h * .17, w * .5, h * .13, { font: 'InterX', c: '#14321f' }); block(g, 'YOU', w * .5, h * .17, w * .5, h * .13, { font: 'InterX', c: '#e0383e' }); const q = t - T0.all; const n = q < -.6 ? 1 : Math.min(5, 1 + Math.floor((q + .6) / .14)); ['BINS', 'DISHES', 'HOOVER', 'BATH', 'MOP'].forEach((c, i) => { if (i < n) block(g, c, w * .53, h * (.33 + i * .13), w * .44, h * .11, { font: 'Marker', c: '#1b1626' }); }); block(g, '0', 0, h * .45, w * .5, h * .35, { font: 'Marker', c: '#1f9d55' }); }, 0, 0, 0, 0, { dyn: 1, res: 300 });
    at('js', G(rota), .92, 1.15, -.76);
    const mop = G(rod([0, -.55, 0], [0, .5, 0], .018, '#c8a57a'), R(.3, .08, .14, '#8a96c8', 0, -.62, 0, .03)); s.prop('mop', mop, [0, 0, .08, 0, 0, 0]); mop.position.set(0, -9, 0);
    at('js', G(C(.2, .16, .3, '#e0383e', 0, 0, 0, 12), T(.19, .015, '#c9ccd4', 0, .3, 0, 14).rx(PI / 2)), 1.25, 0, .35);

    // ---- Morgan Stanley: passive aggressive notes, lovely font
    const note = (tx, w, h, c, dx, dy, rz) => { const q = sign(tx, w, h, { bg: c, c: '#24346b', font: 'Serif', d: .012, pad: .08, res: 520 }); q.rz(rz); at('ms', q, dx, dy, -.76); return q; };
    const notes = [note('Lovely to see\nthe dishes again.', .95, .55, '#fff6b0', -.95, 1.45, .06), note('No rush on\nthe £4.20 x', .8, .5, '#ffd6e4', -.82, .8, -.07), note('Whose hair?\nAsking kindly.', .85, .5, '#d5f1d0', .1, .72, .05)];
    const big = note('Dear all,\nsome of us\nenjoy a clean hob.\nWarmest regards', 1.25, 1.1, '#fffdf7', .12, 1.4, -.02);
    at('ms', G(B(1.3, .75, .5, '#6b4f30'), B(1.36, .05, .56, '#8a6a42', 0, .75, 0), PR.mug(.3, .8, 0, { c: '#f4f1ec' }), B(.3, .02, .22, '#ffd6e4', -.2, .8, .05)), -.55, 0, -.45);

    // ---- Optiver: the bill, to the penny
    at('opt', G(B(1.5, .06, .75, '#c98a4a', 0, .72, 0), ...[-.65, .65].map(x => B(.08, .72, .5, '#8a5a30', x, 0, 0)), PR.plate(.45).at(-.35, .78, .05), C(.2, .2, .03, '#e3a12e', -.35, .79, .05, 16), ...N(5, i => C(.03, .03, .012, '#b0522a', -.42 + (i % 3) * .07, .82, -.02 + (i % 2) * .09)), ...N(4, i => C(.05, .05, .02, '#e0b23a', .35 + i * .1, .79 + (i % 2) * .02, .2))), .35, 0, .05);
    const bill = texq(1.15, 1.05, (g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'PIZZA NIGHT', 0, h * .03, w, h * .14, { font: 'Mono', c: '#1b1626' }); block(g, '£47.84', 0, h * .19, w, h * .2, { font: 'Mono', c: '#1b1626' }); block(g, '÷ 8 flatmates', 0, h * .4, w, h * .12, { font: 'Mono', c: '#474d6e' }); const q = t - T0.two; if (q > 0) { g.fillStyle = '#1f9d55'; g.fillRect(w * .05, h * .56, w * .9, h * .4); block(g, '£5.98 each', w * .08, h * .58, w * .84, h * .36, { font: 'InterX', c: '#fff' }); } else block(g, '...', 0, h * .6, w, h * .25, { font: 'Mono', c: '#474d6e' }); }, 0, 0, 0, 0, { dyn: 1, res: 320 });
    at('opt', G(bill), .55, 1.34, -.76);
    const sw = PR.digi(t => '0:0' + Math.min(2, Math.max(0, Math.floor((t - T0.split) / Math.max(.2, T0.two - T0.split) * 2))), .55, .26, 0, 0, 0, 0, { c: '#4be08a' }); at('opt', sw, -.55, 1.62, -.74);

    // ---- Hudson River Trading: nobody, only the Wi-Fi
    at('hrt', PR.desk ? G(B(1.3, .06, .6, '#4d5564', 0, .72, 0), ...[-.58, .58].map(x => B(.07, .72, .5, '#2f323c', x, 0, 0)), PR.mug(.45, .78, .05, { c: '#2a54e8' })) : G(), -.6, 0, -.35);
    at('hrt', G(C(.3, .3, .06, '#1e1e26', 0, .45, 0, 14), C(.04, .04, .45, '#8a8d96', 0, 0, 0, 8), R(.5, .65, .1, '#1e1e26', 0, .5, -.28, .08)), -.55, 0, .25);
    const chairG = s.scene.children[s.scene.children.length - 1];
    at('hrt', G(R(.55, .14, .3, '#1e1e26', 0, 0, 0, .04), ...[-.2, .2].map(x => rod([x, .1, 0], [x * 1.5, .5, 0], .022, '#1e1e26'))), -.6, .78, -.45);
    const leds = N(5, i => { const m = B(.045, .045, .02, '#4be08a!', 0, 0, 0); at('hrt', m, -.78 + i * .09, .83, -.29); return m; });
    const arcs = N(3, i => { const g = G(...N(9, j => { const a = PI * .22 + j / 8 * PI * .56; return B(.11 + i * .03, .05, .03, '#8ff0ff!', cos(a) * (.3 + i * .22), sin(a) * (.3 + i * .22), 0).rz(a - PI / 2); })); at('hrt', g, -.6, 1.05, -.6); return g; });
    const speed = texq(1.1, .8, (g, w, h, t) => { const q = cl((t - T0.wifi + .4) / .7); g.fillStyle = '#0e1330'; g.fillRect(0, 0, w, h); block(g, 'Wi-Fi', 0, h * .05, w, h * .22, { font: 'InterB', c: '#9fb0ff' }); block(g, String(Math.round(lerp(38, 940, eio(q)))), 0, h * .28, w, h * .46, { font: 'InterX', c: q > .5 ? '#4be08a' : '#ffffff' }); block(g, 'Mbps', 0, h * .74, w, h * .2, { font: 'InterB', c: '#9fb0ff' }); }, 0, 0, 0, 0, { dyn: 1, glow: 1, res: 300 });
    at('hrt', G(speed), .82, 1.35, -.76);

    // ---- Goldman: the empty room and the group chat
    at('gs', G(B(1.35, .3, .8, '#8a5a30'), R(1.3, .18, .76, '#f4f1ec', 0, .3, 0, .06), R(.34, .14, .6, '#dfe5ff', -.45, .46, 0, .06), R(.75, .1, .78, '#1f4a7a', .28, .45, 0, .04)), -.65, 0, -.38);
    at('gs', G(R(.55, .75, .22, '#24346b', 0, .07, 0, .07), B(.06, .35, .05, '#c9ccd4', -.12, .82, 0), B(.06, .35, .05, '#c9ccd4', .12, .82, 0), B(.3, .05, .05, '#1e1e26', 0, 1.16, 0), ...[-.2, .2].map(x => S(.05, '#1e1e26', x, .05, .06, 1))), -.95, 0, .45);
    const chat = texq(1.3, 1.9, (g, w, h, t) => { const u = w / 400; g.fillStyle = '#eef1f7'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f4a7a'; g.fillRect(0, 0, w, 78 * u); block(g, 'FLAT 4B', 0, 8 * u, w, 60 * u, { font: 'InterX', c: '#fff' });
      const M = [['GUYS', 0], ['HUGE week.', .1], ['anyone seen my charger??', .3], ['SMASHED IT', -1], ['GUYS???', -2]]; const q = t - T0.gs; let y = 92 * u; M.forEach(([tx, d], i) => { const due = d >= 0 ? d * 2 : T0.loud - T0.gs + (-d - 1) * .35; const k = back((q - due) / .2); if (q < due) return; const hh = (i === 2 ? 108 : 98) * u; g.save(); g.translate(w * .5, y + hh / 2); g.scale(Math.max(.01, k), Math.max(.01, k)); rr(g, -w * .46, -hh / 2 + 3 * u, w * .92, hh - 8 * u, 18 * u); g.fillStyle = i >= 3 ? '#ffd23f' : '#fff'; g.fill(); block(g, 'Goldman', -w * .42, -hh / 2 + 6 * u, w * .4, 22 * u, { font: 'InterB', c: '#1f4a7a' }); block(g, tx, -w * .43, -hh / 2 + 28 * u, w * .86, hh - 40 * u, { font: i >= 3 ? 'Anton' : 'InterX', c: '#1b1626' }); g.restore(); y += hh; }); }, 0, 0, .04, 0, { dyn: 1, glow: 1, res: 300 });
    at('gs', G(R(1.4, 2.0, .06, '#15161d', 0, -1.0, 0, .08), chat), .8, 1.04, -.2);

    // ---- Two Sigma: it knows when the bins go out
    const model = texq(1.6, 1.35, (g, w, h, t) => { g.fillStyle = '#0e1424'; g.fillRect(0, 0, w, h); block(g, 'BIN MODEL v7', 0, h * .03, w, h * .13, { font: 'InterX', c: '#6fe3ff' }); g.strokeStyle = '#4be08a'; g.lineWidth = 6; g.beginPath(); const k = cl((t - T0.model + .3) / 1.1); for (let i = 0; i <= 40 * k; i++) { const x = w * (.07 + i * .0215), y = h * (.56 - i * .006 - .09 * sin(i * .8) * (1 - i / 40)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); block(g, 'Bins go out:', 0, h * .61, w, h * .11, { font: 'InterB', c: '#dfe5ff' }); block(g, 'TUE 07:41', 0, h * .73, w, h * .2, { font: 'InterX', c: '#ffd23f' }); if (t > T0.right) block(g, '✓', w * .78, h * .72, w * .2, h * .22, { font: 'DejaVu Sans', c: '#4be08a' }); }, 0, 0, 0, 0, { dyn: 1, glow: 1, res: 300 });
    at('ts', G(B(1.7, 1.45, .06, '#1e1e26', 0, -.72, -.04), model), -.55, 1.2, -.72);
    const bin = G(R(.55, .8, .5, '#2f7d3e', 0, .06, 0, .06), R(.62, .1, .56, '#1f5a2a', 0, .86, 0, .03), ...[-.2, .2].map(x => C(.07, .07, .06, '#1e1e26', 0, 0, 0, 10).rz(PI / 2).at(x, .06, .2))); at('ts', bin, 1.15, 0, .1);
    const clk = PR.digi(() => '07:41', .7, .3, 0, 0, 0, 0, { c: '#4be08a' }); at('ts', clk, .85, 1.55, -.74);

    // ---- the landlord's key
    const key = G(T(.17, .05, '#e0b23a', 0, .3, 0, 16), B(.08, .6, .06, '#e0b23a', 0, -.46, 0), B(.18, .07, .06, '#e0b23a', .1, -.44, 0), B(.14, .07, .06, '#e0b23a', .08, -.3, 0)); s.prop('key', key, [0, .1, .08, 0, 0, 0]); key.position.set(0, -9, 0); s.P.br.ev.hold.push({ t: -9, v: 'key', h: 'R' }); s.P.br.ev.arm[0].v = 'hold';
    const deed = sign('OWNED BY\nBLACKROCK', 4.4, 1.5, { bg: '#ffd23f', c: '#111111', font: 'InterX', d: .08 }); s.add(deed);

    // ---- a test on every door, then the screen that rolls down over the house
    const tests = [['gs', '7 × 8'], ['ts', 'P(6)'], ['opt', '3, 6, 12, ?'], ['hrt', '17 × 19'], ['js', '3/8 = ?'], ['ms', '▲ ■ ?'], ['kit', '81 ÷ 0.9'], ['liv', 'TEST']].map(([k, tx], i) => { const q = sign(tx, 1.7, .72, { bg: '#fffdf7', c: '#1b1626', font: 'DejaVu Sans', d: .05, b: .07, bc: '#2f5bff' }); at(k, q, 0, 1.05, 1.0); return q; });
    const SW = 3.7, SH = 4.6, SX = 0, SZ = 3.2, SY = 6.6;
    const face = texq(SW, SH, (g, w, h, t) => { const oa = t >= T0.oa - .1; screen(g, w, h, oa ? 'oa' : 'firms', Math.max(0, t - (oa ? T0.oa - .1 : T0.su)), oa ? { lab: 'Optiver OA prep', per: 1.1, of: 80 } : { firm: 'Optiver' }); }, 0, 0, .05, 0, { dyn: 1, glow: 1, res: 290 });
    face.position.y = -SH / 2; const scr = G(R(SW + .16, SH + .16, .08, '#0e1330', 0, -SH - .08, 0, .06), face); scr.position.set(SX, SY, SZ); s.add(scr);
    const roll = C(.13, .13, SW + .4, '#2f5bff', 0, 0, 0, 12).rz(PI / 2); s.add(roll);

    // ---- cameras: one square-on view per room, one for the whole house
    const room = (k, o = {}) => { const [x, y] = ROOMS[k]; return { eye: [x + (o.ex || 0), y + 1.35, o.d || 9.9], look: [x + (o.lx || 0), y + .78 + (o.ly || 0), 0], fov: 32 }; };
    for (const k in ROOMS) s.cams[k] = room(k);
    s.cams.house = { eye: [0, 7.0, 29], look: [0, 7.1, 0], fov: 33 };
    s.cams.fridge = { eye: [-CX - .2, FL[0] + 1.25, 5.6], look: [-CX - .2, FL[0] + .8, -.45], fov: 32 };
    s.cams.notes = { eye: [CX + .15, FL[1] + 1.55, 4.9], look: [CX + .15, FL[1] + 1.2, -.7], fov: 32 };
    s.cams.land = { eye: [.5, 1.7, 8.6], look: [0, 1.45, 2.2], fov: 33 };
    s.cams.tall = { eye: [.6, 3.2, 29], look: [0, 6.3, 0], fov: 33 };
    s.cams.scr = { eye: [0, 3.7, SZ + 15.4], look: [0, 3.05, SZ], fov: 33 };

    const show = (o, v) => o.visible = v;
    return (t, c) => {
      const br = c.line(5) || (t >= W(5) - .1 && t < W(6) - .08); s.P.br.root.visible = br;
      const dk = eo((t - T0.own) / .35); show(deed, br && t >= T0.own - .05); deed.position.set(0, lerp(13, FL[2] + .9, dk), 1.25); deed.rotation.z = -.07 + .03 * sin(t * 3) * (1 - cl(t - T0.own));
      tags.forEach((q, i) => show(q, t >= (i === 7 ? T0.yours - .05 : T0.fridge + i * .16))); show(yours, t < T0.yours - .05);
      // you: sofa, then mopping for Jane Street, then holding the bins for Two Sigma, then back on the sofa
      const you = s.P.you, mopping = t >= W(3, 'Somehow') - .1 && t < W(4) - .07, binning = t >= T0.right - .25 && t < W(10) - .07;
      wheel.rotation.z = t < T0.game ? 0 : 9 * eo((t - T0.game) / 1.3);
      if (mopping) { you.root.position.set(-CX - .2, FL[1], .45); you.root.rotation.y = .25 * sin(t * 5); } if (binning) { you.root.position.set(CX + .42, FL[3], .35); you.root.rotation.y = .3; }
      show(mop, mopping); if (mopping) { mop.position.set(-CX + .15, FL[1] + .72, .8); mop.rotation.z = .3 * sin(t * 6); }
      bin.position.z = .1 + (t >= T0.right - .2 ? .25 * eo((t - T0.right + .2) / .3) : 0);
      show(tolet, t >= T0.now - .05); tolet.position.y = FL[0] + lerp(3.2, 1.2, eo((t - T0.now) / .25));
      notes.forEach((q, i) => show(q, t >= T0.notes + i * .3 && !(i === 2 && t >= T0.font - .9))); show(big, t >= T0.font - .9);
      leds.forEach((m, i) => show(m, sin(t * (t > T0.wifi ? 34 : 9) + i * 2) > -.4)); arcs.forEach((a, i) => show(a, ((t * (t > T0.wifi ? 4 : 1.3)) % 1) * 3 > i)); chairG.rotation.y = c.line(8) ? sin(cl((t - T0.seen) / 1.4) * PI) * 2.2 : 0;
      tests.forEach((q, i) => { const a = W(11) + i * .1; show(q, c.line(11) && t >= a && t < T0.su - .05); q.scale.setScalar(Math.max(.01, back((t - a) / .2))); });
      const sk = eo((t - T0.su + .15) / .45), on = t >= T0.su - .15; show(scr, on); show(roll, on); scr.scale.y = Math.max(.02, sk); roll.position.set(SX + (SW + .4) / 2, SY + .1, SZ);
    };
  },
  shots: `
1 cam house push long | - | #pop ; #whoosh
2 cam gs long | - | #door ; #ding@Still ; #pop@loudest ; #horn:.4@chat
3 cam js push long | js:smug+pointcam@game | #tick@game
.@Somehow cam js long | you:sad+hold=mop, js:smug+cross | #slide ; #wah:.5@all
4 cam kit push long | - | #tick@Labelled ; #tick@every ; #tick@thing
.@Including cam fridge push long | - | #stamp@yours
5 cam land push long | br:smug | #coin ; #thud@building
.@Owns cam tall long | - | #crash:.6
6 cam ms push long | ms:smile+wave | #paper
.@In cam notes push long | - | #ding@font
7 cam opt push long | opt:focus+type | #tick@penny ; #cash@two
8 cam hrt push long | - | #squeak ; #whoosh@mysteriously ; #ding@faster
9 cam ts push long | - | #count@model
.@It's cam ts long | you:shock+behind | #right@right
10 cam liv push long | you:worry+look>cam | #tick@you
.@For cam liv long | you:scared+look>up | #thud@now
11 cam house push long | - | #pop ; #pop:.7@same ; #pop:.7@test
.@SimplyTK cam scr long | - | #slideup ; #ding@pick ; #right@its
`,
};
export default D_;
