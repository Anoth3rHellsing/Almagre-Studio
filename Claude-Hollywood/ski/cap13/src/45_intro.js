/* =====================================================================
   SKI · CAPÍTULO 13 «EL DESAGÜE» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK) con el título de este capítulo. Los tiempos salen de las marcas de SKINT.
   EL FUNDIDO casa con el almacén: detrás del iris se dibuja sceneConfianzaSK clavada en su primer cuadro.
   ===================================================================== */
const INT_OPC_SK = { numero: 13, capitulo: 'El desagüe', nota: '* No tire de la cadena.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneConfianzaSK === 'function') sceneConfianzaSK(SKINT.END); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
