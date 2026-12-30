// Scenes kept one reel per file in a folder: reels/<name>/<ID>.mjs, each exporting default { ID: {...} }. Files starting with _ are shared bits, not scenes.
import fs from 'fs';
export const folder = async name => {
  const dir = new URL(`./${name}/`, import.meta.url); if (!fs.existsSync(dir)) return {};
  const D = {}; for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort()) Object.assign(D, (await import(`./${name}/${f}`)).default);
  return D;
};
