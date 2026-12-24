/* =====================================================================
   SKI · CAPÍTULO 12 «EL ANTERIOR» · LA INTRO (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK) con el título de este capítulo. Los tiempos salen de las marcas de SKINT.
   EL FUNDIDO casa con la caída: detrás del iris se dibuja scenePrestadaSK clavada en su primer cuadro (la caja sola bajo su luz; SKI cae un segundo después).
   ===================================================================== */
const INT_OPC_SK = { numero: 12, capitulo: 'El anterior', nota: '* Se ruega paciencia.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof scenePrestadaSK === 'function') scenePrestadaSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
