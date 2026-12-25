/* =====================================================================
   SKI · EL BRAZO DE ÉTER QUE SE ALARGA Y EL CUERPO QUE SE PLIEGA (común a la serie; prefijo est / EST_). «Lo que pone por un lado lo quita del otro.»
   No depende de ningún capítulo: solo del motor (put_, PJ, PS, pxFoot, pxCell, ctx, CAM), y de ski.js (las rejillas). No pinta nada al cargar.

   1 · skiEncogeSK(g, u, vista, o) → la rejilla plegada. Va al final del cuadro (g: lo que devuelve SKI.frame, sin espejo). QUITA FILAS, no escala.
       u: 0 entero · .35 le faltan dos palmos de pierna (las botas suben, la capa arrastra) · .7 sin piernas · 1 la capucha en el suelo, con la máscara entera y las puntas de las botas asomando (unos 60 cm)
       o.sentado: [x0, x1, y0] → sentado en el suelo: lo primero que mengua es la pierna, a lo largo (las columnas x0…x1 de las filas y0…60, en coordenadas de dibujo); luego, el cuerpo
       o.fijo: [{ g: rejilla, y: fila del ancla }] → lo que NO encoge (la espada, la cuchara): se pone encima, bajado lo que baja su ancla y sin meterse en el suelo. La saca estDifSK(con, sin). brazo: true (no pisa la cara) · detras: true (solo asoma) · puntos: ['manoI'] (los anclajes que van con ella). La bolsa morada va sola (o.bolsa: false, no)
       o.capa: false (sin capa: no arrastra) · o.suelo: 60 (la fila del suelo)
       Las manos, el hombro… (g.mano, g.manoI, g.hombroC, g.punta) salen ya movidos; g.estBaja(y) dice cuánto baja la fila y
       PARA QUE NO SALTE DE FILA EN FILA: el cuadro deja apuntadas sus tiras (g.estTiras: [{ r, m, id }], m filas desde la r) y estPintaSK({ id: 0…1 }, lienzo, fn) pega el sprite dentro de fn con cada tira abierta solo a medias (0 cerrada · 1 entera): el movimiento va a píxeles de pantalla, no a píxeles de SKI.
         estFilasSK(u) → { n (filas enteras: la clave de la caché), u (n en 0…1: lo que se le pasa a skiEncogeSK), frac }, y al pintar, estPintaSK({ enc: 1 - frac }, elencoCanvas(id, f), fn)
       estAbreSK(g, y, m, id): al revés, mete m filas en la fila y (coordenadas de dibujo): el pecho que se hincha al respirar

   2 · estBrazoSK(put_, t, R, destino, o) → { mano: [x, y, z], codo: [x, y, z], muneca, dir: [dx, dy], largo (cm) }
       El brazo, desde R.hombroD hasta destino [x, alto, z] (cm del mundo): la punta de los dedos llega justo ahí con o.u = 1.
       o.u: 0…1 lo que ha andado (0: un brazo normal) · o.curva: 'suelo' (baja, cruza pegado al suelo como una sombra y sube al final) · 'arriba' (se va recto hacia lo alto, con una onda que se tensa) · 'recto' · o una lista de puntos [[x, alto, z], …] entre el hombro y el destino
       o.mano: 'abierta' | 'coge' | 'taza' | 'dos' (dos dedos) | 'mecha' (pellizca) | 'aro' (enganchada) | 'puno' — o [a, b, k] (de a hacia b, k 0…1) · o.giro: la mano, girada (rad) · o.pulgar: -1 (el pulgar, al otro lado)
       o.k, o.a, o.zs (de serie, delante de SKI), o.filo 0…1 (.4: lo claro del borde violeta; súbelo a oscuras), o.brillo 0…1 (1: lo que corre por dentro hacia la mano; o.brillo: -1 corre hacia el hombro), o.grueso (1)
       o.codo: { en (.42 del largo), alza (cm) } · o.tiembla (cm: la punta) · o.celda: px de pantalla de un píxel (de serie, el de SKI)
   ===================================================================== */
const EST_SK = { filas: 37 };
/* ---------- 1 · el cuerpo que se pliega ---------- */
function estFilasSK(u) { const q = Math.max(0, Math.min(1, u || 0)) * EST_SK.filas, n = Math.min(EST_SK.filas, Math.floor(q + 1e-6)); return { n, u: n / EST_SK.filas, frac: Math.max(0, q - n) }; }
/* reparte: de una lista de filas seguidas, el orden en que se quitan (salteadas, para que no se note un corte) */
function estReparteSK(L) { const n = L.length, q = L.map((y, i) => { let r = 0, f = .5; for (let k = i + 1; k > 0; k >>= 1) { r += (k & 1) * f; f /= 2; } return r; }), orden = q.map((r, i) => [r, i]).sort((a, b) => a[0] - b[0]).map(e => e[1]), out = Array(n); orden.forEach((i, j) => { out[i] = L[j]; }); return out; }
/* lo que hay en un cuadro y no en el otro (la espada, la cuchara): una rejilla suelta */
function estDifSK(con, sin) { const h = con.length, w = con[0].length, d = Array.from({ length: h }, () => Array(w).fill('.')); let n = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (con[y][x] !== sin[y][x] && con[y][x] !== '.') { d[y][x] = con[y][x]; n++; }
  /* fuera las motas sueltas del contorno */
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[y][x] === 'K' && ![[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const c = (d[y + b] || [])[x + a]; return c && c !== '.' && c !== 'K'; })) d[y][x] = '.';
  d.n = n; return d; }
function skiEncogeSK(g, u, vista = 'tres4', o = {}) {
  let quita = Math.round(Math.max(0, Math.min(1, u || 0)) * EST_SK.filas); const W_ = g[0].length, H_ = g.length, oy = SKI_OY, ox = SKI_OX, ys = oy + (o.suelo ?? 60);
  /* la barbilla de la máscara (de espaldas, la de la capucha) */
  let yc = -1; for (let y = 0; y < H_; y++) { let n = 0; for (let x = 0; x < W_; x++) if (g[y][x] === 'M') n++; if (n > 2) yc = y; } if (yc < 0 || yc > ys - 8) yc = oy + 20 + (o.bob || 0); yc += 2;
  /* sentado en el suelo: primero, la pierna a lo largo */
  let col = 0, X0 = 0, Y0 = 0; if (o.sentado) { const [x0, x1, y0] = o.sentado; col = Math.min(quita, x1 - x0); X0 = ox + x0; Y0 = oy + y0; quita -= col; }
  let G = g; if (col) { G = g.map(r => r.slice()); for (let y = Y0; y < H_; y++) { const r = g[y]; for (let x = X0; x < W_; x++) G[y][x] = x + col < W_ ? r[x + col] : '.'; } }
  /* las filas que sobran, por este orden: la caña de la pierna, el faldón, el cuerpo y los hombros. Las de las manos, las últimas de su tramo */
  const tramo = (a, b) => { const L = []; for (let y = Math.max(a, yc + 1); y <= Math.min(b, ys - 4); y++) L.push(y); return L; }, manos = [g.mano, g.manoI].filter(Boolean).map(p => Math.round(p[1]) + oy), esMano = y => manos.some(m => Math.abs(y - m) < 3);
  const cu = tramo(oy + 29, oy + 47), orden = [...estReparteSK(tramo(oy + 48, ys)), ...estReparteSK(cu.filter(y => y >= oy + 41 && !esMano(y))), ...estReparteSK(cu.filter(y => y < oy + 41 && !esMano(y))), ...estReparteSK(cu.filter(esMano)), ...estReparteSK(tramo(0, oy + 28)).reverse(), ys - 3, ys - 2];
  /* la bolsa morada, entera: baja sin aplastarse */
  const fijo = [...(o.fijo || [])]; if (quita && o.bolsa !== false) { const b = Array.from({ length: H_ }, () => Array(W_).fill('.')); let n = 0, y0 = H_, y1 = 0; const bx = vista === 'lado' ? W_ : ox + 15; for (let y = yc; y < ys; y++) for (let x = 0; x < bx; x++) if ('VvwU'.includes(G[y][x])) { n++; y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (n > 14 && y1 - y0 < 14) { if (G === g) G = g.map(r => r.slice()); for (let y = y0 - 1; y <= y1; y++) for (let x = 0; x < bx; x++) if ('VvwU'.includes(G[y][x])) { b[y][x] = G[y][x]; G[y][x] = vista === 'lado' ? 'a' : '.'; } fijo.push({ g: b, y: Math.round((y0 + y1) / 2) - oy, detras: vista !== 'lado' }); } }
  const fuera = new Set(orden.slice(0, quita)), sig = orden[quita], queda = []; for (let y = 0; y < H_; y++) if (!fuera.has(y)) queda.push(y);
  const nq = H_ - queda.length, out = Array.from({ length: H_ }, (_, y) => y < nq ? Array(W_).fill('.') : G[queda[y - nq]].slice()); for (const k in g) if (!/^\d+$/.test(k)) out[k] = g[k];
  const baja = y => { let n = 0; for (const f of fuera) if (f > y) n++; return n; }; out.estBaja = y => baja(Math.round(y) + oy); out.estQuita = quita; if ((!col || quita) && sig !== undefined) out.estTiras = [{ r: sig + baja(sig), m: 1, id: 'enc' }];
  const suyos = new Set(fijo.flatMap(q => q.puntos || [])); for (const p of ['mano', 'manoI', 'hombroC', 'punta']) if (g[p] && !suyos.has(p)) out[p] = [g[p][0] - (col && g[p][1] + oy >= Y0 && g[p][0] + ox >= X0 ? Math.min(col, g[p][0] + ox - X0) : 0), g[p][1] + baja(Math.round(g[p][1]) + oy)];
  /* la capa no encoge: lo que sobra arrastra por el suelo */
  if (o.capa !== false && !o.sentado && quita > 2) estColaSK(out, vista, Math.round(Math.min(quita, 30) * .4), ys);
  const cara = yc + baja(yc) - 1; for (const q of fijo) { let bajo = 0; for (let y = H_ - 1; y > 0 && !bajo; y--) if (q.g[y].some(c => c !== '.')) bajo = y; if (!bajo) continue; const d = Math.max(0, Math.min(baja(q.y + oy), ys + (q.brazo && (q.puntos || []).length ? -5 : 1) - bajo)); for (let y = 0; y < H_; y++) for (let x = 0; x < W_; x++) if (q.g[y][x] !== '.' && out[y + d] && !((q.detras || q.brazo && y + d <= cara) && out[y + d][x] !== '.')) out[y + d][x] = q.g[y][x]; for (const p of q.puntos || []) if (g[p]) out[p] = [g[p][0], g[p][1] + d]; }
  return out; }
/* la tela de la capa que arrastra: un pliegue bajo que se afina hacia atrás (de frente y de espaldas, hacia los dos lados) */
function estColaSK(g, v, l, ys) { if (l < 1) return g; const W_ = g[0].length, tela = c => c !== undefined && c !== '.', lados = v === 'frente' || v === 'espalda' ? [-1, 1] : [-1], L = lados.length > 1 ? Math.round(l * .7) : l;
  for (const s of lados) { let x = s < 0 ? 0 : W_ - 1; const fila = ys - 3; while (x >= 0 && x < W_ && !tela(g[fila][x]) && !tela(g[fila - 3][x])) x -= s; if (x < 0 || x >= W_) continue;
    for (let k = -3; k <= L; k++) { const f = Math.max(0, k) / L, h = Math.max(1, Math.round(4.4 * (1 - f) ** .7 + (k % 4 === 1 ? .6 : 0))), xx = x + s * k; for (let j = 0; j <= h; j++) { const y = ys - j, r = g[y]; if (!r || r[xx] === undefined || (k < 1 && tela(r[xx]) && r[xx] !== 'K')) continue; r[xx] = j === h ? (k === L ? 'K' : 'K') : j === 0 ? 'J' : (k + j) % 4 === 0 ? 'j' : j === h - 1 ? 'h' : 'H'; } }
    const e = x + s * (L + 1); if (g[ys][e] === '.') g[ys][e] = 'K'; }
  return g; }
/* mete m filas en la fila y: todo lo de encima sube m píxeles (el pecho). Lo anota en g.estTiras; g.estSube = { y, m }. Las manos y el hombro se quedan apuntados donde estaban */
function estAbreSK(g, y, m, id) { const r = y + SKI_OY, H_ = g.length; if (r < m + 1 || r >= H_) return g; const fila = g[r].slice();
  /* un contorno tumbado (el lomo de un brazo, de una espada) no se repite: saldría una barra negra */
  for (let x = 0; x < fila.length; x++) if (g[r][x] === 'K') { let e = x; while (g[r][e + 1] === 'K') e++; if (e - x > 2) for (let i = x; i <= e; i++) fila[i] = g[r - 1][i]; x = e; }
  const out = g.slice(m, r).concat(Array.from({ length: m }, () => fila.slice()), g.slice(r)); for (const k in g) if (!/^\d+$/.test(k)) out[k] = g[k];
  out.estTiras = (g.estTiras || []).map(q => q.r < r ? { ...q, r: q.r - m } : q).concat([{ r: r - m, m, id }]).sort((a, b) => a.r - b.r); out.estSube = { y, m }; return out; }
/* ---------- las tiras a medio abrir ----------
   Mientras dura fn, cada vez que alguien pega el sprite entero (pxBlit, los tintes, el filo, la luz del capítulo) se pega a trozos, de abajo arriba, con las tiras a la altura que toca. c: el lienzo del sprite (elencoCanvas) */
function estPintaSK(abre, c, fn) { const L = c && c.grid && c.grid.estTiras; if (!L || !L.some(q => (abre[q.id] ?? 1) < .985)) return fn(); const g = ctx, propio = Object.prototype.hasOwnProperty.call(g, 'drawImage'), d0 = g.drawImage, w = c.width, h = c.height;
  g.drawImage = function (img, a0, a1, a2, a3, a4, a5, a6, a7) { if (arguments.length !== 9 || a0 || a1 || a4 || a5 || a2 !== w || a3 > h || a6 % w || a7 !== a3 * a6 / w) return d0.apply(g, arguments);
    const cell = a6 / w; let y = h * cell, r = h; const pon = (a, b, alto) => { y -= alto; const n = Math.min(b, a3) - a; if (n > 0 && alto > 0) d0.call(g, img, 0, a, w, n, 0, y, a6, n === b - a ? alto : n * cell); };
    for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; if (q.r + q.m < r) pon(q.r + q.m, r, (r - q.r - q.m) * cell); pon(q.r, q.r + q.m, Math.round(q.m * cell * Math.max(0, Math.min(1, abre[q.id] ?? 1)))); r = q.r; } if (r > 0) pon(0, r, r * cell); };
  try { return fn(); } finally { if (propio) g.drawImage = d0; else delete g.drawImage; } }

/* ---------- 2 · el brazo que se alarga ---------- */
/* LA MANO, en píxeles de SKI y con el brazo hacia la derecha: cada dedo es [x, y, ángulo, largo, quiebro, largo] (grados; y hacia arriba: el lado del pulgar). Se mezclan: las siete tienen cinco dedos, y el primero es el pulgar */
const EST_MANO_SK = {
  abierta: [[1.2, 1.5, 58, 2, -24, 1.8], [3.4, 1.5, 24, 2.4, -10, 2.4], [3.8, .5, 7, 2.6, -2, 2.9], [3.7, -.6, -9, 2.5, 2, 2.6], [3.2, -1.6, -28, 2, 8, 2]],
  coge: [[1.2, 1.4, 52, 2.4, -74, 2.8], [3.2, .9, 6, 1.8, 14, 1.4], [3.6, 0, -12, 2.6, 46, 2.4], [3.2, -.9, -28, 2.8, 62, 2.6], [2.6, -1.6, -46, 2.6, 78, 2.4]],
  taza: [[1.2, 1.4, 66, 2.6, -82, 3], [3.2, .9, 0, 1.6, 10, 1], [3.4, 0, -20, 3, 58, 2.6], [3, -.9, -38, 3, 74, 2.6], [2.4, -1.6, -54, 2.6, 88, 2.4]],
  dos: [[1.4, 1.2, 34, 1.6, -60, 1.6], [3.6, 1, 5, 2.8, -2, 3.2], [3.8, 0, -4, 3, 1, 3.4], [3.2, -.9, -14, 1.2, -120, 1.2], [2.6, -1.6, -26, 1, -120, 1]],
  mecha: [[1.4, 1.2, 22, 2.4, -34, 2.6], [3.4, 1, 28, 2.2, -62, 2.6], [3.6, 0, -16, 2.4, 6, 2.2], [3.2, -.9, -36, 2.4, 10, 2.2], [2.6, -1.6, -56, 2.2, 14, 1.8]],
  aro: [[1.4, 1.3, 30, 2, 40, 1.4], [3.4, 1.3, 16, 1.7, 118, 1.6], [3.8, .4, 6, 2, 128, 1.8], [3.7, -.5, -6, 1.9, 132, 1.8], [3.2, -1.3, -18, 1.6, 138, 1.5]],
  puno: [[1.2, 1.4, 20, 1.7, -40, 1.3], [3.2, 1.2, 10, .9, -100, .8], [3.5, .4, 2, 1, -100, .8], [3.4, -.5, -6, 1, -100, .8], [3, -1.3, -14, .8, -100, .7]] };
const estManoSK = m => { if (!Array.isArray(m)) return EST_MANO_SK[m] || EST_MANO_SK.abierta; const A = EST_MANO_SK[m[0]] || EST_MANO_SK.abierta, B = EST_MANO_SK[m[1]] || A, k = Math.max(0, Math.min(1, m[2] || 0)); return A.map((d, i) => d.map((v, j) => v + (B[i][j] - v) * k)); };
const EST_LARGO_SK = 7.6;   /* de la muñeca a la yema, en píxeles de SKI */
/* el camino del brazo: puntos del mundo [x, alto, z, plano] (plano 0 al aire · 1 pegado al suelo) */
function estCaminoSK(t, S, D, curva, u) { const d = D[0] >= S[0] ? 1 : -1, dx = Math.abs(D[0] - S[0]), P = [[...S, 0]], mz = f => S[2] + (D[2] - S[2]) * f;
  if (Array.isArray(curva)) { for (const q of curva) P.push([q[0], q[1], q[2] ?? mz(.5), q[1] < 6 ? 1 : 0]); P.push([...D, 0]); }
  else if (curva === 'suelo' && dx > 70) { const c0 = Math.min(34, dx * .16), c1 = Math.min(70, dx * .3), s1 = D[1] > 24 ? Math.min(30, dx * .16) : 12;
    P.push([S[0] + d * c0 * .62, S[1] * .74, S[2] - 3, 0], [S[0] + d * c0 * 1.25, S[1] * .3, S[2] - 6, 0], [S[0] + d * c1, 2, S[2] - 8, 1]); const a = S[0] + d * c1, b = D[0] - d * (s1 + 14), n = Math.max(1, Math.round(Math.abs(b - a) / 62));
    for (let i = 1; i <= n; i++) { const f = i / (n + 1); P.push([a + (b - a) * f, 1.5, mz(f) - 8 + Math.sin(i * 2.2 + t * .5) * 6, 1]); } P.push([b, 1.5, D[2] - 6, 1]);
    if (D[1] > 24) P.push([D[0] - d * s1 * .5, D[1] * .16 + 1, D[2] - 5, .3], [D[0] - d * s1 * .16, D[1] * .55, D[2] - 3, 0]); P.push([...D, 0]); }
  else if (curva === 'arriba') { /* pegado a la capucha, por el lado del hombro (nunca por delante de la máscara), y de ahí, a lo alto */
    const h = D[1] - S[1], h1 = Math.min(h * .45, 64), X0 = S[0] - d * 5, w = (1 - .74 * u) * Math.min(30, Math.abs(h) * .13), on = f => w * Math.sin(f * 5.6 + .5 + Math.sin(t * .7) * .25) * (1 - f * .5); P.push([S[0] - d * 5, S[1] + h1 * .5, S[2] - 3, 0], [X0, S[1] + h1, mz(.2), 0]);
    for (const f of [.3, .55, .8]) P.push([X0 + (D[0] - X0) * f + d * on(f), S[1] + h1 + (h - h1) * f, mz(.2 + .8 * f), 0]); P.push([...D, 0]); }
  else { /* el codo, por debajo de la recta: el brazo pasa bajo la barbilla */ const l = Math.hypot(dx, D[1] - S[1]), f = .5, cae = Math.min(16, l * .16) * (1 - .4 * u), alto = D[1] > S[1] + 6 && dx > 12; P.push(alto ? [S[0] + d * Math.min(40, dx * .62), S[1] - 3 + (D[1] - S[1]) * .1, mz(.5), 0] : [S[0] + (D[0] - S[0]) * f, S[1] + (D[1] - S[1]) * f - cae, mz(f), 0], [...D, 0]); }
  /* por todos los puntos, suave (Catmull-Rom), con la longitud recorrida */
  const Q = []; let L = 0; for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], e = P[i + 2] || c; for (let j = 0; j < 12; j++) { const s = j / 12, s2 = s * s, s3 = s2 * s, q = [0, 1, 2, 3].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * s + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * s2 + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * s3)); q[1] = Math.max(1, q[1]); Q.push(q); } } Q.push([...D, 0]);
  Q[0].L = 0; for (let i = 1; i < Q.length; i++) Q[i].L = L += Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1], Q[i][2] - Q[i - 1][2]); Q.L = L; return Q; }
function estEnSK(Q, l) { let i = 1; while (i < Q.length - 1 && Q[i].L < l) i++; const a = Q[i - 1], b = Q[i], f = Math.max(0, Math.min(1, (l - a.L) / (b.L - a.L || 1))); return [0, 1, 2, 3].map(k => a[k] + (b[k] - a[k]) * f); }
let EST_BR_SK = null;
function estBrazoSK(put_, t, R, destino, o = {}) { const S = R.hombroD || R.hombro || [R.cabeza[0], R.cabeza[1] * .75, R.cabeza[2]], k = o.k ?? R.k ?? 1, cm = SKI.cell * k, u = Math.max(0, Math.min(1, o.u ?? 1)), D = destino.slice(); if (D[2] === undefined) D[2] = S[2];
  if (o.tiembla) { D[0] += Math.sin(t * 9.1) * o.tiembla; D[1] += Math.sin(t * 7.3 + 1) * o.tiembla; }
  const Q = estCaminoSK(t, S, D, o.curva || 'recto', u), la = EST_LARGO_SK * cm, L0 = Math.min(Q.L, 46 * k), Lp = L0 + (Q.L - L0) * u, Lm = Math.max(4, Lp - la), n = Math.max(6, Math.ceil(Lm / (cm * .55)));
  /* el codo: un quiebro suave que se corre hacia la mano según se alarga, y que nunca está quieto del todo */
  const C = o.codo || {}, ce = (C.en ?? .4 + .06 * u) + Math.sin(t * .9) * .012, alza = (C.alza ?? (o.curva === 'suelo' ? 8 - 2 * u : 0)) * k, qd = [], fin = estEnSK(Q, Lp), pre = estEnSK(Q, Math.max(0, Lp - la * 1.3)); let dv = [fin[0] - pre[0], fin[1] - pre[1]]; const dl = Math.hypot(...dv) || 1; dv = [dv[0] / dl, dv[1] / dl];
  for (let i = 0; i <= n; i++) { const f = i / n, q = estEnSK(Q, Lm * f), w = Math.max(0, 1 - Math.abs(f - ce) / (f < ce ? ce : 1 - ce)) ** 1.6; const vert = o.curva === 'arriba'; if (vert) q[0] += (D[0] >= S[0] ? 1 : -1) * alza * w; else q[1] += alza * w * (q[3] > .5 ? .8 : 1); q.f = f; qd.push(q); }
  const mun = qd[n], r = { mano: [mun[0] + dv[0] * la * .62, mun[1] + dv[1] * la * .62, mun[2]], punta: [mun[0] + dv[0] * la, mun[1] + dv[1] * la, mun[2]], muneca: mun.slice(0, 3), codo: qd[Math.round(n * Math.max(0, Math.min(1, ce)))].slice(0, 3), dir: dv, largo: Lp };
  if (S[2] - CAM.z < 15 || !put_) return r;
  put_(o.zs ?? (o.zsR ?? R.zs ?? S[2] - .3) - .3, () => estTrazaSK(t, qd, dv, R, o, k, u, Lm / cm)); return r; }
/* lo pinta en una rejilla con los píxeles de SKI y la pega: el cuerpo negro, el filo violeta (claro por donde da la luz) y el brillo que corre por dentro */
function estTrazaSK(t, qd, dv, R, o, k, u, largo) { const z0 = qd[0][2], cell = o.celda || R.celda || pxCell('ski', z0, k), org = pxFoot(...(R.pies || [qd[0][0], 0, z0])), P = qd.map(q => { const p = pxFoot(q[0], q[1], q[2]); return [(p[0] - org[0]) / cell, (p[1] - org[1]) / cell, PS(q[2]) / PS(z0), q[3], q.f]; });
  const vx0 = Math.floor(-org[0] / cell) - 2, vx1 = Math.ceil((W - org[0]) / cell) + 2, vy0 = Math.floor(-org[1] / cell) - 2, vy1 = Math.ceil((H - org[1]) / cell) + 2; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of P) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  x0 = Math.max(vx0, Math.floor(x0 - 11)); x1 = Math.min(vx1, Math.ceil(x1 + 11)); y0 = Math.max(vy0, Math.floor(y0 - 11)); y1 = Math.min(vy1, Math.ceil(y1 + 11)); const w = x1 - x0 + 1, h = y1 - y0 + 1; if (w < 2 || h < 2) return;
  const N = w * h, dd = new Float32Array(N).fill(9), ff = new Float32Array(N), nn = new Float32Array(N), tp = new Uint8Array(N), gr = (o.grueso ?? 1) * (1 - .16 * u), sello = (px, py, ra, pl, f, tipo) => { const m = Math.ceil(ra + 1.6), ky = 1 / (1 - .42 * pl); for (let y = Math.max(y0, Math.floor(py - m)); y <= Math.min(y1, Math.ceil(py + m)); y++) for (let x = Math.max(x0, Math.floor(px - m)); x <= Math.min(x1, Math.ceil(px + m)); x++) { const ax = x + .5 - px, ay = (y + .5 - py) * ky, d = Math.hypot(ax, ay) - ra, i = (y - y0) * w + x - x0; if (d < dd[i]) { dd[i] = d; ff[i] = f; nn[i] = (-ax * .55 - ay) / (Math.hypot(ax, ay) || 1); tp[i] = tipo; } } };
  for (const p of P) { const f = p[4], ra = (1.62 - .5 * f + (f < .06 ? .25 : 0) + .22 * Math.exp(-(((f - .42) / .03) ** 2)) - (f > .93 ? .12 : 0)) * gr * p[2]; sello(p[0], p[1], ra, p[3], f, 1); }
  /* la mano */
  const e = P[P.length - 1], esc = e[2], an = Math.atan2(dv[1], dv[0]) + (o.giro || 0), ca = Math.cos(an), sa = Math.sin(an), pu = (o.pulgar ?? 1) * (dv[0] < -.2 ? -1 : 1), pon = (x, y) => [e[0] + (x * ca - y * pu * sa) * esc, e[1] - (x * sa + y * pu * ca) * esc];
  for (let s = 0; s <= 3; s += .5) { const q = pon(s, 0); sello(q[0], q[1], (1.15 + .5 * Math.sin(Math.min(1, s / 2.6) * 1.57)) * esc, 0, 1, 2); }
  for (const [bx, by, a0, l0, a1, l1] of estManoSK(o.mano)) { let x = bx, y = by, a = a0 * Math.PI / 180; for (let s = 0; s <= l0; s += .4) { const q = pon(x + Math.cos(a) * s, y + Math.sin(a) * s); sello(q[0], q[1], .62 * esc, 0, .5 * s / (l0 + l1), 3); } x += Math.cos(a) * l0; y += Math.sin(a) * l0; a += a1 * Math.PI / 180; for (let s = 0; s <= l1; s += .4) { const q = pon(x + Math.cos(a) * s, y + Math.sin(a) * s); sello(q[0], q[1], .55 * esc, 0, (l0 + s) / (l0 + l1), 3); } }
  if (!EST_BR_SK || EST_BR_SK.width < w || EST_BR_SK.height < h) EST_BR_SK = mk(Math.max(w, EST_BR_SK ? EST_BR_SK.width : 128), Math.max(h, EST_BR_SK ? EST_BR_SK.height : 96));
  const g = EST_BR_SK.getContext('2d'), im = g.createImageData(w, h), D = im.data, fi = o.filo ?? .4, br = o.brillo ?? 1, E = [18, 12, 30], lz = [84 + 84 * fi, 52 + 98 * fi, 150 + 105 * fi], os = [44 + 26 * fi, 30 + 18 * fi, 82 + 50 * fi], q_ = [190, 174, 255], VEL = 34 * (br < 0 ? -1 : 1), SEP = 30;
  for (let i = 0; i < N; i++) { const d = dd[i]; if (d >= .98) continue; let c; const f = ff[i], ti = tp[i];
    if (ti === 3) c = d < 0 ? f > .8 ? q_ : f > .35 ? lz : os : d < .7 ? E : null; else if (d < 0) { c = E; const s = f * largo, r = (((t * VEL - s) % SEP) + SEP) % SEP, v = br ? (1 - r / 11) * Math.abs(br) : 0; if (v > 0 && d < -.55 * (ti === 1 ? 1 : .8)) c = v > .82 ? q_ : v > .5 ? lz : os; } else c = nn[i] > .15 ? (nn[i] > .8 && ((f * largo * .13 + t * .35) % 1 + 1) % 1 < .16 ? q_ : lz) : os;
    if (!c) continue; const j = i * 4; D[j] = c[0]; D[j + 1] = c[1]; D[j + 2] = c[2]; D[j + 3] = 255; }
  g.clearRect(0, 0, EST_BR_SK.width, EST_BR_SK.height); g.putImageData(im, 0, 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.drawImage(EST_BR_SK, 0, 0, w, h, Math.round(org[0]) + x0 * cell, Math.round(org[1]) + y0 * cell, w * cell, h * cell); ctx.restore(); T0(); }
