/* =====================================================================
   FRECUENCIA MEDIALUNA · la película: diálogos, rótulos, montaje
   ===================================================================== */
const DLG = [
  /* la cabina */
  { t: 27.0, who: 'lola', mood: 'prisa', txt: '¡Holiii, Rejilla! Son las doce en punto y esto es Radio Chicle.', face: { happy: true, phones: true }, hold: .3 },
  { t: 31.8, who: 'lola', mood: 'prisa', txt: 'La única emisora que no te habla del mercado. De nada.', face: { happy: true, phones: true }, hold: .4 },
  { t: 44.4, who: 'lola', mood: 'prisa', txt: 'Las líneas están abiertas, ¿eh? Pídanme lo que sea. Literal.', face: { sing: true, phones: true }, hold: .2 },
  { t: 51.0, who: 'lola', txt: '...Bueno. Seguro que están todos dormidos.', face: { happy: true, phones: true }, hold: .6 },
  { t: 55.4, who: 'becario', txt: 'Señorita Frecuencia. Reestructuración.', face: {}, hold: .4 },
  { t: 58.4, who: 'becario', txt: 'La emisora cierra esta noche. Nadie la escucha.', face: {}, hold: .4 },
  { t: 61.8, who: 'becario', txt: 'Desde mañana, esta frecuencia dará cotizaciones. Veinticuatro horas.', face: {}, hold: .3 },
  { t: 66.2, who: 'lola', txt: '¿Y... mis oyentes?', face: { sad: true, phones: true }, hold: .4 },
  { t: 68.0, who: 'becario', txt: 'Cero, señorita.', face: {}, hold: .9 },
  { t: 77.2, who: 'lola', mood: 'sueno', txt: 'Esto ha sido Radio Chicle. Gracias por... escuchar. Por si acaso.', face: { sad: true }, hold: .4 },
  /* el autobús */
  { t: 128.4, who: 'lola', mood: 'sueno', txt: '...¿Hay alguien?', face: { sad: true }, hold: 1.0 },
  /* Almagre al amanecer */
  { t: 147.0, who: 'lola', txt: '¿Almagre? Ni idea de dónde está esto.', face: { wide: true }, hold: .4 },
  { t: 150.6, who: 'lola', txt: 'Bueno. Por lo menos aquí hay color.', face: { happy: true }, hold: .6 },
  { t: 164.0, who: 'lola', txt: 'Hola, preciosa. ¿También te tiraron?', face: { happy: true }, hold: .8 },
  /* el hotel */
  { t: 170.2, who: 'paz', txt: '¡Buenas! Bienvenida al Medialuna, mija.', face: { happy: true }, hold: .4 },
  { t: 173.4, who: 'lola', txt: 'Hola. Necesito una habitación. Pero tengo... cero dólares.', face: { sad: true }, hold: .3 },
  { t: 178.2, who: 'lola', txt: 'Y una radio rota. Bueno, dos. Contándome a mí.', face: { sad: true }, hold: .6 },
  { t: 182.6, who: 'paz', mood: 'prisa', txt: '¿De radio? ¡Ay, mija!', face: { wide: true }, hold: .3 },
  { t: 185.4, who: 'paz', txt: 'Yo de niña escuchaba radionovelas debajo de las sábanas.', face: { happy: true }, hold: .3 },
  { t: 190.2, who: 'paz', txt: 'Habitación siete. Pagas cuando puedas.', face: { happy: true }, hold: .3 },
  { t: 193.6, who: 'paz', txt: 'Aquí nadie se queda en la calle.', face: { happy: true }, hold: .8 },
  { t: 197.0, who: 'lola', txt: '...Literal, me voy a poner a llorar.', face: { happy: true, tears: true }, hold: .6 },
  { t: 200.4, who: 'paz', txt: 'Llora arriba, mija. Que hay pañuelos. Y tila.', face: { happy: true }, hold: .8 },
  /* el tejado */
  { t: 222.6, who: 'paz', txt: 'Tila. Para los nervios.', face: { happy: true }, hold: .3 },
  { t: 225.0, who: 'lola', txt: 'Gracias, Doña Paz. Ya casi.', face: { happy: true }, hold: .5 },
  { t: 233.6, who: 'lola', txt: 'Lista. Creo.', face: { happy: true }, hold: .3 },
  { t: 235.0, who: 'paz', txt: 'Bajo a escucharte, ¿eh?', face: { happy: true }, hold: .6 },
  { t: 240.4, who: 'lola', txt: 'Hola... ¿Almagre?', face: { phones: true }, hold: .6 },
  { t: 243.2, who: 'lola', txt: 'Esto es Radio Medialuna. En el 88.8. Desde un tejado.', face: { phones: true }, hold: .8 },
  { t: 253.4, who: 'paz', txt: 'Te escucho, mija. Ponme algo bonito.', face: { happy: true, tears: true }, hold: .4 },
  { t: 257.0, who: 'lola', mood: 'prisa', txt: '¡Una oyente! ¡Literal, una! ¡Hola, Doña Paz!', face: { happy: true, tears: true, phones: true }, hold: .4 },
  { t: 261.0, who: 'lola', txt: 'Esta va para ti.', face: { happy: true, phones: true }, hold: .6 },
  /* Almagre escucha */
  { t: 276.0, who: 'teo', mood: 'prisa', txt: '¿Qué suena? ¡Me encanta!', face: { happy: true, clogs: true }, hold: .5 },
  { t: 279.0, who: 'ivan', txt: 'Radio Medialuna. El 88.8.', face: { happy: true }, hold: .8 },
  { t: 293.4, who: 'lola', mood: 'prisa', txt: '¡Holiii, Almagre! Radio Medialuna, desde el tejado del mejor hotel del mundo.', face: { happy: true, phones: true }, hold: .3 },
  { t: 299.8, who: 'lola', mood: 'prisa', txt: 'Con la mejor recepcionista del mundo, también.', face: { happy: true, phones: true }, hold: .6 },
  { t: 309.6, who: 'paz', mood: 'prisa', txt: '¡Completo! ¡Por primera vez en veinte años!', face: { happy: true }, hold: .8 },
  /* la noche del 88.8 */
  { t: 328.4, who: 'lola', txt: 'Buenas noches, Almagre. Hoy somos...', face: { happy: true, phones: true }, hold: .2 },
  { t: 334.2, who: 'lola', txt: 'Esta va para Doña Paz. Que me abrió la puerta cuando yo no tenía ni frecuencia.', face: { happy: true, tears: true, phones: true }, hold: .3 },
  { t: 341.0, who: 'paz', txt: 'Ay, mija...', face: { happy: true, tears: true }, hold: .6 },
  { t: 343.4, who: 'lola', txt: 'Y para ti, que me escuchas. Sí, tú. Uno ya es un montón.', face: { happy: true, phones: true }, hold: .6 },
  /* epílogo */
  { t: 366.6, who: 'becario', mood: 'sueno', txt: '...temazo.', face: { happy: true }, hold: 1.2 },
];
const LABELS = [
  { t0: 2.0, t1: 7.0, big: '23:58', small: 'CIUDAD REJILLA', col: '#c8ccd8' },
  { t0: 142.6, t1: 146.4, big: '06:10', small: 'CALLE ALMAGRE', col: '#ffd84a' },
  { t0: 238.4, t1: 240.2, big: 'SÁBADO', small: 'LA PRIMERA EMISIÓN', col: '#ec78a8' },
  { t0: 360.4, t1: 364.6, big: 'MIENTRAS TANTO', small: 'CIUDAD REJILLA', col: '#c8ccd8' },
];
const SEQ = [
  [0, t => sceneTorre(t)], [SB.A, t => sceneCab(t), 'center'], [SC.A, t => sceneCalleR(t), 'right'], [SD.A, t => sceneParada(t), 'right'], [SE.A, t => sceneBus(t), 'center'],
  [SF.A, t => sceneAlba(t), 'right'], [SG.A, t => sceneHotel(t), 'right'], [SH.A, t => sceneTejado(t), 'center'], [SI.A, t => sceneEmision(t), 'center'],
  [SJ.CAFE, t => sceneMontaje(t), 'right'], [SK.A, t => sceneNoche(t), 'center'], [SL.A, t => sceneEpilogo(t), 'center'], [FIN.A, t => cartelFin(t, FIN.A, FIN.END), 'cut'],
];
function drawSeq(t) {
  let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0] - (SEQ[i + 1][2] === 'cut' ? 0 : 1)) i++;
  const [a, f, dir] = SEQ[i];
  if (i > 0 && dir !== 'cut' && t < a) pxWipe(() => SEQ[i - 1][1](t), () => f(t), clamp(t - (a - 1)), { dir });
  else f(t);
}
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: FIN.END,
  CHAPTERS: [[0, 'Ciudad Rejilla'], [SB.A, 'Radio Chicle'], [SC.A, 'La lluvia'], [SE.A, 'El autobús'], [SF.A, 'Almagre'], [SG.A, 'El Hotel Medialuna'], [SH.A, 'El tejado'],
    [SI.A, 'La primera emisión'], [SJ.CAFE, 'Almagre escucha'], [SK.A, 'La noche del 88.8'], [SL.A, 'Mientras tanto'], [FIN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Mojando Ciudad Rejilla…', () => rejillaPaint()], ['Encendiendo el AL AIRE de Radio Chicle…', () => cabinaPaint()], ['Pintando la calle Almagre…', () => callePaint()],
    ['Regando el parque…', () => parquePaint()], ['Encendiendo las bombillas de Molienda…', () => cafePaint()], ['Tejiendo el Hotel Medialuna…', () => { hotelPaint(); azoteaPaint(); }], ['Amueblando las ventanas de la ciudad…', () => { interiorAtlas(INT_TIPOS.concat(INT_TIENDAS)); ciudadPaint(); }],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsM(), audioInit: () => filmAudioInitM(), beds: (t, n) => filmBedsM(t, n), fade: t => 1 - sm((t - (FIN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {};
    drawSeq(t);
    if (t > SL.END - 1.4 && t < SL.END) fadeTo('#000', sm((t - (SL.END - 1.4)) / 1.4));
    fadeTo('#000', 1 - sm(t / 3.0));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
