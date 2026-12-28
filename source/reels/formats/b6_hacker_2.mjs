// Hacker: a green terminal look with hard edges (filter: hacker). Runs on core/lesson.mjs
import { G, B, R, C, S, T, Q, D, poly, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, rod, texq, THREE } from '../../core/base2.mjs'; import { lesson, orbit, guest, intro, plate, place } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { hacker } from '../../core/filters.mjs';
const LOOK = { sun: [-.4, .9, .8], key: [1.35, 1.32, 1.28], sky: [.42, .42, .44], ground: [.2, .2, .22], bgt: [.02, .02, .02], bgb: [.04, .04, .04], bloom: 0, vig: 0, ao: .4, aor: .3, sat: 1 }; const F = {}; const G1 = '#53ff97', G2 = '#2f9d63', AM = '#ffc44d', BG = '#04100a', WH = '#e6fff0';
const mono = (g, s, x, y, z, c, al = 'center', a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px Mono`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y + z * .04); g.restore(); };
const sign0 = (firm, title, lw = .8) => plate(firm, title, 3.4, 1.9, { bg: '#0a0a0a', c: '#ffffff', c2: '#ffffff', frame: '#9a9a9a', res: 560, fz: .1, lw, ly: .4 });
// the sign at the start: camera keys for orbit
const opening = (s, firm, title, x, y, z, lw) => { intro(s, sign0(firm, title, lw), x, y, z, { up: 9, t0: 1.15 }); return [{ t: 0 }, { at: [x, y, z], h: 7.3, fov: 30 }, 0]; };
const base = { look: LOOK, post: hacker, mood: 'nightin' };
// a value that moves in steps: keys [[t, value, seconds]] in time order
const glide = (keys, t, v0 = 0) => keys.reduce((v, [q, to, d = .35]) => t < q ? v : lerp(v, to, eio((t - q) / d)), v0);
// a round button facing us
const coin = (r, c, d = .16) => G(C(r, r, d, c, 0, -d / 2, 0, 32).rx(PI / 2).at(0, 0, 0));
// ================================================================== 491 · six floors in a row. The lift's button panel, the building beside it, a frame six floors tall
{
const FH = .64, FY = f => (f - 6.5) * FH, PRESS = [8, 5, 9, 9, 8, 4];
const HOME = N(6, i => [-3.1 + (i % 2 ? .62 : -.62), 1.25 - Math.floor(i / 2) * 1.25]), COL = [.95, .95, .95, 2.05, 2.05, .95];
F.QQ491 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 15, ask: 4, feats: ['quant_puzzles', 'brainteasers', 'interview_questions'], music: 'lofi*.6', cy: [800, 950, 650], y0: 990,
  cast: { m: ['s4 h:crop/dark t:vest/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 14: 'm:flat+hold+look>cam', 15: 'm:smile+hold+look>cam' },
  facts: [['2@8', 'pressed', '8 5 9 9 8 4', 'g'], ['3@change', 'change', 'any of them', 'w'], ['4@6', 'goal', '6 floors in a row', 'b']],
  work: [['8@keep', 'inside the window = keep'], ['9@only', 'only 1 of each {g|8} and {g|9}'], ['10@Put', 'window 4 to 9 catches {g|4}'], ['11@change', 'change {r|2}: 8 → 6, 9 → 7']], answer: ['13@2', '2 changes'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the building: one slab a floor, three little windows each
    for (let f = 2; f <= 11; f++) s.add(R(4.4, FH - .07, .3, f % 2 ? '#262626' : '#1c1c1c', 1.5, FY(f) - FH / 2 + .035, -.35, .04), ...[2.75, 3.15, 3.5].map(x => B(.22, .34, .04, '#3a3a3a', x, FY(f) - .17, -.18)));
    s.add(B(4.7, .16, .5, '#8a8a8a', 1.5, FY(11) + FH / 2 + .02, -.3), B(4.7, .16, .5, '#8a8a8a', 1.5, FY(2) - FH / 2 - .18, -.3), B(.08, .8, .08, '#777777', 3.0, FY(11) + FH / 2 + .1, -.3));
    // the lift's panel
    s.add(R(2.75, 4.4, .3, '#3a3a3a', -3.1, -2.2, -.35, .12), ...HOME.map(([x, y]) => T(.52, .04, '#8a8a8a', x, y, -.16, 32)));
    const rim = N(10, i => { const o = B(3.55, FH - .12, .05, '#c8861c', 1.9, FY(i + 2) - FH / 2 + .06, -.19); s.add(o); return o; });
    const btn = N(6, () => { const on = coin(.46, '#ffb838'), off = coin(.46, '#555555'), o = G(on, off); o.on = on; o.off = off; s.add(o); return o; });
    const frame = G(...[0, 6 * FH].map(y => R(4.75, .1, .2, '#ffb838!', 0, y - .05, 0, .04)), ...[-1, 1].map(q => R(.1, 6 * FH + .1, .2, '#ffb838!', q * 2.33, -.05, 0, .04))); s.add(frame);
    const k0 = opening(s, 'MAKO', 'Six floors in a row #491', 0, .2, 2.6, .8);
    const go = N(6, i => w(7, 'You') + .1 + i * .22);
    const fk = [[w(7, 'slide') - .1, 6, 1.0], [w(7, 'building') + .3, 2, .7], [w(8, 'more') - .2, 3, .6], [w(10, 'Put') + .2, 4, .6]];
    s.my = { go, m: t => glide(fk, t, 2), win: t => (t >= w(7, 'window') && t < w(9, 'But') - .1) || (t >= w(10, 'Put') - .1 && t < s.gst + .3), to6: w(11, '8') - .1, to7: w(11, '9') - .1 };
    // where button i is, and how big
    s.my.at = (i, t) => { const k = eio((t - go[i]) / .6); let x = lerp(HOME[i][0], COL[i], k), y = lerp(HOME[i][1], FY(PRESS[i]), k); const to = i === 4 ? [s.my.to6, 6] : i === 3 ? [s.my.to7, 7] : null; if (to) { const q = eio((t - to[0]) / .8); y = lerp(y, FY(to[1]), q); x += .55 * sin(PI * q); } return [x, y, lerp(1, .6, k)]; };
    s.my.val = (i, t) => { if (i === 4 && t > s.my.to6 + .7) return 6; if (i === 3 && t > s.my.to7 + .7) return 7; const c = t - w(3, 'any'); if (i === 1 && c > 0 && c < 1.5) return [2, 11, 7, 3, 6][Math.min(4, Math.floor(c / .3))]; return PRESS[i]; };
    s.my.lit = (i, t) => { if (t < w(2, '8') - .05) return false; const said = [w(2, '8'), w(2, '5'), w(2, '9'), s.wt(2, '9', 2), s.wt(2, '8', 2), w(2, '4')]; if (t < s.u[2].s) return t >= said[i] - .05; if (t >= w(6, 'So') && t < w(7, 'You')) return false; const m = s.my.m(t), p = s.my.val(i, t);
      if (t >= w(8) && t < w(9)) return p >= Math.round(m) && p < Math.round(m) + 6; if (t >= w(9) && t < w(10)) return t < w(9, 'only') ? [0, 2, 3, 4].includes(i) : i === 0 || i === 2;
      if (t >= w(10) && t < w(11)) return t < w(10, 'Put') ? [0, 1, 2, 5].includes(i) && t >= [w(10, '8'), w(10, '5'), w(10, '9'), 0, 0, w(10, '4')][i] - .05 : ![3, 4].includes(i);
      if (t >= w(11) && t < w(12)) return i === 4 ? t >= s.my.to6 : i === 3 ? t >= s.my.to7 : true; if (t >= w(12) && t < w(13)) return ![3, 4].includes(i); return true; };
    s.sfx.push(...go.map(q => ({ n: 'swish', t: q, g: .25 })), { n: 'slide', t: fk[0][0], g: .4 }, { n: 'click', t: fk[3][0] + .5, g: .5 }, { n: 'pop', t: s.my.to6 + .8, g: .5 }, { n: 'pop', t: s.my.to7 + .8, g: .5 });
    const own = guest(s, 'm', { from: 'right', x: 470, y: 640, h: 230, yaw: .12 });
    // the lift he stands in, and his trolley
    const car = G(B(2.6, 3.4, .1, '#151515', 0, -1.4, -.5), ...[-1, 1].map(q => B(.28, 3.6, .3, '#8a8a8a', q * 1.42, -1.5, -.4)), B(3.12, .3, .3, '#8a8a8a', 0, 2.05, -.4)); s.add(car);
    const trolley = G(...[-1, 1].map(q => B(.07, 1.5, .07, '#dddddd', q * .42, -.6, 0)), B(.91, .07, .07, '#dddddd', 0, .9, 0), B(.95, .07, .5, '#dddddd', 0, -.62, .15), R(.7, .5, .4, '#c8861c', 0, -.55, .18, .04), R(.55, .4, .35, '#909090', .03, -.04, .18, .04), ...[-1, 1].map(q => C(.13, .13, .1, '#666666', q * .46, -.72, .15, 16).rz(PI / 2))); s.add(trolley);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 0, 0], el: 0, h: 19.4, fov: 26 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, .1, 0], h: 20.2, fov: 26 }, .9]], .08);
    return t => { own(t); car.visible = trolley.visible = t >= s.gst + .35; if (car.visible) { place(s, t, car, { x: 470, y: 730, h: 85, up: 0, near: .62 }); place(s, t, trolley, { x: 700, y: 780, h: 130, up: 0, near: .4, yaw: -.4 }); }
      const m = s.my.m(t); frame.visible = s.my.win(t) && t < s.gst + .3; frame.position.set(1.5, FY(m) - FH / 2, .2);
      btn.forEach((o, i) => { const [x, y, k] = s.my.at(i, t), on = s.my.lit(i, t); o.visible = t < s.gst + .3; o.position.set(x, y, lerp(0, .02, cl(k))); o.scale.setScalar(k); o.on.visible = on; o.off.visible = !on; });
      const said = [w(6, '4'), w(6, '5'), w(6, '6'), w(6, '7'), w(6, '8'), w(6, '9')];
      rim.forEach((o, i) => { const f = i + 2; o.visible = (f >= 4 && f <= 9 && t >= said[f - 4] && t < w(7, 'You')) || (f >= 4 && f <= 9 && t >= w(11, '7') + 1.0 && t < w(12)); }); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0];
    for (let f = 2; f <= 11; f++) { const p = P([-.3, FY(f), 0]); const lit = f >= 4 && f <= 9 && past(['6@4', '6@5', '6@6', '6@7', '6@8', '6@9'][f - 4]) && !past('7@You'); mono(g, String(f), p[0], p[1], u * .42, lit ? AM : '#8fd9b0'); }
    N(6, i => { const [x, y, sc] = m.at(i, t); const p = P([x, y, .1]); mono(g, String(m.val(i, t)), p[0], p[1], u * .62 * sc + 2, m.lit(i, t) ? BG : WH); });
    const top = (txt, c, q) => k.tag(txt, [-3.1, 2.75, 0], c, { z: 46, k: q }), bot = (txt, c, q) => k.tag(txt, [-3.1, -2.8, 0], c, { z: 46, k: q });
    if (past('2@6') && !past(3)) top('6 pressed', 'g', on('2@6', .3));
    if (past('3@any') && !past(4)) top('any floor', 'w', on('3@any', .3));
    if (past('6@4') && !past(7)) { bot('4 to 9', 'g', on('6@4', .3)); if (past('6@gaps')) top('no gaps', 'g', on('6@gaps', .3)); else if (past('6@different')) top('all different', 'g', on('6@different', .3)); }
    if (past('7@window') && !past(8)) top('6 floors wide', 'g', on('7@window', .3));
    if (past('8@keep') && !past(9)) { top('inside: keep', 'g', on('8@keep', .3)); if (past('8@less')) bot('more inside = less to change', 'w', 0); if (past('8@less')) k.tag('fewer changes', [-3.1, -2.8, 0], 'w', { z: 44, k: on('8@less', .3) }); }
    // the two doubles
    const ring = (i, c, q) => { const [x, y, sc] = m.at(i, t), p = P([x, y, .1]); if (q > 0) k.pts(N(33, j => [p[0] + u * .56 * sc * cos(j / 32 * TAU), p[1] + u * .56 * sc * sin(j / 32 * TAU)]), c, 8, { a: cl(q) }); };
    if (past('9@two') && !past(10)) { [0, 4].forEach(i => ring(i, 'w', on('9@two', .3))); if (past('9@two#2')) [2, 3].forEach(i => ring(i, 'w', on('9@two#2', .3))); if (past('9@only')) top('keep 1 of each', 'g', on('9@only', .3)); }
    if (past('10@4') && !past('10@Put')) top('different: 4', 'g', on('10@4', .3));
    if (past('10@catches') && !past(11)) top('keeps 4', 'g', on('10@catches', .3));
    const tickAt = (i, q) => { const [x, y] = m.at(i, t), p = P([x - .62, y, .1]); k.tick(p[0], p[1], u * .2, 'n', q, 9); };
    if (past('11@4') && !past(12)) { [5, 1, 0, 2].forEach((i, j) => tickAt(i, on('11@4', .3 + j * .1))); top('keep 4', 'g', on('11@4', .3)); if (past('11@change')) bot('change 2', 'w', on('11@change', .3)); }
    if (past('12@keep') && !past(13)) { [5, 1, 0, 2].forEach(i => ring(i, 'g', on('12@keep', .3))); top('4 different', 'g', on('12@keep', .3)); bot('4 at most', 'w', on('12@different', .3)); }
    if (past('13@2') && !past(14)) { [3, 4].forEach(i => ring(i, 'g', on('13@2', .3))); top('2 changed', 'g', on('13@2', .3)); }
  },
});
}
// ================================================================== 99 · making the text fit. A big phone screen ten letters wide, the message waiting underneath
{
const CW = .62, X0 = -4.15, RY = [2.0, .8, -.4, -1.6], TY = [-3.0, -3.9, -4.8], WORD = ['IM', 'LATE', 'I', 'THINK', 'THE', 'BUS', 'IS', 'BROKEN', 'X'], cx = c => X0 + (c + .5) * CW;
const TRAY = [[0, 0], [0, 3], [0, 8], [0, 10], [1, 0], [1, 4], [1, 8], [2, 0], [2, 7]], TW = [15, 10, 8];
const tray = i => { const [r, c] = TRAY[i]; return [-TW[r] * CW / 2 + c * CW, TY[r]]; }, slot = (r, c) => [X0 + c * CW, RY[r]];
const GREEDY = [[0, 0], [0, 3], [0, 8], [1, 0], [1, 6], [2, 0], [2, 4], [3, 0], [3, 7]], BEST = [[0, 0], [0, 3], [1, 0], [1, 2], [2, 0], [2, 4], [2, 8], [3, 0], [3, 7]];
F.QQ99 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 88 }, n: 16, ask: 4, feats: ['timed_oa_prep', 'quant_puzzles', 'interview_questions'], music: 'techno*.4', cy: [760, 930, 645], y0: 990,
  cast: { w: ['s2 h:long/brown t:hoodie/slate l:navy f:white lash nomark', 0, 0, 0, { to: 'cam', arm: 'phone', talk: 'phone' }] }, acts: { 15: 'w:flat+phone+look>cam', 16: 'w:smile+phone+look>cam' },
  facts: [['2@10', 'line', '10 letters wide', 'w'], ['3@cube', 'score', 'gap × gap × gap', 'g'], ['3@last', 'last line', 'free', 'b']],
  work: [['7@4', 'fill each line: gaps 1, 1, 4'], ['8@66', '1 + 1 + 64 = {r|66}'], ['10@Move', 'move a word down: gaps 3, 3, 0'], ['12@54', '27 + 27 = {g|54}']], answer: ['14@54', 'lowest: 54'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the phone: a slab, a dark screen, ten slots on each of four lines
    s.add(R(6.75, 5.3, .3, '#5a5a5a', X0 + 3.1, -2.3, -.55, .25), R(6.5, 5.05, .3, '#0c0c0c', X0 + 3.1, -2.17, -.45, .15), ...RY.flatMap(y => N(10, c => R(CW - .08, .86, .06, '#1f1f1f', cx(c), y - .43, -.27, .05))));
    const words = WORD.map((q, i) => { const n = q.length, on = R(n * CW - .1, .8, .3, '#9a9a9a', 0, -.4, 0, .1), hot = R(n * CW - .1, .8, .3, '#c8861c', 0, -.4, 0, .1), o = G(on, hot); o.on = on; o.hot = hot; s.add(o); return o; });
    const gaps = N(4, r => N(10, c => { const o = R(CW - .1, .8, .2, '#ffb838', cx(c), RY[r] - .4, -.12, .08); s.add(o); return o; }));
    const fill = [[0, 9], [1, 7]].map(([r, n]) => { const o = R(n * CW - .1, .8, .2, '#555555', X0 + n * CW / 2, RY[r] - .4, -.12, .1); s.add(o); return o; });
    const k0 = opening(s, 'QRT', 'Making the text fit #99', 0, -.4, 2.8, .7);
    const inT = i => w(6, 'fit') - .2 + i * .24, mv = w(10, 'Move') + .1;
    const alt = [[w(13, 'try') - .15, GREEDY, '66'], [w(13, 'other') + .1, [[0, 0], [0, 3], [0, 8], [1, 0], [2, 0], [2, 4], [2, 8], [3, 0], [3, 7]], '126'], [w(13, 'nothing') - .1, BEST, '54']];
    const tryB = w(7, 'because');
    s.my = { alt, mv, inT,
      pos: (i, t) => { let [x, y] = tray(i); const go = (q, [r, c], d = .5) => { if (t < q) return; const k = eio((t - q) / d), [a, b] = slot(r, c); x = lerp(x, a, k); y = lerp(y, b, k); };
        go(inT(i), GREEDY[i], .55); if (i === 7) { go(tryB, [2, 7], .45); go(tryB + .85, GREEDY[7], .45); }
        if (BEST[i] !== GREEDY[i]) go(mv + (i === 2 ? 0 : i === 4 ? .35 : .5), BEST[i], .6); for (const [q, L] of alt) go(q, L[i], .4);
        return [x + WORD[i].length * CW / 2, y]; },
      // empty cells at the end of each line, once the words have settled
      gap: t => { if (t >= w(7, 'first') && t < mv) return [t >= w(7, 'first') ? 1 : 0, t >= w(7, 'second') ? 1 : 0, t >= w(7, '4') ? 4 : 0, 0]; if (t >= w(10, '3') && t < alt[0][0]) return [3, t >= w(11, '3') ? 3 : 0, 0, 0]; if (t >= alt[2][0] + .4) return [3, 3, 0, 0]; return [0, 0, 0, 0]; },
      demo: t => t >= w(3, 'space') - .1 && t < w(4) - .1, big: w(3, 'big') };
    s.sfx.push(...N(9, i => ({ n: 'click', t: inT(i) + .45, g: .35 })), { n: 'wrong', t: tryB + .5, g: .3 }, { n: 'swish', t: mv, g: .4 }, { n: 'swish', t: alt[0][0], g: .3 }, { n: 'swish', t: alt[1][0], g: .3 }, { n: 'ding', t: alt[2][0] + .4, g: .4 });
    const own = guest(s, 'w', { from: 'right', x: 540, y: 640, h: 235, yaw: -.15 });
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, -1.65, 0], el: 0, h: 19.8, fov: 26 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, -1.2, 0], h: 24, fov: 26 }, .9], [{ t: s.u[6].s - .6 }, { at: [0, -.2, 0], h: 18.4, fov: 26 }, 1.0]], .08);
    return t => { own(t); const tEnd = s.gst + .3, demo = s.my.demo(t), gp = s.my.gap(t);
      words.forEach((o, i) => { const [x, y] = s.my.pos(i, t); o.visible = t < tEnd; const bounce = (t - w(2, '9') - i * .07) / .3; o.position.set(x, y + (bounce > 0 && bounce < 1 ? .25 * sin(PI * bounce) : 0), 0);
        const hot = (t >= w(7, 'third') && t < w(7, 'because') && (i === 5 || i === 6)) || (t >= w(7, 'because') && t < w(7, 'That') && i === 7) || (t >= s.my.mv && t < w(10, '3') && (i === 2 || i === 4)); o.hot.visible = hot; o.on.visible = !hot; });
      gaps.forEach((row, r) => row.forEach((o, c) => { const d = demo && ((r === 0 && c === 9) || (r === 1 && c >= 7)); o.visible = (d || c >= 10 - gp[r]) && t < tEnd; }));
      fill.forEach(o => o.visible = demo); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0];
    WORD.forEach((q, i) => { const [x, y] = m.pos(i, t); const n = q.length; for (let j = 0; j < n; j++) { const p = P([x + (j - (n - 1) / 2) * CW, y, .2]); mono(g, q[j], p[0], p[1], u * .56, BG); } });
    const side = (r, txt, c, q) => k.tag(txt, [3.4, RY[r], 0], c, { z: 52, k: q });
    if (past('2@10') && !past('3@space')) { const a = P([X0, 2.95, 0]), b = P([X0 + 10 * CW, 2.95, 0]), q = on('2@10', .4); k.seg(a[0], a[1], lerp(a[0], b[0], q), b[1], 'g', 9); [a, b].forEach(p => k.seg(p[0], p[1] - 18, p[0], p[1] + 18, 'g', 9)); k.tag('10 letters', [(a[0] + b[0]) / 2, a[1] - 55], 'g', { z: 48, k: q }); }
    if (past('2@9') && !past('3@space')) k.tag('9 words', P([3.45, -1.6, 0]), 'w', { z: 46, k: on('2@9', .3) });
    // the rule, shown on two made-up lines
    if (m.demo(t)) { [[0, 9], [1, 7]].forEach(([r, n]) => { const p = P([X0 + n * CW / 2, RY[r], .1]); mono(g, 'words', p[0], p[1], u * .45, WH); });
      side(0, past('3@cube') ? '1×1×1=1' : 'gap 1', 'g', on('3@space', .3)); if (past('3@big')) side(1, past('3@cube') ? '3×3×3=27' : 'gap 3', 'g', on('3@big', .3)); if (past('3@last')) side(3, 'free', 'n', on('3@last', .3)); }
    const num = v => String(v * v * v);
    if (past('7@first') && !past('10@Move')) { const cube = past('8@cubed'); side(0, '1', 'g', on('7@first', .3)); if (past('7@second')) side(1, '1', 'g', on('7@second', .3)); if (past('7@4')) side(2, past('9@mess') ? '64!' : past('8@64') ? '64' : cube ? '4×4×4' : '4', past('9@mess') ? 'r' : 'g', on('7@4', .3)); if (past('8@So')) side(3, 'free', 'n', on('8@So', .3));
      if (past('8@66')) k.tag('total 66', P([3.2, -2.85, 0]), 'r', { z: 56, k: on('8@66', .3) }); }
    if (past('7@because') && !past('7@That')) k.tag('too long', P([3.4, -.4 + .9, 0]), 'r', { z: 48, k: on('7@because', .3) });
    if (past('10@3') && !past(13)) { side(0, past('10@27') ? '27' : '3', 'g', on('10@3', .3)); if (past('11@3')) side(1, past('11@27') ? '27' : '3', 'g', on('11@3', .3)); if (past('11@0')) side(2, '0', 'n', on('11@0', .3)); if (past('11@third')) side(3, 'free', 'n', 1); }
    if (past('11@fits') && !past(12)) { const p = P([X0 + 5 * CW, RY[2], .2]); k.pts([[P([X0, RY[2] + .52, .2])[0], P([X0, RY[2] + .52, .2])[1]], P([X0 + 10 * CW, RY[2] + .52, .2]), P([X0 + 10 * CW, RY[2] - .52, .2]), P([X0, RY[2] - .52, .2])], 'n', 9, { close: 1, a: on('11@fits', .3) }); }
    if (past('12@54') && !past(13)) k.tag(past('12@huge') ? '54 beats 66' : 'total 54', P([2.9, -2.85, 0]), 'g', { z: 54, k: on('12@54', .3) });
    if (past('13@try') && !past(14)) { const v = m.alt.reduce((a, [q, , n]) => t >= q + .2 ? n : a, '54'); k.tag('total ' + v, P([2.9, -2.85, 0]), v === '54' ? 'g' : 'r', { z: 54 }); }
    if (past('14@54') && !past(15)) k.tag('54', P([3.4, .2, 0]), 'g', { z: 90, k: on('14@54', .3) });
  },
});
}
// ================================================================== 425 · magic stepping stones. Fourteen square posts over a black drop, in one zigzag row
{
const NUM = [3, 1, 6, 6, 2, 1, 6, 4, 4, 6, 4, 4, 1, 2], SX = i => (i - 6.5) * .73, SZ = i => i % 2 ? 1.2 : -1.2, top = (i, y = 0) => [SX(i), y, SZ(i)];
F.QQ425 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 88 }, n: 14, ask: 4, feats: ['logic_games', 'brainteasers', 'interview_questions'], music: 'heist*.5', cy: [790, 930, 650], y0: 990,
  cast: { t: ['s5 h:pony/dark t:hoodie/slate l:navy f:white lash nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 13: 't:worry+hold+look>cam', 14: 't:smile+hold+look>cam' },
  facts: [['2@14', 'stones', '14 in a row', 'w'], ['3@next', 'step', 'next door', 'b'], ['3@same', 'or jump', 'same number', 'g']],
  work: [['6@13', 'just walking: {r|13}'], ['8@13', '1 → stone 2, it has a {g|1}'], ['9@2', 'jump to the 1 at stone 13: {g|2}'], ['10@3', 'one more step: {g|3}']], answer: ['12@3', '3 moves'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // posts going down into the dark, a ledge at each end
    const posts = N(14, i => { const lo = R(.64, 3.0, .64, '#2a2a2a', SX(i), -3.05, SZ(i), .05), cap = R(.68, .12, .68, '#9a9a9a', SX(i), -.1, SZ(i), .04), hot = R(.69, .16, .69, '#ffb838', SX(i), -.12, SZ(i), .04), face = R(.66, .72, .03, '#c8861c', SX(i), -.86, SZ(i) + .32, .02); s.add(lo, cap, hot, face); return { cap, hot, face }; });
    s.add(...N(40, i => { const r = rng('d425' + i); return B(.06, .06 + r() * .3, .06, '#333333', -6 + r() * 12, -4.5 + r() * 1.8, -3 + r()); }));
    const me = G(C(.13, .2, .42, '#ffb838', 0, .14, 0, 16), S(.17, '#ffd060', 0, .72, 0, 2), ...[-1, 1].map(q => B(.09, .18, .09, '#e8a030', q * .09, 0, 0))); s.add(me);
    const k0 = opening(s, 'POINT72', 'Magic stepping stones #425', 0, -.1, 2.9, .85);
    // the hops
    const hops = [[w(9, 'jump') - .35, 0, 1], [w(9, 'jump') + .25, 1, 12], [w(10, 'last') + .3, 12, 13]];
    s.my = { hops, me: t => { let p = top(0); for (const [q, a, b] of hops) if (t >= q) { const k = eio((t - q) / .55), A = top(a), Bq = top(b); p = [lerp(A[0], Bq[0], k), sin(PI * k) * (abs(b - a) > 1 ? 1.9 : .6), lerp(A[2], Bq[2], k)]; } return p; } };
    s.my.hot = t => { const past = (n, q) => t >= w(n, q) - .05, L = n => t >= s.u[n - 1].s; 
      if (L(13)) return []; if (L(12)) return [0, 1, 12, 13];
      if (L(11)) return past(11, 'get') ? [0, 1] : past(11, 'other') ? [12, 4] : past(11, 'next') ? [12] : [13];
      if (L(10)) return [12, 13]; if (L(9)) return [1, 12];
      if (L(8)) return past(8, '13') ? [1, 12] : past(8, 'here') ? [1, 5] : past(8, 'other') ? [1, 5, 12] : [1];
      if (L(7)) return past(7, 'other') && !past(7, 'So') ? [0] : past(7, '2') ? [0, 1] : [0];
      if (L(6)) return []; if (L(4)) return [0, 13];
      if (L(3)) return past(3, 'jump') ? [7, 10] : past(3, 'next') ? [0, 1] : [0];
      if (L(2)) return past(2, 'last') ? [13] : past(2, 'first') ? [0] : [];
      return []; };
    s.sfx.push(...hops.map(([q]) => ({ n: 'swoop', t: q, g: .45 })), ...hops.map(([q]) => ({ n: 'click', t: q + .55, g: .5 })));
    const own = guest(s, 't', { from: 'right', x: 520, y: 640, h: 230, yaw: -.15 });
    // her trainers, held up and dripping
    const shoe = () => G(R(.62, .1, .3, '#f0f0f0', 0, 0, 0, .04), R(.34, .28, .28, '#c8861c', -.13, .09, 0, .1), R(.34, .17, .27, '#c8861c', .13, .09, 0, .08), ...[0, 1, 2].map(i => B(.03, .02, .29, '#ffffff', .02 + i * .08, .25, 0)));
    const pair = G(shoe().at(-.38, 0, 0), shoe().at(.38, -.05, 0)), drops = N(6, () => { const d = S(.045, '#b0b0b0!', 0, 0, 0, 1); pair.add(d); return d; }); s.add(pair);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, -.15, 0], el: 33, h: 18.8, fov: 22 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, .15, 0], el: 33, h: 19.2, fov: 22 }, .9]], .05);
    return t => { own(t); pair.visible = t >= s.gst + .4; if (pair.visible) { place(s, t, pair, { x: 740, y: 835, h: 118, up: 0, near: .4 }); drops.forEach((d, i) => { const q = (t * 1.3 + i / 6) % 1; d.position.set([-.55, -.3, -.12, .2, .42, .62][i], -.08 - q * .7, .1); }); }
      const hot = s.my.hot(t); posts.forEach((o, i) => { const h = hot.includes(i); o.hot.visible = h; o.cap.visible = !h; o.face.visible = h; });
      const p = s.my.me(t); me.position.set(...p); me.visible = t < s.gst + .3; };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0], hot = m.hot(t);
    for (let i = 0; i < 13; i++) k.line(top(i, .02), top(i + 1, .02), G2, 5, { a: .55 });
    const numbers = () => N(14, i => { const p = P([SX(i), -.5, SZ(i) + .36]); const h = hot.includes(i); mono(g, String(NUM[i]), p[0], p[1], u * .56, h ? BG : past(6) && !past(13) ? '#8fd9b0' : WH); });
    const arc = (i, j, c, q, hgt = 1.8, w = 9) => k.path(N(25, n => { const f = n / 24; return [lerp(SX(i), SX(j), f), .05 + hgt * sin(PI * f), lerp(SZ(i), SZ(j), f)]; }), c, w, { k: q });
    const name = (i, txt, c, q, dy = 0) => { const p = P([SX(i), 0, -1.2]); k.tag(txt, [Math.max(110, Math.min(970, p[0])), p[1] - u * 1.35 - dy], c, { z: 44, k: q }); };
    const head = (txt, c, q) => k.tag(txt, P([0, past(11) && !past(12) ? 3.3 : 2.75, 0]), c, { z: 56, k: q });
    if (past('2@14') && !past('2@first')) head('14 stones', 'w', on('2@14', .3));
    if (past('2@first') && !past(3)) { name(0, 'you', 'g', on('2@first', .3)); if (past('2@last')) name(13, 'end', 'g', on('2@last', .3)); }
    if (past('3@next') && !past('3@jump')) { arc(0, 1, 'g', on('3@next', .3), .9); head('next door', 'b', on('3@next', .3)); }
    if (past('3@jump') && !past(4)) { arc(7, 10, 'g', on('3@jump', .4)); head('same number: jump', 'g', on('3@jump', .3)); }
    if (past(4) && !past(6)) { name(0, 'start', 'w', 1); name(13, 'end', 'w', 1); }
    if (past('6@walk') && !past(7)) { const n = Math.min(13, Math.floor(cl((t - at('6@walk')) / Math.max(.6, at('6@13') - at('6@walk'))) * 13.001)); for (let i = 0; i < n; i++) arc(i, i + 1, 'r', 1, .7, 7); if (n) head(n + (n === 1 ? ' move' : ' moves'), 'r', 1); if (past('6@jumps')) head('use the jumps', 'g', 0); }
    if (past('7@1') && !past(8)) { if (!past('7@Or') || past('7@So')) { arc(0, 1, 'g', on('7@1', .4), .9); name(1, '1 move', 'g', on('7@2', .3)); } else head(past('7@isn\'t') ? 'no other 3' : 'another 3?', past('7@isn\'t') ? 'r' : 'w', on('7@Or', .3)); }
    if (past(8) && !past(9)) { name(1, 'stone 2', 'w', 1); if (past('8@here')) name(5, 'one here', 'g', on('8@here', .3), 40); if (past('8@13')) name(12, 'stone 13', 'g', on('8@13', .3)); else if (past('8@other') && !past('8@here')) head('other 1s?', 'w', on('8@other', .3)); }
    if (past('9@jump') && !past(11)) { arc(0, 1, 'g', 1, .9); arc(1, 12, 'g', on('9@jump', .8), 1.9); if (past('10@last')) arc(12, 13, 'g', on('10@last', .6), .9);
      head(past('10@3') ? '3 moves' : past('9@2') ? '2 moves' : '1 move', 'g', 1); }
    if (past(11) && !past(12)) { const q = (w, d = .3) => on(w, d); if (past('11@2') && !past('11@only')) head('in 2 moves?', 'w', q('11@2'));
      if (past('11@next') && !past('11@get')) { arc(12, 13, 'w', q('11@next'), .9); name(12, 'next door', 'w', q('11@next')); }
      if (past('11@other') && !past('11@get')) { arc(4, 13, 'w', q('11@other', .5), 1.8); name(4, 'other 2', 'w', q('11@other')); }
      if (past('11@get')) { arc(0, 1, 'g', 1, .9); head('1 move only gets to stone 2', 'g', q('11@get')); [4, 12].forEach(i => { const p = P([SX(i), 0, SZ(i)]); k.cross(p[0], p[1] - u * 1.0, u * .2, 'r', q('11@1')); }); } }
    if (past(12) && !past(13)) { arc(0, 1, 'g', 1, .9); arc(1, 12, 'g', 1, 1.9); arc(12, 13, 'g', 1, .9); [['1', 0, 1, .9], ['2', 1, 12, 1.9], ['3', 12, 13, .9]].forEach(([n, i, j, h]) => { const p = P([(SX(i) + SX(j)) / 2, h + .5, (SZ(i) + SZ(j)) / 2]); k.disc(n, p[0], p[1], 34, 'g'); }); }
    numbers();
  },
});
}
// ================================================================== 433 · one bracket too many. A code editor, the brackets as big bent bars, a count walking along them
{
const LINE = '()())()', AR = 2.0, BX_ = i => (i - 3) * 1.08, COUNT = ['1', '0', '1', '0', '−1'], MY = 1.75, ROW = [-.55, -1.55, -2.55];
const bend = (open, c, sc = 1) => { const o = T(.95, .15, c, 0, 0, 0, 24, undefined, AR, 8); o.rotation.z = open ? PI - AR / 2 : -AR / 2; o.position.x = (open ? 1 : -1) * .73; return G(o).sc(sc); };
const CUT = [1, 3, 4];
F.QQ433 = lesson({
  ...base, skin: { ...SK.hacker, askZ: 80 }, n: 15, ask: 4, feats: ['quant_puzzles', 'timed_oa_prep', 'interview_questions'], music: 'spy*.5', cy: [790, 950, 648], y0: 990,
  cast: { r: ['s3 h:side/brown t:shirt/white l:navy f:black nomark', 0, 0, 0, { to: 'cam', arm: 'hold', talk: 'hold' }] }, acts: { 14: 'r:smug+hold+look>cam', 15: 'r:happy+hold+look>cam' },
  facts: [['3@opens', 'open', 'must close', 'w'], ['3@opened', 'close', 'only if open', 'w'], ['3@same', 'same line', 'counts once', 'b'], ['4@one', 'delete', 'just 1', 'g']],
  work: [['7@breaks', 'count hits {r|−1} at the 5th one'], ['9@3', '{g|3} closing ones could go'], ['10@same', '2nd and 3rd: same line'], ['11@2', 'different lines: {g|2}']], answer: ['13@2', '2 ways'],
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the editor window
    s.add(R(8.9, 3.25, .2, '#4a4a4a', 0, -.02, -.9, .2), R(8.7, 2.7, .2, '#0e0e0e', 0, .08, -.8, .12), ...[0, 1, 2].map(i => S(.1, '#b0b0b0', -4.0 + i * .34, 3.0, -.66, 1)));
    const br = N(7, i => { const o = G(...['#9a9a9a', '#ffb838', '#404040'].map(c => bend(LINE[i] === '(', c))); s.add(o); return o; });
    const rows = CUT.map(cut => { const keep = N(7, i => i).filter(i => i !== cut); return keep.map((i, j) => { const o = G(...['#9a9a9a', '#ffb838', '#404040'].map(c => bend(LINE[i] === '(', c, .56))); s.add(o); return { o, i, j }; }); });
    const cur = R(.8, .12, .3, '#ffb838!', 0, 0, 0, .04); s.add(cur);
    const k0 = opening(s, 'FLOW TRADERS', 'One bracket too many #433', 0, 1.3, 2.8, .9);
    const step = [w(7, '1'), w(7, '0'), s.wt(7, '1', 2), s.wt(7, '0', 2), s.wt(7, '1', 3)];
    const drop = [w(9, 'first') - .2, w(9, 'second') - .2, w(10, 'third') - .1];
    const merge = w(10, 'same') - .2;
    s.my = { step, drop, merge };
    // brackets in the big line: which colour, and how far out of line
    s.my.state = (i, t) => { let c = 0, dy = 0; const L = n => t >= s.u[n - 1].s;
      if (L(2) && !L(3) && t >= w(2, 'brackets')) c = 1;
      if (L(6) && !L(7)) c = t >= w(6, 'Add') && t < w(6, 'take') ? (LINE[i] === '(' ? 1 : 2) : t >= w(6, 'take') ? (LINE[i] === ')' ? 1 : 2) : 0;
      if (L(7) && !L(8)) c = i <= 4 && t >= step[i] - .05 ? (i === step.filter(q => t >= q - .05).length - 1 ? 1 : 0) : 2;
      if (L(8) && !L(9)) c = t >= w(8, 'closing') ? (CUT.includes(i) ? 1 : 2) : i === 4 ? 1 : 0;
      if (L(9) && !L(11)) { const which = t >= drop[2] ? 2 : t >= drop[1] ? 1 : t >= drop[0] ? 0 : -1; c = which < 0 ? (CUT.includes(i) ? 1 : 2) : i === CUT[which] ? 1 : 0; if (which >= 0 && i === CUT[which]) dy = .4 * eio((t - drop[which]) / .3); if (t >= w(10, 'right') && t < merge && (i === 3 || i === 4)) { c = 1; } }
      if (L(11) && !L(12)) c = 2;
      if (L(12) && !L(13)) c = i >= 5 ? 1 : 2;
      return [c, dy]; };
    s.sfx.push(...step.map((q, i) => ({ n: i === 4 ? 'wrong' : 'tick', t: q, g: .45 })), ...drop.map(q => ({ n: 'swish', t: q, g: .45 })), ...drop.map(q => ({ n: 'click', t: q + .85, g: .5 })), { n: 'pop', t: merge + .5, g: .5 });
    const own = guest(s, 'r', { from: 'right', x: 500, y: 640, h: 230, yaw: -.1 });
    const mugG = G(C(.34, .3, .72, '#e8e8e8', 0, -.36, 0, 24), C(.29, .29, .02, '#3a2a10', 0, .35, 0, 24), T(.2, .06, '#e8e8e8', .36, 0, 0, 20), R(.4, .22, .03, '#c8861c', 0, -.1, .33, .02), ...[-.1, .08].map(x => B(.035, .3, .035, '#777777', x, .5, 0))); s.add(mugG);
    orbit(s, [k0, [{ t: 1.05 }, { at: [0, 1.5, 0], el: 0, h: 16.4, fov: 26 }, 1.4], [{ t: s.u[5].s - .82 }, { at: [0, .2, 0], h: 19.2, fov: 26 }, .9]], .1);
    const put = (o, c) => o.children.forEach((m, j) => m.visible = j === c);
    return t => { own(t); mugG.visible = t >= s.gst + .4; if (mugG.visible) place(s, t, mugG, { x: 660, y: 750, h: 165, up: 0, near: .4 });
      br.forEach((o, i) => { const [c, dy] = s.my.state(i, t); put(o, c); o.position.set(BX_(i), MY + dy, 0); const b = (t - w(2, 'brackets') - i * .06) / .3; if (b > 0 && b < 1) o.position.y += .25 * sin(PI * b); o.visible = t < s.gst + .3; });
      rows.forEach((row, r) => { const k = eio((t - drop[r] - .15) / .7), mg = r === 2 ? eio((t - merge) / .8) : 0, y = lerp(lerp(MY, ROW[r], k), ROW[1], mg);
        row.forEach(({ o, i, j }) => { o.visible = t >= drop[r] + .15 && t < s.gst + .3 && !(r === 2 && mg >= 1); o.position.set(lerp(BX_(i), (j - 2.5) * .66, k), y, .05 + (r === 2 ? .05 : 0));
          const L = n => t >= s.u[n - 1].s; let c = 0; if (L(10)) c = t >= merge && r > 0 ? 1 : t >= w(10, 'third') && r === 2 ? 0 : 2; if (L(11)) c = r === 0 ? (t >= w(11, '2') ? 1 : 0) : 1; if (L(12) && !L(13)) c = 2; if (L(13)) c = 1; put(o, c); }); });
      const n = s.my.step.filter(q => t >= q - .05).length; cur.visible = t >= w(6, 'Go') && t < s.u[7].s; const cx = t < s.my.step[0] - .05 ? BX_(0) : glide(s.my.step.map((q, i) => [q - .2, BX_(i), .2]), t, BX_(0)); cur.position.set(cx, MY - .98, .1); };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, m = s.my; if (t < 2.05) return;
    const u = P([.5, 0, 0])[0] - P([-.5, 0, 0])[0];
    // the running count, under the brackets it has passed
    if (past(7) && !past(9)) N(5, i => { if (t < m.step[i] - .05) return; const p = P([BX_(i), MY - 1.38, 0]); mono(g, COUNT[i], p[0], p[1], u * .6, i === 4 ? '#ff7272' : i === m.step.filter(q => t >= q - .05).length - 1 ? AM : WH); });
    const mid = (txt, c, q, y = -.9, z = 52, x = 0) => k.tag(txt, P([x, y, 0]), c, { z, k: q });
    if (past('2@run') && !past(3)) mid('error: will not run', 'r', on('2@run', .3), -.3);
    if (past('3@opens') && !past('3@opened')) { mid('( )  fine', 'n', on('3@opens', .3), -.3, 62); }
    if (past('3@opened') && !past('3@If')) { mid(') (  broken', 'r', on('3@opened', .3), -.3, 62); }
    if (past('3@If') && !past(4)) { mid('fix A → ()', 'w', on('3@If', .3), -.3); mid('fix B → ()', 'w', on('3@fixes', .3), -1.05); if (past('3@only')) mid('counts as 1', 'g', on('3@only', .3), -2.0, 56); }
    if (past('6@count') && !past(7)) { mid(past('6@take') ? ')  take 1 away' : past('6@Add') ? '(  add 1' : 'keep count', 'g', 1, -.3, 58); }
    if (past('7@breaks') && !past(8)) { const p = P([BX_(4), MY - 2.45, 0]); k.tag('breaks here', [p[0], p[1]], 'r', { z: 50, k: on('7@breaks', .3) }); }
    if (past('7@closing') && !past(8)) mid('1 ) too many', 'w', on('7@closing', .3), -1.7);
    if (past('8@this') && !past('8@You')) mid('this one? not always', 'w', on('8@this', .3), -.9);
    if (past('8@closing') && !past(9)) { mid('any of these', 'g', on('8@closing', .3), -.9); const a = P([BX_(0), MY + 1.1, 0]), b = P([BX_(4) + .2, MY + 1.1, 0]); k.pts([[a[0], a[1] + 22], a, b, [b[0], b[1] + 22]], 'g', 8, { a: on('8@up', .3) }); }
    // the three tries
    ['1st', '2nd', '3rd'].forEach((name, r) => { if (!past(9) || past(14)) return; const landed = m.drop[r] + .85, mg = r === 2 ? eio((t - m.merge) / .8) : 0; if (t < landed || (r === 2 && mg > .3)) return; const y = ROW[r];
      const a = P([-2.95, y, 0]), b = P([2.75, y, 0]); const both = r === 1 && t >= m.merge + .7; k.tag(both ? '2nd=3rd' : name, a, 'w', { z: 42, al: 'right', dx: 40 }); k.tick(b[0], b[1], 26, 'n', cl((t - landed) / .3)); });
    if (past('10@right') && t < m.merge) { const a = P([BX_(3), MY - 1.0, 0]), b = P([BX_(4), MY - 1.0, 0]); k.pts([[a[0] - 30, a[1] - 14], [a[0] - 30, a[1]], [b[0] + 30, b[1]], [b[0] + 30, b[1] - 14]], 'g', 8); }
    if (past('11@2') && !past(12)) [0, 1].forEach(r => { const p = P([3.75, ROW[r], 0]); k.disc(String(r + 1), p[0], p[1], 36, 'g', { k: on('11@2', .3) }); });
    if (past('12@rest') && !past(13)) mid('these are fine', 'g', on('12@rest', .3), MY - 1.3, 50, BX_(5.3));
  },
});
}
export default F;
