/* =====================================================================
   PANORAMA PARA MORDISQUEAR · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_MQ = [['MQPRO', 'scenePrologoMQ', 'Demasiado pelo'], ['MQTTL', 'sceneTitulosMQ', 'Títulos'], ['MQDIEZ', 'sceneDiezMQ', 'Las diez'], ['MQONCE', 'sceneOnceMQ', 'Las once'],
  ['MQDOS', 'sceneDosMQ', 'Hay un topo'], ['MQCUATRO', 'sceneCuatroMQ', 'La trampa'], ['MQBAR', 'sceneBarMQ', 'Bar Tequila'], ['MQNUEVE', 'sceneNueveMQ', 'Fui yo'], ['MQEPI', 'sceneEpilogoMQ', 'Pincha'], ['MQCAR', 'sceneCartelMQ', 'Fin']];
const Q_MQ = { MQPRO, MQTTL, MQDIEZ, MQONCE, MQDOS, MQCUATRO, MQBAR, MQNUEVE, MQEPI, MQCAR };
function sinEscenaMQ(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_MQ = ESCENAS_MQ.map(([q, fn, nombre]) => [Q_MQ[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaMQ(nombre, Q_MQ[q])]);
function drawSeqMQ(t) { let i = 0; while (i < SEQ_MQ.length - 1 && t >= SEQ_MQ[i + 1][0]) i++; SEQ_MQ[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: MQCAR.END,
  CHAPTERS: ESCENAS_MQ.map(([q, , nombre]) => [Q_MQ[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  /* de las películas anteriores no hacen falta el cielo ni la bandeja del Gran Sifón, la bóveda, la Nochebuena, lo de «Roscón Royale» (la esfera, las fotos, los títulos, la baraja)
     ni, de «El mañana nunca muere», sus títulos, el autobús, la plaza sembrada de aviones y la terraza: sus pasos de carga se saltan. El Club (la planta 100) sí se usa. */
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza|farolillos de Brasa/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsMQ === 'function' ? filmEventsMQ() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitMQ === 'function') filmAudioInitMQ(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsMQ === 'function') filmBedsMQ(t, n); },
  fade: t => 1 - sm((t - (MQCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/probar.js: un dibujo de prueba en lugar de la película */
    drawSeqMQ(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudMQ === 'function') hudMQ(t); },
};
bootFilm();
