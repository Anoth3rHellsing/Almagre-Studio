/* =====================================================================
   GOTEA OTRO DÍA · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
const SEQ_GO = [[QPRO.A, scenePrologoGO], [QTTL.A, sceneTitulosGO], [QMAN.A, sceneMananaGO], [QKIO.A, sceneQuioscoGO], [QPAN.A, scenePanicoGO], [QALM.A, sceneAlmaGO], [QIMP.A, sceneImprentaGO],
  [QHIJ.A, sceneHijosGO], [QGOT.A, sceneGoteraGO], [QTRA.A, sceneTrampaGO], [QESP.A, sceneEspecialGO], [QPAT.A, scenePatadasGO], [QPAD.A, scenePadreGO], [QEPI.A, sceneEpilogoGO], [QJUN.A, sceneJuntaGO], [QCAR.A, sceneCartelGO]];
function drawSeqGO(t) { let i = 0; while (i < SEQ_GO.length - 1 && t >= SEQ_GO[i + 1][0]) i++; SEQ_GO[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: QCAR.END,
  CHAPTERS: [[0, 'La copistería'], [QTTL.A, 'Títulos'], [QMAN.A, 'La g'], [QKIO.A, 'Dos Ecos'], [QPAN.A, 'El pánico'], [QALM.A, 'Alguien de dentro'], [QIMP.A, 'La huella'], [QHIJ.A, 'Headline y Cover'],
    [QGOT.A, '¿Dónde gotea?'], [QTRA.A, 'La trampa'], [QESP.A, 'Edición especial'], [QPAT.A, '¡Fuera de Almagre!'], [QPAD.A, 'Vuestra parte'], [QEPI.A, 'La gotera tapada'], [QCAR.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Cinzel"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = filmEventsGO(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitGO(), beds: (t, n) => filmBedsGO(t, n), fade: t => 1 - sm((t - (QCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; drawSeqGO(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); },
};
bootFilm();
