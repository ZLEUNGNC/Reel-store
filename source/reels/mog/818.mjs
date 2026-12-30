// 818 MIT vs Imperial: a noir blackjack table off Leicester Square, a card counter, and one eyebrow
import { G, B, R, C, S, T, Q, D, poly, rod, tube, texq, sign, block, bake, rr, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import * as U from '../../core/ui.mjs';
import { sizeOf, mogKit, setMog } from '../../core/mog.mjs';

const INK = '#14131c', WOOD = '#3a2018', FELT = '#15573f', BRASS = '#c8a050';
const up = o => { o.isWall = true; return o; };
// venetian blinds thrown across a wall by a lamp outside
const blinds = (x, y, z, w, a = .16) => G(...N(9, i => Q(w, .085, '#cfd8ff+@' + a, 0, i * .2, 0))).at(x, y, z).rz(-.28);
const den = () => {
  const L = [[9, .06, 9, '#2a1f26', 0, -.06, -.5]]; for (let i = -9; i < 9; i++) L.push([.018, .008, 9, '#171118', i * .5, 0, -.5]);
  const back_ = [[9, 4.2, .2, '#2f3342', 0, 0, -3.0], [9, 1.1, .08, WOOD, 0, 0, -2.86], [9, .07, .1, BRASS, 0, 1.1, -2.84]]; for (let i = -4; i <= 4; i++) back_.push([.05, 3.1, .06, '#232634', i, 1.17, -2.88]);
  const side = q => up(G(bake([[.2, 4.2, 9, '#272a37', q * 3.7, 0, -.5], [.08, 1.1, 9, WOOD, q * 3.56, 0, -.5]], { cast: false })));
  return G(bake(L, { cast: false }), up(G(bake(back_, { cast: false }), blinds(-1.9, 1.5, -2.82, 1.7), blinds(1.8, 1.7, -2.82, 1.5, .11),
    ...[['A', '♠', -1.0], ['K', '♥', 1.0]].map(([a, b, x]) => sign(a + b, .5, .7, { bg: '#e9e2cf', c: b === '♥' ? '#b8202c' : INK, font: 'Serif', b: .03, bc: BRASS }, x, 2.0, -2.8)))), side(-1), side(1));
};
const table = () => {
  const half = (rx, rz, n = 26) => [[-rx, -.34], [rx, -.34], ...N(n + 1, i => [cos(i / n * PI) * rx, -.34 + sin(i / n * PI) * rz])];
  const chips = (x, z, c, n) => G(...N(n, i => G(C(.062, .062, .02, c, 0, 0, 0, 14), C(.035, .035, .021, '#f4f1ec', 0, 0, 0, 14)).at((i % 2) * .006, i * .021, 0))).at(x, 1.0, z);
  return G(poly(half(1.2, .95), .1, WOOD, 0, .945, 0).rx(PI / 2), poly(half(1.08, .84), .02, FELT, 0, .99, 0).rx(PI / 2), ...N(22, i => { const a = i / 22 * PI, b = (i + 1) / 22 * PI, p = [cos(a) * 1.16, sin(a) * .91 - .34], q = [cos(b) * 1.16, sin(b) * .91 - .34]; return B(Math.hypot(q[0] - p[0], q[1] - p[1]) + .02, .93, .04, i % 2 ? WOOD : '#46281d', (p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2).ry(-Math.atan2(q[1] - p[1], q[0] - p[0])); }), T(.42, .006, '#d9c27a', 0, 1.003, -.3, 30, {}, PI).rx(PI / 2), R(.3, .1, .2, INK, -.72, 1.0, -.18, .02),
    chips(-.66, .2, '#e8413c', 7), chips(-.5, .25, '#2f8bff', 5), chips(-.58, .34, '#ffd23f', 3), chips(.72, -.12, '#35c46a', 6), chips(.86, -.14, '#e8413c', 4),
    sign('PLASTIC CHIPS · NO REAL MONEY', 1.0, .09, { bg: WOOD, c: '#f2dfa8', font: 'InterX', d: .008 }, 0, .78, .62));
};
const lampShade = () => G(C(.008, .008, 1.4, INK, 0, .3, 0, 4), C(.09, .42, .3, '#1f6a48', 0, 0, 0, 18, { ds: true }), T(.42, .016, BRASS, 0, 0, 0, 24).rx(PI / 2), S(.1, '#fff0c0!', 0, .04, 0, 1));
const hat = () => G(C(.34, .36, .03, '#23232e', 0, 0, 0, 18), C(.2, .24, .2, '#23232e', 0, .02, 0, 14), C(.243, .243, .05, '#8a1f2f', 0, .035, 0, 14));
// Leicester Square at midnight: Shakespeare on his fountain, cinema fronts, a casino sign
const square = () => {
  const L = [[26, .06, 18, '#4a4a5a', 0, -.06, 0]]; for (let i = -12; i < 13; i += 1.2) L.push([.02, .008, 18, '#33333f', i, 0, 0]); for (let j = -8; j < 8; j += 1.2) L.push([26, .008, .02, '#33333f', 0, 0, j]);
  const front = (x, w, h, c, name, neon, size) => G(B(w, h, .8, c), ...N(Math.floor((h - 4.2) / .9), j => G(...N(Math.floor(w / .8), i => B(.36, .48, .06, (i * 3 + j) % 4 ? '#2b2f4a' : '#ffd98a!', -w / 2 + .55 + i * .8, 4.2 + j * .9, .41)))), sign(name, size, .6, { bg: INK, c: neon, font: 'Anton', glow: 1 }, 0, 3.15, .45), B(w * .7, .07, .9, neon + '!', 0, 3.0, .2), ...N(13, i => S(.07, '#ffe9a0!', -w * .36 + i * w * .06, 3.62, .46, 0)), ...[-1, 1].map(q => B(.55, 1.45, .1, '#ffcf80!', q * .45, 0, .41))).at(x, 0, -7.2);
  const stat = G(C(1.9, 2.0, .34, '#c9c2b4', 0, 0, 0, 24), C(1.72, 1.72, .02, '#4a86b0!', 0, .34, 0, 24), B(.95, .3, .95, '#d8d2c4', 0, .34, 0), B(.68, 1.35, .68, '#e6e0d2', 0, .64, 0), B(.86, .14, .86, '#d8d2c4', 0, 1.99, 0), sign('SHAKESPEARE', .6, .14, { bg: '#e6e0d2', c: INK, font: 'Serif', d: .01 }, 0, 1.5, .35),
    ...[-1, 1].map(q => C(.07, .08, .5, '#f1ede2', q * .09, 2.13, 0, 8)), C(.15, .24, .62, '#f1ede2', 0, 2.55, 0, 10), S(.14, '#f1ede2', 0, 3.34, 0, 1), rod([.14, 3.05, 0], [.3, 2.78, .2], .05, '#f1ede2'), rod([-.14, 3.05, 0], [-.34, 2.85, .1], .05, '#f1ede2'), B(.16, .7, .3, '#e6e0d2', -.45, 2.13, .05),
    ...N(8, i => { const a = i / 8 * TAU; return tube([[cos(a) * 1.55, .36, sin(a) * 1.55], [cos(a) * 1.25, .95, sin(a) * 1.25], [cos(a) * .85, .4, sin(a) * .85]], .018, '#bfe4ff!'); })).at(-.9, 0, -2.6);
  return G(bake(L, { cast: false }), front(-5.6, 4.6, 5.8, '#17161f', 'CINEMA', '#4aa8ff', 2.6), front(1.4, 4.6, 6.8, '#3a2a3a', 'CASINO', '#ff3b56', 2.8), front(5.8, 4.8, 6.6, '#20222c', 'THEATRE', '#ffd23f', 2.8), stat, sign('LEICESTER SQUARE W.C.2', 1.8, .28, { bg: '#ffffff', c: INK, font: 'InterX', b: .08, bc: INK }, 2.2, 1.9, -1.6, -.2), C(.04, .04, 1.9, '#23252f', 2.2, 0, -1.64),
    PR.post(2.6, -1.0, { h: 2.6 }), PR.post(-3.9, -3.4, { h: 2.6 }), PR.post(4.2, -3.8, { h: 2.6 }), ...[-4.6, -3.2, 3.3, 4.9].map((x, i) => PR.tree(x, -4.6 - (i % 2), { h: 2.4, c: '#27533a' })), S(.55, '#f4f1dc!', 3.6, 8.6, -9, 2), PR.bench(3.0, .2, { ry: -.6 }));
};
// the evidence wall for the MIT team
const fileWall = () => {
  const card_ = (draw, w, h, x, y, rz) => G(B(w + .04, h + .04, .02, '#efe8d4', 0, -h / 2 - .02, 0), texq(w, h, draw, 0, 0, .016, 0, { res: 460 }), S(.035, '#d3202f', 0, h / 2 - .04, .04, 1)).at(x, y, .02).rz(rz);
  const face = (sk, hair) => (g, W, H) => { g.fillStyle = '#8d93a8'; g.fillRect(0, 0, W, H); g.fillStyle = '#4a3040'; rr(g, W * .15, H * .66, W * .7, H * .5, W * .2); g.fill(); g.fillStyle = sk; rr(g, W * .27, H * .2, W * .46, H * .48, W * .12); g.fill(); g.fillStyle = hair; rr(g, W * .24, H * .13, W * .52, H * .17, W * .08); g.fill(); g.fillStyle = INK; for (const q of [-1, 1]) g.fillRect(W * (.5 + q * .1) - W * .03, H * .39, W * .06, H * .05); g.fillRect(W * .42, H * .56, W * .16, H * .02); };
  return G(up(G(B(5, 4, .15, '#6a4a30', 0, 0, -.12))), blinds(.7, 1.0, -.02, 2.4, .1),
    card_((g, W, H) => { g.fillStyle = '#f4efe0'; g.fillRect(0, 0, W, H); block(g, 'THE MIT', W * .05, H * .06, W * .9, H * .4, { font: 'Anton', c: INK }); block(g, 'BLACKJACK TEAM', W * .04, H * .5, W * .92, H * .4, { font: 'Anton', c: '#b8202c' }); }, 1.45, .6, 0, 2.55, -.02),
    ...[['#e9b896', '#3b2a20', -.62], ['#a86f4a', '#1c1717', 0], ['#f0cbb0', '#d9ac5a', .62]].map(([a, b, x], i) => card_(face(a, b), .46, .56, x, 1.72, (i - 1) * .06)),
    ...[-1, 0, 1].map(i => rod([i * .62, 1.95, .05], [0, 2.28, .05], .006, '#d3202f')),
    card_((g, W, H) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); block(g, 'LOW CARD +1    HIGH CARD −1', W * .05, H * .15, W * .9, H * .7, { font: 'Mono', c: INK }); }, 1.6, .3, 0, 1.06, .02));
};
const mirrorTex = (g, W, H, t) => {
  g.fillStyle = '#9fb6d6'; g.fillRect(0, 0, W, H); g.fillStyle = '#e9b896'; rr(g, W * .13, H * .2, W * .74, H * .72, W * .14); g.fill(); g.fillStyle = '#d9ac5a'; rr(g, W * .1, H * .07, W * .8, H * .2, W * .1); g.fill();
  g.fillStyle = INK; for (const q of [-1, 1]) { rr(g, W * (.5 + q * .18) - W * .14, H * .47, W * .28, H * .16, W * .04); g.fill(); } g.fillRect(W * .42, H * .5, W * .16, H * .03); g.fillRect(W * .4, H * .77, W * .2, H * .028);
  const k = abs(sin(t * 7)); g.fillStyle = '#3b2a20'; rr(g, W * .18, H * .385, W * .28, H * .05, 4); g.fill(); rr(g, W * .54, H * (.385 - .14 * k), W * .28, H * .05, 4); g.fill();
  g.strokeStyle = '#ff4b3a'; g.lineWidth = W * .025; g.beginPath(); g.moveTo(W * .9, H * .42); g.lineTo(W * .9, H * .22); g.moveTo(W * .87, H * .27); g.lineTo(W * .9, H * .21); g.lineTo(W * .93, H * .27); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(0, H * .5); g.lineTo(W * .5, 0); g.lineTo(W * .66, 0); g.lineTo(0, H * .66); g.fill();
};
const NAMES = { names: ['Zara', 'Trent'], s: [44, 29] };

export default { '818': {
  mood: 'nightin', title: 'HE COUNTS CARDS.\nSHE COUNTS HIM.', hook: 'strip', gap: { 17: 2.8 },
  end: { mode: '1v1', who: 'zar,tre', arm: ['mogpose', 'facepalm'], x: ['smug', 'sad'] }, stk: { '1v1': NAMES }, music: 'spy*.95',
  look: { key: [1.3, 1.1, .86], sky: [.25, .26, .42], ground: [.16, .12, .18], backc: [.45, .55, 1], bgt: [.02, .02, .07], bgb: [.09, .08, .18], vig: .7, bloom: .45 },
  cast: {
    tre: ['s2 h:quiff/blond t:hoodie/char l:black f:white w:1.08 txt:MIT', .98, .45, -42, { to: 'zar' }],
    zar: ['s5 h:bun/black t:vest/black/white/red l:black f:black lash', -.02, -.7, 6, { to: 'tre' }],
    ref: ['s3 h:crop/brown t:suit/slate/white/black l:char f:black', -1.3, .0, 46, { to: 'tre' }],
    w: ['s4 h:afro/black t:puffer/rust l:navy f:white', 61.4, -.2, -10, { to: 'cam' }],
  },
  set(s) {
    s.add(den(), table());
    const lm = s.prop('lamp', lampShade()); lm.at(.05, 2.55, -.1); lm.keep = 1;
    const cone = s.prop('cone', G(C(.02, .5, 1.5, '#ffe9b0+@.07', .05, 1.05, -.1, 20, { ds: true, cast: false }))); cone.keep = 1; cone.userData.beam = 1;
    // the cards: his two, then hers
    const lay = (n, red, x, z, ry) => { const q = G(PR.cardP(n, red, { w: .17 }).rx(-PI / 2)); q.at(x, 1.008, z).ry(ry); return q; };
    const h1 = s.prop('h1', G(lay('KH', 1, .36, .24, -.35), lay('QS', 0, .54, .28, -.45), lay('9C', 0, -.1, -.14, .05), lay('8D', 1, .09, -.15, -.05)));
    const h2 = s.prop('h2', G(lay('10H', 1, .36, .24, -.35), lay('6C', 0, .54, .28, -.45), lay('AS', 0, -.1, -.14, .05), lay('JD', 1, .09, -.15, -.05))); h2.visible = false;
    // his sunglasses and both eyebrows, so one can leave on its own
    const T_ = s.P.tre; T_.sp.brow = T_.skin;
    G(...[-1, 1].map(q => G(R(.135, .085, .022, '#0c0c12', 0, -.042, 0, .012), B(.03, .012, .004, '#ffffff', -.025, .012, .012).rz(.5)).at(q * .096, .03, .218)), B(.06, .016, .014, '#0c0c12', 0, .038, .218)).in(T_.head);
    const brow = q => { const b = R(.11, .032, .02, '#3b2a20', q * .098, .112, .222, .008); b.in(T_.head); return b; }; const br = [brow(-1), brow(1)];
    // the eyebrow that is all that is left above the table
    const lone = s.prop('brow', G(...N(8, i => R(.085, .082 - abs(i - 3) * .014, .06, '#a8742e', -.22 + i * .062, -.04 + .07 * sin((i + .5) / 8 * PI) + i * .004, 0, .02).rz(cos((i + .5) / 8 * PI) * .55)))); lone.visible = false; lone.keep = 1;
    G(hat()).at(0, .2, -.02).rz(-.12).in(s.P.ref.head);
    s.prop('deck', G(...N(6, i => R(.12, .012, .17, i % 2 ? '#f4f1ec' : '#8a1f2f', 0, i * .012, 0, .003))), [0, -.02, .09, .3, 0, 0]).at(-.3, 1.0, -.2);
    // the mirror
    const mf = texq(.5, .62, mirrorTex, 0, 0, .032, 0, { res: 560, dyn: 1, glow: 1 }); const mir = s.prop('mir', G(R(.58, .7, .05, BRASS, 0, -.35, 0, .08), mf, C(.035, .045, .3, BRASS, 0, -.64, 0, 10))); mir.visible = false; mir.keep = 1;
    // the photo of him at eight
    const ph = s.prop('kid', G(B(.66, .8, .04, BRASS, 0, -.4, 0), texq(.58, .72, (g, W, H) => { g.fillStyle = '#c9b48c'; g.fillRect(0, 0, W, H); g.fillStyle = '#5a4a3a'; rr(g, W * .2, H * .62, W * .6, H * .4, W * .2); g.fill(); g.fillStyle = '#e9b896'; rr(g, W * .24, H * .2, W * .52, H * .46, W * .2); g.fill(); g.fillStyle = '#d9ac5a'; rr(g, W * .22, H * .13, W * .56, H * .17, W * .1); g.fill(); g.fillStyle = INK; for (const q of [-1, 1]) g.fillRect(W * (.5 + q * .12) - W * .1, H * .36, W * .2, H * .09); g.fillRect(W * .4, H * .55, W * .2, H * .016); block(g, 'TRENT, AGE 8', W * .06, H * .85, W * .88, H * .12, { font: 'Hand', c: INK }); }, 0, 0, .026, 0, { res: 600 }))); ph.at(20, 1.4, 0);
    s.add(up(G(B(4, 3.4, .15, '#3a2a3a', 20, 0, -.4))), blinds(20.6, .9, -.3, 1.6, .1));
    s.add(fileWall().at(-20, 0, 0), PR.floor(6, 5, '#2a1f26').at(-20, -.002, 0));
    // the 1v1 on the big screen at the back of the room
    const scr = texq(1.12, 2.0, (g, W, H) => { const c = s.ctl(s.now || 0); const q = c.on('duel2') ? c.cue('duel2') : c.cue('duel'); U.screen(g, W, H, '1v1', Math.max(0, q), NAMES); }, 0, 1.55, .075, 0, { res: 520, glow: 1, dyn: 1 });
    const pan = s.prop('pan', G(R(1.26, 2.16, .13, INK, 0, .47, 0, .03), B(.16, .47, .1, BRASS), B(.7, .05, .45, BRASS), scr)); pan.at(0, 0, 1.6); pan.visible = false;
    // onlookers
    const crowd = [['s2 h:bob/black t:sweater/wine l:char', -1.9, -1.5, 30], ['s6 h:crop/black t:coat/teal l:navy'.replace('coat', 'hoodie'), -.95, -2.1, 10], ['s1 h:pony/ginger t:hoodie/black l:black', 1.0, -2.0, -15], ['s4 h:afro/black t:tee/yellow l:navy', 2.0, -1.3, -40], ['s7 h:bun/black t:hoodie/lilac l:char', 2.5, .0, -70]].map(([sp, x, z, y]) => s.extra(sp, x, z, y, { act: 'still' }));
    s.add(square().at(60, 0, 0));
    s.cams.sq = { eye: [60.3, 1.5, 7.2], look: [60, 2.9, -6], fov: 52, deep: 70 }; s.cams.bard = { eye: [60.6, 1.3, 3.4], look: [59.1, 2.2, -2.8], fov: 44, deep: 60 }; s.cams.door = { eye: [60, 1.6, -.4], look: [60, 1.7, -7], fov: 46, deep: 60 };
    s.cams.pave = { eye: [61.0, 1.6, 3.8], look: [60.9, 1.45, -2], fov: 42, deep: 50 };
    s.cams.wide = { eye: [.2, 1.85, 4.7], look: [0, 1.25, -.4], fov: 46, deep: 30 }; s.cams.high = { eye: [-1.9, 3.0, 3.0], look: [.1, 1.0, -.3], fov: 46, deep: 30 }; s.cams.felt = { eye: [.2, 2.85, 1.35], look: [.2, 1.0, .04], fov: 42, deep: 30 }; s.cams.low = { eye: [.1, 1.2, 3.4], look: [.3, 1.35, -.1], fov: 46, deep: 30 };
    s.cams.files = { eye: [-20, 1.75, 4.4], look: [-20, 1.8, 0], fov: 40, deep: 30 }; s.cams.mirr = { eye: [.45, 1.65, 3.5], look: [.45, 1.5, .1], fov: 40, deep: 20 }; s.cams.edge = { eye: [.9, 1.45, 2.7], look: [.72, 1.2, 0], fov: 29, deep: 20 };
    return (t, c) => {
      s.now = t; const wig = c.on('wig') && !c.on('gone'), gone = c.on('gone'), tell = c.cue('tell');
      // the tell: tiny at first, then it goes off on its own
      br[1].position.y = .112 + (wig ? .085 * abs(sin(t * 7)) : tell >= 0 && tell < 1.2 ? .045 * abs(sin(tell * 11)) : 0);
      const k = gone ? eio(cl(c.cue('gone') / 1.0)) : 0; sizeOf(T_, lerp(1.04, .42, k)); const big = c.on('small');
      lone.visible = gone && c.cue('gone') > .5; lone.position.set(.72, 1.24 + .13 * abs(sin(t * (c.on('shout') ? 13 : 6))), .05); lone.rotation.set(0, -.3, .12 * sin(t * 6));
      lm.visible = cone.visible = (!c.on('top') || c.on('untop')) && (!c.on('top2') || c.on('untop2'));
      const m_ = gone ? eio(cl(c.cue('gone') / .8)) : 0; T_.root.position.set(lerp(T_.cur.x, .8, m_), 0, lerp(T_.cur.z, -.55, m_));
      for (const b of crowd) b.visible = !(c.on('solo') && !c.on('unsolo'));
      h1.visible = !c.on('next'); h2.visible = c.on('next');
      mir.visible = c.on('mir') && !c.on('unmir'); mir.position.set(.33, 1.47, .5); mir.rotation.set(0, .08, -.05);
      pan.visible = (c.on('duel') && !c.on('unduel')) || (c.on('duel2') && !c.on('unduel2'));
      s.P.w.root.visible = c.on('wit') && !c.on('unwit');
    };
  },
  shots: `
1 cam sq push | | #boom
.@Leicester cam bard orbit long | - | pop:LEICESTER SQUARE~white~1100~100 ; #wind:.4
.@midnight cam door push long | - | pop:00:00~blue~360~200 ; #church
.@MIT's ms tre y12 push | tre:mog+mogpose | tag:tre~CARD COUNTER
2 mcu ref y-20 dutch | ref:sus+jab | #whistle
3 cu tre y20 | tre:mogsmirk+mogpose | #swish
4 ms tre y-22 crash | tre:flat+rest+look>ref | pop:MIT~white~420~200 ; #ding
5 cam files push long | - | #paper
.@They cam files d.78 u-.2 long pull | - | pop:THEY COUNTED CARDS~yellow~360~100 ; #cards
6 ms tre push | tre:mog+mogpose | tag:tre~TRENT~MIT
.@Chadlite cu tre | tre:mog+jaw | tier:CHADLITE~300 ; #rankup
.@Sunglasses xcu tre y25 static | tre:mog+level | pop:INDOORS. 00:00~yellow~360~120 ; #tick
.@practising ins kid d1.15 y8 long | - | #shutter
.@mum's ins kid d.9 y-6 long | - | pop:SMILES SEEN: 0~white~360~120 ; #sad:.5
7 cam high long push | tre:mogsmirk+mogpose, ref:wow+gasp2 | crowd:gasp ; #gasp
8 ms zar y10 push | zar:flat+hold=deck+hold+look>cam | tag:zar~ZARA~IMPERIAL
.@deals cu zar y-20 | zar:focus+hold | #cards
.@lecture mcu zar y15 crash | zar:tired+hold | pop:LECTURE: 09:00~white~360~120 ; #clock
9 cu ref y20 | ref:flat+shrug | tier:MTN~300 ; #over
10 cam felt long push | zar:flat+desk+look>tre | !top ; pop:TRENT WINS~green~360~150 ; #right
.@light low tre y22 push | tre:mog+mogpose+slowturn | #spark
.@second cam felt d.8 u.05 long | - | !next ; pop:AND AGAIN~green~360~150 ; #coin
11 cu tre y-18 push | tre:mog+cross+look>zar | !untop ; #swish
12 cu zar y18 | zar:smug+desk+look>tre | !tell ; #tick
13 xcu tre crash | tre:mogpain+look>zar | !tell ; #heart
14 mcu zar y-22 push | zar:smug+chin | !tell
.@toilet ms tre y15 static long | tre:nerv+rest+tremble | !tell ; pop:WC?~yellow~360~180 ; #squeak
15 cu tre y28 crash | tre:shock | #scratch
16 cu zar y24 long push | zar:smug+point>tre | #riser
.@eyebrow mcu zar y16 | zar:smug+point>tre | #ding
16@end+.1 cam mirr static long | zar:smug+show+look>tre, tre:shock+rest+look>zar | !mir ; !wig ; #swoop
16@end+.75 cam mirr d.9 static long | tre:mogpain | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
17 cam wide y-14 long push | tre:scared+headhold, zar:smug+cross, ref:wow+gasp2 | !unmir ; crowd:gasp ; #gasp
18 cam pave push long | w:wow+talk | !wit ; tag:w~A WITNESS ; #shutter
.@across cam pave d1.5 y-16 long | w:wow+present | pop:LEICESTER SQUARE~white~360~100 ; #swish
.@left cam pave long | w:walk>64.6/-.6~2.2+shock | #whoosh
19 cu ref crash | ref:shock+gasp+look>cam | !unwit ; tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low zar y-18 push | zar:smug+mogpose | tier:CHAD~300 ; #rankup ; conf
20 cam wide d.85 x.3 long push | zar:flat+desk+look>tre, ref:flat+rest+look>brow, tre:scared+reachup | !gone ; #slidedown
.@There's cam edge long push | - | !solo ; #boing
21 cam edge d.85 y-18 shake long | tre:rage+fist | !shout ; #squeak ; #squeak@faces
22 ins pan d.9 y8 long push | zar:smug+desk, ref:flat+rest | !duel ; !unsolo ; #ding
.@She#1 ins pan d.74 u-.1 static long | - | #level
.@She's cu zar y25 long | zar:happy+hips+look>cam | !unduel ; #bell
23 low zar y20 orbit long | zar:smug+mogpose+look>cam | #harp
.@practice cam felt d1.1 y20 long | - | !top2 ; #cards
24 ins pan d.82 y-14 long push | - | !duel2 ; !untop2 ; #ding
.@No ins pan d.7 u-.2 y-8 static long | - | pop:NO EYEBROWS~yellow~330~110 ; #pop
`,
} };
