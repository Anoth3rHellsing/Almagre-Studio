/* =====================================================================
   EL SHORT DE «DE MOLDE» · la música, la carga y el reproductor (vertical 9:16, compuesto para el móvil: no se reencuadra)
   ===================================================================== */
function filmEventsSH() { const E = [], at = (t, f) => E.push([t, f]);
  /* el gancho: el golpe del titular y la página que se da la vuelta */ at(.1, a => prensaGolpeMO(a, 1)); at(1.0, a => whoosh(a, .6, .7, 600, 2400)); at(1.7, a => campanaTP(79, a, .5));
  temaCiceroMO(E, SH2.A, SH3.hecho, { v: .5, caja2: true, cuerdas: .3 }); motivoTP(E, 'fermin', SH2.yo, .6);
  for (let k = 0; k < 6; k++) at(SH3.hecho + .1 + k * .3, a => clicTipoMO(a, 1.4)); at(SH3.imprime, a => prensaGolpeMO(a, 1.1)); at(SH3.sale, a => paperFlip(a, 1.2)); at(SH3.nimref, a => { boing(a, .6); for (const [d, n] of [[0, 67], [.3, 66], [.6, 65], [.9, 62]]) lead(n, a + d, .3, .14, 'square'); });
  temaCiceroMO(E, SH4.A, SH4.soyyo, { v: .45, acordeon: false, piano: true, clics: false }); for (let k = 0; k < 6; k++) at(SH4.compone + k * .35, a => clicTipoMO(a, 1.4)); at(SH4.imprime, a => prensaGolpeMO(a, 1.1)); at(SH4.imprime + .8, a => paperFlip(a, 1.2));
  at(SH4.soyyo, a => { vitoresTP(a, 1.4, .6); for (const n of [60, 64, 67, 72]) lead(n, a, 1.2, .12, 'sawtooth'); });
  temaCiceroMO(E, SH5.A, SH5.END - .6, { v: .6, caja: true, cuerdas: .6 }); for (let k = 0; k < 8; k++) at(SH5.compone + k * .38, a => clicTipoMO(a, 1.4)); at(SH5.imprime, a => prensaGolpeMO(a, 1.2)); at(SH5.cartel, a => campanaTP(84, a, .5));
  return E; }
function filmAudioInitSH() { AU.vol = 2.95; auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); }
function filmBedsSH(t, n) { bedSet('hiss', .0004, n); bedSet('room', t > SH2.A && t < SH5.cartel ? .006 : 0, n); }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: SH5.END, vertical: true,
  CHAPTERS: [[0, '¿Sabías que…?'], [SH2.A, 'La imprenta'], [SH3.A, 'Nimref'], [SH4.A, 'La regla'], [SH5.A, 'De molde']],
  fonts: ['700 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', 'italic 20px "Playfair Display"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = filmEventsSH(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => filmAudioInitSH(), beds: (t, n) => filmBedsSH(t, n), fade: t => 1 - sm((t - (SH5.END - 1.6)) / 1.6),
  draw(t) { POS = {}; T_TP = t; sceneSH(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();
