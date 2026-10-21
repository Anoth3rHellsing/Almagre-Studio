/* =====================================================================
   PLANTA 99 · LA PARTITURA Y EL FOLEY
   · el tema de Monsieur Botones es hilo musical de ascensor: una bossa lenta (104) con vibráfono, bajo y maraca; en mayor cuando hace
     de amable, en menor cuando se enfada (bossaP9(…, menor));
   · el tema de espías de Ramiro (theme, spyChord) y la persecución de surf (surfChase) de las anteriores;
   · el hilo musical de Sinergia (hiloMusical, de «¡Corten!») para el vestíbulo y la cabina del final.
   Foley: el ding de dos notas, motor y cables, el ¡BUM! del foso, la luz que se apaga planta a planta, el agua de las bombas, burbujas,
   la risa eléctrica de Botones, un pitido por botón (cada vez más agudo), la campana de alarma, el ¡CLANG!, apagón y encendido.
   ===================================================================== */
const BOSSA = { bpm: 104, M: [[48, [64, 67, 71, 74]], [45, [60, 64, 67, 71]], [50, [62, 65, 69, 72]], [43, [62, 65, 67, 71]]],
  m: [[48, [63, 67, 70, 74]], [41, [60, 63, 68, 72]], [44, [60, 63, 67, 72]], [43, [62, 65, 68, 71]]],
  MEL: [[0, 2, 1], [1, 3, .5], [1.5, 2, .5], [2, 1, 1.5], [4, 0, 1], [5, 1, .5], [5.5, 2, 1], [6.5, 3, 1.5]] };
function vibP9(n, at, dur = 1.4, v = 1) { const f = NT(n); tone(f, at, dur, .03 * v, 'sine', null, AU.bM, .004); tone(f * 4, at, .25, .005 * v, 'sine', null, AU.bM, .002); tone(f * 2, at, .6, .008 * v, 'sine', null, AU.bM, .003); }
function bossaP9(E, a, b, v = 1, menor = false, o = {}) {
  const q = 60 / BOSSA.bpm, CH = menor ? BOSSA.m : BOSSA.M;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const [root, ch] = CH[bar % 4];
    for (const [s, n] of [[0, root], [1.5, root + 7], [2, root], [3.5, root + 7]]) { const at0 = t0 + s * q; if (at0 < b) E.push([at0, at => tri(n - 12, at, q * .9, .8 * v)]); }
    for (const s of [0, 1.5, 2.5, 3]) { const at0 = t0 + s * q; if (at0 < b) E.push([at0, at => pad(ch, at, q * .45, .22 * v)]); }
    if (o.shaker !== false) for (let s = 0; s < 8; s++) { const at0 = t0 + s * q / 2; if (at0 < b) E.push([at0, at => nhat(at, (s % 2 ? .35 : .6) * v)]); }
    if (o.mel !== false && bar % 2 === 0) for (const [s, i, d] of BOSSA.MEL) { const at0 = t0 + s * q; if (at0 < b) E.push([at0, at => vibP9(ch[i] + 12, at, d * q + .6, .9 * v)]); } }
}
/* ---------- foley ---------- */
function dingP9(at, v = 1) { tone(1568, at, 1.3, .05 * v, 'sine'); tone(1175, at + .22, 1.8, .045 * v, 'sine'); tone(3136, at, .3, .006 * v, 'sine'); }
function motorP9(at, dur, v = 1) { tone(52, at, dur, .03 * v, 'sawtooth', 58); noiseHit(at, dur, { type: 'lowpass', f: 220, vol: .05 * v, brown: true, atk: .3 }); }
function cableP9(at, dur, v = 1, up = true) { noiseHit(at, dur, { type: 'bandpass', f: up ? 500 : 1600, f2: up ? 1700 : 450, q: 1.2, vol: .12 * v, atk: dur * .3 }); tone(up ? 120 : 260, at, dur, .03 * v, 'sawtooth', up ? 260 : 110); }
function crashP9(at, v = 1) { thump(at, 1.6 * v, 48); noiseHit(at, 1.2, { type: 'lowpass', f: 1100, f2: 200, vol: .32 * v, brown: true }); frameRattle(at + .05, .9 * v, 12); tone(180, at, .6, .05 * v, 'square', 70); }
function clunkP9(at, v = 1) { thump(at, .35 * v, 150); noiseHit(at, .05, { type: 'bandpass', f: 1400, q: 2, vol: .06 * v }); }
function aguaP9(at, dur, v = 1) { noiseHit(at, dur, { type: 'lowpass', f: 380, f2: 1300, vol: .2 * v, brown: true, atk: 1.2 }); noiseHit(at + .5, dur - .5, { type: 'bandpass', f: 900, q: .6, vol: .07 * v, atk: 1 }); }
function plopP9(at, v = 1) { tone(380, at, .12, .08 * v, 'sine', 980); noiseHit(at, .1, { type: 'bandpass', f: 1600, q: 2, vol: .05 * v }); }
function risaBot(at, dur, v = 1) { for (let k = 0; k < dur * 9; k++) { const f = 640 + (k % 3) * 120 + hsh(k, at) * 60; tone(f, at + k / 9, .07, .03 * v, 'square', f * 1.25); } }
function botonP9(at, k, v = 1) { const f = 520 * Math.pow(2, Math.min(24, k) / 12); tone(f, at, .06, .03 * v, 'square'); noiseHit(at, .02, { type: 'highpass', f: 3000, vol: .03 * v }); }
function alarmaP9(at, dur, v = 1) { for (let k = 0; k < dur * 22; k++) { tone(1240, at + k / 22, .04, .035 * v, 'triangle'); tone(2480, at + k / 22, .03, .01 * v, 'sine'); } }
function clangP9(at, v = 1) { tone(330, at, 1.2, .05 * v, 'square', 300); tone(497, at, 1.0, .04 * v, 'triangle'); noiseHit(at, .2, { type: 'bandpass', f: 2400, q: 1.5, vol: .14 * v }); thump(at, .7 * v, 80); }
function apagaP9(at, v = 1) { tone(420, at, 1.3, .05 * v, 'sawtooth', 38); noiseHit(at, .4, { type: 'highpass', f: 2000, vol: .04 * v }); }
function enciendeP9(at, v = 1) { tone(55, at, 1.4, .04 * v, 'sawtooth', 420); for (let k = 0; k < 5; k++) tone(880 + k * 220, at + .9 + k * .08, .08, .025 * v, 'square'); }
function frenazoP9(at, v = 1) { noiseHit(at, .7, { type: 'bandpass', f: 3200, f2: 1800, q: 6, vol: .12 * v }); tone(1800, at, .6, .03 * v, 'sawtooth', 700); thump(at + .55, .6 * v, 90); }
function peldanosP9(E, a, b, per = .45, v = 1) { for (let t = a; t < b; t += per) E.push([t, at => stepTap(at, .3 * v, 2600)]); }
function latidoP9(E, a, b, v = 1) { for (let t = a; t < b; t += .82) { E.push([t, at => thump(at, .25 * v, 60)]); E.push([t + .2, at => thump(at, .18 * v, 55)]); } }
function droneP9(at, dur, v = 1) { tone(41, at, dur, .05 * v, 'sawtooth', 39); tone(61.7, at, dur, .025 * v, 'triangle', 60); }
/* la tarjeta CONTINUARÁ: acorde de espías y tres notas que suben */
function contP9(E, at) { E.push([at, a => spyChord(a, .9, 2.2)]); for (let k = 0; k < 3; k++) E.push([at + .3 + k * .22, a => lead([64, 67, 71][k] + 12, a, .2, .5, 'pulse')]); }
function filmEventsP9() {
  const E = [];
  /* ======== 1 · Planta 0 ======== */
  bossaP9(E, .2, 7.0, .8, true); E.push([6.6, at => spyChord(at, .8, 2.4)]);
  for (let t = .3; t < 7; t += 1.6) E.push([t, at => noiseHit(at, 1.6, { type: 'lowpass', f: 300, vol: .02, brown: true })]);
  theme(E, 7.4, 12.0, { v: .35, hats: true, melody: false }); E.push([10.9, at => spyChord(at, .6, 1.6)]);
  E.push([11.2, at => noiseHit(at, 1, { type: 'bandpass', f: 1200, q: .5, vol: .04 })]);
  hiloMusical(E, 12.0, 14.4, .8);
  for (let k = 0; k < 40; k++) E.push([14.2 + k * .12, at => botonP9(at, k % 6, .7)]);
  E.push([14.6, at => risaBot(at, 2.2, 1)]); E.push([17.0, at => risaBot(at, 1.6, 1)]);
  bossaP9(E, 19.0, 28.6, .7, true); E.push([25.4, at => spyChord(at, .7, 1.8)]); E.push([28.4, at => dingP9(at, 1)]);
  E.push([C1.NEC, at => { golpeJ(at, 1); creak(at + .05, .8); }]); E.push([C1.DOOR[0], at => noiseHit(at, .8, { type: 'bandpass', f: 700, q: .8, vol: .06 })]);
  E.push([C1.UP[0], at => cableP9(at, 2.4, 1, true)]); E.push([C1.DOWN[0], at => cableP9(at, 1.2, .9, false)]); E.push([35.2, at => { tri(52, at, .5, .5); tri(47, at + .5, .9, .5); }]);
  for (let k = 0; k < 12; k++) E.push([C1.FLAP[0] + k * .08, at => cloth(at, .07, .6)]); E.push([C1.FLAP[1], at => thump(at, .5, 120)]); E.push([38.9, at => quack(at, .8, 300)]);
  E.push([C1.TOLAD[0], at => stepTap(at, .3, 1800)]);
  theme(E, C1.CLIMB[0], 52.0, { v: .4, hats: true, bass: true, melody: true });
  peldanosP9(E, C1.CLIMB[0], C1.WIDE + 2.5, .45, 1);
  E.push([52.2, at => dingP9(at, 1.3)]); E.push([C1.FALL[0], at => motorP9(at, 4, 1)]); E.push([C1.FALL[0], at => cableP9(at, 4, .9, false)]);
  villain(E, C1.FALL[0], C1.CLOSE, .6); E.push([C1.CLOSE, at => droneP9(at, 3, 1)]); latidoP9(E, C1.CLOSE, C1.CONT, 1);
  E.push([58.2, at => { dingP9(at, 2); thump(at, .3, 90); }]); contP9(E, C1.CONT);
  /* ======== 2 · El contrapeso ======== */
  E.push([C2.A, at => droneP9(at, 2.4, 1)]); latidoP9(E, C2.A, C2.JUMP[0], 1); E.push([63.3, at => quack(at, .7, 300)]);
  E.push([C2.JUMP[0], at => whoosh(at, .5, .8, 600, 2200)]); surfChase(E, C2.JUMP[0], C2.CRASH + .2); E.push([C2.RIDE[0], at => cableP9(at, 1.8, 1.2, true)]);
  E.push([C2.CRASH, at => crashP9(at, 1)]); E.push([C2.HOPOFF[0], at => cloth(at, .4, .6)]); E.push([C2.HOPOFF[1], at => thump(at, .3, 140)]);
  E.push([70.8, at => spyChord(at, .5, 1.4)]);
  for (let n = 40; n >= 25; n--) E.push([C2.OFF[0] + (40 - n) * .1, at => clunkP9(at, .5)]); E.push([C2.OFF[1] - .2, at => apagaP9(at, .6)]);
  villain(E, 76.0, 92.2, .4); E.push([C2.EYES, at => { tone(880, at, 1.5, .02, 'sine', 870); tone(1320, at + .2, 1.3, .015, 'sine'); }]);
  peldanosP9(E, C2.CLIMB[0], C2.CLIMB[1], .55, .6);
  E.push([C2.PUMPS, at => { alarmBeep(at, 6); motorP9(at, 4, 1.2); }]); E.push([94.6, at => noiseHit(at, 2, { type: 'lowpass', f: 160, vol: .14, brown: true, atk: .5 })]);
  E.push([C2.RISE[0], at => aguaP9(at, C2.UNDER - C2.RISE[0], 1)]); surfChase(E, C2.CLIMB2[0], C2.GLUB); peldanosP9(E, C2.CLIMB2[0], C2.CLIMB2[1], .3, .8);
  for (let t = C2.RISE[0]; t < C2.UNDER; t += 1.1) E.push([t, at => bubbles(at, .8, .5)]);
  E.push([C2.GLUB, at => { splash(at, 1.4); bubbles(at + .2, 1.6, 1); }]); E.push([C2.UNDER, at => { bubbles(at, 4, .9); droneP9(at, 5.6, .6); }]); contP9(E, C2.CONT);
  /* ======== 3 · El agua ======== */
  E.push([C3.A, at => bubbles(at, 3, 1)]); E.push([C3.POP[0] + .7, at => plopP9(at, 1.2)]); E.push([C3.POP[0] + .8, at => splash(at, .8)]);
  E.push([128.8, at => spyChord(at, .5, 1.6)]); bossaP9(E, C3.RISE[0], C3.STOP, .8, false); E.push([C3.RISE[0], at => aguaP9(at, C3.STOP - C3.RISE[0], .6)]);
  E.push([135.1, at => quack(at, .4, 260)]); E.push([C3.STOP, at => { tone(300, at, .6, .04, 'sawtooth', 60); noiseHit(at, .4, { type: 'bandpass', f: 1200, vol: .05 }); }]);
  E.push([C3.HOP[0], at => cloth(at, .4, .5)]); E.push([C3.HOP[1], at => thump(at, .3, 150)]);
  bossaP9(E, C3.EXP, C3.FROG, .8, true, { mel: false }); E.push([C3.FROG - .4, at => spyChord(at, .8, 1.6)]);
  surfChase(E, C3.FROG, C3.TOP[1]); for (const [a] of C3.J) E.push([a, at => whoosh(at, .5, .7, 700, 2000)]); for (const tt of [152.2, 156.8, 165.8]) E.push([tt, at => dingP9(at, .7)]);
  E.push([C3.J[2][0], at => frenazoP9(at, 1)]); for (let t = C3.FROG; t < C3.TOP[0]; t += 2.2) E.push([t, at => cableP9(at, 2, .4, Math.floor(t) % 2 === 0)]);
  E.push([C3.DOOR[0], at => { noiseHit(at, .9, { type: 'bandpass', f: 700, q: .8, vol: .06 }); spyChord(at + .3, .9, 2.4); }]); bossaP9(E, 174.0, C3.DROP, .7, true, { shaker: false });
  E.push([178.4, at => dingP9(at, 1.6)]); E.push([C3.DROP, at => { clunkP9(at, 1.2); whoosh(at + .05, .5, .8, 1800, 400); }]); contP9(E, C3.CONT);
  /* ======== 4 · Planta 99 ======== */
  E.push([C4.A, at => droneP9(at, 3.6, .8)]); E.push([C4.A, at => { for (let k = 0; k < 6; k++) noiseHit(at + k * .6, .5, { type: 'lowpass', f: 300, vol: .02, brown: true }); }]);
  E.push([C4.FLIP[0], at => whoosh(at, .8, .7, 500, 2000)]); E.push([C4.POP[1], at => thump(at, .4, 130)]);
  E.push([C4.MAQ, at => motorP9(at, 9, .6)]); bossaP9(E, 187.4, 195.2, .75, true);
  E.push([194.0, at => spyChord(at, .5, 1.4)]); for (let t = C4.WALK[0]; t < C4.WALK[1]; t += .3) E.push([t, at => stepTap(at, .2, 1700)]);
  E.push([C4.SLAM[0], at => whoosh(at, .6, .8, 400, 1400)]); E.push([C4.SLAM[1], at => clangP9(at, 1)]); E.push([C4.OPEN[0], at => noiseHit(at, .8, { type: 'bandpass', f: 600, vol: .05 })]);
  E.push([C4.BELL[0], at => alarmaP9(at, C4.BELL[1] - C4.BELL[0], 1)]); E.push([C4.BLOW[0], at => whoosh(at, 1.2, .8, 300, 1500)]); E.push([C4.BLOW[1], at => thump(at, .6, 110)]);
  hiloMusical(E, C4.RECUERDO[0], C4.RECUERDO[1], .5); E.push([C4.RECUERDO[0], at => tone(1200, at, 1.8, .02, 'sine', 1300)]); E.push([203.0, at => risaBot(at, 1.4, .7)]);
  E.push([205.1, at => spyChord(at, .9, 1.8)]); surfChase(E, C4.RUN[0], C4.FU[1]); for (let t = C4.RUN[0]; t < C4.RUN[1]; t += .16) E.push([t, at => stepTap(at, .3, 1900)]);
  for (let k = 0; k < 64; k++) E.push([C4.FU[0] + k * (C4.FU[1] - C4.FU[0]) / 64, at => { botonP9(at, k / 2.6, 1); if (k % 2) golpeJ(at, .25); }]);
  E.push([208.0, at => risaBot(at, 4.6, 1.2)]);
  E.push([C4.SIGN, at => { paperFlip(at, 1); thump(at + .2, .3, 200); }]); E.push([C4.OFF, at => apagaP9(at, 1)]); E.push([214.7, at => { tone(1480, at, .8, .03, 'sine', 1400); tone(1100, at + .25, 1.0, .025, 'sine', 1020); }]);
  E.push([C4.LUZ[0], at => enciendeP9(at, 1)]); theme(E, C4.LUZ[0] + .6, C4.BLUSH, { v: .45, drums: true }); E.push([C4.BACKON, at => { for (let k = 0; k < 4; k++) tone(1200 + k * 200, at + .4 + k * .1, .07, .025, 'square'); }]);
  for (let t = C4.BECS[0]; t < C4.BECS[1]; t += .32) E.push([t, at => stepTap(at, .15, 1600)]);
  hiloMusical(E, C4.BLUSH, C4.CAB, .8); E.push([C4.BLUSH + .2, at => { mbox(76, at, .7); mbox(79, at + .2, .6); mbox(84, at + .4, .6); }]); E.push([228.2, at => spyChord(at, .5, 1.6)]);
  E.push([C4.CAB, at => dingP9(at, 1)]); bossaP9(E, C4.CAB + .4, C4.CARD, .7, false); E.push([232.4, at => botonP9(at, 0, 1)]); E.push([C4.CLOSE[0], at => noiseHit(at, 1.2, { type: 'bandpass', f: 700, q: .8, vol: .06 })]);
  E.push([235.7, at => risaBot(at, .3, .5)]);
  E.push([C4.CARD, at => spyChord(at, 1.1, 3)]); theme(E, C4.CARD + .8, C4.END - 1, { v: .55, drums: true }); E.push([C4.END - 1.4, at => spyChord(at, .8, 1.4)]);
  /* ---- las voces: un bleep por letra de cada diálogo ---- */
  for (const b of FILM.bleeps || []) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function placeP9(t) {
  if (t < C1.CALLE) return 'calle'; if (t < C1.VEST) return 'calle'; if (t < C1.HUECO) return 'vestibulo'; if (t < C2.A) return 'hueco';
  if (t < C2.UNDER) return 'hueco'; if (t < C3.POP[0] + .6) return 'agua'; if (t < C3.A) return 'agua'; if (t < C4.MAQ) return 'hueco';
  if (t >= C4.RECUERDO[0] && t < C4.RECUERDO[1]) return 'vestibulo'; if (t >= C4.LUZ[0] && t < C4.BACKON) return 'calle'; if (t < C4.CAB) return 'maquinas'; if (t < C4.NOCHE) return 'cabina'; if (t < C4.CRED) return 'calle'; return 'negro';
}
function filmBedsP9(t, n) {
  const P = placeP9(t);
  bedSet('hiss', .004, n); bedSet('crowd', P === 'vestibulo' ? .012 : 0, n); bedSet('fire', 0, n); bedSet('night', 0, n); bedSet('rain', 0, n);
  bedSet('room', P === 'hueco' ? .035 : P === 'maquinas' ? .04 : P === 'cabina' ? .02 : P === 'vestibulo' ? .02 : 0, n);
  bedSet('water', P === 'agua' ? .06 : P === 'hueco' && t > C2.RISE[0] && t < C3.STOP ? .02 : 0, n);
  bedSet('wind', P === 'calle' ? .016 : P === 'hueco' ? .008 : 0, n);
  bedSet('traffic', P === 'calle' ? .02 : 0, n);
}
function filmAudioInitP9() { filmAudioInitJ(); AU.vol = 3.4; auBed('traffic', AU.brown, 'lowpass', 260, .7); }
