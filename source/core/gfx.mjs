// Bridges three.js scene graphs (used for geometry and transforms only) to the software renderer.
import * as THREE from 'three';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
// The renderer is one C++ file built two ways: native (rast.so / rast.dll, fastest) and rast.wasm (runs anywhere Node does).
function native() {
  const koffi = createRequire(import.meta.url)('koffi'); const lib = koffi.load(path.join(HERE, process.platform === 'win32' ? 'rast.dll' : process.platform === 'darwin' ? 'rast.dylib' : 'rast.so'));
  return { kind: 'native', init: lib.func('int rast_init(int,int,int)'), geom: lib.func('int rast_geom(void*,void*,void*,void*,int)'), tex: lib.func('int rast_tex(void*,int,int,int)'), frame: lib.func('void rast_frame(void*,void*,int,void*)'), reset: lib.func('void rast_reset(int,int)'), ntri: lib.func('int rast_ntri()') };
}
function wasm() {
  const nop = () => 0; const imp = new Proxy({}, { get: (_, k) => k === 'proc_exit' ? c => { throw new Error('renderer stopped ' + c); } : nop }); const mod = new WebAssembly.Module(fs.readFileSync(path.join(HERE, 'rast.wasm'))); const I = {}; for (const i of WebAssembly.Module.imports(mod)) (I[i.module] ||= {})[i.name] = imp[i.name];
  const E = new WebAssembly.Instance(mod, I).exports; if (E._initialize) E._initialize(); let out = 0, W_ = 0, H_ = 0; const put = a => { if (!a) return 0; const n = a.byteLength, p = E.rast_alloc(n); new Uint8Array(E.memory.buffer).set(new Uint8Array(a.buffer, a.byteOffset, n), p); return p; }; const free = p => p && E.rast_free(p);
  return { kind: 'wasm', init: (w, h, s) => { W_ = w; H_ = h; if (out) free(out); const r = E.rast_init(w, h, s); out = E.rast_alloc(w * h * 4 + 256); return r; }, geom: (p, n, u, c, nt) => { const q = [p, n, u, c].map(put); const r = E.rast_geom(q[0], q[1], q[2], q[3], nt); q.forEach(free); return r; }, tex: (d, w, h, id) => { const q = put(d); const r = E.rast_tex(q, w, h, id); free(q); return r; }, frame: (fr, dr, n, o) => { const a = put(fr), b = put(dr.subarray(0, Math.max(26, n * 26))); E.rast_frame(a, b, n, out); free(a); free(b); new Uint8Array(o.buffer, o.byteOffset, W_ * H_ * 4).set(new Uint8Array(E.memory.buffer, out, W_ * H_ * 4)); }, reset: (g, t) => E.rast_reset(g, t), ntri: () => E.rast_ntri() };
}
let F; if (process.env.RAST === 'wasm') F = wasm(); else if (process.env.RAST === 'native') F = native(); else { try { F = native(); } catch (e) { F = wasm(); } }
export const backend = F.kind;
export const FL = { CAST: 1, RECV: 2, UNLIT: 4, DS: 8, BLEND: 16, ADD: 32, CUT: 64, NOFOG: 128 };
let W, H, epoch = 0;
export function init(w, h, sm = 1024) { W = w; H = h; F.init(w, h, sm); }
// ---- colours: '#rgb' '#rrggbb' plus suffixes: ! glow, @.5 opacity, + additive
const cache = new Map();
export function col(s) {
  if (typeof s !== 'string') return s;
  let c = cache.get(s); if (c) return c;
  const m = /^(#[0-9a-fA-F]{3,6})(!)?(\+)?(?:@([\d.]+))?(!)?$/.exec(s); if (!m) throw new Error('bad colour ' + s);
  let h = m[1].slice(1); if (h.length === 3) h = [...h].map(x => x + x).join('');
  c = { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255, unlit: !!(m[2] || m[5]), add: !!m[3], op: m[4] ? +m[4] : 1 };
  cache.set(s, c); return c;
}
export const hex = (r, g, b) => '#' + [r, g, b].map(x => Math.max(0, Math.min(255, Math.round(x * 255))).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, k) => { a = col(a); b = col(b); return hex(a.r + (b.r - a.r) * k, a.g + (b.g - a.g) * k, a.b + (b.b - a.b) * k); };
export const shade = (c, k) => k > 1 ? mix(c, '#ffffff', k - 1) : mix(c, '#000000', 1 - k);
export function mat(c, o = {}) {
  const k = col(c); let f = 0;
  if (o.cast !== false && !k.add && k.op >= .99 && !k.unlit) f |= FL.CAST; if (o.recv !== false) f |= FL.RECV;
  if (k.unlit) f |= FL.UNLIT; if (o.ds) f |= FL.DS; if (k.op < .999 || o.blend) f |= FL.BLEND; if (k.add) f |= FL.ADD | FL.UNLIT; if (o.cut) f |= FL.CUT; if (o.nofog) f |= FL.NOFOG;
  return { r: k.r, g: k.g, b: k.b, op: k.op, f, tex: o.tex || null, em: o.em || 0, smooth: !!o.smooth, uv: o.uv || null, clone() { return { ...this }; } };
}
// ---- textures
export class Tex { constructor(w, h, draw, dynamic) { this.w = w; this.h = h; this.draw = draw; this.dyn = dynamic; this.id = -1; this.cv = null; this.dirty = true; } }
function upTex(t, time) {
  if (t.id >= 0 && !t.dirty && !t.dyn && !t.key) return t.id;
  if (!t.cv) { t.cv = Tex.canvas(t.w, t.h); t.g = t.cv.getContext('2d'); }
  if (t.key) { const k = t.key(time); if (t.id >= 0 && k === t.last && !t.dirty) return t.id; t.last = k; }
  t.g.setTransform(1, 0, 0, 1, 0, 0); t.g.clearRect(0, 0, t.w, t.h); t.draw(t.g, t.w, t.h, time);
  const d = t.cv.data(); t.id = F.tex(d, t.w, t.h, t.id); t.dirty = false; return t.id;
}
Tex.up = upTex;
// ---- geometry
function regGeom(g, smooth) {
  const key = smooth ? '_gs' : '_gf'; if (g._ep !== epoch) { g._ep = epoch; g._gs = g._gf = undefined; } if (g[key] !== undefined) return g[key];
  const n = g.index ? g.toNonIndexed() : g; if (smooth && !n.attributes.normal) n.computeVertexNormals();
  const p = n.attributes.position.array, nt = p.length / 9; const u = n.attributes.uv ? n.attributes.uv.array : null; let c = null;
  if (n.attributes.color) { const a = n.attributes.color.array; c = new Uint8Array(nt * 3); for (let i = 0; i < nt; i++) for (let k = 0; k < 3; k++) c[i * 3 + k] = Math.round(a[i * 9 + k] * 255); }
  let uv = null; if (u) { uv = new Float32Array(u.length); for (let i = 0; i < u.length; i += 2) { uv[i] = u[i]; uv[i + 1] = 1 - u[i + 1]; } }
  g[key] = F.geom(Float32Array.from(p), smooth ? Float32Array.from(n.attributes.normal.array) : null, uv, c, nt); if (g[key] < 0) throw new Error('too many geometries');
  return g[key];
}
let draws = new Float32Array(26 * 20000);
export const LOOK = () => ({ sun: [-.55, .9, .65], key: [1.25, 1.14, .95], sky: [.50, .55, .72], ground: [.34, .28, .26], back: [.35, -.0, -1], backc: [.35, .4, .55], fog: [.8, .85, .95], fogn: 8, fogf: 40, fogm: 0, bgt: [.55, .7, .95], bgb: [.9, .93, 1], sh: .85, shc: [0, .6, 0], shr: 6, ao: .55, aor: .22, focus: 5, range: 9, blur: 5, bloom: .35, vig: .35, exp: 1, sat: 1.12, con: 1.05, tint: [1, 1, 1], bias: .012 });
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
export function frame(scene, cam, look, time, out) {
  scene.updateMatrixWorld(); let n = 0; const blend = [];
  const walk = (o, op) => {
    if (!o.visible) return; const m = o.material;
    if (o.op !== undefined) op *= o.op;
    if (m && o.geometry && op > .004 && m.op * op > .012) {
      const e = o.matrixWorld.elements; let f = m.f; if (op < .995) f |= FL.BLEND;
      const rec = [regGeom(o.geometry, m.smooth), f, m.tex ? upTex(m.tex, time) : -1, m.op * op, m.r, m.g, m.b, m.em, e, m.uv];
      if (f & (FL.BLEND | FL.ADD)) { const dx = e[12] - cam.eye[0], dy = e[13] - cam.eye[1], dz = e[14] - cam.eye[2]; rec.d = dx * cam.f[0] + dy * cam.f[1] + dz * cam.f[2] - (o.renderOrder || 0) * 100; blend.push(rec); } else put(rec, n++);
    }
    for (const c of o.children) walk(c, op);
  };
  const put = (r, i) => {
    if ((i + 1) * 26 > draws.length) { const b = new Float32Array(draws.length * 2); b.set(draws); draws = b; }
    const o = i * 26, e = r[8]; draws[o] = r[0]; draws[o + 1] = r[1]; draws[o + 2] = r[2]; draws[o + 3] = r[3]; draws[o + 4] = r[4]; draws[o + 5] = r[5]; draws[o + 6] = r[6]; draws[o + 7] = r[7];
    draws[o + 8] = e[0]; draws[o + 9] = e[1]; draws[o + 10] = e[2]; draws[o + 11] = e[4]; draws[o + 12] = e[5]; draws[o + 13] = e[6]; draws[o + 14] = e[8]; draws[o + 15] = e[9]; draws[o + 16] = e[10]; draws[o + 17] = e[12]; draws[o + 18] = e[13]; draws[o + 19] = e[14];
    const u = r[9]; draws[o + 20] = u ? u[0] : 1; draws[o + 21] = u ? u[1] : 1; draws[o + 22] = u ? u[2] : 0; draws[o + 23] = u ? u[3] : 0;
  };
  setCam(cam); walk(scene, 1); blend.sort((a, b) => b.d - a.d); for (const r of blend) put(r, n++);
  const fr = new Float32Array(96); const S = (i, a) => { for (let k = 0; k < a.length; k++) fr[i + k] = a[k]; };
  S(0, cam.eye); S(3, cam.r); S(6, cam.u); S(9, cam.f); fr[12] = Math.tan(cam.fov * Math.PI / 360); const L = look;
  S(13, nrm(L.sun)); S(16, L.key); S(19, L.sky); S(22, L.ground); S(25, nrm(L.back)); S(28, L.backc); S(31, L.fog.map(x => x * x)); fr[34] = L.fogn; fr[35] = L.fogf; fr[36] = L.fogm; S(37, L.bgt); S(40, L.bgb); S(43, L.shc); fr[46] = L.shr; fr[47] = L.sh; fr[48] = L.ao; fr[49] = L.focus; fr[50] = L.range; fr[51] = L.blur; fr[52] = L.bloom; fr[53] = L.vig; fr[54] = L.exp; fr[55] = L.sat; fr[56] = L.con; S(57, L.tint); fr[60] = L.aor; fr[62] = L.bias;
  F.frame(fr, draws, n, out); return n;
}
function setCam(c) {   // eye, look, fov, roll -> basis
  const f = nrm([c.look[0] - c.eye[0], c.look[1] - c.eye[1], c.look[2] - c.eye[2]]); let r = nrm([-f[2], 0, f[0]]); if (Math.abs(f[1]) > .999) r = [1, 0, 0];
  let u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  if (c.roll) { const a = Math.cos(c.roll), b = Math.sin(c.roll); const r2 = r.map((x, i) => x * a + u[i] * b), u2 = u.map((x, i) => x * a - r[i] * b); r = r2; u = u2; }
  c.r = r; c.u = u; c.f = f;
}
export function project(c, p) { const d = [p[0] - c.eye[0], p[1] - c.eye[1], p[2] - c.eye[2]]; const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; const z = dt(d, c.f), k = H / 2 / Math.tan(c.fov * Math.PI / 360) / Math.max(z, .01); return [W / 2 + dt(d, c.r) * k, H / 2 - dt(d, c.u) * k, z, k]; }
export const ntri = () => F.ntri();
export const reset = (g, t) => { epoch++; F.reset(g, t); };
