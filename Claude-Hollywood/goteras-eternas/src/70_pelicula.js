/* =====================================================================
   LAS GOTERAS SON ETERNAS · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
const SEQ_GE = [[QPRO.A, 'scenePrologoGE'], [QTTL.A, 'sceneTitulosGE'], [QCAL.A, 'sceneCalmaGE'], [QSAL.A, 'sceneSaltoGE'], [QCAD.A, 'sceneCadenaGE'], [QEST.A, 'sceneEstanqueGE'], [QCUA.A, 'sceneCuartelGE'],
  [QMON.A, 'sceneMontajeGE'], [QPLN.A, 'scenePlanGE'], [QSIM.A, 'sceneSimulacroGE'], [QP60.A, 'scenePlanta60GE'], [QPUE.A, 'scenePuertaGE'], [QBUN.A, 'sceneBunkerGE'], [QJUN.A, 'sceneJuntaGE'],
  [QVIE.A, 'sceneViernesGE'], [QVIG.A, 'sceneVigilanciaGE'], [QCAR.A, 'sceneCartelGE']].map(([t0, n]) => [t0, typeof globalThis[n] === 'function' ? globalThis[n] : (t => { fill('#111'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.font = `${H / 20}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.fillText(n, W / 2, H / 2); ctx.restore(); T0(); })]);
function drawSeqGE(t) { let i = 0; while (i < SEQ_GE.length - 1 && t >= SEQ_GE[i + 1][0]) i++; SEQ_GE[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: QCAR.END,
  CHAPTERS: [[0, 'La Junta'], [QTTL.A, 'Títulos'], [QCAL.A, 'A.L.M.A. en llamas'], [QSAL.A, 'El salto'], [QCAD.A, 'Lo normal'], [QEST.A, 'Ups'], [QCUA.A, 'El sobre N.º 8'], [QMON.A, 'Este número no existe'],
    [QPLN.A, 'Sin civiles'], [QSIM.A, 'Protocolo 7'], [QP60.A, 'Planta 60'], [QPUE.A, 'La puerta'], [QBUN.A, 'Habitación por habitación'], [QJUN.A, 'La Junta, con luz'], [QVIE.A, 'Mejor'], [QVIG.A, 'De guardia'], [QCAR.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsGE === 'function' ? filmEventsGE() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => (typeof filmAudioInitGE === 'function' ? filmAudioInitGE() : filmAudioInitPQ()), beds: (t, n) => (typeof filmBedsGE === 'function' ? filmBedsGE(t, n) : 0), fade: t => 1 - sm((t - (QCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; drawSeqGE(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); },
};
bootFilm();
