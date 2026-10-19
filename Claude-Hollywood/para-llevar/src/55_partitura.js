/* =====================================================================
   ¿PARA LLEVAR? · LA PARTITURA Y EL FOLEY (todo sintetizado)
   · el tema de Valeria (de «Entre el Vapor y el Bit», 96 BPM con swing): caja de música en el prólogo y en los
     insertos, en menor el viernes por la noche y entero, con bajo y escobillas, en el desenlace
   · la prisa de Teo: el chiptune de la película original, cada vez que entra corriendo
   · los golpes de comedia (¡CLAC!, VRRRR, plop), cada uno con su silencio justo antes
   ===================================================================== */
/* ---------- instrumentos (los de la película original) ---------- */
function mbox(n, at, v = 1) {
  const ac = AU.ac, f = NT(n), g = ac.createGain(), end = at + 2.6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.075 * v, at + .004); g.gain.setTargetAtTime(0, at + .02, .55);
  const c = ac.createOscillator(); c.type = 'sine'; c.frequency.value = f; const m = ac.createOscillator(), mg = ac.createGain(); m.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 1.2, at); mg.gain.setTargetAtTime(f * .1, at, .12); m.connect(mg); mg.connect(c.frequency);
  c.connect(g); g.connect(AU.bM); c.start(at); m.start(at); c.stop(end); m.stop(end);
  tone(f * 5.95, at, .25, .012 * v, 'sine', null, AU.bM);
}
function pad(ns, at, dur, v = 1) { for (const n of ns) for (const dt of [-6, 6]) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = NT(n); o.detune.value = dt; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.008 * v, at + dur * .35); g.gain.setTargetAtTime(0, at + dur * .7, dur * .15); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + 1); } }
function lead(n, at, dur, v = 1, type = 'pulse') { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); oscW(o, type); o.frequency.value = NT(n); const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 6; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(10, at + dur); vib.connect(vg); vg.connect(o.detune); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.036 * v, at + .005); g.gain.setValueAtTime(.036 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM); o.start(at); vib.start(at); o.stop(at + dur + .02); vib.stop(at + dur + .02); }
function tri(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = NT(n); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .004); g.gain.setValueAtTime(.08 * v, at + dur * .85); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .02); }
function nkick(at, v = 1) { tone(150, at, .14, .22 * v, 'sine', 45, AU.bM); }
function nsnare(at, v = 1) { noiseHit(at, .12, { type: 'highpass', f: 1800, vol: .1 * v, dest: AU.bM }); tone(220, at, .06, .05 * v, 'triangle', 140, AU.bM); }
function nhat(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 7000, vol: .04 * v, dest: AU.bM }); }
function brush(at, v = 1) { noiseHit(at, .16, { type: 'bandpass', f: 5200, q: .7, vol: .028 * v, atk: .03, dest: AU.bM }); }
/* piano de una nota (las pistas del viernes): sinusoide con armónicos que caen */
function piano(n, at, v = 1) { const f = NT(n); for (const [m, a, d] of [[1, .07, 2.6], [2, .025, 1.4], [3, .012, .8], [4.02, .006, .5]]) tone(f * m, at, d, a * v, 'sine', null, AU.bM, .003); noiseHit(at, .02, { type: 'bandpass', f: f * 6, q: 2, vol: .01 * v, dest: AU.bM }); }
/* ---------- foley ---------- */
function bellDing(at, v = 1) { for (const [f, d, a] of [[2637, 1.4, .05], [3951, .9, .025], [5274, .5, .012]]) tone(f, at, d, a * v, 'sine', f * .998); }
function ceramic(at, v = 1) { tone(3100, at, .15, .025 * v, 'sine'); tone(4700, at, .08, .012 * v, 'sine'); }
function squeak(at, v = 1, dur = .8) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(1500, at); o.frequency.exponentialRampToValueAtTime(820, at + dur); l.frequency.value = 23; lg.gain.value = 60; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.04 * v, at + .03); g.gain.setTargetAtTime(0, at + dur - .1, .08); o.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + dur + .3); l.stop(at + dur + .3); noiseHit(at, dur, { type: 'bandpass', f: 2400, f2: 900, q: 1.5, vol: .05 * v }); }
function grindSnd(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(90, at); o.frequency.linearRampToValueAtTime(130, at + .3); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 1.2; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .2); g.gain.setValueAtTime(.05 * v, at + dur - .3); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05); noiseHit(at, dur, { type: 'bandpass', f: 3000, q: .8, vol: .03 * v, atk: .2 }); }
function steamHiss(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 2800, vol: .07 * v, atk: .15 }); noiseHit(at, dur * .8, { type: 'bandpass', f: 600, q: 2, vol: .03 * v, atk: .2 }); }
function splash(at, v = 1) { for (let k = 0; k < 6; k++) noiseHit(at + k * .03, .12, { type: 'bandpass', f: 1200 + hsh(at * 7, k) * 2000, q: 2, vol: .05 * v }); tone(500, at, .12, .03 * v, 'sine', 900); }
function horn(at) { tone(330, at, .5, .03, 'sawtooth', 320, AU.bA); tone(415, at, .5, .02, 'sawtooth', 405, AU.bA); }
function plop(at, v = 1) { tone(420, at, .12, .05 * v, 'sine', 900); tone(260, at + .02, .2, .04 * v, 'sine', 140); noiseHit(at, .08, { type: 'bandpass', f: 1600, q: 3, vol: .03 * v }); }
function quack(at, v = 1, f = 300) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * .78, at + .16); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 3; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .015); g.gain.setTargetAtTime(0, at + .14, .03); o.connect(bp); bp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + .3); }
function metalClank(at, v = 1) { tone(1860, at, .35, .03 * v, 'sine', 1830); tone(2940, at, .2, .015 * v, 'sine'); noiseHit(at, .03, { type: 'bandpass', f: 3000, q: 3, vol: .06 * v }); }
function crunch(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 2200 + hsh(at * 3, 1) * 1600, q: 1.4, vol: .06 * v }); noiseHit(at + .012, .03, { type: 'highpass', f: 5000, vol: .025 * v }); }
/* la tapa de plástico que cae: ¡CLAC! (golpe seco + chasquido + un poco de vibración) */
function lidClac(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 2600, q: 2.5, vol: .3 * v }); tone(190, at, .16, .22 * v, 'square', 90); tone(1200, at, .06, .05 * v, 'triangle', 700); noiseHit(at + .02, .25, { type: 'bandpass', f: 900, q: 6, vol: .04 * v }); }
/* el rotulador sobre el papel: chirridos cortos que suben y bajan */
function marker(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 3400 + hsh(at, 2) * 1400, f2: 2600 + hsh(at, 3) * 1800, q: 7, vol: .035 * v, atk: .02 }); }
/* la manga pastelera: un suspiro húmedo */
function icing(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 900, f2: 500, vol: .05 * v, atk: dur * .3, brown: true }); noiseHit(at, dur * .6, { type: 'bandpass', f: 1800, q: 3, vol: .012 * v, atk: .05 }); }
/* la leche que cae en la taza */
function pourMilk(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 700, f2: 1300, q: 1.6, vol: .045 * v, atk: .25 }); for (let k = 0; k < dur * 6; k++) tone(500 + hsh(k, 9) * 500, at + k / 6 + hsh(k, 8) * .1, .08, .01 * v, 'sine', 900); }
/* aplausos de Iván (y del resto) */
function applause(at, dur, v = 1) { for (let k = 0; k < dur * 28; k++) noiseHit(at + k / 28 + hsh(k, 4) * .03, .03, { type: 'bandpass', f: 1400 + hsh(k, 5) * 1600, q: 1.2, vol: (.03 + hsh(k, 6) * .03) * v * Math.min(1, (dur - k / 28) * 2) }); }
/* el chiste que no funciona: dos notas graves que caen (trombón de 8 bits) */
function wahwah(at, v = 1) { for (const [k, n] of [[0, 46], [1, 45], [2, 44]]) lead(n, at + k * .34, k === 2 ? .8 : .3, .9 * v, 'square'); }
/* la idea: campanita que sube */
function idea(at, v = 1) { [79, 83, 86, 91].forEach((n, i) => mbox(n, at + i * .07, .7 * v)); tone(2093, at, .9, .03 * v, 'sine', null, AU.bM); }
/* el reloj del prólogo */
function tickTock(at, k) { noiseHit(at, .012, { type: 'bandpass', f: k ? 3400 : 4200, q: 8, vol: .035 }); tone(k ? 1700 : 2100, at, .02, .006, 'square'); }
/* el Kronotek: dos pitidos al programarlo */
function kronoSet(at) { tone(1568, at, .07, .03, 'square'); tone(2093, at + .09, .1, .03, 'square'); }
/* ---------- la prisa de Teo: chiptune en corcheas a 150 BPM (D · A · Bm · G) ---------- */
const BEAT2 = 60 / 150, S16 = BEAT2 / 4;
const CH = [[50, [62, 66, 69]], [45, [61, 64, 69]], [47, [62, 66, 71]], [43, [62, 67, 71]]];
const MEL = [[0, 74, 2], [2, 78, 2], [4, 81, 3], [8, 83, 2], [10, 81, 2], [12, 78, 4], [16, 76, 2], [18, 78, 2], [20, 74, 3], [24, 73, 2], [26, 76, 2], [28, 69, 4]];
function prisa(E, a, b, o = {}) {
  const up = o.up ?? 0, v = (o.v ?? 1) * .6;
  for (let bar = 0; ; bar++) { const t0 = a + bar * BEAT2 * 4, ch = CH[bar % 4]; if (t0 >= b) break;
    for (let s = 0; s < 16; s += 2) { const at0 = t0 + s * S16; if (at0 >= b) break;
      if (s % 4 === 0) E.push([at0, at => nkick(at, (s === 0 ? 1 : .7) * v)]); if (s === 4 || s === 12) E.push([at0, at => nsnare(at, v)]); E.push([at0, at => nhat(at, (s % 4 ? .6 : 1) * v)]);
      E.push([at0, at => tri(ch[0] + up + (s % 4 === 2 ? 12 : 0), at, S16 * 1.8, v)]); E.push([at0, at => lead(ch[1][(s / 2) % 3] + 12 + up, at, S16 * 1.4, .3 * v, 'pulse12')]); }
    if (bar >= (o.melFrom ?? 1)) for (const [sx, n, d] of MEL) { if ((sx >> 4) !== bar % 2) continue; const at0 = t0 + (sx % 16) * S16; if (at0 < b) E.push([at0, at => lead(n + up, at, Math.min(d * S16 * .95, b - at0), .9 * v)]); } }
  E.push([b, at => { lead(86 + up, at, .1, .5 * v); lead(81 + up, at + .1, .14, .4 * v); }]);   // el cierre: dos notas que se cortan
}
/* ---------- el tema de Valeria (96 BPM con swing, en fa) ---------- */
const VBPM = 96, VB = 60 / VBPM, VSW = VB * .5 * .34;
const VMEL = [[0, 69, .5], [.5, 72, .5], [1, 77, 1], [2, 76, .5], [2.5, 74, .5], [3, 72, 1], [4, 70, .5], [4.5, 72, .5], [5, 74, 1.5], [6.5, 72, .5], [7, 69, 1], [8, 69, .5], [8.5, 72, .5], [9, 77, 1], [10, 79, .5], [10.5, 77, .5], [11, 76, 1], [12, 74, .5], [12.5, 76, .5], [13, 72, 2.5]];
const VBASS = [[41, 45, 48, 45], [46, 50, 53, 50], [48, 52, 55, 52], [41, 48, 45, 48]], VCH = [[57, 60, 64], [58, 62, 65], [55, 60, 64], [57, 60, 65]];
const minorize = n => [9, 2, 4].includes(((n % 12) + 12) % 12) ? n - 1 : n;   // fa mayor → fa menor (la, re, mi bemoles)
/* o.box: melodía en caja de música · o.band: bajo, acordes y escobillas · o.minor · o.slow (factor de tempo) · o.v */
function valTheme(E, a, b, o = {}) {
  const k = o.slow ?? 1, beat = VB * k, sw = VSW * k, mn = o.minor ? minorize : (n => n), v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * beat * 4, b4 = (bar + (o.from ?? 0)) % 4; if (t0 >= b - .05) break;
    if (o.band) { for (let q = 0; q < 4; q++) if (t0 + q * beat < b) E.push([t0 + q * beat, at => tri(mn(VBASS[b4][q]), at, beat * .9, .9 * v)]);
      for (let q = 0; q < 8; q++) { const at0 = t0 + q * beat * .5 + (q % 2 ? sw : 0); if (at0 < b) E.push([at0, at => q % 2 ? nhat(at, .3 * v) : brush(at, (q % 4 === 2 ? 1 : .6) * v)]); } }
    E.push([t0, at => { for (const n of VCH[b4]) mbox(mn(n) + 12, at, .3 * v); }]);
    if (o.pad) E.push([t0, at => pad(VCH[b4].map(mn), at, beat * 4, .8 * v)]);
    for (const [bb0, n, d] of VMEL) { if (Math.floor(bb0 / 4) !== b4) continue; const bb = bb0 - b4 * 4, at0 = t0 + bb * beat + ((bb * 2) % 2 === 1 ? sw : 0); if (at0 >= b) continue;
      E.push([at0, o.box ? (at => mbox(mn(n) + 12, at, .8 * v)) : (at => lead(mn(n) + 12, at, Math.min(d * beat * .9, b - at0), .55 * v, 'pulse12'))]); } }
  if (o.end) E.push([b, at => { for (const n of [65, 69, 72, 76]) mbox(mn(n) + 12, at, .5 * v); }]);
}
/* ---------- pasos: cada vez que Teo cambia de pierna mientras corre o camina ---------- */
function stepsOf(E, fn, a, b, o = {}) {
  let last = null;
  for (let t = a; t < b; t += 1 / 60) { const B = fn(t); if (!B || B.hide || !(B.run || B.walk)) { last = null; continue; } const st = (B.f.legL || 0) + '-' + (B.f.legR || 0);
    if (last !== null && st !== last) E.push([t, at => { clogClack(at, (B.walk ? .3 : .22) * (o.v ?? 1)); if (o.wet) noiseHit(at, .06, { type: 'bandpass', f: 1800, q: 2, vol: .03 }); }]); last = st; }
}
function filmEventsP() {
  const E = [];
  /* PRÓLOGO: el tic-tac, la caja de música lenta, el «psst» y el título */
  for (let t = .6; t < PRO.TITLE; t += 1) { E.push([t, at => tickTock(at, 0)]); E.push([t + .5, at => tickTock(at, 1)]); }
  valTheme(E, 1.2, PRO.TITLE - .2, { box: true, slow: 1.25, v: .8, pad: true });
  E.push([12.55, at => steamHiss(at, .7, .9)]);
  E.push([PRO.TITLE, at => { pad([53, 60, 64, 69], at, 6, 1.4); for (const [i, n] of [[0, 65], [1, 69], [2, 72], [3, 77], [4, 81]]) mbox(n + 12, at + i * .12, .6); }]);
  E.push([23.3, at => whoosh(at, .8, .8, 400, 2400)]);
  /* LUNES */
  E.push([26.4, at => ceramic(at, .8)]); E.push([29.6, at => { ceramic(at, 1); ceramic(at + .2, .6); }]);
  prisa(E, LUN.DOOR - .2, LUN.INS[0] - .3, { melFrom: 1 });
  E.push([32.8, at => squeak(at)]);
  E.push([39.2, at => grindSnd(at, 1.3)]); E.push([39.9, at => steamHiss(at, .9, .8)]);
  valTheme(E, LUN.INS[0], LUN.LID[0] - .5, { box: true, v: .9 });
  E.push([LUN.POUR[0], at => pourMilk(at, LUN.POUR[1] - LUN.POUR[0])]);
  E.push([LUN.LID[0], at => whoosh(at, .55, .9, 600, 2800)]); E.push([LUN.LID[0] + .62, at => lidClac(at, .75)]);
  E.push([52.4, at => clogClack(at, 1)]);
  prisa(E, 49.8, 54.7, { melFrom: 0, v: .85 });
  E.push([59.6, at => wahwah(at, .8)]);
  E.push([62.6, at => { mbox(77, at, .6); mbox(81, at + .12, .6); mbox(84, at + .24, .7); }]);
  E.push([63.3, at => whoosh(at, .8, .8, 400, 2400)]);
  /* MARTES: el rotulador, la entrada empapada, la calle con lluvia, el logo nuevo */
  valTheme(E, MAR.INS[0], MAR.INS[1], { box: true, v: .85 });
  for (let t = MAR.WRITE[0]; t < MAR.WRITE[1]; t += .22 + hsh(t, 3) * .2) E.push([t, at => marker(at, .12 + hsh(at, 4) * .14)]);
  prisa(E, MAR.DOOR - .2, 86.7, { melFrom: 1, up: 2 });
  E.push([77.0, at => { squeak(at, 1.2, 1.4); splash(at, .8); }]); E.push([82.4, at => clogClack(at, 1)]); E.push([84.4, at => { clogClack(at, 1); splash(at, .5); }]);
  E.push([89.1, at => whoosh(at, .8, .8, 400, 2400)]);
  prisa(E, CALM.A, CALM.STOP, { melFrom: 0, up: 2 });
  E.push([CALM.STOP - .4, at => { squeak(at, .8, .5); splash(at, 1); }]); E.push([92.4, at => horn(at)]);
  for (const [i, n] of [[0, 77], [1, 76], [2, 72], [3, 69], [4, 65]]) E.push([CALM.SMEAR[0] + i * .5, at => mbox(n + 12, at, .55)]);
  E.push([101.8, at => { lead(81, at, .1, .7); lead(86, at + .12, .1, .7); lead(93, at + .24, .3, .7); }]);
  prisa(E, CALM.GO, CALM.END + .2, { melFrom: 0, up: 2, v: .8 });
  E.push([103.3, at => whoosh(at, .8, .8, 400, 2400)]);
  E.push([109.6, at => pad([53, 57, 60, 65], at, 3, .9)]);
  E.push([111.5, at => whoosh(at, .8, .8, 400, 2400)]);
  /* MIÉRCOLES: el ensayo, la confesión y el molinillo */
  E.push([119.7, at => { tone(880, at, .12, .03, 'square', 1320); }]);
  prisa(E, MIE.DOOR - .2, 126.3, { melFrom: 1 });
  E.push([122.8, at => squeak(at)]);
  E.push([126.4, at => pad([53, 57, 60, 64], at, 2.8, 1)]);
  E.push([MIE.VRR[0], at => grindSnd(at, MIE.VRR[1] - MIE.VRR[0] + .2, 2.2)]); E.push([MIE.PSS[0], at => steamHiss(at, MIE.PSS[1] - MIE.PSS[0], 1.5)]);
  E.push([140.2, at => clogClack(at, 1)]); E.push([141.6, at => clogClack(at, 1)]);
  prisa(E, MIE.jump ?? 139.4, 143.9, { melFrom: 0 });
  E.push([146.7, at => wahwah(at, .7)]);
  E.push([152.8, at => idea(at, .8)]);
  E.push([153.6, at => whoosh(at, .8, .8, 400, 2400)]);
  /* JUEVES: la glasa, Teo que no se para, la galleta mojada */
  for (let t = 155.4; t < JUE.END; t += 2.2 + hsh(t, 3) * 2.6) E.push([t, at => chirp(at, .7)]);
  valTheme(E, JUE.INS[0], JUE.INS[1], { box: true, v: .85, from: 2 });
  for (let t = JUE.WRITE[0]; t < JUE.WRITE[1]; t += .5 + hsh(t, 5) * .3) E.push([t, at => icing(at, .35)]);
  prisa(E, JUE.DOOR - .2, 170.7, { melFrom: 0, up: 5 });
  E.push([165.6, at => tone(300, at, .25, .04, 'square', 900)]); E.push([166.1, at => clogClack(at, 1)]); E.push([168.4, at => clogClack(at, 1)]);
  E.push([174.1, at => whoosh(at, .8, .8, 400, 2400)]);
  for (let t = 175.2; t < CALJ.END; t += 1.6 + hsh(t, 7) * 2.2) E.push([t, at => chirp(at, .9)]);
  prisa(E, CALJ.A, CALJ.STOP, { melFrom: 0, up: 5 });
  E.push([179.9, at => { noiseHit(at, .08, { type: 'bandpass', f: 1800, q: 3, vol: .06 }); tone(700, at, .05, .02, 'square', 500); }]);   // la tapa fuera
  E.push([CALJ.DUNK[0] + .2, at => plop(at, 1.4)]);
  for (let k = 0; k < 5; k++) E.push([185.4 + k * .22, at => crunch(at, .9)]);
  E.push([190.2, at => { lead(81, at, .1, .7); lead(84, at + .12, .1, .7); lead(89, at + .24, .3, .7); }]);
  prisa(E, CALJ.GO, CALJ.END + .2, { melFrom: 0, up: 5, v: .8 });
  E.push([193.3, at => whoosh(at, .8, .8, 400, 2400)]);
  E.push([197.3, at => steamHiss(at, .8, .8)]); E.push([200.8, at => wahwah(at, .55)]);
  E.push([201.6, at => whoosh(at, 1, .7, 300, 1800)]);
  /* VIERNES: la puerta, los vasos, las pistas, la idea y el Kronotek */
  E.push([VIE.DOOR, at => creak(at, 1)]); E.push([206.6, at => { doorStop(at, .6); }]);
  valTheme(E, 205.0, 216.2, { box: true, minor: true, slow: 1.35, v: .75, pad: true });
  for (const t0 of VIE.CUPS) E.push([t0, at => { noiseHit(at, .04, { type: 'bandpass', f: 1300, q: 3, vol: .06 }); tone(420, at, .05, .03, 'triangle', 300); }]);
  E.push([VIE.LID, at => { noiseHit(at, .03, { type: 'bandpass', f: 2600, q: 3, vol: .1 }); }]); E.push([VIE.LID + .5, at => tone(900, at, .05, .03, 'triangle', 500)]);
  E.push([VIE.INS1[0], at => { piano(69, at); pad([53, 56, 60], at, 3.6, .8); }]);
  E.push([VIE.INS2[0], at => { piano(72, at); pad([56, 60, 63], at, 3.2, .8); }]);
  E.push([VIE.NAP[0], at => paperFlip(at, .9)]); E.push([VIE.NAP[1], at => { piano(76, at); pad([60, 63, 67], at, 3.2, .8); }]);
  E.push([VIE.ECHO[0], at => { pad([53, 57, 60, 64], at, 3.2, 1.2); mbox(81, at, .4); }]);
  for (let i = 0; i < 6; i++) E.push([238.2 + i * .7, at => piano([69, 72, 76, 77, 79, 81][i], at, .6 + i * .08)]);
  for (let k = 0; k < 13; k++) if (hsh(Math.floor((VIE.IDEA + k / 13) * 13), 5) > .45) E.push([VIE.IDEA + k / 13, at => noiseHit(at, .05, { type: 'bandpass', f: 120, q: 8, vol: .08 })]);
  E.push([VIE.IDEA + .9, at => idea(at, 1)]);
  E.push([244.4, at => { pad([53, 60, 65, 69, 72], at, 1.4, 2); tri(41, at, .5, 1); nkick(at, 1); }]);
  E.push([VIE.FALL + .55, at => { thump(at, 1, 80); clogClack(at + .05, 1); }]);
  valTheme(E, VIE.FALL + 1.0, VIE.UP, { box: true, v: .8, slow: .8 });
  stepsOf(E, teoVie, VIE.A, VIE.END);
  for (const [i, t0] of [[0, VIE.SET - .4], [1, VIE.SET]]) E.push([t0, at => kronoSet(at)]);
  E.push([263.6, at => { for (const n of [65, 69, 72, 77]) mbox(n + 12, at, .45); }]);
  E.push([264.5, at => whoosh(at, .8, .7, 400, 2400)]);
  /* SÁBADO: sin prisa. Silencio, la campana, el corazón sin tapa y el tema entero */
  E.push([269.0, at => pad([53, 56, 60, 63], at, 3.6, .8)]);
  E.push([SAB.DOOR, at => { bellDing(at, 1.1); whoosh(at, .4, .5, 400, 1800); }]); E.push([SAB.DOOR + 1.75, at => thump(at, .25, 110)]);
  E.push([283.2, at => mbox(81, at + 2.4, .5)]);
  E.push([SAB.TRAY, at => { metalClank(at, .6); ceramic(at + .05, .8); }]);
  E.push([SAB.LIFT[0], at => { tone(2400, at, 1.4, .02, 'sine', 4200, AU.bS, .3); noiseHit(at, 1.2, { type: 'highpass', f: 5000, vol: .03, atk: .4 }); }]);
  valTheme(E, SAB.LIFT[1], SAB.INS2[1], { box: true, v: .9, pad: true });
  E.push([SAB.POUR[0], at => pourMilk(at, SAB.POUR[1] - SAB.POUR[0], .8)]);
  valTheme(E, SAB.TABLE, CALF.END - .4, { band: true, v: 1, end: true });
  E.push([306.0, at => applause(at, 2.4, 1)]); E.push([308.1, at => quack(at, 1.3, 270)]); E.push([308.6, at => quack(at, .9, 300)]);
  E.push([313.5, at => whoosh(at, .9, .7, 400, 2400)]);
  /* fin */
  valTheme(E, CALF.END + .4, FILM.DUR - 2.4, { box: true, v: .8, pad: true, end: true });
  /* pasos de toda la película */
  stepsOf(E, t => teoRush(t, LUN.DOOR, LUNT), LUN.DOOR, 55); stepsOf(E, t => teoRush(t, MAR.DOOR, MART), MAR.DOOR, 87, { wet: true }); stepsOf(E, t => teoRush(t, MIE.DOOR, MIET), MIE.DOOR, 144);
  stepsOf(E, t => teoRush(t, JUE.DOOR, JUET), JUE.DOOR, 171); stepsOf(E, t => teoRush(t, SAB.DOOR, SABT), SAB.DOOR, 279);
  stepsOf(E, teoCalM, CALM.A, CALM.END, { wet: true }); stepsOf(E, teoCalJ, CALJ.A, CALJ.END);
  /* campanillas de las visitas y el golpe de la puerta contra el tope */
  for (const t0 of [LUN.DOOR, rushOut(LUNT), MAR.DOOR, rushOut(MART), MIE.DOOR, rushOut(MIET), JUE.DOOR, rushOut(JUET)]) { E.push([t0, at => { bellDing(at); whoosh(at, .4, .6, 400, 1800); }]); E.push([t0 + 1.75, at => thump(at, .25, 110)]); }
  /* tazas y cucharitas al fondo del café */
  for (const [a, b] of [[24.4, 63.4], [64.4, 89.6], [104.4, 112.6], [112.6, 154], [155, 175], [194.4, 202.4], [265.6, 313.6]]) for (let t = a + .8; t < b; t += 2.2 + hsh(t, 7) * 2.8) E.push([t, at => ceramic(at, .3)]);
  /* voz: los bleeps (la confesión del miércoles queda ahogada por el molinillo) */
  for (const b of FILM.bleeps) { const q = win(b.t, MIE.VRR[0], MIE.PSS[1]) ? .18 : 1; E.push([b.t, at => bleep(at, q < 1 ? { ...b, vol: b.vol * q } : b)]); }
  return E;
}
/* ---------- lechos ---------- */
function filmAudioInitP() {
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('murmur', AU.white, 'bandpass', 620, 2.4); auBed('cafe', AU.brown, 'lowpass', 400, .6);
  auBed('rain', AU.white, 'bandpass', 2400, .35); auBed('rainLo', AU.brown, 'lowpass', 600, .5); auBed('traffic', AU.brown, 'lowpass', 260, .6); auBed('city', AU.brown, 'bandpass', 420, .7); auBed('zap', AU.white, 'bandpass', 120, 12);
}
/* qué lugar suena en t */
function placeAt(t) { if (t < LUN.A) return 'pro'; if (t < MAR.END + .5) return 'cafe'; if (t < CALM.END + .5) return 'calleR'; if (t < JUE.END + .5) return 'cafe'; if (t < CALJ.END + .5) return 'calle'; if (t < VIE.A) return 'cafe'; if (t < SAB.A - .5) return 'noche'; if (t < CALF.A) return 'cafe'; if (t < CALF.END) return 'calle'; return 'fin'; }
function filmBedsP(t, n) {
  const P = placeAt(t), wet = (t > MAR.A && t < MAR.END2) ? 1 : 0, cafe = P === 'cafe' || P === 'pro';
  bedSet('hiss', .004, n); bedSet('room', P === 'pro' ? .05 : P === 'noche' ? .06 : 0, n);
  bedSet('murmur', P === 'cafe' && t > LUN.A ? (t > SAB.A && t < SAB.TABLE ? .008 : .016) : 0, n); bedSet('cafe', cafe ? .03 : 0, n);
  bedSet('rain', P === 'calleR' ? .05 : wet && cafe ? .016 : 0, n); bedSet('rainLo', P === 'calleR' ? .08 : wet && cafe ? .03 : 0, n);
  bedSet('traffic', P === 'calle' || P === 'calleR' ? .06 : 0, n); bedSet('city', P === 'noche' ? .012 : 0, n);
  bedSet('zap', P === 'noche' ? .005 * (neonOn(t) ? 1 : 0) : 0, n);
  if (AU.bedL.murmur) AU.bedL.murmur.fl.frequency.setTargetAtTime(560 + 140 * Math.sin(t * .7), n, .3);
  /* el miércoles el molinillo se come todo; el sábado, «para tomar aquí», silencio */
  const hush = win(t, 283.2, 286.6) ? .35 : 1; AU.sfx.gain.setTargetAtTime(hush, n, .2);
}
