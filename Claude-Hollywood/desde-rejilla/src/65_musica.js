/* =====================================================================
   DESDE REJILLA CON AMOR · LA PARTITURA Y EL FOLEY
   (el tema de espías, el acorde y el surf de «Licencia para graznar»; aplausos y camas de «El Juramento Roto»;
   el autobús, los frenos y el zumbido de «Fermín, sin sustos»)
   · el vals de Madame Dúplex: re menor, 3/4 a 120, clavecín (pulso fino) y el «chuc-chuc» de la copiadora a tempo;
   · el tema de Lina: la mayor, 4/4 a 96, caja de música.
   ===================================================================== */
const DUPLEX_T = { bpm: 120, beats: 3, ch: [[38, [62, 65, 69]], [43, [62, 67, 70]], [45, [61, 64, 69]], [38, [62, 65, 69]]],
  mel: [[0, 74, 1], [1, 77, 1], [2, 76, 1], [3, 74, 1], [4, 70, 2], [6, 69, 1], [7, 73, 1], [8, 76, 1], [9, 74, 3]] };
const LINA_T = { bpm: 96, beats: 4, ch: [[45, [61, 64, 69]], [42, [61, 66, 69]], [50, [62, 66, 69]], [52, [64, 68, 71]]],
  mel: [[0, 73, 1], [1, 76, .5], [1.5, 78, .5], [2, 76, 1], [3, 73, 1], [4, 71, 1], [5, 73, 1], [6, 69, 2], [8, 74, 1], [9, 73, .5], [9.5, 71, .5], [10, 69, 1], [11, 66, 1], [12, 68, 1], [13, 71, 1], [14, 69, 2]] };
/* el vals con clavecín y la copiadora: chuc en cada primer tiempo */
function valsDuplex(E, a, b, v = 1) { motivo(E, a, b, DUPLEX_T, { v: .4 * v, box: false, brass: .5, bass: true, chords: true }); const q = 60 / DUPLEX_T.bpm; for (let t = a; t < b - .05; t += q * 3) E.push([t, at => chucJ(at, .6 * v)]); }
/* ---------- foley de la copiadora y del papel ---------- */
function chucJ(at, v = 1) { noiseHit(at, .07, { type: 'lowpass', f: 900, vol: .07 * v }); thump(at, .12 * v, 140); noiseHit(at + .16, .05, { type: 'bandpass', f: 2400, q: 2, vol: .03 * v }); }
function barridoJ(at, dur = 1.2, v = 1) { tone(420, at, dur, .02 * v, 'triangle', 980); noiseHit(at, dur, { type: 'bandpass', f: 1600, f2: 3200, q: 3, vol: .02 * v, atk: dur * .3 }); }
function atascoJ(at, v = 1) { for (let k = 0; k < 4; k++) tone(1760, at + k * .22, .12, .04 * v, 'square'); noiseHit(at, 1.4, { type: 'lowpass', f: 300, vol: .1 * v, brown: true, atk: .1 }); tone(90, at, 1.2, .05 * v, 'sawtooth', 50); }
function pfftJ(at, v = 1) { noiseHit(at, 1.4, { type: 'highpass', f: 900, f2: 3000, vol: .16 * v, atk: .02 }); thump(at, .5 * v, 70); papelJ(at + .1, 2.2, v); }
function papelJ(at, dur, v = 1) { for (let t = 0; t < dur; t += .045) noiseHit(at + t + hsh(t, at) * .03, .05, { type: 'highpass', f: 3000 + hsh(t, 2) * 3000, vol: .025 * v * (1 - t / dur * .6) }); }
function avionJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1800, f2: 900, q: 1.4, vol: .03 * v, atk: dur * .4 }); }
function golpeJ(at, v = 1) { thump(at, .5 * v, 110); noiseHit(at, .08, { type: 'bandpass', f: 1200, vol: .1 * v }); }
function cintaJ(at, dur, v = 1) { for (let t = 0; t < dur; t += .06) noiseHit(at + t, .05, { type: 'bandpass', f: 2600 + hsh(t, 7) * 800, q: 4, vol: .05 * v }); }
function campanaAsc(at, v = 1) { tone(1318, at, 1.4, .035 * v, 'sine'); tone(1046, at + .3, 1.4, .03 * v, 'sine'); }
function filmEventsDR() {
  const E = [];
  /* ---- la Junta ---- */
  villain(E, .4, SJ.IN[0], .55); E.push([SJ.IN[0], at => { for (let k = 0; k < 10; k++) tone(900 + (k % 2) * 80, at + k * .27, .05, .01, 'square'); }]);
  valsDuplex(E, SJ.IN[0] + .4, SJ.FLASH - .4, 1); E.push([SJ.TURN[0], at => spyChord(at, .5, 1.6)]); E.push([SJ.FLASH - .4, at => barridoJ(at, .8, 1.2)]); E.push([SJ.FLASH, at => { thump(at, .5, 60); noiseHit(at, .4, { type: 'highpass', f: 3000, vol: .08 }); }]);
  villain(E, 33.0, SJ.END - .6, .6); E.push([35.0, at => { for (let k = 0; k < 3; k++) tone(520 - k * 40, at + k * .3, .2, .04, 'triangle'); }]);
  /* ---- los títulos ---- */
  theme(E, TIT_D.A, TIT_D.END, { drums: true, chords: true }); E.push([TIT_D.END - .1, at => spyChord(at, .9, 2.6)]);
  E.push([TIT_D.A + .2, at => avionJ(at, 2.6, 1)]); E.push([TIT_D.A + 3, at => papelJ(at, 2.4, .6)]); E.push([TIT_D.A + 6, at => { chucJ(at, 1); chucJ(at + .4, 1); }]); E.push([TIT_D.A + 9, at => barridoJ(at, 1.4, 1.2)]);
  /* ---- la plaza ---- */
  for (let t = PL.A + .3; t < PL.END; t += 1.8) E.push([t + hsh(t, 5) * .5, at => chirp(at, .45)]);
  E.push([PL.AV[0], at => avionJ(at, PL.AV[1] - PL.AV[0], 1)]); E.push([PL.AV[1], at => { tone(900, at, .08, .03, 'sine'); thump(at, .1, 300); }]); E.push([60.4, at => quack(at, .7, 320)]);
  motivo(E, PL.CARTA[0], PL.CARTA[1], LINA_T, { v: .45, box: true, bass: true, pad: .3 }); E.push([PL.CARTA[0], at => paperFlip(at, .8)]);
  E.push([PL.SHADES, at => spyChord(at, .8, 2.2)]); E.push([PL.DIVE[0] + .3, at => splash(at, 1.2)]); E.push([PL.DIVE[0] + .4, at => bubbles(at, 1.6, 1)]);
  /* ---- el cuartel ---- */
  E.push([QG.A, at => bubbles(at, 2.4, .8)]); theme(E, QG.A + 2.6, QG.FICHA[0], { v: .35, hats: true, melody: false });
  E.push([QG.FICHA[0], at => { tone(1200, at, .1, .03, 'square'); tone(1500, at + .12, .1, .03, 'square'); }]); valsDuplex(E, QG.FICHA[0] + .4, QG.FICHA[1], .6);
  theme(E, QG.LAB[0], QG.SCAN[0], { v: .3, box: true, bass: true });
  E.push([QG.SCAN[0], at => barridoJ(at, 1.2, .8)]); E.push([QG.JAM[0], at => atascoJ(at, .7)]); E.push([QG.JAM[0] + .3, at => papelJ(at, 2, .6)]); E.push([QG.GOMA, at => clingJ(at, .5)]);
  E.push([QG.CAJA[0], at => whoosh(at, .8, .4, 1200, 400)]); E.push([QG.CAJA[1], at => boxThud(at, 1)]); E.push([127.6, at => quack(at, .6, 260)]);
  theme(E, QG.GO[0] - 1, QG.END - .2, { v: .45, drums: true }); E.push([QG.GO[1], at => bubbles(at, 2, .8)]);
  /* ---- el autobús ---- */
  E.push([BV.A, at => motorJ(at, BV.END - BV.A, .5, .4)]); motivo(E, BV.A + .4, BV.END - .3, LINA_T, { v: .3, box: true, bass: false, pad: .4, minor: true, bpm: 80 });
  /* ---- la parada ---- */
  E.push([PD.A, at => motorJ(at, 2.6, .8, 0)]); E.push([PD.BUS[1] - .4, at => frenoJ(at, .9)]); E.push([158.6, at => puertaBusJ(at, .8)]); E.push([PD.GO[0], at => motorJ(at, 3, .7, 1)]);
  motivo(E, 171.6, PD.WALK[0], LINA_T, { v: .38, box: true, bass: true, pad: .3 }); E.push([170.2, at => quack(at, .5, 280)]); theme(E, PD.WALK[0], PD.END - .3, { v: .35, hats: true, bass: true, melody: false });
  for (let t = PD.WALK[0]; t < PD.WALK[1]; t += .32) E.push([t, at => stepTap(at, .15, 1600)]);
  /* ---- el vestíbulo ---- */
  hiloMusical(E, VB.A, VB.END, .6); for (let t = VB.IN[0]; t < VB.IN[1]; t += .34) E.push([t, at => stepTap(at, .2, 1800)]);
  E.push([VB.SCAN[0], at => barridoJ(at, 1.8, 1.2)]); E.push([VB.SCAN[1], at => { for (let k = 0; k < 3; k++) tone(1400, at + k * .18, .1, .03, 'square'); }]); E.push([VB.OPEN[0] - .3, at => campanaAsc(at, 1)]); E.push([VB.CLOSE[0], at => noiseHit(at, .6, { type: 'bandpass', f: 800, vol: .04 })]);
  E.push([VB.SLOT[0], at => { chucJ(at, 1.2); chucJ(at + .35, 1.2); }]); E.push([VB.SLOT[0] + .2, at => spyChord(at, .7, 2.4)]); E.push([219.6, at => tone(140, at, .3, .05, 'square', 110)]);
  for (let t = VB.AWAY[0]; t < VB.AWAY[1]; t += .3) E.push([t, at => stepTap(at, .15, 1500)]);
  /* ---- el ascensor ---- */
  hiloMusical(E, AS.A, AS.END, .9); E.push([230.6, at => quack(at, .4, 260)]); motivo(E, 232.2, AS.END - .2, LINA_T, { v: .3, box: true, bass: false });
  /* ---- la copistería ---- */
  E.push([CS.A, at => campanaAsc(at, .8)]); valsDuplex(E, CS.A + .4, CS.GRAB[0], 1); E.push([243.0, at => quack(at, .6, 300)]);
  E.push([244.6, at => spyChord(at, .9, 1.6)]); for (let k = 0; k < 6; k++) E.push([CS.GRAB[0] + k * .16, at => stepTap(at, .3, 1200)]); E.push([CS.GRAB[1], at => { boxThud(at, 1.2); selloJ(at + .3, 1.6); }]);
  villain(E, 248.0, CS.TURN, .5); valsDuplex(E, CS.TURN, CS.OUT[1], .8); E.push([266.0, at => { for (let k = 0; k < 3; k++) tone(520 - k * 40, at + k * .3, .2, .04, 'triangle'); }]);
  for (let t = CS.OUT[0]; t < CS.OUT[1]; t += .3) E.push([t, at => chucJ(at, .3)]);
  E.push([CS.CUT[0], at => cintaJ(at, 2, 1)]); E.push([CS.POP, at => { whoosh(at, .4, .4, 600, 1600); quack(at + .7, .6, 300); }]); motivo(E, 279.4, CS.BEC[0], LINA_T, { v: .4, box: true, bass: true, pad: .4 });
  theme(E, CS.BEC[0], CS.END - .4, { v: .55, drums: true }); for (const h of [CS.HIT1, CS.HIT2, CS.HIT3]) { E.push([h, at => golpeJ(at, 1)]); E.push([h + .1, at => papelJ(at, 1.6, .8)]); E.push([h + .9, at => boxThud(at, .7)]); }
  E.push([289.4, at => quack(at, .9, 340)]);
  /* ---- el cuartel con la copia ---- */
  E.push([CC.A, at => bubbles(at, 2.4, .8)]); E.push([312.6, at => tone(150, at, .3, .05, 'square', 110)]); E.push([316.8, at => tone(130, at, .5, .05, 'square', 95)]);
  E.push([320.0, at => spyChord(at, .8, 2)]); E.push([324.4, at => tone(170, at, .25, .06, 'square', 230)]); surfChase(E, CC.CHASE[0], CC.END - .4);
  /* ---- el tejado ---- */
  E.push([TS.POWER[0], at => { tone(60, at, 4.4, .05, 'sawtooth', 160); barridoJ(at + 2.4, 2, 1); }]); E.push([TS.HAZ, at => zumbidoJ(at, TS.JAM - TS.HAZ, 4)]);
  valsDuplex(E, TS.A + .4, TS.DOOR[0], .8); E.push([TS.DOOR[0], at => doorSlam(at, .8)]); E.push([344.6, at => quack(at, 1, 340)]);
  theme(E, 345.0, DUE.PRINT[0], { v: .5, drums: true }); duelSE(E); theme(E, DUE.HOME[0] - .6, TS.THROW[0], { v: .5, drums: true }); for (const s of TS.SHOTS) { E.push([s, at => chucJ(at, 1.4)]); E.push([s + .05, at => whoosh(at, .6, .5, 800, 2400)]); }
  E.push([TS.THROW[0], at => whoosh(at, 1, .6, 400, 1800)]); E.push([TS.HANG[0], at => { spyChord(at, 1, 2.4); clingJ(at, .8); }]); E.push([TS.FALL[1], at => thump(at, .4, 120)]);
  valsDuplex(E, 401.4, TS.JAM, 1.3); for (let k = 0; k < 10; k++) E.push([404.0 + k * .36, at => chucJ(at, .8 + k * .08)]);
  E.push([TS.JAM, at => atascoJ(at, 1.3)]); E.push([TS.PFF, at => pfftJ(at, 1.2)]); E.push([411.0, at => tone(200, at, 1.2, .04, 'sawtooth', 60)]);
  motivo(E, 413.4, TS.END - .6, LINA_T, { v: .5, box: true, bass: true, pad: .4, flute: .4 }); E.push([415.6, at => quack(at, .7, 300)]); E.push([TS.COLOR, at => { confetiJ(at, 1); papelJ(at, 6, .6); }]);
  /* ---- los folios ---- */
  E.push([FO.A, at => papelJ(at, 7, .5)]); theme(E, FO.A + .4, FO.COPIA[0] - .6, { v: .4, box: true, bass: true });
  E.push([FO.COPIA[0], at => { tone(600, at, 1.6, .03, 'sine', 1800); papelJ(at, 1.4, .4); }]); E.push([445.0, at => clingJ(at, .4)]);
  /* ---- epílogo ---- */
  for (let t = EP.A + .3; t < EP.END; t += 1.9) E.push([t + hsh(t, 6) * .5, at => chirp(at, .45)]);
  motivo(E, EP.A + .4, EP.NOTA[0], LINA_T, { v: .45, box: true, bass: true, pad: .3, flute: .4 }); E.push([EP.AV[0], at => avionJ(at, EP.AV[1] - EP.AV[0], 1)]); E.push([458.0, at => quack(at, .6, 300)]);
  motivo(E, EP.NOTA[0], EP.NOTA[1], LINA_T, { v: .4, box: true, bass: false }); E.push([EP.NOTA[0], at => paperFlip(at, .8)]);
  E.push([471.0, at => quack(at, .7, 300)]); E.push([EP.CARD, at => spyChord(at, 1.1, 3)]); theme(E, EP.CARD + 1.4, EP.END, { v: .55, drums: true });
  /* ---- créditos ---- */
  theme(E, CRD.A, CRD.END - 1, { v: .5, drums: true }); E.push([CRD.END - 1.4, at => spyChord(at, .8, 1.4)]);
  /* ---- las voces: un bleep por letra de cada diálogo ---- */
  for (const b of FILM.bleeps || []) E.push([b.t, at => bleep(at, b)]);
  return E;
}
/* el duelo del tejado: la copia que se imprime, los golpes en espejo, los charcos, la tinta que corre y el depósito */
function tintaJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 2400, f2: 700, vol: .05 * v, atk: .05 }); tone(320, at + .2, dur * .8, .03 * v, 'triangle', 110); }
function duelSE(E) {
  const imprime = a => { for (let k = 0; k < 4; k++) E.push([a + k * .42, at => chucJ(at, 1.1)]); E.push([a, at => barridoJ(at, 1.8, 1.1)]); E.push([a + .4, at => tone(300, at, 1.4, .025, 'square', 900)]); };
  imprime(DUE.PRINT[0]); surfChase(E, DUE.WALK[0], DUE.HITS[2] + 1.0);
  for (const h of DUE.HITS) { E.push([h - .4, at => whoosh(at, .4, .4, 700, 1900)]); E.push([h, at => { golpeJ(at, 1.3); papelJ(at + .05, .5, .6); }]); }
  E.push([DUE.HITS[2] + 1.0, at => spyChord(at, .7, 2.2)]); E.push([361.9, at => tone(98, at, 1.6, .04, 'sawtooth', 82)]);
  E.push([DUE.HOP[0], at => whoosh(at, 1.2, .5, 500, 1500)]); E.push([DUE.HOP[1], at => { splash(at, 1.3); splash(at + .05, 1.1); }]); E.push([DUE.HOP[1] + .3, at => bubbles(at, 1.2, .6)]);
  E.push([DUE.MELT[0], at => tintaJ(at, DUE.MELT[1] - DUE.MELT[0], 1.2)]); E.push([DUE.MELT[1], at => paperFlip(at, .6)]); E.push([369.0, at => spyChord(at, .8, 1.8)]);
  valsDuplex(E, 371.6, DUE.PRINT3[0], .9); imprime(DUE.PRINT3[0]); imprime(DUE.PRINT3[0] + .6);
  surfChase(E, DUE.MARCH, DUE.SLAP + .6); for (let k = 0; k < 3; k++) E.push([DUE.WHEEL[0] + k * .35, at => tone(1100 + k * 140, at, .12, .02, 'square', 1500)]);
  E.push([DUE.JET[0], at => noiseHit(at, DUE.JET[1] - DUE.JET[0] + .2, { type: 'bandpass', f: 900, f2: 1300, q: .8, vol: .09, atk: .08 })]);
  for (const h of [...DUE.JHIT, DUE.SLAP]) { E.push([h, at => splash(at, 1)]); E.push([h + .15, at => tintaJ(at, 1, .8)]); }
  E.push([DUE.SLAP - .2, at => whoosh(at, .3, .4, 900, 2200)]);
  E.push([DUE.FIVE, at => { noiseHit(at, .06, { type: 'bandpass', f: 2200, q: 1.2, vol: .14 }); thump(at, .25, 220); }]); motivo(E, DUE.FIVE - .4, 386.2, LINA_T, { v: .45, box: true, bass: true });
  E.push([386.2, at => spyChord(at, .8, 1.6)]);
}
/* la persecución por el cuartel: surf rápido */
function surfChase(E, a, b) { const q = 60 / 168; let k = 0; for (let t = a; t < b - .05; t += q, k++) { const n = [64, 67, 64, 71, 64, 69, 67, 62][k % 8]; E.push([t, at => surf(n, at, q * .9, .6, false)]); if (k % 2 === 0) E.push([t, at => nkick(at, .6)]); else E.push([t, at => nsnare(at, .5)]); } }
function placeDR(t) {
  if (t < TIT_D.A) return 'junta'; if (t < PL.A) return 'negro'; if (t < PL.END) return win(t, ...PL.CARTA) ? 'negro' : 'plaza'; if (t < BV.A) return 'cuartel'; if (t < PD.A) return 'bus'; if (t < VB.A) return 'lluvia';
  if (t < AS.A) return 'torre'; if (t < CS.A) return 'ascensor'; if (t < CC.A) return 'torre'; if (t < TS.A) return 'cuartel'; if (t < FO.A) return 'tejado'; if (t < FO.COPIA[0] - .4) return 'calle'; if (t < EP.A) return 'cuartel'; if (t < CRD.A) return 'plaza'; return 'negro';
}
function filmBedsDR(t, n) {
  const P = placeDR(t);
  bedSet('hiss', .004, n); bedSet('crowd', 0, n); bedSet('fire', 0, n);
  bedSet('room', P === 'cuartel' ? .03 : P === 'torre' ? .028 : P === 'junta' ? .02 : P === 'ascensor' ? .02 : 0, n);
  bedSet('night', P === 'lluvia' ? .006 : 0, n);
  bedSet('water', P === 'plaza' ? .03 : P === 'cuartel' ? .012 : 0, n);
  bedSet('wind', P === 'tejado' ? .022 : P === 'bus' ? .01 : 0, n);
  bedSet('rain', P === 'lluvia' ? .022 : P === 'bus' ? .016 : 0, n);
  bedSet('traffic', P === 'bus' ? .02 : P === 'calle' ? .012 : 0, n);
}
function filmAudioInitDR() { filmAudioInitJ(); AU.vol = 3.2; auBed('traffic', AU.brown, 'lowpass', 260, .7); }
