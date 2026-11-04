/* =====================================================================
   EL SHORT DE «GOTEA OTRO DÍA» · la música, la carga y el reproductor (vertical 9:16, compuesto para el móvil)
   ===================================================================== */
function plocSG(at, v = 1) { tone(1180, at, .09, .05 * v, 'sine', 620); tone(2360, at + .01, .05, .015 * v, 'sine'); }
function filmEventsSG() { const E = [], at = (t, f) => E.push([t, f]);
  at(.1, a => { plocSG(a, 2); boom(a + .05, .3); }); at(.3, a => { for (const n of [53, 56, 59]) lead(n, a, 2.4, .1, 'sawtooth'); });
  temaCiceroMO(E, SG2.A, SG3.lupa, { v: .5, caja2: true, cuerdas: .3 }); at(SG3.lupa + .2, a => { for (let k = 0; k < 4; k++) mbox(84 + k * 2, a + k * .12, .5); }); at(SG3.rota, a => { campanaTP(79, a, .6); for (const n of [60, 64, 67]) lead(n, a, 1.2, .12, 'sawtooth'); });
  temaCiceroMO(E, SG4.A, SG5.A, { v: .45, acordeon: false, piano: true, clics: true }); at(SG4.todas, a => { for (let k = 0; k < 6; k++) mbox(72 + [0, 4, 7, 12, 7, 4][k], a + k * .1, .5); });
  at(SG5.cartel, a => plocSG(a, 2)); theme(E, SG5.cartel + .2, SG5.END - .3, { drums: true, chords: true, v: .6 }); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: SG5.END, vertical: true,
  CHAPTERS: [[0, '¿Cuál es el falso?'], [SG2.A, 'La imprenta'], [SG3.A, 'La lupa'], [SG4.A, 'La regla'], [SG5.A, 'Gotea otro día']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B.concat(...LABELS.map(labelBleeps)); }]]),
  door: () => 0,
  events: () => { const E = filmEventsSG(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { AU.vol = 2.95; auBed('room', AU.brown, 'lowpass', 180, .5); }, beds: (t, n) => bedSet('room', t > SG2.A && t < SG5.A ? .006 : 0, n), fade: t => 1 - sm((t - (SG5.END - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; sceneSG(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();
