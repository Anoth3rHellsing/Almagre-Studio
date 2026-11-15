/* =====================================================================
   DE MOLDE · LA PELÍCULA: el montaje, la carga y el reproductor
   ===================================================================== */
function sceneHuecoMO(nombre) { return t => { fill('#111'); const k = insK(); titleText(nombre, W / 2, H / 2, 40 * k, '#888'); }; }
const escMO = (n, d) => typeof globalThis[n] === 'function' ? globalThis[n] : sceneHuecoMO(d);
const SEQ_MO = [[QPRO.A, 'scenePrologoMO', 'Villapliego'], [QTTL.A, 'sceneTitulosMO', 'Títulos'], [QKIO.A, 'sceneQuioscoMO', 'El quiosco'], [QPZA.A, 'scenePlazaMO', 'La plaza'],
  [QBUS.A, 'sceneBusMO', 'Los primeros turistas'], [QPLY.A, 'scenePlayaMO', 'La playa'], [QPAS.A, 'scenePaseoMO', 'El paseo'], [QPRE.A, 'scenePreguntaMO', 'La pregunta'],
  [QOBR.A, 'sceneObraMO', 'Desde cero'], [QPRS.A, 'scenePresaMO', 'La presa'], [QAPA.A, 'sceneApagonMO', 'El apagón'], [QIMP.A, 'sceneImprentaMO', 'La imprenta a oscuras'],
  [QREP.A, 'sceneRepartoMO', 'El reparto'], [QAMA.A, 'sceneAmanecerMO', 'El amanecer'], [QCIE.A, 'sceneCierreMO', 'El primer ejemplar'], [QRAD.A, 'sceneRadioMO', 'La radio'], [QCOL.A, 'sceneColaMO', 'La cola'], [QAGR.A, 'sceneAgridulceMO', 'De noche'],
  [QPUE.A, 'scenePuertaMO', 'La puerta'], [QHOT.A, 'sceneHotelMO', 'El Hotel Medialuna'],
  [QJUN.A, 'sceneJuntaMO', 'La Junta'], [QCAR.A, 'sceneCartelMO', 'Cartel']].map(([a, n, d]) => [a, escMO(n, d)]);
function drawSeqMO(t) { let i = 0; while (i < SEQ_MO.length - 1 && t >= SEQ_MO[i + 1][0]) i++; SEQ_MO[i][1](t); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: QCAR.END,
  CHAPTERS: [[0, 'Villapliego'], [QTTL.A, 'Títulos'], [QKIO.A, 'Sin Eco'], [QPZA.A, 'La libreta del alcalde'], [QBUS.A, 'Los primeros turistas'], [QPLY.A, 'La playa'], [QPAS.A, 'El paseo'],
    [QPRE.A, 'La pregunta'], [QOBR.A, 'Desde cero'], [QPRS.A, 'La presa'], [QAPA.A, 'El apagón'], [QIMP.A, 'Letra a letra'], [QAMA.A, 'La luz de Almagre'], [QCIE.A, 'Seis'], [QRAD.A, 'Radio Medialuna'], [QCOL.A, 'La cola'], [QAGR.A, 'De noche'], [QPUE.A, 'Nadie se queda en la calle'], [QCAR.A, 'Fin']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Caveat"', '700 20px "Cinzel"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = typeof filmEventsMO === 'function' ? filmEventsMO() : []; for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { if (typeof filmAudioInitMO === 'function') filmAudioInitMO(); }, beds: (t, n) => { if (typeof filmBedsMO === 'function') filmBedsMO(t, n); }, fade: t => 1 - sm((t - (QCAR.END - 2.4)) / 2.4),
  draw(t) {
    POS = {}; T_TP = t;
    drawSeqMO(t);
    if (typeof sobreMO === 'function') sobreMO(t);
    dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); for (const L of LABELS) labelDraw(L, t);
  },
};
bootFilm();
