/* =====================================================================
   ¿PARA LLEVAR? · la película: diálogos, rótulos, montaje y el cartel final
   ===================================================================== */
const DLG = [
  /* prólogo */
  { t: 7.8, who: 'valeria', txt: 'Hoy se lo digo, Vaporetta. Hoy sí.', face: { happy: true, blush: true }, hold: .8 },
  { t: 13.7, who: 'valeria', txt: '¿Eso es un sí?', face: { tilt: true, happy: true }, hold: 1.0 },
  /* lunes */
  { t: 26.0, who: 'ivan', txt: 'Un café solo. Sin leche, por razones obvias.', face: { happy: true }, hold: .5 },
  { t: 29.0, who: 'valeria', txt: 'Marchando, Iván.', face: { happy: true }, hold: .4 },
  { t: 34.0, who: 'teo', mood: 'prisa', txt: '¡Vale! ¡Cortado doble para llevar! ¡Llego tarde!', face: { wide: true, clogs: true }, hold: .5 },
  { t: 36.9, who: 'valeria', txt: 'Marchando... con sorpresa.', face: { blush: true, happy: true }, hold: .6 },
  { t: 50.0, who: 'teo', mood: 'prisa', txt: '¡Gracias, Vale! ¡Eres la mejor!', face: { happy: true, clogs: true }, hold: .4 },
  { t: 55.0, who: 'valeria', txt: '...la mejor barista. Claro.', face: { sad: true }, hold: .8 },
  { t: 58.2, who: 'ivan', txt: 'Ni lo vio, ¿eh?', face: {}, hold: .6 },
  { t: 60.4, who: 'valeria', txt: 'Mañana se lo escribo. Con letra grande.', face: { happy: true }, hold: .8 },
  /* martes */
  { t: 64.9, who: 'valeria', txt: 'Rotulador, vaso... y valor.', face: { blush: true }, hold: .3 },
  { t: 78.6, who: 'teo', mood: 'prisa', txt: '¡Vale! ¡Lo de siempre! ¡Qué diluvio!', face: { wide: true, clogs: true }, hold: .4 },
  { t: 82.1, who: 'teo', mood: 'prisa', txt: '¡Gracias! ¡Me voy volando!', face: { happy: true, clogs: true }, hold: .3 },
  { t: 87.0, who: 'valeria', txt: '...que lo lea, que lo lea, que lo lea.', face: { blush: true }, hold: .4 },
  { t: 99.2, who: 'teo', txt: '¡Anda! ¡Molienda tiene logo nuevo!', face: { happy: true, clogs: true }, hold: .6 },
  { t: 105.6, who: 'ivan', txt: 'Sigue sin verlo.', face: {}, hold: .6 },
  { t: 107.8, who: 'valeria', txt: 'Mañana. Con palabras.', face: { happy: true }, hold: 1.0 },
  /* miércoles */
  { t: 114.4, who: 'valeria', txt: 'Teo, hace tiempo que quiero decirte que...', face: { blush: true }, hold: .3 },
  { t: 117.6, who: 'ivan', txt: 'Más alto, que no se oye.', face: { happy: true }, hold: .3 },
  { t: 119.7, who: 'valeria', mood: 'prisa', txt: '¡Iván!', face: { wide: true, blush: true }, hold: .6 },
  { t: 124.0, who: 'teo', mood: 'prisa', txt: '¡Vale! ¡Cortado doble para llevar!', face: { wide: true, clogs: true }, hold: .4 },
  { t: 126.4, who: 'valeria', txt: 'Teo... hace tiempo que quiero decirte que me...', face: { blush: true }, hold: .1 },
  { t: 129.5, who: 'valeria', txt: '...gustas. Mucho. ¿Querrías salir conmigo?', face: { blush: true, happy: true }, hold: .4 },
  { t: 133.3, who: 'teo', mood: 'prisa', txt: '¿Que te qué? ¡Perdona, el molinillo!', face: { wide: true, clogs: true }, hold: .3 },
  { t: 135.9, who: 'teo', mood: 'prisa', txt: '¡Ah! ¿Que te gusta mi gorro? ¡Gracias! Lo planché ayer.', face: { happy: true, clogs: true }, hold: .5 },
  { t: 144.2, who: 'ivan', txt: 'Ese molinillo tiene muy mal timing.', face: {}, hold: .6 },
  { t: 147.0, who: 'valeria', txt: '...y el gorro le queda precioso, la verdad.', face: { sad: true }, hold: .5 },
  { t: 150.6, who: 'valeria', txt: 'Ya sé. Comida. Eso sí lo mira: es chef.', face: { happy: true }, hold: .6 },
  /* jueves */
  { t: 155.2, who: 'valeria', txt: 'Glasa rosa, letra clara...', face: { blush: true }, hold: .2 },
  { t: 166.2, who: 'teo', mood: 'prisa', txt: '¡Hoy no paro! ¡Gracias, Vale!', face: { happy: true, clogs: true }, hold: .3 },
  { t: 171.0, who: 'valeria', txt: 'Esta vez sí... léela, por favor.', face: { blush: true, love: true }, hold: .6 },
  { t: 177.9, who: 'teo', mood: 'prisa', txt: '¡Galleta! ¡Vale es un sol!', face: { happy: true, clogs: true }, hold: .4 },
  { t: 185.8, who: 'teo', txt: 'Mmm... ¿le falta sal?', face: { tired: true, clogs: true }, hold: .4 },
  { t: 188.4, who: 'teo', txt: 'No... ¡está perfecta!', face: { happy: true, clogs: true }, hold: .6 },
  { t: 194.8, who: 'valeria', txt: '...me rindo, Vaporetta.', face: { sad: true }, hold: .6 },
  { t: 198.0, who: 'ivan', txt: 'Por lo menos se comió la galleta.', face: { happy: true }, hold: .8 },
  /* viernes */
  { t: 207.8, who: 'teo', mood: 'sueno', txt: 'Uf... qué semana.', face: { tired: true, clogs: true }, hold: .4 },
  { t: 212.6, who: 'teo', txt: 'Todos los vasos de Vale. Su café sabe mejor.', face: { happy: true, clogs: true }, hold: .6 },
  { t: 221.2, who: 'teo', txt: '...¿un corazón?', face: { wide: true, clogs: true }, hold: .6 },
  { t: 226.8, who: 'teo', txt: 'Otro corazón...', face: { wide: true, clogs: true }, hold: .6 },
  { t: 231.8, who: 'teo', mood: 'tecnico', txt: '...conmigo. Y una V.', face: { wide: true, clogs: true }, hold: .6 },
  { t: 234.8, who: 'valeria', txt: 'Teo... hace tiempo que quiero decirte que me...', face: { blush: true }, hold: .6 },
  { t: 238.2, who: 'teo', mood: 'tecnico', txt: 'Corazón... corazón... me gus... sal... conmigo...', face: { blink: true, clogs: true }, hold: .4 },
  { t: 244.4, who: 'teo', mood: 'prisa', txt: '¡¿CONMIGO?!', face: { wide: true, mouthO: true, blush: true, clogs: true }, hold: .7 },
  { t: 250.2, who: 'teo', mood: 'prisa', txt: '¡Vale me quiere a mí! ¡Y yo siempre con prisa!', face: { happy: true, blush: true, clogs: true }, hold: .5 },
  { t: 261.2, who: 'teo', txt: 'Mañana llego temprano.', face: { happy: true, blush: true, clogs: true }, hold: 1.0 },
  /* sábado */
  { t: 266.6, who: 'ivan', txt: '¿Hoy no hay corazones?', face: {}, hold: .5 },
  { t: 269.0, who: 'valeria', txt: 'Hoy hay cortado doble. Sin más.', face: { sad: true }, hold: .6 },
  { t: 278.4, who: 'valeria', txt: '¿Teo? ¿Tan temprano?', face: { wide: true }, hold: .3 },
  { t: 280.6, who: 'valeria', txt: '...¿Cortado doble para llevar?', face: {}, hold: .4 },
  { t: 283.4, who: 'teo', txt: 'Para tomar aquí.', face: { happy: true, blush: true, clogs: true }, hold: 1.2 },
  { t: 290.2, who: 'teo', txt: 'Hoy cocino yo. Para ti.', face: { happy: true, blush: true, clogs: true }, hold: .6 },
  { t: 302.6, who: 'valeria', txt: 'Para tomar aquí.', face: { love: true, blush: true }, hold: 1.0 },
  { t: 306.0, who: 'ivan', mood: 'prisa', txt: '¡Por fin!', face: { happy: true }, hold: .6 },
  { t: 308.0, who: 'ramiro', txt: 'Cuac.', face: { quack: true }, hold: .8 },
];
const LABELS = [
  { t0: 1.6, t1: 6.6, big: '06:58 AM', small: 'MOLIENDA RESERVA · ANTES DE ABRIR' },
  { t0: 25.0, t1: 30.0, big: 'LUNES 07:41', small: 'MOLIENDA RESERVA' },
  { t0: 66.8, t1: 71.6, big: 'MARTES 07:39', small: 'LLUEVE A CÁNTAROS', col: '#8ab4ff' },
  { t0: 113.2, t1: 118.0, big: 'MIÉRCOLES 07:40', small: 'NUBLADO', col: '#c8ccd8' },
  { t0: 155.6, t1: 160.4, big: 'JUEVES 07:42', small: 'SOL', col: '#ffd84a' },
  { t0: 203.0, t1: 208.0, big: 'VIERNES 23:12', small: 'EL ESTUDIO DE TEO', col: '#8ab4ff' },
  { t0: 271.6, t1: 276.4, big: 'SÁBADO 07:02', small: 'MOLIENDA RESERVA', col: '#ffd84a' },
];
/* el montaje: cada escena entra con una cortinilla pixel de 1 s que termina en A ('cut' = corte seco) */
const SEQ = [
  [0, t => scenePro(t)], [LUN.A, t => sceneLun(t), 'right'], [MAR.A, t => sceneMar(t), 'right'], [CALM.A, t => sceneCalM(t), 'right'], [MAR.C2, t => sceneMar2(t), 'left'],
  [MIE.A, t => sceneMie(t), 'right'], [JUE.A, t => sceneJue(t), 'right'], [CALJ.A, t => sceneCalJ(t), 'right'], [JUE.C2, t => sceneJue2(t), 'left'],
  [VIE.A, t => sceneVie(t), 'center'], [SAB.A, t => sceneSab(t), 'right'], [SAB.TABLE, t => sceneSab2(t), 'cut'], [CALF.A, t => sceneCalF(t), 'center'], [CALF.END, t => endCard(t), 'cut'],
];
function drawSeq(t) {
  let i = 0; while (i < SEQ.length - 1 && t >= SEQ[i + 1][0] - (SEQ[i + 1][2] === 'cut' ? 0 : 1)) i++;
  const [a, f, dir] = SEQ[i];
  if (i > 0 && dir !== 'cut' && t < a) pxWipe(() => SEQ[i - 1][1](t), () => f(t), clamp(t - (a - 1)), { dir });
  else f(t);
}
/* el cartel final */
const FIN = { A: CALF.END, END: 334 };
function endCard(t) {
  const u = t - FIN.A; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#100a0b'; ctx.fillRect(0, 0, W, H);
  const a1 = sm(clamp((u - .3) / 1.5)), a2 = sm(clamp((u - 2.0) / 1.5)), a3 = sm(clamp((u - 4.2) / 1.2)), a4 = sm(clamp((u - 6) / 1.5)), out = 1 - sm(clamp((t - (FIN.END - 2.2)) / 2));
  ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.globalAlpha = a1 * out; ctx.fillStyle = '#f6ead6'; ctx.font = `700 ${Math.round(H * .095)}px "Playfair Display", serif`; ctx.fillText('¿Para llevar?', W / 2, H * .36);
  ctx.globalAlpha = a2 * out; ctx.fillStyle = '#ec5c7c'; ctx.font = `600 ${Math.round(H * .065)}px "Caveat", cursive`; ctx.fillText('Para tomar aquí.', W / 2, H * .46);
  ctx.globalAlpha = a2 * out; heartPath(ctx, W / 2, H * .6, H * .022 * (1 + .08 * Math.sin(t * 6))); ctx.fill();
  const p = Math.max(2, Math.round(H / 240)); ctx.globalAlpha = a3 * out; pxText(ctx, 'FIN', W / 2 - 3 * 3 * p * 2, H * .68, p * 2, '#fff');
  ctx.globalAlpha = a4 * out * .85; const cr = ['Valeria Ocampo · Teo Cazorla · Iván Salcedo · Ramiro', 'Dibujo, voces y música hechos solo con código', 'Almagre Studios'];
  cr.forEach((s, i) => pxText(ctx, s, W / 2 - s.length * 3 * p, H * (.8 + i * .05), p, ['#f3e4d4', '#a89c98', '#ffd84a'][i]));
  /* los dos personajes, pequeños, juntos */
  const c = Math.max(2, Math.round(H / 200)); ctx.globalAlpha = a3 * out; pxBlit(elencoCanvas('teo', { clogs: true, happy: true, blush: true }), W * .44, H * .64, c); pxBlit(elencoCanvas('valeria', { happy: true, blush: true }), W * .56, H * .64, c, { flip: true });
  ctx.restore(); T0();
}
/* quién habla y dónde está (si su cabeza está abajo, la caja sube) */
function speakerY(d) { return POS[d.who] ?? 0; }
const FILM = {
  DUR: FIN.END,
  CHAPTERS: [[0, 'Antes de abrir'], [LUN.A, 'Lunes'], [LUN.INS[0], 'El corazón'], [MAR.A, 'Martes'], [CALM.A, 'La lluvia'], [MIE.A, 'Miércoles'], [MIE.NOISE[0], 'El molinillo'], [JUE.A, 'Jueves'], [CALJ.A, 'La galleta'],
    [VIE.A, 'Viernes'], [VIE.IDEA, '¡¿Conmigo?!'], [SAB.A, 'Sábado'], [283.4, 'Para tomar aquí'], [FIN.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '700 20px "Josefin Sans"', '20px "Pacifico"', '20px "Space Mono"', '600 20px "Caveat"'],
  load: [['Pintando la calle Almagre…', () => callePaint()], ['Encendiendo las bombillas de Molienda…', () => cafePaint()],
    ['Apagando la luz del estudio de Teo…', () => estudioNochePaint()], ['Afinando los bleeps…', () => { FILM.bleeps = dlgPrep(DLG).concat(...LABELS.map(labelBleeps)); }]],
  door: t => { const d = t - VIE.DOOR; return d < 0 || d > 4 ? 0 : d < .6 ? 1.3 * eio(d / .6) : d < 3 ? 1.3 : 1.3 * (1 - eio((d - 3) / .8)); },
  events: () => filmEventsP(), audioInit: () => filmAudioInitP(), beds: (t, n) => filmBedsP(t, n), fade: t => 1 - sm((t - (FIN.END - 2.8)) / 2.8),
  draw(t) {
    POS = {};
    drawSeq(t);
    if (t > CALF.END - 1.6 && t < CALF.END) fadeTo('#000', sm((t - (CALF.END - 1.6)) / 1.6));
    fadeTo('#000', 1 - sm(t / 2.4));
    dlgDraw(DLG, t, { anchor: d => speakerY(d) }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
