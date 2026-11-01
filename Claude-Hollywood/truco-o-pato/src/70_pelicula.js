/* =====================================================================
   ¿TRUCO O PATO? · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
function sceneHuecoTP(nombre) { return t => { fill('#111'); const k = insK(); titleText(nombre, W / 2, H / 2, 40 * k, '#888'); }; }
const SEQ_TP = [[PRO.A, sceneProlog], [TTL.A, sceneTitulos], [AMN.A, typeof sceneManana === 'function' ? sceneManana : sceneHuecoTP('A.L.M.A. · mañana')],
  [PZ1.A, typeof scenePlaza1 === 'function' ? scenePlaza1 : sceneHuecoTP('Plaza · mañana')], [COC.A, sceneCocina], [PIDE.A, scenePide], [FFW.A, sceneAvance],
  [ATA.A, typeof sceneAtardecer === 'function' ? sceneAtardecer : sceneHuecoTP('A.L.M.A. · atardecer')], [DES.A, typeof sceneDesfile === 'function' ? sceneDesfile : sceneHuecoTP('El desfile')],
  [MAN.A, typeof sceneMansion === 'function' ? sceneMansion : sceneHuecoTP('El Pasaje del Terror')], [RIB.A, typeof sceneRibera === 'function' ? sceneRibera : sceneHuecoTP('La Ribera')],
  [JAU.A, typeof sceneJaula === 'function' ? sceneJaula : sceneHuecoTP('La jaula')], [MED.A, typeof sceneMedianoche === 'function' ? sceneMedianoche : sceneHuecoTP('Las doce')],
  [EPI.A, typeof sceneEpilogo === 'function' ? sceneEpilogo : sceneHuecoTP('Epílogo')], [JUN.A, typeof sceneJunta === 'function' ? sceneJunta : sceneHuecoTP('La Junta')],
  [CAR.A, typeof sceneCartel === 'function' ? sceneCartel : sceneHuecoTP('Cartel')]];
function drawSeqTP(t) { let i = 0; while (i < SEQ_TP.length - 1 && t >= SEQ_TP[i + 1][0]) i++; SEQ_TP[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: CAR.END,
  CHAPTERS: [[0, 'La noche antes'], [TTL.A, 'Títulos'], [AMN.A, 'La mañana del 31'], [PZ1.A, 'La plaza'], [COC.A, 'Brasa y Bruma'], [PIDE.A, 'La petición'], [FFW.A, 'Cuatrocientos'], [ATA.A, 'El corcho'], [DES.A, 'La Noche de Ánimas'],
    [MAN.A, 'El Pasaje del Terror'], [RIB.A, 'La Ribera'], [JAU.A, '¿Truco o trato?'], [MED.A, 'Las doce'], [EPI.A, 'La vuelta'], [EPI.AMANECER, 'El amanecer'], [CAR.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Creepster"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Encendiendo los farolillos de la Ribera…', () => oriPaint()], ['Colgando calabazas en la plaza…', () => { plazaPaint(); plazaJuegoTP(); NX.cart = paintCart(); }],
    ['Barriendo A.L.M.A.…', () => { almaPaint(); calabozoPaint(); }], ['Calentando el aceite de Brasa y Bruma…', () => cocinaPaint()],
    ['Despertando a los Ulloa…', () => { ULLOA.vestPaint(); ULLOA.bibPaint(); ULLOA.comPaint(); ULLOA.musPaint(); ULLOA.galPaint(); ULLOA.alcPaint(); ULLOA.sotPaint(); ULLOA.fachadaPaint(); }],
    ['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => { const E = typeof filmEventsTP === 'function' ? filmEventsTP() : []; for (const b of FILM.bleeps) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitTP === 'function') filmAudioInitTP(); }, beds: (t, n) => { if (typeof filmBedsTP === 'function') filmBedsTP(t, n); }, fade: t => 1 - sm((t - (CAR.END - 2.4)) / 2.4),
  draw(t) {
    POS = {}; T_TP = t;
    drawSeqTP(t);
    dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
