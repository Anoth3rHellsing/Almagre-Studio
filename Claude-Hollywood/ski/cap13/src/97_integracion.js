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
for (const q of ``.split('|')) { const [id, a, z, c] = q.split(' '); if (!id) continue; (IG10_CELDA_SK.L[id] || (IG10_CELDA_SK.L[id] = [])).push([+a, +z, +c]); }
function ig10EscalaSK(id, z, k) { const L = IG10_CELDA_SK.on && IG10_CELDA_SK.L[id]; if (!L || z - CAM.z <= 15) return k;
  for (const q of L) { if (T < q[0]) break; if (T >= q[1]) continue; const r = ELENCO[id].cell * k * PS(z) / q[2]; if (r > .8 && r < 1.25) return k / r; } return k; }
{ const p0 = repPintaSK; repPintaSK = function (put_, id, f, x, z, o, cabPx) { const k = o.k ?? 1, k1 = ig10EscalaSK(id, z, k); return p0(put_, id, f, x, z, k1 === k ? o : { ...o, k: k1 }, cabPx); }; }


/* ---------- 5 · BOCADILLOS QUE SALTABAN DE ARRIBA ABAJO porque el plano cambia a media frase o justo al entrar (los encuentra pruebas/bocadillos.js). [quién, cómo empieza, lado]. Va por texto ---------- */
const IG13_FIJA_SK = [['ski', '¿Has visto eso?', 'arriba'], ['ski', 'Es mío.', 'arriba'], ['grimr', 'Llevas veinte segundos', 'abajo'], ['grimr', 'No pone cuándo.', 'arriba'], ['recolectora', 'No, caballero.', 'abajo']];
for (const [who, txt, lado] of IG13_FIJA_SK) { const L = DLG.filter(q => q.who === who && q.txt.startsWith(txt)); if (L.length === 1) L[0].ladoSK = lado; else console.warn('integración: «' + txt + '» sale ' + L.length + ' veces'); }
{ const p0 = drawSeqSK; drawSeqSK = function (t) { const r = p0(t), d = DLG.find(q => q.ladoSK && t >= q.t - .13 && t < q.end + .16); if (d) POS[d.who] = d.ladoSK === 'arriba' ? H * .9 : H * .1; return r; }; }
