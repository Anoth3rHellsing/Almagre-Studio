/* =====================================================================
   CARTÓN · LOS VIAJEROS: SKI de papel y sus posturas, el brazo en blanco, la careta y su goma, Brusca, la pelusa y Pliego.
   ---------------------------------------------------------------------
   viaSki(t, D, 'postura', { en, giro, …ruta(t, puntos), t0, i, u, vista, tinta, runas, expr, + lo de D.persona }) → { q, m, punto('manoI' | 'manoD' | 'cabeza' | 'pecho' | [dx, dy]) }
     t0: cuándo empieza (las de una vez: sin t0 se quedan en el último cuadro) · u 0…1: a mano · i: un cuadro · tinta: { brD, brI, piD, piI, tro, cab } o false (toda); de serie, tintaSK(t)
     Con …ruta(t, …) y 'anda' o 'corre' elige sola la vista (de frente si viene, de espaldas si se va, tres cuartos de lado) y los pies van con la distancia; parado, se queda quieto.
   viaPieza(t, 'postura', o) → solo la pieza, para D.cuelga, D.resbala, D.plegado, D.persona.

   DERECHA E IZQUIERDA. Su mano IZQUIERDA es la del guante (de carne, nunca pierde tinta); la DERECHA es la de tinta.
     tres cuartos y mirando a la derecha (giro −90, como está dibujado): la derecha, a la izquierda de la pantalla y más cerca; la izquierda, a la derecha y por detrás.
     giro 90 lo ESPEJA: la mano del guante parece la otra. Donde importe qué mano es, que mire a la derecha o de frente.
     de frente: la derecha, a la izquierda de la pantalla. De espaldas: la derecha, a la derecha. (De frente y de espaldas viaSki no espeja nunca.)

   CATÁLOGO: postura (vistas; una = se hace una vez) · dónde quedan las manos, en cm desde los pies, mirando a la derecha: I guante, D tinta (→ camino, … margen; para poner algo en la mano, siempre punto('manoI'): banco manos lo comprueba) · marcas de dialogos.py
     quieto (3/4, frente, espalda, lado)  I 25,56 · D −14,51          en cualquier sitio
     anda (3/4, frente, espalda, lado)                                 SKRET.nada · SKTEC.andan · SKBCO.nada
     corre (3/4, frente) brazos abiertos  I 61,103 · D −46,95          SKBCO.corre (de frente es la buena: blanca y enorme)
     rie · alarma (I 43,72 · D −32,64) · mira (a los dos lados) · miraArriba (la nube, la pared: SKPAL.nube, SKTEC.sube)
     silba (los ojos cerrados)                                         SKCAE.silba
     espera (mira alrededor; 18 cuadros)                               SKPA7.espera · SKRET.mira
     nosabe (cambia de pie, se rasca la capucha, I 33,126)             SKRET.nosabe · SKPA7.nosequehacer
     abreBoca (una) va a hablar y la cierra                            SKPA7.abreboca · SKPA1.promete
     tapa (una) · tapado · destapa (una) el brazo con la capa          SKRET.enblanco · SKRET.destapa
     miraBrazo (una) se mira el DERECHO, D 30,82                       SKTEC.hilo · SKTEC.bajando
     miraMano (una) se mira la IZQUIERDA, I 38,82                      SKPAL.mano
     tocaBrazo se toca el derecho con la izquierda, I −1,69            SKRET.trazo · SKMAR.cerco
     sacude el brazo derecho, D 29…43,51…92                            SKCAS.sacude
     palpa se busca por la ropa, I −17,72 → 35,59 → 9,69               SKCAE.palpa
     estira (una) da la IZQUIERDA, I 59,87                             SKPAL.mano · SKPAL.cuesta
     senala (una) con la izquierda, I 51,90                            SKPA7.pueblo
     firma (una) con la DERECHA y una pluma blanca, D 18…47,61…82; la hoja, en la izquierda: I 46,66 fija mientras firma (cuadros 1 a 12)   SKPAL.firma
     tira (bucle) y tiraContento, hacia atrás con todo el cuerpo: I va y viene de 39,77 a 8,72; lo que tira va en punto('manoI')   SKMAR.tira · SKCAS.tira1, tira2 · SKTEC.esquina
     agarra (una; 3/4 y espalda) el borde del suelo, I 45,12 · D 32,9  SKTEC.agarra · alza (una) lo sube: en 3/4, hasta la cintura (I 39,61); de espaldas, hasta por encima de la cabeza (I −22,171)
     cuelga (3/4, espalda) de las manos: I 20,165 · D −14,163          SKTEC.sube (con D.cuelga, agarre 164)
     resbala (brazos arriba, la capa volando)                          SKTEC.resbalan · SKMAR.pasa (con D.resbala)
     sienta (una) → sentado (I 40,25 · D −27,17) · sentadoAbajo · junto (manos en las rodillas) · pensativo (la barbilla en la izquierda) · sentadoMiraBrazo · dedos (mueve los de la derecha, D 12,40)     SKPA1.sienta, novolver, piensa · SKPA7.miradodos
     lee (sentado, una hoja en la izquierda, I 53,43)                  SKPA1.lee
     dobla (de rodillas; alisa con la IZQUIERDA, I 36…56,22…33) · rodillas · rodillasMira    SKPA7.dobla, busca · abre (una) levanta un pliegue, I 45 → 60,35…48     SKPA1.abre
     yema (una) la yema del índice izquierdo por el doblez: I 34,9 → 60,9 con los ojos cerrados    SKPA7.yema
     plano (frente, brazos abiertos) lo usa viaHoja · techo (frente, 3/4) lo usa D.viaTecho

   LO QUE SOLO PASA EN PAPEL
     viaHoja(t, D, { en })          cae como una hoja, se queda plano y se levanta como una puerta (SKRET.hoja … alza)
     viaCanto(t, D, { en })         gira hasta quedarse en una línea y vuelve (SKRET.gira … vuelve)
     D.viaTecho({ en, modo })       de techo, con Brusca (SKTEC.techo; modo 'lado' para SKTEC.lado y andan)
     D.viaTendido({ en })           de la cuerda, con dos pinzas y la capa cada vez más mordida (SKSOL)
     D.viaMuneco({ … })             SKI de frente ARTICULADO: cada brazo y cada pierna son tiras con sus bisagras
     D.viaBlanco({ en, cerca })     el muñeco haciendo SKBCO entero, de la pierna que se dobla a los dedos. viaCamBco('medio' | 'cerca' | 'brazo' | 'mano' | 'dedos' | 'planta', en) da el encuadre
     viaBrazo({ tinta, cell })      el brazo solo, estirado, colgando del hombro
   LA CARETA: D.viaGoma(R, { vista, u, hacia }) · viaGomaU(t) · viaRunas(t, a, z) para la opción runas
   LOS DEMÁS: D.viaBrusca({ pos, … }) · D.viaPelusa({ … }) · D.viaPliego({ … }) · viaContrato(mojado): cada uno, documentado en lo suyo.
   Muestras: ski, brusca, pliego, viabrazo. Bancos: hoja, techo, techo_lado, dobla, brazo (y brazo_medio, _brazo, _mano, _dedos, _planta), pliego, pliego_gira, goma, tendido, pasea, otros (runas, pelusa, Brusca cuelga), manos (el catálogo con una marca en el guante), bocas (Brusca con una marca en los dientes).
   ===================================================================== */
/* ---------- 1 · LAS POSTURAS NUEVAS DE SKI (se suman a SKI.ANIM con nombre via…; las piezas son las de siempre). Ninguna lleva la espada en la mano ---------- */
{ const r = Math.round, sin = Math.sin, N = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n)), ev = (i, ...v) => v[i % v.length], AN = SKI.ANIM, TI = SKI.ANIM_T, AV = SKI.AVANCE;
  const P = (q = {}) => ({ manosLibres: true, brazoDelante: true, capa: 0, ...q, k9: { ...(q.k9 || {}) }, k12: { ...(q.k12 || {}) } }), c_ = (a, b, c, d) => ({ el: [a, b], ha: [c, d], tip: null }), C0 = c_(-1, 7, 0, 13), L0 = c_(1, 7, 2, 13);
  const pC = (x, y, pie = 'plano', dy = 0) => [sk9Rod([20, 37 + dy], [x, y]), [x, y], pie], pL = (x, y, pie = 'plano', dy = 0) => [sk9Rod([25, 36 + dy], [x, y]), [x, y], pie];
  const QU = (q = {}) => P({ hx: 1, hy: 1, bC: C0, bL: L0, ojos: 'neutro', ...q });
  /* sentado en el suelo, las piernas estiradas hacia donde mira */
  const SU = (q = {}) => P({ dy: 14, hx: 1, hy: 2, cerca: [[31, 50], [39, 57], 'plano'], lejos: [[34, 49], [42, 56], 'plano'], bC: c_(-4, 6, -5, 12), bL: c_(5, 7, 8, 11), ojos: 'neutro', ...q, k9: { rodLibre: 1, capaA: 24, delI: 1, ...(q.k9 || {}) } });
  /* sentado con las rodillas arriba */
  const RO = (q = {}) => SU({ cerca: [[31, 43], [34, 57], 'plano'], lejos: [[34, 42], [38, 56], 'plano'], ...q });
  /* de rodillas, echado hacia delante */
  const DR = (q = {}) => P({ dy: 12, hx: 4, hy: 4, ojos: 'abajo', cerca: [[27, 57], [15, 57], 'atras'], lejos: [[33, 47], [33, 57], 'plano'], bC: c_(3, 8, 8, 12), bL: c_(6, 7, 9, 14), ...q, k9: { rodLibre: 1, delI: 1, skew: 7, capaA: 14, ...(q.k9 || {}) }, k12: { claro: 1, ...(q.k12 || {}) } });
  const pon = (v, n, L, s, av) => { AN[v][n] = L; TI[v][n] = s; if (av) (AV[v] || (AV[v] = {}))[n] = av; }, p4 = (n, L, s, av) => pon('tres4', n, L, s, av), libra = f => ({ ...f, bC: { ...f.bC, tip: null } });
  /* de pie */
  p4('viaQuieto', N(4, i => QU({ hy: i > 1 ? 0 : 1, ojos: i === 3 ? 'parpadeo' : 'neutro' })), .9);
  p4('viaAnda', AN.tres4.andar.map((f, i) => P({ ...libra(f), hx: 1, hy: 1 + (i % 4 === 1 ? 1 : 0), capa: i / 8, vuelo: .2, ojos: i === 5 ? 'parpadeo' : 'neutro' })), .13, 3.25);
  p4('viaCorre', AN.tres4.correr.map((f, i, L) => { const s = sin(i / L.length * TAU * 2); return P({ ...libra(f), hx: 2, hy: -1, hombros: -1, capa: i / L.length, vuelo: 1, ojos: 'risa', bC: c_(-7, 1, -14, -3 + r(s * 2)), bL: c_(7, 0, 14, -4 - r(s * 2)), k9: { skew: 3, boca: 2, capaA: 74 + r(s * 6), delI: 1 } }); }), .075, 6.5);
  p4('viaRie', N(4, i => QU({ hx: 1 + (i & 1), hy: i & 1 ? -1 : 0, hombros: i & 1 ? -1 : 0, ojos: 'risa', bC: c_(-4, 6, -4, 12), bL: c_(5, 6, 5, 11), k9: { boca: i & 1 ? 2 : 1, skew: i & 1 ? 1 : 0 } })), .16);
  p4('viaMira', N(12, i => QU({ hx: ev(i >> 1, 3, 3, 1, -2, -3, 0), hy: ev(i >> 1, 1, 0, -1, -1, 0, 1), cabezaAtras: i >= 6 && i < 10 || undefined, ojos: ev(i, 'neutro', 'neutro', 'lado', 'neutro', 'arriba9', 'arriba9', 'neutro', 'neutro', 'parpadeo', 'neutro', 'neutro', 'parpadeo') })), .3);
  p4('viaMiraArriba', N(6, i => QU({ hx: -2, hy: -2, ojos: i === 4 ? 'parpadeo' : 'arriba9', bC: c_(-2, 7, -1, 13), k9: { cabA: -8 } })), .4);
  p4('viaAlarma', N(4, i => QU({ hx: i & 1, hy: -2, hombros: -2, ojos: 'alarma', bC: c_(-4, 5, -7, 10), bL: c_(5, 5, 9, 9), k9: { boca: 2 } })), .09);
  p4('viaMiraBrazo', [QU({ ojos: 'lado' }), QU({ hx: 1, hy: 2, ojos: 'abajo', bC: c_(3, 7, 12, 8) }), ...N(6, i => QU({ hx: 1, hy: 3, ojos: i === 4 ? 'parpadeo' : 'abajo', bC: c_(6, 6, 17, 1 + (i & 2 ? 1 : 0)) }))], .22);
  p4('viaMiraMano', [QU({ ojos: 'lado' }), QU({ hx: 2, hy: 2, ojos: 'abajo', bL: c_(4, 6, 8, 6), k9: { delI: 1 } }), ...N(6, i => QU({ hx: 2, hy: 3, ojos: i === 4 ? 'parpadeo' : 'abajo', bL: c_(4, 6, 7, i & 2 ? 2 : 3), palma: true, k9: { delI: 1 } }))], .22);
  p4('viaTocaBrazo', N(6, i => QU({ hx: 0, hy: 3, ojos: i === 5 ? 'parpadeo' : 'abajo', bC: c_(1, 7, 7, 8), bL: c_(1, 8, ev(i, -9, -8, -7, -6, -7, -8), 8), k9: { delI: 1 }, k12: { claro: 1 } })), .26);
  /* la mano izquierda hacia delante, por costumbre, y la palma abierta */
  p4('viaEstira', sk9Inter([[0, QU()], [.4, QU({ hx: 2, bL: c_(6, 4, 10, 5), k9: { delI: 1 } })], [.7, QU({ hx: 2, hy: 0, bL: c_(7, 2, 14, 1), k9: { delI: 1, skew: 2 } })], [1, QU({ hx: 2, hy: 0, bL: c_(7, 2, 13, 2), k9: { delI: 1, skew: 1 } })]], 6), .07);
  /* no sabe dónde ponerse: un pie, otro pie, la mano a la nuca, la mano detrás, y se queda como estaba */
  p4('viaNosabe', [...N(3, i => QU({ hx: 0, hy: 2, ojos: ev(i, 'abajo', 'abajo', 'lado'), bL: c_(4, 7, 1, 11), bC: c_(-2, 7, 3, 11), k9: { delI: 1, skew: -1 } })), ...N(4, i => QU({ dx: 1, hx: -1, hy: 2 - (i & 1), ojos: ev(i, 'arriba9', 'arriba9', 'lado', 'parpadeo'), hL: -2, bL: c_(9, -2, 4, -12 + (i & 1)), bC: c_(-3, 6, -4, 12), k9: { delI: 1, cabA: 7 } })), ...N(3, i => QU({ dx: -1, hx: 3, hy: 1, ojos: ev(i, 'neutro', 'lado', 'neutro'), cerca: pC(17, 57), lejos: [[28, 46], [30, i & 1 ? 55 : 57], i & 1 ? 'aire' : 'plano'], bC: c_(-5, 6, -3, 11), bL: c_(4, 6, 0, 11), k9: { rodLibre: 1, skew: 3 } })), ...N(2, i => QU({ hy: i ? 2 : 1, ojos: i ? 'abajo' : 'parpadeo', bC: c_(1, 7, 5, 10), bL: c_(0, 7, -5, 10), k9: { delI: 1 }, k12: { claro: 1 } }))], .24);
  p4('viaSilba', N(6, i => QU({ hx: ev(i, 0, 0, 1, 1, 0, -1), hy: ev(i, -1, -1, 0, 0, -1, -1), ojos: i === 4 ? 'parpadeo' : 'arriba9', bC: c_(-6, 5, -4, 10), bL: c_(4, 6, 0, 10), cerca: pC(18, 57), lejos: [[29, 46], [30, i % 3 === 1 ? 55 : 57], i % 3 === 1 ? 'aire' : 'plano'], k9: { boca: i === 4 ? 0 : 1, rodLibre: 1, cabA: ev(i, -4, -4, 0, 4, 4, 0) } })), .26);
  /* abre la boca para decir algo, lo piensa, y la cierra */
  p4('viaAbreBoca', [QU(), QU({ hx: 2, hy: 0, k9: { boca: 1 } }), QU({ hx: 2, hy: -1, hombros: -1, bL: c_(5, 5, 9, 6), k9: { boca: 2, delI: 1 } }), QU({ hx: 2, hy: -1, hombros: -1, bL: c_(5, 5, 9, 5), k9: { boca: 2, delI: 1 } }), QU({ hx: 2, hy: 0, ojos: 'lado', bL: c_(5, 5, 9, 6), k9: { boca: 1, delI: 1 } }), QU({ hx: 1, hy: 1, ojos: 'parpadeo', bL: c_(4, 6, 6, 10) }), QU({ hx: 1, hy: 2, ojos: 'abajo' })], .24);
  /* sacude el brazo derecho: la tinta sale sola (la mano, en p.manoD) */
  p4('viaSacude', N(6, i => { const [a, b, x, y] = ev(i, [8, 4, 19, 1], [9, 5, 21, 7], [7, 7, 17, 13], [8, 7, 20, 11], [9, 5, 22, 5], [7, 3, 18, -3]); return QU({ hx: -1, hy: i & 1 ? 2 : 1, ojos: i < 3 ? 'abajo' : 'alarma', bC: c_(a, b, x, y), bL: c_(4, 6, 6, 10), k9: { skew: ev(i, -1, 1, 2, 1, 0, -2) } }); }), .075);
  /* tira hacia atrás con todo el cuerpo: las dos manos juntas delante (agarran en p.manoD). u: 0 de pie, agarrado … 1 colgado hacia atrás */
  const TIR = (k, q = {}) => P({ dx: r(-4 * k), dy: r(5 * k), hx: r(-1 - 2 * k), hy: r(-1 + k), cerca: [[r(lerp(25, 28, k)), r(lerp(47, 48, k))], [r(lerp(22, 30, k)), 57], 'plano'], lejos: [[r(lerp(30, 32, k)), r(lerp(46, 47, k))], [r(lerp(29, 36, k)), 56], 'plano'], bC: c_(8, r(lerp(4, 1, k)), 17, r(lerp(5, 1, k))), bL: c_(4, r(lerp(4, 2, k)), 7, r(lerp(5, 2, k))), ojos: 'dolor', capa: k * .5, ...q, k9: { rodLibre: 1, delI: 1, skew: r(lerp(1, -15, k)), capaA: r(lerp(4, 30, k)), capaAn: .85, ...(q.k9 || {}) } });
  p4('viaTira', N(8, (i, u) => TIR(Math.pow(.5 - .5 * Math.cos(u * TAU), .8), { ojos: u > .3 && u < .75 ? 'dolor' : 'neutro' })), .11);
  p4('viaTiraContento', N(8, (i, u) => { const k = .5 - .5 * Math.cos(u * TAU); return TIR(k, { ojos: 'risa', k9: { boca: k > .5 ? 3 : 2 } }); }), .06);
  /* se agacha, agarra el borde del papel (a unos 15 cm del suelo que pisa) y tira hacia arriba */
  const AG = (k, q = {}) => P({ dy: r(lerp(13, 4, k)), hx: 3, hy: r(lerp(4, 1, k)), ojos: 'abajo', cerca: pC(18, 57, 'plano', r(lerp(13, 4, k))), lejos: pL(29, 57, 'plano', r(lerp(13, 4, k))), bC: c_(6, 7, r(lerp(17, 15, k)), r(lerp(16, 6, k))), bL: c_(5, 7, r(lerp(9, 7, k)), r(lerp(17, 7, k))), ...q, k9: { delI: 1, skew: r(lerp(9, 1, k)), capaA: r(lerp(16, 8, k)), ...(q.k9 || {}) }, k12: { claro: 1 } });
  p4('viaAgarra', [QU({ hy: 2, ojos: 'abajo' }), AG(.6, { bC: c_(4, 7, 9, 12), bL: c_(5, 7, 8, 13) }), AG(.2), AG(0), AG(0, { ojos: 'neutro', hx: 4, hy: 2 }), AG(.05, { ojos: 'dolor' })], .13);
  p4('viaAlza', N(6, i => AG(i / 5, { ojos: i % 3 === 2 ? 'neutro' : 'dolor' })), .12);
  /* colgado de las dos manos (agarre: viaAgarre()) */
  p4('viaCuelga', N(6, (i, u) => { const s = r(sin(u * TAU) * 2); return P({ brazoDelante: false, hx: 0, hy: 2, hombros: -3, bajoSuelo: true, ojos: ev(i, 'alarma', 'alarma', 'abajo', 'abajo', 'alarma', 'parpadeo'), cerca: [[22 + (s >> 1), 48], [19 + s, 58], 'punta'], lejos: [[27 - (s >> 1), 47], [27 - s, 57], 'punta'], bC: c_(-3, -12, 0, -27), bL: c_(3, -11, 0, -26), capa: u, k9: { capaA: 6 + s, boca: i > 1 && i < 4 ? 1 : 0 } }); }), .2);
  /* resbala por la hoja: los brazos arriba, las piernas por delante, y se lo está pasando bien */
  p4('viaResbala', N(4, (i, u) => P({ hx: 1, hy: 0, hombros: -2, bajoSuelo: true, ojos: 'risa', cerca: [[21, 48], [21 + (i & 1), 58], 'punta'], lejos: [[27, 47], [28 - (i & 1), 57], 'punta'], bC: c_(-6, -4, -11, -12 - (i & 1)), bL: c_(6, -4, 11, -12 + (i & 1)), capa: u, k9: { boca: 2 + (i & 1), capaA: 168, capaAn: .8 } })), .1);
  /* en el suelo */
  p4('viaSienta', sk9Inter([[0, QU({ hy: 2, ojos: 'abajo', k9: { capaA: 2, capaAn: .85 } })], [.4, P({ dy: 7, hx: 2, hy: 3, ojos: 'abajo', cerca: pC(24, 57, 'plano', 7), lejos: pL(32, 57, 'plano', 7), bC: c_(-6, 6, -8, 12), bL: c_(6, 5, 9, 8), k9: { skew: 5, capaA: 14, capaAn: .85 } })], [.75, SU({ dy: 13, hy: 1, ojos: 'parpadeo', bC: c_(-6, 6, -9, 10), bL: c_(6, 6, 9, 10), cerca: [[30, 47], [35, 57], 'plano'], lejos: [[33, 46], [39, 56], 'plano'] })], [1, SU()]], 9), .07);
  p4('viaSentado', N(6, i => SU({ hx: ev(i, 1, 1, 2, 2, 2, 1), hy: i > 2 ? 1 : 2, ojos: i === 4 ? 'parpadeo' : 'neutro' })), .55);
  p4('viaSentadoAbajo', N(6, i => SU({ hx: 2, hy: i > 2 ? 4 : 3, ojos: i === 4 ? 'parpadeo' : 'abajo' })), .55);
  p4('viaPensativo', N(6, i => RO({ hx: 2, hy: 3, ojos: ev(i, 'lado', 'lado', 'arriba9', 'arriba9', 'parpadeo', 'abajo'), bC: c_(7, 6, 14, 5), bL: c_(12, 7, 8, -1), k9: { capaA: 18 } })), .5);
  p4('viaJunto', N(6, i => RO({ hx: 1, hy: i > 2 ? 2 : 3, ojos: ev(i, 'neutro', 'abajo', 'abajo', 'neutro', 'parpadeo', 'lado'), bC: c_(7, 6, 15, 7), bL: c_(6, 6, 7, 7), k9: { capaA: 18 } })), .6);
  p4('viaSentadoMiraBrazo', N(6, i => SU({ hx: 0, hy: 3, ojos: i === 4 ? 'parpadeo' : 'abajo', bC: c_(1, 7, 9, 5 + (i > 2 ? 1 : 0)), bL: c_(5, 7, 8, 11) })), .4);
  p4('viaDedos', N(4, i => SU({ hx: 0, hy: 3, ojos: ev(i, 'abajo', 'abajo', 'neutro', 'abajo'), bC: c_(2, 7, 10, 3), k9: { obj: [[i & 1 ? 'puno' : 'abierta', 'D', 0, 0, 1]] } })), .26);
  p4('viaLee', N(6, i => RO({ hx: 3, hy: 4, ojos: ev(i, 'abajo', 'abajo', 'abajo', 'abajo', 'parpadeo', 'neutro'), bC: c_(5, 7, 12, 6), bL: c_(6, 5, 13, 4), k9: { capaA: 18 } })), .5);
  /* de rodillas: dobla (o desdobla) papel con la izquierda; la derecha solo lo sujeta */
  p4('viaDobla', N(8, (i, u) => { const a = u * TAU; return DR({ hy: i === 6 ? 5 : 4, ojos: i === 3 ? 'parpadeo' : 'abajo', bL: c_(6, 7, r(9 + 4 * Math.cos(a)), r(14 - 4 * Math.max(0, sin(a)))) }); }), .15);
  p4('viaRodillas', N(4, i => DR({ hy: 4, ojos: i === 3 ? 'parpadeo' : 'abajo' })), .6);
  p4('viaRodillasMira', N(4, i => DR({ hx: 3, hy: 0, ojos: i === 3 ? 'parpadeo' : 'neutro', k9: { skew: 4 } })), .6);
  /* la yema: los ojos cerrados y el índice de la izquierda por el papel (la punta, en p.manoI). u: de la primera marca a la última */
  p4('viaYema', N(8, i => DR({ dy: 14, hx: 2, hy: 1, ojos: 'parpadeo', indiceL: true, cerca: [[28, 57], [16, 57], 'atras'], bC: c_(2, 8, 5, 13), bL: c_(5, 8, r(5 + 10 * i / 7), 17), k9: { skew: 6 } })), .22);
  p4('viaAbre', N(6, i => DR({ hy: 4, ojos: i === 5 ? 'parpadeo' : 'abajo', bC: c_(6, 7, 13, 11), bL: c_(6, 5, r(8 + 6 * i / 5), r(9 - 5 * Math.sin(i / 5 * PI))) })), .16);
  /* tumbado en plancha, de techo: el cuerpo recto y los brazos por delante de la cabeza */
  p4('viaTechoLado', N(6, i => P({ hx: 0, hy: 1 + (i === 3 ? 1 : 0), hombros: 0, ojos: ev(i, 'neutro', 'neutro', 'abajo', 'neutro', 'parpadeo', 'neutro'), cerca: pC(19 - (i & 1), 57), lejos: pL(25 + (i & 1), 57), brazoDelante: true, bC: c_(9, 0, 17, -5), bL: c_(8, -4, 15, -11) })), .5);
  p4('viaTecho', N(6, i => P({ hx: 1, hy: 1 + (i === 3 ? 1 : 0), hombros: -1, ojos: ev(i, 'neutro', 'neutro', 'abajo', 'neutro', 'parpadeo', 'neutro'), cerca: pC(19, 57), lejos: pL(26, 57), bC: c_(-6, -5, -8, -13), bL: c_(6, -5, 8, -13), k9: { delI: 1 } })), .5);
  /* de frente: el brazo derecho es bI (a la izquierda del dibujo) y el izquierdo, bD */
  const FR = (q = {}) => P({ hx: 0, hy: 0, ojos: 'neutro', bI: { sh: [13, 26], el: [11, 33], ha: [11, 40] }, bD: { sh: [32, 26], el: [34, 33], ha: [34, 40] }, ...q }), pf = (n, L, s, av) => pon('frente', n, L, s, av);
  const PF = (n, h, f) => N(n * 2, i => { const m = i >= n, u = (i % n) / n, ap = { dy: r(1.6 - 2.4 * u), dx: 0 }, ai = { dy: r(-1 - Math.sin(u * PI) * h + 2.4 * u), dx: 0 }; return f({ pI: m ? ai : ap, pD: m ? ap : ai, dx: r((m ? 1.4 : -1.4) * Math.sin(u * PI)), capa: u }, m ? 1 : -1, u, i); });
  pf('viaQuieto', N(4, i => FR({ hy: i > 1 ? 1 : 0, ojos: i === 3 ? 'parpadeo' : 'neutro' })), .9);
  pf('viaAnda', PF(4, 5, (q, m, u, i) => FR({ ...q, bob: u > .2 && u < .7 ? -1 : 0, bI: { sh: [13, 26], el: [11 - (m > 0 ? 1 : 0), 33], ha: [11 + (m > 0 ? 2 : 0), 40 - (m > 0 ? 2 : 0)] }, bD: { sh: [32, 26], el: [34 + (m < 0 ? 1 : 0), 33], ha: [34 - (m < 0 ? 2 : 0), 40 - (m < 0 ? 2 : 0)] }, ojos: i === 5 ? 'parpadeo' : 'neutro' })), .13, 3.25);
  pf('viaCorre', PF(3, 9, (q, m, u) => FR({ ...q, bob: u > .2 && u < .8 ? -3 : 0, hy: -1, ojos: 'risa', abre: 1, bI: { sh: [13, 26], el: [6, 25], ha: [-1, 21 - r(m * 1.6)] }, bD: { sh: [32, 26], el: [39, 25], ha: [46, 21 + r(m * 1.6)] }, k9: { boca: 2 } })), .075, 6.5);
  pf('viaPlano', [FR({ ojos: 'punto', bI: { sh: [13, 26], el: [8, 31], ha: [3, 36] }, bD: { sh: [32, 26], el: [37, 31], ha: [42, 36] } }), FR({ ojos: 'alarma', bI: { sh: [13, 26], el: [7, 27], ha: [1, 27] }, bD: { sh: [32, 26], el: [38, 27], ha: [44, 27] }, k9: { boca: 2 } }), FR({ ojos: 'parpadeo', bI: { sh: [13, 26], el: [8, 31], ha: [3, 36] }, bD: { sh: [32, 26], el: [37, 31], ha: [42, 36] } })], .5);
  pf('viaTecho', N(4, i => FR({ hy: 1, ojos: ev(i, 'neutro', 'abajo', 'neutro', 'parpadeo'), bI: { sh: [13, 26], el: [7, 17], ha: [9, 6] }, bD: { sh: [32, 26], el: [38, 17], ha: [36, 6] }, pI: { dx: 0, dy: i & 1 ? -2 : 0 }, pD: { dx: 0, dy: i & 1 ? 0 : -1 } })), .5);
  pf('viaSinBrazos', N(8, i => FR({ hy: ev(i, 0, 3, 4, 3, 3, 1, 0, 3), ojos: ev(i, 'alarma', 'abajo', 'abajo', 'parpadeo', 'triste', 'neutro', 'risa', 'neutro'), bI: { sh: [-200, -200], el: [-200, -199], ha: [-200, -198] }, bD: { sh: [-200, -200], el: [-200, -199], ha: [-200, -198] } })), .5);
  /* de espaldas y de lado */
  const ES = (q = {}) => P({ bob: 0, ...q }), pe = (n, L, s, av) => pon('espalda', n, L, s, av);
  pe('viaQuieto', [ES()], 1); pe('viaAnda', AN.espalda.alejarse.map(f => ES({ ...f })), .13, 3.25);
  pe('viaAgarra', [ES({ bob: 2 }), ES({ bob: 6 }), ES({ bob: 9 }), ES({ bob: 8 })], .13);
  pe('viaCuelga', N(4, (i, u) => { const s = r(sin(u * TAU) * 1.4); return ES({ pI: { dx: s, dy: 1 }, pD: { dx: -s, dy: i & 1 }, manos: [[14, -5], [31, -5]], capa: u, bajoSuelo: true }); }), .22);
  pe('viaAlza', [ES({ bob: 5, manos: [[14, 20], [31, 20]] }), ES({ bob: 2, manos: [[14, 8], [31, 8]] }), ES({ bob: 0, manos: [[14, -5], [31, -5]] })], .2);
  pon('lado', 'viaQuieto', [P({ hy: 0, bC: c_(1, 7, 2, 12), bL: c_(0, 7, 1, 12) })], 1); pon('lado', 'viaAnda', AN.lado.andar.map((f, i) => P({ ...f, bC: { ...(f.bC || {}), el: (f.bC || { el: [2, 6] }).el, ha: (f.bC || { ha: [4, 11] }).ha, tip: null }, espadaL: false, capa: i / 8, vuelo: .2 })), .13, 3.25);
}
/* los cuadros de «taparse» son del 12 (tapaCapa): 0…3 se la cruza, 4…7 la sujeta */
const VIA_SKI = {
  quieto: { v: { tres4: 'viaQuieto', frente: 'viaQuieto', espalda: 'viaQuieto', lado: 'viaQuieto' } }, anda: { v: { tres4: 'viaAnda', frente: 'viaAnda', espalda: 'viaAnda', lado: 'viaAnda' }, pasos: 3.25 }, corre: { v: { tres4: 'viaCorre', frente: 'viaCorre' }, pasos: 6.5 },
  rie: { v: { tres4: 'viaRie' } }, mira: { v: { tres4: 'viaMira' } }, miraArriba: { v: { tres4: 'viaMiraArriba' } }, alarma: { v: { tres4: 'viaAlarma' } }, silba: { v: { tres4: 'viaSilba' } }, espera: { v: { tres4: 'esperaS' } }, nosabe: { v: { tres4: 'viaNosabe' } }, abreBoca: { v: { tres4: 'viaAbreBoca' }, una: true },
  tapa: { v: { tres4: 'tapaCapa' }, L: [0, 1, 2, 3], una: true, s: .12 }, tapado: { v: { tres4: 'tapaCapa' }, L: [3, 4, 4, 5, 6, 7, 7, 3], s: .4 }, destapa: { v: { tres4: 'tapaCapa' }, L: [3, 2, 1, 0], una: true, s: .2 },
  miraBrazo: { v: { tres4: 'viaMiraBrazo' }, una: true, fin: 2 }, miraMano: { v: { tres4: 'viaMiraMano' }, una: true, fin: 2 }, tocaBrazo: { v: { tres4: 'viaTocaBrazo' } }, sacude: { v: { tres4: 'viaSacude' } }, palpa: { v: { tres4: 'palpa12' } },
  estira: { v: { tres4: 'viaEstira' }, una: true }, senala: { v: { tres4: 'senala' }, una: true }, firma: { v: { tres4: 'firma12' } },
  tira: { v: { tres4: 'viaTira' } }, tiraContento: { v: { tres4: 'viaTiraContento' } }, agarra: { v: { tres4: 'viaAgarra', espalda: 'viaAgarra' }, una: true }, alza: { v: { tres4: 'viaAlza', espalda: 'viaAlza' }, una: true }, cuelga: { v: { tres4: 'viaCuelga', espalda: 'viaCuelga' } }, resbala: { v: { tres4: 'viaResbala' } },
  sienta: { v: { tres4: 'viaSienta' }, una: true }, sentado: { v: { tres4: 'viaSentado' } }, sentadoAbajo: { v: { tres4: 'viaSentadoAbajo' } }, pensativo: { v: { tres4: 'viaPensativo' } }, junto: { v: { tres4: 'viaJunto' } }, sentadoMiraBrazo: { v: { tres4: 'viaSentadoMiraBrazo' } }, dedos: { v: { tres4: 'viaDedos' } }, lee: { v: { tres4: 'viaLee' } },
  dobla: { v: { tres4: 'viaDobla' } }, rodillas: { v: { tres4: 'viaRodillas' } }, rodillasMira: { v: { tres4: 'viaRodillasMira' } }, abre: { v: { tres4: 'viaAbre' }, una: true }, yema: { v: { tres4: 'viaYema' }, una: true },
  plano: { v: { frente: 'viaPlano' }, una: true }, techo: { v: { frente: 'viaTecho', tres4: 'viaTechoLado' } },
};
/* qué vista toca según hacia dónde mira */
const viaVista = (g, V) => { const a = Math.abs(((g ?? -90) + 540) % 360 - 180); return a < 24 && V.frente ? 'frente' : a > 156 && V.espalda ? 'espalda' : 'tres4'; };
/* la pieza sola (para D.cuelga, D.resbala, D.plegado…): viaPieza(t, 'cuelga', { vista, u, i, t0, tinta… }) */
function viaPieza(t, nombre, o = {}) {
  let F = VIA_SKI[nombre]; if (!F) throw new Error(`viaSki: no hay postura «${nombre}» (hay: ${Object.keys(VIA_SKI).join(', ')})`);
  const { vista, u, i: i0, t0, rec, anda, ...r } = o; if (F.pasos && !anda && i0 === undefined && u === undefined) F = VIA_SKI.quieto; const v = vista && vista !== 'auto' ? vista : Object.keys(F.v)[0], a = F.v[v]; if (!a) throw new Error(`viaSki: «${nombre}» no tiene vista «${vista}» (tiene: ${Object.keys(F.v).join(', ')})`);
  const N_ = SKI.ANIM[v][a].length, L = F.L || null, n = L ? L.length : N_, s = F.s || SKI.ANIM_T[v][a] || .2, k = Math.floor(Math.max(0, t - (t0 ?? 0)) / s + 1e-4);
  let i = i0 !== undefined ? i0 : u !== undefined ? Math.round(clamp(u) * (n - 1)) : F.pasos ? Math.floor((rec || 0) / (F.pasos * SKI.cell)) % n : F.una ? (t0 === undefined ? n - 1 : k < n ? k : F.fin ? F.fin + (k - F.fin) % (n - F.fin) : n - 1) : k % n; i = ((i % n) + n) % n;
  const q = skiQ(t, { lazo: 0, ...r, vista: v, anim: a, i: L ? L[i] : i }); if (v === 'espalda' && !q.p.manoI) { const F_ = SKI.ANIM.espalda[a][i], [x, y] = F_.manos ? [22, (61 - F_.manos[0][1]) * SKI.cell] : nombre === 'agarra' ? [20, 18] : [30, 52]; q.p.manoI = [-x, y]; q.p.manoD = q.p.mano = [x, y]; } return q;
}
/* → lo mismo que D.persona: { q, m, punto('manoI') }. Con …ruta(t, …), «anda» y «corre» eligen solos la vista (de frente si viene, de espaldas si se va) y llevan los pies con la distancia */
function viaSki(t, D, nombre, o = {}) {
  const { en, giro, vuelta: v0, anda, rec, corre, inclina, alabeo, gira, fijo, esc, vuela, base, abanico, y, id, grosor, oculto, vista, ...r } = o, F = VIA_SKI[nombre] || VIA_SKI.quieto, v = vista && vista !== 'auto' ? vista : F.pasos || nombre === 'quieto' ? viaVista(giro, F.v) : Object.keys(F.v)[0], recto = v === 'frente' || v === 'espalda';
  const q = viaPieza(t, nombre, { ...r, vista: v, anda, rec }), gv = recto ? { giro: 0, vuelta: v0 && v0.u < 1 && Math.abs(((v0.a - v0.de) + 540) % 360 - 180) > 60 ? { de: -90, a: -90, u: 1 } : undefined } : { giro: giro ?? -90, vuelta: v0 };
  return D.persona(id || 'ski', q, { en, ...gv, anda, rec, inclina, alabeo, gira, fijo, esc, vuela, base, abanico, y, grosor, oculto, quien: 'ski' });
}
/* ---------- 3 · LO QUE SOLO PASA EN PAPEL ---------- */
/* una lámina que cae: alabea a un lado y a otro, frena en las puntas y se posa. k 0…1 → matriz con los pies en [x, z] al llegar */
function viaCaida(k, [x, z], { alto = 560, ancho = 170, h = 150, vaivenes = 3.5 } = {}) {
  const c = clamp(k), f = PI * vaivenes * c, r = 1 - c, q = Math.pow(r, .6), cx = x + ancho * Math.cos(f) * q, cy = alto * r + 34 * r * (Math.cos(2 * f) - 1) + 1.2 + h * .32 * r, cz = z + h / 2 - 60 * r;
  return m4.mul(m4.mul(m4.mul(m4.pon({ en: [cx, Math.max(cy, 1.2), cz] }), m4.pon({ alabeo: 40 * Math.cos(f) * Math.pow(r, .4) })), m4.pon({ inclina: 90 - 34 * Math.min(1, r * 3) + 12 * Math.sin(f * 2) * Math.min(1, r * 3) })), m4.pon({ en: [0, -h / 2, 0] }));
}
/* SKRET.hoja → alza: cae como una hoja, se queda plano con los ojos abiertos, y se levanta de una pieza, como una puerta con la bisagra en los pies. Después, sigue de pie (o pon tú lo que quieras desde o.alza + 1.5).
   o: en [x, z] (los pies), t0, cae (segundos de caída), alza (cuándo se levanta), alto, ancho · → { q, m, punto, fase: 'cae' | 'plano' | 'alza' | 'pie' } */
function viaHoja(t, D, o = {}) {
  const [x, z] = o.en || [0, 180], t0 = o.t0 ?? SKRET.hoja, T_ = o.cae ?? Math.min(3.1, SKRET.otros - SKRET.hoja - .2), z0 = o.alza ?? SKRET.alza, s = t - t0, a = t - z0; let m, i, fase;
  if (s < T_) { fase = 'cae'; i = 1; m = viaCaida(s / T_, [x, z], o); if (s < 0) return viaSki(t, D, 'plano', { oculto: true, en: [x, 0, z] }); }
  else if (a < 0) { fase = 'plano'; const d = 1 - Math.exp(-6 * (s - T_)); m = m4.pon({ en: [x, 1.2, z - 9 * d], inclina: 90 }); i = s - T_ < .35 ? 1 : (t * .37) % 1 < .06 ? 2 : 0; }
  else { fase = a < 1.4 ? 'alza' : 'pie'; m = m4.pon({ en: [x, 1.2 * (1 - clamp(a)), z - 9], inclina: 90 * (1 - muelle(a * 1.15)) }); i = a < .5 ? 1 : a < 1.1 ? 2 : 0; if (fase === 'pie') return viaSki(t, D, 'quieto', { vista: 'frente', en: [x, z - 9], giro: 0, ...o.pie }); }
  const r = viaSki(t, D, 'plano', { i, en: [0, 0, 0], fijo: true, base: m, vuela: true, tinta: o.tinta, grosor: 1.8 }); return { ...r, fase };
}
/* de canto: gira sobre sí mismo hasta que solo se ve una línea, y vuelve. a0, a1: cuándo gira y cuándo vuelve (SKRET.gira y SKRET.vuelve) */
function viaCanto(t, D, o = {}) { const { a0 = SKRET.gira, a1 = SKRET.vuelve, dura = .55, ...r } = o, g = 90 * (en01(t, a0, a0 + dura) - en01(t, a1, a1 + dura)); return viaSki(t, D, 'quieto', { vista: 'frente', giro: 0, ...r, gira: g + (g > 80 && g < 90.1 ? Math.sin(t * 2.3) * .5 : 0) }); }

/* DOBLADO A LO LARGO: dos mitades con la bisagra en la espina. Con grosor casi nulo (.1): con más, las dos caras se separan en la bisagra y por la junta se ve el fondo. ang: grados que baja cada lado hacia la cámara (−: hacia atrás) */
const VIA_MITAD = new WeakMap();
function viaMitades(q) { let r = VIA_MITAD.get(q); if (r) return r; const x = Math.round(q.pie[0]), w = q.c.width, h = q.c.height, a = mk(x, h), b = mk(w - x, h); a.getContext('2d').drawImage(q.c, 0, 0); b.getContext('2d').drawImage(q.c, -x, 0); r = [{ ...q, c: a, pie: [x, q.pie[1]], caja: [q.caja[0], q.caja[1], 0, q.caja[3]] }, { ...q, c: b, pie: [0, q.pie[1]], caja: [0, q.caja[1], q.caja[2], q.caja[3]] }]; VIA_MITAD.set(q, r); return r; }

/* las posturas de Brusca y de la pelusa, más abajo */
const viaRampaTecho = s => { const u = clamp(s / .5); return s <= 0 ? 0 : u < 1 ? u * u : 1 - .12 * Math.exp(-5 * (s - .5)) * Math.sin(18 * (s - .5)); };
/* las pinzas de tender */
const viaPinza = unaVez(() => { const P = new Px(6, 11), R = rampa([204, 158, 92], 5, .5); P.rect(1, 1, 4, 9, R[2]); P.rect(1, 1, 1, 9, R[4]); P.rect(4, 1, 1, 9, R[1]); P.rect(2, 7, 2, 3, R[0]); P.rect(1, 4, 4, 1, [128, 132, 142]); P.rect(1, 5, 4, 1, [196, 200, 208]); P.contorno([92, 62, 36]); return P.acaba(1.5, [3, 5]); });
/* los bocados que le da Brusca a la capa colgado: n = 0…7 (viaMordida(t): uno cada vez que muerde desde SKSOL.muerde − 26). Son [columna, fila, radio] sobre la vista de frente */
const viaMordida = t => { const L = [SKSOL.rato + .8, SKSOL.rato + 3.1, SKSOL.mitadE, SKSOL.acien + 1.5, SKSOL.delcuento + 1.8, SKSOL.segasta + 1.6, SKSOL.muerde + .5]; return L.filter(a => t >= a).length; };
viaMordida.L = () => [SKSOL.rato + .8, SKSOL.rato + 3.1, SKSOL.mitadE, SKSOL.acien + 1.5, SKSOL.delcuento + 1.8, SKSOL.segasta + 1.6, SKSOL.muerde + .5];
const VIA_BOCAO = new WeakMap();
function viaMordido(q, n) { if (!n) return q; let m = VIA_BOCAO.get(q); if (!m) VIA_BOCAO.set(q, m = {}); if (m[n]) return m[n]; const x = q.pie[0] + q.caja[0] / q.cell, y = q.pie[1] - q.caja[1] / q.cell, B = [[2, -1, 4], [4.6, -4.4, 3.4], [.4, -6.6, 3.6], [6.6, -1, 3.6], [3, -10, 3.6], [6.8, -7.4, 3], [2.4, -13.6, 3.6]].slice(0, n), L = B.flatMap(([a, b, r]) => [[x + a, y + b, r], [x + a + r * .7, y + b - r * .6, r * .5], [x + a + r * .8, y + b + r * .3, r * .45]]); return m[n] = muerde(q, L); }

EXTRA_D.push((E, t, R_, mete, D) => ({
  /* DE TECHO. o: en [x, z] (los pies de SKI), modo:
       'frente' — se inclina hacia la cámara y tapa lo que tenga delante. Doblez, agachada y mirando a la DERECHA (si mira a la izquierda, la cabeza de Brusca le tapa la suya), en [x − 18, z − 84]; Brusca, al lado, en [x − 138, z − 84]. Le caen las manos sobre ella
       'lado'   — tumbado de lado, el tejado de perfil: apoya las manos en la grupa de Brusca, que va delante. Doblez, agachada y mirando a la derecha, en [x + 70, z + 5] (entre los dos); Brusca en [x + 160, z + 11]. o.hacia: 1 (a la derecha, de serie) o −1
     aguas: grados que se dobla por la espina (el tejado a dos aguas; 16) · u: 0 de pie … 1 de techo (de serie, sale de t0 = SKTEC.techo) · anda, rec: arrastra los pies · agua: tiembla con la lluvia (1) · vence: grados de más que cede
     brusca: false si la pones tú, o sus opciones ({ pos, … } de D.viaBrusca) · → { q, m, punto, doblez: [x, z], giroDoblez, brusca: [x, z], borde: [x, y, z] (por donde chorrea) } */
  viaTecho(o = {}) {
    const [x, z] = o.en, lado = o.modo === 'lado', h = o.hacia ?? 1, u = o.u ?? viaRampaTecho(t - (o.t0 ?? SKTEC.techo)), pasos = o.anda ? (o.rec || 0) / 24 : 0, tr = (o.agua ?? 1) * u * Math.sin(t * 7) * .5, brinco = o.anda ? Math.abs(Math.sin(pasos * PI)) * 1.6 : 0, ang = (lado ? 34 : 40) + (o.vence || 0), a = -(ang * u + tr + (o.anda ? Math.sin(pasos * PI) * 1.2 : 0)), r = {};
    const q = viaPieza(t, u < .12 ? 'quieto' : 'techo', { vista: lado ? 'tres4' : 'frente', tinta: o.tinta, ...(o.i !== undefined ? { i: o.i } : o.anda ? { i: Math.floor(pasos) } : {}), ...o.cara }), B = lado ? m4.mul(m4.pon({ en: [x, 1 + brinco, z], alabeo: h * a, inclina: 3 }), m4.pon({ esc: [h, 1, 1] })) : m4.pon({ en: [x, 1 + brinco, z], inclina: a });
    if (lado) { r.p = D.persona('ski', q, { en: [0, 0, 0], fijo: true, base: B, quien: 'ski', vuela: true, grosor: 1.8 }); }
    else { const w = (o.aguas ?? 16) * u, [I, D_] = viaMitades(q); mete(lamina(I, { grosor: .1 }), m4.mul(B, m4.pon({ giro: -w })), 'ski'); mete(lamina(D_, { grosor: .1 }), m4.mul(B, m4.pon({ giro: w })), 'ski'); const C = cajaPor([q.caja[0], 0, -3, q.caja[2], q.caja[3], 3], B); R_.actores.push({ id: 'ski', quien: 'ski', en: [x, 0, z], giro: 0, alto: C[4], B: C, vuela: true }); r.p = { q, m: B, punto: n => m4.pto(B, Array.isArray(n) ? [n[0], n[1], n[2] ?? 0] : [...(q.p[n] || [0, 80]), 0]) }; }
    const br = lado ? [x + h * 160, z + 11] : [x - 138, z - 84], dz = lado ? [x + h * 70, z + 5] : [x - 18, z - 84]; if (o.brusca !== false) D.viaBrusca({ pos: 'techo', en: br, giro: lado ? -90 * h : -90, anda: o.anda, rec: o.rec, ...(o.brusca || {}) });
    return { ...r.p, doblez: dz, giroDoblez: lado ? -90 * h : -90, brusca: br, borde: m4.pto(B, [lado ? 0 : 14, 128, 0]) };
  },
  /* TENDIDO de una cuerda con dos pinzas. o: en [x, y de la cuerda (186), z], sopla: grados que lo mueve la brisa (3.2), fase (para que no vaya a la vez que la hoja), mordida: n (0…7; de serie, viaMordida(t)), pinzas: true, pos ('quieto' de frente; vale cualquiera de viaSki), y sus opciones
     da un tirón con cada bocado. → { q, m, punto, muerde: [x, y, z] (por donde muerde Brusca), manoD… } */
  viaTendido(o = {}) {
    const [x, yc, z] = o.en.length === 3 ? o.en : [o.en[0], 186, o.en[1]], n = o.mordida ?? viaMordida(t), u = viaMordida.L().filter(a => a <= t).pop() ?? -9, k = Math.exp(-2.2 * (t - u)) * (t >= u ? 1 : 0), f = t * 1.45 + (o.fase ?? 0), A = (o.sopla ?? 3.2) * (Math.sin(f) * .8 + Math.sin(f * 1.7 + 1) * .3) + Math.sin((t - u) * 11) * 5 * k;
    const q0 = viaPieza(t, o.pos || 'quieto', { vista: 'frente', tinta: o.tinta, ...o.cara }), q = viaMordido(q0, Math.min(7, n)), al = q.caja[3] - 3, ox = o.dx ?? (q.p.cabeza ? 0 : 0), B = m4.mul(m4.pon({ en: [x, yc, z], alabeo: A, inclina: (o.sopla ?? 3.2) * .9 * Math.sin(f * .83 + 2) }), m4.pon({ en: [-ox, -al, 0] })), P = D.persona('ski', q, { en: [0, 0, 0], fijo: true, base: B, quien: 'ski', vuela: true });
    if (o.pinzas !== false) for (const s of [-1, 1]) mete(lamina(viaPinza(), { grosor: 2.4 }), m4.mul(B, m4.pon({ en: [ox + s * 15, al - 6, -2.2], alabeo: s * -9 })), 'pinza');
    return { ...P, muerde: m4.pto(B, [q.caja[0] + 9, 14, 0]) };
  },
}));
/* ---------- 3 · EL PINCEL EN CENTÍMETROS: la misma forma vale a 2,6 (la de siempre) y a 1 (de cerca). Cada píxel guarda de qué es, su luz y por dónde se le va la tinta ---------- */
const VIA_TONOS = {
  bl: [[164, 155, 146], [190, 181, 169], [211, 204, 191], [225, 220, 209], [235, 231, 222]], gr: [[88, 85, 99], [110, 107, 121], [132, 129, 142], [154, 151, 164], [176, 173, 186]], ti: [[9, 6, 17], [13, 9, 23], [18, 12, 30], [31, 21, 57], [74, 48, 134]],
  cu: [[70, 47, 44], [98, 69, 60], [128, 94, 76], [158, 120, 95], [186, 148, 118], [210, 176, 144]], az: [[22, 20, 28], [34, 33, 43], [46, 45, 57], [60, 58, 73], [82, 81, 100]], ma: [[30, 32, 50], [42, 44, 70], [54, 58, 90], [70, 76, 112], [92, 98, 136]],
  co: [[62, 40, 30], [90, 60, 40], [122, 82, 50], [150, 106, 66], [180, 136, 90]], mo: [[58, 38, 98], [82, 56, 136], [110, 76, 172], [138, 98, 206], [186, 152, 244]], pl: [[92, 96, 112], [134, 138, 154], [178, 182, 196], [216, 220, 230], [246, 248, 252]] };
const VIA_FILO = { bl: [136, 127, 120], gr: [66, 62, 76], ti: [7, 5, 14], cu: [52, 32, 34], az: [18, 15, 24], ma: [20, 20, 34], co: [44, 28, 26], mo: [40, 24, 72], pl: [58, 60, 76] };
class ViaLz {
  constructor(x0, x1, y0, y1, cell) { Object.assign(this, { x0, y1, cell, w: Math.ceil((x1 - x0) / cell) + 2, h: Math.ceil((y1 - y0) / cell) + 2 }); this.d = new Array(this.w * this.h).fill(null); }
  cx(i) { return this.x0 + (i - .5) * this.cell; } cy(j) { return this.y1 - (j - .5) * this.cell; }
  /* f(x, y) → null | [material, luz 0…1, por dónde se va la tinta 0…1] */
  forma(f) { for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { const q = f(this.cx(i), this.cy(j)); if (q) this.d[j * this.w + i] = q; } return this; }
  /* una parte aparte: al pegarla deja su raya de lápiz sobre lo que tapa */
  parte(f, k = .5) { const b = this.d, w = this.w, h = this.h; this.d = new Array(w * h).fill(null); f(this); const t = this.d; this.d = b; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = j * w + i; if (t[n]) { b[n] = t[n]; continue; } if (k && b[n] && ((i && t[n - 1]) || (i < w - 1 && t[n + 1]) || (j && t[n - w]) || (j < h - 1 && t[n + w]))) b[n] = [b[n][0], b[n][1], b[n][2], k]; } return this; }
  raya(P, k = .5) { const c = this.cell; for (let n = 1; n < P.length; n++) { const [a, b] = [P[n - 1], P[n]], m = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / c * 1.5) + 1; for (let q = 0; q <= m; q++) { const i = Math.round((lerp(a[0], b[0], q / m) - this.x0) / c + .5), j = Math.round((this.y1 - lerp(a[1], b[1], q / m)) / c + .5), z = j * this.w + i; if (i >= 0 && j >= 0 && i < this.w && j < this.h && this.d[z]) this.d[z] = [this.d[z][0], this.d[z][1], this.d[z][2], k]; } } return this; }
  /* → pieza con la tinta que se diga (0…1); origen: el (0, 0) de los centímetros */
  acaba(tinta = 1) { const { w, h, d } = this, g = new Px(w, h), nivel = q => { const r = clamp(q[2] ?? .5) * .7 + .3 * q.h; return tinta >= 1 ? 2 : tinta <= 0 ? 0 : tinta >= .5 ? 2 - (r < (1 - tinta) * 2 ? 1 : 0) : 1 - (r < (.5 - tinta) * 2 ? 1 : 0); }, M_ = new Array(w * h).fill(null);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = d[j * w + i]; if (!q) continue; let m = q[0]; if (m === 'E') { q.h = hsh(i >> 1, j >> 1) * .6 + hsh(i, j) * .4; m = ['bl', 'gr', 'ti'][nivel(q)]; } M_[j * w + i] = m; const R = VIA_TONOS[m], c = deRampa(R, q[1], i, j); g.d[j * w + i] = q[3] ? mixc(c, m === 'ti' ? [84, 56, 150] : VIA_FILO[m], clamp(q[3] * (m === 'bl' ? 1.25 : 1.1) * (this.cell > 2 ? .5 : 1))).map(Math.round) : c; }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = j * w + i; if (d[n]) continue; const v = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([a, b]) => i + a >= 0 && i + a < w && j + b >= 0 && j + b < h ? M_[(j + b) * w + i + a] : null).find(Boolean); if (v) g.d[n] = VIA_FILO[v]; }
    const q = g.acaba(this.cell, [-this.x0 / this.cell + .5, this.y1 / this.cell + .5]); let a0 = w, a1 = 0, b0 = h, b1 = 0; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (g.d[j * w + i]) { a0 = Math.min(a0, i); a1 = Math.max(a1, i); b0 = Math.min(b0, j); b1 = Math.max(b1, j); } q.caja = [(a0 - q.pie[0]) * this.cell, (q.pie[1] - b1 - 1) * this.cell, (a1 + 1 - q.pie[0]) * this.cell, (q.pie[1] - b0) * this.cell]; q.p = {}; return q; }
}
/* un tubo por puntos [[x, y, medio ancho]…] con la luz desde arriba a la izquierda */
const viaTubo = (P, mat, o = {}) => (x, y) => { let bd = 1e9, bx = 0, bs = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy || 1e-6, u = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / L), r = lerp(a[2], b[2], u), ex = x - a[0] - dx * u, ey = y - a[1] - dy * u, d = Math.hypot(ex, ey) / r; if (d < bd) { bd = d; bx = ex / r; bs = (i - 1 + u) / (P.length - 1); } } if (bd > 1) return null; const m = typeof mat === 'function' ? mat(x, y, bs) : mat; return m && [m, (o.luz ?? .66) - bx * (o.k ?? .34) + (o.mota ? o.mota(x, y) : 0), lerp(o.t0 ?? 0, o.t1 ?? 1, bs)]; };

/* ---------- LAS PARTES DEL MUÑECO. Origen en la articulación; el miembro baja hacia −y ---------- */
const VIA_L = { alto: 20, bajo: 20, muslo: 18.4, pantorrilla: 18.4 };
const VIA_GESTOS = { suelta: 1, abierta: 1, cerrada: 1, toca: 1, coge: 1, dedo0: 1, dedo1: 1, dedo2: 1, dedo3: 1 };
function viaMano(P, s, mat, gesto, t0, t1) {
  const X = x => x * s, de = gesto.startsWith('dedo') ? +gesto[4] : -1, F = gesto === 'abierta' || de >= 0 ? [[-3.6, -7.6, -6.2, -14.4], [-1.3, -8.6, -2, -17], [1.1, -8.5, 1.7, -16.6], [3.3, -7.4, 5, -14]] : gesto === 'toca' ? [[-3.3, -8, -3.5, -13.6], [-1.1, -8.4, -1.2, -15.2], [1.1, -8.4, 1, -14.8], [3.2, -8, 3, -13]] : gesto === 'coge' ? [[-3.6, -7.4, -3.4, -10.6], [-1.2, -7.8, -1.1, -11.6], [1.2, -7.8, 1.1, -11.4], [3.6, -7.2, 3.3, -10.2]] : [[-3.4, -7.6, -3.9, -12.6], [-1.2, -8.2, -1, -14.6], [1.1, -8.2, 1.6, -14], [3.2, -7.4, 3.8, -11.6]];
  if (gesto === 'cerrada') { P.parte(q => q.forma(viaTubo([[0, 1, 3.6], [X(.2), -5, 5.4], [X(.2), -7.4, 5]], mat, { t0, t1 })), .7); for (const x of [-2.5, 0, 2.5]) P.raya([[x, -7], [x, -11.6]], .75); P.parte(q => q.forma(viaTubo([[X(4.6), -4.4, 1.7], [X(1), -7.2, 1.6]], mat, { t0, t1, luz: .74 })), .8); return; }
  const pulgar = { abierta: [[4, -2.6], [7.6, -5], [10, -8.4]], toca: [[4, -3], [5.6, -6.2], [6, -9.6]], coge: [[3.4, -2.6], [4.9, -5], [4.7, -8]], suelta: [[3.8, -2.8], [5.6, -6], [5.9, -10]] }[gesto] || [[4, -2.6], [7.6, -5], [10, -8.4]];
  P.parte(q => q.forma(viaTubo(pulgar.map(([x, y], i) => [X(x), y, [2, 1.8, 1.5][i]]), mat, { t0, t1, luz: .6 })), .7);
  P.parte(q => q.forma(viaTubo([[0, 2, 3.7], [0, -3.4, 4.6], [0, -6.6, 4.7]], mat, { t0, t1 })), .6);
  F.forEach(([x, y, x2, y2], i) => { const c = i === de ? .42 : 1; P.parte(q => q.forma(viaTubo([[X(x), y, 1.5], [X(lerp(x, x2, c * .55) * 1.02), lerp(y, y2, c * .55), 1.45], [X(lerp(x, x2, c)), lerp(y, y2, c), 1.2]], mat, { t0, t1, luz: .7 - i * .02 })), .85); });
}
const VIA_PARTES = {
  /* el derecho: todo tinta (o todo papel) */
  altoD: P => { P.forma(viaTubo([[0, .5, 6.6], [0, -6, 6.3], [0, -20.4, 5.2]], 'E', { t0: 0, t1: .4 })); P.raya([[-6, -4.4], [-1, -6], [6, -4.8]], .55); P.raya([[-4.8, -16.8], [-1.6, -15.6]], .5); P.raya([[4.6, -13.8], [1.4, -12.6]], .4); P.raya([[-5, -19.2], [-.6, -18]], .45); },
  bajoD: P => { P.forma(viaTubo([[0, .4, 5.4], [0, -20.6, 4]], 'E', { t0: .4, t1: .74 })); P.raya([[4.8, -2.6], [1.8, -3.8]], .5); P.raya([[-4.8, -4.6], [-2.2, -5.2]], .4); P.parte(q => q.forma((x, y) => y < -8 && y > -18.4 && Math.abs(x) < 5.4 - (-y - 8) * .09 ? ['E', .7 - x * .07, .58] : null), .8); for (const y of [-10.6, -13.2, -15.8]) P.raya([[-5, y], [0, y - .5], [5, y]], .55); },
  /* el izquierdo: tinta de hombro a codo, la manga, y su guante */
  altoI: P => { P.forma(viaTubo([[0, .5, 6.6], [0, -6, 6.3], [0, -20.4, 5.2]], 'E', { t0: 0, t1: 1 })); P.raya([[-6, -4.8], [1, -6], [6, -4.4]], .55); P.raya([[4.8, -16.8], [1.6, -15.6]], .5); },
  bajoI: P => { P.forma(viaTubo([[0, .4, 5.4], [0, -20.6, 4]], 'az', { mota: (x, y) => Math.sin(y * 1.1 + x * .4) * .07 })); P.parte(q => q.forma((x, y) => y < -8.4 && y > -18 && Math.abs(x) < 5.2 - (-y - 8) * .09 ? ['az', .5 - x * .07, 0] : null), .7); for (const y of [-10.6, -15.6]) P.parte(q => q.forma((x, yy) => Math.abs(yy - y) < .95 && Math.abs(x) < 5 ? ['co', .74 - x * .06, 0] : null), .7); P.parte(q => q.forma((x, y) => Math.hypot(x - .4, y + 13.1) < 1.5 ? ['pl', .8 - x * .12, 0] : null), .8); },
  muslo: P => { P.forma(viaTubo([[0, .4, 6.2], [0, -18.8, 5.4]], 'E', { t0: 0, t1: .45 })); P.raya([[-5.6, -15.8], [-1.6, -14.8]], .45); P.raya([[5.2, -17], [2, -16.2]], .4); },
  pantorrilla: P => { P.forma(viaTubo([[0, .4, 5.5], [0, -8, 5.2], [0, -15.4, 5]], 'E', { t0: .45, t1: .9 })); P.raya([[-5, -2.4], [-1.4, -3.4]], .45); P.parte(q => q.forma(viaTubo([[0, -8.4, 5.7], [0, -14, 5.7], [0, -16.8, 6.4]], (x, y) => y > -8.2 || y < -21 ? null : 'E', { t0: .7, t1: 1 })), .8); P.raya([[-6, -11.4], [0, -12], [6, -11.4]], .5); P.raya([[-6.4, -19.4], [0, -20], [6.4, -19.4]], .7); },
};
const VIA_PZ = new Map(), viaQ16 = v => Math.round(clamp(v) * 16) / 16;
/* parte ya pintada: viaParte('altoD', { cell, tinta }) · viaParte('mano', { lado: 'D' | 'I', gesto, cell, tinta }) */
function viaParte(n, { cell = 2.6, tinta = 1, lado = 'D', gesto = 'suelta', esp = false } = {}) {
  const T_ = viaQ16(tinta), key = [n, cell, T_, lado, gesto, esp].join(); let q = VIA_PZ.get(key); if (q) return q; const mano = n === 'mano', P = new ViaLz(-13, 13, mano ? -20 : -25, 9, cell);
  if (mano) viaMano(P, (lado === 'D' ? 1 : -1) * (esp ? -1 : 1), lado === 'D' ? 'E' : 'cu', gesto, .74, 1); else VIA_PARTES[n](P); VIA_PZ.set(key, q = P.acaba(T_)); return q;
}
/* EL BRAZO DERECHO ENTERO Y ESTIRADO, colgando del hombro (que es su pie): para la muestra y para colgarlo de donde sea. En escena, mejor D.viaMuneco, que lo articula */
function viaBrazo({ tinta = 1, cell = 2.6, lado = 'D', gesto = 'suelta' } = {}) { const key = ['brazo', cell, viaQ16(tinta), lado, gesto].join(); let q = VIA_PZ.get(key); if (q) return q; const L = [[viaParte('mano', { cell, tinta, lado, gesto }), 40], [viaParte('bajo' + lado, { cell, tinta }), 20], [viaParte('alto' + lado, { cell, tinta }), 0]], w = Math.ceil(28 / cell), h = Math.ceil(70 / cell), c = mk(w, h), g = c.getContext('2d'), pie = [w / 2, Math.ceil(9 / cell) + .5]; for (const [p, y] of L) g.drawImage(p.c, Math.round(pie[0] - p.pie[0]), Math.round(pie[1] + y / cell - p.pie[1])); q = { c, cell, pie, caja: [-13, -61, 13, 8], p: { mano: [0, -48], codo: [0, -20], muneca: [0, -40] } }; VIA_PZ.set(key, q); return q; }

/* el torso sin cabeza, para verlo de cerca sin enseñar la careta. Origen: el bajo de la túnica, en el centro */
function viaTorso(cell, tinta) {
  const T_ = viaQ16(tinta), key = 'torso' + cell + T_; let q = VIA_PZ.get(key); if (q) return q; const P = new ViaLz(-46, 46, -2, 70, cell), W_ = (y, L) => { for (let i = 1; i < L.length; i++) if (y >= L[i][0]) return lerp(L[i][1], L[i - 1][1], (y - L[i][0]) / (L[i - 1][0] - L[i][0])); return L[L.length - 1][1]; }, pl = (x, f, a) => Math.sin(x * f + a);
  /* la capa, hasta el suelo, con el bajo comido */
  P.forma((x, y) => { const w = W_(y, [[70, 20], [58, 25], [40, 29], [18, 33], [6, 38], [-2, 43]]) + pl(y, .35, x > 0 ? 1 : 0) * 1.1, bajo = Math.abs(x) > 26 ? 2.2 * Math.abs(pl(x, .8, 1)) - 1.6 : -3; return Math.abs(x) < w && y > bajo ? ['az', .4 - x * .006 + pl(x, .62, y * .03) * .2 - (Math.abs(x) > w - 1.6 ? -.25 : 0), 0] : null; });
  /* la túnica y el faldón */
  P.parte(q => q.forma((x, y) => { const w = W_(y, [[70, 16], [54, 16.5], [30, 13.5], [26, 13.5], [0, 18]]); if (Math.abs(x) > w || y < .4 + 1.2 * Math.abs(pl(x, .9, 0))) return null; return y > 26 ? ['ma', .52 - x * .016 + pl(y, .5, x * .2) * .06, 0] : ['az', .5 - x * .01 + pl(x, .9, y * .02) * .24, 0]; }), .6);
  /* el pecho: aquí entra la tinta del tronco */
  P.parte(q => q.forma((x, y) => y > 36 && Math.abs(x) < 2 + (y - 36) * .52 ? ['E', .66 - x * .028 + pl(x, .7, y * .16) * .06, clamp((y - 36) / 30)] : null), .8); P.raya([[0, 62], [.6, 52], [0, 38]], .4); P.raya([[-7, 58], [-3, 54]], .4); P.raya([[7, 57], [3.4, 52]], .4);
  /* las correas, el cinto y las bolsas */
  for (const s of [-1, 1]) P.parte(q => q.forma(viaTubo([[s * 3.4, 40, 1.5], [s * 11.4, 28, 1.5]], 'co', { luz: .7 })), .7);
  P.parte(q => q.forma((x, y) => y > 22 && y < 27.5 && Math.abs(x) < 14.4 ? ['az', .34 + (y - 22) * .06, 0] : null), .8); P.parte(q => q.forma((x, y) => Math.abs(y - 24.8) < 2.6 && Math.abs(x) < 3.2 && !(Math.abs(y - 24.8) < 1 && Math.abs(x) < 1.5) ? ['pl', .86 - x * .08 - (24.8 - y) * .05, 0] : null), .8);
  P.parte(q => q.forma((x, y) => { const u = (x + 10.4) / 5, v = (y - 16) / 6.4; return Math.pow(Math.abs(u), 2.6) + Math.pow(Math.abs(v), 2.6) < 1 ? ['co', .66 - u * .24 + v * .2, 0] : null; }), .8); P.raya([[-15, 18.6], [-10.4, 17], [-6, 18.6]], .8);
  P.parte(q => q.forma((x, y) => { const u = (x - 11.4) / 5.6, v = (y - 13) / 8.6; return Math.hypot(u, v * (v > 0 ? 1.1 : .96)) < 1 ? ['mo', .6 - u * .22 + v * .24, 0] : null; }), .8); P.raya([[7.4, 20], [11.4, 18.6], [15.4, 20]], .85);
  /* la esclavina: los hombros y el cuello de la capucha (hasta aquí llega el encuadre) */
  P.parte(q => q.forma((x, y) => { const a = Math.abs(x), b = 50 + Math.max(0, 17 - a) * 1.1 + 1.3 * Math.abs(pl(x, .55, 0)); return y > b && a < W_(y, [[70, 19], [60, 24], [50, 27.5]]) ? ['az', .56 - x * .012 + pl(x, .5, y * .1) * .13, 0] : null; }), .85);
  VIA_PZ.set(key, q = P.acaba(T_)); return q;
}

/* ---------- LOS HUESOS ---------- */
/* matriz de una pieza que va de A (su articulación) a B; f: hacia dónde da la cara */
function viaEje(A, B, f = [0, .25, -1]) { const Y = v3.uni(v3.menos(A, B)); let Z = v3.mas(v3.por(f, -1), Y, v3.punto(f, Y)); if (v3.largo(Z) < 1e-3) Z = v3.mas([0, 0, 1], Y, -Y[2]); Z = v3.uni(Z); const X = v3.cruz(Y, Z); return new Float32Array([X[0], X[1], X[2], 0, Y[0], Y[1], Y[2], 0, Z[0], Z[1], Z[2], 0, A[0], A[1], A[2], 1]); }
/* codo o rodilla: de S a W con dos huesos a y b, doblando hacia polo → [codo, muñeca (recogida si no llega)] */
function viaIK(S, W_, a, b, polo) { const d = v3.menos(W_, S), L0_ = v3.largo(d) || 1e-3, u = v3.por(d, 1 / L0_), L = Math.min(L0_, a + b - .05), x = (a * a - b * b + L * L) / (2 * L), h = Math.sqrt(Math.max(0, a * a - x * x)); let p = v3.mas(polo, u, -v3.punto(polo, u)); p = v3.uni(p); return [v3.mas(v3.mas(S, u, x), p, h), v3.mas(S, u, L)]; }

/* el cuerpo de frente, partido: lo de arriba de la túnica y los picos de la capa que llegan al suelo */
const VIA_CUER = new WeakMap(), VIA_FALDA = 36.4;
function viaCuerpo(t, cara, tinta) {
  const q = skiQ(t, { vista: 'frente', lazo: 0, tinta, ...cara }); let r = VIA_CUER.get(q); if (r) return r; const f = Math.round(q.pie[1] - VIA_FALDA / q.cell), w = q.c.width, a = mk(w, f), b = mk(w, q.c.height - f); a.getContext('2d').drawImage(q.c, 0, 0); const g = b.getContext('2d'); g.drawImage(q.c, 0, -f); g.clearRect(q.pie[0] - 9, 0, 17, b.height);
  r = { alto: { c: a, cell: q.cell, pie: [q.pie[0], f], caja: [q.caja[0], 0, q.caja[2], q.caja[3] - VIA_FALDA], p: {} }, picos: { c: b, cell: q.cell, pie: [q.pie[0], 0], caja: [q.caja[0], -VIA_FALDA, q.caja[2], 0], p: {} } }; VIA_CUER.set(q, r); return r;
}

EXTRA_D.push((E, t, R_, mete, D) => ({
  /* EL MUÑECO: SKI de frente con los brazos y las piernas articulados. Medidas en cm desde el punto del suelo donde se sienta (x −: SU derecha, y −z: hacia la cámara).
     o: en, giro, cerca (true: dibujado fino y SIN cabeza, para el primer plano), tinta, cara: { anim…, i… } (cuadro de skiQ de frente), pD, pI (0 de pie … 1 doblada), inclina, ladea (grados),
        mD, mI: muñecas [x, y, z] · dD, dI: hacia dónde cuelgan las manos · gD, gI: gesto (VIA_GESTOS) · poloD, poloI: hacia dónde va el codo
     → { q, m, punto('manoD' | 'manoI' | 'codoD' | 'hombroD' | 'cabeza' | [x, y, z]) } */
  viaMuneco(o = {}) {
    const e = o.en.length === 2 ? [o.en[0], o.y ?? 0, o.en[1]] : o.en, B0 = m4.pon({ en: e, giro: (o.fijo ? 0 : giroPapel(e, { abanico: o.abanico ?? 16 })) + (o.giro || 0), esc: o.esc }), T_ = { brD: 1, brI: 1, piD: 1, piI: 1, tro: 1, cab: 1, ...(o.tinta === false ? {} : o.tinta || tintaSK(t)) }, cell = o.cerca ? o.cell || 1 : 2.6, uD = o.pD ?? 1, uI = o.pI ?? 1, id = o.id || 'ski', P = {};
    const pon = (q, m, n, gr = 1.5) => mete(lamina(q, { grosor: gr }), m4.mul(B0, m), id);
    /* las caderas: primero baja un lado, luego los dos */
    const hI = lerp(VIA_FALDA, 1.2, uI), hD = lerp(VIA_FALDA, hI - 10 * (1 - uI), uD), y = (hI + hD) / 2, al = Math.atan2(hI - hD, 22) / RAD, C = m4.mul(m4.pon({ en: [0, y, 0], alabeo: al + (o.ladea || 0) }), m4.pon({ inclina: (o.inclina || 0) })), enC = p => m4.pto(C, p);
    if (o.cerca) pon(viaTorso(cell, T_.tro), C, 'torso', 2); else { const K_ = viaCuerpo(t, o.cara || { anim: 'viaSinBrazos', i: 5 }, T_); pon(K_.alto, C, 'cuerpo', 2.2); const cae = Math.acos(clamp((y - .6) / VIA_FALDA)) / RAD; pon(K_.picos, m4.pon({ en: [0, y + .2, 1.4], alabeo: al * .4, inclina: cae }), 'picos', 1); P.cabeza = enC([0, 92, 0]); P.cara = enC([0, 86, -2]); }
    /* las piernas: el pie se queda, la rodilla se dobla hacia delante; al caer las dos, resbalan hasta quedar planas */
    for (const [k, s, u, x] of [['D', -1, uD, -11.6], ['I', 1, uI, 9.8]]) { const cad = enC([x, 0, -1.6]), v = uI, pie = [x + s * 5.5 * v, lerp(0, .9, v), -1.6 - 35.5 * Math.pow(v, .8)], polo = [s * lerp(.9, .12, v), lerp(0, 1, v), lerp(-.6, -.25, v)], [ro, to] = viaIK(cad, pie, VIA_L.muslo, VIA_L.pantorrilla, polo), T1 = T_['pi' + k], f = [0, lerp(.1, 1, v), lerp(-1, -.35, v)]; if (v > .5) { ro[1] = Math.max(ro[1], 1.6); }
      pon(viaParte('pantorrilla', { cell, tinta: T1 }), viaEje(ro, to, f), 'pi'); pon(viaParte('muslo', { cell, tinta: T1 }), m4.mul(viaEje(cad, ro, f), m4.pon({ en: [0, 0, -.8] })), 'mu'); P['rodilla' + k] = ro; P['pie' + k] = to; }
    /* los brazos */
    for (const [k, s, x] of [['D', -1, -21.5], ['I', 1, 21.5]]) { const S = enC([x, 53, -3.2]), W0 = o['m' + k] || [s * 24, 18, -9], [co, mu] = viaIK(S, W0, VIA_L.alto, VIA_L.bajo, o['polo' + k] || [s * .7, -.6, -.25]), fr = [s * -.1, .3, -1], di = v3.uni(o['d' + k] || v3.menos(mu, co)), T1 = T_['br' + k], g = o['g' + k] || 'suelta', dz = k === 'I' ? -1.2 : 0;
      const alto = viaParte('alto' + k, { cell, tinta: T1 }), bajo = viaParte('bajo' + k, { cell, tinta: T1 }), mano = viaParte('mano', { cell, tinta: T1, lado: k, gesto: g, esp: o['e' + k] });
      pon(alto, viaEje(S, co, fr), 'al', 1.3); pon(bajo, m4.mul(viaEje(co, mu, fr), m4.pon({ en: [0, 0, -1.1 + dz * .4] })), 'ba', 1.3); pon(mano, m4.mul(viaEje(mu, v3.mas(mu, di, 12), o['f' + k] || fr), m4.pon({ en: [0, 0, -2.3 + dz] })), 'ma', 1.2);
      P['hombro' + k] = S; P['codo' + k] = co; P['muneca' + k] = mu; P['mano' + k] = v3.mas(mu, di, 7); P['dedos' + k] = v3.mas(mu, di, 14); }
    P.mano = P.manoD; P.pecho = enC([0, 46, -2]); P.asiento = enC([0, 0, 0]); const alto = o.cerca ? 60 : 118, Bx = cajaPor([-34, 0, -36, 34, y + alto - 14, 6], B0); R_.actores.push({ id, quien: 'ski', en: e, giro: 0, alto: y + alto, B: Bx, vuela: true });
    return { m: B0, p: P, punto: n => m4.pto(B0, Array.isArray(n) ? n : P[n] || [0, 40, 0]) };
  },
}));
/* ---------- 4 · EN BLANCO: la pierna, la otra, y el brazo. Todo sigue las marcas de SKBCO ----------
   D.viaBlanco({ en, cerca }): desde SKBCO.dobla hasta el final. Hace solo: se le dobla la pierna derecha, luego la izquierda, se queda sentado (dobla) · se mira el brazo y lo toca (brazo, musica, nolonoto) · lo coge por la muñeca, lo levanta y lo suelta (levanta)
   · quieto (silencio, cola, echan) · con la tinta de vuelta lo levanta él solo y mueve los dedos (dedos). Los instantes finos, en viaTiemposBco() (y en TMK.via) */
const viaTiemposBco = unaVez(() => { const B = SKBCO, L = B.levanta, T_ = { dobla1: B.dobla, dobla2: B.dobla + .8, sentado: B.dobla + 1.35, mira: B.brazo + .3, toca: B.brazo + 1.9, coge: L + .5, arriba: L + 1.55, suelta: L + 2.02, cae: L + 2.66, bajaIzq: B.nadaescrito + 2.6, solo: B.dedos - .75, dedos: B.dedos + .25 }; return T_; });
TMK.via = viaTiemposBco();   // la música los lee al cargar
const VIA_R0 = [-9.5, 15.6, -19], VIA_RL = [23, 15.5, -19];
function viaPoseBco(t) {
  const Q = viaTiemposBco(), B = SKBCO, s1 = t - Q.dobla1, s2 = t - Q.dobla2, pD = s1 < 0 ? 0 : sm(clamp(s1 / .3)), pI = s2 < 0 ? 0 : clamp(Math.pow(clamp(s2 / .42), 1.7));
  const cae = t - Q.cae, tiron = en01(t, Q.coge + .2, Q.arriba), o = { pD, pI, inclina: -(5 + 4 * en01(t, B.noherida, B.brazo)) * pI + Math.sin(t * 1.5) * .35 * pI, ladea: -3.4 * tiron * (t < Q.suelta ? 1 : clamp(1 - (t - Q.suelta) / .4)) + (cae > 0 ? 1.1 * Math.exp(-4 * cae) * Math.cos(9 * cae) : 0), gD: 'suelta', gI: 'suelta', cara: { anim: 'viaSinBrazos', i: 0 } };
  /* EL BRAZO DERECHO: no hace nada. Cuelga, lo llevan, y cae */
  const R0 = VIA_R0, U = [2, 47, -23], R1 = [-10.5, 15.4, -19.5]; let mD = claves(t, [[Q.dobla1 - .05, [-55, 96, -5]], [Q.dobla1 + .3, [-48, 78, -7]], [Q.dobla2, [-46, 84, -7]], [Q.dobla2 + .42, [-24, 34, -15]], [Q.dobla2 + .75, R0], [Q.coge, R0], [Q.arriba, U], [Q.suelta, [2.6, 46.6, -23]]]), dD = claves(t, [[Q.dobla2, [-.6, .2, -.1]], [Q.dobla2 + .5, [.1, -.9, -.4]], [Q.dobla2 + .85, [.2, -.5, -.84]], [Q.coge, [.2, -.5, -.84]], [Q.coge + .45, [.05, -.98, -.2]], [Q.arriba, [.1, -.97, -.24]], [Q.suelta, [.05, -.98, -.2]]]);
  if (t > Q.suelta) { const s = t - Q.suelta, T_ = Q.cae - Q.suelta, k = clamp(s / T_), p = k < .66 ? Math.pow(k / .66, 2) * .84 : .84 + .16 * (1 - Math.pow(1 - (k - .66) / .34, 2)); mD = v3.mez(U, R1, p); mD[2] -= 5 * Math.sin(PI * p); mD[0] += 2.4 * Math.sin(PI * Math.min(1, p * 1.1));
    /* la mano llega un poco después que el brazo, como la punta de una tira de papel, y se queda */
    const r = clamp((s - .06) / T_), f = s - T_, sube = r < 1 ? Math.sin(PI * Math.min(1, r * .9)) : 0, cola = f > -.1 ? Math.exp(-7 * Math.max(0, f + .1)) * .55 : 0; dD = v3.uni([lerp(.05, .2, p), lerp(-.98, -.5, p) + 1.05 * Math.max(sube * .8, cola), -.2 - .64 * p]); }
  let gD = 'suelta';
  /* LA IZQUIERDA: es suya, y es la única que hace algo */
  const [codo, mu] = viaIK([-21.5, 53, -10], mD, VIA_L.alto, VIA_L.bajo, [-.7, -.6, -.25]), sobre = c => c <= 1 ? v3.mez(codo, mu, c) : mu;
  const roce = claves(t, [[Q.toca - .3, .12], [Q.toca, .12], [Q.toca + 1.5, .86], [B.nolonoto - .15, .5], [B.nolonoto + 1.2, .42], [Q.coge - .1, .97]]), dI = claves(t, [[Q.sentado, [.1, -.5, -.86]], [Q.toca - 1, [.1, -.5, -.86]], [Q.toca - .2, [-.93, -.3, -.18]], [Q.coge, [-.93, -.22, -.18]], [Q.arriba, [-.94, -.02, -.12]], [Q.suelta, [-.94, -.02, -.12]], [Q.suelta + .3, [-.8, .5, -.62]], [Q.bajaIzq, [-.78, .5, -.62]], [Q.bajaIzq + 1.3, [.1, -.5, -.86]]]);
  const en = v3.mas(v3.mas(sobre(roce), v3.uni(dI), -8.6), [0, 1.6, -4.6]), L0_ = VIA_RL, k1 = en01(t, Q.toca - 1.1, Q.toca); let mI = claves(t, [[Q.dobla1 - .05, [55, 100, -5]], [Q.dobla1 + .3, [52, 104, -7]], [Q.dobla2, [50, 92, -7]], [Q.dobla2 + .45, [40, 26, -10]], [Q.dobla2 + .9, L0_]]);
  if (t > Q.toca - 1.1) { mI = v3.mez(L0_, en, k1); mI[1] += 7 * Math.sin(PI * k1); } if (t > Q.suelta) { const A = [mI, [21, 45, -27], L0_], a = clamp((t - Q.suelta) / .34), b = en01(t, Q.bajaIzq, Q.bajaIzq + 1.4), H = v3.mas(v3.mas(U, v3.uni(dI), -8.6), [0, 1.6, -4.6]); mI = v3.mez(v3.mez(H, A[1], 1 - Math.pow(1 - a, 3)), L0_, b); }
  const gI = t < Q.dobla2 + .5 ? 'abierta' : t < Q.toca - .7 ? 'suelta' : t < Q.coge ? 'toca' : t < Q.suelta ? 'coge' : t < Q.bajaIzq + .8 ? 'abierta' : 'suelta'; if (t < Q.dobla2 + .3) gD = 'abierta';
  /* con la tinta de vuelta: lo levanta él, y los dedos, de uno en uno */
  if (t > Q.solo) { const a = en01(t, Q.solo, Q.solo + .7), b = en01(t, B.c49E, B.c49E + 1); mD = v3.mez(v3.mez(R1, [-37, 41, -21], a), R0, b); mD[2] -= 8 * Math.sin(PI * a); dD = v3.uni(v3.mez(v3.mez([.2, -.5, -.84], [-.2, 1, -.3], a), [.2, -.5, -.84], b)); const s = t - Q.dedos, n = Math.floor(s / .19); gD = a < .5 ? 'suelta' : b > .5 ? 'suelta' : s < 0 ? 'abierta' : n < 8 ? ['dedo3', 'abierta', 'dedo2', 'abierta', 'dedo1', 'abierta', 'dedo0', 'abierta'][n] : (n - 8) % 6 < 2 && n < 20 ? 'cerrada' : 'abierta'; }
  /* la cara (el cuadro de viaSinBrazos): alarma · se mira · parpadea · triste … */
  const c = o.cara, parp = (t * .31) % 1 < .045; c.i = t < Q.dobla1 ? 6 : t < Q.sentado + .4 ? 0 : t < B.noherida ? 1 : t < B.noheridaE ? 5 : t < B.nadaescrito + 1.6 ? 2 : t < B.nadaescritoE ? 4 : t < B.plic + .3 ? 2 : t < B.echan ? 5 : t < B.secante ? 1 : t < Q.solo ? 5 : t < B.c49 ? 2 : 7; if (parp && c.i && c.i !== 6) c.i = 3;
  return { ...o, mD, mI, dD, dI, gD, gI };
}
/* los encuadres probados del momento, para un SKI sentado en [x, z]: viaCamBco('medio' | 'cerca' | 'brazo' | 'mano' | 'dedos' | 'planta', [x, z], u). Con cerca, brazo, mano y dedos hay que pedir D.viaBlanco({ cerca: true }): no hay cabeza que enseñar */
function viaCamBco(n, [x, z] = [0, 200], u = 0) { const c = { medio: { ojo: [-46, 96, -330], mira: [2, 50, 0], fov: 25 }, cerca: { ojo: [-30 + 6 * u, 70 - 4 * u, -192 + 12 * u], mira: [1, 33, -12], fov: 19 }, brazo: { ojo: [-58, 76 - 6 * u, -150], mira: [-3, 24, -16], fov: 17 }, mano: { ojo: [-34, 88, -92 + 8 * u], mira: [-3, 9, -22], fov: 21 }, dedos: { ojo: [-50, 78, -188], mira: [-16, 38, -14], fov: 19 }, planta: { ojo: [-30, 310, -190], mira: [0, 10, -10], fov: 25 } }[n]; return { ojo: [c.ojo[0] + x, c.ojo[1], c.ojo[2] + z], mira: [c.mira[0] + x, c.mira[1], c.mira[2] + z], fov: c.fov }; }
EXTRA_D.push((E, t, R_, mete, D) => ({ viaBlanco(o = {}) { return D.viaMuneco({ ...viaPoseBco(t), ...o }); } }));
/* ---------- 5 · LA CARETA Y SU GOMA ----------
   D.viaGoma(R, { vista, u, hacia }): la goma de la careta, por detrás. R: lo que devuelve viaSki (vista 'espalda' o 'lado'). u: 0 en su sitio … 1 estirada hasta hacia [x, y, z] (de serie, viaGomaU(t): un confeti tira en SKRET.goma y la suelta en SKRET.plas). hacia: el punto del mundo donde está quien tira. → [x, y, z] del pellizco (para ponerle la mano) */
const viaGomaU = (t, a = SKRET.goma + .25, b = SKRET.plas) => t < a ? 0 : t < b ? sm(clamp((t - a) / (b - a - .35))) * (1 - .04 * Math.max(0, Math.sin(t * 9))) : -.3 * Math.exp(-6.5 * (t - b)) * Math.sin(46 * (t - b) + .5);
/* las runas de la careta, para la opción runas de viaSki: viaRunas(t, a, z) → se encienden en a (parpadean y suben) y se apagan en z. 0…1, a octavos (cada valor es un recorte guardado): hasta .4 solo la frente; de .5 a 1, frente y mejillas. MÁS DE 1 enciende la careta entera (es lo del capítulo 5): aquí no */
const viaRunas = (t, a, z = a + 3) => { if (t < a || t > z + .6) return 0; const s = t - a, f = z + .6 - t, v = s < .5 ? (Math.floor(s * 14) % 2 ? .25 : .5) : s < .7 ? .4 : f < .3 ? .15 : f < .6 ? .35 : .85 + .1 * Math.sin(s * 5); return Math.round(v * 8) / 8; };
const viaCinta = unaVez(() => { const P = new Px(3, 12); for (let y = 0; y < 12; y++) for (let x = 0; x < 3; x++) P.pon(x, y, [[236, 226, 206], [206, 192, 168], [160, 142, 122]][x]); return P.acaba(1, [1.5, 0]); });
const viaPuntoGoma = { espalda: { a: [-25, 116], b: [27, 116], c: [1, 112] }, lado: { a: [-35, 111], b: [4, 114], c: [-35, 111] } };
EXTRA_D.push((E, t, R_, mete, D) => ({
  /* una cinta de papel (o de goma) entre dos puntos */
  viaTira(A, B, o = {}) { const L = v3.largo(v3.menos(B, A)) || .1; mete(lamina(o.q || viaCinta(), { grosor: .7, sombra: false }), m4.mul(viaEje(A, B, o.f), m4.pon({ esc: [o.ancho ?? 1, L / 12, 1] })), 'goma'); },
  viaGoma(R, o = {}) {
    const V = viaPuntoGoma[o.vista || 'espalda'], u = o.u ?? viaGomaU(t), P = p => R.punto([p[0], p[1], -2.4]), a = P(V.a), b = P(V.b), c0 = P(V.c), h = o.hacia || v3.mas(c0, o.vista === 'lado' ? [-44, -8, -14] : [7, -24, -44]), c = u >= 0 ? v3.mez(c0, h, u) : v3.mas(c0, [0, 26 * u, 0]), an = 1 - .45 * clamp(u);
    if (o.vista === 'lado') { /* de perfil: rodea la capucha; se tira de ella por la nuca */ D.viaTira(b, a, { ancho: an }); if (u > .02) for (const s of [0, 1]) D.viaTira(v3.mas(a, [0, s * -3, 0]), c, { ancho: an * .8 }); return c; }
    /* el pellizco: dos dedos de ancho */ const d = 2.4 * (1 - clamp(u)) * 4 + 1.6, c1 = [c[0] - d, c[1], c[2]], c2 = [c[0] + d, c[1], c[2]]; D.viaTira(a, c1, { ancho: an }); D.viaTira(c1, c2, { ancho: an }); D.viaTira(b, c2, { ancho: an }); return c;
  },
}));
/* ---------- 6 · BRUSCA (127 cm con los cuernos) y LA PELUSA ----------
   D.viaBrusca({ pos, en, giro (−90 mira a la derecha; 90, a la izquierda), anda, rec… }): → lo de D.persona, y punto('boca')
     quieta · anda · mira (a la cámara) · huele (la nariz en el suelo) · mastica · digna · ofendida · asiente · tumbada (dormita) · sentada · empuja
     come (con t0: muerde una hoja escrita que tiene delante a la altura de la boca y se la come) · muerdeBorde (la cabeza en el suelo, tira hacia atrás: SKTEC.muerde) · cuelga (de los dientes: en = el punto que muerde [x, y, z]; el cuerpo cae: SKTEC.sube) · muerdeCapa (alarga el cuello, da un bocado cada vez que toca, viaMordida.L(), y entre uno y otro mastica: SKSOL) · techo (quieta como una mesa) */
const VIA_BRUSCA = { quieta: ['reposo'], anda: ['andar'], mira: ['mirar', [2]], huele: ['olfatea'], mastica: ['masticar'], digna: ['digna'], ofendida: ['ofendida'], asiente: ['asiente'], tumbada: ['lumbre', [8, 9, 10, 11, 12, 11, 10, 9]], sentada: ['lumbre', [0, 1, 2, 3, 4, 5, 6, 7]], empuja: ['empuja'], come: ['comeParte'], muerdeBorde: ['tira'], cuelga: ['muerdeSoga', [2]], muerdeCapa: ['estira', [0, 1, 2, 3, 2]], techo: ['reposo', [0]] };
/* la pieza y su boca (en cm desde los pies, como está dibujada: mirando a la derecha) */
const VIA_BOCAB = new Map();
/* si el cuadro no dice dónde tiene la boca: la punta del hocico (lo más a la derecha del dibujo por encima de las pezuñas), un poco hacia dentro */
function viaHocico(q) { const w = q.c.width, h = q.c.height, d = q.c.getContext('2d').getImageData(0, 0, w, h).data; let X = 0, Y = 0, n = 0; for (let x = w - 1; x >= 0 && !n; x--) for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 99) { X = x; Y += y; n++; } return [(X - 1 - q.pie[0]) * q.cell, (q.pie[1] - Y / Math.max(1, n) - 1) * q.cell]; }
function viaBruscaQ(t, pos, o = {}) {
  const F = VIA_BRUSCA[pos]; if (!F) throw new Error(`viaBrusca: no hay postura «${pos}» (hay: ${Object.keys(VIA_BRUSCA).join(', ')})`); const [an, fijos] = F, L = REP_ANIM_SK.brusca[an], n = fijos ? fijos.length : L.length, T_ = o.s || REP_ANIM_T_SK.brusca[an] || .2, av = (REP_AVANCE_SK.brusca || {})[an], una = pos === 'come' && o.t0 !== undefined;
  let k = o.i !== undefined ? o.i : o.anda && av ? Math.floor((o.rec || 0) / (av * ELENCO.brusca.cell)) : Math.floor(Math.max(0, t - (o.t0 ?? 0)) / T_ + 1e-4); k = una ? Math.min(n - 1, k) : ((k % n) + n) % n; const f = { anim: an, i: fijos ? fijos[k] : k }, q = cuadro('brusca', f), key = an + f.i;
  if (!VIA_BOCAB.has(key)) { const g = ELENCO.brusca.frame(f), b = g.boca; VIA_BOCAB.set(key, b ? [(b[0] + (g.ox || 0) + 1 - q.pie[0]) * q.cell, (q.pie[1] - b[1] - (g.oy || 0) - 1) * q.cell] : viaHocico(q)); } if (!q.p) q.p = { boca: VIA_BOCAB.get(key), lomo: [-20, 88] }; return q;
}
EXTRA_D.push((E, t, R_, mete, D) => ({
  viaBrusca(o = {}) {
    const { pos: p1, i, t0, s, ...r } = o, bo = p1 === 'muerdeCapa' ? viaMordida.L().find(a => t < a + .25) : 0, p0 = p1 === 'muerdeCapa' && !(bo && t > bo - .7) ? 'mastica' : p1, pos = o.anda ? 'anda' : p0 || 'quieta', q = viaBruscaQ(t, pos, pos === 'muerdeCapa' ? { i: t < bo - .5 ? 0 : t < bo - .35 ? 1 : t < bo ? 2 : 3 } : o), h = Math.sin((r.giro ?? -90) * RAD) > .2 ? -1 : 1, id = o.id || 'brusca'; let x = 0, al = 0;
    if (pos === 'muerdeBorde') { const f = (t - (t0 ?? 0)) * 5.2; x = -3.2 * Math.max(0, Math.sin(f)) * h; al = -1.6 * Math.max(0, Math.sin(f)); } else if (pos === 'muerdeCapa') x = (t < bo ? 4 * sm(clamp((t - bo + .5) / .4)) : 4 - 9 * clamp((t - bo) / .1)) * h;
    if (pos === 'cuelga') { /* en: lo que muerde; el cuerpo cae y se balancea */ const A = o.en.length === 2 ? [o.en[0], o.y ?? 150, o.en[1]] : o.en, b = q.p.boca, B = m4.mul(m4.mul(m4.pon({ en: A, alabeo: h * ((o.cae ?? 58) + Math.sin(t * 2.6) * 5) + (o.alabeo || 0), inclina: o.inclina }), m4.pon({ esc: [h, 1, 1] })), m4.pon({ en: [-b[0], -b[1], 0] })), P = D.persona(id, q, { en: [0, 0, 0], fijo: true, base: B, vuela: true, quien: 'brusca' }); return { ...P, boca: A }; }
    const e = r.en.length === 2 ? [r.en[0] + x, r.en[1]] : [r.en[0] + x, r.en[1], r.en[2]], P = D.persona(id, q, { giro: -90, ...r, en: e, alabeo: (r.alabeo || 0) + al * h, quien: 'brusca' }); return { ...P, boca: P.punto('boca') };
  },
  /* LA PELUSA (30 cm): tres capas de pelo una detrás de otra, con el borde deshecho: es lo único blando de la película. o: en, tam (1 = 30 cm de alto), mira (−1 | 0 | 1), ojos ('a' | 'c' | 's' de susto; parpadea sola), pos: 'quieta' | 'anda' (a botes: da tú el camino) | 'susto' (o.t0), sq (−1 estirada … 1 aplastada), sopla (el viento le peina el pelo, −1…1), rueda (grados: rodando) → { punto: [x, y, z] (la coronilla) } */
  viaPelusa(o = {}) {
    const k = o.tam ?? 1, e = o.en.length === 2 ? [o.en[0], o.y ?? 0, o.en[1]] : [...o.en], s = t - (o.t0 ?? 0), an = o.pos || 'quieta', g = giroPapel(e, { abanico: 60 }); let sq = o.sq ?? Math.sin(t * 2.1) * .12, ojos = o.ojos, erizo = 0;
    if (an === 'anda') { const f = (((o.rec !== undefined ? o.rec / 34 : s * 2.6) % 1) + 1) % 1; e[1] += Math.sin(f * PI) * 8 * k; sq = f < .12 || f > .9 ? .9 : f < .5 ? -.6 : -.1; } else if (an === 'susto' && s >= 0) { e[1] += Math.sin(clamp(s / .36) * PI) * 13 * k; sq = s < .1 ? -.8 : s > .34 && s < .46 ? .9 : 0; if (s < 1.2) { ojos = ojos || 's'; erizo = 1; } }
    if (!ojos) ojos = (t * .29) % 1 < .05 ? 'c' : 'a'; const f = Math.floor(t * 5) % 4, viento = Math.round(clamp(o.sopla ?? Math.sin(t * .9) * .4, -1, 1) * 2), id = o.id || 'pelusa';
    const ro = o.rueda || 0, rh = 15 * k, rx = rh * Math.sin(ro * RAD), ry = rh * (1 - Math.cos(ro * RAD)); /* rueda: grados que lleva girados, como una planta del desierto (+ hacia la izquierda) */
    const M = (z, a, dy = 0) => m4.pon({ en: [e[0] + rx - Math.sin(g * RAD) * z * -1, e[1] + ry + dy, e[2] + Math.cos(g * RAD) * z], giro: g, alabeo: a + ro, esc: [k * (1 + .16 * sq), k * (1 - .16 * sq), k] }); mete(lamina(viaPelo(0, f, erizo, viento), { grosor: .4, sombra: false }), M(4.5, 3 * Math.sin(t * 1.3)), id); mete(lamina(viaPelo(1, f + 1, erizo, viento), { grosor: .4 }), M(0, 0), id); mete(lamina(viaPelo(2, f + 2, erizo, viento, ojos, o.mira ?? 0), { grosor: .4, sombra: false }), M(-4.5, -2 * Math.sin(t * 1.3), .6), id);
    R_.actores.push({ id, quien: 'pelusa', en: e, giro: 0, alto: 30 * k, B: [e[0] - 17 * k, e[1], e[2] - 6, e[0] + 17 * k, e[1] + 31 * k, e[2] + 6], vuela: true }); return { punto: [e[0], e[1] + 28 * k * (1 - .16 * sq), e[2]] };
  },
}));
/* una capa de pelo: capa 0 la de atrás (oscura y larga), 1 el bulto, 2 la de delante, con los ojos */
const VIA_PELOS = new Map();
function viaPelo(capa, fase, erizo, viento, ojos = '', mira = 0) {
  const key = [capa, fase % 4, erizo, viento, ojos, mira].join(); let q = VIA_PELOS.get(key); if (q) return q; const cell = .9, w = 46, h = 42, P = new Px(w, h), cx = w / 2, cy = h - 16.5, R = [[72, 66, 84], [104, 98, 116], [140, 133, 150], [174, 167, 182], [205, 199, 210], [230, 225, 232]], r0 = [12.6, 12.4, 9.8][capa], n = [120, 190, 120][capa], pon = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (y < h - 1 || capa === 1) P.pon(x, Math.min(h - 1, y), R[clamp(Math.round(c), 0, 5)]); };
  if (capa < 2) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (x + .5 - cx) / r0, dy = (y + .5 - cy) / r0, d = Math.hypot(dx, dy); if (d < 1) pon(x, y, (capa ? 2.5 : 1.2) - dy * 1.5 - dx * .7 + (hsh(x, y) - .5) * 1.5); }
  for (let i = 0; i < n; i++) { const a = hsh(i, capa + 3) * TAU, r = r0 * (capa === 2 ? Math.sqrt(hsh(i, 9)) * .9 : .7 + hsh(i, 9) * .32), L = (3 + hsh(i, 12) * 3.6) * (1 + erizo * .7), v = viento * .16 + Math.sin(fase * PI / 2 + i) * .13 - erizo * 0, x0 = cx + Math.cos(a) * r, y0 = cy + Math.sin(a) * r, luz = -Math.sin(a) * 1.3 - Math.cos(a) * .7; let x = x0, y = y0, b = a; for (let s = 0; s < L; s += .8) { b += (v + (hsh(i, 21) - .5) * .3) * .5 + (erizo ? 0 : .05 * Math.cos(a)); x += Math.cos(b) * .8; y += Math.sin(b) * .8; if (y > h - 1) break; if (s > L * .7 && hsh(i, s * 10 | 0) < .35) continue; pon(x, y, (capa === 0 ? 1.4 : capa === 1 ? 2.8 : 3.4) + luz * (capa === 2 ? .8 : 1) + s / L * .8); } }
  if (ojos) for (const s of [-1, 1]) { const ex = Math.round(cx + s * 4.6 + mira * 2.4), ey = Math.round(cy - 1.5), rr = ojos === 's' ? 3.4 : 2.6; if (ojos === 'c') { P.linea(ex - 2, ey, ex + 2, ey, [54, 48, 66]); P.pon(ex - 3, ey - 1, [54, 48, 66]); P.pon(ex + 3, ey - 1, [54, 48, 66]); continue; } for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d <= rr + 1 && d > rr) P.pon(ex + x, ey + y, [58, 52, 72]); else if (d <= rr) P.pon(ex + x, ey + y, Math.hypot(x - mira * .8, y - .3) < (ojos === 's' ? 1 : 1.5) ? [38, 30, 48] : [255, 250, 230]); } P.pon(ex - 1, ey - 1, [255, 255, 255]); }
  q = P.acaba(cell, [cx, h]); VIA_PELOS.set(key, q); return q;
}
/* ---------- 7 · PLIEGO, UNA CAJA DE CARTÓN DE VERDAD (74 × 56 de planta, 70 de alto; la pluma sube a 92) ----------
   D.viaPliego({ en, giro (0 de frente · 90 a la izquierda · −90 a la derecha), anda, rec… (vale …ruta(t, …)) , … }) → { m, punto('boca' | 'ojos' | 'punta' (de la lengua) | 'pluma' | 'tapa' | [x, y, z]), quien 'pliego' }
     giro     se gira de verdad. De serie no pasa de ±54° para que se le vea la cara (a la derecha enseña ESTE LADO ARRIBA, con la flecha hacia abajo; a la izquierda, FRÁGIL); real: true lo deja girar entero (sobre sí mismo, de espaldas)
     tapa     0 cerrada … 1 de par en par (62°). De serie, un dedo abierta, y habla solo cuando salen sus letras. boca: 0…1 lo mismo a mano · cierra: true (muda y cerrada)
     ojos     'neutro' 'abajo' 'arriba' 'izq' 'der' (de la pantalla) 'cierra' 'susto' 'feliz' 'triste' 'pedante' (parpadea sola)
     lengua   0…1: la lengua de papel con el contrato: sale, cuelga y se estira por el suelo (92 cm) · hacia: [x, y, z] del mundo: se la tiende a alguien y la punta cuelga ahí 36 cm, con la letra a la vista (lengua 1 = tendida del todo) · escrito: false (en blanco)
     mojado   0…1: se le corre la letra (la de la caja y la del contrato) y el cartón se oscurece desde abajo
     pluma    false, o { en: [x, y, z] (desde los pies), alabeo } si se le cae · tiembla 0…1 · aplasta −1…1 · inclina, alabeo: volcado · y */
const VIA_PLI = { w: 74, d: 56, y0: 4, y1: 50, h: 20 }, VIA_KRAFT = [[122, 84, 56], [150, 106, 70], [174, 128, 86], [194, 148, 102], [212, 168, 120], [228, 188, 142]], VIA_ORO = [[134, 88, 38], [186, 128, 52], [224, 170, 76], [246, 206, 118]], VIA_GRANA = [[46, 14, 30], [66, 20, 38], [92, 30, 48], [122, 46, 60]], VIA_CREMA = [[196, 178, 150], [226, 212, 184], [246, 238, 216]];
const viaKraft = (P, w, h, l = 3) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = l + Math.sin(x * 1.57) * .16 + (hsh(x >> 1, y >> 2) - .5) * .55 + (hsh(x, y) - .5) * .4 + (y < 2 ? .7 : 0) - (y > h - 3 ? .7 : 0) + (x < 1 ? .5 : x > w - 2 ? -.6 : 0); P.pon(x, y, VIA_KRAFT[clamp(Math.round(v), 0, 5)]); } };
const viaEsquina = (P, x, y, sx, sy, n = 10) => { for (let j = 0; j < n; j++) for (let i = 0; i < n - j; i++) P.pon(x + sx * i, y + sy * j, VIA_ORO[i + j > n - 2 ? 0 : i === 0 || j === 0 ? 3 : i + j > n - 5 ? 1 : 2]); P.pon(x + sx * 2, y + sy * 2, VIA_ORO[0]); P.pon(x + sx * 3, y + sy * 2, [255, 236, 176]); };
/* pasa un dibujo a material de cartón */
const viaMatC = (c, o = {}) => material({ c: grande(c, 4), w: c.width, h: c.height }, { color: [226, 226, 226], rug: 1, brillo: .1, suave: .4, emite: [255, 255, 255], emiteK: .03, repite: false, ...o });
/* letra impresa que se corre: base, un lienzo; txt, otro del mismo tamaño solo con las letras. m 0…1 */
function viaCorre(base, txt, m, cala = 1) {
  const w = base.width, h = base.height, o = mk(w, h), g = o.getContext('2d'); g.drawImage(base, 0, 0); const B = g.getImageData(0, 0, w, h), b = B.data, T = txt.getContext('2d').getImageData(0, 0, w, h).data, mez = (x, y, c, k) => { if (x < 0 || y < 0 || x >= w || y >= h) return; const i = (y * w + x) * 4; if (!b[i + 3]) return; for (let q = 0; q < 3; q++) b[i + q] = lerp(b[i + q], c[q], clamp(k)); };
  if (cala) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = (h - y) / h + (hsh(x >> 2, 4) - .5) * .16; if (n < m * 1.1 * cala) mez(x, y, [70, 50, 62], .3); }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (T[i + 3] < 100) continue; const c = [T[i], T[i + 1], T[i + 2]]; mez(x, y, c, 1 - m * .82); if (m > .05 && hsh(x, 31) < .25 + m * .6) { const L = Math.round((.2 + hsh(x, 17) * .8) * m * 26); for (let s = 1; s < L; s++) mez(x, y + s, mixc(c, [92, 96, 168], .45), (1 - s / L) * .42 * (m > .9 ? .5 : 1)); } }
  g.putImageData(B, 0, 0); return o;
}
const viaLetra = (w, h, L) => { const c = mk(w, h), g = c.getContext('2d'); for (const [s, x, y, col, p = 1, gordo] of L) { pxText(g, s, x, y, p, col); if (gordo) pxText(g, s, x + 1, y, p, col); } return c; };
/* las caras del cuerpo: 0 frente · 1 fondo · 2 derecha (FRÁGIL) · 3 izquierda (ESTE LADO ARRIBA) */
const VIA_CARAS = unaVez(() => { const { w, d } = VIA_PLI, h = 46, F = [w, w, d, d].map((q, k) => { const P = new Px(q, h); viaKraft(P, q, h, k === 1 ? 2.4 : 3); if (k === 0) { /* los dientes y el cierre */ P.rect(0, 0, q, 8, VIA_GRANA[0]); for (let x = 0; x < q; x++) P.pon(x, 8, VIA_KRAFT[1]); for (let n = 0; n < 9; n++) { const x0 = 1 + n * 8; for (let y = 0; y < 7; y++) for (let x = Math.ceil(y * .5); x < 8 - Math.ceil(y * .5); x++) P.pon(x0 + x, 7 - y, VIA_CREMA[x < 3 ? 2 : x < 6 ? 1 : 0]); } P.rect(31, 13, 12, 13, VIA_ORO[2]); P.rect(31, 13, 12, 1, VIA_ORO[3]); P.rect(31, 13, 1, 13, VIA_ORO[3]); P.rect(42, 14, 1, 12, VIA_ORO[0]); P.rect(31, 25, 12, 1, VIA_ORO[0]); P.bola(36.5, 18.5, 2, 2, [VIA_GRANA[0]]); P.rect(36, 19, 2, 4, VIA_GRANA[0]); for (const x of [14, 59]) for (let y = 9; y < h; y++) { P.pon(x, y, VIA_KRAFT[1]); P.pon(x + 1, y, VIA_KRAFT[5]); } }
    else if (k < 3) { P.rect((q >> 1) - 4, 0, 9, 14, [226, 204, 158]); for (let y = 0; y < 14; y++) { P.pon((q >> 1) - 4, y, [240, 224, 186]); P.pon((q >> 1) + 4, y, [190, 162, 116]); } for (let x = 0; x < 9; x++) if (x & 1) P.pon((q >> 1) - 4 + x, 14, [226, 204, 158]); }
    viaEsquina(P, 0, h - 1, 1, -1); viaEsquina(P, q - 1, h - 1, -1, -1); return P.acaba(1, [0, 0]).c; }); return F; });
const VIA_ROTULOS = unaVez(() => { const { w, d } = VIA_PLI, h = 46, R = '#c43a34', N = '#33304e', copa = mk(d, h), g = copa.getContext('2d'); g.drawImage(viaLetra(d, h, [['FRÁGIL', 9, 27, R, 1, 1]]), 0, 0); g.fillStyle = R; for (const [x, y, a, b] of [[6, 25, 44, 1], [6, 40, 44, 1], [6, 25, 1, 16], [49, 25, 1, 16]]) g.fillRect(x, y, a, b);
  const fl = mk(d, h), f = fl.getContext('2d'); f.drawImage(viaLetra(d, h, [['ESTE', 3, 3, N, 1, 1], ['LADO', 3, 14, N, 1, 1], ['ARRIBA', 3, 25, N, 1, 1]]), 0, 0); f.fillStyle = N; f.fillRect(45, 6, 4, 20); for (let y = 0; y < 8; y++) f.fillRect(39 + y, 26 + y, 16 - y * 2, 1); f.fillRect(39, 37, 16, 2);
  const at = mk(w, h), a = at.getContext('2d'); a.fillStyle = '#efe4c8'; a.fillRect(14, 20, 34, 18); a.fillStyle = '#7a6a8c'; for (let y = 0; y < 4; y++) a.fillRect(17, 23 + y * 4, [26, 18, 28, 12][y], 1); return [mk(w, h), at, copa, fl]; });
const VIA_LISO = unaVez(() => ({ canto: liso([232, 206, 164], { rug: 1 }), forro: liso([74, 24, 42], { rug: 1 }), base: liso([140, 98, 66], { rug: 1 }), oro: liso([222, 168, 76], { rug: .8 }) }));
/* un panel: cuatro esquinas (arriba-izquierda, arriba-derecha, abajo-derecha, abajo-izquierda, vistas desde fuera) y su dibujo */
const viaQuad = (p, mat, P, n, w = 1, h = 1) => p.pinta({ mat }, g => g.quad(P, n, [[0, 0], [w, 0], [w, h], [0, h]]));
const VIA_CUERPO = new Map();
function viaCajaP(m) {
  const k = Math.round(clamp(m) * 8) / 8; let q = VIA_CUERPO.get(k); if (q) return q; const { w, d, y0, y1 } = VIA_PLI, x = w / 2, z = d / 2, h = y1 - y0, C = VIA_CARAS(), R = VIA_ROTULOS(), L = VIA_LISO(), M_ = C.map((c, i) => viaMatC(viaCorre(c, R[i], k)));
  q = pieza(p => { viaQuad(p, M_[0], [[-x, y1, -z], [x, y1, -z], [x, y0, -z], [-x, y0, -z]], [0, 0, -1], w, h); viaQuad(p, M_[1], [[x, y1, z], [-x, y1, z], [-x, y0, z], [x, y0, z]], [0, 0, 1], w, h); viaQuad(p, M_[2], [[x, y1, -z], [x, y1, z], [x, y0, z], [x, y0, -z]], [1, 0, 0], d, h); viaQuad(p, M_[3], [[-x, y1, z], [-x, y1, -z], [-x, y0, -z], [-x, y0, z]], [-1, 0, 0], d, h);
    p.caja({ x: [-x, x], y: [y0 - .4, y0 + .2], z: [-z, z], mat: L.base, bisel: 0 }); const g = 2, a = x - g, b = z - g; for (const [X, Z] of [[[-x, x], [-z, -b]], [[-x, x], [b, z]], [[-x, -a], [-b, b]], [[a, x], [-b, b]]]) p.caja({ x: X, y: [y1 - .3, y1 + .2], z: Z, mat: L.canto, bisel: 0 });
    viaQuad(p, L.forro, [[-a, y1, b], [a, y1, b], [a, y0, b], [-a, y0, b]], [0, 0, -1]); viaQuad(p, L.forro, [[a, y1, -b], [-a, y1, -b], [-a, y0, -b], [a, y0, -b]], [0, 0, 1]); viaQuad(p, L.forro, [[-a, y1, -b], [-a, y1, b], [-a, y0, b], [-a, y0, -b]], [1, 0, 0]); viaQuad(p, L.forro, [[a, y1, b], [a, y1, -b], [a, y0, -b], [a, y0, b]], [-1, 0, 0]); viaQuad(p, L.forro, [[-a, y0 + 20, b], [a, y0 + 20, b], [a, y0 + 20, -b], [-a, y0 + 20, -b]], [0, 1, 0]);
    for (const s of [-1, 1]) for (const r of [-1, 1]) p.caja({ x: [s * (x - 5) - 4.5, s * (x - 5) + 4.5], y: [0, y0], z: [r * (z - 5) - 4.5, r * (z - 5) + 4.5], mat: L.oro, bisel: .8 }); });
  VIA_CUERPO.set(k, q); return q;
}
/* la frente: la franja grana con los ojos, el ala de la tapa y los dientes de arriba */
const VIA_FRENTES = new Map();
function viaFrenteP(e) {
  let m = VIA_FRENTES.get(e); if (m) return m; const w = VIA_PLI.w + 3, h = VIA_PLI.h, P = new Px(w, h); viaKraft(P, w, h, 3.4); P.rect(0, 4, w, h - 4, VIA_GRANA[1]); for (let x = 0; x < w; x++) { P.pon(x, 4, VIA_GRANA[0]); if (hsh(x, 5) < .3) P.pon(x, 6 + (hsh(x, 6) * 9 | 0), VIA_GRANA[2]); } viaEsquina(P, 0, 0, 1, 1, 8); viaEsquina(P, w - 1, 0, -1, 1, 8); for (let n = 0; n < 11; n++) for (let y = 0; y < 3; y++) for (let x = y; x < 5 - y; x++) P.pon(3 + n * 7 + x - 1, h - 3 + y, VIA_CREMA[y ? 1 : 2]);
  for (const s of [-1, 1]) { const cx = (w - 1) / 2 + s * 13.5, cy = 10.6, R = e === 'susto' ? 6.8 : 6.2, mx = e === 'izq' ? -2.6 : e === 'der' ? 2.6 : 0, my = e === 'abajo' ? 2.4 : e === 'arriba' ? -2.4 : e === 'pedante' ? 1 : 0, cerr = e === 'cierra' || e === 'feliz';
    for (let y = -8; y <= 8; y++) for (let x = -9; x <= 9; x++) { const dd = Math.hypot(x / (R + .4), y / R), X = Math.round(cx + x), Y = Math.round(cy + y); if (Y > h - 4 || Y < 1) continue; if (dd > 1.2) continue; if (dd > 1) { P.pon(X, Y, VIA_ORO[x + y < -3 ? 3 : x + y > 4 ? 0 : 2]); continue; } if (cerr) { const a = e === 'feliz' ? 2 - x * x * .13 : -1 + x * x * .09; P.pon(X, Y, Math.abs(y - (e === 'feliz' ? -a : -a)) < 1 ? VIA_GRANA[0] : VIA_KRAFT[x + y < 0 ? 4 : 3]); continue; }
      const parp = e === 'pedante' ? -.6 : e === 'triste' ? -3.4 + s * x * .5 : e === 'abajo' ? -3.4 : -9; if (y < parp) { P.pon(X, Y, VIA_KRAFT[4]); continue; } if (y < parp + 1) { P.pon(X, Y, VIA_KRAFT[1]); continue; } const r = e === 'susto' ? 1.5 : 3, dx = X - Math.round(cx + mx), dy = Y - Math.round(cy + my), dp = Math.hypot(dx, dy); P.pon(X, Y, dp <= r ? (r > 2 && dx === -1 && dy === -1 ? [255, 255, 255] : [38, 20, 34]) : x + y < 3 ? [255, 252, 240] : [226, 214, 200]); } }
  VIA_FRENTES.set(e, m = viaMatC(P.acaba(1, [0, 0]).c)); return m;
}
const VIA_TAPAS = new Map();
function viaTapaP(e, m) { const k = Math.round(clamp(m) * 4) / 4, key = e + k; let q = VIA_TAPAS.get(key); if (q) return q; const { d } = VIA_PLI, w = VIA_PLI.w + 3, x = w / 2, D_ = d + 3, h = VIA_PLI.h, L = VIA_LISO(), z0 = -D_ + 1.5, z1 = 1.5;
  let S = VIA_TAPAS.get('s' + k); if (!S) { const arr = new Px(w, D_); viaKraft(arr, w, D_, 3.8); for (let y = 0; y < D_; y++) for (let i = 0; i < 11; i++) arr.pon((w >> 1) - 5 + i, y, i === 0 ? [244, 230, 194] : i === 10 ? [192, 164, 118] : (y + i) % 9 === 0 ? [238, 222, 184] : [228, 206, 160]); for (const [a, b, c, f] of [[0, 0, 1, 1], [w - 1, 0, -1, 1], [0, D_ - 1, 1, -1], [w - 1, D_ - 1, -1, -1]]) viaEsquina(arr, a, b, c, f, 9); const lad = new Px(D_, h); viaKraft(lad, D_, h, 3.2); for (let i = 0; i < D_; i++) { lad.pon(i, h - 1, VIA_KRAFT[0]); } viaEsquina(lad, 0, 0, 1, 1, 8); viaEsquina(lad, D_ - 1, 0, -1, 1, 8); const n = c => viaMatC(viaCorre(c, mk(c.width, c.height), k, .5)); VIA_TAPAS.set('s' + k, S = [n(arr.acaba(1, [0, 0]).c), n(lad.acaba(1, [0, 0]).c)]); }
  q = pieza(p => { viaQuad(p, viaFrenteP(e), [[-x, h, z0], [x, h, z0], [x, 0, z0], [-x, 0, z0]], [0, 0, -1], w, h); viaQuad(p, S[0], [[-x, h, z1], [x, h, z1], [x, h, z0], [-x, h, z0]], [0, 1, 0], w, D_); viaQuad(p, S[1], [[x, h, z0], [x, h, z1], [x, 0, z1], [x, 0, z0]], [1, 0, 0], D_, h); viaQuad(p, S[1], [[-x, h, z1], [-x, h, z0], [-x, 0, z0], [-x, 0, z1]], [-1, 0, 0], D_, h); viaQuad(p, L.base, [[x, h, z1], [-x, h, z1], [-x, 0, z1], [x, 0, z1]], [0, 0, 1]);
    const a = x - 1.8, b0 = z0 + 1.8, b1 = z1 - 1.8, f = L.forro; viaQuad(p, f, [[-a, h - 1.5, b0], [a, h - 1.5, b0], [a, h - 1.5, b1], [-a, h - 1.5, b1]], [0, -1, 0]); viaQuad(p, f, [[a, h, b0], [-a, h, b0], [-a, 0, b0], [a, 0, b0]], [0, 0, 1]); viaQuad(p, f, [[-a, h, b1], [a, h, b1], [a, 0, b1], [-a, 0, b1]], [0, 0, -1]); viaQuad(p, f, [[-a, h, b0], [-a, h, b1], [-a, 0, b1], [-a, 0, b0]], [1, 0, 0]); viaQuad(p, f, [[a, h, b1], [a, h, b0], [a, 0, b0], [a, 0, b1]], [-1, 0, 0]); for (const [X, Z] of [[[-x, x], [z0, b0]], [[-x, x], [b1, z1]], [[-x, -a], [b0, b1]], [[a, x], [b0, b1]]]) p.caja({ x: X, y: [-.2, .3], z: Z, mat: L.canto, bisel: 0 }); });
  VIA_TAPAS.set(key, q); return q; }
/* el contrato: 26 × 96 cm. viaContrato(mojado) → pieza entera (el pie, abajo en el centro), para llevarla en la mano o colgarla; la lengua sale de ella a tiras */
const VIA_CONTR = new Map();
function viaContrato(m = 0, escrito = true) { const k = escrito ? Math.round(clamp(m) * 8) / 8 : 9; let q = VIA_CONTR.get(k); if (q) return q; const w = 26, h = 96, P = new Px(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = 1.9 + (hsh(x >> 1, y >> 2) - .5) * .5 - (x > w - 3 ? .8 : 0) - (k > .5 && k < 2 ? hsh(x >> 2, y >> 3) * k * .8 : 0); P.pon(x, y, VIA_CREMA[clamp(Math.round(v), 0, 2)]); } const T = new Px(w, h); T.rect(5, 4, 16, 2, [70, 40, 84]); for (let n = 0; n < 18; n++) { const y = 10 + n * 4, L = 14 + Math.round(hsh(n, 2) * 6); for (let x = 0; x < L; x++) if (hsh(x, n + 5) > .2 && x % 5 !== 4) T.pon(3 + x, y, [64, 52, 96]); if (n % 4 !== 3) for (let x = 0; x < L - 3; x++) if (hsh(x, n + 25) > .55) T.pon(3 + x, y + 1, [120, 108, 146]); } T.linea(8, 88, 20, 88, [70, 40, 84]); T.pon(5, 87, [190, 60, 56]); T.pon(6, 88, [190, 60, 56]); T.pon(6, 86, [190, 60, 56]); T.pon(4, 88, [190, 60, 56]); T.pon(4, 86, [190, 60, 56]);
  const b = P.acaba(1, [w / 2, h]).c, t_ = T.acaba(1, [w / 2, h]).c; q = { c: k > 1 ? b : viaCorre(b, t_, k, 0), cell: 1, pie: [w / 2, h], caja: [-w / 2, 0, w / 2, h], p: {} }; VIA_CONTR.set(k, q); return q; }
const VIA_LENG = new Map(), viaLenguaP = (n, k, esc) => { const key = [n, k, esc].join(); let q = VIA_LENG.get(key); if (!q) { const c = viaContrato(k, esc), o = mk(26, 6); o.getContext('2d').drawImage(c.c, 0, -n * 6); VIA_LENG.set(key, q = { c: o, cell: 1, pie: [13, 0], caja: [-13, -6, 13, 0], p: {} }); } return q; };
const viaPluma = unaVez(() => { const P = new Px(13, 26), R = VIA_TONOS.pl; for (let y = 0; y < 20; y++) { const c = 7.4 - Math.sin(y * .13) * 2.4 + y * .05, a = 1 + Math.sin(clamp(y / 19) * PI) * 3.6; for (let x = 0; x < 13; x++) if (Math.abs(x - c) < a && !((y === 8 || y === 13) && x > c + a - 2)) P.pon(x, y, R[clamp(Math.round(3.4 - (x - c) * .5 - (y % 3 === 0 ? .8 : 0)), 0, 4)]); P.pon(Math.round(c), y, [176, 160, 140]); } for (let y = 20; y < 25; y++) P.pon(6 + (y > 22 ? 1 : 0), y, y > 23 ? [50, 40, 80] : [206, 190, 160]); P.contorno([84, 76, 92]); return P.acaba(1.2, [6.5, 25]); });

EXTRA_D.push((E, t, R_, mete, D) => ({
  viaPliego(o = {}) {
    const e = o.en.length === 2 ? [o.en[0], o.y ?? 0, o.en[1]] : [...o.en], id = o.id || 'pliego', te = (o.tiembla || 0) * Math.sin(t * 107), moj = o.mojado || 0, h1 = hablandoC('pliego', t), f = (((o.rec || 0) / 26) % 1 + 1) % 1, an = o.anda ? 1 : 0, sal = an * Math.sin(f * PI);
    let g = o.giro ?? 0; if (o.vuelta && o.vuelta.u < 1) { const v = o.vuelta; g = v.de + (((v.a - v.de + 540) % 360 + 360) % 360 - 180) * v.u; } g = ((g + 180) % 360 + 360) % 360 - 180; if (!o.real) g = Math.abs(g) > 140 ? g : clamp(g, -54, 54);
    const apl = o.aplasta ?? (an ? (f < .14 || f > .9 ? .5 : f < .5 ? -.25 : 0) : 0), respira = Math.sin(t * 1.9) * .006, B = m4.pon({ en: [e[0] + te * .7, e[1] + sal * 7, e[2]], giro: g + te * 1.2, inclina: (o.inclina || 0) + (an ? Math.cos(f * PI) * -4 : 0), alabeo: (o.alabeo || 0) + te * .5, esc: [1 + apl * .06, 1 - apl * .1 + respira, 1 + apl * .06] }), M_ = o.base ? m4.mul(o.base, B) : B;
    const habla = o.boca ?? (h1 ? (bocaC('pliego', t) ? .42 : .14) : 0), a = 62 * clamp(o.cierra ? 0 : Math.max(o.tapa ?? .05, habla, (o.lengua || 0) > .02 ? .2 : 0)) + (o.cierra ? 0 : sal * 3) + Math.max(0, te) * 2.5, T_ = m4.mul(M_, m4.pon({ en: [0, VIA_PLI.y1 + .4, VIA_PLI.d / 2], inclina: a }));
    const ojos = o.ojos && o.ojos !== 'neutro' ? o.ojos : (t * .27 + .3) % 1 < .035 ? 'cierra' : 'neutro'; mete(viaCajaP(moj), M_, id); mete(viaTapaP(ojos, moj), T_, id); const P = { boca: [0, VIA_PLI.y1 + 4, -30] };
    if (o.pluma !== false) { const p = o.pluma || {}, m = p.en ? m4.mul(M_, m4.pon({ en: p.en, alabeo: p.alabeo ?? 80, inclina: p.inclina })) : m4.mul(T_, m4.pon({ en: [24, VIA_PLI.h - 2, -34], alabeo: -12 + Math.sin(t * 2.2) * 2.5 + te * 5 - sal * 8, giro: -g * .7 })); mete(lamina(viaPluma(), { grosor: .8 }), m, id); }
    const L = clamp(o.lengua || 0) * 92 + 6; if (o.lengua > .02) { const hi = o.hacia && m4.pto(m4.inv(M_), o.hacia), y1 = VIA_PLI.y1 + 1.2, zf = -30.5, sale = 16, CV = []; let corto = 0; if (hi) { const A = [0, y1, zf + sale], C = [hi[0] * .3, Math.max(y1, hi[1]) + 10, zf - 14]; for (let k = 0, l = 0; k <= 16; k++) { const u = k / 16, q = 1 - u, v = [0, 1, 2].map(i => q * q * A[i] + 2 * q * u * C[i] + u * u * hi[i]); if (k) l += v3.largo(v3.menos(v, CV[k - 1])); CV.push([...v, l]); } corto = CV[16][3] + 36; }
      const pt = s => { if (hi) { let k = 1; while (k < CV.length - 1 && CV[k][3] < s) k++; const a = CV[k - 1], b = CV[k], u = (s - a[3]) / (b[3] - a[3] || 1); if (s <= CV[CV.length - 1][3]) return v3.mez(a, b, u); const r = s - CV[CV.length - 1][3]; return [b[0] + Math.sin(t * 1.9 + r * .05) * r * .03, b[1] - r, b[2] - Math.min(2.5, r * .4)]; } if (s < sale) return [0, y1 + Math.sin(s / sale * PI) * .8, zf + sale - s]; let r = s - sale; const R = 4, q = R * PI / 2; if (r < q) { const a = r / R; return [0, y1 - R + R * Math.cos(a), zf - R * Math.sin(a)]; } r -= q; const v = y1 - R - 6.5; if (r < v) return [Math.sin(t * 1.7 + r * .06) * .6, y1 - R - r, zf - R - Math.sin(r / v * PI) * 1.4]; r -= v; const q2 = 6 * PI / 2; if (r < q2) { const a = r / 6; return [0, 6.5 - 6 * Math.sin(a), zf - R - 6 + 6 * Math.cos(a)]; } r -= q2; return [Math.sin(r * .05) * 3, .5 + Math.max(0, Math.sin(r * .3)) * .7, zf - R - 6 - r]; };
      const tot = hi ? corto * clamp(o.lengua) : L + sale, n = Math.min(corto > 96 ? 28 : 16, Math.ceil(tot / 6)), km = Math.round(clamp(moj) * 8) / 8, esc = o.escrito !== false; for (let i = 0; i < n; i++) { const s1 = tot - i * 6, s0 = Math.max(0, s1 - 6); if (s1 <= 0) break; const A = pt(s0), C = pt(s1), d = v3.uni(v3.menos(C, A)), nor = hi ? [0, .5, -1] : v3.cruz([1, 0, 0], d); mete(lamina(viaLenguaP(Math.max(0, 15 - i), km, esc), { grosor: .5 }), m4.mul(M_, viaEje(A, C, !hi && (nor[2] > .2 || nor[1] < -.2) ? v3.por(nor, -1) : nor)), id); } P.punta = pt(tot); }
    P.ojos = m4.pto(m4.mul(m4.inv(M_), T_), [0, 10, -VIA_PLI.d]); P.tapa = m4.pto(m4.mul(m4.inv(M_), T_), [0, VIA_PLI.h, -28]); P.pluma = m4.pto(m4.mul(m4.inv(M_), T_), [24, VIA_PLI.h + 20, -34]); if (!P.punta) P.punta = P.boca;
    const Bx = cajaPor([-39, 0, -31, 39, 72, 31], M_); R_.actores.push({ id, quien: 'pliego', en: e, giro: g, alto: 72, B: Bx, vuela: true }); return { m: M_, p: P, punto: k => m4.pto(M_, Array.isArray(k) ? k : P[k] || P.boca) };
  },
}));
banco('pliego', { t0: SKRET.fuente, pagina: 1, camara: { ojo: [0, 130, -430], mira: [0, 50, 200], fov: 34 }, vivo: (t, D) => { const s = t - SKRET.fuente; D.viaPliego({ en: [-150, 200], giro: -90, ojos: 'der' }); D.viaPliego({ en: [0, 180], giro: 0, tapa: .1 + .5 * Math.max(0, Math.sin(s * 2)), lengua: clamp(s / 3), mojado: clamp((s - 3) / 3), id: 'pliego2' }); D.viaPliego({ en: [150, 200], giro: 90, ojos: 'susto', tiembla: 1, mojado: clamp(s / 6), id: 'pliego3' }); } });
banco('pliego_gira', { t0: SKRET.fuente, pagina: 1, camara: { ojo: [0, 150, -330], mira: [0, 50, 200], fov: 34 }, vivo: (t, D) => { const s = t - SKRET.fuente; if (s < 4) D.viaPliego({ en: [-90, 200], giro: s * 90, real: true, id: 'p1' }); const r = ruta(s, [[0, -40, 220], [3, 160, 220], [4, 160, 130]]); D.viaPliego({ ...r, id: 'p2' }); if (s > 4) D.viaPliego({ en: [-60, 200], ojos: ['neutro', 'abajo', 'arriba', 'izq', 'der', 'cierra', 'susto', 'feliz', 'triste', 'pedante'][Math.floor(s - 4) % 10], lengua: clamp((s - 4) / 2), hacia: [20, 92, 150], id: 'p1' }); } });
muestra('pliego', () => { const F = VIA_CARAS(), R = VIA_ROTULOS(), Q = c => ({ c }); return [...['neutro', 'abajo', 'arriba', 'izq', 'der', 'cierra', 'susto', 'feliz', 'triste', 'pedante'].map(e => (viaFrenteP(e), [e, Q(viaFrenteP(e).c)])), ...[0, .4, 1].flatMap(m => [2, 3].map(k => ['mojado ' + m, Q(grande(viaCorre(F[k], R[k], m), 4))])), ['frente', Q(grande(F[0], 4))], ...[0, .3, .6, 1].map(m => ['contrato ' + m, Q(grande(viaContrato(m).c, 4))]), ['pluma', Q(grande(viaPluma().c, 4))]]; });
muestra('ski', () => { const t = SKRET.A + 1, L = [], rec = q => { const x = Math.floor(q.pie[0] + q.caja[0] / q.cell) - 1, y = Math.floor(q.pie[1] - q.caja[3] / q.cell) - 1, w = Math.ceil((q.caja[2] - q.caja[0]) / q.cell) + 3, h = Math.ceil((q.caja[3] - q.caja[1]) / q.cell) + 3, c = mk(w, h); c.getContext('2d').drawImage(q.c, -x, -y); return { ...q, c, pie: [q.pie[0] - x, q.pie[1] - y] }; }; for (const n in VIA_SKI) for (const v in VIA_SKI[n].v) L.push([n + (v === 'tres4' ? '' : ' · ' + v), rec(viaPieza(t, n, { vista: v, anda: true, rec: 20, u: .7, tinta: false }))]); return L; });
muestra('brusca', () => Object.keys(VIA_BRUSCA).map(n => [n, viaBruscaQ(0, n, { i: n === 'come' ? 2 : 0 })]).concat([0, 1, 2].map(k => ['pelo ' + k, viaPelo(k, 0, 0, 0, k === 2 ? 'a' : '')]), [['susto', viaPelo(2, 0, 1, 0, 's')], ['pinza', viaPinza()]]));
muestra('viabrazo', () => [['blanco', viaBrazo({ tinta: 0, cell: 1 })], ['.3', viaBrazo({ tinta: .3, cell: 1 })], ['.7', viaBrazo({ tinta: .7, cell: 1 })], ['tinta', viaBrazo({ tinta: 1, cell: 1 })], ['izq', viaBrazo({ lado: 'I', tinta: 0, cell: 1, gesto: 'toca' })], ['izq tinta', viaBrazo({ lado: 'I', tinta: 1, cell: 1, gesto: 'coge' })], ...['suelta', 'abierta', 'cerrada', 'toca', 'coge', 'dedo1'].map(g => [g, viaParte('mano', { gesto: g, cell: 1, tinta: g === 'cerrada' ? 1 : 0, lado: g === 'toca' || g === 'coge' ? 'I' : 'D' })]), ['muslo', viaParte('muslo', { cell: 1, tinta: 0 })], ['pant', viaParte('pantorrilla', { cell: 1, tinta: 0 })], ['torso', viaTorso(1, .56)], ['2,6', viaBrazo({ tinta: 0 })], ['2,6 t', viaBrazo({ tinta: 1 })], ['2,6 i', viaBrazo({ tinta: 0, lado: 'I' })]]);
/* los instantes son segundos desde t0 */
banco('hoja', { t0: SKRET.hoja, pagina: 1, camara: t => ({ ojo: [0, 150, -620], mira: [0, t < SKRET.alza - .5 ? 120 : 96, 200], fov: 34 }), vivo: (t, D) => t > SKRET.gira - 1 ? viaCanto(t, D, { en: [0, 180] }) : viaHoja(t, D, { en: [0, 160] }) });
banco('dobla', { t0: SKBCO.dobla - 1, pagina: 4, camara: t => viaCamBco('medio'), vivo: (t, D) => { if (t < SKBCO.dobla) viaSki(t, D, 'corre', { en: [0, 200 + 260 * (SKBCO.dobla - t)], giro: 0, anda: true, rec: 1000 - 260 * (SKBCO.dobla - t) }); else D.viaBlanco({ en: [0, 200] }); } });
banco('brazo', { t0: SKBCO.levanta - 1, pagina: 4, camara: t => viaCamBco('cerca'), vivo: (t, D) => D.viaBlanco({ en: [0, 200], cerca: true }) });
for (const n of ['brazo', 'mano', 'dedos', 'planta', 'medio']) banco('brazo_' + n, { ...BANCOS.brazo, camara: t => viaCamBco(n), vivo: (t, D) => D.viaBlanco({ en: [0, 200], cerca: n !== 'planta' && n !== 'medio' }) });
const viaBancoDoblez = (t, D, en, giro = 90, o = {}) => { if (D.doblez) D.doblez({ en, postura: 'gacha', giro, ...o }); };
banco('techo', { t0: SKTEC.techo - .5, pagina: 1, camara: { ojo: [-150, 190, -210], mira: [-6, 58, 270], fov: 30 }, vivo: (t, D) => { const r = D.viaTecho({ en: [0, 320] }); viaBancoDoblez(t, D, r.doblez, r.giroDoblez); D.luz({ en: [20, 30, 226], col: [255, 196, 120], k: .07, radio: 190 }); } });
banco('techo_lado', { t0: SKTEC.andan, pagina: 1, camara: { ojo: [20, 120, -300], mira: [40, 66, 260], fov: 32 }, vivo: (t, D) => { const s = t - SKTEC.andan, r = D.viaTecho({ en: [-80 + s * 22, 260], modo: 'lado', anda: s > .5, rec: s * 22 }); viaBancoDoblez(t, D, r.doblez, r.giroDoblez, { anda: s > .5, rec: s * 22, paso: 22 }); } });
banco('tendido', { t0: SKSOL.A, pagina: 4, camara: { ojo: [-40, 120, -330], mira: [-20, 100, 260], fov: 30 }, vivo: (t, D) => { const r = D.viaTendido({ en: [0, 192, 260] }); D.viaBrusca({ pos: t > SKSOL.rato ? 'muerdeCapa' : 'quieta', en: [r.muerde[0] - 70, 268] }); D.viaPelusa({ en: [-120, 200], mira: 1 }); D.viaTira([-300, 193, 262], [300, 193, 262], { ancho: 1 }); } });
banco('goma', { t0: SKRET.goma, pagina: 1, camara: { ojo: [30, 130, -140], mira: [0, 112, 260], fov: 26 }, vivo: (t, D) => { const R = viaSki(t, D, 'quieto', { en: [-26, 260], vista: 'espalda', giro: 180 }); D.viaGoma(R, {}); const L = viaSki(t, D, 'quieto', { id: 'ski2', en: [60, 260], vista: 'lado', giro: -90 }); D.viaGoma(L, { vista: 'lado', hacia: [10, 108, 236] }); } });
/* el catálogo en movimiento: con ruta, viaSki elige la vista y no resbala */
banco('pasea', { t0: SKRET.A, pagina: 1, camara: { ojo: [0, 150, -520], mira: [0, 80, 200], fov: 34 }, vivo: (t, D) => { const s = t - SKRET.A, r = ruta(s, [[0, -160, 240], [3, 60, 240], [5, 60, 90], [7, -80, 260], [9, -80, 460]]); viaSki(t, D, 'anda', { ...r, tinta: false }); const a = Object.keys(VIA_SKI).slice(8), n = a[Math.floor(s) % a.length], P = viaSki(t, D, n, { en: [190, 200], t0: SKRET.A + Math.floor(s), tinta: false, id: 'ski2' }); D.viaPelusa({ en: P.punto('manoI'), tam: .25 }); } });
/* lo suelto: Brusca colgando de los dientes, la pelusa y las runas de la careta */
banco('otros', { t0: SKRET.A, pagina: 1, camara: { ojo: [0, 130, -330], mira: [0, 80, 240], fov: 34 }, vivo: (t, D) => { const s = t - SKRET.A; D.viaBrusca({ pos: 'cuelga', en: [-150, 150, 240] }); D.viaPelusa({ en: [-70 + s * 20, 200], pos: 'anda', rec: s * 20 }); D.viaPelusa({ en: [0, 200], pos: 'susto', t0: SKRET.A + .5 }); viaSki(t, D, 'quieto', { en: [90, 240], vista: 'frente', giro: 0, runas: viaRunas(t, SKRET.A + .2, SKRET.A + 2) }); } });
/* las posturas de Brusca con una marca en la boca (r.boca): si la marca no está en los dientes, el anclaje está mal */
banco('bocas', { t0: SKRET.A, pagina: 1, camara: { ojo: [0, 150, -560], mira: [0, 95, 240], fov: 36 }, vivo: (t, D) => { ['quieta', 'huele', 'muerdeBorde', 'come', 'muerdeCapa', 'digna', 'cuelga', 'cuelga'].forEach((pos, i) => { const x = (i % 4 - 1.5) * 150, z = i > 3 ? 420 : 200, y = i > 3 ? 130 : 0, col = i === 7 ? 90 : -90, r = D.viaBrusca({ id: 'b' + i, pos, giro: col, en: pos === 'cuelga' ? [x, y + 90, z] : [x, y, z], t0: SKRET.A }), b = r.boca; D.viaPelusa({ id: 'm' + i, en: [b[0], b[1] - 4, b[2] - 6], tam: .24 }); }); } });
/* el catálogo entero con una marca en la mano del guante (punto('manoI')): 14 posturas por segundo */
banco('manos', { t0: SKRET.A, pagina: 1, camara: { ojo: [0, 165, -640], mira: [0, 125, 240], fov: 38 }, vivo: (t, D) => { const n0 = Math.floor(t - SKRET.A + 1e-3) * 14; Object.keys(VIA_SKI).slice(n0, n0 + 14).forEach((n, i) => { const x = (i % 7 - 3) * 92, y = i > 6 ? 176 : 0, z = i > 6 ? 420 : 200, r = viaSki(t, D, n, { id: 's' + i, en: [x, y, z], abanico: 0, giro: 0, fijo: true, tinta: false }), b = r.punto('manoI'); D.viaPelusa({ id: 'm' + i, en: [b[0], b[1] - 4, b[2] - 5], tam: .26 }); }); } });
