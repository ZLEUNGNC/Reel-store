// Noir: black and white with hard light, gold is the only colour (filter: noir). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, poly, texq, N, rod, rng, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, THREE } from '../../core/base2.mjs'; import { lesson, view, intro, plate, guest } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { noir } from '../../core/filters.mjs';
const LOOK = { sun: [.3, 1, .45], key: [1.45, 1.45, 1.45], sky: [.34, .34, .34], ground: [.14, .14, .14], back: [-.6, .1, -1], backc: [.5, .5, .5], bgt: [.04, .04, .04], bgb: [.06, .06, .06], bloom: 0, vig: 0, ao: .6, aor: .3, sat: 1 }; const F = {}; const GO = '#e9ae2a';
const SIGN = { bg: '#f4f1e8', c: '#08080a', c2: '#08080a', frame: '#1a1a1a', res: 640, fz: .09, lw: .78, ly: .4 };
// a camera that looks at a point from D away, el degrees up and az degrees round
const cam = (when, at, D, el = 0, az = 0, fov = 34, d = 1.2) => { const e = el * PI / 180, a = az * PI / 180; return [when, [at[0] + D * cos(e) * sin(a), at[1] + D * sin(e), at[2] + D * cos(e) * cos(a)], at, fov, d]; };
const words = (g, W, H, str, y, size, c = '#0a0a0a', font = 'InterX') => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.font = `${H * size}px ${font}`; g.fillText(str, W / 2, H * y, W * .92); };
// the sign hangs on the line from the camera to the scene, so the place is behind it from the first frame
const hang = (s, firm, title, at, D, el) => { const e = el * PI / 180, d = D - 11.8; return intro(s, plate(firm, title, 3.6, 2.25, SIGN), at[0], at[1] + d * sin(e), at[2] + d * cos(e), { rx: -e, up: 9 }); };
// a person standing in the scene until the quip takes them over
const stand = (p, x, y, z, sc, yaw = 0) => { p.root.visible = true; p.root.position.set(x, y, z); p.root.scale.setScalar(sc); p.root.rotation.set(0, yaw, 0); };

// ------------------------------------------------------------------ 383 · flip one coin. A chessboard of coins under a vault lamp; the six cuts are six cards over the board
const SQP = .68, CX = i => (i % 8 - 3.5) * SQP, CZ = i => (Math.floor(i / 8) - 3.5) * SQP;
const CUTS = [2, 1, 0, 5, 4, 3], KEY = 22, FIX = 42, TRY = 2;     // the key's square, the coin to flip, and a coin that only the second cut counts
const BOARD = (() => { const r = rng('qq383'); const h = N(64, () => r() < .5 ? 1 : 0); const par = () => h.reduce((a, v, i) => v ? a ^ i : a, 0); const c = par() ^ KEY ^ FIX; h[c] ^= 1; return h; })();
const inCut = (i, b) => (i >> b) & 1;
const PAR = f => BOARD.reduce((a, v, i) => (v ^ (f && i === FIX ? 1 : 0)) ? a ^ i : a, 0);
const coinFace = (letter, bg, fg) => texq(.6, .6, (g, W, H) => { g.fillStyle = bg; g.beginPath(); g.arc(W / 2, H / 2, W * .48, 0, TAU); g.fill(); g.strokeStyle = fg; g.lineWidth = W * .05; g.beginPath(); g.arc(W / 2, H / 2, W * .39, 0, TAU); g.stroke(); words(g, W, H, letter, .54, .58, fg); }, 0, 0, 0, 0, { res: 220, glow: 1, cut: true });
F.QQ383 = lesson({
  skin: SK.noir, n: 15, ask: 5, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'spy*.6', cy: [800, 890, 718], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@coin', '', '64 coins'], ['3@key', '', '1 key', 'g'], ['3@exactly', 'flip', '1 coin', 'g']],
  cast: { d: ['s4 h:crop/black t:suit/char/white/black l:char f:black mo:black hat:police nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], f: ['s2 h:curtain/brown t:hoodie/grey l:char f:white nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }] },
  acts: { 3: 'd:flat+point@shows', 4: 'f:think+chin@looks', 14: 'f:flat+point@point', 15: 'f:smug+shrug' },
  work: [['7@odd', 'odd heads: key in that half'], ['8@leaves', '6 cuts: 64 squares to {g|1}'], ['10@Only', 'one flip changed one count'], ['11@Flip', '1 coin fixes all the wrong ones']], answer: ['13@enough', 'one flip is always enough'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, '#0e0e0e', 0, -1.2, 0), R(6.3, .36, 6.3, '#8a8a8a', 0, -.46, 0, .1), B(5.7, .1, 5.7, '#111111', 0, -.14, 0), C(1.2, 1.6, .7, '#3a3a3a', 0, -1.1, 0, 24));
    s.add(...N(64, i => B(SQP - .03, .06, SQP - .03, (i % 8 + Math.floor(i / 8)) % 2 ? '#262626' : '#454545', CX(i), -.04, CZ(i))));
    const P = { h: coinFace('H', '#f4f2ea', '#141414'), t: coinFace('T', '#55534f', '#f4f2ea'), gh: coinFace('H', GO, '#141414'), dh: coinFace('H', '#77756f', '#1a1a1a'), dt: coinFace('T', '#2a2a2a', '#77756f') };
    const coins = N(64, i => { const faces = {}; const o = G(C(.29, .29, .09, '#9a988f', 0, -.045, 0, 20)); for (const k in P) { const m = P[k].clone(); m.rotation.x = -PI / 2; m.position.y = .052; o.add(m); faces[k] = m; } s.add(o); return { o, faces }; });
    const frame = c => G(...[-1, 1].flatMap(q => [B(SQP + .1, .1, .09, c, 0, 0, q * SQP / 2), B(.09, .1, SQP + .1, c, q * SQP / 2, 0, 0)]));
    const mark = frame(GO + '!'); s.add(mark);
    const key = G(T(.14, .05, GO + '!', -.19, .05, 0, 20).rx(PI / 2), B(.42, .08, .08, GO + '!', .14, .01, 0), B(.07, .08, .15, GO + '!', .3, .01, .1), B(.07, .08, .12, GO + '!', .17, .01, .08)); s.add(key);
    const cutLine = [G(B(.1, .1, 5.7, GO + '!')), G(B(5.7, .1, .1, GO + '!'))]; s.add(...cutLine);
    const at0 = [0, 0, 0];
    const k0 = hang(s, 'BLOOMBERG', 'Flip one coin #383', at0, 20, 42);
    view(s, [k0, cam({ t: .95 }, at0, 22, 48, -16, 34, 1.3), cam({ t: 2.6 }, at0, 20.5, 42, 0, 34, 1.3), cam(5, at0, 21, 46, 0, 34, 1), cam({ t: s.u[6].s - .82 }, at0, 27, 54, 0, 34, 1)], .08);
    const drop = w(2, 'coin', -.45), heads = w(2, 'heads', -.05), tails = w(2, 'tails', -.05), shows = w(3, 'shows', -.1), hide = w(3, 'key', -.2), demo = w(3, 'flip', -.1), walk = w(4, 'walks', -.5), lost = w(4, 'find', -.1);
    const cut = w(7, 'Cut', -.1), half = w(7, 'half#1', -.3), count = w(7, 'count', -.05), odd = w(7, 'odd', -.1), even = w(7, 'even', -.15);
    const six = w(8, '6', -.1), sq = w(8, '64', -.1), one = w(8, 'leaves', .1), find = w(8, 'find', -.1);
    const before = s.u[8].s, wrong = w(9, 'wrong', -.2), change = w(9, 'change', -.1), leave = w(9, 'leave', -.1);
    const first = w(10, 'first', -.3), right = w(10, 'right', -.1), second = w(10, 'second', -.2), wrong2 = w(10, 'wrong', -.1), notIn = w(10, "isn't", -.15), isIn = w(10, 'is', -.1), only = w(10, 'Only', -.1);
    const flipA = Math.max(isIn + .5, only - .6), same = s.u[10].s, every = w(11, 'every', -.15), none = w(11, 'none', -.15), flip = w(11, 'Flip', -.05);
    const cnt6 = w(12, '6', -.5), walk2 = w(12, 'walks', -.1), found = w(12, 'key', -.15);
    const step = Math.max(.12, (sq - six) / 6), st2 = (walk2 - cnt6) / 6, cutStep = Math.max(.2, (one - sq - .2) / 6);
    s.my = { heads, tails, cut, half, count, odd, even, six, sq, one, find, before, wrong, change, leave, first, right, second, wrong2, notIn, isIn, only, flipA, same, every, none, flip, cnt6, walk2, found, step, st2, cutStep, m: -1, hi: -1, ncount: 0 };
    s.sfx.push(...N(8, i => ({ n: 'coin', t: drop + i * .1, g: .18 })), { n: 'coin', t: demo, g: .5 }, { n: 'swish', t: cut, g: .4 }, ...N(6, i => ({ n: 'tick', t: six + i * step, g: .45 })), ...N(6, i => ({ n: 'click', t: sq + .2 + i * cutStep, g: .35 })), { n: 'coin', t: flipA, g: .6 }, { n: 'coin', t: flip, g: .7 }, ...N(6, i => ({ n: 'tick', t: cnt6 + i * st2, g: .45 })), { n: 'ding', t: found, g: .45 });
    const quip = guest(s, 'f', { from: 'below', x: 520, y: 600, h: 225 });
    return t => {
      const M = s.my;
      // which squares are lit right now (null = the whole board)
      let hi = -1, counting = false, lit = null;
      const half_ = b => i => !!inCut(i, b);
      if (t > half && t < six) { hi = 2; counting = t > count && t < even; lit = half_(2); if (t > even && t < even + 1.3) lit = i => !inCut(i, 2); }
      if (t > six && t < sq) { hi = CUTS[Math.min(5, Math.floor((t - six) / step))]; lit = half_(hi); }
      // six halvings, one after another, down to the key's square
      if (t > sq && t < before) { const n = t < sq + .2 ? 0 : Math.min(6, Math.floor((t - sq - .2) / cutStep) + 1); M.n = n; if (n) { lit = i => CUTS.slice(0, n).every(b => inCut(i, b) === inCut(KEY, b)); hi = CUTS[n - 1]; } }
      // the worked example: first half, second half, the quarter outside one and inside the other
      if (t > first && t < second) { lit = half_(2); hi = 2; }
      if (t > second && t < notIn) { lit = half_(1); hi = 1; }
      if (t > notIn && t < same) { lit = t < isIn ? i => !inCut(i, 2) : i => !inCut(i, 2) && !!inCut(i, 1); hi = t < isIn ? 2 : 1; }
      // all six: keep the squares in every wrong half, then throw out the ones in a right half
      if (t > every && t < flip) { const W_ = [1, 5, 3], R_ = [2, 0, 4]; const nw = t < none ? Math.min(3, 1 + Math.floor((t - every) / Math.max(.2, (none - every) / 3))) : 3, nr = t < none ? 0 : Math.min(3, 1 + Math.floor((t - none) / .3)); M.left = 64 >> (nw + nr); lit = i => W_.slice(0, nw).every(b => inCut(i, b)) && R_.slice(0, nr).every(b => !inCut(i, b)); }
      if (t > cnt6 && t < walk2) { hi = CUTS[Math.min(5, Math.floor((t - cnt6) / st2))]; counting = true; lit = half_(hi); }
      M.hi = hi;
      // the try-out coin is flipped and later put back; the real one stays
      const tried = t > flipA + .27 && t < same + .2, flipped = t > flip + .27;
      const heads_ = i => BOARD[i] ^ ((flipped && i === FIX) || (tried && i === TRY) ? 1 : 0);
      // the heads in the half, in reading order
      const inH = N(64, i => i).filter(i => hi >= 0 && inCut(i, hi) && heads_(i));
      const nLit = hi === 2 && t < six ? (t > odd ? inH.length : Math.floor(inH.length * cl((t - count) / Math.max(.3, odd - count - .1)))) : inH.length;
      M.ncount = nLit; M.total = inH.length;
      coins.forEach(({ o, faces }, i) => {
        const q = cl((t - drop - ((i % 8) + Math.floor(i / 8)) * .07) / .35); let y = .06 + 1.6 * (1 - q) ** 2, rx = 0, h = BOARD[i];
        if (BOARD[i] && t > heads && t < heads + .6) y += .3 * sin(PI * cl((t - heads) / .6)); if (!BOARD[i] && t > tails && t < tails + .6) y += .3 * sin(PI * cl((t - tails) / .6));
        // a try-out flip that is put back, then the real one
        if (i === 27) { const a = cl((t - demo) / .45), b = cl((t - demo - .8) / .45), p = a + b; if (p > 0 && p < 2) { rx = p * PI; y += .9 * abs(sin(p * PI)); h = BOARD[i]; rx = p * PI; } }
        if (i === FIX) { const p = cl((t - flip) / .55); if (p > 0 && p < 1) { y += 1.3 * sin(PI * p); rx = p < .5 ? p * PI : p * PI - PI; } if (p > .5) h = BOARD[i] ^ 1; }
        if (i === TRY) { for (const t0 of [flipA, same]) { const p = cl((t - t0) / .55); if (p > 0 && p < 1) { y += 1.2 * sin(PI * p); rx = p < .5 ? p * PI : p * PI - PI; } } h = heads_(i); }
        if (i === 27 && rx) { const p = rx / PI; h = (p > .5 && p < 1.5) ? BOARD[i] ^ 1 : BOARD[i]; rx = (p - Math.round(p)) * PI; }
        if (i === KEY) y += .75 * (eio((t - hide) / .3) * (1 - eio((t - hide - .8) / .3)) + eio((t - found) / .45));
        const dim = lit ? !lit(i) : false, gold = !dim && counting && h && inH.indexOf(i) >= 0 && inH.indexOf(i) < nLit;
        const k = dim ? (h ? 'dh' : 'dt') : gold || (i === FIX && t > flip && t < cnt6) || (i === TRY && t > flipA && t < same) || (!dim && t > sq + .2 + 5 * cutStep && t < before && i === KEY) || (!dim && t > none + .9 && t < flip && i === FIX) ? (h ? 'gh' : 't') : h ? 'h' : 't';
        for (const n in faces) faces[n].visible = n === k;
        o.visible = q > 0; o.position.set(CX(i), y, CZ(i)); o.rotation.x = rx;
      });
      // the key: shown, slid under its coin, seen again once only its square is left, found
      const shown = t > shows && t < hide + 1.1, back_ = t > found;
      const peek = t > find && t < before;
      key.visible = shown || back_ || peek;
      if (shown) { const u = eio((t - hide - .25) / .5); key.position.set(CX(KEY), lerp(1.25 + .08 * sin(t * 3), .02, u), CZ(KEY)); key.scale.setScalar(lerp(1.9, 1, u) * Math.max(.01, back(cl((t - shows) / .35)))); }
      if (peek) { key.position.set(CX(KEY), .7, CZ(KEY)); key.scale.setScalar(1.5 * Math.max(.01, back(cl((t - find) / .3)))); }
      if (back_) { key.position.set(CX(KEY), .1 + .4 * eo((t - found - .2) / .5), CZ(KEY)); key.scale.setScalar(1.6); }
      // the gold square
      let m = -1; if (t > shows && t < walk) m = KEY;
      if (t > demo - .1 && t < demo + 1.4) m = 27;
      if (t > sq + .2 + 5 * cutStep && t < before) m = KEY;
      if (t > flipA - .3 && t < same) m = TRY;
      if (t > none + .9 && t < cnt6) m = FIX;
      if (t > found) m = KEY;
      M.m = m; mark.visible = m >= 0; if (m >= 0) mark.position.set(CX(m), .02, CZ(m));
      // the line the board is cut along
      let cl_ = -1; if (t > cut && t < six) cl_ = 2; else if (t > six && t < before) cl_ = hi; else if (t > first && t < same) cl_ = hi; else if (t > cnt6 && t < walk2) cl_ = hi;
      cutLine[0].visible = cl_ === 2; cutLine[1].visible = cl_ === 5;
      // guard and friend, standing behind the board until the question is read
      quip(t);
      const d = s.P.d, f = s.P.f; const gone = s.u[5].s - .1;
      d.root.visible = false;
      if (t > 2.1 && t < gone) stand(d, -1.75, -.6, -3.7, 1.5, .25);
      if (t < s.gst) { f.root.visible = false; const e = eo((t - walk) / 1); if (t > walk && t < gone) stand(f, lerp(6, 1.75, e), -.6 + .08 * abs(sin(e * 14)) * (1 - e), -3.7, 1.5, -.25); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, at, g } = k, M = s.my;
    if (past(3) && t < M.cut) {
      if (past('3@shows') && t < s.u[3].s) k.tag('key here', P([CX(KEY), 2.1, CZ(KEY)]), 'g', { k: on('3@shows', .25), z: 56 });
      if (past('3@flip') && !past(4)) k.tag('flip 1', P([CX(27), 1.7, CZ(27)]), 'w', { k: on('3@flip', .25), z: 54 });
      if (past('4@find') && !past(5)) k.tag('where is it?', P([0, .6, 0]), 'g', { k: on('4@find', .25), z: 64 });
    }
    // a little picture of one cut: the counted half is the pale one
    const icon = (b, x, y, r, lit) => { g.save(); g.fillStyle = '#1c1c1c'; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.fillStyle = lit ? '#ffc02e' : '#d9d7cf';
      for (let c = 0; c < 8; c++) if (b < 3) { if (inCut(c, b)) g.fillRect(x - r + c * r / 4, y - r, r / 4 + .5, 2 * r); } else if (inCut(c * 8, b)) g.fillRect(x - r, y - r + c * r / 4, 2 * r, r / 4 + .5);
      g.strokeStyle = lit ? '#ffc02e' : '#f4f2ea'; g.lineWidth = lit ? 7 : 3; g.strokeRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
    // line 7: one cut, one count, what it means
    if (M.hi === 2 && t > M.count && t < M.six) {
      const str = t > M.even ? (t < M.even + 1.3 ? 'even: key is over here' : 'odd: key is in this half') : t > M.odd + .7 ? 'odd: key is in this half' : t > M.odd ? `${M.total} heads: ${M.total % 2 ? 'odd' : 'even'}` : `${M.ncount} heads`;
      const left = t > M.even && t < M.even + 1.3;
      k.tag(str, [left ? 400 : 640, 345], 'g', { z: 56 });
    }
    // the six cuts, then how few squares are left
    const row = (born, judge) => CUTS.forEach((b, j) => {
      const t0 = born(j); if (t < t0) return; const x = 540 + (j - 2.5) * 156, y = 330;
      icon(b, x, y, 46 * Math.max(.3, back(cl((t - t0) / .25))), M.hi === b);
      if (judge) judge(b, x, y, j);
    });
    if (t > M.six && t < M.before) {
      row(j => M.six + j * M.step);
      if (t > M.sq) k.tag(M.n >= 6 ? 'only 1 square left' : `${64 >> (M.n || 0)} squares left`, [540, 440], 'g', { z: 54 });
    }
    // which of the six answers are wrong
    const flipped = t > M.flip + .27;
    const judge = (b, x, y) => { const bad = inCut(FIX, b) && !flipped, pulse = bad ? (t > M.change && t < M.leave) : (t > M.leave && t < M.leave + .9);
      if (bad) k.cross(x, y + 100, pulse ? 40 : 28, 'w', cl((t - M.wrong) / .3), 14); else k.tick(x, y + 100, pulse ? 40 : 28, 'g', cl((t - (inCut(FIX, b) ? M.flip + .27 : M.wrong)) / .3), 14); };
    if (t > M.before && t < M.first) { row(() => M.before, t > M.wrong ? judge : null); if (t > M.change) k.tag(t > M.leave ? 'leave the right ones' : 'change the wrong ones', [540, 500], t > M.leave ? 'g' : 'w', { z: 48 }); }
    // the example with two cuts
    if (t > M.first && t < M.same) {
      const tried = t > M.flipA + .4;
      [[2, 300, '1st cut', M.first, M.right], [1, 670, '2nd cut', M.second, M.wrong2]].forEach(([b, x, name, t0, tj], j) => {
        if (t < t0) return; icon(b, x, 392, 50, M.hi === b && t < M.notIn); k.tag(name, [x, 308], 'w', { z: 44 });
        if (j === 1 && !tried) k.cross(x + 112, 392, 34, 'w', cl((t - tj) / .3), 15); else k.tick(x + 112, 392, 36, 'g', cl((t - (j ? M.flipA + .4 : tj)) / .3), 15);
      });
      if (t > M.notIn && t < M.flipA + .5) k.tag(t > M.isIn ? 'flip a coin here' : 'not in the 1st half', P([t > M.isIn ? CX(5) + .3 : CX(1) + .3, .5, CZ(34)]), 'g', { z: 52 });
      if (t > M.only) k.tag('only the 2nd count changes', [540, 500], 'g', { k: on('10@Only', .25), z: 46 });
    }
    // all six, one square
    if (t > M.same && t < M.cnt6) {
      row(() => M.same, judge);
      if (t > M.every && t < M.flip) k.tag(M.left === 1 ? 'exactly 1 square' : `${M.left} squares fit`, [540, 500], 'g', { z: 52 });
      if (flipped) k.tag('all 6 right', [540, 500], 'g', { k: cl((t - M.flip - .27) / .25), z: 56 });
    }
    // the friend reads all six
    if (t > M.cnt6 && t < s.gst - .1) row(j => M.cnt6 + j * M.st2 * .2, (b, x, y, j) => { if (t > M.cnt6 + (j + .6) * M.st2) k.tag(inCut(KEY, b) ? 'odd' : 'even', [x, y + 90], 'g', { z: 44 }); });
    if (past('11@Flip') && !past(12)) k.tag('this one', P([CX(FIX), 1.5, CZ(FIX)]), 'g', { k: on('11@Flip', .25), z: 56 });
    if (t > M.found && !past(14)) k.tag('the key', P([CX(KEY), .5, CZ(KEY) + 1.1]), 'g', { k: cl((t - M.found) / .25), z: 60 });
  },
});

// ------------------------------------------------------------------ 417 · two padlocks. Two front doors on a wet street at night, the box going between them and a gloved hand waiting in the middle
const padlock = c => { const sh = T(.17, .05, '#d9d7cf', 0, .36, 0, 20, undefined, PI), legs = G(...[-1, 1].map(q => B(.1, .14, .1, '#d9d7cf', q * .17, .24, 0))); const top = G(sh, legs); const o = G(R(.56, .42, .2, c, 0, -.14, 0, .07), top, S(.05, '#0a0a0a', 0, .1, .11, 1), B(.04, .12, .02, '#0a0a0a', 0, -.04, .105)); o.top = top; return o; };
const bigKey = c => G(T(.2, .065, c, -.32, 0, 0, 24), B(.6, .1, .1, c, .16, -.05, 0), B(.1, .2, .1, c, .41, -.22, 0), B(.09, .14, .1, c, .23, -.17, 0));
F.QQ417 = lesson({
  skin: SK.noir, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'heist*.6', cy: [820, 900, 655], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@valuable', 'unlocked:', 'stolen'], ['3@padlock', 'you:', 'lock + key'], ['3@different', 'friend:', 'lock + key', 'g']],
  cast: { a: ['s1 h:crop/black t:tee/white l:char f:black nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], b: ['s1 h:long/brown t:tee/grey l:char f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'rest' }], p: ['s1 h:bob/black t:shirt/white l:char f:black lash hat:cap/black nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] },
  acts: { 6: 'b:worry+shrug@open', 8: 'b:think+chin@open', 10: 'b:happy+cheer@key', 12: 'p:flat+rub', 13: 'p:smug+hips' },
  work: [['7@lock', 'send it locked, keep your key'], ['8@own', 'friend adds their padlock'], ['9@take', 'you take yours off'], ['10@only', 'friend unlocks theirs']], answer: ['11@never', 'locked the whole way'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 24, '#1e1e1e', 0, -.2, 0), B(20, 10, .2, '#2a2a2a', 0, 0, -1.5), ...N(14, i => B(20, .03, .02, '#1c1c1c', 0, .35 + i * .42, -1.39)));
    for (const q of [-1, 1]) s.add(G(B(1.75, 3.25, .1, '#c4c2ba', 0, 0, 0), B(1.45, 3.05, .14, q < 0 ? '#4a4a4a' : '#3a3a3a', 0, 0, .02), ...[.35, 1.75].flatMap(y => [B(1, 1, .04, '#2c2c2c', 0, y, .1)]), S(.08, GO, -q * .5, 1.55, .18, 2), B(2, .14, .7, '#8a8a8a', 0, 0, .35), S(.16, '#ffffff!', 0, 4.45, .2, 2)).at(q * 2.25, 0, -1.3));
    const rain = N(46, i => { const r = rng('rain' + i), o = rod([0, 0, 0], [-.05, -.32, 0], .008, '#77756f'); s.add(o); return { o, x: -4.5 + r() * 9, y: r() * 6, z: -1.2 + r() * .5, v: 7 + r() * 3 }; });
    // the box, open lid, two hasps
    const BW = 2.3, BH = 1.1, box = G(B(BW, .12, 1, '#8a8a8a', 0, 0, 0), B(BW, BH, .1, '#9a988f', 0, .06, .47), B(BW, BH, .1, '#6a6a6a', 0, .06, -.47), ...[-1, 1].map(q => B(.1, BH, .9, '#77756f', q * (BW / 2 - .05), .06, 0)), ...[-.56, .56].map(x => B(.2, .34, .04, '#1a1a1a', x, BH - .26, .53)));
    const lid = G(B(BW + .08, .2, 1.08, '#c4c2ba', 0, 0, .54), ...[-.56, .56].map(x => B(.2, .18, .04, '#1a1a1a', x, -.06, 1.09))); lid.position.set(0, BH + .06, -.54); box.add(lid);
    const gem = G(S(.34, GO + '!', 0, 0, 0, 0), S(.2, '#fff0c0!', -.08, .1, .2, 0)); gem.position.set(0, .7, 0); box.add(gem);
    const mine = padlock('#f4f2ea'), theirs = padlock(GO); box.add(mine, theirs);
    const stamps = N(3, i => { const o = G(B(.3, .34, .02, GO + '!', 0, -.17, 0), B(.2, .23, .025, '#1a1a1a', 0, -.115, 0), S(.06, GO + '!', 0, 0, .03, 1)); o.position.set((i - 1) * .34, .26, .545); box.add(o); return o; });
    s.add(box);
    const kA = bigKey('#f4f2ea'), kB = bigKey(GO), copy = bigKey('#77756f'); s.add(kA, kB, copy);
    const hand = G(R(.62, .7, .22, '#0c0c0c', 0, -.35, 0, .12), ...N(4, i => R(.13, .55, .18, '#0c0c0c', -.22 + i * .15, -.82, 0, .06)), R(.14, .4, .18, '#0c0c0c', .36, -.5, 0, .06), R(.72, .2, .28, '#f4f2ea', 0, .3, 0, .05), R(.8, 2.4, .34, '#4a4a4a', 0, .48, 0, .1)); s.add(hand);
    const at0 = [0, 1.55, 0];
    const k0 = hang(s, 'KEARNEY', 'Two padlocks #417', at0, 21, 8);
    view(s, [k0, cam({ t: .95 }, at0, 23, 14, -18, 34, 1.3), cam({ t: 2.6 }, at0, 20.5, 9, 0, 34, 1.3), cam(4, at0, 21, 9, 0, 34, 1), cam({ t: s.u[5].s - .82 }, at0, 21.5, 9, 0, 34, 1)], .08);
    const L = -1.3, Rr = 1.3;
    const gemIn = w(2, 'valuable', -.6), shutA = w(2, 'valuable', .5), go0 = w(2, 'box', -.1), grab0 = w(2, 'somebody', -.15), open0 = w(2, 'open', -.05), home0 = s.u[2].s - .1;
    const lk1 = w(6, 'lock', -.1), go1 = w(6, 'friend', -.45), no1 = w(6, 'open', -.1), post = w(6, 'post', -.15), grab1 = w(6, 'somebody', -.15), cp = w(6, 'copy', -.05), reset = s.u[6].s - .15;
    const lk2 = w(7, 'lock', -.05), go2 = w(7, 'send', -.05), without = w(7, 'Without', -.1);
    const no2 = w(8, 'open', -.1), lk3 = w(8, 'own', -.2), go3 = w(8, 'send', -.05);
    const off1 = w(9, 'take', 0), safe = w(9, 'safe', -.2), go4 = w(9, 'send', -.05);
    const useB = w(10, 'key', -.4), off2 = w(10, 'that', .1);
    const TRIPS = [[go0, 1, L, 0], [home0, .6, 0, L], [go1, .9, L, Rr], [reset, .5, Rr, L], [go2, 1.3, L, Rr], [go3, 1.2, Rr, L], [go4, 1.2, L, Rr]];
    s.my = { grab0, no1, cp, without, no2, safe, gemIn, go2, go3, go4, x: L };
    s.sfx.push({ n: 'click', t: lk1, g: .8 }, { n: 'click', t: lk2, g: .8 }, { n: 'click', t: lk3, g: .8 }, { n: 'click', t: off1 + .2, g: .8 }, { n: 'click', t: off2, g: .8 }, ...[go0, go1, go2, go3, go4].map(t => ({ n: 'swish', t, g: .35 })), { n: 'creak', t: open0, g: .4 }, { n: 'wrong', t: no1, g: .25 }, { n: 'wrong', t: safe + .5, g: .25 }, { n: 'ding', t: off2 + .3, g: .45 });
    const quip = guest(s, 'p', { from: 'below', x: 470, y: 600, h: 225 });
    return t => {
      rain.forEach(o => { const y = 6 - ((o.y + t * o.v) % 6); o.o.position.set(o.x - (6 - y) * .1, y, o.z); });
      let x = L, moving = 0, dir = 1; for (const [a, d, p, q] of TRIPS) if (t >= a) { x = lerp(p, q, eio((t - a) / d)); moving = t < a + d ? 1 : 0; dir = q > p ? 1 : -1; }
      s.my.x = x; const by = .3 + (moving ? .08 * abs(sin(t * 11)) : 0);
      box.position.set(x, by, .9);
      // lid and jewel
      const open = (1 - eio((t - shutA) / .35)) + eio((t - open0) / .3) * (1 - eio((t - home0) / .3)) + eio((t - off2 - .25) / .45);
      lid.rotation.x = -1.9 * cl(open); gem.visible = t > gemIn && open > .05; gem.position.y = .75 + 2.2 * (1 - eo((t - gemIn) / .5)) + .55 * eio((t - off2 - .4) / .5); gem.rotation.y = t * 1.5;
      // the two padlocks: snap shut from above, lift off
      const put = (o, on, off, hx) => { const a = cl((t - on) / .3), b = off ? eio((t - off) / .5) : 0; o.visible = t > on - .01 && b < 1; o.position.set(hx + (hx < 0 ? -1 : 1) * .9 * b, BH - .42 + .9 * (1 - eo(a)) + 1.2 * b, .66); o.top.position.y = .12 * (1 - cl((t - on - .25) / .1)) + .12 * cl(b * 5); o.scale.setScalar(1.15); };
      if (t < reset + .3) put(mine, lk1, reset, -.56); else put(mine, lk2, off1 + .2, -.56);
      put(theirs, lk3, off2, .56);
      // before they're on the box, each padlock sits by its owner
      const p3 = w(3, 'padlock', -.1), p3b = w(3, 'padlock#2', -.1);
      if (t > p3 && t < lk1) { mine.visible = true; mine.position.set(-2.4 - x, 3 - by, .2); mine.scale.setScalar(1.3 * Math.max(.01, back(cl((t - p3) / .35)))); mine.top.position.y = .12; }
      if (t > p3b && t < lk3 - .01) { theirs.visible = true; theirs.position.set(2.4 - x, 3 - by, .2); theirs.scale.setScalar(1.3 * Math.max(.01, back(cl((t - p3b) / .35)))); theirs.top.position.y = .12; }
      stamps.forEach((o, i) => o.visible = t > [go2, go3, go4][i]);
      // keys
      const kA0 = w(3, 'key', -.1), kB0 = w(3, 'key#2', -.1);
      kA.visible = t > kA0; kB.visible = t > kB0; kA.position.set(-2.2, 3.72, .5); kB.position.set(2.2, 3.72, .5); kA.scale.setScalar(Math.max(.01, back(cl((t - kA0) / .35)))); kB.scale.setScalar(Math.max(.01, back(cl((t - kB0) / .35))));
      if (t > post && t < reset) { const e = eio((t - post) / .6); kA.position.set(lerp(-2.2, 0, e), lerp(3.72, 2.45, e), 1.2); }
      copy.visible = t > cp && t < reset; copy.position.set(.15 + .5 * eo((t - cp) / .4), 2.45 - .65 * eo((t - cp) / .4), 1.25);
      { const e = eio((t - off1) / .3) * (1 - eio((t - off1 - .6) / .4)); if (e > 0) kA.position.set(lerp(-2.2, x - .56, e), lerp(3.72, by + .55, e), lerp(.5, 1.8, e)); }
      { const e = eio((t - useB) / .5) * (1 - eio((t - off2 - .4) / .4)); if (e > 0) kB.position.set(lerp(2.2, x + .56, e), lerp(3.72, by + .55, e), lerp(.5, 1.8, e)); }
      // the hand in the middle
      const reach = (a, b) => eio((t - a) / .4) * (1 - eio((t - b) / .35)); const h0 = reach(grab0, home0 - .15), h1 = reach(grab1, cp + .7), h2 = reach(safe, safe + .9), h = Math.max(h0, h1, h2);
      hand.visible = h > 0; hand.position.set(.1 + .08 * sin(t * 9) * h, lerp(6.5, h1 > 0 ? 3.45 : 2.45, h), h1 > 0 ? 1.1 : 1.35); hand.rotation.z = .18;
      // people
      quip(t);
      stand(s.P.a, -2.75, 0, -.35, 1.45, .2); stand(s.P.b, 2.75, 0, -.35, 1.45, -.2);
      if (t >= s.gst) { s.P.a.root.visible = s.P.b.root.visible = false; } else { s.P.p.root.visible = false; if (moving) stand(s.P.p, x, .08 * abs(sin(t * 11)), -.1, 1.45, dir * .3); }
    };
  },
  draw(k) {
    const { t, s, on, past, P } = k, M = s.my, p = (x, y, z = 1) => P([x, y, z]), over = y => p(M.x, y);
    if (past('2@locked') && !past(3)) k.tag('not locked', over(2.6), 'w', { k: on('2@locked', .25), z: 56 });
    if (past('3@padlock') && !past(4)) { k.tag('yours', p(-2.1, 4.25, .5), 'w', { k: on('3@padlock', .25), z: 50 }); if (past('3@friend')) k.tag('theirs', p(2.1, 4.25, .5), 'g', { k: on('3@friend', .25), z: 50 }); }
    if (t > M.no1 && !past('6@post')) { k.cross(...p(M.x, .9, 1.6), 90, 'w', cl((t - M.no1) / .3), 18); k.tag('no key: stuck', over(2.45), 'w', { k: cl((t - M.no1) / .25), z: 50 }); }
    if (t > M.cp && !past(7)) k.tag('copied', p(.7, 1.25, 1.25), 'w', { k: cl((t - M.cp) / .25), z: 54 });
    if (t > M.without && !past(8)) k.tag('key stays home', p(-1.4, 2.6), 'g', { k: cl((t - M.without) / .25), z: 50 });
    if (past('8@open') && t < s.wt(8, 'own')) k.cross(...p(M.x, .9, 1.6), 90, 'w', on('8@open', .3), 18);
    if (past('8@next') && !past('8@send')) k.tag('2 padlocks', over(2.5), 'g', { k: on('8@next', .25), z: 56 });
    if (t > M.safe + .5 && t < M.go4) k.tag('still locked', p(-1.3, 2.5), 'g', { k: cl((t - M.safe - .5) / .25), z: 54 });
    if (past('10@only') && !past('10@key')) k.tag('only theirs', over(2.5), 'g', { k: on('10@only', .25), z: 54 });
    if (past('11@there') && !past(12)) {
      [['11@there', 1, 3.3, '1. there'], ['11@back', -1, 2.6, '2. back'], ['11@there#2', 1, 1.9, '3. there again']].forEach(([wd, d, y, str]) => { if (!past(wd)) return; const a = p(-1.6 * d, y), b = p(1.6 * d, y); k.arrow(a[0], a[1], b[0], b[1], 'g', 12, { k: on(wd, .45) }); k.tag(str, [540, a[1] - 34], 'w', { k: on(wd, .3), z: 46 }); });
    }
    if (t > M.go2 && !past(12)) { const n = t > M.go4 ? 3 : t > M.go3 ? 2 : 1; if (!past(11)) k.tag(`trip ${n}`, p(M.x, -.12, 1.4), 'w', { z: 46 }); }
  },
});

// ------------------------------------------------------------------ 14 · gloves in the dark. A drawer by torchlight; the unlucky gloves pile up in two rows behind it
const HANDPTS = [[-.28, -.62], [.28, -.62], [.3, -.2], [.55, .02], [.62, .2], [.5, .27], [.33, .12], [.34, .52], [.23, .56], [.17, .2], [.16, .66], [.04, .69], [-.01, .2], [-.05, .68], [-.17, .66], [-.18, .2], [-.23, .52], [-.34, .5], [-.35, -.05]];
const letter = (ch, c) => { const m = texq(.56, .56, (g, W, H) => words(g, W, H, ch, .54, .9, c), 0, 0, 0, 0, { res: 220, glow: 1, cut: true }); m.rotation.x = -PI / 2; m.position.set(0, .12, .14); return m; };
const glove = (right, gold) => { const pts = HANDPTS.map(([x, y]) => [right ? -x : x, y]); const rim = poly(pts, .05, gold ? '#3a2a08' : '#f4f2ea').rx(-PI / 2).sc(1.13, 1.1, 1); rim.position.y = -.015; const body = poly(pts, .1, gold ? GO : '#1c1c1c').rx(-PI / 2); body.position.y = .04; const lt = letter(right ? 'R' : 'L', gold ? '#141414' : '#f4f2ea'); return G(rim, body, lt, B(.56, .03, .1, gold ? '#3a2a08' : '#f4f2ea', 0, .08, .5)); };
const sock = gold => G(poly([[-.2, .6], [.2, .6], [.2, -.12], [.52, -.3], [.46, -.56], [.14, -.56], [-.2, -.3]], .05, gold ? '#3a2a08' : '#f4f2ea').rx(-PI / 2).sc(1.14, 1.1, 1).at(0, -.03, 0), poly([[-.2, .6], [.2, .6], [.2, -.12], [.52, -.3], [.46, -.56], [.14, -.56], [-.2, -.3]], .1, gold ? GO : '#1c1c1c').rx(-PI / 2), B(.44, .04, .14, '#f4f2ea', 0, .06, -.52));
F.QQ14 = lesson({
  skin: SK.noir, n: 12, ask: 4, feats: ['Brainteasers', 'Mental maths', 'Interview questions'], mood: 'stage', look: LOOK, post: noir, music: 'waltz*.5', cy: [810, 900, 650], y0: 992, rowZ: 45, rowH: 63,
  facts: [['2@black', '', '10 black pairs'], ['2@brown', '', '10 brown pairs', 'g'], ['3@same', 'need:', 'same colour L + R']],
  cast: { v: ['s1 h:pigtails/black t:puffer/grey l:char f:black lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold' }] }, hold0: { v: 'torch' }, acts: { 11: 'v:sus+hold', 12: 'v:flat+hold' },
  work: [['7@worst', 'worst luck: only left gloves'], ['8@20', '10 black + 10 brown = {g|20} L'], ['9@except', 'only right gloves remain'], ['10@21', 'next one must match: {g|20 + 1}']], answer: ['10@21#1', 'take out 21 gloves'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(40, .2, 30, '#181818', 0, -1.9, 0));
    // the chest of drawers, with its top drawer pulled out
    const drawer = G(B(5.9, .1, 2.7, '#b9b7af', 0, -.3, 0), ...[-1, 1].map(q => B(.16, .5, 2.9, '#6a6a6a', q * 3.02, -.3, 0)), B(5.9, .5, .16, '#6a6a6a', 0, -.3, -1.4), B(6.2, .75, .2, '#8a8a8a', 0, -.45, 1.45), S(.13, GO, -.9, -.08, 1.62, 2), S(.13, GO, .9, -.08, 1.62, 2)); s.add(drawer);
    s.add(B(6.5, 1.5, 2.6, '#3a3a3a', 0, -1.9, -.4));
    const torch = G(C(.05, .05, .3, '#c4c2ba', 0, -.12, 0, 14), C(.1, .06, .12, '#c4c2ba', 0, .18, 0, 14), S(.085, '#fff6d0!', 0, .31, 0, 1)); s.prop('torch', torch, [0, 0, .06, 1.1, 0, 0]);
    const DZ = .5, r = rng('qq14');
    // forty gloves, jumbled; j < 10 in each set of ten: black left, brown left, black right, brown right
    const spots = N(40, i => [(i % 10 - 4.5) * .55 + (r() - .5) * .22, Math.floor(i / 10) * .5 - .75 + (r() - .5) * .2, (r() - .5) * 1.9, r() * .1]); for (let i = 39; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
    const gl = N(40, i => { const kind = Math.floor(i / 10), j = i % 10, o = glove(kind >= 2, kind % 2 === 1); s.add(o); return { o, kind, j, m: spots[i] }; });
    const demo = [glove(false, false), glove(true, false)], two = [glove(false, false), glove(false, true)]; s.add(...demo, ...two);
    const socks = [sock(false), sock(true), sock(false)]; s.add(...socks);
    const halo = G(...[-1, 1].flatMap(q => [B(1.55, .08, .09, GO + '!', 0, 0, q * .5), B(.09, .08, 1.09, GO + '!', q * .76, 0, 0)])); s.add(halo);
    const at0 = [0, 0, -.35];
    const k0 = hang(s, 'NOMURA', 'Gloves in the dark #14', at0, 20, 52);
    view(s, [k0, cam({ t: .95 }, at0, 23, 56, -16, 34, 1.3), cam({ t: 2.6 }, at0, 20.5, 52, 0, 34, 1.3), cam(4, at0, 20.5, 56, 0, 34, 1), cam({ t: s.u[5].s - .82 }, [0, 0, -1.05], 24, 62, 0, 34, 1)], .08);
    const dark = w(2, 'out', -.1), dOpen = w(2, 'drawer', -.3), black = w(2, 'black', -.25), brown = w(2, 'brown', -.25), mix = w(2, 'mixed', -.2);
    const need = w(3, '2', -.1), lft = w(3, 'left', -.1), rgt = w(3, 'right', -.1);
    const socks0 = w(6, 'socks', -.15), three = w(6, '3', -.1), glv = w(6, 'glove', -.15), sortT = s.u[5].s + .1;
    // when each left glove comes out: three one at a time, then the rest of the black ones, then the brown
    const one = [w(7, 'left', -.25), w(7, 'another', -.15), w(7, 'another#2', -.15)], k8 = w(8, '10', -.1), k8b = w(8, '10#2', -.1), k8e = w(8, '20', -.1);
    const out = N(20, i => i < 3 ? one[i] : i < 10 ? k8 + (i - 3) / 7 * Math.max(.5, k8b - k8 - .4) : k8b + (i - 10) / 10 * Math.max(.5, k8e - k8b - .2));
    const next = w(9, 'comes', -.15), ans = w(10, '21', -.2);
    s.my = { dark, lft, rgt, three, glv, out, k8, k8b, next, ans, need };
    const ROW = (i) => [(i % 10 - 4.5) * .6, i < 10 ? -2.7 : -1.68];
    s.sfx.push({ n: 'click', t: dark, g: .9 }, { n: 'slide', t: dOpen, g: .5 }, ...out.map(t => ({ n: 'swish', t, g: .2 })), { n: 'wrong', t: w(8, 'pair', -.1), g: .25 }, { n: 'swish', t: next, g: .4 }, { n: 'ding', t: ans, g: .45 }, ...N(3, i => ({ n: 'pop', t: socks0 + i * .12, g: .3 })));
    const quip = guest(s, 'v', { from: 'below', x: 500, y: 600, h: 225 });
    return t => {
      drawer.position.z = DZ - 1.5 * (1 - eio((t - dOpen) / .7));
      gl.forEach((G_, i) => { const { o, kind, j, m } = G_; const born = kind % 2 ? brown : black, q = cl((t - born - (i % 10) * .04 - (kind >= 2 ? .1 : 0)) / .35);
        const sh = eio((t - mix) / .8); let x = lerp((j - 4.5) * .55, m[0], sh), z = lerp((kind - 1.5) * .5 - .1, m[1], sh) + DZ, y = lerp(.02 * kind, m[3] + .06 * (i % 3), sh) + 1.8 * (1 - q) ** 2, ry = m[2] * sh, sc = .74;
        // once the working starts the drawer is tidied, so what is left can be seen
        const so = eio((t - sortT - j * .03) / .7); x = lerp(x, (j - 4.5) * .58, so); z = lerp(z, DZ + [-.95, .05, -.3, .72][kind], so); y = lerp(y, kind * .02, so); ry = lerp(ry, 0, so);
        if (kind < 2) { const n = kind * 10 + j, e = eio((t - out[n]) / .55); if (e > 0) { const [tx, tz] = ROW(n); x = lerp(x, tx, e); z = lerp(z, tz, e); y = lerp(y, 0, e) + 1.6 * sin(PI * e); ry *= 1 - e; sc = lerp(.74, .78, e); } if (n === 9) { const f = eio((t - ans) / .5); x = lerp(x, -.55, f); z = lerp(z, -.25, f); y = lerp(y, .6, f); sc = lerp(sc, 1.2, f); } }
        else { const up = eio((t - sortT - .9) / .5); z = lerp(z, DZ + (kind === 2 ? -.5 : .5), up * cl(so));
          if (kind === 2 && j === 4) { const e = eio((t - next) / .7); if (e > 0) { x = lerp(x, 1.1, e); z = lerp(z, -.75, e); y = lerp(y, 1.1, e); sc = lerp(.74, 1.25, e); const f = eio((t - ans) / .5); x = lerp(x, .55, f); z = lerp(z, -.25, f); y = lerp(y, .6, f); sc = lerp(sc, 1.2, f); } } }
        o.visible = q > 0; o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(sc); });
      // a pair you can wear
      demo.forEach((o, i) => { const born = i ? rgt : lft, q = cl((t - born) / .35); o.visible = t > born && t < s.u[5].s - .1; o.position.set((i ? .8 : -.8), 1.5, -1.3); o.scale.setScalar(1.25 * Math.max(.01, back(q))); });
      socks.forEach((o, i) => { const q = cl((t - socks0 - i * .12) / .3); o.visible = t > socks0 + i * .12 && t < glv; o.position.set((i - 1) * 1.25, 1.2, -1.6); o.scale.setScalar(1.2 * Math.max(.01, back(q))); });
      two.forEach((o, i) => { o.visible = t > glv && t < s.u[6].s - .1; o.position.set((i ? .8 : -.8), 1.2, -1.6); if (i) o.position.x = .8; o.scale.setScalar(1.25 * Math.max(.01, back(cl((t - glv) / .35)))); });
      halo.visible = t > ans + .4 && t < s.gst; halo.position.set(0, .9, -.25); halo.scale.set(1.5, 1, 1.2);
      quip(t);
      if (t < s.gst) { s.P.v.root.visible = false; if (t > dark && t < s.u[3].s - .1) stand(s.P.v, 2.1, -1, -2.9, 1.7, -.3); }
    };
  },
  draw(k) {
    const { t, s, on, past, P, g } = k, M = s.my, p = (x, y, z) => P([x, y, z]);
    // the power cut: dark everywhere but the torch's circle
    if (t > M.dark && !past(11)) { const a = cl((t - M.dark) / .15) * lerp(.8, .35, eio((t - s.u[5].s + .8) / .8)); const c = p(0, 0, 0), gr = g.createRadialGradient(c[0], c[1] - 60, 260, c[0], c[1] - 60, 820); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); }
    if (past('2@pairs') && !past('2@mixed')) { k.tag('10 black pairs', p(0, 1.6, -.6), 'w', { k: on('2@pairs', .25), z: 54 }); if (past('2@brown')) k.tag('10 brown pairs', p(0, .6, 1.5), 'g', { k: on('2@brown', .25), z: 54 }); }
    if (past('3@wear') && !past(4)) { if (past('3@colour')) k.tag('same colour', p(0, 2.9, -1.3), 'w', { k: on('3@colour', .25), z: 54 }); if (past('3@left')) k.tag('left', p(-.9, 1.4, -.2), 'w', { k: on('3@left', .25), z: 50 }); if (past('3@right')) k.tag('right', p(.9, 1.4, -.2), 'w', { k: on('3@right', .25), z: 50 }); }
    if (t > M.three && t < M.glv) k.tag('socks: 3', p(0, .4, -.1), 'g', { k: cl((t - M.three) / .25), z: 64 });
    if (past('6@fits') && !past(7)) { const c = p(0, 1.2, -1.6); k.cross(c[0], c[1], 110, 'w', on('6@fits', .3), 22); k.tag('2 lefts: no good', p(0, .4, -.1), 'w', { k: on('6@fits', .25), z: 56 }); }
    const n = M.out.filter(x => t > x + .3).length;
    if (n > 0 && !past(11)) { const tot = t > M.ans + .4 ? 21 : n; k.tag(`${tot} out`, [540, 342], 'g', { z: 72 }); }
    if (past('8@black') && !past(11)) k.tag('10 black L', p(-1.5, .3, -.75), 'w', { k: on('8@black', .25), z: 46 });
    if (past('8@brown') && !past(11)) k.tag('10 brown L', p(1.5, .3, -.75), 'g', { k: on('8@brown', .25), z: 46 });
    if (past('8@pair') && !past(9)) k.tag('no pair yet', p(0, .6, .2), 'w', { k: on('8@pair', .25), z: 60 });
    if (past('9@right') && !past(10)) k.tag('only R left', p(0, .5, .6), 'g', { k: on('9@right', .25), z: 56 });
    if (past('9@match') && t < M.ans) k.tag('a pair!', p(1.1, 2, -.75), 'g', { k: on('9@match', .25), z: 62 });
  },
});
export default F;
