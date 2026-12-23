/* =====================================================================
   SKI · CAPÍTULO 11 «ETIQUETA» · 10 LO QUE SE NOTABA (SKNTB) y 12 LA REVERENCIA, con la tarjeta final (SKFIN) · director de escenas D36 · prefijo ntb / NTB_
   10 · LO QUE SE NOTABA · la idea: EL SALÓN VUELVE VELA A VELA, Y CON CADA VELA ALGUIEN DICE ALGO QUE YA SABÍA TODO EL MUNDO.
        Se empieza a oscuras, con un golpe blando. Un guante que no sabe qué hacer y acaba en abrazo. Un botón. Un abanico que baja. Un «Sí.» de todo el salón a la vez. Y la Condesa, la última y la que menos habla.
   12 · LA REVERENCIA · la idea: ALGUIEN ESTÁ ENSAYANDO. El almacén, quieto: el frasco nuevo, la etiqueta que se escribe sola, la otra pierna, un talón muy bajito. No se le ve la cara. Después, la losa y Grímr a oscuras.
   Cómo está hecho: cada escena es una lista de planos (ntbPlanosSK, ntbFinPlanosSK: [desde, nombre, encuadre, opciones]); la cámara está quieta salvo en `trastos` (es lo que mira SKI). Los «Pp» y los «Pinta» son planos a pantalla completa de K19, K20 y K21.
   Los sitios de la gente: NTB_LEJOS_SK (recién caído: nadie se acerca) y NTB_CERCA_SK (desde que lo levantan: el corro). Los instantes finos, para la música: ntbTiemposSK(), al final.
   Lo de otros: E14 salMontonSK, salRetratosSK · L2 la luz · K18 ski11SK, pliego11SK, brusca11SK, pelusa11SK · K19 las damas · K20 los nobles · K21 los insertos, el almacén y la etiqueta de la losa.
   ===================================================================== */
const ntbU = (t, a, b) => clamp((t - a) / Math.max(1e-3, b - a)), ntbS = (t, a, b) => { const u = ntbU(t, a, b); return u * u * (3 - 2 * u); }, ntbMz = (a, b, u) => a + (b - a) * u;
function ntbPlanoSK(t, L, fin) { let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++; const [a, n, q, o] = L[i], b = i < L.length - 1 ? L[i + 1][0] : fin; return { n, a, b, q, i, u: ntbU(t, a, b), e: t - a, ...(o || {}) }; }
const ntbHablaSK = (who, t) => { for (const d of DLG) if (d.who === who && t >= d.t && t < d.t + (d.tw ?? Math.max(.3, (d.end ?? d.t + 1) - d.t - .4))) return true; return false; };
function ntbGrimrSK(t) { let h = 0; for (const d of DLG) if (d.who === 'grimr') { const z = d.end ?? d.t + 1; if (t >= d.t - .1 && t < z + .35) h = Math.max(h, ntbU(t, d.t - .1, d.t + .1) * (1 - ntbU(t, z, z + .35))); } return h; }
/* el lado de los bocadillos: abajo, salvo que el plano diga otra cosa (los muñecos anotan POS solos: se corrige al acabar el plano) */
const NTB_QUIEN_SK = ['ski', 'grimr', 'pliego', 'condesa', 'gasa', 'baron', 'popelin', 'popelin2', 'salon', 'dobladillo', 'guarda'], ntbLadoSK = P => { for (const w of NTB_QUIEN_SK) POS[w] = P.lado === 'arriba' ? H : 0; };

/* ---------- LOS SITIOS (cm del salón: ver SAL_P_SK) ---------- */
const NTB_SK = { ski: [-330, 1886, 56], pie: [-276, 1770], condesa: [-172, 1772], dobladillo: [-575, 1996], gasa: 'gasa' };
/* recién caído: [x, z, dir]. Por detrás del montón asoman las cabezas; el hueco del centro queda claro, para SKI */
const NTB_LEJOS_SK = [[-700, 2050, 1], [-770, 1950, 1], [-850, 1870, 1], [-880, 2010, 1], [-960, 1930, 1], [-150, 2070, -1], [-70, 2130, -1], [10, 2030, -1], [-20, 2210, -1], [-820, 2150, 1], [-650, 2180, 1], [-990, 2080, 1],
  [800, 2010, -1], [880, 1930, -1], [860, 2110, -1], [960, 2030, -1], [1010, 1910, -1], [790, 2200, -1], [930, 2200, -1], [1060, 2090, -1]];
/* el corro, desde que lo levantan: se han ido acercando */
const NTB_CERCA_SK = [[-560, 1690, 1], [-640, 1790, 1], [-730, 1700, 1], [-760, 1850, 1], [-850, 1760, 1], [-920, 1880, 1], [-820, 1950, 1], [-990, 1780, 1], [-650, 2060, 1], [-540, 2110, 1], [-430, 2080, 1], [-200, 2090, -1], [-90, 2110, -1], [-300, 2140, -1],
  [70, 1690, -1], [150, 1790, -1], [240, 1700, -1], [270, 1850, -1], [360, 1760, -1], [430, 1880, -1], [330, 1950, -1], [500, 1780, -1], [30, 1970, -1], [140, 1950, -1], [560, 1910, -1], [-1060, 1920, 1]];
let NTB_L_SK = null, NTB_C_SK = null;
const ntbLejosSK = () => NTB_L_SK || (NTB_L_SK = nobReparteSK(NTB_LEJOS_SK, { desde: 3 })), ntbCercaSK = () => NTB_C_SK || (NTB_C_SK = nobReparteSK(NTB_CERCA_SK, { desde: 6 }));
const ntbActorSK = t => (x, z) => luzActorSK(x, z, t);
function ntbCorroSK(put_, t, lista, o = {}) { return nobGenteSK(put_, t, lista, { actor: ntbActorSK(t), hacia: [NTB_SK.pie[0], NTB_SK.pie[1]], ...o }); }
/* SKI, con los ojos de Grímr encendidos cuando habla */
function ntbSkiSK(put_, t, x, z, o = {}) { const R = ski11SK(put_, t, x, z, { ...skiEstadoSK(t), ...luzSkiSK(x, z, t, { alto: (o.y || 0) + 70 }), ...o }), g = ntbGrimrSK(t); if (R && R.cara) { luzCaraSK(R, t, { k: .4 }); if (g > .01) { const s = PS(z), pul = g * (.75 + .25 * Math.sin(t * 17)), p = PJ(R.cara[0], -R.cara[1], z); put_(z - 1, () => { LGF(p[0], p[1], Math.max(12, Math.min(220, 34 * s)), '255,170,70', .4 * pul); LGF(p[0], p[1], Math.max(5, Math.min(80, 11 * s)), '255,236,170', .36 * pul); }); } } return R; }

/* ---------- LOS PLANOS ---------- [x, z, ps, y que se mira, a qué altura cae, z de la cámara, alto de la cámara] */
let NTB_P_SK = null;
function ntbPlanosSK() { if (NTB_P_SK) return NTB_P_SK; const N = SKNTB; return NTB_P_SK = [
  [N.A, 'cae', [-330, 1886, 1.75, -118, 40, 300, -190]],
  [N.monton + 2.55, 'general', 'monton.general'],
  [N.pierna - .2, 'piernas', [-224, 1886, 6.4, -92, -60, 700, -150]],
  [N.pierna + 3.3, 'miran', [-330, 1886, 1.45, -140, -30, 300, -190]],
  [N.siento - .25, 'unojo', [-372, 1886, 3.3, -100, -60, 700, -170]],
  [N.escalon - .1, 'escalon', [415, 2062, 1.95, -112, 50, 400, -160]],
  [N.guante - .1, 'guante', [610, 2062, 2.7, -112, 0, 700, -150]],
  [N.guante + 4.0, 'abrazos', [390, 2062, 1.75, -100, 20, 500, -150]],
  [N.boton - .1, 'boton', null],
  [N.comocortinasE + .15, 'murmullo', [-760, 1780, 1.75, -118, 20, 300, -160]],
  [N.abanico + 1.15, 'popelin', null],
  [N.losabia - .15, 'losabia', [330, 1700, 3.4, -112, -50, 500, -130]],
  [N.levanta - .02, 'levanta', [-262, 1800, 2.35, -112, 20, 500, -150]],
  [N.notado - .15, 'notado', [-215, 1770, 3.0, -108, -30, 500, -130]],
  [N.desde - .15, 'desde', null],
  [N.todoelrato - .18, 'rato', [-215, 1770, 3.0, -108, -30, 500, -130]],
  [N.todos - .14, 'si', [-215, 1770, 1.5, -132, -20, 200, -190]],
  [N.trastos, 'trastos', null],
  [N.pornada - .15, 'pornada', [-215, 1770, 2.1, -118, -20, 400, -150]],
  [N.suelo - .1, 'suelo', [330, 1760, 1.85, -112, 0, 300, -160]],
  [N.exquisitos - .15, 'exquisitos', [-172, 1772, 3.3, -120, -40, 500, -130]],
  [N.exquisitos + 2.25, 'caballeros', null],
  [N.eligio - .15, 'eligio', [-215, 1770, 3.0, -108, -30, 500, -130]],
  [N.nopodia - .2, 'nopodia', null],
  [N.nopodiaE + .05, 'quita', [-190, 1770, 3.7, -112, 0, 500, -130]],
  [N.nacar + .8, 'nacar', null],
  [N.decia - .15, 'decia', [-610, 1700, 3.3, -78, -90, 500, -120]],
  [N.nadararo - .15, 'nadararo', [-150, 1770, 2.6, -114, -20, 500, -130]],
  [N.sello - .02, 'sello', null],
  [N.sello + 1.45, 'disimula', [-545, 1700, 4.2, -66, -20, 500, -110]],
  [N.columna + 1.0, 'pagina', null],
  [N.hilo - .1, 'vuela', null],
  [N.hilo + 1.45, 'cuelga', null],
  [N.hilo + 3.3, 'madre', [-160, 1770, 3.7, -132, 20, 500, -140]],
  [N.hilo + 4.25, 'dos', null]]; }

/* de cuando es el abrazo de cada una: la primera se atreve; las otras la ven */
const ntbAbrazoSK = () => ({ t0: SKNTB.guante + .75, abraza: 2.55 }), ntbAbrazaSK = () => { const A = ntbAbrazoSK(); return A.t0 + A.abraza; };
const NTB_CINCO_X_SK = [150, 270, 390, 510, 630];
/* las cinco en el escalón de la tarima, con sus señoras. n: el plano */
function ntbCincoSK(put_, t, D, n) { const X = NTB_CINCO_X_SK, z = 2058, y = 36, l = x => luzActorSK(x, z, t), A = ntbAbrazoSK(), ab = ntbAbrazaSK();
  const uno = (q, i, o) => damPoneSK(put_, t, q, X[i], z + (i % 2) * 3, { ...l(X[i]), y, da: (2 - i) * 12, sem: i * 3 + 1, anim: 'escalon', ...o });
  if (n === 'abrazos' || t > SKNTB.boton) { const e = t - ab; /* las otras dos señoras llegan en cuanto ven que se puede */
    nobGenteSK(put_, t, [{ q: 9, x: X[0] - 52, z: z + 5, dir: 1, anim: 'abraza', t0: ab + .75 }, { q: 14, x: X[3] - 50, z: z + 5, dir: 1, anim: 'abraza', t0: ab + 1.15 }], { actor: ntbActorSK(t) });
    uno(0, 0, { anim: e > .95 ? 'abrazo' : 'escalon', dir: -1, da: undefined }); uno(1, 1, { ojos: 'feliz' }); uno(2, 3, { anim: e > 1.35 ? 'abrazo' : 'escalon', dir: -1, da: undefined }); }
  else { uno(0, 0, { palida: t < SKNTB.guante }); uno(1, 1, { anim: 'llora', sentada: 'escalon' }); uno(2, 3, {}); }
  uno('gasa', 2, {});
  damAbrazoSK(put_, t, X[4], z, { ...l(X[4]), ...A, llega: 1.7, chica: 3, y, ySenora: 0 }); }

/* EL MONTÓN Y EL CORRO: todo lo que pasa en el sitio donde ha caído */
function ntbMontonSK(t, P) { const N = SKNTB, n = P.n, S = NTB_SK; camSet(salCamSK(P.q)); lightsBegin(); T0(); const cerca = t >= N.levanta - .3, D = salMontonSK(put, t, { motas: 40 });
  /* SKI */
  if (n !== 'madre' && n !== 'escalon' && n !== 'guante' && n !== 'abrazos' && n !== 'murmullo' && n !== 'losabia' && n !== 'suelo') ntbSkiAquiSK(put, t, n);
  /* la Condesa */
  if (cerca) ntbCondesaSK(put, t, n); else if (n === 'escalon') damCondesaSK(put, t, 80, 1990, D.opcSK(80, 1990, { anim: 'mira', dir: 1 }));
  /* quien enciende la primera vela */
  if (!cerca && (n === 'cae' || n === 'general' || n === 'miran' || n === 'piernas' || n === 'unojo')) { const [x, z] = S.dobladillo; nobPoneSK(put, t, 'dobladillo', x, z, D.opcSK(x, z, { dir: 1, anim: 'espera' })); }
  /* Brusca, que cerró los ojos cuando él subió, no los abre hasta que él abre uno; y la pelusa, en el trono, a lo suyo */
  if (!cerca && n !== 'piernas' && n !== 'escalon' && n !== 'guante' && n !== 'abrazos') brusca11SK(put, t, -545, 1800, D.opcSK(-545, 1800, { dir: 1, anim: t < N.unojo + 1 ? 'cierraOjos' : 'masticar' })); else if (n === 'si' || n === 'pornada') brusca11SK(put, t, -470, 1780, D.opcSK(-470, 1780, { dir: 1, anim: 'masticar' }));
  if (n === 'escalon' || n === 'guante' || n === 'abrazos' || n === 'losabia' || n === 'suelo') { uteCojinSK(put, 430, 140, 2262); pelusa11SK(put, t, 430, 2260, { y: 152, anim: 'trono', k: 1.3 }); }
  if (n === 'cae') ntbAbrigosSK(put, t);
  /* las cinco */
  if (n === 'escalon' || n === 'guante' || n === 'abrazos' || n === 'general') ntbCincoSK(put, t, D, n);
  /* la gente */
  let L = cerca || n === 'murmullo' ? ntbCercaSK() : ntbLejosSK(), o = {}; if (n === 'guante' || n === 'abrazos' || n === 'escalon') L = L.filter(g => g.x > 760 || g.x < 60);
  if (n === 'murmullo') { L = L.filter(g => g.x < -400); o.hacia = [400, 1700]; L = L.map((g, i) => ({ ...g, anim: i % 3 === 1 ? 'cuchichea' : 'charla' })); }
  else if (n === 'losabia') { L = L.filter(g => g.z > 1830 && g.x > -100).map(g => ({ ...g, anim: 'reposo' })); o.hacia = [330, 1700]; }
  else if (n === 'si') L = nobTodosSK(L, 'si', N.todos, { antes: 'reposo' });
  else if (n === 'suelo' || (t >= N.suelo && t < N.exquisitos + 1)) L = nobTodosSK(L, 'sueloMira', N.suelo + .55, { antes: 'reposo', tarde: 4, esc: .12 });
  else if (n === 'nadararo') L = L.map((g, i) => ({ ...g, anim: g.x > 0 && g.x < 200 && g.z > 1780 ? 'comeCortina' : 'reposo' }));
  else L = L.map(g => ({ ...g, anim: 'reposo' }));
  if (['madre', 'notado', 'rato', 'levanta', 'exquisitos', 'eligio', 'quita', 'nadararo', 'pornada'].includes(n)) L = L.filter(g => g.z > 1840); if (n === 'decia' || n === 'disimula') L = L.filter(g => g.z > 2040); if (n === 'guante') L = []; if (n === 'suelo') L = L.filter(g => g.z > 1700);
  ntbCorroSK(put, t, L, o);
  if (n === 'suelo') for (const [q, x, z, d] of [['baron', 215, 1640, 1], ['popelin', 380, 1650, -1], ['popelin2', 480, 1655, -1]]) nobPoneSK(put, t, q, x, z, D.opcSK(x, z, { dir: d, anim: 'sueloMira', t0: N.suelo + .55 + (q === 'baron' ? .5 : 0), antes: 'reposo' }));
  if (n === 'losabia') nobPopelinSK(put, t, 330, 1700, { ...luzActorSK(330, 1700, t), anim: 'seMiran', t0: N.losabia - .1, sep: 100 });
  if (n === 'decia' || n === 'disimula' || n === 'si') { const x = -560, z = 1700, a = n === 'disimula' ? { anim: 'abreDisimulado', t0: P.a + .02, dur: 1.1 } : ntbHablaSK('pliego', t) ? { anim: 'jarronHabla' } : { anim: 'jarronMira', t0: N.deciaE - .2 }; pliego11SK(put, t, x, z, D.opcSK(x, z, { jarron: 1, dir: 1, ...a })); }
  flush(); lightsComp(1); }

/* el golpe: tres abrigos saltan del montón y caen por detrás (cuando suena la tela) */
const NTB_SALTO_SK = [[-440, .5, 90, 2], [-250, .9, 170, 5], [-350, 1.4, 260, 8]];
function ntbAbrigosSK(put_, t) { const e = t - SKNTB.monton; if (e < 0) return; for (const [x, d, h, tipo] of NTB_SALTO_SK) { const u = e / d; if (u < 1.05) uteAbrigoSK(put_, t, x + (x + 340) * .5 * u, 40 + 4 * h * u * (1 - u) + 100, 1912, { tipo, rot: (x < -340 ? -1 : 1) * u * 1.6 }); } }
/* qué hace SKI: tumbado, un ojo, lo levantan, y de pie en el corro */
function ntbSkiAquiSK(put_, t, n) { const N = SKNTB, [x0, z0, y0] = NTB_SK.ski, [x1, z1] = NTB_SK.pie; let x = x0, z = z0, y = y0, q;
  if (t < N.monton) { y += 900 * Math.pow(ntbU(N.monton - t, 0, .3), 1); q = { anim: 'tumbado11', sombra: false }; }
  else if (t < N.unojo) { const e = t - N.monton; y += e < .5 ? 26 * Math.sin(PI * ntbU(e, 0, .5)) * (1 - e) : 0; q = { anim: 'tumbado11', sombra: false }; }
  else if (t < N.levanta + .9) q = { anim: 'unOjo', t0: N.unojo + .25, sombra: false };
  else if (t < N.notado - .15) { const u = ntbU(t, N.levanta + .9, N.levanta + 2.7), k = ntbS(u, .25, .9); x = ntbMz(x0, x1, k); z = ntbMz(z0, z1, k); y = ntbMz(y0, 0, ntbS(u, .3, .95)); q = { anim: 'seLevanta', u: Math.min(.999, u) }; }
  else { x = x1; z = z1; y = 0; q = { anim: ntbHablaSK('ski', t) ? 'hablar' : 'reposo' }; if (n === 'pornada') q.anim = ntbHablaSK('ski', t) ? 'hablar' : 'reposo'; if (n === 'quita') q = { anim: 'tiendeMano', u: Math.min(.999, ntbU(t, N.nacar - .1, N.nacar + .5)) }; if (n === 'nadararo') q = { anim: 'reposo' }; }
  return ntbSkiSK(put_, t, x, z, { y, dir: 1, ...q }); }
function ntbCondesaSK(put_, t, n) { const N = SKNTB, [x1, z1] = NTB_SK.condesa, v = damVelSK('anda', 'condesa'); let x = x1, q = { anim: ntbHablaSK('condesa', t) ? 'habla' : 'dePie', dir: -1 };
  const llega = N.levanta + .55; if (t < llega) { const d = (llega - t) * v; x = x1 + d; q = { anim: 'anda', dir: -1, paso: -d }; } else if (t < N.notado - .15) q = { anim: 'levanta', t0: llega, dir: -1 };
  else if (n === 'madre') q = { anim: 'mira', dir: 1, boton: false }; else if (n === 'quita') q = { anim: 'quitaBoton', t0: N.nopodiaE + .02, dir: -1 }; else if (t > N.nacar) q.boton = false;
  damCondesaSK(put_, t, x, z1, { ...luzActorSK(x, z1, t), ...q }); }

/* LO QUE MIRA SKI: la polvera, el biombo y la maceta con su premio, en la pared libre */
function ntbTrastosSK(t, P) { const N = SKNTB, u = ntbS(t, N.trastos + 1.35, N.trastos + 2.15), a = [-2430, 1150, 2.7, -100, 0, -300, -140], b = [-1950, 1150, 2.7, -100, 0, -300, -140]; camSet(salCamSK(a, b, u)); lightsBegin(); T0();
  salRetratosSK(put, t, { motas: 0 }); uteSiluetaParedSK(put, -2380, 36, 1396); utePolveraSK(put, t, -2520, 1180, {}); uteBiomboSK(put, t, -2070, 1150, { cual: 0 }); uteMacetaSK(put, t, -1850, 1150, { flor: 1, premio: 1 }); flush(); lightsComp(1); }
/* LOS VEINTIDÓS: la cola de los perfectos, que hoy se mira los zapatos */
function ntbCaballerosSK(t, P) { camSet(salCamSK([-560, 1000, 2.0, -112, -20, -500, -140])); lightsBegin(); T0(); salRetratosSK(put, t, {}); const L = nobColaSK({ x: 60, z: 1000, paso: 96, n: 14, dir: 1 }); nobGenteSK(put, t, nobTodosSK(L, 'sueloMira', P.a + 1.5, { antes: 'fila', esc: 1.1 }), { actor: ntbActorSK(t) }); flush(); lightsComp(1); }
/* EL CLAVO: Gasa sube volando (el clavo está a cuatro metros) y cuelga el hilo al lado de su madre */
const ntbRetH = 394;
function ntbClavoSK(t, P) { const N = SKNTB, n = P.n; camSet(salCamSK(n === 'vuela' ? [850, 1400, 3.1, -330, 0, -500, -280] : [600, 1400, 1.5, -250, 0, -600, -250])); lightsBegin(); T0(); salRetratosSK(put, t, {});
  const k = n === 'vuela' ? ntbS(t, N.hilo - .5, N.hilo + 1.5) : 1 - ntbS(t, P.a + .3, N.END + .6) * .5, y = ntbMz(60, 285, k) + 5 * Math.sin(t * 3.1), x = n === 'vuela' ? 775 : 800, z = 1330, al = .72 + .28 * Math.sin(t * 15);
  damGasaSK(put, t, x, z, { ...luzActorSK(x, z, t, { alto: y + 90 }), y, vista: 'espalda', anim: n === 'vuela' ? 'cuelgaHilo' : 'dePie', ...(n === 'vuela' ? { u: .3 } : {}), ala: Math.round(al * 6) / 6, ant: 1, sombra: false });
  if (n === 'dos') { ntbHiloSK(put, t, 705, 398, 1395); damCondesaSK(put, t, 540, 1240, { ...luzActorSK(540, 1240, t), vista: 'espalda', anim: 'dePie', boton: false }); } else ntbHiloSK(put, t, x - 34, y + 118, z - 2); flush(); lightsComp(1); }
function ntbHiloSK(put_, t, x, y, z) { put_(z, () => { const p = PJ(x, -y, z), s = PS(z), b = .75 + .25 * Math.sin(t * 2.3); ctx.save(); ctx.strokeStyle = `rgba(255,226,150,${b})`; ctx.lineWidth = Math.max(2 / U, 3 * s); ctx.lineCap = 'round'; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] - 14 * s, p[1] + 30 * s, p[0] - 6 * s, p[1] + 84 * s); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(p[0] + 12 * s, p[1] + 14 * s, p[0] + 4 * s, p[1] + 48 * s); ctx.stroke(); ctx.restore(); LGF(p[0], p[1] + 26 * s, 95 * s, '255,214,130', .55 * b); }); }

/* «PIERNA IZQUIERDA»: las dos botas, de lado sobre los abrigos. La derecha es negra desde hace mucho; de la izquierda se van las últimas virutas de cuero y ya son iguales */
function ntbPiernasPintaSK(t) { const A = SKNTB.pierna - .2, e = t - A, cu = ntbU(e, .4, 2.3);
  uteInsertoSK(t, {}, q => { const g = q.g; q.D(uteFondoLzSK('salon')); uteGloSK(g, 268, 40, 150, .55 + .06 * Math.sin(t * 8) + .03 * Math.sin(t * 19), '255,176,92');
    q.D(uteCacheSK('ntbRopa', () => { const [c, G] = uteLzSK(320, 180), T = [[[70, 30, 24], [120, 58, 34], [172, 100, 50], [214, 146, 78], [244, 192, 118]], [[44, 14, 24], [84, 24, 36], [128, 40, 46], [170, 66, 60], [210, 110, 90]], [[24, 26, 46], [40, 46, 78], [60, 72, 112], [92, 108, 148], [140, 156, 188]]], L = [[0, 92, .021, 8], [1, 112, .027, 8], [2, 140, .019, 7]]; L.forEach(([k, y0, w, a]) => utePixSK(G, 0, 0, 320, 180, (x, y) => { const h = y0 + a * Math.sin(x * w + k * 2.1) + 3 * Math.sin(x * .08 + k); if (y < h) return null; const d = y - h; let l = .62 - d * .012 + .2 * Math.sin(x * .055 + d * .09 + k * 3) + .08 * Math.sin(x * .17 - d * .2) + ((x + y) % 3 === 0 ? -.05 : 0); if (d < 1.4) l = .05; else if (d < 4) l += .22; return uteRampaSK(T[k], l, x, y, .9); })); return c; }));
    const bota = (neg) => uteBotaLzSK('ntb|' + neg, { x: 190, y: 104, esc: 1.06, w: 290, h: 250, rot: -1.42 }, neg ? { negra: true, filoEter: .5 } : {}), De = bota(1), Iz = bota(0);
    /* la derecha, detrás */ q.D(De, -8, -56);
    /* la izquierda, delante: el cuero se le va de la caña a la puntera */ const X = -70, Y = -22, by = Math.round(Math.max(0, e < .3 ? 5 * Math.sin(e / .3 * PI) : 0)), corte = y => 30 + 262 * cu + 6 * Math.sin(y * .13 + t * 2.4) + 4 * Math.sin(y * .31 - t * 3.1); q.D(De, X, Y - by);
    if (cu < 1) for (let y = 0; y < 250; y += 2) { const x = Math.round(Math.max(0, Math.min(290, corte(y)))); if (x < 290) g.drawImage(Iz, x, y, 290 - x, 2, X + x, Y - by + y, 290 - x, 2); }
    /* las virutas suben y se hacen humo */ const k = ntbU(e, .3, .6) * (1 - ntbU(e, 2.2, 3)); for (let j = 0; j < 34; j++) { const v = .8 + .7 * hsh(j, 71), u = ((t + hsh(j, 72) * 5) % v) / v; if (hsh(j, 73) > k) continue; const x = X + 30 + 262 * cu + 34 * (hsh(j, 74) - .5) + 10 * Math.sin(u * 5 + j), y = 74 + 30 * hsh(j, 75) - 74 * u, r = u < .3 ? 2 : 2 + Math.round(4 * u); g.globalAlpha = .8 * Math.sin(PI * Math.min(1, u + .1)); q.R(x, y, r, r, u < .3 ? '#7a5644' : j % 3 ? '#8c82a8' : '#d4cbe8'); } g.globalAlpha = 1; }); }

function sceneNotabaSK(t) { T_TP = t; SHX = 0; SHY = 0; const N = SKNTB; t = clamp(t, N.A, N.END - 1e-3); const P = ntbPlanoSK(t, ntbPlanosSK(), N.END), n = P.n;
  if (n === 'piernas') ntbPiernasPintaSK(t);
  else if (n === 'boton') nobBaronBotonPpSK(t, { t0: N.boton - .15 });
  else if (n === 'popelin') nobAbanicosPpSK(t, { t0: N.abanico + 1.35, miran: t > N.novia + .2 });
  else if (n === 'desde') damEstePpSK(t, { t0: P.a + .1, fondo: 'salon' });
  else if (n === 'nopodia') damDecirloPpSK(t, { t0: P.a });
  else if (n === 'nacar') uteNacarPintaSK(N.nacar + (t - P.a) * 1.12);
  else if (n === 'sello') { uteFondoSK({ cual: 'salon', t }); uteSelloPintaSK({ t }); }
  else if (n === 'pagina') utePaginaPintaSK({ t, n: ntbU(t, P.a + .1, P.a + 2.3) });
  else if (n === 'cuelga') uteHiloClavoPintaSK(N.hilo + .5 + (t - P.a) * 1.15);
  else if (n === 'trastos') ntbTrastosSK(t, P); else if (n === 'caballeros') ntbCaballerosSK(t, P); else if (n === 'vuela' || n === 'dos') ntbClavoSK(t, P);
  else ntbMontonSK(t, P);
  ntbLadoSK(P); }

/* =====================================================================
   12 · LA REVERENCIA, la losa y el negro
   ===================================================================== */
/* el almacén (K21) es caro de pintar: la cámara no se mueve dentro de un plano (u fija), y así el fondo se pinta una vez por corte */
const NTB_ALMACEN_U_SK = { entero: 0, llena: .5, sombra: .4, talon: .3, inclina: 1 };
let NTB_F_SK = null;
function ntbFinPlanosSK() { if (NTB_F_SK) return NTB_F_SK; const F = SKFIN; return NTB_F_SK = [[F.A, 'entero'], [F.llena, 'llena'], [F.escribe, 'escribe'], [F.sombra, 'sombra'], [F.talon, 'talon'], [F.inclina, 'inclina'], [F.piedra, 'losa'], [F.negro, 'negro'], [F.creditos, 'creditos']]; }
const NTB_REPARTO_SK = ['La Condesa de Entretela', 'Gasa', 'Dobladillo', 'El Barón de Pana', 'Las hermanas Popelín', 'Los seis grillos'], NTB_K_SK = {};
/* la losa de siempre, con sus runas; aquí lleva una etiqueta de tela cosida */
function ntbLosaLzSK() { if (NTB_K_SK.losa) return NTB_K_SK.losa; const w = 320, h = 180;
  const c = decPixSK(w, h, (x, y) => { const n = FBM(x * .04, y * .06, 4), m = FBM(x * .12 + 9, y * .12, 2), v = clamp(.45 + n * .5 + m * .15 - Math.pow(Math.abs(x - w / 2) / (w / 2), 4) * .3); const R = [[18, 20, 28], [30, 34, 46], [46, 52, 66], [66, 74, 90], [92, 100, 116]]; return R[Math.min(4, Math.floor(v * 5))]; });
  const g = c.getContext('2d'); g.strokeStyle = 'rgba(8,8,14,.8)'; g.lineWidth = 1; for (let i = 0; i < 9; i++) { let x = hsh(i, 11) * w, y = hsh(i, 12) * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (hsh(i, k + 13) - .5) * 30; y += (hsh(i, k + 19) - .5) * 20; g.lineTo(x | 0, y | 0); } g.stroke(); }
  g.fillStyle = 'rgba(8,8,14,.7)'; g.fillRect(10, 10, w - 20, 2); g.fillRect(10, h - 12, w - 20, 2); g.fillRect(10, 10, 2, h - 20); g.fillRect(w - 12, 10, 2, h - 20); g.fillStyle = 'rgba(140,150,170,.35)'; g.fillRect(10, 12, w - 20, 1); g.fillRect(12, 10, 1, h - 20);
  /* la sombra de la tela sobre la piedra y los agujeros por donde entra el hilo */ const x0 = 77, y0 = 32, W2 = 165, H2 = 78; g.fillStyle = 'rgba(6,6,14,.55)'; g.fillRect(x0 + 3, y0 + 4, W2, H2);
  for (const [x, y, dx, dy] of [[x0, y0, -1, -1], [x0 + W2, y0, 1, -1], [x0, y0 + H2, -1, 1], [x0 + W2, y0 + H2, 1, 1]]) { g.fillStyle = '#05050a'; g.fillRect(x + dx * 9 - 1, y + dy * 6 - 1, 3, 3); g.strokeStyle = '#8c2c3c'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - dx * 6, y - dy * 5); g.lineTo(x + dx * 9, y + dy * 6); g.stroke(); }
  return (NTB_K_SK.losa = c); }
function ntbRunaSK(sd) { const L = [[[.5, 0], [.5, 1.6]]], r = hsh(sd, 1); if (r < .25) L.push([[.5, .2], [1, .6]], [[.5, .7], [1, 1.1]]); else if (r < .5) L.push([[.5, .3], [0, .8]], [[.5, .3], [1, .8]]); else if (r < .75) L.push([[0, .2], [1, 1.2]], [[1, .2], [0, 1.2]]); else L.push([[.5, .1], [1, .5]], [[1, .5], [.5, .9]], [[.5, .9], [1, 1.5]]); return L; }
function ntbLosaSK(t) { const S = SKFIN, pul = .8 + .2 * Math.sin((t - S.piedra) * 1.9), a = 1 - ntbU(t, S.negro - .4, S.negro); fill('#000'); if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.imageSmoothingEnabled = false; ctx.globalAlpha = a; ctx.drawImage(ntbLosaLzSK(), 0, 0, W, H);
  const n = 26, u = ntbU(t, S.piedra, S.eter40 + .4); for (let i = 0; i < n; i++) { const kk = clamp(u * n * 1.2 - i) * lerp(.55, 1, pul), up = i < n / 2, j = up ? i : i - n / 2, x = W * (.1 + .8 * (j + .5) / (n / 2)), y = up ? H * .115 : H * .692, s = H * .03; ctx.lineWidth = Math.max(2, H / 240); ctx.lineCap = 'round'; ctx.lineJoin = 'miter'; ctx.strokeStyle = kk > 0 ? `rgba(255,${160 + 70 * kk},70,${.3 + .7 * kk})` : 'rgba(6,6,12,.8)'; ctx.beginPath(); for (const [p, q] of ntbRunaSK(1110 + i)) { ctx.moveTo(x - s / 2 + p[0] * s, y - s * .8 + p[1] * s); ctx.lineTo(x - s / 2 + q[0] * s, y - s * .8 + q[1] * s); } ctx.stroke(); }
  ctx.restore(); T0(); uteEtiquetaLosaPintaSK(t, { x: .5, y: .395, esc: 3, a, lava: ntbU(t, S.seanota + .5, S.seanota + 1.1) });
  lightsBegin(); T0(); LGF(0, -H * .1 / U, H * .8 / U, '255,160,60', .1 * pul * ntbS(t, S.eter40, S.eter40 + 1.4) * a); lightsComp(1); }
function ntbMascaraSK(cx, cy, cell, on, a = 1) { const M = SKI_MASCARA, w = M[0].length, h = M.length, x0 = Math.round(cx - w * cell / 2), y0 = Math.round(cy - h * cell / 2), P = SKI_PAL; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgb(20,16,26)'; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (M[y][x] !== '.') ctx.fillRect(x0 + x * cell - cell, y0 + y * cell - cell, cell * 3, cell * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = M[y][x]; if (ch === '.') continue; let c = P[ch] || P.M; if ('RGO'.includes(ch)) c = mixc(ch === 'R' ? [40, 30, 40] : [14, 10, 18], P[ch], on); ctx.fillStyle = cssc(c); ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell); } ctx.restore(); T0(); }
function ntbCreditosSK(t) { const c0 = SKFIN.creditos, a1 = ntbS(t, c0 + .25, c0 + .75), a2 = ntbS(t, c0 + .4, c0 + .9); fill('#000'); ntbMascaraSK(W / 2, H * .17, Math.max(2, Math.round(H / 720 * 5)), .72 + .1 * Math.sin(t * 1.9), a1);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.globalAlpha = a1; ctx.fillStyle = 'rgb(236,232,226)'; ctx.font = `700 ${H * .075}px "Cinzel", serif`; ctx.fillText('Las desventuras de SKI', W / 2, H * .34);
  ctx.globalAlpha = a2; ctx.fillStyle = 'rgb(255,186,90)'; ctx.font = `${H * .042}px "Cinzel", serif`; ctx.fillText('11  ·  Etiqueta', W / 2, H * .445);
  ctx.font = `${H * .027}px "Space Mono", monospace`; ctx.fillStyle = 'rgb(206,140,140)'; ctx.globalAlpha = ntbS(t, c0 + .7, c0 + 1.1) * .9; ctx.fillText('con', W / 2, H * .55);
  ctx.font = `${H * .034}px "Cinzel", serif`; ctx.fillStyle = 'rgb(224,214,206)'; NTB_REPARTO_SK.forEach((s, i) => { ctx.globalAlpha = ntbS(t, c0 + .8 + i * .1, c0 + 1.3 + i * .1); ctx.fillText(s, W * (.5 + (i % 3 - 1) * .3), H * (.62 + Math.floor(i / 3) * .065)); });
  ctx.globalAlpha = ntbS(t, c0 + 1.5, c0 + 2); ctx.fillStyle = 'rgb(170,166,176)'; ctx.font = `${H * .03}px "Space Mono", monospace`; ctx.fillText('Almagre Studios', W / 2, H * .83); ctx.restore(); T0(); }
function sceneFinSK(t) { T_TP = t; SHX = 0; SHY = 0; const S = SKFIN; t = clamp(t, S.A, S.END); const P = ntbPlanoSK(t, ntbFinPlanosSK(), S.END), n = P.n;
  if (n === 'losa') ntbLosaSK(t); else if (n === 'negro') fill('#000'); else if (n === 'creditos') ntbCreditosSK(t); else uteEspejoFrascosSK(t, { plano: n, u: NTB_ALMACEN_U_SK[n] ?? 0 });
  if (n === 'losa' || n === 'creditos') { postFx(t, { tone: [240, 234, 236], vig: .8 }); fadeTo('#000', 1 - ntbU(t, S.piedra, S.piedra + .4)); fadeTo('#000', ntbU(t, S.END - .5, S.END)); } POS.grimr = 0; POS.ski = 0; }

/* para las pruebas: cómo se llama el plano de t */
const ntbNombrePlanoSK = t => t < SKNTB.END ? ntbPlanoSK(Math.max(t, SKNTB.A), ntbPlanosSK(), SKNTB.END).n : t >= SKFIN.A ? ntbPlanoSK(t, ntbFinPlanosSK(), SKFIN.END).n : '';

/* LOS INSTANTES FINOS, para la música (claves de m11TiemposSK) */
function ntbTiemposSK() { const N = SKNTB, F = SKFIN, velas = []; for (const o of [.02, .3, .42, .5, .55, .62, .72, .9]) for (let t = N.A; t < N.END; t += .05) if (luzVelaNivelSK(t, o) > .4) { velas.push(+t.toFixed(2)); break; }
  return { SKNTB: { monton: N.monton, velas, guante: ntbAbrazaSK() - .35, boton: N.boton + .55, abanico: N.abanico + 1.35, levanta: [N.levanta + .55, N.levanta + 1.3, N.levanta + 2.5], trastos: [N.trastos + .1, N.trastos + 1.5, N.trastos + 2.15], suelo: N.suelo + .55, nacar: N.nacar + .8 + 1.55 / 1.12, sello: uteSelloGolpeSK(), columna: N.columna + 1.1, hilo: N.hilo + 1.9 },
    SKFIN: { llena: [F.llena, F.escribe], escribe: [F.escribe + .3, F.sombra - .3], sombra: F.sombra, inclina: F.inclina, piedra: F.piedra, ronquido: F.ronquido } }; }
/* LA CARGA: cada plano se pinta una vez con la luz de su segundo, para que ningún corte dé un tirón */
function ntbEnsayaSK(ts) { ctx.save(); for (const t of ts) { try { if (typeof luzEmpiezaSK === 'function') luzEmpiezaSK(t); (t >= SKFIN.A ? sceneFinSK : sceneNotabaSK)(t); } catch (e) { console.warn('ntb · carga ' + t.toFixed(2) + ': ' + e.message); } } ctx.restore(); T0(); POS = {}; }
const ntbCortesSK = (L, fin) => L.flatMap(([a], i) => { const b = i < L.length - 1 ? L[i + 1][0] : fin; return [a + .05, (a + b) / 2, b - .08]; });
/* y, sin pintar, un cuadro cada .12 s de los planos con gente: así cada postura queda horneada */
function ntbHorneaSK(i0, i1) { const L = ntbPlanosSK(), f0 = flush, l0 = lightsComp, d0 = DLIST, cam = { ...CAM }, ts = []; for (let i = i0; i < Math.min(i1, L.length); i++) if (L[i][2]) for (let t = L[i][0] + .02, b = i + 1 < L.length ? L[i + 1][0] : SKNTB.END; t < b; t += .12) ts.push(t);
  flush = () => { DLIST = []; }; lightsComp = () => {}; try { ntbEnsayaSK(ts); } finally { flush = f0; lightsComp = l0; DLIST = d0; Object.assign(CAM, cam); } }
LOAD_SK.push(['Volviendo a encender el salón…', () => { ntbHorneaSK(0, 13); ntbEnsayaSK(ntbCortesSK(ntbPlanosSK().slice(0, 13), SKNTB.notado)); }], ['Quitándose un guante…', () => { ntbHorneaSK(13, 99); ntbEnsayaSK(ntbCortesSK(ntbPlanosSK().slice(13), SKNTB.END)); }],
  ['Llenando un frasco…', () => ntbEnsayaSK(ntbCortesSK(ntbFinPlanosSK(), SKFIN.END).filter(t => t < SKFIN.negro || t > SKFIN.creditos + 2))]);
