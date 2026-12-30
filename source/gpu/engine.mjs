// Runs gpu/shaders.mjs on the graphics card through WebGPU (npm package "webgpu": Direct3D 12 on Windows, Vulkan on Linux). No window, no browser.
// open() gives { F, finish }. F has the same functions as core/rast.cpp, so core/gfx.mjs can use it as its renderer. finish() adds the style's effect and the labels and brings the picture back.
import { create, globals } from 'webgpu'; import * as SH from './shaders.mjs';
Object.assign(globalThis, globals); const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
async function pick() {   // the Nvidia card if there is one, else whatever is fastest
  const base = process.platform === 'win32' ? ['backend=d3d12'] : []; let a = null, gpu = null; const get = async o => { try { const g = create([...base, ...o]), q = await g.requestAdapter({ powerPreference: 'high-performance' }); return q && [g, q]; } catch (e) { return null; } };
  for (const o of [[], ['adapter=NVIDIA']]) { const r = await get(o); if (!r) continue; const nv = /nvidia/i.test(r[1].info.vendor + r[1].info.device + r[1].info.description); if (!a || nv) [gpu, a] = r; if (nv) break; }
  if (!a) throw new Error('no graphics card that this can use'); return [gpu, a];
}
export async function open({ W = 1080, H = 1920, SM = 1024, flight = 8 } = {}) {
  const [gpu, ad] = await pick(), lim = ad.limits, dev = await ad.requestDevice({ requiredLimits: { maxBufferSize: lim.maxBufferSize, maxStorageBufferBindingSize: lim.maxStorageBufferBindingSize } }); let bad = null;
  dev.addEventListener('uncapturederror', e => { bad ||= e.error.message; }); dev.lost.then(i => { if (i.reason !== 'destroyed') bad ||= 'the graphics card stopped: ' + i.message; });
  const TU = GPUTextureUsage, BU = GPUBufferUsage, RT = TU.RENDER_ATTACHMENT | TU.TEXTURE_BINDING, ST = TU.STORAGE_BINDING | TU.TEXTURE_BINDING, V = GPUShaderStage.VERTEX, FR = GPUShaderStage.FRAGMENT, q = dev.queue;
  const tx = (w, h, format, usage, sampleCount = 1) => dev.createTexture({ size: [w, h], format, usage, sampleCount }).createView(), QW = W >> 2, QH = H >> 2, HW = W >> 1, HH = H >> 1, F16 = 'rgba16float', U8 = 'rgba8unorm', D32 = 'depth32float';
  const ga = tx(W, H, U8, RT, 4), gb = tx(W, H, U8, RT, 4), gd = tx(W, H, D32, RT, 4), ts = tx(SM, SM, D32, RT), h0 = tx(W, H, F16, RT), zz = tx(W, H, 'r32float', RT), ms = tx(W, H, F16, TU.RENDER_ATTACHMENT, 4), h1 = tx(W, H, F16, RT);
  const [q0, q1, q2, q3] = [0, 1, 2, 3].map(() => tx(QW, QH, F16, ST)), [a0, a1] = [0, 1].map(() => tx(HW, HH, F16, ST)), c0 = tx(W, H, U8, ST), blank = tx(W, H, U8, ST); const c1T = dev.createTexture({ size: [W, H], format: U8, usage: ST | TU.COPY_DST }), c1 = c1T.createView(), ovT = dev.createTexture({ size: [W, H], format: U8, usage: TU.TEXTURE_BINDING | TU.COPY_DST }), ov = ovT.createView();
  const mod = Object.fromEntries(Object.entries({ GEO: SH.GEO, LIGHT: SH.LIGHT, COPY: SH.COPY, MIP: SH.MIP, DOWN: SH.DOWN, BLUR: SH.BLUR, AO: SH.AO, GRADE: SH.GRADE, PACK: SH.PACK }).map(([k, code]) => [k, dev.createShaderModule({ code })]));
  const ro = { buffer: { type: 'read-only-storage' } }, b0 = dev.createBindGroupLayout({ entries: [{ binding: 0, visibility: V | FR, buffer: { type: 'uniform' } }, ...[1, 2, 3].map(binding => ({ binding, visibility: V, ...ro }))] }), b1 = dev.createBindGroupLayout({ entries: [{ binding: 0, visibility: V | FR, texture: {} }, { binding: 1, visibility: FR, sampler: {} }] });
  const L0 = dev.createPipelineLayout({ bindGroupLayouts: [b0] }), L1 = dev.createPipelineLayout({ bindGroupLayouts: [b0, b1] }), over = { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' }, m4 = { multisample: { count: 4 } };
  const comp = (m, entryPoint, constants) => dev.createComputePipelineAsync({ layout: 'auto', compute: { module: mod[m], entryPoint, constants } });
  const [pSh, pSolid, pSee, pLight, pCopy, pMip, pDown, pAO, pGrade, pPackV, pPackP, bDh, bDv, bDn, bBh, bBv, bAh, bAv] = await Promise.all([
    dev.createRenderPipelineAsync({ layout: L0, vertex: { module: mod.GEO, entryPoint: 'vshadow' }, depthStencil: { format: D32, depthWriteEnabled: true, depthCompare: 'less' } }),
    dev.createRenderPipelineAsync({ layout: L1, vertex: { module: mod.GEO, entryPoint: 'vmain', constants: { SEE: 0 } }, fragment: { module: mod.GEO, entryPoint: 'fsolid', targets: [{ format: U8 }, { format: U8 }] }, depthStencil: { format: D32, depthWriteEnabled: true, depthCompare: 'greater-equal' }, ...m4 }),
    dev.createRenderPipelineAsync({ layout: L1, vertex: { module: mod.GEO, entryPoint: 'vmain', constants: { SEE: 1 } }, fragment: { module: mod.GEO, entryPoint: 'fsee', targets: [{ format: F16, blend: { color: over, alpha: over } }] }, depthStencil: { format: D32, depthWriteEnabled: false, depthCompare: 'greater' }, ...m4 }),
    dev.createRenderPipelineAsync({ layout: 'auto', vertex: { module: mod.LIGHT, entryPoint: 'vfull' }, fragment: { module: mod.LIGHT, entryPoint: 'flight', targets: [{ format: F16 }, { format: 'r32float' }] } }),
    dev.createRenderPipelineAsync({ layout: 'auto', vertex: { module: mod.COPY, entryPoint: 'vfull' }, fragment: { module: mod.COPY, entryPoint: 'fcopy', targets: [{ format: F16 }] }, depthStencil: { format: D32, depthWriteEnabled: false, depthCompare: 'always' }, ...m4 }),
    comp('MIP', 'mip'), comp('DOWN', 'down'), comp('AO', 'ao'), comp('GRADE', 'grade'), comp('PACK', 'pack', { NV12: 1 }), comp('PACK', 'pack', { NV12: 0 }),
    comp('BLUR', 'blur', { R: 0 }), comp('BLUR', 'blur', { R: 0, DX: 0, DY: 1 }), comp('BLUR', 'blur', { R: 0, DX: 0, DY: 1, NORM: 1 }), comp('BLUR', 'blur', { R: 9 }), comp('BLUR', 'blur', { R: 9, DX: 0, DY: 1 }), comp('BLUR', 'blur', { R: 2 }), comp('BLUR', 'blur', { R: 2, DX: 0, DY: 1 })]);
  const buf = (size, usage) => dev.createBuffer({ size, usage }), smp = dev.createSampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'nearest' }), u = new Float32Array(96), ub = buf(384, BU.UNIFORM | BU.COPY_DST);
  const group = (p, ...r) => dev.createBindGroup({ layout: p.getBindGroupLayout(0), entries: r.map(([binding, x]) => ({ binding, resource: x.size !== undefined && x.mapState !== undefined ? { buffer: x } : x })) }), U = [0, { buffer: ub }];
  const gLight = group(pLight, U, [1, ga], [2, gb], [3, gd], [4, ts]), gCopy = group(pCopy, [0, h0]), down = [h0, h1].map(h => group(pDown, U, [1, h], [2, zz], [3, q0], [4, q1])), grade = [h0, h1].map(h => group(pGrade, U, [1, h], [2, zz], [3, q0], [4, q1], [5, a0], [6, smp], [7, c0])), gAO = group(pAO, U, [1, zz], [2, a0]);
  const bl = (p, a, b, dof) => [p, dof ? group(p, U, [1, a], [2, b]) : group(p, [1, a], [2, b])];   // a fixed radius doesn't read the settings
  const seqD = [bl(bDh, q0, q2, 1), bl(bDv, q2, q0, 1), bl(bDh, q0, q2, 1), bl(bDn, q2, q0, 1)], seqB = [bl(bBh, q1, q3, 1), bl(bBv, q3, q1, 1), bl(bBh, q1, q3, 1), bl(bBv, q3, q1, 1)], seqA = [bl(bAh, a0, a1, 1), bl(bAv, a1, a0, 1)];
  const white = dev.createTexture({ size: [1, 1], format: U8, usage: TU.TEXTURE_BINDING | TU.COPY_DST }); q.writeTexture({ texture: white }, new Uint8Array(4).fill(255), { bytesPerRow: 4 }, [1, 1]); const tGroup = t => dev.createBindGroup({ layout: b1, entries: [{ binding: 0, resource: t.createView() }, { binding: 1, resource: smp }] }), gWhite = tGroup(white);
  // ---- shapes and pictures
  let gBuf = buf(1 << 23, BU.STORAGE | BU.COPY_DST | BU.COPY_SRC), gCap = 1 << 23, dBuf = buf(104 * 4096, BU.STORAGE | BU.COPY_DST), dCap = 4096, lBuf = buf(1 << 21, BU.STORAGE | BU.COPY_DST), list = new Uint32Array(1 << 19), g0 = null; const G = [], T = []; let nT = 0;
  const setG = () => { g0 = dev.createBindGroup({ layout: b0, entries: [ub, gBuf, dBuf, lBuf].map((buffer, binding) => ({ binding, resource: { buffer } })) }); }; setG();
  function geom(p, n, uv, c, nt) {
    const f = new Float32Array(nt * 26), w = new Uint32Array(f.buffer), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < nt * 9; i++) { const k = i % 3; if (p[i] < lo[k]) lo[k] = p[i]; if (p[i] > hi[k]) hi[k] = p[i]; } const m = lo.map((x, k) => nt ? (x + hi[k]) / 2 : 0); let r = 0;
    for (let i = 0; i < nt * 9; i += 3) { const a = p[i] - m[0], b = p[i + 1] - m[1], d = p[i + 2] - m[2]; r = Math.max(r, a * a + b * b + d * d); }
    for (let i = 0, o = 0; i < nt; i++, o += 26) { for (let k = 0; k < 9; k++) { f[o + k] = p[i * 9 + k]; if (n) f[o + 9 + k] = n[i * 9 + k]; } if (uv) for (let k = 0; k < 6; k++) f[o + 18 + k] = uv[i * 6 + k]; w[o + 24] = c ? c[i * 3] | c[i * 3 + 1] << 8 | c[i * 3 + 2] << 16 : 0xffffff; w[o + 25] = (n ? 1 : 0) | (uv ? 2 : 0); }
    const at = G.length ? G[G.length - 1].at + G[G.length - 1].nt : 0, end = (at + nt) * 104;
    if (end > gCap) { let cap = gCap; while (cap < end) cap *= 2; const b = buf(cap, BU.STORAGE | BU.COPY_DST | BU.COPY_SRC), e = dev.createCommandEncoder(); e.copyBufferToBuffer(gBuf, 0, b, 0, gCap); q.submit([e.finish()]); gBuf = b; gCap = cap; setG(); }
    if (nt) q.writeBuffer(gBuf, at * 104, f); G.push({ at, nt, m, r: Math.sqrt(r), uv: !!uv }); return G.length - 1;
  }
  function tex(px, w, h, id) {
    if (id < 0) { id = nT++; let lv = 1, a = w, b = h; while (lv < 12 && (a > 1 || b > 1)) { a = Math.max(1, a >> 1); b = Math.max(1, b >> 1); lv++; } const t = dev.createTexture({ size: [w, h], format: U8, mipLevelCount: lv, usage: ST | TU.COPY_DST }), vw = Array.from({ length: lv }, (_, i) => t.createView({ baseMipLevel: i, mipLevelCount: 1 })); T[id] = { t, w, h, g: tGroup(t), up: vw.slice(1).map((o, i) => [group(pMip, [0, vw[i]], [1, o]), Math.max(1, w >> i + 1), Math.max(1, h >> i + 1)]) }; }
    const t = T[id]; q.writeTexture({ texture: t.t }, px, { bytesPerRow: t.w * 4 }, [t.w, t.h]); const e = dev.createCommandEncoder(), c = e.beginComputePass(); c.setPipeline(pMip); for (const [g, a, b] of t.up) { c.setBindGroup(0, g); c.dispatchWorkgroups(a + 7 >> 3, b + 7 >> 3); } c.end(); q.submit([e.finish()]); return id;
  }
  function reset(g, t) { if (G.length > g) G.length = g; for (let i = t; i < nT; i++) T[i].t.destroy(); if (nT > t) nT = T.length = t; }
  let enc = null, tris = 0;
  function frame(fr, dr, nd) {
    u.set(fr); const Ld = [-fr[13], -fr[14], -fr[15]]; let Lr = cross(Math.abs(Ld[1]) > .95 ? [0, 0, 1] : [0, 1, 0], Ld); const k = 1 / Math.hypot(...Lr); Lr = Lr.map(x => x * k); const Lu = cross(Ld, Lr); u.set(Lr, 64); u.set(Lu, 67); u.set(Ld, 70); const tan = fr[12], asp = W / H; u[73] = H * .5 / tan; u[74] = W; u[75] = H; u[76] = SM; u[77] = Math.max(1, Math.floor(fr[51] + .5));
    const sx = 1 / Math.sqrt(1 + tan * tan * asp * asp), sy = 1 / Math.sqrt(1 + tan * tan), sh = fr[47] > 0, sr = fr[46], shadow = [], solid = [], see = []; let need = 0;
    for (let i = 0; i < nd; i++) {
      const o = i * 26, M = o + 8, g = G[dr[o]], f = dr[o + 1], m = g.m, c0 = dr[M] * m[0] + dr[M + 3] * m[1] + dr[M + 6] * m[2] + dr[M + 9], c1 = dr[M + 1] * m[0] + dr[M + 4] * m[1] + dr[M + 7] * m[2] + dr[M + 10], c2 = dr[M + 2] * m[0] + dr[M + 5] * m[1] + dr[M + 8] * m[2] + dr[M + 11];
      const br = g.r * Math.sqrt(Math.max(dr[M] ** 2 + dr[M + 1] ** 2 + dr[M + 2] ** 2, dr[M + 3] ** 2 + dr[M + 4] ** 2 + dr[M + 5] ** 2, dr[M + 6] ** 2 + dr[M + 7] ** 2 + dr[M + 8] ** 2)), a = c0 - fr[0], b = c1 - fr[1], d = c2 - fr[2], x = Math.abs(a * fr[3] + b * fr[4] + d * fr[5]), y = Math.abs(a * fr[6] + b * fr[7] + d * fr[8]), z = a * fr[9] + b * fr[10] + d * fr[11], blend = f & 48;
      if (z > -br + .02 && x * sx - z * sx * tan * asp < br && y * sy - z * sy * tan < br) { (blend ? see : solid).push(i); need += g.nt; }
      if (sh && f & 1 && !blend) { const p = c0 - fr[43], r = c1 - fr[44], s = c2 - fr[45]; if (Math.abs(p * Lr[0] + r * Lr[1] + s * Lr[2]) < sr + br && Math.abs(p * Lu[0] + r * Lu[1] + s * Lu[2]) < sr + br) { shadow.push(i); need += g.nt; } }
    }
    if (need * 2 > list.length) { let n = list.length; while (n < need * 2) n *= 2; list = new Uint32Array(n); lBuf = buf(n * 4, BU.STORAGE | BU.COPY_DST); setG(); } if (nd > dCap) { while (dCap < nd) dCap *= 2; dBuf = buf(104 * dCap, BU.STORAGE | BU.COPY_DST); setG(); }
    let p = 0; const runs = A => { const R = []; let c = null; for (const i of A) { const g = G[dr[i * 26]], t = g.uv ? dr[i * 26 + 2] : -1; if (!c || c.t !== t) R.push(c = { t, a: p / 2, n: 0 }); for (let j = 0; j < g.nt; j++) { list[p++] = i; list[p++] = g.at + j; } c.n += g.nt; } return R; };
    const rs = runs(shadow).reduce((s, r) => s + r.n, 0), ra = runs(solid), rb = runs(see); tris = p / 2 - rs;
    q.writeBuffer(ub, 0, u); if (nd) q.writeBuffer(dBuf, 0, dr.buffer, dr.byteOffset, nd * 104); if (p) q.writeBuffer(lBuf, 0, list.buffer, 0, p * 4); enc = dev.createCommandEncoder(); const clear = [0, 0, 0, 0], off = { loadOp: 'clear', storeOp: 'store', clearValue: clear };
    const draw = (s, R) => { for (const r of R) if (r.n) { s.setBindGroup(1, r.t >= 0 ? T[r.t].g : gWhite); s.draw(r.n * 3, 1, r.a * 3); } };
    let s = enc.beginRenderPass({ colorAttachments: [], depthStencilAttachment: { view: ts, depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' } }); if (rs) { s.setPipeline(pSh); s.setBindGroup(0, g0); s.draw(rs * 3); } s.end();
    s = enc.beginRenderPass({ colorAttachments: [{ view: ga, ...off }, { view: gb, ...off }], depthStencilAttachment: { view: gd, depthClearValue: 0, depthLoadOp: 'clear', depthStoreOp: 'store' } }); s.setPipeline(pSolid); s.setBindGroup(0, g0); draw(s, ra); s.end();
    s = enc.beginRenderPass({ colorAttachments: [{ view: h0, ...off }, { view: zz, ...off }] }); s.setPipeline(pLight); s.setBindGroup(0, gLight); s.draw(3); s.end(); const w = rb.length ? 1 : 0;
    if (w) { s = enc.beginRenderPass({ colorAttachments: [{ view: ms, resolveTarget: h1, loadOp: 'clear', storeOp: 'discard', clearValue: clear }], depthStencilAttachment: { view: gd, depthReadOnly: true } }); s.setPipeline(pCopy); s.setBindGroup(0, gCopy); s.draw(3); s.setPipeline(pSee); s.setBindGroup(0, g0); draw(s, rb); s.end(); }
    s = enc.beginComputePass(); const go = (pl, g, a, b) => { s.setPipeline(pl); s.setBindGroup(0, g); s.dispatchWorkgroups(a + 7 >> 3, b + 7 >> 3); }, dof = fr[51] > 0, blm = fr[52] > 0;
    if (dof || blm) { go(pDown, down[w], QW, QH); if (dof) for (const [a, b] of seqD) go(a, b, QW, QH); if (blm) for (const [a, b] of seqB) go(a, b, QW, QH); if (fr[48] > 0) { go(pAO, gAO, HW, HH); for (const [a, b] of seqA) go(a, b, HW, HH); } } go(pGrade, grade[w], W, H); s.end();
  }
  // ---- the style's effect, the labels, and back to the computer
  const NVB = W * H * 1.5, PXB = W * H * 4, out = buf(PXB, BU.STORAGE | BU.COPY_SRC), packs = [pPackV, pPackP].map(p => [c0, c1, blank].map(c => group(p, [0, c], [1, ov], [2, { buffer: out }]))), free = Array.from({ length: flight }, () => buf(PXB, BU.COPY_DST | BU.MAP_READ)), wait = [];
  const fx = new Map(), pBuf = buf(192, BU.UNIFORM | BU.COPY_DST), pic = (d, w, h, ch) => { const t = dev.createTexture({ size: [w, h], format: U8, usage: TU.TEXTURE_BINDING | TU.COPY_DST }), x = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) for (let k = 0; k < 3; k++) x[i * 4 + k] = d[ch === 1 ? i : i * 3 + k]; q.writeTexture({ texture: t }, x, { bytesPerRow: w * 4 }, [w, h]); return t.createView(); };
  async function effect(e) {   // { kind, pattern: [data, channels], ramp: 256 x 3, inks: 5 x 3 }: made once per reel
    const pl = await dev.createComputePipelineAsync({ layout: 'auto', compute: { module: dev.createShaderModule({ code: SH.EFFECTS[e.kind] }), entryPoint: 'effect' } }), r = []; const uses = SH.EFFECTS[e.kind].split('fn look')[1] + SH.EFFECTS[e.kind].split('fn hash')[1].split('@compute')[0]; if (/P\[/.test(uses)) r.push([0, { buffer: pBuf }]); r.push([1, c0], [2, c1]); if (e.pattern) r.push([3, pic(e.pattern[0], W, H, e.pattern[1])]); if (e.ramp) r.push([4, pic(e.ramp, 256, 1, 3)]);
    const P = new Float32Array(48); (e.inks || []).forEach((c, i) => P.set(c, 4 + i * 4)); return { P, pl, g: group(pl, ...r) };
  }
  let lastSrc = 2; async function finish({ labels, fx, grain = 0, rgba, after, more }) {   // more: other labels on the picture that was finished just before
    if (more) { q.writeTexture({ texture: ovT }, labels, { bytesPerRow: W * 4 }, [W, H]); return fetch(dev.createCommandEncoder(), lastSrc, rgba ? 1 : 0); }
    //   // after(pixels): an effect this can't do itself. The picture goes through the processor and back
    const had = !!enc; let e = enc || dev.createCommandEncoder(); enc = null; let src = had ? 0 : 2;
    if (after && had) { q.writeTexture({ texture: ovT }, new Uint8Array(PXB), { bytesPerRow: W * 4 }, [W, H]); const px = await fetch(e, 0, 1); after(px); q.writeTexture({ texture: c1T }, px, { bytesPerRow: W * 4 }, [W, H]); e = dev.createCommandEncoder(); src = 1; }
    if (fx && had) { fx.P[0] = grain; q.writeBuffer(pBuf, 0, fx.P); const s = e.beginComputePass(); s.setPipeline(fx.pl); s.setBindGroup(0, fx.g); s.dispatchWorkgroups(W + 7 >> 3, H + 7 >> 3); s.end(); src = 1; }
    q.writeTexture({ texture: ovT }, labels || new Uint8Array(PXB), { bytesPerRow: W * 4 }, [W, H]); lastSrc = src; return fetch(e, src, rgba ? 1 : 0);
  }
  async function fetch(e, src, rgba) {
    const s = e.beginComputePass(); s.setPipeline(rgba ? pPackP : pPackV); s.setBindGroup(0, packs[rgba][src]); if (rgba) s.dispatchWorkgroups(W + 7 >> 3, H + 7 >> 3); else s.dispatchWorkgroups((W >> 2) + 7 >> 3, (H >> 1) + 7 >> 3); s.end(); const n = rgba ? PXB : NVB;
    if (!free.length) await new Promise(r => wait.push(r)); const b = free.pop(); e.copyBufferToBuffer(out, 0, b, 0, n); q.submit([e.finish()]); await b.mapAsync(GPUMapMode.READ, 0, n); const o = Buffer.from(new Uint8Array(b.getMappedRange(0, n)).slice()); b.unmap(); free.push(b); if (wait.length) wait.shift()(); if (bad) throw new Error('graphics card: ' + bad); return o;
  }
  return { name: [ad.info.description || ad.info.device, ad.info.vendor].filter(Boolean).join(' '), F: { kind: 'gpu', init: () => 0, geom, tex, frame, reset, ntri: () => tris }, effect, finish, close: () => { dev.destroy(); void gpu; } };
}
