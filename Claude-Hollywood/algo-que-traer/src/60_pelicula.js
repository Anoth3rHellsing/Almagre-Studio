/* =====================================================================
   ALGO QUE TRAER · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  nina: { cps: 24, every: 2, pitch: 1, wave: 'square', vol: .04, dur: .045, glide: 1.15 },
});
const FN = { A: 424.0, END: 438.0 };
const DLG = [
  /* prólogo */
  { t: 7.6, who: 'tito', txt: '¡Buenos días, río!', face: { happy: true }, hold: .6 },
  { t: 12.4, who: 'lola', mood: 'prisa', txt: '¡Buenos días, Almagre! El alcalde tiene un anuncio.', face: { happy: true }, hold: .2 },
  { t: 15.8, who: 'lola', mood: 'prisa', txt: '¡Todos a la plaza!', face: { happy: true }, hold: .4 },
  { t: 18.0, who: 'tito', txt: '¿Todos? ...¿Yo también?', face: { wide: true }, hold: .4 },
  /* la plaza */
  { t: 27.8, who: 'prospero', mood: 'prisa', txt: '¡Vecinos! ¡El sábado, Feria del Regalo!', face: { happy: true, sash: true }, hold: .2 },
  { t: 31.2, who: 'prospero', txt: 'Aquí nada se vende. Cada uno trae algo... y lo regala.', face: { happy: true, sash: true }, hold: .2 },
  { t: 35.2, who: 'prospero', mood: 'prisa', txt: '¡Que cada uno traiga lo que mejor sabe hacer!', face: { happy: true, sash: true }, hold: .2 },
  { t: 38.4, who: 'teo', mood: 'prisa', txt: '¡Pan!', face: { happy: true }, hold: .1 },
  { t: 39.8, who: 'valeria', mood: 'prisa', txt: '¡Café!', face: { happy: true }, hold: .1 },
  { t: 41.2, who: 'hortensia', txt: 'Semillas.', face: { happy: true }, hold: .1 },
  { t: 42.6, who: 'beige', mood: 'prisa', txt: '¡Helados!', face: { party: true, laugh: true }, hold: .1 },
  { t: 44.0, who: 'lola', mood: 'prisa', txt: '¡Música!', face: { happy: true }, hold: .1 },
  { t: 47.0, who: 'pipa', txt: '¿Y tú quién eres?', face: {}, hold: .2 },
  { t: 48.8, who: 'tito', txt: 'Tito. Tito Mimbre. Llegué el domingo.', face: {}, hold: .3 },
  { t: 51.6, who: 'pipa', txt: '¿Y qué vas a traer?', face: {}, hold: .2 },
  { t: 53.4, who: 'tito', mood: 'prisa', txt: '...¡Algo! ¡Algo bonito!', face: { happy: true }, hold: .6 },
  /* lunes, martes, miércoles */
  { t: 80.4, who: 'tito', txt: 'Ciruela y canela. Para quien tenga frío.', face: { happy: true, fill: 'ciruelas' }, hold: .4 },
  { t: 99.6, who: 'tito', txt: 'Una roja, una azul... ¡y una de rayas para el pato del estanque!', face: { happy: true }, hold: .3 },
  { t: 121.4, who: 'tito', mood: 'prisa', txt: '¡Primera vecina!', face: { happy: true }, hold: .4 },
  { t: 129.6, who: 'tito', txt: '¿Hola?', face: { wide: true }, hold: .6 },
  /* el expediente */
  { t: 138.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true }, hold: .2 },
  { t: 139.6, who: 'rosa', txt: 'Lagos. Alguien roba lo que Almagre prepara para la feria.', face: {}, hold: .2 },
  { t: 143.4, who: 'rosa', txt: 'El molinillo de Valeria. La regadera de Hortensia. El acordeón del quiosco.', face: {}, hold: .1 },
  { t: 148.2, who: 'rosa', txt: 'Y en cada sitio, una moneda.', face: {}, hold: .3 },
  { t: 151.0, who: 'ramiro', mood: 'tecnico', txt: 'Alguien que cobra por lo que es gratis.', face: { spy: true, shades: true }, hold: .2 },
  { t: 154.0, who: 'tetera', txt: 'La Lupa de agua. Y la Manguera de bolsillo: una sola carga.', face: {}, hold: .2 },
  { t: 158.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true, quack: true }, hold: .4 },
  { t: 161.4, who: 'valeria', txt: 'Estaba aquí. Mi molinillo.', face: { sad: true }, hold: .2 },
  { t: 164.6, who: 'ramiro', mood: 'tecnico', txt: 'Una moneda. Y huellas cuadradas.', face: { spy: true }, hold: .3 },
  { t: 169.2, who: 'hortensia', txt: 'Mi regadera...', face: { sad: true }, hold: .3 },
  { t: 172.6, who: 'ramiro', mood: 'tecnico', txt: 'Chocobarra. De Sinergia.', face: { spy: true }, hold: .3 },
  { t: 177.4, who: 'ramiro', mood: 'tecnico', txt: 'Más huellas. Van hacia el río.', face: { spy: true, shades: true }, hold: .4 },
  { t: 188.6, who: 'ramiro', mood: 'tecnico', txt: 'Que pasen los sospechosos.', face: { spy: true }, hold: .2 },
  { t: 190.8, who: 'fermin', mood: 'miedo', txt: '¡Yo no fui! ...Creo.', face: { worry: true, sweat: true }, hold: .2 },
  { t: 193.4, who: 'secamanos', txt: 'Yo solo seco. Gratis.', face: { happy: true }, hold: .2 },
  { t: 195.8, who: 'beige', mood: 'prisa', txt: '¡Yo regalo helados! ¡Pregúntele a cualquiera!', face: { party: true, laugh: true }, hold: .2 },
  { t: 200.8, who: 'ramiro', mood: 'tecnico', txt: 'Un puesto gratis... con ranura para monedas.', face: { spy: true, angry: true }, hold: .4 },
  { t: 204.4, who: 'tarifa', mood: 'prisa', txt: '¡Nada es gratis, pato!', face: { angry: true, talk: true }, hold: .2 },
  { t: 206.8, who: 'tarifa', mood: 'prisa', txt: '¡Todo tiene su precio!', face: { angry: true, talk: true }, hold: .2 },
  { t: 209.6, who: 'ramiro', mood: 'prisa', txt: '¡Alto!', face: { spy: true, angry: true }, hold: .2 },
  { t: 216.6, who: 'tito', txt: 'Doce casitas, doce vecinas...', face: { happy: true }, hold: .3 },
  { t: 220.4, who: 'ramiro', mood: 'tecnico', txt: 'Esto, por la feria.', face: { spy: true, angry: true }, hold: .2 },
  { t: 228.6, who: 'tarifa', txt: '...No devuelvo cambio.', face: { wet: true, broken: true, talk: true }, hold: .3 },
  { t: 231.0, who: 'ramiro', mood: 'tecnico', txt: 'Lagos. Ramiro Lagos.', face: { spy: true, shades: true }, hold: .4 },
  /* jueves, viernes */
  { t: 247.6, who: 'tito', txt: 'Para que nadie vuelva a casa a oscuras.', face: { happy: true }, hold: .4 },
  { t: 267.0, who: 'tito', txt: 'Treinta y nueve, cuarenta, cuarenta y uno...', face: { happy: true }, hold: .1 },
  { t: 270.6, who: 'tito', mood: 'prisa', txt: '¡Cuarenta y dos! Uno para cada vecino.', face: { happy: true }, hold: .3 },
  { t: 274.0, who: 'lola', txt: 'Aviso: esta noche, tormenta fuerte sobre Almagre.', face: {}, hold: .2 },
  { t: 277.0, who: 'tito', txt: 'Mañana es la feria. ¡Todo listo!', face: { happy: true }, hold: .3 },
  /* la tormenta */
  { t: 298.4, who: 'tito', mood: 'miedo', txt: '¿Agua?', face: { wide: true }, hold: .4 },
  { t: 304.6, who: 'tito', mood: 'prisa', txt: '¡Los regalos!', face: { wide: true, wet: true }, hold: .2 },
  { t: 311.2, who: 'tito', mood: 'prisa', txt: '¡No! ¡Espera!', face: { wide: true, wet: true }, hold: .4 },
  { t: 326.0, who: 'tito', txt: '...Ya no tengo nada que traer.', face: { sad: true, wet: true, mud: true, tears: true }, hold: 1.2 },
  { t: 333.4, who: 'ramiro', txt: '...Cuac.', face: { spy: true, wide: true }, hold: .4 },
  /* la feria */
  { t: 341.4, who: 'ramiro', mood: 'tecnico', txt: 'Su molinillo, señorita.', face: { spy: true }, hold: .1 },
  { t: 343.3, who: 'valeria', mood: 'prisa', txt: '¡Mi molinillo!', face: { happy: true }, hold: .1 },
  { t: 344.4, who: 'tarifa', txt: 'Agua. Gratis. Siguiente.', face: { happy: true, talk: true }, hold: .2 },
  { t: 350.4, who: 'pipa', mood: 'prisa', txt: '¡Tito! ¿Qué has traído?', face: { happy: true }, hold: .1 },
  { t: 352.6, who: 'tito', txt: 'Nada.', face: { sad: true, mud: true }, hold: .4 },
  { t: 354.4, who: 'tito', txt: 'Lo tenía todo... y se lo llevó el río.', face: { sad: true, mud: true, tears: true }, hold: .8 },
  { t: 358.8, who: 'prospero', txt: 'Pues este año... la feria empieza por ti.', face: { happy: true, sash: true }, hold: .3 },
  { t: 362.2, who: 'teo', txt: 'Pan.', face: { happy: true }, hold: .1 },
  { t: 364.0, who: 'valeria', txt: 'Café.', face: { happy: true }, hold: .1 },
  { t: 365.8, who: 'hortensia', txt: 'Una semilla. Para tu huerto nuevo.', face: { happy: true }, hold: .1 },
  { t: 368.6, who: 'paz', txt: 'Una bufanda de lana.', face: { happy: true }, hold: .1 },
  { t: 370.8, who: 'fermin', mood: 'miedo', txt: 'Un a-a-abrazo.', face: { happy: true }, hold: .1 },
  { t: 372.8, who: 'lola', mood: 'prisa', txt: '¡Y una canción!', face: { happy: true }, hold: .3 },
  { t: 375.6, who: 'ramiro', txt: 'Esto flotaba en el río. Lleva su nombre.', face: { spy: true }, hold: .2 },
  { t: 379.0, who: 'tito', txt: '...Mi mermelada.', face: { happy: true, tears: true, scarf: true, fill: 'todo' }, hold: .3 },
  { t: 381.4, who: 'tito', mood: 'prisa', txt: '¡Es para todos!', face: { happy: true, scarf: true, fill: 'todo' }, hold: .2 },
  { t: 383.4, who: 'pipa', mood: 'prisa', txt: '¡Mmm!', face: { happy: true }, hold: .2 },
  { t: 386.4, who: 'prospero', mood: 'prisa', txt: 'Una casa no se hace solo. ¡Todos a la Ribera!', face: { happy: true, sash: true }, hold: .2 },
  /* la obra y el final */
  { t: 398.4, who: 'severino', txt: 'Vecino de Almagre. Sellado.', face: { happy: true }, hold: .4 },
  { t: 409.4, who: 'pipa', txt: '¿Y al final qué trajiste?', face: { happy: true }, hold: .2 },
  { t: 412.0, who: 'tito', txt: 'Llegué con la cesta vacía...', face: { happy: true, scarf: true, fill: 'todo' }, hold: .3 },
  { t: 415.0, who: 'tito', mood: 'prisa', txt: '...y mírala.', face: { happy: true, scarf: true, fill: 'todo' }, hold: 1.0 },
];
const LABELS = [
  { t0: 1.0, t1: 4.6, big: '07:10', small: 'LA RIBERA DE ALMAGRE', col: '#ffb070' },
  { t0: 24.4, t1: 27.4, big: '08:00', small: 'PLAZA MAYOR', col: '#ffd84a' },
  { t0: 64.4, t1: 67.6, big: 'LUNES', small: 'MERMELADA DE CIRUELA', col: '#c08ad8' },
  { t0: 88.4, t1: 91.6, big: 'MARTES', small: 'BUFANDAS', col: '#ff7a7a' },
  { t0: 110.4, t1: 113.6, big: 'MIÉRCOLES', small: 'CASITAS DE PÁJARO', col: '#8ad0ff' },
  { t0: 136.6, t1: 139.4, big: '09:00', small: 'CUARTEL SECRETO DE A.G.U.A.', col: '#7fe0d0' },
  { t0: 188.4, t1: 190.6, big: '19:40', small: 'PLAZA MAYOR', col: '#c0a0ff' },
  { t0: 238.4, t1: 241.6, big: 'JUEVES', small: 'FAROLILLOS', col: '#ffd84a' },
  { t0: 258.4, t1: 261.6, big: 'VIERNES', small: 'PAN', col: '#ffb070' },
  { t0: 286.4, t1: 289.4, big: '23:40', small: 'LA TORMENTA', col: '#9fb4ff' },
  { t0: 316.4, t1: 319.4, big: '06:40', small: 'SÁBADO', col: '#c0c8d8' },
  { t0: 336.4, t1: 339.4, big: '10:00', small: 'FERIA DEL REGALO', col: '#ff7a9a' },
  { t0: 388.4, t1: 391.4, big: '16:00', small: 'LA RIBERA', col: '#ffd84a' },
];
/* el montaje: cada escena entra con una cortinilla pixel de 1 s que termina en su inicio ('cut' = corte seco) */
const SEQ = [
  [0, t => scenePrologo(t)], [PZA.A, t => scenePlazaAnuncio(t), 'right'], [TIA.A, t => sceneTitulos(t), 'center'], [LU.A, t => sceneLunes(t), 'right'], [MA.A, t => sceneMartes(t), 'right'], [MI.A, t => sceneMiercoles(t), 'right'],
  [EX.A, t => sceneCortinillaAgua(t), 'cut'], [EX.CU, t => sceneCuartelX(t), 'cut'], [EX.PI, t => scenePistas(t), 'right'], [EX.RU, t => sceneRueda(t), 'right'], [EX.PE, t => scenePersecucion(t), 'right'], [EX.CI, t => sceneCasoCerrado(t), 'cut'],
  [JU.A, t => sceneJueves(t), 'cut'], [VI.A, t => sceneViernes(t), 'right'], [TO.A, t => sceneTormenta(t), 'right'], [FE.A, t => sceneFeria(t), 'center'], [BU.A, t => sceneObra(t), 'right'], [FI.A, t => sceneFinal(t), 'center'],
  [FN.A, t => cartelFinAlgo(t, FN.A, FN.END), 'cut'],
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
  CHAPTERS: [[0, 'La Ribera'], [PZA.A, 'El anuncio'], [TIA.A, 'Títulos'], [LU.A, 'Lunes'], [MA.A, 'Martes'], [MI.A, 'Miércoles'], [EX.A, 'Expediente A.G.U.A.'], [EX.PI, 'Las pistas'], [EX.RU, 'Los sospechosos'], [EX.PE, 'La persecución'],
    [JU.A, 'Jueves'], [VI.A, 'Viernes'], [TO.A, 'La tormenta'], [TO.AFTER, 'La mañana gris'], [FE.A, 'La Feria del Regalo'], [BU.A, 'La casa de todos'], [FI.A, 'Final'], [FN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Amueblando las ventanas de la plaza…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ['Regando la Reserva…', () => reservaPaint()], ['Llenando de agua el cuartel de A.G.U.A.…', () => cuartelPaint()], ['Moliendo café en Molienda…', () => cafePaint()],
    ['Plantando el sauce de la Ribera…', () => oriPaint()], ['Llenando los estantes de Tito…', () => casitaPaint()], ['Trenzando mimbre…', () => { if (typeof utileriaGPaint === 'function') utileriaGPaint(); }],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsAQ(), audioInit: () => filmAudioInitAQ(), beds: (t, n) => filmBedsAQ(t, n), fade: t => 1 - sm((t - (FN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {};
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 2.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
