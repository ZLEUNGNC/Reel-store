// RN31: market day, the whole square on Climb. Everyone else: fast, shaky cuts. Renn: hidden until his turn, then the town freezes, the camera gets low and slow, and the board bows.
import { PR, U, G, B, R, C, S, T, D, sign, texq, block, poly, stall, bunting, flag, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade, rod } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const NV = '#0e1330', SW = 4.6, SH = 5.06, SY = 3.0, SZ = -8, NS = 8;   // the big screen: size, bottom, depth, strips it bends in
const D31 = {};
D31.RN31 = {
  mood: 'day', look: { key: [1.3, 1.14, .9], sky: [.56, .64, .86], ground: [.42, .34, .30], bgt: [.34, .58, .98], bgb: [.86, .94, 1] },
  title: 'NEVER LET HIM\nGO *LAST*', music: 'lofi*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', word: 'CLIMB', wordfor: 'for an invite',
  gap: { 3: .2, 4: .2, 5: .2, 6: .3, 7: .6, 8: .5, 9: .5, 10: 3.2, 11: 1.6, 12: 1.0, 13: 1.1, 14: .4 },
  end: { mode: 'climb', who: 'renn,c', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { per: .8 },
  cast: {
    renn: [RENN, 0, 1.2, 0, { arm: 'inpockets', x: 'flat' }],
    a: ['s2 h:mop/ginger t:hoodie/#d8392f l:navy f:white', -1.55, .1, 25, { to: 'renn' }],
    b: ['s5 h:crop/black t:shirt/#e3a12e l:char f:black goatee', 1.6, 0, -25, { to: 'renn' }],
    c: ['s4 h:pony/black t:sweater/#6a3fa0 l:black f:white lash', .95, -1.5, -10, { to: 'renn' }],
    nan: ['s8 h:bun/white t:sweater/#e27aa8 l:brown f:brown g lash', -1.45, -1.5, 14, { to: 'renn' }],
  },
  set(s) {
    const r = rng('rn31');
    // the square: cobbles, gabled houses round three sides, the town hall at the back
    s.add(PR.floor(50, 56, '#c9b7a2').at(0, 0, -8));
    s.add(...N(260, i => { const x = (i % 20) * .62 - 5.9 + (Math.floor(i / 20) % 2) * .31, z = 4.5 - Math.floor(i / 20) * .9; return B(.5, .008, .7, ['#bda994', '#d3c2ad', '#b7a290'][(i * 7) % 3], x, 0, z, { cast: false }); }));
    const WC = ['#e8735a', '#f2c14e', '#6fb2a8', '#e9e0cc', '#8d9fd6', '#d98aa8'], RC = ['#7a3b34', '#40566e', '#5c4a3c'];
    const gable = (x, z, ry, h, c, roof) => { const g = G(B(1.9, h, 1.2, c), poly([[-1.02, 0], [1.02, 0], [0, 1.15]], 1.3, roof, 0, h, 0), ...N(Math.floor((h - 1.2) / .9) * 2, i => G(B(.42, .55, .04, '#fff8e8', 0, 0, 0), B(.34, .47, .05, '#4a6a9a', 0, .04, .004)).at((i % 2 - .5) * .85, 1.35 + Math.floor(i / 2) * .9, .6)), B(.5, .9, .05, shade(c, .55), 0, 0, .6)); g.position.set(x, 0, z); g.rotation.y = ry; s.add(g); };
    [-9.3, -7.3, -5.3, 5.3, 7.3, 9.3].forEach((x, i) => gable(x, -10.6, 0, 4.2 + (i * 5 % 4) * .7, WC[i], RC[i % 3]));
    [-6.6, -4.6, -2.6, -.6, 1.4].forEach((z, i) => [-1, 1].forEach(q => gable(q * 7.2, z, -q * PI / 2, 3.4 + ((i * 3 + q + 5) % 4) * .6, WC[(i * 2 + (q > 0)) % 6], RC[(i + (q > 0)) % 3])));
    s.add(B(7.4, 8.9, .8, '#efe2c6', 0, 0, SZ - .75), B(7.8, .3, 1.0, '#c9a878', 0, 8.9, SZ - .7), poly([[-3.9, 0], [3.9, 0], [0, 2.2]], 1.0, '#7a3b34', 0, 9.2, SZ - .7), D(.6, '#fffdf2!', 0, 10.0, SZ - .15, 24), B(.05, .46, .02, NV, 0, 10.0, SZ - .13), B(.34, .05, .02, NV, .15, 9.98, SZ - .13), ...[-3.2, 3.2].map(x => C(.24, .28, 8.9, '#fff8e8', x, 0, SZ - .2, 12)), B(1.6, 2.4, .1, '#6a4a3a', 0, 0, SZ - .33));
    s.add(sign('JANE STREET', 4.2, .72, { bg: '#141414', c: '#ffffff', font: 'InterX', d: .12, res: 150, glow: 1 }, 0, SY - .5, SZ + .1));
    s.add(...[-1, 1].map(q => flag('JANE STREET', '#141414', 1.15, .4, 3.1).at(q * 3.4 - (q > 0 ? 1.2 : 0), 0, -4.6)));
    s.add(bunting(-6.5, 6.5, 8.9, -4.4, undefined, 24), bunting(-6.5, 6.5, 9.6, -1.8, ['#ffd23f', '#2f5bff', '#ffffff', '#e0383e'], 24));
    s.add(stall(-4.5, -3.2, { c: '#c8322b', ry: .7 }), stall(4.5, -3.4, { c: '#2f7d4a', ry: -.7 }), stall(-4.9, .2, { c: '#2a54e8', ry: 1.2 }));
    s.add(G(C(1.0, 1.1, .45, '#a8a4b0', 0, 0, 0, 20), C(.86, .86, .06, '#5fb0e0', 0, .41, 0, 20), C(.14, .2, 1.1, '#a8a4b0', 0, .4, 0, 10), C(.42, .18, .18, '#b8b4c0', 0, 1.45, 0, 16), S(.13, '#d9a92f', 0, 1.76, 0, 1)).at(3.7, 0, -.9));
    // everyone has a phone out
    const phone = () => G(B(.13, .23, .022, '#15161d', 0, 0, 0), B(.11, .2, .004, '#3b5bff!', 0, .015, .014), B(.08, .03, .004, '#ffffff!', 0, .14, .018));
    const SP = [[-2.7, -.5], [-3.3, -1.9], [-2.6, -3.1], [-1.7, -3.6], [-.6, -4.4], [.6, -4.0], [1.8, -3.5], [2.8, -2.6], [2.5, -1.0], [3.0, .5], [-3.4, 1.0], [-3.9, -4.6], [-2.4, -5.3], [-1.1, -5.9], [1.2, -5.6], [2.6, -5.0], [3.9, -4.7], [5.1, -1.8], [-5.4, -1.7], [2.3, 1.7], [-2.5, 1.9], [0, -6.4]];
    const HC = ['#2f7f86', '#24346b', '#b5283a', '#e2702d', '#3f8f4a', '#6e1f35', '#9aa3b8'];
    SP.forEach(([x, z], i) => { const b = s.extra(`s${1 + i % 8} h:${['crop', 'bob', 'curly', 'side', 'bun'][i % 5]}/${['black', 'brown', 'blond', 'ginger', 'grey'][i * 3 % 5]} t:sweater/${HC[i % 7]} l:${['navy', 'char', 'brown'][i % 3]}`, x, z, Math.atan2(-x, 2.2 - z) * 180 / PI, { arms: 0, act: ['jump', 'nod', 'sway', 'dance', 'idle', 'nod'][i % 6] });
      for (const q of [-1, 1]) b.b.add(rod([q * .27, .5, 0], [q * .25, .27, .14], .055, HC[i % 7], 5), rod([q * .25, .27, .14], [q * .08, .4, .34], .05, HC[i % 7], 5));
      const ph = phone(); ph.position.set(0, .34, .37); ph.rotation.y = PI; b.b.add(ph); });
    const held = ['a', 'b', 'c', 'nan'].map(k => { const ph = phone(); ph.position.set(0, -.03, .05); s.P[k].arms[1].grip.add(ph); return ph; });
    // their scores, over their heads
    const call = (k, tx, n, w) => { const q = sign(tx, .78, .46, { bg: '#ffd23f', c: NV, font: 'Anton', b: .08, bc: NV, d: .05, res: 220, glow: 1 }, 0, 0, 0); s.add(q); return { q, k, t: s.wt(n, w) }; };
    const calls = [call('a', '31!', 3), call('b', '34!', 4), call('c', '40!', 5), call('nan', '38', 6, 'thirty')];
    // ---- the screen, in strips so it can bow
    const A = { n7: s.wt(7), go: s.wt(9), sx: s.wt(9, 'Sixty'), lb: s.wt(10), bow: s.wt(10, 'bowed') };
    const fin = (g, w, h, t, t0, score, right) => U.screen(g, w, h, 'climb', t - t0 + .6, { done: 0, score, right, rate: 0, clock: 0 });
    const board = (g, w, h) => { const u = w / 400; g.fillStyle = '#eef1ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2c46d8'; g.fillRect(0, 0, w, 84 * u); g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = `${38 * u}px Bricolage`; g.fillText('▲ Climb leaderboard', 200 * u, 44 * u);
      [['priya_x', 40], ['nan_1948', 38], ['tomm0', 34], ['ella99', 31], ['raj.p', 27]].forEach(([n, p], i) => { const y = (104 + i * 65) * u; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(18 * u, y, 364 * u, 56 * u, 12 * u); g.fill(); g.fillStyle = i < 3 ? ['#e0a526', '#a9b4c6', '#c98455'][i] : '#14213d'; g.font = `${28 * u}px InterX`; g.textAlign = 'left'; g.fillText(String(i + 1), 36 * u, y + 29 * u); g.fillStyle = '#14213d'; g.fillText(n, 82 * u, y + 29 * u); g.textAlign = 'right'; g.fillStyle = '#2f5bff'; g.fillText(String(p), 362 * u, y + 29 * u); }); };
    const draw = (g, w, h, t) => {
      if (t >= A.lb) return board(g, w, h);
      if (t >= A.sx) return U.screen(g, w, h, 'climb', 21 + t - A.sx, { per: 1, done: 20.5, score: 60, right: 20, rate: 1.6 });
      if (t >= A.go) { const x = cl((t - A.go) / (A.sx - A.go)) * 19.9, i = Math.floor(x); return U.screen(g, w, h, 'climb', i + .6 + .38 * (x - i), { per: 1, rate: 1.6 }); }
      if (t >= A.n7) return U.screen(g, w, h, 'climb', 0, { per: 1 });
      for (let i = calls.length - 1; i >= 0; i--) if (t >= calls[i].t) { const [p, n] = [[31, 11], [34, 12], [40, 14], [38, 13]][i]; return fin(g, w, h, t, calls[i].t, p, n); }
      U.screen(g, w, h, 'climb', t, { per: .7, wrong: 1, rate: 3 });
    };
    const strips = []; let base = G(); base.position.set(0, SY, SZ); s.prop('scr', base);
    for (let i = 0, par = base; i < NS; i++) { const h = SH / NS, seg = G(B(SW + .3, h + .004, .14, NV, 0, 0, -.08), texq(SW, h + .006, (g, w, hh, t) => { const H = hh * SH / (h + .006); g.save(); g.translate(0, -H * (NS - 1 - i) / NS); draw(g, w, H, t); g.restore(); }, 0, h / 2, .004, 0, { glow: 1, dyn: 1, res: 125 })); if (i) seg.position.y = h; par.add(seg); par = seg; strips.push(seg); }
    s.add(...[-2.1, 2.1].map(x => B(.2, SY, .2, '#5a4a3a', x, 0, SZ - .1)));
    // paper and petals in the air: they hang there when the town freezes
    const bits = N(110, i => { const m = B(.07, .09, .012, ['#ffd23f', '#ffffff', '#2f5bff', '#e0383e'][i % 4], 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 11, y: r() * 6, z: -6 + r() * 9, v: .5 + r() * .8, p: r() * 9 }; });
    s.mark('rn', 0, 1.2, 0);
    s.cams.sq = { eye: [0, 3.0, 10.5], look: [0, 3.5, -5], fov: 50, deep: 60 };
    s.cams.air = { eye: [5.5, 8.5, 9], look: [0, 2.0, -4], fov: 48, deep: 60 };
    s.cams.scr = { eye: [-.4, 2.2, 4.5], look: [0, 5.3, SZ], fov: 38, deep: 40 };
    s.cams.left = { eye: [1.6, 2.2, 4.6], look: [-2.8, 1.3, -2.4], fov: 44, deep: 30 };
    s.cams.right = { eye: [-1.8, 2.0, 4.4], look: [2.6, 1.4, -2.4], fov: 44, deep: 30 };
    s.cams.crowd = { eye: [.3, 4.2, 6.5], look: [0, 1.0, -2.6], fov: 48, deep: 30 };
    s.cams.quiet = (t, lt, k) => ({ eye: [lerp(-1.3, 1.3, eio(k)), .75, 8.2], look: [0, 3.4, -6], fov: 50, deep: 60 });
    s.cams.fill = (t, lt, k) => ({ eye: [lerp(-.35, .35, k), 1.5, lerp(6.9, 6.1, eio(k))], look: [0, 4.55, SZ], fov: 39, deep: 50 });
    s.cams.bow = (t, lt, k) => ({ eye: [lerp(7.6, 6.8, eio(k)), 2.3, lerp(10.4, 11, k)], look: [-2.3, 4.0, -7], fov: 52, deep: 60 });
    s.sfx.push({ n: 'gong', t: A.sx }, { n: 'level', t: A.sx }, { n: 'creak', t: A.bow }, { n: 'boom', t: A.bow + .9, g: .8 });
    for (let i = 0; i < 20; i += 2) s.sfx.push({ n: 'tick', t: A.go + .1 + i * (A.sx - A.go - .1) / 20, g: .6 });
    // he isn't in the picture at all until "Then it was his turn". While he has his go (and says his line) the town holds its breath
    const show = s.wt(7) - .08, HOLD = [[show, s.wt(11) - .08], [s.wt(12) - .08, s.wt(13) - .08]];
    return (t, c) => {
      s.P.renn.root.visible = t >= show;
      const hold = HOLD.find(([a, b]) => t >= a && t < b);
      let t0 = t; if (hold) { t0 = hold[0]; s.extrasTick(t0); }   // crowd and paper stop where they were
      bits.forEach(o => { const y = ((o.y - t0 * o.v) % 6 + 6) % 6; o.m.position.set(o.x + .25 * sin(t0 * 1.3 + o.p), y, o.z); o.m.rotation.set(t0 * 3 + o.p, o.p, t0 * 2); });
      calls.forEach(o => { const p = s.P[o.k]; o.q.visible = t >= o.t && t < A.n7; o.q.position.set(p.root.position.x, 2.38 + .05 * abs(sin(t * 9)), p.root.position.z + .1); o.q.scale.setScalar(Math.max(.01, back((t - o.t) / .25))); });
      // the bow: every strip leans a little further than the one under it
      const k = eio((t - A.bow) / 1.1); strips.forEach((q, i) => { q.rotation.x = i ? .175 * k : 0; }); base.scale.setScalar(t >= A.sx && t < A.sx + .6 ? 1 + .05 * Math.exp(-(t - A.sx) * 6) : 1);
      const p = s.P.renn; p.straw.rotation.x = t >= A.sx && t < A.sx + .9 ? -.12 * sin((t - A.sx) * 17) * (1 - (t - A.sx) / .9) : 0;
    };
  },
  shots: `
1 cam sq crash hand | a:cheer+laugh, b:fist+happy, c:phone+smile, nan:phone+smile | #whoosh
.@town cu a crash hand | - | #pop
.@never cam scr whip hand | - | #pop
.@let mcu nan crash hand | nan:phone+grin | #pop
.@go cu b whip hand | b:phone+star | #pop
2 cam air crash hand | - | #crowd:.6
.@playing cam scr crash hand | - | #ding
.@Forty-five cu c crash hand | c:phone+sus | #tick
.@seconds cam left whip hand | a:phone2 | #tick
.@Plus cam scr hand snap | - | #right
.@three mcu b crash hand | b:fist+happy | #pop
.@minus cam right whip hand | b:facepalm+cringe | #wrong:.6
.@one mcu nan whip hand | nan:phone+sus | #pop
3 mcu a crash hand | a:cheer+laugh | #cheer:.5
4 mcu b crash hand | b:pointup+grin | #horn:.5
5 mcu c crash hand | c:pointcam+smug | #ding
.@Beat cam sq whip hand | a:cheer, b:fist, c:hips+proud | #whoosh
6 cam crowd crash hand | a:phone2+happy, b:cheer+laugh | #crowd:.7
.@everywhere cam left whip hand | a:fist+happy | #pop
.@Shouting cu a crash hand | a:cheer+laugh | #pop
.@Somebody's cam scr hand snap | - | #ding
.@nan mcu nan crash hand | nan:fist+proud | #pop
.@thirty cu nan whip hand | nan:phone+smug | #boing
.@end+.05 cam right whip hand | b:phone+happy | #whoosh
7 low renn orbit long f26 | a:rest+sus+look>renn, b:rest+sus+look>renn, c:rest+worry+look>renn, nan:rest+sus+look>renn | #heart
8 cam quiet long | renn:flat | -
9 cam fill long | a:shock, b:shock, c:gasp, nan:shock | -
.@end+.5 low renn orbit- long f28 | renn:smug | -
10 cam bow long | a:shock+gasp2, c:shock, nan:star | -
11 mcu c crash hand | c:beg+worry | #pop
.@again cu b whip hand | b:phone+scared | #pop
.@end+.1 cam sq crash hand | - | #whoosh
12 xcu renn static dutch long | renn:smug | #ding
13 cam crowd crash hand | a:cheer+laugh, b:cheer+happy, c:slowclap+happy, nan:clap+grin | #cheer:.6
.@why cu nan whip hand | nan:fist+grin | #pop
14 cam scr crash hand | - | #ding
.@finish mcu c whip hand | c:phone+smile | #pop
`,
};
export default D31;
