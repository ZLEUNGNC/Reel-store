// Draws reels on the graphics card. Same scenes, labels and timings as core/render.mjs. How it all fits together: gpu/README.md
//   node gpu/draw.mjs video QQ27 out.mp4          the whole reel, without sound (core/make.py adds that)
//   node gpu/draw.mjs multi QQ27 '{"prime":"a.mp4","mirror":"b.mp4","font":"c.mp4"}'   the reel and its mirrored and other-font versions in one go. The scene is worked out once
//   node gpu/draw.mjs still QQ27 3.2,5.1 [dir]    full-size pictures
//   node gpu/draw.mjs sheet QQ27 [dir]            two pictures for every spoken line on one sheet, and the label check
//   node gpu/draw.mjs same QQ27[,QQ94] [n]        draws n moments with both renderers and says how far apart they are
//   node gpu/draw.mjs card                        which graphics card it found
import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath, pathToFileURL } from 'node:url'; import { createRequire } from 'node:module'; import { open } from './engine.mjs';
const [, , mode, ids, a3, a4] = process.argv; if (mode === 'multi') process.env.MULTI = '1'; const HERE = path.dirname(fileURLToPath(import.meta.url)), t00 = performance.now(), eng = await open({}); if (mode === 'card') { console.log(eng.name); eng.close(); process.exit(0); }
let both = null; if (mode === 'same') {   // the processor's renderer gets every shape and picture too, and draws the same frame
  const koffi = createRequire(import.meta.url)('koffi'), lib = koffi.load(path.join(HERE, '../core', process.platform === 'win32' ? 'rast.dll' : 'rast.so')), N = { init: lib.func('int rast_init(int,int,int)'), geom: lib.func('int rast_geom(void*,void*,void*,void*,int)'), tex: lib.func('int rast_tex(void*,int,int,int)'), frame: lib.func('void rast_frame(void*,void*,int,void*)'), reset: lib.func('void rast_reset(int,int)') }, g = eng.F;
  both = { kind: 'both', init: N.init, geom: (...a) => { g.geom(...a); return N.geom(...a); }, tex: (...a) => { g.tex(...a); return N.tex(...a); }, frame: (f, d, n, o) => { g.frame(f, d, n); N.frame(f, d, n, o); }, reset: (a, b) => { g.reset(a, b); N.reset(a, b); }, ntri: g.ntri };
}
globalThis.REEL_GPU = both || eng.F;
const { Show, scripts, timing, K, X, ROOT, W, H, FPS } = await import('../core/player.mjs'), { createCanvas, ImageData } = await import('@napi-rs/canvas'), FILTER = await import('../core/filters.mjs'), SC = scripts(), defs = {};
const load = async id => { const k = id[0]; defs[k] ||= (await import(pathToFileURL(path.join(ROOT, 'reels', 'def_' + k + '.mjs')).href)).default; if (!defs[k][id]) throw new Error('no definition for ' + id); X.reset(0, 0); K.resetCaches(); const s = new Show(id, defs[k][id], SC[id], timing(id)); s.post = s.def.post; if (s.post && !both) s.def = { ...s.def, post: undefined }; if (s.fx.some(f => f.n === 'bw')) throw new Error('this reel has a black and white moment that only core/render.mjs can draw'); return s; };
// which effect a reel uses, with its pattern taken from the processor's version so that dots, grain and clay are the same ones
async function effectOf(s) {
  const f = s.post; if (!f) return {}; const big = () => f(new Uint8Array(W * H * 4), 0, s), T = FILTER.tables, src = f.toString(), probe = c => { const p = new Uint8Array(64); for (let i = 0; i < 64; i++) p[i] = [...c, 255][i % 4]; f(p, 0, { W_: 4 }); return [...p.slice(0, 3)]; };
  if (f === FILTER.comic) { big(); return { fx: await eng.effect({ kind: 'comic', pattern: [T().dots, 1] }) }; } if (f === FILTER.hacker) { big(); return { fx: await eng.effect({ kind: 'hacker', pattern: [T().code, 1] }) }; } if (f === FILTER.paper) { big(); return { fx: await eng.effect({ kind: 'paper', pattern: [T().grain, 1] }) }; } if (f === FILTER.noir) return { fx: await eng.effect({ kind: 'noir' }), grain: t => Math.floor(t * 12) };
  if (src === FILTER.vase(() => null).toString()) { big(); return { fx: await eng.effect({ kind: 'vase', pattern: [T().clay.m, 3], ramp: T().vase }) }; } if (f === FILTER.swiss || /r > 80 && r > g \* 1\.9 && r > bl \* 1\.7 \? \(r < 118 \? 4 : 1\) : r > 130 && g > bl \* 1\.7 && r > bl \* 1\.9 \? 2 : l < 70 \? 0 : l < 122/.test(src)) return { fx: await eng.effect({ kind: 'inks', inks: [[0, 0, 0], [200, 20, 20], [220, 200, 30], [255, 255, 255], [100, 20, 20]].map(probe) }) };
  return { own: f };
}
const ov = createCanvas(W, H), og = ov.getContext('2d'), wipe = () => { og.setTransform(1, 0, 0, 1, 0, 0); og.globalAlpha = 1; og.clearRect(0, 0, W, H); };
const TM = { scene: 0, labels: 0, hand: 0, wait: 0, pipe: 0 }, now = () => performance.now();   // where the time goes (TIMES=1)
const shoot = (s, E, t, rgba) => { const a = now(); wipe(); s.frame(t, null, og); const b = now(), labels = ov.data(), c = now(); TM.scene += b - a; TM.labels += c - b; const p = eng.finish({ labels, fx: E.fx, grain: E.grain ? E.grain(t) : 0, rgba, after: E.own && (px => E.own(px, t, s)) }); TM.hand += now() - c; return p; };
const canvas = px => { const c = createCanvas(W, H); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px.buffer, px.byteOffset, px.length), W, H), 0, 0); return c; };
// the settings a reel is saved with. kit/teaser.py encoder() has the same ones: keep them alike, or previews can't be joined on without saving the whole reel again
const save = (dur, out) => {
  const soft = process.env.SAVE === 'cpu' || process.platform !== 'win32' && process.env.SAVE !== 'gpu', CAP = Math.min(60000, Math.floor(88e6 * 8 / dur / 1000 - 270));   // stays under GitHub's 100 MB in one go. Film grain (Noir) used to go over, and saving it again took 4 minutes
  const enc = soft ? ['-c:v', 'libx264', '-preset', process.env.PRESET || 'medium', '-crf', '18', '-pix_fmt', 'yuv420p'] : ['-c:v', 'h264_nvenc', '-preset', process.env.PRESET || 'p6', '-tune', 'hq', '-rc', 'vbr', '-cq', process.env.CQ || '23', '-b:v', '0', '-maxrate', `${CAP}k`, '-bufsize', `${CAP * 2}k`, '-spatial-aq', '1', '-temporal-aq', '1', '-rc-lookahead', '20', '-bf', '3', '-profile:v', 'high', '-pix_fmt', 'yuv420p'];
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'nv12', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-an', ...(process.env.SAVE === 'null' ? ['-f', 'null'] : enc), out], { stdio: ['pipe', 'inherit', 'inherit'] }), o = { ff, end: new Promise(r => ff.on('close', r)), dead: false }; ff.stdin.on('error', () => { o.dead = true; });
  o.put = async p => { const q0 = now(), b = await p, q1 = now(); TM.wait += q1 - q0; if (process.env.SAVE === 'none') return; if (o.dead) throw new Error('ffmpeg stopped'); if (!ff.stdin.write(b)) await new Promise(r => { ff.stdin.once('drain', r); ff.once('close', r); }); TM.pipe += now() - q1; };
  o.close = async () => { ff.stdin.end(); if (await o.end && process.env.SAVE !== 'none') throw new Error('ffmpeg could not save the video'); }; return o;
};
if (mode === 'multi') {
  const s = await load(ids), E = await effectOf(s), out = JSON.parse(a3), n = Math.round(s.dur * FPS), stop = Math.min(n, +process.env.FRAMES || n), from = +process.env.FROM || 0, { FONT, again, flipped } = X;
  const pics = a4 && a4.split(','), N_ = pics ? pics.length : stop;   // with times (3.2,5.1) after the list: full-size pictures in the folders named there instead of videos, to compare
  // a scene file that reads process.env.VARY while it writes labels gets 'mirror' there. If its 3D scene depends on it too, that reel is drawn on its own (kit/vary.py own_mirror)
  // each version has its own copy of what the labels remember (sizes, line breaks), and shares everything else with the scene
  const V = Object.keys(out).map(k => ({ k, s: k === 'prime' ? s : Object.create(s), save: pics ? null : save(s.dur, out[k]), line: Promise.resolve() })), order = ['prime', 'font', 'mirror']; V.sort((a, b) => order.indexOf(a.k) - order.indexOf(b.k));
  if (V.some(v => !order.includes(v.k))) throw new Error('multi: prime, mirror or font');
  const write = (v, t) => { const cam = s.camL; wipe(); if (v.k === 'font') FONT.on = true; if (v.k === 'mirror' && cam) { s.camL = flipped(cam); X.MIR.on = true; process.env.VARY = 'mirror'; } try { s.words && s.words(v.s, og); } finally { FONT.on = false; X.MIR.on = false; s.camL = cam; delete process.env.VARY; } return ov.data(); };
  const t0 = performance.now(), wait = []; let same = 0;
  for (let i = pics ? 0 : from; i < N_; i++) {
    const t = pics ? +pics[i] : (i + .5) / FPS, a = now(), P = []; s.words = null; s.frame(t, null, null); TM.scene += now() - a; const grain = E.grain ? E.grain(t) : 0, ready = () => ({ rgba: !!pics, fx: E.fx, grain, after: E.own && (px => E.own(px, t, s)) });
    // the versions with their own label memory go first, so that they never pick up the prime's
    const L = new Map(); for (const v of [...V].reverse()) { const b = now(); L.set(v, write(v, t)); TM.labels += now() - b; }
    let fresh = false; const c = now();   // fresh: the card has finished the unmirrored picture with the usual words
    for (const v of V) {
      let p; if (v.k === 'prime') { p = eng.finish({ labels: L.get(v), ...ready() }); fresh = true; }
      else if (v.k === 'font') { if (s.def.flat || !again({ font: true })) { same++; p = eng.finish(fresh ? { labels: L.get(v), more: true, rgba: !!pics } : { labels: L.get(v), ...ready() }); } else p = eng.finish({ labels: L.get(v), ...ready() }); }
      else { if (!s.def.flat) again({ mirror: true }); p = eng.finish({ labels: L.get(v), ...ready() }); }
      if (E.own) await p; if (pics) { fs.mkdirSync(out[v.k], { recursive: true }); fs.writeFileSync(path.join(out[v.k], `${ids}_${pics[i]}.png`), canvas(await p).toBuffer('image/png')); continue; } P.push(v.line = Promise.all([v.line, p]).then(([, b]) => v.save.put(b)));
    }
    TM.hand += now() - c; wait.push(Promise.all(P)); if (wait.length >= 2) await wait.shift();
  }
  await Promise.all(wait); if (!pics) for (const v of V) await v.save.close(); const sec = (performance.now() - t0) / 1000, m = stop - from;
  console.log(JSON.stringify({ id: ids, card: eng.name, versions: V.map(v => v.k), frames: m, start: +((t0 - t00) / 1000).toFixed(1), s: +sec.toFixed(1), fps: Math.round(m * V.length / sec), sameScene: same, ms: Object.fromEntries(Object.entries(TM).map(([k, v]) => [k, +(v / m).toFixed(1)])) }));
} else if (mode === 'video') {
  const s = await load(ids), E = await effectOf(s), n = Math.round(s.dur * FPS), v = save(s.dur, a3), t0 = performance.now(), line = [], stop = process.env.FRAMES ? +process.env.FRAMES : n;
  for (let i = 0; i < Math.min(n, stop); i++) { line.push(shoot(s, E, (i + .5) / FPS)); if (line.length >= 3) await v.put(line.shift()); } while (line.length) await v.put(line.shift()); await v.close(); const sec = (performance.now() - t0) / 1000;
  console.log(JSON.stringify({ id: ids, card: eng.name, frames: Math.min(n, stop), start: +((t0 - t00) / 1000).toFixed(1), s: +sec.toFixed(1), fps: Math.round(Math.min(n, stop) / sec), own: !!E.own, ...(process.env.TIMES ? { ms: Object.fromEntries(Object.entries(TM).map(([k, v]) => [k, +(v / Math.min(n, stop)).toFixed(1)])) } : {}) }));
} else if (mode === 'still') { const s = await load(ids), E = await effectOf(s), dir = a4 || '/tmp/s'; fs.mkdirSync(dir, { recursive: true }); for (const t of a3.split(',')) { const c = canvas(await shoot(s, E, +t, true)); fs.writeFileSync(path.join(dir, `${ids}_${t}.${process.env.PNG ? 'png' : 'jpg'}`), process.env.PNG ? c.toBuffer('image/png') : c.toBuffer('image/jpeg', 90)); } }
else if (mode === 'sheet') {   // the same moments as reels/tools/lines.py
  const s = await load(ids), E = await effectOf(s), dir = a3 || '/tmp/s', U = s.u, n = U.length, ts = new Map([[.5, 'start'], [1.95, 'sign leaving']]); fs.mkdirSync(dir, { recursive: true }); const put = (t, l) => ts.set(+t.toFixed(2), l);
  U.forEach((u, i) => { const k = i + 1, d = u.e - u.s; if (k === 1) return; if (k < n) { put(u.s + .35 * d, k); put(u.e - .05, k + ' end'); } else { put(u.s + .5, k); put(u.s + .72 * d, k); } if (k === n - 1) put(u.s - .2, 'quip in'); });
  const { KEY } = await import('../core/gfx.mjs'), { watch, check } = await import('./labels.mjs'), take = watch(og); KEY.skip = true; const R = check(s, t => { wipe(); take(); s.frame(t, null, og); return take(); }); KEY.skip = false;
  const L = [...ts].sort((a, b) => a[0] - b[0]), w = 216, h = 384, c = 10, sh = createCanvas(w * c, (h + 18) * Math.ceil(L.length / c)), g = sh.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, sh.width, sh.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; const line = [];
  const done = async ([p, t, l, i]) => { const px = await p, x = i % c * w, y = Math.floor(i / c) * (h + 18); if (t > .4 && t < s.wt(n)) { let lo = 1e9, hi = 0, dif = 0; const m = (700 * W + 60) * 4; for (let q = 0; q < 1380; q += 12) for (let r = 0; r < W; r += 12) { const j = (q * W + r) * 4, v = Math.abs(px[j] - px[m]) + Math.abs(px[j + 1] - px[m + 1]) + Math.abs(px[j + 2] - px[m + 2]); if (v > 50) dif++; } if (dif < 115 * 90 * .012) R.push(`${t.toFixed(1)}s  the picture is empty, or nearly`); } g.drawImage(canvas(px), x, y + 18, w, h); g.fillStyle = '#000'; g.font = '11px InterB'; g.fillText(`${t}s  line ${l}`, x + 4, y + 13); };
  for (const [i, [t, l]] of L.entries()) { line.push([shoot(s, E, t, true), t, l, i]); if (line.length > 2) await done(line.shift()); } while (line.length) await done(line.shift()); fs.writeFileSync(path.join(dir, `sheet_${ids}.jpg`), sh.toBuffer('image/jpeg', 88));
  console.log(`${ids}  ${L.length} pictures, ${s.dur.toFixed(1)}s long, drawn on ${eng.name}`); console.log(R.length ? 'Things to look at:\n' + R.map(r => '  ' + r).join('\n') : 'The label check found nothing wrong.');
}
else if (mode === 'same') {
  const cpu = new Uint8Array(W * H * 4); fs.mkdirSync('/tmp/s', { recursive: true }); let worst = 0;
  for (const id of ids.split(',')) { const s = await load(id), E = await effectOf(s), n = +(a3 || 3); for (let i = 0; i < n; i++) { const t = +(1 + (s.dur - 8) * (i + .5) / n).toFixed(2); let q = performance.now(); wipe(); s.frame(t, cpu, og); const own = E.own ? cpu.slice() : null, px = await eng.finish({ fx: E.fx, grain: E.grain ? E.grain(t) : 0, rgba: true, after: own && (p => p.set(own)) }); q = performance.now() - q; let sum = 0, far = 0, off = 0; for (let j = 0; j < px.length; j += 4) { const d = Math.max(Math.abs(px[j] - cpu[j]), Math.abs(px[j + 1] - cpu[j + 1]), Math.abs(px[j + 2] - cpu[j + 2])); sum += d; if (d > 8) off++; if (d > 32) far++; } const m = sum / (W * H); worst = Math.max(worst, m);
      console.log(id, t + 's', 'average', m.toFixed(2), 'of 255, over 8:', (off / W / H * 100).toFixed(2) + '%, over 32:', (far / W / H * 100).toFixed(2) + '%', Math.round(q) + 'ms'); if (process.env.PICS) { const c = createCanvas(W * 3 / 3 | 0, H / 3 | 0), g = c.getContext('2d'); const df = Buffer.alloc(px.length); for (let j = 0; j < px.length; j += 4) { for (let k = 0; k < 3; k++) df[j + k] = Math.min(255, Math.abs(px[j + k] - cpu[j + k]) * 8); df[j + 3] = 255; } for (const [x, p] of [[0, Buffer.from(cpu)], [1, px], [2, df]]) { for (let j = 3; j < p.length; j += 4) p[j] = 255; g.drawImage(canvas(p), x * W / 3, 0, W / 3, H / 3); } fs.writeFileSync(`/tmp/s/same_${id}_${i}.jpg`, c.toBuffer('image/jpeg', 90)); } } }
  console.log(JSON.stringify({ card: eng.name, worst: +worst.toFixed(3) }));
}
eng.close(); process.exit(0);
