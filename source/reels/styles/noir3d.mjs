// 201 · round table · the 3D look as film noir, gold is the only colour (filter: noir)
import { G, B, R, C, S, T, Q, D, poly, texq, lathe, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, bounce, rng, shade, rod, THREE } from '../../core/base2.mjs';
import { flat, W, H, box, text, row, stroke, ring, arc3, dot, fill, hs, floor } from '../../core/flat.mjs'; import { plate, glide } from '../../core/quant.mjs'; import * as X from '../../core/gfx.mjs'; import { noir } from '../../core/filters.mjs';
const BK = '#08080a', WH = '#f1efe8', GD = '#f2b632', G2 = '#8d8c88', RD = '#f1efe8'; const TR = 1.0, CRd = .14, TY = .84, GO = '#e9ae2a';
// a full game: first coin in the middle, then every coin of his and the one straight across from it, until nothing fits
export const GAME = (() => { const L = [[0, 0]], ok = (x, y) => Math.hypot(x, y) <= TR - CRd - .012 && L.every(q => Math.hypot(q[0] - x, q[1] - y) >= CRd * 2 + .012); const put = (x, y) => { L.push([x, y]); L.push([-x, -y]); }; for (const [x, y] of [[.52, -.42], [-.33, -.16], [-.05, .62]]) if (ok(x, y)) put(x, y); const r = rng('table201'); for (let k = 0; k < 6000; k++) { const a = r() * TAU, q = Math.sqrt(r()) * TR, x = q * cos(a), y = q * sin(a); if (ok(x, y)) put(x, y); } let left = 0; for (let x = -1; x <= 1; x += .01) for (let y = -1; y <= 1; y += .01) if (ok(x, y)) { put(x, y); left++; } return L; })();
const coin = his => G(C(CRd, CRd, .035, GO, 0, 0, 0, 26), T(CRd * .8, .009, '#8f6512', 0, .037, 0, 26).rx(PI / 2), his ? B(.085, .006, .085, '#1a1408', 0, .035, 0).ry(PI / 4) : poly(N(10, i => { const a = i * PI / 5, q = i % 2 ? .032 : .078; return [q * sin(a), q * cos(a)]; }), .006, '#8f6512', 0, .038, 0).rx(-PI / 2));
const fedora = (c, b) => G(C(.42, .42, .03, c, 0, 0, 0, 22).sc(1, 1, 1.06), C(.22, .27, .24, c, 0, .02, 0, 16), C(.275, .278, .07, b, 0, .025, 0, 16), R(.06, .05, .3, shade(c, .7), 0, .235, 0, .02));
export default flat({
  solid: true, mood: 'stage', look: { sun: [.12, 1, .5], key: [1.5, 1.5, 1.5], sky: [.2, .2, .2], ground: [.09, .09, .09], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.03, .03, .03], bgb: [.05, .05, .05], bloom: .1, vig: .2, ao: .8, aor: .3, sat: 1, blur: 0 }, deep: 40, post: noir, music: 'spy*.75', gaps: [[2, .35], [6, .25], [7, .45], [11, .15], [12, .1], [13, .35]],
  num: {}, capt: { font: 'Type', z: 62, c: WH, c2: '#c9c6bd', mode: 'type', y: 1510, sh: ['rgba(0,0,0,.95)', 14, 0, 0], link: GD, mc: 28 },
  fin: { bg: 'rgba(5,5,6,.95)', w1: WH, w2: GD, w3: G2, bell: GD, chip: '#000', chipS: WH, chipT: WH, chipI: GD, chipIT: BK, box: WH, boxT: BK, go: BK, goT: GD, sent: '#2b2b30', font: 'Type', r: 4, rows: ['Quant questions', 'OA prep', 'Interview prep'] },
  cast: { y: ['s1 h:slick/black t:suit/char/white/black l:char f:black nomark', -1.08, -.42, 32, { to: 'g', arm: 'rest' }], g: ['s8 w:1.12 h:buzz/black t:suit/black/white/white l:black f:black mo:black nomark', 1.08, -.42, -32, { to: 'y', arm: 'cross' }] },
  setup(s) {
    const L = (n, w, o = 0) => s.wt(n, w) + o; s.P.y.root.scale.setScalar(.86); s.P.g.root.scale.setScalar(.9); fedora('#8a8a8a', '#1a1a1a').at(0, .15, -.01).in(s.P.y.head); fedora('#2a2a2a', '#d8d8d8').at(0, .15, -.01).in(s.P.g.head);
    s.add(B(16, .2, 9, '#3a3a3a', 0, -.2, 0), ...N(9, i => B(.02, .01, 9, '#1a1a1a', -4 + i, .001, 0)), B(16, 9, .2, '#565656', 0, 0, -2.6), B(16, .5, .1, '#2a2a2a', 0, 0, -2.45)); // light through the blinds
    for (const q of [-1, 1]) for (let i = 0; i < 9; i++) s.add(Q(1.5, .1, '#bdbdbd!', q * 2.35, 1.1 + i * .22, -2.47).rz(q * -.16));
    const bn = plate('BARCLAYS', 'Round table #201', 2.35, 1.5, { bg: '#f4f1e8', c: BK, c2: BK, frame: '#1a1a1a', res: 600, fz: .118, lw: .8, ly: .4, glow: 1 }).at(0, 3.05, -2.36); s.add(bn);
    const lamp = G(C(.02, .02, .26, '#111111', 0, .3, 0, 6), C(.1, .62, .34, '#151515', 0, 0, 0, 24), C(.54, .54, .02, '#fffbe8!', 0, -.005, 0, 24)).at(0, 2.02, -.1); lamp.traverse(m => { if (m.isMesh) m.material = { ...m.material, f: m.material.f & ~1 }; }); s.add(lamp); const beam = C(.55, 1.5, 1.35, '#ffffff+@.05', 0, .7, -.1, 24); s.add(beam);
    const tab = G(C(TR, TR, .07, '#4c4c4c', 0, TY - .07, 0, 56), T(TR, .03, '#b0b0b0', 0, TY - .035, 0, 60).rx(PI / 2), C(.09, .13, TY - .1, '#2c2c2c', 0, 0, 0, 12), C(.45, .5, .06, '#2c2c2c', 0, 0, 0, 20)).at(0, 0, .35); s.add(tab);
    // a second, square table for the last joke
    const sq = G(R(2.0, .08, 2.0, '#4c4c4c', 0, TY - .08, 0, .02), ...[[-1, 0, .04, 2.06], [1, 0, .04, 2.06]].map(([x, z, w, d]) => B(w, .1, d, '#b0b0b0', x, TY - .09, z)), ...[-1, 1].map(z => B(2.06, .1, .04, '#b0b0b0', 0, TY - .09, z)), B(9, .1, 9, '#1c1c1c', 0, -.1, 0)).at(20, 0, 0); s.add(sq); const sqc = [[0, 0], [.6, -.5], [-.6, .5], [-.7, -.62], [.7, .62], [.1, .72], [-.1, -.72], [.74, .06], [-.74, -.06]].map(([x, z], i) => { const o = coin(i % 2); o.position.set(20 + x, TY, z); s.add(o); return o; });
    const sack = G(lathe([[.02, 0], [.3, .02], [.36, .18], [.28, .38], [.12, .5], [.16, .6]], '#7a7a7a', 0, 0, 0, 16), T(.125, .025, '#2a2a2a', 0, .5, 0, 14).rx(PI / 2), ...N(16, i => { const o = coin(0); const a = i * 2.4; o.position.set(.42 * cos(a) * (.7 + .5 * abs(hs(i))), .0 + .03 * (i % 3), .3 * sin(a) + .22); o.rotation.set(.25 * hs(i, 1), 0, .25 * hs(i, 2)); return o; })).at(0, TY, .3); s.add(sack);
    const cs = GAME.map((p, i) => { const o = coin(i % 2 === 1); s.add(o); return o; }); const ex = [coin(1), coin(1), coin(1)]; ex.forEach(o => s.add(o));
    const n = GAME.length, tm = [L(7, 'middle', -.1), L(8, 'puts', .15), L(8, 'straight', -.1), L(9, 'room'), L(9, 'always'), L(9, 'always', .75), L(9, 'yours', .15)]; const r0 = L(10) - .1, r1 = L(10, 'out', -.1); for (let i = tm.length; i < n; i++) tm.push(lerp(r0, r1, (i - 7) / Math.max(1, n - 8))); s.tm = tm; s.n = n; const w3 = L(3, 'coin', -.1), w3b = L(3, 'overlapping', -.25), w3c = L(3, 'hanging', -.2), w4 = L(4), w5 = L(5); s.w = { w3, w3b, w3c, w4 };
    s.sfx.push(...tm.map((t, i) => ({ n: i ? 'coin' : 'thud', t: t + .16, g: i < 7 ? .8 : .3 })), { n: 'coin', t: w3 + .2, g: .7 }, { n: 'wrong', t: w3b + .3, g: .4 }, { n: 'wrong', t: w3c + .3, g: .4 }, { n: 'coin', t: L(2, 'bag'), g: .6 });
    const far = [0, 2.15, 10.2], fl = [0, 1.75, 0], top = [[0, 7.6, 2.5], [0, TY, .62], 34]; s.topAt = t => (t > L(3) + .4 && t < w5 + .3) || (t > L(7) + .35 && t < L(11) + .25) || t > L(12) - .1;
    glide(s, [[{ t: 0 }, [0, 3.0, 4.6], [0, 3.0, -2.36], 34], [{ t: .95 }, far, fl, 34, 1.9], ['2@One', [0, 1.95, 5.2], [0, 1.0, .2], 34, 1.4], [3, ...top, 1.2], [5, far, fl, 34, 1.2], [7, ...top, 1.1], [11, [.55, 1.6, 3.7], [.98, 1.42, -.4], 34, .9], [12, [20, 7.9, 2.1], [20, TY, .3], 34, 0]], .4);
    return t => { const tp = s.topAt(t); lamp.visible = !tp; beam.visible = !tp; sack.visible = t < L(3) + .9 && t > L(2, 'bag') - .35; sack.position.y = TY + .5 * (1 - bounce((t - L(2, 'bag') + .35) / .5)) + (t < L(2, 'bag') - .35 ? 9 : 0); sack.position.z = .3 + (t > L(3) ? 3 * ei((t - L(3)) / .8) : 0);
      const drop = (o, x, z, t0, y = 0) => { const q = (t - t0) / .22; o.visible = q > 0; o.position.set(x, TY + y + .9 * (1 - cl(q)) ** 2, .35 + z); o.rotation.set(q < 1 ? .5 * (1 - q) : 0, 0, 0); }; const full = t > w4 && t < w5 + .5;
      cs.forEach((o, i) => { if (full) { const q = (t - w4 - i * .035) / .2; o.visible = q > 0; o.position.set(GAME[i][0], TY + .8 * (1 - cl(q)) ** 2, .35 + GAME[i][1]); o.rotation.x = 0; } else if (t < L(7)) o.visible = false; else drop(o, GAME[i][0], GAME[i][1], tm[i]); if (t > L(12) - .1) o.visible = false; });
      ex.forEach(o => o.visible = false); if (t > w3 && t < w4) { drop(ex[0], -.3, -.2, w3); if (t > w3b) { drop(ex[1], -.13, -.02, w3b, .035); ex[1].rotation.z = -.12; } if (t > w3c) drop(ex[2], .95, .28, w3c); }
      if (t > w4 + 1.1 && t < w5 + .3) { ex[0].visible = true; ex[0].position.set(.55 * sin(t * 2.4), TY + .55, .35 + .4 * cos(t * 3.1)); } if (t > r1 + .2 && t < L(11) + .3) { ex[0].visible = true; ex[0].position.set(.6 * sin(t * 2.6), TY + .6, .35 + .45 * cos(t * 3.4)); ex[0].rotation.x = .2; } sqc.forEach((o, i) => o.visible = t > L(12) + i * .1); };
  },
  draw(k) { const { g, t, L, on, off, said, s } = k; const P = p => X.project(s.camL, p), e = t >= k.tE, w = s.w; const at = (x, z, y = TY + .04) => P([x, y, .35 + z]);
    const sign_ = (str, x, y, z, kk, c = WH, bc = c) => { if (kk <= 0) return; g.save(); g.translate(x, y); g.scale(kk, kk); g.font = `${z}px Type`; const ww = g.measureText(str).width + z * .9, h = z * 1.5; box(g, -ww / 2, -h / 2, ww, h, 4, 'rgba(6,6,8,.94)', { sc: bc, sw: 5 }); text(g, str, 0, z * .06, z, c, { font: 'Type' }); g.restore(); };
    const cross = (x, y, r, kk) => { if (kk <= 0) return; for (const [c, q] of [[BK, 34], [WH, 17]]) { stroke(g, [[x - r * kk, y - r * kk], [x + r * kk, y + r * kk]], c, q, { smooth: false }); stroke(g, [[x + r * kk, y - r * kk], [x - r * kk, y + r * kk]], c, q, { smooth: false }); } };
    const link = (a, b, kk) => { if (kk <= 0) return; const p = at(...a), q = at(...b); g.save(); g.setLineDash([16, 14]); stroke(g, [[p[0], p[1]], [lerp(p[0], q[0], kk), lerp(p[1], q[1], kk)]], WH, 6, { smooth: false }); g.restore(); };
    // rain, only in the wide shots
    if (!s.topAt(t) && !e) { g.save(); g.globalAlpha = .16; for (let i = 0; i < 46; i++) { const x = (abs(hs(i)) * 1300 + t * 90) % 1200 - 60, y = (abs(hs(i, 2)) * 1920 + t * (1500 + 500 * abs(hs(i, 3)))) % 2100 - 100; stroke(g, [[x, y], [x - 9, y + 88]], WH, 3); } g.restore(); }
    if (said(3) && !said(4)) { if (t > w.w3 + .2) sign_('one coin at a time', 540, 270, 58, on(3, 'coin', .3)); if (t > w.w3b + .25) { const p = at(-.2, -.1); cross(p[0], p[1], 74, back((t - w.w3b - .25) / .25)); } if (t > w.w3c + .25) { const p = at(.95, .28); cross(p[0] - 10, p[1], 74, back((t - w.w3c - .25) / .25)); } }
    if (said(4) && !said(5)) { sign_('no room = you lose', 540, 270, 66, back(on(4, "can't", .3, -.1))); }
    if (said(5) && !said(6)) { sign_('1st or 2nd?', 540, 1330, 78, back(on(5, 'first', .3, -.1)), GD); }
    if (said(6) && !said(7)) { const a = back(on(6)); g.save(); g.translate(540, 1000); g.scale(a, a); dot(g, 0, 0, 132, 'rgba(6,6,8,.92)', { sc: WH, sw: 7 }); for (const q of [-1, 1]) box(g, q * 42 - 20, -62, 40, 124, 3, GD); g.restore(); }
    if (said(7) && !said(8)) { sign_('go first', 540, 270, 84, back(on(7)), GD); if (t > s.tm[0] + .3) { const p = at(0, 0), q = cl((t - s.tm[0] - .3) / .5); g.save(); g.globalAlpha = .9; g.setLineDash([14, 14]); stroke(g, [[p[0] - 330 * q, p[1]], [p[0] - 60, p[1]]], WH, 5); stroke(g, [[p[0] + 60, p[1]], [p[0] + 330 * q, p[1]]], WH, 5); stroke(g, [[p[0], p[1] - 300 * q], [p[0], p[1] - 60]], WH, 5); stroke(g, [[p[0], p[1] + 60], [p[0], p[1] + 290 * q]], WH, 5); g.restore(); } }
    if (said(8) && !said(10)) { const GA = GAME; const lab = (str, a, kk, c) => { const p = at(...a); sign_(str, p[0], p[1] - 88, 44, kk, c, c); }; if (!said(9)) { lab('his', GA[1], back((t - s.tm[1] - .25) / .25), WH); link(GA[1], GA[2], eio(cl((t - s.tm[2] + .5) / .45))); lab('yours', GA[2], back((t - s.tm[2] - .25) / .25), GD); if (said(8, 'Same')) sign_('same distance, other side', 540, 270, 54, back(on(8, 'Same'))); } else { for (const [i, d] of [[1, 0], [3, 0], [5, 0]]) if (t > s.tm[i + 1] - .3) link(GA[i], GA[i + 1], cl((t - s.tm[i + 1] + .3) / .3)); sign_('room for his = room for yours', 540, 270, 52, back(on(9))); } }
    if (said(10) && !said(11)) { sign_(`${Math.min(s.n, s.tm.filter(q => t > q).length)} coins`, 540, 270, 72, 1, GD); if (said(10, 'runs')) sign_('he has nowhere to go', 540, 1330, 58, back(on(10, 'runs', .3, .2))); }
    if (said(12) && !e) { const p = P([20, TY + .05, 0]); for (let i = 1; i < 9; i += 2) { const a = [[.6, -.5], [-.7, -.62], [.1, .72], [.74, .06]][(i - 1) / 2]; const u = P([20 + a[0], TY + .04, a[1]]), v = P([20 - a[0], TY + .04, -a[1]]), kk = cl((t - L(12) - i * .1) / .3); if (kk > 0) { g.save(); g.setLineDash([14, 12]); stroke(g, [[u[0], u[1]], [lerp(u[0], v[0], kk), lerp(u[1], v[1], kk)]], WH, 5, { smooth: false }); g.restore(); } } }
    if (!e) { const q = g.createLinearGradient(0, 1380, 0, 1920); q.addColorStop(0, 'rgba(4,4,5,0)'); q.addColorStop(.2, 'rgba(4,4,5,.9)'); q.addColorStop(1, 'rgba(4,4,5,.95)'); g.fillStyle = q; g.fillRect(0, 1380, W, 540); } },
  shots: `
1 cam path long static | y:mog+rest, g:sus+cross | #thunder:.4
2 cam path long static | y:mogsmirk+rest, g:mogsmirk+cross | -
3 cam path long static | y:neutral+rest, g:neutral+rest | -
4 cam path long static | - | -
5 cam path long static | y:think+chin, g:mogsmirk+cross | #tick@first ; #tick@second
6 cam path long static | y:think+think, g:bored+cross | #tick
7 cam path long static | y:smug+rest | -
8 cam path long static | y:smug+rest, g:sus+rest | -
9 cam path long static | - | -
10 cam path long static | g:angry+rest, y:smug+cross | #wrong:.5@out
11 cam path long static | g:angry+point | -
12 cam path long static | - | #ding:.6
13 cam path long static | - | #pop:.6@simplytk.com ; #ding@link
`,
});
