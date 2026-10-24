/* =====================================================================
   AGUA PASADA · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema del Gran Grifo: contrabajo lento en re menor, gotas en la caja de música y órgano de tuberías
   · el tema de Ramiro (Licencia para graznar): roto y en menor mientras no hay agencia; entero al final
   · los temas de los antiguos villanos, uno por cada llegada (el órgano de Beige, el vals de Dúplex, el hilo musical de Botones,
     el vals de Caudal, el ragtime para Tarifa, la celesta helada de Témpano y el soplido del Barón)
   · la marcha de A.L.M.A. para la batalla (caja, metales y el riff de Ramiro en mayor)
   · foley: el goteo-reloj, lluvia y truenos, el neón que zumba, la máquina de escribir y el sello, el cuartel que se inunda,
     el hielo, el secador, la copiadora, las monedas, la rueda de hierro que chirría y el ¡BOING!
   ===================================================================== */
function gotaP(at, v = 1) { tone(1180, at, .09, .05 * v, 'sine', 620); tone(2360, at + .01, .05, .015 * v, 'sine'); }
function tubTon(at, n, dur, v = 1) { organ([n, n + 7], at, dur, .55 * v); tone(NT(n - 12), at, dur, .04 * v, 'sine'); }
/* el tema del Grifo: re menor, lento; las gotas caen a tiempo en la caja de música */
const GR_B = [38, 38, 34, 36], GR_CH = [[50, 53, 57], [50, 53, 57], [46, 50, 53], [48, 52, 55]], GR_MEL = [74, 0, 72, 69, 0, 70, 69, 65];
function temaGrifo(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 64), v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; E.push([t0, at => tri(GR_B[bar % 4] - 12, at, q * 3.6, .9 * v)]); E.push([t0 + q * 2, at => tri(GR_B[bar % 4] - 5, at, q * 1.6, .5 * v)]);
    if (o.organ !== false && bar % 2 === 0) E.push([t0, at => organ(GR_CH[bar % 4], at, q * 7.6, .45 * v)]);
    for (let k = 0; k < 2; k++) { const n = GR_MEL[(bar * 2 + k) % 8]; if (n && t0 + k * q * 2 < b) E.push([t0 + k * q * 2 + q, at => mbox(n, at, .55 * v)]); } } }
/* el tema de Ramiro, roto: solo el bajo y la caja de música, cayéndose */
function temaRoto(E, a, b, v = 1) { theme(E, a, b, { drums: false, chords: false, box: true, v: .55 * v, up: -1 }); }
/* la celesta helada de Témpano y el soplido del Barón (presentaciones de 4 s) */
function motivoTempano(E, a, v = 1) { for (const [d, n] of [[0, 84], [.3, 88], [.6, 91], [.9, 96], [1.4, 91], [1.7, 88]]) E.push([a + d, at => mbox(n, at, .6 * v)]); E.push([a, at => pad([72, 76, 79], at, 3, .7 * v)]); }
function motivoBaron(E, a, v = 1) { E.push([a, at => { whoosh(at, 1.2, .8 * v, 300, 1200); for (const [d, n] of [[0, 55], [.4, 58], [.8, 62], [1.2, 60]]) lead(n, at + d, .35, .35 * v, 'sawtooth'); }]); }
function motivoTarifa(E, a, v = 1) { ragtime(E, a, a + 4.6, .5 * v, 132); E.push([a + .2, at => { for (let k = 0; k < 4; k++) tone(2400, at + k * .12, .1, .02 * v, 'triangle', 2390); }]); }
/* la marcha de A.L.M.A. (re mayor, 120): caja, bombo, metales y el riff de Ramiro arriba */
const MA_B = [38, 38, 43, 45], MA_CH = [[62, 66, 69], [62, 66, 69], [67, 71, 74], [69, 73, 76]], MA_MEL = [[0, 74, 2], [2, 76, 1], [3, 78, 1], [4, 81, 2], [6, 78, 2], [8, 79, 3], [11, 76, 1], [12, 74, 4]];
function marchaALMA(E, a, b, o = {}) { const q = .5, v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const bs = MA_B[bar % 4];
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * q / 2; if (at0 >= b) break; E.push([at0, at => nsnare(at, (k % 2 ? .35 : .7) * v)]); if (k % 4 === 0) E.push([at0, at => nkick(at, 1 * v)]); if (k % 2 === 0) E.push([at0, at => tri(bs - 12 + (k === 4 ? 7 : 0), at, q * .9, .9 * v)]); }
    E.push([t0, at => { for (const n of MA_CH[bar % 4]) lead(n - 12, at, q * 1.6, .22 * v, 'sawtooth'); }]); E.push([t0 + q * 2, at => { for (const n of MA_CH[bar % 4]) lead(n - 12, at, q * 1.2, .16 * v, 'sawtooth'); }]);
    if (o.mel !== false && bar % 4 < 2) for (const [d, n, l] of MA_MEL) { const bi = Math.floor(d / 8); if (bi !== bar % 2) continue; const st = t0 + (d - bi * 8) * q / 2; if (st < b) E.push([st, at => lead(n, at, l * q / 2 * .9, .3 * v, 'square')]); } } }
/* ---------- foley ---------- */
function chirridoRueda(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70, at); o.frequency.linearRampToValueAtTime(110, at + dur); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .2); g.gain.setValueAtTime(.05 * v, at + dur - .3); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05); for (let k = 0; k < dur * 3; k++) thump(at + k / 3, .12 * v, 60); }
function cristalesP(at, v = 1) { for (let k = 0; k < 14; k++) { noiseHit(at + hsh(k, at) * .4, .06, { type: 'highpass', f: 4000 + hsh(k, 2) * 3000, vol: .07 * v }); tone(2600 + hsh(k, 3) * 2400, at + hsh(k, 4) * .4, .2, .015 * v, 'sine'); } }
function inundaP(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 300, f2: 900, vol: .22 * v, atk: .6, brown: true }); for (let k = 0; k < dur * 4; k++) noiseHit(at + k / 4 + hsh(k, at) * .2, .25, { type: 'bandpass', f: 600 + hsh(k, 2) * 900, q: 1, vol: .06 * v }); }
function secadorAP(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1200, q: .4, vol: .1 * v, atk: .2 }); tone(140, at, dur, .015 * v, 'sawtooth', 150); }
function monedasP(at, dur, v = 1) { for (let k = 0; k < dur * 14; k++) { const a = at + k / 14 + hsh(k, at) * .05; tone(2200 + hsh(k, 2) * 1400, a, .08, .02 * v, 'triangle', 2100 + hsh(k, 3) * 1200); } }
function copiaP(at, dur, v = 1) { for (let t = 0; t < dur; t += .5) chucJ(at + t, v); }
function hieloP(at, v = 1) { congelaJ(at, v); noiseHit(at + .05, .8, { type: 'highpass', f: 2800, f2: 6000, vol: .1 * v, atk: .02 }); for (let k = 0; k < 6; k++) tone(1800 + k * 300, at + k * .05, .3, .015 * v, 'sine'); }
function crujeHielo(at, v = 1) { for (let k = 0; k < 8; k++) noiseHit(at + k * .09 + hsh(k, at) * .05, .05, { type: 'bandpass', f: 1500 + hsh(k, 2) * 2000, q: 3, vol: .12 * v }); }
function vitoresAP(at, dur, v = 1) { vitoresJ(at, dur, v); aplausoJ(at + .2, dur, v * .8); }
function neonP(at, dur, v = 1) { for (let k = 0; k < dur * 6; k++) if (hsh(k, at) < .6) { noiseHit(at + k / 6, .04, { type: 'bandpass', f: 3000, q: 2, vol: .05 * v }); tone(120, at + k / 6, .08, .03 * v, 'square'); } }
/* ---------- la partitura ---------- */
function filmEventsAP() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* la lluvia y los truenos (relámpagos de las escenas) */
  for (const t of [231.4, 387.8, 822.6, 838.4, 857.2, 869.6, 914.0, 944.8, 962.4]) at(t + .4, a => truenoJ(a, 1));
  for (const t of [140, 300, 470, 610, 680, 760, 880]) at(t, a => truenoJ(a, .45));
  /* PRÓLOGO: la gota-reloj, el tema del Grifo, la válvula y el tanque */
  for (let t = 1; t < PRO.END - 1; t += 1) at(t, a => gotaP(a, t > 64 ? 1.4 : .8)); temaGrifo(E, 4, PRO.END - 2, { v: .8 });
  for (let t = PRO.BAJA[0]; t < PRO.BAJA[1]; t += .4) at(t, a => stepTap(a, .5, 1200)); at(52, a => { creak(a, .8); tone(60, a, 4, .05, 'sawtooth', 50); }); at(54.5, a => bubbles(a, 6, .8));
  /* TÍTULOS: la gota y el contrabajo */
  at(TITS.A + 1.6, a => { gotaP(a, 2); thump(a + .02, .4, 60); }); at(TITS.A + 2, a => pad([38, 45, 50, 53], a, 16, .8)); temaGrifo(E, TITS.A + 3.2, TITS.END - 1, { v: .5, organ: false });
  /* ACTO I: lluvia tranquila, el tema roto, los motivos de los antiguos villanos al pasar */
  temaRoto(E, AC1.A + 1, AC1.MONT[0]); at(AC1.MONT[0], a => organ([48, 51, 55], a, 6, .5)); at(131, a => { secadorAP(a, 6, .8); }); motivoBaron(E, 131.6, .7); motivoTempano(E, 138.6, .7); valsCaudal(E, 144.2, 150, { v: .4 });
  at(AC1.RES[0], a => pad([45, 52, 57, 60], a, 16, .5)); at(163.6, a => splash(a, .8)); at(168, a => bubbles(a, 2.6, .8));
  for (let t = 169; t < 220; t += .7 + hsh(t, 1) * .5) at(t, a => gotaP(a, .6)); temaGrifo(E, 171, 218, { v: .3, organ: false });
  at(195, a => { for (let k = 0; k < 5; k++) gotaP(a + k * .8, 1.2); }); at(220, a => pad([38, 45, 50], a, 18, .6, 'sawtooth'));
  /* ACTO II: el archivo (pasos, linterna, sellos), la ronda (temas de cada uno) y el corcho */
  for (let t = 240; t < 252; t += .5) at(t, a => stepTap(a, .5, 1400)); at(253, a => creak(a, .7)); temaGrifo(E, 241, 289, { v: .35, bpm: 58 });
  for (const [a0] of AC2.SELLOS) at(a0 + .3, a => selloJ(a, 1.2)); at(258.4, a => paperFlip(a, 1));
  villain(E, 291, 307, .45); motivoBaron(E, 309, .7); motivoTarifa(E, 322.6, .8); motivoTempano(E, 337, .8); valsCaudal(E, 352, 356.6, { v: .45 }); hiloMusical(E, 356.8, 361.4, .4); valsDuplex(E, 361.6, 366, .7);
  for (let k = 0; k < 7; k++) at(AC2.CORCHO[0] + k * 1.4, a => { thump(a, .3, 300); tone(1800, a, .04, .02, 'square'); }); at(AC2.CORCHO[0] + 10, a => pad([38, 41, 45, 48], a, 8, .9, 'sawtooth'));
  at(AC2.APAGON + .2, a => { tone(220, a, .6, .04, 'square', 50); }); temaRoto(E, 401, AC2.END - 1, .7);
  /* ACTO III: el silencio, «lo sé», la trampilla, el Grifo, la jaula, el tubo, la inundación */
  for (let t = 421; t < 440; t += .9) at(t, a => gotaP(a, .7)); at(430.2, a => pad([38, 41, 45], a, 9, .8, 'sawtooth'));
  at(440, a => { tone(880, a, .2, .03, 'square'); }); at(441, a => { creak(a, 1); thump(a + 1.6, .5, 120); }); for (let t = 446; t < 451; t += .4) at(t, a => stepTap(a, .5, 900));
  at(AC3.REVEL[0], a => { for (let k = 0; k < 4; k++) thump(a + k * .45, .7, 80); }); temaGrifo(E, 460, 511, { v: .85 }); at(494, a => { creak(a, 1); bubbles(a, 4, .8); });
  at(AC3.JAULA, a => { thump(a + .4, 1.2, 70); noiseHit(a + .4, .3, { type: 'bandpass', f: 1200, q: 1, vol: .2 }); });
  at(520.4, a => pad([38, 41, 44], a, 7, .6)); for (let t = 520; t < 548; t += 1.6) at(t, a => creak(a, .2)); at(AC3.REJ[0], a => { noiseHit(a, 2.4, { type: 'highpass', f: 1500, vol: .1, atk: .1 }); clang(a, .5); });
  at(AC3.TUBO[0], a => { whoosh(a, 8, 1.2, 200, 2000); noiseHit(a, 8, { type: 'bandpass', f: 600, f2: 1800, q: .6, vol: .1, atk: .3 }); }); theme(E, AC3.TUBO[0] + .3, AC3.TUBO[1] - .2, { drums: true, chords: true, v: .7 });
  at(AC3.RUINA[0], a => { inundaP(a, 28, 1); cristalesP(a + 6, 1); boom(a + 1, .6); }); for (const t of [560, 563.5, 567, 571]) at(t, a => { thump(a, .6, 90); }); temaGrifo(E, 557, 583, { v: .6 });
  at(AC3.LOGO[0], a => bubbles(a, 8, 1)); at(AC3.SALEN[0] + 2, a => { splash(a, 1); splash(a + .3, .8); }); at(586, a => { for (let k = 0; k < 6; k++) noiseHit(a + k * .6, 1, { type: 'lowpass', f: 400, vol: .14, brown: true, atk: .3 }); });
  /* INTERLUDIO: casi mudo; un acorde largo y la lluvia */
  at(INTL.A + 1, a => pad([45, 48, 52], a, 36, .55)); at(INTL.A + 12, a => { tone(1000, a, .1, .015, 'square'); noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .025 }); });
  for (const [d, n] of [[24, 76], [28, 74], [32, 72], [36, 69]]) at(INTL.A + d, a => mbox(n, a, .35));
  /* ACTO IV: Beige, «necesito ayuda», el silbido, cada uno con su tema; el neón; las lámparas; el acta; el plan; el pueblo */
  villain(E, 641, 656, .35); at(655.2, a => pad([50, 54, 57, 62], a, 3.6, .7)); at(658.4, a => { tone(2600, a, .9, .05, 'sine', 2900); });
  motivoBaron(E, 659.6, .8); motivoTempano(E, 665, .8); motivoTarifa(E, 670.4, .8); valsDuplex(E, 675.8, 680.6, .8); hiloMusical(E, 681.2, 686.4, .5); valsCaudal(E, 686.6, 699.4, { v: .55, mayor: true });
  at(702, a => { creak(a, 1); doorSlam(a + 2, .4); }); at(AC4.NEON[0], a => neonP(a, 6, 1)); at(AC4.NEON[1], a => zumbidoJ(a, 6, 2));
  AL.LAMPS.forEach((_, i) => at(724 + i * 1.6, a => { tone(60, a, .3, .05, 'square', 58); noiseHit(a, .04, { type: 'highpass', f: 3000, vol: .05 }); }));
  at(AC4.ACTA[0] + .4, a => keys(a, 8)); for (let k = 0; k < 5; k++) at(AC4.ACTA[0] + 1.5 + k * 1.6, a => { tone(1700, a, .12, .02, 'triangle'); noiseHit(a + .1, .2, { type: 'bandpass', f: 900, vol: .05 }); }); at(AC4.SELLO, a => selloJ(a, 1.5));
  golpe(E, AC4.PLAN[0] + .4, 789.4, { v: .6, motif: true, bpm: 104 }); for (let k = 0; k < 7; k++) at(758 + k * 2.2, a => thump(a, .2, 300));
  at(790, a => { doorSlam(a, .5); vitoresAP(a + .6, 3, .5); }); at(804, a => quack(a, 1, 300)); at(806, a => cloth(a, .8, 1)); at(813.6, a => spyChord(a, .8, 2));
  /* ACTO V: tormenta, el Grifo, las compuertas, la batalla (marcha), el duelo, la rueda, la última gota */
  temaGrifo(E, 821, 856, { v: .6 }); at(AC5.ABREN, a => { chirridoRueda(a, 6, .8); boom(a + 3, .6); }); at(852, a => inundaP(a, 16, 1.1));
  at(857, a => olaJ(a, 1.2)); marchaALMA(E, 868.2, 917.8, { v: .85 }); at(AC5.HIELO, a => hieloP(a, 1.4)); at(880, a => copiaP(a, 10, .8)); at(880.2, a => megafonoJ(a, .8)); for (let t = 884; t < 900; t += .55) at(t, a => thump(a, .2, 140));
  at(890, a => secadorAP(a, 10, 1)); at(896, a => { clacE(a, 1); }); at(905, a => crujeHielo(a, 1)); at(AC5.GRIETA, a => { crujeHielo(a, 1.4); cristalesP(a + .2, 1); boom(a + .5, .8); }); at(916, a => { olaJ(a - 1, 1); boingJ(a + .1, 1.6); splash(a + .2, 1.2); });
  at(918, a => { for (let k = 0; k < 20; k++) tone(1200 + hsh(k, 3) * 1400, a + k * .35, .1, .02, 'square'); noiseHit(a, 8, { type: 'highpass', f: 2500, vol: .03 }); }); at(926, a => vitoresAP(a, 3, .7));
  theme(E, 930.2, 944.6, { drums: true, chords: true, v: .75, up: -2 }); at(942, a => { inundaP(a, 3.6, 1); }); at(AC5.CAE, a => whoosh(a, 2, 1, 2000, 300)); at(AC5.SUBE[0], a => secadorAP(a, 6, 1.2)); motivoBaron(E, 950.4, 1);
  marchaALMA(E, 956, 971.6, { v: .7 }); at(956.4, a => monedasP(a, 5, 1.2)); at(958, a => hieloP(a, 1.2)); at(962.4, a => crujeHielo(a, 1)); at(965.4, a => { whoosh(a, .5, .8, 600, 2200); thump(a + 2.6, .6, 120); });
  at(972, a => { chirridoRueda(a, 4, .6); }); for (const [, , , t0] of RUEDA_EQ) at(t0, a => { stepTap(a, 1, 900); tone(NT(62 + Math.round((t0 - 978) / 1.5) * 2), a + .2, .5, .03, 'triangle'); });
  at(AC5.GIRA[0], a => chirridoRueda(a, 6, 1.4)); marchaALMA(E, 990, 999.5, { v: 1, mel: true }); at(997.6, a => chirridoRueda(a, 2, 1.6)); at(999.6, a => { clacE(a, 1.6); boom(a + .1, .7); });
  at(AC5.ULTIMA, a => gotaP(a, 2.2)); at(1004.6, a => pad([50, 54, 57, 62, 66], a, 6, .9)); at(1006, a => vitoresAP(a, 3.6, .5));
  /* EPÍLOGO: el sol, el tema de Ramiro entero (en mayor, caja de música), el teléfono, la placa, «Ya no», el cuac */
  theme(E, EPI.A + .6, 1023.6, { drums: false, box: true, chords: true, v: .55, up: 3 }); at(1014.4, a => { for (let k = 0; k < 3; k++) tone(1400, a + k * .5, .3, .02, 'square'); }); at(1024.2, a => { for (const n of [79, 83, 86, 91]) mbox(n, a + (n - 79) * .03, .7); });
  at(1032, a => pad([45, 48, 52], a, 8, .5)); hiloMusical(E, 1040, 1049.6, .35); at(1042, a => { tone(1000, a, .1, .015, 'square'); noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .025 }); }); at(1054, a => quack(a, 1, 300));
  /* CARTEL: el neón y el tema completo */
  at(CAR.A + .8, a => neonP(a, 1.4, 1)); theme(E, CAR.A + 1.6, CAR.END - 1.5, { drums: true, chords: true, v: .85 }); at(CAR.END - 1.6, a => spyChord(a, .9, 2));
  return E;
}
function clang(at, v = 1) { for (const [f, d, a] of [[880, .9, .05], [1320, .6, .03], [440, 1.1, .03]]) tone(f, at, d, a * v, 'triangle', f * .99); }
function filmAudioInitAP() { AU.vol = 2.6; auBed('lluvia', AU.white, 'bandpass', 2600, .4); auBed('lluviaB', AU.brown, 'lowpass', 400, .6); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('room', AU.brown, 'lowpass', 180, .5); }
function filmBedsAP(t, n) { const k = lluviaK(t), interior = win(t, 0, 80) || win(t, 168, 220) || win(t, 240, 290) || win(t, 420, 584) || win(t, 722, 820) || t >= EPI.A, ins = win(t, 352, 400) || win(t, 734, 746) || win(t, 918, 926) || win(t, 1024, 1030);
  bedSet('hiss', .003, n); bedSet('lluvia', (interior ? .006 : .05) * k * (ins ? .4 : 1), n); bedSet('lluviaB', (interior ? .01 : .04) * k, n); bedSet('room', interior ? .02 : 0, n); }
