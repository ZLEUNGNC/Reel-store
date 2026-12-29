// RN27: a marble bank lobby. A six-page CV and a one-page CV go through a giant CV Rater: 41 and 100. Then the six pages fold in half, and so does the bank.
import { PR, G, B, R, C, S, T, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, bake, STK } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const SY = 4.3, SZ = -3.6;   // the big screen: centre height and wall line
const D = {};
D.RN27 = {
  mood: 'court', apron: false, look: { key: [1.3, 1.16, .94], sky: [.56, .52, .56], ground: [.42, .33, .24] },
  title: "NEVER CALL RENN'S\nCV *SHORT*", music: 'lofi*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn',
  gap: { 2: 1, 3: .9, 4: .8, 5: .9, 6: 2.2, 7: 1, 8: 1.3, 9: 1.4, 10: 4, 11: .8 },
  end: { mode: 'cv', who: 'renn,md', arm: ['inpockets', 'shrug'] }, stk: { from: 41, to: 100, lines: ['Cut pages two to six', 'Add a number', 'Cut "synergy"'] },
  cast: {
    renn: [RENN, -.95, .1, 16, { arm: 'inpockets', talk: 'inpockets', x: 'flat' }],
    md: ['s6 h:side/grey t:suit/#1f1a17/white/#b58f5a l:#1f1a17 f:black g firm:J.P._MORGAN', .95, .1, -16, { to: 'renn', x: 'smug' }],
  },
  set(s) {
    const r = rng('rn27'), [bg, fg, gold] = PAL['J.P. MORGAN'];
    // marble floor, back wall with tall windows, fluted columns, a gold-edged desk, a chandelier
    s.add(B(30, .1, 30, '#d9d2c4', 0, -.11, -2));
    s.add(bake(N(20 * 24, i => { const x = i % 20, z = Math.floor(i / 20); return (x + z) % 2 ? [.78, .012, .78, '#6d6359', -7.6 + x * .8, -.012, -7 + z * .8] : [.78, .012, .78, '#ede7da', -7.6 + x * .8, -.012, -7 + z * .8]; })));
    const wall = B(18, 10, .2, '#b9a98c', 0, 0, SZ - .3); wall.isWall = 1; s.add(wall);
    s.add(...[-1, 1].map(q => G(B(1.3, 4.6, .08, '#ffe9b8!', 0, 1.2, 0), ...[-.33, .33].map(x => B(.07, 4.6, .12, '#8a7658', x, 1.2, .02)), ...[2.3, 3.5, 4.7].map(y => B(1.3, .07, .12, '#8a7658', 0, y, .02))).at(q * 4.3, 0, SZ - .15)));
    s.add(...[-5.6, -2.7, 2.7, 5.6].map((x, i) => G(C(.42, .46, .25, '#c9bda4', 0, 0, 0, 12), C(.3, .34, 7, '#e8e0cc', 0, .25, 0, 12), ...N(8, k => B(.04, 6.6, .04, '#cfc4a8', cos(k * TAU / 8) * .32, .4, sin(k * TAU / 8) * .32)), C(.46, .3, .35, gold, 0, 7.2, 0, 12)).at(x, 0, i % 3 ? -2.9 : -1.4)));
    s.add(G(B(2.4, 1.0, .7, '#3a2a20'), B(2.55, .09, .85, gold, 0, 1.0, 0), B(2.2, .08, .04, gold, 0, .5, .36), PR.laptop ? PR.laptop('oa', -.5, 1.09, 0, PI) : null).at(-4, 0, -.9).ry(.5));
    const chand = G(C(.015, .015, 1.6, '#3a2a20', 0, .2, 0), T(.75, .04, gold, 0, .2, 0, 24).rx(PI / 2), ...N(14, i => S(.07, '#fff3c4!', cos(i * TAU / 14) * .75, .12, sin(i * TAU / 14) * .75, 0))).at(0, 7.3, -1.6); s.add(chand);
    // two tall banners, each hinged half way so it can fold like the pages do
    const banners = [-1, 1].map(q => {
      const draw = half => (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = gold; g.fillRect(W * .06, 0, W * .04, H); g.fillRect(W * .9, 0, W * .04, H); block(g, half ? 'J.P.' : 'MORGAN', W * .14, H * .2, W * .72, H * .6, { font: 'Serif', c: fg }); };
      const top = G(B(1.3, 1.1, .04, gold, 0, 0, -.025), texq(1.3, 1.1, draw(1), 0, .55, .0, 0, { res: 300 })).at(0, 1.1, 0), bot = G(B(1.3, 1.1, .04, gold, 0, 0, -.025), texq(1.3, 1.1, draw(0), 0, .55, .0, 0, { res: 300 }));
      const g = G(bot, top, C(.04, .04, 1.55, gold, 0, 0, 0).rz(PI / 2).at(.77, 2.24, 0)).at(q * 2.65, 3.3, -2.3); s.add(g); return { g, top };
    });
    s.add(sign('J.P. MORGAN', 3.4, .62, { bg, c: fg, font: 'Serif', b: .06, bc: gold }, 0, 6.75, SZ - .1));
    // the CV Rater
    const t3 = s.wt(3), t4 = s.wt(4) - .1, t5 = s.wt(5) - .1, t11 = s.wt(11) - .1;
    const draw = (g, W, H, t) => {
      // the screen goes dark while the pages fold, so the white paper stands out in front of it
      if (t >= s.wt(9) - .1 && t < t11) { g.fillStyle = '#141a30'; g.fillRect(0, 0, W, H); return; }
      let o, q, lab;
      if (t < t4) { q = 0; lab = t < t3 + .6 ? 'DROP YOUR CV HERE' : 'READING BOTH CVs'; o = { from: 0, to: 0, lines: ['Numbers', 'Verbs', 'Length'] }; }
      else if (t < t5) { q = t - t4; lab = 'THE BANKER · 6 PAGES'; o = { from: 0, to: 41, lines: ['Cut pages two to six', 'Add a number', 'Cut "synergy"'] }; }
      else if (t < t11) { q = t - t5; lab = 'RENN · 1 PAGE'; o = { from: 41, to: 100, lines: ['Nothing to change', 'Nothing to add', 'Nothing else'] }; }
      else { q = t - t11; lab = 'CHANGE THESE FIRST'; o = { from: 41, to: 41, lines: ['1. Cut pages two to six', '2. Add a number', '3. Cut "synergy"'] }; }
      screen(g, W, H, 'cv', q, o);
      const u = W / 400, y0 = 50 * u + (H - 50 * u) * .05; g.fillStyle = STK.bg; g.fillRect(0, y0 - 2 * u, W, 20 * u); g.fillStyle = t >= t5 && t < t11 ? '#b8860b' : STK.blue; g.font = `${16 * u}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, W / 2, y0 + 8 * u);
      if (t >= t3 + .4 && t < t4) { const y = 80 * u + (H - 110 * u) * abs(sin((t - t3) * 2.2)); g.fillStyle = 'rgba(31,200,110,.35)'; g.fillRect(0, y - 14 * u, W, 28 * u); g.fillStyle = '#1fc86e'; g.fillRect(0, y - 2 * u, W, 4 * u); }
    };
    s.add(G(B(3.18, 3.78, .14, '#15161d', 0, -1.89, -.09), B(3.3, .1, .2, gold, 0, -1.99, -.06), texq(3.0, 3.6, draw, 0, 0, .0, 0, { dyn: 1, res: 340, glow: 1 })).at(0, SY, SZ));
    // pages
    const lines = (g, W, H, y0, y1, seed) => { const q = rng(seed); g.fillStyle = '#6b6f80'; for (let y = y0; y < y1; y += W * .075) g.fillRect(W * .1, y, W * (.45 + q() * .35), W * .025); };
    const bankPage = (i, top) => (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.strokeStyle = '#8d8f9c'; g.lineWidth = W * .02; g.strokeRect(0, 0, W, H); if (top) { block(g, i ? 'PAGE ' + (i + 1) : 'THE BANKER', W * .06, H * .05, W * .88, H * .3, { font: 'InterX', c: '#1f1a17' }); lines(g, W, H, H * .45, H * .95, 'p' + i); } else lines(g, W, H, H * .08, H * .9, 'b' + i); };
    const page = (i, w, h) => { const half = top => G(B(w, h / 2, .006, '#f1eee6', 0, 0, -.005), texq(w, h / 2, bankPage(i, top), 0, h / 4, .0, 0, { res: 620 })); const top = half(1), bot = half(0);
      // the back of the folding half: grey paper with a heavy edge, so a folded page reads as folded
      top.add(texq(w, h / 2, (g, W, H) => { g.fillStyle = '#d5d0c2'; g.fillRect(0, 0, W, H); g.strokeStyle = '#4a4650'; g.lineWidth = W * .04; g.strokeRect(0, 0, W, H); lines(g, W, H, H * .2, H * .85, 'k' + i); }, 0, h / 4, -.0095, PI, { res: 620 })); bot.position.y = -h / 2; const g = G(top, bot); s.add(g); return { g, top, i }; };
    const six = N(6, i => page(i, .5, .7));
    const renPage = (g, W, H) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, W, H); g.strokeStyle = '#d4a017'; g.lineWidth = W * .05; g.strokeRect(W * .025, W * .025, W * .95, H - W * .05); block(g, 'RENN', W * .1, H * .3, W * .8, H * .34, { font: 'Serif', c: '#c8920c' }); };
    const one = G(B(.6, .84, .006, '#d4a017', 0, -.42, -.006), texq(.6, .84, renPage, 0, 0, .0, 0, { res: 620, glow: 1 })); s.add(one);
    // gold for a hundred
    const rays = G(...N(18, i => G(B(.2, 5.2, .02, '#ffd23f@.4', 0, 1.4, 0, { cast: false })).rz(i / 18 * TAU))).at(0, SY, SZ - .14); s.add(rays);
    const bits = N(110, i => { const m = B(.09, .05, .012, ['#ffd23f!', '#e8b020!', '#fff3c4!'][i % 3], 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * 6, y: 4 + r() * 5, z: -3 + r() * 4, v: 1 + r() * 1.3, p: r() * 9 }; });
    s.cams.lobby = (t, lt, k) => ({ eye: [lerp(.9, .3, eio(k)), 2.0, lerp(10, 9, k)], look: [0, 3.0, -2], fov: 46 });
    s.cams.six = { eye: [.15, 2.1, 6.4], look: [0, 2.05, 0], fov: 38 };
    s.cams.feed = { eye: [-.5, 2.2, 10], look: [0, 3.0, -2], fov: 46 };
    s.cams.scr = { eye: [0, 3.9, 4.8], look: [0, 3.95, SZ], fov: 40 };
    s.cams.gold = (t, lt, k) => ({ eye: [0, lerp(1.3, 1.0, k), lerp(8.5, 10.5, eio(k))], look: [0, 3.6, -2], fov: 50 });
    s.cams.page = (t, lt, k) => ({ eye: [0, 2.6, lerp(4.5, 4.1, eio(k))], look: [0, 2.5, 1.2], fov: 38 });
    s.cams.fold = (t, lt, k) => ({ eye: [lerp(-.3, .3, k), 2.4, lerp(7.2, 7.8, k)], look: [0, 2.6, .5], fov: 40 });
    s.cams.bank = (t, lt, k) => ({ eye: [lerp(-1.4, -.6, k), 1.0, lerp(9.6, 10.4, k)], look: [0, 3.0, -2], fov: 52 });
    const t2 = s.wt(2) - .1, rate = s.wt(3, 'Rater', 1, 'e'), t8 = s.wt(8) - .1, t9 = s.wt(9) - .1, hundred = s.wt(5, 'hundred');
    s.sfx.push({ n: 'cards', t: s.wt(2, 'Mine'), g: 1 }, { n: 'swish', t: t3 + .3, g: 1 }, { n: 'riser', t: t5, g: .7 }, { n: 'ding', t: hundred, g: 1 }, { n: 'harp', t: hundred + .1, g: 1 }, { n: 'gong', t: hundred + .2, g: .5 });
    N(6, i => s.sfx.push({ n: 'clack', t: t9 + .9 + i * .34, g: .9 }, { n: 'paper', t: t9 + .75 + i * .34, g: 1 }));
    s.sfx.push({ n: 'rumble', t: t9 + 3.2, g: .9 }, { n: 'boom', t: t9 + 3.9, g: .7 });
    return (t, c) => {
      // the two CVs: held up, fed into the screen, then back for their close-ups
      const fly = eio((t - t3 - .3) / Math.max(.6, rate - t3));
      six.forEach(({ g, top, i }) => {
        const col = i % 3, row = Math.floor(i / 3);
        const a = [.16 + col * .4, 2.74 - row * .6, .3];
        let vis = t >= t2 && fly < .97, p = a, sc = t < t2 ? 0 : back(cl((t - s.wt(2, 'Mine') - i * .12) / .3)) || 0, fold = 0;
        if (t < s.wt(2, 'Mine')) { vis = t >= t2 && i === 0; sc = 1; }
        p = a.map((v, j) => lerp(v, [.0, SY, SZ + .1][j], fly)); sc *= .8 * (1 - .8 * fly);
        if (t >= t9 && t < t11) { vis = true; const u = t - t9; p = [(col - 1) * .74, 3.35 - row * 1.08, .7]; sc = 1.4; fold = eio((u - .75 - i * .34) / .45); }
        g.visible = vis; g.position.set(p[0], p[1] + (fold ? 0 : .015 * sin(t * 2 + i)), p[2]); g.scale.setScalar(Math.max(.01, sc)); top.rotation.x = fold * PI * .985;
      });
      const oneUp = t >= t2 && fly < .97; one.visible = oneUp || (t >= t8 && t < t9);
      if (t >= t8 && t < t9) { one.position.set(0, 2.55, 1.2); one.scale.setScalar(1.15); } else { one.position.set(lerp(-.6, 0, fly), lerp(2.45, SY, fly) + .015 * sin(t * 2), lerp(.3, SZ + .1, fly)); one.scale.setScalar(1 - .8 * fly); }
      // a hundred
      const q = t - hundred; rays.visible = q >= 0 && t < t8; rays.rotation.z = t * .2; rays.scale.setScalar(Math.max(.01, eo(cl(q / .8))));
      bits.forEach(o => { o.m.visible = q >= 0 && t < t8 && o.y - o.v * q > 0; if (o.m.visible) { o.m.position.set(o.x + .2 * sin(q * 3 + o.p), o.y - o.v * q, o.z); o.m.rotation.set(q * 4 + o.p, o.p, q * 2); } });
      // and the bank folds too
      banners.forEach(({ top }, i) => { top.rotation.x = PI * .97 * eio((t - t9 - 3.2 - i * .25) / .7); });
      chand.rotation.z = t > t9 + 3.9 ? .09 * sin((t - t9 - 3.9) * 4) * Math.max(0, 1 - (t - t9 - 3.9) / 4) : 0;
      s.P.renn.straw.rotation.x = t > s.wt(7) && t < s.wt(7) + .8 ? -.12 * sin((t - s.wt(7)) * 8) : 0;
    };
  },
  shots: `
1 cam lobby long | md:smug+look>renn | #wind:.4
.@tell low renn orbit long f28 | renn:flat | #tick
2 cam six long | md:proud+present@One | #pop@One
3 cam feed long | md:smug+rest | -
4 cam scr static long | - | #count
5 cam scr static long | md:shock+drop | #count
.@hundred+1 cam gold long | md:shock+headhold+look>up | -
6 mcu md long | md:scared+shrug+look>renn | #tick
7 xcu renn static dutch long | renn:smug | #ding
8 cam page static long | - | #harp@Renn
9 cam fold long | md:shock+rest+look>up | -
10+-2.4 cam bank long | md:shock+headhold | -
10 low renn orbit- long f28 | renn:flat | #ding
11 cam scr static long | md:sad+droop | #pop@change
`,
};
export default D;
