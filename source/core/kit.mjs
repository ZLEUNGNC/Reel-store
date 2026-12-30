// Building blocks for sets and props. y is always the BOTTOM of a shape, except S (sphere) and Q (flat card), which use their centre.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createCanvas, GlobalFonts, Path2D } from '@napi-rs/canvas';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { mat, Tex, col, mix, shade, hex, FONT } from './gfx.mjs';
import { logoFor, drawLogo } from './logos.mjs';
Tex.canvas = createCanvas;
const HERE = path.dirname(fileURLToPath(import.meta.url));
// VARY=font (kit/vary.py): the lettering swaps for something close in width. Inter and Bricolage stay, because the SimplyTK screens and logo use them
const SWAP = { Lilita: 'Bricolage-800.ttf', Pixel: 'RobotoMono-Bold.ttf', Serif: 'AbrilFatface.ttf', Type: 'Oswald-Bold.ttf', Marker: 'ComicNeue-Bold.ttf', Creep: 'Bangers.ttf', Bang: 'LilitaOne-Regular.ttf', Anton: 'Oswald-Bold.ttf', Script: 'Caveat-Bold.ttf', Mono: 'SpecialElite.ttf', Comic: 'Bricolage-800.ttf', Neon: 'Righteous.ttf', Retro: 'LilitaOne-Regular.ttf', Hand: 'ComicNeue-Bold.ttf', Oswald: 'Anton.ttf', Fat: 'PlayfairDisplay-Black.ttf' };
for (const [f, n] of [['LilitaOne-Regular.ttf', 'Lilita'], ['Bricolage-800.ttf', 'Bricolage'], ['Inter-Bold.otf', 'InterB'], ['Inter-Black.otf', 'InterX'], ['Inter-Medium.otf', 'InterM'], ['PressStart2P.ttf', 'Pixel'], ['PlayfairDisplay-Black.ttf', 'Serif'], ['SpecialElite.ttf', 'Type'], ['PermanentMarker.ttf', 'Marker'], ['Creepster.ttf', 'Creep'], ['Bangers.ttf', 'Bang'], ['Anton.ttf', 'Anton'], ['Pacifico.ttf', 'Script'], ['RobotoMono-Bold.ttf', 'Mono'], ['ComicNeue-Bold.ttf', 'Comic'], ['Monoton.ttf', 'Neon'], ['Righteous.ttf', 'Retro'], ['Caveat-Bold.ttf', 'Hand'], ['Oswald-Bold.ttf', 'Oswald'], ['AbrilFatface.ttf', 'Fat']]) GlobalFonts.registerFromPath(path.join(HERE, 'fonts', process.env.VARY === 'font' && SWAP[n] || f), n);
// gpu/draw.mjs multi: every lettering has a second version under the name v_..., used while FONT.on is set
export const other = (f, n) => { GlobalFonts.registerFromPath(path.join(HERE, 'fonts', f), 'v_' + n); OTHER.add(n); }; const OTHER = new Set();
if (process.env.MULTI) {
  for (const [n, f, f2] of [['sBR', 'Bricolage-800.ttf', 'LilitaOne-Regular.ttf'], ['sPX', 'Inter-Black.otf', 'Oswald-Bold.ttf'], ['sIB', 'Inter-Bold.otf', 'Bricolage-800.ttf'], ['sIX', 'Inter-Black.otf', 'Bricolage-800.ttf']]) { GlobalFonts.registerFromPath(path.join(HERE, 'fonts', f), n); other(f2, n); }   // core/skins.mjs
  for (const [n, f] of Object.entries(SWAP)) other(f, n); const P_ = Object.getPrototypeOf(createCanvas(1, 1).getContext('2d')), D_ = Object.getOwnPropertyDescriptor(P_, 'font'); if (!D_) throw new Error('the canvas has changed: no font to swap');
  Object.defineProperty(P_, 'font', { ...D_, set(v) { FONT.used = true; D_.set.call(this, FONT.on ? String(v).replace(/(px\s+)(.*)$/, (m, a, b) => a + b.split(',').map(x => { const n = x.trim().replace(/^["']|["']$/g, ''); return OTHER.has(n) ? 'v_' + n : x; }).join(',')) : v); } });
}
GlobalFonts.registerFromPath(path.join(HERE, 'fonts', 'LilitaOne-Regular.ttf'), 'AltB'); GlobalFonts.registerFromPath(path.join(HERE, 'fonts', 'Oswald-Bold.ttf'), 'AltX');   // what village, paper and poster quants use instead (core/skins.mjs)
export { THREE, mat, Tex, col, mix, shade, hex, createCanvas, Path2D };
const P = THREE.Object3D.prototype;
P.at = function (x = 0, y = 0, z = 0) { this.position.set(x, y, z); return this; };
P.rx = function (a) { this.rotation.x = a; return this; }; P.ry = function (a) { this.rotation.y = a; return this; }; P.rz = function (a) { this.rotation.z = a; return this; };
P.sc = function (x, y = x, z = x) { this.scale.set(x, y, z); return this; };
P.in = function (p) { p.add(this); return this; }; P.hide = function (v = true) { this.visible = !v; return this; }; P.show = function (v = true) { this.visible = !!v; return this; };
const gc = new Map(); export const resetCaches = () => gc.clear(); const geo = (k, f) => { let g = gc.get(k); if (!g) gc.set(k, g = f()); return g; };
const mk = (g, c, o) => { const m = new THREE.Mesh(g, typeof c === 'string' ? mat(c, o) : c); return m; };
export const G = (...c) => { const g = new THREE.Group(); for (const x of c.flat(3)) if (x) g.add(x); return g; };
export const B = (w, h, d, c, x = 0, y = 0, z = 0, o) => mk(geo('b' + [w, h, d], () => new THREE.BoxGeometry(w, h, d).translate(0, h / 2, 0)), c, o).at(x, y, z);
export const R = (w, h, d, c, x = 0, y = 0, z = 0, r = .04, o) => mk(geo('r' + [w, h, d, r], () => new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001)).translate(0, h / 2, 0)), c, o).at(x, y, z);
export const C = (rt, rb, h, c, x = 0, y = 0, z = 0, n = 10, o) => mk(geo('c' + [rt, rb, h, n], () => new THREE.CylinderGeometry(rt, rb, h, n).translate(0, h / 2, 0)), c, o).at(x, y, z);
export const S = (r, c, x = 0, y = 0, z = 0, d = 1, o) => mk(geo('s' + [r, d], () => new THREE.IcosahedronGeometry(r, d)), c, o).at(x, y, z);
export const T = (rr, r, c, x = 0, y = 0, z = 0, n = 12, o, arc = Math.PI * 2, m = 6) => mk(geo('t' + [rr, r, n, arc, m], () => new THREE.TorusGeometry(rr, r, m, n, arc)), c, o).at(x, y, z);
export const Q = (w, h, c, x = 0, y = 0, z = 0, ry = 0, o) => mk(geo('q' + [w, h], () => new THREE.PlaneGeometry(w, h)), c, { ds: true, ...o }).at(x, y, z).ry(ry);
export const D = (r, c, x = 0, y = 0, z = 0, n = 24, o) => mk(geo('d' + [r, n], () => new THREE.CircleGeometry(r, n)), c, { ds: true, ...o }).at(x, y, z);
export const poly = (pts, d, c, x = 0, y = 0, z = 0, o) => mk(geo('p' + pts + d, () => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1]))); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2); }), c, o).at(x, y, z);
export const lathe = (pts, c, x = 0, y = 0, z = 0, n = 12, o) => mk(geo('l' + pts + n, () => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n)), c, { ds: true, ...o }).at(x, y, z);
export const wedge = (w, h, d, c, x = 0, y = 0, z = 0, o) => mk(geo('w' + [w, h, d], () => { const s = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(-d / 2, h)]); return new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(Math.PI / 2); }), c, o).at(x, y, z);
// tube through points (ropes, cables, handles)
export const tube = (pts, r, c, o, n = 5) => { const cv = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))); return mk(new THREE.TubeGeometry(cv, Math.max(6, pts.length * 4), r, n), c, o); };
export const rod = (a, b, r, c, n = 6, o) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length(); const m = mk(geo('rod' + [r, n], () => new THREE.CylinderGeometry(r, r, 1, n).translate(0, .5, 0)), c, o); m.scale.set(1, L, 1); m.position.set(...a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };
export const setRod = (m, a, b) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length() || .001; m.scale.set(1, L, 1); m.position.set(...a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m; };
// many coloured boxes baked into one mesh (crowds of small things: books, windows, bricks, seats)
export function bake(list, o) {   // [w,h,d,color,x,y,z,ry]
  const p = [], c = []; const g0 = new THREE.BoxGeometry(1, 1, 1).toNonIndexed().attributes.position.array;
  for (const [w, h, d, cc, x, y, z, ry = 0] of list) { const k = col(cc), a = Math.cos(ry), b = Math.sin(ry); for (let i = 0; i < g0.length; i += 3) { const X = g0[i] * w, Y = (g0[i + 1] + .5) * h, Z = g0[i + 2] * d; p.push(X * a + Z * b + x, Y + y, -X * b + Z * a + z); c.push(k.r, k.g, k.b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return mk(g, '#ffffff', o);
}
// merge any static group into one coloured mesh per flag set (keeps draw counts low for repeated scenery)
export function fuse(root) {
  root.updateMatrixWorld(true); const by = new Map(); const inv = root.matrixWorld.clone().invert(); const v = new THREE.Vector3(); const keep = [];
  root.traverse(m => { if (!m.isMesh || !m.visible) return; const M = m.material; if (M.tex || M.op < 1 || M.smooth) { keep.push(m); return; } const key = M.f; if (!by.has(key)) by.set(key, { p: [], c: [], M }); const b = by.get(key), g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry, a = g.attributes.position.array, ca = g.attributes.color ? g.attributes.color.array : null; const mw = inv.clone().multiply(m.matrixWorld); const neg = mw.determinant() < 0; const idx = i => neg ? [i, i + 6, i + 3] : [i, i + 3, i + 6]; for (let i = 0; i < a.length; i += 9) for (const j of idx(i)) { v.set(a[j], a[j + 1], a[j + 2]).applyMatrix4(mw); b.p.push(v.x, v.y, v.z); if (ca) b.c.push(ca[i] * M.r, ca[i + 1] * M.g, ca[i + 2] * M.b); else b.c.push(M.r, M.g, M.b); } });
  const out = G(); for (const { p, c, M } of by.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); const m = mk(g, '#ffffff'); m.material = { ...M, r: 1, g: 1, b: 1 }; out.add(m); }
  for (const m of keep) { const mw = inv.clone().multiply(m.matrixWorld); const n = new THREE.Mesh(m.geometry, m.material); mw.decompose(n.position, n.quaternion, n.scale); out.add(n); }
  out.position.copy(root.position); out.quaternion.copy(root.quaternion); out.scale.copy(root.scale); return out;
}
// ---- text and pictures on surfaces
export function fit(g, txt, maxW, size, font) { let s = size; do { g.font = `${s}px ${font}`; if (g.measureText(txt).width <= maxW) break; s *= .94; } while (s > 6); return s; }
export function wrap(g, t, w) { const o = []; for (const para of String(t).split('\n')) { let l = ''; for (const q of para.split(' ')) { if (l && g.measureText(l + ' ' + q).width > w) { o.push(l); l = q; } else l = l ? l + ' ' + q : q; } o.push(l); } return o; }
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
export function block(g, t, x, y, w, h, { font = 'Lilita', c = '#111', al = 'center', lh = 1.12, max = 999, va = 'middle' } = {}) { const _L = logoFor(t); if (_L) { drawLogo(g, _L, x, y, w, h, c, .92); return h; } let s = Math.max(5.5, Math.min(max, h)); let L; for (; s > 5; s *= .94) { g.font = `${s}px ${font}`; L = wrap(g, t, w); if (L.length * s * lh <= h && L.every(l => g.measureText(l).width <= w)) break; } g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; const y0 = va === 'top' ? y + s * lh / 2 : y + h / 2 - (L.length - 1) * s * lh / 2; const X = al === 'center' ? x + w / 2 : al === 'right' ? x + w : x; L.forEach((l, i) => g.fillText(l, X, y0 + i * s * lh)); return s; }
export const texq = (w, h, draw, x = 0, y = 0, z = 0, ry = 0, { res = 420, dyn, glow, em, cut, key, bg } = {}) => { const t = new Tex(Math.max(8, Math.round(w * res)), Math.max(8, Math.round(h * res)), draw, !!dyn && !key); if (key) t.key = key; const m = Q(w, h, (bg || '#ffffff') + (glow ? '!' : ''), x, y, z, ry, { tex: t, em, cut }); m.tex = t; return m; };
export const sign = (txt, w, h, { bg = '#ffffff', c = '#1b1626', font = 'Lilita', b = 0, bc, pad = .1, d = .04, side, glow, max, al, res = 420, em, lh } = {}, x = 0, y = 0, z = 0, ry = 0) => {   // board with text on its front face
  const f = texq(w, h, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); if (b) { g.strokeStyle = bc || c; g.lineWidth = b * H; g.strokeRect(b * H / 2, b * H / 2, W - b * H, H - b * H); } const p = pad * Math.min(W, H) + b * H; block(g, txt, p, p, W - 2 * p, H - 2 * p, { font, c, max: max ? max * H : 999, al, lh }); }, 0, 0, d / 2 + .003, 0, { glow, res, em });
  const q = G(d ? B(w, h, d, side || shade(bg, .75), 0, -h / 2, 0) : null, f).at(x, y, z).ry(ry); q.face = f; return q;
};
export const paint = (w, h, draw, x, y, z, ry, o) => texq(w, h, draw, x, y, z, ry, o);
// ---- maths
export const TAU = Math.PI * 2, PI = Math.PI, sin = Math.sin, cos = Math.cos, abs = Math.abs;
export const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
export const eio = k => { k = cl(k); return k * k * (3 - 2 * k); }, eo = k => 1 - (1 - cl(k)) ** 3, ei = k => cl(k) ** 3, back = k => { k = cl(k); const s = 1.9; return 1 + (s + 1) * (k - 1) ** 3 + s * (k - 1) ** 2; }, bounce = k => { k = cl(k); return k < 1 ? 1 - Math.abs(cos(k * PI * 2.5)) * (1 - k) ** 1.5 : 1; };
export const rng = s => { let a = typeof s === 'string' ? [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) : s; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
export const N = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const pick = (r, a) => a[Math.floor(r() * a.length)];
export const noise = (t, s = 0) => sin(t * 1.7 + s * 5.1) * .5 + sin(t * 2.9 + s * 2.3) * .3 + sin(t * 5.3 + s * 7.7) * .2;
