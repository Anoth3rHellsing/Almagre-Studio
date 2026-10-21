/* =====================================================================
   UN ALCALDE DE COPA · LA PARTITURA Y EL FOLEY (los instrumentos son los de «Frecuencia Medialuna»: mbox, pad, lead, tri, nkick, nhat, clap, piano)
   · «La marcha del alcalde»: do mayor, 120 BPM, bajo en «um-pa», metales cuadrados en terceras y caja
     (o.minor: en do menor y despacio, para Rejilla · o.box: con caja de música · o.lite: sin batería)
   · el piano del sombrero perdido · el vals de la noche (el de la radio de Doña Paz, más alto)
   ===================================================================== */
const MARCHA = [[0, 72, 2], [2, 76, 2], [4, 79, 2], [6, 76, 1], [7, 79, 1], [8, 84, 3], [11, 79, 1], [12, 81, 2], [14, 79, 2],
  [16, 77, 2], [18, 76, 2], [20, 74, 2], [22, 72, 1], [23, 74, 1], [24, 76, 3], [27, 74, 1], [28, 72, 4]];
const MCH = [[36, [60, 64, 67]], [43, [59, 62, 67]], [36, [60, 64, 67]], [41, [60, 65, 69]], [36, [60, 64, 67]], [43, [59, 62, 67]], [41, [60, 65, 69]], [43, [59, 62, 67]]];
const menor = n => [4, 9, 11].includes(n % 12) ? n - 1 : n;   // mi, la y si bajan medio tono (do menor armónico a medias)
function marcha(E, a, b, o = {}) {
  const bpm = o.bpm ?? 120, q = 60 / bpm, e8 = q / 2, v = o.v ?? 1, m = o.minor ? menor : (n => n);
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4, ch = MCH[bar % 8]; if (t0 >= b - .05) break;
    for (let k = 0; k < 4; k++) { const at0 = t0 + k * q; if (at0 >= b) break;
      if (k % 2 === 0) E.push([at0, at => tri(m(ch[0]) + (k === 2 ? 7 : 0), at, q * .7, .9 * v)]);
      else if (!o.lite) E.push([at0, at => { for (const n of ch[1]) lead(m(n) + 12, at, q * .3, .16 * v, 'pulse'); }]);
      if (!o.lite && !o.minor) { if (k % 2 === 0) E.push([at0, at => nkick(at, .8 * v)]); else E.push([at0, at => clap(at, .55 * v)]); E.push([at0, at => nhat(at, .4 * v)], [at0 + e8, at => nhat(at, .25 * v)]); } }
    if (o.pad || o.minor) E.push([t0, at => pad(ch[1].map(m), at, q * 4, (o.minor ? .7 : .5) * v)]);
    if (o.tune === false) continue;
    for (const [s, n, d] of MARCHA) { if (Math.floor(s / 16) !== bar % 2) continue; const at0 = t0 + (s % 16) * e8; if (at0 >= b) continue; const nn = m(n) + (o.up ?? 0), dd = Math.min(d * e8 * .92, b - at0);
      if (o.box) E.push([at0, at => mbox(nn, at, .8 * v)]);
      else { E.push([at0, at => lead(nn, at, dd, (o.minor ? .35 : .55) * v, 'pulse')]); if (!o.minor) E.push([at0, at => lead(nn - 4, at, dd, .22 * v, 'pulse12')]); } } }
}
/* ---------- foley de esta película ---------- */
function clonc(at, v = 1) { for (const [f, d, a] of [[880, .5, .1], [1320, .35, .05], [2210, .25, .03]]) tone(f, at, d, a * v, 'triangle', f * .97); thump(at, .4 * v, 120); }
function boing(at, v = 1) { tone(180, at, .5, .12 * v, 'square', 520); tone(260, at + .05, .45, .06 * v, 'triangle', 700); thump(at, .6 * v, 70); }
function stamp(at) { thump(at, 1, 80); noiseHit(at, .1, { type: 'lowpass', f: 900, vol: .3 }); }
function gust(at, dur = 2.4) { noiseHit(at, dur, { type: 'bandpass', f: 500, f2: 1800, q: .7, vol: .22, atk: dur * .3 }); whoosh(at + .2, dur * .8, 1.1, 300, 2600); }
function splash(at, v = 1) { noiseHit(at, .4, { type: 'bandpass', f: 1600, f2: 600, q: .8, vol: .16 * v, atk: .01 }); for (let k = 0; k < 6; k++) noiseHit(at + .05 + k * .05, .03, { type: 'highpass', f: 4000, vol: .04 * v }); }
function gull(at) { tone(1400, at, .25, .03, 'triangle', 1900); tone(1500, at + .3, .3, .025, 'triangle', 1000); }
function carHorn(at) { tone(392, at, .25, .05, 'square'); tone(494, at, .25, .04, 'square'); }
function tick(at) { noiseHit(at, .015, { type: 'bandpass', f: 3000, q: 4, vol: .06 }); }
function shovel(at) { noiseHit(at, .18, { type: 'bandpass', f: 900, q: 1, vol: .1, brown: true }); }
function filmEventsA() {
  const E = [];
  /* I · Rejilla: la marcha en menor, despacio y bajo la lluvia */
  marcha(E, 1.0, PR.CARTA[0], { minor: true, bpm: 84, v: .5, lite: true });
  E.push([PR.UMB + .2, at => cloth(at, .5)], [PR.FLOR[0] + 1.2, at => { for (let k = 0; k < 4; k++) mbox(72 + [0, 4, 7, 12][k], at + k * .18, .5); }]);
  for (let i = 0; i < 8; i++) E.push([PR.CARTA[0] + 1 + i * .36, at => tick(at)]);
  E.push([PR.CARTA[0] + .62 * (PR.CARTA[1] - .6 - PR.CARTA[0]), at => stamp(at)]);   // cuando cae el sello (u = .62 en cartaSinergia)
  marcha(E, PR.PUERTA + .4, CR.A, { minor: true, bpm: 84, v: .35, lite: true, tune: false });
  /* II · la carretera: el clonc y la marcha que arranca cuando sale el sol */
  E.push([CR.A + .3, at => carHorn(at)], [CR.CLONC, at => clonc(at)], [CR.CLONC + .55, at => boing(at, .5)]);
  marcha(E, CR.PASA, AL.A, { v: .9, pad: true });
  /* III · Almagre sin alcalde: la marcha triste, sola; los «no» con un acorde cada uno */
  marcha(E, AL.A + .4, AL.NO[0], { minor: true, bpm: 96, v: .4, lite: true });
  E.push([AL.POSTER, at => { thump(at, .4, 200); thump(at + .25, .4, 200); }]);
  for (let i = 0; i < 5; i++) E.push([AL.NO[i] + .1, at => { for (const n of [[60, 63, 67], [55, 58, 62], [53, 56, 60], [58, 62, 65], [51, 55, 58]][i]) piano(n, at, .6); }]);
  marcha(E, AL.NO[5] + .4, FA.A, { minor: true, bpm: 80, v: .35, lite: true, tune: false });
  /* IV · llega la familia */
  E.push([FA.A + .4, at => carHorn(at)], [FA.CLONC, at => clonc(at, 1.2)], [FA.OUT - .4, at => doorSlam(at, .5)]);
  marcha(E, 116.0, FA.VOTE[0], { v: .6, lite: true });
  for (let i = 0; i < 30; i++) E.push([FA.VOTE[0] + .8 + i * .15, at => tick(at)]);
  E.push([FA.VOTE[1], at => cheer(at, 4, 1.2)], [126.4, at => cheer(at, 3, .8)], [FA.BANDA + 2.6, at => { for (const n of [72, 76, 79, 84]) lead(n, at, 1.2, .3, 'pulse'); }]);
  marcha(E, FA.BANDA + 3.4, OB.A, { v: .9, pad: true });
  /* V · las obras: la marcha más rápida; un golpe en cada cosa */
  marcha(E, OB.A, OB.LIB[1], { lite: true, box: true, v: .7 });
  for (let i = 0; i < 5; i++) E.push([OB.LIB[0] + .8 + i * .8, at => paperFlip(at, .6)]);
  E.push([OB.BACHE[0] + .2, at => carHorn(at)], [OB.BACHE[0] + 3.0, at => boing(at)]);
  for (let k = 0; k < 8; k++) E.push([OB.BACHE[0] + 5.6 + k * .7, at => shovel(at)]);
  marcha(E, OB.BACHE[0] + 4, OB.PARQUE[1], { bpm: 132, v: .85 });
  E.push([OB.PLAZA[0] + 12.2, at => splash(at, 1.4)]);
  for (let k = 0; k < 4; k++) E.push([OB.PARQUE[0] + 3 + k * 4.2 + 2.2, at => whoosh(at, .8, .5, 800, 2400)]);
  marcha(E, OB.PLAYA[0], OB.END, { bpm: 120, v: .75, pad: true });
  for (let k = 0; k < 6; k++) E.push([OB.PLAYA[0] + 2 + k * 4.4, at => gull(at)]);
  E.push([OB.PLAYA[0] + 24.2, at => splash(at)], [OB.PLAYA[0] + 25.6, at => splash(at, .7)]);
  /* VI · el invernadero: la marcha en caja de música, pájaros y agua */
  marcha(E, IN.A, IN.DENTRO, { lite: true, v: .5, bpm: 100 });
  E.push([IN.DENTRO + .2, at => creak(at, .8)], [IN.DENTRO + 3, at => frameRattle(at, .5)]);
  marcha(E, IN.DENTRO + 4, IN.TRANS[0], { box: true, lite: true, tune: false, v: .5, bpm: 90 });
  marcha(E, IN.TRANS[0], IN.END, { box: true, pad: true, v: .7, bpm: 100 });
  for (let k = 0; k < 14; k++) E.push([IN.TRANS[0] + k * 1.9 + hsh(k, 3), at => chirp(at, .8)]);
  E.push([IN.TRANS[0] + 6, at => splash(at, .8)]);
  /* VII · la inauguración: fanfarria, viento, silencio, piano, y la marcha entera */
  marcha(E, IG.A, IG.GUST - .2, { v: .9, pad: true });
  E.push([IG.GUST, at => gust(at, 3)], [IG.FLY[0], at => gust(at, 2)], [IG.FLY[0] + 3, at => gust(at, 2)], [IG.FLY[0] + 6, at => { gust(at, 2); chirp(at + 1, .7); }]);
  for (const [dt, n] of [[1, 64], [3, 67], [5, 71], [8, 69], [10.4, 67], [12, 64], [14.6, 62], [17, 60]]) E.push([IG.SOLO[0] + dt, at => piano(n, at, .9)]);
  E.push([IG.VUELVE + .4, at => { for (const n of [72, 76, 79]) mbox(n, at, .6); }]);
  marcha(E, IG.VUELVE + 6, IG.PONE, { box: true, lite: true, v: .5, bpm: 100 });
  E.push([IG.PONE + .2, at => cheer(at, 5, 1.4)], [IG.PONE + .2, at => { for (const n of [60, 64, 67, 72, 76]) lead(n, at, 1.6, .25, 'pulse'); }]);
  marcha(E, IG.PONE + 1.6, NO.A, { v: 1, pad: true, bpm: 126 });
  /* VIII · la noche: el vals */
  waltz(E, NO.A + .4, FIN.A + 1, .9);
  /* fin */
  E.push([FIN.A + .3, at => { for (const n of [48, 60, 64, 67, 72]) pad([n], at, 6, 1.2); mbox(84, at + .4, .7); }]);
  /* voz */
  for (const b of FILM.bleeps) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function filmAudioInitA() {
  AU.vol = 2.4;
  auBed('rain', AU.white, 'bandpass', 2400, .35); auBed('rainLo', AU.brown, 'lowpass', 600, .5); auBed('motor', AU.brown, 'lowpass', 120, .9); auBed('traffic', AU.brown, 'lowpass', 260, .6);
  auBed('sea', AU.brown, 'lowpass', 500, .6); auBed('birds', AU.white, 'bandpass', 4200, 4); auBed('crowd', AU.white, 'bandpass', 1300, .6); auBed('night', AU.white, 'bandpass', 5200, 6); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('wind', AU.white, 'bandpass', 700, .8);
}
function filmBedsA(t, n) {
  bedSet('hiss', .004, n);
  const rj = t < CR.PASA + 3; bedSet('rain', rj ? (t < CR.A ? .05 : .03 * (1 - seg(t, CR.PASA, CR.PASA + 3))) : 0, n); bedSet('rainLo', rj ? .06 : 0, n);
  bedSet('motor', win(t, CR.A, CR.END) || win(t, FA.A, FA.OUT) || win(t, OB.BACHE[0], OB.BACHE[0] + 4) || win(t, OB.BACHE[0] + 12, OB.BACHE[1]) ? .07 : 0, n);
  bedSet('traffic', win(t, OB.BACHE[0], OB.BACHE[1]) || win(t, AL.NO[4], AL.NO[5]) ? .04 : 0, n);
  bedSet('sea', win(t, OB.PLAYA[0], OB.END) || win(t, IG.FLY[0] + 3, IG.FLY[0] + 6) ? .07 : 0, n);
  bedSet('birds', win(t, OB.PARQUE[0], OB.PARQUE[1]) || win(t, IN.A, IN.END) ? .006 : 0, n);
  bedSet('crowd', win(t, FA.OUT, FA.END) || win(t, IG.A, IG.GUST) || t > IG.PONE && t < NO.END ? .03 : win(t, OB.PLAZA[0], OB.PLAZA[1]) ? .015 : 0, n);
  bedSet('wind', win(t, IG.GUST, IG.FLY[1]) ? .06 : 0, n);
  bedSet('night', win(t, NO.A, FIN.A) ? .008 : 0, n);
}
