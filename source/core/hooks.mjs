// QQ501H, NB03H ... : a reel's own scene with the new hook and CTA from reels/vary_hooks.txt (kit/vary.py, variation 4)
import { readFileSync } from 'node:fs';
export const hooks = D => { for (const s of JSON.parse(readFileSync(new URL('../reels/scripts.json', import.meta.url), 'utf8'))) { const b = /^(\w+\d[AB]?)H$/.exec(s.id); if (!b || !D[b[1]]) continue; D[s.id] = { ...D[b[1]], ...(s.chips ? { feats: s.chips } : {}), ...(s.over ? { title: s.over.replace(/\|/g, '\n') } : {}) }; } return D; };
