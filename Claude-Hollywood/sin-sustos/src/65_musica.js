/* =====================================================================
   FERMÍN, SIN SUSTOS · LA PARTITURA Y EL FOLEY (instrumentos de «Licencia para graznar»; aplausos, vítores y camas de «El Juramento Roto»;
   el hilo musical y la marcha de Pipa de «¡Corten!»)
   El tema de Fermín (fa mayor, 4/4 a 100; la melodía sube, duda en un si natural y vuelve):
     caja de música y flauta en Almagre · mecánico (cuadrada, sin bajo, a negras del sello) en Rejilla · en menor y lento en la soledad ·
     con banda, metales y batería en el reencuentro y la fiesta.
   «Cumpleaños feliz» (melodía tradicional, de dominio público) al piano, muy bajito.
   ===================================================================== */
const FERMIN_T = { bpm: 100, beats: 4, ch: [[41, [57, 60, 65]], [38, [57, 62, 65]], [46, [58, 62, 65]], [48, [55, 60, 64]]],
  mel: [[0, 69, 1], [1, 72, 1], [2, 71, .5], [2.5, 72, .5], [3, 77, 1], [4, 76, 1], [5, 74, 1], [6, 72, 1.5], [7.5, 69, .5], [8, 70, 1], [9, 74, 1], [10, 72, .5], [10.5, 70, .5], [11, 69, 1], [12, 67, 1], [13, 69, .5], [13.5, 70, .5], [14, 72, 2]] };
/* «Cumpleaños feliz» en fa: [nota, pulsos] (3/4) */
const CUMPLE = [[60, .75], [60, .25], [62, 1], [60, 1], [65, 1], [64, 2], [60, .75], [60, .25], [62, 1], [60, 1], [67, 1], [65, 2], [60, .75], [60, .25], [72, 1], [69, 1], [65, 1], [64, 1], [62, 1]];
function cumpleFeliz(E, a, n, v = 1, q = .6) { let t = a; for (let i = 0; i < Math.min(n, CUMPLE.length); i++) { const [m, d] = CUMPLE[i]; E.push([t, at => piano(m + 12, at, .55 * v)]); if (i % 6 === 0) E.push([t, at => piano([41, 41, 48][Math.floor(i / 6) % 3], at, .35 * v)]); t += d * q; } }
/* ---------- foley propio ---------- */
function selloJ(at, v = 1) { thump(at, .45 * v, 95); noiseHit(at, .05, { type: 'bandpass', f: 1600, q: 1.2, vol: .1 * v }); }
function tacJ(at, v = 1) { tone(2100, at, .018, .018 * v, 'square'); }
function grilloJ(at, v = 1) { for (let k = 0; k < 3; k++) tone(4300, at + k * .06, .035, .012 * v, 'sine'); }
function latidoJ(at, v = 1) { thump(at, .35 * v, 60); thump(at + .22, .25 * v, 55); }
function risaBeigeJ(at, v = 1, n = 8) { for (let k = 0; k < n; k++) tone(330 - k * 14, at + k * .16, .1, .045 * v, 'square', 300 - k * 14); }
function megafonoJ(at, v = 1) { tone(2380, at, .35, .02 * v, 'sine', 2620); noiseHit(at, .3, { type: 'bandpass', f: 1400, q: 3, vol: .04 * v }); }
function booJ(at, v = 1) { organ([50, 53, 57, 61], at, 2.2, .45 * v); soploJ(at, 1.8, .35 * v); }
function cerrojoJ(at, v = 1) { clickJ(at, .8 * v); noiseHit(at + .03, .06, { type: 'highpass', f: 2600, vol: .06 * v }); }
function motorJ(at, dur, v = 1, up = 0) { noiseHit(at, dur, { type: 'lowpass', f: 180 + up * 120, vol: .09 * v, brown: true, atk: Math.min(1.2, dur * .3) }); tone(48, at, dur, .03 * v, 'sawtooth', 48 + up * 30); }
function frenoJ(at, v = 1) { noiseHit(at, .6, { type: 'highpass', f: 3800, vol: .05 * v }); tone(1600, at, .5, .01 * v, 'sine', 1300); }
function puertaBusJ(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 2200, q: .8, vol: .07 * v, atk: .02 }); thump(at + .45, .25 * v, 120); }
function cafeteraJ(at, dur, v = 1) { for (let t = 0; t < dur; t += .09) noiseHit(at + t, .08, { type: 'bandpass', f: 500 + hsh(t, 3) * 300, q: 3, vol: .04 * v }); tone(220, at, dur, .01 * v, 'triangle', 200); }
function encenderJ(at, v = 1) { tone(70, at, 1.4, .05 * v, 'sawtooth', 120); tone(140, at + .2, 1.2, .02 * v, 'sine', 240); noiseHit(at + 1.0, .3, { type: 'highpass', f: 5000, vol: .03 * v }); }
function zumbidoJ(at, dur, v = 1) { tone(120, at, dur, .006 * v, 'sine'); tone(240, at, dur, .003 * v, 'sine'); }
function cerillaJ(at, v = 1) { noiseHit(at, .25, { type: 'highpass', f: 2400, vol: .1 * v }); noiseHit(at + .05, .5, { type: 'bandpass', f: 900, q: .7, vol: .05 * v, atk: .05 }); }
function congelaJ(at, v = 1) { noiseHit(at, .06, { type: 'highpass', f: 3000, vol: .12 * v }); tone(880, at, .4, .03 * v, 'square', 220); }
/* ---------- la rutina: el sello a negras (la misma negra que el tema mecánico) ---------- */
function rutinaMusica(E) {
  RU.SHOTS.forEach(([t0, kind], i) => { const t1 = i + 1 < RU.SHOTS.length ? RU.SHOTS[i + 1][0] : RU.END;
    if (kind === 'alarma') { E.push([t0 + .05, at => alarmBeep(at, 4)]); E.push([t0 + .6, at => thump(at, .3, 140)]); }
    else if (kind === 'cafe') { E.push([t0 + .3, at => cafeteraJ(at, 1.0)]); E.push([t0 + .1, at => tacJ(at, 1.5)]); }
    else if (kind === 'mesa') { for (let k = 0; t0 + (k + .5) * .62 < t1; k++) E.push([t0 + (k + .5) * .62, at => selloJ(at, .9)]); motivo(E, t0 + .31, t1, FERMIN_T, { v: .32, box: false, brass: .5, bass: false, bpm: 60 / .62 }); E.push([t0, at => zumbidoJ(at, t1 - t0, 1)]); }
    else { E.push([t0 + 2.4, at => { tone(1318, at, 1.6, .03, 'sine'); tone(1046, at + .25, 1.6, .03, 'sine'); }]); for (let k = 0; k < 3; k++) E.push([RU.CLAP[0] + k * .45, at => clapJ(at, .8)]); motivo(E, 218.8, RU.END, FERMIN_T, { v: .4, box: true, flute: .5, bass: true, bpm: 112 }); E.push([221.6, at => selloJ(at, 1.4)]); } });
}
function filmEventsSS() {
  const E = [];
  /* ---- prólogo ---- */
  motivo(E, .4, L1.FRZ, FERMIN_T, { v: .38, box: true, flute: .35, bass: true });
  for (let t = L1.WALK[0]; t < L1.WALK[1]; t += .36) E.push([t, at => stepTap(at, .25, 2200)]);
  E.push([5.6, at => whoosh(at, .4, .4, 600, 1800)]); E.push([L1.RAM[0] + .5, at => quack(at, .9, 320)]); E.push([L1.JUMP, at => boingJ(at, .7)]); for (let k = 0; k < 6; k++) E.push([L1.JUMP + .75 + k * .09, at => thump(at, .12, 220 + k * 20)]);
  for (const [f, n] of [[L1.FRZ, 1], [L2.FRZ, 2], [L3.FRZ, 3], [L4.FRZ[0], 4]]) { E.push([f, at => congelaJ(at, 1)]); E.push([f + .15, at => selloJ(at, 1.3)]); }
  motivo(E, PR.MAR[0] + .3, L2.RISE[0], FERMIN_T, { v: .3, box: true, bass: false, pad: .4 }); E.push([L2.RISE[0], at => riserJS(at, 1.4)]); E.push([15.2, at => booJ(at, 1)]); E.push([L2.JUMP, at => boingJ(at, .7)]);
  motivo(E, PR.MIE[0] + .3, L3.SHOUT - .2, FERMIN_T, { v: .32, box: true, flute: .4, bass: true, bpm: 108 }); for (let t = L3.SNEAK[0]; t < L3.SNEAK[1]; t += .3) E.push([t, at => stepTap(at, .12, 1600)]); E.push([L3.SHOUT, at => megafonoJ(at, 1.2)]); E.push([L3.JUMP, at => boingJ(at, .7)]);
  motivo(E, PR.JUE[0] + .3, L4.BEIGE[0], FERMIN_T, { v: .26, box: true, bass: false, pad: .5, minor: true, bpm: 88 }); E.push([L4.BEIGE[0], at => clickJ(at, .9)]); E.push([37.2, at => risaBeigeJ(at, 1.1, 9)]); E.push([L4.JUMP, at => boingJ(at, .7)]);
  for (let t = L4.RUN[0]; t < L4.RUN[1]; t += .14) E.push([t, at => stepTap(at, .2, 2400)]); E.push([L4.RUN[0] + .2, at => whoosh(at, 1.2, .5, 500, 2000)]);
  for (let t = 32; t < 58; t += 2.3) E.push([t, at => grilloJ(at, .7)]);
  motivo(E, 45.6, 57.6, PIPA, { v: .28, box: true, bass: false, bpm: 96, pad: .3 });
  /* ---- el 4.º B ---- */
  for (const t of DE.LOCK) E.push([t, at => cerrojoJ(at, 1)]); E.push([DE.IN[0], at => creak(at, .5)]); E.push([DE.IN[0] + .9, at => thump(at, .3, 110)]);
  motivo(E, DE.SOFA[0], DE.TVON, FERMIN_T, { v: .22, box: true, bass: false, pad: .35, minor: true, bpm: 80 });
  E.push([DE.TVON, at => noiseHit(at, .5, { type: 'highpass', f: 4000, vol: .05 })]);
  hiloMusical(E, DE.AD[0], DE.AD[1], .9); for (const [t, n] of [[68.2, 72], [68.5, 76], [68.8, 79], [69.1, 84]]) E.push([t, at => mbox(n, at, .7)]); E.push([73.4, at => { tone(1318, at, 1.4, .03, 'sine'); }]);
  E.push([76.8, at => clingJ(at, .5)]); E.push([DE.UP, at => boingJ(at, .4)]);
  for (let i = 0; i < 4; i++) { E.push([DE.PACK[0] + i * .7, at => whoosh(at, .5, .35, 700, 1800)]); E.push([DE.PACK[0] + i * .7 + .68, at => thump(at, .2, 160)]); }
  motivo(E, DE.UP, DE.FOTO[0], FERMIN_T, { v: .3, box: true, flute: .4, bass: true, bpm: 116 });
  for (const [t, n] of [[DE.FOTO[0] + .4, 69], [DE.FOTO[0] + 1.2, 72], [DE.FOTO[0] + 2.0, 71], [DE.FOTO[0] + 2.8, 68]]) E.push([t, at => piano(n, at, .5)]); E.push([DE.DOWN, at => thump(at, .15, 200)]); E.push([DE.OFF, at => clickJ(at, .6)]);
  /* ---- el amanecer y el autobús ---- */
  for (let t = AM.A + .3; t < AM.END; t += 1.7) E.push([t + hsh(t, 2) * .6, at => chirp(at, .5)]);
  for (let t = AM.WALK[0]; t < AM.WALK[1]; t += .32) E.push([t, at => stepTap(at, .1, 2000)]);
  E.push([AM.BUS[0], at => motorJ(at, 4.2, .9, 0)]); E.push([AM.BUS[1] - .5, at => frenoJ(at, 1)]); E.push([AM.DOOR[0], at => puertaBusJ(at, 1)]); E.push([AM.DOOR[1], at => puertaBusJ(at, .8)]); E.push([AM.GO[0], at => motorJ(at, 3.4, 1, 1)]);
  for (const [t, n] of [[AM.BYE, 77], [AM.BYE + .6, 76], [AM.BYE + 1.2, 74], [AM.BYE + 1.8, 72], [AM.BYE + 3.0, 65]]) E.push([t, at => piano(n, at, .5)]);
  /* ---- el viaje ---- */
  motivo(E, VI.A, 116.0, FERMIN_T, { v: .42, box: true, flute: .6, bass: true, pad: .4 }); motivo(E, 116.0, VI.STOP[0], FERMIN_T, { v: .34, box: false, brass: .45, bass: false });
  E.push([VI.A, at => motorJ(at, VI.STOP[1] - VI.A, .45, .5)]); E.push([VI.STOP[0], at => frenoJ(at, .8)]);
  for (let k = 0; k < 4; k++) E.push([VI.UP[0] - .8 + k * .3, at => tone(1000, at, .12, .025, 'square')]); E.push([VI.UP[0], at => tone(120, at, .8, .04, 'sawtooth', 200)]); E.push([VI.GO, at => motorJ(at, 2.2, .6, 1)]);
  /* ---- Ciudad Rejilla ---- */
  hiloMusical(E, LL.A, LL.END, .7); E.push([LL.BUS[1] - .5, at => frenoJ(at, .8)]); E.push([LL.DOOR, at => puertaBusJ(at, .8)]);
  for (let t = LL.A; t < LL.END; t += .4) E.push([t, at => stepTap(at, .22, 1500)]);   // todos los becarios pisan a la vez
  E.push([138.4, at => { for (const [d, n] of [[0, 72], [.12, 76], [.24, 79], [.36, 84]]) mbox(n, at + d, .8); }]);
  for (let t = LL.CROSS[0]; t < LL.CROSS[1]; t += .5) E.push([t, at => tone(2000, at, .06, .015, 'square')]);
  /* ---- la entrevista ---- */
  E.push([EN.A, at => zumbidoJ(at, EN.END - EN.A, 1)]); hiloMusical(E, EN.A, EN.STAMP[0], .6); for (let t = EN.A + .5; t < EN.STAMP[0]; t += 1) E.push([t, at => tacJ(at, 1)]);
  E.push([EN.STAMP[0] + .6, at => { selloJ(at, 1.8); thump(at, .5, 70); }]); E.push([176.0, at => boingJ(at, .5)]); motivo(E, 176.0, EN.END, FERMIN_T, { v: .38, box: false, brass: .6, bass: true, bpm: 120 });
  /* ---- la rutina ---- */
  rutinaMusica(E);
  /* ---- la soledad ---- */
  E.push([SO.A, at => keys(at, SO.COM - SO.A - 2)]); motivo(E, SO.A + .2, SO.COM, FERMIN_T, { v: .36, box: true, bass: false, pad: .35, minor: true, bpm: 84 });
  for (let t = SO.COM; t < SO.CAP; t += 1) E.push([t, at => tacJ(at, 1)]); E.push([246.4, at => grilloJ(at, 1.2)]); E.push([247.6, at => grilloJ(at, 1.2)]);
  E.push([SO.RISE, at => { for (let k = 0; k < 8; k++) stepTap(at + k * .4, .3, 1400); }]); E.push([SO.RISE, at => creakChair(at)]);
  motivo(E, SO.CAP, SO.END, FERMIN_T, { v: .4, box: false, bass: false, pad: .5, minor: true, bpm: 72, melody: true, flute: .35 });
  /* ---- Almagre: la fiesta vacía ---- */
  for (let t = AL.A; t < AL.END; t += 2.1) E.push([t + hsh(t, 4) * .5, at => grilloJ(at, .8)]);
  E.push([AL.HIDE, at => whoosh(at, .4, .3, 900, 400)]); for (let t = AL.SEV[0]; t < AL.SEV[1]; t += .34) E.push([t, at => stepTap(at, .25, 1700)]); E.push([AL.POP, at => vitoresJ(at, .7, .7)]);
  E.push([286.4, at => { tacJ(at, 2); tacJ(at + .5, 2); }]); for (let t = AL.TITO[0]; t < AL.TITO[1]; t += .14) E.push([t, at => stepTap(at, .3, 2200)]);
  E.push([AL.FOLL[0], at => paperFlip(at, .8)]); motivo(E, AL.A + .3, AL.HIDE, PIPA, { v: .3, box: true, bass: false, bpm: 96 }); motivo(E, 284.6, AL.FOLL[0], FERMIN_T, { v: .32, box: true, pad: .4, bass: false, minor: true, bpm: 80 }); motivo(E, AL.FOLL[1], 308.8, FERMIN_T, { v: .38, box: true, bass: false, pad: .4, minor: true, bpm: 76 });
  motivo(E, 308.8, AL.END, PIPA, { v: .45, brass: 1, box: false, drums: true, bass: true, bpm: 132 });
  /* ---- el cumpleaños ---- */
  E.push([CM.LIGHT, at => cerillaJ(at, 1)]); cumpleFeliz(E, 316.4, 19, .8, .6);
  E.push([CM.RADIO, at => { clickJ(at, .8); noiseHit(at, .6, { type: 'bandpass', f: 2000, q: .6, vol: .03 }); }]); motivo(E, CM.RADIO + .6, CM.BLOW, FERMIN_T, { v: .2, box: true, bass: false, flute: .3, bpm: 96 });
  E.push([CM.BLOW, at => soploJ(at, 1.2, .5)]);
  /* ---- el apagón ---- */
  E.push([AP.OFF[0], at => powerDownJ(at, 1)]); for (let i = 0; i < 12; i++) E.push([AP.OFF[0] + hsh(i, 9) * (AP.OFF[1] - AP.OFF[0] - .4), at => thump(at, .2, 80 + i * 6)]);
  for (let t = AP.DARK + .4; t < AP.FB[0]; t += .95) E.push([t, at => latidoJ(at, .8)]);
  motivo(E, AP.FB[0], AP.FB[4], FERMIN_T, { v: .32, box: true, bass: true, pad: .5, flute: .3, bpm: 92 });
  for (let t = AP.FB[4] + .3; t < AP.END - 1.2; t += 1.05) E.push([t, at => latidoJ(at, .6)]); E.push([AP.END - 1.6, at => motorJ(at, 1.8, .3, 0)]);
  /* ---- el reencuentro ---- */
  E.push([RE.A, at => motorJ(at, RE.BUS[1] - RE.A, .9, .3)]); E.push([RE.BUS[1] - .5, at => frenoJ(at, 1)]);
  for (let t = RE.OUT[0]; t < RE.OUT[1]; t += .34) E.push([t, at => stepTap(at, .2, 1700)]); E.push([389.2, at => quack(at, 1, 320)]); E.push([RE.JUMP, at => boingJ(at, .7)]);
  E.push([RE.LIGHTS - .3, at => puertaBusJ(at, .7)]); E.push([RE.LIGHTS + .4, at => { vitoresJ(at, 1.6, 1); chispaJ(at, .5); }]); for (let i = 0; i < 9; i++) E.push([RE.LIGHTS + i * .08, at => tone(1600 + i * 120, at, .2, .012, 'sine')]);
  E.push([RE.BOO, at => booJ(at, 1.2)]); E.push([RE.BOO + 1.2, at => boingJ(at, .8)]);
  E.push([397.6, at => risasJ(at, 1.8, .7)]); motivo(E, RE.HUG[0], RE.END, FERMIN_T, { v: .4, brass: .8, box: true, flute: .5, drums: true, bass: true, pad: .4, bpm: 100 });
  E.push([414.2, at => risaBeigeJ(at, .9, 9)]);
  /* ---- la fiesta en Rejilla ---- */
  motivo(E, FI.A, FI.END, FERMIN_T, { v: .38, brass: 1, box: true, drums: true, bass: true, bpm: 132 }); E.push([FI.CONF, at => confetiJ(at, 1)]); E.push([FI.BLOW, at => { soploJ(at, .8, .5); aplausoJ(at + .4, 2.4, .8); }]);
  E.push([FI.POWER[0], at => encenderJ(at, 1)]); for (let k = 0; k < 6; k++) E.push([FI.POWER[1] + k * .1, at => noiseHit(at, .05, { type: 'bandpass', f: 3000, vol: .04 })]); E.push([FI.POWER[1] + .8, at => vitoresJ(at, 1.4, .8)]);
  /* ---- la vuelta ---- */
  for (let t = VU.A + .3; t < VU.END; t += 1.9) E.push([t + hsh(t, 5) * .5, at => chirp(at, .45)]);
  motivo(E, VU.A + .2, VU.JUMP, FERMIN_T, { v: .38, box: true, flute: .4, bass: true }); E.push([440.9, at => quack(at, .9, 320)]); E.push([VU.JUMP, at => boingJ(at, .7)]);
  E.push([442.6, at => risasJ(at, 1.4, .5)]); motivo(E, 442.4, VU.BOO, FERMIN_T, { v: .38, box: true, flute: .5, bass: true, pad: .4, bpm: 100 });
  E.push([VU.BOO, at => booJ(at, 1)]); E.push([450.0, at => { selloJ(at, 1.3); confetiJ(at + .4, .8); }]); E.push([VU.FIN[0], at => { pad([53, 57, 60, 65], at, 3, .9); piano(77, at, .6); piano(81, at + .1, .5); }]);
  /* ---- créditos ---- */
  motivo(E, CRD.A, CRD.END - 1, FERMIN_T, { v: .36, brass: .8, box: true, drums: true, bass: true, bpm: 132 });
  /* ---- las voces: un bleep por letra de cada diálogo ---- */
  for (const b of FILM.bleeps || []) E.push([b.t, at => bleep(at, b)]);
  return E.filter(Boolean);
}
function riserJS(at, dur, v = 1) { tone(220, at, dur, .02 * v, 'triangle', 660); noiseHit(at, dur, { type: 'bandpass', f: 800, f2: 3000, q: 2, vol: .02 * v, atk: dur * .8 }); }
/* ---------- las camas ---------- */
function placeSS(t) {
  if (t < PR.MAR[0]) return t < L1.FRZ ? 'plaza' : 'congelado'; if (t < PR.MIE[0]) return t < L2.FRZ ? 'rio' : 'congelado'; if (t < PR.JUE[0]) return t < L3.FRZ ? 'playa' : 'congelado';
  if (t < DE.A) return win(t, ...L4.FRZ) ? 'congelado' : 'nochePlaza'; if (t < AM.A) return win(t, ...DE.AD) ? 'tele' : 'casa'; if (t < VI.A) return 'alba'; if (t < LL.A) return 'carretera';
  if (t < EN.A) return 'rejilla'; if (t < SO.A) return 'oficina'; if (t < SO.CAP) return 'oficina'; if (t < AL.A) return 'capsula'; if (t < CM.A) return win(t, ...AL.FOLL) ? 'casa' : 'nochePlaza';
  if (t < AP.A) return 'capsula'; if (t < AP.DARK) return 'rejillaNoche'; if (t < AP.FB[0]) return 'silencio'; if (t < AP.FB[4]) return 'recuerdo'; if (t < RE.A) return 'silencio'; if (t < FI.A) return 'apagon'; if (t < VU.A) return 'fiesta'; if (t < CRD.A) return 'plaza'; return 'creditos';
}
function filmBedsSS(t, n) {
  const P = placeSS(t);
  bedSet('hiss', P === 'silencio' ? 0 : .004, n);
  bedSet('crowd', P === 'fiesta' ? .03 : P === 'plaza' ? .01 : P === 'creditos' ? .012 : 0, n);
  bedSet('room', P === 'casa' ? .025 : P === 'oficina' ? .03 : P === 'capsula' ? .02 : P === 'tele' ? .015 : 0, n);
  bedSet('night', P === 'nochePlaza' || P === 'apagon' ? .012 : P === 'casa' ? .006 : 0, n);
  bedSet('water', P === 'playa' ? .05 : P === 'rio' ? .03 : P === 'plaza' ? .012 : 0, n);
  bedSet('wind', P === 'carretera' ? .012 : P === 'rejilla' || P === 'rejillaNoche' ? .006 : 0, n);
  bedSet('rain', 0, n); bedSet('fire', 0, n);
  bedSet('traffic', P === 'rejilla' ? .03 : P === 'carretera' ? .02 : P === 'fiesta' ? .006 : 0, n);
}
function filmAudioInitSS() { filmAudioInitJ(); AU.vol = 4.2; auBed('traffic', AU.brown, 'lowpass', 260, .7); }
