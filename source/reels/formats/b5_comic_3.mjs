// Comic book: a tower and not enough rope, football fans filing past a steward, twenty hats sorting themselves. Runs on core/lesson.mjs with the comic filter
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

// ------------------------------------------------------------------ 375 · a 200 m tower and 150 m of rope. 25 m to a unit: roof at y 6, ledge at y 3
const ORG = '#ff8a1f', BLU = '#1f6fe0';
F.QQ375 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.36, .70, .95], bgb: [.82, .93, 1] }, post: comic, music: 'heist*.55', cy: [800, 975, 606], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@200', '', '200 m tower', 'b'], ['2@150', '', '150 m rope', 'r'], ['3@halfway', '', '2 hooks', 'g'], ['3@knife', '', '1 knife', 'n']],
  work: [['6@rope', 'go straight down: rope {r|stuck}'], ['7@Cut', 'cut {b|50 m}, loop in the end'], ['8@folded', '{g|100 m} folded: {b|50} more'], ['9@back', 'pull: all {g|100 m} comes back']], answer: ['11@use', 'cut 50, use 100 twice'],
  cast: { c: ['s3 h:crop/brown t:tee/red l:navy f:black nomark', -.9, 6, 0, { to: 'cam', arm: 'rest', nolook: 1 }], e: ['s5 h:crop/black t:vest/orange/white/navy l:navy f:black beard:black hat:hard/yellow nomark', -1.55, 6, 8, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'c:smile+rest', 2: 'c:worry+rest', 3: 'c:think+show', 4: 'c:worry+shrug', 5: 'c:think+chin', 6: 'c:focus+cheer', 7: 'c:focus+hold', 8: 'c:focus+cheer', 9: 'c:smile+cheer, c:happy+hold@pull', 10: 'c:happy+cheer', 11: 'c:grin+thumbs', 12: 'e:happy+thumbs+look>cam', 13: 'e:grin+wave+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    s.add(B(60, 1, 16, '#6f7590', 0, -1, -2));
    const r = rng('city375'); s.add(...N(16, i => { const x = -14 + i * 1.9 + r() * .6, h = 1.2 + r() * 2.6; return B(1.5, h, 1, ['#8fa8d8', '#a9bde6', '#7e95c9'][i % 3], x, 0, -8 - r() * 2); }), ...[[-6, 6.8], [4.6, 5.4], [6.5, 8.6]].map(([x, y]) => G(S(.7, WH, 0, 0, 0, 2), S(.5, WH, .7, -.1, 0, 2), S(.5, WH, -.7, -.12, 0, 2)).at(x, y, -10)));
    // the tower, its ledge halfway, and the two hooks
    s.add(B(3.6, 6, 1.6, '#d9624a', -1.8, 0, -.8), B(3.85, .2, 1.75, '#f3e3c3', -1.8, 5.82, -.8));
    s.add(...[.45, 1.5, 3.45, 4.5].flatMap(y => [-2.85, -1.8, -.75].map(x => G(B(.66, .74, .06, '#f3e3c3', 0, -.05, 0), B(.54, .62, .08, '#8fd0f0', 0, .01, .01)).at(x, y, .01))));
    s.add(B(1.6, .2, 1.2, '#f3e3c3', .8, 2.8, -.5), poly([[0, 0], [1.1, 0], [0, -.7]], .2, '#b98a6a', 0, 2.8, -.4));
    const hook = (x, y) => G(B(.5, .1, .16, '#3a3f55', -.22, .02, 0), T(.12, .045, '#3a3f55', 0, -.02, 0, 14)).at(x, y, .12); s.add(hook(.45, 6), hook(1.62, 2.98));
    // the lift on the roof: out of order until the very end
    const doorL = B(.5, 1.12, .06, '#c9ccd4'), doorR = B(.5, 1.12, .06, '#b4b8c4');
    s.add(G(B(1.35, 1.5, .8, '#7b819c', 0, 0, 0), B(1.45, .12, .9, '#3a3f55', 0, 1.5, 0), B(1.02, 1.14, .04, '#ffe9a0', 0, 0, .39), doorL.at(-.255, 0, .43), doorR.at(.255, 0, .43)).at(-2.75, 6, -.45));
    const sOut = card('LIFT BROKEN', 1.2, .34, RD, WH).at(-2.75, 7.3, .04), sOk = card('LIFT OK', 1.2, .34, GN, K_).at(-2.75, 7.3, .04); s.add(sOut, sOk);
    // the knife
    const knife = G(poly([[0, -.06], [.5, -.06], [.66, .02], [.5, .08], [0, .08]], .05, '#e6e9f2'), B(.3, .15, .09, '#2a2d36', -.15, -.065, 0)); s.add(knife);
    s.P.c.root.scale.setScalar(.8); s.P.e.root.scale.setScalar(.72);
    const J = s.J = { h200: w(2, '200', -.1), r150: w(2, '150', -.2), hk1: w(3, 'hook', -.1), hk2: w(3, 'another', -.1), half: w(3, 'halfway', -.1), knife: w(3, 'knife', -.2), how: w(4, null, 0),
      go: w(6, 'climb', -.1), stuck: w(6, 'rope', -.2), back: w(7, 'back', -.5), cut: w(7, 'Cut', 0), tie: w(7, 'Tie', -.1), loop: w(7, 'loop', -.2), thread: w(8, 'put', -.1), climb: w(8, 'climb', -.1), let: w(9, 'let', -.1), pull: w(9, 'pull', -.1), tie2: w(10, null, 0), down: w(10, 'need', -.3), cut2: w(11, 'cut', -.1), twice: w(11, 'twice', -.2) };
    const gst = s.u[s.u.length - 2].s - .5; J.q = gst;
    // where the climber's feet are
    const ROOF = [-.55, 6, .2], HANG = [.45, 5.2, .45], LEDGE = [.85, 3, .3], BOT = [2.0, 0, .4];
    const MV = [[J.go, ROOF, HANG, .35], [J.go + .35, HANG, [.45, 3, .45], 1.0], [J.go + 1.35, [.45, 3, .45], LEDGE, .3], [J.back, LEDGE, ROOF, .5], [J.climb, ROOF, HANG, .4], [J.climb + .4, HANG, [.45, 3, .45], 1.5], [J.climb + 1.9, [.45, 3, .45], LEDGE, .35], [J.down, LEDGE, [2.0, 2.3, .45], .4], [J.down + .4, [2.0, 2.3, .45], BOT, 1.3]];
    const man = s.man = t => { let p = ROOF; for (const [t0, a, b, d] of MV) if (t >= t0) p = jump(a, b, (t - t0) / d, abs(a[0] - b[0]) > .7 ? .35 : 0); return p; };
    intro(s, sign_('HUDSON RIVER TRADING', 'Not enough rope #375'), 0, 3.6, 2.4);
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.4], h: 5.84, el: 4 }, 0], [{ t: .95 }, cam(-.45, 3.75, 128, 3), 1.8], ['4+-.45', cam(-.3, 3.75, 112, 3), 1], [{ t: s.u[5].s - .82 }, cam(1.35, 5.2, 135, 2), .9], [{ t: J.tie2 - .2 }, cam(-.2, 3.3, 88, 2), 1], [{ t: gst - .1 }, cam(-2.15, 6.75, 250, 3), .9]], .15);
    s.sfx.push({ n: 'slidedown', t: J.r150, g: .5 }, { n: 'pop', t: J.hk1, g: .5 }, { n: 'pop', t: J.hk2, g: .5 }, { n: 'slide', t: J.go, g: .5 }, { n: 'wrong', t: J.stuck, g: .35 }, { n: 'swoop', t: J.back, g: .4 }, { n: 'swish', t: J.cut, g: .8 }, { n: 'pop', t: J.loop, g: .5 }, { n: 'slide', t: J.thread, g: .5 }, { n: 'slide', t: J.climb, g: .5 }, { n: 'whoosh', t: J.pull, g: .6 }, { n: 'slide', t: J.down, g: .5 }, { n: 'ding', t: J.twice, g: .4 }, { n: 'ding', t: gst + .5, g: .7 }, { n: 'slide', t: gst + .6, g: .5 });
    return t => {
      const p = man(t); const c = s.P.c.root; c.position.set(...p); c.rotation.y = 0;
      const open = eio((t - gst - .5) / .7); doorL.position.x = -.255 - .42 * open; doorR.position.x = .255 + .42 * open; doorL.scale.x = doorR.scale.x = 1 - .75 * open; doorL.position.z = doorR.position.z = .43;
      sOut.visible = t < gst + .5 && !(t > s.u[5].s - .8 && t < gst - .1); sOk.visible = t >= gst + .5; sOk.scale.setScalar(Math.max(.001, back(cl((t - gst - .5) / .35))));
      const e = s.P.e.root; e.visible = t >= gst; e.position.set(-1.55, 6, .25);
      const chop = sin(PI * cl((t - J.cut) / .4)); knife.visible = t > J.knife && (t < J.go || t > J.back + .45) && t < J.tie + .6; const kn = t < J.cut - .3 ? [-.35, 6.75, .5] : [.55, 4.5 - .35 * chop + .15, .6]; knife.position.set(...kn); knife.rotation.z = t < J.cut - .3 ? .5 : -.9 * chop; knife.scale.setScalar(Math.max(.001, back(cl((t - J.knife) / .35)) * 1.15));
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t > J.q + .3) return; const near = 1 - cl((t - J.q) / .3);
    const pt = (x, y) => [x, y, .35];
    const rope = (pts, c, q = 1, a = 1) => { if (q <= 0) return; let L = 0; const d = pts.slice(1).map((p, i) => { const v = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]); L += v; return v; }); let left = L * cl(q); const Q = [P(pt(...pts[0]))]; for (let i = 0; i < d.length && left > 0; i++) { const f = Math.min(1, left / (d[i] || 1)); Q.push(P(pt(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)))); left -= d[i]; } k.pts(Q, c, 15, { a: a * near, casing: K_ }); };
    const lab = (str, x, y, c, q, z = 56, a = 1) => { const p = P(pt(x, y)); k.tag(str, [p[0], p[1]], c, { k: q, z, a: a * near }); };
    const ring = (x, y, q, a = 1) => { if (q <= 0) return; k.pts(N(25, i => P(pt(x + .34 * cos(TAU * i / 24), y + .34 * sin(TAU * i / 24)))), RD, 9, { a: q * a * near }); };
    const bar = (x, y0, y1, str, c, q, a = 1, side = 0) => { if (q <= 0) return; k.dim(pt(x, y0), pt(x, lerp(y0, y1, eo(q))), '', c, { w: 11, a: a * near }); lab(str, x + side, (y0 + y1) / 2, c, cl(q * 1.5 - .4), 56, a); };
    if (t > 2.4 && t < at(4) - .4) { const p = P([-2.75, 7.45, .04]); k.tag('LIFT BROKEN', [p[0], p[1] - 4], 'r', { k: cl((t - 2.4) / .3), z: 46 }); }
    // ---- the facts, and they stay while you think
    const pre = 1 - cl((t - at(6) + .5) / .3);
    if (past('2@200') && pre > 0) bar(-3.85, 6, 0, '200 m', 'w', on('2@200', .6), pre, .05);
    if (t > J.hk1 && pre > 0) ring(.45, 5.98, on('3@hook', .3), pre);
    if (t > J.hk2 && pre > 0) ring(1.62, 2.96, on('3@another', .3), pre);
    if (t > J.half && pre > 0) { bar(2.55, 3, 0, '100 m', BLU, on('3@halfway', .4), pre); bar(2.55, 6, 3.04, '100 m', BLU, on('3@halfway', .4), pre); }
    // the whole rope, hanging from the roof: it stops short
    if (t > J.r150 && t < J.cut) { const q = cl((t - J.r150) / .8); rope([[.45, 6], [.45, 1.5]], ORG, q); lab('150 m', 1.35, 4.5, 'r', cl(q * 2 - 1), 60, 1 - cl((t - J.go) / .3)); }
    if (t > J.how && t < at(6) - .5) { const q = on(4, .35); k.line(pt(.45, 1.45), pt(.45, .05), RD, 10, { k: q, dash: [18, 20], a: near }); lab('?', 1.05, .8, 'r', q, 90); }
    if (t > J.stuck && t < J.cut) { const q = cl((t - J.stuck) / .3); rope([[.45, 6], [.45, 1.5]], RD, 1, q * (.55 + .45 * abs(sin(t * 6)))); lab('stuck up there!', 1.7, 5.45, 'r', q, 52); }
    // ---- cut it: a short piece with a loop, and a long piece
    const cutAt = 4.5;
    if (t >= J.cut) {
      const ap = cl((t - J.cut) / .35);
      // the short piece, tied to the roof
      rope([[.45, 6], [.45, cutAt]], BLU);
      if (t > J.loop) { const q = back(cl((t - J.loop) / .35)); k.pts(N(21, i => P(pt(.45 + .16 * q * cos(TAU * i / 20), cutAt - .14 * q + .16 * q * sin(TAU * i / 20)))), BLU, 12, { casing: K_, a: near }); }
      lab('50 m', -.3, 5.25, BLU, ap, 56, 1 - cl((t - J.pull - .4) / .3) + cl((t - J.cut2) / .3));
      const loopY = cutAt - .28;
      if (t < J.thread) { const x = lerp(.45, 1.45, eio((t - J.cut) / .5)), y = lerp(0, .35, eio((t - J.cut) / .5)); rope([[x, cutAt - y], [x, 1.5 - y]], ORG); lab('100 m', x + .7, 3.25, ORG, cl((t - J.cut - .3) / .3), 56); }
      else if (t < J.pull) { const q = eio((t - J.thread) / .8), a = lerp(1.45, .68, cl(q * 2)), b = lerp(1.45, .22, cl(q * 2)); const e = lerp(1.9, 3.02, cl(q * 2 - .6));
        rope([[b, e], [b, loopY - .2], [.45, loopY], [a, loopY - .2], [a, 3.02]], ORG); if (t > at('8@100') - .1) { lab('50 m', -.35, 3.7, ORG, on('8@100', .3), 56); lab('50 m', 1.35, 3.7, ORG, on('8@folded', .3), 56); } }
      else if (t < J.tie2) { const q = eio((t - J.pull) / .9); const top = lerp(loopY, 3.02, cl(q * 2 - 1)); if (q < .5) rope([[.22, lerp(3.02, loopY - .1, q * 2)], [.22, loopY - .2], [.45, loopY], [.68, loopY - .2], [.68, 3.02]], ORG); else rope([[.68, top + .05], [.95, 3.12], [1.35, 3.05]], ORG); lab('100 m back!', 1.55, 3.7, ORG, on('9@back', .3), 60); }
      else { const q = cl((t - J.tie2) / .7); rope([[1.62, 2.98], [2.0, 2.95], [2.0, .05]], ORG, q); lab('100 m', 3.1, 1.5, ORG, on('10@exactly', .3), 62); }
    }
    if (past('6@ledge') && t < J.back) { bar(2.55, 6, 3.04, '100 m', 'w', on('6@ledge', .3), 1); }
    // cut off 50, use the 100 twice
    if (t > J.twice) { lab('use 1', .95, 3.75, ORG, on('11@twice', .3), 56); lab('use 2', 2.85, .85, ORG, cl((t - J.twice - .3) / .3), 56); rope([[.68, 4.2], [.68, 3.02]], ORG, on('11@twice', .4), .9); rope([[.22, 4.2], [.22, 3.02]], ORG, on('11@twice', .4), .9); }
  },
});

// ------------------------------------------------------------------ 414 · nine football fans file past a steward who can hold one team and one number
const TEAMS = ['B', 'B', 'R', 'R', 'R', 'Y', 'R', 'Y', 'R'], TC = { R: '#ef3329', B: '#1f6fe0', Y: '#ffd92e' }, TN = { R: 'REDS', B: 'BLUES', Y: 'YELLOWS' };
const SKINS = ['#f0c29a', '#c98d62', '#8d5a3b', '#f6d3b0', '#a8714a'];
const fanFig = (c, i) => { const sk = SKINS[(i * 3 + 1) % 5]; return G(...[-1, 1].map(q => B(.2, .42, .22, '#2a2d40', q * .14, 0, 0)), R(.74, .68, .44, c, 0, .4, 0, .16), B(.76, .1, .46, WH, 0, .66, 0), ...[-1, 1].map(q => R(.14, .52, .2, c, q * .42, .5, 0, .06).rz(q * .2)), S(.29, sk, 0, 1.34, 0, 2), S(.3, ['#2a1c14', '#6b3d1e', '#e0b040', '#15121a'][i % 4], 0, 1.45, -.06, 2).sc(1.04, .8, 1), ...[-1, 1].map(q => B(.055, .08, .03, K_, q * .1, 1.34, .28)), B(.14, .035, .03, K_, 0, 1.19, .28)); };
F.QQ414 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Quant puzzles', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.98, .56, .34], bgb: [1, .86, .55] }, post: comic, music: 'march*.45', cy: [800, 940, 612], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@half', '', 'over half: 1 team', 'r'], ['3@1', '', 'remember 1 team', 'b'], ['3@1#2', '', 'and 1 number', 'g']],
  work: [['6@Remember', 'keep their team, count {g|1}'], ['7@add', 'same {n|+1}, different {r|−1}'], ['8@zero', 'at 0? start again'], ['9@cancelling', 'each −1 cancels {b|2} fans']], answer: ['11@right', 'the team left wins'],
  cast: { s: ['s2 h:side/brown t:vest/orange/white/navy l:navy f:black mo:brown hat:cap/navy nomark', -3.35, 2.05, 8, { to: 'cam', arm: 'rest', nolook: 1 }], p: ['s1 h:crop/ginger t:stripe/yellow/navy l:navy f:white beard:ginger hat:beanie/navy nomark', -14, 0, 0, { to: 'cam', arm: 'hold', nolook: 1 }] },
  acts: { 1: 's:smile+rest', 2: 's:focus+rest', 3: 's:worry+headhold', 4: 's:think+chin', 6: 's:focus+count', 7: 's:focus+count', 8: 's:worry+headhold, s:focus+count@start', 11: 's:grin+thumbs', 12: 'p:happy+hold+look>cam', 13: 'p:grin+hold+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // the ground: a stadium wall with arches, floodlights, a pie stand
    s.add(B(60, 1, 16, '#8a8fa6', 0, -1, -3), B(22, .03, .16, WH, 0, 0, 1.6));
    s.add(B(20, 2.25, .6, '#b4553f', 0, 0, -2), B(20.2, .18, .75, '#f3e3c3', 0, 2.25, -2), ...N(9, i => G(B(1.0, 1.1, .1, '#5a2f35', 0, 0, 0), C(.5, .5, .1, '#5a2f35', 0, -.05, 0, 18).rx(PI / 2).at(0, 1.1, 0)).at(-6.6 + i * 1.65, 0, -1.69)));
    s.add(...[-6.3, 6.3].map(x => G(C(.1, .14, 6.2, '#c9ccd4', 0, 0, 0, 8), B(1.3, .8, .2, '#3a3f55', 0, 6.2, 0), ...N(6, i => S(.14, '#fff6c0!', -.4 + (i % 3) * .4, 6.42 + (i / 3 | 0) * .34, .14, 1))).at(x, 0, -4)));
    s.add(G(B(1.6, 1.0, .7, '#f4f1ec', 0, 0, 0), ...N(6, i => B(.3, .07, .9, i % 2 ? RD : WH, -.75 + i * .3, 2.0, .1).rx(.3)), ...[-1, 1].map(q => C(.04, .04, 2, '#8a8f9c', q * .75, 0, -.3, 8)), card('PIES', 1.1, .46, YL).at(0, .55, .37)).at(6.0, 0, -.6));
    // the steward's box, up where they can see the line
    s.add(B(1.6, .18, 1.1, '#f3e3c3', -3.7, 2.52, -1.2), ...[-1, 1].map(q => C(.07, .07, 2.55, '#3a3f55', -3.7 + q * .65, 0, -1.2, 8)), B(9.6, .55, .8, '#c9ccd4', 0, 0, -.6));
    s.P.s.root.scale.setScalar(1.2);
    const fans = TEAMS.map((tm, i) => { const f = fanFig(TC[tm], i); s.add(f); return f; });
    const slot = s.slot = i => (i - 4) * .95;
    const J = s.J = { walk: w(2, 'line', -.6), you: w(2, 'you', -.1), half: w(2, 'half', -.2), mem: w(3, 'remember', -.3), t1: w(3, '1', -.1), n1: w(3, '1#2', -.1), how: w(4, null, 0), start: w(6, null, -.1), forget: w(8, 'forget', -.1), canc: w(9, '2', -.2), rest: w(10, null, .1), enough: w(10, 'enough', -.2), win: w(11, 'left', -.2), right: w(11, 'right', -.2) };
    const T0 = [w(6, 'first', -.2), w(7, 'same', -.2), w(7, "don't", -.2), w(8, 'zero', -.6), w(8, 'whoever', -.2), J.rest, J.rest + .55, J.rest + 1.1, J.rest + 1.65]; J.T = T0;
    // what the steward holds, from each moment on: [time, team, number]
    s.mem = [[T0[0] + .25, 'B', 1], [w(7, 'add', -.05), 'B', 2], [w(7, 'take', -.05), 'B', 1], [w(8, 'zero', -.05), 'B', 0], [J.forget, null, 0], [T0[4] + .3, 'R', 1], [T0[5] + .2, 'R', 0], [T0[6] + .2, 'R', 1], [T0[7] + .2, 'R', 0], [T0[8] + .2, 'R', 1]];
    const q = guest(s, 'p', { x: 560, y: 600, h: 230, from: 'right', keep: 1 }), gst = s.u[s.u.length - 2].s - .45; J.q = gst;
    const pie = G(C(.34, .24, .16, '#c9ccd4', 0, -.06, 0, 18), C(.31, .31, .06, '#c98a3a', 0, .09, 0, 18), S(.3, '#eaa63e', 0, .13, 0, 2).sc(1, .5, 1), T(.3, .035, '#f3c56a', 0, .16, 0, 18).rx(PI / 2), ...[-1, 0, 1].map(q => B(.035, .03, .16, '#7a2a1c', q * .09, .27, 0).ry(q * .4))).at(0, .84, .52).rx(.5); s.P.p.root.add(pie);
    intro(s, sign_('TWO SIGMA', 'One name, one number #414'), 0, 3.7, 2.4);
    orbit(s, [[{ t: 0 }, { at: [0, 3.7, 2.4], h: 5.84, el: 6 }, 0], [{ t: .95 }, cam(0, 2.55, 118, 8), 1.8], ['4+-.45', cam(0, 2.5, 116, 8), 1], [{ t: s.u[5].s - .82 }, cam(0, 2.45, 118, 8), .7]], .12);
    s.sfx.push({ n: 'whoosh', t: J.walk, g: .4 }, ...T0.map(t => ({ n: 'swoop', t, g: .4 })), ...s.mem.map(m => ({ n: 'pop', t: m[0], g: .45 })), { n: 'wrong', t: J.canc, g: .3 }, { n: 'ding', t: J.right, g: .5 });
    return t => {
      let cur = -1; T0.forEach((x, i) => { if (t >= x) cur = i; }); if (t > J.canc - .6 && t < J.rest) cur = -1; if (t > J.enough) cur = -1;
      fans.forEach((f, i) => { const u = cl((t - J.walk - i * .16) / 1.5), x = slot(i) + 11 * (1 - eo(u));
        const step = cur === i ? eio((t - T0[i]) / .3) : i < 8 && cur === i + 1 ? 1 - eio((t - T0[i + 1]) / .3) : 0;
        const red = TEAMS[i] === 'R' && t > J.half ? sin(PI * cl((t - J.half - i * .04) / .45)) * .35 : 0; const won = i === 8 && t > J.win ? eio((t - J.win) / .35) : 0;
        f.position.set(x, (i % 2 ? .55 : 0) + red + (u < 1 ? .09 * abs(sin(t * 10 + i)) : 0) + .1 * sin(PI * cl(step)), (i % 2 ? -.55 : .2) + .7 * step + .7 * won); f.scale.setScalar(1.3 + .12 * won); });
      s.P.s.root.position.set(-3.7, 2.7, -1.1);
      if (t >= gst) q(t); else s.P.p.root.visible = false;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t > J.q + .3 || t < 2.3) return; const near = (1 - cl((t - J.q) / .3)) * cl((t - 2.3) / .4);
    const F_ = (i, y = 0, z = 0) => P([s.slot(i), y, z]);
    // ---- the two things in your head
    const c = P([.6, 4.05, -.8]), u = c[3] || P([0, 0, 0])[3], W = 5.5 * u, H = 1.95 * u;
    let m = null, mt = 0; for (const q of s.mem) if (t >= q[0]) { m = q; mt = q[0]; }
    if (past('3@remember') || past(6)) { g.save(); g.globalAlpha *= near * cl((t - J.mem) / .3); g.translate(c[0], c[1]);
      g.fillStyle = K_; g.fillRect(-W / 2 - 8, -H / 2 - 8, W + 16, H + 16); g.fillStyle = WH; g.fillRect(-W / 2, -H / 2, W, H); g.fillStyle = K_; g.fillRect(-4, -H / 2, 8, H);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${.34 * u}px Bang`; g.fillStyle = K_; g.fillText('1 TEAM', -W / 4, -H / 2 + .28 * u); g.fillText('1 NUMBER', W / 4, -H / 2 + .28 * u);
      const pop = 1 + .25 * sin(PI * cl((t - mt) / .3)); const team = m && m[1];
      g.save(); g.translate(-W / 4, .24 * u); if (team) { g.scale(pop, pop); g.fillStyle = K_; g.fillRect(-.93 * u, -.46 * u, 1.86 * u, .92 * u); g.fillStyle = TC[team]; g.fillRect(-.86 * u, -.39 * u, 1.72 * u, .78 * u); g.fillStyle = team === 'Y' ? K_ : WH; g.font = `${.56 * u}px Bang`; g.fillText(TN[team], 0, .04 * u); } else { g.fillStyle = '#9a9aac'; g.font = `${.9 * u}px Bang`; g.fillText('?', 0, 0); } g.restore();
      g.save(); g.translate(W / 4, .24 * u); g.scale(pop, pop); g.fillStyle = m ? (m[2] ? K_ : RD) : '#9a9aac'; g.font = `${1.05 * u}px Bang`; g.fillText(m ? String(m[2]) : '?', 0, 0); g.restore(); g.restore(); }
    if (past('2@you') && !past('3@remember')) { const p = P([-3.7, 5.05, -1.1]); k.tag('YOU', [p[0], p[1]], 'w', { k: on('2@you', .3), z: 60, a: near }); }
    if (past('2@half') && !past(3)) { const p = P([.6, 3.2, 0]); bam(g, '5 OF 9 ARE RED', p[0], p[1], 84, YL, { k: back(on('2@half', .35)) * near }); }
    if (past(4) && !past(6)) { const p = P([.6, 2.9, 0]); bam(g, 'WHICH TEAM?', p[0], p[1], 92, YL, { k: back(on(4, .35)) * near }); }
    // the one being counted
    J.T.forEach((t0, i) => { const t1 = i < 8 ? J.T[i + 1] : J.enough; if (t < t0 || t >= t1 || (t > J.canc - .6 && t < J.rest) || t > J.enough) return; const p = F_(i, i % 2 ? 3.05 : 2.6, i % 2 ? .15 : .9); k.arrow(p[0], p[1] - 66, p[0], p[1] + 8, RD, 14, { k: cl((t - t0) / .25), a: near, h: 34 }); });
    // cancelled in pairs: a bracket under the two, then a cross through each
    const pair = (a, b, t0, row) => { const q = cl((t - t0) / .35); if (q <= 0) return; const p = F_(a, .3, .2), r = F_(b, .3, .2), y = p[1] + 12 + row * 22; k.pts([[p[0], p[1] + 6], [p[0], y], [lerp(p[0], r[0], q), y], ...(q >= 1 ? [[r[0], r[1] + 6]] : [])], RD, 9, { a: near }); [a, b].forEach(i => { const c_ = F_(i, i % 2 ? 1.45 : .9, i % 2 ? -.25 : .5); k.cross(c_[0], c_[1], 36, WH, q * near, 16); }); };
    pair(0, 2, J.canc, 0); pair(1, 3, J.canc + .35, 1); pair(4, 5, J.T[5] + .25, 0); pair(6, 7, J.T[7] + .25, 0);
    if (past('10@enough') && t < J.win) { const p = P([.6, 2.9, 0]); bam(g, '5 REDS v 4 OTHERS', p[0], p[1], 80, YL, { k: back(on('10@enough', .35)) * near }); }
    if (t > J.win) { const p = F_(8, 1.1, .9); k.pts(N(33, j => { const A = TAU * j / 32; return [p[0] + 92 * cos(A), p[1] + 150 * sin(A)]; }), GN, 14, { a: cl((t - J.win) / .3) * near }); if (t > J.right) { const q = P([.6, 2.9, 0]); k.tick(q[0] - 190, q[1], 40, GN, on('11@right', .3), 18); bam(g, 'REDS!', q[0] + 20, q[1], 120, YL, { k: back(on('11@right', .3)) * near }); } }
  },
});

// ------------------------------------------------------------------ 473 · twenty people in red and blue hats make one line without a word
const HAT = { R: '#ef3329', B: '#1f6fe0' };
const COL = 'RBRRBRBBRBRRBBRBRRBB'.split('');
const ORDERS = (() => { const L = [[]]; let l = []; for (let k = 0; k < 20; k++) { let i = 1; while (i < l.length && COL[l[i]] === COL[l[i - 1]]) i++; i = Math.min(i, l.length); l = [...l.slice(0, i), k, ...l.slice(i)]; L.push(l); } return L; })();
const hatM = c => G(S(.3, c, 0, 0, 0, 2).sc(1, .95, 1), C(.4, .4, .07, c, 0, -.07, 0, 20), S(.09, c, 0, .31, 0, 1));
const hatter = i => { const sk = SKINS[(i * 7 + 2) % 5], tee = ['#f4f1ec', '#c9cfdd', '#e8d5b0'][i % 3]; const o = G(...[-1, 1].map(q => B(.13, .34, .18, '#2a2d40', q * .09, 0, 0)), R(.44, .56, .32, tee, 0, .32, 0, .12), S(.23, sk, 0, 1.08, 0, 2), ...[-1, 1].map(q => B(.045, .065, .03, K_, q * .08, 1.05, .22)), B(.1, .03, .03, K_, 0, .95, .22)); o.hats = { R: hatM(HAT.R), B: hatM(HAT.B), '?': hatM('#8d91a3') }; Object.values(o.hats).forEach(h => o.add(h.at(0, 1.27, 0))); return o; };
F.QQ473 = lesson({
  skin, n: 13, ask: 4, feats: ['Brainteasers', 'Logic games', 'Interview questions'], mood: 'day', look: { ...LOOK, bgt: [.30, .76, .66], bgb: [.80, .96, .86] }, post: comic, music: 'quirky*.55', cy: [800, 940, 612], y0: 946, rowZ: 52, rowH: 62, chipZ: 44,
  facts: [['2@20', '', '20 people', 'b'], ['2@red', '', 'red or blue', 'r'], ['2@talk', '', 'no talking', 'g'], ['3@line', '', '1 line, by colour', 'n']],
  work: [['6@see', "you see {b|everyone else's} hat"], ['7@gap', 'step in where colours meet'], ['8@right', '{r|red} or {b|blue}: you fit'], ['9@end', 'one colour so far? go on the end']], answer: ['11@meet', 'step in where colours meet'],
  cast: { q: ['s3 h:curly/ginger t:tee/yellow l:navy f:white nomark', -14, 0, 0, { to: 'cam', arm: 'rest', nolook: 1 }] },
  acts: { 1: 'q:happy+rest', 12: 'q:sus+headhold+look>cam, q:grin+cheer+look>cam@off', 13: 'q:grin+cheer+look>cam' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o;
    // a school hall: wooden floor, a painted line to stand on, high windows
    s.add(B(60, 1, 14, '#d9a066', 0, -1, -1), ...N(24, i => B(.04, .012, 9, '#b57d48', -13.8 + i * 1.2, 0, -1)), B(30, .03, .12, WH, 0, 0, .45));
    s.add(B(60, 14, .4, '#f3e3c3', 0, 0, -4), B(60, .5, .5, '#c8705a', 0, 0, -3.9), ...N(9, i => G(B(1.3, 2.2, .1, WH, 0, -.1, 0), B(1.1, 2.0, .14, '#8fd0f0', 0, 0, .01)).at(-8.8 + i * 2.2, 5.4, -3.78)));
    // two benches the others wait on
    const benches = [[1.75, -.9], [3.3, -1.8]].map(([y, z]) => { const b = G(B(8.2, .2, .6, '#c8705a', 0, y - .2, z), ...[-1, 1].map(q => B(.14, y - .2, .14, '#8d4a3c', q * 3.9, 0, z - .2))); s.add(b); return b; });
    const PP = N(20, i => { const o = hatter(i); s.add(o); return o; });
    const seat = s.seat = i => { const row = i % 2, j = i / 2 | 0; return [(j - 4.5) * .8 + (row ? .16 : -.16), row ? 3.3 : 1.75, row ? -1.8 : -.9]; };
    const J = s.J = { in: w(2, '20', -.4), col: w(2, 'red', -.2), own: w(2, 'own', -.2), talk: w(2, 'talk', -.2), goal: w(3, 'line', -.2), unline: w(3, 'blues', 1.0), join: w(6, 'join', -.1), turn: w(6, 'turn', -.3), see: w(6, 'see', -.1), stop: w(7, 'reds', -.1), start: w(7, 'blues', -.1), step: w(7, 'step', -.1), red: w(8, 'red', -.1), blue: w(8, 'blue', -.1), right: w(8, 'right', -.2), same: w(9, 'same', -.5), end: w(9, 'stand', -.2), next: w(10, null, -.1), meet: w(11, 'meet', -.3) };
    J.unline = Math.min(J.unline, w(4, null, -.3));
    // when each person joins the line
    const JT = s.JT = N(20, k => k < 5 ? J.join + k * .32 : k === 5 ? J.step : J.next + .35 + (k - 6) * .14);
    const nAt = t => { let n = 0; while (n < 20 && t >= JT[n]) n++; return n; };
    const pitch = n => n <= 7 ? .8 : lerp(.8, .5, cl((n - 7) / 7));
    const lineX = (k, n) => { const L = ORDERS[n]; return (L.indexOf(k) - (n - 1) / 2) * pitch(n); };
    const xNow = s.xNow = (k, t) => { const n = nAt(t); if (!n) return 0; const b = lineX(k, n); if (n < 2 || ORDERS[n - 1].indexOf(k) < 0) return b; return lerp(lineX(k, n - 1), b, eio((t - JT[n - 1]) / (n > 6 ? .15 : .3))); };
    const goal = [...N(20, i => i).filter(i => COL[i] === 'R'), ...N(20, i => i).filter(i => COL[i] === 'B')];
    const where = s.where = (i, t) => {
      const home = seat(i);
      if (t < J.join - .3) { const g_ = [(goal.indexOf(i) - 9.5) * .47, 0, .45]; const u = cl((t - J.goal - goal.indexOf(i) * .02) / .6) - cl((t - J.unline) / .5); return jump(home, g_, u, .3); }
      if (i === 5) { const front = [0, 0, 1.7]; if (t < J.turn) return home; if (t < J.step) return jump(home, front, (t - J.turn) / .45, .5); if (t < J.end - .45) return jump(front, [xNow(5, t), 0, .45], (t - J.step) / .55, .35); }
      if (t < JT[i]) return home;
      const d = i > 5 ? .3 : .45; return i === 5 ? [xNow(i, t), 0, .45] : jump(home, [xNow(i, t), 0, .45], (t - JT[i]) / d, .4);
    };
    const q = guest(s, 'q', { x: 540, y: 660, h: 250, from: 'right', keep: 1 }), gst = s.u[s.u.length - 2].s - .45; J.q = gst;
    const off = w(12, 'take', -.1), his = hatM(HAT.R); s.P.q.root.add(his); J.off = off;
    intro(s, sign_('CITADEL SECURITIES', 'Red hats and blue hats #473'), 0, 3.6, 2.6);
    const t9 = s.u[8].s - .2;
    orbit(s, [[{ t: 0 }, { at: [0, 3.6, 2.6], h: 5.84, el: 8 }, 0], [{ t: .95 }, cam(0, 2.55, 128, 10), 1.8], ['4+-.45', cam(0, 2.55, 124, 10), 1], [{ t: s.u[5].s - .4 }, cam(0, .65, 220, 9), .9], [{ t: J.next - .25 }, cam(0, 2.4, 102, 9), .8], [{ t: s.u[10].s - .1 }, cam(0, 1.15, 104, 8), .7]], .12);
    s.sfx.push({ n: 'whoosh', t: J.in, g: .3 }, { n: 'swoop', t: J.goal, g: .4 }, ...JT.slice(0, 6).map(t => ({ n: 'pop', t, g: .5 })), ...[6, 9, 12, 15, 18].map(i => ({ n: 'pop', t: JT[i], g: .4 })), { n: 'swoop', t: J.turn, g: .5 }, { n: 'slide', t: J.step, g: .5 }, { n: 'ding', t: J.right, g: .4 }, { n: 'swoop', t: J.end, g: .5 }, { n: 'pop', t: off + .3, g: .7 });
    return t => {
      const demo = t > J.join + .25 && t < J.next + .4, solo = t > J.same && t < J.next + .1, gone = t > s.u[10].s - .4;
      benches.forEach(b => b.visible = !demo && !gone);
      PP.forEach((o, i) => { let p = where(i, t); const inLine = i === 5 ? t >= J.turn : t >= JT[i]; let vis = inLine || (!demo && !gone); if (t < J.join - .3) vis = true;
        if (solo && COL[i] === 'B' && i !== 5) vis = false;
        // the one who joins an all-red line stands on the end
        if (i === 5 && t > J.end - .45 && t < J.next + .1) { const reds = ORDERS[6].filter(k => COL[k] === 'R' && k !== 5); const endX = xNow(reds[reds.length - 1], t) + .8; p = jump([xNow(5, t), 0, .45], [endX, 0, .45], (t - J.end) / .5, .5); }
        const hop = .08 * sin(PI * cl((t - J.col - i * .02) / .35));
        o.position.set(p[0], p[1] + hop, p[2]); o.visible = vis; const k_ = eo(cl((t - .1 - i * .02) / .5)); o.scale.setScalar(Math.max(.001, k_));
        let h = COL[i]; if (t < J.col) h = '?'; if (i === 5 && t >= J.turn && t < J.next + .1) h = t < J.red ? '?' : t < J.blue ? 'R' : t < J.same ? 'B' : '?';
        for (const [key, m] of Object.entries(o.hats)) m.visible = key === h; });
      if (t >= gst) { q(t); const u = eio((t - off) / .5); his.position.set(.42 * u, 1.86 + .25 * u, .1); his.rotation.z = -.45 * u; his.scale.setScalar(.95); } else s.P.q.root.visible = false;
    };
  },
  draw(k) {
    const { g, t, s, on, past, P, at } = k, J = s.J; if (t > J.q + .3 || t < 2.2) return; const near = 1 - cl((t - J.q) / .3);
    const head = (i, dy = 0) => { const p = s.where(i, t); return P([p[0], p[1] + 1.3 + dy, p[2]]); };
    // nobody knows their own
    if (t > J.own && t < J.talk) N(20, i => { const p = head(i, .55); bam(g, '?', p[0], p[1], 58, WH, { k: back(cl((t - J.own - i * .02) / .25)) * near }); });
    if (t > J.talk && !past(3)) { const p = P([0, 2.75, 0]); bam(g, 'SHHH!', p[0], p[1], 130, YL, { k: back(cl((t - J.talk) / .3)) * near }); }
    if (t > J.goal + .5 && t < J.unline) { const q = cl((t - J.goal - .5) / .3), a = P([-2.4, -.35, .45]), b = P([2.4, -.35, .45]); k.tag('all reds', [a[0], a[1] + 20], 'r', { k: q, z: 62 }); k.tag('all blues', [b[0], b[1] + 20], 'b', { k: q, z: 62 }); }
    if (past(4) && !past(6) && t > J.unline + .3) { const p = P([0, 1.0, .45]); bam(g, 'HOW?', p[0], p[1], 190, YL, { k: back(cl((t - J.unline - .3) / .3)) * near }); }
    // your turn
    if (t > J.turn + .3 && t < J.stop) { const p = head(5, -1.55); k.tag('YOU', [p[0], p[1] + 24], 'w', { k: cl((t - J.turn - .3) / .3), z: 60 }); }
    if (t > J.see && t < J.stop) { const e = head(5, -.2); ORDERS[5].forEach((i, j) => { const p = head(i, -.02); k.seg(e[0], e[1], lerp(e[0], p[0], cl((t - J.see - j * .08) / .25)), lerp(e[1], p[1], cl((t - J.see - j * .08) / .25)), YL, 9, { dash: [20, 16] }); }); }
    const group = (c, str, y, q, n = 6) => { if (q <= 0) return; const L = ORDERS[n].filter(i => COL[i] === c); const xs = L.map(i => s.xNow(i, t)); const a = P([Math.min(...xs) - .36, y, .45]), b = P([Math.max(...xs) + .36, y, .45]); k.pts([[a[0], a[1] - 18], [a[0], a[1]], [b[0], b[1]], [b[0], b[1] - 18]], HAT[c], 14, { a: q }); k.tag(str, [Math.max(250, Math.min(830, (a[0] + b[0]) / 2)), a[1] + 50], c === 'R' ? 'r' : 'b', { k: q, z: 58 }); };
    const gap = () => (s.xNow(ORDERS[5].filter(i => COL[i] === 'R').pop(), t) + s.xNow(ORDERS[5].find(i => COL[i] === 'B'), t)) / 2;
    if (t > J.stop && t < J.step) { group('R', 'reds stop', -.12, cl((t - J.stop) / .3), 5); group('B', 'blues start', -.12, cl((t - J.start) / .3), 5); const p = P([gap(), 2.35, .45]); k.arrow(p[0], p[1] - 80, p[0], p[1] + 30, YL, 18, { k: cl((t - J.start) / .3), h: 40 }); }
    if (t > J.red && t < J.blue) group('R', 'end of the reds', -.12, cl((t - J.red) / .3));
    if (t > J.blue && t < J.same) group('B', 'end of the blues', -.12, cl((t - J.blue) / .3));
    if (t > J.right && t < J.same) { const p = head(5, .65); k.tick(p[0], p[1], 36, GN, cl((t - J.right) / .3), 16); }
    if (t > J.end + .45 && t < J.next - .15) { const p = head(5, .65); k.tag('on the end', [p[0] - 40, p[1]], 'w', { k: cl((t - J.end - .45) / .3), z: 58 }); }
    if (t > J.meet && t < J.q) { const L = ORDERS[20], nr = L.filter(i => COL[i] === 'R').length; const x = (s.xNow(L[nr - 1], t) + s.xNow(L[nr], t)) / 2; const p = P([x, 2.0, .45]); const q = cl((t - J.meet) / .3); k.arrow(p[0], p[1] - 130, p[0], p[1], YL, 20, { k: q, h: 44, a: near }); bam(g, 'HERE', p[0], p[1] - 175, 90, YL, { k: back(q) * near }); }
  },
});
export default F;
