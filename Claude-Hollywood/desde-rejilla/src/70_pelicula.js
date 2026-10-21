/* =====================================================================
   DESDE REJILLA CON AMOR · la película: diálogos, rótulos, montaje
   ===================================================================== */
Object.assign(MOODS, {
  miedo: { cps: 24, every: 2, pitch: 1.14, wave: 'square', vol: .045, shake: true, dur: .045 },
  bajito: { cps: 18, every: 3, pitch: 1.05, wave: 'triangle', vol: .03, dur: .05 },
});
const DLG = [
  /* la Junta */
  { t: 4.0, who: 'becario', txt: 'Informe semanal de Ciudad Rejilla.', face: {}, hold: 0 },
  { t: 6.6, who: 'becario', txt: 'Sonrisas: más trescientos por ciento.', face: { wide: true }, hold: .3 },
  { t: 9.6, who: 'junta', mood: 'bajito', txt: 'Inaceptable.', face: {}, hold: .2 },
  { t: 11.6, who: 'junta', mood: 'bajito', txt: 'Sonríen.', face: {}, hold: .2 },
  { t: 13.2, who: 'junta', mood: 'bajito', txt: '...En horario laboral.', face: {}, hold: .4 },
  { t: 18.4, who: 'duplex', txt: 'Permítanme, caballeros.', face: { happy: true }, hold: .1 },
  { t: 21.0, who: 'duplex', txt: 'Haré una copia de Almagre. Gris. Ordenada. Sin sonrisas.', face: { happy: true }, hold: .2 },
  { t: 25.4, who: 'junta', mood: 'bajito', txt: '¿Y el original?', face: {}, hold: .2 },
  { t: 28.2, who: 'duplex', mood: 'bajito', txt: 'El original... al archivo.', face: { back: true, angry: true }, hold: .4 },
  { t: 33.0, who: 'junta', mood: 'bajito', txt: 'Excelente.', face: {}, hold: .2 },
  { t: 35.0, who: 'duplex', mood: 'prisa', txt: '¡Jo, jo, jo!', face: { laugh: true }, hold: .4 },
  /* la plaza */
  { t: 60.4, who: 'ramiro', txt: '¿Cuac?', face: { wide: true }, hold: .3 },
  { t: 73.4, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .4 },
  /* el cuartel */
  { t: 84.4, who: 'rosa', txt: 'Agente Lagos. Hemos leído la carta.', face: {}, hold: .1 },
  { t: 87.0, who: 'rosa', txt: 'Madame Dúplex. Fotocopiadora. Planta cincuenta.', face: {}, hold: 0 },
  { t: 90.4, who: 'rosa', txt: 'Imprime a doble cara... y tiene dos caras.', face: {}, hold: .1 },
  { t: 94.0, who: 'rosa', txt: 'Si copia Almagre, el original va al archivo. Para siempre.', face: { sad: true }, hold: .2 },
  { t: 98.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .3 },
  { t: 102.6, who: 'tetera', txt: 'Tu equipo, querido.', face: { happy: true }, hold: 0 },
  { t: 105.0, who: 'tetera', txt: 'Un espejo de bolsillo. Mira...', face: { happy: true }, hold: 0 },
  { t: 107.4, who: 'tetera', txt: '...lo que pasa si una copiadora se ve en un espejo.', face: { happy: true }, hold: .1 },
  { t: 111.0, who: 'tetera', txt: 'Se copia a sí misma. Y se atasca. Todas. Siempre.', face: { happy: true }, hold: .2 },
  { t: 115.4, who: 'tetera', txt: 'Y esta goma: borra copias.', face: { happy: true }, hold: 0 },
  { t: 118.2, who: 'ramiro', txt: '¿Cuac?', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 119.6, who: 'tetera', txt: 'Solo copias, cielo.', face: { happy: true }, hold: .3 },
  { t: 122.4, who: 'tetera', txt: 'Y para entrar en Rejilla...', face: { happy: true }, hold: .4 },
  { t: 127.6, who: 'ramiro', mood: 'bajito', txt: '...Cuac.', face: { spy: true, shades: true }, hold: .3 },
  { t: 129.4, who: 'rosa', txt: 'Le queda muy bien, agente.', face: { happy: true }, hold: .1 },
  { t: 132.0, who: 'rosa', txt: 'El último autobús sale a las diez. Suerte.', face: { happy: true }, hold: .4 },
  /* la parada */
  { t: 164.0, who: 'lina', mood: 'bajito', txt: '¿Tiene hora?', face: {}, hold: .2 },
  { t: 166.2, who: 'ramiro', txt: 'Siempre son las ocho.', face: { spy: true, shades: true }, hold: .2 },
  { t: 168.6, who: 'lina', mood: 'bajito', txt: '...¿Cuac?', face: { wide: true }, hold: 0 },
  { t: 170.2, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 172.0, who: 'lina', mood: 'prisa', txt: '¡Ha venido!', face: { happy: true }, hold: .2 },
  { t: 174.4, who: 'lina', txt: 'Desde la fiesta del flan, aquí sonreímos a escondidas.', face: { happy: true }, hold: .2 },
  { t: 178.4, who: 'lina', mood: 'bajito', txt: 'La Madame lo sabe. Mañana copia Almagre.', face: { sad: true }, hold: 0 },
  { t: 181.8, who: 'lina', txt: 'El escáner está en el tejado. Se enciende al amanecer.', face: {}, hold: .2 },
  { t: 185.6, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .4 },
  /* el vestíbulo */
  { t: 200.0, who: 'becario', txt: 'Visitas, por el escáner.', face: {}, hold: .1 },
  { t: 202.4, who: 'lina', mood: 'miedo', txt: 'Es mi... primo. De Contabilidad.', face: { wide: true }, hold: .1 },
  { t: 207.0, who: 'becario', txt: 'Gracias por su visita.', face: {}, hold: .2 },
  { t: 219.6, who: 'copia', txt: 'Cuec.', face: { spy: true, quack: true }, hold: .4 },
  { t: 223.4, who: 'becario', mood: 'bajito', txt: '...Gracias por su visita.', face: {}, hold: .4 },
  /* el ascensor */
  { t: 228.0, who: 'lina', txt: '¿Siempre habla tan poco?', face: { happy: true }, hold: .2 },
  { t: 230.6, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .2 },
  { t: 232.4, who: 'lina', mood: 'bajito', txt: 'Me gusta.', face: { happy: true }, hold: .6 },
  /* la copistería */
  { t: 238.0, who: 'duplex', txt: 'Bienvenido, agente Lagos.', face: { happy: true }, hold: 0 },
  { t: 240.8, who: 'duplex', txt: 'Gracias por dejarse copiar.', face: { happy: true }, hold: .1 },
  { t: 243.0, who: 'ramiro', txt: '¿Cuac?', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 244.6, who: 'duplex', mood: 'prisa', txt: '¡Becarios!', face: { angry: true }, hold: .2 },
  { t: 248.2, who: 'lina', mood: 'prisa', txt: '¡No!', face: { wide: true }, hold: 0 },
  { t: 249.6, who: 'duplex', txt: '¿Algún problema, becaria cuarenta y siete?', face: { angry: true }, hold: .1 },
  { t: 252.6, who: 'lina', mood: 'bajito', txt: '...Ninguno, Madame.', face: { sad: true }, hold: .2 },
  { t: 254.6, who: 'duplex', txt: 'Una copia no se moja. No grazna. No sonríe.', face: { happy: true }, hold: .1 },
  { t: 258.8, who: 'duplex', txt: 'Su copia ya va camino de su cuartel.', face: { happy: true }, hold: .2 },
  { t: 262.4, who: 'duplex', mood: 'bajito', txt: 'Y al amanecer... copiaré Almagre entero.', face: { back: true, angry: true }, hold: .2 },
  { t: 266.0, who: 'duplex', mood: 'prisa', txt: '¡Jo, jo, jo!', face: { laugh: true }, hold: .3 },
  { t: 271.6, who: 'lina', mood: 'bajito', txt: 'Aguante, agente.', face: {}, hold: .4 },
  { t: 276.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true, quack: true }, hold: 0 },
  { t: 277.8, who: 'ramiro', txt: '¿...Por qué?', face: { spy: true, wide: true }, hold: .2 },
  { t: 280.0, who: 'lina', txt: 'Porque vi una fiesta.', face: { happy: true }, hold: 0 },
  { t: 282.4, who: 'lina', mood: 'bajito', txt: 'Y quiero otra.', face: { happy: true }, hold: .3 },
  { t: 285.6, who: 'becario', mood: 'prisa', txt: '¡Alto!', face: { angry: true }, hold: 0 },
  { t: 289.4, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { spy: true, quack: true }, hold: 0 },
  { t: 292.0, who: 'lina', mood: 'prisa', txt: '¡Y esto, de mi parte!', face: { happy: true }, hold: 0 },
  { t: 295.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 297.4, who: 'lina', mood: 'prisa', txt: '¡Al tejado!', face: { happy: true }, hold: .3 },
  /* el cuartel con la copia */
  { t: 310.6, who: 'rosa', txt: '¡Agente! ¿Qué tal Rejilla?', face: { happy: true }, hold: .1 },
  { t: 312.6, who: 'copia', txt: 'Cuec.', face: { spy: true, shades: true, quack: true }, hold: .2 },
  { t: 314.4, who: 'tetera', txt: '¿Un vasito de agua, querido?', face: { happy: true }, hold: .1 },
  { t: 316.8, who: 'copia', txt: '¿Agua? ...Qué asco.', face: { spy: true, shades: true }, hold: .4 },
  { t: 320.2, who: 'rosa', txt: 'Ese no es Ramiro.', face: { wide: true }, hold: 0 },
  { t: 322.4, who: 'tetera', mood: 'prisa', txt: 'Ni de lejos.', face: {}, hold: 0 },
  { t: 324.4, who: 'copia', mood: 'miedo', txt: '¡Cuec!', face: { spy: true, wide: true }, hold: .2 },
  /* el tejado */
  { t: 336.0, who: 'duplex', txt: 'Despierta, mi Gran Escáner.', face: { happy: true }, hold: .2 },
  { t: 344.6, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 346.4, who: 'duplex', txt: 'Vaya, vaya. ¿Original... o copia?', face: { wide: true }, hold: 0 },
  { t: 349.4, who: 'duplex', mood: 'prisa', txt: 'Da igual. ¡Copia de ataque!', face: { happy: true }, hold: 0 },
  /* el duelo en espejo */
  { t: 352.6, who: 'copia', txt: 'Cuec.', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 353.6, who: 'ramiro', txt: 'Dos patos. Un tejado.', face: { spy: true, shades: true }, hold: .2 },
  { t: 360.0, who: 'lina', mood: 'prisa', txt: '¡Hace todo lo que usted hace!', face: { wide: true }, hold: 0 },
  { t: 362.0, who: 'ramiro', txt: 'Todo, no.', face: { spy: true, shades: true }, hold: .3 },
  { t: 365.6, who: 'copia', mood: 'miedo', txt: '¡¿Cuec?!', face: { spy: true, shades: true, wide: true }, hold: 0 },
  { t: 367.0, who: 'copia', mood: 'bajito', txt: 'Cuec...', face: { spy: true, wide: true }, hold: .3 },
  { t: 369.4, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 370.2, who: 'lina', txt: '¡Bien hecho, agente!', face: { happy: true }, hold: 0 },
  { t: 371.8, who: 'duplex', mood: 'prisa', txt: '¡Mis copias no se mojan!', face: { angry: true }, hold: 0 },
  { t: 373.6, who: 'ramiro', txt: 'Esta sí.', face: { spy: true, shades: true }, hold: 0 },
  { t: 374.8, who: 'duplex', mood: 'prisa', txt: '¡Pues tres!', face: { angry: true }, hold: .2 },
  { t: 377.0, who: 'lina', mood: 'prisa', txt: '¡El depósito del agua!', face: { wide: true }, hold: 0 },
  { t: 380.6, who: 'ramiro', mood: 'prisa', txt: '¡Cuac!', face: { spy: true, shades: true, quack: true }, hold: 0 },
  { t: 383.4, who: 'lina', txt: '¡Choque de ala, agente!', face: { happy: true }, hold: .2 },
  { t: 386.4, who: 'duplex', mood: 'prisa', txt: '¡Basta de copias! ¡Al archivo!', face: { back: true, angry: true }, hold: .2 },
  { t: 397.0, who: 'lina', mood: 'prisa', txt: '¡Agente! ¡El espejo!', face: { wide: true }, hold: 0 },
  { t: 399.0, who: 'lina', mood: 'prisa', txt: '¡Arriba!', face: { wide: true }, hold: 0 },
  { t: 401.4, who: 'duplex', txt: '¿Qué...? ¡Pero qué guapa estoy!', face: { laugh: true }, hold: 0 },
  { t: 404.0, who: 'duplex', mood: 'prisa', txt: '¡Copia! ¡Copia de la copia! ¡Copia de la copia de la...!', face: { wide: true }, hold: 0 },
  { t: 411.0, who: 'duplex', mood: 'bajito', txt: '...Bandeja... dos...', face: { jam: true }, hold: .4 },
  { t: 413.6, who: 'lina', mood: 'prisa', txt: '¡Lo ha conseguido!', face: { happy: true }, hold: .2 },
  { t: 415.6, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .4 },
  { t: 421.0, who: 'lina', txt: '¡Mire, agente! ¡De colores!', face: { happy: true }, hold: .6 },
  /* los folios */
  { t: 437.4, who: 'becario', mood: 'bajito', txt: '...¿Papel de colores?', face: { wide: true }, hold: .2 },
  { t: 439.6, who: 'becario', txt: '...¡Qué bonito!', face: { happy: true }, hold: .4 },
  { t: 445.0, who: 'tetera', mood: 'bajito', txt: '...Ya no hace falta.', face: { wide: true }, hold: .2 },
  { t: 447.0, who: 'rosa', txt: 'Que alguien llame al de verdad.', face: { wide: true }, hold: .4 },
  /* epílogo */
  { t: 454.6, who: 'lina', txt: '¡Buenos días, agente! Me mudo a Almagre.', face: { happy: true }, hold: .2 },
  { t: 458.0, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .4 },
  { t: 469.0, who: 'rosa', txt: 'Buen trabajo, agente.', face: { happy: true }, hold: .2 },
  { t: 471.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .4 },
];
const LABELS = [
  { t0: 52.4, t1: 55.0, big: 'DOMINGO · 9:00', small: 'ALMAGRE · PLAZA MAYOR', col: '#ffd84a' },
  { t0: 140.4, t1: 143.6, big: 'DOMINGO · 22:40', small: 'LÍNEA 7 · HACIA CIUDAD REJILLA', col: '#ff9ac0' },
  { t0: 196.4, t1: 199.6, big: 'TORRE DE SINERGIA', small: 'PLANTA BAJA · 23:30', col: '#d8dce6' },
  { t0: 304.2, t1: 307.4, big: 'MIENTRAS TANTO', small: 'EL CUARTEL DE A.G.U.A.', col: '#7af0d0' },
  { t0: 334.3, t1: 335.9, big: 'LUNES · 6:40', small: 'EL TEJADO', col: '#ffb07a' },
  { t0: 450.4, t1: 453.6, big: 'LUNES · 9:00', small: 'ALMAGRE', col: '#ffd84a' },
];
const SEQ = [
  [0, t => sceneJunta(t)], [TIT_D.A, t => sceneTitulos(t), 'cut'], [PL.A, t => scenePlaza(t), 'cut'], [QG.A, t => sceneCuartel(t), 'cut'], [BV.A, t => sceneBus(t), 'cut'], [PD.A, t => sceneParada(t), 'cut'],
  [VB.A, t => sceneVestibulo(t), 'cut'], [AS.A, t => sceneAscensor(t), 'cut'], [CS.A, t => sceneCopisteria(t), 'cut'], [CC.A, t => sceneCuartelCopia(t), 'cut'], [TS.A, t => sceneTejado(t), 'cut'],
  [FO.A, t => sceneFolios(t), 'cut'], [EP.A, t => sceneEpilogo(t), 'fade'], [CRD.A, t => sceneCreditos(t), 'fade'],
];
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: CRD.END,
  CHAPTERS: [[0, 'La Junta'], [TIT_D.A, 'Títulos'], [PL.A, 'La carta'], [QG.A, 'El cuartel'], [BV.A, 'La línea 7'], [PD.A, 'La parada'], [VB.A, 'El vestíbulo'], [AS.A, 'El ascensor'], [CS.A, 'La copistería'],
    [CC.A, 'Ramiro Copia'], [TS.A, 'El tejado'], [FO.A, 'Los folios'], [EP.A, 'Epílogo'], [CRD.A, 'Créditos']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Amueblando las ventanas…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()], ['Bajando al cuartel de A.G.U.A.…', () => cuartelPaint()],
    ['Cuadriculando Ciudad Rejilla…', () => rejillaFSPaint()], ['Subiendo a la planta 60…', () => { oficinaPaint(); juntaPaint(); vestibuloPaintDR(); copisteriaPaint(); tejadoPaint(); }], ['Arrancando el autobús de la línea 7…', () => ssBusPaint()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsDR(), audioInit: () => filmAudioInitDR(), beds: (t, n) => filmBedsDR(t, n), fade: t => 1 - sm((t - (CRD.END - 2.4)) / 2.4),
  draw(t) {
    POS = {};
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 1.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
