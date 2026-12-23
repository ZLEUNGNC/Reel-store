// Mog mode: a character's face turns chiselled, the rank climbs, the loser shrinks. Used by the 80x reels.
import { G, B, R, poly, texq, block, rr, cl, lerp, eio, eo, back, shade, mix, sin, abs, PI, TAU, N } from './kit.mjs';
import { PAL } from './pal.mjs';
// call once in set(): const m = mogKit(s.P.lse); then in the tick: setMog(m, 0..1)
export function mogKit(p, { size = 1 } = {}) {
  const sk = p.skin, dk = shade(sk, .84), g = G().in(p.head);
  // a square jaw that flares under the cheekbones, a chin, two cheekbones and a brow ridge
  const jaw = poly([[-.232, .0], [-.272, -.075], [-.262, -.165], [-.15, -.3], [-.075, -.325], [.075, -.325], [.15, -.3], [.262, -.165], [.272, -.075], [.232, .0]], .36, sk, 0, 0, .012).in(g);
  const chin = R(.15, .075, .05, sk, 0, -.325, .185, .018).in(g), cleft = B(.012, .04, .008, dk, 0, -.312, .212).in(g);
  const ck = [-1, 1].map(s => poly([[0, 0], [s * .1, .03], [s * .1, -.028]], .06, shade(sk, 1.05), s * .165, -.028, .19).in(g)), hol = [-1, 1].map(s => poly([[s * .04, 0], [s * .105, .012], [s * .075, -.115]], .02, dk, s * .125, -.075, .197).in(g));
  const m = { p, g, size, k: -1, sh0: p.torso.scale.x, headY: p.head.position.y }; g.userData.jaw = jaw; m.set = k => setMog(m, k); m.set(0); return m;
}
export function setMog(m, k) {
  k = cl(k); m.g.visible = k > .02; m.g.scale.set(lerp(.8, 1, k), lerp(.55, 1, k), lerp(.9, 1, k)); const p = m.p; p.neck.position.y = (m.ny ??= p.neck.position.y) + .055 * k; p.mogK = k;
  p.body.userData.w = 1 + .16 * k;
}
// size of a whole character: 1 normal, .55 mogged
export const sizeOf = (p, v) => p.root.scale.setScalar(Math.max(.01, v));
export const TIERS = [['LTN', 'low tier normie', '#8a8d96'], ['MTN', 'mid tier normie', '#5a86c8'], ['HTN', 'high tier normie', '#2f9d55'], ['CHADLITE', 'chadlite', '#8b4fe0'], ['CHAD', 'chad', '#ffb81c']];
// posters: poster('IMPERIAL', 'LSE', w, x, y, z, { ca, cb, line })
export const poster = (a, b, w, x, y, z, { ca = '#0000cd', cb = '#e0112b', line = '1PM. OUTSIDE THE LIBRARY.', ry = 0, rz = 0, glow, city } = {}) => { const h = w * 1.42; return G(B(w + .03, h + .03, .02, '#111111', 0, -h / 2 - .015, 0), texq(w, h, (g, W, H) => {
  g.fillStyle = '#0c0c10'; g.fillRect(0, 0, W, H); g.fillStyle = ca; g.beginPath(); g.moveTo(0, H * .2); g.lineTo(W, H * .2); g.lineTo(W, H * .36); g.lineTo(0, H * .56); g.fill(); g.fillStyle = cb; g.beginPath(); g.moveTo(0, H * .565); g.lineTo(W, H * .365); g.lineTo(W, H * .74); g.lineTo(0, H * .74); g.fill();
  if (city) { block(g, city, W * .05, H * .018, W * .9, H * .062, { font: 'Anton', c: '#ffd23f' }); block(g, 'MOG BATTLE 2026', W * .04, H * .088, W * .92, H * .1, { font: 'Anton', c: '#ffffff' }); } else block(g, 'MOG BATTLE', W * .05, H * .025, W * .9, H * .16, { font: 'Anton', c: '#ffffff' }); block(g, a, W * .05, H * .215, W * .84, H * .18, { font: 'Anton', c: '#ffffff', al: 'left' }); block(g, b, W * .12, H * .545, W * .83, H * .18, { font: 'Anton', c: '#ffffff', al: 'right' }); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(W / 2, H * .47, W * .105, 0, TAU); g.fill(); block(g, 'VS', W * .43, H * .432, W * .14, H * .078, { font: 'Anton', c: '#0c0c10' }); block(g, line, W * .06, H * .765, W * .88, H * .1, { font: 'Anton', c: '#ffd23f' }); block(g, 'BRING YOUR OWN JAW', W * .1, H * .885, W * .8, H * .075, { font: 'InterX', c: '#ffffff' });
}, 0, 0, .012, 0, { res: 620, glow })).at(x, y, z).ry(ry).rz(rz); };
