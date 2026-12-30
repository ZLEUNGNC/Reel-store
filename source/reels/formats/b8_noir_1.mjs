// Noir, batch 4: QQ502 higher of two dice, QQ508 the blue taxi, QQ519 Paris 1654. Gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, rod, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng } from '../../core/base2.mjs'; import { lesson, orbit, intro, guest, place, plate } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.02, .02, .02], bgb: [.03, .03, .03], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a', INK = '#08080a';
const FOC = 960 / Math.tan(17 * PI / 180);
// a camera straight in front: the point (x, y) in the middle of the free space, ppu pixels to one unit
const front = (x, y, ppu) => [[x, y + .02 * FOC / ppu, FOC / ppu], [x, y, 0], 34];
const sgn = (s, firm, title, y, ppu) => intro(s, plate(firm, title, 900 / ppu * .96, 900 / ppu * .6, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#141414', res: 200, fz: .085, lw: .76, ly: .4 }), 0, y, 3, { up: 16, t0: 1.45, fill: 900 });
const between = (t, a, b) => t >= a && t < b;
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };

// ================================================================== 532 · after the first king. A card table from above: the two cards in question at the back, the shuffled deck in front of them
{
const GD = '#e9ae2a';
const suit = (g, s, x, y, r, c) => { g.save(); g.translate(x, y); g.scale(r, r); g.fillStyle = c; const heart = up => { g.beginPath(); g.moveTo(0, up * .95); g.bezierCurveTo(-1.45, up * -.1, -.75, up * -1.25, 0, up * -.45); g.bezierCurveTo(.75, up * -1.25, 1.45, up * -.1, 0, up * .95); g.fill(); };
  if (s === 'h') heart(1); else if (s === 'd') { g.beginPath(); g.moveTo(0, -1.05); g.lineTo(.75, 0); g.lineTo(0, 1.05); g.lineTo(-.75, 0); g.fill(); } else if (s === 's') { g.translate(0, -.12); heart(-1); g.beginPath(); g.moveTo(0, .35); g.lineTo(.42, 1.15); g.lineTo(-.42, 1.15); g.fill(); } else { for (const [a, b] of [[0, -.5], [-.52, .2], [.52, .2]]) { g.beginPath(); g.arc(a, b, .46, 0, TAU); g.fill(); } g.beginPath(); g.moveTo(0, 0); g.lineTo(.4, 1.05); g.lineTo(-.4, 1.05); g.fill(); } g.restore(); };
const backTex = (g, W, H) => { g.fillStyle = '#e8e5dc'; g.fillRect(0, 0, W, H); g.fillStyle = '#4c4c50'; g.fillRect(W * .09, H * .06, W * .82, H * .88); g.strokeStyle = '#a9a7a0'; g.lineWidth = W * .05; for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(W * .09 + i * W * .2, H * .06); g.lineTo(W * .09 + i * W * .2 + W * .5, H * .94); g.stroke(); } g.strokeStyle = '#e8e5dc'; g.lineWidth = W * .09; g.strokeRect(W * .045, H * .045, W * .91, H * .91); };
// a card lying on the table, 1 face up, turned over with rz
const card = (w, h, face) => {
  const g = G(B(w, .03, h, '#d8d5cc', 0, -.015, 0));
  if (face) { const [rank, su] = face; const f = texq(w * .94, h * .95, (g2, W, H) => { g2.fillStyle = '#f4f1e8'; g2.fillRect(0, 0, W, H); const ink = su === 'h' || su === 'd' ? '#7a1420' : '#08080a'; g2.fillStyle = ink; g2.font = `${H * .5}px Type`; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText(rank, W / 2, H * .3); suit(g2, su, W / 2, H * .72, W * .25, ink); }, 0, .019, 0, 0, { res: 300, glow: 1 }); f.rotation.x = -PI / 2; g.add(f); const bk = texq(w * .94, h * .95, backTex, 0, -.019, 0, 0, { res: 100 }); bk.rotation.x = PI / 2; g.add(bk); }
  else { const bk = texq(w * .94, h * .95, backTex, 0, .019, 0, 0, { res: 200, glow: 1 }); bk.rotation.x = -PI / 2; g.add(bk); }
  return g;
};
const CW = 1.15, CH = 1.66, RZ = -.55, TZ = -2.42, XS = [-2.85, -1.5, -.15, 1.2], SLOT = 2.7;
// the other 48 cards, three rows of 16, read left to right
const SM = N(48, i => [-3.75 + (i % 16) * .5, .9 + Math.floor(i / 16) * .68]);
F.QQ532 = teased({
  skin: SK.noir, n: 12, ask: 3, feats: ['Probability', 'Brainteasers', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.5', cy: [800, 930, 652], y0: 992,
  cast: { d: ['s3 w:1.25 h:slick/black mo:black t:suit/grey/white/black l:char f:black hat:bowler/black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 11: 'd:smug+hold+look>cam', 12: 'd:smile+hold+look>cam' },
  facts: [['2@52', '', '52 cards'], ['2@first', 'stop at the', 'first king', 'g']],
  work: [['6@back', 'put the ace back anywhere'], ['7@1#2', '52 gaps, 1 right: {g|1/52}'], ['9@1#2', 'king of spades too: {g|1/52}']], answer: ['10@neither', 'neither: the same'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a dark back room: the round card table under one lamp, its wooden rim, chips, a glass, the lamp on its stand at the back
    s.add(B(60, .2, 60, '#0c0c0c', 0, -3.2, 0));
    s.add(C(7.3, 7.3, .4, '#1c1c1c', 0, -.5, -.4, 64), C(5.6, 5.6, .02, '#2a2a2a', 0, -.1, -.4, 64), T(7.3, .28, '#4a4a4a', 0, -.1, -.4, 80).rx(PI / 2), C(1.0, 1.6, 2.6, '#181818', 0, -3.1, -.4, 20));
    for (const [x, z, n] of [[-4.9, 2.6, 6], [-4.4, 3.5, 4], [4.9, 2.9, 5]]) s.add(...N(n, i => C(.45, .45, .11, i % 2 ? '#e6e3da' : '#555555', x, -.08 + i * .12, z, 20)));
    s.add(G(C(.5, .42, 1.0, '#8a8a8a', 0, 0, 0, 20), C(.43, .4, .4, GD, 0, .04, 0, 20)).at(4.6, -.08, -3.3));
    s.add(G(C(.7, .8, .14, '#6a6a6a', 0, 0, 0, 24), C(.07, .07, 2.2, '#9a9a9a', 0, 0, 0, 8), C(.45, 1.15, .75, '#3a3a3a', 0, 2.0, 0, 24), D(1.05, '#fff3c8!', 0, 2.02, 0, 32).rx(PI / 2)).at(-4.3, -.08, -4.6));
    const mk = (f, wd = CW, ht = CH) => { const c = card(wd, ht, f); s.add(c); return c; };
    const row = [['3', 'd'], ['9', 'c'], ['7', 'h'], ['K', 'h']].map(f => mk(f));
    const small = N(48, i => mk(i === 20 ? ['K', 'd'] : i === 38 ? ['K', 'c'] : null, .42, .62));
    const ace = mk(['A', 's']), king = mk(['K', 's']);
    // the gaps, a bar in each one
    const GAPS = [...[-3.53, -2.17, -.82, .53, 1.96].map(x => [x, RZ, 1.3]), ...N(47, i => [SM[i][0] + .25, SM[i][1], .5])];
    const bars = GAPS.map(([x, z, L], i) => { const off = B(.07, .03, L, '#8a8a8a', x, -.07, z), on = B(.11, .06, L, GD + '!', x, -.06, z); s.add(off, on); return { off, on }; });
    const sg = plate('CITADEL', 'After the first king #532', 3.4, 2.1, { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#141414', res: 300, fz: .08, lw: .76, ly: .4 });
    intro(s, sg, 0, 2.6, 3.4, { up: 12, t0: 1.15, rx: -22 * PI / 180 });
    // ---- the moves
    const T6 = w(6, 'take') - .1, SH1 = w(6, 'shuffle'), IN1 = w(6, 'slide'), ONLY1 = w(7, 'Only'), G1_ = w(7, '52'), OUT1 = w(8) - .1, TAKE = w(8, 'Take') - .05, SH2 = w(8, 'shuffle'), IN2 = w(8, 'slide'), KS = w(9, '3'), GAP2 = w(9, 'only'), HOME2 = w(10) - .1, MIGHT = w(5, 'might') - .1;
    const BACK = SM[47], TOP_A = [-1.45, TZ], TOP_K = [1.45, TZ];
    const go = (t, a, d = .6) => eio((t - a) / d);
    const move = (p, q, k, lift = 1) => [lerp(p[0], q[0], k), lerp(p[1] || 0, q[1] || 0, k) + sin(PI * k) * lift, lerp(p[2], q[2], k)];
    const at3 = ([x, z], y = 0) => [x, y, z];
    // where the card in your hand roams while "at random"
    const roam = (t, a) => { const P_ = [[-.82, RZ], [1.0, 1.69], [-2.3, .95], [2.4, .95], [-.5, 2.43]]; const q = cl((t - a) / 1.3) * (P_.length - 1), i = Math.min(P_.length - 2, Math.floor(q)), f = eio(q - i); return [lerp(P_[i][0], P_[i + 1][0], f), 1.1, lerp(P_[i][1], P_[i + 1][1], f)]; };
    const home = (top, t, take, inT, only, out) => {   // one card taken out, put back, and (later) lifted again
      let p = at3(top);
      if (t >= take) p = move(at3(top), at3(top, 1.0), go(t, take + .25), 0);
      if (t >= inT) { const k = go(t, inT, .35); p = move(at3(top, 1.0), roam(t, inT + .35), k, 0); }
      if (t >= only) p = move(roam(t, inT + .35), [SLOT, .08, RZ], go(t, only, .7), .5);
      if (t >= out) p = move([SLOT, .08, RZ], at3(top), go(t, out, .65), 1.1);
      return p; };
    const state = t => {
      const O = {};
      O.ace = home(TOP_A, t, T6, IN1, ONLY1, OUT1);
      O.king = home(TOP_K, t, TAKE, IN2, GAP2, HOME2);
      // line 5: the king of spades might be the one just turned over
      if (t >= MIGHT && t < TAKE) { const k = go(t, MIGHT, .7) * (1 - go(t, T6 - .35, .5)); O.king = move(at3(TOP_K), [XS[3], .1, RZ], k, .9); }
      // the grid's last card goes up into the hand (ace), comes back, then goes up again (king)
      let last = at3(BACK), lastOn = true;
      if (t >= T6) { const k = go(t, T6, .6); last = move(at3(BACK), at3(TOP_A, .9), k, .8); lastOn = k < 1; }
      if (t >= OUT1) { const k = go(t, OUT1, .6); last = move(at3(TOP_A), at3(BACK), k, 1.2); lastOn = true; }
      if (t >= TAKE) { const k = go(t, TAKE, .6); last = move(at3(BACK), at3(TOP_K, .9), k, .8); lastOn = k < 1; }
      O.last = last; O.lastOn = lastOn; return O; };
    s.my = { state, T6, SH1, IN1, ONLY1, G1_, OUT1, TAKE, SH2, IN2, KS, GAP2, HOME2, MIGHT, GAPS };
    s.sfx.push(...N(4, i => ({ n: 'swish', t: w(2, 'turn') + i * .7, g: .35 })), { n: 'ding', t: w(2, 'king'), g: .4 }, { n: 'swish', t: MIGHT, g: .35 }, { n: 'slide', t: T6, g: .4 }, { n: 'paper', t: SH1, g: .5 }, { n: 'slide', t: ONLY1 + .5, g: .4 }, { n: 'ding', t: w(7, '1#2'), g: .5 }, { n: 'slide', t: TAKE, g: .4 }, { n: 'paper', t: SH2, g: .5 }, { n: 'slide', t: GAP2 + .5, g: .4 }, { n: 'ding', t: w(9, '1#2'), g: .5 });
    const own = guest(s, 'd', { from: 'left', x: 360, y: 640, h: 225, yaw: .18 });
    const held = G(card(CW, CH, ['K', 's'])); held.children[0].rotation.x = PI / 2; s.add(held);
    const AT = [0, 0, -.3];
    orbit(s, [[{ t: 0 }, { at: [0, 2.6, 3.4], el: 22, h: 8, fov: 30 }, 0], [{ t: 1.05 }, { at: AT, el: 62, h: 15.6, fov: 24 }, 1.4], [{ t: s.u[3].s - .82 }, { at: AT, el: 62, h: 15.8, fov: 24 }, .9], [{ t: T6 }, { at: AT, az: -13, el: 62, h: 17.4, fov: 24 }, 1.4], [{ t: OUT1 }, { at: AT, az: 13, el: 62, h: 17.4, fov: 24 }, 1.6], [{ t: HOME2 }, { at: AT, el: 62, h: 16.8, fov: 24 }, 1.2]], .05);
    return t => {
      own(t); const O = state(t);
      held.visible = t >= s.gst + .25; if (held.visible) place(s, t, held, { x: 660, y: 700, h: 250, unit: CH, up: 0, near: .5, roll: -.08 });
      // the deal: face down, then turned one at a time
      const shuf = a => (t >= a && t < a + 1.5) ? (t - a) / 1.5 : -1;
      const s1 = shuf(SH1), s2 = shuf(SH2), sq = s1 >= 0 ? s1 : s2;
      row.forEach((c, i) => {
        let up = cl((t - (w(2, 'turn') + i * Math.max(.3, (w(2, 'king') - w(2, 'turn')) / 3.3))) / .4), x = XS[i];
        for (const [a, b] of [[SH1, ONLY1], [SH2, GAP2]]) if (t >= a - .1 && t < b + .4) up = Math.max(1 - cl((t - a + .1) / .35), cl((t - b + .05) / .35));
        // a new shuffle: the three cards before the king change places
        const perm = t >= SH2 ? [1, 2, 0, 3] : t >= SH1 ? [2, 0, 1, 3] : [0, 1, 2, 3]; x = XS[perm[i]];
        c.position.set(x + (sq >= 0 ? sin(PI * sq) * (-x * .5) : 0), .03 + sin(PI * up) * .5 + (sq >= 0 ? .1 * i * sin(PI * sq) : 0), RZ); c.rotation.z = PI * (1 - eio(up)); c.visible = t > 2.0 || t < .1;
      });
      const r = rng('mix');
      small.forEach((c, i) => {
        const [x, z] = SM[i], j = Math.floor(r() * 47), [x2, z2] = SM[j], ph = r();
        let p = [x, 0, z]; if (i === 47) p = O.last;
        if (sq >= 0 && i < 47) { const q = sin(PI * cl(sq * 1.3 - ph * .3)); p = [lerp(x, x2, q), q * (.2 + ph * .5), lerp(z, z2, q)]; }
        c.position.set(...p); c.visible = i !== 47 || O.lastOn;
        if (i === 20 || i === 38) { const u = cl((t - KS - (i === 38 ? .25 : 0)) / .4) * (1 - cl((t - HOME2) / .4)); c.rotation.z = PI * (1 - eio(u)); c.position.y += sin(PI * u) * .4 + (u >= 1 ? .06 : 0); c.scale.setScalar(1 + eio(u)); }
      });
      ace.position.set(...O.ace); king.position.set(...O.king);
      const askA = t >= w(3, 'ace') - .2, askK = t >= w(3, 'king') - .2;
      ace.visible = askA; king.visible = askK && t < s.gst + .25;
      const marks = t >= SH1 + .2;
      const lit1 = Math.floor(cl((t - G1_) / Math.max(.5, ONLY1 - G1_ - .1)) * 52);
      bars.forEach((b, i) => { const gold = marks && (i === 4 ? t >= w(7, 'Only') && t < HOME2 + 9 : (t >= G1_ && t < ONLY1 && i < lit1)); b.off.visible = marks && !gold && !(sq >= 0); b.on.visible = gold && !(sq >= 0); });
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const tag = (txt, x, y, z, col, q, sz = 46, o = {}) => k.tag(txt, P([x, y, z]), col, { z: sz, k: q, ...o });
    const ring = (x, z, col, q, wd = CW, ht = CH, y = .1, dash) => { if (q <= 0) return; k.pts([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => P([x + a * (wd / 2 + .07), y, z + b * (ht / 2 + .07)])), col, 8, { close: 1, a: q, dash }); };
    if (past('2@turn') && !past(3)) tag('turned in this order', -1.2, 0, RZ - 1.3, 'w', on('2@turn', .3), 42);
    if (past('2@turn') && !past(3)) k.arrow(...P([-3.3, 0, RZ - .95]).slice(0, 2), ...P([1.2, 0, RZ - .95]).slice(0, 2), 'w', 8, { k: on('2@turn', 1.2) });
    if (past('2@king') && !past(5)) { ring(XS[3], RZ, 'g', on('2@king', .3)); tag('first king: stop', 1.2, 0, RZ - 2.1, 'g', past(3) ? 0 : on('2@king', .3), 44); }
    if (past('3@next') && !past(5)) { ring(SLOT, RZ, 'w', on('3@next', .3), CW, CH, .05, [16, 14]); tag('next?', SLOT, 0, RZ, 'w', on('3@next', .3), 46, { plain: true }); }
    if (past('3@ace') && !past(5)) tag('ace of spades', -3.0, 0, TZ, 'w', on('3@ace', .3), 36);
    if (past('3@king') && !past(5)) tag('king of spades', 3.0, 0, TZ, 'w', on('3@king', .3), 36);
    if (past(5) && !past(6)) { if (!past(m.MIGHT ? '5@might' : 5)) { ring(-1.45, TZ, 'g', on('5@ace', .3)); tag('most say this', -3.0, 0, TZ, 'g', on('5@ace', .3), 40); } else { tag('maybe this is it', 1.9, 0, TZ, 'g', on('5@turned', .3), 46); ring(XS[3], RZ, 'g', on('5@turned', .3), CW, CH, .2); } }
    // 52 gaps, one of them right
    if (t >= m.SH1 + .2 && t < m.ONLY1 + 9) {
      if (past('6@other') && !past(7)) tag(past('6@random') ? 'anywhere' : '51 cards', -2.2, 0, TZ, 'w', 1, 48);
      if (past('7@52') && !past(8)) tag(past('7@1#2') ? '1/52' : past('7@Only') ? '1 of 52' : '52 gaps', -2.2, 0, TZ, 'g', on('7@52', .3), 60);
    }
    if (past(7) && !past('8@Take') && past('7@Only+.6')) { ring(SLOT, RZ, 'g', on('7@Only+.6', .3), CW, CH, .14); }
    if (past('8@other') && !past(9)) tag('51 cards', 2.2, 0, TZ, 'w', 1, 48);
    if (past('9@3') && !past('9@1#2')) tag(past('9@only') ? '1 gap' : '3 kings', 2.2, 0, TZ, 'g', on('9@3', .3), 52);
    if (past('9@first') && !past('9@only')) { ring(XS[3], RZ, 'g', on('9@first', .3)); }
    if (past('9@only+.6') && !past(10)) ring(SLOT, RZ, 'g', on('9@only+.6', .3), CW, CH, .14);
    // the two answers, side by side
    if (past(8) && !past(11)) tag('1/52', -3.0, 0, TZ, 'g', on(8, .35), 60);
    if (past('9@1#2') && !past(11)) tag('1/52', past(10) ? 3.0 : 2.2, 0, TZ, 'g', on('9@1#2', .35), 60);
    if (past('10@neither') && !past(11)) { tag('=', 0, 0, TZ, 'g', on('10@neither', .35), 90); ring(-1.45, TZ, 'g', on('10@exactly', .3)); ring(1.45, TZ, 'g', on('10@exactly', .3)); }
  },
});
}
export default F;
