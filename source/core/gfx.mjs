// Bridges three.js scene graphs (used for geometry and transforms only) to the software renderer.
import * as THREE from 'three';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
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
let F; if (globalThis.REEL_GPU) F = globalThis.REEL_GPU;   // set by gpu/draw.mjs: the same renderer on a graphics card
else if (process.env.RAST === 'wasm') F = wasm(); else if (process.env.RAST === 'native') F = native(); else { try { F = native(); } catch (e) { F = wasm(); } }
export const backend = F.kind;
export const FL = { CAST: 1, RECV: 2, UNLIT: 4, DS: 8, BLEND: 16, ADD: 32, CUT: 64, NOFOG: 128 };
// Fingerprints. With KEY.on, KEY.last is a hash of everything the renderer uses for a frame, so two frames with the same hash look the same.
// With KEY.skip the drawing itself is left out. Used by render.mjs to redraw only the shots that changed, and by the dry run.
export const KEY = { on: false, skip: false, last: '' }; const gk = [], tk = [];
const sha = (...a) => { const h = createHash('sha1'); for (const x of a) x == null ? h.update('-') : h.update(typeof x === 'string' ? x : new Uint8Array(x.buffer, x.byteOffset, x.byteLength)); return h.digest(); };
const ball = p => { let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < p.length; i++) { const k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; } const c = lo.map((x, k) => (x + hi[k]) / 2); let r = 0; for (let i = 0; i < p.length; i += 3) r = Math.max(r, Math.hypot(p[i] - c[0], p[i + 1] - c[1], p[i + 2] - c[2])); return [...c, r]; };
function print(fr, dr, n) {   // things outside both the picture and the shadow area are left out, as the renderer skips them too
  const v3 = i => [fr[i], fr[i + 1], fr[i + 2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], eye = v3(0), R = v3(3), U = v3(6), Fw = v3(9), tan = fr[12], asp = W / H, sx = 1 / Math.hypot(1, tan * asp), sy = 1 / Math.hypot(1, tan);
  const D = v3(13).map(x => -x); let up = Math.abs(D[1]) > .95 ? [0, 0, 1] : [0, 1, 0]; let X = [up[1] * D[2] - up[2] * D[1], up[2] * D[0] - up[0] * D[2], up[0] * D[1] - up[1] * D[0]]; const l = 1 / Math.hypot(...X); X = X.map(x => x * l); const Y = [D[1] * X[2] - D[2] * X[1], D[2] * X[0] - D[0] * X[2], D[0] * X[1] - D[1] * X[0]], sc = v3(43), sr = fr[46], sh = fr[47] > 0;
  const h = createHash('sha1'); h.update(new Uint8Array(fr.buffer, fr.byteOffset, fr.byteLength));
  for (let i = 0; i < n; i++) {
    const o = i * 26, g = gk[dr[o]], f = dr[o + 1], M = o + 8, b = g.b, c = [0, 1, 2].map(k => dr[M + k] * b[0] + dr[M + k + 3] * b[1] + dr[M + k + 6] * b[2] + dr[M + k + 9]);
    const br = b[3] * Math.max(Math.hypot(dr[M], dr[M + 1], dr[M + 2]), Math.hypot(dr[M + 3], dr[M + 4], dr[M + 5]), Math.hypot(dr[M + 6], dr[M + 7], dr[M + 8])) * 1.75 + .05;   // a bit more than the renderer's own sphere
    const q = [c[0] - eye[0], c[1] - eye[1], c[2] - eye[2]], x = Math.abs(dot(q, R)), y = Math.abs(dot(q, U)), z = dot(q, Fw); const vis = z > -br && x * sx - z * sx * tan * asp < br && y * sy - z * sy * tan < br;
    if (!vis) { if (!sh || !(f & FL.CAST) || f & (FL.BLEND | FL.ADD)) continue; const p = [c[0] - sc[0], c[1] - sc[1], c[2] - sc[2]]; if (Math.abs(dot(p, X)) > sr + br || Math.abs(dot(p, Y)) > sr + br) continue; }
    h.update(g.h); h.update(dr[o + 2] >= 0 ? tk[dr[o + 2]] : '-'); h.update(new Uint8Array(dr.buffer, dr.byteOffset + (o + 1) * 4, 4)); h.update(new Uint8Array(dr.buffer, dr.byteOffset + (o + 3) * 4, 92));
  }
  return h.digest('hex');
}
let W, H, epoch = 0;
// Several versions from one scene (gpu/draw.mjs multi). FONT.on: lettering is drawn in the other font (kit.mjs swaps it). FONT.used: something set a font since this was last cleared, so there are words
export const FONT = { on: false, used: false }; const LAST = {};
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
function fontTex(t, time) {   // the same picture with its words in the other font
  const f = t.other ||= Object.assign(new Tex(t.w, t.h, t.draw, t.dyn), t.key ? { key: t.key } : {}); if (f.ver !== t.ver) { f.ver = t.ver; f.dirty = true; } FONT.on = true; try { return upTex(f, time); } finally { FONT.on = false; }
}
function upTex(t, time) {
  if (t.id >= 0 && !t.dirty && !t.dyn && !t.key) return t.id;
  if (!t.cv) { t.cv = Tex.canvas(t.w, t.h); t.g = t.cv.getContext('2d'); }
  if (t.key) { const k = t.key(time); if (t.id >= 0 && k === t.last && !t.dirty) return t.id; t.last = k; }
  t.g.setTransform(1, 0, 0, 1, 0, 0); t.g.clearRect(0, 0, t.w, t.h); FONT.used = false; t.draw(t.g, t.w, t.h, time); t.words ||= FONT.used; t.ver = (t.ver || 0) + 1;
  const d = t.cv.data(); t.id = F.tex(d, t.w, t.h, t.id); if (KEY.on) tk[t.id] = sha(d, t.w + 'x' + t.h); t.dirty = false; return t.id;
}
Tex.up = upTex;
// ---- geometry
function regGeom(g, smooth) {
  const key = smooth ? '_gs' : '_gf'; if (g._ep !== epoch) { g._ep = epoch; g._gs = g._gf = undefined; } if (g[key] !== undefined) return g[key];
  const n = g.index ? g.toNonIndexed() : g; if (smooth && !n.attributes.normal) n.computeVertexNormals();
  const p = n.attributes.position.array, nt = p.length / 9; const u = n.attributes.uv ? n.attributes.uv.array : null; let c = null;
  if (n.attributes.color) { const a = n.attributes.color.array; c = new Uint8Array(nt * 3); for (let i = 0; i < nt; i++) for (let k = 0; k < 3; k++) c[i * 3 + k] = Math.round(a[i * 9 + k] * 255); }
  let uv = null; if (u) { uv = new Float32Array(u.length); for (let i = 0; i < u.length; i += 2) { uv[i] = u[i]; uv[i + 1] = 1 - u[i + 1]; } }
  const P_ = Float32Array.from(p), N_ = smooth ? Float32Array.from(n.attributes.normal.array) : null; g[key] = F.geom(P_, N_, uv, c, nt); if (KEY.on) gk[g[key]] = { h: sha(P_, N_, uv, c), b: ball(P_) }; if (g[key] < 0) throw new Error('too many geometries');
  return g[key];
}
let draws = new Float32Array(26 * 20000);
export const LOOK = () => ({ sun: [-.55, .9, .65], key: [1.25, 1.14, .95], sky: [.50, .55, .72], ground: [.34, .28, .26], back: [.35, -.0, -1], backc: [.35, .4, .55], fog: [.8, .85, .95], fogn: 8, fogf: 40, fogm: 0, bgt: [.55, .7, .95], bgb: [.9, .93, 1], sh: .85, shc: [0, .6, 0], shr: 6, ao: .55, aor: .22, focus: 5, range: 9, blur: 5, bloom: .35, vig: .35, exp: 1, sat: 1.12, con: 1.05, tint: [1, 1, 1], bias: .012 });
const nrm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
export function frame(scene, cam, look, time, out) {
  scene.updateMatrixWorld(); let n = 0; const blend = [], pics = LAST.pics = [];
  const walk = (o, op) => {
    if (!o.visible) return; const m = o.material;
    if (o.op !== undefined) op *= o.op;
    if (m && o.geometry && op > .004 && m.op * op > .012) {
      const e = o.matrixWorld.elements; let f = m.f; if (op < .995) f |= FL.BLEND;
      const rec = [regGeom(o.geometry, m.smooth), f, m.tex ? upTex(m.tex, time) : -1, m.op * op, m.r, m.g, m.b, m.em, e, m.uv, m.tex];
      if (f & (FL.BLEND | FL.ADD)) { const dx = e[12] - cam.eye[0], dy = e[13] - cam.eye[1], dz = e[14] - cam.eye[2]; rec.d = dx * cam.f[0] + dy * cam.f[1] + dz * cam.f[2] - (o.renderOrder || 0) * 100; blend.push(rec); } else put(rec, n++);
    }
    for (const c of o.children) walk(c, op);
  };
  const put = (r, i) => {
    if ((i + 1) * 26 > draws.length) { const b = new Float32Array(draws.length * 2); b.set(draws); draws = b; }
    if (r[2] >= 0) pics.push([i, r[10]]); const o = i * 26, e = r[8]; draws[o] = r[0]; draws[o + 1] = r[1]; draws[o + 2] = r[2]; draws[o + 3] = r[3]; draws[o + 4] = r[4]; draws[o + 5] = r[5]; draws[o + 6] = r[6]; draws[o + 7] = r[7];
    draws[o + 8] = e[0]; draws[o + 9] = e[1]; draws[o + 10] = e[2]; draws[o + 11] = e[4]; draws[o + 12] = e[5]; draws[o + 13] = e[6]; draws[o + 14] = e[8]; draws[o + 15] = e[9]; draws[o + 16] = e[10]; draws[o + 17] = e[12]; draws[o + 18] = e[13]; draws[o + 19] = e[14];
    let u = r[9]; if (MIRROR && r[2] >= 0) { u = u || [1, 1, 0, 0]; u = MIR.turn ? [-u[0], -u[1], u[2] + u[0], u[3] + u[1]] : [-u[0], u[1], u[2] + u[0], u[3]]; } draws[o + 20] = u ? u[0] : 1; draws[o + 21] = u ? u[1] : 1; draws[o + 22] = u ? u[2] : 0; draws[o + 23] = u ? u[3] : 0;
  };
  setCam(cam); walk(scene, 1); blend.sort((a, b) => b.d - a.d); for (const r of blend) put(r, n++);
  const fr = new Float32Array(96); const S = (i, a) => { for (let k = 0; k < a.length; k++) fr[i + k] = a[k]; };
  S(0, cam.eye); S(3, cam.r); S(6, cam.u); S(9, cam.f); fr[12] = Math.tan(cam.fov * Math.PI / 360); const L = look;
  S(13, nrm(L.sun)); S(16, L.key); S(19, L.sky); S(22, L.ground); S(25, nrm(L.back)); S(28, L.backc); S(31, L.fog.map(x => x * x)); fr[34] = L.fogn; fr[35] = L.fogf; fr[36] = L.fogm; S(37, L.bgt); S(40, L.bgb); S(43, L.shc); fr[46] = L.shr; fr[47] = L.sh; fr[48] = L.ao; fr[49] = L.focus; fr[50] = L.range; fr[51] = L.blur; fr[52] = L.bloom; fr[53] = L.vig; fr[54] = L.exp; fr[55] = L.sat; fr[56] = L.con; S(57, L.tint); fr[60] = L.aor; fr[62] = L.bias;
  if (KEY.on) KEY.last = print(fr, draws, n); if (!KEY.skip) F.frame(fr, draws, n, out); LAST.fr = fr; LAST.n = n; LAST.time = time; return n;
}
// The scene that was just drawn, once more: mirrored (its pictures and words still read the right way round) or with the words on its pictures in the other font.
// Gives false, and draws nothing, when the font version would look the same
export function again({ mirror, font }) {
  const { fr, n, pics, time } = LAST, swap = font ? pics.filter(([, t]) => t.words) : []; if (!mirror && !swap.length) return false;
  const d = draws.slice(0, n * 26), f = fr.slice(); for (const [i, t] of swap) d[i * 26 + 2] = fontTex(t, time);
  if (mirror) { for (const k of [3, 4, 5]) f[k] = -f[k]; if (MIR.turn) for (const k of [6, 7, 8]) f[k] = -f[k]; for (const [i] of pics) { const o = i * 26 + 20; d[o + 2] += d[o]; d[o] = -d[o]; if (MIR.turn) { d[o + 3] += d[o + 1]; d[o + 1] = -d[o + 1]; } } }
  F.frame(f, d, n); return true;
}
export const flipped = c => ({ ...c, r: c.r.map(x => -x), u: MIR.turn ? c.u.map(x => -x) : c.u });   // the same camera for the labels of the mirrored version
const MIRROR = process.env.VARY === 'mirror'; export const MIR = { on: MIRROR, turn: false };   // turn: a reel that says "clockwise" turns its view from above half way round instead
//   // kit/vary.py, variation 1: the scene and every label pinned to it swap sides, the words still read the right way
function setCam(c) {   // eye, look, fov, roll -> basis
  const f = nrm([c.look[0] - c.eye[0], c.look[1] - c.eye[1], c.look[2] - c.eye[2]]); let r = nrm([-f[2], 0, f[0]]); if (Math.abs(f[1]) > .999) r = [1, 0, 0];
  let u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
  if (c.roll) { const a = Math.cos(c.roll), b = Math.sin(c.roll); const r2 = r.map((x, i) => x * a + u[i] * b), u2 = u.map((x, i) => x * a - r[i] * b); r = r2; u = u2; }
  c.r = MIRROR ? r.map(x => -x) : r; c.u = MIRROR && MIR.turn ? u.map(x => -x) : u; c.f = f;
}
export function project(c, p) { const d = [p[0] - c.eye[0], p[1] - c.eye[1], p[2] - c.eye[2]]; const dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; const z = dt(d, c.f), k = H / 2 / Math.tan(c.fov * Math.PI / 360) / Math.max(z, .01); return [W / 2 + dt(d, c.r) * k, H / 2 - dt(d, c.u) * k, z, k]; }
export const ntri = () => F.ntri();
export const reset = (g, t) => { epoch++; F.reset(g, t); };
