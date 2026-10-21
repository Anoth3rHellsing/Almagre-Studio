/* =====================================================================
   ¡TIEMBLA, FERMÍN! · SONIDO 100 % SINTETIZADO
   · «Vals Ulloa»: caja de música desafinada en La menor, 3/4 a 84 (la familia fantasma; al amanecer, en La mayor)
   · «Fermín de puntillas»: chiptune nervioso a 132 (bajo cromático en staccato y una melodía que se esconde)
   · «¡Corre!»: persecución en Re menor a 168 (pulso, triángulo, ruido); el piano galopa encima
   · el anuncio «Una noche, un millón» (jingle en Do mayor que suena por la tele) y los golpes de las onomatopeyas
   · lechos: lluvia, viento, casa, fuego, agua, tele; foley: truenos, campanadas, crujidos, portazos, pasos de flan,
     canicas, la aspiradora, vajilla, el corazón bajo la cama, el piano (gruñido, mordisco, galope, estrépito), chapuzones
   ===================================================================== */
/* ---------- instrumentos ---------- */
function mboxU(n, at, v = 1, dest = AU.bM, det = 0) {   /* caja de música: campana FM con la cinta que se estira */
  const ac = AU.ac, f = NT(n) * Math.pow(2, det / 1200), g = ac.createGain(), end = at + 2.8;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07 * v, at + .004); g.gain.setTargetAtTime(0, at + .02, .6);
  const c = ac.createOscillator(); c.frequency.value = f; const m = ac.createOscillator(), mg = ac.createGain(); m.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 1.1, at); mg.gain.setTargetAtTime(f * .08, at, .12); m.connect(mg); mg.connect(c.frequency);
  const w = ac.createOscillator(), wg = ac.createGain(); w.frequency.value = 4.3; wg.gain.value = 9; w.connect(wg); wg.connect(c.detune);
  c.connect(g); g.connect(dest); for (const o of [c, m, w]) { o.start(at); o.stop(end); }
}
function leadU(n, at, dur, v = 1, type = 'pulse', dest = AU.bM) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); oscW(o, type); o.frequency.value = NT(n); const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 6; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(12, at + dur); vib.connect(vg); vg.connect(o.detune); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.034 * v, at + .005); g.gain.setValueAtTime(.034 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(dest); o.start(at); vib.start(at); o.stop(at + dur + .02); vib.stop(at + dur + .02); }
function bassU(n, at, dur, v = 1, dest = AU.bM) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = NT(n); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.085 * v, at + .004); g.gain.setValueAtTime(.085 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(dest); o.start(at); o.stop(at + dur + .02); }
function pizzU(n, at, v = 1, dest = AU.bM) { tone(NT(n), at, .32, .07 * v, 'triangle', null, dest, .003); tone(NT(n) * 2, at, .12, .02 * v, 'sine', null, dest, .002); }
function kickU(at, v = 1) { tone(150, at, .14, .22 * v, 'sine', 45, AU.bM); }
function snareU(at, v = 1) { noiseHit(at, .12, { type: 'highpass', f: 1800, vol: .09 * v, dest: AU.bM }); tone(220, at, .06, .045 * v, 'triangle', 140, AU.bM); }
function hatU(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 7000, vol: .035 * v, dest: AU.bM }); }
function padU(ns, at, dur, v = 1, type = 'triangle', dest = AU.bM) { for (const n of ns) for (const dt of [-7, 7]) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = NT(n); o.detune.value = dt; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.008 * v, at + dur * .35); g.gain.setTargetAtTime(0, at + dur * .7, dur * .15); o.connect(g); g.connect(dest); o.start(at); o.stop(at + dur + 1.2); } }
/* cuerdas en trémolo que suben de filtro (la tensión antes de un susto) */
function riserU(ns, at, dur, v = 1) {
  const ac = AU.ac, f = ac.createBiquadFilter(), g = ac.createGain(), tr = ac.createOscillator(), tg = ac.createGain();
  f.type = 'lowpass'; f.frequency.setValueAtTime(300, at); f.frequency.exponentialRampToValueAtTime(3800, at + dur); f.Q.value = 2;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.022 * v, at + dur * .9); g.gain.linearRampToValueAtTime(0, at + dur + .08);
  tr.frequency.value = 11; tg.gain.value = .011 * v; tr.connect(tg); tg.connect(g.gain); f.connect(g); g.connect(AU.bM); tr.start(at); tr.stop(at + dur + .2);
  for (const n of ns) for (const dt of [-9, 9]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NT(n); o.detune.value = dt; o.connect(f); o.start(at); o.stop(at + dur + .2); }
}
/* golpe de orquesta (¡PUM!, ¡BUUU!, ¡CHOMP!) */
function stabU(ns, at, v = 1) { for (const n of ns) { tone(NT(n), at, .9, .05 * v, 'sawtooth', NT(n) * .98, AU.bM, .004); tone(NT(n) * 2, at, .5, .02 * v, 'square', null, AU.bM, .004); } tone(55, at, 1.1, .3 * v, 'sine', 38, AU.bS); noiseHit(at, .5, { type: 'lowpass', f: 1800, f2: 200, vol: .22 * v, brown: true }); noiseHit(at, .12, { type: 'bandpass', f: 2600, q: .7, vol: .1 * v }); }
/* piano (parciales algo inarmónicos + el macillo) */
function pianoN(n, at, v = 1, dur = 2.6, dest = AU.bM) { const f = NT(n); for (const [k, a, d] of [[1, .06, 1], [2.003, .028, .7], [3.01, .016, .5], [4.03, .008, .35], [5.06, .004, .25]]) tone(f * k, at, dur * d, a * v, 'sine', null, dest, .003); noiseHit(at, .04, { type: 'bandpass', f: Math.min(5000, f * 4), q: 1.5, vol: .02 * v, dest }); }
function pianoCluster(at, v = 1, base = 28) { for (const d of [0, 1, 3, 6, 7, 10]) pianoN(base + d, at + Math.random() * .02, .7 * v, 2.4, AU.bS); }
/* el gruñido del piano: sierras graves con vibrato ancho */
function growlU(at, dur, v = 1) {
  const ac = AU.ac;
  for (const f0 of [41, 43.6, 61.7]) { const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f0; l.frequency.value = 6 + f0 % 4; lg.gain.value = f0 * .09; l.connect(lg); lg.connect(o.frequency);
    fl.type = 'lowpass'; fl.frequency.setValueAtTime(260, at); fl.frequency.linearRampToValueAtTime(520, at + dur * .5); fl.frequency.linearRampToValueAtTime(240, at + dur); fl.Q.value = 3;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + dur * .3); g.gain.setTargetAtTime(0, at + dur * .8, dur * .1); o.connect(fl); fl.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + dur + 1); l.stop(at + dur + 1); }
  noiseHit(at, dur, { type: 'lowpass', f: 300, vol: .06 * v, atk: dur * .3, brown: true });
}
function chompU(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 1600, q: 2, vol: .2 * v }); thump(at + .01, .8 * v, 70); pianoCluster(at, .8 * v, 26); tone(1200, at, .08, .04 * v, 'square', 300); }
function thunderU(at, v = 1) { noiseHit(at, .3, { type: 'bandpass', f: 2400, f2: 500, q: .6, vol: .1 * v }); noiseHit(at + .05, 3.4, { type: 'lowpass', f: 280, f2: 45, vol: .38 * v, atk: .08, brown: true }); noiseHit(at + .7, 2.6, { type: 'lowpass', f: 170, f2: 40, vol: .22 * v, atk: .5, brown: true }); }
function chimeU(at, n = 50, v = 1) { for (const [k, a, d] of [[1, .085, 4.5], [2.01, .04, 3], [2.76, .032, 2.4], [5.4, .012, 1.3], [.5, .03, 5.5]]) tone(NT(n) * k, at, d, a * v, 'sine', null, AU.bS, .004); }
function tickU(at, hi = true, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: hi ? 3600 : 2600, q: 8, vol: .035 * v }); tone(hi ? 1900 : 1500, at, .03, .01 * v, 'sine'); }
function creakU(at, dur = 1.2, v = 1, f0 = 62) {
  const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, at);
  for (let k = 1; k <= 8; k++) o.frequency.linearRampToValueAtTime(f0 * (1 + .7 * hsh(k, f0) + k / 14), at + k * dur / 8);
  f.type = 'bandpass'; f.frequency.value = 1000; f.Q.value = 5; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .06); g.gain.setValueAtTime(.05 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05);
}
/* el paso de un flan: blando y con rebote */
function squish(at, v = 1) { noiseHit(at, .05, { type: 'lowpass', f: 900, vol: .07 * v, brown: true }); tone(240, at, .07, .03 * v, 'sine', 150); }
function woodStep(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 700, q: 2, vol: .08 * v }); tone(160, at, .08, .05 * v, 'sine', 100); }
function whooU(at, dur = 1.6, v = 1, f0 = 330) {   /* el «uuuuh» de un fantasma */
  const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, at); o.frequency.linearRampToValueAtTime(f0 * 1.5, at + dur * .4); o.frequency.linearRampToValueAtTime(f0 * .8, at + dur);
  l.frequency.value = 5.5; lg.gain.value = f0 * .04; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.045 * v, at + dur * .3); g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(g); g.connect(AU.bV); o.start(at); l.start(at); o.stop(at + dur + .05); l.stop(at + dur + .05);
}
function screamU(at, dur = 1.2, f0 = 700, v = 1) {
  const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); oscW(o, 'pulse'); o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f0 * 1.6, at + .15); o.frequency.exponentialRampToValueAtTime(f0 * 1.1, at + dur);
  l.frequency.value = 14; lg.gain.value = 40; l.connect(lg); lg.connect(o.detune); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.04 * v, at + .03); g.gain.setValueAtTime(.04 * v, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur);
  o.connect(g); g.connect(AU.bV); o.start(at); l.start(at); o.stop(at + dur + .05); l.stop(at + dur + .05);
}
function marbleU(at, v = 1) { tone(3000 + Math.random() * 1500, at, .05, .02 * v, 'sine'); noiseHit(at, .015, { type: 'bandpass', f: 5000, q: 6, vol: .03 * v }); }
function marbleRoll(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 2200, f2: 1400, q: 4, vol: .02 * v, atk: .1 }); }
function jiji(at, v = 1) { for (let k = 0; k < 2; k++) { tone(1320 + k * 180, at + k * .14, .09, .03 * v, 'square', 1600 + k * 180, AU.bV); } }
function clinkU(at, v = 1) { const f = 2600 + Math.random() * 2400; tone(f, at, .18, .022 * v, 'sine'); tone(f * 1.48, at, .08, .01 * v, 'sine'); noiseHit(at, .02, { type: 'highpass', f: 4000, vol: .03 * v }); }
function heartU(at, v = 1) { tone(58, at, .18, .3 * v, 'sine', 42); tone(52, at + .2, .16, .22 * v, 'sine', 40); }
function splashU(at, v = 1) { noiseHit(at, .9, { type: 'lowpass', f: 2200, f2: 400, vol: .25 * v, atk: .01 }); noiseHit(at, .4, { type: 'bandpass', f: 1600, q: .8, vol: .14 * v }); thump(at, .6 * v, 60); for (let k = 0; k < 10; k++) { const a = at + .15 + k * .07 + Math.random() * .05, f = 900 + Math.random() * 1600; tone(f, a, .06, .015 * v, 'sine', f * 1.6); } }
function paddleU(at, v = 1) { noiseHit(at, .2, { type: 'bandpass', f: 900, f2: 500, q: 1.2, vol: .05 * v, atk: .03 }); }
function dripU(at, v = 1) { const f = 1400 + Math.random() * 900; tone(f, at, .07, .018 * v, 'sine', f * .55, AU.bA); }
function bubbleU(at, v = 1) { const f = 300 + Math.random() * 500; tone(f, at, .06, .03 * v, 'sine', f * 2); }
function glugU(at, v = 1) { tone(160, at, .35, .1 * v, 'sine', 70); noiseHit(at, .3, { type: 'lowpass', f: 400, vol: .08 * v, brown: true }); }
function crashU(at, v = 1) { noiseHit(at, 1.6, { type: 'lowpass', f: 5000, f2: 300, vol: .35 * v, atk: .005 }); for (let k = 0; k < 6; k++) thump(at + k * .09 + Math.random() * .04, (.9 - k * .1) * v, 70 + k * 12); pianoCluster(at, 1.1 * v, 24); pianoCluster(at + .05, .7 * v, 48);
  for (let k = 0; k < 5; k++) tone(NT(40 + k * 7), at + .1 + k * .05, 2.2, .02 * v, 'sawtooth', NT(40 + k * 7) * .7); for (let k = 0; k < 18; k++) clinkU(at + .2 + Math.random() * 1.2, .5); }
function vacuumU(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70, at); o.frequency.exponentialRampToValueAtTime(118, at + .8); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .5); g.gain.setValueAtTime(.05 * v, at + dur - .5); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(f); f.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + dur + .05); }
function suckU(at, dur, v = 1) { tone(700, at, dur, .03 * v, 'sine', 2600, AU.bS, dur * .8); noiseHit(at, dur, { type: 'bandpass', f: 800, f2: 4000, q: 2, vol: .08 * v, atk: dur * .7 }); }
function popU(at, v = 1) { tone(900, at, .08, .05 * v, 'sine', 300); noiseHit(at, .04, { type: 'bandpass', f: 1200, q: 2, vol: .06 * v }); }
function pingU(at, v = 1) { tone(2600, at, .3, .03 * v, 'sine'); tone(3900, at, .15, .01 * v, 'sine'); }
function dtmf(at, d) { const R = [697, 770, 852, 941], C = [1209, 1336, 1477], i = '123456789*0#'.indexOf(d); tone(R[i / 3 | 0], at, .12, .025, 'sine', null, AU.bS); tone(C[i % 3], at, .12, .025, 'sine', null, AU.bS); }
function ringback(at) { tone(440, at, 1, .02, 'sine', null, AU.bS, .02); tone(480, at, 1, .02, 'sine', null, AU.bS, .02); }
function kaching(at) { for (const [f, d] of [[2093, .8], [2637, .9], [3136, 1.1]]) tone(f, at + .05, d, .03, 'sine'); noiseHit(at, .1, { type: 'bandpass', f: 1800, q: 2, vol: .08 }); }
function wahU(at, n, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(NT(n), at); o.frequency.linearRampToValueAtTime(NT(n) * .97, at + dur); f.type = 'lowpass'; f.Q.value = 6; f.frequency.setValueAtTime(300, at); f.frequency.linearRampToValueAtTime(1400, at + dur * .4); f.frequency.linearRampToValueAtTime(350, at + dur); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .04); g.gain.setValueAtTime(.06 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(f); f.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .05); }
function crackle(at, v = 1) { noiseHit(at, .012, { type: 'bandpass', f: 1500 + Math.random() * 3000, q: 3, vol: .04 * v }); }
function slideU(at, dur, v = 1) { tone(500, at, dur, .025 * v, 'sine', 1300, AU.bS, dur * .5); noiseHit(at, dur, { type: 'bandpass', f: 1800, f2: 3600, q: 2, vol: .06 * v, atk: dur * .3 }); }
function grateU(at, v = 1) { for (let k = 0; k < 4; k++) { tone(420 + k * 230, at + k * .03, .5, .03 * v, 'square', 380 + k * 200); } noiseHit(at, .2, { type: 'bandpass', f: 2600, q: 3, vol: .1 * v }); }
function slowSweepU(at, down) { noiseHit(at, .7, { type: 'bandpass', f: down ? 3000 : 300, f2: down ? 250 : 3200, q: 1.5, vol: .06, atk: .3, dest: AU.bS }); tone(down ? 420 : 140, at, .8, .04, 'sine', down ? 110 : 520, AU.bS, .3); }
/* la tele: cada nota pasa por su propio filtro de altavoz pequeño (así el corte al saltar sigue funcionando) */
function tvOut() { const f = AU.ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = .55; f.connect(AU.bM); return f; }
/* ---------- temas ---------- */
const VQ = 60 / 84;   // negra del vals
const VALS = [[0, 76, 2], [2, 77, 1], [3, 76, 1], [4, 75, 1], [5, 76, 1], [6, 81, 2], [8, 77, 1], [9, 76, 3], [12, 74, 2], [14, 76, 1], [15, 77, 1], [16, 76, 1], [17, 74, 1], [18, 71, 2], [20, 68, 1], [21, 69, 3]];
const VALS_B = [[45, [57, 60, 64]], [40, [56, 59, 62]], [38, [57, 62, 65]], [45, [57, 60, 64]], [38, [57, 62, 65]], [45, [57, 60, 64]], [40, [56, 59, 62]], [45, [57, 60, 64]]];
/* el vals: compases [b0, b1), vel = tempo relativo, maj = La mayor (amanecer), hum = lo tararea una voz */
function valsEvents(E, t0, bars = 8, o = {}) {
  const q = VQ / (o.vel || 1), up = o.maj ? 1 : 0, v = o.v ?? 1;
  const fixM = n => up && [60, 72, 84].includes(n) ? n + 1 : up && [65, 77].includes(n) ? n + 1 : n;   // Do → Do#, Fa → Fa# en La mayor
  for (let b = 0; b < bars; b++) { const [r, ch] = VALS_B[b % 8], at0 = t0 + b * 3 * q;
    if (!o.noBass) { E.push([at0, at => mboxU(r + 12, at, .55 * v, AU.bM, (hsh(b, 1) - .5) * 30)]); for (const k of [1, 2]) E.push([at0 + k * q, at => { for (const n of ch) mboxU(fixM(n), at, .28 * v, AU.bM, (hsh(b * 3 + k, n) - .5) * 34); }]); }
    for (const [s, n, d] of VALS) { if (Math.floor(s / 3) !== b % 8) continue; const at0n = t0 + (b - b % 8) * 3 * q + s * q;
      if (o.hum) E.push([at0n, at => humU(fixM(n) - 12, at, d * q * .95, v)]); else E.push([at0n, at => mboxU(fixM(n), at, .9 * v, AU.bM, (hsh(s, b) - .5) * 40)]); } }
}
function humU(n, at, dur, v = 1) {   /* Doña Rosaura tararea (triángulo con vibrato lento, en la voz) */
  const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'triangle'; o.frequency.value = NT(n); l.frequency.value = 5; lg.gain.value = 18; l.connect(lg); lg.connect(o.detune);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .12); g.gain.setValueAtTime(.05 * v, at + dur * .75); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bV); o.start(at); l.start(at); o.stop(at + dur + .05); l.stop(at + dur + .05);
}
/* Fermín de puntillas (132): corcheas; FB = bajo de dos compases, FMEL = melodía en corcheas */
const F8 = 60 / 132 / 2;
const FB = [40, 0, 47, 0, 40, 0, 47, 0, 40, 0, 46, 0, 45, 0, 44, 0], FMEL = [[0, 64, 1], [2, 67, 1], [3, 66, 1], [4, 65, 1], [6, 64, 2], [10, 59, 1], [11, 60, 1], [12, 59, 1], [14, 58, 1], [15, 59, 1]];
const FMEL_MAJ = [[0, 64, 1], [2, 68, 1], [3, 69, 1], [4, 71, 2], [6, 76, 2], [8, 73, 1], [9, 71, 1], [10, 69, 1], [11, 68, 1], [12, 69, 4]];
function fermEvents(E, t0, t1, o = {}) {
  const k = o.vel || 1, e = F8 / k, v = o.v ?? 1, mel = o.maj ? FMEL_MAJ : FMEL, bass = o.maj ? [40, 0, 47, 0, 45, 0, 52, 0, 45, 0, 49, 0, 47, 0, 44, 0] : FB;
  for (let i = 0; ; i++) { const at0 = t0 + i * e; if (at0 >= t1) break; const s = i % 16;
    if (bass[s]) E.push([at0, at => bassU(bass[s], at, e * .55, .8 * v)]);
    if (s % 4 === 2) E.push([at0, at => hatU(at, .7 * v)]); if (!o.noDrum && s % 8 === 4) E.push([at0, at => noiseHit(at, .05, { type: 'bandpass', f: 1400, q: 3, vol: .05 * v, dest: AU.bM })]);
    if (i >= (o.melFrom ?? 16)) for (const [ms, n, d] of mel) if (ms === s) E.push([at0, at => leadU(n + 12, at, d * e * .7, .8 * v, 'pulse12')]); }
}
/* ¡Corre! (168): semicorcheas; CHB = raíces por compás, CHM = melodía de dos compases */
const C16 = 60 / 168 / 4;
const CHB = [38, 34, 43, 45], CHM = [[0, 74, 2], [2, 77, 2], [4, 81, 2], [6, 80, 1], [7, 81, 1], [8, 74, 2], [10, 77, 2], [12, 82, 4], [16, 81, 2], [18, 79, 2], [20, 77, 2], [22, 76, 2], [24, 77, 1], [25, 76, 1], [26, 74, 2], [28, 73, 4]];
function chaseEvents(E, t0, t1, o = {}) {
  const v = o.v ?? 1, up = o.up || 0;
  for (let i = 0; ; i++) { const at0 = t0 + i * C16; if (at0 >= t1) break; const s = i % 16, bar = Math.floor(i / 16), r = CHB[bar % 4] + up;
    if (s % 4 === 0) E.push([at0, at => kickU(at, s === 0 ? 1 : .7)]); if (s === 4 || s === 12) E.push([at0, at => snareU(at)]); if (s % 2 === 0) E.push([at0, at => hatU(at, s % 4 ? .5 : .9)]);
    if (s % 2 === 0) E.push([at0, at => bassU(r + (s % 4 === 2 ? 12 : 0), at, C16 * 1.7, v)]);
    if (bar >= (o.melFrom ?? 1)) for (const [ms, n, d] of CHM) if (ms === (i % 32)) E.push([at0, at => leadU(n + up, at, d * C16 * .9, v)]);
    if (s === 0) E.push([at0, at => leadU(r + 24 + 7, at, C16 * 3, .3 * v, 'pulse12')]); }
  E.push([t1, at => stabU([62 + up, 65 + up, 69 + up], at, .45 * v)]);
}
/* el jingle de la tele (Do mayor, 140): «Una noche, un millón» */
const J8 = 60 / 140 / 2, JMEL = [[0, 72, 1], [1, 76, 1], [2, 79, 2], [4, 84, 2], [6, 79, 1], [7, 81, 1], [8, 79, 2], [10, 76, 2], [12, 77, 1], [13, 76, 1], [14, 74, 1], [15, 72, 1], [16, 74, 2], [18, 79, 2], [20, 76, 1], [21, 77, 1], [22, 79, 2], [24, 84, 4], [28, 79, 1], [29, 84, 3]], JB = [48, 45, 41, 43];
function jingleEvents(E, t0, t1, o = {}) {
  const tv = o.tv !== false;
  for (let i = 0; ; i++) { const at0 = t0 + i * J8; if (at0 >= t1) break; const s = i % 32, bar = Math.floor(i / 8);
    E.push([at0, at => bassU(JB[bar % 4] + (i % 2 ? 12 : 0), at, J8 * .8, .7, tv ? tvOut() : AU.bM)]);
    if (i % 4 === 2) E.push([at0, at => noiseHit(at, .06, { type: 'bandpass', f: 2400, q: 1, vol: .06, dest: tv ? tvOut() : AU.bM })]);
    for (const [ms, n, d] of JMEL) if (ms === s) E.push([at0, at => leadU(n, at, d * J8 * .9, 1.1, 'pulse', tv ? tvOut() : AU.bM)]); }
}
/* tiempo físico → tiempo de película en la cámara lenta del sótano */
const real9 = tp => tp <= SL9[0] ? tp : tp < SL9[0] + (SL9[1] - SL9[0]) * SL9[2] ? SL9[0] + (tp - SL9[0]) / SL9[2] : tp - (SL9[0] + (SL9[1] - SL9[0]) * SL9[2]) + SL9[1];
/* pasos: cada cambio de pierna de una ruta (fn(t) → B) en [a, b) */
function stepsOf(E, fn, a, b, f = squish, v = 1) { let last = null; for (let t = a; t < b; t += 1 / 60) { const B = fn(t); if (!B || B.hide || B.swim || !B.f || B.f.legL === undefined) { last = null; continue; } const k = B.f.legL; if (last !== null && k !== last) E.push([t, at => f(at, v)]); last = k; } }
/* galope del piano: dos golpes por zancada (P.gallop sube a ~13–14 rad/s) */
function gallopOf(E, fn, a, b, v = 1) { let last = null; for (let t = a; t < b; t += 1 / 60) { const P = fn(t); if (!P || P.gallop === undefined) { last = null; continue; } const k = Math.floor(P.gallop / PI); if (last !== null && k !== last) E.push([t, at => { thump(at, .45 * v, 58); if (hsh(k, 3) < .5) pianoN(28 + Math.floor(hsh(k, 4) * 12), at, .5 * v, 1.2, AU.bS); }]); last = k; } }
/* ---------- la partitura ---------- */
function filmEvents() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* voz */
  for (const b of FILM.bleeps) at(b.t, a => bleep(a, b));
  /* ===== escena 1 · el piso 4B ===== */
  at(.3, a => { const d = tvOut(); for (const n of [38, 50, 53, 56]) tone(NT(n), a, 8, .03, 'square', null, d, 1.5); });
  for (let t = 1.2; t < 7.8; t += 1.1) at(t, a => pianoN(t % 2.2 < 1.1 ? 62 : 61, a, .5, 1.6, tvOut()));
  at(8.1, a => riserU([50, 53, 56, 59], a, 3.4, .9)); at(8.6, a => creakU(a, 2.2, .5, 55));
  at(11.58, a => { screamU(a, .9, 900, .6); stabU([50, 53, 56], a, .5); });
  at(12.6, a => { screamU(a, 1.1, 620, 1); popU(a + .05, 1); });
  at(13.3, a => cloth(a, .6, .7));
  fermEvents(E, 13.6, 20.9, { v: .7, melFrom: 8 });
  at(21.0, a => paperFlip(a, 1)); at(21.3, a => paperFlip(a, .6));
  for (const [k, n] of [[0, 69], [1, 67], [2, 65], [3, 64], [4.5, 62], [6, 61]]) at(21.6 + k * .62, a => mboxU(n, a, .7, AU.bM, -18));
  at(21.6, a => padU([50, 53, 57], a, 7, 1)); at(26.2, a => padU([46, 50, 53], a, 3.8, .8));
  at(29.8, a => { tone(1000, a, .05, .02, 'square', null, AU.bS); noiseHit(a, .3, { type: 'highpass', f: 3000, vol: .03 }); });
  jingleEvents(E, 30.05, 41.4);
  at(41.5, a => { kaching(a); stabU([60, 64, 67], a, .4); });
  fermEvents(E, 42.2, 46.6, { v: .7, vel: 1.15, melFrom: 0 });
  at(46.8, a => { pianoN(33, a, 1, 3, AU.bS); pianoN(34, a + .01, .8, 3, AU.bS); padU([45, 46], a, 2, .8); });
  at(48.45, a => whoosh(a, .5, .8, 600, 2600)); at(49.35, a => thump(a, .4, 120));
  for (const [k, d] of [[0, '5'], [1, '5'], [2, '5'], [3, '0'], [4, '1'], [5, '9']]) at(48.2 + k * .17, a => dtmf(a, d));
  at(49.25, a => ringback(a)); at(49.75, a => tone(800, a, .04, .02, 'square'));
  fermEvents(E, 50.2, 52.8, { v: .55, vel: .8, noDrum: true, melFrom: 99 });
  at(53.45, a => { stabU([38, 50, 57, 62, 65], a, 1.2); thunderU(a + .05, 1.2); });
  /* ===== escena 2 · la colina ===== */
  for (const t of S2_FLASH) at(t + .25, a => thunderU(a, t === 115.55 ? .7 : 1));
  valsEvents(E, 57.3, 8, { v: .8 });
  at(74.2, a => padU([45, 52, 57], a, 6, .7)); at(74.4, a => tickU(a, true, .8));
  for (let k = 0; k < 28; k++) at(76 + k * .6, a => tickU(a, k % 2 === 0, .45));   // el reloj de Severino
  for (const [k, n] of [[0, 69], [1, 72], [2, 76], [3, 74], [4, 72], [6, 71], [7, 69], [8, 68], [10, 69]]) at(77.6 + k * .45, a => pizzU(n, a, .8));
  for (const [k, n] of [[0, 64], [1, 63], [2, 64], [3, 69], [5, 68], [6, 67], [7, 66], [8, 65]]) at(85.2 + k * .4, a => pizzU(n, a, .9));
  at(88.65, a => stabU([46, 50, 53], a, .5)); at(93.6, a => { pizzU(57, a, 1); pizzU(64, a + .3, 1); pizzU(57, a + .6, .7); });
  at(96.4, a => { paperFlip(a, .6); }); at(100.4, a => creakU(a, 2.4, .9, 48));   // la verja
  at(101, a => riserU([45, 46, 52], a, 9, .6)); at(110.4, a => riserU([45, 46, 52, 53], a, 5, .8));
  at(111.0, a => creakU(a, 1.4, 1, 52)); at(115.45, a => { doorSlam(a, 1.4); frameRattle(a + .02, .8, 8); }); at(115.6, a => stabU([33, 45, 46], a, .5));
  stepsOf(E, ferS2, 74, 115, squish, .7);
  /* ===== escena 3 · el vestíbulo ===== */
  for (let k = 0; k < 12; k++) at(118.8 + k * 1.3, a => chimeU(a, 50, .8));
  for (let t = 119; t < 163; t += 1) at(t, a => tickU(a, Math.round(t) % 2 === 0, .5));
  at(119.6, a => tone(1200, a, .04, .03, 'square'));   // clic de la linterna
  for (const t of S3_FLASH) at(t + .3, a => thunderU(a, .8));
  for (const t of [124.5, 131.6, 135.2]) at(t, a => creakU(a, .9, .5, 70 + t % 9));
  at(130, a => padU([45, 48, 51], a, 7, .7));
  at(137.1, a => whooU(a, 2.4, 1, 300));
  valsEvents(E, 137.7, 3, { hum: true, vel: .9, v: .9, noBass: true });
  at(137.5, a => padU([45, 52], a, 7, .8));
  at(144.8, a => riserU([45, 46, 51, 52], a, 4, 1));
  at(148.8, a => { stabU([45, 48, 51, 54], a, 1); screamU(a + .1, 1.6, 640, 1); });
  chaseEvents(E, 150.4, 156.1, { v: .8, melFrom: 0 });
  at(151.8, a => creakU(a, .8, .7, 66)); at(156.4, a => { doorSlam(a, 1.2); frameRattle(a, .6, 6); });
  for (let k = 0; k < 6; k++) at(157.6 + k * .9, a => heartU(a, .6 - k * .07));
  stepsOf(E, ferS3, 119, 156, squish, .8);
  /* ===== escena 4 · la biblioteca ===== */
  for (let t = 165; t < 213; t += .07 + hsh(t, 9) * .35) at(t, a => crackle(a, .7));
  at(165.9, a => doorSlam(a, .6)); stepsOf(E, ferS4, 165, 213, squish, .7);
  at(169.4, a => cloth(a, .8, 1));
  at(170, a => padU([40, 47, 52], a, 10, .7)); at(172.2, a => { paperFlip(a, 1); paperFlip(a + .4, .6); });
  for (let k = 0; k < 6; k++) at(174.5 + k * 1.1, a => pizzU([52, 55, 52, 51, 52, 47][k], a, .6));
  at(180.2, a => whooU(a, 1.4, .8, 260)); at(180.5, a => pizzU(64, a, .9)); at(182.2, a => pizzU(63, a, .9));
  at(178, a => riserU([40, 46, 47], a, 8, .7));
  at(186.6, a => { pingU(a, 1); pingU(a + .12, .7); });   // la idea
  at(188, a => { cloth(a, .7, 1.2); whoosh(a, .6, .9, 500, 2400); });
  at(189.5, a => { stabU([52, 55, 58, 61], a, 1); whooU(a, 1.6, 1.4, 420); });
  at(189.7, a => popU(a, .8)); at(190.4, a => pingU(a, .6)); at(190.9, a => pingU(a, .4)); at(191.25, a => pingU(a, .25));   // el monóculo
  at(191.5, a => screamU(a, 1.6, 300, .8)); at(193.2, a => whoosh(a, 1.2, 1, 1600, 300));
  fermEvents(E, 197.4, 204.8, { maj: true, v: .7, melFrom: 8 });
  at(204.8, a => { leadU(76, a, .3, .8); leadU(81, a + .3, .6, .8); });
  at(210, a => creakU(a, .9, .6, 64));
  /* ===== escena 5 · la galería ===== */
  at(215.2, a => creakU(a, .8, .5, 70)); at(216.9, a => doorSlam(a, .5)); stepsOf(E, ferS5, 215, 262, squish, .7);
  at(217, a => padU([43, 50, 55], a, 9, .6));
  at(224, a => { creakU(a, .5, .5, 140); tone(2200, a, .4, .02, 'square', 1700); });   // la armadura mira
  for (const [t0] of S5_MARBLES) { at(t0, a => marbleU(a, 1.2)); at(t0 + .05, a => marbleRoll(a, 2, 1)); for (let k = 1; k < 6; k++) at(t0 + k * k * .09, a => marbleU(a, 1 - k * .15)); }
  at(225.6, a => stabU([55, 58, 61], a, .4));
  at(229.4, a => whooU(a, 1.6, .7, 520));
  for (const t of [231, 232.4, 233.2, 240.4, 241.7, 242.5]) at(t, a => jiji(a, 1));
  /* la canción de Pituca: el vals en caja de música, dos veces más rápido y una octava arriba */
  { const q = VQ / 1.6; for (let r = 0; r < 2; r++) for (const [s, n, d] of VALS.slice(0, 10)) at(230.8 + r * 7.4 + s * q, a => mboxU(n + 12, a, .55, AU.bM, (hsh(s, r) - .5) * 30)); }
  at(235.5, a => whoosh(a, .5, .8, 600, 2600)); at(236.4, a => creakU(a, .6, .6, 80)); at(237.9, a => thump(a, .3, 120));
  for (let k = 0; k < 9; k++) at(238 + k * .7, a => heartU(a, .55));
  at(244.8, a => creakU(a, .5, .9, 90)); at(245.6, a => stabU([57, 60, 63, 66], a, .9));
  at(246.9, a => { tone(400, a, .05, .03, 'square'); vacuumU(a, 9.6, 1); });
  at(247.3, a => suckU(a, 3.9, 1.2)); at(251.2, a => { popU(a, 1.4); thump(a, .7, 90); });
  fermEvents(E, 252.6, 258.4, { maj: true, v: .75, melFrom: 0 });
  at(259.5, a => creakU(a, .8, .6, 60));
  /* ===== escena 6 · la persecución ===== */
  chaseEvents(E, 262.2, 276.4, { v: .95, melFrom: 1 });
  at(263.6, a => whooU(a, 1.2, .9, 330)); at(264.2, a => whooU(a, 1.2, .9, 220));
  stepsOf(E, ferS6a, 262, 265.2, squish, .8); stepsOf(E, ferS6a, 270.2, 274, squish, .8);
  for (let t = 265.2; t < 270.2; t += .12 + hsh(t, 2) * .1) at(t, a => clinkU(a, .9)); stepsOf(E, ferS6a, 265.2, 270.2, woodStep, .7);
  at(277.2, a => creakU(a, .7, .5, 64)); at(278.6, a => doorSlam(a, .4)); stepsOf(E, ferS6b, 277, 280, squish, .8); at(279.4, a => cloth(a, .5, .8));
  for (let t = 279.8; t < 291; t += .78) at(t, a => heartU(a, .7));
  for (let t = 277.5; t < 292; t += 2.4) at(t, a => creakU(a, .7, .25, 90));   // la mecedora
  at(280.6, a => whooU(a, 1.8, .6, 330)); at(281.2, a => whooU(a, 1.8, .6, 220)); at(279.8, a => padU([38, 44, 49], a, 11, .7));
  at(289, a => whoosh(a, 1.4, .6, 1400, 300)); at(291.3, a => padU([50, 57, 62], a, 3, .6));
  /* ===== escena 7 · el salón de música ===== */
  at(292.6, a => creakU(a, .7, .4, 66)); at(293.6, a => doorSlam(a, .3)); stepsOf(E, ferS7, 292, 297.6, squish, .5);
  for (let t = 293; t < 312.4; t += 1) at(t, a => tickU(a, Math.round(t) % 2 === 0, .4));
  at(298.2, a => woodStep(a, .8)); at(300, a => padU([50, 57, 60, 64], a, 8, .55));
  at(305, a => { paperFlip(a, .8); paperFlip(a + .5, .5); });
  at(309.3, a => pianoN(88, a, 1.1, 3));
  at(312.4, a => { creakU(a, 1.1, .8, 40); growlU(a + .3, 2.6, .6); });
  at(313.0, a => { popU(a, .4); popU(a + .1, .4); });
  at(313.4, a => riserU([33, 34, 40, 41], a, 10, .9));
  at(317.8, a => { growlU(a, 5.6, 1); pianoCluster(a, .5, 30); });
  at(323.45, a => { chompU(a, 1.3); stabU([38, 41, 44, 47], a, 1); });
  at(324.4, a => thump(a, .6, 90)); stepsOf(E, ferS7, 325, 330, squish, .8);
  chaseEvents(E, 325.0, 350.0, { v: 1, melFrom: 0, up: 2 });
  gallopOf(E, pianoS7, 325, 331, .9);
  at(327.4, a => doorSlam(a, .5));
  /* ===== escena 8 · la escalera ===== */
  at(335.8, a => doorSlam(a, .4)); stepsOf(E, ferS8, 335, 336.6, squish, .8);
  at(336.6, a => slideU(a, 3.5, 1)); at(338.05, a => thunderU(a, .9)); gallopOf(E, pianoS8, 338, 350, 1);
  at(340.1, a => { thump(a, .5, 100); squish(a + .08, 1); }); stepsOf(E, ferS8, 340.2, 347.2, squish, .8);
  at(345.6, a => creakU(a, .5, .7, 70));
  at(350.1, a => { crashU(a, 1.2); stabU([26, 38, 41, 44], a, .8); }); at(350.4, a => thunderU(a, .8));
  /* ===== escena 9 · el sótano ===== */
  at(352.05, a => creakU(a, 1, .6, 50)); stepsOf(E, ferS9, 352.6, 356, woodStep, .8);
  for (let t = 352; t < 392; t += .6 + hsh(t, 5) * 1.7) at(t, a => dripU(a, .9));
  at(356.5, a => padU([40, 43, 47], a, 8, .7)); at(362, a => riserU([40, 41, 46], a, 2, .5));
  at(364.0, a => { doorSlam(a, 1.5); thunderU(a + .05, .9); growlU(a + .3, 2.4, 1); });
  for (let k = 0; k < 8; k++) at(365 + k * .7, a => { thump(a, .7, 60); pianoN(29 + k, a, .5, 1.4, AU.bS); });
  at(364.6, a => riserU([28, 34, 40, 41, 46], a, 6.8, 1));
  at(371.42, a => { chompU(a, 1.4); slowSweepU(a, true); });
  at(real9(JUMP.t0 + JUMP.d) - .05, a => { splashU(a, 1.3); stabU([33, 45, 52], a, .4); });
  at(real9(JUMP.t0 + .2 + 1.6), a => { splashU(a, 1.8); thump(a, 1, 45); });
  at(SL9[1] - .35, a => slowSweepU(a, false));
  for (let t = 377; t < 382; t += .14 + hsh(t, 3) * .2) at(t, a => bubbleU(a, .9)); for (const t of [377.4, 378.6, 380.2]) at(t, a => glugU(a, 1));
  at(381.4, a => { const f = AU.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; f.connect(AU.bM); pianoN(88, a, 1.3, 3.4, f); });
  valsEvents(E, 383.4, 4, { maj: true, vel: .8, v: .55 });
  for (let t = 386.8; t < 390; t += .55) at(t, a => paddleU(a, 1)); at(390.2, a => splashU(a, .4)); for (let k = 0; k < 3; k++) at(390.3 + k * .38, a => woodStep(a, .8));
  at(391.2, a => grateU(a, .6));
  /* ===== escena 10 · amanecer ===== */
  for (let k = 0; k < 6; k++) at(392.6 + k * .95, a => chimeU(a, 45, 1));
  for (let t = 393; t < 420; t += .9 + hsh(t, 4) * 2) at(t, a => chirp(a, 1));
  at(393.35, a => { grateU(a, 1.1); popU(a, .8); }); at(394.25, a => squish(a, 1.4)); at(395.5, a => grateU(a, .5));
  at(395, a => { for (let k = 0; k < 10; k++) tone(1200 + k * 40, a + k * .05, .04, .012, 'square'); });   // tiembla
  jingleEvents(E, 397.4, 400.9, { tv: false });
  at(401, a => { screamU(a, 2.6, 640, 1.1); whoosh(a + .2, .5, 1, 600, 2600); });
  chaseEvents(E, 401.2, 406.4, { v: .9, melFrom: 0, up: 5 }); stepsOf(E, ferS10, 399.8, 406.4, squish, .9);
  for (const [k, n] of [[0, 55], [1, 54], [2, 53], [3, 52]]) at(406.9 + k * .45, a => wahU(n, a, k === 3 ? 1.4 : .42, .9));
  valsEvents(E, 409.2, 4, { maj: true, v: .8 });
  /* ===== fin ===== */
  fermEvents(E, 420.4, 428.6, { maj: true, v: .8, melFrom: 0 });
  at(428.7, a => { for (const n of [57, 61, 64, 69]) mboxU(n, a, .8); padU([45, 52, 57, 61], a, 3.6, 1); });
  return E;
}
function filmAudioInit() {
  auBed('rain', AU.white, 'highpass', 2400, .4); auBed('rainLow', AU.brown, 'lowpass', 520, .5); auBed('rainIn', AU.brown, 'bandpass', 900, .6); auBed('wind', AU.white, 'bandpass', 520, 1.6);
  auBed('room', AU.brown, 'lowpass', 160, .6); auBed('city', AU.brown, 'bandpass', 380, .7); auBed('tv', AU.white, 'bandpass', 3000, 1.2); auBed('hiss', AU.white, 'highpass', 7000, .5);
  auBed('fire', AU.brown, 'bandpass', 600, .8); auBed('water', AU.brown, 'bandpass', 300, .9); auBed('vac', AU.white, 'bandpass', 1400, 2);
}
function filmBeds(t, n) {
  const s1 = t < S1.END, s2 = t >= S1.END && t < S2.END, inside = t >= S3.A && t < S9.A, sot = t >= S9.A && t < S10.A, dawn = t >= S10.A && t < S11.A;
  bedSet('hiss', .004, n);
  bedSet('room', s1 ? .05 : inside ? .05 : sot ? .04 : 0, n); bedSet('city', s1 ? .02 : 0, n); bedSet('tv', s1 && t < 48.4 && t < 53.4 ? .006 : 0, n);
  bedSet('rain', s2 ? .03 : 0, n); bedSet('rainLow', s2 ? .035 : s1 ? .012 : 0, n);
  bedSet('rainIn', s1 ? .02 : inside ? .025 : sot ? .012 * (1 - seg(t, 380, 386)) : 0, n);
  bedSet('wind', s2 ? .022 + .01 * Math.sin(t * .4) : inside ? .01 : dawn ? .006 : 0, n);
  if (AU.bedL.wind) AU.bedL.wind.fl.frequency.setTargetAtTime(420 + 260 * Math.sin(t * .31) + 120 * Math.sin(t * .87), n, .5);
  bedSet('fire', t > S4.A && t < S4.END ? .05 : 0, n);
  bedSet('water', sot ? .05 : 0, n);
  const vac = t > 246.9 && t < 256.5; bedSet('vac', vac ? .05 + .06 * seg(t, 247.3, 251.2) * (t < 251.2 ? 1 : 0) : 0, n, .15);
  if (AU.bedL.vac) AU.bedL.vac.fl.frequency.setTargetAtTime(1200 + 2600 * seg(t, 247.3, 251.2) * (t < 251.2 ? 1 : 0), n, .2);
  AU.sfx.gain.setTargetAtTime(1 - .45 * slow9(t), n, .1); AU.mus.gain.setTargetAtTime(.8 * (1 - .5 * slow9(t)), n, .1);
}
