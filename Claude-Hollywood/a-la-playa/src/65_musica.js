/* =====================================================================
   ¡A LA PLAYA! · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de la playa: surf alegre en la mayor (guitarra de muelles, bajo en corcheas, batería y pandereta), 150 BPM
   · el vals de la marea baja: caja de música y bajo, en fa mayor, tranquilo
   · los tambores de la marea alta: toms y caja; primero pánico, después marcha de trabajo (la cadena de cubos)
   · la lenta de Lola en la radio: piano y una melodía de triángulo, en do mayor, al atardecer
   · foley: las olas que van y vienen (cada ~6 s, como la orilla), gaviotas, el ¡CHSSS! del huevo, la ráfaga,
     los cubos, la arena que cae de los cajones, el timbre de Severino, el silbato, la ola grande, el ¡BOING! y el secador
   ===================================================================== */
/* ---------- foley ---------- */
function olaOrilla(at, v = 1) { noiseHit(at, 1.8, { type: 'lowpass', f: 380, f2: 1500, vol: .1 * v, atk: .9, brown: true }); noiseHit(at + 1.1, 1.4, { type: 'bandpass', f: 2200, q: .5, vol: .045 * v, atk: .1 }); }
function chsssP(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 3800, vol: .1 * v, atk: .02 }); for (let k = 0; k < dur * 30; k++) noiseHit(at + k / 30 + hsh(k, at) * .03, .012, { type: 'highpass', f: 6000, vol: .08 * v * (1 - k / (dur * 30)) }); }
function rafagaP(at, v = 1) { whoosh(at, 1.4, 1.2 * v, 300, 2600); noiseHit(at + .2, 1.2, { type: 'bandpass', f: 700, q: .7, vol: .08 * v, atk: .3 }); }
function cuboP(at, v = 1) { noiseHit(at, .1, { type: 'bandpass', f: 900, q: 1.4, vol: .07 * v }); tone(520, at, .05, .02 * v, 'triangle', 380); }
function arenaP(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 2600, q: .6, vol: .07 * v, atk: .1 }); for (let k = 0; k < dur * 14; k++) noiseHit(at + k / 14, .03, { type: 'highpass', f: 4000, vol: .03 * v }); }
function timbreP(at, dur, v = 1) { for (let k = 0; k < dur * 22; k++) { tone(1800, at + k / 22, .035, .03 * v, 'square'); tone(2400, at + k / 22 + .02, .03, .015 * v, 'square'); } }
function silbatoP(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.value = 2600; l.frequency.value = 28; lg.gain.value = 140; l.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .03); g.gain.setValueAtTime(.05 * v, at + .9); g.gain.linearRampToValueAtTime(0, at + 1.0); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + 1.05); l.start(at); l.stop(at + 1.05); }
function olaGrandeP(at, v = 1) { noiseHit(at, 6, { type: 'lowpass', f: 140, f2: 700, vol: .2 * v, atk: 5.4, brown: true }); tone(48, at + 2, 4, .12 * v, 'sine', 62); }
function golpeOlaP(at, v = 1) { boom(at, .7 * v); noiseHit(at, 2.2, { type: 'bandpass', f: 1400, f2: 500, q: .5, vol: .3 * v, atk: .02 }); for (let k = 0; k < 10; k++) noiseHit(at + .3 + hsh(k, 3) * 1.4, .08, { type: 'highpass', f: 3000, vol: .06 * v }); }
function secadorP(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1200, q: .4, vol: .1 * v, atk: .2 }); tone(140, at, dur, .015 * v, 'sawtooth', 150); }
function mareaSeVa(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 1800, f2: 200, vol: .14 * v, atk: .4, brown: true }); for (let k = 0; k < dur * 3; k++) tone(900 + hsh(k, 1) * 600, at + k / 3, .1, .006 * v, 'sine', 300); }
function redobleP(at, dur, v = 1) { for (let k = 0; k < dur * 24; k++) nsnare(at + k / 24, (.3 + .5 * k / (dur * 24)) * v); }
function cavarP(at, v = 1) { noiseHit(at, .07, { type: 'bandpass', f: 1500 + hsh(at, 2) * 800, q: 1.2, vol: .05 * v }); }
function cajonP(at, v = 1) { noiseHit(at, .3, { type: 'bandpass', f: 500, f2: 900, q: 1.5, vol: .1 * v }); thump(at + .28, .25 * v, 160); }
/* ---------- el tema de la playa ---------- */
const PL_Q = 60 / 150, PL_E = PL_Q / 2;
const PL_BASS = [45, 45, 52, 45, 50, 50, 57, 50, 52, 52, 59, 52, 45, 45, 49, 52];   // la · re · mi · la (corcheas por medio compás)
const PL_RIFF = [[0, 69, 2], [2, 73, 1], [3, 76, 1], [4, 78, 2], [6, 76, 2], [8, 74, 2], [10, 73, 1], [11, 71, 1], [12, 69, 4], [16, 71, 2], [18, 73, 1], [19, 74, 1], [20, 76, 2], [22, 78, 1], [23, 81, 1], [24, 80, 2], [26, 78, 1], [27, 76, 1], [28, 81, 4]];
const PL_CH = [[57, 61, 64], [62, 66, 69], [64, 68, 71], [57, 61, 64]];
function temaPlaya(E, a, b, o = {}) { const v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * PL_Q * 4; if (t0 >= b - .05) break; const ch = PL_CH[bar % 4];
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * PL_E; if (at0 >= b) break; const bn = PL_BASS[(bar % 4) * 4 + Math.floor(k / 2)];
      if (o.bass !== false) E.push([at0, at => tri(bn - 12 + (k % 2 ? 12 : 0), at, PL_E * .85, .95 * v)]);
      if (o.drums !== false) { if (k % 4 === 0) E.push([at0, at => nkick(at, .9 * v)]); if (k % 4 === 2) E.push([at0, at => nsnare(at, .8 * v)]); E.push([at0, at => nhat(at, .7 * v)]); if (k % 2) E.push([at0, at => tamb(at, .9 * v)]); } }
    if (o.chords !== false) for (const d of [1, 3, 5, 7]) if (t0 + d * PL_E < b) E.push([t0 + d * PL_E, at => { for (const n of ch) lead(n, at, PL_E * .7, .1 * v, 'square'); }]);
    if (o.melody !== false && (bar % 8) < 4) for (const [d, n, l] of PL_RIFF) { const st = t0 - (bar % 4) * PL_Q * 4 + d * PL_E; if (st >= t0 && st < t0 + PL_Q * 4 && st < b) E.push([st, at => surf(n, at, l * PL_E * .95, .55 * v, l > 1)]); } } }
/* el jingle de la radio (Lola): cuatro compases sin batería, más fino */
function jingleRadio(E, a, v = 1) { temaPlaya(E, a, a + PL_Q * 16, { v: .45 * v, drums: false, bass: true }); }
/* ---------- el vals de la marea baja ---------- */
const VM_CH = [[41, [57, 60, 65]], [46, [58, 62, 65]], [48, [55, 60, 64]], [41, [57, 60, 65]]], VM_MEL = [72, 74, 76, 77, 0, 76, 74, 72, 70, 69, 0, 0, 72, 74, 76, 79, 77, 76, 74, 76, 72, 72, 0, 0];
function valsMarea(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 92), v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const [bs, ch] = VM_CH[bar % 4];
    E.push([t0, at => tri(bs - 12, at, q * 1.6, .7 * v)]); for (const k of [1, 2]) E.push([t0 + k * q, at => { for (const n of ch) mbox(n + 12, at, .2 * v); }]);
    for (let k = 0; k < 3; k++) { const n = VM_MEL[(bar * 3 + k) % 24]; if (n && t0 + k * q < b) E.push([t0 + k * q, at => mbox(n + 12, at, .65 * v)]); } } }
/* ---------- los tambores de la marea alta ---------- */
function tom(at, n, v = 1) { tone(NT(n), at, .3, .16 * v, 'sine', NT(n) * .55, AU.bM); noiseHit(at, .05, { type: 'lowpass', f: 900, vol: .08 * v, dest: AU.bM }); }
function tamboresMarea(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 132), s16 = q / 4, v = o.v ?? 1;
  for (let k = 0; ; k++) { const at0 = a + k * s16; if (at0 >= b) break; const st = k % 16;
    if (st % 4 === 0) E.push([at0, at => tom(at, st === 0 ? 38 : 43, v)]); if (o.panic ? st % 2 === 1 : (st === 6 || st === 14)) E.push([at0, at => tom(at, 47 + (st % 3) * 2, .6 * v)]);
    if (st === 4 || st === 12) E.push([at0, at => nsnare(at, .9 * v)]); if (o.panic && st % 2 === 0) E.push([at0, at => nhat(at, .5 * v)]);
    if (st === 0 && Math.floor(k / 16) % 2 === 0) E.push([at0, at => pad(o.panic ? [45, 48, 52, 55] : [45, 52, 57], at, q * 8, .7 * v, 'sawtooth')]);
    if (!o.panic && st === 0) E.push([at0, at => { for (const n of [69, 72, 76]) lead(n - 12, at, q * .5, .2 * v, 'square'); }]); } }
/* ---------- la lenta de Lola ---------- */
const LL_CH = [[48, [60, 64, 67]], [45, [60, 64, 69]], [41, [60, 65, 69]], [43, [59, 62, 67]]], LL_MEL = [[0, 76, 2], [2, 74, 1], [3, 72, 1], [4, 72, 3], [8, 74, 2], [10, 72, 1], [11, 69, 1], [12, 69, 3], [16, 72, 2], [18, 74, 1], [19, 76, 1], [20, 77, 3], [24, 76, 2], [26, 74, 2], [28, 72, 4]];
function lentaLola(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 72), v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const [bs, ch] = LL_CH[bar % 4];
    E.push([t0, at => tri(bs - 12, at, q * 3.8, .7 * v)]); for (const k of [0, 1, 2, 3]) if (t0 + k * q < b) E.push([t0 + k * q, at => { for (const n of ch) piano(n, at, (k ? .25 : .4) * v); }]);
    if (bar % 2 === 1) E.push([t0 + q * 2, at => nsnare(at, .25 * v)]);
    for (const [d, n, l] of LL_MEL) { const bi = Math.floor(d / 8); if (bi !== bar % 4) continue; const st = t0 + (d - bi * 8) * q / 2; if (st < b) E.push([st, at => lead(n, at, l * q / 2 * .95, .3 * v, 'triangle')]); } } }
/* ---------- la partitura ---------- */
function filmEventsP() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* las olas de la orilla (cada ~6 s, como pyShore) en las escenas de playa, y gaviotas de vez en cuando */
  for (let t = 1; t < CAR.A - 1; t += 5.98) if (!win(t, TITU.A - 1, TITU.END) && !win(t, ...PRO.CAL) && !win(t, ...PRO.TAB) && !win(t, ...BAJ.CAJON)) at(t, a => olaOrilla(a, t > ATA.A ? .7 : 1));
  for (let t = 3; t < CAR.A; t += 7 + hsh(t, 3) * 6) if (!win(t, TITU.A, TITU.END)) at(t, a => gull(a, .7));
  /* PRÓLOGO: el amanecer, el calendario, la radio de Lola, la tabla de mareas y la ficha al cajón */
  at(.4, a => pad([57, 61, 64, 69], a, 4.2, .6)); for (let k = 0; k < 6; k++) at(1 + k * .6, a => mbox([69, 73, 76, 81, 76, 73][k], a, .35));
  at(PRO.CAL[0], a => { pad([50, 53, 57], a, 4, .5); for (const [d, n] of [[.4, 72], [1.0, 69], [1.6, 65]]) mbox(n, a + d, .4); }); at(PRO.CAL[0] + 1.8, a => tone(220, a, .7, .03, 'triangle', 196));
  at(PRO.LOLA, a => { tone(1000, a, .1, .02, 'square'); noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .04 }); }); jingleRadio(E, PRO.LOLA + .3);
  for (let t = PRO.SEV[0]; t < PRO.SEV[1]; t += .36) at(t, a => stepTap(a, .5, 1400)); at(PRO.TAB[0], a => paperFlip(a, .8));
  for (let t = PRO.TAB[0] + .5; t < PRO.TAB[1]; t += 1) at(t, a => tone(1500, a, .03, .015, 'square'));
  at(PRO.FICHA[0] + .9, a => cajonP(a, 1)); at(PRO.FICHA[1] - .2, a => mbox(81, a, .4));
  /* TÍTULOS: el tema de la playa, la pelota que rebota y la ola que escribe */
  temaPlaya(E, TITU.A + .1, TITU.END - .1, { v: 1 }); for (let k = 1; k < 6; k++) at(TITU.A + k / .9, a => boing(a)); at(TITU.A + 3.4, a => olaJ(a, .8));
  /* LA LLEGADA: el desfile por el paseo, los números de Beige, las toallas, el megáfono */
  temaPlaya(E, LLE.A + .2, LLE.NUM[0], { v: .75 }); for (let t = LLE.A + .2; t < LLE.DESF[1]; t += .3) at(t, a => stepTap(a, .5, 700 + hsh(t, 3) * 400));
  temaPlaya(E, LLE.NUM[0], LLE.MEGA[0], { v: .45, drums: false, melody: false }); for (const t of [57.0, 59.6]) at(t, a => paperFlip(a, 1));
  TOALLAS.forEach((_, i) => at(LLE.TOALLAS[0] + i * .6, a => cloth(a, .7, .8)));
  for (const t of [80.4, 82.8, 86.0, 91.6]) at(t - .15, a => megafonoJ(a, .8)); at(93.0, a => { vitoresJ(a, 2.2, .8); aplausoJ(a, 2.4, .7); }); temaPlaya(E, 94.0, LLE.END - .3, { v: .5, melody: false });
  /* LOS GAGS: el calor y el ¡CHSSS!, la gaviota, Fermín blandito, Beige en fila, la ráfaga */
  temaPlaya(E, GAG.A + .2, GAG.HUEVO - .2, { v: .45, drums: false }); at(104.0, a => noiseHit(a, 4, { type: 'highpass', f: 3000, vol: .02, atk: 2 })); at(GAG.HUEVO, a => { noiseHit(a - .1, .04, { type: 'bandpass', f: 2600, q: 2, vol: .15 }); chsssP(a + .1, 2.2, 1); });
  temaPlaya(E, 112.0, GAG.BLANDO[0], { v: .5 }); at(GAG.GAV[0], a => gull(a, 1.4)); at(117.7, a => { whoosh(a - .2, .4, 1, 900, 2600); gull(a + .2, 1.6); }); at(119.4, a => gull(a, 1.2));
  at(GAG.BLANDO[0] + .5, a => wobble(a, 1.6, .8)); at(132.0, a => wobble(a, 1.2, .6)); valsMarea(E, GAG.BLANDO[0] + .4, GAG.TUMBA[0], { v: .35, bpm: 70 });
  at(GAG.TUMBA[0], a => { cloth(a, .4, .8); thump(a + .2, .2, 120); }); at(GAG.TUMBA[1], a => tone(660, a, .1, .03, 'square')); for (let k = 0; k < 6; k++) at(GAG.FILA[0] + k * .6, a => stepTap(a, .8, 900));
  temaPlaya(E, GAG.FILA[1], GAG.RAFAGA[0] - .2, { v: .5, melody: false }); at(GAG.RAFAGA[0], a => rafagaP(a, 1.2)); for (let t = 151.4; t < 156.8; t += .14) at(t, a => stepTap(a, .6, 1700));
  temaPlaya(E, GAG.RAFAGA[0] + .4, GAG.END - .4, { v: .7, bpm: 160 }); at(GAG.SOMBRA[1], a => mbox(84, a, .5));
  /* LA MAREA BAJA: el mar que se va, el vals, Ramiro en la charca, el cajón con arena, el reloj */
  at(BAJ.MAREA[0], a => mareaSeVa(a, BAJ.MAREA[1] - BAJ.MAREA[0], 1)); valsMarea(E, 166.0, BAJ.CAJON[0] - .2, { v: .55 });
  at(179.0, a => quack(a, .9, 300)); at(BAJ.CAJON[0] + .1, a => { cajonP(a, 1); arenaP(a + .4, 1.4, .6); }); at(210.6, a => tone(330, a, .3, .02, 'triangle', 300));
  valsMarea(E, BAJ.CAJON[1] + .2, BAJ.RELOJ[0], { v: .4 }); at(BAJ.RELOJ[0], a => { tictacJ(a, 6, .8); noiseHit(a, 5.6, { type: 'bandpass', f: 600, f2: 2600, q: .6, vol: .05, atk: 4 }); });
  /* EL CONCURSO: el silbato, el tema de la playa, las palas, el fantasmita, la torre torcida, la risa de Beige, el reloj */
  at(223.0 - .15, a => megafonoJ(a, .8)); at(CON.PITO, a => silbatoP(a, 1)); temaPlaya(E, CON.PITO + 1.2, CON.SEV[0] - .2, { v: .7 });
  for (let t = 226.6; t < 262; t += .5 + hsh(t, 4) * .4) at(t, a => cavarP(a, .8)); at(242.6, a => ohhJ(a, .5)); at(CON.TORRE[1] - .2, a => { tone(880, a, .3, .03, 'triangle', 600); });
  at(CON.RIE[0], a => risaBeigeJ(a, 1, 8)); at(CON.SEV[0], a => spyChord(a, .3, 1)); for (let t = CON.SEV[0] + .4; t < CON.END; t += 1) at(t, a => tone(1500, a, .03, .02, 'square'));
  /* LA MAREA ALTA: el timbre, el mar que vuelve, el pánico, ¡ORDEN! (silencio), la cadena, los cajones, la ola grande, ¡BOING!, la isla, el secador */
  at(ALT.ALARMA, a => timbreP(a, 2.6, 1)); at(ALT.MAREA[0], a => { olaJ(a, 1); noiseHit(a, 10, { type: 'lowpass', f: 300, f2: 900, vol: .12, atk: 3, brown: true }); });
  tamboresMarea(E, 296.0, ALT.ORDEN - .05, { panic: true, bpm: 150, v: .9 }); at(298.4, a => vitoresJ(a, 3, .4));
  at(ALT.ORDEN, a => { thump(a, 1.2, 70); noiseHit(a, .06, { type: 'bandpass', f: 1400, vol: .2 }); });
  tamboresMarea(E, 305.6, ALT.OLA[0] - .2, { bpm: 120, v: .8 }); for (let t = ALT.DIQUE[0] + .3; t < ALT.OLA[0]; t += .55) at(t, a => cuboP(a, .8));
  at(ALT.CAJONES[0], a => { cajonP(a, 1.2); arenaP(a + .3, 3.6, 1); }); at(ALT.CAJONES[0] + 2.8, a => mbox(81, a, .4)); at(ALT.HUECO, a => { for (const n of [57, 60, 64]) lead(n, a, .4, .4, 'pulse'); });
  at(ALT.OLA[0], a => olaGrandeP(a, 1.1)); at(332.0, a => pad([45, 48, 51, 54], a, 6, .9, 'sawtooth')); at(336.0, a => redobleP(a, 2, .7));
  at(ALT.GOLPE, a => { golpeOlaP(a, 1.2); boingJ(a + .05, 1.6); splash(a + .2, 1.4); }); at(ALT.GOLPE + 1.2, a => boingJ(a, .7));
  at(ALT.ISLA + 1.2, a => { for (const n of [69, 73, 76, 81]) mbox(n, a + (n - 69) * .03, .7); }); at(ALT.ISLA + 1.4, a => { vitoresJ(a, 4, 1); aplausoJ(a + .3, 4, 1); }); temaPlaya(E, ALT.ISLA + 3, ALT.BARON[0], { v: .7 });
  at(ALT.BARON[0], a => whoosh(a, 2, .6, 300, 900)); at(350.0, a => secadorP(a, ALT.BARON[1] - 350, 1)); temaPlaya(E, ALT.BARON[0] + 1, ALT.END - .6, { v: .4, drums: false });
  /* EL ATARDECER: el redoble, el castillo de todos, Beige enterrado, la lenta de Lola, el cuac */
  at(ATA.A + .4, a => pad([57, 61, 64], a, 1.6, .5)); at(361.6, a => redobleP(a, 3, .8)); at(ATA.GANA, a => { for (const [d, n] of [[0, 69], [.15, 73], [.3, 76], [.5, 81]]) lead(n, a + d, .4, .4, 'square'); pad([57, 61, 64, 69], a + .5, 2.4, 1); });
  at(ATA.GANA + .6, a => { vitoresJ(a, 3, .9); aplausoJ(a, 3, .9); }); valsMarea(E, 368.4, ATA.LENTA - .4, { v: .45, bpm: 84 }); for (let t = ATA.ENTIERRO[0]; t < ATA.ENTIERRO[1]; t += .4) at(t, a => cavarP(a, .7)); at(380.4, a => risaBeigeJ(a, .9, 8));
  at(ATA.LENTA - .3, a => { tone(1000, a, .1, .02, 'square'); noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .04 }); }); lentaLola(E, ATA.LENTA + .2, ATA.END - .4, { v: .8 }); at(394.6, a => quack(a, .9, 300));
  /* CARTEL: el tema sin batería, el boli que tacha y escribe «1», el acorde final */
  temaPlaya(E, CAR.A + .2, CAR.CAL[1] - .2, { v: .5, drums: false }); at(409.4, a => noiseHit(a, .5, { type: 'highpass', f: 3000, vol: .05 })); at(411.0, a => noiseHit(a, .6, { type: 'bandpass', f: 2600, q: .6, vol: .05 }));
  at(412.4, a => { for (const n of [76, 81, 85, 88]) mbox(n, a + (n - 76) * .03, .7); }); at(CAR.CAL[1], a => { pad([57, 61, 64, 69], a, 3.6, 1); surf(69, a, .8, .5, true); });
  return E;
}
function filmAudioInitP() { AU.vol = 2.8; auBed('mar', AU.brown, 'lowpass', 420, .6); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 900, .4); }
function filmBedsP(t, n) { const playa = !win(t, TITU.A, TITU.END) && t < CAR.A && !win(t, ...PRO.CAL) && !win(t, ...PRO.TAB) && !win(t, ...BAJ.CAJON);
  bedSet('hiss', .003, n); bedSet('mar', playa ? (t > ATA.A ? .035 : .05) : 0, n); bedSet('viento', playa ? (win(t, ...GAG.RAFAGA) ? .03 : .006) : 0, n); }
