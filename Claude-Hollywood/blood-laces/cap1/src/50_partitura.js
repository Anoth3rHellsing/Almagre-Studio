/* =====================================================================
   BLOOD LACES · CAPÍTULO 1 · LA PARTITURA Y EL SONIDO (todo sintetizado)
   Temas: Dot (caja de música, la menor, lento; en la mayor solo cuando decide) · Hank (guitarra con slide y
   armónica, re mayor) · Lisa (pop alegre que siempre suena desde otra habitación, filtrado por las paredes) ·
   la radio del coche (phonk: cencerro, 808 saturado, platillos en tresillos).
   Foley: viento, hojas, patos, la ventana que tiembla, pasos en madera y en mármol, el reloj de pie, el cisne que
   gotea, globos (inflar y reventar), timbre, cerilla, portazo, motor, teclas, salpicón. El congelado es silencio.
   ===================================================================== */
/* ---------- instrumentos ---------- */
function cajita(n, at, v = 1, dest) {   /* caja de música: campana FM */
  const ac = AU.ac, f = NT(n), g = ac.createGain(), end = at + 2.8, c = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain();
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07 * v, at + .004); g.gain.setTargetAtTime(0, at + .02, .6);
  c.type = 'sine'; c.frequency.value = f; m.frequency.value = f * 3.5; mg.gain.setValueAtTime(f * 1.1, at); mg.gain.setTargetAtTime(f * .08, at, .14); m.connect(mg); mg.connect(c.frequency);
  c.connect(g); g.connect(dest || AU.bM); c.start(at); m.start(at); c.stop(end); m.stop(end);
}
function piano(n, at, dur = 2, v = 1) {
  const ac = AU.ac, f = NT(n), g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 6, at); lp.frequency.exponentialRampToValueAtTime(f * 1.5, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .006); g.gain.setTargetAtTime(0, at + .01, dur * .38);
  for (const [k, a, ty] of [[1, 1, 'triangle'], [2, .35, 'sine'], [3, .12, 'sine']]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = ty; o.frequency.value = f * k; o.detune.value = (k - 1) * 3; og.gain.value = a; o.connect(og); og.connect(lp); o.start(at); o.stop(at + dur * 2.4); }
  lp.connect(g); g.connect(AU.bM);
}
function cuerdas(ns, at, dur, v = 1) {   /* colchón de cuerdas: sierras desafinadas y filtradas */
  const ac = AU.ac; for (const n of ns) for (const dt of [-7, 7]) { const o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = NT(n); o.detune.value = dt; lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = .4;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.006 * v, at + dur * .35); g.gain.setValueAtTime(.006 * v, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(lp); lp.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .1); }
}
function slide(n, at, dur, v = 1) {   /* guitarra con slide: entra desde abajo y vibra */
  const ac = AU.ac, f = NT(n), o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(), vib = ac.createOscillator(), vg = ac.createGain();
  o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.setValueAtTime(f * .94, at); o.frequency.exponentialRampToValueAtTime(f, at + .12); o2.frequency.setValueAtTime(f * 2 * .94, at); o2.frequency.exponentialRampToValueAtTime(f * 2, at + .12);
  vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(f * .012, at + dur * .5); vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 5, at); lp.frequency.exponentialRampToValueAtTime(f * 2, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.035 * v, at + .02); g.gain.setTargetAtTime(0, at + dur * .6, dur * .3);
  const og = ac.createGain(); og.gain.value = .5; o2.connect(og); o.connect(lp); og.connect(lp); lp.connect(g); g.connect(AU.bM); for (const q of [o, o2, vib]) { q.start(at); q.stop(at + dur * 1.8); }
}
function armonica(n, at, dur, v = 1) {
  const ac = AU.ac, f = NT(n), o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(), vib = ac.createOscillator(), vg = ac.createGain();
  oscW(o, 'pulse'); o.frequency.value = f; vib.frequency.value = 6; vg.gain.value = f * .01; vib.connect(vg); vg.connect(o.frequency); bp.type = 'bandpass'; bp.frequency.value = f * 2.2; bp.Q.value = .9;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.03 * v, at + .08); g.gain.setValueAtTime(.03 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(bp); bp.connect(g); g.connect(AU.bM); o.start(at); vib.start(at); o.stop(at + dur + .05); vib.stop(at + dur + .05);
}
/* el pop de Lisa, oído a través de las paredes: cada nota pasa por un paso bajo (k = cuánto se oye) */
function popNote(n, at, dur, k, type = 'square', v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(); oscW(o, type); o.frequency.value = NT(n); lp.type = 'lowpass'; lp.frequency.value = 380 + 2400 * k * k; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.018 * v * (.45 + .55 * k), at + .005); g.gain.setTargetAtTime(0, at + dur * .6, .05); o.connect(lp); lp.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + dur + .2); }
function popKick(at, k) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(130, at); o.frequency.exponentialRampToValueAtTime(48, at + .12); g.gain.setValueAtTime(.12 * (.5 + .5 * k), at); g.gain.exponentialRampToValueAtTime(.001, at + .2); o.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + .25); }
/* phonk */
function cencerro(n, at, v = 1) { const ac = AU.ac, g = ac.createGain(), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = NT(n) * 1.5; bp.Q.value = 3; for (const k of [1, 1.48]) { const o = ac.createOscillator(); o.type = 'square'; o.frequency.value = NT(n) * k; o.connect(bp); o.start(at); o.stop(at + .35); } g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .002); g.gain.exponentialRampToValueAtTime(.001, at + .3); bp.connect(g); g.connect(AU.bM); }
let SAT = null;
function k808(at, n = 33, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), sat = ac.createWaveShaper(), sg = ac.createGain(); if (!SAT) { SAT = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; SAT[i] = Math.tanh(x * 3.2); } } sat.curve = SAT; sg.gain.value = .5;   /* saturación propia de cada golpe (una compartida acumulaba conexiones) */
  o.frequency.setValueAtTime(NT(n) * 3, at); o.frequency.exponentialRampToValueAtTime(NT(n), at + .08); g.gain.setValueAtTime(.32 * v, at); g.gain.setTargetAtTime(0, at + .1, .32); o.connect(g); g.connect(sat); sat.connect(sg); sg.connect(AU.bM); o.start(at); o.stop(at + 1.4); }
function hat(at, v = 1) { noiseHit(at, .03, { type: 'highpass', f: 8000, vol: .03 * v, dest: AU.bM }); }
function clap(at, v = 1) { for (let k = 0; k < 3; k++) noiseHit(at + k * .012, .09, { type: 'bandpass', f: 1500, q: 1.2, vol: .05 * v, dest: AU.bM }); }
/* foley propio */
function marbleStep(at, v = 1) { noiseHit(at, .04, { type: 'bandpass', f: 2600, q: 3, vol: .05 * v }); tone(380, at, .06, .02 * v, 'triangle'); }
function heavyStep(at, v = 1) { noiseHit(at, .05, { type: 'bandpass', f: 900, q: 2, vol: .08 * v }); tone(110, at, .08, .05 * v, 'sine'); }
function tick(at, v = 1) { noiseHit(at, .015, { type: 'bandpass', f: 4200, q: 6, vol: .05 * v }); tone(1800, at, .02, .01 * v, 'sine'); }
function drip(at, v = 1) { tone(1400, at, .09, .03 * v, 'sine', 2400); }
function balloonPop(at, v = 1) { noiseHit(at, .18, { type: 'highpass', f: 900, vol: .45 * v, atk: .001 }); tone(160, at, .12, .2 * v, 'sine', 60); }
function balloonFill(at, dur) { noiseHit(at, dur, { type: 'bandpass', f: 500, f2: 1600, q: 2, vol: .025, atk: dur * .5 }); }
function dingDong(at, v = 1) { cajita(76, at, 1.4 * v, AU.bS); cajita(72, at + .55, 1.4 * v, AU.bS); }
function match(at) { noiseHit(at, .12, { type: 'highpass', f: 3000, vol: .12 }); noiseHit(at + .08, .5, { type: 'bandpass', f: 700, q: .7, vol: .04, atk: .05 }); }
function heartbeat(at, v = 1) { tone(52, at, .18, .3 * v, 'sine', 40); tone(48, at + .26, .2, .22 * v, 'sine', 38); }
function engineStart(at) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(30, at); o.frequency.linearRampToValueAtTime(55, at + .6); o.frequency.linearRampToValueAtTime(90, at + 1.0); o.frequency.linearRampToValueAtTime(42, at + 2.2); lp.type = 'lowpass'; lp.frequency.value = 400; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12, at + .3); g.gain.setTargetAtTime(.0, at + 2.4, .4); o.connect(lp); lp.connect(g); g.connect(AU.bS); o.start(at); o.stop(at + 4); for (let k = 0; k < 4; k++) noiseHit(at + k * .09, .06, { type: 'bandpass', f: 200, q: 2, vol: .08 }); }
function keyTap(at) { noiseHit(at, .02, { type: 'bandpass', f: 3400, q: 4, vol: .03 }); }
function splash(at) { noiseHit(at, .8, { type: 'lowpass', f: 1600, f2: 300, vol: .25, atk: .01 }); noiseHit(at + .05, 1.2, { type: 'bandpass', f: 3000, q: .6, vol: .06, atk: .1 }); tone(120, at, .3, .1, 'sine', 50); }
function quack(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(420, at); o.frequency.exponentialRampToValueAtTime(260, at + .15); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 3; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .01); g.gain.setTargetAtTime(0, at + .1, .04); o.connect(bp); bp.connect(g); g.connect(AU.bA); o.start(at); o.stop(at + .3); }
function vibrate(at) { for (let k = 0; k < 2; k++) tone(170, at + k * .35, .25, .05, 'square', 160); }
function laughMuffled(at) { for (let k = 0; k < 7; k++) { const f = 520 + Math.sin(k * 1.7) * 90; popNote(72 + (k % 3), at + k * .13, .1, .25, 'triangle', 1.6); } for (let k = 0; k < 5; k++) popNote(77 - k, at + 1.1 + k * .12, .1, .2, 'triangle', 1.3); }
/* ---------- temas ---------- */
const TH_DOT = [[0, 69, 1], [1, 72, 1], [2, 76, 1.5], [3.5, 74, .5], [4, 72, 1], [5, 71, 1], [6, 69, 2], [8, 67, 1], [9, 69, 1], [10, 71, 1], [11, 72, 1], [12, 71, 2], [14, 64, 2]];
const TH_DOTM = TH_DOT.map(([b, n, d]) => [b, [72, 76].includes(n) ? n + 1 : n === 67 ? 68 : n, d]);   // la mayor (do# y sol#)
const TH_HANK = [[0, 62, 1.5], [1.5, 69, .5], [2, 71, 1], [3, 66, 1], [4, 67, 1.5], [5.5, 62, .5], [6, 67, 1], [7, 69, 2]];
const POP_CH = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]];   // do · sol · lam · fa
const POP_MEL = [[0, 76, .5], [.5, 79, .5], [1, 81, 1], [2, 79, .5], [2.5, 76, .5], [3, 74, 1]];
function filmEvents() {
  const E = [], add = (t, f) => E.push([t, f]);
  /* prólogo: grillos de verano (lecho) y el tema de Dot muy lento en la caja de música */
  { const q = 60 / 54; TH_DOT.forEach(([b, n]) => add(2 + b * q, at => cajita(n, at, .8))); add(19, at => { piano(45, at, 6, 1.1); piano(57, at, 6, .7); piano(64, at, 6, .5); }); add(23, at => cajita(81, at, .7)); }
  /* Lakeview al amanecer: piano y cuerdas con el tema */
  { const q = 60 / 66; TH_DOT.forEach(([b, n, d]) => add(30 + b * q, at => piano(n - 12, at, d * q * 1.6, .8))); add(29, at => cuerdas([45, 57, 64], at, 12)); add(41, at => cuerdas([41, 57, 65], at, 9)); }
  /* la habitación: notas sueltas de piano; los pasos de Karl; la luz; el teléfono; vestirse */
  for (const [t, n] of [[52, 69], [56, 64], [61, 65], [66.5, 64], [80, 69], [86, 72], [89, 71], [99, 69], [104, 67], [110, 64]]) add(t, at => piano(n, at, 3.5, .8));
  add(BT.KARL0, at => { noiseHit(at, .02, { type: 'bandpass', f: 2800, q: 5, vol: .06 }); tone(900, at, .03, .02, 'square'); });
  for (let k = 0; k < 6; k++) add(BT.KARL0 + .8 + k * .42, at => heavyStep(at, .8)); for (let k = 0; k < 8; k++) add(BT.KARL1 - 2.8 + k * .42, at => heavyStep(at, .7 - k * .07));
  for (const t of [58.5, 73, 88, 101]) add(t, at => frameRattle(at, .5, 6));
  add(RM.SIT, at => cloth(at, .8, .8)); add(RM.PHONE0 + .3, at => keyTap(at)); add(RM.UP + .2, at => cloth(at, .6, .7)); add(RM.CUT0, at => cloth(at, 1, .6));
  for (let k = 0; k < 6; k++) add(RM.LACE0 + 1.3 + k * .9, at => cloth(at, .2, .4));
  /* el pop de Lisa desde la cocina: de la escalera a la puerta (se oye más cuanto más cerca) */
  const popK = t => t < 150 ? .15 + .25 * segT(t, 118, 150) : t < 215 ? .55 : t < 305 ? .5 : t < 336 ? .22 : t < BT.FREEZE0 ? .3 : .2;
  const popOn = t => (t >= 118 && t < BT.FREEZE0) || (t >= MS.LAUGH + 1 && t < 470) || (t >= 501 && t < BT.OUT1) || (t >= BT.CLOSE0 && t < 594);
  { const B = 60 / 116; for (let t = 118; t < BT.END; t += B) { if (!popOn(t)) continue; const bar = Math.floor((t - 118) / (B * 4)), beat = Math.round((t - 118) / B) % 4, k = popK(t), ch = POP_CH[bar % 4];
      add(t, at => popKick(at, k)); if (beat % 2) add(t, at => noiseHit(at, .08, { type: 'bandpass', f: 400 + 1600 * k, q: 1, vol: .03 * k, dest: AU.bM }));
      for (const n of ch) add(t + B * .5, at => popNote(n, at, B * .4, k, 'square', .55)); add(t, at => popNote(ch[0] - 24, at, B * .8, k, 'triangle', 1.3));
      if (beat === 0 && bar % 2 === 0) POP_MEL.forEach(([b, n, d]) => add(t + b * B, at => popNote(n, at, d * B * .9, k, 'pulse', .8))); } }
  /* pasos en el mármol */
  const steps = (t0, t1, per, v = 1) => { for (let t = t0; t < t1; t += per) add(t, at => marbleStep(at, v)); };
  steps(119.5, 149.5, .5, .6); steps(149.5, 163, .34, .7); steps(206, 214.5, .34, .6); steps(228.4, 234, .34, .6); steps(237, 243, .34, .6); steps(251, 256, .34, .6); steps(305, 312, .38, .5); steps(336.5, 344.5, .34, .7); steps(501, MS.EXIT, .4, .8);
  for (let t = 239; t < 244; t += .42) add(t, at => heavyStep(at, .6)); for (let t = 247.5; t < 253; t += .42) add(t, at => heavyStep(at, .5));
  for (let t = MS.CALL + .6; t < 299; t += .22) add(t, at => marbleStep(at, .45)); for (let t = BT.CLOSE0 + .8; t < 592; t += .4) add(t, at => marbleStep(at, .5));
  /* el comedor: cubiertos, platos */
  for (let t = 160; t < 214; t += 2.1 + (t % 1.3)) add(t, at => { tone(3200 + (t * 97 % 600), at, .12, .015, 'sine'); tone(4700, at, .05, .008, 'sine'); });
  /* el reloj de pie y el cisne que gotea (se oyen cuando la fiesta calla) */
  for (let t = 305; t < BT.FREEZE0; t += 1) add(t, at => tick(at, t < 336 ? 1 : .5));
  for (let t = 160; t < BT.FREEZE0; t += 1.7) add(t, at => drip(at, t > 305 ? 1 : .4));
  /* montaje: inflar, reventar, timbres de entregas, sillas */
  add(215.5, at => balloonFill(at, 2.2)); add(218.4, at => balloonFill(at, 2.0)); add(221, at => balloonFill(at, 2.0)); add(MS.POP1, at => balloonPop(at, 1));
  add(232, at => dingDong(at, .5)); add(247.5, at => dingDong(at, .45)); add(259, at => dingDong(at, .4));
  for (const t of [234.2, 236, 243.6]) add(t, at => noiseHit(at, .35, { type: 'bandpass', f: 700, f2: 300, q: 2, vol: .05 }));
  /* el pastel: el tema de Dot, solo, en la caja de música */
  { const q = 60 / 50; TH_DOT.slice(0, 7).forEach(([b, n]) => add(313 + b * q, at => cajita(n, at, .7))); }
  /* la puerta: el timbre, el viento que entra, la cerilla */
  add(MS.BELL, at => dingDong(at, .7)); add(MS.OPEN, at => creak(at, 1)); add(MS.LIGHT, at => match(at));
  add(MS.NOTE0 + .3, at => paperFlip(at, .8)); { const q = 60 / 60; TH_DOT.slice(0, 7).forEach(([b, n]) => add(MS.NOTE0 + .8 + b * q * .9, at => cajita(n + 12, at, .5))); }
  /* congelado: el latido, la llama */
  for (let t = BT.FREEZE0 + .4; t < BT.FLASH0; t += 1.15) add(t, at => heartbeat(at, .9));
  add(BT.FREEZE0, at => { tone(55, at, 30, .06, 'sine'); tone(82.4, at, 30, .03, 'sine'); });
  /* Marina: el tema de Hank */
  { const q = 60 / 76; for (const off of [407, 407 + 9 * q, 407 + 18 * q]) TH_HANK.forEach(([b, n, d]) => add(off + b * q, at => slide(n - 12, at, d * q * 1.3, .9))); add(420, at => { for (const [b, n] of [[0, 74], [1, 78], [2, 81], [4, 79], [5, 78], [6, 74]]) armonica(n - 12, at + b * .6, .55, .8); }); add(408, at => cuerdas([50, 57, 62, 66], at, 26, .9)); }
  /* de rodillas: piano muy lento; la risa de arriba; el tiempo vuelve */
  { const q = 60 / 46; TH_DOT.forEach(([b, n, d]) => add(438 + b * q, at => piano(n - 12, at, d * q * 2, .7))); add(437, at => cuerdas([45, 52, 60], at, 24, .7)); }
  add(MS.LAUGH, at => laughMuffled(at));
  /* la decisión: soplar; el tema en la mayor; el nudo */
  add(MS.BLOW, at => noiseHit(at, 1.0, { type: 'bandpass', f: 900, q: .5, vol: .08, atk: .2 }));
  { const q = 60 / 72; TH_DOTM.forEach(([b, n, d]) => add(479 + b * q, at => { cajita(n, at, .9); if (b % 4 === 0) piano(n - 24, at, 2.4, .6); })); add(479, at => cuerdas([45, 61, 64], at, 20, 1.1)); }
  for (let k = 0; k < 5; k++) add(MS.LACE0 + 1.3 + k * 1.1, at => cloth(at, .25, .5));
  /* la puerta: el viento, el portazo y el globo */
  add(503.5, at => creak(at, .8)); add(MS.SLAM, at => { doorSlam(at, 1.2); balloonPop(at + .03, .8); });
  /* el coche: arranque, ralentí; la radio con su phonk */
  add(516, at => engineStart(at));
  { const B = 60 / 132; for (let t = 521.5; t < 580; t += B) { const bar = Math.floor((t - 521.5) / (B * 4)), beat = Math.round((t - 521.5) / B) % 4; let v = t < EXS.STOP ? 1 : t < EXS.AGAIN ? .45 : t < 565 ? .9 : Math.max(0, 1 - (t - 565) / 14); v *= .7;
      if (beat === 0 || (beat === 2 && bar % 2)) add(t, at => k808(at, [33, 33, 36, 31][bar % 4], v)); if (beat === 2) add(t, at => clap(at, v));
      for (let s = 0; s < 3; s++) add(t + s * B / 3, at => hat(at, v * (s ? .6 : 1)));
      const riff = [69, 72, 76, 72, 74, 72, 71, 67]; add(t, at => cencerro(riff[(bar * 4 + beat) % 8], at, v)); add(t + B / 2, at => cencerro(riff[(bar * 4 + beat + 3) % 8] + (beat === 3 ? 5 : 0), at, v * .7)); } }
  add(521.2, at => { noiseHit(at, .03, { type: 'bandpass', f: 2000, q: 4, vol: .06 }); noiseHit(at + .03, .3, { type: 'highpass', f: 3000, vol: .03 }); });   // el clic de la radio
  /* el lago: el correo, el teléfono que vibra, el lanzamiento, el agua, los patos */
  for (let k = 0; k < 13; k++) add(EXS.MAIL0 + 1.2 + k * .4, at => keyTap(at)); add(EXS.MAIL0 + 8, at => whoosh(at, .4, .6, 800, 3000));
  add(EXS.THROW - .9, at => vibrate(at)); add(EXS.THROW, at => whoosh(at, .7, .8)); add(EXS.SPLASH, at => splash(at));
  for (let k = 0; k < 7; k++) add(EXS.SPLASH + .3 + k * .32, at => quack(at, 1 - k * .1)); add(EXS.AGAIN - .3, at => engineStart(at));
  for (const t of [36, 44, 553, 570]) add(t, at => quack(at, .5));
  /* el cierre: la gota que por fin cae; una sola nota; el acorde suspendido de «Continuará» */
  add(BT.CLOSE0 + .5, at => drip(at, 1.6)); add(595.4, at => cajita(69, at, 1)); add(596.4, at => { piano(45, at, 6, 1); piano(57, at, 6, .7); piano(62, at, 6, .6); piano(64, at, 6, .5); });
  return E;
}
function filmAudioInit() {
  AU.vol = 2.5;
  auBed('wind', AU.white, 'bandpass', 520, .6); auBed('leaves', AU.white, 'bandpass', 2800, .5); auBed('room', AU.brown, 'lowpass', 160, .5); auBed('crick', AU.white, 'bandpass', 4300, 9);
  auBed('city', AU.brown, 'bandpass', 380, .7); auBed('water', AU.brown, 'bandpass', 300, .8); auBed('idle', AU.brown, 'lowpass', 90, 1.4); auBed('drone', AU.brown, 'lowpass', 70, 2); auBed('buzz', AU.white, 'bandpass', 120, 14);
}
function filmBeds(t, n) {
  const ext = (t >= BT.EXT0 && t < BT.EXT1) || (t >= BT.CAR0 && t < BT.CLOSE0), room = t >= BT.ROOM0 && t < BT.ROOM1, man = (t >= BT.STAIR0 && t < BT.FREEZE0) || (t >= BT.FLASH1 && t < BT.OUT1) || t >= BT.CLOSE0;
  const fr = t >= BT.FREEZE0 && t < BT.FLASH0, mar = t >= BT.FLASH0 && t < BT.FLASH1, pro = t < BT.P1 - 9, doorOpen = t > MS.OPEN && t < MS.SLAM && !fr && !(t > BT.FLASH0 && t < MS.LAUGH);
  bedSet('wind', ext ? .03 : room ? .016 + .01 * Math.sin(t * .7) : doorOpen ? .022 : 0, n); bedSet('leaves', ext ? .014 : doorOpen ? .008 : 0, n);
  bedSet('room', room ? .05 : man && !fr ? .03 : 0, n); bedSet('crick', pro || mar ? .006 : 0, n); bedSet('city', mar ? .03 : ext ? .012 : 0, n); bedSet('buzz', mar ? .004 : 0, n);
  bedSet('water', ext ? .02 : 0, n); bedSet('idle', t > 516.5 && t < 580 ? (t < EXS.STOP ? .012 + .01 * segT(t, EXS.GO, EXS.GO + 6) : t < EXS.AGAIN ? .008 : .014) * (t > 565 ? Math.max(0, 1 - (t - 565) / 12) : 1) : 0, n); bedSet('drone', fr ? .05 : 0, n, 1.2);
}
