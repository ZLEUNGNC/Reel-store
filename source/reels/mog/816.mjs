// 816 MIT vs Imperial: the Natural History Museum at night, and Hope the blue whale
import { G, B, R, C, S, T, rod, poly, tube, texq, sign, block, bake, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import * as U from '../../core/ui.mjs';
import { mogKit, setMog, sizeOf, poster } from '../../core/mog.mjs';

const TC = '#c58a62', BL = '#8798a8', ST = '#e4d3b6', DK = '#3b3450', BONE = '#f1e8d0';
const up = o => { o.isWall = true; return o; };
// the great hall: a mosaic floor, two arcades with a moonlit gallery above, the stairs at the far end, iron ribs overhead
const hall = () => {
  const floor = [[14, .06, 30, '#cdbb98', 0, -.06, -7]];
  for (const x of [-4.4, 4.4]) floor.push([.5, .012, 26, '#9a5a44', x, 0, -7], [.14, .014, 26, '#4a3a3a', x * .84, 0, -7]);
  for (let z = 3; z > -14; z -= 1.3) for (let x = -3; x <= 3.01; x += 1.5) floor.push([.22, .01, .22, '#9a5a44', x, 0, z, PI / 4], [.07, .012, .07, '#3b3450', x, 0, z + .65]);
  const side = q => { const L = [], x = q * 6.2; L.push([.3, 3.4, 26, '#4a3648', q * 6.9, 0, -7]); for (let i = 0; i < 9; i++) { const z = 4 - i * 2.7; L.push([.7, 2.6, .55, TC, x, 0, z], [.8, .16, .66, ST, x, 2.6, z], [.78, .2, .66, BL, x, 0, z]); for (let j = 1; j < 5; j++) L.push([.72, .08, .57, BL, x, j * .52, z]); }
    L.push([.8, .5, 26, TC, x, 3.7, -7], [.86, .12, 26, ST, x, 4.2, -7], [.86, .1, 26, BL, x, 3.9, -7]); for (let i = 0; i < 18; i++) { const z = 4 - i * 1.35; L.push([.6, 1.7, .26, TC, x, 4.3, z]); } L.push([.8, .7, 26, TC, x, 6.0, -7], [.86, .12, 26, ST, x, 6.7, -7]);
    const arches = N(8, i => T(1.08, .2, i % 2 ? TC : '#d29a70', x, 2.62, 2.65 - i * 2.7, 18, {}, PI).ry(PI / 2));
    const wins = N(17, i => { const z = 3.33 - i * 1.35; return G(B(.06, 1.25, 1.0, '#7391d8!', 0, 0, 0), C(.5, .5, .06, '#7391d8!', 0, 1.25, 0, 14).rz(PI / 2), B(.1, 1.7, .06, DK, 0, 0, 0)).at(q * 6.75, 4.35, z); });
    const lamps = N(8, i => G(B(.1, .4, .1, DK, 0, 0, 0), S(.14, '#ffd58a!', 0, .5, 0, 1)).at(q * 5.82, 1.55, 4 - i * 2.7));
    return up(G(bake(L, { cast: false }), ...arches, ...wins, ...lamps)); };
  const stairs = []; for (let i = 0; i < 10; i++) stairs.push(B(5.2 - i * .06, .18, .42, i % 2 ? ST : '#d6c4a6', 0, i * .18, -12.4 - i * .4));
  const rails = [-1, 1].map(q => G(rod([q * 2.75, .55, -12.2], [q * 2.55, 2.55, -16.2], .11, ST), ...N(8, i => C(.07, .09, .6, ST, q * (2.74 - i * .025), i * .25, -12.4 - i * .5)), B(.34, .9, .34, TC, q * 2.8, 0, -12.1), S(.2, ST, q * 2.8, 1.05, -12.1, 1)));
  const darwin = G(B(1.3, .5, .9, '#8a7a72', 0, 0, 0), B(.8, .5, .6, '#efece4', 0, .5, 0), R(.62, .8, .44, '#efece4', 0, .95, -.05, .14), S(.24, '#efece4', 0, 1.98, 0, 1), S(.2, '#dcd8ce', 0, 1.82, .14, 1).sc(1, 1.3, .7), ...[-1, 1].map(q => B(.18, .2, .55, '#e4e0d6', q * .22, .9, .35))).at(0, 1.8, -16.6);
  const back_ = up(G(B(14, 9, .3, TC, 0, 0, -17.6), ...N(9, j => B(14.05, .14, .32, BL, 0, .6 + j * .9, -17.6)), T(3.0, .3, ST, 0, 3.6, -17.35, 30, {}, PI), B(5.7, 3.6, .1, '#2a2440', 0, 0, -17.42), C(2.85, 2.85, .1, '#2a2440', 0, 3.6, -17.45, 30).rx(PI / 2).at(0, 3.6, -17.45), ...[-4.9, 4.9].flatMap(x => [B(1.3, 2.2, .1, '#7391d8!', x, 4.2, -17.42), C(.65, .65, .1, '#7391d8!', x, 6.4, -17.45, 16).rx(PI / 2).at(x, 6.4, -17.45)])));
  const roof = G(...[2, -2.6, -7.2, -11.8, -16].map(z => G(T(6.4, .16, '#6d5a66', 0, 6.7, z, 44, {}, PI).sc(1, .62, 1), ...N(9, i => { const a = (i + .5) / 9 * PI; return S(.13, '#c8a050', cos(a) * 6.4, 6.7 + sin(a) * 6.4 * .62, z, 0); }))), B(14, .1, 30, '#241d33', 0, 11.2, -7, { cast: false }), ...N(30, i => B(.5 + (i % 3) * .2, .06, .5, i % 4 ? '#6a5a48' : '#4d6a5a', -5 + (i % 6) * 2, 10.9, 2 - Math.floor(i / 6) * 3.4)));
  return G(bake(floor, { cast: false }), side(-1), side(1), ...stairs, ...rails, darwin, back_, roof);
};
// Hope: skull at the front, diving, the mouth wide open; spine climbing away to the tail
const whale = () => {
  const g = G(); const bone = (pts, r, c = BONE) => tube(pts, r, c, {}, 7).in(g);
  const H = [-.5, 4.0, -2.0];
  // upper jaw: a long flat beak, one solid blade tapering to the tip, with a ridge down the middle
  poly([[-.82, 1.95], [-.62, .8], [-.34, -.1], [-.07, -.75], [.07, -.75], [.34, -.1], [.62, .8], [.82, 1.95]], .09, '#ddd2b4', -.55, 4.14, 0).rx(-PI / 2).in(g);
  for (const q of [-1, 1]) bone([[H[0] + q * .8, H[1] + .15, H[2]], [-.55 + q * .62, 4.2, -.9], [-.58 + q * .33, 4.22, 0], [-.55 + q * .04, 4.2, .75]], .11);
  bone([[H[0], 4.45, H[2]], [-.55, 4.38, -.8], [-.55, 4.26, .7]], .12); bone([[H[0], 4.06, H[2]], [-.55, 4.08, -.6], [-.55, 4.14, .7]], .09);
  for (const q of [-1, 1]) { rod([-.55 + q * .42, 4.08, -1.6], [-.55 + q * .1, 4.12, .25], .035, '#8a7a68', 5).in(g); rod([-.55 + q * .66, 4.1, -1.7], [-.55 + q * .24, 4.13, -.1], .03, '#a99a82', 5).in(g); }
  S(.72, BONE, H[0], H[1] + .18, H[2] - .35, 1).sc(1.35, .62, 1).in(g);
  for (const q of [-1, 1]) { T(.24, .09, BONE, H[0] + q * .98, H[1] - .02, H[2] - .1, 14).ry(PI / 2).in(g); S(.17, '#2a2036', H[0] + q * .96, H[1] - .02, H[2] - .1, 1).in(g); }
  // the lower jaw, two great bows, dropped wide open
  for (const q of [-1, 1]) { bone([[H[0] + q * .95, 3.75, -2.1], [-.55 + q * 1.22, 3.05, -1.35], [-.6 + q * .85, 2.45, -.45], [-.6 + q * .07, 2.2, .1]], .15); S(.19, BONE, H[0] + q * .95, 3.75, -2.1, 1).in(g); }
  S(.13, BONE, -.6, 2.2, .1, 1).in(g);
  // spine, ribs, flippers
  const P = [[-.5, 4.15, -2.6], [-.3, 4.5, -3.6], [0, 5.0, -4.8], [.5, 5.7, -6.2], [1.0, 6.6, -7.4], [1.5, 7.7, -8.4], [2.2, 8.5, -9.4]];
  const at = u => { const k = cl(u, 0, .999) * (P.length - 1), i = Math.floor(k), f = k - i; return [0, 1, 2].map(j => lerp(P[i][j], P[i + 1][j], f)); };
  for (let i = 0; i < 30; i++) { const u = i / 30, p = at(u), q = at(u + .03), r = lerp(.26, .07, u); rod(p, [lerp(p[0], q[0], .6), lerp(p[1], q[1], .6), lerp(p[2], q[2], .6)], r, i % 2 ? BONE : '#e3d8bc', 8).in(g); rod(p, [p[0], p[1] + lerp(.62, .12, u), p[2] - .14], r * .3, BONE, 5).in(g); }
  for (let i = 0; i < 10; i++) { const p = at(.03 + i * .045), w = 1.45 - abs(i - 4) * .1; for (const q of [-1, 1]) bone([p, [p[0] + q * w * .85, p[1] - .1, p[2] - .12], [p[0] + q * w, p[1] - .95, p[2] - .2], [p[0] + q * w * .55, p[1] - 1.55 + i * .06, p[2] - .25]], .055); }
  for (const q of [-1, 1]) { const s = [-.45 + q * 1.15, 3.6, -3.0], e = [-.45 + q * 1.85, 3.0, -2.9]; bone([s, e], .15); for (let f = 0; f < 4; f++) bone([e, [e[0] + q * (.35 + f * .1), e[1] - .35 - f * .08, e[2] + .25 - f * .18], [e[0] + q * (.55 + f * .12), e[1] - .9 + f * .06, e[2] + .35 - f * .24]], .05); }
  for (const q of [-1, 1]) bone([at(.99), [2.2 + q * .7, 8.7, -9.9], [2.2 + q * 1.1, 8.5, -10.3]], .06);
  for (const u of [.02, .3, .62, .9]) { const p = at(u); rod(p, [p[0], 11.2, p[2]], .012, '#c9ccd4', 4).in(g); } rod([-.6, 4.25, .5], [-.6, 11.2, .5], .012, '#c9ccd4', 4).in(g);
  return g;
};
const plinth = (w, h, label) => G(B(w, h, .6, '#4a3040'), B(w + .08, .05, .68, '#c8a050', 0, h, 0), sign(label, w * .8, .13, { bg: '#f4ecd8', c: '#2a2036', font: 'Serif' }, 0, h * .55, .31));
const lion = () => { const f = '#c99a4e', m = '#8a5a2c'; const head = G(S(.27, m, 0, 0, -.06, 1).sc(1.05, 1.1, .8), S(.18, f, 0, -.01, .1, 1), R(.16, .11, .14, '#e8c98a', 0, -.13, .24, .04), B(.07, .04, .03, '#3b2417', 0, -.05, .31), ...[-1, 1].map(q => S(.022, '#1b1626', q * .07, .04, .26, 0)), ...[-1, 1].map(q => S(.06, f, q * .16, .2, 0, 0))).at(0, .62, .35);
  const g = G(R(.42, .34, .8, f, 0, .18, -.05, .14), ...[[-.14, .28], [.14, .28], [-.14, -.34], [.14, -.34]].map(([x, z]) => C(.065, .075, .3, f, x, 0, z, 7)), tube([[0, .42, -.44], [.14, .3, -.6], [.3, .1, -.5]], .03, f), S(.06, m, .3, .1, -.5, 0), head); g.head = head; return g; };
const badger = () => G(R(.34, .26, .56, '#77767c', 0, .08, -.04, .11), ...[[-.11, .16], [.11, .16], [-.11, -.22], [.11, -.22]].map(([x, z]) => C(.05, .05, .1, '#23232b', x, 0, z, 6)), R(.24, .2, .24, '#f4f1ec', 0, .22, .27, .09), ...[-1, 1].map(q => B(.065, .19, .25, '#1b1626', q * .075, .235, .275)), S(.035, '#1b1626', 0, .27, .41, 0), ...[-1, 1].map(q => S(.02, '#ffffff', q * .075, .355, .4, 0)), ...[-1, 1].map(q => S(.045, '#1b1626', q * .1, .43, .22, 0)));
// outside: terracotta and blue-grey stripes, two towers, the round doorway; Imperial next door
const outside = () => {
  const L = [[13, 4.6, .6, TC, 0, 0, -7]]; for (let j = 0; j < 9; j++) L.push([13.05, .1, .66, BL, 0, .45 + j * .5, -7]); L.push([13.3, .2, .8, ST, 0, 4.6, -7]);
  for (const x of [-2.9, 2.9]) { L.push([1.7, 7.4, 1.1, TC, x, 0, -6.6]); for (let j = 1; j < 15; j++) L.push([1.75, .1, 1.15, BL, x, j * .5, -6.6]); L.push([1.95, .18, 1.35, ST, x, 7.4, -6.6]); }
  const win = (x, y, z, w = .34, h = .7) => G(B(w + .1, h, .08, ST, 0, 0, -.03), B(w, h, .08, '#ffd58a!'), C(w / 2, w / 2, .08, '#ffd58a!', 0, h, 0, 12).rx(PI / 2).at(0, h, 0), T(w / 2 + .03, .04, ST, 0, h, .05, 12, {}, PI), B(.03, h + w / 2, .1, DK)).at(x, y, z);
  return G(bake(L, { cast: false }), ...[-5.9, -5.1, -4.3, 4.3, 5.1, 5.9].flatMap(x => [win(x, .7, -6.66), win(x, 2.6, -6.66)]), ...[-2.9, 2.9].flatMap(x => [1.2, 3.2, 5.4].map(y => win(x, y, -6.02, .4, .9))), ...[-2.9, 2.9].map(x => C(0, 1.2, 2.4, '#4a5268', x, 7.55, -6.6, 4).ry(PI / 4)),
    ...N(5, i => T(.75 + i * .17, .08, i % 2 ? ST : BL, 0, 1.7, -6.55 + i * .03, 30, {}, PI)), B(1.45, 1.7, .12, '#2a2440', 0, 0, -6.68), C(.72, .72, .1, '#ffcf80!', 0, 1.7, -6.72, 24).rx(PI / 2).at(0, 1.7, -6.7), ...[-1, 1].map(q => B(.5, 1.7, .2, TC, q * 1.1, 0, -6.6)), C(0, 1.3, .9, TC, 0, 3.55, -6.9, 4).ry(PI / 4),
    sign('NATURAL HISTORY MUSEUM', 4.2, .42, { bg: '#2a2036', c: '#f4ecd8', font: 'Serif' }, 0, 4.0, -6.4),
    ...N(35, i => abs(i - 17) > 2 ? G(C(.022, .022, .9, '#15151d'), S(.04, '#c8a050', 0, .92, 0, 0)).at(-6.8 + i * .4, 0, -4.6) : null), B(5.8, .05, .05, '#15151d', -4.0, .7, -4.6), B(5.8, .05, .05, '#15151d', 4.0, .7, -4.6),
    B(30, .02, 4, '#3a3a48', 0, 0, 2.6), ...N(9, i => B(.9, .025, .1, '#e9e4d0', -8 + i * 2, .01, 2.6)), ...[-4.6, 4.6].map(x => PR.post(x, -3.2, { h: 2.6 })),
    // Imperial next door
    G(B(6, 5.6, 1.4, '#aab4c4', 0, 0, 0), ...N(5, j => B(5.6, .55, 1.46, j % 2 ? '#ffe2a0!' : '#7a95c8', 0, .7 + j * .9, 0)), ...N(7, i => B(.14, 5.6, 1.52, '#e6e2d8', -2.9 + i * .97, 0, 0)), sign('IMPERIAL', 3.4, .75, { bg: '#0000cd', c: '#ffffff', font: 'InterX', glow: 1 }, 0, 5.0, .84)).at(10.4, 0, -6.6));
};

export default { '816': {
  mood: 'nightin', title: "DON'T\nLOOK UP", hook: 'strip', gap: { 14: 3.6 },
  end: { mode: 'board', who: 'sam,col', arm: ['point', 'facepalm'], x: ['smug', 'sad'] }, stk: { board: { lab: 'Imperial', me: 'Sam', from: 30, to: 4 } }, music: 'epic*.85',
  look: { key: [1.3, 1.08, .9], sky: [.42, .42, .66], ground: [.34, .26, .28], backc: [.35, .45, .95], bgt: [.05, .06, .16], bgb: [.20, .18, .38] },
  cast: {
    col: ['s1 h:quiff/blond t:hoodie/wine l:navy f:white b:1.04 w:1.12 txt:MIT', -.72, .3, 28, { to: 'sam' }],
    sam: ['s5 h:curly/black t:sweater/forest l:char f:brown', .72, .3, -28, { to: 'col' }],
    ref: ['s3 h:flat/ginger t:stripe/white/black l:black f:black beard:ginger', 0, -.85, 0, { to: 'cam' }],
    w: ['s4 h:bob/brown t:coat/teal l:black f:white'.replace('coat', 'puffer'), 59.2, .6, 8, { to: 'cam' }],
  },
  set(s) {
    s.add(hall());
    const wh = s.prop('wh', whale()); wh.visible = false; wh.keep = 1;
    const li = s.prop('lion', lion()); li.at(-2.45, .46, -1.15).ry(.45); s.add(plinth(.9, .46, 'LION').at(-2.45, 0, -1.2));
    s.prop('bdg', badger()).at(-1.62, .34, .2).ry(.3); s.add(plinth(.55, .34, 'BADGER').at(-1.62, 0, .2));
    s.add(G(C(.025, .025, .85, '#c8a050'), C(.17, .19, .04, '#3b2a20'), sign('CLOSING TIME', .7, .2, { bg: '#f4ecd8', c: '#a8262e', font: 'Anton' }, 0, .94, .02)).at(1.55, 0, -.25).ry(-.25));
    s.P.w.root.visible = false;
    const po = { ca: '#8a1f2f', cb: '#0000cd', line: '10PM. UNDER THE ROOF.' }; s.add(B(.05, 1.0, .05, '#5a4632', 2.5, 0, -1.55), poster('MIT', 'IMPERIAL', .75, 2.5, 1.85, -1.5, { ...po, ry: -.25 }));
    // Sam's staff lanyard and his ring of keys
    const to = s.P.sam.torso; G(rod([-.1, .52, .13], [0, .26, .2], .008, '#ffd23f'), rod([.1, .52, .13], [0, .26, .2], .008, '#ffd23f'), B(.13, .1, .015, '#ffffff', 0, .17, .2), sign('STAFF', .11, .045, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .004 }, 0, .215, .212)).in(to);
    s.prop('keys', G(T(.075, .012, '#d9b84a', 0, 0, 0, 14), ...N(3, i => G(B(.022, .14, .01, '#e8c96a'), B(.045, .025, .01, '#e8c96a', .015, 0, 0)).at((i - 1) * .04, -.21, 0).rz((i - 1) * .2))), [0, -.02, .06, 0, 0, 0]).at(0, -6, 0);
    s.add(PR.bench(1.15, -1.2, { w: 1.1, ry: -.2 }));
    // visitors
    [['s2 h:bob/black t:sweater/wine l:char', -2.2, -2.4, 30], ['s6 h:crop/black t:puffer/orange l:navy', -3.0, -.4, 60], ['s1 h:pony/ginger t:hoodie/teal l:black', 2.4, -2.6, -30], ['s4 h:afro/black t:tee/yellow l:navy', 3.0, -.3, -60], ['s7 h:bun/black t:hoodie/lilac l:char', 1.4, -3.4, -10], ['s2 h:side/brown t:shirt/sky l:navy', -1.3, -3.2, 12]].forEach(([sp, x, z, y]) => s.extra(sp, x, z, y, { act: 'nod' }));
    s.add(PR.floor(60, 40, '#55505e').at(60, -.001, -2), outside().at(60, 0, 0), PR.car(64.6, 2.4, { c: '#1b1b22', taxi: 1, ry: PI / 2 }));
    // screens: Sam's phone, the rank, the big standing screen
    const ph = s.prop('ph', PR.phone('climb', 0, 0, 0, { h: .5, o: { done: 3 }, clock: () => Math.max(0, s.ctl(s.now || 0).cue('phone')) })); ph.visible = false;
    const lb = s.prop('lb', PR.phone('board', 0, 0, 0, { h: .5, o: { lab: 'United Kingdom', me: 'Sam', from: 31, to: 4, d: 1.0 }, clock: () => Math.max(0, s.ctl(s.now || 0).cue('rank')) })); lb.visible = false;
    const scr = texq(1.12, 2.0, (g, W, H) => { const c = s.ctl(s.now || 0); U.screen(g, W, H, 'board', Math.max(0, c.cue('site')), { uni: -1 }); }, 0, 1.62, .075, 0, { res: 520, glow: 1, dyn: 1 });
    const pan = s.prop('pan', G(R(1.26, 2.16, .13, '#c8a050', 0, .54, 0, .03), B(.16, .54, .1, '#4a3040'), B(.7, .06, .5, '#4a3040'), scr)); pan.at(.15, 0, 1.0); pan.visible = false;
    s.cm = mogKit(s.P.col); s.mark('sky', -1.2, -2.0, 0); s.marks.sky.h = 4.2;
    s.cams.ext = { eye: [60.6, 1.5, 9.6], look: [60, 3.2, -6], fov: 54, deep: 70 }; s.cams.next = { eye: [66, 1.8, 7.5], look: [69, 3.3, -6.4], fov: 46, deep: 70 }; s.cams.road = { eye: [59.4, 1.6, 5.6], look: [59.3, 1.55, -1], fov: 38, deep: 50 };
    s.cams.hall = { eye: [.2, 1.0, 6.4], look: [0, 1.75, -2], fov: 46, deep: 60 }; s.cams.wide = { eye: [.1, 1.35, 6.0], look: [0, 1.4, -.4], fov: 41, deep: 45 };
    s.cams.tilt = (t, lt) => { const u = eio(cl((lt - .25) / 1.7)); return { eye: [.1, lerp(1.0, .5, u), lerp(3.8, 5.6, u)], look: [lerp(-.72, -.45, u), lerp(1.55, 3.45, u), lerp(.3, -.8, u)], fov: lerp(40, 56, u), deep: 60 }; };
    s.cams.jaws = { eye: [.1, .5, 5.6], look: [-.45, 3.35, -.8], fov: 56, deep: 60 }; s.cams.length = { eye: [6.0, 1.3, 2.6], look: [-.2, 4.6, -4.2], fov: 62, deep: 60 }; s.cams.jaw = { eye: [1.6, 1.4, 3.4], look: [-.6, 3.1, -.6], fov: 40, deep: 50 }; s.cams.skull = { eye: [3.4, 2.6, .8], look: [-.2, 3.9, -1.7], fov: 40, deep: 50 }; s.cams.eye_ = { eye: [2.5, 3.6, -.6], look: [.45, 3.98, -2.1], fov: 34, deep: 40 }; s.cams.under = { eye: [1.5, 1.05, 3.4], look: [.2, 2.35, -1.2], fov: 52, deep: 50 };
    // the closing card starts on the feature list; Sam's last word is said over it
    const l = s.u[23], ci = l.ws.findIndex(w => /comment/i.test(w)); const S_ = [[]]; l.ws.slice(0, ci).forEach((w, j) => { S_[S_.length - 1].push(j); if (/[.?!]$/.test(w.replace(/\*/g, ''))) S_.push([]); }); const Q = S_.filter(q => q.length), m = Q.findIndex(q => q.some(j => /simplytk\.com/i.test(l.ws[j]))), F = Q.slice(Math.max(0, m - 3), m);
    s.feats = { t0: l.w[F[0][0]][0] - .06, f: F.map(q => ({ s: q.map(j => l.ws[j]).join(' ').replace(/\*/g, '').replace(/[.?!]$/, ''), t: l.w[q[0]][0] - .05 })), more: l.w[Q[m][0]][0] - .05, com: l.w[ci][0] - .08 }; s.tEnd = s.feats.t0; s.feats.f.forEach(f => s.sfx.push({ n: 'pop', t: f.t, g: 1 }));
    const eh = s.endHud.bind(s); s.endHud = (g, lt, o, r) => { eh(g, lt, o, r); const q = s.chunk(lt + s.tEnd); if (q && lt + s.tEnd >= s.u[24].s - .02) U.caption(g, q, lt + s.tEnd, 1010); };
    return (t, c) => {
      s.now = t; const seen = c.on('whale'); wh.visible = seen; s.P.w.root.visible = c.on('wit') && !c.on('unwit');
      li.head.rotation.y = 1.9 * c.k('lion', .9);
      const fall = c.k('whale', 1.0), sm = c.cue('small'), q = sm < 0 ? 0 : cl(sm / 1.1); setMog(s.cm, seen ? 1 - fall : 1); sizeOf(s.P.col, sm < 0 ? lerp(1.07, .98, fall) : lerp(.98, .46, back(q)));
      const ph_ = c.on('phone') && !c.on('rank'), lb_ = c.on('rank') && !c.on('phoff'); ph.visible = ph_; lb.visible = lb_; pan.visible = c.on('site');
      for (const o of [ph, lb]) o.position.set(.5, .95, .2);
    };
  },
  shots: `
1 cam ext push | col:mogpose+mogsmirk, sam:hold=keys+hold+tired | #boom
.@We're cam hall push long | | #whoosh
.@next cam next push | | pop:NEXT DOOR~yellow~1150~110
2 mcu ref crash | ref:sus+jab | #whistle
3 cu col y25 | col:mogsmirk+mogpose | #swish
4 cu ref y-20 | ref:sus+chin | #tick
5 ms col push | col:mog+chinup | tag:col~COLTON~MIT
.@Chadlite cu col | col:mog+jaw | tier:CHADLITE~300 ; #rankup
.@mewing xcu col y30 | col:mog+mew | #spark
.@letter cu col y-25 crash | col:mogpain+mew | stamp:NO LETTER B~red~360 ; #stamp
6 cam wide crash | col:mogsmirk+mogpose, sam:flat, ref:wow+gasp2 | crowd:gasp ; #gasp
7 two col,sam y-12 | sam:tired+hold=keys+hold, col:mog+mogpose | tag:sam~SAM~IMPERIAL
.@trying mcu sam y-20 push | sam:tired+look>cam | pop:CLOSING TIME~yellow~360~130 ; #ring
8 cu ref | ref:flat+shrug | tier:MTN~300 ; #over
9 low col long push | col:mog+mogpose+slowturn | #riser
.@light xcu col y30 | col:mog+jaw | #spark
.@stuffed ins lion d1.25 y10 static | - | !lion ; #creak@away
10 cu col y15 crash | col:mog+mogpose | #boom:.6
11 cu sam y-25 | sam:bored+look>col | #tick
12 cu col y25 push | col:sus+look>sam | #tick
13 mcu sam y20 crash | sam:flat+point>sky+hold=keys+hold | #swish
.@behind low col long push | col:sus+rest+look>sam | #riser ; #rumble:.6
13@end cam tilt long | col:shock+up+surrender@+.7 | !whale ; #rumble
13@end+2.05 cam jaws static long | col:scared+up+surrender | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
14 cam hall y-10 long | col:scared+up, sam:smug+rest, ref:wow+gasp2 | crowd:gasp ; #gasp
15 cam length long push | col:shock+headhold | pop:HOPE~white~360~220 ; #church
.@Twenty cam length d1.2 y8 long | - | cnt:0~25~BLUE WHALE~1.0~~ m ; #count
.@She's#2 cam jaw push long | - | pop:JAW OPEN SINCE 2017~yellow~360~110 ; #clock
.@She's#3 cam skull long push | - | pop:DIED 1891~white~360~140 ; #church:.5
.@blinked cam eye_ static long | - | pop:0 BLINKS~green~380~160 ; #ding
16 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's cam under long push | col:scared+up, sam:smug | tier:CHAD~300 ; #rankup ; conf
17 cam road push | w:wow+talk | !wit ; tag:w~A WITNESS ; #shutter
.@Cromwell cam road d1.25 y14 | w:wow+present | pop:CROMWELL ROAD~white~380~110 ; #swish
.@left cam road | w:walk>55.8/-.4~1.6+shock | #whoosh
18 cu col y20 push | col:sad+level+look>sam | !unwit ; #tick
19 cu sam y-20 | sam:flat+shrug+look>col | pop:£250~green~360~220 ; #cash
20 mcu col y15 push | col:sad+droop+look>cam | pop:HAIRCUT: £300~yellow~360~110 ; #cash
.@six ms col crash | col:sad+rest | pop:6ft 4 (THIS MORNING)~white~360~100 ; #tick
.@eye cam wide d.6 x-1.1 u-.7 y8 static long | col:at>-1.14/.2/10+cry+rest+look>bdg | !small ; #slidedown
.@badger cam wide d.55 x-1.15 u-.75 y-6 | col:sad | #wah:.6
21 cam under long push | sam:at>.55/-.6/-8+focus+phone, col:sad+look>sam | tag:sam~EVERY SHIFT
.@SimplyTK ins ph d1.0 u-.02 long | sam:phone | !phone ; #type
.@fourth ins lb d.95 u-.02 static | - | !rank ; #rankup
22 low sam y20 long push | sam:flat+up+phone+down | !phoff ; #riser:.6
.@So cam under d.9 y10 long | sam:smug+look>cam | #whoosh
23 ins pan d.86 u-.05 static long | col:at>-2.0/-.3, sam:at>1.7/-.3 | !site ; #ding
.@No ins pan d.74 u-.05 y8 long | - | #swish
`,
} };
