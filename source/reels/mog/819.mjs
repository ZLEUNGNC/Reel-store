// 819 MIT vs Imperial: the piano. Baker House (MIT's wavy brick dorm by the Charles), autumn, a taped-off drop zone and a piano on the roof
import { B, R, C, S, T, Q, D, G, bake, rod, poly, texq, sign, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU, rr, block } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const RH = 11.4;   // the roof: six storeys of 1.9
// the piano: an upright, keys towards the camera, origin at the bottom middle
const piano = () => { const bk = '#17151d', hi = '#34303f', br = '#d9a92f'; return G(R(1.5, 1.05, .55, bk, 0, .16, -.05, .03), B(1.6, .07, .66, hi, 0, 1.2, -.05), B(1.5, .1, .36, bk, 0, .64, .34), B(1.4, .03, .2, '#f4f1ea', 0, .745, .39), ...N(20, i => i % 7 === 2 || i % 7 === 6 ? null : B(.028, .025, .11, '#111111', -.665 + i * .07, .775, .35)),
  B(1.2, .26, .02, hi, 0, .87, .235), sign('STEINWAY?', .5, .09, { bg: bk, c: br, font: 'Serif', d: 0 }, 0, 1.12, .24), ...[-.7, .7].map(x => B(.09, .64, .09, bk, x, 0, .45)), ...[-.68, .68].map(x => B(.13, .17, .55, bk, x, 0, -.05)), ...[-.1, 0, .1].map(x => B(.035, .02, .12, br, x, .14, .27))); };
// what is left of it
const wreck = () => { const bk = '#17151d', r = rng(819); return G(R(1.25, .09, .7, bk, -.15, .1, -.2, .02).rz(.22).ry(.4), R(.9, .75, .08, bk, .25, .05, -.5, .02).rz(-.5).rx(-.35), R(.7, .08, .5, '#34303f', -.55, .12, .25, .02).rz(-.3).ry(-.7), B(.09, .7, .09, bk, -.7, .1, -.2).rz(.7), B(.09, .6, .09, bk, .55, .1, .2).rz(-.9),
  ...N(46, i => B(.03, .025, .17, i % 3 ? '#f4f1ea' : '#111111', (r() - .5) * 2.1, .06 + r() * .1, (r() - .5) * 1.5, {}).ry(r() * 6).rz((r() - .5) * .6)), ...N(9, i => rod([(r() - .5) * .8, .1, (r() - .5) * .5], [(r() - .5) * 1.5, .4 + r() * .7, (r() - .5) * 1.0], .006, '#d9a92f', 4)), ...N(14, i => B(.06 + r() * .22, .03, .05, i % 2 ? bk : '#8a5a36', (r() - .5) * 2.3, .05, (r() - .5) * 1.7).ry(r() * 6).rz(r() - .5))); };
const crater = () => { const r = rng(91); return G(D(1.05, '#4a3f38', 0, .022, 0, 26).rx(-PI / 2), D(.68, '#2c2522', 0, .03, 0, 22).rx(-PI / 2), ...N(20, i => { const a = i / 20 * TAU; return B(.3, .06, .2, i % 2 ? '#b7a993' : '#9c8e7a', cos(a) * 1.08, .02, sin(a) * 1.0).ry(-a + PI / 2).rz((r() - .5) * .7).rx((r() - .5) * .7); }), ...N(9, i => { const a = i / 9 * TAU + .3; return rod([cos(a) * 1.1, .03, sin(a) * 1.05], [cos(a + .12) * (1.5 + r() * .5), .03, sin(a + .12) * (1.3 + r() * .4)], .014, '#3a302a', 4); })); };
// Baker House: the wavy brick front, six storeys, white window frames
const facade = () => { const L = []; const r = rng(1949); const Z = x => -2.55 + .95 * sin(x * .62 - 1.55) * (abs(x) > 1.3 ? 1 : .0) - (abs(x) <= 1.3 ? .0 : 0);
  const zz = x => abs(x) < 1.4 ? -2.45 : -2.45 - 1.5 * sin((abs(x) - 1.4) * .75) ** 2;
  for (let i = -18; i <= 18; i++) { const x = i * .62, z = zz(x), a = -Math.atan2(zz(x + .1) - zz(x - .1), .2); const c = ['#a8503a', '#9c4935', '#b25a41'][Math.floor(r() * 3)];
    L.push([.68, RH, .5, c, x, 0, z, a]); L.push([.68, .14, .62, '#d9d2c3', x, RH, z, a]);
    for (let f = 0; f < 6; f++) { if (i % 2 === 0) { L.push([.66, .9, .06, '#e9e4d8', x, .55 + f * 1.9, z + .26, a]); L.push([.58, .78, .06, r() < .2 ? '#f0d9a0' : '#4c6077', x, .61 + f * 1.9, z + .285, a]); L.push([.04, .8, .02, '#e9e4d8', x, .6 + f * 1.9, z + .32, a]); } else L.push([.5, .05, .02, shade(c, .82), x + (r() - .5) * .2, .3 + f * 1.9 + r(), z + .27, a]); } }
  return bake(L, { cast: false }); };
const tree = () => { const bark = '#6b4a32', r = rng(7); return G(C(.17, .27, 2.0, bark, 0, 0, 0, 9), rod([0, 1.7, 0], [-.3, 3.5, -.3], .11, bark), rod([0, 1.75, 0], [.95, 1.94, .15], .09, bark), rod([0, 1.4, 0], [-.9, 2.5, -.2], .08, bark), rod([-.2, 2.9, -.2], [.55, 3.6, -.3], .06, bark),
  ...N(20, i => S(.36 + r() * .22, ['#d9822b', '#c4562c', '#e3a12e', '#b84a26'][i % 4], -.45 + (r() - .5) * 2.0, 3.55 + (r() - .5) * 1.0, -.55 + (r() - .5) * .7, 1)), ...N(26, i => B(.09, .012, .07, ['#d9822b', '#e3a12e', '#b84a26'][i % 3], (r() - .5) * 2.4, .02, (r() - .5) * 1.6).ry(r() * 6))); };
const post = (x, z) => G(C(.03, .03, .8, '#c9ccd4', 0, 0, 0, 8), C(.13, .15, .05, '#3a3f52', 0, 0, 0, 10), S(.045, '#e0383e', 0, .82, 0, 1)).at(x, 0, z);
const tape = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), n = Math.round(L / .22); return G(...N(n, i => B(L / n + .005, .075, .012, i % 2 ? '#1b1626' : '#ffd23f', a[0] + dx * (i + .5) / n, .68, a[1] + dz * (i + .5) / n).ry(-Math.atan2(dz, dx)))); };
const bus = c => G(R(1.9, 1.55, 1.0, '#f4f1ec', 0, .32, -.2, .14), B(1.92, .28, 1.02, c, 0, .55, -.2), Q(1.6, .62, '#3d5874', 0, 1.35, .312), B(.04, .66, .02, '#c9ccd4', 0, 1.03, .315), sign('SORRY', 1.2, .25, { bg: '#0c0c10', c: '#ffb400', font: 'Mono' }, 0, 1.86, .33),
  ...[-.7, .7].map(x => S(.09, '#ffe9a8!', x, .66, .32, 1)), ...[-.62, .62].map(x => C(.27, .27, .2, '#1e1e26', 0, 0, 0, 14).rz(PI / 2).at(x + .1, .27, .1)));
const hazard = (g, x, y, w, h) => { g.save(); rr(g, x, y, w, h, 18); g.clip(); g.fillStyle = '#ffd23f'; g.fillRect(x, y, w, h); g.fillStyle = '#14121b'; for (let i = -4; i < w / 60 + 4; i++) { g.beginPath(); g.moveTo(x + i * 60, y); g.lineTo(x + i * 60 + 30, y); g.lineTo(x + i * 60 + 30 - h, y + h); g.lineTo(x + i * 60 - h, y + h); g.fill(); } g.restore(); };

export default { '819': {
  mood: 'day', title: "DON'T\nMOVE", hook: false, apron: false, gap: { 15: 3.8 }, music: 'western*1.05',
  end: { mode: 'oa', who: 'harv,ryd', arm: ['sip', 'facepalm'], x: ['smug', 'sad'] }, site: { who: 'harv', scr: 'climb', x: 'smug+present' },
  look: { key: [1.34, 1.14, .9], sky: [.50, .56, .74], bgt: [.36, .60, .92], bgb: [.86, .93, 1] },
  cast: {
    ryd: ['s2 h:quiff/blond t:tee/red l:navy f:white', -.55, .2, 24, { to: 'harv' }],
    harv: ['s4 h:side/black t:sweater/navy l:tan f:brown g', .55, .25, -24, { to: 'ryd', x: 'flat' }],
    ref: ['s3 h:buzz/black t:stripe/white/black l:black f:black mo:black', 3.0, .5, -62, { to: 'ryd' }],
    st: ['s5 h:pony/brown t:vest/yellow/white l:char f:black hat:cap/orange', -1.3, .45, 62, { to: 'cam', base: 'kneel' }],
    w: ['s1 h:mop/ginger t:hoodie/forest l:navy f:white', 60, .6, 4, { to: 'cam' }],
  },
  set(s) {
    const r = rng(8190);
    // the yard: paving squares, lawn at both sides, autumn leaves
    s.add(B(44, .1, 24, '#b4a690', 0, -.1, 6), bake(N(238, i => { const x = -5.1 + (i % 17) * .62, z = -1.9 + Math.floor(i / 17) * .62; return [.59, .012, .59, ['#c3b59d', '#b9ab93', '#ad9f89'][Math.floor(r() * 3)], x, 0, z]; }), { cast: false }), B(9, .02, 14, '#7da04c', -10, 0, 3), B(9, .02, 14, '#7da04c', 10, 0, 3),
      bake(N(130, i => [.08, .012, .06, ['#d9822b', '#e3a12e', '#b84a26'][i % 3], (r() - .5) * 13, .014, -1.6 + r() * 11, r() * 6]), { cast: false }), facade());
    s.add(sign('BAKER HOUSE · MIT', 2.0, .28, { bg: '#e9e4d8', c: '#5a2418', font: 'Serif' }, 2.3, 2.35, -1.95));
    s.add(tree().at(-2.55, 0, -.2), PR.tree(-6.6, .5, { h: 3.0, c: '#c4562c' }), PR.tree(6.4, -.8, { h: 3.4, c: '#d9822b' }), PR.bench(4.6, -1.0, { ry: -.5 }));
    // the tape all round the drop zone, and everyone behind it
    s.add(post(-3.6, -1.6), post(-3.6, 1.9), post(2.5, -1.6), post(2.5, 1.9), tape([-3.6, -1.6], [-3.6, 1.9]), tape([2.5, -1.6], [2.5, 1.9]));
    const front = tape([-3.6, 1.9], [2.5, 1.9]); s.add(front);   // taken out of the low shots, where it would cross a face
    s.add(G(B(.05, .9, .05, '#3a3f52', 0, 0, 0), sign('STAND CLEAR', 1.05, .3, { bg: '#e0383e', c: '#ffffff', font: 'Anton' }, 0, 1.05, .03)).at(-3.0, 0, 2.3).ry(.2));
    [['s2 h:bob/black t:puffer/wine l:char', -4.2, -.7, 70], ['s6 h:crop/black t:hoodie/orange l:navy', -4.3, .4, 85], ['s1 h:bun/ginger t:sweater/teal l:black', -4.15, 1.4, 105], ['s4 h:afro/black t:tee/yellow l:navy', 3.6, -.9, -68], ['s7 h:long/black t:hoodie/lilac l:char', 3.75, 1.45, -100], ['s3 h:curly/brown t:puffer/sky l:navy', 4.5, .2, -80], ['s5 h:flat/black t:sweater/green l:grey', -5.0, .1, 80]].forEach(([sp, x, z, y]) => s.extra(sp, x, z, y, { act: 'idle' }));
    // everybody else is walked out of the taped zone before the drop, and waits just outside it
    const out = [['s2 h:crop/black t:puffer/aqua l:navy', -1.3, -.5, -4.15, -.2], ['s6 h:pony/blond t:hoodie/pink l:black', .4, .3, 3.15, .5], ['s4 h:short/brown t:tee/yellow l:navy', -.3, -1.1, -4.2, -1.1], ['s1 h:mop/black t:sweater/red l:grey', 1.1, -.8, 3.2, -.9], ['s7 h:bun/black t:hoodie/lilac l:char', -.7, .8, -4.1, 1.2]].map(([sp, x, z, x1, z1]) => { const b = s.extra(sp.replace('short', 'crop'), x, z, 0, { act: 'idle' }); b.visible = false; return { b, x, z, x1, z1 }; });
    // the roof: a plank out over the edge, the piano on it, and two students behind it
    s.add(B(.9, .09, 2.3, '#a9825a', 0, RH + .06, -1.45), ...[-.72, .72].map(x => G(C(.02, .02, .5, '#3a3f52'), rod([0, .48, -.6], [0, .48, .6], .02, '#3a3f52')).at(x * 2.4, RH + .12, -2.3)));
    const pusher = [-.45, .45].map((x, i) => { const b = s.extra(i ? 's5 h:curly/black t:puffer/yellow l:navy' : 's2 h:mop/brown t:puffer/orange l:char', x, -2.25, 0, { y: RH + .14, act: 'lean' }); b.scale.setScalar(.85); return b; });
    const pn = s.prop('pn', piano()); pn.at(0, RH + .15, -.55);
    const sh = D(1, '#201a18@.5', -.2, .034, 0, 24).rx(-PI / 2); sh.visible = false; s.add(sh);
    const cr = s.prop('crater', crater()); cr.at(-.2, 0, 0); cr.visible = false; const wk = s.prop('wreck', wreck()); wk.at(-.2, 0, 0); wk.visible = false;
    const dust = N(34, i => { const a = i / 34 * TAU + r(), m = S(1, i % 2 ? '#d9ccb4@.8' : '#bfb19a@.8', 0, 0, 0, 1, { cast: false }); m.visible = false; s.add(m); return { m, a, d: .3 + r() * 1.3, h: .15 + r() * 1.1, k: .2 + r() * .32 }; });
    // the tape measure across the dent
    const tm = s.prop('tm', G(B(2.1, .02, .09, '#ffd23f', 0, 0, 0), ...N(21, i => B(.012, .022, i % 5 ? .04 : .09, '#14121b', -1.0 + i * .1, .001, 0)), R(.16, .09, .16, '#e0383e', -1.12, -.02, 0, .03))); tm.at(-.2, .2, .55); tm.visible = false;
    // Harvey's things: a coffee in one hand, the envelope and pencil in the other
    s.prop('cof', PR.mug(0, -.06, 0, { h: .16, c: '#f4f1ec', liq: '#3b2417' }), [0, .05, .07, 0, 0, 0]).at(0, -6, 0);
    s.prop('env', G(B(.24, .15, .012, '#efe4cf', 0, -.075, 0), poly([[-.12, .075], [.12, .075], [0, -.01]], .006, '#d8c6a5', 0, 0, .009), rod([.02, -.09, .03], [.15, .1, .03], .011, '#e3a12e')), [0, .03, .08, -.2, 0, 0]).at(0, -6, 0);
    // the back of the envelope, close up, on the paving of its own corner
    let written = 0; const paperTx = texq(1.5, 1.0, (g, W, H) => { g.fillStyle = '#f3e9cf'; g.fillRect(0, 0, W, H); g.strokeStyle = '#cbb98f'; g.lineWidth = 6; g.strokeRect(8, 8, W - 16, H - 16); const L = ['height = 18 m', 't = √(2 × 18 ÷ 9.8)', 't = 1.9 s', 'STEP LEFT']; L.forEach((l, i) => { const k = cl(written - i); if (k <= 0) return; g.save(); g.beginPath(); g.rect(0, H * (.06 + i * .22), W * (.05 + .93 * k), H * .22); g.clip(); block(g, l, W * .06, H * (.07 + i * .22), W * .88, H * .19, { font: 'Lilita', c: i === 2 ? '#c8202f' : i === 3 ? '#2f7d3e' : '#23345c' }); g.restore(); }); }, 0, 0, .012, 0, { res: 520, dyn: 1 });
    const pencil = G(rod([0, 0, 0], [.22, .34, .25], .024, '#e3a12e'), C(0, .024, .07, '#e8c89a', 0, 0, 0, 6).rz(PI - .55).at(.02, .03, .025));
    const sheet = G(B(1.54, 1.04, .02, '#d8c6a5', 0, -.52, 0), paperTx, pencil); const hand = G(S(.1, '#c98e66', 0, 0, 0, 1), rod([0, 0, 0], [.3, -.45, .2], .09, '#24346b')).at(-.82, -.34, .06);
    const desk = G(sheet, hand).at(-30, 1.5, 0); desk.visible = false; s.add(desk, B(6, .1, 4, '#b4a690', -30, -.1, 0), Q(8, 6, '#a8503a', -30, 2, -.6)); s.marks.paper = { x: -30, y: 0, z: 0, yaw: 0 }; s.cams.env = { eye: [-30, 1.56, 4.5], look: [-30, 1.34, 0], fov: 38, deep: 20 };
    // two buses that met Ryder
    s.add(B(16, .1, 8, '#5a5e6a', 30, -.1, 0), Q(20, 9, '#9fc4e8', 30, 3, -3), ...N(7, i => B(1.3, 2.2 + (i % 3) * .6, .4, ['#b25a41', '#c9b79a', '#8d95ad'][i % 3], 26 + i * 1.35, 0, -2.6)), bus('#2f5bff').at(28.85, 0, -.2).ry(.42), bus('#e2702d').at(31.15, 0, -.2).ry(-.42), ...[-1, 1].map(q => G(D(.2, '#6d7488', 0, 0, 0, 7), ...N(7, i => rod([0, 0, .004], [cos(i * .9) * .34, sin(i * .9) * .34, .004], .008, '#3a3f52', 4))).at(30 + q * .83, .95, .52).ry(-q * .42)));
    s.cams.bus = { eye: [30, 1.6, 8.6], look: [30, 1.45, 0], fov: 44, deep: 30 };
    // the Charles River and Boston across it
    s.add(B(12, .1, 3.2, '#b4a690', 60, -.1, .4), B(12, .06, .6, '#7da04c', 60, -.02, -1.3), Q(40, 16, '#4f8fc0', 60, -.12, -9.6).rx(-PI / 2), ...N(26, i => B(.9, .012, .05, '#a9d3ea', 54 + r() * 12, -.11, -2.5 - r() * 12)), ...N(13, i => G(C(.025, .025, .8, '#23252f'), S(.04, '#23252f', 0, .82, 0, 1)).at(55.2 + i * .8, 0, -1.55)), rod([55, .78, -1.55], [65, .78, -1.55], .028, '#23252f'));
    s.add(B(30, .5, 1, '#8a7f6e', 60, -.1, -16), ...N(19, i => { const x = 51 + i * 1.0, h = .8 + r() * 1.5; return G(B(.85, h, .5, ['#b25a41', '#c9b79a', '#8d95ad', '#a9a2b4'][i % 4], 0, 0, 0), ...N(Math.floor(h / .3), j => B(.7, .08, .02, '#e8eefc', 0, .2 + j * .3, .26))).at(x, .3, -15.8 - (i % 2)); }),
      G(B(1.0, 6.2, .6, '#8a93a8'), ...N(18, j => B(.9, .08, .02, '#dfe8f4', 0, .3 + j * .32, .31)), C(.02, .03, .9, '#c9ccd4', 0, 6.2, 0)).at(58.4, .3, -16), G(B(.85, 6.7, .5, '#6fa6d8'), ...N(8, i => B(.015, 6.7, .02, '#cfe6fb', -.36 + i * .1, 0, .26))).at(62.6, .3, -16),
      ...[[57.6, -6], [61.8, -8], [63.5, -5]].map(([x, z]) => G(B(.7, .16, .25, '#f4f1ec'), poly([[0, 0], [.5, 0], [0, 1.0]], .02, '#ffffff', .02, .22, 0), rod([0, .15, 0], [0, 1.28, 0], .014, '#5a4632')).at(x, -.1, z)), PR.tree(56.2, -.9, { h: 2.4, c: '#c4562c' }), PR.tree(64, -.9, { h: 2.6, c: '#e3a12e' }), sign('CHARLES RIVER', 1.1, .2, { bg: '#1f4a34', c: '#f4ead2', font: 'Serif' }, 61.0, 1.05, -1.45), rod([61, 0, -1.47], [61, 1.0, -1.47], .025, '#23252f'));
    s.cams.vox = { eye: [60.1, 1.75, 4.5], look: [60, 1.65, -1], fov: 44, deep: 60 };
    s.rm = mogKit(s.P.ryd); s.hm = mogKit(s.P.harv);
    s.mark('gone', 66, .2, 90);
    s.cams.face = { eye: [.1, 1.45, 6.0], look: [-.05, 1.55, 0], fov: 41, deep: 45 };
    s.cams.open = { eye: [1.6, .9, 8.2], look: [-.1, 5.9, -.8], fov: 56, deep: 80 };
    s.cams.roof = { eye: [3.0, RH + 1.9, 4.6], look: [-.1, RH + .55, -1.0], fov: 34, deep: 40 };
    s.cams.tall = { eye: [.6, 1.8, 13.5], look: [0, 5.9, -1.5], fov: 54, deep: 80 };
    s.cams.clear = { eye: [-.55, 8.6, 12.2], look: [-.55, .6, -.2], fov: 46, deep: 60 };
    s.cams.sky = { eye: [4.6, 1.5, 7.2], look: [0, 11.1, -.6], fov: 27, deep: 60 };
    s.cams.hit = { eye: [.6, 1.3, 8.6], look: [-.2, 1.6, 0], fov: 48, deep: 45 };
    s.cams.ko = { eye: [.1, 2.0, 8.7], look: [-.25, 1.6, 0], fov: 48, deep: 45 };
    s.cams.dent = { eye: [-.1, 3.2, 3.9], look: [-.45, .3, .15], fov: 40, deep: 30 };
    const RYD = { x: -.55, z: .2 }, PERCH = { x: -1.75, y: 1.45, z: .1 };
    return (t, c) => {
      const f = c.cue('fall'), hit = c.cue('boom'), landed = hit >= 0, cl_ = c.cue('clear'), gone = c.on('unclear'), clearing = cl_ >= 0 && !gone;
      // the clearing shot: nobody inside the tape
      for (const n of ['ryd', 'harv']) s.P[n].root.visible = !clearing; s.P.st.root.visible = c.on('measure') && !c.on('unmeasure');
      out.forEach((o, i) => { o.b.visible = clearing; const k = eio(cl((cl_ - .3 - i * .12) / 2.4)); o.b.position.set(lerp(o.x, o.x1, k), abs(sin(t * 8 + i)) * .03 * (k > 0 && k < 1 ? 1 : 0), lerp(o.z, o.z1, k)); o.b.rotation.y = Math.atan2(o.x1 - o.x, o.z1 - o.z); });
      // the piano: on its plank, then eighteen metres in one point nine seconds
      { const sh_ = c.show.cuts.filter(x => x.t <= t).pop(); front.visible = !(sh_ && /^low /.test(sh_.cam)); }
      const u = f < 0 ? 0 : cl(f / 1.9); pn.visible = !landed; pn.position.set(lerp(0, -.2, u), lerp(RH + .15, 0, u * u), lerp(-.55, 0, eo(u * 2))); pn.rotation.set(u * .28, 0, u * .5 * (1 - u * .5)); if (f < 0) { const w = c.on('push') ? .02 * sin(t * 7) : 0; pn.rotation.set(0, 0, w); }
      pusher.forEach((b, i) => { b.position.z = -2.25 + (c.on('push') ? .35 * eio(c.k('push', 1.4)) + .03 * sin(t * 9 + i) : 0); });
      sh.visible = f >= 0 && !landed; if (sh.visible) sh.scale.setScalar(.25 + 1.0 * u * u);
      cr.visible = wk.visible = landed;
      dust.forEach(q => { const a = hit / 1.25; q.m.visible = hit >= 0 && a < 1; if (!q.m.visible) return; const e = eo(a * 2.2); q.m.position.set(-.2 + cos(q.a) * q.d * e, .1 + q.h * e, sin(q.a) * q.d * e * .8); q.m.scale.setScalar(Math.max(.001, q.k * (.4 + e * .7) * (1 - cl((a - .45) / .55)))); });
      // Ryder flinches after all: up the tree
      const R_ = s.P.ryd.root, j = f < 0 ? 0 : cl((f - 1.5) / .32); R_.rotation.order = 'YXZ'; if (j > 0) { R_.position.set(lerp(RYD.x, PERCH.x, j), lerp(0, PERCH.y, j) + sin(j * PI) * 1.0, lerp(RYD.z, PERCH.z, j)); R_.rotation.y = lerp(.42, .28, j); }
      setMog(s.rm, landed ? (c.on('drop') ? 1 : 0) : 1); const dr = c.on('drop') ? back(c.k('drop', .45, x => cl(x))) : 0; s.rm.g.position.y = -.11 * dr; s.rm.g.scale.y *= 1 + .5 * dr;
      setMog(s.hm, c.on('hmog') ? eio(c.k('hmog', .7)) : 0);
      tm.visible = c.on('measure') && !c.on('unmeasure'); if (tm.visible) tm.scale.x = .15 + .85 * eio(c.k('measure', .7));
      // the envelope
      const wr = c.cue('write'); desk.visible = wr >= 0 && c.n('write') > c.n('unwrite'); if (desk.visible) { const all = c.on('all'); written = all ? 4 : cl(wr / .55, 0, 3); const li = Math.min(3, Math.floor(written)), k = written - li; pencil.position.set(-.66 + 1.3 * (all ? .9 : k), .5 - (li + .75) * .22 - .03, .05 + abs(sin(t * 17)) * .01); if (written >= 3 && !all) pencil.position.set(.5, -.1, .05); }
    };
  },
  hud(g, t, c) {
    const h = c.show.u[0].e + .15; if (t >= h) return; const k = back(t / .3); g.save(); g.translate(540, 330); g.scale(Math.max(.01, k), Math.max(.01, k));
    hazard(g, -470, -200, 940, 56); hazard(g, -470, 206, 940, 56); rr(g, -470, -138, 940, 338, 18); g.fillStyle = 'rgba(16,14,24,.88)'; g.fill(); block(g, "DON'T MOVE", -440, -122, 880, 190, { font: 'Anton', c: '#ffd23f' }); block(g, 'MIT vs IMPERIAL · MOG BATTLE', -430, 88, 860, 80, { font: 'InterX', c: '#ffffff' }); g.restore();
  },
  shots: `
1 cam face push long | ryd:mog+mogpose, harv:flat+hold=cof+holdL=env | #boom
.@Under cam open push long | - | #riser ; pop:ONE PIANO~white~700~120@piano. ; #ding@piano.
2 cam roof push long | - | !push ; #creak
.@six-storey cam tall static long | - | pop:6 STOREYS~yellow~380~170 ; #count
.@They cam clear push long | - | !clear ; #whistle ; pop:THEY CLEAR EVERYONE FIRST~white~330~110
.@So cam clear d.9 static long | - | stamp:DON'T TRY THIS~red~560 ; #stamp
3 cu ref crash | ref:sus+jab | !unclear ; #whistle
4 cu ryd push long | ryd:mog+chinup | tilt:ryd~+8° ; #ding
.@I xcu ryd static | ryd:mog | #heart
5 low ryd push long | ryd:mogsmirk+mogpose+slowturn | tier:CHADLITE~300 ; #rankup
.@hit cam bus push long | - | pop:HIT BY 2 BUSES~yellow~330~130 ; #horn ; #crash:.5
.@Both cam bus d.8 static long | - | pop:BOTH SAID SORRY~white~330~130 ; #beep
6 wide crash | ryd:mog+mogpose+chinup, harv:flat+sip | crowd:jump ; #gasp:.6
7 mcu harv push long | harv:flat+hold | tag:harv~HARVEY
.@coffee mcu harv y18 long | harv:flat+sip | pop:COFFEE~white~330~140 ; #pop ; pop:PENCIL~yellow~470~140@pencil ; #pop@pencil ; pop:ENVELOPE~white~610~140@envelope. ; #pop@envelope.
8 cu ref | ref:flat+thumbs2 | tier:MTN~300 ; #over
9 cam sky push long | harv:flat+hold+up | #wind:.5 ; pop:18 m UP~white~330~120 ; #tick
.@He cam env static long | - | !write ; #scrib ; #scrib@something
.@He#2 cam face d1.22 long | harv:walk>1.0/.9/-20~.9 | !unwrite ; pop:ONE STEP LEFT~yellow~340~130@step ; #click@step ; #click@left.
10 cu ryd crash | ryd:mogsmirk+jab+look>harv | #swish
11 cu harv push long | harv:flat+present+look>ryd | #tick
.@might two ryd,harv d1.22 long | harv:flat+point+look>ryd, ryd:mogsmirk+cross | #tick
12 xcu ryd push long | ryd:mog+cross | #boom:.6
13 cam env push long | - | !write ; !all ; pop:18 m~white~330~160@eighteen ; #ding@eighteen
.@You've cu ryd crash | ryd:mog+look>up | !unwrite ; pop:1.9 s~red~330~200@one ; #clock@one
13@end cam tall static long | harv:flat+sip, ryd:shock+look>up | !fall ; #slide ; #riser
.@end+1.9 cam hit crash shake long | ryd:scared+hug+sit=.5, harv:flat+sip, st:flat | !boom ; #crash ; #boom ; #rumble:.6 ; crowd:jump
.@end+2.9 cam ko static long | harv:flat+sip, ryd:scared+hug+sit=.5 | #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
15 cam vox push long | w:wow+talk | tag:w~A WITNESS ; #shutter
.@left cam vox static long | w:walk>gone~2.4+shock | #whoosh
16 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low harv push long | harv:smug+hips | !hmog ; tier:CHAD~300 ; #rankup ; conf
17 cu ryd push long | ryd:shock+hug | !drop@jaw ; #slidedown@jaw
.@At cam dent d1.22 y-8 long | st:focus+pointL | !measure ; #click
.@called cam dent d.75 static long | st:flat+present>crater | pop:DENT UNIT: THE BRUNO~yellow~300~110 ; #ding
.@That cam dent d.85 y14 long | st:wow+fingers | big:2 BRUNOS~white~480@two ; #boom@two
18 cu ryd push long | ryd:sad+hug+look>harv | !unmeasure ; #squeak
19 cu harv push long | harv:smug+sip+look>up | #tick
20 low harv push long | harv:smug+hold+look>cam | pop:IT'S NOT BRAVE IF~white~260~100 ; pop:YOU'VE DONE THE MATHS~yellow~420~100@you've ; #church@maths.
`,
} };
