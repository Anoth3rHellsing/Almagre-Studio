/* =====================================================================
   LICENCIA PARA GRAZNAR · la película: diálogos, rótulos, montaje
   ===================================================================== */
const FIN = { A: 352.0, END: 366.0 };
const DLG = [
  /* prólogo */
  { t: 4.0, who: 'becario', txt: 'Uno más para la colección.', face: {}, hold: .4 },
  { t: 6.8, who: 'becario', txt: 'El Doctor dice que así queda más profesional.', face: { happy: true }, hold: .4 },
  { t: 10.4, who: 'becario', txt: '¿Y ese pato?', face: { wide: true }, hold: .5 },
  { t: 12.6, who: 'becario', txt: 'Es un pato. Los patos no ven nada.', face: { happy: true }, hold: .5 },
  { t: 15.6, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: 1.0 },
  { t: 25.4, who: 'ramiro', mood: 'tecnico', txt: 'Esto huele a sinergia.', face: { spy: true }, hold: 1.0 },
  /* el cuartel */
  { t: 56.0, who: 'rosa', txt: 'Llega tarde, Lagos.', face: {}, hold: .4 },
  { t: 58.2, who: 'ramiro', mood: 'tecnico', txt: 'Lagos. Ramiro Lagos.', face: { spy: true }, hold: .4 },
  { t: 60.6, who: 'rosa', txt: 'Ya sé cómo se llama. Trabaja aquí.', face: { happy: true }, hold: .4 },
  { t: 63.4, who: 'rosa', txt: 'Doce vecinos desaparecidos esta semana.', face: {}, hold: .4 },
  { t: 66.6, who: 'rosa', txt: 'Y en su lugar, esto. Objetos. Grises. Sin bleeps.', face: {}, hold: .4 },
  { t: 70.8, who: 'rosa', txt: 'El Doctor Beige. Era un archivador normal hasta que lo ascendieron.', face: {}, hold: .3 },
  { t: 75.4, who: 'rosa', txt: 'Quiere un Almagre gris, en 3D y sin diversión.', face: {}, hold: .4 },
  { t: 79.0, who: 'ramiro', mood: 'tecnico', txt: 'Que se prepare para una reunión... conmigo.', face: { spy: true, shades: true }, hold: .4 },
  { t: 82.6, who: 'rosa', txt: 'Pase por el laboratorio. Y no toque nada.', face: {}, hold: .4 },
  { t: 86.4, who: 'tetera', txt: 'Agente. Su equipo.', face: {}, hold: .3 },
  { t: 88.4, who: 'tetera', txt: 'Migas de pan explosivas. No se las coma.', face: {}, hold: .3 },
  { t: 93.8, who: 'ramiro', txt: '...Cuac.', face: { spy: true, blink: true }, hold: .6 },
  { t: 95.4, who: 'tetera', txt: 'Le dije que no.', face: {}, hold: .4 },
  { t: 97.2, who: 'tetera', txt: 'Paraguas planeador. Para salidas rápidas.', face: {}, hold: .3 },
  { t: 100.6, who: 'tetera', txt: 'Y su fedora: vuelve siempre. Como los lunes.', face: { happy: true }, hold: .3 },
  { t: 107.4, who: 'tetera', txt: 'Buena suerte, Lagos. Almagre cuenta con usted.', face: { happy: true }, hold: .6 },
  /* la calle */
  { t: 116.2, who: 'ivan', txt: 'Buenos días, señor periódico.', face: { happy: true }, hold: .5 },
  { t: 122.0, who: 'becario', txt: 'Hola. Somos de Sinergia. ¿Tiene un minuto para hablar de productividad?', face: { happy: true }, hold: .2 },
  { t: 126.9, who: 'ivan', mood: 'prisa', txt: 'Eh... yo solo reparto lech...', face: { wide: true }, hold: .1 },
  { t: 130.0, who: 'becario', txt: 'Siguiente.', face: { happy: true }, hold: .6 },
  { t: 131.8, who: 'ramiro', mood: 'tecnico', txt: 'Esto se acaba de volver personal.', face: { spy: true, shades: true }, hold: .4 },
  { t: 141.4, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: .8 },
  /* la isla */
  { t: 152.6, who: 'ramiro', mood: 'tecnico', txt: 'Una isla con forma de grapadora.', face: { spy: true }, hold: .3 },
  { t: 155.8, who: 'ramiro', mood: 'tecnico', txt: 'Qué sutil.', face: { spy: true }, hold: .8 },
  { t: 161.8, who: 'ramiro', mood: 'tecnico', txt: 'Hora de mezclarse.', face: { spy: true }, hold: .4 },
  /* la guarida */
  { t: 175.6, who: 'becario', txt: '¿Eres el nuevo? Bienvenido a la familia.', face: { happy: true }, hold: .3 },
  { t: 179.2, who: 'becario', txt: 'Aquí no se ríe.', face: {}, hold: .4 },
  { t: 181.0, who: 'ramiro', txt: 'Cuac.', face: { spy: true, quack: true }, hold: .4 },
  { t: 182.4, who: 'becario', txt: 'Eso ha sido casi una risa.', face: { angry: true }, hold: .6 },
  { t: 190.8, who: 'beige', txt: 'Agente Lagos. Le esperaba.', face: {}, hold: .4 },
  { t: 193.8, who: 'ramiro', mood: 'tecnico', txt: 'Lagos. Ramiro Lagos.', face: { spy: true }, hold: .3 },
  { t: 196.2, who: 'beige', txt: 'Eso he dicho.', face: { angry: true }, hold: .4 },
  { t: 198.0, who: 'beige', txt: 'Permítame presentarle... mi plan.', face: { laugh: true }, hold: .3 },
  { t: 201.4, who: 'beige', txt: 'Plan trimestral. Confidencial.', face: {}, hold: .6 },
  { t: 205.4, who: 'beige', txt: 'Primero: todos en 3D. Quietos. Ordenables.', face: {}, hold: .3 },
  { t: 209.4, who: 'beige', txt: 'Después: todo gris. Sin bleeps. Sin colores.', face: {}, hold: .3 },
  { t: 213.4, who: 'beige', txt: 'Y reuniones. A las siete. Los domingos.', face: { laugh: true }, hold: .3 },
  { t: 217.4, who: 'beige', txt: 'Y luego... ¡beneficios!', face: { laugh: true }, hold: .6 },
  { t: 221.4, who: 'ramiro', mood: 'tecnico', txt: 'Su plan tiene un fallo.', face: { spy: true, angry: true }, hold: .3 },
  { t: 224.0, who: 'beige', txt: '¿Cuál?', face: { wide: true }, hold: .4 },
  { t: 225.4, who: 'ramiro', mood: 'tecnico', txt: 'Es aburridísimo.', face: { spy: true }, hold: .3 },
  { t: 227.6, who: 'beige', mood: 'prisa', txt: '¡Exacto! ¡Y en cinco minutos, el rayo lo hará realidad!', face: { angry: true, laugh: true }, hold: .2 },
  { t: 232.2, who: 'beige', txt: '¡Ja, ja, ja! Vamos, Grapita.', face: { laugh: true }, hold: .4 },
  { t: 236.4, who: 'ramiro', mood: 'tecnico', txt: 'Calma. Respira. Cuac-fu.', face: { spy: true, blink: true }, hold: .4 },
  { t: 244.6, who: 'becario', mood: 'prisa', txt: '¡Alto! ¡Rellene el formulario de fuga!', face: { angry: true }, hold: .3 },
  { t: 258.6, who: 'becario', txt: '¡Mi... ergonomía!', face: { wide: true }, hold: .5 },
  { t: 261.6, who: 'ramiro', mood: 'tecnico', txt: 'Reunión terminada.', face: { spy: true, shades: true }, hold: .5 },
  { t: 276.0, who: 'ivan', txt: '...eche. ¿Qué me perdí?', face: { wide: true }, hold: .3 },
  { t: 278.8, who: 'anselmo', mood: 'prisa', txt: '¡Mis piernas! ¡Vuelvo a tener piernas!', face: { happy: true }, hold: .2 },
  { t: 281.4, who: 'mateo', mood: 'prisa', txt: '¡Llego tarde a algo, seguro!', face: { wide: true }, hold: .3 },
  { t: 285.8, who: 'beige', mood: 'prisa', txt: '¡¿Quién ha tocado mi trimestre?!', face: { angry: true }, hold: .3 },
  { t: 288.8, who: 'ramiro', mood: 'tecnico', txt: 'Su reunión ha sido cancelada.', face: { spy: true, shades: true }, hold: .4 },
  { t: 295.0, who: 'beige', mood: 'prisa', txt: '¡¿Pero quién pulsa un botón que dice NO PULSAR?!', face: { angry: true, wide: true }, hold: .4 },
  { t: 299.4, who: 'ramiro', mood: 'tecnico', txt: 'Un pato.', face: { spy: true }, hold: .6 },
  { t: 302.2, who: 'beige', txt: '¿Por qué me siento... tan divertido?', face: { party: true, laugh: true }, hold: .6 },
  /* la huida */
  { t: 312.6, who: 'beige', mood: 'prisa', txt: '¡Wiiiii!', face: { party: true, laugh: true }, hold: .8 },
  { t: 315.4, who: 'ramiro', txt: 'Cuac.', face: { spy: true, shades: true, quack: true }, hold: 1.0 },
  /* epílogo */
  { t: 330.4, who: 'teo', mood: 'prisa', txt: '¡Buenos días, Ramiro!', face: { happy: true, clogs: true }, hold: .4 },
  { t: 332.8, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .5 },
  { t: 336.6, who: 'ivan', txt: 'Anoche soñé que era minimalista.', face: { happy: true }, hold: .4 },
  { t: 340.0, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .8 },
];
const LABELS = [
  { t0: 1.4, t1: 6.4, big: '23:47', small: 'PARQUE DEL INVERNADERO', col: '#8ab4ff' },
  { t0: 52.4, t1: 55.8, big: '00:15', small: 'CUARTEL SECRETO DE A.G.U.A.', col: '#7fe0d0' },
  { t0: 112.6, t1: 116.0, big: '07:30', small: 'CALLE ALMAGRE' },
  { t0: 147.8, t1: 152.4, big: '18:40', small: 'LA ISLA GRIS', col: '#ffd84a' },
  { t0: 170.6, t1: 175.0, big: '19:05', small: 'SINERGIA S.A. · PLANTA 40', col: '#e0d8c0' },
  { t0: 326.6, t1: 330.2, big: '08:00', small: 'PARQUE DEL INVERNADERO', col: '#ffd84a' },
];
/* el montaje: cada escena entra con una cortinilla pixel de 1 s que termina en su inicio ('cut' = corte seco) */
const SEQ = [
  [0, t => scenePro(t)], [TIT.A, t => titulos(t), 'center'], [SC2.A, t => sceneCu(t), 'right'], [SC3.A, t => sceneCalleG(t), 'right'], [SC4.A, t => sceneIsla(t), 'right'],
  [SC5.A, t => sceneGu(t), 'right'], [SC9.A, t => sceneHuida(t), 'cut'], [EPI.A, t => sceneEpi(t), 'center'], [FIN.A, t => cartelFin(t, FIN.A, FIN.END), 'cut'],
];
function drawSeq(t) {
  let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0] - (SEQ[i + 1][2] === 'cut' ? 0 : 1)) i++;
  const [a, f, dir] = SEQ[i];
  if (i > 0 && dir !== 'cut' && t < a) pxWipe(() => SEQ[i - 1][1](t), () => f(t), clamp(t - (a - 1)), { dir });
  else f(t);
}
const speakerY = d => POS[d.who] ?? 0;
const FILM = {
  DUR: FIN.END,
  CHAPTERS: [[0, 'El estanque'], [TIT.A, 'Títulos'], [SC2.A, 'A.G.U.A.'], [SC2.LAB, 'Los artilugios'], [SC3.A, 'La calle'], [SC4.A, 'La Isla Gris'], [SC5.A, 'La guarida'], [SC5.DROP[0], 'La gelatina'],
    [SC5.SLIDES, 'El plan'], [236.2, 'Cuac-fu'], [SC5.INS1[0], 'La consola'], [SC5.INS2[0], 'NO PULSAR'], [SC9.A, 'La huida'], [EPI.A, 'Epílogo'], [FIN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '600 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Regando el parque…', () => parquePaint()], ['Llenando de agua el cuartel de A.G.U.A.…', () => cuartelPaint()],
    ['Amueblando la oficina del Doctor Beige…', () => guaridaPaint()], ['Levantando la Isla Gris…', () => { paintIsland(); utileriaGPaint(); }],
    ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => filmEventsG(), audioInit: () => filmAudioInitG(), beds: (t, n) => filmBedsG(t, n), fade: t => 1 - sm((t - (FIN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {};
    drawSeq(t);
    if (t > EPI.END - 1.6 && t < EPI.END) fadeTo('#000', sm((t - (EPI.END - 1.6)) / 1.6));
    fadeTo('#000', 1 - sm(t / 2.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
