/* =====================================================================
   SKI · CAPÍTULO 10 «HACE FRÍO» (segundo de la segunda temporada) · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Las marcas (SKHIE, SKFAR, SKLOM…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKLOM !== 'undefined'.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* las voces nuevas (cps: igual que CPS de dialogos.py) */
for (const [k, v] of Object.entries({
  capataz: { cps: 16, every: 2, pitch: .62, wave: 'triangle', vol: .055, dur: .08, glide: .94 },             // doña Amarra y las morsas: grave, corta, de pecho
  farero: { cps: 13, every: 2, pitch: .92, wave: 'sawtooth', vol: .034, dur: .08, glide: .93 },              // Candil: viejo; se va parando
  cria: { cps: 26, every: 2, pitch: 1.5, wave: 'triangle', vol: .045, dur: .04, glide: 1.05 },               // Boya: aguda y deprisa
  tirita: { cps: 19, every: 1, pitch: 1.02, wave: 'triangle', vol: .034, dur: .035, shake: true },           // Borrego: tiembla
  cuenta: { cps: 18, every: 3, pitch: .5, wave: 'triangle', vol: .022, dur: .09, glide: .96 } })) if (!MOODS[k]) MOODS[k] = v;
const b10Cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), b10Su = u => { u = b10Cl(u); return u * u * (3 - 2 * u); }, b10Tr = (t, a, b) => b10Su((t - a) / (b - a));
/* LA CONTINUIDAD DE SKI: las opciones de SKI que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   ski10SK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, … }): la máscara (sin casco), Ganga templada, los doce parches de los capítulos 1 a 9 y, desde
   SKLOM.crac, LA ESPALDA (`espalda`; `espaldaU` 0…1 es cuánto se ha cerrado el éter: de SKLOM.crac a SKLOM.ojos).
   `escarcha` 0…1: cuánto se le ha helado el ÉTER (blanco de escarcha en los bordes y brillo duro). Es escarchaSK(t).
   `farol`: null | 'D' | 'I': en qué mano lleva el farol (farolSK(t)). Desde SKCAN.cambia, SIEMPRE la izquierda, hasta que se lo da a Boya en SKFAR.da. */
const PARCHES_T9_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI', 'garganta'];
function farolSK(t) { return t < SKCAN.coge ? null : t < SKCAN.cambia ? 'D' : t >= SKAGB.monta + 1 && t < SKAGB.golpe + .7 ? null : t < SKFAR.da ? 'I' : null; }
function skiEstadoSK(t, extra) {
  const esp = t >= SKLOM.crac, q = { casco: false, espada: 'ganga', templada: true, parches: PARCHES_T9_SK.concat(esp ? ['espalda'] : []),
    piernaU: 1, orejaU: 1, gargantaU: 1, humea: 0, bolsas: 0, burbuja: 0, agua: false, relieve: 0, zapatilla: false, libro: false, pizarra: false,
    escarcha: Math.round(escarchaSK(t) * 8) / 8, farol: farolSK(t) };
  if (esp) q.espaldaU = Math.round(b10Tr(t, SKLOM.crac, SKLOM.ojos) * 16) / 16;
  return extra ? { ...q, ...extra } : q; }
/* CUÁNTO SE LE HA HELADO EL ÉTER (0…1). Empieza en la mano (muelle), el farol lo ablanda, sin el farol se endurece del todo; en la estufa se derrite. */
function escarchaSK(t) { const K = [[SKNVE.sale, 0], [SKMUL.firma, .35], [SKCAN.coge, .3], [SKCAN.cambia + 3, .12], [SKHIE.vela, .3], [SKHIE.nudillos, .55], [SKHIE.arrima, .55], [SKHIE.arrima + 2, .25], [SKAGB.A, .15],
  [SKTJD.A, .3], [SKFAR.A, .2], [SKFAR.piensa, .15], [SKFAR.abierta, .3], [SKTIN.nieve, .5], [SKTIN.llega, .85], [SKLOM.brazos, 1], [SKLOM.farolillos, 1], [SKDSH.gotea, 1], [SKDSH.duerme, .1], [SKFRI.A, .15], [SKFRI.mete, .3], [SKFIN.A, .3]]; return b10Keys(K, t); }
function b10Keys(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * b10Su((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
/* LA LUMBRE, el reloj del capítulo: lumbreSK(t) → 0 (apagada) … 1 (como una hoguera). Es una brasa viva que se alimenta de conversación.
   Manda sobre TODO: el tamaño de la llama, el radio y la fuerza de su luz, cuánto COLOR hay en el plano, la ocarina de la música.
   CADA «Hace frío» DE GRÍMR le da un saltito (frioSK()): nadie lo comenta; Brusca lo ve. En SKFAR.salto es un salto de verdad.
   lumbreGolpeSK(t) → 0…1: el saltito (sube en 0,12 s y baja en 1,1 s), por si algo más se tiene que mover con él. */
let FRIO_CACHE_SK = null;
function frioSK() { return FRIO_CACHE_SK || (FRIO_CACHE_SK = [SKHIE.frio3, SKHIE.frio4, SKFAR.frio5, SKFRI.frio6].map(v => v + .45)); }   /* .45: cuando ya se ha leído «Hace» */
function lumbreGolpeSK(t) { let u = 0; for (const a of frioSK()) if (t >= a && t < a + 1.25) u = Math.max(u, t < a + .12 ? (t - a) / .12 : 1 - b10Su((t - a - .12) / 1.1)); return u; }
function lumbreSK(t) { const C = SKCAN, H = SKHIE, A = SKAGB, J = SKTJD, F = SKFAR, D = SKDSH;
  const K = [[C.A, .5], [C.principal, .5], [C.duerme1, .45], [C.duerme1 + 1.8, .2], [C.oiga, .22], [C.aburra + .6, .5], [C.diecinueveE, .5], [C.duerme2 + 1.4, .18], [C.hola, .2], [C.sube, .3], [C.sube + .35, 1], [C.legusta, .8], [C.facil, .6], [C.duerme3, .6], [C.ronca, .5],
    [H.A, .62], [H.setaE, .72], [H.nohabloE, .6], [H.ofendido, .56], [H.apaga + 3.6, .1], [H.calla + 1.4, .05], [H.bronca + .3, .1], [H.bronca + 2, .75], [H.feliz, .85], [H.pasilloE, .9], [H.vela, .7], [H.arrima, .6],
    [A.monta, .55], [A.ocultando, .5], [A.pecesS, .55], [A.pecesS + .5, .7], [A.maleta, .5], [A.maletaE, .6], [J.A, .5], [J.padreE, .42], [J.END, .3],
    [F.A, .16], [F.nadaE, .1], [F.punto + 2.6, .035], [F.frio5 + .4, .035], [F.salto - .15, .5], [F.vuelca, .55], [F.vuelca + 1, .7], [F.luz, .25], [F.rescoldo, .2], [F.da, .18],
    [D.A, .7], [D.entra, .75], [D.entra + 3, 1], [D.END, .95]];
  return b10Cl(b10Keys(K, t) + lumbreGolpeSK(t) * (t > F.A && t < F.END ? .3 : .16)); }
/* CUÁNTO COLOR LE QUEDA AL MUNDO (0 gris azulado … 1): sale de la lumbre; desde SKFAR.luz lo trae el faro. Lo usa el módulo de la luz (18_luz.js). */
function colorSK(t) { return t < SKCAN.A ? .75 : t < SKFAR.luz ? .3 + .7 * b10Su(lumbreSK(t) / .5) : 1; }
/* LA VENTISCA (0…1): sopla casi siempre; se para en seco en SKNVE.para (el chiste) y durante el golpe; al final deja de nevar por primera vez. rachaSK(t): el vaivén. */
function vientoSK(t) { const N = SKNVE, L = SKLOM; if (t >= N.para && t < N.quehasE + .3) return 0;
  return b10Keys([[N.A, .8], [N.para, .8], [N.quehasE + .3, 0], [N.nueve, .8], [SKMUL.A, .6], [SKHIE.A, .8], [SKHIE.ofendido, 1], [SKTJD.A, .6], [SKFAR.A, .8], [SKFAR.senora, .5], [SKTIN.A, .9], [L.portones, 1], [L.menosmalE, .7], [L.nada, .15], [L.golpe, 1], [L.baja, .8], [L.toc, .3], [L.calma, .12], [SKFRI.A - .01, .1], [SKFRI.A, 0]], t); }
const rachaSK = t => .5 + .5 * Math.sin(t * .83 + 1.3 * Math.sin(t * .37)) * Math.cos(t * .21);
/* EL FARO NUEVO: encendido desde SKFAR.luz. faroSK(t) → { on 0…1, ang (radianes, 0 = hacia la bahía, crece), a: a quién le da: 'bahia' | 'pueblo' | 'senora' | null }.
   En SKFAR el rayo va a mano (lo cuentan las marcas); después gira solo, una vuelta cada 7 s, y pasa por la Señora una vez por vuelta. */
const FARO_VUELTA_SK = 7;
function faroSK(t) { const F = SKFAR; if (t < F.luz) return { on: 0, ang: 0, a: null };
  if (t < F.pueblo) return { on: b10Tr(t, F.luz, F.luz + .5), ang: -1 + 2 * b10Su((t - F.luz) / (F.pueblo - F.luz)), a: 'bahia' }; if (t < F.senora) return { on: 1, ang: 1 + 1.2 * b10Su((t - F.pueblo) / (F.senora - F.pueblo)), a: 'pueblo' };
  if (t < F.gota + 1.4) return { on: 1, ang: 2.2 + .5 * b10Su((t - F.senora) / (F.gota + 1.4 - F.senora)), a: 'senora' };
  const u = ((t - F.gota2) / FARO_VUELTA_SK % 1 + 1) % 1, g = u * 2 * Math.PI + 2.4; return { on: 1, ang: g, a: u < .16 || u > .92 ? 'senora' : u > .32 && u < .68 ? 'bahia' : 'pueblo' }; }
/* LOS GOLPES DE TINK (el éter helado que suena): [segundo, fuerza]. Los lee la música; las escenas los clavan. */
let TINK_CACHE_SK = null;
function tinksSK() { const M = SKMUL, C = SKCAN, H = SKHIE, T = SKTIN, L = SKLOM; return TINK_CACHE_SK || (TINK_CACHE_SK = [[M.firma + 1.9, .5], [C.coge + 1.1, .6], [H.carambano + .55, 1], [H.nudillos + .7, .7], [H.nudillos + 1.1, .7], [H.arrima + 2.6, .6], [H.arrima + 4.3, .6],
  [T.nieve + .7, .8], [T.nieve + 1.9, .85], [T.nieve + 3.1, .9], [L.brazos + 1.1, 1], [L.brazos + 2.9, 1]]); }
/* LOS TAC de la máscara que aprende a tiritar (y los de los frascos): segundos. */
let TAC_CACHE_SK = null;
function tacsSK() { if (!TAC_CACHE_SK) { const F = SKFRI, L = [F.tac1 + .5, F.tac2 + .4, F.tac2 + .85]; for (let t = F.tac3 + .15; t < F.asi + .6; t += .115 + .02 * Math.sin(t * 9)) L.push(t); for (let t = SKFIN.tiritan + .7; t < SKFIN.empana + 1.6; t += .118 + .018 * Math.sin(t * 7)) L.push(t); TAC_CACHE_SK = L; } return TAC_CACHE_SK; }
