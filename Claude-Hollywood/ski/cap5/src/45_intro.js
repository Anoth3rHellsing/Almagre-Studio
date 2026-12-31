/* =====================================================================
   SKI · CAPÍTULO 5 «LOS HUECOS» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK; su música, ../../src/31_cabecera_musica.js: sonCabeceraSK, que llama
   65_musica.js) con el título de este capítulo y su letra pequeña. Los tiempos salen de las marcas de SKINT (07_dialogos.js).
   EL FUNDIDO casa con el pasillo: detrás del iris se dibuja sceneInventarioSK, que antes de SKINV.A ya pinta su primer cuadro (SKI de pie en el pasillo,
   con la huella DENEGADO recién puesta, y Brusca y Pliego detrás, quietos); en SKINT.END el iris está abierto del todo y el corte es el mismo cuadro.
   ===================================================================== */
const INT_OPC_SK = { numero: 5, capitulo: 'Los Huecos', nota: '* Cerrado por inventario. Disculpen las molestias.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneInventarioSK === 'function') sceneInventarioSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
