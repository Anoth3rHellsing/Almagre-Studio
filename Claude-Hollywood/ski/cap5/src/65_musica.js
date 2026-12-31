/* =====================================================================
   SKI · CAPÍTULO 5 «LOS HUECOS» · LA MÚSICA Y EL SONIDO · agente C
   Los instrumentos, las versiones del tema, el máster y la mezcla de cada cuadro son los de la serie (../../src/30_musica.js). Aquí, lo del capítulo: los sonidos
   del almacén (m5…SK), las músicas, los tiempos (SON_SK) y la partitura escena a escena. Da filmEventsSK(), filmAudioInitSK() y filmBedsSK(t, n) a 99_pelicula.js.
   EL CLAC ES EL METRÓNOMO (clacsSK(), 05_base.js): de SKINV.clac a SKVUE.clac2 suena cada ficha, lejos o cerca y por un lado o por el otro (m5ClacSK: lejos, un
     golpe sordo y pequeño con su eco, por el bus de ambiente, que no se calla en los silencios; cerca, madera contra madera con cuerpo). LA MÚSICA VA A SU PULSO:
     los compases se cuentan en clacs (m5CompasesSK): el contrapunto del recuento, 4 clacs por compás; el vals de la Recolectora, 3 (un clac por tiempo); las
     botellas, 4; el paseo, una nota de contrabajo por clac. En SKVUE, de `llegan` a `clac1`, la madera rellena entre ficha y ficha (acelerando con ellas); de
     `clac1` a `diez`, un ostinato de troncos, bloques y claves sobre una rejilla que se aprieta sola (de 0,44 a 0,30 s) y cae justa en `nobasta + 0,9` y en `diez`.
     Luego, nada… y un clac solo, muy lejos, en SKFIN.clac.
   LAS MÚSICAS
     · EL ALMACÉN: el acorde de Grímr DESPLEGADO. Sus parciales (la1 · ×2,92 · ×4,17 · ×5,43 · ×7,1) son, en notas, la · mi♭ · si♭ · re · sol: un mi♭ con séptima
       mayor sobre un la que no se mueve (y dentro, re y mi♭: las dos notas del éter). En un órgano de fuelle muy lento (sonArmonioSK), cuatro acordes
       (M5_GRIMR_SK): la-mi♭-si♭ · la-sol-si♭-re · el acorde entero · y re-la-re, la quinta vacía («es sitio»). Con madera que cruje (m5CrujeSK).
     · EL RECUENTO (SKPAR): un contrapunto a dos voces muy tieso: Grímr, una lengüeta grave (blancas); Pliego, el clave (negras). Ábaco, lengua y ¡chin! (la caja
       registradora) cuando una partida cuadra. Los dos se callan en «Silencio.» y en `nocontesta`.
     · LA RECOLECTORA: su vals (TEMA_RECOLECTORA_SK, viscosa) con cucharilla y porcelana (VERSION_SK.te), a tres clacs por compás: se aprieta solo cuando vuelve el dominó.
     · LOS HUECOS: el tema de SKI en BOTELLAS SOPLADAS (sonBotellaSK), reducido a diez notas, una por figura: re la si | do si la fa# | sol mi re. En la balda
       faltan dos: el «do» (el pequeño, que va dentro de la Recolectora) y el «re» final (el décimo sitio); en su lugar, solo el soplo. En `SKVUE.diez` suenan las
       diez (las dos que faltaban, con el silbido de SKI encima) y el «re» final cae en `clac2`. Cada Hueco que encaja de puntal es UNA NOTA DE HIERRO FRÍO
       (m5HuecoSK): re2 · la2 · re3 · fa#3 · la3 · do4 · mi4 · sol4 · si4; al encajar los nueve, el acorde entero (re con trecena) vuelve a sonar.
     · `SKBUL.para`: TODO CALLA EN SECO (mudo de la serie: la música y su reverb, a cero en 12 ms) hasta `igual`. Queda el clac, lejos, y el aire de la sala.
     · EL DÉCIMO SITIO: el tema en arpa sola (VERSION_SK.arpa), y el «re» final cae sobre el acorde de Grímr (la piedra y el órgano).
     · «HACE FRÍO»: m5CarambanoSK, siempre el mismo, 0,3 s ANTES de la frase (en frio1…frio7); enorme, encima de la frase, en SKVIS.FRIO.
   LOS INSTANTES FINOS: los publican las escenas (invTiemposSK, visTiemposSK, vueTiemposSK… cualquier <prefijo>TiemposSK()) como {SKINV: {clave: segundo…}…}; se
     leen con guarda (m5TiemposSK); lo que falte sale de las marcas de 07_dialogos.js. La lista de claves, en m5TiemposSK.
   NADA DE ESTO SE HA ESCUCHADO: está medido (pruebas/audio.js: LUFS por escena, picos y la voz frente al resto), no oído.
   ===================================================================== */
/* ===================================================================== LOS SONIDOS DEL ALMACÉN ===================================================================== */
/* EL CLAC: una estantería contra la siguiente. L = lo lejos (0 encima … 1 en la otra punta del anillo); lado −1/+1. Cerca (L < 0,14): madera contra madera, con
   cuerpo, por los efectos. Lejos: un golpe sordo y pequeño por el AMBIENTE (no lo callan los silencios), cada vez más oscuro, con dos ecos al otro lado.
   o.grande: la que se ve caer (la primera, la que le cae encima a SKI, la última) */
function m5ClacSK(at, L, lado, v = 1, o = {}) { const l = clamp(L), s = o.s ?? 0, h = hsh(s, 701), kf = 1 + .1 * (h - .5), pan = clamp(lado * (.22 + .62 * l), -1, 1), cerca = clamp(1 - l / .14), lej = sm(clamp((l - .3) / .5));
  const g = v * Math.pow(10, -10 * Math.pow(l, .6) / 20), wm = (1 - .45 * cerca) * (1 - .6 * lej), eco = .2 + .32 * l;
  if (cerca > 0) { const N = sonPanSK(sonBusSK('sfxSala'), pan), c = cerca * v;
    noiseHit(at, .035, { type: 'bandpass', f: 1700 * kf, q: 1.1, vol: .3 * c, dest: N }); noiseHit(at, .012, { type: 'highpass', f: 3800, vol: .1 * c, dest: N }); tone(210 * kf, at, .13, .18 * c, 'triangle', 120 * kf, N, .002); tone(92 * kf, at, .3, .3 * c, 'sine', 50, N, .003);
    noiseHit(at + .004, .16, { type: 'lowpass', f: 700, vol: .2 * c, brown: true, dest: N }); for (let k = 0; k < 3; k++) noiseHit(at + .07 + k * .05 + .02 * hsh(k, s + 703), .03, { type: 'bandpass', f: 900 + 700 * hsh(k, s + 705), q: 2.5, vol: .06 * c * (1 - k / 4), dest: N });
    if (o.grande) { const G = sonBusSK('cuevaFx'); tone(58, at, .7, .4 * v, 'sine', 36, N, .004); noiseHit(at, .3, { type: 'lowpass', f: 1200, vol: .22 * v, brown: true, dest: G }); noiseHit(at + .02, .06, { type: 'bandpass', f: 2600, q: 1, vol: .14 * v, dest: G }); sonRuidoSK(at + .1, 1.2, { type: 'highpass', f: 3400, vol: .014 * v, atk: .15, rel: .9, dest: N }); } }
  const golpe = (a, k, p) => { if (wm * k > .004) { const M = sonPanSK(sonBusSK('lejos'), p); tone(165 * kf, a, .1, .032 * g * wm * k, 'triangle', 100 * kf, M, .002); noiseHit(a, .05, { type: 'bandpass', f: 800 * kf, q: 1, vol: .026 * g * wm * k, dest: M }); }
    if (lej * k > .004) { const F = sonPanSK(sonBusSK('muylejos'), p); tone(122 * kf, a, .16, .055 * g * lej * k, 'sine', 80 * kf, F, .003); noiseHit(a, .09, { type: 'lowpass', f: 380, vol: .04 * g * lej * k, brown: true, dest: F }); } };
  golpe(at, 1, pan); golpe(at + eco, (.28 + .22 * l) * (o.eco ?? 1), -pan * .6); golpe(at + eco * 2.1, (.1 + .14 * l) * (o.eco ?? 1), pan * .3); if (o.eco > 1) golpe(at + eco * 3.3, .1 * o.eco, -pan * .2); }
/* «HACE FRÍO»: el golpe seco de carámbano, siempre el mismo (nada de azar). enorme: SKVIS.FRIO (una octava abajo también, la sala entera, el suelo y las esquirlas) */
function m5CarambanoSK(at, v = 1, enorme) { const x = sonBusSK('sfx');
  noiseHit(at, .006, { type: 'highpass', f: 5200, vol: .3 * v, dest: x }); noiseHit(at + .001, .03, { type: 'bandpass', f: 2600, q: 3, vol: .12 * v, dest: x }); tone(196, at, .07, .16 * v, 'sine', 120, x, .002);
  [[2093, 1, .16], [3340, .7, .11], [5274, .5, .08], [7460, .28, .05]].forEach(([f, a, du]) => tone(f, at, du, .07 * v * a, 'sine', f * .992, x, .001));
  if (!enorme) return; const d = sonBusSK('cuevaFx');
  [[1046, 1, 1.5], [1670, .7, 1.1], [2637, .5, .8], [3730, .3, .5]].forEach(([f, a, du]) => tone(f, at, du, .09 * v * a, 'sine', f * .985, d, .001)); noiseHit(at, .05, { type: 'bandpass', f: 1400, q: .9, vol: .3 * v, dest: d });
  tone(62, at, 1.5, .42 * v, 'sine', 39, x, .004); noiseHit(at, .35, { type: 'lowpass', f: 500, vol: .26 * v, brown: true, dest: d });
  for (let k = 0; k < 9; k++) { const h = hsh(k, 707), f = 2400 + 3800 * h, a = at + .12 + .11 * k + .06 * hsh(k, 709); tone(f, a, .12, .02 * v * (1 - k / 11), 'sine', f * .99, sonPanSK(d, (h - .5) * 1.4), .001); } }
/* UN HUECO: hierro frío (el éter se endurece con el frío). Al encajar de puntal, una nota (n) que se queda sonando; o.sorda: al cargarlo o posarlo, hueco como
   una campana sorda (casi sin cola) */
function m5HuecoSK(at, n, v = 1, o = {}) { const d = sonPanSK(sonBusSK(o.bus || 'sfxSala'), o.pan || 0), f = NT(n);
  if (o.sorda) { tone(f, at, .5, .1 * v, 'sine', f * .985, d, .004); tone(f * 2.4, at, .12, .025 * v, 'sine', null, d, .003); noiseHit(at, .05, { type: 'bandpass', f: Math.min(1400, f * 3), q: 1.2, vol: .08 * v, dest: d }); noiseHit(at, .12, { type: 'lowpass', f: 300, vol: .06 * v, brown: true, dest: d }); return; }
  noiseHit(at, .012, { type: 'highpass', f: 3000, vol: .1 * v, dest: d }); noiseHit(at, .05, { type: 'bandpass', f: 1100, q: 1.5, vol: .14 * v, dest: d }); tone(f * .5, at, .3, .09 * v, 'sine', f * .47, d, .003);
  [[1, 1, 2.6], [2.02, .35, 1.6], [2.76, .5, 1.1], [5.4, .22, .5]].forEach(([m, a, du]) => { const ff = f * m; if (ff < 9000) tone(ff, at, du * (o.dur ?? 1), .06 * v * a * (ff < 160 ? 1.5 : 1), 'sine', ff * .9985, d, .002); }); }
const M5_HUECOS_SK = [38, 45, 50, 54, 57, 60, 64, 67, 71];   /* re2 la2 re3 fa#3 la3 do4 mi4 sol4 si4: una nota por Hueco, de abajo arriba */
/* la madera que cruje (la del órgano, las baldas, la caja): una sierra muy grave por una banda estrecha */
function m5CrujeSK(at, v = 1, s = 0, o = {}) { const ac = AU.ac, d = o.dest || sonBusSK('sfxSala'), h = hsh(s, 711), os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), du = (o.dur ?? .45) * (.7 + .6 * h), f0 = 52 + 40 * h;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, at); os.frequency.linearRampToValueAtTime(f0 * (1.35 + .3 * hsh(s, 713)), at + du * .55); os.frequency.linearRampToValueAtTime(f0 * 1.1, at + du); bp.type = 'bandpass'; bp.frequency.value = 700 + 600 * hsh(s, 715); bp.Q.value = 7;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + du * .3); g.gain.linearRampToValueAtTime(.05 * v, at + du * .7); g.gain.linearRampToValueAtTime(0, at + du); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + du + .05); }
/* los pasos en tablas con polvo, y LA BOTA QUE SELLA (el pie izquierdo deja DENEGADO: el paso, lo húmedo del sello y un hilo de éter, re → mi♭) */
function m5PasoSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(sonBusSK('sfxSala'), o.pan || 0), h = hsh(s, 721); tone(105 + 30 * h, at, .1, .13 * v, 'sine', 62, d, .003); noiseHit(at, .03, { type: 'bandpass', f: 520 + 260 * h, q: 1.4, vol: .1 * v, dest: d });
  noiseHit(at + .01, .14, { type: 'highpass', f: 4200, vol: .012 * v, atk: .03, dest: d }); if (h > .74) m5CrujeSK(at + .03, .35 * v, s, { dur: .22 }); }
function m5SellaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); m5PasoSK(at, v, s); noiseHit(at + .02, .06, { type: 'bandpass', f: 260, q: 1.2, vol: .14 * v, dest: d }); tone(NT(50), at + .02, .28, .035 * v, 'sine', NT(51), d, .01); noiseHit(at + .05, .05, { type: 'bandpass', f: 2400, q: 4, vol: .02 * v, dest: d }); }
/* el ábaco (n cuentas), el lápiz (o.tacha: una raya) y la lengua de Pliego ('saca': se desenrolla; 'toca': la punta comprueba; 'recoge') */
function m5AbacoSK(at, v = 1, n = 3, s = 0, o = {}) { const d = sonPanSK(sonBusSK('sfx'), o.pan || 0); for (let k = 0; k < n; k++) { const h = hsh(k + s * 9, 731), a = at + k * (o.p ?? .075) * (.8 + .4 * h), f = 1500 + 900 * h;
    noiseHit(a, .012, { type: 'bandpass', f: f * 1.6, q: 3, vol: .07 * v, dest: d }); tone(f, a, .035, .03 * v, 'sine', f * .9, d, .001); tone(f * .5, a, .03, .015 * v, 'triangle', null, d, .001); } }
function m5LapizSK(at, dur, v = 1, o = {}) { const d = o.dest || sonBusSK('sfx'), s = o.s ?? 0; if (o.tacha) { sonRuidoSK(at, Math.max(.15, dur), { type: 'bandpass', f: 2500, f2: 3300, q: 1.2, vol: .05 * v, atk: .02, rel: .05, dest: d }); return; }
  const n = Math.max(1, Math.round(dur / .17)); for (let k = 0; k < n; k++) { const h = hsh(k + s * 11, 741), a = at + k * dur / n + .03 * h, du = .06 + .08 * h; noiseHit(a, du, { type: 'bandpass', f: 2300 + 1500 * h, f2: 2000 + 1200 * hsh(k, s + 743), q: 1.6, vol: .04 * v, atk: .012, dest: d }); } }
function m5LenguaSK(at, v = 1, tipo = 'toca', s = 0) { const d = sonBusSK('sfx');
  if (tipo === 'toca') { noiseHit(at, .03, { type: 'bandpass', f: 3000, q: 2, vol: .05 * v, dest: d }); tone(900, at, .05, .02 * v, 'sine', 1500, d, .003); noiseHit(at + .03, .07, { type: 'highpass', f: 5000, vol: .016 * v, atk: .02, dest: d }); return; }
  const sube = tipo === 'saca', du = sube ? .5 : .32, n = sube ? 9 : 7; noiseHit(at, du, { type: 'bandpass', f: sube ? 1200 : 3200, f2: sube ? 3400 : 1100, q: 1.2, vol: .05 * v, atk: du * .4, dest: d });
  for (let k = 0; k < n; k++) { const u = k / n; noiseHit(at + du * (sube ? u * u : Math.sqrt(u)), .016, { type: 'highpass', f: 2600 + 2000 * hsh(k, s + 751), vol: .03 * v, dest: d }); }
  if (!sube) { noiseHit(at + du, .02, { type: 'bandpass', f: 1300, q: 2, vol: .09 * v, dest: d }); tone(380, at + du, .05, .03 * v, 'triangle', 240, d, .002); } }
/* Brusca: arranca un papel (una etiqueta) y traga; masticar es sonMasticaSK */
function m5ArrancaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); noiseHit(at, .2, { type: 'bandpass', f: 1800, f2: 5200, q: .8, vol: .13 * v, atk: .015, dest: d }); for (let k = 0; k < 6; k++) noiseHit(at + .02 + k * .028, .014, { type: 'highpass', f: 3200 + 300 * k + 400 * hsh(k, s), vol: .05 * v, dest: d }); }
function m5TragaSK(at, v = 1) { const d = sonBusSK('sfx'); tone(300, at, .16, .05 * v, 'sine', 130, d, .01); tone(170, at + .12, .1, .04 * v, 'sine', 240, d, .01); }
/* LAS PELUSAS: un chillido agudísimo y corto; a coro (n); la estampida (cientos de patitas que cruzan de un lado al otro, el polvo y los chillidos) */
function m5PelusaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfx'), o.pan ?? (hsh(s, 761) - .5) * 1.2), h = hsh(s, 763), f = 3300 + 1700 * h, du = .045 + .04 * hsh(s, 765);
  tone(f, at, du, .022 * v, 'sine', f * (h > .5 ? 1.35 : .78), d, .004); tone(f * 1.5, at, du * .7, .006 * v, 'sine', null, d, .004); }
function m5PelusasSK(at, v = 1, n = 5, s = 0, o = {}) { const r = .5 + .5 / Math.sqrt(Math.max(1, n)); for (let k = 0; k < n; k++) m5PelusaSK(at + (o.abre ?? .22) * hsh(k + s * 17, 767), v * r, k + s * 31, o); }
function m5EstampidaSK(at, dur, v = 1) { const ac = AU.ac, D = Math.max(1, dur), pn = ac.createStereoPanner(), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + D + .1;
  pn.pan.setValueAtTime(-.8, at); pn.pan.linearRampToValueAtTime(.8, at + D); pn.connect(sonBusSK('sfxSala')); s.buffer = AU.brown; s.loop = true; bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = .8; l.type = 'square'; l.frequency.value = 23; lg.gain.value = .45; am.gain.value = .55; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.5 * v, at + D * .3); g.gain.linearRampToValueAtTime(.4 * v, at + D * .7); g.gain.linearRampToValueAtTime(0, at + D); s.connect(bp); bp.connect(am); am.connect(g); g.connect(pn); s.start(at, .7); l.start(at); s.stop(fin); l.stop(fin);
  sonRuidoSK(at, D, { type: 'highpass', f: 3800, vol: .003 * v, vol2: .012 * v, atk: D * .3, rel: D * .4, dest: pn });
  const n = Math.round(D * 9); for (let k = 0; k < n; k++) { const u = (k + hsh(k, 771)) / n; m5PelusaSK(at + u * D, v * (.5 + .5 * Math.sin(PI * u)), k + 400, { pan: clamp(-.8 + 1.6 * u + .3 * (hsh(k, 773) - .5), -1, 1) }); } }
/* la caja de madera (se abre: el pestillo, la tapa que cruje y el polvo; se cierra: un golpe) y la tapa de Pliego */
function m5TapaCajaSK(at, v = 1, cierra) { const d = sonBusSK('sfxSala'); if (cierra) { noiseHit(at, .04, { type: 'bandpass', f: 700, q: 1.4, vol: .16 * v, dest: d }); tone(170, at, .12, .12 * v, 'sine', 95, d, .002); return; }
  noiseHit(at, .03, { type: 'bandpass', f: 1100, q: 2, vol: .1 * v, dest: d }); m5CrujeSK(at + .05, .9 * v, 41, { dur: .6, dest: d }); noiseHit(at + .55, .2, { type: 'highpass', f: 3600, vol: .012 * v, atk: .06, dest: d }); }
function m5TapaPliegoSK(at, v = 1, cierra) { const d = sonBusSK('sfx'); if (cierra) { noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1.5, vol: .12 * v, dest: d }); tone(210, at, .08, .07 * v, 'triangle', 140, d, .002); noiseHit(at + .05, .015, { type: 'bandpass', f: 2800, q: 4, vol: .05 * v, dest: d }); return; }
  noiseHit(at, .015, { type: 'bandpass', f: 2800, q: 4, vol: .05 * v, dest: d }); m5CrujeSK(at + .03, .5 * v, 47, { dur: .3, dest: d }); paperFlip(at + .22, .4 * v); }
/* LA MESA DE TÉ: la porcelana (un toque), la cucharilla contra la taza (o.n toques), la taza que tiembla en su plato, las tazas que saltan, servir y la tapa de la tetera */
function m5PorcelanaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfxSala'), o.pan || 0), k = 1 + .08 * (hsh(s, 781) - .5), f = (o.f ?? 2350) * k; noiseHit(at, .006, { type: 'highpass', f: 5000, vol: .05 * v, dest: d });
  [[1, 1, .28], [2.32, .5, .16], [3.9, .22, .09]].forEach(([m, a, du]) => { const ff = f * m; if (ff < 9500) tone(ff, at, du * (o.dur ?? 1), .03 * v * a, 'sine', ff * .998, d, .001); }); }
function m5CucharillaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sala'), o.pan ?? .25), k = 1 + .05 * (hsh(s, 783) - .5);
  for (let i = 0; i < (o.n ?? 1); i++) { const a = at + i * .09, f = 3150 * k * (i % 2 ? 1.06 : 1); tone(f, a, .22, .02 * v * (1 - i * .2), 'sine', f * .999, d, .001); tone(f * 2.71, a, .07, .006 * v, 'sine', null, d, .001); noiseHit(a, .005, { type: 'highpass', f: 6000, vol: .02 * v, dest: d }); } }
function m5TiemblaSK(at, dur, v = 1, s = 0) { const n = Math.round(dur * 17); for (let k = 0; k < n; k++) { const u = k / n; m5PorcelanaSK(at + u * dur + .012 * hsh(k, s + 785), v * .5 * (1 - u) * (.6 + .4 * hsh(k, 787)), k % 3 + s, { f: 2900, dur: .35, pan: .3 }); } }
function m5SaltanSK(at, v = 1, s = 0) { for (let k = 0; k < 4; k++) m5PorcelanaSK(at + k * .05 + .03 * hsh(k, s + 789), v * (1 - k * .15), k + s, { f: 1900 + 500 * k, pan: (k - 1.5) * .25 }); noiseHit(at, .04, { type: 'bandpass', f: 900, q: 1.5, vol: .08 * v, dest: sonBusSK('sfxSala') }); }
function m5SirveSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 700, f2: 1900, q: 2.2, vol: .05 * v, atk: .1, rel: .12, dest: d });
  const n = Math.round(D * 9); for (let k = 0; k < n; k++) { const u = k / n, f = 500 + 900 * u + 300 * hsh(k, 791); tone(f, at + u * D + .03 * hsh(k, 793), .05, .012 * v, 'sine', f * 1.7, d, .004); } }
function m5TapaTeteraSK(at, v = 1) { m5PorcelanaSK(at, 1.2 * v, 5, { f: 1650, dur: 1.3 }); m5PorcelanaSK(at + .07, .5 * v, 6, { f: 1720, dur: .8 }); noiseHit(at, .03, { type: 'bandpass', f: 600, q: 1.5, vol: .05 * v, dest: sonBusSK('sfxSala') }); }
/* el lametón de Brusca, trepar a la balda (manos y botas en la madera), la etiqueta que gira y el polvo */
function m5LametonSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .32, { type: 'bandpass', f: 700, f2: 2600, q: 2.2, vol: .11 * v, atk: .1, dest: d }); tone(240, at, .3, .04 * v, 'sine', 620, d, .05); noiseHit(at + .33, .03, { type: 'bandpass', f: 1500, q: 3, vol: .06 * v, dest: d }); }
function m5TrepaSK(at_, t0, t1, v = 1, s = 0) { for (let t = t0, k = 0; t < t1 - .1; k++) { const kk = k, h = hsh(k + s * 5, 797); at_(t, a => { const d = sonBusSK('sfxSala'); noiseHit(a, .03, { type: 'bandpass', f: 600 + 500 * h, q: 1.5, vol: .11 * v, dest: d }); tone(140 + 60 * h, a, .09, .09 * v, 'sine', 80, d, .003); if (kk % 2) cloth(a + .08, .22, .35 * v); else m5CrujeSK(a + .05, .5 * v, kk + s, { dur: .25 }); }); t += .42 + .2 * h; } }
function m5EtiquetaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), h = hsh(s, 801); noiseHit(at, .035, { type: 'highpass', f: 2800 + 900 * h, vol: .05 * v, dest: d }); noiseHit(at + .05, .025, { type: 'bandpass', f: 1900 + 600 * h, q: 2, vol: .03 * v, dest: d }); tone(1250 + 300 * h, at, .04, .008 * v, 'triangle', null, d, .002); }
function m5PolvoSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .35, { type: 'highpass', f: 3000, vol: .03 * v, atk: .05, dest: d }); noiseHit(at, .12, { type: 'lowpass', f: 500, vol: .06 * v, brown: true, atk: .01, dest: d }); }
/* GANGA de puntal: recta un segundo (una nota limpia, tirante) y ¡boing! · el topetazo de Brusca · ¡blup! (el pequeño sale de la Recolectora) */
function m5RectaSK(at, dur, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.3, dur); noiseHit(at, .02, { type: 'highpass', f: 3000, vol: .1 * v, dest: d }); tone(1318.5, at, D, .03 * v, 'sine', 1345, d, .004); tone(2637, at, D * .6, .008 * v, 'sine', null, d, .004); m5CrujeSK(at, .5 * v, 77, { dur: .35, dest: d }); }
function m5BoingSK(at, v = 1, f = 300, dur = .9) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), fin = at + dur + .05;
  os.type = 'triangle'; os.frequency.setValueAtTime(f * 1.9, at); os.frequency.exponentialRampToValueAtTime(f, at + .12); os.frequency.exponentialRampToValueAtTime(f * .8, at + dur); l.frequency.setValueAtTime(17, at); l.frequency.linearRampToValueAtTime(9, at + dur); lg.gain.setValueAtTime(f * .35, at); lg.gain.exponentialRampToValueAtTime(f * .02, at + dur); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.11 * v, at + .008); g.gain.exponentialRampToValueAtTime(.0005, at + dur); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(fin); l.stop(fin); noiseHit(at, .02, { type: 'bandpass', f: 1400, q: 2, vol: .08 * v, dest: d }); }
function m5TopetazoSK(at, v = 1) { const d = sonBusSK('sfxSala'); thump(at, .9 * v, 100); noiseHit(at, .05, { type: 'bandpass', f: 520, q: 1.3, vol: .3 * v, dest: d }); tone(240, at, .16, .14 * v, 'triangle', 130, d, .002); m5CrujeSK(at + .08, .8 * v, 91, { dur: .4 }); }
function m5BlupSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(150, at, .16, .2 * v, 'sine', 420, d, .01); tone(300, at + .02, .1, .05 * v, 'sine', 700, d, .01); noiseHit(at + .15, .05, { type: 'bandpass', f: 900, q: 2.5, vol: .1 * v, dest: d }); noiseHit(at, .3, { type: 'bandpass', f: 500, f2: 1400, q: 3, vol: .05 * v, atk: .1, dest: d }); sonRuidoSK(at + .2, .5, { type: 'highpass', f: 5200, vol: .008 * v, atk: .05, rel: .3, dest: d }); }
/* EL CRAC del hombro (seco, sin sala: tres chasquidos pegados y el golpe sordo) · EL PLOP del frasco que se llena · aplanarse bajo la puerta · palpar la puerta */
function m5CracSK(at, v = 1) { const d = sonBusSK('sfx'); [[0, 1], [.045, .7], [.07, .45]].forEach(([dt, a], k) => { const t = at + dt; noiseHit(t, .014, { type: 'bandpass', f: 1900 + 500 * k, q: 1.3, vol: .42 * v * a, dest: d }); noiseHit(t, .006, { type: 'highpass', f: 4500, vol: .2 * v * a, dest: d }); tone(330 - 40 * k, t, .035, .16 * v * a, 'triangle', 170, d, .001); });
  tone(95, at, .16, .3 * v, 'sine', 52, d, .003); noiseHit(at + .09, .1, { type: 'lowpass', f: 420, vol: .1 * v, brown: true, dest: d }); }
function m5PlopSK(at, v = 1, o = {}) { const d = o.dest || sonBusSK('sfxSala'); tone(190, at, .11, .26 * v, 'sine', 560, d, .006); tone(95, at, .14, .12 * v, 'sine', 60, d, .006); noiseHit(at + .1, .03, { type: 'bandpass', f: 1300, q: 3, vol: .05 * v, dest: d }); tone(1480, at + .1, .35, .012 * v, 'sine', 1475, d, .003); }
function m5AplanaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.8, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 900, f2: 240, q: 2.5, brown: true, vol: .3 * v, vol2: .12 * v, atk: .1, rel: .25, dest: d }); tone(420, at, D, .03 * v, 'sine', 150, d, .1); sonFrascosSK(at + D * .25, .5 * v, 5, 21);
  for (let k = 0; k < 4; k++) noiseHit(at + D * (.15 + .2 * k), .05, { type: 'bandpass', f: 600 - 80 * k, q: 3, vol: .06 * v, dest: d }); tone(260, at + D, .09, .08 * v, 'sine', 520, d, .005); }
function m5PalpaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), h = hsh(s, 811); noiseHit(at, .03, { type: 'bandpass', f: 380 + 120 * h, q: 1.2, vol: .14 * v, dest: d }); tone(118 + 20 * h, at, .1, .12 * v, 'sine', 80, d, .003); }
/* escribir con el dedo de éter (trazos húmedos que chirrían bajito y, al acabar, un hilo del brillo) · la mesa que se pliega · el suelo que se abre · EL CLIC del ojo de porcelana */
function m5DedoSK(at, dur, v = 1, s = 0) { const d = sonBusSK('sfx'), n = Math.max(1, Math.round(dur / .22)); for (let k = 0; k < n; k++) { const h = hsh(k + s * 13, 821), a = at + k * dur / n + .04 * h, du = .1 + .08 * h, f = 520 + 380 * h; tone(f, a, du, .018 * v, 'sine', f * (h > .5 ? 1.5 : .7), d, .02); noiseHit(a, du, { type: 'bandpass', f: 1500 + 900 * h, q: 2, vol: .022 * v, atk: .03, dest: d }); }
  tone(NT(87), at + dur, .5, .005 * v, 'sine', null, d, .05); }
function m5MesaSK(at, v = 1) { const d = sonBusSK('sfxSala'); [[0, 800, .12], [.16, 1100, .1], [.3, 600, .16]].forEach(([dt, f, a]) => { noiseHit(at + dt, .03, { type: 'bandpass', f, q: 1.8, vol: a * v, dest: d }); tone(f * .3, at + dt, .08, .08 * v, 'triangle', f * .2, d, .002); }); m5CrujeSK(at + .05, .5 * v, 55, { dur: .25 }); }
function m5SueloSK(at, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, .9, { type: 'bandpass', f: 180, f2: 420, q: 1.4, brown: true, vol: .3 * v, atk: .1, rel: .3, dest: d }); m5CrujeSK(at, 1.2 * v, 61, { dur: .7 }); m5CrujeSK(at + .25, v, 63, { dur: .6 }); thump(at + .8, .6 * v, 60); sonBrilloEterSK(at + .3, .7 * v); }
function m5OjoSK(at, v = 1) { const d = sonBusSK('cuevaFx'), x = sonBusSK('sfx'); noiseHit(at, .008, { type: 'highpass', f: 3800, vol: .3 * v, dest: x }); tone(1760, at, .05, .1 * v, 'sine', 1740, d, .001); tone(4186, at, .3, .03 * v, 'sine', 4170, d, .001);
  noiseHit(at + .085, .012, { type: 'bandpass', f: 2400, q: 2.5, vol: .22 * v, dest: x }); tone(1175, at + .085, .09, .08 * v, 'sine', 1160, d, .001); tone(147, at + .085, .5, .12 * v, 'sine', 140, d, .004); }
/* ===================================================================== EL PULSO, LAS VERSIONES Y LAS MÚSICAS ===================================================================== */
/* cuánto se habla entre t0 y t1 (0…1; f filtra las líneas) y ¿está libre el compás b? */
function m5HablanSK(t0, t1, f) { let s = 0; for (const d of DLG) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
function m5LibreSK(t0, compas, umbral = .2, f) { return b => m5HablanSK(t0 + b * compas, t0 + (b + 1) * compas, f) < umbral; }
/* los clacs del dominó entre t0 y t1 (sin el suelto del final) y LOS COMPASES AL PULSO: desde el primer clac ≥ t0, una barra cada n clacs → [instantes…] */
function m5ClacsEnSK(t0, t1) { return (typeof clacsSK === 'function' ? clacsSK() : []).filter(c => !c.solo && c.t >= t0 - 1e-6 && c.t < t1); }
function m5CompasesSK(t0, t1, n) { const C = m5ClacsEnSK(t0, t1 + 6), B = []; for (let i = 0; i < C.length; i += n) { B.push(C[i].t); if (C[i].t >= t1) break; } return B; }
/* una rejilla de n + 1 golpes de t0 a t1 que se aprieta sola: el último hueco es r veces el primero (pm = el periodo medio que se busca; n sale múltiplo de 4) */
function m5RejillaSK(t0, t1, pm, r) { const n = Math.max(4, Math.round((t1 - t0) / pm / 4) * 4); let s = 0; for (let k = 0; k < n; k++) s += Math.pow(r, k / n); const p0 = (t1 - t0) / s, R = [t0]; for (let k = 0; k < n; k++) R.push(R[k] + p0 * Math.pow(r, k / n)); R[n] = t1; return R; }
const m5CadaSK = (t0, t1, p, f = t => t) => { const o = []; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
/* sonTocaSK sobre barras que no miden lo mismo (B = [instantes…]: el compás i va de B[i] a B[i + 1]): un compás cada vez; o.mel, o.nivel, o.tp y o.armonicos
   reciben (i, desde, hasta) */
function m5TocaSK(E, B, o) { const S = []; for (const [p, k0, n] of o.forma) for (let i = 0; i < n; i++) S.push([p, k0 + i]); let r = null;
  for (let i = 0; i < B.length - 1 && i < S.length; i++) { const q = { ...o, t0: B[i], compas: B[i + 1] - B[i], forma: [[S[i][0], S[i][1], 1]], _r: r }; for (const f of ['mel', 'nivel', 'tp', 'armonicos']) if (o[f]) q[f] = () => o[f](i, B[i], B[i + 1]); sonTocaSK(E, q); r = q._r; } }
Object.assign(VERSION_SK, {
  /* EL VALS CON EL SERVICIO DE TÉ: la viscosa (tuba ligada y celesta) y, en los tiempos 2 y 3, la cucharilla contra la taza; cada dos compases, la taza en su plato.
     Con nivel 1 (solo la tuba), la cucharilla se queda */
  te: { bus: 'sala', paso(s, A, t, v, I, put) { VERSION_SK.viscosa.paso(s, A, t, v, I, put); const o = I.o, niv = o.nivel ? o.nivel(I.b) : 2; if (!niv) return;
      if (niv < 2) { if (s === 2) put(t, a => m5CucharillaSK(a, .5 * v, I.k)); return; }
      if (s === 2 || s === 4) put(t, a => m5CucharillaSK(a, (s === 2 ? .8 : .55) * v, I.k * 2 + s, { n: s === 4 && I.k % 4 === 3 ? 3 : 1 })); if (s === 0 && I.k % 2 === 0) put(t + .02, a => m5PorcelanaSK(a, .5 * v, I.k, { f: 1750, dest: sonBusSK('sala') })); },
    mel(n, a, d, v, I) { VERSION_SK.viscosa.mel(n, a, d, v, I); } },
  /* EL MOZO (el montaje de devolver los Huecos): el tema en las botellas, ya entero, con contrabajo en pizzicato, tronco, bloques y claves */
  mozo: { bus: 'sala', paso(s, A, t, v, I, put) { if (s === 0) put(t, a => { sonPizzSK(A.r, a, 1.1 * v, .35); sonMaderaSK(a, .4 * v, 50, { tronco: true }); }); if (s === 3) put(t, a => sonPizzSK(A.r + 7 > 49 ? A.r - 5 : A.r + 7, a, .8 * v, .3));
      if (s === 2 || s === 5) put(t, a => sonMaderaSK(a, .28 * v, s === 2 ? 74 : 78)); if (s === 4) put(t, a => sonMaderaSK(a, .2 * v, 84, { claves: true })); },
    mel(n, a, d, v) { sonBotellaSK(n, a, Math.max(.2, d * .85), .95 * v, { pan: clamp((n - 70) / 16, -1, 1) }); sonPizzSK(n + 12, a, .35 * v, .2); } } });
/* EL VALS DE LA RECOLECTORA sobre las barras B (3 clacs cada una), compás a compás según quién habla: ella o nadie = todo; otro = solo la tuba (y la
   cucharilla); Grímr o un silencio = nada. o.nivel(b, desde, hasta) lo decide a mano (null = lo de siempre) */
function m5ValsSK(E, B, o = {}) { const esR = d => d.who === 'recolectora', esG = d => d.who === 'grimr';
  const niv = (b, a, z) => { const m = (a + z) / 2; if (o.nivel) { const x = o.nivel(b, a, z); if (x != null) return x; } if (SON_SK.mudos.some(([m0, m1]) => m >= m0 && m < m1)) return 0; if (m5HablanSK(a, z, esG) > .3) return 0; if (m5HablanSK(a, z, esR) > .12) return 2; return m5HablanSK(a, z) > .3 ? 1 : 2; };
  const n = B.length - 1, forma = []; for (let k = 0; k < n; k += 8) forma.push([(k / 8) % 2 ? 'B' : 'A', 0, Math.min(8, n - k)]);
  m5TocaSK(E, B, { ver: 'te', tema: TEMA_RECOLECTORA_SK, forma, nivel: niv, mel: (b, a, z) => niv(b, a, z) > 1, cuerdas: o.cuerdas, v: o.v ?? 1, desde: o.desde, hasta: o.hasta }); }
/* EL ACORDE DE GRÍMR, DESPLEGADO (la1 de pedal; mi♭3 · si♭3 · re4 · sol4 son sus parciales): los cuatro acordes del órgano del almacén */
const M5_GRIMR_SK = [[33, 45, 51, 58], [33, 45, 55, 58, 62], [33, 45, 51, 58, 62, 67], [33, 45, 50, 57, 62]];
/* el órgano de fuelle: el acorde k suena de T[k] a T[k + 1]. o.k0 (por cuál empieza), o.sinBajo (sin el la1), o.seco (el último se corta en T[n]: para los
   parones), o.crece (el último crece), o.calla(desde, hasta) → true = ese no suena, o.sinCruje */
function m5OrganoSK(E, T, v = 1, o = {}) { for (let k = 0; k < T.length - 1; k++) { const du = T[k + 1] - T[k], ult = k === T.length - 2, ns = M5_GRIMR_SK[(k + (o.k0 ?? 0)) % 4], kk = k; if (du < .3 || (o.calla && o.calla(T[k], T[k + 1]))) continue;
    E.push([T[k], a => { sonConBusSK(o.bus || 'sala', () => sonArmonioSK(o.sinBajo ? ns.slice(1) : ns, a, o.seco && ult ? du - .05 : du * 1.02, v, { atk: Math.min(o.atk ?? .9, du * .5), rel: o.seco && ult ? .04 : (o.rel ?? 1.1), aire: o.aire ?? .6, brillo: o.brillo ?? 1500, crece: ult ? (o.crece ?? 0) : 0 })); if (!o.sinCruje && kk % 2 === 0) m5CrujeSK(a + .2, .5 * v, kk + (o.s ?? 0)); }]); } }
/* LAS BOTELLAS: los compases K de la parte P sobre las barras B. o.falta(i, p, n) → esa botella solo da el soplo; o.silba(i, p, n) → SKI la silba encima;
   o.bajo: la garrafa (re3) al empezar cada compás; o.hasta */
function m5BotellasSK(at, P, K, B, v = 1, o = {}) { K.forEach((k, i) => { if (i >= B.length - 1) return; const c = B[i + 1] - B[i];
    if (o.bajo && B[i] < (o.hasta ?? 1e9)) at(B[i], a => sonConBusSK('sala', () => sonBotellaSK(50, a, c * .8, .7 * v, { pan: -.5, aire: .6 })));
    for (const [p, n, d] of P.mels[k % P.mels.length]) { const t = B[i] + p / 6 * c, du = Math.max(.25, d * c / 6 * .82), falta = !!(o.falta && o.falta(i, p, n)), silba = !!(o.silba && o.silba(i, p, n)); if (t >= (o.hasta ?? 1e9)) continue;
      at(t, a => sonConBusSK('sala', () => { sonBotellaSK(n, a, du, v, { vacia: falta, pan: clamp((n - 68) / 14, -1, 1) }); if (silba) sonSilbaSK(n + 12, a, du, .7 * v); })); } }); }
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* Por escena (SON_SK.SKINV…), para que los lean las escenas. Lo que dibujan los directores manda: cada módulo de escenas publica <prefijo>TiemposSK() (invTiemposSK,
   visTiemposSK, vueTiemposSK…) en la forma {SKINV: {clave: segundo, …}, …}; se leen todas, con guarda. Cada clave se lee con su forma: nu (un instante), par
   ([desde, hasta…]: si llega un número, se desplaza la reserva), li (una lista de instantes: [] = no suena). Lo que falte sale de las marcas de 07_dialogos.js.
   LAS CLAVES QUE SE LEEN (entre paréntesis, de dónde salen si nadie las publica):
     SKINV  tapa (tapa) · arranca (come − 0,1) · masca [come + 0,3 …] · apoya (apoya; si llega [va, apoya el codo], el codo) · pasos [echa a andar, llega] (nada) ·
            huella (la bota que sella; nada) · cede (la estantería que se vence; nada) · polvo (la nube; nada)
     SKPAR  cruz (cruz) · abaco [tras cada partida de Grímr] · toques [presente1 − 0,4, alto − 0,45] (la punta de la lengua) · lengua [[sale, se recoge]…] (nada) ·
            pisa (otra huella: sella; nada) · anda {ski} (andar) · cuadra [presente1 + 0,6] · cuadraTodo (columna + 1,0) ·
            dedos [sobra − 1,6 …] · pluma [consta + 0,2, consta + 1,8] · baba (baba) · rastro (rastro) · pasos [andar + 0,1 … cada 0,5] (los impares sellan)
     SKPAS  pasos [desde, hasta] (A … cajas: un paso cada 0,37 s) · huele {va, lee, rodea} (pelusas + 0,2 … ; pelusas + 2,9) · runas (cajas) · abre [empieza, …, saca
            el papel] (abre) · prueba [toques] (prueba) · estira (cuello) · mano (nada) · guarda [guarda, guarda + 0,9] · come (guarda + 1,5) · estatua (estatua)
     SKVIS  entra (nave) · chistera (chistera) · inclina (inclina) · esconden (silencio + 0,15) · tiembla [silencio + 0,5, silencio + 2,2] · sirve [sirve, sirve + 1,7] ·
            costados (costados) · lengua (lengua) · firma [firma, firma + 1,3]
     SKBUL  trepa [trepa, balda − 0,3] · carga (carga) · pecho (pecho) · mano (mano) · depie (depie) · etiquetas [etiqueta + 0,3, skuggi, y siete de todos a igual,
            cada vez más juntas] · te (te)
     SKDOC  baja [baja, baja + 1,8] · lotes [lote1, lote2, lote3] · lameton (lameton + 2,2) · chillidos [chillido, chillido + 0,55] ·
            estampida [estampida, peligro − 0,2] · saltan [estampida + 0,9, + 1,7, + 2,4] · tapa (tapa)
     SKVUE  planta (planta) · puntal (ganga) · recta [recta, boing] · boing (boing) · resbala [boing + 0,25, nobasta + 1,1] · topetazo (topetazo) · calzo (calzo) ·
            huecos [guardia + 1,5; siete desde caen + 0,4, cada dos golpes de la rejilla; blup + 1,2]: los nueve que encajan, en orden · falta (falta) · blup (blup) ·
            polvo (polvo) · crac (crac) · eter [eter, eter + 2,2] · mueve [mueve + 0,3, mueve + 1,2] · viaje [viaje, plop] · plop (plop) ·
            escribe [escribe + 0,2, pareja − 0,3] · pareja (pareja) · eco (eco)
     SKNUE  sube [montaje + 0,9, + 2,1, + 3,3, + 4,5 (de dos en dos) y pequeno + 1,2] · levantan [montaje + 1,5 … cada 2,3] · manga (pequeno + 2,0) · vuelven (pequeno + 2,8) ·
            mesa [mesa, mesa + 0,45] · lee (lee) · cuadra (tarda − 0,35) · tarda (tarda + 0,6) · verguenza (verguenza) · tarro [tarro, + 1,1, + 1,6, + 2,7] ·
            pliega (pliega) · seva [seva, seva + 2,4] · aplana [seva + 2,4, pedidos − 0,4] · pedidos (pedidos) · palpa [palpa + 0,3, + 0,9, + 1,4]
     SKDEC  descuelga (descuelga) · escribe [escribe, piensa − 0,3] · nohayprisa [nohayprisa, cuelga − 0,3] · cuelga (cuelga) · sienta (sienta) · hombro (hombro) ·
            pierna (pierna) · rasca [pierna + 1,0, anota] · anota [anota, pagina − 0,1] · cierra (cierra)
     SKSAL  cuadra (cuadra + 1,3) · baja [cuadra + 0,6, + 2,1] · brilla [brilla, abre] · cierra (brilla + 0,6) · traga (brilla + 1,1) · abre (abre) · atras (atras) · cae [cae, porcelana] ·
            ojo (porcelana + 1,7): EL CLIC
     SKFIN  losa (piedra)
   LO QUE NO SE MUEVE (sale de las marcas o de clacsSK()): cada clac, los carámbanos (frioN − 0,3; FRIO − 0,04), los parones (mudos) y los compases de cada música,
   que aquí se publican para la imagen: SON_SK.SKPAR.compases (4 clacs), SKVIS.vals y SKDOC.vals (3 clacs), SKBUL.compases, SKVUE.rejilla (los golpes del ostinato)
   y SKVUE.tema, SKNUE.tema, SKDEC.tema, SKSAL.tema ({t0, compas}). */
function m5TiemposSK(soloMarcas) { const I = SKINV, P = SKPAR, S = SKPAS, V = SKVIS, B = SKBUL, D = SKDOC, U = SKVUE, N = SKNUE, C = SKDEC, Z = SKSAL, F = SKFIN;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const Dd = {}; if (!soloMarcas) for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m5|cab|son)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue;
    const r = lee(globalThis[k]); for (const q in r) if (/^SK[A-Z]{3}$/.test(q) && ob(r[q]) === r[q]) Dd[q] = Object.assign(Dd[q] || {}, r[q]); }
  const dI = ob(Dd.SKINV), dP = ob(Dd.SKPAR), dS = ob(Dd.SKPAS), dV = ob(Dd.SKVIS), dB = ob(Dd.SKBUL), dD = ob(Dd.SKDOC), dU = ob(Dd.SKVUE), dN = ob(Dd.SKNUE), dC = ob(Dd.SKDEC), dZ = ob(Dd.SKSAL), dF = ob(Dd.SKFIN);
  const num = x => typeof x === 'number' && isFinite(x);
  const nu = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][0] : o[k]; return num(x) ? x : def; };
  const par = (o, k, def) => { let x = o[k]; if (num(x)) x = [x]; if (!Array.isArray(x) || !x.length || !x.every(num)) return def; const r = def.map((d, i) => i < x.length ? x[i] : d + x[x.length - 1] - def[x.length - 1]); for (let i = 1; i < r.length; i++) r[i] = Math.max(r[i], r[i - 1] + .05); return r; };
  const li = (o, k, def) => { const x = o[k]; if (num(x)) return [x]; if (!Array.isArray(x)) return def; return x.map(y => Array.isArray(y) ? y[0] : y).filter(num); };
  const cada = m5CadaSK, ult = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][o[k].length - 1] : o[k]; return num(x) ? x : def; };
  const tramo = (o, k, p, d0 = .1, d1 = .05) => { const x = o[k]; return Array.isArray(x) && x.length === 2 && x.every(num) && x[1] - x[0] > p ? cada(x[0] + d0, x[1] - d1, p) : null; };
  const lejosDe = (L, ts, d = .22) => L.filter(t => !ts.some(u => num(u) && Math.abs(t - u) < d));
  /* la rejilla del ostinato de SKVUE y los Huecos que caen sobre ella */
  const rej = m5RejillaSK(U.clac1, U.nobasta + .9, .41, .86).concat(m5RejillaSK(U.nobasta + .9, U.diez, .34, .78).slice(1));
  const caen = (() => { let k = rej.findIndex(t => t >= U.caen + .4); if (k < 0) return cada(U.caen + .5, U.caen + 5, .65); if (k % 2) k++; const o = []; for (let j = 0; j < 7; j++) o.push(rej[Math.min(rej.length - 1, k + 2 * j)]); return o; })();
  const anda = ob(dP.anda), pasosPar = lejosDe(cada((num(anda.ski) ? anda.ski : P.andar) + .1, P.END - .05, .5), [dP.pisa]), pasosPas = (tramo(dS, 'pasos', .37, .15, .3) || cada(S.A + .15, S.cajas - .3, .5)).concat(cada(S.guarda + 1.6, S.estatua + .3, .5), cada((S.anotandoE ?? S.anotando + 1.6) + .2, S.END - .05, .5));
  const tDiez = U.diez + .35, viaje = par(dU, 'viaje', [U.viaje, U.plop]), eco = nu(dU, 'eco', U.eco);
  return {
    lugares: [[0, 'negro'], [I.A, 'pasillo'], [S.A, 'paseo'], [V.A, 'nave'], [viaje[0], 'frascos'], [eco - .4, 'nave'], [Z.cae, 'nada'], [F.A, 'fin']],
    /* LOS PARONES: [desde, hasta, cuánto ambiente queda, ¿sin la piedra de Grímr?] */
    mudos: [[I.clac - .03, I.clac + 3, 1], [P.silencio - .02, P.columna - .2, 1], [P.nocontesta, P.frio1 - .45, .8], [S.escucha, S.pordelante - .2, .8], [V.FRIO - .06, V.torpeza - .25, 1],
      [B.para, B.igual - .05, .5, true], [U.calla, U.END, .15], [Z.nocontesta, Z.cae, .7]],
    agacheEsp: [[D.A, D.END, .24], [U.A, U.diez, .22]],
    frios: [P.frio1, S.frio2, V.frio3, V.frio4, B.frio5, U.frio6, U.frio7],
    SKINV: { pasos: lejosDe(tramo(dI, 'pasos', .45) || [], [dI.huella]), huella: nu(dI, 'huella', null), cede: nu(dI, 'cede', null), polvo: nu(dI, 'polvo', null), tapa: nu(dI, 'tapa', I.tapa), organo: [I.mira, I.mira + 4.3, I.almacen + 2.6, I.frascos, I.come + 1.1, I.paraque, I.apoya, I.clac], arranca: nu(dI, 'arranca', I.come - .1), masca: li(dI, 'masca', cada(I.come + .3, I.vacias - .3, .31)), apoya: ult(dI, 'apoya', I.apoya) },
    SKPAR: { compases: m5CompasesSK(I.lejos - .4, P.nocontesta, 4), cruz: nu(dP, 'cruz', P.cruz), abaco: li(dP, 'abaco', [P.pierna + 2.6, P.indice + 1.4, P.indice + 3.3, P.asientos + 2.4, P.asientos + 4.6]), lengua: li(dP, 'toques', [P.presente1 - .4, P.alto - .45]), saca: (Array.isArray(dP.lengua) ? dP.lengua : []).filter(x => Array.isArray(x) && x.length > 1 && x.every(num)), pisa: nu(dP, 'pisa', null),
      cuadra: li(dP, 'cuadra', [P.presente1 + .6]), cuadraTodo: nu(dP, 'cuadraTodo', P.columna + 1.0), dedos: li(dP, 'dedos', cada(P.sobra - 1.6, P.sobra - .15, .3)), pluma: par(dP, 'pluma', [P.consta + .2, P.consta + 1.8]),
      baba: nu(dP, 'baba', P.baba), rastro: nu(dP, 'rastro', P.rastro), pasos: li(dP, 'pasos', pasosPar) },   /* saca: [[sale, se recoge]…] de la lengua en cada partida; lengua: sus toques */
    SKPAS: { pasos: Array.isArray(dS.pasos) && dS.pasos.length > 2 ? li(dS, 'pasos', pasosPas) : pasosPas, tramos: [[P.andar, S.cajas - .2], [S.guarda + 1.4, S.estatua + .4]], pelusas: li(dS, 'pelusas', num(ob(dS.huele).va) && num(ob(dS.huele).lee) ? [dS.huele.va + .2, dS.huele.lee, dS.huele.lee + .7] : [S.pelusas + .2, S.pelusas + 1.4, S.pelusas + 2.4]), rodea: nu(ob(dS.huele), 'rodea', nu(dS, 'rodea', S.pelusas + 2.9)), runas: nu(dS, 'runas', S.cajas),
      abre: nu(dS, 'abre', S.abre), papel: Array.isArray(dS.abre) && num(dS.abre[3]) ? dS.abre[3] : null, prueba: li(dS, 'prueba', [S.prueba]), estira: nu(dS, 'estira', S.cuello), mano: nu(dS, 'mano', null), guarda: par(dS, 'guarda', [S.guarda, S.guarda + .9]), etiqueta: nu(dS, 'come', nu(dS, 'etiqueta', S.guarda + 1.5)), estatua: nu(dS, 'estatua', S.estatua) },
    SKVIS: { vals: m5CompasesSK(V.nave, V.END - .3, 3), entra: nu(dV, 'entra', V.nave), chistera: nu(dV, 'chistera', V.chistera), inclina: nu(dV, 'inclina', V.inclina), esconden: nu(dV, 'esconden', V.silencio + .15), tiembla: par(dV, 'tiembla', [V.silencio + .5, V.silencio + 2.2]),
      sirve: par(dV, 'sirve', [V.sirve, V.sirve + 1.7]), costados: nu(dV, 'costados', V.costados), lengua: nu(dV, 'lengua', V.lengua), firma: par(dV, 'firma', [V.firma, V.firma + 1.3]) },
    SKBUL: { compases: m5CompasesSK(B.balda, B.pecho, 4), compases2: m5CompasesSK(B.mano, B.para - 1, 4), organo: m5CompasesSK(B.depie, B.para - 3, 8).filter(t => t < B.para - 2.5).concat([B.para]), trepa: par(dB, 'trepa', [B.trepa, B.balda - .3]), carga: nu(dB, 'carga', B.carga), pecho: nu(dB, 'pecho', B.pecho),
      mano: nu(dB, 'mano', B.mano), depie: nu(dB, 'depie', B.depie), etiquetas: li(dB, 'etiquetas', [B.etiqueta + .3, B.skuggi].concat(cada(0, 7, 1, (x, k) => B.todos + (B.igual - .5 - B.todos) * (1 - Math.pow(1 - k / 7, 1.7))))), te: nu(dB, 'te', B.te) },
    SKDOC: { vals: m5CompasesSK(D.A, D.chillido - .2, 3), baja: par(dD, 'baja', [D.baja, D.baja + 1.8]), lotes: li(dD, 'lotes', [D.lote1, D.lote2, D.lote3]), lameton: nu(dD, 'lameton', D.lameton + 2.2), chillidos: li(dD, 'chillidos', [D.chillido, D.chillido + .55]),
      estampida: par(dD, 'estampida', [D.estampida, D.peligro - .2]), saltan: li(dD, 'saltan', [D.estampida + .9, D.estampida + 1.7, D.estampida + 2.4]), tapa: nu(dD, 'tapa', D.tapa) },
    SKVUE: { rejilla: rej, tema: { t0: tDiez, compas: (U.clac2 - tDiez) / 2.5 }, planta: nu(dU, 'planta', U.planta), puntal: nu(dU, 'puntal', U.ganga), recta: par(dU, 'recta', [U.recta, U.boing]), boing: nu(dU, 'boing', U.boing), resbala: li(dU, 'resbala', [U.boing + .25, U.nobasta + 1.1]),
      topetazo: nu(dU, 'topetazo', U.topetazo), calzo: nu(dU, 'calzo', U.calzo), huecos: li(dU, 'huecos', [U.guardia + 1.5].concat(caen, [U.blup + 1.2])), falta: nu(dU, 'falta', U.falta), blup: nu(dU, 'blup', U.blup), polvo: nu(dU, 'polvo', U.polvo), crac: nu(dU, 'crac', U.crac),
      eter: par(dU, 'eter', [U.eter, U.eter + 2.2]), mueve: li(dU, 'mueve', [U.mueve + .3, U.mueve + 1.2]), viaje, plop: nu(dU, 'plop', U.plop), escribe: par(dU, 'escribe', [U.escribe + .2, U.pareja - .3]), pareja: nu(dU, 'pareja', U.pareja), eco },
    SKNUE: { tema: { t0: N.montaje, compas: (N.llevados - .25 - N.montaje) / 8 }, vals: cada(N.tarro - .2, N.seva + 2.2, 1.95), sube: li(dN, 'sube', [N.montaje + .9, N.montaje + 2.1, N.montaje + 3.3, N.montaje + 4.5, N.pequeno + 1.2]), levantan: li(dN, 'levantan', cada(N.montaje + 1.5, N.llevados - .5, 2.3)),
      manga: nu(dN, 'manga', N.pequeno + 2.0), vuelven: nu(dN, 'vuelven', N.pequeno + 2.8), mesa: li(dN, 'mesa', [N.mesa, N.mesa + .45]), lee: nu(dN, 'lee', N.lee), cuadra: nu(dN, 'cuadra', N.tarda - .35), tarda: nu(dN, 'tarda', N.tarda + .6), verguenza: nu(dN, 'verguenza', N.verguenza),
      tarro: par(dN, 'tarro', [N.tarro, N.tarro + 1.1, N.tarro + 1.6, N.tarro + 2.7]), pliega: nu(dN, 'pliega', N.pliega), seva: par(dN, 'seva', [N.seva, N.seva + 2.4]), aplana: par(dN, 'aplana', [N.seva + 2.4, N.pedidos - .4]), pedidos: nu(dN, 'pedidos', N.pedidos),
      palpa: li(dN, 'palpa', [N.palpa + .3, N.palpa + .9, N.palpa + 1.4]) },
    SKDEC: { tema: { t0: C.ve, compas: (C.pagina + .5 - C.ve) / 20, fin: C.pagina + .5 }, descuelga: nu(dC, 'descuelga', C.descuelga), escribe: par(dC, 'escribe', [C.escribe, C.piensa - .3]), nohayprisa: par(dC, 'nohayprisa', [C.nohayprisa, C.cuelga - .3]), cuelga: nu(dC, 'cuelga', C.cuelga),
      sienta: nu(dC, 'sienta', C.sienta), hombro: nu(dC, 'hombro', C.hombro), pierna: nu(dC, 'pierna', C.pierna), rasca: par(dC, 'rasca', [C.pierna + 1.0, C.anota]), anota: par(dC, 'anota', [C.anota, C.pagina - .1]), cierra: nu(dC, 'cierra', C.cierra) },
    SKSAL: { tema: { t0: Z.espera - .2, compas: 1, n: Math.max(1, Math.floor((Z.abre - Z.espera + .2) / 1)) }, cuadra: nu(dZ, 'cuadra', Z.cuadra + 1.3), brilla: par(dZ, 'brilla', [Z.brilla, Z.abre]), baja: par(dZ, 'baja', [Z.cuadra + .6, Z.cuadra + 2.1]), cierra: nu(dZ, 'cierra', Z.brilla + .6), traga: nu(dZ, 'traga', Z.brilla + 1.1),
      abre: nu(dZ, 'abre', Z.abre), atras: nu(dZ, 'atras', Z.atras), cae: par(dZ, 'cae', [Z.cae, Z.porcelana]), ojo: nu(dZ, 'ojo', Z.porcelana + 1.7) },
    SKFIN: { losa: nu(dF, 'losa', F.piedra), clac: F.clac, creditos: { t0: F.creditos, compas: .952 } } }; }
const SON_SK = m5TiemposSK();   /* y otra vez al montar la partitura (filmEventsSK), con todo cargado */
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* GRÍMR: su piedra medio segundo antes de cada línea (como siempre), menos en el gran silencio de SKBUL (ahí habla desnudo); floja en los «Hace frío» (el
   carámbano ya ha sonado) y en el HACE FRÍO el carámbano enorme va encima de la frase y la piedra llega DESPUÉS, al acabar (FRIOE), y retumba en el silencio: medio segundo antes tapaba el
   final de la Recolectora (a la que corta) y encima de la frase, la frase */
function m5GrimrSK(E, at) { const X = SON_SK; for (const d of DLG) if (d.who === 'grimr') { if (X.mudos.some(([a, b, , sin]) => sin && d.t >= a && d.t < b)) continue;
    const FR = Math.abs(d.t - SKVIS.FRIO) < .02, v = FR ? 1.7 : X.frios.some(f => Math.abs(d.t - f) < .02) ? .5 : d.txt.length < 7 ? .75 : 1; at(FR ? (SKVIS.FRIOE ?? d.t + 1.4) - .05 : Math.max(0, d.t - .55), a => sonGrimrSK(a, FR ? 1.5 : v)); } }
/* EL DOMINÓ: cada clac de clacsSK(). Las que se ven caer (la primera, la que le cae encima a SKI, la del montón y la última), grandes; más presente cuando SKI
   se para a escucharlo; en los parones el ambiente baja (kA del mudo) y el clac, que va por ese bus, se compensa para quedarse igual: es la sala la que contiene el aliento; y el suelto del final, muy lejos, con el eco largo */
function m5DominoSK(E, at) { const C = typeof clacsSK === 'function' ? clacsSK() : [], S = SKPAS, U = SKVUE;
  C.forEach((c, k) => { if (c.solo) { at(c.t, a => m5ClacSK(a, 1, c.lado, 2.4, { s: 3, eco: 2.2 })); return; }
    const o = { s: k }; let v = c.t > U.llegan && c.t < U.clac1 - .05 ? .6 : 1; if (k === 0 || [U.clac1, U.nobasta + .9, U.clac2].some(t => Math.abs(c.t - t) < .02)) { o.grande = true; v = .9; }
    if (c.t >= S.escucha - .1 && c.t < S.pordelante + 1.5) v = c.t < S.pordelante - .2 ? 2.2 : 1.6; else if (c.t >= SKBUL.para && c.t < SKBUL.igual - .05) v = 2; else if (c.t >= SKPAR.nocontesta && c.t < SKPAR.frio1 - .45) v = 1.25;
    else if (c.t >= SKDOC.A && c.t < U.llegan) v = .3;   /* mientras se discute en la mesa, que no tape */
    at(c.t, a => m5ClacSK(a, c.L, c.lado, v, o)); }); }
/* 1 · CERRADO POR INVENTARIO: casi nada (el aire del almacén; el fuelle coge aire en «Cerrado por inventario.»); cuando SKI MIRA por primera vez, el órgano
   despliega el acorde de Grímr (siete acordes muy lentos, con la madera que cruje) y crece mientras él se apoya… ¡CLAC!: se corta en seco. Luego, solo el dominó,
   que se aleja por la izquierda */
function m5InvSK(E, at) { const I = SKINV, X = SON_SK.SKINV;
  /* el cartel CERRADO POR INVENTARIO: las cadenas que corren, el golpe y el vaivén */ for (let k = 0; k < 7; k++) at(I.cerrado + .02 + k * .045, a => tone(1500 + 420 * hsh(k, 91), a, .05, .035, 'triangle', 1100, sonBusSK('sfxSala'), .002)); at(I.cerrado + .34, a => { m5ClacSK(a, .02, 0, .8, { s: 555 }); [523, 1187, 1741].forEach((f, k) => tone(f, a, .7 - .15 * k, .05, 'triangle', f * .995, sonBusSK('sfxSala'), .002)); }); at(I.cerrado + .9, a => m5CrujeSK(a, .5, 91, { dur: .4 }));
  at(I.cerrado - .3, a => sonConBusSK('sala', () => sonArmonioSK([33, 45], a, 2.6, .7, { atk: 1.2, rel: 1.4, aire: 1 })));
  at(X.tapa, a => m5TapaPliegoSK(a, 1));
  m5OrganoSK(E, X.organo, .9, { crece: .5, seco: true });
  at(I.frascos, a => { sonFrascosSK(a, .5, 4, 3, sonBusSK('lejos')); sonBrilloEterSK(a + .3, .3, sonBusSK('sala')); });
  at(X.arranca, a => m5ArrancaSK(a, 1, 1)); X.masca.forEach((t, k) => at(t, a => sonMasticaSK(a, 1, k)));
  at(X.apoya, a => { m5CrujeSK(a, 1.1, 5, { dur: .5 }); cloth(a + .1, .25, .4); }); if (X.cede != null) at(X.cede, a => { m5CrujeSK(a, 1.3, 6, { dur: .7 }); m5CrujeSK(a + .35, .9, 7, { dur: .4 }); });
  X.pasos.forEach((t, k) => at(t, a => m5PasoSK(a, .75, k + 140))); if (X.huella != null) at(X.huella, a => m5SellaSK(a, .9, 149)); if (X.polvo != null) at(X.polvo, a => m5PolvoSK(a, .8));
  at(I.miran + .2, a => m5PelusasSK(a, .5, 3, 2, { dest: sonBusSK('lejos') })); }
/* 2 · PARTIDA DOBLE: el recuento. Desde «muy lejos» (SKINV.lejos) el órgano vuelve, casi nada, un acorde cada 4 clacs; en `cruz` entra EL CONTRAPUNTO, tieso:
   la lengüeta grave de Grímr (blancas: la re | si♭ sol | la mi♭ | re la) y el clave de Pliego (negras, por movimiento contrario, con su mordente). Ábaco tras
   cada partida, la punta de la lengua, ¡chin! en «Presente.» y el cajón entero en «Lo negro cuadra.». Se callan los dos en «Silencio.» y, del todo, cuando
   Grímr no contesta. El carámbano, «Hace frío.»; la baba (re–mi♭ en la celesta: es ella); y a andar, con la bota que sella */
function m5ParSK(E, at) { const P = SKPAR, X = SON_SK.SKPAR, G = X.compases, BAJO = [[45, 50], [46, 43], [45, 51], [50, 45]], ALTO = [[76, 74, 77, 69], [74, 77, 79, 74], [73, 76, 79, 75], [74, 72, 70, 69]];
  const suena = t => t < P.nocontesta - .1 && !SON_SK.mudos.some(([a, b]) => t >= a - .05 && t < b); let k = 0;
  for (let i = 0; i < G.length - 1; i++) { const a0 = G[i], c = G[i + 1] - a0;
    if (a0 < P.cruz - .2) { const ns = M5_GRIMR_SK[i % 4].slice(1); at(a0, a => sonConBusSK('sala', () => sonArmonioSK(ns, a, c, .45, { atk: 1.1, rel: 1 }))); continue; }
    const kk = k++ % 4; BAJO[kk].forEach((n, j) => { const t = a0 + j * c / 2; if (suena(t)) at(t, a => sonConBusSK('mus', () => sonArmonioSK([n], a, c / 2 * .8, 1.5, { atk: .04, rel: .08, aire: .3, brillo: 900, fuelle: 0 }))); });
    ALTO[kk].forEach((n, j) => { const t = a0 + j * c / 4; if (suena(t)) at(t, a => sonConBusSK('mus', () => { sonClaveSK(n, a, c / 4 * .7, .8); if (j === 0 && kk % 2 === 1) sonClaveSK(n + 2, a + c / 16, c / 16, .5); })); }); }
  at(X.cruz, a => cloth(a, .4, .5)); X.abaco.forEach((t, j) => at(t, a => m5AbacoSK(a, 1, 2 + j % 2, j, { pan: -.3 }))); X.lengua.forEach((t, j) => at(t, a => m5LenguaSK(a, 1, 'toca', j)));
  X.saca.forEach(([s0, s1], j) => { at(s0, a => m5LenguaSK(a, .6, 'saca', j + 5)); at(s1, a => m5LenguaSK(a, .6, 'recoge', j + 5)); }); if (X.pisa != null) at(X.pisa, a => { m5SellaSK(a, 1, 39); m5PolvoSK(a + .05, .5); });
  X.cuadra.forEach(t => at(t, a => sonRegistradoraSK(a, .8, { sinCajon: true, pan: .3, dest: sonBusSK('sfxSala') }))); at(X.cuadraTodo, a => sonRegistradoraSK(a, .7, { pan: .3, dest: sonBusSK('sfxSala') }));
  X.dedos.forEach((t, j) => at(t, a => sonPizzSK(74 + [0, 2, 4, 5, 7][j % 5], a, .5, .12, sonBusSK('sfx'))));
  at(P.frio1 - .3, a => m5CarambanoSK(a, .55)); at(X.pluma[0], a => m5LapizSK(a, X.pluma[1] - X.pluma[0], .9, { s: 3 }));
  at(X.baba, a => { sonBabosaSK(a, 1.1, .3, { s: 7 }); sonConBusSK('sala', () => { sonCelestaSK(74, a + .2, .7); sonCelestaSK(75, a + .55, .6); }); sonFrascosSK(a + .7, .3, 2, 9, sonBusSK('lejos')); });
  at(X.rastro, a => sonConBusSK('sala', () => [62, 65, 69].forEach((n, i) => sonCelestaSK(n + 12, a + i * .28, .5 - i * .08))));
  X.pasos.forEach((t, j) => at(t, a => j % 2 ? m5SellaSK(a, .9, j) : m5PasoSK(a, .8, j))); }
/* 3 · EL PASEO: el clac está en la otra punta (un golpe sordo cada 0,63 s) y la música es casi nada: una nota de contrabajo en pizzicato por clac mientras
   andan (la re mi♭ re do si♭ sol…) y el órgano, un acorde cada 8 clacs. Las pelusas, las cajas con runas (un kantele grave), la caja que se abre, la lengua que
   prueba, «Ese no.» (una botella sola: re), la figura al fondo (dos botellas graves), el carámbano… y SE PARA A ESCUCHAR: todo calla y el clac suena, por
   primera vez, POR DELANTE (por la derecha). Desde «…vuelve», un timbal y un tic de claves en cada clac: el pulso ya aprieta */
function m5PasSK(E, at) { const S = SKPAS, X = SON_SK.SKPAS, C = m5ClacsEnSK(SKPAR.andar, S.END), ANDA = [45, 48, 50, 51, 50, 48, 46, 43], anda = t => X.tramos.some(([a, b]) => t >= a && t < b);
  C.forEach((c, k) => { if (anda(c.t)) at(c.t, a => sonConBusSK('sala', () => { sonPizzSK(ANDA[k % 8] - 12, a, 1.2, .4); sonPizzSK(ANDA[k % 8], a, .4, .25); if (k % 4 === 2) sonMaderaSK(a, .3, 74); })); });
  m5OrganoSK(E, m5CompasesSK(S.A, S.END, 8), .42, { sinBajo: true, atk: 1.4, rel: 1.4, calla: (a, b) => SON_SK.mudos.some(([m0, m1]) => a < m1 && b > m0 - 1) });
  X.pasos.forEach((t, k) => at(t, a => k % 2 ? m5SellaSK(a, .9, k + 20) : m5PasoSK(a, .8, k + 20)));
  X.pelusas.forEach((t, k) => at(t, a => m5PelusasSK(a, .7, 2 + k, k + 3, { pan: k % 2 ? .5 : -.5 }))); at(X.rodea, a => { for (let k = 0; k < 4; k++) m5PelusaSK(a + k * .3, .6, 50 + k, { pan: -.2 + .1 * k }); });
  at(X.runas, a => sonConBusSK('cueva', () => { sonKanteleSK(45, a, 3, .6); sonKanteleSK(51, a + .5, 3, .45); }));
  at(X.abre, a => m5TapaCajaSK(a, 1)); X.prueba.forEach((t, k) => at(t, a => m5LenguaSK(a, 1 - .2 * k, 'toca', 3 + k))); at(X.estira, a => cloth(a, .3, .4)); if (X.mano != null) at(X.mano, a => cloth(a, .2, .35)); if (X.papel != null) at(X.papel, a => paperFlip(a, .5)); at(S.sorpresa, a => sonConBusSK('sala', () => sonBotellaSK(62, a, 1.6, .8)));
  at(X.guarda[0], a => paperFlip(a, .7)); at(X.guarda[1], a => m5TapaCajaSK(a, .9, true)); at(X.etiqueta, a => m5ArrancaSK(a, .9, 2)); [0, 1, 2].forEach(k => at(X.etiqueta + .35 + k * .31, a => sonMasticaSK(a, .9, k + 5)));
  at(X.estatua, a => sonConBusSK('sala', () => { sonBotellaSK(50, a, 2.4, .7); sonBotellaSK(57, a + .9, 1.8, .5); }));
  at(S.frio2 - .3, a => m5CarambanoSK(a, .55));
  at(S.vuelve + 2.4, a => sonConBusSK('sala', () => sonTimbalSK(38, a, .5))); C.forEach(c => { if (c.t >= S.vuelve + 2.6) at(c.t, a => sonMaderaSK(a, .35, 79, { claves: true, dest: sonBusSK('sala'), pan: .3 })); }); }
/* 4 · LA VISITA: el vals de la Recolectora con cucharilla y porcelana, a tres clacs por compás (un clac por tiempo), de `nave` al final: entero cuando habla
   ella (o nadie), solo la tuba cuando habla SKI o Pliego y nada cuando habla Grímr. Los carámbanos (frio3, frio4: ese, con una taza a la vez) y EL ENORME en
   HACE FRÍO: todo calla hasta «Qué torpeza la mía»; en el silencio, las pelusas que se esconden y una taza que tiembla en su plato. Servir, los costados, la
   lengua de Pliego y la firma */
function m5VisSK(E, at) { const V = SKVIS, X = SON_SK.SKVIS;
  m5ValsSK(E, X.vals, { hasta: V.END });
  at(X.entra, a => { sonRuidoSK(a, 3.2, { type: 'highpass', f: 5200, vol: .004, atk: .8, rel: 1.5, dest: sonBusSK('sfxSala') }); m5PorcelanaSK(a + .9, .7, 2, { f: 1750 }); });
  at(X.chistera, a => { cloth(a, .25, .5); sonFrascosSK(a + .15, .7, 2, 1); }); at(V.frio3 - .3, a => m5CarambanoSK(a, .55));
  at(X.inclina, a => { sonBabosaSK(a, 1.2, .4, { s: 2 }); sonFrascosSK(a + .2, .9, 4, 2); });
  at(V.FRIO - .04, a => m5CarambanoSK(a, .9, true)); at(X.esconden, a => m5PelusasSK(a, .8, 7, 9, { abre: .4 })); at(X.tiembla[0], a => m5TiemblaSK(a, X.tiembla[1] - X.tiembla[0], 1, 1));
  at(V.frio4 - .3, a => { m5CarambanoSK(a, .55); m5PorcelanaSK(a, 1, 4, { f: 2600, dur: 1.4 }); });
  at(X.sirve[0], a => m5SirveSK(a, X.sirve[1] - X.sirve[0], 1)); at(X.sirve[1] + .15, a => m5PorcelanaSK(a, .8, 7, { f: 1900 }));
  at(X.costados, a => { sonBabosaSK(a, 1.4, .5, { s: 5, onda: 2.2 }); sonFrascosSK(a + .3, .8, 5, 6); }); at(X.lengua, a => m5LenguaSK(a, 1, 'saca', 1));
  at(X.firma[0], a => m5LapizSK(a, X.firma[1] - X.firma[0], 1.1, { s: 5 })); at(X.firma[1] + .1, a => m5LapizSK(a, .3, 1.1, { tacha: true })); }
/* 5 · LOS BULTOS: trepar; en la balda, LAS BOTELLAS (el tema en diez notas, con dos que no suenan: solo el soplo), a cuatro clacs por compás; el Hueco que se
   carga (una campana sorda); las pelusas del pecho; las dos manos juntas: otra vez las botellas, más flojas, y el órgano por debajo, que crece hasta «No.
   Frío, no.» y EN `para` TODO SE CORTA. Hasta `igual`: el clac, lejos, el aire de la sala y, al final, las etiquetas que giran cada vez más deprisa. Después,
   un acorde del órgano casi inaudible, «re la si» en el arpa tras «Lo acorté y todo.»… y desde abajo, la tuba del vals y una cucharilla: se enfría el té */
function m5BulSK(E, at) { const B = SKBUL, X = SON_SK.SKBUL, T = TEMA_SK.A, falta = (i, p, n) => n === 72 || (i === 2 && p === 3);
  m5TrepaSK(at, X.trepa[0], X.trepa[1], 1, 1);
  m5BotellasSK(at, T, [0, 1, 7], X.compases, .9, { falta }); m5BotellasSK(at, T, [0, 1, 7], X.compases2, .65, { falta, hasta: B.para - .6 });
  m5OrganoSK(E, X.organo, .8, { seco: true, crece: .6, atk: 1.2, sinCruje: true });
  at(X.carga, a => { m5HuecoSK(a, 50, 1, { sorda: true }); cloth(a + .1, .4, .5); }); at(X.pecho, a => m5PelusasSK(a, .7, 4, 21, { abre: .5, pan: 0 })); at(X.mano, a => cloth(a, .3, .3)); at(X.depie, a => m5HuecoSK(a, 45, .9, { sorda: true }));
  at(B.frio5 - .3, a => m5CarambanoSK(a, .55)); X.etiquetas.forEach((t, k) => at(t, a => m5EtiquetaSK(a, k < 2 ? .35 : .3, k)));
  at(B.facil - .2, a => sonConBusSK('sala', () => sonArmonioSK([45, 50, 57], a, Math.max(2, B.acorte - B.facil), .45, { atk: 2, rel: 2, aire: .8 })));
  { const t0 = Math.min(B.acorteE ?? B.acorte + 1.6, B.abajo - .3); [62, 69, 71].forEach((n, i) => at(t0 + i * .34, a => sonConBusSK('sala', () => sonArpaPedalSK(n + 12, a, 2.2, .7 - i * .08)))); }
  m5ValsSK(E, m5CompasesSK(X.te - .6, B.END + .5, 3), { nivel: () => 1, hasta: B.END }); at(X.te - .3, a => m5CucharillaSK(a, 1, 3, { n: 3, dest: sonBusSK('sfxSala') })); }
/* 6 · DOCUMENTACIÓN: el vals, ya deprisa (los clacs están cerca: tres por compás son 1,25 s); Brusca arranca, mastica y traga LOTE 1, 2 y 3; los frascos de
   la copia; el lametón (y el asco); dos chillidos… y LA ESTAMPIDA, con las tazas que saltan. «Peligro. Detrás.»: un timbal y, en cada clac, contrabajo y
   tronco (y claves a contratiempo) hasta que llegan. La tapa de la tetera */
function m5DocSK(E, at) { const D = SKDOC, X = SON_SK.SKDOC;
  m5TrepaSK(at, X.baja[0], X.baja[1], .8, 3); m5ValsSK(E, X.vals, { hasta: X.chillidos[0] - .1, v: .9 });
  X.lotes.forEach((t, k) => { at(t, a => m5ArrancaSK(a, 1, k + 3)); for (let j = 0; j < 3; j++) at(t + .4 + j * .31, a => sonMasticaSK(a, 1, k * 3 + j)); at(t + 1.45, a => m5TragaSK(a, .8)); });
  at(D.copia + 1.0, a => sonFrascosSK(a, .8, 2, 13)); at(X.lameton, a => m5LametonSK(a, 1)); at(X.lameton + .8, a => sonBalidoSK(a, .5, .35));
  X.chillidos.forEach((t, k) => at(t, a => m5PelusasSK(a, 1.2 + .3 * k, 3 + 4 * k, 30 + k, { abre: .15 })));
  at(X.estampida[0], a => m5EstampidaSK(a, X.estampida[1] - X.estampida[0], 1)); X.saltan.forEach((t, k) => at(t, a => m5SaltanSK(a, 1 - k * .1, k)));
  at(D.peligro - .1, a => sonConBusSK('sala', () => sonTimbalSK(38, a, .9)));
  const C = m5ClacsEnSK(D.peligro, SKVUE.llegan + .3); C.forEach((c, k) => { const g = ((C[k + 1] || {}).t ?? c.t + .4) - c.t; at(c.t, a => sonConBusSK('mus', () => { sonPizzSK([38, 38, 41, 39][k % 4], a, .9, .3); sonMaderaSK(a, k % 4 ? .2 : .35, 50, { tronco: true }); })); if (k % 2) at(c.t + g / 2, a => sonConBusSK('mus', () => sonMaderaSK(a, .3, 81, { claves: true }))); });
  at(X.tapa, a => m5TapaTeteraSK(a, .7)); }
/* 7 · LA VUELTA. LLEGAN: un tronco en cada ficha y los bloques rellenando entre ficha y ficha (se aprietan con ellas), un redoble de claves… ¡CLAC! AGUANTA: el
   ostinato de madera sobre la rejilla que se aprieta (troncos; desde el topetazo, bloques; desde la segunda ficha, claves a contratiempo y el órgano, un pedal
   que crece). Ganga de puntal: recta (una nota limpia) y ¡boing!; el topetazo; Pliego de calzo. LOS HUECOS encajan uno a uno sobre la rejilla, cada uno su nota
   de hierro: re2 (el de guardia) · la2 re3 fa#3 la3 do4 mi4 sol4 · y, tras el ¡blup!, si4. EN `diez`: el acorde de los nueve y EL TEMA ENTERO en las botellas (las
   dos notas que faltaban, con el silbido de SKI); el último «re» es la última ficha: ¡CLAC! Después: el polvo, una pelusa, EL CRAC (seco), el éter que sube y
   se cierra, los dos hombros (iguales), dos notas de arpa iguales tras «Es simétrico.», el viaje hasta los frascos (el órgano y la caja de música), EL PLOP, el
   lápiz que escribe solo, la pareja de frascos, el plop que llega a la nave con eco, los dos últimos carámbanos… y, en `calla`, ni el aire */
function m5VueSK(E, at) { const U = SKVUE, X = SON_SK.SKVUE, T = TEMA_SK.A, mad = (a, v, n, o) => sonConBusSK('mus', () => sonMaderaSK(a, v, n, o)), sala = () => sonBusSK('sfxSala');
  const L = m5ClacsEnSK(U.llegan + .3, U.clac1 + .01); L.forEach((c, k) => { at(c.t, a => mad(a, .4 + .03 * k, 50, { tronco: true })); const z = L[k + 1]; if (!z) return; const g = z.t - c.t, n = g > .6 ? 3 : g > .3 ? 2 : 1; for (let j = 1; j < n; j++) at(c.t + g * j / n, a => mad(a, .4 + .03 * k, j % 2 ? 76 : 72)); });
  for (let j = 0; j < 8; j++) at(U.clac1 - .7 + j * .085, a => mad(a, .25 + .06 * j, 84, { claves: true }));
  at(X.planta, a => { m5PasoSK(a, 1.2, 3); m5PasoSK(a + .18, 1.2, 4); cloth(a + .1, .3, .5); });
  const R = X.rejilla, fase = t => t < U.topetazo ? 1 : t < U.nobasta + .9 ? 2 : t < U.caen ? 3 : t < U.falta ? 4 : 5;
  R.forEach((t, k) => { if (k === 0 || t >= U.diez - .05) return; const f = fase(t), g = (R[k + 1] ?? t + .3) - t, b = k % 4;
    at(t, a => { if (f === 5) { mad(a, .3, 84, { claves: true }); return; } if (b === 0) { mad(a, .8, 50, { tronco: true }); sonConBusSK('mus', () => sonPizzSK(38, a, 1.2, .3)); } else if (b === 2) mad(a, .55, 45, { tronco: true }); else if (f > 1) mad(a, .45, b === 1 ? 72 : 76); });
    if (f === 3 || f === 4) at(t + g / 2, a => mad(a, .3, 84, { claves: true })); });
  at(U.nobasta + .9, a => sonConBusSK('sala', () => sonArmonioSK([33, 45, 51], a, U.falta - U.nobasta - .9, .8, { atk: 3, rel: .3, crece: .7 })));
  at(X.puntal, a => { noiseHit(a, .04, { type: 'bandpass', f: 1500, q: 2, vol: .2, dest: sala() }); tone(180, a, .12, .14, 'triangle', 110, sala(), .002); m5CrujeSK(a + .1, .9, 71, { dur: .8 }); });
  at(X.recta[0], a => m5RectaSK(a, X.recta[1] - X.recta[0], 1)); at(X.boing, a => m5BoingSK(a, 1.2)); X.resbala.forEach((t, k) => at(t, a => { noiseHit(a, .3, { type: 'bandpass', f: 700, f2: 300, q: 1.5, vol: .14, atk: .03, dest: sala() }); m5CrujeSK(a, .8, 80 + k, { dur: .35 }); }));
  [0, 1, 2, 3].forEach(k => at(X.topetazo - .62 + k * .13, a => m5PasoSK(a, .6 + .1 * k, 60 + k, { pan: -.6 + .15 * k }))); at(X.topetazo, a => { m5TopetazoSK(a, .8); sonBalidoSK(a + .15, .4, .3); });
  at(X.calzo, a => { noiseHit(a, .03, { type: 'bandpass', f: 1000, q: 2, vol: .16, dest: sala() }); tone(230, a, .08, .1, 'triangle', 160, sala(), .002); m5TapaPliegoSK(a + .1, .6, true); });
  at(U.guardia, a => { for (let k = 0; k < 5; k++) noiseHit(a + k * .07, .03, { type: 'bandpass', f: 700 + 200 * hsh(k, 3), q: 2, vol: .08, dest: sala() }); whoosh(a + .9, .5, .5, 500, 200); });
  X.huecos.forEach((t, k) => { at(t, a => m5HuecoSK(a, M5_HUECOS_SK[k % 9], k ? .7 : .85, { pan: -.6 + .15 * (k % 9) })); if (k && k < 8) at(t - .38, a => { noiseHit(a, .03, { type: 'bandpass', f: 600, q: 1.5, vol: .12, dest: sala() }); whoosh(a + .05, .3, .35, 600, 250); }); });
  at(X.falta, a => { m5CrujeSK(a, 1.3, 95, { dur: 1.1 }); m5CrujeSK(a + .8, 1.1, 96, { dur: .8 }); });
  at(U.permitame - .2, a => sonConBusSK('sala', () => { sonTubaLigadaSK(38, a, 1.2, .8, { desde: 33 }); [65, 69, 74].forEach((n, i) => sonCelestaSK(n + 12, a + .4 + i * .22, .5)); m5CucharillaSK(a + .4, .7, 2, { n: 2 }); }));
  at(X.blup, a => m5BlupSK(a, 1.2));
  at(U.diez, a => { M5_HUECOS_SK.forEach((n, k) => m5HuecoSK(a + k * .035, n, .45, { pan: -.6 + .15 * k, dur: 1.4 })); sonConBusSK('sala', () => sonTimbalSK(38, a, .6)); });
  { const t0 = X.tema.t0, c = X.tema.compas; m5BotellasSK(at, T, [0, 1, 7], [t0, t0 + c, t0 + 2 * c, t0 + 3 * c], 1.15, { silba: (i, p, n) => n === 72 || (i === 2 && p === 3), bajo: true }); }
  at(X.polvo, a => { m5PolvoSK(a, 1); m5PelusaSK(a + .25, 1, 7, { pan: 0 }); });
  at(X.crac, a => m5CracSK(a, .7)); at(X.eter[0], a => sonEterSK(a, X.eter[1] - X.eter[0], .45));
  X.mueve.forEach((t, k) => at(t, a => { cloth(a, .25, .4); tone(NT(38), a, .25, .05, 'sine', NT(39), sonPanSK(sonBusSK('sfx'), k ? .5 : -.5), .03); }));
  { const t = (U.simetricoE ?? U.simetrico + 1.6) + .1; [-.5, .5].forEach((p, k) => at(t + k * .5, a => sonArpaPedalSK(62, a, 1.6, .7, { dest: sonPanSK(sonBusSK('sala'), p) }))); }
  at(X.viaje[0], a => { const du = Math.max(1, X.viaje[1] - X.viaje[0]); sonRuidoSK(a, du, { type: 'bandpass', f: 500, f2: 1100, q: .7, vol: .03, atk: du * .5, rel: .4, dest: sala() }); sonConBusSK('sala', () => sonArmonioSK(M5_GRIMR_SK[2].slice(1), a, du - .2, .6, { atk: 1.2, rel: .5 }));
    [62, 69, 70].forEach((n, i) => sonCajitaSK(n + 12, a + du * (.35 + .18 * i), .6, (hsh(i, 5) - .5) * 30)); });
  at(X.plop, a => { m5PlopSK(a, 1.3); sonFrascoSK(a + .15, .7); }); at(X.escribe[0], a => m5LapizSK(a, X.escribe[1] - X.escribe[0], 1, { s: 9 }));
  at(X.pareja, a => { m5PorcelanaSK(a, .9, 1, { f: 1480, dur: 2, pan: -.2 }); m5PorcelanaSK(a + .28, .9, 1, { f: 1480, dur: 2, pan: .2 }); });
  at(X.eco, a => { m5PlopSK(a, 1.6, { dest: sonBusSK('lejos') }); m5PlopSK(a + .42, .7, { dest: sonPanSK(sonBusSK('muylejos'), -.5) }); m5PlopSK(a + .86, .4, { dest: sonPanSK(sonBusSK('muylejos'), .5) }); m5PlopSK(a + 1.3, .2, { dest: sonBusSK('muylejos') }); });
  at(U.frio6 - .3, a => m5CarambanoSK(a, .55)); at(U.frio7 - .3, a => m5CarambanoSK(a, .55)); }
/* 8 · NUEVE BULTOS: el montaje, con el tema ENTERO en las botellas (el mozo: contrabajo, tronco, bloques y claves), ocho compases hasta «Nueve bultos.
   Llevados.». Los Huecos vuelven a su sitio de dos en dos (campanas sordas a pares) y, al fondo, las pelusas levantan las estanterías (el crujido, el clac al
   revés y su coro). ¡Chin! en «Cumplido.»; la tuba que se cae mientras ella tarda; el órgano, cálido, en «Lo has hecho bien.», y la piedra de Grímr bajo el
   «Se anota.» de SKI. El tarro y el lápiz, el vals de despedida, la mesa plegada, deslizarse, aplanarse bajo la puerta, PEDIDOS · CERRADO (un segundo de más:
   la piedra, muy floja) y la puerta, palpada */
function m5NueSK(E, at) { const N = SKNUE, X = SON_SK.SKNUE, W = X.tema;
  sonTocaSK(E, { ver: 'mozo', t0: W.t0, compas: W.compas, forma: [['A', 0, 8]], v: 1 }); at(W.t0 + 8 * W.compas, a => sonConBusSK('sala', () => { sonBotellaSK(62, a, 1.2, 1); sonBotellaSK(50, a, 1.4, .8, { pan: -.5 }); sonPizzSK(38, a, 1, .4); }));
  X.sube.forEach((t, k) => at(t, a => { m5HuecoSK(a, M5_HUECOS_SK[k * 2 % 9], .7, { sorda: true, pan: -.3 }); if (k < 4) m5HuecoSK(a + .12, M5_HUECOS_SK[(k * 2 + 1) % 9], .7, { sorda: true, pan: .3 }); m5CrujeSK(a + .2, .5, k + 30, { dur: .25 }); }));
  X.levantan.forEach((t, k) => at(t, a => { const d = sonBusSK('lejos'); m5CrujeSK(a, 1.6, k + 40, { dur: .9, dest: d }); m5ClacSK(a + .9, .55, 1, .8, { s: k + 900 }); m5PelusasSK(a + .2, .8, 5, k + 60, { dest: d, abre: .6 }); }));
  at(X.manga, a => cloth(a, .5, .5)); at(X.vuelven, a => m5PelusasSK(a, .7, 4, 71, { abre: .5 })); X.mesa.forEach((t, k) => at(t, a => m5PasoSK(a, .8, k + 90)));
  at(X.lee, a => m5LenguaSK(a, 1, 'saca', 2)); at(X.cuadra, a => sonRegistradoraSK(a, 1, { pan: .3, dest: sonBusSK('sfxSala') }));
  at(X.tarda, a => sonConBusSK('sala', () => sonTubaLigadaSK(45, a, 1.8, .7, { desde: 50, cae: -5 }))); at(X.verguenza, a => { cloth(a, .3, .5); sonFrascosSK(a + .2, .5, 2, 15); });
  at(N.bien + .2, a => sonConBusSK('sala', () => sonArmonioSK(M5_GRIMR_SK[3], a, 2.6, .6, { atk: .8, rel: 1.5 }))); at(N.seanota - .3, a => sonGrimrSK(a, .45));
  at(X.tarro[0], a => { sonFrascosSK(a, .9, 1, 17); noiseHit(a + .3, .04, { type: 'bandpass', f: 500, q: 1.5, vol: .1, dest: sonBusSK('sfxSala') }); }); at(X.tarro[1], a => m5LapizSK(a, Math.max(.2, X.tarro[2] - X.tarro[1] - .1), 1, { tacha: true })); at(X.tarro[2], a => m5LapizSK(a, X.tarro[3] - X.tarro[2], 1, { s: 13 }));
  m5ValsSK(E, X.vals, { hasta: X.seva[0] + 1.5, v: .9 });
  at(X.pliega, a => m5MesaSK(a, 1)); at(X.pliega + 1.5, a => cloth(a, .25, .5));
  at(X.seva[0], a => sonBabosaSK(a, X.seva[1] - X.seva[0], .9, { aleja: true, s: 3 })); at(X.aplana[0], a => m5AplanaSK(a, X.aplana[1] - X.aplana[0], 1));
  at(X.pedidos + 1.3, a => { sonGrimrSK(a, .3, 2.4); sonConBusSK('sala', () => sonArmonioSK([33], a, 2.2, .5, { atk: 1, rel: 1.2 })); });
  X.palpa.forEach((t, k) => at(t, a => m5PalpaSK(a, 1 - k * .1, k))); }
/* 9 · EL DÉCIMO SITIO: el tema de SKI en arpa sola, desde que ve el nicho: A con la armonía íntima, B, y la segunda mitad de A en armónicos; el último compás,
   a mano (sol… mi…) y el «re» cae en `pagina + 0,5` SOBRE EL ACORDE DE GRÍMR (la piedra y el órgano con el acorde entero). La etiqueta, el dedo de éter que
   escribe (SKI · NO HAY PRISA), sentarse, un lápiz lejos tras «...Se anota.», la cabeza de Brusca en el hombro (nada) y en la pierna, y la pluma de Pliego */
function m5DecSK(E, at) { const C = SKDEC, X = SON_SK.SKDEC, W = X.tema, sinG = b => m5HablanSK(W.t0 + b * W.compas, W.t0 + (b + 1) * W.compas, d => d.who === 'grimr') < .3;
  sonTocaSK(E, { ver: 'arpa', t0: W.t0, compas: W.compas, forma: [['I', 0, 8], ['B', 0, 8], ['I', 4, 3]], v: .85, mel: sinG, armonicos: b => b >= 16 });
  { const t = W.t0 + 19 * W.compas, c = W.compas; at(t, a => sonConBusSK('sala', () => { sonArpaPedalSK(45, a, 3, .7); sonArpaPedalSK(79, a, 2.4, .8); })); at(t + c * .42, a => sonConBusSK('sala', () => sonArpaPedalSK(76, a, 2.4, .75)));
    at(W.fin, a => { sonConBusSK('sala', () => { sonArpaPedalSK(74, a, 4, .95); sonArpaPedalSK(62, a + .02, 4, .6); sonArpaPedalSK(38, a + .04, 4, .5); sonArmonioSK(M5_GRIMR_SK[2], a + .1, 4.2, .55, { atk: 1.6, rel: 2.5 }); }); sonGrimrSK(a + .05, .7, 4); }); }
  at(X.descuelga, a => m5EtiquetaSK(a, 1, 31)); at(X.escribe[0], a => m5DedoSK(a, X.escribe[1] - X.escribe[0], 1, 1)); at(X.nohayprisa[0], a => m5DedoSK(a, X.nohayprisa[1] - X.nohayprisa[0], 1, 2));
  at(X.cuelga, a => { m5EtiquetaSK(a, 1, 32); noiseHit(a + .12, .015, { type: 'bandpass', f: 2600, q: 4, vol: .05, dest: sonBusSK('sfx') }); }); at(X.sienta, a => { cloth(a, .4, .5); m5CrujeSK(a + .2, .8, 33, { dur: .4 }); });
  at((C.seanotaE ?? C.seanota + 1.5) + .2, a => m5LapizSK(a, 1.1, .8, { s: 21, dest: sonBusSK('lejos') }));
  at(X.hombro, a => { cloth(a, .3, .4); tone(NT(38), a + .15, .2, .04, 'sine', NT(38) * .98, sonBusSK('sfx'), .02); }); at(X.pierna, a => cloth(a, .3, .5));
  at(X.rasca[0], a => { const n = Math.max(2, Math.round((X.rasca[1] - X.rasca[0]) / .3)); for (let k = 0; k < n; k++) noiseHit(a + k * .3, .1, { type: 'bandpass', f: 1800 + 500 * hsh(k, 9), q: 1.5, vol: .03, atk: .03, dest: sonBusSK('sfx') }); });
  at(X.anota[0], a => m5LapizSK(a, X.anota[1] - X.anota[0], .9, { s: 23 })); at(X.cierra, a => m5TapaPliegoSK(a, 1, true)); }
/* 10 · EL SIGUIENTE SALTO: ¡chin! en «Cuadra.»; el suelo empieza a brillar (Pliego se cierra, Brusca traga); el regateo, con el tema en pizzicato ligero; tres
   notas de caja de música tras «...Una casa de muñecas.»; un golpe muy grave en «Es grande.»; el suelo SE ABRE; SKI mira atrás (re la si en tres botellas);
   «¿Cuánto llevo?»: nadie contesta y nada suena; caen; tres notas de caja de música en lo negro y EL CLIC del ojo de porcelana */
function m5SalSK(E, at) { const Z = SKSAL, X = SON_SK.SKSAL, W = X.tema;
  at(X.cuadra, a => sonRegistradoraSK(a, 1, { pan: .3, dest: sonBusSK('sfxSala') })); m5TrepaSK(at, X.baja[0], X.baja[1], .7, 7); at(X.brilla[0], a => sonBrillaSK(a, X.brilla[1] - X.brilla[0], 1)); at(X.cierra, a => m5TapaPliegoSK(a, .9, true)); at(X.traga, a => m5TragaSK(a, 1));
  sonTocaSK(E, { ver: 'huida', t0: W.t0, compas: W.compas, forma: [['A', 0, W.n]], ligero: true, v: .7, mel: m5LibreSK(W.t0, W.compas, .25), hasta: X.abre - .1 });
  { const t = (Z.munecasE ?? Z.munecas + 2.2) + .05; [74, 77, 81].forEach((n, i) => at(t + i * .3, a => sonCajitaSK(n, a, .8, (hsh(i, 11) - .5) * 30))); }
  at((Z.grandeE ?? Z.grande + 1) - .1, a => { tone(49, a, 1.2, .3, 'sine', 41, sonBusSK('sfxSala'), .01); noiseHit(a, .2, { type: 'lowpass', f: 300, vol: .12, brown: true, dest: sonBusSK('sfxSala') }); });
  at(X.abre, a => m5SueloSK(a, 1.1)); at(X.atras, a => sonConBusSK('sala', () => [62, 69, 71].forEach((n, i) => sonBotellaSK(n, a + i * .5, i === 2 ? 1.4 : .45, .8, { pan: (n - 68) / 12 }))));
  at(X.cae[0], a => { const du = Math.max(.6, X.cae[1] - X.cae[0]); sonCaeVacioSK(a, du, 1); sonTunelSK(a, du + .4, .6); });
  [86, 81, 89].forEach((n, i) => at(X.cae[1] + .15 + i * .32, a => sonCajitaSK(n, a, .5, (hsh(i, 13) - .5) * 40))); at(X.ojo, a => m5OjoSK(a, 1.2)); }
/* 11 · SE ANOTA: la losa, Grímr (ÉTER: 11 % · Se anota), UN CLAC SOLO, MUY LEJOS (en m5DominoSK) y los créditos: el tema en folk */
function m5FinSK(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, m5TiemposSK()); } catch (e) { console.warn('sonido · tiempos', e); }
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', m5GrimrSK); parte('el dominó', m5DominoSK); parte('SKINV', m5InvSK); parte('SKPAR', m5ParSK); parte('SKPAS', m5PasSK); parte('SKVIS', m5VisSK);
  parte('SKBUL', m5BulSK); parte('SKDOC', m5DocSK); parte('SKVUE', m5VueSK); parte('SKNUE', m5NueSK); parte('SKDEC', m5DecSK); parte('SKSAL', m5SalSK); parte('SKFIN', m5FinSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS, EL ECO Y EL AGACHE ===================================================================== */
/* la mezcla del capítulo: el volumen, la voz, los ambientes por sitio (el aire va a rachas), el agache, el recorte por escena (antes del compresor), la
   ganancia tras él (post) y EL ECO LARGO Y LEJANO por sitio (0…1) */
const MEZCLA5_SK = { vol: 3.0, voz: 1.5,
  amb: { room: { pasillo: .011, paseo: .011, nave: .011, frascos: .009, fin: .006 }, hondo: { pasillo: .008, paseo: .008, nave: .01, frascos: .01, nada: .008 }, aire: { pasillo: .003, paseo: .003, nave: .004, frascos: .003 } },
  racha: ['aire'],
  agache: { def: .3, grimr: .16, quien: { recolectora: .32 }, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKINV: 1.7, SKPAR: 1.8, SKPAS: 1.8, SKVIS: 1.35, SKBUL: 1.85, SKDOC: 1.5, SKVUE: 1.8, SKNUE: 1.5, SKDEC: 1.85, SKSAL: 1.6, SKFIN: 1 },
  post: { SKPAR: 1.08, SKPAS: 1.1, SKVIS: .95, SKBUL: 1.15, SKVUE: 1.14, SKDEC: 1.1 },
  eco: { pasillo: .5, paseo: .5, nave: .65, frascos: .55 } };
function filmAudioInitSK() { const ac = AU.ac, M = sonMasterSK(MEZCLA5_SK);
  /* LOS LECHOS: la sala (madera y polvo: marrón, grave), lo hondo (el pasillo que no se acaba) y el aire (un hilo, a rachas) */
  auBed('room', AU.brown, 'lowpass', 220, .5); auBed('hondo', AU.brown, 'lowpass', 120, .7); auBed('aire', AU.white, 'bandpass', 2400, .35);
  /* EL ECO LARGO Y LEJANO del almacén: lo que sale de los efectos (tras su agache) y un hilo de las voces, por dos retardos largos (0,41 y 0,29 s) en anillo,
     oscuros (260–1300 Hz) y abiertos a los lados. La música no entra (va seca y con su sala): así el parón de SKBUL no deja cola. El nivel lo pone
     filmBedsSK según el sitio (MEZCLA5_SK.eco) */
  { const en = ac.createGain(), vz = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), d1 = ac.createDelay(1), d2 = ac.createDelay(1), f1 = ac.createGain(), sal = ac.createGain(), p1 = ac.createStereoPanner(), p2 = ac.createStereoPanner();
    hp.type = 'highpass'; hp.frequency.value = 260; lp.type = 'lowpass'; lp.frequency.value = 1300; d1.delayTime.value = .41; d2.delayTime.value = .29; f1.gain.value = .34; sal.gain.value = 0; p1.pan.value = -.55; p2.pan.value = .55; vz.gain.value = .22;
    M.S.so.connect(en); AU.voz.connect(vz); vz.connect(en); en.connect(hp); hp.connect(lp); lp.connect(d1); d1.connect(d2); d2.connect(f1); f1.connect(d1); d1.connect(p1); d2.connect(p2); p1.connect(sal); p2.connect(sal); sal.connect(AU.master); M.m5eco = sal; } }
function filmBedsSK(t, n) { const r = sonMezclaSK(t, n, SON_SK, MEZCLA5_SK), M = MUS_SK; if (r && M.m5eco) M.m5eco.gain.setTargetAtTime(MEZCLA5_SK.eco[r.P] ?? 0, n, r.corte ? .05 : .3); }
