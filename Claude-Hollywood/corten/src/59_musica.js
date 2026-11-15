/* =====================================================================
   ¡CORTEN! · LA PARTITURA Y EL FOLEY (instrumentos de «Licencia para graznar»; aplausos, proyector y camas de «El Juramento Roto»)
   Temas: PIPA (marcha de banda infantil en sol mayor, con prisa), el ragtime del cine mudo (piano solo en do mayor:
   bajo a saltos y melodía sincopada) y el hilo musical de Sinergia (un pad que no va a ninguna parte y un «ding»).
   ===================================================================== */
const PIPA = { bpm: 132, beats: 4, mel: [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 71, 1], [4, 72, 1], [5, 76, 1], [6, 74, 1], [7, 71, 1], [8, 69, 1], [9, 72, 1], [10, 71, 1], [11, 67, 1], [12, 69, 1], [13, 66, 1], [14, 67, 2]],
  ch: [[43, [59, 62, 67]], [48, [60, 64, 67]], [50, [62, 66, 69]], [43, [59, 62, 67]]] };
/* el ragtime: 8 compases (do · do · sol7 · do · fa · do · sol7 · do), corcheas con síncopas; null = ligadura o silencio */
const RAG_CH = [[36, [64, 67, 72]], [36, [64, 67, 72]], [43, [65, 71, 74]], [36, [64, 67, 72]], [41, [65, 69, 72]], [36, [64, 67, 72]], [43, [65, 71, 74]], [36, [64, 67, 72]]];
const RAG_MEL = [[76, null, 79, 76, null, 72, 74, 76], [79, 81, 79, null, 76, 74, 72, null], [74, null, 77, 74, null, 71, 72, 74], [76, 72, 67, null, 72, null, null, null],
  [77, null, 81, 77, null, 74, 76, 77], [79, 76, 72, null, 76, 79, 84, null], [83, 81, 79, 77, 76, 74, 72, 71], [72, null, 79, null, 84, null, null, null]];
function ragtime(E, a, b, v = 1, bpm = 112) { const q = 60 / bpm, e8 = q / 2; for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const [root, ch] = RAG_CH[bar % 8], mel = RAG_MEL[bar % 8];
  for (let k = 0; k < 4; k++) { const at0 = t0 + k * q; if (at0 >= b) break; if (k % 2 === 0) E.push([at0, at => piano(root + (k === 2 ? 7 : 0) - 12 * (k === 0 ? 0 : 0), at, .9 * v)]); else E.push([at0, at => { for (const n of ch) piano(n - 12, at, .45 * v); }]); }
  mel.forEach((n, i) => { const at0 = t0 + i * e8; if (n && at0 < b) E.push([at0, at => piano(n, at, .7 * v)]); }); } }
/* el hilo musical de Sinergia: acordes de séptima larguísimos y un «ding» cada ocho segundos */
function hiloMusical(E, a, b, v = 1) { const CH = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 64]]; let i = 0; for (let t = a; t < b - .1; t += 4, i++) { const ch = CH[i % 4]; E.push([t, at => pad(ch, at, Math.min(4.2, b - t), .55 * v)]); E.push([t, at => tri(ch[0] - 24, at, 3.6, .5 * v)]); if (i % 2 === 0) E.push([t + .02, at => { tone(1318, at, 1.6, .025 * v, 'sine'); tone(988, at + .18, 1.8, .02 * v, 'sine'); }]); } }
/* risas de la sala: muchas «ja» cortas a destiempo (ruido filtrado a golpes de 6–8 Hz) */
function risasJ(at, dur, v = 1) { for (let p = 0; p < 7; p++) { const f = 500 + hsh(p, 1) * 700, rate = 5.5 + hsh(p, 2) * 2.5, st = at + hsh(p, 3) * .4; for (let k = 0; st + k / rate < at + dur; k++) noiseHit(st + k / rate, .09, { type: 'bandpass', f: f * (1 + .1 * Math.sin(k)), q: 4, vol: .03 * v * (1 - k / rate / dur * .5) }); } }
/* la claqueta: un chasquido seco de madera */
function claqJ(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 2200, vol: .35 * v }); tone(1400, at, .04, .08 * v, 'square', 600); thump(at, .2 * v, 220); }
/* el silbato de tobogán (caídas) y el «boing» */
function caidaJ(at, v = 1) { tone(1500, at, .7, .04 * v, 'sine', 300); }
function boingJ(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(180, at); o.frequency.linearRampToValueAtTime(520, at + .12); for (let k = 0; k < 8; k++) o.frequency.setValueAtTime(320 + (k % 2 ? 140 : -60) * Math.exp(-k * .3), at + .12 + k * .05); g.gain.setValueAtTime(.12 * v, at); g.gain.exponentialRampToValueAtTime(.001, at + .6); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .65); }
function chapuzonJ(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 900, q: .7, vol: .3 * v }); noiseHit(at + .05, 1.1, { type: 'lowpass', f: 2400, f2: 400, vol: .14 * v }); for (let k = 0; k < 6; k++) gotaJ(at + .2 + k * .11, .5 * v, 600 + hsh(k, at) * 600); }
function olaJ(at, v = 1) { noiseHit(at, 1.6, { type: 'lowpass', f: 600, f2: 2400, vol: .2 * v, atk: 1 }); noiseHit(at + 1.2, 1.6, { type: 'bandpass', f: 1400, q: .6, vol: .22 * v }); }
function tictacJ(at, dur, v = 1) { let t = 0, k = 0; while (t < dur) { const step = .45 * Math.pow(.86, k); tone(k % 2 ? 2400 : 1800, at + t, .03, .03 * v, 'square'); t += Math.max(.05, step); k++; } }
function filmEventsCT() {
  const E = [];
  /* el cine */
  E.push([0, at => aplausoJ(at, 2.4, .9)]); E.push([11.6, at => { boingJ(at, .6); }]); E.push([21.0, at => creak(at, .4)]); motivo(E, .2, CI.PLATEA, FANFARRIA, { v: .3, box: true, bass: false, bpm: 100 });
  E.push([CI.PIPA, at => pad([55, 59, 62, 67], at, 5, .9)]);
  /* los títulos */
  E.push([TI.A, at => whoosh(at, .8, .5, 300, 1200)]); E.push([TI.CLAP, at => { claqJ(at, 1.2); thump(at, .6, 90); }]); motivo(E, TI.CLAP + .1, TI.END, PIPA, { v: .55, brass: 1, box: false, drums: true });
  /* el casting */
  motivo(E, CAS.A, CAS.INS[0], PIPA, { v: .4, box: true, flute: .5, bass: true, bpm: 120 }); for (let t = CAS.TITO[0]; t < CAS.TITO[1]; t += .3) E.push([t, at => stepTap(at, .3, 900)]);
  E.push([44.0, at => { for (let k = 0; k < 6; k++) tone(300 + k * 10, at + k * .1, .06, .02, 'square'); }]); E.push([56.4, at => quack(at, .7, 300)]); E.push([63.8, at => caidaJ(at, .6)]); E.push([CAS.VAN[0], at => noiseHit(at, CAS.VAN[1] - CAS.VAN[0], { type: 'lowpass', f: 300, vol: .05, brown: true, atk: 1.2 })]); E.push([79.0, at => { tone(392, at, .35, .05, 'square'); tone(330, at + .4, .4, .05, 'square'); }]);
  for (let t = CAS.INS[0] + .3; t < CAS.INS[1] - .4; t += .45) E.push([t, at => noiseHit(at, .2, { type: 'bandpass', f: 3000 + hsh(t, 1) * 1500, q: 2, vol: .03 })]); E.push([CAS.INS[0] + 4.6, at => oroJ(at, .5)]);
  /* toma 1 */
  for (const c of [T1.CL1, T1.CL2, T1.CL7]) E.push([c, at => claqJ(at)]);
  for (const [a, v] of [[T1.AC1, 1], [T1.AC2, 2], [T1.AC7, 7]]) { motivo(E, a, a + (v === 7 ? 2.0 : 1.0), PIPA, { v: .45, brass: 1, box: false, drums: true, bass: false }); E.push([a + .3, at => whoosh(at, .6, .5, 400, 1600)]); E.push([a + (v === 7 ? 2.0 : 1.0), at => { chapuzonJ(at, v === 7 ? 1.4 : 1); if (v === 2) thump(at, .6, 120); }]); if (v === 7) { E.push([a + 1.0, at => boingJ(at, .8)]); } else E.push([a + .5, at => caidaJ(at, .5)]); }
  E.push([T1.CUT, at => stingerJ(at, .4)]); E.push([109.2, at => quack(at, .6, 260)]);
  /* toma 2 */
  E.push([T2.CL, at => claqJ(at)]); E.push([T2.AC + 6.6, at => { organ([50, 53, 57, 61], at, 3, .5); soploJ(at, 2, .3); }]); E.push([T2.AC + 8.0, at => whoosh(at, 1.6, .7, 200, 900)]);
  E.push([T2.AC + 10.2, at => { tone(500, at, .8, .05, 'square', 1600); }]); E.push([T2.AC + 10.6, at => soploJ(at, 3.5, .7)]); E.push([T2.AC + 11.2, at => { caidaJ(at, .7); thump(at + .5, .4, 100); }]); E.push([T2.CUT, at => stingerJ(at, .4)]);
  motivo(E, T2.A, T2.AC + 6.4, JURAMENTO, { v: .35, box: true, bass: false, bpm: 96 }); motivo(E, T2.CUT + .6, T2.END, PIPA, { v: .35, box: true, bass: false, bpm: 120 });
  /* toma 3 */
  E.push([T3.CL, at => claqJ(at)]); motivo(E, T3.AC + 2.0, T3.AC + 7.4, OFELIA, { v: .4, flute: .6, box: true, bass: false, up: 5 }); E.push([T3.AC + 7.0, at => olaJ(at, 1.2)]); E.push([T3.AC + 8.2, at => chapuzonJ(at, 1.3)]); E.push([T3.CUT, at => stingerJ(at, .4)]);
  motivo(E, T3.CUT + 1.4, T3.END, PIPA, { v: .35, box: true, bass: false, bpm: 110 });
  /* toma 4 */
  E.push([T4.CL, at => claqJ(at)]); E.push([T4.AC + 2.0, at => tictacJ(at, 8.0, 1)]); E.push([T4.AC + 2.0, at => whoosh(at, 8, .4, 200, 1400)]); lucioOst(E, T4.AC + .4, T4.AC + 10, .5, 132);
  E.push([T4.AC + 9.6, at => { for (let k = 0; k < 12; k++) tone(4200 + hsh(k, 1) * 300, at + k * .3, .05, .006, 'sine', 4600); }]); E.push([182.2, at => gong(at)]);
  /* toma 5 */
  motivo(E, T5.A, T5.CL - .2, PIPA, { v: .4, box: true, flute: .5, bass: true, bpm: 120 }); E.push([T5.CL, at => claqJ(at)]); motivo(E, T5.AC, T5.AC + 3.6, PIPA, { v: .6, brass: 1, box: false, drums: true });
  E.push([T5.AC + 3.4, at => { soploJ(at, 7, .5); noiseHit(at, 6, { type: 'bandpass', f: 500, q: .5, vol: .045, atk: .8 }); }]); for (let k = 0; k < 10; k++) E.push([T5.AC + 4.6 + k * .5, at => noiseHit(at, .12, { type: 'bandpass', f: 1200 + k * 60, q: 1.4, vol: .06 })]);
  E.push([T5.AC + 8.0, at => truenoJ(at, .7)]); E.push([T5.AC + 15.0, at => caidaJ(at, .8)]); E.push([T5.AC + 15.5, at => chapuzonJ(at, 1.5)]); E.push([T5.CUT, at => stingerJ(at, .8)]);
  /* la crisis */
  E.push([CR.A + .5, at => truenoJ(at, .5)]); motivo(E, CR.A + .4, CR.END, PIPA, { v: .45, box: true, bass: true, minor: true, bpm: 62, pad: .6 }); E.push([CR.THROW + .8, at => { thump(at, .4, 140); noiseHit(at, .2, { type: 'bandpass', f: 1600, vol: .08 }); }]);
  /* la noche en la casita */
  E.push([NO.IN[0], at => creak(at, .5)]); E.push([NO.SET[1], at => thump(at, .3, 160)]); E.push([NO.ON, at => proyectorJ(at, NO.MONT[0] - NO.ON, .5)]); E.push([NO.ON, at => clickJ(at, .8)]);
  E.push([NO.KNOCK, at => { thump(at, .5, 120); thump(at + .22, .5, 120); }]); E.push([NO.PIPA[0], at => creak(at, .6)]);
  motivo(E, 253.4, NO.MONT[0], PIPA, { v: .4, box: true, flute: .4, bass: false, bpm: 84 }); E.push([270.6, at => oroJ(at, .7)]);
  ragtime(E, NO.MONT[0], NO.MONT[1], .55, 150); for (let t = NO.MONT[0] + .9; t < NO.MONT[1]; t += 2) E.push([t, at => tijeraJ(at, .8)]);
  for (let k = 0; k < 8; k++) E.push([NO.DAWN + .4 + k * .45, at => tone(2600 + hsh(k, 5) * 900, at, .08, .015, 'sine', 3400)]);
  /* el festival */
  motivo(E, FS.A, FS.SIN - .4, FANFARRIA, { v: .45, brass: 1, box: false, drums: true }); hiloMusical(E, FS.SIN + 3.2, FS.SINEND, .9); E.push([FS.SIN, at => { tone(1318, at, 2, .03, 'sine'); }]);
  E.push([296.4, at => tone(300, at, 1.2, .04, 'triangle', 160)]); E.push([304.0, at => tone(280, at, 1.3, .04, 'triangle', 150)]);
  E.push([FS.CLAPS, at => clapJ(at, .5)]); E.push([FS.CLAPS + .9, at => clapJ(at, .4)]);
  E.push([FS.DIM, at => powerDownJ(at, .5)]); E.push([FS.BEAM, at => clickJ(at, 1)]); E.push([FS.BEAM, at => proyectorJ(at, FS.END - FS.BEAM + 67, .35)]); for (let k = 0; k < 3; k++) E.push([FS.COUNT + k * .8, at => bipCuentaJ(at, 1)]);
  /* la película muda: el piano y las risas de la sala */
  ragtime(E, FS.END, 388.0, .9, 116); for (const P of PM) if (P[2] === 'contra') E.push([P[0] - .2, at => risasJ(at, P[1] - P[0] + .6, 1.4)]);
  for (const [a, v] of [[328.6 + (1 - -.5) / 1.5, 1], [335.4 + (1 + .3) / 1.8, .8], [337.6 + (2 + .3) / 1.4, 1]]) E.push([a + .3, at => risasJ(at, 1.6, .9)]);
  E.push([343.4 + (10.6 - 4.4) / 1.5, at => risasJ(at, 2.4, 1.1)]); E.push([357.8 + (8.4 - 3.4) / 1.4, at => risasJ(at, 2.2, 1.2)]); E.push([365.0, at => risasJ(at, 1.2, .8)]); E.push([376.6 + (4.4 - 1.4) / 2, at => risasJ(at, 3, 1.1)]); E.push([376.6 + (15.5 - 1.4) / 2, at => risasJ(at, 2.4, 1.3)]);
  E.push([384.4, at => { for (const n of [60, 64, 67, 72, 76]) piano(n, at, .8); }]);
  /* la ovación */
  E.push([OV.A, at => { aplausoJ(at, 14, 1.2); vitoresJ(at, 12, .9); }]); E.push([OV.METER[0], at => tone(200, at, OV.BURST - OV.METER[0], .03, 'square', 1200)]);
  E.push([OV.BURST, at => { boom(at, .8); boingJ(at + .1, 1); noiseHit(at, 1.2, { type: 'highpass', f: 3000, vol: .12 }); }]); E.push([OV.WIN + .4, at => { confetiJ(at); vitoresJ(at, 4, 1.2); }]);
  motivo(E, OV.WIN, FT.A, FANFARRIA, { v: .6, brass: 1, box: false, drums: true });
  /* la última toma */
  E.push([FT.A, at => aplausoJ(at, 3, .5)]); E.push([FT.CLAP, at => claqJ(at, 1.2)]); motivo(E, FT.ACC, FT.FREEZE, PIPA, { v: .6, brass: 1, box: false, drums: true }); E.push([415.2, at => quack(at, .8, 300)]);
  E.push([FT.FREEZE, at => { clickJ(at, 1); proyectorJ(at, 4, .4); }]); E.push([FT.FIN, at => { for (const n of [48, 60, 64, 67, 72]) piano(n, at, .9); }]);
  /* los créditos */
  ragtime(E, CRD.A, 440.0, .8, 112); E.push([440.0, at => { for (const n of [36, 48, 64, 67, 72, 76]) piano(n, at, .9); }]);
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function placeCT(t) {
  if (t < CI.END) return 'sala'; if (t < CAS.A) return 'negro'; if (t < CAS.INS[0]) return 'plaza'; if (t < T1.A) return 'negro'; if (t < T2.A) return 'plaza'; if (t < T3.A) return 'rio'; if (t < T4.A) return 'playa';
  if (t < T5.A) return t < T4.AC + 6 ? 'plaza' : 'nochePlaza'; if (t < CR.A) return t < T5.AC + 8 ? 'viento' : 'lluvia'; if (t < NO.A) return 'lluvia'; if (t < NO.MONT[0]) return 'casita'; if (t < NO.DAWN) return 'negro'; if (t < FS.A) return 'casita';
  if (t < FS.END) return 'sala'; if (t < 388.0) return 'mudo'; if (t < FT.FREEZE) return 'sala'; return 'mudo';
}
function filmBedsCT(t, n) {
  const P = placeCT(t);
  bedSet('hiss', .004, n);
  bedSet('crowd', P === 'sala' ? (win(t, FS.SIN, FS.SINEND) ? .015 : .04) : P === 'plaza' ? .012 : 0, n);
  bedSet('room', P === 'casita' ? .03 : P === 'mudo' ? .02 : 0, n);
  bedSet('night', P === 'nochePlaza' || P === 'casita' ? .012 : 0, n);
  bedSet('water', P === 'playa' ? .05 : P === 'rio' ? .03 : P === 'plaza' ? .012 : 0, n);
  bedSet('wind', P === 'viento' ? .028 : P === 'lluvia' ? .008 : P === 'rio' ? .01 : 0, n);
  bedSet('rain', P === 'lluvia' ? .022 : 0, n);
  bedSet('fire', 0, n);
}
