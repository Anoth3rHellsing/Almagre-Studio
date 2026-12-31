/* =====================================================================
   SKI · CAPÍTULO 12 ½ «PAPEL MOJADO» · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO (anfitrión y cartón)
   LOAD_SK: las cargas del anfitrión. Las de cartón van en CARTON.carga (ver src/carton/).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo. En cartón la rellena sola CARTON.pinta.
   Las marcas (SKTEC, SKBCO…) se leen DENTRO de las funciones: 07_dialogos.js se carga después de este archivo.
   Todo es función de t.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
/* TMK: los instantes finos que publican las escenas para la música, por escena: Object.assign(TMK, { ret: { pasosDoblez: [t…], … } }) */
const TMK = {};
/* las voces nuevas (cps: igual que CPS de dialogos.py) */
for (const [k, v] of Object.entries({
  seda: { cps: 19, every: 2, pitch: 1.12, wave: 'triangle', vol: .045, dur: .06, glide: 1.05 },        // Doña Doblez: aguda y cortés
  caja: { cps: 27, every: 2, pitch: 1.2, wave: 'square', vol: .03, dur: .03 },                         // la tía Factura: rápida, de caja registradora
  rollo: { cps: 13, every: 2, pitch: .66, wave: 'sawtooth', vol: .04, dur: .1, glide: .94 },           // el abuelo Pergamino: ronco
  blandito: { cps: 14, every: 2, pitch: .74, wave: 'sine', vol: .06, dur: .12, glide: .92 },           // Don Secante: bajo y blando
  troquel: { cps: 15, every: 2, pitch: .8, wave: 'square', vol: .036, dur: .08 },                      // el dragón y el caballero
  papelillo: { cps: 24, every: 2, pitch: 1.7, wave: 'triangle', vol: .04, dur: .035, glide: 1.08 },    // un confeti
  vecina: { cps: 20, every: 2, pitch: 1.1, wave: 'triangle', vol: .042, dur: .055 },
  pasa: { cps: 22, every: 1, pitch: 1.3, wave: 'sine', vol: .04, dur: .06, glide: .8 } })) if (!MOODS[k]) MOODS[k] = v;   // el primo Avión: pasa
const b13Cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), b13Su = u => { u = b13Cl(u); return u * u * (3 - 2 * u); }, b13Tr = (t, a, b) => b13Su((t - a) / (b - a));
function b13Keys(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * b13Su((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }

function b12Lin(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return K[K.length - 1][1]; }   // la usa el SKI del 12
/* ---------- lo que el SKI del 12 (../../cap12/src/10_ski12.js) lee de su capítulo y aquí no pasa ---------- */
const ZANCADA_SK = 98, SKBLA = { A: 1e9, END: 1e9 };
function pasosSK() { return []; } function andaSK() { return null; } function toquesSK() { return []; } function toquesMudosSK() { return []; } function nudilloSK() { return 0; } function sombraAltaSK() { return 0; }

/* LA CONTINUIDAD DE SKI (sale así del 12 y así entra en el 13): sin casco, Ganga templada, los catorce parches (los dos brazos menos la mano izquierda, las dos piernas, el pecho, la espalda, la garganta y la oreja izquierda), la capa rota y con dos mordiscos.
   LA MANO IZQUIERDA ES SUYA (carne y guante) hasta el 16: nunca se pinta negra ni pierde tinta: no tiene. */
const PARCHES_T12_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI', 'garganta', 'espalda', 'piernaI', 'brazoI'];
function skiEstadoSK(t, extra) { const q = { casco: false, espada: 'ganga', templada: true, parches: PARCHES_T12_SK, piernaU: 1, piernaIU: 1, orejaU: 1, gargantaU: 1, espaldaU: 1, brazoIU: 1, humea: 0, bolsas: 0, burbuja: 0, agua: false, relieve: 0, zapatilla: false, libro: false, pizarra: false, farol: null, escarcha: 0, capaRota: 1, bocados: 2, sal: 0, cuchara: 0 };
  return extra ? { ...q, ...extra } : q; }

/* LA TINTA (solo dentro del libro): cuánta le queda en cada parte. 1 negra … .5 gris … 0 en blanco. Se va de arriba abajo, como corre; vuelve de abajo arriba, como sube por un papel.
   brD brazo derecho entero (con la mano) · brI brazo izquierdo de hombro a codo · piD piI piernas · tro pecho y espalda · cab garganta y oreja */
const TINTA_SK = ['brD', 'brI', 'piD', 'piI', 'tro', 'cab'];
function tintaSK(t) { const T = SKTEC, M_ = SKMAR, C = SKCAS, B = SKBCO, e = B.echan, d = (B.secante - B.echan) / 5, un = K => b13Keys(K, t);
  return {
    brD: un([[T.hilo + .4, 1], [T.c48, .86], [T.plic2, .84], [T.c47, .74], [T.sube, .68], [T.END, .56], [M_.pasa, .5], [C.sacude + .5, .46], [C.sacude + 1.5, .06], [B.A, 0], [e + d * 3.4, 0], [e + d * 4.6, .3], [B.aprieta + .5, .32], [B.aprieta + 1.7, 1]]),
    brI: un([[T.c47, 1], [T.END, .82], [M_.pasa, .7], [C.enblanco, .6], [B.A, .14], [e + d * 2.2, .1], [e + d * 3.6, 1]]),
    piD: un([[M_.A, 1], [M_.pasa, .84], [C.enblanco, .66], [B.A, .1], [B.dobla, 0], [e + d * 1.1, 0], [e + d * 2.5, 1]]),
    piI: un([[M_.A, 1], [M_.pasa, .88], [C.enblanco, .7], [B.A, .16], [B.dobla + .8, 0], [e + d * .4, 0], [e + d * 1.6, 1]]),
    tro: un([[C.A, 1], [C.enblanco, .86], [B.A, .56], [e + d * 3, .56], [e + d * 4.8, .94], [B.aprieta + 1.6, 1]]),
    cab: un([[C.A, 1], [B.A, .5], [e + d * 3.4, .5], [e + d * 4.8, 1]]) }; }
/* lo que marca la cuenta (el número que diría Grímr en ese momento) */
const ETER_CUENTA_SK = () => [[0, 49], [SKTEC.c48 - .3, 48], [SKTEC.c47 - .3, 47], [SKTEC.sube + 1, 46], [SKTEC.sube + 2.4, 45], [SKTEC.resbalan + .6, 44], [SKTEC.resbalan + 2, 43], [SKTEC.clac, 42], [SKMAR.c41 - .3, 41], [SKMAR.tira + 1.5, 40], [SKMAR.cerco, 39], [SKMAR.clac, 38], [SKCAS.tira1, 37], [SKCAS.tira2, 36], [SKCAS.careta, 35], [SKCAS.sacude + .6, 34], [SKCAS.sacude + 1.3, 33], [SKCAS.runas, 32], [SKCAS.cerco, 31], [SKCAS.cuello, 30], [SKCAS.pasa, 29], [SKCAS.clac, 28], [SKBCO.nada + 1, 27], [SKBCO.c26 - .3, 26], [SKBCO.c49, 30], [SKBCO.c49 + 1.6, 38], [SKBCO.c49 + 3.4, 49]];
function eterSK(t) { let v = 49; for (const [a, n] of ETER_CUENTA_SK()) if (t >= a) v = n; return v; }
/* LAS GOTAS DE TINTA que se oyen caer: [{ t (toca el suelo), f (fuerza) }] */
function gotasSK() { const T = SKTEC, M_ = SKMAR, C = SKCAS; return [{ t: T.hilo + 2.1, f: 1 }, { t: T.plic2 + .45, f: 1 }, { t: T.esquina + .9, f: .5 }, { t: T.agarra + .5, f: .5 }, { t: M_.olas + 1.7, f: .5 }, { t: M_.tira + 1.1, f: .5 }, { t: M_.tira + 2.9, f: .5 }, { t: M_.tira + 4.2, f: .5 }, { t: C.sacude + .8, f: .8 }, { t: C.sacude + 1.05, f: .9 }, { t: C.sacude + 1.35, f: 1 }, { t: C.sacude + 1.9, f: .6 }, { t: C.cuello + .6, f: .4 }]; }
/* LAS GOTAS QUE VUELVEN: el segundo exacto en que cada una toca el papel. La música las toca (marimba) y juntas son el vals */
function vuelvenSK() { const B = SKBCO, a = B.echan + .35, z = B.secante - .25, n = 21; return Array.from({ length: n }, (_, i) => ({ t: a + (z - a) * i / (n - 1), i, n, parte: ['piI', 'piI', 'piI', 'piI', 'piI', 'piD', 'piD', 'piD', 'piD', 'brI', 'brI', 'brI', 'brI', 'tro', 'tro', 'tro', 'cab', 'cab', 'brD', 'brD', 'brD'][i] })); }

/* EL LIBRO. Cuatro dobles páginas: 1 el pueblo · 2 el mar · 3 el castillo · 4 en blanco. paginaSK(t): la que se pisa. PASAN_SK(): cada vez que se pasa: hoja (la que gira), t0 empieza a subir, t1 está de pie, cae (aterrizan los cuatro), clac (se levanta lo de la siguiente) */
function PASAN_SK() { const T = SKTEC, M_ = SKMAR, C = SKCAS; return [{ hoja: 1, t0: T.sube, t1: T.resbalan - .1, cae: T.resbalan + 3.2, clac: T.clac }, { hoja: 2, t0: M_.pasa + .3, t1: M_.pasa + 1.5, cae: M_.pasa + 2.4, clac: M_.clac }, { hoja: 3, t0: C.pasa + .3, t1: C.pasa + 1.4, cae: C.pasa + 2.2, clac: C.clac }]; }
/* cuánto ha girado la hoja n (1, 2, 3): 0 en el suelo · 1 de pie (y ya es el fondo de la siguiente) */
function pasaSK(t, n) { const P = PASAN_SK()[n - 1]; if (t <= P.t0) return 0; if (t >= P.t1) return 1; const u = (t - P.t0) / (P.t1 - P.t0); return n === 1 ? b13Su(Math.pow(u, 1.15)) : 1 - Math.pow(1 - u, 2.2) * (1 + .4 * u); }
function paginaSK(t) { const P = PASAN_SK(); return t < P[0].t1 ? 1 : t < P[1].t1 ? 2 : t < P[2].t1 ? 3 : 4; }
/* todos los CLAC (el golpe de tambor del capítulo) */
function clacSK() { return [{ t: SKINT.tapa + .5, f: .6, que: 'libro' }, { t: SKRET.clac, f: 1, que: 'pueblo' }, { t: SKTEC.clac, f: 1, que: 'mar' }, { t: SKMAR.clac, f: 1, que: 'castillo' }, { t: SKCAS.clac, f: .35, que: 'nada' }, { t: SKPA7.pueblo + .3, f: .8, que: 'fiesta' }, { t: SKTAR.piedra + .5, f: 1, que: 'piedra' }]; }
/* LA LLUVIA de la página 1 (0…1), y la hora: 0 mañana de flexo · 1 bajo la nube · y en la última página 0 sol alto · 1 atardecer (SKSOL) */
function lluviaSK(t) { return b13Tr(t, SKPAL.gota + .2, SKTEC.llueve + 1.2) * .9 + (t < SKTEC.llueve ? 0 : .1); }
function nubeSK(t) { return t < SKPAL.nube ? 0 : t < SKTEC.resbalan ? b13Tr(t, SKPAL.nube, SKPAL.nube + 3.2) : 0; }
function tardeSK(t) { return t < SKBCO.A ? 0 : b13Keys([[SKPA1.A, 0], [SKPA1.vuelta, .35], [SKPA1.END, .55], [SKSOL.A, .8], [SKSOL.mitad, 1], [SKSOL.END, 1.15], [SKPA7.A, 0]], t < SKPA7.A - .01 ? t : SKPA7.A); }
/* EL CERCO: el agua que ha calado de una página a otra (0…1 de la página), en la 2 y en la 3 */
function cercoSK(t, n) { return n === 2 ? b13Keys([[SKMAR.olas + 1, 0], [SKMAR.cerco, .16], [SKMAR.pasa + 1.5, .34]], t) : n === 3 ? b13Keys([[SKCAS.dragon + 2, 0], [SKCAS.careta, .16], [SKCAS.cerco, .42], [SKCAS.pasa + 1.4, .6]], t) : 0; }
/* DOÑA DOBLEZ: cuánta agua lleva dentro (0…1): se le vence el cuello en el castillo y se cae en la última página */
function mojadaSK(t) { return t < SKTEC.sube ? 0 : t < SKPA1.A ? b13Keys([[SKTEC.sube, 0], [SKMAR.END, .25], [SKCAS.cuello, .6], [SKBCO.END, 1]], t) : 0; }
