/* =====================================================================
   EL JURAMENTO ROTO · II · LA PARTITURA Y EL FOLEY DEL EPISODIO
   ===================================================================== */
function filmEventsJ2() {
  const E = [];
  /* EL CINE */
  E.push([C2.SHH, at => quack(at, .7, 300)]); E.push([C2.DIM, at => powerDownJ(at)]); E.push([C2.BEAM, at => clickJ(at, 1)]); E.push([C2.BEAM, at => proyectorJ(at, C2.END - C2.BEAM, 1)]);
  for (let k = 0; k < 3; k++) E.push([C2.COUNT + k, at => bipCuentaJ(at, 1)]); E.push([C2.PRES, at => pad([50, 57, 62], at, 4, 1.2)]); E.push([C2.PUSH + 1, at => whoosh(at, 3, .6, 200, 1200)]);
  motivo(E, 1.0, C2.DIM, FANFARRIA, { v: .3, box: true, bass: false, bpm: 100 });
  /* PRÓLOGO: las gotas, la luna, el hilo que se tensa */
  [.5, 1.2, 1.9].forEach((d, i) => E.push([P2.A + d, at => gotaJ(at, 1, [880, 660, 760][i])])); E.push([P2.A + 2.6, at => hiloJ(at, 2.4, 1)]);
  E.push([P2.A + 3.0, at => pad([38, 45, 50, 53], at, 5, 1.2)]); E.push([P2.A + 4.6, at => { for (let k = 0; k < 6; k++) tone(NT(74 + k), at + k * .12, .5, .02, 'sawtooth', NT(75 + k)); }]);
  E.push([P2.A + 8.0, at => { pad([38, 45, 50, 53, 57], at, 4, 1.4); gong(at); }]); motivo(E, P2.A + 8.2, P2.END + .4, JURAMENTO, { v: .5, bass: false, minor: false });
  /* LA CELDA: el ostinato de Lucio, el hilo que quema */
  lucioOst(E, CL.A, CL.END, .55, 84); E.push([CL.TRY, at => tone(220, at, 1.2, .04, 'sine', 660)]); E.push([CL.BURN, at => { impactoJ(at, .7); hiloJ(at, 1, 1.2); powerDownJ(at, .6); }]);
  for (let t = CL.A + .5; t < CL.END; t += 2.2) E.push([t, at => gotaJ(at, .25, 600 + hsh(t, 1) * 300)]);
  /* LA TORRE: el escudo que se apaga */
  motivo(E, TM.A, TM.DIE, OFELIA, { v: .5, pad: .7, box: true, bass: false }); E.push([TM.MUR, at => murallaJ(at, 1)]); E.push([TM.DIE, at => { powerDownJ(at, .8); stingerJ(at, .5); }]); E.push([TM.FALL, at => thump(at, .5, 90)]);
  E.push([TM.SEE, at => hiloJ(at, 2.4, 1)]); motivo(E, TM.SEE, TM.END + .3, JURAMENTO, { v: .55, pad: .8, box: true, bass: true, bpm: 72 });
  /* CANDELA, SIN LUZ */
  E.push([HB.A, at => fuegoJ(at, HB.END - HB.A, .3)]); E.push([HB.ALUMBRA, at => lanzarJ(at, .5, 300, 900)]); E.push([HB.FIZZ, at => { powerDownJ(at, .6); noiseHit(at, .4, { type: 'highpass', f: 3000, vol: .05 }); }]);
  E.push([HB.INS[0], at => paperFlip(at, 1)]); motivo(E, HB.FIZZ + .6, HB.END + .3, JURAMENTO, { v: .5, box: true, bass: false, flute: .5, bpm: 70 });
  /* LA CARTA EN EL PATIO */
  motivo(E, NV.A, NV.FLARE, JURAMENTO, { v: .5, box: true, flute: .5, pad: .6, bpm: 78 }); E.push([NV.FLARE, at => { estallidoJ(at, .6); hiloJ(at, 3, 1.4); stingerJ(at, .6); }]);
  lucioOst(E, NV.FLARE + 1.2, NV.WIDE + 3, .4); motivo(E, NV.WIDE + 3, NV.END + .3, OFELIA, { v: .55, pad: .8, box: true, bass: false });
  /* LA CASA LACRE */
  E.push([LC.A, at => fuegoJ(at, LC.END - LC.A, .7)]); E.push([LC.A, at => pad([40, 47, 52, 55], at, 6, .9)]); motivo(E, LC.A + .4, LC.INS[0], OFELIA, { v: .5, arp: .6, box: false, bass: true });
  E.push([LC.INS[0], at => paperFlip(at, 1)]); E.push([LC.INS[0] + 6.2, at => stingerJ(at, .5)]); motivo(E, LC.INS[0] + .2, LC.INS[1], JURAMENTO, { v: .45, box: true, bass: false, minor: false, bpm: 66 });
  motivo(E, LC.INS[1], LC.END + .3, JURAMENTO, { v: .5, pad: .7, flute: .5, box: false, bpm: 66, melFrom: 4 });
  /* LA FUGA */
  lucioOst(E, FG.A, FG.JUMP, .6, 100); E.push([FG.DOOR[0], at => creak(at, .8)]); for (let t = FG.IN[0]; t < FG.IN[1]; t += .5) E.push([t, at => stepTap(at, .6, 900)]);
  duelo(E, FG.JUMP, FG.OUT[1], { v: .7, bpm: 150 }); E.push([FG.JUMP - .1, at => whoosh(at, .4, .8, 600, 2000)]); E.push([FG.C1, at => { rayoJ(at, .35, 1, 330); impactoJ(at + .2, .7); }]); E.push([FG.C2, at => { rayoJ(at, .35, 1, 330); impactoJ(at + .2, .7); }]);
  E.push([FG.C1 + .4, at => thump(at, .5, 80)]); E.push([FG.C2 + .4, at => thump(at, .5, 80)]); lucioOst(E, FG.OUT[1], FG.VANISH[0], .7, 84); E.push([FG.VANISH[0], at => { soploJ(at, 2.2, .7); whoosh(at, 2, 1, 1600, 200); }]);
  /* LA ORILLA AL AMANECER */
  E.push([OR.A, at => noiseHit(at, OR.END - OR.A, { type: 'bandpass', f: 320, q: .8, vol: .02, brown: true, atk: 1 })]); motivo(E, OR.A, OR.END + .4, OFELIA, { v: .6, pad: .8, box: true, flute: .5, bass: true });
  /* EL TRÍPTICO */
  E.push([TRI.A, at => pad([38, 45, 50, 53], at, 10, 1)]); motivo(E, TRI.A, TRI.END + .3, JURAMENTO, { v: .5, box: false, flute: .7, bass: true, minor: false, bpm: 72 });
  /* EL PORCHE */
  for (let t = PO.WALK[0]; t < PO.WALK[1]; t += .45) E.push([t, at => stepTap(at, .5, 700)]); E.push([PO.ALUMBRA, at => lanzarJ(at, .6, 400, 1200)]); E.push([PO.LIT, at => { clingJ(at); fuegoJ(at, 2, .4); }]);
  E.push([PO.GHOST[0], at => hiloJ(at, 5, .8)]); motivo(E, PO.GHOST[0], PO.GHOST[1] + .4, JURAMENTO, { v: .55, box: true, bass: false, bpm: 84 }); E.push([PO.LU[0], at => stingerJ(at, .7)]); lucioOst(E, PO.LU[0], PO.MOON[0], .6, 92);
  E.push([PO.MOON[0], at => pad([38, 45, 50, 53, 57], at, 5, 1.3)]); E.push([PO.TRI, at => { hiloJ(at, 3.4, 1.4); gong(at); }]);
  /* EL DUELO A TRES BANDAS */
  duelo(E, DT.A, DT.CL[0], { v: .8, bpm: 140 }); E.push([DT.C1, at => lanzarJ(at, 1, 400, 1400)]); E.push([DT.HIT1, at => { impactoJ(at, 1); hiloJ(at, .8, 1.4); }]);
  E.push([DT.SU, at => sueltaJ(at, 1)]); E.push([DT.HIT2, at => { impactoJ(at, .8); hiloJ(at, .8, 1.2); }]);
  E.push([DT.CL[0], at => { choqueJ(at, DT.CL[1] - DT.CL[0], 1.2); pad([38, 45, 51, 56], at, 5, 1.6, 'sawtooth'); }]); E.push([DT.CL[1], at => estallidoJ(at, 1.3)]);
  lucioOst(E, DT.UP, DT.SO, .8, 110); E.push([DT.SO - 1, at => soploJ(at, 1.6, .8)]); E.push([DT.WIND[0], at => soploJ(at, 1.8, 1.2)]); E.push([DT.LEAP[0], at => whoosh(at, .5, .8, 500, 1800)]);
  E.push([DT.CATCH[0], at => { hiloJ(at, 1.6, 1.6); choqueJ(at, 1.6, .8); }]); E.push([DT.BURST[0], at => { bigBoom(at); whoosh(at, 1.6, 1.2, 300, 3000); }]); E.push([DT.BURST[0] + .2, at => noiseHit(at, .3, { type: 'highpass', f: 3000, vol: .2 })]);
  E.push([DT.SNAP, at => varitaRotaJ(at, 1.3)]);
  /* LA ELECCIÓN */
  motivo(E, EL.A + .4, EL.YES, JURAMENTO, { v: .5, box: true, bass: false, flute: .5, bpm: 70 }); E.push([EL.YES + .6, at => { oroJ(at, 1.2); pad([50, 57, 62, 66], at, 6, 1.2); }]);
  motivo(E, EL.GOLD[0], EL.NO, JURAMENTO, { v: .7, pad: true, box: true, flute: .7, minor: false, bpm: 80, up: 0 }); E.push([EL.NO, at => stingerJ(at, .5)]);
  E.push([EL.TIE[0], at => cloth(at, .6, .8)]); motivo(E, EL.TIE[0], EL.LAMPS, OFELIA, { v: .6, pad: .8, box: true, bass: false });
  for (let t = EL.LAMPS; t < EL.END; t += .6) E.push([t, at => stepTap(at, .3, 800)]); E.push([EL.VAN[0], at => { soploJ(at, 2, .5); whoosh(at, 2, .8, 1600, 200); }]); E.push([EL.VAN[1], at => hiloJ(at, 3, .8)]);
  /* EPÍLOGO */
  motivo(E, EI.A, EI.MOOR, OFELIA, { v: .55, box: true, flute: .5, bass: false, pad: .7 }); lucioOst(E, EI.MOOR, EI.END, .5, 76); E.push([EI.MOOR, at => noiseHit(at, EI.END - EI.MOOR, { type: 'bandpass', f: 700, q: .4, vol: .03, atk: .8 })]);
  E.push([CO2.A, at => pad([46, 53, 58, 62], at, 4, 1.2)]); motivo(E, CO2.A + .4, CO2.END, JURAMENTO, { v: .6, box: true, bass: true, flute: .5 });
  /* LAS LUCES DEL CINE */
  E.push([F2.A, at => proyectorJ(at, 3, .8)]); E.push([F2.LIGHTS[1] - .2, at => clickJ(at, .6)]); E.push([328.8, at => { for (let k = 0; k < 4; k++) tone(500 + k * 80, at + k * .09, .1, .03, 'square', 700 + k * 80); }]);
  E.push([F2.MAYOR + 4.4, at => { aplausoJ(at, 4, 1.1); vitoresJ(at, 3, 1); confetiJ(at); }]); motivo(E, F2.MAYOR + 4.4, F2.END - 1, FANFARRIA, { v: .55, brass: 1, box: false, drums: true });
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function placeJ2(t) {
  if (t < C2.END) return 'sala'; if (t < P2.END) return 'negro'; if (t < CL.END) return 'celda'; if (t < TM.END) return 'noche'; if (t < HB.END) return 'fuego'; if (t < NV.END) return 'nieve'; if (t < LC.END) return 'fuego';
  if (t < FG.END) return 'celda'; if (t < OR.END) return 'lago'; if (t < TRI.END) return 'noche'; if (t < EI.MOOR) return 'nieve'; if (t < EI.END) return 'paramo'; if (t < F2.A) return 'negro'; return t < F2.LIGHTS[1] ? 'salaOscura' : 'sala';
}
function filmBedsJ2(t, n) {
  const P = placeJ2(t);
  bedSet('hiss', .004, n);
  bedSet('crowd', P === 'sala' ? (t > C2.DIM - .5 && t < C2.END ? .01 : .045) : 0, n);
  bedSet('room', P === 'celda' || P === 'fuego' ? .035 : P === 'salaOscura' ? .02 : 0, n);
  bedSet('night', P === 'noche' || P === 'nieve' ? .01 : 0, n);
  bedSet('water', P === 'lago' ? .04 : 0, n);
  bedSet('wind', P === 'nieve' ? .025 : P === 'paramo' ? .05 : P === 'noche' ? .015 : P === 'celda' ? .01 : 0, n);
  bedSet('rain', 0, n);
  bedSet('fire', P === 'fuego' ? .05 : 0, n);
}
