/* =====================================================================
   EL PATO DE ORO · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de espías de Ramiro (bajo de surf, caja y acorde de espía): títulos, cuartel, cebo, clímax y cartel
   · el tema de atracos: contrabajo que camina, vibráfono, escobillas y un motivo de cuatro notas (el equipo, el plan, el camino, los láseres)
   · el tema de Don Caudal: un vals lento de caja de música que suena «dentro» de él (en menor; en mayor al final)
   · la banda de la inauguración (fanfarria de metales y caja) y los aplausos
   · foley: el dial (clic, clic, ¡CLAC!), la puerta acorazada, la grúa, el camión, la mosca, los láseres (¡PIP!), el ¡ACHÍS!, el agua y las burbujas
   ===================================================================== */
const EPV = 1;
function clicE(at, v = 1) { noiseHit(at, .012, { type: 'highpass', f: 5000, vol: .08 * v }); tone(2600, at, .02, .02 * v, 'square', 2200); }
function clacE(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 2200, q: 1.5, vol: .28 * v }); tone(420, at, .06, .08 * v, 'square', 200); thump(at, .4 * v, 120); }
function tinE(at, v = 1) { tone(2400, at, .5, .03 * v, 'triangle', 2390); tone(3600, at, .3, .015 * v, 'sine'); }
function puertaAcE(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 300, vol: .2 * v, atk: .2, brown: true }); tone(55, at, dur, .06 * v, 'sawtooth', 50); for (let k = 0; k < 4; k++) clangE(at + dur * (.2 + k * .2), .4 * v); }
function clangE(at, v = 1) { for (const [f, d, a] of [[880, .9, .05], [1320, .6, .03], [440, 1.1, .03]]) tone(f, at, d, a * v, 'triangle', f * .99); noiseHit(at, .05, { type: 'highpass', f: 3000, vol: .12 * v }); }
function cerrojosE(at, v = 1) { for (let k = 0; k < 8; k++) { noiseHit(at + k * .06, .04, { type: 'bandpass', f: 1600, q: 2, vol: .12 * v }); tone(300, at + k * .06, .05, .04 * v, 'square', 180); } }
function gruaE(at, dur, v = 1) { tone(180, at, dur, .03 * v, 'sawtooth', 240); tone(360, at, dur, .012 * v, 'square', 480); for (let k = 0; k < dur * 6; k++) noiseHit(at + k / 6, .03, { type: 'highpass', f: 4200, vol: .03 * v }); }
function motorE(at, dur, v = 1, sale) { tone(sale ? 55 : 95, at, dur, .05 * v, 'sawtooth', sale ? 120 : 50); tone(sale ? 110 : 190, at, dur, .015 * v, 'square', sale ? 240 : 100); noiseHit(at, dur, { type: 'lowpass', f: 380, vol: .08 * v, atk: sale ? .1 : dur * .5, brown: true }); }
function frenoE(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 3000, q: 4, vol: .04 * v, atk: .05 }); noiseHit(at + .5, .4, { type: 'highpass', f: 2400, vol: .06 * v, atk: .02 }); }
function puertaCamE(at, v = 1) { thump(at, .5 * v, 110); noiseHit(at, .08, { type: 'bandpass', f: 900, q: 1, vol: .14 * v }); }
function buzzE(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 210; l.frequency.value = 7; lg.gain.value = 26; l.connect(lg); lg.connect(o.frequency);
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.2; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.022 * v, at + .1); g.gain.setValueAtTime(.022 * v, at + dur - .15); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05); l.start(at); l.stop(at + dur + .05); }
function pipE(at, v = 1) { tone(1760, at, .09, .05 * v, 'square'); tone(880, at + .1, .2, .04 * v, 'square', 440); noiseHit(at + .05, .2, { type: 'highpass', f: 3500, vol: .08 * v }); }
function laserHumE(at, dur, v = 1) { tone(2900, at, dur, .004 * v, 'sine', 2950); tone(120, at, dur, .01 * v, 'sawtooth', 121); }
function achisE(at, v = 1) { noiseHit(at, .22, { type: 'bandpass', f: 1800, f2: 3200, q: .8, vol: .08 * v, atk: .18 }); noiseHit(at + .26, .3, { type: 'highpass', f: 1500, vol: .3 * v, atk: .005 }); quack(at + .3, .8, 360); }
function burbujasE(at, dur, v = 1) { for (let k = 0; k < dur * 7; k++) { const a = at + k / 7 + hsh(k, at) * .1; tone(500 + hsh(k, 3) * 700, a, .08, .02 * v, 'sine', 1400 + hsh(k, 4) * 900); } }
function aguaE(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 500, vol: .12 * v, atk: .2, brown: true }); }
function sprayE(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 4000, vol: .1 * v, atk: .02 }); }
function flashE(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 6000, vol: .1 * v }); tone(1800, at + .05, .5, .015 * v, 'sine', 5200); }
function relojE(at, v = 1) { tone(1500, at, .03, .02 * v, 'square'); }
function cheerE(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1400, q: .5, vol: .06 * v, atk: dur * .2 }); for (let k = 0; k < dur * 6; k++) tone(500 + hsh(k, at) * 400, at + k / 6, .2, .006 * v, 'triangle', 700 + hsh(k, 2) * 500); }
function abrirE(at, v = 1) { creak(at, .8 * v); tone(330, at, .4, .03 * v, 'triangle', 300); }
/* ---------- la banda de la inauguración ---------- */
function fanfarriaE(at, v = 1) { const N = [[60, 0], [64, .18], [67, .36], [72, .54], [67, .9], [72, 1.08]]; for (const [n, d] of N) { lead(n, at + d, .3, .45 * v, 'sawtooth'); lead(n - 12, at + d, .3, .25 * v, 'square'); } pad([48, 55, 60, 64], at + 1.08, 1.6, 1.2 * v, 'sawtooth'); for (let k = 0; k < 10; k++) noiseHit(at + k * .06, .04, { type: 'highpass', f: 1800, vol: .05 * v }); }
function bandaE(E, a, b, v = 1) { const q = .5; const MEL = [72, 74, 76, 72, 77, 76, 74, 72, 71, 72, 74, 79, 77, 76, 74, 72]; for (let k = 0; ; k++) { const t0 = a + k * q; if (t0 >= b) break;
  E.push([t0, at => tri((k % 2 ? 43 : 36) + (Math.floor(k / 8) % 2 ? 5 : 0), at, q * .8, .9 * v)]); if (k % 2) E.push([t0, at => { for (const n of Math.floor(k / 8) % 2 ? [53, 57, 60] : [52, 55, 60]) lead(n, at, q * .4, .12 * v, 'square'); }]); E.push([t0, at => lead(MEL[k % 16], at, q * .85, .3 * v, 'sawtooth')]);
  if (k % 2 === 1) E.push([t0, at => noiseHit(at, .06, { type: 'bandpass', f: 1800, q: 1, vol: .06 * v })]); } }
/* ---------- el tema de atracos: contrabajo que camina, vibráfono y escobillas (swing) ---------- */
function vibes(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.value = NT(n); l.frequency.value = 5.5; lg.gain.value = .35; const tg = ac.createGain(); tg.gain.value = .65; l.connect(lg); lg.connect(tg.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .005); g.gain.exponentialRampToValueAtTime(.001, at + dur); o.connect(tg); tg.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .05); l.start(at); l.stop(at + dur + .05); }
const GOL_BASS = [[45, 48, 50, 52], [50, 53, 55, 57], [45, 48, 50, 52], [52, 51, 50, 49]], GOL_CH = [[57, 60, 64, 67], [62, 65, 69, 72], [57, 60, 64, 67], [64, 68, 71, 74]], GOL_MOT = [[0, 69], [1.5, 72], [2, 76], [3, 75]];
function golpe(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 116), v = o.v ?? 1, sw = q * .62;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const B = GOL_BASS[bar % 4];
    for (let k = 0; k < 4; k++) { const at0 = t0 + k * q; if (at0 >= b) break; E.push([at0, at => tri(B[k] - 12, at, q * .85, 1.0 * v)]);
      if (o.brush !== false) { E.push([at0, at => noiseHit(at, q * .7, { type: 'bandpass', f: 4000, q: .5, vol: .012 * v, atk: q * .4 })]); if (k % 2) E.push([at0, at => noiseHit(at, .06, { type: 'bandpass', f: 2600, q: .8, vol: .05 * v })]); E.push([at0 + sw, at => noiseHit(at, .03, { type: 'highpass', f: 6000, vol: .02 * v })]); } }
    if (o.vibes !== false) for (const d of [q * 1 + sw - q, q * 3 + sw - q]) E.push([t0 + q + d, at => { for (const n of GOL_CH[bar % 4]) vibes(n, at, 1.2, .5 * v); }]);
    if (o.motif && bar % 2 === 0) for (const [d, n] of GOL_MOT) if (t0 + d * q < b) E.push([t0 + d * q, at => vibes(n + 12, at, 1.4, 1.1 * v)]); } }
/* ---------- el vals de Don Caudal: caja de música, lento ---------- */
const VC_CH = [[45, [57, 60, 64]], [41, [57, 60, 65]], [43, [55, 59, 62]], [40, [56, 59, 64]]], VC_MEL = [76, 74, 72, 74, 72, 69, 72, 71, 69, 68, 0, 0, 76, 77, 76, 74, 72, 71, 72, 69, 68, 69, 0, 0];
function valsCaudal(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 96), v = o.v ?? 1, up = o.mayor ? 3 : 0;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const [bs, ch] = VC_CH[bar % 4];
    E.push([t0, at => tri(bs - 12 + up, at, q * 1.6, .7 * v)]); for (const k of [1, 2]) E.push([t0 + k * q, at => { for (const n of ch) mbox(n + up + 12, at, .22 * v); }]);
    for (let k = 0; k < 3; k++) { const n = VC_MEL[(bar * 3 + k) % 24]; if (n && t0 + k * q < b) E.push([t0 + k * q, at => mbox(n + up + 12, at, .7 * v)]); } } }
function stabE(at, v = 1) { for (const n of [57, 60, 64, 69]) lead(n, at, .3, .5 * v, 'pulse'); tri(33, at, .4, .9 * v); }
function rollE(at, dur, v = 1) { for (let k = 0; k < dur * 22; k++) { const u = k / (dur * 22); noiseHit(at + k / 22, .05, { type: 'highpass', f: 1800, vol: (.03 + .07 * u) * v, dest: AU.bM }); } }
/* ---------- la partitura ---------- */
function filmEventsE() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO: la Junta (órgano frío), el sótano (el vals de Caudal, triste), el periódico y el ¡CLAC! */
  villain(E, .6, PRO.CUT - .6, .55); at(PRO.NUBE, a => { for (let k = 0; k < 6; k++) tone(1200 + k * 200, a + k * .07, .2, .02, 'sine'); });
  for (let t = PRO.IN[0]; t < PRO.IN[1]; t += .34) at(t, a => stepTap(a, .6, 900)); for (let t = PRO.OUT[0]; t < PRO.OUT[1]; t += .34) at(t, a => stepTap(a, .6, 900));
  at(PRO.LIFT[0], a => gruaE(a, PRO.LIFT[1] - PRO.LIFT[0], .6)); at(PRO.LIFT[1], a => thump(a, .6, 70)); at(PRO.GATE[0], a => { noiseHit(a, .5, { type: 'bandpass', f: 1400, q: 1, vol: .06 }); });
  valsCaudal(E, PRO.LIFT[1] + .4, PRO.CLAC - .4, { v: .6 }); at(PRO.INS[0], a => cloth(a, .4, .8));
  at(PRO.CLAC - 1, a => { for (let k = 0; k < 6; k++) clicE(a + k * .15, .9); }); at(PRO.CLAC, a => { clacE(a, 1.3); spyChord(a + .2, .7, 1.6); });
  /* TÍTULOS: el dial y el tema de espías */
  for (let k = 0; k < 18; k++) at(TITE.A + k * (1 / 6), a => clicE(a, .7)); at(TITE.A, a => spyChord(a, .8, 1.4)); theme(E, TITE.A + .2, TITE.END - .1, { drums: true, chords: true, v: 1 });
  at(TITE.A + 9, a => { puertaAcE(a, 1.4, .6); cerrojosE(a, .6); });
  /* LA INAUGURACIÓN: la banda, la moneda, la hucha, el tijeretazo, la estatua, los aplausos, el flash */
  at(INA.A + .2, a => fanfarriaE(a, .8)); bandaE(E, INA.A + 2.2, INA.DISC - .2, .6); at(INA.A, a => cheerE(a, 3, .8)); at(66.0, a => { aplausoJ(a, 2.4, .7); cheerE(a, 2, .6); });
  at(INA.MONEDA[0] + .3, a => tinE(a, 1)); at(INA.MONEDA[1] - .1, a => splash(a, .5)); for (let t = INA.TREM[0]; t < INA.CLAC; t += .32) at(t, a => clicE(a, 1)); at(INA.CLAC, a => { clacE(a, 1.1); for (let k = 0; k < 5; k++) tinE(a + .2 + k * .12, .6); });
  valsCaudal(E, 73.6, 80.2, { v: .35, mayor: true });   /* un guiño: el vals de Caudal, en mayor, en la plaza */
  bandaE(E, INA.CINTA - .4, INA.CORTE - .2, .35); at(INA.CORTE - 1.6, a => rollE(a, 1.6, .9)); at(INA.CORTE, a => snipN2(a, 1.2)); at(INA.VEIL[0], a => cloth(a, .8, 1)); at(INA.VEIL[1] - .4, a => { fanfarriaE(a, 1); aplausoJ(a + .6, 3, 1); cheerE(a + .4, 3, 1); });
  at(INA.MIC[1] + .2, a => tone(1200, a, .3, .01, 'sine', 1180)); at(INA.APL, a => { aplausoJ(a, 3, 1); cheerE(a, 2.6, .8); }); bandaE(E, INA.APL + 3, INA.FLASH - .6, .3);
  at(INA.FLASH, a => flashE(a, 1)); at(INA.FLASH + .4, a => spyChord(a, .6, 1.6)); at(INA.NOCHE[0], a => pad([45, 52, 57], a, 3.4, .6));
  /* EL ROBO: grillos, el camión sin luces, la grúa, el vals de Caudal, el papelito y el ¿pío? */
  for (let t = ROB.A + .5; t < ROB.END; t += .45) at(t, a => tone(4200 + hsh(t, 3) * 300, a, .04, .006, 'sine'));
  at(ROB.TRUCK[0], a => motorE(a, ROB.TRUCK[1] - ROB.TRUCK[0], .9)); at(ROB.TRUCK[1] - .5, a => frenoE(a, .8)); at(ROB.BEC, a => { puertaCamE(a, .8); puertaCamE(a + .3, .8); }); for (let t = ROB.BEC; t < ROB.BEC + 1.2; t += .22) at(t, a => stepTap(a, .4, 1600));
  at(ROB.CAUDAL[0], a => { puertaCamE(a, 1); thump(a + .4, .5, 80); }); valsCaudal(E, ROB.CAUDAL[1], ROB.GO[0] - .3, { v: .5 }); at(ROB.GRUA[0], a => gruaE(a, ROB.GRUA[1] - ROB.GRUA[0], .9)); at(ROB.GRUA[1] - .2, a => thump(a, .7, 70));
  at(ROB.PAPEL, a => cloth(a, .3, .6)); at(ROB.GO[0], a => motorE(a, ROB.GO[1] - ROB.GO[0], .9, true)); at(ROB.PIO, a => tone(2400, a, .12, .03, 'triangle', 2900));
  /* EL CUARTEL: el tubo, las pantallas, el tema de espías bajito, la postal, el espray */
  at(CTL.TUBE[0], a => burbujasE(a, 2.2, .7)); theme(E, CTL.A + 2.4, CTL.POSTAL[0] - .3, { drums: false, hats: true, chords: true, melody: false, v: .5 });
  at(CTL.FICHA[0], a => { for (let k = 0; k < 5; k++) tone(1400, a + .3 + k * .5, .05, .02, 'square'); }); at(CTL.POSTAL[0], a => pad([60, 64, 67], a, 3.6, .5)); at(CTL.POSTAL[0] + .6, a => { for (const n of [72, 76, 79]) mbox(n, a + (n - 72) * .05, .5); });
  golpe(E, CTL.LAB[0], CTL.END - .6, { v: .45, vibes: true, motif: false }); at(CTL.SPRAY, a => sprayE(a, 1.4, 1));
  /* EL EQUIPO: el tema de atracos con su motivo; un acorde por tarjeta */
  golpe(E, EQU.A + .2, EQU.RADIO[0] - .4, { v: .8, motif: true }); for (const t of [EQU.LINA[0], EQU.BEIGE[0], EQU.FERMIN[0]]) at(t + .3, a => { stabE(a, .8); });
  at(EQU.BEIGE[0] + 6.4, a => { noiseHit(a, .3, { type: 'bandpass', f: 600, vol: .1 }); thump(a + .25, .3, 140); });
  at(EQU.RADIO[0] - .2, a => { tone(1000, a, .1, .02, 'square'); noiseHit(a, .4, { type: 'bandpass', f: 2400, q: .6, vol: .04 }); }); at(EQU.RADIO[1] + .6, a => spyChord(a, .7, 1.8)); golpe(E, EQU.RADIO[1] + 2, EQU.END - .3, { v: .6, motif: false });
  /* EL CEBO: noche, la mosca, el camión, la lupa (vals), toc-toc, la grúa */
  for (let t = CEB.A + .5; t < CEB.END; t += .45) at(t, a => tone(4200 + hsh(t, 3) * 300, a, .04, .006, 'sine'));
  at(CEB.MOSCA[0] - 1, a => buzzE(a, 3.6, 1)); at(CEB.LUPA[1] - 4.6, a => buzzE(a, 1.6, .8)); golpe(E, CEB.A + .4, CEB.TRUCK[0] - .3, { v: .5, vibes: false, motif: true });
  at(CEB.TRUCK[0], a => motorE(a, CEB.TRUCK[1] - CEB.TRUCK[0], .9)); at(CEB.TRUCK[1] - .5, a => frenoE(a, .8)); valsCaudal(E, CEB.LUPA[0], CEB.GRUA[0] - .3, { v: .5 });
  at(CEB.TOC[0], a => { thump(a, .6, 300); thump(a + .3, .6, 300); }); at(CEB.GRUA[0], a => gruaE(a, CEB.GRUA[1] - CEB.GRUA[0], .9)); at(CEB.GO[0], a => motorE(a, CEB.GO[1] - CEB.GO[0], .9, true)); at(CEB.GO[1], a => spyChord(a, .6, 1.4));
  /* EL CAMINO: el motor, la ciudad, el tema de atracos rápido */
  at(CAM_.A, a => motorE(a, CAM_.DENTRO[0] - CAM_.A, .6)); golpe(E, CAM_.A + .2, CAM_.END - .3, { v: .7, bpm: 132, motif: true }); at(CAM_.DENTRO[0], a => { buzzE(a, 5, .7); motorE(a, 6, .4); });
  for (let t = CAM_.TANDEM[0]; t < CAM_.END; t += .9) at(t, a => tone(1800, a, .03, .008, 'triangle'));
  /* LA GALERÍA: el vals de Caudal (su monólogo), el reloj, el juego de las estatuas (un pizzicato por vuelta), el despacho */
  for (let t = BOV.BEC[0]; t < BOV.BEC[1]; t += .22) at(t, a => stepTap(a, .4, 1600)); valsCaudal(E, BOV.A + 4.6, 393.2, { v: .65 });
  for (let t = 383.6; t < 386; t += 1) at(t, a => relojE(a, 1));
  for (const [a0, b0] of BOV.TURN) { for (let k = 0; k < 4; k++) at(a0 + k * .4, a => tri(57 + k * 2, a, .2, .8)); at(b0, a => stabE(a, .7)); at(b0 - .4, a => buzzE(a, 1.2, .6)); }
  at(BOV.OFFICE[0], a => abrirE(a, 1)); at(BOV.OFFICE[1] - .4, a => doorSlam(a, .5)); at(BOV.BAJA[0] + .2, a => thump(a + .3, .5, 160)); at(BOV.COGE[0], a => { tinE(a, .8); thump(a + .2, .3, 120); });
  golpe(E, BOV.OFFICE[1], BOV.END - .3, { v: .55, vibes: false, motif: true, bpm: 100 });
  /* LOS LÁSERES: zumbido, el tema bajito, los PIP; Lina cae del conducto; la cerradura de Fermín */
  at(LAS.A, a => laserHumE(a, LAS.FUERA[0] - LAS.A, 1)); golpe(E, LAS.A + .3, LAS.REB - .2, { v: .5, vibes: false, motif: true });
  at(LAS.REB, a => { pipE(a + .3, 1); stabE(a, .6); }); for (const p of LAS.PIPS) at(p, a => pipE(a, 1)); golpe(E, LAS.PIPS[3] + .6, LAS.FUERA[0] - .3, { v: .55, motif: false });
  at(LAS.VENT[0] - .6, a => { clangE(a, .5); noiseHit(a, .4, { type: 'bandpass', f: 800, vol: .08 }); }); at(LAS.VENT[1], a => thump(a, .5, 160));
  for (let t = LAS.FUERA[0] + 4; t < LAS.FUERA[1]; t += 1 / 9) if (Math.floor(t * 9) % 3 === 0) at(t, a => clicE(a, .9)); at(LAS.FUERA[0], a => pad([45, 48, 52], a, LAS.FUERA[1] - LAS.FUERA[0], .5, 'sawtooth'));
  theme(E, LAS.RUN[0], LAS.END - .6, { drums: false, hats: true, chords: true, melody: false, v: .7 }); at(LAS.MOSCA - .6, a => buzzE(a, 1.4, .8)); at(LAS.END - 1.4, a => { noiseHit(a, 1.2, { type: 'bandpass', f: 1800, f2: 3000, q: .8, vol: .04, atk: 1 }); });
  /* EL FOSO: ¡ACHÍS!, la alarma, el tema de espías, los chapuzones, bajo el agua, la cerradura, la puerta y el vals en mayor */
  at(FOS.ACHIS, a => achisE(a, 1.2)); at(496.6, a => { cerrojosE(a, 1); }); for (let t = 496.6; t < FOS.ABRE; t += 1.2) at(t, a => { tone(880, a, .25, .03, 'square'); tone(660, a + .3, .25, .03, 'square'); });
  theme(E, 491.0, 499.6, { drums: true, chords: true, v: .7 }); valsCaudal(E, 499.6, FOS.SALTA - .2, { v: .5 }); at(505.0, a => spyChord(a, .6, 1.4));
  at(FOS.SALTA + .7, a => splash(a, 1.2)); at(FOS.BAJO[0], a => { aguaE(a, FOS.BAJO[1] - FOS.BAJO[0], 1); burbujasE(a, 3, 1); pad([57, 60, 64], a + 2, 6, .6); }); at(514.2, a => { for (const n of [76, 79, 84]) mbox(n, a + (n - 76) * .04, .6); });
  at(FOS.SUBE, a => { splash(a, .7); quack(a + .3, 1, 300); }); at(FOS.CSALTA + .6, a => splash(a, 1.5)); at(FOS.CBAJO[0], a => { aguaE(a, FOS.GANCHO[1] - FOS.CBAJO[0], 1); burbujasE(a, 4, 1.2); }); valsCaudal(E, FOS.CBAJO[0] + .4, FOS.GANCHO[0], { v: .5, mayor: true });
  theme(E, FOS.GANCHO[0], FOS.TIRAN[1], { drums: true, chords: true, v: .9 }); at(FOS.TIRAN[1] - .3, a => splash(a, 1));
  for (let t = FOS.FERMIN[0] + .2; t < FOS.CLAC; t += 1 / 9) if (Math.floor(t * 9) % 2 === 0) at(t, a => clicE(a, 1)); at(FOS.CLAC - 1.6, a => rollE(a, 1.6, 1)); at(FOS.CLAC, a => { clacE(a, 1.4); cerrojosE(a + .2, 1); stabE(a + .3, .9); });
  at(FOS.ABRE, a => puertaAcE(a, 2.0, 1)); valsCaudal(E, FOS.ABRE + 2.4, FOS.END - .4, { v: .6, mayor: true });
  /* EPÍLOGO: la plaza de día, pájaros, el vals de Caudal en mayor y, al final, el tema de Ramiro */
  for (let t = EPI.A + .5; t < EPI.END; t += 2 + hsh(t, 5) * 2) at(t, a => chirp(a, .5)); valsCaudal(E, EPI.A + .4, EPI.A + 24.6, { v: .55, mayor: true });
  for (const d of [3.4, 6.6, 9.0]) at(EPI.A + d, a => { abrirE(a, .6); tinE(a + .4, .5); }); at(EPI.A + 17.6, a => { for (const n of [76, 79, 84, 88]) mbox(n, a + (n - 76) * .03, .6); }); at(EPI.A + 14, a => { for (let k = 0; k < 3; k++) tone(2400, a + k * .5, .1, .03, 'triangle', 2900); });
  at(EPI.A + 25.6, a => spyChord(a, .7, 1.4)); theme(E, EPI.A + 26.6, EPI.END - .4, { drums: true, chords: true, v: .8 });
  /* CARTEL */
  theme(E, CAR.A + .2, CAR.END - 2.4, { drums: true, chords: true, v: .9 }); at(CAR.END - 2.4, a => { spyChord(a, .9, 2); clacE(a + .3, 1); });
  return E;
}
function snipN2(at, v = 1) { for (const d of [0, .07]) { noiseHit(at + d, .025, { type: 'highpass', f: 5200, vol: .09 * v, dest: AU.bM }); tone(3400 - d * 4000, at + d, .03, .02 * v, 'square', 2600); } }
function filmAudioInitE() { AU.vol = 2.6; auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('city', AU.brown, 'lowpass', 260, .7); auBed('wind', AU.white, 'bandpass', 900, .4); auBed('drip', AU.white, 'bandpass', 2400, 6); }
function filmBedsE(t, n) { const ext = (t >= INA.A && t < ROB.END) || (t >= CEB.A && t < CAM_.END) || (t >= EQU.LINA[0] && t < EQU.BEIGE[1]) || t >= EPI.A && t < EPI.END, inte = (t < PRO.END) || (t >= CTL.A && t < CTL.END) || (t >= EQU.FERMIN[0] && t < EQU.END) || (t >= BOV.A && t < FOS.END), foso = t >= FOS.A && t < FOS.END;
  bedSet('hiss', .004, n); bedSet('city', ext ? .03 : inte ? .006 : 0, n); bedSet('wind', (t >= ROB.A && t < ROB.END) || (t >= CEB.A && t < CEB.END) ? .008 : 0, n); bedSet('room', inte ? .025 : 0, n); bedSet('drip', foso ? .01 : 0, n); }
