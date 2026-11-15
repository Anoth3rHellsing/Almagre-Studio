/* =====================================================================
   ¡TIEMBLA, FERMÍN! · la película: diálogos, rótulos, montaje de las once escenas y el reproductor
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  grito: { cps: 30, every: 1, pitch: 1.55, wave: 'square', vol: .055, shake: true, dur: .04, glide: 1.2 },
  fantasma: { cps: 15, every: 1, pitch: .92, wave: 'triangle', vol: .05, dur: .1, glide: 1.22, pause: 1.4 },
  nina: { cps: 24, every: 2, pitch: 1, wave: 'square', vol: .04, dur: .045, glide: 1.15 },
  tele: { cps: 24, every: 2, pitch: 1.05, wave: 'square', vol: .045, dur: .045 },
});
const DLG = [
  { t: 17.8, who: 'fermin', mood: 'miedo', txt: 'Uf... solo es una peli. Una peli normal.', face: { worry: true, sweat: true }, hold: 1.2 },
  { t: 26.4, who: 'fermin', mood: 'normal', txt: 'Tres meses... ¿De dónde saco yo tres meses?', face: { worry: true }, hold: 1 },
  { t: 30.6, who: 'severino', mood: 'tele', txt: '¿Es usted valiente?', face: { happy: true }, hold: .5 },
  { t: 33.0, who: 'severino', mood: 'tele', txt: '¡Una noche en la Mansión Ulloa!', face: { wide: true }, hold: .6 },
  { t: 36.2, who: 'severino', mood: 'tele', txt: 'Aguante hasta el amanecer y gane UN MILLÓN DE ALMADÓLARES.', face: { happy: true }, hold: .8 },
  { t: 42.0, who: 'fermin', mood: 'miedo', txt: '¿Un millón? Ni loco. ¡Ni-lo-co!', face: { wide: true, sweat: true }, hold: 1 },
  { t: 49.8, who: 'fermin', mood: 'miedo', txt: '¿Aló? ¿Mansión Ulloa? ...Acepto.', face: { worry: true, flat: true }, hold: .9 },
  { t: 77.5, who: 'severino', mood: 'normal', txt: 'Señor Arrieta. Puntual. Ji, ji.', face: { happy: true }, hold: .8 },
  { t: 81, who: 'severino', mood: 'normal', txt: 'Las reglas: de medianoche al amanecer.', face: {}, hold: .8 },
  { t: 85, who: 'severino', mood: 'normal', txt: 'Si sale antes de las seis... adiós millón.', face: { wide: true }, hold: .8 },
  { t: 89.5, who: 'fermin', mood: 'miedo', txt: '¿Y-y-y si hay fantasmas?', face: { wide: true, sweat: true }, hold: 1 },
  { t: 93, who: 'severino', mood: 'normal', txt: '¿Fantasmas? No hay. ...Casi.', face: { happy: true }, hold: 1.2 },
  { t: 128.5, who: 'fermin', mood: 'miedo', txt: 'Ho... ¿hola? Solo es una casa vieja.', face: { worry: true }, hold: 1 },
  { t: 133, who: 'fermin', mood: 'miedo', txt: 'Una casa vieja... normal... con retratos que me miran.', face: { wide: true, sweat: true }, hold: .8 },
  { t: 145, who: 'rosaura', mood: 'fantasma', txt: '¿Quién osa pisar mi alfombra?', face: { angry: true }, hold: .6 },
  { t: 149, who: 'fermin', mood: 'grito', txt: '¡AAAAAAH!', face: { wide: true, mouthO: true, melt: true }, hold: .5 },
  { t: 172.4, who: 'evaristo', mood: 'fantasma', txt: 'Hmm... el periódico de 1887. Sigue sin buenas noticias.', face: {}, hold: .6 },
  { t: 180.5, who: 'evaristo', mood: 'fantasma', txt: '¿Un ratón? ...¿Un flan?', face: { wide: true }, hold: .8 },
  { t: 191.5, who: 'evaristo', mood: 'grito', txt: '¡¡UN FANTASMAAA!!', face: { wide: true, mouthO: true }, hold: .8 },
  { t: 197, who: 'fermin', mood: 'normal', txt: '...¿Funcionó?', face: { wide: true }, hold: 1.4 },
  { t: 201, who: 'fermin', mood: 'prisa', txt: '¡Funcionó! ¡Los fantasmas les tienen miedo a los fantasmas!', face: { happy: true }, hold: 1 },
  { t: 231, who: 'pituca', mood: 'nina', txt: '¡Ji, ji! ¿Juegas conmigo?', face: { laugh: true }, hold: 1.2 },
  { t: 234.5, who: 'fermin', mood: 'miedo', txt: '¡N-no, gracias!', face: { wide: true, sweat: true }, hold: .8 },
  { t: 240, who: 'pituca', mood: 'nina', txt: '¿Dónde estás? ¡Te voy a encontrar!', face: { laugh: true }, hold: 1.2 },
  { t: 245.8, who: 'pituca', mood: 'nina', txt: '¡Te encontré!', face: { mouthO: true }, hold: .2 },
  { t: 253, who: 'fermin', mood: 'prisa', txt: '¡Ja! ¿Quién tiembla ahora?', face: { happy: true }, hold: 1.4 },
  { t: 265.5, who: 'rosaura', mood: 'fantasma', txt: '¡Suelta a la niña!', face: { angry: true }, hold: .6 },
  { t: 268.8, who: 'evaristo', mood: 'fantasma', txt: '¡Ladrón de fantasmas!', face: { angry: true }, hold: 1 },
  { t: 283, who: 'evaristo', mood: 'fantasma', txt: '¿Dónde se ha metido ese postre?', face: { angry: true }, hold: .6 },
  { t: 286.6, who: 'rosaura', mood: 'fantasma', txt: 'Por aquí no está, querido.', face: {}, hold: .6 },
  { t: 291.2, who: 'fermin', mood: 'sueno', txt: '...uf.', face: { worry: true }, hold: .6 },
  { t: 300.2, who: 'fermin', mood: 'sueno', txt: 'Cuarenta minutos. Solo cuarenta minutos más.', face: { flat: true }, hold: .6 },
  { t: 307.6, who: 'fermin', mood: 'normal', txt: 'Una nota. Para los nervios.', face: { smile: true }, hold: .2 },
  { t: 316.4, who: 'fermin', mood: 'miedo', txt: '...¿Hola?', face: { wide: true, sweat: true }, hold: 1.2 },
  { t: 319.8, who: 'fermin', mood: 'miedo', txt: '...Bonito piano.', face: { wide: true, sweat: true, melt: true }, hold: 1.4 },
  { t: 357.6, who: 'fermin', mood: 'normal', txt: 'Agua. Mucha agua.', face: { worry: true }, hold: 1 },
  { t: 361, who: 'fermin', mood: 'miedo', txt: 'Los flanes... no saben nadar.', face: { worry: true, sweat: true }, hold: .6 },
  { t: 366.5, who: 'fermin', mood: 'miedo', txt: 'Piano bonito... piano bueno...', face: { wide: true, sweat: true }, hold: .8 },
  { t: 386, who: 'fermin', mood: 'sueno', txt: '...¿Luz?', face: { wet: true, wide: true }, hold: 1.4 },
  { t: 397.2, who: 'severino', mood: 'prisa', txt: '¡Las seis en punto!', face: { happy: true }, hold: .4 },
  { t: 398.7, who: 'severino', mood: 'prisa', txt: '¡Enhorabuena, señor Arrieta! El millón es...', face: { happy: true }, hold: .1 },
  { t: 401, who: 'fermin', mood: 'grito', txt: '¡AAAAAAAAH!', face: { wet: true, wide: true, mouthO: true, melt: true }, hold: 1.4 },
  { t: 406.8, who: 'severino', mood: 'agotado', txt: '...suyo.', face: { wide: true }, hold: 1.6 },
];
const LABELS = [
  { t0: 2.5, t1: 7, big: '22:41', small: 'CALLE ALMAGRE, 4B' }, { t0: 58.5, t1: 63, big: '23:58', small: 'COLINA DE ULLOA' }, { t0: 119, t1: 124, big: '00:00', small: 'EL VESTÍBULO' },
  { t0: 166, t1: 171, big: '00:47', small: 'LA BIBLIOTECA' }, { t0: 216, t1: 221, big: '02:15', small: 'LA GALERÍA' }, { t0: 262.5, t1: 265.3, big: '03:40', small: 'EL COMEDOR' },
  { t0: 293, t1: 298, big: '05:20', small: 'EL SALÓN DE MÚSICA' }, { t0: 352.5, t1: 357, big: '05:52', small: 'EL SÓTANO' }, { t0: 393, t1: 397, big: '06:00', small: 'AMANECER' },
];
/* quién habla y dónde está en el plano (para subir la caja de diálogo si está abajo) */
function speakerB(t, who) {
  if (t < S1.END) return s1Insert(t) ? null : ferS1(t);
  if (t < S2.END) return who === 'severino' ? sevS2(t) : ferS2(t);
  if (t < S4.A) return who === 'rosaura' ? rosS3(t) : ferS3(t);
  if (t < S5.A) { if (who !== 'evaristo') return ferS4(t); const E = evaS4(t); return E.seated ? { x: BIB.chair.x, y: 50, z: BIB.chair.z } : E; }
  if (t < S6.A) return who === 'pituca' ? pitS5(t) : ferS5(t);
  if (t < S6.B) { const [Ro, Ev] = ghostsS6a(t); return who === 'rosaura' ? Ro : who === 'evaristo' ? Ev : ferS6a(t); }
  if (t < S7.A) { const [Ro, Ev] = ghostsS6b(t); return who === 'rosaura' ? Ro : who === 'evaristo' ? Ev : { x: -30, y: 0, z: ALC.bed.z0 }; }
  if (t < S8.A) return ferS7(t);
  if (t < S9.A) return ferS8(t);
  if (t < S10.A) return ferS9(t);
  if (t < S11.A) return who === 'severino' ? { ...sevS10(t), y: 0 } : ferS10(t);
  return null;
}
function speakerY(t, d) { const B = speakerB(t, d.who); if (!B || B.hide) return 0; return pxFoot(B.x, (B.y || 0) + 40, B.z)[1]; }
const wipe = (t, a, b, A, B, dir = 'right') => pxWipe(() => A(t), () => B(t), (t - a) / (b - a), { dir });
const FILM = {
  DUR: 432, CHAPTERS: [[0, 'El piso 4B'], [21, 'La carta'], [30, 'Una noche, un millón'], [56.5, 'La colina'], [74, 'Severino'], [118, 'El vestíbulo'], [137, 'Doña Rosaura'], [165, 'La biblioteca'], [188, '¡BUUU!'],
    [215, 'La galería'], [229, 'Pituca'], [247, 'Torbellino 3000'], [262, 'La persecución'], [277, 'Bajo la cama'], [292, 'El salón de música'], [312.4, 'El piano'], [335, 'La escalera'], [352, 'El sótano'], [371.5, 'El salto'], [383, 'Luz'], [392, 'Las seis en punto'], [420, 'Fin']],
  fonts: ['20px "Space Mono"', '20px "Pacifico"', '20px "Bebas Neue"'],
  playLabel: '▶ Entrar en la mansión (con sonido)',
  load: [['Pintando el vestíbulo…', () => vestPaint()], ['Llenando la biblioteca…', () => bibPaint()], ['Poniendo la mesa del banquete…', () => comPaint()], ['Afinando el piano…', () => musPaint()],
    ['Colgando los retratos…', () => galPaint()], ['Haciendo la cama con dosel…', () => alcPaint()], ['Inundando el sótano…', () => sotPaint()], ['Levantando la fachada de la Mansión Ulloa…', () => fachadaPaint()], ['Ordenando el piso de Fermín…', () => casaPaint()],
    ['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .3); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]],
  events: () => filmEvents(), audioInit: () => filmAudioInit(), beds: (t, n) => filmBeds(t, n), fade: t => 1 - sm((t - 429) / 3),
  draw(t) {
    if (t < S1.END) scene1(t);
    else if (t < S2.END) { scene2(t); fadeTo('#000', Math.max(1 - sm((t - S1.END) / 1.4), sm((t - 117.2) / .8))); }
    else if (t < S3.END) { scene3(t); fadeTo('#000', 1 - sm((t - S3.A) / .5)); }
    else if (t < S4.A) wipe(t, S3.END, S4.A, scene3, scene4);
    else if (t < S4.END) scene4(t);
    else if (t < S5.A) wipe(t, S4.END, S5.A, scene4, scene5);
    else if (t < 261.4) scene5(t);
    else if (t < 262.4) wipe(t, 261.4, 262.4, scene5, scene6a);
    else if (t < 275.6) scene6a(t);
    else if (t < S6.B) wipe(t, 275.6, S6.B, scene6a, scene6b, 'left');
    else if (t < S6.END) scene6b(t);
    else if (t < 293) wipe(t, S6.END, 293, scene6b, scene7);
    else if (t < 333.6) scene7(t);
    else if (t < S8.A) wipe(t, 333.6, S8.A, scene7, scene8);
    else if (t < 351.6) scene8(t);
    else if (t < 352.4) wipe(t, 351.6, 352.4, scene8, scene9, 'center');
    else if (t < S9.END) scene9(t);
    else if (t < 393) wipe(t, S9.END, 393, scene9, scene10, 'center');
    else if (t < S10.END) scene10(t);
    else endCard(t);
    fadeTo('#000', 1 - sm(t / 2.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(t, d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
