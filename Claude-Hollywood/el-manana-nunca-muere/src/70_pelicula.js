/* =====================================================================
   EL MAÑANA NUNCA MUERE · LA PELÍCULA: el montaje, la carga y el reproductor
   Mientras se produce, una escena que aún no existe se dibuja como una tarjeta negra con su nombre (así cada módulo se prueba solo).
   ===================================================================== */
const ESCENAS_MN = [['MNPRO', 'scenePrologoMN', 'Lo de ayer'], ['MNTTL', 'sceneTitulosMN', 'Títulos'], ['MNHOT', 'sceneHotelMN', 'El siete'], ['MNBUS', 'sceneBusMN', 'Línea 7'],
  ['MNREL', 'sceneRelojMN', 'El reloj de fichar'], ['MNOFI', 'sceneOficinaMN', 'Quien firma, manda'], ['MNVEN', 'sceneVentanaMN', 'La ventana'], ['MNAVI', 'sceneAvionesMN', 'Tres mil'],
  ['MNALM', 'sceneAlmagreMN', 'A contestar'], ['MNDES', 'sceneDesayunoMN', 'Alba'], ['MNLUN', 'sceneLunesMN', 'Lunes'], ['MNTEJ', 'sceneTejadoMN', 'El tejado'], ['MNCAR', 'sceneCartelMN', 'Fin']];
const Q_MN = { MNPRO, MNTTL, MNHOT, MNBUS, MNREL, MNOFI, MNVEN, MNAVI, MNALM, MNDES, MNLUN, MNTEJ, MNCAR };
function sinEscenaMN(nombre, S) { return t => { fill('#000'); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgb(120,130,140)'; ctx.font = `${H / 22}px "Space Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(`[${nombre} · ${S.A.toFixed(1)}–${S.END.toFixed(1)} s · sin escena todavía]`, W / 2, H / 2); ctx.restore(); T0(); }; }
const SEQ_MN = ESCENAS_MN.map(([q, fn, nombre]) => [Q_MN[q].A, typeof globalThis[fn] === 'function' ? globalThis[fn] : sinEscenaMN(nombre, Q_MN[q])]);
function drawSeqMN(t) { let i = 0; while (i < SEQ_MN.length - 1 && t >= SEQ_MN[i + 1][0]) i++; SEQ_MN[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: MNCAR.END,
  CHAPTERS: ESCENAS_MN.map(([q, , nombre]) => [Q_MN[q].A, nombre]),
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Josefin Sans"', '700 20px "Cinzel"'],
  /* de las películas anteriores no hacen falta el cielo ni la bandeja del Gran Sifón, el Club, la bóveda, la Nochebuena, ni la esfera, las fotos, los títulos y la baraja de «Roscón Royale»: sus pasos de carga se saltan */
  load: LOAD_MO.filter(([n]) => !/Gran Sifón|bandeja|Abriendo el Club|bóveda|Nochebuena|foto de 1962|reloj de la torre|tres metros de roscón|Barajando/.test(n)).concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsMN === 'function' ? filmEventsMN() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitMN === 'function') filmAudioInitMN(); else AU.vol = 2.9; }, beds: (t, n) => { if (typeof filmBedsMN === 'function') filmBedsMN(t, n); },
  fade: t => 1 - sm((t - (MNCAR.END - 2.4)) / 2.4),
  draw(t) { POS = {}; T_TP = t; if (window.__prueba) { window.__prueba(t); return; }   /* pruebas/probar.js: un dibujo de prueba en lugar de la película */
    drawSeqMN(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t); if (typeof hudMN === 'function') hudMN(t); },
};
bootFilm();
