// 807 Cambridge vs Warwick: punts on the Cam, Clare Bridge and King's Chapel behind
import { G, B, R, C, S, T, D, rod, tube, texq, sign, block, poly, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import * as U from '../../core/ui.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const DY = .27;
const punt = (w = .95, c = '#8f5f36') => G(R(w, .26, 3.3, c, 0, -.02, 0, .1), B(w - .14, .03, 2.9, '#c99a62', 0, .235, 0), ...[-1, 1].map(q => B(.08, .1, 3.3, shade(c, 1.25), q * (w / 2 - .02), .2, 0)), ...[-1, 1].map(q => B(w - .04, .07, .5, shade(c, 1.15), 0, .24, q * 1.4)), ...N(5, i => B(w - .18, .035, .06, shade(c, .8), 0, .262, -.9 + i * .45)));
// Clare Bridge: three round arches, a parapet and the stone balls
const bridge = () => { const st = '#d8c59c', sd = '#bfa97e'; const arc = N(11, i => { const a = PI - i / 10 * PI; return [1.35 * cos(a), .15 + 1.6 * sin(a)]; }); const shape = [[-1.7, 0], [-1.35, 0], ...arc, [1.35, 0], [1.7, 0], [1.7, 2.1], [-1.7, 2.1]];
  return G(...[-2.5, .9, 4.3].map(x => G(poly(shape, 1.3, st), ...N(11, i => { const a = PI - i / 10 * PI; return B(.17, .2, .06, sd, 1.44 * cos(a), .09 + 1.68 * sin(a), .66).rz(a - PI / 2); })).at(x, 0, 0)), B(1.2, 2.1, 1.3, st, -4.8, 0, 0), B(10.6, .16, 1.55, sd, .5, 2.08, 0), ...[.6, -.6].flatMap(z => [B(10.6, .1, .18, st, .5, 2.68, z), ...N(30, i => C(.05, .06, .45, st, -4.6 + i * .35, 2.24, z, 6))]), ...[-4.2, -2.5, -.8, 2.6, 4.3, 5.6].map(x => G(B(.3, .62, .3, st), S(.19, sd, 0, .8, 0, 2)).at(x, 2.2, .68))); };
const chapel = () => { const st = '#e6d6b0', sd = '#cbb88c', gl = '#525c80'; const turret = (x, z) => G(C(.34, .38, 5.6, st, 0, 0, 0, 8), C(.42, .42, .16, sd, 0, 4.4, 0, 8), C(.42, .42, .16, sd, 0, 5.55, 0, 8), S(.38, sd, 0, 5.85, 0, 1).sc(1, 1.2, 1), C(0, .14, .8, st, 0, 6.1, 0, 6), C(.015, .015, .35, '#d9a92f', 0, 6.85, 0, 4)).at(x, 0, z);
  return G(B(8.4, 4.3, 3, st), poly([[-1.5, 0], [1.5, 0], [0, .9]], 8.4, '#8f97a6', 0, 4.3, 0).ry(PI / 2), ...N(9, i => G(B(.55, 2.3, .05, gl, 0, 1.0, 0), C(.275, .275, .05, gl, 0, 3.3, 0, 10).rx(PI / 2).at(0, 3.3, -.02), B(.04, 2.55, .07, st, 0, 1.0, .01), B(.55, .05, .07, st, 0, 2.2, .01)).at(-3.6 + i * .9, 0, 1.52)), ...N(10, i => G(B(.2, 4.4, .35, sd), C(0, .13, .6, st, 0, 4.4, 0, 4)).at(-4.05 + i * .9, 0, 1.6)), turret(-4.4, 1.5), turret(4.4, 1.5), turret(-4.4, -1.5), turret(4.4, -1.5)); };
const cow = (x, z, ry) => G(R(.9, .52, .46, '#f4f1ea', 0, .42, 0, .14), ...[[-.2, .7, .235], [.22, .55, .235], [.05, .9, .08]].map(p => R(.24, .2, .03, '#2a2a30', ...p, .01)), ...[[-.33, -.14], [.33, -.14], [-.33, .14], [.33, .14]].map(p => C(.055, .05, .46, '#2a2a30', p[0], 0, p[1])), G(R(.3, .3, .32, '#f4f1ea', 0, 0, 0, .08), R(.2, .14, .14, '#e8b0a8', 0, 0, .18, .04), ...[-1, 1].map(q => B(.05, .09, .05, '#d8c9a0', q * .11, .3, 0))).at(.55, .25, 0).ry(PI / 2)).at(x, .45, z).ry(ry);
// the Warwick goose: brown back, black neck, white chin strap, orange feet
const goose = () => G(S(.22, '#9a7a58', 0, .23, -.04, 2).sc(.9, .8, 1.35), S(.17, '#e6ddca', 0, .19, .09, 1), ...[-1, 1].map(q => S(.16, '#7a5c40', q * .14, .28, -.09, 1).sc(.4, .75, 1.55)), C(0, .08, .2, '#2a2622', 0, .22, -.36, 6).rx(-1.2), tube([[0, .28, .17], [0, .46, .27], [0, .66, .24], [0, .76, .26]], .048, '#1d1b20', {}, 7), S(.085, '#1d1b20', 0, .77, .28, 1).sc(.95, .9, 1.15), ...[-1, 1].map(q => S(.045, '#f6f3ea', q * .062, .745, .29, 1).sc(.5, 1, 1)), C(.02, .045, .12, '#35313a', 0, .755, .36, 6).rx(PI / 2), ...[-1, 1].map(q => S(.016, '#f6f3ea', q * .06, .8, .345, 0)), ...[-1, 1].map(q => R(.1, .025, .16, '#f08a2b', q * .08, .0, .08, .008)));
const OAQ = [['A fee of £80 rises by 15%. New fee?', ['£88', '£92', '£95', '£96'], 1], ['Revenue 240, costs 180. Margin?', ['20%', '25%', '30%', '33%'], 1], ['3, 6, 11, 18, ?', ['25', '26', '27', '29'], 2], ['£1,200 split 5:3. Larger share?', ['£720', '£750', '£780', '£800'], 1]];
const OA = { title: 'Goldman Sachs', qs: OAQ, of: 20, per: 1.1, n0: 1 };
const FIRMS = { firm: 'Goldman Sachs', drills: ['Mental Maths', 'Sequences', 'Probability', 'Memory'] };

export default { '807': {
  mood: 'day', title: 'CAMBRIDGE vs WARWICK:\nWOXBRIDGE', hook: 'card', gap: { 19: 1.6 },
  end: { mode: 'oa', who: 'war,cam', arm: ['phone', 'facepalm'], x: ['smug', 'sad'] }, stk: { oa: OA, firms: FIRMS }, music: 'phonk*1.15',
  look: { key: [1.12, 1.12, 1.08], sky: [.56, .66, .82], ground: [.3, .38, .36], bgt: [.46, .66, .92], bgb: [.86, .93, .96] },
  cast: {
    cam: ['s1 h:mop/blond t:sweater/cream l:cream f:white scarf:wine/yellow b:1.08 w:1.16', -.85, .95, 8, { to: 'war', y: DY }], war: ['s4 h:crop/black t:hoodie/purple l:char f:white g', .9, .2, -10, { to: 'cam', y: DY }], ref: ['s2 h:flat/ginger t:stripe/white/black l:black f:black beard:ginger', 0, -2.5, 0, { to: 'cam', y: DY }],
    w: ['s2 h:side/brown t:shirt/mint l:tan f:brown', 2.75, -1.0, -20, { to: 'cam', y: DY }] },
  set(s) {
    // the river runs away from the camera; the Backs on both sides
    s.add(B(9.4, .1, 60, '#557f86', 0, -.1, -14), ...N(40, i => B(.4 + (i % 4) * .28, .004, .03, i % 3 ? '#a8d2d6' : '#d8c59c', -3.8 + (i * 47 % 76) / 10, .004, 5 - (i * 31 % 180) / 10)));
    for (const q of [-1, 1]) s.add(B(12, .46, 60, '#7fb356', q * 10.7, 0, -14), B(.22, .34, 60, '#a98a62', q * 4.72, 0, -14));
    s.add(cow(-6.1, -3.4, .5), cow(-7.4, -6.4, -.7), cow(-5.8, -13, 2.6), ...N(30, i => G(C(.008, .008, .18, '#4f8a3a'), S(.055, i % 3 ? '#ffd23f' : '#ffffff', 0, .2, 0, 0)).at((i % 2 ? 1 : -1) * (4.95 + (i * 7 % 9) * .18), .46, 2.5 - (i * 13 % 70) / 10)),
      ...[[-7.5, -17], [-10, -12], [7.2, -12], [9.4, -6.5], [8.2, -20], [-6.4, -21]].map(([x, z], i) => PR.tree(x, z, { y: .4, h: 3.2 + (i % 3) * .5, c: ['#5a9440', '#72a84a', '#4d8a46'][i % 3] })), B(60, .4, 30, '#7fb356', 0, -.02, -44), chapel().at(1.2, .3, -24));
    s.add(bridge().at(0, 0, -10));
    const bx = [['s2 h:bob/black t:sweater/wine l:char', -3.3], ['s6 h:crop/black t:puffer/orange l:navy', -2.0], ['s1 h:pony/ginger t:hoodie/teal l:black', -.9], ['s4 h:afro/black t:tee/yellow l:navy', .3], ['s7 h:bun/black t:hoodie/lilac l:char', 1.6], ['s2 h:side/blond t:sweater/forest l:tan', 2.9], ['s5 h:crop/black t:sweater/red l:grey', 4.0]].map(([sp, x]) => s.extra(sp, x, -10, 0, { y: 2.24, act: 'nod' }));
    // the punts
    const p1 = s.prop('p1', punt()); p1.at(-.85, 0, -.35); const p2 = s.prop('p2', punt(1.3, '#7a5a86')); p2.at(1.05, 0, 0); const p3 = s.prop('p3', punt(.9, '#6b7a4a')); p3.at(0, 0, -2.5); const p4 = s.prop('p4', punt(.9, '#8a6a4a')); p4.at(2.75, 0, -1.0).ry(-.25);
    const pole = s.prop('pole', G(C(.028, .028, 4.0, '#d9b57a'), C(.035, .035, .22, '#8a8f9c', 0, 0, 0, 8), ...[1.6, 2.6].map(y => C(.033, .033, .08, '#7a2a3a', 0, y, 0, 8))));
    const mud = N(30, i => S(.05 + (i % 3) * .022, i % 2 ? '#6b4a2c' : '#8a6438', 0, -5, 0, 0)); s.add(mud); const stain = D(1, '#6b5438', 0, -5, 0, 24).rx(-PI / 2); s.add(stain); const rings = N(2, () => { const r = T(1, .018, '#e8f8ff', 0, -5, 0, 36).rx(PI / 2); s.add(r); return r; });
    const gs = s.prop('goose', goose()); gs.at(0, -5, 0);
    // Josh's phone, seen from over his shoulder
    const ph = s.prop('ph', PR.phone((g, W, H) => { const c = s.ctl(s.now || 0); if (c.on('site') && !c.on('oago')) U.screen(g, W, H, 'firms', c.cue('site'), FIRMS); else U.screen(g, W, H, 'oa', Math.max(0, c.cue(c.on('oago') ? 'oago' : 'oa1')), OA); }, 0, 0, 0, { h: .5, ry: PI, rx: -.5 })); ph.at(1, -5, .5);
    s.wm = mogKit(s.P.war); s.cm = mogKit(s.P.cam);
    const X0 = -1.38, Z0 = 1.17;
    s.cams.est = (t, lt, k) => { const q = eio(k); return { eye: [.4, .7 + 2.4 * q, 6.4 + 1.6 * q], look: [0, 1.5, -5], fov: 46, deep: 80 }; }; s.cams.wide = { eye: [0, 2.3, 6.9], look: [0, 1.4, -1], fov: 42, deep: 45 };
    s.cams.bridge = { eye: [.6, 2.6, -.8], look: [.3, 3.0, -10], fov: 40, deep: 60 }; s.cams.lowc = { eye: [-.2, .55, 4.4], look: [-.85, 2.0, .9], fov: 38, deep: 60 }; s.cams.mud = { eye: [X0 + .6, 1.45, Z0 + 2.3], look: [X0, .25, Z0], fov: 38, deep: 14 };
    s.cams.go = { eye: [1.7, 3.0, 7.0], look: [-.8, .9, -1.6], fov: 44, deep: 45 }; s.cams.flag = { eye: [-.4, 1.9, 8.2], look: [-.5, 1.8, 1.1], fov: 40, deep: 45 }; s.cams.mog = { eye: [-.2, 2.1, 8.6], look: [-.15, 1.5, .6], fov: 40, deep: 45 };
    s.cams.vox = { eye: [1.75, 1.95, 2.5], look: [2.8, 1.6, -1.2], fov: 38, deep: 25 };
    const jz = c => c.on('drift') ? .2 - 8.4 * eio(cl(c.cue('drift') / 6.5)) : .2;
    s.cams.arch = () => { const c = s.ctl(s.now || 0), z = jz(c); return { eye: [1.5, 1.75, z + 4.9], look: [1.0, 1.25, z - 1.4], fov: 42, deep: 40 }; };
    s.cams.pov = () => { const c = s.ctl(s.now || 0), z = jz(c) + .55; return { eye: [1.0, 1.75, z - 1.02], look: [.92, 1.13, z], fov: 36, deep: 8 }; };
    return (t, c) => {
      s.now = t; const F = s.P.cam.root, J = s.P.war.root, W = s.P.w.root;
      const rs = c.cue('rise'), r = rs < 0 ? 0 : eio(cl(rs / .8)); setMog(s.wm, .1 + .9 * r); sizeOf(s.P.war, .97 + .13 * r);
      const go = c.cue('go'), g = go < 0 ? 0 : eio(cl(go / 2.2)); p1.position.z = -.35 - 5.2 * g; p1.position.x = -.85 + .3 * g;
      // Freddie: standing, then left behind on the pole, then flying from it like a flag
      const off = c.cue('off'), k = off < 0 ? 0 : eio(cl(off / .7)); setMog(s.cm, 1 - k); sizeOf(s.P.cam, lerp(1.08, .92, k));
      F.rotation.z = 0; F.position.set(-.85, DY, .95);
      if (off >= 0) { const w = sin(t * 7); F.rotation.z = k * (1.4 + .08 * w); F.rotation.y = 0; F.position.set(lerp(-.85, X0 + 1.68, k), lerp(DY, 2.05 + .05 * w, k), lerp(.95, Z0, k)); }
      const pl = c.cue('plant'); if (pl < 0) { pole.position.set(X0, -.2, Z0); pole.rotation.set(0, 0, .03 * sin(t * 1.3)); } else { const q = eo(cl(pl / .35)); pole.position.set(X0, -.2 - .55 * q, Z0); pole.rotation.set(0, 0, .025 * sin(pl * 18) * Math.exp(-pl)); }
      mud.forEach((m, i) => { const a = i * 2.4, v = .25 + (i * 7 % 11) / 11 * .8, u = pl - .15 - (i % 5) * .03; if (pl < 0 || u < 0 || u > .9) { m.position.y = -5; return; } m.position.set(X0 + cos(a) * v * u, .05 + (2.0 + (i % 4) * .5) * u - 4.4 * u * u, Z0 + sin(a) * v * u); });
      const st = pl < .15 ? 0 : eo(cl((pl - .15) / 1.2)); stain.position.set(X0, st ? .012 : -5, Z0); stain.scale.setScalar(Math.max(.01, .65 * st));
      rings.forEach((q, i) => { const u = pl < 0 ? -1 : (pl + i * .8) % 1.6; q.position.set(X0, u < 0 ? -5 : .02, Z0); const v = .15 + Math.max(0, u) * .7; q.scale.set(v, v, Math.max(.1, 1 - u / 1.6)); });
      // Josh and his punt
      const z = jz(c), sat = c.on('sit') || c.on('drift'); p2.position.z = z; J.position.z = z; J.position.x = sat ? .72 : .9;
      const gn = c.on('drift'); gs.position.set(1.4, gn ? DY + .02 : -5, z + .35); gs.rotation.y = -.15 + .25 * sin(t * .9);
      const pv = c.on('pov') && (!c.on('unpov') || c.cue('pov') < c.cue('unpov')); ph.position.y = pv ? .95 : -5; ph.position.set(.92, pv ? .9 : -5, z + .55); J.visible = !pv; ph.visible = pv;
      // the witness poles himself away
      const lf = c.cue('leave'), l = lf < 0 ? 0 : eio(cl(lf / 2.2)); W.position.set(2.75 + .5 * l, DY, -1.0 - 5 * l); p4.position.set(2.75 + .5 * l, 0, -1.0 - 5 * l);
      for (const b of bx) b.visible = true;
    };
  },
  shots: `
1 cam est | war:mog+rest, cam:mog+mogpose+present, ref:sus+rest | #boom
.@Cambridge two cam,war push | war:sus+tremble, cam:mogsmirk+present | #splash:.5
.@punts cam wide pull | war:nerv+rest+tremble, cam:mog+present | #whoosh
2 cu war push | war:smug+chin+stand | #tick
3 cu ref crash | ref:sus+shrug+look>war | #squeak
4 cu war y18 | war:smug+count | list:Warwick~Oxford~Cambridge^2.6 ; #pop ; #pop@Oxford ; #pop@Cambridge
.@Woxbridge cu war y-16 push | war:proud+present | pop:WOXBRIDGE~yellow~360~160 ; #level
.@Some mcu war y24 | war:happy+pointup | pop:WOXBRIGERIAL~orange~360~140@Woxbrigerial ; #boing@Woxbrigerial
5 cam bridge crash | - | crowd:gasp+jump ; #gasp
6 mcu cam y-20 push | cam:mog+present | #rankup
.@Born low cam y14 | cam:mog+present+chinup | #splash:.4
.@Hunter xcu cam | cam:mog+jaw | tilt:cam~+6° ; #ding
.@scarf ms cam y22 | cam:mogsmirk+present | pop:COLLEGE COLOURS~white~1100~110 ; #swish
7 cu ref | ref:sus+jab+look>cam | #tick
8 cu cam y16 crash | cam:smug+present+chinup | pop:WHICH ONE?~yellow~360~150@which ; #scratch@which
9 two cam,war | war:nerv+rest+tremble+look>down, cam:mogsmirk+present+look>war | #tick
.@Maths cu war y-22 | war:smile+rest | pop:MATHS~white~340~170 ; #ding
.@never ms war push | war:scared+surrender+tremble | #creak
10 cu war y12 push | war:smug+cross+stand | #tick
11 cu ref crash | ref:bored+thumbs2 | tier:MTN~300 ; #over
12 cam lowc push | cam:mog+present+slowturn, war:bored+rest | #riser
.@And cam mud crash | cam:mog+present | !plant ; #splash ; #thud
.@mud cam mud d.85 push | - | pop:MUD~orange~360~190 ; #splat
13 cam go | cam:shock+present, war:shock+rest+look>cam | !go ; #swoop
.@Freddie cam flag | cam:shock+bothup | !off ; #slidedown
14 cam flag | cam:scared+bothup | #creak
.@middle cam mog y-12 long | cam:sad+bothup | #wind:.5
.@flag cam flag d.85 static | cam:cry+bothup | pop:A VERY POSH FLAG~yellow~360~110 ; #whoosh ; #wind:.6
15 cam bridge y-12 crash | - | crowd:gasp+jump ; #gasp
16 ms war y-16 long | war:flat+stand | #tick
.@sits cu war p6 | war:flat+sit=.32+rest | !sit ; #thud
.@phone cu war y20 push | war:focus+sit=.32+phone+look>down | #tick
.@Doing cam pov static d.9 | - | !pov ; !oa1 ; #type ; #type@firm
17 cam vox crash | w:wow+talk | tag:w~A WITNESS ; #shutter ; !unpov
.@left cam vox pull | w:shock+rest | !leave ; #splash:.6 ; #whoosh
18 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's cu war crash | war:mog+sit=.32+phone+look>cam | !rise ; tier:CHAD~300 ; #rankup ; conf
18@end cam mog static | war:mogsmirk+sit=.32+mogpose+look>cam, cam:mogpain+bothup | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
19 cam arch long | war:mog+sit=.32+phone+look>down, cam:sad+bothup | !drift ; #oar
.@goose ins goose d2.4 p8 y14 | war:flat+look>down | #quack
.@Nobody cam arch y-10 d.82 long | war:sus+sit=.32+rest+look>cam | #quack:.5 ; pop:?~yellow~360~260@here
20 cam flag y14 d.92 long | cam:sad+bothup | #wind:.5
.@one cam flag d.66 u.3 y-10 | cam:cry+bothup | #sad:.6
21 cam pov static d.95 | - | !site ; !pov ; #type
.@practise cam pov d.88 static | - | !oago ; #ding
.@Josh cam pov d.82 static | - | #level
`,
} };
