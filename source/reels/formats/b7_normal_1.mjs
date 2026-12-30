// The normal format, seventh batch: a river with a stone bridge, a trattoria table by candlelight and two fairground towers at night. The firm's sign stands in each place. Runs on core/lesson.mjs
import { sign, PR, Tex, G, B, R, C, S, T, Q, D, poly, texq, N, sin, cos, abs, PI, TAU, cl, lerp, eio, eo, ei, back, rng, shade, mix, rod, setRod, rr, bake, fuse, mat, THREE } from '../../core/base2.mjs'; import { lesson, orbit, plate, guest } from '../../core/lesson.mjs'; import * as SK from '../../core/skins.mjs'; import { posePerson } from '../../core/people.mjs';
// the script's last line is the fast teaser: kit/teaser.py paints over it, so the reel is run without it and the end card stays up
const teased = d => { const r = lesson(d); return { ...r, set(s, sc) { while (s.u.length > d.n) s.u.pop(); return r.set(s, sc); } }; };
const F = {}; const NC = { cast: false }, V3 = p => new THREE.Vector3(...p);
// the firm's sign on two posts. It is where the reel starts, then it goes up and away
const board = (s, firm, title, x, y, z, w, h, o) => { const g = G(plate(firm, title, w, h, o), ...[-1, 1].map(q => C(.07, .07, 5, '#8a90a0', q * w * .36, -h / 2 - 5, -.08, 8))).at(x, y, z); s.add(g); s.gone = t => eio((t - 1.5) / 1.1); return t => { const k = ei((t - 1.5) / 1.1); g.position.y = y + 9 * k; g.visible = k < 1; }; };
const signKey = (x, y, z, w) => [{ t: 0 }, { at: [x, y, z], az: 0, el: 1, h: w * 1.95, fov: 34 }, 0];
// a sky all round
const sky = (s, stops) => { const t = new Tex(16, 512, (g, W, H) => { const q = g.createLinearGradient(0, H, 0, 0); stops.forEach(([k, c]) => q.addColorStop(k, c)); g.fillStyle = q; g.fillRect(0, 0, W, H); }, false); s.add(new THREE.Mesh(new THREE.CylinderGeometry(90, 90, 100, 32, 1, true).translate(0, 15, 0), mat('#ffffff!', { ds: true, tex: t, nofog: true }))); };
// put a person somewhere, facing a way, doing something
const put = (p, at, yaw, sc, ex = {}) => { p.root.scale.setScalar(sc); p.root.position.set(...at); p.root.rotation.set(0, yaw, 0); p.root.updateMatrixWorld(true); posePerson(p, { ...p.st, ...ex }); };
const WALK = t => ({ base: 'walk', baseT: t - 9, pbase: null, arm: 'rest', lookW: null });
// keys [[time, value]] joined smoothly
const track = keys => t => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (t >= b) v = y; else if (t > a) return lerp(x, y, (t - a) / (b - a)); else break; } return v; };
const num = (k, str, p, z, c, a = 1, line) => { const g = k.g, v = p.length === 3 ? k.P(p) : p; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = `${z}px InterX`; g.textAlign = 'center'; g.textBaseline = 'middle'; if (line) { g.lineJoin = 'round'; g.strokeStyle = line; g.lineWidth = z * .2; g.strokeText(str, v[0], v[1]); } g.fillStyle = c; g.fillText(str, v[0], v[1]); g.restore(); };

const pill = (k, str, x, y, c, q = 1, z = 48) => k.tag(str, [x, y], c, { k: q, z });

// ------------------------------------------------------------------ 501 · hat in the river. Upstream is up the picture. r = river, v = rowing, both in units a minute. The camera really does ride with the hat
const RV = .22, VV = .55, Z0 = .7, HX = .85;
F.QQ501 = teased({
  skin: SK.night, n: 12, ask: 4, feats: ['Quant puzzles', 'Brainteasers', 'Interview questions'], mood: 'day', music: 'folk*.55', cy: [820, 900, 700], y0: 1052, rowH: 54, rowZ: 43,
  look: { sun: [-.5, .9, .4], key: [1.2, 1.08, .92], sky: [.55, .6, .75], ground: [.34, .38, .34], bloom: .1, vig: .18, exp: 1.0, fog: [.62, .72, .8], fogn: 40, fogf: 120, fogm: .5 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['3@10', 'noticed after', '10 min', 'g'], ['3@exactly', 'rowing speed', 'same both ways', 'b']],
  work: [['7@hat', 'watch it from the {r|hat}'], ['8@rowed', 'away from the hat: {g|10 min}'], ['9@10', 'back to the hat: {g|10 min}']], answer: ['10@10', '10 minutes'],
  cast: { h: ['s2 h:crop/grey t:vest/forest l:char f:brown beard:grey mo:grey g nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 2: 'h:focus+rest, h:shock@blows', 3: 'h:happy, h:shock@turn', 5: 'h:think', 7: 'h:neutral', 9: 'h:focus, h:happy@back', 11: 'h:proud' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1].s, p = s.P.h;
    s.add(B(60, .2, 80, '#1f6fae', 0, -.3, 0, NC));
    // banks, stones at the edge, trees and reeds all the way along, so that the bank can be seen sliding
    for (const q of [-1, 1]) s.add(B(14, .5, 80, '#5d8c45', q * 9.35, -.38, 0, NC), B(.3, .42, 80, '#a98a5e', q * 2.4, -.36, 0, NC));
    { const r = rng('bank501'), L = []; for (let i = 0; i < 130; i++) { const q = i % 2 ? 1 : -1, z = -22 + r() * 44, x = q * (2.9 + r() * 3.4); if (abs(z) < 1.1) continue; if (i % 3 === 0) L.push(G(C(.07, .1, .45, '#7a5232', 0, .1, 0, 7), S(.34 + r() * .2, ['#3f7a3a', '#4f8f42', '#35683a'][i % 3], 0, .75, 0, 1)).at(x, 0, z)); else if (i % 3 === 1) L.push(S(.08 + r() * .14, '#c9c2ae', q * (2.6 + r() * .4), .12, z, 0).sc(1.3, .7, 1)); else L.push(C(0, .09, .25 + r() * .15, '#86a856', x, .1, z, 5)); } s.add(fuse(G(L))); }
    // the stone bridge
    s.add(B(5.6, .16, .5, '#c4b49a', 0, .85, 0), ...[-1, 1].map(q => G(B(5.6, .24, .08, '#a8987e', 0, 1.0, q * .24), B(.7, 1.1, .7, '#b3a288', q * 2.65, -.2, 0), B(.82, .12, .82, '#d8ccb2', q * 2.65, .9, 0))));
    // streaks and leaves lying on the water
    const flows = []; { const r = rng('flow501'); for (let i = 0; i < 120; i++) { const o = i % 6 === 0 ? S(.09, ['#d9a02e', '#c8742a'][i % 2], 0, 0, 0, 0).sc(1.4, .25, .8) : B(.04, .008, .25 + r() * .5, i % 2 ? '#8fd0f2' : '#cdeeff', 0, 0, 0, NC); s.add(o); flows.push([o, -2.0 + r() * 4, r() * 44]); } }
    // the boat: pointed at both ends, bow towards -z
    const boat = G(poly([[0, .95], [.45, .4], [.45, -.55], [.25, -.8], [-.25, -.8], [-.45, -.55], [-.45, .4]], .26, '#b0562f').rx(-PI / 2).at(0, .1, 0), poly([[0, .76], [.33, .34], [.33, -.5], [.18, -.64], [-.18, -.64], [-.33, -.5], [-.33, .34]], .04, '#e0b274').rx(-PI / 2).at(0, .25, 0), B(.72, .06, .2, '#8a5a35', 0, .26, -.05)), oars = [-1, 1].map(q => { const o = G(rod([0, 0, 0], [q * 1.05, -.16, 0], .035, '#e8d2a4'), B(.34, .04, .17, '#f1e3bd', q * 1.1, -.2, 0)).at(q * .4, .42, 0); boat.add(o); return o; }); s.add(boat);
    const hat = G(C(.36, .36, .05, '#e8392f', 0, 0, 0, 24), C(.19, .23, .24, '#e8392f', 0, .04, 0, 18), C(.232, .236, .07, '#ffd23f', 0, .07, 0, 18)); s.add(hat);
    const rings = [.55, .8].map(r => { const o = T(r, .022, '#eaf8ff!', 0, 0, 0, 36).rx(PI / 2); s.add(o); return o; });
    const bs = board(s, 'OPTIVER', 'Hat in the river #501', 0, 4.6, -6, 5.2, 2.8, { bg: '#10131f', frame: '#ffca45' });
    // puzzle minutes (m) and minutes both have simply been carried along (d)
    const blow = w(2, 'blows'), t7 = w(7, 'Watch') - .2;
    const M = track([[U(2), -3], [blow, 0], [U(3), 1.6], [w(3, '10') + .5, 10], [w(3, 'row'), 10], [U(3) + (s.u[2].e - U(3)), 11.2], [w(6, 'work'), 11.2], [s.u[5].e - .4, 0], [w(8, 'rowed') - .1, 0], [w(8, '10') + .9, 10], [w(9, 'row'), 10], [s.u[8].e - .15, 20]]);
    const Dm = track([[w(7, 'floating'), 0], [s.u[6].e - .2, 3]]);
    const yawK = track([[w(3, 'turn') - .1, 0], [w(3, 'turn') + .7, 1], [w(6, 'work') - .5, 1], [w(6, 'work') + .2, 0], [w(9, 'row') - .3, 0], [w(9, 'row') + .4, 1]]);
    const hatZ = t => Z0 + RV * (Math.max(0, M(t)) + Dm(t)), boatZ = t => { const m = M(t); return Z0 + RV * Dm(t) - (m <= 10 ? (VV - RV) * m : (VV - RV) * 10 - (VV + RV) * (m - 10)); };
    const got = s.u[8].e - .15; s.my = { M, Dm, hatZ, boatZ, blow, t7, got };
    s.sfx.push({ n: 'swish', t: blow, g: .5 }, { n: 'splash', t: blow + .55, g: .35 }, { n: 'oar', t: w(3, 'turn'), g: .4 }, { n: 'oar', t: w(9, 'row'), g: .4 }, { n: 'ding', t: got, g: .5 });
    // the camera: on the bridge, then riding with the hat from line 7
    const Qt = s.u[10].s - .8, endZ = Z0 + RV * 23;
    const base = orbit(s, [signKey(0, 4.6, -6, 5.2), [{ t: .95 }, { at: [0, 0, -.5], az: 0, el: 58, h: 14.5, fov: 30 }, 1.8], [{ t: U(3) }, { at: [0, 0, .25], az: 0, el: 59, h: 15.6, fov: 30 }, 2.0], [{ t: t7 }, { at: [0, 0, -1.9], az: 0, el: 62, h: 13.6, fov: 30 }, 1.2], [{ t: w(10, 'answer') - .1 }, { at: [0, 0, -2.3], az: 0, el: 60, h: 14.8, fov: 30 }, 1.0], [{ t: Qt }, { at: [0, .6, -.1], az: 180, el: 20, h: 4.0, fov: 30 }, 1.1]], .15);
    const ride = track([[t7, 0], [t7 + 1.2, 1]]);
    s.cams.path = t => { const c = base(t), k = eio(ride(t)), dz = t < Qt ? k * (hatZ(Math.max(t, t7)) - .2) : lerp(k * (hatZ(t) - .2), endZ, eio((t - Qt) / 1.1)); return { ...c, eye: [c.eye[0], c.eye[1], c.eye[2] + dz], look: [c.look[0], c.look[1], c.look[2] + dz] }; };
    const flow = t => { const a = .1 * Math.min(t, t7) + RV * (Math.max(0, M(Math.min(t, t7))) - 0); return t < t7 ? a : a + hatZ(t) - hatZ(t7) + (t > Qt ? .1 * (t - Qt) : 0); };
    return t => {
      bs(t); const bz = boatZ(t), yaw = PI * eio(yawK(t)), f = flow(t);
      flows.forEach(([o, x, z0]) => { o.position.set(x, -.085, ((z0 + f) % 44) - 22); });
      boat.position.set(0, .02 * sin(t * 2), bz); boat.rotation.y = yaw;
      const rowing = !(t > t7 && t < w(8, 'rowed') - .1) && !(t > s.u[3].s && t < s.u[5].s) && t < got;
      oars.forEach((o, i) => { o.rotation.y = rowing ? .45 * sin(t * 4.2) * (i ? 1 : -1) : 0; o.rotation.z = rowing ? .08 * cl(cos(t * 4.2), -1, 1) * (i ? 1 : -1) : 0; });
      const eye = V3(s.cams.path(t).eye), seatZ = bz + .1 * cos(yaw);
      put(p, [0, .02, seatZ], yaw, .8, { base: 'sit', seat: .34, arm: t >= got + .3 ? 'rest' : rowing ? 'pull' : 'rest', lookW: eye, camW: eye });
      p.root.updateMatrixWorld(true); const hp = new THREE.Vector3(); p.head.getWorldPosition(hp);
      const worn = [hp.x, hp.y + .2, hp.z], wat = [HX, -.04 + .03 * sin(t * 2.6), hatZ(t)];
      const off = eio((t - blow) / .6), back_ = eio((t - got) / .5), k = off * (1 - back_);
      hat.position.set(...worn.map((v, i) => lerp(v, wat[i], k) + (i === 1 ? .9 * sin(PI * cl(off)) * (off < 1 ? 1 : 0) + .6 * sin(PI * back_) : 0))); hat.scale.setScalar(.78 + .32 * k); hat.rotation.set(.06 * sin(t * 2) * k, off < 1 ? off * 6 : yaw * (1 - k), .05 * sin(t * 1.7) * k);
      rings.forEach((o, i) => { o.visible = k > .98; o.position.set(HX, -.06, hatZ(t)); o.scale.setScalar(1 + .05 * sin(t * 2 + i * 2)); });
    };
  },
  draw(k) {
    const { t, s, on, P } = k, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1].s, m = s.my;
    if (t < 2.0 || t > U(11) - .85) return;
    const bz = m.boatZ(t), hz = m.hatZ(t), M = m.M(t);
    const hatP = [HX, .2, hz];
    if (t > m.blow + .5 && t < m.got && !(t >= w(7, 'water') - .1 && t < U(8))) pill(k, 'your hat', process.env.VARY === 'mirror' ? Math.max(P(hatP)[0] - 165, 150) : Math.min(P(hatP)[0] + 165, 930), P(hatP)[1], 'r', cl((t - m.blow - .5) / .3), 44);
    if (t >= w(2, 'river') && t < w(3, '10') - .3) { const a = P([-1.6, 0, -2.6]), b = P([-1.6, 0, -.9]); k.arrow(a[0], a[1], b[0], b[1], 'b', 13, { k: on('2@against', .4) }); if (t >= w(2, 'against')) pill(k, 'current', a[0], a[1] - 50, 'b', on('2@against', .3), 44); }
    // the clock
    const clock = (str, c, q = 1) => pill(k, str, 880, 560, c, q, 50);
    if (t >= w(3, '10') - .3 && t < U(6)) clock(`${Math.round(cl(M, 0, 10))} min`, 'g');
    if (t >= w(3, 'same') - .1 && t < U(4)) pill(k, 'same speed in the water', 540, P([0, 0, bz - 1.4])[1] - 20, 'b', on('3@same', .3), 46);
    // the river's speed: asked for, never given, not needed
    if (t >= w(6, 'river') - .2 && t < U(7)) { const c = P([-1.55, 0, -1.2]); pill(k, 'river speed = ?', c[0] + 30, c[1], 'b', on('6@river', .3), 46); if (t >= w(6, 'nobody')) pill(k, 'never told', c[0] + 30, c[1] + 80, 's', on('6@nobody', .3), 42); if (t >= w(6, 'need')) k.cross(c[0] + 30, c[1] - 95, 40, 'r', on('6@need', .35), 13); }
    // the water carries both the same
    if (t >= w(7, 'water') - .1 && t < U(8)) { const q = on('7@water', .35), q2 = on('7@you', .35), A = (z, x, qq) => { const a = P([x, .3, z - .55]), b = P([x, .3, z + .55]); k.arrow(a[0], a[1], b[0], b[1], 'b', 16, { k: qq, h: 32 }); return a; }; A(hz, 1.75, q); A(bz, -1.05, q2); if (q2 > 0) pill(k, 'same push', 540, P([0, 0, Math.min(bz, hz) - 1.6])[1], 'b', q2, 50); }
    if (t >= w(8, 'river') - .1 && t < w(8, 'rowed') - .2) pill(k, 'from the hat: still water', 540, P([0, 0, hz - 2.8])[1], 'b', on('8@river', .3), 50);
    // out, then back
    if (t >= w(8, 'rowed') - .1 && t < U(10)) {
      const back = t >= w(9, 'row') - .2, far = m.Dm(t) * RV + Z0 - (VV - RV) * 10 + 0;
      const hp = P([-1.0, .1, hz]), bp = P([-1.0, .1, bz]);
      if (!back) { k.line([-1.0, .1, hz], [-1.0, .1, bz], 'g', 12, { dash: [22, 16] }); clock(`${Math.round(cl(M, 0, 10))} min away`, 'g'); }
      else { k.line([-1.0, .1, hz], [-1.0, .1, bz], 'w', 12, { dash: [22, 16] }); pill(k, '10 min away', 190, 520, 's', 1, 44); clock(`${Math.round(cl(M - 10, 0, 10))} min back`, 'g'); if (bp[1] < hp[1] - 90) k.arrow(bp[0] - 55, bp[1] + 10, bp[0] - 55, bp[1] + 110, 'g', 13); }
    }
    if (t >= U(10)) { pill(k, '10 min out + 10 min back', 540, 440, 's', 1, 44); if (t >= w(10, 'However')) pill(k, 'any river speed', 540, 520, 'b', on('10@However', .3), 48); }
    if (t >= w(10, '10') && t < U(10) + 9) clock('10 min back', 'g');
  },
});

// ------------------------------------------------------------------ 511 · breadstick in three. A trattoria table. The triangle's height is exactly the breadstick's length, so the 3 distances really are the pieces
const BL = 4.8, SIDE = BL * 2 / Math.sqrt(3), BZ1 = -3.0, TA = [0, -2.35], TL = [-SIDE / 2, -2.35 + BL], TR = [SIDE / 2, -2.35 + BL], TY = .09, PC = ['#ffb01f', '#2f8fe8', '#2fb56a'], PK = ['g', 'b', 'n'];
// the dot, given the three distances (to the bottom, the right side, the left side). They always add up to BL
const dotAt = d => { const u = d[0] / BL, l = d[1] / BL, r = d[2] / BL; return [TL[0] * l + TR[0] * r + TA[0] * u, TL[1] * l + TR[1] * r + TA[1] * u]; };
// the foot of the dot on each side
const foot = (p, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], q = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz); return [a[0] + dx * q, a[1] + dz * q]; };
const mixD = (a, b, q) => a.map((v, i) => lerp(v, b[i], eio(q)));
F.QQ511 = teased({
  skin: SK.night, n: 12, ask: 4, feats: ['Probability', 'Quant puzzles', 'Interview questions'], mood: 'night', music: 'waltz*.5', cy: [840, 920, 680], y0: 1052, rowH: 54, rowZ: 43,
  look: { sun: [-.4, .9, .4], key: [1.15, 1.0, .82], sky: [.52, .46, .55], ground: [.3, .22, .2], bloom: .18, vig: .24, exp: 1.0 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@2', 'snaps', '2', 'g'], ['3@3', 'pieces', '3', 'b'], ['3@triangle', 'make', 'a triangle', 'n']],
  work: [['6@half', 'every piece {r|shorter than half}'], ['7@dot', 'one dot = one way to snap'], ['8@4', '{g|4} equal triangles'], ['9@middle', 'only the {n|middle one} works']], answer: ['10@1', '1 in 4'],
  cast: { w: ['s3 h:slick/black t:vest/black l:char f:black mo:black nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 11: 'w:smug+eat' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1].s;
    s.add(B(40, .2, 40, '#4a2216', 0, -.6, 0, NC), B(8.6, .4, 11.4, '#8a2a2e', 0, -.4, .2, NC));
    s.add(bake([...N(8, i => [.05, .006, 11.4, '#9c3a3c', -3.85 + i * 1.1, 0, .2]), ...N(11, i => [8.6, .008, .05, '#9c3a3c', 0, 0, -5 + i * 1.05])], NC));
    // things on the table, round the edge
    const glass = (x, z) => G(C(.3, .3, .03, '#e8eef2', 0, 0, 0, 20), C(.04, .04, .55, '#e8eef2', 0, 0, 0, 8), C(.3, .14, .45, '#8a1030', 0, .55, 0, 20), T(.3, .016, '#f4f8ff', 0, 1.0, 0, 24).rx(PI / 2)).at(x, 0, z);
    const candle = G(C(.34, .4, .12, '#c9a24a', 0, 0, 0, 20), C(.13, .14, .9, '#f4ead2', 0, .1, 0, 14), S(.09, '#ffd66a!', 0, 1.14, 0, 1).sc(.8, 1.7, .8)).at(3.35, 0, -4.4);
    s.add(glass(-3.35, -4.4), candle, G(C(1.0, .85, .08, '#f4efe4', 0, 0, 0, 36), C(.7, .7, .085, '#e8dfcc', 0, 0, 0, 36)).at(-3.6, 0, 4.4), G(S(.3, '#d8382e', 0, .2, 0, 1), S(.27, '#c92f28', .5, .18, .2, 1), S(.11, '#3f8a40', .2, .42, 0, 0)).at(3.4, 0, 4.3));
    // the napkin, with the big triangle on it
    const O = [(TL[0] + TR[0]) / 2, TL[1] - BL / 3], tri = (pts, c, y, d = .02) => poly(pts.map(([x, z]) => [x, -z]), d, c).rx(-PI / 2).at(0, y, 0);
    const big = [TA, TL, TR], grow = (q) => big.map(([x, z]) => [O[0] + (x - O[0]) * q, O[1] + (z - O[1]) * q]);
    const nap = G(tri(grow(1.13), '#c9bb9c', .03), tri(big, '#f6efdc', .055)); s.add(nap);
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], AL = mid(TA, TL), AR = mid(TA, TR), LR = mid(TL, TR);
    const corners = [[TA, AL, AR], [TR, AR, LR], [TL, LR, AL]].map(q => { const o = tri(q, '#d98a80', .068, .006); s.add(o); return o; }), centre = tri([AL, AR, LR], '#8fdca8', .07, .006), centreLit = tri([AL, AR, LR], '#48d084', .074, .006); s.add(centre, centreLit);
    // the breadstick in three pieces
    const piece = i => { const stick = C(.19, .19, 1, '#d9a04e', 0, -.5, 0, 14), band = C(.202, .202, .16, PC[i], 0, -.08, 0, 14), ends = [-1, 1].map(q => S(.19, '#c68a3c', 0, q * .5, 0, 1).sc(1, .5, 1)), seeds = N(6, j => S(.035, '#8a5522', .16 * sin(j * 2.3), -.42 + j * .17, .17 * cos(j * 2.3) , 0)); const body = G(stick, band, ...seeds, ...ends), g = G(body); s.add(g); return { g, body, stick, ends, band, seeds, i }; };
    const P3 = [0, 1, 2].map(piece);
    // lay a piece from a to b on the table
    const lay = (o, a, b, y = .24) => { const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.max(.05, Math.hypot(dx, dz)); o.g.position.set((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2); o.g.rotation.set(0, Math.atan2(dx, dz), 0); o.body.rotation.set(PI / 2, 0, 0); const len = Math.max(.02, L - .1); o.stick.scale.y = len; o.stick.position.y = -len / 2; o.ends.forEach((e, j) => e.position.y = (j ? 1 : -1) * len / 2); o.seeds.forEach((e, j) => e.position.y = (-.42 + j * .17) * len); };
    const row = (d, z) => { let x = -BL / 2; return d.map(v => { const q = [[x, z], [x + v, z]]; x += v; return q; }); };
    const triOf = (d, cz) => { const [a, b, c] = d, x = (a * a + c * c - b * b) / (2 * a), h = Math.sqrt(Math.max(.01, c * c - x * x)); const V = [[-a / 2, cz + h / 3 * 1.0], [a / 2, cz + h / 3], [-a / 2 + x, cz - h * 2 / 3]]; return [[V[0], V[1]], [V[1], V[2]], [V[2], V[0]]]; };
    const CUT = [1.45, 1.8, 1.55], LONG = [3.1, .95, .75];
    // where the dot is
    const MID = [1.6, 1.6, 1.6], keys = [[U(7), [1.6, 1.6, 1.6]], [w(7, 'dot') + .3, [1.0, 2.1, 1.7]], [w(7, 'distances'), [1.0, 2.1, 1.7]], [w(7, 'pieces') + .2, [1.0, 2.1, 1.7]], [w(7, 'always') + .2, [2.0, .9, 1.9]], [w(7, 'whole') + .1, [1.3, 2.2, 1.3]], [w(9, 'corner') - .3, [1.3, 2.2, 1.3]], [w(9, 'corner') + .3, [3.3, .8, .7]], [w(9, 'longer') - .1, [3.3, .8, .7]], [w(9, 'longer') + .4, [.7, 3.3, .8]], [w(9, 'half') , [.7, 3.3, .8]], [w(9, 'half') + .5, [.8, .7, 3.3]], [w(9, 'Only') - .2, [.8, .7, 3.3]], [w(9, 'Only') + .4, MID]];
    const dist = t => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const [a, x] = keys[i - 1], [b, y] = keys[i]; if (t >= b) v = y; else if (t > a) return mixD(x, y, (t - a) / (b - a)); else break; } return v; };
    const dot = G(S(.2, '#e8392f!', 0, 0, 0, 1), T(.28, .035, '#ffffff!', 0, 0, 0, 24).rx(PI / 2)); s.add(dot);
    const snap1 = w(2, '2') - .05, snap2 = w(2, 'places') + .15, L6 = U(6), N7 = U(7) - .2;
    s.my = { dist, snap1, snap2, N7 };
    s.sfx.push({ n: 'creak', t: snap1, g: .5 }, { n: 'creak', t: snap2, g: .5 }, { n: 'wrong', t: w(6, 'reach'), g: .35 }, { n: 'paper', t: N7, g: .4 }, { n: 'ding', t: w(9, 'middle#1'), g: .3 });
    const g = guest(s, 'w', { y: 730, h: 330, up: 1.3 });
    const bread = G(C(.075, .075, 1.0, '#e6ad55', 0, -.2, 0, 10), S(.078, '#c68a3c', 0, .8, 0, 1)); s.P.w.arms[0].h.add(bread);
    const bs = board(s, 'TWO SIGMA', 'Breadstick in three #511', 0, 5.0, -6.5, 5.2, 2.8, { bg: '#1c1014', frame: '#e8c27a' });
    orbit(s, [signKey(0, 5.0, -6.5, 5.2), [{ t: .95 }, { at: [0, 0, 0], az: 0, el: 64, h: 11.5, fov: 30 }, 1.8], [{ t: U(6) - .82 }, { at: [0, 0, .6], az: 0, el: 72, h: 11.2, fov: 30 }, 1.0], [{ t: U(7) - .3 }, { at: [0, 0, -.85], az: 0, el: 72, h: 17, fov: 30 }, 1.0]], .12);
    return t => {
      bs(t);
      // the napkin opens out
      const nq = eo((t - N7) / .6); nap.visible = nq > 0; nap.scale.set(Math.max(.01, nq), 1, Math.max(.01, nq)); nap.position.set(O[0] * (1 - nq), 0, O[1] * (1 - nq));
      let seg, show = [1, 1, 1];
      const whole = row(CUT, -.4), apart = [[0, -.22], [0, 0], [0, .22]];
      if (t < w(3, 'lay') - .2) { // whole, then snapped twice
        const g1 = eio((t - snap1) / .3), g2 = eio((t - snap2) / .3); seg = whole.map((q, i) => { const dx = i === 0 ? -.28 * g1 : i === 1 ? .28 * (1 - 1) : .28 * g2; const tilt = i === 1 ? .0 : (i ? .12 * g2 : -.12 * g1); return [[q[0][0] + dx, q[0][1] - tilt], [q[1][0] + dx, q[1][1] + tilt]]; });
      } else if (t < L6) { const k = eio((t - w(3, 'lay') + .2) / .9), T_ = triOf(CUT, 0), F_ = whole.map((q, i) => [[q[0][0] + [-.28, 0, .28][i], q[0][1]], [q[1][0] + [-.28, 0, .28][i], q[1][1]]]); seg = F_.map((q, i) => q.map((p, j) => [lerp(p[0], T_[i][j][0], k), lerp(p[1], T_[i][j][1] + .1, k)])); }
      else if (t < N7) { // one long piece, the other two swing in from its ends and can't meet
        const [a, b, c] = LONG, A = [-a / 2, .7], B_ = [a / 2, .7]; const sw = t < w(6, 'longer') ? 1 : 1 - eio((t - w(6, 'longer')) / Math.max(.6, w(6, 'reach') - w(6, 'longer'))); const th = lerp(.05, 1.25, sw);
        const T_ = [[A, B_], [B_, [B_[0] - b * cos(th), B_[1] - b * sin(th)]], [A, [A[0] + c * cos(th), A[1] - c * sin(th)]]];
        const k = eio((t - L6) / .7), F_ = triOf(CUT, 0); seg = F_.map((q, i) => q.map((p, j) => [lerp(p[0], T_[i][j][0], k), lerp(p[1], T_[i][j][1], k)])); }
      else { const d = dist(t), k = eio((t - N7) / .8), R_ = row(d, BZ1), a = [[-LONG[0] / 2, .7], [LONG[0] / 2, .7]]; const old = [a, [a[1], [a[1][0] - .95, .65]], [a[0], [a[0][0] + .75, .65]]]; seg = R_.map((q, i) => q.map((p, j) => [lerp(old[i][j][0], p[0], k), lerp(old[i][j][1], p[1], k)])); }
      P3.forEach((o, i) => lay(o, ...seg[i]));
      // the eating
      const q = g(t); bread.visible = q > 0;
      const d = dist(t), [x, z] = dotAt(d); dot.visible = t > w(7, 'dot') - .2 && t < U(11) - .4; dot.position.set(x, .2, z); dot.scale.setScalar(back(cl((t - w(7, 'dot') + .2) / .3)));
      const q4 = cl((t - w(8, '4') + .3) / .3);
      corners.forEach((o, i) => { const at = [w(9, 'corner') + .1, w(9, 'longer') + .2, w(9, 'half') + .3][i]; o.visible = t >= at && t < U(11); });
      centre.visible = t >= w(9, 'Only') && t < w(10, '1'); centreLit.visible = t >= w(10, '1');
    };
  },
  draw(k) {
    const { t, s, on, P, g } = k, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1].s, m = s.my;
    if (t < 2.0 || t > s.gst) return;
    const d = m.dist(t);
    if (t >= w(2, 'random') - .1 && t < w(3, 'lay') - .3) pill(k, 'random snaps', 540, P([0, .3, -1.3])[1], 'r', on('2@random', .3), 50);
    if (t >= w(3, 'triangle') && t < U(6)) pill(k, 'end to end', 540, P([0, .3, 1.5])[1], 'n', on('3@end', .3), 46);
    // half the stick
    if (t >= w(6, 'shorter') - .2 && t < m.N7) { const y = P([0, .3, 1.55]); k.dim([-1.2, .3, 1.55], [1.2, .3, 1.55], 'half', 'w', { k: on('6@half', .4), dy: 46, z: 46 }); if (t >= w(6, 'longer')) pill(k, 'longer than half', 540, P([0, .3, -.8])[1], 'r', on('6@longer', .3), 48); if (t >= w(6, 'reach') - .1) { const a = P([-.95, .3, .5]), b = P([.55, .3, .5]); k.arrow((a[0] + b[0]) / 2, a[1], a[0] + 20, a[1], 'r', 9); k.arrow((a[0] + b[0]) / 2, a[1], b[0] - 20, a[1], 'r', 9); pill(k, 'gap', (a[0] + b[0]) / 2, a[1] - 62, 'r', on('6@reach', .3), 46); } }
    if (t < m.N7 + .5) return;
    // the outline and its sides
    const V = (p, y = .12) => [p[0], y, p[1]];
    k.path([V(TA), V(TL), V(TR), V(TA)], '#8a7a5a', 7, { casing: null });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], AL = mid(TA, TL), AR = mid(TA, TR), LR = mid(TL, TR);
    if (t >= w(8, 'middles') - .1) k.path([V(AL), V(AR), V(LR), V(AL)], '#3a2a1c', 9, { k: cl((t - w(8, 'middles') + .1) / .9), casing: '#ffffff' });
    const p = dotAt(d), F_ = [foot(p, TL, TR), foot(p, TA, TR), foot(p, TA, TL)];
    const qd = on('7@distances', .5), long_ = d.findIndex(v => v > BL / 2 + .02);
    const showD = t >= w(7, 'distances') - .1 && t < U(8);
    if (showD || (t >= w(9, 'corner') && t < w(9, 'Only'))) F_.forEach((f, i) => { if (!showD && i !== long_) return; k.line(V(p, .2), V(f, .2), showD ? PC[i] : '#d9251c', 13, { k: showD ? qd : 1, casing: '#3a2a1c' }); });
    // each piece's colour and length, beside the stick
    let x = -BL / 2; d.forEach((v, i) => { const cx = x + v / 2; x += v; if (t < w(7, '3#2') - .2) return; const bad = v > BL / 2 + .02 && t >= w(9, 'corner'); if (bad) { const a = P([cx - v / 2, .3, BZ1 - .38]), b = P([cx + v / 2, .3, BZ1 - .38]); k.seg(a[0], a[1], b[0], b[1], 'r', 14); } });
    // half mark on the stick
    if (t >= w(9, 'corner')) { const a = P([0, .3, BZ1 - .3]), b = P([0, .3, BZ1 + .45]); k.seg(a[0], a[1], b[0], b[1], 'w', 8, { dash: [14, 10] }); k.dim([-BL / 2, .3, BZ1 + .45], [0, .3, BZ1 + .45], 'half', 'w', { dy: 48, z: 42 }); }
    if (t >= w(7, 'add') - .2 && t < U(8)) pill(k, 'always 1 whole stick', 540, P([0, .3, BZ1])[1] - 80, 'g', on('7@add', .3), 46);
    if (t >= w(8, '4') - .1 && t < U(9)) [[0, mid(AL, AR)], [1, mid(AL, LR)], [2, mid(AR, LR)]].length && [[TA, AL, AR], [TR, AR, LR], [TL, LR, AL], [AL, AR, LR]].forEach((q, i) => { const c = P(V([(q[0][0] + q[1][0] + q[2][0]) / 3, (q[0][1] + q[1][1] + q[2][1]) / 3], .15)); k.disc(String(i + 1), c[0], c[1], 40, '#f3c14a', { k: cl((t - w(8, '4') - i * .18) / .25) }); });
    if (t >= w(9, 'longer') && t < w(9, 'Only')) pill(k, 'too long', 850, P([0, .3, BZ1])[1] + 105, 'r', 1, 48);
    if (t >= w(9, 'Only') && t < U(10)) { const c = P(V(mid(AL, AR), .2)); pill(k, 'works', 900, c[1] + 40, 'n', on('9@Only', .3), 48); }
    if (t >= U(10)) { const c = P(V([0, TL[1] - BL / 4], .2)); pill(k, '1 of 4', 900, c[1] - 30, 'n', on('10@1', .3), 56); }
  },
});

// ------------------------------------------------------------------ 523 · two tickets. A fairground at night. Each share is a ride car on a tower, and its height is its price. The gold rail is £100
const PY = p => p * .05, AX = -2.2, BX_ = 2.2, Y100 = PY(100);
F.QQ523 = teased({
  skin: SK.night, n: 14, ask: 5, feats: ['Probability', 'Make a market', 'Interview questions'], mood: 'night', music: 'quirky*.5', cy: [820, 900, 700], y0: 1062, rowH: 52, rowZ: 43,
  look: { sun: [-.4, .7, .7], key: [1.1, 1.0, .95], sky: [.48, .46, .72], ground: [.28, .24, .38], bloom: .28, vig: .22, exp: 1.02, fog: [.14, .12, .3], fogn: 40, fogf: 120, fogm: .6 },
  headA: k => cl((k.t - 2.2) / .4),
  facts: [['2@£100', 'today', '£100', 'g'], ['3@fifty-fifty', 'odds', '50 : 50', 'b'], ['3@zero', 'interest', '0', 's'], ['4@£100', 'ticket: buy at', '£100', 'g']],
  work: [['9@£5', 'ticket A: ½ × £10 = {g|£5}'], ['10@£25', 'ticket B: ½ × £50 = {g|£25}'], ['11@swings', 'bigger swings, worth more']], answer: ['12@B', 'ticket B, 5 times as much'],
  cast: { t: ['s5 h:spiky/ginger t:hoodie/red l:navy f:white nomark', 0, 0, 0, { to: 'cam' }] },
  acts: { 13: 't:grin' },
  set(s) {
    const w = (n, q, o = 0) => s.wt(n, q) + o, U = n => s.u[n - 1].s;
    sky(s, [[0, '#2b2252'], [.4, '#4a3478'], [.52, '#b0648a'], [.62, '#453878'], [1, '#141338']]);
    s.add(B(60, .2, 60, '#2c2443', 0, -.2, 0, NC));
    // behind: a big wheel, striped tents and strings of bulbs
    const wheel = G(T(3.1, .08, '#4a3c80', 0, 0, 0, 40), T(2.5, .04, '#4a3c80', 0, 0, 0, 40), ...N(6, i => B(.06, 6.2, .06, '#43367a', 0, -3.1, 0).rz(i * PI / 6)), ...N(12, i => S(.13, ['#b89a5a', '#a86080', '#5a90b0'][i % 3], 3.1 * cos(i * TAU / 12), 3.1 * sin(i * TAU / 12), .1, 0))).at(-4, 2.4, -16); s.add(wheel);
    s.add(...[[-6, -8], [5.5, -9], [2.6, -14], [8, -5]].map(([x, z], i) => G(C(1.2, 1.2, 1.3, i % 2 ? '#c8485a' : '#3f7ab0', 0, 0, 0, 10), C(0, 1.5, 1.1, '#e8dcc8', 0, 1.3, 0, 10), S(.12, '#ffd66a!', 0, 2.5, 0, 0)).at(x, 0, z)));
    s.add(bake(N(30, i => [.12, .12, .12, i % 2 ? '#ffd66a!' : '#ff9ab0!', -7 + i * .48, 1.9 - .35 * abs(sin(i * PI / 6)), -5.5]), NC));
    // the two towers
    const tower = (x, c) => { const g = G(...[-1, 1].map(q => B(.1, 8.1, .1, '#cfd3e4', q * .3, 0, -.3)), ...N(16, i => B(.6, .05, .06, '#8e93b0', 0, .2 + i * .5, -.3)), B(1.2, .25, 1, shade(c, .7), 0, 0, -.2), S(.22, c + '!', 0, 8.25, -.3, 1)).at(x, 0, 0); s.add(g); return g; };
    tower(AX, '#4fb0ff'); tower(BX_, '#ff6a5a');
    const car = c => { const g = G(R(1.15, .42, .6, c, 0, -.21, 0, .12), R(1.0, .5, .14, shade(c, .7), 0, .05, -.28, .06), B(1.18, .07, .64, '#f4f1ec', 0, .18, 0), ...[-1, 1].map(q => S(.07, '#ffe9a0!', q * .42, -.06, .31, 1))); g.scale.setScalar(1.25); s.add(g); return g; };
    const cA = car('#2f86d8'), cB = car('#e0473c');
    // the £100 rail
    s.add(B(6.0, .07, .08, '#ffc845!', 0, Y100 - .035, .33));
    // little marks where each car can end up
    const mark = (x, p, c) => { const g = G(B(1.3, .07, .08, c, 0, -.035, 0)).at(x, PY(p), .36); s.add(g); return g; };
    const marks = [mark(AX, 110, '#bfe4ff!'), mark(AX, 90, '#bfe4ff!'), mark(BX_, 150, '#ffc2b8!'), mark(BX_, 50, '#ffc2b8!')];
    // what the ticket pays: a gold block standing on the rail
    const gold = x => { const g = G(B(.34, 1, .2, '#ffd257', 0, 0, 0)).at(x, Y100, .36); s.add(g); return g; }, gA = gold(AX + 1.1), gB = gold(BX_ - 1.1);
    const slices = N(4, i => { const o = B(.4, .035, .24, '#5a3a10', BX_ - 1.1, Y100 + PY(5) * (i + 1) - .017, .37); s.add(o); return o; });
    const bs = board(s, 'JPMORGAN', 'Two tickets #523', 0, 9.6, 0, 5.2, 2.8, { bg: '#10131f', frame: '#ffca45' });
    const tA = track([[w(2, '£90') - .45, 100], [w(2, '£90'), 90], [w(2, '£110') - .45, 90], [w(2, '£110'), 110], [w(2, 'Share#2') - .1, 110], [w(2, 'Share#2') + .3, 100],
      [w(4, 'lower') - .3, 100], [w(4, 'lower') + .2, 90], [U(5) - .2, 90], [U(5) + .2, 100],
      [w(8, '£110') - .4, 100], [w(8, '£110'), 110], [w(8, '£90') - .4, 110], [w(8, '£90'), 90], [w(9, "That's"), 90], [w(9, "That's") + .5, 100],
      [w(11, 'bigger'), 100], [w(11, 'bigger') + .5, 110], [w(11, 'more'), 90], [w(11, 'more') + .5, 100]]);
    const tB = track([[w(2, '£50') - .5, 100], [w(2, '£50'), 50], [w(2, '£150') - .5, 50], [w(2, '£150'), 150], [s.u[1].e, 150], [U(3) + .5, 100],
      [w(10, '£50') - .5, 100], [w(10, '£50'), 150], [w(10, 'nothing') - .4, 150], [w(10, 'nothing'), 50], [w(10, 'worth'), 50], [w(10, 'worth') + .5, 100],
      [w(11, 'bigger'), 100], [w(11, 'bigger') + .5, 150], [w(11, 'more'), 50], [w(11, 'more') + .6, 100]]);
    s.my = { tA, tB };
    s.sfx.push({ n: 'slideup', t: w(2, '£110') - .4, g: .3 }, { n: 'slidedown', t: w(2, '£50') - .5, g: .3 }, { n: 'coin', t: w(8, '£10'), g: .4 }, { n: 'coin', t: w(10, '£50'), g: .4 }, { n: 'bell', t: w(12, '5'), g: .4 });
    const g = guest(s, 't', { y: 870, h: 330, up: 1.3 });
    const stub = sign('TICKET B', .5, .26, { bg: '#ffd257', c: '#3a1810', font: 'InterX', d: .02 }); s.P.t.root.add(stub);
    orbit(s, [signKey(0, 9.6, 0, 5.2), [{ t: .95 }, { at: [0, 4.4, 0], az: 0, el: 4, h: 15.6, fov: 30 }, 1.8], [{ t: U(5) - .8 }, { at: [0, 4.7, 0], az: 0, el: 4, h: 15.8, fov: 30 }, 1.0], [{ t: U(7) - .82 }, { at: [0, 5.2, 0], az: 0, el: 4, h: 17, fov: 30 }, 1.0]], .15);
    return t => {
      bs(t); wheel.rotation.z = t * .08;
      cA.position.set(AX, PY(tA(t)), 0); cB.position.set(BX_, PY(tB(t)), 0);
      marks.forEach((o, i) => o.visible = t >= [w(2, '£110'), w(2, '£90'), w(2, '£150'), w(2, '£50')][i] - .05);
      // the gold block: the car's height above the rail, then halved into what the ticket is worth
      const h = (x, full, t0, half) => { let v = 0; if (t >= t0) v = Math.max(0, x - 100); if (t >= half) v = lerp(0, full / 2, eio((t - half) / .4)); return v; };
      let a = h(tA(t), 10, w(8, '£110') - .4, w(9, '£5') - .3), b = h(tB(t), 50, w(10, '£50') - .5, w(10, '£25') - .3);
      if (t >= w(8, '£90') - .4 && t < w(9, "That's")) a = Math.max(0, tA(t) - 100);
      if (t >= w(11, 'ticket') && t < s.u[10].e) { a = 5; b = 25; }
      for (const [o, v] of [[gA, a], [gB, b]]) { o.visible = v > .3; o.scale.y = Math.max(.01, PY(v)); }
      slices.forEach((o, i) => o.visible = t >= w(12, '5') - .2 + i * .12 && b > 24);
      const q = g(t); stub.visible = q > 0; stub.position.set(.3, 1.02, .42); stub.rotation.z = .12;
    };
  },
  draw(k) {
    const { t, s, on, P, g } = k, w = (n, q) => s.wt(n, q), U = n => s.u[n - 1].s, m = s.my;
    if (t < 2.0 || t > s.gst) return;
    const a = m.tA(t), b = m.tB(t);
    // what each tower is
    const name = (x, str, c) => { const p = P([x, PY(100), .4]); return p; };
    const tagAt = (x, p, str, c, q = 1, z = 46, dx = 0, dy = 0) => k.tag(str, [x, PY(p), .5], c, { k: q, z, dx, dy });
    const solo = t >= U(8) - .2 && t < U(10) - .2 ? 'A' : t >= U(10) - .2 && t < U(11) ? 'B' : null;
    const inA = solo !== 'B', inB = solo !== 'A';
    if (solo) { const c = P([solo === 'A' ? BX_ : AX, PY(100), 0]), q = cl((t - U(solo === 'A' ? 8 : 10) + .2) / .3); g.save(); g.globalAlpha *= q; g.translate(c[0], 690); g.scale(1, 2.1); const fade = g.createRadialGradient(0, 0, 0, 0, 0, 250); fade.addColorStop(0, 'rgba(14,10,40,.72)'); fade.addColorStop(.6, 'rgba(14,10,40,.6)'); fade.addColorStop(1, 'rgba(14,10,40,0)'); g.fillStyle = fade; g.fillRect(-250, -250, 500, 500); g.restore(); }
    for (const [x, p, str] of [[AX, a, 'A'], [BX_, b, 'B']]) k.tag(str, [x, PY(p) - .02, .5], 'w', { z: 52, plain: true });
    if (!solo) k.tag('£100', [0, PY(100), .5], 'g', { z: 46, dy: -38 });
    else tagAt(0, 100, '£100', 'g', 1, 44, 0, 38);
    // where each can finish
    const M_ = [[AX, 110, '£110', 'b', '2@£110', -1], [AX, 90, '£90', 'b', '2@£90', -1], [BX_, 150, '£150', 'r', '2@£150', 1], [BX_, 50, '£50', 'r', '2@£50', 1]];
    M_.forEach(([x, p, str, c, at, side], i) => { if (t < s.wt(2, at.slice(2)) - .05 || (i < 2 ? !inA : !inB)) return; const half = t >= w(3, 'fifty-fifty') && t < U(4); const q = cl((t - s.wt(2, at.slice(2)) + .05) / .25); tagAt(x + side * 1.15, p, str, c, q, 42, 0, p === 90 ? 22 : p === 110 ? -22 : 0); if (half) tagAt(x + side * 1.15, p, '½', 'w', on('3@fifty-fifty', .3), 42, 0, p > 100 ? -82 : 82); });
    // the ticket
    if (t >= w(4, 'ticket') - .1 && t < U(5) - .2) { const p = P([0, PY(128), .5]); if (t < w(4, 'lower')) pill(k, 'ticket: buy for £100', p[0], p[1], 'g', on('4@ticket', .3), 50); else { pill(k, "below £100: don't use it", p[0], p[1], 's', on('4@lower', .3), 48); const c = P([AX + 1.0, PY(a), .5]); if (t >= w(4, "don't")) k.cross(c[0], c[1], 40, 'r', on("4@don't", .35), 12); } }
    // the tempting answer
    if (t >= w(7, 'same') - .1 && t < U(8) - .2) { const p = P([0, PY(132), .5]); pill(k, 'same ticket?', p[0], p[1], 'w', on('7@same', .3), 52); if (t >= w(7, 'average')) { tagAt(AX + .9, 80, 'average £100', 'b', on('7@average', .3), 42); tagAt(BX_ - .9, 80, 'average £100', 'r', on('7@average', .3), 42); } }
    // ticket A
    const L = (x, p, str, c, q) => tagAt(x, p, str, c, q, 48);
    if (solo === 'A') { const X = 0;
      if (t >= w(8, '£10') - .1 && t < w(8, '£90') - .4) L(X, 113, 'pays £10', 'g', on('8@£10', .25));
      if (t >= w(8, 'use') - .1 && t < w(9, "That's")) L(X, 82, t >= w(8, 'nothing') - .1 ? 'pays £0' : "don't use it", 's', on('8@use', .25));
      if (t >= w(9, "That's")) { if (t < w(9, '£5') - .3) { L(X, 118, '½ the time £10', 'g', on("9@That's", .3)); if (t >= w(9, 'nothing') - .5) L(X, 110, '½ the time £0', 's', on('9@nothing', .3)); } else L(X, 106, 'worth £5', 'g', on('9@£5', .3)); } }
    if (solo === 'B') { const X = -.1;
      if (t >= w(10, '£50') - .1 && t < w(10, 'nothing') - .4) L(X, 135, '½: pays £50', 'g', on('10@£50', .25));
      if (t >= w(10, 'nothing') - .1 && t < w(10, '£25') - .3) L(X, 72, '½: pays £0', 's', on('10@nothing', .25));
      if (t >= w(10, '£25') - .1) L(X, 116, 'worth £25', 'g', on('10@£25', .3)); }
    if (t >= U(11)) {
      if (t < U(12) - .1) { const p = P([0, PY(70), .5]); if (t >= w(11, 'worst') - .2) pill(k, 'worst a ticket pays: £0', p[0], p[1], 's', on('11@worst', .3), 46); if (t >= w(11, 'bigger')) { k.dim([AX + 1.1, PY(90), .5], [AX + 1.1, PY(110), .5], '', 'b', { k: on('11@bigger', .4) }); k.dim([BX_ - 1.1, PY(50), .5], [BX_ - 1.1, PY(150), .5], '', 'r', { k: on('11@bigger', .4) }); } if (t >= w(11, 'worth')) { const q = P([0, PY(143), .5]); pill(k, 'bigger swing, more worth', q[0], q[1], 'g', on('11@worth', .3), 46); } }
      else { L(AX, 112, '£5', 'g', 1); L(BX_, 132, '£25', 'g', 1); if (t >= w(12, '5')) { const q = P([0, PY(143), .5]); pill(k, '5 × £5 = £25', q[0], q[1], 'g', on('12@5', .3), 56); } }
    }
  },
});
export default F;
// VARY only moves labels here, not the scene, so the mirrored version is drawn together with the others (kit/vary.py own_mirror)
