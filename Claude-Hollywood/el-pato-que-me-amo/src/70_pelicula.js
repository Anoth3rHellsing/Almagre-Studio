/* =====================================================================
   EL PATO QUE ME AMÓ · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
const SEQ_PQ = [[QPRO.A, scenePrologoPQ], [QTTL.A, sceneTitulosPQ], [QPLA.A, scenePlazaPQ], [QBRU.A, sceneTerrazaPQ], [QCAB.A, sceneCabinaPQ], [QALM.A, sceneAlmaPQ], [QRAD.A, sceneRadioPQ], [QROS.A, sceneRosaPQ],
  [QCEN.A, sceneCenaPQ], [QNOC.A, sceneNochePQ], [QPAR.A, sceneParaleloPQ], [QPUE.A, scenePuentePQ], [QCLV.A, sceneClavijaPQ], [QEPI.A, sceneEpilogoPQ], [QCIT.A, sceneCitaPQ], [QJUN.A, sceneJuntaPQ], [QCAR.A, sceneCartelPQ]];
function drawSeqPQ(t) { let i = 0; while (i < SEQ_PQ.length - 1 && t >= SEQ_PQ[i + 1][0]) i++; SEQ_PQ[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: QCAR.END,
  CHAPTERS: [[0, 'La Junta'], [QTTL.A, 'Títulos'], [QPLA.A, 'Teléfonos de Almagre'], [QBRU.A, 'La terraza'], [QCAB.A, 'Líneas cruzadas'], [QALM.A, 'Un caso'], [QRAD.A, 'En antena'], [QROS.A, 'Ve'],
    [QCEN.A, 'Mesa para dos'], [QNOC.A, 'Doña Clavija'], [QPAR.A, 'Bajo la lluvia'], [QPUE.A, 'La cabina'], [QCLV.A, 'Enchufada en Almagre'], [QEPI.A, 'La cocina'], [QCIT.A, 'La cita'], [QJUN.A, 'La Junta'], [QCAR.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = filmEventsPQ(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitPQ(), beds: (t, n) => filmBedsPQ(t, n), fade: t => 1 - sm((t - (QCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; drawSeqPQ(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); },
};
bootFilm();
