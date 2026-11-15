/* =====================================================================
   AL SERVICIO SECRETO DEL ESTANQUE · LA PARTITURA Y EL FOLEY
   (el tema de espías, el acorde y el surf de «Licencia para graznar»; las camas y la caja de música de «El Juramento Roto»;
   el motor de «Fermín, sin sustos»; el tema de Lina y la persecución de «Desde Rejilla con amor»)
   · la nana helada del Profesor Témpano: mi bemol menor, 6/8 lento, celesta, contrabajo y un viento que silba;
   · el vals de patinaje: sol mayor, 3/4, caja de música y acordeón (la plaza, la fiesta y el final).
   ===================================================================== */
const TEMPANO_T = { bpm: 132, beats: 6, ch: [[39, [63, 66, 70]], [44, [63, 68, 71]], [46, [62, 65, 70]], [39, [63, 66, 70]]],
  mel: [[0, 75, 1], [1, 78, 1], [2, 82, 2], [4, 80, 1], [5, 78, 1], [6, 77, 2], [8, 75, 1], [9, 73, 1], [10, 75, 2], [12, 74, 3], [15, 70, 1], [16, 72, 1], [17, 74, 1], [18, 75, 3], [21, 70, 3]] };
const PATIN_T = { bpm: 138, beats: 3, ch: [[43, [67, 71, 74]], [50, [66, 69, 74]], [45, [69, 72, 76]], [50, [66, 69, 72]]],
  mel: [[0, 74, 2], [2, 71, 1], [3, 72, 2], [5, 76, 1], [6, 74, 2], [8, 69, 1], [9, 71, 3]] };
/* la nana del Profesor: celesta (caja de música), contrabajo con arco y el silbido del viento */
function nanaTempano(E, a, b, v = 1) { motivo(E, a, b, TEMPANO_T, { v: .42 * v, box: true, bass: true, pad: .25, flute: .2 }); for (let t = a; t < b - 1; t += 60 / TEMPANO_T.bpm * 12) E.push([t, at => tone(1200, at, 2.4, .006 * v, 'sine', 1500, AU.bA, .6)]); }
function valsPatin(E, a, b, v = 1) { motivo(E, a, b, PATIN_T, { v: .45 * v, box: true, bass: true, chords: true, flute: .25 }); }
/* ---------- foley de hielo, frío y montaña ---------- */
function crujeHielo(at, v = 1) { for (let k = 0; k < 7; k++) noiseHit(at + k * .045 + hsh(k, at) * .03, .05, { type: 'bandpass', f: 1800 + hsh(k, 2) * 2400, q: 3, vol: .06 * v }); tone(140, at, .5, .05 * v, 'sine', 70); tone(2400, at + .05, .3, .01 * v, 'sine', 900); }
function clincJ(at, v = 1) { tone(2240, at, .18, .025 * v, 'sine'); tone(3360, at + .02, .14, .015 * v, 'sine'); noiseHit(at, .02, { type: 'highpass', f: 5000, vol: .03 * v }); }
function taladroJ(at, dur, v = 1) { for (let t = 0; t < dur; t += .09) noiseHit(at + t, .09, { type: 'bandpass', f: 900 + Math.sin(t * 9) * 300, q: 3, vol: .05 * v }); tone(220, at, dur, .015 * v, 'sawtooth', 200); }
function pitidoPuerta(at, dur, v = 1) { for (let t = 0; t < dur - .1; t += .5) { tone(2093, at + t, .12, .022 * v, 'square'); tone(2093, at + t + .16, .12, .022 * v, 'square'); } }
function compresorJ(at, dur, v = 1) { tone(55, at, dur, .03 * v, 'triangle', 55, AU.bA, .3); noiseHit(at, dur, { type: 'lowpass', f: 160, vol: .03 * v, brown: true, atk: .3 }); }
function alientoJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 2200, f2: 5200, vol: .1 * v, atk: .15 }); noiseHit(at, dur, { type: 'bandpass', f: 600, f2: 300, q: .8, vol: .08 * v, atk: .1 }); for (let k = 0; k < 8; k++) tone(2600 + k * 340, at + k * dur / 8, .4, .006 * v, 'sine', 3400 + k * 300); }
function goteoJ(at, dur, v = 1) { for (let t = 0; t < dur; t += .25 + hsh(t, at) * .35) { const f = 900 + hsh(t, 3) * 600; tone(f, at + t, .08, .02 * v, 'sine', f * .6); } }
function motoNieveJ(at, dur, v = 1, f0 = 90, f1 = 140) { tone(f0, at, dur, .03 * v, 'sawtooth', f1, AU.bS, .1); tone(f0 * 2.01, at, dur, .014 * v, 'square', f1 * 2, AU.bS, .1); noiseHit(at, dur, { type: 'bandpass', f: 700, q: 1.2, vol: .03 * v, atk: .1 }); }
function esquiJ(at, dur, v = 1) { for (let t = 0; t < dur; t += .6) noiseHit(at + t, .5, { type: 'bandpass', f: 2600, f2: 1400, q: 1.2, vol: .05 * v, atk: .2 }); }
function aludJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 180, f2: 90, vol: .32 * v, brown: true, atk: dur * .35 }); for (let k = 0; k < dur * 4; k++) noiseHit(at + k / 4 + hsh(k, 5) * .2, .3, { type: 'lowpass', f: 400 + hsh(k, 6) * 400, vol: .08 * v, brown: true }); tone(45, at, dur, .08 * v, 'sine', 35, AU.bS, dur * .3); }
function cableJ(at, dur, v = 1) { tone(118, at, dur, .012 * v, 'triangle', 118, AU.bA, .4); for (let t = 2.2; t < dur; t += 4.4) { for (let k = 0; k < 4; k++) noiseHit(at + t + k * .07, .05, { type: 'bandpass', f: 600, q: 2, vol: .05 * v }); } }
function termoJ(at, v = 1) { for (let k = 0; k < 10; k++) tone(300 + hsh(k, 4) * 260, at + k * .07, .08, .02 * v, 'sine', 180); noiseHit(at, .8, { type: 'lowpass', f: 700, vol: .05 * v, atk: .1 }); }
function canonJ(at, dur, v = 1) { whoosh(at, 1.2, 1.4 * v, 300, 2600); noiseHit(at, dur, { type: 'bandpass', f: 1400, f2: 900, q: .7, vol: .16 * v, atk: .4 }); tone(70, at, dur, .06 * v, 'sawtooth', 90, AU.bS, .4); alientoJ(at + .3, dur - .3, 1.2 * v); }
function campanillaJ(at, v = 1) { tone(2637, at, 1.2, .03 * v, 'sine'); tone(5274, at, .6, .01 * v, 'sine'); }
function gongJ(at, v = 1) { for (const [f, a] of [[110, .06], [220, .03], [331, .02], [523, .01]]) tone(f, at, 3.4, a * v, 'sine', f * .98); noiseHit(at, .1, { type: 'lowpass', f: 1200, vol: .1 * v }); }
function sirenaJ(at, dur, v = 1) { for (let t = 0; t < dur; t += 1) tone(700, at + t, .9, .025 * v, 'square', 1100); }
/* ---------- la película ---------- */
function filmEventsSE() {
  const E = [];
  /* ---- el prólogo ---- */
  E.push([.2, at => spyChord(at, .5, 3)]); nanaTempano(E, 2.0, PR.DRILL[0], .7);
  E.push([PR.DRILL[0] - 3, at => { for (let k = 0; k < 8; k++) clincJ(at + k * .2, .5); }]); E.push([PR.DRILL[0], at => taladroJ(at, PR.DRILL[1] - PR.DRILL[0], 1)]); E.push([PR.DRILL[1], at => crujeHielo(at, .7)]);
  E.push([13.4, at => tone(1500, at, .1, .02, 'square')]); E.push([PR.PROBE, at => { tone(1800, at, .08, .02, 'square'); tone(2200, at + .1, .08, .02, 'square'); }]);
  E.push([PR.SHAKE[0], at => noiseHit(at, .8, { type: 'lowpass', f: 600, vol: .05, brown: true })]); E.push([PR.BURST, at => { thump(at, .6, 100); noiseHit(at, .5, { type: 'lowpass', f: 2000, vol: .15 }); }]); E.push([19.6, at => quack(at, .8, 300)]); E.push([20.4, at => clincJ(at, 1)]);
  E.push([PR.BURST + .2, at => spyChord(at, .9, 2)]); theme(E, PR.RUN[0], PR.MOTO[1], { v: .5, drums: true });
  for (let t = PR.RUN[0]; t < 28.6; t += .18) E.push([t, at => clincJ(at, .25)]); E.push([PR.SLIP, at => { whoosh(at, .4, .6, 1200, 300); thump(at + .2, .4, 120); }]); E.push([PR.SLIP + .3, at => esquiJ(at, 5.6, .8)]);
  E.push([PR.MOTO[0] - 2, at => motoNieveJ(at, 2, .4, 60, 70)]); E.push([PR.MOTO[0], at => motoNieveJ(at, PR.MOTO[1] - PR.MOTO[0] + 1, 1, 80, 180)]); E.push([PR.CARD[0], at => paperFlip(at, .5)]);
  E.push([PR.INS[0], at => spyChord(at, .7, 3)]); nanaTempano(E, PR.INS[0] + .5, PR.INS[1], .8);
  E.push([PR.CRACK, at => { crujeHielo(at, 1.2); crujeHielo(at + .5, .8); }]); E.push([47.6, at => quack(at, .5, 260)]);
  /* ---- los títulos ---- */
  theme(E, TIT_S.A, TIT_S.END, { drums: true, chords: true }); E.push([TIT_S.END - .1, at => spyChord(at, .9, 2.6)]);
  { const D = (TIT_S.END - TIT_S.A) / 4; E.push([TIT_S.A + .2, at => esquiJ(at, 1.6, 1)]); E.push([TIT_S.A + D, at => { for (let k = 0; k < 6; k++) clincJ(at + k * .22, .8); }]); E.push([TIT_S.A + 2 * D, at => { whoosh(at, .5, .8, 600, 1800); quack(at + 1, .7, 320); }]); E.push([TIT_S.A + 3 * D, at => alientoJ(at, 2, .8)]); }
  /* ---- la plaza ---- */
  valsPatin(E, PLZ.A + .4, PLZ.FUENTE[0], .8); for (let t = PLZ.A + .5; t < PLZ.END; t += 2.2) E.push([t + hsh(t, 5) * .6, at => chirp(at, .3)]);
  E.push([85.0, at => quack(at, .6, 300)]); E.push([98.4, at => quack(at, .5, 300)]); E.push([PLZ.FUENTE[0], at => spyChord(at, .6, 2.4)]); E.push([104.0, at => quack(at, .5, 260)]);
  E.push([PLZ.BEEP, at => { for (let k = 0; k < 6; k++) tone(1760, at + k * .25, .1, .025, 'square'); }]); theme(E, PLZ.RUN[0] - .4, PLZ.END - .2, { v: .4, hats: true, melody: false });
  /* ---- el cuartel ---- */
  E.push([CTL.A, at => bubbles(at, 2.6, .9)]); theme(E, CTL.TUBE[1], CTL.GRAF[0], { v: .32, hats: true, melody: false });
  E.push([CTL.GRAF[0], at => { tone(1200, at, .1, .03, 'square'); tone(900, at + .14, .2, .03, 'square'); }]); E.push([CTL.CARD[0], at => paperFlip(at, .5)]); nanaTempano(E, CTL.FICHA[0], CTL.FROST[1], .7); E.push([CTL.FROST[0], at => crujeHielo(at, .6)]);
  theme(E, CTL.LAB[0], CTL.POP, { v: .3, box: true, bass: true }); E.push([CTL.SCARF[0], at => whoosh(at, .8, .5, 600, 1800)]); E.push([CTL.TERMO, at => termoJ(at, .6)]);
  E.push([CTL.POP, at => { whoosh(at, .4, .5, 800, 2400); boingJ(at + .2, .6); }]); E.push([168.4, at => quack(at, .5, 260)]); motivo(E, 165.6, CTL.NEVERA[0], LINA_T, { v: .35, box: true, bass: true });
  E.push([CTL.NEVERA[0], at => doorSlam(at, .2)]); E.push([CTL.BEEP[0], at => pitidoPuerta(at, 6.2, 1)]); E.push([177.2, at => doorSlam(at, .5)]); E.push([180.4, at => quack(at, .6, 300)]); E.push([180.6, at => spyChord(at, .6, 2.2)]);
  theme(E, 182.6, CTL.END - .2, { v: .45, drums: true }); E.push([CTL.GO[1], at => bubbles(at, 2.4, .8)]);
  /* ---- el teleférico ---- */
  E.push([TLF.A, at => cableJ(at, TLF.END - TLF.A, 1)]); motivo(E, TLF.A + .4, TLF.INT[0], LINA_T, { v: .38, box: true, bass: true, pad: .3 });
  E.push([TLF.PASS[0], at => spyChord(at, .5, 2)]); E.push([212.6, at => quack(at, .5, 280)]); motivo(E, 217.0, TLF.ARR[0], LINA_T, { v: .32, box: true, bass: false, pad: .3, flute: .3 }); E.push([226.6, at => quack(at, .5, 300)]);
  E.push([TLF.ARR[0], at => { noiseHit(at + 4, .6, { type: 'lowpass', f: 400, vol: .1, brown: true }); thump(at + 4.2, .4, 80); }]);
  /* ---- el balneario ---- */
  nanaTempano(E, BLN.A + .4, BLN.DESK[0], .6); for (let k = 0; k < 20; k++) E.push([239.4 + k * .1, at => stepTap(at, .12, 3200)]);
  hiloMusical(E, BLN.DESK[0], BLN.LOBBY[0], .5); E.push([BLN.KEY, at => campanillaJ(at, 1)]); E.push([263.0, at => quack(at, .5, 300)]); E.push([264.2, at => spyChord(at, .5, 1.6)]);
  nanaTempano(E, BLN.LOBBY[0], BLN.GONG, .6); E.push([273.2, at => quack(at, .4, 260)]); E.push([BLN.MAQ[0], at => spyChord(at, .6, 2.4)]); E.push([283.4, at => thump(at, .3, 70)]); E.push([286.0, at => quack(at, .4, 280)]);
  E.push([BLN.GONG, at => gongJ(at, 1)]);
  /* ---- el salón ---- */
  E.push([SAL.A, at => compresorJ(at, SAL.END - SAL.A, .8)]); villain(E, SAL.A + .4, SAL.TURN, .45); E.push([SAL.TURN, at => spyChord(at, .8, 2.4)]);
  nanaTempano(E, SAL.TURN + .6, 322.4, 1); E.push([322.6, at => { thump(at, .4, 60); spyChord(at, .6, 2); }]); villain(E, 326.6, SAL.CUAC, .55); E.push([335.4, at => { for (let k = 0; k < 3; k++) tone(330 - k * 30, at + k * .3, .25, .04, 'triangle'); }]);
  E.push([SAL.CUAC, at => quack(at, 1, 320)]); E.push([SAL.LOOK, at => spyChord(at, .9, 2)]); E.push([SAL.BLOW[0], at => alientoJ(at, SAL.BLOW[1] - SAL.BLOW[0], 1.2)]); E.push([SAL.FROZEN, at => { crujeHielo(at, 1.3); thump(at, .6, 90); }]);
  nanaTempano(E, 348.0, SAL.END - .4, .8); for (let t = SAL.CARRY[0]; t < SAL.CARRY[1]; t += .2) E.push([t, at => clincJ(at, .3)]);
  /* ---- la cámara frigorífica ---- */
  E.push([CMF.A, at => compresorJ(at, CMF.END - CMF.A, 1.2)]); E.push([364.6, at => doorSlam(at, .7)]); E.push([CMF.DROP[1] - .8, at => thump(at, .5, 90)]); E.push([367.2, at => doorSlam(at, .8)]);
  E.push([CMF.PHOTO[0], at => { tone(1318, at, 1.6, .02, 'sine'); tone(1568, at + .4, 1.6, .02, 'sine'); }]); motivo(E, CMF.PHOTO[0] + .2, CMF.PHOTO[1], TEMPANO_T, { v: .35, box: true, bass: false, pad: .3, minor: false });
  E.push([CMF.DOOR[0], at => { noiseHit(at, 1.2, { type: 'bandpass', f: 500, q: 1.4, vol: .06 }); }]); E.push([CMF.BEEP[0], at => pitidoPuerta(at, CMF.BEEP[1] - CMF.BEEP[0], 1)]);
  motivo(E, 380.4, CMF.FREE, LINA_T, { v: .35, box: true, bass: true, pad: .3 }); E.push([CMF.MELT[0] + 1, at => goteoJ(at, 8, 1)]); E.push([383.6, at => quack(at, .3, 240)]);
  E.push([CMF.FREE, at => { crujeHielo(at, 1.2); noiseHit(at + .1, .6, { type: 'highpass', f: 2000, vol: .1 }); spyChord(at, .9, 2.2); }]); E.push([390.4, at => quack(at, .7, 300)]); E.push([393.2, at => quack(at, .4, 260)]);
  E.push([CMF.ALARM, at => sirenaJ(at, CMF.END - CMF.ALARM, 1)]); surfChase(E, CMF.ALARM + .2, CMF.END);
  /* ---- la persecución ---- */
  E.push([PER.A, at => { noiseHit(at, .4, { type: 'lowpass', f: 900, vol: .12 }); thump(at + .1, .5, 90); }]); E.push([PER.A + .4, at => esquiJ(at, PER.JUMP - PER.A - .4, 1.4)]);
  E.push([409.0, at => motoNieveJ(at, PER.CRASH - 409, 1.2, 90, 150)]); E.push([410.0, at => motoNieveJ(at, 44, 1, 100, 160)]); surfChase(E, PER.A + .4, PER.RUMBLE);
  E.push([PER.POUR[0], at => termoJ(at, 1)]); E.push([PER.SLIP, at => { whoosh(at, .8, .8, 1600, 400); }]); E.push([PER.CRASH, at => { thump(at, .9, 80); noiseHit(at, .8, { type: 'lowpass', f: 1600, vol: .25 }); }]); E.push([437.0, at => clincJ(at, 1)]);
  E.push([PER.QUACK, at => { quack(at, 1.4, 340); quack(at + 1.2, .5, 340); quack(at + 1.9, .3, 340); quack(at + 2.6, .18, 340); }]); E.push([PER.QUACK + .2, at => spyChord(at, .8, 2.4)]);
  E.push([PER.RUMBLE, at => aludJ(at, PER.JUMP - PER.RUMBLE + 4, 1)]); theme(E, PER.AV0, PER.JUMP, { v: .55, drums: true }); for (let k = 0; k < 6; k++) E.push([452.4 + k * .5, at => clincJ(at, .6)]);
  E.push([PER.JUMP, at => { whoosh(at, 1.2, .9, 400, 1800); spyChord(at + .2, 1, 3); }]); E.push([PER.UMB, at => { noiseHit(at, .2, { type: 'bandpass', f: 900, q: 1, vol: .14 }); }]); motivo(E, PER.UMB + .4, PER.END - .4, LINA_T, { v: .45, box: true, bass: true, pad: .4, flute: .4 });
  /* ---- el planeo ---- */
  motivo(E, PLA.A + .2, PLA.END - .4, LINA_T, { v: .4, box: true, bass: true, pad: .35, flute: .35 }); E.push([477.4, at => quack(at, .5, 300)]); E.push([PLA.SLED[0], at => spyChord(at, .7, 2.6)]); E.push([484.6, at => quack(at, .6, 300)]);
  /* ---- la fiesta ---- */
  valsPatin(E, FIE.A + .3, FIE.SLED[0], 1); E.push([FIE.LAND[0], at => whoosh(at, 2, .4, 300, 900)]); E.push([FIE.LAND[1] - .2, at => { thump(at, .4, 120); esquiJ(at, 1.2, .8); }]);
  E.push([FIE.SLED[0] - 1, at => motoNieveJ(at, 6, 1.2, 50, 80)]); villain(E, FIE.SLED[0], FIE.COUNT[0], .6); E.push([FIE.SLED[1], at => spyChord(at, .8, 2.2)]);
  for (let k = 0; k < 8; k++) E.push([FIE.COUNT[0] + k * (FIE.COUNT[1] - FIE.COUNT[0]) / 8, at => tone(880, at, .12, .03, 'square')]);
  E.push([FIE.BLAST, at => canonJ(at, 6, 1.3)]); E.push([FIE.BLAST + .6, at => { crujeHielo(at, 1.3); crujeHielo(at + .8, 1); crujeHielo(at + 1.6, .8); }]);
  E.push([FIE.QG[0], at => { bubbles(at, 1.2, .6); crujeHielo(at + .4, .9); }]); nanaTempano(E, FIE.QG[1], FIE.THROW[0], .9);
  E.push([529.8, at => quack(at, .9, 320)]); E.push([FIE.THROW[0], at => { whoosh(at, .5, .6, 600, 1600); termoJ(at + .3, 1); }]); E.push([FIE.THROW[1], at => { noiseHit(at, 1.4, { type: 'highpass', f: 1500, f2: 4000, vol: .14, atk: .1 }); tone(160, at, 1.2, .04, 'sawtooth', 60); }]);
  theme(E, FIE.THROW[1] + .4, FIE.OPEN, { v: .55, drums: true }); E.push([FIE.BREATH[0], at => alientoJ(at, FIE.BREATH[1] - FIE.BREATH[0], 1.2)]); E.push([FIE.JUMP[0], at => { whoosh(at, .4, .7, 800, 2400); }]); E.push([FIE.SLIDE[0], at => esquiJ(at, 1.6, 1)]);
  E.push([FIE.OPEN, at => { doorSlam(at, .6); spyChord(at, 1, 2.4); }]); E.push([FIE.WEDGE, at => noiseHit(at, .2, { type: 'bandpass', f: 900, vol: .14 })]); E.push([FIE.BEEP[0], at => pitidoPuerta(at, 12, 1)]);
  E.push([FIE.THAW[0], at => { noiseHit(at, 6, { type: 'lowpass', f: 1200, f2: 300, vol: .06, atk: 1 }); goteoJ(at + 1, 6, 1.2); }]); motivo(E, FIE.THAW[0] + .4, FIE.CAKE[0], PATIN_T, { v: .4, box: true, bass: true, pad: .4 });
  motivo(E, FIE.CAKE[0], 562.2, TEMPANO_T, { v: .35, box: true, bass: true, pad: .3 }); E.push([562.4, at => { tone(1318, at, 1.4, .02, 'sine'); }]); E.push([564.6, at => quack(at, .6, 300)]);
  valsPatin(E, 565.6, FIE.END - .3, 1.1); E.push([570.6, at => vitoresJ(at, 1)]);
  /* ---- el epílogo ---- */
  for (let t = EPS.A + .3; t < EPS.END; t += 2.0) E.push([t + hsh(t, 6) * .6, at => chirp(at, .4)]); valsPatin(E, EPS.A + .4, EPS.ROSA[0], .9); E.push([579.0, at => quack(at, .6, 300)]); E.push([EPS.A + 1, at => esquiJ(at, 12, .5)]);
  motivo(E, EPS.ROSA[0], EPS.CARD, LINA_T, { v: .4, box: true, bass: true, pad: .3, flute: .35 }); E.push([590.2, at => quack(at, .6, 300)]); E.push([591.6, at => quack(at, .5, 360)]);
  E.push([EPS.CARD, at => spyChord(at, 1.1, 3)]); theme(E, EPS.CARD + 1.4, EPS.END, { v: .55, drums: true });
  /* ---- créditos ---- */
  theme(E, CRED.A, CRED.END - 1, { v: .5, drums: true }); E.push([CRED.END - 1.4, at => spyChord(at, .8, 1.4)]);
  /* ---- las voces: un bleep por letra de cada diálogo ---- */
  for (const b of FILM.bleeps || []) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function placeSE(t) {
  if (t < TIT_S.A) return 'nieve'; if (t < PLZ.A) return 'negro'; if (t < CTL.A) return 'plaza'; if (t < TLF.A) return 'cuartel'; if (t < BLN.A) return win(t, ...TLF.INT) ? 'cabina' : 'montana';
  if (t < BLN.DESK[0]) return 'montana'; if (t < CMF.A) return 'salon'; if (t < PER.A) return 'camara'; if (t < PLA.A) return 'ladera'; if (t < FIE.A) return 'montana'; if (t < EPS.A) return win(t, ...FIE.QG) ? 'cuartel' : 'fiesta'; if (t < CRED.A) return 'dia'; return 'negro';
}
function filmBedsSE(t, n) {
  const P = placeSE(t);
  bedSet('hiss', .004, n); bedSet('rain', 0, n); bedSet('traffic', 0, n);
  bedSet('crowd', P === 'fiesta' ? (t > FIE.BLAST && t < FIE.THAW[0] + 2 ? .004 : .03) : P === 'plaza' ? .012 : P === 'dia' ? .01 : 0, n);
  bedSet('room', P === 'cuartel' ? .03 : P === 'salon' ? .022 : P === 'camara' ? .03 : P === 'cabina' ? .02 : 0, n);
  bedSet('night', P === 'nieve' ? .004 : 0, n);
  bedSet('water', P === 'cuartel' ? .012 : 0, n);
  bedSet('wind', P === 'nieve' ? .02 : P === 'montana' ? .03 : P === 'ladera' ? .04 : P === 'fiesta' ? .01 : P === 'plaza' ? .008 : 0, n);
  bedSet('fire', P === 'fiesta' && !(t > FIE.BLAST && t < FIE.THAW[0] + 2) ? .02 : 0, n);
}
function filmAudioInitSE() { filmAudioInitJ(); AU.vol = 3.4; auBed('traffic', AU.brown, 'lowpass', 260, .7); }
