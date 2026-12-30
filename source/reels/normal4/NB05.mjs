// NB05: the Tooth Fairy skips Citadel. A child's room in moonlight, a portfolio manager who never sleeps, then a market in teeth.
import { G, B, R, C, S, T, poly, sign, texq, block, N, rng, rr, sin, cos, abs, PI, TAU, cl, lerp, eo, back } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const PMX = 20, MKT = 40;   // the manager's flat, the tooth exchange
const tooth = (k = 1, c = '#fffdf5') => { const g = G(R(.13, .1, .1, c, 0, .08, 0, .035), ...[-1, 1].map(q => C(.032, .008, .1, c, q * .035, -.015, 0, 7).rz(-q * .14)), S(.033, c, -.032, .175, 0, 1), S(.033, c, .032, .175, 0, 1)); g.scale.setScalar(k); return g; };
// a bedroom wall with a real hole in it for the window
const holed = (x, z, c, x0, x1, y0, y1, frame) => [B(x0 + 3.5, 4.6, .14, c, x + (x0 - 3.5) / 2, 0, z), B(3.5 - x1, 4.6, .14, c, x + (x1 + 3.5) / 2, 0, z), B(x1 - x0, y0, .14, c, x + (x0 + x1) / 2, 0, z), B(x1 - x0, 4.6 - y1, .14, c, x + (x0 + x1) / 2, y1, z),
  ...[x0, x1].map(a => B(.07, y1 - y0, .2, frame, x + a, y0, z)), ...[y0 - .06, y1].map(b => B(x1 - x0 + .2, .08, .28, frame, x + (x0 + x1) / 2, b, z))];
const D = {};
D.NB05 = {
  mood: 'night', look: { key: [.95, .95, 1.18], sky: [.44, .46, .70], ground: [.30, .26, .36], bgt: [.04, .05, .17], bgb: [.20, .22, .46], exp: 1.14 },
  title: 'WHY THE TOOTH FAIRY\n*SKIPS CITADEL*', music: 'spy*.75',
  end: { mode: 'oa', who: 'tf,pm', arm: ['present', 'cross'], x: ['happy', 'smug'] }, stk: { per: .9 },
  cast: {
    tf: ['s3 h:bun/blond t:dress/pink/white f:white lash', -.55, -.75, 20, { y: .35, to: 'cam' }],
    pm: ['s4 h:slick/black t:tee/white l:navy firm:CITADEL bags', PMX + .15, -.35, -8, { base: 'sit', seat: .55, x: 'sleep', to: 'tf' }],
  },
  set(s) {
    const r = rng('nb05');
    // ---- the child's room
    s.add(...N(16, i => B(.42, .1, 7, i % 2 ? '#6b4a58' : '#614252', -3.2 + i * .43, -.1, .9)));
    s.add(...holed(0, -1.8, '#4b5a96', -.35, 1.35, 1.05, 3.0, '#e9e4f4'));
    for (let i = 0; i < 46; i++) { const x = -3.2 + r() * 6.4, y = .3 + r() * 3.9; if (x > -.55 && x < 1.55 && y > .85 && y < 3.2) continue; s.add(S(.028, '#ffe9a8!', x, y, -1.71, 0)); }
    // outside: the moon, stars, the city, and one tower with its name lit
    const outside = (x, big) => { s.add(B(9, 8, .05, '#101a48!', x + .4, -1, -5.2, { cast: false }), ...N(46, () => B(.035, .035, .02, '#ffffff!', x - 2 + r() * 5, 1.2 + r() * 3.4, -5.1, { cast: false })));
      s.add(S(.36, '#fff3c4!', x - .05, 3.15, -4.9, 2), ...N(9, i => { const h = .9 + r() * 1.2; return G(B(.5, h, .2, i % 2 ? '#27305e' : '#313a6c'), ...N(6, j => B(.07, .09, .02, '#ffd87a!', -.12 + (j % 2) * .22, h - .25 - Math.floor(j / 2) * .26, .11))).at(x - 2 + i * .55, 0, -4.4); }));
      s.add(B(1.25 * big, 2.0, .4, '#1d2450', x + .72, 0, -3.7), ...N(12, j => B(.14, .12, .02, '#ffd87a!', x + .72 - .36 + (j % 4) * .24, .75 + Math.floor(j / 4) * .24, -3.49)), sign('CITADEL', 1.3 * big, .46 * big, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .08, glow: 1 }, x + .72, 2.04, -3.45)); };
    outside(0, 1);
    // the bed, the child, the tooth
    s.add(G(R(1.15, .34, 1.9, '#7a5238', 0, .1, 0, .04), R(1.05, .2, 1.8, '#e9e4f4', 0, .4, 0, .08), B(1.25, 1.0, .1, '#7a5238', 0, 0, -.98), R(.72, .17, .45, '#ffffff', 0, .58, -.6, .08), S(.2, '#e8b48c', 0, .86, -.55, 1), S(.205, '#6a4028', 0, .93, -.6, 1).sc(1.05, .8, 1), ...[-1, 1].map(q => B(.07, .014, .01, '#2a1a16', q * .075, .85, -.355)), R(1.1, .26, 1.15, '#e2708f', 0, .52, .32, .12), ...N(8, i => S(.05, '#ffd23f', -.34 + (i % 3) * .34, .79, -.05 + Math.floor(i / 3) * .38, 0).sc(1, .25, 1))).at(-1.25, 0, -.35));
    const bt = tooth(1.3); s.prop('bt', bt).at(-.82, .66, -.78);
    s.add(G(S(.19, '#b98252', 0, .2, 0, 1), S(.14, '#b98252', 0, .46, 0, 1), ...[-1, 1].map(q => S(.055, '#b98252', q * .1, .58, 0, 1)), ...[-1, 1].map(q => S(.018, '#1b1626', q * .05, .49, .13, 0))).at(1.5, 0, -1.3), R(.55, .6, .45, '#6a4a7a', 1.45, 0, -.3, .04), S(.12, '#ffd9a0!', 1.45, .74, -.3, 1), C(.09, .12, .08, '#8a5a34', 1.45, .6, -.3, 10));
    // ---- the manager's flat: black and grey, a bed, screens that never go off
    s.add(B(7, .1, 7, '#2b2e3a', PMX, -.1, .9));
    s.add(...holed(PMX, -1.8, '#3a3f52', -2.0, -.45, .5, 3.3, '#14161f'));
    outside(PMX - 1.75, .95);
    s.add(G(R(2.1, .36, 2.0, '#1b1d27', 0, .05, 0, .04), R(2.0, .18, 1.9, '#d9dbe6', 0, .38, 0, .07), B(2.2, 1.35, .12, '#1b1d27', 0, 0, -1.02), R(.6, .2, .4, '#ffffff', .55, .56, -.65, .09), R(.6, .2, .4, '#ffffff', -.55, .56, -.65, .09), R(2.04, .24, .95, '#4a5068', 0, .5, .55, .11)).at(PMX + .15, 0, -.45));
    const scr3 = (x, y, seed) => { const q = rng('m' + seed); const P = N(9, () => q()); return G(B(.66, .46, .05, '#0d0f18', 0, -.02, 0), texq(.6, .4, (g, w, h) => { g.fillStyle = '#08131c'; g.fillRect(0, 0, w, h); g.strokeStyle = seed % 2 ? '#4be08a' : '#ff6a5a'; g.lineWidth = h * .035; g.beginPath(); P.forEach((v, i) => g.lineTo(w * i / 8, h * (.15 + .7 * v))); g.stroke(); }, 0, .21, .03, 0, { glow: 1, res: 260 })).at(x, y, -1.68); };
    s.add(scr3(PMX + .2, 2.35, 1), scr3(PMX + .92, 2.35, 2), scr3(PMX + .2, 1.83, 3), scr3(PMX + .92, 1.83, 4));
    s.add(sign('CITADEL', .9, .28, { bg: '#ffffff', c: '#1b1626', font: 'InterX', d: .03, glow: 1 }, PMX + .55, 3.05, -1.7));
    const mt = tooth(1.15); s.prop('mt', mt, [0, .02, .1, 0, 0, 0, 1]).at(PMX + .72, .57, -.84);
    const coin = G(C(.14, .14, .035, '#d9a92f', 0, 0, 0, 20).rx(PI / 2), texq(.2, .2, (g, w, h) => block(g, '£1', 0, 0, w, h, { font: 'InterX', c: '#4a3208' }), 0, 0, .022, 0, { cut: true, res: 600 })); s.prop('coin', coin, [0, .02, .1, 0, 0, 0, 1]).at(0, -9, 0);
    const jsp = G(R(.3, .56, .04, '#14161f', 0, -.28, 0, .03), texq(.27, .5, (g, w, h) => { g.fillStyle = '#f3f5ff'; g.fillRect(0, 0, w, h); block(g, 'JANE STREET', w * .04, h * .08, w * .92, h * .2, { font: 'InterX', c: '#1b1626' }); block(g, 'SELL\n1 molar', w * .08, h * .36, w * .84, h * .28, { font: 'InterX', c: '#1b1626' }); g.fillStyle = '#1f9d55'; rr(g, w * .1, h * .72, w * .8, h * .17, w * .08); g.fill(); block(g, 'SEND', w * .1, h * .72, w * .8, h * .17, { font: 'InterX', c: '#fff' }); }, 0, 0, .023, 0, { glow: 1, res: 500 })); s.prop('jsp', jsp, [0, .14, .12, 0, 0, 0, 1]).at(0, -9, 0);
    // ---- the tooth exchange, the morning after
    s.add(B(9, .1, 8, '#c9b9a8', MKT, -.1, .8), B(9, 5.2, .14, '#e8a878', MKT, 0, -2.1), ...[-2.8, 2.8].map(x => C(.16, .16, 4.2, '#f4ece0', MKT + x, 0, -1.8, 12)));
    const A = {};
    const board = texq(2.5, 1.5, (g, W, H, t) => { g.fillStyle = '#10162c'; g.fillRect(0, 0, W, H); block(g, 'TOOTH EXCHANGE', W * .04, H * .03, W * .92, H * .17, { font: 'InterX', c: '#ffd23f' }); [['MOLAR', '£2.50', 0], ['WISDOM', '£9.00', A.wis], ['BABY FUND', '£41.20', A.baby]].forEach(([n, v, at], i) => { const y = H * (.26 + i * .24), on = at && t >= at; g.fillStyle = on ? '#2f5bff' : '#1b2444'; g.fillRect(W * .04, y, W * .92, H * .2); block(g, n, W * .07, y, W * .46, H * .2, { font: 'InterX', c: '#fff', al: 'left' }); block(g, v + ' ▲', W * .55, y, W * .38, H * .2, { font: 'InterB', c: '#4be08a', al: 'right' }); }); }, 0, .75, .045, 0, { glow: 1, dyn: 1, res: 300 });
    s.prop('board', G(B(2.6, 1.6, .08, '#3b2a20', 0, -.05, 0), board)).at(MKT, 1.95, -1.9);
    const stand = (x, label, bg) => s.add(R(.62, .8, .5, '#5a3a4a', MKT + x, 0, -.5, .04), sign(label, .58, .2, { bg, c: '#1b1626', font: 'InterX', d: .02 }, MKT + x, .55, -.23));
    stand(-.55, 'PREMIUM', '#ffd23f'); stand(.55, 'FUND', '#bfe4ff');
    s.prop('wis', G(C(.22, .25, .1, '#d9a92f', 0, 0, 0, 16), tooth(2.1).at(0, .2, 0))).at(MKT - .55, .8, -.5);
    const jar = G(C(.25, .25, .52, '#bfe4ff@.3', 0, 0, 0, 16), C(.27, .27, .07, '#d9a92f', 0, .52, 0, 16)); const bits = N(22, i => { const m = tooth(.62); m.position.set((r() - .5) * .28, .06 + i * .019, (r() - .5) * .22); m.rotation.z = (r() - .5) * 2; jar.add(m); return m; }); s.prop('jar', jar).at(MKT + .55, .8, -.5);
    const traders = ['s2 h:side/black t:shirt/white l:navy', 's5 h:pony/brown t:shirt/sky l:char lash', 's1 h:bald t:vest/navy/white l:char', 's6 h:curly/black t:shirt/pink l:slate'].map((q, i) => s.extra(q, MKT + [-1.45, 1.45, -1.9, 1.95][i], [.1, .1, -.9, -.9][i], [35, -35, 40, -40][i], { act: 'jump' }));
    // ---- the fairy's wings, crown and the tape over her mouth
    const tf = s.P.tf; const wing = q => G(poly([[0, 0], [q * .5, .46], [q * .66, .2], [q * .46, -.03]], .015, '#cfeaff@.75'), poly([[0, -.02], [q * .4, -.1], [q * .36, -.34], [q * .1, -.26]], .015, '#e7d5ff@.75')).at(q * .08, .4, -.2);
    const wings = [-1, 1].map(q => { const w = wing(q); tf.torso.add(w); return w; });
    tf.head.add(T(.14, .022, '#ffd23f!', 0, .29, 0, 16).rx(PI / 2), ...N(5, i => S(.03, '#ffd23f!', -.12 + i * .06, .34 + (i === 2 ? .04 : 0), .09, 0)));
    const tape = G(B(.24, .08, .02, '#c9ccd4'), texq(.22, .06, (g, w, h) => block(g, 'NDA', 0, 0, w, h, { font: 'InterX', c: '#d3202f' }), 0, .04, .012, 0, { cut: true, res: 700 })).at(0, -.17, .275); tf.head.add(tape);
    // ---- the big screen in the child's room
    const oa = texq(1.9, 2.2, (g, W, H, t) => { if (t < A.prac) screen(g, W, H, 'oa', Math.max(0, t - A.oa), { per: .9 }); else screen(g, W, H, 'firms', t - A.prac, { firm: 'Citadel' }); }, 0, 1.1, .06, 0, { glow: 1, dyn: 1, res: 320 });
    const panel = G(R(2.02, 2.32, .09, '#0e1330', 0, -.06, 0, .05), oa); s.prop('panel', panel).at(.35, .98, .1);
    const legs = [-.6, .6].map(q => C(.035, .035, 1.0, '#8a8d96', .35 + q, 0, .08, 8)); s.add(legs);
    A.wis = s.wt(7, 'Wisdom') - .05; A.baby = s.wt(7, 'Baby') - .05; A.oa = s.wt(9) - .05; A.prac = s.wt(9, 'Practise') - .1;
    s.mark('by', PMX - .98, .15, 62, .28); s.mark('win', PMX - 1.15, -1.0, 20, .75); s.mark('home', -.55, -.75, 20, .35); s.mark('side', -.95, 1.0, 25, .05);
    s.cam('open', [-.1, 1.95, 5.6], [-.3, 1.55, -.8], 43);
    s.cam('tower', [.35, 1.9, 2.4], [.68, 2.02, -3.4], 33);
    s.cam('flat', [PMX - .15, 2.05, 5.6], [PMX - .2, 1.45, -.5], 42);
    s.cam('pillow', [PMX + .6, 1.55, 1.6], [PMX + .7, .66, -.9], 31);
    s.cam('mons', [PMX + .45, 1.9, 3.6], [PMX + .45, 1.85, -1.2], 40);
    s.cam('mkt', [MKT, 2.1, 5.8], [MKT, 1.55, -1.0], 42);
    s.cam('wis', [MKT - .35, 1.45, 1.75], [MKT - .55, 1.1, -.5], 35);
    s.cam('jar', [MKT + .35, 1.45, 1.75], [MKT + .55, 1.1, -.5], 35);
    s.cam('gone', [PMX - 1.1, 1.9, 3.3], [PMX - .85, 1.75, -1.8], 40);
    s.cam('oa', [.35, 1.95, 5.6], [.35, 1.6, .1], 37);
    return (t, c) => {
      const l9 = t >= A.oa - .02;
      panel.visible = l9; legs.forEach(m => m.visible = l9); panel.position.x = l9 ? .35 : -30;
      const flying = !l9;
      tf.root.position.y += flying ? .05 * sin(t * 3.2) : 0; tf.root.visible = !l9 && !(t >= s.wt(8) - .05 && t < s.wt(8, "She's") - .05);
      wings.forEach((w, i) => w.rotation.y = (i ? -1 : 1) * (.25 + .35 * abs(sin(t * 11))));
      tape.visible = t >= s.wt(8, 'allowed') - .05 && !l9;
      bt.visible = t < s.wt(1, 'Except'); mt.visible = t < s.wt(8) - .05;
      bits.forEach((m, i) => m.visible = t >= A.baby + i * .05);
    };
  },
  shots: `
1 cam open push | tf:smile+showL+holdL=coin | #church:.5 ; #coin@pound
.@Everywhere cu tf push | tf:grin+showL | #ding
.@Except cam tower push long | - | #scratch ; #sting@Citadel
2 cam flat push long | tf:at>win+smile+drop, pm:sleep | #whoosh ; #swoop@flew
.@flat two tf,pm push | tf:at>by+smile | #whoosh
.@Tooth cam pillow push long | - | #pop
.@Easy cu tf push | tf:money+pinch | #ding
3 cu pm push long | pm:sleep | #clock
.@awake+.1 cu pm static long | pm:flat | #thud
.@He's cam mons push long | pm:shock | #tick
4 cu pm d1.15 push | pm:sus+hold=mt+show | pop:ASKING £2.50~yellow~330~140@two ; #slideup@two
5 cu tf d1.15 push | tf:nerv+showL+holdL=coin | pop:£1~white~330~170@pound#2 ; #tick
6 cu pm d1.2 push | pm:smug+drop+hold=jsp+show | #tick ; #cash@Jane
.@Jane+.45 ins jsp d1.6 push | - | #ding
7 cam mkt push long | - | #roll:.5 ; #cheer:.6 ; crowd:jump
.@Wisdom cam wis push long | - | #ding
.@Baby cam jar push long | - | #coin ; #cash@funds
8 cam gone push long | pm:drop | #wah:.5
.@She's cu tf push long | tf:at>home+sus+behind+drop | #shush@allowed
.@Compliance mcu tf static long | tf:flat | stamp:COMPLIANCE~red~520 ; #stamp
9 cam oa d1.08 long | - | #tick ; #ding@Practise
.@Practise cam oa d1.08 long | - | #level
`,
};
export default D;
