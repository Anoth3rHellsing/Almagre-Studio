/* =====================================================================
   SKI · CAPÍTULO 2 «PRIMER CONTRATO» · LA INTRO (SKINT) · agente INTRO
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK; su música, ../../src/31_cabecera_musica.js: sonCabeceraSK, que llama
   65_musica.js) con el título de este capítulo y su letra pequeña. Los tiempos salen de las marcas de SKINT (07_dialogos.js).
   EL FUNDIDO casa con el Aterrizaje: detrás del iris se dibuja sceneAterrizajeSK, que antes de SKATE.tunel ya pinta su túnel (quieto)
   con SKI y Brusca dando vueltas; en SKINT.END el iris está abierto del todo y el corte es el mismo cuadro.
   ===================================================================== */
const INT_OPC_SK = { numero: 2, capitulo: 'Primer contrato', nota: '* Letra pequeña: véase la cláusula 14.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneAterrizajeSK === 'function') sceneAterrizajeSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
