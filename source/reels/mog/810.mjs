// 810 UCL vs LSE: inside the LSE library, the white spiral ramp under the glass roof, and a very strict librarian
import { B, R, C, S, T, Q, G, D, bake, rod, poly, sign, texq, block, rr, N, sin, cos, abs, cl, lerp, eio, eo, back, rng, shade, PI, TAU } from '../../core/kit.mjs';
import * as PR from '../../core/props.mjs'; import { stkLogo } from '../../core/base2.mjs'; import * as U from '../../core/ui.mjs';
import { mogKit, setMog, sizeOf } from '../../core/mog.mjs';

const CZ = -4.6, RAD_ = 1.75, TOP = 3.7, TURNS = 2;
const onRamp = u => { const a = u * TURNS * TAU; return [sin(a) * RAD_, TOP * u, CZ + cos(a) * RAD_, a]; };
// the spiral ramp: a white floor winding up, with a solid white parapet on each edge
const spiral = () => {
  const n = 120, L = []; for (let i = 0; i <= n; i++) { const u = i / n, [x, y, z, a] = onRamp(u); const at = r => [sin(a) * r, CZ + cos(a) * r];
    L.push([.24, .07, .84, '#cfd3dc', x, y - .07, z, a]); const o = at(RAD_ + .43), q = at(RAD_ - .43); L.push([.215, .44, .06, i % 2 ? '#f6f4ee' : '#f1efe9', o[0], y - .1, o[1], a], [.13, .34, .05, '#e8e6e0', q[0], y - .1, q[1], a], [.23, .05, .09, '#c8202f', o[0], y + .34, o[1], a]); }
  return G(bake(L), C(.16, .18, TOP + .6, '#d8dade', 0, 0, CZ, 14), ...N(8, i => { const [x, y, z] = onRamp(i / 8); return rod([x * .25, y - .1, CZ + (z - CZ) * .25], [x, y - .09, z], .025, '#c9ccd4'); }));
};
// curved galleries of books round the back, three floors
const galleries = () => {
  const r = rng(810), L = [], col = ['#b5283a', '#24346b', '#e3a12e', '#2f7d3e', '#efe4cf', '#6a3fa0', '#2f7f86', '#a5492a'];
  for (let f = 0; f < 3; f++) for (let k = 0; k < 17; k++) { const a = PI * .56 + k / 16 * PI * .88, R0 = 5.9, x = sin(a) * R0, z = CZ + cos(a) * R0, y = f * 2.35; const tx = cos(a), tz = -sin(a), nx = -sin(a), nz = -cos(a);
    L.push([1.08, 2.2, .1, '#8a6446', x, y, z, a], [1.14, .26, .9, '#f4f2ec', x + nx * .25, y + 2.1, z + nz * .25, a], [.07, 1.95, .34, '#6e4c34', x + tx * .53 + nx * .2, y, z + tz * .53 + nz * .2, a]);
    for (let s = 0; s < 4; s++) { L.push([1.06, .05, .32, '#6e4c34', x + nx * .2, y + .08 + s * .5, z + nz * .2, a]); let u = -.47; while (u < .45) { const w = .05 + r() * .06, h = .26 + r() * .14; if (r() < .9) L.push([w - .008, h, .2, col[Math.floor(r() * col.length)], x + tx * (u + w / 2) + nx * .22, y + .13 + s * .5, z + tz * (u + w / 2) + nz * .22, a]); u += w; } } }
  return bake(L, { cast: false });
};
// the glass roof: a ring of ribs climbing to a lantern, with the sky behind
const roof = () => G(D(8.5, '#bfe2fb!', 0, 8.7, CZ, 40).rx(PI / 2), ...N(20, i => { const a = i / 20 * TAU; return rod([sin(a) * 6.2, 6.9, CZ + cos(a) * 6.2], [sin(a) * .8, 8.45, CZ + cos(a) * .8], .06, '#f4f2ec'); }), T(6.2, .2, '#f4f2ec', 0, 6.9, CZ, 48).rx(PI / 2), T(3.6, .06, '#f4f2ec', 0, 7.75, CZ, 40).rx(PI / 2), T(.8, .12, '#f4f2ec', 0, 8.45, CZ, 24).rx(PI / 2));
const shelfA = () => { const r = rng(3), L = [], col = ['#b5283a', '#24346b', '#e3a12e', '#2f7d3e', '#efe4cf', '#2f7f86'];
  for (const s of [0, 1, 2, 3]) { L.push([1.7, .06, .42, '#7a5236', 0, .06 + s * .56, 0]); let u = -.8; while (u < .76) { const w = .06 + r() * .06, h = .3 + r() * .14; if (!(s < 3 && u > -.42 && u < .34)) L.push([w - .01, h, .3, col[Math.floor(r() * col.length)], u + w / 2, .12 + s * .56, 0]); u += w; } }
  return G(bake(L), B(1.8, 2.35, .06, '#5a3a24', 0, 0, -.22), ...[-.87, .87].map(x => B(.08, 2.35, .46, '#7a5236', x, 0, 0)), B(1.82, .08, .48, '#7a5236', 0, 2.3, 0), sign('A  ARCHITECTURE', 1.35, .2, { bg: '#f4ead2', c: '#1b1626', font: 'InterX' }, 0, 2.0, .26)); };
const desk_ = (x, z, ry = 0) => G(R(1.25, .06, .66, '#c89a62', 0, .7, 0, .02), ...[-1, 1].map(q => B(.06, .7, .56, '#8a8d96', q * .56, 0, 0)), PR.lampD(-.48, .76, -.1, { c: '#2f7d3e' })).at(x, 0, z).ry(ry);
// the laptop screen: the test as it is sat, then the score
const screenTex = s => (g, W, H) => { const c = s.ctl(s.now || 0); if (!c.on('score')) return U.screen(g, W, H, 'oa', Math.max(0, c.cue('test') < 0 ? (s.now || 0) % 40 : c.cue('test')), { of: 80, clock: 480, per: .55, n0: c.on('test') ? 72 : 41 });
  g.fillStyle = '#f3f5ff'; g.fillRect(0, 0, W, H); block(g, 'Optiver · Mental Maths', W * .05, H * .05, W * .9, H * .12, { font: 'InterB', c: '#474d6e' }); block(g, c.on('right') ? '79 / 80' : '80 / 80', W * .05, H * .24, W * .9, H * .42, { font: 'Bricolage', c: '#1f9d55' }); if (!c.on('right')) { g.fillStyle = '#f3f5ff'; g.fillRect(0, H * .2, W, H * .5); block(g, 'FINISHED', W * .08, H * .28, W * .84, H * .32, { font: 'Bricolage', c: '#2f5bff' }); } block(g, '80 questions · 8 minutes', W * .05, H * .72, W * .9, H * .14, { font: 'InterB', c: '#0e1330' }); };

export default { '810': {
  mood: 'day', title: 'UCL vs LSE\n*SILENCE IN THE LIBRARY*', hook: false, gap: { 16: 1.7 }, end: { mode: 'oa', who: 'lse,lib', arm: ['thumbs', 'think'], x: ['smug', 'flat'] }, stk: { firms: { firm: 'Optiver' }, oa: { of: 80, clock: 480, per: .6, n0: 12 } }, music: 'phonk*.95',
  look: { key: [1.15, 1.08, 1.02], sky: [.52, .56, .72], ground: [.40, .36, .36], bgt: [.62, .74, .90], bgb: [.90, .92, .96] },
  cast: {
    u: ['s1 h:quiff/chest t:turtle/black l:char f:white', -.82, .35, 38, { to: 'ref' }],
    lse: ['s5 h:crop/black t:hoodie/wine l:navy f:black', 1.05, .1, -14, { to: 'none', nolook: 1, base: 'sit', seat: .52, arm: 'type', x: 'focus', head: 'level' }],
    ref: ['s3 h:curly/black t:stripe/white/black l:black f:black', .05, -.85, 0, { to: 'cam' }],
    lib: ['s2 h:bun/grey t:sweater/olive l:brown f:brown g wr lash', -1.65, -.55, 30, { to: 'cam', x: 'angry' }],
    w: ['s6 h:mop/ginger t:sweater/teal l:navy f:white g', 30, .1, 0, { to: 'cam' }],
  },
  set(s) {
    s.add(PR.floor(30, 26, '#cbb9a0'), bake(N(130, i => [1.46, .006, .02, '#b7a48a', -7.2 + (i % 10) * 1.6, 0, -9 + Math.floor(i / 10) * 1.0]), { cast: false }));
    s.add(spiral(), galleries(), roof(), D(2.75, '#e4ddcf', 0, .012, CZ, 48).rx(-PI / 2), T(2.75, .03, '#c8202f', 0, .02, CZ, 56).rx(PI / 2));
    const hang = s.prop('hang', G(sign('LSE LIBRARY', 2.0, .4, { bg: '#c8202f', c: '#ffffff', font: 'InterX', glow: 1 }, 0, 4.9, CZ + 2.3), ...[-.8, .8].map(x => rod([x, 5.1, CZ + 2.3], [x * .9, 8.3, CZ + .6], .008, '#4a4d5c')))); s.add(stkLogo(1.1, 3.1, 1.75, -3.1, -.45, { bg: '#2f5bff', glow: 1 }));
    s.add(G(C(.03, .03, 1.5, '#4a4d5c'), sign('SILENCE\nPLEASE', .66, .4, { bg: '#1f2a4a', c: '#ffffff', font: 'InterX' }, 0, 1.68, 0)).at(-2.6, 0, -1.6).ry(.3));
    s.add(...[desk_(1.1, .72, -.14), desk_(2.75, -1.35, -.4), desk_(-3.1, -.2, .5)].map(d => (d.keep = true, d)));
    [['s2 h:bob/black t:sweater/sky l:char', 2.75, -1.85, -22], ['s7 h:pony/black t:hoodie/lilac l:grey', -3.3, -.65, 28], ['s4 h:afro/black t:tee/yellow l:navy', 3.35, -.6, -60]].forEach(([sp, x, z, y], i) => s.extra(sp, x, z, y, { act: i < 2 ? 'write' : 'nod', sit: i < 2 ? .45 : 0, y: 0 }));
    // Arjun's chair and laptop
    s.add(PR.chair(1.03, .0, { c: '#2f323c', h: .5, ry: -.14 })); const lt = s.prop('lap', G(R(.46, .025, .3, '#c9ccd4', 0, 0, 0, .008), G(R(.46, .32, .02, '#c9ccd4', 0, 0, 0, .008), texq(.42, .275, screenTex(s), 0, .16, -.012, PI, { res: 700, dyn: 1, glow: 1 }), D(.04, '#ffffff', 0, .16, .012)).at(0, .02, .15).rx(.25))); lt.at(1.1, .77, .62).ry(-.14); lt.keep = true;
    s.add(...[C(.05, .04, .13, '#f4f1ec', 1.6, .76, .7, 10), ...[0, 1, 2].map(i => R(.3, .06, .22, ['#24346b', '#b5283a', '#2f7d3e'][i], .65, .76 + i * .062, .72, .008).ry(i * .2))].map(m => (m.keep = true, m)));
    // the clock: eight in the morning, then not
    s.add(PR.clock(2.3, 3.0, -4.0, { r: .34, h: 8, m: 0 }));
    // the screen, full size, for the close look
    s.add(PR.floor(5, 5, '#8a6446').at(20, 0, 0), B(3.2, 3.4, .1, '#2f323c', 20, 0, -.2)); s.add(R(1.62, 2.04, .08, '#c9ccd4', 20, .6, -.08, .05), texq(1.5, 1.92, screenTex(s), 20, 1.62, .0, 0, { res: 420, dyn: 1, glow: 1 }));
    // the drawings: his own cheekbones, to scale
    s.add(PR.floor(6, 6, '#8a6446').at(40, 0, 0), B(4, 4.4, .1, '#d8c6a5', 40, 0, -.2), texq(1.75, 2.35, (g, W, H) => { g.fillStyle = '#1f4f9c'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; for (let x = 0; x < W; x += W / 14) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += W / 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      const P = (pts, w = 6) => { g.strokeStyle = '#ffffff'; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] * W, p[1] * H) : g.moveTo(p[0] * W, p[1] * H)); g.stroke(); };
      P([[.25, .25], [.75, .25], [.77, .52], [.68, .68], [.56, .75], [.44, .75], [.32, .68], [.23, .52], [.25, .25]]); P([[.3, .38], [.44, .4]], 12); P([[.56, .4], [.7, .38]], 12); P([[.43, .62], [.57, .62]]); P([[.5, .43], [.47, .55], [.52, .55]]);
      g.strokeStyle = '#ffd23f'; g.lineWidth = 8; for (const [a, b] of [[.24, .4], [.76, .6]]) { g.beginPath(); g.moveTo(a * W, .48 * H); g.lineTo(b * W, .6 * H); g.stroke(); } g.setLineDash([12, 10]); P([[.12, .48], [.24, .48]], 3); P([[.76, .48], [.88, .48]], 3); g.setLineDash([]);
      block(g, 'CHEEKBONES', W * .08, H * .04, W * .84, H * .1, { font: 'Hand', c: '#ffffff' }); block(g, 'drawn by: Seb (me)', W * .08, H * .8, W * .84, H * .07, { font: 'Hand', c: '#ffffff' }); block(g, 'scale 1 : 1 · rev. 14', W * .08, H * .89, W * .84, H * .06, { font: 'Hand', c: '#ffd23f' }); }, 40, 1.6, -.1, 0, { res: 420 }), ...[-.82, .82].flatMap(x => [.48, 2.72].map(y => S(.035, '#d9a92f', 40 + x, y, -.07, 0))));
    // the shelf he ends up by
    s.add(shelfA().at(-2.45, 0, -1.75).ry(.42));
    const stick = s.prop('stick', sign('A', .16, .16, { bg: '#ffd23f', c: '#1b1626', font: 'Anton', d: .012 })); stick.at(0, -5, 0);
    // the stacks where the witness is found
    s.add(PR.floor(8, 8, '#a8917a').at(30, 0, 0), shelfA().at(28.75, 0, -.35).ry(.75), shelfA().at(31.3, 0, -.45).ry(-.75), shelfA().at(30, 0, -1.7), PR.pend(30, 2.95, .3, { c: '#2f323c', len: .4 }));
    // Houghton Street
    s.add(PR.floor(9, 30, '#8a8d96').at(60, 0, -8), B(2.4, .03, 30, '#b9b4aa', 60, 0, -8), ...[-1, 1].flatMap(q => N(6, i => G(B(1.4, 4.2 + (i % 3) * .7, 2.9, ['#d8d0bc', '#b9a58a', '#c9c3b6'][i % 3]), ...[.9, 2.0, 3.1].flatMap(y => [-.8, .1, .9].map(z => B(.05, .72, .5, '#3d4668', -q * .71, y, z)))).at(60 + q * 3.0, 0, 1 - i * 3))), ...[-1, 1].flatMap(q => [0, 1].map(i => G(rod([0, 3.55, 0], [-q * .75, 3.55, 0], .02, '#23252f'), sign('LSE', .5, .9, { bg: '#c8202f', c: '#ffffff', font: 'InterX' }, -q * .42, 3.05, 0)).at(60 + q * 2.25, 0, -1.6 - i * 4))), G(B(.07, 2.1, .07, '#23252f'), sign('HOUGHTON STREET', 1.5, .26, { bg: '#f4f1ec', c: '#1b1626', font: 'InterX' }, 0, 2.2, 0)).at(58.9, 0, -1.6), PR.tree(61.9, -5.2, { h: 2.6 }), PR.bench(58.6, -4.2, { ry: PI / 2 }));
    // shafts of light from the roof
    const beam = s.prop('beam', PR.spot(0, 0, 0, 0, 0, '#fff3c4', { r: .5, op: .05 })); beam.at(0, -9, 0);
    // her stamp
    s.add(G(C(.035, .035, .09, '#8a5a34', 0, -.02, 0, 8), B(.09, .05, .06, '#23252f', 0, -.07, 0)).at(0, 0, 0).in(s.P.lib.arms[1].grip));
    s.uM = mogKit(s.P.u); s.aM = mogKit(s.P.lse); setMog(s.uM, .75);
    s.cams.wide = { eye: [.1, 1.85, 7.0], look: [0, 1.55, -.8], fov: 44, deep: 45 };
    s.cams.hall = { eye: [2.4, 2.6, 8.6], look: [-.2, 2.5, -4.2], fov: 52, deep: 90 };
    s.cams.down = { eye: [.2, 7.9, -1.5], look: [0, .6, CZ], fov: 46, deep: 90 };
    s.cams.up = { eye: [.6, .45, 1.6], look: [0, 4.3, CZ], fov: 62, deep: 90 };
    s.cams.ramp = { eye: [2.6, 2.2, 3.4], look: [0, 1.9, CZ + .6], fov: 40, deep: 45 };
    s.cams.scr = { eye: [20, 1.65, 7.0], look: [20, 1.55, 0], fov: 38 };
    s.cams.blu = { eye: [40, 1.65, 4.7], look: [40, 1.55, 0], fov: 40 };
    s.cams.shelf = { eye: [-.85, 1.4, 2.5], look: [-2.4, 1.0, -1.7], fov: 34, deep: 30 };
    s.cams.ko = { eye: [-.9, 1.35, 5.2], look: [-1.3, 1.0, -.5], fov: 43, deep: 35 };
    s.cams.ai = { eye: [30.15, 1.6, 3.9], look: [30, 1.35, 0], fov: 38, deep: 25 };
    s.cams.st = { eye: [60.3, 1.6, 5.4], look: [60, 1.7, -2], fov: 46, deep: 60 };
    // the camera that goes round with him on the ramp
    s.cams.fol = () => { const p = s.P.u.root.position, a = Math.atan2(p.x, p.z - CZ); return { eye: [sin(a) * (RAD_ + 2.9), p.y + 2.3, CZ + cos(a) * (RAD_ + 2.9)], look: [p.x, p.y + 1.15, p.z], fov: 40 }; };
    s.mark('foot', .0, CZ + RAD_ + .2, 0); s.mark('sh', -1.85, -1.05, 25); s.mark('lib1', -1.0, -1.35, 10);
    return (t, c) => {
      s.now = t; hang.visible = t > s.wt(1, 'biggest') - .1; s.P.ref.root.visible = !(c.on('climb') && !c.on('steady')); const P = s.P.u, K = P.root; K.rotation.z = 0; K.rotation.x = 0;
      const up = c.cue('climb'), sp = c.cue('spin'), off = c.cue('off');
      let u = null, yaw = null;
      if (up >= 0 && off < 0) { u = .5 * eio(cl(up / 4.2)); yaw = u * TURNS * TAU + PI / 2; const tn = c.cue('turn'); if (tn >= 0) yaw = lerp(PI / 2, 0, eio(cl(tn / 1.8))); }
      if (sp >= 0 && off < 0) { const q = cl(sp / 5.2); u = q < .3 ? lerp(.5, .66, q / .3) : lerp(.66, 0, (q - .3) / .7); yaw = sp * 5.4; }
      if (u !== null) { const [x, y, z] = onRamp(u); K.position.set(x, y, z); K.rotation.y = yaw; }
      if (off >= 0 && !c.on('filed')) { K.rotation.z = .2 * sin(t * 4.6) * (c.on('steady') ? .25 : 1); K.rotation.x = .09 * sin(t * 3.1) * (c.on('steady') ? .2 : 1); }
      const m = c.cue('mog'), q = m < 0 ? 0 : cl((m - .15) / 1.2); setMog(s.uM, m < 0 ? (off >= 0 && !c.on('steady') ? .25 : .75) : .75 * (1 - eo(q))); setMog(s.aM, m < 0 ? (c.on('up') ? .3 : 0) : lerp(.3, 1, eo(q))); sizeOf(P, lerp(1, .6, back(q)));
      if (c.on('filed')) { K.position.set(-2.4, .14, -1.64); K.rotation.y = .42; sizeOf(P, .66); }
      stick.position.set(0, -5, 0); if (c.on('stamp')) { stick.position.set(-2.4 + .09, .52, -1.64 + .2); stick.rotation.y = .42; }
      const lit = c.on('light') && !c.on('spin'); beam.position.y = lit ? 0 : -30; if (lit) { const p = K.position; beam.position.set(p.x, p.y + 3.2, p.z); }
    };
  },
  hud(g, t, c) {
    const s = c.show, e = s.wt(1, 'Tonight') - .05; if (t >= e) return;
    // a library index card
    const k = back(t / .35); g.save(); g.translate(540, 430); g.rotate(-.035); g.scale(Math.max(.01, k), Math.max(.01, k)); rr(g, -440, -230, 880, 460, 24); g.fillStyle = '#fbf3da'; g.fill(); g.lineWidth = 7; g.strokeStyle = '#1b1626'; g.stroke(); g.fillStyle = '#c8202f'; g.fillRect(-440, -130, 880, 6); g.fillStyle = '#9fc3e8'; for (const y of [-20, 95]) g.fillRect(-400, y, 800, 4);
    block(g, 'LSE LIBRARY  ·  MOG BATTLE 2026', -400, -212, 800, 68, { font: 'Mono', c: '#1b1626' }); block(g, 'UCL vs LSE', -400, -112, 800, 140, { font: 'Anton', c: '#1b1626' }); block(g, 'SILENCE IN THE LIBRARY', -400, 45, 800, 80, { font: 'Anton', c: '#c8202f' }); block(g, 'DUE BACK: NEVER', -400, 125, 800, 70, { font: 'Mono', c: '#474d6e' }); g.restore();
  },
  shots: `
1 cam down long push | u:mogsmirk+mogpose | #boom
.@Tonight cam up long static | - | pop:THE LIBRARY~white~330~150@library ; #church
.@biggest cam hall long push | u:mogsmirk+mogpose, lse:focus+type | pop:SOCIAL SCIENCE~yellow~330~120@social ; #type
2 cu lib crash | lib:angry+think | pop:SHHH.~white~330~170 ; #shush
3 low u long push | u:mog+mogpose+slowturn | tag:u~SEB ; #boom
.@Architecture mcu u y-20 | u:mogsmirk+cross | pop:ARCHITECTURE~white~340~130 ; #paper
.@Hunter xcu u y20 | u:mog | #spark
.@Cheekbones cu u y-10 push | u:mog+jaw | pop:SELF-DESIGNED~yellow~340~120@designed ; #ding@himself.
4 cu ref crash | ref:sus+chin | #tick
5 cu u d1.1 | u:mog+chinup | tilt:u~+7° ; #ding
.@I cam blu push long | - | #swoop ; #scrib@drawings
6 cam wide crash | u:mogsmirk+mogpose, ref:wow+gasp2, lse:focus+type | crowd:gasp ; #gasp
7 cu lib crash | lib:rage+think | stamp:SHHHH!~red~420 ; #stamp
8 cu lse long push | lse:focus+typefast+look>down | tag:lse~ARJUN ; #typefast
.@He's say lse F long | lse:focus+type+look>down | pop:HERE SINCE 8AM~yellow~330~120@eight ; #clock@eight
.@He#2 cam wide y-12 push long | u:mog+mogpose+look>lse, ref:sus+look>lse, lse:focus+typefast+look>down | pop:HASN'T LOOKED UP~white~330~110@noticed ; #typefast
9 cu ref y20 | ref:flat+shrug | tier:MTN~300 ; #over
10 cam fol y20 d1.25 long static | u:mog+walk, lse:focus+type | !climb ; #whoosh
.@slow cam fol long static | u:mog+stand+slowturn+mogpose@turn | !turn@turn ; #riser@turn
.@light cu u long push | u:mog+rest+chinup+look>cam | !light ; #spark ; #spark@cheekbone
11 cam fol long static | u:mog+walk+mogpose | !spin ; #swish
.@And#1 cam fol d1.2 static long | u:mogsmirk+walk+mogpose | #swish ; #swish@turns.
.@It's cam down d.82 long static | u:sus+walk | pop:IT'S A SPIRAL~white~330~120 ; #boing
.@He's cam fol static long | u:spiral+walk | cnt:0~4~MINUTES TURNING~2.0 ; #count
12 cam wide y14 d.95 long | u:spiral+at>foot+walk>sh~2.6+rest, lib:at>.9/-1.8/-15 | !off ; #slidedown
.@He's cam shelf long push | u:mog+chinup+turn>-72 | !steady ; pop:MOGGING A SHELF~yellow~330~110@bookshelf ; #ding@bookshelf
13 cam wide d.95 y10 crash | u:mog+mogpose, ref:wow+gasp2, lib:angry, lse:focus+type+look>down | crowd:gasp ; #gasp
14 cu lib crash | lib:rage+think | stamp:SHHHH!~red~420 ; #stamp
.@Settle cu lib y-18 push | lib:angry+jab | #knock@quietly
15 cu lse long push | lse:focus+rest+look>cam | !up ; #heart
.@He's cam scr long push | lse:focus+type | !test ; #type
.@Eighty cam scr d.95 long static | - | pop:80 IN 8~yellow~330~170@Eight ; #clock
.@Seventy cam scr d.9 long push | - | !score ; !right@Seventy ; #ding@right ; #level@right
.@end cam ko push long | lse:at>-.85/-.1/-8+mog+stand+cross+look>cam, u:mogpain+headhold+look>lse, ref:shock+look>lse, lib:wow | !mog ; #mogged ; bw^1.5 ; mogged:MOGGED~360^1.5
16 cu ref crash | ref:shock+gasp | tier:HTN~300 ; #rankup
.@Chadlite cu ref y25 | ref:wow+gasp2 | tier:CHADLITE~300 ; #rankup
.@That's low lse crash long | lse:mog+stand+cross | tier:CHAD~300 ; #rankup ; conf
17 cam ai crash long | w:wow+talk | tag:w~A WITNESS ; #shutter
.@felt cam ai d.72 y14 | w:shock+present | #heart
.@Houghton cam st long push | w:at>60.1/.2/0+sad+talk1 | pop:HOUGHTON STREET~white~340~110 ; #wind
.@to cam st d.75 long push | w:sad+talk1 | #tick
.@left cam st long static | w:sad+walk>60.1/-7~6 | #whoosh:.5
18 cam shelf long push | u:sad+rest+look>cam, lse:at>1.05/.1/-14+sit=.52+focus+type, lib:flat+think+at>-1.72/-1.3/-55 | !filed ; #clack
.@Someone's cam shelf d.8 long push | u:sad+rest, lib:smug+reach>u | !stamp@filed ; #stamp@filed ; pop:A: ARCHITECTURE~yellow~330~120@For
19 say lse F long | lse:smug+sit=.52+type+look>down, lib:flat+think | #typefast
.@Let cam scr d.95 long push | - | pop:79 / 80~green~330~180@talking ; #level@talking
20 say lse F long | lse:smug+cross+look>cam | stk:firms~820 ; #ding
.@Arjun's say lse F y8 long | lse:focus+type | stk:oa~820 ; #count ; pop:EVERY DAY THIS WEEK~yellow~1540~80@every
`,
} };
