/* SKI · capítulo 9 «El mundo callado» · LA DIRECTORA (agente K12)
   Un búho de 40 metros que da miedo porque no hace ruido. No es mala: tiene el sueño ligero. Plumas = páginas gastadas; la cara = un disco de papel;
   los ojos = dos antiparras de plata que, cerradas, parecen parte del techo y, abiertas, son dos lunas.
   Todo sale de UN modelo en 3D (cm, origen = el centro de la cabeza, mira a +z) hecho pluma a pluma; cada plano se hornea a la resolución que pide
   (2 px de pantalla a 720p por píxel de dibujo) y se guarda. No es un sprite ampliado. Todo es función de t.

   LO QUE USAN LAS ESCENAS (put_ = la lista de profundidad, o null para pintar ya)
   ─ planos a cuadro completo (tapan la cámara; o.a funde, o.zoom acerca, o.dx/o.dy tiemblan):
     dirTechoSK(null, t, { vista: 'cenital' | 'boveda', luz: 'ambar' | 'luna', noche 0…1 (de ámbar a luna), revela 0…1, abre, vacia, resp, oscuro })
     dirLunasSK(t, { abre: [izq, der], pup, mira: [x, y], pen, penumbra })        dirDuermeSK(t)
     dirGarrasSK(t, { t0, dur | u })        dirPicoSK(t, { t0, dur | u })
   ─ en el mundo 2.5D (x, y altura en cm, z; devuelven los anclajes en cm):
     dirTechoSK(put, t, { …, x, y, z, ancho })     dirPosadaSK(put, t, x, y, z, o)     dirCabezaSK(put, t, x, y, z, o)
     dirVuelaSK(put, t, x, y, z, { vista: 'frente' | 'tresc' | 'perfil' | 'arriba' | 'abajo' | 'espalda', fase, planea, dir })     dirAtacaSK(put, t, x, y, z, { u })
     dirSombraSK(put, t, x, z, { rumbo, a, k, planea })     dirPlumaCaeSK(put, t, x, y, z, { t0, dur, desde })
     dirGarraSK(put, t, x, y, z, { aprieta, sacude, afloja, pata, luz })  → { pie: [x, y, z] el TOBILLO de SKI, ang (rad que se balancea), suelta }
     dirTieneSK(…): la garra y, detrás, la cabeza ladeada     dirEncSK('dos' | 'cerca' | 'cuelga' | 'cara' | 'garra', [x, y, z]) → la cámara
   ─ la acción: dirEstadoSK(t) → { abre, pup, mira, pen, hunde } según las marcas SKLUN y SKNAN     dirGiroSK(t, t0, a, b) → el giro seco de la cabeza
   ─ la carga: dirPrecargaSK(qué, o)
   Los ojos (o.abre número o [izq, der] del CUADRO, o.mira, o.pup 0 raja … 1 entera, o.cenyo, o.halo) valen en todos.
   Coste, anclajes y encuadres: en el informe cap9-K12.md; hoja: ../pruebas/directora.js. */
/* ---------- la paleta: de noche (luna) es azul y plata; dormida, a la luz de las farolas de abajo, ámbar y papel viejo ---------- */
const DIR_RAMPA_SK = {
  luna: [[5, 7, 20], [11, 15, 38], [20, 28, 62], [34, 47, 90], [55, 72, 120], [84, 104, 152], [122, 143, 184], [164, 184, 212], [206, 220, 236], [244, 249, 255]],
  ambar: [[12, 7, 10], [28, 16, 16], [52, 30, 22], [84, 50, 31], [120, 76, 43], [156, 106, 60], [190, 142, 84], [218, 178, 118], [240, 212, 158], [255, 240, 206]],
};
/* el papel claro (la cara, la uve, el pecho): hojas menos gastadas; a la luna, crema fría */
const DIR_PAPEL_SK = {
  luna: [[7, 8, 22], [17, 20, 44], [34, 40, 72], [60, 68, 104], [92, 101, 136], [130, 137, 164], [168, 173, 188], [204, 205, 208], [233, 231, 222], [254, 251, 240]],
  ambar: [[14, 8, 11], [33, 19, 18], [62, 37, 26], [98, 63, 39], [138, 96, 57], [176, 132, 80], [208, 168, 108], [232, 200, 144], [248, 228, 182], [255, 247, 222]],
};
const DIR_CUERNO_SK = {   /* pico y uñas: cuerno negro con filo de plata */
  luna: [[3, 4, 12], [9, 11, 26], [19, 23, 44], [36, 43, 72], [66, 77, 112], [116, 130, 166], [186, 202, 226], [248, 252, 255]],
  ambar: [[8, 5, 9], [20, 13, 16], [38, 24, 24], [64, 42, 34], [102, 70, 50], [150, 112, 76], [206, 168, 118], [255, 238, 204]],
};
const DIR_PIEL_SK = {     /* los dedos: escamas de pergamino gris */
  luna: [[7, 9, 22], [17, 21, 44], [33, 41, 74], [56, 68, 106], [86, 101, 142], [126, 143, 178], [176, 193, 216], [234, 243, 252]],
  ambar: [[13, 9, 13], [32, 21, 22], [58, 40, 33], [90, 65, 48], [126, 96, 68], [166, 132, 94], [208, 176, 130], [250, 228, 186]],
};
const DIR_BAYER_SK = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21].map(v => (v + .5) / 64);
const dirDitSK = (x, y) => DIR_BAYER_SK[((y & 7) << 3) + (x & 7)];
const dirHashSK = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/* rampa continua (los píxeles se tramán al final, en dirPosaSK) */
function dirRampaSK(R, v) { v = clamp(v) * (R.length - 1); const i = Math.min(R.length - 2, Math.floor(v)), f = v - i, a = R[i], b = R[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
function dirLzSK(w, h, fn) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const c = mk(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = im.data;
  for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k += 4) { const c4 = fn(x, y); if (!c4) continue; d[k] = c4[0]; d[k + 1] = c4[1]; d[k + 2] = c4[2]; d[k + 3] = c4[3] ?? 255; }
  g.putImageData(im, 0, 0); return c; }
const DIR_CACHE_SK = new Map(); let DIR_CACHE_PX_SK = 0;
/* caché por píxeles (tope: 34 Mpx ≈ 136 MB); fijo: no se tira nunca (lo que se hornea en la carga) */
function dirCacheSK(key, hazlo, fijo) { let e = DIR_CACHE_SK.get(key); if (e) { DIR_CACHE_SK.delete(key); DIR_CACHE_SK.set(key, e); return e.c; }
  const c = hazlo(), px = (c.width || 0) * (c.height || 0); DIR_CACHE_SK.set(key, { c, px, fijo }); DIR_CACHE_PX_SK += px;
  if (DIR_CACHE_PX_SK > 34e6) for (const [k, v] of DIR_CACHE_SK) { if (v.fijo || k === key) continue; DIR_CACHE_SK.delete(k); DIR_CACHE_PX_SK -= v.px; if (DIR_CACHE_PX_SK < 28e6) break; }
  return c; }

/* =====================================================================
   LA PLUMA-PÁGINA. Cada pluma es una hoja arrancada de un libro: borde barbado, el cañón en medio y renglones de letra gastada a los dos
   lados. De lejos, los renglones son el barrado de un búho. Se pintan una vez por clase, tono (12) y semilla (3), y se pegan a cientos.
   clases: c cobertera · r remera (la del vuelo, con el borde en peine: por eso no suena) · d del disco de la cara · p penacho · b bigote · v del vientre
   ===================================================================== */
const DIR_CLASE_SK = {
  c: { w: 44, h: 60, tinta: .26, hw: v => v < .55 ? .62 + .38 * sm(v / .55) : Math.pow(Math.max(0, 1 - ((v - .55) / .45) ** 2.4), .62) },
  v: { w: 40, h: 72, tinta: .26, hw: v => v < .5 ? .6 + .4 * sm(v / .5) : Math.pow(Math.max(0, 1 - ((v - .5) / .5) ** 2.2), .7) },
  r: { w: 44, h: 224, tinta: .18, hw: v => v < .84 ? .5 + .5 * sm(v / .3) - .06 * v : (.94) * Math.pow(Math.max(0, 1 - ((v - .84) / .16) ** 2.2), .6) },
  d: { w: 26, h: 72, tinta: .15, hw: v => v < .7 ? .55 + .45 * v / .7 : Math.pow(Math.max(0, 1 - ((v - .7) / .3) ** 2.2), .6) },
  p: { w: 40, h: 120, tinta: .2, hw: v => Math.pow(Math.max(0, Math.sin(PI * Math.pow(v * .93 + .05, .62))), .8) },
  b: { w: 16, h: 64, tinta: 0, hw: v => .5 * Math.pow(Math.max(0, 1 - v), .5) + .35 * Math.sin(v * PI) },
};
function dirPlumaLzSK(cl, tono, sem, esq, esc = 1, ocu = 0) {   /* esc 1, 2, 4: reducida (para las que salen pequeñas) */
  return dirCacheSK(`pl${cl}${tono}|${sem}|${esq}|${esc}|${ocu}`, () => {
    if (esc > 1) { const g0 = dirPlumaLzSK(cl, tono, sem, esq, esc / 2, ocu), c = mk(g0.width / 2, g0.height / 2), g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(g0, 0, 0, c.width, c.height); return c; }
    const K = DIR_CLASE_SK[cl], R = ('dpvb'.includes(cl) && !ocu ? DIR_PAPEL_SK : DIR_RAMPA_SK)[esq], w = K.w, h = K.h, sm0 = sem * 37 + cl.charCodeAt(0), base = tono / 11, larga = cl === 'r';
    const hw = (x, y) => { const v = y / (h - 1), sd = x < w / 2 ? 0 : 1; let q = K.hw(v) * (w / 2 - 1);
      if (larga) q *= sd ? .98 : .8;                                                     /* el estandarte de fuera, más estrecho */
      const barb = (dirHashSK(Math.floor(y / 2), sm0 + sd) - .5) * (v > .6 ? 2.2 : 1.2);   /* borde barbado: papel roto */
      if (larga && !sd && v > .12 && v < .9) q -= (y % 4 < 2 ? 1.6 : 0);                     /* el peine */
      const muesca = dirHashSK(sm0 + sd, 5) > .4 ? Math.max(0, 1 - Math.abs(v - (.62 + .26 * dirHashSK(sm0, sd))) * h / 3.2) * w * .13 : 0;   /* una barba partida */
      return q + barb - muesca; };
    return dirLzSK(w, h, (x, y) => { const v = y / (h - 1), u = x - (w - 1) / 2, a = Math.abs(u), q = hw(x, y); if (a > q) return null;
      const s = u / (w / 2), bor = q - a, punta = (1 - v) * h * .8;
      let l = base + (v - .62) * .3 - s * .07;                                          /* la base queda en la sombra de la de encima; luz por la izquierda */
      l += (dirHashSK(x, y + sm0) - .5) * .05 + N2(x * .11 + sm0, y * .07) * .12;       /* el papel: grano y manchas */
      /* los renglones: palabras de largo distinto, en espina de pez */
      if (K.tinta && v > .1 && v < .93 && bor > 2.4 && a > 2.4) { const yy = y - a * .32, paso = larga ? 6 : 5, fila = Math.floor(yy / paso), en = yy - fila * paso; if (en < (larga ? 2.2 : 1.7)) { const pal = Math.floor((a + dirHashSK(fila, sm0) * 7) / 4.2); if (dirHashSK(fila * 3 + pal, sm0 + (u < 0 ? 1 : 2)) > .24) l -= K.tinta * (.75 + .5 * dirHashSK(fila, pal)); } }
      /* barras anchas en las largas (manchas de humedad en banda) */
      if (larga || cl === 'v') { const b = Math.sin((y - a * .5) / h * TAU * (larga ? 4.5 : 1.6) + sm0); if (b > .35) l -= .11 * (b - .35) / .65; }
      if (a < (larga ? 1.5 : 1)) l += .16; else if (a < (larga ? 3 : 2)) l -= .07;         /* el cañón */
      if (bor < 2.2 && v > .35) l += .15 * (1 - bor / 2.2) + (u < 0 ? .05 : 0);              /* el filo del papel coge luz */
      if (bor < .95 || punta < 1.2) l -= .3;                                              /* y su sombra: separa una de otra */
      const c = dirRampaSK(R, l); return [c[0], c[1], c[2], bor < .5 ? 190 : 255]; }); }, true); }

/* ---------- 3D: x a la derecha, y ARRIBA, z hacia quien mira. Matriz de 3×3 por filas ---------- */
const dirMatSK = (yaw, pitch, roll) => { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch), e = Math.cos(roll), f = Math.sin(roll);
  /* roll·pitch·yaw */ const Y = [a, 0, b, 0, 1, 0, -b, 0, a], X = [1, 0, 0, 0, c, -d, 0, d, c], Z = [e, -f, 0, f, e, 0, 0, 0, 1]; return dirMulSK(Z, dirMulSK(X, Y)); };
const dirMulSK = (A, B) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[j + 3] + A[i * 3 + 2] * B[j + 6]); return o; };
const dirApSK = (M, p) => [M[0] * p[0] + M[1] * p[1] + M[2] * p[2], M[3] * p[0] + M[4] * p[1] + M[5] * p[2], M[6] * p[0] + M[7] * p[1] + M[8] * p[2]];
const dirSumSK = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dirNorSK = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const dirCruzSK = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dirEscSK = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const DIR_LUZ_SK = { luna: { k: dirNorSK([-.5, .72, .3]), a: .2, d: .42, r: dirNorSK([-.35, .85, -.45]), ra: .5 }, ambar: { k: dirNorSK([.1, -.72, .62]), a: .16, d: .46, r: dirNorSK([-.2, .7, -.5]), ra: .14 } };

/* =====================================================================
   EL PINTOR. V = { M (vista), D (distancia de la cámara, cm: cuanto menor, más perspectiva), res (cm por px), cx, cy (px del origen) }
   Un grupo = { z (orden), M (giro propio), t (traslación), F: [plumas] , tubos: […] }. Una pluma = [cl, p, d, s, n, L, W, tono, sem] (p base,
   d hacia la punta, s el ancho, n la normal; unitarios), en el orden en que se pintan (las de debajo, primero).
   ===================================================================== */
function dirVistaSK(o) { const V = { M: dirMatSK(o.giro || 0, o.cabeceo || 0, o.ladeo || 0), D: o.D ?? 14000, res: o.res, cx: o.cx, cy: o.cy };
  V.P = p => { const k = V.D / Math.max(200, V.D - p[2]) / V.res; return [V.cx + p[0] * k, V.cy - p[1] * k, k]; }; return V; }
function dirPintaSK(g, G, V, esq, o = {}) {
  const Lz = DIR_LUZ_SK[esq], sil = o.sil;
  G.forEach(q => { q.zz = q.z !== undefined ? q.z : dirApSK(V.M, q.c || [0, 0, 0])[2]; }); G.sort((a, b) => a.zz - b.zz);
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'medium';
  for (const q of G) { const M = q.M ? dirMulSK(V.M, q.M) : V.M, t0 = dirApSK(V.M, q.t || [0, 0, 0]);
    if (q.F) for (const f of q.F) { let [cl, p, d, s, n, L, An, tono, sem, dos] = f; const n1 = dirApSK(M, n), p1 = dirSumSK(dirApSK(M, p), t0);
      const ojo = dirNorSK([-p1[0], -p1[1], V.D - p1[2]]), cara = dirEscSK(n1, ojo); if (!dos && cara < -.16) continue;
      const d1 = dirApSK(M, d), s1 = dirApSK(M, s), P0 = V.P(p1), P1 = V.P(dirSumSK(p1, d1, L)), Pi = V.P(dirSumSK(dirSumSK(p1, d1, L * .5), s1, -An / 2)), Pd = V.P(dirSumSK(dirSumSK(p1, d1, L * .5), s1, An / 2));
      const nl = dos && cara < 0 ? [-n1[0], -n1[1], -n1[2]] : n1;
      let l = Lz.a + Lz.d * Math.max(0, dirEscSK(nl, Lz.k)) + Lz.ra * Math.pow(1 - Math.min(1, Math.abs(cara)), 1.6) * Math.max(0, dirEscSK(nl, Lz.r) + .25) + (q.ocu ? tono * .3 + q.ocu : tono + (q.osc || 0)) + (dos && cara < 0 ? .05 : 0);
      if (l > .56) l = .56 + (l - .56) * .45;
      const tn = Math.max(0, Math.min(11, Math.round(l * 11))), K = DIR_CLASE_SK[cl], px = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]), esc = px < K.h * .3 ? 4 : px < K.h * .62 ? 2 : 1;
      let ax = Pd[0] - Pi[0], ay = Pd[1] - Pi[1]; const al = Math.hypot(ax, ay), an = An * P0[2]; if (al < an * .14) { const e = an * .14 / (al || 1); ax *= e; ay *= e; if (al < .01) ax = an * .14; }   /* de canto queda un filo */
      const c = dirPlumaLzSK(cl, sil ? 0 : tn, sem % 3, esq, esc, q.ocu ? 1 : 0), w = c.width, h = c.height;
      g.setTransform(ax / w, ay / w, (P1[0] - P0[0]) / h, (P1[1] - P0[1]) / h, P0[0] - ax / 2, P0[1] - ay / 2); g.drawImage(c, 0, 0); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    if (q.tubos) for (const T of q.tubos) dirTuboSK(g, T.p.map(p => { const a = dirSumSK(dirApSK(M, p), t0), b = V.P(a); return [b[0], b[1], p[3] * b[2], a[2] / V.res]; }), T.mat, esq, q.ocu ? { ...T, ocu: 1 } : T);
    if (q.pinta) q.pinta(g, V, M, t0); }
  g.setTransform(1, 0, 0, 1, 0, 0); }
/* un tubo (dedo, uña, pico): cadena de puntos [x, y, r, z] en px, sombreado píxel a píxel. mat: 'piel' (escamas) | 'garra' | 'pico' */
function dirTuboSK(g, P0, mat, esq, o = {}) {
  const P = []; for (let i = 0; i < P0.length - 1; i++) { const a = P0[Math.max(0, i - 1)], b = P0[i], c = P0[i + 1], d = P0[Math.min(P0.length - 1, i + 2)]; for (let k = 0; k < 5; k++) { const u = k / 5, u2 = u * u, u3 = u2 * u; P.push([0, 1, 2, 3].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u3))); } } P.push(P0[P0.length - 1]); for (const p of P) p[2] = Math.max(.3, p[2]);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, S = [0]; for (const [x, y, r] of P) { x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r); }
  for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], (P[i][3] || 0) - (P[i - 1][3] || 0)));
  x0 = Math.max(-2, Math.floor(x0) - 1); y0 = Math.max(-2, Math.floor(y0) - 1); x1 = Math.min(g.canvas.width + 2, Math.ceil(x1) + 1); y1 = Math.min(g.canvas.height + 2, Math.ceil(y1) + 1); if (x1 <= x0 || y1 <= y0) return;
  const R = (o.ocu ? DIR_RAMPA_SK : mat === 'piel' ? DIR_PIEL_SK : DIR_CUERNO_SK)[esq], K = DIR_LUZ_SK[esq].k, n = P.length, tot = S[n - 1] || 1, escama = (o.escama ?? 1) * P0[0][2];
  const lz = dirLzSK(x1 - x0, y1 - y0, (ix, iy) => { const x = ix + x0 + .5, y = iy + y0 + .5; let mejor = -1e9, M = null;
    for (let i = 0; i < n - 1; i++) { const a = P[i], b = P[i + 1], vx = b[0] - a[0], vy = b[1] - a[1], L2 = vx * vx + vy * vy || 1, u = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / L2)), r = a[2] + (b[2] - a[2]) * u; if (r <= .2) continue;
      const dx = x - a[0] - vx * u, dy = y - a[1] - vy * u, d2 = dx * dx + dy * dy; if (d2 > r * r) continue; const h = Math.sqrt(r * r - d2), z = (a[3] || 0) + ((b[3] || 0) - (a[3] || 0)) * u + h; const cerca = -d2 / (r * r); if (cerca > mejor) { mejor = cerca; const l_ = Math.sqrt(L2), lat = (vx * dy - vy * dx) / l_ / r, dentro = mat !== 'pico' && (u > 0 || i > 0) && (u < 1 || i < n - 2); M = dentro ? [-vy / l_ * lat, vx / l_ * lat, Math.sqrt(Math.max(0, 1 - lat * lat)), S[i] + (S[i + 1] - S[i]) * u, r, lat] : [dx / r, dy / r, h / r, S[i] + (S[i + 1] - S[i]) * u, r, lat]; } }
    if (!M) return null; const [nx, ny, nz, s, r, lat] = M, q = s / tot; if (o.sil) return R[0];
    let l = .12 + .6 * Math.max(0, nx * K[0] - ny * K[1] + nz * K[2]), bor = 1 - Math.hypot(nx, ny);
    if (mat === 'piel') { const e = s / escama * 2.1 + Math.abs(lat) * .5, f = e - Math.floor(e), id = Math.floor(e); l += .1 * (f - .5) - (f < .16 ? .13 : 0) + (f > .84 ? .08 : 0) + (dirHashSK(id, 3) - .5) * .05; if (Math.abs(lat) > .7) l -= .05 * (f > .5 ? 1 : 0); l += (dirHashSK(ix, iy) - .5) * .05; }
    else { l = l * .62 - .05 + (mat === 'pico' ? .08 : 0); const es = Math.pow(Math.max(0, nx * K[0] - ny * K[1] + nz * (K[2] + .75)) / 1.32, mat === 'pico' ? 44 : 26) * (mat === 'pico' ? .8 : 1); l += es * (esq === 'luna' ? .8 : .4) * (o.ocu ? .12 : 1); if (o.ocu) l = .1 + l * .5;  if (mat === 'pico' && o.linea !== false && Math.abs(lat) < 1.1 / r && nz > .55) l -= .3; }
    if (ny < 0 && bor < .2) l += .34 * (1 - bor / .2) * Math.max(0, -ny * .8 - nx * .4);                                /* filo de luna por arriba */
    if (bor * r < .9) l -= ny > -.2 ? .22 : 0;
    return dirRampaSK(R, l); }); g.drawImage(lz, x0, y0); }
/* el acabado: borra lo medio transparente, trama a pocos tonos y le da filo a la silueta. fil = color del filo de arriba (o null) */
function dirPosaSK(c, fil, o = {}) { const g = c.getContext('2d'), w = c.width, h = c.height, im = g.getImageData(0, 0, w, h), d = im.data, N = o.tonos ?? 22, q = 255 / N, A = new Uint8Array(w * h);
  for (let i = 0, k = 3; k < d.length; i++, k += 4) A[i] = d[k] > 118 ? 1 : 0;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const k = i * 4; if (!A[i]) { d[k + 3] = 0; continue; } let r = d[k], v = d[k + 1], b = d[k + 2];
    if (fil) { const ar = y > 0 && !A[i - w], iz = x > 0 && !A[i - 1], ab = y < h - 1 && !A[i + w], de = x < w - 1 && !A[i + 1]; if (ar || iz) { const m = ar ? .62 : .34; r += (fil[0] - r) * m; v += (fil[1] - v) * m; b += (fil[2] - b) * m; } else if (ab || de) { r *= .45; v *= .45; b *= .5; } }
    const e = dirDitSK(x, y) - .5; d[k] = Math.round(r / q + e) * q; d[k + 1] = Math.round(v / q + e) * q; d[k + 2] = Math.round(b / q + e) * q; d[k + 3] = 255; }
  g.putImageData(im, 0, 0); return c; }
const DIR_FILO_SK = { luna: [206, 226, 255], ambar: [255, 214, 150] };
/* =====================================================================
   EL MODELO (cm; el origen es el centro de la cabeza; mira hacia +z). Se calcula una vez por pose y se pinta desde donde haga falta.
   ===================================================================== */
const DIR_OJO_SK = { x: 385, y: 60, z: 700, r: 300 };                  /* las antiparras: 6 m de diámetro */
const dirElipSK = (C, r, th, ph) => { const st = Math.sin(th), ct = Math.cos(th), p = [C[0] + r[0] * st * Math.cos(ph), C[1] + r[1] * ct, C[2] + r[2] * st * Math.sin(ph)];
  const n = dirNorSK([st * Math.cos(ph) / r[0], ct / r[1], st * Math.sin(ph) / r[2]]), d = dirNorSK([r[0] * ct * Math.cos(ph), -r[1] * st, r[2] * ct * Math.sin(ph)]); return { p, n, d }; };
let DIR_CAB_SK = null;
/* la cabeza: { atras: plumas de la coronilla y la nuca, cara: el disco, ceja: lo que va por delante de las antiparras } */
function dirCabezaModSK(pen = 1) { const kk = 'k' + Math.round(pen * 8); if (!DIR_CAB_SK) DIR_CAB_SK = {}; if (DIR_CAB_SK[kk]) return DIR_CAB_SK[kk];
  const atras = [], cara = [], ceja = [], pico = [], E = DIR_OJO_SK, H = [880, 760, 780]; let q = 0; const J = () => dirHashSK(++q, 77) - .5;
  /* la coronilla: del cogote hacia la cara (cada fila tapa a la de detrás) */
  for (let th = 174; th > 37; th -= 7.5) { const a = th * PI / 180, per = TAU * Math.sin(a) * 800, n = Math.max(5, Math.round(per / 150)); for (let i = 0; i < n; i++) { const b = (i + (th % 15 ? .5 : 0) + J() * .3) / n * TAU, st = Math.sin(a), ct = Math.cos(a); if (th < 53 && Math.sin(b) < .25) continue;
      const p = [H[0] * st * Math.cos(b), H[1] * st * Math.sin(b), H[2] * ct], nn = dirNorSK([p[0] / H[0] ** 2, p[1] / H[1] ** 2, p[2] / H[2] ** 2]); let d = dirNorSK([H[0] * ct * Math.cos(b), H[1] * ct * Math.sin(b) - 120, -H[2] * st]);
      d = dirNorSK(dirSumSK(dirSumSK(d, nn, -dirEscSK(d, nn)), nn, .16)); const s = dirNorSK(dirCruzSK(d, nn)); atras.push(['c', p, d, s, nn, 300 + J() * 50, 205 + J() * 40, -.03 + J() * .12 + (Math.sin(b) > .5 ? .03 : 0), q]); } }
  /* los penachos (dos orejas de páginas): tiesos si pen = 1, gachos si 0 */
  for (const sg of [-1, 1]) for (let i = 0; i < 7; i++) { const u = i / 6, p = [sg * (400 + 210 * u), 600 - 90 * u, 330 - 40 * Math.abs(u - .5)], ab = lerp(1.25, .12, pen) + (u - .4) * .55, d = dirNorSK([sg * Math.sin(ab), Math.cos(ab), -.18 - .3 * (1 - pen)]), nn = dirNorSK([sg * .12, .25 + .5 * (1 - pen), 1]);
      const n2 = dirNorSK(dirSumSK(nn, d, -dirEscSK(nn, d))); (i % 2 ? ceja : atras).push(['p', p, d, dirNorSK(dirCruzSK(d, n2)), n2, (430 + 330 * Math.sin((u * .8 + .15) * PI)) * (.86 + .14 * pen), 150, .04 - .1 * (i % 2 ? 0 : 1) + J() * .08, q, 1]); J(); }
  /* el disco: dos abanicos de páginas, una por ojo, y la gola oscura que lo cierra */
  const zc = (x, y) => 610 - 230 * Math.pow(Math.abs(x) / 1000, 2.2) - 120 * Math.pow((y - 40) / 700, 2) + 50 * Math.exp(-((x / 160) ** 2));
  const rmax = a => { const c = Math.cos(a), s = Math.sin(a); return c > 0 ? 600 / Math.pow(Math.pow(Math.abs(c), 2.4) + Math.pow(Math.abs(s) * (s > 0 ? 1.16 : .92), 2.4), 1 / 2.4) : 600 / (s > 0 ? 1.16 : .92); };
  const disco = (r0, dr, L, An, tono, cl, z0) => { for (const sg of [-1, 1]) { const n = Math.round(TAU * 560 / (An * .72)); for (let i = 0; i < n; i++) { const a = (i + J() * .25) / n * TAU, rr = (r0 === null ? rmax(a) + dr : Math.min(r0, rmax(a) + 40)), x = E.x + rr * Math.cos(a), y = E.y + rr * Math.sin(a); if (x < 26) continue;
        const L1 = Math.min(L * (1 + J() * .2), r0 === null ? L * 1.1 : Math.max(60, rmax(a) - rr + 70)), p = [sg * x, y, zc(x, y) + z0], d = dirNorSK([sg * Math.cos(a), Math.sin(a), -.16 - .2 * Math.max(0, x - 600) / 400]), n0 = [sg * (.1 + .42 * (x - E.x) / 600), .12 + .3 * (y - E.y) / 700, 1], nn = dirNorSK(dirSumSK(n0, d, -dirEscSK(n0, d)));
        cara.push([cl, p, d, dirNorSK(dirCruzSK(d, nn)), nn, L1, An, tono + J() * .07 - (y < -250 ? .05 : 0), q]); } } };
  disco(null, 40, 230, 150, -.2, 'c', -40); disco(null, -50, 190, 120, -.12, 'c', -10);
  disco(500, 0, 190, 78, .2, 'd', 10); disco(430, 0, 170, 72, .1, 'd', 20); disco(360, 0, 160, 66, .24, 'd', 30); disco(296, 0, 130, 58, .1, 'd', 38);
  /* la uve clara: de la raíz del pico, por encima de cada antiparra, a los penachos */
  for (const sg of [-1, 1]) for (let i = 9; i >= 0; i--) { const u = i / 9, x = 22 + 470 * Math.pow(u, 1.35), y = 70 + 440 * Math.pow(u, .72), a = lerp(.1, 1.02, u), d = dirNorSK([sg * Math.sin(a), Math.cos(a), .06 - .28 * u]), n0 = [sg * -.1, .3, 1], nn = dirNorSK(dirSumSK(n0, d, -dirEscSK(n0, d)));
    for (const k of [1, 0]) ceja.push(['p', [sg * (x + k * 62), y - k * 34, zc(x, y) + 118 - k * 8], d, dirNorSK(dirCruzSK(d, nn)), nn, 270 - 50 * k + 90 * u + J() * 40, 104, .26 - .14 * k + J() * .06, q, 1]); }
  /* los bigotes, a los lados del pico */
  for (const k of [2, 1, 0]) for (const sg of [-1, 1]) for (let i = 0; i < 8; i++) { const u = i / 7, a = lerp(1.75, 2.95, u) + J() * .1, d = dirNorSK([sg * Math.sin(a), Math.cos(a), -.05]), nn = dirNorSK([sg * .3, 0, 1]), n2 = dirNorSK(dirSumSK(nn, d, -dirEscSK(nn, d)));
    pico.push(['b', [sg * (34 + 30 * k), 20 - 70 * u - 60 * k, 700 - 20 * k], d, dirNorSK(dirCruzSK(d, n2)), n2, 215 - 26 * k + 50 * u + J() * 50, 60, .3 - .07 * k + J() * .1, q, 1]); }
  return DIR_CAB_SK[kk] = { atras, cara, ceja, pico }; }
const dirPicoTubosSK = (ab = 0) => { const s = Math.sin(ab * .6), c = Math.cos(ab * .6), B = p => { const y = p[1] + 60, z = p[2] - 620; return [p[0], -60 + y * c - z * s, 620 + z * c + y * s, p[3]]; };
  return [{ mat: 'pico', linea: false, p: [[0, -120, 640, 92], [0, -210, 740, 76], [0, -290, 790, 46], [0, -335, 800, 14]].map(B) }, { mat: 'pico', p: [[0, 10, 660, 112], [0, -60, 800, 122], [0, -170, 892, 98], [0, -290, 905, 64], [0, -390, 868, 34], [0, -455, 818, 8]] }]; };

/* el cuerpo. b = cuánto se echa hacia delante (0 posada, 1.4 volando tumbada) alrededor del cuello; resp = 0…1, el aire */
function dirCuerpoModSK(b = 0, resp = 0, plegada = true) { return dirModCacheSK(`cu${b.toFixed(2)}|${Math.round(resp * 24)}|${plegada ? 1 : 0}`, () => {
  const F = [], cola = [], C = [0, -1720, -180], e = 1 + .035 * resp, r = [1130 * e, 1500, 900 * e]; let q = 0; const J = () => dirHashSK(++q, 31) - .5, piv = [0, -420, -120], M = dirMatSK(0, b, 0), G = p => dirSumSK(dirApSK(M, dirSumSK(p, piv, -1)), piv);
  const mete = (L, cl, p, d, n, Lg, An, tono, dos) => { const nn = dirNorSK(dirSumSK(n, d, -dirEscSK(n, d))), s = dirNorSK(dirCruzSK(d, nn)); L.push([cl, G(p), dirApSK(M, d), dirApSK(M, s), dirApSK(M, nn), Lg, An, tono, q, dos]); };
  for (let i = 4; i >= 0; i--) for (const sg of i ? [-1, 1] : [1]) { const u = sg * i / 4, d = dirNorSK([u * .42, -1, -.22]); mete(cola, 'r', [u * 260, -2900, -420 - 26 * Math.abs(u)], d, [u * .3, -.2, 1], 1250 - 120 * Math.abs(u), 330, -.08 + J() * .06, 1); }
  for (let th = 166; th > 14; th -= 8.2) { const a = th * PI / 180, per = TAU * Math.sin(a) * 920, n = Math.max(6, Math.round(per / 215)); for (let i = 0; i < n; i++) { const ph = (i + (Math.round(th / 8.2) % 2 ? .5 : 0) + J() * .25) / n * TAU, S = dirElipSK(C, r, a, ph), fr = Math.max(0, Math.sin(ph)), d = dirNorSK(dirSumSK(S.d, S.n, .13 + .07 * resp));
      mete(F, fr > .35 ? 'v' : 'c', S.p, d, S.n, 430 + J() * 60, 340 + J() * 40, (fr > .35 ? .09 : -.04) + J() * .1); } }
  /* las alas plegadas: un manto a cada lado, con las largas hasta la cola */
  const ala = []; if (plegada) for (const sg of [-1, 1]) { const Cw = [sg * 420, -1540, -240], rw = [880 * e, 1520, 860];
    for (let i = 8; i >= 0; i--) { const u = i / 8, ph = (sg > 0 ? 0 : PI) - sg * lerp(-.75, .62, u) * 1, S = dirElipSK(Cw, rw, 1.62 + .1 * u, ph); mete(ala, 'r', S.p, dirNorSK([-sg * (.16 + .1 * u), -1, -.12 + .1 * u]), S.n, 1750 - 420 * u, 340, -.12 + J() * .06, 1); }
    for (let th = 104; th > 20; th -= 10) { const a = th * PI / 180, n = Math.max(4, Math.round(9 * Math.sin(a))); for (let i = 0; i < n; i++) { const ph0 = lerp(-1.15, .78, (i + (Math.round(th / 10) % 2 ? .5 : 0)) / n), S = dirElipSK(Cw, rw, a, (sg > 0 ? 0 : PI) - sg * ph0 * -1); mete(ala, 'c', S.p, dirNorSK(dirSumSK(S.d, S.n, .12)), S.n, 470 + J() * 60, 320 + J() * 40, -.1 + J() * .1); } } }
  const relleno = (g, V) => { const P = []; for (let i = 0; i < 9; i++) for (let j = 0; j < 16; j++) { const S = dirElipSK(C, [r[0] * .93, r[1] * .95, r[2] * .93], (i + .5) / 9 * PI, j / 16 * TAU); P.push(V.P(dirApSK(V.M, G(S.p)))); } g.fillStyle = 'rgb(16,18,38)'; g.fill(pPolys([hull(P)])); };
  return { F, cola, ala, G, M, relleno }; }); }
const DIR_MOD_SK = new Map();
function dirModCacheSK(k, f) { let v = DIR_MOD_SK.get(k); if (!v) { v = f(); DIR_MOD_SK.set(k, v); if (DIR_MOD_SK.size > 40) DIR_MOD_SK.delete(DIR_MOD_SK.keys().next().value); } return v; }

/* el ala abierta. A = { a1, a2, a3 (rad: cuánto sube cada tramo sobre la horizontal del cuerpo), at (rad: hacia atrás), abre (0…1: las remeras en abanico) } · b el cuerpo */
function dirAlaModSK(sg, A, b) { const rem = [], cobS = [], cobI = [], X = [sg, 0, 0], T = [0, -Math.cos(b), -Math.sin(b)], N = [0, Math.sin(b), -Math.cos(b)]; let q = sg > 0 ? 500 : 0; const J = () => dirHashSK(++q, 91) - .5;
  const piv = [0, -420, -120], Mb = dirMatSK(0, b, 0), S = dirSumSK(dirApSK(Mb, dirSumSK([sg * 640, -760, -300], piv, -1)), piv), rot = (a, at) => dirNorSK(dirSumSK(dirSumSK([X[0] * Math.cos(a) * Math.cos(at), 0, 0], N, Math.sin(a)), T, Math.cos(a) * Math.sin(at)));
  const u1 = rot(A.a1, (A.at || 0) * .4), u2 = rot(A.a2, -.25 + (A.at || 0) * .5), u3 = rot(A.a3, .12 + (A.at || 0)), El = dirSumSK(S, u1, 1150), Wr = dirSumSK(El, u2, 1350), Hn = dirSumSK(Wr, u3, 1050), ab = A.abre ?? 1;
  const nrm = u => { const n = dirNorSK(dirCruzSK(u, T)); return dirEscSK(n, N) < 0 ? [-n[0], -n[1], -n[2]] : n; }, n1 = nrm(u1), n2 = nrm(u2), n3 = nrm(u3), mez = (a, c, k) => dirNorSK([lerp(a[0], c[0], k), lerp(a[1], c[1], k), lerp(a[2], c[2], k)]), en = (P, Q, k) => [lerp(P[0], Q[0], k), lerp(P[1], Q[1], k), lerp(P[2], Q[2], k)];
  const mete = (L, cl, p, d, n, Lg, An, tono) => { const nn = dirNorSK(dirSumSK(n, d, -dirEscSK(n, d))); L.push([cl, p, d, dirNorSK(dirCruzSK(d, nn)), nn, Lg, An, tono, q, 1]); };
  /* un punto del ala por su recorrido 0 (hombro) … 3 (punta de la mano) → [p, n, u] */
  const W_ = k => k < 1 ? [en(S, El, k), k > .7 ? mez(n1, n2, (k - .7) / .6) : n1, u1] : k < 2 ? [en(El, Wr, k - 1), k > 1.7 ? mez(n2, n3, (k - 1.7) / .6) : k < 1.3 ? mez(n1, n2, .5 + (k - 1) / .6) : n2, u2] : [en(Wr, Hn, k - 2), k < 2.3 ? mez(n2, n3, .5 + (k - 2) / .6) : n3, u3];
  const curva = .12;
  /* remeras: 10 de la mano (en abanico), 11 del brazo, 5 junto al cuerpo; de fuera adentro */
  for (let i = 0; i < 10; i++) { const u = 1 - i / 9, [p, n, uu] = W_(2.02 + .96 * u), fan = lerp(.2, 1.5, Math.pow(u, 1.1)) * ab, d = dirNorSK(dirSumSK(dirSumSK([T[0] * Math.cos(fan), T[1] * Math.cos(fan), T[2] * Math.cos(fan)], uu, Math.sin(fan)), n, -curva)); mete(rem, 'r', p, d, n, 2200 + 420 * Math.sin(u * PI * .8) - 260 * u, 345, -.02 + J() * .06 - .05 * (i % 2)); }
  for (let i = 0; i < 11; i++) { const u = 1 - i / 10, [p, n, uu] = W_(1.02 + .98 * u), fan = lerp(-.02, .22, u) * ab, d = dirNorSK(dirSumSK(dirSumSK(T, uu, Math.tan(fan)), n, -curva)); mete(rem, 'r', p, d, n, 1750 + 380 * u, 400, -.02 + J() * .06 - .05 * (i % 2)); }
  for (let i = 0; i < 6; i++) { const u = 1 - i / 5, [p, n, uu] = W_(.08 + .9 * u), d = dirNorSK(dirSumSK(dirSumSK(T, uu, -.12), n, -curva)); mete(rem, 'r', p, d, n, 1500 + 240 * u, 420, -.03 + J() * .06); }
  /* coberteras: cuatro filas por arriba y cuatro por abajo, de la más larga a la del borde de ataque */
  for (const [L, sn] of [[cobS, 1], [cobI, -1]]) for (let f = 0; f < 5; f++) { const n = 22 + f * 2; for (let i = 0; i < n; i++) { const k = 2.98 * (1 - (i + (f % 2 ? .5 : 0)) / n), [p, nn, uu] = W_(Math.max(.02, k)), ch = [420, 210, 20, -150, -270][f], fan = (k > 2 ? lerp(.1, 1.1, k - 2) : 0) * ab, d = dirNorSK(dirSumSK(dirSumSK([T[0] * Math.cos(fan), T[1] * Math.cos(fan), T[2] * Math.cos(fan)], uu, Math.sin(fan)), nn, sn * .1 - curva * .5));
      mete(L, f ? 'c' : 'v', dirSumSK(dirSumSK(p, d, ch), nn, sn * (30 + 14 * f)), d, [nn[0] * sn, nn[1] * sn, nn[2] * sn], [880, 640, 500, 400, 330][f] * (k > 2.6 ? .8 : 1), [380, 330, 290, 250, 210][f], (sn > 0 ? [-.02, .03, -.03, .02, .06] : [.1, .05, .12, .06, .1])[f] + J() * .09); } }
  return { rem, cobS, cobI, N, S, El, Wr, Hn, c: en(El, Wr, .3) }; }

/* las patas. tipo: 'posa' (agarrada a una barra), 'ataca' (dedos abiertos, uñas al frente), 'vuelo' (recogidas) · da los tubos de una pata con el tobillo en P */
function dirPataTubosSK(P, dirP, abre, k = 1, sg = 1) { /* dirP: hacia dónde mira la palma (unitario) */
  const D = dirNorSK(dirP), arr = Math.abs(D[1]) > .9 ? [0, 0, 1] : [0, 1, 0], S = dirNorSK(dirCruzSK(arr, D)), Up = dirCruzSK(D, S), T = [];
  for (const [a, L, g] of [[2.9, .85, 1], [-.62, 1, 1], [.62, 1.02, 1], [.02, 1.12, 1.05]]) { const lat = Math.sin(a), ver = Math.cos(a), base = [S[0] * lat + Up[0] * ver, S[1] * lat + Up[1] * ver, S[2] * lat + Up[2] * ver], ang = lerp(1.25, .25, abre), pts = []; let p = dirSumSK(P, base, 60 * k), h = 1.5 - ang * .9;
    const paso = 150 * k * L, R = [88, 80, 70, 58].map(r => r * k * g); let th = lerp(1.15, .18, abre); pts.push([...P, 105 * k]);
    for (let i = 0; i < 3; i++) { const v = dirNorSK(dirSumSK([base[0] * Math.cos(th), base[1] * Math.cos(th), base[2] * Math.cos(th)], D, Math.sin(th))); p = dirSumSK(p, v, paso); pts.push([...p, R[i + 1]]); th += lerp(.62, .34, abre); }
    const U = [[...p, 50 * k * g]]; for (let i = 0; i < 4; i++) { const v = dirNorSK(dirSumSK([base[0] * Math.cos(th), base[1] * Math.cos(th), base[2] * Math.cos(th)], D, Math.sin(th))); p = dirSumSK(p, v, 72 * k * L); U.push([...p, [38, 28, 17, 4][i] * k * g]); th += .34; }
    T.push({ mat: 'piel', p: pts }, { mat: 'garra', p: U }); }
  return T; }
/* la calza de plumas de una pata: de A (muslo) a B (tobillo) */
function dirCalzaSK(A, B, r0, r1, sem) { const F = [], d = dirNorSK(dirSumSK(B, A, -1)), L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), a = Math.abs(d[1]) > .9 ? [0, 0, 1] : [0, 1, 0], s = dirNorSK(dirCruzSK(d, a)), u = dirCruzSK(s, d), n = Math.max(3, Math.round(L / 130)); let q = sem * 100;
  for (let i = n; i >= 0; i--) { const v = i / n, r = lerp(r0, r1, v), m = Math.max(7, Math.round(TAU * r / 150)), c = dirSumSK(A, d, L * v * .92); for (let j = 0; j < m; j++) { const f = (j + (i % 2) * .5) / m * TAU, nn = dirNorSK([s[0] * Math.cos(f) + u[0] * Math.sin(f), s[1] * Math.cos(f) + u[1] * Math.sin(f), s[2] * Math.cos(f) + u[2] * Math.sin(f)]), dd = dirNorSK(dirSumSK(d, nn, .16)), n2 = dirNorSK(dirSumSK(nn, dd, -dirEscSK(nn, dd))); q++;
      F.push(['v', dirSumSK(c, nn, r), dd, dirNorSK(dirCruzSK(dd, n2)), n2, 300, 190, .1 + (dirHashSK(q, 4) - .5) * .12, q]); } } return F; }

/* =====================================================================
   LA POSE ENTERA → grupos para dirPintaSK. q = { giro, ladea, cabeceo (de la cabeza, rad) · pen (penachos 0…1) · pico (0…1 abierto) · b (cuerpo) · resp ·
   ala: null (plegadas) | { a1, a2, a3, at, abre } o [izq, der] · patas: 'posa' | 'ataca' | 'vuelo' | null · solo: 'cabeza' | null · hunde (0…1: la cabeza en las plumas) }
   ===================================================================== */
function dirCabezaGruposSK(q) { const C = dirCabezaModSK(q.pen ?? 1), M = dirMulSK(dirMatSK(0, 0, q.ladea || 0), dirMulSK(dirMatSK(0, q.cabeceo || 0, 0), dirMatSK(q.giro || 0, 0, 0))), hu = q.hunde || 0, t = [0, -330 * hu, 40 * hu];
  return { M, t, detras: { M, t, F: C.atras }, cara: { M, t, F: C.cara }, ceja: { M, t, F: C.ceja }, pico: { M, t, tubos: dirPicoTubosSK(q.pico || 0) }, bigote: { M, t, F: C.pico } }; }
function dirGruposSK(q) { const b = q.b || 0, G = [], alas = q.ala ? (Array.isArray(q.ala) ? q.ala : [q.ala, q.ala]) : null, cu = dirCuerpoModSK(b, q.resp || 0, !alas);
  G.push({ F: cu.cola, c: cu.G([0, -3300, -500]) }, { pinta: cu.relleno, c: cu.G([0, -1700, -180]), z0: -2 }, { F: cu.F, c: cu.G([0, -1700, -180]) });
  if (cu.ala.length) for (const sg of [-1, 1]) G.push({ F: cu.ala.filter(f => f[1][0] * sg > 0), c: cu.G([sg * 700, -1700, -160]) });
  if (alas) [-1, 1].forEach((sg, i) => G.push({ ala: dirAlaModSK(sg, alas[i], b) }));
  if (q.patas) for (const sg of [-1, 1]) { const cad = cu.G([sg * 400, -2780, 180]);
    const pie = q.patas === 'posa' ? cu.G([sg * 430, -3330, 420]) : q.patas === 'ataca' ? [sg * 640, cad[1] + 1050, cad[2] + 2100] : dirSumSK(cad, cu.G([0, -2780, 180]).map((v, i) => cu.G([0, -3400, 60])[i] - v), .8);
    const pal = q.patas === 'ataca' ? [sg * .1, -.06, 1] : q.patas === 'posa' ? [0, -1, .25] : dirNorSK(dirSumSK(pie, cad, -1));
    G.push({ F: dirCalzaSK(cad, pie, 330, 120, sg + 2), c: dirSumSK(cad, pie, 0), z0: 60 }, { tubos: dirPataTubosSK(pie, pal, q.patas === 'ataca' ? (q.garra ?? 1) : q.patas === 'posa' ? .35 : .1, q.patas === 'vuelo' ? .9 : q.patas === 'ataca' ? 1.75 : 1.25, sg), c: pie, z0: 200 }); }
  return G; }
/* =====================================================================
   LAS DOS LUNAS. Un ojo con su antiparra de plata, compuesto píxel a píxel en n × n: la luna (mares y cráteres), la pupila, los párpados
   (hojas en abanico: cerrado, es un rosetón del techo) y el aro.
   E = { abre 0…1, mx, my (−1…1, adónde mira la pupila), pup (0…1: pequeña → enorme), ceño 0…1 (el párpado de arriba cae hacia el pico), sg (−1 el de la izquierda del cuadro) }
   ===================================================================== */
function dirLunaTexSK(n) { return dirCacheSK('luna' + n, () => { const r = n / 2, o = { width: n, height: n, L: new Float32Array(n * n) };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = (x + .5 - r) / r, v = (y + .5 - r) / r, d = Math.hypot(u, v); let l = .9 - .12 * d * d - .3 * Math.pow(Math.min(1.1, d), 7);
    const ma = FBM(u * 1.5 + 3.1, v * 1.5 + 8.2, 4); l -= .3 * sm((ma + .03) / .2); l += FBM(u * 5 + 9, v * 5 + 2, 3) * .12;
    for (let i = 0; i < 26; i++) { const a = dirHashSK(i, 5) * TAU, q = Math.sqrt(dirHashSK(i, 6)) * .95, cx = Math.cos(a) * q, cy = Math.sin(a) * q, cr = .022 + .075 * Math.pow(dirHashSK(i, 7), 3), e = Math.hypot(u - cx, v - cy) / cr; if (e < 1.5) { const s = ((u - cx) + (v - cy)) / cr / 1.5; l += e < .8 ? s * .2 - .09 : e < 1.15 ? -s * .22 + .06 : .05 * (1.5 - e); } }
    o.L[y * n + x] = l; } return o; }, true); }
const DIR_IRIS_SK = [[8, 10, 26], [30, 38, 74], [70, 86, 130], [122, 142, 180], [174, 192, 214], [214, 226, 236], [240, 245, 246], [255, 254, 246]];
function dirOjoLzSK(n, E, esq) { const Q = v => Math.round(v * 24) / 24, ab = E.abre <= .004 ? 0 : Math.max(.02, Math.round(E.abre * 40) / 40), mx = Q(E.mx || 0), my = Q(E.my || 0), pu = Math.round((E.pup ?? .4) * 16) / 16, ce = Math.round((E.cenyo || 0) * 8) / 8, sg = E.sg;
  return dirCacheSK(`ojo${n}|${ab}|${ab ? [mx, my, pu] : ''}|${ce}|${sg}|${esq}|${E.dim ? 1 : 0}`, () => { const T = ab ? dirLunaTexSK(n) : null, r = n / 2, RP = DIR_RAMPA_SK[esq], RS = DIR_CUERNO_SK[esq], ri = .845, pr = .2 + .4 * pu, K = DIR_LUZ_SK[esq].k;
    return dirLzSK(n, n, (x, y) => { const u = (x + .5 - r) / r, v = (y + .5 - r) / r, d = Math.hypot(u, v); if (d > 1) return null;
      if (d > ri) { /* el aro: un toro de plata con muescas, y el puente se pone aparte */ const w = (d - (ri + 1) / 2) / ((1 - ri) / 2), nx = u / d * w, ny = v / d * w, nz = Math.sqrt(Math.max(0, 1 - w * w)), ld = Math.max(0, nx * K[0] - ny * K[1] + nz * K[2]); let l = .16 + .5 * ld + .75 * Math.pow(Math.max(0, (nx * K[0] - ny * K[1] + nz * (K[2] + 1)) / 1.45), 16);
        const an = Math.atan2(v, u), m = (an / TAU * 48 + 48) % 1; if (m < .13 && Math.abs(w) < .72) l -= .16; if (Math.abs(w) > .86) l -= .2; if (E.dim) return dirRampaSK(RP, Math.min(1, l) * .3 + .13); return dirRampaSK(RS, l); }
      const uu = u / ri, vv = v / ri, cap = Math.sqrt(Math.max(0, 1 - uu * uu)), cer = .2 + .3 * cap, inc = ce * (-uu * sg) * .3;   /* la línea cerrada cuelga: una sonrisa al revés del revés */
      const ys = lerp(cer, -1.08, sm(ab)) + (ab ? (ce * .5 + inc) * sm(ab * 1.4) : 0), yi = lerp(cer, 1.1, Math.pow(ab, .8)), px = 1.2 / (r * ri);
      if (vv < ys || vv > yi) { /* párpado: hojitas en filas que siguen el borde */ const sup = vv < ys, q = sup ? ys - vv : vv - yi, filas = q / .17, f = Math.floor(filas), en = filas - f, col = uu * (sup ? 7 : 6) + (f % 2) * .5 + 40, cu = col - Math.floor(col), esc = .55 * Math.pow(Math.abs(cu - .5) * 2, 2.2); let l = sup ? .42 - .1 * f * .5 : .3;
        l += (en < esc ? -.17 : (en - esc < .16 ? .15 : 0)) + (1 - en) * .1 + (dirHashSK(Math.floor(col), f + (sup ? 3 : 9)) - .5) * .1 - .22 * Math.pow(d / ri, 6); if (Math.abs(cu - .5) < .05 && en > esc + .2) l += .1;
        if (q < px * 2.2) l = sup ? .03 : .1; else if (q < px * 4.4 && sup) l += .16; l += (dirHashSK(x, y) - .5) * .04; if (esq === 'ambar') l = l * .85 + (vv > 0 ? .1 : -.02); return dirRampaSK(RP, l); }
      /* la luna */
      const ox = Math.round(mx * .1 * r), oy = Math.round(my * .1 * r), ix = Math.max(0, Math.min(n - 1, x - ox)), iy = Math.max(0, Math.min(n - 1, y - oy)); let l = T.L[iy * n + ix] * (1 - .55 * Math.pow(d / ri, 9));
      const dx = u - mx * .3, dy = v - my * .3, dp = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
      const ren = 1 - sm((ab - .05) / .16); if (dp < pr) { l = .0 + .07 * Math.max(0, (dp / pr - .8) * 5); } else if (dp < pr + .035) l = .22; else { const q = (dp - pr) / .2; if (q < 1) l = l * lerp(.68, 1, q) + (dirHashSK(Math.floor(an * 17), 4) - .5) * .16 * (1 - q); }
      if (Math.abs(vv - ys) < .2 && vv > ys) l *= .5 + .5 * (vv - ys) / .2; if (ren > 0) l = Math.max(l, lerp(l, .97 - .5 * uu * uu, ren));                                    /* la sombra del párpado */
      const g1 = Math.hypot((u + .3) * 1.1, (v + .36) * 1.25), g2 = Math.hypot(u - .26, v - .34); const gk = n < 48 ? .72 : 1; if (g1 < .115 * gk) l = 1; else if (g1 < .135 * gk) l = Math.max(l, .7); if (g2 < .05 && n > 40) l = Math.max(l, .92);
      return dirRampaSK(DIR_IRIS_SK, l); }); }); }
/* =====================================================================
   HORNEAR Y PONER. dirHornoSK(q (la pose), vis ({ giro, cabeceo, ladeo, D } de la cámara, rad), res (cm por píxel), esq, o) →
   { base (todo lo de detrás de los ojos), sobre (cejas, bigotes, pico y lo que quede delante), ojos: [{ c, ax, ay, cara, sg }], an: { cabeza, pico, coronilla, pieI, pieD } }
   todo en píxeles desde el origen (el centro de la cabeza, si no se mueve). Cada capa = { c, x, y } recortada a lo pintado.
   o.marco [x0, y0, x1, y1] (px): lo que se sale no se pinta (para los planos cercanos). ===================================================================== */
function dirMideSK(G, V) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const v = p => { const a = V.P(p); if (a[0] < x0) x0 = a[0]; if (a[0] > x1) x1 = a[0]; if (a[1] < y0) y0 = a[1]; if (a[1] > y1) y1 = a[1]; };
  for (const q of G) { const M = q.M ? dirMulSK(V.M, q.M) : V.M, t0 = dirApSK(V.M, q.t || [0, 0, 0]); if (q.F) for (const f of q.F) { const p = dirSumSK(dirApSK(M, f[1]), t0); v(p); v(dirSumSK(p, dirApSK(M, f[2]), f[5] * 1.04)); } if (q.tubos) for (const T of q.tubos) for (const p of T.p) { const a = dirSumSK(dirApSK(M, p), t0); v(dirSumSK(a, [p[3], p[3], 0])); v(dirSumSK(a, [-p[3], -p[3], 0])); } }
  return [x0, y0, x1, y1]; }
function dirCapaSK(G, V, esq, o, fil) { let [x0, y0, x1, y1] = dirMideSK(G, V); const m = o.marco; if (m) { x0 = Math.max(x0, m[0]); y0 = Math.max(y0, m[1]); x1 = Math.min(x1, m[2]); y1 = Math.min(y1, m[3]); } x0 = Math.floor(x0) - 6; y0 = Math.floor(y0) - 6; const w = Math.ceil(x1) + 6 - x0, h = Math.ceil(y1) + 6 - y0; if (!(w > 0 && h > 0)) return null;
  const c = mk(w, h), g = c.getContext('2d', { willReadFrequently: true }), cx = V.cx, cy = V.cy; V.cx -= x0; V.cy -= y0; dirPintaSK(g, G, V, esq, o); V.cx = cx; V.cy = cy; dirPosaSK(c, fil, o); return { c, x: x0, y: y0 }; }
function dirHornoSK(q, vis, res, esq, o = {}) { const key = 'h' + JSON.stringify([q, vis, res, esq, o.marco || 0, o.sil ? 1 : 0, o.zCab || 0, o.filo === false ? 1 : 0]);
  return dirCacheSK(key, () => { const V = dirVistaSK({ ...vis, res, cx: 0, cy: 0 }), G0 = q.solo === 'cabeza' ? [] : dirGruposSK(q), C = dirCabezaGruposSK(q), G = [], fr = dirApSK(V.M, dirApSK(C.M, [0, 0, 1]))[2], fil = o.sil || o.filo === false ? null : DIR_FILO_SK[esq];
    for (const g of G0) { if (g.ala) { const A = g.ala, arriba = dirApSK(V.M, A.N)[2] > 0, z = dirApSK(V.M, A.S)[2] - 80; (arriba ? [A.cobI, A.rem, A.cobS] : [A.cobS, A.rem, A.cobI]).forEach((F, i) => G.push({ F, z: z + i })); } else G.push({ ...g, z: dirApSK(V.M, g.c)[2] + (g.z0 || 0) }); }
    const zc = dirApSK(V.M, C.t)[2] + (o.zCab ?? 500), mira = fr > -.12; C.detras.z = zc + (mira ? 0 : 3); C.cara.z = zc + (mira ? 1 : 0); C.pico.z = zc + (mira ? 5 : -1); C.bigote.z = zc + (mira ? 4 : -2); C.ceja.z = zc + (mira ? 3 : -3);
    const delante = G.filter(g => g.z > zc), detras = G.filter(g => g.z <= zc), Hn = { ojos: [], an: {}, res, esq };
    Hn.base = dirCapaSK(detras.concat([C.detras], fr > -.7 ? [C.cara] : [], mira ? [] : [C.ceja, C.pico, C.bigote]), V, esq, o, fil);
    const S = (mira ? [C.ceja, C.bigote, C.pico] : []).concat(delante); Hn.sobre = S.length ? dirCapaSK(S, V, esq, o, delante.length ? fil : null) : null;
    const t0 = dirApSK(V.M, C.t), L = p => dirSumSK(dirApSK(V.M, dirApSK(C.M, p)), t0);
    for (const sg of [-1, 1]) { const E = DIR_OJO_SK, n = dirNorSK([sg * .16, .04, 1]), X = dirNorSK([1, 0, -sg * .16]), Y = [0, -1, .04], p = [sg * E.x, E.y, E.z], a = L(p), cara = dirEscSK(dirApSK(V.M, dirApSK(C.M, n)), dirNorSK([-a[0], -a[1], V.D - a[2]])); if (cara < .1) continue;
      const P = V.P(a), Px = V.P(L(dirSumSK(p, X, E.r))), Py = V.P(L(dirSumSK(p, Y, E.r))); Hn.ojos.push({ sg, c: [P[0], P[1]], ax: [Px[0] - P[0], Px[1] - P[1]], ay: [Py[0] - P[0], Py[1] - P[1]], cara }); }
    for (const [k, p] of Object.entries({ cabeza: [0, 0, 0], pico: [0, -455, 818], coronilla: [0, 1000, 200] })) Hn.an[k] = V.P(L(p)).slice(0, 2);
    Hn.width = (Hn.base ? Hn.base.c.width * Hn.base.c.height : 0) + (Hn.sobre ? Hn.sobre.c.width * Hn.sobre.c.height : 0); Hn.height = 1; return Hn; }, o.fijo); }
/* pone un horno en g: (px, py) el origen, s = px de g por px del horno. E = { i, d } (los ojos: izquierda y derecha del CUADRO, sin espejo) o null */
function dirPonSK(g, Hn, px, py, s, E, o = {}) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.globalAlpha = o.a ?? 1; g.translate(Math.round(px), Math.round(py)); if (o.rot) g.rotate(o.rot); g.scale(o.flip ? -s : s, s);
  const pon = L => { const X = Math.round(px), Y = Math.round(py); if (o.rot) { g.drawImage(L.c, L.x, L.y); return; } const u0 = (o.flip ? X - g.canvas.width : -X) / s, u1 = (o.flip ? X : g.canvas.width - X) / s, a = Math.max(0, Math.floor(u0 - L.x) - 1), b = Math.min(L.c.width, Math.ceil(u1 - L.x) + 1), d = Math.max(0, Math.floor(-Y / s - L.y) - 1), e = Math.min(L.c.height, Math.ceil((g.canvas.height - Y) / s - L.y) + 1); if (b > a && e > d) g.drawImage(L.c, a, d, b - a, e - d, L.x + a, L.y + d, b - a, e - d); };
  if (Hn.base && o.base !== false) pon(Hn.base);
  if (E) for (const q of Hn.ojos) { const e = q.sg < 0 ? E.i : E.d; if (e) dirPonOjoSK(g, q, e, Hn.esq); }
  if (Hn.sobre && o.sobre !== false) pon(Hn.sobre); g.restore(); }
/* el tamaño del dibujo del ojo (en escalones, para no repetir) y la carga de los de un horno: Es = lista de { abre, pup, dim… } */
function dirOjoNSK(q) { const n0 = 2 * Math.max(Math.hypot(...q.ax), Math.hypot(...q.ay)); return n0 > 28 ? Math.round(n0 / 4) * 4 : Math.max(6, Math.round(n0)); }
function dirOjosPreSK(Hn, Es) { for (const q of Hn.ojos) for (const e of Es) dirOjoLzSK(dirOjoNSK(q), { pup: .3, mx: 0, my: 0, cenyo: 0, ...e, sg: q.sg }, Hn.esq); }
function dirPonOjoSK(g, q, e, esq) { const n = dirOjoNSK(q), c = dirOjoLzSK(n, { ...e, sg: q.sg }, e.esq || esq);
  g.save(); g.transform(q.ax[0] * 2 / n, q.ax[1] * 2 / n, q.ay[0] * 2 / n, q.ay[1] * 2 / n, q.c[0] - q.ax[0] - q.ay[0], q.c[1] - q.ax[1] - q.ay[1]); g.drawImage(c, 0, 0); g.restore(); }
/* el resplandor de una luna (se suma en «screen»): lienzo hecho una vez */
function dirHaloSK(g, x, y, r, a, col = 'plata', ry = r) { if (a < .01 || r < 1) return; const c = dirCacheSK('halo' + col, () => { const n = 128, k = { plata: [196, 216, 255], violeta: [150, 96, 255], ambar: [255, 190, 110] }[col]; return dirLzSK(n, n, (i, j) => { const d = Math.hypot(i - 63.5, j - 63.5) / 64; if (d >= 1) return null; const v = Math.pow(1 - d, 2.2) * (.12 + .88 * sm((d - .16) / .2)); return [k[0], k[1], k[2], Math.round(255 * v + (dirDitSK(i, j) - .5) * 5)]; }); }, true);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'screen'; g.globalAlpha = Math.min(1, a); g.imageSmoothingEnabled = true; g.drawImage(c, x - r, y - ry, r * 2, ry * 2); g.restore(); }
/* =====================================================================
   EN EL MUNDO 2.5D
   ===================================================================== */
/* cómo está la Directora en cada segundo de la película (por si la escena no quiere pensarlo): los ojos, los penachos y lo hundida que está la cabeza */
function dirEstadoSK(t) { const L = SKLUN, N = SKNAN, ab = (a, d) => sm((t - a) / d);
  if (t < L.lunas + .5 || t > N.luna2 + 2.2) { const v = t > N.luna2 ? sm((t - N.luna2 - 1) / 2) : 1; return { abre: [0, 0], pup: .5, mira: [0, 0], pen: 1 - v, hunde: v, despierta: false }; }
  let i = .065 * ab(L.lunas + .5, .3) + .935 * ab(L.lunas + 1.65, .75), d = .065 * ab(L.lunas + 1.1, .3) + .935 * ab(L.lunas + 1.75, .75), pup = .75 - .45 * ab(L.lunas + 2.65, .4), pen = ab(L.lunas + 1.6, .8), hu = 1 - ab(L.lunas + 1.2, 1.6);
  for (const s of [L.traga + .7, L.fi + .6, L.plumero]) pup += .3 * Math.max(0, 1 - Math.abs(t - s - .12) / .35);          /* un sonido: la pupila se abre de golpe y se ajusta */
  if (t > N.canta3) { const k = ab(N.canta3, 20), cab = .5 - .5 * Math.cos((t - N.canta3) * 1.1); i *= 1 - .4 * k - .12 * k * cab; d *= 1 - .3 * k - .12 * k * cab; pup += .35 * k; pen -= .5 * k; }
  if (t > N.luna1) i *= 1 - ab(N.luna1 + .3, 1.9); if (t > N.luna2) { d *= 1 - ab(N.luna2 + .3, 1.9); hu = ab(N.luna2 + 1.2, 2); pen = Math.min(pen, 1 - ab(N.luna2 + .4, 1.6)); }
  const pq = (t * .19) % 1; if (t > L.gira && t < N.canta3 && pq < .02) { const k = Math.abs(pq / .01 - 1); i *= k; d *= k; }        /* parpadea una vez cada cinco segundos */
  return { abre: [i, d], pup: clamp(pup), mira: [0, 0], pen: clamp(pen), hunde: clamp(hu), despierta: true }; }
/* o → los dos ojos: o.abre (número o [izq, der] del cuadro), o.mira [x, y] (−1…1; x a la derecha, y ABAJO), o.pup, o.cenyo, o.ojosDim */
function dirOjosSK(o) { if (o.abre === false) return null; const a = o.abre ?? 1, A = Array.isArray(a) ? a : [a, a], m = o.mira || [0, 0], e = k => ({ abre: clamp(A[k]), mx: clamp(m[0], -1, 1), my: clamp(m[1], -1, 1), pup: o.pup ?? .3, cenyo: o.cenyo ?? 0, dim: !!o.ojosDim }); return { i: e(0), d: e(1) }; }
const DIR_RES_SK = [3, 4.2, 6, 8.5, 12, 17, 24, 34, 48, 68];
/* la resolución del dibujo a esa distancia: ~2 px de pantalla (a 720p) por píxel de dibujo */
const dirResSK = (z, o) => { if (o.res) return o.res; const q = 2 * (H / 720) / (PS(z) * U * (o.k ?? 1)); return DIR_RES_SK.find(r => r >= q * .74) || 68; };
const dirQSK = (v, n) => Math.round((v || 0) * n) / n;
/* lo común: mete la pose en la lista de profundidad y devuelve los anclajes en cm del mundo */
function dirMeteSK(put_, t, x, y, z, q, vis, o, E) { const k = o.k ?? 1, res = dirResSK(z, o), esq = o.luz === 'ambar' ? 'ambar' : 'luna', fl = o.dir === -1; if (z - CAM.z < 60) return null;
  const Hn = dirHornoSK(q, vis, res, esq, { sil: !!o.sil, zCab: o.zCab, fijo: o.fijo }), ro = (o.rot || 0) * (fl ? -1 : 1), cR = Math.cos(o.rot || 0), sR = Math.sin(o.rot || 0), gi = p => [p[0] * cR - p[1] * sR, p[0] * sR + p[1] * cR], W_ = p_ => { const p = gi(p_); return [x + (fl ? -1 : 1) * p[0] * res * k, y - p[1] * res * k, z]; };
  const pinta = () => { const s = PS(z) * U * res * k, [px, py] = toPx(PJ(x, -y, z)); dirPonSK(ctx, Hn, px, py, s, o.sil && !E ? null : E && fl ? { i: E.i, d: E.d } : E, { a: o.a, flip: fl, rot: ro });
    if (o.niebla) { /* la distancia: se funde con el color del fondo */ }
    const hl = o.halo ?? 1; if (E && hl && !o.sil) for (const e of Hn.ojos) { const c = gi(e.c), q_ = e.sg < 0 ? E.i : E.d, r = Math.hypot(...e.ay) * s; dirHaloSK(ctx, px + (fl ? -1 : 1) * c[0] * s, py + c[1] * s, r * 3.2, .5 * hl * q_.abre * (o.a ?? 1)); } T0(); };
  if (put_) put_(z + (o.dz || 0), pinta); else pinta();
  const R = { cabeza: W_(Hn.an.cabeza), pico: W_(Hn.an.pico), coronilla: W_(Hn.an.coronilla), ojos: Hn.ojos.map(e => ({ sg: fl ? -e.sg : e.sg, c: W_(e.c), r: Math.hypot(...e.ay) * res * k })), Hn, res }; return R; }

/* ---------- posada, y la cabeza que gira ---------- */
function dirPosadaSK(put_, t, x, y, z, o = {}) { const resp = dirQSK(o.resp ?? ronquidoSK(t), 6);
  const q = { patas: o.patas === false ? null : 'posa', giro: dirQSK(o.giro, 24 / PI), ladea: o.solo ? dirLadeoSK(o.ladea) : dirQSK(o.ladea, 8), cabeceo: dirQSK(o.cabeceo, 12), pen: dirQSK(o.pen ?? 1, 4), hunde: dirQSK(o.hunde, 6), resp, pico: dirQSK(o.pico, 4) };
  if (o.solo) q.solo = o.solo; const alt = o.solo ? 0 : 3560 * (o.k ?? 1); return dirMeteSK(put_, t, x, y + alt, z, q, { giro: dirQSK(o.vista, 8), cabeceo: dirQSK(o.picado, 8), D: o.D ?? 14000 }, o.solo ? { ...o, rot: (o.rot || 0) - dirRestoSK((o.ladea || 0) - q.ladea) } : o, dirOjosSK(o)); }
/* la cabeza suelta se hornea recta o ladeada ±0,4375 rad; lo que falte se gira al ponerla (así ladearse no cuesta un horno por paso) */
const dirRestoSK = a => (Math.abs(a) < .025 ? 0 : a);
function dirLadeoSK(a) { return Math.abs(a || 0) < .22 ? 0 : .4375 * Math.sign(a); }
function dirCabezaSK(put_, t, x, y, z, o = {}) { return dirPosadaSK(put_, t, x, y, z, { resp: 0, ...o, solo: 'cabeza' }); }
/* el giro seco del búho: de a a b (rad) en dur s, con un pelín de rebote y nada más. dirGiroSK(t, t0, a, b, dur) → rad */
function dirGiroSK(t, t0, a, b, dur = .34) { const u = (t - t0) / dur; if (u <= 0) return a; if (u < 1) return lerp(a, b, 1 - Math.pow(1 - u, 3.2)); return b + (b - a) * .035 * Math.exp(-(u - 1) * 5) * Math.sin((u - 1) * 9); }

/* ---------- volando ---------- */
/* el aletazo: fase 0…1 (0 arriba, .5 abajo). Lento, hondo y sin un ruido */
function dirAletazoSK(f, amp = 1) { const s = p => Math.cos((f - p) * TAU), sube = Math.max(0, -Math.sin(f * TAU)); return { a1: .16 + .62 * amp * s(0), a2: .06 + .6 * amp * s(.07) - .42 * amp * sube, a3: -.04 + .72 * amp * s(.15) - .5 * amp * sube, at: .06 + .3 * amp * sube, abre: 1 - .3 * amp * sube }; }
const DIR_VISTA_SK = { frente: { v: { D: 9000 }, b: 1.12, cab: 0 }, tresc: { v: { giro: .6, cabeceo: .42, D: 11000 }, b: 1.25, cab: 0 }, perfil: { v: { giro: 1.32, cabeceo: .1, D: 13000 }, b: 1.38, cab: 0 }, arriba: { v: { cabeceo: 1.36, D: 16000 }, b: 1.42, cab: 0 }, abajo: { v: { cabeceo: -1.2, D: 13000 }, b: 1.42, cab: .75 }, espalda: { v: { giro: 2.7, cabeceo: .25, D: 11000 }, b: 1.2, cab: 0 } };
const DIR_ALETEO_SK = 2.6, DIR_FASES_SK = 12;
function dirVueloPoseSK(t, o) { const Vi = DIR_VISTA_SK[o.vista] || DIR_VISTA_SK.frente, pl = o.planea ? 1 : 0, f = o.fase ?? ((t - (o.t0 || 0)) / (o.ritmo ?? DIR_ALETEO_SK)), ff = Math.round((((f % 1) + 1) % 1) * DIR_FASES_SK) % DIR_FASES_SK / DIR_FASES_SK;
  const A = o.ala || (pl ? { a1: .14, a2: .1, a3: .16, at: .12, abre: 1 } : dirAletazoSK(ff, o.amp ?? 1)), R2 = v => Math.round(v * 50) / 50, al = Object.fromEntries(Object.entries(A).map(([k, v]) => [k, R2(v)]));
  return [{ b: o.b ?? Vi.b, patas: o.patas === undefined ? 'vuelo' : o.patas, ala: al, giro: dirQSK(o.giro, 8), ladea: dirQSK(o.ladea, 8), cabeceo: dirQSK(o.cabeceo ?? Vi.cab, 8), pen: dirQSK(o.pen ?? .5, 4), pico: dirQSK(o.pico, 4), ...(o.pose || {}) }, Vi.v, pl ? 0 : .5 - .5 * Math.cos(f * TAU)]; }
function dirVuelaSK(put_, t, x, y, z, o = {}) { const [q, v, baja] = dirVueloPoseSK(t, o), R = dirMeteSK(put_, t, x, y + (o.planea ? 0 : (baja - .5) * 260 * (o.amp ?? 1) * (o.k ?? 1)), z, q, v, { zCab: 300, ...o }, dirOjosSK(o)); return R; }
/* la caída sobre la presa: b 0,6, garras por delante, pico abierto */
function dirAtacaSK(put_, t, x, y, z, o = {}) { const u = clamp(o.u ?? 1); return dirVuelaSK(put_, t, x, y, z, { patas: 'ataca', b: lerp(1.1, .55, Math.round(u * 4) / 4), D: 6000, planea: true, ala: { a1: lerp(.2, .95, u), a2: lerp(.1, .55, u), a3: lerp(.1, .3, u), at: 0, abre: 1 }, pico: u, pen: 1, pup: .1, ...o }); }

/* ---------- la sombra en el suelo (o en los tejados): la silueta de la Directora desde arriba ---------- */
function dirSombraSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, f = o.planea === false ? (((Math.round(((t / DIR_ALETEO_SK) % 1) * 6) % 6) + 6) % 6) / 6 : null, rum = ((Math.round((o.rumbo ?? 0) / (PI / 8)) % 16) + 16) % 16;
  const T = dirCacheSK(`som${f}|${rum}`, () => { const Hn = dirHornoSK({ b: 1.4, patas: null, pen: 0, ala: f === null ? { a1: 0, a2: 0, a3: 0, at: .12, abre: 1 } : dirAletazoSK(f, .7) }, { cabeceo: PI / 2, D: 40000 }, 68, 'luna', { sil: true }), n = 200, c = mk(n, n), g = c.getContext('2d'), a = mk(n / 2, n / 2), h = a.getContext('2d');
    h.translate(n / 4, n / 4); h.rotate(rum * PI / 8 - PI / 2); h.scale(.5, .5); for (const L of [Hn.base, Hn.sobre]) if (L) h.drawImage(L.c, L.x, L.y - 20); h.setTransform(1, 0, 0, 1, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = 'rgb(6,8,24)'; h.fillRect(0, 0, n, n);
    g.imageSmoothingEnabled = true; g.globalAlpha = .34; for (const [i, j] of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]]) g.drawImage(a, i, j, n, n); return { c, width: n, height: n }; });
  const r = 6800 * k * (o.crece ?? 1); (put_ || ((_, f_) => f_()))(o.zs ?? z + r * .9, () => { hplane({ c: T.c }, x - r, x + r, z - r, z + r, -(o.y || 1), { a: o.a ?? .6 }); ctx.globalAlpha = 1; }); return { x, z, r }; }

/* ---------- la pluma del tamaño de una barca (4,6 m) que cae girando ---------- */
function dirPlumaCaeSK(put_, t, x, y, z, o = {}) { const k = o.k ?? 1, dur = o.dur ?? 3, a = o.t0 === undefined ? null : t - o.t0; if (a !== null && a < 0) return null;
  const u = a === null ? 1 : Math.min(1, a / dur), y0 = o.desde ?? 1500, L = (o.largo ?? 460) * k, An = L * .27, quieta = u >= 1, asi = quieta ? 1 : sm((u - .86) / .14);
  const vai = Math.sin(u * dur * 2.5), px = x + (1 - u) * (o.deriva ?? 260) + vai * 150 * (1 - asi) * k, py = y + 26 * k + (y0 - y) * (1 - u) + Math.abs(vai) * 34 * (1 - asi), yaw = lerp((o.giro ?? 2.4) * (1 - u) * TAU * .5, 0, asi) + (o.rumbo ?? 1.15), cab = lerp(-.8 + .55 * Math.cos(u * dur * 2.5 + .6), -PI / 2 + .34, asi), rol = lerp(.75 * Math.cos(u * dur * 2.5), .1, asi);
  const M = dirMulSK(dirMatSK(yaw, 0, 0), dirMatSK(0, cab, rol)), esq = o.luz === 'ambar' ? 'ambar' : 'luna';   /* la pluma en su sitio: a lo largo de +y, mira a +z */
  const pinta = () => { if (z - CAM.z < 60) return; const N_ = 14, Q = i => { const v = i / N_, s = v - .5, cur = 4 * s * s * L * .13; return [[-An / 2, s * L, cur], [An / 2, s * L, cur]].map(p => { const q = dirApSK(M, p); return toPx(PJ(px + q[0], -(py + q[1]), z - q[2])); }); }, n = dirApSK(M, [0, 0, 1]), l = Math.max(2, Math.min(9, Math.round(4.6 + 3.4 * dirEscSK(n[2] < 0 ? [-n[0], -n[1], -n[2]] : n, DIR_LUZ_SK[esq].k)))), c = dirPlumaLzSK('r', l, 1, esq, 1), s = PS(z) * U;
    if (o.sombra !== false) { const al = Math.max(0, py - y), a_ = (o.sombraA ?? .4) * clamp(1.1 - al / 1300); if (a_ > .02) { const [sx, sy] = toPx(PJ(px, -y - 1, z)), rw = L * .5 * s * lerp(.75, 1, asi), rh = rw * .13; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(6,8,24,${a_})`); gr.addColorStop(1, 'rgba(6,8,24,0)'); ctx.translate(sx, sy); ctx.scale(rw, rh); ctx.fillStyle = gr; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); } }
    { const P = [0, 1, 2, 3].map(i => { const v = .03 - i * .07, u_ = v - .5, q = dirApSK(M, [0, u_ * L, 4 * u_ * u_ * L * .13]); return toPx(PJ(px + q[0], -(py + q[1]), z - q[2])); }); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [col, w] of [['rgb(14,18,44)', 15], [esq === 'luna' ? 'rgb(168,186,220)' : 'rgb(236,204,150)', 9]]) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, w * s * k); ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); } ctx.restore(); }   /* el cañón */
    ctx.save(); ctx.imageSmoothingEnabled = false; for (let i = 0; i < N_; i++) { const A = Q(i), B = Q(i + 1), h = c.height / N_, y1 = c.height - (i + 1) * h; const w = c.width; /* de la punta (abajo del lienzo) a la raíz */
      const ex = [(A[1][0] - A[0][0]) / w, (A[1][1] - A[0][1]) / w], ey = [(A[0][0] - B[0][0]) / h, (A[0][1] - B[0][1]) / h]; ctx.setTransform(ex[0], ex[1], ey[0], ey[1], B[0][0], B[0][1]); ctx.drawImage(c, 0, Math.max(0, y1 - .6), w, h + .6, 0, -.6, w, h + 1.2); } ctx.restore(); T0(); };
  (put_ || ((_, f) => f()))(z, pinta); return { x: px, y: py, z, u, quieta }; }
/* =====================================================================
   LA GARRA. El pie agarra por el tobillo con la punta de dos uñas, como quien coge un ratón por la cola. Ancla (0, 0) = el tobillo.
   u: −1 aprieta · 0 sujeta · 1 abierta del todo (cae). Las piezas: detras (la palma, el dedo de atrás, el corazón y la calza) y delante (los dos dedos que pinzan)
   ===================================================================== */
function dirGarraModSK(u, pata) { const ab = Math.max(0, u), ap = Math.max(0, -u), M = (a, c) => a.map((p, i) => p.map((v, j) => v + ((c[i] || p)[j] - v) * ab)), T = (mat, p) => ({ mat, p });
  const e = 1 - .05 * ap, s = p => p.map(q => [q[0] * e, q[1] * (1 - .02 * ap), q[2], q[3]]);
  const A = s(M([[-50, 690, 40, 118], [-250, 640, 90, 100], [-400, 480, 120, 88], [-385, 300, 120, 74], [-290, 190, 110, 58]], [[-50, 690, 40, 118], [-300, 700, 110, 100], [-560, 610, 180, 88], [-690, 440, 200, 74], [-690, 300, 190, 58]]));
  const Au = s(M([[-290, 190, 110, 50], [-190, 105, 90, 40], [-95, 48, 64, 27], [-22, 14, 44, 13], [16, -14, 36, 3]], [[-690, 300, 190, 50], [-650, 170, 180, 40], [-560, 60, 160, 27], [-460, 0, 140, 13], [-400, -20, 130, 3]]));
  const B = s(M([[60, 690, 30, 118], [270, 630, 70, 100], [400, 460, 90, 88], [370, 285, 90, 74], [272, 180, 84, 58]], [[60, 690, 30, 118], [320, 690, 90, 100], [580, 590, 140, 88], [700, 410, 150, 74], [690, 270, 140, 58]]));
  const Bu = s(M([[272, 180, 84, 50], [180, 92, 70, 40], [92, 34, 52, 27], [20, 2, 38, 13], [-18, -26, 34, 3]], [[690, 270, 140, 50], [640, 140, 130, 40], [540, 40, 120, 27], [440, -10, 100, 13], [380, -26, 90, 3]]));
  const C = s(M([[0, 700, -60, 116], [40, 640, -200, 98], [70, 470, -290, 84], [70, 310, -270, 66]], [[0, 700, -60, 116], [30, 690, -220, 98], [40, 600, -380, 84], [40, 460, -440, 66]])), Cu = s(M([[70, 310, -270, 48], [66, 200, -220, 38], [52, 110, -160, 25], [30, 40, -110, 11], [14, 4, -90, 3]], [[40, 460, -440, 48], [40, 330, -440, 38], [40, 230, -410, 25], [36, 160, -360, 11], [30, 130, -340, 3]]));
  const D = [[-70, 740, -40, 112], [-300, 830, -90, 92], [-500, 800, -110, 78], [-640, 690, -110, 60]], Du = [[-640, 690, -110, 46], [-715, 590, -100, 36], [-745, 470, -90, 24], [-725, 370, -80, 10], [-700, 330, -76, 3]];
  const Ca = { arriba: [[60, 2700, -260], [10, 820, -40]], lado: [[1750, -1500, -500], [250, 850, -30]], fuera: [[1500, 2400, -300], [90, 820, -40]] }[pata] || [[60, 2700, -260], [10, 820, -40]];
  return { detras: [{ F: dirCalzaSK(Ca[0], Ca[1], 430, 165, 7), z: -400 }, { tubos: [T('piel', [[0, 760, -40, 150], [10, 690, 10, 146]]), T('piel', D), T('garra', Du), T('piel', C), T('garra', Cu)], z: -300 }], delante: [{ tubos: [T('garra', Bu), T('piel', B), T('garra', Au), T('piel', A)], z: 100 }] }; }
function dirGarraPiezaSK(u, pata, res, esq, o = {}) { return dirCacheSK(`garra${u}|${pata}|${res}|${esq}|${o.sil ? 1 : 0}`, () => { const V = dirVistaSK({ D: 9000, res, cx: 0, cy: 0 }), G = dirGarraModSK(u, pata), fil = o.sil ? null : DIR_FILO_SK[esq], a = dirCapaSK(G.detras, V, esq, { sil: o.sil }, fil), b = dirCapaSK(G.delante, V, esq, { sil: o.sil }, fil); return { a, b, width: a.c.width * a.c.height + b.c.width * b.c.height, height: 1 }; }, true); }
const DIR_GARRA_K_SK = .62;   /* la garra de serie: 5,4 m de ancho, uñas de 2 m */
function dirGarraSK(put_, t, x, y, z, o = {}) { const k = (o.k ?? 1) * DIR_GARRA_K_SK, res = o.res || DIR_RES_SK.find(r => r >= 2 * (H / 720) / (PS(z) * U * k) * .74) || 68, esq = o.luz === 'ambar' ? 'ambar' : 'luna', pata = o.pata || 'arriba';
  const ap = o.aprieta || 0, sac = o.sacude || 0, sx = sac * Math.sin(t * 17) * 46, sy = sac * Math.abs(Math.sin(t * 17 + .6)) * 30, tie = ap * Math.sin(t * 41) * 5, bal = o.balanceo ?? .05, u = Math.round((o.afloja ? clamp(o.afloja) : -clamp(ap)) * 8) / 8;
  const X = x + (sx + tie) * k, Y = y + sy * k, S = dirGarraPiezaSK(u, pata, res, esq, o);
  const pon = L => () => { if (z - CAM.z < 40) return; const s = PS(z) * U * res * k, [px, py] = toPx(PJ(X, -Y, z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(px), Math.round(py)); ctx.scale(o.dir === -1 ? -s : s, s); ctx.drawImage(L.c, L.x, L.y); ctx.restore(); T0(); };
  const zD = o.zDetras ?? z + 4, zF = o.zDelante ?? z - 4, P = put_ || ((_, f) => f()); P(zD, pon(S.a)); P(zF, pon(S.b));
  return { pie: [X, Y, z], ang: sac * .3 * Math.sin(t * 17 - .9) + bal * Math.sin(t * 1.25) * (1 - sac), suelta: (o.afloja || 0) > .35, palma: [X, Y + 690 * k, z], zDetras: zD, zDelante: zF }; }

/* ---------- ella con SKI colgando: la cabeza detrás, ladeada, y la pata que lo levanta delante de la cara. Ancla: el TOBILLO de SKI ---------- */
function dirTieneSK(put_, t, x, y, z, o = {}) { const k = o.k ?? 1, G = dirGarraSK(put_, t, x, y, z, { pata: 'lado', luz: o.luz, aprieta: o.aprieta, sacude: o.sacude, afloja: o.afloja, k, res: o.resGarra, balanceo: o.balanceo });
  const [dx, dy, dz] = o.cara || [-330, -120, 1500], C = o.cabeza === false ? null : dirCabezaSK(put_, t, x + dx * k, y + dy * k, z + dz * k, { ladea: .42, pup: .35, mira: [.35, 0], ...o, k, res: o.res || Math.max(4.2, dirResSK(z + dz * k, { k })), pico: o.pico, abre: o.abre ?? 1 }); return { ...G, cabeza: C }; }
/* encuadres (para cEnc) relativos al tobillo [x, y, z]: dirEncSK('dos' | 'cerca' | 'cuelga' | 'suela', [x, y, z]) → lo que se le pasa a camSet */
function dirEncSK(cual, [x, y, z]) { const q = { dos: [x - 190, .95, y - 20, 1250], cerca: [x - 60, 2.3, y - 60, 1250], cuelga: [x, 2.1, y - 40, 1200], cara: [x - 330, .62, y - 60, 1700], garra: [x - 20, .9, y + 170, 1300] }[cual], Z = z - q[3]; return { x: q[0], y: -q[2], z: Z, zoom: q[1] * q[3] / FOC, tx: 0, ty: 0 }; }

/* =====================================================================
   EL TECHO. La Directora dormida ES la cúpula: el manto de plumas forra la bóveda (60 m de ancho) con la cara en medio, mirando al suelo.
   ===================================================================== */
const DIR_CUP_SK = { Rb: 3000, Rv: 2300 };
function dirCupTSK(vista) { return vista === 'boveda' ? { alfa: .62, p: .5, cam: [0, -1300, 2300], f: 400 } : { alfa: 0, p: PI / 2, cam: [0, -1750, 0], f: 452 }; }
function dirMantoModSK(resp, vista) { return dirModCacheSK(`man${resp}|${vista}`, () => { const { alfa } = dirCupTSK(vista), { Rb, Rv } = DIR_CUP_SK, ca = Math.cos(alfa), sa = Math.sin(alfa), a = [0, ca, -sa], e1 = [0, sa, ca], hin = 1 - .035 * resp, F = []; let q = 0; const J = () => dirHashSK(++q, 57) - .5;
  const W_ = (g, b) => { const sg = Math.sin(g), cg = Math.cos(g), cb = Math.cos(b), sb = Math.sin(b); return [cb * sg, a[1] * cg + e1[1] * sb * sg, a[2] * cg + e1[2] * sb * sg]; }, Pt = w => [w[0] * Rb * hin, w[1] * Rv * (1 - .05 * resp), w[2] * Rb * hin];
  let g = 2.5, i = 0; while (g > .12) { const m = Math.max(8, Math.round(TAU * Math.sin(g) * Rb / (g > .9 ? 330 : 235))); for (let j = 0; j < m; j++) { const b = (j + (i % 2) * .5 + J() * .25) / m * TAU, w = W_(g, b); if (w[1] < .03) continue; const p = Pt(w), n = dirNorSK([-w[0] / Rb, -w[1] / Rv, -w[2] / Rb]), p2 = Pt(W_(g + .02, b)), d0 = dirNorSK(dirSumSK(p2, p, -1)), d = dirNorSK(dirSumSK(dirSumSK(d0, n, -dirEscSK(d0, n)), n, .1 + .09 * resp)), n2 = dirNorSK(dirSumSK(n, d, -dirEscSK(n, d)));
      const bajo = w[1] < .42, cl = bajo ? 'r' : 'c', L = bajo ? 1250 : g > .75 ? 620 : 430; F.push([cl, p, d, dirNorSK(dirCruzSK(d, n2)), n2, L * (1 + J() * .14), bajo ? 350 : g > .75 ? 420 : 345, lerp(.13, -.1, w[1]) + J() * .1 - .05 * (i % 2), q, 1]); }
    g -= g > 1.35 ? .16 : g > .75 ? .115 : .085; i++; }
  /* el rosetón que cierra el centro cuando la cara no se ve */
  const roseton = []; [[.205, 19, 400, 290], [.15, 15, 380, 270], [.1, 12, 330, 240], [.055, 9, 260, 200], [.012, 7, 190, 140]].forEach(([g_, m, Lp, An], k) => { for (let j = 0; j < m; j++) { const b = (j + (k % 2) * .5 + J() * .2) / m * TAU, w = W_(g_, b), p = Pt(w), n = dirNorSK([-w[0] / Rb, -w[1] / Rv, -w[2] / Rb]), d0 = dirNorSK(dirSumSK(Pt(W_(g_ + .02, b)), p, -1)), d = dirNorSK(dirSumSK(dirSumSK(d0, n, -dirEscSK(d0, n)), n, .1 + .09 * resp)), n2 = dirNorSK(dirSumSK(n, d, -dirEscSK(n, d))); roseton.push(['c', dirSumSK(p, n, 14 * k), d, dirNorSK(dirCruzSK(d, n2)), n2, Lp * (1 + J() * .12), An, -.09 + J() * .1 - .04 * (k % 2), q, 1]); } });
  const Mc = [1, 0, 0, 0, e1[1], -a[1], 0, e1[2], -a[2]], t = dirSumSK(Pt(a), a, -430 - 90 * resp); return { F, roseton, Mc, t }; }); }
/* el horno de la bóveda: { base, sobre, ojos }, en px desde el centro del cuadro. vacia = la cúpula sin ella (costillas, y el ojo de buey con la noche) */
const DIR_MARCA_SK = .24;   /* cuánto asoma la cara con revela 0 */
function dirTechoHornoSK(resp, vista, esq, o = {}) { return dirCacheSK(`techo${resp}|${vista}|${esq}|${o.vacia ? 'v' : o.nada ? 'n' : o.ocu ? 'o' : ''}`, () => { const C = dirCupTSK(vista), D = 10000, V = dirVistaSK({ cabeceo: -C.p, D, res: D / C.f, cx: 0, cy: 0 }), M = V.M, off = [D * M[6] - C.cam[0], D * M[7] - C.cam[1], D * M[8] - C.cam[2]], marco = vista === 'boveda' ? [-440, -300, 440, 260] : [-330, -190, 330, 190], Hn = { ojos: [], an: {}, esq };
    if (o.vacia) { const c = mk(marco[2] - marco[0], marco[3] - marco[1]), g = c.getContext('2d', { willReadFrequently: true }), { Rb, Rv } = DIR_CUP_SK, Q = (el, az) => { const p = dirSumSK(dirApSK(M, [Math.cos(el) * Math.cos(az) * Rb, Math.sin(el) * Rv, Math.cos(el) * Math.sin(az) * Rb]), dirApSK(M, off)), b = V.P(p); return [b[0] - marco[0], b[1] - marco[1], D - p[2]]; }; const R = DIR_RAMPA_SK[esq], NA = 32, EL = [0, .22, .46, .72, 1, 1.24];
      const poli = (P, col) => { g.fillStyle = cssc(col); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); };
      for (let i = 0; i < 5; i++) for (let j = 0; j < NA; j++) { const a0 = j / NA * TAU, a1 = (j + 1) / NA * TAU, am = (a0 + a1) / 2; const P = [Q(EL[i], a0), Q(EL[i], a1), Q(EL[i + 1], a1), Q(EL[i + 1], a0)]; if (P.some(p => p[2] < 250)) continue; const l = .15 + .05 * dirHashSK(i, j) + .06 * i / 5 + .05 * Math.max(0, Math.cos(am - 2.2)); poli(P, dirRampaSK(R, l)); const m = (u, v) => { const e = lerp(EL[i], EL[i + 1], v), z = lerp(a0, a1, u); return Q(e, z); }; poli([m(.16, .14), m(.84, .14), m(.84, .86), m(.16, .86)], dirRampaSK(R, l * .45)); poli([m(.24, .2), m(.84, .2), m(.84, .86), m(.24, .86)], dirRampaSK(R, l * .68)); }
      const O = []; for (let j = 0; j < 40; j++) O.push(Q(1.24, j / 40 * TAU)); poli(O, esq === 'luna' ? [92, 124, 190] : [44, 52, 96]); const o2 = O.map(p => [lerp(O.reduce((s, q) => s + q[0], 0) / 40, p[0], .93), lerp(O.reduce((s, q) => s + q[1], 0) / 40, p[1], .93)]); poli(o2, [18, 26, 62]); g.save(); g.clip(pPolys([o2])); const bb = bbx(o2); for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(214,228,255,${.4 + .6 * dirHashSK(i, 2)})`; g.fillRect(Math.round(lerp(bb[0], bb[2], dirHashSK(i, 3))), Math.round(lerp(bb[1], bb[3], dirHashSK(i, 4))), 1, 1); } g.restore();
      dirPosaSK(c, null); Hn.base = { c, x: marco[0], y: marco[1] }; Hn.width = c.width * c.height; Hn.height = 1; return Hn; }
    const mm = dirMantoModSK(resp, vista), cab = dirCabezaModSK(0), t = dirSumSK(mm.t, off), g = F => ({ M: mm.Mc, t, F, ocu: o.ocu || o.nada ? -.1 : 0 }), pic = { M: mm.Mc, t, tubos: dirPicoTubosSK(0), z: 4, ocu: o.ocu || o.nada ? 1 : 0 }; const op = { marco };
    const F2 = mm.F.map(f => f);   /* el manto va en el mundo: su traslación es off */
    const cara = [{ ...g(cab.atras), z: .5, osc: vista === 'boveda' ? -.3 : -.12 }, { ...g(cab.cara), z: 1 }], mando = { F: F2, t: off, z: 0 };
    Hn.base = dirCapaSK(o.nada ? [mando, { F: mm.roseton, t: off, z: .3 }] : [mando, ...cara], V, esq, op, null); Hn.sobre = dirCapaSK([{ ...g(cab.ceja), z: 2 }, { ...g(cab.pico), z: 3 }, pic], V, esq, op, null);
    const L = p => dirApSK(M, dirSumSK(dirApSK(mm.Mc, p), t)); for (const sg of [-1, 1]) { const E = DIR_OJO_SK, X = dirNorSK([1, 0, -sg * .16]), Y = [0, -1, .04], p = [sg * E.x, E.y, E.z], P = V.P(L(p)), Px = V.P(L(dirSumSK(p, X, E.r))), Py = V.P(L(dirSumSK(p, Y, E.r))); Hn.ojos.push({ sg, c: [P[0], P[1]], ax: [Px[0] - P[0], Px[1] - P[1]], ay: [Py[0] - P[0], Py[1] - P[1]], cara: 1 }); }
    Hn.an.cabeza = V.P(L([0, 0, 700])).slice(0, 2);
    if (o.nada) { /* escondida: el manto se cierra en un rosetón de páginas y la cara es una marca de agua en él */ const B = Hn.base, C2 = dirCapaSK(cara, V, esq, op, null), S2 = Hn.sobre, q = B.c.getContext('2d'), tr = mk(B.c.width, B.c.height), h = tr.getContext('2d'); h.translate(-B.x, -B.y); h.drawImage(C2.c, C2.x, C2.y); for (const oj of Hn.ojos) dirPonOjoSK(h, oj, { abre: 0, pup: .3, mx: 0, my: 0, cenyo: 0, dim: true }, esq); h.drawImage(S2.c, S2.x, S2.y); q.globalAlpha = DIR_MARCA_SK; q.drawImage(tr, 0, 0); q.globalAlpha = .1; q.translate(-B.x, -B.y); for (const oj of Hn.ojos) dirPonOjoSK(q, oj, { abre: 0, pup: .3, mx: 0, my: 0, cenyo: 0, dim: true }, esq); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; dirPosaSK(B.c, null); Hn.sobre = null; } Hn.width = Hn.base.c.width * Hn.base.c.height * 1.3; Hn.height = 1; return Hn; }, true); }
const DIR_TECHO_N_SK = { cenital: 12, boveda: 6 };
/* o.vista 'cenital' (plano entero mirando hacia arriba: llena el cuadro) | 'boveda' (desde dentro, mirando al fondo y arriba: el telón de la ciudad; por abajo acaba en el fleco de plumas largas y es transparente).
   A cuadro completo de serie; en el mundo, con o.z: put_, o.x, o.y (altura, cm, del centro del dibujo), o.z y o.ancho (cm que ocupan 640 px del dibujo; 6000). */
function dirTechoSK(put_, t, o = {}) { const vista = o.vista || 'cenital', esq = o.luz === 'luna' ? 'luna' : 'ambar', N_ = DIR_TECHO_N_SK[vista], n = Math.round(clamp(o.resp ?? ronquidoSK(t)) * N_) / N_, rev = clamp(o.revela ?? 0), E = o.vacia ? null : dirOjosSK({ abre: 0, ...o }), noche = esq === 'luna' ? 0 : clamp(o.noche ?? 0);
  const aO = Math.pow(clamp(rev / .7), 2.1), aR = sm((rev - .45) / .55), capas = o.vacia ? [[dirTechoHornoSK(0, vista, esq, { vacia: true }), 1]] : [[esq, 1], ['luna', noche]].flatMap(([q, a]) => a <= 0 ? [] : [aO < 1 && [dirTechoHornoSK(n, vista, q, { nada: true }), a, 2], aO > 0 && aR < 1 && [dirTechoHornoSK(n, vista, q, { ocu: true }), a * aO, 1], aR > 0 && [dirTechoHornoSK(n, vista, q), a * aR, 0]].filter(Boolean));
  const Hn = capas[0][0], en = (g, px, py, s, a) => { for (const [h, k, oc] of capas) dirPonSK(g, h, px, py, s, E && (oc !== 2 || E.i.abre > .004 || E.d.abre > .004) && { i: { ...E.i, dim: !!oc }, d: { ...E.d, dim: !!oc } }, { a: a * k }); if (E) for (const q of Hn.ojos) { const e = q.sg < 0 ? E.i : E.d; dirHaloSK(g, px + q.c[0] * s, py + q.c[1] * s, Math.hypot(...q.ay) * s * 3.6, .6 * e.abre * (o.halo ?? 1) * a); } };
  if (o.z !== undefined) { const z = o.z, cm = (o.ancho ?? 6000) / 640; (put_ || ((_, f) => f()))(z, () => { if (z - CAM.z < 60) return; const [px, py] = toPx(PJ(o.x || 0, -(o.y || 0), z)); en(ctx, px, py, PS(z) * U * cm, o.a ?? 1); T0(); }); return { Hn, cm }; }
  dirPlanoSK(g => { g.fillStyle = esq === 'luna' ? 'rgb(5,7,20)' : 'rgb(10,6,9)'; g.fillRect(0, 0, 640, 360); en(g, 320, 180, 1, 1); if (o.oscuro > .01) { g.fillStyle = `rgba(3,4,12,${o.oscuro})`; g.fillRect(0, 0, 640, 360); } }, o); return { Hn, ojos: Hn.ojos.map(q => [320 + q.c[0], 180 + q.c[1], Math.hypot(...q.ay)]) }; }
/* =====================================================================
   LOS PLANOS ENTEROS. Se componen a 640 × 360 y se amplían una sola vez, sin suavizar (×2 a 720p, ×3 a 1080p).
   dirPlanoSK(pinta(g), o): o.zoom, o.cx, o.cy (el punto del plano, en px de 640 × 360, que se queda quieto al acercarse), o.a, o.dx, o.dy (temblor, px)
   ===================================================================== */
let DIR_PLANO_SK = null;
function dirPlanoSK(pinta, o = {}) { if (!DIR_PLANO_SK) { DIR_PLANO_SK = mk(640, 360); } const g = DIR_PLANO_SK.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; pinta(g);
  const s = Math.max(W / 640, H / 360) * (o.zoom ?? 1), cx = o.cx ?? 320, cy = o.cy ?? 180, fx = W / 2 + (cx - 320) * Math.max(W / 640, H / 360), fy = H / 2 + (cy - 180) * Math.max(W / 640, H / 360);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingEnabled = false; ctx.drawImage(DIR_PLANO_SK, Math.round(fx - cx * s + (o.dx || 0) * s), Math.round(fy - cy * s + (o.dy || 0) * s), 640 * s, 360 * s); ctx.restore(); T0(); }

/* ---------- las dos lunas que se abren: negro, una rendija, otra, y la luz de los ojos enseña la cara ---------- */
const DIR_LUNAS_SK = { res: 3.3, x: 320, y: 196 };
function dirLunasPintaSK(pen) { return dirCacheSK('lunasP' + pen, () => { const C = DIR_LUNAS_SK, Hn = dirHornoSK({ solo: 'cabeza', pen }, { D: 9000 }, C.res, 'luna', { marco: [-326, -202, 326, 170], filo: false }), P = { Hn, luz: [], width: 640 * 360 * 4, height: 1 };
  for (const q of Hn.ojos) { const capa = L => { const c = mk(640, 360), g = c.getContext('2d'); g.drawImage(L.c, C.x + L.x, C.y + L.y); g.globalCompositeOperation = 'destination-in'; const X = C.x + q.c[0], Y = C.y + q.c[1], gr = g.createRadialGradient(X, Y, 40, X, Y, 330); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(.3, 'rgba(0,0,0,.82)'); gr.addColorStop(.62, 'rgba(0,0,0,.3)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 640, 360); return c; }; P.luz.push([capa(Hn.base), capa(Hn.sobre)]); }
  const n = mk(640, 360), g = n.getContext('2d'); g.drawImage(Hn.sobre.c, C.x + Hn.sobre.x, C.y + Hn.sobre.y); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgb(3,4,12)'; g.fillRect(0, 0, 640, 360); P.negro = n; return P; }, true); }
function dirLunasSK(t, o = {}) { const C = DIR_LUNAS_SK, P = dirLunasPintaSK(1), E = dirOjosSK({ abre: 0, pup: .3, ...o }), pn = o.penumbra ?? .1, ab = [E.i.abre, E.d.abre];
  dirPlanoSK(g => { g.fillStyle = 'rgb(3,4,12)'; g.fillRect(0, 0, 640, 360);
    const luz = k => ab.forEach((a, i) => { const v = Math.min(1, pn + (1 - pn) * Math.pow(a, .7)); if (v < .01) return; g.globalAlpha = v; g.globalCompositeOperation = i ? 'lighten' : 'source-over'; g.drawImage(P.luz[i][k], 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; });
    luz(0); P.Hn.ojos.forEach((q, i) => { const e = i ? E.d : E.i, v = Math.min(1, pn * 1.6 + sm(e.abre * 18)); if (v < .01) return; g.save(); g.globalAlpha = v; g.translate(C.x, C.y); dirPonOjoSK(g, q, e, 'luna'); g.restore(); });
    g.drawImage(P.negro, 0, 0); luz(1);
    P.Hn.ojos.forEach((q, i) => { const e = i ? E.d : E.i, X = C.x + q.c[0], Y = C.y + q.c[1], r = Math.hypot(...q.ay); dirHaloSK(g, X, Y, r * 3.6, .62 * e.abre * (o.halo ?? 1)); if (e.abre > .004 && e.abre < .4) { const k = 1 - e.abre / .4; dirHaloSK(g, X, Y + r * .36, r * 1.9, .95 * k, 'plata', r * .55); dirHaloSK(g, X, Y + r * .36, r * 3.4, .5 * k); } });
  }, { cy: C.y, ...o }); return { ojos: P.Hn.ojos.map(q => [C.x + q.c[0], C.y + q.c[1], Math.hypot(...q.ay)]) }; }

/* ---------- las garras y el pico que llegan (SKLUN.garras, 1,1 s): u 0…1; en 1, negro ---------- */
function dirGarrasHornoSK(n) { return dirHornoSK({ b: .7, patas: 'ataca', garra: 1, pen: 1, pico: n ? 1 : .5, ala: { a1: .9, a2: .5, a3: .3, at: 0, abre: 1 } }, { D: 5200, cabeceo: .1 }, n ? 6 : 17, 'luna', n ? { marco: [-620, -330, 620, 470], fijo: true } : { fijo: true }); }
function dirGarrasSK(t, o = {}) { const u = clamp(o.u ?? (t - (o.t0 ?? SKLUN.garras)) / (o.dur ?? 1.1)), v = Math.pow(u, 2.2), cerca = v > .16, Hn = dirGarrasHornoSK(cerca ? 1 : 0), s = cerca ? lerp(.55, 1.27, (v - .16) / .84) : lerp(.5, 1.4, v / .16), oy = lerp(150, 14, v), E = dirOjosSK({ abre: 1, pup: .06, cenyo: .2 });
  const bg = dirCacheSK('garrasF', () => dirLzSK(640, 360, (x, y) => { const d = Math.hypot((x - 320) / 420, (y - 150) / 260), l = .3 - .26 * d + (dirDitSK(x, y) - .5) * .05; return dirRampaSK(DIR_RAMPA_SK.luna, Math.max(.02, l)); }), true);
  dirPlanoSK(g => { g.drawImage(bg, 0, 0); dirPonSK(g, Hn, 320, oy, s, E); for (const e of Hn.ojos) dirHaloSK(g, 320 + e.c[0] * s, oy + e.c[1] * s, Math.hypot(...e.ay) * s * 3.2, .5); const n = sm((u - .93) / .07); if (n > 0) { g.fillStyle = `rgba(2,2,8,${n})`; g.fillRect(0, 0, 640, 360); } }, { dx: u > .5 ? Math.sin(t * 60) * 1.4 * u : 0, ...o }); return { u }; }

/* =====================================================================
   EL PICO A CONTRALUZ (SKNAN.contraluz, 5 s): la luna, el pico cerrado a la altura del cuello, y el éter que se derrama despacio y se cierra. Sin gore.
   ===================================================================== */
const DIR_PICO_SK = { cuello: [285, 196], luna: [314, 184, 160] };
function dirPicoFondoSK() { return dirCacheSK('picoF', () => { const [lx, ly, lr] = DIR_PICO_SK.luna, T = dirLunaTexSK(lr * 2);
  return dirLzSK(640, 360, (x, y) => { const d = Math.hypot(x - lx + .5, y - ly + .5), dt = dirDitSK(x, y) - .5; if (d < lr) { const ix = Math.floor(x - lx + lr), iy = Math.floor(y - ly + lr); return dirRampaSK(DIR_IRIS_SK, Math.min(.985, T.L[iy * lr * 2 + ix] * .98 + dt * .05 + .02)); }
    const h = Math.pow(Math.max(0, 1 - (d - lr) / 260), 2.6), nb = Math.max(0, FBM(x * .006 + 3, y * .022 + 9, 4) + .05), l = .1 + .34 * h + nb * (.1 + .5 * h) - .06 * y / 360 + dt * .035; return dirRampaSK(DIR_RAMPA_SK.luna, l); }); }, true); }
/* las siluetas: una capa por pieza, con el filo de luna */
function dirPicoSilSK(brazo) { return dirCacheSK('picoS' + brazo, () => { const c = mk(640, 360), g = c.getContext('2d', { willReadFrequently: true }), ink = 'rgb(9,11,28)', F = P => { g.fillStyle = ink; g.fill(P); }, sua = P => pathOf([P], true);
  const [nx, ny] = DIR_PICO_SK.cuello;
  /* SKI, colgado del pico por la capucha: el cuerpo flojo, la capa que cae, las piernas que no llegan a nada */
  F(sua([[277, 200], [262, 212], [254, 222], [257, 244], [261, 262], [256, 280], [250, 300, true], [262, 296], [272, 303], [284, 297], [297, 304], [310, 297], [308, 278], [306, 258], [312, 236], [312, 222], [300, 208], [292, 200]]));
  F(sua(stripP([[270, 288], [265, 312], [259, 334]], u => 17 - 4 * u))); F(sua([[251, 330], [266, 332], [265, 343], [254, 349], [242, 349], [241, 344], [250, 340]]));
  F(sua(stripP([[297, 288], [303, 308], [301, 326]], u => 17 - 4 * u))); F(sua([[294, 322], [308, 323], [308, 334], [299, 341], [288, 343], [286, 338], [293, 333]]));
  F(sua([[298, 206], [318, 220], [334, 250], [342, 284], [352, 318, true], [340, 311], [336, 326, true], [326, 312], [319, 330, true], [312, 308], [304, 262]]));   /* la capa, por detrás */
  g.save(); g.translate(nx - 8, ny - 6); g.rotate(-.5); F(sua([[-8, 10], [-26, 2], [-36, -14], [-38, -34], [-30, -54], [-12, -68], [8, -74], [34, -86, true], [24, -60], [26, -36], [22, -12], [12, 12]])); F(sua([[-34, -6], [-43, -18], [-46, -34], [-42, -48], [-32, -54], [-24, -30], [-26, -8]])); g.restore();
  F(sua(stripP([[262, 222], [249, 248], [243, 276]], u => 14 - 4 * u))); F(ellipPathSK(242, 281, 5.5, 7));
  { const a = lerp(-2.5, -3.72, brazo), h = [262, 220], el = [h[0] + Math.cos(a) * 38, h[1] + Math.sin(a) * 38], a2 = a + lerp(.6, -.42, brazo), ma = [el[0] + Math.cos(a2) * 34, el[1] + Math.sin(a2) * 34], gi = lerp(-1.9, -4.5, brazo); F(sua(stripP([h, el, ma], u => 15 - 5 * u))); F(ellipPathSK(ma[0], ma[1], 6.5, 6.5));
    const L = [], G_ = (d, s) => { const y = -d * d * .0028 + s; return [ma[0] + d * Math.cos(gi) - y * Math.sin(gi), ma[1] + d * Math.sin(gi) + y * Math.cos(gi)]; }; for (let i = 0; i <= 14; i++) L.push(G_(-14 + i * 8, -3.8 + (i > 11 ? (i - 11) * 1.3 : 0))); for (let i = 14; i >= 0; i--) L.push(G_(-14 + i * 8, 3.4 - (i > 11 ? i - 11 : 0))); F(pPolys([L])); F(pPolys([[G_(4, -12), G_(8, -12), G_(8, 12), G_(4, 12)]]));
    F(sua([G_(-12, 0), G_(-24, 7), G_(-36, 2), G_(-42, 13), G_(-27, 14), G_(-13, 5)])); }   /* el lazo */
  /* ella: la frente de plumas, la ceja, los bigotes y el pico cerrado que baja en gancho sobre el cuello */
  F(sua([[720, -80], [430, -40], [408, 20], [396, 58], [402, 96], [430, 132], [470, 170], [520, 214], [580, 262], [720, 330]]));
  for (let i = 0; i < 26; i++) { const u = i / 25, x = lerp(402, 660, Math.pow(u, .9)), y = lerp(96, 306, Math.pow(u, 1.05)), a = lerp(2.5, 1.9, u) + (dirHashSK(i, 3) - .5) * .3, L = 26 + 20 * dirHashSK(i, 4); F(sua([[x, y - 12], [x + Math.cos(a) * L * .6 - 7, y + Math.sin(a) * L * .6], [x + Math.cos(a) * L, y + Math.sin(a) * L, true], [x + Math.cos(a) * L * .6 + 9, y + Math.sin(a) * L * .6 + 3], [x + 18, y + 6]])); }
  for (let i = 0; i < 9; i++) { const y = -10 + i * 12, a = 2.75 + .2 * dirHashSK(i, 8) - i * .06, L = 30 + 16 * dirHashSK(i, 9), x = 424 - i * 3; F(sua([[x, y - 9], [x + Math.cos(a) * L, y + Math.sin(a) * L - 12, true], [x + 10, y + 14]])); }
  F(sua([[452, 62], [420, 48], [384, 52], [346, 74], [316, 106], [296, 142], [285, 178], [282, 208], [286, 226, true], [298, 210], [316, 192], [340, 178], [372, 166], [410, 158], [450, 160]]));   /* la de arriba */
  F(sua([[450, 138], [404, 148], [362, 160], [330, 178], [304, 206], [299, 222, true], [326, 218], [360, 210], [404, 204], [450, 196]]));                                                          /* la de abajo */
  for (let i = 0; i < 12; i++) { const a = lerp(3.5, 2.2, i / 11), L = 40 + 22 * dirHashSK(i, 12); F(pPolys([stripP([[418, 118 + i * 3], [418 + Math.cos(a) * L * .6, 118 + i * 3 + Math.sin(a) * L * .5], [418 + Math.cos(a) * L, 118 + i * 3 + Math.sin(a) * L * .6 + 6]], u => 3.4 * (1 - u) + .6)])); }
  dirPosaSK(c, [170, 194, 236]);
  /* dentro de la silueta: la raya del pico, el brillo del cuerno y unas plumas apenas dibujadas */
  const ra = (P, col, w) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
  ra([[446, 154], [404, 160], [366, 170], [334, 186], [308, 208]], 'rgb(112,132,180)', 1); ra([[418, 60], [386, 64], [352, 84], [326, 112], [308, 144]], 'rgb(58,72,116)', 2.4); ra([[410, 68], [384, 72], [356, 90]], 'rgb(120,142,190)', 1.2);
  { const X = 508, Y = 66, R = 54; for (const [r0, a0, a1, col, w] of [[R, 2.2, 4.5, 'rgb(34,44,82)', 6], [R + 1, 2.35, 4.35, 'rgb(150,174,222)', 2.2], [R + 1, 2.75, 3.7, 'rgb(236,244,255)', 2.4], [R - 5, 2.5, 4.1, 'rgb(20,26,54)', 3]]) { const P = []; for (let i = 0; i <= 24; i++) { const a = lerp(a0, a1, i / 24); P.push([X + Math.cos(a) * r0, Y + Math.sin(a) * r0]); } ra(P, col, w); } }   /* el aro de su antiparra, de canto */
  { const m = (x, y) => { const c_ = Math.cos(.5), s_ = Math.sin(.5); return [nx - 8 + x * c_ + y * s_, ny - 6 - x * s_ + y * c_]; }; g.fillStyle = 'rgb(62,72,112)'; g.fill(sua([[-35, -9], [-42, -20], [-44.5, -34], [-41, -46], [-34, -50], [-31, -34], [-31, -12]].map(p => m(...p)))); ra([[-42, -18], [-45, -34], [-41, -47]].map(p => m(...p)), 'rgb(206,220,246)', 1.4); }   /* la máscara, de perfil */
  for (let i = 0; i < 60; i++) { const x = 440 + dirHashSK(i, 21) * 200, y = -10 + dirHashSK(i, 22) * (60 + (x - 430) * .9); ra([[x, y], [x - 4, y + 9], [x - 1, y + 15], [x + 5, y + 9]], 'rgb(24,31,62)', 1); }
  return dirPosaCortaSK(c); }, true); }
const ellipPathSK = (x, y, a, b) => { const P = new Path2D(); P.ellipse(x, y, a, b, 0, 0, TAU); return P; };
const dirPosaCortaSK = c => c;
/* o.u 0…1 (de serie, desde o.t0 = SKNAN.contraluz en o.dur 5 s): 0–.12 nada · .12–.6 se derrama · .6–.92 vuelve y se cierra · al final, un reflejo recorre la garganta */
function dirPicoSK(t, o = {}) { const u = clamp(o.u ?? (t - (o.t0 ?? SKNAN.contraluz)) / (o.dur ?? 5)), a = u * 5, [nx, ny] = DIR_PICO_SK.cuello, sale = sm((u - .1) / .42), vuelve = sm((u - .62) / .28), br = Math.round(sm((u - .04) / .4) * 10) / 10, seg = t - (o.t0 ?? SKNAN.contraluz);
  dirPlanoSK(g => { g.drawImage(dirPicoFondoSK(), 0, 0); g.drawImage(dirPicoSilSK(br), 0, 0);
    /* los hilos de éter: tinta en agua. Cada uno sale del cuello, baja ondeando y, al volver, se recoge desde la punta */
    const cuad = (x, y, w, col, al) => { g.globalAlpha = al; g.fillStyle = col; g.fillRect(Math.round(x - w / 2), Math.round(y - w / 2), Math.max(1, Math.round(w)), Math.max(1, Math.round(w))); }, bola = (x, y, r, col, al) => { g.globalAlpha = al; g.fillStyle = col; const X = Math.round(x), Y = Math.round(y), n = Math.ceil(r); for (let j = -n; j <= n; j++) { const q = Math.round(Math.sqrt(Math.max(0, r * r - j * j))); if (Math.abs(j) <= r) g.fillRect(X - q, Y + j, q * 2 + 1, 1); } }, H_ = [];
    for (let i = 0; i < 9; i++) { const r = k => dirHashSK(i, k + 40), L = (60 + 120 * r(1)) * sale * (1 - vuelve); if (L < 4) continue; const an = lerp(-.95, .75, i / 8) + (r(2) - .5) * .3, x0 = nx - 12 + i * 3.2, y0 = ny + 5 + (i % 3) * 2, N_ = Math.ceil(L / 1.6); for (let j = 0; j <= N_; j++) { const s = j * 1.6, v = s / Math.max(1, L), cae = s * s * .0021; H_.push([x0 + Math.sin(an) * s * .62 + Math.sin(s * .055 - seg * 1.5 + i * 2.1) * (2 + s * .085), y0 + s * .62 + cae * (.4 + .5 * r(3)) + Math.cos(s * .05 - seg * 1.2 + i) * (s * .04), lerp(7.5, 1.6, Math.pow(v, .7)) * (1 - .35 * vuelve), v, i, s]); } }
    g.save(); for (const p of H_) cuad(p[0], p[1], p[2] + 2.6, 'rgb(92,58,176)', .55); for (const p of H_) cuad(p[0], p[1], p[2], 'rgb(12,7,26)', 1);
    for (const p of H_) { const f = Math.sin(p[5] * .09 - seg * 3.4 + p[4] * 1.7); if (f > .62) cuad(p[0] - p[2] * .28, p[1] - p[2] * .2, Math.max(1, p[2] * .3), f > .86 ? 'rgb(226,206,255)' : 'rgb(150,112,236)', .95); }
    /* gotas sueltas que no terminan de caer: flotan, brillan y vuelven */
    for (let i = 0; i < 16; i++) { const r = k => dirHashSK(i, k + 70), b = clamp((a - .9 - r(1) * 1.4) / 1.6), v = b * (1 - vuelve); if (v <= .02) continue; const x = lerp(nx - 4 + (r(2) - .5) * 24, nx - 10 + (r(2) - .5) * 150, v) + Math.sin(seg * 1.1 + i) * 4 * v, y = ny + 10 + (30 + 100 * r(3)) * v - vuelve * 10, w = 2 + 3.4 * r(4); bola(x, y, w / 2 + 1.2, 'rgb(104,66,196)', .7); bola(x, y, w / 2, 'rgb(14,8,30)', 1); cuad(x - w * .2, y - w * .25, 1, 'rgb(230,214,255)', 1); }
    g.restore();
    dirHaloSK(g, nx - 2, ny + 10, 74, .55 * sale * (1 - .5 * vuelve), 'violeta');
    /* se cierra: la garganta nueva, lisa, con un reflejo que la recorre */
    if (vuelve > .2) { const k = (vuelve - .2) / .8, b = sm((u - .84) / .13); g.save(); g.globalAlpha = k; g.fillStyle = 'rgb(12,7,26)'; g.beginPath(); g.ellipse(nx - 9, ny + 6, 16, 11, .25, 0, TAU); g.fill(); g.strokeStyle = 'rgb(128,88,220)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(nx - 9, ny + 6, 15.5, 10.5, .25, PI * .05, PI * .98); g.stroke(); if (b > 0 && b < 1) { const an = lerp(PI * 1, PI * .02, b), X = nx - 9 + Math.cos(an) * 15, Y = ny + 6 + Math.sin(an) * 10.5; g.globalAlpha = Math.sin(b * PI); g.fillStyle = 'rgb(244,236,255)'; g.fillRect(Math.round(X) - 1, Math.round(Y) - 1, 3, 3); g.fillRect(Math.round(X) - 5, Math.round(Y), 11, 1); g.fillRect(Math.round(X), Math.round(Y) - 5, 1, 11); } g.restore(); }
    /* el ojo de SKI: una brasa que se apaga con el clac y vuelve a prender al cerrarse la garganta */
    { const vivo = Math.max(1 - sm((u - .05) / .22), sm((u - .9) / .06)), par = u > .93 && u < .96 ? .15 : 1, X = 229, Y = 180, k = .1 + .9 * vivo * par; g.fillStyle = `rgb(${Math.round(70 + 185 * k)},${Math.round(36 + 116 * k)},${Math.round(48 - 8 * k)})`; g.fillRect(X - 1, Y - 2, 3, par < 1 ? 1 : 5); if (k > .5) { g.fillStyle = 'rgb(255,226,150)'; g.fillRect(X, Y - 1, 1, 2); } dirHaloSK(g, X, Y, 26, .7 * vivo * par, 'ambar'); }
    /* polvo de libro delante de la luna */
    for (let i = 0; i < 26; i++) { const x = (dirHashSK(i, 31) * 660 + seg * (2 + 3 * dirHashSK(i, 32))) % 660 - 10, y = (dirHashSK(i, 33) * 380 - seg * 3 * dirHashSK(i, 34) + 380) % 380; g.fillStyle = `rgba(198,214,246,${.25 + .4 * dirHashSK(i, 35)})`; g.fillRect(Math.round(x), Math.round(y), dirHashSK(i, 36) > .8 ? 2 : 1, 1); }
  }, { cx: nx, cy: ny, zoom: 1 + .05 * sm(u), ...o }); return { u, cerrado: u > .9 }; }

/* ---------- se duerme (SKNAN.luna1 … suelta): una luna, la otra, la cabeza que se hunde… y vuelve a ser techo. Lee dirEstadoSK(t) ---------- */
function dirDuermeSK(t, o = {}) { const E = dirEstadoSK(t), a = SKNAN.luna2 + 2.3, k = sm((t - a) / .7), v = sm((t - a - 1) / 2.6); if (k < 1) dirLunasSK(t, { abre: E.abre, pup: E.pup, penumbra: .14, ...o });
  if (k > 0) dirTechoSK(null, t, { resp: ronquidoSK(t) * sm((t - a - 3.7) / 2), ...o, a: k, revela: 1 - v, noche: 1 - v, oscuro: .66 * (1 - sm((t - a - .9) / 2.2)), zoom: lerp(1.95, 1, sm((t - a - .2) / 3.2)), cx: 320, cy: 176 }); return { u: k, techo: v }; }

/* ---------- la carga: lo que saldría a tirones si se pintara al vuelo ----------
   dirPrecargaSK(qué, o): para que cada escena meta en su LOAD_SK lo que use, con la MISMA res que pase al dibujar:
     'techo'  { vista, luz, revela }  los 13 (cenital) o 7 (boveda) momentos de la respiración · 'vuela' { vista, res, … } las 12 fases del aletazo
     'posada' { res, giro, … }  una pose · 'cabeza' ídem · 'garra' { res, pata, luz } las tres posiciones (sujeta, aprieta, abierta) y sus pasos */
function dirPrecargaSK(que, o = {}) { const esq = o.luz === 'ambar' ? 'ambar' : 'luna';
  if (que === 'techo') { const v = o.vista || 'cenital', N_ = DIR_TECHO_N_SK[v], q = o.luz === 'luna' ? 'luna' : 'ambar', op = o.revela >= 1 ? {} : o.revela > 0 ? { ocu: true } : { nada: true }; for (let i = 0; i <= (q === 'luna' || o.quieta ? 0 : N_); i++) { const Hn = dirTechoHornoSK(i / N_, v, q, op); if (!op.nada) dirOjosPreSK(Hn, [{ abre: 0, dim: !!op.ocu }].concat(q === 'luna' ? [{ abre: 1 }] : [])); } }
  if (que === 'vuela') for (let i = 0; i < (o.planea ? 1 : DIR_FASES_SK); i++) { const [q, v] = dirVueloPoseSK(0, { ...o, fase: i / DIR_FASES_SK }); dirHornoSK(q, v, o.res, esq, { sil: !!o.sil, zCab: o.zCab ?? 300, fijo: true }); }
  if (que === 'posada' || que === 'cabeza') { const R = (que === 'cabeza' ? dirCabezaSK : dirPosadaSK)(() => {}, 0, 0, 0, CAM.z + 5000, { ...o, fijo: true }); /* y sus ojos */ if (R) dirOjosPreSK(R.Hn, [{ abre: 1, pup: o.pup ?? .3 }, { abre: 0 }]); }
  if (que === 'garra') for (let i = -8; i <= 8; i += o.afloja ? 1 : 8) dirGarraPiezaSK(i / 8, o.pata || 'arriba', o.res, esq, o); }
/* los párpados de las lunas grandes, paso a paso (a la resolución de dirLunasSK) */
function dirOjosPrecargaSK() { dirOjosPreSK(dirLunasPintaSK(1).Hn, [0, .025, .05, .075, .3, .6, 1].map(abre => ({ abre, pup: .75 }))); }
if (typeof LOAD_SK !== 'undefined') LOAD_SK.push(
  ['Forrando la cúpula…', () => { if (typeof SKLUN === 'undefined') return; dirPrecargaSK('techo'); }],
  ['Dándole aire…', () => { if (typeof SKLUN === 'undefined') return; dirPrecargaSK('techo', { vista: 'boveda' }); }],
  ['Despertando a la Directora…', () => { if (typeof SKLUN === 'undefined') return; for (const v of ['cenital', 'boveda']) { for (const revela of [.5, 1]) dirPrecargaSK('techo', { vista: v, revela, quieta: true }); dirPrecargaSK('techo', { vista: v, luz: 'luna', revela: 1 }); } for (const revela of [0, .5]) dirPrecargaSK('techo', { luz: 'luna', revela }); dirLunasPintaSK(1); dirOjosPrecargaSK(); for (const n of [0, 1]) dirGarrasHornoSK(n); }],
  ['Afilando las uñas…', () => { if (typeof SKLUN === 'undefined') return; for (const res of [6, 4.2]) dirPrecargaSK('cabeza', { ladea: .42, res }); for (const [pata, res] of [['lado', 4.2], ['lado', 3], ['arriba', 3]]) dirPrecargaSK('garra', { pata, res }); }],
  ['Poniendo la luna detrás…', () => { if (typeof SKLUN === 'undefined') return; dirPicoFondoSK(); for (let i = 0; i <= 10; i++) dirPicoSilSK(i / 10); }]);
