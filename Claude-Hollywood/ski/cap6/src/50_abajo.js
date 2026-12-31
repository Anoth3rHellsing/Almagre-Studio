/* =====================================================================
   SKI · CAPÍTULO 6 «PAGA DOBLE» · ESCENAS 1 Y 2 (director D4) · prefijo aba, sufijo SK
   sceneGrandeSK (SKGRA)  LA PRADERA DE ALFOMBRA, DE NOCHE (casPraderaSK, o.dia 0 hasta el clic). Con t < SKGRA.A pinta su primer cuadro, quieto: la
     cara de porcelana de la Durmiente en la claraboya, con un ojo abierto (casa con el final del capítulo 5, y el iris de la cabecera se abre sobre
     ella). Tres motas caen por delante de la cara (el iris las sigue: o.mira); CORTE: caen en la lana, FUMF (o.aplasta), SKI y Brusca se hunden
     hasta la cintura y hasta los cuernos, y Pliego, que pesa poco, rebota y SE QUEDA ENCIMA DE LAS PUNTAS (su y es D.lana: lo que pisa). SKI mira
     arriba: el cielo de papel pintado; la Durmiente, con el ojo que los sigue. La conversación en la lana; «Es grande» en el plano general, donde
     son tres motas. SKI mira alrededor: la pata de la silla (panorámica de abajo arriba), el dedal; Pliego se mide con su hilo encima de la lana.
     El rumor (la lana tiembla), la canica que les pasa por detrás (jugCanicaSK por D.canica(u), la lana aplastada a su paso y un temblor de
     cámara), el susto, y la canica que se va rodando. El CLIC: la lámpara del techo se enciende sola (o.clic) y es de día: Brusca pasta alfombra.
   sceneRegimientoSK (SKREG)  EL CAMPAMENTO (casCampamentoSK, de día). El tambor fuera de cuadro (los tres giran la cabeza). La columna de
     soldaditos desfila a cámara lenta por la calle pisada (jugTropaSK, avanzando con jugCaminoSK: los pies no patinan); los tres miran desde la
     lana. «Un... dos...»: el último se queda con el pie en el aire en SKREG.undosP (a la vez que su bocadillo se congela) y los demás siguen sin
     volverse. Dos ordenanzas vienen andando, lo cogen rígido como una tabla (jugCamillaSK), lo llevan y lo echan en el carro, encima de los otros
     diez (jugCarroSK, en la cuneta de la calle). EL PATIO DE ARMAS, delante del cuartel, con la fila de la revista detrás en firmes: llega el
     Coronel, repasa a SKI, le da la vuelta (SKI 'girado'), le busca la llave en la espalda; el diálogo; el «ooooh» de la fila (las cabezas giran
     muy despacio); «¡Un autónomo!» señalándolo; Pliego se abre: «Como yo». EL APARTE junto a la tienda, con el ordenanza pegado a la espalda del
     Coronel: se queda sin cuerda a media palabra (SKREG.sepaP, inclinado y quieto; la llave de la espalda deja de girar) y el ordenanza lo
     sacude; el «doble de qué»; Pliego llega a saltitos con la lengua fuera y el contrato en inserto (se escribe con su voz); SKI firma EN LA
     LENGUA de Pliego mientras el Coronel firma sus tres copias; el gorro de papel (pasa de la mano del Coronel a la cabeza de SKI cuando la mano
     llega: skiEstadoSK se corrige solo hasta ese instante); el anticipo (la bolsa, en la mano de SKI desde que el Coronel la suelta); Grímr y
     «De quien vive en ella…»: la cámara sube despacio desde los tres hacia el papel pintado y, en «no he dicho nada», corte a la claraboya: la Durmiente sigue mirando.
   Lo de otros: E3 (28_casa.js: casPraderaSK, casCampamentoSK, CAS_ENC_SK, casCamSK) · K3 (17_juguetes.js: jugCoronelSK, jugSoldadoSK,
   jugOrdenanzaSK, jugTropaSK, jugCamillaSK, jugCarroSK, jugCaminoSK, jugCanicaSK, jugInsertoPintaSK) · K4 (skiSK: lana, miraArriba, susto,
   girado, firma; monstruoSK 'brusca'; seresSK 'pliego', pliegoLenguaSK) · continuidad: skiEstadoSK, botonesSK, atuendoSK (05_base.js).
   Todo con guarda (typeof) donde la pieza es de otro. La noche: el velo azul lo pone D.fin() (a todos): no se pasa o.noche a los juguetes.
   Los sitios donde acaban y empiezan: ABA_SITIOS_SK. Los instantes para la música y el sonido: abaTiemposSK() (al final del archivo).
   ===================================================================== */
const abaTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function abaPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1.03, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre ([x, z, ps, yc, sy, cz, cy (, tx)]), una función (t, P) que lo da, o una cámara; con un empuje lento hasta el corte */
function abaCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? casCamSK(c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* la línea de DLG que se está diciendo (con su cola) · si se está escribiendo · cuánto brilla Grímr (0…1) */
function abaLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function abaHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function abaGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, abaTSK(t, d.t - .1, d.t + .1) * (1 - abaTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
/* una onomatopeya en letra pixel, en un punto del mundo (x, alto, z): sube un poco y se va */
function abaOnoSK(s, t, t0, x, h, z, o = {}) { const a = t - t0, dur = o.dur ?? .8; if (!s || a < 0 || a > dur || z - CAM.z < 15 || typeof pxText !== 'function') return; const p = toPx(PJ(x, -(h + a * (o.sube ?? 22)), z)), u = PS(z) * U;
  const px = Math.max(Math.max(2, Math.round(H / 180 * (o.k ?? 1))), Math.min(Math.round(H / 46 * (o.max ?? 1)), Math.round(u * 2.1 * (o.k ?? 1) * (1 + .6 * Math.exp(-a * 12))))), w = s.length * 6 * px - px;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((dur - a) / .18) * clamp(a / .03) * (o.a ?? 1); ctx.translate(Math.round(clamp(p[0], w / 2 + 8, W - w / 2 - 8)), Math.round(clamp(p[1], 9 * px, H - 4 * px))); ctx.rotate(o.rot ?? -.08);
  for (let pas = 0; pas < 2; pas++) for (let i = 0; i < s.length; i++) { if (s[i] === ' ') continue; const by = Math.round((hsh(i, Math.floor(t * 20)) - .5) * 1.4) * px * (a < .25 ? 1 : 0), xx = -w / 2 + i * 6 * px, yy = by - 7 * px;
    if (!pas) for (const [dx, dy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) pxText(ctx, s[i], xx + dx * px, yy + dy * px, px, o.sombra ?? '#1a1a22'); else pxText(ctx, s[i], xx, yy, px, o.col ?? '#f4efe2'); }
  ctx.restore(); T0(); }
/* SKI, siempre con la continuidad del capítulo (skiEstadoSK), la luz del sitio (D.opcSK), la cara de su línea y los ojos de Grímr encendidos mientras
   habla la máscara. o.est: lo que corrige al estado (el gorro antes de que llegue la mano). Anota POS.ski y POS.grimr. */
function abaSkiSK(put_, t, x, z, D, o = {}) { if (typeof skiSK !== 'function') return null; const { est, sinGrimr, ...resto } = o, q = { ...skiEstadoSK(t, est), ...(D && D.opcSK ? D.opcSK(x, z) : {}), ...resto };
  if (q.expr === undefined) { const d = abaLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  if (typeof relHaloSK === 'function' && q.halo !== false && D && z - CAM.z > 60) relHaloSK(put_, x, (q.y || 0) + 80, z + 4, t < SKGRA.clic + .32 ? 0 : 1);
  const R = skiSK(put_, t, x, z, q), g = sinGrimr ? 0 : abaGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15 && (q.vista || 'tres4') !== 'espalda' && q.anim !== 'girado') { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, 36 * s), '255,170,70', .45 * pul); LGF(p[0], p[1], Math.max(6, 12 * s), '255,236,170', .45 * pul); }); }
  if (POS.ski !== undefined) POS.grimr = POS.ski; return R; }
/* Brusca (monstruoSK) y Pliego (seresSK), con la luz del sitio. PLIEGO PESA POCO: en la lana se queda encima de las puntas (su y es D.lana(x, z),
   lo que pisa; en lo pisado, 14 cm). o.bote: lo que rebota sobre eso. */
function abaMonSK(put_, t, id, x, z, D, o = {}) { const f = id === 'pliego' && typeof seresSK === 'function' ? seresSK : typeof monstruoSK === 'function' ? monstruoSK : null; if (!f) return null;
  const { bote, ...q } = o, y = id === 'pliego' && D && D.lana ? D.lana(x, z) + (bote || 0) : undefined;
  return f(put_, t, id, x, z, { ...(D && D.opcSK ? D.opcSK(x, z) : {}), ...(y !== undefined ? { y, sombra: false } : {}), ...q }) || null; }
/* el oscurecido de un inserto */
function abaVeloSK(a) { if (a <= .01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(14,8,10,${.6 * a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }

/* =====================================================================
   LOS SITIOS (cm; planta de E3 en 28_casa.js). Los demás los leen para casar.
   ABA_SITIOS_SK.caen: donde caen (= CAS D.suelo de la pradera): SKI (150, 1300) mirando a la derecha, Brusca (−70, 1390), Pliego (340, 1340)
     encima de la lana. Así acaba SKGRA (de día, SKI con la cabeza levantada hacia la lámpara) y así empieza SKREG (el tambor).
   ABA_SITIOS_SK.calle: junto a la calle del desfile, en la lana: SKI (2980, 1320), Brusca (2830, 1385), Pliego (3110, 1300); todos mirando a +x.
   ABA_SITIOS_SK.patio: el patio de armas (pisado): SKI (3360, 1880) mirando a +x, el Coronel (3428, 1874) mirando a −x, Brusca (3205, 1955),
     Pliego (3255, 1815). La fila de la revista: CAS D.fila (x 3105 + 90·i, z 2080), doce soldados en firmes.
   ABA_SITIOS_SK.aparte: junto a la tienda: SKI (2684, 2000) mirando a +x, el Coronel (2768, 1996) mirando a −x, su ordenanza (2880, 2010) detrás de
     él, Pliego (2600, 1985). ASÍ ACABA SKREG: SKI con el gorro de papel y la bolsa de 20 botones, de pie en el aparte; la escena 3 (D5) empieza en
     la escalera: no hace falta casar el sitio, pero sí lo que lleva (skiEstadoSK / botonesSK).
   ABA_SITIOS_SK.carro: el carro de los parados (K3), en la cuneta de la calle: (4430, 1585), mirando a −x, con diez y, desde SKREG.carro + 0,95,
     once. El que se para: (4205, 1510), el último de la columna. (El carro de E3 del patio se apaga: o.carro false.)
   ===================================================================== */
const ABA_SITIOS_SK = {
  caen: { ski: [150, 1300], brusca: [-70, 1390], pliego: [340, 1340] },
  calle: { ski: [2980, 1320], brusca: [2830, 1385], pliego: [3110, 1300] },
  patio: { ski: [3360, 1880], coronel: [3428, 1874], brusca: [3205, 1955], pliego: [3255, 1815] },
  aparte: { ski: [2684, 2000], coronel: [2768, 1996], ordenanza: [2880, 2010], pliego: [2600, 1985] },
  carro: [4430, 1585], parado: [4205, 1510], columna: { z: 1510, n: 14, paso: 74 } };

/* =====================================================================
   1 · ES GRANDE (SKGRA)
   ===================================================================== */
const ABA_GRA_SK = {
  get cae() { return { ski: SKGRA.A + 1.52, brusca: SKGRA.A + 1.64, pliego: SKGRA.A + 1.74 }; },   /* cuando tocan la lana (FUMF) */
  get motas() { return [SKGRA.A + .12, SKGRA.cielo - 1.9]; },                                      /* caen por delante de la cara */
  get corte() { return SKGRA.cielo - 1.9; },                                                       /* corte a la lana */
  get luz() { return SKGRA.clic + .32; },                                                          /* la lámpara se enciende */
  get susto() { return ABA_GRA_SK.canT(.455) - .12; },                                              /* la canica pasa por detrás de SKI */
  /* la canica: u (el de D.canica) en cada instante; entra en cuadro hacia u .25 y pasa por detrás de SKI en u .455 */
  canU(t) { const a = t - (SKGRA.canica + 1.75); return .455 + (a < .5 ? a * .158 : .079 + (a - .5) * .062); },   /* al pasarlos, la lana la va frenando */
  canT(u) { return SKGRA.canica + 1.75 + (u - .455) / .158; } };
/* la caída: altura (cm) de cada uno sobre la lana en t (de 800 cm al llegar, acelerando) y el bote de Pliego después */
function abaGraCaidaSK(t, quien) { const tc = ABA_GRA_SK.cae[quien], dur = .46, u = abaTSK(t, tc - dur, tc); if (t < tc) return 800 * (1 - u * u);
  if (quien === 'ski') { const a = t - tc; return a < .12 ? lerp(0, -118, a / .12) : a < .82 ? -118 : a < 1.0 ? lerp(-118, 9, sm((a - .82) / .18)) : a < 1.12 ? lerp(9, 0, (a - 1) / .12) : 0; }   /* la lana se lo traga y, al rato, asoma */
  if (quien !== 'pliego') return 0; const a = t - tc; return a < 1.2 ? Math.abs(Math.sin(a * 7.5)) * 46 * Math.exp(-a * 3.4) : 0; }
function abaGraSkiSK(t) { const S = SKGRA, G = ABA_SITIOS_SK.caen, A = ABA_GRA_SK, [x, z] = G.ski, tc = A.cae.ski;
  if (t < tc) return { x, z, y: abaGraCaidaSK(t, 'ski'), dir: 1, anim: 'patalea', rot: 1.2 - 1.2 * abaTSK(t, tc - .5, tc) };
  if (t < S.cielo - .5) return { x, z, y: abaGraCaidaSK(t, 'ski'), dir: 1, anim: 'reposo', expr: 'alarma' };
  if (t >= S.cielo && t < S.durmiente) return { x, z, dir: -1, vista: 'espalda', anim: 'reposo' };
  if (t < S.peligro - .3) return { x, z, dir: 1, anim: 'miraArriba' };
  if (t >= S.mira && t < S.silla + .2) { const k = t - S.mira; return { x, z, dir: k < .55 ? -1 : k < 1.15 ? 1 : -1, anim: k > 1.15 ? 'miraArriba' : 'reposo' }; }
  if (t >= S.silla + .2 && t < S.dedal + .2) return { x, z, dir: -1, anim: 'miraArriba' };
  if (t >= S.rumor && t < A.susto) return { x, z, dir: 1, anim: 'reposo', expr: t > S.rumor + .6 ? 'alarma' : undefined };
  if (t >= A.susto && t < A.susto + .6) return { x, z, dir: 1, anim: 'susto', t0: A.susto, expr: 'alarma' };
  if (t >= A.susto + .6 && t < S.juguete) return { x: x - 21, z, dir: -1, anim: 'reposo', expr: 'alarma' };
  if (t >= A.susto + .6 && t < S.clic) return { x: x - 21, z, dir: 1, anim: 'reposo' };
  if (t >= S.clic) return { x: x - 21, z, dir: 1, anim: t < S.dia + .3 ? 'reposo' : 'miraArriba' };
  return { x, z, dir: 1, anim: 'reposo' }; }
function abaGraBruscaSK(t) { const S = SKGRA, [x, z] = ABA_SITIOS_SK.caen.brusca, tc = ABA_GRA_SK.cae.brusca;
  if (t < tc) return { x, z, y: abaGraCaidaSK(t, 'brusca'), dir: 1, anim: 'mirar', rot: Math.sin(t * 9) * .6 };
  if (t < tc + 1.6) return { x, z, dir: 1, anim: 'mirar' };
  if (t >= S.canica + 1.2 && t < S.yeso + .4) return { x, z, dir: 1, anim: 'mirar' };
  if (t >= S.dia - .3) return { x, z, dir: 1, anim: 'pasta', t0: S.dia - .3 };
  return { x, z, dir: 1, anim: 'masticar' }; }
function abaGraPliegoSK(t) { const S = SKGRA, [x, z] = ABA_SITIOS_SK.caen.pliego, tc = ABA_GRA_SK.cae.pliego, b = abaGraCaidaSK(t, 'pliego');
  if (t < tc) return { x, z, bote: b, dir: -1, anim: 'asustado', rot: t * 7 };
  if (t >= S.hilo && t < S.boton) return { x, z, dir: -1, anim: 'mideHilo', t0: S.hilo };
  if (t >= S.canica + 1.2 && t < S.yeso + .8) return { x, z, dir: -1, anim: 'asustado' };
  return { x, z, bote: b, dir: -1, anim: abaHablaSK('pliego', t) ? 'hablar' : 'reposo' }; }
/* las tres motas por delante de la cara (plano de la Durmiente): en el mundo, a 80 m, cayendo de 6400 a 1200 cm */
function abaGraMotasSK(put_, t, D) { const [t0, t1] = ABA_GRA_SK.motas, u = abaTSK(t, t0, t1); if (u <= 0 || u >= 1) return; const x0 = -2860, z = 8200;
  [['ski', 0, 0], ['brusca', -170, .1], ['pliego', 150, .2]].forEach(([id, dx, d]) => { const v = clamp((u - d * .4) / (1 - .12)), y = 6400 - 5200 * v * v, x = x0 + dx + Math.sin(t * 2 + dx) * 20, rot = t * (3 + d * 6) + dx;
    if (id === 'ski') abaSkiSK(put_, t, x, z, null, { y, anim: 'caida', i: 2, dir: 1, rot, sombra: false, sinGrimr: true, pos: false });
    else abaMonSK(put_, t, id, x, z, null, { y, anim: id === 'brusca' ? 'mirar' : 'asustado', rot, sombra: false, pos: false }); }); }
/* la noche de cuento: el papel pintado se tiñe de azul (solo el fondo: la lana y la gente conservan su color) */
function abaNocheSK(put_, k) { put_(5001, () => { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = k; ctx.fillStyle = 'rgb(112,134,232)'; ctx.fillRect(0, 0, W, H); ctx.restore(); T0(); }); }
function sceneGrandeSK(t) { t = Math.max(t, SKGRA.A); T_TP = t; SHX = 0; SHY = 0; const S = SKGRA, A = ABA_GRA_SK, G = ABA_SITIOS_SK.caen, E = CAS_ENC_SK.pradera;
  const C = {
    cara: E.durmiente,
    caen: [170, 1330, 2.1, -120, 110, 480, -118],
    arriba: [165, 1300, 3.7, -112, 70, 860, -112],
    cielo: (tt, P) => casCamSK([20, 1300, 1.7, -100, 232, 560, -104], [-420, 1300, .74, -100, 268, 80, -112], sm(P.u * 1.05)),   /* SKI, de espaldas, y lo que mira: todo, enorme */
    durm: E.durmiente,
    ojo: E.ojo,
    grupo: [120, 1340, 2.1, -100, 120, 360, -108],
    ski: [128, 1300, 3.6, -112, 60, 840, -108],
    general: (tt, P) => casCamSK([110, 1300, 2.2, -100, 200, 500, -112], [-260, 1300, .42, -100, 262, -900, -128], sm(P.u * 1.02)),
    mira: [150, 1305, 2.5, -110, 130, 620, -106],
    silla: (tt, P) => casCamSK([-150, 1300, 1.05, -96, 236, 620, -100], [-420, 1300, .62, -96, 296, 250, -110], sm(abaTSK(tt, P.a + .1, P.b - .1))),
    dedal: [560, 1330, 1.25, -100, 150, 560, -112],
    hilo: [372, 1340, 4.6, -92, 70, 1040, -104],
    pli: [250, 1320, 2.7, -104, 100, 760, -106],
    rumor: [140, 1310, 2.4, -96, 150, 700, -104],
    canica: [640, 1400, .92, -100, 190, 250, -118],
    cerca: [120, 1300, 2.0, -100, 200, 420, -106],
    va: [-215, 1300, 1.42, -100, 170, 350, -112],
    lampara: E.lampara,
    dia: (tt, P) => casCamSK([-120, 1300, 1.0, -100, 250, 200, -110], [-420, 1300, .6, -100, 270, -100, -116], sm(P.u)),
  };
  const P = abaPlanoSK(t, [[S.A, 'cara', 1.05], [A.corte, 'caen', 1.02], [A.cae.ski + .76, 'arriba', 1.03], [S.cielo, 'cielo', 1], [S.durmiente, 'durm', 1.07], [S.durmiente + 1.55, 'ojo', 1.03],
    [S.peligro - .15, 'grupo', 1.02], [S.nohay - .1, 'ski', 1.05], [S.grande - .1, 'general', 1], [S.mira, 'mira', 1.02], [S.silla, 'silla', 1], [S.dedal, 'dedal', 1.04], [S.hilo, 'hilo', 1.04],
    [S.boton + 1.1, 'pli', 1.02], [S.nolodigas - .1, 'ski', 1.05], [S.rumor, 'rumor', 1.03], [S.canica, 'canica', 1], [A.canT(.4), 'cerca', 1], [S.yeso - .05, 'va', 1], [S.juguete + .3, 'ski', 1.04],
    [S.mata - .1, 'grupo', 1.03], [S.jugando - .1, 'ski', 1.06], [S.clic - .2, 'lampara', 1.02], [S.dia, 'dia', 1]]), n = P.n;
  camSet(abaCamSK(t, P, C)); fill('#1a1030');
  const cu = A.canU(t), canica = t >= S.canica - .5 && cu < 1.25 ? cu : null, tiembla = t >= S.rumor && t < S.yeso + 1 ? abaTSK(t, S.rumor, S.canica + 1) * (1 - abaTSK(t, S.yeso, S.yeso + 1)) : 0;
  if (canica != null && cu > .3 && cu < .62) { const k = (1 - Math.abs(cu - .455) / .16) * (n === 'cerca' ? 1 : .5); SHX = Math.round(Math.sin(t * 61) * 3 * k * H / 720); SHY = Math.round(Math.sin(t * 47 + 1) * 2 * k * H / 720); }
  else if (tiembla > .05) SHX = Math.round(Math.sin(t * 53) * tiembla * H / 720);
  const ap = [], cae = A.cae; for (const q of ['ski', 'brusca', 'pliego']) if (t >= cae[q]) ap.push({ x: G[q][0], z: G[q][1], r: q === 'pliego' ? 70 : 110, t0: cae[q] });
  const s = abaGraSkiSK(t), b = abaGraBruscaSK(t), p = abaGraPliegoSK(t), lejos = n === 'cara' || n === 'cielo' || n === 'durm' || n === 'ojo' || n === 'lampara';
  const teloN = { caen: .5, arriba: .55, grupo: .55, ski: .6, mira: .5, dedal: .5, hilo: .55, pli: .55, rumor: .6, cerca: .4, va: .45, canica: .4, silla: .3, cielo: .2, general: .3 }[n] || 0;
  casPraderaSK(put, t, { grado: t < A.luz ? .46 : GRADO6_SK, dia: 0, clic: A.luz, ojo: 1, mira: n === 'cara' ? [lerp(.65, .3, abaTSK(t, A.motas[0], A.motas[1])), lerp(-.25, .95, abaTSK(t, A.motas[0], A.motas[1]))] : [.42, .9],
    canica, tiembla, aplasta: ap, pisan: t >= cae.ski ? [[s.x, s.z + 4], [G.brusca[0], G.brusca[1] + 4]] : [],
    items: (put_, tt, D) => {
      if (t < A.luz) abaNocheSK(put_, n === 'cara' || n === 'durm' || n === 'ojo' ? .35 : .85);
      if (teloN && t < A.luz) relTelonSK(put_, [n === 'hilo' || n === 'pli' ? 320 : n === 'dedal' ? 700 : s.x, 110, 1300], n === 'silla' || n === 'cielo' || n === 'general' || n === 'canica' ? 1.5 : 1.05, teloN, '10,14,58');
      if (n === 'cara') { abaGraMotasSK(put_, t, D); return; }
      if (lejos && n !== 'cielo') return;
      if (canica != null && typeof jugCanicaSK === 'function') { const c = D.canica(clamp(canica, -.1, 1.25)); jugCanicaSK(put_, t, c.x, c.z, { d: c.d, giro: c.giro }); }
      {
        const R = abaSkiSK(put_, t, s.x, s.z, D, { anim: s.anim, t0: s.t0 ?? 0, i: s.i, dir: s.dir, y: s.y, ...(s.vista ? { vista: s.vista } : {}), rot: s.rot, expr: s.expr, sinGrimr: n === 'general' || n === 'canica' || n === 'va' });
        abaMonSK(put_, t, 'brusca', b.x, b.z, D, { anim: b.anim, t0: b.t0 ?? 0, dir: b.dir, y: b.y, rot: b.rot });
        abaMonSK(put_, t, 'pliego', p.x, p.z, D, { anim: p.anim, t0: p.t0 ?? 0, dir: p.dir, bote: p.bote, rot: p.rot });
        if (n === 'arriba' && R) POS.ski = POS.grimr = H * .8;
      }
    } });
  /* FUMF: la lana al recibirlos */
  if (n === 'caen' || n === 'arriba') { abaOnoSK('FUMF.', t, cae.ski, G.ski[0], 120, G.ski[1], { k: 1.2, max: 1.4, dur: .8 }); abaOnoSK('fumf', t, cae.brusca, G.brusca[0], 100, G.brusca[1], { k: .8, dur: .7, rot: .06 }); abaOnoSK('pof', t, cae.pliego, G.pliego[0], 110, G.pliego[1], { k: .7, dur: .6, rot: -.12 }); }
  if (n === 'lampara') abaOnoSK('CLIC.', t, A.luz, 2500, 4100, 11000, { k: 1.1, max: 1.5, dur: 1 });
  if (n === 'canica' || n === 'cerca') { const c = clamp(cu, 0, 1.2), x = lerp(2700, -2900, c), z = lerp(2050, 1250, c); abaOnoSK('rrrrroooommm', t, A.canT(.33), x, 300, z, { k: .9, max: 1, dur: 1.2, rot: .04, a: .9 }); }
  if (lejos || n === 'silla') POS.ski = POS.grimr = POS.pliego = H * .8;
  if (n === 'hilo' || n === 'pli') POS.ski = POS.grimr = H * .2;
  POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   2 · EL REGIMIENTO (SKREG)
   LA COLUMNA: ABA_SITIOS_SK.columna (14 soldaditos en la calle, z 1510, cada 74 cm, mirando a −x), avanzando con jugCaminoSK('desfila') desde
   SKREG.desfile − 3. El último (el 13) se para en SKREG.undosP en ABA_SITIOS_SK.parado: de ahí sale la x de salida de toda la columna.
   ===================================================================== */
const ABA_REG_SK = {
  get t0() { return SKREG.desfile - 3; },
  get x0() { const C = ABA_SITIOS_SK.columna; return ABA_SITIOS_SK.parado[0] - (C.n - 1) * C.paso + abaCaminoSK('desfila', this.t0, SKREG.undosP); },
  get ord() { return { llegan: [SKREG.nomiran - 1.3, SKREG.ordenanzas + .1], coge: [SKREG.ordenanzas + .1, SKREG.ordenanzas + 1.6], echan: SKREG.carro + .62 }; },   /* los ordenanzas */
  get echado() { return SKREG.carro + .95; },                 /* el parado ya está en el carro (once) */
  get llega() { return [SKREG.coronel + .1, SKREG.repasa - .15]; },   /* el Coronel llega andando */
  get gira() { return SKREG.vuelta + .72; },                  /* SKI queda de espaldas */
  get vuelve() { return SKREG.nollevoE + .1; },               /* SKI se da la vuelta otra vez */
  get aparte() { return [SKREG.aparte + .15, SKREG.casa - .25]; },
  get saltitos() { return [SKREG.guerra + 1.2, SKREG.lengua + .1]; },   /* Pliego llega al aparte */
  get lengua() { return [SKREG.lengua, SKREG.tanto + .2]; },  /* con la lengua fuera (el contrato, en inserto) */
  get inserto() { return [SKREG.contrato - .1, SKREG.contratoE + .05]; },
  get firma() { return [SKREG.firma, SKREG.gorro - .1]; },    /* SKI firma en la lengua de Pliego */
  get gorro() { return SKREG.gorro + .78 * 1.8; },            /* la mano del Coronel deja el gorro en la cabeza de SKI */
  get bolsa() { return SKREG.anticipo + .72 * 2; },           /* el Coronel suelta la bolsa */
  get sube() { return [SKREG.vive + .3, SKREG.vive + 4.2] } };   /* [empieza a subir, corte a la claraboya] (subir hasta allí cruzaba la pata de la silla) */
function abaCaminoSK(anim, t0, t1) { return typeof jugCaminoSK === 'function' ? jugCaminoSK(anim, t0, t1) : (t1 - t0) * 66; }
/* la x de cada soldado de la columna en t (el último se para en undosP) */
function abaColXSK(i, t) { const R = ABA_REG_SK, C = ABA_SITIOS_SK.columna, tt = i === C.n - 1 ? Math.min(t, SKREG.undosP) : t; return R.x0 + i * C.paso - abaCaminoSK('desfila', R.t0, tt); }
function abaColumnaSK(put_, t, D) { if (typeof jugTropaSK !== 'function' || t >= SKREG.coronel) return;   /* desde el patio, la columna ya ha pasado (no cruza por delante) */ const C = ABA_SITIOS_SK.columna, x0 = abaColXSK(0, t), para = t >= SKREG.undosP;
  jugTropaSK(put_, t, x0, C.z, C.n, { dx: C.paso, dir: -1, anim: 'desfila', ...D.opcSK(x0, C.z), cada: i => {
    const x = abaColXSK(i, t); if (Math.abs(x - CAM.x) > 2600 || (i === C.n - 1 && t >= ABA_REG_SK.ord.llegan[0])) return null;
    return i === C.n - 1 && para ? { ox: x - (x0 + i * C.paso), anim: 'pieEnAire', cuerda: 0 } : { ox: x - (x0 + i * C.paso), desfase: hsh(i, 3) * .06 }; } }); }
/* los ordenanzas: llegan andando, lo cogen (jugCamillaSK), lo llevan al carro y lo echan encima de los otros diez */
function abaOrdenanzasSK(put_, t, D) { const R = ABA_REG_SK, O = R.ord, [xp, zp] = ABA_SITIOS_SK.parado, [xc, zc] = ABA_SITIOS_SK.carro, cm = REP_CELL_SK, op = D.opcSK(xp, zp);
  if (typeof jugOrdenanzaSK !== 'function' || typeof jugCamillaSK !== 'function' || t < O.llegan[0]) return;
  const xA = xp - 30 * cm, xB = xp + 30 * cm;
  if (t < O.llegan[1]) { const a = O.llegan[0], b = O.llegan[1], dA = abaCaminoSK('anda', t, b), dB = abaCaminoSK('anda', t, b);
    jugOrdenanzaSK(put_, t, xA + dA + 60, zp + .4, { ...op, anim: 'anda', dir: -1, sem: 4 }); jugOrdenanzaSK(put_, t, xB + dB, zp + .4, { ...op, anim: 'anda', dir: -1, sem: 9, desfase: .5 });
    jugSoldadoSK(put_, t, xp, zp, { ...op, anim: 'pieEnAire', cuerda: 0, sem: 13 * 5 + 6 }); return; }
  const [c0, c1] = O.coge, lleva = abaCaminoSK('lleva', c1, Math.min(t, O.echan)), x = xp + lleva;
  if (t < O.echan) { jugCamillaSK(put_, t, x, zp, { ...op, u: .7 * abaTSK(t, c0, c1) + (t >= c1 ? .3 : 0), dir: 1, sem: 13 * 5 + 6 }); return; }
  /* lo echan: un arco de la camilla al sitio 10 del carro; los ordenanzas se quedan mirando */
  const u = abaTSK(t, O.echan, R.echado);
  for (const [dx, sem] of [[-(30 - 4) * cm, 4], [(30 + 16) * cm, 9]]) jugOrdenanzaSK(put_, t, x + dx, zp + .4, { ...op, anim: u < 1 ? 'recoge' : 'reposo', u: u < 1 ? 1 - u * .5 : undefined, dir: 1, sem });
  if (u < 1 && typeof jugCarroSK === 'function') { const S0 = [x + 20 * cm, 20 * cm, zp], hy = Math.sin(u * PI) * 60;
    jugSoldadoSK(put_, t, lerp(S0[0], xc - 63, u), lerp(zp, zc + 1, u) - .2, { ...op, anim: 'rigido', cuerda: 0, sem: 13 * 5 + 6, rot: -PI / 2 - u * .4, ancla: [0, 0], y: lerp(S0[1], 126, u) + hy, sombra: false, pos: false }); } }
/* el Coronel en el patio: llega, repasa, da la vuelta, busca, habla; en el aparte, se para y lo sacuden; firma, el gorro, los botones */
function abaCoronelSK(t) { const S = SKREG, R = ABA_REG_SK, Pt = ABA_SITIOS_SK.patio.coronel, Ap = ABA_SITIOS_SK.aparte.coronel, [l0, l1] = R.llega, [a0, a1] = R.aparte, ha = abaHablaSK('coronel', t);
  if (t < l1) return { x: Pt[0] + abaCaminoSK('anda', t, l1), z: Pt[1], dir: -1, anim: 'anda' };
  if (t < S.vuelta) return { x: Pt[0], z: Pt[1], dir: -1, anim: 'repasa', t0: S.repasa };
  if (t < S.busca) return { x: Pt[0], z: Pt[1], dir: -1, anim: 'daVuelta', t0: S.vuelta };
  if (t < S.llave + .9) return { x: Pt[0], z: Pt[1], dir: -1, anim: 'busca' };
  if (t >= S.autonomo && t < S.autonomoE) return { x: Pt[0], z: Pt[1], dir: -1, anim: 'senala', t0: S.autonomo, ang: 1.3 };
  if (t < a0) return { x: Pt[0], z: Pt[1], dir: -1, anim: ha ? 'habla' : 'reposo' };
  if (t < a1) return { x: Pt[0] - abaCaminoSK('anda', a0, t), z: Pt[1], dir: -1, anim: 'anda' };
  const q = { x: Ap[0], z: Ap[1], dir: -1 };
  if (t >= S.sepaP - .8 && t < S.sacude) return { ...q, anim: 'sinCuerda', t0: S.sepaP - .8, cuerda: t >= S.sepaP ? 0 : undefined };
  if (t >= S.sacude && t < S.doble) return { ...q, anim: 'sacudido', lev: abaTSK(t, S.sacude + .2, S.doble - .1) };
  if (t >= R.firma[0] && t < R.firma[1]) return { ...q, anim: 'firma', t0: R.firma[0] };
  if (t >= S.gorro && t < S.anticipo) return { ...q, anim: 'poneGorro', t0: S.gorro };
  if (t >= S.anticipo && t < S.arriba) return { ...q, anim: 'daBotones', t0: S.anticipo };
  if (t >= S.vive + 2.4) return { ...q, anim: 'cuadra', t0: S.vive + 2.4 };
  return { ...q, anim: ha ? 'habla' : 'reposo' }; }
function abaRegSkiSK(t) { const S = SKREG, R = ABA_REG_SK, Pt = ABA_SITIOS_SK.patio.ski, Ap = ABA_SITIOS_SK.aparte.ski, [a0, a1] = R.aparte;
  if (t < S.coronel) { const c = t < S.desfile ? ABA_SITIOS_SK.caen.ski : ABA_SITIOS_SK.calle.ski; return { x: c[0] - (t < S.desfile ? 21 : 0), z: c[1], dir: t < S.tambor + .45 ? -1 : 1, anim: 'reposo' }; }
  if (t < R.gira) return { x: Pt[0], z: Pt[1], dir: 1, anim: 'reposo' };
  if (t < R.vuelve) return { x: Pt[0], z: Pt[1], dir: -1, anim: 'girado' };
  if (t < a0 + .1) return { x: Pt[0], z: Pt[1], dir: 1, anim: 'reposo', expr: t >= S.oooh && t < S.ooohE ? 'alarma' : undefined };
  if (t < a1) return { x: Pt[0] - abaCaminoSK('anda', a0, t) * (Pt[0] - Ap[0]) / (ABA_SITIOS_SK.patio.coronel[0] - ABA_SITIOS_SK.aparte.coronel[0]), z: Pt[1], dir: -1, anim: 'andar', t0: a0 };
  const q = { x: Ap[0], z: Ap[1], dir: 1 };
  if (t >= R.firma[0] && t < R.firma[1]) return { ...q, anim: 'firma' };
  if (t >= S.vive + .2) return { ...q, anim: 'miraArriba' };
  return { ...q, anim: 'reposo' }; }
function abaRegBruscaSK(t) { const S = SKREG;
  if (t < S.coronel) { const c = t < S.desfile ? ABA_SITIOS_SK.caen.brusca : ABA_SITIOS_SK.calle.brusca; return { x: c[0], z: c[1], dir: 1, anim: t < S.tambor + .3 ? 'pasta' : t < S.desfile ? 'mirar' : 'masticar' }; }
  const [x, z] = ABA_SITIOS_SK.patio.brusca; return { x, z, dir: 1, anim: t >= S.oooh && t < S.ooohE ? 'mirar' : 'masticar' }; }
function abaRegPliegoSK(t) { const S = SKREG, R = ABA_REG_SK, [s0, s1] = R.saltitos, Ap = ABA_SITIOS_SK.aparte.pliego;
  if (t < S.coronel) { const c = t < S.desfile ? ABA_SITIOS_SK.caen.pliego : ABA_SITIOS_SK.calle.pliego; return { x: c[0], z: c[1], dir: t < S.tambor + .6 ? -1 : 1, anim: 'reposo' }; }
  if (t < s0) { const [x, z] = ABA_SITIOS_SK.patio.pliego; return { x, z, dir: 1, anim: t >= S.tapa && t < S.tapa + .6 ? 'abrir' : t >= S.tapa && t < S.comoyoE + .4 ? (abaHablaSK('pliego', t) ? 'hablar' : 'encantado') : 'reposo', t0: S.tapa }; }
  if (t < s1) return { x: lerp(Ap[0] - 240, Ap[0], abaTSK(t, s0, s1)), z: Ap[1], dir: 1, anim: 'saltitos', t0: s0 };
  if (t < R.lengua[1]) return { x: Ap[0], z: Ap[1], dir: 1, anim: abaHablaSK('pliego', t) ? 'leeLengua' : 'lengua' };
  return { x: Ap[0], z: Ap[1], dir: 1, anim: 'reposo' }; }
/* la fila de la revista, detrás, en firmes; en el «ooooh» las cabezas giran despacio hacia SKI */
function abaFilaSK(put_, t, D) { if (typeof jugTropaSK !== 'function' || !D.fila) return; const S = SKREG, [x0, z0] = D.fila[0], g = abaTSK(t, S.oooh + .2, S.ooohE - .3) * (1 - abaTSK(t, S.aparte, S.aparte + 2));
  jugTropaSK(put_, t, x0, z0, D.fila.length, { dx: D.fila[1][0] - x0, dir: -1, ...D.opcSK(x0, z0), pos: t >= S.oooh && t < S.ooohE + .3,
    cada: i => ({ anim: g > .01 ? 'oooh' : 'firme', gira: g > .01 ? -clamp(g * 1.15 - hsh(i, 2) * .15) : 0, fusil: true }) }); }
/* el contrato en la lengua de Pliego, en inserto: se escribe al ritmo de su voz; la firma de SKI y el sello del Regimiento */
function abaContratoSK(t) { const R = ABA_REG_SK, [i0, i1] = R.inserto, d = abaLineaSK('pliego', t, 0), tot = 67;
  const u = d && d.who === 'pliego' && t >= SKREG.contrato - .1 ? clamp((t - d.t) / Math.max(.1, d.tw)) : 1, a = abaTSK(t, i0, i0 + .2) * (1 - abaTSK(t, i1 - .2, i1));
  abaVeloSK(a); if (typeof jugInsertoPintaSK === 'function') jugInsertoPintaSK('contrato', { x: .5, y: .4, esc: 2.15, a, rot: -.02, que: { cual: 'regimiento', u: Math.round(u * tot) / tot } }); }
function abaFirmaInsSK(t) { const [f0, f1] = ABA_REG_SK.firma, m = (f0 + f1) / 2, a = abaTSK(t, m - .05, m + .12) * (1 - abaTSK(t, f1 - .12, f1)), f = clamp(abaTSK(t, m, f1 - .3) * 1.02);
  abaVeloSK(a); if (typeof jugInsertoPintaSK === 'function') jugInsertoPintaSK('contrato', { x: .5, y: .55, esc: 2.6, a, rot: .015, que: { cual: 'regimiento', u: 1, firma: Math.round(f * 24) / 24, copias: 3 } }); }
function sceneRegimientoSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKREG, R = ABA_REG_SK, E = CAS_ENC_SK.campamento, Ep = CAS_ENC_SK.pradera, Pt = ABA_SITIOS_SK.patio, Ap = ABA_SITIOS_SK.aparte, [xc, zc] = ABA_SITIOS_SK.carro, [xp, zp] = ABA_SITIOS_SK.parado;
  const colta = tt => abaColXSK(ABA_SITIOS_SK.columna.n - 1, tt), cola0 = tt => abaColXSK(0, tt);
  const C = {
    tambor: [60, 1330, 1.7, -104, 70, 200, -150],
    desfile: [3300, 1450, .82, -110, 130, 0, -175],
    sigue: tt => { const x = lerp(cola0(tt) + 280, colta(tt) - 120, abaTSK(tt, S.undos, S.undos + 4.6)); return [x, 1510, 1.25, -96, 80, 560, -150]; },
    marcha: tt => [cola0(tt) + 210 + 260 * abaTSK(tt, S.undos + 1.7, S.undos + 4.7), 1510, 2.9, -100, 60, 1130, -176],   /* entre ellos, a la altura de los fusiles */
    ultimo: tt => [colta(tt) - 70, 1510, 2.0, -92, 60, 900, -132],
    nomiran: [xp - 420, 1520, 1.0, -96, 90, 300, -170],
    coge: [xp + 40, 1520, 1.9, -82, 70, 860, -128],
    carro: [xc - 70, 1560, 1.75, -86, 70, 880, -140],
    coronel: [3420, 1880, 1.6, -100, 90, 900, -150],
    dos: [3395, 1878, 2.4, -98, 60, 1200, -128],
    skiC: [3378, 1880, 4.5, -92, 72, 1500, -150],   /* SKI, por encima del hombro del Coronel: desde arriba, pequeño */
    corC: [3398, 1874, 4.3, -128, -70, 1520, -88],   /* el Coronel, por encima del hombro de SKI: desde abajo, enorme */
    fila: (tt, P) => casCamSK([3480, 1990, 1.15, -110, 80, 700, -160], [3480, 1990, 1.45, -110, 80, 900, -160], sm(P.u)),
    pli: [3262, 1830, 4.4, -84, 88, 1560, -168],
    vanse: tt => [lerp(3330, 3190, abaTSK(tt, R.aparte[0], R.aparte[1])), 1900, 1.5, -100, 80, 900, -150],
    aparte: [2770, 2000, 1.9, -100, 90, 1130, -145],
    dosA: [2726, 1998, 2.5, -100, 60, 1350, -128],
    corA: [2742, 1996, 4.3, -128, -70, 1640, -88],
    corPP: [2746, 1996, 6.4, -134, -96, 1760, -120],
    llaveC: [2796, 1996, 7.6, -108, -60, 1790, -126],   /* la llave de su espalda, que se va parando */
    skiA: [2706, 2000, 4.6, -92, 88, 1630, -148],
    skiPP: [2690, 2000, 6.2, -96, 104, 1760, -104],
    sacude: [2810, 2000, 2.6, -100, 60, 1380, -130],
    lengua: [2626, 1990, 3.0, -80, 70, 1500, -110],
    firma: [2668, 1995, 2.6, -92, 60, 1400, -122],
    sube: (tt, P) => casCamSK([2720, 2000, 1.6, -110, 110, 900, -160], [2700, 2000, 1.15, -330, 50, 900, -160], Math.pow(sm(abaTSK(tt, R.sube[0] + .3, R.sube[1] + .4)), 1.2)),
    durm: tt => casCamSK([-3100, 14000, .32, -4640, 0, -500, -200], Ep.durmiente, sm(abaTSK(tt, SKREG.viveE, SKREG.END - .15))),   /* la cara baja: el bocadillo de Grímr arriba no la tapa; al irse, el encuadre de SKGRA */
  };
  const K = [[S.A, 'tambor', 1.03], [S.desfile, 'desfile', 1.02], [S.undos, 'sigue', 1], [S.undos + 1.7, 'marcha', 1], [S.undos + 4.7, 'ultimo', 1.04], [S.nomiran, 'nomiran', 1.02], [S.ordenanzas, 'coge', 1.03], [S.carro, 'carro', 1.03],
    [S.coronel, 'coronel', 1.02], [S.repasa, 'dos', 1.03], [S.llave - .1, 'corC', 1.04], [S.nollevo - .1, 'skiC', 1.04], [S.cuerda - .1, 'corC', 1.04], [S.desayuno - .1, 'skiC', 1.05], [S.oooh, 'fila', 1],
    [S.autonomo - .1, 'dos', 1.04], [S.tapa - .05, 'pli', 1.04], [S.aparte, 'vanse', 1], [R.aparte[1] + .05, 'aparte', 1.02], [S.robaron - .1, 'corA', 1.05], [S.sepa + 1.5, 'corPP', 1.06], [S.sepaP - 1.9, 'llaveC', 1.03], [S.sepaP + .1, 'dosA', 1.02], [S.sacude, 'sacude', 1.02],
    [S.doble + .4, 'corA', 1.03], [S.deque - .1, 'skiA', 1.04], [S.ellas - .1, 'corA', 1.04], [S.cuanto - .1, 'skiA', 1.04], [S.guerra - .1, 'dosA', 1.03], [S.lengua - .3, 'lengua', 1.03],
    [S.tanto - .1, 'skiPP', 1.05], [S.firma, 'firma', 1.02], [S.gorro, 'dosA', 1.02], [S.arriba - .1, 'skiA', 1.04], [S.nohabia - .1, 'dosA', 1.02], [S.vive - .1, 'skiA', 1.03], [R.sube[0], 'sube', 1], [R.sube[1], 'durm', 1]];
  const P = abaPlanoSK(t, K), n = P.n; camSet(abaCamSK(t, P, C)); fill('#2a1410');
  const enPradera = n === 'tambor', s = abaRegSkiSK(t), b = abaRegBruscaSK(t), pl = abaRegPliegoSK(t), co = abaCoronelSK(t), patio = t >= S.coronel;
  const fn = enPradera ? casPraderaSK : casCampamentoSK;
  fn(put, t, { dia: 1, carro: false, ojo: 1, mira: [.5, .9], pisan: !patio ? [[s.x, s.z + 4], [b.x, b.z + 4]] : [],
    items: (put_, tt, D) => {
      if (!enPradera) {
        if (typeof jugCarroSK === 'function') jugCarroSK(put_, t, xc, zc, { ...D.opcSK(xc, zc), n: t >= R.echado ? 11 : 10, dir: -1 });
        abaColumnaSK(put_, t, D); abaOrdenanzasSK(put_, t, D);
        abaFilaSK(put_, t, D); abaVentanasSK(put_);
      }
      if (n === 'nomiran' || n === 'coge' || n === 'carro' || n === 'ultimo' || n === 'sigue' || n === 'durm') return;
      /* los hombros de delante: quien escucha, de espaldas, en primer término */
      if (n === 'corC' || n === 'corA') abaSkiSK(put_, t, s.x - (n === 'corC' ? 34 : 24), s.z - 128, D, { vista: 'espalda', anim: 'reposo', dir: 1, y: -6, halo: false, sinGrimr: true, est: { gorro: t >= R.gorro && atuendoSK(t) === 'gorro' } });
      if ((n === 'skiC' || n === 'skiA') && typeof jugCoronelSK === 'function') jugCoronelSK(put_, t, co.x + (n === 'skiC' ? 22 : 10), co.z - 190, { ...D.opcSK(co.x, co.z), anim: 'reposo', dir: -1, luz: .55, sombra: false, pos: false });
      const zSki = s.z + (s.anim === 'girado' ? 6 : 0);
      if (n !== 'corC' && n !== 'corA' && n !== 'corPP' && n !== 'llaveC') { const Rk = abaSkiSK(put_, t, s.x, zSki, D, { anim: s.anim, t0: s.t0 ?? 0, dir: s.dir, expr: s.expr, sinGrimr: n === 'desfile' || n === 'tambor' || n === 'sube' && P.u > .6 || n === 'durm',
        est: { gorro: t >= R.gorro && atuendoSK(t) === 'gorro' }, bolsa: t >= R.bolsa && botonesSK(t) > 0 ? botonesSK(t) : undefined });
        /* SKI firma en la lengua de Pliego */
        if (s.anim === 'firma' && Rk && typeof pliegoLenguaSK === 'function') { const m = Rk.mano || [s.x + 30, 80, s.z]; R._lengua = [m[0] + 4, m[1] - 4, s.z - .5]; } else R._lengua = null; }
      if (patio && typeof jugCoronelSK === 'function' && n !== 'skiC' && n !== 'skiA' && n !== 'skiPP' && n !== 'pli') jugCoronelSK(put_, t, co.x, co.z, { ...D.opcSK(co.x, co.z), anim: co.anim, t0: co.t0, cuerda: co.cuerda, lev: co.lev, ang: co.ang, dir: co.dir });
      /* el ordenanza del Coronel en el aparte (pegado a su espalda; en el «sacude» da un paso y lo sacude) */
      if (t >= R.aparte[1] && typeof jugOrdenanzaSK === 'function' && n !== 'skiA' && n !== 'skiPP') { const [xo, zo] = Ap.ordenanza, sac = t >= S.sacude && t < S.doble, paso = abaTSK(t, S.sacude, S.sacude + .3) * (1 - abaTSK(t, S.doble, S.doble + .35));
        jugOrdenanzaSK(put_, t, lerp(xo, Ap.coronel[0] + 56, paso), lerp(zo, Ap.coronel[1] + 3, paso), { ...D.opcSK(xo, zo), anim: sac && paso > .9 ? 'sacude' : 'reposo', dir: -1, sem: 7 }); }
      if (n !== 'skiC' && n !== 'corC' && n !== 'corA' && n !== 'skiA' && n !== 'corPP' && n !== 'llaveC' && n !== 'skiPP' && n !== 'sacude') {
        if (!(patio && t >= S.aparte)) abaMonSK(put_, t, 'brusca', b.x, b.z, D, { anim: b.anim, t0: b.t0 ?? 0, dir: b.dir });
        if (R._lengua && t >= R.firma[0] && t < R.firma[1] && typeof pliegoLenguaSK === 'function') pliegoLenguaSK(put_, t, pl.x, pl.z, R._lengua, { ...D.opcSK(pl.x, pl.z), y: D.lana(pl.x, pl.z), anim: 'contrato', dir: 1 });
        else if (!(patio && t >= S.aparte && t < R.saltitos[0])) abaMonSK(put_, t, 'pliego', pl.x, pl.z, D, { anim: pl.anim, t0: pl.t0 ?? 0, dir: pl.dir });
      }
    } });
  if (t >= R.inserto[0] && t < R.inserto[1]) abaContratoSK(t);
  if (t >= R.firma[0] && t < R.firma[1]) abaFirmaInsSK(t);
  if (n === 'skiC' || n === 'skiA' || n === 'skiPP') { POS.coronel = H * .2; POS.pliego = H * .2; }
  if (n === 'corC' || n === 'corA' || n === 'corPP' || n === 'llaveC') { POS.ski = POS.grimr = H * .8; POS.coronel = H * .2; }
  if (n === 'skiC' || n === 'skiA' || n === 'skiPP') POS.ski = POS.grimr = H * .8;
  if (n === 'pli') POS.pliego = H * .8;
  if (n === 'pli') POS.coronel = POS.ski = H * .8;
  if (t >= R.inserto[0] && t < R.inserto[1] + .6) POS.pliego = 0;   /* su bocadillo, debajo del inserto hasta que se apaga (no salta arriba) */
  if (n === 'sube' && P.u > .5 || n === 'durm') POS.ski = POS.grimr = H * .8;
  POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO: { SKGRA: {…}, SKREG: {…} }, en segundos de película; solo lo que la imagen fija de verdad.
   SKGRA  motas: [aparecen, salen del cuadro] (las tres motas cayendo por delante de la cara) · corte: el corte a la lana · fumf: { ski, brusca,
          pliego } (tocan la lana; Pliego rebota tres veces en 1,2 s: botes) · cortes: los cortes de plano que marcan un golpe (el cielo, la cara,
          el ojo, «Es grande» en el general, la pata de la silla, el dedal) · silla: [empieza a subir, llega al asiento] (la panorámica) · hilo:
          Pliego suelta el hilo · tiembla: [empieza, máximo, se calma] (la lana; el rumor) · canica: { entra (en cuadro), pasa (por detrás de SKI),
          sale } · susto: SKI salta para atrás · clic: = SKGRA.clic + 0,32 (la lámpara se enciende: parpadea 0,1 s) · pasta: Brusca empieza a pastar
   SKREG  tambor: los tres giran la cabeza · pasos: el paso de la columna (cada medio ciclo de desfila: un golpe de pie; los primeros diez) ·
          para: el último se queda con el pie en el aire (= SKREG.undosP) · ordenanzas: { llegan: [echan a andar, llegan], coge: [lo agarran,
          ya tumbado], lleva: [echan a andar con él, llegan al carro], echan (el soldado vuela), clac (cae encima de los otros diez) } · coronel:
          [entra andando, se planta] · repasa · vuelta: [le da la vuelta, SKI queda de espaldas] · busca: [empieza, deja de buscar] · vuelve: SKI se
          da la vuelta · oooh: [las cabezas empiezan a girar, terminan] · senala: «¡Un autónomo!» · tapa: Pliego se abre · aparte: [echan a andar,
          corte al aparte] · sepaP: el Coronel se para (la llave de su espalda deja de girar) · sacude: [el ordenanza da el paso, empieza a sacudir,
          lo suelta] · saltitos: [Pliego echa a saltar, llega] · inserto: [entra, sale] (el contrato) · firma: [SKI firma, el inserto de la firma,
          el sello] · gorro: [el Coronel lo levanta, lo deja en la cabeza de SKI] · bolsa: [la saca, la suelta en la mano de SKI] · cuadra: el
          Coronel se cuadra · sube: [la cámara empieza a subir, corte a la claraboya (hasta el final)]
   ===================================================================== */
/* LAS VENTANAS DEL CUARTEL (integración): en el sprite de E3 (K.caja, 28_casa.js) son dos recortes negros en la caja de zapatos y de día se leían como
   agujeros. Aquí se pinta, encima de la cara de la caja, lo de dentro (cartón en penumbra, con la luz de la puerta abajo) y el marco en cruz. Las medidas
   salen de CAS_PRA_SK.CAMP.CAJA y del sprite (ventanas en x = 120 y 1450 del sprite, y = 390 desde abajo, 98 de hueco). Arreglo de fondo: en el sprite. */
function abaVentanasSK(put_) { const Cj = CAS_PRA_SK.CAMP.CAJA, z = Cj.z0, k = (Cj.x1 - Cj.x0) / 1600, ky = Cj.alto / 640, C = CAS_CARTON_SK;
  put_(z - .5, () => { if (z - CAM.z < 30) return;
    for (const vx of [120, 1450]) { const x0 = Cj.x0 + (vx - 49) * k, x1 = Cj.x0 + (vx + 49) * k, y0 = -(390 + 49) * ky, y1 = -(390 - 49) * ky, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2, q = (a, b, c, d, col) => decPolySK([[a, b, z], [c, b, z], [c, d, z], [a, d, z]], col);
      q(x0, y0, x1, y1, 'rgb(52,34,26)'); q(x0, ym + 10 * ky, x1, y1, 'rgb(84,56,38)');   /* dentro: penumbra, y abajo la luz que entra por la puerta */
      q(x0, y0, x1, y0 + 10 * ky, cssc(C[0]));   /* el canto de arriba, en sombra */
      q(xm - 5 * k, y0, xm + 5 * k, y1, cssc(C[3])); q(x0, ym - 5 * ky, x1, ym + 5 * ky, cssc(C[3])); } }); }   /* el marco en cruz */
function abaTiemposSK() { const G = SKGRA, A = ABA_GRA_SK, S = SKREG, R = ABA_REG_SK, O = R.ord, r = v => +(+v).toFixed(2), [f0, f1] = R.firma, m = (f0 + f1) / 2;
  const pasos = []; { const vel = typeof JUG_SOL_VEL_SK !== 'undefined' ? JUG_SOL_VEL_SK.desfila : .8; let tt = S.desfile; while (pasos.length < 10 && tt < S.undosP) { pasos.push(r(tt)); tt += .5 / vel / (typeof cuerdaSK === 'function' ? Math.max(.5, cuerdaSK(tt)) : 1); } }
  return {
    SKGRA: { motas: A.motas.map(r), corte: r(A.corte), fumf: { ski: r(A.cae.ski), brusca: r(A.cae.brusca), pliego: r(A.cae.pliego) }, botes: [r(A.cae.pliego + .42), r(A.cae.pliego + .84), r(A.cae.pliego + 1.26)],
      cortes: [r(G.cielo), r(G.durmiente), r(G.durmiente + 1.55), r(G.grande - .1), r(G.silla), r(G.dedal)], silla: [r(G.silla + .15), r(G.dedal - .1)], hilo: r(G.hilo + .3),
      tiembla: [r(G.rumor), r(G.canica + 1), r(G.yeso + 1)], canica: { entra: r(A.canT(.25)), pasa: r(A.canT(.455)), sale: r(A.canT(.75)) }, susto: r(A.susto), clic: r(A.luz), pasta: r(G.dia - .3) },
    SKREG: { tambor: r(S.tambor + .45), pasos, para: r(S.undosP), ordenanzas: { llegan: O.llegan.map(r), coge: O.coge.map(r), lleva: [r(O.coge[1]), r(O.echan)], echan: r(O.echan), clac: r(R.echado) },
      coronel: R.llega.map(r), repasa: r(S.repasa), vuelta: [r(S.vuelta), r(R.gira)], busca: [r(S.busca), r(S.llave + .9)], vuelve: r(R.vuelve), oooh: [r(S.oooh + .2), r(S.ooohE - .3)], senala: r(S.autonomo),
      tapa: r(S.tapa), aparte: [r(R.aparte[0]), r(R.aparte[1] + .05)], sepaP: r(S.sepaP), sacude: [r(S.sacude), r(S.sacude + .3), r(S.doble)], saltitos: R.saltitos.map(r), inserto: R.inserto.map(r),
      firma: [r(f0), r(m), r(f1 - .3)], gorro: [r(S.gorro), r(R.gorro)], bolsa: [r(S.anticipo), r(R.bolsa)], cuadra: r(S.vive + 2.4), sube: R.sube.map(r) } };
}
