/* =====================================================================
   FRECUENCIA MEDIALUNA · LA PARTITURA Y EL FOLEY (todo sintetizado)
   · «Chicle»: el pop de Lola en Rejilla, 132 BPM en sol mayor (G · D · Em · C), bombo a negras, palmas, gancho en pulso
   · el piano de la lluvia: mi menor, pocas notas y mucho aire
   · el vals de la radio de Doña Paz (en do, caja de música, muy bajito)
   · «Medialuna»: el mismo gancho de «Chicle», más cálido; primero solo, luego con banda, al final con todo
   ===================================================================== */
function mbox(n, at, v = 1) {
  const ac = AU.ac, f = NT(n), g = ac.createGain(), end = at + 2.6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.075 * v, at + .004); g.gain.setTargetAtTime(0, at + .02, .55);
  const c = ac.createOscillator(); c.type = 'sine'; c.frequency.value = f; const m = ac.createOscillator(), mg = ac.createGain(); m.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 1.2, at); mg.gain.setTargetAtTime(f * .1, at, .12); m.connect(mg); mg.connect(c.frequency);
  c.connect(g); g.connect(AU.bM); c.start(at); m.start(at); c.stop(end); m.stop(end);
  tone(f * 5.95, at, .25, .012 * v, 'sine', null, AU.bM);
}
function pad(ns, at, dur, v = 1, type = 'triangle') { for (const n of ns) for (const dt of [-6, 6]) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = NT(n); o.detune.value = dt; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.008 * v, at + Math.min(.5, dur * .35)); g.gain.setTargetAtTime(0, at + dur * .7, dur * .15); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + 1); } }
function lead(n, at, dur, v = 1, type = 'pulse') { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); oscW(o, type); o.frequency.value = NT(n); const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 6; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(10, at + dur); vib.connect(vg); vg.connect(o.detune); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.036 * v, at + .005); g.gain.setValueAtTime(.036 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM); o.start(at); vib.start(at); o.stop(at + dur + .02); vib.stop(at + dur + .02); }
function tri(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = NT(n); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .004); g.gain.setValueAtTime(.08 * v, at + dur * .85); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .02); }
function nkick(at, v = 1) { tone(150, at, .14, .22 * v, 'sine', 45, AU.bM); }
function nhat(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 7000, vol: .04 * v, dest: AU.bM }); }
function clap(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .012, .05, { type: 'bandpass', f: 1500, q: 1.2, vol: .07 * v, dest: AU.bM }); noiseHit(at + .03, .14, { type: 'bandpass', f: 1200, q: .8, vol: .04 * v, dest: AU.bM }); }
function piano(n, at, v = 1) { const f = NT(n); for (const [m, a, d] of [[1, .07, 3.2], [2, .025, 1.6], [3, .012, .9], [4.02, .006, .5]]) tone(f * m, at, d, a * v, 'sine', null, AU.bM, .003); }
/* ---------- foley ---------- */
function static_(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 2600, q: .6, vol: .06 * v, atk: .05 }); for (let k = 0; k < dur * 14; k++) noiseHit(at + hsh(k, at) * dur, .01, { type: 'highpass', f: 5000, vol: .05 * v }); }
function needle(at) { noiseHit(at, .04, { type: 'bandpass', f: 1800, q: 3, vol: .08 }); for (let k = 0; k < 10; k++) noiseHit(at + .05 + k * .09 + hsh(k, 3) * .05, .006, { type: 'highpass', f: 4000, vol: .03 }); }
function clickOff(at) { noiseHit(at, .02, { type: 'bandpass', f: 3000, q: 5, vol: .12 }); tone(120, at, .3, .05, 'sine', 50); }
function doorOpen(at) { creak(at, .7); whoosh(at, .4, .5, 300, 1200); }
function boxThud(at, v = 1) { thump(at, .5 * v, 150); noiseHit(at, .06, { type: 'bandpass', f: 700, q: 2, vol: .1 * v }); }
function coin(at, v = 1) { for (const [f, d] of [[3600, .25], [5400, .15]]) tone(f + hsh(at, 1) * 300, at, d, .03 * v, 'sine'); noiseHit(at, .01, { type: 'highpass', f: 6000, vol: .05 * v }); }
function busHiss(at) { noiseHit(at, .9, { type: 'highpass', f: 2500, f2: 1200, vol: .1, atk: .02 }); }
function hotelBell(at, v = 1) { for (const [f, d, a] of [[2637, 1.4, .05], [3951, .9, .025], [5274, .5, .012]]) tone(f, at, d, a * v, 'sine', f * .998); }
function lid(at) { noiseHit(at, .08, { type: 'bandpass', f: 600, q: 2, vol: .15 }); tone(160, at, .2, .08, 'square', 90); }
function phoneRing(at, dur = .8) { for (let k = 0; k < dur * 20; k++) { const a = at + k / 20; tone(440, a, .045, .03, 'sine'); tone(480, a, .045, .03, 'sine'); } }
function solder(at, dur) { noiseHit(at, dur, { type: 'highpass', f: 5000, vol: .04, atk: .05 }); for (let k = 0; k < dur * 8; k++) noiseHit(at + k / 8 + hsh(k, at) * .1, .02, { type: 'bandpass', f: 3500, q: 4, vol: .05 }); }
function puf(at) { noiseHit(at, .5, { type: 'lowpass', f: 1200, f2: 200, vol: .25, brown: true }); tone(220, at, .3, .06, 'square', 60); }
function cheer(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1400, q: .5, vol: .06 * v, atk: dur * .2 }); for (let k = 0; k < dur * 18; k++) noiseHit(at + k / 18 + hsh(k, 7) * .05, .04, { type: 'bandpass', f: 1200 + hsh(k, 6) * 1800, q: 1.5, vol: .02 * v }); }
function firework(at) { noiseHit(at, .5, { type: 'bandpass', f: 900, f2: 3000, q: 1, vol: .04, atk: .3 }); noiseHit(at + .5, .08, { type: 'lowpass', f: 2000, vol: .25 }); thump(at + .5, .3, 70); for (let k = 0; k < 14; k++) noiseHit(at + .6 + k * .07 + hsh(k, 2) * .05, .02, { type: 'highpass', f: 5000, vol: .03 }); }
/* ---------- el gancho de Lola (corcheas, 2 compases) y las armonías ---------- */
const HOOK = [[0, 67, 1], [1, 71, 1], [2, 74, 1], [3, 71, 1], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 64, 1], [9, 67, 1], [10, 71, 1], [11, 69, 1], [12, 67, 3], [15, 62, 1]];
const PCH = [[43, [59, 62, 67]], [38, [57, 62, 66]], [40, [59, 64, 67]], [36, [60, 64, 67]]];   // G · D · Em · C
/* o.bpm · o.drums (bombo a negras, palmas, hats) · o.bass · o.hook ('pulse' | 'box' | false) · o.chords · o.v · o.muffle (solo bombo y bajo, lejos) */
function song(E, a, b, o = {}) {
  const bpm = o.bpm ?? 132, q = 60 / bpm, e8 = q / 2, v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4, ch = PCH[bar % 4]; if (t0 >= b - .05) break;
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * e8; if (at0 >= b) break;
      if (o.drums || o.muffle) { if (k % 2 === 0) E.push([at0, at => nkick(at, (o.muffle ? .5 : .9) * v)]); }
      if (o.drums) { if (k === 2 || k === 6) E.push([at0, at => clap(at, .8 * v)]); E.push([at0, at => nhat(at, (k % 2 ? .7 : .35) * v)]); }
      if (o.bass !== false) E.push([at0, at => tri(ch[0] + (k % 2 ? 12 : 0), at, e8 * .8, (o.muffle ? .5 : .85) * v)]); }
    if (o.muffle) continue;
    if (o.chords) E.push([t0, at => { for (const n of ch[1]) lead(n + 12, at, q * .45, .2 * v, 'pulse'); }], [t0 + q * 2, at => { for (const n of ch[1]) lead(n + 12, at, q * .45, .18 * v, 'pulse'); }]);
    if (o.pad) E.push([t0, at => pad(ch[1], at, q * 4, .9 * v)]);
    if (o.hook !== false && bar >= (o.hookFrom ?? 0)) for (const [s, n, d] of HOOK) { if (Math.floor(s / 8) !== bar % 2) continue; const at0 = t0 + (s % 8) * e8; if (at0 >= b) continue;
      E.push([at0, (o.hook ?? 'pulse') === 'box' ? (at => mbox(n + 12 + (o.up ?? 0), at, .75 * v)) : (at => lead(n + 12 + (o.up ?? 0), at, Math.min(d * e8 * .95, b - at0), .6 * v, 'pulse12'))]); } }
}
/* el vals de la radio de Doña Paz (3/4, caja de música, muy bajito) */
function waltz(E, a, b, v = .5) { const q = 60 / 104, CH = [[48, 64, 67], [43, 62, 65], [45, 64, 69], [41, 60, 65]], MEL = [76, 74, 72, 74, 76, 79, 77, 76]; for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b) break; const ch = CH[bar % 4]; E.push([t0, at => tri(ch[0], at, q * .8, .5 * v)]); E.push([t0 + q, at => { mbox(ch[1], at, .3 * v); mbox(ch[2], at, .3 * v); }]); E.push([t0 + q * 2, at => { mbox(ch[1], at, .3 * v); mbox(ch[2], at, .3 * v); }]); E.push([t0, at => mbox(MEL[bar % 8], at, .6 * v)]); } }
function filmEventsM() {
  const E = [];
  /* I · Rejilla: el pop ahogado desde la calle; en la cabina, a tope; luego nada */
  song(E, 2.0, SA.END + .2, { muffle: true, v: .6 });
  E.push([SB.A + .2, at => clickOff(at)]);
  song(E, SB.A + .4, 35.4, { bass: true, hook: 'pulse', v: .45 });
  E.push([SB.SONG[0] - .25, at => needle(at)]); song(E, SB.SONG[0], SB.SONG[1], { drums: true, chords: true });
  E.push([SB.SONG[1], at => { tone(300, at, .4, .04, 'square', 60); }]);   // se para el disco
  E.push([SB.DOOR, at => doorOpen(at)]); E.push([SB.BOX, at => boxThud(at)]); E.push([SB.LEAVE[1] + .3, at => { doorStop(at, .5); }]);
  E.push([SB.CNT[0], at => { tone(1200, at, .08, .02, 'square'); }]);
  for (let i = 0; i < 6; i++) E.push([SB.PACK[0] + i * .45, at => noiseHit(at, .05, { type: 'bandpass', f: 900, q: 3, vol: .05 })]);
  E.push([SB.OFF, at => clickOff(at)]);
  /* el piano de la lluvia */
  const PN = [[SB.OFF + 1.4, 64], [SB.OFF + 3.4, 67], [SB.OFF + 5.4, 71], [SB.OFF + 9.0, 69], [SC.A + 4, 64], [SC.A + 6.4, 62], [SC.A + 8.8, 59], [SC.DROP + .5, 71], [SC.PICK, 67], [SC.PICK + 2.4, 64], [SD.A + 2, 64], [SD.A + 4.4, 67], [SD.A + 7.6, 66], [SD.END + 1, 64], [SD.END + 4, 59], [SE.TUNE - 1, 64], [SE.SLEEP, 62], [SE.SLEEP + 2, 59]];
  for (const [at0, n] of PN) E.push([at0, at => { piano(n, at, .9); piano(n - 12, at, .5); }]);
  E.push([SE.TITLE[0], at => { pad([52, 59, 64, 67], at, 7.4, 1.4); for (let k = 0; k < 8; k++) mbox([67, 71, 74, 71, 72, 71, 69, 67][k] + 12, at + .6 + k * .5, .5); }]);
  /* foley de la calle y la parada */
  for (let t = SC.A; t < SC.END; t += .42) E.push([t, at => stepTap(at, .3, 2000)]);
  E.push([SC.DROP + .45, at => { noiseHit(at, .1, { type: 'bandpass', f: 1500, q: 2, vol: .08 }); tone(500, at, .12, .02, 'sine', 900); }]);
  COINS.forEach((_, i) => E.push([SD.COINS[0] + .2 + i * (SD.COINS[1] - SD.COINS[0] - .8) * .16 + .1, at => coin(at, .9)]));
  E.push([SD.BUS[0], at => noiseHit(at, 2.4, { type: 'lowpass', f: 200, f2: 400, vol: .14, brown: true, atk: .6 })]); E.push([SD.BUS[1], at => busHiss(at)]);
  E.push([SD.TICKET[0] + 1.6, at => { noiseHit(at, .05, { type: 'bandpass', f: 1200, q: 2, vol: .1 }); thump(at, .2, 200); }]);
  E.push([SE.TUNE, at => static_(at, 3.4, 1)]);
  /* II · Almagre: el amanecer, el contenedor, el hotel */
  for (let t = SF.A + .4; t < SF.END; t += 1.4 + hsh(t, 3) * 1.8) E.push([t, at => chirp(at, .9)]);
  E.push([SF.A, at => busHiss(at)]); E.push([SF.PEEK, at => lid(at)]);
  E.push([SF.KIT[0] + .2, at => { noiseHit(at, .4, { type: 'bandpass', f: 1200, f2: 600, q: 2, vol: .08 }); pad([55, 59, 62, 67], at, 4.6, 1); for (let k = 0; k < 4; k++) mbox([67, 71, 74, 79][k] + 12, at + .6 + k * .3, .45); }]);
  E.push([SG.A, at => { hotelBell(at, 1); doorOpen(at); }]);
  waltz(E, SG.A + .6, SG.END, .45);
  for (let t = SG.A + .4; t < SG.END; t += 1.6) E.push([t, at => noiseHit(at, 1.4, { type: 'bandpass', f: 2600, q: .6, vol: .006 })]);
  E.push([SG.KEY, at => { coin(at, .6); tone(1800, at + .1, .2, .02, 'sine'); }]);
  E.push([197.0, at => pad([48, 55, 64, 67], at, 6, 1.2)]);
  /* III · el tejado: la semana, la primera emisión */
  for (let k = 0; k < 4; k++) E.push([SH.A + .5 + k * 1.2, at => solder(at, .9)]); E.push([SH.PUF, at => puf(at)]);
  song(E, SH.PAZ_IN[0], SH.END, { bpm: 104, bass: true, hook: false, v: .45 });
  for (let t = SH.MAST[0]; t < SH.MAST[1]; t += .5) E.push([t, at => { noiseHit(at, .05, { type: 'bandpass', f: 2400, q: 4, vol: .05 }); tone(600 + (at - SH.MAST[0]) * 80, at, .06, .015, 'square'); }]);
  E.push([SH.LIGHTS, at => { for (let k = 0; k < 7; k++) tone(1046 * Math.pow(2, k / 12 * 2), at + k * .07, .2, .02, 'sine'); }]);
  E.push([SI.A + .4, at => static_(at, 1.6, .7)]);
  for (let t = SI.CNT[0]; t < SI.ONE; t += .7) E.push([t, at => tone(1200, at, .05, .012, 'square')]);
  E.push([SI.ONE, at => { tone(1568, at, .1, .03, 'square'); tone(2093, at + .1, .2, .03, 'square'); }]);
  E.push([SI.RING[0], at => phoneRing(at, .5)]); E.push([SI.RING[0] + .8, at => phoneRing(at, .4)]);
  E.push([255.0, at => pad([55, 59, 62, 67], at, 6, 1.4)]);
  song(E, SI.SONG, SI.END, { bpm: 104, hook: 'box', bass: true, pad: true, v: .8 });
  /* Almagre escucha: «Medialuna» con banda */
  song(E, SJ.CAFE, SJ.END, { bpm: 132, drums: true, chords: true, hook: 'pulse', v: .85 });
  E.push([274.0, at => { hotelBell(at, .8); whoosh(at, .4, .5, 400, 1800); }]); for (let t = 274.2; t < 275.6; t += .1) E.push([t, at => clogClack(at, .35)]);
  E.push([SJ.FULL, at => { noiseHit(at, .06, { type: 'bandpass', f: 1500, q: 3, vol: .08 }); hotelBell(at + .2, 1); }]);
  /* la noche del 88.8 */
  E.push([SK.NEON[0], at => { for (let k = 0; k < 12; k++) noiseHit(at + k * .18, .05, { type: 'bandpass', f: 120, q: 8, vol: .08 }); }]); E.push([SK.NEON[1], at => cheer(at, 3, 1.2)]);
  song(E, SK.NEON[1], SK.ROOF, { bpm: 132, drums: true, chords: true, hook: 'pulse', v: .9 });
  song(E, SK.ROOF, 334.0, { bpm: 104, hook: 'box', bass: true, v: .5 });
  E.push([334.2, at => pad([55, 62, 67, 71], at, 9, 1.3)]); for (let k = 0; k < 8; k++) E.push([335 + k * .9, at => mbox([67, 71, 74, 71, 72, 71, 69, 67][k] + 12, at, .5)]);
  song(E, 347.6, SK.END, { bpm: 132, drums: true, chords: true, hook: 'pulse', pad: true, v: 1 });
  for (let b = 0; b < FIRE_N; b++) E.push([SK.FIRE + b * FIRE_DT - .5, at => firework(at)]); E.push([347.6, at => cheer(at, 4, 1)]);
  /* epílogo: el tema en una radio pequeñita (fino, sin graves) y la lluvia */
  song(E, SL.A + .3, SL.END - .5, { bpm: 132, hook: 'pulse', bass: false, v: .35 });
  /* fin */
  song(E, FIN.A + .4, FIN.END - 2.6, { bpm: 104, hook: 'box', bass: true, pad: true, v: .8 }); E.push([FIN.END - 2.6, at => { pad([43, 55, 62, 67, 71], at, 3, 1.6); for (const n of [67, 71, 74, 79]) mbox(n + 12, at, .5); }]);
  /* voz */
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function filmAudioInitM() {
  AU.vol = 2.4;
  auBed('rain', AU.white, 'bandpass', 2400, .35); auBed('rainLo', AU.brown, 'lowpass', 600, .5); auBed('hum', AU.brown, 'lowpass', 140, .7); auBed('bus', AU.brown, 'lowpass', 160, .8);
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('traffic', AU.brown, 'lowpass', 260, .6); auBed('night', AU.white, 'bandpass', 5200, 6); auBed('crowd', AU.white, 'bandpass', 1300, .6);
}
function filmBedsM(t, n) {
  const rejilla = t < SE.A || (t > SL.A && t < FIN.A), out = t < SB.A || (t > SC.A && t < SE.A), inside = t > SB.A && t < SC.A;
  bedSet('hiss', .004, n);
  bedSet('rain', out ? .05 : inside ? .012 : t > SE.A && t < SE.END ? .02 : t > SL.A && t < FIN.A ? .012 : 0, n); bedSet('rainLo', out ? .08 : inside || (t > SL.A && t < FIN.A) ? .03 : t > SE.A && t < SE.END ? .04 : 0, n);
  bedSet('hum', rejilla ? .03 : 0, n); bedSet('bus', t > SE.A && t < SE.END ? .1 : 0, n);
  bedSet('room', (t > SG.A && t < SH.A) || (t > SJ.HOTEL && t < SJ.END) ? .04 : 0, n);
  bedSet('traffic', (t > SF.A && t < SF.END) || (t > SJ.CALLE && t < SJ.HOTEL) ? .05 : 0, n);
  bedSet('night', t > SH.A && t < SJ.CAFE || t > SK.ROOF && t < SK.END ? .008 : 0, n);
  bedSet('crowd', t > SK.NEON[1] && t < SK.ROOF + .5 ? .04 : t > 347.6 && t < SK.END ? .025 : 0, n);
}
