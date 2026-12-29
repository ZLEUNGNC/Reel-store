// RN23: a Goldman office at night, the CV Rater on the big wall screen. Renn's one line breaks the counter; then it turns on the recruiter.
import { PR, U, G, B, R, C, S, T, D, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, back, rng } from '../../core/base2.mjs';
import { PAL } from '../../core/merch.mjs';
import { RENN } from './_renn.mjs';

const SW = 3.2, SH = 3.9, SZ = -3, SY = 1.12;   // the wall screen
const D23 = {};
D23.RN23 = {
  mood: 'nightin', look: { key: [1.3, 1.04, .76], sky: [.42, .40, .52], ground: [.34, .24, .18], bloom: .45 },
  title: "NEVER RATE\nRENN'S *CV*", music: 'funk*.35', drop: 'renn*1.4', dropWho: 'renn', endWho: 'renn',
  gap: { 2: .6, 3: .6, 4: .7, 5: 4, 6: .9, 7: 1.6, 8: 1.2, 9: 1.2, 10: .5 },
  end: { mode: 'cv', who: 'renn,hr', arm: ['inpockets', 'shrug'], x: ['smug', 'shock'] }, stk: { from: 41, to: 101, lines: ['Nothing to change'] },
  cast: { renn: [RENN, 1.3, .45, -22, { arm: 'inpockets', x: 'flat' }], hr: ['s8 h:bun/black t:suit/navy/white l:navy lash ear:gold f:black g firm:GOLDMAN_SACHS', -1.3, .3, 30, { to: 'renn' }] },
  set(s) {
    // walnut floor, green panelled wall with brass strips, tall windows on the city, the firm over the screen
    s.add(PR.floor(30, 34, '#5a3a2a').at(0, 0, 4));
    s.add(...N(22, i => B(.012, .004, 16, '#46291d', -5.25 + i * .5, 0, 3, { cast: false })), B(2.6, .012, 3.4, '#24503f', 0, 0, .2, { cast: false }));
    s.add(B(5.4, 7.6, .2, '#1f4438', 0, 0, SZ - .2), ...[-2.55, -2.0, 2.0, 2.55].map(x => B(.05, 7.6, .03, '#d9a92f', x, 0, SZ - .09)), B(5.4, .5, .08, '#4a2e22', 0, 0, SZ - .08));
    const r = rng('rn23');
    for (const q of [-1, 1]) { s.add(B(4.4, 7.6, .1, '#0d1430', q * 4.9, 0, SZ - .5));
      s.add(...N(60, () => B(.11, .15, .02, r() < .6 ? '#ffd98a!' : '#8fb0ff!', q * (3.1 + r() * 3.4), .2 + r() * 3.0 * r(), SZ - .42)));
      s.add(...[2.8, 4.4, 6.0].map(x => B(.12, 7.6, .14, '#c9a24a', q * x, 0, SZ - .3)), B(4.4, .1, .14, '#c9a24a', q * 4.9, 3.7, SZ - .3)); }
    const [bg, fg] = PAL['GOLDMAN SACHS'];
    s.add(G(B(3.3, .74, .08, '#d9a92f', 0, -.37, -.02), texq(3.16, .6, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); block(g, 'GOLDMAN SACHS', 0, 0, w, h, { font: 'InterX', c: fg }); }, 0, 0, .03, 0, { res: 300, glow: 1 })).at(0, 5.86, SZ));
    s.add(...[-2.35, 2.35].map(x => G(C(.2, .26, .5, '#d9a92f', 0, 0, 0, 14), S(.36, '#3f7a4a', 0, .8, 0, 1), S(.25, '#4f9a5a', .1, 1.15, .05, 1)).at(x, 0, -2.4)));
    const lamps = [-2.2, 2.2].map(x => { const on = S(.14, '#ffe9b0!', x, 5.2, -1.2, 1), off = S(.14, '#3a3a46', x, 5.2, -1.2, 1); s.add(on, off, C(.012, .012, 2.2, '#2a2b33', x, 5.3, -1.2, 6), C(.06, .24, .18, '#d9a92f', x, 5.26, -1.2, 14)); return [on, off, x]; });
    // the wall screen
    const A = {};
    const rate = (g, w, h, v, lines, t) => U.screen(g, w, h, 'cv', t, { from: v, to: v, lines });
    const cracks = (g, w, h, k) => { const q = rng('crk'); g.lineCap = g.lineJoin = 'round'; for (let i = 0; i < 11; i++) { let x = w * .5, y = h * .34, a = i / 11 * TAU + q() * .4; const P = [[x, y]]; for (let j = 0; j < 7; j++) { a += (q() - .5) * .9; const d = w * (.05 + q() * .08) * k; x += cos(a) * d; y += sin(a) * d; P.push([x, y]); } for (const [c, lw] of [['#ffffff', w * .016], ['#0e1330', w * .007]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); P.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); } } };
    const draw = (g, w, h, t) => {
      if (t >= A.hers) return rate(g, w, h, lerp(0, 23, eo((t - A.hers) / .9)), ['Cut "people person"', 'Add one number', 'Lose the clip art'], t - A.hers);
      if (t >= A.think) { rate(g, w, h, 101, ['Thinking' + '.'.repeat(1 + Math.floor(t * 2.5) % 3)], 0); return cracks(g, w, h, 1); }
      if (t >= A.broke) { const f = Math.floor(t * 14), v = t < A.broke + 1.6 ? [101, 888, 101, 404, 101, 999][f % 6] : 101; rate(g, w, h, v, ['Nothing to change'], 9); if (t < A.broke + 1.6) { const q = rng('g' + f); for (let i = 0; i < 6; i++) { g.fillStyle = ['rgba(255,60,90,.45)', 'rgba(60,220,255,.45)', 'rgba(14,19,48,.55)'][i % 3]; g.fillRect((q() - .5) * w * .2, q() * h, w, h * (.008 + q() * .03)); } } return cracks(g, w, h, eo((t - A.broke) / .3)); }
      if (t >= A.one) return rate(g, w, h, 101, ['Nothing to change'], 9);
      if (t >= A.count) return rate(g, w, h, 100 * cl((t - A.count) / (A.hundred - A.count)), ['Reading one line'], t >= A.hundred ? 9 : 0);
      if (t >= A.watch) return rate(g, w, h, 0, ['Upload your CV'], 0);
      rate(g, w, h, lerp(0, 63, eio((t - A.demo) / 1.4)), ['Add a number', 'Cut "hard-working"', 'Lead with a verb'], t >= A.lines ? t - A.lines + .45 : 0);
    };
    const face = texq(SW, SH, draw, 0, SH / 2, .1, 0, { glow: 1, dyn: 1, res: 170 });
    const scr = G(R(SW + .2, SH + .2, .16, '#0e1330', 0, -.1, 0, .06), face); scr.position.set(0, SY, SZ); s.prop('scr', scr);
    const lab = (tx, bg2, c) => { const q = sign(tx, 2.2, .42, { bg: bg2, c, font: 'InterX', d: .08, res: 240, glow: 1 }, 0, SY + SH + .3, SZ + .08); s.add(q); return q; };
    const mine = lab("RENN'S CV", '#ffd23f', '#1b1626'), hers = lab('HER CV', '#e0383e', '#ffffff');
    // Renn's CV: one line. It floats from beside him into the screen.
    const page = G(R(.62, .84, .015, '#fffdf7', 0, -.42, 0, .02), texq(.58, .8, (g, w, h) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'CURRICULUM VITAE', w * .08, h * .06, w * .84, h * .08, { font: 'InterM', c: '#8a8d96' }); block(g, 'Renn.', w * .08, h * .38, w * .84, h * .22, { font: 'InterX', c: '#1b1626' }); }, 0, 0, .012, 0, { res: 500, glow: 1 })); s.add(page);
    // hers: a full page that comes off the screen and gets marked in red
    const cvp = texq(1.55, 2.05, (g, w, h, t) => { g.fillStyle = '#fffdf7'; g.fillRect(0, 0, w, h); block(g, 'THE RECRUITER · CV', w * .08, h * .03, w * .84, h * .08, { font: 'InterX', c: '#1b1626' });
      const L = ['Passionate people person', 'Hard-working team player', 'Responsible for things', 'Hobbies: emails', 'References: my mum']; L.forEach((tx, i) => { const y = h * (.16 + i * .15); block(g, tx, w * .08, y, w * .84, h * .07, { font: 'InterM', c: '#3a3f4e', al: 'left' }); g.fillStyle = '#d5d8e0'; g.fillRect(w * .08, y + h * .085, w * .7, h * .012);
        const k = cl((t - A.hers - .35 - i * .28) / .22); if (k > 0) { g.strokeStyle = '#e0242c'; g.lineWidth = h * .016; g.lineCap = 'round'; g.beginPath(); g.moveTo(w * .06, y + h * .042); g.lineTo(w * .06 + w * .86 * k, y + h * .03); g.stroke(); } });
      const k = back((t - A.hers - 1.9) / .3); if (k > 0) { g.save(); g.translate(w * .55, h * .92); g.rotate(-.09); g.scale(k, k); g.fillStyle = '#e0242c'; g.font = `${h * .075}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CHANGE ALL OF IT', 0, 0); g.restore(); } }, 0, 0, .014, 0, { res: 300, glow: 1, dyn: 1 });
    const cv = G(R(1.63, 2.13, .02, '#e0383e', 0, -1.065, 0, .03), cvp); s.add(cv);
    // sparks and glass from the screen, paper scraps
    const sp = N(90, () => { const m = B(.02, .11, .02, r() < .5 ? '#fff3a0!' : '#8fe8ff!', 0, 0, 0, { cast: false }); s.add(m); return { m, a: r() * TAU, v: 1 + r() * 2.6, x: (r() - .5) * SW * .8, y: SY + SH * (.35 + r() * .55), d: r() * 2.6, z: .5 + r() * 2 }; });
    const sh = N(34, () => { const m = B(.09 + r() * .1, .012, .07 + r() * .08, '#cfe8ff@.75', 0, 0, 0, { cast: false }); s.add(m); return { m, x: (r() - .5) * SW, y: SY + .5 + r() * SH * .7, vx: (r() - .5) * 1.6, vz: .5 + r() * 2.2, d: r() * .9 }; });
    A.demo = s.wt(2, 'hundred') - .4; A.lines = s.wt(2, 'lines') - .2; A.watch = s.wt(3); A.count = s.wt(4); A.hundred = s.wt(4, 'hundred'); A.one = s.wt(4, 'one'); A.broke = s.wt(4, 'broke'); A.think = s.wt(6); A.hers = s.wt(7, 'change') - .1;
    const up = s.wt(3, 'upload');
    s.sfx.push({ n: 'count', t: A.count }, { n: 'ding', t: A.hundred }, { n: 'level', t: A.one });
    s.cams.est = { eye: [.6, 2.3, 10.2], look: [0, 3.0, -3], fov: 42, deep: 50 };
    s.cams.scr = { eye: [0, 1.9, 6.6], look: [0, 2.95, -3], fov: 39, deep: 40 };
    s.cams.scrc = { eye: [-.7, 1.6, 4.9], look: [0, 3.05, -3], fov: 40, deep: 40 };
    s.cams.up = { eye: [2.9, 1.9, 5.4], look: [.1, 2.0, -1.2], fov: 40, deep: 30 };
    s.cams.wreck = (t, lt, k) => ({ eye: [lerp(2.6, 1.2, eio(k)), 1.3, 7.4], look: [0, 3.1, -3], fov: 44, deep: 40 });
    s.cams.page = { eye: [-.5, 1.8, 5.0], look: [-.05, 2.35, -.6], fov: 38, deep: 30 };
    return (t, c) => {
      mine.visible = t >= A.watch && t < A.hers; hers.visible = t >= A.hers;
      // the upload
      const k = eio((t - up) / .9); page.visible = t >= A.watch && k < 1; page.position.set(lerp(.75, 0, k), lerp(1.75, 3.0, k) + .04 * sin(t * 2), lerp(.7, SZ + .2, k)); page.rotation.set(0, lerp(-.2, 0, k), .03 * sin(t * 1.7)); page.scale.setScalar(1 - .5 * cl((k - .7) / .3));
      const b = t - A.broke; scr.position.x = b >= 0 && b < 1.6 ? .05 * sin(t * 53) * (1 - b / 1.6) : 0; scr.rotation.z = b > .5 ? -.035 * eo((b - .5) / .4) : 0;
      sp.forEach(o => { const u = (b - o.d * (b > 3 ? 0 : 1)); const q = b >= 0 && b < 6 ? ((b + o.d) % 1.1) : -1; o.m.visible = b > o.d * .3 && q >= 0 && q < .8 && t < A.think + 1; if (!o.m.visible) return; o.m.position.set(o.x + cos(o.a) * o.v * q, o.y + sin(o.a) * o.v * q - 3.2 * q * q, SZ + .25 + o.z * q); o.m.rotation.set(0, 0, o.a - PI / 2 + q * 2); });
      sh.forEach(o => { const q = b - .25 - o.d; o.m.visible = q >= 0 && t < A.hers; if (!o.m.visible) return; const fall = Math.min(q, Math.sqrt(o.y / 3.5)); o.m.position.set(o.x + o.vx * fall, Math.max(.02, o.y - 3.5 * fall * fall), SZ + .2 + o.vz * fall); o.m.rotation.set(fall * 7, o.x, fall * 5); if (o.y - 3.5 * fall * fall <= .02) o.m.rotation.set(0, o.x * 3, 0); });
      // the lights blow one after another
      lamps.forEach(([on, off, x], i) => { const out = b > .6 + i * .45 && t < A.think + .3; on.visible = !out; off.visible = out; });
      // her page slides off the screen towards us
      const m = eo((t - A.hers) / .6); cv.visible = t >= A.hers; cv.position.set(lerp(0, -.1, m), lerp(3.0, 2.3, m), lerp(SZ + .2, -.6, m)); cv.scale.setScalar(lerp(.3, 1, m));
      const p = s.P.renn; p.straw.rotation.x = b >= 0 && b < .9 ? -.12 * sin(b * 17) * (1 - b / .9) : 0;
    };
  },
  shots: `
1 cam est push long | hr:smile+hips | #tick
2 cam scr push long | - | #swoop ; #ding@lines
3 cam up long | hr:sus+cross | #paper@upload ; #whoosh@upload
.@One xcu renn static dutch long | renn:flat | #ding
4 cam scr long | - | #tick
.@broke cam scrc shake long | hr:shock+headhold | #crash ; #glitch ; #spark ; #zap
.@end+.3 cam wreck long | hr:scared+headhold | #crack ; #glitch:.6
.@end+2.3 low renn orbit long f28 | renn:smug | #spark:.5
5 mcu hr push long | hr:worry+shrug | #tick
6 cam scr long | hr:think+chin | #clock:.6
7 cam scrc long | - | #tick
.@change cam page long | hr:shock+gasp | #paper ; #stamp@hers ; #wah:.6@hers
8 xcu renn static dutch long | renn:flat | #ding
9 low renn orbit- long f26 | renn:smug | #tick
10 cam scr push long | hr:sad+facepalm | #tick
`,
};
export default D23;
