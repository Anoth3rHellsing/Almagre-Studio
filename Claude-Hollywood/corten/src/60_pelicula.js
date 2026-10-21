/* =====================================================================
   ¡CORTEN! · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  bajito: { cps: 18, every: 3, pitch: 1.05, wave: 'triangle', vol: .03, dur: .05 },
});
const DLG = [
  /* el cine */
  { t: 4.6, who: 'prospero', mood: 'prisa', txt: '¡Gracias! Y ahora, un anuncio.', face: { happy: true, sash: true }, hold: .2 },
  { t: 7.0, who: 'prospero', mood: 'prisa', txt: '¡El sábado, Festival de Cortos de Almagre!', face: { happy: true, sash: true }, hold: .2 },
  { t: 9.8, who: 'prospero', txt: '¡Cualquiera puede hacer una película!', face: { happy: true, sash: true }, hold: .2 },
  { t: 12.4, who: 'pipa', mood: 'prisa', txt: '¡Yo! ¡Yo voy a ser directora!', face: { happy: true }, hold: .2 },
  { t: 14.4, who: 'tito', txt: '¿Y qué hace una directora?', face: { wide: true }, hold: .1 },
  { t: 16.4, who: 'pipa', txt: 'Grita "¡corten!".', face: { happy: true }, hold: .2 },
  { t: 18.6, who: 'bruno', txt: 'Eso lo hace mamá todos los días.', face: { blink: true }, hold: .4 },
  { t: 21.8, who: 'becario', txt: 'Sinergia Producciones se apunta.', face: {}, hold: .2 },
  { t: 24.4, who: 'prospero', mood: 'miedo', txt: '...¡Cualquiera, he dicho!', face: { wide: true, sash: true }, hold: .3 },
  { t: 27.4, who: 'pipa', txt: 'Vamos a hacer la mejor película del mundo.', face: { happy: true }, hold: .6 },
  /* el casting */
  { t: 42.6, who: 'tito', txt: '¡La cámara! Caja de galletas, una lupa y una manivela.', face: { happy: true }, hold: .1 },
  { t: 46.4, who: 'pipa', mood: 'prisa', txt: '¡Perfecta!', face: { happy: true }, hold: .1 },
  { t: 48.0, who: 'bruno', txt: 'Y yo, el sonido.', face: { happy: true }, hold: 0 },
  { t: 49.6, who: 'pipa', txt: '¿Un calcetín?', face: { wide: true }, hold: 0 },
  { t: 51.0, who: 'bruno', txt: 'Limpio. Casi.', face: {}, hold: .2 },
  { t: 52.6, who: 'severino', txt: 'Yo marco las tomas. Lo mío es el tiempo.', face: { happy: true }, hold: .3 },
  { t: 56.4, who: 'ramiro', txt: 'Cuac.', face: { ...SPY_R, quack: true }, hold: .1 },
  { t: 57.8, who: 'pipa', mood: 'prisa', txt: '¡Contratado! Serás el héroe.', face: { happy: true }, hold: .2 },
  { t: 60.2, who: 'fermin', mood: 'miedo', txt: '¿T-tiene papel de valiente?', face: { worry: true, sweat: true }, hold: 0 },
  { t: 62.6, who: 'pipa', txt: 'De fantasma.', face: { happy: true }, hold: 0 },
  { t: 64.0, who: 'fermin', mood: 'miedo', txt: '¡Ay!', face: { melt: true, sweat: true }, hold: 0 },
  { t: 65.4, who: 'beige', mood: 'prisa', txt: '¡Quiero ser el malo! Tengo mucha experiencia.', face: { laugh: true }, hold: .1 },
  { t: 68.8, who: 'valeria', txt: '¿Hay... escena romántica?', face: { blush: true }, hold: 0 },
  { t: 71.0, who: 'teo', mood: 'miedo', txt: '¿R-romántica?', face: { mouthO: true }, hold: .1 },
  { t: 73.0, who: 'lola', mood: 'prisa', txt: '¡La música, mía!', face: { happy: true }, hold: 0 },
  { t: 74.6, who: 'hortensia', txt: 'Y yo os pinto un castillo.', face: { happy: true }, hold: .3 },
  { t: 77.6, who: 'becario', txt: 'Sinergia Producciones. Presupuesto: un millón.', face: {}, hold: .2 },
  { t: 81.0, who: 'pipa', txt: 'Presupuesto: una caja de galletas.', face: {}, hold: .1 },
  { t: 83.4, who: 'tito', txt: '...Y una lupa.', face: { happy: true }, hold: .4 },
  /* toma 1 */
  { t: 92.2, who: 'severino', txt: 'Escena uno: el héroe salta. Toma uno.', face: { happy: true }, hold: 0 },
  { t: 95.4, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: { happy: true }, hold: 0 },
  { t: 98.6, who: 'pipa', mood: 'prisa', txt: '¡Corten!', face: { wide: true }, hold: 0 },
  { t: 99.4, who: 'severino', txt: 'Toma dos.', face: { happy: true }, hold: 0 },
  { t: 100.8, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: {}, hold: 0 },
  { t: 102.8, who: 'severino', txt: 'Toma siete.', face: { happy: true }, hold: 0 },
  { t: 104.6, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: {}, hold: 0 },
  { t: 107.4, who: 'pipa', mood: 'prisa', txt: '¡CORTEN!', face: { wide: true }, hold: .2 },
  { t: 109.2, who: 'ramiro', txt: 'Cuac.', face: { ...SPY_R, quack: true }, hold: .2 },
  { t: 111.0, who: 'tito', txt: 'La cámara está bien. Creo.', face: { wet: true }, hold: .4 },
  /* toma 2 */
  { t: 114.4, who: 'severino', txt: 'Escena dos: el fantasma. Toma uno.', face: { happy: true }, hold: 0 },
  { t: 117.0, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: { happy: true }, hold: 0 },
  { t: 118.0, who: 'fermin', mood: 'miedo', txt: '...buu.', face: { worry: true }, hold: .2 },
  { t: 120.0, who: 'pipa', mood: 'prisa', txt: '¡Más miedo!', face: {}, hold: 0 },
  { t: 122.0, who: 'fermin', mood: 'miedo', txt: '...¿buuu?', face: { worry: true }, hold: .2 },
  { t: 125.0, who: 'rosaura', mood: 'prisa', txt: '¿Así, querido? ¡BUUUU!', face: { mouthO: true, arms: 'up' }, hold: 0 },
  { t: 127.4, who: 'fermin', mood: 'miedo', txt: '¡AAAAAH!', face: { mouthO: true, wide: true, sweat: true }, hold: 0 },
  { t: 130.0, who: 'pipa', mood: 'prisa', txt: '¡CORTEN!', face: { wide: true }, hold: 0 },
  { t: 132.4, who: 'pituca', txt: '¿Lo hemos hecho bien?', face: { laugh: true }, hold: .1 },
  { t: 135.0, who: 'evaristo', mood: 'prisa', txt: '¡Ha sido mi mejor susto!', face: { laugh: true }, hold: .4 },
  /* toma 3 */
  { t: 140.4, who: 'severino', txt: 'Escena tres: el atardecer. Toma uno.', face: { happy: true }, hold: 0 },
  { t: 143.4, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: { happy: true }, hold: 0 },
  { t: 145.6, who: 'pipa', mood: 'bajito', txt: 'Y ahora... se miran.', face: { happy: true }, hold: 0 },
  { t: 149.6, who: 'teo', txt: 'Valeria, yo...', face: { mouthO: true }, hold: 0 },
  { t: 153.0, who: 'pipa', mood: 'prisa', txt: '¡Corten!', face: { wide: true }, hold: .2 },
  { t: 155.0, who: 'teo', mood: 'miedo', txt: '¿T-toma dos?', face: { wide: true }, hold: .2 },
  { t: 157.2, who: 'valeria', txt: 'Toma dos.', face: { happy: true, wink: true }, hold: .4 },
  { t: 159.6, who: 'bruno', txt: 'El calcetín ya no está limpio.', face: {}, hold: .4 },
  /* toma 4 */
  { t: 164.2, who: 'severino', txt: 'Escena cuatro: la risa del malo. Toma uno.', face: { happy: true }, hold: 0 },
  { t: 167.4, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: { happy: true }, hold: 0 },
  { t: 168.2, who: 'beige', mood: 'prisa', txt: '¡MUAJAJAJAJA!', face: { laugh: true }, hold: 0 },
  { t: 170.8, who: 'beige', mood: 'prisa', txt: '¡JAJAJAJAJA!', face: { laugh: true }, hold: 0 },
  { t: 173.4, who: 'beige', txt: '¡Ja, ja, ja, ja, ja...!', face: { laugh: true }, hold: 0 },
  { t: 176.2, who: 'severino', txt: 'Lleva media hora.', face: { wide: true }, hold: 0 },
  { t: 178.6, who: 'pipa', mood: 'bajito', txt: '...Ya puedes parar.', face: { sad: true }, hold: 0 },
  { t: 180.4, who: 'beige', txt: '¡Ja... ja... ja!', face: { laugh: true }, hold: 0 },
  { t: 182.2, who: 'severino', txt: 'Toma única: cuarenta minutos.', face: { happy: true }, hold: 0 },
  { t: 184.6, who: 'pipa', mood: 'bajito', txt: 'Corten.', face: { sad: true }, hold: .2 },
  /* toma 5 */
  { t: 188.0, who: 'pipa', mood: 'prisa', txt: '¡Todos a sus puestos! ¡Esta es la buena!', face: { happy: true }, hold: .1 },
  { t: 191.4, who: 'severino', txt: 'Escena cinco: el gran final. Toma uno.', face: { happy: true }, hold: 0 },
  { t: 194.6, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: { happy: true }, hold: 0 },
  { t: 195.4, who: 'beige', mood: 'prisa', txt: '¡Rendíos, ciudadanos!', face: { angry: true, point: true }, hold: 0 },
  { t: 196.8, who: 'ramiro', txt: '¡Cuac!', face: { ...SPY_R, quack: true }, hold: 0 },
  { t: 198.4, who: 'lola', mood: 'miedo', txt: '¿Eso es viento?', face: { wide: true }, hold: 0 },
  { t: 200.6, who: 'ramiro', mood: 'miedo', txt: '¡Cuaaaaac!', face: { ...SPY_R, quack: true }, hold: 0 },
  { t: 203.6, who: 'hortensia', mood: 'miedo', txt: '¡Mi castillo!', face: { wide: true }, hold: 0 },
  { t: 207.4, who: 'pipa', mood: 'prisa', txt: '¡CORTEEEEEN!', face: { wide: true }, hold: .2 },
  { t: 211.0, who: 'ramiro', txt: 'Cuac.', face: { ...SPY_R, quack: true }, hold: .4 },
  /* la crisis */
  { t: 215.0, who: 'pipa', mood: 'bajito', txt: 'Es un desastre.', face: { sad: true, tears: true }, hold: .2 },
  { t: 217.6, who: 'pipa', txt: 'No tenemos película. Tenemos cuarenta tomas mal.', face: { sad: true, tears: true }, hold: .2 },
  { t: 221.6, who: 'hortensia', txt: 'Pipa, cariño...', face: { sad: true }, hold: 0 },
  { t: 223.0, who: 'pipa', mood: 'prisa', txt: '¡Se acabó! ¡Que gane Sinergia!', face: { angry: true, tears: true }, hold: .6 },
  { t: 236.4, who: 'tito', mood: 'bajito', txt: '...Cuarenta tomas.', face: { sad: true, wet: true }, hold: .6 },
  /* la noche en la casita */
  { t: 246.0, who: 'tito', mood: 'bajito', txt: 'Ji...', face: { happy: true }, hold: 0 },
  { t: 247.4, who: 'tito', mood: 'prisa', txt: '¡Jajaja!', face: { happy: true }, hold: .4 },
  { t: 253.4, who: 'pipa', mood: 'bajito', txt: 'Vengo a por la caja.', face: { sad: true }, hold: .2 },
  { t: 255.6, who: 'tito', txt: 'Pipa. Mira.', face: { happy: true }, hold: .4 },
  { t: 258.4, who: 'pipa', mood: 'bajito', txt: '...Pff.', face: { happy: true }, hold: 0 },
  { t: 259.6, who: 'pipa', mood: 'prisa', txt: '¡Jajajajaja!', face: { happy: true, tears: true }, hold: .4 },
  { t: 265.0, who: 'pipa', txt: 'Es lo más gracioso que he visto nunca.', face: { happy: true, tears: true }, hold: .2 },
  { t: 268.2, who: 'tito', txt: 'Todo lo que salió mal...', face: { happy: true }, hold: 0 },
  { t: 270.6, who: 'pipa', mood: 'prisa', txt: '...¡es la película!', face: { happy: true }, hold: .6 },
  /* el festival */
  { t: 285.8, who: 'prospero', mood: 'prisa', txt: '¡Bienvenidos al primer Festival de Cortos!', face: { happy: true, sash: true }, hold: 0 },
  { t: 288.0, who: 'prospero', txt: 'Primer corto: Sinergia Producciones.', face: { happy: true, sash: true }, hold: .3 },
  { t: 309.0, who: 'prospero', txt: '...Gracias. Segundo corto: "¡Corten!", de Pipa Copete.', face: { happy: true, sash: true }, hold: .2 },
  { t: 313.4, who: 'pipa', mood: 'miedo', txt: 'No puedo mirar.', face: { sad: true, wide: true }, hold: 0 },
  { t: 315.0, who: 'tito', txt: 'Yo sí.', face: { happy: true }, hold: .4 },
  /* la ovación */
  { t: 392.6, who: 'prospero', mood: 'prisa', txt: '¡El aplausómetro ha reventado!', face: { happy: true, sash: true }, hold: 0 },
  { t: 395.0, who: 'prospero', mood: 'prisa', txt: '¡El ganador es "¡Corten!"!', face: { happy: true, sash: true }, hold: .3 },
  { t: 399.6, who: 'pipa', txt: 'Yo quería una película perfecta.', face: { happy: true }, hold: .2 },
  { t: 402.2, who: 'pipa', txt: 'Pero Almagre no es perfecto...', face: { happy: true }, hold: 0 },
  { t: 404.4, who: 'pipa', mood: 'prisa', txt: '...¡es muchísimo mejor!', face: { happy: true, tears: true }, hold: .2 },
  { t: 406.4, who: 'becario', txt: '...¿Podemos salir en la próxima?', face: { happy: true }, hold: .2 },
  /* la última toma */
  { t: 408.6, who: 'pipa', mood: 'prisa', txt: '¡Todos a sus puestos! ¡Última toma!', face: { happy: true }, hold: .1 },
  { t: 411.6, who: 'severino', txt: 'Escena final. Toma uno.', face: { happy: true }, hold: 0 },
  { t: 414.2, who: 'pipa', mood: 'prisa', txt: '¡Acción!', face: { happy: true }, hold: 0 },
  { t: 415.2, who: 'ramiro', txt: 'Cuac.', face: { ...SPY_R, quack: true }, hold: 0 },
  { t: 416.4, who: 'pipa', txt: '...¡Corten!', face: { happy: true }, hold: .2 },
];
const LABELS = [
  { t0: .6, t1: 4.4, big: '21:40', small: 'CINE DE ALMAGRE · AL ACABAR LA TRILOGÍA', col: '#ffd84a' },
  { t0: 40.4, t1: 43.8, big: 'DOMINGO', small: 'PLAZA MAYOR · EL CASTING', col: '#ff9a7a' },
  { t0: 240.4, t1: 243.6, big: '23:10', small: 'LA RIBERA · LA CASITA DE TITO', col: '#9fb4ff' },
  { t0: 282.4, t1: 285.6, big: 'SÁBADO · 20:00', small: 'I FESTIVAL DE CORTOS DE ALMAGRE', col: '#ffd84a' },
];
const SEQ = [
  [0, t => sceneCineCT(t)], [TI.A, t => sceneTitulos(t), 'cut'], [CAS.A, t => sceneCasting(t), 'fade'], [T1.A, t => sceneToma1(t), 'right'], [T2.A, t => sceneToma2(t), 'right'], [T3.A, t => sceneToma3(t), 'right'],
  [T4.A, t => sceneToma4(t), 'right'], [T5.A, t => sceneToma5(t), 'right'], [CR.A, t => sceneCrisis(t), 'cut'], [NO.A, t => sceneNoche(t), 'fade'], [FS.A, t => sceneFestival(t), 'fade'],
  [FS.END, t => scenePeliMuda(t), 'cut'], [OV.A, t => sceneOvacion(t), 'cut'], [FT.A, t => sceneUltimaToma(t), 'cut'], [CRD.A, t => sceneCreditos(t), 'cut'],
];
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: CRD.END,
  CHAPTERS: [[0, 'El anuncio'], [TI.A, 'Títulos'], [CAS.A, 'El casting'], [T1.A, 'Toma 1 · El héroe salta'], [T2.A, 'Toma 2 · El fantasma'], [T3.A, 'Toma 3 · El atardecer'], [T4.A, 'Toma 4 · La risa del malo'], [T5.A, 'Toma 5 · El gran final'],
    [CR.A, 'La crisis'], [NO.A, 'La noche en la casita'], [FS.A, 'El festival'], [FS.END, 'La película muda'], [OV.A, 'La ovación'], [FT.A, 'La última toma'], [CRD.A, 'Créditos']],
  fonts: ['700 20px "Playfair Display"', 'italic 400 20px "Playfair Display"', 'italic 700 20px "Playfair Display"', '700 20px "Cinzel"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Amueblando las ventanas de la plaza…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ['Peinando la playa…', () => playaPaint()], ['Plantando el sauce de la Ribera…', () => oriPaint()], ['Ordenando la casita de Tito…', () => casitaPaint()], ['Abriendo el Teatro Principal…', () => teatroPaint()],
    ['Colgando la pantalla…', () => cinePaint()], ['Aparcando la furgoneta de Sinergia…', () => { if (typeof utileriaGPaint === 'function') utileriaGPaint(); }], ['Rayando el celuloide…', () => { mudoPaint(); miniPaint(); }],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsCT(), audioInit: () => filmAudioInitJ(), beds: (t, n) => filmBedsCT(t, n), fade: t => 1 - sm((t - (CRD.END - 2.4)) / 2.4),
  draw(t) {
    POS = {};
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 1.6));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
