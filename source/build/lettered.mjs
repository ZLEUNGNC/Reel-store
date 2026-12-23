// node build/lettered.mjs ID ID ... : which reels had a firm's name on something worn or carried
import { Show, scripts, timing, K, X } from '../core/player.mjs'; import { HIT } from '../core/pal.mjs';
const SC = scripts(), D = {}; const out = [], none = [];
for (const id of process.argv.slice(2)) { D[id[0]] ??= (await import(`../reels/def_${id[0]}.mjs`)).default; X.reset(0, 0); K.resetCaches(); HIT.n = 0; try { const s = new Show(id, D[id[0]][id], SC[id], timing(id)); s.posePeople(.1); s.holds(.1); s.tick(.1, s.ctl(.1)); const u8 = new Uint8Array(1080 * 1920 * 4); if (process.env.DRAW) s.frame(.5, u8, null); } catch (e) { console.log(id, 'ERR', e.message); } (HIT.n ? out : none).push(id); }
console.log('LETTERED', out.length, out.join(' ')); console.log('NONE', none.length, none.join(' '));
