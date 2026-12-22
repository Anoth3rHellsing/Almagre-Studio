/* =====================================================================
   SKI · CAPÍTULO 9 «EL MUNDO CALLADO» (primero de la segunda temporada) · LO QUE COMPARTEN LOS MÓDULOS DEL CAPÍTULO
   LOAD_SK: las cargas de este capítulo (cada módulo hace LOAD_SK.push(['Pintando…', () => {…}])).
   POS[who]: la y en pantalla de la cabeza de quien habla, para que su bocadillo vaya arriba o abajo (lo rellena cada escena).
   SKK: los sitios acordados entre escenas (los completa la integración con lo que digan los informes).
   Las marcas (SKTRA, SKLUN, SKNAN…) se leen dentro de las funciones: 07_dialogos.js se carga después de este archivo.
   El detector del capítulo para los módulos comunes de ../../src es  typeof SKLUN !== 'undefined'.
   ===================================================================== */
const LOAD_SK = [];
let POS = {}, T_TP = 0;
const SKK = {};
/* la voz con la que Grímr cuenta para sí (cps: igual que CPS de dialogos.py) */
if (!MOODS.cuenta) MOODS.cuenta = { cps: 18, every: 3, pitch: .5, wave: 'triangle', vol: .022, dur: .09, glide: .96 };
/* LA CONTINUIDAD DE SKI: las opciones de skiSK que no dependen del plano sino del momento de la película. Todas las escenas pintan a SKI con
   { ...skiEstadoSK(t), anim, dir, luz… }: la máscara (sin casco), Ganga templada, los once parches de la primera temporada y, desde SKLUN.clac, LA
   GARGANTA (`garganta`; `gargantaU` 0…1 es cuánto se ha cerrado el éter: empieza en SKNAN.contraluz y termina en SKMIN.hola).
   `zapatilla`: la zapatilla de fieltro del pie DERECHO (el de éter, sin sello), desde SKPTA.calza hasta que sale de Sordina (SKPUM.A).
   `libro`: lleva el paquete bajo el brazo izquierdo · `pizarra`: lleva la pizarrita (la deja en la butaca en SKLUN.deja; Fa se la devuelve en SKMIN.regalo). */
const PARCHES_T1_SK = ['pecho', 'brazo', 'hombro', 'manoD', 'indiceD', 'pieI', 'hombroD', 'antebrazoD', 'piernaD', 'orejaI'];
function skiEstadoSK(t, extra) {
  const gar = t >= SKLUN.clac, q = { casco: false, espada: 'ganga', templada: true, parches: PARCHES_T1_SK.concat(gar ? ['garganta'] : []),
    piernaU: 1, humea: 0, orejaU: 1, bolsas: 0, burbuja: 0, agua: false, relieve: 0,
    zapatilla: t >= SKPTA.calza + 2.4 && t < SKPUM.A, libro: t >= SKPTA.A && t < SKCRO.tiende, pizarra: (t >= SKPTA.pizarra && t < SKLUN.deja) || t >= SKMIN.dedos };
  if (gar) q.gargantaU = Math.round(Math.max(0, Math.min(1, (t - SKNAN.contraluz) / (SKMIN.hola - SKNAN.contraluz))) * 16) / 16;
  return extra ? { ...q, ...extra } : q;
}
/* LOS LATIDOS. Grímr cuenta el corazón de SKI. latidosSK() → los segundos de cada latido en los dos momentos en que se oye contar (escena 4 y final).
   latidoSK(t) → 0…1, el golpe del latido (sube de golpe y baja en 0,35 s) para lo que se tenga que mover con él. LATIDO_SK: el periodo, en segundos. */
const LATIDO_SK = 1.32; let LATIDOS_CACHE_SK = null;
function latidosSK() {
  if (!LATIDOS_CACHE_SK) { const L = []; for (const [a, z] of [[SKTRA.cuenta, SKTRA.cuentaE], [SKTRA.cuenta2, SKTRA.cuenta2E]]) for (let t = a; t < z; t += 1.2) L.push(t);
    for (let t = SKPUM.pum1; t < SKFIN.creditos + 3; t += LATIDO_SK) L.push(t); LATIDOS_CACHE_SK = L; }
  return LATIDOS_CACHE_SK; }
function latidoSK(t) { let u = 0; for (const b of latidosSK()) if (t >= b && t < b + .35) u = Math.max(u, 1 - (t - b) / .35); return u; }
/* EL SILENCIO. silencioSK(t) → true entre SKPTA.cierra y SKCRO.escapa (ni música ni golpes: solo fieltro, aliento y el ronquido).
   ronquidoSK(t) → 0…1, la respiración de la Directora (7 s por ciclo; sube al aspirar), y mueve el techo de toda la ciudad. Se para en SKCRO.parado y
   vuelve en SKNAN.ronca. despiertaSK(t) → la Directora tiene los ojos abiertos. */
function silencioSK(t) { return t >= SKPTA.cierra && t < SKCRO.escapa; }
function despiertaSK(t) { return t >= SKCRO.parado && t < SKNAN.luna2 + 1; }
function ronquidoSK(t) { return despiertaSK(t) ? 0 : .5 - .5 * Math.cos((t % 7) / 7 * 2 * Math.PI); }
/* LO QUE DICEN LOS CARTELES Y LA PIZARRITA (no son bocadillos: están en el decorado). Cada uno: [desde, hasta, texto]. Quien los dibuja los lee de aquí. */
let CARTELES_CACHE_SK = null, PIZARRA_CACHE_SK = null;
function cartelesSK() { const P = SKPTA, T = SKTRA, C = SKCRO, M = SKMIN;
  return CARTELES_CACHE_SK || (CARTELES_CACHE_SK = { bienvenido: [P.bienvenido, P.shhh, 'BIENVENIDO'], shhh: [P.shhh, P.END, 'SHHH'], ronc: [T.ronca, T.semaforo, 'RONC'], semaforo: [T.semaforo, T.llena, 'SHHH'],
    no: [T.no, T.alivio, 'NO'], gracias: [C.gracias, C.multa, 'GRACIAS'], multa: [C.multa, C.pagina, 'MULTA: 40 AÑOS. SE PAGA EN SILENCIO.'], shhhs: [M.shhhs, M.jefa, 'SHHH'],
    multa2: [M.tacha, M.sello, '1 MINUTO. DE ÉL.'], pagado: [M.sello, M.columna, 'PAGADO'] }); }
function pizarraSK() { const P = SKPTA, T = SKTRA, C = SKCRO;
  return PIZARRA_CACHE_SK || (PIZARRA_CACHE_SK = [[P.escribe, T.A, '(garabato)'], [T.llena, T.taberna, '(garabatos)'], [T.quecuentas, T.borra, '¿QUÉ CUENTAS?'], [C.cantan, C.ya, 'CANTAN.'], [C.ya, C.tiende, 'CANTAN. YA.'], [SKMIN.regalo, 1e9, '(una nota)']]); }
