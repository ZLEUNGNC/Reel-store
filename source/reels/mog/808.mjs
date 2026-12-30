// 808 Oxford vs Warwick: Radcliffe Square at golden hour, the Radcliffe Camera, and Callum's nan
import { B, R, C, S, T, Q, G, bake, rod, poly, sign, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU, rr, block } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import { stkLogo } from '../../core/base2.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const HON = '#dcb972', HON2 = '#ecd08e', DK = '#4a3b33', LEAD = '#7f8a99';
// the Radcliffe Camera: a rusticated round base with arches, a drum ringed by paired columns, a balustrade with urns, the lead dome and lantern
const camera_ = () => {
  const n = 16, A = i => i / n * TAU; const at = (g, a, r, y = 0) => g.at(sin(a) * r, y, cos(a) * r).ry(a);
  return G(
    C(4.05, 4.15, .25, '#b9975c', 0, 0, 0, 32), C(3.8, 3.85, 2.9, HON, 0, .25, 0, 32), ...[.75, 1.25, 1.75, 2.25].map(y => C(3.845, 3.845, .035, '#b9975c', 0, y, 0, 32)),
    ...N(n, i => at(G(B(.72, 1.45, .06, DK), C(.36, .36, .06, DK, 0, 1.45, 0, 16).rx(PI / 2).at(0, 1.45, 0), T(.43, .06, HON2, 0, 1.45, .04, 14, {}, PI), B(.11, 1.45, .1, HON2, -.43, 0, .02), B(.11, 1.45, .1, HON2, .43, 0, .02), i % 2 ? poly([[-.55, 0], [.55, 0], [0, .34]], .12, HON2, 0, 2.05, -.02) : B(.95, .09, .12, HON2, 0, 2.12, 0)), A(i), 3.83, .25)),
    C(4.02, 3.92, .24, HON2, 0, 3.15, 0, 32), C(3.1, 3.1, 3.0, HON, 0, 3.39, 0, 32),
    ...N(n, i => at(G(B(.46, 1.05, .05, DK, 0, .95, 0), B(.6, .09, .12, HON2, 0, 2.04, .02), poly([[-.34, 0], [.34, 0], [0, .24]], .09, HON2, 0, 2.13, -.01), B(.3, .46, .05, '#6b5540', 0, .2, 0), S(.035, '#ffdf9a!', 0, 1.45, .04, 0)), A(i), 3.09, 3.39)),
    ...N(n, i => G(...[-.075, .075].map(d => at(G(C(.085, .1, 2.6, HON2, 0, .16, 0, 8), B(.24, .16, .24, HON2), C(.14, .09, .24, HON2, 0, 2.76, 0, 8)), A(i + .5) + d, 3.36, 3.39)))),
    C(3.62, 3.5, .34, HON2, 0, 6.39, 0, 32), C(3.66, 3.66, .07, '#b9975c', 0, 6.73, 0, 32),
    ...N(64, i => at(C(.045, .055, .32, HON2, 0, 0, 0, 6), i / 64 * TAU, 3.48, 6.8)), C(3.56, 3.56, .09, HON2, 0, 7.12, 0, 32, {}).sc(1, 1, 1),
    ...N(n, i => at(G(B(.2, .46, .2, HON2), S(.14, HON2, 0, .62, 0, 1).sc(1, 1.35, 1), C(0, .05, .2, HON2, 0, .74, 0, 5)), A(i + .5), 3.48, 6.8)),
    C(2.5, 2.55, 1.35, HON, 0, 6.8, 0, 32), C(2.68, 2.6, .18, HON2, 0, 8.12, 0, 32),
    ...N(8, i => at(G(B(.62, .66, .06, DK, 0, 0, 0), B(.74, .09, .12, HON2, 0, .7, 0)), A(2 * i), 2.53, 7.3)), ...N(8, i => at(poly([[0, 0], [.75, 0], [0, .95]], .16, HON2, 0, 0, -.08).ry(-PI / 2), A(2 * i + 1), 2.5, 6.85)),
    S(2.5, LEAD, 0, 8.25, 0, 3).sc(1, .92, 1),
    ...N(n, i => G(...N(5, j => { const u = j / 5 * PI / 2, v = (j + 1) / 5 * PI / 2; return rod([sin(A(i)) * cos(u) * 2.52, sin(u) * 2.32, cos(A(i)) * cos(u) * 2.52], [sin(A(i)) * cos(v) * 2.52, sin(v) * 2.32, cos(A(i)) * cos(v) * 2.52], .035, '#66707f'); })).at(0, 8.25, 0)),
    C(.8, .9, .22, HON2, 0, 10.42, 0, 16), C(.55, .55, .95, HON, 0, 10.62, 0, 8), ...N(8, i => at(B(.22, .62, .05, DK), A(2 * i), .55, 10.75)), C(.72, .62, .14, HON2, 0, 11.55, 0, 16), S(.6, LEAD, 0, 11.68, 0, 2).sc(1, .8, 1), C(.06, .12, .4, HON2, 0, 12.1, 0, 8), S(.13, '#e0b040', 0, 12.6, 0, 1), C(.012, .02, .4, '#e0b040', 0, 12.65, 0, 5));
};
// All Souls on the right (a screen wall and two pinnacled towers), Brasenose on the left (mullioned windows and battlements)
const allSouls = () => G(B(.9, 3.0, 17, '#d3b275'), ...N(14, i => B(.5, .42, .5, HON2, -.15, 3.0, -8 + i * 1.23)), ...N(8, i => G(B(.06, 1.1, .7, DK, 0, 1.0, 0), C(.35, .35, .06, DK, 0, 2.1, 0, 3).rz(PI / 2).at(0, 2.1, 0)).at(-.47, 0, -7 + i * 2.0)), ...[-4.2, -7.4].map(z => G(B(1.5, 6.0, 1.5, HON), ...[2.0, 4.1, 5.95].map(y => B(1.66, .12, 1.66, HON2, 0, y, 0)), B(.06, 1.3, .5, DK, -.77, 4.4, 0), ...[-1, 1].flatMap(a => [-1, 1].map(b => G(B(.22, .8, .22, HON2), C(0, .14, .8, HON2, 0, .8, 0, 4)).at(a * .66, 6.0, b * .66))), C(0, .35, 2.2, HON2, 0, 6.0, 0, 8)).at(.2, 0, z)));
const brasenose = () => G(B(.9, 4.4, 18, '#c8a86b'), ...N(17, i => B(.95, .4, .5, HON2, 0, 4.4, -8 + i)), ...[1.1, 2.75].flatMap(y => N(10, i => G(B(.06, .95, .8, DK), B(.09, .95, .05, HON2), B(.09, .05, .8, HON2, 0, .55, 0), B(.14, .09, .95, HON2, 0, .98, 0)).at(.46, y, -8 + i * 1.7))), B(1.0, .14, 18, HON2, 0, 2.35, 0), ...[-6, 1].map(z => C(.13, .15, 1.1, '#a5492a', 0, 4.6, z, 6)));
const bike = (c = '#2f7f86') => G(...[-.46, .46].flatMap(x => [T(.3, .028, '#23252f', x, .3, 0, 20), ...N(4, i => rod([x + cos(i * PI / 4) * .29, .3 + sin(i * PI / 4) * .29, 0], [x - cos(i * PI / 4) * .29, .3 - sin(i * PI / 4) * .29, 0], .004, '#c9ccd4', 4))]),
  rod([-.46, .3, 0], [-.1, .7, 0], .022, c), rod([-.1, .7, 0], [.32, .72, 0], .022, c), rod([.46, .3, 0], [.3, .92, 0], .022, c), rod([-.1, .7, 0], [-.04, .3, 0], .022, c), rod([-.04, .3, 0], [.32, .72, 0], .022, c), rod([-.46, .3, 0], [-.04, .3, 0], .016, c), rod([.3, .92, -.2], [.3, .92, .2], .018, '#23252f'), R(.2, .05, .1, '#3b2a20', -.12, .76, 0, .02), G(B(.3, .2, .24, '#a9825a'), ...N(3, i => B(.31, .02, .25, '#7a5a38', 0, .04 + i * .06, 0))).at(.5, .72, 0));

export default { '808': {
  mood: 'gold', title: 'OXFORD vs WARWICK\n*HE BROUGHT HIS NAN*', hook: false, gap: { 17: 1.7 }, end: { mode: '1v1', who: 'nan,war', arm: ['thumbs', 'cheer'], x: ['smug', 'happy'] }, stk: { '1v1': { names: ['Peregrine', 'Nan'], s: [12, 38], d: 2.4 } }, music: 'phonk*1.08',
  look: { key: [1.3, 1.05, .74], sky: [.50, .48, .62], bgt: [.36, .52, .86], bgb: [1, .82, .58] },
  cast: {
    war: ['s2 h:crop/brown t:hoodie/purple l:navy f:white txt:WARWICK', -.72, .35, 40, { to: 'ref' }],
    ox: ['s1 h:curtain/blond t:gown/black/white l:char f:black', .78, .3, -38, { to: 'ref' }],
    ref: ['s6 h:side/black t:stripe/white/black l:black f:black mo:black', .02, -.75, 0, { to: 'cam' }],
    nan: ['s2 h:curly/white t:sweater/lilac l:grey f:brown b:.86 wr', -4.6, .4, 90, { to: 'ox' }],
    w: ['s4 h:afro/black t:puffer/yellow l:navy f:white', -3.5, 3.0, 8, { to: 'cam' }],
  },
  set(s) {
    const r = rng(808);
    // cobbles all over the square, iron railings and the lawn round the Camera
    s.add(PR.floor(40, 44, '#8f7f68'), bake(N(900, i => { const x = -6.3 + (i % 36) * .36 + (Math.floor(i / 36) % 2) * .18, z = 4.6 - Math.floor(i / 36) * .36; const c = ['#a8977c', '#b7a68a', '#9c8a70', '#ab9d86'][Math.floor(r() * 4)]; return [.31, .022, .3, c, x, 0, z, r() * .2 - .1]; }), { cast: false }));
    s.add(C(5.3, 5.3, .06, '#7fa653', 0, 0, -13.5, 32), ...N(84, i => { const a = i / 84 * TAU; return G(C(.02, .02, .85, '#23252f', 0, 0, 0, 5), C(0, .045, .1, '#23252f', 0, .85, 0, 4)).at(sin(a) * 5.35, 0, -13.5 + cos(a) * 5.35); }), T(5.35, .022, '#23252f', 0, .68, -13.5, 64).rx(PI / 2));
    s.add(camera_().at(0, 0, -13.5).sc(.82), allSouls().at(8.4, 0, -5), brasenose().at(-8.4, 0, -5), PR.tree(-7.0, -17, { h: 3.4, c: '#8f8a3a' }), PR.tree(7.2, -18, { h: 3.8, c: '#a7862f' }), PR.post(-2.6, -6.2, { h: 2.5 }), PR.post(2.7, -6.3, { h: 2.5 }), bike('#b5283a').at(3.3, 0, -3.4).ry(-.7), bike('#2f7f86').at(-3.6, 0, -3.8).ry(.5), stkLogo(.9, 7.8, 2.5, -2.2, -PI / 2, { bg: '#2f5bff', glow: 1 }));
    // the sun flare on the stone
    s.add(sign('RADCLIFFE SQUARE', 1.35, .22, { bg: '#1f2f2a', c: '#f4ead2', font: 'Serif' }, -2.35, 1.7, -3.0, .35), rod([-2.35, 0, -3.02], [-2.35, 1.6, -3.02], .03, '#23252f'));
    [['s2 h:bob/black t:coat/wine l:char', -1.7, -1.9, 22], ['s6 h:crop/black t:puffer/orange l:navy', -2.35, -.8, 55], ['s1 h:pony/ginger t:puffer/teal l:black', 1.55, -2.0, -15], ['s4 h:short/black t:sweater/yellow l:navy', 2.3, -1.0, -48], ['s7 h:bun/black t:hoodie/lilac l:char', -.75, -2.3, 5], ['s3 h:curly/brown t:shirt/sky l:navy', .75, -2.5, -5]].forEach(([sp, x, z, y]) => s.extra(sp.replace('coat', 'hoodie').replace('short', 'crop'), x, z, y, { act: 'nod' }));
    // the nan's glasses, pushed up into her hair and not on her eyes
    const gl = G(...[-1, 1].map(q => G(T(.062, .011, '#8a2f4a', 0, 0, 0, 16), Q(.1, .1, '#d8efff@.25', 0, 0, 0)).at(q * .085, 0, 0)), rod([-.025, .01, 0], [.025, .01, 0], .009, '#8a2f4a'), ...[-1, 1].map(q => rod([q * .148, 0, 0], [q * .235, -.04, -.2], .008, '#8a2f4a'))); gl.at(0, .245, .235).rx(-.55).in(s.P.nan.head);
    // nan's handbag
    G(R(.24, .19, .11, '#8e2b22', 0, -.3, 0, .04), T(.08, .012, '#8e2b22', 0, -.11, 0, 12, {}, PI)).at(.04, 0, 0).in(s.P.nan.arms[0].grip);
    // the phone she holds out
    const ph = s.prop('ph', PR.phone('1v1', 0, 0, 0, { h: .52, o: { names: ['Peregrine', 'Nan'], s: [0, 0], d: 999 }, clock: () => 0 })); ph.at(0, -6, 0);
    // the gown: once he shrinks it is far too long and trails on the cobbles
    const train = s.prop('train', G(poly([[-.2, 0], [.2, 0], [.46, -1.0], [.2, -.94], [0, -1.06], [-.22, -.93], [-.46, -1.0]], .018, '#17161f').rx(PI / 2), rod([0, .012, -.06], [.04, .012, -.92], .008, '#34323f'))); train.visible = false;
    const wb = s.prop('wb', bike('#e2702d')); wb.at(-2.9, 0, 2.9).ry(PI + .25);
    s.oM = mogKit(s.P.ox); s.nM = mogKit(s.P.nan); setMog(s.oM, .35);
    s.mark('n1', -.2, 1.0, 22);
    s.cams.wide = { eye: [0, 1.75, 6.9], look: [-.1, 1.5, -.3], fov: 43, deep: 60 };
    s.cams.est = { eye: [0, .75, 8.6], look: [0, 3.55, -6], fov: 55, deep: 80 };
    s.cams.sq = { eye: [3.6, 5.2, 9.5], look: [-.4, 1.8, -5], fov: 48, deep: 80 };
    s.cams.ko = { eye: [.1, .8, 5.6], look: [-.02, 1.35, 0], fov: 40, deep: 45 };
    s.cams.vox = { eye: [-3.0, 1.55, 6.2], look: [-3.3, 1.2, 2.9], fov: 38, deep: 25 };
    s.cams.phn = { eye: [-.22, 1.42, 3.85], look: [-.22, 1.32, 1.55], fov: 30 };
    s.cams.gwn = { eye: [3.5, 1.9, 2.8], look: [1.15, .3, .35], fov: 36 };
    return (t, c) => {
      const O = s.P.ox, turn = c.cue('turn'), m = c.cue('mog'), k = m < 0 ? 0 : cl((m - .15) / 1.2);
      setMog(s.oM, m >= 0 ? 1 - eo(k) : turn >= 0 ? .35 + .65 * eio(cl(turn / 2)) : .35); sizeOf(O, lerp(1.03, .68, back(k)));
      setMog(s.nM, c.on('nanmog') ? 1 : 0);
      const P = c.on('phone'); ph.position.set(-.22, P && !c.on('unphone') ? .9 : -6, 1.55); ph.rotation.set(-.04, .06, 0);
      train.visible = m > .5; if (train.visible) { const q = O.root.position, yw = O.root.rotation.y; train.position.set(q.x - sin(yw) * .08, .05, q.z - cos(yw) * .08); train.rotation.y = yw; train.scale.set(.9, 1, .25 + .75 * eio(cl((m - .5) / 1.4))); }
      const l = c.cue('ride'); if (l >= 0) { const d = 1.7 * l * l / (1 + l * .6); const W = s.P.w.root; wb.position.set(-2.9 - d, 0, 2.9); wb.rotation.y = PI; W.position.set(-2.82 - d, .26, 2.9); W.rotation.y = -PI / 2; }
    };
  },
  hud(g, t, c) {
    const s = c.show, a = s.wt(1, 'Warwick#2') - .05, e = s.u[0].e + .25, h = s.wt(1, 'At') - .05;
    if (t < h) { const k = back(t / .3); g.save(); g.translate(540, 330); g.scale(Math.max(.01, k), Math.max(.01, k)); block(g, 'OXFORD', -480, -190, 960, 150, { font: 'Anton', c: '#ffffff' }); block(g, 'vs WARWICK', -480, -40, 960, 150, { font: 'Anton', c: '#ffd23f' }); rr(g, -250, 135, 500, 74, 37); g.fillStyle = '#10101a'; g.fill(); block(g, 'MOG BATTLE', -230, 143, 460, 60, { font: 'InterX', c: '#ffffff' }); g.restore(); }
    else if (t >= a && t < e) { // Warwick wanted a photo: the view through his phone
      g.strokeStyle = '#ffffff'; g.lineWidth = 9; for (const [x, y, sx, sy] of [[90, 260, 1, 1], [990, 260, -1, 1], [90, 1500, 1, -1], [990, 1500, -1, -1]]) { g.beginPath(); g.moveTo(x + sx * 90, y); g.lineTo(x, y); g.lineTo(x, y + sy * 90); g.stroke(); }
      g.strokeStyle = '#ffd23f'; g.lineWidth = 5; const q = 1 + .3 * cl(1 - (t - a) / .25); g.strokeRect(540 - 150 * q, 760 - 150 * q, 300 * q, 300 * q);
      rr(g, 410, 190, 260, 66, 33); g.fillStyle = 'rgba(10,10,18,.75)'; g.fill(); block(g, 'PHOTO', 430, 196, 220, 54, { font: 'InterX', c: '#ffd23f' }); }
  },
  shots: `
1 cam est push long | war:smile+phone, ox:mog+mogpose | #boom
.@Radcliffe cam est y8 static | ox:mogsmirk+mogpose | pop:RADCLIFFE CAMERA~white~330~110 ; #ding
.@Warwick#2 cam wide y-14 push | war:happy+reachup+look>cam, ox:mog+mogpose+look>cam, ref:sus | #shutter ; flash:white~.25@photo ; #shutter@photo
2 cu ref crash | ref:sus+chin, ox:mog+cross, war:smile+rest | #tick
3 cu war push | war:proud+chinup | pop:WIMPERIAL~yellow~380~160@Wimperial ; #ding@Wimperial
4 cu ref d1.15 | ref:flat+shrug | #tick
5 xcu war crash | war:smug+jab | #badum
6 wide crash | war:proud+hips, ox:mogsmirk+cross, ref:wow+gasp2 | crowd:gasp ; #whoosh:.5
7 low ox long push | ox:mog+mogpose+slowturn | #boom ; tag:ox~PEREGRINE
.@Classics mcu ox y-25 | ox:mogsmirk+present | pop:CLASSICS~white~380~150 ; #paper
.@jaw xcu ox y20 push | ox:mog+jaw | scan:ox~JAW MANDIBULA~LANGUAGE LATIN^2.4 ; #type
.@mewing cu ox y-15 | ox:mog+mew | pop:EST. PREP SCHOOL~yellow~380~110@prep ; #ding@prep
8 low ox crash long | ox:mog+pointup | pop:VENI.~white~250~130 ; #thud ; pop:VIDI.~white~390~130@Vidi. ; #thud@Vidi. ; pop:MOGI.~gold~560~160@Mogi. ; #boom@Mogi.
9 cam wide y-8 push | war:happy+present, ox:sus+cross, ref:sus, nan:walk>n1~2.0+smile | tag:war~CALLUM ; #tick
.@brought cu nan push | nan:smile+wave | pop:HIS NAN~pink~360~190@nan ; #harp@nan
10 cu ref crash | ref:sus+look>nan | #scratch
11 mcu nan crash | nan:smug+hips+look>ref, war:proud+rest | #badum ; crowd:laugh
12 cu ox push long | ox:mog+slowturn+mogpose | !turn ; #riser
.@light xcu ox y30 long push | ox:mog+jaw | #spark ; #spark@cheekbone
13 cu nan crash | nan:happy+offer+look>ox | #tick
.@Now cam phn push | nan:smug+offer | !phone ; #msg ; #swoop
.@Mental cam phn d.82 | - | pop:MENTAL MATHS~yellow~330~130 ; #tick
.@One two ox,nan | ox:sus+phone, nan:focus+phone2 | !unphone ; pop:ONE GO EACH~white~330~130 ; #type
14 two ox,nan | ox:focus+phone2, nan:bored+phone2 | #typefast
.@gets say nan F long | nan:smug+phone | stk:1v1~820 ; #count ; #ding@eight
.@didn't cu nan y-20 push | nan:smug+chinup | arrow:nan~yellow ; pop:GLASSES: STILL UP THERE~white~330~100@glasses ; #squeak@glasses
15 wide crash | ox:shock+headhold, nan:proud+hips, war:wow+cheer, ref:wow+gasp2 | crowd:jump ; #cheer:.7
16 low nan push long | nan:mog+cross | !nanmog ; #rankup ; pop:CLASS OF 1971~gold~380~140@Class ; #boom@nineteen
.@end cam ko push long | nan:mog+cross, ox:mogpain+headhold+look>nan, war:proud+rest, ref:shock+rest | !mog ; #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
17 cam wide y16 d.82 long push | ox:sad+droop+look>nan, nan:smug+cross, war:happy+hips | #slidedown
.@four ms ox y10 long | ox:sad+rest | pop:4ft 6~red~380~190 ; #wrong
.@gown cam gwn long push | ox:sad+droop+walk>1.45/.75~2.4 | #paper ; #creak@cobbles
18 cam vox crash long | w:wow+talk | tag:w~A WITNESS ; #shutter
.@felt cam vox d.7 y-14 | w:shock+present | #heart
.@Radcliffe cam sq push long | - | pop:RADCLIFFE SQUARE~white~360~110 ; #wind
.@to cam vox d.85 y12 | w:sad+talk1 | #tick
.@left cam vox long | w:scared+type+sit=.5+look>left | !ride ; #bell ; #whoosh
19 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low nan crash long | nan:mog+cross | tier:CHAD~300 ; #rankup ; conf
20 low nan y15 long push | nan:smug+hips, war:happy+rest, ox:sad+rest | pop:NEVER UNDERESTIMATE A NAN~yellow~300~100@underestimate ; #church
21 say nan F long | nan:smug+present | stk:1v1~820 ; #ding
.@It cu nan push long | nan:smug+chin | pop:ANY COLLEGE~white~360~130@college ; #tick
`,
} };
