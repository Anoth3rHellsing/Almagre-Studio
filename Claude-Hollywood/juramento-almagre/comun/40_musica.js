/* =====================================================================
   EL JURAMENTO ROTO · LA MÚSICA DE LA SERIE Y SU FOLEY (todo sintetizado; instrumentos de «Licencia para graznar»)
   Temas (motivo(E, a, b, TEMA, o)):
     · JURAMENTO: vals de caja de música en re menor (3/4): el porche, la carta, los finales;
     · CIRIAL: la Academia, re mayor con do natural (mixolidio), órgano, arpa y metales suaves;
     · OFELIA: mi menor lento, celesta y cuerdas; misterio que se vuelve ternura;
     · lucioOst: el ostinato de Lucio (un bajo que se arrastra medio tono);
     · duelo: semicorcheas de pulso en re menor, timbales, caja y golpes de metal;
     · FANFARRIA: la del Cine de Almagre (do mayor, banda y aplausos).
   Foley con sufijo J: chispas, rayos, escudo, choque, soplo, varita rota, fuego, gotas, hilo, cinta, confeti, proyector, aplausos, truenos.
   ===================================================================== */
const JURAMENTO = { bpm: 84, beats: 3, mel: [[0, 74, 1], [1, 77, 1], [2, 81, 1], [3, 79, 2], [5, 77, 1], [6, 76, 1], [7, 77, 1], [8, 74, 1], [9, 69, 3], [12, 70, 1], [13, 74, 1], [14, 77, 1], [15, 76, 2], [17, 74, 1], [18, 73, 2], [20, 69, 1], [21, 74, 3]],
  ch: [[38, [62, 65, 69]], [43, [62, 67, 70]], [38, [62, 65, 69]], [45, [61, 64, 69]], [46, [62, 65, 70]], [43, [62, 67, 70]], [45, [61, 64, 69]], [38, [62, 65, 69]]] };
const CIRIAL = { bpm: 92, beats: 4, mel: [[0, 62, 1], [1, 69, 1], [2, 74, 2], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 67, 1], [9, 71, 1], [10, 74, 1], [11, 76, 1], [12, 78, 3], [15, 76, 1]],
  ch: [[38, [62, 66, 69]], [36, [60, 64, 67]], [43, [59, 62, 67]], [38, [62, 66, 69]]] };
const OFELIA = { bpm: 66, beats: 4, mel: [[0, 71, 1], [1, 76, 1], [2, 79, 2], [4, 78, 1], [5, 74, 1], [6, 71, 2], [8, 72, 1], [9, 76, 1], [10, 79, 1], [11, 83, 1], [12, 78, 4]],
  ch: [[40, [64, 67, 71]], [35, [62, 66, 71]], [36, [64, 67, 72]], [35, [63, 66, 71]]] };
const FANFARRIA = { bpm: 120, beats: 4, mel: [[0, 72, 1], [1, 76, 1], [2, 79, 2], [4, 84, 2], [6, 79, 1], [7, 81, 1], [8, 79, 1], [9, 77, 1], [10, 76, 1], [11, 74, 1], [12, 72, 4]],
  ch: [[36, [60, 64, 67]], [41, [60, 65, 69]], [43, [59, 62, 67]], [36, [60, 64, 67]]] };
/* toca un tema entre a y b: o.v, o.up (semitonos), o.box (caja de música), o.flute, o.brass, o.pad, o.bass, o.arp (arpegio de arpa), o.drums, o.timp, o.melFrom (compás), o.minor */
function motivo(E, a, b, T, o = {}) {
  const q = 60 / (o.bpm ?? T.bpm), v = o.v ?? 1, up = o.up ?? 0, nb = T.ch.length, mn = o.minor ? (n => [4, 9, 11].includes(((n % 12) + 12) % 12) ? n - 1 : n) : (n => n);
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * T.beats; if (t0 >= b - .05) break; const [root, ch] = T.ch[bar % nb], barLen = Math.min(q * T.beats, b - t0);
    if (o.bass !== false) E.push([t0, at => tri(mn(root) + up, at, barLen * .9, .8 * v)]);
    if (o.pad) E.push([t0, at => pad(ch.map(n => mn(n) + up), at, barLen, .9 * v * (o.pad === true ? 1 : o.pad))]);
    if (o.organ) E.push([t0, at => organ(ch.map(n => mn(n) + up), at, barLen, .5 * v)]);
    if (o.arp) for (let k = 0; k < T.beats * 2; k++) { const at0 = t0 + k * q / 2; if (at0 >= b) break; const n = ch[k % ch.length] + 12 * (1 + Math.floor(k / ch.length) % 2); E.push([at0, at => mbox(mn(n) + up, at, .45 * v * o.arp)]); }
    if (o.chords) for (let k = 1; k < T.beats; k++) { const at0 = t0 + k * q; if (at0 < b) E.push([at0, at => { for (const n of ch) lead(mn(n) + 12 + up, at, q * .3, .14 * v, 'triangle'); }]); }
    if (o.timp) { E.push([t0, at => thump(at, .5 * v * o.timp, NT(mn(root) + 12 + up) * .5)]); }
    if (o.drums) { E.push([t0, at => nkick(at, .7 * v)]); for (let k = 1; k < T.beats; k++) E.push([t0 + k * q, at => (k % 2 ? nhat : nsnare)(at, .5 * v)]); }
    if (o.melody !== false && bar >= (o.melFrom ?? 0)) for (const [s, n, d] of T.mel) { if (Math.floor(s / T.beats) !== bar % nb) continue; const at0 = t0 + (s % T.beats) * q; if (at0 >= b) continue; const nn = mn(n) + up + (o.oct ?? 0), dd = Math.min(d * q * .95, b - at0);
      if (o.box !== false) E.push([at0, at => mbox(nn + 12, at, .85 * v)]);
      if (o.flute) E.push([at0, at => lead(nn, at, dd, .3 * v * o.flute, 'triangle')]);
      if (o.brass) E.push([at0, at => { lead(nn - 12, at, dd, .22 * v * o.brass, 'square'); lead(nn, at, dd, .14 * v * o.brass, 'pulse'); }]); } }
}
/* el ostinato de Lucio: corcheas del bajo que se arrastran medio tono, y un acorde disminuido cada dos compases */
function lucioOst(E, a, b, v = 1, bpm = 100) { const e8 = 30 / bpm, P = [38, 38, 50, 39, 38, 38, 50, 41]; let k = 0; for (let t = a; t < b - .02; t += e8, k++) { const n = P[k % 8]; E.push([t, at => tri(n, at, e8 * .8, .9 * v)]); if (k % 16 === 0) E.push([t, at => pad([62, 65, 68, 71], at, e8 * 16, .7 * v, 'sawtooth')]); } }
/* la música del duelo: semicorcheas de arpegio, timbales en 1 y 3, caja en 2 y 4, metales al empezar cada compás */
const DUELO_CH = [[38, [62, 65, 69, 74]], [46, [62, 65, 70, 74]], [43, [62, 67, 70, 74]], [45, [61, 64, 69, 73]]];
function duelo(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 144), s16 = q / 4, v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const [root, ch] = DUELO_CH[bar % 4];
    if (o.brass !== false) E.push([t0, at => { pad(ch.map(n => n - 12), at, q * 1.5, 1.1 * v, 'sawtooth'); lead(ch[0], at, q * .8, .25 * v, 'square'); }]);
    E.push([t0, at => tri(root, at, q * 3.6, .9 * v)]);
    for (let k = 0; k < 16; k++) { const at0 = t0 + k * s16; if (at0 >= b) break; const n = ch[(k % 4)] + (k >= 8 ? 12 : 0); E.push([at0, at => lead(n, at, s16 * .7, .12 * v, 'pulse')]); }
    for (const k of [0, 2]) E.push([t0 + k * q, at => thump(at, .7 * v, 70)]); for (const k of [1, 3]) E.push([t0 + k * q, at => nsnare(at, .7 * v)]); }
}
/* ---------- foley ---------- */
function clapJ(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .012, .05, { type: 'bandpass', f: 1500, q: 1.2, vol: .06 * v, dest: AU.bM }); }
function aplausoJ(at, dur, v = 1) { for (let k = 0; k < dur * 26; k++) noiseHit(at + k / 26 + hsh(k, at) * .04, .04, { type: 'bandpass', f: 1200 + hsh(k, 6) * 1600, q: 1.4, vol: .028 * v * Math.min(1, (dur - k / 26) * 1.5) }); }
function vitoresJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 1300, q: .5, vol: .05 * v, atk: dur * .2 }); for (let k = 0; k < 6; k++) tone(500 + hsh(k, at) * 500, at + hsh(k, 2) * dur * .6, .4, .015 * v, 'triangle', 700 + hsh(k, 3) * 600); }
function ohhJ(at, v = 1) { for (let k = 0; k < 6; k++) tone(260 + k * 37, at + k * .03, 1.4, .018 * v, 'triangle', 200 + k * 30); noiseHit(at, 1.2, { type: 'bandpass', f: 700, q: .8, vol: .03 * v, atk: .1 }); }
function chispaJ(at, v = 1) { for (let k = 0; k < 7; k++) tone(2400 + hsh(k, at) * 2400, at + k * .03, .08, .02 * v, 'square', 4000); noiseHit(at, .2, { type: 'highpass', f: 4000, vol: .05 * v }); }
function petardoJ(at, v = 1) { noiseHit(at, .12, { type: 'bandpass', f: 1800, q: 1, vol: .12 * v }); for (let k = 0; k < 10; k++) tone(1800 + hsh(k, at) * 2600, at + .02 + k * .025, .06, .015 * v, 'sine', 900); }
function lanzarJ(at, v = 1, f0 = 400, f1 = 1600) { whoosh(at, .3, .8 * v, f0, f1); tone(f0 * 2, at, .25, .04 * v, 'sawtooth', f1 * 2); }
function rayoJ(at, dur = .6, v = 1, f = 220) { tone(f, at, dur, .05 * v, 'sawtooth', f * 1.02); tone(f * 1.5, at, dur, .03 * v, 'square', f * 1.48); noiseHit(at, dur, { type: 'bandpass', f: f * 8, q: 2, vol: .05 * v }); }
function impactoJ(at, v = 1) { thump(at, .7 * v, 110); noiseHit(at, .2, { type: 'bandpass', f: 1600, q: .9, vol: .12 * v }); }
function murallaJ(at, v = 1) { for (const [f, d] of [[1318, 1.2], [1975, 1], [2637, .8]]) tone(f, at, d, .03 * v, 'sine', f * 1.002); noiseHit(at, .6, { type: 'highpass', f: 5000, vol: .04 * v, atk: .05 }); whoosh(at, .4, .5 * v, 900, 3000); }
function choqueJ(at, dur, v = 1) { tone(110, at, dur, .06 * v, 'sawtooth', 130); tone(165, at, dur, .04 * v, 'square', 150); noiseHit(at, dur, { type: 'bandpass', f: 900, f2: 2400, q: .7, vol: .08 * v, atk: dur * .3 }); for (let k = 0; k < dur * 8; k++) noiseHit(at + k / 8, .05, { type: 'highpass', f: 5000, vol: .04 * v }); }
function estallidoJ(at, v = 1) { boom(at, .9 * v); noiseHit(at, .6, { type: 'highpass', f: 3000, vol: .1 * v }); }
function soploJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 300, f2: 900, vol: .3 * v, brown: true, atk: dur * .4 }); tone(55, at, dur, .07 * v, 'sawtooth', 52); tone(58.3, at, dur, .05 * v, 'sawtooth', 61); whoosh(at + dur * .4, dur * .6, 1.2 * v, 200, 900); }
function sueltaJ(at, v = 1) { zap(at, .35, .9 * v, true); whoosh(at, .25, .6 * v, 800, 3200); }
function varitaRotaJ(at, v = 1) { noiseHit(at, .06, { type: 'highpass', f: 2200, vol: .3 * v }); noiseHit(at + .01, .2, { type: 'bandpass', f: 900, q: 2, vol: .15 * v }); tone(800, at, .12, .04 * v, 'triangle', 300); }
function fuegoJ(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 600, vol: .05 * v, brown: true, atk: .2 }); for (let k = 0; k < dur * 14; k++) noiseHit(at + k / 14 + hsh(k, at) * .05, .015, { type: 'highpass', f: 3000, vol: .04 * v * hsh(k, 9) }); }
function arderJ(at, v = 1) { noiseHit(at, .8, { type: 'bandpass', f: 1200, q: .6, vol: .1 * v, atk: .1 }); for (let k = 0; k < 10; k++) noiseHit(at + k * .06, .02, { type: 'highpass', f: 4000, vol: .05 * v }); }
function gotaJ(at, v = 1, f = 900) { tone(f, at, .12, .06 * v, 'sine', f * .55); tone(f * 2.4, at + .01, .05, .015 * v, 'sine'); }
function hiloJ(at, dur = 2, v = 1) { for (const [n, d] of [[74, 0], [78, .12], [81, .24], [86, .36]]) tone(NT(n), at + d, dur, .02 * v, 'sine', NT(n) * 1.003); noiseHit(at, dur, { type: 'highpass', f: 6000, vol: .02 * v, atk: .3 }); }
function tijeraJ(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 4200, q: 3, vol: .18 * v }); tone(2600, at, .06, .03 * v, 'square', 1800); }
function confetiJ(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .07, .08, { type: 'bandpass', f: 1500, q: 1, vol: .14 * v }); }
function proyectorJ(at, dur, v = 1) { for (let k = 0; k < dur * 24; k++) noiseHit(at + k / 24, .01, { type: 'bandpass', f: 3200, q: 4, vol: .012 * v }); }
function clickJ(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2200, q: 3, vol: .12 * v }); thump(at, .2 * v, 160); }
function bipCuentaJ(at, v = 1) { tone(1000, at, .14, .04 * v, 'sine'); }
function truenoJ(at, v = 1) { noiseHit(at, .08, { type: 'highpass', f: 1500, vol: .15 * v }); noiseHit(at + .05, 3.0, { type: 'lowpass', f: 500, f2: 70, vol: .32 * v, brown: true, atk: .04 }); }
function soplidoJ(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 1400, f2: 500, q: .6, vol: .14 * v, atk: .05 }); }
function oroJ(at, v = 1) { for (let k = 0; k < 6; k++) mbox(81 + [0, 4, 7, 12, 16, 19][k], at + k * .09, .6 * v); }
function powerDownJ(at, v = 1) { tone(660, at, 1.0, .04 * v, 'triangle', 80); }
function stingerJ(at, v = 1) { for (const n of [50, 53, 56, 60]) lead(n, at, .6, .4 * v, 'pulse'); tri(26, at, .8, 1 * v); }
function clingJ(at, v = 1) { for (const [f, d, a] of [[2637, .9, .05], [3520, .6, .03], [5274, .3, .015]]) tone(f, at, d, a * v, 'sine', f * .999); }
function filmAudioInitJ() {
  AU.vol = 2.5;
  auBed('crowd', AU.brown, 'bandpass', 520, .7); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('room', AU.brown, 'lowpass', 180, .5); auBed('night', AU.white, 'bandpass', 5200, 6);
  auBed('water', AU.brown, 'bandpass', 320, .8); auBed('wind', AU.white, 'bandpass', 700, .4); auBed('rain', AU.white, 'highpass', 2600, .3); auBed('fire', AU.brown, 'lowpass', 400, .6);
}
