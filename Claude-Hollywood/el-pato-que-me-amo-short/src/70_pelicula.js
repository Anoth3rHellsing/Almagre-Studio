/* =====================================================================
   EL SHORT DE «EL PATO QUE ME AMÓ» · la música, la carga y el reproductor (vertical 9:16, compuesto para el móvil)
   ===================================================================== */
function timbreSG(at, v = 1, rafagas = 2) { for (let r = 0; r < rafagas; r++) { const a0 = at + r * 2.0; for (let k = 0; k < 20; k++) { const f = k % 2 ? 1980 : 2420; tone(f, a0 + k * .05, .07, .028 * v, 'sine', f * .97); } noiseHit(a0, .9, { type: 'bandpass', f: 2200, q: 1.5, vol: .012 * v, atk: .02 }); } }
function filmEventsSG() { const E = [], at = (t, f) => E.push([t, f]);
  at(SG1.A + .6, a => timbreSG(a, 1.1, 2)); at(SG1.A + 2.2, a => { tone(350, a, 1.2, .012, 'sine'); tone(440, a, 1.2, .012, 'sine'); });
  motivoTP(E, 'lina', SG2.A, .45); at(SG2.ring, a => timbreSG(a, 1, 1)); at(SG2.diga - .2, a => { noiseHit(a, .04, { type: 'bandpass', f: 2600, q: 3, vol: .05 }); });
  at(SG2.cuelga + .1, a => { thump(a, .4, 260); for (let k = 0; k < 3; k++) tone(480, a + .5 + k * .5, .25, .03, 'square'); }); at(SG2.yo, a => { for (let k = 0; k < 6; k++) mbox([76, 79, 83, 86, 83, 79][k], a + k * .14, .6); pad([64, 67, 71], a, 3, .3); });
  at(SG3.A, a => { tone(350, a, 2.4, .012, 'sine'); tone(440, a, 2.4, .012, 'sine'); }); for (let bar = 0; bar < 4; bar++) at(SG3.A + bar * 2.5, a => { for (const n of [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]][bar % 4]) lead(n, a, .9, .07, 'triangle'); tri([33, 29, 31, 28][bar % 4] - 12, a, 1.4, .6); });
  at(SG3.cruza, a => { noiseHit(a, .06, { type: 'bandpass', f: 1800, q: 2, vol: .06 }); noiseHit(a + .3, .06, { type: 'bandpass', f: 1800, q: 2, vol: .06 }); });
  at(SG4.cartel, a => timbreSG(a, 1, 1)); theme(E, SG4.cartel + .2, SG4.END - .3, { drums: true, chords: true, v: .6 }); return E; }
DLG.sort((a, b) => a.t - b.t);
const FILM = {
  DUR: SG4.END, vertical: true,
  CHAPTERS: [[0, '¿Con quién le pongo?'], [SG2.A, 'La cabina'], [SG3.A, 'La centralita'], [SG4.A, 'El pato que me amó']],
  fonts: ['700 20px "Playfair Display"', 'italic 20px "Playfair Display"', '20px "Bebas Neue"', '20px "Space Mono"', '700 20px "Space Mono"', '600 20px "Caveat"', '700 20px "Josefin Sans"'],
  load: LOAD_MO.concat([['Afinando los bleeps…', () => { const B = dlgPrep(DLG); for (let i = 0; i < DLG.length - 1; i++) DLG[i].end = Math.min(DLG[i].end, DLG[i + 1].t - .25); FILM.bleeps = B; }]]),
  door: () => 0,
  events: () => { const E = filmEventsSG(); for (const b of FILM.bleeps) if (!b.mute) E.push([b.t, a => bleep(a, b)]); return E; },
  audioInit: () => { AU.vol = 2.95; auBed('gente', AU.brown, 'bandpass', 700, .9); }, beds: (t, n) => bedSet('gente', t > SG2.A && t < SG4.A ? .006 : 0, n), fade: t => 1 - sm((t - (SG4.END - 1.4)) / 1.4),
  draw(t) { POS = {}; T_TP = t; sceneSG(t); dlgDraw(DLG, t, { anchor: d => POS[d.who] ?? 0 }); },
};
bootFilm();
