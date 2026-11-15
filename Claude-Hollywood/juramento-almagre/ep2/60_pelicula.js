/* =====================================================================
   EL JURAMENTO ROTO · II · LA DEUDA DE CERA · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  nino: { cps: 22, every: 2, pitch: 1.4, wave: 'square', vol: .04, dur: .045, glide: 1.12 },
  grave: { cps: 16, every: 2, pitch: .86, wave: 'triangle', vol: .05, dur: .06 },
});
const FN = { FILM: [C2.END, F2.A], END: F2.END };
const PV = { flame: 'verdin', scarf: 'verdin' };
const DLG = [
  /* el cine */
  { t: 7.6, who: 'tito', txt: 'Me he atado un hilo rojo. Como ellos.', face: { happy: true }, hold: .2 },
  { t: 10.8, who: 'pipa', txt: '¿Y si se aprieta con la luna?', face: {}, hold: .2 },
  { t: 13.4, who: 'tito', mood: 'miedo', txt: '...¿Se aprieta?', face: { wide: true }, hold: 0 },
  { t: C2.SHH, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .2 },
  /* la celda */
  { t: 44.4, who: 'lucio', mood: 'grave', txt: 'Ah...', face: { hurt: true, thread: true }, hold: .2 },
  { t: 46.0, who: 'lucio', txt: 'El hilo.', face: { sad: true, thread: true }, hold: .4 },
  { t: 48.0, who: 'lucio', txt: 'Un juramento de cera... sigue vivo.', face: { sad: true, thread: true }, hold: .4 },
  { t: 52.4, who: 'lucio', mood: 'grave', txt: 'Claro. Ya me acuerdo de aquel libro.', face: { smirk: true, thread: true }, hold: .8 },
  /* la torre */
  { t: TM.MUR, who: 'pabilo', mood: 'prisa', txt: '¡Muralla!', face: PV, hold: .2 },
  { t: 64.4, who: 'ofelia', mood: 'prisa', txt: '¡Pábilo!', face: { wide: true }, hold: .2 },
  { t: 68.4, who: 'ofelia', txt: 'Esto lo he visto en los libros de mi familia.', face: { wide: true }, hold: .1 },
  { t: 72.0, who: 'ofelia', txt: 'Es un juramento de cera.', face: {}, hold: 0 },
  { t: 74.6, who: 'ofelia', txt: 'Y con la luna llena... se aprieta.', face: { sad: true }, hold: .2 },
  { t: 77.6, who: 'pabilo', txt: 'Lo juré de niño. Con Candela... y con Lucio.', face: { ...PV, sad: true, thread: true }, hold: .4 },
  /* Candela */
  { t: HB.ALUMBRA, who: 'candela', mood: 'prisa', txt: '¡Alumbra!', face: { thread: true }, hold: 0 },
  { t: HB.SAY, who: 'candela', txt: 'Sé a quién buscar.', face: { angry: true, thread: true }, hold: .4 },
  /* la carta */
  { t: 97.0, who: 'candela', txt: 'Pábilo.', face: { thread: true, fk: .55 }, hold: .2 },
  { t: 99.4, who: 'candela', txt: 'Sé que no fuiste tú.', face: { thread: true, fk: .55 }, hold: .2 },
  { t: 102.6, who: 'pabilo', txt: 'Lo supiste tarde.', face: { ...PV, sad: true }, hold: .4 },
  { t: 113.4, who: 'ofelia', txt: 'Venid conmigo.', face: {}, hold: 0 },
  { t: 115.4, who: 'ofelia', txt: 'Los dos.', face: {}, hold: .4 },
  /* la Casa Lacre */
  { t: 126.0, who: 'ofelia', txt: 'Mi familia guarda libros que nadie quiere leer.', face: {}, hold: .2 },
  { t: 140.8, who: 'candela', mood: 'miedo', txt: '¿Apagarse para siempre?', face: { wide: true }, hold: .1 },
  { t: 143.0, who: 'pabilo', txt: 'Perdonar.', face: { ...PV, sad: true }, hold: 0 },
  { t: 145.0, who: 'pabilo', txt: 'Es lo único que juré no hacer.', face: { ...PV, sad: true }, hold: .6 },
  /* la fuga */
  { t: FG.C1, who: 'lucio', mood: 'prisa', txt: '¡Chispazo!', face: { angry: true }, hold: 0 },
  { t: FG.ALTO, who: 'apagador', mood: 'prisa', txt: '¡Alto!', face: { wide: true }, hold: 0 },
  { t: FG.C2, who: 'lucio', mood: 'prisa', txt: '¡Chispazo!', face: { angry: true }, hold: .2 },
  { t: 165.0, who: 'lucio', mood: 'grave', txt: 'Si uno se apaga, los otros quedan libres.', face: { lidded: true, thread: true }, hold: .2 },
  { t: 169.0, who: 'lucio', mood: 'grave', txt: 'Y yo no pienso ser el que se apague.', face: { smirk: true, thread: true }, hold: .4 },
  /* la orilla */
  { t: 184.0, who: 'ofelia', txt: 'Antes te miraba desde aquí.', face: {}, hold: .2 },
  { t: 187.0, who: 'pabilo', txt: 'Lo sé.', face: PV, hold: .4 },
  { t: 189.6, who: 'ofelia', txt: '...¿Lo sabías?', face: { wide: true }, hold: 0 },
  { t: 191.8, who: 'pabilo', txt: 'Desde el primer día.', face: { ...PV, happy: true }, hold: .2 },
  { t: 194.4, who: 'ofelia', txt: 'No lo hagas por ellos. Hazlo por ti.', face: { happy: true }, hold: .4 },
  /* el porche */
  { t: PO.ALUMBRA, who: 'candela', mood: 'prisa', txt: '¡Alumbra!', face: { thread: true }, hold: .2 },
  { t: 224.0, who: 'lucio', mood: 'grave', txt: 'Llegáis tarde.', face: { lidded: true, thread: true }, hold: 0 },
  { t: 226.0, who: 'lucio', mood: 'grave', txt: 'Como siempre.', face: { smirk: true, thread: true }, hold: .4 },
  { t: DT.C1, who: 'candela', mood: 'prisa', txt: '¡Chispazo!', face: { angry: true, thread: true }, hold: 0 },
  { t: DT.LAUGH, who: 'lucio', txt: '¿No lo sabíais? El hilo devuelve cada golpe.', face: { smirk: true, thread: true }, hold: .1 },
  { t: DT.SU, who: 'pabilo', mood: 'prisa', txt: '¡Suelta!', face: { ...PV, angry: true }, hold: .2 },
  { t: DT.UP, who: 'lucio', mood: 'grave', txt: 'Uno de los tres tiene que pagar.', face: { angry: true, thread: true }, hold: .1 },
  { t: DT.SO, who: 'lucio', mood: 'grave', txt: '¡Soplo Negro!', face: { angry: true, flame: 'negro' }, hold: .4 },
  /* la elección */
  { t: 262.0, who: 'candela', txt: 'Pábilo...', face: { sad: true, thread: true }, hold: 0 },
  { t: 263.6, who: 'candela', txt: 'Perdóname.', face: { sad: true, tears: true, thread: true }, hold: .4 },
  { t: EL.LU, who: 'lucio', mood: 'grave', txt: 'Perdónanos. Demuéstrame que eres mejor que yo.', face: { smirk: true, thread: true }, hold: .2 },
  { t: EL.YES, who: 'pabilo', txt: 'Te perdono, Candela.', face: { ...PV, happy: true }, hold: .8 },
  { t: EL.NO, who: 'pabilo', txt: 'A ti, no.', face: { ...PV, angry: true, thread: true }, hold: .4 },
  { t: 279.6, who: 'ofelia', txt: 'No vas a cargarla tú solo.', face: { happy: true }, hold: .4 },
  { t: EL.BYE, who: 'lucio', mood: 'grave', txt: 'Esto no se ha acabado.', face: { angry: true, thread: true }, hold: .2 },
  /* epílogo */
  { t: EI.SAY1, who: 'lucio', mood: 'grave', txt: 'Una deuda de cera...', face: { lidded: true, thread: true }, hold: 0 },
  { t: EI.SAY2, who: 'lucio', mood: 'grave', txt: '...siempre encuentra quién la pague.', face: { smirk: true, thread: true }, hold: .6 },
  /* las luces */
  { t: 325.6, who: 'tito', txt: 'Yo me lo quito. Por si acaso.', face: { wide: true }, hold: .2 },
  { t: 328.8, who: 'pipa', mood: 'prisa', txt: '¡Jajaja!', face: { happy: true }, hold: .2 },
  { t: 331.2, who: 'valeria', txt: '¿Y Ofelia? ¿Se queda con Pábilo?', face: { happy: true }, hold: .4 },
  { t: F2.MAYOR + 1.4, who: 'prospero', mood: 'prisa', txt: '¡El sábado, la última función!', face: { happy: true, sash: true }, hold: .4 },
];
const LABELS = [{ t0: .6, t1: 4.4, big: '19:30', small: 'SÁBADO · LA SEGUNDA FUNCIÓN', col: '#ffd84a' }];
const ROTULOS = [[37.4, 41.4, 'TORRE DE LOS APAGADORES', 'luna llena'], [124.4, 128.0, 'CASA LACRE', 'al norte del lago'], [198.4, 202.4, 'LA MISMA LUNA', 'tres caminos'], [208.4, 212.0, 'VELILLA', 'el porche, años después']];
const SEQ = [
  [0, t => sceneCine2(t)], [P2.A, t => scenePrologo2(t), 'cut'], [CL.A, t => sceneCelda(t), 'fade'], [TM.A, t => sceneTorreLuna(t), 'fade'], [HB.A, t => sceneSinLuz(t), 'fade'],
  [NV.A, t => scenePatioCarta(t), 'fade'], [LC.A, t => sceneLacre(t), 'fade'], [FG.A, t => sceneFuga(t), 'fade'], [OR.A, t => sceneOrilla(t), 'fade'], [TRI.A, t => sceneTriptico(t), 'fade'],
  [PO.A, t => scenePorche2(t), 'fade'], [DT.A, t => sceneDuelo3(t), 'cut'], [EL.A, t => sceneEleccion(t), 'cut'], [EI.A, t => sceneEpilogo2(t), 'fade'], [CO2.A, t => sceneContinuara2(t), 'fade'], [F2.A, t => sceneCine2Final(t), 'cut'],
];
const speakerY = d => POS[d.who] ?? 0;
const enPeli = t => t >= FN.FILM[0] && t < FN.FILM[1];
const FILM = {
  DUR: FN.END,
  CHAPTERS: [[0, 'La segunda función'], [P2.A, 'La Deuda de Cera'], [CL.A, 'La celda'], [TM.A, 'La luna llena'], [HB.A, 'Sin luz'], [NV.A, 'La carta'], [LC.A, 'La Casa Lacre'], [FG.A, 'La fuga'],
    [OR.A, 'La orilla'], [TRI.A, 'Tres caminos'], [PO.A, 'Velilla'], [DT.A, 'El duelo a tres bandas'], [EL.A, 'La elección'], [EI.A, 'La deuda'], [CO2.A, 'Continuará'], [F2.A, 'Las luces']],
  fonts: ['700 20px "Cinzel"', '400 20px "Cinzel"', '20px "Bebas Neue"', '700 20px "Caveat"', '20px "Space Mono"', '700 20px "Space Mono"'],
  load: [['Abriendo el Teatro Principal…', () => teatroPaint()], ['Colgando la pantalla…', () => cinePaint()], ['Llenando el Lago Pabilero…', () => lagoPaint()], ['Encendiendo el farol de Velilla…', () => porchePaint()],
    ['Empedrando el patio de Cirial…', () => patioPaint()], ['Abriendo la Casa Lacre…', () => salonPaint()], ['Subiendo a la torre…', () => torrePaint()], ['Cerrando la celda…', () => celdaPaint()], ['Cruzando el páramo…', () => paramoPaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsJ2(), audioInit: () => filmAudioInitJ(), beds: (t, n) => filmBedsJ2(t, n), fade: t => 1 - sm((t - (FN.END - 2.6)) / 2.6),
  draw(t) {
    JT = t; POS = {};
    drawSeq(t);
    if (enPeli(t)) { cineBandas(t, 1); for (const R of ROTULOS) rotuloPeli(t, R); }
    fadeTo('#000', 1 - sm(t / 1.6));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
