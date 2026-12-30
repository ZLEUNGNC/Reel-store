// NB01 larping Jane Street: a Shoreditch coffee shop (brick, stickers, pink neon), a library nook for step one.
// The coffee menu on the back wall turns into the SimplyTK 1v1 screen, big, with the two of them stood under it.
import { PR, U, G, B, R, C, S, T, D, rod, sign, texq, block, N, rng, cl, lerp, eio, eo, back, sin, cos, abs, PI, TAU, rr } from '../../core/base2.mjs';

const HOOD = 'navy';
const D1 = {};
D1.NB01 = {
  mood: 'warm', title: 'LARPING:\n*JANE STREET*', music: 'quirky*.8', look: { key: [1.25, 1.03, .84], exp: 1.06 },
  end: { mode: '1v1', who: 'j2,f', arm: ['shrug', 'hips'], x: ['sad', 'smug'] }, stk: { s: [19, 31], names: ['You', 'Fresher'] },
  cast: {
    j: [`s2 h:curtain/brown t:hoodie/${HOOD}/white l:char f:white firm:JANE_STREET lan:red/JANE_STREET mk:1.2`, -.55, -.55, 40, { to: 'bar' }],
    bar: ['s4 h:bun/dark t:apron/forest/cream l:char ear:gold', .95, -.75, -50, { to: 'j' }],
    f: ['s6 h:pony/black t:sweater/yellow l:navy lash f:white', 4.6, -.4, -40, { to: 'j' }],
    m: ['s1 h:mop/ginger t:sweater/orange l:navy f:brown', -3.55, -.1, 55, { base: 'sit', seat: .5, to: 'gf' }],
    gf: ['s7 h:curly/black t:sweater/mint l:slate lash', -2.35, -.1, -55, { base: 'sit', seat: .5, to: 'm' }],
    j2: ['s2 h:curtain/brown t:tee/white l:char f:white', 3.3, -1.0, -20, { to: 'cam' }],
  },
  set(s) {
    // ---- the shop: floorboards, brick wall, rain on the window, the counter and machine
    s.add(...N(30, i => B(.36, .1, 10, i % 2 ? '#a9764c' : '#996a44', -5.3 + i * .37, -.1, 1)));
    s.add(B(12, 5.6, .2, '#a5503c', 0, 0, -3.15));
    const r = rng('nb1'); for (let y = 0; y < 27; y++) for (let x = 0; x < 20; x++) if (r() < .2) s.add(B(.38, .15, .02, r() < .5 ? '#8f4232' : '#bb6248', -4.8 + x * .5 + (y % 2) * .25, .05 + y * .19, -3.04, { cast: false }));
    s.add(G(B(1.6, 1.9, .06, '#23252f', 0, -.05, 0), texq(1.48, 1.74, (g, w, h, t) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#5a6478'); q.addColorStop(1, '#98a0b0'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.fillStyle = '#3b4256'; for (let i = 0; i < 4; i++) g.fillRect(i * w * .27, h * (.45 + (i % 2) * .12), w * .2, h); g.strokeStyle = 'rgba(220,235,255,.75)'; g.lineWidth = w * .006; const q2 = rng('rain'); for (let i = 0; i < 80; i++) { const x = q2() * w, y = (q2() * h + t * h * 1.4) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - w * .02, y + h * .06); g.stroke(); } g.fillStyle = '#23252f'; g.fillRect(w * .49, 0, w * .02, h); }, 0, .9, .035, 0, { dyn: 1, glow: 1, res: 220 })).at(-2.35, 1.6, -3.0));
    s.add(R(1.9, 1.0, .7, '#3b2a20', -2.3, 0, -2.3, .03), B(2.0, .07, .8, '#d9c4a0', -2.3, 1.0, -2.3));
    s.add(G(R(.75, .42, .42, '#c9ccd4', 0, 0, 0, .06), B(.6, .1, .05, '#23252f', 0, .24, .22), ...[-.18, .18].map(x => C(.04, .04, .14, '#23252f', x, .08, .24, 8))).at(-2.6, 1.07, -2.35), ...N(4, i => PR.cup(-1.95 + i * .14, 1.07, -2.15, { lid: '#f4f1ec' })));
    for (const x of [-3.0, -1.9, 1.9, 3.0]) s.add(PR.pend(x, 4.2, -1.6, { len: .8, c: '#1b1626' }));
    s.add(sign('FLAT WHITE CLUB · SHOREDITCH', 3.0, .34, { bg: '#1b1626', c: '#ff9ac4', font: 'Retro', glow: 1 }, 0, 4.35, -3.0));
    for (const [x, z, h] of [[-4.3, -2.6, 1.5], [3.9, -2.6, 1.7], [1.45, -2.75, .9]]) s.add(PR.plant(x, z, { h, seed: 3 + Math.round(x) }));
    // the order stand between them, with two flat whites
    s.add(R(.62, .98, .42, '#3b2a20', .18, 0, -.95, .03), B(.7, .05, .5, '#d9c4a0', .18, .98, -.95), sign('ORDER HERE', .52, .14, { bg: '#fffdf7', font: 'InterX' }, .18, .72, -.72));
    const flat = PR.cup(.05, 1.03, -.85, { c: '#fffdf7', band: '#c98a4a' }); s.add(flat, PR.cup(.34, 1.03, -.92));
    // ---- the couple's table (step three), laptop stickers
    const lap = (x, y, z, ry, st) => { const g = G(B(.5, .02, .32, '#c9ccd4'), G(R(.5, .34, .02, '#d5d8e0', 0, 0, 0, .02), sign(st, .34, .14, { d: 0, bg: '#ffffff', font: 'InterX', c: '#12233f' }, -.03, .2, -.014, PI), sign('I ♥ OCAML', .2, .07, { d: 0, bg: '#ff9ac4', font: 'InterX' }, .11, .07, -.014, PI)).at(0, .01, .16).rx(.15)).at(x, y, z).ry(ry); return g; };
    s.add(PR.table(.66, .66, .72, '#c9a86a', { x: -2.95, z: .1, r: 1 }), PR.mug(-3.1, .72, .2, { c: '#e0383e', steam: 1 }), PR.mug(-2.8, .72, .15, { c: '#2f5bff' }), PR.stool(-3.55, -.1, { h: .5 }), PR.stool(-2.35, -.1, { h: .5 }));
    const heart = G(S(.09, '#ff5a7a!', -.06, .04, 0, 1), S(.09, '#ff5a7a!', .06, .04, 0, 1), C(.135, .0, .17, '#ff5a7a!', 0, -.15, 0, 4)); s.add(heart);
    s.add(PR.table(.9, .6, .76, '#8a5a34', { x: 3.3, z: .9 }), lap(3.3, .77, .9, PI, 'JANE STREET'));
    // ---- the vending machine
    const vend = G(R(1.0, 2.1, .6, '#2f5bff', 0, 0, 0, .05), texq(.6, 1.2, (g, w, h) => { g.fillStyle = '#10142a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = ['#ff8fc0', '#ffd23f', '#4be08a', '#ff7a4a'][i % 4]; rr(g, w * (.07 + (i % 4) * .235), h * (.05 + Math.floor(i / 4) * .235), w * .17, h * .17, w * .03); g.fill(); } }, -.12, 1.25, .305, 0, { glow: 1 }), B(.6, .2, .04, '#0d1018', -.12, .3, .3), sign('SNACKS', .8, .22, { bg: '#ffffff', font: 'InterX' }, 0, 1.98, .31)).at(2.6, 0, -2.4); s.prop('vend', vend); s.add(vend);
    // ---- the hoodie's hook, for step five
    const hood = G(R(.56, .66, .14, '#24346b', 0, -.66, 0, .06), ...[-1, 1].map(q => R(.16, .6, .12, '#1d2a58', q * .36, -.64, 0, .05).rz(q * .12)), S(.2, '#1d2a58', 0, .03, -.02, 1).sc(1, .8, .6), texq(.34, .17, (g, w, h) => block(g, 'JANE STREET', 0, 0, w, h, { c: '#ffffff' }), 0, -.26, .08, 0, { cut: true, res: 800 })).at(2.55, 1.75, -1.55); s.add(hood);
    s.add(rod([2.55, 0, -1.7], [2.55, 2.05, -1.7], .035, '#23252f'), C(.3, .34, .04, '#23252f', 2.55, 0, -1.7, 12), rod([2.55, 2.0, -1.7], [2.55, 1.85, -1.55], .025, '#23252f'));
    // ---- the big wall screen: the menu, then SimplyTK
    const A = { one: s.wt(7, '1v1'), streak: s.wt(9, 'forty'), back: s.wt(10), hers: s.wt(10, 'Thirty'), mine: s.wt(11, 'Nineteen'), l13: s.wt(13) };
    const SW = 2.2, SH = 2.5;
    const draw = (g, W, H, t) => {
      if (t < A.one) { g.fillStyle = '#23302b'; g.fillRect(0, 0, W, H); block(g, 'COFFEE', W * .08, H * .05, W * .84, H * .13, { font: 'Retro', c: '#ffd23f' }); [['flat white', '£4.20'], ['oat flat white', '£4.80'], ['filter', '£3.50'], ['cortado', '£3.90'], ['banana bread', '£4.50'], ['a single bean', '£2.00']].forEach(([a, b], i) => { const y = H * (.27 + i * .11); g.font = `${W * .07}px Hand`; g.fillStyle = '#f6f4e8'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(a, W * .09, y); g.textAlign = 'right'; g.fillText(b, W * .91, y); }); return; }
      if (t >= A.streak && t < A.back) return U.screen(g, W, H, 'streak', t - A.streak, { from: 1, to: 40, rate: 90 });
      // the 1v1, with each score held back until it is said
      U.screen(g, W, H, '1v1', 99, { s: [19, 31], names: ['You', 'Fresher'], d: 1 });
      const u = W / 400, top = 50 * u, cy = top + (H - top) * .05 + 70 * u;
      const mine = t < A.mine ? null : 19, hers = t < A.hers ? null : Math.round(31 * eo((t - A.hers) / .3));
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const [x, v] of [[105 * u, mine], [295 * u, hers]]) { g.fillStyle = '#ffffff'; g.fillRect(x - 58 * u, cy + 142 * u, 116 * u, 62 * u); g.fillStyle = '#0e1330'; g.font = `${52 * u}px Bricolage`; g.fillText(v == null ? '–' : String(v), x, cy + 172 * u); }
      if (t < A.mine + .5) { g.fillStyle = '#e9edff'; rr(g, 40 * u, cy + 214 * u, 320 * u, 18 * u, 9 * u); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(24 * u, cy + 244 * u, 352 * u, 28 * u); g.fillStyle = '#474d6e'; g.font = `${14 * u}px InterM`; g.fillText('One go each. Highest score wins.', 200 * u, cy + 258 * u); }
    };
    const scr = G(R(SW + .14, SH + .14, .1, '#0e1330', 0, -.07, 0, .05), texq(SW, SH, draw, 0, SH / 2, .056, 0, { glow: 1, dyn: 1, res: 320 })); scr.position.set(0, 1.62, -3.0); s.prop('scr', scr); s.add(scr);
    // ---- the library nook, for step one (off to the side)
    const LX = 20;
    s.add(PR.floor(9, 9, '#6a4a3a').at(LX, 0, 1), PR.wall(9, 5.5, '#2f5a4c', LX, -2.6), PR.shelf(LX - 2.0, -2.3, { w: 1.5, h: 3.0, seed: 4 }), PR.shelf(LX - .35, -2.3, { w: 1.5, h: 3.0, seed: 9 }));
    s.add(sign('LIBRARY · SILENCE', 2.3, .38, { bg: '#f4f1ec', font: 'Serif' }, LX - .5, 3.45, -2.45));
    // the way in: an angled bit of wall on the right, so sitting facing it reads at a glance
    const door = G(B(2.6, 4.4, .12, '#3a7262', 0, 0, -.04), PR.door(0, 0, .06, 0, { w: 1.1, h: 2.4, c: '#8a5a34', glass: '#bfe6ff' }), sign('ENTRANCE', 1.0, .28, { bg: '#2f9d55', c: '#ffffff', font: 'InterX', glow: 1 }, 0, 2.72, .1)).at(LX + 1.45, 0, -1.3).ry(-1.0); s.add(door);
    s.add(PR.table(1.0, .6, .72, '#a5744a', { x: LX - .18, z: .1, ry: 1.3 }), PR.chair(LX - .8, -.08, { ry: 1.3 }), PR.stack(LX - .05, .72, .3, .22), PR.lampD(LX - .08, .72, -.2));
    const fresh = s.extra('s3 h:bob/brown t:sweater/teal l:navy lash', LX + 1.3, -1.2, -60, { act: 'still' }); const fresh2 = s.extra('s8 h:side/blond t:sweater/wine l:slate', LX - 2.0, -1.3, 30, { act: 'still+nod' });
    // ---- cameras
    s.cams.wide = { eye: [.2, 2.2, 7.2], look: [0, 1.6, -1], fov: 42 };
    s.cam('order', [.55, 1.95, 5.7], [.2, 1.45, -.8], 38);
    s.cam('order2', [-.5, 1.8, 4.6], [.2, 1.42, -.8], 38);
    s.cam('lib', [LX - .05, 2.15, 7.0], [LX + .1, 1.6, -1.0], 40);
    s.cam('libdoor', [LX - 1.1, 1.95, 5.4], [LX + .33, 1.45, -1.0], 41);
    s.cam('vend', [1.5, 1.8, 3.0], [2.0, 1.45, -1.9], 37);
    s.cam('win', [-1.0, 2.0, 3.4], [-1.9, 2.0, -2.8], 36);
    s.cam('pair', [-2.95, 1.75, 4.1], [-2.95, 1.25, -.1], 34);
    s.cam('scr', [0, 2.2, 5.0], [0, 2.2, -3.0], 35);
    s.cam('hook', [2.9, 1.9, 3.9], [2.85, 1.4, -1.3], 38);
    s.mark('jV', 1.35, -1.2, 10); s.mark('jW', -.9, -.9, -25); s.mark('jS', -.82, -.75, 15); s.mark('fS', .82, -.75, -15); s.mark('jL', LX - .72, -.05, 68); s.mark('j0', -.64, -.75, 0); s.mark('f0', .64, -.75, 0);
    const off = s.wt(12, 'off') - .05, l12 = s.wt(12) - .1;
    return (t, c) => {
      const stripped = t >= off;
      s.P.j.root.visible = !stripped; s.P.j2.root.visible = stripped; hood.visible = stripped;
      s.P.f.root.visible = t >= s.wt(7) - .1;
      s.P.bar.root.visible = t < s.wt(7) - .1;
      const lib = c.line(2); fresh.visible = lib && t >= s.wt(2, 'Sit');
      const inK = eo((t - s.wt(2, 'Sit')) / 1.2); fresh.position.x = LX + 1.35 - .42 * inK; fresh.position.z = -1.25 + .3 * inK;
      const beat = 1 + .12 * abs(sin(t * 5)); heart.position.set(-2.95, 1.95 + .03 * sin(t * 3), -.1); heart.scale.setScalar(beat); heart.visible = t < s.wt(6, 'nine');
      flat.visible = t < s.wt(3);
    };
  },
  shots: `
1 cam order push long | j:smug+hold=, bar:flat | #ding
2 cam lib long | j:at>jL+sit=.5+focus+deskfold, bar:at>.95/-.75/-50 | #paper
.@Sit cam libdoor long | j:sus+look>right | #door@door
3 cam order2 push long | j:at>-.55/-.55/55+stand+smug+present, bar:think | #tick ; pop:OCaml?~white~330@Nobody
.@point cu bar long | bar:sus+scratch | #squeak
4 cu j push long | j:proud+talk1 | #ding
5 cam order long | j:smug+rub | #tick
.@vending cam vend push long | j:at>jV+focus+pointup, bar:flat | pop:2 AT 3~yellow~330 ; #coin
.@weather cam win push long | j:at>jW+think+chin | pop:6°C AT 9°C~cyan~330 ; #rain:.5
.@mate's cam pair long | j:at>-1.55/-.6/-70, m:happy, gf:love | #heart
6 cu j long | j:smug+look>m | #tick
.@nine cam pair long | m:shock+look>gf, gf:angry+look>j+cross | pop:6 AT 9 MONTHS~red~330 ; #scratch
7 cam order long | j:at>jS+smug+hips+look>f, f:at>fS+smile+look>j, bar:flat | #whoosh
.@1v1 cam scr push long | j:at>j0+shock+look>up, f:at>f0+smug | #level
8 cam scr long | j:nerv+look>up, f:smug+cross | #tick ; #tick@One
9 cu f push long | f:smile+hips+look>j | #ding
.@forty cam scr long | j:shock+look>up | #count
10 cam scr push long | f:smug+hips, j:worry | #right@Thirty
11 cam scr long | j:sad+droop, f:proud+cross | #wrong@Nineteen
.@end+.25 cu j long | j:cry+look>f | #wah:.6
12 cam hook long | j2:at>3.25/-1.05/-25+sad+hips, f:at>4.9/-.4/-60 | #slide@off
13 cam hook push long | j2:focus+fist | #ding
.@1v1 cam scr push long | j2:at>j0+smile+look>up, f:at>f0+smile+look>up | #level
`.replace('+hold=,', ','),
};
export default D1;
