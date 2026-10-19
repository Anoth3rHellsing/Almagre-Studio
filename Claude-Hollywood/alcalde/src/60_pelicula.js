/* =====================================================================
   UN ALCALDE DE COPA · la película: diálogos, rótulos, montaje
   ===================================================================== */
const DLG = [
  /* Rejilla */
  { t: 7.2, who: 'prospero', txt: 'Tome, joven. A mí la lluvia me resbala por el sombrero.', face: { happy: true }, hold: .3 },
  { t: 10.6, who: 'becario', txt: '...Nadie me había dado nada nunca.', face: { wide: true }, hold: .6 },
  { t: 14.6, who: 'prospero', txt: 'Ea. Para que la acera sonría un poco.', face: { happy: true }, hold: .6 },
  { t: 26.0, who: 'clemencia', txt: 'Bueno. Hacemos las maletas.', face: { talk: true }, hold: .4 },
  { t: 28.6, who: 'pipa', mood: 'prisa', txt: '¿Y adónde vamos?', face: { wide: true }, hold: .3 },
  { t: 30.8, who: 'prospero', txt: 'A donde nos necesiten.', face: { happy: true }, hold: .8 },
  /* la carretera */
  { t: 34.5, who: 'bruno', txt: 'Papá. El sombrero.', face: { blink: true }, hold: .2 },
  { t: 37.2, who: 'prospero', mood: 'prisa', txt: '¡Uy! ¡Perdón, señora barrera!', face: { wide: true }, hold: .3 },
  { t: 50.2, who: 'pipa', mood: 'prisa', txt: '¿En Almagre hay mar?', face: { wide: true }, hold: .2 },
  /* Almagre sin alcalde */
  { t: 53.2, who: 'lola', txt: 'Radio Medialuna, 88.8. Tres meses sin alcalde, Almagre.', face: { phones: true }, hold: .3 },
  { t: 57.6, who: 'lola', txt: '¿De verdad nadie se anima? ¿Nadie?', face: { phones: true, sad: true }, hold: .6 },
  { t: 62.3, who: 'teo', mood: 'prisa', txt: '¿Alcalde yo? ¡Si no sé ni qué café pedir!', face: { wide: true, clogs: true }, hold: .2 },
  { t: 65.0, who: 'valeria', txt: 'Pide siempre el mismo.', face: { happy: true }, hold: .4 },
  { t: 67.6, who: 'paz', txt: 'Ay, mijo. Yo ya tengo un hotel que llevar.', face: { happy: true }, hold: .4 },
  { t: 72.8, who: 'lola', txt: '¿Yo? Yo solo pongo canciones. Literal.', face: { happy: true, phones: true }, hold: .4 },
  { t: 78.0, who: 'ramiro', txt: 'Cuac. (Tengo... otro trabajo.)', face: { spy: true }, hold: .6 },
  { t: 83.2, who: 'fermin', mood: 'prisa', txt: '¿D-d-decidir cosas? ¡Qué miedo!', face: { wide: true, sweat: true }, hold: .4 },
  { t: 89.0, who: 'anselmo', txt: 'Nadie quiere el puesto.', face: {}, hold: .3 },
  { t: 91.6, who: 'carmen', txt: 'Da miedo equivocarse.', face: {}, hold: .3 },
  { t: 94.2, who: 'mateo', txt: '¿Y si decidimos mal?', face: {}, hold: .6 },
  /* llega la familia */
  { t: 104.6, who: 'prospero', txt: 'Se busca alcalde... ¿Y nadie se presenta?', face: { talk: true }, hold: .3 },
  { t: 107.8, who: 'anselmo', txt: 'Nadie se atreve. Hay que tomar decisiones.', face: {}, hold: .3 },
  { t: 110.8, who: 'carmen', mood: 'prisa', txt: '¡Y si nos equivocamos!', face: { wide: true }, hold: .2 },
  { t: 112.6, who: 'prospero', txt: 'Pues nos equivocamos juntos. Y lo arreglamos juntos.', face: { happy: true }, hold: .2 },
  { t: 116.0, who: 'prospero', mood: 'prisa', txt: '¡Me presento!', face: { happy: true }, hold: .6 },
  { t: 126.6, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { quack: true }, hold: .4 },
  { t: 130.6, who: 'paz', txt: 'Con esta banda, mijo, ya eres de aquí.', face: { happy: true }, hold: .3 },
  { t: 134.2, who: 'prospero', mood: 'prisa', txt: '¡Gracias, Almagre! ¡Mañana empezamos!', face: { happy: true, sash: true }, hold: .3 },
  { t: 137.4, who: 'lola', mood: 'prisa', txt: '¡Almagre tiene alcalde! Y un sombrero enorme.', face: { happy: true, phones: true }, hold: .2 },
  /* las obras */
  { t: 153.2, who: 'prospero', mood: 'prisa', txt: '¡Ese bache casi se traga mi sombrero!', face: { talk: true, sash: true }, hold: .3 },
  { t: 156.6, who: 'bruno', txt: 'Papá, empuja tú el rodillo.', face: { blink: true }, hold: .3 },
  { t: 160.8, who: 'prospero', mood: 'prisa', txt: '¡Liso como la piel de una mandarina!', face: { happy: true, sash: true }, hold: .2 },
  { t: 163.6, who: 'pipa', txt: 'Papá, tú tienes poros.', face: {}, hold: .4 },
  { t: 170.2, who: 'prospero', txt: '¡Esa fuente lleva años sin reírse!', face: { talk: true, sash: true }, hold: .3 },
  { t: 179.4, who: 'prospero', mood: 'prisa', txt: '¡Así se ríe una fuente!', face: { happy: true, sash: true }, hold: .4 },
  { t: 187.6, who: 'pipa', mood: 'prisa', txt: '¡Otra vez! ¡Otra vez!', face: { happy: true }, hold: .3 },
  { t: 192.0, who: 'prospero', mood: 'prisa', txt: '¡Columpios para todos!', face: { happy: true, sash: true }, hold: .3 },
  { t: 195.6, who: 'clemencia', txt: 'Y bancos a la sombra, cariño.', face: { happy: true }, hold: .4 },
  { t: 201.0, who: 'prospero', txt: '¡Contemplad: la playa de Almagre!', face: { talk: true, sash: true }, hold: .2 },
  { t: 203.6, who: 'bruno', txt: 'Papá, hay una rueda en el agua.', face: { blink: true }, hold: .6 },
  { t: 220.8, who: 'bruno', txt: '...Vale. Esto mola.', face: { happy: true }, hold: .4 },
  { t: 224.4, who: 'pipa', mood: 'prisa', txt: '¡Papá! ¡Te bañas con el sombrero!', face: { happy: true }, hold: .2 },
  { t: 226.4, who: 'prospero', txt: 'Un alcalde no se lo quita nunca.', face: { happy: true }, hold: .2 },
  /* el invernadero */
  { t: 233.4, who: 'pipa', txt: '¿Y esa casa de cristal?', face: { wide: true }, hold: .3 },
  { t: 235.8, who: 'prospero', txt: 'Parece... abandonada.', face: { wide: true, sash: true }, hold: .2 },
  { t: 241.4, who: 'hortensia', mood: 'prisa', txt: '¡Cuidado con los helechos!', face: { wide: true, dirt: true }, hold: .3 },
  { t: 244.6, who: 'prospero', txt: '¡Perdón! ¿Usted cuida todo esto?', face: { talk: true, sash: true }, hold: .3 },
  { t: 247.4, who: 'hortensia', txt: 'Yo sola. Nadie más venía. Las plantas no se quejan.', face: { sad: true, dirt: true }, hold: .3 },
  { t: 250.8, who: 'prospero', txt: '¿Y qué necesitaría?', face: { talk: true, sash: true }, hold: .3 },
  { t: 253.0, who: 'hortensia', txt: '...Vidrio. Agua. Y que venga la gente.', face: { talk: true, dirt: true }, hold: .6 },
  { t: 257.2, who: 'prospero', txt: 'Hecho.', face: { happy: true, sash: true }, hold: 1.2 },
  { t: 279.8, who: 'hortensia', txt: 'Aquí cabe todo lo que crece.', face: { happy: true }, hold: .6 },
  { t: 284.6, who: 'pipa', mood: 'prisa', txt: '¡Una mariposa en mi sombrero!', face: { happy: true }, hold: .4 },
  /* la inauguración */
  { t: 294.4, who: 'prospero', txt: 'Vecinos de Almagre: esta plaza, esta playa, ese invernadero...', face: { talk: true, sash: true }, hold: .1 },
  { t: 298.0, who: 'prospero', mood: 'prisa', txt: '...¡son vuestros!', face: { happy: true, sash: true }, hold: .1 },
  { t: 313.4, who: 'prospero', mood: 'sueno', txt: 'Sin el sombrero... solo soy yo.', face: { sad: true, noHat: true, sash: true }, hold: .8 },
  { t: 318.0, who: 'clemencia', txt: 'Próspero...', face: { sad: true }, hold: .8 },
  { t: 322.6, who: 'pipa', mood: 'prisa', txt: '¡Papá! ¡Tu sombrero!', face: { happy: true }, hold: .3 },
  { t: 327.4, who: 'hortensia', txt: 'Se nos coló en la reserva. Le traje una flor.', face: { happy: true }, hold: .3 },
  { t: 331.0, who: 'paz', txt: 'Por eso te queremos, mijo. Por ser tú.', face: { happy: true, tears: true }, hold: .3 },
  { t: 334.6, who: 'teo', mood: 'prisa', txt: '¡Con sombrero o sin él!', face: { happy: true, clogs: true }, hold: .4 },
  { t: 339.4, who: 'prospero', mood: 'prisa', txt: 'Entonces... ¡Almagre, a la fiesta!', face: { happy: true, sash: true, flower: true }, hold: .4 },
  /* la noche */
  { t: 360.0, who: 'clemencia', txt: '¿Nos quedamos?', face: { happy: true }, hold: .4 },
  { t: 362.6, who: 'pipa', mood: 'prisa', txt: '¡Nos quedamos!', face: { happy: true }, hold: .4 },
  { t: 365.6, who: 'bruno', txt: '...Vale. Nos quedamos.', face: { happy: true }, hold: .6 },
  { t: 369.6, who: 'prospero', mood: 'sueno', txt: 'Nos quedamos.', face: { happy: true, tears: true, sash: true, flower: true }, hold: 1.4 },
];
const LABELS = [
  { t0: 1.4, t1: 6.0, big: 'HACE UN MES', small: 'CIUDAD REJILLA', col: '#c8ccd8' },
  { t0: 52.4, t1: 56.6, big: 'ALMAGRE', small: 'PLAZA MAYOR · TRES MESES SIN ALCALDE', col: '#f9b04a' },
  { t0: 290.4, t1: 293.8, big: 'DOMINGO', small: 'LA INAUGURACIÓN', col: '#f9b04a' },
];
const SEQ = [
  [0, t => sceneRejillaA(t)], [CR.A, t => sceneCarretera(t), 'right'], [AL.A, t => sceneSinAlcalde(t), 'right'],
  [AL.NO[1], t => sceneSinAlcalde(t), 'right'], [AL.NO[2], t => sceneSinAlcalde(t), 'right'], [AL.NO[3], t => sceneSinAlcalde(t), 'right'], [AL.NO[4], t => sceneSinAlcalde(t), 'right'], [AL.NO[5], t => sceneSinAlcalde(t), 'right'],
  [FA.A, t => sceneLlegada(t), 'right'], [OB.A, t => sceneObras(t), 'cut'], [OB.BACHE[0], t => sceneObras(t), 'right'], [OB.PLAZA[0], t => sceneObras(t), 'right'], [OB.PARQUE[0], t => sceneObras(t), 'right'], [OB.PLAYA[0], t => sceneObras(t), 'right'], [OB.LIB2[0], t => sceneObras(t), 'cut'],
  [IN.A, t => sceneInvernadero(t), 'cut'], [IN.DENTRO, t => sceneInvernadero(t), 'center'], [IG.A, t => sceneFiesta(t), 'right'], [NO.A, t => sceneNocheA(t), 'center'], [FIN.A, t => cartelFinCopa(t, FIN.A, FIN.END), 'cut'],
];
function drawSeq(t) {
  let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0] - (SEQ[i + 1][2] === 'cut' ? 0 : 1)) i++;
  const [a, f, dir] = SEQ[i];
  if (i > 0 && dir !== 'cut' && t < a) pxWipe(() => SEQ[i - 1][1](Math.min(t, a - .001)), () => f(Math.max(t, a)), clamp(t - (a - 1)), { dir });
  else f(t);
}
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: FIN.END,
  CHAPTERS: [[0, 'Ciudad Rejilla'], [CR.A, 'La carretera'], [AL.A, 'Almagre sin alcalde'], [FA.A, 'Llega la familia'], [OB.A, 'Las obras'], [IN.A, 'El invernadero'], [IG.A, 'La inauguración'], [NO.A, 'La noche'], [FIN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Mojando Ciudad Rejilla…', () => rejillaPaint()], ['Pintando la calle Almagre…', () => callePaint()], ['Regando el parque…', () => parquePaint()], ['Encendiendo las bombillas de Molienda…', () => cafePaint()],
    ['Tejiendo el Hotel Medialuna…', () => { hotelPaint(); azoteaPaint(); }], ['Amueblando las ventanas de la ciudad…', () => { interiorAtlas(INT_TIPOS.concat(INT_TIENDAS)); ciudadPaint(); }],
    ['Empedrando la Plaza Mayor…', () => plazaPaint()], ['Peinando la arena…', () => playaPaint()], ['Plantando la reserva…', () => reservaPaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsA(), audioInit: () => filmAudioInitA(), beds: (t, n) => filmBedsA(t, n), fade: t => 1 - sm((t - (FIN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {};
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 3.0));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
