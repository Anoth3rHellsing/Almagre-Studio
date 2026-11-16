/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_NC = [['NCPRO', 'scenePrologoNC', 'Sin servicio'], ['NCTTL', 'sceneTitulosNC', 'Títulos'], ['NCPLZ', 'sceneBuzonNC', 'El buzón'], ['NCALM', 'sceneMaquinaNC', 'Dos cintas'],
  ['NCEST', 'sceneRegistroNC', 'El registro'], ['NCQUE', 'sceneQuererNC', 'Querer'], ['NCCAR', 'sceneCartaNC', 'La carta'], ['NCCEN', 'sceneCenaNC', 'La cena'],
  ['NCRAD', 'sceneRadioNC', 'Esta va para Rosa'], ['NCPAR', 'sceneParadaNC', 'Contigo'], ['NCEPI', 'sceneEpilogoNC', 'No consta'], ['NCFIN', 'sceneCartelNC', 'Fin']];
const Q_NC = { NCPRO, NCTTL, NCPLZ, NCALM, NCEST, NCQUE, NCCAR, NCCEN, NCRAD, NCPAR, NCEPI, NCFIN };
function sinEscenaNC(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_NC = ESCENAS_NC.map(([q, fn, nombre]) => [Q_NC[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaNC(nombre, Q_NC[q])]);
function drawSeqNC(t) { let i = 0; while (i < SEQ_NC.length - 1 && t >= SEQ_NC[i + 1][0]) i++; SEQ_NC[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: NCFIN.END,
  CHAPTERS: ESCENAS_NC.map(([q, , nombre]) => [Q_NC[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  /* de las películas anteriores no hacen falta el cielo ni la bandeja del Gran Sifón, la bóveda, la Nochebuena, lo de «Roscón Royale» (la esfera, las fotos, los títulos, la baraja)
     ni, de «El mañana nunca muere», sus títulos, el autobús, la plaza sembrada de aviones y la terraza: sus pasos de carga se saltan. El Club (la planta 100) sí se usa. */
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando|tarjeta de mañana|Arrancando el siete|Sembrando la plaza|mesas de la terraza/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsNC === 'function' ? filmEventsNC() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitNC === 'function') filmAudioInitNC(); else AU.vol = 3.8; }, beds: (t, n) => { if (typeof filmBedsNC === 'function') filmBedsNC(t, n); },
  fade: t => 1 - sm((t - (NCFIN.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/probar.js: un dibujo de prueba en lugar de la película */
    drawSeqNC(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudNC === 'function') hudNC(t); },
};
bootFilm();
