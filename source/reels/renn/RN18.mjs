// RN18: an office-move street. The whole Jane Street building lifts off, floats over the town and sets down by the river.
import { PR, G, B, R, C, S, T, sign, texq, block, house, crate, N, sin, cos, PI, TAU, cl, lerp, eio, eo, rng } from '../../core/base2.mjs';
import { PAL } from '../../core/merch.mjs';
import { bean } from '../../core/player.mjs';
import { RENN } from './_renn.mjs';

const BX = .5, BZ = -5.6, LX = 5, LZ = -31;   // where the office stands, and where it ends up
const D = {};
D.RN18 = {
  mood: 'day', apron: false, look: { bgt: [.40, .60, .93], bgb: [.93, .90, .84] },
  title: 'NEVER ASK RENN TO\nHELP YOU *MOVE*', music: 'funk*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn', gap: { 2: 0.7, 3: 0.5, 4: 1, 5: 1, 6: 1.3, 7: 2, 8: 4, 9: 1.3, 10: 2, 11: 0.8 },
  end: { mode: 'hire', who: 'renn,b', arm: ['inpockets', 'shrug'] }, stk: { q: 'How would you move an office?' },
  cast: {
    renn: [RENN, -1.15, 1.2, 14, { arm: 'inpockets', x: 'flat' }],
    b: ['s2 h:side/blond t:shirt/#dfe6f2/#22304a l:navy f:brown g firm:JANE_STREET', .75, .7, -48, { to: 'renn', arm: 'both' }],
    c1: ['s6 h:bun/black t:sweater/#b5483a l:char firm:JANE_STREET', -.6, -2.6, 90, { arm: 'both', nolook: 1 }],
    c2: ['s4 h:curly/brown t:hoodie/#4a6a9a l:navy firm:JANE_STREET', 1.0, -3.4, 90, { arm: 'both', nolook: 1 }],
  },
  set(s) {
    const r = rng('rn18');
    // ground: pavement, road, grass of the town, river and its banks
    s.add(B(70, .1, 17, '#b9ae9f', 0, -.1, .5, { cast: false }), B(70, .1, 60, '#79a862', 0, -.11, -38, { cast: false }), B(70, .02, 2.4, '#55525c', 0, -.005, 3.9, { cast: false }), ...N(20, i => B(1, .012, .12, '#efe6c8', -28 + i * 3, .012, 3.9, { cast: false })));
    s.add(B(70, .03, 7, '#3f8fd0', 0, -.01, -38.5, { cast: false }), B(70, .09, .5, '#cdbf9a', 0, -.01, -34.8, { cast: false }), B(70, .09, .5, '#cdbf9a', 0, -.01, -42.2, { cast: false }));
    const waves = N(40, i => { const m = B(.8 + r() * .8, .012, .07, '#cfe8ff', (r() - .5) * 44, .025, -35.6 - r() * 5.8, { cast: false }); s.add(m); return { m, x: m.position.x }; });
    // the old brick bridge
    s.add(...N(9, i => B(1.4, .14, .9, '#a8745a', -9, .35 + .5 * sin(PI * (i + .5) / 9), -34.6 - i * .9)));
    // the town between the street and the river
    const pal = ['#e8d5b0', '#d8a48a', '#b9c9d8', '#e6c46a', '#c9d8b0', '#d8c0d8'], roofs = ['#a5492a', '#5a5f7a', '#7a3a3a', '#3f6a5a'];
    for (let j = 0; j < 4; j++) for (let i = -4; i <= 4; i++) { const x = i * 3.6 + (j % 2) * 1.6 + (r() - .5), z = -13 - j * 5 + (r() - .5); if (Math.abs(x - LX) < 4.2 && z < -25) continue; s.add(house(x, z, { w: 1.7 + r() * .7, h: 1.1 + r() * 1.1, d: 1.5, c: pal[(i + 9 + j) % 6], roof: roofs[(i + 12 + j * 3) % 4], ry: (r() - .5) * .5 })); }
    s.add(G(B(1.3, 5, 1.3, '#cbbd9e'), C(0, 1.1, 1.6, '#5a5f7a', 0, 5, 0, 4).ry(PI / 4), C(.42, .42, .05, '#f4f1ec', 0, 0, 0, 20).rx(PI / 2).at(0, 4.3, .68)).at(-7, 0, -22));
    s.add(...N(30, i => PR.tree((r() - .5) * 44, -44 - r() * 6, { h: 1.6 + r() * 1.4, c: ['#3f8f4a', '#4a9a52', '#6aa84f'][i % 3] })));
    s.add(...[[-24, -58, 13, 9], [-6, -62, 16, 11], [14, -60, 14, 10], [30, -55, 13, 8]].map(([x, z, rr, h]) => PR.mount(x, z, { r: rr, h, c: '#7d93a8', n: 8 })));
    // neighbours either side of the office, the removal van and the lamps on the street
    s.add(...[[-6.4, '#a5543c', 4.2], [7.4, '#6a7f8f', 3.6]].map(([x, c, h]) => G(B(3.4, h, 2.6, c), B(3.6, .22, 2.8, '#efe6d2', 0, h, 0), ...[0, 1].flatMap(j => [-1, 0, 1].map(k => B(.55, .8, .04, '#3a4258', k * .95, .8 + j * 1.5, 1.31)))).at(x, 0, -6.2)));
    const van = G(R(1.5, 1.5, 2.5, '#f4f1ec', 0, .35, -.3, .1), R(1.45, 1.05, .95, '#e8a32e', 0, .35, 1.45, .14), B(1.2, .42, .03, '#bfe0f0', 0, .9, 1.93), sign('REMOVALS', 1.9, .42, { bg: '#f4f1ec', font: 'InterX', c: '#22304a' }, -.78, 1.25, -.3, -PI / 2), ...[[-.72, 1.3], [.72, 1.3], [-.72, -1.1], [.72, -1.1]].map(([x, z]) => C(.32, .32, .2, '#1a1b22', 0, -.1, 0, 14).rz(PI / 2).at(x, .32, z))).at(4.1, 0, -1.4).ry(-.5);
    s.add(van, PR.post(-3.4, 2.4), ...[[2.7, -.6, .45], [3.05, -.3, .38], [2.75, -.65, .34]].map(([x, z, q], i) => crate(q, '#c8a06a', i ? '' : 'DESK 4').at(x, i === 2 ? .45 : 0, z)));
    // what is left behind: bare earth, broken pipes
    const pit = G(B(5.4, .03, 3.2, '#5a4232', 0, .002, 0, { cast: false }), B(4.8, .035, 2.7, '#3b2a22', 0, .004, 0, { cast: false }), ...N(16, i => B(.2 + r() * .3, .08 + r() * .14, .2 + r() * .3, '#6b5240', (r() - .5) * 5, .02, (r() - .5) * 2.8).ry(r() * 3)), ...[-1.6, .2, 1.7].map(x => G(C(.09, .09, .55, '#8a8f9c'), C(.11, .11, .08, '#5a5f6e', 0, .5, 0)).at(x, 0, .5 - x * .2).rz(x * .18))).at(BX, 0, BZ); s.add(pit);
    // the office: open floors with people and desks inside, so you can see who is coming along
    const off = G(), FH = 1.35, stone = '#e9dfca', trim = '#22304a';
    off.add(B(5.2, .22, 3, trim), B(5.2, 5.4, .14, '#c9bfae', 0, .22, -1.43), ...[-1, 1].map(q => B(.2, 5.4, 3, stone, q * 2.5, .22, 0)));
    for (let j = 1; j <= 4; j++) off.add(B(5.2, .13, 3, stone, 0, .09 + j * FH, 0));
    for (const x of [-.82, .82]) off.add(B(.16, 5.4, .16, stone, x, .22, 1.42));
    off.add(B(5.4, .2, 3.2, trim, 0, 5.62, 0));
    const [bg, fg] = PAL['JANE STREET'];
    off.add(G(B(4.4, 1.0, .12, '#d9a92f', 0, -.5, -.03), texq(4.25, .86, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, 'JANE STREET', w * .03, h * .1, w * .94, h * .8, { font: 'InterX', c: fg }); }, 0, 0, .04, 0, { res: 420 })).at(0, 6.34, 1.35));
    off.add(sign('JANE STREET', 1.5, .34, { bg, c: fg, font: 'InterX' }, 0, 1.33, 1.56));
    const specs = ['s2 h:side/brown t:sweater/#2f6a8a', 's5 h:bun/black t:sweater/#c8643c', 's3 h:curly/black t:sweater/#3f7a4a', 's7 h:side/blond t:sweater/#8a3a6a', 's1 h:bob/red t:sweater/#d9a92f'];
    const riders = [];
    [0, 1, 2, 3].forEach(j => [-1.62, 0, 1.62].forEach((x, i) => { if (j === 0 && i === 1) return; const y = .22 + j * FH + (j ? .0 : 0); const k = bean(specs[(i + j * 2) % 5]); k.scale.setScalar(.62); k.position.set(x + .28, y, .75); off.add(k); riders.push(k); off.add(G(B(.62, .05, .4, '#a5744a', 0, .36, 0), B(.05, .36, .36, '#7a5236', -.27, 0, 0), B(.05, .36, .36, '#7a5236', .27, 0, 0), B(.3, .2, .03, '#1c1e28', 0, .43, -.06), B(.26, .16, .01, '#7fd0ff!', 0, .45, -.04)).at(x - .34, y, .9)); off.add(crate(.26, '#c8a06a').at(x - .45, y, .2)); }));
    off.add(B(.7, 1.05, .08, '#5c361c', 0, .22, 1.3));
    s.add(off);
    // loose boxes, desks and chairs that drift along beside it
    const floaters = N(16, i => { const q = i % 2 ? 1 : -1; const m = i % 5 === 0 ? G(B(.8, .06, .5, '#a5744a', 0, .4, 0), ...[-1, 1].map(k => B(.06, .4, .44, '#7a5236', k * .34, 0, 0))) : i % 5 === 1 ? PR.swivel(0, 0) : crate(.28 + r() * .2, '#c8a06a', i % 3 ? '' : 'JS'); s.add(m); return { m, x: q * (2.9 + r() * 1.4), y: .4 + r() * 5, z: -.6 + r() * 2.4, p: r() * 9 }; });
    const chunks = N(34, i => { const m = B(.14 + r() * .24, .14 + r() * .2, .14 + r() * .24, i % 2 ? '#6b5240' : '#8a7a68'); s.add(m); return { m, x: BX + (r() - .5) * 5.4, z: BZ + (r() - .3) * 3.2, d: r() * 1.6, v: r() * 3 }; });
    const dust = N(5, i => { const d = PR.puff(12, 1.0, '#cbb9a0', { up: .8, sc: .34, sp: .7, seed: 'a' + i }); d.position.set(BX - 2.6 + i * 1.3, .15, BZ + 1.6); s.add(d); return d; });
    const thump = N(5, i => { const d = PR.puff(14, 1.5, '#d8d0bc', { up: .9, sc: .55, sp: .6, seed: 'z' + i }); d.position.set(LX - 2.8 + i * 1.4, .3, LZ + (i % 2 ? 1.6 : -1.8)); s.add(d); return d; });
    const splash = N(3, i => { const d = PR.puff(14, 1.2, '#eaf6ff', { up: 1.5, sc: .28, sp: .9, seed: 'w' + i }); d.position.set(LX - 2.5 + i * 2.5, 0, -35.2); s.add(d); return d; });
    // boxes in the arms of the people who are doing the moving
    for (const [n, lab] of [['b', 'FILES'], ['c1', 'DESK 7'], ['c2', 'KITCHEN']]) s.P[n].torso.add(crate(.36, '#c8a06a', lab).at(0, .08, .34));
    s.mark('v1', 3.2, -1.7); s.mark('v2', 2.6, -2.7); s.mark('gone', LX, LZ);
    const up0 = s.wt(6, 'lifted') - .25, fly0 = s.wt(7, 'floated') - .4, land = s.wt(7, 'river') + .5;
    const at = t => { const rise = eio((t - up0) / 1.9); const k = cl((t - fly0) / (land - fly0)), m = eio(cl(k / .85)); const hover = rise * 6.5; const y = k <= 0 ? hover : k < .68 ? lerp(6.5, 9, eio(k / .68)) : 9 * (1 - eio((k - .68) / .32)); return { x: lerp(BX, LX, m), y, z: lerp(BZ, LZ, m), yaw: PI * eio(cl((k - .15) / .6)), k, rise }; };
    s.cams.street = { eye: [.6, 2.9, 12.5], look: [-.1, 2.8, -4], fov: 42 };
    s.cams.carry = t => ({ eye: [1.0, 4.6, 6.0], look: [1.3, 1.0, -2.4], fov: 42 });
    s.cams.behind = (t, lt, k) => ({ eye: [-1.0, .75, 4.5], look: [-.3, lerp(2.2, 3.4, eio(k)), -4], fov: 46 });
    s.cams.lift = t => { const p = at(t); return { eye: [2.6, 1.1, 10.5], look: [p.x, 2.8 + p.y * .3, p.z], fov: 52 }; };
    s.cams.riders = t => { const p = at(t); return { eye: [p.x + 2.2, p.y + 2.4, p.z + 9.4], look: [p.x, p.y + 3.0, p.z], fov: 46 }; };
    s.cams.fly = t => { const p = at(t); return { eye: [p.x - 7, p.y + 11, p.z + 21], look: [p.x, p.y + 1.5, p.z - 2], fov: 44 }; };
    s.cams.landing = { eye: [-5.5, 5.5, -45], look: [LX, 2.6, LZ], fov: 46 };
    s.cams.view = (t, lt, k) => ({ eye: [LX - 4 + k * .8, 2.2, -44 + k], look: [LX, 2.7, LZ], fov: 52 });
    return (t, c) => {
      const p = at(t); off.position.set(p.x, p.y + (p.rise > 0 && p.k < 1 ? .08 * sin(t * 2.3) * p.rise : 0), p.z); off.rotation.set(p.k >= 1 ? 0 : .025 * sin(t * 1.3) * p.rise, p.yaw, p.k >= 1 ? 0 : .035 * sin(t * 1.7) * p.rise);
      pit.visible = t >= up0;
      riders.forEach((k, i) => { k.h.rotation.y = .3 * sin(t * 1.4 + i); k.b.position.y = k.y0 + (p.rise > 0 && p.k < 1 ? .05 * abs_(sin(t * 6 + i)) : 0); k.b.rotation.z = p.rise > 0 && p.k < 1 ? .12 * sin(t * 3 + i * 2) : 0; });
      floaters.forEach((f, i) => { const on = t >= up0 + .3; f.m.visible = on; if (!on) return; const q = eio((t - up0 - .3) / 1.6), near = p.k >= 1; const land_ = near ? eio((t - land) / .6) : 0; f.m.position.set(p.x + f.x * (.55 + .45 * q), lerp((p.y + f.y) * q + .1 * sin(t * 2 + f.p), 0, land_), p.z + f.z); f.m.rotation.set(near ? 0 : .3 * sin(t + f.p), f.p + (near ? 0 : t * .4), near ? 0 : .25 * sin(t * 1.2 + f.p)); });
      chunks.forEach(o => { const d = t - up0 - o.d; o.m.visible = d > 0; if (d <= 0) return; const y = Math.max(.08, 1.2 + o.v * d - 4.5 * d * d); o.m.position.set(o.x, y, o.z + .4 * Math.min(d, 1)); const u = y > .09 ? d : 1; o.m.rotation.set(u * 4, 0, u * 3); });
      dust.forEach(d => { const q = t - up0; d.visible = q >= 0 && q < 3.2; if (d.visible) d.run(q * .55, 1); });
      thump.forEach(d => { const q = t - land + .15; d.visible = q >= 0 && q < 3; if (d.visible) d.run(q * .55, 1); });
      splash.forEach(d => { const q = t - land + .05; d.visible = q >= 0 && q < 1.8; if (d.visible) d.run(q * .8, 1); });
      waves.forEach((w, i) => { w.m.position.x = w.x + .5 * sin(t * .8 + i); });
    };
  },
  shots: `
1 cam street static | c1:walk>v1~6, c2:walk>v2~7 | #tick
2 cam carry push long | - | #tick@boxes
3 mcu b push long | b:smile | #pop@box
4 low renn orbit long f26 | renn:flat, b:sus | #ding@pockets
5 cam behind static | renn:turn>176, b:sus | #wind:.6@looked ; #riser:.5@building
6 cam lift long | b:shock+gasp2 | !up@lifted ; #rumble@lifted ; #crash:.7@lifted ; #boom@lifted
.@Boxes cam riders push long | - | #whoosh ; #creak@people
7 cam fly long | - | #wind@floated ; #whoosh:.7@across
.@landed cam landing shake long | - | #boom@river ; #splash@river ; #thud@river
8 mcu b long | renn:turn>14, b:tired+droop | #wah:.5
9 xcu renn static dutch long d1.18 | renn:smug | #ding
10 cam view long | - | #harp:.6
`,
};
function abs_(x) { return Math.abs(x); }
export default D;
