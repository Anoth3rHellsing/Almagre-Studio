/* =====================================================================
   SKI · EL REPARTO DEL CAPÍTULO 3 «La espada barata» (agente K1). Pixel de rejilla como 10_reparto.js y 11_reparto2.js
   (celda de 2,6 cm, contorno K, luz de arriba a la izquierda), registrado con rep2FichaSK: monstruoSK los pinta tal cual.

   EN ESCENA: rep3SerSK(put_, t, id, x, z, o) = monstruoSK(…) + los puntos de enganche del cuadro ya en el mundo ([x, alto cm, z]):
     R.pinza / R.pinzaF (punta de la pinza de cerca / de lejos), R.boca, R.olla (boca de la olla de Tenazas), R.ojo, R.mano / R.manoF,
     R.sello (la cara del sello de la Patrona), R.frasco, R.abaco, R.bola (donde la Patrona apoya la bola), R.aguijon, R.cabeza3.
     Además de R.cabeza y R.pies de siempre. Opciones de monstruoSK (anim, t0, i, dir, k, y, una/loop, lento, luz, borde, expr…) y las
     propias de cada uno (abajo). POS[id] se anota solo (bocadillos).
   · 'tenazas'  cangrejo ermitaño; su concha es una olla esmaltada abollada llena de espadas. ~46 px. voz feriante.
       anims: reposo, hablar (pinzas de feriante), saca (7 cuadros, una: 0-1 agarra el puño, 2 tira, 3 en alto, 4-6 la presenta con
       brillo), muestra (2, bucle: la presenta), rebusca (12, una: medio cuerpo en la olla, saca trastos: bota, cucharón, raspa),
       da (4, una: el 3 abre la pinza y suelta), cobra (7, una: coge las gotas, muerde una (3), las echa a la olla (5)), andar.
       o.espada ('partecielos' | 'lamento' | 'sinnombre' | 'ganga') para saca/muestra; o.faltan (lista o 'a,b'): las que ya no
       están en la olla; o.lleva ('papelito' | 'gotas' | una espada) en da/cobra; o.n (gotas que lleva, 1…4).
   · 'patrona'  escarabaja pelotera, gafas de arena, pañuelo, cinturón con frasquitos. ~50 px. voz seca.
       anims: reposo, hablar, abaco (6: pasa las cuentas), sella (5, una: 0-1 alza, 2 golpe, 3-4 aguanta; R.sello), da (4, bucle:
       saca un frasquito del cinturón y lo da; el 3 lo suelta; R.frasco), empuja (8: inclinada contra la bola), andar.
   · 'escarabajo1'…'escarabajo4'  cobre, verdín, acero, oro viejo. ~22 px de largo, de perfil.
       anims: reposo, andar, rueda (8: empuja la bola), desbandada (6, corre con sudor; avanza 1,6 celdas por ciclo), susto (2, una).
       o.compra: un hatillo a la espalda (extras del mercado).
   · 'aguijon'  escorpión viejo, aguijón vendado, cicatrices, pinza mellada; habla poco. ~50 px con la cola.
       anims: reposo, andar (8), hablar (apenas mueve la boca), asiente (6, una: el golpe seco es el cuadro 2), toque (5, una: el
       impacto de la pinza es el cuadro 2), cuenta (2: alza la pinza; o.n = 1 cerrada, 2 abierta en V), grita (2: ¡NO LA SUELTES!).
   · 'lagarto1'…'lagarto4'  lagartos con turbante (cántaro, viejo con barba, mercader con faja, lagartija con cesta).
       anims: reposo, andar, regatea (6), hablar. o.lleva ('cantaro' | 'cesta' | 'compra').
   · 'camaleon'  anims: reposo, andar, regatea, hablar. o.color 0…7; en regatea, sin o.color, cambia solo (2,5 por segundo).
   · 'tortuga'  vende a la sombra. anims: reposo, abanico, hablar.
   LA CARAVANA Y LAS BOLAS: rep3CaravanaSK(put_, t, id, x, z, o) → { bola, quien } (el escarabajo o la patrona y su bola delante, que
     rueda con o.dist, de serie x); rep3BolaSK(put_, t, x, y, z, o): o.r (de serie 18 px), o.giro, o.semilla, o.rota, o.compra;
     devuelve R.centro y R.r (cm).
   UTILERÍA: rep3EspadaSK, rep3PapelitoSK, rep3GotasSK, rep3AbacoSK, rep3SelloSK (ver «LA UTILERÍA SUELTA», más abajo).
   BOCADILLOS: tenazas (etiqueta de precio de cartón con cordel), patrona (albarán con el sello de la caravana), aguijon (pellejo
     cosido con tiento); caravana / escarabajo (albarán verde), mercado / lagarto / camaleon / tortuga (etiqueta azul). Timbres
     nuevos: carton, estampa, tambor.
   ===================================================================== */
const REP3_TAU_SK = Math.PI * 2;
/* las cargas de capítulos que no son el 3 no precalientan este reparto */
const rep3Cap3SK = () => typeof SKVAR !== 'undefined';
/* unidad, normal y punto a lo largo de una dirección */
const rep3USK = a => [Math.cos(a), Math.sin(a)];
const rep3EnSK = (A, u, s, n = 0) => [A[0] + u[0] * s - u[1] * n, A[1] + u[1] * s + u[0] * n];
const rep3LisSK = v => v ? (Array.isArray(v) ? v : String(v).split(',')) : [];
/* la utilería comparte paleta (cifras y signos), para que quepa en la de cualquier personaje */
const REP3_PAL_UTIL_SK = { K: REP_K_SK,
  1: [244, 246, 252], 2: [190, 198, 214], 3: [130, 138, 158], 4: [82, 88, 108],                     /* acero */
  5: [160, 104, 60], 6: [110, 70, 44], 7: [68, 42, 30],                                              /* puño de cuero */
  8: [255, 232, 128], 9: [230, 176, 58], 0: [166, 112, 34], '#': [104, 66, 24],                      /* oro */
  $: [238, 56, 84], '%': [146, 22, 56], '&': [70, 214, 150], '*': [96, 150, 255], '+': [255, 255, 255], /* gemas */
  '=': [104, 98, 126], '?': [60, 56, 76], '@': [30, 28, 42], '^': [176, 130, 236],                   /* hoja negra */
  '~': [214, 126, 66], ';': [160, 86, 50], ':': [102, 60, 42], '<': [176, 168, 158],                 /* óxido */
  '>': [255, 152, 194], '/': [212, 80, 140],                                                         /* el lazo rosa */
  '|': [252, 246, 228], '{': [218, 206, 180], '}': [150, 136, 110], '(': [60, 48, 70], ')': [204, 48, 52], /* papel */
  '[': [226, 244, 255], ']': [92, 178, 252], '_': [40, 104, 206], '`': [190, 140, 86], '"': [120, 80, 50] }; /* las gotas */
/* LAS ESPADAS · A = la cruz (donde se agarra), ang = hacia dónde va la hoja; o.vis = cuánta hoja se ve (las clavadas en la olla),
   o.mella (Ganga), o.viento (fase del lazo). Devuelve { punta, pomo }. */
const REP3_ESP_SK = {
  partecielos: { L: 31, w: 1.5, hoja: '11223', guarda: 7, gm: '88904', puno: 6, pm: '9900#', pomo: 2.3 },
  lamento: { L: 25, w: 1.15, hoja: '=?@@@', guarda: 4.5, gm: '==?@@', puno: 5, pm: '?@@@@', pomo: 1.4, curva: 4.2 },
  sinnombre: { L: 25, w: 1.1, hoja: '12234', guarda: 4.5, gm: '23444', puno: 6, pm: '56677', pomo: 1.5 },
  ganga: { L: 22, w: 1.05, hoja: '~~;::', guarda: 3.6, gm: '~;;::', puno: 5, pm: '56677', pomo: 1.2, dobla: .22 },
  vieja: { L: 22, w: 1, hoja: '12234', guarda: 4, gm: '23344', puno: 5, pm: '56677', pomo: 1.2 } };
function rep3EspadaDibSK(g, A, ang, tipo, o = {}) {
  const E = REP3_ESP_SK[tipo] || REP3_ESP_SK.vieja, s = o.semilla ?? 0, u = rep3USK(ang), L = E.L + (tipo === 'vieja' ? Math.round(hsh(s, 3) * 5) : 0);
  const vis = Math.min(L, o.vis ?? L), dobla = (E.dobla || 0) + (o.doblez || 0) * .4, curva = E.curva || 0;
  /* la hoja: una polilínea (curva el sable negro, se tuerce Ganga) */
  const P = []; let a = ang, p = A.slice();
  for (let i = 0; i <= 8; i++) { const k = i / 8, sd = vis * k;
    const n = curva * (sd / L) * (sd / L) * L / 6; let q = rep3EnSK(A, u, sd, -n);
    if (dobla && sd > L * .55) { const s0 = L * .55, B = rep3EnSK(A, u, s0), u2 = rep3USK(ang - dobla); q = rep3EnSK(B, u2, sd - s0); }
    P.push(q); }
  const punta = vis >= L, R = P.map((_, i) => { const k = i / 8; return punta && k > .78 ? E.w * Math.max(.25, (1 - k) / .22) : E.w; });
  repTuboSK(g, P, R, E.hoja, { l: .15 });
  /* el filo con luz y el canal: dorado en Partecielos, violeta en el Lamento, manchas de óxido y la mella en Ganga */
  for (let i = 1; i < 8; i++) { const k = i / 8, q = P[i]; if (tipo === 'partecielos' && k < .7) repSobreSK(g, q[0], q[1], '9');
    if (tipo === 'lamento') { repSobreSK(g, q[0] - u[1] * .9, q[1] + u[0] * .9, '^'); }
    if (tipo === 'ganga' && hsh(i, 7) < .45) repSobreSK(g, q[0] + u[1] * .6, q[1] - u[0] * .6, '<'); }
  if (tipo === 'ganga' && vis > 9) { const m = P[3]; repPonSK(g, m[0] + u[1] * 1.2, m[1] - u[0] * 1.2, '.'); repPonSK(g, m[0] + u[1] * 1.2 + u[0], m[1] - u[0] * 1.2 + u[1], '.'); }
  /* la cruz */
  const G = E.guarda + (tipo === 'vieja' ? Math.round(hsh(s, 5) * 2) - 1 : 0), ga = rep3EnSK(A, u, 0, -G), gb = rep3EnSK(A, u, 0, G);
  if (tipo === 'partecielos') { repTuboSK(g, [rep3EnSK(ga, u, 2.4), ga, rep3EnSK(A, u, -.6), gb, rep3EnSK(gb, u, 2.4)], [.9, 1.3, 1.5, 1.3, .9], E.gm); repPonSK(g, A[0], A[1], '$'); repPonSK(g, A[0] - u[1] * .2 - .5, A[1] - .5, '+'); }
  else if (tipo === 'lamento') repTuboSK(g, [rep3EnSK(ga, u, 2.2), ga, A, gb, rep3EnSK(gb, u, -1.8)], [.5, .8, 1, .8, .5], E.gm);
  else repTuboSK(g, [ga, gb], [.85, .85], E.gm);
  /* el puño y el pomo */
  const pf = rep3EnSK(A, u, -E.puno), po = rep3EnSK(A, u, -E.puno - E.pomo);
  repTuboSK(g, [rep3EnSK(A, u, -.8), pf], .9, E.pm);
  for (let j = 1; j < E.puno; j += 2) { const q = rep3EnSK(A, u, -j - .5); repSobreSK(g, q[0], q[1], tipo === 'partecielos' ? '%' : E.pm[3]); }
  if (tipo === 'partecielos') { repElSK(g, po[0], po[1], 2.3, 2.3, '8890#'); repPonSK(g, po[0], po[1], '*'); repPonSK(g, po[0] - .6, po[1] - .6, '+'); }
  else if (tipo === 'lamento') { repTuboSK(g, [po, rep3EnSK(po, u, -2.6)], [1.1, .3], '=?@@@'); repPonSK(g, A[0], A[1], '^'); }
  else repElSK(g, po[0], po[1], E.pomo, E.pomo, tipo === 'ganga' ? '~;;::' : E.gm);
  /* el lazo rosa de Ganga, con sus colas al viento */
  if (tipo === 'ganga') { const c = rep3EnSK(A, u, -2.4), v = o.viento || 0; repElSK(g, ...rep3EnSK(c, u, 0, -1.6), 1.4, 1, '>>//'); repElSK(g, ...rep3EnSK(c, u, 0, 1.6), 1.4, 1, '>>//');
    for (const [sg, d] of [[1, 0], [-1, 1]]) { const w = Math.sin(v * REP3_TAU_SK + d * 2) * 1.4; repLineaSK(g, c[0], c[1], c[0] - 3 - d, c[1] + 3.5 + w * sg, '/'); } repPonSK(g, c[0], c[1], '>'); }
  return { punta: P[8], pomo: po };
}
/* un frasquito de agua (una «gota»): el pie en (x, y) */
function rep3FrascoDibSK(g, x, y) { repFilasSK(g, Math.round(x) - 1, Math.round(y) - 6, ['.`.', '.".', '[[[', '[]_', '[]_', '_]_']); }
/* el papelito de garantía (6 × 8), con su sello rojo; giro en 0, 1, 2, 3 (cuartos de vuelta) */
function rep3PapelitoDibSK(g, x, y, giro = 0) { const F = ['||||{', '|((|{', '|||||', '|(((|', '||||{', '|)|(|', '|)){{', '{{{}}'];
  for (let j = 0; j < F.length; j++) for (let i = 0; i < 5; i++) { const c = F[j][i]; const [a, b] = giro % 2 ? [j, i] : [i, j]; repPonSK(g, x + a - 2, y + b - 7 + (giro % 2 ? 3 : 0), c); } }
/* =====================================================================
   TENAZAS · cangrejo ermitaño chatarrero. Su concha es una olla de peltre azul, abollada y desconchada, tumbada con la boca
   hacia delante, y llena de espadas clavadas como un acerico (los puños hacia fuera). Ojos en pedúnculo, un canotier de paja
   entre los ojos, antenas que no paran, la pinza grande cerca (la de los tratos) y la chica detrás. ~56 px con las espadas.
   Opciones de cuadro: dy (respira), dentro (0…1: se mete en la olla), sacude (la olla traquetea: dx), pN / pF (pinzas:
   { h: [x, y] mano, a: ángulo de los dedos, abre: 0…1 }), lleva ('partecielos' | 'lamento' | 'sinnombre' | 'ganga' | 'papelito'
   | 'gotas'), llevaA (ángulo de la espada que lleva), faltan (las espadas con nombre que ya no están en la olla), ojos
   (dy de los pedúnculos), ant (fase de las antenas), expr/expr0, boca, brillo (destello en la espada), trasto (lo que asoma
   al rebuscar: 'bota' | 'cucharon' | 'raspa').
   ===================================================================== */
const REP3_PAL_TENAZAS_SK = { ...REP3_PAL_UTIL_SK,
  S: [255, 184, 136], R: [244, 122, 84], r: [212, 80, 54], q: [158, 50, 42], Q: [104, 32, 36],         /* el caparazón */
  C: [252, 226, 188], c: [226, 184, 144], d: [178, 132, 102],                                        /* tripa y juntas */
  L: [206, 230, 248], B: [126, 176, 222], b: [78, 128, 188], v: [50, 86, 146], V: [30, 52, 100],     /* el peltre azul */
  M: [240, 244, 248], m: [186, 196, 212], n: [22, 20, 34], x: [36, 34, 46], X: [92, 90, 104],       /* borde, boca oscura, desconchones */
  k: [30, 22, 28], Z: [252, 250, 244], Y: [252, 206, 92], z: [150, 120, 120],                        /* ojos */
  P: [246, 216, 140], p: [206, 168, 92], o: [150, 112, 56], H: [214, 52, 56], h: [140, 30, 40],      /* el canotier y su cinta */
  E: [120, 40, 40], N: [60, 20, 26], W: [255, 240, 222] };
/* la olla: dónde está (lo usan el dibujo y las animaciones, para coger la espada de su sitio) */
function rep3OllaSK(o = {}) { const sac = o.sacude || 0, PC = [-10 + sac, -13.5], tilt = -.13 + sac * .015, ax = rep3USK(tilt), nr = [-ax[1], ax[0]];
  return { PC, ax, nr, hl: 15, ry: 12, tilt, P: (s, v) => [PC[0] + ax[0] * s + nr[0] * v, PC[1] + ax[1] * s + nr[1] * v],
    loc: (x, y) => [(x - PC[0]) * ax[0] + (y - PC[1]) * ax[1], (x - PC[0]) * nr[0] + (y - PC[1]) * nr[1]] }; }
/* las espadas del acerico: s (a lo largo de la olla), a (inclinación desde la vertical), vis (hoja a la vista) */
const REP3_ACERICO_SK = [
  { s: -13.5, a: -1.12, t: 'vieja', vis: 6, sem: 1 }, { s: -10.5, a: -.7, t: 'lamento', vis: 8 }, { s: -6.5, a: -.4, t: 'vieja', vis: 7, sem: 2 },
  { s: -2, a: -.06, t: 'partecielos', vis: 11 }, { s: 2.5, a: .24, t: 'sinnombre', vis: 8 }, { s: 6.5, a: .55, t: 'vieja', vis: 6, sem: 4 }, { s: 9.5, a: .95, t: 'vieja', vis: 4, sem: 6 }];
function rep3PunoAcericoSK(O, e, tam) { const I = O.P(e.s, -O.ry + .6), u = [Math.sin(e.a + O.tilt), -Math.cos(e.a + O.tilt)]; return { I, u, A: [I[0] + u[0] * e.vis, I[1] + u[1] * e.vis] }; }
/* dónde está el puño de una espada con nombre (para que la pinza vaya a por ella) */
function rep3PunoSK(tipo, o = {}) { const O = rep3OllaSK(o), e = REP3_ACERICO_SK.find(q => q.t === tipo); if (!e) return [O.PC[0], O.PC[1] - 16]; const { A, u } = rep3PunoAcericoSK(O, e); return [A[0] + u[0] * 3, A[1] + u[1] * 3]; }
const REP3_OJOS_TEN_SK = {   /* encima del globo de 6 × 5: párpado (r, q) y pupila (k) */
  neutro: ['.rrrr.', '......', '...kk.', '...kk.', '......'], mira: ['......', '..kk..', '..kk..', '......', '......'], picaro: ['.rrrr.', 'rrrrrr', 'qqqqqq', '...kk.', '......'],
  contento: ['.rrrr.', 'rrrrrr', 'rkkkkr', 'k....k', '......'], sorpresa: ['......', '......', '..kk..', '......', '......'], parpadeo: ['.rrrr.', 'rrrrrr', 'rrrrrr', 'kkkkkk', '......'],
  abajo: ['.rrrr.', 'rrrrrr', '......', '..kk..', '..kk..'] };
function rep3TenazasSK(o = {}) {
  const C = repCuadroSK(128, 88, 50, 82) /* 128 de ancho: la espada que presenta (hasta 59 px por delante) cabe entera; con 100 salía cortada */, O = rep3OllaSK(o), b = o.dy || 0, dn = repClampSK(o.dentro || 0), ex = o.expr || o.expr0 || 'neutro';
  const faltan = rep3LisSK(o.faltan), CAR = 'SRrqQ', TRI = 'CCcdd', OLLA = 'LBbvV';
  const CC = [13 - dn * 15 + (o.sacude || 0) * .5, -20 + b + dn * 4];
  const pN = o.pN || { h: [27, -9 + b], a: -.25, abre: .15 }, pF = o.pF || { h: [23, -8 + b], a: -.1, abre: .1 };
  /* lo que queda dentro de la olla no se ve (salvo por la boca) */
  const oculto = (x, y) => { const [s, v] = O.loc(x, y); if (Math.abs(v) > O.ry + .5 || s < -O.hl - 6 || s > O.hl + .3) return false; const q = (s - O.hl) / 4.6, w = v / 11.2; return !(q * q + w * w <= 1 && s > O.hl - 4.6); };
  const recorta = g => { for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) if (g[y][x] !== '.' && oculto(x - g.ox, y - g.oy)) g[y][x] = '.'; };
  const capaCangrejo = (fn) => C.capa(g => { fn(g); if (dn > 0 || o.sacude) recorta(g); });
  /* la pinza: brazo de tres tramos desde el hombro, la palma (propodio), el dedo fijo abajo y el móvil arriba */
  const pinza = (sh, P, grande, lejos) => capaCangrejo(g => { const M = lejos ? 'rrqQQ' : CAR, u = rep3USK(P.a), sz = grande ? 1 : .7, h = P.h;
    const el = [(sh[0] + h[0]) / 2 + (grande ? 1 : 0), Math.max(sh[1], h[1]) + 2.5 * sz];
    repTuboSK(g, [sh, el, rep3EnSK(h, u, -2 * sz)], [2 * sz, 1.8 * sz, 1.7 * sz], M); repPonSK(g, el[0], el[1], lejos ? 'q' : 'c');
    const pc = rep3EnSK(h, u, 2.2 * sz); repElSK(g, pc[0], pc[1], 4.6 * sz, 3.4 * sz, M, { rot: P.a });
    for (const [s, n] of [[1, -1.4], [3, -1], [0, .8], [2.5, 1.2]]) { const q = rep3EnSK(pc, u, s * sz, n * sz); repSobreSK(g, q[0], q[1], lejos ? 'Q' : 'q', lejos ? 'rq' : 'Rr'); }
    const base = rep3EnSK(pc, u, 3.6 * sz, .8 * sz), up = rep3EnSK(pc, u, 3.2 * sz, -1.6 * sz), ab = (P.abre || 0) * .95;
    repTuboSK(g, [base, rep3EnSK(base, u, 3.6 * sz, .4), rep3EnSK(base, u, 5.6 * sz, -.3)], [1.4 * sz, 1.1 * sz, .5], M);
    const u2 = rep3USK(P.a - ab); repTuboSK(g, [up, rep3EnSK(up, u2, 3.8 * sz, -.3), rep3EnSK(up, u2, 6 * sz, .5)], [1.3 * sz, 1.1 * sz, .5], M);
    for (const [q, w] of [[rep3EnSK(base, u, 5.6 * sz, -.3), u], [rep3EnSK(up, u2, 6 * sz, .5), u2]]) repPonSK(g, q[0], q[1], 'k');
    if (grande) for (let s = 1; s < 4; s += 1.5) { const q = rep3EnSK(base, u, s, -1); repSobreSK(g, q[0], q[1], 'W'); }
    if (!lejos) { const q = rep3EnSK(pc, u, -1, -2); repSobreSK(g, q[0], q[1], 'S'); } });
  /* lo que lleva en la pinza grande, entre los dedos */
  const llevado = () => { if (!o.lleva || o.suelta) return; const P = pN, u = rep3USK(P.a), sz = 1, g0 = rep3EnSK(P.h, u, 6.2, -.4);
    if (REP3_ESP_SK[o.lleva]) capaCangrejo(g => { const a = o.llevaA ?? -1.75; const R = rep3EspadaDibSK(g, rep3EnSK(g0, rep3USK(a), 2.2), a, o.lleva, { viento: o.viento }); C.out.punta = R.punta; });
    else if (o.lleva === 'papelito') capaCangrejo(g => rep3PapelitoDibSK(g, g0[0] + 1, g0[1] + 4, 1));
    else if (o.lleva === 'gotas') capaCangrejo(g => { const n = o.n ?? 3; for (let i = 0; i < Math.min(n, 4); i++) rep3FrascoDibSK(g, g0[0] - 1 + i * 2.5 - (i > 1 ? 4 : 0), g0[1] + 3 - (i > 1 ? 4 : 0)); }); };
  /* 1 · lo de detrás: la pinza chica y las patas lejanas */
  const pata = (cad, pie, lejos, i) => capaCangrejo(g => { const kn = repRodillaSK(cad, pie, 8, 9, 1); repTuboSK(g, [cad, kn, pie], [1.7, 1.3, .55], lejos ? 'rqqQQ' : CAR);
    repSobreSK(g, kn[0], kn[1], lejos ? 'q' : 'c'); repPonSK(g, pie[0], pie[1], 'Q'); });
  const recoge = dn > .45, fase = o.fase;
  const pies = i => { if (recoge) return [CC[0] - 2 + i * 3, CC[1] + 5]; let p = [CC[0] - 8 + i * 7.5 + (o.sacude || 0) * .3, 0]; if (fase !== undefined) { const st = repPasoSK(fase + i * .33, 2, 2); p = [p[0] + st[0], st[1]]; } return p; };
  for (let i = 0; i < 3; i++) pata([CC[0] - 3 + i * 2.5, CC[1] + 3], repMasSK(pies(i), 2, -1), true, i);
  pinza([CC[0] + 1, CC[1] + 1], pF, false, true);
  /* 2 · la olla (cuerpo, culo redondo, la boca con su borde y su oscuridad) */
  C.capa(g => { const Pp = []; for (let i = 0; i <= 12; i++) { const a = Math.PI / 2 + i / 12 * Math.PI; Pp.push(O.P(-O.hl + Math.cos(a) * 2.6, Math.sin(a) * O.ry)); }
    Pp.push(O.P(O.hl, -O.ry), O.P(O.hl, O.ry)); repPolSK(g, Pp, OLLA, { cur: .9, l: .08 });
    /* aros del peltre y el veteado blanco */
    for (const s of [-8, 9]) for (let v = -O.ry + 1; v <= O.ry - 1; v += .5) { const q = O.P(s + Math.sin(v * .3) * .3, v); repSobreSK(g, q[0], q[1], v < -4 ? 'b' : 'v', 'Bbv'); }
    for (let i = 0; i < 46; i++) { const q = O.P(-O.hl - 3 + hsh(i, 11) * (2 * O.hl), -O.ry + 1 + hsh(i, 12) * (2 * O.ry - 2)); repSobreSK(g, q[0], q[1], hsh(i, 13) < .6 ? 'L' : 'B', 'Bbv'); }
    /* las abolladuras: media luna oscura con su brillo */
    for (const [s, v, r] of [[-4, -6, 3.2], [7, 5, 2.6], [-12, 3, 2.4]]) for (let a = -.4; a < 3.5; a += .25) { const q = O.P(s + Math.cos(a) * r, v + Math.sin(a) * r * .8); repSobreSK(g, q[0], q[1], a < 1.6 ? 'V' : 'L', 'LBbv'); }
    /* los desconchones (el hierro negro debajo del esmalte) */
    for (const [s, v, w] of [[-9, 7, 2], [3, -9, 1.6], [11, 2, 1.4], [-14, -4, 1.3], [5, 9, 1.2]]) for (let j = 0; j < 7; j++) { const q = O.P(s + (hsh(j, s) - .5) * w * 2, v + (hsh(j, v) - .5) * w * 1.6); repSobreSK(g, q[0], q[1], j < 2 ? 'X' : 'x', 'LBbvV'); }
    /* el asa (la que da a cámara), con sus remaches */
    for (const s of [-12, 7]) { const q = O.P(s, -O.ry + 2); repSobreSK(g, q[0], q[1], 'x'); repSobreSK(g, q[0] + 1, q[1], 'X'); }
    /* la boca: el borde blanco y lo oscuro de dentro */
    const Mo = O.P(O.hl, 0); repElSK(g, Mo[0], Mo[1], 6.6, O.ry + 1.2, 'MMmmX', { rot: O.tilt }); repElSK(g, Mo[0] + .8, Mo[1] + .3, 4.8, O.ry - .9, 'nnnnn', { rot: O.tilt, rim: false, borde: false });
    for (let v = -O.ry + 2; v < O.ry - 1; v += .5) { const q = O.P(O.hl - 3.6 + Math.abs(v) * .12, v); repSobreSK(g, q[0], q[1], 'x', 'n'); }
    for (const [v, c] of [[-O.ry - .6, 'X'], [O.ry + .6, 'X']]) { const q = O.P(O.hl - 1, v); repPonSK(g, q[0], q[1], c); } });
  /* la oreja de la olla (el asa de arriba, junto al borde) */
  C.capa(g => { const a = O.P(O.hl - 7, -O.ry + .5), c = O.P(O.hl - 2, -O.ry + .5); repTuboSK(g, [a, [a[0] + .5, a[1] - 3.5], [c[0] - .5, c[1] - 3.5], c], .75, 'MMmXX'); repPonSK(g, a[0], a[1], 'x'); repPonSK(g, c[0], c[1], 'x'); });
  /* 3 · el acerico: las espadas clavadas (las que se ha llevado la pinza, ya no) */
  C.capa(g => { const vib = o.sacude ? .06 : 0;
    for (const [i, e] of REP3_ACERICO_SK.entries()) { if (faltan.includes(e.t)) continue; const O2 = rep3OllaSK(o), ee = { ...e, a: e.a + (i % 2 ? vib : -vib) * (o.sacude || 0) }, { A, u } = rep3PunoAcericoSK(O2, ee);
      rep3EspadaDibSK(g, A, Math.atan2(-u[1], -u[0]), e.t, { vis: e.vis, semilla: e.sem }); }
    /* la lanza vieja que asoma por detrás, con su banderín */
    const I = O.P(-13, -O.ry + 1), u = rep3USK(-2.2 + O.tilt), T = [I[0] + u[0] * 21, I[1] + u[1] * 21]; repTuboSK(g, [I, T], .7, '5567');
    repPolSK(g, [[T[0] - 1, T[1] + 1], [T[0] + 1.5, T[1] - 3.5], [T[0] + 3, T[1] + 1]], '22344'); repLineaSK(g, T[0] - .5, T[1] + 3, T[0] - 6, T[1] + 4 + Math.sin((o.ant || 0) * 6) , 'H'); repLineaSK(g, T[0] - .5, T[1] + 4, T[0] - 5, T[1] + 5, 'h'); });
  /* 4 · el cangrejo: patas cercanas, cuerpo, ojos, antenas, sombrero y la pinza grande */
  if (dn < .98) {
    for (let i = 0; i < 3; i++) pata([CC[0] - 3 + i * 3.5, CC[1] + 4], pies(i + .5), false, i);
    capaCangrejo(g => { repElSK(g, CC[0], CC[1], 9.6, 7.4, CAR, { l: .1 }); repElSK(g, CC[0] + 1.5, CC[1] + 4.6, 7.2, 2.8, TRI, { rim: false });
      for (const [x, y] of [[-4, -4], [0, -5], [4, -3], [-6, -1], [2, -2], [-2, -2]]) repSobreSK(g, CC[0] + x, CC[1] + y, 'S', 'R'); for (const [x, y] of [[-3, 1], [3, 1], [6, -2], [-6, 2]]) repSobreSK(g, CC[0] + x, CC[1] + y, 'q', 'Rr');
      /* la boca, bajo el bigote */
      const by = Math.round(CC[1] + 3), bx = Math.round(CC[0] + 7);
      if (o.boca) repFilasSK(g, bx - 1, by - 1, ['NNN', 'NEN', 'NEN', '.N.']); else repFilasSK(g, bx - 1, by, ['NNN']); });
    /* el bigote de feriante (los maxilípedos, peinados hacia abajo) */
    capaCangrejo(g => { const x = CC[0] + 6, y = CC[1]; repTuboSK(g, [[x - 1, y], [x + 2.5, y + .5], [x + 4, y + 3]], [1.5, 1.2, .5], 'CCcdd'); repTuboSK(g, [[x + 2, y - .5], [x + 5, y], [x + 6.5, y + 2.5]], [1.4, 1.1, .5], 'CCcdd'); });
    /* las antenas, finas y nerviosas */
    capaCangrejo(g => { const a = o.ant || 0; for (const [d, L] of [[0, 12], [1.6, 10]]) { const r0 = [CC[0] + 7, CC[1] - 3], ph = Math.sin(a * REP3_TAU_SK + d) * 2.5;
      repLineaSK(g, r0[0], r0[1], r0[0] + 5, r0[1] - 6 + ph * .4, 'q'); repLineaSK(g, r0[0] + 5, r0[1] - 6 + ph * .4, r0[0] + L, r0[1] - 11 + ph, 'r'); } });
    /* los pedúnculos y los ojos (globos de 5 × 5 con su párpado) */
    const oj = o.ojos || 0, E = REP3_OJOS_TEN_SK[ex] || REP3_OJOS_TEN_SK.neutro, eye = (x0, x1, top) => capaCangrejo(g => { const base = [CC[0] + x0, CC[1] - 5], tip = [CC[0] + x1, CC[1] - top + oj];
      repTuboSK(g, [base, repEntreSK(base, tip, .55), tip], [1.5, 1.1, 1.1], CAR); const ex0 = Math.round(tip[0]) - 2, ey0 = Math.round(tip[1]) - 5;
      repFilasSK(g, ex0, ey0, ['.ZZZZ.', 'ZZZZZZ', 'ZZZZZZ', 'ZZZZZz', '.zzzz.']); repFilasSK(g, ex0, ey0, E); });
    eye(1, -1, 13);
    /* el canotier de paja, encajado detrás de los ojos */
    capaCangrejo(g => { const hx = CC[0] - 2.5, hy = CC[1] - 6; repElSK(g, hx, hy, 5.6, 1.4, 'PPpoo'); repPolSK(g, [[hx - 3.4, hy - .5], [hx - 3, hy - 4.2], [hx + 3.2, hy - 4.4], [hx + 3.6, hy - .5]], 'PPpoo', { cur: .5 });
      repLineaSK(g, hx - 3.4, hy - 1.6, hx + 3.6, hy - 1.8, 'H'); repLineaSK(g, hx - 3.4, hy - 1, hx + 3.6, hy - 1.2, 'h'); for (const dx of [-2, 0, 2]) repSobreSK(g, hx + dx, hy - 3.5, 'p', 'P'); repSobreSK(g, hx + 4.5, hy, 'o'); });
    eye(5, 5.5, 12);
  }
  pinza([CC[0] + 4, CC[1] + 2], pN, true, false);
  llevado();
  /* lo que asoma de la olla al rebuscar (fuera, delante de la boca) */
  if (o.trasto) C.capa(g => { const Mo = O.P(O.hl + 1, 0);
    if (o.trasto === 'bota') { repPolSK(g, [[Mo[0] - 1, Mo[1] - 6], [Mo[0] + 3, Mo[1] - 6], [Mo[0] + 3, Mo[1] - 1], [Mo[0] + 8, Mo[1]], [Mo[0] + 8, Mo[1] + 3], [Mo[0] - 1, Mo[1] + 3]], '55667', { cur: .6 }); repLineaSK(g, Mo[0] - 1, Mo[1] + 3, Mo[0] + 8, Mo[1] + 3, '7'); }
    else if (o.trasto === 'cucharon') { repTuboSK(g, [[Mo[0] - 1, Mo[1] - 3], [Mo[0] + 9, Mo[1] - 10]], .7, '22344'); repElSK(g, Mo[0] + 10.5, Mo[1] - 11, 2.4, 1.8, '12234'); }
    else { repLineaSK(g, Mo[0], Mo[1] + 1, Mo[0] + 9, Mo[1] - 2, '{'); for (let i = 1; i < 8; i += 2) { repLineaSK(g, Mo[0] + i, Mo[1], Mo[0] + i + 1, Mo[1] - 3, '{'); repLineaSK(g, Mo[0] + i, Mo[1] + 1, Mo[0] + i - 1, Mo[1] + 4, '{'); }
      repPolSK(g, [[Mo[0] + 8, Mo[1] - 3], [Mo[0] + 12, Mo[1] - 5], [Mo[0] + 12, Mo[1] + 1]], '||{{}'); } });
  /* el destello de la espada que enseña */
  if (o.brillo && C.out.punta) C.capa(g => { const p = C.out.punta, q = repEntreSK(p, pN.h, .3), r = o.brillo % 2 ? 2 : 3; repLineaSK(g, q[0] - r, q[1], q[0] + r, q[1], '+'); repLineaSK(g, q[0], q[1] - r, q[0], q[1] + r, '+'); repPonSK(g, q[0], q[1], '8'); }, null, null);
  /* los puntos de enganche (en px de dibujo; rep3SerSK los pasa al mundo) */
  const u = rep3USK(pN.a); C.out.pinza = rep3EnSK(pN.h, u, 6.2, -.4); C.out.pinzaF = rep3EnSK(pF.h, rep3USK(pF.a), 4.5); C.out.boca = [CC[0] + 7, CC[1] + 3];
  C.out.olla = O.P(O.hl + 2, 2); C.out.ojo = [CC[0] + 5, CC[1] - 15];
  return C.out;
}
/* las poses que dependen de qué espada (o.espada): saca (k = 0…6) y muestra */
function rep3TenPoseSK(o = {}) {
  if (o.pose !== 'saca' && o.pose !== 'muestra') return rep3TenazasSK(o);
  const T = o.espada || 'partecielos', k = o.pose === 'muestra' ? 5 + (o.k || 0) : (o.k || 0), q = { ...o }, fal = rep3LisSK(o.faltan);
  const presenta = (b) => { Object.assign(q, { pN: { h: [28, -21 + b], a: -.35, abre: 0 }, pF: { h: [24, -21 + b], a: -1.3, abre: 1 }, lleva: T, llevaA: T === 'ganga' ? -.55 : -.3, dy: b, ant: k / 3 });
    if (q.expr0 === undefined) q.expr0 = T === 'ganga' ? 'neutro' : 'contento'; };
  const quita = () => { q.faltan = [...new Set(fal.concat(T))].join(','); };
  if (T === 'ganga') {
    const Mo = rep3OllaSK(q).P(15, -1), atras = Math.PI - .13;
    if (k === 0) Object.assign(q, { dentro: .62, pN: { h: [Mo[0] - 3, Mo[1] - 1], a: 0, abre: 0 }, lleva: T, llevaA: atras, expr0: 'abajo' });
    else if (k === 1) Object.assign(q, { dentro: .3, pN: { h: [Mo[0] + 2, Mo[1] - 2], a: -.1, abre: 0 }, lleva: T, llevaA: atras + .1, expr0: 'abajo' });
    else if (k === 2) Object.assign(q, { pN: { h: [22, -16], a: -.3, abre: 0 }, lleva: T, llevaA: 2.6, expr0: 'neutro' });
    else if (k === 3) Object.assign(q, { pN: { h: [22, -30], a: -1.4, abre: 0 }, pF: { h: [21, -15], a: -.5, abre: .5 }, lleva: T, llevaA: -1.5, dy: -1 });
    else presenta(k === 5 ? -1 : 0);
    return rep3TenazasSK(q);
  }
  const H = rep3PunoSK(T, q), up = -.7, u = rep3USK(up);
  if (k <= 1) Object.assign(q, { pN: { h: [H[0] - u[0] * 6.2, H[1] - u[1] * 6.2], a: up, abre: k ? 0 : .85 }, pF: { h: [21, -12], a: -.3, abre: .3 }, ojos: -1, expr0: 'mira' });
  else if (k === 2) { quita(); Object.assign(q, { pN: { h: [H[0] - u[0] * 6.2 + 1, H[1] - u[1] * 6.2 - 9], a: up, abre: 0 }, lleva: T, llevaA: 1.45, ojos: -2, expr0: 'mira' }); }
  else if (k === 3) { quita(); Object.assign(q, { pN: { h: [21, -32], a: -1.5, abre: 0 }, pF: { h: [22, -14], a: -.6, abre: .6 }, lleva: T, llevaA: -1.55, dy: -1, ojos: -1 }); }
  else { quita(); presenta(k === 5 ? -1 : 0); if (k >= 4 && k <= 5) q.brillo = k - 3; }
  return rep3TenazasSK(q);
}
const REP3_ANIM_TEN_SK = {
  reposo: [{ ant: .1 }, { ant: .35, pN: { h: [27, -9], a: -.25, abre: .35 } }, { ant: .6, dy: -1 }, { ant: .85, dy: -1, expr0: 'parpadeo' }],
  hablar: [
    { pN: { h: [24, -13], a: -.2, abre: .2 }, pF: { h: [20, -10], a: 0, abre: .1 }, ant: 0, boca: 1 },
    { pN: { h: [25, -24], a: -1.2, abre: .9 }, pF: { h: [22, -16], a: -.6, abre: .6 }, dy: -1, ant: .25 },
    { pN: { h: [27, -19], a: -.5, abre: .1 }, pF: { h: [19, -12], a: -.2, abre: .3 }, ant: .5, boca: 1, expr0: 'contento' },
    { pN: { h: [23, -27], a: -1.5, abre: .7 }, pF: { h: [24, -19], a: -1, abre: .8 }, dy: -1, ant: .75, ojos: -1 },
    { pN: { h: [28, -15], a: -.1, abre: .6 }, pF: { h: [20, -11], a: 0, abre: 0 }, boca: 1, expr0: 'picaro' },
    { pN: { h: [25, -21], a: -.9, abre: .2 }, pF: { h: [23, -14], a: -.4, abre: .5 }, dy: -1, ant: .3 }],
  saca: repN8(7, i => ({ pose: 'saca', k: i })),
  muestra: [{ pose: 'muestra', k: 0 }, { pose: 'muestra', k: 1 }],
  rebusca: [{ dentro: .25, pN: { h: [20, -22], a: -1.2, abre: .6 }, expr0: 'picaro' }, { dentro: .6, pN: { h: [12, -16], a: -.6, abre: .2 } },
    ...repN8(8, i => ({ dentro: .82, sacude: i % 2 ? -1 : 1, trasto: [null, 'bota', null, 'cucharon', null, 'raspa', null, null][i], pN: { h: [8, -12 + (i % 2) * 3], a: -.3, abre: i % 2 } })),
    { dentro: .7, pN: { h: [12, -14], a: -.2, abre: 0 } }, { dentro: .62, pN: { h: [12, -15], a: 0, abre: 0 }, expr0: 'abajo' }],
  da: [{ pN: { h: [21, -15], a: -.3, abre: 0 } }, { pN: { h: [27, -16], a: -.1, abre: 0 }, expr0: 'contento' }, { pN: { h: [32, -17], a: 0, abre: 0 }, expr0: 'contento' },
    { pN: { h: [32, -17], a: 0, abre: .85 }, suelta: 1, expr0: 'contento' }],
  cobra: [{ pN: { h: [30, -15], a: 0, abre: .9 } }, { pN: { h: [31, -15], a: 0, abre: 0 }, lleva: 'gotas', expr0: 'picaro' }, { pN: { h: [25, -20], a: -.9, abre: 0 }, lleva: 'gotas' },
    { pN: { h: [24, -12], a: Math.PI, abre: 0 }, lleva: 'gotas', boca: 1, expr0: 'picaro' }, { pN: { h: [24, -12], a: Math.PI, abre: 0 }, lleva: 'gotas', expr0: 'contento' },
    { pN: { h: [8, -32], a: -2.2, abre: .9 }, ojos: -1, expr0: 'contento' }, { expr0: 'contento' }],
  andar: repN8(6, i => ({ fase: i / 6, dy: [0, -1, 0, 0, -1, 0][i], ant: i / 6 })) };
/* =====================================================================
   LA PATRONA · escarabaja pelotera, jefa de la caravana: de pie, ancha y negra con reflejos de bronce verde, cabeza de pala
   con dientes y un cuernecito, gafas de arena de latón sobre los ojos, pañuelo ocre al cuello, cinturón con frasquitos de agua.
   Cuatro brazos: los de delante (con sus dientes de pelotera) hacen el trabajo; los de en medio, en jarras. ~48 px.
   Opciones de cuadro: dy, rot (se inclina desde los pies: empujar), fase (los pies), bN / bF (brazos de delante: [hombro, codo,
   mano]), jarras (false: los brazos de en medio sueltos), lleva ('abaco' | 'sello' | 'frasco'), cuentas (0…5: cuántas bolas del
   ábaco ha pasado), sellaK (0 arriba … 1 golpe), expr/expr0, boca, viento (fase de las puntas del pañuelo).
   ===================================================================== */
const REP3_PAL_PATRONA_SK = { ...REP3_PAL_UTIL_SK,
  E: [170, 214, 168], A: [98, 136, 112], a: [50, 66, 66], e: [32, 40, 48], z: [16, 20, 28],           /* el caparazón: negro con bronce verde */
  D: [84, 76, 74], d: [52, 46, 48], h: [30, 26, 30],                                                 /* patas */
  O: [240, 178, 76], o: [196, 126, 46], R: [204, 62, 52], r: [140, 40, 40],                          /* el pañuelo */
  T: [150, 98, 58], t: [104, 66, 40], y: [64, 40, 28], Y: [252, 216, 112],                           /* cinturón y hebilla */
  B: [238, 198, 102], b: [168, 126, 50], G: [184, 236, 210], g: [100, 176, 156], n: [52, 110, 102],  /* las gafas */
  k: [20, 16, 20], Z: [255, 255, 255], N: [70, 24, 30], M: [160, 60, 60],
  W: [196, 140, 80], w: [150, 100, 56], v: [96, 62, 36], s: [200, 40, 46], S: [120, 24, 30] };      /* el ábaco y el sello */
const REP3_OJOS_PAT_SK = { neutro: ['nnn', 'gkk', 'Gkk'], abajo: ['nnn', 'nnn', 'gkk'], sorpresa: ['GGg', 'Gkg', 'gGg'], parpadeo: ['nnn', 'nnn', 'kkk'], mira: ['gkk', 'gkk', 'GGg'], seco: ['nnn', 'gkk', 'Gkk'] };
function rep3PatronaSK(o = {}) {
  const C = repCuadroSK(86, 78, 40, 72), b = o.dy || 0, ex = o.expr || o.expr0 || 'neutro', rot = o.rot || 0, ca = Math.cos(rot), sa = Math.sin(rot);
  const T = p => { const x = p[0], y = p[1] + b; return [x * ca - y * sa, x * sa + y * ca]; }, TT = P => P.map(T);
  const ELY = 'EAaez', PAT = 'DDdhh', PAT2 = 'ddhhh';
  /* las patas de atrás (de pie): cadera, rodilla, pie; con espinas */
  let aN = [5, 0], aF = [-4, 0]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, 3.5, 2.5), p2 = repPasoSK(o.fase + .5, 3.5, 2.5); aN = [4 + p1[0], p1[1]]; aF = [-4 + p2[0], p2[1]]; }
  if (rot) { aN = [aN[0] - 6, aN[1]]; aF = [aF[0] - 9, aF[1]]; }
  const pierna = (h, a, lejos) => C.capa(g => { const H = T(h), kn = repRodillaSK(H, a, 8, 9, 1); repTuboSK(g, [H, kn, a], [2.4, 1.8, 1], lejos ? PAT2 : PAT);
    for (const k of [.35, .65]) { const q = repEntreSK(kn, a, k); repPonSK(g, q[0] - 1.5, q[1], lejos ? 'h' : 'd'); } repFilasSK(g, a[0] - 1, a[1], [lejos ? 'hhh' : 'ddh']); });
  pierna([-4, -13], aF, true);
  /* los brazos: [hombro, codo, mano]; los de delante, con dientes de pelotera en el antebrazo */
  const brazo = (B, lejos, dientes) => C.capa(g => { const P = TT(B); repTuboSK(g, P, [1.7, 1.5, 1.3], lejos ? PAT2 : PAT);
    if (dientes) { const u = [P[2][0] - P[1][0], P[2][1] - P[1][1]], L = Math.hypot(u[0], u[1]) || 1; for (const k of [.3, .6, .9]) { const q = repEntreSK(P[1], P[2], k); repPonSK(g, q[0] + u[1] / L * 2, q[1] - u[0] / L * 2, lejos ? 'h' : 'd'); } }
    repElSK(g, P[2][0], P[2][1], 1.6, 1.4, lejos ? PAT2 : PAT, { l: .2 }); });
  const lleva = o.lleva, ab = lleva === 'abaco';
  let bF = o.bF || [[6, -34], [12, -30], [9, -27]], bN = o.bN || [[9, -33], [14, -28], [8, -26]];
  if (ab) { bF = [[6, -34], [11, -27], [12, -28]]; }
  const jarras = o.jarras !== false && !rot;
  /* el brazo de en medio lejano (en jarras) y el de delante lejano */
  C.capa(g => { const P = jarras ? TT([[5, -29], [-1, -25], [3, -21]]) : TT([[5, -29], [8, -22], [11, -18]]); repTuboSK(g, P, [1.5, 1.3, 1.2], PAT2); });
  brazo(bF, true, true);
  /* el ábaco, sujeto por la mano lejana (detrás de la de cerca) */
  if (ab) C.capa(g => { const m = T([12, -28]), x0 = Math.round(m[0]) - 1, y0 = Math.round(m[1]) - 5, n = o.cuentas || 0;
    repFilasSK(g, x0, y0, ['WWWWWWWWWWWWWW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'wwwwwwwwwwwwww']);
    [['$', '%'], ['*', '_'], ['9', '0']].forEach(([c, c2], j) => { const y = y0 + 2 + j * 2; repLineaSK(g, x0 + 2, y, x0 + 11, y, 'v');
      const pasa = Math.max(0, Math.min(4, n - j * 2)); for (let i = 0; i < 4; i++) { const x = i < pasa ? x0 + 11 - i * 1.2 - (pasa - 1 - i) * .2 : x0 + 2 + i * 1.2; repPonSK(g, x, y, c); repPonSK(g, x, y + 1, c2); } }); });
  pierna([3, -13], aN, false);
  /* el cuerpo: élitros (con su costura y sus estrías), el pronoto brillante */
  C.capa(g => { const c = T([0, -22]); repElSK(g, c[0], c[1], 10.5, 12.5, ELY, { rot, l: .05 });
    for (let y = -32; y <= -11; y++) { const q = T([1.5 + (y + 22) * .06, y]); repSobreSK(g, q[0], q[1], 'z', ELY); repSobreSK(g, q[0] - 1, q[1], 'E', 'Aa'); }
    for (const x of [-7, -4, 5, 8]) for (let y = -30; y <= -13; y += 1) if ((y + x) % 3) { const q = T([x + (y + 22) * .03 * Math.sign(x), y]); repSobreSK(g, q[0], q[1], 'e', 'Aa'); }
    const p = T([2, -34]); repElSK(g, p[0], p[1], 9.5, 6, ELY, { rot, l: .2 }); for (const [x, y] of [[-3, -37], [-1, -38], [0, -36]]) { const q = T([x, y]); repSobreSK(g, q[0], q[1], 'E', 'A'); } });
  /* el cinturón, la hebilla y los frasquitos */
  C.capa(g => { for (let x = -11; x <= 11; x++) { const yy = -19 + Math.round(x * .08), q = T([x, yy]), r = T([x, yy + 1]), u = T([x, yy + 2]); if (Math.abs(x) < 11 - (x < 0 ? 1 : 0)) { repPonSK(g, q[0], q[1], 'T'); repPonSK(g, r[0], r[1], 't'); repPonSK(g, u[0], u[1], 'y'); } }
    const h = T([7, -19]); repFilasSK(g, Math.round(h[0]) - 1, Math.round(h[1]) - 1, ['YYYY', 'Yt.Y', 'YYYY']); });
  C.capa(g => { for (const x of (lleva === 'frasco' && o.quedan !== undefined ? [-7, -3, 1].slice(0, o.quedan) : [-7, -3, 1])) { const q = T([x, -11]); rep3FrascoDibSK(g, q[0], q[1]); } });
  /* el pañuelo al cuello, con el nudo y las puntas al viento (detrás) */
  C.capa(g => { const v = o.viento || 0, nu = T([-6, -39]);
    for (const [d, L] of [[0, 7], [1.7, 5]]) { const w = Math.sin(v * REP3_TAU_SK + d) * 1.5; repPolSK(g, [nu, T([-6 - L, -37 + w + d]), T([-6 - L + 1, -35 + w + d]), T([-5, -37])], 'OOoor', { cur: .5 }); }
    repElSK(g, nu[0], nu[1], 2, 1.6, 'OOoor', { l: .2 });
    for (let x = -6; x <= 9; x++) { const q = T([x, -40 + Math.round(Math.abs(x - 2) * .1)]); repTuboSK(g, [q, [q[0], q[1] + 2]], .8, 'OOoor', { rim: false }); if ((x + 20) % 4 === 0) { repPonSK(g, q[0], q[1], 'R'); repPonSK(g, q[0], q[1] + 1, 'r'); } } });
  /* la cabeza: pala con dientes, cuernecito, gafas, ojos y la boca */
  C.capa(g => { const c = T([7, -44]); repElSK(g, c[0], c[1], 7.5, 5.6, ELY, { rot, l: .15 });
    /* la pala (clípeo): un abanico plano delante, con sus dientes */
    repPolSK(g, TT([[4, -48], [13, -47], [16, -44], [14, -42], [6, -43]]), ELY, { cur: .5, l: .3 });
    for (const x of [8, 11, 14]) { const q = T([x, -48 + (x - 8) * .3]); repPonSK(g, q[0], q[1] - 1, 'a'); }
    repTuboSK(g, TT([[6, -49], [5, -52], [3, -53]]), [1.1, .8, .4], ELY);
    /* la boca, bajo la pala */
    const m = T([12, -40]); if (o.boca) repFilasSK(g, Math.round(m[0]) - 1, Math.round(m[1]), ['NNN', 'NMN']); else repFilasSK(g, Math.round(m[0]) - 1, Math.round(m[1]), ['zNz']);
    /* las gafas de arena: correa, dos aros de latón y los cristales verdes con los ojos detrás */
    for (let x = 0; x <= 13; x++) { const q = T([x, -45 + Math.round(Math.abs(x - 7) * .1)]); repSobreSK(g, q[0], q[1], x < 4 ? 'y' : 't', ELY); }
    const E = REP3_OJOS_PAT_SK[ex] || REP3_OJOS_PAT_SK.neutro;
    for (const [x, near] of [[5, 0], [11, 1]]) { const q = T([x, -45]), X = Math.round(q[0]) - 2, Y = Math.round(q[1]) - 2;
      repFilasSK(g, X, Y, near ? ['.BBB.', 'B...b', 'B...b', 'B...b', '.bbb.'] : ['.bb.', 'b..b', 'b..b', 'b..b', '.bb.']);
      repFilasSK(g, X + 1, Y + 1, near ? E : E.map(r => r.slice(1))); if (ex !== 'parpadeo') repPonSK(g, X + 1, Y + 1, 'Z'); } });
  /* el brazo de en medio cercano (en jarras) */
  C.capa(g => { const P = jarras ? TT([[8, -29], [13, -25], [9, -21]]) : TT([[8, -29], [12, -22], [15, -18]]); repTuboSK(g, P, [1.6, 1.4, 1.3], PAT); repElSK(g, P[2][0], P[2][1], 1.5, 1.3, PAT); });
  /* el brazo de delante cercano y lo que lleva */
  brazo(bN, false, true);
  const mN = T(bN[2]);
  if (lleva === 'sello') C.capa(g => { const k = o.sellaK ?? 0, m = mN; repTuboSK(g, [[m[0], m[1] - 3], [m[0], m[1] + 1]], .9, 'WWwvv'); repElSK(g, m[0], m[1] - 3.5, 1.8, 1.5, 'WWwvv', { l: .3 });
    repFilasSK(g, Math.round(m[0]) - 2, Math.round(m[1]) + 2, ['vvvvv', 'sssss', 'SSSSS']); C.out.sello = [m[0], m[1] + 5];
    if (k >= 1) for (const [dx, dy] of [[-5, 3], [5, 3], [-4, 0], [4, 0]]) repPonSK(g, m[0] + dx, m[1] + dy + 2, 'Z'); });
  if (lleva === 'frasco' && !o.suelta) C.capa(g => rep3FrascoDibSK(g, mN[0] + 1, mN[1] + 2));
  C.out.mano = [mN[0] + 1, mN[1] + 1]; C.out.manoF = T(bF[2]); C.out.boca = T([12, -40]); C.out.frasco = [mN[0] + 1, mN[1] + 2]; C.out.abaco = T([18, -29]);
  C.out.bola = T([17, -26]);
  return C.out;
}
const REP3_ANIM_PAT_SK = {
  reposo: [{}, { dy: -1 }, { dy: -1 }, { expr0: 'parpadeo' }],
  hablar: [{ boca: 1 }, { bN: [[9, -33], [15, -31], [17, -35]] }, { boca: 1, bN: [[9, -33], [15, -31], [18, -34]] }, {}],
  abaco: repN8(6, i => ({ lleva: 'abaco', cuentas: i, expr0: 'abajo', bN: [[9, -33], [13, -29], [12 + [8, 7, 6, 8, 7, 6][i] - 2, -27 + [0, 0, 0, 2, 2, 2][i] - 0]] })),
  sella: [{ lleva: 'sello', sellaK: 0, bN: [[9, -33], [14, -36], [13, -41]] }, { lleva: 'sello', sellaK: 0, dy: -1, bN: [[9, -34], [13, -40], [12, -46]] },
    { lleva: 'sello', sellaK: 1, dy: 1, bN: [[9, -32], [16, -28], [18, -25]] }, { lleva: 'sello', sellaK: .9, bN: [[9, -32], [16, -28], [18, -25]] }, { lleva: 'sello', sellaK: .5, bN: [[9, -33], [16, -30], [18, -29]] }],
  da: [{ lleva: 'frasco', quedan: 3, suelta: 1, bN: [[9, -33], [12, -25], [6, -16]], expr0: 'abajo' }, { lleva: 'frasco', quedan: 2, bN: [[9, -33], [13, -27], [9, -20]] },
    { lleva: 'frasco', quedan: 2, bN: [[9, -33], [16, -30], [21, -30]] }, { lleva: 'frasco', quedan: 2, suelta: 1, bN: [[9, -33], [16, -30], [21, -29]] }],
  empuja: repN8(8, i => ({ rot: .42, fase: i / 8, jarras: false, dy: [0, 1, 1, 0, 0, 1, 1, 0][i], bN: [[9, -33], [15, -31], [19, -29]], bF: [[6, -34], [12, -32], [17, -33]] })),
  andar: repN8(8, i => ({ fase: i / 8, dy: [0, -1, -1, 0, 0, -1, -1, 0][i] })) };
/* =====================================================================
   LOS ESCARABAJOS DE LA CARAVANA (escarabajo1…4: cobre, verdín, acero y oro viejo) · de perfil, 22 px de largo, con ojos grandes.
   Opciones de cuadro: fase (las patas), dy, expr ('neutro' | 'esfuerzo' | 'miedo' | 'parpadeo'), empuja (las patas de delante en la
   bola), sudor (gotas), compra (1: un hatillo con la compra a la espalda: los extras del mercado).
   ===================================================================== */
const REP3_METALES_SK = {
  escarabajo1: { E: [255, 204, 160], A: [218, 132, 86], a: [164, 86, 54], e: [106, 52, 38], z: [62, 28, 26] },
  escarabajo2: { E: [196, 242, 206], A: [98, 178, 142], a: [52, 122, 102], e: [30, 78, 72], z: [18, 44, 46] },
  escarabajo3: { E: [206, 224, 255], A: [112, 142, 204], a: [66, 90, 152], e: [40, 54, 102], z: [22, 28, 62] },
  escarabajo4: { E: [255, 238, 156], A: [212, 172, 72], a: [152, 114, 42], e: [98, 70, 30], z: [58, 40, 20] } };
const REP3_PAL_ESC_BASE_SK = { ...REP3_PAL_UTIL_SK, D: [92, 80, 78], d: [58, 50, 52], h: [32, 28, 32], Z: [255, 255, 255], k: [20, 16, 22], S: [170, 226, 255], s: [90, 160, 220],
  B: [226, 196, 140], b: [176, 140, 88], c: [120, 90, 56], V: [110, 190, 80], v: [60, 130, 50], F: [244, 160, 90], f: [200, 100, 60] };
function rep3EscarabajoSK(o = {}, V = 'escarabajo1') {
  const C = repCuadroSK(50, 36, 24, 32), b = o.dy || 0, ex = o.expr || o.expr0 || 'neutro', MET = 'EAaez', PAT = 'DDdhh', PAT2 = 'ddhhh';
  const f = o.fase ?? 0, corre = !!o.corre;
  const pata = (hx, fase, lejos, del) => C.capa(g => { const H = [hx, -5 + b]; let A;
    if (del && o.empuja) A = [17 + (lejos ? 1 : 0) - repPasoSK(fase, 1, 1)[1], -6 - (lejos ? 3 : 0) + b];
    else { const p = repPasoSK(fase, corre ? 4 : 3, corre ? 3 : 2); A = [hx + (del ? 4 : hx < 0 ? -4 : 0) + p[0], -p[1]]; }
    const kn = repRodillaSK(H, A, 4.5, 5.5, del ? -1 : 1); repTuboSK(g, [H, kn, A], [1.1, .8, .5], lejos ? PAT2 : PAT); });
  pata(-6, f + .5, true, false); pata(0, f, true, false); pata(6, f + .5, true, true);
  /* el hatillo de la compra, detrás del lomo */
  if (o.compra) C.capa(g => { repElSK(g, -4, -17 + b, 5.5, 4, 'BBbcc', { l: .2 }); repTuboSK(g, [[-1, -20 + b], [2, -26 + b]], [1, .6], 'VVvvv'); repFilasSK(g, -7, -22 + b, ['FFf', '.Ff']); repLineaSK(g, -8, -15 + b, 1, -15 + b, 'c'); });
  /* el cuerpo: élitros abombados, pronoto y cabeza con su pala dentada */
  C.capa(g => { repElSK(g, -2, -10 + b, 9.5, 7, MET, { l: .05 });
    for (let x = -10; x <= 6; x++) { repSobreSK(g, x, -14 + b + Math.round(Math.abs(x + 2) * .12), 'E', 'Aa'); }
    for (let x = -9; x <= 5; x += 2) repSobreSK(g, x, -8 + b, 'e', 'Aa');
    repElSK(g, 7.5, -9 + b, 4, 4.8, MET, { l: .25 }); repSobreSK(g, 6, -12 + b, 'E', 'Aa');
    repElSK(g, 12, -7 + b, 4, 3.4, MET, { l: .15 }); for (const [x, y] of [[15, -5], [16, -6]]) repPonSK(g, x, y + b, 'e');
    repTuboSK(g, [[13, -9 + b], [15, -13 + b], [17, -14 + b]], [.6, .5, .5], 'DDdhh'); repElSK(g, 17.5, -14.5 + b, 1.3, 1.1, 'DDdhh');
    /* el ojo grande */
    const X = 10, Y = -11 + b, E = { neutro: ['.ZZZ.', 'ZZZkk', 'ZZZkk', '.ZZZ.'], esfuerzo: ['.....', 'kkkkk', 'ZZZkk', '.ZZZ.'], miedo: ['.ZZZ.', 'ZZZZZ', 'ZZkZZ', '.ZZZ.'], parpadeo: ['.....', '.....', 'kkkkk', '.....'] }[ex] || ['.ZZZ.', 'ZZZkk', 'ZZZkk', '.ZZZ.'];
    repFilasSK(g, X, Y, E); if (ex === 'neutro') repPonSK(g, X + 3, Y + 1, 'Z');
    if (ex === 'esfuerzo' || ex === 'miedo') repPonSK(g, 13, -4 + b, 'k'); });
  pata(-5, f, false, false); pata(1, f + .5, false, false); pata(7, f, false, true);
  /* las gotas de sudor (con miedo o con esfuerzo) */
  if (o.sudor) C.capa(g => { const s = o.sudor | 0; for (const [x, y] of [[8, -17], [5, -20], [11, -19]].slice(0, 1 + (s % 3))) repFilasSK(g, x - (s % 2), y + b, ['.S.', 'SSs', '.s.']); });
  C.out.cabeza3 = [12, -7 + b]; C.out.boca = [15, -5 + b];
  return C.out; }
const REP3_ANIM_ESC_SK = {
  reposo: [{}, { dy: -1 }, { dy: -1 }, { expr0: 'parpadeo' }],
  andar: repN8(6, i => ({ fase: i / 6, dy: [0, -1, 0, 0, -1, 0][i] })),
  rueda: repN8(8, i => ({ fase: i / 8, empuja: 1, expr0: 'esfuerzo', dy: [0, 0, 1, 0, 0, 0, 1, 0][i] })),
  desbandada: repN8(6, i => ({ fase: i / 6, corre: 1, expr0: 'miedo', sudor: 1 + (i % 3), dy: [0, -2, -1, 0, -2, -1][i] })),
  susto: [{ expr0: 'miedo', dy: -3, sudor: 1 }, { expr0: 'miedo', dy: -2, sudor: 2 }] };

/* =====================================================================
   LAS BOLAS · tinajas envueltas en barro seco y atadas con soga. rep3BolaSK(put_, t, x, y, z, o): o.r (radio en px de SKI, de serie
   18; 6…30), o.giro (radianes, de 1/16 de vuelta en 1/16; de serie rueda con x: giro = x / r), o.semilla (grietas y bocas de tinaja), o.rota (la bola rota:
   cáscara abierta, tinajas rotas y el agua oscureciendo la arena), o.compra (bolita de mercado, r 7). Dibuja con los pies en (x, y, z).
   ===================================================================== */
const REP3_PAL_BOLA_SK = { ...REP3_PAL_UTIL_SK, L: [246, 208, 152], l: [214, 164, 104], m: [176, 122, 74], j: [128, 84, 52], J: [84, 52, 36],
  T: [196, 116, 70], t: [150, 82, 50], u: [98, 52, 36], Q: [52, 32, 30], C: [232, 210, 150], c: [184, 156, 96], o: [128, 102, 64],
  W: [118, 160, 186], w: [80, 116, 146], A: [170, 214, 236], P: [232, 212, 120], p: [182, 150, 70] };
function rep3BolaDibSK(o = {}) {
  const r = Math.max(6, Math.min(30, Math.round(o.r || 18))), C = repCuadroSK(2 * r + 22, 2 * r + 10, r + 11, 2 * r + 6), a = (o.giro || 0) * REP3_TAU_SK / 16, s = o.semilla || 0, CL = 'LLmjJ';
  const rot = (u, v) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)], cy = -r;
  if (o.rota) {
    /* el agua derramada: una mancha oscura en la arena */
    C.capa(g => { repElSK(g, 2, -1, r * 1.3, 2.2, ' WwwQ', { rim: false }); repElSK(g, -r * .7, 0, r * .5, 1.4, ' Wwww', { rim: false }); }, null, null);
    /* la media cáscara de atrás, abierta como un huevo, con el borde mellado */
    C.capa(g => { repFormaSK(g, -r - 1, cy - r, r + 1, 0, (x, y) => { const dx = x / r, dy = (y - cy) / r; if (dx * dx + dy * dy > 1) return null;
      const borde = cy - r * .15 + Math.round(Math.sin(x * 1.7 + s) * 2 + Math.sin(x * .6 + s * 3) * 2); if (y < borde) return null; return [dx, dy]; }, CL);
      repElSK(g, 0, cy - r * .1 + 2, r * .8, r * .18, 'jjJJQ', { rim: false }); });
    /* las tinajas rotas: dos medias tinajas y los cascos */
    C.capa(g => { repTuboSK(g, [[-r * .5, -4], [-r * .5 + 5, -9]], [3.5, 2.5], 'TTtuu'); repElSK(g, -r * .5 + 6, -10, 1.6, 1.2, 'uuuQQ', { rim: false });
      repPolSK(g, [[r * .3, -1], [r * .3 + 7, -1], [r * .3 + 6, -5], [r * .3 + 2, -7]], 'TTtuu'); repSobreSK(g, r * .3 + 4, -4, 'Q');
      for (let i = 0; i < 6; i++) { const x = Math.round((repHashSK(i, s) - .5) * r * 2.2), w = 1 + (i % 2); repFilasSK(g, x, -1 - (i % 2), i % 3 ? ['m'.repeat(w + 1), 'j'.repeat(w)] : ['t'.repeat(w), 'u'.repeat(w + 1)]); }
      for (const [x, y] of [[-r * .2, -2], [r * .05, -1], [r * .6, -2]]) repFilasSK(g, Math.round(x), y, ['A', 'W']); });
    /* un trozo de cáscara suelto delante y la soga rota */
    C.capa(g => { repPolSK(g, [[-r - 6, 0], [-r + 1, 0], [-r - 1, -4], [-r - 5, -3]], CL); repLineaSK(g, r * .7, -2, r + 6, -1, 'c'); repLineaSK(g, r + 6, -1, r + 8, -3, 'c'); repPonSK(g, r + 8, -3, 'C'); });
    C.out.bola = [0, cy]; return C.out;
  }
  /* la bola: barro seco con luz de arriba */
  C.capa(g => { repElSK(g, 0, cy, r, r, CL, { l: .05 });
    /* grietas (fijas a la bola: giran con ella) */
    for (let i = 0; i < 4; i++) { const an = repHashSK(i, s) * REP3_TAU_SK, L = r * (.3 + repHashSK(i + 5, s) * .25), R0 = r * (.35 + repHashSK(i + 9, s) * .4);
      let p = [Math.cos(an) * R0, Math.sin(an) * R0]; for (let k = 0; k < L; k++) { const q = rot(p[0], p[1]); repSobreSK(g, q[0], cy + q[1], 'J', 'Lmlj');
        p = [p[0] + Math.cos(an + 1.2 + Math.sin(k * 1.3 + i) * .9), p[1] + Math.sin(an + 1.2 + Math.sin(k * 1.3 + i) * .9)]; } }
    /* la soga: dos vueltas cruzadas */
    for (const d of [0, Math.PI / 2]) for (let u = -r; u <= r; u += .5) { const off = Math.sqrt(Math.max(0, r * r - u * u)) * .18 * (d ? -1 : 1);
      for (const w of [-.5, .5]) { const q = rot(d ? off + w : u, d ? u : off + w); repSobreSK(g, q[0], cy + q[1], (Math.round(u * 2) % 3) ? 'c' : 'o', CL); } }
    /* bocas de tinaja que asoman del barro */
    const nb = 2 + (s % 2); for (let i = 0; i < nb; i++) { const an = .7 + i * REP3_TAU_SK / nb + s * .37, R = r * .55, q = rot(Math.cos(an) * R, Math.sin(an) * R), X = Math.round(q[0]), Y = Math.round(cy + q[1]);
      repFilasSK(g, X - 2, Y - 1, ['.TTT.', 'TtQtT', '.ttt.']); } });
  C.out.bola = [0, cy];
  return C.out; }
/* una ficha por radio (foot y suelo dependen de r, y el pintado los lee al vaciar la cola) */
function rep3BolaIdSK(r) { const id = 'rep3Bola' + r; if (typeof ELENCO !== 'undefined' && !ELENCO[id]) ELENCO[id] = { nombre: 'Bola de la caravana', rol: 'tinajas envueltas en barro y soga',
  pal: REP3_PAL_BOLA_SK, cell: REP_CELL_SK, foot: r + 11, suelo: 2 * r + 6, sombraW: r * .9, frame(o = {}) { return rep3BolaDibSK({ ...o, r }); } }; return id; }
function rep3BolaSK(put_, t, x, y, z, o = {}) {
  const r = Math.max(6, Math.min(30, Math.round(o.compra ? 7 : o.r || 18))), k = o.k ?? 1, paso = REP3_TAU_SK / 16;
  const giro = o.rota ? 0 : Math.round((o.giro ?? x / (r * REP_CELL_SK * k)) / paso) * paso;
  const f = { giro: ((Math.round(giro / paso) % 16) + 16) % 16, semilla: o.semilla || 0 }; if (o.rota) f.rota = 1;
  const R = repPintaSK(put_, rep3BolaIdSK(r), f, x, z, { ...o, y, pos: false, despues: undefined, sombra: o.sombra ?? !o.rota }, r);
  const cm = REP_CELL_SK * k; R.centro = [x, y + r * cm, z]; R.r = r * cm; R.giro = giro;
  return R; }
/* la caravana: el que empuja (escarabajo1…4 o la patrona) y su bola delante, rodando con lo que avanza. Devuelve { bola, quien }:
   bola = rep3BolaSK (con .centro y .r), quien = rep3SerSK. o.dist (cm recorridos, de serie x) gira la bola; o.r su radio (de serie 18,
   la patrona 24); o.anim ('rueda' | 'empuja' | …) y lo demás pasan al que empuja. */
function rep3CaravanaSK(put_, t, id, x, z, o = {}) {
  const pat = id === 'patrona', r = o.r || (pat ? 24 : 18), k = o.k ?? 1, cm = REP_CELL_SK * k, dir = o.dir === -1 ? -1 : 1;
  const [cx, ch] = pat ? [29, 19] : [18, 6], bx = cx + Math.sqrt(Math.max(0, r * r - (ch - r) * (ch - r)));
  const dist = o.dist ?? x;
  const bola = rep3BolaSK(put_, t, x + dir * bx * cm, o.y ?? 0, z, { k, r, semilla: o.semilla, giro: dir * dist / (r * cm), y: o.y, sombra: o.sombra });
  const quien = rep3SerSK(put_, t, id, x, z, { anim: pat ? 'empuja' : 'rueda', ...o });
  return { bola, quien }; }
/* =====================================================================
   AGUIJÓN · escorpión viejo, de perfil (3/4) mirando a la derecha: caparazón ocre descolorido con cicatrices, cejas pesadas y bigote
   gris, la pinza de cerca mellada y el aguijón vendado (con la punta de la venda suelta). Habla poco. ~50 px de alto con la cola.
   Opciones de cuadro: dy, fase (patas), cab (cabeceo: baja la parte de delante 0…3), bN / bF (brazos: [hombro, codo, muñeca, ángulo
   de la pinza]), abreN / abreF (0…1), cola (0 reposo … 1 en alto, amenaza), expr ('neutro' | 'seco' | 'grita' | 'parpadeo' | 'abajo'),
   boca, venda (fase de la punta suelta).
   ===================================================================== */
const REP3_PAL_AGUIJON_SK = { ...REP3_PAL_UTIL_SK,
  H: [244, 208, 146], O: [196, 140, 82], o: [146, 96, 58], u: [96, 60, 42], U: [60, 36, 30],          /* el caparazón */
  P: [222, 176, 112], p: [170, 120, 74], c: [250, 232, 196],                                          /* pinzas y cicatrices */
  B: [246, 240, 224], b: [206, 194, 170], n: [150, 134, 116],                                          /* la venda */
  k: [22, 16, 20], Z: [255, 250, 236], G: [120, 108, 100], g: [84, 74, 70], M: [226, 220, 210], m: [168, 158, 150], N: [70, 26, 28], R: [170, 70, 70] };
function rep3AguijonSK(o = {}) {
  const C = repCuadroSK(100, 72, 44, 66), b = o.dy || 0, cb = o.cab || 0, ex = o.expr || o.expr0 || 'neutro', CAP = 'HHOou', PIN = 'PPpou', PIN2 = 'ppouU';
  const F = p => [p[0], p[1] + b + (p[0] > 6 ? cb : p[0] > -4 ? cb * (p[0] + 4) / 10 : 0)];
  /* la pinza: palma y dos dedos (el fijo abajo, el móvil arriba), desde la muñeca W en la dirección an */
  const pinza = (g, W, an, abre, lejos, mella) => { const u = [Math.cos(an), Math.sin(an)], n = [-u[1], u[0]], m = lejos ? PIN2 : PIN, pc = [W[0] + u[0] * 3.5, W[1] + u[1] * 3.5];
    repElSK(g, pc[0], pc[1], 5.4, 3.9, m, { rot: an, l: .15 }); if (!lejos) repSobreSK(g, pc[0] - 1, pc[1] - 2, 'H', 'Pp');
    const base = [pc[0] + u[0] * 3.8, pc[1] + u[1] * 3.8], fa = an + .12, ma = an - .2 - abre * 1.1;
    const f1 = [base[0] + n[0] * 1.3, base[1] + n[1] * 1.3], m1 = [base[0] - n[0] * 1.3, base[1] - n[1] * 1.3];
    const T1 = [f1[0] + Math.cos(fa) * 6.5, f1[1] + Math.sin(fa) * 6.5], T2 = [m1[0] + Math.cos(ma) * 6, m1[1] + Math.sin(ma) * 6];
    repTuboSK(g, [f1, repEntreSK(f1, T1, .6), T1], [1.5, 1.2, .5], m); repTuboSK(g, [m1, repEntreSK(m1, T2, .6), T2], [1.4, 1.1, .5], m);
    if (mella) { const q = repEntreSK(f1, T1, .7); repPonSK(g, q[0] + n[0] * 1.2, q[1] + n[1] * 1.2, '.'); repPonSK(g, q[0] + n[0] * 1.2 + u[0], q[1] + n[1] * 1.2 + u[1], '.'); }
    return [(T1[0] + T2[0]) / 2, (T1[1] + T2[1]) / 2]; };
  const brazo = (B, lejos, abre, mella) => { let tip; C.capa(g => { const P = [F(B[0]), F(B[1]), F(B[2])]; repTuboSK(g, P, [1.8, 1.6, 1.5], lejos ? PIN2 : PIN); tip = pinza(g, P[2], B[3], abre, lejos, mella); }); return tip; };
  /* la cola: cinco segmentos en arco por encima del lomo, y el aguijón vendado */
  const cl = o.cola || 0, CO = [[-19, -12], [-26 - cl * 2, -17 - cl * 2], [-30 - cl * 2, -27 - cl * 5], [-27 - cl, -38 - cl * 7], [-19 + cl * 2, -45 - cl * 7], [-10 + cl * 5, -47 - cl * 5]];
  const tel = [-4 + cl * 7, -43 - cl * 3];
  /* las patas de lejos */
  const pata = (hx, fs, lejos) => C.capa(g => { const H = F([hx, -9]), p = repPasoSK(fs, 2.5, 2); const s = hx > -4 ? 1 : -1, A = [hx + p[0] + s * 7, -p[1]];
    const kn = [hx + s * 5, -10 + b]; repTuboSK(g, [H, kn, A], [1.2, 1, .5], lejos ? 'ouuUU' : 'HOouu'); });
  const fz = o.fase ?? 0;
  for (const [i, hx] of [-12, -6, 0, 5].entries()) pata(hx - 1, fz + (i % 2 ? .5 : 0) + .25, true);
  const bF = o.bF || [[13, -10], [20, -13], [26, -15], -.25], bN = o.bN || [[16, -8], [23, -6], [29, -9], -.15];
  const pinzaF = brazo(bF, true, o.abreF ?? .15, false);
  /* el cuerpo: el abdomen en anillos y el prosoma, con cicatrices */
  C.capa(g => { const P = CO.map(p => [p[0], p[1] + b]); repTuboSK(g, P, [4.6, 4.3, 4, 3.6, 3.2, 2.8], CAP, { l: .1 });
    for (let i = 1; i < P.length - 1; i++) { const d = [P[i + 1][0] - P[i - 1][0], P[i + 1][1] - P[i - 1][1]], L = Math.hypot(d[0], d[1]), n = [-d[1] / L, d[0] / L], r = 4.4 - i * .35;
      for (let k = -r; k <= r; k += .5) repSobreSK(g, P[i][0] + n[0] * k, P[i][1] + n[1] * k, 'u', 'HOo'); } });
  C.capa(g => { repElSK(g, tel[0], tel[1] + b, 4.2, 3.6, 'BBbnn', { l: .2 }); repTuboSK(g, [[tel[0] + 3, tel[1] + b + 2], [tel[0] + 5, tel[1] + b + 4]], [1, .4], 'uuUUU');
    for (let i = -3; i <= 3; i += 2) repLineaSK(g, tel[0] + i - 1, tel[1] + b - 3, tel[0] + i + 1, tel[1] + b + 3, 'n', 'Bb');
    const v = o.venda ?? 0, w = Math.round(Math.sin(v * REP3_TAU_SK) * 1.5); repTuboSK(g, [[tel[0] + 2, tel[1] + b + 2], [tel[0] + 4, tel[1] + b + 5 + w], [tel[0] + 3 + w, tel[1] + b + 8]], [.9, .8, .7], 'BBbnn'); });
  C.capa(g => { const c = F([-5, -11]); repElSK(g, c[0], c[1], 15, 5.5, CAP, { l: .05 });
    for (let x = -16; x <= 6; x += 4) for (let y = -15; y <= -7; y++) { const q = F([x, y]); repSobreSK(g, q[0], q[1], 'u', 'HOo'); }
    for (const [x, y] of [[-10, -14], [-9, -13], [-8, -12], [-1, -14], [0, -13]]) { const q = F([x, y]); repSobreSK(g, q[0], q[1], 'c', 'HOou'); } });
  for (const [i, hx] of [-11, -7, 1, 5].entries()) pata(hx + 1, fz + (i % 2 ? 0 : .5), false);
  C.capa(g => { const c = F([13, -13]); repElSK(g, c[0], c[1], 8.5, 6.8, CAP, { l: .2 });
    /* cicatriz en cruz y una muesca */
    for (const [x, y] of [[9, -17], [10, -16], [11, -15], [11, -17], [9, -15]]) { const q = F([x, y]); repSobreSK(g, q[0], q[1], 'c', 'HOou'); }
    /* cara: ojos pequeños bajo cejas pesadas, bigote gris caído, boca */
    const ey = F([17, -16]), X = Math.round(ey[0]), Y = Math.round(ey[1]);
    const ojos = { neutro: ['kk.kk', 'Zk.Zk'], seco: ['kk.kk', 'kk.kk'], grita: ['Zk.Zk', 'kk.kk'], parpadeo: ['.....', 'kk.kk'], abajo: ['.....', 'kk.kk'] }[ex] || ['kk.kk', 'Zk.Zk'];
    repFilasSK(g, X, Y, ojos);
    repFilasSK(g, X - 1, Y - (ex === 'grita' ? 2 : 1), ex === 'grita' ? ['GG..GG', '.g...g'] : ['GGG.GGG', '..g...g']);
    const m = F([20, -11]), MX = Math.round(m[0]), MY = Math.round(m[1]);
    if (ex === 'grita') repFilasSK(g, MX - 1, MY, ['NNNN', 'NRRN', 'NNNN']); else if (o.boca) repFilasSK(g, MX, MY + 1, ['NN']);
    repFilasSK(g, MX - 3, MY - 1, ['MMMMMMm', 'Mm...Mm', 'm.....m', 'm......']); });
  const tipN = brazo(bN, false, o.cuenta ? (o.n >= 2 ? 1 : 0) : (o.abreN ?? .1), true);
  C.out.pinza = tipN; C.out.pinzaF = pinzaF; C.out.boca = F([21, -10]); C.out.aguijon = [tel[0] + 1, tel[1] + b]; C.out.ojo = F([18, -16]);
  return C.out; }
const REP3_ANIM_AG_SK = {
  reposo: [{}, { dy: 0, venda: .25 }, { cab: 1, venda: .5 }, { cab: 1, venda: .75, expr0: 'parpadeo' }],
  andar: repN8(8, i => ({ fase: i / 8, venda: i / 8, dy: [0, 0, -1, 0, 0, 0, -1, 0][i] })),
  hablar: [{ boca: 1 }, {}, { boca: 1, cab: 1 }, { cab: 1 }],
  asiente: [{}, { cab: 1 }, { cab: 3, expr0: 'abajo' }, { cab: 3, expr0: 'abajo' }, { cab: 1 }, {}],
  toque: [{ bN: [[16, -8], [24, -12], [27, -20], -1.2], expr0: 'seco' }, { bN: [[16, -8], [23, -14], [25, -23], -1.5], expr0: 'seco' },
    { bN: [[16, -8], [26, -8], [34, -8], .2], abreN: 0, expr0: 'seco' }, { bN: [[16, -8], [25, -8], [32, -9], .05], expr0: 'seco' }, { bN: [[16, -8], [23, -6], [29, -9], -.15] }],
  cuenta: [{ cuenta: 1, bN: [[16, -8], [27, -14], [28, -24], -1.5], expr0: 'seco' }, { cuenta: 1, dy: -1, bN: [[16, -8], [27, -15], [28, -25], -1.5], expr0: 'seco' }],
  grita: [{ expr0: 'grita', cola: 1, dy: -1, boca: 1, bN: [[16, -8], [26, -14], [30, -24], -1.1], abreN: .9, bF: [[13, -10], [20, -18], [25, -27], -1.3], abreF: .9 },
    { expr0: 'grita', cola: .9, dy: -1, boca: 1, bN: [[16, -8], [26, -15], [31, -24], -1], abreN: .7, bF: [[13, -10], [20, -18], [26, -27], -1.2], abreF: .7 }] };
/* =====================================================================
   EL MERCADO · lagarto1…4 (lagartos con turbante y túnica), camaleon (cambia de color al regatear) y tortuga (vende a la sombra,
   con abanico). Variantes por tabla, como los aldeanos del capítulo 2.
   Opciones de cuadro (lagartos): fase, dy, bN (brazo de cerca [hombro, codo, mano]), boca, expr ('neutro' | 'regatea' | 'parpadeo'
   | 'ofendido'), lleva ('cantaro' al hombro | 'cesta' | 'compra'). Camaleón: color (0…7), ojo (−1…1: adónde mira la torreta).
   ===================================================================== */
const REP3_LAGARTOS_SK = {
  lagarto1: { piel: [[176, 222, 120], [120, 170, 78], [74, 118, 54], [44, 74, 40]], tunica: [[240, 228, 200], [204, 186, 150], [150, 130, 100]], turb: [[240, 110, 90], [190, 64, 60], [120, 40, 44]], franja: [252, 214, 104], alto: 0, ancho: 0, lleva: 'cantaro' },
  lagarto2: { piel: [[236, 196, 120], [196, 148, 80], [140, 98, 56], [88, 60, 40]], tunica: [[120, 160, 210], [76, 108, 166], [46, 64, 110]], turb: [[250, 240, 220], [210, 196, 170], [150, 136, 116]], franja: [220, 80, 70], alto: 2, ancho: 0, barba: 1 },
  lagarto3: { piel: [[140, 214, 196], [84, 160, 148], [50, 108, 104], [30, 64, 66]], tunica: [[230, 150, 80], [186, 100, 52], [126, 64, 38]], turb: [[120, 90, 170], [84, 58, 130], [52, 36, 84]], franja: [252, 220, 120], alto: 1, ancho: 3, faja: 1 },
  lagarto4: { piel: [[246, 170, 150], [204, 120, 104], [146, 78, 70], [94, 50, 48]], tunica: [[180, 210, 140], [130, 162, 96], [84, 110, 62]], turb: [[252, 214, 104], [214, 166, 60], [150, 108, 38]], franja: [70, 130, 190], alto: -6, ancho: -2, lleva: 'cesta' } };
function rep3PalLagartoSK(V) { const L = REP3_LAGARTOS_SK[V]; return { ...REP3_PAL_UTIL_SK, H: L.piel[0], O: L.piel[1], o: L.piel[2], u: L.piel[3], T: L.tunica[0], t: L.tunica[1], y: L.tunica[2],
  R: L.turb[0], r: L.turb[1], q: L.turb[2], F: L.franja, k: [20, 16, 22], Z: [255, 252, 240], N: [80, 26, 34], M: [230, 222, 210], m: [170, 160, 150],
  C: [214, 132, 80], c: [160, 88, 52], d: [104, 56, 36], B: [228, 192, 120], b: [176, 136, 76], V: [110, 190, 80], v: [60, 130, 50], X: [244, 160, 90] }; }
function rep3LagartoSK(o = {}, V = 'lagarto1') {
  const L = REP3_LAGARTOS_SK[V], C = repCuadroSK(64, 64, 30, 58), b = o.dy || 0, ex = o.expr || o.expr0 || 'neutro', al = L.alto, an = L.ancho, PI = 'HHOou', TU = 'TTtyy', TB = 'RRrqq';
  const top = -26 - al, lleva = o.lleva ?? L.lleva;
  /* la cola, por detrás, apoyada en la arena */
  C.capa(g => repTuboSK(g, [[-4, -9 + b], [-12, -4], [-19, -1], [-23, -3]], [3.2, 2.4, 1.4, .7], PI));
  /* las piernas cortas */
  const fz = o.fase;
  for (const [hx, d] of [[-2, .5], [3, 0]]) C.capa(g => { let A = [hx + 1, 0]; if (fz !== undefined) { const p = repPasoSK(fz + d, 3, 2); A = [hx + 1 + p[0], -p[1]]; }
    repTuboSK(g, [[hx, -9 + b], A], [2, 1.6], d ? 'OOouu' : PI); repFilasSK(g, Math.round(A[0]) - 1, Math.round(A[1]), [d ? 'ooo.' : 'OOOO']); });
  /* el cesto a la espalda o el cántaro (detrás) */
  if (lleva === 'cesta') C.capa(g => { repElSK(g, -8, top + 10 + b, 5, 6, 'BBbdd', { l: .2 }); for (let y = top + 6; y < top + 16; y += 2) repSobreSK(g, -8, y + b, 'd'); repTuboSK(g, [[-9, top + 4 + b], [-7, top - 1 + b]], [1.2, .7], 'VVvvv'); repFilasSK(g, -12, top + 3 + b, ['XX', 'Xc']); });
  /* el cántaro al hombro, por detrás de la cabeza (lo sujeta el brazo de lejos) */
  if (lleva === 'cantaro') C.capa(g => { const x = -7, y = top + 2 + b; repElSK(g, x, y - 4, 5, 5.5, 'CCcdd', { l: .2 }); repFilasSK(g, x - 2, y - 12, ['CCCCC', '.ccc.']); repTuboSK(g, [[x + 3, y - 9], [x + 6, y - 6], [x + 4, y - 3]], .7, 'ccddd'); for (let i = -4; i <= 4; i++) repSobreSK(g, x + i, y - 3, 'X', 'CHc'); });
  /* el brazo de lejos */
  C.capa(g => repTuboSK(g, [[-2, top + 6 + b], [-5, top + 13 + b], [-3, top + 18 + b]], [1.5, 1.3, 1.2], 'Oouuu'));
  /* la túnica, ancha abajo, con su franja; y la faja del mercader */
  C.capa(g => { repPolSK(g, [[-6 - an * .4, top + 4 + b], [7 + an * .4, top + 4 + b], [9 + an, -4 + b], [-9 - an, -4 + b]], TU, { cur: .6 });
    for (let x = -9 - an; x <= 9 + an; x++) { repSobreSK(g, x, -5 + b, 'F'); repSobreSK(g, x, -6 + b, (x & 1) ? 'F' : 'y'); }
    for (let y = top + 6; y < -6; y++) repSobreSK(g, 3 + Math.round((y - top) * .1), y + b, 'y', 'Tt');
    if (L.faja) for (let x = -9 - an; x <= 9 + an; x++) for (const dy of [0, 1, 2]) repSobreSK(g, x, top + 12 + dy + b, dy === 2 ? 'r' : 'R'); });
  /* la cabeza: hocico largo hacia delante, ojo de lado, boca larga */
  C.capa(g => { const hy = top + b; repElSK(g, 4, hy - 1, 5.5, 4.6, PI, { l: .15 }); repPolSK(g, [[5, hy - 4], [14, hy - 2], [15, hy + 1], [12, hy + 3], [5, hy + 3]], PI, { cur: .5, l: .2 });
    repTuboSK(g, [[2, hy + 2], [3, hy + 6]], [3, 3.2], PI);
    const E = { neutro: ['.ZZ.', 'ZZkk', '.Zk.'], regatea: ['oooo', 'ZZkk', '.Zk.'], parpadeo: ['....', 'oooo', '....'], ofendido: ['ZZZ.', 'ZkZZ', '.ZZ.'] }[ex] || ['.ZZ.', 'ZZkk', '.Zk.'];
    repFilasSK(g, 5, hy - 4, E); if (ex === 'neutro') repPonSK(g, 6, hy - 3, 'Z');
    repPonSK(g, 13, hy - 2, 'u');
    if (o.boca) { repFilasSK(g, 8, hy + 1, ['NNNNNN', '.NNNN.']); } else repLineaSK(g, 8, hy + 1, 14, hy, 'u');
    if (L.barba) repFilasSK(g, 6, hy + 3, ['MMMm', '.MMm', '.Mm.', '..m.']); });
  /* el turbante: vueltas de tela con franja y la punta suelta */
  C.capa(g => { const hy = top + b - 5; repElSK(g, 3, hy, 7, 4, TB, { l: .2 }); repElSK(g, 3, hy - 3, 5, 3, TB, { l: .3 });
    for (let x = -4; x <= 10; x++) repSobreSK(g, x, hy + Math.round(Math.abs(x - 3) * .25) - 1, 'F', 'Rrq'); repPonSK(g, 3, hy - 6, 'F');
    repTuboSK(g, [[-3, hy + 1], [-7, hy + 4], [-8, hy + 8]], [1.4, 1.1, .8], TB); });
  /* el brazo de cerca (regatea con la mano) y lo que lleva */
  const bN = o.bN || [[3, top + 6], [7, top + 12], [10, top + 10]];
  C.capa(g => { const P = bN.map(p => [p[0], p[1] + b]); repTuboSK(g, P, [1.6, 1.4, 1.3], PI); repElSK(g, P[2][0], P[2][1], 1.6, 1.4, PI); });
  if (lleva === 'compra') C.capa(g => { const P = bN[2]; repElSK(g, P[0] + 1, P[1] + 5 + b, 3.5, 3, 'BBbdd'); repTuboSK(g, [[P[0], P[1] + b], [P[0] + 1, P[1] + 3 + b]], .5, 'ddddd'); repFilasSK(g, P[0], P[1] + 1 + b, ['VX']); });
  C.out.mano = [bN[2][0], bN[2][1] + b]; C.out.boca = [12, top + 1 + b]; C.out.cabeza3 = [4, top - 2 + b];
  return C.out; }
const REP3_ANIM_LAG_SK = {
  reposo: [{}, { dy: -1 }, { dy: -1 }, { expr0: 'parpadeo' }],
  andar: repN8(6, i => ({ fase: i / 6, dy: [0, -1, 0, 0, -1, 0][i] })),
  regatea: [{ boca: 1, expr0: 'regatea', bN: [[3, -20], [9, -17], [14, -21]] }, { bN: [[3, -20], [9, -16], [15, -18]] }, { boca: 1, bN: [[3, -20], [10, -17], [14, -22]] },
    { expr0: 'ofendido', bN: [[3, -20], [6, -14], [10, -15]] }, { boca: 1, expr0: 'ofendido', bN: [[3, -20], [9, -16], [15, -16]] }, { bN: [[3, -20], [7, -14], [10, -16]] }],
  hablar: [{ boca: 1 }, {}, { boca: 1, bN: [[3, -20], [9, -16], [14, -19]] }, {}] };
/* los brazos del regateo están pensados para el lagarto de alto 0: los demás los suben o bajan con su alto */
function rep3LagartoPoseSK(o, V) { const al = REP3_LAGARTOS_SK[V].alto, q = { ...o }; if (o.bN) q.bN = o.bN.map(p => [p[0], p[1] - al]); return rep3LagartoSK(q, V); }

/* el camaleón: el color (o.color 0…7) entra en el cuadro; en regatea, si no se le da, cambia solo con t (rep3AntesSK) */
const REP3_CAM_TONOS_SK = [[[186, 236, 120], [124, 196, 76], [70, 140, 52], [36, 90, 40]], [[250, 230, 120], [226, 190, 60], [170, 130, 40], [110, 80, 30]],
  [[252, 176, 110], [236, 120, 60], [176, 74, 40], [110, 40, 30]], [[255, 150, 170], [226, 86, 120], [164, 46, 84], [100, 26, 56]],
  [[210, 160, 250], [156, 106, 220], [100, 64, 164], [60, 36, 104]], [[150, 210, 255], [80, 150, 230], [44, 96, 170], [26, 56, 110]],
  [[140, 240, 220], [60, 196, 176], [30, 136, 124], [18, 80, 78]], [[240, 240, 230], [196, 196, 186], [140, 140, 136], [90, 90, 92]]];
const REP3_PAL_CAM_SK = (() => { const P = { ...REP3_PAL_UTIL_SK, k: [20, 16, 22], Z: [255, 252, 240], N: [80, 26, 34], B: [228, 192, 120], b: [176, 136, 76], d: [104, 56, 36] }, L = 'ABCDEFGHIJLMOPQRSTUVWXYabcefghijlm';
  REP3_CAM_TONOS_SK.forEach((T, i) => T.forEach((c, j) => { P[L[i * 4 + j]] = c; })); return P; })();
const rep3CamMatSK = (i, sh = 0) => { const L = 'ABCDEFGHIJLMOPQRSTUVWXYabcefghijlm', s = (((i | 0) % 8) + 8) % 8 * 4; return L[s] + L.slice(s + sh, s + 4) + L[s + 3].repeat(sh + 1); };
function rep3CamaleonSK(o = {}) {
  const C = repCuadroSK(60, 60, 28, 54), b = o.dy || 0, col = o.color ?? 0, M = rep3CamMatSK(col), M2 = rep3CamMatSK(col, 1), ex = o.expr || o.expr0 || 'neutro';
  const fz = o.fase;
  /* la cola en espiral */
  C.capa(g => { const P = []; for (let i = 0; i <= 14; i++) { const a = i * .5, r = 7 - i * .42; P.push([-9 - (i < 3 ? i * 1.5 : 4.5) + Math.cos(a + 1.5) * r * .9 + 4, -6 + Math.sin(a + 1.5) * r * .9 + (i < 3 ? -i : -3) + b]); }
    repTuboSK(g, P, P.map((_, i) => Math.max(.6, 2.6 - i * .14)), M); });
  for (const [hx, d] of [[-3, .5], [3, 0]]) C.capa(g => { let A = [hx + 2, 0]; if (fz !== undefined) { const p = repPasoSK(fz + d, 3, 2); A = [hx + 2 + p[0], -p[1]]; }
    const kn = [hx + (d ? -2 : 3), -6 + b]; repTuboSK(g, [[hx, -12 + b], kn, A], [2, 1.5, 1.2], d ? M2 : M); repFilasSK(g, Math.round(A[0]) - 1, Math.round(A[1]), [d ? 'DD' : 'BB'].map(r => d ? r.replace(/D/g, M[4]) : r.replace(/B/g, M[3]))); });
  /* el cuerpo: lomo con cresta de dientes, la panza con rayas */
  C.capa(g => { repElSK(g, 0, -17 + b, 7, 9, M, { l: .1 }); for (let y = -25; y <= -10; y += 3) repSobreSK(g, -6, y + b, M[3]); for (const y of [-21, -17, -13]) for (let x = -4; x <= 4; x++) if ((x + y) % 4 === 0) repSobreSK(g, x, y + b, M[1]);
    for (let y = -26; y <= -12; y += 2) repPonSK(g, -7 - ((y / 2) & 1), y + b, M[3]); });
  /* la cabeza con su casco y el ojo de torreta */
  C.capa(g => { const hy = -29 + b; repElSK(g, 5, hy, 6, 5, M, { l: .2 }); repPolSK(g, [[-2, hy], [0, hy - 5], [4, hy - 7], [7, hy - 5]], M, { cur: .5, l: -.2 }); for (const [x, y] of [[0, hy - 3], [2, hy - 5], [4, hy - 6]]) repSobreSK(g, x, y, M[3]); repPolSK(g, [[7, hy - 2], [14, hy], [13, hy + 3], [7, hy + 4]], M, { cur: .5, l: .2 });
    if (o.boca) repFilasSK(g, 8, hy + 2, ['NNNNN', '.NNN.']); else repLineaSK(g, 7, hy + 2, 13, hy + 1, M[4]);
    /* la torreta: un cono con el ojo en la punta, que mira adonde le da la gana */
    repElSK(g, 7, hy - 2, 3.6, 3.4, M, { l: .4 }); for (let a = 0; a < REP3_TAU_SK; a += .4) repSobreSK(g, 7 + Math.cos(a) * 2.8, hy - 2 + Math.sin(a) * 2.6, M[3]);
    const oj = o.ojo ?? (ex === 'parpadeo' ? 0 : .6); if (ex === 'parpadeo') repFilasSK(g, 6, hy - 2, ['kkk']); else { repFilasSK(g, 6, hy - 3, ['ZZZ', 'ZZZ']); repPonSK(g, 7 + Math.round(oj), hy - 3 + (oj < -.5 ? 1 : 0), 'k'); repPonSK(g, 7 + Math.round(oj), hy - 2, 'k'); } });
  const bN = o.bN || [[3, -22], [7, -17], [10, -19]];
  C.capa(g => { const P = bN.map(p => [p[0], p[1] + b]); repTuboSK(g, P, [1.5, 1.3, 1.2], M); repElSK(g, P[2][0], P[2][1], 1.5, 1.3, M); });
  if (o.lleva === 'compra') C.capa(g => { const P = bN[2]; repElSK(g, P[0] + 1, P[1] + 5 + b, 3.5, 3, 'BBbdd'); repTuboSK(g, [[P[0], P[1] + b], [P[0] + 1, P[1] + 3 + b]], .5, 'ddddd'); });
  C.out.mano = [bN[2][0], bN[2][1] + b]; C.out.boca = [11, -27 + b]; C.out.ojo = [7, -31 + b]; C.out.cabeza3 = [5, -30 + b];
  return C.out; }
const REP3_ANIM_CAM_SK = {
  reposo: [{ ojo: .6 }, { ojo: 1, dy: -1 }, { ojo: -1, dy: -1 }, { ojo: -.4 }, { expr0: 'parpadeo' }],
  andar: repN8(6, i => ({ fase: i / 6, dy: [0, -1, 0, 0, -1, 0][i], ojo: [1, 1, 0, -1, -1, 0][i] })),
  regatea: [{ boca: 1, ojo: 1, bN: [[3, -22], [8, -26], [11, -31]] }, { ojo: -1, bN: [[3, -22], [8, -24], [13, -26]] }, { boca: 1, ojo: 0, bN: [[3, -22], [9, -25], [12, -30]] },
    { ojo: 1, bN: [[3, -22], [6, -16], [10, -17]] }],
  hablar: [{ boca: 1 }, { ojo: 1 }, { boca: 1, ojo: -1 }, {}] };

/* la tortuga: vende a la sombra; vieja, con sombrero de paja y abanico */
const REP3_PAL_TORTUGA_SK = { ...REP3_PAL_UTIL_SK, H: [210, 220, 150], O: [160, 176, 104], o: [110, 126, 70], u: [70, 82, 46],
  S: [214, 170, 100], s: [170, 122, 66], d: [116, 78, 44], D: [74, 48, 30], P: [250, 222, 140], p: [214, 176, 90], q: [160, 120, 56], R: [214, 70, 70],
  A: [240, 120, 130], a: [190, 70, 96], k: [20, 16, 22], Z: [255, 252, 240], N: [80, 26, 34], M: [236, 232, 220] };
function rep3TortugaSK(o = {}) {
  const C = repCuadroSK(60, 56, 28, 50), b = o.dy || 0, ex = o.expr || o.expr0 || 'neutro', PI = 'HHOou';
  C.capa(g => { for (const x of [-7, 5]) repTuboSK(g, [[x, -6], [x, 0]], 2.4, PI); });
  /* el caparazón: cúpula con placas */
  C.capa(g => { repElSK(g, -2, -14 + b, 11, 11, 'SSsdD', { l: .1 }); for (const [x, y] of [[-6, -18], [1, -20], [-3, -11], [4, -12], [-9, -10]]) { repElSK(g, x, y + b, 2.6, 2.2, ' sddd', { rim: false }); repSobreSK(g, x - 1, y - 1 + b, 'S'); } });
  C.capa(g => { repElSK(g, 4, -12 + b, 4.5, 8, PI, { l: .2 }); for (let y = -18; y < -5; y += 3) repSobreSK(g, 4, y + b, 'o'); });
  C.capa(g => { const hy = -24 + b; repTuboSK(g, [[5, -18 + b], [8, hy + 2]], 2.6, PI); repElSK(g, 9, hy, 4.8, 3.8, PI, { l: .2 });
    repFilasSK(g, 9, hy - 2, ex === 'parpadeo' ? ['....', 'uuu.'] : ['uuu.', 'Zk..']); if (o.boca) repFilasSK(g, 11, hy + 1, ['NNN']); else repLineaSK(g, 10, hy + 2, 13, hy + 1, 'u');
    repElSK(g, 8, hy - 4, 7.5, 1.6, 'PPpqq', { l: .3 }); repElSK(g, 8, hy - 6, 3.8, 2.4, 'PPpqq', { l: .3 }); for (let x = 5; x <= 11; x++) repSobreSK(g, x, hy - 5, 'R'); });
  /* el abanico: cerrado (o.abre 0) o abierto en abanico, que se mueve */
  const ab = o.abre ?? 1, an = o.giro ?? -.6;
  C.capa(g => { const H = [12, -14 + b]; repTuboSK(g, [[6, -12 + b], [10, -11 + b], H], [1.4, 1.3, 1.2], PI);
    const R = 8, n = 6; for (let i = 0; i < n; i++) { const a0 = an - ab * .8 + i * ab * 1.6 / (n - 1), a1 = a0 + ab * .32; repPolSK(g, [H, [H[0] + Math.cos(a0) * R, H[1] + Math.sin(a0) * R], [H[0] + Math.cos(a1) * R, H[1] + Math.sin(a1) * R]], i % 2 ? 'AAaaa' : 'MMMAA', { cur: .3 }); } });
  C.out.mano = [12, -14 + b]; C.out.boca = [12, -23 + b]; C.out.cabeza3 = [9, -24 + b];
  return C.out; }
const REP3_ANIM_TOR_SK = { reposo: [{ abre: 0, giro: -.4 }, { abre: 0, giro: -.4, expr0: 'parpadeo' }, { abre: 0, giro: -.4 }],
  abanico: [{ giro: -.9 }, { giro: -.5 }, { giro: -.2 }, { giro: -.5 }], hablar: [{ boca: 1, abre: 0, giro: -.4 }, { abre: 0, giro: -.4 }] };
/* =====================================================================
   LA UTILERÍA SUELTA (en el mundo, con los pies o el centro en (x, y, z); y = alto en cm)
   · rep3EspadaSK(put_, t, x, y, z, o): o.tipo ('partecielos' | 'lamento' | 'sinnombre' | 'ganga' | 'vieja'), o.ang (hacia dónde va la
     hoja, radianes de pantalla: −π/2 hacia arriba, 0 a la derecha; de 0,05 en 0,05), (x, y) = la cruz. o.clavada: la punta hundida en
     el suelo (o.hunde px, de serie 7; ang de serie π/2 − 0,25) y (x, y) = donde entra en la arena. o.doblez, o.viento (Ganga).
     Devuelve R con .punta y .pomo ([x, alto, z]).
   · rep3PapelitoSK(put_, t, x, y, z, o): el papelito de garantía (o.giro 0…3, cuartos de vuelta).
   · rep3GotasSK(put_, t, x, y, z, o): o.n frasquitos de agua (1…6 en fila; más, en montón, hasta 28).
   · rep3AbacoSK(put_, t, x, y, z, o): el ábaco de la Patrona (o.cuentas 0…6). · rep3SelloSK(…): el sello de la caravana suelto.
   ===================================================================== */
const REP3_PAL_PROPS_SK = { ...REP3_PAL_UTIL_SK, W: [238, 198, 102], w: [168, 126, 50], v: [96, 62, 36], s: [200, 40, 46], S: [120, 24, 30], Z: [255, 255, 255] };
function rep3AbacoDibSK(g, x0, y0, n = 0) {
  repFilasSK(g, x0, y0, ['WWWWWWWWWWWWWW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'Wv..........vW', 'wwwwwwwwwwwwww']);
  [['$', '%'], ['*', '_'], ['9', '0']].forEach(([c, c2], j) => { const y = y0 + 2 + j * 2; repLineaSK(g, x0 + 2, y, x0 + 11, y, 'v');
    const pasa = Math.max(0, Math.min(4, n - j * 2)); for (let i = 0; i < 4; i++) { const x = i < pasa ? x0 + 11 - i * 1.2 - (pasa - 1 - i) * .2 : x0 + 2 + i * 1.2; repPonSK(g, x, y, c); repPonSK(g, x, y + 1, c2); } }); }
function rep3UtilDibSK(o = {}) {
  if (o.que === 'espada') { const C = repCuadroSK(84, 84, 42, 42), T = o.tipo || 'vieja', a = o.ang ?? -Math.PI / 2, E = REP3_ESP_SK[T] || REP3_ESP_SK.vieja;
    C.capa(g => { const u = rep3USK(a), L = E.L, hd = o.clavada ? (o.hunde ?? 7) : 0, A = o.clavada ? [-u[0] * (L - hd), -u[1] * (L - hd)] : [0, 0];
      const r = rep3EspadaDibSK(g, A, a, T, { viento: o.viento, doblez: o.doblez, semilla: o.semilla });
      if (o.clavada) { for (let y = 1; y < 42; y++) for (let x = -42; x < 42; x++) repPonSK(g, x, y, '.'); }
      C.out.punta = r.punta; C.out.pomo = r.pomo; });
    return C.out; }
  if (o.que === 'papelito') { const C = repCuadroSK(14, 14, 7, 11); C.capa(g => rep3PapelitoDibSK(g, 0, 0, o.giro || 0)); return C.out; }
  if (o.que === 'gotas') { const C = repCuadroSK(40, 34, 20, 32), n = Math.max(1, Math.min(28, o.n || 1));
    C.capa(g => { if (n <= 6) { for (let i = 0; i < n; i++) rep3FrascoDibSK(g, (i - (n - 1) / 2) * 4, 0); return; }
      /* el montón: filas de 7, 6, 5… de abajo arriba */
      let left = n, row = 0; while (left > 0) { const k = Math.min(left, 7 - row); for (let i = 0; i < k; i++) rep3FrascoDibSK(g, (i - (k - 1) / 2) * 3.4, -row * 5); left -= k; row++; } });
    return C.out; }
  if (o.que === 'abaco') { const C = repCuadroSK(18, 12, 7, 10); C.capa(g => rep3AbacoDibSK(g, -7, -9, o.cuentas || 0)); return C.out; }
  if (o.que === 'sello') { const C = repCuadroSK(10, 12, 5, 10); C.capa(g => { repTuboSK(g, [[0, -8], [0, -3]], .9, 'WWwvv'); repElSK(g, 0, -8.5, 1.8, 1.5, 'WWwvv', { l: .3 }); repFilasSK(g, -2, -2, ['vvvvv', 'sssss', 'SSSSS']); }); return C.out; }
  return repCuadroSK(2, 2, 1, 1).out; }
const REP3_UTIL_PIE_SK = { espada: [42, 42], papelito: [7, 11], gotas: [20, 32], abaco: [7, 10], sello: [5, 10] };
function rep3UtilIdSK(que) { const id = 'rep3Util_' + que, P = REP3_UTIL_PIE_SK[que] || [1, 1];
  if (typeof ELENCO !== 'undefined' && !ELENCO[id]) ELENCO[id] = { nombre: 'Utilería del capítulo 3', rol: que, pal: REP3_PAL_PROPS_SK, cell: REP_CELL_SK, foot: P[0], suelo: P[1], sombraW: que === 'espada' ? 4 : 5,
    frame(o = {}) { return rep3UtilDibSK({ ...o, que }); } }; return id; }
function rep3UtilSK(put_, t, que, f, x, y, z, o, cab) {
  const id = rep3UtilIdSK(que), R = repPintaSK(put_, id, f, x, z, { ...o, y, pos: false, sombra: o.sombra ?? (y < 5) }, cab);
  const c = typeof elencoCanvas === 'function' ? elencoCanvas(id, f) : null, g = c && c.grid, cm = REP_CELL_SK * (o.k ?? 1), d = o.dir === -1 ? -1 : 1;
  if (g) for (const key of ['punta', 'pomo']) if (g[key]) R[key] = [x + d * g[key][0] * cm, y - g[key][1] * cm, z - .5];
  return R; }
function rep3EspadaSK(put_, t, x, y, z, o = {}) { const tipo = o.tipo || 'vieja', cl = !!o.clavada, a = o.ang ?? (cl ? Math.PI / 2 - .25 : -Math.PI / 2);
  const f = { tipo, ang: Math.round(a / .05) * .05 }; if (cl) { f.clavada = 1; f.hunde = o.hunde ?? 7; }
  if (tipo === 'ganga') { f.viento = o.viento ?? Math.floor(t * 6) % 4 / 4; if (o.doblez) f.doblez = Math.round(o.doblez * 10) / 10; }
  if (o.semilla) f.semilla = o.semilla;
  return rep3UtilSK(put_, t, 'espada', f, x, y, z, { ...o, sombra: o.sombra ?? cl }, 20); }
function rep3PapelitoSK(put_, t, x, y, z, o = {}) { return rep3UtilSK(put_, t, 'papelito', { giro: (o.giro || 0) % 4 }, x, y, z, o, 8); }
function rep3GotasSK(put_, t, x, y, z, o = {}) { return rep3UtilSK(put_, t, 'gotas', { n: Math.max(1, Math.min(28, Math.round(o.n ?? 1))) }, x, y, z, o, 8); }
function rep3AbacoSK(put_, t, x, y, z, o = {}) { return rep3UtilSK(put_, t, 'abaco', { cuentas: o.cuentas || 0 }, x, y, z, o, 9); }
function rep3SelloSK(put_, t, x, y, z, o = {}) { return rep3UtilSK(put_, t, 'sello', {}, x, y, z, o, 10); }
/* =====================================================================
   LOS BOCADILLOS DEL CAPÍTULO 3 (el estándar de 17_bocadillos.js con tres materiales nuevos)
   etiqueta (Tenazas: etiqueta de precio de cartón, con el agujero reforzado y su cordel; se mece un poco; variante 'mercado':
   cartulina azul para los extras) · albaran (la Patrona: albarán de papel de copia con el borde perforado, columnas y el sello
   redondo de la caravana; variante 'caravana' para los escarabajos) · pellejo (Aguijón: piel curtida, cosida al borde con tiento,
   con una quemadura).
   ===================================================================== */
if (typeof BOCADILLO_FAMILIAS !== 'undefined' && typeof BOCADILLO_KIT !== 'undefined') {
  const F = BOCADILLO_FAMILIAS, K = BOCADILLO_KIT, { R, P, caja, ovalo, disco, anillo, linea, ruido, encima, mix, osc, cla, RZ } = K;
  /* ---------- ETIQUETA (Tenazas) ---------- */
  F.etiqueta = { entrada: 'cae', letra: 'rotulador', sonido: 'carton', mayus: false,
    colores(S) { const az = S.variante === 'mercado'; return { papel: az ? [206, 226, 236] : [222, 184, 128], tinta: [34, 26, 30], borde: az ? [90, 120, 150] : [140, 98, 56], fibra: az ? [180, 204, 220] : [200, 160, 104],
      cordel: [236, 222, 190], cordelO: [160, 136, 100], ojal: [236, 196, 96], ojalO: [150, 110, 40], rojo: [204, 50, 50], tabTinta: [255, 244, 220], marca: [204, 50, 50] }; },
    medidas: () => ({ slot: { x: 14, y: 8, w: 34, h: 34 }, tx: 55, der: 12, tabX: 16, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* el cartón con la punta de etiqueta a la izquierda (esquinas cortadas) */
      const forma = (d, col) => { for (let y = d; y < h - d; y++) { const m = Math.max(0, 9 - Math.min(y - d, h - 1 - d - y)); R(u, d + m, y, w - 2 * d - m - (y < d + 2 || y > h - d - 3 ? 1 : 0), 1, col); } };
      forma(0, C.borde); forma(1, C.papel);
      encima(u, () => { ruido(u, 0, 0, w, h, [120, 80, 40], .08, 301, .35); for (let k = 0; k < 40; k++) { const x = Math.floor(hsh(k, 302) * w), y = Math.floor(hsh(k, 303) * h); R(u, x, y, 2 + Math.floor(hsh(k, 304) * 3), 1, C.fibra); }
        /* un precio viejo tachado, en rojo, arriba a la derecha */ const px = w - 24, py = h - 9; R(u, px, py, 3, 1, C.rojo); R(u, px + 2, py, 1, 4, C.rojo); R(u, px, py + 4, 3, 1, C.rojo); R(u, px + 5, py, 1, 5, C.rojo); R(u, px + 5, py, 3, 1, C.rojo); R(u, px + 7, py, 1, 5, C.rojo); R(u, px + 5, py + 4, 3, 1, C.rojo);
        linea(u, px - 2, py + 5, px + 10, py - 1, C.tinta); });
      /* el ojal reforzado y el cordel que sale hacia arriba */
      const ox = 6, oy = Math.round(h / 2); disco(u, ox, oy, 3.5, C.ojalO); disco(u, ox, oy, 2.6, C.ojal); u.clearRect(ox - 1, oy - 1, 2, 2);
      for (let k = 0; k < 18; k++) { const x = ox - 1 + Math.round(Math.sin(k * .35) * 2) - k * .15, y = oy - 2 - k; P(u, Math.round(x), y, k % 3 ? C.cordel : C.cordelO); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, C.borde); R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, C.fibra); R(u, s.x, s.y, s.w, s.h, [74, 58, 54]);
      for (let k = 0; k < 6; k++) P(u, s.x + 2 + Math.floor(hsh(k, 305) * (s.w - 4)), s.y + 2 + Math.floor(hsh(k, 306) * (s.h - 4)), [96, 76, 70]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 1, osc(C.rojo, .4)); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, 1, C.rojo); R(u, T.x + 1, T.y + 1, T.w - 2, 1, cla(C.rojo, .3)); },
    mueve(Z) { return { dy: Math.round(Math.sin(Z.t * 2.1) * .7) }; },
    vivoAlto(Z) { /* un destello de feria que cruza el precio tachado */ const k = (Z.t * .35) % 1; if (k > .18) return; const x = Z.wu - 26 + k * 70; RZ(Z, x, Z.hu - 10, 1, 6, [255, 250, 220], .7); } };
  /* ---------- ALBARÁN (la Patrona) ---------- */
  F.albaran = { entrada: 'imprime', letra: 'tecla', sonido: 'estampa', mayus: true,
    colores(S) { const cv = S.variante === 'caravana'; return { papel: cv ? [236, 246, 232] : [250, 244, 214], tinta: [30, 34, 60], borde: [170, 156, 120], raya: [176, 196, 214], rayaO: [120, 146, 176],
      cabecera: cv ? [120, 170, 140] : [96, 130, 170], sello: [190, 46, 58], copia: [80, 90, 170], tabTinta: [255, 255, 255], marca: [190, 46, 58] }; },
    medidas: () => ({ slot: { x: 16, y: 9, w: 34, h: 34 }, tx: 57, der: 22, tabX: 18, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      R(u, 0, 0, w, h, C.borde); R(u, 1, 1, w - 2, h - 2, C.papel);
      /* el borde perforado a la izquierda (agujeros de verdad) y el trepado */
      for (let y = 4; y < h - 3; y += 6) { u.clearRect(4, y, 3, 3); P(u, 4, y + 3, C.borde); P(u, 6, y + 3, C.borde); }
      for (let y = 2; y < h - 1; y += 2) P(u, 10, y, C.borde);
      encima(u, () => { ruido(u, 0, 0, w, h, [120, 120, 90], .05, 311, .3);
        R(u, 11, 1, w - 12, 4, C.cabecera); for (let x = 14; x < w - 4; x += 4) P(u, x, 2, cla(C.cabecera, .4));
        for (let y = 12; y < h - 3; y += 6) for (let x = 54; x < w - 3; x++) if ((x + y) % 3) P(u, x, y, C.raya);
        for (const x of [w - 46, w - 24]) { for (let y = 5; y < 9; y++) P(u, x, y, C.rayaO); for (let y = h - 5; y < h - 1; y++) P(u, x, y, C.rayaO); }
        /* el calco de papel de copia: una línea fantasma, un poco corrida */ for (let x = 60; x < w - 50; x++) if (hsh(x, 312) < .5) P(u, x, h - 7, mix(C.papel, C.copia, .25)); });
      /* el sello de la caravana: un círculo con la bola rodando dentro, ladeado */
      const sx = w - 12, sy = h - 11; anillo(u, sx, sy, 7, 7, 1, C.sello); anillo(u, sx, sy, 5, 5, 1, mix(C.sello, C.papel, .35)); disco(u, sx, sy + 1, 2.5, C.sello);
      R(u, sx - 4, sy + 4, 9, 1, C.sello);
      for (let k = 0; k < 14; k++) if (hsh(k, 313) < .35) u.clearRect(sx - 7 + Math.floor(hsh(k, 314) * 14), sy - 7 + Math.floor(hsh(k, 315) * 14), 1, 1); },
    retrato(u, Z) { const s = Z.slot, C = Z.C; R(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, C.rayaO); R(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, C.papel); R(u, s.x, s.y, s.w, s.h, [58, 66, 70]);
      for (let y = s.y + 3; y < s.y + s.h; y += 4) R(u, s.x, y, s.w, 1, [66, 74, 78]); },
    pestana(u, Z) { const T = Z.tab, C = Z.C; R(u, T.x, T.y, T.w, T.h, osc(C.cabecera, .4)); R(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, C.cabecera); for (let x = T.x + 2; x < T.x + T.w - 1; x += 3) P(u, x, T.y + 1, cla(C.cabecera, .35)); },
    vivoAlto(Z) { /* la tinta del sello aún brilla un poco */ const k = (Z.t * .5) % 1; if (k > .25) return; RZ(Z, Z.wu - 17 + Math.round(k * 40), Z.hu - 17, 1, 1, [255, 160, 160], .8); } };
  /* ---------- PELLEJO (Aguijón) ---------- */
  F.pellejo = { entrada: 'cae', letra: 'grabado', sonido: 'tambor', mayus: true,
    colores() { return { papel: [200, 160, 112], tinta: [44, 24, 18], borde: [96, 62, 40], mancha: [176, 134, 88], tiento: [70, 44, 30], tientoL: [150, 110, 76], quema: [64, 40, 30], tabTinta: [250, 230, 200], marca: [150, 60, 40] }; },
    medidas: () => ({ slot: { x: 12, y: 8, w: 34, h: 34 }, tx: 53, der: 14, tabX: 14, tabSube: 7 }),
    pinta(u, Z) { const { wu: w, hu: h, C } = Z;
      /* la piel: borde irregular, con dos lóbulos (las patas del pellejo) */
      for (let y = 0; y < h; y++) { const a = Math.round(1 + Math.sin(y * .5) * 1 + hsh(y, 321) * 1.5), b = Math.round(1 + Math.sin(y * .43 + 2) * 1 + hsh(y, 322) * 1.5);
        R(u, a, y, w - a - b, 1, C.borde); R(u, a + 1, y, w - a - b - 2, 1, C.papel); }
      for (let x = 0; x < w; x++) { const t = Math.round(hsh(x, 323) * 1.4 + (x % 37 < 4 ? 1 : 0)); if (t) u.clearRect(x, 0, 1, t); if (t) P(u, x, t, C.borde); const v = Math.round(hsh(x, 324) * 1.4 + (x % 41 < 4 ? 1 : 0)); if (v) u.clearRect(x, h - v, 1, v); if (v) P(u, x, h - v - 1, C.borde); }
      encima(u, () => { ruido(u, 0, 0, w, h, [90, 56, 30], .1, 325, .4); for (let k = 0; k < 9; k++) ovalo(u, 8 + hsh(k, 326) * (w - 16), 6 + hsh(k, 327) * (h - 12), 2 + hsh(k, 328) * 4, 1 + hsh(k, 329) * 2, C.mancha);
        /* la quemadura, abajo a la derecha */ ovalo(u, w - 22, h - 8, 7, 4, mix(C.papel, C.quema, .45)); ovalo(u, w - 22, h - 8, 4, 2, C.quema); });
      /* el tiento: puntadas cruzadas por todo el borde */
      for (let x = 6; x < w - 6; x += 6) { linea(u, x, 3, x + 3, 5, C.tiento); P(u, x + 1, 3, C.tientoL); linea(u, x, h - 6, x + 3, h - 4, C.tiento); P(u, x + 1, h - 6, C.tientoL); }
      for (let y = 7; y < h - 7; y += 6) { linea(u, 3, y, 5, y + 3, C.tiento); linea(u, w - 4, y, w - 6, y + 3, C.tiento); } },
    retrato(u, Z) { const s = Z.slot, C = Z.C; caja(u, s.x - 2, s.y - 2, s.w + 4, s.h + 4, 3, C.tiento); caja(u, s.x - 1, s.y - 1, s.w + 2, s.h + 2, 2, C.mancha); caja(u, s.x, s.y, s.w, s.h, 2, [66, 50, 44]);
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; P(u, Math.round(s.x + s.w / 2 + Math.cos(a) * (s.w / 2 + 1.5)), Math.round(s.y + s.h / 2 + Math.sin(a) * (s.h / 2 + 1.5)), C.tientoL); } },
    pestana(u, Z) { const T = Z.tab, C = Z.C; caja(u, T.x, T.y, T.w, T.h, 2, C.tiento); caja(u, T.x + 1, T.y + 1, T.w - 2, T.h - 1, 1, mix(C.tiento, C.marca, .5)); },
    vivoAlto(Z) { /* una brasa que se apaga en la quemadura */ const b = .3 + .3 * Math.sin(Z.t * 1.7); RZ(Z, Z.wu - 23, Z.hu - 9, 2, 1, [255, 140, 60], b); } };
  if (typeof BOCADILLO_TIMBRES !== 'undefined') { const T = BOCADILLO_TIMBRES, V = () => AU.bV, h = b => hsh(b.t * 13.7, b.f * .01);
    /* el cartón: un roce seco de rotulador; al acabar, la campanilla de feria */
    T.carton = (at, b) => { if (h(b) < .4) noiseHit(at, .03, { type: 'bandpass', f: 1600 + h(b) * 900, q: 3, vol: .025, dest: V() }); if (b.fin) { tone(1568, at + .12, .18, .014, 'triangle', null, V()); tone(2093, at + .2, .26, .012, 'triangle', null, V()); } };
    /* la estampa: teclas de máquina y, al acabar, el golpe del sello sobre el albarán */
    T.estampa = (at, b) => { T.tecla && T.tecla(at, b); if (b.fin) { noiseHit(at + .16, .06, { type: 'lowpass', f: 500, vol: .09, dest: V() }); tone(96, at + .16, .1, .04, 'sine', 70, V()); } };
    /* el tambor: el cuero que retumba bajo, poco y seco */
    T.tambor = (at, b) => { if (h(b) < .18) tone(70 + h(b) * 30, at, .08, .02, 'sine', 50, V()); if (b.fin) { noiseHit(at + .12, .09, { type: 'lowpass', f: 300, vol: .08, dest: V() }); tone(58, at + .12, .22, .05, 'sine', 40, V()); } }; }
}
if (typeof BOCADILLOS !== 'undefined') Object.assign(BOCADILLOS, {
  tenazas: { fam: 'etiqueta' }, patrona: { fam: 'albaran' }, aguijon: { fam: 'pellejo' },
  caravana: { fam: 'albaran', variante: 'caravana' }, escarabajo: { fam: 'albaran', variante: 'caravana' }, mercado: { fam: 'etiqueta', variante: 'mercado' },
  lagarto: { fam: 'etiqueta', variante: 'mercado' }, camaleon: { fam: 'etiqueta', variante: 'mercado' }, tortuga: { fam: 'etiqueta', variante: 'mercado' } });
if (typeof BOCADILLO_NOMBRES !== 'undefined') Object.assign(BOCADILLO_NOMBRES, {
  tenazas: { es: 'TENAZAS', en: 'PINCERS' }, patrona: { es: 'LA PATRONA', en: 'THE BOSS' }, aguijon: { es: 'AGUIJÓN', en: 'STINGER' },
  caravana: { es: 'LA CARAVANA', en: 'THE CARAVAN' }, escarabajo: { es: 'ESCARABAJO', en: 'BEETLE' }, mercado: { es: 'EL MERCADO', en: 'THE MARKET' }, lagarto: { es: 'LAGARTO', en: 'LIZARD' },
  camaleon: { es: 'CAMALEÓN', en: 'CHAMELEON' }, tortuga: { es: 'TORTUGA', en: 'TORTOISE' } });
/* =====================================================================
   LAS FICHAS (en las tablas de 10_reparto.js, con rep2FichaSK de 11_reparto2.js: monstruoSK las usa tal cual)
   ===================================================================== */
rep2FichaSK('tenazas', 'Tenazas', 'Cangrejo ermitaño chatarrero: su concha es una olla llena de espadas; charlatán de feria', { base: 430, paso: 1.06, onda: 'square' },
  REP3_PAL_TENAZAS_SK, 50, 82, 30, 34, [50, 38, 82, 70], rep3TenPoseSK, REP3_ANIM_TEN_SK,
  { reposo: .4, hablar: .13, saca: .21, muestra: .3, rebusca: .25, da: .16, cobra: .2, andar: .12 }, ['saca', 'rebusca', 'da', 'cobra'], { andar: 1 },
  ['espada', 'faltan', 'lleva', 'n', 'viento']);
rep2FichaSK('patrona', 'La Patrona', 'Escarabaja pelotera, jefa de la caravana: gafas de arena, pañuelo y ábaco; seca y exacta', { base: 290, paso: 1.04, onda: 'square' },
  REP3_PAL_PATRONA_SK, 40, 72, 44, 24, [35, 17, 61, 43], rep3PatronaSK, REP3_ANIM_PAT_SK,
  { reposo: .45, hablar: .14, abaco: .16, sella: .14, da: .2, empuja: .13, andar: .12 }, ['sella'], { andar: 1, empuja: 1 },
  ['lleva', 'cuentas', 'quedan', 'viento']);
for (const V of ['escarabajo1', 'escarabajo2', 'escarabajo3', 'escarabajo4'])
  rep2FichaSK(V, { escarabajo1: 'Escarabajo de cobre', escarabajo2: 'Escarabajo verdín', escarabajo3: 'Escarabajo de acero', escarabajo4: 'Escarabajo de oro viejo' }[V],
    'Escarabajo de la caravana: empuja una bola enorme y se asusta de todo', { base: 520 + 40 * +V.slice(-1), paso: 1.08, onda: 'triangle' },
    { ...REP3_PAL_ESC_BASE_SK, ...REP3_METALES_SK[V] }, 24, 32, 16, 12, [26, 14, 46, 34], o => rep3EscarabajoSK(o, V), REP3_ANIM_ESC_SK,
    { reposo: .4, andar: .1, rueda: .12, desbandada: .07, susto: .2 }, ['susto'], { andar: 1, rueda: 1, desbandada: 1.6 }, ['compra', 'sudor']);
rep2FichaSK('aguijon', 'Aguijón', 'Escorpión viejo: el aguijón vendado, cicatrices y una pinza mellada; habla poco y seco', { base: 150, paso: 1.02, onda: 'square' },
  REP3_PAL_AGUIJON_SK, 44, 66, 30, 30, [48, 40, 72, 64], rep3AguijonSK, REP3_ANIM_AG_SK,
  { reposo: .5, andar: .13, hablar: .16, asiente: .14, toque: .1, cuenta: .4, grita: .12 }, ['asiente', 'toque'], { andar: 1 }, ['n', 'venda']);
for (const V of Object.keys(REP3_LAGARTOS_SK))
  rep2FichaSK(V, { lagarto1: 'Lagarto del cántaro', lagarto2: 'Lagarto viejo', lagarto3: 'Lagarto mercader', lagarto4: 'Lagartija de la cesta' }[V], 'Extra del mercado: lagarto con turbante y túnica',
    { base: { lagarto1: 400, lagarto2: 300, lagarto3: 340, lagarto4: 560 }[V], paso: 1.05, onda: 'triangle' }, rep3PalLagartoSK(V), 30, 58, 34 + REP3_LAGARTOS_SK[V].alto, 14, [26, 20, 48, 42],
    o => rep3LagartoPoseSK(o, V), REP3_ANIM_LAG_SK, { reposo: .45, andar: .12, regatea: .2, hablar: .14 }, [], { andar: 1 }, ['lleva']);
rep2FichaSK('camaleon', 'Camaleón', 'Extra del mercado: cambia de color cuando regatea', { base: 470, paso: 1.1, onda: 'triangle' }, REP3_PAL_CAM_SK, 28, 54, 36, 12, [24, 14, 46, 36],
  rep3CamaleonSK, REP3_ANIM_CAM_SK, { reposo: .4, andar: .13, regatea: .2, hablar: .14 }, [], { andar: 1 }, ['color', 'lleva']);
rep2FichaSK('tortuga', 'Tortuga', 'Extra del mercado: vende a la sombra y se abanica', { base: 220, paso: 1.02, onda: 'triangle' }, REP3_PAL_TORTUGA_SK, 28, 50, 32, 16, [28, 16, 48, 36],
  rep3TortugaSK, REP3_ANIM_TOR_SK, { reposo: .6, abanico: .18, hablar: .16 }, [], {}, []);
/* =====================================================================
   EN EL MUNDO · rep3SerSK = monstruoSK + los puntos de enganche de cada cuadro, ya en el mundo ([x, alto en cm, z])
   ===================================================================== */
const REP3_PUNTOS_SK = ['pinza', 'pinzaF', 'boca', 'olla', 'ojo', 'punta', 'mano', 'manoF', 'sello', 'abaco', 'bola', 'frasco', 'aguijon', 'cabeza3'];
function rep3SerSK(put_, t, id, x, z, o = {}) {
  const q = { ...o };
  if (Array.isArray(q.faltan)) q.faltan = [...q.faltan].sort().join(',');
  if (q.viento === undefined && (q.lleva === 'ganga' || q.espada === 'ganga')) q.viento = Math.floor(t * 6) % 4 / 4;
  if (typeof q.n === 'number') q.n = Math.max(0, Math.min(4, Math.round(q.n)));
  if (typeof rep3AntesSK === 'function') rep3AntesSK(id, t, q, x);
  const R = monstruoSK(put_, t, id, x, z, q); if (!R) return null;
  const f = rep2CuadroSK(id, t, q), g = f && ELENCO[id] ? elencoCanvas(id, f).grid : null, y = q.y ?? 0;
  if (g) for (const key of REP3_PUNTOS_SK) if (g[key]) R[key] = rep2MundoSK(id, x, y, z, q, g[key]);
  return R;
}
/* =====================================================================
   BRUSCA · tira (capítulo 3, el arrastre del montaje): clavada de patas, el cuello tendido y la cabeza a ras de arena, con la punta de
   Ganga entre los dientes; recula. Se envuelve ELENCO.brusca.frame (sin tocar 10_reparto.js), como el «come» de 11_reparto2.js.
   La boca queda en (24, −5) px desde el punto entre las patas (REP3_BRUSCA_BOCA_SK): a la altura de la punta de la espada de SKI
   arrastrado (SKI.ANCLA.arrastrado.punta). Opciones de cuadro: fase (las patas), dy, aprieta (el ojo cerrado del esfuerzo).
   ===================================================================== */
const REP3_BRUSCA_BOCA_SK = [24, 5];
function rep3BruscaTiraSK(o = {}) {
  const C = repCuadroSK(70, 56, 30, 55), PEL = 'PABCD', BAR = 'FFfBC', CUE = 'HHhjj', b = o.dy || 0;
  const f = o.fase, L = (ph, x0) => { if (f === undefined) return [x0, 0]; const p = repPasoSK(f + ph, 3, 2); return [x0 + p[0], p[1]]; };
  const pata = (cad, pie, lejos) => C.capa(g => { const kn = repEntreSK(cad, pie, .5); repTuboSK(g, [cad, [kn[0] + (lejos ? -1 : 1), kn[1]], pie], [2.4, 1.6, 1.3], lejos ? 'ABCDD' : PEL);
    repFilasSK(g, pie[0] - 1, pie[1] - 1, ['XXx', 'xXx']); });
  /* recula: la grupa baja y atrás, las patas de delante clavadas por delante */
  const dF = L(.5, 13), dT = L(0, -12), cF = L(0, 9), cT = L(.5, -16);
  pata([10, -15 + b], dF, true); pata([-11, -15 + b], dT, true);
  C.capa(g => { repTuboSK(g, [[-21, -21 + b], [-25, -24 + b]], [1.8, .8], PEL); repElSK(g, -4, -19 + b, 15, 8, PEL, { rot: .1 }); repElSK(g, -15, -19 + b, 6, 7.5, PEL); repElSK(g, 7, -21 + b, 7.5, 7.5, PEL);
    for (let x = -16; x <= 11; x += 2) repPonSK(g, x, -11 + b + ((x * 3) & 1), 'B'); for (let x = -13; x <= 5; x += 3) repSobreSK(g, x, -13 + b, 'f', 'BC');
    for (const [x, y] of [[-9, -24], [-3, -25], [3, -24], [-12, -18], [-1, -17]]) repSobreSK(g, x, y + b, 'B', 'PA'); });
  pata([6, -15 + b], cF, false); pata([-15, -15 + b], cT, false);
  /* el cuello tendido hacia delante y abajo */
  C.capa(g => { repTuboSK(g, [[8, -22 + b], [13, -16], [17, -11]], [5, 4.4, 4], PEL); });
  /* el cuerno y la oreja de lejos */
  C.capa(g => { repTuboSK(g, [[18, -15], [14, -19], [9, -19]], [1.4, 1, .5], 'hhjjj'); repTuboSK(g, [[15, -12], [10, -10]], [1.6, .6], 'BBCDD'); });
  /* la cabeza, el hocico pegado a la arena, los dientes apretados sobre la hoja */
  C.capa(g => { repElSK(g, 18, -11, 5.5, 4.8, PEL); repTuboSK(g, [[19, -10], [24.5, -6.5]], [4, 2.8], PEL);
    repPonSK(g, 25, -8, 'N'); repPonSK(g, 26, -7, 'N'); repPonSK(g, 24, -9, 'D');
    repFilasSK(g, 15, -13, o.aprieta ? ['DDDD', 'kkkk'] : ['CCCC', 'Ykkk', 'yYYy']);
    repFilasSK(g, 23, -5, ['FkF']); });
  /* la quijada y la barba, que barre la arena */
  C.capa(g => { repFilasSK(g, 21, -4, ['DDDD']); repPolSK(g, [[19, -3], [23, -3], [21, 0], [19, -1]], BAR, { cur: .6 }); });
  /* la oreja de cerca (hacia atrás) y el cuerno de cerca */
  C.capa(g => { repTuboSK(g, [[15, -12], [11, -11], [7, -9]], [2, 1.5, .6], PEL); repLineaSK(g, 13, -11, 9, -10, 'E'); });
  C.capa(g => { repTuboSK(g, [[17, -15], [14, -20], [9, -22], [7, -20]], [1.7, 1.3, .8, .5], CUE); repPonSK(g, 14, -19, 'h'); repPonSK(g, 11, -21, 'h'); });
  return C.out;
}
if (typeof REP_ANIM_SK !== 'undefined' && REP_ANIM_SK.brusca) {
  REP_ANIM_SK.brusca.tira = repN8(8, i => ({ fase: 1 - i / 8, dy: i % 4 === 1 ? 1 : 0, aprieta: i % 4 < 2 ? 1 : 0 }));
  REP_ANIM_T_SK.brusca.tira = .09;
  if (typeof ELENCO !== 'undefined' && ELENCO.brusca) { const F1 = ELENCO.brusca.frame;
    ELENCO.brusca.frame = function (o = {}) { if (o.anim !== 'tira') return F1.call(this, o);
      const L = REP_ANIM_SK.brusca.tira, q = { ...L[(((o.i || 0) % L.length) + L.length) % L.length], ...o }; delete q.anim; delete q.i; return rep3BruscaTiraSK(q); }; }
}
/* lo que se decide con t antes de pintar: el camaleón cambia de color al regatear (si no se le da o.color) */
function rep3AntesSK(id, t, q) { if (id === 'camaleon' && q.color === undefined) q.color = q.anim === 'regatea' ? Math.floor(Math.max(0, t - (q.t0 || 0)) * 2.5) % 8 : 0; }
/* en la carga del capítulo 3: lo que no precalienta 10_reparto.js (las otras espadas de Tenazas, las bolas que ruedan, la utilería) */
if (typeof LOAD_SERIE_SK !== 'undefined') LOAD_SERIE_SK.push(['Rodando las bolas de la caravana…', () => { if (!rep3Cap3SK() || typeof elencoCanvas !== 'function') return;
  for (const espada of ['lamento', 'sinnombre', 'ganga']) for (const anim of ['saca', 'muestra']) for (let i = 0; i < REP_ANIM_SK.tenazas[anim].length; i++) elencoCanvas('tenazas', { anim, i, espada });
  for (const r of [18, 24]) for (let k = 0; k < 16; k++) elencoCanvas(rep3BolaIdSK(r), { giro: k, semilla: 0 });
  elencoCanvas(rep3BolaIdSK(18), { giro: 0, semilla: 0, rota: 1 });
  for (const tipo of ['partecielos', 'lamento', 'sinnombre', 'ganga']) elencoCanvas(rep3UtilIdSK('espada'), { tipo, ang: Math.round(-Math.PI / 2 / .05) * .05 }); }]);
