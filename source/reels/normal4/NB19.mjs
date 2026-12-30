// NB19: home from uni. A brick terrace: Mum on the doorstep under a banner, neighbours hanging out of upstairs windows.
// That night your bedroom window becomes the CV rater, and on the way back the bus shelter advertises it.
import { PR, G, B, R, C, S, T, sign, texq, block, rr, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng, shade } from '../../core/base2.mjs';
import { screen } from '../../core/ui.mjs';

const FZ = -1.6, BX = 20;   // the front of the terrace; the bus stop down the road
// a house front with real holes in it, so people can lean out of the windows
const front = (x0, x1, h, col, holes) => {
  const xs = [...new Set([x0, x1, ...holes.flatMap(q => [q[0], q[1]])])].sort((a, b) => a - b), ys = [...new Set([0, h, ...holes.flatMap(q => [q[2], q[3]])])].sort((a, b) => a - b), out = [];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) { const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2; if (holes.some(q => x > q[0] && x < q[1] && y > q[2] && y < q[3])) continue; out.push(B(xs[i + 1] - xs[i], ys[j + 1] - ys[j], .16, col, x, ys[j], FZ)); }
  return G(...out);
};
const frame = (q, c = '#f4f1ec') => { const [a, b, y0, y1] = q, w = b - a, x = (a + b) / 2; return G(B(w + .18, .09, .26, c, x, y0 - .09, FZ + .05), B(w + .16, .08, .2, c, x, y1, FZ + .03), B(.08, y1 - y0, .2, c, a - .02, y0, FZ + .03), B(.08, y1 - y0, .2, c, b + .02, y0, FZ + .03)); };

const D = {};
D.NB19 = {
  mood: 'day', look: { key: [1.3, 1.14, .96] },
  title: "CAME HOME FROM UNI.\n*MUM'S TOLD EVERYONE.*", music: 'bossa*.9',
  end: { mode: 'cv', who: 'y,m', arm: ['shrug', 'thumbs2'], x: ['nerv', 'proud'] }, stk: { from: 52, to: 88, lines: ['Show what you did in Excel', 'Add a number', 'Finish the first line'] },
  cast: {
    y: ['s5 h:mop/brown t:hoodie/slate l:char f:white', 1.0, -.25, -20, { to: 'm' }],
    m: ['s2 h:bob/ginger t:apron/pink/white l:slate lash', -.15, -1.2, 12, { to: 'y' }],
    a: ['s1 h:curly/grey t:robe/wine/cream g wr lash', -2.08, -1.95, 6, { to: 'y', y: 1.92 }],
    n2: ['s4 h:bun/black t:sweater/forest g', 2.2, -1.95, -8, { to: 'y', y: 1.92 }],
    gd: ['s3 h:ring/white t:vest/olive/cream l:brown mo:white g wr', 1.18, -1.95, -10, { to: 'y', arm: 'hold' }],
    co: ['s6 h:flat/black t:tee/lime/white l:navy f:white', -1.45, -.35, 30, { to: 'y' }],
  },
  set(s) {
    // pavement, kerb, road
    s.add(PR.floor(60, 8, '#b9b2a8').at(8, 0, 0), ...N(30, i => B(.02, .006, 4, '#9d968c', -7 + i * 1.1, 0, .2, { cast: false })), B(60, .05, .2, '#e8e2d6', 8, 0, 2.35), PR.floor(60, 14, '#4a4c58').at(8, -.02, 9.4));
    const D1 = [-.62, .42, 0, 2.2], W0 = [.68, 1.56, .9, 2.05], UP = [-1.05, 1.05, 2.72, 5.12], WL = [-2.6, -1.6, 2.75, 4.0], WR = [1.74, 2.74, 2.75, 4.0], LD = [-3.9, -3.0, 0, 2.2], LW = [-2.6, -1.5, .9, 2.05], RW = [3.2, 4.2, .9, 2.05];
    s.add(front(-4.7, -1.56, 5.6, '#a9533f', [LD, LW, WL]), front(-1.56, 1.68, 5.6, '#c0704a', [D1, W0, UP]), front(1.68, 4.9, 5.6, '#8f5a48', [WR, RW]));
    s.add(frame(D1), frame(W0), frame(UP), frame(WL), frame(WR), frame(LW, '#e8d9b8'), frame(RW), frame(LD, '#e8d9b8'));
    // mortar lines, roofs, chimneys, drainpipes
    s.add(...N(26, i => B(9.6, .012, .004, '#b98b74', .1, .2 + i * .21, FZ + .06, { cast: false })).filter((m, i) => i < 4));
    s.add(...[[-3.15, 3.05], [.05, 3.3], [3.3, 3.15]].map(([x, w], i) => G(B(w, .5, .9, i === 1 ? '#3f4254' : '#4a3d48', x, 5.6, FZ - .2), B(.34, .6, .34, '#8f4a38', x + .9, 6.0, FZ - .3), C(.08, .09, .2, '#c98455', x + .9, 6.6, FZ - .3, 8))), ...[-1.56, 1.68].map(x => C(.045, .045, 5.6, '#2a2d38', x, 0, FZ + .12, 8)));
    // dark rooms behind the windows, curtains
    for (const q of [W0, UP, WL, WR, LW, RW, D1]) s.add(B(q[1] - q[0] + .3, q[3] - q[2], .04, '#2b2433', (q[0] + q[1]) / 2, q[2], FZ - .75, { cast: false }));
    for (const q of [W0, WL, WR, LW, RW]) s.add(...[0, 1].map(e => B(.16, q[3] - q[2], .03, '#e3a12e', e ? q[1] - .08 : q[0] + .08, q[2], FZ - .12)));
    // your front door, standing open; the step
    s.add(B(.96, 2.15, .05, '#2f5bff', -1.0, 0, FZ + .3).ry(-.9), B(1.3, .09, .55, '#8a8f9c', -.1, 0, FZ + .35));
    for (const [x, c] of [[-.9, '#2f7d3e'], [2.6, '#2f7d3e'], [-2.3, '#2f7d3e']]) s.add(PR.plant(x, FZ + .4, { h: .55, seed: x > 0 ? 3 : 6 }));
    // the banner Mum made, and balloons: the firm is on the house from the first frame
    const ban = G(R(2.7, .84, .05, '#ffd23f', 0, -.42, -.03, .04), texq(2.6, .76, (g, W, H) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'OUR SUPERSTAR WORKS AT', W * .04, H * .05, W * .92, H * .3, { font: 'InterX', c: '#c8202f' }); block(g, 'MORGAN STANLEY', W * .06, H * .4, W * .88, H * .52, { font: 'InterX', c: '#1b1626' }); }, 0, 0, .005, 0, { res: 360 })); ban.position.set(-.05, 2.62, FZ + .3); s.add(ban);
    const balls = G(...[[-1.3, 2.05, '#e0383e'], [-1.46, 1.7, '#ffd23f'], [1.22, 2.05, '#4be08a'], [1.4, 1.7, '#2f5bff']].map(([x, y, c]) => G(S(.17, c, x, y, FZ + .3, 1).sc(1, 1, 1), C(.006, .006, .6, '#ffffff', x, y - .72, FZ + .3, 4)))); s.add(balls);
    const note = G(sign('APPLIED*', 1.0, .42, { bg: '#ff8fc0', c: '#1b1626', font: 'Marker', d: .02 }, 0, 0, 0)); note.position.set(.6, 2.35, FZ + .37); note.rotation.z = -.14; s.prop('note', note);
    // the laundry you brought home
    const bag = G(S(.27, '#3a6ea8', 0, .27, 0, 1).sc(1, 1.05, .9), C(.07, .12, .16, '#2f5a8a', 0, .5, 0, 8), S(.1, '#f4f1ec', .08, .56, .03, 0), B(.1, .16, .02, '#e0383e', -.06, .55, .1).rz(.5)); s.prop('bag', bag).at(1.5, 0, .05);
    // Grandad's paper, the cousin's CV
    s.prop('paper', G(sign('STOCKS\n▲ ▼ ▲', .46, .34, { bg: '#f1ead8', c: '#1b1626', font: 'InterX', d: .01 }, 0, 0, 0)), [0, .08, .1, -.1, 0, 0, 1]).at(1.18, 1.15, FZ - .12);
    s.prop('ccv', G(sign('MY CV\nhire me pls', .32, .42, { bg: '#fffdf7', c: '#1b1626', font: 'Marker', d: .008 }, 0, 0, 0)), [.06, .06, .1, 0, 0, 0, 1]).at(-1.45, 1.1, 0);
    const dog = s.prop('dog', PR.dog({ c: '#c98a4a', c2: '#f4e6d0', col: '#e0383e', flop: 1 })).at(.2, 0, .1).ry(.25);
    // ---- the cards you hold up
    const card = (name, w, h, draw) => { const m = G(R(w + .04, h + .04, .03, '#14142a', 0, -(h + .04) / 2, -.018, .02), texq(w, h, draw, 0, 0, .004, 0, { res: 760, glow: 1, dyn: 1, key: t => name + (name === 'appl' ? +(t >= s.u[8].s) : 0) })); m.position.set(1.0, 1.2, .35); m.visible = false; s.prop(name, m); return m; };
    const bar = (g, x, y, w, h, f, c) => { rr(g, x, y, w, h, h / 2); g.fillStyle = '#e3e6f2'; g.fill(); rr(g, x, y, w * f, h, h / 2); g.fillStyle = c; g.fill(); };
    const appl = card('appl', .66, .64, (g, W, H, t) => { const done = t >= s.u[8].s; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); block(g, 'MORGAN STANLEY', W * .08, H * .06, W * .84, H * .14, { font: 'InterX', c: '#1b1626' }); block(g, 'Your application', W * .08, H * .23, W * .84, H * .09, { font: 'InterM', c: '#474d6e' }); block(g, done ? 'SENT ✓' : '50%', W * .08, H * .37, W * .84, H * .27, { font: 'InterX', c: done ? '#1f9d55' : '#c8202f' }); bar(g, W * .1, H * .69, W * .8, H * .08, done ? 1 : .5, done ? '#1f9d55' : '#f5a623'); block(g, done ? 'Good luck!' : 'Half finished. Saved as draft', W * .08, H * .82, W * .84, H * .1, { font: 'InterB', c: '#474d6e' }); });
    const cvc = card('cvc', .66, .66, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'CURRICULUM VITAE', W * .08, H * .06, W * .84, H * .11, { font: 'InterX', c: '#1b1626' }); g.fillStyle = '#9aa0b4'; for (const y of [.24, .30, .36, .78, .84, .9]) g.fillRect(W * .1, H * y, W * (.5 + (y * 37 % 1) * .3), H * .022); g.fillStyle = '#ffd23f'; g.fillRect(W * .06, H * .43, W * .88, H * .29); block(g, 'SKILLS', W * .1, H * .45, W * .8, H * .07, { font: 'InterX', c: '#24346b' }); block(g, 'Proficient in Excel', W * .09, H * .54, W * .82, H * .15, { font: 'InterX', c: '#1b1626' }); });
    const chart = card('chart', .66, .66, (g, W, H) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H); block(g, 'My Chart', W * .08, H * .05, W * .84, H * .14, { font: 'Marker', c: '#1b1626' }); g.strokeStyle = '#1b1626'; g.lineWidth = W * .018; g.lineJoin = 'round'; g.beginPath(); g.moveTo(W * .14, H * .24); g.lineTo(W * .15, H * .82); g.lineTo(W * .88, H * .8); g.stroke(); [[.22, .2, '#e0383e'], [.42, .34, '#2f5bff'], [.62, .11, '#1f9d55']].forEach(([x, h, c]) => { g.fillStyle = c; g.save(); g.translate(W * (x + .07), H * .8); g.rotate((x - .42) * .16); g.fillRect(-W * .065, -H * h, W * .13, H * h); g.restore(); }); block(g, '(Year 9)', W * .5, H * .86, W * .42, H * .1, { font: 'Marker', c: '#474d6e' }); });
    // ---- your bedroom window that night: the CV rater
    const A = {};
    const rate = (g, W, H, t, q) => { const fix = t >= A.three; const v = fix ? lerp(52, 88, eio((t - A.eighty) / .7)) : 52 * eio((t - A.fifty) / .7);
      screen(g, W, H, 'cv', fix ? .45 + Math.max(0, t - A.three) : (t >= A.fifty + .5 ? .4 : 0), { from: v, to: v, lines: ['Say what you did in Excel', 'Add a number', 'Finish the first line'] }); };
    const win = texq(2.0, 2.4, (g, W, H, t) => rate(g, W, H, t), 0, 0, 0, 0, { glow: 1, dyn: 1, res: 380 }); win.position.set(0, 3.92, FZ + .12); win.visible = false; s.add(win);
    const lamps = [-2.2, 2.15].map(x => { const m = G(S(.11, '#ffd98a!', 0, 0, 0, 1), B(.24, .06, .24, '#23252f', 0, .1, 0)); m.position.set(x, 2.42, FZ + .25); s.add(m); return m; });
    // ---- the bus stop back: the same rater on the shelter's advert
    s.add(B(4.6, 2.9, .08, '#8fa8bf', BX, 0, -1.55), B(4.9, .1, 1.5, '#c8202f', BX, 2.92, -.9), ...[-2.3, 2.3].map(q => C(.05, .05, 2.92, '#c9ccd4', BX + q, 0, -.2, 8)), PR.bench(BX - 1.1, -1.1, { w: 1.4, c: '#c8202f' }), C(.04, .04, 3.0, '#c9ccd4', BX - 2.75, 0, .3, 8), sign('BUS\nTO UNI', .7, .5, { bg: '#c8202f', c: '#ffffff', font: 'InterX', d: .04 }, BX - 2.75, 3.15, .3));
    const ad = texq(1.75, 2.1, (g, W, H, t) => { const q = Math.max(0, t - A.ad); screen(g, W, H, 'cv', q, { from: 52, to: 88, lines: ['Say what you did in Excel', 'Add a number', 'Finish the first line'] }); }, 0, 0, 0, 0, { glow: 1, dyn: 1, res: 420 }); ad.position.set(BX + .3, 1.6, -1.4); s.add(B(1.87, 2.22, .06, '#14142a', BX + .3, .49, -1.47), ad);

    s.cams.street = { eye: [.05, 2.5, 10.0], look: [0, 2.4, FZ], fov: 42, deep: 40 };
    s.cams.door = { eye: [.1, 1.9, 6.4], look: [0, 2.0, FZ], fov: 38 };
    s.cams.gran = { eye: [.9, 1.55, 2.2], look: [1.14, 1.35, FZ], fov: 34 };
    s.cams.cous = { eye: [-.55, 1.45, 3.3], look: [-1.4, 1.2, -.35], fov: 32 };
    s.cams.dog = { eye: [.55, .95, 2.1], look: [.25, .55, .15], fov: 34 };
    s.cams.ban = { eye: [.2, 2.2, 6.3], look: [0, 2.35, FZ], fov: 37 };
    s.cams.nite = { eye: [.3, 2.4, 7.6], look: [0, 3.0, FZ], fov: 38, deep: 40 };
    s.cams.scr = { eye: [0, 3.36, 4.97], look: [0, 3.36, FZ], fov: 37, deep: 30 };
    s.cams.bus = { eye: [BX - .5, 1.7, 6.6], look: [BX - .35, 1.45, -.9], fov: 38, deep: 40 };
    s.cams.ad = { eye: [BX + .3, 1.09, 4.3], look: [BX + .3, 1.09, -1.4], fov: 37, deep: 30 };

    A.appl = s.wt(2, 'application') - .1; A.night = s.wt(9) - .08; A.fifty = s.wt(9, 'Fifty') - .15; A.three = s.wt(10) - .05; A.eighty = s.wt(10, 'eighty') - .1; A.sent = s.wt(10, 'And') - .08; A.gran = s.wt(6) - .1; A.cous = s.wt(6, 'Your') - .08; A.morn = s.wt(11) - .1; A.stick = s.wt(12, 'application') - .1; A.back = s.wt(13) - .1; A.ad = s.wt(13, 'SimplyTK') - .2; A.cv = s.wt(8) - .1; A.chart = s.wt(8, 'You') - .08;
    const L = s.lk, day = { key: [...L.key], sky: [...L.sky], bgt: [...L.bgt], bgb: [...L.bgb], ground: [...L.ground] };
    return (t, c) => {
      const nite = t >= A.night && t < A.morn, bus = t >= A.back;
      L.key = nite ? [.5, .58, 1.0] : day.key; L.sky = nite ? [.28, .32, .54] : day.sky; L.ground = nite ? [.18, .17, .28] : day.ground; L.bgt = nite ? [.03, .04, .14] : day.bgt; L.bgb = nite ? [.12, .14, .32] : day.bgb;
      ban.visible = !nite; balls.visible = !nite && !(t >= A.gran && t < A.cous); win.visible = nite; lamps.forEach(m => m.visible = nite); ad.visible = bus;
      note.visible = t >= A.stick && !nite; const k = back((t - A.stick) / .25); note.scale.setScalar(Math.max(.01, k));
      appl.visible = (t >= A.appl && t < s.u[2].s - .1) || (t >= A.sent && t < A.morn); cvc.visible = t >= A.cv && t < A.chart; chart.visible = t >= A.chart && t < A.night;
      appl.position.set(1.0, nite ? 3.1 : 1.2, nite ? 1.2 : .35); if (nite && t >= A.sent) win.visible = false;
      // you walk home with the washing, then leave for the bus
      const you = s.P.y.root; const bagO = s.p.bag;
      if (t < s.u[1].s) { const q = cl(t / Math.max(1, s.wt(1, 'told'))); you.position.x = lerp(1.9, 1.0, q); bagO.position.set(you.position.x + .5, .03 * abs(sin(t * 9)) * (q < 1 ? 1 : 0), .05); }
      else if (bus) { you.position.set(BX - 1.15, 0, -.35); you.rotation.y = .2; bagO.position.set(BX - .62, 0, -.3); }
      else bagO.position.set(1.5, 0, .05);
      you.visible = !(t >= A.gran && t < A.cous);
      for (const n of ['m', 'co']) s.P[n].root.visible = !bus && !nite; dog.visible = !nite && !bus;
      for (const n of ['a', 'n2', 'gd']) s.P[n].root.visible = !bus;
      s.p.paper.visible = !nite && !bus; s.p.ccv.visible = !nite && !bus;
      dog.head.rotation.z = c.on('knows') ? .35 * eo(c.cue('knows') / .3) : 0; dog.tail.rotation.z = .5 * sin(t * 7) * (c.on('knows') ? 0 : 1);
    };
  },
  hold0: { gd: 'paper', co: 'ccv' },
  shots: `
1 cam street static | y:smile+walk, m:happy+cheer, a:wow+wave, n2:smile+wave, co:smile+rest | #cheer:.4
.@Mum's cam door static | y:shock, m:proud+present | #fanfare:.6@Morgan
2 cu y | y:nerv+no | #wrong:.6
.@You've ins appl static d.75 | - | #paper ; #slide@half
3 mcu a push | a:sus+think, y:nerv | #tick
4 cu y push | y:sweat+scratch | #squeak
5 cu a | a:wow+gasp | #ding ; !oil
6 cam gran push | gd:smug+hold, y:worry | #paper
.@Your cam cous push | co:grin+hold | #pop
.@The cam dog static | - | !knows@know ; #sting:.5@know
7 cu m crash | m:grin+pointup, y:scared | #horn:.5
8 ins cvc static d.75 | y:sweat | #paper
.@You ins chart static d.75 | - | #wah:.6
9 cam nite push | y:flat+rest | #swoop
.@rater cam scr static | - | #count@Fifty ; #wrong@hundred
10 cam scr static | - | #right@fixes ; #count@eighty ; #ding@eight
.@And ins appl static d.75 | - | #whoosh ; #cash@in
11 cu m push | m:proud+pointup, y:flat | #ding
.@Morgan cam ban static | m:proud+present | #fanfare:.5
12 cu y | y:tired+facepalm | #wah:.4
.@application cam ban static | - | #thud
13 cam bus push | y:think+rest | #whoosh
.@SimplyTK cam ad static | - | #ding ; #count
`,
};
export default D;
