import fs from 'node:fs';
// Which quant reel is in which file. Later files win, so a reel rebuilt on core/lesson.mjs replaces its old version.
const load = async (id, f) => { try { return [id, (await import(`./styles/${f}.mjs`)).default]; } catch (e) { if (process.env.STYLE_DEBUG || e.code !== 'ERR_MODULE_NOT_FOUND') throw e; return null; } };
// 2D styles (kept so the finished ones can be drawn again; new reels are 3D only)
const flat2d = Object.fromEntries((await Promise.all([['QQ53', 'notebook'], ['QQ424', 'pixel'], ['QQ109', 'comic'], ['QQ224', 'terminal'], ['QQ97', 'papercut'], ['QQ392', 'neon'], ['QQ411', 'noir'], ['QQ19', 'vase'], ['QQ82', 'poster'], ['QQ41', 'clay'], ['QQ196', 'chat'], ['QQ496', 'news'], ['QQ127', 'snow'], ['QQ423', 'crayon'], ['QQ13', 'storybook'], ['QQ229', 'vase3d'], ['QQ42', 'comic3d'], ['QQ96', 'terminal3d'], ['QQ218', 'paper3d'], ['QQ201', 'noir3d'], ['QQ9', 'poster3d'], ['QQ168', 'chat3d']].map(q => load(...q)))).filter(Boolean));
// 3D formats: the first normal ones are in quant3.mjs. Everything else is in formats/, any number of files, each holding { QQ41: ..., QQ227: ... }.
// A file with a mistake in it is skipped with a message, so it can't stop the reels in the other files
const files = ['./quant3.mjs', ...fs.readdirSync(new URL('./formats/', import.meta.url)).filter(f => f.endsWith('.mjs')).sort().map(f => `./formats/${f}`)];
const now = []; for (const f of files) try { now.push((await import(f)).default || {}); } catch (e) { console.error(`SKIPPED ${f}: ${String(e.stack || e).split('\n').slice(0, 4).join(' | ')}`); }
export default Object.assign(flat2d, ...now);
