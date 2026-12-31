/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LA COMPAÑÍA GRIS (agente K5): Brann Hollvard, Pim, el ogro de la olla y los trasgos,
   su utilería (el cuaderno, las bolsas de paga, los tarros y la caravana, el cañón, el cuerno, el mazo, los números) y sus papeles.
   Son LOS MISMOS del capítulo 1 (../src/10_reparto.js, que no se toca): mismas paletas (REP_PAL_*_SK), mismo kit de rejillas
   (repCuadroSK, repTuboSK, repElSK…), misma escala (2,6 cm por píxel), mismas proporciones. Sus funciones de dibujo se han copiado aquí
   tal cual y se han abierto (brazos, manos, piernas, cuerpo sentado, colgando, tumbado, de espaldas) para las poses nuevas; con las opciones
   del capítulo 1 dan los mismos cuadros, píxel a píxel (IDENT=1 node pruebas/compania.js; solo cambian la punta de la cuchara del ogro y de la
   lanza en «hurra», que el capítulo 1 recortaba por arriba).
   Brann lleva en este capítulo un CASCO de cuernos (hierro con remaches de latón, carrillera y nasal) que se quita en SKCUE.casco.

   API (todo es función de t; nada guarda estado entre cuadros):
   · ciaSK(put_, t, id, x, z, o) → R = { cabeza, pies, an: { nombre: [x, alto cm, z] … } }  (los anclajes del cuadro que se está pintando)
       id: 'brann' | 'pim' | 'ogro' | 'trasgo1' | 'trasgo2' | 'trasgo3' | 'trasgo' (relleno: o.sem 0…5 elige cuál de los seis)
       Las opciones de monstruoSK: anim, t0, i, dir, k, y, expr, mira, vuelve, lento, loop/una, luz, borde, sil, sombra, zs, a, habla
       (de serie: su línea de DLG, con who 'brann' | 'pim' | 'trasgos'; el relleno no habla salvo o.habla).
       Más: o.fuego (de serie true: la luz de la fragua desde abajo, horneada en el sprite; 0…1 = más o menos viva, a octavos; false = sin luz),
            o.alba 0…1 (el alba la enfría y pone un borde rosa arriba, a cuartos); o.luz / o.borde / o.sil: la luz del motor, por cuadro (más cara),
            brann: o.casco (de serie ciaCascoSK(t): 1 hasta SKCUE.casco, 0 después; sinCasco y disculpa traen el suyo),
            ogro: o.olla (de serie: calada desde SKRUE.olla hasta el final de SKRUE), o.cuchara (false la quita),
            trasgos y Pim: o.num (el número que lleva en fila: 1…9), o.arma (false: sin lanza, pala ni farol).
       Las animaciones están en REP_ANIM_SK.ciaBrann / ciaOgro / ciaPim / ciaT1… (tablas abiertas: se pueden ampliar desde fuera).
   · ciaAnimsSK(id) → la lista de animaciones de ese personaje; ciaDuraSK(id, anim) → segundos de una vuelta.
   · ciaCascoSK(t) · CIA_FUEGO_SK (la luz de la fragua) · ciaLuzSK(k, alba) (la misma, con intensidad k y el alba que la enfría).
   · ciaPintaSK(put_, id, f, x, z, o, cab): repPintaSK con la luz horneada · ciaLienzoSK(id, f, fx): el lienzo ya teñido y recortado.
   · Grupos: ciaOjosSK(put_, t, x, z, o) (ojos en lo oscuro) · ciaMontonSK(put_, t, x, z, o) (el montón) ·
       ciaFilaSK(put_, t, x, z, o) (la fila de seis que cae) · ciaRellenoSK(put_, t, lista, o) (la Compañía, barata).
   · Utilería: ciaUtilSK(put_, t, que, x, y, z, o) · ciaTarroSK(put_, t, x, z, o) · ciaTarrosSK(put_, t, x, z, o) ·
       ciaCaravanaSK(put_, t, x, z, o) · ciaCanonSK(put_, t, x, z, o) · ciaDosTarrosSK(put_, t, x, z, o).
   · Papeles (insertos, en pantalla): ciaInsertoSK(t, que, o) y ciaInsertoMundoSK(put_, t, que, x, y, z, o).
   Todos los anclajes en cm desde los pies (x hacia donde mira, alto hacia arriba): ver CIA_ANCLAS_DOC_SK al final y el informe.
   ===================================================================== */
const CIA_CM_SK = REP_CELL_SK;
/* la luz de la fragua: todo lo ilumina el fuego desde abajo (un tinte cálido y el borde de abajo al rojo); con el alba se enfría un poco */
function ciaLuzSK(k = 1, alba = 0) { const a = 1 - .5 * repClampSK(alba); return { luz: [repLerpSK(1, .92, k), { col: [255, 110, 40], a: .07 * k * a, modo: 'screen' }],
  borde: [{ col: [255, 150, 70], a: .75 * k * a, lado: 'der' }, { col: [255, 130, 60], a: .5 * k * a, lado: 'abajo' }, { col: alba > .5 ? [255, 206, 222] : [150, 176, 236], a: .34 + .2 * alba, lado: 'arriba' }] }; }
const CIA_FUEGO_SK = ciaLuzSK(1, 0);
function ciaCascoSK(t) { return typeof SKCUE !== 'undefined' && t >= SKCUE.casco ? 0 : 1; }
/* la rodilla doblada hacia delante o hacia arriba (sentado): la que queda a la izquierda del sentido cadera → tobillo */
function ciaRodillaSK(h, a, L1, L2) { const dx = a[0] - h[0], dy = a[1] - h[1], d0 = Math.hypot(dx, dy) || .01, d = Math.min(d0, L1 + L2 - .01), aa = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - aa * aa));
  return [h[0] + aa * dx / d0 + hh * dy / d0, h[1] + aa * dy / d0 - hh * dx / d0]; }
/* girar una rejilla ya hecha (con su contorno): q cuartos de vuelta exactos (sin pérdida) o un ángulo cualquiera (vecino más cercano), alrededor
   del punto de dibujo (px, py); o.asienta: después la baja (o la sube) hasta que lo más bajo toca el suelo y la centra en x (tumbados, montón) */
function ciaGiraSK(g, ang, px = 0, py = 0, o = {}) { const h = g.length, w = g[0].length, out = repRejSK(w, h, g.ox, g.oy), q = Math.round(ang / (Math.PI / 2)), exacto = Math.abs(ang - q * Math.PI / 2) < 1e-6;
  const ca = exacto ? [1, 0, -1, 0][((q % 4) + 4) % 4] : Math.cos(ang), sa = exacto ? [0, 1, 0, -1][((q % 4) + 4) % 4] : Math.sin(ang);
  let x0 = 1e9, x1 = -1e9, y1 = -1e9; const P = [];
  for (let Y = -h; Y < 2 * h; Y++) for (let X = -w; X < 2 * w; X++) { const x = X - g.ox, y = Y - g.oy, dx = x - px, dy = y - py, sx = Math.round(px + dx * ca + dy * sa), sy = Math.round(py - dx * sa + dy * ca), c = repLeeSK(g, sx, sy);
    if (c === '.') continue; P.push([x, y, c]); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  const ox = o.asienta ? -Math.round((x0 + x1) / 2) + (o.cx || 0) : 0, oy = o.asienta ? -y1 + (o.suelo || 0) : 0;
  for (const [x, y, c] of P) repPonSK(out, x + ox, y + oy, c); return out; }

/* =====================================================================
   BRANN HOLLVARD (copia abierta de repBrannSK; con las opciones de antes, idéntico)
   Opciones nuevas de cuadro: bn / bf = [codo x, y, muñeca x, y] (brazo cercano / lejano; la y lleva el respiro dy salvo bnAbs) ·
   manoN / manoF: 'puno' | 'dedo' | 'abierta' | 'agarra' | 'arriba' · bolsaF / bolsaN (la bolsa de paga en esa mano) · pluma (el lápiz) ·
   libro: 'bajo' | 'abierto' | 'cerrado' | 'medio' | 'mano' (cerrado en la mano lejana) | 'pecho' (tumbado) | 'ninguno' · hoja 0…1 (una página
   pasando) · copia 1…3 (una copia suelta en la mano cercana; la 3, IMPUESTOS) · casco 0 | 1 | 'tira' | 'gira' | 'arriba' | 'mano' (+ cdy) ·
   cad (cuánto baja la cadera: 26 = sentado) · cuelga (las patas en el aire) · patas [[x, y], [x, y]] (los tobillos) · tumbado ·
   espaldas (+ giraCab) · ojos nuevos 'arriba', 'aprieta'.
   Anclajes (g.an, px de cuadro desde los pies): manoN, manoF, bolsa, borde, muneca, cabeza, cuaderno.
   ===================================================================== */
const CIA_OJOS_BRANN_SK = Object.assign({}, REP_OJOS_BRANN_SK, { arriba: [['Zkk', 'Zkk', 'DDD'], ['kk', 'kk', 'DD']], aprieta: [['...', 'DDD', '.DD'], ['..', 'DD', '..']] });
function ciaBrannSK(o = {}) {
  const C = repCuadroSK(150, 150, 75, 139), an = {};
  if (o.espaldas) { ciaBrannEspaldasSK(C, o); C.out.an = { cabeza: [0, -96] }; return C.out; }
  const cad = o.cad || 0, b = (o.dy || 0) + cad, pose = o.pose || 'reposo', ph = o.capa || 0, v = o.vuelo || 0, cuelga = !!o.cuelga;
  const PEL = 'PABCD', MOR = 'MMmnn', CUE = 'HHhij', PIEL = 'FFfcd', CUERO = 'QQqww', ACE = 'WSstt', PAN = 'UUuvv', LIB = 'LLllk';
  const ex = o.expr || o.expr0 || 'neutro';
  let aN = [-8, -5], aF = [8, -6];
  if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, 7, 3), p2 = repPasoSK(o.fase + .5, 7, 3); aN = [-7 + p1[0], -5 + p1[1]]; aF = [8 + p2[0], -6 + p2[1]]; }
  if (cad > 12) { aN = [17, -4]; aF = [29, -5]; } else if (cad > 0) { aN = [-2 + cad * .5, -4]; aF = [10 + cad * .5, -5]; }
  if (o.patas) { aN = o.patas[0]; aF = o.patas[1]; }
  const hN = [-7, -36 + b], hF = [8, -37 + b], H0 = [6 + (o.hx || 0), -77 + b + (o.hy || 0)], esp = o.vuelve ? H0[0] + 3 : undefined;
  const sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0;
  /* la capa, detrás: bajo roto que ondea; forro rojo en el borde lejano; pliegues (sentado, se apoya en el suelo) */
  const cb = cad + (cuelga ? 2 : 0);
  C.capa(g => { const P = [[-18, -69 + b], [14, -70 + b], [16, -50 + b], [13, -14 + cb]], D = [0, 2, 1, 3, 0, 1, 3, 2, 0, 2, 4, 1, 0, 2, 1, 3, 0, 2, 1, 0, 3];
    for (let i = 0; i <= 20; i++) { const k = i / 20; P.push([12 - i * 1.8 - Math.round(v * 9 * k * k) - (cad > 12 ? Math.round(k * 10) : 0), Math.min(0, -9 - D[i] + cb + Math.round(Math.sin(ph * REP_TAU_SK + i * .7) * 1.2) - Math.round(v * 6 * k * k))]); }
    P.push([-27 - v * 10 - (cad > 12 ? 10 : 0), Math.min(0, -30 + cb)], [-23, -58 + b]);
    repPolSK(g, P, 'gcdee', { cur: .75 });
    for (const fx of [-19, -12, -5, 3]) for (let y = -56 + b; y <= -9 + cb; y++) { const x = fx + Math.round(Math.sin(y * .18 + ph * REP_TAU_SK + fx) * 1.2 - v * 7 * repClampSK((y + 56) / 48) ** 2);
      if ('cde'.includes(repLeeSK(g, x, y))) { repPonSK(g, x, y, 'e'); if ('cd'.includes(repLeeSK(g, x - 1, y))) repPonSK(g, x - 1, y, 'c'); } }
    for (let y = -66 + b; y <= -9 + cb; y++) { for (let x = 22; x >= -2; x--) if (repLeeSK(g, x, y) !== '.') { repPonSK(g, x, y, 'r'); repPonSK(g, x - 1, y, 'R'); break; } } });
  /* el cuerno y la oreja lejanos */
  C.capa(g => { repTuboSK(g, [repMasSK(H0, 5, -6), repMasSK(H0, 11, -9), repMasSK(H0, 15, -13), repMasSK(H0, 16, -19)], [2.9, 2.3, 1.6, .8], CUE);
    repTuboSK(g, [repMasSK(H0, 15, -13), repMasSK(H0, 16, -19)], [1.5, .8], 'iijjk', { rim: false }); }, esp);
  C.capa(g => { repElSK(g, H0[0] + 12, H0[1] - 3, 4.5, 2, PEL, { rot: -.35 }); repPonSK(g, H0[0] + 13, H0[1] - 3, 'n'); }, esp);
  /* los brazos: s (hombro), e (codo), h (muñeca) */
  let bF = { s: [15, -63 + b], e: [19 + sw * 2, -49 + b], h: [18 + sw * 5, -37 + b] }, bN = { s: [-17, -62 + b], e: [-21 - sw, -48 + b], h: [-18 - sw, -36 + b] }, libro = o.libro || 'bajo';
  if (pose === 'apunta') { bF = { s: [15, -62 + b], e: [21, -50 + b], h: [17, -51 + b] }; bN = { s: [-17, -62 + b], e: [-14, -47 + b], h: [(o.lapiz || 0) - 1, -54 + b] }; libro = 'abierto'; }
  if (pose === 'senala') { const k = o.alza ?? 1; bF = { s: [15, -63 + b], e: [repLerpSK(21, 29, k), repLerpSK(-50, -63, k) + b], h: [repLerpSK(25, 42, k), repLerpSK(-45, -70, k) + b] }; }
  if (o.libro === 'abierto' && pose !== 'apunta') { bF = { s: [15, -62 + b], e: [21, -50 + b], h: [17, -51 + b] }; if (!o.bn) bN = { s: [-17, -62 + b], e: [-14, -47 + b], h: [-1, -54 + b] }; }
  if (o.bf) bF = { s: bF.s, e: [o.bf[0], o.bf[1] + (o.bfAbs ? 0 : b)], h: [o.bf[2], o.bf[3] + (o.bfAbs ? 0 : b)] };
  if (o.bn) bN = { s: bN.s, e: [o.bn[0], o.bn[1] + (o.bnAbs ? 0 : b)], h: [o.bn[2], o.bn[3] + (o.bnAbs ? 0 : b)] };
  const manoF = o.manoF || (pose === 'senala' ? 'dedo' : 'puno'), manoN = o.manoN || 'puno';
  const brazo = (B, mano, bolsa, lado) => { let mm = null; C.capa(g => { repTuboSK(g, [B.s, B.e, B.h], [6.4, 5.4, 4.8], PEL);
    repTuboSK(g, [repEntreSK(B.e, B.h, .35), repEntreSK(B.e, B.h, .82)], [5.5, 5.2], CUERO);
    const bm = repEntreSK(B.e, B.h, .6); repPonSK(g, bm[0], bm[1], 'O');
    const dx = B.h[0] - B.e[0], dy = B.h[1] - B.e[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L], m = repMasSK(B.h, u[0] * 2.5, u[1] * 2.5);
    an['mano' + lado] = m; an['muneca' + lado] = repEntreSK(B.e, B.h, .85);
    mm = m; if (bolsa) an.bolsa = [m[0], m[1] + 8];
    if (mano === 'abierta') { repElSK(g, m[0], m[1], 5, 4.2, PEL); for (const a of [-.5, 0, .45]) { const ca = Math.cos(a), sa = Math.sin(a), w = [u[0] * ca - u[1] * sa, u[0] * sa + u[1] * ca]; repTuboSK(g, [repMasSK(m, w[0] * 3, w[1] * 3), repMasSK(m, w[0] * 7, w[1] * 7)], [1.4, 1.1], PEL); } }
    else repElSK(g, m[0], m[1], 4.6, 4.2, PEL);
    if (mano === 'dedo') repTuboSK(g, [repMasSK(m, u[0] * 2, u[1] * 2), repMasSK(m, u[0] * 7, u[1] * 7)], [1.5, 1.2], PEL);
    else if (mano === 'arriba') repTuboSK(g, [repMasSK(m, 0, -2), repMasSK(m, .5, -9)], [1.5, 1.2], PEL);
    else if (mano === 'agarra') { repLineaSK(g, m[0] - 3, m[1] - 3, m[0] + 3, m[1] - 3, 'C'); repLineaSK(g, m[0] - 3, m[1] - 2, m[0] + 3, m[1] - 2, 'A', true); an.borde = [m[0], m[1] - 4]; }
    else if (mano !== 'abierta') { repPonSK(g, m[0] + u[0] * 2 - u[1] * 2, m[1] + u[1] * 2 + u[0] * 2, 'C'); repPonSK(g, m[0] + u[0] * 2, m[1] + u[1] * 2, 'C'); } });
    /* la bolsa cuelga del puño, en su propia capa (con su contorno): la mano agarra el cuello */
    if (bolsa && mm) { const q = mm; C.capa(g => ciaBolsaPintaSK(g, q[0], q[1] + 3, 1.35)); C.capa(g => repElSK(g, q[0], q[1], 4.6, 4.2, PEL)); } };
  /* el cuaderno en la mano lejana (cerrado, medio abierto o colgando): va antes que el brazo lejano para que la mano lo tape */
  const libroMano = (h, modo) => C.capa(g => { if (modo === 'medio') { repPolSK(g, [[h[0] - 9, h[1] - 10], [h[0] + 1, h[1] - 7], [h[0] + 1, h[1] + 5], [h[0] - 9, h[1] + 3]], LIB, { cur: .4 });
      repPolSK(g, [[h[0] + 1, h[1] - 7], [h[0] + 9, h[1] - 12], [h[0] + 9, h[1]], [h[0] + 1, h[1] + 5]], 'YYYyy', { cur: .3 }); repLineaSK(g, h[0] + 2, h[1] - 5, h[0] + 7, h[1] - 8, 'y'); }
    else { const q = [[h[0] - 7, h[1] - 9], [h[0] + 6, h[1] - 10], [h[0] + 7, h[1] + 5], [h[0] - 6, h[1] + 6]]; repPolSK(g, q, LIB, { cur: .5 }); repLineaSK(g, h[0] - 6, h[1] + 5, h[0] + 6, h[1] + 4, 'Y');
      for (const [x, y] of [[-6, -8], [5, -9], [6, 4], [-5, 5]]) repPonSK(g, h[0] + x, h[1] + y, 'O'); repFilasSK(g, h[0] - 2, h[1] - 3, ['YYYY', 'YkkY', 'YYYY']); }
    an.cuaderno = [h[0], h[1] - 2]; });
  if (libro === 'mano') libroMano(bF.h, libro);
  brazo(bF, manoF, o.bolsaF, 'F');
  /* las piernas: pantalón de lana, pierna peluda, mechón y pezuña hendida (sentado: la rodilla arriba) */
  const pierna = (h, a) => C.capa(g => { const kn = cad > 0 ? ciaRodillaSK(h, a, 17, 15) : repRodillaSK(h, a, 17, 15, 1);
    repTuboSK(g, [h, kn], [6.6, 5.2], PAN); repTuboSK(g, [repEntreSK(h, kn, .78), kn], [5.6, 5.3], 'UUuvv', { l: .25 });
    repTuboSK(g, [kn, a], [4.6, 3.4], PEL); repElSK(g, a[0] - .5, a[1] + .5, 4.6, 2.2, PEL);
    repPolSK(g, [[a[0] - 4, a[1] + 1.5], [a[0] + 5, a[1] + 1.5], [a[0] + 6, a[1] + 6], [a[0] - 5, a[1] + 6]], 'XXxxk', { cur: .6 });
    repLineaSK(g, a[0] + 1, a[1] + 3, a[0] + 1, a[1] + 5, 'k'); });
  if (cad <= 12) { pierna(hF, aF); pierna(hN, aN); }
  /* el torso: barriga y pecho en el jubón de cuero; pelo del pecho en la V; costuras; correa cruzada; cinto con hebilla */
  C.capa(g => { repElSK(g, 2, -42 + b, 17, 11, CUERO); repElSK(g, 0, -55 + b, 19, 15, CUERO);
    repPolSK(g, [[-5, -71 + b], [13, -71 + b], [5, -51 + b]], PEL, { cur: .5, rim: false });
    for (let y = -66 + b; y <= -40 + b; y += 1) { if ((y & 3) === 0) { repSobreSK(g, -12, y, 'w', 'Qq'); repSobreSK(g, 15, y, 'w', 'Qq'); } }
    repLineaSK(g, -15, -66 + b, 16, -39 + b, 'w', 'Qqw'); repLineaSK(g, -14, -67 + b, 17, -40 + b, 'q', 'Qqw'); repLineaSK(g, -16, -65 + b, 15, -38 + b, 'w', 'Qqw');
    for (const k of [.3, .62]) { const p = repEntreSK([-15, -66 + b], [16, -39 + b], k); repFilasSK(g, p[0], p[1] - 1, ['ss', 'st']); }
    for (let x = -17; x <= 18; x++) { repSobreSK(g, x, -36 + b, 'w'); repSobreSK(g, x, -35 + b, 'w'); repSobreSK(g, x, -34 + b, 'q'); }
    repFilasSK(g, 3, -37 + b, ['SSSS', 'SttS', 'sSSs']);
    for (let x = -14; x <= 16; x += 3) repSobreSK(g, x, -45 + b + ((x * 7) & 1), 'q', 'Q'); });
  if (cad > 12) { pierna(hF, aF); pierna(hN, aN); }   /* sentado: los muslos van por delante de la barriga */
  /* el cuello de piel gris sobre los hombros, y el broche de la capa */
  C.capa(g => { repElSK(g, -1, -67 + b, 21, 5.5, PIEL); for (let x = -19; x <= 18; x += 3) { repPonSK(g, x, -61 + b, 'f'); repPonSK(g, x + 1, -61 + b, 'c'); repPonSK(g, x, -60 + b, 'c'); }
    for (let x = -18; x <= 17; x += 4) repSobreSK(g, x, -66 + b, 'f', 'F');
    repFilasSK(g, -9, -65 + b, ['.OO.', 'OooO', '.OO.']); });
  /* la cabeza: cráneo, quijadas, morro, tupé, ollares, aro, boca, ojos y cejas */
  C.capa(g => { repElSK(g, H0[0], H0[1], 10, 9, PEL, { l: .2 }); repElSK(g, H0[0] + 3, H0[1] + 6, 8.5, 5, PEL, { l: .15 });
    repElSK(g, H0[0] + 10, H0[1] + 6, 7.5, 5.5, MOR, { rot: .12 });
    for (let x = H0[0] + 4; x <= H0[0] + 14; x++) repSobreSK(g, x, H0[1] + 1 + Math.round((x - H0[0] - 9) ** 2 / 30), 'n', 'Mm');
    repElSK(g, H0[0] - 1, H0[1] - 8, 6, 2.6, 'BCCDD', { rim: false }); for (const [x, y] of [[-5, -10], [-2, -11], [1, -11], [3, -10], [-6, -8]]) repPonSK(g, H0[0] + x, H0[1] + y, 'C');
    repPonSK(g, H0[0] + 12, H0[1] + 4, 'k'); repPonSK(g, H0[0] + 13, H0[1] + 4, 'N'); repPonSK(g, H0[0] + 16, H0[1] + 3, 'k');
    if (o.boca) { repFilasSK(g, H0[0] + 6, H0[1] + 9, ['kkkkkkkk', '.kEEEkk.', '..kkkk..']); }
    else { repLineaSK(g, H0[0] + 6, H0[1] + 10, H0[0] + 15, H0[1] + 9, 'n'); if (o.lengua) repFilasSK(g, H0[0] + 15, H0[1] + 10, ['E', 'E']); }
    repFilasSK(g, H0[0] + 12, H0[1] + 6, ['.OO.', 'O..O', 'O..O', '.oo.']);
    const E = CIA_OJOS_BRANN_SK[ex] || CIA_OJOS_BRANN_SK.neutro, sw2 = s => o.mira === -1 ? s.split('').reverse().join('') : s;
    repFilasSK(g, H0[0] + 1, H0[1] - 3, E[0].map(sw2)); repFilasSK(g, H0[0] + 8, H0[1] - 4, E[1].map(sw2));
    const cj = ex === 'serio' || ex === 'abajo' || ex === 'aprieta' ? 0 : ex === 'sorpresa' || ex === 'arriba' ? -2 : -1;
    repLineaSK(g, H0[0], H0[1] - 4 + cj, H0[0] + 4, H0[1] - 4 + cj + (ex === 'triste' ? 1 : 0), 'D'); repLineaSK(g, H0[0] + 7, H0[1] - 5 + cj, H0[0] + 10, H0[1] - 5 + cj - (ex === 'triste' ? 1 : 0), 'D'); }, esp);
  an.cabeza = [H0[0], H0[1] - 12];
  /* la oreja cercana */
  C.capa(g => { repElSK(g, H0[0] - 10, H0[1] - 1, 5.5, 2.4, PEL, { rot: .3 }); repLineaSK(g, H0[0] - 13, H0[1] - 1, H0[0] - 8, H0[1], 'n'); }, esp);
  /* el casco puesto (o atascado en los cuernos): entre la cabeza y el cuerno cercano, que asoma por su agujero */
  const casco = o.casco, enCabeza = casco === 1 || casco === true || casco === 'tira' || casco === 'gira';
  if (enCabeza) C.capa(g => ciaCascoBrannSK(g, H0[0], H0[1] + (o.cdy || 0), casco === 'gira' ? 'gira' : 'puesto'), esp);
  /* el cuerno cercano */
  C.capa(g => { repTuboSK(g, [repMasSK(H0, -5, -6), repMasSK(H0, -12, -8), repMasSK(H0, -17, -12), repMasSK(H0, -18, -19)], [3.3, 2.6, 1.8, 1], CUE);
    repTuboSK(g, [repMasSK(H0, -17, -12), repMasSK(H0, -18, -19)], [1.7, 1], 'iijjk', { rim: false });
    for (const k of [.2, .4]) { const p = repEntreSK(repMasSK(H0, -5, -6), repMasSK(H0, -12, -8), k * 2); repPonSK(g, p[0], p[1] + 1, 'i'); } }, esp);
  if (casco === 'arriba') C.capa(g => ciaCascoBrannSK(g, H0[0], H0[1] + (o.cdy ?? -16), 'puesto'));
  /* el cuaderno bajo el brazo (tapas de cuero con cantoneras de latón y el canto de las hojas) */
  if (libro === 'bajo') C.capa(g => { const q = [[-27, -55 + b], [-8, -57 + b], [-7, -40 + b], [-26, -38 + b]]; repPolSK(g, q, LIB, { cur: .5 });
    repLineaSK(g, -26, -54 + b, -8, -56 + b, 'Y'); repLineaSK(g, -26, -53 + b, -8, -55 + b, 'y');
    for (const [x, y] of [[-9, -54], [-8, -42], [-25, -52], [-25, -40]]) { repPonSK(g, x, y + b, 'O'); repPonSK(g, x + (x > -20 ? -1 : 1), y + b, 'o'); }
    repFilasSK(g, -14, -50 + b, ['YYYY', 'YkkY', 'YYYY']); an.cuaderno = [-17, -48 + b]; });
  if (libro === 'pecho') C.capa(g => { const q = [[-4, -58 + b], [14, -59 + b], [15, -44 + b], [-3, -43 + b]]; repPolSK(g, q, LIB, { cur: .5 }); repFilasSK(g, 4, -53 + b, ['YYYY', 'YkkY', 'YYYY']); an.cuaderno = [5, -51 + b]; });
  /* el cuaderno abierto, la mano lejana que lo sujeta; la página que pasa (hoja) */
  if (libro === 'abierto') C.capa(g => { repPolSK(g, [[-6, -59 + b], [8, -56 + b], [20, -60 + b], [20, -49 + b], [8, -46 + b], [-6, -49 + b]], LIB, { cur: .4 });
    repPolSK(g, [[-5, -58 + b], [8, -55 + b], [8, -47 + b], [-5, -50 + b]], 'YYYyy', { cur: .3, rim: false, borde: false });
    repPolSK(g, [[8, -55 + b], [19, -59 + b], [19, -50 + b], [8, -47 + b]], 'YYYyy', { cur: .3, rim: false, borde: false });
    for (let j = 0; j < 3; j++) { repLineaSK(g, -3, -55 + b + j * 2, 6, -53 + b + j * 2, 'y', 'Yy'); repLineaSK(g, 10, -54 + b + j * 2, 17, -56 + b + j * 2, j === 2 ? 'k' : 'y', 'Yy'); }
    repLineaSK(g, 8, -55 + b, 8, -47 + b, 'y'); repElSK(g, 20, -51 + b, 3, 3.5, PEL); an.cuaderno = [8, -53 + b]; });
  if (libro === 'abierto' && o.hoja > 0 && o.hoja < 1) C.capa(g => { const u = o.hoja, ex2 = 8 + 11 * Math.cos(Math.PI * u), lv = 5 * Math.sin(Math.PI * u);
    repPolSK(g, [[8, -55 + b], [ex2, -59.5 + b - lv], [ex2, -49.5 + b - lv], [8, -47 + b]], 'YYYyy', { cur: .3 }); });
  /* la copia suelta del contrato, en la mano cercana (la tercera lleva el sello rojo de IMPUESTOS) */
  if (o.copia) C.capa(g => { const h = bN.h, x0 = h[0] - 3, y0 = h[1] - 15; repPolSK(g, [[x0, y0], [x0 + 12, y0 - 1], [x0 + 13, y0 + 14], [x0 + 1, y0 + 15]], 'YYYyy', { cur: .25 });
    for (let j = 0; j < 4; j++) repLineaSK(g, x0 + 2, y0 + 3 + j * 2, x0 + 10 - (j === 3 ? 4 : 0), y0 + 3 + j * 2, 'y', 'Yy');
    if (o.copia === 3) { repFilasSK(g, x0 + 3, y0 + 10, ['RRRRRR', 'R....R', 'RRRRRR']); } else repFilasSK(g, x0 + 8, y0 + 11, ['k.', '.k']); an.copia = [x0 + 6, y0 + 7]; });
  if (libro === 'cerrado' || libro === 'medio') libroMano(repMasSK(bN.h, 5, -2), libro);
  brazo(bN, manoN, o.bolsaN, 'N');
  /* la hombrera de acero, con su remache de latón */
  C.capa(g => { repElSK(g, -17, -64 + b, 8.5, 6, ACE, { rot: -.35 }); repLineaSK(g, -24, -63 + b, -12, -67 + b, 't', ACE); repLineaSK(g, -24, -61 + b, -12, -65 + b, 's', ACE);
    repFilasSK(g, -16, -66 + b, ['O']); repPonSK(g, -21, -67 + b, 'W'); });
  /* el lápiz, en la mano cercana, escribiendo */
  if (libro === 'abierto' && (o.pluma || pose === 'apunta')) C.capa(g => { const h = bN.h; repLineaSK(g, h[0] + 3, h[1] - 3, h[0] + 6, h[1] - 9, 'O'); repPonSK(g, h[0] + 6, h[1] - 10, 'E'); repPonSK(g, h[0] + 2, h[1] + 3, 'k'); });
  /* el casco en la mano cercana (encima de todo: lo sujeta por el borde) */
  if (casco === 'mano') C.capa(g => { const m = an.manoN; ciaCascoBrannSK(g, m[0] + 3, m[1] + 2, 'mano'); });
  let out = C.out;
  if (cad > 12 || cuelga) { /* lo que cae por debajo del suelo (capa sentada) no se pinta; colgando no hay suelo */ if (!cuelga) for (let y = 1; y + out.oy < out.length; y++) out[y + out.oy].fill('.'); }
  if (o.tumbado) { out = ciaGiraSK(out, -Math.PI / 2, 0, 0, { asienta: true }); out.an = {}; return out; }
  out.an = an; return out;
}
/* el casco de cuernos de Brann: casquete de hierro sobre el cráneo, banda con remaches de latón, nasal y carrillera del lado cercano;
   los cuernos salen por dos agujeros. modo: 'puesto' | 'gira' (girado un cuarto: atascado al quitárselo) | 'mano' (en la mano, boca arriba) */
function ciaCascoBrannSK(g, cx, cy, modo) {
  const ACE = 'WSstt', HIE = 'SsttK';
  if (modo === 'mano') { repCupulaSK(g, cx, cy, 10, 8, ACE, { l: .1 }); repElSK(g, cx, cy, 11, 2.2, HIE, { rim: false });
    for (const x of [-6, 5]) repFilasSK(g, cx + x, cy - 5, ['kk', 'kk']); for (const x of [-9, -3, 3, 9]) repSobreSK(g, cx + x, cy, 'O', 'SstK'); return; }
  const w = modo === 'gira' ? 8.5 : 11, cb = cy - 5;
  repCupulaSK(g, cx - .5, cb, w, 8, ACE, { l: .1 });
  repElSK(g, cx + .5, cb, w + 1.5, 2.2, HIE, { rim: false });
  for (let x = -w + 1; x <= w; x += 4) repSobreSK(g, cx + x, cb, 'O', 'SstK');
  repLineaSK(g, cx - w + 3, cb - 6, cx + w - 4, cb - 7, 'W', 'WSst');
  if (modo === 'gira') { repPolSK(g, [[cx + 4, cb], [cx + 9, cb], [cx + 8, cb + 8], [cx + 4, cb + 7]], ACE, { cur: .5 }); repFilasSK(g, cx - 5, cb - 4, ['kk', 'kk']); return; }
  /* el nasal, entre los ojos, y la carrillera del lado cercano (le tapa media cara) */
  repPolSK(g, [[cx + 3, cb + 1], [cx + 6, cb + 1], [cx + 6, cy + 2], [cx + 4, cy + 3]], HIE, { cur: .4 });
  repPolSK(g, [[cx - 10, cb + 1], [cx - 2, cb + 1], [cx - 1, cy + 5], [cx - 5, cy + 9], [cx - 9, cy + 7]], ACE, { cur: .6 });
  repSobreSK(g, cx - 6, cy + 2, 'O'); repSobreSK(g, cx - 4, cy + 6, 'O');
}
/* Brann de espaldas: la silueta con cuernos contra el fuego (la capa le cubre de los hombros a las corvas; asoma una esquina del cuaderno).
   o.giraCab: la cabeza vuelta hacia la derecha (asoma el morro con el aro): el primer tiempo del giro */
function ciaBrannEspaldasSK(C, o) {
  const b = o.dy || 0, PEL = 'PABCD', CUE = 'HHhij', PIEL = 'FFfcd', PAN = 'UUuvv', LIB = 'LLllk', H0 = [0, -78 + b], gc = !!o.giraCab, ph = o.capa || 0;
  const pierna = (h, a) => C.capa(g => { repTuboSK(g, [h, [h[0], -20], a], [6.4, 5.4, 4.4], PAN); repTuboSK(g, [[a[0], -16], a], [4.4, 3.4], PEL);
    repPolSK(g, [[a[0] - 5, a[1] + 1], [a[0] + 5, a[1] + 1], [a[0] + 5, a[1] + 6], [a[0] - 5, a[1] + 6]], 'XXxxk', { cur: .6 }); repLineaSK(g, a[0], a[1] + 3, a[0], a[1] + 5, 'k'); });
  pierna([8, -36 + b], [9, -5]); pierna([-8, -36 + b], [-9, -5]);
  C.capa(g => { const q = [[-27, -55 + b], [-20, -56 + b], [-19, -41 + b], [-26, -40 + b]]; repPolSK(g, q, LIB, { cur: .5 }); repLineaSK(g, -27, -41 + b, -20, -42 + b, 'Y'); });
  /* la capa: de hombro a hombro, cae ensanchándose; pliegues, bajo roto y el forro rojo que asoma por los bordes */
  C.capa(g => { const P = [[-21, -68 + b], [21, -68 + b], [25, -40 + b]], D = [0, 2, 1, 3, 0, 1, 3, 2, 0, 2, 4, 1, 0, 2, 1, 3, 0, 2, 1, 0, 3];
    for (let i = 0; i <= 20; i++) P.push([26 - i * 2.6, -12 - D[i] + Math.round(Math.sin(ph * REP_TAU_SK + i * .7))]); P.push([-25, -40 + b]);
    repPolSK(g, P, 'Ggcde', { cur: .7 });
    for (const fx of [-16, -8, 0, 8, 16]) for (let y = -60 + b; y <= -12; y++) { const x = fx + Math.round(fx * (y + 60 - b) / 120 + Math.sin(y * .2 + fx + ph * REP_TAU_SK)); if ('Ggcde'.includes(repLeeSK(g, x, y))) repPonSK(g, x, y, 'e'); }
    for (let y = -30; y <= -10; y++) { for (let x = -30; x <= 0; x++) if (repLeeSK(g, x, y) !== '.') { repPonSK(g, x, y, 'r'); break; } for (let x = 30; x >= 0; x--) if (repLeeSK(g, x, y) !== '.') { repPonSK(g, x, y, 'R'); break; } } });
  C.capa(g => { repElSK(g, 0, -67 + b, 22, 6, PIEL); for (let x = -20; x <= 20; x += 3) { repPonSK(g, x, -62 + b, 'f'); repPonSK(g, x + 1, -62 + b, 'c'); } });
  /* la cabeza por detrás: la nuca peluda, las dos orejas, los dos cuernos; vuelta: asoma el morro */
  C.capa(g => { repElSK(g, 11, H0[1] - 1, 4.5, 2, PEL, { rot: -.3 }); repElSK(g, -11, H0[1] - 1, 4.5, 2, PEL, { rot: .3 }); });
  C.capa(g => { repElSK(g, H0[0], H0[1], 10, 9.5, PEL, { l: .1 }); for (let x = -6; x <= 6; x += 2) repSobreSK(g, x, H0[1] + 6 + (x & 2 ? 1 : 0), 'C');
    if (gc) { repElSK(g, H0[0] + 10, H0[1] + 4, 5, 4.5, 'MMmnn', { rot: .1 }); repPonSK(g, H0[0] + 13, H0[1] + 3, 'k'); repFilasSK(g, H0[0] + 11, H0[1] + 5, ['.O', 'O.', '.o']);
      repFilasSK(g, H0[0] + 5, H0[1] - 4, ['DD', 'Zk']); } });
  if (o.casco !== 0 && o.casco !== false) C.capa(g => { repCupulaSK(g, H0[0], H0[1] - 2, 11, 9.5, 'WSstt', { l: .05 }); repElSK(g, H0[0], H0[1] - 2, 12, 2.2, 'SsttK', { rim: false });
    for (let x = -10; x <= 10; x += 4) repSobreSK(g, H0[0] + x, H0[1] - 2, 'O', 'SstK'); });
  for (const s of [-1, 1]) C.capa(g => { repTuboSK(g, [repMasSK(H0, 5 * s, -6), repMasSK(H0, 12 * s, -8), repMasSK(H0, 17 * s, -12), repMasSK(H0, 18 * s, -19)], [3.1, 2.5, 1.7, .9], CUE);
    repTuboSK(g, [repMasSK(H0, 17 * s, -12), repMasSK(H0, 18 * s, -19)], [1.6, .9], 'iijjk', { rim: false }); });
}
/* la bolsa de paga dentro de una rejilla (cuero curtido, cordón, el escudo de Hvítmark: blanco con la montaña negra); s = 1 normal */
function ciaBolsaPintaSK(g, x, y, s = 1) { repElSK(g, x, y + 4.4 * s, 4.6 * s, 5 * s, 'qqwwx', { l: .1 }); repElSK(g, x, y - .2 * s, 2.4 * s, 1.6 * s, 'qqwwx');
  repLineaSK(g, x - 2.4 * s, y + 1 * s, x + 2.4 * s, y + 1 * s, 'O'); repPonSK(g, x + 2.6 * s, y + 2 * s, 'O'); repFilasSK(g, x - 1, y + 3.5 * s, ['WWW', 'WRW', 'WWW', '.W.']); }

/* =====================================================================
   LOS TRASGOS Y PIM (copia abierta de repTrasgoSK; con las opciones de antes, idéntico, en un lienzo más grande para que quepan los mazos,
   las tapas y las caídas). Opciones nuevas de cuadro:
   bn / bf = [codo x, y, mano x, y] (antes de la escala de Pim) · palmas (las manos abiertas, planas: contra el cristal) ·
   item: 'tapa' (la tapa de un tarro, de canto, en la mano cercana) | 'numero' (+ num: el cartón con su número) | 'mazo' (con las dos) |
   'mecha' (el botafuego encendido) | 'cuerno' (el cuerno de la Compañía, a la boca) · arma: false (sin lanza, pala ni farol) ·
   sentado (las piernas hacia delante) · ojos: los de serie más 'platos' (Pim: por una vez se le ven bajo el casco), 'arriba', 'abajo', 'mareo' ·
   dientes (sonríe con todos los dientes) · cachete (la cara contra el cristal) · gira (cuartos de vuelta) · cae 0…1 (rígido, hacia delante,
   sobre la puntera: el dominó) · cascoDy (Pim: el casco se le sube).
   Relleno (V = 'r0'…'r5'): el mismo cuerpo, la piel y el casco de cada uno salen de CIA_RELLENO_SK.
   Anclajes (g.an): manoN, manoF, mazo (la cabeza del mazo), boca, dedo, agarre, abrazo, tapa, mecha, cuerno.
   ===================================================================== */
const CIA_RELLENO_SK = [
  { piel: { P: [176, 204, 112], A: [140, 170, 86], B: [106, 134, 64], C: [78, 100, 50], D: [54, 70, 40] }, casco: 'capucha' },
  { piel: { P: [150, 188, 160], A: [114, 152, 128], B: [86, 118, 100], C: [62, 88, 76], D: [44, 62, 54] }, casco: 'puchero' },
  { piel: { P: [196, 186, 132], A: [160, 150, 100], B: [124, 116, 74], C: [92, 86, 54], D: [64, 60, 40] }, casco: 'nada' },
  { piel: { P: [164, 196, 138], A: [130, 162, 106], B: [98, 128, 80], C: [72, 96, 60], D: [50, 68, 44] }, casco: 'morrion' },
  { piel: { P: [184, 200, 150], A: [148, 166, 116], B: [114, 130, 88], C: [84, 98, 66], D: [58, 68, 46] }, casco: 'gorro' },
  { piel: { P: [170, 180, 112], A: [136, 146, 84], B: [104, 112, 62], C: [76, 82, 46], D: [52, 56, 34] }, casco: 'capucha2' }];
const CIA_OJOS_TRASGO_SK = Object.assign({}, REP_OJOS_TRASGO_SK, {
  arriba: [['.DZk.', 'DYYkD', 'DYYYD', '.DDD.'], ['.Zk.', 'DYkD', 'DYYD', '.DD.']], abajo: [['.DDD.', 'DYYYD', 'DYZkD', '.DDk.'], ['.DD.', 'DYYD', 'DZkD', '.Dk.']],
  mareo: [['.DDD.', 'D.k.D', 'Dk.kD', '.DDD.'], ['.DD.', 'Dk.D', 'D.kD', '.DD.']] });
/* un cuadro del capítulo 1 tal cual, en el lienzo de K5 (mismo pie): Pim atrapado bajo el cañón */
function ciaEnLienzoSK(G0, w, h, ox, oy) { const out = repRejSK(w, h, ox, oy); for (let y = 0; y < G0.length; y++) for (let x = 0; x < G0[y].length; x++) { const c = G0[y][x]; if (c && c !== '.') repPonSK(out, x - G0.ox, y - G0.oy, c); }
  out.an = {}; return out; }
function ciaTrasgoSK(o = {}, V = 'trasgo1') {
  if (o.atrapado && V === 'pim' && typeof repPimAtrapadoSK === 'function') return ciaEnLienzoSK(repPimAtrapadoSK(o), 110, 84, 52, 76);
  const rel = /^r\d$/.test(V) ? CIA_RELLENO_SK[+V[1]] : null, pim = V === 'pim', s = pim ? .88 : 1, C = repCuadroSK(110, 84, 52, 76), pose = o.pose || 'reposo', k = o.alza ?? 1, an = {};
  const sent = !!o.sentado, b = (o.dy || 0) + (sent ? 7 : 0), dx = (o.dx || 0) + (o.tiembla ? (o.tiembla % 2 ? 1 : -1) : 0), ex = o.ojos || o.expr || o.expr0 || (pim ? 'miedo' : 'neutro');
  const S = (x, y) => [x * s + dx, y * s + b];
  const PIEL = 'PABCD', TAB = 'Ggcde', CUE = 'QQqww', ACE = 'WSstt', MAD = 'LLllk', arma = o.arma !== false && !o.item && !o.bn;
  const lean = pose === 'arrastra' ? 2 : pose === 'corre' ? 2 : (o.lean || 0);
  /* las piernas */
  const A = pose === 'corre' ? 5 : pose === 'arrastra' ? 3 : 4, lift = pose === 'corre' ? 3 : 2;
  let aN = [-3, -3], aF = [3, -3]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, A, lift), p2 = repPasoSK(o.fase + .5, A, lift); aN = [-2 + p1[0], -3 + p1[1]]; aF = [3 + p2[0], -3 + p2[1]]; }
  if (pose === 'hurra' && k > .5) { aN = [-3, -3 + Math.min(0, o.dy || 0) * 0]; aF = [3, -3]; }
  if (o.patas) { aN = o.patas[0]; aF = o.patas[1]; }
  const hc = S(2 + lean * 1.5 + (o.hx || 0), -27 + (o.hy || 0) + (pose === 'arrastra' ? 2 : 0)), esp = o.vuelve ? hc[0] + 1 : undefined;
  /* los brazos */
  const sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0;
  let bN = { s: [-5 + lean, -21], e: [-7 + lean - sw, -15], h: [-6 + lean - sw * 2.5, -10] }, bF = { s: [5 + lean, -21], e: [8 + lean + sw, -15], h: [7 + lean + sw * 2.5, -10] };
  if (pose === 'hurra') { bN = { s: bN.s, e: [repLerpSK(-7, -9, k), repLerpSK(-15, -27, k)], h: [repLerpSK(-6, -9, k), repLerpSK(-10, -35, k)] }; bF = { s: bF.s, e: [repLerpSK(8, 10, k), repLerpSK(-15, -27, k)], h: [repLerpSK(7, 11, k), repLerpSK(-10, -36, k)] }; }
  if (pose === 'arrastra') { bN = { s: [-3, -20], e: [1, -15], h: [6, -14] }; bF = { s: [6, -20], e: [10, -15], h: [9, -14] }; }
  if (pose === 'corre') { const q = Math.sin((o.fase || 0) * REP_TAU_SK); bN = { s: [-3, -21], e: [-8 - q * 3, -26], h: [-6 - q * 4, -33] }; bF = { s: [7, -21], e: [12 + q * 3, -26], h: [10 + q * 3, -33] }; }
  if (o.bn) bN = { s: bN.s, e: [o.bn[0], o.bn[1]], h: [o.bn[2], o.bn[3]] };
  if (o.bf) bF = { s: bF.s, e: [o.bf[0], o.bf[1]], h: [o.bf[2], o.bf[3]] };
  const mapB = B => ({ s: S(...B.s), e: S(...B.e), h: S(...B.h) });
  bN = mapB(bN); bF = mapB(bF); an.manoN = bN.h; an.manoF = bF.h;
  const brazo = B => C.capa(g => { repTuboSK(g, [B.s, B.e, B.h], [2 * s, 1.7 * s, 1.5 * s], PIEL); repTuboSK(g, [B.s, repEntreSK(B.s, B.e, .6)], [2.4 * s, 2.2 * s], TAB);
    if (o.palmas) { repElSK(g, B.h[0], B.h[1], 2.6 * s, 3 * s, 'PPABC', { l: .3 }); repLineaSK(g, B.h[0] - 1, B.h[1] - 3, B.h[0] - 1, B.h[1] - 2, 'B'); repLineaSK(g, B.h[0] + 1, B.h[1] - 3, B.h[0] + 1, B.h[1] - 2, 'B'); }
    else repElSK(g, B.h[0], B.h[1] + .5, 2.3 * s, 2.1 * s, PIEL);
    if (o.dedo && B === bN) { const d = [B.h[0] - B.e[0], B.h[1] - B.e[1]], L = Math.hypot(...d) || 1; repTuboSK(g, [B.h, repMasSK(B.h, d[0] / L * 4, d[1] / L * 4)], [.8, .6], PIEL); an.dedo = repMasSK(B.h, d[0] / L * 4.5, d[1] / L * 4.5); } });
  /* el accesorio de cada uno, detrás (lanza de trasgo1, pala de trasgo3) */
  if (V === 'trasgo1' && arma) C.capa(g => { const h = bF.h, up = pose === 'hurra', a = up ? repMasSK(h, -2, 8) : [h[0] + 1, -1 + b], z = up ? repMasSK(h, 3, -24) : [h[0] + 3, -46 + b];
    repTuboSK(g, [a, z], .9, MAD); const d = [z[0] - a[0], z[1] - a[1]], L = Math.hypot(...d), u = [d[0] / L, d[1] / L], n = [-u[1], u[0]];
    repPolSK(g, [repMasSK(z, n[0] * 2, n[1] * 2), repMasSK(z, u[0] * 7, u[1] * 7), repMasSK(z, -n[0] * 2, -n[1] * 2)], ACE, { cur: .6 }); repPonSK(g, z[0], z[1] + 1, 'R'); });
  if (V === 'trasgo3' && arma) C.capa(g => { const h = bF.h, a = repMasSK(h, 1, 3), z = repMasSK(h, -16, -22); repTuboSK(g, [a, z], .9, MAD);
    repPolSK(g, [repMasSK(z, -1, 2), repMasSK(z, -6, 1), repMasSK(z, -7, -5), repMasSK(z, -2, -5)], 'WSstt', { cur: .6 }); });
  /* el mazo (con las dos manos): el mango sale de entre las manos y la cabeza va hacia donde apunta el antebrazo cercano */
  if (o.item === 'palo') C.capa(g => { const h = repEntreSK(bN.h, bF.h, .5); repTuboSK(g, [repMasSK(h, -2, 5), repMasSK(h, 3, -9)], .9, MAD); repPonSK(g, h[0] + 3, h[1] - 10, 'L'); repPonSK(g, h[0] + 4, h[1] - 10, 'L'); an.mazo = repMasSK(h, 3, -10); });
  if (o.item === 'mazo') C.capa(g => { const h = repEntreSK(bN.h, bF.h, .5), d = [bN.h[0] - bN.e[0], bN.h[1] - bN.e[1]], L = Math.hypot(...d) || 1, u = [d[0] / L, d[1] / L], n = [-u[1], u[0]], z = repMasSK(h, u[0] * 14, u[1] * 14);
    repTuboSK(g, [repMasSK(h, -u[0] * 3, -u[1] * 3), z], .9, MAD); repPolSK(g, [repMasSK(z, n[0] * 6 - u[0] * 1, n[1] * 6 - u[1] * 1), repMasSK(z, n[0] * 6 + u[0] * 5, n[1] * 6 + u[1] * 5), repMasSK(z, -n[0] * 6 + u[0] * 5, -n[1] * 6 + u[1] * 5), repMasSK(z, -n[0] * 6 - u[0] * 1, -n[1] * 6 - u[1] * 1)], 'LLllk', { cur: .5 });
    for (const q of [-4, 4]) { const r = repMasSK(z, n[0] * q + u[0] * 2, n[1] * q + u[1] * 2); repSobreSK(g, r[0], r[1], 's'); } an.mazo = repMasSK(z, u[0] * 2.5, u[1] * 2.5); });
  brazo(bF);
  /* oreja lejana (detrás de la cabeza) */
  C.capa(g => { const t = o.oreja ? -1 : 0; repTuboSK(g, [repMasSK(hc, 5 * s, -3 * s), repMasSK(hc, 9 * s, -6 * s), repMasSK(hc, 12 * s, -10 * s + t)], [2.2 * s, 1.4 * s, .4], PIEL); }, esp);
  const pierna = (a, h) => C.capa(g => { const kn = sent ? ciaRodillaSK(h, a, 5 * s, 5 * s) : repRodillaSK(h, a, 5 * s, 5 * s, 1); repTuboSK(g, [h, kn, a], [2.3 * s, 1.9 * s, 1.6 * s], PIEL);
    repLineaSK(g, kn[0] - 1, kn[1] + 1, kn[0] + 1, kn[1] + 1, 'c', true); repLineaSK(g, (kn[0] + a[0]) / 2 - 1, (kn[1] + a[1]) / 2, (kn[0] + a[0]) / 2 + 1, (kn[1] + a[1]) / 2, 'c', true);
    repPolSK(g, [[a[0] - 2.5 * s, a[1] + .3], [a[0] + 2.5 * s, a[1]], [a[0] + 5.5 * s, a[1] + 3], [a[0] - 2.5 * s, a[1] + 3.5]], PIEL, { cur: .6 });
    repPonSK(g, a[0] + 4 * s, a[1] + 3, 'D'); repPonSK(g, a[0] + 2 * s, a[1] + 3, 'D'); });
  const hipN = S(-2.5 + lean * .3, -11), hipF = S(3 + lean * .3, -11.5);
  if (sent) { pierna([7 * s + dx, -3], hipF); pierna([3 * s + dx, -3], hipN); }
  else { pierna(S(aF[0], aF[1]).map((v, i) => i ? Math.min(v, -3) : v), hipF); pierna(S(aN[0], aN[1]).map((v, i) => i ? Math.min(v, -3) : v), hipN); }
  /* el cuerpo con el tabardo gris (bajo roto), el cinto y la insignia */
  C.capa(g => { const c = S(lean * .7, -16); repElSK(g, c[0], c[1], 6.5 * s, 6.6 * s, TAB, { rot: lean * .08 });
    repPolSK(g, [S(-6 + lean * .4, -14), S(6 + lean * .4, -14), S(6.5 + lean * .3, -9), S(4, -8), S(2, -9.5), S(0, -8), S(-2, -9), S(-4.5, -8), S(-6.5, -9.5)], TAB, { cur: .7 });
    for (let x = -7; x <= 8; x++) repSobreSK(g, x * s + dx + lean * .5, -13 * s + b, 'w');
    const e = S(1 + lean * .7, -19); repFilasSK(g, e[0] - 1, e[1] - 1, ['.F.', 'FfF', '.F.']);
    if (V === 'trasgo3') { repElSK(g, ...S(1 + lean, -22.5), 6.5 * s, 2.2 * s, 'RRrrk'); } });
  if (V === 'trasgo3') C.capa(g => { const t = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0; repTuboSK(g, [S(-4, -22), S(-9, -20 + t), S(-13, -22 + t)], [1.7, 1.3, .8], 'RRrrk'); });
  /* la cabeza: cráneo grande, carrillos, narizota, boca de oreja a oreja, ojos */
  C.capa(g => { repElSK(g, hc[0], hc[1], 9 * s, 8 * s, PIEL, { l: .35 }); repElSK(g, hc[0] + 2 * s, hc[1] + 4.5 * s, 7 * s, 3.8 * s, PIEL, { l: .25 });
    if (o.cachete) for (let y = -8; y <= 8; y++) { const X = Math.round(hc[0] + 8 * s); for (let x = X; x <= X + 4; x++) repPonSK(g, x, hc[1] + y, '.'); repSobreSK(g, X - 1, hc[1] + y, 'A'); }
    if (ex !== 'platos') { const E = CIA_OJOS_TRASGO_SK[ex] || CIA_OJOS_TRASGO_SK.neutro, sw2 = r => o.mira === -1 ? r.split('').reverse().join('') : r;
      repFilasSK(g, Math.round(hc[0] - 4 * s), Math.round(hc[1] - 3), E[0].map(sw2)); repFilasSK(g, Math.round(hc[0] + 2 * s), Math.round(hc[1] - 4), E[1].map(sw2)); }
    const by = Math.round(hc[1] + 3.5 * s), bx = Math.round(hc[0]); an.boca = [bx + 3, by + 1];
    if (o.dientes) repFilasSK(g, bx - 1, by, ['kkkkkkkkk', 'kZZZZZZZk', 'kNNNNNNk.', '.kZZZZZk.', '..kkkkk..']);
    else if (o.item === 'cuerno') repFilasSK(g, bx, by, ['.kkk.', 'kNNNk', '.kkk.']);
    else if (o.boca || pose === 'hurra') repFilasSK(g, bx, by, ['kkkkkkk', 'kZNNEZk', '.kNNNk.', '..kkk..']);
    else { repLineaSK(g, bx, by + 1, bx + 7, by, 'k'); repPonSK(g, bx + 5, by + 1, 'Z'); repPonSK(g, bx + 2, by + 2, 'Z'); if (ex === 'miedo') { repPonSK(g, bx + 1, by + 2, 'k'); repPonSK(g, bx, by + 2, 'k'); } } }, esp);
  C.capa(g => { const nz = o.cachete ? 4 : 14; repTuboSK(g, [repMasSK(hc, 7.5 * s, .5), repMasSK(hc, nz * s, 2 * s)], [2.1 * s, .8], PIEL, { l: .3 }); repPonSK(g, hc[0] + Math.min(9, nz - 3) * s, hc[1] + 2 * s, 'C'); }, esp);
  /* la oreja cercana: larga, en horizontal, con el hueco oscuro */
  C.capa(g => { const t = o.oreja ? 1 : 0; repTuboSK(g, [repMasSK(hc, -8.5 * s, -3 * s), repMasSK(hc, -13 * s, -5 * s + t), repMasSK(hc, -19 * s, -8 * s + t * 2)], [2.5 * s, 1.7 * s, .45], PIEL);
    repLineaSK(g, hc[0] - 9 * s, hc[1] - 3 * s, hc[0] - 13 * s, hc[1] - 4.5 * s + t, 'C'); }, esp);
  /* los cascos */
  const tipo = pim ? 'pim' : rel ? rel.casco : { trasgo1: 'puchero', trasgo2: 'gorro', trasgo3: 'morrion' }[V];
  C.capa(g => {
    if (tipo === 'pim') { const c = repMasSK(hc, 1, -6 + (o.cascoDy || 0)); repCupulaSK(g, c[0], c[1], 11, 8, ACE, { l: .05 }); repElSK(g, c[0] + .5, c[1] + .5, 13, 2, ACE);
      repPonSK(g, c[0] - 3, c[1] - 6, 'W'); repPonSK(g, c[0] + 4, c[1] - 4, 't'); repPonSK(g, c[0] + 5, c[1] - 4, 's'); repLineaSK(g, c[0] - 9, c[1] + 1, c[0] - 11, c[1] + 6, 'q'); }
    else if (tipo === 'puchero') { const c = repMasSK(hc, 1, -6); repCupulaSK(g, c[0], c[1], 7.5, 5.5, ACE); repElSK(g, c[0] + .5, c[1] + .3, 11.5, 1.8, ACE); repPonSK(g, c[0] - 3, c[1] - 4, 'W'); }
    else if (tipo === 'gorro') { const c = repMasSK(hc, 0, -5); repCupulaSK(g, c[0], c[1], 9, 5.5, CUE); repElSK(g, c[0] - 6, c[1] + 2.5, 2.2, 3.5, CUE);
      for (const x of [-4, 0, 4]) repSobreSK(g, c[0] + x, c[1] - 3, 'w'); repLineaSK(g, c[0] - 8, c[1] - 1, c[0] + 8, c[1] - 1, 'w', true);
      if (!rel) { repFilasSK(g, c[0] - 3, c[1] - 3, ['sss.sss', 'sOs.sXs', 'sss.sss']); repLineaSK(g, c[0], c[1] - 2, c[0], c[1] - 2, 's'); } }
    else if (tipo === 'morrion') { const c = repMasSK(hc, 1, -6); repCupulaSK(g, c[0], c[1], 8.5, 6, 'SsttK'); repElSK(g, c[0] + .5, c[1] + .3, 9.5, 1.6, 'Ssttk'); repTuboSK(g, [repMasSK(c, 0, -5), repMasSK(c, 1, -11)], [1.5, .3], 'WSstt'); repPonSK(g, c[0] - 4, c[1] - 3, 'S'); }
    else if (tipo === 'capucha' || tipo === 'capucha2') { const c = repMasSK(hc, 0, -3); repCupulaSK(g, c[0], c[1], 9.5, 7, tipo === 'capucha' ? 'Ggcde' : 'QQqww', { l: .1 }); repTuboSK(g, [repMasSK(c, -6, -4), repMasSK(c, -12, -2)], [2.2, .6], tipo === 'capucha' ? 'Ggcde' : 'QQqww'); }
    else { repLineaSK(g, hc[0] - 1, hc[1] - 8, hc[0] + 1, hc[1] - 11, 'C'); repLineaSK(g, hc[0] + 1, hc[1] - 8, hc[0] + 3, hc[1] - 10, 'C'); }
  }, esp);
  /* los ojos como platos (Pim, por una vez): redondos, enormes, por encima del ala del casco */
  if (ex === 'platos') C.capa(g => { const x0 = Math.round(hc[0] - 6 * s), y0 = Math.round(hc[1] - 5); repFilasSK(g, x0, y0, ['.DDDD.', 'DZZZZD', 'DZZkZD', 'DZZZZD', '.DDDD.']); repFilasSK(g, x0 + 7, y0 - 1, ['.DDD.', 'DZZZD', 'DZkZD', 'DZZZD', '.DDD.']); }, esp);
  an.cabeza = [hc[0], hc[1] - 10];
  /* el sudor (Pim, o con o.sudor) */
  if (o.sudor || (pim && pose !== 'atrapado' && !o.seco)) C.capa(g => { const q = (o.sudor || 0) % 3; repFilasSK(g, hc[0] - 10 + q, hc[1] - 3 + q, ['.X', 'XX', 'XZ']); }, undefined, null);
  /* el farol de trasgo2, en la mano cercana; y el brazo cercano */
  brazo(bN);
  if (V === 'trasgo2' && pose !== 'atrapado' && arma) C.capa(g => { const h = bN.h, f = repMasSK(h, 0, 4); repLineaSK(g, h[0], h[1] + 1, h[0], h[1] + 2, 't'); repFilasSK(g, f[0] - 2, f[1], ['.ttt.', 'tOOOt', 'tOYOt', 'tOOOt', 'ttttt']); });
  /* lo que lleva en la mano cercana (encima de la mano) */
  if (o.item === 'tapa') C.capa(g => { const h = bN.h, c = [h[0] + 3, h[1] - 2]; repElSK(g, c[0], c[1], 4, 13, 'SsttK', { l: .15 }); repElSK(g, c[0] - 1, c[1], 2, 11, 'Sstt ', { rim: false, borde: false });
    for (let y = -10; y <= 10; y += 3) repSobreSK(g, c[0] + 3, c[1] + y, 't'); for (const y of [-6, 0, 6]) repSobreSK(g, c[0] - 1, c[1] + y, 'k'); an.tapa = c; });
  if (o.item === 'numero') C.capa(g => { const h = bN.h, x0 = Math.round(h[0] - 2), y0 = Math.round(h[1] - 9); repFilasSK(g, x0, y0, ['FFFFFF', 'FFFFFF', 'FFFFFF', 'FFFFFF', 'FFFFFF', 'FFFFFF', 'FFFFFF', 'ffffff']);
    const D = { 1: ['.k.', 'kk.', '.k.', '.k.', 'kkk'], 2: ['kk.', '..k', '.k.', 'k..', 'kkk'], 3: ['kk.', '..k', '.k.', '..k', 'kk.'], 4: ['k.k', 'k.k', 'kkk', '..k', '..k'], 5: ['kkk', 'k..', 'kk.', '..k', 'kk.'],
      6: ['.kk', 'k..', 'kk.', 'k.k', '.k.'], 7: ['kkk', '..k', '.k.', '.k.', '.k.'], 8: ['.k.', 'k.k', '.k.', 'k.k', '.k.'], 9: ['.k.', 'k.k', '.kk', '..k', 'kk.'] }[o.num || 1] || [];
    repFilasSK(g, x0 + 1, y0 + 1, D); an.numero = [x0 + 3, y0 + 4]; });
  if (o.item === 'mecha') C.capa(g => { const h = bN.h, z = repMasSK(h, 9, -8); repTuboSK(g, [repMasSK(h, -2, 2), z], .7, MAD); repFilasSK(g, z[0] - 1, z[1] - 3, ['.Y.', 'YOY', '.o.']); an.mecha = [z[0], z[1] - 2]; });
  if (o.item === 'cuerno') C.capa(g => { const m = an.boca, P = [repMasSK(m, 1, 0), repMasSK(m, 6, -2), repMasSK(m, 11, -6), repMasSK(m, 13, -11)]; repTuboSK(g, P, [.9, 1.4, 2.2, 3.2], 'HHhij');
    repElSK(g, P[3][0], P[3][1], 3.4, 1.4, 'hhijk', { rot: -.9 }); repSobreSK(g, P[1][0], P[1][1], 'O'); repSobreSK(g, P[2][0], P[2][1], 'O'); an.cuerno = P[3]; });
  an.abrazo = [bN.h[0] + 2, bN.h[1]]; an.agarre = repEntreSK(bN.h, bF.h, .5);
  let out = C.out;
  if (o.gira) out = ciaGiraSK(out, o.gira * Math.PI / 2, 0, -12, { asienta: true });
  else if (o.cae) out = ciaGiraSK(out, Math.round(o.cae * 12) / 12 * Math.PI / 2 * (o.caeMax ?? 1), 5, 0);
  else if (o.vuelta) out = ciaGiraSK(out, Math.round(o.vuelta * 4) / 4 * Math.PI / 2, 0, -22);   /* por el aire: gira sobre su barriga (vuelta 2 = cabeza abajo) */
  out.an = an; return out;
}

/* =====================================================================
   EL OGRO DE LA OLLA (copia abierta de repOgroSK; con las opciones de antes, idéntico). Opciones nuevas:
   bn / bf = [codo x, y, mano x, y] · olla 1 (calada hasta la barbilla: va a ciegas) · zumba 0…3 (le zumban las manos: tiemblan y vibran) ·
   patas [[x, y], [x, y]] · soloN (solo el brazo cercano: para pintarlo delante de quien abraza o levanta) · sinN (todo menos ese brazo).
   Anclajes (g.an): manoN, manoF, alzado (entre las dos manos: donde va la cintura de quien levanta), abrazo (donde aprieta), olla.
   ===================================================================== */
function ciaOgroSK(o = {}) {
  const C = repCuadroSK(120, 120, 58, 112), b = o.dy || 0, pose = o.pose || 'reposo', sx = o.dx || 0, ex = o.expr || o.expr0 || 'neutro', an = {};
  const solo = !!o.soloN, sin = !!o.sinN, capa = (fn, e) => solo ? null : C.capa(fn, e);
  const PIEL = 'PABCD', JUB = 'Ggcde', OLLA = 'IiuUV', PANT = 'TTtyy', BOTA = 'FFfxx', MAD = 'WWwvv', SOGA = 'RRrrk';
  let aN = [-10, -6], aF = [11, -7]; if (o.fase !== undefined) { const p1 = repPasoSK(o.fase, 5, 2.5), p2 = repPasoSK(o.fase + .5, 5, 2.5); aN = [-10 + p1[0], -6 + p1[1]]; aF = [11 + p2[0], -7 + p2[1]]; }
  if (o.patas) { aN = o.patas[0]; aF = o.patas[1]; }
  const hN = [-9 + sx, -25 + b], hF = [10 + sx, -26 + b], hc = [9 + sx + (o.hx || 0), -60 + b + (o.hy || 0)], esp = o.vuelve ? hc[0] + 2 : undefined;
  const sw = o.fase !== undefined ? Math.sin(o.fase * REP_TAU_SK) : 0, k = o.alza ?? 1, zb = o.zumba ? (o.zumba % 2 ? 1 : -1) : 0;
  let bN = { s: [-15 + sx, -50 + b], e: [-22 + sx - sw, -36 + b], h: [-21 + sx - sw * 3, -22 + b] }, bF = { s: [19 + sx, -51 + b], e: [25 + sx + sw, -37 + b], h: [24 + sx + sw * 3, -24 + b] };
  if (pose === 'hurra') { bN = { s: bN.s, e: [repLerpSK(-22, -27, k) + sx, repLerpSK(-36, -60, k) + b], h: [repLerpSK(-21, -25, k) + sx, repLerpSK(-22, -78, k) + b] };
    bF = { s: bF.s, e: [repLerpSK(25, 30, k) + sx, repLerpSK(-37, -63, k) + b], h: [repLerpSK(24, 31, k) + sx, repLerpSK(-24, -80, k) + b] }; }
  if (o.bn) bN = { s: bN.s, e: [o.bn[0] + sx, o.bn[1] + b], h: [o.bn[2] + sx + zb, o.bn[3] + b] };
  if (o.bf) bF = { s: bF.s, e: [o.bf[0] + sx, o.bf[1] + b], h: [o.bf[2] + sx - zb, o.bf[3] + b] };
  const brazo = (B, cuchara, cap) => cap(g => { repTuboSK(g, [B.s, B.e, B.h], [7, 6, 5.8], PIEL);
    repTuboSK(g, [B.s, repEntreSK(B.s, B.e, .55)], [7.6, 7], JUB);
    const dx = B.h[0] - B.e[0], dy = B.h[1] - B.e[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L], m = repMasSK(B.h, u[0] * 3, u[1] * 3);
    if (cuchara) { const up = pose === 'hurra'; const a0 = up ? repMasSK(m, -1, 8) : repMasSK(m, -2, -7), a1 = up ? repMasSK(m, 3, -16) : repMasSK(m, 9, 16);
      repTuboSK(g, [a0, a1], [1.6, 1.3], MAD); const bw = up ? repMasSK(a1, 1, -3) : repMasSK(a1, 2, 3); repElSK(g, bw[0], bw[1], 4.5, 3.2, MAD, { rot: up ? -1.3 : 1.1 }); }
    repElSK(g, m[0], m[1], 6, 5.2, PIEL); repLineaSK(g, m[0] + u[0] * 2 - 2, m[1] + u[1] * 3, m[0] + u[0] * 2 + 2, m[1] + u[1] * 3 + 1, 'C'); return m; });
  const cuch = o.cuchara !== false && !o.bf;
  brazo(bF, cuch, capa);
  const pierna = (h, a) => capa(g => { const kn = repRodillaSK(h, a, 11, 10, 1); repTuboSK(g, [h, kn, a], [7.5, 6.5, 5.5], PANT);
    repElSK(g, a[0] + 2, a[1] + 2.5, 7.5, 4.4, BOTA); for (let i = -3; i <= 6; i += 3) repLineaSK(g, a[0] + i, a[1] + .5, a[0] + i + 2, a[1] + 5, 'x', 'Ff'); });
  pierna(hF, aF); pierna(hN, aN);
  /* la cuerda del cinto, la barriga que asoma y el gambesón acolchado (rombos) que no le llega */
  capa(g => { repTuboSK(g, [[-15 + sx, -26 + b], [6 + sx, -22 + b], [22 + sx, -25 + b]], 2, SOGA); repFilasSK(g, 4 + sx, -23 + b, ['rRr', '.r.', '.R.', '.r.']); });
  capa(g => { repElSK(g, 7 + sx, -31 + b, 15.5, 10, PIEL); repPonSK(g, 10 + sx, -28 + b, 'C'); repPonSK(g, 11 + sx, -27 + b, 'D');
    for (const [x, y] of [[4, -33], [7, -35], [13, -34], [15, -31]]) repSobreSK(g, x + sx, y + b, 'C', 'AB'); });
  capa(g => { repElSK(g, 2 + sx, -44 + b, 22, 17, JUB);
    for (let y = -62; y <= -26; y++) for (let x = -22; x <= 26; x++) { const cut = -35 + b + ((x - 8 - sx) / 15) ** 2 * 7; if (y + b > cut && y + b > -46 + b) repPonSK(g, x + sx, y + b, '.'); }
    for (let y = -62; y <= -26; y++) for (let x = -22; x <= 26; x++) { const X = x + sx, Y = y + b, c = repLeeSK(g, X, Y); if (!'gc'.includes(c) || c === '.') continue;
      if (((x - y) % 6 + 6) % 6 === 0 || ((x + y) % 6 + 6) % 6 === 0) repPonSK(g, X, Y, c === 'g' ? 'c' : 'd'); }
    for (let x = -22; x <= 26; x++) for (let y = -26; y >= -62; y--) { if (repLeeSK(g, x + sx, y + b) !== '.') { repPonSK(g, x + sx, y + b, 'e'); break; } } });
  /* la cabeza: frente baja, quijada prognata con colmillos, nariz de patata, ojillos bajo el borde de la olla */
  capa(g => { repElSK(g, hc[0] - 9, hc[1] + 1, 2.6, 3.4, PIEL); repPonSK(g, hc[0] - 9, hc[1] + 1, 'C'); }, esp);
  capa(g => { repElSK(g, hc[0] - 1, hc[1], 10, 9, PIEL, { l: .25 }); repElSK(g, hc[0] + 2, hc[1] + 5, 10, 5.5, PIEL, { l: .2 });
    const E = REP_OJOS_OGRO_SK[ex] || REP_OJOS_OGRO_SK.neutro, sw2 = s => o.mira === -1 ? s.split('').reverse().join('') : s;
    repFilasSK(g, hc[0] - 2, hc[1] - 3, E[0].map(sw2)); repFilasSK(g, hc[0] + 4, hc[1] - 4, E[1].map(sw2));
    repLineaSK(g, hc[0] - 3, hc[1] - 4 - (ex === 'sorpresa' ? 1 : 0), hc[0] + 1, hc[1] - 4 - (ex === 'sorpresa' ? 1 : 0), 'C');
    repElSK(g, hc[0] + 9, hc[1] + 1, 4.2, 3.4, PIEL, { l: .3 }); repPonSK(g, hc[0] + 10, hc[1] + 3, 'D'); repPonSK(g, hc[0] + 12, hc[1] + 2, 'D');
    if (o.boca) { repFilasSK(g, hc[0], hc[1] + 6, ['NNNNNNNNNN', 'NNEEEEEENN', '.NNNNNNNN.']); repFilasSK(g, hc[0] + 1, hc[1] + 3, ['H.......H', 'H.......H', 'h.......h']); }
    else { repLineaSK(g, hc[0], hc[1] + 7, hc[0] + 10, hc[1] + 6, 'D'); repFilasSK(g, hc[0] + 1, hc[1] + 3, ['H', 'H', 'h']); repFilasSK(g, hc[0] + 8, hc[1] + 2, ['H', 'H', 'h']); } }, esp);
  /* la olla: cuerpo, fondo visto desde arriba, labio, mango con su agujero, abolladuras, hollín y remaches (calada: siete píxeles más abajo,
     le tapa la frente, los ojos y la nariz; asoman la boca y la barbilla; una abolladura nueva arriba) */
  const cal = o.olla ? 12 : 0;
  capa(g => { const px = hc[0] - 1, py = hc[1] - 7 + cal;
    repTuboSK(g, [[px - 11, py - 7], [px - 21, py - 10]], [1.7, 1.5], OLLA); repElSK(g, px - 22, py - 10, 2.6, 2.6, OLLA); repPonSK(g, px - 22, py - 10, '.');
    repPolSK(g, [[px - 10, py - 12], [px + 11, py - 13], [px + 12, py], [px - 11, py + 1]], OLLA, { cur: .95 });
    repElSK(g, px + .5, py - 12.5, 10.5, 2.3, 'IIIiu', { rim: false });
    repElSK(g, px + .5, py + .5, 13, 2.3, 'IIiuU');
    repPonSK(g, px + 3, py - 8, 'U'); repPonSK(g, px + 4, py - 8, 'u'); repPonSK(g, px + 2, py - 7, 'I');
    for (const [x, y] of [[-7, -4], [-3, -3], [6, -5], [9, -2]]) repSobreSK(g, px + x, py + y, 'U', 'iu');
    for (const x of [-8, 0, 8]) repSobreSK(g, px + x, py - 2, 'O');
    if (cal) { repFilasSK(g, px - 2, py - 13, ['UUuu', '.uu.']); an.olla = [px, py - 6]; } }, esp);
  if (!sin) brazo(bN, false, (fn, e) => C.capa(fn, e));
  /* el zumbido: rayitas que vibran alrededor de las dos manos */
  if (o.zumba && !solo) C.capa(g => { for (const B of [bN, bF]) { const m = B.h, q = o.zumba % 2; for (const [ddx, ddy] of [[-9, -3], [9, -2], [-8, 4], [8, 5]]) repLineaSK(g, m[0] + ddx + (q ? 1 : 0), m[1] + ddy, m[0] + ddx + (q ? 1 : 0) + (ddx > 0 ? 2 : -2), m[1] + ddy - 1, 'H'); } }, undefined, null);
  an.manoN = bN.h; an.manoF = bF.h; an.alzado = repEntreSK(bN.h, bF.h, .5); an.abrazo = [Math.max(bN.h[0], bF.h[0]) - 6, (bN.h[1] + bF.h[1]) / 2]; an.cabeza = [hc[0], hc[1] - 20];
  C.out.an = an; return C.out;
}

/* =====================================================================
   LAS FICHAS (ELENCO: ciaBrann, ciaPim, ciaOgro, ciaT1–ciaT3, ciaR0–ciaR5) y SUS ANIMACIONES (REP_ANIM_SK, REP_ANIM_T_SK, REP_UNA_SK,
   REP_AVANCE_SK y REP_EXTRA_SK de ../src/10_reparto.js, ampliadas desde aquí: monstruoSK las pinta igual que las del capítulo 1)
   ===================================================================== */
const CIA_PI_SK = Math.PI;
/* Brann: las de serie (reposo, andar, apunta, senala, mira) y las nuevas */
const CIA_SENT_SK = { cad: 26, bf: [26, -56, 22, -50], bn: [-14, -58, 6, -48] };
const CIA_CUELGA_SK = i => ({ cuelga: 1, bn: [-20, -86, -16, -103], bnAbs: 1, manoN: 'agarra', bf: [25, -56, 33, -48], libro: 'mano', expr0: 'arriba', patas: [[-8 + [0, 1, 0, -1][i], -1], [8 + [0, 1, 0, -1][i], -2]], dy: [0, 0, 1, 1][i], capa: i / 4 });
const CIA_ANIM_BRANN_SK = {
  reposo: REP_ANIM_SK.brann.reposo, andar: REP_ANIM_SK.brann.andar, apunta: REP_ANIM_SK.brann.apunta, senala: REP_ANIM_SK.brann.senala, mira: REP_ANIM_SK.brann.mira,
  espaldas: [0, .33, .66].map(c => ({ espaldas: 1, capa: c })),
  gira: [{ espaldas: 1 }, { espaldas: 1, giraCab: 1 }, { expr0: 'serio', capa: .3 }],
  abre: [{ libro: 'bajo' }, { libro: 'cerrado', bn: [-10, -50, 2, -52] }, { libro: 'medio', bn: [-10, -50, 2, -54] }, { libro: 'abierto', manoN: 'abierta', expr0: 'abajo' }],
  paginas: [.2, .45, .7, .92].map(u => ({ libro: 'abierto', hoja: u, manoN: 'dedo', bn: [-12, -50, Math.round(8 + 11 * Math.cos(CIA_PI_SK * u) - 3), Math.round(-55 - 5 * Math.sin(CIA_PI_SK * u))], expr0: 'abajo' })),
  linea: [0, 1, 2].map(j => ({ libro: 'abierto', manoN: 'dedo', bn: [-12, -49, 10, -57 + j * 2], expr0: 'abajo', hy: j === 2 ? 1 : 0 })),
  lee: [{ libro: 'abierto', expr0: 'abajo', bn: [-13, -48, 4, -52] }, { libro: 'abierto', expr0: 'abajo', bn: [-13, -48, 4, -52] }, { libro: 'abierto', expr0: 'abajo', bn: [-13, -48, 4, -52], dy: -1 }, { libro: 'abierto', expr0: 'parpadeo', bn: [-13, -48, 4, -52], dy: -1 }],
  cierra: [{ libro: 'abierto', manoN: 'abierta', expr0: 'abajo' }, { libro: 'medio', bn: [-10, -50, 2, -54] }, { libro: 'cerrado', bn: [-10, -50, 2, -52] }, { libro: 'bajo' }],
  copias: [1, 2, 3].map(c => ({ libro: 'abierto', copia: c, bn: [6, -52, 22, -62] })),
  firma: [0, 3, 6].map(l => ({ pose: 'apunta', lapiz: l, capa: l / 12, hy: 2, expr0: 'abajo' })).concat([{ libro: 'abierto', hoja: .5, manoN: 'dedo', bn: [-12, -50, 6, -60], hy: 2, expr0: 'abajo' }]),
  saca: [{ bf: [24, -46, 17, -37] }, { bf: [24, -46, 17, -37], bolsaF: 1 }, { bf: [28, -52, 34, -50], bolsaF: 1 }],
  da: [{ bf: [27, -50, 36, -44], bolsaF: 1 }, { bf: [29, -46, 41, -38], bolsaF: 1 }, { bf: [29, -46, 41, -38], manoF: 'abierta' }, {}],
  buenas: [{ bf: [30, -56, 40, -56], manoF: 'abierta' }, { bf: [30, -57, 41, -58], manoF: 'abierta', dy: -1 }],
  malas: [{ bn: [-28, -54, -38, -54], manoN: 'abierta', libro: 'mano', bf: [22, -48, 26, -36] }, { bn: [-29, -55, -39, -56], manoN: 'abierta', libro: 'mano', bf: [22, -48, 26, -36], dy: -1 }],
  cuentas: [0, 1, 2, 3].map(i => ({ hy: -2, expr0: 'arriba', bn: [-12, -56, i % 2, -66 - (i % 2)], manoN: 'dedo', lengua: i % 2 === 1, capa: i / 4 })),
  dedo: [{ hy: -2, expr0: 'arriba', bf: [24, -66, 26, -78], manoF: 'arriba' }, { hy: -1, expr0: 'serio', bf: [24, -70, 27, -86], manoF: 'arriba' }],
  cae: [{ expr0: 'sorpresa', bf: [26, -70, 32, -84], manoF: 'abierta', bn: [-26, -70, -30, -84], manoN: 'abierta', libro: 'mano', cuelga: 1, patas: [[-12, -8], [12, -10]], vuelo: .5 },
    { expr0: 'sorpresa', bf: [26, -72, 31, -88], manoF: 'abierta', bn: [-26, -72, -29, -88], manoN: 'abierta', libro: 'mano', cuelga: 1, patas: [[-14, -12], [14, -9]], vuelo: .7, dy: -2 }],
  cuelga: [0, 1, 2, 3].map(CIA_CUELGA_SK),
  sube: [0, 1, 2, 3].map(i => ({ cuelga: 1, bn: [-20, -90, -16, -107], bnAbs: 1, bf: [22, -80, 24, -96], libro: 'mano', expr0: 'aprieta', fase: i / 4, dy: i % 2 })),
  tumbado: [{ tumbado: 1, bf: [28, -58, 38, -52], manoF: 'abierta', bn: [-28, -58, -38, -54], manoN: 'abierta', libro: 'pecho', boca: 1, expr0: 'parpadeo' },
    { tumbado: 1, bf: [28, -58, 38, -52], manoF: 'abierta', bn: [-28, -58, -38, -54], manoN: 'abierta', libro: 'pecho', expr0: 'parpadeo', dy: -1 }],
  sentado: [{ ...CIA_SENT_SK, boca: 1 }, { ...CIA_SENT_SK, dy: -1 }, { ...CIA_SENT_SK, boca: 1, expr0: 'parpadeo' }, { ...CIA_SENT_SK, dy: -1 }],
  miraPierna: [{ ...CIA_SENT_SK, expr0: 'abajo' }, { ...CIA_SENT_SK, expr0: 'abajo', hx: 1, hy: 1 }, { ...CIA_SENT_SK, expr0: 'abajo', mira: -1, hy: 1 }],
  levanta: [{ ...CIA_SENT_SK }, { cad: 18, bn: [-14, -56, 6, -46], bf: [26, -54, 22, -48], expr0: 'serio' }, { cad: 8, expr0: 'serio' }, { expr0: 'serio' }],
  sinCasco: [{ casco: 1, bn: [-22, -76, -12, -88], manoN: 'agarra', bf: [24, -76, 20, -88], manoF: 'agarra', expr0: 'serio' },
    { casco: 'tira', cdy: -3, bn: [-22, -79, -12, -91], bf: [24, -79, 20, -91], manoN: 'agarra', manoF: 'agarra', expr0: 'aprieta', boca: 1 },
    { casco: 'tira', cdy: -3, dy: 1, bn: [-22, -78, -11, -90], bf: [24, -78, 21, -90], manoN: 'agarra', manoF: 'agarra', expr0: 'aprieta' },
    { casco: 'gira', cdy: -4, bn: [-21, -80, -9, -92], bf: [25, -80, 22, -90], manoN: 'agarra', manoF: 'agarra', expr0: 'serio' },
    { casco: 'arriba', cdy: -17, bn: [-22, -88, -10, -104], bf: [24, -88, 20, -104], manoN: 'agarra', manoF: 'agarra', expr0: 'sorpresa' },
    { casco: 'mano', bn: [-16, -46, -2, -50], expr0: 'neutro' }],
  disculpa: [{ casco: 'mano', bn: [-14, -46, -2, -48], bf: [22, -48, 12, -46], expr0: 'triste', hy: 1 }, { casco: 'mano', bn: [-14, -46, -2, -48], bf: [22, -48, 12, -46], expr0: 'triste', hy: 1, dy: -1 },
    { casco: 'mano', bn: [-14, -46, -2, -48], bf: [22, -48, 12, -46], expr0: 'parpadeo', hy: 1 }] };
CIA_ANIM_BRANN_SK.habla = CIA_ANIM_BRANN_SK.buenas;
const CIA_T_BRANN_SK = { reposo: .45, andar: .13, apunta: .16, senala: .14, mira: .6, espaldas: .6, gira: .5, abre: .28, paginas: .13, linea: .3, lee: .5, cierra: .38, copias: 1, firma: .15, saca: .3, da: .3,
  buenas: .5, malas: .5, habla: .5, cuentas: .35, dedo: .2, cae: .14, cuelga: .45, sube: .16, tumbado: .5, sentado: .45, miraPierna: .9, levanta: .25, sinCasco: .32, disculpa: .7 };
const CIA_UNA_BRANN_SK = ['senala', 'mira', 'gira', 'abre', 'linea', 'cierra', 'copias', 'saca', 'da', 'dedo', 'cae', 'miraPierna', 'levanta', 'sinCasco'];
/* Pim */
const CIA_PSENT_SK = { sentado: 1, bn: [-5, -14, 3, -9], bf: [8, -14, 9, -9] };
const CIA_ANIM_PIM_SK = {
  reposo: REP_ANIM_SK.pim.reposo, andar: REP_ANIM_SK.pim.andar, correr: REP_ANIM_SK.pim.correr, hurra: REP_ANIM_SK.pim.hurra, mira: REP_ANIM_SK.pim.mira,
  abraza: [{ bn: [-1, -16, 6, -14], bf: [9, -16, 12, -15], ojos: 'alegre', seco: 1, hx: 2, hy: 1 }, { bn: [-1, -16, 6, -14], bf: [9, -16, 12, -15], ojos: 'alegre', seco: 1, hx: 2, hy: 1, dy: 1 }],
  sentado: [{ ...CIA_PSENT_SK }, { ...CIA_PSENT_SK, tiembla: 1 }, { ...CIA_PSENT_SK, tiembla: 2, sudor: 1 }, { ...CIA_PSENT_SK, expr0: 'parpadeo' }],
  miraBrazo: [{ ...CIA_PSENT_SK, ojos: 'arriba', hy: -1 }, { ...CIA_PSENT_SK, ojos: 'arriba', hy: -1, tiembla: 1 }],
  toca: [{ ...CIA_PSENT_SK, ojos: 'arriba', bn: [1, -16, 7, -20], dedo: 1 }, { ...CIA_PSENT_SK, ojos: 'arriba', bn: [3, -18, 10, -24], dedo: 1 }, { ...CIA_PSENT_SK, ojos: 'miedo', bn: [1, -16, 7, -20], dedo: 1 }],
  rie: [{ boca: 1, ojos: 'alegre', seco: 1 }, { boca: 1, ojos: 'alegre', dy: -1, seco: 1 }, { ojos: 'alegre', seco: 1 }, { boca: 1, ojos: 'alegre', dy: -1, seco: 1 }],
  sonrie: [{ dientes: 1, ojos: 'alegre', seco: 1 }, { dientes: 1, ojos: 'alegre', seco: 1, dy: -1 }],
  quieto: [{ ojos: 'triste', tiembla: 1 }, { ojos: 'triste', tiembla: 2 }, { ojos: 'triste', tiembla: 1, sudor: 1 }, { ojos: 'parpadeo', tiembla: 2 }],
  platos: [{ ojos: 'platos', cascoDy: -2 }, { ojos: 'platos', cascoDy: -2, tiembla: 1 }],
  tapa: [{ item: 'tapa', bn: [-2, -15, 4, -13], ojos: 'neutro' }, { item: 'tapa', bn: [-2, -15, 4, -13], ojos: 'parpadeo' }],
  agarra: [{ bn: [0, -24, 5, -31], bf: [9, -24, 12, -31], ojos: 'esfuerzo', boca: 1, seco: 1 }, { bn: [0, -25, 5, -32], bf: [9, -25, 12, -32], ojos: 'esfuerzo', boca: 1, lean: 1, seco: 1 },
    { bn: [0, -24, 5, -31], bf: [9, -24, 12, -31], ojos: 'esfuerzo', dy: 1, seco: 1 }],
  seEscurre: [{ bn: [0, -24, 6, -30], bf: [9, -24, 13, -30], palmas: 1, ojos: 'miedo', boca: 1 }, { bn: [-1, -21, 4, -25], bf: [8, -21, 10, -25], palmas: 1, ojos: 'miedo', lean: -1, dy: 1 }, { ojos: 'miedo', boca: 1, lean: -1 }],
  miraAgujero: [{ item: 'tapa', bn: [-3, -15, 2, -12], ojos: 'abajo', hy: 1, seco: 1 }, { item: 'tapa', bn: [-3, -15, 2, -12], ojos: 'parpadeo', hy: 1, seco: 1 }] };
const CIA_T_PIM_SK = { reposo: .09, andar: .09, correr: .06, hurra: .11, mira: .12, abraza: .4, sentado: .2, miraBrazo: .6, toca: .35, rie: .12, sonrie: .5, quieto: .1, platos: .3, tapa: .8, agarra: .14, seEscurre: .16, miraAgujero: 1.2 };
const CIA_UNA_PIM_SK = ['toca', 'seEscurre'];
/* los trasgos (los tres del capítulo 1 y el relleno comparten tabla) */
const CIA_NUM_SK = { item: 'numero', bn: [-3, -17, 3, -16] };
const CIA_ANIM_TRASGO_SK = {
  reposo: REP_ANIM_TRASGO_SK.reposo, andar: REP_ANIM_TRASGO_SK.andar, hurra: REP_ANIM_TRASGO_SK.hurra, arrastra: REP_ANIM_TRASGO_SK.arrastra,
  celebra: [{ pose: 'hurra', alza: .6, boca: 1, expr0: 'alegre' }, { pose: 'hurra', alza: 1, dy: -6, boca: 1, expr0: 'alegre', oreja: 1 }, { pose: 'hurra', alza: 1, dy: -8, boca: 1, expr0: 'alegre' }, { pose: 'hurra', alza: .9, dy: -2, boca: 1, expr0: 'alegre', oreja: 1 }],
  remanga: [{ bn: [-1, -15, 7, -14], bf: [9, -15, 8, -18], dientes: 1, expr0: 'enfado' }, { bn: [0, -16, 8, -16], bf: [9, -15, 8, -18], dientes: 1, expr0: 'enfado' },
    { bn: [-7, -15, -6, -18], bf: [2, -15, -4, -14], dientes: 1, expr0: 'enfado', oreja: 1 }, { bn: [-7, -15, -6, -18], bf: [2, -16, -3, -16], dientes: 1, expr0: 'enfado' }],
  persigue: repN8(6, i => ({ pose: 'corre', fase: i / 6, dy: [0, -2, -1, 0, -2, -1][i], expr0: 'enfado', boca: i % 3 === 0 ? 1 : 0, arma: false })),
  fila: [{ ...CIA_NUM_SK }, { ...CIA_NUM_SK, oreja: 1 }, { ...CIA_NUM_SK }, { ...CIA_NUM_SK, expr0: 'parpadeo' }],
  domino: [0, .15, .35, .6, .85, 1].map(c => ({ ...CIA_NUM_SK, expr0: c > 0 ? 'miedo' : 'neutro', cae: c })),
  mazazo: [{ item: 'mazo', bn: [-6, -25, -4, -34], bf: [-2, -25, 0, -33], expr0: 'enfado' }, { item: 'mazo', bn: [0, -26, 6, -33], bf: [4, -26, 9, -32], dy: -6, expr0: 'enfado' },
    { item: 'mazo', bn: [3, -22, 10, -21], bf: [6, -22, 12, -20], dy: -4, expr0: 'esfuerzo' }, { item: 'mazo', bn: [2, -16, 7, -11], bf: [5, -16, 9, -10], expr0: 'alegre' }],
  destapa: [{ bn: [2, -16, 8, -12], bf: [6, -16, 11, -11], lean: -2, expr0: 'esfuerzo', arma: false }, { bn: [0, -17, -6, -15], bf: [3, -17, -4, -14], lean: -2, expr0: 'esfuerzo', arma: false },
    { bn: [-2, -18, -10, -17], bf: [1, -18, -8, -16], lean: -1, expr0: 'alegre', boca: 1, arma: false }],
  apunta: [{ bn: [3, -15, 9, -13], bf: [7, -15, 11, -12], dy: 3, patas: [[-4, -3], [4, -3]], expr0: 'enfado', arma: false }, { bn: [3, -15, 9, -13], bf: [7, -15, 11, -12], dy: 3, patas: [[-4, -3], [4, -3]], expr0: 'enfado', mira: -1, arma: false }],
  mecha: [{ item: 'mecha', bn: [2, -17, 7, -16], expr0: 'miedo', lean: -1 }, { item: 'mecha', bn: [3, -16, 9, -13], expr0: 'miedo', lean: -1 }],
  tarro: [{ pose: 'hurra', alza: 1, dy: -4, expr0: 'alegre', arma: false }, { pose: 'hurra', alza: 1, expr0: 'alegre', arma: false, vuelta: 1 }, { pose: 'hurra', alza: 1, expr0: 'alegre', arma: false, vuelta: 2 }],
  aplastado: [{ palmas: 1, bn: [2, -20, 8, -24], bf: [9, -20, 12, -18], cachete: 1, expr0: 'alegre' }, { palmas: 1, bn: [2, -20, 8, -24], bf: [9, -20, 12, -18], cachete: 1, expr0: 'parpadeo' }],
  aparta: [{ lean: -1, bn: [-4, -20, -1, -27], bf: [6, -20, 9, -26], palmas: 1, expr0: 'miedo' }, { lean: -2, dx: -2, bn: [-4, -20, -1, -27], bf: [6, -20, 9, -26], palmas: 1, expr0: 'miedo', boca: 1 },
    { lean: -2, dx: -3, bn: [-4, -19, 0, -25], bf: [6, -19, 9, -24], palmas: 1, expr0: 'miedo' }],
  cuerno: [{ item: 'cuerno', bn: [0, -18, 4, -24], bf: [8, -19, 10, -24], expr0: 'esfuerzo', hy: -1 }, { item: 'cuerno', bn: [0, -18, 4, -24], bf: [8, -19, 10, -24], expr0: 'esfuerzo', hy: -1, dy: -1 }],
  tumbado: [{ gira: -1, expr0: 'mareo' }, { gira: -1, expr0: 'mareo', oreja: 1 }], bocaAbajo: [{ gira: 1, expr0: 'mareo' }], sentado: [{ sentado: 1, expr0: 'mareo' }] };
const CIA_T_TRASGO_SK = { reposo: .4, andar: .09, hurra: .11, arrastra: .13, celebra: .1, remanga: .15, persigue: .07, fila: .5, domino: .06, mazazo: .1, destapa: .2, apunta: .5, mecha: .3, tarro: .15, aplastado: .6, aparta: .14, cuerno: .4, tumbado: .5, bocaAbajo: 1, sentado: 1 };
const CIA_UNA_TRASGO_SK = ['domino', 'mazazo', 'destapa', 'tarro', 'aparta'];
/* el ogro */
const CIA_ANIM_OGRO_SK = {
  reposo: REP_ANIM_SK.ogro.reposo, andar: REP_ANIM_SK.ogro.andar, hurra: REP_ANIM_SK.ogro.hurra,
  levanta: [{ bn: [-14, -36, 0, -30], bf: [28, -36, 26, -30], expr0: 'contento' }, { bn: [-18, -50, -4, -56], bf: [30, -50, 24, -58], expr0: 'contento', boca: 1 }, { bn: [-20, -64, -6, -84], bf: [28, -66, 20, -86], expr0: 'contento', boca: 1, dy: -1 }],
  alzado: [{ bn: [-20, -64, -6, -84], bf: [28, -66, 20, -86], expr0: 'contento', boca: 1, dy: -1 }, { bn: [-20, -66, -6, -86], bf: [28, -68, 20, -88], expr0: 'contento', boca: 1, dy: -3 }],
  olla: [{ olla: 1, dy: 1, boca: 1 }, { olla: 1 }],
  ciegas: repN8(6, i => { const q = Math.sin(i / 6 * REP_TAU_SK); return { olla: 1, fase: i / 6, bn: [-4, -46, 12, -50 + Math.round(10 * q)], bf: [32, -46, 44, -48 - Math.round(10 * q)], boca: i % 3 === 0 ? 1 : 0 }; }),
  aprieta: [{ olla: 1, bn: [-6, -44, 18, -42], bf: [34, -44, 26, -42] }, { olla: 1, bn: [-6, -43, 17, -41], bf: [34, -43, 25, -41], dy: 1 }, { olla: 1, bn: [-6, -44, 16, -42], bf: [34, -44, 24, -42], dy: 1, boca: 1 }],
  zumban: [1, 2, 3, 4].map(q => ({ olla: 1, zumba: q, bn: [-24, -40, -30, -30], bf: [32, -40, 40, -30], boca: 1 })),
  /* en dos tarros: los brazos arriba, empujando el de encima (las manos y el sombrero quedan en el de arriba) */
  dosTarros: [{ bn: [-18, -62, -10, -82], bf: [26, -64, 18, -84], expr0: 'serio' }, { bn: [-18, -62, -10, -83], bf: [26, -64, 18, -85], expr0: 'parpadeo' }] };
const CIA_T_OGRO_SK = { reposo: .5, andar: .12, hurra: .12, levanta: .18, alzado: .16, olla: .2, ciegas: .12, aprieta: .15, zumban: .06, dosTarros: 1 };
const CIA_UNA_OGRO_SK = ['levanta', 'olla'];
const CIA_DELANTE_SK = ['levanta', 'alzado', 'aprieta'];
/* las fichas: mismas paletas y escala que las del capítulo 1, lienzo más grande (el pie en la misma columna relativa) */
if (typeof ELENCO !== 'undefined') {
  const ficha = (id, base, pal, foot, suelo, cab, sombraW, faceRect, fn, A, T, U, AV, X) => { const B = ELENCO[base] || {};
    /* las del capítulo 1 que no se tocan (correr, atrapado…) siguen ahí, con los mismos cuadros */
    A = { ...(REP_ANIM_SK[base] || {}), ...A }; T = { ...(REP_ANIM_T_SK[base] || {}), ...T }; U = [...new Set([...(REP_UNA_SK[base] || []), ...U])];
    AV = { ...(REP_AVANCE_SK[base] || {}), ...AV }; X = [...new Set([...(REP_EXTRA_SK[base] || []), ...X])];
    ELENCO[id] = { nombre: B.nombre || id, rol: B.rol || '', pelicula: 'Las desventuras de SKI', voz: B.voz, pal, cell: REP_CELL_SK, foot, suelo, cab, sombraW, faceRect, frame(o = {}) { return repDesdeAnimSK(id, o, fn); } };
    REP_ANIM_SK[id] = A; REP_ANIM_T_SK[id] = T; REP_UNA_SK[id] = U; REP_AVANCE_SK[id] = AV; REP_EXTRA_SK[id] = X; };
  ficha('ciaBrann', 'brann', REP_PAL_BRANN_SK, 75, 139, 76, 24, [57, 40, 103, 84], ciaBrannSK, CIA_ANIM_BRANN_SK, CIA_T_BRANN_SK, CIA_UNA_BRANN_SK, { andar: 3.5 }, ['casco']);
  ficha('ciaOgro', 'ogro', REP_PAL_OGRO_SK, 58, 112, 60, 26, [40, 29, 84, 67], ciaOgroSK, CIA_ANIM_OGRO_SK, CIA_T_OGRO_SK, CIA_UNA_OGRO_SK, { andar: 2.5, ciegas: 1.5 }, ['olla', 'cuchara', 'soloN', 'sinN']);
  ficha('ciaPim', 'pim', { ...REP_PAL_TRASGO_SK, ...REP_PIEL_TRASGO_SK.pim }, 52, 76, 27, 11, [34, 33, 72, 59], o => ciaTrasgoSK(o, 'pim'), CIA_ANIM_PIM_SK, CIA_T_PIM_SK, CIA_UNA_PIM_SK, { andar: 1.76, correr: 2.93 }, ['sudor', 'num']);
  for (const [n, v] of [['1', 'trasgo1'], ['2', 'trasgo2'], ['3', 'trasgo3']])
    ficha('ciaT' + n, v, { ...REP_PAL_TRASGO_SK, ...REP_PIEL_TRASGO_SK[v] }, 52, 76, 30, 12, [34, 33, 72, 59], o => ciaTrasgoSK(o, v), CIA_ANIM_TRASGO_SK, CIA_T_TRASGO_SK, CIA_UNA_TRASGO_SK, { andar: 2, arrastra: 1.5, persigue: 3.33 }, ['num', 'arma']);
  CIA_RELLENO_SK.forEach((R, k) => ficha('ciaR' + k, 'trasgo1', { ...REP_PAL_TRASGO_SK, ...R.piel }, 52, 76, 30, 12, [34, 33, 72, 59], o => ciaTrasgoSK(o, 'r' + k), CIA_ANIM_TRASGO_SK, CIA_T_TRASGO_SK, CIA_UNA_TRASGO_SK, { andar: 2, arrastra: 1.5, persigue: 3.33 }, ['num', 'arma']));
}
const CIA_IDS_SK = { brann: 'ciaBrann', pim: 'ciaPim', ogro: 'ciaOgro', trasgo1: 'ciaT1', trasgo2: 'ciaT2', trasgo3: 'ciaT3' };
function ciaIdSK(id, o = {}) { return id === 'trasgo' ? 'ciaR' + ((((o.sem | 0) % 6) + 6) % 6) : CIA_IDS_SK[id] || id; }
function ciaAnimsSK(id) { return Object.keys(REP_ANIM_SK[ciaIdSK(id)] || {}); }
function ciaDuraSK(id, anim) { const i7 = ciaIdSK(id), L = (REP_ANIM_SK[i7] || {})[anim]; return L ? L.length * ((REP_ANIM_T_SK[i7] || {})[anim] || .3) : 0; }
/* el cuadro que toca (lo mismo que hace monstruoSK por dentro) */
function ciaCuadroSK(i7, t, o) { const A = REP_ANIM_SK[i7], anim = A[o.anim] ? o.anim : 'reposo', L = A[anim], T = (REP_ANIM_T_SK[i7][anim] || .3) * (o.lento || 1),
    una = o.loop === false || o.una === true || (o.loop !== true && o.una !== false && (REP_UNA_SK[i7] || []).includes(anim));
  let i = o.i ?? Math.floor(Math.max(0, t - (o.t0 || 0)) / T); i = una ? Math.min(Math.max(0, i), L.length - 1) : ((i % L.length) + L.length) % L.length; return { anim, i }; }
/* LA LUZ DE LA FRAGUA, HORNEADA: el sprite ya teñido (oscurecido, el tinte rojo y el borde de abajo) se guarda una vez por cuadro y por luz, recortado a lo
   que tiene tinta (las filas por debajo del pie, que en el capítulo 1 no existen, fuera). Así cada personaje cuesta un drawImage.
   o.fuego: true (de serie) | 0…1 (la fragua más o menos viva: se cuantiza a octavos) | false (sin luz) · o.alba 0…1 (el rosa del alba por arriba, a cuartos).
   Si se pasa o.luz, o.borde u o.sil, se usa la luz del motor (repLucesSK, cada cuadro: más cara). */
function ciaFxSK(o) { if (o.luz !== undefined || o.borde !== undefined || o.sil !== undefined) return null; if (o.fuego === false) return '0|0';
  const k = o.fuego === undefined || o.fuego === true ? 1 : Math.round(repClampSK(o.fuego) * 8) / 8, al = Math.round(repClampSK(o.alba || 0) * 4) / 4; return k + '|' + al; }
function ciaLienzoSK(id, f, fx = '0|0') { const f2 = { ...f, fx }, key = id + JSON.stringify(f2); let m = PX_CACHE.get(key); if (m) return m;
  const c = elencoCanvas(id, f), G = c.grid, E = ELENCO[id], su = E.suelo ?? c.height - 1, w0 = c.width;
  const h = Math.min(c.height, su + 1);   /* como en el capítulo 1: nada por debajo del pie */
  let x0 = w0, x1 = -1; for (let y = 0; y < h; y++) { const r = G[y]; for (let x = 0; x < w0; x++) { const ch = r[x]; if (ch && ch !== '.') { if (x < x0) x0 = x; if (x > x1) x1 = x; } } }
  if (x1 < x0) { x0 = 0; x1 = 0; } const w = x1 - x0 + 1; m = mk(w, h); const g = m.getContext('2d'); g.drawImage(c, -x0, 0);
  const [k, al] = fx.split('|').map(Number);
  if (k > 0 || al > 0) { const L = ciaLuzSK(k, al), tmp = mk(w, h), q = tmp.getContext('2d');
    const tinta = (mask, col, a, modo) => { if (a < .02) return; q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, w, h); q.drawImage(mask, -x0, 0); q.globalCompositeOperation = 'source-in';
      q.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`; q.fillRect(0, 0, w, h); g.globalAlpha = a; g.globalCompositeOperation = modo; g.drawImage(tmp, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; };
    for (const l of [].concat(L.luz ?? [])) { if (typeof l === 'number') { if (l < .99) tinta(c, [6, 8, 20], 1 - l, 'source-over'); } else if (l && l.col) tinta(c, l.col, l.a ?? .4, l.modo || 'screen'); }
    for (const b of [].concat(L.borde ?? [])) if (b) tinta(repBordeSK(c, b.lado || 'arriba', b.grosor || 1), b.col || [255, 255, 255], b.a ?? .7, b.modo || 'screen'); }
  m.grid = G.slice(0, h).map(r => r.slice(x0, x0 + w)); m.grid.an = G.an; m.gw = w; m.gh = h; m.foot = c.foot - x0; PX_CACHE.set(key, m); return m; }
/* repPintaSK con la luz horneada (lo usan todas las piezas de K5) */
function ciaPintaSK(put_, id, f, x, z, o, cab) { const fx = ciaFxSK(o); if (fx) { ciaLienzoSK(id, f, fx); f = { ...f, fx }; o = { ...o, luz: undefined, borde: undefined, sil: undefined }; }
  return repPintaSK(put_, id, f, x, z, o, cab); }
function ciaSK(put_, t, id, x, z, o = {}) {
  const i7 = ciaIdSK(id, o); if (typeof ELENCO === 'undefined' || !ELENCO[i7]) return typeof monstruoSK === 'function' ? monstruoSK(put_, t, id === 'trasgo' ? 'trasgo1' : id, x, z, o) : null;
  const E = ELENCO[i7], quien = o.quien || (id === 'brann' || id === 'pim' || id === 'ogro' ? id : 'trasgos'), q = { ...o, quien };
  if (q.habla === undefined) q.habla = id === 'trasgo' || id === 'ogro' ? false : repHablaSK(id, t);
  const F = ciaCuadroSK(i7, t, o);
  if (id === 'brann' && o.casco === undefined && F.anim !== 'sinCasco' && F.anim !== 'disculpa') q.casco = ciaCascoSK(t);
  if (id === 'ogro' && o.olla === undefined && typeof SKRUE !== 'undefined' && t >= SKRUE.olla && t < SKRUE.END) q.olla = 1;
  /* el cuadro, igual que lo arma monstruoSK (mismas claves y en el mismo orden) */
  const f = { anim: F.anim, i: F.i }; if (o.expr) f.expr = o.expr; if (o.vuelve) f.vuelve = 1; if (o.mira) f.mira = o.mira; if (q.habla && Math.floor(t * 9) % 2 === 0) f.boca = 1;
  for (const key of REP_EXTRA_SK[i7] || []) if (q[key] !== undefined) f[key] = q[key];
  let R;
  if (id === 'ogro' && CIA_DELANTE_SK.includes(F.anim) && o.capas !== false) { const zs = o.zs ?? z - .3;
    R = ciaPintaSK(put_, i7, { ...f, sinN: 1 }, x, z, { ...q, zs }, E.cab); ciaPintaSK(put_, i7, { ...f, soloN: 1 }, x, z, { ...q, zs: zs - 2, sombra: false, pos: false }, E.cab); }
  else R = ciaPintaSK(put_, i7, f, x, z, q, E.cab);
  if (!R) return R;
  const g = elencoCanvas(i7, F).grid, an = (g && g.an) || {}, k = o.k ?? 1, cm = CIA_CM_SK * k, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0;
  R.an = {}; for (const key in an) R.an[key] = [x + dir * an[key][0] * cm, y - an[key][1] * cm, z - 1];
  R.anim = F.anim; R.i = F.i; return R;
}
/* =====================================================================
   LOS GRUPOS (baratos: sprites ya horneados)
   ===================================================================== */
/* ciaOjosSK: ojos amarillos en lo oscuro (de trasgo: el cercano más grande), que parpadean y van apareciendo.
   o.n (de serie 24) · o.ancho / o.alto (cm: dónde caben) · o.y0 (alto del más bajo) · o.fondo (cm de profundidad) · o.u 0…1 (cuántos se han
   encendido: el primero en u = 0+, todos en u = 1) · o.sem · o.k (tamaño) · o.mira (-1: miran a la izquierda) · o.a */
function ciaOjosSK(put_, t, x, z, o = {}) { const n = o.n ?? 24, u = o.u ?? 1, W0 = o.ancho ?? 400, A0 = o.alto ?? 80, y0 = o.y0 ?? 50, F = o.fondo ?? 0, sem = o.sem || 0, cm = CIA_CM_SK * (o.k ?? 1);
  for (let j = 0; j < n; j++) { const orden = hsh(j, 31 + sem), e = repClampSK((u * n - orden * n * .999) / 1.2); if (e <= 0) continue;
    const ex = x + (hsh(j, 32 + sem) - .5) * W0, ey = y0 + hsh(j, 33 + sem) * A0, ez = z + hsh(j, 34 + sem) * F, ph = hsh(j, 35 + sem) * 7, parp = ((t + ph) % (3 + ph * .3)) < .13;
    if (parp) continue;
    put_(ez - .2, () => { if (ez - CAM.z < 15) return; const c = Math.max(1, Math.round(cm * PS(ez) * U)), p = toPx(PJ(ex, -ey, ez)), m = o.mira === -1 ? -1 : 1, a = (o.a ?? 1) * e;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * .35; ctx.fillStyle = 'rgb(255,200,80)'; ctx.fillRect(Math.round(p[0] - 5 * c), Math.round(p[1] - 3 * c), 11 * c, 6 * c);
      ctx.globalAlpha = a; ctx.fillStyle = 'rgb(252,218,92)'; ctx.fillRect(Math.round(p[0] - 4 * c), Math.round(p[1] - c), 3 * c, 2 * c); ctx.fillRect(Math.round(p[0] + 2 * c), Math.round(p[1] - 1.5 * c), 2 * c, 2 * c);
      ctx.fillStyle = 'rgb(22,16,18)'; ctx.fillRect(Math.round(p[0] + (m > 0 ? -2 : -4) * c), Math.round(p[1] - c), c, c); ctx.fillRect(Math.round(p[0] + (m > 0 ? 3 : 2) * c), Math.round(p[1] - 1.5 * c), c, c); ctx.restore(); T0(); }); } }
/* ciaMontonSK: el montón (frenan en seco y se amontonan): cinco o seis trasgos girados unos encima de otros, con estrellitas.
   o.u 0…1 (de 0 a 1 van cayendo uno a uno: el de abajo primero) · o.n (≤ 6) · o.dir · o.k · luz como ciaSK. → { cima: [x, alto, z] } */
const CIA_MONTON_SK = [['ciaT1', -19, 0, 1, 'mareo'], ['ciaR2', 19, 0, 3, 'mareo'], ['ciaT3', 0, 15, 2, 'mareo'], ['ciaR0', -12, 30, 1, 'miedo'], ['ciaT2', 13, 30, 3, 'mareo'], ['ciaR4', 0, 44, 0, 'mareo']];   /* [id, x, alto (px de 2,6 cm), cuartos de vuelta, ojos] */
function ciaMontonSK(put_, t, x, z, o = {}) { const n = Math.min(6, o.n ?? 5), u = o.u ?? 1, dir = o.dir === -1 ? -1 : 1, k = o.k ?? 1, cm = CIA_CM_SK * k, L = ciaLuzOpSK(o);
  let cima = 0; for (let j = 0; j < n; j++) { const e = repClampSK(u * n - j); if (e <= 0) break; const [id, dx, yy, g, ex] = CIA_MONTON_SK[j], caida = (1 - e) * 60;
    ciaPintaSK(put_, id, { gira: g, expr: ex, arma: false }, x + dir * dx * cm, z - j * .05, { ...L, dir, k, y: yy * cm + caida, pos: false, sombra: j < 2 }, 20); cima = Math.max(cima, (yy + (g % 2 ? 17 : 38)) * cm); }
  if (u >= 1) put_(z - 1, () => { if (z - CAM.z < 15) return; const c = Math.max(1, Math.round(cm * PS(z) * U)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(255,236,140)';
    for (let s = 0; s < 3; s++) { const a = t * 3 + s * 2.09, p = toPx(PJ(x + Math.cos(a) * 22 * cm, -(cima + 6 * cm + Math.sin(a) * 3 * cm), z - 1)); ctx.fillRect(Math.round(p[0] - c), Math.round(p[1]), 3 * c, c); ctx.fillRect(Math.round(p[0]), Math.round(p[1] - c), c, 3 * c); }
    ctx.restore(); T0(); });
  return { cima: [x, cima, z] }; }
/* ciaFilaSK: la fila de seis (con su número) que cae como fichas de dominó cuando SKI empuja al primero.
   o.clacs (de serie filaClacsSK(): el instante en que cada uno llega a apoyarse en el siguiente / al suelo) · o.empuja (de serie SKRUE.empuja: el primero se
   tambalea desde ahí) · o.paso (cm entre uno y otro: 70) · o.dir (hacia dónde caen: 1 = a la derecha) · o.nums (de serie 1…6) · luz como ciaSK.
   → [{ x, cae, cabeza }] · el ruido: un clac en cada instante de o.clacs. */
function ciaFilaSK(put_, t, x, z, o = {}) { const cl = o.clacs || (typeof filaClacsSK === 'function' ? filaClacsSK() : [0, .2, .4, .6, .8, 1]), emp = o.empuja ?? (typeof SKRUE !== 'undefined' ? SKRUE.empuja : cl[0] - .9);
  const paso = o.paso ?? 70, dir = o.dir === -1 ? -1 : 1, ids = ['ciaT1', 'ciaR1', 'ciaT2', 'ciaR3', 'ciaT3', 'ciaR5'], out = [], L = ciaLuzOpSK(o), DUR = .32;
  for (let j = 0; j < 6; j++) { const tc = cl[j], u = repClampSK((t - (tc - DUR)) / DUR), fin = j === 5 ? 1 : .72, c = Math.round(Math.min(fin, fin * u * u) * 12) / 12, X = x + dir * j * paso;
    const temb = j === 0 && t >= emp && u <= 0 ? Math.round(Math.sin((t - emp) * 30) * 1) : 0;
    ciaPintaSK(put_, ids[j], { item: 'numero', num: (o.nums || [1, 2, 3, 4, 5, 6])[j], bn: [-3, -17, 3, -16], expr: c > 0 ? 'miedo' : temb ? 'miedo' : 'neutro', cae: c, dx: temb }, X, z + j * .02, { ...L, dir, k: o.k ?? 1, pos: false }, 30);
    out.push({ x: X, cae: c }); }
  return out; }
/* ciaRellenoSK: la Compañía entera, barata. lista: [{ id?, x, z, anim, dir, sem, t0, i }] (sin id: relleno con su semilla) · o: opciones comunes
   (luz, k, sombra). Usa el cuadro horneado; ninguno habla. */
function ciaRellenoSK(put_, t, lista, o = {}) { for (const p of lista) ciaSK(put_, t, p.id || 'trasgo', p.x, p.z, { habla: false, ...o, ...p, t0: p.t0 ?? (o.t0 || 0) - hsh(p.sem || 0, 9) * 2 }); }

/* =====================================================================
   LA UTILERÍA (sprites de rejilla, mismo píxel que el reparto; el cristal es semitransparente)
   ===================================================================== */
const CIA_PAL_UTIL_SK = { ...REP_PAL_BRANN_SK, K: REP_K_SK, 1: [22, 14, 32], 2: [84, 52, 150], 3: [160, 140, 255], 4: [150, 108, 66], 5: [110, 76, 46], 6: [74, 50, 32],
  7: [212, 214, 222], 8: [176, 176, 184], 9: [130, 132, 142], 0: [88, 90, 100], J: [232, 222, 192], p: [206, 190, 150], z: [70, 40, 104], 'ó': [210, 58, 52], 'á': [250, 250, 250] };
const CIA_PAL_TARRO_SK = { ...CIA_PAL_UTIL_SK, K: [44, 62, 72, 190], V: [150, 200, 214, 40], v: [96, 140, 160, 80], H: [236, 250, 255, 200], h: [196, 228, 238, 130], X: [70, 96, 110, 150], R: [180, 210, 220, 150], r: [120, 154, 168, 170] };
/* el tarro de transporte: enorme, de cristal, tapa de rosca con agujeros para respirar, etiqueta.
   Cuadro: capa 'fondo' (la pared de atrás, el fondo y la escoria: va detrás de lo que hay dentro) | 'frente' (el cristal de delante, la rosca, la tapa,
   la etiqueta: va delante) · tapa 'puesta' | 'abierta' (sin tapa) · etiqueta 'compania' | 'hvitmark' | 'media' (comida a medias) | 'ninguna' ·
   ruedas (va en su carretilla de la caravana; giro 0…3) · escoria 0…1 (lleno de pasta negra con reflejo morado) · inv (boca abajo) */
const CIA_TARRO_SK = { a: 25, b: 54, c: 60 };   /* medio ancho, alto del cuerpo recto, alto del hombro (px: 2,6 cm); el cuello y la tapa encima */
function ciaTarroGridSK(o = {}) {
  const C = repCuadroSK(64, 100, 32, 90), e = o.ruedas ? 9 : 0, G = 'HVVVX', fondo = o.capa === 'fondo', { a, b, c } = CIA_TARRO_SK;
  const cuerpo = [[-a + 3, -1 - e], [a - 3, -1 - e], [a, -5 - e], [a, -b - e], [a - 5, -c - e], [-a + 5, -c - e], [-a, -b - e], [-a, -5 - e]];
  if (o.ruedas) C.capa(g => { repPolSK(g, [[-a - 2, -9], [a + 2, -9], [a + 2, -6], [-a - 2, -6]], '44566', { cur: .4 }); for (const wx of [-18, 18]) { repElSK(g, wx, -4, 4, 4, '44566'); repElSK(g, wx, -4, 1.4, 1.4, 'uuukk');
      const q = (o.giro || 0) * Math.PI / 8; for (const s of [0, Math.PI / 2]) repLineaSK(g, wx - Math.cos(q + s) * 3, -4 - Math.sin(q + s) * 3, wx + Math.cos(q + s) * 3, -4 + Math.sin(q + s) * 3, '6', '456'); }
    repTuboSK(g, [[-a - 2, -7], [-a - 6, -6]], .8, 'tuukk'); repTuboSK(g, [[a + 2, -7], [a + 6, -6]], .8, 'tuukk'); });
  if (fondo) {
    C.capa(g => { repPolSK(g, cuerpo, 'vvvXX', { cur: .5, rim: false, borde: false }); repElSK(g, 0, -2 - e, a - 2, 2.5, 'XXXXX', { rim: false, borde: false });
      repElSK(g, 0, -c - 1 - e, 16, 2, 'rrrXX', { rim: false, borde: false });
      if (o.escoria > 0) { const top = -1 - e - Math.round((b - 2) * repClampSK(o.escoria)); for (let y = top; y <= -2 - e; y++) for (let x = -a + 1; x <= a - 1; x++) { if (!repDentroSK(cuerpo, x + .01, y + .01)) continue;
          const sup = y < top + 2 + Math.round(Math.sin(x * .7) * 1.2); repPonSK(g, x, y, sup ? (hsh(x, 3) < .3 ? '3' : '2') : (hsh(x * 7 + y, 5) < .06 ? '2' : '1')); } } }, undefined, null);
  } else {
    C.capa(g => { repPolSK(g, cuerpo, G, { cur: .6 }); repTuboSK(g, [[-a + 5, -b + 3 - e], [-a + 4, -10 - e]], 1, 'HHHHH', { rim: false, borde: false }); repLineaSK(g, -a + 9, -b + 6 - e, -a + 9, -b + 18 - e, 'h');
      repLineaSK(g, a - 4, -b + 8 - e, a - 4, -8 - e, 'v'); repElSK(g, 0, -1.5 - e, a - 3, 1.6, 'hhvXX', { rim: false });
      for (let y = -c - 5; y <= -c - 1; y++) for (let x = -16; x <= 16; x++) repPonSK(g, x, y - e, (y & 1) ? 'R' : 'r');
      repLineaSK(g, -15, -c - 4 - e, -15, -c - 1 - e, 'H'); });
    if (o.tapa !== 'abierta') C.capa(g => { repPolSK(g, [[-17, -c - 10 - e], [17, -c - 10 - e], [17, -c - 5 - e], [-17, -c - 5 - e]], '78990', { cur: .5 }); for (let x = -15; x <= 15; x += 2) repSobreSK(g, x, -c - 7 - e, '9', '789');
      repLineaSK(g, -16, -c - 10 - e, 16, -c - 10 - e, '7'); for (const x of [-10, -4, 2, 8]) repPonSK(g, x, -c - 9 - e, 'k'); });
    /* la etiqueta va abajo (tapa los pies, no las caras de los que van dentro) */
    const et = o.etiqueta || 'compania';
    if (et !== 'ninguna') C.capa(g => { const x0 = -11, x1 = 11, y0 = -16 - e, y1 = -4 - e, media = et === 'media';
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (media && x > Math.round(1 + Math.sin(y * 1.3) * 2)) continue; repPonSK(g, x, y, y === y1 || x === x0 ? 'p' : 'J'); }
      if (et === 'hvitmark') { repFilasSK(g, -9, y0 + 3, ['óóó', 'óáó', 'áóá', '.ó.']); repLineaSK(g, -4, y0 + 4, 8, y0 + 4, 'z'); repLineaSK(g, -4, y0 + 8, 5, y0 + 8, 'z'); }
      else for (let j = 0; j < 3; j++) for (let x = x0 + 2; x <= (media ? 0 : x1 - 2 - (j === 2 ? 6 : 0)); x++) if (hsh(x, j + 40) < .7) repPonSK(g, x, y0 + 3 + j * 3, 'z'); });
  }
  let out = C.out; if (o.inv) { const h = out.length, w = out[0].length, ox = out.ox, oy = out.oy, I = repRejSK(w, h, ox, oy);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = out[y][x]; if (ch === '.') continue; const Y = (-c - 6 - e) - (y - oy); repPonSK(I, x - ox, Y, ch); } out = I; }
  return out;
}
/* la utilería suelta (base en y = 0): bolsa · cuaderno (o.abierto) · cuerno · mazo · numero (o.n) · tapa · casco · lona (arrugada en el suelo) ·
   mecha · escoria (un montón de pasta) */
function ciaUtilGridSK(o = {}) {
  const C = repCuadroSK(80, 70, 40, 62), q = o.que || 'bolsa', LIB = 'LLllk';
  if (q === 'bolsa') { if (o.n === 2) C.capa(g => ciaBolsaPintaSK(g, -6, -10, 1.15)); C.capa(g => ciaBolsaPintaSK(g, o.n === 2 ? 5 : 0, -10, 1.15)); }
  else if (q === 'cuaderno') C.capa(g => { if (o.abierto) { repPolSK(g, [[-14, -4], [0, -1], [14, -4], [14, 0], [0, 3], [-14, 0]], LIB, { cur: .4 }); repPolSK(g, [[-13, -5], [0, -2], [0, 2], [-13, -1]], 'YYYyy', { cur: .3 });
      repPolSK(g, [[0, -2], [13, -5], [13, -1], [0, 2]], 'YYYyy', { cur: .3 }); for (let j = 0; j < 2; j++) { repLineaSK(g, -10, -3 + j * 2, -3, -1 + j * 2, 'y', 'Yy'); repLineaSK(g, 3, -1 + j * 2, 10, -3 + j * 2, 'y', 'Yy'); } }
    else { repPolSK(g, [[-10, -6], [10, -7], [11, 0], [-9, 1]], LIB, { cur: .5 }); repLineaSK(g, -9, 0, 10, -1, 'Y'); repFilasSK(g, -2, -5, ['YYYY', 'YkkY', 'YYYY']); for (const [x, y] of [[-9, -5], [9, -6]]) repPonSK(g, x, y, 'O'); } });
  else if (q === 'cuerno') C.capa(g => { const P = [[-12, -3], [-4, -6], [5, -9], [12, -16]]; repTuboSK(g, P, [1, 1.6, 2.4, 3.6], 'HHhij'); repElSK(g, 12, -16, 3.6, 1.6, 'hhijk', { rot: -.9 }); repSobreSK(g, -4, -6, 'O'); repSobreSK(g, 5, -9, 'O'); repTuboSK(g, [[-12, -3], [0, -1], [11, -11]], .5, 'QQqww'); });
  else if (q === 'mazo') C.capa(g => { repTuboSK(g, [[-14, -2], [8, -4]], .9, LIB); repPolSK(g, [[8, -11], [15, -11], [15, 0], [8, 0]], LIB, { cur: .5 }); repSobreSK(g, 10, -8, 's'); repSobreSK(g, 10, -3, 's'); });
  else if (q === 'numero') C.capa(g => { repFilasSK(g, -3, -9, ['FFFFFFF', 'FFFFFFF', 'FFFFFFF', 'FFFFFFF', 'FFFFFFF', 'FFFFFFF', 'FFFFFFF', 'FFFFFFF', 'fffffff']);
    const D = { 1: ['.k.', 'kk.', '.k.', '.k.', 'kkk'], 2: ['kk.', '..k', '.k.', 'k..', 'kkk'], 3: ['kk.', '..k', '.k.', '..k', 'kk.'], 4: ['k.k', 'k.k', 'kkk', '..k', '..k'], 5: ['kkk', 'k..', 'kk.', '..k', 'kk.'], 6: ['.kk', 'k..', 'kk.', 'k.k', '.k.'] }[o.n || 1] || [];
    repFilasSK(g, -1, -7, D); });
  else if (q === 'tapa') C.capa(g => { repElSK(g, 0, -3, 14, 3, '78990'); repPolSK(g, [[-14, -6], [14, -6], [14, -3], [-14, -3]], '78990', { cur: .4 }); repElSK(g, 0, -6, 14, 2.6, '77899', { rim: false }); for (const x of [-8, -3, 2, 7]) repPonSK(g, x, -6, 'k'); });
  else if (q === 'casco') C.capa(g => ciaCascoBrannSK(g, 0, -6, 'mano'));
  else if (q === 'lona') C.capa(g => { const P = [[-22, 0], [-18, -6], [-10, -9], [-2, -7], [6, -10], [14, -6], [20, -3], [22, 0]]; repPolSK(g, P, 'Ggcde', { cur: .8 }); for (const x of [-14, -5, 4, 13]) repLineaSK(g, x, -1, x + 3, -7, 'e', 'Ggcd'); });
  else if (q === 'mecha') C.capa(g => { repTuboSK(g, [[-10, -1], [8, -12]], .7, LIB); repFilasSK(g, 7, -16, ['.Y.', 'YOY', '.o.']); });
  else if (q === 'escoria') C.capa(g => { repElSK(g, 0, -4, 16, 5, '22111', { l: .2 }); for (let k = 0; k < 9; k++) repSobreSK(g, Math.round((hsh(k, 7) - .5) * 26), -Math.round(hsh(k, 8) * 7) - 1, hsh(k, 9) < .4 ? '3' : '2'); });
  return C.out;
}
/* el cañón de campaña: pequeño, con ruedas, el tubo de bronce sobre su cureña; tapado con una lona (o.lona 1 tapado … 0 destapado: la lona
   resbala hacia atrás y queda arrugada en el suelo) · o.alza (0….4 rad: cuánto apunta hacia arriba) · o.retro (px de retroceso) */
function ciaCanonGridSK(o = {}) {
  const C = repCuadroSK(110, 64, 50, 56), a = Math.round((o.alza || 0) * 10) / 10, lona = Math.round(repClampSK(o.lona ?? 0) * 4) / 4, rx = -(o.retro || 0), BR = 'OOoqk';
  const R = (x, y) => [rx + Math.cos(a) * x + Math.sin(a) * y, -16 + (-Math.sin(a) * x + Math.cos(a) * y)];
  C.capa(g => { repPolSK(g, [[rx - 30, -1], [rx - 24, -1], [rx + 4, -14], [rx - 2, -18]], '44566', { cur: .5 }); repElSK(g, rx - 30, -2, 2.5, 2.5, 'tuukk'); });
  C.capa(g => { repTuboSK(g, [R(-13, 0), R(-4, 0), R(15, 0)], [5.2, 4.6, 3.6], BR); repElSK(g, ...R(16, 0), 1.6, 4.2, BR, { rot: -a }); repElSK(g, ...R(-15, 0), 2.6, 3.2, BR);
    repPonSK(g, ...R(-9, -4), 'k'); for (const xx of [-6, 6]) { const p = R(xx, 0); repLineaSK(g, p[0], p[1] - 4, p[0], p[1] + 3, 'q'); } });
  C.capa(g => { const c = [rx, -9]; repElSK(g, c[0], c[1], 9, 9, '44566'); repElSK(g, c[0], c[1], 9, 9, 'tuukk', { rim: false }); repElSK(g, c[0], c[1], 7.4, 7.4, '44566', { rim: false });
    for (let s = 0; s < 4; s++) { const an = s * Math.PI / 4 + (o.giro || 0) * .3; repLineaSK(g, c[0] - Math.cos(an) * 7, c[1] - Math.sin(an) * 7, c[0] + Math.cos(an) * 7, c[1] + Math.sin(an) * 7, '6', '456'); }
    repElSK(g, c[0], c[1], 2, 2, 'uukkk'); });
  if (lona > 0) C.capa(g => { const s = -(1 - lona) * 26, top = lona >= 1 ? -26 : -22 + (1 - lona) * 16;
    const P = [[-24 + s, 0], [-22 + s, top + 6], [-12 + s, top], [4 + s * .6, top + 2], [18 + s * .2, top + 5 + (1 - lona) * 8], [22 + s * .2, -6 + (1 - lona) * 4], [18 + s * .2, 0]].map(([x, y]) => [x + rx, Math.min(0, y)]);
    repPolSK(g, P, 'Ggcde', { cur: .8 }); for (const x of [-16, -6, 4, 12]) repLineaSK(g, x + s + rx, top + 4, x + 3 + s + rx, -2, 'e', 'Ggcd'); });
  else C.capa(g => { const P = [[-44, 0], [-42, -5], [-36, -7], [-30, -5], [-26, -6], [-22, 0]]; repPolSK(g, P, 'Ggcde', { cur: .8 }); });
  C.out.an = { boca: R(18, 0), mecha: R(-9, -5) }; return C.out;
}
if (typeof ELENCO !== 'undefined') {
  ELENCO.ciaTarro = { nombre: 'Tarro de transporte', rol: 'de la Recolectora', pal: CIA_PAL_TARRO_SK, cell: REP_CELL_SK, foot: 32, suelo: 90, sombraW: 34, frame: ciaTarroGridSK };
  ELENCO.ciaUtil = { nombre: 'Utilería de la Compañía Gris', rol: '', pal: CIA_PAL_UTIL_SK, cell: REP_CELL_SK, foot: 40, suelo: 62, sombraW: 14, frame: ciaUtilGridSK };
  ELENCO.ciaCanon = { nombre: 'El cañón de campaña', rol: 'de la Compañía Gris', pal: CIA_PAL_UTIL_SK, cell: REP_CELL_SK, foot: 50, suelo: 56, sombraW: 50, frame: ciaCanonGridSK };
}
const ciaLuzOpSK = o => ({ luz: o.luz, borde: o.borde, sil: o.sil, fuego: o.fuego, alba: o.alba });
/* ciaUtilSK(put_, t, que, x, y, z, o): una pieza suelta en el mundo (y = alto en cm de su base). o.dir, o.k, o.rot, o.n, o.abierto, o.zs, luz como ciaSK */
function ciaUtilSK(put_, t, que, x, y, z, o = {}) { const f = { que }; if (o.n) f.n = o.n; if (o.abierto) f.abierto = 1;
  return ciaPintaSK(put_, 'ciaUtil', f, x, z, { ...ciaLuzOpSK(o), dir: o.dir, k: o.k, y, rot: o.rot, zs: o.zs, a: o.a, pos: false, sombra: o.sombra ?? y < 5 }, 12); }
/* ciaTarroSK(put_, t, x, z, o): un tarro, con lo que lleve dentro entre su pared de atrás y su cristal de delante.
   o.tapa ('puesta' | 'abierta') · o.etiqueta ('compania' | 'hvitmark' | 'media' | 'ninguna') · o.ruedas · o.giro · o.escoria 0…1 · o.inv · o.k · o.dir ·
   o.dentro: [id | { id, anim, sem, i, … }] hasta cuatro (ciaSK con anim 'aplastado' de serie: apretados contra el cristal) ·
   o.contenido(R, zDentro): para pintar otra cosa dentro (Brusca: K7) · o.y (alto de la base) · luz como ciaSK.
   → R = { boca: [x, alto, z] (el centro de la boca), tapa (el centro de la tapa puesta), base, enganche: [delante, detrás] (ruedas), dentro: [[x, alto, z] × 4] } */
function ciaTarroSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, cm = CIA_CM_SK * k, e = o.ruedas ? 9 : 0, dir = o.dir === -1 ? -1 : 1, y = o.y ?? 0, L = ciaLuzOpSK(o), zs = o.zs ?? z - .3;
  const f = { tapa: o.tapa || 'puesta', etiqueta: o.etiqueta || 'compania' }; if (o.ruedas) { f.ruedas = 1; f.giro = (o.giro | 0) % 4; } if (o.inv) f.inv = 1;
  const fb = { capa: 'fondo' }; if (o.ruedas) fb.ruedas = 1; if (o.escoria) fb.escoria = Math.round(repClampSK(o.escoria) * 8) / 8; if (o.inv) fb.inv = 1;
  ciaPintaSK(put_, 'ciaTarro', fb, x, z, { ...L, dir, k, y, zs: zs + 1.2, pos: false, sombra: o.sombra ?? true }, 60);
  const T = CIA_TARRO_SK, R = { boca: [x, y + (o.inv ? 0 : T.c + 5 + e) * cm, z], tapa: [x, y + (T.c + 8 + e) * cm, z - 1], base: [x, y + e * cm, z], enganche: [[x + dir * (T.a + 6) * cm, y + 6 * cm, z], [x - dir * (T.a + 6) * cm, y + 6 * cm, z]],
    dentro: [[x - 11 * cm, y + (e + 3) * cm, z + .6], [x + 11 * cm, y + (e + 3) * cm, z + .6], [x - 6 * cm, y + (e + 1) * cm, z + .2], [x + 7 * cm, y + (e + 1) * cm, z + .2]] };
  (o.dentro || []).slice(0, 4).forEach((d, j) => { const D = typeof d === 'string' ? { id: d } : d, P = R.dentro[j];
    ciaSK(put_, t, D.id || 'trasgo', P[0], z, { anim: 'aplastado', ...L, ...D, y: P[1], k, dir: D.dir ?? (j % 2 ? 1 : -1), zs: zs + .9 - j * .1, sombra: false, habla: false, t0: (D.t0 ?? 0) - j * .3 }); });
  if (o.contenido) o.contenido(R, zs + .5);
  ciaPintaSK(put_, 'ciaTarro', f, x, z, { ...L, dir, k, y, zs, pos: false, sombra: false }, 60); return R; }
/* ciaTarrosSK: la fila de tarros vacíos (la cornisa de llegada): o.n (6), o.paso (cm, 150), o.etiqueta, o.tapa, o.dz (cm de fondo entre uno y otro) → [R…] */
function ciaTarrosSK(put_, t, x, z, o = {}) { const n = o.n ?? 6, out = []; for (let j = 0; j < n; j++) out.push(ciaTarroSK(put_, t, x + j * (o.paso ?? 150), z + j * (o.dz ?? 0), { ...o, dentro: (o.dentros || [])[j] }));
  return out; }
/* ciaCaravanaSK: la caravana de tarros con ruedas enganchados en fila, detrás de la Recolectora (que tira desde R.enganche).
   o.n (6) · o.paso (cm, 160) · o.dir (hacia dónde va: 1 = a la derecha; los tarros quedan detrás, a la izquierda) · o.dist (cm rodados: giran las ruedas) ·
   o.escoria (0…1 o una lista por tarro) · o.dentros (una lista por tarro, como o.dentro) · o.etiquetas · o.tapa · luz como ciaSK.
   → { enganche: [x, alto, z] (el gancho del primero, delante), tarros: [R…] } */
function ciaCaravanaSK(put_, t, x, z, o = {}) { const n = o.n ?? 6, paso = o.paso ?? 160, dir = o.dir === -1 ? -1 : 1, k = o.k ?? 1, cm = CIA_CM_SK * k, giro = Math.floor((o.dist || 0) / (4 * cm * Math.PI / 4)) % 4, out = [];
  for (let j = 0; j < n; j++) { const X = x - dir * j * paso, esc = Array.isArray(o.escoria) ? o.escoria[j] : o.escoria;
    out.push(ciaTarroSK(put_, t, X, z + j * .01, { ...o, ruedas: 1, giro, escoria: esc, dentro: (o.dentros || [])[j], etiqueta: (o.etiquetas || [])[j] || o.etiqueta || 'compania' }));
    if (j > 0) { const A = out[j - 1].enganche[1], B = out[j].enganche[0]; put_(z + j * .01 + .5, () => { if (z - CAM.z < 15) return; const a = toPx(PJ(A[0], -A[1], z)), b = toPx(PJ(B[0], -B[1], z)), c = Math.max(1, Math.round(cm * PS(z) * U));
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(74,50,32)'; ctx.fillRect(Math.round(Math.min(a[0], b[0])), Math.round(a[1] - c), Math.round(Math.abs(b[0] - a[0])), 2 * c); ctx.restore(); T0(); }); } }
  return { enganche: out[0].enganche[0], tarros: out }; }
/* ciaDosTarrosSK: el ogro no cabe: va en dos (uno de pie y otro boca abajo encima, cinchados por la junta: medio ogro en cada uno).
   → { cabeza, junta } */
function ciaDosTarrosSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, cm = CIA_CM_SK * k, L = ciaLuzOpSK(o), zs = o.zs ?? z - .3, y = o.y ?? 0, junta = y + (CIA_TARRO_SK.c + 6) * cm;
  ciaPintaSK(put_, 'ciaTarro', { capa: 'fondo' }, x, z, { ...L, k, y, zs: zs + 1.2, pos: false }, 60);
  ciaPintaSK(put_, 'ciaTarro', { capa: 'fondo', inv: 1 }, x, z, { ...L, k, y: junta, zs: zs + 1.2, pos: false, sombra: false }, 60);
  const R = ciaSK(put_, t, 'ogro', x, z, { anim: 'dosTarros', ...L, ...o, k, y: y + 2 * cm, zs: zs + .6, sombra: false, capas: false });
  ciaPintaSK(put_, 'ciaTarro', { tapa: 'abierta', etiqueta: 'compania' }, x, z, { ...L, k, y, zs, pos: false, sombra: false }, 60);
  ciaPintaSK(put_, 'ciaTarro', { tapa: 'abierta', etiqueta: 'ninguna', inv: 1 }, x, z, { ...L, k, y: junta, zs, pos: false, sombra: false }, 60);
  put_(zs - .1, () => { if (z - CAM.z < 15) return; const a = toPx(PJ(x - 15 * cm, -(junta + 3 * cm), z)), b = toPx(PJ(x + 15 * cm, -(junta - 3 * cm), z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgb(118,78,50)'; ctx.fillRect(Math.round(a[0]), Math.round(a[1]), Math.round(b[0] - a[0]), Math.round(b[1] - a[1])); ctx.fillStyle = 'rgb(240,194,88)'; ctx.fillRect(Math.round((a[0] + b[0]) / 2 - 2), Math.round(a[1]), 4, Math.round(b[1] - a[1])); ctx.restore(); T0(); });
  return { cabeza: R && R.cabeza, junta: [x, junta, z] }; }
/* ciaCanonSK: el cañón en el mundo, con su fogonazo y su humo. o.lona, o.alza, o.dir, o.k, o.fuego (t del disparo: fogonazo 0,12 s, retroceso 0,3 s,
   humo que sube y se abre 3 s) · luz como ciaSK → { boca, mecha } */
function ciaCanonSK(put_, t, x, z, o = {}) { const k = o.k ?? 1, cm = CIA_CM_SK * k, dir = o.dir === -1 ? -1 : 1, df = o.fuego === undefined ? -1 : t - o.fuego, retro = df >= 0 && df < .3 ? Math.round(4 * (1 - df / .3)) : 0;
  const f = { lona: Math.round(repClampSK(o.lona ?? 0) * 4) / 4, alza: Math.round((o.alza || 0) * 10) / 10 }; if (retro) f.retro = retro;
  ciaPintaSK(put_, 'ciaCanon', f, x, z, { ...ciaLuzOpSK(o), dir, k, y: o.y, zs: o.zs, pos: false }, 26);
  const an = elencoCanvas('ciaCanon', f).grid.an, P = (p) => [x + dir * p[0] * cm, (o.y || 0) - p[1] * cm, z - 1], R = { boca: P(an.boca), mecha: P(an.mecha) };
  if (df >= 0 && df < 3.2) put_(z - 2, () => { if (z - CAM.z < 15) return; const s = PS(z) * U, [bx, by] = toPx(PJ(R.boca[0], -R.boca[1], z)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    for (let j = 0; j < 7; j++) { const u = df / 3.2, a = (1 - u) * (1 - u) * .5 * repClampSK(df / .1), rr = (5 + j * 1.6 + Math.sqrt(df) * 9) * cm * s; if (a <= .01) break;
      ctx.globalAlpha = a; ctx.fillStyle = j % 2 ? 'rgb(120,110,104)' : 'rgb(150,140,132)'; ctx.beginPath(); ctx.arc(bx + dir * (j * 5 + Math.sqrt(df) * 16) * cm * s, by - (df * 9 + j * 2) * cm * s, rr, 0, 7); ctx.fill(); }
    if (df < .12) { ctx.globalAlpha = 1 - df / .12; ctx.fillStyle = 'rgb(255,250,210)'; ctx.beginPath(); ctx.arc(bx + dir * 6 * cm * s, by, 8 * cm * s, 0, 7); ctx.fill(); ctx.fillStyle = 'rgb(255,170,60)'; ctx.beginPath(); ctx.arc(bx + dir * 13 * cm * s, by, 5 * cm * s, 0, 7); ctx.fill(); }
    ctx.restore(); T0(); });
  return R; }

/* =====================================================================
   LOS PAPELES (insertos, en pantalla): el cuaderno de Brann, las copias, el recibo y las etiquetas de la Recolectora
   ciaInsertoSK(t, que, o): pinta el papel en pantalla (con la letra a tamaño de lectura a 720p) ·
     que: 'pagina' («SKI · Tres pagas y una disculpa», debe y haber) | 'copias' (las tres copias del contrato; o.cual 1…3 la de delante: la 3 es la de
     IMPUESTOS) | 'disculpa' (la página de más atrás) | 'recibo' (o.firma 0…1: la firma de SKI va saliendo; o.consta: Brann pone «Consta.») |
     'anotacion' (la última: o.escribe 0…1, la frase va saliendo con el lápiz) | 'etiqueta' («Compañía Gris · 40 uds. · Agítese antes de usar», sobre el
     cristal) | 'hvitmark' (la etiqueta del tarro de vuelta) ·
     o.u 0…1 (entra: sube desde abajo y se asienta) · o.x, o.y (centro, 0…1 de la pantalla) · o.esc (1: el tamaño de serie) · o.rot · o.fondo (false: sin el
     fondo oscuro de fragua; en las etiquetas, sin el cristal) · o.luz 0…1 (de serie 1: el resplandor rojo del fuego por debajo) · o.a
   ciaInsertoMundoSK(put_, t, que, x, y, z, o): el mismo papel, pequeño, en el mundo (o.ancho en cm, de serie 40; o.rot).
   El papel (todo lo que no cambia) se hornea una vez por tamaño; lo que se va escribiendo se pinta encima cada cuadro (letra Caveat).
   ===================================================================== */
const CIA_PAPEL_SK = new Map();
const CIA_LETRA_SK = '"Caveat", "Segoe Print", "Comic Sans MS", cursive';
const CIA_TINTA_SK = 'rgb(44,30,26)', CIA_TINTA_REC_SK = 'rgb(76,40,112)', CIA_TINTA_SKI_SK = 'rgb(28,36,96)';
/* medidas de cada papel en unidades u (el alto de la página son 100) */
const CIA_PAPEL_MED_SK = { pagina: [150, 100], copias: [170, 116], disculpa: [150, 100], anotacion: [150, 100], recibo: [118, 76], etiqueta: [120, 62], hvitmark: [120, 62] };
function ciaTxtSK(g, s, x, y, tam, col, peso = 700, al = 'left') { g.font = `${peso} ${tam}px ${CIA_LETRA_SK}`; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); }
/* el papel de cuaderno: crema, renglones, márgenes rojos dobles, el canto cosido a la izquierda, manchas; viejo: amarillento */
function ciaHojaSK(g, w, h, u, viejo, sem = 0) {
  g.fillStyle = viejo ? 'rgb(226,206,160)' : 'rgb(244,234,208)'; g.fillRect(0, 0, w, h);
  for (let k = 0; k < 900; k++) { g.fillStyle = hsh(k, 11 + sem) < .5 ? (viejo ? 'rgba(170,140,90,.18)' : 'rgba(200,180,140,.15)') : 'rgba(255,255,240,.25)'; g.fillRect(hsh(k, 12 + sem) * w, hsh(k, 13 + sem) * h, u * (.4 + hsh(k, 14) * 1.4), u * .3); }
  if (viejo) for (let k = 0; k < 5; k++) { const cx = hsh(k, 21 + sem) * w, cy = hsh(k, 22 + sem) * h, r = (6 + hsh(k, 23) * 12) * u; const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, 'rgba(150,110,60,.0)'); gr.addColorStop(.8, 'rgba(150,110,60,.16)'); gr.addColorStop(1, 'rgba(150,110,60,0)'); g.fillStyle = gr; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
  g.fillStyle = 'rgba(110,140,170,.35)'; for (let y = 22 * u; y < h - 4 * u; y += 8 * u) g.fillRect(4 * u, Math.round(y), w - 6 * u, Math.max(1, u * .25));
  g.fillStyle = 'rgba(176,52,48,.55)'; for (const x of [13, 14.2]) g.fillRect(Math.round(x * u), 0, Math.max(1, u * .25), h);
  g.fillStyle = 'rgba(90,60,40,.5)'; g.fillRect(0, 0, 2.4 * u, h); g.fillStyle = 'rgba(60,36,24,.6)'; for (let y = 3 * u; y < h; y += 7 * u) g.fillRect(.6 * u, y, 1.2 * u, 1.2 * u);
}
/* las columnas de debe y haber, impresas (letra de imprenta de la serie) */
function ciaColumnasSK(g, w, h, u, x1, x2) { g.fillStyle = 'rgba(176,52,48,.55)'; for (const x of [x1, x1 + 1.2, x2, x2 + 1.2]) g.fillRect(Math.round(x * u), 18 * u, Math.max(1, u * .25), h - 22 * u);
  const p = Math.max(1, Math.round(u * .42)); pxText(g, 'CONCEPTO', 17 * u, 17.5 * u - 11 * p, p, 'rgb(120,70,60)'); pxText(g, 'DEBE', (x1 + 2.5) * u, 17.5 * u - 11 * p, p, 'rgb(120,70,60)'); pxText(g, 'HABER', (x2 + 2.5) * u, 17.5 * u - 11 * p, p, 'rgb(120,70,60)'); }
/* una firma (garabato a pluma) que va saliendo de izquierda a derecha: f 0…1 */
function ciaFirmaSK(g, x, y, ancho, alto, f, col, sem = 1) { if (f <= 0) return; const N = 90, n = Math.floor(N * f); g.strokeStyle = col; g.lineWidth = Math.max(1.5, alto * .09); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  for (let k = 0; k <= n; k++) { const q = k / N, X = x + q * ancho, Y = y + Math.sin(q * 24 + sem) * alto * .32 * (q < .75 ? 1 : .4) + Math.sin(q * 6 + sem * 2) * alto * .15 - (q > .85 ? (q - .85) * alto * 3 : 0); if (k) g.lineTo(X, Y); else g.moveTo(X, Y); }
  g.stroke(); if (f >= 1) { g.beginPath(); g.moveTo(x + ancho * .05, y + alto * .55); g.quadraticCurveTo(x + ancho * .5, y + alto * .8, x + ancho * 1.02, y + alto * .4); g.stroke(); } }
/* los papeles: fijo (se hornea) y vivo (cada cuadro). u = px por unidad */
const CIA_PAPELES_SK = {
  pagina: { fijo(g, w, h, u, o) { ciaHojaSK(g, w, h, u, false, 0); ciaColumnasSK(g, w, h, u, 98, 122);
      ciaTxtSK(g, 'SKI · Tres pagas y una disculpa', 17 * u, 10 * u, 8.6 * u, CIA_TINTA_SK);
      const F = [['Paga de otoño', '12', ''], ['Paga de invierno', '12', ''], ['Paga de la loma', '12', ''], ['Intereses (seis mundos)', '4,30', ''], ['Una disculpa', '—', '(sin partida)']];
      F.forEach(([c, d, n], j) => { const y = 28.5 * u + j * 8 * u; ciaTxtSK(g, c, 17 * u, y, 6.4 * u, CIA_TINTA_SK, 600); ciaTxtSK(g, d, 119 * u, y, 6.4 * u, CIA_TINTA_SK, 600, 'right'); if (n) ciaTxtSK(g, n, 60 * u, y, 5 * u, 'rgb(120,80,70)', 600); });
      g.fillStyle = CIA_TINTA_SK; g.fillRect(100 * u, 69 * u, 20 * u, .5 * u); g.fillRect(100 * u, 70.4 * u, 20 * u, .5 * u);
      ciaTxtSK(g, 'Total', 17 * u, 76.5 * u, 6.6 * u, CIA_TINTA_SK); ciaTxtSK(g, '40,30', 119 * u, 76.5 * u, 6.6 * u, CIA_TINTA_SK, 700, 'right');
      if (o.consta !== false) { ciaTxtSK(g, 'Consta.', 100 * u, 92 * u, 8.5 * u, CIA_TINTA_SK); g.fillRect(99 * u, 93.6 * u, 26 * u, .6 * u); } } },
  disculpa: { fijo(g, w, h, u) { ciaHojaSK(g, w, h, u, true, 7); ciaColumnasSK(g, w, h, u, 98, 122); ciaTxtSK(g, 'Hvítmark · la loma', 17 * u, 10 * u, 7 * u, 'rgb(96,70,56)');
      for (let j = 0; j < 3; j++) { const y = 26 * u + j * 8 * u; g.strokeStyle = 'rgba(90,64,50,.55)'; g.lineWidth = u * .5; g.beginPath(); for (let x = 17; x < 70 + hsh(j, 4) * 20; x += 2) g.lineTo(x * u, y + Math.sin(x * .9 + j) * u); g.stroke(); g.fillStyle = 'rgba(90,64,50,.6)'; g.fillRect(16 * u, y - 1.4 * u, (60 + hsh(j, 4) * 24) * u, .45 * u); }
      ciaTxtSK(g, 'Una disculpa.', 17 * u, 58.5 * u, 8 * u, CIA_TINTA_SK); ciaTxtSK(g, 'Pendiente desde Hvítmark.', 17 * u, 68 * u, 8 * u, CIA_TINTA_SK); ciaTxtSK(g, '—', 119 * u, 58.5 * u, 7 * u, CIA_TINTA_SK, 600, 'right'); } },
  recibo: { fijo(g, w, h, u) { g.fillStyle = 'rgb(240,232,210)'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 2 * u) { g.clearRect(x, 0, u, u * .8 * hsh(x, 3)); }
      g.fillStyle = 'rgba(176,52,48,.5)'; g.fillRect(6 * u, 6 * u, w - 12 * u, .3 * u); g.fillRect(6 * u, h - 6 * u, w - 12 * u, .3 * u);
      const p = Math.max(1, Math.round(u * .8)); pxText(g, 'RECIBO', w / 2 - 17.5 * p, 9 * u, p, 'rgb(120,70,60)');
      ciaTxtSK(g, 'Recibí de Brann Hollvard', 10 * u, 31 * u, 6.6 * u, CIA_TINTA_SK, 600); ciaTxtSK(g, 'una disculpa.', 10 * u, 40 * u, 6.6 * u, CIA_TINTA_SK, 600);
      ciaTxtSK(g, 'Importe: una.', 10 * u, 50 * u, 5.6 * u, 'rgb(110,80,70)', 600); ciaTxtSK(g, 'Firma:', 10 * u, 64 * u, 5.6 * u, 'rgb(110,80,70)', 600); g.fillStyle = 'rgb(120,100,90)'; g.fillRect(28 * u, 65 * u, 52 * u, .35 * u); },
    vivo(g, w, h, u, o) { ciaFirmaSK(g, 31 * u, 58 * u, 44 * u, 10 * u, repClampSK(o.firma ?? 1), CIA_TINTA_SKI_SK, 3);
      if (o.consta) { g.save(); g.translate(96 * u, 62 * u); g.rotate(-.12); ciaTxtSK(g, 'Consta.', 0, 0, 8 * u, CIA_TINTA_SK, 700, 'center'); g.restore(); } } },
  anotacion: { fijo(g, w, h, u) { ciaHojaSK(g, w, h, u, false, 0); ciaColumnasSK(g, w, h, u, 98, 122); ciaTxtSK(g, 'SKI · Tres pagas y una disculpa', 17 * u, 10 * u, 8.6 * u, CIA_TINTA_SK);
      const F = [['Tres pagas, con intereses', '40,30', 'pagado'], ['Una disculpa', '1', 'pagada (con recibo)']];
      F.forEach(([c, d, n], j) => { const y = 28.5 * u + j * 8 * u; ciaTxtSK(g, c, 17 * u, y, 6.4 * u, CIA_TINTA_SK, 600); const wc = g.measureText(c).width; ciaTxtSK(g, d, 143 * u, y, 6.4 * u, CIA_TINTA_SK, 600, 'right'); ciaTxtSK(g, n, 17 * u + wc + 3 * u, y, 5 * u, 'rgb(60,110,60)', 600); }); },
    vivo(g, w, h, u, o) { const S = 'SKI. Plaza de vuelta: sin usar.', S2 = 'Se le guarda.', e = repClampSK(o.escribe ?? 1), n = Math.round(e * (S.length + S2.length)), a = S.slice(0, Math.min(S.length, n)), b = n > S.length ? S2.slice(0, n - S.length) : '';
      ciaTxtSK(g, a, 17 * u, 60.5 * u, 7.4 * u, CIA_TINTA_SK); ciaTxtSK(g, b, 17 * u, 70 * u, 7.4 * u, CIA_TINTA_SK);
      if (e < 1) { g.font = `700 ${7.4 * u}px ${CIA_LETRA_SK}`; const x = 17 * u + g.measureText(b ? b : a).width, y = b ? 70 * u : 60.5 * u; g.save(); g.translate(x, y - .5 * u); g.rotate(-.7);
        g.fillStyle = 'rgb(200,150,60)'; g.fillRect(0, -u, 28 * u, 2 * u); g.fillStyle = 'rgb(230,140,150)'; g.fillRect(26 * u, -u, 4 * u, 2 * u); g.fillStyle = 'rgb(60,50,50)'; g.fillRect(-2 * u, -.5 * u, 2 * u, u); g.restore(); } } },
  copias: { fijo(g, w, h, u, o) { g.clearRect(0, 0, w, h); const cual = o.cual || 3, orden = [1, 2, 3].filter(c => c !== cual).concat([cual]);
      for (const c of orden) { const front = c === cual, dx = (c - 2) * 40 * u, rot = (c - 2) * .05, sw = 66 * u, sh = 92 * u; g.save(); g.translate(w / 2 + dx, h / 2 + (front ? 0 : 3 * u)); g.rotate(rot);
        g.fillStyle = 'rgba(10,6,4,.35)'; g.fillRect(-sw / 2 + 1.2 * u, -sh / 2 + 1.6 * u, sw, sh); g.fillStyle = front ? 'rgb(246,238,214)' : 'rgb(226,216,190)'; g.fillRect(-sw / 2, -sh / 2, sw, sh);
        g.translate(-sw / 2, -sh / 2); const p = Math.max(1, Math.round(u * .5)); pxText(g, 'CONTRATO', 6 * u, 5 * u, p, 'rgb(120,70,60)');
        const L = ['Custodiar la rueda', 'de la compuerta', 'hasta el alba.', 'Que nadie la toque.']; L.forEach((s, j) => ciaTxtSK(g, s, 6 * u, 22 * u + j * 8 * u, 6 * u, CIA_TINTA_SK, 600));
        ciaTxtSK(g, 'Firma:', 6 * u, 66 * u, 4.6 * u, 'rgb(110,80,70)', 600); ciaFirmaSK(g, 20 * u, 63 * u, 18 * u, 6 * u, 1, CIA_TINTA_SKI_SK, 3); ciaFirmaSK(g, 42 * u, 64 * u, 18 * u, 6 * u, 1, CIA_TINTA_SK, 7);
        if (c === 3) { g.save(); g.translate(33 * u, 81 * u); g.rotate(-.18); g.strokeStyle = 'rgba(190,40,40,.85)'; g.lineWidth = u * .9; g.strokeRect(-26 * u, -6 * u, 52 * u, 12 * u); const q = Math.max(1, Math.round(u * .62)); pxText(g, 'IMPUESTOS', -26.5 * q, -5.5 * q, q, 'rgba(190,40,40,.9)'); g.restore(); }
        else { const q = Math.max(1, Math.round(u * .5)); pxText(g, 'COPIA ' + c, 6 * u, 79 * u, q, 'rgb(120,90,80)'); }
        g.restore(); } } },
  etiqueta: { cristal: true, fijo(g, w, h, u) { ciaEtiquetaSK(g, w, h, u); ciaTxtSK(g, 'Compañía Gris ·', w / 2, 21 * u, 10.5 * u, CIA_TINTA_REC_SK, 700, 'center'); ciaTxtSK(g, '40 uds. ·', w / 2, 35 * u, 9 * u, CIA_TINTA_REC_SK, 700, 'center');
      ciaTxtSK(g, 'Agítese antes de usar', w / 2, 49 * u, 8.6 * u, CIA_TINTA_REC_SK, 600, 'center'); } },
  hvitmark: { cristal: true, fijo(g, w, h, u) { ciaEtiquetaSK(g, w, h, u); ciaTxtSK(g, 'Hvítmark', w / 2 + 8 * u, 38 * u, 16 * u, CIA_TINTA_REC_SK, 700, 'center');
      g.fillStyle = 'rgb(110,110,130)'; g.beginPath(); g.moveTo(10 * u, 46 * u); g.lineTo(20 * u, 26 * u); g.lineTo(30 * u, 46 * u); g.fill(); g.fillStyle = 'rgb(250,250,252)'; g.beginPath(); g.moveTo(16.2 * u, 33.6 * u); g.lineTo(20 * u, 26 * u); g.lineTo(23.8 * u, 33.6 * u); g.fill();
      ciaTxtSK(g, '(ida y vuelta)', w / 2 + 8 * u, 50 * u, 5.4 * u, CIA_TINTA_REC_SK, 600, 'center'); } } };
/* la etiqueta de la Recolectora: papel de estraza claro, borde rasgado a tijera, un poco de cola */
function ciaEtiquetaSK(g, w, h, u) { g.clearRect(0, 0, w, h); g.fillStyle = 'rgb(236,226,196)'; g.beginPath(); g.moveTo(2 * u, 3 * u);
  for (let x = 2; x <= 118; x += 3) g.lineTo(x * u, (2 + hsh(x, 1) * 1.6) * u); for (let y = 3; y <= 59; y += 3) g.lineTo((118 - hsh(y, 2) * 1.4) * u, y * u); for (let x = 118; x >= 2; x -= 3) g.lineTo(x * u, (60 - hsh(x, 3) * 1.6) * u); g.closePath(); g.fill();
  for (let k = 0; k < 300; k++) { g.fillStyle = hsh(k, 5) < .5 ? 'rgba(190,170,130,.25)' : 'rgba(255,255,240,.3)'; g.fillRect(hsh(k, 6) * w, hsh(k, 7) * h, u * (.5 + hsh(k, 8)), u * .3); }
  g.strokeStyle = 'rgba(150,120,90,.5)'; g.lineWidth = u * .4; g.strokeRect(6 * u, 6 * u, w - 12 * u, h - 12 * u); }
function ciaPapelLzSK(que, o, ancho) { const M = CIA_PAPEL_MED_SK[que] || CIA_PAPEL_MED_SK.pagina, u = ancho / M[0], w = Math.ceil(ancho), h = Math.ceil(M[1] * u), key = que + '|' + w + '|' + (o.cual || 0) + '|' + (o.consta === false ? 0 : 1);
  let c = CIA_PAPEL_SK.get(key); if (c) return c; c = mk(w, h); const g = c.getContext('2d'); CIA_PAPELES_SK[que].fijo(g, w, h, u, o); c.u = u; CIA_PAPEL_SK.set(key, c); return c; }
function ciaInsertoSK(t, que, o = {}) { const P = CIA_PAPELES_SK[que]; if (!P) return; const M = CIA_PAPEL_MED_SK[que], esc = o.esc ?? 1, ancho = Math.round(H * (que === 'recibo' ? .82 : que === 'etiqueta' || que === 'hvitmark' ? .86 : que === 'copias' ? 1.09 : .96) * esc), c = ciaPapelLzSK(que, o, ancho), u = c.u;
  const e = sm(repClampSK(o.u ?? 1)), cx = W * (o.x ?? .5), cy = H * (o.y ?? .5) + (1 - e) * H * .7, a = o.a ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (o.fondo !== false) { if (P.cristal) { const gr = ctx.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgb(40,58,64)'); gr.addColorStop(.3, 'rgb(84,116,124)'); gr.addColorStop(.38, 'rgb(170,206,212)'); gr.addColorStop(.46, 'rgb(90,124,132)'); gr.addColorStop(1, 'rgb(34,48,54)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); }
    else { ctx.fillStyle = 'rgb(22,10,8)'; ctx.fillRect(0, 0, W, H); } const L = o.luz ?? 1; if (L > 0) { const gr = ctx.createLinearGradient(0, H, 0, H * .3); gr.addColorStop(0, `rgba(255,90,30,${.45 * L})`); gr.addColorStop(1, 'rgba(255,90,30,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); } }
  ctx.globalAlpha = a; ctx.translate(Math.round(cx), Math.round(cy)); if (o.rot) ctx.rotate(o.rot); ctx.translate(-Math.round(c.width / 2), -Math.round(c.height / 2));
  if (!P.cristal && que !== 'copias') { ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(u * 1.4, u * 2, c.width, c.height); }
  ctx.drawImage(c, 0, 0); if (P.vivo) P.vivo(ctx, c.width, c.height, u, o);
  /* el resplandor de la fragua por debajo, solo sobre el papel (los opacos; las copias y las etiquetas no) */
  if ((o.luz ?? 1) > 0 && o.fondo !== false && !P.cristal && que !== 'copias') { const gr = ctx.createLinearGradient(0, c.height, 0, 0); gr.addColorStop(0, `rgba(255,120,50,${.22 * (o.luz ?? 1)})`); gr.addColorStop(1, 'rgba(255,120,50,0)'); ctx.fillStyle = gr; ctx.fillRect(0, u * 1.2, c.width, c.height - u * 1.2); }
  ctx.restore(); T0(); }
function ciaInsertoMundoSK(put_, t, que, x, y, z, o = {}) { put_(o.zs ?? z, () => { if (z - CAM.z < 15 || !CIA_PAPELES_SK[que]) return; const s = PS(z) * U, wpx = (o.ancho ?? 40) * s, c = ciaPapelLzSK(que, o, 240), p = toPx(PJ(x, -y, z)), k = wpx / c.width;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = o.a ?? 1; ctx.translate(Math.round(p[0]), Math.round(p[1])); if (o.rot) ctx.rotate(o.rot); ctx.drawImage(c, -c.width * k / 2, -c.height * k / 2, c.width * k, c.height * k);
  if (CIA_PAPELES_SK[que].vivo) { ctx.scale(k, k); ctx.translate(-c.width / 2, -c.height / 2); CIA_PAPELES_SK[que].vivo(ctx, c.width, c.height, c.u, o); } ctx.restore(); T0(); }); }

/* =====================================================================
   LA CARGA (solo en el capítulo 7): todos los cuadros de la Compañía, para que ninguno dé un tirón la primera vez; los papeles se hornean al primer uso
   ===================================================================== */
const CIA_CARGA_RELLENO_SK = ['reposo', 'andar', 'celebra', 'persigue', 'remanga', 'fila', 'tarro', 'aplastado'];   /* lo demás del relleno se hornea al primer uso (~20 ms el cuadro) */
LOAD_SK.push(['Formando a la Compañía Gris…', () => { if (typeof SKRUE === 'undefined' || typeof elencoCanvas !== 'function') return;
  for (const id of ['ciaBrann', 'ciaPim', 'ciaOgro', 'ciaT1', 'ciaT2', 'ciaT3', 'ciaR0', 'ciaR1', 'ciaR2', 'ciaR3', 'ciaR4', 'ciaR5']) for (const anim of Object.keys(REP_ANIM_SK[id])) {
    if (/^ciaR/.test(id) && !CIA_CARGA_RELLENO_SK.includes(anim)) continue;
    for (let i = 0; i < REP_ANIM_SK[id][anim].length; i++) { const V = id === 'ciaBrann' && anim !== 'sinCasco' && anim !== 'disculpa' ? [{ casco: 1 }] : id === 'ciaOgro' && ['reposo', 'andar', 'ciegas', 'aprieta', 'zumban'].includes(anim) ? [{}, { olla: 1 }] : [{}];   /* Brann sin casco (después del gag) se hornea al primer uso */
      for (const v of V) ciaLienzoSK(id, { anim, i, ...v }, '1|0'); } } }]);

/* =====================================================================
   LOS ANCLAJES QUE COMPARTEN CON SKI (en cm desde los pies de cada uno, mirando a la derecha: x hacia delante, alto hacia arriba; con dir = -1, x cambia de
   signo; con o.k, todo escala). R.an los da ya en el mundo. Medidos de los cuadros (2,6 cm por píxel); ver el informe de K5.
   ===================================================================== */
const CIA_ANCLAS_DOC_SK = {
  'brann·da·1 (bolsa)': 'la bolsa que pone en la mano de SKI: R.an.bolsa', 'brann·cuelga (borde, munecaN)': 'la mano del borde y la muñeca que agarra SKI',
  'pim·abraza (abrazo)': 'la pierna de SKI va aquí', 'pim·agarra (agarre)': 'la mano derecha de SKI va aquí', 'pim·toca (dedo)': 'la punta del dedo de Pim',
  'ogro·levanta/alzado (alzado)': 'la cintura de SKI', 'ogro·aprieta (abrazo)': 'el pecho de SKI (Ganga cruzada entre los dos)' };
