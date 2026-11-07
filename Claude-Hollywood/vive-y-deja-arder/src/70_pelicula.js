/* =====================================================================
   VIVE Y DEJA ARDER · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_OC = [['OCPRO', 'scenePrologoOC', 'Dos grados más'], ['OCTTL', 'sceneTitulosOC', 'Títulos'], ['OCSOB', 'sceneSobreOC', 'El sobre N.º 8'], ['OCBAN', 'sceneBandoOC', 'El bando'],
  ['OCBOV', 'sceneBovedaOC', 'La bóveda'], ['OCFRI', 'sceneFrioOC', 'El frío'], ['OCTEO', 'sceneTapaOC', 'La tapa'], ['OCRIB', 'sceneRiberaOC', 'La Ribera'], ['OCPLA', 'scenePlanOC', 'El plan'],
  ['OCVIS', 'sceneVisperaOC', 'La víspera'], ['OCNOC', 'sceneNochebuenaOC', 'Nochebuena'], ['OCFU1', 'sceneFase1OC', 'Lo que quema'], ['OCFU2', 'sceneFase2OC', 'El calor'], ['OCFU3', 'sceneFase3OC', 'El aire'],
  ['OCDIE', 'sceneDiezOC', 'Diez segundos'], ['OCVEL', 'sceneVelasOC', 'La Noche de las Velas'], ['OCNAV', 'scenePilotoOC', 'Piloto'], ['OCJUN', 'sceneJuntaOC', 'Nos queda el Club'], ['OCCAR', 'sceneCartelOC', 'Fin']];
const Q_OC = { OCPRO, OCTTL, OCSOB, OCBAN, OCBOV, OCFRI, OCTEO, OCRIB, OCPLA, OCVIS, OCNOC, OCFU1, OCFU2, OCFU3, OCDIE, OCVEL, OCNAV, OCJUN, OCCAR };
function sinEscenaOC(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(150,120,100)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_OC = ESCENAS_OC.map(([q, fn, nombre]) => [Q_OC[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaOC(nombre, Q_OC[q])]);
function drawSeqOC(t) { let i = 0; while (i < SEQ_OC.length - 1 && t >= SEQ_OC[i + 1][0]) i++; SEQ_OC[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: OCCAR.END,
  CHAPTERS: ESCENAS_OC.map(([q, , nombre]) => [Q_OC[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsOC === 'function' ? filmEventsOC() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => (typeof filmAudioInitOC === 'function' ? filmAudioInitOC() : filmAudioInitGE()), beds: (t, n) => (typeof filmBedsOC === 'function' ? filmBedsOC(t, n) : 0),
  fade: t => 1 - sm((t - (OCCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; drawSeqOC(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudOC === 'function') hudOC(t); },
};
bootFilm();
