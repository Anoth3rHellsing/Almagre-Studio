/* =====================================================================
   LAS BURBUJAS SON ETERNAS · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_CB = [['CBCLB', 'sceneClubCB', 'La bóveda'], ['CBTTL', 'sceneTitulosCB', 'Títulos'], ['CBFIE', 'sceneFiestaCB', 'Aguas de Almagre'], ['CBGAS', 'sceneGasCB', 'Con gas'],
  ['CBTAR', 'sceneTardeCB', 'La tarde con gas'], ['CBEXP', 'sceneExpedienteCB', 'El expediente'], ['CBPRE', 'scenePreparativosCB', 'Los preparativos'], ['CBNOC', 'sceneNocheCB', 'La noche de las burbujas'],
  ['CBSUB', 'sceneSubidaCB', 'La subida'], ['CBBAN', 'sceneBandejaCB', 'La bandeja'], ['CBVAS', 'sceneVasoCB', 'Un vaso'], ['CBBAJ', 'sceneBajadaCB', 'La bajada'], ['CBSIL', 'sceneSillaCB', 'La cuarta silla'],
  ['CBEPI', 'sceneEpilogoCB', 'Epílogo'], ['CBJUN', 'sceneJuntaCB', 'La Junta'], ['CBCAR', 'sceneCartelCB', 'Fin']];
const Q_CB = { CBCLB, CBTTL, CBFIE, CBGAS, CBTAR, CBEXP, CBPRE, CBNOC, CBSUB, CBBAN, CBVAS, CBBAJ, CBSIL, CBEPI, CBJUN, CBCAR };
function sinEscenaCB(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_CB = ESCENAS_CB.map(([q, fn, nombre]) => [Q_CB[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaCB(nombre, Q_CB[q])]);
function drawSeqCB(t) { let i = 0; while (i < SEQ_CB.length - 1 && t >= SEQ_CB[i + 1][0]) i++; SEQ_CB[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: CBCAR.END,
  CHAPTERS: ESCENAS_CB.map(([q, , nombre]) => [Q_CB[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsCB === 'function' ? filmEventsCB() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitCB === 'function') filmAudioInitCB(); else AU.vol = 2.9; }, beds: (t, n) => { if (typeof filmBedsCB === 'function') filmBedsCB(t, n); },
  fade: t => 1 - sm((t - (CBCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; drawSeqCB(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudCB === 'function') hudCB(t); },
};
bootFilm();
