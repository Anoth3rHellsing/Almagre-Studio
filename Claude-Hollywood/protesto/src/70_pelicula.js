/* =====================================================================
   ¡PROTESTO! · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
function sceneHuecoPR(nombre) { return t => { fill('#111'); const k = insK(); titleText(nombre, W / 2, H / 2, 40 * k, '#888'); }; }
const escPR = (n, d) => typeof globalThis[n] === 'function' ? globalThis[n] : sceneHuecoPR(d);
const SEQ_PR = [[QPRO.A, 'sceneJuntaPR', 'La Junta'], [QTTL.A, 'sceneTitulosPR', 'Títulos'], [QPZA.A, 'scenePlazaPR', 'La plaza'], [QOBR.A, 'sceneObraPR', 'La obra'],
  [QBUS.A, 'sceneBusPR', 'El autobús'], [QALM.A, 'sceneAlmaPR', 'A.L.M.A.'], [QSE1.A, 'sceneSesionPR', 'Se abre la sesión'], [QPT1.A, 'sceneProtestaTeoPR', 'La primera protesta'],
  [QBOT.A, 'sceneBotonesPR', 'El investigador'], [QLIN.A, 'sceneLinaPR', 'La becaria'], [QSUS.A, 'sceneSuspendePR', 'Se suspende'], [QNOC.A, 'sceneNochePR', 'A.L.M.A. de noche'],
  [QLAG.A, 'sceneLagunaPR', 'La laguna'], [QBUC.A, 'sceneBuceoPR', 'El buceo'], [QFIS.A, 'sceneFiscalPR', 'El fiscal en la jaula'], [QAMA.A, 'sceneAmanecerPR', 'Amanecer'], [QEST.A, 'sceneEstradoPR', 'Rosa en el estrado'],
  [QALF.A, 'sceneAlegatoFiscalPR', 'El alegato del fiscal'], [QPRT.A, 'sceneProtestoPR', '¡PROTESTO!'], [QVER.A, 'sceneVeredictoPR', 'El veredicto'], [QEPI.A, 'sceneEpilogoPR', 'Epílogo'],
  [QJUN.A, 'sceneJuntaFinPR', 'La Junta'], [QCAR.A, 'sceneCartelPR', 'Cartel']].map(([a, n, d]) => [a, escPR(n, d)]);
function drawSeqPR(t) { let i = 0; while (i < SEQ_PR.length - 1 && t >= SEQ_PR[i + 1][0]) i++; SEQ_PR[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: QCAR.END,
  CHAPTERS: [[0, 'La Junta'], [QTTL.A, 'Títulos'], [QPZA.A, 'Almagre nunca tuvo juicio'], [QOBR.A, 'La obra'], [QBUS.A, 'El autobús de Rejilla'], [QALM.A, 'La defensa'], [QSE1.A, 'Primera sesión'],
    [QBOT.A, 'El investigador'], [QLIN.A, 'La becaria'], [QNOC.A, 'La noche'], [QLAG.A, 'La laguna'], [QBUC.A, 'El cuartel bajo el agua'], [QFIS.A, 'El fiscal en la jaula'], [QEST.A, 'Segunda sesión'], [QPRT.A, '¡Protesto!'], [QVER.A, 'El veredicto'],
    [QEPI.A, 'Epílogo'], [QCAR.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"'],
  load: [['Barnizando la sala de plenos…', () => { if (typeof salaPaintPR === 'function') salaPaintPR(); }], ['Barriendo la plaza…', () => { plazaPaint(); plazaJuegoTP(); }],
    ['Encendiendo A.L.M.A.…', () => { almaPaint(); calabozoPaint(); }], ['Sacando brillo a la Junta…', () => juntaAPPaint()], ['Llamando al autobús de Rejilla…', () => ssBusPaint()], ['Inundando el cuartel de A.G.U.A.…', () => { cuartelPaint(); valvulasPaint(); }],
    ['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]],
  door: () => 0,
  events: () => { const E = typeof filmEventsPR === 'function' ? filmEventsPR() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitPR === 'function') filmAudioInitPR(); }, beds: (t, n) => { if (typeof filmBedsPR === 'function') filmBedsPR(t, n); }, fade: t => 1 - sm((t - (QCAR.END - 2.4)) / 2.4),
  draw(t) {
    POS = {}; T_TP = t;
    drawSeqPR(t);
    if (typeof bocadillosPR === 'function') bocadillosPR(t);
    dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
