/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK; su música, ../../src/31_cabecera_musica.js: sonCabeceraSK, que llama
   65_musica.js) con el título de este capítulo y su letra pequeña. Los tiempos salen de las marcas de SKINT (07_dialogos.js).
   EL FUNDIDO casa con la ventanilla: detrás del iris se dibuja sceneHuelgaSK, que antes de SKHUE.A tiene que pintar ya su primer cuadro (el del final del
   capítulo 7: el almacén, la ventanilla con la persiana subida, el cartel PEDIDOS · ABIERTO y el timbre); en SKINT.END el iris está abierto del todo y
   el corte es el mismo cuadro. Mientras sceneHuelgaSK no exista, detrás del iris va el túnel de mundos.
   ===================================================================== */
const INT_OPC_SK = { numero: 8, capitulo: 'La factura', nota: '* Guardar cuesta. Hay que quitar el polvo.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneHuelgaSK === 'function') sceneHuelgaSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
