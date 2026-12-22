/* =====================================================================
   MUNDO · PÍXEL. Las texturas de la casa pasadas a pixel art (paleta corta y tramado de Bayer, como los mundos de SKI) y el pincel de píxeles
   para dibujar piezas nuevas. FILM.pixel = cm por píxel (2.6, el de los sprites de SKI); 0 deja los materiales pintados, como en Ramiro Lagos.
   ===================================================================== */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - .47), trama = (x, y) => BAYER[(y & 3) * 4 + (x & 3)];
const cmPixel = () => (typeof FILM !== 'undefined' && FILM.pixel !== undefined ? FILM.pixel : 2.6);
/* rampa de n colores alrededor de un color: sombras hacia el azul, luces hacia el ámbar */
function rampa(c, n = 5, k = 1) { return [...Array(n)].map((_, i) => { const u = i / (n - 1) * 2 - 1; return (u < 0 ? mixc(c, [26, 22, 48], -u * .62 * k) : mixc(c, [255, 240, 206], u * .5 * k)).map(Math.round); }); }
const deRampa = (R_, v, x, y) => R_[clamp(Math.floor(clamp(v, 0, .999) * R_.length + trama(x, y) * .95), 0, R_.length - 1)];
/* textura pintada {c, w, h} → la misma en pixel art. o.n colores (12) · o.fuerza del tramado (18) · o.contraste (1.35) */
function pixela(T, cm = cmPixel(), o = {}) {
  if (!cm) return T; const w = Math.max(2, Math.round(T.w / cm)), h = Math.max(2, Math.round(T.h / cm)), m = mk(w, h), g = m.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(T.c, 0, 0, w, h); const im = g.getImageData(0, 0, w, h), d = im.data, N = w * h, n = o.n ?? 12, kc = o.contraste ?? 1.35, md = [0, 0, 0];
  for (let i = 0; i < N; i++) for (let e = 0; e < 3; e++) md[e] += d[i * 4 + e] / N; const cl = (i, e) => md[e] + (d[i * 4 + e] - md[e]) * kc, paso = Math.max(1, Math.floor(N / 900)), S = []; for (let i = 0; i < N; i += paso) if (d[i * 4 + 3] > 128) S.push([cl(i, 0), cl(i, 1), cl(i, 2)]); if (!S.length) return T;
  const lum = c => c[0] * .3 + c[1] * .59 + c[2] * .11; S.sort((a, b) => lum(a) - lum(b)); let P = [...Array(n)].map((_, i) => S[Math.floor((i + .5) / n * S.length)].slice()); const cerca = c => { let b = 0, bd = 1e9; for (let k = 0; k < P.length; k++) { const p = P[k], q = (c[0] - p[0]) ** 2 * .3 + (c[1] - p[1]) ** 2 * .59 + (c[2] - p[2]) ** 2 * .3; if (q < bd) { bd = q; b = k; } } return b; };
  for (let v = 0; v < 5; v++) { const A = P.map(() => [0, 0, 0, 0]); for (const s of S) { const a = A[cerca(s)]; a[0] += s[0]; a[1] += s[1]; a[2] += s[2]; a[3]++; } P = P.map((p, k) => A[k][3] ? A[k].slice(0, 3).map(x => x / A[k][3]) : p); }
  const F = o.fuerza ?? 18; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x, b = trama(x, y) * F, p = P[cerca([cl(i, 0) + b, cl(i, 1) + b, cl(i, 2) + b])]; d[i * 4] = p[0]; d[i * 4 + 1] = p[1]; d[i * 4 + 2] = p[2]; d[i * 4 + 3] = d[i * 4 + 3] > 110 ? 255 : 0; } g.putImageData(im, 0, 0);
  const k = Math.max(1, Math.min(4, Math.floor(2200 / Math.max(w, h)))), c = grande(m, k); return { c, g: c.getContext('2d'), w: T.w, h: T.h, d: c.width / T.w, px: m };
}
/* =====================================================================
   PINCEL DE PÍXELES: new Px(ancho, alto) en píxeles, y hacia abajo. Sombrea con una rampa y luz de arriba a la izquierda.
     bola(cx, cy, rx, ry, rampa) · rect(x, y, w, h, rampa, v) · linea(x0, y0, x1, y1, color, grosor) · pon(x, y, color) · contorno() · acaba(cell, pie) → pieza
   ===================================================================== */
class Px {
  constructor(w, h) { this.w = Math.ceil(w); this.h = Math.ceil(h); this.d = new Array(this.w * this.h).fill(null); this.b = null; }
  pon(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  lee(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[Math.round(y) * this.w + Math.round(x)] : null; }
  /* volumen elíptico. o.y1: corta por abajo · o.mota(x, y): suma al valor de luz (hojas, vetas) */
  bola(cx, cy, rx, ry, R_, o = {}) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) { if (o.y1 !== undefined && y > o.y1) break; for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x - cx) / rx, v = (y - cy) / ry, q = u * u + v * v; if (q > 1) continue; this.pon(x, y, deRampa(R_, .5 - u * .22 - v * .42 + (1 - q) * .12 + (o.mota ? o.mota(x, y) : 0), x, y)); } } return this; }
  /* v: luz 0…1, número o función (x, y) */
  rect(x0, y0, w, h, R_, v = .5) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) this.pon(x0 + x, y0 + y, Array.isArray(R_[0]) ? deRampa(R_, typeof v === 'function' ? v(x, y) : v, x0 + x, y0 + y) : R_); return this; }
  linea(x0, y0, x1, y1, c, g = 1) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)); for (let i = 0; i <= n; i++) for (let k = 0; k < g; k++) { const x = lerp(x0, x1, i / n), y = lerp(y0, y1, i / n); Math.abs(x1 - x0) > Math.abs(y1 - y0) ? this.pon(x, y + k, c) : this.pon(x + k, y, c); } return this; }
  /* lo que da luz propia (cristal, bombilla, ventana): se ve encendido de noche. luce(x, y, color) o luce(x, y, w, h, color) */
  luce(x, y, w, h, c) { if (c === undefined) { c = w; w = h = 1; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.luz1(x + i, y + j, c); return this; }
  luz1(x, y, c) { this.pon(x, y, c); (this.b ||= []).push([Math.round(x), Math.round(y), c]); return this; }
  contorno(c = [30, 24, 28]) { const o = this.d.slice(); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!this.lee(x, y) && ((x > 0 && this.lee(x - 1, y)) || (x < this.w - 1 && this.lee(x + 1, y)) || (y > 0 && this.lee(x, y - 1)) || (y < this.h - 1 && this.lee(x, y + 1)))) o[y * this.w + x] = c; this.d = o; return this; }
  lienzo(L) { const c = mk(this.w, this.h), g = c.getContext('2d'), im = g.createImageData(this.w, this.h); const p = (i, q) => { im.data[i * 4] = q[0]; im.data[i * 4 + 1] = q[1]; im.data[i * 4 + 2] = q[2]; im.data[i * 4 + 3] = q[3] ?? 255; }; if (L) for (const [x, y, q] of L) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) p(y * this.w + x, q); } else this.d.forEach((q, i) => q && p(i, q)); g.putImageData(im, 0, 0); return c; }
  /* → pieza medida como un sprite. pie: [columna, fila] del apoyo (por defecto, centro abajo) */
  acaba(cell = 2.6, pie) { const q = { c: this.lienzo(), cell, pie: pie || [this.w / 2, this.h] }; q.caja = [-q.pie[0] * cell, (q.pie[1] - this.h) * cell, (this.w - q.pie[0]) * cell, q.pie[1] * cell]; if (this.b) q.brillo = this.lienzo(this.b); return q; }
}
/* =====================================================================
   MATERIALES: M.ladrillo({c, w, h…}) → lo que entiende el motor (textura en 2D, material con relieve en 2.5D). w, h en cm: el trozo que se repite
   ===================================================================== */
const MCACHE = new Map(), RECETAS = {
  ladrillo: [() => matBrick, 420, 300, { relieve: -.5, rug: .92 }], yeso: [() => matPlaster, 420, 300, { relieve: .12, rug: .95 }], madera: [() => (w, h, o) => matWood(w, h, { plank: 16, ...o }), 260, 128, { relieve: .1, rug: .62 }], parque: [() => matParquet, 420, 420, { relieve: .1, rug: .42 }],
  hormigon: [() => matConcrete, 480, 480, { relieve: .15, rug: .9 }], asfalto: [() => (w, h, o) => matAsphalt(w, h, { line: false, ...o }), 500, 500, { relieve: .2, rug: .85 }], hidraulica: [() => matHydraulic, 240, 240, { rug: .35 }], marmol: [() => matMarble, 300, 300, { rug: .18 }],
  grava: [() => matGravel, 420, 420, { relieve: .7, rug: 1 }], cesped: [() => matGrass, 500, 500, { relieve: .8, rug: 1 }], acero: [() => matSteel, 200, 200, { rug: .32, brillo: 3 }], barro: [() => matQuarry, 240, 240, { rug: .6 }], adoquin: [() => matCobble, 420, 420, { relieve: .9, rug: .8 }],
  arena: [() => matSand, 520, 520, { relieve: .5, rug: 1 }], tablones: [() => matBoardwalk, 420, 300, { relieve: .5, rug: .85 }], teja: [() => matRoofTiles, 360, 300, { relieve: 1.4, rug: .85 }], papel: [() => matWallpaper, 300, 300, { rug: .95 }], azulejo: [() => matTile, 240, 240, { rug: .25 }],
  chapa: [() => matMetalPanel, 300, 300, { relieve: .2, rug: .45, brillo: 2 }], terciopelo: [() => matVelvet, 200, 300, { rug: 1, suave: .4 }], silleria: [() => matAshlar, 420, 300, { relieve: .5, rug: .9 }],
  liso: [() => (w, h, o) => { const T = tex(w, h, 1), c = o.c || [200, 190, 170]; T.g.fillStyle = cssc(c); T.g.fillRect(0, 0, w, h); for (let i = 0; i < w * h / 160; i++) { T.g.fillStyle = cssc(shc(c, (hsh(i, 4) - .5) * .28)); T.g.fillRect(hsh(i, 1) * w, hsh(i, 2) * h, 5, 3); } return T; }, 200, 200, { rug: .9 }],
};
const M = Object.fromEntries(Object.entries(RECETAS).map(([nm, [f, w, h, base]]) => [nm, (o = {}) => { const k = nm + JSON.stringify(o) + cmPixel(); if (MCACHE.has(k)) return MCACHE.get(k); pigmentos(); const { w: w1 = w, h: h1 = h, ...r } = o, m = creaMat(pixela(f()(w1, h1, r)), { ...base, ...r }); m.nom = nm; MCACHE.set(k, m); return m; }]));
/* tu propia textura en cm: M.pinta(w, h, (g, w, h) => …) y sale pixelada como las demás */
/* nieve en el suelo: p.suelo({…, mat: M.nieve()}) */
M.nieve = (o = {}) => M.arena({ c: [214, 224, 242], ...o });
M.pinta = (w, h, f, o = {}) => { pigmentos(); const T = tex(w, h, 1.6); f(T.g, w, h); return creaMat(pixela(T, o.cm ?? cmPixel(), { fuerza: 10, contraste: 1, ...o }), { repite: false, ...o }); };
