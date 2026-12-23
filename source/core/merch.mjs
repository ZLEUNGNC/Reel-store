// Merch in the firm's colours. Firm names are left off (blank panels), see isFirm in pal.mjs.
import { K } from './player.mjs';
const { G, B, R, C, S, texq, block, N, PI } = K;
import { PAL, isFirm } from './pal.mjs'; export { PAL };
const face = (tx, w, h, fg, bg) => { const off = isFirm(tx); return texq(w, h, (g, a, b) => { g.fillStyle = bg; g.fillRect(0, 0, a, b); if (!off) block(g, tx, a * .03, b * .07, a * .94, b * .86, { font: 'InterX', c: fg }); }, 0, 0, 0, 0, { res: 700 }); };
export const panel = (tx, bg, fg, w, h, d = .04) => G(R(w, h, d, bg, 0, -h / 2, 0, .02), G(face(tx, w - .03, h - .03, fg, bg)).at(0, 0, d / 2 + .004));
export const band = (tx, bg, fg, o = {}) => { const { w = .47, h = .2, z = .19, y = .40, r = .285, tr } = o; const q = (yy, c) => C(r + .004, r + .002, .026, c, 0, yy, 0, 11).sc(1, 1, .75); const st = (yy, c) => [q(yy, c), ...[1, -1].map(k => B(w + .004, .026, .054, c, 0, yy, k * z))]; return G(C(r, r - .012, h, bg, 0, y - h, 0, 11).sc(1, 1, .74), panel(tx, bg, fg, w, h, .05).at(0, y, z), G(panel(tx, bg, fg, w, h, .05)).ry(PI).at(0, y, -z), ...(tr ? [...st(y, tr), ...st(y - h - .026, tr)] : [])); };
export const bobble = (tx, bg, fg, brim = '#ffffff', tr) => G(S(.33, bg, 0, 0, 0, 2).sc(1, .82, 1), ...(tr ? [C(.335, .34, .06, tr, 0, .035, 0, 22)] : []), C(.345, .345, .17, brim, 0, -.13, 0, 22), S(.1, tr || brim, 0, .3, 0, 1), panel(tx, brim, bg, .54, .19, .05).at(0, -.045, .325)).at(0, .345, 0);
export const cap = (tx, bg, fg, tr = bg) => G(R(.62, .22, .6, bg, 0, 0, 0, .08), R(.56, .04, .3, tr, 0, 0, .42, .02), panel(tx, fg, bg, .54, .19).at(0, .13, .315)).at(0, .27, 0);
// in the firm's own colours
export const fband = (f, o = {}) => { const [a, b, c] = PAL[f]; return band(o.tx || f, a, b, { tr: c, ...o }); };
export const fbobble = (f, tx) => { const [a, b, c] = PAL[f]; return b === '#ffffff' ? bobble(tx || f, a, b, '#ffffff', c) : bobble(tx || f, b, a, a, c); };
export const fcap = (f, tx) => { const [a, b, c] = PAL[f]; return cap(tx || f, a, b, c); };
export const fpanel = (f, w, h, d = .04, tx) => { const [a, b, c] = PAL[f]; return G(R(w + .03, h + .03, d, c, 0, -h - .015, 0, .02), panel(tx || f, a, b, w, h, d).at(0, 0, .012)); };
// map: { reel: { cast: P => ({ torso: [...], head: [...] }), when(c) } }
export function wear(D2, map) {
  for (const [id, w] of Object.entries(map)) {
    const f = D2[id].set; D2[id].set = function (s) {
      const r = f.call(this, s); const own = []; let on = 0;
      return (t, c) => { if (!on) { for (const [who, q] of Object.entries(w)) { const P = s.P[who]; if (!P) continue; for (const m of q.torso || []) { const g = m(); P.torso.add(g); own.push([g, q.when]); } for (const m of q.head || []) { const g = m(); P.head.add(g); own.push([g, q.when]); } } on = 1; } own.forEach(([g, k]) => g.visible = !k || k(c)); r && r(t, c); };
    };
  }
}
