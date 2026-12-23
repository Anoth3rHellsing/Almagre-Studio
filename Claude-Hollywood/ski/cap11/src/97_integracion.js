/* =====================================================================
   SKI · CAPÍTULO 11 · LA INTEGRACIÓN: lo que se arregla al juntar las piezas (prefijo ig11 / IG11_). Va después de todas las escenas y antes del montaje.
   Nada de esto cambia un dibujo, salvo donde se dice.
   ===================================================================== */

/* ---------- 1 · EL CONTORNO DE LOS SPRITES. Cada cuadro de SKI son unas quince capas, y cada capa se contornea: esto era un tercio de lo que tarda
   en hacerse un cuadro. Las mismas funciones de ../../src/ski.js y ../../src/10_reparto.js, sin crear listas en cada celda ---------- */
const IG11_A_SK = new Int16Array(256), IG11_Z_SK = new Int16Array(256);   /* de cada fila, la primera y la última celda pintadas (vacía: 999, -1) */
skiOutline = function (g) { const o = new Array(SKI_H), A = IG11_A_SK, Z = IG11_Z_SK, w = SKI_W;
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

/* ---------- 2 · LA CARGA, SOLO CON LO QUE SALE. La serie prepara a la Compañía Gris entera, la trinchera y la loma: aquí no sale ninguno. Se pintan solos si alguien los pide,
   así que quitarlos de la carga no puede dejar un hueco ---------- */
function ig11CargaSK(txt, fn) { const e = LOAD_SERIE_SK.find(q => q[0] === txt) || LOAD_SK.find(q => q[0] === txt); if (e) e[1] = fn; else console.warn('integración: no está la carga «' + txt + '»'); }
ig11CargaSK('Despertando a la Compañía Gris…', () => {});
ig11CargaSK('Nevando en Hvítmark…', () => { decNieveBokehSK(); decPuffSK(); });
ig11CargaSK('Subiendo a la loma…', () => { decTunelPaintSK(); });
ig11CargaSK('Etiquetando frascos…', () => {});

/* ---------- ENSAYO GENERAL: los cuadros sueltos que tardaban más de 80 ms la primera vez (tirones.js, con la máquina libre). Se pintan una vez en la carga ---------- */
const IG11_LENTOS_SK = [97, 149.333, 175.917, 278.667, 403.917, 489.5, 505.667, 527.75, 553.833, 600.833, 676.667, 709.333];
LOAD_SK.push(['Repasando la etiqueta…', () => { ctx.save(); for (const t of IG11_LENTOS_SK) try { T = t; POS = {}; luzEmpiezaSK(t); drawSeqSK(t); } catch (e) { console.warn('ensayo ' + t + ': ' + e.message); } ctx.restore(); T0(); POS = {}; }]);
