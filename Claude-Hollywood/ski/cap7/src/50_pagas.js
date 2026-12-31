/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · ESCENAS 1 Y 2 (director D9) · prefijo pag, sufijo SK
   scenePagasSK (SKTPD)   Donde lo dejó el capítulo 6: la cornisa (fraCornisaSK, vista 'abismo'), el plano cornisa.silueta con Brann de espaldas
     contra el fuego en (0, 430), SKI en (−300, 200), Brusca y Pliego detrás. Con t < SKTPD.A pinta su primer cuadro, quieto (el iris de la cabecera
     se abre sobre él). SKI desenvaina (de cerca, con la silueta al fondo); «Brann Hollvard.»; Brann se gira (contrapicado) y viene andando, sin
     prisa, hasta la punta de la espada mientras SKI suelta su discurso; abre el cuaderno, pasa páginas, la línea (INSERTO de la página); saca la
     bolsa y se la pone en la mano libre; SKI la pesa con la espada en alto (de cerca). Plano y contraplano secos. CONTRAPLANO (vista 'pared': el
     fuego de frente): detrás de ellos, en la boca del campamento, unos ojos; luego muchos; salen los tres trasgos gritando; se le echan encima;
     el ogro lo levanta del suelo y lo vuelve a dejar; Pim se le abraza a la pierna (y no la suelta hasta «¿Has bebido?»). Pliego se acerca a
     Brann y se huelen (contrapicado de los dos contables; «Triple»: las tres copias). Grímr en primer plano de máscara. La fila de tarros
     (travelling por la pared) y el INSERTO de la etiqueta; «¿Vuelta?»; y SKI callado, de cerca, mientras la cámara se le acerca muy despacio.
   sceneEncargoSK (SKENC) El borde: el plano desde detrás y en alto (cornisa.borde), la Fragua Honda (honda.general), la compuerta y la rueda (fijos:
     la caché del cráter). Brann, al borde y de espaldas a la Fragua, da las noticias a la Compañía (buenas: un brazo; malas: el otro); SKI le corta;
     «Contabilidad.»; cierra el cuaderno; «Era yo.»; «Custodiar la rueda…» con la Compañía de cara (contraplano) y Brann señalando los tarros. Pliego
     con la lengua fuera; los tarros (lo que mira SKI); Pim sonríe con todos los dientes; la cláusula; los martillos (la ciudad de yunques a
     compás); «Si cobro, cumplo.» (muy de cerca); SKI firma en el contrato que Pliego sostiene con la lengua; y el INSERTO de las tres copias que
     firma Brann (la de los IMPUESTOS la última).
   COORDENADAS: todo en las del mapa de E5 (las de la vista 'abismo': x a lo ancho, z hacia la Fragua; el borde en z ≈ 500, la pared en −700). La
     vista 'pared' es la misma cornisa vista desde el vacío: xB = −x, zB = −z, y quien mira a la derecha en una mira a la izquierda en la otra
     (pagVistaSK lo traduce todo). Los sitios están en PAG_T_SK (SKTPD) y PAG_E_SK (SKENC).
   Lo de otros: E5 (22_fragua.js: fraCornisaSK, fraHondaSK, FRA_ENC_SK, fraCamSK) · K5 (12_compania.js: ciaSK, ciaOjosSK, ciaRellenoSK, ciaTarroSK,
   ciaInsertoSK) · K7 (10_ski7.js: ski7SK, sk7PonSK, sk7AnclaSK, sk7PliegoSK) · la serie (monstruoSK para Brusca). Todo con guarda (typeof).
   COSTE: el cráter de E5 se guarda en caché por encuadre; un encuadre que se mueve lo repinta en cada cuadro (20–35 ms). Por eso los planos de la
   vista 'abismo' y los de la Fragua desde arriba son FIJOS; los empujes y el travelling van en la vista 'pared', que no pinta el cráter.
   Los instantes para la música y el sonido: pagTiemposSK() (al final del archivo).
   ===================================================================== */
const pagTSK = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a));
/* el plano que toca: K = [[t0, 'nombre', empuje], …] → { n, a, b, k, u } */
function pagPlanoSK(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i][0], b = i < K.length - 1 ? K[i + 1][0] : a + 6;
  return { n: K[i][1], a, b, k: K[i][2] ?? 1, i, u: clamp((t - a) / Math.max(.01, b - a)) }; }
/* la cámara del plano: C[n] = encuadre [x, z, ps, yc, sy, cz, cy (, tx)], una función (t, P) que lo da, o una cámara; con el empuje (solo en la vista 'pared') */
function pagCamSK(t, P, C) { let c0 = C[P.n]; if (typeof c0 === 'function') c0 = c0(t, P); const c = Array.isArray(c0) ? fraCamSK(c0) : c0, k = lerp(1, P.k, sm(P.u));
  return { ...c, zoom: c.zoom * k, ty: (c.ty ?? 0) * k, tx: (c.tx ?? 0) * k }; }
/* la línea de DLG que se está diciendo (con su cola) y cuánto brilla Grímr (0…1) */
function pagLineaSK(who, t, cola = .2) { for (const d of DLG) if (d.who === who && t >= d.t - .05 && t < (d.end ?? d.t + 1) + cola) return d; return null; }
function pagHablaSK(who, t) { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? 1)) return true; return false; }
function pagGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr' && t >= d.t - .1 && t < (d.end ?? d.t + 1) + .35) h = Math.max(h, pagTSK(t, d.t - .1, d.t + .1) * (1 - pagTSK(t, d.end ?? d.t + 1, (d.end ?? d.t + 1) + .35))); return h; }
/* de las coordenadas del mapa a las de la vista: en 'pared', xB = −x, zB = −z y la dirección al revés */
function pagVistaSK(v, x, z, dir) { return v === 'pared' ? [-x, -z, -(dir || 1)] : [x, z, dir || 1]; }
/* SKI de este capítulo (ski7SK: skiEstadoSK dentro), con la luz del sitio, la cara de su línea y los ojos de Grímr encendidos mientras habla la máscara */
function pagSkiSK(put_, t, s, D, v, o = {}) { if (!s || typeof ski7SK !== 'function') return null; const [x, z, dir] = pagVistaSK(v, s.x, s.z, s.dir);
  const q = { ...(D && D.opcSK ? D.opcSK(x, z) : {}), anim: s.anim, t0: s.t0 ?? 0, dir, ...(s.i !== undefined ? { i: s.i } : {}), ...(s.y ? { y: s.y } : {}), ...(s.bolsas !== undefined ? { bolsas: s.bolsas } : {}), ...o };
  if (s.expr) q.expr = s.expr; else { const d = pagLineaSK('ski', t, .3); if (d && d.face && d.face.expr) q.expr = d.face.expr; }
  const R = ski7SK(put_, t, x, z, q), g = o.sinGrimr ? 0 : pagGrimrSK(t);
  if (g > .01 && R && R.cara && z - CAM.z > 15) { const sc = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z);
    put_(z - 1, () => { LGF(p[0], p[1], Math.max(14, 36 * sc), '255,170,70', .45 * pul); LGF(p[0], p[1], Math.max(6, 12 * sc), '255,236,170', .45 * pul); }); }
  if (POS.ski !== undefined) POS.grimr = POS.ski; return R; }
/* la Compañía (ciaSK: la luz de la fragua ya horneada) */
function pagCiaSK(put_, t, id, s, v, o = {}) { if (!s || typeof ciaSK !== 'function') return null; const [x, z, dir] = pagVistaSK(v, s.x, s.z, s.dir);
  return ciaSK(put_, t, id, x, z, { anim: s.anim, t0: s.t0 ?? 0, dir, ...(s.i !== undefined ? { i: s.i } : {}), ...(s.y ? { y: s.y } : {}), ...(s.sem !== undefined ? { sem: s.sem } : {}), ...o }); }
/* Brusca (monstruoSK) y Pliego (sk7PliegoSK), con la luz del sitio */
function pagMonSK(put_, t, id, s, D, v, o = {}) { if (!s) return null; const f = id === 'pliego' ? (typeof sk7PliegoSK === 'function' ? sk7PliegoSK : null) : typeof monstruoSK === 'function' ? monstruoSK : null; if (!f) return null;
  const [x, z, dir] = pagVistaSK(v, s.x, s.z, s.dir), q = { ...(D && D.opcSK ? D.opcSK(x, z) : {}), anim: s.anim, t0: s.t0 ?? 0, dir, ...(s.i !== undefined ? { i: s.i } : {}), ...o };
  return id === 'pliego' ? f(put_, t, x, z, q) || null : f(put_, t, id, x, z, q) || null; }
/* un tramo andado: de A a B entre t0 y t1 (fuera, quieto en el extremo) */
function pagAndaSK(t, A, B, t0, t1) { const u = pagTSK(t, t0, t1); return { x: lerp(A[0], B[0], u), z: lerp(A[1], B[1], u), anda: t >= t0 && t < t1 }; }
/* el inserto de un papel de K5 sobre el plano: entra desde abajo y sale */
function pagInsertoSK(t, que, t0, t1, o = {}) { if (typeof ciaInsertoSK !== 'function' || t < t0 || t >= t1) return false; const a = pagTSK(t, t0, t0 + .3), b = 1 - pagTSK(t, t1 - .2, t1);
  ciaInsertoSK(t, que, { u: a, a: b, ...o }); return true; }

/* =====================================================================
   1 · TRES PAGAS Y UNA DISCULPA (SKTPD)
   EN LA CORNISA (mapa de E5): Brann empieza de espaldas en el borde (0, 430) (el último plano del capítulo 6); se gira en SKTPD.gira + .2 y viene
   andando (sin prisa: 70 cm/s) hasta (−146, 212), a la distancia justa para que la bolsa de «da» (112 cm por delante, a 74 de alto) caiga en la
   mano libre de SKI (bolsaMano: 41,6 cm por delante); la punta de Ganga se le queda a un palmo de la tripa. SKI no se mueve de (−300, 200).
   LA COMPAÑÍA sale de la boca del campamento (en el mapa, x 200…1000 junto a la pared, z −650) y se le echa encima; desde SKTPD.huelen se aparta
   a la izquierda de SKI (x −880…−420), para que nadie le tape en ninguna de las dos vistas. El ogro lo levanta (levanta → alzado → y lo baja con
   los cuadros de levanta al revés) colocado por su anclaje (sk7PonSK('levantado', …, 'cintura')). Pim le abraza la pierna derecha desde fuera.
   ===================================================================== */
const PAG_T_SK = { ski: [-300, 200], brann0: [0, 430], brann: [-146, 212], brusca: [-520, 40], pliego0: [-420, -120], pliego: [-212, 186],
  pim0: [-560, 120], pim: [-432, 212], ogro2: [-640, 250],
  /* la Compañía apiñada alrededor de SKI (de SKTPD.encima a SKTPD.huelen) y después, a su izquierda: [x, z, sem] (los tres primeros son T1, T2, T3) */
  corro: [[-396, 150], [-214, 146], [-470, 118], [-300, 92], [-140, 104], [-540, 162], [-384, 54], [-236, 44], [-590, 84], [-460, 14], [-160, 30], [-660, 140]],
  despues: [[-600, 160], [-520, 300], [-720, 230], [-660, 90], [-800, 300], [-460, 120], [-760, 140], [-880, 220], [-560, 360], [-840, 60], [-680, 380], [-940, 320]],
  get gira() { return SKTPD.gira + .2; }, get anda() { return [SKTPD.gira + 1.75, SKTPD.gira + 1.75 + 3.75]; },
  get abre() { return SKTPD.cuaderno; }, get pags() { return [SKTPD.cuaderno + 1.12, SKTPD.linea]; }, get lee() { return [SKTPD.linea + .9, SKTPD.constaE]; },
  get saca() { return SKTPD.saca; }, get da() { return SKTPD.bolsa; }, get recibe() { return SKTPD.bolsa + .6; }, get pesa() { return [SKTPD.pesa, SKTPD.estropeado]; },
  get desenvaina() { return SKTPD.desenvaina + .1; },
  get inserto() { return [SKTPD.linea + .3, SKTPD.constaE - .1]; },
  get salen() { return [SKTPD.esski - .35, SKTPD.vivo - .35, SKTPD.ronda - .35]; },
  get levanta() { return [SKTPD.ogro, SKTPD.ogro + .54, SKTPD.abrazo - .25, SKTPD.abrazo + .29]; },   /* sube, arriba (alzado), baja, en el suelo */
  get abraza() { return [SKTPD.abrazo + .35, SKTPD.bebidoE + .2]; },
  get pliegoVa() { return [SKTPD.setas, SKTPD.huelen + .6]; }, get huele() { return [SKTPD.huelen + .6, SKTPD.doble - .1]; },
  get etiqueta() { return [SKTPD.etiqueta, SKTPD.babosa - .1]; } };
/* SKI en SKTPD (mapa) */
function pagTpdSkiSK(t) { const S = SKTPD, Q = PAG_T_SK, [x, z] = Q.ski, [l0, l1, l2, l3] = Q.levanta, s = { x, z, dir: 1, anim: 'reposo' };
  if (t < Q.desenvaina) return s;
  if (t < S.discurso) return { ...s, anim: 'desenvaina', t0: Q.desenvaina };
  if (t < S.discursoE + .1) return { ...s, anim: 'discurso', t0: S.discurso };
  if (t < Q.recibe) return { ...s, anim: 'desenvaina', t0: Q.desenvaina };
  const [p0, p1] = Q.pesa; if (t >= p0 && t < p1) return { ...s, anim: 'pesa', t0: p0, bolsas: 1 };
  if (t < S.ojos) return { ...s, anim: 'bolsaMano', t0: Q.recibe, bolsas: 1 };   /* desde SKTPD.ojos va colgada del cinto (bolsasSK), también en manos del ogro */
  /* el ogro: lo levanta (SKI pataleando, colgado de su anclaje) y lo vuelve a dejar */
  if (t >= l0 && t < l3) return { ...s, anim: 'levantado', t0: l0, lev: true, expr: 'alarma' };
  if (t >= S.migente && t < S.migenteE + .2) return { ...s, anim: 'reposo', dir: -1 };   /* mira a los suyos */
  if (t >= S.tarros - .2 && t < S.babosa) return { ...s, anim: 'reposo', dir: -1 };
  return s; }
/* Brann en SKTPD (mapa) */
function pagTpdBrannSK(t) { const S = SKTPD, Q = PAG_T_SK, [a0, a1] = Q.anda, w = pagAndaSK(t, Q.brann0, Q.brann, a0, a1), s = { x: w.x, z: w.z, dir: -1, anim: 'reposo' };
  if (t < Q.gira) return { ...s, dir: 1, anim: 'espaldas' };
  if (t < Q.gira + 1.5) return { ...s, anim: 'gira', t0: Q.gira };
  if (w.anda) return { ...s, anim: 'andar', t0: a0 };
  if (t < Q.abre) return s;
  if (t < Q.pags[0]) return { ...s, anim: 'abre', t0: Q.abre };
  if (t < Q.pags[1]) return { ...s, anim: 'paginas', t0: Q.pags[0] };
  if (t < Q.lee[0]) return { ...s, anim: 'linea', t0: S.linea };
  if (t < Q.lee[1]) return { ...s, anim: 'lee', t0: Q.lee[0] };
  if (t >= Q.saca && t < Q.da) return { ...s, anim: 'saca', t0: Q.saca };
  if (t >= Q.da && t < Q.da + 1.2) return { ...s, anim: 'da', t0: Q.da };
  if (t >= S.partida - .2 && t < S.partidaE) return { ...s, anim: 'lee', t0: S.partida - .2 };
  if (t >= Q.huele[0] && t < Q.huele[0] + 2.4) return { ...s, anim: 'mira', t0: Q.huele[0] };
  if (t >= S.triple && t < S.triple + 3) return { ...s, anim: 'copias', t0: S.triple };
  if (t >= S.transporte && t < S.transporteE) return { ...s, anim: 'habla', t0: S.transporte };
  return s; }
/* Pliego y Brusca en SKTPD */
function pagTpdPliegoSK(t) { const S = SKTPD, Q = PAG_T_SK, [v0, v1] = Q.pliegoVa, w = pagAndaSK(t, Q.pliego0, Q.pliego, v0, v1), s = { x: w.x, z: w.z, dir: 1, anim: 'reposo' };
  if (t < S.hollvard) return { ...s, anim: 'asustado' };
  if (w.anda) return { ...s, anim: 'saltitos', t0: v0 };
  if (t >= Q.huele[0] && t < Q.huele[1]) return { ...s, anim: 'huele', t0: Q.huele[0] };
  if (t >= S.maestro - .1 && t < S.maestroE + .6) return { ...s, anim: 'emocionado', t0: S.maestro - .1 };
  if (pagHablaSK('pliego', t)) return { ...s, anim: 'hablar' };
  return s; }
function pagTpdBruscaSK(t) { const [x, z] = PAG_T_SK.brusca; return { x, z, dir: 1, anim: t < SKTPD.gira ? 'mirar' : t > SKTPD.encima && t < SKTPD.encima + 2 ? 'mirar' : 'masticar' }; }
/* Pim: sale con los demás, se le abraza a la pierna y, después, al lado */
function pagTpdPimSK(t, R) { const S = SKTPD, Q = PAG_T_SK, [h0, h1] = Q.abraza;
  if (t < S.encima) return null;
  if (t < h0 - .5) return { x: Q.pim0[0], z: Q.pim0[1], dir: 1, anim: 'quieto' };
  if (t < h0) { const leg = pagPimPiernaSK(R), w = pagAndaSK(t, Q.pim0, leg, h0 - .5, h0); return { x: w.x, z: w.z, dir: 1, anim: 'correr', t0: h0 - .5 }; }
  if (t < h1) { const leg = pagPimPiernaSK(R); return { x: leg[0], z: leg[1], dir: 1, anim: 'abraza', t0: h0 }; }
  if (t < S.huelen) return { x: Q.pim[0], z: Q.pim[1], dir: 1, anim: 'mira' };
  return { x: Q.pim[0], z: Q.pim[1], dir: 1, anim: t >= S.migente && t < S.poresoE ? 'sonrie' : 'reposo' }; }
/* dónde se pone Pim para abrazar la pierna de SKI (su anclaje de abraza, (19, 32), en la espinilla) */
function pagPimPiernaSK(R) { const Q = PAG_T_SK; let xl = Q.ski[0] - 6; if (R && R.sk7 && R.sk7.rodilla && R.sk7.tobillo) xl = (R.sk7.rodilla[0] + R.sk7.tobillo[0]) / 2;
  return [xl - 19, Q.ski[1] + 8]; }
/* el ogro: llega con todos, se pone detrás de SKI para levantarlo y luego se aparta */
function pagTpdOgroSK(t) { const S = SKTPD, Q = PAG_T_SK, [l0, l1, l2, l3] = Q.levanta;
  const ca = typeof sk7AnclaSK === 'function' ? (sk7AnclaSK('reposo', 0, 'cintura') || [0, 60]) : [0, 60], xo = Q.ski[0] + ca[0] - 34, zo = Q.ski[1] - 3;
  if (t < S.encima) return null;
  if (t < l0) return { x: xo, z: zo, dir: 1, anim: 'reposo' };
  if (t < l1) return { x: xo, z: zo, dir: 1, anim: 'levanta', t0: l0 };
  if (t < l2) return { x: xo, z: zo, dir: 1, anim: 'alzado', t0: l1 };
  if (t < l3) return { x: xo, z: zo, dir: 1, anim: 'levanta', i: 2 - Math.min(2, Math.floor((t - l2) / .18)) };
  if (t < S.huelen) return { x: xo, z: zo, dir: 1, anim: 'hurra', t0: l3 };
  return { x: Q.ogro2[0], z: Q.ogro2[1], dir: 1, anim: 'reposo' }; }
/* los trasgos: [{ id, x, z, dir, anim, t0, sem }] (mapa). Salen de la boca del campamento corriendo hacia SKI */
function pagTpdTrasgosSK(t) { const S = SKTPD, Q = PAG_T_SK, L = [], ids = ['trasgo1', 'trasgo2', 'trasgo3'];
  if (t < S.esski - .4) return L;
  const despues = t >= S.huelen;
  Q.corro.forEach((c, j) => { const id = j < 3 ? ids[j] : 'trasgo', sem = j, dest = despues ? Q.despues[j] : c;
    if (t < S.encima) { /* salen del campamento (en el mapa: x 300…900, z −600) hacia SKI */
      const ts = j < 3 ? Q.salen[j] : S.esski + .2 + hsh(j, 4) * 2.2; if (t < ts) return; const A = [380 + hsh(j, 5) * 520, -640 + hsh(j, 6) * 60], u = (t - ts) * 170, d = Math.hypot(c[0] - A[0], c[1] - A[1]), f = Math.min(1, u / d);
      L.push({ id, x: lerp(A[0], c[0], f), z: lerp(A[1], c[1], f), dir: -1, anim: 'correr', t0: ts, sem }); return; }
    const e = t - S.encima, an = despues ? (j % 3 === 0 ? 'hurra' : 'reposo') : e < 2.4 + hsh(j, 7) ? 'celebra' : j % 2 ? 'hurra' : 'reposo';
    L.push({ id, x: dest[0], z: dest[1], dir: dest[0] < Q.ski[0] ? 1 : -1, anim: an, t0: S.encima + hsh(j, 8) * .3, sem }); });
  return L; }
/* toda la Compañía de una vez: ver = { ski, brann, pim, ogro, trasgos, pliego, brusca } (true / false) */
function pagTpdElencoSK(put_, t, D, v, ver = {}, o = {}) { const S = SKTPD, Q = PAG_T_SK, sv = k => ver[k] !== false;
  const s = pagTpdSkiSK(t), og = pagTpdOgroSK(t); let RO = null;
  if (og && sv('ogro')) RO = pagCiaSK(put_, t, 'ogro', og, v);
  /* SKI colgado de las manos del ogro (R.an.alzado, ya en las coordenadas de la vista): su cintura (SITIO.levantado) en ese punto */
  if (s.lev && RO && RO.an && RO.an.alzado && typeof sk7PonSK === 'function') { const an = RO.an.alzado, dS = v === 'pared' ? -1 : 1, P = sk7PonSK('levantado', 0, 'cintura', [an[0], an[1]], dS);
    s.x = v === 'pared' ? -P.x : P.x; s.y = Math.max(0, P.y); }
  let RS = null; if (sv('ski')) RS = pagSkiSK(put_, t, s, D, v, { sinGrimr: o.sinGrimr, ...(o.ski || {}) });
  if (sv('brann')) pagCiaSK(put_, t, 'brann', pagTpdBrannSK(t), v, o.brann || {});
  const pim = pagTpdPimSK(t, RS && v === 'pared' ? { sk7: { rodilla: RS.sk7.rodilla && [-RS.sk7.rodilla[0]], tobillo: RS.sk7.tobillo && [-RS.sk7.tobillo[0]] } } : RS);
  if (pim && sv('pim')) pagCiaSK(put_, t, 'pim', pim, v, { zs: (v === 'pared' ? -pim.z : pim.z) - 2 });
  if (sv('trasgos')) for (const q of pagTpdTrasgosSK(t)) pagCiaSK(put_, t, q.id, q, v, { habla: q.id !== 'trasgo' ? undefined : false });
  if (sv('pliego')) pagMonSK(put_, t, 'pliego', pagTpdPliegoSK(t), D, v);
  if (sv('brusca')) pagMonSK(put_, t, 'brusca', pagTpdBruscaSK(t), D, v);
  return RS; }
/* los ojos en la boca del campamento (en la vista 'pared'): unos pocos en SKTPD.ojos, todos en SKTPD.muchos; se apagan cuando salen */
function pagOjosSK(put_, t) { const S = SKTPD; if (typeof ciaOjosSK !== 'function' || t < S.ojos || t > S.encima) return;
  const u = t < S.muchos ? .12 * pagTSK(t, S.ojos, S.ojos + .5) : .12 + .88 * pagTSK(t, S.muchos, S.muchos + .7), a = 1 - pagTSK(t, S.ronda, S.encima);
  ciaOjosSK(put_, t, -600, 760, { n: 26, u, ancho: 720, alto: 90, y0: 34, fondo: 120, sem: 3, mira: 1, a });
  ciaOjosSK(put_, t, -560, 690, { n: 6, u: pagTSK(t, S.ojos, S.ojos + .3), ancho: 260, alto: 40, y0: 44, fondo: 20, sem: 9, k: 1.2, mira: 1, a }); }
/* la fila de tarros contra la pared (en la vista 'pared'; los sitios de E5) */
function pagTarrosSK(put_, t, D, o = {}) { if (typeof ciaTarroSK !== 'function' || !D || !D.sitios || !D.sitios.tarros) return; const v = D.vista;
  D.sitios.tarros.forEach((p, i) => { const [x, z] = v === 'pared' ? p : [p[0], p[1]]; if (Math.abs(x - CAM.x) > 2600) return; ciaTarroSK(put_, t, x, z, { etiqueta: i === 2 && o.hvit ? 'hvitmark' : 'compania', ...o }); }); }
const PAG_TPD_CAM_SK = {
  /* vista 'abismo' (mapa) */
  silueta: FRA_ENC_SK.cornisa.silueta,
  des: [-205, 200, 3.0, -72, 30, -320, -96],                 /* SKI desenvaina; la silueta, al fondo a la derecha */
  gira: [0, 430, 2.3, -130, 30, -230, -20],                  /* contrapicado: Brann se gira contra el fuego */
  dos: [-180, 214, 1.55, -118, 50, -520, -110],              /* los dos: Brann viene andando hasta la punta de la espada */
  skiC: [-280, 200, 3.9, -98, 10, -170, -108],               /* SKI de cerca */
  brannM: [-150, 212, 1.9, -190, 10, -320, -130],            /* Brann con el cuaderno */
  dos2: [-222, 208, 2.5, -112, 40, -330, -112],              /* la bolsa, de mano a mano */
  bolsa: [-262, 200, 4.8, -92, -10, -120, -96],              /* la pesa: la bolsa y la espada en alto */
  brannC: [-150, 212, 2.3, -228, -30, -260, -150],           /* Brann de cerca, desde abajo */
  mask: [-292, 200, 6.4, -118, 20, -90, -118],               /* la máscara (Grímr) */
  huelen: [-180, 200, 2.3, -130, 60, -330, -50],            /* los dos contables, desde abajo */
  pli: [-190, 190, 2.4, -60, 300, -300, -40],                  /* Pliego, a ras de suelo */
  /* vista 'pared' (coordenadas de la vista) */
  ojos: [-560, 600, 1.5, -40, 30, -260, -90],              /* detrás de ellos, la boca del campamento */
  salen: [-400, 520, 2.3, -50, 30, -40, -80],              /* salen los tres a la luz */
  encima: [340, -190, 1.8, -95, 20, -600, -130],           /* se le echan encima */
  ogro: [330, -195, 1.75, -165, 20, -560, -110],              /* el ogro lo levanta */
  abrazo: [330, -206, 4.0, -42, 70, -470, -40],              /* Pim se abraza a la pierna */
  pimDos: [318, -204, 2.5, -78, 60, -560, -64],              /* SKI y Pim */
  pimC: [326, -206, 3.2, -60, 150, -480, -30],               /* Pim agarrado a la pierna, desde abajo (SKI entero) */
  gente: [420, -200, 1.9, -100, 50, -700, -120],             /* «Son mi gente»: SKI con los suyos detrás */
  skiP: [290, -200, 4.0, -100, 20, -440, -110],              /* SKI de cerca, de cara al fuego */
  tarros: (t, P) => [lerp(-1280, -1620, sm(P.u)), 580, 1.0, -88, 90, -310, -110],
  callado: [282, -200, 3.6, -100, 30, -520, -110],
};
/* los planos de SKTPD: [t0, nombre, empuje] (el empuje solo en la vista 'pared') */
let PAG_TPD_K_SK = null;
function pagTpdPlanosSK() { const S = SKTPD; return PAG_TPD_K_SK || (PAG_TPD_K_SK = [[S.A, 'silueta'], [S.desenvaina - .05, 'des'], [S.gira, 'gira'], [S.discurso - .1, 'dos'],
  [S.discurso + 3.8, 'skiC'], [S.cuaderno - .05, 'brannM'], [S.saca - .3, 'dos2'], [S.pesa - .05, 'dBolsa'], [S.pesa + 1.35, 'bolsa'], [S.estropeado - .1, 'skiC'], [S.largo - .1, 'dBrann'],
  [S.partes - .1, 'skiC'], [S.disculpa - .1, 'dDisculpa'], [S.partida - .1, 'brannC'], [S.partida + 1.5, 'dPartida'], [S.ojos, 'ojos'], [S.esski - .4, 'salen'], [S.encima, 'encima', 1.03], [S.ogro - .25, 'ogro'], [S.abrazo + .1, 'abrazo', 1.03],
  [S.pim - .1, 'pimDos', 1.02], [S.volvi - .1, 'dVolvi', 1.04], [S.setas - .1, 'dSetas', 1.03], [S.bebido - .1, 'dBebido'], [S.bebido + 1.1, 'pimC'], [S.huelen, 'huelen'], [S.doble - .1, 'pli'],
  [S.triple - .1, 'huelen'], [S.maestro - .1, 'pli'], [S.peligro - .1, 'mask'], [S.migente - .1, 'gente', 1.03], [S.poreso - .1, 'skiP', 1.04], [S.tarros, 'tarros'],
  [S.babosa - .1, 'skiC'], [S.transporte - .1, 'dBrann'], [S.transporte + 2.3, 'brannC'], [S.vuelta - .1, 'mask'], [S.hvitmark - .1, 'dBrann', 1.1], [S.callado - .1, 'callado', 1.12]]); }
/* los primeros planos de las dos escenas (57_detalle2.js) */
function pagDetSK(n, t, P) { const S = SKTPD, E = SKENC, z = lerp(1, P.k, sm(P.u)), hb = pagLineaSK('brann', t, 0) ? 1 : 0, hp = pagLineaSK('pim', t, 0) ? 1 : 0, B = o => ['brannCara', { fondo: 'puerta', puesto: true, habla: hb, zoom: z, ...o }], K = (ojos, o) => ['skiCara', { fondo: 'puerta', ojos, zoom: z, ...o }];
  switch (n) {
    case 'dBolsa': { const u = (t - S.pesa) / .62, q = u - Math.floor(u); return ['bolsa', { bote: u < 0 ? 0 : Math.sin(Math.PI * Math.min(1, q / .8)), aplasta: u > .8 && (q > .8 || q < .1) ? .8 : 0, zoom: 1.04 }]; }
    case 'dDisculpa': return K('triste', { mira: [t < S.disculpa + .4 ? 0 : 3, 0], zoom: 1.05 });
    case 'dPartida': return B({ ojos: t < S.partidaE - .1 ? 'abajo' : 'mira', baja: .5 });
    case 'dVolvi': return ['pimPierna', { habla: hp, ojos: t > S.volvi + 1.1 ? 'platos' : undefined, mira: [2, -3], zoom: z }];
    case 'dSetas': return K('sarcasmo', { mira: [t < S.setas + .8 ? 0 : -4, t < S.setas + .8 ? 0 : 1] });
    case 'dBebido': return ['pimPierna', { habla: hp, ojos: 'platos', mira: [2, -3], zoom: 1.08 }];
    case 'dMira': return K('neutro', { mira: [t < E.fragua + 2.0 ? 4 : t < E.fragua + 2.5 ? 0 : -4, 1] });
    case 'dMalas': return B({ ojos: 'mira', baja: .3 });
    case 'dLoma': return K(t < E.loma + 3.9 ? 'neutro' : 'alarma', { mira: [t < E.loma + 3.2 ? 3 : t < E.loma + 3.9 ? 0 : 3, 0], zoom: lerp(1, 1.14, sm(P.u)) });
    case 'dErayo': return K('triste', { zoom: 1.16 });
    case 'dLibre': return B({ ojos: t < E.libre + .7 ? 'abajo' : 'mira', baja: 1 - pagTSK(t, E.libre + .5, E.libre + .9) });
    case 'dAviso': return K(t < E.metodo + 4.6 ? 'neutro' : 'sarcasmo', { mira: [3, 0] });
    /* Brann de frente: cada vez desde un sitio (de cerca en «¿Era largo?», a un lado con sus noticias, y cada vez más cerca en «A Hvítmark») */
    default: return t < S.transporte - .2 ? B({ ojos: 'mira', zoom: 1.12 }) : t < S.vuelta ? B({ x: 98, mira: [-2, 0] }) : t < E.A ? B({ zoom: lerp(1.06, 1.24, sm(P.u)), sy: 3 }) : B({ x: 64, mira: [2, 0] }); } }
function pagDetPintaSK(n, t, P) { const [k, q] = pagDetSK(n, t, P); dt7SK(k, t, q); POS.ski = POS.brann = POS.pim = POS.grimr = H * .3; }
const PAG_PARED_SK = ['ojos', 'salen', 'encima', 'ogro', 'abrazo', 'pimDos', 'pimC', 'gente', 'skiP', 'tarros', 'callado'];
function scenePagasSK(t) { t = Math.max(t, SKTPD.A); T_TP = t; SHX = 0; SHY = 0; const S = SKTPD, Q = PAG_T_SK, P = pagPlanoSK(t, pagTpdPlanosSK()), n = P.n, v = PAG_PARED_SK.includes(n) ? 'pared' : 'abismo';
  const [i0, i1] = Q.inserto, [e0, e1] = Q.etiqueta;
  if (t >= e0 + .3 && t < e1 - .2 && typeof ciaInsertoSK === 'function') { pagInsertoSK(t, 'etiqueta', e0, e1, { y: .5, esc: .95 }); return; }
  if (/^d[A-Z]/.test(n)) { pagDetPintaSK(n, t, P); return; }
  camSet(pagCamSK(t, P, PAG_TPD_CAM_SK));
  const ver = { silueta: { pim: false }, des: { pliego: false, brusca: false }, gira: { ski: false, pliego: false, brusca: false }, skiC: { brann: false, pliego: false, brusca: false },
    brannM: { pliego: false, brusca: false }, dos2: { brusca: false, pliego: false }, bolsa: { brann: false, pliego: false, brusca: false }, brannC: { ski: false, pliego: false, brusca: false, pim: false, trasgos: false, ogro: false },
    mask: { brann: false, pliego: false, brusca: false, pim: false }, pli: { ski: false, brusca: false, pim: false, ogro: false }, huelen: { brusca: false, ogro: false },
    abrazo: { brann: false, ogro: false, trasgos: false }, pimC: { brann: false, ogro: false, trasgos: false }, skiP: { brann: false, ogro: false, trasgos: false }, tarros: { ski: false, brann: false, pim: false, ogro: false, trasgos: false, pliego: false, brusca: false },
    callado: { brann: false } }[n] || {};
  fraCornisaSK(put, t, { vista: v, alba: 0, lava: lavaSK(t),
    items: (put_, tt, D) => {
      if (v === 'pared') { pagOjosSK(put_, t); pagTarrosSK(put_, t, D); }
      pagTpdElencoSK(put_, t, D, v, ver, { sinGrimr: !['skiC', 'mask', 'skiP', 'callado'].includes(n) });
    } });
  if (t >= i0 && t < i1) { pagInsertoSK(t, 'pagina', i0, i1, { y: .6, esc: .78 }); POS.brann = H * .8; }
  if (n === 'tarros') POS.ski = POS.grimr = H * .7;
  if (n === 'brannC') POS.ski = POS.grimr = H * .25;
  if (n === 'pli' || n === 'huelen') POS.ski = POS.grimr = H * .25;
  POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   2 · EL ENCARGO (SKENC) · en el borde de la cornisa (mapa)
   Brann al borde, en (80, 415), de espaldas a la Fragua y mirando a la Compañía, que está a su izquierda: SKI en (−240, 330), Pim detrás y a su izquierda
   (−338, 352), Pliego entre los dos (−150, 304; mira a SKI desde SKENC.lengua), Brusca (−420, 262), el ogro (−600, 214) y los trasgos (x −960…−330).
   En la vista 'pared' (Brann de espaldas en primer término, la Compañía de cara al fuego) y con los tarros a la espalda de todos.
   ===================================================================== */
const PAG_E_SK = { brann: [80, 415], ski: [-240, 330], pim: [-338, 352], pliego: [-150, 304], brusca: [-420, 262], ogro: [-600, 214],
  trasgos: [[-380, 230], [-470, 352], [-520, 150], [-690, 330], [-760, 180], [-850, 280], [-940, 140], [-360, 420], [-640, 420], [-820, 400], [-980, 360], [-700, 90]],
  get senala() { return SKENC.custodiar + 5.3; }, get firma() { return [SKENC.firma + .1, SKENC.copias + .2]; }, get copias() { return [SKENC.copias, SKENC.END + .05]; } };
function pagEncSkiSK(t) { const E = SKENC, [x, z] = PAG_E_SK.ski, s = { x, z, dir: 1, anim: 'reposo' }, [f0, f1] = PAG_E_SK.firma;
  if (t >= E.pim && t < E.contrato) return { ...s, dir: -1 };
  if (t >= f0 && t < f1) return { ...s, anim: 'firmaRecibo', t0: f0 };
  return s; }
function pagEncBrannSK(t) { const E = SKENC, [x, z] = PAG_E_SK.brann, s = { x, z, dir: -1, anim: 'reposo' };
  if (t >= E.buenas && t < E.buenasE) return { ...s, anim: 'buenas', t0: E.buenas };
  if (t >= E.metodo - .3 && t < E.metodoE) return { ...s, anim: 'lee', t0: E.metodo - .3 };
  if (t >= E.malas && t < E.malasE) return { ...s, anim: 'malas', t0: E.malas };
  if (t >= E.cierra && t < E.cierra + 1.52) return { ...s, anim: 'cierra', t0: E.cierra };
  if (t >= PAG_E_SK.senala && t < PAG_E_SK.senala + 2.2) return { ...s, dir: 1, anim: 'senala', t0: PAG_E_SK.senala };
  if (t >= E.copias) return { ...s, anim: 'firma', t0: E.copias };
  return s; }
function pagEncPliegoSK(t) { const E = SKENC, [x, z] = PAG_E_SK.pliego, s = { x, z, dir: 1, anim: 'reposo' };
  if (t >= E.lengua && t < E.copias) return { ...s, dir: -1, anim: 'leeContrato', t0: E.lengua };
  if (pagHablaSK('pliego', t)) return { ...s, anim: 'hablar' };
  return s; }
function pagEncPimSK(t) { const E = SKENC, [x, z] = PAG_E_SK.pim; return { x, z, dir: 1, anim: t >= E.pim - .1 && t < E.contrato + 2 ? 'sonrie' : 'reposo', t0: E.pim - .1 }; }
function pagEncElencoSK(put_, t, D, v, ver = {}, o = {}) { const E = SKENC, Q = PAG_E_SK, sv = k => ver[k] !== false;
  let RS = null; if (sv('ski')) RS = pagSkiSK(put_, t, pagEncSkiSK(t), D, v, { sinGrimr: o.sinGrimr });
  if (sv('brann')) pagCiaSK(put_, t, 'brann', pagEncBrannSK(t), v);
  if (sv('pim')) pagCiaSK(put_, t, 'pim', pagEncPimSK(t), v);
  if (sv('ogro')) pagCiaSK(put_, t, 'ogro', { x: Q.ogro[0], z: Q.ogro[1], dir: 1, anim: 'reposo' }, v);
  if (sv('trasgos')) Q.trasgos.forEach((c, j) => pagCiaSK(put_, t, j < 3 ? 'trasgo' + (j + 1) : 'trasgo', { x: c[0], z: c[1], dir: 1, anim: t >= E.buenas && t < E.buenas + 1.6 && j % 2 ? 'hurra' : 'reposo', t0: E.buenas + hsh(j, 3) * .4, sem: j }, v, { habla: false }));
  if (sv('pliego')) pagMonSK(put_, t, 'pliego', pagEncPliegoSK(t), D, v);
  if (sv('brusca')) pagMonSK(put_, t, 'brusca', { x: Q.brusca[0], z: Q.brusca[1], dir: 1, anim: 'masticar' }, D, v);
  return RS; }
const PAG_ENC_CAM_SK = {
  borde: [-110, 370, 1.05, -60, 150, -700, -700],             /* desde detrás y en alto: la Compañía al borde, la Fragua delante (fijo) */
  general: FRA_ENC_SK.honda.general, compuerta: FRA_ENC_SK.honda.compuerta, pasarela: FRA_ENC_SK.honda.pasarela, ciudad: FRA_ENC_SK.honda.ciudad,
  brannG: [-150, 340, 1.5, -120, 30, -440, -140],          /* Brann al borde y la Compañía: la Fragua detrás de él */
  brannE: [70, 415, 2.3, -190, -10, -100, -110],              /* Brann de cerca, desde abajo, con el abismo detrás */
  skiE: [-226, 330, 3.9, -98, 10, -110, -108],
  dosE: [-90, 372, 2.0, -140, 10, -320, -120],               /* SKI y Brann */
  pliE: [-156, 304, 6.0, -40, 150, -20, -40],
  pimE: [-336, 352, 5.0, -50, 40, 50, -50],
  firmaE: [-196, 318, 3.0, -72, 50, -190, -84],
  maskE: [-232, 330, 6.4, -118, 20, 30, -118],
  /* vista 'pared' */
  gente: [220, -320, 1.5, -125, 20, -780, -150], senala: [-60, -400, 1.5, -130, 20, -800, -150],            /* «Custodiar la rueda…»: Brann en primer término, la Compañía de cara */
  tarros: [-1520, 580, 1.15, -88, 70, -260, -110],           /* lo que mira SKI */
};
let PAG_ENC_K_SK = null;
function pagEncPlanosSK() { const E = SKENC; return PAG_ENC_K_SK || (PAG_ENC_K_SK = [[E.A, 'borde'], [E.fragua, 'general'], [E.fragua + 1.6, 'dMira'], [E.compuerta, 'compuerta'], [E.rueda, 'pasarela'], [E.buenas - .25, 'brannG'], [E.buenas + 2.6, 'dBrann'],
  [E.metodo - .1, 'brannE'], [E.metodo + 3.2, 'dAviso', 1.06], [E.nosevan - .1, 'skiE'], [E.malas - .1, 'brannE'], [E.esouna - .1, 'skiE'], [E.contabilidad - .05, 'dMalas'], [E.cierra - .1, 'brannE'], [E.cierra + 1.3, 'dosE'], [E.loma + 2.4, 'dLoma'],
  [E.erayo - .1, 'dErayo'], [E.libre - .1, 'dLibre'], [E.custodiar - .1, 'gente', 1.04], [PAG_E_SK.senala - .1, 'senala', 1.04], [E.lengua, 'pliE'], [E.mira, 'tarros', 1.04], [E.pim, 'pimE'], [E.contrato - .1, 'firmaE'],
  [E.martillos, 'ciudad'], [E.cumplo - .1, 'maskE'], [E.firma, 'firmaE']]); }
const PAG_ENC_PARED_SK = ['gente', 'senala', 'tarros'], PAG_ENC_HONDA_SK = ['general', 'compuerta', 'pasarela', 'ciudad'];
function sceneEncargoSK(t) { T_TP = t; SHX = 0; SHY = 0; const E = SKENC, Q = PAG_E_SK, P = pagPlanoSK(t, pagEncPlanosSK()), n = P.n, v = PAG_ENC_PARED_SK.includes(n) ? 'pared' : 'abismo', [c0, c1] = Q.copias;
  if (t >= c0 + .3 && typeof ciaInsertoSK === 'function') { const u = t - c0, cual = u < 1.0 ? 1 : u < 1.8 ? 2 : 3; pagInsertoSK(t, 'copias', c0, c1, { cual, y: .52, esc: .82, rot: -.02 }); return; }
  if (/^d[A-Z]/.test(n)) { pagDetPintaSK(n, t, P); return; }
  camSet(pagCamSK(t, P, PAG_ENC_CAM_SK));
  if (PAG_ENC_HONDA_SK.includes(n)) { fraHondaSK(put, t, { alba: 0, lava: lavaSK(t), items: () => { } }); return; }
  const ver = { borde: { trasgos: false, ogro: false, brusca: false }, dosE: { ogro: false }, brannE: { ski: false, pim: false, pliego: false, brusca: false, trasgos: false, ogro: false }, skiE: { brann: false, trasgos: false, ogro: false, brusca: false },
    maskE: { brann: false, trasgos: false, ogro: false, brusca: false, pim: false, pliego: false }, pliE: { brann: false, trasgos: false, ogro: false, brusca: false, pim: false },
    pimE: { brann: false, trasgos: false, ogro: false, pliego: false, brusca: false }, firmaE: { brann: false, trasgos: false, ogro: false, brusca: false },
    tarros: { ski: false, brann: false, pim: false, ogro: false, trasgos: false, pliego: false, brusca: false } }[n] || {};
  fraCornisaSK(put, t, { vista: v, alba: 0, lava: lavaSK(t),
    items: (put_, tt, D) => { if (v === 'pared') pagTarrosSK(put_, t, D); pagEncElencoSK(put_, t, D, v, ver, { sinGrimr: !['skiE', 'maskE', 'firmaE'].includes(n) }); } });
  if (n === 'tarros') POS.ski = POS.grimr = H * .7;
  if (n === 'brannE') POS.ski = POS.grimr = H * .25;
  POS.grimr = POS.grimr ?? POS.ski; }

/* =====================================================================
   LOS INSTANTES PARA LA MÚSICA Y EL SONIDO: { SKTPD: {…}, SKENC: {…} }, en segundos de película; solo lo que la imagen fija de verdad.
   SKTPD  desenvaina (Ganga sale de la vaina; desenvaina 10 × .09) · gira (Brann empieza a girarse) · anda [desde, hasta] (sus pasos, 70 cm/s, cascos
          en la piedra) · cuaderno (se abre: abre +0,28) · paginas (una hoja cada vuelta de paginas) · linea · inserto [entra, sale] (la página)
          · saca (aparece la bolsa) · bolsa (las monedas en la mano de SKI: da +0,6) · pesa (la bolsa cae en la mano, dos veces: dBolsa) · ojos / muchos · salen
          (los tres trasgos a la luz) · encima · ogro [lo levanta, arriba, lo baja, en el suelo] · abrazo (Pim se agarra) · huele (los dos contables)
          · copias (Brann enseña las tres: copias 3 × 1 s) · tarros [empieza, acaba] (el travelling) · etiqueta [entra, sale] (el inserto) · callado
   SKENC  fragua · compuerta · rueda (los cortes a la Fragua desde arriba) · cierra (el golpe del cuaderno: cierra +1,14) · senala (Brann señala los
          tarros) · lengua · martillos (el plano de la ciudad de yunques) · firma [empieza, acaba] (SKI firma en el papel de Pliego) · copias
          (las tres firmas de Brann: cada copia pasa delante)
   ===================================================================== */
function pagTiemposSK() { const S = SKTPD, E = SKENC, Q = PAG_T_SK, R = PAG_E_SK, r = v => +(+v).toFixed(2), [l0, l1, l2, l3] = Q.levanta, [p0] = Q.pags, [c0] = R.copias;
  return {
    SKTPD: { desenvaina: r(Q.desenvaina + .3), gira: r(Q.gira), anda: Q.anda.map(r), cuaderno: r(Q.abre + .28), paginas: [r(p0 + .26), r(p0 + .78)], linea: r(S.linea + .3), inserto: Q.inserto.map(r),
      saca: r(Q.saca + .3), bolsa: r(Q.recibe), pesa: [r(Q.pesa[0] + .5), r(Q.pesa[0] + 1.12)], ojos: r(S.ojos), muchos: r(S.muchos), salen: Q.salen.map(r), encima: r(S.encima + .1),
      ogro: [r(l0), r(l1), r(l2), r(l3)], abrazo: r(Q.abraza[0]), huele: r(Q.huele[0]), copias: [r(S.triple + .1), r(S.triple + 1.1), r(S.triple + 2.1)],
      tarros: [r(S.tarros), r(S.etiqueta)], etiqueta: r(S.etiqueta + .15), callado: r(S.callado) },
    SKENC: { fragua: r(E.fragua), compuerta: r(E.compuerta), rueda: r(E.rueda), cierra: r(E.cierra + 1.14), senala: r(R.senala), lengua: r(E.lengua), martillos: r(E.martillos),
      firma: R.firma.map(r), copias: [r(c0 + .3), r(c0 + 1.0), r(c0 + 1.8)] } };
}
