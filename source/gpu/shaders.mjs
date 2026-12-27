// The drawing engine of core/rast.cpp, written again for a graphics card (WGSL). Same steps, same numbers, so the pictures match:
// shadow map -> every surface at 4 points per pixel -> light, shadow and fog -> see-through things -> blur, glow, soft corners -> grading -> the style's own effect -> labels on top.
const COMMON = /* wgsl */`
@group(0) @binding(0) var<uniform> U: array<vec4f, 24>;
fn F(i: u32) -> f32 { return U[i >> 2u][i & 3u]; }
fn F3(i: u32) -> vec3f { return vec3f(F(i), F(i + 1u), F(i + 2u)); }
`;
export const GEO = COMMON + /* wgsl */`
@group(0) @binding(1) var<storage, read> G: array<u32>;      // 26 numbers a triangle: corners, normals, uv, colour, what it has
@group(0) @binding(2) var<storage, read> D: array<f32>;      // 26 numbers a thing (see gfx.mjs)
@group(0) @binding(3) var<storage, read> L: array<vec2u>;    // what to draw: [thing, triangle]
@group(1) @binding(0) var T: texture_2d<f32>;
@group(1) @binding(1) var S: sampler;
override SEE: u32 = 0u;
fn g3(o: u32) -> vec3f { return vec3f(bitcast<f32>(G[o]), bitcast<f32>(G[o + 1u]), bitcast<f32>(G[o + 2u])); }
fn d3(o: u32) -> vec3f { return vec3f(D[o], D[o + 1u], D[o + 2u]); }
@vertex fn vshadow(@builtin(vertex_index) vi: u32) -> @builtin(position) vec4f {
  let e = L[vi / 3u]; let d = e.x * 26u; let p = g3(e.y * 26u + (vi % 3u) * 3u);
  let w = d3(d + 8u) * p.x + d3(d + 11u) * p.y + d3(d + 14u) * p.z + d3(d + 17u) - F3(43u); let ir = 1.0 / F(46u);
  return vec4f(dot(w, F3(64u)) * ir, -dot(w, F3(67u)) * ir, dot(w, F3(70u)) / 1000.0 + 0.5, 1.0);
}
struct VO { @builtin(position) p: vec4f, @location(0) @interpolate(linear, sample) s: vec3f, @location(1) @interpolate(perspective, sample) uv: vec2f, @location(2) @interpolate(flat) c: vec4f, @location(3) @interpolate(flat) e: vec4f, @location(4) @interpolate(flat) n: vec4f, @location(5) @interpolate(flat) z: vec2f }
// How near a surface is, worked out from its plane at the exact point. Two things lying in the same plane get the same number, so the first one drawn wins everywhere, with no flicker
fn near(i: VO, s: u32) -> f32 { let q = floor(i.p.xy) + array<vec2f, 4>(vec2f(0.375, 0.125), vec2f(0.875, 0.375), vec2f(0.125, 0.625), vec2f(0.625, 0.875))[s]; let k = 1.0 / F(73u); let d = F3(9u) + (q.x - F(74u) * 0.5) * k * F3(3u) + (F(75u) * 0.5 - q.y) * k * F3(6u); return clamp(dot(i.n.xyz, d) / i.n.w, i.z.x, i.z.y) * 0.06; }
@vertex fn vmain(@builtin(vertex_index) vi: u32) -> VO {
  var o: VO; o.p = vec4f(2.0, 2.0, 2.0, 1.0); let e = L[vi / 3u]; let k = vi % 3u; let d = e.x * 26u; let t = e.y * 26u; let fl = u32(D[d + 1u]);
  let c0 = d3(d + 8u); let c1 = d3(d + 11u); let c2 = d3(d + 14u); let c3 = d3(d + 17u); let eye = F3(0u);
  var w: array<vec3f, 3>; for (var j = 0u; j < 3u; j++) { let p = g3(t + j * 3u); w[j] = c0 * p.x + c1 * p.y + c2 * p.z + c3; }
  let n0 = cross(c1, c2); let n1 = cross(c2, c0); let n2 = cross(c0, c1); let fs = select(1.0, -1.0, dot(c0, n0) < 0.0);
  var nn = cross(w[1] - w[0], w[2] - w[0]) * fs; let l2 = dot(nn, nn); let back = dot(nn, eye - w[0]) <= 0.0;
  if (l2 < 1e-20 || (back && (fl & 8u) == 0u)) { return o; }
  let flip = select(1.0, -1.0, back); nn *= flip / sqrt(l2); let has = G[t + 25u]; let soft = (has & 1u) != 0u && (fl & 4u) == 0u; let sun = F3(13u);
  var m = nn; var m0 = nn;
  if (soft) { let q = g3(t + 9u + k * 3u); m = n0 * q.x + n1 * q.y + n2 * q.z; m *= fs * flip / sqrt(dot(m, m) + 1e-20); let r = g3(t + 9u); m0 = n0 * r.x + n1 * r.y + n2 * r.z; m0 *= fs * flip / sqrt(dot(m0, m0) + 1e-20); }
  o.s = vec3f(max(0.0, dot(m, sun)), m.y * 0.5 + 0.5, max(0.0, dot(m, F3(25u))));
  let zv = vec3f(dot(w[0] - eye, F3(9u)), dot(w[1] - eye, F3(9u)), dot(w[2] - eye, F3(9u))); let zi = 1.0 / max(zv, vec3f(0.06)); o.n = vec4f(nn, dot(nn, w[0] - eye)); o.z = vec2f(min(zi.x, min(zi.y, zi.z)), max(zi.x, max(zi.y, zi.z)));
  let tan = F(12u); let asp = F(74u) / F(75u); let r = w[k] - eye; o.p = vec4f(dot(r, F3(3u)) / (tan * asp), dot(r, F3(6u)) / tan, 0.06, dot(r, F3(9u)));
  var c = d3(d + 4u) * unpack4x8unorm(G[t + 24u]).rgb; let isT = D[d + 2u] >= 0.0 && (has & 2u) != 0u; var lod = 0.0;
  if (isT) {
    var uv: array<vec2f, 3>; var X: array<vec2f, 3>; for (var j = 0u; j < 3u; j++) { let q = t + 18u + j * 2u; uv[j] = vec2f(bitcast<f32>(G[q]), bitcast<f32>(G[q + 1u])) * vec2f(D[d + 20u], D[d + 21u]) + vec2f(D[d + 22u], D[d + 23u]); let v = w[j] - eye; X[j] = vec2f(dot(v, F3(3u)), dot(v, F3(6u))) * F(73u) / max(dot(v, F3(9u)), 0.06); }
    o.uv = uv[k]; let a = uv[1] - uv[0]; let b = uv[2] - uv[0]; let A = X[1] - X[0]; let B = X[2] - X[0]; let sz = vec2f(textureDimensions(T, 0)); let top = f32(textureNumLevels(T)) - 1.0;
    var q = abs(a.x * b.y - b.x * a.y) * sz.x * sz.y / max(abs(A.x * B.y - B.x * A.y), 1e-9); while (q > 1.6 && lod < top) { q *= 0.25; lod += 1.0; }
  }
  if (SEE == 1u) { let lt = select(0.55 + 0.45 * max(0.0, dot(m0, sun)), 1.0, (fl & 4u) != 0u); c = c * c * lt; }
  let fb = f32(select(0u, 1u, (fl & 2u) != 0u) | select(0u, 2u, (fl & 4u) != 0u) | select(0u, 4u, (fl & 128u) != 0u));
  o.c = vec4f(c, D[d + 7u]); o.e = vec4f(fb / 255.0, lod, D[d + 3u], f32(select(0u, 1u, isT) | select(0u, 2u, (fl & 64u) != 0u) | select(0u, 4u, (fl & 32u) != 0u)));
  return o;
}
struct GO { @location(0) a: vec4f, @location(1) b: vec4f, @builtin(frag_depth) d: f32 }
@fragment fn fsolid(i: VO, @builtin(sample_index) si: u32) -> GO {
  var c = i.c.rgb; let md = u32(i.e.w);
  if ((md & 1u) != 0u) { let s = textureSampleLevel(T, S, fract(i.uv), i.e.y); if ((md & 2u) != 0u) { if (s.a <= 0.5) { discard; } c = s.rgb / max(s.a, 0.01) * c; } else { c = s.rgb + (1.0 - s.a) * c; } }
  return GO(vec4f(c, i.c.a), vec4f(i.s, i.e.x), near(i, si));
}
struct SE { @location(0) c: vec4f, @builtin(frag_depth) d: f32 }
@fragment fn fsee(i: VO, @builtin(sample_index) si: u32) -> SE {
  var c = i.c.rgb; var al = i.e.z; let md = u32(i.e.w);
  if ((md & 1u) != 0u) { let s = textureSampleLevel(T, S, fract(i.uv), i.e.y); let q = s.rgb / max(s.a, 0.004); c *= q * q; al *= s.a; }
  if ((md & 4u) != 0u) { return SE(vec4f(c * al, 0.0), near(i, si)); }
  let q = 1.0 - al * 0.25; let a = 1.0 - q * q * q * q; return SE(vec4f(c * a, a), near(i, si));
}
`;
const FULL = /* wgsl */`
@vertex fn vfull(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f { return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, f32(i & 2u) * 2.0 - 1.0, 0.0, 1.0); }
`;
export const LIGHT = COMMON + FULL + /* wgsl */`
@group(0) @binding(1) var Ta: texture_multisampled_2d<f32>;
@group(0) @binding(2) var Tb: texture_multisampled_2d<f32>;
@group(0) @binding(3) var Td: texture_depth_multisampled_2d;
@group(0) @binding(4) var Ts: texture_depth_2d;
struct SO { @location(0) c: vec4f, @location(1) z: f32 }
@fragment fn flight(@builtin(position) P: vec4f) -> SO {
  let p = vec2i(P.xy); let W = F(74u); let H = F(75u); let SM = F(76u); let k = 1.0 / F(73u); let X = (f32(p.x) + 0.5 - W * 0.5) * k; let Y = (H * 0.5 - (f32(p.y) + 0.5)) * k;
  let rel = F3(0u) - F3(43u); let ir = SM * 0.5 / F(46u); let dir = F3(9u) + X * F3(3u) + Y * F3(6u); let Lr = F3(64u); let Lu = F3(67u); let Ld = F3(70u);
  let l0 = vec3f(dot(rel, Lr) * ir + SM * 0.5, dot(rel, Lu) * ir + SM * 0.5, dot(rel, Ld)); let ld = vec3f(dot(dir, Lr) * ir, dot(dir, Lu) * ir, dot(dir, Ld));
  var bg = mix(F3(37u), F3(40u), (f32(p.y) + 0.5) / H); bg *= bg; let sbt = 2.0 * F(46u) / SM; let ss = F(47u); let fk = 1.0 / (F(35u) - F(34u));
  var sum = vec3f(0.0); var first = vec3f(0.0); var o: SO; o.z = 1e4; var d0 = 0.0; var a0 = vec4f(0.0); var b0 = vec4f(0.0);
  for (var s = 0; s < 4; s++) {
    let d = textureLoad(Td, p, s) / 0.06; let a = textureLoad(Ta, p, s); let b = textureLoad(Tb, p, s);
    if (s > 0 && all(a == a0) && all(b == b0) && abs(d - d0) <= d0 * 0.01) { sum += first; continue; }
    var c = bg; let z = 1.0 / max(d, 1e-6);
    if (d > 0.0) {
      let al = a.rgb * a.rgb; let nl = b.x; let hm = b.y; let fb = u32(b.w * 255.0 + 0.5); var sh = 1.0;
      if (ss > 0.0 && (fb & 1u) != 0u && nl > 0.004) {
        let l = l0.xy + z * ld.xy; let lz = l0.z + z * ld.z - sbt * (0.7 + 1.5 * min(sqrt(max(1.0 - nl * nl, 0.0)) / max(nl, 0.05), 5.0));
        if (l.x > 2.0 && l.x < SM - 4.0 && l.y > 2.0 && l.y < SM - 4.0) {
          let f = floor(l); let q = l - f; let i = vec2i(f); let lim = lz / 1000.0 + 0.5; let wx = vec3f(1.0 - q.x, 1.0, q.x); let wy = vec3f(1.0 - q.y, 1.0, q.y); var acc = 0.0;
          for (var y = 0; y < 3; y++) { var row = 0.0; for (var x = 0; x < 3; x++) { if (lim < textureLoad(Ts, i + vec2i(x - 1, y - 1), 0)) { row += wx[x]; } } acc += row * wy[y]; }
          sh = 1.0 - ss + ss * acc * 0.25;
        }
      }
      c = al * (F3(19u) * hm + F3(22u) * (1.0 - hm) + F3(16u) * (nl * sh) + F3(28u) * b.z + a.w);
      if ((fb & 2u) != 0u) { c = al; }
      if ((fb & 4u) == 0u) { c += (F3(31u) - c) * clamp((z - F(34u)) * fk, 0.0, 1.0) * F(36u); }
    }
    sum += c; if (s == 0) { first = c; d0 = d; a0 = a; b0 = b; if (d > 0.0) { o.z = z; } }
  }
  o.c = vec4f(sum * 0.25, 1.0); return o;
}
`;
export const COPY = FULL + /* wgsl */`
@group(0) @binding(0) var A: texture_2d<f32>;
@fragment fn fcopy(@builtin(position) P: vec4f) -> @location(0) vec4f { return textureLoad(A, vec2i(P.xy), 0); }
`;
export const MIP = /* wgsl */`
@group(0) @binding(0) var A: texture_2d<f32>;
@group(0) @binding(1) var O: texture_storage_2d<rgba8unorm, write>;
@compute @workgroup_size(8, 8) fn mip(@builtin(global_invocation_id) g: vec3u) {
  let n = textureDimensions(O); if (any(g.xy >= n)) { return; } let m = textureDimensions(A) - 1u; let a = min(g.xy * 2u, m); let b = min(g.xy * 2u + 1u, m);
  let s = (textureLoad(A, a, 0) + textureLoad(A, vec2u(b.x, a.y), 0) + textureLoad(A, vec2u(a.x, b.y), 0) + textureLoad(A, b, 0)) * 255.0; textureStore(O, g.xy, floor((round(s) + 2.0) / 4.0) / 255.0);
}
`;
export const DOWN = COMMON + /* wgsl */`
@group(0) @binding(1) var C: texture_2d<f32>;
@group(0) @binding(2) var Z: texture_2d<f32>;
@group(0) @binding(3) var Oa: texture_storage_2d<rgba16float, write>;
@group(0) @binding(4) var Ob: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn down(@builtin(global_invocation_id) g: vec3u) {
  if (any(g.xy >= textureDimensions(Oa))) { return; } var a = vec4f(0.0, 0.0, 0.0, 1e-5); var b = vec3f(0.0);
  for (var j = 1u; j < 4u; j += 2u) { for (var i = 0u; i < 4u; i += 2u) {
    let p = vec2u(g.x * 4u + i + select(0u, 1u, j == 3u), g.y * 4u + j); let c = textureLoad(C, p, 0).rgb; let w = clamp((textureLoad(Z, p, 0).x - F(49u)) / F(50u), 0.02, 1.0); a += vec4f(c * w, w);
    let m = max(c.x, max(c.y, c.z)); var q = 0.0; if (m > 0.85) { q = min((m - 0.85) / m, 0.8); } b += c * q;
  } }
  textureStore(Oa, g.xy, a); textureStore(Ob, g.xy, vec4f(b * 0.25, 0.0));
}
`;
export const BLUR = COMMON + /* wgsl */`
override R: i32 = 0; override DX: i32 = 1; override DY: i32 = 0; override NORM: u32 = 0u;
@group(0) @binding(1) var A: texture_2d<f32>;
@group(0) @binding(2) var O: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn blur(@builtin(global_invocation_id) g: vec3u) {
  let n = vec2i(textureDimensions(O)); let p = vec2i(g.xy); if (any(p >= n)) { return; } var r = R; if (r == 0) { r = i32(F(77u)); } var s = vec4f(0.0);
  for (var i = -r; i <= r; i++) { s += textureLoad(A, clamp(p + vec2i(i * DX, i * DY), vec2i(0), n - 1), 0); } s /= f32(2 * r + 1); if (NORM == 1u) { s = vec4f(s.rgb / (s.a + 1e-6), 1.0); } textureStore(O, p, s);
}
`;
export const AO = COMMON + /* wgsl */`
@group(0) @binding(1) var Z: texture_2d<f32>;
@group(0) @binding(2) var O: texture_storage_2d<rgba16float, write>;
const DX = array<f32, 8>(1.0, 0.7, 0.0, -0.7, -1.0, -0.7, 0.0, 0.7); const DY = array<f32, 8>(0.0, 0.7, 1.0, 0.7, 0.0, -0.7, -1.0, -0.7);
@compute @workgroup_size(8, 8) fn ao(@builtin(global_invocation_id) g: vec3u) {
  let n = textureDimensions(O); if (any(g.xy >= n)) { return; } let z = textureLoad(Z, g.xy * 2u, 0).x; let R = F(60u); let pr = min(R * F(73u) * 0.5 / z, 60.0); let j = select(1.0, 0.33, (g.y & 1u) == 1u); let m = vec2f(n) - 1.0; var acc = 0.0;
  if (z <= 500.0) { for (var k = 0u; k < 8u; k++) { let f = j * select(1.0, 0.6, (k & 1u) == 1u) * pr; let q = clamp(vec2f(g.xy) + vec2f(DX[k], DY[k]) * f, vec2f(0.0), m); let dz = z - textureLoad(Z, vec2u(q) * 2u, 0).x - z * 0.006; if (dz > 0.0) { acc += clamp(dz / (R * 0.5), 0.0, 1.0) * clamp(2.0 - dz / (R * 1.6), 0.0, 1.0); } } }
  textureStore(O, g.xy, vec4f(clamp(acc * 0.125, 0.0, 1.0), 0.0, 0.0, 1.0));
}
`;
export const GRADE = COMMON + /* wgsl */`
@group(0) @binding(1) var C: texture_2d<f32>;
@group(0) @binding(2) var Z: texture_2d<f32>;
@group(0) @binding(3) var Q0: texture_2d<f32>;
@group(0) @binding(4) var Q1: texture_2d<f32>;
@group(0) @binding(5) var A: texture_2d<f32>;
@group(0) @binding(6) var S: sampler;
@group(0) @binding(7) var O: texture_storage_2d<rgba8unorm, write>;
@compute @workgroup_size(8, 8) fn grade(@builtin(global_invocation_id) g: vec3u) {
  let sz = vec2f(F(74u), F(75u)); if (any(vec2f(g.xy) >= sz)) { return; } var c = textureLoad(C, g.xy, 0).rgb; let uv = (vec2f(g.xy) + 0.5) / sz; let dof = F(51u) > 0.0; let blm = F(52u);
  if (dof || blm > 0.0) {
    if (dof) { let k = clamp((textureLoad(Z, g.xy, 0).x - F(49u)) / F(50u), 0.0, 1.0); if (k > 0.02) { c += (textureSampleLevel(Q0, S, uv, 0.0).rgb - c) * k; } }
    if (F(48u) > 0.0) { c *= 1.0 - textureSampleLevel(A, S, uv, 0.0).r * F(48u); }
    if (blm > 0.0) { c += textureSampleLevel(Q1, S, uv, 0.0).rgb * blm; }
  }
  let n = uv * 2.0 - 1.0; c *= (1.0 - F(53u) * clamp(n.x * n.x * 0.55 + n.y * n.y * 0.75 - 0.25, 0.0, 1.0)) * F(54u) * F3(57u);
  c = c * (1.0 + c * 0.06) / (1.0 + c * 0.42) * 1.24; c = sqrt(max(c, vec3f(0.0))); let l = dot(c, vec3f(0.3, 0.59, 0.11)); c = l + (c - l) * F(55u); c = (c - 0.5) * F(56u) + 0.5; textureStore(O, g.xy, vec4f(clamp(c, vec3f(0.0), vec3f(1.0)), 1.0));
}
`;
// ---- the styles' own effects (core/filters.mjs). KIND picks one. E is how much the colour changes across a few pixels
const EFFECT = (kind) => /* wgsl */`
@group(0) @binding(0) var<uniform> P: array<vec4f, 12>;       // [0]: frame number for grain. [1..5]: inks
@group(0) @binding(1) var C: texture_2d<f32>;
@group(0) @binding(2) var O: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(3) var X: texture_2d<f32>;                 // a pattern made once: dots, paper grain, code, clay
@group(0) @binding(4) var R: texture_2d<f32>;                 // a colour ramp
fn px(p: vec2i) -> vec3f { return floor(textureLoad(C, p, 0).rgb * 255.0 + 0.5); }
fn edge(p: vec2i, o: i32, th: f32, gain: f32) -> f32 { let n = vec2i(textureDimensions(C)); if (p.x < o || p.y < o || p.x >= n.x - o || p.y >= n.y - o) { return 0.0; } let q = dot(abs(px(p - vec2i(o, 0)) - px(p + vec2i(o, 0))) + abs(px(p - vec2i(0, o)) - px(p + vec2i(0, o))), vec3f(1.0)); return floor(clamp((q - th) * gain, 0.0, 255.0)); }
fn lum(c: vec3f) -> f32 { return floor(dot(c, vec3f(77.0, 150.0, 29.0)) / 256.0); }
fn pat(p: vec2i) -> f32 { return floor(textureLoad(X, p, 0).r * 255.0 + 0.5); }
fn hash(a: u32) -> u32 { var v = a * 747796405u + 2891336453u; v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u; return (v >> 22u) ^ v; }
${kind}
@compute @workgroup_size(8, 8) fn effect(@builtin(global_invocation_id) g: vec3u) { if (any(g.xy >= textureDimensions(O))) { return; } textureStore(O, g.xy, vec4f(floor(clamp(look(vec2i(g.xy)), vec3f(0.0), vec3f(255.0))) / 255.0, 1.0)); }
`;
export const EFFECTS = {
  comic: EFFECT(/* wgsl */`fn look(p: vec2i) -> vec3f { var c = px(p); let m = max(c.x, max(c.y, c.z)); let l = lum(c); let q = select(select(select(select(1.0, 0.86, m < 205.0), 0.66, m < 150.0), 0.42, m < 96.0), 0.16, m < 42.0); let k = select(0.0, q * 255.0 / m, m > 0.0); c = (l + (c - l) * 1.32) * k; let dark = select(select(select(select(0.0, 44.0, m < 205.0), 84.0, m < 150.0), 118.0, m < 96.0), 0.0, m < 42.0); let f = select(1.0, 0.72, pat(p) < dark) * (1.0 - edge(p, 3, 70.0, 3.0) / 270.0); return c * f + vec3f(6.0, 5.0, 8.0); }`),
  hacker: EFFECT(/* wgsl */`
const GN = array<vec3f, 5>(vec3f(2, 10, 6), vec3f(5, 34, 20), vec3f(8, 62, 36), vec3f(14, 98, 57), vec3f(34, 150, 88)); const AM = array<vec3f, 5>(vec3f(2, 10, 6), vec3f(60, 38, 8), vec3f(120, 78, 16), vec3f(190, 128, 30), vec3f(255, 184, 60));
const GX = array<vec3f, 5>(vec3f(2, 14, 8), vec3f(9, 60, 35), vec3f(16, 96, 56), vec3f(30, 142, 84), vec3f(74, 205, 130)); const AX = array<vec3f, 5>(vec3f(2, 14, 8), vec3f(92, 60, 14), vec3f(160, 108, 26), vec3f(226, 158, 46), vec3f(255, 212, 110));
fn look(p: vec2i) -> vec3f { let c = px(p); let l = lum(c); let hot = c.x > 90.0 && c.x > c.y * 1.25 && c.x - c.z > 70.0; let q = select(select(select(select(4u, 3u, l < 186.0), 2u, l < 124.0), 1u, l < 74.0), 0u, l < 26.0); var t: vec3f; if (pat(p) > 90.0) { t = select(GX[q], AX[q], hot); } else { t = select(GN[q], AM[q], hot); } return t + (select(vec3f(98, 255, 162), vec3f(255, 204, 92), hot) - t) * edge(p, 2, 40.0, 4.0) / 255.0; }`),
  paper: EFFECT(/* wgsl */`fn back(p: vec2i) -> f32 { if (p.x < 0 || p.y < 0) { return 0.0; } return edge(p, 2, 54.0, 3.0); }
fn look(p: vec2i) -> vec3f { let e = edge(p, 2, 54.0, 3.0) / 255.0; let sh = back(p - vec2i(2, 4)) * 0.30 + back(p - vec2i(4, 9)) * 0.22 + back(p - vec2i(6, 15)) * 0.12; let f = (1.0 - sh / 255.0 * 0.62 * (1.0 - e)) * pat(p) / 128.0; let q = px(p) / 32.0; let fl = floor(q); var v = (fl + clamp((q - fl - 0.5) * 3.0 + 0.5, vec3f(0.0), vec3f(1.0))) * 32.0 * f; return v + (255.0 - v) * e * 0.42; }`),
  noir: EFFECT(/* wgsl */`fn look(p: vec2i) -> vec3f { let c = px(p); let l = dot(c, vec3f(77.0, 150.0, 29.0)) / 65280.0; let n = vec2f(textureDimensions(C)); let vx = f32(p.x) / n.x - 0.5; let vy = (f32(p.y) / n.y - 0.46) * 1.25; let vg = 1.0 - 0.75 * clamp(vx * vx * 1.5 + vy * vy * 1.5 - 0.06, 0.0, 1.0);
  if (c.x > 88.0 && c.y > c.z * 1.42 && c.x > c.z * 1.75 && c.x > c.y * 1.02) { let k = 0.35 + 0.9 * l; return vec3f(262.0 * k * vg + 18.0, 192.0 * k * vg + 6.0, 48.0 * k * vg); }
  var v = select(1.0 - 1.45 * (1.0 - l) * (1.0 - l) * 1.1, 2.6 * l * l, l < 0.5); v = clamp(v * 1.04 - 0.02, 0.0, 1.0) * vg; let r = hash(u32(p.x >> 1u) + u32(p.y) * 1024u + u32(P[0].x) * 2654435u); let q = clamp(243.0 * v + 6.0 + (f32(r % 13u) - 6.0) * 0.9, 0.0, 250.0); return vec3f(q + 3.0, q, q * 0.965); }`),
  inks: EFFECT(/* wgsl */`fn cls(p: vec2i) -> u32 { let c = px(p); let l = lum(c); if (c.x > 80.0 && c.x > c.y * 1.9 && c.x > c.z * 1.7) { return select(1u, 4u, c.x < 118.0); } if (c.x > 130.0 && c.y > c.z * 1.7 && c.x > c.z * 1.9) { return 2u; } if (l < 70.0) { return 0u; } if (l < 122.0) { return select(3u, 0u, (p.x + p.y) % 12 < 6); } return 3u; }
fn ink(p: vec2i) -> vec3f { return P[1u + cls(clamp(p, vec2i(0), vec2i(textureDimensions(C)) - 1))].rgb; }
fn look(p: vec2i) -> vec3f { return floor((ink(p) * 4.0 + ink(p - vec2i(1, 0)) + ink(p - vec2i(0, 1)) + ink(p + vec2i(1, 0)) + ink(p + vec2i(0, 1))) / 8.0); }`),
  vase: EFFECT(/* wgsl */`fn look(p: vec2i) -> vec3f { let q = edge(p, 2, 62.0, 1.0); let e = select(q * 2.0, 255.0, q > 127.0); let f = 255.0 - floor(e * 220.0 / 256.0); let v = floor(textureLoad(R, vec2i(i32(lum(px(p))), 0), 0).rgb * 255.0 + 0.5) * f + vec3f(22.0, 13.0, 10.0) * (255.0 - f); return floor(v * floor(textureLoad(X, p, 0).rgb * 255.0 + 0.5) / 32768.0); }`),
};
// ---- labels go on top, then the picture is packed for the video (NV12, the colours ffmpeg would have made) or as plain pixels
export const PACK = /* wgsl */`
override NV12: u32 = 1u;
@group(0) @binding(0) var C: texture_2d<f32>;
@group(0) @binding(1) var V: texture_2d<f32>;
@group(0) @binding(2) var<storage, read_write> B: array<u32>;
fn px(x: u32, y: u32) -> vec3f { let p = vec2u(x, y); let o = textureLoad(V, p, 0); return clamp(floor((o.rgb + textureLoad(C, p, 0).rgb * (1.0 - o.a)) * 255.0 + 0.5) / 255.0, vec3f(0.0), vec3f(1.0)); }
fn luma(c: vec3f) -> f32 { return (16.0 + dot(c, vec3f(65.481, 128.553, 24.966))) / 255.0; }
@compute @workgroup_size(8, 8) fn pack(@builtin(global_invocation_id) g: vec3u) {
  let n = textureDimensions(C); 
  if (NV12 == 1u) {
    let x = g.x * 4u; let y = g.y * 2u; if (x >= n.x || y >= n.y) { return; } var uv = vec4f(0.0); 
    for (var r = 0u; r < 2u; r++) { let a = px(x, y + r); let b = px(x + 1u, y + r); let c = px(x + 2u, y + r); let d = px(x + 3u, y + r); B[((y + r) * n.x + x) / 4u] = pack4x8unorm(vec4f(luma(a), luma(b), luma(c), luma(d)));
      let p = (a + b) * 0.25; let q = (c + d) * 0.25; let ku = vec3f(-37.797, -74.203, 112.0); let kv = vec3f(112.0, -93.786, -18.214); uv += vec4f(dot(p, ku), dot(p, kv), dot(q, ku), dot(q, kv)); }
    B[(n.x * n.y + g.y * n.x + x) / 4u] = pack4x8unorm((uv + 128.0) / 255.0);
  } else { if (g.x >= n.x || g.y >= n.y) { return; } B[g.y * n.x + g.x] = pack4x8unorm(vec4f(px(g.x, g.y), 1.0)); }
}
`;
