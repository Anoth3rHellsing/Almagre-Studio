/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Las marcas (SKTPD, SKGUA, SKRUE…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKRUE !== 'undefined'.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* LOS ÁNIMOS NUEVOS (provisionales: quien haga las voces los pasa a ../../src y los afina; el cps tiene que seguir siendo el de CPS de dialogos.py).
   fragua: Maese Rescoldo, un golpe de martillo por sílaba, grave y con eco de fragua · tizne: Chispa, el martillo pequeño, agudo. */
for (const [k, v] of Object.entries({
  fragua: { cps: 13, every: 3, pitch: .5, wave: 'triangle', vol: .055, dur: .11, glide: .94 },
  tizne: { cps: 24, every: 2, pitch: 1.5, wave: 'square', vol: .036, dur: .03 },
})) if (!MOODS[k]) MOODS[k] = v;
/* GANGA, que en este capítulo cambia de manos. gangaSK(t) → quién la tiene:
     'ski' (la lleva él) · 'rescoldo' (de SKGUA.clonc a SKGUA.cuantoes: se la da en SKGUA.da, el viejo la mete en el fuego en SKGUA.fuego, la saca del agua en
     SKGUA.agua y se la devuelve en SKGUA.devuelve) · 'suelo' (desde SKRUE.suelta, cuando la suelta para agarrar a Brann, hasta el final de la escena: se
     queda en la pasarela; la recoge antes de SKCUE.A, fuera de plano).
   templadaSK(t) → false hasta SKGUA.agua (Rescoldo la saca del agua); desde ahí Ganga ya no se dobla (nada de o.doblez) y suena su nota (SKGUA.nota,
     SKRUE.nodobla, SKTAR.ganga), no a lata. */
function gangaSK(t) { return t >= SKGUA.clonc && t < SKGUA.cuantoes ? 'rescoldo' : t >= SKRUE.suelta && t < SKRUE.END ? 'suelo' : 'ski'; }
function templadaSK(t) { return t >= SKGUA.agua; }
/* LAS BOLSAS DE PAGA. bolsasSK(t) → 0 · 1 desde SKTPD.bolsa (las tres pagas, con intereses) · 2 desde SKCUE.paga (la paga del centinela).
   Las lleva colgadas; en SKTAR.bolsas se las echa al hombro. Saltan con él: el capítulo 8 empieza con las dos. */
function bolsasSK(t) { return t >= SKCUE.paga ? 2 : t >= SKTPD.bolsa ? 1 : 0; }
/* LA CONTINUIDAD DE SKI en este capítulo: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   skiSK(put_, t, x, z, { ...skiEstadoSK(t), anim, dir, luz… }) para que lleve lo mismo en todas partes: la máscara (sin casco), Ganga (`espada`: 'ganga', o
   'ninguna' mientras gangaSK(t) no es 'ski'), los parches de los capítulos 1 a 6 (pecho, antebrazo y hombro izquierdos, mano e índice derechos, pie izquierdo,
   hombro y antebrazo derechos: el brazo derecho es negro del hombro a los dedos) y, desde SKRUE.crac, la PIERNA DERECHA entera (`piernaD`):
     · `piernaU` 0…1: cuánto ha subido ya el éter del pie a la cadera. 0 en SKRUE.crac y 1 a los 2,6 s de SKRUE.eter (como el antebrazo del capítulo 6).
     · `humea` 0…1: la pierna humea (ha estado contra el bronce al rojo). 0 antes de SKRUE.apoya · sube a 1 entre apoya y crac (el tssss) · 1 mientras sigue
       contra el marco (hasta SKRUE.caen) · y de 1 a 0 en los 20 s siguientes (cuando Brann la mira, en SKCUE.mirapierna, todavía humea: ≈ 0,37).
     · `templada`: templadaSK(t) · `bolsas`: bolsasSK(t). */
function skiEstadoSK(t, extra) {
  const R = SKRUE, pie = t >= R.crac, q = { casco: false, espada: gangaSK(t) === 'ski' ? 'ganga' : 'ninguna',
    parches: ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD'].concat(pie ? ['piernaD'] : []),
    templada: templadaSK(t), bolsas: bolsasSK(t), humea: 0, burbuja: 0, agua: false, relieve: 0 };
  if (pie) q.piernaU = Math.round(Math.max(0, Math.min(1, (t - R.eter) / 2.6)) * 16) / 16;
  if (t >= R.apoya) q.humea = Math.round((t < R.crac ? (t - R.apoya) / (R.crac - R.apoya) : t < R.caen ? 1 : Math.max(0, 1 - (t - R.caen) / 20)) * 16) / 16;
  return extra ? { ...q, ...extra } : q;
}
/* EL ALBA, el reloj del capítulo. Se ve en la boca del cráter, que hace de cielo, y en el tubo de vidrio que hay junto a la rueda, por donde sube la lava.
   albaSK(t) → 0…1: 0 = noche cerrada, negra, con dos estrellas · hacia 0,5 la boca ya no es negra: es azul · 1 = el rayo rosa del alba.
     0 en las dos primeras escenas y al empezar la guardia (SKGUA.noche) · sube despacio durante toda la guardia: 0,4 en SKGUA.sube y 0,5 al acabarla
     (SKGUA.azul: «es azul») · sigue subiendo durante la pelea de la pasarela: 0,8 en SKRUE.silencio (Brann colgando) · 1 en SKRUE.alba, cuando entra
     el rayo. Después se queda en 1 (es de día el resto del capítulo).
   lavaSK(t) → la altura de la lava en el tubo, en marcas (0…5; con decimales: sube sin saltos). 0,6 al llegar · 1 («la primera marca») en SKGUA.tubo ·
     3 («la tercera») en SKGUA.tercera · 5 (arriba del todo: la hora de abrir) en SKRUE.alba. Como la compuerta no llega a abrirse, se queda en 5. */
function baseTramosSK(C, t) { if (t <= C[0][0]) return C[0][1]; if (t >= C[C.length - 1][0]) return C[C.length - 1][1];
  let i = 0; while (t >= C[i + 1][0]) i++; const [a, va] = C[i], [b, vb] = C[i + 1]; return va + (vb - va) * (t - a) / (b - a); }
let ALBA_CACHE_SK = null, LAVA_CACHE_SK = null;
function albaSK(t) { if (!ALBA_CACHE_SK) ALBA_CACHE_SK = [[SKGUA.noche, 0], [SKGUA.sube, .4], [SKGUA.azul, .5], [SKRUE.silencio, .8], [SKRUE.alba, 1]]; return baseTramosSK(ALBA_CACHE_SK, t); }
function lavaSK(t) { if (!LAVA_CACHE_SK) LAVA_CACHE_SK = [[SKTPD.A, .6], [SKGUA.tubo, 1], [SKGUA.tercera, 3], [SKRUE.alba, 5]]; return baseTramosSK(LAVA_CACHE_SK, t); }
/* LA FILA QUE CAE (el truco del almacén, en la pelea de la pasarela). filaClacsSK() → [t0 … t5]: el instante del clac de cada uno de los seis trasgos de la
   fila, del primero (al que empuja SKI en SKRUE.empuja; cae en SKRUE.domino) al último, cada vez un poco más juntos. Acaban antes de SKRUE.mazazo. */
let FILA_CACHE_SK = null;
function filaClacsSK() { if (!FILA_CACHE_SK) { const a = SKRUE.domino, d = SKRUE.mazazo - a - .5; FILA_CACHE_SK = [0, 1, 2, 3, 4, 5].map(i => +(a + d * (1 - Math.pow(1 - i / 5, 1.3))).toFixed(3)); } return FILA_CACHE_SK; }
