/* =====================================================================
   SKI · CAPÍTULO 12 · LA INTEGRACIÓN: lo que se arregla al juntar las piezas (prefijo ig12 / IG12_). Va después de todas las escenas y antes del montaje.
   Nada de esto cambia un dibujo, salvo donde se dice.
   ===================================================================== */

/* ---------- 1 · EL CONTORNO DE LOS SPRITES (como en el 11): las mismas funciones de ../../src/ski.js y ../../src/10_reparto.js, sin crear listas en cada celda ---------- */
const IG12_A_SK = new Int16Array(256), IG12_Z_SK = new Int16Array(256);   /* de cada fila, la primera y la última celda pintadas (vacía: 999, -1) */
skiOutline = function (g) { const o = new Array(SKI_H), A = IG12_A_SK, Z = IG12_Z_SK, w = SKI_W;
  for (let y = 0; y < SKI_H; y++) { const r = g[y]; let x = 0; while (x < w && r[x] === '.') x++; if (x === w) { A[y] = 999; Z[y] = -1; } else { A[y] = x; x = w - 1; while (r[x] === '.') x--; Z[y] = x; } }
  for (let y = 0; y < SKI_H; y++) { const r = g[y], a = g[y - 1], b = g[y + 1], q = o[y] = r.slice(); let x0 = A[y] - 1, x1 = Z[y] + 1; if (a) { x0 = Math.min(x0, A[y - 1]); x1 = Math.max(x1, Z[y - 1]); } if (b) { x0 = Math.min(x0, A[y + 1]); x1 = Math.max(x1, Z[y + 1]); }
    if (x0 < 0) x0 = 0; if (x1 > w - 1) x1 = w - 1;
    for (let x = x0; x <= x1; x++) { if (r[x] !== '.') continue; let c = r[x + 1]; if (c && c !== '.' && c !== 'K') { q[x] = 'K'; continue; } c = r[x - 1]; if (c && c !== '.' && c !== 'K') { q[x] = 'K'; continue; }
      if (b) { c = b[x]; if (c && c !== '.' && c !== 'K') { q[x] = 'K'; continue; } } if (a) { c = a[x]; if (c && c !== '.' && c !== 'K') q[x] = 'K'; } } }
  return o; };
skiStamp = function (dst, src, dx = 0, dy = 0) { for (let y = 0; y < SKI_H; y++) { const r = src[y], q = dst[y + dy]; if (!q) continue; for (let x = 0; x < SKI_W; x++) { const c = r[x]; if (c !== '.' && q[x + dx] !== undefined) q[x + dx] = c; } } };
repContornoSK = function (g, ring = 'K') { const h = g.length, w = g[0].length, o = new Array(h); o.ox = g.ox; o.oy = g.oy;
  for (let y = 0; y < h; y++) { const r = g[y], a = g[y - 1], b = g[y + 1], q = o[y] = r.slice();
    for (let x = 0; x < w; x++) { if (r[x] !== '.') continue; let c = r[x + 1]; if (c && c !== '.' && c !== ring) { q[x] = ring; continue; } c = r[x - 1]; if (c && c !== '.' && c !== ring) { q[x] = ring; continue; }
      if (b) { c = b[x]; if (c && c !== '.' && c !== ring) { q[x] = ring; continue; } } if (a) { c = a[x]; if (c && c !== '.' && c !== ring) q[x] = ring; } } }
  return o; };
repEstampaSK = function (dst, src) { const w = src[0].length; for (let y = 0; y < src.length; y++) { const r = src[y], q = dst[y]; if (!q) continue; for (let x = 0; x < w; x++) { const c = r[x]; if (c !== '.' && q[x] !== undefined) q[x] = c; } } };

/* ---------- 2 · LOS BOCADILLOS DE LOS PRIMEROS PLANOS DE DOÑA CALMA (esto sí se ve): se arriman a la izquierda, sobre la concha, y se estrechan, para dejar libre la boca.
   [segundo de la línea, ancho en unidades (el de siempre: 205)]. En vertical no se toca ---------- */
const IG12_LADO_SK = [[274.13, 170], [303.9, 170], [333.55, 170], [347.39, 170], [385.32, 190], [799.31, 170], [830.16, 170], [837.94, 170]];
for (const [seg, an] of IG12_LADO_SK) { const d = DLG.find(q => Math.abs(q.t - seg) < .02); if (d) d.estrecho = an; else console.warn('integración: no hay línea en ' + seg); }
/* bocDraw centra siempre: aquí se corre entero, sumando el desplazamiento a cada setTransform mientras dura el dibujo */
const ig12BocSK = bocDraw, ig12MedidaSK = bocMedida;
function ig12ConAnchoSK(an, f) { bocMedida = () => { const M = ig12MedidaSK(); return { ...M, wu: Math.min(M.wu, an) }; }; try { return f(); } finally { bocMedida = ig12MedidaSK; } }
bocDraw = function (D, t, o) { const d = portrait() ? null : D.find(q => q.estrecho && t >= q.t - .12 && t < q.end + .15); if (!d) return ig12BocSK(D, t, o);
  const { p, wu } = ig12MedidaSK(), dx = Math.round(W * .025 - (W - Math.min(wu, d.estrecho) * p) / 2), g = ctx, s = g.setTransform;
  g.setTransform = function (a, b, c, e, x, y) { return typeof a === 'number' ? s.call(g, a, b, c, e, x + dx, y) : s.apply(g, arguments); };
  try { ig12ConAnchoSK(d.estrecho, () => ig12BocSK(D, t, o)); } finally { delete g.setTransform; T0(); } };
LOAD_SK.push(['Apartando los bocadillos…', () => { for (const an of [170, 190]) ig12ConAnchoSK(an, () => bocPrecalienta(DLG.filter(d => d.estrecho === an))); }]);

/* ---------- 3 · LA CARGA, SOLO CON LO QUE SALE (como en el 11). La serie prepara a la Compañía Gris, la trinchera y la loma, que aquí no salen. Se pintan solos si alguien los pide, así que quitarlos no puede dejar un hueco ---------- */
function ig12CargaSK(txt, fn) { const e = LOAD_SERIE_SK.find(q => q[0] === txt) || LOAD_SK.find(q => q[0] === txt); if (e) e[1] = fn; else console.warn('integración: no está la carga «' + txt + '»'); }
ig12CargaSK('Despertando a la Compañía Gris…', () => {});
ig12CargaSK('Nevando en Hvítmark…', () => { decNieveBokehSK(); decPuffSK(); });
ig12CargaSK('Subiendo a la loma…', () => { decTunelPaintSK(); });
ig12CargaSK('Etiquetando frascos…', () => {});

/* ---------- 4 · NADIE CAMBIA DE TAMAÑO A MITAD DE PLANO (como en el 10). pxCell redondea a píxeles enteros: con una cámara que avanza despacio, el dibujo daba un salto.
   La tabla la saca pruebas/celdas.js («id desde hasta tamaño»); si alguien mueve una cámara y ya no cuadra (más de un 20 %), manda la cámara. Los nombres son los del 10 porque la prueba los busca así ---------- */
const IG10_CELDA_SK = { on: 1, L: {} };
for (const q of `pliego 74.56 76.184 23.494|brusca 74.56 76.184 20.883|pliego 76.813 78.009 14.802|brusca 76.813 78.009 13.158|ski4 111.791 114.99 7.093|pliego 111.791 114.99 6.832|brusca 111.791 114.99 6.219|ski4 217.991 221.09 6.671|ski4 410.46 413.359 6.9`.split('|')) { const [id, a, z, c] = q.split(' '); (IG10_CELDA_SK.L[id] || (IG10_CELDA_SK.L[id] = [])).push([+a, +z, +c]); }
function ig10EscalaSK(id, z, k) { const L = IG10_CELDA_SK.on && IG10_CELDA_SK.L[id]; if (!L || z - CAM.z <= 15) return k;
  for (const q of L) { if (T < q[0]) break; if (T >= q[1]) continue; const r = ELENCO[id].cell * k * PS(z) / q[2]; if (r > .8 && r < 1.25) return k / r; } return k; }
{ const p0 = repPintaSK; repPintaSK = function (put_, id, f, x, z, o, cabPx) { const k = o.k ?? 1, k1 = ig10EscalaSK(id, z, k); return p0(put_, id, f, x, z, k1 === k ? o : { ...o, k: k1 }, cabPx); }; }

/* ---------- 5 · DOS BOCADILLOS QUE SALTABAN DE ARRIBA ABAJO porque el plano cambia a media frase: el de Grímr, abajo (arriba tapaba las pisadas que cuenta); el de Prisa, arriba ---------- */
for (const [seg, f] of [[496.68, 0], [580.65, 1]]) { const d = DLG.find(q => Math.abs(q.t - seg) < .02); if (d) d.fijo = f; else console.warn('integración: no hay línea en ' + seg); }
{ const b0 = bocDraw; bocDraw = function (D, t, o) { const a = o && o.anchor; return b0(D, t, a ? { ...o, anchor: d => d.fijo !== undefined ? d.fijo * H : a(d) } : o); }; }
