/* =====================================================================
   SKI · CAPÍTULO 6 «PAGA DOBLE» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK; su música, ../../src/31_cabecera_musica.js: sonCabeceraSK, que llama
   65_musica.js) con el título de este capítulo y su letra pequeña. Los tiempos salen de las marcas de SKINT (07_dialogos.js).
   EL FUNDIDO casa con la alfombra: detrás del iris se dibuja sceneGrandeSK, que antes de SKGRA.A tiene que pintar ya su primer cuadro (el del final del
   capítulo 5: cayendo sobre la lana, con la cara de porcelana arriba); en SKINT.END el iris está abierto del todo y el corte es el mismo cuadro.
   Mientras sceneGrandeSK no exista, detrás del iris va el túnel de mundos.
   ===================================================================== */
const INT_OPC_SK = { numero: 6, capitulo: 'Paga doble', nota: '* El doble de una cantidad desconocida.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneGrandeSK === 'function') sceneGrandeSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
