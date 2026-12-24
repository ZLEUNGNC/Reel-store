// 229 · blindfolded · the 3D look with a Greek vase filter over it (core/filters.mjs)
import { G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, pillar, THREE } from '../../core/base2.mjs';
import { flat, W, H, box, text, row, board, stroke, ring, arc3, dot, fill, hs, floor } from '../../core/flat.mjs'; import { plate, glide } from '../../core/quant.mjs'; import * as X from '../../core/gfx.mjs'; import { vase } from '../../core/filters.mjs'; import { meander, clay } from './vase.mjs';
const BK = '#1c110d', CL = '#d67a40', CR = '#f6e3bd', RD = '#8a1608';
// ---- coins. top = a bearded head on cream, bottom = a plain dark side with a star
const headArt = (g, w, h) => { const u = w / 100; g.fillStyle = '#fff8e8'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, TAU); g.fill(); g.strokeStyle = '#17110f'; g.lineWidth = 5 * u; g.beginPath(); g.arc(w / 2, h / 2, 43 * u, 0, TAU); g.stroke(); g.fillStyle = '#17110f'; g.beginPath(); g.arc(50 * u, 43 * u, 25 * u, PI, TAU); g.fill(); g.beginPath(); g.moveTo(25 * u, 52 * u); g.quadraticCurveTo(30 * u, 86 * u, 50 * u, 88 * u); g.quadraticCurveTo(70 * u, 86 * u, 75 * u, 52 * u); g.quadraticCurveTo(62 * u, 62 * u, 50 * u, 61 * u); g.quadraticCurveTo(38 * u, 62 * u, 25 * u, 52 * u); g.fill(); for (const q of [-1, 1]) { g.beginPath(); g.arc((50 + q * 11) * u, 47 * u, 4.6 * u, 0, TAU); g.fill(); } g.fillRect(47.5 * u, 47 * u, 5 * u, 10 * u); g.strokeStyle = '#fff8e8'; g.lineWidth = 4 * u; g.beginPath(); g.moveTo(41 * u, 70 * u); g.quadraticCurveTo(50 * u, 75 * u, 59 * u, 70 * u); g.stroke(); };
const tailArt = (g, w, h) => { const u = w / 100; g.fillStyle = '#6a5a50'; g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, TAU); g.fill(); g.strokeStyle = '#17110f'; g.lineWidth = 6 * u; g.beginPath(); g.arc(w / 2, h / 2, 42 * u, 0, TAU); g.stroke(); g.fillStyle = '#17110f'; g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, r = (i % 2 ? 11 : 29) * u; g.lineTo(w / 2 + r * sin(a), h / 2 - r * cos(a)); } g.fill(); };
const CR_ = .125, coin = () => { const o = G(C(CR_, CR_, .034, '#2a201c', 0, -.017, 0, 26), texq(CR_ * 1.94, CR_ * 1.94, headArt, 0, .0185, 0, 0, { cut: true, res: 900 }).rx(-PI / 2), texq(CR_ * 1.94, CR_ * 1.94, tailArt, 0, -.0185, 0, 0, { cut: true, res: 900 }).rx(PI / 2)); o.children.slice(1).forEach(m => { m.material = { ...m.material, f: m.material.f & ~1 }; }); return o; };
const TY = .94, TZ = .42, TX_ = -.32;
// where the 20 coins lie: jumbled first, then 7 on the left and 13 on the right
const r0 = rng('coins229'); const MIX = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) MIX.push([(i - 2) * .33 + (j % 2 ? .07 : -.07) + (r0() - .5) * .05, (j - 1.5) * .285 + (r0() - .5) * .04]);
const hexes = (rows, cx, cz, d = .275) => rows.flatMap((n, j) => N(n, i => [cx + (i - (n - 1) / 2) * d, cz + (j - (rows.length - 1) / 2) * d * .9]));
const LEFT = hexes([2, 3, 2], -.6, 0), RIGHT = hexes([3, 4, 3, 3], .43, 0, .27); const PICK = [1, 5, 8, 11, 12, 17, 18];        // the seven that get picked
const HEADS = new Set([5, 12, 17, 2, 9, 14, 6]);   // three of them are in PICK, four are not
const laurel = head => { for (const q of [-1, 1]) N(8, i => { const a = .42 + i * .3, up = i % 2 ? 1 : -1; const m = S(.05, '#17110f', q * .262 * sin(a), .165 + up * .022, .235 * cos(a), 1); m.scale.set(1.15, .5, .45); m.rotation.set(0, q * a, q * up * .55); m.in(head); }); T(.05, .016, '#17110f', 0, .165, .236, 12).in(head); };
export default flat({
  solid: true, mood: 'day', look: { sun: [-.5, 1, .7], key: [1.2, 1.18, 1.12], sky: [.5, .5, .52], ground: [.36, .34, .33], bgt: [.40, .38, .36], bgb: [.46, .44, .42], bloom: 0, vig: 0, ao: .7, aor: .25, sat: 1, blur: 0 }, deep: 30, music: 'epic*.6', gaps: [[2, .3], [6, .25], [7, .45], [9, .2], [11, .15], [12, .3]],
  num: { 20: RD, 7: RD, 3: RD, 4: RD }, capt: { font: 'Serif', z: 62, c: BK, c2: RD, mode: 'light', y: 1553, dim: .3, link: '#1a3fae', max: 960 }, post: vase(clay),
  fin: { back: (g, a) => { g.globalAlpha = a; g.drawImage(clay(), -60, -60); meander(g, 330); meander(g, 1660); g.globalAlpha = 1; }, w1: BK, w2: CR, w3: '#7a3a1a', bell: BK, chip: BK, chipT: CR, chipI: CL, chipIT: BK, box: CR, boxS: BK, boxT: BK, go: BK, goT: CR, sent: '#3f7f4c', font: 'Serif', r: 2, rows: ['Quant questions', 'OA prep', 'Interview prep'], way: 1 },
  cast: { p: ['s4 h:curly/black t:robe/white/black l:white f:brown nomark', TX_, -.42, 0, { to: 'cam', arm: 'rest', x: 'smile' }], v: ['s3 h:bald/white t:robe/black/white l:black f:brown bigbeard:white nomark', 1.3, -.1, -14, { to: 'cam', arm: 'hips', x: 'smug' }] },
  setup(s) {
    const L = (n, w, o = 0) => s.wt(n, w) + o; const PZ = .78; s.P.p.root.scale.setScalar(PZ); s.P.v.root.scale.setScalar(PZ * 1.02); laurel(s.P.v.head);
    const bf = G(R(.54, .19, .53, '#17110f', 0, -.06, .005, .03), R(.05, .3, .03, '#17110f', -.05, -.3, -.24, .01).rz(.2), R(.05, .26, .03, '#17110f', .05, -.26, -.24, .01).rz(-.25)).in(s.P.p.head);
    // terrace, steps and temple
    const st = '#d8cec0'; s.add(B(16, .3, 9, '#a39a8f', 0, -.3, -3.2)); for (let i = 0; i < 3; i++) s.add(B(6.6 - i * .4, .16, .5, i % 2 ? '#efe6d8' : st, 0, i * .16, -2.0 - i * .36)); for (const x of [-2.2, -1.05, 1.05, 2.2]) { s.add(pillar(x, -3.3, 3.0, '#f7efe2', .24).at(x, .48, -3.3)); for (let i = -3; i <= 3; i++) s.add(B(.022, 2.6, .02, '#8d8277', x + .21 * sin(i * .36), .66, -3.3 + .225 * cos(i * .36))); }
    s.add(B(5.6, .34, .9, '#efe6d8', 0, 3.48, -3.3), B(5.7, .06, 1, '#2a201c', 0, 3.82, -3.3), poly([[-2.95, 0], [2.95, 0], [0, 1.0]], .8, '#f7efe2', 0, 3.88, -3.3), poly([[-2.2, .12], [2.2, .12], [0, .8]], .82, '#2a201c', 0, 3.88, -3.29), ...N(13, i => B(.16, .24, .05, '#2a201c', -2.52 + i * .42, 3.53, -2.85))); s.add(Q(3.6, 3.0, '#1d1512', 0, 1.98, -3.7));
    const bn = plate('JPMORGAN CHASE', 'Blindfolded #229', 1.86, 1.12, { bg: '#fff8ea', c: '#17110f', c2: '#17110f', frame: '#17110f', res: 700, fz: .125, lw: .84 }).at(0, 2.72, -2.94); s.add(bn); [-1, 1].forEach(q => s.add(B(.03, .8, .03, '#17110f', q * .7, 2.7, -2.97)));
    // table with the coins
    s.add(R(2.06, .1, 1.34, '#cfc4b5', TX_, TY - .1, TZ, .03), B(2.0, .05, 1.28, '#17110f', TX_, TY - .15, TZ), ...[-1, 1].map(q => R(.3, TY - .15, 1.0, '#efe6d8', TX_ + q * .72, 0, TZ, .05)), ...[-1, 1].map(q => T(.09, .03, '#17110f', TX_ + q * .72, .5, TZ + .5, 16)));
    // the cold plunge, sunk into the terrace on the right
    const px = 1.5, pz = 1.12; const rim = G(R(1.5, .14, .16, '#fff8e8', 0, 0, -.66, .03), R(1.5, .14, .16, '#fff8e8', 0, 0, .66, .03), R(.16, .14, 1.2, '#fff8e8', -.67, 0, 0, .03), R(.16, .14, 1.2, '#fff8e8', .67, 0, 0, .03), B(1.24, .07, 1.2, '#2a201c')).at(px, 0, pz); s.add(rim); const wv = N(5, i => { const m = G(...N(9, j => R(.1, .012, .03, '#e8dccb', (j - 4) * .135, 0, .035 * sin(j * 1.5), .005).ry(.7 * cos(j * 1.5)))); s.add(m); return m; }); const ice = N(5, i => { const m = R(.15, .1, .13, '#fff8e8', 0, 0, 0, .02); s.add(m); return m; });
    const cs = MIX.map(() => { const o = coin(); s.add(o); return o; }); const drops = N(18, i => { const o = S(.035 + .02 * (i % 3), i % 3 ? '#fff8e8' : '#17110f'); s.add(o); return o; });
    const t7 = L(7, '7', -.15), tF = L(9, 'flip', -.05), tP = L(13) + .05, rest = MIX.map((_, i) => i).filter(i => !PICK.includes(i)); s.tF = tF; s.t7 = t7; s.tP = tP; const FL = PICK.map((_, j) => tF + j * .09); s.FL = FL;
    s.sfx.push(...PICK.map((_, j) => ({ n: 'coin', t: t7 + .25 + j * .07, g: .35 })), ...FL.map(t => ({ n: 'coin', t: t + .3, g: .4 })), { n: 'swoop', t: tP, g: .6 }, { n: 'splash', t: tP + .62, g: 1 });
    const far = [.3, 1.95, 9.3], fl = [.3, 1.3, 0]; const top = (x, z, h, up = .32) => [[x, h, z + 1.7 - up], [x, TY, z - up]]; const tb = top(TX_, TZ, 6.15, .36);
    glide(s, [[{ t: 0 }, [0, 2.2, 3.35], [0, 2.17, -2.94], 34], [{ t: .95 }, far, [.3, 1.44, 0], 34, 1.9], [2, ...tb, 40, 1.3], [4, [-.3, 1.72, 3.5], [-.3, 1.22, -.4], 34, 1.1], ['4@feel', ...tb, 40, 1.2], [5, [1.22, 1.7, 5.9], [1.22, .86, .3], 34, 1.0], [6, far, fl, 34, 1.1], [7, ...tb, 40, .9], [12, [1.12, 1.5, 5.6], [1.06, .9, 0], 34, .9], [13, [1.15, 1.6, 6.3], [1.12, .84, .2], 34, .5]], .5);
    const sl = s.speaker.bind(s);
    return t => { const P_ = s.P.p, V_ = s.P.v; bf.position.y = .28 * eio((t - L(11, 'works')) / .4); bf.visible = t > L(4, 'blindfolded', -.3); if (t > L(4, 'blindfolded', -.3) && t < L(4, 'blindfolded') + .2) bf.position.y = .4 * (1 - eo((t - L(4, 'blindfolded', -.3)) / .4));
      // the young man walks round the table for the last line and gives him a push
      const wk = eio((t - L(11, 'works', .5)) / 1.0); P_.root.position.set(lerp(TX_, .8, wk), 0, lerp(-.42, -.36, wk)); P_.root.rotation.y = wk * 1.15 * (t > L(11, 'works', .5) ? 1 : 0); if (t < L(12) - .2) { P_.root.position.set(TX_, 0, -.42); P_.root.rotation.y = 0; }
      const f = (t - tP) / .68; const k = cl(f); V_.root.position.set(1.3 + .2 * k, .5 * sin(PI * cl(f * .9)) - 1.8 * ei(f), -.1 + 1.0 * eio(k)); V_.root.rotation.set(1.0 * k, -.25 + .25 * k, -.35 * k); V_.root.visible = f < 1.25;
      drops.forEach((o, i) => { const q = t - tP - .6; o.visible = q > 0 && q < 1.1; const a = i * 2.4, v = .5 + .5 * hs(i, 2); o.position.set(px + cos(a) * v * q * 1.2, .1 + (2.6 + 1.1 * hs(i, 5)) * q - 3.6 * q * q, pz + sin(a) * v * q); });
      wv.forEach((m, i) => { m.position.set(px + .04 * sin(t * 1.6 + i), .078 + .006 * sin(t * 2 + i * 2) + .03 * Math.exp(-abs(t - tP - .8) * 3), pz - .44 + i * .22); }); ice.forEach((m, i) => { m.position.set(px - .42 + i * .21, .05 + .012 * sin(t * 1.8 + i * 1.7), pz + .3 * sin(i * 2.3)); m.rotation.set(.12 * sin(t * 1.3 + i), i * 1.1, .1 * cos(t * 1.1 + i)); });
      cs.forEach((o, i) => { const j = PICK.indexOf(i), a = MIX[i], b = j >= 0 ? LEFT[j] : RIGHT[rest.indexOf(i)]; const drop = cl((t - L(2) + .1 - i * .035) / .32); const m = eio((t - t7 - (j >= 0 ? j * .07 : .25 + (i % 5) * .04)) / .6); const x = lerp(a[0], b[0], m), z = lerp(a[1], b[1], m); let y = 0, rx = HEADS.has(i) ? 0 : PI; if (j >= 0) { const q = cl((t - FL[j]) / .5); rx += PI * eio(q); y += .42 * sin(PI * q); } o.position.set(TX_ + x, TY + .019 + y + .7 * (1 - eo(drop)) * (drop < 1 ? 1 : 0), TZ + z); o.visible = drop > 0; o.rotation.set(rx, 0, 0); o.scale.setScalar(1); });
    };
  },
  draw(k) { const { g, t, L, on, off, said, s } = k; const P = p => X.project(s.camL, p); const at = (x, z, y = TY + .03) => P([TX_ + x, y, TZ + z]);
    const plaque = (str, x, y, z, kk, { c = CR, tc = BK, pad = 34 } = {}) => { if (kk <= 0) return; g.save(); g.translate(x, y); g.scale(Math.max(.01, kk), Math.max(.01, kk)); g.font = `${z}px Serif`; const w = g.measureText(str).width + pad * 2, h = z * 1.42; box(g, -w / 2 - 7, -h / 2 - 7, w + 14, h + 14, 6, BK); box(g, -w / 2, -h / 2, w, h, 3, c); box(g, -w / 2 + 7, -h / 2 + 7, w - 14, h - 14, 2, null, { sc: tc, sw: 3 }); text(g, str, 0, z * .03, z, tc, { font: 'Serif' }); g.restore(); };
    const circ = (i, kk, c = RD) => { if (kk <= 0) return; const j = PICK.indexOf(i); let q; if (t < s.t7) q = MIX[i]; else q = j >= 0 ? LEFT[j] : RIGHT[MIX.map((_, a) => a).filter(a => !PICK.includes(a)).indexOf(i)]; const p = at(q[0], q[1]), r = CR_ * p[3] * 1.22; g.save(); g.globalAlpha = cl(kk); stroke(g, ring(p[0], p[1], r * kk, r * .98 * kk, 30, -PI / 2, -PI / 2 + TAU * cl(kk) * 1.02), c, 9); g.restore(); };
    // the firm and the problem stay up while the banner is out of view
    { const a = cl((t - L(7) - .5) / .4) * (1 - cl((t - L(12) + .1) / .3)); if (a > 0) { g.save(); g.globalAlpha = a; box(g, 214, 172, 652, 236, 6, BK); box(g, 221, 179, 638, 222, 3, CR); box(g, 231, 189, 618, 202, 2, null, { sc: BK, sw: 3 }); board(g, s, 250, 196, 580, 190, BK, { font: 'Serif', fz: .1, lh: .5, lw: .74, ly: .36, ty: .79 }); g.restore(); } }
    // two and three: what's on the table
    if (said(2) && !said(4)) { if (said(2, '7', -.1)) [...HEADS].forEach((i, n) => circ(i, back((t - L(2, '7', -.1) - n * .06) / .3) * (said(3) ? 1 - cl((t - L(3)) / .3) : 1))); const top = at(0, -.62); if (said(2, '20') && !said(3)) plaque('20 coins', 540, 200, 92, back(on(2, '20'))); if (said(2, '7') && !said(3)) plaque('7 heads', 540, 356, 92, back(on(2, '7'))); if (said(3)) { plaque('2 piles', 540, 200, 92, back(on(3, 'two', .35))); if (said(3, 'same')) plaque('same number of heads', 540, 350, 70, back(on(3, 'same'))); } }
    if (said(6) && !said(7)) { const kk = back(on(6)); g.save(); g.translate(540, 900); g.scale(kk, kk); fill(g, ring(0, 0, 150, 150, 40), CR, { sc: BK, sw: 12 }); for (const q of [-1, 1]) box(g, q * 42 - 21, -66, 42, 132, 6, BK); g.restore(); }
    if (said(7) && !said(12)) { const l = at(-.6, -.56), r = at(.43, -.66), yy = Math.min(l[1], r[1]) - 78; l[0] = 218; r[0] = 862; const fl = t > s.FL[6] + .5, cnt = (n, w) => `${n} ${w}`;
      if (!said(8)) { plaque('any 7', l[0], yy, 78, back((t - s.t7) / .35)); }
      else { const h1 = said(10, 'tails') ? 4 : 3; if (said(8, '3', -.1)) plaque(cnt(said(10, 'heads#2', -.1) ? 4 : fl || t > s.tF ? '?' : 3, 'heads'), l[0], yy, 78, back((t - (said(10, 'heads#2', -.1) ? L(10, 'heads#2', -.1) : t > s.tF ? s.tF : L(8, '3', -.1))) / .35), said(10, 'heads#2', -.1) ? { c: BK, tc: CR } : {}); if (said(8, '4', -.1)) plaque(cnt(4, 'heads'), r[0], yy, 78, back(on(8, '4', .35, -.1)), said(11) ? { c: BK, tc: CR } : {}); }
      if (said(8, '3') && t < s.tF) [5, 12, 17].forEach((i, n) => circ(i, back((t - L(8, '3') - n * .08) / .3))); if (said(8, '4') && t < s.tF) [2, 9, 14, 6].forEach((i, n) => circ(i, back((t - L(8, '4') - n * .08) / .3)));
      if (said(10, 'heads#2', -.1)) PICK.filter(i => !HEADS.has(i)).forEach((i, n) => circ(i, back((t - L(10, 'heads#2', -.1) - n * .08) / .3))); if (said(11)) [2, 9, 14, 6].forEach((i, n) => circ(i, back((t - L(11) - n * .06) / .3)));
      if (said(11, 'pile')) { const e = back(on(11, 'pile')) * 38; for (const q of [-1, 1]) box(g, 480 - e, yy + 520 + q * 16 - 7, e * 2, 14, 2, BK); } }
    if (t < k.tE) { meander(g, 1404, 42); g.fillStyle = BK; g.fillRect(0, 1482, W, 142); g.fillStyle = '#e08a4c'; g.fillRect(0, 1492, W, 122); g.fillStyle = BK; g.fillRect(0, 1500, W, 4); g.fillRect(0, 1602, W, 4); } },
  shots: `
1 cam path long static | p:smile+rest, v:smug+hips | #gong:.5
2 cam path long static | p:neutral+rest, v:neutral+hips | #pop:.6@7
3 cam path long static | p:neutral+rest | #tick@two ; #tick@same
4 cam path long static | p:worry+rest | #boing:.5@blindfolded
5 cam path long static | p:worry+rest, v:grin+show | #splash:.5@cold
6 cam path long static | p:think+think, v:smug+cross | #tick
7 cam path long static | p:neutral+rest, v:neutral+cross | -
8 cam path long static | p:neutral+rest | #pop:.6@3 ; #pop:.6@4
9 cam path long static | p:neutral+rest | -
10 cam path long static | p:neutral+rest | #tick@tails ; #ding:.6@heads#2
11 cam path long static | p:smile+rest | #harp:.6@pile
12 cam path long static | p:smug+push, v:worry+stop | #creak:.4
13 cam path long static | p:happy+push, v:shock+surrender | #pop:.6@simplytk.com ; #ding@link
`,
});
