// Comic book, batch b3: a school photo, six rafts, a pepper factory, twenty people for photos. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', GN = '#1f9e3c', RD = '#ef3329', YL = '#ffd92e', BL = '#1f6fe0'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, az = 0, z = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
// a speech or thought balloon with one or more lines; the tail points at (tx, ty)
const say_ = (k, lines, x, y, tx, ty, q, z = 46, c = K_) => { if (q <= 0) return; const { g } = k; g.save(); g.font = `${z}px Bang`; const w = Math.max(...lines.map(l => g.measureText(l).width)) / 2 + 26, h = lines.length * z * .56 + 20; const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.translate(x, y); g.scale(e, e); g.lineJoin = 'round';
  const box = () => { g.beginPath(); g.roundRect(-w, -h, w * 2, h * 2, 34); }, tail = () => { const d = ty > y ? 1 : -1, bx = Math.max(-w + 40, Math.min(w - 40, (tx - x) * .5)); g.beginPath(); g.moveTo(bx - 20, d * (h - 6)); g.lineTo(tx - x, ty - y); g.lineTo(bx + 20, d * (h - 6)); g.closePath(); };
  g.strokeStyle = K_; g.lineWidth = 12; box(); g.stroke(); tail(); g.stroke(); g.fillStyle = WH; box(); g.fill(); tail(); g.fill(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * z * 1.05 + z * .06)); g.restore(); };
const SKIN = ['#f0c29a', '#c98d62', '#8d5a3b', '#f6d3b0', '#a8714a'], HAIR = ['#2a1c14', '#6b3d1e', '#e0b040', '#15121a', '#b5522a'], SHIRT = ['#37b6ff', '#3ccf4e', '#ff8a1f', '#c065e8', '#ff5fa2', '#ffd92e', '#4b6cf0', '#22b7a5'];
// dimmed = washed into the blue behind them
const fade = (c, u = .66, to = '#5f86da') => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(c.slice(i, i + 2), 16), parseInt(to.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
// a cartoon person, feet at the origin. bust = head and shoulders only. o.open(bool) eyes, o.lit(bool) colour or grey, o.hot(bool) red face, o.talk(0..1) mouth
const person = ({ sk = SKIN[0], hair = HAIR[0], shirt = SHIRT[0], long, bust, mo, white, glasses, grin } = {}) => {
  const bh = bust ? .34 : .74, hy = bh + .33;
  const look = (skc, hc, sc) => G(R(.7, bh, .36, sc, 0, 0, 0, .14), S(.36, skc, 0, hy, 0, 2), S(.38, hc, 0, hy + .15, -.07, 2).sc(1.03, .74, 1), long ? [-1, 1].map(q => R(.17, .62, .2, hc, q * .34, hy - .44, -.06, .08)) : null);
  const col = look(sk, hair, shirt), grey = look(fade(sk), fade(hair), fade(shirt)), red = look(RD, hair, shirt);
  const openE = G([-1, 1].map(q => [S(.12, WH, q * .14, hy + .03, .31, 1).sc(1, 1.15, .5), S(.06, K_, q * .14, hy + .02, .38, 1)])), dimE = G([-1, 1].map(q => S(.05, fade(K_, .5), q * .135, hy + .02, .355, 1)));
  const shut = G([-1, 1].map(q => B(.23, .085, .05, K_, q * .14, hy - .02, .36))); dimE.visible = false;
  const lip = G(B(.17, .045, .04, K_, 0, -.022, 0)).at(0, hy - .19, .33);
  const extra = G(mo ? [-1, 1].map(q => B(.17, .07, .06, '#6b3d1e', q * .08, hy - .145, .355).rz(-q * .25)) : null, glasses ? [...[-1, 1].map(q => T(.165, .01, K_, q * .15, hy + .02, .39, 20)), B(.03, .02, .02, K_, 0, hy + .02, .39)] : null, grin ? [R(.3, .12, .05, WH, 0, hy - .23, .325, .03), B(.3, .018, .02, K_, 0, hy - .175, .355)] : null);
  const g = G(col, grey, red, openE, dimE, shut, lip, extra); let isOpen = true; grey.visible = red.visible = shut.visible = false; if (grin) lip.visible = false;
  let isHot = false, isLit = true; const paint = () => { openE.visible = isOpen && isLit; dimE.visible = isOpen && !isLit; shut.visible = !isOpen; lip.visible = !grin && isLit; extra.visible = isLit; col.visible = isLit && !isHot; grey.visible = !isLit; red.visible = isLit && isHot; };
  return { g, hy, open(v) { isOpen = v; paint(); }, lit(v) { isLit = v; paint(); }, hot(v) { isHot = v; paint(); }, talk(m) { if (grin) { lip.visible = m > .08 && isLit; lip.scale.set(1.15, Math.max(.2, m * 1.7), 1); lip.position.y = hy - .17; lip.position.z = .345; } else lip.scale.y = 1 + m * 3.6; } };
};

// ------------------------------------------------------------------ 213 · a school photo. Twenty people on four steps; the three who blink are in the front row
F.QQ213 = lesson({
  skin, n: 14, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.20, .38, .80], bgb: [.45, .66, .95] }, post: comic, music: 'quirky*.55', cy: [830, 950, 680], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@20', '', '20 people', 'b'], ['2@3', '', '3 blinked', 'r'], ['3@own', '', "can't see own face", 'n'], ['4@least', '', 'at least 1 blinked', 'g']],
  work: [['7@1', '{b|1} blinker: steps on {g|1}'], ['9@2', '{b|2} blinkers: step on {g|2}'], ['11@3', '{b|3} blinkers: step on {g|3}']], answer: ['12@3', 'count 3'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 1, 16, '#c98a55', 0, -1, -2), B(40, 24, .3, '#3a62c4', 0, -4, -3.6), ...N(15, i => C(.22, .22, 12, '#4a75d8', -9.8 + i * 1.4, 0, -3.45, 8)));
    s.add(...[1, 2, 3].map(r => B(5.6, r * .82, .7, r % 2 ? '#2c2a55' : '#3a376b', 0, 0, -r * .7)));
    const lineY = B(5.8, .025, .1, YL, 0, 0, .46); s.add(lineY);
    const PP = N(20, i => { const r = Math.floor(i / 5), c = i % 5; const p = person({ sk: SKIN[(i * 3 + 1) % 5], hair: HAIR[(i * 7 + 2) % 5], shirt: SHIRT[(i * 5 + 3) % 8], long: i === 17 || i % 4 === 3 }); p.r = r; p.c = c; p.x = (c - 2) * .98; p.y = r * .82; p.z = -r * .7; p.g.position.set(p.x, p.y, p.z); s.add(p.g); return p; });
    s.PP = PP;
    const J = s.J = { in: w(2, '20', -.3), blink: w(2, '3', -.05), one: w(7, '1', -.2), two: w(8, '2', -.2), three: w(10, '3', -.2),
      st1: w(7, 'step', 0), back1: s.u[7].s - .15, st2: w(9, 'step', 0), back2: s.u[9].s - .15, st3: w(12, 'all', -.2) };
    J.gst = s.u[s.u.length - 2].s - .25;
    // who has their eyes shut at time t (front row columns)
    const shut = s.shut = t => t < J.blink ? [] : t < s.u[6].s ? [1, 2, 3] : t < J.one ? [] : t < s.u[7].s ? [2] : t < J.two ? [] : t < s.u[9].s ? [1, 2] : t < J.three ? [] : [1, 2, 3];
    const fwd = s.fwd = (i, t) => { if (i > 4) return 0; const go = (t0, t1) => eio((t - t0) / .45) * (1 - eio((t - t1) / .4)); let f = 0; if (i === 2) f = go(J.st1, J.back1); if (i === 1 || i === 2) f = Math.max(f, go(J.st2, J.back2)); if (i >= 1 && i <= 3) f = Math.max(f, go(J.st3, 1e9)); return f; };
    intro(s, sign_('OPTIVER', 'Who blinked #213'), 0, 3.5, 2.6);
    const wx = PP[17].x, wy = PP[17].y + 1.15, wz = PP[17].z;
    orbit(s, [[{ t: 0 }, { at: [0, 3.5, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, 2.05, 175, 8), 1.7], ['7+-.5', cam(0, 1.15, 192, 14), 1.2], [{ t: J.gst }, cam(wx, wy - .1, 370, 6, 0, wz), 1.1]], .15);
    s.sfx.push({ n: 'click', t: J.blink, g: .8 }, { n: 'slide', t: J.st1, g: .5 }, { n: 'slide', t: J.st2, g: .5 }, { n: 'slide', t: J.st3, g: .6 }, { n: 'click', t: w(9, '2', -.1), g: .5 });
    return t => {
      const sh = shut(t), n = t;
      PP.forEach((p, i) => {
        const front = i < 5; p.open(!(front && sh.includes(i)));
        let lit = true; if (t >= s.u[6].s - .3 && t < J.gst && !front) lit = (t > w(7, 'everybody', -.1) && t < s.u[7].s);
        if (t >= s.wt(10, 'see') - .1 && t < s.u[10].s && front) lit = i >= 1 && i <= 3;
        if (t >= J.gst) lit = i === 17;
        p.lit(lit); p.g.position.z = p.z + .95 * fwd(i, t);
        const hop = .12 * sin(PI * cl((t - J.in - i * .03) / .35)); p.g.position.y = p.y + hop + (i === 17 ? .25 * eio((t - J.gst) / .5) : 0);
        p.talk(i === 17 ? mouth(s, 'h', t) * .45 : 0);
      });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J, PP = s.PP; const near = 1 - cl((t - J.gst) / .3); if (near <= 0) return;
    const head = i => { const p = PP[i]; return P([p.x, p.g.position.y + p.hy, p.g.position.z + .35]); };
    const ring = (i, c, q, a = 1) => { if (q <= 0) return; const h = head(i), r = h[3] * .5; k.pts(N(41, j => [h[0] + r * cos(TAU * j / 40 * q), h[1] - 4 + r * sin(TAU * j / 40 * q)]), c, 10, { a }); };
    const look = (a, b, c, q, lift = 120) => { if (q <= 0) return; const A = head(a), B_ = head(b), my = Math.min(A[1], B_[1]) - lift, pts = N(21, j => { const u = j / 20 * cl(q), v = 1 - u; return [v * v * A[0] + 2 * u * v * (A[0] + B_[0]) / 2 + u * u * B_[0], v * v * (A[1] - 80) + 2 * u * v * my + u * u * (B_[1] - 80)]; }); k.pts(pts, c, 9, { dash: [22, 18] }); if (q >= 1) k.arrow(pts[19][0], pts[19][1], pts[20][0], pts[20][1] + 6, c, 9, { h: 30 }); };
    const flash = t0 => { const q = t - t0; if (q > 0 && q < .22) { g.save(); g.globalAlpha = .75 * (1 - q / .22); g.fillStyle = WH; g.fillRect(0, 0, 1080, 1920); g.restore(); } };
    flash(J.blink - .1);
    // nobody sees their own face, but everybody else's
    if (past('3@own') && !past(4)) { const o = 1 - cl((t - at(4) + .2) / .2), h = head(2); ring(2, 'g', on('3@own', .4), o); if (t < at('3@see')) k.tag('own face: ?', [h[0], h[1] + 190], 'g', { k: on('3@face', .3), z: 60 }); if (past('3@see')) [0, 4, 10, 14, 15, 19].forEach((j, n) => { const b = head(j); k.seg(h[0], h[1], lerp(h[0], b[0], eo(cl((t - at('3@see') - n * .08) / .3))), lerp(h[1], b[1], eo(cl((t - at('3@see') - n * .08) / .3))), '#ffe14a', 9, { a: o, dash: [18, 14] }); }); }
    // the photographer: that's us, behind the camera
    if (past('4@at') && !past(5)) say_(k, ['AT LEAST 1 OF YOU', 'BLINKED'], 540, 330, 540, 440, on('4@at', .3), 62);
    if (past('4@count') && !past(5)) ['1', '2', '3'].forEach((v, i) => k.disc(v, 330 + i * 210, 1190, 62, YL, { k: cl((t - at('4@count') - i * .25) / .25), tc: K_ }));
    // ---- the count card up top
    const count = (str, t0, t1, no) => { if (t < t0 || t >= t1) return; const q = cl((t - t0) / .25); k.tag('COUNT ' + str, [no ? 330 : 540, 340], 'w', { k: q, z: 88 }); if (no && t >= no) { k.tag('nobody moves', [760, 340], 'r', { k: cl((t - no) / .25), z: 62 }); } flash(t0); };
    count('1', at('7@on'), at(8));
    if (past('8@think')) count('1', at('8@forward'), at('9'), null);
    count('1', at(9) - .01, at('9@So'), at('9@nobody')); count('2', at('9@They', 0) - .1, at(10), null);
    count('1', at('11@1'), at('11@2'), at('11@nobody')); count('2', at('11@2'), at('11@So'), at('11@nobody#2')); count('3', at(12) + .5, J.gst + .2);
    // one blinker
    if (past('7@look') && !past('7@So')) { const o = 1 - cl((t - at('7@So')) / .2); [0, 1, 3, 4].forEach((j, n) => { look(2, j, '#ffe14a', cl((t - at('7@look') - n * .12) / .3) * o, j === 0 || j === 4 ? 170 : 90); }); }
    if (past('7@So') && !past(8)) { const h = head(2); say_(k, ["IT'S ME!"], h[0], h[1] - 190, h[0], h[1] - 90, on('7@So', .3), 62, RD); }
    // two blinkers: each sees one
    if (past('8@see') && !past('8@think')) { look(1, 2, '#ffe14a', on('8@see', .5), 130); look(2, 1, '#ffffff', on('8@one', .5), 220); }
    if (past('8@think') && !past(9)) [[1, 290, 'HER'], [2, 790, 'HIM']].forEach(([i, x, who]) => { const h = head(i); say_(k, [`IF IT'S ONLY ${who},`, `${who === 'HER' ? 'SHE' : 'HE'} GOES ON 1`], x, h[1] - 210, h[0], h[1] - 85, on('8@think', .3), 46); });
    if (past('9@another') && !past('9@So#2')) [1, 2].forEach((i, n) => { const h = head(i); say_(k, ["THERE'S", 'ANOTHER'], n ? 780 : 300, h[1] - 200, h[0], h[1] - 85, on('9@another', .3), 52); });
    if (past('9@So#2') && !past(10)) [1, 2].forEach((i, n) => { const h = head(i); say_(k, ["IT'S ME!"], n ? 760 : 320, h[1] - 190, h[0], h[1] - 85, on('9@So#2', .3), 62, RD); });
    // three blinkers: the middle one sees two
    if (past('10@see') && !past(11)) { look(2, 1, '#ffe14a', on('10@see', .4), 110); look(2, 3, '#ffe14a', on('10@2', .4), 110); const h = head(2); if (past('10@that')) say_(k, ['IF IT\'S ONLY THOSE 2,', 'THEY GO ON 2'], 540, h[1] - 240, h[0], h[1] - 100, on('10@that', .3), 50); }
    if (past('11@So') && !past(12)) [1, 2, 3].forEach((i, n) => { const h = head(i); say_(k, ["ME TOO!"], 540 + (n - 1) * 290, h[1] - 180 - (n === 1 ? 70 : 0), h[0], h[1] - 85, cl((t - at('11@So')) / .3), 52, RD); });
    if (past('12@together') && t < J.gst) bam(g, 'ALL 3!', 540, 460, 120, YL, { k: back(on('12@together', .3)) * near });
  },
});

// ------------------------------------------------------------------ 337 · six people on a jetty, six rafts on the water. Seen from above, A to F down the page
const TR = [[1, 2], [1, 2], [1, 2, 3], [2, 3, 4], [4, 5], [1, 2]], LC = ['#ef3329', '#1f6fe0', '#c065e8', '#1f9e3c', '#ff8a1f', '#15121a'], RY = i => (5 - i) * .66, PX = -2.05, RX = 1.68, NM = 'ABCDEF';
F.QQ337 = lesson({
  skin, n: 15, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.16, .55, .86], bgb: [.20, .66, .92] }, post: comic, music: 'surf*.55', cy: [810, 935, 600], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@6', '', '6 people', 'r'], ['2@6#2', '', '6 rafts', 'g'], ['2@raft', '', 'one raft each', 'b'], ['3@lines', '', 'lines = trusts', 'n']],
  work: [['9@F', 'A, B, F trust only {b|1 and 2}'], ['10@3', '{r|3} people, {b|2} rafts'], ['12@fewer', 'fewer rafts than people? {r|stuck}']], answer: ['13@no', 'no'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 30, .2, '#2b9fe0', 0, -10, -1.2));
    const r = rng('water337'); s.add(...N(46, i => B(.4 + r() * .3, .045, .03, '#8fd8ff', -3 + r() * 9, -4 + r() * 12, -1.06)));
    s.add(B(5, 30, .2, '#c98a55', -3.95, -10, -.75), ...N(34, i => B(5, .035, .03, '#8a5a34', -3.95, -9.8 + i * .52, -.64)), B(.16, 30, .25, '#7a4c2a', -1.45, -10, -.68));
    const RAFT = N(6, i => { const logs = G(N(4, j => C(.068, .068, 1.2, j % 2 ? '#b5733c' : '#c98a4c', 0, -.6, 0, 8).rz(PI / 2).at(.6, -.3 + j * .13, 0)), [-.42, .42].map(x => B(.08, .52, .05, '#6b3d1e', x, -.36, .08))); const o = G(logs).at(RX, RY(i), -.45); s.add(o); return o; });
    const look = [[1, 0, 0, true], [0, 3, 1, false], [3, 2, 3, true], [2, 1, 4, false], [4, 4, 7, true], [0, 1, 2, false]];
    const PP = N(6, i => { const [a, b, c, long] = look[i]; const p = person({ sk: SKIN[a], hair: HAIR[b], shirt: SHIRT[c], bust: true, long }); p.g.scale.setScalar(.65); s.add(p.g); return p; });
    const arms = G(R(.56, .12, .12, SKIN[0], 0, 0, 0, .05).rz(.28).at(0, .06, .22), R(.56, .12, .12, SKIN[0], 0, 0, 0, .05).rz(-.28).at(0, .06, .26)); PP[5].g.add(arms);
    // where everybody is: [time, raft number for A..F, 0 = on the jetty]
    const J = s.J = { in: w(2, '6', -.3), raft: w(2, '6#2', -.3), gst: s.u[s.u.length - 2].s - .25 };
    const AT = [[0, [0, 0, 0, 0, 0, 0]], [w(7, 'try'), [1, 2, 3, 4, 5, 0]], [w(7, 'single'), [2, 0, 1, 3, 4, 0]], [w(7, 'way'), [0, 1, 3, 2, 4, 0]], [w(7, 'But'), [0, 0, 0, 0, 0, 0]],
      [w(10, 'only'), [1, 2, 0, 0, 0, 0]], [w(10, 'However'), [0, 0, 0, 0, 0, 0]], [w(10, 'do'), [2, 0, 0, 0, 0, 1]], [w(10, 'left'), [1, 2, 0, 0, 0, 0]], [w(11, 'matter'), [1, 2, 3, 4, 5, 0]]];
    s.atT = AT;
    const spot = (i, n) => n ? [RX, RY(n - 1) - .3, -.2] : [PX, RY(i) - .33, -.2];
    s.where = (i, t) => { let a = spot(i, 0), b = a, t0 = 0; for (const [tt, L] of AT) if (t >= tt) { a = b; b = spot(i, L[i]); t0 = tt; } const u = eio((t - t0) / .4); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u) + .1 * sin(PI * cl(u))]; };
    intro(s, sign_('XTX MARKETS', 'Six people six rafts #337'), 0, 4.2, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 4.2, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, 1.65, 168, 0), 1.7], [{ t: s.u[4].s - .82 }, cam(0, 1.78, 150, 0), .8], [{ t: J.gst }, cam(PX + .3, RY(5) + .05, 430, 0), 1.1]], 0);   // everybody clear of the question once it's pinned

    s.sfx.push(...AT.slice(1).map(([t]) => ({ n: 'splash', t, g: .3 })));
    return t => {
      const abf = t >= s.wt(8, 'A') - .1 && t < s.u[10].s - .1;
      PP.forEach((p, i) => { const [x, y, z] = s.where(i, t); const q = back(cl((t - J.in - i * .09) / .4)); p.g.position.set(x, y + .02 * sin(t * 2 + i), z); p.g.scale.setScalar(.65 * Math.max(.001, t < J.in - .1 ? 1 : q)); p.open(true); p.lit(t >= J.gst ? i === 5 : !(abf && ![0, 1, 5].includes(i))); p.talk(i === 5 ? mouth(s, 'f', t) * .45 : 0); });
      arms.visible = t >= J.gst - .1;
      RAFT.forEach((o, i) => { o.position.y = RY(i) + .015 * sin(t * 1.7 + i * 2); const q = t > J.raft - .1 ? back(cl((t - J.raft - i * .09) / .4)) : 1; o.scale.setScalar(Math.max(.001, q)); o.visible = !(abf && t > s.wt(9, 'A') - .1 && i > 1) && !(t > J.gst + .1); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .25); if (near <= 0) return;
    const A = i => P([-1.55, RY(i), 0]), Bp = j => P([RX - .72, RY(j), 0]);
    const ln = (i, j, q, a = 1, wd = 8) => { if (q <= 0 || a <= 0) return; const p = A(i), r = Bp(j - 1), e = eo(q); k.seg(p[0], p[1], lerp(p[0], r[0], e), lerp(p[1], r[1], e), LC[i], wd, { a: a * near, casing: WH }); };
    const moved = t >= at('7@try') && t < at('7@But');
    const trio = [0, 1, 5];
    if (past('3@lines')) for (let i = 0; i < 6; i++) TR[i].forEach(j => {
      const q = cl((t - at('3@lines') - i * .22) / .4); let a = 1, wd = 8;
      if (past('6@everybody') && !past(7)) { const t0 = at('6@everybody') + i * .28; a = t > t0 && t < t0 + .28 ? 1 : .16; wd = a === 1 ? 14 : 8; if (t > at('6@everybody') + 1.75) { a = 1; wd = 8; } }
      if (moved) a = .25;
      if (past('8@Look')) { if (!trio.includes(i)) a = past('11') && t < at(12) ? .22 : .07; else if (past(9)) { const w_ = ['9@A', '9@B', '9@F'][trio.indexOf(i)]; a = past(w_) ? 1 : .15; wd = 11; } else { a = past(['8@A', '8@B', '8@F'][trio.indexOf(i)]) ? 1 : .15; } }
      if (past(10) && trio.includes(i)) { a = .28; wd = 8; }
      if (past(12) && trio.includes(i)) { a = 1; wd = 11; }
      ln(i, j, q, a, wd); });
    // names and raft numbers, beside the things
    for (let i = 0; i < 6; i++) { const p = P([-2.75, RY(i), 0]); const off = past('8@Look') && !trio.includes(i); k.disc(NM[i], p[0], p[1], 36, off ? '#b9b7c4' : WH, { k: cl((t - at('2@6') - i * .09) / .25), tc: K_, a: near }); }
    for (let j = 0; j < 6; j++) { const p = P([RX + .83, RY(j), 0]); const off = past('9@A') && j > 1 && !past(11), hot = past('8@rafts') && j < 2 && !past(11); if (!off) k.disc(String(j + 1), p[0], p[1], 36, hot ? YL : WH, { k: cl((t - at('2@6#2') - j * .09) / .25), tc: K_, a: near }); }
    if (past('6@enough') && !past('6@everybody')) k.tag('6 = 6', [540, 900], 'n', { k: on('6@enough', .3), z: 90 });
    if (past('6@2') && !past(7)) k.tag('2 or more each', [560, 900], 'n', { k: on('6@2', .3), z: 56 });
    if (moved) { const n = 1 + (t >= at('7@single') ? 1 : 0) + (t >= at('7@way') ? 1 : 0); k.tag('try ' + n + ' ...', [540, 900], 'w', { k: on('7@try', .3), z: 70 }); }
    // whoever is left
    const L = s.atT.filter(a => t >= a[0]).pop()[1]; if (past('10@one') && !past(12)) [0, 1, 5].forEach(i => { if (L[i] === 0 && L.some(v => v)) { const p = P(s.where(i, t)); k.tag('no raft!', [p[0] + 190, p[1] - 16], 'r', { k: cl((t - at('10@one')) / .25), z: 56, a: near }); } });
    if (past('12@group') && !past(13)) { const y = 868; if (past('12@fewer') && !past("12@If#2")) say_(k, ['FEWER RAFTS', "THAN PEOPLE = CAN'T"], 660, y, 660, y, on('12@fewer', .3), 54, RD); if (past('12@isn\'t')) say_(k, ['NO GROUP LIKE THAT', '= ALWAYS CAN'], 660, y, 660, y, on("12@isn't", .3), 54, GN); }
    if (past('13@no') && t < J.gst) bam(g, 'NO!', 540, P([0, RY(3), 0])[1], 260, RD, { k: back(on('13@no', .3)) * near });
  },
});

// ------------------------------------------------------------------ 146 · a pepper factory: a thousand tins, tasters, and blocks of five
const TIN = (c = '#dfe3ee', r = .2, h = .34) => G(C(r, r, h, c, 0, -h / 2, 0, 14), C(r * 1.02, r * 1.02, h * .45, RD, 0, -h * .22, 0, 14), C(r * .86, r * .86, .02, '#aeb4c4', 0, h / 2, 0, 14));
const face2d = (k, x, y, r, red, q) => { if (q <= 0) return; const { g } = k; g.save(); g.translate(x, y); const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.scale(e, e); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = red ? RD : '#f0c29a'; g.fill(); g.strokeStyle = K_; g.lineWidth = 7; g.stroke(); g.fillStyle = K_; for (const v of [-1, 1]) { g.beginPath(); g.arc(v * r * .36, -r * .18, r * .11, 0, TAU); g.fill(); } g.beginPath(); if (red) g.ellipse(0, r * .42, r * .25, r * .3, 0, 0, TAU); else g.arc(0, r * .15, r * .45, .2 * PI, .8 * PI); red ? g.fill() : g.stroke(); g.restore(); };
const clock = (k, x, y, r, frac, q, quarters) => { if (q <= 0) return; const { g } = k; g.save(); g.translate(x, y); const e = Math.max(.01, q >= 1 ? 1 : back(q)); g.scale(e, e); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = WH; g.fill(); if (frac > 0) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, -PI / 2, -PI / 2 + TAU * frac); g.closePath(); g.fillStyle = YL; g.fill(); } g.strokeStyle = K_; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.lineWidth = 6; for (let i = 0; i < quarters; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(r * cos(TAU * i / 4 - PI / 2), r * sin(TAU * i / 4 - PI / 2)); g.stroke(); } if (quarters) { g.font = `${r * .46}px Bang`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = K_; for (let i = 0; i < quarters; i++) { const a = TAU * (i + .5) / 4 - PI / 2; g.fillText(String(i + 1), r * .55 * cos(a), r * .55 * sin(a)); } } else { g.beginPath(); g.moveTo(0, 0); g.lineTo(r * .8 * cos(TAU * frac - PI / 2), r * .8 * sin(TAU * frac - PI / 2)); g.stroke(); } g.restore(); };
const me_y = 1.4, HOT = 40 * 8 + 27;   // the hot tin on the wall of a thousand: row 8, column 27
const WX = 4.9, WHH = 3.1, WYY = 3.05, tinAt = i => [((i % 40) - 19.5) / 40 * (WX - .2), WYY + (12 - Math.floor(i / 40)) / 25 * (WHH - .15), -.5];
const cubeAt = n => [(n % 5 - 2) * .82, 3.55 - Math.floor(n / 5) * .7, 0];
F.QQ146 = lesson({
  skin, n: 14, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.90, .30, .16], bgb: [1, .66, .24] }, post: comic, music: 'funk*.5', cy: [810, 935, 630], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@1,000', '', '1,000 tins', 'b'], ['2@ghost', '', '1 ghost pepper', 'r'], ['3@15', '', 'red after 15 min', 'r'], ['3@hour', '', '1 hour', 'n']],
  work: [['8@5#2', '1 person: {b|5} tins'], ['9@25', '2 people: 5 × 5 = {b|25}'], ['10@625', '4 people: {r|625}, too few'], ['11@3,125', '5 people: {g|3,125}']], answer: ['12@5', '5 people'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 1, 12, '#8a5a34', 0, -1, -1), B(40, 24, .3, '#f08a2c', 0, -4, -2.6), ...N(9, i => B(.5, 24, .04, '#ffa040', -8 + i * 2, -4, -2.43)));
    // the wall of a thousand tins: the board here, the tins drawn sharp on top
    const wall = G(B(WX + .2, WHH + .1, .1, '#6b3d1e', 0, -(WHH + .1) / 2, -.08)).at(0, WYY, -.6); s.add(wall);
    const pantry = G(...[1.75, 2.75].map(y => G(B(4.4, .12, .5, '#6b3d1e', 0, y - .42, -.1), ...N(5, i => TIN('#dfe3ee', .3, .6).at((i - 2) * .85, y, 0))))).at(0, 0, -1.2); s.add(pantry);
    // the taster we follow: a man with a moustache
    const me = person({ sk: SKIN[3], hair: HAIR[2], shirt: '#22b7a5', mo: true }); s.add(me.g);
    const two = person({ sk: SKIN[2], hair: HAIR[3], shirt: '#c065e8', long: true }); s.add(two.g);
    const bowl = G(C(.34, .2, .22, WH, 0, 0, 0, 18), C(.29, .29, .03, '#ff8a1f', 0, .2, 0, 18), C(.025, .025, .5, '#c9ccd4', 0, 0, 0, 8).rz(-.7).at(.14, .18, 0), [-1, 1].map(q => S(.09, SKIN[3], q * .34, .08, .05, 1))).at(0, .12, .46); me.g.add(bowl);
    // five tins for one taster
    const five = N(5, i => { const o = G(TIN('#dfe3ee', .33, .6)).at((i - 2) * .88, 2.25, 0); s.add(o); return o; });
    const shelf5 = B(4.6, .14, .7, '#6b3d1e', 0, 1.8, -.1); s.add(shelf5);
    // twenty five tins for two
    const grid = N(25, n => { const o = G(TIN('#dfe3ee', .2, .34)).at(-.95 + (n % 5) * .6, 3.62 - Math.floor(n / 5) * .52, 0); s.add(o); return o; }), shelves = N(5, r => B(3.1, .07, .4, '#6b3d1e', .25, 3.62 - r * .52 - .25, -.05)); s.add(...shelves);
    // blocks of a hundred and twenty five
    const cube = n => { const o = G(B(.6, .6, .6, ['#ffd92e', '#37b6ff', '#3ccf4e', '#c065e8', '#ff5fa2'][Math.floor(n / 5)], 0, -.3, 0)); s.add(o); return o; };
    const CU = N(25, cube); s.CU = CU;
    const J = s.J = { in: w(2, '1,000', -.3), drop: w(2, 'ghost', -.4), taste: w(3, 'taste', -.1), red: w(3, '15', 0), many: w(6, 'taste', -.1), five: s.u[6].s - .15, tins: s.u[7].s - .15, grid: s.u[8].s - .15, c125: w(10, '125', -.2), c625: w(10, '625', -.2), c3125: w(11, '3,125', -.3), row: w(9, 'row', -.2), col: w(9, 'column', -.2), gst: s.u[s.u.length - 2].s - .55 };
    J.cubes = s.u[9].s - .15; J.quarter = w(8, 'each', -.2);
    intro(s, sign_('JUMP TRADING', 'One very hot tin #146'), 0, 3.6, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, 2.3, 180, 3), 1.7], [{ t: J.five - .1 }, cam(0, 2.25, 185, 4), 1], [{ t: J.grid }, cam(0, 2.45, 182, 4), 1], [{ t: J.cubes }, cam(0, 2.35, 155, 14, -10), 1], [{ t: J.gst }, cam(0, .95, 340, 4), 1.1]], .1);
    s.sfx.push({ n: 'thud', t: J.drop + .4, g: .5 }, { n: 'pop', t: J.taste, g: .5 }, { n: 'beep', t: J.red, g: .5 }, { n: 'swish', t: J.five, g: .4 }, { n: 'swish', t: J.grid, g: .4 }, { n: 'pop', t: J.c125, g: .7 }, { n: 'pop', t: J.c625, g: .7 }, { n: 'whoosh', t: J.c3125, g: .5 });
    return t => {
      wall.visible = t < J.five; pantry.visible = t >= J.gst;
      // the taster: in front of the wall, then under the five tins, beside the grid, and back for the soup
      let mx = -1.3, my = 0, mz = .1, vis = t < J.five, sc = 1;
      if (t >= J.five && t < J.grid) { vis = true; const i = Math.min(3, Math.floor(cl((t - J.quarter) / 1.4) * 4)); mx = lerp(0, (i - 2) * .88, eio((t - J.quarter) / .25)); my = .65; sc = .68; }
      if (t >= J.grid && t < J.cubes) { vis = true; mx = -2.05; my = 1.95; sc = .72; }
      if (t >= J.gst) { vis = true; mx = lerp(-3.2, 0, eio((t - J.gst - .1) / .7)); my = 0; mz = .3; }
      me.g.visible = vis; me.g.position.set(mx, my + (t >= J.gst && t < J.gst + .8 ? .06 * abs(sin(t * 12)) : 0), mz); me.g.scale.setScalar(sc); me.open(true); me.hot((t >= J.red && t < s.u[3].s) || (t >= J.row && t < J.cubes)); me.talk(mouth(s, 't', t)); bowl.visible = t >= J.gst;
      two.g.visible = t >= J.grid && t < J.cubes; two.g.position.set(2.35, 1.5, .2); two.g.scale.setScalar(.66); two.open(true); two.hot(t >= J.col);
      five.forEach((o, i) => { const e = cl((t - J.tins - i * .07) / .3); o.visible = e > 0 && t < J.grid; o.scale.setScalar(Math.max(.001, back(e))); o.position.y = 2.25 + (t >= J.quarter && i < 4 ? .2 * sin(PI * cl((t - J.quarter - i * .35) / .4)) : 0); }); shelf5.visible = t >= J.tins && t < J.grid;
      grid.forEach((o, n) => { const e = cl((t - J.grid - n * .015) / .3), r = Math.floor(n / 5), c = n % 5; o.visible = e > 0 && t < J.cubes; const hit = r === 1 && c === 3 && t >= J.col + .2; o.scale.setScalar(Math.max(.001, back(e) * (hit ? 1.35 : 1))); }); shelves.forEach(o => o.visible = t >= J.grid && t < J.cubes);
      CU.forEach((o, n) => { const t0 = n === 0 ? J.c125 : n < 5 ? J.c625 + (n - 1) * .12 : J.c3125 + (n - 5) * .03; const e = cl((t - t0) / .3); o.visible = e > 0 && t >= J.cubes && t < J.gst; const [x, y] = cubeAt(n); const solo = 1 - eio((t - J.c625 + .2) / .35); o.position.set(lerp(x, 0, n ? 0 : solo), lerp(y, 2.3, n ? 0 : solo), 0); o.scale.setScalar(Math.max(.001, back(e) * (n ? 1 : 1 + solo * 1.4))); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .25); if (near <= 0) return;
    // ---- the wall: the ghost pepper goes into one tin, and nobody can tell which
    if (t < J.five) {
      const q0 = P([-WX / 2, WYY + WHH / 2, -.5]), q1 = P([WX / 2, WYY - WHH / 2, -.5]), cw = (q1[0] - q0[0]) / 40.4, ch = (q1[1] - q0[1]) / 25.4;
      g.save(); if (t < 2.6) { const sb = P([0, 3.6 + 7 * ei((t - 1.5) / 1.1) - .76, 2.6])[1]; g.beginPath(); g.rect(0, Math.max(0, sb), 1080, 1920); g.clip(); }
      g.fillStyle = '#8a5a34'; g.fillRect(q0[0], q0[1], q1[0] - q0[0], q1[1] - q0[1]);
      for (let n = 0; n < 1000; n++) { const x = q0[0] + cw * (.2 + n % 40), y = q0[1] + ch * (.2 + Math.floor(n / 40)); g.fillStyle = '#eef0f8'; g.fillRect(x + cw * .12, y + ch * .1, cw * .74, ch * .8); g.fillStyle = '#e8483c'; g.fillRect(x + cw * .12, y + ch * .34, cw * .74, ch * .34); }
      g.restore();
      const h = P(tinAt(HOT));
      if (past('2@ghost') && !past(3)) { const u = cl((t - J.drop) / .7), a = 1 - cl((t - J.drop - 1.2) / .3); if (a > 0) { const x = lerp(540, h[0], eio(u)), y = lerp(h[1] - 260, h[1], ei(u)); g.save(); g.globalAlpha = a; g.translate(x, y); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = WH; g.fillStyle = RD; g.beginPath(); g.moveTo(-18, -30); g.bezierCurveTo(42, -34, 34, 22, -10, 58); g.bezierCurveTo(4, 22, -46, 4, -18, -30); g.closePath(); g.stroke(); g.fill(); g.strokeStyle = GN; g.lineWidth = 12; g.beginPath(); g.moveTo(-2, -30); g.quadraticCurveTo(2, -52, 20, -56); g.stroke(); g.restore(); } if (t > J.drop + 1.3) bam(g, '?', 540, P([0, WYY, 0])[1], 260, YL, { k: back(cl((t - J.drop - 1.3) / .3)) }); }
      const hd = P([-1.3, me_y, .4]);
      if (past('3@taste') && t < at('4') - .1) { const hot = P(tinAt(HOT)); k.pts(N(21, j => [hot[0] + 26 * cos(TAU * j / 20), hot[1] + 26 * sin(TAU * j / 20)]), 'g', 10, { a: on('3@that', .3) }); k.line([tinAt(HOT)[0], tinAt(HOT)[1] - .15, -.5], [-1.0, 1.25, .4], '#ffffff', 11, { k: on('3@taste', .4), dash: [20, 16] }); }
      if (past('3@15') && t < J.many) { const f = t < at('3@hour') - .3 ? .25 * eio((t - at('3@face')) / .8) : lerp(.25, 1, eio((t - at('3@hour') + .3) / .6)); clock(k, 800, hd[1] - 30, 100, f, on('3@15', .3), 0); k.tag(f < .3 ? '15 min' : '1 hour', [800, hd[1] + 112], 'w', { k: on('3@15', .3), z: 56 }); }
      if (past(6)) { clock(k, 800, hd[1] - 60, 120, cl((t - at('6@4')) / .6), on('6@hour', .3), past('6@4') ? 4 : 0); if (past('6@lots')) [83, 214, 455, 622, 790, 911].forEach((n, i) => k.line([tinAt(n)[0], tinAt(n)[1], -.5], [-1.0, 1.3, .4], '#ffffff', 9, { k: cl((t - at('6@lots') - i * .1) / .35), dash: [18, 14] })); }
    }
    // ---- one taster: five things that can happen, one card over each tin
    if (t >= J.five - .05 && t < J.grid) {
      const words = ['7@1', '7@2', '7@3', '7@4', '7@never'], X = i => P([(i - 2) * .88, 3.3, 0]);
      if (t < at('7@1')) { const p = P([0, 2.45, 0]); face2d(k, p[0], p[1], 120, false, cl((t - J.five) / .3)); k.tag('1 person', [p[0], p[1] - 180], 'w', { k: cl((t - J.five) / .3), z: 66 }); }
      words.forEach((wd, i) => { if (!past(wd)) return; const p = X(i), q = on(wd, .3); g.save(); const y = p[1] - 40; k.tag(i < 4 ? 'red: ' + (i + 1) : 'never', [p[0], y - 76], i < 4 ? 'r' : 'n', { k: q, z: 44 }); face2d(k, p[0], y + 14, 52, i < 4, q); g.restore(); });
      if (past('8@5') && !past('8@5#2')) k.tag('5 things can happen', [540, P([0, 2.74, 0])[1]], 'w', { k: on('8@5', .3), z: 56 });
      if (t >= J.quarter) for (let i = 0; i < 4; i++) { const p = P([(i - 2) * .88, 1.83, .4]); k.tag('round ' + (i + 1), [p[0], p[1] + 8], 'b', { k: cl((t - J.quarter - i * .35) / .25), z: 40 }); }
      if (past('8@leave')) { const p = P([1.76, 1.83, .4]); k.tag('left out', [p[0], p[1] + 8], 'n', { k: on('8@leave', .3), z: 40 }); }
    }
    // ---- two tasters: one gives the row, the other the column
    if (t >= J.grid - .05 && t < J.cubes) {
      const L = ['1', '2', '3', '4', '-']; const q = cl((t - J.grid - .2) / .3);
      L.forEach((v, i) => { const a = P([-1.42, 3.62 - i * .52, 0]); k.disc(v, a[0], a[1], 25, t >= J.row && i === 1 ? YL : WH, { k: q, tc: K_ }); const b = P([-.95 + i * .6, 4.08, 0]); k.disc(v, b[0], b[1], 25, t >= J.col && i === 3 ? YL : WH, { k: q, tc: K_ }); });
      const box = (x0, y0, x1, y1, c, e) => { const a = P([x0, y0, .25]), b = P([x1, y1, .25]); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], c, 11, { close: 1, a: e }); };
      if (past('9@grid') && !past('9@One')) box(-1.22, 3.87, 1.72, 1.29, 'g', on('9@grid', .3));
      if (t >= J.row) { box(-1.22, 3.34, 1.72, 2.86, 'r', cl((t - J.row) / .3)); const p = P([-2.05, 3.55, .4]); k.tag('red: round 2', [Math.max(160, p[0]), p[1] - 6], 'r', { k: cl((t - J.row) / .3), z: 40 }); }
      if (t >= J.col) { box(.6, 3.87, 1.1, 1.29, 'b', cl((t - J.col) / .3)); const p = P([2.3, 2.75, .4]); k.tag('red: round 4', [Math.min(920, p[0]), p[1]], 'b', { k: cl((t - J.col) / .3), z: 40 }); }
    }
    // ---- the blocks
    if (t >= J.cubes) {
      s.CU.forEach(o => { if (!o.visible || o.scale.x < .5) return; const h = .3 * o.scale.x, c = o.position; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const p = P([c.x + (i - 2) * h * .36, c.y + (j - 2) * h * .36, c.z + h * 1.02]), r = Math.max(2, p[3] * h * .11); g.fillStyle = WH; g.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); g.fillStyle = '#e8483c'; g.fillRect(p[0] - r, p[1] - r * .3, r * 2, r * .7); } });
      const top = P([0, 4.25, 0])[1];
      if (past('10@125') && !past('10@625')) { k.tag('3 people: 125', [540, top - 6], 'w', { k: on('10@125', .3), z: 66 }); }
      if (t >= J.c625 + .2 && t < J.c3125) k.tag('4 people: 625', [540, top - 6], 'w', { k: cl((t - J.c625 - .2) / .3), z: 66 });
      if (past("10@That's") && t < J.c3125) { const y = P([0, 2.5, 0])[1]; k.tag('625 is under 1,000', [540, y], 'r', { k: on("10@That's", .3), z: 68 }); k.cross(540, y + 130, 70, 'r', on('10@1,000', .4), 24); }
      if (t >= J.c3125 + .2) { k.tag('5 people: 3,125', [540, top - 6], 'n', { k: cl((t - J.c3125 - .2) / .3), z: 70 }); if (past("11@plenty")) k.tick(960, top + 100, 46, 'n', on('11@plenty', .4), 22); }
    }
  },
});

// ------------------------------------------------------------------ 17 · twenty people on a round rug, seen from above. Number 1 is grandpa, at the top
const CY = 1.55, RR = 1.34, ang = i => PI / 2 - i * TAU / 20, ring_ = (i, r = RR) => [r * cos(ang(i)), CY + r * sin(ang(i)), 0], ZZ = [0]; for (let i = 1; i < 10; i++) ZZ.push(i, 20 - i); ZZ.push(10);
const PCOL = ['#ef3329', '#1f6fe0', '#1f9e3c', '#c065e8', '#ff8a1f', '#0fa8a0', '#e0409a', '#7a4c2a', '#4b4bd8', '#15121a'];
F.QQ17 = lesson({
  skin, n: 15, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.10, .55, .52], bgb: [.28, .76, .66] }, post: comic, music: 'waltz*.55', cy: [810, 935, 580], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@20', '', '20 people', 'b'], ['3@2', '', 'every pair side by side', 'g'], ['3@photo', '', 'in some photo', 'n']],
  work: [['6@190', 'pairs: 20 × 19 ÷ 2 = {b|190}'], ['7@19', 'one photo: {b|19} pairs'], ['7@10', 'at least {g|10} photos'], ['12@10', 'zigzag and turn: 10 is enough']], answer: ['13@10', '10 photos'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, 30, .2, '#1f9a8c', 0, -12, -1), ...N(12, i => B(.05, 30, .03, '#2bb3a2', -7.7 + i * 1.4, -12, -.88)));
    const rug = G(C(2.05, 2.05, .05, '#e0556a!', 0, 0, 0, 48), C(1.88, 1.88, .07, '#fff1d8!', 0, 0, 0, 48)).rx(PI / 2).at(0, CY, -.75); s.add(rug);
    const PP = N(20, i => { const gp = i === 0; const p = person({ sk: gp ? SKIN[3] : SKIN[(i * 3 + 1) % 5], hair: gp ? '#e9e9f2' : HAIR[(i * 7 + 2) % 5], shirt: gp ? '#7a4c2a' : SHIRT[(i * 5 + 3) % 8], bust: true, long: !gp && i % 3 === 2, glasses: gp, grin: gp }); const o = G(p.g); p.g.position.y = -p.hy; o.scale.setScalar(.6); s.add(o); p.o = o; return p; });
    const J = s.J = { in: w(2, '20', -.3), pair: w(3, '2', -.2), circ: w(9, 'round', -.4), zig: w(9, 'zigzag', -.1), turn: w(11, 'turn', -.1), more: w(12, 'turning', -.1), gst: s.u[s.u.length - 2].s - .55 };
    const grid = i => [((i % 10) - 4.5) * .53, CY + (i < 10 ? .42 : -.42), 0];
    s.where = (i, t) => { let a = grid(i); if (t > J.pair && t < s.u[3].s) { const u = eio((t - J.pair) / .5) * (1 - eio((t - s.u[3].s + .5) / .4)); const tg = i === 3 ? [-.27, CY - 1.3, 0] : i === 16 ? [.27, CY - 1.3, 0] : null; if (tg) a = a.map((v, j) => lerp(v, tg[j], u)); }
      const u = eio((t - J.circ - i * .03) / .8), b = ring_(i); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), 0]; };
    intro(s, sign_('MORGAN STANLEY', 'Everybody next to everybody #17'), 0, 4.2, 2.6);
    const g1 = ring_(0);
    orbit(s, [[{ t: 0 }, { at: [0, 4.2, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, CY, 188, 0), 1.7], [{ t: J.circ }, cam(0, CY - .06, 172, 0), 1], [{ t: J.gst }, cam(g1[0], g1[1] - .08, 500, 0), 1.1]], 0);
    s.J.shots = N(10, r => r === 0 ? J.zig : r === 1 ? J.turn : J.more + (r - 2) * Math.max(.22, (s.wt(12, '10') - J.more) / 8));
    s.sfx.push({ n: 'click', t: J.pair + .55, g: .7 }, { n: 'swoop', t: J.circ, g: .5 }, { n: 'slide', t: J.zig, g: .5 }, ...J.shots.slice(1).map(t => ({ n: 'swish', t, g: .35 })));
    return t => {
      PP.forEach((p, i) => { const [x, y, z] = s.where(i, t); p.o.position.set(x, y, z); const q = t < J.in - .1 ? 1 : back(cl((t - J.in - i * .035) / .35)); p.o.scale.setScalar(lerp(.62, .55, eio((t - J.circ) / .8)) * Math.max(.001, q)); p.open(true); p.lit(!(t > J.pair && t < s.u[3].s && i !== 3 && i !== 16) && !(t >= J.gst + .3 && i)); if (!i) p.talk(mouth(s, 'u', t)); });
      rug.visible = true;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; const near = 1 - cl((t - J.gst) / .25);
    const hd = i => P(s.where(i, t));
    const chest = (i, a = 1) => { const [x, y] = s.where(i, t), p = P([x, y - .25, .3]); k.disc(String(i + 1), p[0], p[1], 24, WH, { tc: K_, a: a * near, k: cl((t - J.in - i * .035) / .25) }); };
    if (near <= 0) return;
    const inr = i => P(ring_(i, RR * .77));
    const zig = (r, q, c, wd = 8, a = 1) => { if (q <= 0 || a <= 0) return; const pts = ZZ.map(v => inr((v + r) % 20)), n = 19 * cl(q), m = Math.floor(n), f = n - m, Q = pts.slice(0, m + 1); if (f && pts[m + 1]) Q.push([lerp(pts[m][0], pts[m + 1][0], f), lerp(pts[m][1], pts[m + 1][1], f)]); k.pts(Q, c, wd, { a: a * near, casing: wd > 6 ? WH : null }); };
    // ---- the zigzag, then the zigzag turned
    const sh = J.shots; let done = 0; sh.forEach(t0 => { if (t >= t0) done++; });
    if (past('9@zigzag') && t < J.turn) { zig(0, cl((t - J.zig) / Math.max(1.5, at('9@and') - J.zig + .5)), PCOL[0], 11); }
    else if (t >= J.turn && t < J.more) { const u = eio((t - J.turn) / .7); zig(0, 1, '#a9a7b8', 6, .8); const c = ring_(0, 1); const rot = -u * TAU / 20; const O = P([0, CY, 0]); k.pts(ZZ.map(v => { const p = P(ring_(v, RR * .77)); const dx = p[0] - O[0], dy = p[1] - O[1]; return [O[0] + dx * cos(-rot) - dy * sin(-rot), O[1] + dx * sin(-rot) + dy * cos(-rot)]; }), PCOL[1], 11, { casing: WH, a: near }); }
    else if (t >= J.more) { for (let r = 0; r < 10; r++) if (t >= sh[r]) { const newest = r === done - 1 && t < sh[9] + .5; zig(r, r < 2 ? 1 : cl((t - sh[r]) / .22), PCOL[r], newest ? 9 : 5); } }
    for (let i = 0; i < 20; i++) chest(i);
    // two of them stand together for a photo
    if (past('3@next') && !past(4)) { const a = P([-.66, CY - .75, 0]), b = P([.66, CY - 1.7, 0]); k.pts([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], 'w', 12, { close: 1, a: on('3@next', .2) }); const q = t - at('3@photo'); if (q > 0 && q < .25) { g.save(); g.globalAlpha = .7 * (1 - q / .25); g.fillStyle = WH; g.fillRect(0, 0, 1080, 1920); g.restore(); } }
    // ---- how many pairs
    if (past(6) && !past(7)) { const a = hd(0); if (past('6@19')) for (let j = 1; j < 20; j++) { const b = hd(j), e = eo(cl((t - at('6@19') - j * .035) / .3)); k.seg(a[0], a[1], lerp(a[0], b[0], e), lerp(a[1], b[1], e), 'g', 5, { a: past('6@20') ? .4 : 1 }); } chest(0);
      const y = P([0, CY - 1.25, 0])[1]; if (past('6@19') && !past('6@20')) k.tag('1 person: 19 others', [540, y], 'w', { k: on('6@19', .3), z: 60 }); if (past('6@20') && !past('6@halve')) k.tag('20 × 19 = 380', [540, y], 'w', { k: on('6@times', .3), z: 66 }); if (past('6@halve')) k.tag(past('6@190') ? '190 pairs' : '380 ÷ 2 (each counted twice)', [540, y], 'g', { k: on('6@halve', .3), z: past('6@190') ? 80 : 54 }); }
    // ---- one photo: nineteen neighbours
    if (past(7) && !past(8)) { const n = Math.floor(19 * cl((t - at('7@photo')) / Math.max(.8, at('7@next') - at('7@photo') + .4))); let c = 0; for (let j = 0; j < 19; j++) { if (j % 10 === 9 && j !== 9) continue; if (j === 9) continue; const a = hd(j), b = hd(j + 1); if (c < n) k.seg(a[0] + 22, a[1], b[0] - 22, b[1], 'g', 16); c++; } if (n > 18) { const a = hd(9), b = hd(10); k.pts([[a[0] + 30, a[1]], [a[0] + 52, a[1] + 75], [b[0] - 52, b[1] - 75], [b[0] - 30, b[1]]], 'g', 10); }
      const y = P([0, CY - 1.25, 0])[1]; if (!past('7@So')) k.tag(n + ' pairs', [540, y], 'g', { k: on('7@photo', .3), z: 74 }); else k.tag('190 ÷ 19 = 10', [540, y], 'w', { k: on('7@So', .3), z: 74 }); }
    if (past('8@10') && !past(9)) bam(g, 'ONLY 10?', 540, P([0, CY - 1.25, 0])[1], 120, YL, { k: back(on('8@10', .3)) });
    // ---- the first photo: the zigzag read in order
    const strip = (r, a) => { const q = a; if (q <= 0) return; const y = 908; g.save(); g.globalAlpha *= near; g.fillStyle = K_; g.fillRect(36, y - 34, 1008, 68); g.fillStyle = WH; g.fillRect(42, y - 28, 996, 56); g.restore(); ZZ.forEach((v, i) => k.disc(String((v + r) % 20 + 1), 70 + i * 49.5, y, 23, PCOL[r], { tc: WH, k: cl((q * 20 - i) / 2), a: near })); };
    if (past('10@first') && t < J.turn) strip(0, on('10@first', .6));
    if (t >= J.turn && t < J.more) { strip(1, cl((t - J.turn - .5) / .6)); k.tag('photo 2', [140, 400], 'b', { k: on('11@2', .3), z: 60 }); }
    if (past('10@different') && t < J.turn) { const n = Math.min(19, 1 + Math.floor((t - at('10@Every')) * 14)); k.tag('19 new pairs', [150, 400], 'r', { k: on('10@different', .3), z: 56 }); }
    // ---- ten photos, every pair once
    if (t >= J.more && t < J.gst) { const n = Math.max(2, done); const p = P([0, CY, 0]); k.tag(`${n} photos`, [142, 400], 'w', { k: 1, z: 58, a: near }); k.tag(`${n * 19} pairs`, [938, 400], 'b', { k: 1, z: 58, a: near }); if (past('12@exactly')) k.tag('every pair, once', [540, 912], 'n', { k: on('12@exactly', .3), z: 62, a: near }); }
  },
});
export default F;
