/* =====================================================================
   EL JURAMENTO ROTO · I · la película: diálogos, rótulos, montaje (el cine por fuera, la película por dentro)
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  nino: { cps: 22, every: 2, pitch: 1.4, wave: 'square', vol: .04, dur: .045, glide: 1.12 },
  grave: { cps: 16, every: 2, pitch: .86, wave: 'triangle', vol: .05, dur: .06 },
});
const FN = { FILM: [CI.END, CF.A], END: CF.END };
const NINO = { nino: true };
const DLG = [
  /* el cine */
  { t: 4.4, who: 'pipa', mood: 'prisa', txt: '¡Corre, Tito! ¡Primera fila!', face: { happy: true }, hold: .1 },
  { t: 6.2, who: 'tito', mood: 'prisa', txt: '¡Que se me caen las palomitas!', face: { wide: true }, hold: 0 },
  { t: 8.5, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: 0 },
  { t: 9.6, who: 'valeria', txt: 'Dicen que es de magos.', face: { happy: true }, hold: .2 },
  { t: 11.8, who: 'teo', mood: 'prisa', txt: '¡Shhh! ¡Que sale el alcalde!', face: { happy: true }, hold: .2 },
  { t: 15.0, who: 'prospero', mood: 'prisa', txt: '¡Vecinos! Hoy este teatro estrena algo nuevo...', face: { happy: true, sash: true }, hold: .1 },
  { t: 18.6, who: 'prospero', txt: '...¡su primer cine!', face: { happy: true, sash: true }, hold: .3 },
  { t: 20.8, who: 'prospero', mood: 'prisa', txt: '¡Queda inaugurado el Cine de Almagre!', face: { happy: true, sash: true }, hold: .4 },
  { t: CI.MAGOS, who: 'prospero', txt: 'Y para estrenarlo... ¡una de magos!', face: { happy: true, sash: true }, hold: .2 },
  { t: CI.BIEN + .4, who: 'pipa', mood: 'prisa', txt: '¡Bieeen!', face: { happy: true }, hold: .3 },
  /* Velilla: el juramento */
  { t: 56.0, who: 'lucio', mood: 'nino', txt: 'Juremos algo. Algo de verdad.', face: NINO, hold: .3 },
  { t: 59.4, who: 'candela', mood: 'nino', txt: '¡Un juramento de cera!', face: { nino: true, happy: true }, hold: .2 },
  { t: 62.6, who: 'pabilo', mood: 'nino', txt: '...Eso es para siempre.', face: NINO, hold: .2 },
  { t: 65.2, who: 'lucio', mood: 'nino', txt: 'Por eso.', face: NINO, hold: .6 },
  { t: 74.4, who: 'lucio', mood: 'nino', txt: 'Nada...', face: { nino: true, thread: true }, hold: 0 },
  { t: 75.6, who: 'candela', mood: 'nino', txt: '...nos...', face: { nino: true, thread: true }, hold: 0 },
  { t: 76.8, who: 'pabilo', mood: 'nino', txt: '...apagará.', face: { nino: true, thread: true, happy: true }, hold: .8 },
  /* Cirial */
  { t: 87.0, who: 'candela', mood: 'prisa', txt: '¡Mirad! ¡Las torres son velas!', face: { happy: true }, hold: .3 },
  { t: 90.2, who: 'lucio', txt: 'Algún día, una llevará mi nombre.', face: { lidded: true }, hold: .4 },
  { t: 106.2, who: 'candela', mood: 'prisa', txt: '¡Mira, Lucio! ¡Chispas de colores!', face: { happy: true }, hold: .1 },
  { t: 108.6, who: 'lucio', txt: 'Bonitas. Las mías llegan más alto.', face: { smirk: true }, hold: .1 },
  { t: 118.0, who: 'lucio', txt: '¿Qué escribes?', face: { lidded: true }, hold: 0 },
  { t: 120.0, who: 'pabilo', txt: 'Nada.', face: { wide: true }, hold: 0 },
  { t: 121.0, who: 'lucio', mood: 'grave', txt: '...Ya veo.', face: { smirk: true }, hold: .4 },
  /* el Torneo */
  { t: 125.0, who: 'cirila', txt: '¡Alumnos! Este año vuelve el Torneo de Chispas.', face: {}, hold: .1 },
  { t: 128.2, who: 'cirila', txt: 'Quien gane será la Primera Llama de Cirial.', face: { happy: true }, hold: .2 },
  { t: 131.4, who: 'candela', mood: 'prisa', txt: '¡Me apunto! ¡La primera!', face: { happy: true }, hold: .3 },
  { t: 142.6, who: 'candela', mood: 'prisa', txt: '¿¡Quién ha tachado mi nombre!?', face: { angry: true }, hold: .1 },
  { t: 145.4, who: 'lucio', txt: 'Fue Pábilo.', face: { lidded: true }, hold: 0 },
  { t: 147.0, who: 'lucio', txt: 'Dice que tu llama es un peligro.', face: { lidded: true }, hold: .2 },
  { t: 149.4, who: 'lucio', txt: 'Candela leyó tu cuaderno en voz alta.', face: { lidded: true }, hold: 0 },
  { t: 152.0, who: 'lucio', mood: 'grave', txt: 'Toda la sala común se rió.', face: { smirk: true }, hold: .4 },
  /* las cartas, la torre, la biblioteca */
  { t: 159.0, who: 'candela', txt: 'Mentiroso.', face: { angry: true }, hold: .4 },
  { t: 162.6, who: 'candela', mood: 'prisa', txt: 'Todas. Que ardan todas.', face: { angry: true }, hold: .4 },
  { t: 172.6, who: 'ofelia', txt: '...Esta no.', face: {}, hold: .6 },
  { t: 187.4, who: 'pabilo', txt: '¿Hola?', face: { wide: true, fk: .4 }, hold: .6 },
  { t: 196.4, who: 'pabilo', txt: '¿De quién es?', face: { wide: true }, hold: .2 },
  { t: 204.4, who: 'pabilo', txt: '...Gracias.', face: { happy: true }, hold: .4 },
  /* el entrenamiento */
  { t: 210.4, who: 'ofelia', txt: 'Así no.', face: {}, hold: 0 },
  { t: 212.0, who: 'ofelia', txt: 'Te escondes detrás del escudo.', face: {}, hold: 0 },
  { t: 214.6, who: 'ofelia', mood: 'prisa', txt: '¡Muralla!', face: {}, hold: .2 },
  { t: 220.2, who: 'pabilo', mood: 'prisa', txt: '¡Suelta!', face: { angry: true }, hold: .2 },
  { t: 224.6, who: 'pabilo', txt: '¿Por qué me ayudas?', face: {}, hold: .2 },
  { t: 227.0, who: 'ofelia', txt: '...Porque mirar desde lejos cansa.', face: { happy: true }, hold: .6 },
  /* el Fanal */
  { t: 233.0, who: 'cirila', txt: 'Que cada llama diga su color verdadero.', face: {}, hold: .2 },
  { t: 236.4, who: 'cirila', txt: '¡Ámbar!', face: { happy: true }, hold: .2 },
  { t: FA.SAY, who: 'cirila', mood: 'prisa', txt: '...¡VERDÍN!', face: { wide: true }, hold: .2 },
  { t: CF.FANAL[0] + .8, who: 'tito', mood: 'miedo', txt: '¡Se ha vuelto verde!', face: { wide: true }, hold: .3 },
  /* la final */
  { t: 254.0, who: 'candela', mood: 'prisa', txt: '¡Ahora! ¡La chispa doble!', face: { happy: true }, hold: 0 },
  { t: TF.SAY, who: 'cirila', mood: 'prisa', txt: '¡Lucio Velarde, Primera Llama de Cirial!', face: { happy: true }, hold: .2 },
  { t: 262.6, who: 'candela', mood: 'prisa', txt: '¡Lo ganamos juntos!', face: { happy: true }, hold: 0 },
  { t: 265.0, who: 'lucio', txt: '¿Juntos?', face: { lidded: true }, hold: 0 },
  { t: 266.4, who: 'lucio', mood: 'grave', txt: 'Solo eras conveniente.', face: { smirk: true }, hold: .2 },
  /* el duelo */
  { t: DU.CALL, who: 'candela', mood: 'prisa', txt: '¡Velarde! Aquí. Ahora.', face: { angry: true }, hold: .2 },
  { t: DU.TURN, who: 'lucio', txt: 'Como quieras.', face: { lidded: true, smirk: true }, hold: .2 },
  { t: DU.C1, who: 'candela', mood: 'prisa', txt: '¡Chispazo!', face: { angry: true }, hold: 0 },
  { t: DU.C2, who: 'lucio', mood: 'prisa', txt: '¡Chispazo!', face: { angry: true }, hold: 0 },
  { t: DU.SOPLO, who: 'lucio', mood: 'grave', txt: '¡Soplo Negro!', face: { angry: true, flame: 'negro' }, hold: 0 },
  { t: CF.SOPLO[0] + .6, who: 'fermin', mood: 'miedo', txt: '¡No miro, no miro!', face: { worry: true, sweat: true }, hold: .2 },
  { t: DU.MUR, who: 'ofelia', mood: 'prisa', txt: '¡Muralla!', face: { angry: true }, hold: 0 },
  { t: DU.SUELTA, who: 'pabilo', mood: 'prisa', txt: '¡Suelta!', face: { angry: true, flame: 'verdin', scarf: 'verdin' }, hold: .4 },
  { t: 303.4, who: 'cirila', txt: 'Velarde.', face: {}, hold: 0 },
  { t: 305.0, who: 'cirila', mood: 'grave', txt: 'El Soplo Negro está prohibido. Aquí y en todas partes.', face: {}, hold: .2 },
  { t: 309.0, who: 'lucio', mood: 'grave', txt: 'Esto no ha terminado, Pábilo.', face: { angry: true, fk: .6 }, hold: .4 },
  { t: DE.SAY, who: 'candela', txt: 'Pábilo, yo...', face: { sad: true }, hold: .8 },
  /* las luces del cine */
  { t: 375.6, who: 'pipa', mood: 'prisa', txt: '¿¡Continuará!?', face: { wide: true }, hold: .2 },
  { t: 378.0, who: 'tito', mood: 'miedo', txt: '¿Y la carta? ¿La va a leer?', face: { tears: true, sad: true }, hold: .2 },
  { t: 381.0, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .4 },
  { t: CF.MAYOR + 1.4, who: 'prospero', mood: 'prisa', txt: '¡La segunda parte, el sábado que viene!', face: { happy: true, sash: true }, hold: .4 },
];
const LABELS = [{ t0: .6, t1: 4.2, big: '19:30', small: 'SÁBADO · TEATRO PRINCIPAL', col: '#ffd84a' }];
/* los rótulos de dentro de la película (Cinzel, abajo a la izquierda, sobre la banda negra) */
const ROTULOS = [[52.6, 56.4, 'VELILLA', 'seis inviernos antes'], [80.6, 84.8, 'ACADEMIA CIRIAL', 'seis años después'], [206.4, 209.8, 'INVIERNO', 'el patio de los arcos'], [252.4, 255.4, 'LA FINAL', 'Torneo de Chispas']];
/* el montaje: 'cut' = corte seco; 'fade' = fundido a negro de 1 s alrededor del corte; 'right'/'center' = cortinilla pixel */
const SEQ = [
  [0, t => sceneCineSala(t)], [PRO.A, t => scenePrologo(t), 'cut'], [NI.A, t => sceneNinez(t), 'fade'], [LA.A, t => sceneLlegada(t), 'fade'], [PA.A, t => scenePatioOtono(t), 'fade'],
  [AN.A, t => sceneAnuncio(t), 'fade'], [ME.A, t => sceneMentiras(t), 'fade'], [CRT.A, t => sceneCartas(t), 'fade'], [TR.A, t => sceneTorreLluvia(t), 'fade'], [BI.A, t => sceneBiblioteca(t), 'fade'],
  [EN.A, t => sceneEntreno(t), 'fade'], [FA.A, t => sceneFanal(t), 'fade'], [TF.A, t => sceneTorneo(t), 'fade'], [DU.A, t => sceneDuelo(t), 'fade'], [DE.A, t => sceneDespues(t), 'fade'],
  [EP.A, t => sceneEpilogo(t), 'fade'], [CO.A, t => sceneContinuara(t), 'fade'], [CF.A, t => sceneCineFinal(t), 'cut'],
];
const speakerY = d => POS[d.who] ?? 0;
const enPeli = t => t >= FN.FILM[0] && t < FN.FILM[1] && !win(t, ...CF.FANAL) && !win(t, ...CF.SOPLO);
const FILM = {
  DUR: FN.END,
  CHAPTERS: [[0, 'El Cine de Almagre'], [PRO.A, 'El Juramento Roto'], [NI.A, 'Velilla'], [LA.A, 'Cirial'], [PA.A, 'El cuaderno'], [AN.A, 'El Torneo'], [ME.A, 'Las mentiras'], [CRT.A, 'Las cartas'], [TR.A, 'La torre'],
    [BI.A, 'La cinta verde'], [EN.A, 'Invierno'], [FA.A, 'La Prueba del Fanal'], [TF.A, 'La final'], [DU.A, 'El duelo'], [DE.A, 'Después'], [EP.A, 'La carta'], [CO.A, 'Continuará'], [CF.A, 'Las luces']],
  fonts: ['700 20px "Cinzel"', '400 20px "Cinzel"', '20px "Bebas Neue"', '700 20px "Caveat"', '20px "Space Mono"', '700 20px "Space Mono"'],
  load: [['Abriendo el Teatro Principal…', () => teatroPaint()], ['Colgando la pantalla…', () => cinePaint()], ['Encendiendo el farol de Velilla…', () => porchePaint()], ['Llenando el Lago Pabilero…', () => lagoPaint()],
    ['Empedrando el patio de Cirial…', () => patioPaint()], ['Encendiendo el Gran Fanal…', () => salonPaint()], ['Subiendo a la Torre del Este…', () => torrePaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsJ1(), audioInit: () => filmAudioInitJ(), beds: (t, n) => filmBedsJ1(t, n), fade: t => 1 - sm((t - (FN.END - 2.6)) / 2.6),
  draw(t) {
    JT = t; POS = {};
    drawSeq(t);
    if (enPeli(t)) { cineBandas(t, 1); for (const R of ROTULOS) rotuloPeli(t, R); }
    fadeTo('#000', 1 - sm(t / 1.6));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
