/* =====================================================================
   ¡TIC, TAC, TALENTO! · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  fantasma: { cps: 15, every: 1, pitch: .92, wave: 'triangle', vol: .05, dur: .1, glide: 1.22, pause: 1.4 },
  nina: { cps: 24, every: 2, pitch: 1, wave: 'square', vol: .04, dur: .045, glide: 1.15 },
});
const FN = { A: 398.0, END: 412.0 };
const DLG = [
  /* prólogo */
  { t: 6.8, who: 'severino', txt: '¡Esta noche, gran gala de talentos! Un minuto por artista.', face: { happy: true }, hold: .3 },
  { t: 10.4, who: 'severino', mood: 'prisa', txt: '¡Usted! ¡El del millón!', face: { wide: true }, hold: .3 },
  { t: 12.6, who: 'fermin', mood: 'miedo', txt: '¡Yo no salí corriendo! ...Bueno, sí.', face: { wide: true }, hold: .3 },
  { t: 15.8, who: 'severino', txt: 'Esta noche todo Almagre sube al escenario. Y usted también.', face: { happy: true }, hold: .2 },
  { t: 19.6, who: 'fermin', mood: 'miedo', txt: 'Pero si mi único talento es temblar.', face: { worry: true, sweat: true }, hold: .3 },
  { t: 22.8, who: 'severino', txt: 'Exacto.', face: { happy: true }, hold: .6 },
  { t: 24.4, who: 'fermin', mood: 'miedo', txt: '¿...Exacto?', face: { wide: true }, hold: 1.0 },
  /* entre bambalinas */
  { t: 44.2, who: 'lola', mood: 'prisa', txt: '¡Mi, mi, miiii!', face: { sing: true }, hold: .2 },
  { t: 46.4, who: 'prospero', txt: '¡Uy! Perdón, señor foco.', face: { wide: true }, hold: .3 },
  { t: 49.4, who: 'severino', mood: 'prisa', txt: '¡Cinco minutos! ¡Cinco minutos, señores!', face: { wide: true }, hold: .3 },
  { t: 53.0, who: 'fermin', mood: 'miedo', txt: 'No puedo, no puedo, no puedo...', face: { worry: true, sweat: true }, hold: .3 },
  { t: 56.4, who: 'severino', txt: 'Usted cierra la gala, señor Arrieta.', face: { happy: true }, hold: .3 },
  { t: 59.4, who: 'fermin', mood: 'prisa', txt: '¡¿Yo?!', face: { mouthO: true }, hold: .4 },
  { t: 61.0, who: 'pituca', mood: 'nina', txt: '¡Jiji! ¡Tiembla, Fermín!', face: { laugh: true }, hold: .4 },
  { t: 64.0, who: 'severino', mood: 'prisa', txt: '¡A sus puestos! ¡Se apagan las luces!', face: { happy: true }, hold: .4 },
  /* la apertura */
  { t: 78.6, who: 'severino', mood: 'prisa', txt: '¡Damas, caballeros y fantasmas! ¡Bienvenidos a la Gran Gala Tic-Tac!', face: { happy: true }, hold: .3 },
  { t: 83.2, who: 'severino', txt: 'Cada artista tiene un minuto. ¡Ni un segundo más!', face: { happy: true }, hold: .3 },
  { t: 87.2, who: 'severino', txt: 'Nuestro jurado: Rosa Mijares, Doña Paz y la Tetera.', face: { happy: true }, hold: .4 },
  /* los números */
  { t: 92.4, who: 'severino', mood: 'prisa', txt: '¡De Brasa y Bruma y de Molienda: Teo y Valeria!', face: { happy: true }, hold: .2 },
  { t: 99.4, who: 'teo', mood: 'prisa', txt: '¡Fuego!', face: { mouthO: true }, hold: .6 },
  { t: 108.6, who: 'valeria', txt: 'Y un corazón. Para llevar.', face: { happy: true, wink: true }, hold: .5 },
  { t: 124.4, who: 'severino', txt: '¡De la Mansión Ulloa, la familia Ulloa! ...Y su piano.', face: { happy: true }, hold: .2 },
  { t: 129.0, who: 'rosaura', mood: 'fantasma', txt: 'Un vals de 1887, para ustedes.', face: {}, hold: .3 },
  { t: 150.4, who: 'evaristo', mood: 'fantasma', txt: '¡Ese piano! ¡Modales!', face: { angry: true }, hold: .3 },
  { t: 156.4, who: 'severino', mood: 'prisa', txt: '¡Con ustedes, el alcalde y su sombrero sin fondo!', face: { happy: true }, hold: .2 },
  { t: 176.4, who: 'prospero', txt: '¿Pero cómo cabéis ahí dentro?', face: { talk: true, noHat: true }, hold: .2 },
  { t: 178.8, who: 'clemencia', txt: 'Hay sitio de sobra, querido.', face: { happy: true }, hold: .3 },
  { t: 182.8, who: 'secamanos', txt: '¿Es aquí el baño?', face: { wide: true }, hold: .6 },
  { t: 188.4, who: 'severino', mood: 'prisa', txt: '¡El agente... digo, el pato Ramiro Lagos!', face: { happy: true }, hold: .2 },
  { t: 204.6, who: 'ramiro', mood: 'tecnico', txt: 'Tercera vez.', face: { spy: true, shades: true }, hold: .4 },
  { t: 209.6, who: 'rosa', txt: '...Lagos.', face: {}, hold: .4 },
  { t: 211.6, who: 'ramiro', mood: 'tecnico', txt: 'Ramiro Lagos.', face: { spy: true, shades: true }, hold: .5 },
  { t: 220.4, who: 'severino', mood: 'prisa', txt: '¡Los Becarios Bailarines, con el Doctor Beige y el Barón al viento!', face: { happy: true }, hold: .2 },
  { t: 224.6, who: 'becario', mood: 'prisa', txt: '¡Cinco, seis, siete, ocho!', face: { happy: true }, hold: .3 },
  { t: 240.6, who: 'beige', mood: 'prisa', txt: '¡Sinergia... con ritmo!', face: { party: true, laugh: true }, hold: .4 },
  { t: 252.4, who: 'severino', txt: '¡De la Reserva del Invernadero: Hortensia Verdejo!', face: { happy: true }, hold: .2 },
  { t: 256.4, who: 'hortensia', txt: 'Les he pedido a las semillas que se den prisa.', face: { talk: true }, hold: .4 },
  { t: 282.4, who: 'severino', mood: 'prisa', txt: '¡En directo desde Radio Medialuna: Lola Frecuencia!', face: { happy: true }, hold: .2 },
  { t: 286.6, who: 'lola', mood: 'prisa', txt: '¡Hola, Almagre! ¿Me oís?', face: { sing: true }, hold: .4 },
  { t: 305.0, who: 'paz', txt: '¡Esa es mi Lola!', face: { happy: true }, hold: .5 },
  { t: 318.4, who: 'severino', txt: 'Y para cerrar la gala... ¡Fermín Arrieta!', face: { happy: true }, hold: .3 },
  { t: 322.6, who: 'fermin', mood: 'miedo', txt: 'Y-y-yo... no sé hacer nada.', face: { worry: true, sweat: true }, hold: .4 },
  { t: 325.8, who: 'severino', txt: 'Haga lo que mejor sabe hacer.', face: { happy: true }, hold: .5 },
  { t: 349.0, who: 'fermin', mood: 'prisa', txt: '¡Esto sí sé hacerlo!', face: { happy: true }, hold: .5 },
  /* el veredicto */
  { t: 366.4, who: 'severino', mood: 'prisa', txt: 'El premio Tic-Tac es para... ¡Fermín Arrieta!', face: { happy: true }, hold: .3 },
  { t: 370.6, who: 'severino', txt: 'Y esta vez... ¿se queda a recogerlo?', face: { happy: true }, hold: .3 },
  { t: 373.8, who: 'fermin', mood: 'miedo', txt: 'S-s-sí.', face: { happy: true }, hold: .8 },
  /* la luz fantasma */
  { t: 386.0, who: 'severino', txt: 'Buenas noches, teatro.', face: { happy: true }, hold: .5 },
  { t: 393.4, who: 'pituca', mood: 'nina', txt: '¡Jiji!', face: { laugh: true }, hold: .8 },
];
const LABELS = [
  { t0: 1.0, t1: 4.4, big: '19:30', small: 'PLAZA MAYOR DE ALMAGRE', col: '#ffb070' },
  { t0: 42.2, t1: 44.0, big: '21:55', small: 'TEATRO PRINCIPAL · ENTRE BAMBALINAS', col: '#9ab4ff' },
  { t0: 72.6, t1: 75.8, big: '22:00', small: 'TEATRO PRINCIPAL · LA GALA', col: '#ffd884' },
  { t0: 384.2, t1: 385.8, big: '01:20', small: 'LA LUZ FANTASMA', col: '#c8d4ff' },
];
/* tras cada número, un contraplano del público aplaudiendo (salvo en el de Fermín, que tiene el suyo) */
function actScene(fn) { return t => { const a = actAt(t); if (a && a.id !== 'fermin' && t > a.run[1] + .4 && t < a.run[1] + 2.2) { scenePublico(t, { cheer: 1, clap: true }); return; } fn(t); }; }
const SEQ = [
  [0, t => scenePrologo(t)], [TI.A, t => sceneTitulos(t), 'center'], [BS.A, t => sceneBastidores(t), 'right'], [AP.A, t => sceneApertura(t), 'cut'],
  [ACTS[0].A, actScene(sceneTeo), 'cut'], [ACTS[1].A, actScene(sceneUlloa), 'cut'], [ACTS[2].A, actScene(sceneProspero), 'cut'], [ACTS[3].A, actScene(sceneRamiroA), 'cut'],
  [ACTS[4].A, actScene(sceneBecarios), 'cut'], [ACTS[5].A, actScene(sceneHortensia), 'cut'], [ACTS[6].A, actScene(sceneLola), 'cut'], [ACTS[7].A, t => sceneFermin(t), 'cut'],
  [VE.A, t => sceneVeredicto(t), 'cut'], [EPG.A, t => sceneEpilogo(t), 'center'], [FN.A, t => cartelFinTic(t, FN.A, FN.END), 'cut'],
];
function drawSeq(t) {
  let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0] - (SEQ[i + 1][2] === 'cut' ? 0 : 1)) i++;
  const [a, f, dir] = SEQ[i];
  if (i > 0 && dir !== 'cut' && t < a) pxWipe(() => SEQ[i - 1][1](t), () => f(t), clamp(t - (a - 1)), { dir });
  else f(t);
}
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: FN.END,
  CHAPTERS: [[0, 'El cartel'], [TI.A, 'Títulos'], [BS.A, 'Entre bambalinas'], [AP.A, 'La apertura'], [ACTS[0].A, 'Teo y Valeria'], [ACTS[1].A, 'Los Ulloa'], [ACTS[2].A, 'Don Próspero'], [ACTS[3].A, 'Ramiro Lagos'],
    [ACTS[4].A, 'Los Becarios Bailarines'], [ACTS[5].A, 'Hortensia'], [ACTS[6].A, 'Lola Frecuencia'], [ACTS[7].A, 'Fermín'], [A8.SHAKE, 'Las maracas'], [VE.A, 'El veredicto'], [EPG.A, 'La luz fantasma'], [FN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Amueblando las ventanas de la plaza…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ['Colgando el telón del Teatro Principal…', () => teatroPaint()], ['Afinando el piano de los Ulloa…', () => pianoPaint()], ['Preparando la utilería…', () => ttPaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsT(), audioInit: () => filmAudioInitT(), beds: (t, n) => filmBedsT(t, n), fade: t => 1 - sm((t - (FN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {}; if (typeof noxBegin === 'function') noxBegin();
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 2.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
