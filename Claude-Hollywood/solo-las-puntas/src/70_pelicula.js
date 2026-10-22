/* =====================================================================
   SOLO LAS PUNTAS · la película: diálogos, rótulos y montaje
   ===================================================================== */
const DLG = [
  /* prólogo */
  { t: NKP.L1, who: 'nack', txt: 'Chile. Cuatro mil trescientos kilómetros de costa.', face: { happy: true }, hold: .3 },
  { t: NKP.L2, who: 'nack', txt: 'Larguísimo. Elegante. ...Pero se queda corto.', face: {}, hold: .3 },
  { t: NKP.AIRE, who: 'rulo', txt: '¿Un poquito de aire, jefe?', face: { tint: 'azul' }, hold: .2 },
  { t: NKP.CIERRA, who: 'nack', mood: 'prisa', txt: '¡¡CIERRA!! ¡La neblina me encrespa el tupé!', face: { angry: true, frizz: 1 }, hold: .2 },
  { t: NKP.EJEM, who: 'nack', txt: '...Ejem.', face: { blink: true }, hold: .4 },
  { t: NKP.MACH, who: 'nack', txt: 'Mañana, con mi Gran Permanente...', face: { happy: true }, hold: .2 },
  { t: NKP.ALASKA, who: 'nack', mood: 'prisa', txt: '...¡Chile llegará hasta Alaska!', face: { happy: true }, hold: .4 },
  { t: NKP.RISA, who: 'nack', txt: '¡Ja, ja, ja!', face: { laugh: true }, hold: .6 },
  /* el cuartel */
  { t: NKC.PROB, who: 'rosa', txt: 'Agente Lagos. Tenemos un problema... de peinado.', face: {}, hold: .3 },
  { t: NKC.EXCTO, who: 'rosa', txt: 'Don Nack. Ex CTO de Sinergia.', face: {}, hold: .2 },
  { t: NKC.PELU, who: 'rosa', txt: '...Y peluquero.', face: {}, hold: .2 },
  { t: NKC.VEZ, who: 'ramiro', mood: 'tecnico', txt: '¿A la vez?', face: { spy: true }, hold: .2 },
  { t: NKC.MARTES, who: 'rosa', txt: 'Los martes y jueves, peluquero.', face: { happy: true }, hold: .3 },
  { t: NKC.MAPA, who: 'rosa', txt: 'Quiere estirar Chile por toda la costa de América. De Tierra del Fuego a Alaska.', face: {}, hold: .2 },
  { t: NKC.MUCHO, who: 'ramiro', mood: 'tecnico', txt: '...Es mucho Chile.', face: { spy: true }, hold: .4 },
  { t: NKC.VUELE, who: 'rosa', txt: 'Vuele a Santiago. Y, agente...', face: {}, hold: .2 },
  { t: NKC.PELO, who: 'rosa', txt: '...no se deje cortar el pelo.', face: {}, hold: .3 },
  { t: NKC.PATO, who: 'ramiro', mood: 'tecnico', txt: 'Soy un pato.', face: { spy: true, shades: true }, hold: .6 },
  /* la calle */
  { t: NKA.RADIO, who: 'rosa', txt: `${NK_DIR.calle} ${NK_DIR.num}, ${NK_DIR.comuna}. Es ahí, agente.`, face: {}, hold: .3 },
  { t: 96.2, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', face: { spy: true, shades: true }, hold: .4 },
  { t: NKA.CERRADO, who: 'rulo', mood: 'prisa', txt: '¡Cerrado! ¡Solo con cita!', face: { angry: true }, hold: .3 },
  { t: NKA.CITA, who: 'ramiro', mood: 'tecnico', txt: 'Tengo cita.', face: { spy: true, shades: true }, hold: .3 },
  { t: NKA.AAH, who: 'rulo', mood: 'prisa', txt: '¡Aaaaah!', face: { wide: true }, hold: .6 },
  /* la peluquería */
  { t: NKG.PASE, who: 'nack', txt: 'Pase, pase. ¿Corte... o solo las puntas?', face: { happy: true }, hold: .3 },
  { t: NKG.AGUA, who: 'ramiro', mood: 'tecnico', txt: 'Ramiro Lagos. A.G.U.A.', face: { spy: true, shades: true }, hold: .2 },
  { t: NKG.SIENTE, who: 'nack', txt: 'Lo sé. Siéntese.', face: { happy: true }, hold: .3 },
  { t: NKG.PIE, who: 'ramiro', mood: 'tecnico', txt: 'Prefiero de pie.', face: { spy: true, shades: true }, hold: .3 },
  { t: NKG.PUNTAS, who: 'nack', txt: 'Tranquilo. Solo las puntas.', face: { happy: true }, hold: .3 },
  { t: NKG.PERFECTO, who: 'nack', txt: 'Chile es el peinado perfecto: liso, largo, con raya al lado.', face: { happy: true }, hold: .2 },
  { t: NKG.CINTURA, who: 'nack', mood: 'prisa', txt: 'Pero yo lo quiero... ¡hasta la cintura!', face: { happy: true }, hold: .3 },
  { t: NKG.RESTO, who: 'ramiro', mood: 'tecnico', txt: '¿Y el resto del continente?', face: { spy: true, shades: true }, hold: .2 },
  { t: NKG.INTERIOR, who: 'nack', txt: 'Interior.', face: {}, hold: .4 },
  { t: NKG.PACIFICO, who: 'nack', mood: 'prisa', txt: 'Todo el Pacífico será Chile. ¡Y todo Chile se cortará el pelo conmigo!', face: { happy: true }, hold: .2 },
  { t: NKG.CAMAN, who: 'ramiro', mood: 'tecnico', txt: '...Neblina.', face: { spy: true }, hold: .5 },
  { t: NKG.MMF, who: 'nack', txt: '¡Mmmf!', face: { wide: true }, hold: .2 },
  { t: NKG.PAGAR, who: 'nack', mood: 'prisa', txt: '¡Nadie se levanta de mi silla sin pagar!', face: { angry: true }, hold: .3 },
  /* el duelo */
  { t: NKD.PUNTAS, who: 'nack', mood: 'prisa', txt: '¡Solo las puntas!', face: { angry: true }, hold: .2 },
  { t: NKD.VOLVIMOS, who: 'rulo', mood: 'prisa', txt: '¡Jefe! ¡Ya volvimos!', face: { angry: true }, hold: .2 },
  { t: NKD.ULTIMO, who: 'nack', txt: 'Último corte, agente.', face: { angry: true }, hold: .3 },
  { t: NKD.COSTA, who: 'ramiro', mood: 'tecnico', txt: '¿Sabe qué es lo malo de la costa?', face: { spy: true }, hold: .2 },
  { t: NKD.QUE, who: 'nack', txt: '¿...Qué?', face: { wide: true }, hold: .2 },
  { t: NKD.HUMEDAD, who: 'ramiro', mood: 'tecnico', txt: 'La humedad.', face: { spy: true, shades: true }, hold: .4 },
  /* la neblina */
  { t: NKN.NONO, who: 'nack', mood: 'prisa', txt: '¡No, no, no...!', face: { wide: true, frizz: 1 }, hold: .2 },
  { t: NKN.TUPE, who: 'nack', mood: 'prisa', txt: '¡¡MI TUPÉ!!', face: { wide: true, frizz: 2 }, hold: .4 },
  { t: NKN.PEINE, who: 'nack', txt: '...¿Me pasa un peine?', face: { frizz: 2 }, hold: .4 },
  { t: NKN.PUNTAS, who: 'ramiro', mood: 'tecnico', txt: 'Solo las puntas.', face: { spy: true, shades: true }, hold: .6 },
  /* el epílogo */
  { t: NKE.BIEN, who: 'rosa', txt: 'Buen trabajo, Lagos. Chile vuelve a medir lo de siempre.', face: { happy: true }, hold: .2 },
  { t: NKE.JUSTO, who: 'ramiro', mood: 'tecnico', txt: 'Lo justo.', face: { spy: true }, hold: .3 },
  { t: NKE.NACK, who: 'rosa', txt: '¿Y Don Nack?', face: {}, hold: .2 },
  { t: NKE.SECA, who: 'nack', txt: 'Volveré... cuando se seque.', face: { frizz: 2, angry: true }, hold: .6 },
];
/* el inserto de la tortuga y los quiltros: todo lo de después se retrasa NK_INS.D segundos */
for (const d of DLG) if (d.t >= NK_INS.A) d.t += NK_INS.D;
DLG.push(
  { t: NKX.ROCA, who: 'ramiro', mood: 'tecnico', txt: '¿...Una roca?', face: { spy: true }, hold: .3 },
  { t: NKX.ROSA, who: 'rosa', txt: 'Es la Tortuga del barrio, agente. Hiberna. No la despierte.', face: {}, hold: .3 },
  { t: NKX.DIEZ, who: 'ramiro', mood: 'tecnico', txt: '...Diez.', face: { spy: true }, hold: .3 },
  { t: NKX.LARGA, who: 'rosa', mood: 'prisa', txt: 'Larga historia, agente. ...¡Corra!', face: {}, hold: .2 },
  { t: NKX.NOCHES, who: 'ramiro', mood: 'tecnico', txt: '...Buenas noches.', face: { spy: true, shades: true }, hold: .5 });
DLG.sort((p, q) => p.t - q.t);
const LABELS = [
  { t0: 1.0, t1: 4.2, big: '23:40', small: 'SANTIAGO · PELUQUERÍA NACK', col: '#ff9cc0' },
  { t0: 85.0, t1: 88.6, big: 'SANTIAGO DE CHILE', small: `${NK_DIR.calle.toUpperCase()} ${NK_DIR.num} · ${NK_DIR.comuna.toUpperCase()}`, col: '#ffd884' },
];
for (const L of LABELS) if (L.t0 >= NK_INS.A) { L.t0 += NK_INS.D; L.t1 += NK_INS.D; }
const shiftSeq = S => S.flatMap(([t0, f, c]) => t0 < NK_INS.A ? [[t0, f, c]] : [[t0 + NK_INS.D, t => f(t - NK_INS.D), c]]);
const SEQ = [[0, t => scenePrologoN(t)], [NKT.A, t => sceneTitulosN(t), 'cut'], [NKC.A, t => sceneCuartelN(t), 'cut'], [NKV.A, t => sceneViajeN(t), 'cut'], [NKA.A, t => sceneCalle(t), 'cut'],
  [NKG.A, t => sceneGuarida(t), 'cut'], [NKE.A, t => sceneEpilogoN(t), 'cut'], [NKF.A, t => cartelFinN(t), 'cut']];
const SEQN = shiftSeq(SEQ.concat([[NK_INS.A, t => sceneCalle(t), 'cut']]).sort((p, q) => p[0] - q[0])).concat([[NK_INS.A, t => sceneTortuga(t), 'cut']]).sort((p, q) => p[0] - q[0]);
function drawSeqN(t) { let i = 0; while (i < SEQN.length - 1 && t >= SEQN[i + 1][0]) i++; SEQN[i][1](t); }
const FILM = {
  DUR: NKF.END + NK_INS.D,
  CHAPTERS: [[0, 'La peluquería'], [NKT.A, 'Títulos'], [NKC.A, 'El cuartel'], [NKV.A, 'El viaje'], [NKA.A, 'Cerro Navia'], [NK_INS.A, 'La tortuga y los quiltros'], ...[[NKG.A, '¿Corte o solo las puntas?'], [NKD.A, 'El duelo'], [NKN.A, 'La neblina'], [NKE.A, 'El atardecer'], [NKF.A, 'Fin']].map(([t, n]) => [t + NK_INS.D, n])],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Barriendo el cuartel de A.G.U.A.…', () => cuartelPaint()], ['Abriendo la Peluquería Nack…', () => peluPaint()], ['Pintando la calle Araucanía…', () => callePaintCN()],
    ['Afinando las voces…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => { const E = filmEventsN().map(([t, f]) => [t >= NK_INS.A ? t + NK_INS.D : t, f]).concat(filmEventsTortuga()); for (const b of FILM.bleeps) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitN(), beds: (t, n) => filmBedsN(t >= NK_INS.A + NK_INS.D ? t - NK_INS.D : t >= NK_INS.A ? NK_INS.A - .01 : t, n), fade: t => 1 - sm((t - (NKF.END + NK_INS.D - 2.8)) / 2.8),
  draw(t) {
    POS = {}; NK_TNOW = t; if (typeof noxBegin === 'function') noxBegin();
    drawSeqN(t);
    dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
