/* =====================================================================
   EL JURAMENTO ROTO · I · LA PARTITURA Y EL FOLEY DEL EPISODIO (temas e instrumentos en comun/40_musica.js)
   ===================================================================== */
function filmEventsJ1() {
  const E = [];
  /* EL CINE: murmullo, la fanfarria del alcalde, la cinta, el apagón y la cuenta atrás */
  motivo(E, CI.MAYOR + .4, CI.CUT - .2, FANFARRIA, { v: .45, brass: .6, box: false, drums: true });
  E.push([CI.CUT, at => { tijeraJ(at, 1.2); confetiJ(at + .1); }]); E.push([CI.CUT + .2, at => { aplausoJ(at, 4.2, 1); vitoresJ(at, 3, .8); }]);
  motivo(E, CI.CUT + .2, CI.MAGOS - .2, FANFARRIA, { v: .6, brass: 1, box: false, drums: true });
  E.push([CI.BIEN, at => vitoresJ(at, 1.6, 1)]);
  E.push([CI.DIM, at => powerDownJ(at)]); E.push([CI.BEAM, at => clickJ(at, 1)]); E.push([CI.BEAM, at => proyectorJ(at, CI.END - CI.BEAM, 1)]);
  for (let k = 0; k < 3; k++) E.push([CI.COUNT + k, at => bipCuentaJ(at, 1)]);
  E.push([CI.PRES, at => pad([50, 57, 62], at, 4, 1.2)]); E.push([CI.PUSH + 1, at => whoosh(at, 3, .6, 200, 1200)]);
  /* PRÓLOGO: las tres gotas, el hilo y el título */
  [.9, 1.9, 2.9].forEach((d, i) => E.push([PRO.A + d, at => gotaJ(at, 1, [880, 660, 990][i])]));
  E.push([PRO.A + 4.1, at => hiloJ(at, 3, 1.2)]); E.push([PRO.A + 5.3, at => { pad([38, 45, 50, 53, 57], at, 5, 1.4); gong(at); }]);
  motivo(E, PRO.A + 5.4, PRO.END + .4, JURAMENTO, { v: .5, bass: false, melFrom: 0 });
  /* VELILLA: el vals del juramento en caja de música, las gotas, el hilo */
  motivo(E, NI.A + .4, NI.INS[0], JURAMENTO, { v: .7, pad: .6 });
  E.push([NI.JUMP[0], at => whoosh(at, .4, .5, 600, 1600)]); E.push([NI.JUMP[1], at => stepTap(at, 1.2, 1200)]);
  [.6, 1.6, 2.6].forEach((d, i) => E.push([NI.INS[0] - .5 + d, at => gotaJ(at, 1, [880, 660, 990][i])]));
  E.push([NI.THREAD, at => { hiloJ(at, 3, 1.4); pad([50, 57, 62, 65, 69], at, 4, 1.2); }]); motivo(E, NI.THREAD + .2, NI.END + .4, JURAMENTO, { v: .8, pad: true, flute: .8, melFrom: 4 });
  /* CIRIAL: el tema de la Academia, con arpa */
  motivo(E, LA.A + .2, LA.ROCK, CIRIAL, { v: .7, organ: true, arp: 1, brass: .5, box: false });
  motivo(E, LA.ROCK, LA.END + .4, OFELIA, { v: .6, pad: .8, box: true, bass: false });
  /* EL PATIO: Cirial ligero; las chispas */
  motivo(E, PA.A, PA.INS[0], CIRIAL, { v: .5, arp: .8, box: true, chords: true, bpm: 112 }); E.push([PA.SPARK, at => { chispaJ(at); petardoJ(at + .7); }]); E.push([106.9, at => { chispaJ(at, .7); petardoJ(at + .6, .7); }]); E.push([109.1, at => { chispaJ(at, .8); petardoJ(at + .6, .9); }]);
  motivo(E, PA.INS[0], PA.SPY, JURAMENTO, { v: .5, bass: false, chords: false }); lucioOst(E, PA.SPY, PA.END, .5);
  /* EL ANUNCIO, LA NOCHE, EL TACHÓN */
  motivo(E, AN.A, AN.NIGHT - .4, CIRIAL, { v: .7, organ: true, brass: .8, box: false, timp: 1 }); E.push([131.2, at => chispaJ(at, .6)]);
  lucioOst(E, AN.NIGHT, AN.END, .7); E.push([138.0, at => noiseHit(at, 2.6, { type: 'bandpass', f: 2200, q: 2, vol: .05, atk: .1 })]);
  /* LAS MENTIRAS */
  lucioOst(E, ME.A, ME.TURN, .5); E.push([ME.A + .4, at => stingerJ(at, .6)]); E.push([152.4, at => powerDownJ(at, .5)]);
  motivo(E, ME.TURN, ME.END + .4, JURAMENTO, { v: .5, minor: false, bass: false, flute: .5, box: false, bpm: 70 });
  /* LAS CARTAS */
  for (const a of CRT.THROW) { E.push([a, at => lanzarJ(at, .5, 300, 900)]); E.push([a + .9, at => arderJ(at, 1)]); }
  E.push([CRT.A, at => fuegoJ(at, CRT.END - CRT.A, 1)]); motivo(E, CRT.A, CRT.OF, JURAMENTO, { v: .45, bass: true, box: false, flute: .4, bpm: 72 });
  motivo(E, CRT.OF, CRT.END + .3, OFELIA, { v: .55, pad: .8, bass: false });
  /* LA TORRE BAJO LA LLUVIA */
  for (const a of TR.FL) E.push([a + .4, at => truenoJ(at, .7)]); motivo(E, TR.A, TR.END, JURAMENTO, { v: .45, minor: false, pad: .7, box: false, flute: .45, bass: false, bpm: 62 });
  E.push([TR.GLOW[0], at => hiloJ(at, 1.6, .5)]);
  /* LA BIBLIOTECA */
  motivo(E, BI.A, BI.END + .2, OFELIA, { v: .5, arp: .6, box: true, bass: false }); E.push([BI.INS[0], at => paperFlip(at, 1)]); E.push([BI.TIE[0] + .6, at => cloth(at, .6, .8)]);
  /* EL ENTRENAMIENTO */
  motivo(E, EN.A, EN.SPAR[0], OFELIA, { v: .55, pad: .7, box: true }); E.push([207.2, at => murallaJ(at, .4)]); E.push([EN.POP, at => { petardoJ(at, .6); powerDownJ(at, .3); }]);
  E.push([EN.DEMO, at => murallaJ(at, 1)]); motivo(E, EN.SPAR[0], EN.ASK, CIRIAL, { v: .6, arp: 1, brass: .6, box: false, timp: .6, bpm: 112 });
  E.push([EN.CH[0], at => lanzarJ(at, .6, 500, 1800)]); E.push([EN.CH[0] + .5, at => { impactoJ(at, .6); murallaJ(at, .6); }]); E.push([EN.SUELTA, at => sueltaJ(at, 1)]);
  motivo(E, EN.ASK, EN.LU, OFELIA, { v: .55, pad: .8, flute: .5, box: true, bass: false }); lucioOst(E, EN.LU, EN.END, .45);
  /* LA PRUEBA DEL FANAL */
  E.push([FA.A, at => pad([38, 45, 50, 57], at, 6, .9)]); motivo(E, FA.A + .2, FA.IN, CIRIAL, { v: .5, organ: true, box: false, bpm: 76 });
  E.push([FA.AMB[0], at => { murallaJ(at, .5); clingJ(at); }]); E.push([FA.IN, at => { whoosh(at, 1.2, .6, 300, 1200); hiloJ(at, 2.6, .6); }]);
  for (let k = 0; k < 10; k++) E.push([FA.IN + .8 + k * .3, at => tone(220 + k * 30, at, .25, .03, 'sine', 240 + k * 30)]);
  E.push([FA.BURST, at => { estallidoJ(at, .8); murallaJ(at, 1.2); gong(at); }]); E.push([FA.SAY + .3, at => ohhJ(at, 1)]);
  E.push([CF.FANAL[0] + .3, at => ohhJ(at, 1.2)]); E.push([CF.FANAL[0] + .5, at => petardoJ(at, .5)]);
  motivo(E, CF.FANAL[1], FA.END + .3, OFELIA, { v: .55, pad: .8, box: true, bass: false });
  /* LA FINAL DEL TORNEO */
  motivo(E, TF.A, TF.WIN, CIRIAL, { v: .7, brass: 1, box: false, drums: true, bpm: 126 }); E.push([TF.DOUBLE, at => { rayoJ(at, .4, 1, 330); rayoJ(at + .05, .4, .8, 440); }]); E.push([TF.DOUBLE + .4, at => impactoJ(at, .8)]);
  E.push([TF.WIN, at => { vitoresJ(at, 3.4, 1.2); aplausoJ(at, 3.6, 1); chispaJ(at + .3, .8); petardoJ(at + .7, .8); }]); motivo(E, TF.WIN, TF.RUN, FANFARRIA, { v: .5, brass: 1, box: false, drums: true });
  lucioOst(E, TF.ROW[0] + 2.0, TF.PUFF, .7); E.push([TF.PUFF, at => { soplidoJ(at, 1.3); powerDownJ(at, .5); }]); E.push([TF.PUFF + .5, at => ohhJ(at, .8)]);
  E.push([TF.RELIT, at => mbox(74, at, .6)]);
  /* EL DUELO */
  E.push([DU.A, at => noiseHit(at, 4, { type: 'bandpass', f: 600, q: .5, vol: .03, atk: 1 })]); lucioOst(E, DU.A + .4, DU.C1 - .2, .6, 110);
  E.push([DU.CALL, at => stingerJ(at, .7)]); duelo(E, DU.C1 - .2, DU.CLASH[0], { v: .8 });
  E.push([DU.C1, at => lanzarJ(at, 1, 400, 1400)]); E.push([DU.C1 + .45, at => { impactoJ(at, .8); murallaJ(at, .6); }]); E.push([DU.C2, at => lanzarJ(at, 1, 600, 2000)]); E.push([DU.C2 + .5, at => impactoJ(at, .6)]);
  E.push([DU.CLASH[0], at => { choqueJ(at, DU.CLASH[1] - DU.CLASH[0], 1.1); pad([38, 45, 51, 56], at, 5, 1.6, 'sawtooth'); }]); E.push([DU.CLASH[1], at => estallidoJ(at, 1.2)]);
  E.push([DU.FALL[1], at => thump(at, .8, 80)]); E.push([DU.SOPLO - 1, at => soploJ(at, 1.6, .8)]);
  E.push([CF.SOPLO[0] + .1, at => ohhJ(at, .9)]); E.push([CF.SOPLO[0], at => pad([37, 44, 50, 55], at, 3, 1.4, 'sawtooth')]);
  E.push([DU.WIND[0], at => soploJ(at, 1.9, 1.2)]); E.push([DU.MUR, at => murallaJ(at, 1.4)]); E.push([DU.WIND[1], at => { impactoJ(at, 1); choqueJ(at, 1.2, .7); }]);
  E.push([DU.SUELTA, at => sueltaJ(at, 1.2)]); E.push([DU.FLY[1], at => varitaRotaJ(at, 1.3)]);
  motivo(E, DU.CIR, DU.LEAD[0], CIRIAL, { v: .5, organ: true, box: false, bpm: 70, melody: false });
  lucioOst(E, DU.LEAD[0], DU.LEAD[1], .4, 80); E.push([DU.LEAD[0] - 1.6, at => hiloJ(at, 2, .5)]);
  for (let t = DU.CIR + .9; t < DU.LEAD[0]; t += .55) E.push([t, at => stepTap(at, .6, 900)]);
  /* DESPUÉS */
  motivo(E, DE.A, DE.END + .4, JURAMENTO, { v: .5, minor: false, bass: true, box: true, flute: .4, bpm: 66, melFrom: 4 });
  /* EL EPÍLOGO Y LA FRASE */
  E.push([EP.A, at => fuegoJ(at, EP.INS[0] - EP.A, .5)]); motivo(E, EP.A, EP.INS[0], OFELIA, { v: .5, pad: .7, box: true, bass: false });
  E.push([EP.FLY[0], at => hiloJ(at, 1.6, .5)]); E.push([EP.INS[0], at => paperFlip(at, 1)]);
  motivo(E, EP.INS[0], EP.FRASE[0], JURAMENTO, { v: .6, pad: .7, box: true, bass: false });
  E.push([EP.THREAD[0], at => { hiloJ(at, 3.4, 1.4); pad([38, 45, 50, 53], at, 4, 1.2); }]);
  E.push([EP.FRASE[0], at => { pad([38, 45, 50, 53, 57], at, 6, 1.2); gong(at); }]);
  E.push([CO.A, at => { pad([46, 53, 58, 62], at, 4, 1.2); }]); motivo(E, CO.A + .4, CO.END, JURAMENTO, { v: .6, box: true, bass: true, melFrom: 0, flute: .5 });
  /* LAS LUCES DEL CINE */
  E.push([CF.A, at => proyectorJ(at, 3, .8)]); E.push([CF.LIGHTS[1] - .2, at => clickJ(at, .6)]);
  E.push([CF.MAYOR + 4.4, at => { aplausoJ(at, 5, 1.1); vitoresJ(at, 3, 1); confetiJ(at); }]); motivo(E, CF.MAYOR + 4.4, CF.END - 1, FANFARRIA, { v: .55, brass: 1, box: false, drums: true });
  /* voz: los bleeps */
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function placeJ1(t) {
  if (t < CI.END) return 'sala'; if (t < PRO.END) return 'negro'; if (t < NI.END) return 'noche'; if (t < LA.END) return 'lago'; if (t < PA.END) return 'patio'; if (t < AN.NIGHT) return 'salon'; if (t < ME.PAT) return 'salonQuieto';
  if (t < ME.END) return 'patio'; if (t < CRT.END) return 'fuego'; if (t < TR.END) return 'lluvia'; if (t < BI.END) return 'salonQuieto'; if (t < EN.END) return 'nieve'; if (t < FA.END) return win(t, ...CF.FANAL) ? 'salaOscura' : 'salon';
  if (t < TF.END) return 'torneo'; if (t < DU.END) return win(t, ...CF.SOPLO) ? 'salaOscura' : 'nieve'; if (t < DE.END) return 'nieve'; if (t < EP.FRASE[0]) return 'fuego'; if (t < CF.A) return 'negro'; return t < CF.LIGHTS[1] ? 'salaOscura' : 'sala';
}
function filmBedsJ1(t, n) {
  const P = placeJ1(t);
  bedSet('hiss', .004, n);
  bedSet('crowd', P === 'sala' ? (t > CI.DIM - .5 && t < CI.END ? .01 : .045) : P === 'torneo' ? .035 : P === 'salon' ? .02 : 0, n);
  bedSet('room', P === 'salon' || P === 'salonQuieto' || P === 'fuego' ? .035 : P === 'salaOscura' ? .02 : 0, n);
  bedSet('night', P === 'noche' || P === 'nieve' ? .01 : 0, n);
  bedSet('water', P === 'lago' ? .04 : 0, n);
  bedSet('wind', P === 'nieve' ? .02 : P === 'lluvia' ? .04 : P === 'lago' ? .01 : 0, n);
  bedSet('rain', P === 'lluvia' ? .04 : 0, n);
  bedSet('fire', P === 'fuego' ? .05 : 0, n);
}
