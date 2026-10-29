/* =====================================================================
   CUAC-FU · LA PARTITURA Y EL FOLEY (todo sintetizado)
   Instrumentos: koto (cuerda pulsada), shakuhachi (seno con aliento y vibrato que entra tarde), taiko y su borde (ka),
   kane (campanilla), gong, bajo, y el pulso de 8 bits de Ramiro para el tema de entrenamiento.
   Escala: miyako-bushi en re (re, mi bemol, sol, la, si bemol). El final resuelve en re mayor pentatónico.
   Foley: el shishi-odoshi (¡toc!), madera contra madera, la gota, la salpicadura, la mosca, la libélula, la ropa, el bambú,
   el reloj que se acelera en las tres horas, el agua que se rasga al partirse la cascada y el ¡CHOF!.
   ===================================================================== */
const KFM = { MIY: [62, 63, 67, 69, 70, 74, 75, 79, 81, 82, 86], MAJ: [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86] };
function kotoKF(n, at, v = 1, dur = 1.4) { const f = NT(n); tone(f, at, dur, .07 * v, 'triangle', null, AU.bM, .002); tone(f * 2, at, dur * .5, .024 * v, 'sine', null, AU.bM, .002); tone(f * 3.01, at, .25, .012 * v, 'sine', null, AU.bM, .001); noiseHit(at, .03, { type: 'highpass', f: 3000, vol: .03 * v, dest: AU.bM }); }
function shakuKF(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), f = NT(n);
  o.type = 'sine'; o.frequency.setValueAtTime(f * .96, at); o.frequency.exponentialRampToValueAtTime(f, at + .14); lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(f * .012, at + dur * .6); lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.055 * v, at + .1); g.gain.setValueAtTime(.055 * v, at + dur * .75); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM);
  o.start(at); lfo.start(at); o.stop(at + dur + .05); lfo.stop(at + dur + .05);
  noiseHit(at, dur * .9, { type: 'bandpass', f: f * 2, q: 3, vol: .02 * v, atk: .06, dest: AU.bM }); tone(f * 2, at, dur, .006 * v, 'sine', null, AU.bM, .1); }
function taikoKF(at, v = 1) { tone(72, at, .6, .42 * v, 'sine', 42, AU.bM, .003); noiseHit(at, .22, { type: 'lowpass', f: 420, vol: .3 * v, brown: true, dest: AU.bM }); }
function kaKF(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 2200, q: 3, vol: .12 * v, dest: AU.bM }); tone(900, at, .05, .025 * v, 'square', null, AU.bM); }
function kaneKF(at, v = 1, f0 = 880) { for (const [r, a, d] of [[1, .05, 2.4], [2.76, .022, 1.6], [5.4, .01, .9]]) tone(f0 * r, at, d, a * v, 'sine', null, AU.bM, .002); }
function gongKF(at, v = 1) { for (const [f, a] of [[110, .09], [163, .05], [221, .04], [297, .03]]) tone(f, at, 4, a * v, 'sine', f * .99, AU.bM, .01); noiseHit(at, 1.4, { type: 'bandpass', f: 600, q: .6, vol: .06 * v, dest: AU.bM }); }
function bassKF(n, at, dur, v = 1) { tone(NT(n), at, dur, .12 * v, 'triangle', null, AU.bM, .01); }
function leadKF(n, at, dur, v = 1) { tone(NT(n), at, dur, .035 * v, 'pulse', null, AU.bM, .005); tone(NT(n) * 2, at, dur * .6, .008 * v, 'square', null, AU.bM, .005); }
function padKF(ns, at, dur, v = 1) { for (const n of ns) { tone(NT(n), at, dur, .018 * v, 'triangle', null, AU.bM, dur * .3); tone(NT(n) * 1.005, at, dur, .012 * v, 'sine', null, AU.bM, dur * .4); } }
/* ---------- foley ---------- */
function woodKF(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 1500, q: 4, vol: .22 * v }); tone(520, at, .07, .09 * v, 'triangle', 380); }
function tocKF(at, v = 1) { tone(380, at, .14, .12 * v, 'triangle', 300); noiseHit(at, .05, { type: 'bandpass', f: 900, q: 3, vol: .14 * v }); tone(190, at, .3, .05 * v, 'sine'); }
function splashKF(at, v = 1, dur = .8) { noiseHit(at, dur, { type: 'bandpass', f: 2400, f2: 700, q: .7, vol: .3 * v, atk: .005 }); noiseHit(at, dur * 1.4, { type: 'lowpass', f: 900, vol: .2 * v, brown: true });
  for (let k = 0; k < 6; k++) tone(600 + k * 170 + hsh(k, at) * 200, at + .05 + k * .07, .08, .03 * v, 'sine', 1400 + k * 100); }
function plipKF(at, v = 1) { tone(1300, at, .09, .05 * v, 'sine', 2600); }
function pioKF(at, v = 1) { tone(1700, at, .1, .035 * v, 'square', 2500, AU.bV); tone(2300, at + .11, .08, .03 * v, 'square', 2900, AU.bV); }
function quackKF(at, v = 1, dur = .32) { tone(560, at, dur, .06 * v, 'sawtooth', 360, AU.bV, .01); noiseHit(at, dur, { type: 'bandpass', f: 1250, q: 2, vol: .05 * v, dest: AU.bV }); }
function buzzKF(at, dur, v = 1, f0 = 190, lf = 9, down = false) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), bp = ac.createBiquadFilter();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, at); if (down) o.frequency.exponentialRampToValueAtTime(f0 * .6, at + dur); lfo.frequency.value = lf; lg.gain.value = f0 * .14; lfo.connect(lg); lg.connect(o.frequency); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 1.2;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .1); g.gain.setValueAtTime(.05 * v, at + dur - .12); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(bp); bp.connect(g); g.connect(AU.bS); o.start(at); lfo.start(at); o.stop(at + dur + .05); lfo.stop(at + dur + .05); }
function tickKF(at, v = 1) { noiseHit(at, .02, { type: 'highpass', f: 4000, vol: .05 * v }); tone(2600, at, .02, .012 * v, 'square'); }
function boingKF(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle'; o.frequency.value = 220; lfo.frequency.value = 14; lg.gain.setValueAtTime(70, at); lg.gain.exponentialRampToValueAtTime(2, at + .7); lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(.09 * v, at); g.gain.exponentialRampToValueAtTime(.0005, at + .75); o.connect(g); g.connect(AU.bS); o.start(at); lfo.start(at); o.stop(at + .8); lfo.stop(at + .8); }
function whirKF(at, dur, v = 1) { for (let k = 0; k < dur * 14; k++) { const u = k / (dur * 14); woodKF(at + Math.pow(u, 1.6) * dur, .25 * v * (1 - u)); } whoosh(at, dur, .7 * v, 300, 1600); }
function ripKF(at, v = 1) { noiseHit(at, 1.4, { type: 'bandpass', f: 300, f2: 3200, q: .8, vol: .3 * v, atk: .05 }); noiseHit(at, 2.2, { type: 'lowpass', f: 600, vol: .25 * v, brown: true, atk: .3 }); }
function chofKF(at, v = 1) { thump(at, 1.4 * v, 55); splashKF(at, 1.6 * v, 1.4); noiseHit(at, 2.6, { type: 'lowpass', f: 1400, f2: 300, vol: .3 * v, brown: true }); }
function sparkleKF(at, v = 1) { for (let k = 0; k < 6; k++) tone(NT(KFM.MAJ[5 + (k % 6)] + 12), at + k * .05, .5, .012 * v, 'sine', null, AU.bM, .002); }
/* ---------- frases ---------- */
const KFTH = [[0, 74, .5], [.5, 75, .5], [1, 79, 1], [2, 81, .5], [2.5, 82, .5], [3, 81, .5], [3.5, 79, .5], [4, 75, 1.5], [6, 74, 2]];
function themeKF(E, a, q, v = 1, inst = 'shaku', tr = 0) { for (const [b, n, d] of KFTH) E.push([a + b * q, at => (inst === 'shaku' ? shakuKF(n + tr, at, d * q * 1.05, v) : inst === 'lead' ? leadKF(n + tr, at, d * q * .9, v) : kotoKF(n + tr, at, v, d * q * 1.4))]); }
function arpKF(E, a, b, step, notes, v = .7) { let k = 0; for (let t = a; t < b - .01; t += step, k++) { const n = notes[k % notes.length]; E.push([t, at => kotoKF(n, at, v * (k % 4 === 0 ? 1 : .7), 1.2)]); } }
/* el ritmo de entrenamiento: taiko en los tiempos, ka a contratiempo, bajo y koto en semicorcheas */
function grooveKF(E, a, b, q, v = 1) { let k = 0; for (let t = a; t < b - .01; t += q / 2, k++) { const beat = k % 2 === 0, bar = Math.floor(k / 8);
  if (beat) E.push([t, at => taikoKF(at, (k % 8 === 0 ? 1 : .6) * v)]); else E.push([t, at => kaKF(at, .7 * v)]);
  if (k % 4 === 0) E.push([t, at => bassKF(bar % 2 ? 43 : 38, at, q * 1.6, v)]);
  E.push([t, at => kotoKF([62, 69, 74, 69][k % 4] + (bar % 2 ? 5 : 0), at, .45 * v, .5)]); } }
function filmEventsKF() {
  const E = [];
  /* ===== 0 · GANCHO: a cámara lenta, una nota larga; el golpe ===== */
  E.push([.05, at => shakuKF(74, at, 2.6, .9)]); E.push([.05, at => padKF([50, 57, 62], at, 3.4, .8)]);
  E.push([.9, at => whoosh(at, .5, .5, 300, 900)]); E.push([HK.HIT - .03, at => { whoosh(at, .18, 1.1, 900, 3600); taikoKF(at + .03, 1.1); plipKF(at + .03, 1.4); kaneKF(at + .05, .8, 1320); }]);
  for (let k = 0; k < 7; k++) E.push([2.6 + k * .09, at => kotoKF(KFM.MIY[3 + k], at, .5, .8)]);
  E.push([3.5, at => tocKF(at, .8)]);
  /* ===== 1 · ALBA ===== */
  E.push([KT.ALBA, at => { kaneKF(at, .9, 660); gongKF(at, .45); }]);
  arpKF(E, 4.0, 9.3, .34, [62, 67, 69, 74, 75, 74, 69, 67], .55); themeKF(E, 4.6, .55, .9, 'shaku');
  for (let t = 4.2; t < 9; t += .7 + hsh(t, 1) * .5) E.push([t, at => chirp(at, .8)]);
  for (let t = 6.4; t < 9.4; t += .2) E.push([t, at => stepTap(at, .25, 2400)]);
  /* ===== 2 · PERCHA ===== */
  arpKF(E, 9.4, 13.0, .4, [62, 69, 74, 69], .45);
  E.push([10.75, at => cloth(at, .4, 1)]); E.push([10.85, at => tocKF(at, .4)]); E.push([11.45, at => cloth(at, .25, .8)]); E.push([11.55, at => tocKF(at, .3)]);
  E.push([12.25, at => { cloth(at, .15, 1.2); noiseHit(at, .06, { type: 'bandpass', f: 2600, q: 3, vol: .1 }); }]); E.push([12.3, at => sparkleKF(at, .8)]);
  E.push([13.05, at => kaneKF(at, 1, 880)]); E.push([13.1, at => gongKF(at, .3)]);
  for (let k = 0; k < 6; k++) E.push([13.5 + k * .13, at => tone(500 + k * 120, at, .08, .03, 'square', 700 + k * 120)]);
  E.push([14.3, at => { thump(at, .3, 160); pioKF(at, 1.2); }]);
  /* ===== 3 · POSTES: tres horas en cinco segundos ===== */
  E.push([KT.POSTES, at => padKF([50, 57, 62, 69], at, 6, 1)]); themeKF(E, 15.3, .7, .7, 'koto');
  for (let i = 0, t = 15.6; t < 20.4; i++) { E.push([t, at => tickKF(at, .9)]); t += Math.max(.045, .5 * Math.pow(.9, i)); }
  E.push([15.6, at => whoosh(at, 4.8, .4, 200, 2400)]);
  E.push([PO.DF[0], at => buzzKF(at, .7, .35, 120, 30)]); E.push([PO.DF[2], at => buzzKF(at, .8, .35, 120, 30)]);
  E.push([17.8, at => { for (let k = 0; k < 6; k++) tone(300 + (k % 2) * 60, at + k * .12, .1, .03, 'triangle'); }]);
  E.push([PO.FALL, at => { whoosh(at, .4, .6, 1200, 400); pioKF(at, 1); }]); E.push([PO.SPL, at => splashKF(at, 1.2)]);
  E.push([19.45, at => pioKF(at, 1)]); E.push([19.75, at => pioKF(at, .9)]);
  E.push([20.4, at => padKF([50, 57, 64, 69], at, 1.6, 1)]); E.push([20.9, at => { kaneKF(at, .9, 1175); kotoKF(74, at, .8); kotoKF(78, at + .08, .7); kotoKF(81, at + .16, .7); }]);
  /* ===== 4 · MUÑECO: el ritmo de entrenamiento ===== */
  const q = 60 / 112; E.push([22.0, at => { gongKF(at, .5); taikoKF(at, 1.2); }]);
  grooveKF(E, 22.2, 25.6, q, 1); themeKF(E, 22.2, q / 2, .9, 'lead');
  for (let k = 0; k < MU.SEQ.length; k++) E.push([MU.T0 + k * MU.DT + .07, at => { woodKF(at, 1); whoosh(at - .05, .1, .4, 1200, 3000); }]);
  E.push([25.6, at => whoosh(at, .3, .6, 400, 1200)]); E.push([MU.KICK, at => { taikoKF(at, 1.5); woodKF(at, 1.6); noiseHit(at, .1, { type: 'bandpass', f: 800, q: 2, vol: .3 }); }]);
  E.push([MU.KICK + .05, at => whirKF(at, 1.8, 1)]); E.push([26.2, at => kaneKF(at, .7, 1320)]);
  grooveKF(E, 26.8, 28.9, q, .55);
  E.push([MU.CHOP, at => { woodKF(at, .5); boingKF(at, 1); }]); E.push([MU.BONK, at => { tocKF(at, 1.2); pioKF(at + .1, .9); }]);
  for (let k = 0; k < 8; k++) E.push([27.6 + k * .14, at => tone(2200 + (k % 3) * 300, at, .07, .02, 'sine', 2600)]);
  /* ===== 5 · MOSCA ===== */
  E.push([29.0, at => padKF([50, 57, 63], at, 4.6, .7)]); arpKF(E, 29.0, 30.8, .45, [62, 63, 67, 69], .35);
  E.push([29.2, at => buzzKF(at, MO.CATCH - 29.2, .9)]);
  E.push([MO.CATCH, at => { woodKF(at, .7); tone(3400, at + .01, .3, .03, 'sine'); kaneKF(at + .02, .6, 1760); }]);
  E.push([MO.OPEN, at => buzzKF(at, 1.6, .6, 230, 6, true)]); for (let k = 0; k < 6; k++) E.push([MO.OPEN + .2 + k * .2, at => tone(2400, at, .06, .015, 'sine', 3000)]);
  E.push([32.6, at => woodKF(at, .3)]); E.push([MO.PINCH, at => { pioKF(at, 1.4); thump(at, .2, 300); }]);
  E.push([33.3, at => { kotoKF(62, at, .5); kotoKF(57, at + .3, .5, 2); }]);
  /* ===== 6 · CASCADA ===== */
  E.push([KT.CASCADA, at => gongKF(at, .5)]); themeKF(E, 34.2, .62, .8, 'shaku', -12); E.push([34.2, at => padKF([38, 45, 50], at, 3.4, 1)]);
  E.push([36.65, at => { tone(2637, at, .9, .03, 'sine'); tone(3951, at + .05, .7, .015, 'sine'); }]);
  E.push([37.0, at => padKF([50, 57, 63], at, 1.6, .5)]);
  for (let k = 0; k < 2; k++) E.push([37.6 + k * .62, at => { thump(at, .3, 60); thump(at + .2, .2, 55); }]);
  E.push([CA.CROUCH, at => noiseHit(at, .6, { type: 'bandpass', f: 600, q: 1, vol: .05, atk: .3 })]);
  E.push([CA.JUMP, at => { whoosh(at, .4, 1, 400, 2400); cloth(at, .3, 1); }]);
  E.push([CA.KICK, at => { taikoKF(at, 1.8); gongKF(at, 1.1); quackKF(at + .05, 1.4, .5); ripKF(at + .05, 1.2); padKF([50, 57, 62, 66, 69], at + .1, 3.8, 1.4); }]);
  for (let k = 0; k < 10; k++) E.push([39.6 + k * .09, at => kotoKF(KFM.MAJ[k], at, .5, 1.6)]);
  E.push([CA.LAND[1], at => { thump(at, .6, 110); splashKF(at, .5, .5); }]); E.push([41.3, at => sparkleKF(at, .8)]);
  E.push([CA.CLOSE[0], at => noiseHit(at, .9, { type: 'lowpass', f: 300, f2: 1200, vol: .3, brown: true, atk: .5 })]);
  E.push([CA.CLOSE[1], at => chofKF(at, 1.2)]);
  for (let k = 0; k < 10; k++) E.push([CA.SHAKE[0] + k * .08, at => { cloth(at, .07, .7); }]); E.push([CA.SHAKE[0] + .1, at => splashKF(at, .4, .7)]);
  for (let k = 0; k < 8; k++) E.push([43.5 + k * .27, at => plipKF(at, .5)]);
  E.push([45.0, at => cloth(at, .2, .6)]);
  /* ===== 7 · FIN: el tema resuelve en mayor ===== */
  arpKF(E, 45.6, 48.4, .3, [62, 66, 69, 74, 76, 74, 69, 66], .5);
  E.push([FN.HAT, at => cloth(at, .25, .8)]); E.push([FN.DRIP + .05, at => plipKF(at, .9)]);
  E.push([FN.HIT, at => { whoosh(at - .05, .12, .6, 900, 3000); plipKF(at, 1.2); kaneKF(at + .02, .7, 1568); }]);
  for (let k = 0; k < 6; k++) E.push([47.6 + k * .16, at => pioKF(at, .5)]);
  E.push([KT.CARD, at => { gongKF(at, .6); taikoKF(at, 1); }]); grooveKF(E, KT.CARD + .1, 50.6, 60 / 112, .55);
  themeKF(E, KT.CARD + .1, 60 / 112 / 2, .8, 'shaku', 0);
  E.push([49.15, at => kaneKF(at, 1, 880)]); E.push([50.6, at => { padKF([50, 57, 62, 66, 69], at, 1.4, 1); kotoKF(74, at, .9); kotoKF(78, at + .1, .8); kotoKF(81, at + .2, .8); kotoKF(86, at + .3, .8); }]);
  E.push([51.15, at => tocKF(at, .8)]);
  /* ---- las voces: un bleep por letra de cada diálogo ---- */
  for (const b of FILM.bleeps || []) E.push([b.t, at => bleep(at, b)]);
  return E;
}
function filmBedsKF(t, n) {
  const fallNear = t >= KT.POSTES && t < KT.MUNECO ? .9 : t >= KT.CASCADA && t < KT.FIN ? 1 : .35, quiet = t > 37.4 && t < 38.85 ? 1.6 : 1;
  bedSet('falls', .05 * fallNear * quiet * (t > KF_SLOW[0][0] && t < KF_SLOW[0][1] ? .4 : 1), n); bedSet('water', .03 * fallNear, n);
  bedSet('wind', t >= KT.ALBA && t < KT.PERCHA ? .02 : .006, n); bedSet('hiss', .003, n);
}
function filmAudioInitKF() { AU.vol = 3.0; auBed('falls', AU.white, 'lowpass', 1500, .4); auBed('water', AU.brown, 'bandpass', 380, .7); auBed('wind', AU.white, 'bandpass', 700, .4); auBed('hiss', AU.white, 'highpass', 7000, .5); }
