/* =====================================================================
   EL JURAMENTO ROTO · III · LA PARTITURA Y EL FOLEY DEL EPISODIO
   ===================================================================== */
function filmEventsJ3() {
  const E = [];
  /* EL CINE: la última función */
  E.push([C3.SHH, at => quack(at, .7, 300)]); E.push([C3.DIM, at => powerDownJ(at)]); E.push([C3.BEAM, at => clickJ(at, 1)]); E.push([C3.BEAM, at => proyectorJ(at, C3.END - C3.BEAM, 1)]);
  for (let k = 0; k < 3; k++) E.push([C3.COUNT + k, at => bipCuentaJ(at, 1)]); E.push([C3.PRES, at => pad([50, 57, 62], at, 4, 1.2)]); E.push([C3.PUSH + 1, at => whoosh(at, 3, .6, 200, 1200)]);
  motivo(E, 1.0, C3.DIM, FANFARRIA, { v: .3, box: true, bass: false, bpm: 100 });
  /* PRÓLOGO: las gotas, el hilo y la luna verde */
  [.5, 1.2, 1.9].forEach((d, i) => E.push([P3.A + d, at => gotaJ(at, 1, [880, 660, 760][i])])); E.push([P3.A + 2.6, at => hiloJ(at, 2.4, 1)]);
  E.push([P3.A + 3.0, at => { pad([38, 45, 50, 53], at, 5, 1.2); soploJ(at, 3, .4); }]); E.push([P3.A + 4.6, at => { for (let k = 0; k < 6; k++) tone(NT(74 - k), at + k * .14, .5, .02, 'triangle', NT(73 - k)); }]);
  E.push([P3.A + 8.0, at => { pad([38, 45, 50, 53, 57], at, 4, 1.4); gong(at); }]); motivo(E, P3.A + 8.2, P3.END + .4, JURAMENTO, { v: .5, bass: false, minor: true });
  /* LA SALA VERDÍN: el agua, el fuego verde y el tema de Ofelia */
  E.push([VE.A, at => fuegoJ(at, VE.END - VE.A, .4)]); motivo(E, VE.A + .4, VE.OUCH, OFELIA, { v: .45, arp: .6, box: true, bass: false, bpm: 72 });
  E.push([VE.OUCH, at => { hiloJ(at, 1, 1.2); stingerJ(at, .4); }]); for (let t = VE.A + 1; t < VE.END; t += 3.2) E.push([t, at => gotaJ(at, .15, 500 + hsh(t, 2) * 200)]);
  motivo(E, 44.0, VE.MARK[0], OFELIA, { v: .5, pad: .7, box: true, bass: true, bpm: 70 }); E.push([VE.MARK[0], at => { pad([40, 47, 52, 55], at, 4, 1.1); hiloJ(at, 2, .6); }]);
  motivo(E, VE.MARK[1], VE.END + .3, OFELIA, { v: .5, pad: .7, flute: .5, box: true, bass: false, bpm: 70, melFrom: 4 });
  /* LA BIBLIOTECA */
  for (let t = BI3.A + .5; t < BI3.FOUND; t += .7) E.push([t, at => paperFlip(at, .5)]); E.push([BI3.FOUND, at => clingJ(at, .6)]); motivo(E, BI3.A, BI3.INS[0], CIRIAL, { v: .45, box: true, bass: false, bpm: 96 });
  E.push([BI3.INS[0], at => paperFlip(at, 1)]); motivo(E, BI3.INS[0] + .2, BI3.INS[1], JURAMENTO, { v: .45, box: true, bass: false, bpm: 66 }); E.push([BI3.INS[0] + 5.2, at => stingerJ(at, .5)]);
  E.push([78.4, at => pad([38, 44, 50, 53], at, 5, 1.2)]); E.push([81.0, at => stingerJ(at, .7)]);
  /* EL PÁRAMO: Lucio ve la vena */
  E.push([LV.A, at => noiseHit(at, LV.END - LV.A, { type: 'bandpass', f: 600, q: .4, vol: .03, atk: .8 })]); lucioOst(E, LV.A, LV.END, .5, 76);
  for (let t = LV.SEE; t < LV.END; t += 2.6) E.push([t, at => hiloJ(at, .8, .4)]); E.push([97.0, at => pad([38, 45, 50], at, 4, 1)]);
  /* LA SEGUNDA LUNA: el patio */
  for (let t = SL.WALK[0]; t < SL.WALK[1]; t += .45) E.push([t, at => stepTap(at, .4, 900)]); motivo(E, SL.A, SL.FALL, OFELIA, { v: .45, box: true, bass: false, flute: .4, bpm: 84 });
  E.push([SL.FALL - .6, at => hiloJ(at, .8, 1)]); E.push([SL.FALL, at => { thump(at, .6, 90); stingerJ(at, .8); soploJ(at, 2, .5); }]);
  motivo(E, 105.0, SL.LETTER[0], OFELIA, { v: .55, pad: .8, box: true, bass: true, bpm: 66, minor: true });
  E.push([SL.LETTER[0], at => whoosh(at, 2, .5, 400, 1200)]); lucioOst(E, SL.LETTER[0] + .6, SL.INS[1], .55, 92); E.push([SL.INS[0], at => paperFlip(at, 1)]);
  E.push([SL.BURN[0], at => { arderJ(at, 1); fuegoJ(at, 1.6, .6); }]); motivo(E, 128.0, SL.END + .3, JURAMENTO, { v: .55, pad: .7, box: true, bass: true, bpm: 80, minor: false });
  /* EL ENTRENAMIENTO */
  motivo(E, EN.A, EN.END, CIRIAL, { v: .5, box: true, bass: true, drums: true, bpm: 112 });
  E.push([EN.B1[0], at => lanzarJ(at, .7, 500, 1500)]); E.push([135.6, at => { murallaJ(at, .7); murallaJ(at + .08, .5); }]); E.push([EN.POP, at => { choqueJ(at, .3, .8); petardoJ(at + .05, .8); }]); E.push([EN.BACK[0] + .7, at => thump(at, .4, 120)]);
  E.push([EN.B2[0], at => lanzarJ(at, 1, 400, 1400)]); E.push([EN.WALL, at => { murallaJ(at, 1.2); oroJ(at + .2, .6); }]); E.push([EN.B2[1], at => { impactoJ(at, .6); clingJ(at, .8); }]); E.push([EN.BOUNCE[0], at => whoosh(at, 1, .6, 600, 2400)]);
  E.push([154.0, at => { aplausoJ(at, 1.2, .25); }]);
  /* LA VÍSPERA */
  E.push([VI.A, at => noiseHit(at, VI.END - VI.A, { type: 'bandpass', f: 500, q: .4, vol: .025, atk: 1 })]); motivo(E, VI.A + .4, VI.END + .3, OFELIA, { v: .55, pad: .8, flute: .6, box: true, bass: true, bpm: 66 });
  E.push([176.4, at => oroJ(at, .5)]); for (let t = VI.CAN[0] + .2; t < VI.CAN[0] + 1.4; t += .4) E.push([t, at => stepTap(at, .25, 800)]);
  /* LA ÚLTIMA LUNA */
  for (let t = UL.WALK[0]; t < UL.WALK[1]; t += .45) E.push([t, at => stepTap(at, .5, 700)]); E.push([UL.A, at => pad([38, 45, 50, 53], at, 5, 1)]);
  lucioOst(E, 189.0, UL.MOON[0], .5, 80); E.push([UL.MOON[0], at => { pad([37, 44, 49, 52, 56], at, 4, 1.4, 'sawtooth'); gong(at); soploJ(at, 3, .5); }]);
  E.push([UL.V1[0], at => hiloJ(at, 1.6, 1.2)]); E.push([UL.FALL, at => { thump(at, .6, 90); stingerJ(at, 1); }]); duelo(E, UL.FALL + .4, UL.IN, { v: .6, bpm: 132 });
  E.push([UL.GRAB, at => { hiloJ(at, 2, 1.4); cloth(at, .6, .8); }]); E.push([UL.R1[0], at => whoosh(at, 2.6, 1, 300, 2400)]); E.push([UL.IN, at => { estallidoJ(at, 1); soploJ(at, 2.4, 1); }]);
  E.push([UL.BLACK[0], at => pad([36, 43, 48, 51], at, 2, 1.4, 'sawtooth')]); E.push([UL.GOLD[0], at => { powerDownJ(at, 1); oroJ(at + .3, 1); }]); E.push([UL.DOWN, at => thump(at, .5, 80)]);
  motivo(E, 217.0, 232.0, JURAMENTO, { v: .5, pad: .8, box: true, bass: false, bpm: 60, minor: true }); E.push([224.0, at => soploJ(at, 6, .25)]);
  E.push([232.2, at => pad([40, 47, 52, 55], at, 4, 1)]);
  /* EL PERDÓN */
  for (let t = PE.WALK[0]; t < PE.WALK[1]; t += .5) E.push([t, at => stepTap(at, .4, 700)]); motivo(E, 239.0, PE.GOLD[0], JURAMENTO, { v: .5, box: true, bass: false, flute: .6, bpm: 70 });
  E.push([PE.GOLD[0], at => { oroJ(at, 1.3); pad([50, 57, 62, 66], at, 6, 1.3); hiloJ(at, 2, .8); }]); E.push([PE.CUT[0], at => oroJ(at, 1)]);
  E.push([PE.RISE[0], at => { soploJ(at, 4, .8); whoosh(at, 4, 1, 1800, 200); }]); motivo(E, PE.GOLD[1], PE.END + .3, JURAMENTO, { v: .7, pad: true, box: true, flute: .7, minor: false, bpm: 80, up: 0 });
  E.push([PE.WHITE[1], at => clingJ(at, 1)]);
  /* LA PRIMAVERA */
  E.push([PR.A, at => noiseHit(at, PR.END - PR.A, { type: 'bandpass', f: 2600, q: 1.2, vol: .006, atk: 1 })]); for (let t = PR.A + 2; t < PR.END; t += 3.4) E.push([t, at => { for (let k = 0; k < 3; k++) tone(2600 + hsh(t, k) * 900, at + k * .09, .07, .012, 'sine', 3200 + hsh(t, k) * 700); }]);
  E.push([PR.STRIKE, at => { noiseHit(at, .12, { type: 'highpass', f: 2500, vol: .15 }); fuegoJ(at + .1, .6, .3); }]); E.push([PR.LAMP, at => clingJ(at, .5)]); E.push([PR.JUMP[1], at => { chispaJ(at, .7); oroJ(at + .1, .8); }]);
  motivo(E, PR.A + .4, PR.LW[0], OFELIA, { v: .5, box: true, flute: .6, bass: true, pad: .6, minor: false, bpm: 84 });
  for (let t = PR.LW[0]; t < PR.LW[1]; t += .5) E.push([t, at => stepTap(at, .3, 900)]); motivo(E, PR.LW[0], PR.END, JURAMENTO, { v: .6, box: true, flute: .6, bass: true, pad: .7, minor: false, bpm: 76 });
  /* FIN */
  E.push([FI.A, at => { pad([50, 57, 62, 66, 69], at, 6, 1.2); gong(at); }]); motivo(E, FI.A + .6, FI.END, JURAMENTO, { v: .55, box: true, flute: .6, minor: false, bpm: 66 });
  /* LAS LUCES DEL CINE Y LA OVACIÓN */
  E.push([F3.A, at => proyectorJ(at, 3, .8)]); E.push([F3.LIGHTS[1] - .2, at => clickJ(at, .6)]); E.push([F3.PLATEA, at => aplausoJ(at, F3.OVA - F3.PLATEA, .35)]);
  E.push([323.4, at => { for (let k = 0; k < 4; k++) tone(500 + k * 80, at + k * .09, .1, .03, 'square', 700 + k * 80); }]); E.push([326.4, at => quack(at, .6, 320)]);
  E.push([F3.OVA, at => { aplausoJ(at, 6.4, 1.2); vitoresJ(at, 6, 1.1); }]); E.push([F3.MAYOR, at => aplausoJ(at, 1.4, .6)]);
  E.push([F3.MAYOR + 4.6, at => { aplausoJ(at, 5, 1.2); vitoresJ(at, 4, 1.1); confetiJ(at); }]); motivo(E, F3.MAYOR + 4.6, F3.END - 1, FANFARRIA, { v: .6, brass: 1, box: false, drums: true });
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function placeJ3(t) {
  if (t < C3.END) return 'sala'; if (t < P3.END) return 'negro'; if (t < VE.END) return 'verdin'; if (t < BI3.END) return 'biblio'; if (t < LV.END) return 'paramo'; if (t < SL.END) return 'nieve';
  if (t < EN.END) return 'salon'; if (t < VI.END) return 'noche'; if (t < PE.END) return 'nieve'; if (t < PR.END) return 'primavera'; if (t < F3.A) return 'negro'; return t < F3.LIGHTS[1] ? 'salaOscura' : 'sala';
}
function filmBedsJ3(t, n) {
  const P = placeJ3(t);
  bedSet('hiss', .004, n);
  bedSet('crowd', P === 'sala' ? (t > C3.DIM - .5 && t < C3.END ? .01 : .045) : 0, n);
  bedSet('room', P === 'biblio' || P === 'salon' || P === 'verdin' ? .03 : P === 'salaOscura' ? .02 : 0, n);
  bedSet('night', P === 'noche' || P === 'nieve' ? .01 : 0, n);
  bedSet('water', P === 'verdin' ? .025 : 0, n);
  bedSet('wind', P === 'nieve' ? .025 : P === 'paramo' ? .05 : P === 'noche' ? .02 : P === 'primavera' ? .008 : 0, n);
  bedSet('rain', 0, n);
  bedSet('fire', P === 'verdin' ? .04 : P === 'salon' ? .02 : 0, n);
}
