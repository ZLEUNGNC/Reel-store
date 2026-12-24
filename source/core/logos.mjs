// Firm logos on merch, signs and labels. Turned on with LOGOS=1.
// Masks live in assets/logos/<KEY>.png (white artwork, alpha = ink) and are printed in the
// lettering colour of whatever they sit on, so they behave like the firm names they replace.
import { loadImage, createCanvas } from '@napi-rs/canvas';
import fs from 'node:fs'; import { fileURLToPath } from 'node:url';

const DIR = fileURLToPath(new URL('../assets/logos/', import.meta.url));
export const norm = t => String(t || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
const ALIAS = {
  IMC: 'IMCTRADING', SUSQUEHANNA: 'SIG', SIGSUSQUEHANNA: 'SIG', HRT: 'HUDSONRIVERTRADING', GOLDMAN: 'GOLDMANSACHS',
  QRT: 'QUBERESEARCHTECHNOLOGIES', QUBERESEARCHTECHNOLOGIESQRT: 'QUBERESEARCHTECHNOLOGIES', DESHAWCO: 'DESHAW',
  JUMP: 'JUMPTRADING', XTX: 'XTXMARKETS', MCKINSEY: 'MCKINSEYCOMPANY', JPMORGAN: 'JPMORGANCHASE',
  AKUNA: 'AKUNACAPITAL', JS: 'JANESTREET', BOFA: 'BANKOFAMERICA', BAIN: 'BAINCOMPANY', ROTHSCHILD: 'ROTHSCHILDCO',
  SQUAREPOINT: 'SQUAREPOINTCAPITAL', RENAISSANCE: 'RENAISSANCETECHNOLOGIES', TOWER: 'TOWERRESEARCHCAPITAL',
  VIRTU: 'VIRTUFINANCIAL', MAVEN: 'MAVENSECURITIES',
  JANEST: 'JANESTREET', CIVIL: 'CIVILSERVICE', HUDSONRIVER: 'HUDSONRIVERTRADING', FLOW: 'FLOWTRADERS', SHAW: 'DESHAW',
};
const ON = process.env.LOGOS !== '0';   // logos on by default; LOGOS=0 turns them off
const LOGOS = {};
if (ON && fs.existsSync(DIR)) {
  for (const f of fs.readdirSync(DIR)) if (f.endsWith('.png')) LOGOS[f.slice(0, -4)] = await loadImage(DIR + f);
}
export const logoFor = t => {
  if (!ON || !t) return null;
  const k = norm(t);
  const L = LOGOS[ALIAS[k] || k] || null;
  if (globalThis.__AUD) globalThis.__AUD.push([String(t), L ? (ALIAS[k] || k) : null]);   // audit hook, inert in normal runs
  return L;
};

// tinted copies, cached by image, colour and size
const cache = new WeakMap();
function tinted(img, c, dw, dh) {
  let m = cache.get(img); if (!m) cache.set(img, m = new Map());
  const k = `${c}|${dw}x${dh}`; let cv = m.get(k);
  if (!cv) {
    cv = createCanvas(dw, dh); const q = cv.getContext('2d');
    q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high';
    q.drawImage(img, 0, 0, dw, dh);
    q.globalCompositeOperation = 'source-in'; q.fillStyle = c; q.fillRect(0, 0, dw, dh);
    m.set(k, cv);
  }
  return cv;
}
// fit the logo inside x,y,w,h (scaled by fill), centred; returns the drawn width and height
export function drawLogo(g, img, x, y, w, h, c = '#ffffff', fill = .9) {
  const k = Math.min(w * fill / img.width, h * fill / img.height);
  const dw = Math.max(1, Math.round(img.width * k)), dh = Math.max(1, Math.round(img.height * k));
  g.drawImage(tinted(img, c, dw, dh), x + (w - dw) / 2, y + (h - dh) / 2);
  return [dw, dh];
}
// size the logo would take at a given height, capped to a width
export function logoSize(img, hgt, maxW = 1e9) {
  let dh = hgt, dw = img.width * hgt / img.height;
  if (dw > maxW) { dh = dh * maxW / dw; dw = maxW; }
  return [Math.round(dw), Math.round(dh)];
}
