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
  destino: t => { const Dc = INT_DESTINO_SK; if (Dc && Dc.w === cv.width && Dc.h === cv.height) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(Dc.c, 0, 0); ctx.restore(); T0(); }
    else if (typeof sceneGrandeSK === 'function') sceneGrandeSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
/* EL PRIMER CUADRO DE SKGRA, HORNEADO (integración): detrás del iris, sceneGrandeSK pinta siempre el mismo cuadro (fija t en SKGRA.A), pero pintado
   dentro del recorte redondo del iris costaba ~35 ms por cuadro en CPU (16,0–16,8). Se hornea en la carga, al tamaño del lienzo; si el lienzo cambia
   de tamaño, se vuelve a pintar en directo como antes. */
let INT_DESTINO_SK = null;
function intDestinoPintaSK() { INT_DESTINO_SK = null; if (typeof sceneGrandeSK !== 'function' || !cv.width) return; const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
  const pos = POS; POS = {}; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); try { sceneGrandeSK(SKGRA.A); } finally { ctx.restore(); T0(); POS = pos; }
  c.getContext('2d').drawImage(cv, 0, 0); INT_DESTINO_SK = { c, w: c.width, h: c.height }; }
LOAD_SK.push(['La alfombra…', intDestinoPintaSK]);
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
