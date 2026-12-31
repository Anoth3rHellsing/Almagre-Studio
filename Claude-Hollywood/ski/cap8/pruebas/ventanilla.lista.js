/* la lista de pruebas de pruebas/ventanilla.js: [rótulo, sitio, opciones de venPruebaSK, t]
   Los sitios (VEN_V_SK.SITIOS, coordenadas de la nave): huelga {ski [985, 1588], brusca [1125, 1548], pliego [892, 1500]}, mostrador {ski [1002, 1578], …},
   recolectora [1010, 1760] (dentro, con putDentro). En la vista 'dentro' todo va girado: xB = −x, zB = 1560 − z. */
const S = (x, z, o = {}) => [x, z, o];
const E = (n, i, v = 1.5) => Array.from({ length: 11 }, (_, k) => k < n ? 1 : k === i ? v : 0);
module.exports = [
  /* la ventanilla, desde la nave */
  ['ventanilla · general (final del cap. 7: nave 0)', 'ventanilla', { plano: 'general', nave: 0 }, 140],
  ['ventanilla · general (nave .45, de serie)', 'ventanilla', { plano: 'general' }, 140],
  ['ventanilla · huelga (sitios)', 'ventanilla', { plano: 'huelga', ski: [S(985, 1588, { dir: 1 })], brusca: [S(1125, 1548, { dir: -1 })], pliego: [S(892, 1500, { dir: 1 })], marcas: 1 }, 40],
  ['ventanilla · huelga (limpia)', 'ventanilla', { plano: 'huelga', ski: [S(985, 1588, { dir: 1 })], brusca: [S(1125, 1548, { dir: -1 })], pliego: [S(892, 1500, { dir: 1 })] }, 40],
  ['ventanilla · dos (SKI y la Recolectora, k .6)', 'ventanilla', { plano: 'dos', ski: [S(1002, 1578, { dir: 1 })], recolectora: [S(1060, 1760, { dir: -1 })] }, 152],
  ['ventanilla · mostrador', 'ventanilla', { plano: 'mostrador', ski: [S(1002, 1578, { dir: 1 })], pliego: [S(900, 1566, { dir: 1 })], brusca: [S(1128, 1500, { dir: -1 })], recolectora: [S(1060, 1760, { dir: -1 })] }, 160],
  ['ventanilla · picado del mostrador', 'ventanilla', { plano: 'picado', marcas: 1 }, 160],
  ['ventanilla · timbre', 'ventanilla', { plano: 'timbre' }, 133],
  ['ventanilla · timbre apretado (.8)', 'ventanilla', { plano: 'timbre', timbre: .8 }, 133],
  ['ventanilla · cartel y papel', 'ventanilla', { plano: 'cartel' }, 137],
  ['ventanilla · puerta cerrada', 'ventanilla', { plano: 'puerta' }, 139],
  ['ventanilla · puerta .5', 'ventanilla', { plano: 'puerta', puerta: .5 }, 140],
  ['ventanilla · puerta abierta (marcas)', 'ventanilla', { plano: 'puerta', puerta: 1, marcas: 1 }, 141],
  ['ventanilla · persiana .4 bajando', 'ventanilla', { plano: 'huelga', persiana: .4 }, 30],
  ['ventanilla · aterrizan (cap. 7, polvo)', 'ventanilla', { plano: 'general', nave: .2, polvo: 139.5, ski: [S(960, 1420, { dir: 1 })] }, 140],
  /* el contraplano, desde dentro */
  ['dentro · contra (SKI en la ventanilla)', 'dentro', { plano: 'contra', ski: [S(-1002, -18, { dir: -1 })] }, 152],
  ['dentro · por encima de la Recolectora', 'dentro', { plano: 'recolectora', ski: [S(-1002, -18, { dir: -1 })], recolectora: [S(-1060, -200, { dir: 1 })] }, 152],
  ['dentro · puerta abierta', 'dentro', { plano: 'contra', puerta: 1, ski: [S(-1002, -18, { dir: -1 })] }, 152],
  /* el pasillo de los frascos */
  ['pasillo · general (0 encendidos)', 'pasillo', { plano: 'general', encendidos: 0 }, 250],
  ['pasillo · general (5)', 'pasillo', { plano: 'general', encendidos: 5 }, 250],
  ['pasillo · diez (10: SKCOT.diez)', 'pasillo', { plano: 'diez', encendidos: 10 }, 300],
  ['pasillo · diez (11, con la oreja)', 'pasillo', { plano: 'diez', encendidos: 11 }, 482],
  ['pasillo · entrada (marcas, factura)', 'pasillo', { plano: 'entrada', encendidos: 3, ski: [S(118, 836, { dir: 1 })], pliego: [S(-20, 760)], brusca: [S(-90, 590)], marcas: 1 }, 215],
  ['pasillo · frasco 0 (encendiéndose, destello)', 'pasillo', { plano: 'frascos', frasco: 0, encendidos: E(0, 0, 1.5), ski: [S(118, 836, { dir: 1 })] }, 220],
  ['pasillo · frasco 4 (la caja del índice)', 'pasillo', { plano: 'frascos', frasco: 4, encendidos: 5, ski: [S(118, 1556, { dir: 1 })] }, 260],
  ['pasillo · frasco 6 (Bajamar)', 'pasillo', { plano: 'frascos', frasco: 6, encendidos: 7, ski: [S(118, 1916, { dir: 1 })] }, 270],
  ['pasillo · frasco 10 (la oreja)', 'pasillo', { plano: 'frascos', frasco: 10, encendidos: 11 }, 482],
  ['pasillo · travelling 2 → 3 (u .5)', 'pasillo', { plano: 'frascos', frasco: 2, plano2: 'frascos', frasco2: 3, u: .5, encendidos: 3 }, 240],
  ['pasillo · etiqueta 1', 'pasillo', { plano: 'etiquetas', frasco: 1, encendidos: 2 }, 230],
  ['pasillo · etiqueta 4 (caja)', 'pasillo', { plano: 'etiquetas', frasco: 4, encendidos: 5 }, 260],
  /* el fondo y el espejo */
  ['fondo · general (tapado)', 'fondo', { plano: 'general', encendidos: 11 }, 734],
  ['fondo · empuja (la Recolectora lo lleva)', 'fondo', { plano: 'empuja', encendidos: 11, recolectora: [S(-20, 2900, { dir: 1, k: 1, chistera: true })] }, 738],
  ['fondo · espejo (sábana .5, reflejo .3)', 'fondo', { plano: 'espejo', encendidos: 11, sabana: .5, reflejo: .3 }, 745],
  ['fondo · espejo (sábana 1, reflejo 1)', 'fondo', { plano: 'espejo', encendidos: 11, sabana: 1, reflejo: 1 }, 748],
  ['fondo · reflejo (de cerca)', 'fondo', { plano: 'reflejo', encendidos: 11, sabana: 1, reflejo: 1, marcas: 1 }, 748],
  ['fondo · general (destapado, SKI)', 'fondo', { plano: 'general', encendidos: 11, sabana: 1, reflejo: 1, ski: [S(40, 2700, { dir: 1 })] }, 749],
];
