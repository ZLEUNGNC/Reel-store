// node core/voidcheck.mjs A01,A02|all   finds shots where the bottom of the frame looks past the edge of the set (no floor)
import { Show, scripts, timing, K, X, ROOT } from './player.mjs'; import fs from 'node:fs'; import path from 'node:path';
const { THREE } = K; const V = THREE.Vector3; const SC = scripts(); const defs = {}; for (const f of fs.readdirSync(path.join(ROOT, 'reels'))) if (/^def_.\.mjs$/.test(f)) Object.assign(defs, (await import(new URL('../reels/' + f, import.meta.url).href)).default);
const ids = process.argv[2] === 'all' ? Object.keys(SC) : process.argv[2].split(','); const rc = new THREE.Raycaster();
for (const id of ids) {
  X.reset(0, 0); K.resetCaches(); const s = new Show(id, defs[id], SC[id], timing(id)); const bad = [];
  for (const c of s.cuts) {
    if (c.t >= s.tEnd - .05) continue; const t = c.t + (c.e - c.t) * .5; s.posePeople(t); s.holds(t); s.tick(t, s.ctl(t)); s.upright(); s.scene.updateMatrixWorld(true); const cam = s.camera(t); if (!cam || !cam.eye) { bad.push('no cam'); break; }
    const f = new V(cam.look[0] - cam.eye[0], cam.look[1] - cam.eye[1], cam.look[2] - cam.eye[2]).normalize(), r = new V(-f.z, 0, f.x).normalize(), u = r.clone().cross(f); const th = Math.tan(cam.fov * Math.PI / 360); const list = []; const walk = q => { if (!q.visible || q.op !== undefined && q.op < .5) return; if (q.isMesh && !(q.material && ((q.material.op ?? 1) < .6 || q.material.f & X.FL.ADD))) list.push(q); for (const k of q.children) walk(k); }; walk(s.scene);
    let miss = 0, n = 0; for (const y of [.6, .7, .8, .9, .97]) for (const x of [.08, .3, .5, .7, .92]) { const d = f.clone().addScaledVector(r, (x * 2 - 1) * th * 9 / 16).addScaledVector(u, -(y * 2 - 1) * th).normalize(); rc.set(new V(...cam.eye), d); rc.near = .05; rc.far = 200; n++; if (!rc.intersectObjects(list, false).length) miss++; }
    if (miss / n > .12) bad.push(`${c.t.toFixed(1)} L${c.L ?? c.l ?? ''} [${c.cam}] ${Math.round(100 * miss / n)}%`);
  }
  if (bad.length) console.log(id, bad.join(' | '));
}
