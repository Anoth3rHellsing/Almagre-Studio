/* =====================================================================
   OPERACIÓN TÓNER · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_TN = [['TNPRO', 'scenePrologoTN', 'Lo mismo'], ['TNTTL', 'sceneTitulosTN', 'Títulos'], ['TNALM', 'sceneAlmaTN', 'A.L.M.A.'], ['TNVEN', 'sceneVentanaTN', 'La ventana'],
  ['TNCOP', 'sceneConservaTN', 'Conservación'], ['TNDUE', 'sceneDueloTN', 'Dos patos'], ['TNARC', 'sceneArchivoTN', 'Al archivo'], ['TNEXP', 'sceneUmbralTN', 'El umbral'],
  ['TNLLU', 'sceneLluviaTN', 'Yo me mojo'], ['TNFIN', 'sceneFinalTN', 'Volveré'], ['TNCAR', 'sceneCartelTN', 'Fin']];
const Q_TN = { TNPRO, TNTTL, TNALM, TNVEN, TNCOP, TNDUE, TNARC, TNEXP, TNLLU, TNFIN, TNCAR };
function sinEscenaTN(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_TN = ESCENAS_TN.map(([q, fn, nombre]) => [Q_TN[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaTN(nombre, Q_TN[q])]);
function drawSeqTN(t) { let i = 0; while (i < SEQ_TN.length - 1 && t >= SEQ_TN[i + 1][0]) i++; SEQ_TN[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: TNCAR.END,
  CHAPTERS: ESCENAS_TN.map(([q, , nombre]) => [Q_TN[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  /* de las películas anteriores no hacen falta el cielo ni la bandeja del Gran Sifón, la bóveda, la Nochebuena, lo de «Roscón Royale» (la esfera, las fotos, los títulos, la baraja)
     ni, de «El mañana nunca muere», sus títulos, el autobús, la plaza sembrada de aviones y la terraza: sus pasos de carga se saltan. El Club (la planta 100) sí se usa. */
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsTN === 'function' ? filmEventsTN() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitTN === 'function') filmAudioInitTN(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsTN === 'function') filmBedsTN(t, n); },
  fade: t => 1 - sm((t - (TNCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/probar.js: un dibujo de prueba en lugar de la película */
    drawSeqTN(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudTN === 'function') hudTN(t); },
};
bootFilm();
