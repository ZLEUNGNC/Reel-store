// Which reels could go wrong when mirrored? Goes through each scene without drawing it (a few seconds a reel, no graphics card) and names only those worth a look, with the moment to look at.
//   node kit/flip.mjs QQ512,LR04          -> "LR04  LOOK  21.4s numbers run along a picture with things placed on it: 0 5 10 | ..."  or  "NB01  fine"
//   node kit/flip.mjs QQ512,LR04 out.json   the same as a file: { id: [{ t, why }] }     (kit/flip.py runs many at once and makes the pictures)
// Mirroring swaps the scene and the labels pinned to it, words stay readable. So it can only go wrong where words or numbers say which side something is on. That is what this looks for:
//   words    the script says left, right hand, clockwise and so on
//   scale    a picture (a graph, a clock, a target) has numbers or arrows running across it, and separate parts of the scene sit on top of it: the parts swap sides, the numbers on the picture don't
//   beside   the same with any two different words side by side on the picture: nothing known to be wrong, but not known to be safe
//   odd      a label lands somewhere else than the mirror of its place
//   line     a graph or a track made of joined pieces, which would run backwards
//   order    numbers on separate signs, or labels, count up from left to right, so they would count down
//   stuck    a label beside something in the scene keeps its place while the scene swaps
//   breaks   the labels stop with an error when mirrored
//   font     (number 6, not mirroring) hardly any of the lettering would change (the bug of QQ506)
//   labels   words that hide each other or run off the edge only when mirrored (gpu/labels.mjs)
import { Show, scripts, timing, K, X, ROOT, W, H } from '../core/player.mjs'; import { KEY } from '../core/gfx.mjs'; import { watch, check } from '../gpu/labels.mjs';
import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; import { createCanvas, GlobalFonts } from '@napi-rs/canvas'; const { THREE } = K;
KEY.skip = true; const SC = scripts(), D = {}, out = {}; const [,, ids, file] = process.argv;
const SIDE = /\b(anti-?|counter-?)?clockwise\b|\b(top|bottom|upper|lower|far|on the|to the|turn|step|move|moves|goes|go|its|your|my|his|her)[ -](left|right)\b(?! (answer|one|number|now|way|time|choice|call|price|thing|order|person|firm|away|for|job))|\bthe left\b|\bleft[ -](hand|side|to right)\b|\bright[ -](hand|side|to left)\b|\bleftmost\b|\brightmost\b|\bleft or right\b/i;
const num = s => { const m = /^[(]?([+\-−]?)[£$€]?([\d,]+(?:\.\d+)?)(?::(\d\d))?\s?(%|am|pm|k|m|bn|min|s|h)?[)]?$/i.exec(s.trim()); return m ? (m[1] && m[1] !== '+' ? -1 : 1) * (+m[2].replace(/,/g, '') + (+m[3] || 0) / 60) : null; };
// the longest run of numbers that counts up along a row (within dy of each other), or a minus one on the left and a plus one on the right
const run = (T, dy, wide) => { const N = T.map(w => ({ ...w, v: num(w.s) })).filter(w => w.v !== null); let best = null;
  for (const a of N) { const row = N.filter(w => Math.abs(w.y - a.y) < dy).sort((p, q) => p.x - q.x), one = row.filter((w, i) => !i || w.x - row[i - 1].x > wide / 30); if (one.length < 2 || one.at(-1).x - one[0].x < wide * .3) continue;
    const up = one.every((w, i) => !i || w.v > one[i - 1].v), step = one.slice(1).map((w, i) => +(w.v - one[i].v).toFixed(4)), even = step.every(d => Math.abs(d - step[0]) < 1e-3); if (up && (one.length > 3 || one.length === 3 && even || one.length === 2 && one[0].v < 0 && one[1].v > 0) && (!best || one.length > best.length)) best = one; }
  return best && best.map(w => w.s).join(' '); };
const ring = (T, wd, h) => { const N = T.filter(w => num(w.s) !== null); if (N.length < 8) return false; const cx = N.reduce((a, w) => a + w.x, 0) / N.length, cy = N.reduce((a, w) => a + w.y, 0) / N.length, r = N.map(w => Math.hypot(w.x - cx, w.y - cy)), m = r.reduce((a, b) => a + b) / r.length; return m > .2 * Math.min(wd, h) && r.every(q => Math.abs(q - m) < m * .2); };
// anything else with two different things side by side: not known to be wrong, but not known to be safe either
const beside = (L, wd, h) => { if (L.some(w => w.s === 'simply')) return null; for (const a of L) for (const b of L) if (a.s !== b.s && b.x - a.x > wd * .25 && Math.abs(a.y - b.y) < h * .06) return a.s + ' | ' + b.s; return null; };
const ARROW = { test: w => /[a-z]/i.test(w) && /^\s*[→←►◄▶◀]|[→←►◄▶◀]\s*$/.test(w) };   // an arrow at one end of some words. One in the middle ("£100 → £95") reads the same anywhere
const SH = new Map(), sheet = (w, h) => { const k = w + 'x' + h; let q = SH.get(k); if (!q) { const c = createCanvas(w, h), g = c.getContext('2d'); SH.set(k, q = { c, g, take: watch(g) }); } q.g.setTransform(1, 0, 0, 1, 0, 0); q.g.globalAlpha = 1; q.g.clearRect(0, 0, w, h); q.take(); return q; };
const wordsOn = (t, time) => { if (t.wordsAt && !t.dyn && !t.key) return t.wordsAt; const key = t.key ? t.key(time) : t.dyn ? time : 0; if (t.wordsAt && t.wordsKey === key) return t.wordsAt; const { g, take } = sheet(t.w, t.h); try { t.draw(g, t.w, t.h, time); } catch (e) { } t.wordsKey = key; return t.wordsAt = take().filter(w => !w.box && w.a > .3).map(w => ({ s: w.s, x: (w.b[0] + w.b[2]) / 2, y: (w.b[1] + w.b[3]) / 2, z: w.z })); };
for (const id of ids.split(',')) {
  const F = new Map(), note = (k, t, why) => { if (!F.has(k)) F.set(k, { k, t: +t.toFixed(2), why }); };
  try {
    D[id[0]] ||= (await import(pathToFileURL(path.join(ROOT, 'reels', 'def_' + id[0] + '.mjs')).href)).default; X.reset(0, 0); K.resetCaches(); const s = new Show(id, D[id[0]][id], SC[id], timing(id)), c = createCanvas(W, H), g = c.getContext('2d'), take = watch(g), LET = {}, ft = g.fillText.bind(g); g.fillText = (w, ...a) => { const f = /px\s+["']?([^"',]+)/.exec(g.font); if (f && process.env.MULTI && !X.MIR.on) LET[f[1]] = (LET[f[1]] || 0) + String(w).length; return ft(w, ...a); };
    const last = s.tEnd < 1e8 ? s.tEnd : s.dur; SC[id].lines.forEach((l, i) => { const m = SIDE.exec(l.text.replace(/[*{}]/g, '')); if (m && s.u[i].s < last - 1) note('words' + i, (s.u[i].s + s.u[i].e) / 2, `the words say "${m[0]}"`); });
    const T = []; s.u.forEach(u => { for (let t = u.s + .5; t < u.e; t += 2) T.push(t); T.push(u.e - .1); });
    const clean = () => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); take(); };
    const flipWords = t => { const cam = s.camL; clean(); if (!s.words || !cam) return []; s.camL = X.flipped(cam); X.MIR.on = true; const v = process.env.VARY; process.env.VARY = 'mirror'; try { s.words(s, g); } catch (e) { note('breaks', t, 'the labels stop with an error when mirrored: ' + String(e.message).slice(0, 80)); } finally { X.MIR.on = false; s.camL = cam; if (v === undefined) delete process.env.VARY; else process.env.VARY = v; } return take(); };
    for (const t of T.filter(t => t < last - .1)) {
      clean(); s.frame(t, null, g); const A = take().filter(w => !w.box && w.a > .5 && w.z > 14), cam = s.camL; if (!cam || s.def.flat) continue; const P = v => X.project(cam, [v.x, v.y, v.z]);
      // labels on top of the picture
      const mid = w => [(w.b[0] + w.b[2]) / 2, (w.b[1] + w.b[3]) / 2], mir = flipWords(t).filter(w => !w.box && w.a > .5).map(w => ({ s: w.s, m: mid(w) })), top = 230, low = s.def.y0 || 1000, pinned = [];
      for (const w of A) { const [x, y] = mid(w); if (y < top) continue; const same = mir.some(q => q.s === w.s && Math.abs(q.m[0] - x) < 6 && Math.abs(q.m[1] - y) < 6), swap = mir.some(q => q.s === w.s && Math.abs(q.m[0] - (W - x)) < 60 && Math.abs(q.m[1] - y) < 12); if (swap && !same) { pinned.push({ s: w.s, x, y }); if (ARROW.test(w.s)) note('arrow', t, `the label "${w.s.trim()}" points one way`); } else if (!same && !swap && y < low - 30 && x > 0 && x < W) note('odd', t, `the label "${w.s}" lands somewhere else than the mirror of its place`); else if (same && y < low - 30 && Math.abs(x - W / 2) > 90 && num(w.s) !== null) pinned.stuck = (pinned.stuck || []).concat({ s: w.s, x, y }); }
      const o = run(pinned, 26, W); if (o) note('order', t, `labels count up from left to right: ${o}`); const st = pinned.stuck && run(pinned.stuck, 26, W); if (st) note('stuck', t, `labels keep their place while the scene swaps: ${st}`);
      // pictures with words on them, and what sits on top of them
      const pics = [], parts = [];
      s.scene.traverseVisible(m => { if (!m.isMesh || m.scale.x === 0) return; const e = m.material && m.material.tex; if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, pts = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) pts.push(P(new THREE.Vector3(x, y, b.max.z).applyMatrix4(m.matrixWorld))); if (pts.some(p => p[2] < .1)) return; const R = [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))]; if (R[2] < 0 || R[0] > W || R[3] < 0 || R[1] > H) return; const z = pts.reduce((a, p) => a + p[2], 0) / 4; (e ? pics : parts).push({ m, e, R, z, b, c: [(R[0] + R[2]) / 2, (R[1] + R[3]) / 2] }); });
      // a line drawn with rods joined end to end: a graph or a track, which runs from left to right
      const rods = parts.filter(q => q.m.geometry.type === 'CylinderGeometry' && q.b.max.y - q.b.min.y > 0).map(q => [q.b.min.y, q.b.max.y].map(y => P(new THREE.Vector3(0, y, 0).applyMatrix4(q.m.matrixWorld)))).map(e => e[0][0] < e[1][0] ? e : [e[1], e[0]]).filter(e => e[1][0] - e[0][0] > 1).sort((a, b) => a[0][0] - b[0][0]);
      const used = new Set(); for (let i = 0; i < rods.length; i++) { if (used.has(i)) continue; const L = [rods[i]]; used.add(i); for (let j = i + 1; j < rods.length; j++) { const e = L.at(-1)[1], n = rods[j][0]; if (n[0] - e[0] > 5) break; if (!used.has(j) && Math.hypot(n[0] - e[0], n[1] - e[1]) < 5) { L.push(rods[j]); used.add(j); } } const ys = L.flat().map(e => e[1]), wide = L.at(-1)[1][0] - L[0][0][0]; if (L.length > 7 && wide > W * .35 && Math.max(...ys) - Math.min(...ys) > wide * .08) { note('line', t, `a line of ${L.length} joined pieces runs across the picture`); break; } }
      const signs = [];
      for (const p of pics) {
        const wd = p.R[2] - p.R[0], h = p.R[3] - p.R[1]; if (wd < 60) continue; const L = wordsOn(p.e, t); if (!L.length) continue; const n = new THREE.Vector3(0, 0, 1).transformDirection(p.m.matrixWorld), away = new THREE.Vector3(...cam.eye).sub(new THREE.Vector3().setFromMatrixPosition(p.m.matrixWorld)); if (n.dot(away) <= 0) continue;
        if (L.length === 1 || new Set(L.map(w => w.s)).size === 1) { signs.push({ s: L[0].s, x: p.c[0], y: p.c[1] }); }
        const way = L.find(w => ARROW.test(w.s)), r = ring(L, p.e.w, p.e.h) ? 'a ring of numbers' : run(L, p.e.h * .08, p.e.w) || (way && way.s) || beside(L, p.e.w, p.e.h); if (!r) continue;
        // separate parts of the scene on the picture, or right beside it, away from its middle line
        const on = parts.concat(pics).filter(q => q.m !== p.m && q.z < p.z + .12 && q.z > p.z - .8 && q.R[2] - q.R[0] < wd * .7 && q.R[2] - q.R[0] > 5 && q.c[0] > p.R[0] && q.c[0] < p.R[2] && q.c[1] > p.R[1] - (h < 90 ? 500 : 0) && q.c[1] < p.R[3] && Math.abs(q.c[0] - p.c[0]) > wd * .06);
        if (on.length) { const l = on.filter(q => q.c[0] < p.c[0]).length; if (on.length < 4 || Math.abs(l - (on.length - l)) > on.length * .1) note(r.includes(' | ') ? 'beside' : 'scale', t, `${r === 'a ring of numbers' ? r : `"${r}"`} on a picture with separate parts placed on it`); }
      }
      const so = run(signs, 40, W); if (so) note('order', t, `signs count up from left to right: ${so}`); const wy = signs.find(w => ARROW.test(w.s)); if (wy && signs.length > 2) note('arrow', t, `the sign "${wy.s}" points one way`);
    }
    if (!s.def.flat) { const plain = new Set(check(s, t => { clean(); s.frame(t, null, g); return take(); }).map(r => r.replace(/^[\d.\-]+s\s+/, ''))); for (const r of check(s, t => { clean(); s.frame(t, null, g); return flipWords(t); })) { const k = r.replace(/^[\d.\-]+s\s+/, '').replace(/off the left side/, 'off the side').replace(/off the right side/, 'off the side'); if (![...plain].some(p => p.replace(/off the (left|right) side/, 'off the side') === k)) note('labels ' + k, parseFloat(r) + .4, k); } }
    // number 6: do the captions and labels really get other lettering? (needs MULTI=1, as kit/flip.py runs it)
    const all = Object.values(LET).reduce((a, b) => a + b, 0), sw = Object.entries(LET).filter(([n]) => GlobalFonts.has('v_' + (n === 'serif' ? 'Serif' : n))).reduce((a, [, b]) => a + b, 0); if (all && sw < all * (s.def.skin || id[0] === 'Q' ? .4 : .05)) note('font', 1, `the new-font version changes only ${Math.round(100 * sw / all)}% of the letters: ${Object.keys(LET).join(', ')}`);
  } catch (e) { note('error', 0, 'could not check: ' + String(e.message).slice(0, 200)); }
  out[id] = [...F.values()].sort((a, b) => a.t - b.t); if (!file) console.log(id, out[id].length ? ' LOOK  ' + out[id].map(r => `${r.t}s ${r.why}`).join(' | ') : ' fine');
}
if (file) fs.writeFileSync(file, JSON.stringify(out));
