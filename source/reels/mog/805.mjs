// 805 Oxford vs Imperial: up Exhibition Road, backwards, into the Round Pond
import { G, B, R, C, S, T, D, rod, tube, texq, sign, block, bake, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import * as U from '../../core/ui.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

// Exhibition Road: flat granite with the big criss-cross lines, the striped terracotta museum on one side, red brick and a cupola on the other
const paving = () => { const L = []; for (let z = 4; z > -26; z -= 2.1) for (const q of [-1, 1]) L.push([11.31, .012, .13, '#77757c', 0, q > 0 ? .004 : .008, z, q * PI / 4]); return G(B(8, .02, 46, '#c3beb6', 0, -.016, -9), bake(L, { cast: false }), ...[-4, 4].map(x => B(.22, .05, 40, '#8b8890', x, 0, -9))); };
const nhm = () => { const t = '#c9895c', b = '#7f97ad', st = '#e9dcc3', dk = '#3d3a52'; const L = [B(3, 4.4, 24, t, 0, 0, -10)]; for (let j = 0; j < 7; j++) L.push(B(3.06, .1, 24.06, b, 0, .5 + j * .58, -10)); for (let i = 0; i < 17; i++) { const z = 1 - i * 1.35; for (const [y, h] of [[.6, .9], [2.0, 1.0], [3.4, .5]]) L.push(B(.08, h, .5, dk, 1.52, y, z), C(.25, .25, .08, st, 1.5, y + h, z, 10).rz(PI / 2)); L.push(B(.16, 4.4, .2, st, 1.55, 0, z - .67)); }
  for (const z of [-7.2, -10.6]) L.push(B(2.2, 7.4, 1.8, t, .9, 0, z), ...[1, 2, 3, 4, 5, 6].map(j => B(2.26, .12, 1.86, b, .9, j * 1.05, z)), B(.08, 1.2, .5, dk, 2.02, 5.6, z), B(2.4, .16, 2.0, st, .9, 7.4, z), C(0, 1.25, 2.0, '#6d7f94', .9, 7.5, z, 4).ry(PI / 4), C(.02, .05, .7, '#d9a92f', .9, 9.4, z, 5)); return G(...L); };
const vam = () => { const br = '#b8624a', st = '#ecdfc6', dk = '#3f4058'; const L = [B(3, 3.8, 22, br, 0, 0, -10), B(3.1, .22, 22.1, st, 0, 1.5, -10), B(3.2, .3, 22.2, st, 0, 3.8, -10)]; for (let i = 0; i < 14; i++) { const z = .2 - i * 1.55; L.push(B(.08, 1.0, .66, dk, -1.52, .25, z), B(.08, 1.3, .6, dk, -1.52, 2.0, z), C(.3, .3, .08, st, -1.5, 3.3, z, 12).rz(PI / 2), B(.2, 3.8, .26, st, -1.55, 0, z - .77)); }
  L.push(B(2.4, 1.6, 3.0, st, -.4, 4.0, -9), C(.9, 1.1, 1.3, st, -.4, 5.6, -9, 10), S(.95, '#8fb0a4', -.4, 6.95, -9, 2).sc(1, 1.1, 1), C(.02, .06, .9, '#d9a92f', -.4, 7.9, -9, 5)); return G(...L); };
const memorial = () => G(B(2.2, .6, 2.2, '#d9d2c4'), ...[-1, 1].flatMap(a => [-1, 1].map(k => B(.22, 2.2, .22, '#cfc6b2', a * .65, .6, k * .65))), C(0, 1.25, 1.2, '#b8a25a', 0, 2.8, 0, 4).ry(PI / 4), B(.45, .9, .45, '#d9a92f', 0, 3.6, 0), C(0, .34, 2.0, '#d9b84a', 0, 4.5, 0, 6), C(.02, .03, .6, '#f0cf5a', 0, 6.4, 0, 5), B(.3, .03, .03, '#f0cf5a', 0, 6.75, 0), S(.22, '#e2b93a', 0, 1.5, 0, 1).sc(1, 1.6, 1));
// Kensington Palace across the water
const palace = () => { const br = '#b86a50', st = '#f0e6d2', gl = '#4a5578', rf = '#55586e'; const win = (x, y, w = .34, h = .6) => [B(w + .08, h + .08, .05, st, x, y - .04, 1.02), B(w, h, .06, gl, x, y, 1.03), B(.03, h, .07, st, x, y, 1.04)];
  return G(B(9.6, 2.7, 2, br), B(9.8, .14, 2.12, st, 0, 2.7, 0), B(9.4, .55, 1.6, rf, 0, 2.84, 0), B(3.2, 3.6, 2.2, shade(br, 1.06), 0, 0, .02), B(3.4, .14, 2.34, st, 0, 3.6, 0), ...N(5, i => S(.11, st, -1.4 + i * .7, 3.85, 1.0, 1)), ...[-4.2, -3.5, -2.8, -2.1, 2.1, 2.8, 3.5, 4.2].flatMap(x => [...win(x, .45), ...win(x, 1.6)]), ...[-1.0, -.35, .35, 1.0].flatMap(x => [...win(x, .45, .36, .8), ...win(x, 1.8, .36, .8)].map(o => (o.position.z += .12, o))), ...[-3, 3].map(x => B(.3, .7, .3, br, x, 3.2, 0))); };
const swan = () => { const w = '#fbfaf5'; return G(S(.24, w, 0, .17, -.02, 2).sc(.95, .72, 1.4), ...[-1, 1].map(q => S(.17, shade(w, .95), q * .15, .24, -.08, 1).sc(.42, .8, 1.5).rz(q * -.3)), C(0, .08, .22, w, 0, .2, -.34, 6).rx(-1.1), tube([[0, .2, .24], [0, .38, .36], [0, .55, .27], [0, .68, .3], [0, .68, .38]], .045, w, {}, 7), S(.075, w, 0, .68, .39, 1).sc(.9, .85, 1.15), C(.012, .04, .14, '#f08a2b', 0, .665, .45, 6).rx(PI / 2 + .25), ...[-1, 1].map(q => S(.014, '#14121a', q * .06, .7, .43, 0))); };
const oar = () => G(C(.022, .022, 2.2, '#d9c9a0'), B(.19, .5, .03, '#14285a', 0, 2.15, 0), B(.19, .08, .034, '#f4f1ec', 0, 2.3, 0), C(.036, .036, .26, '#23252f', 0, .05, 0));

const devPhone = (s, mode, o, clock) => PR.phone(mode, 0, 0, 0, { h: .5, o, clock: () => clock(s.ctl(s.now || 0)) });

export default { '805': {
  mood: 'day', title: 'OXFORD vs IMPERIAL\n*HE ROWED BACKWARDS*', hook: 'strip', gap: { 14: 1.6 },
  end: { mode: 'climb', who: 'dev,ox', arm: ['mogpose', 'facepalm'], x: ['mogsmirk', 'sad'] }, stk: { climb: { done: 3.4 }, board: { lab: 'Imperial', me: 'Dev', from: 24, to: 1 } }, music: 'phonk*1.1',
  look: { key: [1.3, 1.12, .9], sky: [.52, .62, .84] },
  cast: { ox: ['s1 h:side/blond t:suit/navy/white/sky l:tan f:brown b:1.12 w:1.22', -.72, .35, 28, { to: 'dev' }], dev: ['s5 h:mop/black t:hoodie/grey l:navy f:white g', .72, .35, -28, { to: 'ox', x: 'tired' }], ref: ['s3 h:bun/black t:stripe/white/black l:black f:black', 0, -.75, 0, { to: 'cam' }], w: ['s4 h:afro/black t:puffer/aqua l:char f:white', 1.8, -7.2, 0, { to: 'cam' }], wet: ['s1 h:side/blond t:shirt/white l:tan f:brown b:1.0 w:1.1', 59.55, -2.3, 14, { to: 'cam', x: 'sad' }] },
  set(s) {
    // the road
    s.add(PR.floor(60, 70, '#d6d0c4').at(0, -.025, -10), paving(), nhm().at(-7.2, 0, 0), vam().at(7.2, 0, 0), B(30, .04, 14, '#76a858', 0, -.01, -31), memorial().at(-2.6, 0, -30), ...[-7, -4.8, 3.4, 5.6, 8].map((x, i) => PR.tree(x, -27 - (i % 2) * 2, { h: 3 + (i % 3) * .5, c: ['#4a8f4a', '#67a84c'][i % 2] })),
      ...N(31, i => Math.abs(i - 15) > 3 ? G(C(.025, .03, 1.3, '#1d1f28'), C(0, .05, .12, '#d9a92f', 0, 1.3, 0, 5)).at(-7.5 + i * .5, 0, -24.6) : null), B(4.4, .07, .07, '#1d1f28', -5.3, .95, -24.6), B(4.4, .07, .07, '#1d1f28', 5.3, .95, -24.6),
      ...[-3.3, 3.3].flatMap(x => [-3.5, -11, -18.5].map(z => G(C(.05, .08, 5.2, '#8f939f'), B(.34, .12, .34, '#fff2c0!', 0, 5.2, 0)).at(x, 0, z))),
      G(C(.035, .035, 2.3, '#3a3f52'), sign('EXHIBITION ROAD', 1.45, .26, { bg: '#ffffff', c: '#14141c', font: 'InterX', b: .08, bc: '#14141c' }, 0, 2.3, .04), sign('S.W.7', .5, .16, { bg: '#ffffff', c: '#c8202f', font: 'InterX' }, 0, 2.03, .04)).at(2.3, 0, -1.7).ry(-.2),
      sign('IMPERIAL', 1.5, .34, { bg: '#0000cd', c: '#ffffff', font: 'InterX', glow: 1 }, 2.9, 3.3, -3.8, -.45), PR.bench(-3.2, -2.2, { ry: PI / 2 }));
    const or = s.prop('oar', oar()); or.at(-1.5, 0, .1).rz(.07);
    // goggles pushed up on Dev's head
    const H = s.P.dev.head; H.add(G(R(.46, .045, .012, '#23252f', 0, .155, .214, .005), ...[-1, 1].map(q => R(.14, .09, .04, '#8fd8ff', q * .1, .13, .23, .018))));
    // the crowd on the pavement
    [['s2 h:bob/black t:sweater/wine l:char', -2.4, -.8, 40], ['s6 h:crop/black t:puffer/orange l:navy', -2.85, .3, 60], ['s1 h:pony/ginger t:hoodie/teal l:black', 2.3, -.7, -40], ['s4 h:afro/black t:tee/yellow l:navy', 2.8, .4, -60], ['s7 h:bun/black t:hoodie/lilac l:char', 1.8, -1.9, -20], ['s2 h:side/brown t:shirt/sky l:navy', -1.7, -2.0, 20]].forEach(([sp, x, z, y]) => s.extra(sp, x, z, y, { act: 'nod' }));
    // the Boat Race: he sits facing backwards
    s.add(B(16, .1, 22, '#5f93b4', -60, -.1, -4), ...N(22, i => B(.9, .006, .04, '#b9dcec', -60 - 4 + (i * 37 % 80) / 10, .004, 2 - (i * 53 % 120) / 10)), B(20, .9, .6, '#9aa877', -60, 0, -11), ...N(6, i => PR.tree(-66 + i * 2.4, -11.6, { h: 2.6 })));
    const boat = s.prop('boat', G(R(.8, .3, 3.0, '#f1ead8', 0, .02, 0, .14), R(.6, .04, 2.6, '#8a5a34', 0, .32, 0, .02), B(.82, .07, 3.02, '#14285a', 0, .2, 0), ...[-1, 1].map(q => G(rod([q * .35, .55, .25], [q * 1.75, .06, .55], .022, '#d9c9a0'), R(.34, .03, .18, '#14285a', q * 1.85, .03, .58, .01))))); boat.at(-60, 0, 0); s.mark('row', -60, .05, 0);
    const weir = s.prop('weir', G(C(.05, .05, 1.6, '#3a3f52'), sign('WEIR AHEAD', 1.5, .5, { bg: '#ffd23f', c: '#14141c', font: 'Anton', b: .06, bc: '#14141c' }, 0, 1.75, .06))); weir.at(-59.2, 0, -3.8);
    // the Round Pond
    s.add(B(34, .1, 30, '#79ab58', 60, -.11, -6), C(5.2, 5.2, .02, '#5c98c2', 60, -.008, -3.2, 40), T(5.25, .11, '#d8d0bc', 60, .05, -3.2, 48).rx(PI / 2), ...N(16, i => B(.7 + (i % 3) * .3, .004, .035, '#bfe0f2', 57 + (i * 41 % 60) / 10, .014, -6.6 + (i * 29 % 62) / 10)), palace().at(60, 0, -13.2), ...[-7.4, -6, 6.2, 7.8].map((x, i) => PR.tree(60 + x, -9 - (i % 2) * 2.2, { h: 3.1 + (i % 2) * .6, c: '#4d8f46' })), PR.bench(63.9, 2.2, { ry: -.7 }), PR.duck('#8a6a46', .8).at(62.6, .02, -4.4).ry(-.7), PR.duck('#8a6a46', .7).at(57.2, .02, -5.3).ry(.9));
    const sw = s.prop('swan', swan()); sw.at(62.3, 0, -3); const bz = s.prop('bz', G(R(.72, .07, .56, '#17285c', 0, 0, 0, .03), ...[-1, 1].map(q => R(.2, .06, .46, '#17285c', q * .42, 0, -.08, .025).ry(q * .6)), B(.03, .012, .5, '#f4f1ec', -.14, .07, .02).ry(.25), B(.03, .012, .5, '#f4f1ec', .14, .07, .02).ry(-.25), S(.022, '#e0b23a', 0, .085, .08, 0), S(.022, '#e0b23a', 0, .085, .18, 0))); bz.at(60.65, -.4, -1.35);
    const drops = N(46, i => S(.035 + (i % 3) * .015, '#d6f0ff', 0, -5, 0, 0)); s.add(drops); const rings = N(3, i => { const r = T(1, .022, '#e8f8ff', 60, -5, -2.3, 40).rx(PI / 2); s.add(r); return r; });
    s.mark('home', -.72, .35, 28); s.mark('s1', -.55, -1.6, 0); s.mark('s2', -.15, -8.5, 0); s.mark('s3', 0, -15, 0); s.mark('pa', 60, 1.5, 0); s.mark('pin', 60, -2.3, 0); s.mark('dpond', 58.95, 1.55, 16);
    // phones in front of Dev for the screens, and the street screen
    const ph = s.prop('ph', devPhone(s, 'climb', { done: 9 }, c => c.on('summit') ? 9 + c.cue('summit') : Math.min(8.9, Math.max(0, c.cue('climb'))))); ph.at(.72, -5, .85);
    const lb = s.prop('lb', devPhone(s, 'board', { lab: 'Imperial', me: 'Dev', from: 24, to: 1, d: 1.0 }, c => Math.max(0, c.cue('top')))); lb.at(.72, -5, .85);
    const scr = texq(1.12, 2.0, (g, W, H) => { const c = s.ctl(s.now || 0); if (c.on('every')) U.screen(g, W, H, 'board', c.cue('every'), { lab: 'Imperial', me: 'Dev', from: 24, to: 1 }); else U.screen(g, W, H, 'climb', Math.max(0, c.cue('site')), {}); }, 0, 1.62, .075, 0, { res: 520, glow: 1, dyn: 1 });
    const panel = s.prop('panel', G(R(1.26, 2.16, .13, '#1d1f28', 0, .54, 0, .03), B(.16, .54, .1, '#3a3f52'), scr)); panel.at(-2.45, 0, -.9).ry(.2);
    s.ox = mogKit(s.P.ox); s.dv = mogKit(s.P.dev); s.wt_ = mogKit(s.P.wet);
    s.cams.est = { eye: [.2, 1.35, 7.4], look: [0, 2.05, -3], fov: 46, deep: 60 }; s.cams.wide = { eye: [.1, 1.8, 6.2], look: [0, 1.4, -.4], fov: 41, deep: 45 };
    s.cams.boat = { eye: [-59.6, 1.6, 5.0], look: [-59.9, 1.1, -1.4], fov: 40, deep: 40 }; s.cams.back = () => { const p = s.P.ox.root.position; return { eye: [p.x + .7, 1.75, p.z + 4.6], look: [p.x, 1.35, p.z - 1.5], fov: 40, deep: 60 }; };
    s.cams.road = { eye: [1.4, 5.2, 3.5], look: [0, 1.4, -14], fov: 42, deep: 80 }; s.cams.pond = { eye: [60.4, 2.0, 4.6], look: [60, 1.05, -3], fov: 42, deep: 50 }; s.cams.pondw = { eye: [61, 3.6, 8.2], look: [60, 1.5, -6], fov: 44, deep: 80 }; s.cams.mogp = { eye: [59.7, 1.7, 5.6], look: [59.7, 1.1, -1.2], fov: 40, deep: 50 };
    s.cams.vox = { eye: [1.3, 1.55, -3.9], look: [1.8, 1.4, -7.2], fov: 36, deep: 20 };
    return (t, c) => {
      s.now = t; const O = s.P.ox.root, W = s.P.wet.root, spl = c.cue('splash'), swn = c.on('swan');
      const rise = c.cue('rise'), r = rise < 0 ? 0 : eio(cl(rise / .7)); setMog(s.dv, .12 + .88 * r); sizeOf(s.P.dev, 1 + .1 * r);
      setMog(s.ox, spl < 0 ? 1 : 0); sizeOf(s.P.ox, spl < 0 ? 1.04 : lerp(1.04, .86, back(cl(spl / .7)))); setMog(s.wt_, 0); sizeOf(s.P.wet, .86);
      boat.position.z = c.on('boat') ? -.45 * c.cue('boat') : 0; if (c.on('boat') && !c.on('unboat')) { O.position.set(-60, -.06, boat.position.z + .15); O.rotation.y = 0; }
      if (spl >= 0) { O.position.y = -.6 * eo(cl(spl / .3)) + .02 * sin(t * 2.2); }
      O.visible = !swn; W.visible = swn; if (swn) W.position.y = -.56 + .015 * sin(t * 2);
      drops.forEach((d, i) => { const a = i * 2.4, v = .6 + (i * 7 % 11) / 11 * 1.7, u = spl - (i % 5) * .02; if (spl < 0 || u < 0 || u > 1.1) { d.position.y = -5; return; } d.position.set(60 + cos(a) * v * u, .1 + (2.6 + (i % 4) * .7) * u - 4.6 * u * u, -2.3 + sin(a) * v * u * .7); });
      rings.forEach((q, i) => { const u = spl < 0 ? -1 : (spl - i * .35) % 2.1; q.position.y = u < 0 ? -5 : .02; const k = .4 + Math.max(0, u) * 1.1; q.scale.set(k, k, Math.max(.1, 1 - u / 2.1)); });
      const on = c.on('swan'); bz.position.y = on ? .01 + .012 * sin(t * 2.3) : -.4; if (on) { sw.position.set(60.65, .07 + .012 * sin(t * 2.3), -1.37); sw.rotation.y = -.55; } else { sw.position.set(62.3 + .2 * sin(t * .4), .02, -3); sw.rotation.y = -1.1; }
      const inPh = c.on('climb') && !c.on('top'), inLb = c.on('top') && !c.on('phoff'); ph.position.y = inPh ? .92 : -5; lb.position.y = inLb ? .92 : -5; ph.visible = inPh; lb.visible = inLb; panel.visible = c.on('site'); for (const b of s.extras) b.visible = !c.on('site'); const away = c.on('go') && !c.on('phoff'); s.P.ref.root.visible = !away; s.P.w.root.visible = !away; if (away && !c.on('climb')) s.P.dev.root.visible = false; else s.P.dev.root.visible = true;
    };
  },
  shots: `
1 cam est push | ox:mog+mogpose, dev:tired+rest | #boom
.@Oxford low ox crash | ox:mogsmirk+mogpose+slowturn | #mogged:.4
.@Imperial two ox,dev push | ox:mogsmirk+look>dev, dev:tired+sad+look>ox | #swish
2 cu ref crash | ref:sus+jab | #whistle
3 cu ox y22 | ox:mog+chinup | tilt:ox~+5° ; #ding
.@measured xcu ox y-18 | ox:mog+jaw | #spark
4 wide crash | ox:mogsmirk+mogpose, ref:wow+gasp2, dev:flat+rest | crowd:gasp ; #gasp
5 mcu ox y-28 | ox:mog+jaw | scan:ox~HEIGHT 6'4~RACE BOAT~BLUE DARK^2.4 ; #type
.@Shoulders ms ox y15 push | ox:mog+mogpose | pop:WARDROBE~yellow~360~130@wardrobe ; #thud@wardrobe
6 cu dev push | dev:tired+rest+look>cam | #scratch
.@lab cu dev y28 | dev:tired+scratch | pop:4:00 AM~white~330~160 ; #clock
.@thought mcu dev y-20 crash | dev:nerv+look>left | pop:FIRE DRILL?~orange~330~140@fire ; #squeak
7 cu ref | ref:flat+shrug | tier:MTN~300 ; #over
8 low ox long push | ox:mog+mogpose+slowturn | #riser
.@light xcu ox y30 | ox:mog+jaw | #spark
9 cam boat push | ox:at>row+sit=.34+row+mogsmirk, ox:look>cam | !boat ; #splash:.4
.@Four cam boat y-16 d.85 | - | #oar
.@going cam boat y10 pull | ox:smug | pop:?~yellow~380~260 ; #boing
10 cam wide y-8 | ox:at>home+mog+mogpose+stand, ox:back>s1~.9@back, dev:at>.72/.35/-28+flat+phone+down | !unboat
.@keeps cam back | ox:back>s2~2.4+mog+mogpose | !go ; #whoosh:.5
.@All cam road long pull | ox:back>s3~2.6 | #swoop
.@Into cam pond push | ox:at>pa+mog+mogpose, ox:back>pin~1.1 | #wind:.4
.@Pond cam pond crash | ox:shock+surrender@+.05 | !splash ; #splash ; #crash:.5
11 cam pond y14 d.85 crash | ox:shock+surrender | crowd:gasp ; #gasp
12 cu dev y20 push | dev:flat+phone+down+look>down | #tick
.@Forty ins ph d1 u-.1 long | - | !climb ; #type ; #type@seconds
.@summit ins ph d.92 u-.1 static | - | !summit ; #level
.@Top ins lb d.95 u-.1 static | - | !top ; #rankup
13 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup ; !phoff
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low dev crash | dev:mog+mogpose+level | !rise ; tier:CHAD~300 ; #rankup ; conf
13@end cam mogp static | dev:at>dpond+mogsmirk+mogpose, ox:sad+headhold+look>dev | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
14 cam vox crash | w:wow+talk, dev:at>.72/.35/-28 | tag:w~A WITNESS ; #shutter
.@Exhibition cam vox d.85 y12 | w:wow+present | #tick
.@left cam vox | w:walk>4.6/-8.4~1.5+sad | #whoosh
15 cam pond y-12 long push | wet:sad+droop | !swan ; #quack:.5
.@swan ins swan d1.5 p12 | - | #quack
.@blazer ins bz d1.5 p24 | wet:sad+look>left | #sad:.5
16 cam pondw long pull | wet:sad+droop+look>up | #wind:.4
.@Not cu wet y-25 push | wet:flat+look>right | #tick
17 ins panel d.8 u-.1 static | - | !site ; #ding
.@seconds ins panel d.72 u-.1 y10 | - | #type
.@every ins panel d.76 u-.1 static | - | !every ; #level
`,
} };
