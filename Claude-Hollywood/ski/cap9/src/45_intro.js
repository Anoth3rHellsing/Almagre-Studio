/* =====================================================================
   SKI · CAPÍTULO 9 «EL MUNDO CALLADO» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK) con el título de este capítulo. Los tiempos salen de las marcas de SKINT.
   EL FUNDIDO casa con la caída: detrás del iris se dibuja sceneAvisoSK clavada en su primer cuadro (el túnel de mundos).
   ===================================================================== */
const INT_OPC_SK = { numero: 9, capitulo: 'El mundo callado', nota: '* Se ruega silencio. Se ruega muchísimo.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneAvisoSK === 'function') sceneAvisoSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
