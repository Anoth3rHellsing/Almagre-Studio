/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» · LA CABECERA (SKINT)
   La cabecera de la serie (../../src/40_cabecera.js: cabeceraSK; su música, ../../src/31_cabecera_musica.js: sonCabeceraSK, que llamará
   65_musica.js con INT_OPC_SK) con el rótulo ESPECIAL en lugar del número y la nota «* Este capítulo no consta.». Los tiempos salen de las
   marcas de SKINT (07_dialogos.js).
   EL RÓTULO: cabeceraSK talla en la losa `${o.numero} · ${o.capitulo}`: el número se mete en el texto tal cual, así que admite una palabra
   (numero: 'ESPECIAL' → «ESPECIAL · EL HOMBRE DE LA ESPADA BARATA»; la letra se achica sola para que quepa en la losa).
   EL FUNDIDO casa con las ruinas: detrás del iris se dibuja sceneRuinasSK clavada en su primer cuadro (el vestíbulo sin techo
   de la torre, al sol, sin nadie); en SKINT.END el iris está abierto del todo y el corte es el mismo cuadro. Mientras esa escena
   no exista, el túnel de mundos de la serie.
   ===================================================================== */
const INT_OPC_SK = { numero: 'ESPECIAL', capitulo: 'El hombre de la espada barata', nota: '* Este capítulo no consta.',
  marcas: Object.fromEntries(Object.entries(SKINT).filter(([k]) => k !== 'A' && k !== 'END').map(([k, v]) => [k, v - SKINT.A]).concat([['fin', SKINT.END - SKINT.A]])),
  destino: t => { if (typeof sceneRuinasSK === 'function') sceneRuinasSK(Math.min(t, SKINT.END)); else if (typeof tunelMundosSK === 'function') tunelMundosSK(t, SKINT.END); } };
function sceneIntroSK(t) { T_TP = t; SHX = 0; SHY = 0; cabeceraSK(t, SKINT.A, INT_OPC_SK); }
