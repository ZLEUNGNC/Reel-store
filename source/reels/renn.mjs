// Renn reels (RN..): "In this town, you never ... Renn." Every file in reels/renn/ holds one reel's scene, { RN01: {...} }. Files starting with _ are shared bits, not scenes.
import fs from 'fs';
const files = fs.readdirSync(new URL('./renn/', import.meta.url)).filter(f => f.endsWith('.mjs') && !f.startsWith('_')).sort();
const D = {}; for (const f of files) Object.assign(D, (await import(`./renn/${f}`)).default);
export default D;
