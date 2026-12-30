// Comic book, batch b4: five magic cards at a kids' party, and two jars of marbles on a fair stall. Runs on core/lesson.mjs with the comic filter
import { G, B, R, C, S, T, poly, texq, rod, setRod, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade } from '../../core/base2.mjs'; import { lesson, orbit, intro, plate, mouth } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { comic } from '../../core/filters.mjs'; import { rays, bam } from '../styles/comic.mjs'; import { small } from '../../core/flat.mjs';
const K_ = '#15121a', WH = '#ffffff', GN = '#1f9e3c', RD = '#ef3329', YL = '#ffd92e', BL = '#1f6fe0'; const LOOK = { sun: [-.45, 1, .8], key: [1.3, 1.26, 1.14], sky: [.62, .64, .72], ground: [.44, .42, .46], bloom: 0, vig: 0, ao: .4, aor: .25, sat: 1.1 };
const FIN = { ...SK.comic.fin, back: (g, a) => { g.save(); g.globalAlpha = a; g.drawImage(rays('fin', '#ffd92e', '#ffe56a', 600, 860), -60, -60); g.restore(); } };
const skin = { ...SK.comic, fin: FIN, head: (g, s, y) => { SK.comic.panel(g, 168, y - 40, 744, 78, 'label', K_); small(g, s, 540, y, 42, K_, { font: 'Bang', z: 42, up: 1, max: 690 }); } };
const F = {};
const sign_ = (firm, title) => plate(firm, title, 2.8, 1.5, { bg: WH, c: K_, c2: K_, frame: K_, res: 640, fz: .1, lw: .74, ly: .4 });
const cam = (x, y, p, el = 3, az = 0, z = 0) => ({ at: [x, y, z], el, az, h: 1920 / p });
// a speech or thought balloon with one or more lines; the tail points at (tx, ty)
const MX_ = x => process.env.VARY === 'mirror' ? 1080 - x : x;   // screen places beside somebody in the scene swap sides in the mirrored version (kit/vary.py)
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
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };

// ------------------------------------------------------------------ 507 · five number cards laid out like a page, the magician in the sixth place
const CF = [1, 2, 4, 8, 16], CC = ['#ef3329', '#1f6fe0', '#1f9e3c', '#ff8a1f', '#c065e8'], CN = CF.map(f => N(31, i => i + 1).filter(n => n & f));
const YC = 3, CW = 1.84, CH = 1.75, SLOT = [[-1.95, YC + .93], [0, YC + .93], [1.95, YC + .93], [-1.95, YC - .93], [0, YC - .93]], MX = 1.95, MY = YC - 1.83;
const cellAt = j => [(j % 4 - 1.5) * .43, .42 - Math.floor(j / 4) * .355];
const tophat = hy => G(C(.46, .46, .06, K_, 0, hy + .3, 0, 22), C(.27, .3, .42, K_, 0, hy + .35, 0, 22), C(.305, .305, .1, RD, 0, hy + .37, 0, 22));
const partyhat = (hy, c) => G(C(0, .25, .52, c, 0, hy + .28, 0, 20), S(.08, WH, 0, hy + .82, 0, 1));
F.QQ507 = teased({
  skin, n: 13, ask: 5, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'stage', look: { ...LOOK, bgt: [.34, .10, .48], bgb: [.55, .18, .62] }, post: comic, music: 'quirky*.55', cy: [830, 830, 622], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@5', '', '5 cards', 'b'], ['2@31', '', '1 to 31', 'g'], ['3@first', 'first:', '1 2 4 8 16', 'r']],
  work: [['7@adding', 'adding 1 2 4 8 16 makes 1 to 31'], ['8@13', '13 = 8 + 4 + 1'], ['9@adds', 'your cards: add the first numbers'], ["10@That's", '8 + 4 + 1 = {r|13}']], answer: ['11@adds', 'add the first numbers'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a velvet curtain and the boards of a little stage
    s.add(B(30, 30, .2, '#6c2590', 0, -10, -1.6), ...N(17, i => C(.2, .2, 22, '#7d30a4', -6.4 + i * .8, -7, -1.42, 8)), B(30, .4, 3, '#c98a55', 0, -.75, -.4), B(30, 8, .3, '#8a3b2a', 0, -8.75, .9));
    const cards = N(5, i => { const top = c => R(CW - .06, .25, .02, c, 0, .6, .07, .04), a = G(R(CW, CH, .1, '#fffdf2', 0, -CH / 2, 0, .1), top(CC[i])), b = G(R(CW, CH, .1, '#a99dc4', 0, -CH / 2, 0, .1), top(fade(CC[i], .6, '#7a5a98'))); const g = G(a, b); s.add(g); return { g, a, b }; });
    const mag = person({ sk: SKIN[1], hair: HAIR[3], shirt: '#2c2a55', bust: true, mo: false }); mag.g.add(tophat(mag.hy), ...[-1, 1].map(q => poly([[0, 0], [q * .17, .09], [q * .17, -.09]], .04, RD).at(0, .3, .2))); s.add(mag.g);
    const wand = G(rod([0, 0, 0], [.32, .55, 0], .035, K_), rod([.27, .47, 0], [.34, .59, 0], .045, WH), S(.11, SKIN[1], 0, 0, 0, 1)).at(.46, .24, .2); mag.g.add(wand);
    const kid = person({ sk: SKIN[0], hair: HAIR[4], shirt: '#ffd92e', bust: true, grin: true }); kid.g.add(partyhat(kid.hy, RD)); s.add(kid.g);
    const kid2 = person({ sk: SKIN[2], hair: HAIR[3], shirt: '#37b6ff', bust: true, long: true, grin: true }); kid2.g.add(partyhat(kid2.hy, '#3ccf4e')); s.add(kid2.g);
    // the party, out of sight until the joke
    const bunting = G(B(6, .03, .02, WH, 0, 0, 0), ...N(13, i => poly([[-.18, 0], [.18, 0], [0, -.36]], .03, ['#ffd92e', '#ef3329', '#37b6ff', '#3ccf4e'][i % 4]).at(-2.7 + i * .45, 0, 0))).at(0, 3.62, -.7);
    const balloons = G(...[[-1.35, 3.05, '#ef3329'], [-.95, 3.3, '#ffd92e'], [1.02, 3.3, '#37b6ff'], [1.4, 3.0, '#3ccf4e']].map(([x, y, c]) => G(S(.24, c, 0, 0, 0, 2).sc(1, 1.2, 1), rod([0, -.28, 0], [0, -1.1, 0], .012, WH)).at(x, y, -.75))); s.add(bunting, balloons);
    const J = s.J = { in: w(2, '5', -.25), num: w(2, 'some', -.15), first: ['1#1', '2', '4', '8', '16'].map(q => w(3, q, -.08)), pick: w(4, 'pick', -.2), which: w(4, 'which', -.1), tells: w(4, 'straight', -.1),
      l5: s.u[4].s - .1, run: w(7, 'adding', -.1), one: w(7, 'only', -.1), l8: s.u[7].s - .1, p8: w(8, '8', -.1), p4: w(8, '4', -.1), p1: w(8, '1#2', -.1), on: w(8, 'So', -.1), three: w(8, '3', -.1),
      say: w(9, 'say', -.2), adds: w(9, 'adds', -.1), f8: w(10, '8', -.1), f4: w(10, '4', -.1), f1: w(10, '1#1', -.1), tot: w(10, "That's", -.05), ans: w(11, 'adds', -.1), gst: s.u[11].s - .55 };
    intro(s, sign_('HUDSON RIVER TRADING', 'Five magic cards #507'), 0, 3, 2.6);
    orbit(s, [[{ t: 0 }, { at: [0, 3, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, YC, 178, 0), 1.3], [{ t: J.gst }, cam(0, 2.58, 325, 0), .9]], .05);
    s.sfx.push(...N(5, i => ({ n: 'swish', t: J.in + i * .14, g: .3 })), ...J.first.map(t => ({ n: 'pop', t, g: .4 })), { n: 'slide', t: J.pick, g: .4 }, ...[J.f8, J.f4, J.f1].map(t => ({ n: 'swoop', t, g: .4 })), { n: 'horn', t: J.gst + .3, g: .3 });
    // which of the five the running count is using
    const running = s.running = t => t < J.one ? 1 + Math.floor(cl((t - J.run) / Math.max(.5, J.one - J.run)) * 30.99) : 31;
    s.st = (i, t) => { const f = CF[i], has13 = !!(13 & f); let dim = false, hi = 0;
      if (t >= J.first[0] && t < J.pick) { hi = cl((t - J.first[i]) / .25); }
      else if (t >= J.which && t < J.l5) dim = !has13;
      else if (t >= J.run && t < J.l8) { dim = !(running(t) & f); hi = dim ? 0 : 1; }
      else if (t >= J.p8 && t < J.on) { const at_ = f === 8 ? J.p8 : f === 4 ? J.p4 : f === 1 ? J.p1 : 1e9; hi = cl((t - at_) / .25); dim = hi === 0; }
      else if (t >= J.on && t < J.say) dim = !has13;
      else if (t >= J.say && t < J.gst) { dim = !has13; hi = has13 && t >= J.adds ? cl((t - J.adds) / .25) : 0; }
      return { dim, hi }; };
    return t => {
      const out = eio((t - J.gst) / .45);
      cards.forEach((c, i) => { const q = eio((t - J.in - i * .14) / .45), [x, y] = SLOT[i]; const { dim } = s.st(i, t); c.a.visible = !dim; c.b.visible = dim;
        c.g.visible = t >= J.in + i * .14 && out < 1; c.g.scale.setScalar(Math.max(.05, q)); c.g.position.set(lerp(MX, x, q) - (x < .5 ? 1 : -1) * 5 * out, lerp(MY + .5, y, q) + (i < 3 ? 2.5 : -1) * out, i * .01 * (1 - q)); });
      // the magician: big in the sixth place, smaller when the sums need room above, and in the middle for the joke
      const small_ = eio((t - J.run + .4) / .5), sc = lerp(1.15, .86, small_); mag.g.scale.setScalar(lerp(sc, 1.05, out)); mag.g.position.set(lerp(MX, 0, out), lerp(MY + .03, 1.72, out), .15 * out); mag.open(true); mag.talk(mouth(s, 'm', t) * .4);
      wand.rotation.z = .16 * sin(t * 2) * (t >= J.tells && t < J.l5 ? 3 : 1); wand.visible = t < J.gst + .3;
      const up = eo((t - J.pick + .25) / .45), down = eio((t - s.u[5].s) / .45), back_ = eio((t - J.gst - .15) / .55);
      kid.g.visible = (t >= J.pick - .25 && down < 1) || t >= J.gst + .15; if (t < J.gst) { kid.g.position.set(-1.95, lerp(-2.3, -.12, up) - 2.4 * down, .5); kid.g.scale.setScalar(.8); } else { kid.g.position.set(lerp(-3, -1.1, back_), 1.72, .3); kid.g.scale.setScalar(.72); } kid.open(true); kid.talk(0);
      kid2.g.visible = t >= J.gst + .15; kid2.g.position.set(lerp(3, 1.1, back_), 1.72, .3); kid2.g.scale.setScalar(.72); kid2.open(true); kid2.talk(0);
      bunting.visible = balloons.visible = t >= J.gst + .1; balloons.position.y = .06 * sin(t * 1.6) - 1.5 * (1 - back_);
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, J = s.J; const near = 1 - cl((t - J.gst) / .2); if (near <= 0) return;
    const U = Math.abs(P([1, YC, 0])[0] - P([0, YC, 0])[0]);
    const card = i => { const c = SLOT[i]; return [c[0], c[1]]; }, cell = (i, j) => { const [x, y] = card(i), [a, b] = cellAt(j); return P([x + a, y + b, .09]); };
    const txt = (str, x, y, z, c, a = 1) => { g.save(); g.globalAlpha *= a; g.font = `${z}px Bang`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(str, x, y + z * .06); g.restore(); };
    const dot = (x, y, r, c) => { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, TAU); g.fillStyle = c; g.fill(); g.strokeStyle = K_; g.lineWidth = 5; g.stroke(); };
    const thirteen = t >= J.on && t < J.say;
    CF.forEach((f, i) => { const t0 = J.in + i * .14 + .45; if (t < t0) return; const { dim, hi } = s.st(i, t), [x, y] = card(i), a = cl((t - Math.max(t0, J.num)) / .3);
      const h = P([x, y + .725, .09]); const no = t >= J.on + .3 && t < J.say && !(13 & f);
      txt(no ? 'NO 13 HERE' : 'CARD ' + (i + 1), h[0], h[1], (no ? .22 : .17) * U, WH, a * (dim && !no ? .7 : 1));
      const showFirst = t >= J.first[i] && !dim;
      CN[i].forEach((n, j) => { const p = cell(i, j); const is13 = thirteen && n === 13 && !dim, first = j === 0 && showFirst;
        if (first && hi > 0) dot(p[0], p[1], .2 * U * Math.min(1.1, back(hi)), YL);
        if (is13) dot(p[0], p[1], .2 * U * Math.min(1.15, back(on('8@So', .35))), RD);
        const faded = dim ? '#6a5d86' : is13 ? WH : (t >= J.first[0] && t < J.pick && j) || (hi > 0 && j) || thirteen ? '#8d88a0' : K_;
        txt(String(n), p[0], p[1], (is13 || (first && hi > 0) ? .27 : .235) * U, faded, a); });
      // yes and no, on the header's right-hand end
      const yes = (t >= J.which && t < J.l5) || (t >= J.say && t < J.gst);
      const e = P([x + .72, y + .725, .09]); if (yes && 13 & f) { dot(e[0], e[1], .15 * U, WH); k.tick(e[0], e[1], .08 * U, 'n', cl((t - (t < J.l5 ? J.which : J.say)) / .3), 9); }
    });
    const M_ = P([MX, MY, 0]);
    // the two of us: somebody picks, the magician answers
    if (t >= J.pick && t < J.l5) { const p = P([-1.95, -.12, .5]); k.tag('you', [p[0] + MX_(412) - 540, p[1] - 60], 'w', { k: cl((t - J.pick - .15) / .25), z: 46 });
      if (t < J.which) say_(k, ['?'], MX_(390), p[1] - 130, MX_(300), p[1] - 110, cl((t - J.pick - .2) / .3), 80, K_);
      else say_(k, ["IT'S ON THESE 3"], MX_(500), p[1] - 185, MX_(320), p[1] - 110, cl((t - J.which) / .3), 46);
      if (t >= J.tells) say_(k, ['YOUR NUMBER IS ... !'], MX_(730), p[1] - 90, M_[0], M_[1] + 6, cl((t - J.tells) / .3), 42, RD); }
    if (t >= J.l5 && t < s.u[5].s) k.tag('?', [M_[0] + 130, M_[1] - 190], 'r', { k: cl((t - J.l5) / .3), z: 100 });
    // ---- the sums, in a balloon over the magician
    const bx = M_[0] - 8, by = P([MX, YC - .28, 0])[1], tail = [M_[0] - 10, by + 68];
    const sum = n => CF.filter(f => n & f).reverse().join('+');
    const bal = (lines, q, z = 46, c = K_) => say_(k, lines, bx, by, tail[0], tail[1], q, z, c);
    if (t >= J.run && t < J.one) { const n = s.running(t); bal([sum(n), '= ' + n], cl((t - J.run) / .25), 44); }
    if (t >= J.one && t < J.l8) bal(['ONE WAY', 'EACH'], cl((t - J.one) / .25), 46, RD);
    if (past('8@13') && t < J.say) { if (t < J.p8) bal(['13 = ?'], on('8@13', .25), 54); else if (t < J.on) bal(['13 =', t >= J.p1 ? '8+4+1' : t >= J.p4 ? '8+4' : '8'], 1); else bal([t >= J.three ? '13: 3 CARDS' : '13'], 1, t >= J.three ? 40 : 60, RD); }
    if (t >= J.say && t < J.f8) bal(t >= J.adds ? ['ADD THE', 'FIRSTS'] : ['WHICH', 'CARDS?'], cl((t - J.say) / .25), 44);
    if (t >= J.f8 && t < J.gst) {
      const parts = [[J.f8, 3, '8'], [J.f4, 2, '4'], [J.f1, 0, '1']]; const landed = parts.filter(q => t >= q[0] + .45).map(q => q[2]);
      bal(t >= J.tot + .1 ? [landed.join('+'), '= 13'] : [landed.join('+') || '...'], 1, 46, t >= J.tot + .1 ? RD : K_);
      parts.forEach(([t0, i], n) => { const u = (t - t0) / .45; if (u <= 0 || u >= 1) return; const a = cell(i, 0), e = eio(u); const x = lerp(a[0], bx - 40 + n * 40, e), y = lerp(a[1], by, e) - 90 * sin(PI * e); dot(x, y, .22 * U, YL); txt(String(CF[i]), x, y, .28 * U, K_); });
    }
  },
});

// ------------------------------------------------------------------ 518 · a marble stall at a fair. Two jars side by side on the counter; the marbles hop from one to the other
const JX = 1.45, JW = 2.2, TOP = 1, RIM = 3.4, MR = .093;
F.QQ518 = teased({
  skin, n: 14, ask: 4, feats: ['Probability', 'Brainteasers', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.18, .50, .82], bgb: [.55, .80, .95] }, post: comic, music: 'folk*.5', cy: [885, 885, 647], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@50', '', '50 red', 'r'], ['2@50#2', '', '50 blue', 'b'], ['2@2', '', '2 jars', 'g'], ['2@empty', '', 'neither empty', 'n']],
  work: [['6@25', '25 + 25 in each: {r|½} red'], ['8@49', 'jar 1: 1 red. jar 2: 49 + 50'], ['10@49', 'jar 2: {r|49/99}, just under ½'], ['11@half', '½ + ¼, near enough']], answer: ['12@1', '1 red alone: 75%'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // grass, the stall's posts and striped roof, and the counter
    s.add(B(30, 6, .3, '#57b947', 0, -4.6, -4), ...[-1, 1].map(q => B(.22, 8, .22, '#8a5a34', q * 2.95, -1, -.9)), ...N(12, i => B(.6, 1.3, .2, i % 2 ? WH : RD, -3.3 + i * .6, 5.55, -.8)), ...N(12, i => S(.3, i % 2 ? WH : RD, -3.3 + i * .6, 5.55, -.8, 1).sc(1, 1, .3)));
    s.add(B(12, .16, 1.5, '#e0a864', 0, TOP - .16, -.1), B(12, 9, 1.2, '#a8673a', 0, TOP - 9.16, -.2), ...N(11, i => B(.05, 9, .03, '#7a4626', -5 + i, TOP - 9.16, .42)));
    // somebody who picks, blindfolded, behind the counter
    const man = person({ sk: SKIN[1], hair: HAIR[1], shirt: '#3ccf4e', grin: true }); man.g.add(B(.74, .17, .06, K_, 0, man.hy - .05, .4)); s.add(man.g);
    const arm = rod([0, 0, 0], [0, 1, 0], .085, '#3ccf4e'), hand = S(.15, SKIN[1], 0, 0, 0, 1); s.add(arm, hand);
    const J = s.J = { in: w(2, '50', -.3), blue: w(2, '50#2', -.2), jars: w(2, '2', -.2), how: w(2, 'however', -.1), every: w(2, 'Every', -.1), empty: w(2, 'empty', -.5), l3: s.u[2].s - .1, picks: w(3, 'picks', -.1), pulls: w(3, 'pulls', -.1), l4: s.u[3].s - .1,
      even: w(6, '25', -.3), fifty: w(6, "it's", -.1), which: w(6, 'whichever', -.1), one: w(7, 'one', -.1), sure: w(7, 'sure', -.1), put: w(7, 'put', -.1), rest: w(8, 'Put', -.1), r49: w(8, '49', -.1), b50: w(8, '50', -.1),
      half: w(9, 'Half', -.1), cert: w(9, 'certain', -.4), other: w(10, 'other', -.1), of: w(10, '49', -.1), under: w(10, 'under', -.1), sum: w(11, 'half', -.1), quart: w(11, 'quarter', -.1), near: w(11, 'near', -.1), ans: w(12, '1', -.1), pc: w(12, '75', -.1), gst: s.u[12].s - .55 };
    // where the marbles are: 0..49 red, 50..99 blue. Each key: [time, jar 1, jar 2, waiting above jar 1]
    const R_ = N(50, i => i), Bl = N(50, i => 50 + i), all = [...R_, ...Bl];
    const r = rng('jars518'), mix = [...all].map(i => [r(), i]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
    const split = n => [mix.slice(0, n).sort((a, b) => (a > 49) - (b > 49)), mix.slice(n).sort((a, b) => (a > 49) - (b > 49))];
    const KEYS = [[-9, R_, Bl, []], [J.how, ...split(62), []], [J.every, ...split(38), []], [J.empty, [], all, []], [J.l3, ...split(46), []],
      [J.even, [...R_.slice(0, 25), ...Bl.slice(0, 25)], [...R_.slice(25), ...Bl.slice(25)], []],
      [J.one, [0], [...R_.slice(25), ...Bl.slice(25)], [...R_.slice(1, 25), ...Bl.slice(0, 25)]],
      [J.rest, [0], [...R_.slice(1), ...Bl], []]];
    const where = KEYS.map(([, a, b, h]) => { const m = [];
      [a, b].forEach((list, j) => list.forEach((id, k) => { const row = Math.floor(k / 10), cnt = Math.min(10, list.length - row * 10); m[id] = [(j ? JX : -JX) + (k % 10 - (cnt - 1) / 2) * .192, TOP + .12 + row * .188, j]; }));
      h.forEach((id, k) => m[id] = [-JX + (k % 17 - 8) * .17, 3.66 + Math.floor(k / 17) * .17, 2]); return m; });
    s.at_ = (id, t) => { let i = 0; while (i + 1 < KEYS.length && t >= KEYS[i + 1][0] + (id * 7 % 25) * .012) i++; const b = where[i][id]; if (!i) return b; const a = where[i - 1][id], u = eio((t - KEYS[i][0] - (id * 7 % 25) * .012) / .6); const hop = a[2] !== b[2] && a[2] < 2 && b[2] < 2 ? 2.3 * sin(PI * u) * (1 - .25 * (id % 5) / 5) : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + hop, b[2]]; };
    // the marble that's pulled out: a blue one in line 3, the lonely red one in line 9
    const got = KEYS[4][2].find(i => i > 49); s.got = got;
    const home = id => s.at_(id, J.pulls);
    s.handAt = t => { const rest = [.55, 1.9]; const path = [[J.picks, rest], [J.pulls, [JX - .2, 3.75]], [J.pulls + .45, home(got)], [J.pulls + .7, home(got)], [J.pulls + 1.3, [.95, 3.95]], [J.l4 - .5, [.95, 3.95]], [J.l4 - .1, home(got)], [J.l4 + .2, rest]];
      let p = rest; for (let i = 1; i < path.length; i++) if (t >= path[i - 1][0]) { const u = eio((t - path[i - 1][0]) / Math.max(.1, path[i][0] - path[i - 1][0])); p = [lerp(path[i - 1][1][0], path[i][1][0], u), lerp(path[i - 1][1][1], path[i][1][1], u)]; } return p; };
    s.held = t => t >= J.pulls + .7 && t < J.l4 - .1;
    const bn = sign_('GOLDMAN SACHS', 'Two jars of marbles #518'); const k0 = intro(s, bn, 0, 3, 2.6); s.bn = bn;
    orbit(s, [[{ t: 0 }, { at: [0, 3, 2.6], h: 5.84 }, 0], [{ t: .95 }, cam(0, 2.4, 178, 0), 1.3], [{ t: s.u[5].s - .82 }, cam(0, 2.4, 165, 0), .8], [{ t: J.gst }, cam(-JX, 1.4, 440, 0), 1]], 0);
    s.sfx.push({ n: 'click', t: J.how, g: .6 }, { n: 'click', t: J.every, g: .6 }, { n: 'wrong', t: J.empty + .5, g: .4 }, { n: 'swish', t: J.pulls, g: .4 }, { n: 'click', t: J.even, g: .6 }, { n: 'whoosh', t: J.one, g: .4 }, { n: 'slide', t: J.rest, g: .6 }, { n: 'pop', t: J.cert, g: .6 }, { n: 'pop', t: J.sum, g: .5 }, { n: 'pop', t: J.quart, g: .5 }, { n: 'ding', t: J.gst + .4, g: .3 });
    return t => {
      // the picker stands up to pick, and ducks under the counter while the sums are done
      const duck = eio((t - J.l4 - .2) / .6); man.g.position.set(0, lerp(2.62, -1.2, duck), -.55); man.open(true); man.talk(0); man.g.visible = duck < 1;
      const [hx, hy] = s.handAt(t), on = t >= J.picks && t < J.l4 + .2; arm.visible = hand.visible = on; if (on) { setRod(arm, [.3, 3.15, -.35], [hx, hy, 0]); hand.position.set(hx, hy, 0); }
    };
  },
  draw(k) {
    const { g, t, s, on, past, P } = k, J = s.J;
    const o = P([0, TOP, 0]), U = Math.abs(P([1, TOP, 0])[0] - o[0]), X_ = (x, y) => P([x, y, 0]);
    const zoom = eio((t - J.gst) / 1), away = cl((t - J.gst) / .3);
    g.save(); if (t < 2.7) { const sb = P([0, 3 + 7 * ei((t - 1.5) / 1.1) - .76, 2.6])[1]; g.beginPath(); g.rect(0, Math.max(0, sb), 1080, 1920); g.clip(); }
    // which jar the words are about: 1 lit, 0 washed out
    let lit = [1, 1];
    if (t >= J.picks && t < J.pulls) { const n = t > J.pulls - .4 ? 1 : Math.floor((t - J.picks) * 4) % 2; lit = [n ? 0 : 1, n]; }
    else if (t >= J.pulls && t < J.l4) lit = [0, 1];
    else if (t >= J.which && t < s.u[6].s) { const n = Math.floor((t - J.which) * 2.5) % 2; lit = [n ? 0 : 1, n]; }
    else if (t >= J.one && t < J.rest) lit = [1, 0];
    else if (t >= J.rest && t < J.half) lit = [0, 1];
    else if (t >= J.half && t < J.other) lit = [1, 0];
    else if (t >= J.other && t < J.sum) lit = [0, 1];
    else if (t >= J.sum && t < J.near) lit = t < J.quart ? [1, 0] : [0, 1];
    else if (t >= J.gst) lit = [1, 0];
    const qj = back(cl((t - J.jars) / .45)) || 0;
    const jar = (j, front) => { const cx = (j ? 1 : -1) * JX, drop = (1 - cl(qj)) * 3.5, a = X_(cx - JW / 2, RIM + drop), b = X_(cx + JW / 2, TOP + drop); if (t < J.jars) return; if (a[0] > b[0]) [a[0], b[0]] = [b[0], a[0]]; const W_ = b[0] - a[0], H = b[1] - a[1];
      g.save(); g.lineJoin = 'round';
      if (!front) { g.beginPath(); g.roundRect(a[0], a[1], W_, H, [.1 * U, .1 * U, .32 * U, .32 * U]); g.fillStyle = lit[j] ? 'rgba(230,248,255,.82)' : 'rgba(150,175,215,.72)'; g.fill(); }
      else { g.beginPath(); g.roundRect(a[0], a[1], W_, H, [.1 * U, .1 * U, .32 * U, .32 * U]); g.strokeStyle = K_; g.lineWidth = 9; g.stroke(); g.beginPath(); g.roundRect(a[0] - .1 * U, a[1] - .14 * U, W_ + .2 * U, .18 * U, .07 * U); g.fillStyle = lit[j] ? YL : '#8d93b8'; g.fill(); g.stroke(); g.strokeStyle = WH; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0] + .14 * U, a[1] + .28 * U); g.lineTo(a[0] + .14 * U, a[1] + H * .5); g.stroke(); }
      g.restore(); };
    jar(0, false); jar(1, false);
    const lone = t >= J.one + .9;
    const marble = (x, y, r_, red, dim) => { g.beginPath(); g.arc(x, y, Math.max(.1, r_), 0, TAU); g.fillStyle = red ? (dim ? '#b98a9c' : RD) : (dim ? '#8b9cc4' : BL); g.fill(); g.strokeStyle = K_; g.lineWidth = Math.min(8, r_ * .2); g.stroke(); g.beginPath(); g.arc(x - r_ * .33, y - r_ * .36, r_ * .2, 0, TAU); g.fillStyle = dim ? '#d5d9ee' : WH; g.fill(); };
    for (let id = 0; id < 100; id++) {
      const t0 = id < 50 ? J.in : J.blue; if (t < t0 + (id % 50) * .008) continue;
      if (id === 0 && lone) continue; if (id === s.got && s.held(t)) continue;
      const [x, y, j] = s.at_(id, t), p = X_(x, y); marble(p[0], p[1], MR * U, id < 50, j < 2 && !lit[j] && qj > 0);
    }
    if (s.held(t)) { const [x, y] = s.handAt(t), p = X_(x, y - .2); marble(p[0], p[1], MR * U * 1.8, false, false); }
    // the lonely one: bigger, so it can be told apart, and it gets a face for the joke
    if (lone) { const u = eio((t - J.one - .9) / .4), [x0, y0] = s.at_(0, t), rr = lerp(lerp(MR, .2, u), .3, zoom); const up = t >= J.cert && t < J.other ? sin(PI * cl((t - J.cert) / (J.other - J.cert))) : 0;
      const p = X_(x0, lerp(y0, TOP + rr + .03, u) + 1.2 * eio(up * 2.2)), R2 = rr * U; marble(p[0], p[1], R2, true, !lit[0]);
      const f = cl((t - J.gst - .2) / .4); if (f > 0) { g.save(); g.translate(p[0], p[1]); g.globalAlpha = f; g.lineCap = 'round';
        for (const v of [-1, 1]) { g.beginPath(); g.ellipse(v * R2 * .34, -R2 * .12, R2 * .22, R2 * .27, 0, 0, TAU); g.fillStyle = WH; g.fill(); g.strokeStyle = K_; g.lineWidth = 6; g.stroke(); g.beginPath(); g.arc(v * R2 * .31, -R2 * .06, R2 * .11, 0, TAU); g.fillStyle = K_; g.fill(); g.beginPath(); g.moveTo(v * R2 * .58, -R2 * .42); g.lineTo(v * R2 * .16, -R2 * .58); g.lineWidth = 10; g.stroke(); }
        const m = mouth(s, 'j', t); g.beginPath(); if (m > .06) { g.ellipse(0, R2 * .46, R2 * .24, R2 * (.07 + m * .24), 0, 0, TAU); g.fillStyle = K_; g.fill(); } else { g.arc(0, R2 * .66, R2 * .25, 1.2 * PI, 1.8 * PI); g.lineWidth = 9; g.strokeStyle = K_; g.stroke(); } g.restore(); }
    }
    jar(0, true); jar(1, true);
    g.restore();
    if (away >= 1) return; const near = 1 - away;
    const tag = (str, x, y, c, t0, z = 46) => { const p = X_(x, y); k.tag(str, [p[0], p[1]], c, { k: cl((t - t0) / .25), z, a: near }); };
    const ly = TOP - .23;
    // names of the jars, and what's in them, along the counter
    const label = (j, str, c, t0) => tag(str, j ? JX : -JX, ly, c, t0);
    if (t >= J.jars) [0, 1].forEach(j => {
      const names = 'JAR ' + (j + 1);
      if (t >= J.even && t < J.one) label(j, '25 red, 25 blue', 'w', J.even + .5);
      else if (t >= J.rest) { if (!j) label(0, '1 red', 'r', J.rest); else if (t >= J.r49) label(1, t >= J.b50 ? '49 red, 50 blue' : '49 red', 'w', J.r49); }
      else if (t >= J.put && !j) label(0, '1 red', 'r', J.put + .5);
      else label(j, names, 'w', J.jars);
    });
    if (t >= J.empty + .5 && t < J.l3) { const p = X_(-JX, 2.2); k.cross(p[0], p[1], 90, 'r', cl((t - J.empty - .5) / .35), 24); tag('NOT ALLOWED', -JX, 3.8, 'r', J.empty + .6, 52); }
    if (t >= J.picks && t < J.pulls) tag('PICK A JAR', 0, 4.35, 'w', J.picks, 52);
    if (t >= J.fifty && t < J.one) [-JX, JX].forEach(x => tag('½ red', x, RIM + .42, 'r', J.fifty, 60));
    if (t >= J.sure && t < J.rest) tag('red, for sure', -JX, 2.15, 'n', J.sure, 54);
    // the chance bar: the whole bar is every go, half for each jar; the red part is the goes that give red
    if (t >= J.half) {
      const y = P([0, RIM, 0])[1] - 82, x0 = 100, W_ = 880, h = 72, q = cl((t - J.half) / .35);
      g.save(); g.globalAlpha = q * near; g.lineJoin = 'round';
      g.fillStyle = WH; g.fillRect(x0, y - h / 2, W_, h);
      const f1 = eo((t - J.cert) / .4), f2 = eo((t - J.of) / .6);
      g.fillStyle = RD; g.fillRect(x0, y - h / 2, W_ / 2 * f1, h); g.fillRect(x0 + W_ / 2, y - h / 2, W_ / 2 * .495 * f2, h);
      g.fillStyle = BL; g.fillRect(x0 + W_ / 2 + W_ / 2 * .495, y - h / 2, W_ / 2 * .505 * f2, h);
      g.strokeStyle = K_; g.lineWidth = 9; g.strokeRect(x0, y - h / 2, W_, h); if (t < J.ans) { g.beginPath(); g.moveTo(x0 + W_ / 2, y - h / 2 - 8); g.lineTo(x0 + W_ / 2, y + h / 2 + 8); g.stroke(); }
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '54px Bang';
      const word = (str, x, c) => { g.lineWidth = 10; g.strokeStyle = K_; g.strokeText(str, x, y + 4); g.fillStyle = c; g.fillText(str, x, y + 4); };
      const a = x0 + W_ / 4, b = x0 + W_ * 3 / 4;
      if (t < J.ans) { word(t >= J.sum ? '½' : t >= J.cert ? 'JAR 1: all red' : 'JAR 1: ½', a, WH); if (t >= J.other) word(t >= J.quart ? '+ ¼' : t >= J.under ? 'just under half' : t >= J.of ? '49 out of 99' : 'JAR 2: ½', b, WH); }
      else word(t >= J.pc ? 'RED: ABOUT 75%' : 'RED', x0 + W_ * .37, WH);
      g.restore();
      // the jar that's been picked
      if (t >= J.half && t < J.sum) { const j = t >= J.other ? 1 : 0, ax = X_((j ? 1 : -1) * JX + (j ? 0 : .6), RIM)[0]; k.arrow(ax, y + h / 2 + 6, ax, y + h / 2 + 32, YL, 14, { h: 22, a: near }); }
    }
  },
});

export default F;
// VARY only moves labels here, not the scene, so the mirrored version is drawn together with the others (kit/vary.py own_mirror)
