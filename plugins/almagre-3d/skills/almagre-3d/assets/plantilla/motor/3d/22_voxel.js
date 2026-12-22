/* =====================================================================
   3D · PERSONAJES CON VOLUMEN. Cada cuadro del elenco (la misma cuadrícula pixel de siempre) se infla a vóxeles:
   el grosor de cada píxel sale de su distancia al borde, así el cuerpo es redondo, las patas finas y la cara queda igual de frente.
   La espalda toma el color dominante de su fila (sin ojos ni boca). Una malla por postura, en caché.
   ===================================================================== */
const VOXC = new Map(); let MVOX = null;
const matVoxel = () => MVOX || (MVOX = liso([255, 255, 255], { rug: .9, brillo: .35, suave: .45, voxel: true }));
/* distancia de cada píxel lleno al vacío más cercano (en píxeles) */
function distBorde(L, w, h) {
  const D = new Float32Array((w + 2) * (h + 2)), W_ = w + 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) D[(y + 1) * W_ + x + 1] = L(x, y) ? 99 : 0;
  const p = (i, j, d) => { if (D[j] + d < D[i]) D[i] = D[j] + d; };
  for (let y = 1; y <= h; y++) for (let x = 1; x <= w; x++) { const i = y * W_ + x; p(i, i - 1, 1); p(i, i - W_, 1); p(i, i - W_ - 1, 1.41); p(i, i - W_ + 1, 1.41); }
  for (let y = h; y > 0; y--) for (let x = w; x > 0; x--) { const i = y * W_ + x; p(i, i + 1, 1); p(i, i + W_, 1); p(i, i + W_ + 1, 1.41); p(i, i + W_ - 1, 1.41); }
  return (x, y) => D[(y + 1) * W_ + x + 1];
}
/* cuadrícula [[clave…]…] + paleta → Pieza. o.cell cm por píxel, o.foot columna del pie, o.grosor 0…1 (cuánto se infla; 0 = cartón) */
function voxeles(grid, pal, o = {}) {
  const h = grid.length, w = grid[0].length, c = o.cell ?? 3.2, cx = (o.foot ?? w / 2) + .5, col = (x, y) => y >= 0 && y < h && x >= 0 && x < w ? pal[grid[y][x]] : null, D = distBorde((x, y) => !!col(x, y), w, h);
  let mx = 1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) mx = Math.max(mx, D(x, y));
  const G = o.grosor ?? .7, hz = (x, y) => { if (!col(x, y)) return -1; const u = 1 - Math.min(1, (D(x, y) - 1) / Math.max(1, mx - 1)); return Math.round(G * mx * Math.sqrt(Math.max(0, 1 - u * u))); };
  const Hh = []; for (let y = 0; y < h; y++) { Hh.push([]); for (let x = 0; x < w; x++) Hh[y].push(hz(x, y)); }
  const H_ = (x, y) => y >= 0 && y < h && x >= 0 && x < w ? Hh[y][x] : -1;
  /* por delante la cara es una meseta: ojos y boca quedan en el mismo plano y se leen también de tres cuartos */
  const tope = Math.max(1, Math.round(G * mx * .45)), Fr = a => Math.min(a, tope);
  const back = []; for (let y = 0; y < h; y++) { const n = {}; for (let x = 0; x < w; x++) if (H_(x, y) > 0 && D(x, y) > 2) { const k = grid[y][x]; n[k] = (n[k] || 0) + (k === 'K' ? .3 : 1); } back.push(Object.keys(n).sort((a, b) => n[b] - n[a])[0]); }
  return pieza(P => { const g = P.geo(matVoxel()), X = x => (x - cx) * c, Y = y => (h - y) * c, q = (A, n, k) => g.quad(A, n, [[0, 0], [0, 0], [0, 0], [0, 0]], [k[0], k[1], k[2], 255]);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = H_(x, y); if (a < 0) continue; const cf = col(x, y), cb = D(x, y) > 1.5 && back[y] ? pal[back[y]] : cf, z0 = -(Fr(a) + .5) * c, z1 = (a + .5) * c, x0 = X(x), x1 = X(x + 1), y1 = Y(y), y0 = Y(y + 1);
      q([[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]], [0, 0, -1], cf); q([[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]], [0, 0, 1], cb);
      for (const [dx, dy, n, A] of [[-1, 0, [-1, 0, 0], [[x0, y0], [x0, y1]]], [1, 0, [1, 0, 0], [[x1, y0], [x1, y1]]], [0, -1, [0, 1, 0], [[x0, y1], [x1, y1]]], [0, 1, [0, -1, 0], [[x0, y0], [x1, y0]]]]) {
        const b = H_(x + dx, y + dy); if (b >= a) continue; const zi = b < 0 ? 0 : (b + .5) * c, zf = b < 0 ? 0 : -(Fr(b) + .5) * c, lado = (za, zb, k) => q([[...A[0], za], [...A[1], za], [...A[1], zb], [...A[0], zb]], n, k); if (zf > z0) lado(z0, zf, cf); lado(zi, z1, cb); } } });
}
/* personaje del elenco en una postura: caché por postura */
function voxElenco(id, f = {}) { const k = id + JSON.stringify(f); let P = VOXC.get(k); if (!P) { const E = ELENCO[id]; if (!E) throw new Error(`no hay personaje «${id}» en el elenco: ${Object.keys(ELENCO).slice(0, 12).join(', ')}…`); const g = E.frame(f); VOXC.set(k, P = voxeles(g, E.pal, { cell: E.cell, foot: E.foot, grosor: E.grosor })); P.alto = g.filter(r => r.some(q => E.pal[q])).length * E.cell; } return P; }
const altoDe = id => voxElenco(id).alto;
/* recorrido por puntos [[t, x, z, y?]…]: devuelve {en, giro, f, anda}. Mira hacia donde va; parado, mira a o.mira [x,z] o a la cámara (0).
   Los giros duran o.gira s (0,25). Los pasos van con la distancia recorrida, no con el reloj: nunca patina */
function ruta(t, P, o = {}) {
  let i = 0; while (i < P.length - 2 && t >= P[i + 1][0]) i++; const n = P.length, a = P[i], b = P[Math.min(i + 1, n - 1)], u = n < 2 || b[0] === a[0] ? 0 : clamp((t - a[0]) / (b[0] - a[0])), L = Math.hypot(b[1] - a[1], b[2] - a[2]), x = lerp(a[1], b[1], u), z = lerp(a[2], b[2], u), anda = u > 0 && u < 1 && L > 1;
  const rumbo = k => { const p = P[k], q = P[k + 1]; if (!p || !q || Math.hypot(q[1] - p[1], q[2] - p[2]) < 1) return null; return Math.atan2(p[1] - q[1], p[2] - q[2]) / RAD; }, quieto = o.mira ? Math.atan2(x - o.mira[0], z - o.mira[1]) / RAD : o.giro ?? 0;
  const g = k => rumbo(k) ?? quieto, fin = t >= P[n - 1][0], ant = fin ? g(n - 2) : i ? g(i - 1) : t < P[0][0] ? quieto : (rumbo(0) ?? quieto), act = fin || t < P[0][0] ? quieto : g(i), te = fin ? t - P[n - 1][0] : t - a[0]; let d = ((act - ant + 540) % 360 + 360) % 360 - 180;
  let rec = 0; for (let k = 0; k < i; k++) rec += Math.hypot(P[k + 1][1] - P[k][1], P[k + 1][2] - P[k][2]); rec += L * u; const st = Math.floor(rec / (o.paso ?? 11)) % 4;
  return { en: [x, lerp(a[3] || 0, b[3] || 0, u) + (anda && st % 2 ? 1.2 : 0), z], giro: ant + d * sm(te / (o.gira ?? .25)), anda, f: anda ? [{ legL: 2 }, {}, { legR: 2 }, {}][st] : {} };
}
/* quien habla mueve la boca mientras salen las letras (f: {mouthO: false} para impedirlo) */
function boca(id, nom, t, f) { if (f.mouthO !== undefined || typeof FILM === 'undefined' || !FILM.dialogos) return f; const d = FILM.dialogos.find(q => q.rev && (q.who === id || q.who === nom) && t >= q.t && t < q.t + q.rev[q.rev.length - 1]); return d && Math.floor((t - d.t) * 8) % 2 === 0 ? { ...f, mouthO: true } : f; }
