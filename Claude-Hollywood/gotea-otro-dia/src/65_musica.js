/* =====================================================================
   GOTEA OTRO DÍA · LA MÚSICA Y EL FOLEY
   · la gota: un «ploc» en un cubo de cinc (el ritmo de A.L.M.A.); la del espía suena distinta (un poco más aguda y metálica);
   · el tema de espías de Ramiro (theme) roto y lento mientras sospecha; entero en la pelea, con batería;
   · el vals de Cícero (temaCiceroMO) en la imprenta; el órgano de Sinergia (villain) en la copistería y la Junta;
   · la pelea: golpes, silbidos, el aire del Barón, el hielo de Témpano, los vítores; los hijos: un pop sintético de móvil.
   ===================================================================== */
function plocGO(at, v = 1, esp = false) { tone(esp ? 1500 : 1180, at, .09, .05 * v, 'sine', esp ? 900 : 620); tone(esp ? 3200 : 2360, at + .01, .05, .015 * v, esp ? 'square' : 'sine'); noiseHit(at, .05, { type: 'bandpass', f: esp ? 3400 : 2600, q: 3, vol: .02 * v }); }
function golpeGO(at, v = 1) { thump(at, 1.0 * v, 90); noiseHit(at, .08, { type: 'bandpass', f: 1600, q: 1.2, vol: .14 * v }); whoosh(at - .15, .2, .5 * v, 600, 2400); }
function popMovilGO(E, a, b, v = 1) { const q = .26; for (let k = 0; ; k++) { const t0 = a + k * q; if (t0 >= b) break; E.push([t0, at => lead([72, 76, 79, 84, 79, 76, 74, 71][k % 8], at, q * .6, .1 * v, 'square')]); if (k % 2 === 0) E.push([t0, at => nkick(at, .5 * v)]); else E.push([t0, at => nhat(at, .6 * v)]); } }
function trituraGO(at, dur = 1, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 520, q: 1.4, vol: .07 * v, atk: .03 }); for (let k = 0; k < dur * 14; k++) noiseHit(at + k / 14, .04, { type: 'bandpass', f: 1500 + hsh(k, at) * 900, q: 3, vol: .035 * v }); tone(78, at, dur, .05 * v, 'sawtooth', 70); }
function gaspGO(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 1800, f2: 2600, q: .8, vol: .07 * v, atk: .05 }); }
function filmEventsGO() {
  const E = [], at = (t, f) => E.push([t, f]), gotas = (a, b, esp = false, v = 1) => { for (let t = a; t < b; t += 1.39) at(t, x => plocGO(x, v, esp)); };
  /* PRÓLOGO: el órgano de Sinergia; la lona; el golpe de la prensa; el pliego */
  villain(E, QPRO.A + .4, QPRO.golpe, .35); at(QPRO.lona + .4, a => cloth(a, 1.6, 1.2)); at(QPRO.golpe, a => prensaGolpeMO(a, 1.3)); at(QPRO.pliego, a => paperFlip(a, 1.2)); at(QPRO.frase, a => trituraGO(a, 1.4, 1));
  villain(E, QPRO.pliego, QPRO.END, .3);
  /* TÍTULOS: la gota que cae y su onda, y el tema de Ramiro en caja de música */ at(QTTL.A + 2.2, a => { plocGO(a, 2.4); boom(a + .05, .3); }); theme(E, QTTL.A + 3.0, QTTL.END - .3, { drums: false, chords: true, box: true, v: .6 });
  /* LA MAÑANA: el vals de Cícero con la prensa de ritmo */ temaCiceroMO(E, QMAN.A + .6, QMAN.END - .4, { v: .5, cuerdas: .3 }); for (let k = 0; k < 4; k++) at(QMAN.prensa + k * 1.43, a => thump(a, .5, 80)); at(QMAN.reparte, a => paperFlip(a, 1));
  /* LOS DOS ECOS: un acorde raro (el vals, desafinado); los gritos; la carrera */ at(QKIO.dos, a => { for (const n of [53, 56, 59]) lead(n, a, 1.6, .1, 'sawtooth'); }); at(QKIO.titular, a => gaspGO(a, 1.2)); at(QKIO.corren, a => rumorMO(a, 2.4, 1.3));
  for (let k = 0; k < 10; k++) at(QKIO.corren + k * .18, a => stepTap(a, .6, 1700)); at(QKIO.mia, a => piano(57, a, .6));
  /* EL PÁNICO: sacos a la presa (marcha deprisa); la radio que duda; la calle */ marchaMO(E, QPAN.A + .2, QPAN.radio - .2, .45); at(QPAN.radio, a => noiseHit(a, 1, { type: 'bandpass', f: 2400, q: .5, vol: .04 }));
  temaCiceroMO(E, QPAN.cocina, QPAN.END, { v: .3, menor: true, acordeon: false, piano: true, clics: false });
  /* A.L.M.A.: las goteras de ritmo, el tema de Ramiro roto; las miradas; Lina se va (la lluvia) */
  gotas(QALM.A + .6, QALM.END); theme(E, QALM.dentro, QALM.miradas, { drums: false, chords: false, box: true, v: .3 }); at(QALM.miradas, a => { tri(38, a, 2.4, .7); pad([50, 53, 57], a, 2.4, .25, 'sawtooth'); });
  motivoTP(E, 'lina', QALM.va + .6, .4); at(QALM.va + 1.4, a => doorSlam(a, .3));
  /* LA IMPRENTA: el vals en menor; la lupa (un brillo); «¡Aquí!»: el descubrimiento */ temaCiceroMO(E, QIMP.A + .6, QIMP.lupa, { v: .35, menor: true, acordeon: false, piano: true });
  at(QIMP.lupa + .4, a => { for (let k = 0; k < 4; k++) mbox(84 + k * 2, a + k * .12, .5); }); at(QIMP.aqui, a => { campanaTP(79, a, .6); for (const n of [60, 64, 67]) lead(n, a, 1.2, .12, 'sawtooth'); }); temaCiceroMO(E, QIMP.prensa, QIMP.END, { v: .45, caja2: true });
  /* LOS HIJOS: el coche; su pop de móvil; el silencio de «Hola, papá» */ at(QHIJ.A + .2, a => motorMO(a, 2.6, 1)); at(QHIJ.coche + 2.2, a => frenoMO(a, .8)); popMovilGO(E, QHIJ.hola, QHIJ.mira, .7); at(QHIJ.papa, a => piano(53, a, .6));
  /* LA GOTERA: el corcho (hilo rojo); las gotas que se escuchan una a una; la del espía, distinta; ¡Glup! */
  temaRosaTP(E, QGOT.A + .6, QGOT.escucha - .4, { v: .4 }); gotas(QGOT.A + .6, QGOT.escucha, false, .8); at(QGOT.corcho + .5, a => { for (let k = 0; k < 3; k++) noiseHit(a + k * .4, .3, { type: 'bandpass', f: 2200, q: 2, vol: .03 }); });
  for (let k = 0; k < 4; k++) { at(QGOT.escucha + k * .8, a => plocGO(a, 1.2)); } at(QGOT.escucha + 3.2, a => plocGO(a, 1.6, true)); at(QGOT.cubo, a => { tone(300, a, .3, .05, 'square', 600); });
  at(QGOT.glup, a => { boing(a, .7); quack(a + .4, .4, 520); }); theme(E, QGOT.cuac, QGOT.END + .4, { drums: false, chords: true, box: true, v: .4 });
  /* LA TRAMPA y la vigilancia: Ramiro ronca; la furgoneta; el falso con la mentira */ gotas(QTRA.A, QTRA.manana, true, .9); at(QTRA.zzz, a => { for (let k = 0; k < 3; k++) noiseHit(a + k * 1.1, .6, { type: 'lowpass', f: 300, vol: .05, atk: .2, brown: true }); });
  at(QTRA.furgon - .4, a => motorMO(a, 2.4, 1)); at(QTRA.pone, a => motorMO(a, 1.8, .8)); at(QTRA.anselmo, a => gaspGO(a, 1)); at(QTRA.pros, a => boing(a, .7)); motivoTP(E, 'lina', QTRA.lina - .4, .5); at(QTRA.perdon + 1, a => pad([60, 64, 67], a, 2.4, .25));
  /* LA EDICIÓN ESPECIAL: el vals con caja y los clics; la prensa; Lola; la plaza con lupas */ temaCiceroMO(E, QESP.A + .4, QESP.lola, { v: .55, caja: true, cuerdas: .4 }); for (let k = 0; k < 4; k++) at(QESP.tirada + k * 1.2, a => prensaGolpeMO(a, .8));
  motivoTP(E, 'lola', QESP.lola - .4, .6); temaCiceroMO(E, QESP.lupas, QESP.END, { v: .5, caja2: true, cuerdas: .4 });
  /* LAS PATADAS: el órgano de Trizas; silencio; «Cuac»: el tema de Ramiro con batería; golpes; el aire; el hielo; vítores */ villain(E, QPAT.llega, QPAT.ramiro, .35); at(QPAT.tritura, a => trituraGO(a, 1.2, 1));
  theme(E, QPAT.cuac + .4, QPAT.doyfe, { drums: true, chords: true, v: .7 }); for (const d of [.6, 1.5, 2.4, 3.6]) at(QPAT.pelea + d, a => golpeGO(a, 1.1)); at(QPAT.pelea + 1.2, a => chorroAireMO(a, 1.2, 1)); at(QPAT.pelea + 2.6, a => { noiseHit(a, .6, { type: 'highpass', f: 3500, vol: .08 }); tone(2400, a, .3, .03, 'sine', 3200); });
  at(QPAT.vuelan, a => { whoosh(a, 2, 1.2, 300, 3000); vitoresTP(a + .4, 3, 1); });
  /* EL PADRE Y LOS HIJOS: el vals en menor, solo piano; las monedas; el coche que se va */ temaCiceroMO(E, QPAD.A + .4, QPAD.END, { v: .4, menor: true, vel: .7, acordeon: false, piano: true, clics: false });
  at(QPAD.monedas, a => { for (let k = 0; k < 5; k++) { tone(2093 + k * 40, a + k * .12, .3, .04, 'sine'); thump(a + k * .12, .15, 700); } }); at(QPAD.coche, a => motorMO(a, 3.6, .9));
  /* EPÍLOGO: la escalera, el martillo; el silencio (sin gotas); la manta; el tema de Rosa muy bajo */ for (let k = 0; k < 3; k++) at(QEPI.tetera + k * .4, a => thump(a, .4, 300)); temaRosaTP(E, QEPI.silencio, QEPI.END, { v: .35 });
  /* LA JUNTA y el CARTEL */ villain(E, QJUN.A + .2, QJUN.cajon, .35); gotas(QJUN.A + .6, QJUN.cajon, false, .7); at(QJUN.cajon + .2, a => { noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .1 }); thump(a + .25, .7, 90); });
  at(QCAR.A + .4, a => plocGO(a, 2)); theme(E, QCAR.A + 1.0, QCAR.END - 1, { drums: true, chords: true, v: .65 });
  return E; }
function filmAudioInitGO() { AU.vol = 2.95;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('calle', AU.brown, 'bandpass', 380, .7); auBed('viento', AU.white, 'bandpass', 500, .4); auBed('lluvia', AU.white, 'bandpass', 2600, .5); }
function lugarGO(t) { const L = [[QPRO.END, 'interior'], [QTTL.END, 'tit'], [QMAN.END, 'interior'], [QKIO.END, 'calle'], [QPAN.radio, 'presa'], [QPAN.cocina, 'interior'], [QPAN.END, 'calle'], [QALM.END, 'interior'], [QIMP.END, 'interior'], [QHIJ.END, 'plaza'],
    [QGOT.END, 'interior'], [QTRA.vigila, 'interior'], [QTRA.falso, 'calleNoche'], [QTRA.END, 'calle'], [QESP.lupas, 'interior'], [QESP.END, 'plaza'], [QPAD.END, 'plaza'], [QEPI.END, 'interior'], [QJUN.END, 'interior']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
function filmBedsGO(t, n) { const P = lugarGO(t), k = .12; bedSet('hiss', .003 * k, n); bedSet('room', (P === 'interior' ? .05 : 0) * k, n); bedSet('gente', (P === 'plaza' ? .05 : P === 'calle' ? .02 : 0) * k, n);
  bedSet('calle', (P === 'calle' ? .05 : P === 'calleNoche' ? .02 : 0) * k, n); bedSet('viento', (P === 'presa' ? .06 : P === 'calleNoche' ? .02 : 0) * k, n); bedSet('lluvia', (win(t, QALM.A, QALM.END) ? .04 : 0) * k, n); }
