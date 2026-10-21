/* =====================================================================
   FERMÍN, SIN SUSTOS · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  bajito: { cps: 18, every: 3, pitch: 1.05, wave: 'triangle', vol: .03, dur: .05 },
});
const DLG = [
  /* una semana de sustos */
  { t: 2.4, who: 'fermin', txt: 'Qué mañana tan tranquila...', face: { happy: true }, hold: .2 },
  { t: 5.9, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { quack: true }, hold: 0 },
  { t: 6.6, who: 'fermin', mood: 'miedo', txt: '¡AAAAAH!', face: { mouthO: true, wide: true, sweat: true }, hold: .6 },
  { t: 12.6, who: 'fermin', txt: 'Por fin, un poco de paz.', face: { happy: true }, hold: .3 },
  { t: 15.3, who: 'rosaura', mood: 'prisa', txt: '¡Buuu! ¿Qué tal el día, querido?', face: { mouthO: true, arms: 'up' }, hold: 0 },
  { t: 17.2, who: 'fermin', mood: 'miedo', txt: '¡AAAAAH!', face: { mouthO: true, wide: true, sweat: true }, hold: .6 },
  { t: 23.0, who: 'fermin', txt: 'Sol, mar... y silencio.', face: { happy: true, blink: true }, hold: .3 },
  { t: 26.1, who: 'pipa', mood: 'prisa', txt: '¡¡ACCIÓN!!', face: { happy: true }, hold: 0 },
  { t: 26.9, who: 'fermin', mood: 'miedo', txt: '¡AAAAAH!', face: { mouthO: true, wide: true, sweat: true }, hold: .6 },
  { t: 33.6, who: 'fermin', mood: 'miedo', txt: 'Hoy no. Hoy nadie me va a...', face: { worry: true, sweat: true }, hold: .2 },
  { t: 37.1, who: 'beige', mood: 'prisa', txt: '¡MUAJAJAJAJA!', face: { laugh: true }, hold: 0 },
  { t: 38.2, who: 'fermin', mood: 'miedo', txt: '¡AAAAAH!', face: { mouthO: true, wide: true, sweat: true }, hold: .9 },
  { t: 42.6, who: 'beige', mood: 'prisa', txt: '¡Perdón! ¡Ensayaba para la película de Pipa!', face: { wide: true }, hold: .2 },
  { t: 46.4, who: 'pipa', txt: 'Pobre Fermín. Siempre se asusta.', face: { sad: true }, hold: .2 },
  { t: 49.0, who: 'tito', txt: 'El sábado es su cumpleaños.', face: { happy: true }, hold: .2 },
  { t: 51.4, who: 'pipa', mood: 'prisa', txt: '¡Hagámosle una fiesta sorpresa!', face: { happy: true }, hold: .2 },
  { t: 53.8, who: 'beige', txt: '¿Una sorpresa? ¿A Fermín? ¿Seguro?', face: { wide: true }, hold: .1 },
  { t: 56.3, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .4 },
  /* el 4.º B */
  { t: 62.8, who: 'fermin', mood: 'bajito', txt: 'Un susto al día. Todos los días.', face: { sad: true }, hold: .2 },
  { t: 65.6, who: 'fermin', mood: 'bajito', txt: '¿No hay en el mundo un sitio tranquilo?', face: { sad: true }, hold: .2 },
  { t: 68.6, who: 'becario', txt: '¿Cansado de los sobresaltos?', face: { happy: true }, hold: .1 },
  { t: 71.0, who: 'becario', txt: 'Ciudad Rejilla. Todo en su sitio.', face: { happy: true }, hold: .1 },
  { t: 73.6, who: 'becario', txt: 'Nada te sorprende. Nunca.', face: { happy: true }, hold: .3 },
  { t: 76.6, who: 'fermin', mood: 'bajito', txt: '...Nunca.', face: { wide: true }, hold: .3 },
  { t: 79.2, who: 'fermin', txt: 'Si se lo cuento, me harán una despedida...', face: { happy: true }, hold: 0 },
  { t: 81.8, who: 'fermin', mood: 'miedo', txt: '...con sorpresa.', face: { worry: true, sweat: true }, hold: .3 },
  /* el amanecer */
  { t: 101.8, who: 'fermin', mood: 'bajito', txt: 'Adiós, Almagre.', face: { sad: true }, hold: .6 },
  /* Ciudad Rejilla */
  { t: 131.6, who: 'fermin', mood: 'bajito', txt: 'Ni un ruido.', face: { wide: true }, hold: .4 },
  { t: 134.6, who: 'fermin', txt: 'Nadie salta. Nadie grita.', face: { happy: true }, hold: .3 },
  { t: 138.4, who: 'fermin', mood: 'prisa', txt: '¡Es perfecto!', face: { happy: true }, hold: .4 },
  /* la entrevista */
  { t: 156.4, who: 'becario', txt: 'Nombre.', face: {}, hold: 0 },
  { t: 157.8, who: 'fermin', txt: 'Fermín Arrieta.', face: { happy: true }, hold: 0 },
  { t: 160.0, who: 'becario', txt: 'Experiencia.', face: {}, hold: 0 },
  { t: 161.8, who: 'fermin', mood: 'miedo', txt: '...Temblar.', face: { worry: true, sweat: true }, hold: .3 },
  { t: 164.2, who: 'becario', txt: '¿Le gustan las sorpresas?', face: {}, hold: 0 },
  { t: 166.6, who: 'fermin', mood: 'miedo', txt: '¡No! ¡Nada! ¡Nunca!', face: { mouthO: true, wide: true }, hold: .2 },
  { t: 170.6, who: 'becario', txt: 'Perfil ideal.', face: { happy: true }, hold: .2 },
  { t: 176.4, who: 'fermin', mood: 'prisa', txt: '¡Contratado!', face: { happy: true }, hold: .4 },
  /* la rutina */
  { t: 207.6, who: 'fermin', txt: 'Ya no tiemblo.', face: { happy: true }, hold: .4 },
  { t: 215.0, who: 'becario', txt: 'Empleado del mes: Fermín Arrieta.', face: { happy: true }, hold: .2 },
  { t: 219.6, who: 'fermin', mood: 'prisa', txt: '¡Una vida sin sustos!', face: { happy: true }, hold: .4 },
  /* la soledad */
  { t: 225.2, who: 'fermin', txt: '¡Buenos días!', face: { happy: true }, hold: 0 },
  { t: 227.6, who: 'fermin', txt: '¡Buenos días!', face: { happy: true }, hold: 0 },
  { t: 230.2, who: 'fermin', mood: 'bajito', txt: '¿...Buenos días?', face: { wide: true }, hold: .3 },
  { t: 233.6, who: 'fermin', mood: 'bajito', txt: 'Me llamo Fermín.', face: {}, hold: .4 },
  { t: 241.8, who: 'fermin', txt: '¿Qué le dice un flan a otro flan?', face: { happy: true }, hold: .2 },
  { t: 245.8, who: 'fermin', mood: 'prisa', txt: '¡Tiembla!', face: { happy: true }, hold: .2 },
  { t: 250.2, who: 'becario', txt: 'Las bromas no son productivas.', face: {}, hold: .2 },
  { t: 253.6, who: 'fermin', mood: 'bajito', txt: '...Perdón.', face: { sad: true }, hold: .4 },
  { t: 262.4, who: 'fermin', mood: 'bajito', txt: 'Ningún mensaje.', face: { sad: true }, hold: .3 },
  { t: 265.4, who: 'fermin', mood: 'bajito', txt: 'Mañana es mi cumpleaños.', face: { sad: true }, hold: .3 },
  { t: 268.8, who: 'fermin', mood: 'bajito', txt: '...Bueno. Así no habrá sorpresas.', face: { sad: true }, hold: .6 },
  /* mientras tanto, en Almagre */
  { t: 278.0, who: 'pipa', mood: 'prisa', txt: '¡Silencio! ¡Que viene!', face: { happy: true }, hold: 0 },
  { t: 281.8, who: 'pipa', mood: 'prisa', txt: '¡SORPRE...!', face: { wide: true }, hold: 0 },
  { t: 283.0, who: 'severino', txt: '...Soy yo.', face: { happy: true }, hold: .3 },
  { t: 286.4, who: 'severino', txt: 'Llevamos dos horas.', face: { wide: true }, hold: .3 },
  { t: 289.0, who: 'pituca', txt: '¿Y si no viene?', face: { sad: true }, hold: .2 },
  { t: 292.2, who: 'tito', mood: 'prisa', txt: '¡Fermín no está! ¡Su casa está vacía!', face: { wide: true }, hold: .1 },
  { t: 295.0, who: 'tito', txt: 'Solo había esto en la puerta.', face: { sad: true }, hold: .2 },
  { t: 300.8, who: 'pipa', mood: 'bajito', txt: 'Se ha ido...', face: { sad: true }, hold: .2 },
  { t: 302.8, who: 'pipa', mood: 'bajito', txt: '...por nuestros sustos.', face: { sad: true, tears: true }, hold: .3 },
  { t: 305.0, who: 'rosaura', txt: 'Pero si eran de cariño...', face: { sad: true }, hold: .3 },
  { t: 307.4, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .2 },
  { t: 309.0, who: 'pipa', mood: 'prisa', txt: '¡Pues vamos a buscarlo!', face: { happy: true }, hold: .5 },
  /* el cumpleaños */
  { t: 316.6, who: 'fermin', mood: 'bajito', txt: 'Cumpleaños feliz...', face: { happy: true }, hold: .2 },
  { t: 320.2, who: 'fermin', mood: 'bajito', txt: '...cumpleaños feliz...', face: { happy: true }, hold: .2 },
  { t: 323.4, who: 'fermin', mood: 'bajito', txt: '...te deseo... yo.', face: { sad: true }, hold: .6 },
  { t: 327.0, who: 'lola', txt: 'Radio Medialuna, 88.8. Buenas noches.', face: { happy: true, phones: true }, hold: .1 },
  { t: 329.8, who: 'lola', txt: 'Esta va para Fermín, esté donde esté.', face: { happy: true, phones: true }, hold: .2 },
  { t: 333.0, who: 'lola', txt: 'Feliz cumpleaños. Almagre te echa de menos.', face: { sad: true, phones: true }, hold: .8 },
  /* el apagón */
  { t: 348.6, who: 'fermin', mood: 'miedo', txt: '¿Hola?', face: { worry: true, sweat: true }, hold: .6 },
  { t: 351.0, who: 'fermin', mood: 'miedo', txt: '¿...Alguien?', face: { worry: true, sweat: true }, hold: .6 },
  { t: 353.8, who: 'fermin', mood: 'bajito', txt: 'Antes, cuando me asustaba...', face: { sad: true }, hold: .4 },
  { t: 357.0, who: 'ramiro', txt: 'Cuac.', face: { quack: true, happy: true }, hold: .3 },
  { t: 361.0, who: 'rosaura', txt: 'Ay, querido... ¿estás bien?', face: { laugh: true }, hold: .2 },
  { t: 365.0, who: 'pipa', txt: '¡Toma, para el susto!', face: { happy: true }, hold: .3 },
  { t: 369.0, who: 'fermin', mood: 'bajito', txt: '...siempre había alguien.', face: { happy: true }, hold: .8 },
  { t: 372.6, who: 'fermin', mood: 'bajito', txt: 'Lo que me da miedo de verdad...', face: { sad: true, tears: true }, hold: .3 },
  { t: 375.4, who: 'fermin', mood: 'bajito', txt: '...es estar solo.', face: { sad: true, tears: true }, hold: .8 },
  /* el reencuentro */
  { t: 386.4, who: 'fermin', mood: 'bajito', txt: '¿...Hola?', face: { worry: true }, hold: .6 },
  { t: 389.1, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { quack: true }, hold: 0 },
  { t: 389.8, who: 'fermin', mood: 'miedo', txt: '¡AAAAAH!', face: { mouthO: true, wide: true }, hold: .2 },
  { t: 391.6, who: 'pipa', mood: 'prisa', txt: '¡SORPRESA!', face: { happy: true }, hold: .3 },
  { t: 394.0, who: 'rosaura', mood: 'prisa', txt: '¡BUUUUUU!', face: { mouthO: true, arms: 'up' }, hold: 0 },
  { t: 395.4, who: 'fermin', mood: 'miedo', txt: '¡AAAAAAAAH!', face: { mouthO: true, wide: true, sweat: true }, hold: 0 },
  { t: 397.6, who: 'fermin', mood: 'prisa', txt: '...¡Jajajajaja!', face: { happy: true, tears: true }, hold: .3 },
  { t: 400.6, who: 'pipa', mood: 'prisa', txt: '¡Te encontramos!', face: { happy: true, tears: true }, hold: .3 },
  { t: 402.6, who: 'fermin', txt: '¡Me habéis asustado!', face: { happy: true, tears: true }, hold: .3 },
  { t: 404.8, who: 'tito', txt: 'Perdona. Te echábamos de menos.', face: { sad: true }, hold: .4 },
  { t: 408.0, who: 'fermin', txt: 'Y yo a vosotros.', face: { happy: true, tears: true }, hold: .2 },
  { t: 410.2, who: 'fermin', mood: 'prisa', txt: '¡Hasta a los sustos!', face: { happy: true }, hold: .3 },
  { t: 412.4, who: 'beige', txt: 'Entonces... ¿puedo?', face: { wide: true }, hold: 0 },
  { t: 414.2, who: 'beige', mood: 'prisa', txt: '¡MUAJAJAJAJA!', face: { laugh: true }, hold: .3 },
  /* la fiesta en Rejilla */
  { t: 422.0, who: 'fermin', mood: 'prisa', txt: '¡Gracias, amigos!', face: { happy: true }, hold: .2 },
  { t: 424.0, who: 'becario', txt: '...¿Esto es productivo?', face: { wide: true }, hold: .1 },
  { t: 426.0, who: 'pipa', mood: 'prisa', txt: '¡Muchísimo!', face: { happy: true }, hold: .3 },
  { t: 430.6, who: 'severino', txt: 'Feliz cumpleaños, Fermín.', face: { happy: true, lantern: true }, hold: .2 },
  { t: 432.6, who: 'fermin', mood: 'prisa', txt: '¡El mejor de mi vida!', face: { happy: true }, hold: .5 },
  /* la vuelta */
  { t: 440.9, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { quack: true }, hold: 0 },
  { t: 442.6, who: 'fermin', mood: 'prisa', txt: '¡Buenos días a ti también, Ramiro!', face: { happy: true }, hold: .3 },
  { t: 446.0, who: 'fermin', txt: 'Con vosotros, hasta los sustos son buenos.', face: { happy: true }, hold: .5 },
  { t: 449.3, who: 'rosaura', mood: 'prisa', txt: '¡Buu!', face: { mouthO: true, arms: 'up' }, hold: 0 },
];
const LABELS = [
  { t0: .6, t1: 2.2, big: 'LUNES', small: 'PLAZA MAYOR · 9:00', col: '#ffd84a' },
  { t0: 10.6, t1: 12.4, big: 'MARTES', small: 'LA RIBERA · 18:30', col: '#ff9a7a' },
  { t0: 21.2, t1: 22.8, big: 'MIÉRCOLES', small: 'LA PLAYA · 13:00', col: '#7ad0ff' },
  { t0: 31.8, t1: 33.4, big: 'JUEVES', small: 'PLAZA MAYOR · 21:40', col: '#9fb4ff' },
  { t0: 58.4, t1: 61.8, big: 'JUEVES · 23:40', small: 'CALLE ALMAGRE, 4.º B', col: '#ffd84a' },
  { t0: 92.6, t1: 95.6, big: 'VIERNES · 6:10', small: 'LA PARADA DEL 7', col: '#ffb07a' },
  { t0: 126.6, t1: 129.8, big: 'CIUDAD REJILLA', small: 'VIERNES · 8:00', col: '#d8dce6' },
  { t0: 154.2, t1: 156.2, big: 'SINERGIA S.A.', small: 'PLANTA 30 · RECURSOS HUMANOS', col: '#d8dce6' },
  { t0: 274.4, t1: 277.8, big: 'SÁBADO · 21:00', small: 'MIENTRAS TANTO, EN ALMAGRE', col: '#ffd84a' },
  { t0: 312.4, t1: 315.8, big: 'SÁBADO · 21:00', small: 'CIUDAD REJILLA · MÓDULO 47-B', col: '#d8dce6' },
  { t0: 436.4, t1: 439.6, big: 'DOMINGO', small: 'ALMAGRE', col: '#ffd84a' },
];
const SEQ = [
  [0, t => sceneLunes(t)], [PR.MAR[0], t => sceneMartes(t), 'cut'], [PR.MIE[0], t => sceneMiercoles(t), 'cut'], [PR.JUE[0], t => sceneJueves(t), 'cut'], [DE.A, t => scenePiso(t), 'cut'],
  [AM.A, t => sceneAmanecer(t), 'cut'], [VI.A, t => sceneViaje(t), 'cut'], [LL.A, t => sceneLlegada(t), 'cut'], [EN.A, t => sceneEntrevista(t), 'fade'], [RU.A, t => sceneRutina(t), 'cut'],
  [SO.A, t => sceneSoledad(t), 'fade'], [AL.A, t => sceneAlmagre(t), 'cut'], [CM.A, t => sceneCumple(t), 'cut'], [AP.A, t => sceneApagon(t), 'cut'], [RE.A, t => sceneReencuentro(t), 'cut'],
  [FI.A, t => sceneFiesta(t), 'fade'], [VU.A, t => sceneVuelta(t), 'fade'], [CRD.A, t => sceneCreditos(t), 'cut'],
];
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: CRD.END, vertFit: [[VI.TIT[0] - .8, VI.TIT[1] + 1]],
  CHAPTERS: [[0, 'Una semana de sustos'], [DE.A, 'La decisión'], [AM.A, 'El amanecer'], [VI.A, 'El viaje'], [LL.A, 'Ciudad Rejilla'], [EN.A, 'La entrevista'], [RU.A, 'La rutina'], [SO.A, 'La soledad'],
    [AL.A, 'Mientras tanto, en Almagre'], [CM.A, 'Feliz cumpleaños'], [AP.A, 'El apagón'], [RE.A, 'El reencuentro'], [FI.A, 'La fiesta en Rejilla'], [VU.A, 'La vuelta'], [CRD.A, 'Créditos']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '20px "Pacifico"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Amueblando las ventanas…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ['Peinando la playa…', () => playaPaint()], ['Plantando el sauce de la Ribera…', () => oriPaint()], ['Encerando el 4.º B…', () => pisoPaint()], ['Cuadriculando Ciudad Rejilla…', () => rejillaFSPaint()],
    ['Alineando las mesas de Sinergia…', () => oficinaPaint()], ['Plegando el módulo 47-B…', () => capsulaPaint()], ['Arrancando el autobús de la línea 7…', () => ssBusPaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsSS(), audioInit: () => filmAudioInitSS(), beds: (t, n) => filmBedsSS(t, n), fade: t => 1 - sm((t - (CRD.END - 2.4)) / 2.4),
  draw(t) {
    POS = {};
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 1.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
