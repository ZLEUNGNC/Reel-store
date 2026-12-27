// The normal format, fifth batch: a rope bridge over a gorge in the morning, a flooded valley under a grey sky, and a brewery hall in the evening. The firm's sign hangs in each place. Runs on core/lesson.mjs
import { PR, Tex, G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, mix, tube, rod, setRod, rr, bake, fuse, mat, THREE } from '../../core/base2.mjs'; import { lesson, orbit, place, rich } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { ARMS, BASE, posePerson } from '../../core/people.mjs'; import { drawLogo, logoFor } from '../../core/logos.mjs'; import { small } from '../../core/flat.mjs';
const F = {}; const NC = { cast: false };
// the firm's sign: fills the first second, then goes up and out
const signBoard = (s, firm, title, { bg, c, frame, x, y, z, ry = 0 }) => { const L = logoFor(firm); const o = G(R(6.3, 2.8, .16, frame, 0, -1.4, -.1, .07), texq(6, 2.5, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; if (L) drawLogo(g, L, W * .1, H * .08, W * .8, H * .52, c, 1); else { g.font = `${H * .3}px InterX`; g.fillText(firm, W / 2, H * .34); } const z = H * .19; g.font = `${z}px LM`; const tw = g.measureText(title).width; if (tw > W * .9) g.font = `${z * W * .9 / tw}px LM`; g.fillText(title, W / 2, H * .78); }, 0, 0, 0, 0, { glow: 1, res: 260 }), ...[-2.7, 2.7].map(q => rod([q, 1.3, -.05], [q, 6, -.05], .045, '#4a3a2c'))).at(x, y, z).ry(ry); s.add(o); s.bnr = t => { const k = ei((t - 1.0) / 1.1); o.position.y = y + 11 * k; o.visible = k < 1; }; return o; };
const legsOn = (p, v) => p.legs.forEach(l => { l.up.visible = l.lo.visible = l.ft.visible = v; });

// ------------------------------------------------------------------ 210 · cracked planks. A rope bridge: nine planks, plank i at x = i - 5
const CLUE = [1, 1, 1, 0, 1, 1, 1, 0, 0], BAD = [2, 6], px = i => i - 5, PD = 4.6;
F.QQ210 = lesson({
  skin: SK.night, n: 13, ask: 4, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', music: 'quirky*.55', cy: [800, 925, 640], y0: 1050, rowH: 62, rowZ: 48,
  look: { sun: [-.5, .75, .6], key: [1.25, 1.1, .92], sky: [.5, .56, .7], ground: [.4, .34, .3], backc: [.4, .4, .45], bgt: [.42, .66, .92], bgb: [.98, .86, .7], bloom: .12, vig: .18, exp: 1.0, fog: [.82, .84, .9], fogn: 45, fogf: 130, fogm: .8 },
  facts: [['2@9', 'planks', '9', 'g'], ['3@counting', 'number =', 'cracked in it + next door', 'b']],
  work: [['6@zero', 'a {g|0}: it and its neighbours are safe'], ['7@3', 'safe: {n|3 4 5}', '7@7', '{n| and 7 8 9}'], ['9@3', 'plank 3 says 1, so ', '9@2', '{r|2} is cracked'], ['10@5', 'plank 5 says 1, so ', '10@6', '{r|6} is cracked']],
  answer: ['11@2', 'cracked: planks 2 and 6'],
  cast: { a: ['s2 h:crop/brown t:puffer/teal l:navy f:brown hat:beanie/orange nomark', -4.62, 1.1, 70, { to: 'none', arm: 'hold' }], b: ['s5 h:short/black t:puffer/orange l:char f:brown beard:black hat:cap/forest nomark', -5.35, 2.9, 25, { to: 'cam', arm: 'rest' }] },
  acts: { 2: 'a:worry, b:neutral', 3: 'a:think+chin', 4: 'a:scared, b:think', 6: 'a:focus', 7: 'a:happy, b:smile', 9: 'a:worry', 10: 'a:sweat', 11: 'a:shock+headhold, b:shock', 12: 'a:flat, b:smug+present', 13: 'a:nerv, b:grin' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // ---- the gorge: two walls of rock in layers, grass on top, the river a long way down
    const r = rng('g210'), L = []; const rock = ['#b8724a', '#a5623f', '#c98a5a', '#94563c'];
    for (const q of [-1, 1]) { for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { const z = -11 + i * 3.4 + (r() - .5), in_ = 4.75 + (r() - .3) * .5 + j * .09; L.push(R(5, 1.25, 3.6, rock[Math.floor(r() * 4)], q * (in_ + 2.5), -1.35 - j * 1.2, z, .18)); } L.push(R(9, .32, 22, '#7fa650', q * (4.62 + 4.5), -.3, -1.5, .1)); }
    for (let i = 0; i < 26; i++) { const q = i % 2 ? 1 : -1, x = q * (6 + r() * 5), z = -12 + r() * 9; L.push(C(.1, .12, .5, '#6b4a30', x, 0, z, 6), C(0, .75, 1.3, '#3f6e45', x, .4, z, 8), C(0, .55, 1.0, '#4b7f4e', x, 1.05, z, 8)); }
    for (let i = 0; i < 7; i++) { const x = -15 + i * 5 + r() * 2, h = 7 + r() * 5; L.push(C(0, h * .8, h, '#8f9fc0', x, -5, -30 - r() * 6, 6), C(0, h * .22, h * .28, '#eef2fb', x, -5 + h * .72, -30, 6)); }
    L.push(B(12, .1, 60, '#3d86b8', 0, -8.6, -10, NC)); s.add(fuse(G(L)));
    const foam = N(22, i => { const o = B(.12, .03, .9 + (i % 4) * .3, '#dff1fb', 0, -8.45, 0, NC); s.add(o); return o; });
    // posts and ropes
    for (const x of [-4.72, 4.72]) for (const z of [-PD / 2 - .12, PD / 2 + .12]) s.add(C(.13, .16, z < 0 ? 1.7 : .55, '#6b4a30', x, -.3, z, 10));
    const sag = x => -.34 * (1 - (x / 4.72) ** 2), rope = (z, h, rad) => tube(N(13, i => { const x = -4.72 + i * 9.44 / 12; return [x, h + sag(x), z]; }), rad, '#d9b77a');
    s.add(rope(-PD / 2 - .12, 1.35, .065), rope(-PD / 2 - .12, -.1, .08), rope(PD / 2 + .12, .18, .06), rope(PD / 2 + .12, -.1, .08), ...N(10, i => { const x = -4.5 + i; return rod([x, sag(x) - .1, -PD / 2 - .12], [x, 1.35 + sag(x), -PD / 2 - .12], .028, '#c4a066'); }));
    // ---- the planks. Each is two halves, so a bad one can snap
    const colour = ['#c28f57', '#57b46a', '#d9674a'];
    const planks = N(9, k => { const i = k + 1, grp = G(); const halves = [-1, 1].map(q => { const h = G(); h.position.set(0, -.08, q * PD / 2); const skins = colour.map(c => R(.9, .16, PD / 2 - .01, c, 0, -.08, -q * PD / 4, .04)); h.add(...skins); grp.add(h); return { h, skins, q }; });
      const crack = G(...[[-.12, -.75, .5], [.13, -.33, -.55], [-.1, .09, .6], [.12, .5, -.5], [-.05, .88, .4]].map(([x, z, a]) => B(.085, .03, .6, '#2a1206', x, 0, z).ry(a))); crack.position.y = .015; grp.add(crack); grp.position.set(px(i), sag(px(i)), 0); s.add(grp); return { grp, halves, crack, i }; });
    // the frame that shows which planks a number is talking about
    const frame = G(...N(4, () => B(1, .09, 1, '#ffd23f!', 0, 0, 0, NC))); s.add(frame); const setFrame = (a, b, y) => { const x0 = px(a) - .5, x1 = px(b) + .5, W = x1 - x0, m = (x0 + x1) / 2, D_ = PD + .24; frame.children.forEach((o, j) => { if (j < 2) { o.scale.set(W, 1, .11); o.position.set(m, y, (j ? 1 : -1) * D_ / 2); } else { o.scale.set(.11, 1, D_); o.position.set(j === 2 ? x0 : x1, y, 0); } }); };
    // splashes under the two that fall
    const drops = N(2, j => N(10, () => { const o = S(.12, '#eaf6ff', 0, -9, 0, 0); s.add(o); return o; }));
    signBoard(s, 'AMAZON', 'Cracked planks #210', { bg: '#131921', c: '#ffffff', frame: '#ff9900', x: 0, y: 2.6, z: 1.2 });
    const Z = s.Z = { safe: { 3: w(7, '3'), 4: w(7, '4'), 5: w(7, '5'), 7: w(7, '7,'), 8: w(7, '8#2'), 9: w(7, '9#2'), 1: w(10, 'fine') }, bad: { 2: w(9, '2'), 6: w(10, '6') }, snap: { 2: w(11, 'planks') - .2, 6: w(11, 'planks') + .25 } };
    const close = s.close = t => eio((t - s.u[11].s + .4) / .7);
    s.sfx.push({ n: 'creak', t: w(2, 'cracked'), g: .5 }, ...Object.values(Z.safe).map(t => ({ n: 'pop', t, g: .35 })), ...Object.values(Z.bad).map(t => ({ n: 'wrong', t, g: .35 })), ...BAD.map(i => ({ n: 'creak', t: Z.snap[i] - .1, g: .6 })), ...BAD.map(i => ({ n: 'splash', t: Z.snap[i] + 1.25, g: .5 })));
    orbit(s, [[{ t: 0 }, { at: [0, 2.6, 1.2], az: 0, el: 4, h: 12.4, fov: 34 }, 0], [{ t: .9 }, { at: [0, 0, 0], az: -9, el: 37, h: 21, fov: 34 }, 1.7], ['3', { at: [0, 0, 0], az: 0, el: 48, h: 20.6, fov: 34 }, 1.2], ['6', { at: [0, 0, 0], az: 0, el: 50, h: 20.4, fov: 34 }, 1.0], [{ t: s.u[11].s - .4 }, { at: [-5.0, 1.15, 2.0], az: 20, el: 12, h: 6.2, fov: 34 }, .7]], .15);
    return t => {
      foam.forEach((o, i) => { const q = ((t * .09 + i * .137) % 1); o.position.set(-4.5 + (i * 2.31) % 9, -8.45, -22 + q * 30); });
      // a crack that will not stay still, while we are only told that some are cracked
      const t2 = w(2, 'But'), t3 = s.u[2].s - .1, hunt = t > t2 && t < t3 ? 1 + Math.floor((t - t2) / .2 * 4) % 9 : 0;
      planks.forEach(p => { const i = p.i, sf = Z.safe[i], bd = Z.bad[i], sn = Z.snap[i]; const st = sf && t >= sf ? 1 : bd && t >= bd ? 2 : 0; p.halves.forEach(h => { h.skins.forEach((m, j) => { m.visible = j === st; }); const q = sn ? cl((t - sn) / .35) : 0, fall = sn ? Math.max(0, t - sn - .35) : 0; h.h.rotation.x = -h.q * 1.25 * ei(q); h.h.position.y = -.08 - 6 * fall * fall; h.h.visible = fall < 1.15; }); p.crack.visible = (hunt === i) || (st === 2 && t < sn); let y = sag(px(i)); if (sf && t >= sf) y += .28 * sin(PI * cl((t - sf) / .3)); if (hunt === i) y -= .15; if (bd && t >= bd && t < sn) y -= .2 + .04 * sin(t * 30) * Math.exp(-3 * (t - bd)); p.grp.position.y = y; });
      // which planks the voice is on
      let win = null; const at = (a, b, c, d) => { if (t >= c && t < d) win = [a, b]; };
      at(2, 2, w(3, 'number'), w(3, 'that')); at(1, 3, w(3, 'that'), s.u[2].e + .3); at(4, 4, w(6, 'zero'), w(6, 'so')); at(3, 5, w(6, 'so'), s.u[5].e + .2); at(3, 5, w(7, '4'), w(7, 'And')); at(7, 9, w(7, '8'), s.u[6].e + .2); at(2, 4, w(9, '3'), s.u[8].e + .1); at(1, 2, w(10, '1'), w(10, 'And')); at(4, 6, w(10, '5'), s.u[9].e + .2);
      frame.visible = !!win; if (win) setFrame(win[0], win[1], .1 + .04 * sin(t * 6));
      drops.forEach((D_, j) => { const i = BAD[j], q = t - Z.snap[i] - 1.25; D_.forEach((o, m) => { o.visible = q > 0 && q < 1; const a = m * .63; o.position.set(px(i) + cos(a) * q * 1.5, -8.4 + 4.5 * q - 5 * q * q, sin(a) * q * 2.2); }); });
    };
  },
  draw(k) {
    const { t, s, on, P, g } = k, Z = s.Z; const out = 1 - cl(s.close(t) * 3); if (out <= 0) return; g.globalAlpha *= out;
    const zero = t > k.at('6@zeros') && t < k.at('7@4') + .2;
    for (let i = 1; i <= 9; i++) { const q = cl((t - k.at('3@number') - (i - 1) * .09) / .3); if (q <= 0) continue; const x = px(i), sag = -.34 * (1 - (x / 4.72) ** 2), gone = Z.snap[i] && t > Z.snap[i];
      const p = P([x, .35 + (gone ? 0 : sag), .2]); const pulse = (zero && CLUE[i - 1] === 0) || (t > k.at('9@3') && t < k.at('9@3') + 2.4 && i === 3) || (t > k.at('10@1') && t < k.at('10@fine') && i === 1) || (t > k.at('10@5') && t < k.at('10@6') && i === 5);
      k.disc(String(CLUE[i - 1]), p[0], p[1], 40 * (pulse ? 1.18 + .08 * sin(t * 9) : 1), pulse ? 'g' : '#f7f1e2', { k: q, tc: '#14181f' });
      // the plank's own number, on a little board under it
      const u = P([x, sag - .3, PD / 2 + .75]); k.tag(String(i), u, 'b', { k: cl((t - k.at('2@planks') - (i - 1) * .07) / .3), z: 44 });
      const top = P([x, .3 + sag, -1.15]), sf = Z.safe[i]; if (sf && t > sf) k.tick(top[0], top[1], 27, 'n', cl((t - sf) / .3), 12); const bd = Z.bad[i]; if (bd && t > bd) k.cross(top[0], top[1], 24, 'r', cl((t - bd) / .3), 12);
      const u1 = k.at(i === 6 ? '8@6' : i === 2 ? '8@2' : '8@1'); if ((i === 1 || i === 2 || i === 6) && t > u1 && !(sf && t > sf) && !(bd && t > bd)) { const c = P([x, .3 + sag, 1.3]); k.disc('?', c[0], c[1], 34 + 3 * sin(t * 7), 'p', { k: cl((t - u1) / .3), tc: '#14181f' }); }
    }
  },
});

// ------------------------------------------------------------------ 124 · panic on the river bank. Near bank z = 3.6, far bank z = -3.6, the boat goes between
const SLOT = { a: -3.2, b: -2.15, c: -1.1, p: 1.1, q: 2.15, r: 3.2 }, BANK = 3.0, DOCK = 1.45, HI = ['a', 'b', 'c'];
F.QQ124 = lesson({
  skin: SK.night, n: 14, ask: 5, feats: ['Logic games', 'Brainteasers', 'Interview questions'], mood: 'day', music: 'doc*.6', cy: [800, 930, 722], y0: 1004, rowH: 60, rowZ: 48, chipZ: 36,
  look: { sun: [.35, .8, .6], key: [1.02, 1.04, 1.06], sky: [.55, .6, .7], ground: [.34, .36, .34], backc: [.35, .4, .45], bgt: [.42, .5, .62], bgb: [.74, .79, .85], bloom: .08, vig: .2, exp: 1.02, fog: [.66, .72, .8], fogn: 30, fogf: 80, fogm: .85 },
  facts: [['2@3', 'rescuers', '3', 'g'], ['2@3#2', 'panickers', '3', 'r'], ['3@2', 'boat holds', '2', 'b'], ['4@outnumber', 'never', 'outnumbered', 'r']],
  work: [['7@So', '2 over, 1 back = {g|+1} a trip'], ['7@9', 'with no rule: {b|9} crossings'], ['11@2', '{r|2} back once costs 1 more trip'], ['11@9', '9 + 2 = ', '11@11', '{g|11}']],
  answer: ['12@11', '11 crossings'],
  cast: {
    a: ['s3 h:crop/black t:vest/yellow l:navy f:black hat:hard/orange nomark', SLOT.a, BANK, 0, { to: 'none', arm: 'rest' }], b: ['s6 h:buzz/black t:vest/yellow l:navy f:black hat:hard/orange nomark', SLOT.b, BANK, 0, { to: 'none', arm: 'rest' }], c: ['s1 h:pony/ginger t:vest/yellow l:navy f:black hat:hard/orange lash nomark', SLOT.c, BANK, 0, { to: 'none', arm: 'rest' }],
    p: ['s2 h:long/brown t:tee/pink l:char f:white lash nomark', SLOT.p, BANK, 0, { to: 'cam', arm: 'wave' }], q: ['s4 h:curly/black t:shirt/purple l:char f:white nomark', SLOT.q, BANK, 0, { to: 'cam', arm: 'wave' }], r: ['s8 h:mop/blond t:hoodie/red l:char f:white nomark', SLOT.r, BANK, 0, { to: 'cam', arm: 'wave' }] },
  acts: { 1: 'p:scared, q:shock, r:scared', 2: 'a&b&c:smile, p&q&r:scared+wave', 3: 'p&q&r:worry', 4: 'a&b&c:worry, p&q&r:smug, b:shock+surrender@water', 5: 'a&b&c:think+chin, p&q&r:worry', 7: 'a&b&c:focus, p&q&r:nerv', 9: 'a&b&c:think, a:sweat@awkward, q:shock@awkward', 10: 'a&b&c:happy', 11: 'p&q&r:happy', 12: 'a&b&c:proud, p&q&r:happy+cheer', 13: 'a&b&c:flat, p:smug+shrug, q&r:smile+rest', 14: 'a&b&c:flat, p:happy, q&r:smile+rest' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, P_ = s.P;
    // ---- the flooded valley
    const r = rng('r124'), L = []; const bank = (z0, d, c) => L.push(R(16, 1.4, d, c, 0, -1.4, z0, .22), R(16.1, .14, d - .15, '#86a356', 0, -.12, z0, .06));
    bank(BANK + .85, 3.3, '#76704f'); bank(-BANK - .85, 3.3, '#76704f');
    for (let i = 0; i < 40; i++) { const z = i % 2 ? -5.4 - r() * 1.2 : 5.6 + r(), x = -8 + r() * 16; L.push(C(0, .09, .25 + r() * .2, '#5c7c3e', x, 0, z, 4)); }
    // beyond the far bank: more water, roofs and tree tops sticking out of it, hills
    L.push(B(70, .1, 30, '#4a84a8', 0, -.55, -21, NC), B(70, .1, 16, '#3f7ea6', 0, -.6, 0, NC));
    for (const [x, z, c] of [[-6, -10, '#a5492a'], [2.5, -13, '#7a4a5a'], [8, -9, '#4a5a7a'], [-12, -16, '#8a6a3a']]) L.push(B(2.2, .9, 1.6, '#d8cdb8', x, -.8, z), poly([[-1.3, 0], [1.3, 0], [0, 1.1]], 1.8, c, x, .1, z), B(.3, .7, .3, '#8a5a4a', x + .6, .4, z));
    for (let i = 0; i < 16; i++) { const x = -16 + r() * 32, z = -9 - r() * 12; L.push(C(.1, .12, .8, '#5a4030', x, -.6, z, 6), S(.6 + r() * .4, '#4f7048', x, .5, z, 1)); }
    for (let i = 0; i < 6; i++) L.push(S(9, '#64806a', -26 + i * 10 + r() * 4, -5.5, -34, 2));
    s.add(fuse(G(L)));
    const flow = N(34, i => { const o = B(.5 + (i % 4) * .28, .02, .06, '#b9dcec', 0, -.49, 0, NC); s.add(o); return o; });
    const logs = N(3, i => { const o = G(C(.16, .16, 1.3, '#6b4a30', 0, 0, 0, 10).rz(PI / 2).at(.65, 0, 0), D(.15, '#c8a06a', -.66, 0, 0, 10).ry(PI / 2)); s.add(o); return o; });
    // the boat: an orange inflatable
    const boat = G(B(2.3, .1, .9, '#3a3f4a', 0, -.42, 0), ...[-1, 1].map(q => C(.24, .24, 2.3, '#f07a1c', 0, 0, 0, 14).rz(PI / 2).at(1.15, -.25, q * .55)), ...[-1, 1].map(q => C(.24, .24, 1.1, '#f07a1c', 0, 0, 0, 14).rx(PI / 2).at(q * 1.2, -.25, -.55)), ...[-1, 1].flatMap(q => [S(.24, '#f07a1c', q * 1.18, -.25, .55, 1), S(.24, '#f07a1c', q * 1.18, -.25, -.55, 1)])); s.add(boat);
    const oar = G(rod([0, 0, 0], [0, -1.1, 0], .035, '#c9a15f'), R(.22, .4, .05, '#c9a15f', 0, -1.45, 0, .02)); s.add(oar);
    const splash = N(16, i => { const o = S(.07 + (i % 3) * .04, '#eaf6ff', 0, -3, 0, 0); s.add(o); return o; });
    signBoard(s, 'SIG', 'Panic on the river bank #124', { bg: '#0b2a4a', c: '#ffffff', frame: '#f0b429', x: 0, y: 2.6, z: -2.2 });
    // ---- every move. A trip is people in the boat; a hop is somebody moving without it
    const E = [], trip = (t0, d, ids, to, n) => E.push({ t0, d, ids, to, ride: 1, n }), hop = (t0, d, ids, to) => E.push({ t0, d, ids, to });
    trip(w(3, 'holds') - .1, 1.4, ['a', 'p'], 'far'); trip(w(3, 'row') - .1, 1.4, ['a'], 'near');
    hop(w(4) - .1, .55, ['q'], 'far'); hop(w(4, 'rescuers') - .1, .55, ['b'], 'far'); hop(w(4, 'somebody') - .15, .5, ['b'], 'wet'); hop(w(5) - .15, .55, ['b', 'p', 'q'], 'near');
    trip(w(7, '2') - .1, 1.25, ['a', 'p'], 'far'); trip(w(7, 'comes') - .2, 1.1, ['a'], 'near'); hop(w(8) - .45, .45, ['p'], 'near');
    const c1 = w(8, '2') - .15, c2 = w(8, 'comes') - .2, c3 = w(8, 'Then') - .1, c4 = w(8, 'again') + .2;
    trip(c1, c2 - c1, ['p', 'q'], 'far', 1); trip(c2, c3 - c2, ['p'], 'near', 2); trip(c3, c4 - c3, ['p', 'r'], 'far', 3); const c5 = w(9, '2') - .1; trip(c4, c5 - c4 - .05, ['r'], 'near', 4);
    trip(c5, 1.45, ['a', 'b'], 'far', 5); const c6 = w(9, 'One') - .1; trip(c6, 2.0, ['a', 'q'], 'near', 6); const c7 = w(10, '2') - .25; trip(c7, 1.3, ['c', 'a'], 'far', 7);
    const c8 = w(10, 'and') - .1, st = (s.u[9].e + .7 - c8) / 4;
    // the panickers row themselves: whoever is left goes over, one comes back for the last
    trip(c8, st, ['p'], 'near', 8); trip(c8 + st, st, ['p', 'q'], 'far', 9); trip(c8 + 2 * st, st, ['q'], 'near', 10); trip(c8 + 3 * st, st, ['q', 'r'], 'far', 11);
    E.sort((x, y) => x.t0 - y.t0);
    const spot = (id, side, t) => side === 'near' ? [SLOT[id], 0, BANK] : side === 'far' ? [SLOT[id], 0, -BANK] : [SLOT[id] - .2, -1.05 + .07 * sin(t * 5), -1.15];
    // where the boat is, and which side it rests on
    const boatAt = t => { let z = DOCK; for (const e of E) { if (!e.ride || t < e.t0) continue; const a = e.to === 'far' ? DOCK : -DOCK; z = lerp(a, -a, eio(cl(((t - e.t0) / e.d - .22) / .56))); } return z; };
    const where = (id, t) => { let side = 'near', res = null; for (const e of E) { if (!e.ids.includes(id) || t < e.t0) continue; const k = (t - e.t0) / e.d; if (k < 1) { const A = spot(id, side, t), Bq = spot(id, e.to, t), seat = [e.ids.length > 1 ? (e.ids.indexOf(id) ? .52 : -.52) : 0, .02 - .55, boatAt(t)]; const arc = (p, q, m, h) => [lerp(p[0], q[0], m), lerp(p[1], q[1], m) + h * sin(PI * m), lerp(p[2], q[2], m)]; if (!e.ride) res = { p: arc(A, Bq, eio(k), 1.1), hop: 1 }; else if (k < .22) res = { p: arc(A, seat, eio(k / .22), .7), hop: 1 }; else if (k < .78) res = { p: seat, sit: 1 }; else res = { p: arc(seat, Bq, eio((k - .78) / .22), .7), hop: 1 }; } else res = null; side = e.to; } return res || { p: spot(id, side, t), side }; };
    const count = t => E.reduce((m, e) => e.n && t >= e.t0 ? e.n : m, 0);
    s.Z = { where, count, E, c6, c1, boatAt };
    s.close = t => eio((t - s.u[12].s + .65) / .8);
    s.sfx.push(...E.filter(e => e.ride).map(e => ({ n: 'oar', t: e.t0 + e.d * .25, g: .35 })), { n: 'splash', t: w(4, 'somebody') + .35, g: .8 }, { n: 'splash', t: .3, g: .3 });
    orbit(s, [[{ t: 0 }, { at: [0, 2.6, -2.2], az: 0, el: 6, h: 12.4, fov: 34 }, 0], [{ t: .9 }, { at: [0, .2, 0], az: -10, el: 36, h: 15.4, fov: 34 }, 1.7], ['5', { at: [0, .2, 0], az: 0, el: 41, h: 15.2, fov: 34 }, 1.2], ['7', { at: [0, .5, 0], az: 0, el: 40, h: 15.2, fov: 34 }, 1.0], [{ t: s.u[12].s - .65 }, { at: [1.15, 1.25, -BANK], az: 8, el: 9, h: 5.8, fov: 34 }, .9]], .15);
    return t => {
      flow.forEach((o, i) => { const q = (t * (.11 + (i % 5) * .012) + i * .173) % 1; o.position.set(-9 + q * 18, -.49, -1.95 + (i * 1.37) % 3.9); });
      logs.forEach((o, i) => { const q = (t * .035 + i * .37) % 1; o.position.set(-10 + q * 20, -.5 + .05 * sin(t * 2 + i), [-.9, .6, 1.3][i] * (i === 0 ? 1 : 1)); o.rotation.y = .3 * sin(t * .4 + i * 2); o.visible = Math.abs(o.position.x) > 2.2; });
      const bz = boatAt(t), bob = .04 * sin(t * 2.3); boat.position.set(0, bob, bz); boat.rotation.z = .025 * sin(t * 1.7);
      const moving = E.find(e => e.ride && t > e.t0 + e.d * .22 && t < e.t0 + e.d * .78); oar.position.set(1.55, .55, bz); oar.rotation.set(moving ? .7 * sin(t * 11) : .2, 0, .55); oar.visible = !!moving;
      for (const id of Object.keys(SLOT)) { const p = P_[id], q = where(id, t); p.root.position.set(q.p[0], q.p[1] + (q.sit ? bob : 0), q.p[2]); legsOn(p, !q.sit && q.side !== 'wet'); p.root.updateMatrixWorld(true); posePerson(p, { ...p.st }); }
      const sq = t - w(4, 'somebody') - .4; splash.forEach((o, i) => { o.visible = sq > 0 && sq < .9; const a = i * .39; o.position.set(SLOT.b - .2 + cos(a) * sq * (1 + i % 3 * .5), -.45 + 3.6 * sq - 4.5 * sq * sq, -1.15 + sin(a) * sq * 1.4); });
    };
  },
  draw(k) {
    const { t, s, on, P, g } = k, Z = s.Z; const out = 1 - cl(s.close(t) * 3); if (out <= 0) return; g.globalAlpha *= out;
    const span = (a, b, fade = .25) => cl((t - a) / fade) * (1 - cl((t - b) / fade));
    { const a = span(k.at('2@3'), k.at('3') - .1); if (a > 0) { k.tag('rescuers', P([-2.15, 2.5, BANK]), 'g', { k: a, a, z: 52 }); k.tag('panickers', P([2.15, 2.5, BANK]), 'r', { k: cl((t - k.at('2@panicking')) / .3), a, z: 52 }); } }
    { const a = span(k.at('3@2'), k.at('3@row')); if (a > 0) k.tag('2 seats', P([-2.4, .3, Z.boatAt(t)]), 'b', { k: a, a, z: 52 }); }
    { const a = span(k.at('4@rescuers') + .45, k.at('5') - .2); if (a > 0) { k.tag('2 panickers', P([1.6, 2.6, -BANK]), 'r', { k: a, a, z: 52 }); k.tag('1 rescuer', P([-2.3, 2.6, -BANK]), 'g', { k: a, a, z: 52 }); } }
    { const a = span(k.at('7@gets'), k.at('8') - .5); if (a > 0) k.tag('+1 across', P([2.6, 2.1, -BANK]), 'n', { k: a, a, z: 56 }); }
    // the count
    const n = Z.count(t); if (n) { const a = 1 - cl((t - k.at('11') + .1) / .3), p = P([-2.55, 0, 0]); g.save(); g.globalAlpha *= a; k.tag(`crossing ${n}`, p, n === 6 && t < k.at('10') ? 'r' : 'w', { z: 54 }); g.restore(); }
    { const a = span(k.at('9@One') + .2, k.at('10') - .1); if (a > 0) k.tag('1 of each back', P([2.75, .1, 0]), 'r', { k: a, a, z: 48 }); }
    // all eleven in a row
    { const a = cl((t - k.at('11') + .1) / .3); if (a > 0) { const y = P([0, 0, .1])[1]; for (let i = 1; i <= 11; i++) { const six = i === 6, lit = t > k.at('11@9') && i <= 9 || t > k.at('11@11'), c = six && t > k.at('11@2') && !(t > k.at('11@11')) ? 'r' : lit ? 'g' : '#f7f1e2'; k.disc(String(i), 540 + (i - 6) * 86, y + (i % 2 ? -34 : 34) - (six && t > k.at('11@2') ? 8 : 0), 40, c, { k: cl((t - k.at('11') - i * .05) / .3), tc: '#14181f' }); } } }
  },
});

// ------------------------------------------------------------------ 246 · barrel race. Two ramps, one above and behind the other. u = units along the slope from the top: 14 units are 20 metres
const TH = 20 * PI / 180, RL = 14, BR = 1.12, X0 = -6.6, H0 = RL * sin(TH), LANE = [{ z: 1.2, y: 0 }, { z: -1.6, y: 3.3 }];
const onR = (lane, u, lift = 0) => [X0 + u * cos(TH) + lift * sin(TH), H0 + LANE[lane].y - u * sin(TH) + lift * cos(TH), LANE[lane].z];
const face = full => texq(1.7, 1.7, (g, W, H) => { const c = W / 2, disc = (r, col) => { g.fillStyle = col; g.beginPath(); g.arc(c, c, r, 0, TAU); g.fill(); }; disc(c, '#5a3a1e'); disc(c * .93, '#c9955a'); if (full) { disc(c * .82, '#e59a14'); disc(c * .5, '#f2ad22'); const r = rng('beer'); g.fillStyle = '#ffe9a8'; for (let i = 0; i < 26; i++) { const a = r() * TAU, q = Math.sqrt(r()) * c * .72; g.beginPath(); g.arc(c + cos(a) * q, c + sin(a) * q, c * (.025 + r() * .04), 0, TAU); g.fill(); } g.fillStyle = '#fff6dc'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(c + (i - 4) * c * .15, c * .42 + Math.abs(i - 4) * c * .045, c * .13, 0, TAU); g.fill(); } } else { disc(c * .86, '#2a1a10'); disc(c * .62, '#1a100a'); g.strokeStyle = '#7a5230'; g.lineWidth = c * .03; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.beginPath(); g.moveTo(c + cos(a) * c * .62, c + sin(a) * c * .62); g.lineTo(c + cos(a) * c * .86, c + sin(a) * c * .86); g.stroke(); } } g.fillStyle = full ? '#8a3a14' : '#f7e2b0'; g.beginPath(); g.arc(c + c * .65, c, c * .08, 0, TAU); g.fill(); }, 0, 0, 0, 0, { cut: true, res: 300 });
const cask = full => { const staves = G(C(.8, .8, 1.3, '#9a6030', 0, 0, 0, 24).rx(PI / 2).at(0, 0, -.65), ...[-.5, -.22, .22, .5].map(z => T(.816, .06, '#3c3f4a', 0, 0, z, 28))); const f = face(full); f.position.z = .66; const lid = G(C(.79, .79, .1, '#b57a42', 0, 0, 0, 24).rx(PI / 2), ...[-.45, 0, .45].map(x => B(.035, 1.45 - Math.abs(x), .02, '#6b4320', x, -(1.45 - Math.abs(x)) / 2, .11))); lid.position.z = .68; [staves, f, lid].forEach(o => o.scale.set(BR / .85, BR / .85, 1)); const g = G(staves, f, lid); g.lid = lid; return g; };
F.QQ246 = lesson({
  skin: SK.night, n: 14, ask: 5, feats: ['Mental maths', 'Brainteasers', 'Interview questions'], mood: 'dusk', music: 'folk*.6', cy: [790, 1010, 640], y0: 1060, rowH: 62, rowZ: 48,
  look: { sun: [-.35, .7, .75], key: [1.25, 1.05, .85], sky: [.46, .44, .55], ground: [.36, .28, .24], backc: [.5, .35, .25], bgt: [.2, .12, .12], bgb: [.42, .26, .18], bloom: .2, vig: .24, exp: 1.04, fog: [.3, .18, .14], fogn: 55, fogf: 140, fogm: .6 },
  facts: [['3@20', 'slope', '20 m', 'g'], ['4@solid', 'full =', 'solid', 'n'], ['4@thin', 'empty =', 'thin shell', 'r']],
  work: [['8@half', 'empty: {r|½} its energy moves it'], ['9@Two', 'full: {n|⅔} its energy moves it'], ['10@three', 'empty goes ½ ÷ ⅔ = ¾ as far'], ['11@Three', '¾ × 20 m = ', '11@15', '{g|15 m}']],
  answer: ['12@5', '5 metres behind'],
  cast: { l: ['s4 h:side/ginger t:apron/forest l:char f:brown beard:ginger hat:cap/red nomark', 9, 2.4, 40, { to: 'cam', arm: 'reach' }] },
  acts: { 1: 'l:smile', 12: 'l:shock', 13: 'l:scared+reach', 14: 'l:tired+reach' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, man = s.P.l;
    // ---- the brewery: brick wall, copper vats, lamps, board floor
    const r = rng('b246'), L = [B(60, .1, 24, '#6a4a38', 0, -.62, -2, NC)];
    for (let j = 0; j < 30; j++) for (let i = 0; i < 26; i++) L.push(B(1.75, .58, .1, ['#6e3526', '#7a3d2b', '#642f22'][Math.floor(r() * 3)], -23 + i * 1.83 + (j % 2) * .9, -.5 + j * .64, -8, NC));
    for (const [x, rad, h] of [[-11.5, 2.2, 6.5], [12.5, 2.4, 7.5], [3.2, 1.5, 3.2], [-2.8, 1.3, 2.4]]) L.push(C(rad, rad, h, '#b56a3a', x, -.5, -6, 20), S(rad, '#c87c46', x, h - .5, -6, 2).sc(1, .55, 1), C(.18, .18, 4, '#8a5230', x, h, -6, 8), T(rad + .03, .08, '#e0a060', x, h * .3, -6, 28).rx(PI / 2), T(rad + .03, .08, '#e0a060', x, h * .75, -6, 28).rx(PI / 2));
    s.add(fuse(G(L)));
    for (const x of [-6, 1, 8]) s.add(rod([x, 16, -4], [x, 11.6, -4], .04, '#2a2020'), C(.2, .7, .5, '#2f2a2a', x, 11.1, -4, 14), S(.24, '#ffd68a!', x, 11.1, -4, 1));
    // the two ramps on their trestles
    for (const lane of [0, 1]) { const mid = onR(lane, RL / 2, -.15); const plank = G(B(RL + 1.4, .3, 1.9, lane ? '#8a5c34' : '#a5703e', 0, -.15, 0), ...[-1, 1].map(q => B(RL + 1.4, .16, .12, '#5c3a20', 0, .12, q * .95)), ...N(14, i => B(.04, .01, 1.8, '#6b4526', -RL / 2 + .5 + i, .155, 0))); plank.position.set(...mid); plank.rotation.z = -TH; s.add(plank); for (const u of [.2, 4.7, 9.3, 13.6]) { const p = onR(lane, u, -.3); s.add(B(.24, p[1] + .6, .24, '#4a2f1c', p[0], -.6, p[2] - .5)); } const e = onR(lane, RL + .7); s.add(B(.16, .7, 1.9, '#d9a441', e[0] + .1, e[1] - .55, e[2]).rz(-TH)); }
    const floor = B(12, .12, 3.2, '#8a6040', 13.2, -.62, 1.2); s.add(floor);
    const casks = [cask(true), cask(false)]; casks.forEach(c => s.add(c));
    // little weights: round the rim for the empty one, all the way through for the full one
    const dots = [N(19, i => { const a = i ? (i < 7 ? (i - 1) * TAU / 6 : (i - 7) * TAU / 12 + .26) : 0, q = i ? (i < 7 ? .32 : .62) : 0; return S(.11, '#ffffff!', cos(a) * q * 1.3, sin(a) * q * 1.3, .84, 1); }), N(14, i => S(.13, '#ffffff!', cos(i * TAU / 14) * .97, sin(i * TAU / 14) * .97, .84, 1))]; dots.forEach((D_, j) => D_.forEach(o => casks[j].add(o)));
    signBoard(s, 'JUMP TRADING', 'Barrel race #246', { bg: '#101014', c: '#ffffff', frame: '#c9892f', x: 0, y: 5.6, z: 3.2 });
    // ---- the rolling. u is how far each has got
    const g0 = w(3, 'go') - .15, back_ = s.u[3].s - .1, r0 = w(10, 'So'), r1 = w(10, 'far') + .35, run = s.u[12].s - .35;
    const U = (j, t) => { if (t < back_) { const q = cl((t - g0) / 1.0); return (j ? .75 : 1) * 2.6 * q * q; } if (t < r0) return (j ? .75 : 1) * 2.6 * (1 - eio((t - back_) / .7)); const q = cl((t - r0) / (r1 - r0)); return (j ? .75 : 1) * RL * q * q; };
    // the full one does not stop: along the floor and away
    const END = onR(0, RL, BR), away = t => { const q = Math.max(0, t - run); return 3.5 * (1 - Math.exp(-q * 2.2)) + .3 * q; };
    s.Z = { U, r0, r1, run }; s.close = t => eio((t - run) / .8);
    s.sfx.push({ n: 'thud', t: g0, g: .4 }, { n: 'train', t: r0, g: .25 }, { n: 'thud', t: r1, g: .6 }, { n: 'pop', t: w(4, 'solid'), g: .5 }, { n: 'pop', t: w(4, 'thin'), g: .5 }, { n: 'train', t: run, g: .3 });
    orbit(s, [[{ t: 0 }, { at: [0, 5.6, 3.2], az: 0, el: 3, h: 12.4, fov: 34 }, 0], [{ t: .9 }, { at: [0, 4.2, 0], az: 7, el: 9, h: 29.2, fov: 34 }, 1.7], ['4', { at: [-5.2, 6.0, 0], az: 0, el: 6, h: 14.5, fov: 34 }, 1.0], ['5', { at: [0, 5.0, 0], az: 0, el: 8, h: 29.2, fov: 34 }, 1.0], [{ t: s.u[6].s - .82 }, { at: [0, 5.9, 0], az: 0, el: 8, h: 32, fov: 34 }, .7], [{ t: run }, { at: [9.8, 1.45, 1.7], az: 4, el: 8, h: 10.4, fov: 34 }, .8]], .12);
    return t => {
      const spin = cl((t - w(7, 'spin') + .1) / .9), kick = [0, 1].map(j => .5 * sin(PI * cl((t - w(7, 'move') + .1) / .8)));
      casks.forEach((c, j) => { let u = U(j, t) + (t < r0 ? kick[j] : 0), p = onR(j, u, BR), rot = -u / BR - (t < r0 ? TAU * eio(spin) : 0); if (!j && t > run) { const d = away(t); p = [END[0] + d, lerp(END[1], BR - .5, cl(d / 1.2)), END[2]]; rot = -(RL + d) / BR; } c.position.set(...p); c.rotation.z = rot; const off = cl((t - w(4, j ? 'thin' : 'solid') + .2) / .45); c.lid.visible = off < 1; c.lid.position.set(0, 2.2 * off, .68 + 1.4 * off); c.lid.rotation.x = -2 * off; });
      dots.forEach((D_, j) => { const a = w(j ? 8 : 9, j ? 'weight' : 'weight'); D_.forEach((o, i) => { const q = cl((t - a - i * .03) / .25) * (1 - cl((t - r0 + .1) / .3)); o.visible = q > 0; o.scale.setScalar(Math.max(.01, back(q))); }); });
      const vis_ = t > run - .1; man.root.visible = vis_; if (vis_) { const x = END[0] + away(t) - 2.2 - 2.4 * (1 - eo((t - run) / .8)); man.root.position.set(x, -.5, 1.9); man.root.scale.setScalar(1.4); man.root.updateMatrixWorld(true); posePerson(man, { ...man.st, base: 'walk', baseT: run, pbase: null, pace: 1.6 }); }
    };
  },
  draw(k) {
    const { t, s, on, P, g } = k, Z = s.Z; const out = 1 - cl(s.close(t) * 3); if (out <= 0) return; g.globalAlpha *= out;
    const span = (a, b, f = .25) => cl((t - a) / f) * (1 - cl((t - b) / f));
    // who is who, over each barrel
    for (const j of [0, 1]) { const a = span(k.at(j ? '2@empty' : '2@full'), k.at('7') - .1); if (a > 0) { const p = P(onR(j, Z.U(j, t), BR)); k.tag(j ? 'empty' : 'full', [p[0] + 75, p[1] - 85], j ? 'r' : 'n', { k: a, a, z: 58, al: 'left' }); } }
    { const a = cl((t - k.at('3@20') + .1) / .3) * (1 - cl((t - k.at('10@So') + .2) / .3)); if (a > 0 && !(t > k.at('4') && t < k.at('5'))) k.dim(onR(0, 0, -.9), onR(0, RL, -.9), '20 m', 'w', { k: a, a: a, z: 58 }); }
    // the two jobs
    if (t > k.at('7@move') - .1 && t < k.at('8')) for (const j of [0, 1]) { const u = Z.U(j, t); const A = P(onR(j, u + 1.4, BR)), B_ = P(onR(j, u + 4.2, BR)); k.arrow(A[0], A[1], B_[0], B_[1], 'b', 13, { k: on('7@move', .4), h: 34 }); k.tag('move', [(A[0] + B_[0]) / 2, (A[1] + B_[1]) / 2 + 52], 'b', { k: on('7@move', .3), z: 48 }); const c = P(onR(j, u, BR)), q = on('7@spin', .6); if (q > 0) { const pts = N(20, i => { const a = -2.6 + i / 19 * 4.6 * q; return [c[0] + cos(a) * 92, c[1] + sin(a) * 92]; }); k.pts(pts, 'g', 12); const e = pts[19], a = -2.6 + 4.6 * q + PI / 2; k.arrow(e[0], e[1], e[0] + cos(a) * 34, e[1] + sin(a) * 34, 'g', 10, { h: 30 }); k.tag('spin', [c[0] + 120, c[1] + 50], 'g', { k: q, z: 48, al: 'left' }); } }
    // where each one's energy goes
    const bar = (j, share, a0, sp, mv) => { const a = cl((t - a0) / .3) * (1 - cl((t - k.at('10@So') + .1) / .3)); if (a <= 0) return; const p = P(onR(j, j ? 8.6 : 7.4, BR)), W = 500, H = 70, x = 1040 - W, y = p[1] - (j ? 150 : 138), m = W * share; g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(8,10,17,.92)'; rr(g, x - 8, y - 8, W + 16, H + 16, 16); g.fill(); g.fillStyle = '#2f7ee8'; g.fillRect(x, y, m * cl((t - mv) / .5), H); g.fillStyle = '#d99a1c'; g.fillRect(x + m, y, (W - m) * cl((t - sp) / .5), H); g.fillStyle = '#ffffff'; g.font = '40px LMB'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (t > mv + .3) g.fillText(share > .6 ? 'move ⅔' : 'move ½', x + m / 2, y + H / 2 + 3); if (t > sp + .3) g.fillText(share > .6 ? 'spin ⅓' : 'spin ½', x + m + (W - m) / 2, y + H / 2 + 3); g.restore(); };
    bar(1, .5, k.at('8@So'), k.at('8@spinning'), k.at('8@moving')); bar(0, 2 / 3, k.at("9@it's"), k.at('9@spin'), k.at('9@moving'));
    // the empty one's distance, and what is left
    { const a = on('11@15', .4); if (a > 0) k.dim(onR(1, 0, -.75), onR(1, RL * .75, -.75), '15 m', 'g', { k: a, z: 62 }); const b = cl((t - k.at('12') - .1) / .4); if (b > 0) { k.dim(onR(1, RL * .75, -.75), onR(1, RL, -.75), '5 m', 'r', { k: b, z: 62 }); } }
  },
});
export default F;
