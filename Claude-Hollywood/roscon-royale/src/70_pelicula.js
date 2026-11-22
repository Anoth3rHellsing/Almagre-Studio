/* =====================================================================
   ROSCÓN ROYALE · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_RR = [['RRCAJ', 'sceneCajonRR', 'El cajón'], ['RRTTL', 'sceneTitulosRR', 'Títulos'], ['RRVIS', 'sceneVisperaRR', 'La víspera'], ['RRBAN', 'sceneBandoRR', 'El bando'],
  ['RRROY', 'sceneRoyaleRR', 'Roscón Royale'], ['RRBIS', 'sceneBisRR', '6 de enero (bis)'], ['RRALM', 'sceneAlmaRR', 'Es legal'], ['RRPAZ', 'scenePazRR', 'Doña Paz'],
  ['RRTOR', 'sceneTorreRR', 'La torre'], ['RRCOR', 'sceneCoronaRR', 'La corona'], ['RRART', 'sceneArtabanRR', 'Artabán'], ['RREPI', 'sceneEpilogoRR', 'Siete de enero'],
  ['RRJUN', 'sceneJuntaRR', 'La Junta'], ['RRCAR', 'sceneCartelRR', 'Fin']];
const Q_RR = { RRCAJ, RRTTL, RRVIS, RRBAN, RRROY, RRBIS, RRALM, RRPAZ, RRTOR, RRCOR, RRART, RREPI, RRJUN, RRCAR };
function sinEscenaRR(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_RR = ESCENAS_RR.map(([q, fn, nombre]) => [Q_RR[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaRR(nombre, Q_RR[q])]);
function drawSeqRR(t) { let i = 0; while (i < SEQ_RR.length - 1 && t >= SEQ_RR[i + 1][0]) i++; SEQ_RR[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: RRCAR.END,
  CHAPTERS: ESCENAS_RR.map(([q, , nombre]) => [Q_RR[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  /* de «Las burbujas son eternas» no hacen falta el cielo ni la bandeja del Gran Sifón: sus pasos de carga se saltan */
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsRR === 'function' ? filmEventsRR() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitRR === 'function') filmAudioInitRR(); else AU.vol = 2.9; }, beds: (t, n) => { if (typeof filmBedsRR === 'function') filmBedsRR(t, n); },
  fade: t => 1 - sm((t - (RRCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/probar.js: un dibujo de prueba en lugar de la película */
    drawSeqRR(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudRR === 'function') hudRR(t); },
};
bootFilm();
