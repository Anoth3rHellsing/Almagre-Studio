/* =====================================================================
   SOLO SE NADA DOS VECES · LA PARTITURA Y EL FOLEY (todo sintetizado)
   · el tema de Ramiro (de «Licencia para graznar»): guitarra surf de 8 bits en mi menor; caja de música en la playa y el epílogo
   · el motivo del Barón (nuevo): el zumbido de un motor que sube, un bajo cromático que baja (el aire que sale) y órgano disminuido
   · la fiesta de los becarios: el tema con bombo a negras y palmas; se corta con un rayado de disco
   ===================================================================== */
/* el motor del secamanos: sierra con filtro que se abre (f0 → f1), dur segundos */
function dryerHum(at, dur, v = 1, f0 = 90, f1 = 140) {
  const ac = AU.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
  o.type = 'sawtooth'; o2.type = 'square'; o.frequency.setValueAtTime(f0, at); o.frequency.linearRampToValueAtTime(f1, at + dur); o2.frequency.setValueAtTime(f0 * 2.01, at); o2.frequency.linearRampToValueAtTime(f1 * 2.01, at + dur);
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(400, at); lp.frequency.linearRampToValueAtTime(900, at + dur); lp.Q.value = 2;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.03 * v, at + Math.min(.4, dur * .3)); g.gain.setValueAtTime(.03 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(AU.bS); o.start(at); o2.start(at); o.stop(at + dur + .05); o2.stop(at + dur + .05);
}
/* el chorro: ráfaga de aire ancha (ruido que se abre y se cierra) */
function blastAir(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 500, f2: 1600, q: .6, vol: .16 * v, atk: .08 }); noiseHit(at, dur * .8, { type: 'lowpass', f: 900, vol: .12 * v, brown: true, atk: .05 }); dryerHum(at, dur, 1.4 * v, 130, 180); }
function fizzle(at, v = 1) { noiseHit(at, .18, { type: 'highpass', f: 2500, vol: .05 * v, atk: .01 }); tone(160, at, .15, .03 * v, 'square', 90); }
function sizzle(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 4000, vol: .05 * v, atk: .2 }); }
function clonc(at, v = 1) { for (const [f, a, d] of [[180, .22, 1.2], [372, .12, .9], [611, .07, .7], [1033, .04, .5]]) tone(f, at, d, a * v, 'triangle', f * .97); noiseHit(at, .06, { type: 'bandpass', f: 1600, q: 2, vol: .2 * v }); }
function plof(at, v = 1) { thump(at, .8 * v, 120); noiseHit(at, .2, { type: 'lowpass', f: 700, vol: .12 * v, brown: true }); }
function fluff(at, v = 1) { noiseHit(at, .45, { type: 'bandpass', f: 900, f2: 400, q: .7, vol: .12 * v, atk: .02 }); thump(at, .3 * v, 100); }
function popInflate(at) { noiseHit(at, .35, { type: 'bandpass', f: 600, f2: 2400, q: 1.2, vol: .1, atk: .02 }); tone(300, at, .3, .06, 'triangle', 900); tone(900, at + .3, .12, .05, 'square', 500); }
function scratch(at) { noiseHit(at, .35, { type: 'bandpass', f: 3200, f2: 300, q: 2, vol: .18 }); tone(700, at, .3, .05, 'sawtooth', 120); }
function tick(at, hi) { tone(hi ? 1760 : 1320, at, .05, .03, 'square'); }
function rumble(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 300, f2: 120, vol: .3 * v, brown: true, atk: .3 }); tone(55, at, dur, .14 * v, 'sine', 40); }
function thunder(at) { noiseHit(at, .08, { type: 'highpass', f: 1500, vol: .2 }); noiseHit(at + .05, 3.2, { type: 'lowpass', f: 500, f2: 70, vol: .4, brown: true, atk: .04 }); for (let k = 0; k < 8; k++) noiseHit(at + .3 + k * .22 + hsh(k, at) * .1, .3, { type: 'lowpass', f: 300, vol: .12 * (1 - k / 9), brown: true }); }
function rainDrops(at, dur, v = 1) { for (let k = 0; k < dur * 14; k++) tone(1800 + hsh(k, at) * 2400, at + k / 14 + hsh(k, 3) * .06, .03, .008 * v, 'sine', 900); }
function clap(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .012, .07, { type: 'bandpass', f: 1400, q: 1, vol: .07 * v, dest: AU.bM }); }
function squeak(at, v = 1) { tone(1400, at, .08, .012 * v, 'triangle', 1700); }
/* el motivo del Barón: órgano disminuido, bajo cromático que baja y el motor de fondo */
function baronMotif(E, a, b, v = 1) {
  const CH = [[45, 48, 51, 54], [44, 47, 50, 53], [43, 46, 49, 52], [42, 45, 48, 51]];
  for (let k = 0; ; k++) { const t0 = a + k * 2.4; if (t0 >= b) break; const d = Math.min(2.4, b - t0);
    E.push([t0, at => organ(CH[k % 4], at, d + .2, .6 * v)]);
    for (let q = 0; q < 4; q++) { if (t0 + q * .6 >= b) break; E.push([t0 + q * .6, at => tri(CH[k % 4][0] - 12, at, .5, .8 * v)]); }
    E.push([t0, at => dryerHum(at, d, .5 * v, 80 + (k % 4) * 6, 96 + (k % 4) * 6)]); }
}
/* la fiesta: el tema con bombo a negras y palmas */
function disco(E, a, b, v = 1) { theme(E, a, b, { drums: true, chords: true, v }); for (let k = 0; ; k++) { const t0 = a + k * SB; if (t0 >= b) break; E.push([t0, at => nkick(at, 1.1 * v)]); if (k % 2) E.push([t0, at => clap(at, v)]); } }
/* ---------- la película ---------- */
function filmEventsN() {
  const E = [];
  /* PRÓLOGO: grillos, la fuente, el Barón que baja, el chorro, ¡plof!, el pato se viste */
  for (let t = .4; t < P0.END; t += .5 + hsh(t, 2) * .7) E.push([t, at => { for (let k = 0; k < 3; k++) tone(4200 + hsh(at, k) * 300, at + k * .05, .03, .008, 'sine'); }]);
  E.push([P0.HUM, at => dryerHum(at, P0.DOWN[0] - P0.HUM + .2, .5, 60, 90)]);
  for (let t = P0.DOWN[0]; t < P0.LEAVE[1]; t += 2) E.push([t, at => dryerHum(at, 2.1, .9, 90, 100)]);
  E.push([P0.BLAST[0], at => blastAir(at, P0.BLAST[1] - P0.BLAST[0], 1.2)]); E.push([P0.BLAST[0] + .3, at => sizzle(at, 2.8, 1.2)]);
  E.push([P0.DRY, at => plof(at, .6)]); E.push([P0.LEAVE[0], at => whoosh(at, 1.2, .8, 300, 1600)]);
  E.push([P0.HOP[0], at => whoosh(at, .3, .4)]); E.push([P0.SUIT, at => { cloth(at, .4, 1); spyChord(at + .1, .9, 2.6); }]);
  /* TÍTULOS */
  E.push([TN.A, at => spyChord(at, .8, 1.6)]); theme(E, TN.A + 1.4, TN.END - .3, { drums: true, chords: true, v: .95 });
  E.push([TN.FILL[0], at => { bubbles(at, 1.2, 1); whoosh(at, 1, .6, 200, 900); }]);
  /* CUARTEL: burbujas, ¡clonc!, ¡plof!, el tema bajito, el motivo del Barón en su ficha, el laboratorio */
  E.push([Q.A, at => bubbles(at, 2.4, .8)]); E.push([Q.STUCK, at => clonc(at, .7)]); E.push([49.2, at => quack(at, 1, 290)]); E.push([Q.DROP[1], at => plof(at, 1)]);
  theme(E, 52.0, Q.BARON, { melody: false, hats: true, v: .35 });
  baronMotif(E, Q.BARON, Q.BEIGE - .2, .55);
  E.push([Q.BEIGE, at => partyHorn(at)]); E.push([86.4, at => quack(at, .8, 270)]);
  theme(E, Q.LAB, Q.END - .4, { box: true, bass: false, v: .5 });
  E.push([Q.POP[0], at => popInflate(at)]); E.push([Q.TAP, at => { tone(2093, at, .3, .03, 'sine'); }]);
  E.push([Q.RAIN[0], at => { noiseHit(at, Q.RAIN[1] - Q.RAIN[0], { type: 'bandpass', f: 3000, q: .7, vol: .05, atk: .3 }); rainDrops(at, Q.RAIN[1] - Q.RAIN[0], 1); }]);
  E.push([100.6, at => quack(at, 1, 320)]); E.push([103.0, at => quack(at, 1, 330)]); E.push([106.4, at => spyChord(at, .5, 2.2)]);
  /* PLAYA: caja de música, el zumbido, el mar que se va, los helados, el acorde de espías */
  theme(E, PL.A + .4, PL.HUM - .2, { box: true, bass: false, v: .45 });
  for (let t = PL.A + 1; t < PL.HUM; t += 2.2 + hsh(t, 4) * 2) E.push([t, at => gull(at, .7)]);
  E.push([PL.HUM, at => dryerHum(at, 6.5, .9, 70, 140)]); E.push([PL.TIDE[0], at => blastAir(at, 4.6, 1)]); E.push([PL.TIDE[0] + .4, at => { noiseHit(at, 4.4, { type: 'lowpass', f: 600, f2: 200, vol: .14, brown: true, atk: .6 }); }]);
  E.push([PL.MELT[0], at => sizzle(at, 3.4, .8)]); E.push([140.8, at => spyChord(at, 1, 2.6)]);
  theme(E, PL.LOOK, PL.END - .2, { v: .7, hats: true, up: -2 });
  /* LA BAHÍA: el tema en menor, el pedaleo */
  theme(E, BA.A + .3, BA.END - .2, { v: .75, hats: true, chords: true });
  for (let t = BA.A; t < BA.END; t += .36) E.push([t, at => squeak(at, .8)]);
  /* EL CRÁTER: el salto, ¡clonc!, los pajaritos del mareo, la sirena, las compuertas, las caídas */
  E.push([RM.A + .5, at => spyChord(at, .6, 2.4)]);
  E.push([RM.DIVE[0], at => whoosh(at, 1.3, .8, 1600, 300)]); E.push([RM.CLONC, at => clonc(at, 1.3)]);
  for (let k = 0; k < 10; k++) E.push([186.2 + k * .42, at => tone(2600 + (k % 3) * 400, at, .08, .02, 'sine', 3200)]);
  for (let k = 0; k < 5; k++) E.push([RM.KLAX + k * .5, at => klaxon(at)]);
  E.push([RM.OPEN[0], at => { noiseHit(at, 2, { type: 'bandpass', f: 400, q: 1, vol: .14, atk: .2 }); tone(70, at, 2, .1, 'square', 60); }]);
  E.push([RM.FALL[0], at => whoosh(at, .9, .7, 1800, 300)]); E.push([RM.JUMP[0], at => whoosh(at, 1.5, .8, 1800, 300)]);
  /* LA CUEVA */
  E.push([LR.LAND1[1], at => fluff(at, 1)]); E.push([LR.LAND2[1], at => fluff(at, 1.2)]); E.push([LR.SLIDE[0], at => noiseHit(at, 1.2, { type: 'bandpass', f: 1200, q: .8, vol: .06, atk: .1 })]);
  baronMotif(E, 205.4, LR.PARTY - .2, .3);
  E.push([LR.PARTY, at => partyHorn(at)]); disco(E, LR.PARTY + .4, LR.STOP, .9);
  for (let t = LR.BOX[0] + .4; t < LR.BOX[1]; t += .14) E.push([t, at => stepTap(at, .2, 2600)]);
  E.push([LR.STOP, at => scratch(at)]); E.push([LR.STOP + .2, at => dryerHum(at, 3.2, 1, 70, 120)]);
  baronMotif(E, LR.DESC[1], LR.COUNT0 + 1.2, .75);
  for (let t = LR.COUNT0; t < LR.IGN; t += 1) E.push([t, at => tick(at, t > LR.IGN - 10.5)]);
  theme(E, LR.COUNT0 + .2, LR.WALK[0], { drums: true, v: .8 });
  E.push([LR.B1[0], at => blastAir(at, LR.B1[1] - LR.B1[0], 1.3)]); E.push([LR.DODGE[0], at => kick3(at, 1)]); E.push([LR.B1[0] + .3, at => { for (let k = 0; k < 8; k++) paperFlip(at + k * .18, 1); }]);
  E.push([LR.B2[0], at => blastAir(at, LR.B2[1] - LR.B2[0], 1.3)]); E.push([262.6, at => whoosh(at, 2, .5, 800, 2000)]);
  for (let t = LR.WALK[0]; t < LR.WALK[1]; t += .32) E.push([t, at => stepTap(at, .5, 1800)]);
  for (let t = LR.FIZZ[0]; t < LR.FIZZ[1]; t += .4) E.push([t, at => fizzle(at, 1)]);
  E.push([276.2, at => spyChord(at, .9, 2.6)]); E.push([281.4, at => quack(at, .5, 200)]);
  E.push([LR.THROW[0], at => whoosh(at, 1.4, .7, 600, 2200)]); E.push([LR.THROW[1], at => { noiseHit(at, .2, { type: 'bandpass', f: 1500, q: 2, vol: .12 }); tone(1200, at, .2, .04, 'sine', 300); }]);
  E.push([LR.IGN, at => { boom(at, 1); rumble(at, 4.2, 1.2); }]); for (let k = 0; k < 8; k++) E.push([LR.IGN + .4 + k * .45, at => { noiseHit(at, .2, { type: 'lowpass', f: 900, vol: .18, brown: true }); tone(90, at, .2, .1, 'square', 50); }]);
  /* LA NUBE */
  E.push([EX.A, at => rumble(at, 3, .8)]); for (let k = 0; k < 6; k++) E.push([EX.A + .4 + k * .45, at => { noiseHit(at, .18, { type: 'lowpass', f: 1200, vol: .14, brown: true }); }]);
  E.push([EX.BURST, at => { boom(at, 1.2); whoosh(at, 1.6, 1, 200, 1200); }]); E.push([EX.THUNDER, at => thunder(at)]);
  /* VUELTA A LA CUEVA: la lluvia, el Barón se seca, el tema triunfal, ¡splash! */
  E.push([LR.BACK + .5, at => thunder(at)]);
  for (let t = LR.DRY[0]; t < LR.DRY[1]; t += 2) E.push([t, at => dryerHum(at, 2.1, .6, 110, 116)]);
  theme(E, LR.PARTY2, LR.END - .2, { drums: true, chords: true, v: .85 });
  E.push([LR.DIVE[0], at => whoosh(at, .8, .7)]); E.push([LR.DIVE[1], at => splash(at, 1.4)]); E.push([LR.BJUMP[1], at => { splash(at, 1.2); popInflate(at); }]);
  /* EPÍLOGO: la lluvia que se va, la fuente, pajaritos, el tema en caja de música y el guiño */
  for (let t = EP.A + .3; t < EP.END; t += 1.4 + hsh(t, 3) * 2) if (t > EP.BOW) E.push([t, at => chirp(at, .8)]);
  E.push([EP.A, at => rainDrops(at, 5, .6)]);
  theme(E, 327.0, EP.WINK - .1, { box: true, bass: false, v: .55 });
  for (let t = 333.4; t < 337.8; t += 2) E.push([t, at => dryerHum(at, 2.1, .4, 110, 114)]);
  E.push([EP.WINK, at => { quack(at, 1, 300); noiseHit(at + .1, .05, { type: 'bandpass', f: 5000, q: 4, vol: .06 }); tone(2093, at + .1, .4, .03, 'sine'); spyChord(at + .3, .8, 2.4); }]);
  /* FIN */
  theme(E, FN.A + .5, FN.END - 2.6, { chords: true, hats: true, v: .8 }); E.push([FN.END - 2.6, at => spyChord(at, 1, 2.6)]);
  /* voz: los bleeps */
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function filmAudioInitN() {
  AU.vol = 2.5;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('night', AU.white, 'bandpass', 5200, 6); auBed('water', AU.brown, 'bandpass', 320, .8);
  auBed('sea', AU.brown, 'lowpass', 500, .4); auBed('hum', AU.white, 'bandpass', 120, 10); auBed('wind', AU.white, 'bandpass', 900, .5); auBed('birds', AU.white, 'bandpass', 3200, 3); auBed('rain', AU.white, 'bandpass', 2600, .6);
}
function placeN(t) { if (t < TN.A) return 'plaza-noche'; if (t < Q.A) return 'tit'; if (t < PL.A) return 'cuartel'; if (t < BA.A) return 'playa'; if (t < RM.A) return 'bahia'; if (t < LR.A) return 'crater'; if (t < EX.A) return 'cueva'; if (t < LR.BACK) return 'nube'; if (t < EP.A) return 'cueva-lluvia'; if (t < FN.A) return 'plaza'; return 'fin'; }
function filmBedsN(t, n) {
  const P = placeN(t), fountain = P === 'plaza-noche' ? .035 * fountainW(t) : P === 'plaza' ? .035 : 0, seaK = P === 'playa' ? .07 * (1 - .6 * seg(t, PL.TIDE[0], PL.TIDE[1])) + .02 : P === 'bahia' ? .08 : P === 'nube' ? .06 : 0;
  bedSet('hiss', .004, n); bedSet('night', P === 'plaza-noche' ? .012 : 0, n); bedSet('water', fountain + (P === 'cuartel' ? .03 : 0), n);
  bedSet('room', P === 'cuartel' ? .05 : P === 'cueva' || P === 'cueva-lluvia' ? .04 : 0, n); bedSet('hum', P === 'cueva' ? .012 : 0, n);
  bedSet('sea', seaK, n); bedSet('wind', P === 'crater' ? .03 : P === 'nube' ? .025 : 0, n); bedSet('birds', P === 'plaza' && t > EP.BOW ? .006 : 0, n);
  bedSet('rain', P === 'cueva-lluvia' ? .05 : P === 'nube' ? .05 * seg(t, EX.THUNDER, EX.END) : P === 'plaza' ? .05 * (1 - seg(t, 327, 330.6)) : 0, n);
}
