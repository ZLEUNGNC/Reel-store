import { K, U, PR, randSpec } from '../core/player.mjs';
const { G, B, R, C, S, T, Q, D, poly, sign, texq, block, chalk, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, bake, noise, wedge, lathe, fuse, THREE, fit, wrap, rr } = { ...K, chalk: PR.chalk };
const D2 = {}; const V3 = (o) => { const v = new THREE.Vector3(); o.updateMatrixWorld(true); o.getWorldPosition(v); return v; };
D2.B01 = {
  mood: 'neon', title: 'ONE INCH FROM\n*THE OFFER*', end: { mode: 'streak', who: 'hero', arm: 'fist', x: 'grin' }, music: 'epic*.85', foot: false, vfx: { 1: 'trailer', 2: 'trailer', 8: 'hall' }, gap: { 5: .15, 6: .35 },
  look: { sun: [-.6, .7, .5], key: [.95, .85, 1.35], backc: [1.1, .35, .9], bgt: [.10, .04, .22], bgb: [.62, .22, .42], fogm: .55, fog: [.42, .18, .40], fogn: 9, fogf: 34 },
  cast: { hero: ['s2 h:curtain/dark t:suit/slate/white/red l:slate f:black bags cape:wine', -.5, 0, 25, { y: 2.2, to: 'offer', base: 'stand', x: 'focus' }] },
  set(s) {
    s.floorY = 1.2; const r = rng(12); for (let i = 0; i < 17; i++) { const t = PR.tower(-9 + i * 1.15 + r() * .5, -5 - (i % 4) * 2.4, { w: 1 + r() * .6, d: 1, h: 3 + r() * 6.5, c: ['#3a2f55', '#2c2747', '#4a3560'][i % 3], lit: 1, seed: i }); t.rotation.z = (r() - .5) * .28; s.add(t); } s.add(PR.tower(-.6, -.1, { w: 2.2, d: 1.9, h: 2.2, c: '#4b4468', lit: 1, seed: 77 }), B(2.4, .14, .1, '#6a6190', -.6, 2.2, .85), B(.1, .14, 1.9, '#6a6190', -1.75, 2.2, -.1), C(.02, .03, 1.2, '#8f86b8', -1.45, 2.2, -.8, 5), S(.05, '#ff4a4a!', -1.45, 3.45, -.8, 0));
    s.add(D(2.6, '#ffd9f0!', 3.2, 9.2, -17, 40, { nofog: 1 }), T(3.3, .09, '#ff8ad0!', 3.2, 9.2, -17.1, 40, { nofog: 1 }), T(4.3, .05, '#b46bff!', 3.2, 9.2, -17.2, 40, { nofog: 1 })); const deb = N(26, i => { const m = R(.1 + r() * .35, .1 + r() * .2, .1 + r() * .3, ['#57507a', '#6b6296', '#3d3760'][i % 3], (r() - .5) * 7, 2 + r() * 5, -3.5 + r() * 3.4, .02); m.v = [r() * 6, .2 + r() * .5]; m.y0 = m.position.y; s.add(m); return m; }); const papers = N(14, i => { const p = PR.paper('lines', { seed: i }, (r() - .5) * 5, 2 + r() * 4, -2 + r() * 2.5, .2, .28); p.v = r() * 6; p.y0 = p.position.y; s.add(p); return p; });
    const of = s.prop('offer', G(PR.envelope('OFFER', { w: .8, c: '#fff3c9', seal: '#e0383e' }), C(.75, .75, .01, '#ffe9a0+@.22', 0, 0, -.1, 24).rx(PI / 2), C(1.05, 1.05, .01, '#ffd23f+@.12', 0, 0, -.14, 24).rx(PI / 2))); const segs = N(10, i => rod([0, 0, 0], [0, 1, 0], .026, ['#2a54e8', '#5a86ff'][i % 2])); s.add(segs); const tip = s.prop('tip', G(B(.17, .22, .015, '#ffffff', 0, -.22, 0), B(.17, .06, .018, '#2a54e8', 0, -.06, 0), S(.035, '#d9a92f', 0, .02, 0, 0))); const thr = [PR.paper('cv', { name: 'CV' }), PR.paper('text', { t: 'Dear\nSir', max: .3 }), sign('in\nPREMIUM', .34, .3, { bg: '#1f6fb5', c: '#fff', font: 'InterX' })]; s.add(thr); const lab = ['Mental maths', 'Probability', 'Mock interviews'].map((l, i) => { const g = sign(l, .95, .2, { bg: '#2f5bff', c: '#fff', font: 'Bricolage' }); s.add(g); return g; });
    s.cam('sky', (t) => { const o = V3(of), h = V3(s.P.hero.head); return { eye: [.7, 3.4, 8.2], look: [(o.x + h.x) / 2, (o.y + h.y) / 2 - .35, 0], fov: 40 }; }, 0); s.cams.sky = (t) => { const o = V3(of), h = V3(s.P.hero.head); const d = Math.max(4.6, o.distanceTo(h) * 2.4 + 2.2); return { eye: [.4, (o.y + h.y) / 2 - .1, d], look: [(o.x + h.x) / 2, (o.y + h.y) / 2 - .5, 0], fov: 44 }; };
    return (t, c) => { deb.forEach(m => { m.position.y = m.y0 + .3 * sin(t * m.v[1] + m.v[0]); m.rotation.set(t * m.v[1], t * .4 + m.v[0], 0); }); papers.forEach(p => { p.position.y = p.y0 + .4 * sin(t * .8 + p.v); p.rotation.set(sin(t + p.v), t * .7 + p.v, .4 * sin(t * 1.3 + p.v)); }); const win = c.on('win'); const dr = win ? 0 : c.on('drift') ? c.cue('drift') : 0; const miss = c.cue('miss'); of.position.set(.95 + dr * .09, 4.1 + dr * .16 + (miss > 0 ? miss * 1.6 : 0) + .07 * sin(t * 1.6), .1); if (win) of.position.set(lerp(1.3, .55, c.k('pull', .6)), lerp(4.9, 3.55, c.k('pull', .6)), lerp(.1, .5, c.k('pull', .6))); of.rotation.set(.1 * sin(t), -.25 + .2 * sin(t * .9), .08 * sin(t * 1.3));
      const h = s.P.hero.arms[1].h; const a = V3(h), o = V3(of); let k = 0; if (c.on('fire') && !win && miss < .9) k = Math.min(.9, c.cue('fire') * .16 + .22) + (c.on('close') ? .06 : 0); if (win) k = c.on('hit') ? 1 : cl(.3 + c.cue('win') * .13, 0, .96); if (miss > 0 && !win) k *= Math.max(0, 1 - miss * 1.6); const e = a.clone().lerp(o, k); e.y += (miss > 0 && !win ? -miss * 1.4 : 0); const n = win ? 10 : 6; segs.forEach((m, i) => { m.visible = k > 0 && i < n; if (!m.visible) return; const p0 = a.clone().lerp(e, i / n), p1 = a.clone().lerp(e, (i + 1) / n); const w = .1 * (1 - k * .8); p0.y += sin(i * 1.4 + t * 9) * w * (i > 0); p1.y += sin((i + 1) * 1.4 + t * 9) * w; setRod(m, p0.toArray(), p1.toArray()); }); tip.visible = k > 0; tip.position.copy(e); tip.rotation.z = .4 * sin(t * 7); const q = c.cue('thr'); thr.forEach((m, i) => { const z = (q - i * .55) / .8; m.visible = z > 0 && z < 1; if (m.visible) { m.position.set(lerp(a.x, o.x - .3, z), lerp(a.y, o.y - .5, z) + sin(z * PI) * .4, .3); m.rotation.set(z * 7, z * 5, 0); m.scale.setScalar(1.4); } }); lab.forEach((m, i) => { const z = back((c.cue('labs') - i * .55) / .25); m.visible = c.on('labs') && z > 0 && !c.on('pull'); const p = a.clone().lerp(e, .28 + i * .25); m.position.set(p.x + .1, p.y - .16, p.z + .2); m.scale.setScalar(Math.max(.01, z)); }); };
  },
  shots: `
1 low hero push | hero:focus+hips | bars^x ; #wind ; !drift
.@I cu hero L push | hero:sad+rest | #heart
2 xcu hero | hero:cry+rest | #boom
.@on ins offer p-8 d1.7 push | - | #riser
3 cam sky push | hero:rage+throwit | !drift ; #whoosh
.@He#1 mcu hero | hero:angry+throwit | !thr@cv ; #whoosh@cv ; #whoosh@cover ; #whoosh@linkedin ; pop:CV~white~480~140@cv^.6 ; pop:Cover letter~white~480~130@cover^.7 ; pop:Premium~yellow~480~150@premium
4 cam sky crash | hero:at>-.5/.75/25/2.2+hang+shock+reachup | !fire ; #zap
.@Closer#2 ins tip p4 d3.2 | hero:wow+reachup | #riser
.@One ins tip p2 d1.9 push | hero:scared+reachup | !close ; pop:1 inch~red~480~150 ; #heart
5 cu hero crash shake | hero:cry+reachup | !miss ; #thunder ; lines
6 low hero | hero:at>-.5/0/25/2.2+stand+focus+hips | vhs^.55 ; #rewind ; !drift ; stk:streak~780@six
7 cam sky crash | hero:at>-.5/.6/25/2.2+hang+angry+reachup | !win ; !labs ; #zap ; #tick@mental ; #tick@probability ; #tick@mock
.@And ins tip p4 d2.6 push | hero:star+reachup | #riser
.@reaches ins tip p2 d1.5 crash | hero:laugh+reachup | !hit ; flash:white ; #hit ; #right
8 ins offer p4 d1.35 push | hero:love+reachup | !pull ; #spark
9 cu hero | hero:at>-.5/.3/10/2.2+stand+cry+heart | conf ; #cheer:.7
.@an low hero push | hero:laugh+cheer | pop:INTERN~yellow~1010~230 ; #fanfare
10 cam sky | hero:grin+wave | #thud
`,
};
D2.B02 = {
  mood: 'club', title: 'THE OFFER IS A\n*CLAW MACHINE*', end: { mode: 'seq', who: 'kid,you', arm: ['cross', 'cheer'] }, music: 'chip', foot: 1, look: { key: [1.15, .95, 1.0], sky: [.42, .32, .62], bgt: [.10, .04, .20], bgb: [.22, .10, .34] },
  cast: { you: ['s3 h:curtain/black t:shirt/mint tie:navy l:navy', -.95, .55, 35, { to: 'claw' }], kid: ['s1 h:pigtails/ginger t:hoodie/pink l:royal b:.64 big:1.25', 1.0, .95, -25, { to: 'you', arm: 'cross' }] },
  set(s) {
    s.add(PR.floor(12, 10, '#2b1c4a'), PR.wall(12, 5.5, '#2f1d55', 0, -2.6)); PR.tilesOn(s.scene, 12, 10, { s: .7, two: 1, c: '#3a2766' }); for (let i = 0; i < 4; i++) { const x = [-3.4, -2.1, 2.2, 3.5][i], c = ['#e0383e', '#2f9da6', '#e2702d', '#5fb0ff'][i]; s.add(R(.85, 1.9, .8, c, x, 0, -1.8, .05), Q(.66, .55, ['#ffd23f!', '#ff8fc0!', '#6fe3ff!', '#9cff7a!'][i], x, 1.35, -1.39), R(.7, .14, .3, shade(c, .7), x, .95, -1.3, .02)); } s.add(sign('ARCADE', 1.8, .5, { bg: '#1b1040', c: '#ff8fe0', font: 'Neon', glow: 1 }, 0, 4.2, -2.5));
    s.add(R(1.7, .95, 1.4, '#e0383e', 0, 0, -.45, .05), R(1.7, .5, 1.4, '#e0383e', 0, 2.85, -.45, .05), B(1.62, 1.95, .04, '#ffb7d9', 0, .93, -1.1), ...[[-.8, .2], [.8, .2], [-.8, -1.1], [.8, -1.1]].map(p => B(.07, 1.95, .07, '#f4f1ec', p[0], .93, p[1])), Q(1.6, 1.9, '#bfe6ff@.13', 0, 1.88, .23), sign('CITADEL OFFER', 1.5, .34, { bg: '#ffd23f', c: '#1b1626', glow: 1 }, 0, 3.1, .29), R(.8, .16, .35, '#8e1f2b', 0, .72, .34, .03), R(.55, .42, .06, '#23101a', .45, .25, .27, .02)); for (let i = 0; i < 12; i++) s.add(S(.035, i % 2 ? '#ffd23f!' : '#ffffff!', -.8 + i * .145, 2.88, .29, 0)); const stick = G(C(.018, .018, .2, '#c9ccd4'), S(.05, '#ffd23f', 0, .22, 0, 1)).at(-.2, .88, .36); s.add(stick, C(.05, .05, .03, '#4be08a!', .12, .88, .36, 10));
    const r = rng(4); for (let i = 0; i < 34; i++) { const e = i % 3 ? S(.1 + r() * .05, ['#e58aa8', '#5fb0ff', '#ffd23f', '#7cc4a4', '#a892d8'][i % 5], -.65 + r() * 1.05, .98 + r() * .12, -.95 + r() * .95, 1) : R(.2, .16, .14, ['#6a3fa0', '#e2702d', '#2f7f86'][i % 3], -.65 + r() * 1.05, .95 + r() * .1, -.95 + r() * .95, .04); s.add(e); } s.add(B(.42, .1, .42, '#23101a', .55, .93, -.1), ...[[0, .21], [0, -.21]].map(p => B(.46, .3, .03, '#ffffff@.4', .55, .95, -.1 + p[1])), B(.03, .3, .42, '#ffffff@.4', .33, .95, -.1));
    const env = s.prop('env', PR.envelope('OFFER', { w: .42 })); const cw = s.prop('claw', G(C(.012, .012, 1.2, '#c9ccd4', 0, .1, 0, 5), C(.1, .13, .14, '#c9ccd4', 0, 0, 0, 10))); const fg = N(3, i => { const a = i / 3 * TAU; const f = G(rod([0, 0, 0], [.13, -.13, 0], .018, '#e8ebf2'), rod([.13, -.13, 0], [.03, -.27, 0], .018, '#e8ebf2')); const h = G(f).ry(a); cw.add(h); return f; }); const tight = G(...N(3, i => T(.05 + i * .02, .014, '#4be08a!', 0, .03 + i * .04, 0, 12).rx(PI / 2))); cw.add(tight); s.cams.wide = { eye: [0, 1.9, 6.0], look: [0, 1.6, 0], fov: 40 }; s.add(rod([1.24, .85, 1.12], [1.24, 1.05, 1.12], .008, '#fff'), S(.05, '#ff5a5a', 1.24, 1.08, 1.12, 1));
    return (t, c) => { const w = c.on('again'); const q = w ? c.cue('again') : c.cue('play'); const D_ = w ? 1.7 : (s.u[2].s - s.wt(2, 'CV')) + .05; const k = q < 0 ? -1 : cl(q / D_); let x = -.35, y = 2.55, z = -.5, op = 1, ex = -.35, ey = 1.08, ez = -.5, held = false; if (k >= 0) { if (k < .22) y = lerp(2.55, 1.32, eio(k / .22)); else if (k < .3) { y = 1.32; op = 1 - (k - .22) / .08; } else if (k < .5) { y = lerp(1.32, 2.4, eio((k - .3) / .2)); op = 0; held = true; } else { y = 2.4; x = lerp(-.35, .55, eio((k - .5) / .42)); z = lerp(-.5, -.1, eio((k - .5) / .42)); op = 0; held = true; } if (w) { if (k >= .95) { op = 1; held = false; ex = .55; ez = -.1; ey = 2.1 - 6 * (q - D_ * .95) ** 2 - .4 * (q - D_ * .95); if (ey < .35) { ey = .5; ez = .55; ex = .45; } } } else if (c.on('drop')) { const d = c.cue('drop'); op = 1; held = false; ex = .55 - .55 * Math.min(1, d * 1.8); ey = Math.max(1.1, 2.1 - 5 * d * d); ez = -.1 - .3 * Math.min(1, d * 1.8); } } if (held) { ex = x; ey = y - .3; ez = z; } cw.position.set(x, y, z); cw.rotation.z = .1 * sin(t * 6) * (k > .5 && k < 1 ? 1 : .2); fg.forEach(f => f.rotation.z = .55 * op); env.position.set(ex, ey, ez); env.rotation.set(held ? 0 : -.9 * (ey < 1.2 && ez < .3 ? 1 : 0), 0, .1 * sin(t * 6) * (held ? 1 : 0)); tight.visible = c.on('tight'); stick.rotation.z = .4 * sin(t * 5) * (k >= 0 && k < 1 ? 1 : 0); };
  },
  shots: `
1 wide push | you:wow+look>claw, kid:bored+cross | #coin
.@And cu you | you:sweat+pinch | pop:£1 left~yellow~430~170 ; #coin
2 ins claw p2 d1.7 u-.35 push | you:focus+type | !play ; box:CV SCREEN~white~330@CV^.9 ; box:MATHS TEST~white~330@maths^1.1 ; box:FIRST INTERVIEW~white~330@first^1.2 ; box:FINAL ROUND~yellow~330@final ; #zap@grabs ; #slideup@lifting
.@First cu you | you:star+type | #riser
.@Final ins claw p2 d1.25 u-.2 | - | #heart
.@above cu you crash | you:scared+pray | #heart
3 ins claw p4 d1.8 u-.6 crash | - | !drop ; #slide ; #thud@course
.@course cu you shake | you:cry+headhold | #wah
4 cu kid push | kid:bored+cross | #squeak
5 cu you crash | you:shock+rest | #boing
6 mcu kid push | kid:smug+count | list:Sequences~Probability~20 min a day ; #tick ; #tick@probability ; #tick@twenty
.@Obviously xcu kid | kid:flat+shrug | #badum
7 ins claw p2 d1.7 u-.35 crash | you:focus+type | !again ; !tight ; #zap ; #slideup
.@Tighter ins claw p2 d1.3 u-.2 | you:star+cheer, kid:smile | pop:Tighter claw~green~400~130 ; #level
8 wide | you:laugh+cheer+hop, kid:smug+cross | conf ; #cheer ; #slot
`,
};
D2.B03 = {
  mood: 'hell', title: '*DOOMSDAY*\n9AM, 1 SEPTEMBER', ho: { oc: '#000' }, hookT: 2.0, end: { mode: 'streak', who: 'stu', arm: 'fist', x: 'focus' }, music: 'epic', foot: false, vfx: { t: 'trailer', mail: 'boss' }, tail: 1,
  look: { fogm: .6, fog: [.40, .13, .10], fogn: 6, fogf: 30 }, capO: { c: '#fff' },
  cast: { stu: ['s2 h:crop/brown t:pj/teal/white l:teal g f:tan', 0, 1.1, 0, { to: 'cam', base: 'sit', seat: .5 }] },
  set(s) {
    s.add(PR.floor(30, 30, '#2a1416')); const r = rng(33); const tw = N(18, i => { const a = (i / 18 - .5) * 2.4, d = 8 + (i % 3) * 2.6; const g = PR.tower(sin(a) * d, -cos(a) * d + 1, { w: 1.4 + r() * .6, d: 1.3, h: 4 + r() * 7, c: ['#3b2024', '#4a2628', '#2f1a20'][i % 3], lit: 1, seed: i }); g.r0 = (r() - .5) * .35; s.add(g); return g; }); const cr = N(9, i => { const p = []; let x = 0, y = 0; for (let k = 0; k < 5; k++) { p.push([x, y, 0]); x += (r() - .5) * 1.4; y -= .9; } const m = tube(p, .035, '#ffd98a!', { nofog: 1 }, 4); m.at(-7 + i * 1.75, 13 + r() * 2, -13); s.add(m); return m; });
    const un = s.prop('un', sign('Unfortunately', 4.3, 1.05, { bg: '#ffffff', c: '#1b1626', font: 'Serif', d: .5, side: '#c8b8a8', pad: .12 })); const sm = PR.puff(30, 4.5, '#6b3a34', { sc: .55, up: 1.4, seed: 'dz', sp: .5, op: .6 }).at(0, 0, -5); const em = PR.puff(40, 5, '#ffb04a', { sc: .05, up: 6, op: .95, seed: 'em', sp: .25 }).at(0, 0, -2); s.add(sm, em); s.add(PR.sofa(0, .95, { w: 1.9, c: '#4f6b8a' }), PR.table(1.1, .5, .4, '#7a4a2f', { z: 2.0 }), PR.mug(-.3, .4, 2.0, {}), PR.xmas(1.75, .5, { h: 2.0, seed: 3 })); const ph = s.prop('ph', PR.phone((g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e9edff'; g.fillRect(0, 0, w, h * .14); block(g, 'no-reply@', w * .06, h * .03, w * .88, h * .08, { font: 'InterB' }); block(g, 'Unfortunately', w * .06, h * .3, w * .88, h * .2, { font: 'Serif', c: '#c8202f' }); g.fillStyle = '#c9cede'; for (let i = 0; i < 6; i++) g.fillRect(w * .08, h * (.58 + i * .055), w * (.84 - (i % 3) * .12), h * .022); }, 0, 0, 0, { h: .32 }), [0, -.05, .05, 0, 0, 0, 1]); ph.at(0, -5, 0); const cal = s.prop('cal', G(R(2.6, 3.0, .3, '#f4f1ec', 0, 0, 0, .06), texq(2.4, 2.8, (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8202f'; g.fillRect(0, 0, w, h * .26); block(g, 'SEPTEMBER', w * .05, h * .04, w * .9, h * .18, { font: 'Anton', c: '#fff' }); block(g, '1', 0, h * .28, w, h * .56, { font: 'Anton', c: '#1b1626' }); block(g, '09:00', 0, h * .84, w, h * .12, { font: 'Mono', c: '#c8202f' }); }, 0, 1.5, .17, 0, { res: 300 }))).at(0, -4, -3.5); const mb = N(26, i => { const e = PR.envelope('', { w: .7, seal: '#1e1e26' }); e.v = [(r() - .5) * 9, r(), -3 - r() * 5, r() * 6]; s.add(e); return e; }); const bin = s.prop('bin', G(R(1.45, 1.15, 1.0, '#2f7f66', 0, .14, 0, .07), R(1.62, .15, 1.14, '#256652', 0, 1.24, 0, .05), ...[-.52, .52].map(q => C(.14, .14, .1, '#1b1626', q, 0, 0, 10).rx(PI / 2).at(q, .13, .42)), sign('ON FILE', 1.2, .46, { bg: '#ffd23f', c: '#1b1626', font: 'Anton', d: .03 }, 0, .74, .53))).at(-5.2, 0, 2.0); const bf = N(4, i => { const f = PR.flame([.7, 1.0, .85, .6][i]).at(-5.68 + i * .32, 1.24, 1.95 + (i % 2) * .12); s.add(f); return f; }); const cvs = N(5, i => { const m = PR.paper('cv', { seed: i + 2, name: 'YOUR CV' }, 0, 0, 0, .5, .68); s.add(m); return m; }); s.cam('bin', [-4.7, 1.5, 8.8], [-5.2, .78, 1.6], 38);
    const env = (w, c) => G(B(w, w * .64, .02, c, 0, -w * .32, 0, { em: .16 }), poly([[-w / 2, w * .32], [w / 2, w * .32], [0, -w * .05]], .014, shade(c, .8), 0, 0, .012, { em: .16 }), C(w * .08, w * .08, .02, '#c8202f', 0, 0, 0, 7, { em: .16 }).rx(PI / 2).at(0, -w * .03, .024)); const surf = fuse(G(...N(22, i => { const th = -1.5 + i * .16; const b = B(10, .5, .06, '#dfd3bb', 0, -.25, 0, { em: .16 }); b.rotation.x = -th; return b.at(0, 1.75 + 1.86 * sin(th), .3 - 1.72 * cos(th)); }), ...N(210, i => { const k = i / 210, th = -1.45 + k * 3.4, b = env(.62 + r() * .22, ['#ffffff', '#fff6df', '#eef3ff'][i % 3]); b.rotation.set(-th + (r() - .5) * .5, (r() - .5) * .5, (r() - .5) * 1.2); return b.at((((i * 137.5) % 360) / 360 - .5) * 9.6, 1.75 + (1.74 + r() * .1) * sin(th), .36 - (1.6 + r() * .08) * cos(th)); }))); s.add(surf); const foam = N(34, i => { const e = fuse(env(.5, i % 3 ? '#ffffff' : '#fff6df')); e.v = [(r() - .5) * 7, r(), r() * 6, .7 + r()]; s.add(e); return e; }); s.prop('surf', G(B(.01, .01, .01, '#ffffff@.01', 0, 3, -2))); s.cam('surf', [0, 1.15, 7.4], [0, 2.35, 0], 48); s.cam('surf2', [1.5, .9, 4.6], [-.15, 1.75, -.6], 46);
    s.cam('city', [0, 1.2, 9], [0, 4.2, -6], 46); s.cams.wide = { eye: [0, 1.6, 6.6], look: [0, 1.5, 0], fov: 40 };
    return (t, c) => { const wk = eio(cl(c.cue('wave') / 2)); surf.visible = c.on('wave') && !c.on('nomail'); surf.position.set(0, -2.6 * (1 - wk) + .07 * sin(t * 5), lerp(-9, -1.25, wk)); surf.scale.setScalar(lerp(.8, 1.32, wk)); foam.forEach(e => { e.visible = surf.visible; const k = (t * e.v[3] * .6 + e.v[1]) % 1; e.position.set(e.v[0], surf.position.y + surf.scale.x * 3.3 + 1.1 * sin(k * PI) - .9 * k, surf.position.z + .4 + 1.8 * k); e.rotation.set(t * 5 + e.v[2], t * 3 + e.v[2], 0); }); bf.forEach((f, i) => { f.flick(t + i * .37); f.visible = c.on('bin') && !c.on('wave'); }); cvs.forEach((m, i) => { const k = (c.cue('bin') * .85 + i * .2) % 1; m.visible = c.on('bin') && !c.on('wave'); m.position.set(-5.2 + (i - 2) * .17 + .12 * sin(k * 9 + i), 3.9 - 2.75 * k, 1.95); m.rotation.set(.3 * sin(k * 7 + i), .5 * sin(k * 5 + i * 2), .7 * sin(k * 8 + i)); }); em.run(t); sm.run(t); cr.forEach((m, i) => { m.visible = c.on('crack') && c.cue('crack') > i * .07; }); tw.forEach((g, i) => g.rotation.z = g.r0 * c.k('fall', 1.2)); const u = c.cue('un'); un.visible = u >= 0; un.position.set(0, u < .35 ? lerp(14, 1.25, ei(u / .35)) : 1.25 + .1 * Math.exp(-(u - .35) * 6) * abs(sin(u * 20)), -2.4); un.rotation.x = -.08; cal.visible = c.on('cal'); cal.position.y = lerp(-4, 0, eo(c.cue('cal') / .5)); cal.rotation.y = .15 * sin(t * .8); mb.forEach(e => { const k = (c.cue('mail') * .5 + e.v[1]) % 1; e.visible = c.on('mail') && !c.on('nomail'); e.position.set(e.v[0], 10 * (1 - k), e.v[2]); e.rotation.set(t * 2 + e.v[3], t + e.v[3], 0); }); };
  },
  shots: `
1 cam city push | stu:neutral | bars^x ; !crack ; #thunder ; #boom
.@summer cam city d.8 y12 | - | !fall@before ; #rumble ; pop:APPLICATIONS OPEN~yellow~1010~80
2 wide push | stu:smile+phone | #tick
.@words cu stu | stu:neutral+level | #heart
3 cu stu F push | stu:proud+sip | #drink
.@Christmas mcu stu | stu:smug+shrug | #sting ; flash:red
4 cam city y-20 | - | !mail ; #whoosh
.@We'll cam bin push | - | !bin ; #boom ; #fire ; #paper@+.5
.@CV cam bin d.74 y8 crash | - | #fire ; #paper@+.3
5 cam surf | stu:smile+sip | !wave ; !nomail2 ; #rumble
.@High cam surf2 push | stu:smile+phone | #riser
.@Applications cam surf d.94 quake | stu:shock+look>surf+headhold | #crash
6 cu stu push | stu:sus+look>ph+phone2+hold=ph | !nomail ; #msg
.@never ins ph p8 d1.4 crash | stu:shock+show+hold=ph | #riser
7 wide d1.6 p10 quake | stu:scared+surrender+drop | !un ; #boom@+.35 ; #crash@+.35 ; flash:white~.2@+.35
8 cu stu crash shake | stu:rage+pointcam | #scratch ; bub:stu~I can't even reply!
9 ins cal p4 d1.1 push | stu:scared | !cal ; #vault
.@Nine ins cal p2 d.75 crash | - | #bell
.@Applications low stu | stu:scared+ears+stand | #boom ; pop:APPLICATIONS DAY~red~440~150
10 cam city d.9 | - | black ; box:U~white~620 ; #thud
.@For cu stu | stu:cry+headhold | #wah
11 cu stu push | stu:focus+typefast+sit=.5 | #level
`.replace('#drink', '#tick'),
};
D2.B04 = {
  mood: 'day', title: 'MOST PEOPLE FALL\nAT *PLANK 2*', end: { mode: 'streak', who: 'you', arm: 'facepalm', x: 'cringe' }, music: 'western*.9', look: { bgt: [.36, .62, .92], bgb: [1, .86, .70], fogm: .5, fog: [.95, .80, .68], fogn: 12, fogf: 60, key: [1.4, 1.15, .82] }, stk: { to: 42 },
  cast: { you: ['s4 h:wild/brown t:shirt/white tie:red l:char f:brown pack:orange', -2.6, 0, 75, { y: 0, to: 'none' }] },
  set(s) {
    s.floorY = -30; const cl1 = (x, w, seed) => { const r = rng(seed); return G(...N(7, i => R(w + r() * .5, 1.3, 3 + r() * .7, ['#c8794a', '#b5683c', '#d98f5c'][i % 3], x + (r() - .5) * .3, -1.3 * (i + 1), 0, .12)), B(w + .3, .12, 3.2, '#86a84f', x, -.04, 0)); }; s.add(cl1(-3.9, 2.8, 3), cl1(4.0, 2.4, 5), PR.tree(-4.6, -.8, { h: 1.6, c: '#5f8a4a' }), ...N(8, i => { const h = 6 + (i % 3) * 3; return R(3, h, 3, ['#d99a68', '#c8845a', '#e0ab7c'][i % 3], -13 + i * 3.8, -12, -14 - (i % 2) * 6, .3); }), PR.cloud(-3, 3.8, -10, 1.2), PR.cloud(4.5, 5, -13, 1.6), PR.cloud(1, 3.2, -16, 1));
    const lab = ['CV', 'MATHS', 'PUZZLES', 'INTERVIEW']; const pk = lab.map((l, i) => { const p = G(R(1.0, .12, 1.15, '#a9743f', 0, -.12, 0, .03), ...N(4, k => B(.015, .005, 1.1, '#7a5230', -.36 + k * .24, .001, 0)), sign(l, .92, .34, { bg: '#fff3d6', c: '#1b1626', d: .03 }, 0, -.3, .6)).at(-1.95 + i * 1.17, 0, 0); s.add(p); s.prop('pk' + (i + 1), p); return p; }); const rp = [-1, 1].map(q => { const m = N(10, i => rod([0, 0, 0], [0, 1, 0], .022, '#8a6a3c')); s.add(m); return m.map((x, i) => { const f = k => [-2.55 + k * .51, .95 - .2 * sin(k / 10 * PI), q * .6]; setRod(x, f(i), f(i + 1)); return x; }); }); s.add(...[-1, 1].flatMap(q => [C(.06, .07, 1.05, '#6b4a30', -2.55, 0, q * .6), C(.06, .07, 1.05, '#6b4a30', 2.75, 0, q * .6)]));
    const of = s.prop('of', G(PR.envelope('OFFER', { w: .7 }), C(.6, .6, .01, '#ffd23f+@.2', 0, 0, -.05, 20).rx(PI / 2))).at(3.45, 1.25, .2); const br2 = s.prop('br2', G(...N(9, i => R(1, .12, 1.15, '#8a5f36', 1.2 * i, -.1 + .012 * (i - 4) ** 2, 0, .03)), sign('PROBATION', 2.2, .7, { bg: '#e0383e', c: '#fff' }, 1.4, 1.7, 0, -.5), B(.08, 1.6, .08, '#6b4a30', 1.4, 0, 0))).at(5.9, .06, -.6).ry(.25); s.add(R(2.6, 7, 3, '#c8794a', 17.2, -7, -3, .2)); const wings = G(...[-1, 1].map(q => poly([[0, 0], [q * .5, .35], [q * .75, .1], [q * .4, -.1]], .02, '#ffffff'))); s.add(wings); const dust = PR.puff(14, .7, '#e0b48a', { sc: .16, up: .5 }); s.add(dust); s.mark('p1', -1.95, 0, 90); s.mark('p2', -.78, 0, 90); s.mark('p3', .39, 0, 90); s.mark('p4', 1.56, 0, 90); s.mark('land', 3.0, .1, 60); s.cams.wide = { eye: [-.1, 1.5, 8.2], look: [-.1, -.35, 0], fov: 46 }; s.cam('open', [-5.6, 2.3, 4.9], [-2.05, .5, 0], 42); s.cam('gold', [5.5, 2.35, 4.4], [1.05, .45, -.1], 48); s.cam('back', [-4.8, 2.6, 2.2], [1, .6, 0], 44); s.cam('far', [1.2, 2.6, 4.2], [7.5, .7, -.8], 46);
    return (t, c) => { const f = c.cue('snap'), fx = c.on('fix'); pk.forEach((p, i) => { p.rotation.z = .03 * sin(t * 2.6 + i); p.position.y = .02 * sin(t * 2 + i * 1.3) + (c.on('wob') && i === 3 && !c.on('hold') ? .09 * sin(t * 17) : 0); }); if (f >= 0 && !fx) { pk[1].position.y = -9 * f * f; pk[1].rotation.z = f * 4; } if (fx) { const k = c.k('fix', .3, back); pk[1].scale.setScalar(Math.max(.01, k)); } dust.position.set(-.78, -.2, 0); dust.run(f >= 0 && !fx ? f : -1, true); s.P.you.xtra = null; const y = s.P.you; if (f >= 0 && !fx) { const d = Math.max(0, f - .55); y.root.position.y = -9 * d * d; } wings.visible = c.on('wing') && !fx; wings.position.set(-.78, y.root.position.y + 1.1, -.25); wings.scale.set(1, .4 + .9 * abs(sin(t * 16)), 1); of.rotation.y = .4 * sin(t * 1.6); of.position.y = 1.25 + .06 * sin(t * 2.2); of.visible = !c.on('got'); br2.visible = c.on('br2'); };
  },
  shots: `
1 cam open push | you:nerv+think | #wind
.@between cam gold push | you:worry+chin | #squeak ; #spark@offer
.@Most ins pk2 p24 d1.3 crash | - | arrow:pk2~red ; #thud
2 mcu you | you:walk>p1+worry | #squeak@creaky ; #clack
.@holds cu you | you:smile+fist | #tick
3 mcu you | you:smug+walk>p2+pocket | #clack
.@wing cu you push | you:smug+shrug+look>cam | bub:you~I'll wing it. ; #crack
4 wide crash | you:shock+flail+float | !snap ; !wing ; #crack ; #slide@+.55
.@wings low you | you:cringe+flail | #quack ; #thud@end
5 wide | you:at>p1+stand+angry+dust | vhs^.5 ; !fix ; #rewind ; #clack@plank
.@Ten ins pk2 p24 d1.3 | - | box:10 minutes a day~yellow~330 ; #stamp@solid
.@Solid mcu you | you:grin+walk>p2 | pop:SOLID~green~400~190 ; #thud
6 mcu you | you:walk>p3+happy | #clack ; #thud@solid
.@Plank#2 low you | you:walk>p4+nerv | !wob@wobbles ; #squeak@wobbles
.@wobbles cu you shake | you:scared+plank | #heart
.@holds wide crash | you:laugh+cheer | !hold ; #right
7 mcu you | you:walk>land+star+reach2 | #spark
.@offer ins of p4 d1.4 push | you:love+reach2 | #ding
.@And#2 cam far push | you:wow+rest+turn>75 | !br2 ; #sting
8 cu you shake | you:cry+headhold | #scratch ; !got
9 cam back push | you:tired+droop+walk>4.6/-.4 | #wind
`,
};

D2.B05 = {
  mood: 'cool', title: 'THE OFFER LEAVES\nIN *8 MINUTES*', end: { mode: 'oa', who: 'you,cond', arm: ['cheer', 'salute'] }, music: 'dnb*.8', floorOnly: 1,
  cast: { you: ['s5 h:locs/dark t:suit/teal/white/yellow l:teal f:tan pack:rust', -1.2, .3, 90, { to: 'none' }], cond: ['s1 h:ring/ginger t:suit/navy/white/red l:navy hat:police/navy mo:ginger wr', 20.6, .35, -60, { to: 'you' }] },
  set(s) {
    const L = []; for (let i = 0; i < 30; i++) L.push([.5, .02, .9, '#f2d04a', -7 + i * 1.2, .0, 1.35]); s.add(PR.floor(60, 3.2, '#9aa3b0').at(12, 0, .2), bake(L), B(60, .9, .1, '#6d7583', 12, -1.0, 1.85), B(60, .1, 4, '#3a3f4a', 12, -1.0, 3.8)); for (let i = 0; i < 16; i++) { s.add(C(.1, .12, 4.6, '#2f5a4a', -8.4 + i * 2.6, 0, -1.0, 8), B(2.6, .16, .16, '#2f5a4a', -6.7 + i * 2.6, 4.4, -1.0), wedge(2.4, .5, 2.6, '#cfd8e0', -6.7 + i * 2.6, 4.6, -.4)); } s.add(PR.wall(60, 6, '#b86a4a', 12, -4.2), PR.floor(60, 3, '#3a3f4a').at(12, -.3, -2.7)); for (let i = 0; i < 14; i++) s.add(PR.win(-7 + i * 2.7, 1.6, -4.1, 0, { w: 1.1, h: 1.6, f: '#f4f1ec' }));
    const nums = [1, 31, 50, 74, 80], xs = [-1.0, 6.2, 11, 15.5, 20.5]; nums.forEach((n, i) => { s.add(sign(String(n), .9, .8, { bg: '#1b2a4a', c: '#ffd23f', font: 'InterX', side: '#111' }, xs[i], 3.35, -.3), B(.05, .8, .05, '#333', xs[i], 3.7, -.35)); s.mark('p' + n, xs[i], .3, 90); s.prop('n' + n, G(B(.9, .8, .01, '#ffffff@.01', xs[i], 2.95, -.25))); });
    const train = s.prop('train', G(R(9, 2.7, 1.5, '#e2702d', 0, .0, 0, .25), B(8.6, .16, 1.54, '#f4f1ec', 0, .62, 0), ...N(6, i => B(.95, .8, .03, '#bfe0f0', -3.6 + i * 1.44, 1.25, .76)), sign('OFFER EXPRESS', 3, .36, { bg: '#1b1626', c: '#ffd23f', font: 'Mono', glow: 1 }, 0, 2.38, .78), ...[-.45, .45].map(q => B(.88, 2.0, .04, '#c85a1f', q, .2, .77)))); const dl = [-.45, .45].map(q => train.children.at ? train.children[train.children.length - (q < 0 ? 2 : 1)] : null); const clk = PR.digi(t => { const c = s.ctl(t); const a = c.on('again') ? Math.max(0, 480 - c.cue('again') * 95) : c.on('close') ? 0 : Math.max(0, 480 - t * 34); return `${Math.floor(a / 60)}:${String(Math.floor(a % 60)).padStart(2, '0')}`; }, 1.3, .5, 0, 2.6, -.2, 0, { c: '#ffb52e' }); s.prop('clk', clk); const tie = s.prop('tie', G(poly([[-.03, .1], [.03, .1], [.05, -.22], [0, -.3], [-.05, -.22]], .02, '#ffd23f').sc(1.7)));
    const Qs = [['7 × 8', '56'], ['¼ as a decimal', '0.25'], ['80 − 31', '49'], ['15 × 4', '60'], ['0.5 × 0.5', '0.25'], ['96 ÷ 8', '12']]; const cards = Qs.map(([q, a], i) => { const g = G(sign(q, 1.25, .5, { bg: '#ffffff', c: '#1b1626', font: 'InterX' }), sign(a, .8, .42, { bg: '#2f9d55', c: '#fff', font: 'InterX' }, .42, -.36, .06)); s.add(g); return g; }); s.cams.wide = (t) => { const x = s.P.you.root.position.x; return { eye: [x + .5, 1.9, 6.4], look: [x + .5, 1.45, 0], fov: 40 }; }; s.cam('run', 0, 0, 0); s.cams.run = t => { const x = s.P.you.root.position.x; return { eye: [x + 2.3, 1.7, 5.3], look: [x + .3, 1.62, .2], fov: 36 }; };
    return (t, c) => { const x = s.P.you.root.position.x; clk.position.set(x + .32, 2.86, -.2); const at = c.on('table') ? 20.5 : c.on('again') ? 20.5 : 9.6; const go = c.on('leave') && !c.on('again') ? 6 * c.cue('leave') ** 2 : 0; train.position.set(at + go, 0, -2.15); train.visible = c.on('train') || c.on('again'); const op = c.on('close') && !c.on('again') ? 1 - c.k('close', .25) : 1; dl.forEach((d, i) => { if (d) d.position.x = (i ? 1 : -1) * (.45 + .8 * op); }); const n = c.n('q'); cards.forEach((g, i) => { const q = c.cue('q'); g.visible = c.on('q') && i === (n - 1) % 6 && q < 1.0; g.position.set(x + .24, 2.1 + .1 * back(q / .2), .5); g.rotation.y = .38; g.scale.setScalar(Math.max(.01, back(q / .18))); g.children[1].visible = q > .42; }); tie.visible = c.on('close') && !c.on('again'); tie.position.set(at + go + .02, 1.25, -1.33); };
  },
  shots: `
1 cam run push | you:run>4~2.6+focus | #engine:.5 ; #clock
.@You're cu you F crash | you:shock | #tick
.@platform#2 ins n80 p2 d1.6 crash | you:at>-1/.3/90 | big:80~yellow ; #thud
2 cam run | you:run>3.6~3+focus | !q ; #right@+.4
.@Fifty-six cu you | you:grin+pinch | #right
.@quarter cam run d.92 | you:run>5.4~2 | !q ; #whoosh
.@Point mcu you | you:proud+pointup | #right
3 ms you | you:at>p31+stand+think+count | pop:Platform 31~yellow~400~110 ; #scratch
.@stopped cu you push | you:sweat+count | #clock
4 mcu you crash shake | you:at>9.55/-1.0/0+shock+flail | !train ; !close ; #thud
.@tie#2 ins tie p2 d1.5 | you:cry+reach2 | !leave ; bub:tie~You're hired! ; #ding
.@You wide | you:sad+droop | #train ; #wah
5 cam run crash | you:at>-1/.3/90+stand+focus+fist | vhs^.5 ; #rewind ; !again
.@run cam run push | you:run>5~1.4+evil | stk:oa~700 ; #type
6 cam run | you:at>5/.3/90+run>11~1.5+grin | !q ; #right ; pop:31~yellow~790~800
.@Fifty cam run d.95 y6 | - | !q ; #right ; pop:50~yellow~790~800
.@Seventy cam run y-5 | you:at>14/.3/90+run>17~1.0+laugh | !q ; #right ; pop:74~yellow~790~800
.@Eighty ins n80 p2 d1.5 crash | you:at>19.6/.3/90+stand+star+cheer | pop:80~green~430~260 ; #cheer
.@You two you,cond | you:happy+cheer, cond:happy+salute | !table ; #lift
7 cu cond push | cond:smile+giveL | #click@tickets
.@You're two you,cond y12 | you:laugh+dance, cond:proud+thumbs | #horn
8 cam run | you:run>21.5~2+laugh | lines ; #engine
`,
};
D2.B06 = {
  mood: 'hell', look: { exp: 1.18, key: [1.5, 1.05, .85], sky: [.54, .40, .52], ground: [.46, .27, .26] }, title: 'FINAL BOSS:\n*THE SUPERDAY*', hook: 'strip', ho: { bg: '#e0383e', c: '#fff' }, end: { mode: 'prob', who: 'you', arm: 'cheer' }, music: 'chip*1.1', foot: false, vfx: { boss: 'boss' }, capO: {},
  cast: { you: ['s3 h:spiky/brown t:tee/sky l:shorts/navy f:red', -.75, .9, 140, { to: 'boss' }], boss: ['s7 h:slick/black t:suit/white/black/red l:white f:black w:1.35 b:2.05 beard:black g:shades cape:red', .35, -2.1, 0, { to: 'you', arm: 'hips' }] },
  set(s) {
    s.add(PR.floor(16, 12, '#3a1a24')); PR.tilesOn(s.scene, 9, 9, { s: .9, two: 1, c: '#56242e' }, -.5); for (let i = 0; i < 6; i++) { const x = (i % 2 ? 1 : -1) * 2.7, z = .4 - Math.floor(i / 2) * 1.9; s.add(R(.7, 5.2, .7, '#4a2230', x, 0, z, .05), R(.9, .3, .9, '#6b3040', x, 0, z, .05)); const f = PR.flame(.5).at(x * .86, 2.1, z + .45); f.t = i; s.add(C(.16, .05, .14, '#2b2b33', x * .86, 1.98, z + .45, 8), f); (s.fl ||= []).push(f); } s.add(B(5.2, 4.5, .3, '#2b1018', 0, 0, -4.2), sign('SUPERDAY', 3.4, .75, { bg: '#2b1018', c: '#ff5a3a', font: 'Creep', glow: 1, d: 0 }, 0, 4.15, -4.0)); const lava = N(5, i => C(.35 + .1 * (i % 3), .4, .02, '#ff7a2a!', -3.4 + i * 1.7, .005, 2.4 + (i % 2) * .5, 9)); s.add(lava);
    const spoon = s.prop('spoon', G(C(.012, .015, .36, '#d9dde6', 0, 0, 0, 6), S(.055, '#d9dde6', 0, .4, 0, 1).sc(1, 1.35, .4)), [0, 0, .04, 1.2, 0, 0]); spoon.at(0, -5, 0); const sword = s.prop('sword', G(B(.09, .85, .025, '#9fd8ff!', 0, .16, 0), B(.3, .05, .07, '#d9a92f', 0, .1, 0), C(.025, .025, .14, '#5b3522', 0, -.05, 0, 6), sign('PROBABILITY', .7, .08, { d: 0, bg: '#2f5bff', c: '#fff', font: 'InterX' }, 0, .58, .02).rz(PI / 2)), [0, 0, .04, 1.1, 0, 0]); sword.at(0, -5, 0); const shield = s.prop('shield', G(poly([[-.3, .32], [.3, .32], [.3, -.05], [0, -.4], [-.3, -.05]], .06, '#2f5bff'), PR.dbell(.34).at(0, .05, .06), sign('MATHS', .44, .13, { d: 0, bg: '#ffd23f', font: 'InterX' }, 0, -.16, .05)), [0, 0, .12, 0, 0, 0, 1]); shield.at(0, -5, 0); const di = [PR.die(.62), PR.die(.62)]; s.add(di); s.prop('dice', G()); const gob = N(3, i => { const g = G(S(.2, ['#4be08a', '#ffd23f', '#6fa0ff'][i], 0, .18, 0, 1), S(.035, '#111', -.07, .24, .17, 0), S(.035, '#111', .07, .24, .17, 0)).at(-.1 + i * .55, 0, 1.0 - i * .3); s.add(g); return g; }); const sl = G(T(1.1, .05, '#ffffff!', 0, 0, 0, 20, {}, PI * .8)); s.add(sl); const sm = PR.puff(20, 1.2, '#ffb04a', { sc: .14, up: 1.4, op: .9, seed: 'bm' }).at(.35, 1.4, -1.6); s.add(sm); s.cams.wide = { eye: [-.2, 1.5, 6.6], look: [-.05, 1.85, -.6], fov: 48 }; s.floorY = 0;
    return (t, c) => { s.fl.forEach(f => f.flick(t + f.t)); lava.forEach((l, i) => l.scale.setScalar(1 + .06 * sin(t * 3 + i))); di.forEach((d, i) => { const q = c.cue('dice'); d.visible = q >= 0 && !c.on('grind'); if (c.on('hit')) d.visible = false; const k = cl(q / .8); d.position.set(-.55 + i * 1.0, .31 + 2.6 * (1 - k) + .5 * abs(sin(k * PI * 2)) * (1 - k), .1 - .4 * i); if (k < 1) d.rotation.set(q * 11 + i, q * 9, 0); else d.rotation.set(...(i ? [PI / 2, 0, .4] : [0, .5, -PI / 2])); }); gob.forEach((g, i) => { const h = c.cue('g' + (i + 1)); g.visible = c.on('grind') && !(h > .25) && !c.on('final'); g.position.y = .08 * abs(sin(t * 6 + i)); if (h > 0) { g.scale.set(1 + h * 3, Math.max(.05, 1 - h * 4), 1 + h * 3); } }); const h = c.cue('hit'); sl.visible = h >= 0 && h < .3; sl.position.set(.2, 1.7, -1.2); sl.rotation.z = 2.2 - h * 10; sl.scale.setScalar(1 + h * 2); sm.run(h, true); sm.visible = h >= 0 && h < 1.2; };
  },
  hud(g, t, c, S) { const f = c.show; const en = t >= f.tEnd; if (en || t < 2.4) return; const hp = c.on('hit') ? Math.max(0, 1 - c.cue('hit') * 3) : 1; if ((!c.on('grind') || c.on('final')) && !f.fx.some(q => /^(q|box|list)$/.test(q.n) && t >= q.t && t < q.e)) { rr(g, 110, 235, 860, 54, 12); g.fillStyle = '#1b1626'; g.fill(); rr(g, 120, 245, Math.max(8, 840 * hp), 34, 8); g.fillStyle = '#e0383e'; g.fill(); U.txt(g, 'THE SUPERDAY  LV 99', 540, 205, 34, '#fff', { font: 'Pixel', o: .3 }); } const my = c.on('died') && !c.on('grind') ? 0 : c.on('grind') ? cl(.3 + c.cue('grind') * .14) : .25; U.txt(g, 'YOU', 118, 1505, 30, '#fff', { font: 'Pixel', o: .3, al: 'left' }); rr(g, 230, 1488, 360, 34, 8); g.fillStyle = '#1b1626'; g.fill(); rr(g, 236, 1494, Math.max(4, 348 * my), 22, 5); g.fillStyle = my < .35 ? '#ff5a5a' : '#4be08a'; g.fill(); },
  shots: `
1 wide push | you:shock, boss:evil+hips | #boom ; #rumble
.@Level low boss crash | boss:rage+hips | #thunder
.@Superday wide | you:scared+tremble, boss:laugh+cheer | #sting
2 cu boss push | boss:evil+talk | pop:5 interviews · 0 breaks~red~330~90
3 mcu you | you:worry+pocket | box:INVENTORY~yellow~330 ; #over:.5
.@CV cu you | you:sus+hold=spoon+show | list:1 × CV~1 × SPOON ; #coin ; #coin@spoon
4 low boss crash | boss:rage+throwit | !dice ; #thud@+.7
.@Chance mcu boss y14 push | boss:evil+cross | q:Two dice. Chance the total is *at least 10*?~250
5 xcu you | you:nerv+show+hold=spoon | #squeak
6 wide crash shake | you:faint+ko+drop, boss:laugh+hips | !died ; flash:red ; #punch ; #over ; pop:YOU DIED~red~560~190
.@Continue top you | you:ko | pop:CONTINUE?~white~560~130 ; #beep
7 ms you | you:stand+focus+hold=sword+swing, boss:at>.35/-14 | !grind ; #level ; vhs^.35
.@Mental mcu you | you:evil+holdL=shield+hold=sword+swing | !g1 ; box:+ SHIELD: mental maths~white~330 ; #hit ; #level@shield
.@Probability mcu you L | you:evil+swing | !g2 ; box:+ SWORD: probability~white~330 ; #hit ; #level@sword
.@Mock ms you | you:laugh+swing | !g3 ; box:+ HEALTH: mock interviews~white~330 ; #hit ; #level@health
8 low boss crash | boss:at>.35/-2.1/0+sus+hips | !final ; #boom
9 cu you push | you:smug+hold=sword+hold | pop:1/6~green~400~240 ; #right
10 wide crash quake | you:rage+swing+lunge, boss:ko+faint | !hit ; flash:white ; #hit ; #boom ; pop:CRITICAL~yellow~560~170
11 mcu you push | you:grin+hold=sword+reachup | conf ; #fanfare
`,
};
D2.B07 = {
  mood: 'sea', title: 'THE *GOLDMAN*\nTHAT GOT AWAY', end: { mode: 'hire', who: 'kid,g', arm: ['cheer', 'clap'] }, music: 'sea', stk: { q: 'Why Goldman Sachs?', top: '#e3a12e', skin: '#eebf9b', hair: '#c4602c' },
  cast: { g: ['s2 h:ring/white t:turtle/navy l:olive hat:bucket/yellow bigbeard:white wr f:brown', -.8, 0, 30, { base: 'sit', seat: .32, y: .22, to: 'kid' }], kid: ['s8 h:mop/ginger t:puffer/orange l:royal b:.66 big:1.25', .85, .1, -30, { base: 'sit', seat: .3, y: .3, to: 'g' }] },
  set(s) {
    s.floorY = .1; const wv = N(9, i => { const w = B(40, .5, 2.4, ['#2f7fb0', '#3a8fc0', '#2a74a4'][i % 3], 0, -.55, -9 + i * 2.1); s.add(w); return w; }); s.add(PR.cloud(-3, 6.4, -14, 1.5), PR.cloud(4, 7.5, -16, 1.8), D(1.1, '#fff3c4!', 3.6, 7.6, -20, 24, { nofog: 1 }), ...N(4, i => wedge(3 + i, 1.4 + (i % 2), 3, '#6f9a86', -14 + i * 9, -.3, -18)));
    const bt = s.prop('boat', G(...[-1, 1].flatMap(q => [poly([[-2.0, .62], [2.15, .72], [1.55, -.1], [-1.65, -.1]], .07, '#c8202f', 0, 0, q * .72), poly([[-2.04, .72], [2.22, .82], [2.15, .68], [-1.98, .6]], .12, '#f4f1ec', 0, 0, q * .72)]), poly([[-2.0, .62], [-1.86, .62], [-1.55, -.1], [-1.7, -.1]], 1.44, '#a81c28'), poly([[2.0, .72], [2.15, .72], [1.55, -.1], [1.42, -.1]], 1.44, '#a81c28'), B(3.1, .06, 1.44, '#7a5230', -.05, -.1, 0), B(3.3, .06, 1.2, '#a9743f', 0, .2, 0), B(.4, .28, 1.2, '#8a5a34', -.8, .22, -.05), B(.4, .28, 1.2, '#8a5a34', .9, .22, 0), C(.03, .03, 1.5, '#8a5a34', 1.75, .5, -.4), PR.sign_ || sign("NAN'S YACHT", 1.0, .2, { d: 0, bg: '#c8202f', c: '#fff', font: 'Hand' }, -.6, .32, .77))); s.add(bt);
    const rodd = s.prop('rodd', G(rod([0, -.15, 0], [0, 1.35, .7], .016, '#8a5a34'), C(.04, .04, .05, '#333', .04, .05, .03, 8).rz(PI / 2)), [0, .02, .02, .5, 0, 0]); rodd.at(0, -6, 0); const line = rod([0, 0, 0], [0, 1, 0], .006, '#ffffff'); s.add(line); const fs_ = s.prop('fish', G(PR.fish({ L: 1.7, c: '#4f8fc0' }), sign('GOLDMAN SACHS', 1.15, .24, { d: .02, bg: '#1b2a4a', c: '#f2d9a0', font: 'Serif' }, .02, .02, .47), R(.34, .26, .1, '#f6e7c4', .8, .02, 0, .03))); const net = s.prop('net', G(C(.02, .02, 1.1, '#8a5a34', 0, -1.1, 0, 5), T(.26, .02, '#c9ccd4', 0, 0, 0, 14).rx(PI / 2), C(.25, .06, .32, '#ffffff@.4', 0, -.32, 0, 10))); const spl = PR.puff(26, .9, '#dff3ff', { sc: .1, up: 1.4, op: .9, seed: 'spl', sp: 1.2 }); s.add(spl); const gl = N(3, i => { const g = G(...[-1, 1].map(q => poly([[0, 0], [q * .22, .1], [q * .4, 0]], .02, '#ffffff'))); g.i = i; s.add(g); return g; }); const ph = s.prop('ph', PR.phone('hire', 0, 0, 0, { h: .3, o: { q: 'Why Goldman?' } }), [0, -.06, .05, 0, 0, 0, 1]); ph.at(0, -6, 0); s.cams.wide = { eye: [.1, 1.7, 7], look: [.1, 1.15, 0], fov: 40 };
    return (t, c) => { wv.forEach((w, i) => { w.position.y = -.55 + .1 * sin(t * 1.4 + i * 1.3); w.position.x = .3 * sin(t * .7 + i); }); const r = .035 * sin(t * 1.5) + (c.on('tug') && !c.on('gone') ? .05 * sin(t * 13) : 0); bt.rotation.z = r; bt.position.y = .06 * sin(t * 1.3); for (const p of Object.values(s.P)) p.root.position.y += .06 * sin(t * 1.3) + r * p.root.position.x; gl.forEach(g => { const a = t * .4 + g.i * 2; g.position.set(cos(a) * 2.6, 3.4 + .3 * sin(a * 2), -3 + sin(a)); g.children.forEach((m, i) => m.rotation.z = (i ? 1 : -1) * .5 * sin(t * 9 + g.i)); }); const win = c.on('win'); const j = win ? c.cue('win') : c.cue('jump'); fs_.visible = j >= 0 && (win || j < 1.3); const k = win ? cl(j / .9) : j / 1.2; if (win) { fs_.position.set(lerp(2.6, .15, eo(k)), -.6 + 3.1 * sin(k * PI * .82), lerp(.6, .9, k)); fs_.rotation.z = lerp(1.2, -.1, k) + .05 * sin(t * 20); } else { fs_.position.set(2.0 + .5 * k, -.7 + 3.0 * sin(k * PI), .5); fs_.rotation.z = 1.1 - 2.4 * k; } fs_.children[0].tail.rotation.y = .5 * sin(t * 18); spl.position.set(win ? .6 : 2.1, 0, .5); spl.run(j, true); spl.visible = j >= 0 && j < 1.2; const h = rodd.held ? rodd : null; line.visible = !!h && !c.on('gone') || win; if (line.visible) { const tip = new THREE.Vector3(0, 1.35, .7); rodd.updateMatrixWorld(true); tip.applyMatrix4(rodd.matrixWorld); setRod(line, tip.toArray(), fs_.visible ? [fs_.position.x + .5, fs_.position.y, fs_.position.z] : [tip.x + 1.4, -.2, tip.z + .6]); } net.position.set(1.25, 1.2 + .1 * sin(t * 5), 1.0); net.visible = c.on('net'); };
  }, hold0: { g: 'rodd' },
  shots: `
1 wide push | g:sad+hold, kid:wow | #gull ; tag:g~GRANDAD^1.5
.@this cu g | g:proud+plank | pop:THIS big~yellow~400~150 ; #boing
2 cu kid push | kid:wow+look>g | #gull
3 mcu g push | g:grin+pull | pop:Bait: one CV~white~380~110 ; #whoosh
.@Lovely wide | g:laugh+pull, kid:wow+cheer | !tug ; !jump@bite ; #splash@bite
.@Fought cu g | g:focus+pull | #riser
.@Why xcu g | g:shock+hold | q:"Why *Goldman*?"~230 ; #boom
4 cu g push | g:sweat+scratch | bub:g~Good culture. ; #squeak
5 wide crash | g:shock+reach2, kid:shock+gasp2 | !gone ; !jump ; #splash ; #slide
6 cu kid crash | kid:sus+hips | #tick
7 mcu g | g:sus+shrug | #scratch
.@lost cu g push | g:cry+droop | #wah
8 mcu kid push | kid:focus+phone2+hold=ph | stk:hire~900@Mock ; #level
.@month cu kid | kid:evil+rub+drop | pop:30 nights~yellow~400~150 ; #count
9 mcu kid crash | kid:grin+hold=rodd+pull, g:drop+wow | !win@+.3 ; #splash@+.3 ; !net@net
.@net wide | kid:laugh+cheer, g:star+cheer | conf ; #cheer ; #fanfare
`,
};
D2.B08 = {
  mood: 'night', title: 'ONE PENALTY FROM\n*THE OFFER*', end: { mode: 'hire', who: 'you', arm: 'cheer', extra: s => S(.16, '#ffffff', -.1, .16, .7, 1).in(s) }, music: 'stadium', stk: { q: 'Tell me about a time you failed.', top: '#c8202f', skin: '#a86f4a' }, vfx: { c: 'radio', d: 'radio' }, look: { key: [1.2, 1.2, 1.25], sky: [.42, .46, .66] },
  cast: { you: ['s5 h:curly/black t:kit/red/white/9 l:shorts/white f:black', -.1, 2.0, 180, { to: 'kp' }], kp: ['s1 h:slick/grey t:suit/char/white/royal l:char glove:lime wr', 0, -2.4, 0, { to: 'you', arm: 'plank', base: 'wide' }], c: ['s1 h:quiff/ginger t:suit/forest/white/yellow l:char headset', 8, 0, 14, { base: 'sit', seat: .5, to: 'd', arm: 'desk' }], d: ['s7 h:buzz/grey t:suit/wine/white/grey l:char headset wr', 9.1, 0, -14, { base: 'sit', seat: .5, to: 'c', arm: 'desk' }] },
  set(s) {
    const L = []; for (let i = 0; i < 12; i++) L.push([12, .02, .95, i % 2 ? '#3f9a4a' : '#4aa956', 0, -.01, 4 - i * .95]); L.push([4.4, .024, .06, '#fff', 0, 0, -2.9], [6, .024, .06, '#fff', 0, 0, .2], [.06, .024, 3.1, '#fff', -3, 0, -1.35], [.06, .024, 3.1, '#fff', 3, 0, -1.35]); s.add(PR.floor(30, 16, '#3f8f48').at(0, -.05, 0), bake(L), C(.1, .1, .025, '#fff', 0, 0, 1.1, 12)); s.add(C(.06, .06, 2.3, '#fff', -2, 0, -2.9, 8), C(.06, .06, 2.3, '#fff', 2, 0, -2.9, 8), rod([-2, 2.3, -2.9], [2, 2.3, -2.9], .06, '#fff', 8), ...N(13, i => rod([-2 + i / 3, 0, -3.8], [-2 + i / 3, 2.3, -2.9], .008, '#dfe6ee', 4)), ...N(7, i => rod([-2, i * .38, -3.8 + i * .15], [2, i * .38, -3.8 + i * .15], .008, '#dfe6ee', 4)));
    const r = rng(8), cr = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 26; i++) cr.push([.26, .34, .2, ['#c8202f', '#f4f1ec', '#c8202f', '#e3a12e'][Math.floor(r() * 4)], -6.4 + i * .5 + r() * .1, 1.0 + j * .5, -5.6 - j * .55], [.2, .2, .18, ['#e9b896', '#a86f4a', '#6b3d28', '#f0cbb0'][Math.floor(r() * 4)], -6.4 + i * .5, 1.36 + j * .5, -5.6 - j * .55]); const cw = bake(cr); s.add(cw, B(14, 4.6, .3, '#2a3355', 0, 0, -9.6), B(14, .9, .2, '#1b2340', 0, 0, -5.2), sign('SIMPLYTK    1V1    MENTAL MATHS    PUZZLES', 13, .6, { bg: '#2f5bff', c: '#fff', font: 'Bricolage', glow: 1 }, 0, .45, -5.05)); for (const x of [-5, 5]) s.add(C(.1, .14, 7, '#8a8d96', x, 0, -6.5, 6), B(1.4, .8, .15, '#d9dde6', x, 7, -6.5), ...N(6, i => S(.14, '#ffffff!', x - .45 + (i % 3) * .45, 7.2 + Math.floor(i / 3) * .4, -6.38, 0)));
    const ball = s.prop('ball', G(S(.13, '#ffffff', 0, 0, 0, 1), ...N(6, i => S(.045, '#1b1626', cos(i * 2.4) * .1, (i / 3 - .85) * .1, sin(i * 2.4) * .1, 0)))); const lanB = G(T(.2, .02, '#2a54e8', 0, 0, 0, 14), B(.2, .26, .015, '#fff', 0, -.48, 0)); s.add(lanB); const trS = s.prop('scr', PR.monitor((g, w, h, q) => { g.fillStyle = '#4aa956'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.fillRect(w * .2, h * .2, w * .6, h * .03); g.fillRect(w * .2, h * .2, w * .02, h * .5); g.fillRect(w * .78, h * .2, w * .02, h * .5); block(g, 'REPLAY', w * .05, h * .8, w * .4, h * .14, { font: 'InterX', c: '#fff' }); }, 8.55, .74, .85, PI, { w: .8, h: .4, dyn: 0 })); s.add(PR.wall(5, 5, '#223056', 8.55, -1.4), PR.floor(6, 5, '#1b2340').at(8.55, .01, 0), PR.table(2.4, .7, .74, '#24346b', { x: 8.55, z: .7 }), sign('OFFER DAY LIVE', 2.2, .5, { bg: '#c8202f', c: '#fff', font: 'Anton' }, 8.55, 2.9, -1.3), ...[8.1, 9.0].map(x => G(C(.01, .01, .28, '#333', x, .74, .5, 5), S(.05, '#23232c', x, 1.05, .5, 1)))); s.cams.wide = { eye: [1.3, 1.9, 8.0], look: [0, 1.25, -.4], fov: 38 }; s.cam('box', [8.55, 1.7, 5.6], [8.55, 1.4, 0], 34); s.cam('goal', [-1.9, 1.0, .6], [.4, 1.2, -2.9], 52);
    return (t, c) => { cw.position.y = c.on('roar') ? .12 * abs(sin(t * 9)) : .02 * sin(t * 3); const w = c.on('good'); const q = w ? c.cue('good') : c.cue('kick'); if (q < 0) ball.position.set(0, .13, 1.1); else if (w) { const k = cl(q / .5); ball.position.set(lerp(0, 1.65, k), .13 + 1.85 * eo(k) - (q > .5 ? Math.min(1.8, 4 * (q - .5) ** 2) : 0), lerp(1.1, -3.4, k)); } else { const k = cl(q / .45); if (k < 1) ball.position.set(lerp(0, -1.98, k), .13 + .9 * k, lerp(1.1, -2.85, k)); else { const b = q - .45; ball.position.set(-1.98 - 1.2 * b, Math.max(.13, 1.03 + 1.4 * b - 5 * b * b), -2.85 + 4 * b); } } ball.rotation.set(-q * 14, 0, 0); lanB.visible = w && q > .3; lanB.position.copy(ball.position); lanB.position.y -= .2; };
  },
  shots: `
1 cam box push | c:laugh+cheer+stand, d:grin+clap | !roar ; #cheer
.@One wide push | you:focus+hips, kp:sus+plank | #heart ; #whistle
2 cu kp push | kp:evil+rub | #heart
.@Tell mcu kp | kp:evil+plank | q:"Tell me about a time you *failed*."~250
3 cu you y0 crash | you:proud+pointup+turn>150 | #squeak
4 cam goal crash | you:run>0/1.2~.35, kp:grin+cross | !kick ; #punch ; #clack@+.45 ; #boo
.@You cam box | c:rage+flail, d:cringe+facepalm | #crash
5 cu d push | d:flat+shrug | #badum
6 cam box | c:focus+pointcam | vhs^.6 ; #rewind
.@after ms you | you:at>-.1/2.0/180+stand+focus+fist | stk:hire~900
7 cu you push | you:neutral+talk1+turn>150 | box:The mistake~white~330 ; #tick
.@Here's cu you y10 | you:smile+pointup | box:The fix~green~330 ; #ding
8 cam goal crash | you:run>0/1.2~.35+laugh, kp:shock+dive | !good ; #punch ; !roar ; #cheer@+.4
.@It's cam box | c:laugh+cheer+stand, d:laugh+cheer+stand | #cheer ; conf
.@With wide | you:star+cheer+jump, kp:cry+facepalm | conf ; #fanfare
9 mcu you push | you:proud+hips+turn>10 | #whistle
`,
};
export default D2;
