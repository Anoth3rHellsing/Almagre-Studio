/* =====================================================================
   ¡TIC, TAC, TALENTO! · LA PARTITURA Y EL FOLEY (todo sintetizado)
   · la sintonía de Severino («Una noche, un millón», de «¡Tiembla, Fermín!»), ahora sin el filtro de la tele: es la gala
   · cada número con su música: el tema de Ramiro, el vals Ulloa, el gancho de Lola (copiado de «Frecuencia Medialuna»),
     el tema de Fermín (en mayor al final) y una caja de música para Hortensia
   · las maracas de Fermín: semicorcheas de ruido que tiemblan con él; aplausos, redobles, platillos, la campanilla
   ===================================================================== */
/* ---------- foley de teatro ---------- */
function clapT(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .012, .05, { type: 'bandpass', f: 1500, q: 1.2, vol: .07 * v, dest: AU.bM }); noiseHit(at + .03, .14, { type: 'bandpass', f: 1200, q: .8, vol: .03 * v, dest: AU.bM }); }
function cheerT(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1400, q: .5, vol: .06 * v, atk: dur * .2 }); for (let k = 0; k < dur * 22; k++) noiseHit(at + k / 22 + hsh(k, 7) * .05, .04, { type: 'bandpass', f: 1200 + hsh(k, 6) * 1800, q: 1.5, vol: .022 * v }); }
function applauseT(at, dur, v = 1) { for (let k = 0; k < dur * 40; k++) noiseHit(at + k / 40 + hsh(k, at) * .03, .03, { type: 'bandpass', f: 1400 + hsh(k, 3) * 1600, q: 1.4, vol: .03 * v * Math.min(1, (dur - k / 40) / .8) }); }
function oohT(at, v = 1) { for (const [f, d] of [[260, 0], [330, .05], [392, .1]]) tone(f, at + d, 1.4, .03 * v, 'triangle', f * 1.06, AU.bA, .3); }
function drumRoll(at, dur, v = 1) { for (let k = 0; k < dur * 22; k++) { const u = k / (dur * 22); noiseHit(at + k / 22, .05, { type: 'highpass', f: 1800, vol: (.03 + .07 * u) * v, dest: AU.bM }); } }
function cymbal(at, v = 1) { noiseHit(at, 2.4, { type: 'highpass', f: 5000, vol: .12 * v, atk: .005 }); noiseHit(at, .4, { type: 'bandpass', f: 3000, q: .8, vol: .08 * v }); }
function bellT(at, v = 1) { for (const [f, d, a] of [[2637, 1.2, .05], [3951, .8, .025], [5274, .4, .012]]) tone(f, at, d, a * v, 'sine', f * .998); }
function shaker(at, v = 1) { noiseHit(at, .045, { type: 'highpass', f: 5200, vol: .05 * v, atk: .008, dest: AU.bM }); }
function fanfare(at, v = 1) { const ch = [[60, 64, 67, 72], [65, 69, 72, 77], [67, 71, 74, 79], [72, 76, 79, 84]]; ch.forEach((c, i) => { const d = i < 3 ? .18 : 1.4; for (const n of c) lead(n, at + i * .2, d, .5 * v, 'pulse'); tri(c[0] - 24, at + i * .2, d, .8 * v); }); cymbal(at + .6, .7 * v); }
function stabT(at, v = 1) { for (const n of [60, 64, 67, 72]) lead(n, at, .25, .5 * v, 'pulse'); tri(36, at, .3, .9 * v); }
function sizzleT(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 3800, vol: .06 * v, atk: .1 }); }
function fwoosh(at, v = 1) { noiseHit(at, 1.4, { type: 'bandpass', f: 400, f2: 1800, q: .7, vol: .2 * v, atk: .05 }); noiseHit(at, .9, { type: 'lowpass', f: 700, vol: .18 * v, brown: true }); }
function shimmer(at, dur, v = 1) { for (let k = 0; k < dur * 8; k++) tone(1800 + hsh(k, at) * 2200, at + k / 8, .4, .01 * v, 'sine', null, AU.bM); }
function crackT(at, v = 1) { noiseHit(at, .12, { type: 'bandpass', f: 1600, q: 2, vol: .25 * v }); tone(240, at, .12, .1 * v, 'square', 90); }
function flutter(at, dur, v = 1) { for (let k = 0; k < dur * 14; k++) noiseHit(at + k / 14, .04, { type: 'bandpass', f: 900, q: 2, vol: .03 * v }); }
function cannon(at, v = 1) { noiseHit(at, .08, { type: 'lowpass', f: 2500, vol: .3 * v }); thump(at, .7 * v, 90); noiseHit(at + .05, 1.2, { type: 'highpass', f: 3000, vol: .05 * v, atk: .1 }); }
function sparkHiss(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 6000, vol: .05 * v, atk: .05 }); for (let k = 0; k < dur * 12; k++) noiseHit(at + k / 12 + hsh(k, at) * .06, .01, { type: 'highpass', f: 7000, vol: .03 * v }); }
function laserZ(at, v = 1) { tone(2400, at, .25, .02 * v, 'square', 600); }
/* ---------- el gancho de Lola (de «Frecuencia Medialuna») ---------- */
const HOOK_L = [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 71, 1], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 64, 1], [9, 67, 1], [10, 71, 1], [11, 69, 1], [12, 67, 3], [15, 62, 1]];
const PCH_L = [[43, [59, 62, 67]], [38, [57, 62, 66]], [40, [59, 64, 67]], [36, [60, 64, 67]]];   // G · D · Em · C
function songL(E, a, b, o = {}) {
  const bpm = o.bpm ?? 132, q = 60 / bpm, e8 = q / 2, v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4, ch = PCH_L[bar % 4]; if (t0 >= b - .05) break;
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * e8; if (at0 >= b) break;
      if (o.drums) { if (k % 2 === 0) E.push([at0, at => nkick(at, .9 * v)]); if (k === 2 || k === 6) E.push([at0, at => clapT(at, .8 * v)]); E.push([at0, at => nhat(at, (k % 2 ? .7 : .35) * v)]); }
      if (o.bass !== false) E.push([at0, at => tri(ch[0] + (k % 2 ? 12 : 0), at, e8 * .8, .85 * v)]); }
    if (o.chords) E.push([t0, at => { for (const n of ch[1]) lead(n + 12, at, q * .45, .2 * v, 'pulse'); }], [t0 + q * 2, at => { for (const n of ch[1]) lead(n + 12, at, q * .45, .18 * v, 'pulse'); }]);
    if (o.pad) E.push([t0, at => pad(ch[1], at, q * 4, .9 * v)]);
    if (o.hook !== false && bar >= (o.hookFrom ?? 0)) for (const [s, n, d] of HOOK_L) { if (Math.floor(s / 8) !== bar % 2) continue; const at0 = t0 + (s % 8) * e8; if (at0 >= b) continue;
      E.push([at0, (o.hook ?? 'pulse') === 'box' ? (at => mbox(n + 12 + (o.up ?? 0), at, .75 * v)) : (at => lead(n + 12 + (o.up ?? 0), at, Math.min(d * e8 * .95, b - at0), .6 * v, 'pulse12'))]); } }
}
/* la caja de música de Hortensia: Do · Sol · Lam · Fa en arpegios, muy suave */
function nana(E, a, b, v = 1) { const q = 60 / 96, CH = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]], MEL = [76, 74, 72, 74, 76, 79, 77, 72];
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b) break; const ch = CH[bar % 4]; E.push([t0, at => pad(ch, at, q * 4, .7 * v)]); for (let k = 0; k < 8; k++) { if (t0 + k * q / 2 >= b) break; E.push([t0 + k * q / 2, at => mbox(ch[k % 3] + 12, at, .35 * v)]); } E.push([t0, at => mbox(MEL[bar % 8], at, .7 * v)]); } }
/* la fiesta de los becarios: el tema de Ramiro con bombo a negras y palmas */
function discoT(E, a, b, v = 1) { theme(E, a, b, { drums: true, chords: true, v }); for (let k = 0; ; k++) { const t0 = a + k * SB; if (t0 >= b) break; E.push([t0, at => nkick(at, 1.1 * v)]); if (k % 2) E.push([t0, at => clapT(at, v)]); } }
/* ---------- la película ---------- */
function filmEventsT() {
  const E = [];
  /* PRÓLOGO: la plaza al atardecer; Fermín de puntillas */
  for (let t = .6; t < PR.END; t += 1.6 + hsh(t, 3) * 1.8) E.push([t, at => chirp(at, .6)]);
  fermEvents(E, 2.4, PR.END - .6, { v: .45, melFrom: 8 });
  for (let t = PR.IN[0]; t < PR.IN[1]; t += 1 / 6) E.push([t, at => squish(at, .5)]);
  E.push([22.8, at => bellT(at, .8)]);
  /* TÍTULOS */
  E.push([TI.A, at => drumRoll(at, 2.3, 1)]); E.push([TI.OPEN[0], at => cymbal(at, 1)]); jingleEvents(E, TI.OPEN[0], TI.END - .2, { tv: false });
  E.push([TI.OPEN[1], at => { sparkHiss(at, 2.6, 1); cheerT(at, 3, .6); }]);
  /* ENTRE BAMBALINAS: el murmullo, la vocalización, ¡bonc!, el regidor */
  for (const [i, n] of [64, 67, 72, 76, 79].entries()) E.push([44.3 + i * .25, at => lead(n, at, .22, .7, 'pulse')]);
  E.push([BS.BONK, at => { clonkT(at); boing(at + .1); }]);
  for (let t = 42.4; t < 70; t += .4 + hsh(t, 5) * .9) E.push([t, at => noiseHit(at, .05, { type: 'bandpass', f: 3200, q: 4, vol: .02 })]);   // el afilador
  E.push([61.0, at => jiji(at, 1)]); E.push([BS.CUE_R, at => tone(880, at, .12, .03, 'square')]); E.push([BS.CUE_V, at => { tone(1320, at, .12, .03, 'square'); tone(1760, at + .14, .12, .03, 'square'); }]);
  /* APERTURA */
  E.push([AP.DIM[0], at => cheerT(at, 2, .5)]); E.push([AP.DIM[1] - .6, at => drumRoll(at, 1.2, 1)]); E.push([AP.OPEN[0], at => cymbal(at, 1)]); jingleEvents(E, AP.OPEN[0], 78.4, { tv: false });
  E.push([78.4, at => { sparkHiss(at, 2, .8); applauseT(at, 2.4, 1); }]); E.push([90.6, at => applauseT(at, 1.6, .8)]);
  /* cada número: campanilla de inicio, redoble corto, y al acabar el minuto, la campanilla y el aplauso */
  for (const a of ACTS) { if (a.id !== 'fermin') { E.push([a.A + 2.2, at => drumRoll(at, .9, .7)]); E.push([a.run[0], at => bellT(at, .8)]); } E.push([a.run[1], at => { bellT(at, 1); applauseT(at, 3.2, 1.2); cheerT(at, 2.6, .8); }]); }
  /* 1 · Teo y Valeria */
  jingleEvents(E, ACTS[0].run[0], A1.FIRE[0], { tv: false }); E.push([96, at => tone(90, at, 1, .05, 'sawtooth', 80)]);
  E.push([A1.FIRE[0], at => { fwoosh(at, 1.2); sizzleT(at + .4, 1.6, 1); }]); songL(E, 101.6, ACTS[0].run[1] - .2, { bpm: 132, drums: true, chords: true, hook: 'box', v: .7 });
  E.push([A1.POUR[0], at => sizzleT(at, 2, .4)]); E.push([A1.TOSS[0], at => whoosh(at, .8, .5)]); E.push([A1.TOSS[1], at => stabT(at, 1)]);
  /* 2 · los Ulloa: el vals, Rosaura lo tararea, el piano acompaña… y muerde */
  valsEvents(E, ACTS[1].run[0], 10, { v: .9, vel: 1 }); valsEvents(E, ACTS[1].run[0] + VQ * 6, 7, { hum: true, noBass: true, v: .8 });
  for (let k = 0; k < 9; k++) E.push([ACTS[1].run[0] + k * VQ * 3, at => pianoN(45 - (k % 4 === 2 ? 5 : 0), at, .5, 2)]);
  E.push([A2.LEV, at => shimmer(at, 3, 1)]); for (let t = 131; t < 150; t += .9) E.push([t, at => marbleU(at, .6)]);
  E.push([A2.CHOMP, at => chompU(at, 1.2)]); E.push([A2.CHOMP + .6, at => growlU(at, 1, .8)]);
  /* 3 · Don Próspero: la magia, los redobles antes de cada sorpresa, ¡tachán! */
  E.push([ACTS[2].run[0], at => pad([60, 64, 67, 71], at, 4, .8)]);
  for (const t0 of [A3.DOVE, A3.UMB, A3.PIPA, A3.BRUNO, A3.CLEM, A3.BARON]) { E.push([t0 - .8, at => drumRoll(at, .8, .6)]); E.push([t0, at => { stabT(at, .8); popU(at, 1); shimmer(at, .6, .8); }]); }
  E.push([A3.DOVE, at => flutter(at, 2.4, 1)]); E.push([A3.FLAGS[0], at => noiseHit(at, 3, { type: 'bandpass', f: 2200, q: .6, vol: .05, atk: .2 })]); E.push([A3.UMB, at => whoosh(at, .4, .6, 800, 2000)]);
  E.push([A3.BARON, at => { tone(90, at, 2.2, .04, 'sawtooth', 140); tone(181, at, 2.2, .02, 'square', 282); }]); E.push([A3.BOOM, at => { cannon(at, 1); fanfare(at + .2, .9); sparkHiss(at, 2.2, .8); }]);
  songL(E, 168.8, A3.BOOM - .2, { bpm: 132, chords: true, hook: 'box', bass: true, v: .45 });
  /* 4 · Ramiro: su tema; ¡crac!, la fedora, el trampolín, ¡splash! */
  theme(E, ACTS[3].run[0], A4.DIVE[0] - .4, { drums: true, chords: true, v: .9 });
  for (const a of [A4.CH1, A4.CH2]) E.push([a, at => { crackT(at, 1); kick3(at, 1); }]); E.push([A4.KICK, at => { crackT(at, 1.2); kick3(at, 1.2); quack(at + .1, 1, 300); }]);
  E.push([A4.HAT[0], at => whoosh(at, 2.6, .6, 600, 2200)]); for (let k = 0; k < 3; k++) E.push([A4.HAT[0] + .6 + k * .25, at => noiseHit(at, .2, { type: 'highpass', f: 2000, vol: .04 })]);
  for (let t = A4.CLIMB[0]; t < A4.CLIMB[1]; t += .2) E.push([t, at => tone(600 + hsh(t, 1) * 200, at, .04, .02, 'square')]);
  E.push([A4.DIVE[0] - .6, at => drumRoll(at, .6, .8)]); E.push([A4.DIVE[0], at => whoosh(at, 1, .8, 1800, 300)]); E.push([A4.DIVE[1], at => { splash(at, 1.6); splashU(at, 1.2); }]); E.push([A4.DIVE[1] + 1.4, at => { for (let k = 0; k < 10; k++) dripU(at + k * .12, .8); }]);
  E.push([211.6, at => quack(at, 1, 290)]);
  /* 5 · los becarios: la discoteca, la bola, los láseres */
  discoT(E, ACTS[4].run[0], A5.POSE + .6, .85); for (let t = A5.LAS[0]; t < A5.LAS[1]; t += .45) E.push([t, at => laserZ(at, 1)]);
  E.push([A5.POSE, at => { cannon(at, 1); stabT(at, 1); }]); E.push([A5.POSE - .4, at => noiseHit(at, 1.4, { type: 'bandpass', f: 2600, q: .5, vol: .05, atk: .1 })]);
  /* 6 · Hortensia: la caja de música, el agua, el «oooh» */
  nana(E, ACTS[5].run[0], A6.BOW - .2, .9); E.push([256.0, at => noiseHit(at, 12, { type: 'bandpass', f: 4000, q: .5, vol: .02, atk: .5 })]);
  for (let t = 258; t < 274; t += .7) E.push([t, at => tone(1200 + hsh(t, 2) * 1200, at, .15, .015, 'sine', 2400)]);
  E.push([270.0, at => oohT(at, 1.2)]);
  /* 7 · Lola: el número pop */
  songL(E, ACTS[6].run[0], A7.BOOM + .4, { bpm: 132, drums: true, chords: true, pad: true, v: 1 });
  for (const a of A7.SPK) E.push([a, at => sparkHiss(at, 2.6, 1)]); for (const [a, b] of A7.LAS) for (let t = a; t < b; t += .45) E.push([t, at => laserZ(at, .8)]);
  E.push([A7.BOOM, at => { cannon(at, 1.2); cymbal(at, 1); }]);
  /* 8 · Fermín: silencio, latido, el tic-tac; las maracas; todos */
  for (let t = 320.6; t < A8.SHAKE; t += .82) E.push([t, at => heartU(at, 1)]); for (let t = 318.6; t < A8.SHAKE; t += .5) E.push([t, at => tickU(at, Math.round(t * 2) % 2 === 0, 1.4)]);
  E.push([A8.TOSS[0], at => whoosh(at, 1, .5)]); E.push([A8.TOSS[1], at => { shaker(at, 1.4); shaker(at + .05, 1); }]);
  const S16 = 60 / 132 / 4; for (let t = A8.SHAKE, i = 0; t < A8.POSE; t += S16, i++) E.push([t, at => shaker(at, i % 4 === 0 ? 1.4 : i % 2 ? .7 : 1)]);
  for (let t = A8.JOIN.publico, i = 0; t < A8.POSE; t += 60 / 132 * 2, i++) E.push([t + 60 / 132, at => clapT(at, 1)]);
  fermEvents(E, A8.JOIN.publico, A8.POSE, { maj: true, v: .8, melFrom: 16, noDrum: true });
  songL(E, A8.JOIN.lola, A8.POSE, { bpm: 132, chords: true, hook: 'pulse', v: .75, drums: false, bass: false });
  for (let t = A8.JOIN.piano, k = 0; t < A8.POSE; t += 60 / 132 * 2, k++) E.push([t, at => pianoN(PCH_L[Math.floor(k / 2) % 4][0] + 12, at, .5, .8)]);
  for (let t = A8.JOIN.ramiro; t < A8.POSE; t += 60 / 132 * 4) E.push([t, at => quack(at, .8, 300)]);
  songL(E, A8.JOIN.becarios, A8.POSE, { bpm: 132, drums: true, hook: false, v: .8 });
  for (let t = A8.JOIN.teo; t < A8.POSE; t += 60 / 132) E.push([t, at => { noiseHit(at, .08, { type: 'bandpass', f: 2600, q: 6, vol: .05 }); tone(1300, at, .15, .015, 'square'); }]);
  for (const a of [345, 349, 353]) E.push([a, at => sparkHiss(at, 2.6, 1)]); E.push([352.0, at => { fwoosh(at, 1); fwoosh(at + .05, .8); }]);
  E.push([A8.POSE, at => { stabT(at, 1.2); cymbal(at, 1); cannon(at, .8); }]); E.push([A8.BLACK[1], at => { applauseT(at, 4, 1.4); cheerT(at, 4, 1); }]);
  /* VEREDICTO */
  E.push([VE.A, at => drumRoll(at, 2.4, 1)]); E.push([VE.BURST, at => { boom(at, 1); cymbal(at, .8); }]); for (const [i, d] of [0, .25, .5].entries()) E.push([VE.CARDS + d, at => noiseHit(at, .08, { type: 'bandpass', f: 900 + i * 200, q: 2, vol: .1 })]);
  E.push([VE.WIN - 1.4, at => drumRoll(at, 1.4, 1)]); E.push([VE.WIN + 1.2, at => { fanfare(at, 1.1); applauseT(at, 4, 1.4); cheerT(at, 4, 1.2); }]);
  E.push([VE.GIVE, at => { kaching(at); bellT(at + .2, 1); }]); E.push([VE.RAIN, at => { cannon(at, 1.2); cannon(at + .2, 1); }]); jingleEvents(E, VE.RAIN, VE.CLOSE[1], { tv: false }); E.push([VE.CLOSE[0], at => applauseT(at, 4, 1)]);
  /* EPÍLOGO: el teatro vacío, la caja de música, la bombilla que parpadea */
  E.push([EPG.A + .4, at => creakU(at, 1.2, .5)]); E.push([386.0, at => bellT(at, .4)]); for (let t = EPG.LEAVE[0]; t < EPG.LEAVE[1]; t += .3) E.push([t, at => woodStep(at, .5)]);
  valsEvents(E, EPG.PIT[0], 3, { v: .4, vel: .85 }); for (let t = 391.6; t < 396; t += 1 / 2.2) E.push([t, at => noiseHit(at, .02, { type: 'bandpass', f: 4000, q: 6, vol: .03 })]); E.push([393.4, at => jiji(at, 1)]);
  /* FIN */
  jingleEvents(E, FN.A + .4, FN.END - 2.6, { tv: false }); E.push([FN.END - 2.6, at => { fanfare(at, 1); }]);
  /* voz: los bleeps */
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function clonkT(at) { for (const [f, a, d] of [[320, .12, .6], [640, .06, .4], [910, .04, .3]]) tone(f, at, d, a, 'triangle', f * .97); }
function filmAudioInitT() {
  AU.vol = 2.5;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('crowd', AU.brown, 'bandpass', 520, .7); auBed('water', AU.brown, 'bandpass', 320, .8); auBed('birds', AU.white, 'bandpass', 3200, 3);
}
function placeT(t) { if (t < TI.A) return 'plaza'; if (t < BS.A) return 'tit'; if (t < AP.A) return 'bambalinas'; if (t < EPG.A) return 'gala'; if (t < FN.A) return 'vacio'; return 'fin'; }
function filmBedsT(t, n) {
  const P = placeT(t), quiet = t > 318 && t < A8.SHAKE;
  bedSet('hiss', .004, n); bedSet('water', P === 'plaza' ? .03 : 0, n); bedSet('birds', P === 'plaza' ? .004 : 0, n);
  bedSet('room', P === 'gala' || P === 'bambalinas' || P === 'tit' ? .03 : P === 'vacio' ? .05 : 0, n);
  bedSet('crowd', P === 'bambalinas' ? .05 : P === 'gala' ? (t < AP.DIM[1] ? .07 : quiet ? 0 : .012) : P === 'tit' ? .02 : 0, n);
}
