// Comic book, fifth batch: an ice cream queue, a row of balloons, a lifeboat's day, a narrow corridor. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, lathe, tube, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, THREE } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, guest, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', OR = '#ff8a1f', GN = '#3ccf4e', RD = '#ef3329', YL = '#ffd92e'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bgt: [.98, .82, .28], bgb: [1, .92, .55], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, z = 0, az = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
const talk = (k, str, x, y, tx, ty, q, z = 60, c = K_) => { if (q <= 0) return; const { g } = k; g.save(); g.translate(x, y); const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.scale(e, e); g.font = `${z}px Bang`; const w = g.measureText(str).width / 2 + 30, h = z * .8; const shape = () => { g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, TAU); }, tail = () => { g.beginPath(); g.moveTo(-18, h * .7); g.lineTo(tx - x, ty - y); g.lineTo(20, h * .7); g.closePath(); }; g.lineJoin = 'round'; g.strokeStyle = K_; g.lineWidth = 14; shape(); g.stroke(); tail(); g.stroke(); g.fillStyle = WH; shape(); g.fill(); tail(); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, 0, z * .05); g.restore(); };
const star = (r, c, n = 11, d = .62) => poly(N(n * 2, i => { const a = TAU * i / (n * 2), q = r * (i % 2 ? d : 1.15); return [q * cos(a), q * sin(a)]; }), .03, c);
const burst = (o, t, t0, d = .5) => { const q = t - t0; o.visible = q > 0 && q < d; o.scale.setScalar(Math.max(.001, back(cl(q / .14)) * (1 - ei((q - d + .14) / .14)))); };
const card = (txt, w, h, bg = WH, c = K_) => texq(w, h, (g, W, H) => { g.fillStyle = K_; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(H * .07, H * .07, W - H * .14, H * .86); g.fillStyle = c; g.font = `${H * .8}px Bang`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .56, W * .86); }, 0, 0, 0, 0, { res: 420 });
const jump = (a, b, u, h = .5) => { const e = eio(cl(u)); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + h * sin(PI * cl(u)), lerp(a[2], b[2], e)]; };

// a number on a chest, big
const chest = (s, key, txt, bg = WH, y = .78) => { const c = card(txt, .56, .5, bg).at(0, y, .36); s.P[key].root.add(c); return c; };
const person = spec => [spec, 0, 1, 0, { to: 'cam', arm: 'rest', nolook: 1 }];
const bounce = (t, t0, h = .25, d = .4) => h * sin(PI * cl((t - t0) / d));

// ------------------------------------------------------------------ 93 · six people and an ice cream van. The front of the queue is on the left, the ones still to be placed wait on the wall behind
const Q93 = { a: [7, 0], b: [4, 4], c: [7, 1], d: [5, 0], e: [6, 1], f: [5, 2] }, HS = { 4: .72, 5: .84, 6: .96, 7: 1.08 };
F.QQ93 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.36, .70, .95], bgb: [.80, .93, 1] }, post: comic, music: 'funk*.5', cy: [800, 975, 616], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@6', '', '6 people', 'b'], ['3@tall', '', 'ball = height', 'r'], ['3@front', '', 'card = as tall, ahead', 'g']],
  work: [['6@nobody', 'two 7s: front, then {b|1 ahead}'], ['7@second', 'the 6: 1 ahead, so {g|2nd}'], ['9@first', '5s go {g|1st} and {g|3rd}'], ['10@fifth', 'the 4: 4 ahead, so {g|5th}']], answer: ['11@So', '5, 7, 5, 6, 4, 7'],
  cast: { a: person('s3 h:crop/brown t:tee/blue l:navy f:black nomark'), b: person('s6 h:bob/black t:tee/green l:char f:white nomark lash'), c: person('s1 h:curly/ginger t:tee/yellow l:navy f:white nomark'), d: person('s5 h:afro/black t:tee/orange l:char f:white nomark lash'), e: person('s2 h:side/black t:tee/purple l:navy f:black nomark'), f: person('s4 h:pony/brown t:tee/red l:char f:brown nomark lash'), w: person('s2 h:curly/white t:dress/purple l:navy f:black nomark lash hat:beanie/red') },
  acts: { 1: 'a&b&c&d&e&f:neutral+rest, w:smile+wave', 2: 'a&b&c&d&e&f:worry+rest', 3: 'a&b&c&d&e&f:think+rest', 6: 'a&b&c&d&e&f:smile+rest', 12: 'w:angry+point+look>cam, w:angry+hips+look>cam@first', 13: 'w:flat+cross+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 14, '#6f7590', 0, -1, 0), B(60, .02, 2.2, '#c9a06a', 0, 0, .8), ...N(19, i => B(.04, .025, 2.2, '#8d6a44', -9 + i, 0, .8)));
    // the wall they wait on, the sea front behind it
    s.add(B(7.2, 1.76, .9, '#d9624a', 0, 0, -1.7), B(7.4, .14, 1.05, '#f3e3c3', 0, 1.76, -1.7), ...N(27, i => B(.03, 1.71, .02, '#a8412f', -3.5 + i * .27, 0, -1.24)));
    s.add(B(60, .5, 8, '#2f86e0', 0, -.2, -9), ...N(18, i => S(.5, WH, -13 + i * 1.6, .25, -6 - (i % 3), 1).sc(1.3, .16, .4)), ...[[-7, 6.5], [-1, 7.6], [6, 6.2]].map(([x, y]) => G(S(.8, WH, 0, 0, 0, 2), S(.55, WH, .8, -.1, 0, 2), S(.55, WH, -.8, -.12, 0, 2)).at(x, y, -12)));
    const keys = Object.keys(Q93); keys.forEach(k => s.P[k].root.scale.setScalar(HS[Q93[k][0]]));
    s.P.w.root.scale.setScalar(.85);
    const cards = Object.fromEntries(keys.map(k => [k, chest(s, k, String(Q93[k][1]))]));
    const slot = j => (j - 2.5) * 1.06, ON = j => [slot(j), 0, .8];
    const START = ['b', 'c', 'd', 'a', 'e', 'f'];
    const MIX = { a: [1.0, 1.9, -1.6], b: [-1.6, 0, .4], c: [-2.1, 1.9, -1.6], d: [1.3, 0, 1.3], e: [2.4, 0, .1], f: [-.2, 0, .2] };
    const DECK = { a: [-2.65, 1.9, -1.6], c: [-1.6, 1.9, -1.6], e: [-.53, 1.9, -1.6], d: [.53, 1.9, -1.6], f: [1.6, 1.9, -1.6], b: [2.65, 1.9, -1.6] };
    const J = s.J = { mix: w(2, 'mixed', -.1), num: w(3, 'tall', -.3), cnt: w(3, 'front', -.3), deck: s.u[5].s - .1, a: w(6, 'nobody', -.2), c: w(6, '1', -.2), six: w(7, '6', -.1), e: w(7, 'second', -.45), sq: w(8, 'squeeze', -.2), unsq: w(8, 'changes', -.1), d: w(9, 'first', -.45), f: w(9, 'third', -.45), b: w(10, 'fifth', -.45), say: ['5', '7', '5#2', '6', '4', '7#2'].map(q => w(11, q, -.05)) };
    const ev = s.ev = [[J.a, ['a']], [J.c, ['a', 'c']], [J.e, ['a', 'e', 'c']], [J.d, ['d', 'a', 'e', 'c']], [J.f, ['d', 'a', 'f', 'e', 'c']], [J.b, ['d', 'a', 'f', 'e', 'b', 'c']]];
    const FIN93 = ['d', 'a', 'f', 'e', 'b', 'c'];
    // each person's moves, in order: [when, where to]
    const moves = Object.fromEntries(keys.map(k => { const m = [[-9, ON(START.indexOf(k))], [J.mix, MIX[k]], [J.deck, DECK[k]]]; let last = DECK[k];
      const push = (t0, p) => { if (p[0] !== last[0] || p[1] !== last[1] || p[2] !== last[2]) { m.push([t0, p]); last = p; } };
      for (const [t0, ord] of ev.slice(0, 3)) push(t0, ord.includes(k) ? ON(ord.indexOf(k)) : DECK[k]);
      // the squeeze: somebody short slips into the middle and out again
      if (k === 'f') { push(J.sq, [slot(.5), 0, 1.35]); push(J.unsq + .5, DECK.f); }
      for (const [t0, ord] of ev.slice(3)) push(t0, ord.includes(k) ? ON(ord.indexOf(k)) : DECK[k]);
      return [k, m]; }));
    const where = s.where = (k, t) => { const m = moves[k]; let i = 0; while (i + 1 < m.length && t >= m[i + 1][0]) i++; if (!i) return m[0][1]; const a = m[i - 1][1], b = m[i][1]; return jump(a, b, (t - m[i][0]) / .55, abs(a[1] - b[1]) > 1 ? .5 : .28); };
    const q = guest(s, 'w', { x: 610, y: 540, h: 245, from: 'right', keep: 1, yaw: -.25 }), gst = s.u[s.u.length - 2].s - .45;
    intro(s, sign_('Amazon', 'Back in line #93'), 0, 3.6, 2.2);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.2], h: 5.84, el: 8 }, 0], [{ t: .95 }, cam(-.2, 1.9, 150, 10), 1.8], ['4+-.45', cam(0, 1.9, 152, 10), 1], [{ t: s.u[5].s - .82 }, cam(0, 2.56, 127, 10), .7]], .15);
    s.sfx.push({ n: 'whoosh', t: J.mix, g: .5 }, ...[J.a, J.c, J.e, J.d, J.f, J.b].map(t => ({ n: 'swoop', t, g: .5 })), { n: 'swoop', t: J.sq, g: .4 }, ...J.say.map(t => ({ n: 'pop', t, g: .45 })));
    return t => {
      keys.forEach((k, i) => { const root = s.P[k].root, p = where(k, t); const j = FIN93.indexOf(k); root.position.set(p[0], p[1] + bounce(t, J.say[j], .3), p[2]); root.rotation.y = 0; cards[k].visible = t > J.cnt; cards[k].scale.setScalar(Math.max(.001, back(cl((t - J.cnt - i * .08) / .3)))); });
      const W = s.P.w.root; if (t < gst) { const u = eio((t - J.mix + .15) / .9); W.visible = u < 1; W.position.set(lerp(slot(-.6), -7, u), 0, .9); W.rotation.y = -1.4 * cl(u * 4); W.scale.setScalar(.85); } else q(t);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, quip = s.u[s.u.length - 2].s - .45; if (t > quip + .3) return; const near = 1 - cl((t - quip) / .3);
    const head = (key, up = 2.28) => { const p = s.where(key, t), h = HS[Q93[key][0]]; return P([p[0], p[1] + up * h, p[2]]); };
    if (!past(2)) { const p = P([(-.6 - 2.5) * 1.06, 2.1, .9]); if (past(1)) talk(k, 'ME FIRST!', Math.max(210, p[0] + 235), p[1] - 70, p[0], p[1], cl((t - 2.1) / .25) * cl((J.mix - t) / .3), 54); }
    // how tall each one is: a ball over the head
    if (t > J.num) Object.keys(Q93).forEach((key, i) => { const p = head(key); const tall = past('6@tallest') && !past(7) && Q93[key][0] === 7; k.disc(String(Q93[key][0]), p[0], p[1], tall ? 44 : 34, tall ? YL : RD, { k: cl((t - J.num - i * .08) / .25), tc: tall ? K_ : WH, a: near }); });
    if (past('3@front') && !past(4)) { const a = P([1.2, .02, 2.2]), b = P([-2.6, .02, 2.2]); k.arrow(a[0], a[1] + 10, b[0], b[1] + 10, 'b', 16, { k: on('3@front', .5), h: 44 }); }
    // the front end
    if (past(4) && !past(6)) { N(6, j => { const p = P([(j - 2.5) * 1.06, .02, 1.3]); k.disc(String(j + 1), p[0], p[1] + 10, 30, WH, { k: cl((t - at(4) - j * .08) / .2), tc: K_ }); }); }
    if (past('2@front') && !past(5)) { const p = P([-2.95, 1.1, -1.2]); k.tag('← FRONT', [p[0] + 20, p[1]], 'b', { k: on('2@front', .3), z: 46 }); }
    // counting the ones ahead who are at least as tall
    const count = (key, t0, t1) => { if (t < t0 || t > t1) return; const ord = s.ev.filter(e => e[0] <= t).pop(); if (!ord) return; const L = ord[1], me = L.indexOf(key); if (me < 0) return; let n = 0; L.slice(0, me).forEach(o => { if (Q93[o][0] < Q93[key][0]) return; n++; const p = s.where(o, t), h = HS[Q93[o][0]], v = P([p[0], p[1] + .2 * h, p[2] + .5]), q = cl((t - t0 - n * .22) / .2); k.disc(String(n), v[0], v[1], 34, GN, { k: q, tc: K_ }); }); const p = s.where(key, t), v = P([p[0], .06, p[2] + .5]); k.pts(N(25, j => P([p[0] + .5 * cos(TAU * j / 24), .03, p[2] + .5 * sin(TAU * j / 24)])), 'g', 9, { a: cl((t - t0) / .2) }); };
    count('c', J.c + .4, at('7') - .1); count('e', J.e + .45, at(8) - .1); count('d', J.d + .5, J.f - .1); count('f', J.f + .5, at(10) - .1); count('b', J.b + .5, at(11) - .1);
    if (past('6@nobody') && t < J.c) { const p = P([(-2.5) * 1.06, .5, 1.3]); k.tag('0 ahead', [p[0] + 30, p[1]], 'g', { k: on('6@nobody', .25), z: 48 }); }
    if (t > J.d + .5 && t < J.f) { const p = P([-2.65, .5, 1.3]); k.tag('0 ahead', [p[0] + 30, p[1]], 'g', { k: cl((t - J.d - .5) / .25), z: 48 }); }
    // nobody else's number moves
    if (past('8@nobody') && !past(9)) ['a', 'e', 'c'].forEach((key, i) => { const p = s.where(key, t), h = HS[Q93[key][0]], v = P([p[0] + .3 * h, p[1] + .6 * h, p[2] + .5]); k.tick(v[0], v[1], 28, 'n', cl((t - at('8@nobody') - i * .15) / .25), 14); });
    if (past('8@shorter') && t < J.sq) ['d', 'f', 'b'].forEach((key, i) => { const p = head(key, 1.0); bam(g, '!', p[0] + 46, p[1], 70, YL, { k: back(cl((t - at('8@shorter') - i * .1) / .25)) }); });
    if (t > J.say[0] && near > 0) J.say.forEach((t0, j) => { const p = P([(j - 2.5) * 1.06, .02, 1.2]); k.disc(String([5, 7, 5, 6, 4, 7][j]), p[0], p[1] + 8, 40, YL, { k: cl((t - t0) / .2), tc: K_, a: near }); });
  },
});

// ------------------------------------------------------------------ 192 · four balloons in the baby's room
const V = [3, 1, 5, 8], BC = ['#2f86e0', '#23a866', '#ff8a1f', '#c065e8'], BY = 2.8;
F.QQ192 = lesson({
  skin, n: 14, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'night', look: { ...LOOK, bgt: [.98, .66, .50], bgb: [1, .82, .62] }, post: comic, music: 'quirky*.5', cy: [820, 940, 616], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@4', '', '3, 1, 5, 8', 'b'], ['3@times', '', 'left × it × right', 'g'], ['3@nothing', '', 'nothing = 1', 'r']],
  work: [['6@78', 'smallest first: only {r|78}'], ['8@24', 'last {b|8}, before it {b|3×8 = 24}'], ['9@120', 'before that: {b|3×5×8 = 120}'], ['10@15', 'very first: {b|3×1×5 = 15}']], answer: ['12@167', '167'],
  cast: { m: ['s4 h:mop/black t:robe/blue l:char f:white nomark', -1.9, .9, 14, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'm:love+rest', 3: 'm:smile+think', 6: 'm:worry+rest, m:shock+headhold@smallest', 7: 'm:nerv+rest', 10: 'm:nerv+rest, m:scared+headhold@Pop', 11: 'm:scared+headhold', 13: 'm:tired+hold+look>cam', 14: 'm:flat+hold+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the room: floor boards, a wall, a night window, a shelf
    s.add(B(60, 1, 10, '#b8804c', 0, -1, 0), ...N(8, i => B(.02, .012, 9, '#a5713f', -7 + i * 2, 0, 0)), B(40, 20, .2, '#7fb6c9', 0, 0, -2.6), B(40, .3, .1, WH, 0, 0, -2.45), ...N(27, i => B(.09, 18, .02, '#93c6d6', -13 + i, .3, -2.49)));
    s.add(G(B(2.2, 1.9, .08, WH, 0, -.95, 0), B(2.0, 1.7, .09, '#27366a', 0, -.85, .01), S(.28, YL + '!', .45, .35, .08, 1), S(.25, '#27366a', .58, .42, .12, 1), ...[[-.6, .4], [-.3, -.2], [.1, .55], [.6, -.4], [-.7, -.55]].map(([x, y]) => S(.04, WH + '!', x, y, .08, 0)), B(.06, 1.7, .03, WH, 0, -.85, .07), B(2, .06, .03, WH, 0, 0, .07)).at(2.0, 4.6, -2.4));
    s.add(G(B(1.8, .1, .4, '#d9624a'), C(.17, .17, .3, '#ffd92e', -.5, .1, 0, 10), S(.2, '#c98d62', .2, .3, 0, 1), S(.14, '#c98d62', .2, .6, 0, 1), S(.06, '#c98d62', .08, .73, 0, 0), S(.06, '#c98d62', .32, .73, 0, 0), B(.25, .25, .25, '#2f86e0', .65, .1, 0)).at(-2.3, 4.4, -2.3));
    // the cot and the sleeping baby
    const cot = G(B(1.7, .16, .8, WH, 0, .45, 0), ...[-.85, .85].map(x => B(.1, 1.0, .9, '#e8b56b', x, 0, 0)), B(1.7, .08, .08, '#e8b56b', 0, .85, .42), ...N(9, i => B(.05, .4, .05, '#e8b56b', -.68 + i * .17, .45, .42)), B(1.7, .08, .08, '#e8b56b', 0, .45, .42));
    const baby = G(S(.25, '#f6d3b0', -.45, .86, .1, 2), S(.1, '#6b3d1e', -.45, 1.1, .1, 1), R(.85, .32, .45, '#8fd0ff', .18, .6, .1, .14)); const eyes = [-.09, .09].map(x => B(.09, .022, .02, K_, -.45 + x, .9, .345)), open = [-.09, .09].map(x => S(.035, K_, -.45 + x, .9, .34, 1)), cry = S(.075, '#8a2233', -.45, .77, .33, 1); baby.add(...eyes, ...open, cry); cot.add(baby); cot.at(.35, 0, 1.0).sc(1.15); s.add(cot);
    // the balloons
    const bal = V.map((v, i) => { const o = G(S(.55, BC[i], 0, 0, 0, 2).sc(1, 1.16, .9), C(.02, .11, .14, BC[i], 0, -.74, 0, 8), card(String(v), .62, .66).at(0, .02, .54)); const str = tube([[0, -.74, 0], [.07, -1.25, 0], [-.07, -1.8, 0], [.05, -2.35, 0], [0, -2.9, 0]], .018, K_); o.add(str); s.add(o); return o; });
    const ghost = [0, 1].map(() => { const o = G(T(.5, .03, WH, 0, 0, 0, 28), card('1', .42, .46, '#d9dbe6').at(0, 0, .05)); s.add(o); return o; });
    const bits = V.map((v, i) => { const o = G(...N(12, j => G(poly([[-.1, -.06], [.12, 0], [-.05, .12]], .03, BC[i])))); s.add(o); return o; });
    const t1 = w(6, 'smallest', -.1), t4 = w(6, '78', -.3), st = (t4 - t1) / 3;
    const J = s.J = { demo: w(3, 'pop', -.1), side: w(3, 'either', -.2), none: w(3, 'nothing', -.2), p: N(4, i => t1 + st * i), back: s.u[6].s - .05, last: w(7, 'last', -.1), itself: w(7, 'itself', -.2), a3: w(8, '3', -.1), a5: w(9, '5', -.15), a1: w(10, '1', -.3), pop1: w(10, 'Pop', -.05), p5: w(11, '120', 0), p3: w(11, '24', 0), p8: w(11, '8', 0) };
    // who is in the row, and whether the change was a pop
    const all = [0, 1, 2, 3], ST = s.ST = [[-9, all], [J.p[0], [0, 2, 3], 1], [J.p[1], [2, 3], 1], [J.p[2], [3], 1], [J.p[3], [], 1], [J.back, all], [J.last, [3]], [J.a3, [0, 3]], [J.a5, [0, 2, 3]], [J.a1, all], [J.pop1, [0, 2, 3], 1], [J.p5, [0, 3], 1], [J.p3, [3], 1], [J.p8, [], 1]];
    const xs = (L, j) => (j - (L.length - 1) / 2) * 1.42;
    const where = s.where = (i, t) => { let n = 0; while (n + 1 < ST.length && t >= ST[n + 1][0]) n++; const L = ST[n][1], Lp = n ? ST[n - 1][1] : L; if (!L.includes(i)) return null; const x = xs(L, L.indexOf(i)), was = Lp.includes(i); return { x: was ? lerp(xs(Lp, Lp.indexOf(i)), x, eio((t - ST[n][0] - .12) / .35)) : x, in: was ? 1 : cl((t - ST[n][0]) / .35), n: L.length }; };
    const q = guest(s, 'm', { x: 560, y: 540, h: 235, from: 'below', keep: 1 }), gst = s.u[s.u.length - 2].s - .45;
    const bundle = G(R(.42, .62, .3, '#8fd0ff', 0, 0, 0, .14), S(.19, '#f6d3b0', 0, .72, .03, 2), ...[-.07, .07].map(x => B(.07, .022, .02, K_, x, .76, .235)), S(.055, '#8a2233', 0, .66, .215, 1)).at(.12, .5, .42).rz(-.5); s.P.m.root.add(bundle);
    intro(s, sign_('Optiver', 'Popping balloons #192'), 0, 3.6, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, 2.1, 160, 6), 1.8], ['4+-.45', cam(0, 2.2, 158, 6), 1], [{ t: s.u[5].s }, cam(0, 2.15, 158, 6), .8]], .12);
    s.sfx.push(...[...J.p, J.pop1, J.p5, J.p3, J.p8].flatMap(t => [{ n: 'pop', t, g: .9 }, { n: 'splash', t, g: .15 }]), { n: 'slideup', t: J.back, g: .4 }, { n: 'whoosh', t: J.last, g: .4 }, ...[J.a3, J.a5, J.a1].map(t => ({ n: 'slideup', t, g: .35 })));
    return t => {
      bal.forEach((o, i) => { const p = where(i, t); o.visible = !!p; if (!p) return; const pulse = i === 1 && t > J.demo && t < s.u[2].e ? .1 * abs(sin((t - J.demo) * 5)) : 0; o.position.set(p.x, BY + .07 * sin(t * 1.7 + i * 2), 0); o.scale.setScalar(Math.max(.001, back(p.in) + pulse)); });
      const P4 = [null, null, null, null]; ST.forEach((e, n) => { if (!e[2]) return; const gone = ST[n - 1][1].find(i => !e[1].includes(i)); if (t >= e[0] && t < e[0] + .5) { const L = ST[n - 1][1]; P4[gone] = [xs(L, L.indexOf(gone)), t - e[0]]; } });
      bits.forEach((o, i) => { const b = P4[i]; o.visible = !!b; if (!b) return; const [x, q_] = b; o.position.set(x, BY, .3); o.children.forEach((c, j) => { const a = TAU * j / 12; c.position.set(cos(a) * q_ * 2.6, sin(a) * q_ * 2.6 - q_ * q_ * 3, 0); c.rotation.z = a + q_ * 9; c.scale.setScalar(Math.max(.001, 1.5 - q_ * 2.6)); }); });
      // the "1" either side when there is nothing there
      const L = ST.filter(e => e[0] <= t).pop()[1]; const show = (t > J.none && t < s.u[2].e + .3) || (t > J.itself && t < J.a1); ghost.forEach((o, i) => { o.visible = show && L.length > 0; o.position.set((i ? 1 : -1) * (L.length + 1) / 2 * 1.42, BY, 0); o.scale.setScalar(.85); });
      // the baby stirs with each bang
      const awake = [...J.p, J.pop1, J.p5, J.p3].some(p => t > p && t < p + .55), woke = t > J.p8; eyes.forEach(e => e.visible = !awake && !woke); open.forEach(e => e.visible = awake); cry.visible = woke; baby.position.y = [...J.p, J.pop1, J.p5, J.p3, J.p8].reduce((a, p) => a + bounce(t, p, .12, .3), 0); baby.visible = t < gst;
      bundle.visible = t >= gst; const M = s.P.m.root; if (t >= gst) q(t); else { M.visible = true; M.position.set(-1.75, 0, .9); M.scale.setScalar(.98); M.rotation.set(0, .25, 0); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, gst = s.u[s.u.length - 2].s - .45; if (t > gst + .3) return; const near = 1 - cl((t - gst) / .3);
    const big = (str, x, y, q, z = 90, c = WH) => { if (q <= 0) return; const p = P([x, y, .6]); bam(g, str, p[0], p[1], z, c, { k: back(cl(q)), rot: -.03 }); };
    // the sleeping baby
    if (!past(6) && t > 2.1) N(3, i => { const u = (t * .45 + i / 3) % 1, p = P([-.2 + u * .5, 1.35 + u * .6, 1.2]); bam(g, 'z', p[0], p[1], 34 + u * 30, WH, { k: sin(PI * u), sw: 8 }); });
    if (t > J.demo && t < at(4) - .1) { const q = cl((t - J.demo) / .25); if (t > J.side) [0, 2].forEach(i => { const a = P([s.where(1, t).x, BY + .75, .5]), b = P([s.where(i, t).x, BY + .75, .5]); k.arrow(a[0], a[1], b[0], b[1], 'r', 12, { k: cl((t - J.side) / .4), h: 34 }); }); if (past('3@score')) big(past('3@times') ? '3 × 1 × 5' : '1', 0, 3.95, cl((t - at('3@score')) / .25), 92, YL); }
    if (past(4) && !past(6)) big('MOST = ?', 0, 3.95, on(4, .3), 110, YL);
    if (t > J.p[0] && t < J.back) { const e = ['3×1×5 = 15', '1×3×5 = 15', '1×5×8 = 40', '1×8×1 = 8']; const i = J.p.filter(p => p <= t).length - 1; big(e[i], 0, 3.95, cl((t - J.p[i]) / .2), 80); const tot = [15, 30, 70, 78][i]; big(`TOTAL ${tot}`, 0, 1.7, 1, i === 3 ? 108 : 80, i === 3 ? RD : YL); }
    // the four scores, in the order they happen, filled in from the last one backwards
    if (past(7)) { const sc = [[15, J.pop1, '1ST'], [120, at('9@120'), '2ND'], [24, at('8@24'), '3RD'], [8, J.itself, '4TH']]; const fin_ = past('12@167'); sc.forEach(([v, t0, lbl], i) => { const p = P([(i - 1.5) * 1.42, 1.75, .8]), got = t >= t0; k.tag(got ? String(v) : '?', [p[0], p[1]], got ? (i === 3 && !past(8) ? 'g' : 'b') : 's', { k: cl((t - (got ? t0 : at(7))) / .25), z: got ? 70 : 52, a: near }); k.tag(lbl, [p[0], p[1] + 72], 's', { k: on(7, .3), z: 34, a: near }); });
      if (past('12@167')) big('167!', 0, 3.0, on('12@167', .3), 210, YL); }
    const eq = [['7@itself', '8@Just', '1 × 8 × 1 = 8'], ['8@times', '9@And', '1 × 3 × 8 = 24'], ['9@times', '10@So', '3 × 5 × 8 = 120'], ['10@Pop', '11@15', '3 × 1 × 5 = 15']];
    eq.forEach(([a, b, str]) => { if (past(a) && !past(b)) big(str, 0, 3.95, on(a, .25), 90, YL); });
    if (past('7@last') && !past(8)) { const p = P([0, 3.72, .9]); k.tag('LAST', p.slice(0, 2), 'r', { k: on('7@last', .3) * (1 - cl((t - at('7@itself') + .1) / .2)), z: 74 }); }
  },
});

// ------------------------------------------------------------------ 265 · a lifeboat's day: eleven jobs as bars over the sea
const JB = [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]], PICK = [0, 3, 7, 10], DIES = [[1, 2, 4, 9], [5, 6], [8], []];
const bar = (txt, w, bg, c = K_) => texq(w, .32, (g, W, H) => { g.fillStyle = K_; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(H * .05, H * .05, W - H * .1, H * .9); g.fillStyle = c; g.font = `${H * 1.02}px Bang`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, W / 2, H * .57, W * .92); }, 0, 0, 0, 0, { res: 420 });
const tx = v => -3.0 + v * .385, rowY = r => 3.9 - r * .34;
F.QQ265 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.22, .27, .46], bgb: [.55, .64, .80] }, post: comic, music: 'epic*.45', cy: [830, 940, 620], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@11', '', '11 calls', 'r'], ['2@1', '', '1 boat', 'b'], ['2@time', '', 'one job at a time', 'n']],
  work: [['6@first', 'not first in. not shortest'], ['7@first', 'take whatever {b|ends first}'], ['8@4', 'ends at {g|4}', '9@7', ', {g|7}', '10@11', ', {g|11}', '10@16', ', {g|16}']], answer: ['11@4', '4 jobs'],
  cast: { c: person('s2 h:side/brown t:stripe/white/navy l:navy f:black mo:brown hat:cap/red nomark') },
  acts: { 1: 'c:worry+wave', 12: 'c:worry+wave+look>cam, c:sad+shrug+look>cam@7', 13: 'c:flat+wave+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 24, '#1f6fc4', 0, -2.4, -3));
    const waves = N(6, j => { const o = G(...N(22, i => G(S(.55, j % 2 ? '#2f86e0' : '#3f9be8', -12 + i * 1.15 + (j % 2) * .5, 0, 0, 1).sc(1.15, .42, .5), S(.16, WH, -12 + i * 1.15 + (j % 2) * .5, .22, .1, 0).sc(1.6, .35, .6)))); o.at(0, -1.45, -5 + j * 1.45); if (j > 3) o.position.y = -1.9; s.add(o); return o; });
    s.add(...[[-5, 7, -9], [1, 8, -10], [6, 6.6, -9]].map(([x, y, z]) => G(S(1.1, '#59628a', 0, 0, 0, 2), S(.8, '#59628a', 1.1, -.2, 0, 2), S(.8, '#59628a', -1.1, -.25, 0, 2)).at(x, y, z)), poly([[0, 0], [.5, 0], [.12, -.9], [.45, -.9], [-.35, -2.4], [-.05, -1.25], [-.4, -1.25]], .08, YL, 3.6, 6.6, -8.5));
    // the lighthouse
    s.add(G(S(1.4, '#5d5f6e', 0, -.6, 0, 0), C(.45, .7, 4.2, WH, 0, 0, 0, 12), C(.57, .63, .8, RD, 0, 1.0, 0, 12), C(.49, .53, .7, RD, 0, 2.7, 0, 12), C(.4, .4, .55, YL + '!', 0, 4.2, 0, 10), C(0, .6, .5, RD, 0, 4.75, 0, 10)).at(-5.4, -.8, -3));
    // the job board
    s.add(B(6.6, 4.3, .16, '#f4efe2', 0, -.02, -.2), B(6.76, .12, .24, '#8d5c33', 0, 4.26, -.2), B(6.76, .12, .24, '#8d5c33', 0, -.08, -.2), ...[-2.6, 2.6].map(x => B(.18, 2.4, .14, '#8d5c33', x, -2.3, -.3)), ...N(5, i => B(.02, 3.75, .02, '#b9b2a0', tx(i * 4), .36, -.11)));
    const bars = JB.map(([a, b]) => { const wd = (b - a) * .385 - .04; const o = G(), v = [bar('', wd, '#ffb45a'), bar('', wd, GN), bar('', wd, '#cfd0d8')]; o.add(...v); o.v = v; s.add(o); return o; });
    const byStart = JB.map((_, i) => i).sort((i, j) => JB[i][0] - JB[j][0] || JB[i][1] - JB[j][1]);
    const boatM = c => G(poly([[-.75, 0], [.55, 0], [.85, .38], [-.85, .38]], .5, c, 0, 0, -.25), B(1.72, .09, .56, '#1c3f86', 0, .36, 0), R(.7, .34, .4, WH, -.15, .45, 0, .08), B(.4, .16, .42, '#27366a', -.15, .55, .01), C(.03, .03, .35, K_, .1, .79, 0, 6), S(.08, RD, .1, 1.18, 0, 1));
    const boat = boatM(OR); s.add(boat);
    const mark = boatM(OR); s.add(mark);
    // somebody in a small boat that is going down
    const hull = G(poly([[-.75, 0], [.55, .12], [.95, .82], [-.85, .55]], .28, '#a5744a', 0, -.05, .34), B(1.7, .07, .32, '#8d5c33', .04, .6, .48).rz(.15), ...N(7, i => S(.3, '#3f9be8', -.9 + i * .3, .06, .7, 1).sc(1.2, .5, .6))); s.P.c.root.add(hull);
    const chosen = [w(8, 'this', -.1), w(9, 'this', -.1), w(10, '11', -.1), w(10, '16', -.1)];
    const J = s.J = { bars: N(11, i => w(2, '11', -.3 + i * .08)), grow: w(3, 'bar', -.2), first: w(6, 'first', -.15), short: w(6, 'shortest', -.15), sort: w(7, 'finishes', -.2), free: w(7, 'free', -.1), chosen, kill: [w(8, 'Cross', 0), w(9, 'cross', 0), chosen[2] + .5, chosen[3] + .5] };
    const row = s.row = (i, t) => lerp(byStart.indexOf(i), i, eio((t - J.sort - (i % 4) * .05) / .7));
    const q = guest(s, 'c', { x: 520, y: 560, h: 225, from: 'below', keep: 1 }), gst = s.u[s.u.length - 2].s - .45;
    intro(s, sign_('BAIN', 'One lifeboat #265'), 0, 4.1, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 4.1, 2.6], h: 5.84, el: 6 }, 0], [{ t: .95 }, cam(0, 1.9, 155, 5), 1.8], ['4+-.45', cam(0, 2.1, 155, 5), 1], [{ t: s.u[5].s }, cam(0, 2.2, 155, 3), .8]], .1);
    s.sfx.push({ n: 'splash', t: .9, g: .4 }, { n: 'horn', t: w(2, '11', -.5), g: .3 }, ...J.bars.map(t => ({ n: 'pop', t, g: .18 })), { n: 'wrong', t: J.first + .5, g: .3 }, { n: 'wrong', t: J.short + .5, g: .3 }, { n: 'swoop', t: J.sort, g: .5 }, ...chosen.map(t => ({ n: 'ding', t, g: .45 })), ...J.kill.slice(0, 3).map(t => ({ n: 'swish', t, g: .4 })), { n: 'splash', t: gst, g: .6 });
    return t => {
      waves.forEach((o, j) => { o.position.x = .35 * sin(t * .9 + j * 1.7); });
      bars.forEach((o, i) => { const [a, b] = JB[i], e = eo((t - J.bars[byStart.indexOf(i)]) / .3), gr = t > J.grow && t < J.grow + 2 ? eio((t - J.grow - byStart.indexOf(i) * .05) / .6) : 1; const wd = (b - a) * .385, f = Math.max(.02, gr);
        o.visible = e > 0; o.position.set(tx(a) + wd * f / 2 - 7 * (1 - e), rowY(row(i, t)), 0); o.scale.set(f, 1, 1);
        const p = PICK.indexOf(i), d = DIES.findIndex(L => L.includes(i)); const good = p >= 0 && t > J.chosen[p], dead = d >= 0 && t > J.kill[d] + DIES[d].indexOf(i) * .14;
        o.v[0].visible = !good && !dead; o.v[1].visible = good; o.v[2].visible = dead; });
      boat.position.set(-1.0 + .15 * sin(t * .7), -1.2 + .12 * sin(t * 2), 2.0); boat.rotation.z = .08 * sin(t * 1.6); boat.scale.setScalar(1.15);
      // the boat along the top of the board: it is free again where each job ends
      const spot = n => n < 0 ? [tx(0), rowY(0) + .08] : [Math.min(2.95, tx(JB[PICK[n]][1]) + .34), rowY(PICK[n]) + (n === 3 ? .34 : -.1)]; let at_ = spot(-1); J.chosen.forEach((t0, i) => { if (t >= t0) { const a = spot(i - 1), b = spot(i), e = eio((t - t0 - .15) / .6); at_ = [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + .3 * sin(PI * e)]; } });
      mark.visible = t > J.chosen[0]; mark.position.set(at_[0], at_[1] + .02 * sin(t * 3), .3); mark.scale.setScalar(.36 * Math.max(.001, back(cl((t - J.chosen[0]) / .3))));
      const M = s.P.c.root; if (t >= gst) q(t); else { M.visible = true; M.position.set(2.0, -1.9 + .08 * sin(t * 2.2), 2.2); M.rotation.set(0, -.2, .14 + .05 * sin(t * 1.3)); M.scale.setScalar(.7); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, gst = s.u[s.u.length - 2].s - .45; if (t > gst + .3) return; const near = 1 - cl((t - gst) / .3);
    const mid = i => P([tx((JB[i][0] + JB[i][1]) / 2), rowY(s.row(i, t)), .06]), edge = v => [P([tx(v), 4.08, .06]), P([tx(v), .34, .06])];
    // the hours on each bar, sharp on top
    JB.forEach(([a, b], i) => { const n = s.row(i, 0), e = cl((t - J.bars[n] - .22) / .15), gr = t > J.grow && t < J.grow + 2 ? cl((t - J.grow - n * .05 - .35) / .2) : 1; if (e > 0) k.tag(`${a}–${b}`, mid(i), DIES.some((L, d) => L.includes(i) && t > J.kill[d] + L.indexOf(i) * .14) ? '#77727f' : K_, { z: 42, plain: true, a: near * e * gr }); });
    // the clock along the bottom
    if (past(1) && t > J.grow - .5) [0, 4, 8, 12, 16].forEach((v, i) => { const p = P([tx(v), .18, .06]); k.disc(String(v), p[0], p[1], 26, WH, { k: cl((t - J.grow - i * .06) / .25), tc: K_, a: near }); });
    if (past('3@starts') && !past(4)) { const i = 4, y = rowY(s.row(i, t)), a = P([tx(3), y, .06]), b = P([tx(9), y, .06]); k.arrow(a[0] - 90, a[1] - 90, a[0], a[1], 'g', 13, { k: on('3@starts', .3) }); k.tag('START', [a[0] - 100, a[1] - 120], 'g', { k: on('3@starts', .3), z: 54 }); if (past('3@ends')) { k.arrow(b[0] + 90, b[1] - 90, b[0], b[1], 'r', 13, { k: on('3@ends', .3) }); k.tag('END', [b[0] + 100, b[1] - 120], 'r', { k: on('3@ends', .3), z: 54 }); } }
    const X_ = (i, q) => { const p = mid(i); k.cross(p[0], p[1], 34, 'r', q, 16); };
    const ring = (i, c, q) => { const [a, b] = JB[i], y = rowY(s.row(i, t)); k.pts([[a, .2], [b, .2], [b, -.2], [a, -.2]].map(([v, d]) => P([tx(v), y + d, .06])), c, 11, { close: 1, a: q }); };
    if (t > J.first && t < J.sort) { ring(2, 'r', cl((t - J.first) / .2)); X_(2, cl((t - J.first - .5) / .3)); const p = mid(2); k.tag('first in?', [p[0] + 330, p[1]], 'r', { k: cl((t - J.first) / .25), z: 56 }); }
    if (t > J.short && t < J.sort) { ring(1, 'r', cl((t - J.short) / .2)); X_(1, cl((t - J.short - .5) / .3)); const p = mid(1); k.tag('shortest?', [p[0] + 330, p[1]], 'r', { k: cl((t - J.short) / .25), z: 56 }); }
    // the line where the boat is free again, and the crosses
    [4, 7, 11, 16].forEach((v, n) => { const t0 = J.chosen[n]; if (t < t0) return; if (t < (J.chosen[n + 1] || 1e9)) { const [a, b] = edge(v); k.seg(a[0], a[1], b[0], lerp(a[1], b[1], eio((t - t0 - .2) / .4)), 'b', 10, { dash: [22, 18], a: near }); }
      const i = PICK[n]; if (t < t0 + 1.2) ring(i, 'g', 1); });
    DIES.forEach((L, d) => L.forEach((i, j) => { const q = cl((t - J.kill[d] - j * .14) / .25); if (q > 0) { const p = mid(i); k.cross(p[0], p[1], 24, 'r', q, 11); } }));
    PICK.forEach((i, n) => { if (!past(11)) return; const y = rowY(s.row(i, t)), p = P([tx(JB[i][0]), y, .1]); k.disc(String(n + 1), p[0] - 34, p[1], 32, YL, { k: cl((t - at(11) - n * .2) / .25), tc: K_, a: near }); });
  },
});

// ------------------------------------------------------------------ 308 · a narrow corridor, and somebody waiting to get through it with a very big parcel
const W8 = [5, 1, 4, 2, 6, 3], SWAPS = [0, 1, 2, 1, 4, 3, 2];
const cx8 = j => -2.9 + j * .96;
F.QQ308 = lesson({
  skin, n: 13, ask: 4, feats: ['Quant puzzles', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.95, .80, .45], bgb: [1, .90, .62] }, post: comic, music: 'lofi*.5', cy: [820, 940, 620], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@6', '', 'order: 5 1 4 2 6 3', 'b'], ['3@up', '', 'want 1 to 6', 'g'], ['3@next', '', 'swap neighbours only', 'r']],
  work: [['7@4', 'wrong pairs: {r|4 + 2 + 1 = 7}'], ['8@fixes', 'one swap fixes {r|one} pair'], ['9@7', 'so at least {b|7}'], ['10@counts', 'and {g|7} is enough']], answer: ['11@7', '7 swaps'],
  cast: { p5: person('s3 h:crop/brown t:tee/blue l:navy f:black nomark'), p1: person('s6 h:bob/black t:tee/green l:char f:white nomark lash'), p4: person('s1 h:long/blond t:tee/yellow l:navy f:white nomark lash'), p2: person('s5 h:afro/black t:tee/orange l:char f:white nomark'), p6: person('s2 h:pony/ginger t:tee/purple l:navy f:black nomark lash'), p3: person('s4 h:side/black t:tee/red l:char f:brown mo:black nomark'), g: person('s1 h:side/white t:vest/green/white/navy l:navy f:brown mo:white hat:cap/brown nomark') },
  acts: { 1: 'p5&p1&p4&p2&p6&p3:neutral+rest, g:smile+hold', 2: 'p5&p1&p4&p2&p6&p3:worry+rest, g:tired+hold', 4: 'p5&p1&p4&p2&p6&p3:think+rest', 6: 'p5&p1&p4&p2&p6&p3:neutral+rest, g:sweat+hold', 11: 'p5&p1&p4&p2&p6&p3:happy+rest, g:tired+hold', 12: 'g:nerv+hold+look>cam, g:sweat+hold+look>cam@in', 13: 'g:sweat+hold+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 8, '#b5653f', 0, -1, 0), ...N(30, i => B(.45, .012, 1.9, i % 2 ? '#f4efe2' : '#3a5a8a', -7 + i * .47, 0, .7)));
    s.add(B(40, 20, .2, '#3a9c92', 0, 0, -.75), B(40, .14, .1, WH, 0, 1.15, -.62), B(40, 1.1, .06, '#27766f', 0, 0, -.63));
    s.add(...[-4.6, 4.6].map(x => G(B(1.3, 2.7, .1, '#8d5c33', 0, 0, 0), B(1.05, 2.45, .12, '#c08a52', 0, .1, 0), S(.08, YL, .35, 1.2, .1, 1)).at(x, 0, -.6)), ...[-2.1, .1, 2.3].map((x, i) => G(B(1.1, .85, .06, '#8d5c33', 0, -.42, 0), B(.94, .7, .07, ['#ff9fc0', '#8fd0ff', '#ffd92e'][i], 0, -.35, .01)).at(x, 3.9, -.62)));
    // the low front edge of the corridor
    s.add(B(40, .28, .2, '#2f8f86', 0, -.1, 1.75), B(40, .07, .26, WH, 0, .18, 1.75));
    const keys = W8.map(v => 'p' + v); keys.forEach(k => s.P[k].root.scale.setScalar(1.02));
    const cards = keys.map((k, i) => chest(s, k, String(W8[i]), W8[i] === 1 ? YL : WH));
    // the man with the parcel
    const box = () => G(R(.92, .9, .6, '#d9a15c', 0, 0, 0, .05), B(.14, .92, .62, '#f3e3c3', 0, 0, 0), card('FRAGILE', .74, .24, WH, RD).at(0, .25, .32));
    const parcel = box().at(0, .1, .55); s.P.g.root.add(parcel);
    const t10 = w(10, 'swap', -.3), tend = w(11, '7', -.1), dt = (tend - t10) / 7;
    const J = s.J = { in: w(2, '6', -.3), ord: w(2, 'order', 0), pairs: w(6, 'pair', -.2), five: w(7, '5', -.1), four: w(7, '4#2', -.15), six: w(7, '6', -.15), seven: w(7, '7', -.1), demo: w(8, 'swap', -.1), undo: s.u[8].s, sw: N(7, i => t10 + i * dt), done: tend };
    // every swap: [when, the left-hand place of the two]
    const EV = s.EV = [[J.demo, 0], [J.undo, 0], ...SWAPS.map((j, i) => [J.sw[i], j])], dur = i => i < 2 ? .6 : Math.min(.55, dt * .9);
    const state = s.state = t => { const a = W8.slice(); let cur = null; EV.forEach(([t0, j], i) => { if (t < t0) return; const u = cl((t - t0) / dur(i)); if (u < 1) cur = { j, u, a: a[j], b: a[j + 1] }; [a[j], a[j + 1]] = [a[j + 1], a[j]]; }); return { a, cur }; };
    s.where = (v, t) => { const { a, cur } = state(t); let j = a.indexOf(v), x = cx8(j), z = .7, y = 0; if (cur && (v === cur.a || v === cur.b)) { const e = eio(cur.u), right = v === cur.a; x = lerp(cx8(right ? cur.j : cur.j + 1), cx8(right ? cur.j + 1 : cur.j), e); z += (right ? .75 : -.6) * sin(PI * cur.u); } return [x, y, z]; };
    const q = guest(s, 'g', { x: 560, y: 520, h: 225, from: 'right', keep: 1, yaw: -.18 }), gst = s.u[s.u.length - 2].s - .45;
    intro(s, sign_('D. E. Shaw', 'The narrow corridor #308'), 0, 3.6, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 5.84, el: 8 }, 0], [{ t: .95 }, cam(0, 1.5, 158, 11), 1.8], ['4+-.45', cam(0, 1.7, 160, 11), 1], [{ t: s.u[5].s }, cam(0, 2.05, 162, 10), .9]], .12);
    s.sfx.push({ n: 'whoosh', t: J.in, g: .4 }, { n: 'swoop', t: J.demo, g: .5 }, { n: 'swoop', t: J.undo, g: .35 }, ...J.sw.map(t => ({ n: 'slide', t, g: .45 })), ...J.sw.map((t, i) => ({ n: 'pop', t: t + dur(i + 2), g: .5 })), { n: 'ding', t: J.done, g: .5 }, { n: 'creak', t: gst, g: .5 });
    return t => {
      keys.forEach((k, i) => { const v = W8[i], root = s.P[k].root, p = s.where(v, t); const run = eo(cl((t - J.in - i * .08) / .6)); const want = bounce(t, w(3, '1', -.1) + (v - 1) * .12, .22); const lit = (v === 5 && t > J.five && t < J.four) || (v === 4 && t > J.four && t < J.six) || (v === 6 && t > J.six && t < J.seven);
        root.position.set(p[0], p[1] + want + (lit ? .18 : 0) + bounce(t, J.done + (v - 1) * .1, .3), p[2]); root.rotation.y = 0; root.visible = true; cards[i].scale.setScalar(.99 + .01 * run + (lit ? .25 : 0)); });
      const M = s.P.g.root; if (t >= gst) q(t); else { M.visible = true; M.position.set(2.8, 0, .4); M.rotation.set(0, -.35, 0); M.scale.setScalar(.95); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, gst = s.u[s.u.length - 2].s - .45; if (t > gst + .3) return; const near = 1 - cl((t - gst) / .3);
    const head = v => { const p = s.where(v, t); return [p[0], 2.16, p[2]]; };
    const big = (str, y, q, z = 100, c = YL) => { if (q <= 0) return; const p = P([0, y, .7]); bam(g, str, p[0], p[1], z, c, { k: back(cl(q)), rot: -.03 }); };
    // a red bridge over every pair that is the wrong way round
    const PAIRS = [[5, 1, J.five], [5, 4, J.five + .28], [5, 2, J.five + .56], [5, 3, J.five + .84], [4, 2, J.four], [4, 3, J.four + .28], [6, 3, J.six]]; const { a } = s.state(t); let n = 0;
    if (past(6)) PAIRS.forEach(([x, y, t0]) => { if (t < t0) return; const i = a.indexOf(x), j = a.indexOf(y); const moving = s.state(t).cur; const wrong = i < j; const A = head(x), B_ = head(y), lift = .22 + .27 * abs(B_[0] - A[0]); const pts = N(17, q => { const u = q / 16; return P([lerp(A[0], B_[0], u), 2.16 + lift * sin(PI * u), .7]); });
      if (wrong) { n++; k.pts(pts.slice(0, Math.max(2, Math.ceil(17 * cl((t - t0) / .3)))), 'r', 10, { a: near }); } });
    if (past('6@pair') && !past(7)) { const L = [[5, 1], [1, 4], [4, 2], [2, 6], [6, 3]], i = Math.floor((t - at('6@pair')) / .4) % 5, [x, y] = L[i]; const A = head(x), B_ = head(y); k.pts(N(17, q => P([lerp(A[0], B_[0], q / 16), 2.16 + .7 * sin(PI * q / 16), .7])), 'b', 12); big('WRONG WAY ROUND?', 3.55, on('6@wrong', .3), 78); }
    if (past(7) && !past(10) && n) big(past('9@7') ? 'AT LEAST 7' : String(n), 3.65, 1, past('7@7') ? 130 : 104);
    if (past(10)) { const done = J.sw.filter((t0, i) => t >= t0 + .35).length; big(t >= J.done ? '7 SWAPS!' : `SWAPS ${done}`, 3.65, 1, t >= J.done ? 130 : 96, t >= J.done ? GN : YL); if (t < J.done) { const p = P([0, 3.0, .7]); k.tag(`wrong pairs left: ${n}`, [p[0], p[1] - 20], 'r', { z: 50, k: on(10, .3) }); } }
    if (past('3@up') && !past(4)) big('1 2 3 4 5 6', 3.4, on('3@up', .3), 100);
    if (past('3@next') && !past(4)) [[0, 1]].forEach(([i, j]) => { const A = P([cx8(i), 2.25, .7]), B_ = P([cx8(j), 2.25, .7]); k.arrow(A[0], A[1], B_[0], B_[1], 'b', 12, { k: on('3@next', .3) }); k.arrow(B_[0], B_[1] + 30, A[0], A[1] + 30, 'b', 12, { k: on('3@next', .3) }); });
    if (past(4) && !past(6)) big('FEWEST SWAPS?', 3.4, on(4, .3), 94);
    if (past('8@only') && !past(9)) { const A = P([cx8(.5), 2.2, .7]); k.tag(past('8@Everybody') ? 'the rest: unchanged' : 'just 1 pair fixed', [A[0] + 130, A[1] - 210], 'g', { k: on('8@only', .3), z: 54 }); }
  },
});

export default F;
