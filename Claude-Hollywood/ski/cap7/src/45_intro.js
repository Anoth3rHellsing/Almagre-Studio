/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK; su música, ../../src/31_cabecera_musica.js: sonCabeceraSK, que llama
   65_musica.js) con el título de este capítulo y su letra pequeña. Los tiempos salen de las marcas de SKINT (07_dialogos.js).
   EL FUNDIDO casa con la forja: detrás del iris se dibuja scenePagasSK, que antes de SKTPD.A tiene que pintar ya su primer cuadro (el del final del
   capítulo 6: piedra negra, luz roja, y la silueta con cuernos, de espaldas); en SKINT.END el iris está abierto del todo y el corte es el mismo cuadro.
   Mientras scenePagasSK no exista, detrás del iris va el túnel de mundos.
   ===================================================================== */
const INT_OPC_SK = { numero: 7, capitulo: 'La Compañía Gris', nota: '* Este trimestre no hay partida para disculpas.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof scenePagasSK === 'function') scenePagasSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
