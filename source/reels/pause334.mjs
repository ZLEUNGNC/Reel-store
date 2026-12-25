// Reel 334: "Only 1% can pause at the right time". A loop of exactly 100 frames with one winning frame in it, so 1% is true.
// He rolls through the office on a chair. On frame WIN he fills the outline and the offer shows: DM us a screenshot. The outline is made from that frame by core/outline.mjs.
import { U, PR, card, OUT, YEL, G, B, R, C, S, T, Q, sign, texq, block, N, sin, cos, abs, PI, TAU, cl, lerp, rng, shade, rod, fuse, rr, stkLogo } from '../core/base2.mjs';
import { loadImage, createCanvas } from '@napi-rs/canvas'; import fs from 'node:fs'; import { fileURLToPath } from 'node:url';
const OL = fileURLToPath(new URL('../assets/pause/334.png', import.meta.url)), IMG = fs.existsSync(OL) ? await loadImage(OL) : null;
const PAID = ['Every firm\'s questions', 'Mock interviews', 'Unlimited CV reviews'];   // in simplytk+ and not in the free plan (simplytk.com/pricing, 25 December)
export const LOOP = 100, WIN = 62;
const P_ = u => { const k = u < -22 ? -22 + (u + 22) * .82 : u; return [-.47 - .083 * k, .95 + .315 * k]; };   // where he is, u frames before or after the winning one
let green = null; const tint = () => { if (!green && IMG) { green = createCanvas(IMG.width, IMG.height); const g = green.getContext('2d'); g.drawImage(IMG, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#22c55e'; g.fillRect(0, 0, IMG.width, IMG.height); } return green; };

export default {
  mood: 'office', noend: true, hook: false, cap: false, foot: false, music: 'none', apron: false, title: 'ONLY 1% CAN PAUSE AT THE RIGHT TIME',
  look: { sun: [-.5, .95, .62], key: [1.02, .97, .88], sky: [.5, .54, .66], ground: [.62, .63, .7], exp: 1.04, bloom: .28, vig: .22, fixf: 7, range: 30, blur: 0, maxsh: 14 },
  cast: { you: ['s2 h:curtain/brown t:suit/navy/white/red l:navy', 0, 0, 0, { to: 'cam', base: 'sit', seat: .56, arm: 'surrender', noblink: 1, nolook: 1 }] },
  shots: `1 cam main static | you:surrender+wow | -\n.+${WIN / 30} - | you:happy\n.+${(WIN + 1) / 30} - | you:wow`,   // he only smiles on the winning frame
  set(s) {
    const LP = LOOP / 30, w1 = '#eef2f8', w2 = '#dfe6f1'; s.floorY = -1;
    // the office: a blue lane down the middle, desks on both sides, windows on the left, our logo on the far wall
    const st = []; st.push(B(9.4, .1, 34, '#b9c4d8', 0, -.1, -9, { cast: false }), ...N(12, i => B(9.4, .006, .03, '#a4b1c9', 0, .001, 6 - i * 2.2, { cast: false })), ...N(6, i => B(.03, .006, 34, '#a4b1c9', -4 + i * 1.7, .001, -9, { cast: false })), B(1.9, .012, 40, '#2f5bff', 0, 0, 0, { cast: false })); const lane = G(B(1.9, .012, 27, '#2f5bff', 0, 0, 0), ...[-1, 1].map(q => B(.07, .014, 27, '#ffffff', q * .84, 0, 0)), ...N(13, i => B(.09, .014, .9, '#9fb6ff', 0, 0, -12.4 + i * 2.05))).at(1.55, .004, -7.2).ry(-Math.atan2(.083, .315)); st.pop(); s.add(lane);
    st.push(B(.14, 3.9, 34, w1, 4.7, 0, -9, { cast: false }), B(9.4, 3.9, .14, '#2747b8', 0, 0, -18.6, { cast: false }), B(9.4, .1, 34, '#f7f9fd', 0, 3.9, -9, { cast: false }), B(.14, .75, 34, w1, -4.7, 0, -9, { cast: false }), B(.14, .5, 34, w1, -4.7, 3.4, -9, { cast: false }), ...N(12, i => B(.16, 2.8, .14, '#ffffff', -4.7, .7, 5 - i * 2.8, { cast: false })), ...N(10, i => B(2.6, .03, .34, '#ffffff!', -1.9, 3.86, 3.4 - i * 2.9, { cast: false })), ...N(10, i => B(2.6, .03, .34, '#ffffff!', 1.9, 3.86, 3.4 - i * 2.9, { cast: false })));
    s.add(fuse(G(...st))); s.add(texq(34, 2.8, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#5fa8f0'); q.addColorStop(1, '#d9efff'); g.fillStyle = q; g.fillRect(0, 0, W, H); const r = rng('sky334'); for (let i = 0; i < 70; i++) { const w = W * (.008 + r() * .014), h = H * (.2 + r() * .55), x = r() * W; g.fillStyle = ['#9cc3ea', '#86b3e0', '#b5d4f2'][i % 3]; g.fillRect(x, H - h, w, h); g.fillStyle = 'rgba(255,255,255,.5)'; for (let y = H - h + 6; y < H - 6; y += 12) g.fillRect(x + w * .2, y, w * .6, 4); } }, -4.9, 2.1, -9, PI / 2, { res: 60 }));
    s.add(stkLogo(4.6, -.55, 2.6, -18.5, 0, { bg: '#2747b8', c1: '#ffffff', c2: '#ffffff', m: '#ffffff', d: 0 }));
    const desk = (x, z, ry, i) => { const g = G(R(1.5, .06, .72, '#e7c79a', 0, .72, 0, .02), ...[-1, 1].map(q => B(.06, .72, .62, '#8a93a6', q * .68, 0, 0)), PR.mug(.55, .78, .1, { c: ['#c8202f', '#2f5bff', '#ffd23f'][i % 3] }), PR.stack(-.55, .78, .05, .1, { seed: i }), ...[-.3, .3].map((q, j) => G(R(.56, .36, .03, '#1c1e28', 0, 0, 0, .01), texq(.52, .32, (c, W, H) => { c.fillStyle = '#0e1330'; c.fillRect(0, 0, W, H); const r = rng('m' + i + j); let y = H * .7; c.strokeStyle = ['#4be08a', '#5fb0ff', '#ffd23f', '#ff8a5a'][(i + j) % 4]; c.lineWidth = H * .045; c.beginPath(); c.moveTo(W * .05, y); for (let k = 1; k < 12; k++) { y += (r() - .56) * H * .2; y = cl(y, H * .15, H * .88); c.lineTo(W * (.05 + k * .082), y); } c.stroke(); }, 0, .18, .018, 0, { glow: 1, res: 260 })).at(q, .86, -.16).ry(-q * .4))).at(x, 0, z).ry(ry); s.add(g); };
    [[1.95, .55], [2.55, -2.7], [3.2, -5.9], [3.6, -9.0], [3.9, -12.2]].forEach(([x, z], i) => desk(x, z, -PI / 2, i)); [[-2.15, -2.9], [-2.5, -6.0], [-2.7, -9.2], [-2.9, -12.4]].forEach(([x, z], i) => desk(x, z, PI / 2, i + 5));
    s.add(PR.plant(-2.0, -.95, { h: 1.25 }), PR.plant(2.3, -1.0, { h: 1.2 }), PR.plant(-3.4, -15, { h: 1.6 }));
    const EX = [['s4 h:bun/black t:shirt/pink l:navy', 2.62, .6], ['s6 h:crop/black t:shirt/sky l:char', 3.25, -2.65], ['s1 h:side/blond t:shirt/white l:navy', 3.9, -5.85], ['s3 h:bob/chest t:sweater/teal l:navy', -2.75, -2.9], ['s5 h:curly/black t:shirt/yellow l:navy', -3.1, -6.0], ['s2 h:quiff/ginger t:shirt/mint l:char', -3.3, -9.2]].map(([q, x, z]) => { const b = s.extra(q, x, z, x > 0 ? -90 : 90, { act: 'still' }); return { b, x, z }; });
    // the chair
    const ch = G(R(.56, .1, .52, '#23252f', 0, .44, 0, .04), R(.52, .66, .09, '#23252f', 0, .56, -.27, .04), C(.035, .035, .34, '#8a8d96', 0, .1, 0, 8), ...N(5, i => rod([0, .1, 0], [cos(i * TAU / 5) * .32, .07, sin(i * TAU / 5) * .32], .026, '#8a8d96', 5)), ...N(5, i => S(.05, '#15161d', cos(i * TAU / 5) * .32, .05, sin(i * TAU / 5) * .32, 1))); s.add(ch); s.ch = ch;
    // his CV flying out behind him
    const pg = N(7, i => { const m = G(B(.24, .32, .006, '#ffffff', 0, -.16, 0), B(.17, .02, .008, '#5a6072', 0, .09, 0), ...N(4, k => B(.17, .012, .008, '#b9bdc9', 0, .04 - k * .05, 0))); s.add(m); return m; });
    s.cams.main = { eye: [.12, 1.72, 6.3], look: [.02, 1.2, 0], fov: 44 }; s.solo = false;
    return t => {
      const f = Math.floor((t % LP) * 30 + 1e-6), u = f - WIN, [x, z] = P_(u), p = s.P.you, on = u > -60 && z < 5.6, yaw = u * .1; for (const o of [p.root, ch]) { o.visible = on; o.position.x = x; o.position.z = z; o.rotation.y = yaw; } p.root.rotation.z = ch.rotation.z = .05 * sin(u * .5); p.root.position.y = ch.position.y = 0;
      pg.forEach((m, i) => { const k = u - 3 - i * 2.2, [a, b] = P_(k); m.visible = !s.solo && on && k > -58; m.position.set(a + .34 * sin(i * 2.1 + k * .12), 1.05 + .5 * sin(i * 1.7 + k * .1), b - .55); m.rotation.set(k * .16 + i, k * .11 + i * 2, k * .07); });
      EX.forEach(({ b, x: a, z: c }) => { const w = Math.atan2(x - a, z - c), h = a > 0 ? -PI / 2 : PI / 2; b.rotation.y = h + (on ? cl(Math.atan2(sin(w - h), cos(w - h)), -.8, .8) * cl((u + 58) / 12) * cl((14 - u) / 6) : 0); });
    };
  },
  hud(g, t) {
    if (process.env.OUTLINE) return; const f = Math.floor((t % (LOOP / 30)) * 30 + 1e-6), u = f - WIN, win = u === 0;
    const txt = (s, x, y, z, c = '#ffffff', o = {}) => { g.font = `${z}px ${o.f || 'Lilita'}`; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (o.o !== 0) { g.lineWidth = z * (o.o || .19); g.strokeStyle = OUT; g.strokeText(s, x, y); g.strokeText(s, x, y + z * .05); } g.fillStyle = c; g.fillText(s, x, y); };
    const im = win ? tint() : IMG; if (im) g.drawImage(im, 0, 0, 1080, 1920);
    if (win) { g.lineWidth = 26; g.strokeStyle = '#22c55e'; g.strokeRect(13, 13, 1054, 1894); const r = rng('win'); for (let i = 0; i < 70; i++) { const x = r() * 1080, y = 480 + r() * 1300; if (x > 90 && x < 560 && y > 620 && y < 1560 || x > 540 && y > 640 && y < 1240) continue; g.save(); g.translate(x, y); g.rotate(r() * 6); g.fillStyle = ['#ffd23f', '#2f5bff', '#ff5a7a', '#22c55e', '#ffffff'][i % 5]; g.fillRect(-13, -8, 26, 16); g.restore(); } }
    // the title, one line lit up
    g.font = '104px Lilita'; const a = g.measureText('ONLY ').width, b = g.measureText('1%').width, c = g.measureText(' CAN PAUSE').width, x0 = 540 - (a + b + c) / 2; txt('ONLY ', x0, 262, 104, '#ffffff', { al: 'left' }); txt(' CAN PAUSE', x0 + a + b, 262, 104, '#ffffff', { al: 'left' }); txt('1%', x0 + a, 262, 104, YEL, { al: 'left' }); txt('AT THE RIGHT TIME', 540, 378, 104);
    if (win) {
      txt('YOU DID IT!', 540, 520, 150, YEL); g.save(); g.translate(785, 935); g.rotate(.03); card(g, -228, -275, 456, 550, { r: 40, bg: '#ffffff', bc: OUT, bw: 9, sh: 16, sc: OUT }); txt('DM US', 0, -205, 104, '#2f5bff', { o: 0 }); txt('SCREENSHOT FOR', 0, -124, 49, OUT, { o: 0 });
      g.font = '88px Bricolage'; const wa = g.measureText('simply').width, wb = g.measureText('tk+').width, sx = -(wa + wb) / 2; txt('simply', sx, -52, 88, OUT, { o: 0, f: 'Bricolage', al: 'left' }); txt('tk+', sx + wa, -52, 88, '#2f5bff', { o: 0, f: 'Bricolage', al: 'left' }); txt('DISCOUNT', 0, 36, 80, OUT, { o: 0 });
      g.fillStyle = '#d9e2f5'; g.fillRect(-190, 90, 380, 5); PAID.forEach((q, k) => { const y = 132 + k * 49; g.fillStyle = '#2f5bff'; g.beginPath(); g.arc(-176, y, 17, 0, TAU); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(-183, y + 1); g.lineTo(-178, y + 6); g.lineTo(-168, y - 6); g.stroke(); txt(q, -148, y + 1, 30, OUT, { o: 0, f: 'InterX', al: 'left' }); }); g.restore();
    } else if (abs(u) <= 4) { const n = abs(u), L = u < 0 ? (n === 1 ? 'SO CLOSE!' : 'ALMOST!') : (n === 1 ? 'JUST MISSED!' : 'TOO LATE!'); g.save(); g.translate(u > 0 ? 770 : 740, 880); g.rotate(-.05); txt(L, 0, 0, u > 0 && n === 1 ? 82 : 108, u < 0 ? '#ffffff' : '#ff6b6b'); txt(`${n} frame${n > 1 ? 's' : ''} off`, 0, 96, 66, '#ffffff'); g.restore(); }
  },
};
