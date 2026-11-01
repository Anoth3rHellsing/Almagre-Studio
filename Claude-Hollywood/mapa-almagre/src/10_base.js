/* =====================================================================
   MAPA DE ALMAGRE · EL DATAPAD DE RAMIRO · utilidades de píxel
   Todo se dibuja en píxeles enteros sobre lienzos pequeños (el mundo: 640×360; las fotos: 128×80)
   y se amplía sin suavizado. «pen(g)» elige el lienzo; R, P, E, L, D dibujan en él.
   ===================================================================== */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, k) => a + (b - a) * k;
function mRng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash1 = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function lienzo(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; }
const PEN = { g: null };
const pen = g => { PEN.g = g; return g; };
function R(x, y, w, h, c) { PEN.g.fillStyle = c; PEN.g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function P(x, y, c) { PEN.g.fillStyle = c; PEN.g.fillRect(Math.round(x), Math.round(y), 1, 1); }
/* elipse llena, fila a fila */
function E(cx, cy, rx, ry, c) { for (let y = -ry; y <= ry; y++) { const k = 1 - (y / (ry + .5)) ** 2; if (k <= 0) continue; const h = Math.round(rx * Math.sqrt(k)); R(cx - h, cy + y, h * 2 + 1, 1, c); } }
/* contorno de elipse (aprox.) */
function Eo(cx, cy, rx, ry, c) { for (let a = 0; a < 6.283; a += 1 / Math.max(rx, ry) / 1.5) P(cx + Math.round(Math.cos(a) * rx), cy + Math.round(Math.sin(a) * ry), c); }
/* línea de Bresenham (dash: [on, off] opcional) */
function L(x0, y0, x1, y1, c, dash) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy, i = 0;
  for (;;) { if (!dash || i % (dash[0] + dash[1]) < dash[0]) P(x0, y0, c); i++; if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
/* tramado a cuadros: dos colores alternos */
function D(x, y, w, h, c1, c2) { R(x, y, w, h, c1); for (let j = 0; j < h; j++) for (let i = (j + x + y) & 1; i < w; i += 2) P(x + i, y + j, c2); }
/* motas sueltas */
function N(x, y, w, h, cols, dens, rnd) { const n = Math.round(w * h * dens); for (let i = 0; i < n; i++) P(x + Math.floor(rnd() * w), y + Math.floor(rnd() * h), cols[Math.floor(rnd() * cols.length)]); }
/* degradado vertical en bandas tramadas (cielos) */
function bandas(x, y, w, h, c1, c2, n = 5) { const a = hex3(c1), b = hex3(c2);
  for (let k = 0; k < n; k++) { const y0 = y + Math.round(h * k / n), y1 = y + Math.round(h * (k + 1) / n), m = k / (n - 1 || 1);
    const col = rgb(a.map((v, i) => lerp(v, b[i], m))); R(x, y0, w, y1 - y0, col);
    if (k < n - 1) { const nx = rgb(a.map((v, i) => lerp(v, b[i], (k + 1) / (n - 1)))); for (let i = (y1 - 1) & 1; i < w; i += 2) P(x + i, y1 - 1, nx); } } }
const hex3 = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const rgb = a => `rgb(${a.map(v => Math.round(v)).join(',')})`;
const tono = (h, k) => rgb(hex3(h).map(v => clamp(v * k, 0, 255)));
/* ---------- la letra de 3×5 (rótulos pintados dentro del mundo y de las fotos) ---------- */
const FONT35 = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011',
  H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010',
  P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101',
  X: '101101010101101', Y: '101101010010010', Z: '111001010100111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001',
  5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110', '.': '000000000000010', '-': '000000111000000', '!': '010010010000010',
  '·': '000000010000000', "'": '010010000000000', '/': '001001010100100', '%': '101001010100101', '?': '110001010000010', ':': '000010000010000', '+': '000010111010000', '°': '010101010000000' };
const QUITA_TILDE = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ñ': 'N', 'Ü': 'U', 'º': '°' };
const txtW = s => s.length * 4 - 1;
function TXT(s, x, y, c, sombra) { s = s.toUpperCase();
  if (sombra) TXT(s, x + 1, y + 1, sombra);
  let cx = Math.round(x); for (const ch0 of s) { const ch = QUITA_TILDE[ch0] || ch0, f = FONT35[ch];
    if (f) for (let i = 0; i < 15; i++) if (f[i] === '1') P(cx + i % 3, y + Math.floor(i / 3), c); cx += 4; } }
const TXTc = (s, cx, y, c, sombra) => TXT(s, Math.round(cx - txtW(s) / 2), y, c, sombra);
/* un personaje del elenco, con los pies en (x, pie); flip = mirando a la izquierda */
function SPR(id, o, x, pie, flip) { const c = elencoCanvas(id, o || {}), g = PEN.g;
  let bot = c.height; const gr = c.grid; while (bot > 1 && gr[bot - 1].every(ch => ch === '.')) bot--;
  const x0 = Math.round(x - c.width / 2), y0 = Math.round(pie - bot);
  if (flip) { g.save(); g.translate(x0 + c.width, y0); g.scale(-1, 1); g.drawImage(c, 0, 0); g.restore(); } else g.drawImage(c, x0, y0); }
/* árboles y matas (el mundo y las fotos los comparten) */
const VERDES = { o: '#1f4a34', d: '#2f6e3e', m: '#3f8a4a', l: '#6fb35a', h: '#a6d36a' };
function arbol(x, y, r, rnd, pal = VERDES) { R(x - 1, y, 2, Math.max(2, r >> 1), '#5a3b26');
  E(x, y - r + 1, r, r, pal.o); E(x, y - r + 1, r - 1, r - 1, pal.d); E(x - 1, y - r, r - 2, r - 2, pal.m);
  if (r > 2) { E(x - Math.round(r / 3), y - r - Math.round(r / 3), Math.max(1, r - 4), Math.max(1, r - 4), pal.l); P(x - Math.round(r / 2), y - r - Math.round(r / 2), pal.h); }
  if (rnd && r > 3) for (let i = 0; i < r; i++) P(x + Math.round((rnd() - .5) * r * 1.4), y - r + Math.round((rnd() - .5) * r * 1.4), rnd() < .5 ? pal.l : pal.o); }
function palmera(x, y, h) { for (let i = 0; i < h; i++) P(x + Math.round(Math.sin(i / h * 1.4) * 2), y - i, i % 2 ? '#7a5634' : '#93693f');
  const tx = x + Math.round(Math.sin(1.4) * 2), ty = y - h;
  for (const [dx, dy] of [[-4, 1], [-3, -1], [3, -1], [4, 1], [-2, 2], [2, 2], [0, -2]]) L(tx, ty, tx + dx, ty + dy, '#3f8a4a');
  P(tx - 4, ty + 2, '#2f6e3e'); P(tx + 4, ty + 2, '#2f6e3e'); P(tx, ty, '#6fb35a'); }
function pino(x, y, h, nieve) { R(x, y - 1, 1, 2, '#4a3020'); for (let i = 0; i < h; i++) { const w = Math.round((i + 1) * .45); R(x - w, y - h + i - 1, w * 2 + 1, 1, i % 3 === 0 ? '#1f4a34' : '#2a5f3e'); }
  if (nieve) { P(x, y - h - 1, '#f2f6ff'); R(x - 1, y - h + 2, 3, 1, '#e6eefc'); } }
