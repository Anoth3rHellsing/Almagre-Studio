/* =====================================================================
   SKI · CAPÍTULO 13 · LA INTEGRACIÓN: lo que se arregla al juntar las piezas (prefijo ig13 / IG13_). Va después de todas las escenas y antes del montaje.
   Nada de esto cambia un dibujo, salvo donde se dice.
   ===================================================================== */

/* ---------- 1 · EL CONTORNO DE LOS SPRITES (como en el 11): las mismas funciones de ../../src/ski.js y ../../src/10_reparto.js, sin crear listas en cada celda ---------- */
const IG13_A_SK = new Int16Array(256), IG13_Z_SK = new Int16Array(256);   /* de cada fila, la primera y la última celda pintadas (vacía: 999, -1) */
skiOutline = function (g) { const o = new Array(SKI_H), A = IG13_A_SK, Z = IG13_Z_SK, w = SKI_W;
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

/* ---------- 2 · LOS BOCADILLOS DE LOS PRIMEROS PLANOS DE LA RECOLECTORA (como en el 12; esto sí se ve): se arriman a la izquierda y se estrechan, para dejar libre la boca.
   [quién, cómo empieza la línea, ancho en unidades (el de siempre: 205)]. Va por texto: si cambian los tiempos, sigue valiendo. En vertical no se toca ---------- */
const IG13_LADO_SK = [['recolectora', '...Igual.', 170], ['recolectora', 'Muy amable.', 170], ['recolectora', 'Si un día no queda nada', 205], ['recolectora', 'Qué broma tan bien', 170], ['recolectora', 'Cuídese.', 170], ['recolectora', 'No, caballero.', 170], ['recolectora', '¿Se lo ha dicho', 170]];
for (const [who, txt, an] of IG13_LADO_SK) { const L = DLG.filter(q => q.who === who && q.txt.startsWith(txt)); if (L.length === 1) L[0].estrecho = an; else console.warn('integración: «' + txt + '» sale ' + L.length + ' veces'); }
/* bocDraw centra siempre: aquí se corre entero, sumando el desplazamiento a cada setTransform mientras dura el dibujo */
const ig13BocSK = bocDraw, ig13MedidaSK = bocMedida;
function ig13ConAnchoSK(an, f) { bocMedida = () => { const M = ig13MedidaSK(); return { ...M, wu: Math.min(M.wu, an) }; }; try { return f(); } finally { bocMedida = ig13MedidaSK; } }
bocDraw = function (D, t, o) { const d = portrait() ? null : D.find(q => q.estrecho && t >= q.t - .12 && t < q.end + .15); if (!d) return ig13BocSK(D, t, o);
  const { p, wu } = ig13MedidaSK(), dx = Math.round(W * .025 - (W - Math.min(wu, d.estrecho) * p) / 2), g = ctx, s = g.setTransform;
  g.setTransform = function (a, b, c, e, x, y) { return typeof a === 'number' ? s.call(g, a, b, c, e, x + dx, y) : s.apply(g, arguments); };
  try { ig13ConAnchoSK(d.estrecho, () => ig13BocSK(D, t, o)); } finally { delete g.setTransform; T0(); } };
LOAD_SK.push(['Apartando los bocadillos…', () => { for (const an of [170, 205]) ig13ConAnchoSK(an, () => bocPrecalienta(DLG.filter(d => d.estrecho === an))); }]);

/* ---------- 3 · LA CARGA, SOLO CON LO QUE SALE (como en el 11). La serie prepara a la Compañía Gris, la trinchera y la loma, que aquí no salen. Se pintan solos si alguien los pide, así que quitarlos no puede dejar un hueco ---------- */
function ig13CargaSK(txt, fn) { const e = LOAD_SERIE_SK.find(q => q[0] === txt) || LOAD_SK.find(q => q[0] === txt); if (e) e[1] = fn; else console.warn('integración: no está la carga «' + txt + '»'); }
ig13CargaSK('Despertando a la Compañía Gris…', () => {});
ig13CargaSK('Nevando en Hvítmark…', () => { decNieveBokehSK(); decPuffSK(); });
ig13CargaSK('Subiendo a la loma…', () => { decTunelPaintSK(); });
ig13CargaSK('Etiquetando frascos…', () => {});

/* ---------- 4 · NADIE CAMBIA DE TAMAÑO A MITAD DE PLANO (como en el 10). pxCell redondea a píxeles enteros: con una cámara que avanza despacio, el dibujo daba un salto.
   La tabla la saca pruebas/celdas.js («id desde hasta tamaño»); si alguien mueve una cámara y ya no cuadra (más de un 20 %), manda la cámara. Los nombres son los del 10 porque la prueba los busca así ---------- */
const IG10_CELDA_SK = { on: 1, L: {} };
for (const q of `ski4 60.95 62.43 10.846|pliego 60.95 62.43 9.626|brusca 60.95 62.43 9.365|ski4 62.43 63.89 11.660|ski4 130.75 134.99 7.386|pliego 156.07 160.27 4.825|ski4 206.02 211.02 5.265|pliego 206.02 211.02 5.335|hueUtil_mesa 206.02 211.02 5.156|hueUtil_tetera 206.02 211.02 5.156|hueUtil_taza 206.02 211.02 5.156|ski4 334.05 336.399 5.284|pliego 334.05 336.399 5.361|ski4 399.87 402.02 13.726|ski4 427.47 429.97 7.130|ski4 450.541 454.24 18.948|ski4 505.07 508.099 8.514|ski4 513.52 515.62 4.008|ski4 520.62 524.92 3.354|ski4 550.391 554.12 5.169|ski4 696.75 705.299 4.202|pliego 747.87 748.72 2.900|ski4 784.51 788.04 12.652|pliego 784.51 788.04 5.988|hueUtil_mesa 784.51 788.04 5.693|hueUtil_tetera 784.51 788.04 5.693|ski4 792.491 794.94 16.475|pliego 792.491 794.94 7.575|hueUtil_mesa 792.491 794.94 7.109|hueUtil_tetera 792.491 794.94 7.109|ski4 797.241 799.69 4.741|brusca 797.241 799.69 4.459|pliego 797.241 799.69 4.944|hueUtil_mesa 797.241 799.69 4.741|hueUtil_tetera 797.241 799.69 4.741|ski4 800.991 803.78 5.768|pliego 800.991 803.78 6.071|hueUtil_mesa 800.991 803.78 5.768|hueUtil_tetera 800.991 803.78 5.768|ski4 805.13 809.38 12.868|pliego 805.13 809.38 14.483|hueUtil_mesa 805.13 809.38 12.868|hueUtil_tetera 805.13 809.38 12.868|ski4 813.15 815.79 15.305|pliego 813.15 815.79 17.647|hueUtil_mesa 813.15 815.79 15.305|hueUtil_tetera 813.15 815.79 15.305|ski4 815.791 818.49 6.212|hueUtil_mesa 815.791 818.49 6.212|hueUtil_tetera 815.791 818.49 6.212|ski4 818.491 821.44 8.701|pliego 818.491 821.44 9.411|hueUtil_mesa 818.491 821.44 8.701|hueUtil_tetera 818.491 821.44 8.701|ski4 831.86 835.959 8.449|brusca 831.86 835.959 7.594|hueUtil_mesa 831.86 835.959 8.449|hueUtil_tetera 831.86 835.959 8.449|ski4 835.96 839.159 11.523|brusca 835.96 839.159 9.989|hueUtil_mesa 835.96 839.159 11.523|hueUtil_tetera 835.96 839.159 11.523|ski4 839.16 846.259 8.705|pliego 839.16 842.359 9.264|hueUtil_mesa 839.16 846.259 8.705|hueUtil_tetera 839.16 846.259 8.705|brusca 842.36 846.259 7.899|ski4 858.66 861.259 4.213|brusca 858.66 861.259 3.988|pliego 858.66 861.259 4.373|hueUtil_mesa 858.66 861.259 4.213|hueUtil_tetera 858.66 861.259 4.213|ski4 864.741 869.659 14.863|ski4 878.56 881.899 17.562|ski4 914.941 919.449 13.943`.split('|')) { const [id, a, z, c] = q.split(' '); if (!id) continue; (IG10_CELDA_SK.L[id] || (IG10_CELDA_SK.L[id] = [])).push([+a, +z, +c]); }
function ig10EscalaSK(id, z, k) { const L = IG10_CELDA_SK.on && IG10_CELDA_SK.L[id]; if (!L || z - CAM.z <= 15) return k;
  for (const q of L) { if (T < q[0]) break; if (T >= q[1]) continue; const r = ELENCO[id].cell * k * PS(z) / q[2]; if (r > .8 && r < 1.25) return k / r; } return k; }
{ const p0 = repPintaSK; repPintaSK = function (put_, id, f, x, z, o, cabPx) { const k = o.k ?? 1, k1 = ig10EscalaSK(id, z, k); return p0(put_, id, f, x, z, k1 === k ? o : { ...o, k: k1 }, cabPx); }; }


/* ---------- 5 · BOCADILLOS QUE SALTABAN DE ARRIBA ABAJO porque el plano cambia a media frase o justo al entrar (los encuentra pruebas/bocadillos.js). [quién, cómo empieza, lado]. Va por texto ---------- */
const IG13_FIJA_SK = [['ski', '¿Y preguntar?', 'arriba'], ['recolectora', 'Le voy a hacer', 'arriba'], ['ski', '¿Has visto eso?', 'arriba'], ['ski', 'Es mío.', 'arriba'], ['grimr', 'Llevas veinte segundos', 'abajo'], ['grimr', 'No pone cuándo.', 'arriba'], ['recolectora', 'No, caballero.', 'abajo']];
for (const [who, txt, lado] of IG13_FIJA_SK) { const L = DLG.filter(q => q.who === who && q.txt.startsWith(txt)); if (L.length === 1) L[0].ladoSK = lado; else console.warn('integración: «' + txt + '» sale ' + L.length + ' veces'); }
{ const p0 = drawSeqSK; drawSeqSK = function (t) { const r = p0(t), d = DLG.find((q, i) => q.ladoSK && t >= q.t - .13 && t < (q._bn ? DLG[i + 1].t - .12 : q.end + .16)); if (d) POS[d.who] = d.ladoSK === 'arriba' ? H * .9 : H * .1; return r; }; }

/* ---------- 6 · ENSAYO GENERAL (como en el 11): los cuadros que tardaban más de 60 ms la primera vez (los da pruebas/tirones.js con la máquina libre). Se pintan una vez en la carga ---------- */
const IG13_LENTOS_SK = [223.92, 4.75, 65.13, 110.5, 112.38, 115.75, 158.5, 159.13, 159.38, 199.13, 227.25, 245.5, 245.63, 248.5, 248.75, 281.75, 313.88, 334.13, 378.75, 388.25, 388.38, 388.5, 395.75, 397.75, 399.63, 444.0, 445.25, 447.88, 508.75, 676.75, 716.38, 747.13, 764.88, 786.25, 851.63, 861.38, 881.13, 903.25, 935.38, 967.25, 967.75, 967.88, 982.25, 1008.0];
/* el primer plano de Bruto a punto de llorar cambia de postura casi en cada cuadro, y cada postura nueva cuesta 33 ms */
const IG13_LLORA_SK = Array.from({ length: 92 }, (_, i) => 245 + i / 24);
LOAD_SK.push(['Repasando la lección…', () => { const pos = POS, cam = { ...CAM }; ctx.save(); for (const t of [...IG13_LENTOS_SK, ...IG13_LLORA_SK]) try { T = t; POS = {}; luzEmpiezaSK(t); drawSeqSK(t); luzCierraSK(t); } catch (e) { console.warn('ensayo ' + t + ': ' + e.message); } ctx.restore(); T0(); POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); }]);
