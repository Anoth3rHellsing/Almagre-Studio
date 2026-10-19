/* =====================================================================
   EL JURAMENTO ROTO · III · LA ÚLTIMA LUNA · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  nino: { cps: 22, every: 2, pitch: 1.4, wave: 'square', vol: .04, dur: .045, glide: 1.12 },
  grave: { cps: 16, every: 2, pitch: .86, wave: 'triangle', vol: .05, dur: .06 },
  bajito: { cps: 18, every: 3, pitch: 1.05, wave: 'triangle', vol: .03, dur: .05 },
});
const FN = { FILM: [C3.END, F3.A], END: F3.END };
const DLG = [
  /* el cine */
  { t: 7.6, who: 'tito', txt: 'Hoy no traigo hilo rojo.', face: { happy: true }, hold: .2 },
  { t: 10.2, who: 'tito', txt: 'Traigo cinta verde. Por si acaso.', face: { happy: true }, hold: 0 },
  { t: 12.6, who: 'pipa', mood: 'prisa', txt: '¡La última función!', face: { happy: true }, hold: .2 },
  { t: C3.SHH, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .2 },
  /* la sala Verdín */
  { t: VE.OUCH, who: 'pabilo', mood: 'prisa', txt: '¡Ah!', face: { ...PV3, hurt: true, thread: true }, hold: 0 },
  { t: 42.6, who: 'ofelia', txt: '¿Otra vez el hilo?', face: { wide: true }, hold: .2 },
  { t: 45.0, who: 'pabilo', txt: 'Desde el porche tiene algo dentro.', face: { ...PV3, sad: true, thread: true }, hold: 0 },
  { t: 48.0, who: 'pabilo', mood: 'grave', txt: 'Algo verde.', face: { ...PV3, sad: true, thread: true }, hold: .4 },
  { t: VE.TURN, who: 'ofelia', txt: 'Será el frío del lago.', face: { sad: true }, hold: .2 },
  { t: 57.0, who: 'pabilo', txt: 'Ofelia... ¿y esa marca?', face: { ...PV3, wide: true, thread: true }, hold: .2 },
  { t: 59.6, who: 'ofelia', txt: 'Nada. Una gota de lacre.', face: { smirk: true, mark: true }, hold: .6 },
  /* la biblioteca */
  { t: 65.4, who: 'candela', mood: 'bajito', txt: 'Pactos... pactos... pactos...', face: { lidded: true, thread: true }, hold: 0 },
  { t: BI3.FOUND, who: 'candela', mood: 'prisa', txt: '¡Aquí!', face: { wide: true, thread: true }, hold: .2 },
  { t: 78.4, who: 'candela', mood: 'miedo', txt: '...Atado sin jurar.', face: { sad: true, thread: true }, hold: 0 },
  { t: 81.0, who: 'candela', mood: 'prisa', txt: 'La cinta. ¡Ofelia!', face: { wide: true, thread: true }, hold: .4 },
  /* el páramo */
  { t: 88.6, who: 'lucio', mood: 'grave', txt: 'No viene a por mí.', face: { wide: true, thread: true }, hold: .2 },
  { t: 91.6, who: 'lucio', mood: 'grave', txt: 'Va hacia el lago...', face: { thread: true }, hold: 0 },
  { t: 94.4, who: 'lucio', mood: 'grave', txt: 'Hacia la chica de la cinta.', face: { thread: true }, hold: .2 },
  { t: 97.0, who: 'lucio', mood: 'grave', txt: 'Eso no era parte del trato.', face: { sad: true, thread: true }, hold: .6 },
  /* el patio */
  { t: 101.0, who: 'ofelia', txt: '¿Habéis visto la luna? Está... verde.', face: { wide: true, mark: true }, hold: 0 },
  { t: 104.0, who: 'pabilo', mood: 'prisa', txt: '¡Ofelia!', face: { ...PV3, wide: true, thread: true }, hold: .2 },
  { t: 106.2, who: 'candela', txt: 'Busca a quien no pertenece al pacto.', face: { angry: true, thread: true }, hold: .2 },
  { t: 109.4, who: 'ofelia', txt: 'Lo sé. Desde la primera luna.', face: { sad: true, mark: true }, hold: .2 },
  { t: 112.6, who: 'pabilo', txt: '¿Y no dijiste nada?', face: { ...PV3, thread: true }, hold: .2 },
  { t: 115.2, who: 'ofelia', txt: 'No quería ser otra carga.', face: { sad: true, mark: true }, hold: .4 },
  { t: 128.0, who: 'candela', txt: 'Esta vez no la rescato.', face: { thread: true }, hold: .2 },
  { t: 130.4, who: 'pabilo', mood: 'grave', txt: 'Iremos.', face: { ...PV3, angry: true, thread: true }, hold: 0 },
  { t: 132.0, who: 'candela', txt: 'Juntos.', face: { happy: true, thread: true }, hold: .4 },
  /* el entrenamiento */
  { t: 135.0, who: 'ofelia', mood: 'prisa', txt: '¡Escudo!', face: {}, hold: 0 },
  { t: 138.0, who: 'candela', mood: 'prisa', txt: '¡Me pisas el escudo!', face: { angry: true, thread: true }, hold: 0 },
  { t: 140.0, who: 'pabilo', mood: 'prisa', txt: '¡Tú me lo pisas a mí!', face: { ...PV3, angry: true, thread: true }, hold: .2 },
  { t: 142.6, who: 'ofelia', txt: 'Otra vez. A la vez.', face: {}, hold: 0 },
  { t: 145.0, who: 'ofelia', txt: 'Como cuando erais niños.', face: { happy: true }, hold: .4 },
  { t: 147.4, who: 'pabilo', txt: '¿A la de tres?', face: { ...PV3, happy: true, thread: true }, hold: 0 },
  { t: 149.4, who: 'candela', txt: 'A la de tres.', face: { happy: true, thread: true }, hold: 0 },
  { t: 151.2, who: 'candela', mood: 'prisa', txt: '¡Muralla!', face: { happy: true, thread: true }, hold: .2 },
  { t: 154.0, who: 'ofelia', mood: 'prisa', txt: '¡Eso es!', face: { happy: true }, hold: .2 },
  { t: 156.4, who: 'pabilo', txt: 'Como antes.', face: { ...PV3, happy: true, thread: true }, hold: 0 },
  { t: 158.0, who: 'candela', txt: 'Como antes.', face: { happy: true, thread: true }, hold: .4 },
  /* la víspera */
  { t: 162.0, who: 'pabilo', txt: 'Mañana es la última luna.', face: { ...PV3, sad: true, thread: true }, hold: .2 },
  { t: 165.0, who: 'pabilo', mood: 'bajito', txt: 'Si sale mal...', face: { ...PV3, sad: true, thread: true }, hold: 0 },
  { t: 167.6, who: 'ofelia', txt: 'No va a salir mal.', face: { mark: true }, hold: .2 },
  { t: 170.4, who: 'pabilo', txt: 'Todos dicen que eres fría.', face: { ...PV3, thread: true }, hold: .2 },
  { t: 173.4, who: 'ofelia', txt: 'Fría por fuera, ¿recuerdas?', face: { smirk: true, mark: true }, hold: .2 },
  { t: 176.4, who: 'pabilo', txt: '...Cálida por dentro.', face: { ...PV3, happy: true, thread: true }, hold: .4 },
  { t: 178.6, who: 'candela', mood: 'bajito', txt: 'Mejor no molesto.', face: { happy: true, thread: true }, hold: .4 },
  /* la última luna */
  { t: 189.6, who: 'lucio', mood: 'grave', txt: 'Habéis venido.', face: { lidded: true, thread: true }, hold: .2 },
  { t: 192.0, who: 'candela', txt: 'Nos citaste tú.', face: { thread: true }, hold: .2 },
  { t: 194.6, who: 'lucio', mood: 'grave', txt: 'La maldición quiere a la chica.', face: { sad: true, thread: true }, hold: 0 },
  { t: 197.4, who: 'lucio', mood: 'grave', txt: 'Yo no quería esto.', face: { sad: true, thread: true }, hold: 0 },
  { t: 199.6, who: 'pabilo', txt: 'Pues mira al cielo.', face: { ...PV3, angry: true, thread: true }, hold: 0 },
  { t: 202.0, who: 'ofelia', mood: 'miedo', txt: 'Pábilo...', face: { wide: true, mark: true }, hold: 0 },
  { t: 204.2, who: 'pabilo', mood: 'prisa', txt: '¡Ofelia!', face: { ...PV3, wide: true, thread: true }, hold: 0 },
  { t: 206.0, who: 'candela', mood: 'prisa', txt: '¡Eh, tú! ¡Soplo!', face: { angry: true, thread: true }, hold: 0 },
  { t: 208.0, who: 'candela', mood: 'prisa', txt: '¡Ven a por mí!', face: { angry: true, thread: true }, hold: .2 },
  { t: 215.0, who: 'lucio', mood: 'miedo', txt: 'No puede apagarla...', face: { wide: true, thread: true }, hold: 0 },
  { t: 217.6, who: 'lucio', mood: 'grave', txt: '...así que se lleva su magia.', face: { wide: true, thread: true }, hold: .2 },
  { t: 220.0, who: 'candela', mood: 'bajito', txt: 'Que se la lleve.', face: { happy: true, flame: 'off', thread: true }, hold: .4 },
  { t: 223.0, who: 'ofelia', txt: 'Candela...', face: { sad: true, mark: true }, hold: 0 },
  { t: 226.0, who: 'pabilo', txt: 'Sigue ahí. Dentro del hilo.', face: { ...PV3, sad: true, thread: true }, hold: 0 },
  { t: 229.0, who: 'ofelia', txt: 'Mientras haya hilo, volverá.', face: { sad: true, mark: true }, hold: .6 },
  /* el perdón */
  { t: 239.6, who: 'pabilo', txt: 'Lucio.', face: { ...PV3, sad: true, thread: true }, hold: 0 },
  { t: 241.4, who: 'pabilo', txt: 'Te perdono.', face: { ...PV3, sad: true, thread: true }, hold: .2 },
  { t: 243.8, who: 'lucio', txt: '¿Por qué?', face: { wide: true, thread: true }, hold: 0 },
  { t: 246.0, who: 'pabilo', txt: 'Porque ella vale más que mi rencor.', face: { ...PV3, happy: true, thread: true }, hold: .4 },
  { t: 256.6, who: 'ofelia', txt: 'Se va...', face: { happy: true }, hold: .2 },
  { t: 261.0, who: 'lucio', txt: 'Lo siento, Candela.', face: { sad: true }, hold: .2 },
  { t: 263.4, who: 'candela', mood: 'bajito', txt: 'Ya lo sé.', face: { happy: true, flame: 'off' }, hold: .6 },
  /* la primavera */
  { t: 267.0, who: 'candela', txt: 'A ver si esta vez...', face: { flame: 'off' }, hold: 0 },
  { t: 270.8, who: 'candela', mood: 'prisa', txt: '¡Oh!', face: { wide: true, fk: .32, fl: 0 }, hold: 0 },
  { t: 272.6, who: 'candela', txt: 'Pequeña. Pero mía.', face: { happy: true, tears: true, fk: .32, fl: 0 }, hold: .4 },
  { t: 275.4, who: 'ofelia', txt: 'Te queda bien.', face: { happy: true, ribbon: true }, hold: .4 },
  { t: 281.6, who: 'lucio', mood: 'bajito', txt: '¿Puedo?', face: { sad: true }, hold: 0 },
  { t: 283.8, who: 'candela', txt: 'Siempre pudiste.', face: { happy: true, fk: .32, fl: 0 }, hold: .4 },
  { t: 289.0, who: 'pabilo', txt: 'Sin hilos.', face: { ...PV3, happy: true }, hold: 0 },
  { t: 291.4, who: 'ofelia', txt: 'Solo los que uno elige.', face: { happy: true, ribbon: true }, hold: .8 },
  /* las luces */
  { t: 317.6, who: 'tito', txt: '¡Ha recuperado su llama!', face: { happy: true, tears: true }, hold: .2 },
  { t: 320.6, who: 'pipa', mood: 'prisa', txt: '¡Otra vez! ¡Otra vez!', face: { happy: true }, hold: .2 },
  { t: 323.6, who: 'valeria', txt: '¡Y Lucio se ha quedado!', face: { happy: true }, hold: .2 },
  { t: 326.6, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .4 },
  { t: F3.MAYOR + 1.4, who: 'prospero', mood: 'prisa', txt: '¡Gracias, Almagre! ¡El cine se queda!', face: { happy: true, sash: true }, hold: .4 },
  { t: 342.4, who: 'prospero', mood: 'prisa', txt: '¡Hasta la próxima función!', face: { happy: true, sash: true }, hold: .6 },
];
const LABELS = [{ t0: .6, t1: 4.4, big: '19:30', small: 'SÁBADO · LA ÚLTIMA FUNCIÓN', col: '#ffd84a' }];
const ROTULOS = [[37.4, 41.0, 'SALA VERDÍN', 'bajo el lago · primera luna'], [84.4, 88.4, 'EL PÁRAMO', 'la ruina de Lucio'], [100.4, 104.0, 'SEGUNDA LUNA', 'el patio de Cirial'],
  [134.4, 138.0, 'EL GRAN SALÓN', 'una semana después'], [160.4, 164.0, 'LA VÍSPERA', 'la torre del este'], [184.4, 188.6, 'VELILLA', 'la última luna'], [266.4, 270.0, 'VELILLA', 'en primavera']];
const SEQ = [
  [0, t => sceneCine3(t)], [P3.A, t => scenePrologo3(t), 'cut'], [VE.A, t => sceneVerdin(t), 'fade'], [BI3.A, t => sceneBiblioteca3(t), 'fade'], [LV.A, t => sceneParamoLucio(t), 'fade'],
  [SL.A, t => scenePatio3(t), 'fade'], [EN.A, t => sceneEntreno(t), 'fade'], [VI.A, t => sceneVispera(t), 'fade'], [UL.A, t => sceneUltima(t), 'fade'], [PE.A, t => scenePerdon(t), 'cut'],
  [PR.A, t => scenePrimavera(t), 'fade'], [FI.A, t => sceneFin(t), 'fade'], [F3.A, t => sceneCine3Final(t), 'cut'],
];
const speakerY = d => POS[d.who] ?? 0;
const enPeli = t => t >= FN.FILM[0] && t < FN.FILM[1];
const FILM = {
  DUR: FN.END,
  CHAPTERS: [[0, 'La última función'], [P3.A, 'La Última Luna'], [VE.A, 'La sala Verdín'], [BI3.A, 'El libro'], [LV.A, 'El páramo'], [SL.A, 'La segunda luna'], [EN.A, 'El escudo doble'], [VI.A, 'La víspera'],
    [UL.A, 'La última luna'], [PE.A, 'El perdón'], [PR.A, 'La primavera'], [FI.A, 'Fin'], [F3.A, 'La ovación']],
  fonts: ['700 20px "Cinzel"', '400 20px "Cinzel"', '20px "Bebas Neue"', '700 20px "Caveat"', '20px "Space Mono"', '700 20px "Space Mono"'],
  load: [['Abriendo el Teatro Principal…', () => teatroPaint()], ['Colgando la pantalla…', () => cinePaint()], ['Encendiendo el farol de Velilla…', () => porchePaint()], ['Empedrando el patio de Cirial…', () => patioPaint()],
    ['Sumergiendo la sala Verdín…', () => verdinPaint()], ['Abriendo la biblioteca…', () => salonPaint()], ['Subiendo a la torre…', () => torrePaint()], ['Cruzando el páramo…', () => paramoPaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsJ3(), audioInit: () => filmAudioInitJ(), beds: (t, n) => filmBedsJ3(t, n), fade: t => 1 - sm((t - (FN.END - 2.6)) / 2.6),
  draw(t) {
    JT = t; POS = {};
    drawSeq(t);
    if (enPeli(t)) { cineBandas(t, 1); for (const R of ROTULOS) rotuloPeli(t, R); }
    fadeTo('#000', 1 - sm(t / 1.6));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
