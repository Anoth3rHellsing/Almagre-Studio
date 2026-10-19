/* =====================================================================
   SOLO SE NADA DOS VECES · la película: diálogos, rótulos, montaje
   ===================================================================== */
const FN = { A: 352.0, END: 366.0 };
const SPY = { spy: true, shades: true };
const DLG = [
  /* prólogo */
  { t: 10.4, who: 'secamanos', txt: 'Agua. Por todas partes. Qué asco.', face: { angry: true }, hold: .4 },
  { t: 13.6, who: 'secamanos', txt: 'Y un pato. Mojado. Qué asco doble.', face: { angry: true }, hold: .4 },
  { t: 19.8, who: 'secamanos', mood: 'prisa', txt: '¡Ni una gota! ¡Ja, ja, ja!', face: { laugh: true }, hold: .4 },
  { t: 22.6, who: 'ramiro', txt: '¿Cuac?', face: { wide: true }, hold: .6 },
  { t: 24.4, who: 'prospero', mood: 'prisa', txt: '¡Mi fuente! ¿Y ese pato?', face: { wide: true }, hold: .4 },
  { t: 27.4, who: 'ramiro', mood: 'tecnico', txt: 'Esto huele a aire caliente.', face: SPY, hold: .6 },
  /* el cuartel */
  { t: 49.2, who: 'ramiro', txt: 'Cuac.', face: { spy: true, wide: true }, hold: .2 },
  { t: 51.6, who: 'rosa', txt: 'Llega tarde, Lagos.', face: {}, hold: .4 },
  { t: 53.8, who: 'ramiro', mood: 'tecnico', txt: 'Lagos. Ramiro Lagos.', face: { spy: true }, hold: .3 },
  { t: 56.0, who: 'rosa', txt: 'Sigo sabiendo cómo se llama.', face: { happy: true }, hold: .3 },
  { t: 58.6, who: 'rosa', txt: 'Esta noche alguien secó la fuente de la plaza.', face: {}, hold: .3 },
  { t: 62.0, who: 'rosa', txt: 'Y el estanque baja tres centímetros por hora. Nuestro estanque.', face: {}, hold: .3 },
  { t: 65.8, who: 'rosa', txt: 'El Barón Secamanos. Veintisiete años en el baño de la planta 40 de Sinergia.', face: {}, hold: .3 },
  { t: 70.8, who: 'rosa', txt: 'Nadie se secó nunca con él. Todos usaban los pantalones.', face: {}, hold: .3 },
  { t: 74.6, who: 'ramiro', mood: 'tecnico', txt: 'Un secamanos con rencor.', face: SPY, hold: .3 },
  { t: 77.0, who: 'rosa', txt: 'Quiere secar Almagre entero. Sin agua, nadie vuelve a mojarse las manos.', face: {}, hold: .2 },
  { t: 81.1, who: 'rosa', txt: 'Necesita a alguien que conozca Sinergia por dentro.', face: {}, hold: .2 },
  { t: 83.8, who: 'ramiro', mood: 'tecnico', txt: 'No.', face: { spy: true, angry: true }, hold: .3 },
  { t: 85.0, who: 'rosa', txt: 'Sí.', face: { happy: true }, hold: .4 },
  { t: 86.4, who: 'ramiro', txt: '...Cuac.', face: { spy: true, blink: true }, hold: .6 },
  { t: 88.6, who: 'tetera', txt: 'Agente. Su equipo.', face: {}, hold: .2 },
  { t: 90.4, who: 'tetera', txt: 'Flotador de bolsillo. Se infla en un segundo.', face: {}, hold: .3 },
  { t: 94.2, who: 'tetera', txt: 'La Nube de bolsillo: lluvia para una ciudad entera.', face: {}, hold: .2 },
  { t: 97.0, who: 'tetera', txt: 'Una sola carga. No la toque.', face: {}, hold: .3 },
  { t: 100.6, who: 'ramiro', txt: 'Cuac.', face: { spy: true, quack: true }, hold: .4 },
  { t: 102.0, who: 'tetera', txt: 'Le dije que no la tocara.', face: {}, hold: .2 },
  { t: 104.2, who: 'tetera', txt: 'Era la muestra. Por suerte.', face: { happy: true }, hold: .2 },
  { t: 106.4, who: 'tetera', txt: 'Buena suerte, Lagos. Almagre tiene sed.', face: { happy: true }, hold: .6 },
  /* la playa */
  { t: 112.8, who: 'beige', mood: 'prisa', txt: '¡Helado de fresa-alegría! ¡Cero por ciento sinergia!', face: { party: true, laugh: true }, hold: .2 },
  { t: 116.0, who: 'lucia', txt: '¡Gracias, señor archivador!', face: { happy: true }, hold: .3 },
  { t: 118.2, who: 'beige', txt: '¡Agente Lagos! ¿Un cucurucho?', face: { party: true, laugh: true }, hold: .2 },
  { t: 120.6, who: 'ramiro', mood: 'tecnico', txt: 'Necesito su ayuda, Beige.', face: { spy: true }, hold: .2 },
  { t: 122.8, who: 'beige', txt: 'Ya no hago planes trimestrales. Ahora hago gente feliz.', face: { party: true, laugh: true }, hold: .3 },
  { t: 126.6, who: 'ramiro', mood: 'tecnico', txt: 'El Barón Secamanos.', face: { spy: true }, hold: .2 },
  { t: 128.4, who: 'beige', txt: '¿El de la planta 40? Ese nunca funcionaba.', face: { party: true, wide: true }, hold: .2 },
  { t: 131.6, who: 'beige', txt: 'Solo se encendía cuando ya te ibas.', face: { party: true }, hold: .6 },
  { t: 136.0, who: 'mateo', mood: 'prisa', txt: '¡El mar se va!', face: { wide: true }, hold: .4 },
  { t: 138.6, who: 'beige', mood: 'prisa', txt: '¡Mis helados!', face: { party: true, wide: true }, hold: .5 },
  { t: 140.8, who: 'beige', txt: 'Esto se acaba de volver personal.', face: { party: true, angry: true }, hold: .3 },
  { t: 143.4, who: 'ramiro', mood: 'tecnico', txt: 'Esa frase es mía.', face: SPY, hold: .2 },
  { t: 145.2, who: 'beige', txt: 'Pues ahora es de los dos.', face: { party: true, laugh: true }, hold: .4 },
  { t: 148.6, who: 'beige', txt: 'Viene del Monte Toalla. La casa de vacaciones de Sinergia.', face: { party: true }, hold: .3 },
  { t: 152.6, who: 'ramiro', mood: 'tecnico', txt: 'Necesitamos un barco.', face: SPY, hold: .2 },
  { t: 154.4, who: 'beige', txt: 'Tengo algo mejor.', face: { party: true, laugh: true }, hold: .6 },
  /* la bahía */
  { t: 160.6, who: 'beige', txt: '¿Usted no sabe nadar, agente?', face: { party: true }, hold: .3 },
  { t: 163.2, who: 'ramiro', mood: 'tecnico', txt: 'Solo se nada dos veces, Beige.', face: SPY, hold: .4 },
  { t: 166.2, who: 'beige', txt: '¿Y eso qué significa?', face: { party: true, wide: true }, hold: .2 },
  { t: 168.2, who: 'ramiro', mood: 'tecnico', txt: 'Ya lo verá.', face: SPY, hold: .8 },
  /* el cráter */
  { t: 178.2, who: 'ramiro', mood: 'tecnico', txt: 'Un lago. Dentro de un volcán.', face: SPY, hold: .2 },
  { t: 180.8, who: 'beige', txt: 'Muy poco sospechoso.', face: { party: true }, hold: .2 },
  { t: 183.0, who: 'ramiro', mood: 'tecnico', txt: 'Primera vez.', face: { spy: true }, hold: .2 },
  { t: 187.6, who: 'beige', txt: 'Es una tapa. Pintada. Qué profesional.', face: { party: true, laugh: true }, hold: .3 },
  { t: 190.6, who: 'ramiro', txt: '...Cuac.', face: { spy: true, blink: true }, hold: .4 },
  { t: 194.8, who: 'beige', mood: 'prisa', txt: '¡Agente! ¡Espéreme!', face: { party: true, wide: true }, hold: .2 },
  { t: 196.4, who: 'beige', mood: 'prisa', txt: '¡Wiiiii!', face: { party: true, laugh: true }, hold: .8 },
  /* la cueva */
  { t: 206.4, who: 'becario', mood: 'prisa', txt: '¡Es el Doctor Beige!', face: { wide: true }, hold: .2 },
  { t: 208.6, who: 'becario', mood: 'prisa', txt: '¡Jefe!', face: { wide: true }, hold: .3 },
  { t: 210.4, who: 'beige', txt: 'Ex jefe. Ahora soy... divertido.', face: { party: true, laugh: true }, hold: .2 },
  { t: 213.6, who: 'becario', txt: '¿Qué es divertido?', face: {}, hold: .2 },
  { t: 215.2, who: 'beige', txt: 'Se lo enseño.', face: { party: true, laugh: true }, hold: .2 },
  { t: 222.4, who: 'becario', txt: 'Bonita caja, compañero.', face: { happy: true }, hold: .3 },
  { t: 224.8, who: 'ramiro', txt: 'Cuac.', face: { spy: true }, hold: .4 },
  { t: 230.2, who: 'secamanos', mood: 'prisa', txt: '¡¿Qué es este escándalo?!', face: { angry: true }, hold: .6 },
  { t: 233.6, who: 'secamanos', txt: 'Agente Lagos. Le esperaba... con las manos secas.', face: { angry: true }, hold: .2 },
  { t: 236.8, who: 'ramiro', mood: 'tecnico', txt: 'Lagos. Ramiro Lagos.', face: SPY, hold: .2 },
  { t: 238.8, who: 'secamanos', txt: 'Ya lo sé. Lo pone en su ficha. Que está mojada.', face: {}, hold: .3 },
  { t: 242.4, who: 'secamanos', txt: 'Veintisiete años en la planta 40. Nadie se secó conmigo. ¡Nadie!', face: { angry: true }, hold: .2 },
  { t: 247.0, who: 'secamanos', mood: 'prisa', txt: 'Todos... ¡en los pantalones!', face: { angry: true, wide: true }, hold: .4 },
  { t: 250.0, who: 'secamanos', txt: 'Esta noche despega el Gran Secador. Ni una gota en todo Almagre.', face: { laugh: true }, hold: .2 },
  { t: 254.2, who: 'ramiro', mood: 'tecnico', txt: 'Sin agua no hay patos.', face: { spy: true, angry: true }, hold: .2 },
  { t: 256.2, who: 'secamanos', mood: 'prisa', txt: 'Exacto. ¡Despegue en treinta segundos!', face: { laugh: true }, hold: .2 },
  { t: 264.8, who: 'beige', mood: 'prisa', txt: '¡Lagos! ¡Recuerde! ¡Solo funciona cuando te vas!', face: { party: true, wide: true }, hold: .3 },
  { t: 270.8, who: 'secamanos', txt: '¡Fsss...! ¡Fs...!', face: { angry: true, blow: true }, hold: .4 },
  { t: 273.6, who: 'secamanos', txt: '¿Por qué no... funciono?', face: { wide: true }, hold: .3 },
  { t: 276.2, who: 'ramiro', mood: 'tecnico', txt: 'Sensor de movimiento, Barón.', face: SPY, hold: .2 },
  { t: 278.8, who: 'ramiro', mood: 'tecnico', txt: 'Nunca funciona cuando lo necesitas.', face: SPY, hold: .2 },
  { t: 281.4, who: 'becario', txt: 'Es verdad.', face: { happy: true }, hold: .1 },
  { t: 282.8, who: 'becario', txt: 'Muy verdad.', face: { happy: true }, hold: .3 },
  { t: 286.6, who: 'secamanos', mood: 'prisa', txt: '¡Noooo! ¡Eso es... humedad!', face: { wide: true }, hold: .3 },
  { t: 303.2, who: 'secamanos', mood: 'prisa', txt: '¡No! ¡Mojado no!', face: { wet: true, wide: true }, hold: .6 },
  { t: 306.6, who: 'secamanos', txt: 'Oh... Qué calentito.', face: { happy: true }, hold: .4 },
  { t: 309.4, who: 'secamanos', txt: 'Por fin alguien se seca conmigo.', face: { happy: true }, hold: .4 },
  { t: 312.4, who: 'beige', txt: 'Bienvenido a la jubilación, Barón.', face: { party: true, laugh: true }, hold: .3 },
  { t: 315.0, who: 'beige', txt: '¿No iba a nadar, agente?', face: { party: true }, hold: .2 },
  { t: 316.8, who: 'ramiro', mood: 'tecnico', txt: 'Segunda vez.', face: SPY, hold: .2 },
  { t: 320.4, who: 'beige', txt: '¿Y la primera?', face: { party: true, laugh: true }, hold: .2 },
  { t: 322.0, who: 'ramiro', mood: 'tecnico', txt: 'Fue una tapa.', face: SPY, hold: .8 },
  /* epílogo */
  { t: 327.4, who: 'prospero', mood: 'prisa', txt: '¡Ha vuelto el agua!', face: { happy: true, sash: true }, hold: .4 },
  { t: 330.6, who: 'beige', txt: '¡Helado de lluvia! ¡Sabe a nube!', face: { party: true, laugh: true }, hold: .4 },
  { t: 334.2, who: 'pipa', txt: '¡Qué calentito!', face: { happy: true }, hold: .4 },
  { t: 336.4, who: 'secamanos', txt: '¡Siguiente, por favor!', face: { happy: true }, hold: .5 },
  { t: 339.6, who: 'prospero', txt: '¿Y ese pato?', face: { wide: true, sash: true }, hold: .3 },
  { t: 341.8, who: 'ramiro', mood: 'tecnico', txt: 'Lagos. Ramiro Lagos.', face: SPY, hold: .3 },
  { t: 344.0, who: 'prospero', txt: 'Encantado. Yo soy el alcalde.', face: { happy: true, sash: true }, hold: .3 },
  { t: 346.6, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: 1.0 },
];
const LABELS = [
  { t0: 1.2, t1: 5.8, big: '02:14', small: 'PLAZA MAYOR DE ALMAGRE', col: '#8ab4ff' },
  { t0: 46.4, t1: 49.0, big: '07:00', small: 'CUARTEL SECRETO DE A.G.U.A.', col: '#7fe0d0' },
  { t0: 109.6, t1: 112.6, big: '11:30', small: 'PLAYA DE ALMAGRE', col: '#ffd84a' },
  { t0: 157.8, t1: 160.4, big: '18:20', small: 'LA BAHÍA', col: '#ffb070' },
  { t0: 176.0, t1: 178.0, big: '18:40', small: 'MONTE TOALLA', col: '#ffb070' },
  { t0: 200.6, t1: 204.4, big: '18:45', small: 'DENTRO DEL MONTE TOALLA', col: '#e0d8c0' },
  { t0: 324.4, t1: 327.2, big: '08:00', small: 'PLAZA MAYOR DE ALMAGRE', col: '#ffd84a' },
];
/* el montaje: cada escena entra con una cortinilla pixel de 1 s que termina en su inicio ('cut' = corte seco) */
const SEQ = [
  [0, t => scenePlazaPro(t)], [TN.A, t => titulosNada(t), 'center'], [Q.A, t => sceneCuartelQ(t), 'right'], [PL.A, t => scenePlaya(t), 'right'], [BA.A, t => sceneBahia(t), 'center'],
  [RM.A, t => sceneRim(t), 'right'], [LR.A, t => sceneLair(t), 'cut'], [EX.A, t => sceneNube(t), 'cut'], [LR.BACK, t => sceneLair(t), 'cut'], [EP.A, t => sceneEpi2(t), 'center'], [FN.A, t => cartelFinNada(t, FN.A, FN.END), 'cut'],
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
  CHAPTERS: [[0, 'La fuente'], [TN.A, 'Títulos'], [Q.A, 'A.G.U.A.'], [Q.LAB, 'Los artilugios'], [PL.A, 'La playa'], [BA.A, 'La bahía'], [RM.A, 'El cráter'], [LR.A, 'La cueva'],
    [LR.DESC[0], 'El Barón'], [LR.WALK[0], 'El sensor'], [LR.IGN, 'El despegue'], [EX.A, 'La nube'], [LR.BACK, 'La segunda vez'], [EP.A, 'Epílogo'], [FN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Amueblando las ventanas de la plaza…', () => interiorAtlas(INT_TIPOS.concat(INT_TIENDAS))], ['Empedrando la Plaza Mayor…', () => plazaPaint()],
    ['Peinando la arena…', () => playaPaint()], ['Llenando de agua el cuartel de A.G.U.A.…', () => cuartelPaint()],
    ['Doblando las toallas del Monte Toalla…', () => { NX.monte = paintMonte(); NX.cart = paintCart(); NX.pedalo = paintPedalo(); }], ['Ahuecando el volcán…', () => paintCrater()],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsN(), audioInit: () => filmAudioInitN(), beds: (t, n) => filmBedsN(t, n), fade: t => 1 - sm((t - (FN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {};
    drawSeq(t);
    fadeTo('#000', 1 - sm(t / 2.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
