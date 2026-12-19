/* =====================================================================
   SKI · capítulo 7 «La Compañía Gris» · director D11 · 56_rueda.js (prefijo rue / RUE_, sufijo SK)
   · sceneRuedaSK(t)  SKRUE  361,1–499,47  «Que nadie la toque»: la Compañía sube por la escalera, «Hora.», SKI de pie delante de la rueda, las tres
                                         copias del contrato (la de los impuestos), «Buenas noticias: es SKI», la pelea con un truco de cada mundo
                                         (el corro y el montón, la olla, la fila con número, el dominó, el tentetieso), el ogro que lo agarra y se lo
                                         lleva a la terraza, la artillería, el cañonazo, el tramo que cae con Brann, el borde, el presupuesto, Ganga en
                                         el suelo, el tssss, el crac, la palanca, caen los dos y el alba
   · rueTiemposSK()   los instantes finos para la música: { SKRUE: { clave: segundo | [desde, hasta] | [instantes] } } (lo lee 65_musica.js)
   · RUE_MARCO_SK / rueMarcoSK(fn)  EL MARCO AL ROJO DE ESTA ESCENA: x 868…948 (E6 lo tiene en 920…1000). La bota de SKI boca abajo en el borde (x 786,
                                    sk7BordeSK(760, −1)) llega a x 869: el marco se corre 52 cm para que la pierna lo toque de verdad. rueMarcoSK(fn)
                                    lo pone, corre fn y lo deja como estaba (try/finally): nadie más lo nota. Quien pinte la misma pasarela justo
                                    después (SKCUE) debería usarlo para que el marco no salte en el corte.
   Todo es función de t y de las marcas de 07_dialogos.js. La escena: el ESTADO de cada uno en t (rueSkiSK, rueBrannSK, rueOgroSK…) y la LISTA DE
   PLANOS ([t0, 'plano', empuje]). Los planos de la pasarela pintan con psrPasarelaSK; los del lago (picado / contra), con la cámara inclinada de
   E6 (los personajes con D.ponSK).
   SITIOS PROPIOS (cm; las z de E6 para la fila y Pliego caen fuera del piso): SKI de guardia (−110, 610), Pliego (−385, 790), Brusca (140, 560),
   Brann llega a (−560, 890), Pim (−680, 800), el ogro (−1000, 925), la Compañía entre x −950 y −1430; la fila de seis de (−800, 830) a (−450, 830);
   el cañón (−640, 880) tapado con su lona; Brann hace cuentas en el tramo (610, 900); SKI aterriza en la terraza (965, 830).
   EL BORDE: en los planos de la pasarela SKI va en z 830 (delante de la cara del marco, z 840: la bota se pinta encima de su canto) y Brann cuelga
   en z 880 (entre las dos pestañas de la bisagra rota de E6); para que las manos casen, el punto de las manos de SKI se proyecta a z 880 por el
   rayo de la cámara (rueRayoSK). En los planos del lago van los dos en z 880.
   ===================================================================== */
const rueTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
const rueEnSK = (t, a, b) => t >= a && t < b;
const RUE_MARCO_SK = { x0: 868, x1: 948 };
function rueMarcoSK(fn) { const M = PSR_Q_SK.MARCO, a = M.x0, b = M.x1; M.x0 = RUE_MARCO_SK.x0; M.x1 = RUE_MARCO_SK.x1; try { return fn(); } finally { M.x0 = a; M.x1 = b; } }
/* los instantes que salen de las animaciones (golpe del mazo, tentetieso, cañón…) */
const RUE_K_SK = (() => { const R = SKRUE, mazo = R.mazazo + .3, tt = (R.suelo - mazo) / (4 * .07);
  return { mazo, tt, suelo: mazo + 4 * .07 * tt, vuelve: mazo + 10 * .07 * tt, finTT: mazo + 14 * .07 * tt, fuego: R.disparo - .12, cierra: R.cierra + 1.14, olla0: R.olla - .7,
    empuja0: R.empuja - .55, suelta: R.suelta + 6 * .09, agarra2: R.manos + .14, caen: R.caen, cae1: R.caen + .48, lona: [R.canon, R.canon + .6], aterriza: R.zumban + .63 }; })();
/* el corro de las setas: SKI sale de (−230, 640) y da una vuelta y pico alrededor de la peana (0, 720) hasta frenar a su izquierda */
const RUE_CORRO_SK = (() => { const R = SKRUE, a0 = Math.atan2(-230, 80), r0 = Math.hypot(230, 80), a1 = -Math.PI / 2 - .15 + 2 * Math.PI; return { a0, r0, a1, w: (a1 - a0) / (R.frena - R.setas) }; })();
function rueCorroSK(t, lag = 0) { const C = RUE_CORRO_SK, e = Math.max(0, Math.min(t, SKRUE.frena + .3) - SKRUE.setas), a = C.a0 + C.w * e - lag, r = lerp(C.r0, 190, clamp(e / .45));
  return { x: Math.sin(a) * r, z: 720 - Math.cos(a) * r, dir: Math.cos(a) >= 0 ? 1 : -1 }; }
/* un recorrido a velocidad constante por tramos: K = [[t, x, z], …] → { x, z, dir (hacia donde va; 0 parado), mueve } */
function rueRutaSK(t, K) { if (t <= K[0][0]) return { x: K[0][1], z: K[0][2], dir: 0, mueve: false };
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const a = K[i - 1], b = K[i], u = (t - a[0]) / Math.max(1e-3, b[0] - a[0]), dx = b[1] - a[1], m = Math.hypot(dx, b[2] - a[2]) > 1;
    return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), dir: Math.abs(dx) > 2 ? Math.sign(dx) : 0, mueve: m }; }
  const L = K[K.length - 1]; return { x: L[1], z: L[2], dir: 0, mueve: false }; }
function rueLineaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + .2) return d; return null; }
function rueHablaSK(who, t) { const d = rueLineaSK(who, t); return !!d && t < (d.end ?? d.t + 1); }
/* quita las claves undefined (para no pisar los valores de serie de skiSK / ciaSK) */
function rueLimpioSK(o) { const q = {}; for (const k in o) if (o[k] !== undefined) q[k] = o[k]; return q; }

/* =====================================================================
   EL ESTADO DE CADA UNO EN t (coordenadas de la pasarela; los planos del lago los pasan por D.ponSK)
   ===================================================================== */
const RUE_SKI_BORDE_SK = 786;   /* sk7BordeSK(760, −1).x: SKI boca abajo con los hombros en el borde del hueco */
function rueSkiSK(t) {
  const R = SKRUE, K = RUE_K_SK, q = { x: -110, z: 610, dir: -1, anim: 'reposo' }, p = o => Object.assign(q, o);
  if (t < R.depie) return p({ expr: t > R.hora ? 'alarma' : undefined });
  if (t < R.risas) return p({ anim: 'planta' });
  if (t < R.caida) return p({ anim: 'guardia', expr: t > R.risas + .4 ? 'alarma' : undefined });
  if (t < R.setas) { const t1 = R.caida + .85, t2 = t1 + .75;   /* la caída controlada: rueda hacia ellos… y se la saben */
    if (t < t1) { const u = sm(rueTSK(t, R.caida, t1)); return p({ x: lerp(-110, -230, u), z: lerp(610, 640, u), anim: 'rodar', t0: R.caida }); }
    if (t < t2) return p({ x: -230, z: 640, anim: 'levantarse', t0: t1 });
    return p({ x: -230, z: 640, anim: 'guardia', expr: 'alarma' }); }
  if (t < R.frena) { const c = rueCorroSK(t); return p({ x: c.x, z: c.z, dir: c.dir, anim: 'corre', expr: 'alarma' }); }
  const cf = rueCorroSK(R.frena), xo = cf.x - 4, zo = cf.z - 6;
  if (t < K.olla0) { const u = sm(rueTSK(t, R.frena, R.frena + .42)); return p({ x: lerp(cf.x, xo, u), z: lerp(cf.z, zo, u), anim: t < R.frena + .42 ? 'frenaSeco' : 'guardia', t0: R.frena }); }
  if (t < R.olla + .55) return p({ x: xo, z: zo, anim: 'calaOlla', t0: K.olla0 });
  if (t < R.orden - .3) { const r = rueRutaSK(t, [[R.olla + .55, xo, zo], [R.orden - .45, -290, 800]]); return p({ x: r.x, z: r.z, anim: r.mueve ? 'andar' : 'reposo' }); }
  if (t < R.numeros + .1) return p({ x: -290, z: 800, anim: 'senalaPliego', t0: R.orden - .3 });
  const ta = K.empuja0 - .12;
  if (t < ta) { const r = rueRutaSK(t, [[R.numeros + .1, -290, 800], [R.numeros + .45, -330, 930], [ta - .35, -800, 935], [ta, -845, 830]]); return p({ x: r.x, z: r.z, dir: r.dir || -1, anim: 'corre' }); }
  if (t < K.mazo) return p({ x: -845, z: 830, dir: 1, anim: t < K.empuja0 ? 'guardia' : t < K.empuja0 + .8 ? 'empujaFila' : 'reposo', t0: K.empuja0, expr: t > R.domino + .5 ? 'sarcasmo' : undefined });
  if (t < K.finTT) return p({ x: -845, z: 830, dir: 1, anim: 'tentetieso', t0: K.mazo, lento: K.tt });
  if (t < R.agarra - .12) { const r = rueRutaSK(t, [[K.finTT, -845, 830], [R.agarra - .2, -150, 785]]); return p({ x: r.x, z: r.z, dir: 1, anim: r.mueve ? 'andar' : 'guardia' }); }
  if (t < R.agarra) return p({ x: -150, z: 785, dir: 1, anim: 'guardia', expr: 'alarma' });
  if (t < R.zumban) return p({ x: 0, z: 0, dir: 1, anim: 'gangaCruzada', enOgro: true });
  if (t < K.aterriza) return p({ x: 0, z: 0, dir: 1, anim: 'caida', t0: R.zumban, enOgro: 'cae' });
  const xt = RUE_OGRO_FIN_SK - RUE_OGRO_DX_SK;
  if (t < K.aterriza + .9) return p({ x: xt, z: 830, anim: 'levantarse', t0: K.aterriza });
  if (t < R.blanco) return p({ x: xt, z: 830, anim: 'guardia' });
  if (t < R.disparo) return p({ x: xt, z: 830, anim: 'blanco', t0: R.blanco });
  if (t < R.silencio) return p({ x: xt, z: 830, anim: 'susto', t0: R.disparo + .05 });
  if (t < R.acerca) return p({ x: xt, z: 830, anim: 'reposo', expr: 'alarma' });
  const tb = R.acerca + 2.05;
  if (t < tb) { const r = rueRutaSK(t, [[R.acerca, xt, 830], [tb, 840, 830]]); return p({ x: r.x, z: 830, anim: 'andar' }); }
  if (t < R.levanta) return p({ x: 840, z: 830, anim: 'borde', t0: tb });
  if (t < R.suelta) return p({ x: 840, z: 830, anim: 'alzaGanga', t0: R.levanta });
  if (t < R.manos) return p({ x: 840, z: 830, anim: 'suelta', t0: R.suelta });
  if (t < R.resbala) return p({ x: lerp(840, RUE_SKI_BORDE_SK, sm(rueTSK(t, R.manos, R.manos + .14))), z: 830, anim: 'agarra', t0: R.manos, borde: true });
  if (t < R.apoya) return p({ x: RUE_SKI_BORDE_SK, z: 830, anim: 'resbalaBorde', t0: R.resbala, borde: true });
  if (t < R.crac) return p({ x: RUE_SKI_BORDE_SK, z: 830, anim: 'apoyaPierna', t0: R.apoya, borde: true });
  if (t < R.palanca) return p({ x: RUE_SKI_BORDE_SK, z: 830, anim: 'crac', t0: R.crac, borde: true });
  if (t < R.caen) return p({ x: RUE_SKI_BORDE_SK, z: 830, anim: 'palanca', t0: R.palanca, borde: true });
  if (t < K.cae1 + .1) return p({ x: 800, z: 815, anim: 'caeEspalda', t0: R.caen });
  return p({ x: 800, z: 815, anim: 'tumbado', t0: K.cae1 + .1 });
}
/* EL OGRO: en la Compañía; corre a por SKI (la olla), a ciegas por el balcón, lo agarra y se lo lleva de espaldas, dando tumbos, hasta la terraza */
const RUE_OGRO_FIN_SK = 1020, RUE_SKI_OGRO_SK = 23, RUE_OGRO_DX_SK = 55;   /* hasta dónde lo lleva; a qué alto van los pies de SKI (el anclaje abrazo de 'aprieta', 109 cm, menos el pecho de SKI); SKI queda 55 cm por delante */
function rueOgroSK(t) {
  const R = SKRUE, q = { x: -1000, z: 925, dir: 1, anim: 'reposo' }, p = o => Object.assign(q, o);
  if (t < R.fila + 1.2) { const u = sm(rueTSK(t, R.fila - .4, R.fila + 1.2)); return p({ x: lerp(-1600, -1000, u), anim: u < 1 ? 'andar' : 'reposo' }); }
  if (t < R.risas) return q;
  if (t < R.setas + 1.1) return p({ anim: 'hurra', t0: R.risas });
  if (t < R.olla) { const r = rueRutaSK(t, [[R.setas + 1.1, -1000, 925], [R.olla - .1, -290, 762]]); return p({ x: r.x, z: r.z, anim: r.mueve ? 'correr' : 'reposo' }); }
  if (t < R.olla + .55) return p({ x: -290, z: 762, anim: 'olla', t0: R.olla });
  if (t < R.agarra) { const K = [[R.olla + .55, -290, 762], [R.numeros + .3, -120, 640], [R.domino + .6, 60, 600], [R.vuelve + .4, 120, 700], [R.agarra - .35, -150 + RUE_OGRO_DX_SK, 790]], r = rueRutaSK(t, K);
    return p({ x: r.x, z: r.z, dir: t > R.vuelve + .4 ? -1 : r.dir || 1, anim: 'ciegas' }); }
  if (t < R.zumban) { const u = rueTSK(t, R.agarra + .15, R.zumban), e = u * u * (3 - 2 * u) * .55 + u * .45;   /* de espaldas, a trompicones */
    return p({ x: lerp(-150 + RUE_OGRO_DX_SK, RUE_OGRO_FIN_SK, e) + Math.sin(t * 9) * 9, z: 800 + Math.sin(t * 3.1) * 16, dir: -1, anim: 'aprieta' }); }
  if (t < R.zumban + 1.7) return p({ x: RUE_OGRO_FIN_SK, z: 800, dir: -1, anim: 'zumban', t0: R.zumban });
  const r = rueRutaSK(t, [[R.zumban + 1.7, RUE_OGRO_FIN_SK, 800], [R.blanco - .3, 190, 785]]);
  return p({ x: r.x, z: r.z, dir: -1, anim: r.mueve ? 'ciegas' : t < R.silencio ? 'reposo' : 'reposo' }); }
/* BRANN: delante de la fila; las copias; cruza por el fondo (z 960) hasta el tramo; cuentas, el dedo, la artillería; el tramo cede; cuelga; sube */
function rueBrannSK(t) {
  const R = SKRUE, q = { x: -520, z: 880, dir: 1, anim: 'reposo', modo: 'pie' }, p = o => Object.assign(q, o);
  if (t < R.hora - .3) { const r = rueRutaSK(t, [[R.fila - .6, -1250, 880], [R.hora - .3, -520, 880]]); return p({ x: r.x, anim: r.mueve ? 'andar' : 'reposo' }); }
  if (t < R.nolopone - .1) return q;
  if (t < R.copia1) return p({ anim: 'abre', t0: R.nolopone - .1 });
  if (t < R.nolopone2) return p({ anim: 'copias', i: t < R.copia2 ? 0 : t < R.copia3 ? 1 : 2 });
  if (t < R.cierra) return p({ anim: 'lee' });
  if (t < R.malas) return p({ anim: 'cierra', t0: R.cierra });
  if (t < R.buenas) return p({ anim: 'malas', t0: R.malas });
  if (t < R.risas) return p({ anim: 'buenas', t0: R.buenas });
  const t0 = R.pelea + 2, t1 = R.numeros + .8;
  if (t < t1) { const r = rueRutaSK(t, [[t0, -520, 880], [t0 + 1, -450, 960], [t1 - 1.1, 520, 960], [t1, 610, 900]]); return p({ x: r.x, z: r.z, dir: r.dir || 1, anim: r.mueve ? 'andar' : 'reposo' }); }
  p({ x: 610, z: 900, dir: -1 });
  if (t < R.dedo) return p({ anim: 'cuentas', t0: t1 });
  if (t < R.artilleria) return p({ anim: 'dedo', t0: R.dedo });
  if (t < R.canon) return p({ anim: 'senala', t0: R.artilleria });
  if (t < R.blanco) return p({ anim: 'reposo' });
  if (t < R.disparo - .4) return p({ dir: 1, anim: 'reposo' });
  if (t < R.parte) return p({ dir: -1, anim: 'mira' });
  if (t < R.cede) return p({ dir: 1, anim: 'mira', expr: 'arriba', modo: 'tramo', X: 610 });
  if (t < R.cuelga) return p({ dir: 1, anim: 'cae', t0: R.cede, modo: 'tramo', X: lerp(610, 748, sm(rueTSK(t, R.cede, R.cuelga))) });
  if (t < RUE_K_SK.agarra2) return p({ anim: 'cuelga', modo: 'cuelga' });
  if (t < R.palanca) return p({ anim: 'cuelga', modo: 'ski' });
  if (t < R.caen) return p({ anim: 'sube', modo: 'ski', sube: 105 * sm(rueTSK(t, R.sube - .3, R.caen)) });
  return p({ x: 1062, z: 828, dir: -1, anim: t < R.caen + .35 ? 'cae' : 'sentado', t0: R.caen, modo: 'pie' }); }
/* PIM: sigue donde lo deja SKGUA (GUA_SK.rueda.pim, sentado de guardia junto a la rueda, dir −1): «Pim no se mueve de donde está». Tras el silencio se acerca al hueco */
const RUE_PIM_SK = [62, 662];
function ruePimSK(t) { const R = SKRUE, [px, pz] = RUE_PIM_SK;
  if (t < R.silencio + .8) return { x: px, z: pz, dir: -1, anim: 'sentado' };
  const r = rueRutaSK(t, [[R.silencio + .8, px, pz], [R.acerca + 3, 310, 860]]); return { x: r.x, z: r.z, dir: r.mueve ? 1 : -1, anim: r.mueve ? 'andar' : t > R.alba ? 'mira' : 'reposo' }; }
/* PLIEGO: junto a Brann (lo lee todo); da números a la fila; se va a la rueda después del cañonazo */
function ruePliegoSK(t) { const R = SKRUE, q = { x: -385, z: 790, dir: -1, anim: 'reposo' };
  if (rueHablaSK('pliego', t) && t < R.cumplido) q.anim = 'hablar';
  if (rueEnSK(t, R.numeros, R.empuja)) { q.anim = 'numero'; q.t0 = R.numeros; }
  const cl = filaClacsSK(); if (rueEnSK(t, cl[5] - .1, cl[5] + 1.2)) { q.anim = 'salta'; q.t0 = cl[5] - .1; }
  if (t >= R.silencio + 1) { const r = rueRutaSK(t, [[R.silencio + 1, -385, 790], [R.acerca + 1.5, -200, 772], [R.acerca + 4, 60, 600]]); Object.assign(q, { x: r.x, z: r.z, dir: r.mueve ? r.dir || 1 : -1, anim: r.mueve ? 'andar' : 'reposo' }); }
  if (t >= R.cumplido - .2) Object.assign(q, { dir: 1, anim: 'leeContrato', t0: R.cumplido - .2 });
  return q; }
/* LA COMPAÑÍA (relleno, barato) y los tres trasgos con nombre (hablan como «trasgos») */
const RUE_CANON_SK = [-800, 955];   /* el cañón, al fondo, detrás de Pim (apunta al tramo: el impacto, en x 420) */
const RUE_CIA_SK = [[-980, 960, 0], [-1080, 820, 1], [-1160, 945, 2], [-1260, 860, 3], [-1340, 975, 4], [-1420, 830, 5], [-1110, 985, 1], [-1500, 920, 0]];
const RUE_T_SK = { trasgo1: [-950, 840], trasgo2: [-1190, 900], trasgo3: [-1300, 805] };
const RUE_HUECO_SK = { trasgo1: [230, 930], trasgo2: [330, 975], trasgo3: [110, 830] };   /* después del cañonazo, al borde de su lado */
function rueCiaAnimSK(t, k) { const R = SKRUE; if (t < R.risas) return 'reposo'; if (t < R.risas + 1.4) return 'celebra'; if (t < R.pelea) return 'remanga';
  if (t < R.canon) return k % 3 ? 'celebra' : 'hurra'; return 'reposo'; }
function rueLlegaSK(t, k, x, z) { const R = SKRUE, a = R.fila + .35 * k - .5, u = sm(rueTSK(t, a, a + 2.6)); return { x: lerp(x - 650, x, u), z, anda: u < 1 }; }

/* =====================================================================
   EL REPARTO EN EL DECORADO (D de psrPasarelaSK): o.lago (con D.ponSK), o.quien (lista de los que se pintan; de serie todos)
   ===================================================================== */
/* un punto de la pasarela al de dibujo (en los planos del lago, girado) */
function rueDondeSK(D, x, alto, z) { return D.cab ? D.ponSK(x, alto, z) : { x, z, y: alto }; }
/* el punto p (en z de p) visto por el rayo de la cámara a la profundidad z2 (para que dos cosas a distinta z casen en pantalla) */
function rueRayoSK(p, z2) { const k = (z2 - CAM.z) / Math.max(1, p[2] - CAM.z); return [CAM.x + (p[0] - CAM.x) * k, -(CAM.y + (-p[1] - CAM.y) * k), z2]; }
/* Brann colgado de su anclaje (borde | munecaN) en el punto P ya de dibujo {x, y, z}; la luz horneada (barata), no la del motor */
function rueColgadoSK(put_, t, P, q, ancla) { const R0 = ciaSK(() => { }, t, 'brann', 0, P.z, { ...q, sombra: false }), a = R0 && R0.an && (R0.an[ancla] || R0.an.borde); if (!a) return null;
  return ciaSK(put_, t, 'brann', P.x - a[0], P.z + .5, { ...q, y: P.y - a[1], sombra: false }); }
function rueRepartoSK(put_, t, D, o = {}) {
  const R = SKRUE, K = RUE_K_SK, lago = !!D.cab, L = { fuego: true, alba: D.alba }, out = {}, quien = o.quien ? new Set(o.quien) : null, ve = id => !quien || quien.has(id);
  const zSk = z => lago && z === 830 ? 880 : z;   /* en el lago, SKI va en la z de Brann */
  const cia = (id, s, ex) => { if (!s) return null; const P = rueDondeSK(D, s.x, s.y || 0, s.z); return ciaSK(put_, t, id, P.x, P.z, rueLimpioSK({ ...L, dir: s.dir, anim: s.anim, t0: s.t0, i: s.i, lento: s.lento, expr: s.expr, y: P.y, ...ex })); };
  const opc = (x, z) => D.opcSK(x, z);
  /* SKI */
  const sk = rueSkiSK(t); let skR = null;
  if (ve('ski')) {
    if (sk.enOgro === true) {   /* en brazos del ogro: el pecho de SKI en su anclaje abrazo (entre el cuerpo del ogro y su brazo de delante) */
      const gR = cia('ogro', rueOgroSK(t)), ab = gR && gR.an && gR.an.abrazo; out.ogro = gR;
      if (ab) { const pz = sk7PonSK('gangaCruzada', 0, 'pecho', [ab[0], ab[1]], 1), y = pz.y * sm(rueTSK(t, R.agarra, R.agarra + .3));
        skR = ski7SK(put_, t, pz.x, ab[2] - .2, { ...opc(pz.x, ab[2]), anim: sk.anim, dir: 1, y, sombra: y < 40 }); } }
    else if (sk.enOgro === 'cae') {   /* el ogro lo suelta: cae los dos metros */
      const e = Math.max(0, t - R.zumban), y = Math.max(0, RUE_SKI_OGRO_SK - 490 * e * e), x = RUE_OGRO_FIN_SK - RUE_OGRO_DX_SK;
      skR = ski7SK(put_, t, x, 799, { ...opc(x, 799), anim: 'caida', t0: R.zumban, dir: 1, y, sombra: y < 40 }); }
    else { const z = zSk(sk.z), P = rueDondeSK(D, sk.x, 0, z), ex = rueLineaSK('ski', t);
      skR = ski7SK(put_, t, P.x, P.z, rueLimpioSK({ ...opc(sk.x, z), anim: sk.anim, dir: sk.dir, t0: sk.t0, lento: sk.lento, y: P.y, expr: sk.expr ?? (ex && ex.face && ex.face.expr) })); }
    out.ski = skR; out.skiE = sk;
    /* Ganga en el suelo, delante de SKI, desde que acaba de soltarla (el cuadro de «suelta» la pinta mientras cae) */
    if (t >= R.suelta + .72 && t < R.caen + 30) { const P = rueDondeSK(D, 840, 5, zSk(830)); sk7GangaSK(put_, t, P.x, P.y, P.z, { ang: 2, dir: -1, templada: true, zs: P.z - .9 }); }
    /* el vapor de la bota contra el marco */
    if (skR && skR.sk7 && skR.sk7.pie && sk.borde) rueVaporSK(put_, t, skR.sk7.pie, R.apoya + .3, R.caen, t >= R.crac ? 1.4 : 1);
  }
  /* BRANN */
  if (ve('brann')) { const b = rueBrannSK(t), q = rueLimpioSK({ ...L, anim: b.anim, t0: b.t0, i: b.i, dir: -1, expr: b.expr });
    if (b.modo === 'pie') out.brann = cia('brann', b);
    else if (b.modo === 'tramo') { const Pt = psrTramoPtoSK(psrTramoPoseSK(D.rota), b.X, 0, 900), P = rueDondeSK(D, Pt[0], -Pt[1], Pt[2]); out.brann = ciaSK(put_, t, 'brann', P.x, P.z, { ...q, dir: b.dir, y: P.y }); }
    else if (b.modo === 'cuelga') out.brann = rueColgadoSK(put_, t, rueDondeSK(D, 764, 0, 880), { ...q, anim: 'cuelga' }, 'borde');
    else if (skR && skR.sk7 && skR.sk7.manos) {   /* agarrado por SKI: su muñeca en las manos de SKI */
      const m = skR.sk7.manos, P = lago ? { x: m[0], y: m[1] + (b.sube || 0), z: m[2] + .6 } : (() => { const r = rueRayoSK(m, 880.5); return { x: r[0], y: r[1] + (b.sube || 0), z: 880.5 }; })();
      out.brann = rueColgadoSK(put_, t, P, q, 'munecaN'); } }
  /* PIM, EL OGRO, PLIEGO, BRUSCA */
  if (ve('pim')) out.pim = cia('pim', ruePimSK(t));
  if (ve('ogro') && !out.ogro) out.ogro = cia('ogro', rueOgroSK(t));
  if (ve('pliego') && typeof sk7PliegoSK === 'function') { const s = ruePliegoSK(t), P = rueDondeSK(D, s.x, 0, s.z); out.pliego = sk7PliegoSK(put_, t, P.x, P.z, rueLimpioSK({ ...opc(s.x, s.z), anim: s.anim, t0: s.t0, dir: s.dir, y: P.y })); }
  if (ve('brusca') && typeof monstruoSK === 'function') { const P = rueDondeSK(D, 140, 0, 560); out.brusca = monstruoSK(put_, t, 'brusca', P.x, P.z, { ...opc(140, 560), y: P.y, dir: -1, anim: t > R.silencio && t < R.alba ? 'mirar' : 'masticar' }); }
  /* LA COMPAÑÍA: los tres con nombre y el relleno */
  if (ve('cia')) {
    for (const id in RUE_T_SK) { const [x, z] = RUE_T_SK[id], k = +id.slice(-1), l = rueLlegaSK(t, k + 1, x, z); let s = { x: l.x, z, dir: 1, anim: l.anda ? 'andar' : rueCiaAnimSK(t, k), t0: R.risas + k * .13 };
      if (t > R.silencio + .5) { const h = RUE_HUECO_SK[id], r = rueRutaSK(t, [[R.silencio + .5 + k * .3, x, z], [R.acerca + 4 + k * .4, h[0], h[1]]]); s = { x: r.x, z: r.z, dir: 1, anim: r.mueve ? 'correr' : 'reposo' }; }
      cia(id, s); }
    const lista = []; RUE_CIA_SK.forEach(([x, z, sem], k) => { const l = rueLlegaSK(t, k + 4, x, z), P = rueDondeSK(D, l.x, 0, z); lista.push({ x: P.x, z: P.z, y: P.y, sem, dir: 1, anim: l.anda ? 'andar' : rueCiaAnimSK(t, k) }); });
    ciaRellenoSK(put_, t, lista, L); }
  /* LA FILA QUE SUBE (solo en el plano de la escalera): nueve que suben y echan a andar por el rellano; arriba, el del cuerno */
  if (ve('escalera') && D.escalera) { for (let k = 0; k < 9; k++) { const a = R.A - 1.2 + .45 * k, u = rueTSK(t, a, a + 3.4), e = D.escalera(u); let x = e[0], y = e[1];
      if (u >= 1) { x = -2400 + (t - (a + 3.4)) * 150; y = 0; }
      ciaSK(put_, t, k === 8 ? 'ogro' : 'trasgo', x, 930 + (k % 2) * 28, { ...L, sem: k % 6, dir: 1, anim: 'andar', t0: k * .13, y, habla: false, pos: false }); }
    ciaSK(put_, t, 'trasgo', -2330, 905, { ...L, sem: 3, dir: 1, anim: t >= R.cuerno ? 'cuerno' : 'reposo', t0: R.cuerno, habla: false, pos: false }); }
  /* LA PELEA: los cuatro del corro, el montón, la fila, el del mazo */
  if (ve('pelea') && t >= R.pelea && t < R.numeros + .2) {
    if (t < R.frena + .12) for (let k = 0; k < 4; k++) { const lag = .45 + .3 * k, c0 = rueCorroSK(R.setas, lag); let s;
      if (t < R.caida) { const u = sm(rueTSK(t, R.pelea, R.caida - .1)); s = { x: lerp(-950 - 70 * k, c0.x, u), z: lerp(880 + 25 * k, c0.z, u), dir: 1, anim: u < 1 ? 'correr' : 'remanga' }; }
      else if (t < R.setas) s = { x: c0.x, z: c0.z, dir: 1, anim: t > R.sabemos - .3 ? 'remanga' : 'reposo', t0: R.sabemos - .3 + k * .1 };
      else { const c = rueCorroSK(t, lag); s = { x: c.x, z: c.z, dir: c.dir, anim: 'persigue' }; }
      const P = rueDondeSK(D, s.x, 0, s.z); ciaSK(put_, t, 'trasgo', P.x, P.z, { ...L, sem: k, dir: s.dir, anim: s.anim, t0: s.t0 || 0, y: P.y, habla: k === 0 && rueHablaSK('trasgos', t), quien: 'trasgos', pos: k === 0 }); }
    if (t >= R.frena && t < R.orden - .3) { const c = rueCorroSK(R.frena, .3), P = rueDondeSK(D, c.x, 0, c.z); out.monton = ciaMontonSK(put_, t, P.x, P.z, { ...L, n: 5, u: rueTSK(t, R.frena + .1, R.frena + .7), dir: -1, y: P.y }); } }
  if (ve('pelea') && t >= R.numeros - .3 && t < R.agarra) { const P = rueDondeSK(D, -800, 0, 830); out.fila = ciaFilaSK(put_, t, P.x, P.z, { ...L, dir: 1, nums: [6, 5, 4, 3, 2, 1] }); }
  if (ve('pelea') && t >= K.mazo - 2 && t < K.finTT + 1.6) { const r = rueRutaSK(t, [[K.mazo - 2, -1150, 905], [K.mazo - .45, -725, 872], [K.finTT + .2, -725, 872], [K.finTT + 1.6, -1100, 905]]), at = rueEnSK(t, K.mazo - .45, K.finTT + .2);
    cia('trasgo', { x: r.x, z: r.z, dir: at ? -1 : r.dir || -1, anim: !at ? 'correr' : t < K.mazo + .7 ? 'mazazo' : 'celebra', t0: K.mazo - .3 }, { sem: 2 }); }
  /* EL CAÑÓN, tapado con su lona hasta que dos trasgos lo destapan; la mecha; el fogonazo */
  if (ve('canon')) { const lona = 1 - rueTSK(t, K.lona[0] + .15, K.lona[1]), C = RUE_CANON_SK, P = rueDondeSK(D, C[0], 0, C[1]);
    out.canon = ciaCanonSK(put_, t, P.x, P.z, { ...L, lona, dir: 1, y: P.y, fuego: K.fuego, alza: t > R.canon + 1 ? .3 : 0 });
    if (lona < 1 && typeof ciaUtilSK === 'function') { const Q = rueDondeSK(D, C[0] + 55, 0, C[1] - 45); ciaUtilSK(put_, t, 'lona', Q.x, Q.y, Q.z, { ...L, a: clamp((1 - lona) * 3) }); }
    if (t >= R.canon - 2.5 && t < R.silencio) { cia('trasgo', { x: C[0] - 65, z: C[1] - 20, dir: 1, anim: t >= R.canon && t < R.canon + .7 ? 'destapa' : t > R.canon + 2 ? 'apunta' : 'reposo', t0: R.canon }, { sem: 4 });
      cia('trasgo', { x: C[0] - 95, z: C[1] + 25, dir: 1, anim: t >= R.disparo - 2.6 && t < K.fuego + .2 ? 'mecha' : 'reposo', t0: R.disparo - 2.6 }, { sem: 5 }); } }
  return out; }
/* el vapor del tssss en la bota de SKI (el de E6 va en un sitio fijo: aquí sigue al cuadro) */
function rueVaporSK(put_, t, pie, t0, t1, k = 1) {
  if (!pie || t < t0 || t > t1 + 3 || !PSR_SK.blobVapor) return; const [px, pa, pz] = pie;
  put_(pz - 8, () => { if (pz - CAM.z < 15) return; ctx.save(); ctx.imageSmoothingEnabled = true;
    for (let j = 0; j < 11; j++) { const per = 1.3 + hsh(j, 51) * .8, u = ((t - t0) / per + hsh(j, 52)) % 1, tk = t - u * per; if (tk < t0 || tk > t1) continue;
      const r = (7 + u * 44) * PS(pz) * k, q = PJ(px + 4 + (hsh(j, 53) - .5) * 18 - u * 14, -(pa + 4 + u * 110 * k), pz - 4);
      ctx.globalAlpha = .6 * Math.sin(u * Math.PI) * (j % 2 ? 1 : .7); ctx.drawImage(PSR_SK.blobVapor, q[0] - r, q[1] - r, r * 2, r * 2); }
    ctx.restore(); }); }
/* una onomatopeya en el mundo (encima de todo) */
function rueOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 16)), z)), u = PS(z) * U;
  const px = Math.max(2, Math.min(Math.round(H / 50 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .16) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w * .55, W - w * .55)), Math.round(clamp(p[1], 9 * px, H - 4 * px))); ctx.rotate(o.rot ?? -.1);
  for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s, -w / 2 + dx * px, -7 * px + dy * px, px, o.borde ?? '#140806'); pxText(ctx, s, -w / 2, -7 * px, px, o.col ?? '#fff');
  ctx.restore(); T0(); }
/* las onomatopeyas de cada plano (y el anillo de la nota) */
function rueOnosSK(t, n, O) { const R = SKRUE, K = RUE_K_SK, sk = O.ski, c = sk && sk.cara;
  if (n === 'olla') rueOnoSK('¡CLONC!', t, R.olla, -290, 250, 760, { k: .9 });
  if (O.fila && n === 'fila') filaClacsSK().forEach((tc, j) => rueOnoSK('¡CLAC!', t, tc, -800 + 70 * j + 30, 110 + (j % 2) * 30, 828, { k: .5, dur: .45, rot: j % 2 ? .1 : -.12 }));
  if (n === 'mazazo') rueOnoSK('¡BONG!', t, K.mazo, -845, 170, 828, { k: .85, rot: .08 });
  if (n === 'canon2') rueOnoSK('¡BUM!', t, K.fuego + .12, RUE_CANON_SK[0] + 150, 120, RUE_CANON_SK[1] - 5, { k: 1.1, dur: 1 });
  if (n === 'hueco') { rueOnoSK('¡BUM!', t, K.fuego + .12, 420, 120, 830, { k: 1, dur: .7 }); rueOnoSK('¡CRAC!', t, R.parte, 400, 60, 820, { k: .9, rot: .1 }); }
  if (n === 'borde') rueOnoSK('¡CLINC!', t, K.suelta, 820, 30, 828, { k: .5, dur: .6 });
  if (sk && sk.sk7 && sk.sk7.pie && (n === 'marco' || n === 'pierna')) { const pe = sk.sk7.pie; rueOnoSK('TSSSS', t, R.apoya + .45, pe[0] - 10, pe[1] + 70, pe[2] - 2, { k: .55, dur: 1.3, sube: 30, rot: -.05, col: '#ffe0c8' });
    rueOnoSK('¡CRAC!', t, R.crac + .18, pe[0] - 30, pe[1] + 60, pe[2] - 2, { k: .7, max: .9, rot: .1 }); }
  if (n === 'ogroC') rueNotaSK(t, R.nodobla, sk && sk.sitio && sk.sitio.pecho ? sk.sitio.pecho : c ? [c[0], c[1] - 40, c[2]] : null); }
/* el destello de la nota de Ganga (no se dobla): un anillo frío que se abre desde el filo */
function rueNotaSK(t, t0, p3) { const a = t - t0; if (!p3 || a < 0 || a > 1.4 || p3[2] - CAM.z < 15) return; const p = toPx(PJ(p3[0], -p3[1], p3[2])), r = H * (.04 + a * .3);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(170,214,255,${.6 * (1 - a / 1.4)})`; ctx.lineWidth = Math.max(1, H / 260);
  for (const k of [1, .62]) { ctx.beginPath(); ctx.ellipse(p[0], p[1], r * k, r * k * .7, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); T0(); }

/* =====================================================================
   LOS PLANOS
   ===================================================================== */
function ruePlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : SKRUE.END;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
let RUE_PLANOS_C_SK = null;
function ruePlanosSK() { if (RUE_PLANOS_C_SK) return RUE_PLANOS_C_SK; const R = SKRUE;
  return RUE_PLANOS_C_SK = [[R.A, 'escalera', 1.02], [R.fila + .9, 'general', 1.02], [R.hora - .2, 'brannM', 1.03], [R.depie - .1, 'depie', 1.03], [R.firmado - .15, 'brannM', 1.03],
    [R.nadie - .12, 'skiM', 1.04], [R.defuera - .2, 'dos', 1.02], [R.nolopone - .12, 'pliego', 1.04], [R.copia1, 'copia', 1], [R.nolopone2 - .12, 'brannC', 1.04], [R.malas - .14, 'compania', 1.02],
    [R.buenas - .12, 'brannM', 1.04], [R.risas, 'compania', 1.03], [R.pimquieto, 'pim', 1.04], [R.pelea, 'general', 1.01], [R.caida - .15, 'caida', 1.02], [R.setas - .1, 'corro', 1.01],
    [R.frena - .12, 'monton', 1.03], [R.olla - 1, 'olla', 1.02], [R.orden - .2, 'orden', 1.04], [R.numeros - .12, 'fila', 1.02], [RUE_K_SK.mazo - .6, 'mazazo', 1.02],
    [R.desdecuando - .12, 'compania', 1.02], [R.fuera - .12, 'pim', 1.04], [R.agarra - .35, 'ogro', 1], [R.nodobla - .2, 'ogroC', 1.04], [R.zumban - .3, 'ogroT', 1.02],
    [R.cuentas - .14, 'cuentas', 1.03], [R.canon - .2, 'canon', 1.02], [R.blanco - .2, 'skiT', 1.04], [R.barato - .15, 'brannT', 1.02], [R.disparo - .9, 'canon2', 1.03],
    [R.disparo + .18, 'hueco', 1.01], [R.cuelga + .4, 'vertigo', 1.01], [R.silencio + 1.7, 'silencio', 1.01], [R.acerca + .1, 'borde', 1.03], [R.ski - .1, 'contra', 1.03],
    [R.quehaces - .12, 'picado', 1.02], [R.presupuesto - .12, 'contra', 1.03], [R.comosale - .12, 'picado', 1.02], [R.mal - .12, 'contra', 1.04], [R.levanta - .1, 'borde', 1.03],
    [R.mirabrann - .1, 'picado', 1.02], [R.personal - .12, 'skiB', 1.04], [R.pausa - .1, 'bordeAncho', 1.03], [R.nose - .12, 'skiB', 1.05], [R.suelta - .2, 'borde', 1.02],
    [R.resbala - .1, 'picado', 1.03], [R.apoya - .2, 'marco', 1.04], [R.eter - .1, 'pierna', 1.05], [R.planta - .1, 'marcoAncho', 1.02], [R.palanca - .1, 'contra', 1.02],
    [R.caen - .1, 'caen', 1.02], [R.alba - .1, 'alba', 1.03], [R.cumplido - .15, 'pliegoF', 1.04]]; }
/* las cámaras: un encuadre de E6 ([x, z, ps, yc, sy, cz, cy (, tx)] o {cab, zoom}) o una función (t, P) que lo da */
const RUE_CAM_SK = {
  escalera: [-2620, 930, 1.0, -230, 40, -1800, -300], general: [-380, 800, 1.05, -100, 90, -700, -260], brannM: [-430, 880, 2.0, -170, 20, 200, -175], depie: [-170, 610, 2.4, -90, 20, 150, -100],
  skiM: [-150, 610, 3.6, -100, 0, 300, -108], dos: [-320, 760, 1.8, -110, 60, 0, -170], pliego: [-405, 790, 4.4, -60, -90, 380, -65], brannC: [-480, 880, 3.3, -205, 10, 420, -210],
  compania: [-860, 900, 1.7, -110, 60, -100, -180], pim: [20, 650, 3.8, -50, 30, 380, -60], caida: [-190, 720, 1.7, -90, 40, 0, -150], corro: [0, 720, 1.8, -80, 70, -250, -200],
  monton: [-180, 760, 2.0, -80, 40, 150, -130], olla: [-245, 760, 2.2, -110, 40, 150, -150], orden: [-335, 800, 3.6, -70, -60, 420, -80], fila: [-620, 840, 2.3, -70, 40, 250, -110],
  mazazo: [-800, 845, 2.6, -90, 40, 350, -110], ogro: (t, P) => { const o = rueOgroSK(t); return [clamp(o.x - 60, -150, 900), 800, 1.5, -110, 40, 0, -130]; },
  ogroC: (t, P) => { const o = rueOgroSK(t); return [o.x - 45, 800, 3.0, -115, 0, 430, -125]; }, ogroT: [960, 820, 1.6, -110, 50, 150, -130],
  cuentas: [600, 900, 1.6, -150, 40, 120, -170], canon: [-560, 900, 1.6, -80, 60, -300, -170], skiT: [935, 830, 3.2, -100, 10, 420, -105], brannT: [790, 870, 1.55, -150, 40, 100, -170],
  canon2: [-735, 950, 2.4, -60, 40, 450, -80], hueco: [560, 860, 1.4, 20, 30, -500, -230], vertigo: [100, 900, .21, 700, -40, -4200, -1400], silencio: [520, 860, .78, -160, 0, -1100, -60],
  borde: [790, 880, 1.9, 0, 30, 270, -130], skiB: [835, 830, 3.6, -100, -70, 440, -40], bordeAncho: [760, 860, 1.35, 40, 0, -100, -160], marco: [835, 830, 3.4, -5, 50, 560, -40],
  pierna: [835, 830, 5.2, -12, 20, 640, -40], marcoAncho: [810, 850, 2.2, 0, 60, 400, -70], caen: [930, 840, 2.0, -40, 80, 300, -110], alba: [520, 860, .78, -160, 0, -1100, -60],
  pliegoF: [20, 640, 3.0, -50, 40, 330, -70],
  picado: { cab: [770, -380, 700, 1.2], zoom: 1, ty: 0 }, contra: { cab: [740, 2300, 660, -1.47], zoom: 2.4, ty: 0 } };
const RUE_LAGO_SK = new Set(['picado', 'contra']);
/* dónde van los bocadillos (bocDraw: POS por debajo de la mitad de la pantalla → el bocadillo va arriba): de serie abajo (.3); arriba (.72) donde abajo taparía lo que se nombra */
const RUE_POS_SK = { picado: .72, pliegoF: .72, ogroC: .72 };
/* quién sale en cada plano (los demás no se pintan: más barato) */
const RUE_QUIEN_SK = { escalera: ['escalera'], pliego: ['pliego', 'brann', 'ski'], brannC: ['brann', 'pliego'], pim: ['pim', 'ski'], skiM: ['ski', 'brusca', 'pliego'], orden: ['ski', 'pliego', 'brann'], fila: ['ski', 'pliego', 'pelea', 'brann', 'pim'], mazazo: ['ski', 'pliego', 'pelea', 'pim'],
  ogroC: ['ski', 'brann'], skiT: ['ski', 'ogro'], cuentas: ['brann', 'ski', 'ogro'], brannT: ['brann', 'ski', 'ogro'], canon2: ['canon', 'cia', 'pim'], borde: ['ski', 'brann', 'pim', 'cia', 'ogro'],
  skiB: ['ski', 'brann'], marco: ['ski', 'brann'], pierna: ['ski', 'brann'], marcoAncho: ['ski', 'brann'], picado: ['ski', 'brann'], contra: ['ski', 'brann'], caen: ['ski', 'brann'],
  pliegoF: ['pliego', 'brusca', 'pim', 'cia'] };
function rueCamSK(t, P, sh) { let c0 = RUE_CAM_SK[P.n] || RUE_CAM_SK.general; if (typeof c0 === 'function') c0 = c0(t, P); const c = { ...psrCamSK(c0) }, k = lerp(1, P.k, sm(P.u));
  c.zoom *= k; c.ty = (c.ty || 0) * k; c.tx = (c.tx || 0) * k; if (sh > .01 && !RUE_LAGO_SK.has(P.n)) { c.tx += Math.sin(t * 71) * sh * 1.4; c.ty += Math.cos(t * 57) * sh; } return c; }
/* los papeles: las tres copias del contrato, una encima de otra (la tercera, la de los impuestos) */
function rueCopiasSK(t) { const R = SKRUE, i = t < R.copia2 ? 0 : t < R.copia3 ? 1 : 2, c0 = [R.copia1, R.copia2, R.copia3][i], g = rueTSK(t, c0, c0 + .25);
  ciaInsertoSK(t, 'copias', { cual: i + 1, u: rueTSK(t, R.copia1, R.copia1 + .35), x: .5 + (i - 1) * .012 * (1 - sm(g)), y: .5 - .012 * Math.sin(g * Math.PI), rot: [-.02, .01, -.006][i], luz: 1 }); }

/* =====================================================================
   LA ESCENA
   ===================================================================== */
function sceneRuedaSK(t) { const R = SKRUE, K = RUE_K_SK, P = ruePlanoSK(t, ruePlanosSK()), n = P.n; SHX = 0; SHY = 0;
  const pos = H * (RUE_POS_SK[n] ?? .3);
  if (n === 'copia') { rueCopiasSK(t); if (typeof postFx === 'function') postFx(t, { tone: [255, 214, 182], vig: .8, paper: .03 }); }
  else rueMarcoSK(() => {
    const golpe = (a, k, d = 6) => t >= a && t < a + 1.2 ? k * Math.exp(-(t - a) * d) : 0;
    const sh = golpe(R.olla, 3) + golpe(K.mazo, 4) + golpe(K.fuego + .12, 9, 4) + golpe(R.parte, 4) + golpe(R.cede, 3, 3) + golpe(R.crac + .18, 5, 7) + golpe(K.aterriza, 3) + golpe(K.cae1, 2.5);
    camSet(rueCamSK(t, P, sh));
    let O = null, cab = false;
    psrPasarelaSK(put, t, { tsss: false, ascuas: n === 'vertigo' ? 110 : 70, items: (put_, tt, D) => { O = rueRepartoSK(put_, tt, D, { quien: RUE_QUIEN_SK[n] }); cab = !!D.cab; } });
    if (O && !cab) rueOnosSK(t, n, O);   /* después del cierre del decorado: encima de todo */
  });
  POS.ski = POS.brann = POS.pliego = POS.trasgos = POS.pim = POS.grimr = POS.rescoldo = pos; }

/* =====================================================================
   LOS TIEMPOS PARA LA MÚSICA (65_musica.js los lee y manda sobre sus reservas)
   ===================================================================== */
function rueTiemposSK() { const R = SKRUE, K = RUE_K_SK, cl = typeof filaClacsSK === 'function' ? filaClacsSK() : null, cada = (a, b, p) => { const o = []; for (let x = a; x < b - 1e-6; x += p) o.push(+x.toFixed(3)); return o; };
  let plof = R.silencio + .3; try { const T = psrTiemposSK(); if (T && T.plof) plof = T.plof; } catch (e) { }
  /* los números de Pliego: cuando la lengua sale del todo en su animación 'numero' */
  let nums = cada(R.numeros + .2, R.empuja - .2, .45); try { const L = REP_ANIM_SK.pliego.numero, Tp = REP_ANIM_T_SK.pliego.numero, o = [];
    for (let x = R.numeros, c = 0; x < R.empuja; x += Tp, c++) { const f = L[c % L.length]; if (f.lengua >= .9 && !(L[(c - 1 + L.length) % L.length].lengua >= .9)) o.push(+x.toFixed(3)); } if (o.length) nums = o; } catch (e) { }
  return { SKRUE: { cuerno: R.cuerno, fila: [R.fila, R.hora - .2], copias: [R.copia1 + .1, R.copia2 + .1, R.copia3 + .1], cierra: K.cierra, risas: R.risas, pelea: R.pelea,
    corre: [R.setas, R.frena], frena: R.frena + .07, olla: R.olla, numeros: nums, empuja: R.empuja, domino: cl || undefined, mazazo: +K.mazo.toFixed(3), suelo: +K.suelo.toFixed(3), vuelve: +K.vuelve.toFixed(3),
    agarra: R.agarra + .1, nodobla: R.nodobla, zumban: R.zumban, aterriza: +K.aterriza.toFixed(3), cuentas: cada(R.cuentas + .16, R.dedo - .1, .35), dedo: R.dedo + .2, canon: R.canon + .2, blanco: R.blanco,
    disparo: R.disparo, parte: R.parte, cede: R.cede, impacto: plof, suelta: +K.suelta.toFixed(3), manos: +K.agarra2.toFixed(3), resbala: [R.resbala, R.apoya - .1], apoya: [R.apoya + .4, R.crac],
    crac: R.crac + .12, eter: R.eter, palanca: [R.palanca, R.sube], caen: [R.caen + .3, +K.cae1.toFixed(3)], alba: R.alba, campana: R.campana + .1 } }; }
