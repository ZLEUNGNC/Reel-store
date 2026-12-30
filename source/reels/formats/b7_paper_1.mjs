// Paper, batch 7 (1): six cards pegged on a garden washing line, and a deck laid out on a giant tree stump (filter: paper). Runs on core/lesson.mjs
import { G, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, guest, mouth, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { paper } from '../../core/filters.mjs'; import { cut, hill, sky, grain } from '../styles/papercut.mjs';
const INK = '#3a2216', COR = '#e8603c';
const look = (bgt, bgb, o = {}) => ({ sun: [-.55, 1, .55], key: [1.26, 1.2, 1.08], sky: [.6, .6, .64], ground: [.44, .4, .36], bgt, bgb, bloom: 0, vig: 0, ao: .7, aor: .18, sat: 1.1, ...o });
const FIN = { ...SK.paper.fin, back: (g, a) => { g.save(); g.translate(0, (1 - a) * 1920); g.drawImage(sky(), -60, -60); cut(g, hill(300, 26, .006, 1), '#fff4dc', { sh: 30 }); g.drawImage(grain(), 0, 0); g.restore(); } }; const skin = { ...SK.paper, fin: FIN }; const F = {};
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const soft = (P, n = 6) => P.flatMap((p1, i) => { const p0 = P[(i + P.length - 1) % P.length], p2 = P[(i + 1) % P.length], p3 = P[(i + 2) % P.length]; return N(n, j => { const t = j / n, f = k => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3); return [f(0), f(1)]; }); });
const circ = (r, n = 30, w = 0, sd = 0) => N(n, i => { const a = i / n * TAU, q = r * (1 + w * sin(a * 7 + sd)); return [q * cos(a), q * sin(a)]; });
const up = (pts, c, x = 0, y = 0, z = 0, d = .05) => poly(pts, d, c, x, y, z);
const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
const card4 = (w, h, r = .1) => soft([[-w / 2, -h / 2 + r], [-w / 2 + r, -h / 2], [w / 2 - r, -h / 2], [w / 2, -h / 2 + r], [w / 2, h / 2 - r], [w / 2 - r, h / 2], [-w / 2 + r, h / 2], [-w / 2, h / 2 - r]], 3);
// the firm's sign: fills the first second, then slides up out of the way
const signboard = (s, firm, title, at, el) => { const sg = plate(firm, title, 2.7, 1.72, { bg: '#fff4dc', c: INK, c2: INK, frame: COR, res: 560, fz: .11, lw: .7, ly: .4 }); s.add(sg); const e = el * PI / 180, n = [0, sin(e), cos(e)], u = [0, cos(e), -sin(e)]; return t => { const q = ei((t - 1.62) / .95); sg.visible = q < 1; sg.position.set(at[0], at[1] + n[1] * 1.3 + u[1] * q * 9, at[2] + n[2] * 1.3 + u[2] * q * 9); sg.rotation.set(-e, 0, .014 * sin(t * 1.4)); }; };
const cam = (s, at, rest, ask, wk) => orbit(s, [[{ t: 0 }, { at, az: 0, el: 2, h: 6.3, fov: 34 }, 0], [{ t: 1.05 }, { at, az: 0, el: 2, fov: 34, h: rest * 1.02 }, 1.7], [ask, { at, az: 0, el: 2, fov: 34, h: rest * 1.05 }, 1], [`${wk}+-.8`, { at, az: 0, el: 2, fov: 34, h: rest }, 1.1]], .05);
const hop = (t, a, d, h) => h * sin(PI * cl((t - a) / d));

// ------------------------------------------------------------------ 510 · every face once. Six cards on the line, one for each face; a bar of rolls for each new face
const PIP = { 1: [[0, 0]], 2: [[-1, 1], [1, -1]], 3: [[-1, 1], [0, 0], [1, -1]], 4: [[-1, 1], [1, 1], [-1, -1], [1, -1]], 5: [[-1, 1], [1, 1], [0, 0], [-1, -1], [1, -1]], 6: [[-1, 1], [1, 1], [-1, 0], [1, 0], [-1, -1], [1, -1]] };
const face = (n, w, col, pip) => G(up(card4(w, w, w * .14), col, 0, 0, 0, .1), ...PIP[n].map(([x, y]) => up(circ(w * .085, 14), pip, x * w * .27, y * w * .27, .11, .02)));
const snail = () => {
  const skin_ = '#e9b96a', jaw = G(up(soft([[0, 0], [.34, .01], [.28, -.1], [0, -.09]], 4), skin_, 0, 0, 0, .1), up([[0, .012], [.3, .016], [.2, -.035]], '#7a2233', 0, 0, .08, .02)).at(.5, .56, .2);
  const stalk = (x, lean) => G(up([[-.05, 0], [.05, 0], [.05 + lean, .46], [-.05 + lean, .46]], skin_, 0, 0, 0, .08), up(circ(.15, 20), '#ffffff', lean, .52, .06, .06), up(circ(.072, 14), '#1b1626', lean + .02, .52, .13, .03), up(rect(.34, .09), skin_, lean, .64, .14, .03)).at(x, .86, .1);
  const shell = G(up(circ(.56, 40), '#c4523a'), up(circ(.43, 36), '#e8884a', .04, -.02, .06), up(circ(.3, 30), '#c4523a', .07, -.04, .12), up(circ(.18, 24), '#f6c26a', .09, -.05, .18), up(circ(.07, 16), '#c4523a', .1, -.05, .24)).at(-.34, .66, .02);
  const body = up(soft([[-1.0, .02], [-.6, .24], [.2, .24], [.34, .7], [.46, .98], [.8, 1.02], [.96, .78], [.88, .42], [.7, .06], [.3, -.02]], 6), skin_, 0, 0, -.02, .2);
  const o = G(body, shell, stalk(.52, -.08), stalk(.78, .12), jaw, up(circ(.075, 14), '#e0785a', .72, .68, .2, .02));
  o.jaw = jaw; return o; };
F.QQ510 = teased({
  skin, n: 12, ask: 3, feats: ['Probability', 'Mental maths', 'Interview questions'], mood: 'day', look: look([.55, .76, .9], [.9, .93, .82], { key: [1.14, 1.1, 1.02] }), post: paper, music: 'quirky*.55', cy: [860, 900, 660], y0: 992, rowZ: 46, rowH: 62,
  facts: [['2@roll', 'roll', 'one dice', 'b'], ['2@every', 'until', 'all 6 faces seen', 'g'], ['3@average', 'find', 'average rolls', 'r']],
  work: [['6@6#2', 'wait for a new one: 6 ÷ new faces'], ['9@1#1', '1', '9@1#2', ' + 1.2', '9@1#3', ' + 1.5', '9@2', ' + 2', '9@3', ' + 3', '9@6', ' + 6']], answer: ['10@14.7', '14.7 rolls'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // sky, hills, fence and grass, all cut paper
    s.add(up(rect(30, 44), '#a9d8ec', 0, 0, -3, .05));
    for (const [x, y, k] of [[-2.3, 3.6, 1], [2.1, 4.5, .8], [.4, 5.8, 1.1]]) s.add(up(soft([[-.9, -.2], [-.6, .2], [-.15, .42], [.35, .3], [.9, .05], [.8, -.22]], 6), '#fdf8ea', x, y, -2.6).sc(k));
    const ridge = (y, a, p, c, z) => s.add(up([[-9, -14], ...N(37, i => [-9 + i * .5, y + a * sin(i * .5 + p) + a * .4 * sin(i * 1.3 + p)]), [9, -14]], c, 0, 0, z, .06));
    ridge(.9, .3, 2.4, '#b9d58a', -2.2); ridge(-.2, .24, .5, '#9cc46c', -1.7); ridge(-2.55, .1, 1.7, '#6fa04a', -1.2);
    const lr = rng('s510'); for (let i = 0; i < 40; i++) { const x = (lr() - .5) * 9, y = -2.8 - lr() * 4; s.add(up([[-.16, 0], [-.06, .28], [-.01, .08], [.05, .34], [.09, .08], [.16, .22], [.19, 0]], i % 2 ? '#598a39' : '#84b457', x, y, -.9)); if (i % 4 === 0) s.add(up(circ(.11, 14, .3), i % 8 ? '#fff4dc' : '#ffd23c', x + .3, y + .2, -.8), up(circ(.045, 10), '#e8603c', x + .3, y + .2, -.72)); }
    // the washing line between two posts
    for (const x of [-3.12, 3.12]) s.add(up(rect(.17, 6), '#8a5a34', x, -.75, -.5, .16), up(circ(.14, 16), '#a8713f', x, 2.3, -.4, .14));
    s.add(up([...N(13, i => [-3.1 + i * .5167, 2.12 - .12 * sin(PI * i / 12)]), ...N(13, i => [3.1 - i * .5167, 2.08 - .12 * sin(PI * i / 12)])], INK, 0, 0, -.3, .04));
    const CX = i => (i - 2.5) * .98, CY = i => 1.5 - .1 * sin(PI * (i + .6) / 6.2);
    const cards = N(6, i => { const v = { cream: face(i + 1, .82, '#fff4dc', INK), gold: face(i + 1, .82, '#ffc93c', INK), green: face(i + 1, .82, '#5a9a58', '#d6ecc4') }; const o = G(v.cream, v.gold, v.green, up(rect(.13, .34), '#c98d4a', 0, .46, .16, .08), up(rect(.13, .05), INK, 0, .46, .25, .02)); s.add(o); return { o, v }; });
    // the die, on a picnic cloth
    const cloth = G(up(soft([[-1.7, -.14], [0, -.02], [1.7, -.14], [1.5, -.42], [-1.5, -.42]], 4), '#e8603c'), up(rect(2.7, .07), '#fff4dc', 0, -.24, .06, .02)).at(0, -1.25, -.1); s.add(cloth);
    const die = N(6, i => { const o = face(i + 1, 1.3, '#fffaf0', i === 0 ? '#d4431f' : INK); o.visible = false; s.add(o); return o; });
    // ---- the demonstration: nine rolls until every face has turned up
    const ROLL = [4, 2, 4, 5, 2, 1, 6, 6, 3], r0 = w(2, 'roll', -.1), r1 = w(2, 'once', .1), demo = ROLL.map((n, i) => [lerp(r0, r1, i / 8), n]);
    const one = w(5, "That's", -.15), stage = [one, s.u[6].s, w(7, 'Then#2', -.1), s.u[7].s, w(8, 'very', -.1)];
    const rollW = [[w(5, 'first', -.1), 1]];
    // ---- the six bars of rolls: how long, when the odds are said, when the length lands
    const BAR = [[1, w(5, 'first'), w(5, '1')], [1.2, w(6, '5'), w(6, '6#2')], [1.5, w(7, '4'), w(7, 'half', -.2)], [2, w(7, '3'), w(7, '2')], [3, w(8, '2'), w(8, '3')], [6, w(8, '1'), w(8, '6#3')]];
    const BX0 = -1.68, TW = .64, BY = i => .55 - i * .47;
    const bars = BAR.map(([v]) => { const mk = col => G(...N(Math.ceil(v), j => { const f = Math.min(1, v - j), wd = f * TW - .05; return G(up(card4(wd, .37, Math.min(.06, wd / 3)), col, 0, 0, 0, .1), up(circ(Math.min(.05, wd / 3), 10), '#fff4dc', 0, 0, .11, .02)).at(j * TW + wd / 2, 0, 0); })); const lit = mk('#e8603c'), dim = mk('#c8a98c'); const o = G(lit, dim); s.add(o); return { o, lit, dim, tiles: [lit, dim] }; });
    const nowBar = t => { if (t >= s.u[8].s) { const A = [w(9, '1#1'), w(9, '1#2'), w(9, '1#3'), w(9, '2'), w(9, '3'), w(9, '6')]; if (t >= s.u[9].s) return -2; let j = -1; A.forEach((a, i) => { if (t >= a - .1) j = i; }); return j; } let j = -1; BAR.forEach(([, a], i) => { if (t >= a - .1) j = i; }); return j; };
    s.my = { demo, one, stage, BAR, BX0, TW, BY, CX, CY, nowBar };
    s.sfx.push(...demo.map(([t]) => ({ n: 'click', t, g: .4 })), { n: 'click', t: rollW[0][0], g: .4 }, ...stage.map(t => ({ n: 'pop', t, g: .35 })), { n: 'ding', t: w(2, 'once', .45), g: .4 });
    cam(s, [0, -.05, 0], 11.3, 3, 5);
    const sg = signboard(s, 'GOLDMAN SACHS', 'Every face once #510', [0, -.05, 0], 2);
    const sn = snail(); s.add(sn); const come = guest(s, 'k', { obj: sn, from: 'left', x: 500, y: 765, h: 290, unit: 1, up: .65 });
    return t => { sg(t);
      // which cards are seen
      const seen = new Set(); let wig = -1;
      if (t < s.u[3].s) demo.forEach(([a, n]) => { if (t >= a + .2) { seen.add(n); } });
      const G_ = stage.filter(a => t >= a).length;
      cards.forEach(({ o, v }, i) => { let c = 'cream'; if (t < s.u[3].s) c = seen.has(i + 1) ? 'green' : 'cream'; else if (t >= s.u[4].s - .1) c = i < G_ ? 'green' : 'gold';
        for (const k_ in v) v[k_].visible = k_ === c; const just = t < s.u[3].s ? demo.filter(([a, n]) => n === i + 1 && t >= a + .2 && t < a + .65)[0] : null;
        o.position.set(CX(i), CY(i) + (just ? hop(t, just[0] + .2, .4, .16) : 0) + (c === 'gold' ? .02 * sin(t * 6 + i) : 0), .1); o.rotation.z = .045 * sin(t * 1.5 + i * 1.7); o.scale.setScalar(c === 'gold' ? 1.06 : 1); });
      // the die
      const R = t < s.u[4].s ? demo : [[-9, demo[8][1]], ...rollW]; let cur = [-9, ROLL[0]]; for (const q of R) if (t >= q[0]) cur = q;
      const show = t > 1.2 && t < s.u[5].s - .1, f = cl((t - cur[0]) / .36), n = f < .55 && cur[0] > 0 ? 1 + (Math.floor(t * 17) % 6) : cur[1];
      die.forEach((d, i) => { d.visible = show && i === n - 1; d.position.set(cur[0] > 0 ? .25 * sin(cur[0] * 7) * eo(f) : 0, -.62 + hop(f, 0, 1, .55), .25); d.rotation.z = cur[0] > 0 ? (1 - eo(f)) * PI * 1.5 : -.1; });
      cloth.visible = t < s.u[5].s - .1;
      // bars
      const lit = nowBar(t); bars.forEach((b, i) => { const [, , a] = BAR[i], q = cl((t - a + .1) / .35); b.o.visible = q > .01 && t < s.gst; b.o.position.set(BX0, BY(i), .2); const on = lit === -2 || lit === i; b.lit.visible = on; b.dim.visible = !on; b.lit.children.forEach((c, j) => c.scale.setScalar(Math.max(.01, back(cl((t - a + .1 - j * .07) / .25))))); b.dim.children.forEach((c, j) => c.scale.setScalar(1)); });
      come(t); sn.jaw.rotation.z = -.55 * mouth(s, 'k', t); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.my; if (t < 2.4) return;
    const q = (a, d = .3) => cl((t - a) / d);
    if (t < s.u[3].s) {
      const n = T.demo.filter(([a]) => t >= a + .2).length, last = T.demo[n - 1];
      if (n && t < s.u[2].s) { k.tag(`rolls: ${n}`, P([2.25, -.45, .3]), 'b', { z: 52 }); if ([3, 5, 8].includes(n) && t < last[0] + .75) k.tag(`${last[1]} again!`, P([-2.25, -.45, .3]), 'r', { z: 52 }); }
      if (t > s.wt(2, 'once') + .3 && t < s.u[2].s) k.tag('all 6 seen', P([0, .45, .3]), 'n', { z: 56, k: q(s.wt(2, 'once') + .3) });
      if (t >= s.u[2].s) { k.tag('this time: 9 rolls', P([0, .55, .3]), 's', { z: 46 }); if (t > s.wt(3, 'average') - .1) k.tag('on average: ?', P([0, -1.95, .3]), 'r', { z: 62, k: q(s.wt(3, 'average') - .1) }); }
      return;
    }
    if (t < s.u[4].s) { if (t < s.u[3].e + .1) k.tag('6 faces to find', P([0, .45, .3]), 'b', { z: 52, k: q(s.u[3].s) }); return; }
    if (t >= s.gst) return;
    // over the line: how many of the six faces are new right now
    const odds = [[(s.wt(5, 'new') + -.1), 'all 6 faces are new'], [(s.wt(6, '5') + -.1), '5 of the 6 are new'], [(s.wt(7, '4') + -.1), '4 of the 6 are new'], [(s.wt(7, '3') + -.1), '3 of the 6 are new'], [(s.wt(8, '2') + -.1), '2 of the 6 are new'], [(s.wt(8, '1') + -.1), 'only 1 of the 6']];
    let o = -1; odds.forEach(([a], i) => { if (t >= a) o = i; });
    if (o >= 0 && t < s.u[8].s) k.tag(odds[o][1], P([0, .93, .4]), 'g', { z: 46, k: q(odds[o][0], .25) });
    if (t >= s.u[8].s && t < s.wt(10, '14.7')) { const A = [s.wt(9, '1#1'), s.wt(9, '1#2'), s.wt(9, '1#3'), s.wt(9, '2'), s.wt(9, '3'), s.wt(9, '6')], n = A.filter(a => t >= a - .1).length; if (n) k.tag(`so far: ${['1', '2.2', '3.7', '5.7', '8.7', '14.7'][n - 1]}`, P([0, .93, .4]), 'b', { z: 50 }); }
    if (t >= s.wt(10, '14.7')) k.tag('14.7 rolls on average', P([0, .93, .4]), 'n', { z: 50, k: q(s.wt(10, '14.7')) });
    const lit = T.nowBar(t);
    T.BAR.forEach(([v, a, b], i) => { const on = lit === -2 || lit === i;
      if (t > a - .1) k.tag(`${6 - i} in 6`, P([-2.48, T.BY(i), .3]), on ? 'g' : 's', { z: 46, k: q(a - .1, .25), a: on ? 1 : .8 });
      const land = i === 1 ? s.wt(6, '1.2') : b; if (t > land - .1) k.tag(String(v), P([T.BX0 + v * T.TW + .36, T.BY(i), .3]), on ? 'r' : 's', { z: 50, k: q(land - .1, .25), a: on ? 1 : .85 }); });
    // what the bars are
    if (t > s.wt(5, '1') - .1 && t < s.u[5].e) k.tag('rolls you wait', P([1.35, T.BY(0), .3]), 'w', { z: 40, k: q(s.wt(5, '1') - .1) });
  },
});

// ------------------------------------------------------------------ 524 · the first ace. Cards on a giant tree stump. In a row, card j is at RX(j); row r is at RY(r)
const CW = .3, STEP = .33, X0 = -2.55, RX = c => X0 + c * STEP, RY = r => 1.45 - r * .75;
const suit = (i, c, z) => [
  G(up(soft([[0, .11], [.09, .01], [.11, -.06], [.04, -.08], [0, -.04], [-.04, -.08], [-.11, -.06], [-.09, .01]], 4), c, 0, 0, z, .02), up([[-.04, -.11], [.04, -.11], [0, -.03]], c, 0, 0, z, .02)),
  G(up(soft([[0, -.11], [.11, .02], [.08, .09], [0, .05], [-.08, .09], [-.11, .02]], 4), c, 0, 0, z, .02)),
  G(up(circ(.052, 12), c, 0, .06, z, .02), up(circ(.052, 12), c, -.062, -.025, z, .02), up(circ(.052, 12), c, .062, -.025, z, .02), up([[-.035, -.11], [.035, -.11], [0, -.01]], c, 0, 0, z, .02)),
  G(up([[0, .12], [.085, 0], [0, -.12], [-.085, 0]], c, 0, 0, z, .02))][i];
const SUITC = [INK, '#d4431f', INK, '#d4431f'];
// an ace: a white card with a big A and its suit
const ace = i => { const c = SUITC[i]; return G(up(card4(.52, .66, .07), '#e0a400', 0, 0, -.02, .06), up(card4(.45, .59, .06), '#fffaf0', 0, 0, .04, .04), up([[-.14, -.02], [-.045, .25], [.045, .25], [.14, -.02], [.075, -.02], [.052, .05], [-.052, .05], [-.075, -.02]], c, 0, 0, .09, .02), up([[-.035, .1], [.035, .1], [0, .2]], '#fffaf0', 0, 0, .12, .01), suit(i, c, .09).translateY(-.16)); };
const back_ = (wd, col, inner) => G(up(card4(wd, .56, Math.min(.05, wd / 4)), '#fffaf0', 0, 0, 0, .06), up(rect(wd - .07, .48), col, 0, 0, .06, .02), up(rect(Math.max(.02, wd - .17), .34), inner, 0, 0, .085, .01));
const front_ = i => { const m = suit(i % 4, SUITC[i % 4], .07); m.scale.x = .75; return G(up(card4(CW, .56, .05), '#fffaf0', 0, 0, 0, .06), m); };
const tortoise = () => {
  const skin_ = '#9cb865', jaw = G(up(soft([[0, 0], [.34, -.01], [.26, -.13], [0, -.11]], 4), skin_, 0, 0, 0, .12), up([[0, .012], [.3, .004], [.2, -.05]], '#7a2233', 0, 0, .1, .02)).at(.72, .86, .18);
  const shell = G(up(soft([[-.9, .3], [-.7, .92], [-.2, 1.14], [.32, .96], [.52, .3], [-.2, .2]], 6), '#7a4a26', 0, 0, 0, .2), ...[[-.56, .56], [-.19, .8], [.18, .58], [-.19, .42]].map(([x, y]) => up(circ(.17, 6), '#a8713f', x, y, .2, .04)), up(rect(1.5, .14), '#d9a24a', -.2, .28, .16, .08));
  const head = G(up(soft([[.34, .34], [.46, 1.06], [.72, 1.32], [1.08, 1.24], [1.2, .98], [1.08, .88], [.76, .86], [.68, .36]], 6), skin_, 0, 0, .04, .16),
    ...[.74, 1.0].map(x => G(up(circ(.135, 20), INK, 0, 0, 0, .02), up(circ(.103, 20), '#ffffff', 0, 0, .025, .02), up(circ(.05, 12), '#1b1626', .02, -.005, .05, .02)).at(x, 1.11, .22)), up(rect(.08, .03), INK, .87, 1.13, .25, .02),
    up([[.6, 1.28], [.84, 1.34], [.82, 1.27]], '#e9e4d8', 0, 0, .24, .02), up([[.94, 1.3], [1.16, 1.26], [.96, 1.25]], '#e9e4d8', 0, 0, .24, .02), up(soft([[.74, .93], [.92, .97], [1.14, .9], [.94, .88], [.86, .92], [.78, .87]], 3), '#f2eee2', 0, 0, .3, .03));
  const legs = [-.66, .14].map(x => up(soft([[x - .15, .3], [x + .15, .3], [x + .19, 0], [x - .19, 0]], 3), skin_, 0, 0, -.04, .14));
  const o = G(...legs, shell, head, jaw); o.jaw = jaw; return o; };
F.QQ524 = teased({
  skin, n: 11, ask: 3, feats: ['Probability', 'Brainteasers', 'Interview questions'], mood: 'day', look: look([.5, .62, .4], [.75, .66, .42], { key: [1.14, 1.08, 1.0] }), post: paper, music: 'lofi*.6', cy: [850, 900, 655], y0: 992, rowZ: 46, rowH: 62,
  facts: [['2@deck', '', '52 cards, 4 aces', 'b'], ['2@one', 'turned', 'one at a time'], ['3@first', 'find', 'the first ace', 'g']],
  work: [['6@5', '4 aces make {b|5} groups'], ['7@48', '48 ÷ 5 = {g|9.6} cards each'], ['8@itself', '{g|9.6} cards, then the ace']], answer: ['9@10.6', 'card 10.6'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a giant tree stump in the grass, seen from above
    s.add(up(rect(30, 44), '#6f8f46', 0, 0, -3, .05));
    const ring = (rx, ry, c, z, sd) => s.add(up(N(60, i => { const a = i / 60 * TAU, q = 1 + .018 * sin(a * 9 + sd) + .012 * sin(a * 17 + sd); return [rx * q * cos(a), ry * q * sin(a)]; }), c, 0, -.1, z, .05));
    ring(3.95, 3.5, '#5e3b22', -1.3, 1); [[3.66, 3.24, '#d9ad72'], [3.0, 2.64, '#cf9f62'], [2.93, 2.58, '#d9ad72'], [2.05, 1.8, '#cf9f62'], [1.98, 1.74, '#d9ad72'], [1.05, .92, '#cf9f62'], [.98, .86, '#d9ad72'], [.25, .22, '#c28c50']].forEach(([a, b, c], i) => ring(a, b, c, -1.2 + i * .05, i));
    const lr = rng('s524'); for (let i = 0; i < 34; i++) { const x = (lr() - .5) * 9, y = (lr() < .5 ? 1 : -1) * (3.75 + lr() * 2.6) - .1; s.add(up(soft([[-.26, 0], [0, .14], [.3, 0], [0, -.14]], 4), ['#e8884a', '#d9a832', '#c4523a'][i % 3], x, y, -.9).rz(lr() * TAU)); }
    for (const [x, y] of [[-2.9, 3.7], [2.7, -3.9], [3.0, 3.5]]) s.add(G(up(rect(.18, .4), '#fff4dc', 0, -.2, 0, .1), up(soft([[-.38, 0], [-.22, .26], [0, .34], [.22, .26], [.38, 0]], 5), '#d4431f', 0, 0, .08, .1), up(circ(.05, 10), '#fff4dc', -.13, .14, .2, .02), up(circ(.04, 10), '#fff4dc', .14, .1, .2, .02)).at(x, y, -.6));
    const two = (a, b) => { const o = G(a, b); o.visible = false; s.add(o); return { o, lit: a, dim: b }; };
    const cards = N(48, i => two(back_(CW, '#1f7a80', '#5fb0ac'), back_(CW, '#9aa79a', '#b9c2b4')));
    const faces = N(14, i => { const o = front_(i * 3 + 1); o.visible = false; s.add(o); return o; });
    const aces = N(4, i => two(ace(i), G(up(card4(.52, .66, .07), '#b7a985', 0, 0, -.02, .06), up(card4(.45, .59, .06), '#d8ceb4', 0, 0, .04, .04), suit(i, '#8c7c64', .09).translateY(0))));
    const slices = N(5, () => two(back_(CW * .6, '#e8603c', '#f6a27a'), back_(CW * .6, '#9aa79a', '#b9c2b4')));
    const deck = N(8, i => { const o = back_(CW, '#1f7a80', '#5fb0ac'); s.add(o); return o; });
    // ---- three deals that stop at the first ace: [when it starts, how long, the place the ace turns up, which ace]
    const D = [[w(2, 'turn', -.1), Math.max(1.4, w(2, 'time', .3) - w(2, 'turn')), 8, 0], [w(3, 'average', -.15), .55, 3, 1], [w(3, 'card', -.1), Math.max(.7, s.u[2].e - w(3, 'card') - .1), 14, 2]];
    const dealAt = (d, j) => d[0] + d[1] * j / d[2];
    const SIZES = [[7, 11, 9, 13, 8], [13, 6, 12, 6, 11], [4, 13, 8, 10, 13], [10, 6, 13, 12, 7]];
    const shuf = [w(7, 'Nothing', -.1), w(7, 'bigger', -.1), w(7, 'another', -.1)], even = w(7, 'each', -.1), lay = w(6, 'aces#1', -.2), slot = w(6, 'cut', -.1);
    const at = (j, S_) => { let r = 0, c = j; while (c >= S_[r]) c -= S_[r++]; return [r, c]; };
    const sizes = t => shuf.filter(a => t >= a).length;
    const phase = t => t < s.u[4].s - .1 ? 'deal' : t < lay ? 'split' : 'rows';
    s.my = { D, dealAt, SIZES, shuf, even, lay, slot, sizes, phase };
    s.sfx.push({ n: 'paper', t: w(2, 'shuffle'), g: .5 }, ...D.flatMap(d => N(d[2], j => ({ n: 'click', t: dealAt(d, j + 1) - .05, g: .2 }))), ...D.map(d => ({ n: 'pop', t: dealAt(d, d[2]) + .1, g: .45 })), { n: 'swish', t: lay, g: .4 }, ...shuf.map(t => ({ n: 'paper', t, g: .4 })), { n: 'slide', t: even, g: .4 });
    cam(s, [0, -.05, 0], 11.7, 3, 5);
    const sg = signboard(s, 'JANE STREET', 'The first ace #524', [0, -.05, 0], 2);
    const tt = tortoise(); s.add(tt); const come = guest(s, 'o', { obj: tt, from: 'left', x: 470, y: 640, h: 300, unit: 1, up: .66 });
    // two matching cards, ready for snap
    const snap = [0, 1].map(i => { const o = G(up(card4(.62, .84, .08), '#fffaf0', 0, 0, 0, .06), ...[[-.15, .22], [.15, .22], [0, 0], [-.15, -.22], [.15, -.22]].map(([x, y]) => { const d = suit(3, '#d4431f', .07); d.position.set(x, y, 0); return d; })); o.visible = false; s.add(o); return o; });
    const put = (c, x, y, z, sc = 1, sy = sc, rz = 0, on = true) => { c.o.visible = true; c.o.position.set(x, y, z); c.o.scale.set(sc, sy, 1); c.o.rotation.z = rz; c.lit.visible = on; c.dim.visible = !on; };
    const DECK = [0, 1.25], GX = j => (j % 7 - 3) * .76, GY = j => -.05 - Math.floor(j / 7) * 1.02;
    return t => { sg(t);
      cards.forEach(c => c.o.visible = false); aces.forEach(c => c.o.visible = false); slices.forEach(c => c.o.visible = false); faces.forEach(o => o.visible = false); snap.forEach(o => o.visible = false);
      const ph = phase(t);
      // the deck, riffled
      const rf = cl((t - w(2, 'shuffle') + .1) / 1.1);
      deck.forEach((o, i) => { o.visible = ph === 'deal'; const side = i % 2 ? 1 : -1, apart = rf > 0 && rf < 1 ? sin(PI * cl(rf * 1.6 - i * .07)) : 0; o.position.set(DECK[0] + side * .75 * apart + i * .012, DECK[1] + i * .018, .2 + i * .07); o.scale.set(2, 1.5, 1); o.rotation.z = side * .25 * apart; });
      if (ph === 'deal') {
        let cur = -1; D.forEach((d, i) => { if (t >= d[0]) cur = i; });
        if (t >= s.u[3].s - .1) { aces.forEach((a, i) => put(a, (i - 1.5) * .9, -.35, .3, 1.45)); }
        else if (cur >= 0) { const d = D[cur]; for (let j = 0; j < d[2]; j++) { const t0 = dealAt(d, j), dur = d[1] / d[2]; if (t < t0) break; const f = eo(cl((t - t0) / Math.min(.3, dur * 1.3))); const x = lerp(DECK[0], GX(j), f), y = lerp(DECK[1], GY(j), f), flip = abs(cos(PI * f)), z = .9 + j * .002;
            if (j === d[2] - 1) { if (f < .5) { deck[0].visible = true; put(aces[d[3]], x, y, z, .05); } else put(aces[d[3]], x, y, z, 1.45 * Math.max(.05, flip) * (1 + hop(t, t0 + .3, .5, .25)), 1.45); }
            else { const o = faces[j]; o.visible = true; o.position.set(x, y, z); o.scale.set(2.15 * Math.max(.05, flip), 1.6, 1); } } }
      } else if (ph === 'split') {
        // four aces on their own, and the other forty eight in a block
        const a0 = w(5, 'aces', -.25), b0 = w(5, '48', -.25);
        aces.forEach((a, i) => { const f = eio(cl((t - a0 - i * .05) / .4)); put(a, (i - 1.5) * lerp(.9, .72, f), lerp(-.35, 1.55, f), .4, lerp(1.45, 1.2, f)); });
        cards.forEach((c, i) => { const f = eio(cl((t - b0 - i * .006) / .4)); if (t < s.u[4].s) return; const x = (i % 12 - 5.5) * .38, y = .42 - Math.floor(i / 12) * .66; put(c, lerp(DECK[0], x, f), lerp(DECK[1], y, f), .3 + i * .001, 1, 1, 0, t < w(5, 'other', .9) || f < 1 ? true : true); });
      } else {
        const n = sizes(t), S_ = SIZES[n], prev = SIZES[Math.max(0, n - 1)], fs = n ? eio(cl((t - shuf[n - 1]) / .4)) : 1, fe = eio(cl((t - even) / .6));
        // which rows are lit
        let lit = [0, 1, 2, 3, 4], acesLit = true;
        if (t >= w(6, 'Before', -.1) && t < s.u[6].s) lit = t < w(6, 'between', -.1) ? [0] : t < w(6, 'after', -.1) ? [1, 2, 3] : [4];
        if (t >= s.u[7].s - .1) lit = [0];
        const fl = eio(cl((t - lay) / .7));
        cards.forEach((c, j) => { const [r, col] = at(j, S_), [r0, c0] = at(j, prev); let x = lerp(RX(c0), RX(col), fs), y = lerp(RY(r0), RY(r), fs), on = lit.includes(r);
          if (fl < 1) { x = lerp((j % 12 - 5.5) * .38, x, fl); y = lerp(.42 - Math.floor(j / 12) * .66, y, fl); }
          if (t >= even) { // nine whole cards in every row; the last three are cut into five pieces
            if (j < 45) { const R_ = Math.floor(j / 9); x = lerp(x, RX(j % 9), fe); y = lerp(y, RY(R_), fe); on = lit.includes(R_); } else if (fe >= .55) return; else { x = lerp(x, 2.45, fe * 1.8); y = lerp(y, -.05 - (j - 46) * .7, fe * 1.8); } }
          put(c, x, y, .3 + j * .001 + hop(t, lay, .7, .3), 1, 1, 0, on); });
        if (t >= even && fe >= .55) { const f = eio(cl((t - even - .34) / .45)); slices.forEach((c, r) => put(c, lerp(2.45, RX(9) - CW * .2, f), RY(r), .5, 1, 1, 0, lit.includes(r))); }
        // the aces: each one closes a group
        const fa = eio(cl((t - slot) / .6)); 
        aces.forEach((a, i) => { let x = lerp(RX(prev[i]) + .16, RX(S_[i]) + .16, fs), y = RY(i); if (t >= even) x = lerp(x, RX(10) + .02, fe); x = lerp((i - 1.5) * .72, x, fa); y = lerp(1.55, y, fa) + (fa < 1 ? hop(fa, 0, 1, .2) : 0);
          const on = t < s.u[5].e || t >= s.u[7].s - .1 ? (t >= s.u[7].s - .1 ? i === 0 && t >= w(8, 'then', -.1) : acesLit) : true, big = i === 0 && t >= w(8, 'then', -.1) ? 1.12 + hop(t, w(8, 'then', -.1), .6, .3) : 1; put(a, x, y, .6 + (i === 0 ? .2 : 0), big, big, 0, on); });
      }
      if (t >= s.gst) { cards.forEach(c => c.o.visible = false); aces.forEach(c => c.o.visible = false); slices.forEach(c => c.o.visible = false); }
      const q = come(t); tt.jaw.rotation.z = -.55 * mouth(s, 'o', t);
      if (t >= s.gst) snap.forEach((o, i) => { const f = back(cl((t - s.gst - .35 - i * .15) / .35)); o.visible = f > .02; o.position.set(-.55 + i * 1.1, -1.45, .6); o.scale.setScalar(Math.max(.01, f)); o.rotation.z = (i ? -.12 : .12) + .02 * sin(t * 2 + i); }); };
  },
  draw(k) {
    const { t, s, P } = k, T = s.my; if (t < 2.4 || t >= s.gst) return;
    const q = (a, d = .3) => cl((t - a) / d), ph = T.phase(t);
    if (ph === 'deal') {
      if (t < s.u[3].s - .1) {
        let cur = -1; T.D.forEach((d, i) => { if (t >= d[0]) cur = i; });
        if (cur >= 0) { const d = T.D[cur], n = Math.min(d[2], 1 + Math.floor((t - d[0]) / (d[1] / d[2]))), done = t >= T.dealAt(d, d[2] - 1) + .2;
          k.tag(done ? `first ace: card ${d[2]}` : `card ${n}`, P([0, -1.95, .5]), done ? 'g' : 'b', { z: 56 }); }
        else if (t > s.wt(2, 'shuffle') - .1) k.tag('shuffled', P([0, .3, .5]), 'b', { z: 50, k: q(s.wt(2, 'shuffle') - .1) });
        if (t > s.wt(3, 'average') - .1) k.tag(`shuffle ${cur + 1}`, P([2.15, 1.35, .5]), 's', { z: 42 });
      } else if (t < s.u[3].e + .2) { k.tag('where is the first one?', P([0, -1.25, .5]), 'g', { z: 54, k: q(s.u[3].s - .1) }); k.tag('52 cards', P([2.1, 1.3, .5]), 'b', { z: 46 }); }
      return;
    }
    if (ph === 'split') {
      if (t > s.wt(5, 'aces') - .1) k.tag('4 aces', P([2.35, 1.55, .5]), 'g', { z: 50, k: q(s.wt(5, 'aces') - .1) });
      if (t > s.wt(5, '48') - .1) k.tag('48 other cards', P([0, .95, .5]), 'b', { z: 50, k: q(s.wt(5, '48') - .1) });
      return;
    }
    const n = T.sizes(t), S_ = T.SIZES[n];
    if (t > s.wt(6, '5') - .1) N(5, r => { const v = P([-3.0, RY(r), .5]); const on = t < s.u[7].s - .1 || r === 0; k.disc(String(r + 1), v[0], v[1], 27, on ? 'b' : 's', { k: q(s.wt(6, '5') - .1 + r * .08, .25), tc: '#fffaf0' }); });
    // where each group sits
    if (t < s.u[6].s) { const tagAt = (str, r, a, b) => { if (t >= a - .1 && t < b) k.tag(str, P([3.05, RY(r), .9]), 'g', { z: 40, al: process.env.VARY === 'mirror' ? 'left' : 'right', k: q(a - .1, .25) }); };
      tagAt('before', 0, s.wt(6, 'Before'), s.wt(6, 'between') - .1); tagAt('between', 2, s.wt(6, 'between'), s.wt(6, 'after') - .1); tagAt('after', 4, s.wt(6, 'after'), s.u[6].s); }
    // how many are in each group
    if (t >= s.u[6].s && t < T.even) { const big = Math.max(...S_); N(5, r => k.tag(String(S_[r]), P([2.65, RY(r), .9]), S_[r] === big ? 'r' : 'w', { z: 44, k: q(Math.max(s.u[6].s, n ? T.shuf[n - 1] + .25 : 0), .2) })); }
    if (t >= s.wt(7, '9.6') - .1 && t < s.u[7].s - .1) N(5, r => k.tag('9.6', P([2.0, RY(r), .9]), 'r', { z: 44, k: q(s.wt(7, '9.6') - .1 + r * .08, .25) }));
    if (t >= T.even + .2 && t < s.wt(7, '9.6') - .1) k.tag('3 left over: cut into 5', P([0, 1.97, .9]), 'b', { z: 40, k: q(T.even + .2) });
    if (t >= s.u[7].s - .1) {
      // counting along the first group
      N(9, j => { const a = s.wt(8, '9.6') - .1 + j * .09; if (t >= a) { const v = P([RX(j), RY(0), .8]); k.tag(String(j + 1), v, 'w', { z: 32, k: q(a, .2), plain: false }); } });
      // one label beside the first group, saying what it has come to so far
      const said = [[s.wt(8, 'before') - .1, '9.6 cards', 'b'], [s.wt(8, 'then') - .1, '+ 1 ace', 'g'], [s.wt(9, '10.6') - .1, 'card 10.6', 'n']].filter(([a]) => t >= a).pop();
      if (said) k.tag(said[1], P([2.3, RY(0), .9]), said[2], { z: 46, k: q(said[0]) });
    }
  },
});
export default F;
// VARY only moves labels here, not the scene, so the mirrored version is drawn together with the others (kit/vary.py own_mirror)
