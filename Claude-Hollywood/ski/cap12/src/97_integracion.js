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
