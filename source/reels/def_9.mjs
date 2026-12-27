// Ram pump memes, 901 to 905. One pump, built once here, that clacks sixty times a minute in every reel.
import { PR, randSpec, lab, vis, stkLogo, G, B, R, C, S, T, D, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade, rod, THREE } from '../core/base2.mjs';
import { PAL, wear, fpanel } from '../core/merch.mjs';
const D9 = {}; const BLU = '#4aa8e0', BRS = '#d9a92f', PIPE = '#8a93a3';
const fsign = (f, w, x, y, z, ry = 0) => { const [a, b, c] = PAL[f] || ['#141414', '#ffffff', '#ff8a1f']; return G(R(w + .14, w * .24, .08, c, 0, 0, 0, .03), R(w + .06, w * .2, .1, a, 0, w * .02, 0, .02), texq(w, w * .17, (g, W, H) => block(g, f, W * .03, H * .05, W * .94, H * .9, { font: 'InterX', c: b }), 0, w * .12, .056, 0, { cut: true, res: 420 })).at(x, y, z).ry(ry); };
const room = (s, x, { f = '#c9ced8', w = '#e4e9f0', sk = '#ffffff', wd = 9, d = 7 } = {}) => s.add(PR.room(wd, d, 4.4, { f, w1: w, skirt: sk }).at(x, 0, 0));
// the pump. up: how high its thin pipe climbs. o.run(t): the valve slams once a second, the body jumps, water spits out of the valve and one drop goes up the pipe
const pump = ({ c = '#2f7d4a', up = 1.0, feet = 1 } = {}) => {
  const o = G(), b = G(), dk = shade(c, .78); o.add(b);
  b.add(feet && R(1.25, .07, .44, '#7a5236', 0, 0, 0, .015), ...[-.38, .36].map(x => R(.1, .16, .3, dk, x, .06, 0, .02)), C(.13, .13, .96, c, 0, 0, 0, 18).rz(PI / 2).at(.48, .27, 0), ...[-.47, -.08, .47].map(x => C(.19, .19, .05, dk, 0, 0, 0, 18).rz(PI / 2).at(x + .025, .27, 0)), ...N(6, i => S(.02, BRS, .5, .27 + .155 * sin(i * TAU / 6), .155 * cos(i * TAU / 6), 0)),
    C(.09, .09, .7, PIPE, 0, 0, 0, 16).rz(PI / 2).at(-.48, .27, 0), C(.14, .14, .14, dk, .2, .36, 0, 18), C(.23, .23, .46, c, .2, .48, 0, 22), S(.23, c, .2, .94, 0, 2), ...[.5, .9].map(y => T(.232, .022, dk, .2, y, 0, 26).rx(PI / 2)), S(.045, BRS, .2, 1.18, 0, 1),
    C(.11, .13, .16, BRS, -.27, .36, 0, 16), T(.12, .02, shade(BRS, .8), -.27, .52, 0, 18).rx(PI / 2));
  const vl = G(C(.018, .018, .3, '#dfe3ea', 0, 0, 0, 8), C(.1, .1, .05, '#c8322b', 0, .28, 0, 16), S(.03, BRS, 0, .35, 0, 0)).at(-.27, .44, 0); b.add(vl);
  const P = [[.44, .62, 0], [.66, .62, 0], [.66, .62 + up, 0], [.86, .62 + up, 0]], L = [.22, up, .2], tot = L[0] + L[1] + L[2]; b.add(rod(P[0], P[1], .045, '#bfe0f0@.4'), rod(P[1], P[2], .045, '#bfe0f0@.4'), rod(P[2], P[3], .045, '#bfe0f0@.4'), S(.055, BRS, ...P[1], 1), S(.055, BRS, ...P[2], 1));
  const at = k => { let d = cl(k) * tot, i = 0; while (i < 2 && d > L[i]) { d -= L[i]; i++; } return P[i].map((v, j) => lerp(v, P[i + 1][j], cl(d / L[i]))); };
  const dr = N(5, () => { const m = S(.036, BLU, 0, 0, 0, 1); b.add(m); return m; }), fall = S(.04, BLU, 0, 0, 0, 1), sp = N(9, () => { const m = S(.032, BLU, 0, 0, 0, 1); b.add(m); return m; }); b.add(fall);
  o.vl = vl; o.run = (t, on = 1) => { const k = ((t % 1) + 1) % 1, n = Math.floor(t); vl.position.y = .44 + (on ? (k < .12 ? .1 * k / .12 : k < .55 ? .1 : .1 * (1 - cl((k - .55) / .12))) : 0); b.position.y = on ? .035 * abs(sin(k * 22)) * Math.exp(-k * 9) : 0; b.rotation.z = on ? .02 * sin(k * 30) * Math.exp(-k * 7) : 0;
    dr.forEach((m, i) => { const q = (i + eio(cl(k / .35))) / 5; m.position.set(...at(q)); m.visible = !!on; }); const f = cl((k - .3) / .5); fall.visible = !!on && k > .3 && f < 1; fall.position.set(P[3][0] + .03 + .05 * f, P[3][1] - .5 * f * f, 0);
    sp.forEach((m, i) => { const q = (k - .5 - (i % 3) * .05) / .42, a = i * 2.4 + n, r = .16 + .06 * (i % 3); m.visible = !!on && q > 0 && q < 1; m.position.set(-.27 + r * cos(a) * q * 1.4, .55 + .75 * q - 1.25 * q * q, r * sin(a) * q * 1.4 + .04); m.scale.setScalar(1 - .5 * cl(q)); }); };
  return o; };
const clack = (s, a, b, g = .2) => { for (let t = Math.ceil(a); t < Math.min(b, s.tEnd - .3); t++) s.sfx.push({ n: 'clack', t, g }); };
const jug = (c = BLU) => G(C(.075, .07, .2, '#dff0f8@.35', 0, 0, 0, 14), C(.066, .062, .16, c, 0, .012, 0, 14), C(.04, .04, .05, '#ffffff', 0, .2, 0, 12));
// a field with a stream in it, built at x, with a place for the pump beside the water
const field = (s, x, { eve } = {}) => { const g = G(PR.floor(16, 30, eve ? '#7f9a4a' : '#86b85a'), ...[[-3.6, -4.6, 3.2], [2.2, -5.4, 3.8], [6, -5, 3]].map(([a, z, r], i) => S(r, ['#6fa04a', '#5f8f45', '#78ab50'][i], a, -r * .62, z, 2)), PR.tree(-2.3, -2.4, { h: 2.6 }), PR.tree(2.7, -2.9, { h: 2.1, c: '#5fa84a' }), B(1.15, .03, 30, '#3f94c8', .95, 0, 0, { cast: false }), ...N(16, i => S(.12 + (i * 7 % 5) * .03, ['#8a8d96', '#a5a8b0', '#74777f'][i % 3], .95 + (i % 2 ? .66 : -.66), .03, 2.6 - i * .5, 0)), ...N(22, i => B(.03, .16, .03, i % 3 ? '#5f9a3a' : '#ffd23f', -3 + (i * 1.37 % 5.6) - (i % 2) * .4, 0, 2.2 - (i * .83 % 4.4)))).at(x, 0, 0); s.add(g); const w = N(9, i => { const m = B(.5, .012, .05, '#bfe4f6', x + .95, .032, 0, { cast: false }); s.add(m); return m; }); return t => w.forEach((m, i) => { m.position.z = ((i * .75 + t * .9) % 6.6) - 3.6; m.position.x = x + .95 + .22 * sin(i * 2.3); }); };
// ------------------------------------------------------------------ 901
D9['901'] = {
  mood: 'office', title: 'HE ONLY KNOWS ABOUT\n*RAM PUMPS*', end: { mode: 'hire', who: 'you,int', arm: ['present', 'clap'] }, stk: { q: 'Tell me about yourself.' }, music: 'quirky*.8',
  cast: { int: ['s5 h:bun/black t:suit/navy/white l:navy lash ear:gold f:black', .95, -.1, -38, { to: 'you', seat: .46, base: 'sit' }], you: ['s2 h:crop/brown t:shirt/white tie:green l:char f:black', -.95, -.1, 38, { to: 'int', seat: .46, base: 'sit' }] },
  set(s) {
    room(s, 0, { f: '#cfd6cf', w: '#e2ede6' }); s.add(fsign('JANE STREET', 2.7, 0, 3.0, -3.4), PR.plant(-2.6, -2.7, { h: 1.2 }), PR.plant(2.7, -2.7, { h: 1.1, seed: 4 }), PR.table(1.25, .8, .72, '#ffffff', { z: .1 }), PR.chair(-.95, -.15, { c: '#2f7d4a', ry: .66 }), PR.chair(.95, -.15, { c: '#2f7d4a', ry: -.66 }), R(3.4, .9, .5, '#ffffff', 0, 0, -3.0, .03)); const bulb = N(2, i => { const x = i ? .9 : -.9, on = S(.13, '#fff3c4!', x, 2.95, -.4, 1), off = S(.13, '#5a5f6e', x, 2.95, -.4, 1); s.add(on, off, C(.012, .012, 1.4, '#2a2b33', x, 3.05, -.4, 6), C(.05, .2, .16, '#2a2b33', x, 3.0, -.4, 14)); return [on, off]; });
    const rp = s.prop('rp', pump({ up: .85 })).at(-.03, .73, .1).sc(.72); const wv = field(s, 14);
    const old = pump({ up: .9 }); s.prop('old', old).at(13.55, .03, .5);
    // two valves on their own, taking turns
    const vv = s.prop('vv', G(R(1.1, .3, .4, '#2f7d4a', 0, 0, 0, .05), ...[-.28, .28].map(x => C(.16, .18, .16, BRS, x, .3, 0, 18)))).at(0, .78, .15); const V2 = [-.28, .28].map((x, i) => { const g = G(C(.03, .03, .42, '#dfe3ea', 0, 0, 0, 10), C(.17, .17, .07, '#c8322b', 0, .38, 0, 18)); vv.add(g); g.position.set(x, .34, 0); const l = [S(.055, '#4be08a!', x, .16, .21, 1), S(.055, '#ff5a5a!', x, .16, .21, 1)]; vv.add(l[0], l[1]); return [g, l]; });
    // nine wasted, one lifted
    const jg = N(9, i => { const m = jug('#e0705a'); m.at(-.42 + (i % 3) * .2, .73 + Math.floor(i / 3) * .26, .1 + .001 * i); s.add(m); return m; }); const lit = s.prop('lit', G(B(1.2, .8, .3, '#ffffff@.01', .02, .75, .1))); s.add(lit); const top = jug(); s.add(top); const pod = G(C(.16, .18, .55, BRS, 0, 0, 0, 18)).at(.46, .73, .1); s.add(pod);
    const ga = s.prop('ga', G(C(.36, .36, .1, '#2a2b33', 0, 0, 0, 30).rx(PI / 2), D(.32, '#fffdf7', 0, 0, .105, 30), ...N(11, i => { const a = -2.2 + i * .44; return B(.018, .07, .008, i > 7 ? '#e0383e' : '#1b1626', 0, -.035, 0).at(.26 * sin(a), .26 * cos(a), .112).rz(-a); }), texq(.34, .1, (g, w, h) => block(g, 'PRESSURE', 0, 0, w, h, { font: 'InterX', c: '#1b1626' }), 0, -.16, .112, 0, { cut: true, res: 700 }), C(.05, .05, .2, BRS, 0, -.52, 0, 12))).at(0, 1.36, .15); const nd = G(B(.022, .25, .01, '#e0383e', 0, 0, 0)).at(0, 0, .12); ga.add(nd, S(.035, '#1b1626', 0, 0, .12, 1));
    s.cams.wide = { eye: [0, 1.85, 5.9], look: [0, 1.32, -.2], fov: 40 }; s.cams.str = { eye: [13.35, 1.6, 7.4], look: [13.35, 1.0, .2], fov: 38 }; s.mark('st', 12.8, .35, 50); clack(s, s.wt(2, 'Ram'), s.dur, .22);
    return (t, c) => { wv(t); bulb.forEach(([a, b]) => { a.visible = !c.on('dark'); b.visible = !!c.on('dark'); }); const swap = vis(c, 'vv', 'novv') || vis(c, 'lit', 'nolit') || vis(c, 'ga', 'noga'); rp.visible = c.on('pump') && !swap; const k = back(c.cue('pump') / .35); rp.scale.setScalar(Math.max(.01, .72 * k)); rp.run(t); old.run(t);
      vv.visible = vis(c, 'vv', 'novv'); const o1 = (t % 1.2) < .6; V2.forEach(([g, l], i) => { const op = o1 === !i, q = (t % .6) / .14; g.position.y = lerp(op ? .3 : .5, op ? .5 : .3, eio(q)); l[0].visible = op; l[1].visible = !op; });
      const sh = vis(c, 'lit', 'nolit'); lit.visible = sh; pod.visible = sh; jg.forEach((m, i) => { m.visible = sh && c.cue('lit') > i * .07; m.scale.setScalar(Math.max(.01, back((c.cue('lit') - i * .07) / .2))); }); top.visible = sh && c.on('one'); const u = eo(c.cue('one') / .4); top.position.set(.46, 1.28 + .5 * (1 - u), .1); top.scale.setScalar(1.35);
      ga.visible = vis(c, 'ga', 'noga'); nd.rotation.z = 2.2 - 3.7 * eio(c.cue('ga') / .9) + .05 * sin(t * 40); };
  },
  shots: `
1 wide push | you:nerv+rub, int:flat+write | #tick@plan ; pop:NO PLAN~white~360~130@plan^.62 ; #tick@notes ; pop:NO NOTES~white~360~130@notes^.62
.@electricity cu you crash | you:scared+headhold | !dark ; #slidedown ; pop:NO ELECTRICITY~yellow~360~110
2 cu you push | you:think+chin | #clock:.5
.@Ram ins rp p8 d.98 crash | - | !pump ; #ding ; #boom:.5
3 cu int | int:smile+talk | #tick
4 cu you crash | you:proud+point>rp | #ding
.@With ins rp p6 x.1 u.1 d.9 | - | #bubble:.5
5 cu int push | int:sus+chin | #tick
6 cu you | you:happy+fingers | #ding
.@one ins vv p12 d1.15 crash | - | !vv ; #clack ; #clack@other
7 cu int crash | int:sus+tilt+write | !novv ; #sting:.6
8 ins lit p10 d1.1 | - | !lit ; #count ; pop:9 WASTED~red~360~120
.@1 ins lit p10 d.95 crash | - | !one ; #ding ; pop:1 LIFTED~green~360~120
9 cu int | int:worry+steeple | !nolit ; #tick
10 ins ga p4 d1.25 crash | - | !ga ; #steam
.@works cu you crash | you:smug+hips | !noga ; #ding
11 cu int push | int:flat+pinch | #clock:.5
12 cam str push | you:at>st+stand+proud+hips+look>cam | box:5 years later~white~330 ; #gull:.3 ; #splash:.4
.@clack ins old p8 d.85 crash | - | #clack ; #splash:.5
13 wide | you:at>-.95/-.1/38/0+sit+smile, int:tired+droop | #tick
14 cu you crash | you:star+gasp+lean | #ding
.@stream cu int crash | int:shock+look>cam | #badum
15 two you,int | you:happy+thumbs, int:cringe+facepalm | #tick
`.replace('+lean', ''),
};
// ------------------------------------------------------------------ 902
const stick = () => { const g = G(R(1.7, .5, .06, '#1f7a4a', 0, 0, 0, .02), ...N(8, i => R(.15, .26, .05, '#1b1b22', -.7 + i * .2, .15, .05, .01)), ...N(22, i => B(.05, .09, .066, BRS, -.77 + i * .073, -.02, .003)), B(.06, .1, .08, '#0f4a2a', .12, -.03, 0), texq(.5, .09, (g2, w, h) => block(g2, 'RAM  32 GB', 0, 0, w, h, { font: 'InterX', c: '#ffffff' }), -.45, .46, .035, 0, { cut: true, res: 700 })); return g; };
D9['902'] = {
  mood: 'office', title: 'HE BUILT\n*HIS OWN RAM*', nofeat: 1, end: { mode: 'hire', who: 'ed,int', arm: ['proud', 'thumbs'].map(a => a === 'proud' ? 'hips' : a) }, stk: { q: "Tell me about something you've built." }, music: 'funk*.7',
  cast: { ed: ['s2 h:mop/ginger t:sweater/olive l:brown f:brown', -1.05, .5, 42, { to: 'int', seat: .46, base: 'sit' }], int: ['s4 h:ring/black t:shirt/sky tie:navy l:navy g', .55, -.45, -24, { to: 'ed', seat: .46, base: 'sit' }], two: ['s7 h:bob/black t:suit/black/white l:black lash ear:gold', 1.4, -.35, -40, { to: 'ed', seat: .46, base: 'sit' }] },
  set(s) {
    room(s, 0, { f: '#4a4f5c', w: '#dfe4ec' }); s.add(fsign('BLOOMBERG', 2.8, 0, 3.0, -3.4), PR.table(2.0, .7, .74, '#2a2b33', { x: .9, z: .35 }), PR.mug ? G(C(.05, .045, .11, '#ff8a1f', .35, .74, .45, 14), C(.05, .045, .11, '#ffffff', 1.55, .74, .4, 14)) : null, R(.4, .012, .28, '#fffdf7', .75, .74, .35, .004), PR.chair(-1.05, .45, { c: '#e2702d', ry: .73 }), PR.plant(-2.7, -2.6, { h: 1.2 }), ...N(3, i => PR.monitor('chart', -2 + i * 1.1, 1.5, -3.3, 0, { w: 1.0, h: .6, stand: 0 })));
    // the CV: RAM is enormous and pump is tiny
    const cv = s.prop('cv', G(R(.95, 1.25, .02, '#fffdf7', 0, 0, 0, .01), texq(.9, 1.2, (g, w, h) => { block(g, 'CV', w * .08, h * .04, w * .84, h * .1, { font: 'InterX', c: '#1b1626', al: 'left' }); g.fillStyle = '#cfd4de'; for (let i = 0; i < 4; i++) g.fillRect(w * .08, h * (.18 + i * .05), w * (.8 - (i % 2) * .2), h * .02); block(g, 'BUILT MY OWN', w * .08, h * .42, w * .84, h * .12, { font: 'InterX', c: '#1b1626' }); block(g, 'RAM', w * .08, h * .54, w * .84, h * .26, { font: 'InterX', c: '#2f5bff' }); block(g, 'pump', w * .74, h * .82, w * .16, h * .04, { font: 'InterM', c: '#8a8d96' }); }, 0, .625, .014, 0, { res: 620 }))).at(0, 1.0, .9); const rg = T(.12, .014, '#e0383e', .3, 1.0 - .84 * 1.2 + .03, .03, 24); cv.add(rg); rg.position.set(.29, .21, .03);
    const st = s.prop('st', stick()).at(.78, 1.9, -.3).sc(.66); const co = N(40, i => { const m = C(.075, .075, .02, i % 2 ? '#d9a92f' : '#e3b93a', 0, 0, 0, 16); s.add(m); return m; }); const wv = field(s, 14); const rp = s.prop('rp', pump({ up: .95 })).at(13.6, .03, .5); s.add(rod([12.2, .3, .5], [13.2, .3, .5], .07, PIPE));
    // the server room
    s.add(PR.room(6, 6, 3.6, { f: '#2a2f3c', w1: '#39404f', skirt: '#1b1e28' }).at(-14, 0, 0)); const led = [...N(3, i => -16 + i * .95), ...N(2, i => -12.8 + i * .95)].flatMap((x, k) => { s.add(R(.85, 2.3, .7, '#14161e', x, 0, -1.7, .03)); return N(10, i => { const g = S(.025, i % 3 ? '#4be08a!' : '#4aa8e0!', x - .28 + (i % 5) * .14, .5 + Math.floor(i / 5) * .75, -1.33, 0), b = B(.7, .02, .02, '#39404f', x, .35 + i * .19, -1.34); s.add(g, b); return g; }); }); const sv = s.prop('sv', pump({ up: 1.1 })).at(-13.95, .03, -.1); const wet = G(D(1.2, '#4aa8e0@.55', 0, 0, 0, 30).rx(-PI / 2)).at(-13.95, .012, .1); s.add(wet); const jet = N(26, i => { const m = S(.05, BLU, 0, 0, 0, 0); s.add(m); return m; }); const spk = N(12, i => { const m = B(.03, .12, .03, '#ffe04a!', 0, 0, 0); s.add(m); return m; });
    s.cams.wide = { eye: [-.1, 1.9, 6.2], look: [0, 1.3, -.1], fov: 41 }; s.cams.str = { eye: [13.35, 1.6, 7.4], look: [13.35, 1.0, .2], fov: 38 }; s.cams.srv = { eye: [-14, 1.8, 6.6], look: [-14, 1.2, -.4], fov: 41 }; s.mark('fl', 12.75, .35, 55); s.mark('sa', -15.0, .3, 30); s.mark('sb', -12.88, .2, -35); s.mark('off', 0, -30); clack(s, s.wt(7), s.wt(13), .16); clack(s, s.wt(13, 'given'), s.dur, .22);
    return (t, c) => { wv(t); rp.run(t); sv.run(t); cv.visible = vis(c, 'cv', 'nocv'); cv.position.y = 1.0 + .015 * sin(t * 2); const q = back(c.cue('ring') / .3); rg.visible = c.on('ring'); rg.scale.setScalar(Math.max(.01, q)); st.visible = vis(c, 'st', 'nost'); st.scale.setScalar(Math.max(.01, .66 * back(c.cue('st') / .3))); st.position.y = 1.88 + .04 * sin(t * 3); st.rotation.y = .25 * sin(t * 2);
      co.forEach((m, i) => { m.visible = c.on('co') && !c.on('noco') && c.cue('co') > i * .02; m.position.set(-1.05 + (i % 5) * .17 - .34, .75 + .021 * Math.floor(i / 5) + .6 * (1 - eo((c.cue('co') - i * .02) / .2)), 1.05); });
      led.forEach((m, i) => { m.visible = ((i * 7 + Math.floor(t * 6)) % 5) > 1; }); wet.scale.setScalar(Math.max(.01, eo(c.cue('srv') / 2))); jet.forEach((m, i) => { const k = (t * 1.1 + i / 26) % 1, a = i * 2.4; m.visible = c.on('srv'); m.position.set(-14.15 + cos(a) * k * 1.5, .6 + 2.6 * k - 3.0 * k * k, -.1 + sin(a) * k * .8); }); spk.forEach((m, i) => { m.visible = c.on('srv') && ((Math.floor(t * 9) + i) % 4 === 0); m.position.set(-16 + (i % 6) * .85, 1.0 + (i * .37 % 1.2), -1.28); m.rotation.z = i * 1.3 + t * 9; }); };
  },
  shots: `
1 ins rp p8 d1.0 push | - | #splash:.5 ; #tick@motor ; #tick@fuel ; #tick@electricity
.@electricity wide crash | ed:smile+rest, int:neutral+write, two:neutral | #tick
.@His ins cv p2 d1.15 crash | - | !cv ; #paper ; #ding@RAM
.@nobody two int,two push | int:wow+clap, two:star+clap | !nocv ; #sting:.5
.@last ins cv p2 u-.32 d.6 | - | !cv ; !ring ; #scratch
2 two int,two crash | int:wow+gasp, two:wow | !nocv ; !st ; #ding@RAM
3 cu ed | ed:happy+rest | !nost ; #tick
.@field cam str crash | ed:at>fl+stand+proud+hips+look>cam | #gull:.4 ; #splash:.4
4 cu int crash | ed:at>-1.05/.5/42/0+sit, int:shock+headhold | #cash
.@What two int,two | int:think+chin, two:think | !st ; #tick
5 cu ed | ed:smile+shrug | !nost ; pop:£40~green~360~260@Forty ; #coin
.@mostly cu ed push | ed:proud+show | #tick
6 cu int | int:shock+gasp2 | #scratch
.@How wide | int:think+fingers, two:sus+type | !st ; #tick ; pop:GIGS?~yellow~360~200@gigs
7 ins rp p8 d.9 crash | - | !nost ; #splash:.5 ; pop:4 LITRES A MINUTE~white~360~100
8 cu int push | int:sus+chin | #tick
9 cu ed | ed:happy+rest | #tick
.@stream cam str crash | ed:at>fl+stand+happy+wave+look>cam | #splash:.5 ; #gull:.3
10 two int,two crash | ed:at>-1.05/.5/42/0+sit, int:star+pointup, two:wow+gasp | !st ; #fanfare
11 cu two push | two:sus+type | !nost ; #type
12 cu ed crash | ed:proud+thumbs | #ding ; pop:60 TIMES A MINUTE~yellow~360~110@Sixty
.@That's two int,two crash | int:shock+look>two, two:scared+look>int | #flatline:.5
13 wide | int:happy+thumbs, ed:happy+cheer | box:Monday~white~330 ; #cheer:.5
.@given cam srv crash | ed:at>sa+stand+proud+present, int:at>sb+stand+scared+headhold, two:at>off | !srv ; #splash ; #zap ; #alarm:.4
14 cu ed | ed:smug+hips+look>cam | #tick
.@real cam srv push | ed:happy+thumbs, int:cry+beg | #splash:.5
`,
};
// ------------------------------------------------------------------ 903
D9['903'] = {
  mood: 'office', title: 'NINE LITRES FALL.\n*ONE CLIMBS.*', end: { mode: 'streak', who: 'dan,boss', arm: ['cheer', 'clap'] }, stk: { from: 12, to: 31 }, music: 'heist*.8',
  cast: { boss: ['s2 h:ring/white t:suit/char/white tie:navy l:char mo:grey f:black', .85, -.35, -32, { to: 'dan' }], dan: ['s5 h:quiff/black t:shirt/sky l:navy f:brown', -.95, .2, 40, { to: 'boss' }] },
  set(s) {
    s.add(PR.floor(9, 7, '#5a4632'), PR.wall(9, 4.4, '#2b3a55', 0, -3.4)); s.add(fsign('GOLDMAN SACHS', 2.8, 0, 3.15, -3.3), ...[-2.4, 2.4].map(x => PR.win(x, 1.1, -3.3, 0, { w: 1.7, h: 1.9, city: 1 })), PR.desk(.95, -.95, { w: 1.7, d: .7, c: '#7a4a2f' }), PR.plant(-3.2, -2.5, { h: 1.3 }), R(1.3, .5, .8, '#a5744a', -.05, 0, .75, .03)); const rp = s.prop('rp', pump({ up: 1.0, c: '#b5482f' })).at(-.08, .51, .75).sc(.86);
    const pl = s.prop('pl', G(R(.36, .5, .06, '#fffdf7', 0, 0, 0, .02), B(.035, .1, .02, '#1b1626', 0, .27, .035), ...[-.08, .08].map(x => B(.08, .035, .02, '#1b1626', x, .15, .035)), S(.03, '#ff5a5a!', .11, .43, .04, 0))).at(-1.6, .35, -3.3);
    // the tower, with nine at the bottom and one at the top
    const X = 14; s.add(PR.floor(16, 12, '#9aa3b2').at(X, 0, 0), ...N(6, i => PR.tower(X - 6 + i * 2.4, -6.5, { h: 3.5 + (i * 7 % 4), c: ['#5a6478', '#6a7488'][i % 2], lit: 1, seed: i + 3 })));
    const tw = s.prop('tw', G(R(1.7, 3.3, 1.2, '#24346b', 0, 0, 0, .04), ...N(7, r => N(5, k => B(.2, .26, .02, (r * 3 + k * 5) % 4 ? '#ffd98a!' : '#8fb0d8', -.6 + k * .3, .32 + r * .42, .61))).flat(), R(1.9, .12, 1.4, BRS, 0, 3.3, 0, .02), texq(1.5, .3, (g, w, h) => block(g, '31st', 0, 0, w, h, { font: 'InterX', c: '#ffffff' }), 0, 3.12, .63, 0, { cut: true, res: 420 }))).at(X, 0, -.6);
    const NM = ['s3 h:side/brown t:shirt/sky l:navy', 's6 h:bun/black t:shirt/white l:char', 's2 h:crop/blond t:sweater/navy l:tan', 's7 h:bob/black t:shirt/mint l:navy', 's5 h:afro/black t:shirt/white l:black', 's1 h:curly/ginger t:sweater/grey l:navy', 's4 h:buzz/black t:shirt/pink l:char', 's8 h:pony/black t:shirt/sky l:black', 's2 h:slick/brown t:shirt/white l:navy']; const low = NM.map((q, i) => s.extra(q, X - 1.12 + (i % 5) * .56 + (i > 4 ? .28 : 0), .75 - Math.floor(i / 5) * .42 + .35, 0, { sc: .62, act: 'write' })); const chief = s.extra('s2 h:ring/white t:tux/black/white l:black hat:top/black', X, -.35, 0, { y: 3.42, sc: .8, act: 'sway' });
    const desks = low.map((b, i) => { const d = G(R(.42, .03, .22, '#c9a27a', 0, .4, 0, .01), B(.16, .12, .02, '#4aa8e0!', 0, .44, .02)).at(b.position.x, 0, b.position.z + .24); s.add(d); return d; });
    const fall = N(9, i => { const m = S(.12, BLU, 0, 0, 0, 1).sc(1, 1.25, 1); s.add(m); return m; }), rise = S(.17, '#ffd23f', 0, 0, 0, 1); s.add(rise, rod([X + 1.08, .1, -.1], [X + 1.08, 3.5, -.1], .1, '#bfe0f0@.4'));
    const nb = lab(s, (c) => c.on('ppl') ? '1 AT THE TOP' : '1 LITRE UP', 1.6, .34, X, 2.68, .1, 0, { bg: '#1b1626', c: '#ffd23f' }), nl = lab(s, (c) => c.on('ppl') ? '9 DO THE WORK' : '9 LITRES DOWN', 1.6, .34, X, 1.95, .1, 0, { bg: '#1b1626', c: '#7fd0ff' }); s.add(nb, nl);
    s.cams.wide = { eye: [0, 1.95, 6.2], look: [0, 1.35, -.2], fov: 41 }; s.cams.tow = { eye: [X, 2.6, 9.2], look: [X + .05, 2.25, 0], fov: 40 }; s.cams.top = { eye: [X + .1, 4.3, 4.6], look: [X, 4.05, -.3], fov: 36 }; clack(s, s.wt(2, 'ram'), s.wt(10), .2);
    return (t, c) => { rp.visible = c.on('pump'); rp.scale.setScalar(Math.max(.01, .86 * back(c.cue('pump') / .35))); rp.run(t); const ppl = c.on('ppl'); low.forEach(b => { b.visible = ppl; }); desks.forEach(b => { b.visible = ppl; }); chief.visible = ppl; const w9 = c.on('fall'); fall.forEach((m, i) => { const k = cl((c.cue('fall') - i * .09) / .55); m.visible = w9 && k > 0 && !ppl; const x = X - .95 + i * .235; m.position.set(x, lerp(3.5, .14, k * k) + (k >= 1 ? .03 * sin(t * 6 + i) : 0), .75); }); const r = c.cue('rise'); rise.visible = r >= 0 && !ppl; rise.position.set(X + 1.08, lerp(.2, 3.62, eio(r / .9)), -.1); nl.visible = w9; nb.visible = c.on('rise'); };
  },
  shots: `
1 cam tow push | boss:neutral, dan:neutral | #wind:.4
.@motor wide crash | dan:smile+rest, boss:flat+hips | #tick ; #tick@fuel ; #tick@electricity
.@how cu boss | boss:think+chin+look>up | #clock:.5
2 cu dan crash | dan:proud+hips | #ding
.@ram ins rp p8 d1.0 crash | - | !pump ; #boom:.6 ; #clack
3 cu boss | boss:sus+tilt | #tick
4 cu dan | dan:happy+pointup | #ding
5 wide | boss:sus+scan+behind, dan:smile | #squeak
.@plug ins pl p2 d1.6 crash | - | #wrong
6 cu dan crash | dan:smug+shrug | #ding
7 cu boss | boss:think+scratch | #tick
8 ins rp p6 x-.1 d.9 | - | #splash:.5
9 cu boss push | boss:spiral+headhold | #glitch:.5
.@the#2 cu boss crash | boss:shock+look>cam | #sting
10 cam tow | - | !fall ; #splash
.@pushes cam tow push | - | !rise ; #slideup
.@top cam top crash | - | #ding
11 cu boss | boss:think+chin | #tick
.@nine cam tow crash | crowd:write | !ppl ; #type
.@one cam top crash | crowd:sway | #coin
12 cu dan | dan:smile+thumbs | #ding
13 cu boss push | boss:shock+slowturn | #flatline:.5
.@building cam tow push | - | #badum
14 two boss,dan crash | boss:proud+offer, dan:star+cheer | box:Monday~white~330 ; #cheer
`,
};
// ------------------------------------------------------------------ 904
D9['904'] = {
  mood: 'nightin', title: 'IS IT A\n*PUMP AND DUMP?*', nofeat: 1, end: { mode: 'puzzle', who: 'kai,com', arm: ['shrug', 'facepalm'] }, stk: { q: 'What is a pump and dump?', a: ['Talk a price up, then sell', 'A type of plumbing', 'A leg day'], ok: 0 }, music: 'spy*.9', look: { key: [1.5, 1.22, .86], sky: [.44, .44, .58] },
  cast: { com: ['s6 h:bob/black t:suit/char/white l:char lash g lan:orange/COMPLIANCE f:black', .95, -.15, -40, { to: 'kai', seat: .46, base: 'sit' }], kai: ['s2 h:curly/brown t:hoodie/teal l:navy f:white', -.95, -.15, 40, { to: 'com', seat: .46, base: 'sit' }], gd: ['s2 h:ring/white t:sweater/olive l:brown bigbeard:white hat:beanie/rust f:brown', 0, -30, 20, { to: 'cam', arm: 'wave' }] },
  set(s) {
    s.add(PR.floor(8, 7, '#4a4f5c'), PR.wall(8, 6.5, '#5f6b7a', 0, -2.6), PR.table(1.5, .85, .74, '#8a8f9c', { z: .1 }), PR.chair(-.95, -.2, { c: '#3a3f4c', ry: .7 }), PR.chair(.95, -.2, { c: '#3a3f4c', ry: -.7 }), fsign('OPTIVER', 2.2, 0, 3.05, -2.5), PR.pend(0, 3.3, .1, { c: '#2a2b33' })); const rp = s.prop('rp', pump({ up: .8, c: '#2f6fb0' })).at(0, .75, .1).sc(.72); const tg = G(sign('EXHIBIT A', .5, .2, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .01 }, 0, 0, 0)).at(-.02, .86, .5); s.add(tg);
    // the case board: price up, price down, and who's in on it
    const mk = real => PR.board((g, w, h) => { if (real) { block(g, "IT'S A\nPUMP", w * .08, h * .1, w * .84, h * .8, { font: 'Marker', c: '#9cf0b4' }); return; } block(g, 'THE CASE', w * .04, h * .04, w * .92, h * .2, { font: 'Marker', c: '#ffd23f' }); g.strokeStyle = '#4be08a'; g.lineWidth = h * .025; g.beginPath(); g.moveTo(w * .08, h * .85); g.lineTo(w * .3, h * .75); g.lineTo(w * .5, h * .36); g.stroke(); g.strokeStyle = '#ff5a5a'; g.beginPath(); g.moveTo(w * .5, h * .36); g.lineTo(w * .6, h * .86); g.stroke(); block(g, 'PUMP', w * .1, h * .4, w * .28, h * .16, { font: 'Marker', c: '#4be08a' }); block(g, 'DUMP', w * .64, h * .5, w * .3, h * .16, { font: 'Marker', c: '#ff5a5a' }); }, 1.9, 1.25, -1.75, 1.45, -2.45, 0, { bg: '#20352c' }); const bd = s.prop('bd', mk(0)), bd2 = mk(1); s.add(bd, bd2);
    const wl = N(9, i => { const m = jug(); s.add(m); return m; }), splash = N(30, () => { const m = S(.05, BLU, 0, 0, 0, 0); s.add(m); return m; }); const pud = G(D(.8, '#4aa8e0@.6', 0, 0, 0, 30).rx(-PI / 2)).at(0, .752, .1); s.add(pud);
    const wv = field(s, 14, { eve: 1 }); const gp = pump({ up: .95, c: '#8a5a34' }); s.prop('gp', gp).at(13.7, .03, .5); const ph = s.prop('ph', G(R(1.0, 1.2, .05, '#f4f1ea', 0, 0, 0, .02), texq(.86, .8, (g, w, h) => { g.fillStyle = '#b9b0a2'; g.fillRect(0, 0, w, h); g.fillStyle = '#8a8172'; g.fillRect(0, h * .62, w, h * .38); g.fillStyle = '#5a5247'; g.fillRect(w * .5, h * .62, w * .36, h * .1); g.fillRect(w * .58, h * .3, w * .16, h * .34); g.beginPath(); g.arc(w * .66, h * .3, w * .08, 0, TAU); g.fill(); g.fillStyle = '#3a342c'; g.fillRect(w * .18, h * .42, w * .18, h * .34); g.fillStyle = '#d8cfbd'; g.fillRect(w * .2, h * .24, w * .14, h * .16); g.fillStyle = '#3a342c'; g.fillRect(w * .18, h * .2, w * .18, h * .06); }, 0, .68, .028, 0, { res: 700 }), texq(.7, .18, (g, w, h) => block(g, '1961', 0, 0, w, h, { font: 'Marker', c: '#1b1626' }), 0, .15, .03, 0, { cut: true, res: 700 }))).at(0, 1.0, .9);
    const gl = s.prop('gl', G(C(.1, .08, .26, '#dff0f8@.4', 0, 0, 0, 18), C(.086, .07, .19, BLU, 0, .012, 0, 18)), [0, -.1, .07, 0, 0, 0, 1]).at(0, -6, 0); s.prop('cb', G(R(.3, .4, .02, '#7a5236', 0, -.2, 0, .01), R(.26, .34, .01, '#fffdf7', 0, -.19, .013, .004)), [0, .02, .06, -.2, 0, 0]).at(0, -6, 0);
    s.cams.wide = { eye: [0, 1.95, 5.6], look: [0, 1.35, -.2], fov: 41 }; s.cams.str = { eye: [13.35, 1.6, 7.2], look: [13.35, 1.05, .2], fov: 38 }; s.mark('gs', 12.7, .35, 25); s.mark('off', 0, -30); clack(s, .9, s.dur, .18);
    return (t, c) => { s.now = t; rp.run(t); gp.run(t); wv(t); tg.position.y = .86; ph.visible = vis(c, 'ph', 'noph'); ph.rotation.z = .04; bd.visible = !c.on('real'); bd2.visible = !!c.on('real'); const d = c.cue('dump'); wl.forEach((m, i) => { const k = cl((d - i * .05) / .3); m.visible = d >= 0 && !c.on('dry') && k > 0; m.position.set(-.56 + i * .14, lerp(2.4, .78, k * k), .42); m.rotation.z = k >= 1 ? (i % 2 ? 1 : -1) * 1.35 * eo((d - i * .05 - .3) / .2) : 0; }); splash.forEach((m, i) => { const q = (d - .35 - (i % 5) * .05) / .7; const a = i * 2.4; m.visible = q > 0 && q < 1; m.position.set(cos(a) * q * 1.3, .8 + 1.8 * q - 2.6 * q * q, .3 + sin(a) * q * .7); }); pud.visible = d > .4 && !c.on('dry'); pud.scale.setScalar(Math.max(.01, eo((d - .4) / .8))); rp.visible = !vis(c, 'ph', 'noph'); };
  }, hold0: { com: 'cb' },
  shots: `
1 ins rp p8 d1.0 push | - | #tick@motor ; #tick@fuel ; #tick@electricity
.@Optiver's wide crash | com:sus+hold=cb+cross, kai:smile+rest | #sting:.6
.@scam ins bd p0 d.72 crash | - | #boom ; #scratch
2 cu com push | com:sus+point>rp | #clock:.5
3 cu kai | kai:happy+rest | #ding
.@good cu kai crash | kai:proud+thumbs | #ding
4 cu com push | com:angry+steeple | #heart:.5
5 cu kai | kai:smile+shrug | #tick
.@dumps wide crash | kai:happy+present, com:shock+gasp2 | !dump ; #splash ; pop:9 LITRES~red~360~170@9
6 cu com crash | com:evil+write+look>cam | !dry ; stamp:CONFESSED~red~640@admitted ; #thud@admitted
7 cu com push | com:angry+pointL | #thud ; #tick@in
8 cu kai | kai:nerv+scratch | #tick
.@grandad cam str crash | gd:at>gs+happy+wave | #gull:.4 ; #splash:.4 ; #badum
9 cu com | com:sus+hold=cb+write, gd:at>off | #scrib
10 cu kai | kai:proud+rest | #tick
.@Since ins ph p0 d1.15 crash | - | !ph ; #shutter
11 cu com crash | com:evil+pinch | !noph ; #sting ; pop:LIQUID?~yellow~360~170@liquid
12 cu kai push | kai:flat+hold=gl+show | #bubble ; #ding@water
13 ins bd p0 d.72 crash | - | !real@out ; box:3 weeks later~white~300^1.4 ; #ding@out ; #chalk:.5
.@pump cu com crash | com:cringe+facepalm+drop | #wah
14 two com,kai | com:tired+droop, kai:happy+thumbs | #tick
`.replace(' ; #chalk:.5', ' ; #scrib:.5'),
};
// ------------------------------------------------------------------ 905
D9['905'] = {
  mood: 'cool', title: 'NATTY\n*OR NOT?*', nofeat: 1, end: { mode: 'streak', who: 'bro,pt', arm: ['cheer', 'clap'] }, stk: { from: 1, to: 42, rate: 18 }, music: 'phonk*.7', look: { key: [1.15, 1.12, 1.2] },
  cast: { bro: ['s3 h:buzz/black t:vest/navy/white l:shorts/black f:white w:1.28', -.95, .55, 42, { to: 'pt' }], pt: ['s4 h:crop/black t:tee/red l:black f:white', 1.0, .5, -40, { to: 'bro' }] },
  set(s) {
    s.add(PR.floor(9, 7, '#2f323c'), PR.wall(9, 4.2, '#3f4654', 0, -3.0), ...N(4, i => PR.tubeL ? G(PR.tubeL(-2.4 + i * 1.6, 3.7, -1.4, 1.2)) : null), sign('NO REST DAYS', 3.2, .55, { bg: '#e0383e', c: '#ffffff', font: 'Anton', d: .05 }, 0, 3.4, -2.9)); const rack = G(...[0, 1, 2].map(r => R(3.6, .06, .4, '#8a8d96', 0, .35 + r * .42, 0, .01)), ...[-1.75, 1.75].map(x => B(.08, 1.35, .4, '#1b1b22', x, 0, 0)), ...N(21, i => { const x = -1.5 + (i % 7) * .5, y = .41 + Math.floor(i / 7) * .42; return G(C(.09, .09, .1, '#1b1b22', 0, 0, 0, 8).rz(PI / 2).at(.17, .09, 0), C(.09, .09, .1, '#1b1b22', 0, 0, 0, 8).rz(PI / 2).at(-.07, .09, 0), rod([-.07, .09, 0], [.07, .09, 0], .025, '#c9ccd4')).at(x, y, .02); })).at(0, 0, -2.6); s.add(rack);
    s.add(R(1.7, .34, .95, '#1b1b22', 0, 0, -.35, .04), R(1.6, .05, .85, '#e0383e', 0, .34, -.35, .02)); const rp = s.prop('rp', pump({ up: .75, c: '#2f7d4a' })).at(0, .4, -.35).sc(1.0); const hb = G(C(.245, .245, .09, '#ffffff', 0, 0, 0, 24), C(.25, .25, .03, '#e0383e', 0, .03, 0, 24)).at(.2, .78, 0); rp.children[0].add(hb);
    // a barbell that rides on the valve, so every clack is a rep
    const bar = G(rod([-.72, 0, 0], [.72, 0, 0], .024, '#dfe3ea'), rod([0, -.9, 0], [0, 0, 0], .022, '#dfe3ea'), ...[-1, 1].flatMap(q => [C(.24, .24, .09, '#e0383e', 0, 0, 0, 22).rz(PI / 2).at(q * .66 + .045, 0, 0), C(.17, .17, .07, '#2f5bff', 0, 0, 0, 20).rz(PI / 2).at(q * .55 + .035, 0, 0)])); s.add(bar);
    const rc = s.prop('rc', lab(s, (c, t) => `REPS  ${(259200 + Math.floor(t)).toLocaleString('en-GB')}`, 2.3, .46, 0, 2.86, -2.8, 0, { bg: '#1b1626', c: '#4be08a', font: 'Mono' })); s.add(rc); const bt = s.prop('bt', G(C(.11, .11, .42, BLU + '@.8', 0, 0, 0, 16), C(.05, .1, .08, BLU + '@.8', 0, .42, 0, 14), C(.05, .05, .06, '#ffffff', 0, .5, 0, 12), sign('WATER', .24, .14, { d: 0, bg: '#ffffff', c: '#2f5bff', font: 'InterX' }, 0, .22, .115)), [0, -.16, .08, 0, 0, 0, 1]).at(0, -6, 0); const cal = s.prop('cal', G(R(1.0, 1.1, .04, '#ffffff', 0, 0, 0, .02), R(1.0, .28, .05, '#e0383e', 0, .82, 0, .02), sign('SINCE', .7, .2, { d: 0, bg: '#e0383e', c: '#fff', font: 'InterX' }, 0, .96, .03), sign('TUESDAY', .92, .36, { d: 0, bg: '#ffffff', c: '#1b1626', font: 'InterX' }, 0, .44, .025))).at(0, 1.3, .8);
    const sk = s.prop('sk', G(R(.42, .42, .05, '#f4f1ec', 0, 0, 0, .03), B(.04, .11, .02, '#1b1626', 0, .23, .03), ...[-.09, .09].map(x => B(.09, .04, .02, '#1b1626', x, .1, .03)), G(rod([0, 0, 0], [.1, -.4, .05], .02, '#1b1626'), R(.13, .16, .09, '#1b1626', .1, -.56, .05, .02), ...[[-.04, .07], [0, .1], [.04, .07]].map(([x, h]) => B(.02, h, .02, BRS, .1 + x, -.56 - h, .05))).at(.42, .0, .04))).at(2.35, .95, -2.92);
    s.cams.wide = { eye: [0, 1.75, 5.7], look: [0, 1.25, -.2], fov: 41 }; PR.crowd && s.extra('s1 h:pony/blond t:tee/lilac l:black', -2.6, -1.3, 40, { act: 'rp' }); clack(s, .9, s.dur, .26);
    return (t, c) => { rp.run(t); bar.position.set(-.27, .4 + rp.vl.position.y + 1.2, -.35); cal.visible = vis(c, 'cal', 'nocal'); cal.rotation.z = .03 * sin(t * 3); };
  }, hold0: { pt: 'bt' },
  shots: `
1 ins rp p6 u.25 d1.12 push | - | #tick@motor ; #tick@fuel ; #tick@rest
.@There's wide crash | bro:sus+cross+look>rp, pt:smile+hold=bt | #boom:.5
.@guy cu bro push | bro:worry+chin+look>rp | #heart:.5
2 cu bro crash | bro:sus+behind | #sting:.6
3 cu pt | pt:happy+hold=bt | #ding
4 cu bro crash | bro:shock+gasp2 | #scratch
5 ins bt p4 d1.7 | pt:flat+show+hold=bt | #bubble:.6
6 cu bro push | bro:nerv+fingers | #tick
7 ins rc p2 d.95 crash | - | #count ; pop:60 A MINUTE~yellow~360~130
8 cu bro crash | bro:scared+headhold | #heart
9 ins cal p0 d1.2 crash | - | !cal ; #thud
10 cu bro | bro:cry+pray | !nocal ; #violin
.@rest cu bro push | bro:tired+wipe | #tick
11 cu pt | pt:flat+no+shrug | #tick
.@off ins rp p8 u.25 d1.0 crash | - | #clack ; #wrong:.6
12 cu bro push | bro:focus+pinch | #riser:.6
13 cu pt crash | pt:smug+shrug | #flatline:.4
.@plugged ins sk p2 d1.2 crash | bro:shock+headhold | #zap ; #badum
14 wide push | bro:focus+cheer, pt:proud+clap | #tick
`.replace(' ; #violin', ' ; #sad'),
};
wear(D9, {
  905: { bro: { torso: [() => fpanel('CITADEL', .44, .17, .03).at(0, .5, .255)] } },
});
export default D9;
