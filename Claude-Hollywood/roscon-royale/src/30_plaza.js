/* =====================================================================
   ROSCÓN ROYALE · LA PLAZA MAYOR VESTIDA PARA ESTA PELÍCULA (lo comparten todas las escenas de la plaza)
   PZRR: las posiciones acordadas (PRODUCCION.md). plazaRR(t, o): drawPlaza con lo que cada día tiene encima:
     'gala'  (6 de enero, 16:30…17:05): guirnaldas, la mesa del roscón, el atril del bando, las sillitas, el caño con gas del Conde;
     'bis'   (6 de enero bis, 10:00): lo mismo, el roscón a medias y más duro, los primeros bandos;
     'ter'   (6 de enero ter, 10:00): más bandos, las cajoneras, la cuadrícula;
     'noche' (la noche del 6 ter, 23:40…0:01): todo lo de ter, de noche;
     'siete' (jueves 7, 10:00): la plaza limpia, guirnaldas, la mesa con lo que queda de roscón.
   El reloj de la torre va clavado a las 17:05 desde 'bis' (o.parado) con horaParadaRR(t).
   Lo que escriben otros módulos (rosconRR, bandoRR, cajoneraRR, rejillaSueloRR, sillaRR, fuenteNuevaCB) se llama con guarda.
   ===================================================================== */
/* la voz del Rey, provisional por si 10_rey.js todavía no existe (allí se define la buena) */
if (!MOODS.rey) MOODS.rey = { cps: 15, every: 2, pitch: 1.5, wave: 'triangle', vol: .045, dur: .06 };
if (!ALTO.rey) Object.assign(ALTO, { rey: 15, pazNina: 38 });   /* ídem: las alturas, para que cuTP encuadre bien aunque falte el sprite (vecTP dibuja a Teo en su lugar) */
const PZRR = { MESA: { x: -620, z: 640, r: 170, h: 78 }, ATRIL: { x: 470, z: 700 }, SILLITAS: { x: 1150, z: 620 }, CONGAS: { x: 300, z: 1000 }, TRONO: { x: 0, z: 1480 },
  PRETIL: { x0: -180, x1: 180, z: 770, h: 50 }, PIPA: { x: -420, z: 600 }, SEVERINO: { x: -330, z: 600 },
  /* las cajoneras del decreto cuarto: dos filas rectas a la izquierda (x −2140…−940: no llegan a la mesa del roscón), por orden alfabético */
  CAJONERAS: (() => { const L = [], abc = 'ABCDEFGHIJLMNOPRST'; for (let i = 0; i < 18; i++) L.push({ x: -2140 + (i % 9) * 150, z: i < 9 ? 760 : 500, letra: abc[i] }); return L; })(),
  /* dónde se pegan los bandos: [x, altura, z] (el pretil de la fuente por delante y los lados de la puerta del Ayuntamiento) */
  BANDOS: [[-62, 46, 786], [62, 46, 786], [-200, 190, 1796], [200, 190, 1796], [0, 250, 1797]] };   /* la placa de la fuente queda libre entre los dos del pretil; el quinto, en la puerta */
/* la hora que hay que pasarle a drawPlaza para que la torre marque las 17:05 clavadas (drawPlaza suma t a la hora) */
const horaParadaRR = t => 17 + 5 / 60 - t / 3600;
const DIA_RR = { gala: { hour: 16.6, night: 0, fiesta: true }, bis: { hour: 10, night: 0, fiesta: true }, ter: { hour: 10, night: 0, fiesta: false }, noche: { hour: 23.98, night: 1, fiesta: false }, siete: { hour: 10, night: 0, fiesta: true } };
/* el atril del bando: un pie de madera con el tablero inclinado y el bando encima */
function atrilRR(x, z) { const wood = [112, 74, 48], dark = [84, 54, 36];
  box3({ x0: x - 5, x1: x + 5, y0: -96, y1: 0, z0: z - 5, z1: z + 5 }, { front: dark, top: wood, left: dark, right: dark });
  box3({ x0: x - 22, x1: x + 22, y0: -4, y1: 0, z0: z - 16, z1: z + 16 }, { front: dark, top: wood, left: dark, right: dark });
  box3({ x0: x - 30, x1: x + 30, y0: -112, y1: -96, z0: z - 12, z1: z + 12 }, { front: wood, top: [236, 226, 200], left: dark, right: dark }); }
/* una sillita de niño (el juego de las sillas): asiento a 26 cm, respaldo a 52 */
function sillitaRR(x, z, col = [196, 60, 54]) { const d = [col[0] * .7, col[1] * .7, col[2] * .7];
  for (const [dx, dz] of [[-10, -10], [10, -10], [-10, 10], [10, 10]]) box3({ x0: x + dx - 2, x1: x + dx + 2, y0: -26, y1: 0, z0: z + dz - 2, z1: z + dz + 2 }, { front: d, top: d, left: d, right: d });
  box3({ x0: x - 13, x1: x + 13, y0: -30, y1: -26, z0: z - 13, z1: z + 13 }, { front: d, top: col, left: d, right: d });
  box3({ x0: x - 13, x1: x + 13, y0: -54, y1: -30, z0: z + 10, z1: z + 13 }, { front: col, top: col, left: d, right: d }); }
/* la mesa del roscón, por si rosconRR todavía no existe: un cilindro blanco con un anillo dorado */
function mesaRosconProvRR(put_, x, z, r, h) { put_(z - r, () => { const a = PJ(x - r, -h, z), b = PJ(x + r, -h, z), c = PJ(x, 0, z), s = PS(z); ctx.fillStyle = 'rgb(240,236,226)'; ctx.fillRect(a[0], a[1], b[0] - a[0], c[1] - a[1]);
  ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, a[1], (b[0] - a[0]) / 2, 34 * s, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgb(214,150,60)'; ctx.lineWidth = 26 * s; ctx.beginPath(); ctx.ellipse((a[0] + b[0]) / 2, a[1] - 8 * s, (b[0] - a[0]) * .36, 22 * s, 0, 0, TAU); ctx.stroke(); }); }
function plazaRR(t, o = {}) { const D = DIA_RR[o.dia] || DIA_RR.gala, dia = o.dia || 'gala', parado = o.parado ?? (dia !== 'gala' && dia !== 'siete'), N = o.night ?? D.night;
  const mesa = o.mesa ?? true, atril = o.atril ?? (dia === 'gala'), sillitas = o.sillitas ?? (dia === 'gala' || dia === 'siete');
  const cortes = o.cortes ?? ({ gala: 0, bis: .45, ter: .6, noche: .6, siete: .8 })[dia], decretos = o.decretos ?? ({ gala: 0, bis: 2, ter: 5, noche: 5, siete: 0 })[dia];
  const cajones = o.cajones ?? (dia === 'ter' || dia === 'noche' ? 1 : 0), rejilla = o.rejilla ?? (dia === 'ter' || dia === 'noche' ? 1 : 0);
  plazaSinHorizonteTP(t, { ren: 1, hour: parado ? horaParadaRR(t) : (o.hour ?? D.hour), night: N, lit: N ? (o.lit ?? .55) : 0, fiesta: o.fiesta ?? D.fiesta, water: 1, wet: o.wet, palomas: dia === 'gala' || dia === 'siete', kiosco: o.kiosco,
    fx: o.fx, items: (put_, tt) => {
      if (rejilla > 0 && typeof rejillaSueloRR === 'function') put_(1790, () => rejillaSueloRR(rejilla, { a: N ? .5 : .85 }));
      if (typeof fuenteNuevaCB === 'function') fuenteNuevaCB(t, put_, { llave: .3, gas: 0, conGas: true });
      if (mesa) { const M = PZRR.MESA; if (typeof rosconRR === 'function') rosconRR(t, put_, M.x, M.z, { cortes, duro: dia === 'gala' ? 0 : dia === 'bis' ? .5 : 1 }); else mesaRosconProvRR(put_, M.x, M.z, M.r, M.h); }
      if (atril) put_(PZRR.ATRIL.z - 16, () => { atrilRR(PZRR.ATRIL.x, PZRR.ATRIL.z); if (typeof bandoRR === 'function') bandoRR(PZRR.ATRIL.x, 112, PZRR.ATRIL.z - 13, .55, { cab: 'BANDO', n: 0 }); });
      if (sillitas) { const S = PZRR.SILLITAS, cols = [[196, 60, 54], [62, 120, 190], [232, 180, 60], [70, 160, 100]]; for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + .5, x = S.x + Math.cos(a) * 60, z = S.z + Math.sin(a) * 46; put_(z - 13, () => sillitaRR(x, z, cols[i])); } }
      if (decretos > 0 && typeof bandoRR === 'function') PZRR.BANDOS.slice(0, Math.ceil(decretos)).forEach(([x, y, z], i) => put_(z - 1, () => bandoRR(x, y, z, i < 2 ? .5 : 1, { cab: 'DECRETO', n: i + 1, despega: o.despega ?? 0 })));
      if (cajones > 0) PZRR.CAJONERAS.forEach((C, i) => { if (i / 18 >= cajones) return; if (typeof cajoneraRR === 'function') put_(C.z - 30, () => cajoneraRR(C.x, C.z, { letra: C.letra, ...(o.cajon ? o.cajon(C, i) : {}) }));
        else put_(C.z - 30, () => box3({ x0: C.x - 22, x1: C.x + 22, y0: -132, y1: 0, z0: C.z - 30, z1: C.z + 30 }, { front: [150, 154, 160], top: [176, 180, 186], left: [120, 124, 130], right: [120, 124, 130] })); });
      if (o.silla && typeof sillaRR === 'function') { if (typeof o.silla === 'function') o.silla(put_, tt); else sillaRR(t, put_, PZRR.TRONO.x, 0, PZRR.TRONO.z, { dir: 0, cojines: 3, noche: N > .5, ...o.silla }); }
      if (o.items) o.items(put_, tt); } }); }
