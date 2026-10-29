/* =====================================================================
   ALMAGRE STUDIOS · la presentación del canal: diálogos y montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  fantasma: { cps: 15, every: 1, pitch: .92, wave: 'triangle', vol: .05, dur: .1, glide: 1.22, pause: 1.4 },
  nina: { cps: 24, every: 2, pitch: 1, wave: 'square', vol: .04, dur: .045, glide: 1.15 },
});
const DLG = [
  { t: AS.HOLA, who: 'severino', mood: 'prisa', txt: '¡Damas y caballeros! ¡Vecinos de Almagre!', face: { happy: true }, hold: .3 },
  { t: AS.PANT, who: 'severino', txt: '...Y vecinos del otro lado de la pantalla.', face: { happy: true }, hold: .3 },
  { t: AS.BIEN, who: 'severino', mood: 'prisa', txt: '¡Bienvenidos a Almagre Studios!', face: { happy: true }, hold: .6 },
  { t: AS.AQUI, who: 'severino', txt: 'Aquí se estrenan las historias de nuestro pueblo.', face: { happy: true }, hold: .3 },
  { t: AS.TODO, who: 'severino', txt: 'Tenemos de todo. Por ejemplo...', face: { happy: true }, hold: .2 },
  { t: AS.CUAC, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true, shades: true }, hold: .6 },
  { t: AS.BUU, who: 'pituca', mood: 'nina', txt: '¡Buuu!', face: { laugh: true }, hold: .3 },
  { t: AS.AY, who: 'fermin', mood: 'miedo', txt: '¡¡Aaay!!', face: { wide: true }, hold: .6 },
  { t: AS.CAFE, who: 'valeria', txt: '...Con café. Para llevar.', face: { happy: true, wink: true }, hold: .4 },
  { t: AS.ACC, who: 'pipa', mood: 'prisa', txt: '¡¡ACCIÓN!!', face: { happy: true }, hold: .8 },
  { t: AS.YMAS, who: 'severino', txt: 'Y, por supuesto...', face: { happy: true }, hold: .2 },
  { t: AS.POP[0] + 1.0, who: 'beige', txt: 'Sinergia.', face: { angry: true }, hold: .1 },
  { t: AS.POP[1] + 1.6, who: 'duplex', txt: 'Encantada.', face: {}, hold: .1 },
  { t: 44.2, who: 'botones', txt: '¿A qué planta?', face: { happy: true }, hold: .3 },
  { t: 45.6, who: 'tempano', txt: 'Brrr.', face: { blow: true }, hold: .1 },
  { t: AS.CASI, who: 'severino', txt: 'Que se portan bien. ...Casi siempre.', face: { happy: true }, hold: .6 },
  { t: AS.BOTON, who: 'severino', mood: 'prisa', txt: 'Y antes de irse... ¡el botón de suscribirse!', face: { happy: true }, hold: .3 },
  { t: AS.MIRAN + .3, who: 'botones', mood: 'prisa', txt: '¡¿Yo?! ¡No me pulsen todos a la vez!', face: { wide: true }, hold: .3 },
  { t: AS.SOLO, who: 'ramiro', mood: 'tecnico', txt: 'Solo uno.', face: { spy: true, shades: true }, hold: .6 },
  { t: AS.DING, who: 'botones', txt: '...Ding.', face: { blush: true }, hold: .8 },
  { t: AS.CAMP, who: 'severino', mood: 'prisa', txt: '¡Y la campanita, para no perderse nada!', face: { happy: true }, hold: .2 },
  { t: AS.AY2, who: 'fermin', mood: 'miedo', txt: '¡¡Aaay!!', face: { wide: true }, hold: .5 },
  { t: AS.PRONTO, who: 'severino', mood: 'prisa', txt: '¡Nuevas historias, muy pronto!', face: { happy: true }, hold: .6 },
];
const LABELS = [{ t0: 1.0, t1: 4.2, big: '21:00', small: 'TEATRO PRINCIPAL DE ALMAGRE', col: '#ffd884' }];
const SEQ = [[0, t => scenePresentacion(t)], [AS.CARD, t => cartelAlmagre(t, AS.CARD, AS.END), 'cut']];
function drawSeq(t) { let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0]) i++; SEQ[i][1](t); }
const FILM = {
  DUR: AS.END,
  CHAPTERS: [[0, 'Se abre el telón'], [AS.ESP, 'Espías'], [AS.SUS, 'Sustos'], [AS.AMOR, 'Amor'], [AS.CINE, 'Cine'], [AS.YMAS, 'Villanos'], [AS.BOTON, 'El botón'], [AS.CAMP, 'La campanita'], [AS.CARD, 'Almagre Studios']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Colgando el telón del Teatro Principal…', () => teatroPaint()], ['Afinando el piano…', () => pianoPaint()], ['Preparando la utilería…', () => ttPaint()],
    ['Afinando las voces…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsAS(), audioInit: () => filmAudioInitAS(), beds: (t, n) => filmBedsAS(t, n), fade: t => 1 - sm((t - (AS.END - 2.8)) / 2.8),
  draw(t) {
    POS = {}; if (typeof noxBegin === 'function') noxBegin();
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 1.6));
    dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
