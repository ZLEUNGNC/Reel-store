// The cards every lesson shares. Each series has one look: T trading terminal, R research notebook, B bank pitch book.
// Use:  import { lesson } from './_series.mjs';
//       export default { LT01: lesson('LT01', 'WHAT IS LINEARITY\nOF EXPECTATION?' /* next topic */, { ...the usual def: mood, end, stk, cast, set, shots, hud }) };
// It adds: the opening card (firm logo + TITLE, over line 1), the PART N/16 corner tag, the SimplyTK end card from the "Comment" line,
// and the next-up card over the last line. Series and N come from the id. Shot lines for lines 1 and the last two are never seen (give line 1 one shot anyway).
import { U } from '../../core/player.mjs';
import { logoFor, drawLogo } from '../../core/logos.mjs';
import { fit, wrap, rr, back, cl, eo, eio, sin, abs, PI, TAU, rng } from '../../core/kit.mjs';

const W = 1080, H = 1920, OF = 100;
export const LOOKS = {
  T: { name: 'BECOMING A QUANT TRADER', bg: ['#04100b', '#0b2117'], ink: '#ffffff', acc: '#3dff8b', sub: '#8fe8b6', logo: '#ffffff', font: 'Anton', small: 'Mono', tagBg: '#06140e', tagInk: '#3dff8b' },
  R: { name: 'BECOMING A QUANT RESEARCHER', bg: ['#f7f1e1', '#efe6cf'], ink: '#1b2a63', acc: '#d7402f', sub: '#55608c', logo: '#1b2a63', font: 'Type', small: 'Type', tagBg: '#fbf6e8', tagInk: '#1b2a63' },
  B: { name: 'BECOMING AN INVESTMENT BANKER', bg: ['#3d0d1c', '#22060f'], ink: '#f7edd8', acc: '#e3bb62', sub: '#d8bf93', logo: '#f7edd8', font: 'Serif', small: 'Serif', tagBg: '#3d0d1c', tagInk: '#e3bb62' },
};
const text = (g, s, x, y, size, c, font, maxW = 940) => { g.font = `${size}px ${font}`; const w = g.measureText(s).width; if (w > maxW) g.font = `${size * maxW / w}px ${font}`; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
// a block of lines, as big as fits (explicit \n kept)
const lines = (g, s, x, y, w, h, size, c, font) => { let L; for (; size > 30; size *= .95) { g.font = `${size}px ${font}`; L = wrap(g, s, w); if (L.length * size * 1.14 <= h && L.every(l => g.measureText(l).width <= w)) break; } g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach((l, i) => g.fillText(l, x, y + (i - (L.length - 1) / 2) * size * 1.14)); };

const backdrop = {
  T(g, L, t) {
    g.strokeStyle = 'rgba(61,255,139,.09)'; g.lineWidth = 2; for (let x = 0; x <= W; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y <= H; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const r = rng('candles'); let p = 1760; for (let i = 0; i < 18; i++) { const x = 34 + i * 60, q = p - 6 - (r() - .42) * 90, up = q < p; g.fillStyle = up ? '#3dff8b' : '#ff5a5a'; const a = Math.min(p, q), b = Math.max(p, q) + 8; g.fillRect(x + 17, a - 34 * r() - 8, 5, b - a + 60 * r() + 16); g.fillRect(x, a, 40, b - a); p = q; }
    g.fillStyle = '#3dff8b'; g.fillRect(0, 130, W, 62); g.save(); g.beginPath(); g.rect(0, 130, W, 62); g.clip(); g.font = '30px Mono'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#04100b'; const tape = ['BID 49', 'ASK 51', '▲ EV +0.83', '▼ VOL 100', '▲ PNL']; let x = -((t * 90) % 700); for (let i = 0; x < W; i++) { const q = tape[i % 5], w = g.measureText(q).width; if (x >= 0 && x + w <= W) g.fillText(q, x, 162); x += w + 36; } g.restore();
  },
  R(g, L) {
    g.strokeStyle = 'rgba(52,110,190,.22)'; g.lineWidth = 2; for (let x = 24; x <= W; x += 54) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 24; y <= H; y += 54) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.strokeStyle = 'rgba(215,64,47,.75)'; g.lineWidth = 5; g.beginPath(); g.moveTo(78, 0); g.lineTo(78, H); g.stroke(); for (const y of [300, 960, 1620]) { g.fillStyle = '#2b2b33'; g.beginPath(); g.arc(38, y, 20, 0, TAU); g.fill(); }
    g.strokeStyle = L.ink; g.lineWidth = 6; g.beginPath(); for (let x = 130; x <= 990; x += 10) { const k = (x - 560) / 150, y = 1800 - 210 * Math.exp(-k * k / 2); x > 130 ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.beginPath(); g.moveTo(120, 1802); g.lineTo(1000, 1802); g.stroke();
    const r = rng('dots'); g.fillStyle = L.acc; for (let i = 0; i < 26; i++) { const x = 160 + i * 31, k = (x - 560) / 150; g.beginPath(); g.arc(x, 1800 - 210 * Math.exp(-k * k / 2) - (r() - .5) * 70, 8, 0, TAU); g.fill(); }
  },
  B(g, L) {
    g.strokeStyle = 'rgba(227,187,98,.10)'; g.lineWidth = 2; for (let x = 18; x <= W; x += 36) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    g.strokeStyle = L.acc; g.lineWidth = 8; g.strokeRect(34, 110, W - 68, H - 160); g.lineWidth = 2; g.strokeRect(54, 130, W - 108, H - 200);
    g.fillStyle = L.acc; g.beginPath(); g.moveTo(230, 1650); g.lineTo(540, 1570); g.lineTo(850, 1650); g.fill(); g.fillRect(250, 1660, 580, 16); for (let i = 0; i < 5; i++) { const x = 282 + i * 122; g.fillRect(x - 6, 1686, 40, 12); g.fillRect(x, 1698, 28, 108); g.fillRect(x - 6, 1806, 40, 12); } g.fillRect(230, 1824, 620, 18);
  },
};
const paint = (g, k, t) => { const L = LOOKS[k]; const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, L.bg[0]); q.addColorStop(1, L.bg[1]); g.fillStyle = q; g.fillRect(0, 0, W, H); g.save(); backdrop[k](g, L, t); g.restore(); return L; };
// a little pill: "PART 2/16"
const badge = (g, k, s, x, y, size) => { const L = LOOKS[k]; g.font = `${size}px ${L.small}`; const w = g.measureText(s).width + size * 1.3, h = size * 1.75; rr(g, x - w / 2, y - h / 2, w, h, k === 'B' ? 6 : k === 'R' ? 14 : h / 2); g.fillStyle = L.tagBg; g.fill(); g.lineWidth = Math.max(3, size * .09); g.strokeStyle = k === 'R' ? L.ink : L.acc; g.stroke(); text(g, s, x, y + size * .05, size, L.tagInk, L.small, w); };

// (a) opening card. `out` 0..1 slides it up and away
export function openCard(g, k, n, firm, title, t, out = 0) {
  g.save(); g.translate(0, -H * eio(out)); const L = paint(g, k, t);
  text(g, L.name, 540, 262, 40, L.sub, L.small); badge(g, k, `PART ${n}/${OF}`, 540, 356, 40);
  const img = logoFor(firm), z = 1.05 - .05 * eo(t / .5);
  g.save(); g.translate(540, 630); g.scale(z, z); if (img) drawLogo(g, img, -450, -200, 900, 400, L.logo, 1); else text(g, firm, 0, 0, 150, L.logo, L.font); g.restore();
  g.fillStyle = L.acc; g.fillRect(390, 858, 300, 8);
  lines(g, title, 540, 1025, 900, 280, L.font === 'Anton' ? 120 : 92, L.ink, L.font);
  g.restore();
}
// (b) the corner tag
export function cornerTag(g, k, n) { g.save(); g.font = `34px ${LOOKS[k].small}`; const w = g.measureText(`PART ${n}/${OF}`).width + 34 * 1.3; badge(g, k, `PART ${n}/${OF}`, 34 + w / 2, 178, 34); g.restore(); }
// (c) next-up card. n is THIS lesson's number; q the next topic as a question; t seconds since the card came in
export function nextCard(g, k, n, q, t) {
  g.save(); g.translate(0, H * (1 - eo(t / .22))); const L = paint(g, k, t);
  text(g, 'NEXT UP', 540, 330, 100, L.acc, L.font); badge(g, k, `PART ${n + 1}/${OF}`, 540, 468, 62);
  lines(g, q, 540, 760, 900, 360, L.font === 'Anton' ? 130 : 96, L.ink, L.font);
  const p = 1 + .05 * sin(t * 6); g.save(); g.translate(540, 1150); g.scale(p, p); rr(g, -270, -80, 540, 160, k === 'B' ? 10 : 80); g.fillStyle = L.acc; g.fill(); text(g, '+  Follow', 0, 6, 86, L.bg[1], L.font === 'Type' ? 'InterX' : L.font); g.restore();
  const b = abs(sin(t * 5)) * 34; g.save(); g.translate(540, 1262 + b); g.fillStyle = L.ink; g.beginPath(); g.moveTo(0, 0); g.lineTo(78, 92); g.lineTo(30, 92); g.lineTo(30, 190); g.lineTo(-30, 190); g.lineTo(-30, 92); g.lineTo(-78, 92); g.closePath(); g.fill(); g.restore();
  rr(g, 340, 1478, 400, 86, 20); g.fillStyle = L.bg[1]; g.fill(); text(g, `for part ${n + 1}`, 540, 1522, 54, L.sub, L.small);
  g.restore();
}

export function lesson(id, next, def) {
  const k = id[1], n = +id.slice(2);
  return {
    ...def, hook: false,
    set(s, scene) {
      const nU = s.u.length, tCom = s.u[nU - 2].s - .06, tNext = s.u[nU - 1].s - .08;
      s.tEnd = tCom;   // the SimplyTK end card runs over the Comment line, then the next-up card takes the last line
      const hud = s.endHud.bind(s);
      s.endHud = (g, lt, o, r) => { const t = lt + s.tEnd; if (t >= tNext) { g.save(); nextCard(g, k, n, next, t - tNext); g.restore(); } else { hud(g, lt, o, r); cornerTag(g, k, n); } };
      return def.set.call(this, s, scene);
    },
    hud(g, t, c, S) {
      const s = S.show; const cut = s.u[0].e + .06;
      if (def.hud && t >= cut) { g.save(); def.hud(g, t, c, S); g.restore(); }
      if (t < cut + .24) openCard(g, k, n, s.script.firm, s.script.title, t, cl((t - cut) / .24));
      if (t >= cut) cornerTag(g, k, n);
    },
  };
}
