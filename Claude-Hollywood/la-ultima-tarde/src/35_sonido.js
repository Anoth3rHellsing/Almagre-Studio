/* =====================================================================
   LA ÚLTIMA TARDE · SONIDO
   Lechos: viento y grillos en el bosque; olas y resaca en la playa (la ola respira con el mismo seno que la orilla del shader).
   Foley: pasos en tierra y en arena, el arbusto, las setas, la tela, él echándose, la respiración de ella.
   Música: piano y cuerdas en la menor, escasa; calla cuando ella cierra los ojos y vuelve en una sola nota.
   ===================================================================== */
function sonInit(ac) {
  AU.vol = .9;   /* más bajo que las comedias (2,0): aquí el silencio también cuenta (≈ −18 LUFS) */
  auBed('viento', AU.brown, 'lowpass', 420, .5, AU.bA);
  auBed('hojas', AU.white, 'bandpass', 2600, .7, AU.bA);
  auBed('grillos', AU.white, 'bandpass', 4700, 9, AU.bA);
  auBed('olas', AU.brown, 'lowpass', 650, .6, AU.bA);
  auBed('resaca', AU.white, 'bandpass', 2200, .5, AU.bA);
}
function sonLechos(t, n) {
  const bos = 1 - sm((t - 48.5) / 2.5), pla = sm((t - 49) / 2.5) * (1 - sm((t - 103) / 4));
  const raf = .5 + .5 * Math.sin(t * .37) * Math.sin(t * .13 + 1);
  bedSet('viento', bos * (.10 + .08 * raf), n, .5);
  bedSet('hojas', bos * .025 * raf, n, .5);
  bedSet('grillos', bos * .018 * (.6 + .4 * Math.sin(t * 7.1) * Math.sin(t * 2.3)), n, .05);
  /* la ola sube cuando la espuma avanza en la arena (sin(uT*.55) en el shader) */
  const ola = Math.sin(t * .55) * .5 + .5;
  bedSet('olas', pla * (.16 + .16 * ola), n, .3);
  bedSet('resaca', pla * (.012 + .03 * Math.pow(1 - ola, 2)), n, .3);
}

/* ---------- instrumentos ---------- */
/* piano: dos parciales que decaen, con un golpe de martillo */
function sonPiano(m, at, vol = .05, dur = 3.2) {
  const ac = AU.ac, f = NT(m), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(5000, f * 5); lp.connect(AU.bM);
  for (const [k, typ, v] of [[1, 'triangle', 1], [2, 'sine', .32], [3, 'sine', .12]]) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.value = f * k * (1 + (k - 1) * .0012);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol * v, at + .006); g.gain.setTargetAtTime(vol * v * .35, at + .01, .25 / k); g.gain.setTargetAtTime(0, at + .3, dur / (2.5 * k));
    o.connect(g); g.connect(lp); o.start(at); o.stop(at + dur + 2); }
  noiseHit(at, .025, { type: 'bandpass', f: f * 4, q: 1.5, vol: vol * .25 });
}
/* cuerdas: pares de sierras desafinadas por un filtro lento, ataque y caída largos */
function sonCuerdas(notas, at, dur, vol = .02, brillo = 900) {
  const ac = AU.ac, lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .4;
  lp.frequency.setValueAtTime(brillo * .6, at); lp.frequency.linearRampToValueAtTime(brillo, at + dur * .5); lp.frequency.linearRampToValueAtTime(brillo * .7, at + dur);
  const g = ac.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + Math.min(2.2, dur * .35)); g.gain.setValueAtTime(vol, at + dur - 1.2); g.gain.linearRampToValueAtTime(0, at + dur + 1.8);
  lp.connect(g); g.connect(AU.bM);
  for (const m of notas) for (const d of [-7, 6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = NT(m) * Math.pow(2, d / 1200);
    const lf = ac.createOscillator(), lg = ac.createGain(); lf.frequency.value = 4.6 + Math.random() * .6; lg.gain.value = NT(m) * .0025; lf.connect(lg); lg.connect(o.frequency);
    o.connect(lp); o.start(at); o.stop(at + dur + 2); lf.start(at); lf.stop(at + dur + 2); }
}

/* ---------- foley ---------- */
const sonPasoTierra = (at, v = 1) => { noiseHit(at, .07, { type: 'lowpass', f: 380, vol: .07 * v, brown: true }); noiseHit(at + .01, .04, { type: 'bandpass', f: 1500, q: 1.2, vol: .012 * v }); };
const sonPasoArena = (at, v = 1) => { noiseHit(at, .11, { type: 'bandpass', f: 2600, f2: 1500, q: .8, vol: .028 * v, atk: .02 }); noiseHit(at, .06, { type: 'lowpass', f: 300, vol: .04 * v, brown: true }); };
const sonArbusto = (at, v = 1) => { for (let k = 0; k < 6; k++) noiseHit(at + k * .045 + Math.random() * .02, .09, { type: 'bandpass', f: 2400 + Math.random() * 2400, q: 1.4, vol: .03 * v }); };
const sonBaya = (at, v = 1) => { tone(900, at, .03, .02 * v, 'sine', 500); noiseHit(at, .02, { type: 'highpass', f: 3000, vol: .02 * v }); };
const sonSeta = (at, v = 1) => { noiseHit(at, .03, { type: 'bandpass', f: 1800, q: 3, vol: .06 * v }); tone(260, at, .05, .03 * v, 'triangle', 180); noiseHit(at + .03, .12, { type: 'lowpass', f: 700, vol: .03 * v, brown: true }); };
const sonSoltar = (at, v = 1) => { noiseHit(at, .05, { type: 'lowpass', f: 900, vol: .03 * v }); };
const sonRespira = (at, v = 1, dur = 1.1) => { noiseHit(at, dur, { type: 'bandpass', f: 520, f2: 380, q: .9, vol: .022 * v, atk: dur * .4 }); };
const sonGaviota = (at, v = 1) => { for (let k = 0; k < 2; k++) tone(1500 - k * 90, at + k * .32, .26, .006 * v, 'triangle', 1050, AU.bA, .03); };
const sonBuho = (at, v = 1) => { tone(392, at, .38, .02 * v, 'sine', 370, AU.bA, .06); tone(370, at + .62, .55, .018 * v, 'sine', 349, AU.bA, .08); };

/* ---------- la partitura y los eventos ---------- */
function sonEventos() {
  const E = [], at = (t, fn) => E.push([t, fn]);
  /* pasos: dos por segundo y medio de zancada, alternando fuerza */
  const pasos = (t0, t1, fn, vel) => { let k = 0; for (let t = t0; t < t1; t += .29 / Math.max(.5, vel(t) / 1.3)) { if (vel(t) > .35) { const v = .7 + .3 * (k % 2) * Math.min(1, vel(t)); at(t, a => fn(a, v)); } k++; } };
  pasos(.5, 15.6, sonPasoTierra, HB_VEL); pasos(40.8, 49.5, sonPasoTierra, HB_VEL);
  pasos(52.2, HP_LLEGA, sonPasoArena, () => 1.1);
  /* el arbusto, las bayas, las setas, la tela */
  for (const [tm, ts] of HB_COGE) { at(tm - .7, a => sonArbusto(a, .6)); at(tm + .1, a => { sonArbusto(a, 1); for (let k = 0; k < 3; k++) sonBaya(a + .05 + k * .04, .8); }); at(ts + .05, a => sonSoltar(a, .8)); }
  for (const [tm, ts] of HB_COGE_S) { at(tm + .1, a => sonSeta(a, 1)); at(ts + .05, a => sonSoltar(a, 1)); }
  at(17.3, a => cloth(a, 1.4, .6)); at(35.9, a => cloth(a, 1.1, .5)); at(37.0, a => cloth(a, 1.0, .45)); at(39.0, a => cloth(a, .35, .6));
  at(61.85, a => { sonSoltar(a, 1.4); cloth(a, .4, .5); }); at(62.7, a => cloth(a, 1.8, .55));
  at(70.5, a => { noiseHit(a, 2.2, { type: 'lowpass', f: 600, f2: 300, vol: .05, brown: true, atk: .8 }); sonPasoArena(a + 1.6, .9); });
  /* la respiración de ella: el mismo seno que su pecho (sin(t·2,3)), cada vez más corta hasta parar */
  for (let t = 53; t < 96; t += TAU / 2.3) { const v = t < 64 ? .5 : t < 90 ? .8 : .8 * (1 - (t - 90) / 7); at(t, a => sonRespira(a, v, t > 88 ? .8 : 1.1)); }
  /* él, un resoplido junto a ella */
  at(86.4, a => noiseHit(a, .5, { type: 'bandpass', f: 900, f2: 500, q: 1, vol: .03, atk: .08 }));
  /* lejos: un búho en el bosque, gaviotas en la playa */
  at(8.5, a => sonBuho(a, .8)); at(31.5, a => sonBuho(a, .6)); at(53.5, a => sonGaviota(a, 1)); at(58.8, a => sonGaviota(a, .7)); at(83.0, a => sonGaviota(a, .5));

  /* la música: acordes (cuerdas) y piano en la menor */
  const Am = [45, 57, 60, 64], F = [41, 53, 57, 60], C = [48, 55, 60, 64], G = [43, 55, 59, 62], EM = [40, 56, 59, 64];
  const acordes = [[2, Am, 8, .010], [10, F, 8, .010], [18, C, 8, .011], [26, G, 8, .011], [34, Am, 8, .012], [42, F, 8, .012],
    [50, C, 8, .013], [58, G, 8, .014], [66, Am, 6, .017], [72, F, 6, .019], [78, C, 6, .019], [84, EM, 6.5, .018], [90.6, Am, 5, .013], [96, F, 5, .011], [101, Am, 7, .012]];
  for (const [t, ch, d, v] of acordes) { at(t, a => sonCuerdas(ch, a, d, v, t > 64 && t < 90 ? 1300 : 900)); at(t + .02, a => sonPiano(ch[0] + 12, a, .035, 5)); }
  /* el motivo: una escalera que baja y no termina de llegar (Mi Re Do Si … La) */
  const motivo = (t0, base, paso, v, final = true) => { [[0, 0], [1, -2], [2, -4], [3, -5]].forEach(([k, d]) => at(t0 + k * paso, a => sonPiano(base + d, a, v))); if (final) at(t0 + 4.6 * paso, a => sonPiano(base - 7, a, v * .9, 4.5)); };
  motivo(5.5, 76, .9, .045); motivo(21.0, 76, .9, .04, false); motivo(29.5, 74, .9, .038); motivo(43.0, 76, .85, .045);
  motivo(53.0, 76, .95, .045); motivo(67.5, 81, 1.0, .05, false); motivo(73.5, 79, 1.0, .05);
  /* cuando la mira (77–84): la melodía sube por primera vez */
  [[78.2, 72], [79.2, 76], [80.2, 79], [81.4, 81], [83.0, 80]].forEach(([t, m]) => at(t, a => sonPiano(m, a, .055, 3.6)));
  at(84.2, a => sonPiano(76, a, .05, 5));
  /* ella cierra los ojos: silencio de piano; solo cuerdas. Al final, el motivo despacio y entero, y la nota sola */
  motivo(93.0, 76, 1.3, .04);
  at(101.2, a => { sonPiano(57, a, .045, 7); sonPiano(64, a + .02, .03, 7); });
  at(104.4, a => sonPiano(69, a, .035, 6));
  return E;
}
