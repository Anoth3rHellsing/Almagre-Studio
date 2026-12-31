/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · D32 · «NO HE VISTO NADA» (SKGRN): la llegada al Gran Salón, Su Alteza la pelusa, Pliego de mueble, los cuatro arreglos
   para esconder el éter (polvos, biombo, maceta, la cola), el Barón, el bocado en la capa y «Aquí no se come». Prefijo gra / GRA_, sufijo SK.
   Prueba: ../pruebas/gra.js → out/hoja_gra_*.png
     sceneSalonSK(t)      la escena entera; todo es función de t
     graTiemposSK()       los segundos que clava la música (65_musica.js): { SKGRN: { baston, arrodillan, jarron, … } }
     graPlanosSK()        la lista de planos: [desde, nombre, encuadre, encuadre final (solo si se mueve), opciones]
   CÓMO ESTÁ HECHA. Cada plano es una idea: graPlanosSK dice desde cuándo y con qué encuadre; GRA_ITEMS_SK[nombre] pone a los personajes.
   Lo que un personaje hace a través de varios planos va en funciones de t (graBajaSK, graPelusaSK, graBaronSK…), para que nadie salte en un corte.
   ===================================================================== */
const GRA_SK = {};
const graUSK = (t, a, b) => clamp((t - a) / (b - a)), graSuSK = u => { u = clamp(u); return u * u * (3 - 2 * u); }, graTrSK = (t, a, b) => graSuSK((t - a) / (b - a)), graMzSK = (a, b, u) => a + (b - a) * u;
/* pasos de puntillas: avanza a golpes, un paso cada `paso` segundos, clavados en el contrabajo → cuántos pasos lleva (con decimales) */
const graPasosSK = (t, t0, t1, paso) => { const e = Math.max(0, Math.min(t, t1) - t0) / paso, n = Math.floor(e + 1e-6); return n + graSuSK((e - n) / .8); };

/* =====================================================================
   1 · LOS TIEMPOS
   ===================================================================== */
let GRA_T_SK = null;
function graTcSK() { if (GRA_T_SK) return GRA_T_SK; const G = SKGRN; return GRA_T_SK = {
  baston: [G.anuncia - 1.6, G.anuncia - 1.15, G.anuncia - .7],   /* la vara de Dobladillo en el suelo */
  baja: G.reverencia + .2,          /* SKI echa a andar por el rellano */
  peldano: G.reverencia + 1.25, porPeldano: .42,   /* el primer escalón, y lo que tarda en cada uno */
  pelusa: G.alteza - 1.5,           /* la pelusa entra por la puerta */
  jarron: G.jarron + 1.1,
  brazo: G.polvos + .5, saca: G.polvos + 1.75,
  estornudo: G.estornudo + .5, paraguero: G.estornudo + 1.35,   /* el golpe; el paragüero, en el suelo */
  paso: .42, saluda: G.biombo + 2.2, devuelve: G.biombo + 3.3,
  aparta: G.cortina + .2, tapa: G.cortina + 2.4, techo: G.cortina + 1.5,
  flor: G.planta + 2.15, pasmo: G.planta + 2.5, aplauso: G.premio - .7, premio: G.premio + .6,
  escalera: G.escalera + .35, porCola: .42,
  llega: G.llegabaron + 1.5, palmada: G.palmada + .4, bocado: G.palmada + .55,
  techoTodos: G.END - .95 }; }
function graTiemposSK() { const G = SKGRN, T = graTcSK(), esc = []; for (let i = 0; i < 9; i++) esc.push(T.escalera + i * T.porCola); return { SKGRN: {
  baston: T.baston,                 // los tres golpes de vara de Dobladillo
  arrodillan: G.arrodillan + .45,   // las cuarenta rodillas
  jarron: T.jarron,                 // el jarrón, en la cabeza de Pliego
  polvos: T.brazo + .75,            // el brazo entra en la polvera
  estornudo: T.estornudo,           // ¡ATCHÍS!
  paraguero: T.paraguero,           // el paragüero acaba en el suelo
  biombo: G.biombo + .1,            // el primer paso de puntillas detrás del biombo
  cortina: [T.aparta, T.tapa],      // el otro biombo se aparta; el otro biombo vuelve a su sitio
  planta: G.planta + .1,            // el primer paso con la maceta
  flor: T.flor, premio: T.premio,   // la flor se abre; la escarapela
  escalera: esc,                    // cada peldaño que baja con la cola detrás
  palmada: T.palmada,               // la mano del Barón en la espalda (el bocado, .15 después)
  calla: G.calla } }; }             // todos se vuelven a la vez; la orquesta se para

/* =====================================================================
   2 · AYUDAS: quién habla, los ojos de Grímr, la luz de cada uno, el público
   ===================================================================== */
const graLineaSK = (who, t, cola = .2) => { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; };
const graHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.4, (d.end ?? d.t + 1) - d.t - .3))) return true; return false; };
function graGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, graUSK(t, d.t - .1, d.t + .1) * (1 - graUSK(t, z, z + .35))); } return h; }
const GRA_QUIEN_SK = ['ski', 'grimr', 'pliego', 'dobladillo', 'popelin', 'popelin2', 'baron', 'condesa'];
const graLadoSK = P => { const y = P.lado === 'arriba' ? H : 0; for (const w of GRA_QUIEN_SK) POS[w] = y; };
/* EL TAMAÑO QUIETO: los sprites se pintan con el píxel redondeado, así que en un acercamiento lento daban un salto al pasar de un tamaño a otro. Esto fija el píxel de cada uno al
   del centro del plano: graFijaSK(z, cm del píxel, pasos por píxel) → la k con la que sale siempre igual. GRA_SK.zk: cuánto falta (o sobra) de zoom hasta el centro del plano */
function graFijaSK(z, cm, m = 2) { if (z - CAM.z < 20) return 1; const r0 = cm * PS(z) * U, r = r0 * (GRA_SK.zk || 1); if (r < .8) return 1; return Math.max(1, Math.round(r * m)) / m / r0; }
/* SKI, con su estado del capítulo, la luz, la cara que pide su línea y los ojos encendidos cuando habla Grímr. o.ploc: false, sin gotas al suelo */
function graSkiSK(put_, t, x, z, D, o = {}) { const { ploc, ...r } = o, q = { ...skiEstadoSK(t), ...D.opcSK(x, z, r.y !== undefined ? { y: r.y } : {}), ...luzSkiSK(x, z, t), k: graFijaSK(z, SKI.cell, 1), ...r }; if (q.expr === undefined) { const d = graLineaSK('ski', t, .25); if (d && d.face && d.face.expr) q.expr = d.face.expr; } if (!q.expr) delete q.expr;
  const R = ski11SK(put_, t, x, z, q); if (!R) return R; if (R.cara && r.vista !== 'espalda' && !r.sinCara) luzCaraSK(R, t); const g = graGrimrSK(t);
  if (g > .01 && R.cara && r.vista !== 'espalda' && z - CAM.z > 15) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, Math.min(300, 36 * s)), '255,170,70', .42 * pul); LGF(p[0], p[1], Math.max(6, Math.min(110, 12 * s)), '255,236,170', .4 * pul); }); }
  if (ploc !== false && R.manoD) for (const [tp, f] of plocsSK()) if (t > tp - 1 && t < tp + 1.6) sk11PlocSK(put_, t, R.manoD[0], z - .4, { t0: tp, y0: R.manoD[1], y: q.y ?? 0, f });
  return R; }
const graNobSK = (put_, t, D, q, x, z, o = {}) => nobPoneSK(put_, t, q, x, z, { ...D.opcSK(x, z, o.y !== undefined ? { y: o.y } : {}), k: graFijaSK(z, typeof q === 'string' ? NOB_CM_SK / 2 : NOB_CM_SK), ...o });
const graDamaSK = (put_, t, D, x, z, o = {}) => damCondesaSK(put_, t, x, z, { ...D.opcSK(x, z, o.y !== undefined ? { y: o.y } : {}), k: graFijaSK(z, DAM_CM_SK), ...o });
/* EL PÚBLICO: los cuarenta. cada uno con lo suyo (hablan de todo menos de lo que ven); o.fuera(x, z) quita los que estorban al plano */
const GRA_LO_SUYO_SK = ['charla', 'reposo', 'charla', 'cuchichea', 'mastica', 'charla', 'miraAparta', 'reposo', 'charla', 'abanica', 'mastica'];
const graPublicoSK = (o = {}) => { const { fuera, anim, ...r } = o; return nobReparteSK(SAL_NOBLES_SK, r).map((g, i) => ({ ...g, anim: anim || GRA_LO_SUYO_SK[(i * 5 + 2) % GRA_LO_SUYO_SK.length] })).filter(g => !fuera || !fuera(g.x, g.z)); };
const graGenteSK = (put_, t, D, lista, o = {}) => nobGenteSK(put_, t, lista, { actor: (x, z) => ({ ...D.opcSK(x, z), k: graFijaSK(z, NOB_CM_SK) }), ...o });
const graGrillosSK = (put_, t, D, anim, o = {}) => nobOrquestaSK(put_, t, SAL_SITIOS_SK.salon.grillos, { actor: (x, z) => ({ ...D.opcSK(x, z), k: graFijaSK(z, NOB_CM_SK / 2) }), anim, vals: null, ...o });

/* =====================================================================
   3 · LO QUE PASA DE UN PLANO A OTRO
   ===================================================================== */
const GRA_ESC_SK = { x: -1230, z: 620, alto: 144, paso: 36, sube: 16, n: 9 };
/* SKI baja la escalinata: por el rellano, y luego un peldaño detrás de otro → { x, y, anim… }. t0: el primer peldaño; dt: lo que tarda en cada uno */
function graBajaSK(t, t0, dt, x0) { const E = GRA_ESC_SK, xr = E.x - 6; if (t < t0) { const v = 96, x = Math.max(x0, xr - (t0 - t) * v), quieto = x <= x0; return { x, y: E.alto, n: 0, op: quieto ? { anim: 'tieso11', i: 0 } : { anim: 'tieso11', recorrido: x - x0 } }; }
  const e = Math.min(E.n - .001, (t - t0) / dt), n = Math.floor(e); if ((t - t0) / dt >= E.n) return { x: xr + E.n * E.paso, y: 0, n: E.n, op: { anim: 'reposo' } };
  return { x: xr + n * E.paso, y: E.alto - n * E.sube, n: e, op: { anim: 'bajaEscalera', i: (n % 2) * 4 + Math.min(3, Math.floor((e - n) * 4)) } }; }
/* SU ALTEZA: entra por la puerta, pasa por encima de todos, y al trono */
function graPelusaSK(t) { const T = graTcSK(), K = [[T.pelusa, -1560, 640, 330], [T.pelusa + 1.6, -1300, 560, 318], [SKGRN.arrodillan + .1, -1160, 640, 268], [SKGRN.arrodillan + 2.1, -560, 760, 208]]; let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = graUSK(t, a[0], b[0]), v = i ? u : 1 - (1 - u) ** 1.5; return { x: graMzSK(a[1], b[1], v), z: graMzSK(a[2], b[2], v), y: graMzSK(a[3], b[3], v) + 6 * Math.sin(t * 2.1) }; }
function graFocoPelusaSK(p, k = 1) { luzFocoSK(p.x, p.y, p.z, 74, { col: [255, 236, 190], k: 1.1 * k, aire: .5 * k }); luzFocoSK(p.x, p.y, p.z, 190, { col: [255, 214, 140], k: .5 * k, aire: .16 * k }); }
/* EL BARÓN junto a SKI: llega de lado sin mirar, da la palmada, y se aparta con el hilo colgando → { x, dir, anim, … } */
function graBaronSK(t) { const G = SKGRN, T = graTcSK(), v = nobVelSK('acerca', 'baron') || 70, x1 = -104; if (t < T.llega) return { x: x1 - (T.llega - t) * v, dir: 1, o: { anim: 'acerca', paso: t * v } }; if (t < T.palmada - .32) return { x: x1, dir: 1, o: graHablaSK('baron', t) ? { anim: 'habla' } : { anim: 'reposo' } };
  const s = T.palmada - .36, f = s + 1.38, y0 = f + .1, x2 = -214, y1 = y0 + (x1 - x2) / v; if (t < f) return { x: x1, dir: 1, o: { anim: 'palmada', t0: s } }; if (t < y0) return { x: x1, dir: 1, o: { anim: 'hiloCuelga' } }; if (t < y1) return { x: x1 - (t - y0) * v, dir: -1, o: { anim: 'acerca', paso: (t - y0) * v } }; return { x: x2, dir: -1, o: { anim: 'hiloCuelga' } }; }
/* todos miran al techo, o a SKI: el público de los planos medios del centro. Los de delante, fuera */
const graFondoSK = (put_, t, D, o = {}) => { const { cerca = 1700, medio = 0, ...r } = o; return graGenteSK(put_, t, D, graPublicoSK({ ...r, fuera: (x, z) => z < cerca || Math.abs(x) < medio }).map(g => ({ ...g })), {}); };
/* los abrigos que esperan colgados al fondo de todos los planos de abajo. Nadie los señala */
const graPercherosSK = (put_, t, L) => uteAbrigosSK(put_, t, L);

/* =====================================================================
   4 · LOS PLANOS
   ===================================================================== */
/* LA CÁMARA, QUIETA: así cuesta la mitad (el salón guarda pintado lo que no se mueve) y el gag se ve entero, como en el cine mudo */
let GRA_PL_SK = null;
function graPlanosSK() { if (GRA_PL_SK) return GRA_PL_SK; const G = SKGRN, T = graTcSK(); return GRA_PL_SK = [
  [G.A, 'entero', [-40, 1500, 0.405, -445, 50, -1400, -405], { motas: 50 }],
  [G.salon + 3.2, 'afinan', [1080, 1450, 2.325, -99, 50, 300, -150]],
  [G.anuncia - 1.72, 'anuncia', [-1325, 620, 2.825, -225, 90, -300, -240]],
  [G.reverencia - .12, 'reverencia', [-630, 1400, 1.94, -72, 60, 200, -150]],
  [T.pelusa - .1, 'entraPelusa', [-1287.5, 620, 2.6, -244, 40, -300, -250]],
  [G.alteza - .1, 'alteza', [-1240, 600, 2.95, -215, 2.5, -300, -240]],
  [G.arrodillan - .1, 'arrodillan', [-730, 760, 1.75, -104, 70, -300, -180]],
  [G.arrodillan + 2.2, 'trono', [430, 2230, 2.45, -129, 45, 1000, -165]],
  [G.jarron - .1, 'jarron', [-982.5, 1320, 2.8, -84, 60, -200, -145], { ret: 1 }],
  [G.fedatario - .3, 'fedatario', [-947.5, 1320, 3.2, -66, -22, -200, -140], { ret: 1 }],
  [G.polvos - .1, 'polvera', [-2420, 1170, 2.875, -76, 40, -400, -140], { ret: 1 }],
  [G.polvos + 2.75, 'cosquillas', [-2409, 1170, 3.2, -70, 30, -300, -130], { ret: 1 }],
  [G.estornudo - .1, 'estornudo', [-2337.5, 1200, 2.375, -92, 50, -400, -145], { ret: 1 }],
  [G.biombo - .1, 'biombos', [612.5, 1420, 2.45, -84, 50, 200, -145]],
  [G.cortina - .1, 'cortina', [628, 1420, 3.06, -82, 40, 300, -130]],
  [G.planta - .1, 'planta', [-565, 1300, 2.5, -88, 40, 200, -145]],
  [G.premio - .12, 'premio', [-490, 1300, 3.075, -86, 40, 300, -140]],
  [G.escalera - .1, 'cola', [-1070, 620, 2, -122, 45, -300, -175]],
  [G.quieto - .1, 'quieto', [-765, 700, 1.64, -92, 60, -300, -170]],
  [G.lacola - 1.4, 'abanicosPp'],
  [G.tampoco - .18, 'popelin', [-852.5, 600, 2.45, -76, 60, -300, -145]],
  [G.selleva - .2, 'sellevaPp'],
  [G.moda - .1, 'moda', [-770, 600, 2.1, -72, 60, -300, -150]],
  [G.llegabaron - .1, 'llega', [-50, 1500, 2.825, -76, 60, 300, -140]],
  [G.sobras - .2, 'sobras', [-48, 1500, 3.185, -70, 60, 400, -130]],
  [G.broma - .2, 'broma', [-87, 1500, 3.15, -76.5, 60, 400, -135]],
  [G.claro - .2, 'claro', [-30, 1500, 2.84, -74, 60, 300, -138]],
  [G.palmada - .1, 'palmada', [-59.5, 1500, 3.075, -75, 50, 300, -138]],
  [G.palmada + 1.42, 'bocadoIns'],
  [G.capa - .2, 'capa', [-105, 1500, 2.35, -80, 60, 200, -150]],
  [G.calla + .5, 'miran', [-600, 1560, 2.25, -79, 40, 300, -140]],
  [G.calla + 1.05, 'grillos', [1080, 1450, 2.7, -96, 40, 400, -150]],
  [G.calla + 1.55, 'hiloPp'],
  [G.charla - .2, 'charla', [-40, 1500, 3.1, -92, 70, 400, -140]],
  [G.cena - .2, 'cena', [10, 1500, 3.2, -72, 60, 300, -138]],
  [G.ninguna - .2, 'ningunaPp'],
  [G.lastima - .2, 'lastima', [-40, 1500, 2, -89, 60, 200, -165]]]; }
function graPlanoSK(t, L = graPlanosSK(), fin = SKGRN.END) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, A, ...r] = L[i], B = Array.isArray(r[0]) ? r.shift() : undefined, o = r[0], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, A, B, i, u: graUSK(t, a, b), e: t - a, ...(o || {}) }; }

/* los de pantalla completa */
const GRA_PP_SK = {
  abanicosPp(t) { nobAbanicosPpSK(t, { t0: SKGRN.lacola - 1.25 }); },
  sellevaPp(t) { const G = SKGRN; nobAbanicosPpSK(t, { u: 1 - graUSK(t, G.sellevaE ?? G.selleva + 1.7, (G.sellevaE ?? G.selleva + 1.7) + .4), miran: t < G.selleva + .5 }); },
  hiloPp(t) { nobBaronHiloPpSK(t, { t0: SKGRN.calla + 1.55, pilla: .55 }); },
  ningunaPp(t) { damEstePpSK(t, { baja: 0, fondo: 'salon' }); },
  /* EL BOCADO: solo el borde de la capa (la cabeza queda fuera del cuadro). Detrás, el salón desenfocado; y un hilo suelto que se mece */
  bocadoIns(t) { const e = t - (SKGRN.palmada + 1.42); uteInsertoSK(t, {}, q => { q.D(uteFondoLzSK('oro')); const c = uteCapaEspLzSK(1), g = q.g, me = Math.round(1.6 * Math.sin(e * 5) * Math.exp(-e * 1.4)); g.imageSmoothingEnabled = false; g.drawImage(c, 172, 84, 148, 90, q.X(0) + me * q.e, q.Y(0), 296 * q.e, 180 * q.e); }); } };

/* =====================================================================
   5 · QUIÉN SALE EN CADA PLANO
   ===================================================================== */
const GRA_ITEMS_SK = {
  /* 1 · el salón entero: los cuarenta, la orquesta, y arriba a la izquierda, diminutos, los dos que llegan */
  entero(put_, t, P, D) { graGenteSK(put_, t, D, graPublicoSK()); graGrillosSK(put_, t, D, 'media'); graSkiSK(put_, t, -1345, 640, D, { anim: 'reposo', dir: 1, ploc: false }); graDamaSK(put_, t, D, -1425, 660, { anim: 'dePie', dir: 1 }); graNobSK(put_, t, D, 'dobladillo', -1250, 520, { anim: 'espera', dir: 1 }); pelusa11SK(put_, t, 430, 2250, { a: undefined, anim: 'quieta', k: .001, sombra: false }); },
  afinan(put_, t, P, D) { graGrillosSK(put_, t, D, 'media'); graGenteSK(put_, t, D, graPublicoSK({ fuera: (x, z) => z < 1950 || x < 300 })); },
  /* 3 · Dobladillo: tres golpes, el nombre bueno, y… la lista, SKI, la lista: «este» */
  anuncia(put_, t, P, D) { const G = SKGRN, T = graTcSK(), y2 = G.anuncia + 1.95; let q; if (t < G.anuncia - .15) { let arr = 0; for (const b of T.baston) if (t > b - .16 && t < b) arr = 1; q = { anim: 'vara', i: arr, dir: 1 }; } else if (t < y2) q = { anim: 'anuncia', t0: G.anuncia - .15, dir: 1 }; else if (t < y2 + .95) q = { anim: 'mira', t0: y2, dir: -1, hacia: [-1345, 640] }; else q = { anim: graHablaSK('dobladillo', t) ? 'habla' : 'espera', dir: 1 };
    graNobSK(put_, t, D, 'dobladillo', -1238, 560, q); graSkiSK(put_, t, -1345, 640, D, { anim: 'tieso11', i: 0, dir: 1, expr: t > y2 + .5 ? 'neutro' : t > y2 ? 'lado' : 'neutro' }); graDamaSK(put_, t, D, -1432, 664, { anim: t > y2 + .4 ? 'mira' : 'dePie', dir: 1 }); },
  reverencia(put_, t, P, D) { graGenteSK(put_, t, D, nobTodosSK(graPublicoSK({ fuera: x => x > 250 }), 'reverencia', SKGRN.reverencia, { esc: .12 })); },
  /* 5 · la pareja baja; por detrás entra una pelusa. Dobladillo la ve antes que nadie */
  entraPelusa(put_, t, P, D) { const T = graTcSK(), p = graPelusaSK(t), B = graBajaSK(t, T.peldano, T.porPeldano, -1345); graFocoPelusaSK(p, .8); graNobSK(put_, t, D, 'dobladillo', -1238, 700, t < P.a + .45 ? { anim: 'espera', dir: 1 } : { anim: 'mira', t0: P.a + .45, dir: -1, hacia: [-1400, 640] }); graSkiSK(put_, t, B.x, 620, D, { ...B.op, y: B.y, dir: 1 }); graDamaSK(put_, t, D, Math.min(-1300, -1432 + 52 * Math.max(0, t - T.peldano)), 690, { anim: t > T.peldano ? 'anda' : 'dePie', dir: 1, y: 144 }); pelusa11SK(put_, t, p.x, p.z, { anim: 'flota', y: p.y, tam: 2, k: 2.3 * graFijaSK(p.z, SKI.cell * 2.3, 1) }); },
  /* 6 · «¡Su Alteza!»: Dobladillo se dobla por la mitad, y por la otra mitad */
  alteza(put_, t, P, D) { const p = graPelusaSK(t); graFocoPelusaSK(p); graNobSK(put_, t, D, 'dobladillo', -1250, 640, { anim: 'baja', t0: SKGRN.alteza - .02, antes: 'espera', dir: 1, habla: false }); pelusa11SK(put_, t, p.x, p.z, { anim: 'flota', y: p.y, tam: 2, k: 2.3 * graFijaSK(p.z, SKI.cell * 2.3, 1) }); },
  /* 7 · todo el mundo en el suelo menos SKI, que llega al último peldaño y no sabe qué ha hecho */
  arrodillan(put_, t, P, D) { const T = graTcSK(), G = SKGRN, p = graPelusaSK(t), B = graBajaSK(t, T.peldano, T.porPeldano, -1345), L = [[-760, 900, -1], [-640, 760, -1], [-470, 860, -1], [-560, 1010, -1], [-360, 980, -1], [-840, 1060, 1], [-690, 1130, -1], [-300, 800, -1]].map((s, i) => ({ q: i * 5 + 1, x: s[0], z: s[1], dir: s[2], anim: 'reposo' }));
    graFocoPelusaSK(p, 1.15); graGenteSK(put_, t, D, nobTodosSK(L.concat(graPublicoSK({ fuera: (x, z) => z < 1200 || x > 100 })), 'arrodilla', G.arrodillan, { esc: .16 })); graSkiSK(put_, t, B.x, 620, D, { ...B.op, y: B.y, dir: 1, expr: p.x > B.x - 260 && t > G.arrodillan + .5 ? 'arriba' : 'neutro' }); pelusa11SK(put_, t, p.x, p.z, { anim: 'flota', y: p.y, tam: 2, k: 2.3 * graFijaSK(p.z, SKI.cell * 2.3, 1) }); },
  /* 8 · Su Alteza en su trono. No hace nada */
  trono(put_, t, P, D) { const x = 430, z = 2250; graFocoPelusaSK({ x, y: 138, z }, .9); uteCojinSK(put_, x, 104, z, {}); pelusa11SK(put_, t, x, z - 2, { anim: 'trono', y: 124, tam: 2, k: 2.4 * graFijaSK(z, SKI.cell * 2.4, 1) }); graGenteSK(put_, t, D, [[160, 1960, 1], [280, 1900, 1], [580, 1900, -1], [705, 1960, -1]].map((s, i) => ({ q: i * 7 + 2, x: s[0], z: s[1], dir: s[2], anim: 'arrodilla', u: 1 }))); },
  /* 9 · a Pliego lo arriman a la pared, y encima un jarrón */
  jarron(put_, t, P, D) { const T = graTcSK(), G = SKGRN, x1 = -1000, tl = G.jarron + .75, x = x1 + 70 * (1 - graTrSK(t, P.a, tl)), con = t >= T.jarron, dan = graTrSK(t, tl, T.jarron);
    pliego11SK(put_, t, x, 1320, { ...D.opcSK(x, 1320), k: graFijaSK(1320, SKI.cell, 1), dir: 1, jarron: con ? 1 : 0, anim: con ? (t < T.jarron + .35 ? 'jarronMira' : 'jarron') : 'asustado' }); const v = nobVelSK('anda', 4) || 60; graNobSK(put_, t, D, 4, x + 78, 1300, t < tl ? { anim: 'anda', paso: -(x - x1), dir: -1 } : { anim: 'reposo', dir: -1 });
    const xb = x1 - 118, R = graNobSK(put_, t, D, 13, xb, 1330, { anim: con ? 'reposo' : 'premia', dir: 1, ...(con ? {} : { u: .55 * dan }) }); if (!con) uteJarronSK(put_, graMzSK(xb + 40, x1, dan), graMzSK(92, 46, dan * dan) + 20 * Math.sin(dan * Math.PI), 1316, {}); },
  fedatario(put_, t, P, D) { const G = SKGRN; pliego11SK(put_, t, -1000, 1320, { ...D.opcSK(-1000, 1320), k: graFijaSK(1320, SKI.cell, 1), dir: 1, jarron: 1, anim: graHablaSK('pliego', t) ? 'jarronHabla' : t > G.roble + .5 ? 'jarronMira' : 'jarron' }); graNobSK(put_, t, D, 'popelin', -880, 1290, { dir: -1, anim: graHablaSK('popelin', t) ? 'habla' : 'reposo', hacia: [-1000, 1320] }); },
  /* 11 · los polvos */
  polvera(put_, t, P, D) { graPolvosSK(put_, t, D); },
  cosquillas(put_, t, P, D) { graPolvosSK(put_, t, D); },
  estornudo(put_, t, P, D) { graPolvosSK(put_, t, D); },
  biombos(put_, t, P, D) { graBiombosSK(put_, t, D); },
  cortina(put_, t, P, D) { graBiombosSK(put_, t, D); },
  planta(put_, t, P, D) { graPlantaSK(put_, t, D); },
  premio(put_, t, P, D) { graPlantaSK(put_, t, D); },
  /* 18 · la cola: él baja, con toda la dignidad; ella, detrás */
  cola(put_, t, P, D) { graColaSK(put_, t, D); },
  quieto(put_, t, P, D) { graColaSK(put_, t, D); const G = SKGRN; graGenteSK(put_, t, D, [[-700, 640, -1], [-590, 760, -1], [-640, 560, -1], [-480, 620, -1], [-420, 800, -1], [-560, 940, -1], [-340, 700, -1]].map((s, i) => ({ q: i * 5 + 3, x: s[0], z: s[1], dir: s[2], anim: 'sinRespirar', antes: 'charla', t0: G.quieto + .05 + .06 * (i % 3) }))); },
  popelin(put_, t, P, D) { graColaSK(put_, t, D); nobPopelinSK(put_, t, -762, 520, { ...D.opcSK(-762, 520), k: graFijaSK(520, NOB_CM_SK / 2), sep: 92, a: { anim: graHablaSK('popelin', t) ? 'hablaBaja' : 'baja' }, b: { anim: graHablaSK('popelin2', t) ? 'hablaBaja' : 'baja' } }); },
  /* 23 · a los diez segundos, ya es moda */
  moda(put_, t, P, D) { graColaSK(put_, t, D); const v = nobVelSK('arrastra', 2) || 58; nobModaSK(put_, t, -930 + v * (t - P.a) + 330, 520, { dir: 1, sep: 150, paso: v * (t - P.a), actor: (x, z) => ({ ...D.opcSK(x, z), k: graFijaSK(z, NOB_CM_SK) }) }); },
  llega(put_, t, P, D) { graCentroSK(put_, t, D); }, sobras(put_, t, P, D) { graCentroSK(put_, t, D); }, broma(put_, t, P, D) { graCentroSK(put_, t, D); }, claro(put_, t, P, D) { graCentroSK(put_, t, D); }, palmada(put_, t, P, D) { graCentroSK(put_, t, D); }, capa(put_, t, P, D) { graCentroSK(put_, t, D); },
  miran(put_, t, P, D) { graGenteSK(put_, t, D, nobTodosSK(graPublicoSK({ fuera: (x, z) => z < 1400 || x > 0 }), 'vuelto', SKGRN.calla, { hacia: [-560, 300] })); },
  grillos(put_, t, P, D) { graGrillosSK(put_, t, D, 'para'); },
  charla(put_, t, P, D) { graCentroSK(put_, t, D); }, cena(put_, t, P, D) { graCentroSK(put_, t, D); }, lastima(put_, t, P, D) { graCentroSK(put_, t, D); } };

/* LOS POLVOS: a la izquierda, la polvera en su sombrerera; el paño burdeos, detrás; a la derecha, el paragüero y uno que pasaba por allí */
function graPolvosSK(put_, t, D) { const G = SKGRN, T = graTcSK(), xp = -2492, z = 1170, x0 = -2418, tE = T.estornudo - .54, bl = t >= T.estornudo;
  uteSombrereraSK(put_, xp, 0, z + 2, { tipo: 2 }); utePolveraSK(put_, t, xp, z, { y: 36, k: .8, brazo: graTrSK(t, T.brazo + .3, T.brazo + .8) * (1 - graTrSK(t, T.saca - .4, T.saca)), nube: Math.max(graTrSK(t, T.brazo + .6, T.brazo + .9) * (1 - graTrSK(t, T.saca + .2, T.saca + 1.2)), bl ? Math.exp(-(t - T.estornudo) * 1.2) : 0) });
  const u = graUSK(t, T.estornudo, T.estornudo + .32), x = x0 + 132 * (1 - (1 - u) ** 2), y = 34 * Math.sin(Math.PI * u); let q; if (t < T.brazo) q = { anim: 'disimula', dir: -1 }; else if (t < G.polvos + 2.75) q = { anim: 'polvera', u: Math.min(.999, (t - T.brazo) / 1.56), dir: -1 }; else if (t < tE) q = { anim: 'cosquillas', dir: 1 }; else if (t < tE + 1.2) q = { anim: 'estornuda11', t0: tE, dur: 1.2, dir: 1 }; else q = t < G.estornudo + 1.75 ? { anim: 'reposo', dir: -1, expr: 'neutro' } : { anim: 'disimula', dir: 1 };
  if (bl) uteSiluetaParedSK(put_, x0 + 6, 2, 1396, { a: 1 }); graSkiSK(put_, t, x, bl ? 1150 : z, D, { ...q, y });
  /* la nube del estornudo */ const e = t - T.estornudo; if (e >= 0 && e < 1.6) put_(1100, () => { for (let i = 0; i < 70; i++) { const h = k => hsh(i * 2.3, k), a = h(1) * 6.283, r = (60 + 150 * h(2)) * (1 - Math.exp(-e * 5)), p = toPx(PJ(x0 + 10 + Math.cos(a) * r * 1.25, -(84 + Math.sin(a) * r * .72 - 26 * e * e), 1160)), s = Math.max(2, Math.round((5 + 13 * h(3)) * PS(1160) * U * (1 + e * .6) / 4) * 4); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = clamp((1.6 - e) / 1.1) * (.25 + .5 * h(4)); ctx.fillStyle = h(5) < .3 ? '#e8d6d6' : '#fff6ee'; ctx.fillRect(Math.round(p[0] / 4) * 4 - s / 2, Math.round(p[1] / 4) * 4 - s / 2, s, s); ctx.restore(); } T0(); });
  uteParagueroSK(put_, -2160, 1230, { cae: graUSK(t, T.paraguero - .6, T.paraguero + .12), dir: 1 });
  const m = G.estornudo + 1.55; graNobSK(put_, t, D, 9, -2070, 1290, t < T.estornudo ? { anim: 'miraAparta', dir: -1, hacia: [x0, z] } : { anim: 'techo', antes: 'sinRespirar', t0: m, dir: -1 }); graNobSK(put_, t, D, 16, -2610, 1300, t < T.estornudo ? { anim: 'charla', dir: 1 } : { anim: 'techo', antes: 'sinRespirar', t0: m + .2, dir: 1 }); }

/* LOS BIOMBOS: los pasos van con el contrabajo; el de SKI viene de la izquierda y el otro, de la derecha */
function graBiombosSK(put_, t, D) { const G = SKGRN, T = graTcSK(), pa = SKI.cell * 6.4, z = 1420, n1 = graPasosSK(t, G.biombo + .1, T.saluda - .3, T.paso), nT = graPasosSK(1e9, G.biombo + .1, T.saluda - .3, T.paso), xa = 545 - (nT - n1) * pa, xb = 712 + Math.max(0, 5 - n1) * 26, ap = graTrSK(t, T.aparta, T.aparta + .35) * (1 - graTrSK(t, T.tapa, T.tapa + .35)), re = (a, d) => graTrSK(t, a, a + .3) * (1 - graTrSK(t, a + d, a + d + .35)), v1 = Math.max(re(T.saluda, .45), re(T.tapa + .55, .2)), v2 = Math.max(re(T.devuelve, .45), re(T.tapa + .75, .2));
  graGenteSK(put_, t, D, graPublicoSK({ fuera: (x, zz) => zz < 1700 || x < 200 })); graPercherosSK(put_, t, [[260, 1000, 178, 1640, 27]]);
  uteBiomboSK(put_, t, xa - 104 * ap, z, { cual: 0, reverencia: v1, anda: n1 % 1 }); uteBiomboSK(put_, t, xb + 112 * ap, z, { cual: 1, reverencia: v2, anda: n1 % 1, rot: ap < .1 && t > T.devuelve + 1 && t < T.aparta ? .014 * Math.sin(t * 34) : 0 });
  const mira = t > T.aparta && t < T.tapa + .4; graSkiSK(put_, t, xa + 4, z + 14, D, mira ? { anim: t > T.techo ? 'disimula' : 'reposo', dir: 1, expr: t > T.techo ? 'arriba' : t > T.aparta + .5 ? 'alarma' : 'neutro' } : { anim: 'trasBiombo', recorrido: n1 * pa, dir: 1, ploc: false });
  graNobSK(put_, t, D, 3, xb, z + 16, t < T.aparta + .45 ? { anim: 'comeCortina', dir: -1 } : t < T.techo ? { anim: 'pillado', t0: T.aparta + .45, dir: -1 } : { anim: 'techo', t0: T.techo, dir: -1 }); }

/* LA PLANTA: una maceta con pies; la flor sale sola; y a la planta le dan un premio */
function graPlantaSK(put_, t, D) { const G = SKGRN, T = graTcSK(), pa = SKI.cell * 6.4, z = 1300, t1 = G.planta + 1.8, n = graPasosSK(t, G.planta + .1, t1, T.paso), nT = graPasosSK(1e9, G.planta + .1, t1, T.paso), x = -566 - (nT - n) * pa, fl = graTrSK(t, T.flor, T.flor + .75);
  const R = graSkiSK(put_, t, x, z, D, { anim: 'conMaceta', recorrido: n * pa, dir: 1, ploc: false, expr: t > T.premio + .2 ? 'arriba' : t > T.flor + .2 ? 'alarma' : undefined }), m = R && R.maceta || [x + 38, 20, z]; const am = t >= T.premio ? 1 : 0;
  uteMacetaSK(put_, t, m[0], z - 8, { y: Math.max(4, m[1]), flor: fl, premio: am ? graUSK(t, T.premio, T.premio + .3) : 0 }); if (fl > 0) luzFocoSK(m[0], m[1] + 140, z - 10, 70, { col: [190, 160, 255], k: .5 * fl, aire: .3 * fl });
  const pr = T.premio - .55; graNobSK(put_, t, D, 5, -424, z + 6, t < T.pasmo ? { anim: 'charla', dir: 1 } : t < T.aplauso ? { anim: 'sinRespirar', t0: T.pasmo, dir: -1 } : t < pr ? { anim: 'aplaude', dir: -1 } : { anim: t < T.premio + .5 ? 'premia' : 'aplaude', ...(t < T.premio + .5 ? { t0: pr } : {}), dir: -1 }); graNobSK(put_, t, D, 12, -318, z + 40, t < T.pasmo ? { anim: 'charla', dir: -1 } : t < T.aplauso ? { anim: 'sinRespirar', t0: T.pasmo + .12, dir: -1 } : { anim: 'aplaude', dir: -1 });
  graNobSK(put_, t, D, 20, -760, z + 70, t < T.pasmo + .2 ? { anim: 'charla', dir: 1 } : t < T.aplauso ? { anim: 'sinRespirar', t0: T.pasmo + .2, dir: 1 } : { anim: 'aplaude', dir: 1 });
  graGenteSK(put_, t, D, graPublicoSK({ fuera: (xx, zz) => zz < 1600 || xx > 150 }).map(g => t > T.aplauso + .3 ? { ...g, anim: 'aplaude' } : g)); }

/* LA COLA: SKI baja los nueve peldaños; tres metros de negro brillante, detrás */
function graColaSK(put_, t, D) { const T = graTcSK(), G = SKGRN, E = GRA_ESC_SK, B = graBajaSK(t, T.escalera, T.porCola, -1330), fin = t > T.escalera + 8 * T.porCola, xq = E.x - 6 + 8 * E.paso, yq = E.alto - 8 * E.sube, X = fin ? xq : B.x, Y = fin ? yq : B.y, n = Math.min(8, Math.floor(B.n));
  const u = graTrSK(t, T.escalera + .5, T.escalera + 8.6 * T.porCola), pts = sk11PeldanosSK(X - 14, Y + 1, E.z - 4, { n: Math.max(1, n), dx: -1, paso: E.paso, alto: E.sube }); const p = pts[pts.length - 1]; pts.push([p[0] - 150, p[1], p[2]]);
  sk11ColaSK(put_, t, pts, { u, ancho: 74, lado: 1, ondea: t > G.quieto ? 0 : 1 }); luzFocoSK(X - 90, Y + 60, E.z, 150, { col: [210, 190, 255], k: .7 * u, aire: 0 });
  graSkiSK(put_, t, X, E.z, D, { ...(fin ? { anim: 'helado' } : B.op), y: Y, dir: 1, ploc: false, expr: fin ? (t > G.moda + 1.2 && t < G.moda + 2.6 ? 'lado' : 'alarma') : 'neutro' });
  if (t > G.quieto + .9) graGenteSK(put_, t, D, graPublicoSK({ fuera: (x, z) => z < 1150 || x > 100 }).map(g => ({ ...g, anim: t < G.moda ? 'techoQ' : g.anim }))); else graGenteSK(put_, t, D, nobTodosSK(graPublicoSK({ fuera: (x, z) => z < 1150 || x > 100 }), 'sinRespirar', G.quieto, { esc: .1 })); }

/* EL CENTRO DEL SALÓN: el Barón, SKI, y luego la Condesa */
function graCentroSK(put_, t, D) { const G = SKGRN, T = graTcSK(), z = 1500, B = graBaronSK(t), vuelto = t >= G.calla, cond = t >= G.charla - .5;
  /* SKI: de cara a la sala; se vuelve cuando alguien le habla; y cuando ya es tarde */
  let q; if (t < T.llega + .35) q = { anim: 'aprietaBrazo', dir: 1 }; else if (t < G.broma - .3) q = { anim: 'reposo', dir: -1 }; else if (t < T.palmada - .1) q = { anim: 'aprietaBrazo', dir: 1 }; else if (t < T.palmada + .5) q = { anim: 'tieso11', i: 0, dir: 1, expr: 'alarma' }; else if (t < G.capa - .15) q = { anim: 'mirarCapa', t0: T.palmada + .5, dir: 1 }; else if (t < G.charla - .5) q = { anim: 'reposo', dir: -1 }; else q = { anim: 'reposo', dir: -1 };
  const golpe = t > T.palmada && t < T.palmada + .3 ? 7 * Math.sin((t - T.palmada) / .3 * Math.PI) : 0; graSkiSK(put_, t, golpe, z, D, q);
  if (!cond) graNobSK(put_, t, D, 'baron', B.x, z - 6, { dir: B.dir, ...B.o, ...(t > G.broma - .2 && t < T.palmada - .36 ? { anim: t < G.broma + .9 ? 'reposo' : 'mastica' } : {}) }); else graNobSK(put_, t, D, 'baron', -340, z + 190, { dir: -1, anim: t > G.lastima && t < T.techoTodos ? 'mastica' : 'reposo' });
  if (cond) graDamaSK(put_, t, D, -86, z + 8, { dir: 1, anim: t < G.cena - .25 ? 'susurra' : 'mira' });
  const L = graPublicoSK({ fuera: (x, zz) => zz < 1750 }), tt = T.techoTodos; let M; if (t > tt) M = nobTodosSK(L.map(g => ({ ...g, anim: 'mastica' })), 'techo', tt, { esc: .03 }); else if (cond) M = L.map((g, i) => ({ ...g, anim: i % 3 === 1 ? 'miraAparta' : 'mastica' })); else if (vuelto) M = nobTodosSK(L, 'vuelto', G.calla, { hacia: [0, z] }); else M = L.map((g, i) => t > G.llegabaron && i % 4 === 0 ? { ...g, anim: 'miraAparta', hacia: [0, z] } : g);
  graGenteSK(put_, t, D, M);
  /* el último plano: cuatro más cerca, para que se vea lo que hacen todos: masticar, y luego nada */ if (t >= G.lastima - .2) graGenteSK(put_, t, D, nobTodosSK([[-452, 1600, 1], [232, 1610, -1], [336, 1540, -1], [430, 1640, -1]].map((q, i) => ({ q: i * 7 + 4, x: q[0], z: q[1], dir: q[2], anim: 'mastica' })), 'techo', tt, { esc: .03 })); }

/* =====================================================================
   6 · LA ESCENA
   ===================================================================== */
function sceneSalonSK(t) { T_TP = t; SHX = 0; SHY = 0; t = Math.max(t, SKGRN.A); const P = graPlanoSK(t), T = graTcSK();
  if (GRA_PP_SK[P.n]) { GRA_PP_SK[P.n](t, P); graLadoSK(P); return; }
  const tb = [[T.jarron, 3], [T.estornudo, 9], [T.paraguero, 3], [T.palmada, 5]].reduce((a, [q, f]) => a + (t >= q && t < q + .4 ? f * (1 - (t - q) / .4) : 0), 0); if (tb) { SHX = tb * Math.sin(t * 71); SHY = tb * Math.cos(t * 83); }
  const C = salCamSK(P.A, P.B, graSuSK(P.u)); camSet(C); GRA_SK.zk = P.B ? salCamSK(P.A, P.B, .5).zoom / C.zoom : 1; lightsBegin(); T0();
  const o = { motas: P.motas ?? 24, items: (p_, t_, D) => GRA_ITEMS_SK[P.n](p_, t_, P, D) }; if (P.ret) salRetratosSK(put, t, o); else salSalonSK(put, t, o); graLadoSK(P); }

/* =====================================================================
   7 · LA CARGA: se recorre la escena sin pintarla (así quedan hechos los dibujos de todos) y se pinta el primer cuadro de cada plano
   ===================================================================== */
function graEnsayaSK(L, fn, fin, paso, desde = 0, hasta = 99) { const f0 = flush, l0 = lightsComp, pos = POS, cam = { ...CAM }, d0 = DLIST; POS = {}; flush = () => { DLIST = []; }; lightsComp = () => {}; ctx.save();
  try { for (let i = desde; i < Math.min(hasta, L.length); i++) { if (GRA_PP_SK[L[i][1]]) continue; const b = i + 1 < L.length ? L[i + 1][0] : fin; for (let t = L[i][0] + .01; t < b; t += paso) { luzEmpiezaSK(t); fn(t); } } } finally { ctx.restore(); flush = f0; lightsComp = l0; DLIST = d0; POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
function graPintaCargaSK(L, fn) { const pos = POS, cam = { ...CAM }; POS = {}; try { L.forEach(([a, n], i) => { const b = i + 1 < L.length ? L[i + 1][0] : SKGRN.END; for (const t of GRA_PP_SK[n] ? [a + .05, (a + b) / 2, b - .1] : [a + .05]) { luzEmpiezaSK(t); fn(t); luzCierraSK(t); } }); } finally { POS = pos; Object.assign(CAM, cam); luzEmpiezaSK(0); } }
const GRA_MS_SK = [], graMideSK = f => { const a = performance.now(); f(); GRA_MS_SK.push(Math.round(performance.now() - a)); };   /* lo que tarda cada tanda de carga */
LOAD_SK.push(['Encendiendo la araña del salón…', () => graMideSK(() => graEnsayaSK(graPlanosSK(), sceneSalonSK, SKGRN.END, .12, 0, 18))], ['Escondiendo la cola…', () => graMideSK(() => graEnsayaSK(graPlanosSK(), sceneSalonSK, SKGRN.END, .12, 18))], ['Sentando a Su Alteza…', () => graMideSK(() => graPintaCargaSK(graPlanosSK(), sceneSalonSK))]);
