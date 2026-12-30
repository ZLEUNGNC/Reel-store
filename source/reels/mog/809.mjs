// 809 King's vs Imperial: the Somerset House ice rink at night, its Christmas tree, the gateway to the Strand
import { B, R, C, S, T, Q, G, D, bake, rod, poly, sign, texq, block, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import { stkLogo } from '../../core/base2.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const ST = '#cfc7b4', ST2 = '#e6dfcc', WIN = '#ffd98a!', WD = '#3b4468';
// one range of Somerset House: rusticated ground floor with arched windows, two floors of windows between pilasters, cornice and balustrade
const range_ = (w, { gap = 0 } = {}) => {
  const L = [], n = Math.floor(w / 1.1);
  const half = (x0, x1) => { const W = x1 - x0, cx = (x0 + x1) / 2; L.push([W, 1.9, .5, ST, cx, 0, -.05], [W, 3.4, .45, ST2, cx, 1.9, -.1], [W + .05, .16, .62, ST2, cx, 1.9, 0], [W + .05, .26, .7, ST2, cx, 5.3, 0], [W, .08, .16, ST2, cx, 5.98, .16]); for (const y of [.45, .9, 1.35]) L.push([W, .03, .02, '#a79f8d', cx, y, .21]); for (let x = x0 + .12; x < x1; x += .22) L.push([.07, .42, .07, ST2, x, 5.56, .16]); };
  if (gap) { half(-w / 2, -gap / 2); half(gap / 2, w / 2); } else half(-w / 2, w / 2);
  const gr = G(bake(L)); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + .5) * w / n; if (abs(x) < gap / 2 + .4) continue;
    gr.add(B(.46, .8, .04, i % 3 ? WIN : WD, x, .55, .2), C(.23, .23, .04, i % 3 ? WIN : WD, x, 1.35, .2, 14).rx(PI / 2), B(.44, .9, .04, (i + 1) % 4 ? WIN : WD, x, 2.45, .14), B(.54, .09, .1, ST, x, 3.4, .16), poly([[-.3, 0], [.3, 0], [0, .17]], .08, ST, x, 3.5, .11), B(.4, .62, .04, i % 2 ? WD : WIN, x, 4.25, .14), B(.03, .9, .05, ST, x, 2.45, .15), B(.16, 3.2, .09, ST, x + w / n / 2, 2.1, .16)); }
  return gr;
};
// the middle: the gateway through to the Strand, columns and a pediment over it
const gateway = () => G(...[-1.45, -1.05, 1.05, 1.45].map(x => G(C(.13, .15, 3.1, ST2, 0, 1.95, 0, 12), B(.34, .14, .34, ST2, 0, 5.05, 0), B(.36, 1.95, .36, ST, 0, 0, 0)).at(x, 0, .42)), T(.82, .12, ST2, 0, 2.35, .12, 24, {}, PI), B(.24, 2.35, .3, ST2, -.92, 0, .1), B(.24, 2.35, .3, ST2, .92, 0, .1), B(1.9, 2.05, .4, ST2, 0, 3.3, -.1), B(3.5, .34, .9, ST2, 0, 5.2, .15), poly([[-1.75, 0], [1.75, 0], [0, .95]], .6, ST2, 0, 5.54, -.1), poly([[-1.35, 0], [1.35, 0], [0, .68]], .04, ST, 0, 5.64, .52), C(.22, .22, .05, WIN, 0, 4.1, .14, 16).rx(PI / 2));
const bus = () => G(R(3.4, 2.3, .9, '#c8202f', 0, .25, 0, .1), ...[0, 1].flatMap(f => N(5, i => B(.5, .5, .04, '#fff0c0!', -1.3 + i * .65, .85 + f * .95, .46))), B(3.42, .1, .92, '#f4f1ec', 0, 1.52, 0), ...[-1.1, 1.1].map(x => C(.28, .28, .96, '#17161f', x, .28, 0, 14).rx(PI / 2).at(x, .28, -.48)), sign('9  STRAND', .9, .2, { bg: '#111111', c: '#ffd23f', font: 'Mono' }, 0, 2.35, .47));
const skate = p => { for (const l of p.legs) { B(.022, .05, .32, '#e8eef8!', 0, -.075, .04).in(l.ft); B(.05, .05, .05, '#8a93a8', 0, -.035, -.05).in(l.ft); B(.05, .05, .05, '#8a93a8', 0, -.035, .11).in(l.ft); } };

export default { '809': {
  mood: 'night', title: "KING'S vs IMPERIAL\n*ON ICE*", hook: false, gap: { 14: 1.7 }, end: { mode: 'climb', who: 'imp,ref', arm: ['thumbs', 'clap'], x: ['mog', 'happy'] }, stk: { climb: { done: 3.2, per: .55 } }, music: 'phonk*1.02',
  look: { key: [1.02, .88, .90], sky: [.36, .38, .64], ground: [.28, .32, .52], backc: [.4, .55, 1], bgt: [.03, .05, .15], bgb: [.20, .22, .46], bloom: .5, exp: 1.02 },
  cast: {
    k: ['s1 h:slick/blond t:turtle/wine l:black f:white', -.8, .45, 36, { to: 'ref' }],
    imp: ['s5 h:mop/black t:puffer/royal l:navy f:black g scarf:yellow/navy', .85, .4, -36, { to: 'ref' }],
    ref: ['s2 h:side/ginger t:stripe/white/black l:black f:black beard:ginger', .02, -.8, 0, { to: 'cam' }],
    w: ['s4 h:bob/brown t:puffer/forest l:char f:white lash hat:beanie/red', 2.0, 2.6, -20, { to: 'cam' }],
  },
  set(s) {
    const r = rng(809);
    // the rink: pale ice with skate scratches, painted boards around it
    s.add(PR.floor(14, 17, '#86a6cc'), bake(N(150, () => [.2 + r() * .7, .003, .008, r() < .5 ? '#c4dcf4' : '#6f92bc', -5 + r() * 10, 0, -4.5 + r() * 9, r() * 3]), { cast: false }));
    s.add(...[-5.2, 5.2].map(x => G(B(.18, .75, 12, '#f4f1ec'), B(.24, .1, 12, '#c8202f', 0, .75, 0)).at(x, 0, .5)), G(B(10.6, .75, .18, '#f4f1ec'), B(10.6, .1, .24, '#c8202f', 0, .75, 0)).at(0, 0, -5.4));
    s.add(range_(17, { gap: 2.2 }).at(0, 0, -10.5), gateway().at(0, 0, -10.5), range_(14).at(-8.4, 0, -3.5).ry(PI / 2), range_(14).at(8.4, 0, -3.5).ry(-PI / 2), sign('SOMERSET HOUSE', 3.4, .36, { bg: '#1f2a4a', c: '#ffe9a8', font: 'Serif', glow: 1 }, 0, 4.85, -9.6), stkLogo(1.4, -3.6, 1.45, -5.2, 0, { bg: '#2f5bff', glow: 1 }));
    // King's, right next door
    s.add(G(R(2.6, 1.0, .1, '#1f2a4a', 0, -.5, 0, .05), sign("KING'S COLLEGE", 2.35, .36, { bg: '#1f2a4a', c: '#ffffff', font: 'Serif', glow: 1, d: .01 }, 0, .2, .06), sign('NEXT DOOR  \u2192', 1.8, .3, { bg: '#c8202f', c: '#ffffff', font: 'InterX', glow: 1, d: .01 }, 0, -.24, .06)).at(7.9, 3.0, -4.4).ry(-PI / 2));
    // the Strand, seen through the gateway, with a bus going by
    s.add(B(12, .02, 3, '#2a2d3a', 0, 0, -13), range_(9).at(0, 0, -15.5).sc(.8)); const bs = s.prop('bus', bus()); bs.at(0, 0, -12.6).sc(.62);
    // the tree
    s.add(PR.xmas(-2.55, -6.4, { h: 5.6, seed: 9 }), ...N(46, i => { const u = i / 46, a = i * 2.4, rad = (1 - u) * 1.45 + .08; return S(.055, ['#ffd23f!', '#ff6a5a!', '#8fe0ff!', '#fff4d0!'][i % 4], -2.55 + cos(a) * rad, .85 + u * 4.5, -6.4 + sin(a) * rad, 0); }), S(.2, '#ffe27a!', -2.55, 6.0, -6.4, 0), ...[[-3.6, -5.9], [-1.5, -5.8]].map(([x, z], i) => PR.gift(x, 0, z, { w: .5, h: .4, d: .5, c: i ? '#2f7d3e' : '#b5283a' })));
    // strings of lights
    s.add(...[[-4.8, -2.6, 3.9], [-4.6, -7.2, 4.4], [4.8, -3.0, 4.0]].flatMap(([x, z, y], j) => N(26, i => { const u = i / 25; return S(.04, '#ffe9b0!', lerp(x, j === 2 ? 1.6 : -x * .2, u), y - sin(u * PI) * .6, z - u * .8, 0); })));
    s.add(...[-4.2, 4.2].map(x => PR.post(x, -4.9, { h: 2.6 })));
    // painted on the ice for the opening
    s.prop('paint', texq(2.7, 2.0, (g, W, H) => { block(g, "KING'S", W * .04, H * .02, W * .92, H * .28, { font: 'Anton', c: '#8e1426' }); block(g, 'vs', W * .35, H * .31, W * .3, H * .12, { font: 'Anton', c: '#1b1626' }); block(g, 'IMPERIAL', W * .04, H * .44, W * .92, H * .28, { font: 'Anton', c: '#10237a' }); block(g, 'MOG BATTLE 2026', W * .1, H * .77, W * .8, H * .15, { font: 'InterX', c: '#1b1626' }); }, 0, 0, 0, 0, { res: 300, cut: true, glow: 1 }).rx(-PI / 2)).at(0, .03, 1.75);
    // other skaters
    const sk = [['s2 h:bob/black t:sweater/wine l:char', 3.4, 0], ['s6 h:crop/black t:puffer/orange l:navy', 3.7, 2.1], ['s1 h:pony/ginger t:hoodie/teal l:black', 3.2, 3.9], ['s4 h:afro/black t:tee/yellow l:navy', 3.9, 5.2]].map(([sp, rad, a]) => { const b = s.extra(sp, 0, -3, 0, { act: 'sway' }); return { b, rad, a }; });
    const snow = N(130, () => { const m = S(.014 + r() * .012, '#ffffff!', 0, 0, 0, 0); m.q = [-4 + r() * 8, r() * 6, -5 + r() * 8, .25 + r() * .3, r() * 6]; s.add(m); return m; });
    skate(s.P.k); skate(s.P.imp);
    // Leo's notebook, and what's in it
    const nb = s.prop('nb', G(R(.27, .34, .03, '#2f7f4a', 0, -.17, 0, .008), texq(.24, .31, (g, W, H) => { g.fillStyle = '#fffdf3'; g.fillRect(0, 0, W, H); g.strokeStyle = '#9fc3e8'; g.lineWidth = 3; for (let i = 1; i < 9; i++) { g.beginPath(); g.moveTo(0, H * i / 9); g.lineTo(W, H * i / 9); g.stroke(); } block(g, 'SKATING?', W * .06, H * .08, W * .88, H * .22, { font: 'Hand', c: '#24346b' }); block(g, 'F = ma', W * .12, H * .45, W * .76, H * .22, { font: 'Hand', c: '#24346b' }); }, 0, 0, .017)), [.0, .02, .07, -.35, 0, 0]);
    // the page, big: lean 5 degrees, push at 45
    s.add(PR.floor(6, 6, '#3a2a22').at(40, 0, 0), B(2.0, 3.2, .06, '#2f7f4a', 40, 0, -.1));
    s.add(texq(1.8, 3.0, (g, W, H) => { const c = s.ctl(s.now || 0); g.fillStyle = '#fffdf3'; g.fillRect(0, 0, W, H); g.strokeStyle = '#bcd8f0'; g.lineWidth = 3; for (let i = 1; i < 26; i++) { g.beginPath(); g.moveTo(0, H * i / 26); g.lineTo(W, H * i / 26); g.stroke(); }
      const ln = (x0, y0, x1, y1, col = '#24346b', w = .012) => { g.strokeStyle = col; g.lineWidth = W * w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 * W, y0 * H); g.lineTo(x1 * W, y1 * H); g.stroke(); };
      block(g, 'HOW TO SKATE', W * .08, H * .09, W * .84, H * .08, { font: 'Hand', c: '#24346b' });
      // the lean: a stick skater tipped five degrees from upright
      ln(.3, .5, .3, .22, '#8a8d96', .006); ln(.3, .5, .36, .26, '#24346b', .022); g.fillStyle = '#24346b'; g.beginPath(); g.arc(.372 * W, .238 * H, .055 * W, 0, TAU); g.fill(); ln(.3, .5, .25, .56); ln(.3, .5, .37, .56); ln(.2, .57, .44, .57, '#8a8d96', .008);
      if (c.on('p5')) block(g, '5°', W * .52, H * .27, W * .4, H * .15, { font: 'Anton', c: '#d3202f' });
      // the push: seen from above, out at forty five
      ln(.3, .9, .3, .65, '#8a8d96', .006); ln(.3, .9, .3 + .25, .9 - .25 * W / H, '#d3202f', .022); g.fillStyle = '#d3202f'; g.beginPath(); g.moveTo(.6 * W, .9 * H - .3 * W); g.lineTo(.49 * W, .9 * H - .27 * W); g.lineTo(.57 * W, .9 * H - .19 * W); g.fill();
      if (c.on('p45')) block(g, '45°', W * .56, H * .72, W * .4, H * .15, { font: 'Anton', c: '#d3202f' }); }, 40, 1.55, -.06, 0, { res: 360, dyn: 1 }));
    // the morning after: Leo's bathroom, and the ice bath nobody is using
    s.add(PR.floor(7, 6, '#d8e2ea').at(60, 0, 0), PR.wall(7, 5, '#8fc4c9', 60, -1.8), ...N(9, i => B(7, .012, .012, '#6fa8ae', 60, .4 + i * .45, -1.73)), PR.win(58.7, 1.9, -1.72, 0, { w: 1.1, h: 1.2, sky: ['#ffd9a0', '#fff0d0'] }), PR.stool(59.45, .2, { h: .55, c: '#c98a4a' }),
      G(R(1.2, .55, .7, '#c9ccd4', 0, .12, 0, .14), R(1.06, .05, .58, '#9fd4f0', 0, .66, 0, .02), ...N(16, i => R(.13, .12, .13, '#e8f8ff', -.42 + (i % 6) * .17, .66 + (i % 3) * .02, -.18 + Math.floor(i / 6) * .17, .02).ry(i)), ...[-.45, .45].map(x => B(.08, .12, .6, '#8a8d96', x, 0, 0))).at(60.75, 0, -.55).ry(-.25), sign('ICE BATH', .7, .18, { bg: '#ffffff', c: '#24346b', font: 'InterX' }, 60.75, 1.15, -1.0));
    // Marcus, later: set solid into the rink
    const ice = s.prop('ice', G(R(.95, .5, 2.05, '#d8f2ff@.34', 0, 0, 0, .14), ...N(12, i => C(0, .035, .16 + (i % 3) * .07, '#eefaff', -.45 + (i % 2) * .9, .3, -.85 + Math.floor(i / 2) * .34, 5).rx(PI)), ...N(9, i => S(.07 + (i % 3) * .02, '#f4fbff', -.35 + (i % 3) * .35, .5, -.6 + Math.floor(i / 3) * .6, 0).sc(1.3, .35, 1)))); ice.visible = false;
    const spr = s.prop('spr', G(C(.02, .02, .6, '#8a5a34'), sign('THAWS\nIN MARCH', .66, .42, { bg: '#ffd23f', c: '#1b1626', font: 'Anton' }, 0, .82, 0))); spr.at(0, -5, 0);
    s.kM = mogKit(s.P.k); s.iM = mogKit(s.P.imp); setMog(s.kM, .8); s.P.k.root.rotation.order = 'YXZ'; s.P.imp.root.rotation.order = 'YXZ';
    s.mark('kfin', .05, 1.15, 0); s.mark('imp0', .9, .4, -30);
    s.cams.top = { eye: [0, 8.2, 6.0], look: [0, 0, 1.6], fov: 44, deep: 40 };
    s.cams.wide = { eye: [0, 1.8, 7.2], look: [0, 1.55, -.6], fov: 44, deep: 50 };
    s.cams.house = { eye: [1.2, 1.7, 9.5], look: [-.4, 3.0, -9], fov: 50, deep: 90 };
    s.cams.kings = { eye: [1.0, 1.8, 3.4], look: [8, 2.7, -4.4], fov: 34, deep: 50 };
    s.cams.tree = { eye: [-1.4, .8, 1.2], look: [-2.55, 3.2, -6.4], fov: 50, deep: 50 };
    s.cams.jump = { eye: [-.2, .7, 7.0], look: [0, 1.9, .6], fov: 48, deep: 40 };
    s.cams.down = { eye: [1.5, 3.4, 3.4], look: [.05, .2, .05], fov: 36, deep: 30 };
    s.cams.flat = { eye: [.3, .5, 2.5], look: [-1.5, 2.7, -4.5], fov: 62, deep: 60 };
    s.cams.pass = { eye: [.1, 1.25, 6.4], look: [0, 1.0, .3], fov: 42, deep: 40 };
    s.cams.ko = { eye: [-.5, 2.0, 5.3], look: [-.12, .95, .35], fov: 40, deep: 40 };
    s.cams.vox = { eye: [2.55, 1.55, 5.5], look: [2.0, 1.32, 2.6], fov: 38, deep: 25 };
    s.cams.strand = { eye: [0, 1.7, 2.5], look: [0, 1.55, -12.6], fov: 34, deep: 80 };
    s.cams.page = { eye: [40, 1.55, 4.2], look: [40, 1.5, 0], fov: 40 };
    s.cams.bath = { eye: [60.05, 1.55, 4.6], look: [59.95, 1.15, -.2], fov: 43 };
    return (t, c) => {
      s.now = t;
      snow.forEach(m => { const [x, y, z, v, p] = m.q; m.position.set(x + sin(t * .7 + p) * .15, ((y - t * v) % 6 + 6) % 6, z); });
      sk.forEach(({ b, rad, a }) => { const q = a + t * .42; b.position.set(cos(q) * rad, 0, -3.4 + sin(q) * rad * .42); b.rotation.y = Math.atan2(-sin(q), cos(q) * .42); });
      bs.position.x = ((t * 1.3 + 2) % 9) - 4.5;
      s.p.paint.visible = t < s.u[0].s + s.wt(1, 'Tonight') - .1;
      const K = s.P.k.root, I = s.P.imp.root; K.rotation.x = 0; K.rotation.z = 0; I.rotation.x = 0; I.rotation.z = 0;
      // the spin
      const sp = c.cue('spin'); if (sp >= 0 && sp < 2.4) K.rotation.y += TAU * 3 * eio(sp / 2.4);
      // the jump he has never landed
      const j = c.cue('jump'), f = c.cue('fall');
      if (j >= 0) { const u = cl(j / 1.3); K.position.set(lerp(-.8, .05, eio(u)), 0, lerp(.45, 1.15, eio(u))); K.rotation.y = lerp(.6, 0, u); }
      const air = c.cue('air'); if (air >= 0 && f < 0) { const u = cl(air / 1.1); K.position.y = 1.35 * sin(u * PI * .62); K.rotation.y = TAU * 2 * u; K.rotation.z = .35 * sin(u * 5); }
      if (f >= 0) { const u = eio(cl(f / .38)); K.position.set(.05, lerp(1.1, .19, u), 1.15); K.rotation.y = 0; K.rotation.x = -PI / 2 * u; }
      // Leo: no idea how to stand up, then one perfect glide
      const wob = c.cue('wob'), gl = c.cue('glide');
      if (wob >= 0 && gl < 0 && !c.on('calm')) { I.rotation.z = .17 * sin(t * 6.5); I.rotation.x = .08 * sin(t * 4.3); }
      if (gl >= 0 && !c.on('stopg') && !c.on('home')) { const u = cl(gl / 3.0); I.position.set(lerp(2.3, -.68, u), 0, .15); I.rotation.y = -PI / 2 * (1 - eio(cl((u - .8) / .2)) * .55); I.rotation.x = .09 * (1 - eio(cl((u - .8) / .2))); }
      if (c.on('stopg') && !c.on('home')) { I.position.set(-.68, 0, .15); I.rotation.y = -.45; }
      if (c.on('home')) { I.rotation.x = 0; }
      const m = c.cue('mog'), q = m < 0 ? 0 : cl((m - .1) / 1.1); setMog(s.kM, m < 0 ? .8 : .8 * (1 - eo(q))); setMog(s.iM, m < 0 ? (c.on('glide') ? eio(cl(gl / 2)) * .7 : 0) : lerp(.7, 1, eo(q))); sizeOf(s.P.k, lerp(1, .72, back(q))); sizeOf(s.P.imp, lerp(1, 1.1, eo(q)));
      ice.visible = c.on('frozen'); if (ice.visible) { const u = eo(cl(c.cue('frozen') / 1.4)); ice.position.set(.05, .0, .55); ice.scale.set(1, Math.max(.05, u), 1); }
      spr.position.set(.78, c.on('spring') ? 0 : -5, .75); spr.rotation.y = -.15;
    };
  },
  shots: `
1 cam top push long | k:mogsmirk+mogpose, imp:nerv+hold=nb, w:smile | #boom ; #wind
.@Tonight cam tree rise long | - | pop:ON ICE~cyan~330~190@ice ; #harp@ice
.@Somerset cam house push long | - | #ding
.@Right cam kings push long | - | pop:KING'S: RIGHT THERE~white~1000~100@King's ; #pop@King's
2 cu ref crash | ref:sus+chin | #tick
3 cu k push | k:mog+chinup | tilt:k~+6° ; #ding
.@I mcu k y20 | k:mogsmirk+hips | #swish
4 cam wide crash | k:mogsmirk+mogpose, ref:wow+gasp2, imp:nerv+hold | crowd:gasp ; #gasp
5 low k long push | k:mog+mogpose+slowturn | tag:k~MARCUS ; #boom
.@Ice cu k y-15 | k:mog+cross+chinup | pop:ICE BATHS: DAILY~cyan~340~110 ; #splash:.5
.@Skates cam wide y-10 d.85 long | k:smug+shrug+walk>.6/1.5~1.6, imp:shock+hold+look>k | pop:SWAN MODE~white~360~140@swan ; #swoop
.@jaw xcu k y25 push | k:mog+jaw+look>cam | #spark ; scan:k~JAW 9.8~CUTS ICE YES^2.2
6 ms imp crash | k:at>-.8/.45/36+mogsmirk+mogpose+look>imp, imp:nerv+hold | !wob ; tag:imp~LEO ; #squeak
.@He's cu imp y-20 | imp:sweat+hold | pop:ICE HOURS: 0~red~340~130 ; #wrong
.@He's#2 mcu imp y15 push | imp:focus+hold+look>down | pop:HE BROUGHT NOTES~yellow~340~110@notebook ; #paper
7 cu ref y20 | ref:flat+shrug | tier:MTN~300 ; #over
8 cam wide y8 d.8 long | k:proud+mogpose+look>cam, imp:wow+hold | !spin ; #whoosh ; #swish@spin
.@light xcu k push long | k:mog+jaw+look>cam | #spark ; #spark@cheekbone
9 mcu imp long push | imp:focus+hold+look>down | !calm ; #scrib
.@Lean cam page static long | - | !p5@five ; #ding@five
.@Push cam page d.85 y6 long | - | !p5 ; !p45@forty ; #ding@forty
10 cam jump push long | k:mog+run+look>cam, imp:focus+hold, ref:walk>1.45/-.75/-25~1.0 | !jump ; #whoosh
.@jump cam jump y-8 static long | k:shock+bothup, ref:wow+look>k | !air ; #riser ; pop:NEVER LANDED~red~330~130@never
.@He#2 cam jump y6 d.9 long quake | k:mogpain+surrender, imp:shock+hold+look>k, ref:shock+headhold | !fall ; #crack ; #thud
.@hasn't cam down crash long | k:mogpain+look>cam | pop:STILL NO~white~300~120 ; #wah
11 cam down y-8 long push | k:sad+look>cam | #heart
.@looking cam flat long push | - | pop:HIS VIEW~white~330~110 ; #church
12 cam wide d.9 crash | imp:wow+hold+look>k, ref:wow+gasp2+look>k | crowd:gasp ; #gasp
13 cam pass static long | imp:focus+shrug+look>left, k:mogpain | !glide ; #oar ; #swoop@Perfect
.@Perfect cam pass d.85 static long | imp:mogsmirk+shrug+look>left, k:mogpain | pop:5°~cyan~330~190 ; pop:45°~gold~520~190@angle ; #ding ; #ding@angle
.@First cam pass y12 static long | imp:mog+mogpose+look>cam, k:shock+look>imp | !stopg ; #spark
.@end cam ko push long | imp:mog+cross+look>cam, k:mogpain+surrender+look>imp, ref:wow+pointL>imp | !stopg ; !mog ; #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
14 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low imp crash long | imp:mog+mogpose+slowturn | tier:CHAD~300 ; #rankup ; conf
15 cam vox crash long | w:wow+talk+hold | tag:w~A WITNESS ; #shutter
.@felt cam vox d.72 y18 | w:shock+present | #heart
.@the#2 cam strand push long | w:sad+walk>.4/-4.5~5 | pop:THE STRAND~white~360~150@Strand ; #horn:.5
.@to cam vox d.9 y-16 | w:at>2.0/2.6/-20+sad+talk1 | #tick
.@left cam vox long | w:sad+walk>4.4/1.6~1.6 | #whoosh
16 cam down static long | k:dead | !frozen ; #creak ; #wind
.@They're cam down d.85 y25 long push | k:dead | !spring ; #clock
17 cu imp long push | imp:smug+hold+look>cam | #tick
.@Work low imp long push | imp:mog+pointup | pop:WORK IT OUT~yellow~340~140@out ; #ding@out
18 say imp F long | imp:at>59.45/.2/12+sit=.55+focus+phone | !home ; stk:climb~820 ; #ding
.@Fast cam bath d.9 push long | imp:smug+phone | stk:climb~760 ; #count
.@Instead cam bath y-10 long push | imp:mog+phone+look>cam | pop:ICE BATH: SKIPPED~cyan~360~110 ; #splash:.5
`,
} };
