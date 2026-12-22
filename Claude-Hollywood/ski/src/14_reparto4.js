/* =====================================================================
   SKI · EL REPARTO DEL CAPÍTULO 4 («Precio por kilo»): BAJAMAR, la capital administrativa del fondo del mar
   Don Lenguado (el aduanero) · don Estoque (el Alguacil Mayor, pez espada: el rival del duelo) · el Negociado 14 (el pez globo que se hincha) ·
   doña Octavia (la pulpa de los ocho sellos) · el burbujero (caballito de mar) · los funcionarios de ventanilla · los peces de la cola ·
   toda la utilería de papel (en la mano, suelta y en inserto para leerla) · los bocadillos «impreso» y «bando».
   Técnica de 10_reparto.js / 12_reparto3.js: rejilla de píxel 3/4, 1 px = 2,6 cm, mirando a la derecha, (0, 0) = el pie en el suelo.

   ALTURAS junto a SKI (50 px = 130 cm): don Estoque 57 px a la coronilla (148 cm; 64 con la dorsal; el pico, 31 px = 80 cm) · don Lenguado 48
   (125 cm) · doña Octavia 47 (122 cm; 58 con los sellos en alto) · el burbujero 46 (120 cm) · los peces 27–42 (70–110 cm) · el pez globo: una
   bola de 22 px (57 cm) que llega a 62 px (161 cm) hinchado al 2.

   EN ESCENA: rep4SerSK(put_, t, id, x, z, o) = monstruoSK(…) (anim, t0, i, dir, k, y, una / loop, lento, luz, borde, sil, expr, habla, quien…) +
   los puntos de enganche del cuadro ya en el mundo ([x, alto cm, z]): R.mano, R.manoF, R.boca, R.ojo, R.cabeza3 y, según quién, R.papel,
   R.etiqueta, R.sello, R.martillo, R.lapiz (Lenguado) · R.punta, R.pico0, R.fajin, R.reloj, R.taza, R.muro (Estoque) · R.centro, R.radio
   ([rx, ry] en cm), R.corbata, R.bandera (globo) · R.mesa, R.palanca, R.sellos (Octavia) · R.burbuja (burbujero).
     don Estoque: o.u (0…1) lleva CUALQUIER animación suya por fase, a cámara lenta (48 pasos); o.muro (px) corta el pico.
     el pez globo: o.hinchado 0…2 (flota: x, o.y, z son su CENTRO); rep4HinchaSK(t, t0, a, b, dur) da el tamaño con rebote.
     doña Octavia: o.mesa (px del mostrador en sella8); dormida, rep4OctaviaDuermeSK (dos capas, alrededor de la palanca).
     los peces: ids pez1…pez8, miron1, miron2, funcionario, funcionario2, funcionario3; o.n (número de la aleta), o.alga, o.esp (espejo);
     rep4ColaSK(put_, t, x0, z0, x1, z1, n, o) pone una cola entera.
   UTILERÍA: rep4UtilSK(put_, t, que, x, y, z, o) (sprites) · rep4InsertoSK / rep4InsertoPintaSK / rep4InsertoMundoSK (papeles legibles).
   Nada se pinta al cargar fuera del capítulo 4 (rep4Cap4SK).
   ===================================================================== */
const REP4_TAU_SK = Math.PI * 2;
/* las cargas de capítulos que no son el 4 no precalientan este reparto */
const rep4Cap4SK = () => typeof SKBAJ !== 'undefined';
const rep4USK = a => [Math.cos(a), Math.sin(a)];
const rep4EnSK = (A, u, s, n = 0) => [A[0] + u[0] * s - u[1] * n, A[1] + u[1] * s + u[0] * n];
const rep4SuaveSK = u => { u = repClampSK(u); return u * u * (3 - 2 * u); };
/* fotogramas clave con entrada y salida suaves: L = [[u, {…}], …] → la pose en u (números y pares se interpolan; lo demás, el de la clave ya pasada;
   una clave puede llevar ease: 'lin' | 'in' | 'out' para el tramo que LLEGA a ella) */
function rep4ClaveSK(L, u) { if (u <= L[0][0]) return { ...L[0][1] }; const n = L.length;
  for (let i = 1; i < n; i++) if (u <= L[i][0]) { const [u0, a] = L[i - 1], [u1, b] = L[i], o = {}; let k = (u - u0) / Math.max(1e-6, u1 - u0);
    k = b.ease === 'lin' ? k : b.ease === 'in' ? k * k : b.ease === 'out' ? 1 - (1 - k) * (1 - k) : rep4SuaveSK(k);
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { if (key === 'ease') continue; const va = a[key] ?? b[key], vb = b[key] ?? a[key];
      if (Array.isArray(va) && Array.isArray(vb) && typeof va[0] === 'number') o[key] = va.map((v, j) => repLerpSK(v, vb[j] ?? v, k));
      else if (Array.isArray(va) && Array.isArray(vb) && Array.isArray(va[0])) o[key] = va.map((p, j) => p.map((v, q) => repLerpSK(v, (vb[j] || p)[q] ?? v, k)));
      else if (typeof va === 'number' && typeof vb === 'number') o[key] = repLerpSK(va, vb, k); else o[key] = a[key]; }
    return o; }
  return { ...L[n - 1][1] }; }
/* =====================================================================
   LA PALETA DE LA UTILERÍA (cifras y signos, para que quepa en la de cualquier personaje, que usan letras)
   ===================================================================== */
const REP4_PAL_UTIL_SK = { K: REP_K_SK,
  '|': [252, 248, 232], '{': [228, 218, 192], '}': [170, 158, 134], ',': [126, 114, 100],                  /* papel: luz, medio, sombra, canto */
  '(': [44, 48, 84], '-': [98, 106, 150], '_': [176, 184, 206],                                            /* tinta de escribir, tinta floja, renglón */
  '*': [64, 104, 224], ']': [36, 62, 164], '[': [150, 184, 252],                                           /* el azul de tinta de los sellos */
  ')': [208, 54, 58], '%': [140, 28, 46], '!': [255, 150, 130],                                            /* rojo (DECOMISADO, lacre) */
  8: [255, 234, 146], 9: [234, 182, 72], 0: [172, 120, 42], '#': [106, 70, 30],                           /* latón */
  5: [182, 118, 68], 6: [128, 78, 46], 7: [78, 46, 34],                                                    /* madera */
  '=': [84, 78, 96], '?': [46, 42, 58], '@': [26, 24, 36],                                                 /* caucho, negro */
  '&': [150, 240, 176], '^': [70, 190, 124], '~': [30, 120, 86],                                           /* verde (visera, timbres) */
  '+': [255, 255, 255], '<': [206, 238, 255], '>': [128, 196, 244], '$': [70, 130, 200],                   /* blanco, burbuja */
  ';': [98, 62, 40], ':': [196, 204, 220], '"': [244, 246, 252],                                           /* café, loza */
  '`': [222, 204, 158], '/': [154, 134, 98],                                                               /* cordel */
  1: [244, 126, 96], 2: [252, 210, 96], 3: [124, 206, 166], 4: [160, 138, 236], "'": [255, 190, 96] };     /* timbres de colores; ámbar de farolillo */
/* cifras y letras de 3 × 5 para lo que se lee en un sprite (el 31 de la etiqueta, el turno del marcador) */
const REP4_MINI_SK = { 0: 'XXX|X.X|X.X|X.X|XXX', 1: '.X.|XX.|.X.|.X.|XXX', 2: 'XXX|..X|XXX|X..|XXX', 3: 'XXX|..X|.XX|..X|XXX', 4: 'X.X|X.X|XXX|..X|..X', 5: 'XXX|X..|XXX|..X|XXX',
  6: 'XXX|X..|XXX|X.X|XXX', 7: 'XXX|..X|..X|.X.|.X.', 8: 'XXX|X.X|XXX|X.X|XXX', 9: 'XXX|X.X|XXX|..X|XXX', B: 'XX.|X.X|XX.|X.X|XX.', '-': '...|...|XXX|...|...', '.': '...|...|...|...|.X.',
  N: 'X.X|XXX|XXX|X.X|X.X', O: 'XXX|X.X|X.X|X.X|XXX', S: 'XXX|X..|XXX|..X|XXX', I: 'XXX|.X.|.X.|.X.|XXX', A: '.X.|X.X|XXX|X.X|X.X', L: 'X..|X..|X..|X..|XXX', T: 'XXX|.X.|.X.|.X.|.X.', E: 'XXX|X..|XX.|X..|XXX',
  D: 'XX.|X.X|X.X|X.X|XX.', P: 'XXX|X.X|XXX|X..|X..', R: 'XX.|X.X|XX.|X.X|X.X', G: 'XXX|X..|X.X|X.X|XXX', C: 'XXX|X..|X..|X..|XXX', M: 'X.X|XXX|X.X|X.X|X.X', U: 'X.X|X.X|X.X|X.X|XXX', ' ': '...|...|...|...|...' };
function rep4MiniSK(g, s, x, y, c, esc = 1) { s = String(s); for (let i = 0; i < s.length; i++) { const G = (REP4_MINI_SK[s[i]] || REP4_MINI_SK[' ']).split('|');
  for (let j = 0; j < 5; j++) for (let k = 0; k < 3; k++) if (G[j][k] === 'X') for (let a = 0; a < esc; a++) for (let b = 0; b < esc; b++) repPonSK(g, x + i * 4 * esc + k * esc + a, y + j * esc + b, c); } }
/* =====================================================================
   LOS PAPELES EN LA REJILLA (lo que llevan en la mano). rep4HojaDibSK(g, x, y, tipo, o): la esquina de arriba a la izquierda en (x, y).
   tipo: 'impreso' (B-12) | 'tasacion' (muchos ceros) | 'acta' (o.sello: 'denegado' | 'aprobado') | 'fedevida' (con la casilla vacía) | 'poliza' | 'numero' |
   'etiqueta' (DECOMISADO · 31, con su ojal) | 'tarjeta'. o.ancho (0…1: el papel girándose; < 0 = se ve el dorso), o.copias (1…3: en abanico).
   Devuelve { w, h }. Medidas (px): impreso 12 × 15, tasacion 17 × 25, acta 13 × 16, fedevida 13 × 16, poliza 7 × 8, numero 9 × 6, etiqueta 11 × 15.
   ===================================================================== */
const REP4_HOJA_MED_SK = { impreso: [12, 15], tasacion: [17, 25], acta: [13, 16], fedevida: [13, 16], poliza: [7, 8], numero: [9, 6], etiqueta: [11, 15] };
function rep4HojaSK(tipo, o = {}) {
  const [w, h] = REP4_HOJA_MED_SK[tipo] || REP4_HOJA_MED_SK.impreso, F = Array.from({ length: h }, (_, j) => Array.from({ length: w }, (_, i) => j === h - 1 ? (i === w - 1 ? '}' : '{') : i === w - 1 ? '{' : '|'));
  F.ox = 0; F.oy = 0;
  const P = (i, j, c) => { if (F[j] && F[j][i] !== undefined && F[j][i] !== '.') F[j][i] = c; }, lin = (x0, x1, y, c) => { for (let i = x0; i <= x1; i++) P(i, y, c); };
  const caja = (x0, y0, x1, y1, c) => { lin(x0, x1, y0, c); lin(x0, x1, y1, c); for (let j = y0; j <= y1; j++) { P(x0, j, c); P(x1, j, c); } };
  const cero = (x, y) => { P(x + 1, y, '('); P(x, y + 1, '('); P(x + 2, y + 1, '('); P(x, y + 2, '('); P(x + 2, y + 2, '('); P(x + 1, y + 3, '('); };
  const sello = (x, y, r = 1) => { for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.abs(a) + Math.abs(b) <= r + (r > 1 ? 1 : 0)) P(x + a, y + b, (a + b) & 1 ? ']' : '*'); };
  if (tipo === 'tasacion') { lin(1, 6, 1, '('); lin(10, 15, 1, '-');
    P(2, 3, '('); P(1, 4, '('); P(2, 4, '('); P(2, 5, '('); P(2, 6, '('); for (const x of [5, 9, 13]) cero(x, 3);
    for (const y of [8, 13]) for (const x of [1, 5, 9, 13]) cero(x, y); lin(1, 15, 18, '('); lin(1, 15, 20, '('); lin(1, 5, 22, '-'); sello(12, 22, 1); }
  else if (tipo === 'acta') { lin(3, 9, 1, '('); for (const y of [3, 5, 7, 9]) { lin(1, 11, y + 1, '_'); lin(1, 3 + (y * 5) % 6, y, '-'); lin(6 + (y * 3) % 3, 10, y, '-'); }
    if (o.sello) { const ap = o.sello === 'aprobado'; for (let j = 2; j <= 11; j++) for (let i = 1; i <= 11; i++) { const d = Math.abs((j - 6.5) - (i - 6) * (ap ? -.4 : .4)); if (d < 2.3) P(i, j, d < 1.5 ? ((i * 3 + j) % 5 === 0 ? '[' : (i + j) & 1 ? ']' : '*') : '['); } }
    lin(1, 4, 13, '('); P(9, 12, ')'); P(10, 12, ')'); P(8, 13, ')'); P(9, 13, '%'); P(10, 13, ')'); P(11, 13, ')'); P(9, 14, ')'); P(10, 14, '%'); }
  else if (tipo === 'fedevida') { lin(2, 6, 1, '('); lin(8, 10, 1, '('); lin(1, 3, 3, '-'); lin(5, 9, 3, '('); lin(1, 11, 4, '_'); lin(1, 5, 6, '-'); caja(1, 7, 11, 10, '('); for (let j = 8; j <= 9; j++) lin(2, 10, j, '+');
    lin(1, 11, 11, '_'); lin(1, 2, 12, '-'); lin(4, 8, 12, '-'); lin(1, 11, 13, '_'); }
  else if (tipo === 'poliza') { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) F[j][i] = (i === 0 || j === 0 || i === w - 1 || j === h - 1) ? ((i + j) & 1 ? ']' : '*') : '|'; lin(2, 4, 2, '('); lin(2, 4, 5, '('); P(3, 3, '*'); P(3, 4, '*'); P(2, 3, '-'); P(4, 4, '-'); }
  else if (tipo === 'numero') { P(1, 1, '('); P(1, 2, '('); for (const x of [3, 5]) { P(x, 1, '('); P(x, 2, '('); } P(4, 1, '('); P(6, 2, '('); P(7, 1, '('); lin(1, 5, 4, '-'); }
  else if (tipo === 'etiqueta') { for (const [i, j] of [[0, 0], [1, 0], [0, 1], [w - 1, 0], [w - 2, 0], [w - 1, 1]]) F[j][i] = '.'; P(5, 1, '0'); P(4, 2, '0'); P(6, 2, '0'); P(5, 3, '0'); F[2][5] = '.';
    for (let j = 4; j <= 6; j++) lin(1, 9, j, ')'); for (let i = 2; i <= 8; i += 2) P(i, 5, '|'); rep4MiniSK(F, o.n ?? '31', 2, 8, '('); lin(1, 7, 13, '-'); }
  else { lin(1, 4, 1, '('); P(6, 1, '-'); P(7, 1, '-'); sello(9, 2, 1); for (const y of [4, 6, 8, 10]) { lin(1, 10, y + 1, '_'); lin(1, 2 + (y * 7) % 5, y, '-'); lin(6 + (y % 3), 9, y, '-'); } caja(1, 11, 3, 13, '('); lin(5, 9, 12, '-'); }
  return F; }
function rep4HojaDibSK(g, x, y, tipo, o = {}) {
  const F = rep4HojaSK(tipo, o), h = F.length, w = F[0].length, s = o.ancho ?? 1, dorso = s < 0, a = Math.abs(s), W = Math.max(1, Math.round(w * a)), n = Math.max(1, Math.min(3, o.copias || 1));
  for (let c = n - 1; c >= 0; c--) for (let j = 0; j < h; j++) for (let i = 0; i < W; i++) { const si = Math.min(w - 1, Math.floor((i + .5) / a)); let ch = F[j][dorso ? w - 1 - si : si]; if (ch === '.') continue;
    if (dorso) ch = (i === W - 1 || j === h - 1) ? '}' : ((si + j * 3) % 7 === 0 ? '|' : '{'); if (c > 0) ch = (i === W - 1 || j === h - 1) ? '}' : '{';
    repPonSK(g, x + i + c * 2, y + j - c * 2, ch); }
  return { w: W, h }; }
/* el sello de caucho (pomo de madera torneada, base de caucho con la tinta azul; 8 × 10 px): la cara de abajo en (x, y), el cuello del mango en (x, y − 5) */
function rep4SelloDibSK(g, x, y, o = {}) { const X = Math.round(x), Y = Math.round(y), c = o.tinta || '*';
  repFilasSK(g, X - 4, Y - 9, ['..5556..', '.555566.', '.555666.', '..5566..', '...56...', '..5566..', '.556667.', '55666677', '==????@@', '[' + c + c + ']' + c + c + ']]']); }
/* el martillo de subasta: A = la mano (en el mango), ang = hacia dónde va la cabeza */
function rep4MartilloDibSK(g, A, ang) { const u = rep4USK(ang), top = rep4EnSK(A, u, 11); repTuboSK(g, [rep4EnSK(A, u, -3), top], [.8, .8], '55667');
  repTuboSK(g, [rep4EnSK(top, u, 0, -4.5), rep4EnSK(top, u, 0, 4.5)], [2.6, 2.6], '55667'); for (const n of [-4.5, 4.5, -1.5, 1.5]) { const q = rep4EnSK(top, u, 0, n); for (let s = -2; s <= 2; s++) { const r = rep4EnSK(q, u, s); repSobreSK(g, r[0], r[1], Math.abs(n) > 2 ? '9' : '7', '567'); } }
  return rep4EnSK(top, u, 0, 5.5); }
/* =====================================================================
   DON LENGUADO · el aduanero. Un lenguado de pie sobre la cola, plano como un impreso (hasta tiene renglones y casillas en la piel, y un sello
   viejo), con los dos ojos en el mismo lado: siempre mira de reojo. Visera verde de contable, manguitos, cuello duro y corbata. ~48 px (como SKI).
   Opciones de cuadro: dy (respira), rot (se inclina desde la cola), ond (fase de la orla de aletas), bN / bF (brazos [hombro, codo, mano]),
   expr ('reojo' | 'neutro' | 'abajo' | 'arriba' | 'sorpresa' | 'respeto' | 'parpadeo') o pup ([-1…1, -1…1]: adónde miran las pupilas) y lid (0…2),
   boca, lleva ('lapiz' | 'hoja' | 'etiqueta' | 'sello' | 'martillo'), hoja (tipo de rep4HojaDibSK), hojaAncho (−1…1), hojaD ([dx, dy] desde la mano),
   hojaSello, marA (ángulo del martillo), tablilla (true: la tablilla con el impreso, apoyada en la tripa), golpe (estrellitas del sellazo o del martillazo).
   ===================================================================== */
const REP4_PAL_LENGUADO_SK = { ...REP4_PAL_UTIL_SK,
  L: [255, 244, 212], P: [240, 222, 176], p: [208, 186, 138], q: [158, 136, 102], Q: [104, 88, 74],        /* la piel: papel de barba */
  F: [252, 222, 150], f: [224, 176, 100], h: [170, 120, 70], H: [112, 76, 50],                             /* la orla de aletas */
  o: [240, 146, 78], r: [176, 160, 128], a: [136, 168, 220],                                               /* pintas, renglones, el sello viejo */
  V: [176, 248, 196], v: [88, 204, 136], w: [40, 140, 98], W: [22, 90, 72],                                /* la visera */
  M: [98, 104, 138], m: [54, 58, 88], n: [28, 30, 52],                                                     /* los manguitos */
  T: [210, 64, 74], t: [144, 36, 56], C: [255, 255, 250], c: [206, 210, 224],                              /* corbata y cuello */
  Z: [255, 252, 240], z: [208, 198, 170], k: [24, 20, 28], N: [92, 40, 46], R: [228, 124, 114],            /* ojos y boca */
  G: [252, 214, 96], g: [196, 150, 58], B: [176, 122, 70], b: [120, 78, 46] };                             /* lápiz, tablilla */
const REP4_MIRA_LEN_SK = { reojo: [[1, 0], 1], neutro: [[0, 0], 1], abajo: [[.4, 1], 1], arriba: [[.6, -1], 0], sorpresa: [[0, 0], 0], respeto: [[.5, 0], 0], parpadeo: [[0, 0], 9], lee: [[1, .5], 1] };
function rep4OjoSK(g, cx, cy, pup, lid, o = {}) { const X = Math.round(cx), Y = Math.round(cy), Z = o.Z || 'Z', z = o.z || 'z', k = o.k || 'k', q = o.q || 'q', W = o.w || 6, x0 = X - (W >> 1);
  if (lid >= 9) { repFilasSK(g, x0, Y - 2, ['.' + q.repeat(W - 2) + '.', q.repeat(W), q.repeat(W), k.repeat(W), '.' + q.repeat(W - 2) + '.']); return; }
  repFilasSK(g, x0, Y - 2, ['.' + Z.repeat(W - 2) + '.', Z.repeat(W), Z.repeat(W), Z.repeat(W - 1) + z, '.' + z.repeat(W - 2) + '.']);
  const pw = o.pw || 2, px = Math.round((repClampSK(pup[0], -1, 1) + 1) / 2 * (W - pw)), py = Math.round(repClampSK(pup[1], -1, 1) * 1.2 - .5) + (lid >= 2 ? 1 : 0);
  for (const [a, b] of pw > 2 ? [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, -1], [1, 2]] : [[0, 0], [1, 0], [0, 1], [1, 1]]) { const x = x0 + px + a, y = Y + py + b, ex = (x === x0 || x === x0 + W - 1); if (y >= Y - 2 && y <= Y + 2 && !(ex && Math.abs(y - Y) === 2)) repPonSK(g, x, y, k); }
  if (o.brillo !== false && lid < 2 && py > -2) repPonSK(g, x0 + px, Y + py, '+');
  for (let j = 0; j < lid; j++) repFilasSK(g, x0, Y - 2 + j, [j ? q.repeat(W) : '.' + q.repeat(W - 2) + '.']); }
function rep4LenguadoSK(o = {}) {
  const C = repCuadroSK(120, 106, 50, 100), b = o.dy || 0, rot = o.rot || 0, ca = Math.cos(rot), sa = Math.sin(rot), ex = o.expr || o.expr0 || 'reojo';
  const T = p => { const x = p[0], y = p[1] + b; return [x * ca - y * sa, x * sa + y * ca]; }, TT = P => P.map(T), inv = (x, y) => [x * ca + y * sa, -x * sa + y * ca - b];
  const PIEL = 'LPpqQ', ALE = 'FFfhH', ond = o.ond || 0, RX = 13, RY = 21, CY = -27;
  const bN = o.bN || [[9, -23], [13, -17], [10, -12]], bF = o.bF || [[-9, -24], [-14, -18], [-12, -12]];
  const brazo = (B, lejos) => C.capa(g => { const P = TT(B), piel = lejos ? 'PppqQ' : PIEL, man = lejos ? 'mmnnn' : 'MMmnn';
    repTuboSK(g, [P[0], P[1]], [1.7, 1.6], piel); const w = repEntreSK(P[1], P[2], .78);
    repTuboSK(g, [repEntreSK(P[0], P[1], .7), P[1], w], [2, 2.3, 2.1], man, { l: .15 });
    repElSK(g, P[2][0], P[2][1], 2.1, 1.9, piel, { l: .25 }); const d = [P[2][0] - P[1][0], P[2][1] - P[1][1]], L = Math.hypot(d[0], d[1]) || 1;
    for (const s of [-2, -1, 0, 1, 2]) repSobreSK(g, w[0] - d[1] / L * s, w[1] + d[0] / L * s, lejos ? 'm' : 'M', 'Mmn'); });
  /* 1 · el brazo de lejos */
  brazo(bF, true);
  /* 2 · la cola en abanico: se apoya en ella */
  C.capa(g => { repPolSK(g, TT([[-9, 0], [-7, -3], [-3, -8], [3, -8], [7, -3], [9, 0], [4, -1], [0, 0], [-4, -1]]), ALE, { cur: .5, l: .1 });
    for (const x of [-7, -4, -1, 2, 5, 8]) { const a = T([x * .3, -8]), c = T([x, 0]); repLineaSK(g, a[0], a[1], c[0], c[1], 'h', 'Ff'); } });
  /* la silueta: media anchura a cada altura v (−1 la coronilla … 1 el pedúnculo de la cola): ancha en los hombros, estrecha abajo */
  const ancho = v => v < -1 || v > 1 ? -1 : Math.max(v > .7 ? 2.6 : 0, RX * Math.pow(Math.max(0, 1 - v * v), .56) * (v > 0 ? 1 - .42 * v * v : 1));
  const orla = v => v < -.93 || v > .86 ? 0 : 3.6 * Math.min(1, (v + .93) / .22, (.86 - v) / .3);
  /* 3 · la orla de aletas (dorsal y anal), con sus radios, que ondea */
  C.capa(g => { const c = T([0, CY]);
    repFormaSK(g, c[0] - 26, c[1] - 26, c[0] + 26, c[1] + 26, (x, y) => { const dx0 = x - c[0], dy0 = y - c[1], dx = dx0 * ca + dy0 * sa, dy = -dx0 * sa + dy0 * ca, v = dy / RY, w = ancho(v);
      if (w < 0) return null; const lim = w + orla(v) * (1 + .22 * Math.sin(dy * 1.25 + ond * REP4_TAU_SK + (dx > 0 ? 2 : 0))); return Math.abs(dx) > lim ? null : [dx / (RX + 4) * .6, v * .3]; }, ALE);
    for (let dy = -RY; dy <= RY; dy += 1.5) { const v = dy / RY, w = ancho(v), f = orla(v); if (f < 1) continue; for (const sg of [-1, 1]) for (let r = 0; r <= f + 1.4; r += .5) { const dx = sg * (w + r), yy = dy - r * .45 * (v < 0 ? 1 : -1) * 0 + r * .35; repSobreSK(g, c[0] + dx * ca - yy * sa, c[1] + dx * sa + yy * ca, 'h', 'Ff'); } } });
  /* 4 · el cuerpo plano: papel con renglones, casillas, pintas y un sello viejo */
  C.capa(g => { const c = T([0, CY]);
    repFormaSK(g, c[0] - 24, c[1] - 24, c[0] + 24, c[1] + 24, (x, y) => { const dx0 = x - c[0], dy0 = y - c[1], dx = dx0 * ca + dy0 * sa, v = (-dx0 * sa + dy0 * ca) / RY, w = ancho(v); if (w < 0 || Math.abs(dx) > w) return null; const u = dx / RX;
      return [u * .6 + (u > .55 ? (u - .55) * 1.6 : 0), v * .4 + (v > .5 ? (v - .5) * .8 : 0)]; }, PIEL, { l: .52 });
    const S = (x, y, ch, solo = 'LPp') => { const q = T([x, y]); repSobreSK(g, q[0], q[1], ch, solo); };
    for (const y of [-20, -16, -12]) { for (let x = -8; x <= 2; x++) S(x, y, 'r'); for (const [dx, dy] of [[0, -1], [1, -1], [2, -1], [0, -2], [2, -2], [0, -3], [1, -3], [2, -3]]) S(-8 + dx, y + dy, 'r'); }
    for (const [x, y] of [[-7, -41], [-6, -41], [-10, -34], [-10, -33], [-5, -36], [-4, -36], [-11, -27], [-7, -30], [-7, -29], [-3, -44], [-4, -44]]) S(x, y, 'o');
    for (let an = 0; an < REP4_TAU_SK; an += .35) S(5 + Math.cos(an) * 2.6, -11 + Math.sin(an) * 2.6, 'a', 'LPpq'); S(4, -11, 'a', 'LPpq'); S(6, -11, 'a', 'LPpq');
    /* el opérculo */
    for (let an = -.7; an < 1.3; an += .12) S(-1 + Math.cos(an) * 8, -31 + Math.sin(an) * 6.5, 'q');
    /* la cinta de la visera */
    for (let x = -10; x <= 10; x++) { S(x, -44 + Math.round(Math.abs(x - 1) * .2), 'W', 'LPpqQ'); S(x, -45 + Math.round(Math.abs(x - 1) * .2), 'w', 'LPpqQ'); } });
  /* 5 · el cuello duro y la corbata */
  C.capa(g => { repPolSK(g, TT([[-1, -25], [4, -23], [1, -20]]), 'CCCcc', { cur: .3 }); repPolSK(g, TT([[5, -23], [10, -26], [9, -20]]), 'CCCcc', { cur: .3 }); });
  C.capa(g => { const v = Math.round(Math.sin((ond + .3) * REP4_TAU_SK) * .8); repPolSK(g, TT([[4, -23], [6, -23], [6, -21], [4, -21]]), 'TTTtt', { cur: .2 });
    repPolSK(g, TT([[4, -21], [5, -21], [6 + v, -14], [5 + v, -11], [3 + v, -14]]), 'TTTtt', { cur: .5 }); });
  /* 6 · la cara: los dos ojos en el mismo lado, sobre sus bultos, y la boca torcida */
  const M0 = REP4_MIRA_LEN_SK[ex] || REP4_MIRA_LEN_SK.reojo, pup = o.pup || M0[0], lid = o.lid ?? M0[1];
  C.capa(g => { for (const [x, y] of [[1, -39], [8, -34]]) { const q = T([x, y]); repElSK(g, q[0], q[1] + .3, 4.6, 3.9, 'PPpqQ', { l: .1 }); rep4OjoSK(g, q[0], q[1], pup, lid); } }, null, null);
  C.capa(g => { const m = T([11, -29]), X = Math.round(m[0]), Y = Math.round(m[1]);
    if (o.boca) repFilasSK(g, X - 2, Y - 1, ['.NN.', 'NRRN', '.NN.']); else if (ex === 'sorpresa') repFilasSK(g, X - 1, Y - 1, ['NN', 'NN']); else repFilasSK(g, X - 3, Y - 1, ['...N', '.NN.', 'N...']); }, null, null);
  /* 7 · la visera verde, translúcida, por delante de los ojos */
  C.capa(g => { repPolSK(g, TT([[-6, -48], [11, -49], [19, -46], [19, -44], [4, -44], [-6, -45]]), 'VVvwW', { cur: .7, l: .15 }); for (let x = 0; x <= 15; x += 1) { const q = T([x, -44]); repSobreSK(g, q[0], q[1], 'W', 'vw'); }
    for (const [x, y] of [[0, -47], [1, -47], [2, -47], [7, -48]]) { const q = T([x, -47]); repSobreSK(g, T([x, y])[0], T([x, y])[1], '+', 'Vv'); } });
  /* la tablilla con el impreso, apoyada en la tripa (escribe encima) */
  if (o.tablilla) C.capa(g => { const q = T([1, -24]), X = Math.round(q[0]), Y = Math.round(q[1]); repPolSK(g, [[X - 1, Y - 1], [X + 14, Y - 1], [X + 14, Y + 17], [X - 1, Y + 17]], 'BBBbb', { cur: .3 }); rep4HojaDibSK(g, X + 1, Y + 1, o.hoja || 'impreso', { sello: o.hojaSello });
    repFilasSK(g, X + 4, Y - 2, ['99990', '0###0']); C.out.papel = [X + 7, Y + 8]; });
  /* 8 · el brazo de cerca y lo que lleva */
  const mN = T(bN[2]), lleva = o.lleva;
  const cosa = () => { if (!lleva || o.suelta) return;
    if (lleva === 'hoja') C.capa(g => { const d = o.hojaD || [1, -8], X = Math.round(mN[0] + d[0]), Y = Math.round(mN[1] + d[1]); const R = rep4HojaDibSK(g, X, Y, o.hoja || 'impreso', { ancho: o.hojaAncho ?? 1, sello: o.hojaSello, copias: o.copias }); C.out.papel = [X + R.w / 2, Y + R.h / 2]; });
    else if (lleva === 'etiqueta') C.capa(g => { const X = Math.round(mN[0]), Y = Math.round(mN[1]), v = Math.round(o.pend || 0); repLineaSK(g, X, Y, X + v, Y + 4, '`'); repLineaSK(g, X + 1, Y, X + 1 + v, Y + 4, '/'); rep4HojaDibSK(g, X - 5 + v, Y + 3, 'etiqueta'); C.out.etiqueta = [X, Y]; });
    else if (lleva === 'sello') C.capa(g => { rep4SelloDibSK(g, mN[0], mN[1] + 6); C.out.sello = [mN[0], mN[1] + 6]; });
    else if (lleva === 'martillo') C.capa(g => { C.out.martillo = rep4MartilloDibSK(g, mN, o.marA ?? -1.3); });
    else if (lleva === 'lapiz') C.capa(g => { const a = o.lapA ?? 2.2, u = rep4USK(a), p0 = rep4EnSK(mN, u, -3), p1 = rep4EnSK(mN, u, 5); repTuboSK(g, [p0, p1], .7, 'GGGgg'); const tp = rep4EnSK(mN, u, 6.4); repPonSK(g, tp[0], tp[1], 'k'); repPonSK(g, p0[0], p0[1], 'R'); C.out.lapiz = tp; }); };
  if (lleva === 'hoja' || lleva === 'etiqueta') { cosa(); brazo(bN, false); } else { brazo(bN, false); cosa(); }
  /* las estrellitas del golpe (el sello, el martillo) */
  if (o.golpe) C.capa(g => { const p = o.golpeEn ? T(o.golpeEn) : [mN[0], mN[1] + 8], r = o.golpe > 1 ? 7 : 5; for (const [dx, dy] of [[-r, 0], [r, 0], [-r + 2, -3], [r - 2, -3], [-r - 2, 2], [r + 2, 2]]) repPonSK(g, p[0] + dx, p[1] + dy, '+'); for (const [dx, dy] of [[-r - 2, -2], [r + 2, -2]]) repPonSK(g, p[0] + dx, p[1] + dy, '8'); }, null, null);
  C.out.mano = [mN[0], mN[1]]; C.out.manoF = T(bF[2]); C.out.boca = T([12, -26]); C.out.ojo = T([8, -31]); C.out.cabeza3 = T([3, -38]);
  return C.out; }
const REP4_ANIM_LEN_SK = (() => { const S = [9, -23], sube = [[9, -23], [16, -27], [22, -36]];
  return {
  reposo: [{ ond: 0 }, { ond: .25, dy: -1 }, { ond: .5, dy: -1 }, { ond: .75 }, { ond: 0, expr0: 'parpadeo' }, { ond: .25, dy: -1 }, { ond: .5, dy: -1, pup: [1, .6] }, { ond: .75, pup: [1, .6] }],
  hablar: [{ boca: 1, ond: 0, bN: [S, [15, -20], [18, -26]] }, { ond: .2, bN: [S, [15, -20], [19, -25]] }, { boca: 1, ond: .4, dy: -1, bN: [S, [15, -21], [17, -28]] }, { ond: .6, dy: -1, bN: [S, [15, -20], [18, -26]] }, { boca: 1, ond: .8 }, { ond: 0, expr0: 'parpadeo' }],
  andar: repN8(6, i => ({ ond: i / 6, rot: [-.07, -.03, .04, .07, .03, -.04][i], dy: [0, -1, 0, 0, -1, 0][i] })),
  /* pesa: mira la aguja (arriba), se sube la visera y lo apunta en la tablilla */
  pesa: [{ expr0: 'arriba', rot: -.05, ond: 0 }, { expr0: 'arriba', rot: -.07, ond: .2, bN: [S, [15, -28], [13, -40]] }, { expr0: 'arriba', rot: -.07, ond: .4, bN: [S, [15, -28], [13, -41]] }, { expr0: 'arriba', rot: -.05, ond: .6 },
    { expr0: 'abajo', tablilla: 1, lleva: 'lapiz', ond: .8, bN: [S, [15, -17], [9, -19]] }, { expr0: 'abajo', tablilla: 1, lleva: 'lapiz', ond: 0, bN: [S, [15, -16], [11, -17]] }, { expr0: 'abajo', tablilla: 1, lleva: 'lapiz', ond: .2, bN: [S, [15, -15], [8, -15]] }, { expr0: 'abajo', tablilla: 1, lleva: 'lapiz', ond: .4, bN: [S, [15, -14], [12, -14]] }],
  /* escribe: la tasación, en la tablilla, con mucho cero */
  escribe: repN8(8, i => ({ expr0: i === 5 ? 'parpadeo' : 'abajo', rot: .03, tablilla: 1, hoja: 'tasacion', lleva: 'lapiz', ond: i / 8, bN: [S, [15, -16 + (i >> 1)], [7 + [0, 3, 6, 9, 1, 4, 7, 10][i], -20 + (i >> 1) * 3 + (i % 2)]] })),
  /* gira: da la vuelta al papel hacia SKI (una): 0–1 lo coge, 2 de canto, 3–5 de cara, con todos sus ceros */
  gira: [{ lleva: 'hoja', hoja: 'tasacion', hojaAncho: -1, hojaD: [-7, -14], expr0: 'abajo', bN: [S, [15, -18], [14, -20]] }, { lleva: 'hoja', hoja: 'tasacion', hojaAncho: -.6, hojaD: [-2, -15], expr0: 'abajo', bN: [S, [16, -19], [18, -22]] },
    { lleva: 'hoja', hoja: 'tasacion', hojaAncho: .12, hojaD: [1, -16], bN: [S, [17, -20], [21, -24]] }, { lleva: 'hoja', hoja: 'tasacion', hojaAncho: .6, hojaD: [1, -16], bN: [S, [17, -21], [22, -25]] },
    { lleva: 'hoja', hoja: 'tasacion', hojaAncho: 1, hojaD: [1, -17], bN: [S, [17, -22], [23, -26]], dy: -1 }, { lleva: 'hoja', hoja: 'tasacion', hojaAncho: 1, hojaD: [1, -17], bN: [S, [17, -22], [23, -26]] }],
  /* cuelga: saca la etiqueta, la sube hasta la capucha y la suelta (una): la suelta en el cuadro 5 */
  cuelga: [{ lleva: 'etiqueta', bN: [S, [14, -17], [12, -22]], expr0: 'abajo' }, { lleva: 'etiqueta', bN: [S, [16, -22], [18, -30]], pend: -1 }, { lleva: 'etiqueta', bN: [S, [17, -28], [25, -38]], pend: -2, rot: .04 },
    { lleva: 'etiqueta', bN: [S, [18, -32], [29, -44]], pend: 1, rot: .07 }, { lleva: 'etiqueta', bN: [S, [18, -32], [30, -43]], rot: .07 }, { lleva: 'etiqueta', suelta: 1, bN: [S, [18, -31], [29, -40]], rot: .05 }, { bN: [S, [16, -24], [20, -26]] }],
  /* descuelga: alarga la aleta, coge la etiqueta (cuadro 2) y se la lleva (una) */
  descuelga: [{ bN: [S, [17, -28], [25, -38]], rot: .04 }, { bN: [S, [18, -32], [30, -43]], rot: .07 }, { lleva: 'etiqueta', bN: [S, [18, -32], [30, -43]], rot: .07 }, { lleva: 'etiqueta', bN: [S, [17, -28], [24, -36]], pend: 2, rot: .03 },
    { lleva: 'etiqueta', bN: [S, [15, -20], [16, -26]], pend: 1 }, { lleva: 'etiqueta', bN: [S, [14, -17], [12, -22]], expr0: 'abajo' }],
  /* sella (una): alza, ¡PAM! en el cuadro 3 (la cara del sello queda en R.sello), aguanta y levanta */
  sella: [{ lleva: 'sello', bN: [S, [16, -24], [18, -30]] }, { lleva: 'sello', bN: [S, [17, -30], [19, -40]], dy: -1, rot: -.04 }, { lleva: 'sello', bN: [S, [17, -31], [19, -42]], dy: -1, rot: -.05 },
    { lleva: 'sello', bN: [S, [17, -20], [20, -18]], dy: 1, rot: .06, golpe: 1, expr0: 'abajo' }, { lleva: 'sello', bN: [S, [17, -20], [20, -18]], rot: .05, expr0: 'abajo' }, { lleva: 'sello', bN: [S, [16, -22], [19, -24]], expr0: 'abajo' }],
  /* martillo (una): lo alza y lo deja en alto · martillazo (una): baja y golpea en el cuadro 2 */
  martillo: [{ lleva: 'martillo', marA: -.9, bN: [S, [16, -22], [19, -26]] }, { lleva: 'martillo', marA: -1.2, bN: [S, [17, -28], [20, -38]] }, { lleva: 'martillo', marA: -1.5, bN: [S, [16, -34], [17, -47]], dy: -1, rot: -.04 },
    { lleva: 'martillo', marA: -1.7, bN: [S, [15, -35], [15, -49]], dy: -2, rot: -.06 }, { lleva: 'martillo', marA: -1.6, bN: [S, [15, -35], [16, -48]], dy: -1, rot: -.05 }],
  martillazo: [{ lleva: 'martillo', marA: -1.6, bN: [S, [15, -35], [16, -48]], dy: -1, rot: -.05 }, { lleva: 'martillo', marA: -.8, bN: [S, [18, -30], [23, -36]] }, { lleva: 'martillo', marA: .25, bN: [S, [17, -20], [20, -19]], dy: 1, rot: .07, golpe: 2, golpeEn: [32, -15] },
    { lleva: 'martillo', marA: -.1, bN: [S, [17, -21], [20, -22]], rot: .04 }, { lleva: 'martillo', marA: -.3, bN: [S, [17, -22], [20, -24]] }],
  /* reojo: lee un papel sin girar la cabeza: lo aparta a un lado y solo se le mueven las pupilas */
  reojo: repN8(8, i => ({ lleva: 'hoja', hoja: 'acta', hojaAncho: .75, hojaD: [1, -9], bN: [S, [16, -22], [20, -27]], lid: 1, pup: [1, [-1, -1, -.3, -.3, .4, .4, 1, 1][i]], ond: i / 8, dy: i === 4 ? -1 : 0 })) }; })();
/* =====================================================================
   DON ESTOQUE · el Alguacil Mayor. Un pez espada de pie sobre los dos lóbulos de la cola (son sus pies: abre la guardia con ellos), lomo de acero
   azul, vientre de plata, la aleta dorsal alta como una pluma, golilla blanca, bigotillo de maestro de esgrima y fajín rojo con borlas de oro.
   Su espada es su cara: el pico mide 31 px (80 cm). ~57 px a la coronilla (148 cm: saca una cabeza a SKI, que mide 50) y ~64 con la dorsal.
   TODAS sus animaciones son poses por fotogramas clave sobre una fase u = 0…1 (REP4_CLAVES_EST_SK): cada cuadro de REP_ANIM_SK.estoque es
   { pose, u }, y rep4SerSK acepta o.u (0…1) para llevar cualquiera a cámara lenta con 48 pasos, no con los 8 o 16 de la tabla.
   Opciones de pose: hx, hy (la cadera: avanza, se agacha), pF, pT (los pies: x del lóbulo de delante y del de atrás), aF, aT (se levantan),
   inc (se inclina; + hacia delante), dob (dobla el lomo), pico (ángulo del pico: 0 = horizontal al frente, − = arriba), mN, mF (las manos, desde
   el hombro), ceja (0…1: la levanta), pup, lid, boca, dorsal (0…1: la eriza), lleva ('reloj' | 'taza'), muro (x en px desde el pie: el pico no se
   pinta más allá; es la cara de la columna donde se clava), golpe (el «tic» en el fajín).
   ===================================================================== */
const REP4_PAL_ESTOQUE_SK = { ...REP4_PAL_UTIL_SK,
  E: [220, 236, 252], A: [136, 174, 218], a: [86, 122, 180], b: [52, 78, 134], c: [30, 46, 92],             /* el lomo: acero azul */
  W: [252, 253, 255], S: [224, 234, 246], s: [180, 196, 218], x: [130, 148, 178], X: [84, 98, 134],        /* el vientre y el pico: plata */
  J: [164, 200, 240], j: [98, 140, 200], i: [60, 90, 152], I: [36, 54, 106],                               /* las aletas */
  R: [240, 92, 88], r: [196, 46, 60], d: [126, 24, 46],                                                    /* el fajín */
  G: [255, 255, 255], g: [206, 214, 232], q: [150, 160, 190],                                              /* golilla y guantes */
  Z: [255, 252, 240], z: [200, 206, 222], k: [20, 20, 34], n: [26, 30, 58], N: [92, 40, 46], T: [228, 124, 114] };
/* la cara de la columna de expedientes, en px desde el pie, en `clavado`, `tocado` y el principio de `desclava` */
const REP4_EST_MURO_SK = 36;
const REP4_EST_PICO_SK = 31;
function rep4EstoqueSK(o0 = {}) {
  const o = o0.pose && REP4_CLAVES_EST_SK[o0.pose] ? { ...rep4ClaveSK(REP4_CLAVES_EST_SK[o0.pose], o0.u ?? 0), ...o0 } : o0;
  const C = repCuadroSK(128, 110, 42, 102), LOMO = 'EAabc', PLATA = 'WSsxX', ALE = 'JJjiI';
  const hx = o.hx || 0, hy = o.hy || 0, inc = o.inc ?? .05, dob = o.dob || 0, pico = o.pico ?? -.22, H = [hx, -9 + hy];
  const u0 = rep4USK(-Math.PI / 2 + inc - dob), u1 = rep4USK(-Math.PI / 2 + inc), u2 = rep4USK(-Math.PI / 2 + inc + dob), up = rep4USK(pico);
  const B1 = rep4EnSK(H, u0, 13), B2 = rep4EnSK(B1, u1, 13), NK = rep4EnSK(B2, u2, 9), HD0 = rep4EnSK(NK, u2, 4.5), HD = [HD0[0] + up[0] * 2, HD0[1] + up[1] * 2];
  const pF = [o.pF ?? 5, -(o.aF || 0)], pT = [o.pT ?? -5, -(o.aT || 0)], dor = o.dorsal ?? .3;
  const mNo = o.mN || [1, 12], mFo = o.mF || [-7, 9], hN = rep4EnSK(B2, u1, 1, 3.5), hF = rep4EnSK(B2, u1, 2, -2);
  const mano = (S, m) => [S[0] + m[0], S[1] + m[1]];
  const brazo = (S, m, lejos, codo) => C.capa(g => { const Hn = mano(S, m), d = [Hn[0] - S[0], Hn[1] - S[1]], L = Math.hypot(d[0], d[1]) || 1, f = Math.max(0, 13 - L) * .45 * (codo ?? 1), E = [(S[0] + Hn[0]) / 2 - d[1] / L * f, (S[1] + Hn[1]) / 2 + d[0] / L * f];
    repTuboSK(g, [S, E, Hn], [1.6, 1.3, 1.1], lejos ? 'jjiII' : ALE); repElSK(g, Hn[0], Hn[1], 2.2, 2, lejos ? 'gggqq' : 'GGGgq', { l: .2 }); });
  const pie = (P, lejos) => C.capa(g => { const m = [(H[0] + P[0]) / 2 + (P[0] >= H[0] ? 1.5 : -1.5), (H[1] + P[1]) / 2 + 1]; const s = P[0] >= H[0] ? 1 : -1, M = lejos ? 'jjiII' : ALE; repTuboSK(g, [H, m, [P[0], P[1] - 1.6]], [2.4, 2.6, 1.8], M);
    repPolSK(g, [[P[0] - s * 3, P[1] - 3.4], [P[0] + s * 2, P[1] - 3], [P[0] + s * 7, P[1]], [P[0] - s * 3, P[1]]], M, { cur: .4 }); for (const d of [0, 2, 4]) repSobreSK(g, P[0] + s * d, P[1] - 1, 'I', 'Jji'); });
  /* 1 · lo de lejos: el brazo y el pie de atrás */
  brazo(hF, mFo, true, o.codoF);
  pie(pT, true);
  /* 2 · la dorsal: alta, en hoz, como la pluma de un sombrero */
  C.capa(g => { const a = rep4EnSK(B2, u1, -2, -6.5), p = rep4EnSK(NK, u2, 5 + 7 * dor, -(8 + 6 * dor)), q = rep4EnSK(NK, u2, 9 + 4 * dor, -(3 + 2 * dor)), e = rep4EnSK(HD, u2, 2, -3);
    repPolSK(g, [a, rep4EnSK(B2, u2, 8, -(8 + 3 * dor)), p, q, e, rep4EnSK(NK, u2, 0, -3)], ALE, { cur: .6, l: .1 });
    for (let k = 0; k < 4; k++) { const b0 = rep4EnSK(B2, u2, 2 + k * 3.2, -5), b1 = rep4EnSK(B2, u2, 7 + k * 3 + 4 * dor, -(8 + 4 * dor) + k * 1.2); repLineaSK(g, b0[0], b0[1], b1[0], b1[1], 'i', 'Jj'); } });
  /* 3 · el pie de delante (por detrás del cuerpo en la cadera) */
  pie(pF, false);
  /* 4 · el cuerpo: lomo de acero y vientre de plata, con el fajín */
  C.capa(g => { repTuboSK(g, [H, B1, rep4EnSK(B2, u1, -1, .8), NK], [2.8, 6.6, 8.2, 5.4], LOMO, { l: .2 });
    repTuboSK(g, [rep4EnSK(H, u0, 1, 1), rep4EnSK(B1, u0, 0, 2.6), rep4EnSK(B2, u1, -1, 3.8), rep4EnSK(NK, u2, -1, 2)], [1.5, 3.8, 4.9, 3], PLATA, { l: .3 });
    /* la línea lateral y unas escamas */
    for (let s = 3; s < 30; s += 2) { const q = s < 13 ? rep4EnSK(H, u0, s, -1.2 - s * .12) : rep4EnSK(B1, u1, s - 13, -2.8); repSobreSK(g, q[0], q[1], 'b', 'Aa'); }
    /* el fajín: una banda roja cruzada en la cintura, con su brillo */
    for (let n = -9; n <= 9; n += .5) for (let s = -2.4; s <= 2.4; s += .5) { const q = rep4EnSK(B1, u0, s + 1 + n * .12, n); repSobreSK(g, q[0], q[1], s < -1.4 ? 'R' : n < -4 ? 'd' : s > 1.6 ? 'd' : 'r', 'EAabcWSsxXRrd'); }
    for (let n = -1; n <= 5; n += .5) { const q = rep4EnSK(B1, u0, .2 + n * .12, n); repSobreSK(g, q[0], q[1], 'R', 'rd'); } });
  /* el nudo y las dos borlas, que cuelgan a plomo */
  C.capa(g => { const kn = rep4EnSK(B1, u0, 1.5, 4.5), v = Math.round(o.borla || 0); repElSK(g, kn[0], kn[1], 2.2, 2.2, 'RRrdd');
    repTuboSK(g, [kn, [kn[0] + 1 + v, kn[1] + 7]], [1.3, 1.1], 'RRrdd'); repTuboSK(g, [kn, [kn[0] - 2 + v, kn[1] + 6]], [1.2, 1], 'rrddd');
    repFilasSK(g, Math.round(kn[0] + v), Math.round(kn[1] + 7), ['898', '9.9']); repFilasSK(g, Math.round(kn[0] - 3 + v), Math.round(kn[1] + 6), ['99', '0.']); C.out.fajin = rep4EnSK(B1, u0, 1, 7.5); });
  /* 5 · la golilla */
  C.capa(g => { const c = rep4EnSK(NK, u2, -1.5, .5); repElSK(g, c[0], c[1], 7.6, 2.5, 'GGGgq', { rot: Math.atan2(u2[1], u2[0]) + Math.PI / 2, l: .3 });
    for (let n = -6; n <= 6; n += 2) { const q = rep4EnSK(c, u2, .8, n); repSobreSK(g, q[0], q[1], 'q', 'Gg'); } });
  /* 6 · la cabeza, la mandíbula y el pico (que se corta en el muro) */
  const base = rep4EnSK(HD, up, 3.5, -1), tip = rep4EnSK(base, up, REP4_EST_PICO_SK), muro = o.muro, cortado = muro !== undefined && tip[0] > muro;
  const fin = cortado ? (base[0] >= muro ? null : repEntreSK(base, tip, (muro - base[0]) / Math.max(.01, tip[0] - base[0]))) : tip;
  C.capa(g => { const ab = o.boca ? .5 : .12, uj = rep4USK(pico + ab), j0 = rep4EnSK(HD, up, 2, 3.2), j1 = rep4EnSK(j0, uj, 6);
    if (!(cortado && j1[0] > muro)) { repTuboSK(g, [j0, j1], [1.7, .7], PLATA); if (o.boca) { const m = rep4EnSK(HD, up, 6, 2.4); repPonSK(g, m[0], m[1], 'N'); repPonSK(g, m[0] + up[0], m[1] + up[1], 'T'); repPonSK(g, m[0] - up[0], m[1] - up[1], 'N'); } }
    repElSK(g, HD[0], HD[1], 6.6, 5.9, LOMO, { rot: pico * .6, l: .25 });
    for (let s = -4; s <= 6; s += .5) for (let n = 1.5; n <= 6; n += .5) { const q = rep4EnSK(HD, up, s, n); repSobreSK(g, q[0], q[1], n > 4.4 ? 's' : n > 2.6 ? 'S' : 'W', 'EAabc'); }
    if (fin) { const L = Math.hypot(fin[0] - base[0], fin[1] - base[1]), k = L / REP4_EST_PICO_SK, mid = repEntreSK(base, fin, .5);
      repTuboSK(g, [rep4EnSK(base, up, -3), mid, fin], [2.7, repLerpSK(2.7, .7, k * .5), repLerpSK(2.7, .7, k)], PLATA, { l: .3 });
      for (let s = 2; s < L - 1; s += 1) { const q = rep4EnSK(base, up, s, -.6); if (((s / 5) | 0) % 2 === 0) repSobreSK(g, q[0], q[1], 'W', 'Ssx'); }
      if (!cortado) repPonSK(g, tip[0], tip[1], 'W'); } });
  /* la cara: el ojo, la ceja y el bigotillo */
  C.capa(g => { const e = rep4EnSK(HD, up, 0, -1), X = Math.round(e[0]), Y = Math.round(e[1]), lid = o.lid ?? 1, cj = o.ceja || 0;
    rep4OjoSK(g, X, Y, o.pup || [.6, 0], lid, { w: 6, q: 'b', pw: 3 }); for (let j = -1; j <= 2; j++) repPonSK(g, X + 3, Y + j, 'x');
    const y0 = Y - 4 - Math.round(cj * 3), dy = cj > .5 ? -1 : 1; repLineaSK(g, X - 3, y0 - (cj > .5 ? 0 : 1), X + 3, y0 + dy - (cj > .5 ? 1 : 0), 'k'); if (cj > .5) repPonSK(g, X - 3, y0 + 1, 'k');
    const b0 = rep4EnSK(HD, up, 6.5, 1.8); if (!(cortado && b0[0] + 2 > muro)) for (const [s, n] of [[1, 0], [0, 0], [-1, .5], [-2, 1], [-3, 1], [-4, .4], [-5, -.6], [-5.4, -1.6]]) { const q = rep4EnSK(b0, up, s, n); repPonSK(g, q[0], q[1], 'n'); }
    const p0 = rep4EnSK(HD, up, 3, 5.2); for (const [s, n] of [[0, 0], [1, 0], [-1, 0], [0, 1], [1, 1], [.5, 2], [.5, 3]]) { const q = rep4EnSK(p0, up, s, n); repPonSK(g, q[0], q[1], 'n'); } }, null, null);
  /* 7 · el brazo de cerca y lo que lleva */
  const MN = mano(hN, mNo);
  if (o.lleva === 'reloj') C.capa(g => { const kn = rep4EnSK(B1, u0, 1.5, 4.5), X = Math.round(MN[0] + 1), Y = Math.round(MN[1] - 4);
    for (let k = 1; k < 8; k++) { const q = repEntreSK(kn, [X, Y + 3], k / 8); repPonSK(g, q[0], q[1] + Math.sin(k / 8 * Math.PI) * 3, k & 1 ? '9' : '0'); }
    repFilasSK(g, X - 3, Y - 5, ['..090..', '.89990.', '89""":0'.replace(':', '"'), '9""("90', '9"(("90', '09"""0#', '.09990.', '..0#0..']); C.out.reloj = [X, Y]; }, null);
  brazo(hN, mNo, false, o.codoN);
  if (o.lleva === 'taza') C.capa(g => { const X = Math.round(MN[0]), Y = Math.round(MN[1]); repFilasSK(g, X - 2, Y - 8, ['.""""".', '.";;;"".', '.""""":"', '.""""".:', '..""":":', '..""":..', ':"""""":']);
    for (const [dx, dy, c] of [[1, -11, '<'], [3, -14, '<'], [0, -16, '+']]) repPonSK(g, X + dx + Math.round(Math.sin((o.u || 0) * 12 + dy)), Y + dy, c); C.out.taza = [X + 1, Y - 6]; });
  if (o.golpe) C.capa(g => { const p = C.out.fajin; for (const [dx, dy, c] of [[3, 0, '+'], [5, -2, '+'], [5, 2, '+'], [7, 0, '8'], [4, -4, '8'], [4, 4, '8']]) repPonSK(g, p[0] + dx, p[1] + dy, c); }, null, null);
  C.out.punta = fin || [Math.min(base[0], muro ?? base[0]), base[1]]; C.out.pico0 = base; C.out.ojo = rep4EnSK(HD, up, .5, -1.2); C.out.boca = rep4EnSK(HD, up, 7, 3); C.out.cabeza3 = [HD[0], HD[1]];
  C.out.mano = MN; C.out.manoF = mano(hF, mFo); if (muro !== undefined) C.out.muro = [muro, base[1]];
  return C.out; }
/* las poses por claves: [u, { … }] (lo que no se nombra en una clave se hereda interpolando entre las vecinas que sí lo nombran) */
const REP4_CLAVES_EST_SK = (() => {
  const PIE = { hx: 0, hy: 0, pF: 5, pT: -5, aF: 0, aT: 0, inc: .04, dob: .05, pico: -.22, mN: [3, 13], mF: [-7, 9], ceja: 0, pup: [.6, 0], dorsal: .3, borla: 0 };
  const GUA = { hx: -1, hy: 3, pF: 10, pT: -9, aF: 0, aT: 0, inc: -.1, dob: .08, pico: -.04, mN: [3, 10], mF: [-9, -9], ceja: 0, pup: [1, 0], dorsal: .6, borla: 0 };
  const FON = { hx: 9, hy: 4, pF: 21, pT: -8, aF: 0, aT: 0, inc: .74, dob: -.06, pico: .02, mN: [-9, 6], mF: [-13, 3], ceja: 0, pup: [1, 0], dorsal: 1, borla: 2 };
  const CLA = { ...FON, hx: 11, pF: 22, mN: [12, -9], mF: [10, -12], pup: [-1, 0], lid: 0, muro: REP4_EST_MURO_SK, dorsal: 1 };
  const c = (b, x) => ({ ...b, ...x });
  return {
    reposo: [[0, PIE], [.25, c(PIE, { hy: 1, dorsal: .4, borla: 0 })], [.5, c(PIE, { hy: 1, pico: -.25, dorsal: .5 })], [.75, c(PIE, { pico: -.24, dorsal: .4 })], [1, PIE]],
    hablar: [[0, c(PIE, { mN: [8, 2], pico: -.2 })], [.25, c(PIE, { mN: [10, -3], pico: -.3, hy: 1 })], [.5, c(PIE, { mN: [9, -1], pico: -.16 })], [.75, c(PIE, { mN: [11, -4], pico: -.28, hy: 1 })], [1, c(PIE, { mN: [8, 2], pico: -.2 })]],
    andar: [[0, c(PIE, { pF: 7, pT: -6, pico: -.3 })], [.25, c(PIE, { pF: 1, pT: 0, aT: 3, hy: -1, pico: -.3 })], [.5, c(PIE, { pF: -6, pT: 7, pico: -.3 })], [.75, c(PIE, { pF: 0, pT: 1, aF: 3, hy: -1, pico: -.3 })], [1, c(PIE, { pF: 7, pT: -6, pico: -.3 })]],
    /* saluda con la cara: firme, el pico a la vertical, lo aguanta, y lo baja de un latigazo al suelo con media reverencia; acaba en guardia */
    saluda: [[0, PIE], [.12, c(PIE, { pF: 2, pT: -2, inc: 0, mF: [-6, 8], mN: [2, 11] })], [.3, c(PIE, { pF: 2, pT: -2, inc: -.06, pico: -1.5, hy: -1, dorsal: 1, pup: [.5, -1] })], [.5, c(PIE, { pF: 2, pT: -2, inc: -.06, pico: -1.5, hy: -1, dorsal: 1, pup: [.5, -1] })],
      [.64, c(PIE, { pF: 2, pT: -2, inc: .3, pico: .62, hy: 2, dorsal: .5, pup: [1, 1], borla: 2, ease: 'in' })], [.8, c(PIE, { pF: 2, pT: -2, inc: .3, pico: .6, hy: 2, pup: [1, 1], borla: 1 })], [1, GUA]],
    guardia: [[0, GUA], [.25, c(GUA, { hy: 4, pico: -.08, mF: [-9, -10] })], [.5, c(GUA, { hx: 0, hy: 3, pico: -.02, borla: 1 })], [.75, c(GUA, { hy: 4, pico: .02, mF: [-10, -9] })], [1, GUA]],
    /* la estocada: 0 guardia · .16 recoge · .56 a fondo (la punta, 76 px por delante del pie) · .72 aguanta · 1 vuelve a la guardia */
    estocada: [[0, GUA], [.16, c(GUA, { hx: -4, hy: 4, inc: -.2, pico: -.1, mF: [-7, -11], dorsal: .8 })], [.56, c(FON, { ease: 'out' })], [.72, c(FON, { hx: 10.5, pico: .03 })], [1, GUA]],
    /* para mirando el reloj: no aparta los ojos de la hora; el pico sube, barre y vuelve solo */
    para: [[0, c(GUA, { lleva: 'reloj', mN: [9, -6], pup: [.6, 1], pico: -.04 })], [.2, c(GUA, { lleva: 'reloj', mN: [9, -7], pup: [.6, 1], pico: .16, hx: -2 })], [.45, c(GUA, { lleva: 'reloj', mN: [9, -7], pup: [.6, 1], pico: -.72, hx: -3, inc: -.16, dorsal: .4, ease: 'out' })],
      [.6, c(GUA, { lleva: 'reloj', mN: [9, -7], pup: [.6, 1], pico: -.66, hx: -3, inc: -.16, dorsal: .4, ceja: .4 })], [1, c(GUA, { lleva: 'reloj', mN: [9, -6], pup: [.6, 1], pico: -.3, hx: -1, inc: -.05, dorsal: .3, ceja: .4 })]],
    /* el desarme: envuelve con la punta (un círculo y medio) y la saca hacia arriba de un tirón… y se queda esperando ver volar la espada */
    giro: [[0, GUA], [.14, c(GUA, { hx: 3, pico: .2, inc: .1 })], [.28, c(GUA, { hx: 5, pico: -.26, inc: .18 })], [.42, c(GUA, { hx: 6, pico: .26, inc: .22 })], [.56, c(GUA, { hx: 6, pico: -.2, inc: .22 })], [.68, c(GUA, { hx: 5, pico: .22, inc: .2, ease: 'lin' })],
      [.8, c(GUA, { hx: 2, pico: -1.05, inc: -.12, hy: 1, dorsal: 1, pup: [.6, -1], ease: 'out' })], [1, c(GUA, { hx: 2, pico: -1, inc: -.1, hy: 1, dorsal: 1, pup: [.6, -1] })]],
    /* levanta una ceja: baja la vista de donde no ha volado nada a la mano que no ha soltado */
    ceja: [[0, c(GUA, { hx: 2, pico: -1, inc: -.1, hy: 1, dorsal: 1, pup: [.6, -1] })], [.35, c(GUA, { hx: 2, pico: -.5, inc: -.04, hy: 2, dorsal: .5, pup: [1, 1] })], [.5, c(GUA, { hx: 2, pico: -.45, inc: 0, hy: 2, dorsal: .5, pup: [1, 1], ceja: 0 })],
      [.62, c(GUA, { hx: 2, pico: -.45, inc: 0, hy: 2, dorsal: .5, pup: [1, 1], ceja: 1, lid: 0, ease: 'out' })], [1, c(GUA, { hx: 2, pico: -.42, inc: .02, hy: 2, dorsal: .5, pup: [1, 1], ceja: 1, lid: 0 })]],
    /* clavado hasta los ojos: empuja con las dos manos contra la columna y patalea */
    clavado: [[0, CLA], [.25, c(CLA, { hx: 9, hy: 6, pT: -9, aT: 3, inc: .78, borla: 3 })], [.5, c(CLA, { hx: 11, pT: -14, pF: 20, aF: 2, inc: .84 })], [.75, c(CLA, { hx: 9, hy: 6, pT: -10, aT: 2, inc: .78, borla: 1 })], [1, CLA]],
    /* tocado (sigue clavado): un respingo, se queda tieso, mira atrás… y levanta un dedo: «tocado» */
    tocado: [[0, c(CLA, { golpe: 1 })], [.12, c(CLA, { hy: 5, inc: .78, dorsal: 1, pT: -15, golpe: 1, ease: 'out' })], [.3, c(CLA, { hy: 6, dorsal: 1, pT: -13, mN: [12, -9], mF: [10, -12] })], [.55, c(CLA, { dorsal: .2, pT: -12, mN: [4, 8], mF: [4, 7], lid: 1 })],
      [.8, c(CLA, { dorsal: .2, pT: -12, mN: [-4, -13], mF: [4, 7], lid: 2, pup: [0, 0] })], [1, c(CLA, { dorsal: .2, pT: -12, mN: [-4, -14], mF: [4, 7], lid: 2, pup: [0, 0] })]],
    /* se desclava: apoya, tira (la cadera atrás), ¡POP! (en u = .5 sale el pico entero), un paso atrás y otra vez impecable, arreglándose la golilla */
    desclava: [[0, CLA], [.2, c(CLA, { hx: 8, hy: 8, pT: -8, pF: 20, inc: .9, mN: [13, -8], mF: [11, -11] })], [.44, c(CLA, { hx: 2, hy: 6, pT: -12, pF: 16, inc: .72, dob: -.2, mN: [15, -6], mF: [13, -9], ease: 'lin' })],
      [.56, c(PIE, { hx: -10, hy: 2, pF: 2, pT: -18, aF: 4, inc: -.3, pico: -.5, mN: [6, -8], mF: [-12, -4], dorsal: 1, pup: [1, 0], lid: 0, muro: REP4_EST_MURO_SK, borla: -2, ease: 'out' })],
      [.72, c(PIE, { hx: -9, hy: 1, pF: -3, pT: -15, inc: -.08, pico: -.3, mN: [4, 2], mF: [-8, 6], dorsal: .6, muro: REP4_EST_MURO_SK })], [.86, c(PIE, { hx: -9, pF: -4, pT: -14, inc: .04, pico: -.3, mN: [5, -9], mF: [-7, 9], muro: REP4_EST_MURO_SK })],
      [1, c(PIE, { hx: -9, pF: -4, pT: -14, inc: .05, pico: -.24, mN: [4, -8], mF: [-7, 9], muro: REP4_EST_MURO_SK })]],
    /* tocado de pie (por si el toque llega con él libre): la mano al fajín y una inclinación */
    tocadoPie: [[0, c(GUA, { golpe: 1 })], [.2, c(GUA, { hx: -3, inc: -.2, dorsal: 1, lid: 0, golpe: 1, mN: [4, 9] })], [.5, c(PIE, { mN: [5, 13], dorsal: .3 })], [.75, c(PIE, { mN: [5, 13], inc: .3, pico: .2, hy: 2, lid: 2, pup: [0, 0] })], [1, c(PIE, { mN: [5, 13], inc: .28, pico: .18, hy: 2, lid: 2, pup: [0, 0] })]],
    /* se va: paso de desfile mirando el reloj, la nariz bien alta */
    seva: [[0, c(PIE, { pF: 7, pT: -6, pico: -.42, lleva: 'reloj', mN: [8, -5], pup: [.6, 1] })], [.25, c(PIE, { pF: 1, pT: 0, aT: 3, hy: -1, pico: -.42, lleva: 'reloj', mN: [8, -6], pup: [.6, 1] })], [.5, c(PIE, { pF: -6, pT: 7, pico: -.42, lleva: 'reloj', mN: [8, -5], pup: [.6, 1] })],
      [.75, c(PIE, { pF: 0, pT: 1, aF: 3, hy: -1, pico: -.42, lleva: 'reloj', mN: [8, -6], pup: [.6, 1] })], [1, c(PIE, { pF: 7, pT: -6, pico: -.42, lleva: 'reloj', mN: [8, -5], pup: [.6, 1] })]],
    /* ¿le traigo un café?: se asoma (medio cuerpo por delante del pie) con la taza por delante */
    cafe: [[0, c(PIE, { hx: 4, hy: 2, inc: .5, pico: -.12, lleva: 'taza', mN: [16, 6], mF: [-8, 6], ceja: .8, lid: 0, pup: [1, 0], pF: 9, pT: -3 })], [.5, c(PIE, { hx: 5, hy: 3, inc: .56, pico: -.2, lleva: 'taza', mN: [17, 5], mF: [-8, 6], ceja: 1, lid: 0, pup: [1, 0], pF: 9, pT: -3 })],
      [1, c(PIE, { hx: 4, hy: 2, inc: .5, pico: -.12, lleva: 'taza', mN: [16, 6], mF: [-8, 6], ceja: .8, lid: 0, pup: [1, 0], pF: 9, pT: -3 })]] }; })();
/* cada animación, muestreada: las de bucle (u = i / n) y las de una vez (u = i / (n − 1)) */
const REP4_EST_UNA_SK = ['saluda', 'estocada', 'para', 'giro', 'ceja', 'tocado', 'desclava', 'tocadoPie'];
const REP4_EST_N_SK = { reposo: 8, hablar: 8, andar: 8, saluda: 20, guardia: 8, estocada: 24, para: 16, giro: 24, ceja: 10, clavado: 8, tocado: 12, desclava: 24, tocadoPie: 12, seva: 8, cafe: 6 };
const REP4_ANIM_EST_SK = (() => { const A = {}; for (const k in REP4_EST_N_SK) { const n = REP4_EST_N_SK[k], una = REP4_EST_UNA_SK.includes(k);
  A[k] = repN8(n, i => { const f = { pose: k, u: Math.round((una ? i / (n - 1) : i / n) * 1000) / 1000 }; if (k === 'hablar' && i % 2 === 0) f.boca = 1; if (k === 'reposo' && i === 5) f.lid = 9; return f; }); } return A; })();
/* =====================================================================
   EL NEGOCIADO 14 · un pez globo de ventanilla. FLOTA: el punto de apoyo del cuadro es el CENTRO del cuerpo (dale o.y: a qué altura flota), y se
   hincha alrededor de ese centro. o.hinchado 0…1…2 (por octavos): radio 11 px (29 cm) → 20 px (52 cm) → 31 px (81 cm: ya no cabe por su
   ventanilla); la corbata y los manguitos NO crecen. Opciones de cuadro: hinchado, dy, apl (aplastamiento: + más ancho que alto), aleta (fase
   0…1 del aleteo), expr ('neutro' | 'serio' | 'apuro' | 'susto' | 'parpadeo' | 'alivio'), pup, boca, sopla (burbujas por la boca: 1…3),
   lleva ('bandera': el banderín de árbitro, en la aleta de cerca), alza (0…1: la aleta de cerca arriba), rubor.
   ===================================================================== */
const REP4_PAL_GLOBO_SK = { ...REP4_PAL_UTIL_SK,
  Y: [255, 240, 170], O: [246, 208, 110], o: [214, 160, 72], m: [160, 108, 54], M: [104, 66, 44],          /* el lomo: ocre */
  W: [255, 255, 250], w: [236, 230, 214], v: [192, 184, 172], V: [138, 130, 132],                          /* la tripa */
  p: [150, 96, 50], P: [112, 70, 40],                                                                       /* las pintas */
  e: [255, 250, 226], E: [222, 204, 160],                                                                   /* las púas */
  F: [255, 226, 140], f: [234, 176, 84], h: [176, 116, 56], H: [116, 72, 42],                              /* las aletas */
  T: [220, 60, 72], t: [150, 34, 56], C: [255, 255, 255], c: [204, 210, 226], n: [92, 98, 140], N: [50, 54, 88],   /* corbata, cuello, manguitos */
  Z: [255, 252, 240], z: [208, 198, 176], k: [24, 20, 28], q: [176, 124, 60], B: [110, 44, 48], R: [240, 130, 120], r: [250, 170, 150], D: [255, 255, 255] };
const REP4_GLOBO_R_SK = h => h <= 1 ? 11 + 9 * h : 20 + 11 * (h - 1);
const REP4_CARA_GLO_SK = { neutro: [[.4, 0], 1], serio: [[.5, 0], 2], apuro: [[.2, .4], 0], susto: [[0, 0], 0], parpadeo: [[0, 0], 9], alivio: [[0, 0], 9] };
function rep4GloboSK(o = {}) {
  const C = repCuadroSK(92, 88, 44, 44), h = repClampSK(o.hinchado ?? 0, 0, 2), r0 = REP4_GLOBO_R_SK(h), apl = o.apl || 0, rx = r0 * (1 + apl * .12) + (h < .5 ? 1.5 * (1 - h * 2) : 0), ry = r0 * (1 - apl * .12);
  const cy = o.dy || 0, LOMO = 'YOomM', al = o.aleta || 0, ex = o.expr || o.expr0 || (h >= 1.75 ? 'apuro' : h >= .75 ? 'susto' : 'neutro'), bat = Math.sin(al * REP4_TAU_SK);
  const pua = Math.max(0, h - .25) * 3.2, S = (x, y) => [x * rx, cy + y * ry];
  /* 1 · la cola (detrás, a la izquierda) y la aleta de lejos */
  C.capa(g => { const a = S(-.92, .05), w = 4 + bat * 1.2; repPolSK(g, [[a[0] + 1, a[1] - 2], [a[0] - 6, a[1] - 3 - w * .5], [a[0] - 8, a[1]], [a[0] - 6, a[1] + 3 + w * .5], [a[0] + 1, a[1] + 2]], 'FFfhH', { cur: .5 });
    for (const d of [-2, 0, 2]) repLineaSK(g, a[0] - 2, a[1] + d * .5, a[0] - 7, a[1] + d * 1.4, 'h', 'Ff'); });
  /* 2 · las púas por fuera (crecen con el hinchado) */
  if (pua > .6) C.capa(g => { const n = Math.round(14 + h * 8); for (let k = 0; k < n; k++) { const a = (k + .5) / n * REP4_TAU_SK + .2, c = Math.cos(a), s = Math.sin(a); if (c > .55 && s > -.2 && s < .75) continue;
    const p0 = [c * (rx - 1), cy + s * (ry - 1)], p1 = [c * (rx + pua), cy + s * (ry + pua)]; repLineaSK(g, p0[0], p0[1], p1[0], p1[1], s > .3 ? 'E' : 'e'); } });
  /* 3 · el cuerpo: lomo ocre con pintas, tripa blanca */
  C.capa(g => { repElSK(g, 0, cy, rx, ry, LOMO, { l: .3 });
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const u = x / rx, v = (y - cy) / ry; if (u * u + v * v > 1) continue; const lim = .16 - u * .22 + Math.sin(u * 5) * .05; if (v > lim) { const d = Math.sqrt(u * u + v * v); repSobreSK(g, x, y, d > .93 ? 'V' : d > .8 || v > .78 ? 'v' : v < lim + .14 ? 'w' : (v < .5 && u < .2 && u > -.5 ? 'W' : 'w'), 'YOomM'); } }
    /* las pintas del lomo */
    const np = Math.round(10 + h * 10); for (let k = 0; k < np; k++) { const u = -.85 + repHashSK(k * 7 + 1) * 1.3, v = -.92 + repHashSK(k * 13 + 5) * .85; if (u * u + v * v > .82 || (u > .12 && v > -.62)) continue; const q = S(u, v);
      repSobreSK(g, q[0], q[1], 'p', 'YOom'); repSobreSK(g, q[0] + 1, q[1], 'p', 'YOom'); if (k % 3 === 0) { repSobreSK(g, q[0], q[1] + 1, 'P', 'YOom'); repSobreSK(g, q[0] + 1, q[1] + 1, 'P', 'YOom'); } }
    /* las púas de dentro: uves pequeñas en la tripa y el lomo */
    if (pua > .6) { const nn = Math.round(8 + h * 9); for (let k = 0; k < nn; k++) { const u = -.8 + repHashSK(k * 5 + 3) * 1.25, v = -.55 + repHashSK(k * 11 + 9) * 1.35; if (u * u + v * v > .7 || (u > .1 && v < .3 && v > -.6)) continue; const q = S(u, v);
      repSobreSK(g, q[0], q[1], v > .16 ? 'V' : 'M', 'YOomWwv'); repSobreSK(g, q[0] + 1, q[1] - 1, v > .16 ? 'v' : 'm', 'YOomWwv'); if (pua > 2.5) repSobreSK(g, q[0] + 2, q[1] - 2, v > .16 ? 'v' : 'm', 'YOomWwv'); } }
    if (o.rubor || h >= 1.5) for (const [u, v] of [[.5, .12], [.56, .12], [.53, .17], [.9, .1]]) { const q = S(u, v); repSobreSK(g, q[0], q[1], 'r', 'YOomWw'); repSobreSK(g, q[0] + 1, q[1], 'r', 'YOomWw'); } });
  /* 4 · la aletita dorsal */
  C.capa(g => { const a = S(-.3, -.98); repPolSK(g, [[a[0] - 3, a[1] + 1], [a[0] - 2 + bat, a[1] - 4], [a[0] + 2 + bat, a[1] - 3], [a[0] + 3, a[1] + 1]], 'FFfhH', { cur: .5 }); });
  /* 5 · la cara: dos ojos (el de lejos, más estrecho), el pico con sus dos dientes */
  const M0 = REP4_CARA_GLO_SK[ex] || REP4_CARA_GLO_SK.neutro, pup = o.pup || M0[0], lid = o.lid ?? M0[1], sep = Math.min(1, .8 + h * .1);
  const e1 = S(.24 * sep, -.26), e2 = S(.74 * sep + .04, -.24), bo = S(.6, .12), we = 7 + Math.round(h * .8);
  C.capa(g => { for (const [e, w] of [[e1, we], [e2, we - 2]]) { repElSK(g, e[0], e[1] + .5, w / 2 + 1.4, 3.8, 'OOomM', { l: .1 }); rep4OjoSK(g, e[0], e[1], pup, lid, { w, q: 'q', pw: w > 5 ? 3 : 2 }); }
    if (ex === 'apuro' || ex === 'serio') { repLineaSK(g, e1[0] - 4, e1[1] - 5 + (ex === 'apuro' ? 1 : -1), e1[0] + 3, e1[1] - 5 + (ex === 'apuro' ? -1 : 1), 'M'); repLineaSK(g, e2[0] - 2, e2[1] - 5 + (ex === 'apuro' ? -1 : 1), e2[0] + 2, e2[1] - 5 + (ex === 'apuro' ? 1 : -1), 'M'); }
    const X = Math.round(bo[0]), Y = Math.round(bo[1]);
    if (o.sopla) repFilasSK(g, X - 1, Y - 1, ['.BB', 'BkB', '.BB']); else if (o.boca) repFilasSK(g, X - 2, Y - 2, ['.BBB.', 'BDDDB', 'BkRkB', '.BBB.']); else if (ex === 'apuro' || h >= 1.5) repFilasSK(g, X - 2, Y - 1, ['BBBB', 'BDDB', '.BB.']); else repFilasSK(g, X - 2, Y - 1, ['.BB.', 'BDDB', 'BBBB']); }, null, null);
  /* 6 · el cuello y la corbata: del mismo tamaño aunque él no */
  C.capa(g => { const a = S(.52, .46), X = Math.round(a[0]), Y = Math.round(a[1]); repFilasSK(g, X - 4, Y - 1, ['CCCC.cCC', '.CCc.cC.']); });
  C.capa(g => { const a = S(.52, .46), X = Math.round(a[0]), Y = Math.round(a[1]), v = Math.round(bat * .6); repFilasSK(g, X - 1, Y, ['TT', 'TT']); repFilasSK(g, X - 1 + v, Y + 2, ['Tt.', 'TTt', 'TTt', '.Tt', '.t.'].slice(0, h < .3 ? 4 : 5)); });
  /* 7 · la aleta de cerca, con su manguito (y el banderín) */
  const alza = o.alza || 0, hom = S(-.22, .36), ang = repLerpSK(.9 + bat * .25, -1.95 + bat * .08, alza), ua = rep4USK(ang), cod = rep4EnSK(hom, ua, 4), man = rep4EnSK(hom, ua, 8.5);
  /* el banderín: detrás de la cabeza y por fuera de la bola (el asta crece con el hinchado), para que no tape la cara; la tela vuela hacia atrás */
  if (o.lleva === 'bandera') C.capa(g => { const largo = 13 + (rx - 11) * .8, u = rep4USK(ang - .15), top = rep4EnSK(man, u, largo), w = Math.round(bat); repLineaSK(g, man[0], man[1], top[0], top[1], '7'); repLineaSK(g, man[0] + 1, man[1], top[0] + 1, top[1], '5');
    const f0 = rep4EnSK(man, u, largo - 6); repPolSK(g, [[top[0], top[1]], [top[0] - 10, top[1] + 1 + w], [top[0] - 9, top[1] + 6 + w], [f0[0], f0[1]]], '||{},', { cur: .3 }); repFilasSK(g, Math.round(top[0] - 7), Math.round(top[1] + 2 + w * .5), ['*]*', ']*]', '*]*']); C.out.bandera = [top[0] - 5, top[1] + 3]; });
  C.capa(g => { repTuboSK(g, [hom, cod], [2, 2.2], 'nnnNN'); repPolSK(g, [rep4EnSK(cod, ua, 0, -2.4), rep4EnSK(man, ua, 1, -3.6), rep4EnSK(man, ua, 3, 0), rep4EnSK(man, ua, 1, 3.6), rep4EnSK(cod, ua, 0, 2.4)], 'FFfhH', { cur: .5 });
    for (const n of [-1.6, 0, 1.6]) { const a = rep4EnSK(cod, ua, 1.5, n * .7), b = rep4EnSK(man, ua, 1.5, n); repLineaSK(g, a[0], a[1], b[0], b[1], 'h', 'Ff'); } const c = rep4EnSK(hom, ua, 2.2); for (const n of [-2, -1, 0, 1, 2]) { const q = rep4EnSK(c, ua, 0, n); repSobreSK(g, q[0], q[1], 'n', 'N'); } });
  /* 8 · lo que sopla: burbujas por la boca (al deshincharse) */
  if (o.sopla) C.capa(g => { const n = o.sopla; for (let k = 0; k < 2 + n * 2; k++) { const d = 4 + k * 3.2 + repHashSK(k + n * 7) * 2, yy = bo[1] - k * .9 + (repHashSK(k * 3 + n) - .5) * 5, X = Math.round(bo[0] + d), Y = Math.round(yy);
    if (k % 3 === 0) repFilasSK(g, X - 1, Y - 1, ['.<.', '<+>', '.>.']); else repPonSK(g, X, Y, k & 1 ? '<' : '+'); } }, null, null);
  C.out.boca = bo; C.out.ojo = e1; C.out.cabeza3 = [0, cy - ry]; C.out.mano = man; C.out.centro = [0, cy]; C.out.radio = [rx, ry]; C.out.corbata = S(.56, .5);
  return C.out; }
const REP4_ANIM_GLO_SK = {
  reposo: repN8(8, i => ({ aleta: i / 8, dy: [0, -1, -1, 0, 0, 1, 1, 0][i], expr0: i === 5 ? 'parpadeo' : undefined })),
  hablar: repN8(6, i => ({ aleta: i / 6, dy: [0, -1, 0, 0, 1, 0][i], boca: i % 2 === 0 ? 1 : 0, alza: [0, .3, .5, .3, 0, 0][i] })),
  /* niega con todo el cuerpo (no tiene cuello): las pupilas de lado a lado */
  niega: repN8(6, i => ({ aleta: i / 6, expr0: 'serio', pup: [[.9, 0], [.2, 0], [-.6, 0], [-.6, 0], [.2, 0], [.9, 0]][i], apl: [0, .3, 0, 0, .3, 0][i] })),
  /* árbitro: el banderín en alto (bucle); `arbitra` (una) lo levanta */
  arbitro: repN8(8, i => ({ aleta: i / 8, dy: [0, -1, -1, 0, 0, 1, 1, 0][i], lleva: 'bandera', alza: 1, expr0: i === 5 ? 'parpadeo' : 'serio' })),
  arbitra: repN8(6, i => ({ aleta: i / 6, lleva: 'bandera', alza: [0, .25, .6, 1.1, .95, 1][i], expr0: 'serio', dy: [0, 0, -1, -2, -1, 0][i] })),
  /* se deshincha de la impresión (una): pfffff. El tamaño va de o.desde (de serie 1) a 0; no le pases o.hinchado */
  deshincha: repN8(10, i => ({ dh: [1, 1.08, .9, .74, .58, .42, .28, .14, .04, 0][i], apl: [0, -.6, .5, .3, .4, .2, .3, .1, .2, 0][i], sopla: [0, 0, 3, 3, 2, 2, 1, 1, 1, 0][i], expr0: i < 2 ? 'susto' : i < 9 ? 'parpadeo' : 'alivio', aleta: i / 5, dy: [0, -1, 1, 0, 1, 0, 1, 0, 1, 0][i] })) };
/* el tamaño con rebote, para las escenas: de `a` a `b` desde t0 en `dur` s, con una pasada de más */
function rep4HinchaSK(t, t0, a, b, dur = .5) { const u = repClampSK((t - t0) / dur); return a + (b - a) * (1 - Math.pow(1 - u, 3) * Math.cos(u * 9)) ; }
function rep4GloboCuadroSK(o = {}) { const q = { ...o }; if (q.dh !== undefined) { q.hinchado = (q.desde ?? 1) * q.dh; } q.hinchado = Math.round(repClampSK(q.hinchado ?? 0, 0, 2.2) * 8) / 8; return rep4GloboSK(q); }
/* =====================================================================
   DOÑA OCTAVIA · la pulpa de los ocho sellos. Manto rosa palo, gafas de ojo de gato con su cadenita, sombra de ojos, labios pintados y collar de
   perlas. Cuatro brazos la sostienen (de pie SOBRE cuatro sellos, como tacones) y cuatro tienen otros cuatro en alto, listos. ~47 px (122 cm, poco
   menos que SKI) a la coronilla; con los sellos en alto llega a 58.
   Opciones de cuadro: pose ('pie' | 'duerme'), dy, B (los ocho brazos: [x, y, comba] de la CARA del sello de cada uno; orden: 4 de lejos, 4 de
   cerca), golpes (qué sellos pegan en este cuadro: estrellitas), mesa (px: a qué altura está el mostrador donde sella; de serie 18), expr
   ('neutro' | 'seria' | 'parpadeo' | 'dormida' | 'unojo'), pup, boca, mira (en `ojo`: 0 el acta, 1 el sello, 2 los márgenes), zeta (fase de la
   burbujita del sueño), capa ('detras' | 'delante': en `duerme`, los brazos que van por detrás de la palanca y lo demás).
   En `duerme` y `ojo` abraza un eje vertical que pasa por REP4_OCT_PALANCA_SK = 15 px por delante de su pie (la palanca es del decorado).
   ===================================================================== */
const REP4_PAL_OCTAVIA_SK = { ...REP4_PAL_UTIL_SK,
  L: [255, 222, 230], A: [248, 168, 194], a: [220, 118, 164], b: [166, 76, 132], c: [108, 46, 98],          /* la piel */
  u: [255, 232, 224], U: [236, 186, 190],                                                                    /* las ventosas */
  o: [255, 236, 240], O: [190, 88, 146],                                                                     /* los lunares del manto */
  G: [206, 44, 70], g: [140, 26, 56], V: [150, 134, 232], v: [108, 92, 190],                                /* las gafas, la sombra de ojos */
  W: [255, 255, 255], w: [214, 220, 236], R: [230, 60, 84], r: [160, 30, 60],                               /* perlas, labios */
  Z: [255, 252, 240], z: [214, 204, 214], k: [24, 20, 28], N: [92, 36, 60] };
const REP4_OCT_PALANCA_SK = 15;
const REP4_OCT_BASES_SK = [[-10, -20], [-5, -18], [6, -18], [12, -20], [-8, -17], [-3, -15], [4, -15], [10, -17]];
function rep4OctaviaSK(o = {}) {
  const C = repCuadroSK(100, 76, 46, 70), PIEL = 'LAabc', LEJ = 'aabcc', dy = o.dy || 0, du = o.pose === 'duerme', mesa = o.mesa ?? 18;
  const bx = du ? 3 : 0, rot = du ? .32 : (o.rot || 0), capa = o.capa, B = o.B || REP4_OCT_REPOSO_SK, golpes = o.golpes || [];
  const bez = (P0, P1, P2, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; return [a * P0[0] + b * P1[0] + c * P2[0], a * P0[1] + b * P1[1] + c * P2[1]]; });
  /* un brazo: de su base a la empuñadura del sello (la cara del sello en F), combado; con ventosas por el lado de dentro */
  const brazo = (k, lejos) => { const F = B[k], b0 = REP4_OCT_BASES_SK[k], P0 = [b0[0] + bx, b0[1] + dy], sin = F[3] === 0, T = sin ? [F[0], F[1]] : [F[0], F[1] - 5];
    const d = [T[0] - P0[0], T[1] - P0[1]], Ld = Math.hypot(d[0], d[1]) || 1, cb = F[2] ?? 6, M = [(P0[0] + T[0]) / 2 - d[1] / Ld * cb, (P0[1] + T[1]) / 2 + d[0] / Ld * cb], P = bez(P0, M, T, 8);
    C.capa(g => { if (!sin) rep4SelloDibSK(g, F[0], F[1]); }, null);
    C.capa(g => { repTuboSK(g, P, P.map((_, i) => repLerpSK(2.9, 1.3, i / 8)), lejos ? LEJ : PIEL, { l: .2 });
      for (let i = 1; i < 8; i++) { const a = P[i - 1], b = P[i + 1] || P[i], dd = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(dd[0], dd[1]) || 1, s = cb >= 0 ? 1 : -1, r = repLerpSK(2.9, 1.3, i / 8) * .55;
        repSobreSK(g, P[i][0] - dd[1] / L * r * s, P[i][1] + dd[0] / L * r * s, lejos ? 'U' : 'u', 'LAabc'); }
      /* la punta se enrosca en la empuñadura */ if (!sin) repElSK(g, T[0], T[1], 2.6, 1.5, lejos ? LEJ : PIEL); });
    if (golpes.includes(k)) C.capa(g => { for (const [dx, dy2, ch] of [[-5, -1, '+'], [5, -1, '+'], [-4, -4, '+'], [4, -4, '+'], [-7, -3, '8'], [7, -3, '8']]) repPonSK(g, F[0] + dx, F[1] + dy2, ch); for (let x = -3; x <= 3; x++) repPonSK(g, F[0] + x, F[1] + 1, x & 1 ? '*' : ']'); }, null, null); };
  if (capa !== 'delante') for (const k of [0, 3, 1, 2]) brazo(k, true);
  if (capa === 'detras') return C.out;
  /* el manto y la cabeza */
  const mc = du ? [bx + 6, -36 + dy] : [-2, -37 + dy], hc = du ? [bx + 4, -25 + dy] : [2, -26 + dy], ex = o.expr || o.expr0 || (du ? 'dormida' : 'neutro');
  C.capa(g => { repElSK(g, mc[0], mc[1], 15.5, 13.5, PIEL, { rot: rot - .12, l: .3 }); repElSK(g, hc[0], hc[1], 12.5, 8.5, PIEL, { l: .2 });
    for (let k = 0; k < 9; k++) { const u = repHashSK(k * 3 + 2) * 2 - 1, v = repHashSK(k * 7 + 4) * 2 - 1; if (u * u + v * v > .8) continue; const x = mc[0] - 3 + u * 11, y = mc[1] - 2 + v * 9;
      repSobreSK(g, x, y, 'o', 'LAa'); repSobreSK(g, x + 1, y, 'o', 'LAa'); repSobreSK(g, x, y + 1, 'O', 'Aab'); repSobreSK(g, x + 1, y + 1, 'O', 'Aab'); } });
  /* el moño, con el lápiz atravesado */
  if (!du) C.capa(g => { const m = [mc[0] - 9, mc[1] - 12]; repElSK(g, m[0], m[1], 4.6, 3.8, 'AabcC'.replace('C', 'c'), { l: .2 }); repLineaSK(g, m[0] - 6, m[1] + 3, m[0] + 6, m[1] - 4, '2'); repLineaSK(g, m[0] - 6, m[1] + 4, m[0] + 5, m[1] - 3, '0'); repPonSK(g, m[0] + 7, m[1] - 5, '('); repPonSK(g, m[0] - 7, m[1] + 4, ')'); });
  /* el collar de perlas, donde nacen los brazos */
  C.capa(g => { for (let k = 0; k < 9; k++) { const x = hc[0] - 10 + k * 2.5, y = hc[1] + 6 + Math.round(Math.sin(k / 8 * Math.PI) * 2.4); repPonSK(g, x, y, k & 1 ? 'W' : 'w'); repPonSK(g, x + 1, y, 'W'); } }, null, null);
  /* la cara: los ojos con su sombra azul, las gafas de ojo de gato y los labios */
  const e1 = [hc[0] + 1, hc[1] - 4], e2 = [hc[0] + 9, hc[1] - 3];
  const MI = { neutro: [[.5, 0], 1, 1], seria: [[.6, .2], 2, 2], parpadeo: [[0, 0], 9, 9], dormida: [[0, 0], 9, 9], unojo: [[.6, .3], 0, 9] }[ex] || [[.5, 0], 1, 1], pup = o.pup || MI[0];
  C.capa(g => { rep4OjoSK(g, e1[0], e1[1], pup, o.lid ?? MI[1], { w: 6, q: 'V', pw: 2 }); rep4OjoSK(g, e2[0], e2[1], pup, MI[2], { w: 5, q: 'V' });
    /* las gafas: montura roja, con el pico de ojo de gato y la cadenita */
    for (const [e, w] of [[e1, 6], [e2, 5]]) { const x0 = Math.round(e[0]) - (w >> 1) - 1, x1 = x0 + w + 1, y0 = Math.round(e[1]) - 3, y1 = y0 + 6; for (let x = x0; x <= x1; x++) { repPonSK(g, x, y0, 'G'); repPonSK(g, x, y1, 'g'); } for (let y = y0; y <= y1; y++) { repPonSK(g, x0, y, 'G'); repPonSK(g, x1, y, 'g'); }
      repPonSK(g, x0 - 1, y0 - 1, 'G'); repPonSK(g, x0, y0 - 1, 'G'); }
    repPonSK(g, e1[0] + 4, e1[1] - 1, 'G'); repPonSK(g, e1[0] + 5, e1[1] - 1, 'G');
    for (let k = 0; k < 6; k++) repPonSK(g, e1[0] - 5 - k, e1[1] + 1 + Math.round(Math.sin(k / 5 * Math.PI) * 3) + k, k & 1 ? '9' : '8');
    const X = Math.round(hc[0] + 6), Y = Math.round(hc[1] + 2);
    if (o.boca) repFilasSK(g, X - 2, Y - 1, ['.RR.', 'RNNR', 'RNNR', '.rr.']); else if (ex === 'dormida') repFilasSK(g, X - 1, Y, ['RR', 'rr']); else repFilasSK(g, X - 2, Y, ['RR.RR', '.RRRr', '..rr.']); }, null, null);
  /* la burbujita del sueño */
  if (du && o.zeta !== undefined) C.capa(g => { const z = o.zeta, X = Math.round(hc[0] + 12 + z * 5 + Math.sin(z * 9) * 1.5), Y = Math.round(hc[1] + 2 - z * 22); if (z < .85) repFilasSK(g, X - 1, Y - 1, z < .4 ? ['.<.', '<+>', '.>.'] : ['.<<.', '<+.>', '<..>', '.>>.']); else for (const [dx, dy2] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) repPonSK(g, X + dx, Y + dy2, '+'); }, null, null);
  for (const k of [4, 7, 5, 6]) brazo(k, false);
  C.out.boca = [hc[0] + 9, hc[1] + 4]; C.out.ojo = e1; C.out.cabeza3 = [mc[0], mc[1] - 13]; C.out.mesa = [23.5, -mesa]; C.out.palanca = [REP4_OCT_PALANCA_SK, -24];
  C.out.sellos = B.map(F => [F[0], F[1]]);
  return C.out; }
/* los brazos: [x, y, comba] de la cara de cada sello. De pie: cuatro de tacón y cuatro en alto */
const REP4_OCT_REPOSO_SK = [[-25, -38, 7], [-22, 0, -6], [23, 0, 6], [29, -32, -7], [-30, -18, 6], [-10, 0, -4], [11, 0, 4], [27, -12, -6]];
const REP4_ANIM_OCT_SK = (() => { const R0 = REP4_OCT_REPOSO_SK, mv = (d) => R0.map((F, k) => d[k] ? [F[0] + d[k][0], F[1] + d[k][1], F[2]] : F);
  /* sella8: los cuatro de arriba caen por turno en el mostrador (x = 13, 20, 27, 34 px desde su pie; uno cada dos cuadros: en los cuadros 0, 2, 4 y 6) y los cuatro de abajo taconean: rep4OctaviaCuadroSK */
  const DU = [[-16, 0, -5], [-4, 0, -3], [22, -27, 5, 0], [21, -41, 5, 0], [-10, 0, -5], [5, 0, 4], [21, -18, -5, 0], [20, -33, -5, 0]];
  return {
    reposo: repN8(8, i => ({ dy: [0, 0, 1, 1, 0, 0, 1, 1][i], expr0: i === 6 ? 'parpadeo' : undefined, B: mv({ 0: [0, [0, -1, -1, 0, 0, 1, 1, 0][i]], 3: [0, [0, 1, 1, 0, 0, -1, -1, 0][i]], 4: [[0, 0, -1, -1, 0, 0, 1, 1][i], 0], 7: [[0, 0, 1, 1, 0, 0, -1, -1][i], 0] }) })),
    hablar: repN8(6, i => ({ dy: i % 2, boca: i % 2 === 0 ? 1 : 0, B: mv({ 7: [[0, 2, 3, 2, 0, -1][i], [0, -4, -7, -4, 0, 1][i]], 3: [0, [0, 1, 2, 1, 0, 0][i]], 4: [[0, -1, -2, -1, 0, 0][i], [0, 2, 3, 2, 0, 0][i]] }) })),
    andar: repN8(8, i => ({ dy: i % 2, B: mv({ 5: [[4, 2, 0, -2, -4, -2, 0, 2][i], i >= 5 ? -3 : 0], 6: [[-4, -2, 0, 2, 4, 2, 0, -2][i], i >= 1 && i <= 3 ? -3 : 0], 1: [[-3, -1, 1, 3, 1, -1, -3, -3][i], i === 3 || i === 4 ? -2 : 0], 2: [[3, 1, -1, -3, -1, 1, 3, 3][i], i === 7 || i === 0 ? -2 : 0] }) })),
    sella8: repN8(8, i => ({ sella: i })),
    /* dormida: abrazada al eje de la palanca (x = 15); `ojo`: abre uno y mira (o.mira: 0 el acta, 1 el sello, 2 los márgenes) */
    duerme: repN8(8, i => ({ pose: 'duerme', B: DU, dy: [0, 0, 1, 1, 1, 1, 0, 0][i], zeta: i / 8 })),
    ojo: repN8(6, i => ({ pose: 'duerme', B: DU, expr0: 'unojo', ojoI: i })) }; })();
function rep4OctaviaCuadroSK(o = {}) { const q = { ...o };
  if (q.sella !== undefined) { const mesa = q.mesa ?? 18, alt = [0, 2, 9, 16, 21, 21, 15, 7], ord = [6, 2, 7, 3], R0 = REP4_OCT_REPOSO_SK, G = [], Bq = R0.map(F => [...F]), i = q.sella;
    ord.forEach((k, j) => { const p = (((i - 2 * j) % 8) + 8) % 8, h = alt[p], x = 13 + j * 7; Bq[k] = [x + h * .3, -mesa - h, 4 + h * .2]; if (p === 0) G.push(k); });
    Bq[4] = [R0[4][0], R0[4][1] + (i % 4 < 2 ? 0 : -3), R0[4][2]]; Bq[0] = [R0[0][0], R0[0][1] + (i % 4 < 2 ? -3 : 0), R0[0][2]];
    q.B = Bq; q.golpes = G; q.dy = i % 2 ? 1 : 0; q.expr0 = 'seria'; q.pup = q.pup || [.7, .8]; }
  if (q.ojoI !== undefined && !q.pup) { const m = q.mira | 0, i = q.ojoI; q.pup = m === 1 ? [.3, -1] : m === 2 ? [[-1, .4], [-.4, .4], [.3, .4], [1, .4], [.3, .4], [-.4, .4]][i] : [.9, .7]; }
  return rep4OctaviaSK(q); }
/* =====================================================================
   EL BURBUJERO · un caballito de mar con gorra de quiosquero (verde botella, con chapa de latón), naranja coral, la tripa a anillos y la cola
   enroscada, sobre la que se apoya. ~46 px a la gorra (120 cm: le llega a SKI por los ojos). El quiosco es del decorado.
   Opciones de cuadro: dy, inc (se inclina), aleta (fase), bN, bF (las manos, desde el pecho), expr ('neutro' | 'serio' | 'pasmo' | 'parpadeo'), pup,
   boca, mira (0 el frasco · 1 el mar · 2 SKI), lleva ('burbuja': la sostiene entre las dos manos; su centro en R.burbuja, radio 10 px), pop (estrellitas).
   ===================================================================== */
const REP4_PAL_BURBUJERO_SK = { ...REP4_PAL_UTIL_SK,
  L: [255, 232, 170], A: [252, 176, 92], a: [232, 124, 62], b: [182, 78, 52], c: [112, 44, 48],            /* la piel: coral naranja */
  Y: [255, 246, 206], y: [246, 214, 150], x: [208, 160, 100],                                               /* la tripa */
  F: [255, 236, 170], f: [250, 196, 110], h: [206, 136, 70],                                                /* la aletita */
  G: [120, 214, 170], g: [44, 146, 116], j: [22, 92, 84], J: [14, 58, 62],                                 /* la gorra */
  Z: [255, 252, 240], z: [214, 204, 190], k: [24, 20, 28], q: [182, 78, 52], N: [92, 36, 44], W: [255, 255, 255] };
function rep4BurbujeroSK(o = {}) {
  const C = repCuadroSK(76, 76, 30, 70), PIEL = 'LAabc', dy = o.dy || 0, inc = o.inc || 0, al = o.aleta || 0, ex = o.expr || o.expr0 || 'neutro', m = o.mira;
  const T = p => { const x = p[0], y = p[1]; const k = Math.max(0, -y - 10) / 30; return [x + inc * k * k * 14, y + dy]; };
  const hd = T([3, -40]), cab = m === 1 ? -.5 : m === 0 ? .35 : (o.cab || 0), uh = rep4USK(cab), pe = T([3, -29]);
  const bN = o.bN || [7, 4], bF = o.bF || [5, 3];
  const brazo = (m2, lejos) => C.capa(g => { const S = [pe[0] + (lejos ? 3 : 1), pe[1]], Hn = [S[0] + m2[0], S[1] + m2[1]]; repTuboSK(g, [S, repEntreSK(S, Hn, .5), Hn], [1.5, 1.2, 1.1], lejos ? 'aabcc' : PIEL); repElSK(g, Hn[0], Hn[1], 1.8, 1.6, lejos ? 'aabcc' : PIEL); });
  /* la burbuja, por detrás del brazo de cerca y por delante del de lejos */
  const HN = [pe[0] + 1 + bN[0], pe[1] + bN[1]], HF = [pe[0] + 3 + bF[0], pe[1] + bF[1]];
  brazo(bF, true);
  /* la aletita dorsal */
  C.capa(g => { const a = T([-5, -27]), w = Math.sin(al * REP4_TAU_SK) * 1.5; repPolSK(g, [[a[0] + 2, a[1] - 5], [a[0] - 5, a[1] - 6 + w], [a[0] - 7, a[1] + w], [a[0] - 5, a[1] + 5 + w], [a[0] + 2, a[1] + 4]], 'FFfhh', { cur: .5 });
    for (const d of [-3, 0, 3]) repLineaSK(g, a[0], a[1] + d * .6, a[0] - 5, a[1] + d * 1.5 + w, 'h', 'Ff'); });
  /* la cola enroscada y el cuerpo en S */
  C.capa(g => { const P = [], Rr = []; for (let k = 0; k <= 12; k++) { const a = 4.4 - k / 12 * 5.6, r = 2 + k / 12 * 4.2; P.push([3 + Math.cos(a) * r, -6.5 + Math.sin(a) * r]); Rr.push(1.1 + k / 12 * 1.5); }
    const s0 = P[P.length - 1]; repTuboSK(g, [...P, T([-3, -13]), T([-2, -18])], [...Rr, 3.2, 4.6], PIEL, { l: .2 });
    repTuboSK(g, [T([-2, -17]), T([0, -23]), T([1.5, -30]), T([0, -35]), T([1, -38])], [4.6, 6.6, 5.6, 3.9, 3.6], PIEL, { l: .25 });
    /* la tripa clara, a anillos */
    for (let y = -34; y <= -12; y++) { const v = (y + 23) / 11, w = 4.2 * Math.sqrt(Math.max(0, 1 - v * v * .8)), q0 = T([2.6, y]); for (let x = 0; x <= w; x++) repSobreSK(g, q0[0] + x, q0[1], (-y) % 3 === 0 ? 'x' : x < 1 ? 'y' : 'Y', 'LAab'); }
    for (let k = 2; k < 11; k += 2) repSobreSK(g, P[k][0], P[k][1], 'b', 'LAa');
    /* las crestas del lomo */
    for (let y = -34; y <= -14; y += 4) { const q = T([-5.4 - (y > -30 && y < -18 ? 1.6 : 0), y]); repPonSK(g, q[0], q[1], 'a'); repPonSK(g, q[0] - 1, q[1], 'b'); } });
  /* la cabeza y el hocico de trompetilla */
  C.capa(g => { const s1 = rep4EnSK(hd, uh, 12), s0 = rep4EnSK(hd, uh, 3);
    repTuboSK(g, [s0, repEntreSK(s0, s1, .8), s1], [2.4, 1.6, 2], PIEL, { l: .2 }); repElSK(g, hd[0], hd[1], 5.8, 5.2, PIEL, { l: .25, rot: cab * .5 });
    const bo = rep4EnSK(hd, uh, 12.6); if (o.boca) { repPonSK(g, bo[0], bo[1], 'N'); repPonSK(g, bo[0], bo[1] + 1, 'N'); } else repPonSK(g, bo[0], bo[1], 'c');
    for (const [s, n] of [[-3, 3.5], [-1, 4.4], [-4.6, 1.5]]) { const q = rep4EnSK(hd, uh, s, n); repSobreSK(g, q[0], q[1], 'L', 'Aa'); } C.out.boca = bo; });
  /* el ojo */
  const MI = { neutro: [[.5, 0], 1], serio: [[.7, 0], 2], pasmo: [[.3, 0], 0], parpadeo: [[0, 0], 9] }[ex] || [[.5, 0], 1];
  C.capa(g => { const e = rep4EnSK(hd, uh, 1, -.8); rep4OjoSK(g, e[0], e[1], o.pup || (m === 0 ? [1, 1] : m === 1 ? [.2, -1] : m === 2 ? [1, 0] : MI[0]), o.lid ?? (m === 2 ? 2 : m !== undefined ? 0 : MI[1]), { w: 5, q: 'q' }); C.out.ojo = e; }, null, null);
  /* la gorra: copa blanda, visera al frente y chapa */
  C.capa(g => { const u = uh, c = rep4EnSK(hd, u, -1, -4.6); repElSK(g, c[0], c[1] - .5, 6.4, 3.4, 'GGgjJ', { rot: cab * .5 - .1, l: .2 });
    const v0 = rep4EnSK(hd, u, 3, -4), v1 = rep4EnSK(hd, u, 9.5, -2.4); repTuboSK(g, [v0, v1], [1.3, .9], 'gjjJJ'); const ch = rep4EnSK(hd, u, 2.5, -6); repPonSK(g, ch[0], ch[1], '8'); repPonSK(g, ch[0] + 1, ch[1], '9'); repPonSK(g, ch[0], ch[1] + 1, '9'); repPonSK(g, ch[0] + 1, ch[1] + 1, '0');
    const b = rep4EnSK(hd, u, -3, -8); repPonSK(g, b[0], b[1], 'j'); repPonSK(g, b[0] + 1, b[1], 'G'); });
  if (o.lleva === 'burbuja') C.capa(g => { const c = [(HN[0] + HF[0]) / 2 + 1, Math.min(HN[1], HF[1]) - 9], r = 10; for (let a = 0; a < REP4_TAU_SK; a += .08) { const x = c[0] + Math.cos(a) * r, y = c[1] + Math.sin(a) * r; repPonSK(g, x, y, Math.sin(a) < -.3 ? '+' : Math.cos(a) > .5 ? '>' : '<'); }
    for (const [dx, dy2, ch] of [[-5, -5, '+'], [-4, -6, '+'], [-6, -4, '+'], [-3, -6, '<'], [5, 5, '>'], [6, 3, '>'], [4, 6, '$']]) repPonSK(g, c[0] + dx, c[1] + dy2, ch); C.out.burbuja = c; }, null, null);
  brazo(bN, false);
  if (o.pop) C.capa(g => { const p = [HN[0] + 6, HN[1] - 4]; for (const [dx, dy2, ch] of [[0, -8, '+'], [6, -6, '+'], [8, 0, '+'], [6, 6, '<'], [0, 8, '<'], [-6, -6, '+'], [3, -11, '<'], [11, -3, '<'], [10, 4, '+']]) repPonSK(g, p[0] + dx * (o.pop > 1 ? 1.4 : 1), p[1] + dy2 * (o.pop > 1 ? 1.4 : 1), ch); }, null, null);
  C.out.mano = HN; C.out.manoF = HF; C.out.cabeza3 = [hd[0], hd[1] - 6];
  return C.out; }
const REP4_ANIM_BUR_SK = {
  reposo: repN8(8, i => ({ aleta: i / 4, dy: [0, 0, -1, -1, 0, 0, -1, -1][i], expr0: i === 3 ? 'parpadeo' : undefined })),
  hablar: repN8(6, i => ({ aleta: i / 3, boca: i % 2 === 0 ? 1 : 0, dy: i % 2 ? -1 : 0, bN: [[7, 4], [9, 0], [10, -3], [9, 0], [7, 4], [7, 4]][i], cab: [0, -.1, -.15, -.1, 0, 0][i] })),
  andar: repN8(6, i => ({ aleta: i / 3, dy: [0, -2, -3, -2, 0, 0][i], inc: [.1, .2, .2, .1, 0, 0][i] })),
  /* encaja (una): enseña la burbuja en alto, la baja de golpe hacia delante y ¡POP! (cuadro 4: ya no la lleva; la pone la escena en la cabeza de SKI) */
  encaja: [{ lleva: 'burbuja', bN: [8, -4], bF: [12, -4] }, { lleva: 'burbuja', bN: [6, -12], bF: [10, -12], dy: -1, inc: -.1, cab: -.2 }, { lleva: 'burbuja', bN: [5, -15], bF: [9, -15], dy: -2, inc: -.15, cab: -.3 },
    { lleva: 'burbuja', bN: [13, -8], bF: [17, -8], inc: .3, cab: .1 }, { bN: [15, -1], bF: [19, -1], inc: .45, cab: .2, pop: 2, expr0: 'parpadeo' }, { bN: [14, 0], bF: [18, 0], inc: .35, cab: .1, pop: 1 }, { bN: [9, 3], bF: [7, 2], inc: .1 }, { bN: [7, 4] }],
  /* mira (bucle quieto): o.mira 0 el frasco · 1 el mar de alrededor · 2 a SKI, sin parpadear */
  mira: repN8(4, i => ({ aleta: i / 2, mira: 0, dy: i === 2 ? -1 : 0 })) };
/* =====================================================================
   LOS PECES DE LA COLA Y LOS FUNCIONARIOS DE VENTANILLA · un solo dibujante con semilla (rep4PezSK): peces de pie sobre la cola, con cuello duro,
   corbata y cartera; cuatro hechuras (0 besugo · 1 merluza, alto y estrecho · 2 pez luna, redondo · 3 gobio, chico), ocho colores, tres
   dibujos de piel, gafas, bombín, pajarita. Miden de 27 a 42 px (70–110 cm: todos por debajo de SKI, que mide 50). Baratos: 61 × 60 px, se
   pintan sin luz propia. Fichas: pez1 … pez8 (la cola), mirón1 y mirón2 (`miron1`, `miron2`), funcionario, funcionario2, funcionario3.
   Opciones de cuadro: dy, inc, est (se estira: + alto), aleta, bN (la mano de cerca, desde el hombro), bF, expr ('neutro' | 'aburrido' | 'arriba' |
   'cerrado' | 'susto' | 'ilusion' | 'reloj'), pup, boca, sopla (burbujas del suspiro: 1…3), sentado, esp (espejo: mira al otro lado), estrecho
   (de canto, a mitad de giro), lleva ('cartera' | 'numero' | 'sello' | 'impreso' | nada), n (su número: dos cifras en la aleta dorsal; o.n lo
   cambia), alga (telarañas de alga: 1), golpe.
   ===================================================================== */
const REP4_PEZ_BASES_SK = [[70, 150, 200], [232, 110, 96], [150, 172, 84], [156, 122, 214], [240, 196, 84], [160, 176, 196], [64, 190, 180], [244, 150, 170], [214, 140, 80], [110, 130, 210]];
const REP4_PEZ_CORB_SK = [[214, 54, 66], [40, 60, 130], [236, 190, 60], [40, 130, 100], [150, 60, 150], [30, 30, 44]];
function rep4PalPezSK(s) { const B = REP4_PEZ_BASES_SK[s % REP4_PEZ_BASES_SK.length], mx = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k)), W = [255, 255, 255], N = [20, 16, 40], CR = [255, 246, 220];
  const T = REP4_PEZ_CORB_SK[(s * 5 + 1) % REP4_PEZ_CORB_SK.length], M = [[150, 96, 56], [60, 56, 70], [150, 50, 50], [80, 110, 90]][(s * 3) % 4], F = mx(B, [255, 220, 120], .35);
  return { ...REP4_PAL_UTIL_SK, L: mx(B, W, .6), A: mx(B, W, .22), a: B, b: mx(B, N, .32), c: mx(B, N, .58), Y: mx(B, CR, .85), y: mx(B, CR, .6), F: mx(F, W, .4), f: F, h: mx(F, N, .35), H: mx(F, N, .6), p: mx(B, N, .22), P: mx(B, W, .45),
    T, t: mx(T, N, .4), C: [255, 255, 252], e: [206, 212, 228], M: mx(M, W, .25), m: M, n: mx(M, N, .45), Z: [255, 252, 240], z: [208, 200, 190], k: [24, 20, 28], R: mx(B, [240, 120, 120], .6), r: mx(B, [150, 50, 70], .6),
    S: [70, 66, 84], s: [38, 36, 52], D: [92, 98, 140], d: [50, 54, 88], N: [92, 36, 44], q: mx(B, N, .32) }; }
const REP4_PEZ_TIPOS_SK = [[9, 12], [6.6, 16], [11, 11], [8, 8.5]];
/* la ficha de cada variante: [tipo, dibujo de piel (0 liso · 1 rayas · 2 pintas), gafas, bombín, pajarita, número] */
const REP4_PEZ_VAR_SK = { pez1: [0, 0, 0, 0, 0, '97'], pez2: [1, 1, 1, 0, 0, '98'], pez3: [2, 2, 0, 1, 0, '99'], pez4: [3, 0, 0, 0, 1, '00'], pez5: [1, 2, 0, 1, 0, '01'], pez6: [0, 1, 1, 0, 1, '02'], pez7: [2, 0, 1, 0, 0, '03'], pez8: [3, 2, 0, 1, 0, '04'],
  miron1: [3, 1, 0, 0, 1, '11'], miron2: [0, 2, 1, 0, 0, '12'], funcionario: [0, 0, 1, 0, 0, ''], funcionario2: [2, 0, 0, 0, 1, ''], funcionario3: [1, 2, 1, 0, 0, ''] };
function rep4PezSK(o = {}) {
  const C = repCuadroSK(61, 60, 30, 54), V = o.v || REP4_PEZ_VAR_SK.pez1, tp = REP4_PEZ_TIPOS_SK[V[0]], est = o.est || 0, rx = tp[0] - est * .5, ry = tp[1] + est, sen = !!o.sentado, dy = o.dy || 0, inc = o.inc || 0;
  const cy = (sen ? -(ry - 2) : -(ry + 6)) + dy, PIEL = 'LAabc', ALE = 'FFfhH', al = o.aleta || 0, w1 = Math.round(Math.sin(al * REP4_TAU_SK)), ofi = !!o.oficina;
  const S = (u, v) => [u * rx + inc * (-(v * ry + cy)) * .25, cy + v * ry], ex = o.expr || o.expr0 || 'neutro';
  const hom = S(.15, .3), bN = o.bN || [3, 8], bF = o.bF || [5, 6], HN = [hom[0] + bN[0], hom[1] + bN[1]];
  /* 1 · la aleta de lejos */
  C.capa(g => { const h2 = S(.5, .32), H2 = [h2[0] + bF[0], h2[1] + bF[1]]; repTuboSK(g, [h2, H2], [1.6, 1.3], 'ffhHH'); });
  /* 2 · la cola: de pie sobre ella (o tendida hacia delante, sentado) */
  C.capa(g => { const b = S(0, .92); if (sen) { repPolSK(g, [[b[0] - 1, -3], [b[0] + 5, -5], [b[0] + rx + 4, -6 + w1], [b[0] + rx + 7, -1], [b[0] + rx + 5, 3 + w1], [b[0] + 4, 0]], ALE, { cur: .5 }); for (const d of [-3, 0, 2]) repLineaSK(g, b[0] + 5, -2, b[0] + rx + 5, -2 + d, 'h', 'Ff'); }
    else { repPolSK(g, [[b[0] - 7, 0], [b[0] - 5, -3], [b[0] - 2, b[1] - 1], [b[0] + 2, b[1] - 1], [b[0] + 5, -3], [b[0] + 7, 0], [b[0] + 3, -1], [b[0], 0], [b[0] - 3, -1]], ALE, { cur: .5, l: .1 }); for (const x of [-5, -2, 1, 4]) repLineaSK(g, b[0] + x * .3, b[1], b[0] + x, 0, 'h', 'Ff'); } });
  /* 3 · la dorsal (a la espalda), con su número en un papelito */
  C.capa(g => { const a = S(-.72, -.55), m2 = S(-1, 0), e = S(-.8, .5), w = w1; repPolSK(g, [a, [m2[0] - 5, m2[1] - 5 + w], [m2[0] - 6, m2[1] + 2 + w], e], ALE, { cur: .5 }); for (const d of [-4, -1, 2]) repLineaSK(g, m2[0] + 1, m2[1] + d * .5, m2[0] - 5, m2[1] + d + w, 'h', 'Ff'); });
  const num = o.n ?? V[5]; if (num) C.capa(g => { const m2 = S(-1, 0), X = Math.round(m2[0] - 10), Y = Math.round(m2[1] - 4 + w1); for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) repPonSK(g, X + i, Y + j, j === 6 || i === 8 ? '{' : '|'); rep4MiniSK(g, String(num).slice(-2), X + 1, Y + 1, '('); });
  /* 4 · el cuerpo, con la tripa clara y su dibujo */
  C.capa(g => { const c = S(0, 0); repElSK(g, c[0], cy, rx, ry, PIEL, { l: .3, rot: inc * .3 });
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) { const u = x / rx, v = y / ry; if (u * u + v * v > 1) continue; const q = S(u, v);
      if (V[1] === 1 && u < .25 && Math.abs(((y + 40) % 6) - 1) < 1 && v < .6) repSobreSK(g, q[0], q[1], 'p', 'LAab');
      if (u > .3 - v * .35 && v > -.2) repSobreSK(g, q[0], q[1], u * u + v * v > .8 ? 'y' : 'Y', 'LAabcp'); }
    if (V[1] === 2) for (let k = 0; k < 9; k++) { const u = -.8 + repHashSK(k * 7 + V[0]) * .9, v = -.8 + repHashSK(k * 11 + 3) * 1.4; if (u * u + v * v > .75) continue; const q = S(u, v); repSobreSK(g, q[0], q[1], 'P', 'Aab'); repSobreSK(g, q[0] + 1, q[1], 'P', 'Aab'); repSobreSK(g, q[0], q[1] + 1, 'p', 'Aab'); }
    /* el opérculo */ for (let an = -.9; an < 1; an += .14) { const q = S(-.05 + Math.cos(an) * .42, -.28 + Math.sin(an) * .36); repSobreSK(g, q[0], q[1], 'b', 'LAa'); } });
  /* 5 · el cuello duro y la corbata (o la pajarita) */
  C.capa(g => { const a = S(.42, .12), X = Math.round(a[0]), Y = Math.round(a[1]); repFilasSK(g, X - 4, Y - 1, ['CCCC.CCC', '.CCe.eC.']);
    if (V[4]) repFilasSK(g, X - 2, Y + 1, ['T...T', 'TTtTT', 'T...t']); else repFilasSK(g, X - 1 + (o.corbataVuela ? 1 : 0), Y + 1, ['TT.', 'TTt', '.Tt', '.TT', '.Tt', '.t.'].slice(0, V[0] === 3 ? 4 : 6)); });
  /* 6 · la cara: un ojo grande, los labios de pez */
  const MI = { neutro: [[.5, 0], 1], aburrido: [[.6, .3], 2], arriba: [[.3, -1], 0], cerrado: [[0, 0], 9], susto: [[.2, 0], 0], ilusion: [[.6, -.3], 0], reloj: [[.9, 1], 1] }[ex] || [[.5, 0], 1];
  C.capa(g => { const e = S(.42, -.42), X = Math.round(e[0]), Y = Math.round(e[1]); repElSK(g, X, Y + .5, 4.4, 3.8, 'AAabc', { l: .1 }); rep4OjoSK(g, X, Y, o.pup || MI[0], o.lid ?? MI[1], { w: 6, q: 'q', pw: ex === 'ilusion' ? 3 : 2 });
    if (ex === 'ilusion') { repPonSK(g, X - 1, Y - 1, '+'); repPonSK(g, X + 2, Y + 1, '+'); }
    if (V[2]) { for (let x = -4; x <= 4; x++) { repPonSK(g, X + x, Y - 3, 'k'); repPonSK(g, X + x, Y + 3, 'k'); } for (let y = -3; y <= 3; y++) { repPonSK(g, X - 4, y + Y, 'k'); repPonSK(g, X + 4, y + Y, 'k'); } repPonSK(g, X - 5, Y - 1, 'k'); repPonSK(g, X - 6, Y - 1, 'k'); repPonSK(g, X - 2, Y - 2, '+'); }
    const b = S(.96, -.08), BX = Math.round(b[0]), BY = Math.round(b[1]);
    if (o.sopla) repFilasSK(g, BX - 1, BY - 1, ['.RR', 'RNr', '.rr']); else if (o.boca || ex === 'susto' || ex === 'ilusion') repFilasSK(g, BX - 1, BY - 2, ['.RR', 'RNR', 'RNr', '.rr']); else repFilasSK(g, BX - 1, BY - 1, ['RRR', 'kkr', 'rrr']); C.out.boca = [BX + 2, BY]; C.out.ojo = [X, Y]; }, null, null);
  /* el bombín (o la visera de la ventanilla) */
  if (V[3] && !ofi) C.capa(g => { const t = S(.05, -1), X = Math.round(t[0]), Y = Math.round(t[1]); repFilasSK(g, X - 4, Y - 4, ['..SSSS...', '.SSSSss..', '.SSSsss..', 'sssssssss']); repFilasSK(g, X - 3, Y - 1, ['))))))%']); });
  if (ofi) C.capa(g => { const t = S(.3, -.86), X = Math.round(t[0]), Y = Math.round(t[1]); repFilasSK(g, X - 5, Y - 2, ['.&&&^^^^...', '&&^^^^^^~~.', '.~~~~~~~~~~']); });
  /* las telarañas de alga: lleva tanto esperando que le han crecido */
  if (o.alga) C.capa(g => { for (const [u, v, L, s] of [[-.5, -.95, 13, 0], [.1, -1, 9, 2], [.7, -.7, 7, 4], [-.95, -.3, 15, 1], [-.2, -1.02, 6, 3]]) { const q = S(u, v); for (let k = 0; k < L; k++) { const x = q[0] + Math.round(Math.sin((k + s * 3) * .7) * 1.2), y = q[1] + k; repPonSK(g, x, y, k % 3 === 0 ? '&' : k % 3 === 1 ? '^' : '~'); if (k % 4 === 2) repPonSK(g, x + (s & 1 ? 1 : -1), y, '^'); } }
    const a = S(-.5, -.95), b = S(.7, -.7); for (let k = 0; k <= 10; k++) { const q = repEntreSK(a, b, k / 10); repPonSK(g, q[0], q[1] - 3 + Math.round(Math.sin(k / 10 * Math.PI) * 3), k & 1 ? '^' : '~'); } }, null, null);
  /* 7 · la aleta de cerca y lo que lleva */
  const lleva = o.lleva;
  if (lleva === 'cartera') C.capa(g => { const X = Math.round(HN[0]), Y = Math.round(HN[1]); repFilasSK(g, X - 5, Y + 1, ['...nnnn...', '..n....n..', 'MMMMMMMMMm', 'Mmmmmmmmmn', 'Mmmm98mmmn', 'Mmmmmmmmmn', 'mnnnnnnnnn']); });
  else if (lleva === 'numero') C.capa(g => { rep4HojaDibSK(g, Math.round(HN[0]) - 2, Math.round(HN[1]) - 7, 'numero'); });
  else if (lleva === 'impreso') C.capa(g => { rep4HojaDibSK(g, Math.round(HN[0]), Math.round(HN[1]) - 12, 'impreso', { sello: o.hojaSello }); });
  else if (lleva === 'sello') C.capa(g => { rep4SelloDibSK(g, HN[0], HN[1] + 6); C.out.sello = [HN[0], HN[1] + 6]; });
  C.capa(g => { const cod = repEntreSK(hom, HN, .55); repTuboSK(g, [hom, cod], [1.9, 1.8], ofi ? 'DDddd' : 'FFfhH'); repTuboSK(g, [cod, HN], [1.7, 1.5], 'FFfhH'); repElSK(g, HN[0], HN[1], 2, 1.8, 'FFfhH'); });
  if (o.sopla) C.capa(g => { const b = C.out.boca, n = o.sopla; for (let k = 0; k < 1 + n; k++) { const X = Math.round(b[0] + 2 + k * 3 + repHashSK(k + n * 5) * 2), Y = Math.round(b[1] - 2 - k * 3 - n); if (k % 2 === 0) repFilasSK(g, X - 1, Y - 1, ['.<.', '<+>', '.>.']); else repPonSK(g, X, Y, '<'); } }, null, null);
  if (o.golpe) C.capa(g => { const p = [HN[0], HN[1] + 7]; for (const [dx, dy2] of [[-6, 0], [6, 0], [-5, -3], [5, -3]]) repPonSK(g, p[0] + dx, p[1] + dy2, '+'); }, null, null);
  C.out.mano = HN; C.out.cabeza3 = S(0, -1);
  return C.out; }
/* el espejo y el canto: para girarse sin más dibujos */
function rep4PezCuadroSK(v, o = {}) { const g = rep4PezSK({ ...o, v }), ox = 30;
  if (o.estrecho) for (const r of g) { const c = r.slice(); for (let x = 0; x < r.length; x++) { const sx = Math.round(ox + (x - ox) / .45); r[x] = c[sx] ?? '.'; } }
  if (o.esp) { for (const r of g) { const c = r.slice(); for (let x = 0; x < r.length; x++) r[x] = c[2 * ox - x] ?? '.'; } for (const k of ['boca', 'ojo', 'mano', 'cabeza3', 'sello']) if (g[k]) g[k] = [-g[k][0], g[k][1]]; }
  return g; }
const REP4_ANIM_PEZ_SK = {
  reposo: repN8(8, i => ({ lleva: 'cartera', aleta: i / 8, dy: [0, 0, -1, -1, 0, 0, -1, -1][i], expr0: i === 6 ? 'cerrado' : 'aburrido' })),
  hablar: repN8(6, i => ({ lleva: 'cartera', aleta: i / 6, boca: i % 2 === 0 ? 1 : 0, dy: i % 2 ? -1 : 0 })),
  /* cola: espera; de vez en cuando levanta la aleta y mira el reloj (cuadros 8–11) */
  cola: repN8(14, i => i >= 8 && i <= 11 ? { bN: [[5, 0], [7, -5], [7, -5], [5, 0]][i - 8], expr0: 'reloj', aleta: i / 7, lleva: undefined } : { lleva: 'cartera', aleta: i / 7, dy: i % 4 < 2 ? 0 : -1, expr0: i === 3 ? 'cerrado' : 'aburrido' }),
  /* suspira (una): coge aire (se estira, ojos al cielo) y lo suelta con burbujas, hundiéndose */
  suspira: [{ lleva: 'cartera', est: 0, expr0: 'aburrido' }, { lleva: 'cartera', est: 1, expr0: 'arriba', dy: -1 }, { lleva: 'cartera', est: 2, expr0: 'arriba', dy: -1 }, { lleva: 'cartera', est: 2, expr0: 'arriba', dy: -1 },
    { lleva: 'cartera', est: 0, expr0: 'cerrado', sopla: 1 }, { lleva: 'cartera', est: -1, expr0: 'cerrado', sopla: 2, dy: 1 }, { lleva: 'cartera', est: -2, expr0: 'cerrado', sopla: 3, dy: 1 }, { lleva: 'cartera', est: -1, expr0: 'cerrado', dy: 1 }, { lleva: 'cartera', est: 0, expr0: 'aburrido' }],
  /* gira (una): se vuelve a mirar atrás (acaba en espejo) · vuelve (una): al revés */
  gira: [{ lleva: 'cartera' }, { lleva: 'cartera', expr0: 'susto', dy: -1 }, { lleva: 'cartera', estrecho: 1, expr0: 'susto' }, { lleva: 'cartera', esp: 1, expr0: 'susto', dy: -1 }, { lleva: 'cartera', esp: 1, expr0: 'susto' }],
  vuelve: [{ lleva: 'cartera', esp: 1 }, { lleva: 'cartera', estrecho: 1 }, { lleva: 'cartera' }],
  /* aparta (una): un respingo y se echa atrás, la cartera por delante */
  aparta: [{ lleva: 'cartera', expr0: 'susto' }, { lleva: 'cartera', expr0: 'susto', dy: -3, inc: -.5, bN: [6, 4] }, { lleva: 'cartera', expr0: 'susto', dy: -1, inc: -.8, bN: [8, 0] }, { lleva: 'cartera', expr0: 'susto', inc: -.6, bN: [8, -1] }, { lleva: 'cartera', expr0: 'susto', inc: -.5, bN: [7, 0] }],
  andar: repN8(6, i => ({ lleva: 'cartera', aleta: i / 6, dy: [0, -1, -2, -1, 0, 0][i], inc: [.3, .2, 0, -.2, -.1, .1][i] })),
  seva: repN8(6, i => ({ lleva: 'cartera', aleta: i / 6, dy: [0, -1, -2, -1, 0, 0][i], inc: [.5, .4, .3, .2, .3, .4][i] })),
  /* sienta (bucle): en la grada, la cartera en las rodillas · levanta (una): se pone de pie · emocion (bucle): los mirones, que no caben en sí */
  sienta: repN8(8, i => ({ sentado: 1, lleva: 'cartera', bN: [7, 1], aleta: i / 8, dy: i % 4 === 2 ? -1 : 0, expr0: i === 5 ? 'cerrado' : 'neutro' })),
  atiende: repN8(8, i => ({ sentado: 1, lleva: 'cartera', bN: [7, 1], aleta: i / 8, expr0: 'ilusion', pup: [[.2, 0], [.6, 0], [1, 0], [.6, 0], [.2, 0], [-.2, 0], [.2, 0], [.6, 0]][i] })),
  levanta: [{ sentado: 1, lleva: 'cartera', bN: [7, 1] }, { sentado: 1, lleva: 'cartera', bN: [6, 3], dy: -3 }, { lleva: 'cartera', dy: 3 }, { lleva: 'cartera', dy: -1 }, { lleva: 'cartera' }],
  emocion: repN8(6, i => ({ dy: [0, -3, -5, -3, 0, 0][i], bN: [[9, -3], [10, -6], [10, -8], [10, -6], [9, -3], [8, -1]][i], bF: [[8, -6], [9, -9], [9, -11], [9, -9], [8, -6], [7, -4]][i], expr0: 'ilusion', boca: 1, aleta: i / 3, corbataVuela: i % 2 })) };
/* los de la ventanilla: detrás del cristal (el cristal es del decorado), con visera y manguitos */
const REP4_ANIM_FUN_SK = {
  reposo: repN8(8, i => ({ oficina: 1, aleta: i / 8, dy: i % 4 < 2 ? 0 : -1, expr0: i === 6 ? 'cerrado' : 'aburrido' })),
  hablar: repN8(6, i => ({ oficina: 1, aleta: i / 6, boca: i % 2 === 0 ? 1 : 0, expr0: 'aburrido', bN: [[3, 8], [6, 2], [7, 0], [6, 2], [3, 8], [3, 8]][i] })),
  /* niega: «le falta la póliza» · senala (una): la ventanilla de al lado · sella (una): ¡pam! en el cuadro 2 · impreso: enseña el B-12 */
  niega: repN8(6, i => ({ oficina: 1, expr0: 'aburrido', pup: [[.9, 0], [.2, 0], [-.6, 0], [-.6, 0], [.2, 0], [.9, 0]][i], inc: [.1, 0, -.1, -.1, 0, .1][i] })),
  senala: [{ oficina: 1, bN: [5, 4] }, { oficina: 1, bN: [9, -4], expr0: 'aburrido' }, { oficina: 1, bN: [12, -8], expr0: 'aburrido', inc: .15 }, { oficina: 1, bN: [12, -9], expr0: 'aburrido', inc: .15 }],
  sella: [{ oficina: 1, lleva: 'sello', bN: [7, -6] }, { oficina: 1, lleva: 'sello', bN: [8, -10], dy: -1 }, { oficina: 1, lleva: 'sello', bN: [8, 3], dy: 1, golpe: 1, expr0: 'cerrado' }, { oficina: 1, lleva: 'sello', bN: [8, 2] }, { oficina: 1, lleva: 'sello', bN: [7, -3] }],
  impreso: repN8(4, i => ({ oficina: 1, lleva: 'impreso', bN: [9, -2 - (i & 1)], expr0: 'aburrido' })) };
/* =====================================================================
   LA UTILERÍA SUELTA (sprites de rejilla, sin dueño): rep4UtilSK(put_, t, que, x, y, z, o) la pone en el mundo con el pie abajo, en el centro.
   que: 'impreso' | 'tasacion' | 'acta' | 'fedevida' | 'poliza' | 'numero' | 'etiqueta' (los papeles de rep4HojaDibSK: o.ancho −1…1, o.copias 1…3,
   o.sello 'denegado' | 'aprobado', o.n) · 'timbres' (la moneda: una tira de cuatro sellos de colores; o.n cuántos, 1…6) · 'martillo' (o.ang) ·
   'taza' (o.fase: las burbujitas) · 'sello' (el de caucho, de pie) · 'reloj' (de bolsillo, con cadena) · 'marcador' (o.turno: '17').
   o.k agranda (2 = el doble), como en monstruoSK.
   ===================================================================== */
function rep4UtilDibSK(o = {}) { const que = o.que || 'impreso';
  if (REP4_HOJA_MED_SK[que]) { const [w, h] = REP4_HOJA_MED_SK[que], n = Math.max(1, Math.min(3, o.copias || 1)), C = repCuadroSK(w + 10, h + 10, (w + 10) >> 1, h + 7);
    C.capa(g => { const a = Math.abs(o.ancho ?? 1), W = Math.max(1, Math.round(w * a)); rep4HojaDibSK(g, -Math.round(W / 2) - (n - 1), -h, que, { ancho: o.ancho ?? 1, copias: n, sello: o.sello, n: o.n }); }); return C.out; }
  if (que === 'timbres') { const n = Math.max(1, Math.min(6, o.n || 4)), C = repCuadroSK(n * 6 + 6, 14, (n * 6 + 6) >> 1, 11);
    C.capa(g => { for (let k = 0; k < n; k++) { const x = -n * 3 + k * 6, c = '1234'[k % 4]; repFilasSK(g, x, -8, ['||||||', '|' + c + c + c + c + '|', '|' + c + '||' + c + '|', '|' + c + '||' + c + '|', '|' + c + c + c + c + '|', '|' + c + '((' + c + '|', '|' + c + c + c + c + '{', '|{|{|{']); } }); return C.out; }
  if (que === 'martillo') { const C = repCuadroSK(34, 34, 17, 30); C.capa(g => { rep4MartilloDibSK(g, [0, -3 - (o.alto || 0)], o.ang ?? -.35); }); return C.out; }
  if (que === 'taza') { const C = repCuadroSK(16, 24, 8, 21), f = o.fase || 0; C.capa(g => { repFilasSK(g, -4, -7, ['.""""".', '.";;;"".', '.""""":"', '.""""".:', '..""":":', '..""":..', ':"""""":']); });
    C.capa(g => { for (const [dx, k] of [[-1, 0], [1, .5]]) { const u = (f + k) % 1, y = -9 - u * 9; if (u < .9) repPonSK(g, dx + Math.round(Math.sin(u * 7 + k * 9)), y, u < .5 ? '<' : '+'); } }, null, null); return C.out; }
  if (que === 'sello') { const C = repCuadroSK(14, 16, 7, 13); C.capa(g => { rep4SelloDibSK(g, 0, 0, { tinta: o.tinta }); }); return C.out; }
  if (que === 'reloj') { const C = repCuadroSK(20, 22, 6, 18); C.capa(g => { for (let k = 0; k < 9; k++) repPonSK(g, 3 + k, -9 + Math.round(Math.sin(k / 8 * Math.PI) * 4) + k, k & 1 ? '9' : '0');
    repFilasSK(g, -3, -8, ['..090..', '.89990.', '89"""90', '9""("90', '9"(("90', '09"""0#', '.09990.', '..0#0..']); }); return C.out; }
  /* el marcador del turno: caja oscura, cifras de ámbar */
  const C = repCuadroSK(30, 22, 15, 19), tu = String(o.turno ?? '17').slice(-2).padStart(2, ' ');
  C.capa(g => { for (let j = -16; j <= 0; j++) for (let i = -12; i <= 12; i++) repPonSK(g, i, j, j === -16 || i === -12 ? '=' : j === 0 || i === 12 ? '@' : '?'); for (let i = -10; i <= 10; i++) { repPonSK(g, i, -14, '@'); repPonSK(g, i, -2, '='); }
    rep4MiniSK(g, tu, -8, -13, "'", 2); for (let i = -9; i <= 9; i += 2) repPonSK(g, i, -1, '0'); }, null, '@'); return C.out; }
const REP4_UTIL_PIE_SK = { timbres: null, martillo: [17, 30], taza: [8, 21], sello: [7, 13], reloj: [6, 18], marcador: [15, 19] };
function rep4UtilIdSK(que, f = {}) { const id = 'rep4Util_' + que + (que === 'timbres' ? (f.n || 4) : '');
  if (typeof ELENCO !== 'undefined' && !ELENCO[id]) { const M = REP4_HOJA_MED_SK[que], P = M ? [(M[0] + 10) >> 1, M[1] + 7] : que === 'timbres' ? [((f.n || 4) * 6 + 6) >> 1, 11] : REP4_UTIL_PIE_SK[que] || [15, 19];
    ELENCO[id] = { nombre: 'Utilería del capítulo 4', rol: que, pal: REP4_PAL_UTIL_SK, cell: REP_CELL_SK, foot: P[0], suelo: P[1], sombraW: 5, frame(o = {}) { return rep4UtilDibSK({ ...o, que }); } }; } return id; }
function rep4UtilSK(put_, t, que, x, y, z, o = {}) { const f = {};
  if (o.ancho !== undefined) f.ancho = Math.round(repClampSK(o.ancho, -1, 1) * 8) / 8; else if (o.giro !== undefined) f.ancho = Math.round(Math.cos(o.giro * REP4_TAU_SK) * 8) / 8;
  for (const k of ['copias', 'sello', 'n', 'turno', 'tinta', 'alto']) if (o[k] !== undefined) f[k] = o[k]; if (o.ang !== undefined) f.ang = Math.round(o.ang / .1) * .1; if (que === 'taza') f.fase = Math.floor((t * .8 % 1) * 6) / 6;
  return repPintaSK(put_, rep4UtilIdSK(que, f), f, x, z, { ...o, y, pos: false, sombra: o.sombra ?? (y < 5) }, 8); }
/* =====================================================================
   LOS INSERTOS: los papeles de cerca, para leerlos (letra FONT5 de 16_dialogo.js). rep4InsertoSK(que, o) → un lienzo de píxel 1:1, en caché.
   que y medidas (px): 'numero' 104 × 52 (o.n: '8.412') · 'marcador' 70 × 46 (o.turno: '17') · 'impreso' 148 × 160 (el B-12; o.copia 1…3: «COPIA»,
   o.sellos 0…8: los sellos que lleva) · 'poliza' 52 × 62 · 'timbres' 124 × 38 (la moneda) · 'tasacion' 140 × 160 (los ceros no caben en un renglón) ·
   'etiqueta' 168 × 78 (DECOMISADO · LOTE 31 · SUBASTA A LAS DOCE; o.lote) · 'fedevida' 148 × 160 (o.nombre: 'SKI'; o.anterior: de serie, la
   casilla VACÍA) · 'acta' 124 × 150 (o.sello: 'denegado' | 'aprobado', con o.sa 0…1: lo que ha calado la tinta).
   rep4InsertoPintaSK(que, o): en pantalla, centrado en (o.x, o.y) en fracciones del cuadro (de serie .5, .5), a o.esc px de pantalla de 720 por
   px de papel (de serie 3), con o.rot y o.a. rep4InsertoMundoSK(put_, que, x, y, z, o): en el mundo, con el centro en (x, y, z), a o.cm cm por px
   (de serie .5: un impreso de 58 × 75 cm se lee desde lejos; es un cartel, no un folio).
   ===================================================================== */
const REP4_INS_MED_SK = { numero: [104, 52], marcador: [70, 46], impreso: [148, 160], poliza: [52, 62], timbres: [124, 38], tasacion: [140, 160], etiqueta: [168, 78], fedevida: [148, 160], acta: [124, 150] };
const REP4_INS_CACHE_SK = new Map();
function rep4InsertoSK(que, o = {}) { const key = que + JSON.stringify(o); let c = REP4_INS_CACHE_SK.get(key); if (c) return c;
  const [w, h] = REP4_INS_MED_SK[que] || REP4_INS_MED_SK.impreso; c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
  const PAP = '#f6efd8', PAPS = '#dccfae', TIN = '#2a2e54', FLO = '#7e86ae', REN = '#b9c0d6', AZ = '#3f68e0', AZO = '#243ea4', ROJ = '#cc3438', ROJO = '#8c1c2e';
  const R = (x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); }, tx = (s, x, y, p = 1, col = TIN) => pxText(g, s, x, y - 2 * p, p, col), an = (s, p = 1) => s.length * 6 * p - p;
  const cen = (s, y, p = 1, col = TIN, x0 = 0, x1 = w) => tx(s, Math.round((x0 + x1 - an(s, p)) / 2), y, p, col);
  const caja = (x, y, ww, hh, col = TIN) => { R(x, y, ww, 1, col); R(x, y + hh - 1, ww, 1, col); R(x, y, 1, hh, col); R(x + ww - 1, y, 1, hh, col); };
  const papel = (x = 0, y = 0, ww = w, hh = h) => { R(x, y, ww, hh, PAPS); R(x, y, ww - 1, hh - 1, PAP); for (let k = 0; k < ww * hh / 90; k++) R(x + Math.floor(hsh(k, 71) * (ww - 2)), y + Math.floor(hsh(k, 72) * (hh - 2)), 1 + Math.floor(hsh(k, 73) * 2), 1, hsh(k, 74) < .5 ? '#ece2c6' : '#fffaea'); };
  /* un sello redondo de tinta (azul), con su corona de puntos y un texto en medio */
  const redondo = (cx, cy, r, s, col = AZ, colO = AZO) => { for (let a = 0; a < 6.283; a += .5 / r) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r); if (hsh(x, y) > .12) R(x, y, 1, 1, col); const x2 = Math.round(cx + Math.cos(a) * (r - 2)), y2 = Math.round(cy + Math.sin(a) * (r - 2)); if (hsh(x2 + 9, y2) > .3) R(x2, y2, 1, 1, colO); }
    if (s) tx(s, Math.round(cx - an(s) / 2), cy - 3, 1, col); };
  /* el sellazo del Sello Mayor: un marco doble ladeado, con su palabra */
  const sellazo = (s, cx, cy, col, colO, a = 1) => { g.save(); g.globalAlpha = a; g.translate(cx, cy); g.rotate(-.21); const p = 2, ww = an(s, p) + 14, hh = 28; for (const [d, cc] of [[0, col], [3, colO]]) { g.fillStyle = cc; g.fillRect(-ww / 2 + d, -hh / 2 + d, ww - 2 * d, 2 - (d ? 1 : 0)); g.fillRect(-ww / 2 + d, hh / 2 - d - (d ? 1 : 2), ww - 2 * d, 2 - (d ? 1 : 0)); g.fillRect(-ww / 2 + d, -hh / 2 + d, 2 - (d ? 1 : 0), hh - 2 * d); g.fillRect(ww / 2 - d - (d ? 1 : 2), -hh / 2 + d, 2 - (d ? 1 : 0), hh - 2 * d); }
    pxText(g, s, -an(s, p) / 2, -7 - 2 * p, p, col); g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 70; k++) { g.fillStyle = '#000'; g.fillRect(-ww / 2 + hsh(k, 81) * ww, -hh / 2 + hsh(k, 82) * hh, 1 + Math.floor(hsh(k, 83) * 2), 1); } g.restore(); };
  const renglones = (x0, y0, x1, n, paso = 9, seed = 1) => { for (let k = 0; k < n; k++) { R(x0, y0 + k * paso + 6, x1 - x0, 1, REN); const L = (x1 - x0) * (.45 + hsh(k, seed) * .5); for (let x = x0; x < x0 + L; x += 2 + Math.floor(hsh(x, k + seed) * 5)) R(x, y0 + k * paso + 2, 1 + Math.floor(hsh(x + 3, k) * 3), 1, FLO); } };
  const cab = (t1, t2) => { R(4, 4, w - 9, 1, TIN); R(4, 6, w - 9, 1, TIN); cen(t1, 10, 1, TIN); if (t2) cen(t2, 20, 1, FLO); R(4, t2 ? 30 : 20, w - 9, 1, TIN); };
  if (que === 'numero') { papel(); for (let x = 2; x < w - 2; x += 4) { g.clearRect(x, 0, 2, 2); } cen('SU TURNO', 6, 1, FLO); cen(String(o.n ?? '8.412'), 16, 3, TIN); R(8, 41, w - 17, 1, REN); cen('ESPERE. GRACIAS.', 43, 1, FLO); }
  else if (que === 'marcador') { R(0, 0, w, h, '#1a1824'); R(1, 1, w - 2, h - 2, '#2e2a3a'); R(4, 4, w - 8, h - 8, '#14121c'); cen('TURNO', 7, 1, '#b08a40'); const s = String(o.turno ?? '17'); cen(s, 17, 3, '#ffbe60'); for (let y = 17; y < 40; y += 2) R(5, y, w - 10, 1, 'rgba(20,18,28,.35)'); R(6, h - 6, w - 12, 1, '#6a4a1e'); }
  else if (que === 'impreso') { papel(); cab('IMPRESO B-12', 'PERMISO DE RESPIRACIÓN'); const cp = o.copia || 1; if (cp > 1) tx(cp > 2 ? 'COPIA DE LA COPIA' : 'COPIA', 6, 34, 1, ROJ);
    const F = ['NOMBRE', 'ESPECIE', 'PESO', 'MOTIVO']; F.forEach((s, k) => { const y = 47 + k * 15; tx(s, 6, y, 1, FLO); caja(54, y - 2, w - 62, 11, TIN); }); caja(6, 110, 9, 9); tx('FORASTERO', 19, 111, 1, TIN); caja(6, 124, 9, 9); tx('POR TRIPLICADO', 19, 125, 1, TIN); R(8, 126, 5, 5, TIN);
    const n = o.sellos ?? 1; for (let k = 0; k < n; k++) redondo(w - 16 - (k % 2) * 20, 144 - Math.floor(k / 2) * 19 + (k % 2) * 4, 9, k === 0 ? 'OK' : '', k % 3 === 2 ? ROJ : AZ, k % 3 === 2 ? ROJO : AZO); R(6, 148, 44, 1, TIN); tx('FIRMA', 6, 150, 1, FLO); }
  else if (que === 'poliza') { R(0, 0, w, h, PAP); for (let x = 1; x < w; x += 4) { g.clearRect(x, 0, 2, 2); g.clearRect(x, h - 2, 2, 2); } for (let y = 1; y < h; y += 4) { g.clearRect(0, y, 2, 2); g.clearRect(w - 2, y, 2, 2); }
    R(5, 5, w - 10, h - 10, AZ); R(7, 7, w - 14, h - 14, '#e8f0ff'); cen('PÓLIZA', 11, 1, AZO); cen('3', 22, 3, AZO); cen('SELLOS', 46, 1, AZO); for (let x = 9; x < w - 9; x += 3) R(x, 43, 2, 1, AZ); }
  else if (que === 'timbres') { g.clearRect(0, 0, w, h); const V = ['1', '5', '10', '50'], CO = [['#f47e60', '#a83a30'], ['#f2c84e', '#a87a1c'], ['#6cc8a0', '#2a7a5c'], ['#a08aec', '#5a469e']];
    V.forEach((s, k) => { const x = k * 31; R(x, 0, 30, h, PAP); for (let i = 1; i < 30; i += 4) { g.clearRect(x + i, 0, 2, 2); g.clearRect(x + i, h - 2, 2, 2); } for (let j = 1; j < h; j += 4) { g.clearRect(x, j, 2, 2); g.clearRect(x + 28, j, 2, 2); }
      R(x + 4, 4, 22, h - 8, CO[k][0]); R(x + 6, 6, 18, h - 12, PAP); cen(s, 9, 2, CO[k][1], x, x + 30); tx('S', x + 20, 26, 1, CO[k][1]); R(x + 6, h - 9, 12, 1, CO[k][0]); }); }
  else if (que === 'tasacion') { papel(); cab('ADUANA DE BAJAMAR', 'TASACIÓN'); tx('GÉNERO: ÉTER', 8, 37, 1, TIN); tx('PESO: 4,9 KG', 8, 49, 1, TIN); R(6, 62, w - 13, 1, TIN); tx('VALOR, EN SELLOS:', 8, 66, 1, FLO);
    tx('1.000.000.', 10, 77, 2, TIN); tx('000.000.', 34, 97, 2, TIN); tx('000.000', 34, 117, 2, TIN); R(120, 135, 2, 2, TIN); R(125, 135, 2, 2, TIN); R(130, 135, 2, 2, TIN); tx('(SIGUE AL DORSO)', 8, 146, 1, FLO); redondo(w - 18, 147, 9, '', AZ, AZO); }
  else if (que === 'etiqueta') { g.clearRect(0, 0, w, h); for (let y = 0; y < h; y++) { const m = Math.max(0, 14 - Math.min(y, h - 1 - y)); R(m, y, w - m, 1, y === h - 1 ? '#a8905e' : '#e8d29c'); if (y < h - 1) R(m + 1, y, w - m - 2, 1, '#f2e2b4'); }
    for (let k = 0; k < 60; k++) R(16 + Math.floor(hsh(k, 91) * (w - 20)), 2 + Math.floor(hsh(k, 92) * (h - 5)), 2, 1, '#e6d4a0'); for (let a = 0; a < 6.283; a += .2) { R(Math.round(11 + Math.cos(a) * 4), Math.round(h / 2 + Math.sin(a) * 4), 1, 1, '#b8862c'); } g.clearRect(9, h / 2 - 2, 4, 4);
    R(22, 6, w - 28, 17, ROJ); R(22, 6, w - 28, 1, ROJO); cen('DECOMISADO', 10, 1, '#fff4e0', 22, w - 6); cen('LOTE ' + (o.lote ?? '31'), 29, 3, TIN, 22, w - 6); R(26, 56, w - 36, 1, TIN); cen('SUBASTA A LAS DOCE', 61, 1, ROJ, 22, w - 6); }
  else if (que === 'fedevida') { papel(); cab('FE DE VIDA', 'CERTIFICADO DE PERSONA'); tx('NOMBRE', 8, 38, 1, FLO); caja(8, 48, w - 17, 14, TIN); if (o.nombre !== '') tx(o.nombre ?? 'SKI', 13, 52, 1, AZO);
    tx('NOMBRE ANTERIOR', 8, 68, 1, ROJ); caja(8, 78, w - 17, 16, ROJ); caja(9, 79, w - 19, 14, ROJ); R(10, 80, w - 21, 12, '#fffdf4'); if (o.anterior) tx(o.anterior, 13, 83, 1, AZO);
    tx('ESPECIE', 8, 102, 1, FLO); caja(8, 112, w - 17, 13, TIN); tx('PERSONA', 13, 115, 1, o.persona ? AZO : '#e2d8be'); R(8, 148, 50, 1, TIN); tx('FIRMA', 8, 150, 1, FLO); if (o.sello) redondo(w - 24, 142, 11, 'OK', AZ, AZO); }
  else { papel(); cab('ACTA', 'JUICIO POR ESGRIMA'); tx('LOTE 31 CONTRA', 8, 37, 1, TIN); tx('EL ALGUACIL MAYOR', 8, 48, 1, TIN); renglones(8, 60, w - 9, 4, 9, 5); tx('TOCADO: CONSTA.', 8, 100, 1, AZO); R(8, 138, 44, 1, TIN); tx('EL ÁRBITRO', 8, 140, 1, FLO); redondo(w - 22, 132, 10, '14', AZ, AZO);
    if (o.sello) sellazo(o.sello === 'aprobado' ? 'APROBADO' : 'DENEGADO', w / 2 + 2, 80, o.sello === 'aprobado' ? AZ : ROJ, o.sello === 'aprobado' ? AZO : ROJO, o.sa ?? 1); }
  REP4_INS_CACHE_SK.set(key, c); return c; }
function rep4InsertoPintaSK(que, o = {}) { const c = rep4InsertoSK(que, o.que || {}), u = H / 720, e = Math.max(1, Math.round((o.esc ?? 3) * u)); if ((o.a ?? 1) <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(W * (o.x ?? .5)), Math.round(H * (o.y ?? .5))); if (o.rot) ctx.rotate(o.rot);
  if (o.sombra !== false) { ctx.fillStyle = 'rgba(8,14,34,.35)'; ctx.fillRect(-Math.round(c.width * e / 2) + 3 * e, -Math.round(c.height * e / 2) + 3 * e, c.width * e, c.height * e); }
  ctx.drawImage(c, -Math.round(c.width * e / 2), -Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); if (typeof T0 === 'function') T0(); }
function rep4InsertoMundoSK(put_, que, x, y, z, o = {}) { put_(o.zs ?? z, () => { if (z - CAM.z < 15) return; const c = rep4InsertoSK(que, o.que || {}), e = Math.max(1, Math.round((o.cm ?? .5) * PS(z) * U)), p = toPx(PJ(x, -y, z));
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (o.rot) ctx.rotate(o.rot); if (o.ancho !== undefined) ctx.scale(Math.max(.04, Math.abs(o.ancho)), 1);
  ctx.drawImage(c, -Math.round(c.width * e / 2), -Math.round(c.height * e / 2), c.width * e, c.height * e); ctx.restore(); T0(); }); }
/* =====================================================================
   LOS BOCADILLOS DEL CAPÍTULO 4 (el estándar de 17_bocadillos.js con dos materiales nuevos)
   impreso (don Lenguado y todos los funcionarios: un impreso por triplicado —se ven la copia rosa y la amarilla por debajo—, con su columna de
   casillas, los peines de casillas en cada renglón, el código del impreso arriba y un sello redondo de tinta todavía fresca; el texto del sello y
   su tinta cambian con el personaje) · bando (don Estoque: bando oficial en papel verjurado, con orla doble de azul y oro, cantoneras, el escudo
   de la Alguacilía —un pez espada en un óvalo— montado en el borde de arriba y la cinta roja del fajín con su borla).
   ===================================================================== */
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, caja, ovalo, disco, anillo, linea, ruido, encima, mix, osc, cla, RZ } = K;
  /* ---------- IMPRESO (los funcionarios de Bajamar) ---------- */
  F.impreso = { entrada: 'imprime', letra: 'tecla', sonido: 'ventanilla', mayus: true,
    colores(S) { const ts = S.tintaSello || [56, 96, 220]; return { papel: [248, 246, 232], tinta: [30, 34, 66], borde: [150, 150, 140], casilla: [170, 190, 226], casillaO: [112, 138, 190], rosa: [244, 200, 204], rosaO: [200, 150, 160], ama: [246, 232, 160], amaO: [204, 186, 110],
      sello: ts, selloO: osc(ts, .35), cabecera: [44, 60, 120], tabTinta: [30, 34, 66], marca: ts }; },
    medidas: () => ({ slot: { x: 15, y: 9, w: 34, h: 34 }, tx: 56, der: 24, tabX: 17, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* por triplicado: las dos copias de debajo, corridas */
      R(u, 4, 4, w, h, C.amaO); R(u, 4, 4, w - 1, h - 1, C.ama); R(u, 2, 2, w, h, C.rosaO); R(u, 2, 2, w - 1, h - 1, C.rosa);
      R(u, 0, 0, w, h, C.borde); R(u, 1, 1, w - 2, h - 2, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [120, 120, 100], .04, 411, .3);
        /* la cabecera: doble raya y el margen de las casillas */
        R(u, 2, 3, w - 4, 1, C.cabecera); R(u, 2, 5, w - 4, 1, C.casilla); for (let y = 7; y < h - 2; y++) if (y % 2) P(u, 12, y, C.casilla);
        /* la columna de casillas: la primera, marcada */
        for (const [k, y] of [[0, 10], [1, 22], [2, 34]]) { R(u, 4, y, 6, 6, C.casillaO); R(u, 5, y + 1, 4, 4, C.papel); if (k === 0) { linea(u, 5, y + 1, 8, y + 4, C.sello); linea(u, 8, y + 1, 5, y + 4, C.sello); } }
        /* los peines de casillas bajo cada renglón */
        for (const y of [19, 32, 45]) { R(u, 54, y, w - 54 - 22, 1, C.casilla); for (let x = 54; x < w - 22; x += 6) R(u, x, y - 2, 1, 2, C.casilla); }
        /* una gota de tinta y la firma ilegible, abajo */
        for (let x = 16; x < 44; x++) if (hsh(x, 412) < .7) P(u, x, h - 3 - Math.round(Math.sin(x * .9) * 1.2 + Math.sin(x * .37) * 1), mix(C.papel, C.tinta, .45)); });
      /* el sello redondo, ladeado, que se sale un poco por abajo a la derecha */
      const sx = w - 12, sy = h - 12; Z.sello = { x: sx - 9, y: sy - 5, w: 18, h: 9 };
      anillo(u, sx, sy, 10, 10, 1, C.sello); anillo(u, sx, sy, 8, 8, 1, mix(C.sello, C.papel, .4)); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; P(u, Math.round(sx + Math.cos(a) * 9), Math.round(sy + Math.sin(a) * 9), C.selloO); }
      R(u, sx - 6, sy + 5, 13, 1, C.sello); R(u, sx - 6, sy - 6, 13, 1, C.sello);
      for (let k = 0; k < 22; k++) if (hsh(k, 413) < .45) u.clearRect(sx - 10 + Math.floor(hsh(k, 414) * 20), sy - 10 + Math.floor(hsh(k, 415) * 20), 1, 1); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, C.casillaO); R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, [252, 252, 246]); R(u, s.x, s.y, s.w, s.h, [70, 96, 116]);
      for (let y = s.y + 3; y < s.y + s.h; y += 5) R(u, s.x, y, s.w, 1, [80, 108, 128]); /* la grapa */ R(u, s.x + 3, s.y - 3, 7, 1, [150, 156, 170]); P(u, s.x + 3, s.y - 2, [110, 116, 130]); P(u, s.x + 9, s.y - 2, [110, 116, 130]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, C.casillaO); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, [252, 252, 246]); for (let x = T.x + 2; x < T.x + T.w - 1; x += 6) P(u, x, T.y + T.h - 2, C.casilla); },
    rotulos(g, Z, K, pt) { const p = Z.p, s = Z.sello, txt = String(Z.S.sello || 'OK'); if (s) K.texto(g, txt, s.x * p + Math.round((s.w * p - K.ancho(txt) * pt) / 2), s.y * p + Math.round((s.h * p - 9 * pt) / 2) - pt, pt, Z.C.sello);
      const cod = String(Z.S.codigo || 'B-12'); K.texto(g, cod, (Z.wu - 4) * p - K.ancho(cod) * pt, 6 * p, pt, Z.C.casillaO); },
    vivoAlto(Z) { /* la tinta del sello, aún fresca: un brillo que da la vuelta */ const a = Z.t * 1.4, x = Z.wu - 12 + Math.cos(a) * 9, y = Z.hu - 12 + Math.sin(a) * 9; RZ(Z, x, y, 1, 1, [220, 236, 255], .5 + .4 * Math.sin(Z.t * 3)); } };
  /* ---------- BANDO (don Estoque) ---------- */
  F.bando = { entrada: 'despliega', letra: 'imprenta', sonido: 'florete', mayus: true,
    colores() { return { papel: [252, 248, 234], tinta: [26, 32, 76], borde: [30, 44, 104], azul: [44, 70, 150], azulC: [120, 150, 214], oro: [214, 168, 62], oroC: [255, 226, 130], oroO: [150, 108, 34], rojo: [204, 50, 64], rojoO: [130, 26, 46], verj: [240, 232, 210],
      tabTinta: [255, 238, 180], marca: [214, 168, 62] }; },
    medidas: () => ({ slot: { x: 13, y: 9, w: 34, h: 34 }, tx: 54, der: 14, tabX: 15, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      caja(u, 0, 0, w, h, 2, C.borde); caja(u, 1, 1, w - 2, h - 2, 1, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [130, 110, 70], .04, 421, .3); for (let x = 12; x < w - 4; x += 9) for (let y = 4; y < h - 4; y += 2) P(u, x, y, C.verj);
        /* la orla: raya de oro, greca azul, raya azul */
        const marco1 = (d, col) => { R(u, d, d, w - 2 * d, 1, col); R(u, d, h - 1 - d, w - 2 * d, 1, col); R(u, d, d, 1, h - 2 * d, col); R(u, w - 1 - d, d, 1, h - 2 * d, col); };
        marco1(2, C.oro); marco1(6, C.azul);
        for (let x = 4; x < w - 4; x += 4) { R(u, x, 4, 2, 1, C.azul); P(u, x + 2, 3, C.azulC); R(u, x, h - 5, 2, 1, C.azul); P(u, x + 2, h - 4, C.azulC); }
        for (let y = 4; y < h - 4; y += 4) { R(u, 4, y, 1, 2, C.azul); P(u, 3, y + 2, C.azulC); R(u, w - 5, y, 1, 2, C.azul); P(u, w - 4, y + 2, C.azulC); }
        /* las cantoneras: un rombo de oro en cada esquina */
        for (const [cx, cy] of [[4, 4], [w - 5, 4], [4, h - 5], [w - 5, h - 5]]) { for (let d = -3; d <= 3; d++) R(u, cx - (3 - Math.abs(d)), cy + d, 2 * (3 - Math.abs(d)) + 1, 1, Math.abs(d) === 3 || d > 1 ? C.oroO : C.oro); P(u, cx, cy, C.azul); P(u, cx - 1, cy - 1, C.oroC); } });
      /* el escudo de la Alguacilía, a caballo del borde de arriba: un óvalo con el pez espada */
      const ex = Math.round(w * .62), ey = 1; ovalo(u, ex, ey, 9, 6, C.oroO); ovalo(u, ex, ey, 8, 5, C.oro); ovalo(u, ex, ey, 6, 4, C.azul);
      linea(u, ex - 5, ey + 1, ex + 5, ey - 2, [236, 242, 252]); R(u, ex - 4, ey, 4, 2, [190, 206, 232]); P(u, ex - 5, ey - 1, [190, 206, 232]); P(u, ex - 2, ey - 1, C.oroC);
      /* la cinta del fajín, colgando del borde de abajo, con su borla */
      const fx = w - 20; R(u, fx, h - 3, 5, 7, C.rojo); R(u, fx + 4, h - 3, 1, 7, C.rojoO); R(u, fx + 6, h - 3, 4, 5, C.rojoO); R(u, fx, h + 4, 5, 1, C.oro); R(u, fx, h + 5, 1, 2, C.oro); R(u, fx + 2, h + 5, 1, 2, C.oroO); R(u, fx + 4, h + 5, 1, 2, C.oro); R(u, fx + 6, h + 2, 4, 1, C.oroO); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; ovalo(u, s.x + s.w / 2, s.y + s.h / 2, s.w / 2 + 3, s.h / 2 + 3, C.oroO); ovalo(u, s.x + s.w / 2, s.y + s.h / 2, s.w / 2 + 2, s.h / 2 + 2, C.oro); ovalo(u, s.x + s.w / 2, s.y + s.h / 2, s.w / 2, s.h / 2, [40, 58, 110]);
      P(u, s.x + s.w / 2, s.y - 3, C.oroC); },
    caraClip(Z, g) { const s = Z.L.slot, p = Z.p; g.ellipse(Z.x + (s.x + s.w / 2) * p, Z.y + (s.y + s.h / 2) * p, (s.w / 2) * p, (s.h / 2) * p, 0, 0, Math.PI * 2); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x - 1, T.y, T.w + 2, T.h, 1, C.oroO); caja(u, T.x, T.y + 1, T.w, T.h - 1, 1, C.azul); R(u, T.x + 1, T.y + 1, T.w - 2, 1, C.azulC); P(u, T.x + 1, T.y + T.h - 2, C.oro); P(u, T.x + T.w - 2, T.y + T.h - 2, C.oro); },
    vivoAlto(Z) { /* un destello que recorre la raya de oro de arriba, como por el filo de una hoja */ const k = (Z.t * .45) % 1; if (k > .5) return; const x = 3 + k * 2 * (Z.wu - 8); RZ(Z, x, 2, 3, 1, [255, 255, 236], .9 * Math.sin(k * 2 * Math.PI)); RZ(Z, x + 1, 1, 1, 3, [255, 255, 236], .5 * Math.sin(k * 2 * Math.PI)); } };
  if (typeof BOCADILLO_TIMBRES !== 'undefined') { const T = BOCADILLO_TIMBRES, V = () => AU.bV, h = b => hsh(b.t * 13.7, b.f * .01);
    /* la ventanilla: máquina de escribir y, al acabar la frase, el timbre del mostrador */
    T.ventanilla = (at, b) => { T.tecla && T.tecla(at, b); if (b.fin) { tone(2093, at + .14, .32, .02, 'sine', null, V()); tone(4186, at + .14, .2, .008, 'sine', null, V()); noiseHit(at + .14, .012, { type: 'highpass', f: 5000, vol: .02, dest: V() }); } };
    /* el florete: un toque de acero fino por sílaba, en staccato; al acabar, la hoja que vibra */
    T.florete = (at, b) => { if (h(b) < .6) { tone(2500 + h(b) * 900, at, .035, .011, 'triangle', null, V()); noiseHit(at, .008, { type: 'highpass', f: 6500, vol: .012, dest: V() }); }
      if (b.fin) { tone(3136, at + .1, .26, .013, 'triangle', 3300, V()); tone(4698, at + .1, .18, .006, 'sine', null, V()); } }; }
}
if (typeof BOCADILLOS !== 'undefined') Object.assign(BOCADILLOS, {
  lenguado: { fam: 'impreso', sello: 'ADU', codigo: 'A-31' }, globo: { fam: 'impreso', sello: '14', codigo: 'N-14', tintaSello: [200, 60, 70] }, octavia: { fam: 'impreso', sello: 'X8', codigo: 'S-8', tintaSello: [140, 90, 210] },
  funcionario: { fam: 'impreso', sello: 'V-9', codigo: 'B-12' }, burbujero: { fam: 'impreso', sello: 'O2', codigo: 'TIQUE', tintaSello: [30, 150, 130] }, estoque: { fam: 'bando' }, pez: { fam: 'impreso', sello: 'N.', codigo: 'COLA' }, miron: { fam: 'impreso', sello: 'N.', codigo: 'COLA' } });
if (typeof BOCADILLO_NOMBRES !== 'undefined') Object.assign(BOCADILLO_NOMBRES, {
  lenguado: { es: 'DON LENGUADO', en: 'DON SOLE' }, globo: { es: 'NEGOCIADO 14', en: 'BUREAU 14' }, octavia: { es: 'DOÑA OCTAVIA', en: 'DOÑA OCTAVIA' }, funcionario: { es: 'VENTANILLA 9', en: 'WINDOW 9' },
  burbujero: { es: 'EL BURBUJERO', en: 'THE BUBBLE SELLER' }, estoque: { es: 'DON ESTOQUE', en: 'DON RAPIER' }, pez: { es: 'LA COLA', en: 'THE QUEUE' }, miron: { es: 'UN MIRÓN', en: 'AN ONLOOKER' } });
/* =====================================================================
   LAS FICHAS (en las tablas de 10_reparto.js, con rep2FichaSK de 11_reparto2.js: monstruoSK las usa tal cual)
   ===================================================================== */
rep2FichaSK('lenguado', 'Don Lenguado', 'Aduanero de Bajamar: un lenguado plano como un impreso, visera verde y manguitos; siempre mira de reojo', { base: 200, paso: 1.02, onda: 'square' },
  REP4_PAL_LENGUADO_SK, 50, 100, 48, 16, [40, 48, 72, 80], rep4LenguadoSK, REP4_ANIM_LEN_SK,
  { reposo: .4, hablar: .13, andar: .12, pesa: .3, escribe: .14, gira: .11, cuelga: .13, descuelga: .12, sella: .09, martillo: .1, martillazo: .07, reojo: .3 },
  ['gira', 'cuelga', 'descuelga', 'sella', 'martillo', 'martillazo'], { andar: 9 }, ['hoja', 'hojaSello', 'copias']);
rep2FichaSK('estoque', 'Don Estoque', 'Alguacil Mayor: pez espada con golilla y fajín; caballeroso y puntillosísimo con el horario; su espada es su cara', { base: 520, paso: 1.05, onda: 'square' },
  REP4_PAL_ESTOQUE_SK, 42, 102, 57, 16, [32, 28, 66, 62], rep4EstoqueSK, REP4_ANIM_EST_SK,
  { reposo: .3, hablar: .12, andar: .1, saluda: .11, guardia: .16, estocada: .05, para: .08, giro: .07, ceja: .1, clavado: .1, tocado: .12, desclava: .08, tocadoPie: .11, seva: .1, cafe: .3 },
  REP4_EST_UNA_SK, { andar: 14, seva: 14 }, ['u', 'muro']);
rep2FichaSK('globo', 'Negociado 14', 'Pez globo de ventanilla: se hincha cada vez que le llevan la contraria; árbitro del duelo', { base: 260, paso: 1.03, onda: 'triangle' },
  REP4_PAL_GLOBO_SK, 44, 44, 14, 12, [30, 29, 60, 59], rep4GloboCuadroSK, REP4_ANIM_GLO_SK, { reposo: .22, hablar: .12, niega: .14, arbitro: .22, arbitra: .09, deshincha: .11 }, ['deshincha', 'arbitra'], {}, ['hinchado', 'desde']);
rep2FichaSK('octavia', 'Doña Octavia', 'Pulpa de los ocho sellos: la funcionaria más eficaz de Bajamar, cuando no está desayunando', { base: 330, paso: 1.04, onda: 'square' },
  REP4_PAL_OCTAVIA_SK, 46, 70, 47, 22, [34, 22, 66, 54], rep4OctaviaCuadroSK, REP4_ANIM_OCT_SK, { reposo: .24, hablar: .13, andar: .11, sella8: .06, duerme: .45, ojo: .3 }, [], { andar: 10 }, ['mesa', 'capa']);
rep2FichaSK('burbujero', 'El burbujero', 'Caballito de mar con gorra, en su quiosco de burbujas', { base: 480, paso: 1.08, onda: 'triangle' },
  REP4_PAL_BURBUJERO_SK, 30, 70, 46, 10, [20, 16, 50, 46], rep4BurbujeroSK, REP4_ANIM_BUR_SK, { reposo: .24, hablar: .13, andar: .12, encaja: .1, mira: .3 }, ['encaja'], { andar: 8 }, []);
Object.keys(REP4_PEZ_VAR_SK).forEach((id, k) => { const fun = /^funcionario/.test(id), V = REP4_PEZ_VAR_SK[id], alto = Math.round(REP4_PEZ_TIPOS_SK[V[0]][1] * 2 + 6);
  rep2FichaSK(id, fun ? 'Ventanilla' : /^miron/.test(id) ? 'Mirón' : 'Pez de la cola', fun ? 'Funcionario de ventanilla: pez con corbata, visera y manguitos tras un cristal' : 'Extra de Bajamar: pez con corbata y cartera, su número en la aleta',
    { base: 220 + k * 14, paso: 1.02, onda: 'square' }, rep4PalPezSK(fun ? [5, 2, 9][k % 3] : k), 30, 54, alto, 10, [16, Math.max(0, 54 - alto - 4), 46, Math.max(0, 54 - alto - 4) + 30], o => rep4PezCuadroSK(V, o), fun ? REP4_ANIM_FUN_SK : REP4_ANIM_PEZ_SK,
    fun ? { reposo: .3, hablar: .13, niega: .14, senala: .11, sella: .09, impreso: .3 } : { reposo: .3, hablar: .13, cola: .34, suspira: .16, gira: .09, vuelve: .1, aparta: .08, andar: .12, seva: .1, sienta: .3, atiende: .2, levanta: .09, emocion: .09 },
    fun ? ['senala', 'sella'] : ['suspira', 'gira', 'vuelve', 'aparta', 'levanta'], { andar: 8, seva: 10 }, ['n', 'alga', 'esp']); });
/* =====================================================================
   EN EL MUNDO · rep4SerSK = monstruoSK + los puntos de enganche de cada cuadro, ya en el mundo ([x, alto en cm, z])
   ===================================================================== */
const REP4_PUNTOS_SK = ['mano', 'manoF', 'boca', 'ojo', 'cabeza3', 'papel', 'etiqueta', 'sello', 'martillo', 'lapiz', 'punta', 'pico0', 'fajin', 'reloj', 'taza', 'muro', 'centro', 'corbata', 'bandera', 'mesa', 'palanca', 'burbuja'];
function rep4SerSK(put_, t, id, x, z, o = {}) {
  const q = { ...o };
  if (id === 'estoque' && q.u !== undefined) { q.u = Math.round(repClampSK(q.u) * 48) / 48; q.i = 0; }
  if (id === 'globo') { if (q.hinchado !== undefined) q.hinchado = Math.round(repClampSK(q.hinchado, 0, 2.2) * 8) / 8; if (q.sombra === undefined) q.sombra = false; }
  if (q.n !== undefined) q.n = String(q.n); if (q.mesa !== undefined) q.mesa = Math.round(q.mesa);
  const R = monstruoSK(put_, t, id, x, z, q); if (!R) return null;
  const f = rep2CuadroSK(id, t, q), g = f && ELENCO[id] && typeof elencoCanvas === 'function' ? elencoCanvas(id, f).grid : null, y = q.y ?? 0;
  if (g) { for (const key of REP4_PUNTOS_SK) if (g[key]) R[key] = rep2MundoSK(id, x, y, z, q, g[key]);
    if (g.radio) R.radio = [g.radio[0] * REP_CELL_SK * (q.k ?? 1), g.radio[1] * REP_CELL_SK * (q.k ?? 1)];
    if (g.sellos) R.sellos = g.sellos.map(p => rep2MundoSK(id, x, y, z, q, p));
    /* el pez globo crece: el bocadillo se ancla a su coronilla de verdad */
    if (id === 'globo' && R.cabeza3 && typeof POS !== 'undefined' && q.pos !== false && z - CAM.z > 15) POS[q.quien || id] = toPx(PJ(x, -R.cabeza3[1], z))[1]; }
  return R;
}
/* doña Octavia dormida, abrazada a la palanca del decorado: se pinta en dos capas, los brazos de lejos POR DETRÁS del eje (zs = z + o.fondo, de
   serie 3) y lo demás por delante (zs = z − o.frente, de serie 3). El eje de la palanca tiene que estar en R.palanca[0] (x + dir · 15 px · 2,6 cm · k)
   y en esa z. o.anim: 'duerme' (de serie) | 'ojo' (con o.mira 0 | 1 | 2). */
function rep4OctaviaDuermeSK(put_, t, x, z, o = {}) { const anim = o.anim === 'ojo' ? 'ojo' : 'duerme';
  rep4SerSK(put_, t, 'octavia', x, z, { ...o, anim, capa: 'detras', zs: z + (o.fondo ?? 3), sombra: false, pos: false, habla: false });
  return rep4SerSK(put_, t, 'octavia', x, z, { ...o, anim, capa: 'delante', zs: z - (o.frente ?? 3) }); }
/* una cola de peces de (x0, z0) a (x1, z1) —y de o.y0 a o.y1 si es de las que van en vertical—: n peces con variante y desfase por semilla.
   o.anim (de serie 'cola': cada uno a su aire; 'suspira', 'gira', 'vuelve', 'aparta' y 'levanta' van TODOS A LA VEZ desde o.t0), o.dir, o.k,
   o.semilla, o.alga (el índice del que tiene telarañas de alga; de serie ninguno), o.n0 (el número del primero: 8397 → en la aleta 97, 98…),
   o.salvo ([índices que no se pintan]), o.cada (k => opciones de ese pez, encima de las comunes). Devuelve [R de cada pez]. */
function rep4ColaSK(put_, t, x0, z0, x1, z1, n, o = {}) { const out = [], s0 = o.semilla || 0, juntos = ['suspira', 'gira', 'vuelve', 'aparta', 'levanta'].includes(o.anim);
  for (let k = 0; k < n; k++) { if (o.salvo && o.salvo.includes(k)) { out.push(null); continue; } const u = n > 1 ? k / (n - 1) : 0, s = s0 + k, id = 'pez' + (1 + ((s * 5 + (s >> 2) * 3) % 8));
    const q = { anim: o.anim || 'cola', dir: o.dir, k: o.k, luz: o.luz, t0: juntos ? (o.t0 || 0) + (o.ola ? k * o.ola : 0) : -repHashSK(s * 3 + 1) * 9, y: o.y0 !== undefined ? repLerpSK(o.y0, o.y1 ?? o.y0, u) : o.y, sombra: o.sombra, pos: false, habla: false,
      n: o.n0 !== undefined ? String((o.n0 + k) % 100).padStart(2, '0') : undefined, alga: o.alga === k ? 1 : undefined, ...(o.cada ? o.cada(k) : {}) };
    for (const key in q) if (q[key] === undefined) delete q[key];
    out.push(rep4SerSK(put_, t, id, repLerpSK(x0, x1, u) + (repHashSK(s * 7) - .5) * (o.baile ?? 6), repLerpSK(z0, z1, u), q)); }
  return out; }
/* dónde está la punta del pico de don Estoque en una animación y una fase (en cm desde su pie, [al frente, alto]): para planear el duelo sin pintar */
const REP4_EST_PUNTAS_SK = new Map();
function rep4EstPuntaSK(anim, u = 0, k = 1) { const key = anim + '|' + Math.round(repClampSK(u) * 48); let p = REP4_EST_PUNTAS_SK.get(key);
  if (!p) { const g = rep4EstoqueSK({ pose: REP4_CLAVES_EST_SK[anim] ? anim : 'reposo', u: Math.round(repClampSK(u) * 48) / 48 }); p = [g.punta[0], -g.punta[1]]; REP4_EST_PUNTAS_SK.set(key, p); }
  return [p[0] * REP_CELL_SK * k, p[1] * REP_CELL_SK * k]; }
/* en la carga del capítulo 4: los cuadros de las animaciones de siempre (lo que va por fase u o por tamaño se pinta al primer uso) */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(['Sellando impresos por triplicado…', () => { if (!rep4Cap4SK() || typeof elencoCanvas !== 'function') return;
  const todo = (id, L) => { for (const anim of L) { const A = REP_ANIM_SK[id][anim] || []; for (let i = 0; i < A.length; i++) elencoCanvas(id, { anim, i }); } };
  todo('lenguado', ['reposo', 'hablar', 'reojo']); todo('estoque', ['reposo', 'hablar', 'guardia']); todo('globo', ['reposo', 'hablar']); todo('octavia', ['reposo', 'sella8']); todo('burbujero', ['reposo', 'hablar']);
  for (let k = 1; k <= 8; k++) todo('pez' + k, ['cola']); }]);
