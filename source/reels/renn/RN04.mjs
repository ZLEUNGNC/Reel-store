// RN04: an interview room at the top of a stone tower. While Renn looks for a weakness, the village in the window goes through a whole year.
import { PR, G, B, R, C, S, T, D as disc, poly, sign, texq, block, N, sin, cos, PI, TAU, cl, lerp, eio, eo, back, rng, shade, bake } from '../../core/base2.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const ZB = -2.3, WW = 1.55, SILL = .6, TOP = 3.3, GY = -4.6;   // back wall, half the window, its foot and head, the village far below
const D = {};
D.RN04 = {
  mood: 'office', look: { key: [1.2, 1.04, .86] }, title: 'WHAT\'S RENN\'S\n*WEAKNESS?*', music: 'renn*.45',
  end: { mode: 'hire', who: 'renn,int', arm: ['inpockets', 'clap'] }, stk: { q: 'What\'s your biggest weakness?' },
  cast: { renn: [RENN, -.92, .1, 68, { to: 'int', arm: 'inpockets', base: 'sit', seat: .5, x: 'flat' }], int: ['s5 h:bun/black t:suit/navy/white/#d9a92f l:navy lash ear:gold f:black firm:GOLDMAN_SACHS', .92, .1, -68, { to: 'renn', base: 'sit', seat: .5, arm: 'desk' }] },
  set(s) {
    const r = rng('rn4'), wood = '#7a4f30';
    s.add(PR.planks(7, 4.6, '#8a5a38', { n: 16 }).at(0, 0, 0));
    // the tower wall, block by block, leaving the big arched window
    const L = []; const col = ['#b8a890', '#c6b69c', '#ab9b86', '#bfae96'];
    for (let j = 0; j < 20; j++) { const y = j * .3, off = (j % 2) * .3; for (let x = -3.9 + off; x < 3.9; x += .6) { let a = x - .3, b = x + .3; const half = y + .15 > TOP - .75 ? WW * Math.sqrt(Math.max(0, 1 - ((y + .15 - (TOP - .75)) / .78) ** 2)) : WW; const open = y + .15 > SILL && y + .15 < TOP; const push = (p, q) => { if (q - p > .03) L.push([q - p - .014, .288, .34, col[((j * 3 + Math.round((x + 4) * 5)) % 4)], (p + q) / 2, y, ZB]); }; if (!open || b <= -half || a >= half) push(a, b); else { if (a < -half) push(a, -half); if (b > half) push(half, b); } } }
    const wall = bake(L); wall.isWall = true; s.add(wall);
    s.add(B(WW * 2 + .24, .1, .5, '#d8cab0', 0, SILL - .1, ZB + .06), ...[-.52, .52].map(x => B(.045, TOP - SILL - .1, .06, '#4a2e1c', x, SILL, ZB)), B(WW * 2, .045, .06, '#4a2e1c', 0, 2.45, ZB), ...[-1, 1].map(q => B(.34, 6, 3.4, '#a89880', q * 3.4, 0, -.6)), B(7.4, .22, .3, '#4a2e1c', 0, 4.55, ZB + .3), ...[-1.9, 1.9].map(q => G(B(.1, .26, .1, '#3a2a20'), PR.flame(.2).at(0, .26, 0)).at(q, 1.9, ZB + .24)));
    // the firm over the window
    const [bg, fg] = PAL['GOLDMAN SACHS'];
    s.add(G(B(1.86, .66, .06, '#d9a92f', 0, -.33, -.02), B(1.74, .54, .08, bg, 0, -.27, 0), texq(1.55, .46, (g, w, h) => block(g, 'GOLDMAN SACHS', 0, 0, w, h, { font: 'Serif', c: fg }), 0, 0, .045, 0, { cut: true, res: 520 })).at(0, 3.72, ZB + .22));
    // ---- the village, a long way down
    const skies = [['#9fb4d0', '#e8eef8'], ['#6fb2f0', '#dff3ff'], ['#e9a45c', '#ffe4b0']].map(([a, b]) => { const q = texq(60, 34, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(.72, b); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, 0, 3, -42, 0, { res: 12, glow: true }); s.add(q); return q; });
    s.add(B(34, .1, 40, '#6fae52', 0, GY - .1, -22, { cast: false }), ...[[-9, -34, 8, '#5f9a50'], [2, -38, 10, '#548c4a'], [12, -33, 7, '#6aa656']].map(([x, z, rr, c]) => S(rr, c, x, GY - rr * .55, z, 2)));
    const caps = [], snowy = [];
    const patch = (x, z, rr, y = GY + .02) => { const m = G(disc(rr, '#f2f6fd', 0, 0, 0, 18).rx(-PI / 2)).at(x, y, z); s.add(m); snowy.push(m); };
    for (let i = 0; i < 80; i++) patch(-11 + (i % 10) * 2.4 + r() * 1.2, -4 - Math.floor(i / 10) * 4 - r() * 2, 2.3 + r() * .9, GY + .02 + (i % 7) * .004);
    s.add(...[[-9, -34, 8], [2, -38, 10], [12, -33, 7]].map(([x, z, rr]) => { const m = G(S(rr * .46, '#eef3fb', 0, 0, 0, 2)).at(x, GY + rr * .08, z + rr * .1); snowy.push(m); return m; }));
    [[-4.6, -9, '#e8d5b0', '#a5492a'], [-1.9, -12.5, '#d8e2ea', '#6a3f8a'], [2.6, -11, '#f0dcc0', '#2f5f8a'], [4.9, -15, '#e8c9a8', '#a5492a'], [-5.6, -17, '#f4ead8', '#3f6f4a'], [.6, -18.5, '#e8d5b0', '#8a3a3a'], [-2.6, -23, '#d8e2ea', '#a5492a'], [3.4, -24, '#f0dcc0', '#6a3f8a'], [-7.5, -26, '#e8c9a8', '#2f5f8a'], [7.6, -22, '#f4ead8', '#a5492a']].forEach(([x, z, c, rc], i) => {
      const h = 1.3 + (i % 3) * .3; const g = G(B(2, h, 1.6, c), poly([[-1.15, 0], [1.15, 0], [0, .95]], 1.8, rc, 0, h, 0), B(.4, .7, .05, '#5c361c', -.4, 0, .81), ...[.2, .65].map(wx => B(.3, .3, .05, '#ffd98a!', wx, h * .45, .81)), B(.26, .55, .26, '#8a7a70', .55, h + .35, 0)).at(x, GY, z).ry((i % 3 - 1) * .3); const cap = G(poly([[-1.22, -.04], [1.22, -.04], [0, 1.02]], 1.9, '#f4f8ff', 0, 0, .02)).at(0, h + .06, 0); g.add(cap); caps.push(cap); s.add(g); });
    s.add(G(B(1.1, 4.2, 1.1, '#cfc2ac'), C(0, .85, 2.2, '#4a5a7a', 0, 4.2, 0, 8), disc(.3, '#fffdf7', 0, 3.4, .57, 18)).at(-3.4, GY, -27));
    // the trees: one big one right outside the window, and smaller ones between the houses
    const crown = [], blossom = [], fruit = [];
    const tree = (x, z, h, rr, na, ar) => { s.add(G(C(rr * .1, rr * .18, h, '#6b4a30', 0, 0, 0, 8), ...N(7, i => { const a = i * 2.4; return G(C(rr * .03, rr * .06, rr * 1.05, '#6b4a30', 0, 0, 0, 6)).at(0, h - rr * .5 + (i % 3) * rr * .2, 0).rz(sin(a) * .95).rx(cos(a) * .7); })).at(x, GY, z));
      const cy = GY + h + rr * .25; const blob = N(9, i => { const a = i * 2.4, q = i ? .68 : 0; return [cos(a) * rr * q, (i ? ((i % 4) - 1.5) * rr * .28 : rr * .2), sin(a) * rr * q * .6, rr * (i ? .5 : .72)]; });
      for (const [a, b, c, d] of blob) { const lf = G(S(d, (crown.length % 2) ? '#3f8f4a' : '#4fa356', 0, 0, 0, 1)).at(x + a, cy + b, z + c); s.add(lf); crown.push(lf); const bl = G(...N(12, k => S(d * .17, k % 3 ? '#ffc4dc' : '#ffffff', sin(k * 2.1) * d * .9, cos(k * 1.3) * d * .9, Math.abs(cos(k * 2.1)) * d * .75, 0))).at(x + a, cy + b, z + c); s.add(bl); blossom.push(bl); s.add(G(C(d * .0, d * .42, d * .3, '#f4f8ff', 0, 0, 0, 8)).at(x + a, cy + b - d * .1, z + c)); snowy.push(s.scene.children[s.scene.children.length - 1]); }
      for (let i = 0; i < na; i++) { const a = -1.35 + 2.7 * ((i * 7) % na) / na, b = -.7 + 1.35 * ((i * 3) % na) / na; const m = G(S(ar, '#e02a30', 0, 0, 0, 1), C(ar * .08, ar * .08, ar * .7, '#4a2e1c', 0, ar * .8, 0, 4)).at(x + sin(a) * rr * 1.1, cy + b * rr * .75, z + cos(a) * rr * 1.05); s.add(m); fruit.push(m); } };
    tree(.12, -6.4, 5.0, 1.15, 22, .12); tree(-2.6, -8.6, 2.6, .85, 8, .12); tree(2.5, -8, 2.3, .8, 8, .12); tree(-.9, -15, 2, .9, 5, .13); tree(5.8, -10.5, 2.2, .9, 5, .13);
    const flakes = N(130, () => { const m = S(.035, '#ffffff', 0, 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 9, y: r() * 8, z: -3 - r() * 9, v: .5 + r() * .5, p: r() * 9 }; });
    // ---- the desk, Renn's plain chair, and the three chairs of the interviewer
    s.add(G(R(1.25, .07, .72, '#5c3a24', 0, .7, 0, .02), ...[-1, 1].map(q => B(.09, .7, .62, '#4a2e1c', q * .55, 0, 0))).at(0, 0, .1), R(.26, .012, .19, '#fffdf7', -.2, .775, .14, .004));
    const ch = (c, back, { gold, arms } = {}) => { const k = gold ? '#e0b23a' : shade(c, .8); return G(R(.52, .08, .5, c, 0, .42, 0, .03), ...[-1, 1].flatMap(x => [-1, 1].map(z => B(.06, .42, .06, k, x * .22, 0, z * .21))), R(gold ? .7 : .52, back, .09, gold ? '#e0b23a' : c, 0, .46, -.27, .04), gold ? R(.52, back - .16, .05, '#b5283a', 0, .54, -.215, .03) : null, gold ? [...[-1, 0, 1].map(x => S(x ? .08 : .12, '#e0b23a', x * .32, .46 + back + (x ? .04 : .09), -.27, 1)), S(.05, '#e0383e', 0, .46 + back + .24, -.27, 1)] : null, arms ? [-1, 1].map(x => G(R(.09, .08, .5, k, 0, .66, -.02, .03), B(.07, .2, .07, k, 0, .48, .18)).at(x * .31, 0, 0)) : null); };
    s.add(ch('#8a6a48', .42).at(-1.0, 0, .08).ry(68 * PI / 180));
    const seats = [ch('#9a7a58', .42), ch('#3a2226', 1.05, { arms: 1 }), ch('#e0b23a', 1.45, { gold: 1, arms: 1 })].map(g => { g.position.set(1.0, 0, .08); g.rotation.y = -68 * PI / 180; s.add(g); return g; });
    // the sign on the desk, grander each time
    const plate = (tx, w, h, bgc, c, font, rim) => { const g = G(B(w + .05, h + .05, .05, rim, 0, 0, -.012), sign(tx, w, h, { bg: bgc, c, font, d: .03, pad: .14 }, 0, h / 2 + .025, .02), B(w * .8, .03, .13, rim, 0, -.02, 0)); g.position.set(.44, .79, .45); g.rotation.y = -.12; s.add(g); return g; };
    const plates = [plate('INTERN', .36, .11, '#e8d5b0', '#3b2a20', 'InterX', '#8a6a48'), plate('DIRECTOR', .5, .15, '#f4f1ec', '#1b1626', 'Serif', '#8a93a3'), plate('PARTNER', .66, .21, '#1b1626', '#ffd23f', 'Serif', '#e0b23a')];
    const sparks = N(16, () => { const m = S(.022, '#ffe27a!', 0, 0, 0, 0); s.add(m); return m; });
    // the chair Goldman keeps for him
    const held = G(ch('#2f5bff', .9), sign('HELD FOR\nRENN', .62, .36, { bg: '#fffdf7', font: 'InterX', b: .06 }, 0, 1.0, -.19)).at(.05, 0, 1.45); s.add(held);
    const web = G(...N(5, i => B(.004, .5, .004, '#eef2f8', 0, 0, 0).at(0, 0, 0).rz(-1.9 + i * .3)), ...[.16, .3, .44].map(rr => T(rr, .003, '#eef2f8', 0, 0, 0, 10, {}, 1.2).rz(PI * .9))).at(.36, 1.36, 1.3); s.add(web);
    s.mark('win', .2, -6, 0, -1.2);
    // cameras
    const t0 = s.wt(1, 'town'), t1 = s.wt(1, 'weakness');
    s.cams.start = t => { const k = eio((t - t0) / (t1 - t0 + .4)); return { eye: [lerp(.25, 0, k), lerp(1.55, 2.3, k), lerp(2.4, 6.4, k)], look: [lerp(-.72, 0, k), lerp(1.2, 1.75, k), lerp(.05, -1.2, k)], fov: 40, deep: lerp(3, 34, k) }; };
    s.cams.room = { deep: 34, eye: [0, 2.3, 6.2], look: [0, 1.85, -.6], fov: 40 };
    s.cams.view = { deep: 34, eye: [0, 2.1, 3.6], look: [0, .9, -5], fov: 36 };
    s.cams.shoulder = { deep: 34, eye: [-1.85, 1.9, 2.15], look: [-.25, 1.0, -3], fov: 40 };
    s.cams.boss = { eye: [-.45, 1.9, 4.5], look: [.62, 1.22, .15], fov: 37 };
    s.cams.kept = { eye: [-.3, 1.75, 4.9], look: [.05, .95, 1.2], fov: 32 };
    return (t, c) => {
      // the year: snow lies, melts; blossom, leaves, apples; snow again
      const melt = c.k('melt', 1.1), leaf = c.k('leaf', .7), app = c.cue('apple'), ret = c.k('snow', .8), snow = Math.max(1 - melt, ret);
      snowy.forEach((m, i) => { const k = cl(snow * 1.5 - (i % 5) * .1); m.visible = k > .02; m.scale.setScalar(Math.max(.01, k)); }); caps.forEach((m, i) => { const k = cl(snow * 1.4 - (i % 3) * .13); m.visible = k > .02; m.scale.set(1, Math.max(.01, k), 1); });
      const bl = c.cue('bloom'); blossom.forEach((m, i) => { const k = bl < 0 ? 0 : back((bl - (i % 9) * .03) / .3) * (1 - leaf) * (1 - ret); m.visible = k > .03; m.scale.setScalar(Math.max(.01, k)); });
      crown.forEach((m, i) => { const k = leaf * (1 - ret); m.visible = k > .03; m.scale.setScalar(Math.max(.01, back(k))); });
      fruit.forEach((m, i) => { const k = app < 0 ? 0 : back((app - (i % 11) * .045) / .22) * (1 - ret); m.visible = k > .03; m.scale.setScalar(Math.max(.01, k)); });
      skies[0].visible = snow > .5; skies[2].visible = !skies[0].visible && app >= 0; skies[1].visible = !skies[0].visible && !skies[2].visible;
      flakes.forEach(o => { o.m.visible = snow > .7; o.m.position.set(o.x + .2 * sin(t + o.p), ((o.y - t * o.v) % 8 + 8) % 8 - 4.4, o.z); });
      // promotions
      const lv = c.on('up2') ? 2 : c.on('up1') ? 1 : 0, q = c.cue(lv === 2 ? 'up2' : 'up1'), pop = lv ? back(q / .28) : 1;
      seats.forEach((g, i) => { g.visible = i === lv; g.scale.setScalar(i === lv ? Math.max(.01, pop) : 1); }); plates.forEach((g, i) => { g.visible = i === lv; g.scale.setScalar(i === lv ? Math.max(.01, pop) : 1); });
      sparks.forEach((m, i) => { const a = i / 16 * TAU, d = .25 + q * 1.3; m.visible = lv > 0 && q >= 0 && q < .55; m.position.set(1.05 + cos(a) * d * .8, 1.35 + sin(a) * d, .15); m.scale.setScalar(Math.max(.01, 1 - q / .55)); });
      held.visible = c.on('held'); web.visible = c.on('web'); web.scale.setScalar(Math.max(.01, eo(c.cue('web') / .5)));
      const p = s.P.renn; p.straw.rotation.x = c.cue('twitch') >= 0 && c.cue('twitch') < .7 ? -.14 * sin(c.cue('twitch') * 17) * (1 - c.cue('twitch') / .7) : 0;
    };
  },
  shots: `
1 cam start static | renn:flat, int:smile+desk | #wind:.6
2 cam room push | int:happy+desk | #tick@Sachs ; #ding@round
3 cu int push | int:smile+steeple | #paper
4 cu renn push | renn:flat | #tick@second
5 cam shoulder push | renn:look>win+side34, int:sus+desk | !twitch@one ; #clock@looked
6 cam view static | - | !melt@melted ; #harp:.7@melted
.@trees cam view static | - | !bloom ; !leaf@grew-0 ; #spark
.@apples cam view push | - | !apple ; #pop ; #pop@+0.25
.@came cam view static | - | !snow ; #wind@snow
7 cam boss push | int:proud+desk | !up1@promoted ; #fanfare@promoted
.@Twice cam boss crash | int:smug+steeple | !up2 ; #level ; #fanfare
8 cu int d1.2 crash | int:tired+desk | #squeak
9 cu renn push | renn:flat+side34+look>win | !twitch@looking ; #ding
10 cam kept push | int:sad+desk, renn:look>int | !held ; #thud@holding
.@Just cam kept crash | - | !web ; #creak
11 cu renn | renn:smug+level | #tick
12 mcu int | int:worry+chin | #wah:.6
`.replace('!leaf@grew-0', '!leaf@grew'),
};
export default D;
