// NB11: firms as New Year's resolutions. The South Bank at midnight: the camera strolls along the river, one firm under each lamp.
import { PR, G, B, R, C, S, T, sign, texq, block, rod, shade, rng, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rr } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

// where each line happens along the embankment
const X = [-6, 0, 6, 12, 18, 24, 30, 36, 42, 48];
const D = {};
D.NB11 = {
  mood: 'night', look: { key: [1.02, .98, 1.12], sky: [.40, .40, .62], ground: [.34, .26, .30], bloom: .5, vig: .35 },
  title: "FIRMS AS NEW YEAR'S\n*RESOLUTIONS*", music: 'waltz*.9',
  end: { mode: 'climb', who: 'you,gs', arm: ['cheer', 'think'], x: ['grin', 'tired'] }, word: 'CLIMB', wordfor: 'for an invite',
  cast: {
    you: ['s2 h:mop/brown t:puffer/teal l:navy f:white hat:beanie/rust', -5.25, .35, -16, { x: 'smile' }],
    gs: ['s3 h:slick/brown t:robe/wine/cream l:char lan:royal/GOLDMAN_SACHS', .55, .1, -10, { x: 'proud' }],
    cit: ['s5 h:buzz/black t:tee/navy l:black f:white lan:navy/CITADEL', 6, .15, 0, { x: 'focus' }],
    c1: ['s1 h:crop/ginger t:tee/red l:char f:white', 9.2, .1, -35, { x: 'happy' }],
    c2: ['s4 h:bald t:tee/gold l:black f:white w:1.45 b:1.14 beard:black', 9.6, .15, -30, { x: 'angry' }],
    br: ['s8 h:side/grey t:suit/char/white l:char g mo:grey lan:black/BLACKROCK', 11.35, .25, 12, { x: 'smile' }],
    js: ['s1 h:curtain/sand t:sweater/forest l:tan g lan:royal/JANE_STREET', 17.6, .2, 8, { x: 'focus' }],
    opt: ['s2 h:fringe/black t:hoodie/orange l:navy hat:cap/black/OPTIVER', 23.55, .2, 10, { x: 'focus' }],
    ms: ['s6 h:bob/black t:suit/navy/white l:navy lash lan:navy/MORGAN_STANLEY', 29.25, .3, 18, { x: 'grin' }],
    mil: ['s2 h:parted/black t:vest/slate/white l:char lan:black/MILLENNIUM', 35.25, .5, 14, { x: 'angry' }],
  },
  set(s) {
    const W = (n, w) => s.wt(n, w);
    const A = { gs2: W(2, 'second'), hire: W(3, 'Hires'), fire: W(3, 'Fires'), better: W(3, 'better'), again: W(3, 'Hires#2'), bank: W(4, 'bank'), owns: W(4, 'Already'), ocaml: W(5, "It's"), read: W(6, 'Finishes'), eight: W(6, 'eight'), has: W(7, 'Has'), req: W(7, 'request'), team: W(8, 'whole'), must: W(8, "It's"), works: W(9, 'works'), climb: W(10, 'Climb') };
    // embankment, railings, river, the far bank
    s.add(PR.floor(72, 9, '#5d5668').at(21, 0, 2.2), ...N(62, i => B(.025, .006, 7, '#4a4456', -9 + i, 0, 2.2, { cast: false })));
    s.add(PR.floor(90, 22, '#141c3c').at(21, -.45, -13.3), B(72, .45, .3, '#3a3446', 21, -.45, -2.35), B(72, .09, .12, '#22202c', 21, .82, -2.25), ...N(150, i => B(.05, .82, .05, '#22202c', -9 + i * .42, 0, -2.25)));
    const rd = rng('nb11'); s.add(...N(150, () => B(.25 + rd() * .9, .012, .05, ['#ffd98a!', '#7fa8ff!', '#ff8fc0!'][Math.floor(rd() * 3)], -12 + rd() * 68, -.34, -3 - rd() * 16, { cast: false })));
    for (let i = 0; i < 46; i++) { const x = -16 + i * 1.7, h = 1.1 + rd() * 2.2; s.add(B(1.5, h, .5, ['#1d1b38', '#24213f', '#191733'][i % 3], x, -.4, -25, { cast: false }), ...N(5, () => B(.14, .14, .02, '#ffcf6a!', x - .55 + rd() * 1.1, .2 + rd() * (h - .9), -24.72, { cast: false }))); }
    // lamp posts between the stops, with little bulbs strung across
    for (let i = 0; i < 11; i++) { const x = -9 + i * 6; s.add(G(C(.05, .09, 2.9, '#1e1c28', 0, 0, 0, 8), S(.17, '#ffe2a0!', 0, 3.02, 0, 1), C(.14, .14, .06, '#1e1c28', 0, 3.16, 0, 8)).at(x, 0, -1.9)); for (let j = 1; j < 12; j++) s.add(S(.045, ['#ffd23f!', '#ff6a6a!', '#6fe3ff!'][j % 3], x + j * .5, 2.95 - .4 * sin(PI * j / 12), -1.9, 0)); }
    // the Eye and the clock tower walk along with you
    const eye = G(); const wheel = G(); wheel.add(T(4.1, .09, '#8fb6ff!', 0, 0, 0, 40), T(3.6, .035, '#c9d6ff!', 0, 0, 0, 40), ...N(16, i => rod([0, 0, 0], [cos(i * TAU / 16) * 4.1, sin(i * TAU / 16) * 4.1, 0], .022, '#aab6e0!')), ...N(20, i => S(.24, i % 2 ? '#ff6ab0!' : '#7fd8ff!', cos(i * TAU / 20) * 4.3, sin(i * TAU / 20) * 4.3, 0, 1)), S(.35, '#f4f1ec!', 0, 0, .1, 1)); wheel.position.set(0, 5.0, 0); eye.add(wheel, rod([-1.9, -.4, .3], [0, 5.0, .2], .13, '#c9ccd4'), rod([1.9, -.4, .3], [0, 5.0, .2], .13, '#c9ccd4')); s.add(eye);
    const face = texq(1.3, 1.3, (g, w, h) => { g.fillStyle = '#fff3c8'; g.beginPath(); g.arc(w / 2, h / 2, w * .48, 0, TAU); g.fill(); g.strokeStyle = '#1b1626'; g.lineWidth = w * .03; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.moveTo(w / 2 + sin(a) * w * .38, h / 2 - cos(a) * h * .38); g.lineTo(w / 2 + sin(a) * w * .44, h / 2 - cos(a) * h * .44); g.stroke(); } g.lineWidth = w * .055; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2, h * .12); g.stroke(); g.lineWidth = w * .08; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2, h * .26); g.stroke(); }, 0, 7.0, .86, 0, { glow: 1, cut: true, res: 200 });
    const ben = G(B(1.7, 6.2, 1.7, '#8a6a3a', 0, -.4, 0), B(2.0, 2.2, 2.0, '#a5824a', 0, 5.9, -.2), face, C(0, 1.3, 2.2, '#2f4a42', 0, 8.1, -.2, 4).ry(PI / 4), ...N(5, i => B(.12, 5.4, .05, '#ffd98a!', -.6 + i * .3, .2, .86))); s.add(ben);
    // fireworks
    const FW = N(6, i => { const col = ['#ffd23f!', '#ff5a7a!', '#5fe0a0!', '#6fb6ff!', '#ff9b3d!', '#d79bff!'][i]; const r = rng('fw' + i); const P = N(34, j => { const a = j * 2.4, y = 1 - 2 * (j + .5) / 34, q = Math.sqrt(1 - y * y); const m = S(.085, col, 0, 0, 0, 0); s.add(m); return { m, v: [cos(a) * q, y, sin(a) * q * .5], k: .7 + r() * .3 }; }); return { P, x: [-2.9, 2.6, -1.2, 3.1, .9, -3.2][i], y: [8.6, 7.6, 10.2, 9.8, 8.0, 6.4][i] }; });
    // a banner with the firm's mark over each stop
    ['GOLDMAN SACHS', 'CITADEL', 'BLACKROCK', 'JANE STREET', 'OPTIVER', 'MORGAN STANLEY', 'MILLENNIUM'].forEach((n, i) => s.add(sign(n, 1.9, .42, { bg: ['#1f4a7a', '#0b1f3a', '#111111', '#14321f', '#1c1c24', '#0a2a5c', '#1f4a7a'][i], c: '#ffffff', font: 'InterX', d: .04 }, X[i + 1], 3.5, -1.3)));
    // ---- stop 0: the list
    const list = texq(1.5, 1.9, (g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'NEW YEAR’S\nRESOLUTIONS', w * .06, h * .02, w * .88, h * .2, { font: 'Marker', c: '#b5283a' }); ['GOLDMAN SACHS', 'CITADEL', 'BLACKROCK', 'JANE STREET', 'OPTIVER', 'MORGAN STANLEY', 'MILLENNIUM'].forEach((n, i) => { const y = h * (.245 + i * .105); g.strokeStyle = '#1b1626'; g.lineWidth = w * .008; g.strokeRect(w * .07, y + h * .018, w * .07, w * .07); block(g, n, w * .2, y, w * .74, h * .085, { font: 'InterX', c: '#1b1626' }); }); }, 0, 0, .03, 0, { res: 420 });
    s.add(G(B(1.6, 2.0, .05, '#8a5a36', 0, -1.0, 0), list).at(-6.3, 1.95, -.4), rod([-6.9, 0, -.55], [-6.7, 1.0, -.4], .035, '#8a5a36'), rod([-5.7, 0, -.55], [-5.9, 1.0, -.4], .035, '#8a5a36'));
    // ---- stop 1: Goldman, up at five
    const alarm = G(C(.45, .45, .25, '#e0383e', 0, 0, 0, 20).rx(PI / 2).at(0, .55, -.12), texq(.72, .34, (g, w, h) => { g.fillStyle = '#141019'; g.fillRect(0, 0, w, h); block(g, '05:00', 0, 0, w, h, { font: 'Mono', c: '#ff5a4a' }); }, 0, .55, .14, 0, { glow: 1 }), ...[-1, 1].map(q => S(.17, '#d9a92f', q * .33, .98, 0, 1)), ...[-1, 1].map(q => rod([q * .2, .2, 0], [q * .34, 0, 0], .04, '#8a8d96'))); alarm.position.set(-.85, .62, -.2); s.add(alarm, B(.7, .62, .5, '#8a5a36', -.85, 0, -.2));
    s.add(R(1.9, .16, .8, '#4d6aa8', .25, 0, -.75, .06), R(.45, .14, .6, '#f4f1ec', 1.0, .14, -.75, .06));
    const day = texq(.75, .75, (g, w, h, t) => { const two = t >= A.gs2 - .05; g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); g.fillStyle = '#b5283a'; g.fillRect(0, 0, w, h * .28); block(g, 'JANUARY', 0, h * .03, w, h * .22, { font: 'InterX', c: '#fff' }); block(g, two ? '2' : '1', 0, h * .3, w, h * .68, { font: 'InterX', c: '#1b1626' }); }, 0, 0, .03, 0, { dyn: 1, res: 300 });
    s.add(G(B(.8, .8, .05, '#1e1e26', 0, -.4, 0), day).at(.75, 2.45, -.9), rod([.75, 0, -.95], [.75, 2.1, -.95], .025, '#8a8d96'));
    const zs = N(3, i => sign('Z', .28 + i * .08, .3 + i * .08, { bg: '#2a2860', c: '#cfe0ff', font: 'InterX', d: .02 })); zs.forEach(z => s.add(z));
    // ---- stop 2: Citadel's gym and the coaches
    const bells = N(2, i => { const d = PR.dbell(.5, '#23252f'); s.add(d); return d; });
    s.add(...[[5.05, -.6], [5.45, -.9], [7.1, -.8]].map(([x, z]) => PR.dbell(.55, '#2a54e8').at(x, .12, z)), G(B(1.5, .06, .9, '#2f323c'), B(1.3, .065, .75, '#b5283a')).at(6, 0, .1));
    const fired = sign('FIRED', .9, .36, { bg: '#e0383e', c: '#fff', font: 'Anton', d: .03 }); s.add(fired);
    const better = sign('BETTER\nCOACH', .95, .5, { bg: '#ffd23f', c: '#1b1626', font: 'InterX', d: .03 }); s.add(better);
    // ---- stop 3: BlackRock's piggy bank, and the bank
    const bank = G(B(2.3, 1.9, .5, '#d8c6a5'), B(2.5, .14, .65, '#f4ead8', 0, 0, .05), B(2.5, .2, .65, '#f4ead8', 0, 1.9, .05), ...N(4, i => C(.11, .13, 1.75, '#f4ead8', -.82 + i * .55, .14, .34, 10)), PR.floor(.01, .01, '#000'), sign('BANK', 1.2, .4, { bg: '#f4ead8', c: '#1b1626', font: 'InterX', d: .04 }, 0, 2.33, .3)); bank.position.set(12.5, 0, -1.35); s.add(bank);
    const owned = sign('BLACKROCK', 2.05, .55, { bg: '#111111', c: '#ffffff', d: .06 }); s.add(owned);
    const pig = G(R(.42, .3, .28, '#ff9bc8', 0, .06, 0, .13), R(.1, .12, .14, '#e87aa8', .24, .15, 0, .04), ...[-1, 1].flatMap(a => [-1, 1].map(b => C(.035, .035, .1, '#e87aa8', a * .12, 0, b * .08, 6))), ...[-1, 1].map(b => S(.018, '#1b1626', .19, .27, b * .07, 0)), B(.12, .015, .04, '#7a3a58', -.03, .36, 0)); pig.position.set(11.95, 1.0, .55); s.add(pig);
    const coin = C(.09, .09, .025, '#f2c14e', 0, 0, 0, 14).rx(PI / 2); s.add(coin);
    // ---- stop 4: Jane Street learns a language
    const book = texq(.9, .62, (g, w, h, t) => { const o = t >= A.ocaml - .05; g.fillStyle = o ? '#e2702d' : '#2a54e8'; g.fillRect(0, 0, w, h); block(g, o ? 'LEARN\nOCAML' : 'LEARN A NEW\nLANGUAGE', w * .08, h * .08, w * .84, h * .84, { font: 'InterX', c: '#fff' }); }, 0, 0, .04, 0, { dyn: 1, res: 420 });
    const bk = G(B(.96, .68, .06, '#f4f1ec', 0, -.34, 0), book); bk.position.set(18.1, 1.17, .65); bk.rotation.y = -.1; s.add(bk);
    const code = sign('let () =\n  print_endline\n  "bonjour"', 1.6, 1.0, { bg: '#0e1424', c: '#4be08a', font: 'Mono', d: .05, al: 'center' }); code.position.set(18.25, 2.65, -.6); s.add(code);
    // ---- stop 5: Optiver's reading list
    s.add(B(.9, .55, .6, '#8a5a36', 24.55, 0, .1));
    const books = N(9, i => { const b = G(B(.6, .1, .42, ['#b5283a', '#2a54e8', '#2f7d3e', '#d9a92f', '#6a3fa0'][i % 5]), B(.02, .08, .4, '#f4f1ec', .3, .01, 0)); s.add(b); return b; });
    const watch = PR.digi(t => { const q = cl((t - A.read) / Math.max(.4, A.eight - A.read + .3)); const m = Math.round(480 * q); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }, 1.15, .52, 24.0, 2.6, -.5, 0, { c: '#4be08a' }); s.add(watch);
    // ---- stop 6: Morgan Stanley's request
    const card = texq(1.55, 1.7, (g, w, h, t) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#0a66c2'; g.fillRect(0, 0, w, h * .15); block(g, 'LinkedIn', 0, h * .02, w, h * .11, { font: 'InterX', c: '#fff' }); block(g, 'Morgan Stanley', w * .08, h * .19, w * .84, h * .22, { font: 'InterX', c: '#1b1626' }); block(g, 'sent you a connection request', w * .08, h * .45, w * .84, h * .22, { font: 'InterM', c: '#474d6e' }); const p = t >= A.req; rr(g, w * .08, h * .73, w * .84, h * .19, h * .09); g.fillStyle = p ? '#1f9d55' : '#0a66c2'; g.fill(); block(g, p ? 'Accept  ✓' : 'Accept', w * .1, h * .75, w * .8, h * .15, { font: 'InterB', c: '#fff' }); }, 0, 0, .04, 0, { dyn: 1, glow: 1, res: 320 });
    const req = G(R(1.67, 1.82, .07, '#15161d', 0, -.91, 0, .08), card); req.position.set(30.45, 2.1, .2); s.add(req);
    // ---- stop 7: Millennium's dry January
    s.add(sign('DRY JANUARY', 2.6, .5, { bg: '#1f4a7a', c: '#fff', font: 'InterX', d: .05 }, 36, 3.0, -1.0), rod([34.75, 0, -1.02], [34.75, 3.0, -1.02], .035, '#8a8d96'), rod([37.25, 0, -1.02], [37.25, 3.0, -1.02], .035, '#8a8d96'));
    const team = N(4, i => { const e = s.extra(['s3 h:bun/blond t:sweater/purple l:char lash', 's6 h:curly/black t:shirt/sky l:navy', 's1 h:ring/grey t:sweater/olive l:brown g', 's4 h:pony/ginger t:hoodie/slate l:navy'][i], 35.9 + (i % 2) * .8, -.9 + Math.floor(i / 2) * .75, -8, {}); const gl = G(C(.075, .065, .2, '#bfe8ff', 0, 0, 0, 10)); gl.position.set(0, .95, .34); e.add(gl); e.glass = gl; return e; });
    const must = sign('MANDATORY', 2.0, .55, { bg: '#e0383e', c: '#fff', font: 'Anton', d: .05 }); s.add(must);
    // ---- stop 8: you, ten minutes a day
    const sums = ['17 × 6 = 102', '35% of 80 = 28', '144 ÷ 12 = 12', '23 + 58 = 81', '9 × 13 = 117'].map((q, i) => { const m = sign(q, 1.25, .34, { bg: '#1d2350', c: '#ffd23f', font: 'InterX', d: .03 }); s.add(m); return m; });
    const tick = texq(1.1, 1.1, (g, w, h) => { g.fillStyle = '#1f9d55'; g.beginPath(); g.arc(w / 2, h / 2, w * .48, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = w * .12; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(w * .25, h * .52); g.lineTo(w * .43, h * .7); g.lineTo(w * .76, h * .32); g.stroke(); }, 42, 2.75, -.3, 0, { glow: 1, cut: true, res: 300 }); s.add(tick);
    const ph = G(R(.17, .3, .03, '#15161d', 0, -.15, 0, .02), B(.14, .25, .004, '#2c46d8!', 0, -.125, .018)); s.prop('ph', ph, [0, .02, .08, 0, 0, 0]); ph.position.set(0, -9, 0); s.P.you.ev.hold.push({ t: -9, v: 'ph', h: 'R' }); s.P.you.ev.arm[0].v = 'hold';
    // ---- stop 9: Climb, on the big screen by the water
    const SW = 2.35, SH = 3.15;
    const scr = G(R(SW + .16, SH + .16, .12, '#0e1330', 0, -(SH + .16) / 2, 0, .08), texq(SW, SH, (g, w, h, t) => screen(g, w, h, 'climb', Math.max(0, t - A.climb + .4), { per: .8 }), 0, 0, .07, 0, { dyn: 1, glow: 1, res: 320 })); scr.position.set(48.0, 2.55, -.6); s.add(scr, ...[-1, 1].map(q => rod([48 + q * .9, 0, -.62], [48 + q * .9, 1.0, -.62], .06, '#8a8d96')));

    // ---- one strolling camera: it glides to the next lamp as each firm is named
    const line = t => { let n = 1; while (n < 10 && t >= W(n + 1) - .25) n++; return n; };
    const VIEW = [null, [8.4, 1.6, 1.6], [7.8, 1.7, 1.45], [8.8, 1.8, 1.45], [8.2, 1.7, 1.45], [7.6, 1.8, 1.55], [7.8, 1.7, 1.45], [7.7, 1.8, 1.55], [8.4, 2.0, 1.6], [7.6, 1.7, 1.5], [8.1, 1.9, 1.95]];
    const at = t => { const n = line(t), k = n === 1 ? 1 : eio((t - (W(n) - .25)) / .55), a = n === 1 ? 1 : n - 1; return { x: lerp(X[a - 1], X[n - 1], k), v: VIEW[n].map((q, i) => lerp(VIEW[a][i], q, k)), n }; };
    s.cams.stroll = t => { const q = at(t), drift = .12 * sin(t * .5); return { eye: [q.x + drift, q.v[1] - .25, q.v[0]], look: [q.x, q.v[2], 0], fov: 36 }; };

    return (t, c) => {
      const q = at(t), n = q.n, P = s.P;
      eye.position.set(q.x + 1.6 - (q.x % 6) * .0 - q.x * .012, 0, -21); wheel.rotation.z = t * .12; ben.position.set(q.x - 4.3 + q.x * .012, 0, -22.5);
      FW.forEach((f, i) => { const per = t >= A.works && n === 9 ? 1.1 : 2.1, a = ((t + i * .37) % per) / per; f.P.forEach(p => { const d = eo(a) * 1.9 * p.k; p.m.position.set(q.x * 1 + f.x + p.v[0] * d, f.y + p.v[1] * d - a * a * .9, -14 + p.v[2] * d); p.m.scale.setScalar(Math.max(.01, (1 - a * a) * (a < .04 ? 0 : 1))); }); });
      // you: by the list, then at your own lamp, then by the screen
      if (n === 10) { P.you.root.position.set(46.7, 0, .7); P.you.root.rotation.y = .3; } else if (n >= 8) { P.you.root.position.set(41.75, 0, .35); P.you.root.rotation.y = .08; }
      P.gs.root.visible = n === 1 ? false : true;
      // Goldman: up, then flat out on the second
      const slept = t >= A.gs2 - .05 && n < 9;
      if (slept) { const k = eo((t - A.gs2 + .05) / .3); P.gs.root.position.set(lerp(.55, -.55, k), .32 * k, lerp(.1, -.72, k)); P.gs.root.rotation.z = -PI / 2 * k; P.gs.root.rotation.y = 0; } else P.gs.root.rotation.z = 0;
      zs.forEach((z, i) => { const k = (t * .6 + i / 3) % 1; z.visible = slept && n === 2; z.position.set(.45 + k * .5 + i * .1, .9 + k * 1.1, -.4); }); alarm.rotation.z = !slept && n === 2 ? .12 * sin(t * 45) : 0;
      // Citadel: a coach, fired; a better coach
      const c1 = P.c1.root, c2 = P.c2.root; { const i = eio((t - A.hire + .15) / .5), o = eio((t - A.fire - .45) / .9); c1.visible = t >= A.hire - .15 && o < 1; c1.position.set(lerp(8.3, 6.85, i) + 1.9 * o, 0, .1); c1.rotation.y = o > 0 ? 1.4 : -.6; }
      { const i = eio((t - A.again + .1) / .5); c2.visible = t >= A.again - .1; c2.position.set(lerp(8.6, 7.0, i), 0, .15); c2.rotation.y = -.45; }
      fired.visible = t >= A.fire && t < A.again; fired.position.set(6.75, 2.3, .4); fired.rotation.z = -.14;
      better.visible = t >= A.better; better.position.set(6.85, 2.65, .1);
      bells.forEach((d, i) => { const lift = n === 3 ? abs(sin(t * 3.2 + i * PI / 2)) : 0; d.position.set(6 + (i ? .5 : -.5), 1.0 + lift * .5, .3); });
      // BlackRock: a coin for the pig; the bank already theirs
      { const k = (t * 1.1) % 1; coin.position.set(11.93, 1.95 - k * .55, .55); coin.visible = t < A.owns; coin.rotation.z = t * 6; }
      owned.visible = t >= A.owns - .05 && n === 4; { const k = eo((t - A.owns) / Math.max(.25, A.bank - A.owns)); owned.position.set(12.5, lerp(5.2, 2.33, k), -.9); owned.rotation.z = -.08 * k; }
      // Jane Street
      code.visible = t >= A.ocaml - .05; code.scale.setScalar(Math.max(.01, back((t - A.ocaml + .05) / .25)));
      // Optiver: nine books, one after another, in eight minutes
      books.forEach((b, i) => { const k = eio((t - (A.read + i * Math.max(.12, (A.eight - A.read + .3) / 9))) / .35); b.position.set(lerp(24.55, 22.95, k), lerp(.55 + (8 - i) * .1, .0 + i * .1, k) + sin(PI * k) * 1.3, lerp(.1, .35, k)); b.rotation.z = k * TAU; });
      // Morgan Stanley
      req.visible = t >= A.has - .08; { const k = back((t - A.has + .08) / .3); req.scale.setScalar(Math.max(.01, k)); }
      // Millennium: everybody, together
      team.forEach((e, i) => { const up = t >= A.must; e.glass.position.y = up ? 1.45 + .03 * sin(t * 4) : .95; e.visible = n === 8 && t >= A.team - .9 + i * .12; });
      must.visible = t >= A.must - .03; { const k = cl((t - A.must + .03) / .14); must.position.set(36, 2.38, -.6); must.scale.setScalar(lerp(2.2, 1, k)); must.rotation.z = -.08; }
      // you: the one that works
      sums.forEach((m, i) => { const a = W(9) + .25 + i * .38, k = cl((t - a) / 1.6); m.visible = n === 9 && t >= a && t < A.works; m.position.set(42 + (i % 2 ? .75 : -.65), 1.5 + k * 1.9, -.4); }); tick.visible = t >= A.works - .05 && n === 9; tick.scale.setScalar(Math.max(.01, back((t - A.works + .05) / .25)));
      scr.visible = n >= 9;
    };
  },
  shots: `
1 cam stroll long | you:smile+think | #cym:.6
2 cam stroll long | gs:proud+cheer | #clock@Get ; #bell@five
.@Lasts cam stroll long | gs:sleep+rest | #slide@second ; #wah:.5@second
3 cam stroll long | cit:focus+cheer, c1:happy+clap@Hires, c1:sad+droop@Fires, c2:angry+cross@better | #whistle@Hires ; #stamp@Fires ; #thud@better
4 cam stroll long | br:smile+hold | #coin ; #coin@money ; #crash:.4@bank
5 cam stroll long | js:focus+hold | #paper@Learn ; #ding@OCaml
6 cam stroll long | opt:focus+think | #tick@Read ; #paper@Finishes ; #ding@minutes
7 cam stroll long | ms:grin+present | #pop@Has ; #ding@request
8 cam stroll long | mil:angry+pointcam | #thud@Dry ; #stamp@It's
9 cam stroll long | you:focus+hold | #tick@Mental ; #tick@maths
.@That cam stroll long | you:star+cheer@works | #fanfare:.7@works
10 cam stroll long | you:happy+present | #whoosh ; #ding@Climb
`,
};
export default D;
