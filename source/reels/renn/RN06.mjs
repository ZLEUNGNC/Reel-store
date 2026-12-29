// RN06 NEVER GIVE RENN TWO EGGS. A town square under a hundred-floor tower. The egg is fine. The pavement is not.
import { PR, G, B, R, C, S, T, D, poly, texq, block, rod, setRod, bake, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, vis } from '../../core/base2.mjs';
import { RENN } from './_renn.mjs';

const INK = '#1b1626', H_ = 24, PZ = 1.85, PX = .3;   // tower height, and the spot on the pavement where the egg comes down
const GC = ['#4285f4', '#ea4335', '#fbbc05', '#4285f4', '#34a853', '#ea4335'];
const gsign = (w, x, y, z) => G(B(w + .14, w * .34 + .14, .08, '#2a2d36', 0, -.07, -.04), texq(w, w * .34, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.font = `${H * .72}px InterX`; g.textBaseline = 'middle'; g.textAlign = 'left'; const s = 'Google'; let X = (W - g.measureText(s).width) / 2; [...s].forEach((ch, i) => { g.fillStyle = GC[i]; g.fillText(ch, X, H * .5); X += g.measureText(ch).width; }); }, 0, w * .17, .005, 0, { res: 500 })).at(x, y, z);
const plate = (tx, w, h, x, y, z, bg = '#fff3d2', c = INK) => G(B(w + .06, h + .06, .05, '#6b4a30', 0, -h / 2 - .03, -.03), texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); block(g, tx, W * .06, H * .08, W * .88, H * .84, { font: 'InterX', c }); }, 0, 0, .002, 0, { res: 360 })).at(x, y, z);
const egg = (r = .12) => G(S(r, '#f3dcb8', 0, 0, 0, 2).sc(1, 1.32, 1));
const house = (x, z, w, h, c, roof, ry = 0) => G(B(w, h, 1.3, c), poly([[-w / 2 - .12, 0], [w / 2 + .12, 0], [0, w * .45]], 1.5, roof, 0, h, 0), B(.36, .68, .04, '#5b3f2a', -w * .2, 0, .66), ...[[-.26, .68], [.26, .68], [.24, .26]].map(([a, b]) => G(B(.36, .4, .03, '#6b4a30', 0, -.02, 0), B(.28, .32, .04, '#bfe0f0', 0, .02, .005), B(.02, .32, .05, '#6b4a30', 0, .02, .01)).at(w * a, h * b - .16, .66))).at(x, 0, z).ry(ry);

export default { RN06: {
  mood: 'day', title: 'NEVER GIVE RENN\n*TWO EGGS*', music: 'renn*.45', look: { key: [1.3, 1.18, .98] },
  end: { mode: 'hire', who: 'renn,ex', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { q: 'A hundred floors, two eggs. How many drops?' },
  cast: {
    renn: [RENN, .5, 2.25, -22, { arm: 'inpockets', x: 'flat', to: 'ex' }],
    ex: ['s3 h:mop/sand t:hoodie/royal l:tan f:white g lan:royal/GOOGLE', -.75, 2.15, 30, { to: 'renn' }],
  },
  set(s) {
    // ---- the square: cobbles, with a disc of loose slabs where the egg will land
    s.add(PR.floor(16, 16, '#a39a8d'));
    const r = rng('rn06'); const cob = []; for (let i = -12; i <= 12; i++) for (let j = -4; j <= 16; j++) { const x = i * .5 + (j % 2) * .25, z = j * .42; if (Math.hypot(x - PX, z - PZ) < 1.2 || (abs(x) < 1.4 && z < .1)) continue; cob.push([.44, .012, .36, ['#b3a998', '#9b9284', '#aca291'][(r() * 3) | 0], x, 0, z]); } s.add(bake(cob, { cast: false }));
    const slabs = []; for (let ring = 0; ring < 4; ring++) { const n = [1, 7, 12, 18][ring], rr_ = [0, .34, .66, .99][ring]; for (let i = 0; i < n; i++) { const a = i / n * TAU + ring * .3; const m = B(ring ? rr_ * TAU / n * .88 : .42, .05, ring ? .29 : .42, ['#b3a998', '#9b9284', '#aca291'][(i + ring) % 3], 0, 0, 0); const g = G(m).at(PX + cos(a) * rr_, -.028, PZ + sin(a) * rr_); g.ry(-a + PI / 2); g.keep = 1; s.add(g); slabs.push({ g, a, rad: rr_, ring }); } }
    // the crater: a dark bowl, a lip of broken paving and long cracks running off
    const pit = G(D(.92, '#4a4038', 0, .028, 0, 28).rx(-PI / 2), D(.62, '#342c27', 0, .03, 0, 24).rx(-PI / 2), D(.3, '#231d1a', 0, .032, 0, 20).rx(-PI / 2)).at(PX, 0, PZ); s.add(pit);
    const cr = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + .2; let p = [cos(a) * .9, .03, sin(a) * .9]; for (let k = 0; k < 3; k++) { const q = [cos(a + (k % 2 ? .12 : -.12)) * (1.15 + k * .3), .03, sin(a + (k % 2 ? .12 : -.12)) * (1.15 + k * .3)]; const m = rod(p, q, .03 - k * .007, '#2b241f'); m.position.x += PX; m.position.z += PZ; s.add(m); cr.push(m); p = q; } }
    const chunks = N(30, i => { const k = .06 + (i % 4) * .03; const m = B(k * 1.4, k, k, i % 3 ? '#8d8476' : '#6f665a', 0, 0, 0); m.keep = 1; s.add(m); return m; });
    const dust = N(16, () => { const m = S(.2, '#d8cfbe@.55', 0, 0, 0, 1, { cast: false }); m.keep = 1; s.add(m); return m; });
    // ---- the tower
    const tw = [[2.3, H_, 1.6, '#c9a47c', 0, 0, -.9]]; for (let f = 1; f < 100; f += 3) { const y = f * H_ / 100; tw.push([2.42, .05, 1.72, '#a9845e', 0, y - .06, -.9]); for (let k = 0; k < 4; k++) tw.push([.22, .36, .03, (f + k * 7) % 5 ? '#7fb6e0' : '#ffd98a', -.42 + k * .42, y + .12, -.09]); }
    for (let k = 0; k <= 4; k++) tw.push([.3, .5, .3, '#c9a47c', -1.0 + k * .5, H_ + .01, -1.55]);
    const tower = bake(tw); tower.keep = 1; s.add(tower);
    for (let f = 10; f <= 100; f += 10) s.add(plate(String(f), .56, .36, -.84, f * H_ / 100 - .2, -.04));
    s.add(plate('FLOOR 100', 1.3, .34, 0, H_ + .42, -.1), poly([[-1.25, 0], [1.25, 0], [0, .9]], 1.7, '#8a3b2f', 0, H_ + .72, -.9));
    s.add(G(B(1.0, 1.35, .06, '#5b3f2a'), B(.04, 1.35, .02, INK, 0, 0, .035), ...[-.12, .12].map(q => S(.035, '#d9a92f', q, .65, .05, 1))).at(.35, 0, -.09), gsign(1.35, .3, 1.85, -.02));
    // the drop ledge at the very top
    s.add(B(1.3, .12, 1.45, '#8d6a48', PX - .05, H_ - .12, .62), ...[-.66, .56].map(x => rod([PX + x, H_ - .5, -.1], [PX + x, H_ - .12, .9], .04, '#6b4a30')), ...[-.66, .57].flatMap(x => [rod([PX + x, H_, -.05], [PX + x, H_ + .45, -.05], .025, '#6b4a30'), rod([PX + x, H_, .6], [PX + x, H_ + .45, .6], .025, '#6b4a30'), rod([PX + x, H_ + .45, -.05], [PX + x, H_ + .45, .6], .025, '#6b4a30')]));
    // ---- round the square
    s.add(house(-3.6, -1.4, 1.9, 2.4, '#e8d5b0', '#a5492a', .35), house(3.5, -1.7, 1.8, 3.0, '#c9d8e8', '#4d5564', -.35), house(-6.0, -2.8, 2.2, 3.6, '#e8b8a0', '#6b4128', .3), house(6.0, -3.0, 2.0, 2.6, '#cfe0b8', '#8a3b2f', -.3), house(-1.9, -5.5, 2.4, 4.0, '#d8c6e0', '#4d5564'), house(2.4, -6, 2.6, 3.2, '#f0d8a0', '#a5492a'));
    s.add(...[[-4.6, -3, 6], [4.8, -4, 5], [-9, -8, 9], [8, -9, 11], [0, -12, 8], [-4, -10, 7], [4.5, -11, 6]].map(([x, z, h], i) => PR.tower(x, z - 3, { w: 2, d: 1.5, h, c: ['#b98f74', '#9aa8bd', '#c8b49a'][i % 3], win_: '#dff0ff', seed: i, top: 'spire' })));
    s.add(N(3, i => PR.cloud(-7 + i * 6.5, 8 + i * 5.5, -12, 1.5 - i * .15)));
    const fx = G(C(.62, .7, .28, '#8a8f9c', 0, 0, 0, 16), C(.52, .52, .02, '#5fa8d8', 0, .28, 0, 16), C(.1, .14, .55, '#8a8f9c', 0, .28, 0, 10), C(.3, .1, .14, '#8a8f9c', 0, .8, 0, 12), S(.09, '#bfe4f6', 0, 1.06, 0, 1)).at(-2.45, 0, .5); s.add(fx);
    // the cafe cart with the stove, for breakfast
    const cart = G(R(1.0, .72, .6, '#2f7f86', 0, .12, 0, .04), B(1.1, .05, .7, '#e9e2d2', 0, .84, 0), ...[-.4, .4].map(x => T(.13, .035, INK, x, .13, .33, 14)), B(.5, .05, .42, '#2a2b33', -.14, .89, .03), ...[.34, .4].map(x => egg(.06).at(x, .97, -.12))).at(2.35, 0, 1.15); s.add(cart);
    const pan = G(C(.2, .17, .055, '#3a3d48', 0, 0, 0, 20), C(.175, .175, .01, '#14161e', 0, .05, 0, 20), R(.3, .03, .06, INK, .34, .02, 0, .012), C(.11, .12, .014, '#fffdf7', -.01, .058, .01, 10), C(.085, .09, .012, '#fffdf7', .06, .06, -.04, 8), S(.052, '#ffb81f', -.02, .075, .03, 1).sc(1, .6, 1)).at(2.21, .94, 1.18); s.prop('pan', pan);
    const steam = N(7, () => { const m = S(.045, '#ffffff@.45', 0, 0, 0, 1, { cast: false }); m.keep = 1; s.add(m); return m; });
    const bg = [['s5 h:bun/black t:sweater/wine l:char', -2.0, .7], ['s2 h:curly/ginger t:shirt/mint l:navy', -2.6, 1.7], ['s6 h:crop/black t:hoodie/yellow l:black', 2.0, -.1]].map(([sp, x, z]) => s.extra(sp, x, z, Math.atan2(PX - x, PZ - z) / PI * 180, {}));
    // ---- the eggs, and the fourteen-drop board
    const e1 = s.prop('e1', egg(.085), [0, .09, .02, 0, 0, 0, 1]); const e2 = s.prop('e2', egg(.085), [0, .09, .02, 0, 0, 0, 1]);
    const fall = s.prop('fall', egg(.14)); fall.keep = 1;
    const board = s.prop('bd', G(...[-.42, .42].map(x => rod([x, 0, -.2], [x * .8, 1.7, 0], .03, '#6b4a30')), R(1.15, .9, .05, '#23483c', 0, .72, .02, .02), texq(1.05, .8, (g, W, H) => { block(g, 'WORST CASE', W * .05, H * .03, W * .9, H * .17, { font: 'Marker', c: '#f6f4e8' }); block(g, '14', W * .2, H * .2, W * .6, H * .47, { font: 'Marker', c: '#ffd23f' }); block(g, 'DROPS', W * .1, H * .68, W * .8, H * .2, { font: 'Marker', c: '#f6f4e8' }); }, 0, 1.17, .052, 0, { cut: true, res: 560 }))).at(-1.75, 0, 1.5); board.rotation.y = .3;

    s.mark('top', PX - .12, 1.02, 8, H_); s.mark('side', 1.62, 1.75, -48); s.mark('stall', 2.3, .62, -6); s.mark('exc', -1.2, 1.55, 55); s.mark('exb', 1.3, 1.2, 30);
    s.cams.wide = { eye: [.2, 2.3, 9.0], look: [0, 1.55, .6], fov: 40 };
    s.cams.tall = (t, lt, k) => { const q = eio(cl((lt - .15) / Math.max(1.6, s.wt(4) - s.wt(3) - .5))); const y = lerp(1.6, H_ - .2, q); return { eye: [lerp(.9, 1.6, q), y + .4, lerp(9.4, 8.4, q)], look: [0, y + .2, -.4], fov: 40 }; };
    s.cams.ledge = { eye: [PX + 2.0, H_ + 1.9, 6.2], look: [PX, H_ + .55, .9], fov: 38 };
    const t0 = s.wt(5, 'dropped'), t1 = s.wt(6) + .15;   // let go, and touchdown
    const eggY = t => { const k = cl((t - t0) / (t1 - t0)); return lerp(H_ + .7, .2, k * k * .55 + k * .45); };
    s.cams.plunge = (t) => { const y = Math.max(eggY(t), .9); return { eye: [PX + 1.1, y + .7, 5.6], look: [PX - .25, y - .25, PZ - .6], fov: 40 }; };
    s.cams.egg = { eye: [PX + .5, .95, PZ + 2.5], look: [PX, .3, PZ], fov: 30 };
    s.cams.pit = { eye: [PX + .5, 4.6, PZ + 5.4], look: [PX, .25, PZ - .2], fov: 40 };
    s.cams.pan = { eye: [2.7, 2.35, 4.6], look: [2.28, 1.02, 1.0], fov: 31 };
    return (t, c) => {
      const h = c.cue('boom'), hit = h >= 0, rest = t >= t1;
      // the egg in the air, then on the ground, perfectly whole
      const shown = t >= t0 - .02; fall.visible = shown; e2.visible = !c.on('letgo'); e1.visible = !c.on('pan');
      if (shown) { const k = cl((t - t0) / (t1 - t0)); fall.position.set(PX, eggY(t), lerp(1.55, PZ, eo(k * 3))); if (rest) fall.position.set(PX, hit ? .17 + .08 * abs(sin(cl(h / .35) * PI)) * (h < .35 ? 1 : 0) : .19, PZ); fall.rotation.set(0, 0, rest ? 0 : (t - t0) * 9); }
      slabs.forEach(o => { const k = hit ? eo(h / .28) : 0; const out = o.ring === 3 ? 1.08 : o.ring === 2 ? 1.02 : 1; o.g.position.set(PX + cos(o.a) * o.rad * lerp(1, out, k), -.028 + k * (o.ring === 3 ? .09 : o.ring === 2 ? -.02 : 0), PZ + sin(o.a) * o.rad * lerp(1, out, k)); o.g.rotation.x = k * (o.ring === 3 ? -.75 : o.ring === 2 ? .35 : 0); o.g.visible = !hit || o.ring > 1; });
      pit.visible = hit; cr.forEach((m, i) => { m.visible = hit && h > (i % 3) * .07; });
      chunks.forEach((m, i) => { const a = i * 2.4, v = .9 + (i % 5) * .35, up = 2.2 + (i % 7) * .55, q = hit ? h : 0; const land = 2 * up / 9; const w = Math.min(q, land); m.visible = hit; m.position.set(PX + cos(a) * (.5 + v * w), Math.max(.02, up * w - 4.5 * w * w), PZ + sin(a) * (.5 + v * w)); m.rotation.set(w * 9 + i, i, w * 7); });
      dust.forEach((m, i) => { const q = hit ? h / 1.3 : -1; m.visible = q >= 0 && q < 1; const a = i / 16 * TAU; m.position.set(PX + cos(a) * (.8 + q * 1.5), .15 + q * .5, PZ + sin(a) * (.8 + q * 1.5)); m.scale.setScalar(Math.max(.01, (.6 + q) * (1 - q) * 1.4)); });
      bg.forEach(b => { b.visible = true; });
      steam.forEach((m, i) => { const k = (t * .7 + i / 7) % 1; m.visible = !!c.on('pan'); m.position.set(2.2 + .06 * sin(i * 3 + t * 2), 1.08 + k * .5, 1.18); m.scale.setScalar(.5 + k); });
      const straw = s.P.renn.straw; if (straw) { const tw_ = c.cue('twitch'); straw.rotation.x = tw_ >= 0 && tw_ < .7 ? .13 * sin(tw_ * 22) * (1 - tw_ / .7) : 0; }
    };
  },
  shots: `
1 two renn,ex y-6 d1.12 push | ex:smile+hold=e2+holdL=e1+present, renn:flat+inpockets | #pop@eggs
2 wide static | ex:happy+hold=e2+holdL=e1+present | #pop
.@puzzle cu ex crash | ex:smug | #ding
3 cam tall long | - | #riser:.7 ; pop:100 FLOORS~white~330~120@hundred ; pop:2 EGGS~yellow~470~120@Two
.@Find cam tall long | - | pop:WHERE DOES IT BREAK?~white~330~90@Find
4 ins bd p6 d1.05 push | - | #chalk ; #ding@fourteen
.@at cu renn crash | renn:bored | !twitch ; #tick
5 cam ledge static | renn:at>top+flat+inpockets, ex:at>exc+rest+neutral+look>up | #wind
.@And cam ledge push | renn:inpockets+look>down | #click
.@dropped cam plunge long | renn:flat+inpockets+look>down | !letgo ; #slide
6 cam egg static | ex:shock+look>fall, renn:inpockets | #tick ; #heart:.5
7 cam egg static | - | -
.@wasn't cam pit static | ex:shock+gasp2 | !boom ; #boom ; #crash ; #rumble:.7 ; #crack
.+.9 cam pit push | - | #crack:.6
8 cu ex crash | renn:at>side+flat+inpockets+look>ex, ex:at>exc+scared+shrug+look>renn | #squeak
9 cu renn push | renn:flat+inpockets | !twitch
10 cu ex | ex:worry+hold=e1+present+look>e1 | #pop@egg
11 cam pan push | renn:at>stall+smug+inpockets+look>cam, ex:at>exb+sus+rest+look>renn | !pan ; #steam ; #fire:.6
.@Breakfast+.55 cu renn d1.1 | renn:smug | #ding
12 two ex,renn | renn:flat+inpockets+look>pan, ex:tired+facepalm | #wah:.5
13 wide nofit | ex:tired+droop, renn:smug+inpockets | pop:THE ANSWER: 14~green~330~110@fourteen ; #ding@fourteen
`,
} };
