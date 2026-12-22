/* =====================================================================
   SKI · CAPÍTULO 8 «LA FACTURA» · LA MÚSICA Y EL SONIDO · agente C8
   Los instrumentos, el tema de SKI y sus versiones, el máster y la mezcla de cada cuadro son de la serie (../../src/30_musica.js; la cabecera,
   31_cabecera_musica.js), que este capítulo NO toca. Aquí, lo del capítulo (prefijo m8): los sonidos, las músicas, los tiempos (SON_SK) y la partitura escena
   a escena. Da filmEventsSK(), filmAudioInitSK() y filmBedsSK(t, n) a 99_pelicula.js. Lo de otros capítulos que hace falta (temas, el yunque, la nota de
   Ganga, el órgano del almacén…) está copiado aquí con nombre propio: sus archivos no se cargan en este capítulo.
   LAS MÚSICAS
     · EL ALMACÉN (la ventanilla: SKMOS, SKABO, SKPED): el órgano de fuelle del capítulo 5, MÁS CÁLIDO (M8_ALM_SK): brillo más bajo, unas cuerdas graves debajo
       y el acorde de Grímr que se va abriendo hasta re mayor; con la madera que cruje y, de vez en cuando, el vidrio de los frascos lejos. En SKMOS, cuatro
       compases del vals de la Recolectora (tuba y celesta) al salir ella por la puerta.
     · LA HUELGA (SKHUE): NADA. Las voces, la piedra de Grímr y los ruidos del almacén.
     · COTEJAR (SKCOT): CADA FRASCO, AL ENCENDERSE, UN VIDRIO Y UNA NOTA (M8_FRASCOS_SK: re3 la3 re4 fa#4 la4 si4 re5 mi5 fa#5 la5), y CUATRO COMPASES DEL TEMA DE
       SU MUNDO EN CAJA DE MÚSICA (m8RecuerdoSK): Hvítmark (el motivo de la trinchera) · Pim (el tema de SKI, la íntima) · las setas (la siciliana del bosque) ·
       el cactus (el tema de las dunas) · la caravana (el tema de SKI en hijaz) · Bajamar (el vals) · los nueve señores (el tema en las botellas del cap. 5, con
       las dos notas que faltan: solo el soplo, y el cuarto compás vacío) · la Casa (la marcha del regimiento) · la Fragua (el coro de los Tiznes arpegiado, CON
       MARTILLOS). En SKCOT.diez, los diez vidrios a la vez: un acorde (re 6/9) con el órgano. EL NOMBRE (SKCOT.elnombre): el tema de SKI con una sola nota,
       LA DE GANGA (re5, limpia y larga); otra vez, más flojita, en SKVER.elnombre.
     · LA OREJA (SKVER.oreja): el hilo negro que sube, un chasquido pequeño, casi educado, y el éter que se cierra. DESDE AHÍ LA MEZCLA CAMBIA (sordoSK(t)):
       el lado IZQUIERDO se queda un poco sordo (estante de agudos −10 dB en 1,6 kHz y −2,5 dB de nivel, solo en el canal izquierdo, antes del compresor) y
       LA VOZ DE GRÍMR SUENA MÁS CERCA: sus bleeps y su piedra van por un camino propio que no se ensordece, seco (sin reverb), con presencia (+3 dB en
       2,5 kHz) y un poco a la izquierda (−0,3). Sigue así hasta el final, tarjeta y espejo incluidos. Todo desde este archivo (m8BleepSK, m8VozCercaSK).
     · VERLO (SKVER): desde el frasco, una cama de órgano muy baja (re la re fa#) debajo de las voces.
     · LA PREGUNTA (SKPRE): SILENCIO. Solo el aire del almacén y lo que se oye (pasos, la pluma, la grieta, la lengua, la firma, la runa).
     · EL DÉCIMO SITIO (SKSIT): el tema de SKI, despacio, con VOCES GRAVES (VERSION_SK.m8voces: boca cerrada y la melodía en «oo» una octava abajo), de
       SKSIT.decimo hasta un pelo antes del clac; luego el clac lejano, solo; y tras la sonrisa, un acorde de voces muy bajito.
     · EL SALTO (SKSAL): «¿Listo?», quieto, sin nada; la nota de Ganga al desenvainar y EL TEMA ENTERO, CON TODO, por primera vez a favor (VERSION_SK.m8todo: la
       épica de la serie con un instrumento de cada mundo: zanfona, oud, arpa, botella, caja de música y el yunque de la Fragua; A entera y el final de B), con la
       nota de Ganga doblando el primer «re» y el «re» de arriba cayendo en el túnel.
     · LA TARJETA (SKFIN): la losa, la piedra de Grímr, el cincel que talla FIN DE LA PRIMERA TEMPORADA y los créditos (el tema en folk).
     · DESPUÉS DE LA TARJETA (SKESP): el pasillo vacío (aire), las ruedas del espejo, la sábana… y EL ACORDE GRAVE DE GRÍMR, POR PRIMERA VEZ CON DOS NOTAS (la1 y
       re2, las dos de piedra: la nota de Grímr y la de SKI), que crece con el aliento de los frascos y se corta en seco en SKESP.negro.
   EL MÁSTER: el de la serie y, antes del techo, un limitador rápido (−3 dB, 20:1, 1 ms; filmAudioInitSK): el ataque del compresor (4 ms) dejaba pasar
     los golpes de voz hasta 0,836 en Verlo y en el salto.
   LOS INSTANTES FINOS: los publican las escenas (hlgTiemposSK, cotTiemposSK, aboTiemposSK, preTiemposSK, sitTiemposSK) como {SKHUE: {clave: segundo…}…}; se leen
     con guarda en m8TiemposSK (que lista las claves); lo que falte sale de las marcas de 07_dialogos.js.
   EL NOMBRE DE ANTES DE SKI no aparece aquí: la música lo nombra con una nota.
   NADA DE ESTO SE HA ESCUCHADO: está medido (pruebas/audio.js: LUFS por escena, picos y la voz frente al resto), no oído.
   ===================================================================== */
/* ===================================================================== LOS SONIDOS DEL ALMACÉN ===================================================================== */
/* la madera que cruje (una sierra muy grave por una banda estrecha) */
function m8CrujeSK(at, v = 1, s = 0, o = {}) { const ac = AU.ac, d = o.dest || sonBusSK('sfxSala'), h = hsh(s, 1511), os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), du = (o.dur ?? .45) * (.7 + .6 * h), f0 = 52 + 40 * h;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, at); os.frequency.linearRampToValueAtTime(f0 * (1.35 + .3 * hsh(s, 1513)), at + du * .55); os.frequency.linearRampToValueAtTime(f0 * 1.1, at + du); bp.type = 'bandpass'; bp.frequency.value = 700 + 600 * hsh(s, 1515); bp.Q.value = 7;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + du * .3); g.gain.linearRampToValueAtTime(.05 * v, at + du * .7); g.gain.linearRampToValueAtTime(0, at + du); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + du + .05); }
/* un paso en tablas con polvo (o.papel: sobre la factura, con su crujido de papel) y los saltitos de Pliego */
function m8PasoSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(sonBusSK('sfxSala'), o.pan || 0), h = hsh(s, 1521); tone(105 + 30 * h, at, .1, .13 * v, 'sine', 62, d, .003); noiseHit(at, .03, { type: 'bandpass', f: 520 + 260 * h, q: 1.4, vol: .1 * v, dest: d });
  noiseHit(at + .01, .14, { type: 'highpass', f: 4200, vol: .012 * v, atk: .03, dest: d }); if (o.papel) noiseHit(at + .005, .09, { type: 'bandpass', f: 2600 + 900 * h, q: .9, vol: .04 * v, atk: .01, dest: d }); else if (h > .78) m8CrujeSK(at + .03, .35 * v, s, { dur: .22 }); }
function m8SaltitoSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), h = hsh(s, 1523); noiseHit(at, .02, { type: 'bandpass', f: 1300 + 500 * h, q: 2, vol: .06 * v, dest: d }); tone(260 + 80 * h, at, .05, .04 * v, 'triangle', 180, d, .002); if (h > .6) noiseHit(at + .03, .015, { type: 'bandpass', f: 2800, q: 4, vol: .025 * v, dest: d }); }
/* o.agacha (0…1): cuánto baja cada paso mientras alguien habla (en Cotejar, los de SKI sobre el papel tapaban a Pliego: 7 dB de voz; con .7, 10–13) */
function m8PasosSK(at_, t0, t1, p, v, s, o) { for (let t = t0, k = 0; t < t1 - .05; t += p, k++) { const kk = k, vv = o && o.agacha ? v * (1 - o.agacha * m8HablanSK(t - .05, t + .15)) : v; at_(t, a => m8PasoSK(a, vv, s + kk, o)); } }
/* el lápiz (o.tacha: una raya), la pluma y la lengua de Pliego ('saca', 'recoge', 'toca'; 'escribe' = la punta mojada que escribe, dur) */
function m8LapizSK(at, dur, v = 1, o = {}) { const d = o.dest || sonBusSK('sfx'), s = o.s ?? 0; if (o.tacha) { sonRuidoSK(at, Math.max(.15, dur), { type: 'bandpass', f: 2500, f2: 3300, q: 1.2, vol: .05 * v, atk: .02, rel: .05, dest: d }); return; }
  const n = Math.max(1, Math.round(dur / .17)); for (let k = 0; k < n; k++) { const h = hsh(k + s * 11, 1531), a = at + k * dur / n + .03 * h, du = .06 + .08 * h; noiseHit(a, du, { type: 'bandpass', f: 2300 + 1500 * h, f2: 2000 + 1200 * hsh(k, s + 1533), q: 1.6, vol: .04 * v, atk: .012, dest: d }); } }
function m8LenguaSK(at, v = 1, tipo = 'toca', s = 0, dur = 1) { const d = sonBusSK('sfx');
  if (tipo === 'toca') { noiseHit(at, .03, { type: 'bandpass', f: 3000, q: 2, vol: .05 * v, dest: d }); tone(900, at, .05, .02 * v, 'sine', 1500, d, .003); noiseHit(at + .03, .07, { type: 'highpass', f: 5000, vol: .016 * v, atk: .02, dest: d }); return; }
  if (tipo === 'escribe') { const n = Math.max(2, Math.round(dur / .2)); for (let k = 0; k < n; k++) { const h = hsh(k + s * 7, 1535), a = at + k * dur / n + .04 * h; noiseHit(a, .1 + .06 * h, { type: 'bandpass', f: 1500 + 1200 * h, f2: 2600 + 900 * h, q: 2, vol: .03 * v, atk: .03, dest: d }); if (h > .7) tone(700 + 400 * h, a, .06, .008 * v, 'sine', 1200, d, .01); } return; }
  const sube = tipo === 'saca', du = sube ? .5 : .32, n = sube ? 9 : 7; noiseHit(at, du, { type: 'bandpass', f: sube ? 1200 : 3200, f2: sube ? 3400 : 1100, q: 1.2, vol: .05 * v, atk: du * .4, dest: d });
  for (let k = 0; k < n; k++) { const u = k / n; noiseHit(at + du * (sube ? u * u : Math.sqrt(u)), .016, { type: 'highpass', f: 2600 + 2000 * hsh(k, s + 1537), vol: .03 * v, dest: d }); }
  if (!sube) { noiseHit(at + du, .02, { type: 'bandpass', f: 1300, q: 2, vol: .09 * v, dest: d }); tone(380, at + du, .05, .03 * v, 'triangle', 240, d, .002); } }
/* LA LENGUA QUE SE CAE (al leer el total): se desenrolla de golpe hasta el mostrador, ¡flop! y un muelle que se queda temblando */
function m8LenguaCaeSK(at, v = 1) { const d = sonBusSK('sfx'), ac = AU.ac; noiseHit(at, .25, { type: 'bandpass', f: 2600, f2: 700, q: 1.3, vol: .06 * v, atk: .02, dest: d }); tone(620, at, .25, .025 * v, 'sine', 160, d, .01);
  noiseHit(at + .26, .05, { type: 'bandpass', f: 600, q: 1.5, vol: .14 * v, dest: d }); tone(150, at + .26, .14, .1 * v, 'sine', 90, d, .003);
  const os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), a = at + .3, fin = a + .8; os.type = 'triangle'; os.frequency.value = 210; l.frequency.setValueAtTime(14, a); l.frequency.linearRampToValueAtTime(7, fin); lg.gain.setValueAtTime(40, a); lg.gain.exponentialRampToValueAtTime(2, fin);
  l.connect(lg); lg.connect(os.frequency); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.05 * v, a + .01); g.gain.exponentialRampToValueAtTime(.0005, fin); os.connect(g); g.connect(d); os.start(a); l.start(a); os.stop(fin + .05); l.stop(fin + .05); }
/* la tapa de Pliego (cierra / abre) */
function m8TapaPliegoSK(at, v = 1, cierra) { const d = sonBusSK('sfx'); if (cierra) { noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1.5, vol: .12 * v, dest: d }); tone(210, at, .08, .07 * v, 'triangle', 140, d, .002); noiseHit(at + .05, .015, { type: 'bandpass', f: 2800, q: 4, vol: .05 * v, dest: d }); return; }
  noiseHit(at, .015, { type: 'bandpass', f: 2800, q: 4, vol: .05 * v, dest: d }); m8CrujeSK(at + .03, .5 * v, 47, { dur: .3, dest: d }); paperFlip(at + .22, .4 * v); }
/* LAS PELUSAS: un chillido agudísimo y corto; a coro (n); ofendidas (un coro que baja, un soplo de polvo y las escobitas) */
function m8PelusaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfx'), o.pan ?? (hsh(s, 1541) - .5) * 1.2), h = hsh(s, 1543), f = (o.f ?? 3300) + 1700 * h, du = .045 + .04 * hsh(s, 1545);
  tone(f, at, du, .022 * v, 'sine', f * (o.baja ? .7 : h > .5 ? 1.35 : .78), d, .004); tone(f * 1.5, at, du * .7, .006 * v, 'sine', null, d, .004); }
function m8PelusasSK(at, v = 1, n = 5, s = 0, o = {}) { const r = .5 + .5 / Math.sqrt(Math.max(1, n)); for (let k = 0; k < n; k++) m8PelusaSK(at + (o.abre ?? .22) * hsh(k + s * 17, 1547), v * r, k + s * 31, o); }
function m8OfendidasSK(at, v = 1, s = 0) { m8PelusasSK(at, v, 6, s, { abre: .12, baja: true }); noiseHit(at + .1, .3, { type: 'highpass', f: 3200, vol: .02 * v, atk: .02, dest: sonBusSK('sfxSala') }); for (let k = 0; k < 5; k++) noiseHit(at + .12 + k * .04, .02, { type: 'bandpass', f: 1800 + 300 * k, q: 3, vol: .02 * v, dest: sonBusSK('sfx') }); }
/* LAS ESCOBITAS de las pelusas (barren: una pasada cada vez, de un lado y del otro) */
function m8BarreSK(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfxSala'), pan), h = hsh(s, 1551); noiseHit(at, .22 + .1 * h, { type: 'bandpass', f: 3000 + 1500 * h, f2: 1900 + 900 * h, q: .9, vol: .022 * v, atk: .08, dest: d }); }
/* Brusca: un lametón · el polvo · una etiqueta que gira · la que se despega · la que resbala por el cristal */
function m8LametonSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .22, { type: 'bandpass', f: 800, f2: 2600, q: 2.2, vol: .09 * v, atk: .07, dest: d }); tone(260, at, .2, .03 * v, 'sine', 620, d, .04); noiseHit(at + .23, .03, { type: 'bandpass', f: 1500, q: 3, vol: .05 * v, dest: d }); }
function m8PolvoSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .35, { type: 'highpass', f: 3000, vol: .03 * v, atk: .05, dest: d }); noiseHit(at, .12, { type: 'lowpass', f: 500, vol: .06 * v, brown: true, atk: .01, dest: d }); }
function m8EtiquetaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), h = hsh(s, 1561); noiseHit(at, .035, { type: 'highpass', f: 2800 + 900 * h, vol: .05 * v, dest: d }); noiseHit(at + .05, .025, { type: 'bandpass', f: 1900 + 600 * h, q: 2, vol: .03 * v, dest: d }); tone(1250 + 300 * h, at, .04, .008 * v, 'triangle', null, d, .002); }
function m8DespegaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .16, { type: 'bandpass', f: 1700, f2: 4200, q: 1.2, vol: .06 * v, atk: .03, dest: d }); for (let k = 0; k < 4; k++) noiseHit(at + .02 + k * .03, .012, { type: 'highpass', f: 3600 + 300 * k, vol: .03 * v, dest: d }); }
function m8ResbalaSK(at, dur, v = 1) { sonRuidoSK(at, Math.max(.3, dur), { type: 'bandpass', f: 2400, f2: 1500, q: 2.5, vol: .02 * v, vol2: .01 * v, atk: .05, rel: .15, dest: sonBusSK('sfx') }); tone(1480, at, Math.max(.3, dur), .004 * v, 'sine', 1320, sonBusSK('sfx'), .05); }
/* el dedo de éter que escribe (trazos húmedos) y el dedo que pasa por las letras (o.roza: casi nada) */
function m8DedoSK(at, dur, v = 1, s = 0, o = {}) { const d = sonBusSK('sfx'), n = Math.max(1, Math.round(dur / .22)); for (let k = 0; k < n; k++) { const h = hsh(k + s * 13, 1571), a = at + k * dur / n + .04 * h, du = .1 + .08 * h, f = 520 + 380 * h;
    if (!o.roza) tone(f, a, du, .018 * v, 'sine', f * (h > .5 ? 1.5 : .7), d, .02); noiseHit(a, du, { type: 'bandpass', f: (o.roza ? 1100 : 1500) + 900 * h, q: 2, vol: (o.roza ? .012 : .022) * v, atk: .03, dest: d }); }
  if (!o.roza) tone(NT(87), at + dur, .5, .005 * v, 'sine', null, d, .05); }
/* ¡BLUP! (la Recolectora sale por la puerta y rebota) */
function m8BlupSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(150, at, .16, .2 * v, 'sine', 420, d, .01); tone(300, at + .02, .1, .05 * v, 'sine', 700, d, .01); noiseHit(at + .15, .05, { type: 'bandpass', f: 900, q: 2.5, vol: .1 * v, dest: d }); noiseHit(at, .3, { type: 'bandpass', f: 500, f2: 1400, q: 3, vol: .05 * v, atk: .1, dest: d });
  tone(200, at + .45, .12, .08 * v, 'sine', 380, d, .01); sonRuidoSK(at + .2, .5, { type: 'highpass', f: 5200, vol: .008 * v, atk: .05, rel: .3, dest: d }); }
/* aplanarse y pasar por debajo de la puerta (la Recolectora, en el espejo) */
function m8AplanaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.8, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 900, f2: 240, q: 2.5, brown: true, vol: .3 * v, vol2: .12 * v, atk: .1, rel: .25, dest: d }); tone(420, at, D, .03 * v, 'sine', 150, d, .1); sonFrascosSK(at + D * .25, .4 * v, 4, 21);
  for (let k = 0; k < 4; k++) noiseHit(at + D * (.15 + .2 * k), .05, { type: 'bandpass', f: 600 - 80 * k, q: 3, vol: .06 * v, dest: d }); tone(260, at + D, .09, .08 * v, 'sine', 520, d, .005); }
/* LA PUERTA SIN POMO: se abre (la madera que gira en sus goznes, sin picaporte: nada hace clic) y se cierra (un golpe blando, sin pestillo) */
function m8PuertaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); m8CrujeSK(at, 1.1 * v, 71, { dur: D * .7 }); m8CrujeSK(at + D * .45, .7 * v, 72, { dur: D * .5 }); noiseHit(at, D, { type: 'bandpass', f: 380, f2: 260, q: 1.5, vol: .05 * v, atk: D * .3, dest: d }); sonRuidoSK(at + D * .3, D, { type: 'highpass', f: 4500, vol: .004 * v, atk: .2, rel: .5, dest: d }); }
function m8PuertaCierraSK(at, v = 1) { const d = sonBusSK('sfxSala'); m8CrujeSK(at - .35, .6 * v, 73, { dur: .35 }); noiseHit(at, .06, { type: 'bandpass', f: 420, q: 1.3, vol: .2 * v, dest: d }); tone(120, at, .25, .2 * v, 'sine', 70, d, .003); noiseHit(at + .02, .2, { type: 'lowpass', f: 700, vol: .07 * v, brown: true, dest: d }); }
/* LOS MANGUITOS: la tela que sube por el brazo y el elástico que hace ¡tac! */
function m8ManguitoSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); cloth(at, .35, .5 * v); noiseHit(at + .38, .02, { type: 'bandpass', f: 1300 + 300 * hsh(s, 1581), q: 3, vol: .09 * v, dest: d }); tone(330 + 60 * hsh(s, 1583), at + .38, .06, .03 * v, 'triangle', 220, d, .002); }
/* LA FACTURA: el rollo (sacarlo de debajo del mostrador, dejarlo encima), rodando por el mostrador (madera hueca), cayendo al suelo, y siguiendo por el pasillo
   (cada vez más lejos: por el bus de lo lejano, pasando de un lado al otro), con el golpecito de cada vuelta */
function m8RolloSK(at, v = 1, deja) { const d = sonBusSK('sfxSala'); if (deja) { noiseHit(at, .05, { type: 'bandpass', f: 500, q: 1.3, vol: .14 * v, dest: d }); tone(160, at, .12, .1 * v, 'sine', 100, d, .003); paperFlip(at + .04, .3 * v); return; } cloth(at, .4, .5 * v); noiseHit(at + .1, .3, { type: 'bandpass', f: 1800, f2: 2600, q: 1, vol: .03 * v, atk: .05, dest: d }); }
function m8RuedaPapelSK(at, dur, v = 1, o = {}) { const ac = AU.ac, D = Math.max(.4, dur), dd = o.dest || sonBusSK('sfxSala'), pn = ac.createStereoPanner(), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + D + .1;
  pn.pan.setValueAtTime(o.pan0 ?? 0, at); pn.pan.linearRampToValueAtTime(o.pan1 ?? 0, at + D); pn.connect(dd); s.buffer = AU.brown; s.loop = true; bp.type = 'bandpass'; bp.frequency.setValueAtTime(o.f ?? 420, at); bp.frequency.linearRampToValueAtTime((o.f ?? 420) * (o.fk ?? 1), at + D); bp.Q.value = 1.3;
  l.type = 'sine'; l.frequency.setValueAtTime(o.vuelta ?? 6, at); l.frequency.linearRampToValueAtTime(o.vuelta1 ?? o.vuelta ?? 6, at + D); lg.gain.value = .35; am.gain.value = .65; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.35 * v, at + Math.min(.15, D * .2)); g.gain.linearRampToValueAtTime(.35 * v * (o.v1 ?? 1), at + D * .85); g.gain.linearRampToValueAtTime(0, at + D); s.connect(bp); bp.connect(am); am.connect(g); g.connect(pn); s.start(at, 1.1); l.start(at); s.stop(fin); l.stop(fin);
  sonRuidoSK(at, D, { type: 'bandpass', f: 2600, q: .8, vol: .008 * v, vol2: .008 * v * (o.v1 ?? 1), atk: .1, rel: .2, dest: pn }); }
function m8CaePapelSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(110, at, .2, .18 * v, 'sine', 65, d, .003); noiseHit(at, .1, { type: 'lowpass', f: 800, vol: .14 * v, brown: true, dest: d }); noiseHit(at + .01, .12, { type: 'bandpass', f: 2200, q: .9, vol: .05 * v, dest: d }); noiseHit(at + .2, .05, { type: 'bandpass', f: 600, q: 1.5, vol: .05 * v, dest: d }); }
/* EL TIMBRE del mostrador (sonTimbreMostradorSK, de la serie) y su polvo · EL ÁBACO de frascos pequeños (vidrio contra vidrio) */
function m8TimbreSK(at, v = 1, polvo) { sonTimbreMostradorSK(at, v, { dest: sonBusSK('sfxSala'), n: 98, dur: 2.2 }); if (polvo) m8PolvoSK(at + .05, .5); }
function m8AbacoSK(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan), h = hsh(s, 1591), f = 1900 + 1100 * h; noiseHit(at, .01, { type: 'bandpass', f: f * 1.5, q: 3, vol: .05 * v, dest: d }); tone(f, at, .09, .022 * v, 'sine', f * .995, d, .001); tone(f * 2.3, at, .05, .008 * v, 'sine', null, d, .001); }
/* LAS MONEDAS DE HVÍTMARK: volcadas (una cascada de plata), una pila apartada (se arrastra por la madera), la mordida (los dientes y el «ting» de buena ley) */
function m8MonedaSK(at, v = 1, s = 0, dest) { const d = dest || sonBusSK('sfx'), h = hsh(s, 1601), f = 2600 + 2600 * hsh(s, 1603); tone(f, at, .16, .012 * v, 'sine', f * .998, d, .001); tone(f * 1.48, at, .09, .006 * v, 'sine', null, d, .001); noiseHit(at, .006, { type: 'highpass', f: 5000, vol: .025 * v, dest: d }); if (h > .7) tone(f * .5, at + .05, .3, .004 * v, 'sine', f * .49, d, .002); }
function m8VuelcaSK(at, dur, v = 1, s = 0) { const D = Math.max(.4, dur), n = Math.round(D * 38), d = sonBusSK('sfx'); for (let k = 0; k < n; k++) { const u = (k + hsh(k, 1605 + s)) / n; m8MonedaSK(at + D * u * u, v * (.5 + .5 * Math.sin(PI * Math.min(1, u * 1.3))), k + s * 77, sonPanSK(d, (hsh(k, 1607) - .5) * .8)); }
  noiseHit(at, .1, { type: 'lowpass', f: 700, vol: .08 * v, brown: true, dest: sonBusSK('sfxSala') }); for (let k = 0; k < 3; k++) { const a = at + D + .1 + .25 * k; tone(3100 - 300 * k, a, .5 + .2 * k, .006 * v, 'sine', (3100 - 300 * k) * (1 + .01 * (k + 1)), d, .002); } }
function m8PilaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); sonRuidoSK(at, .35, { type: 'bandpass', f: 2200, f2: 1400, q: 1.5, vol: .025 * v, atk: .03, rel: .1, dest: d }); for (let k = 0; k < 4; k++) m8MonedaSK(at + .03 + k * .07, .45 * v, s * 5 + k); }
function m8MuerdeSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .02, { type: 'bandpass', f: 3800, q: 4, vol: .08 * v, dest: d }); tone(4180, at + .01, .5, .014 * v, 'sine', 4170, d, .001); tone(6270, at + .01, .3, .005 * v, 'sine', null, d, .001); noiseHit(at + .02, .06, { type: 'bandpass', f: 1200, q: 2, vol: .04 * v, dest: d }); }
function m8BolsaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); tone(150, at, .12, .12 * v, 'sine', 90, d, .003); noiseHit(at, .07, { type: 'lowpass', f: 700, brown: true, vol: .14 * v, dest: d }); for (let k = 0; k < 5; k++) m8MonedaSK(at + .02 + .03 * k, .5 * v, s * 9 + k); }
/* EL SELLO de caucho (PAGADO / ADMITIDO): el golpe en el mostrador, la tinta que chupa y el levantarlo */
function m8SelloSK(at, v = 1) { const d = sonBusSK('sfxSala'); thump(at, .6 * v, 120); noiseHit(at, .04, { type: 'bandpass', f: 650, q: 1.2, vol: .22 * v, dest: d }); tone(210, at, .12, .1 * v, 'triangle', 130, d, .002); noiseHit(at + .25, .06, { type: 'bandpass', f: 1800, f2: 900, q: 2, vol: .04 * v, atk: .02, dest: sonBusSK('sfx') }); }
/* un papel que se arrastra por el mostrador (el impreso, la factura que gira) */
function m8PapelSK(at, v = 1, dur = .35) { const d = sonBusSK('sfx'); sonRuidoSK(at, Math.max(.2, dur), { type: 'bandpass', f: 2400, f2: 3200, q: .9, vol: .03 * v, atk: .04, rel: .08, dest: d }); paperFlip(at + Math.max(.2, dur) - .05, .35 * v); }
/* LA GRIETA del bocadillo de piedra de Grímr: un crac de piedra pequeño (k = 2: más largo, con el desconchón que cae) */
function m8GrietaSK(at, v = 1, k = 1) { const d = sonBusSK('sfx'); for (let i = 0; i < 2 + 2 * k; i++) { const h = hsh(i + 7 * k, 1611), a = at + i * .035 + .015 * h; noiseHit(a, .012, { type: 'bandpass', f: 1500 + 1300 * h, q: 1.6, vol: .2 * v * (1 - i / (3 + 2 * k)), dest: d }); tone(240 - 30 * i, a, .04, .06 * v, 'triangle', 150, d, .001); }
  tone(70, at, .2, .14 * v, 'sine', 48, d, .003); if (k > 1) { noiseHit(at + .32, .03, { type: 'bandpass', f: 2600, q: 3, vol: .06 * v, dest: d }); noiseHit(at + .55, .02, { type: 'bandpass', f: 3100, q: 3, vol: .04 * v, dest: d }); tone(1900, at + .55, .05, .008 * v, 'sine', null, d, .001); } }
/* LA RUNA QUE APARECE SOLA (bajo la firma): un rescoldo que prende y una campanita de piedra, la · mi♭ (la nota de Grímr y su roce). r = la rapidez */
function m8RunaSK(at, v = 1, r = 1) { const d = sonBusSK('sfxSala'), D = 1.1 / r; sonRuidoSK(at, D, { type: 'highpass', f: 3400, f2: 6000, vol: .002 * v, vol2: .012 * v, atk: D * .7, rel: .1, dest: d });
  tone(NT(69), at + D, 2.2, .022 * v, 'sine', NT(69) * .999, d, .004); tone(NT(69) * 2.92, at + D, 1.1, .008 * v, 'sine', null, d, .003); tone(NT(75), at + D + .12 / r, 1.6, .012 * v, 'sine', null, d, .004); tone(110, at + D, .4, .05 * v, 'sine', 90, d, .01); }
/* EL HILO NEGRO que sube por el cuello (brea fina que burbujea, cada vez más arriba) · EL CHASQUIDO, pequeño, casi educado · el frasco que se llena (apenas nada) ·
   la tapa que se enrosca sola (trinquete de cristal) · el frasco en el mostrador (posarlo; cuidado: con mucho cuidado) */
function m8HiloSK(at, dur, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.6, dur), n = Math.round(D * 7); for (let k = 0; k < n; k++) { const u = k / n, f = 140 + 520 * u + 90 * hsh(k, 1621); tone(f, at + u * D + .05 * hsh(k, 1623), .07, .02 * v * (.5 + .5 * u), 'sine', f * 1.8, d, .01); }
  sonRuidoSK(at, D, { type: 'bandpass', f: 220, f2: 900, q: 3, brown: true, vol: .02 * v, vol2: .05 * v, atk: D * .6, rel: .1, dest: d }); }
function m8ChasquidoSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .006, { type: 'highpass', f: 3600, vol: .16 * v, dest: d }); noiseHit(at + .002, .02, { type: 'bandpass', f: 1900, q: 2.5, vol: .1 * v, dest: d }); tone(980, at, .03, .03 * v, 'triangle', 700, d, .001); tone(95, at, .12, .06 * v, 'sine', 60, d, .003); }
function m8LlenaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(1, dur); sonRuidoSK(at, D, { type: 'lowpass', f: 260, f2: 180, brown: true, vol: .015 * v, vol2: .006 * v, atk: D * .4, rel: D * .4, dest: d }); tone(180, at + D * .3, .5, .02 * v, 'sine', 150, d, .2); tone(1480, at + D * .6, 1.2, .003 * v, 'sine', 1475, d, .2); }
function m8RoscaSK(at, dur, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.6, dur), n = 6; for (let k = 0; k < n; k++) { const a = at + D * k / n * (1 - .2 * k / n); noiseHit(a, .015, { type: 'bandpass', f: 2600 + 200 * k, q: 4, vol: .035 * v, dest: d }); tone(1700 + 90 * k, a, .03, .006 * v, 'sine', null, d, .001); }
  noiseHit(at + D, .02, { type: 'bandpass', f: 1500, q: 3, vol: .06 * v, dest: d }); tone(1480, at + D, .6, .006 * v, 'sine', 1478, d, .002); }
function m8FrascoPosaSK(at, v = 1, cuidado) { const d = sonBusSK('sfxSala'), k = cuidado ? .35 : 1; noiseHit(at, .012, { type: 'bandpass', f: 2200, q: 3, vol: .06 * v * k, dest: d }); tone(1480, at, .5, .01 * v * k, 'sine', 1476, d, .001); tone(2210, at, .3, .005 * v * k, 'sine', null, d, .001); tone(160, at, .08, .07 * v * k, 'sine', 110, d, .002); }
/* CADA FRASCO QUE SE ENCIENDE: un vidrio (el toque y su cristal) y UNA NOTA (n, la suya: M8_FRASCOS_SK), con la luz que llega (un brillo fino) */
const M8_FRASCOS_SK = [50, 57, 62, 66, 69, 71, 74, 76, 78, 81];
function m8VidrioSK(at, n, v = 1, pan = 0) { const d = sonPanSK(sonBusSK('sfxSala'), pan), s = sonPanSK(sonBusSK('sala'), pan), f = NT(n + 24) > 9000 ? NT(n + 12) : NT(n + 24);
  noiseHit(at, .006, { type: 'highpass', f: 5200, vol: .05 * v, dest: d }); [[1, 1, .7], [2.32, .45, .4], [3.9, .2, .22]].forEach(([m, a, du]) => { const ff = f * m; if (ff < 10000) tone(ff, at, du, .018 * v * a, 'sine', ff * .998, d, .001); });
  tone(NT(n), at + .02, 3.2, .028 * v, 'sine', null, s, .03); tone(NT(n) * 2, at + .02, 1.8, .008 * v, 'sine', null, s, .03); sonRuidoSK(at, 1.2, { type: 'highpass', f: 6500, vol: .0015 * v, atk: .4, rel: .6, dest: d }); }
/* la luz de una línea de la factura que se enciende al leerla: un hilo de cristal, casi nada */
function m8LuzSK(at, v = 1) { const d = sonBusSK('sfx'); tone(2637, at, .5, .004 * v, 'sine', 2650, d, .05); noiseHit(at, .2, { type: 'highpass', f: 5500, vol: .006 * v, atk: .08, dest: d }); }
/* LA NOTA DE GANGA (la del capítulo 7): re5, limpia y larga; la primera nota del tema de SKI. Y desenvainarla (el acero que roza la vaina) */
function m8NotaGangaSK(at, v = 1, dur = 8, dest, n = 74) { const d = dest || sonBusSK('sfxSala'), f = NT(n);
  noiseHit(at, .006, { type: 'highpass', f: 5200, vol: .06 * v, dest: d }); tone(f, at, dur, .05 * v, 'sine', null, d, .004); tone(f * 1.0016, at, dur * .9, .022 * v, 'sine', null, d, .02);
  tone(f * 2, at, dur * .45, .011 * v, 'sine', null, d, .003); tone(f * 3.003, at, dur * .22, .004 * v, 'sine', null, d, .003); tone(f * 4.01, at, dur * .12, .002 * v, 'sine', null, d, .002); }
function m8DesenvainaSK(at, dur, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.3, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 2400, f2: 4300, q: 3, vol: .03 * v, vol2: .08 * v, atk: .05, rel: .04, dest: d }); }
/* EL YUNQUE DE LA FRAGUA (el del capítulo 7): un golpe afinado en n; o.cuerpo (el martillo grande), o.pan, o.du */
function m8YunqueSK(at, v = 1, n = 81, dest, o = {}) { const d = o.pan ? sonPanSK(dest || sonBusSK('sfxSala'), o.pan) : dest || sonBusSK('sfxSala'), f = NT(n), du = o.du ?? .9;
  noiseHit(at, .012, { type: 'highpass', f: 3600, vol: .12 * v, dest: d }); noiseHit(at, .03, { type: 'bandpass', f: Math.min(6000, f * 1.3), q: 2, vol: .07 * v, dest: d });
  [[1, 1, du], [2.76, .45, du * .55], [5.4, .22, du * .3], [8.93, .1, du * .18]].forEach(([m, a, dd]) => { const ff = f * m; if (ff < 10000) tone(ff, at, dd, .03 * v * a, 'sine', ff * .999, d, .001); });
  if (o.cuerpo) { tone(f / 4, at, .14, .1 * v * o.cuerpo, 'triangle', f / 6, d, .002); noiseHit(at, .05, { type: 'lowpass', f: 600, brown: true, vol: .08 * v * o.cuerpo, dest: d }); } }
/* EL CLAC LEJANO (el dominó del capítulo 5, una ficha sola, en algún pasillo): golpe sordo por lo lejano y sus ecos al otro lado */
function m8ClacLejosSK(at, v = 1, lado = 1) { const golpe = (a, k, p) => { const M = sonPanSK(sonBusSK('lejos'), p), F = sonPanSK(sonBusSK('muylejos'), p); tone(165, a, .1, .03 * v * k, 'triangle', 100, M, .002); noiseHit(a, .05, { type: 'bandpass', f: 800, q: 1, vol: .025 * v * k, dest: M }); tone(122, a, .16, .06 * v * k, 'sine', 80, F, .003); noiseHit(a, .09, { type: 'lowpass', f: 380, vol: .045 * v * k, brown: true, dest: F }); };
  golpe(at, 1, .6 * lado); golpe(at + .5, .45, -.4 * lado); golpe(at + 1.05, .22, .2 * lado); golpe(at + 1.7, .1, -.1 * lado); }
/* LA SÁBANA que resbala · las ruedecitas del espejo por las tablas · el espejo (un brillo de cristal, frío) · el cincel que talla en la piedra */
function m8SabanaSK(at, dur, v = 1) { const D = Math.max(.3, dur); cloth(at, D, .7 * v); noiseHit(at + D * .6, D * .6, { type: 'bandpass', f: 900, f2: 500, q: 1, vol: .03 * v, atk: .1, dest: sonBusSK('sfxSala') }); tone(1320, at + D * .8, .8, .003 * v, 'sine', 1300, sonBusSK('sfxSala'), .1); }
function m8RuedasSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); m8RuedaPapelSK(at, D, .5 * v, { f: 300, vuelta: 9, vuelta1: 7, pan0: .4, pan1: -.1, v1: .8 }); for (let t = .2, k = 0; t < D - .1; t += .5 + .5 * hsh(k, 1631), k++) { if (hsh(k, 1633) > .45) m8CrujeSK(at + t, .55 * v, k + 300, { dur: .3 }); else noiseHit(at + t, .02, { type: 'bandpass', f: 700, q: 2, vol: .06 * v, dest: d }); }
  noiseHit(at + D, .05, { type: 'bandpass', f: 380, q: 1.4, vol: .1 * v, dest: d }); tone(140, at + D, .12, .08 * v, 'sine', 90, d, .003); }
function m8EspejoSK(at, v = 1, dur = 2) { const d = sonBusSK('sfxSala'); [[2093, 1], [3136, .6], [4699, .35]].forEach(([f, a], i) => tone(f, at + i * .07, dur, .006 * v * a, 'sine', f * 1.003, d, dur * .4)); sonRuidoSK(at, dur, { type: 'highpass', f: 6000, vol: .0015 * v, vol2: .004 * v, atk: dur * .5, rel: dur * .4, dest: d }); }
function m8TallaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.5, dur); for (let t = 0, k = 0; t < D; t += .11 + .07 * hsh(k, 1641), k++) { const h = hsh(k, 1643); noiseHit(at + t, .02, { type: 'bandpass', f: 2600 + 900 * h, q: 2.5, vol: .07 * v, dest: d }); tone(1500 + 400 * h, at + t, .03, .008 * v, 'triangle', null, d, .001); if (k % 6 === 5) noiseHit(at + t + .03, .1, { type: 'highpass', f: 3500, vol: .015 * v, atk: .02, dest: d }); } }
/* LA PIEDRA DE GRÍMR con destino (sonGrimrSK de la serie va siempre por 'piedra'; esta puede ir por el camino cercano, tras la oreja) */
function m8PiedraSK(at, v = 1, dur = 3.4, dest) { const ac = AU.ac, d = dest || sonBusSK('piedra'), f = 55, g = ac.createGain();
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.17 * v, at + .06); g.gain.setTargetAtTime(0, at + .1, .2 + dur * .1); g.connect(d);
  for (const [ff, a] of [[f, 1], [f * 1.011, .7], [f * 2, .35]]) { const os = ac.createOscillator(), og = ac.createGain(); os.frequency.setValueAtTime(ff * 1.02, at); os.frequency.exponentialRampToValueAtTime(ff, at + .25); og.gain.value = a; os.connect(og); og.connect(g); os.start(at); os.stop(at + dur * 2.2); }
  [[2.92, .3, .9], [4.17, .2, .6], [5.43, .12, .4], [7.1, .07, .25]].forEach(([m, a, du]) => tone(f * m, at, du * .8, .028 * v * a, 'sine', f * m * .995, d, .004));
  noiseHit(at, .35, { type: 'bandpass', f: 150, q: 1.8, vol: .08 * v, brown: true, atk: .03, dest: d }); noiseHit(at, .08, { type: 'bandpass', f: 900, q: 1.2, vol: .015 * v, dest: d }); }
/* EL ACORDE DE GRÍMR CON DOS NOTAS (SKESP): la1 (la suya) y re2 (la de SKI), las dos de piedra, con sus parciales que no casan. Entra en at, crece hasta
   at + pico, baja un poco y SE CORTA EN SECO en at + corte */
function m8DosNotasSK(at, pico, corte, v = 1) { const ac = AU.ac, d = sonBusSK('sala'), g = ac.createGain(), fin = at + corte;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.1 * v, at + .4); g.gain.linearRampToValueAtTime(.2 * v, at + pico); g.gain.linearRampToValueAtTime(.11 * v, fin - .03); g.gain.linearRampToValueAtTime(0, fin); g.connect(d);
  [[55, 1], [73.42, .85]].forEach(([f, a], j) => { for (const [ff, b] of [[f, 1], [f * 1.009, .6], [f * 2, .3]]) { const os = ac.createOscillator(), og = ac.createGain(); os.frequency.setValueAtTime(ff * 1.015, at); os.frequency.exponentialRampToValueAtTime(ff, at + .6); og.gain.value = a * b; os.connect(og); og.connect(g); os.start(at); os.stop(fin + .02); }
    [[2.92, .3], [4.17, .2], [5.43, .12], [7.1, .07]].forEach(([m, b], i) => { const os = ac.createOscillator(), og = ac.createGain(); os.frequency.value = f * m * (1 - .002 * j); og.gain.setValueAtTime(0, at); og.gain.linearRampToValueAtTime(.12 * a * b, at + pico * (.6 + .1 * i)); og.gain.linearRampToValueAtTime(.03 * a * b, fin - .05); os.connect(og); og.connect(g); os.start(at); os.stop(fin + .02); }); });
  noiseHit(at, .5, { type: 'bandpass', f: 150, q: 1.8, vol: .1 * v, brown: true, atk: .05, dest: sonBusSK('sfxSala') }); }
/* ===================================================================== LOS TEMAS (copiados de cada capítulo, para la caja de música) ===================================================================== */
const M8_TEMAS_SK = {
  hvit: sonParteSK('d4:2 e4:1 f4:2 e4:1 | d4:3 c4:3 | d4:2 f4:1 a4:2 g4:1 | f4:2 e4:1 d4:3', 'Dm | C | Dm | C,Dm'),                   /* cap. 1 · Hvítmark */
  bosque: sonParteSK('d5:2 b4:1 c5:2 a4:1 | b4:3 g4:3 | a4:2 b4:1 c5:2 e5:1 | d5:5 r:1', 'G,Am | G | Am,C | D'),                     /* cap. 2 · las setas */
  dunas: sonParteSK('d4:2 eb4:1 f#4:2 g4:1 | a4:3 g4:2 f#4:1 | g4:2 a4:1 bb4:2 a4:1 | a4:5 r:1', 'D | D | Gm | D'),                  /* cap. 3 · las dunas */
  hijaz: sonParteSK('d4:3 a4:2 bb4:1 | c5:2 bb4:1 a4:2 f#4:1 | g4:2 a4:1 bb4:2 d5:1 | a4:5 r:1', 'D | Cm,D | Gm | D'),               /* cap. 3 · el tema de SKI en hijaz */
  bajamar: sonParteSK('f5:2 a5:2 c6:2 | bb5:2 g5:2 e5:2 | f5:4 a5:2 | g5:4 r:2', 'F | C7 | F | C'),                                  /* cap. 4 · el vals de Bajamar */
  casa: sonParteSK('d5:3 a4:3 | d5:2 e5:1 f#5:3 | e5:2 d5:1 c#5:2 b4:1 | a4:6', 'D | D | A | A') };                                   /* cap. 6 · la marcha del regimiento */
const M8_CORO_SK = [[38, 45, 50, 53], [36, 43, 48, 52], [34, 41, 50, 53], [36, 43, 48, 55], [38, 45, 50, 57], [36, 43, 52, 55], [31, 43, 47, 50], [38, 45, 50, 53]];   /* cap. 7 · el coro de los Tiznes */
/* ===================================================================== LAS MÚSICAS ===================================================================== */
/* cuánto se habla entre t0 y t1 (0…1; f filtra las líneas) */
function m8HablanSK(t0, t1, f) { let s = 0; for (const d of DLG) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
const m8CadaSK = (t0, t1, p, f = t => t) => { const o = []; if (!(t1 > t0)) return o; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
/* EL ÓRGANO DEL ALMACÉN, MÁS CÁLIDO: el acorde de Grímr que se abre hasta re mayor; con cuerdas graves debajo, la madera y, a veces, el vidrio de los frascos.
   T: los instantes de cada acorde (el último cierra); o.seco: el último se corta en seco; o.k0: por qué acorde empieza */
const M8_ALM_SK = [[33, 45, 52, 57], [33, 45, 55, 57, 62], [33, 45, 51, 58, 62, 67], [38, 45, 50, 57, 62, 66]];
function m8OrganoSK(E, T, v = 1, o = {}) { for (let k = 0; k < T.length - 1; k++) { const du = T[k + 1] - T[k], ult = k === T.length - 2, ns = o.acorde || M8_ALM_SK[(k + (o.k0 ?? 0)) % 4], kk = k; if (!(du >= .3)) continue;
    E.push([T[k], a => { sonConBusSK('sala', () => { sonArmonioSK(ns, a, o.seco && ult ? du - .05 : du * 1.02, v, { atk: Math.min(o.atk ?? 1.1, du * .5), rel: o.seco && ult ? .05 : (o.rel ?? 1.3), aire: .5, brillo: 1100 });
      sonCuerdasSK([ns[0] + 12, ns[1]], a, du, .32 * v, { atk: Math.min(1.4, du * .5), rel: o.seco && ult ? .05 : 1.2, f: 700 }); });
      if (!o.sinCruje && kk % 2 === 0) m8CrujeSK(a + .3, .4 * v, kk + (o.s ?? 0)); if (o.vidrio && kk % 3 === 1) sonFrascosSK(a + du * .5, .35 * v, 2, kk + 3, sonBusSK('lejos')); }]); } }
/* LA CAJA DE MÚSICA DE LOS RECUERDOS: los compases K de la parte P desde t0 (compás c cada uno): la melodía en la caja (o.oct semitonos sobre lo escrito, +12 por
   defecto) y el bajo de cada acorde dos octavas arriba, desafinado como las cajas viejas. o.falta(i, p, n) → esa nota no sale: solo el soplo de una botella vacía
   (los nueve señores); o.cola: el último compás se frena un poco */
function m8CajaSK(at_, P, K, t0, c, v0 = 1, o = {}) { const e8 = c / 6, oc = o.oct ?? 12;
  K.forEach((k, i) => { const tb = t0 + i * c, v = v0 * (1 - .6 * m8HablanSK(tb, tb + c)); if (k == null) return; const acs = P.acs[k % P.acs.length];
    acs.forEach((A, j) => at_(tb + j * 3 * e8, a => sonCajitaSK(A.r + 24, a, .42 * v, (hsh(i * 7 + j, 1701) - .5) * 30 - 15)));
    for (const [p, n, d] of P.mels[k % P.mels.length]) { const tt = tb + p * e8 * (o.cola && i === K.length - 1 ? 1 + .06 * p : 1), falta = !!(o.falta && o.falta(i, p, n));
      at_(tt, a => { if (falta) sonConBusSK('sala', () => sonBotellaSK(n, a, Math.max(.3, d * e8), .5 * v, { vacia: true })); else sonCajitaSK(n + oc, a, .9 * v, (hsh(tt * 3.1, 1703) - .5) * 40); }); } }); }
/* EL RECUERDO DE CADA FRASCO (cuatro compases desde t0): q = el número de la línea de la factura (1…10) */
function m8RecuerdoSK(at_, q, t0, c, v = 1) { const T = M8_TEMAS_SK, A = TEMA_SK;
  if (q <= 2) return m8CajaSK(at_, T.hvit, [0, 1, 2, 3], t0, c, v, { cola: true });
  if (q === 3) return m8CajaSK(at_, A.I, [0, 1, 2, 3], t0, c, v, { cola: true });
  if (q === 4) return m8CajaSK(at_, T.bosque, [0, 1, 2, 3], t0, c, v, { oct: 0, cola: true });
  if (q === 5) return m8CajaSK(at_, T.dunas, [0, 1, 2, 3], t0, c, v, { cola: true });
  if (q === 6) return m8CajaSK(at_, T.hijaz, [0, 1, 2, 3], t0, c, v, { cola: true });
  if (q === 7) return m8CajaSK(at_, T.bajamar, [0, 1, 2, 3], t0, c, v, { oct: -12, cola: true });
  if (q === 8) return m8CajaSK(at_, A.A, [0, 1, 7, null], t0, c, v, { falta: (i, p, n) => n === 72 || (i === 2 && p === 3) });   /* el cuarto compás, vacío: el décimo sitio */
  if (q === 9) return m8CajaSK(at_, T.casa, [0, 1, 2, 3], t0, c, v, { oct: 0, cola: true });
  /* la Fragua: el coro de los Tiznes arpegiado en la caja, dos acordes por compás, y LOS MARTILLOS en cada golpe: el yunque en la fundamental y, al fondo, otro */
  const e8 = c / 6, v0 = v; for (let i = 0; i < 4; i++) for (let h = 0; h < 2; h++) { const C = M8_CORO_SK[i * 2 + h], tb = t0 + i * c + h * 3 * e8, v = v0 * (1 - .6 * m8HablanSK(tb, tb + 3 * e8));
    at_(tb, a => { sonCajitaSK(C[0] + 24, a, .45 * v, -12); m8YunqueSK(a, .28 * v, C[0] + 36, sonBusSK('sfxSala'), { cuerpo: .4 }); m8YunqueSK(a + .05, .12 * v, C[1] + 36, sonBusSK('lejos'), { pan: h ? .5 : -.5 }); });
    [1, 2, 3].forEach((j, x) => at_(tb + x * e8, a => sonCajitaSK(C[j] + 24, a, .85 * v, (hsh(i * 9 + h * 3 + x, 1705) - .5) * 40))); }
  at_(t0 + 4 * c, a => { sonCajitaSK(62, a, .7 * v0, -20); m8YunqueSK(a, .35 * v0, 74, sonBusSK('sfxSala'), { cuerpo: .6, du: 1.4 }); }); }
Object.assign(VERSION_SK, {
  /* EL DÉCIMO SITIO: el tema de SKI despacio, CON VOCES GRAVES: el acorde en boca cerrada (fundamental, quinta, octava), las cuerdas muy graves debajo y la melodía
     cantada en «oo» una octava por debajo de lo escrito */
  m8voces: { bus: 'sala', paso(s, A, t, v, I, put) { const du = (I.split ? .5 : 1) * I.B;
      if (s === 0 || (s === 3 && I.split)) put(t, a => { sonCoroSK([A.r, A.r + 7, A.r + 12], a, du * .98, .5 * v, { voc: 'mm', atk: Math.min(1.2, du * .35), rel: 1.1 }); sonCuerdasSK([A.r], a, du, .3 * v, { atk: Math.min(1.2, du * .4), rel: 1.2, f: 420 }); }); },
    mel(n, a, d, v) { sonCoroSK([n - 12], a, Math.max(.4, d * .96), .62 * v, { voc: 'oo', atk: Math.min(.3, d * .3), rel: .45 }); } },
  /* EL SALTO: EL TEMA ENTERO, CON TODO. La épica de la serie (cuerdas, tuba, coro «aa», metales, tambor y timbal) con un instrumento de cada mundo: el yunque de la
     Fragua en cada golpe, el arpa de Bajamar que arpegia, el oud de las dunas, la zanfona de Hvítmark y la caja de música de la Casa doblando la melodía, y una
     botella del almacén en el bajo de cada compás. o.ganga: la nota de Ganga dobla el primer «re» */
  m8todo: { bus: 'epica', paso(s, A, t, v, I, put) { const e8 = I.e8, du = (I.split ? 3 : 6) * e8, q = A.r + 7 > 49 ? A.r - 5 : A.r + 7;
      if (s === 0 || (s === 3 && I.split)) put(t, a => { sonCuerdasSK([A.r, A.r + 12], a, du * .95, 1.05 * v, { atk: .05, f: 1600 }); sonTubaSK(A.r, a, du * .85, .7 * v); sonCoroSK(A.n, a, du, .7 * v, { voc: 'aa', atk: .15, rel: .5 }); sonMetalesSK(A.n, a, du * .85, .45 * v, { brillo: 2000 }); });
      if (s === 0) put(t, a => { sonTamborSK(a, (I.k % 2 ? .75 : 1) * v); sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .7 * v); m8YunqueSK(a, .7 * v, A.r + 36, sonDestSK(), { cuerpo: .6 }); sonBotellaSK(A.r + 12, a, du * .7, .5 * v, { aire: .5 }); });
      if (s === 3) put(t, a => { sonTamborSK(a, .6 * v); m8YunqueSK(a, .45 * v, q + 36, sonDestSK()); if (!I.split) sonTubaSK(q, a, e8 * 1.4, .55 * v); });
      if (s === 1 || s === 4) put(t, a => sonArpaPedalSK(A.n[s === 1 ? 1 : 2] + 12, a, e8 * 4, .5 * v));
      if (s === 2) put(t, a => sonOudSK(A.n[0], a, e8 * 2, .55 * v));
      put(t, a => sonMarcoSK(a, (s === 0 || s === 3 ? .5 : .25) * v, s % 3 ? 'alto' : 'bajo'));
      if (I.k % 4 === 3 && s === 3) put(t, a => sonRedobleSK(a, 3 * e8, .15, .75)); },
    mel(n, a, d, v, I) { sonMetalesSK([n, n - 12], a, d * .95, .9 * v, { brillo: 2700 }); sonCuerdasSK([n + 12], a, d, .55 * v, { atk: .05, f: 3100 }); sonZanfonaSK(n, a, d * .95, .55 * v); sonCajitaSK(n + 12, a, .5 * v, 0, sonDestSK());
      if (I.o.ganga && I.b === 0 && n === 62) m8NotaGangaSK(a, .6, 5, sonDestSK()); } } });
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* Lo que dibujan los directores manda: hlgTiemposSK (SKHUE, SKMOS), cotTiemposSK (SKCOT), aboTiemposSK (SKABO, SKVER), preTiemposSK (SKPRE, SKPED) y sitTiemposSK
   (SKSIT, SKSAL, SKFIN, SKESP), todas con guarda. Cada clave con su forma: nu (un instante), par ([desde, hasta…]), li (una lista), tramos ([[desde, hasta…]…]).
   Lo que falte, de las marcas. LAS CLAVES QUE SE LEEN:
     SKHUE  anda · sienta · pliego · tumba · pelusa {asoma, susto, avisa, asoman, van, lomo} · sola · crac · levanta · sacude · firma · contrato · alTimbre
     SKMOS  toques · vuelvo · puerta · blup · vuelve · cierra · manguitos · rollo · factura {suelta, cae, sigue, pierde} · ofendidas · vamos {ski, brusca, pliego} · pasos
     SKCOT  lineas [{n, lee, enciende}] · pasos · saltitos · barren · margen · repasa · tapa · diez · lametones · despega · resbala · pulgar · vuelta / siguiente /
            otro · elnombre · dedo · digno
     SKABO  abacoPasadas · gira · lengua · bolsas · monedas · muerde · pilas · tres · sello · impreso · silencio
     SKVER  hilo · chasquido · frasco · rosa · tapa · etiqueta · coge · vuelta · deja
     SKPRE  pasos [[a, b, ritmo]…] · acta · pluma · silencios · grieta · lengua · lenguaFuera · firma · runa
     SKPED  impreso · lapiz · coge · escribe · escribe2 · recoge · sello · deja · fondo · vuelve
     SKSIT  anda · descuelga · moja · escribe · cuelga · pelusa {coge, protesta, devuelve} · sienta · clac · sonrie
     SKSAL  baja · anda · lameton · lomo · contratos · desenvaina · nota · brilla · abre · cae
     SKFIN  losa · temporada · creditos      SKESP  rueda · deja · seva · aplana · sabana · reflejo · aliento · negro */
function m8TiemposSK(soloMarcas) { const H = SKHUE, M = SKMOS, C = SKCOT, B = SKABO, V = SKVER, P = SKPRE, D = SKPED, S = SKSIT, Z = SKSAL, F = SKFIN, X = SKESP;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const Dd = {}; if (!soloMarcas) { const fs = [typeof hlgTiemposSK === 'function' && hlgTiemposSK, typeof cotTiemposSK === 'function' && cotTiemposSK, typeof aboTiemposSK === 'function' && aboTiemposSK, typeof preTiemposSK === 'function' && preTiemposSK, typeof sitTiemposSK === 'function' && sitTiemposSK];
    for (const f of fs) { if (!f) continue; const r = lee(f); for (const q in r) if (/^SK[A-Z]{3}$/.test(q) && ob(r[q]) === r[q]) Dd[q] = Object.assign(Dd[q] || {}, r[q]); } }
  const dH = ob(Dd.SKHUE), dM = ob(Dd.SKMOS), dC = ob(Dd.SKCOT), dB = ob(Dd.SKABO), dV = ob(Dd.SKVER), dP = ob(Dd.SKPRE), dD = ob(Dd.SKPED), dS = ob(Dd.SKSIT), dZ = ob(Dd.SKSAL), dF = ob(Dd.SKFIN), dX = ob(Dd.SKESP);
  const nu = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][0] : o[k]; return m8NumSK(x) ? x : def; };
  const par = (o, k, def) => { let x = o[k]; if (m8NumSK(x)) x = [x]; if (!Array.isArray(x) || !x.length || !x.every(m8NumSK)) return def; if (!def) return x.slice(); const r = def.map((d, i) => i < x.length ? x[i] : d + x[x.length - 1] - def[x.length - 1]); for (let i = 1; i < r.length; i++) r[i] = Math.max(r[i], r[i - 1] + .05); return r; };
  const li = (o, k, def) => { const x = o[k]; if (m8NumSK(x)) return [x]; if (!Array.isArray(x)) return def; const r = x.map(y => Array.isArray(y) ? y[0] : y).filter(m8NumSK); return r.length ? r : def; };
  const tramos = (o, k, def) => { const x = o[k]; if (!Array.isArray(x)) return def; const r = x.filter(y => Array.isArray(y) && y.length >= 2 && m8NumSK(y[0]) && m8NumSK(y[1]) && y[1] > y[0]); return r.length ? r : def; };
  /* SKCOT · las líneas de la factura (lo que publique el director manda; si no, facturaSK()) */
  const FA = typeof facturaSK === 'function' ? facturaSK() : [], LC = Array.isArray(dC.lineas) ? dC.lineas : [];
  const lineas = FA.map((l, j) => { const q = ob(LC.find(x => ob(x).n === l.n) || LC[j]); return { n: l.n, lee: m8NumSK(q.lee) ? q.lee : l.t, enciende: m8NumSK(q.enciende) ? q.enciende : l.t2 }; }).filter(l => m8NumSK(l.enciende));
  const pH = ob(dH.pelusa), fM = ob(dM.factura), vM = ob(dM.vamos), pS = ob(dS.pelusa), cae = par(dZ, 'cae', [Z.cae, Z.END]);
  const fondo = nu(dD, 'fondo', D.alfondo), vuelve = nu(dD, 'vuelve', D.presumida - .25);
  /* el silencio largo de la pregunta (los siete segundos): el tramo más largo que publique el director; si no, de «aprendido» a «buena» */
  const sil = tramos(dP, 'silencios', []).reduce((m, s) => !m || s[1] - s[0] > m[1] - m[0] ? s : m, null) || [P.aprendidoE, P.buena - .1];
  return {
    lugares: [[0, 'negro'], [H.A, 'ventanilla'], [C.A, 'pasillo'], [B.A, 'ventanilla'], [fondo, 'pasillo'], [vuelve, 'ventanilla'], [S.A, 'nave'], [cae[0], 'nada'], [F.A, 'fin'], [X.A, 'espejo']],
    /* LOS SILENCIOS: [desde, hasta, ambiente que queda]. El de los siete segundos de SKPRE (el aire baja un poco) y el negro del final (nada) */
    mudos: [[sil[0], sil[1], .7], [nu(dX, 'negro', X.negro), X.END + 2, 0]],
    SKHUE: { anda: par(dH, 'anda', null), sienta: par(dH, 'sienta', [H.sienta, H.cruza]), pliego: par(dH, 'pliego', null), tumba: par(dH, 'tumba', [H.tumba, H.tumba + 1.4]),
      pelusa: { asoma: nu(pH, 'asoma', H.pelusa), susto: nu(pH, 'susto', H.pelusa + 1.2), avisa: nu(pH, 'avisa', H.avisa), asoman: li(pH, 'asoman', [H.avisa + .25, H.avisa + .35, H.avisa + .45]), van: par(pH, 'van', [H.avisa + .7, H.avisa + 1.6]), lomo: par(pH, 'lomo', null) },
      sola: par(dH, 'sola', [H.asoma, H.esconde]), crac: nu(dH, 'crac', H.crac), levanta: par(dH, 'levanta', [H.levanta, H.levanta + 1.1]), sacude: par(dH, 'sacude', [H.sacude, H.sacude + 1.1]),
      firma: par(dH, 'firma', [H.firma, H.runa]), contrato: par(dH, 'contrato', [H.lengua, H.firma]), lengua: H.lengua, alTimbre: par(dH, 'alTimbre', null) },
    SKMOS: { toques: li(dM, 'toques', [M.timbre1, M.timbre2]), vuelvo: par(dM, 'vuelvo', [M.cartel, M.cartel + 2]), puerta: par(dM, 'puerta', [M.puerta, M.blup - .1]), blup: nu(dM, 'blup', M.blup), vuelve: par(dM, 'vuelve', [M.mostrador, M.mostrador + 1.2]),
      cierra: par(dM, 'cierra', null), manguitos: li(dM, 'manguitos', [M.manguitos, M.manguitos + 1.6]), rollo: par(dM, 'rollo', [M.rollo, M.rollo + .8, M.suelta - .6, M.suelta]),
      factura: { suelta: nu(fM, 'suelta', M.suelta), cae: nu(fM, 'cae', M.cae), sigue: nu(fM, 'sigue', M.sigue), pierde: nu(fM, 'pierde', M.pierde) }, ofendidas: nu(dM, 'ofendidas', M.ofendidas),
      vamos: { ski: nu(vM, 'ski', M.vamos + .9), brusca: nu(vM, 'brusca', M.vamos + 1.3), pliego: nu(vM, 'pliego', M.vamos + 1.1) }, pasos: par(dM, 'pasos', null) },
    SKCOT: { lineas, pasos: tramos(dC, 'pasos', []), saltitos: tramos(dC, 'saltitos', []), barren: par(dC, 'barren', [C.fila, C.porbrannE]), margen: nu(dC, 'margen', C.margen + .1), repasa: par(dC, 'repasa', [C.repasa + .2, C.tresveces - .3]),
      tapa: par(dC, 'tapa', [C.tapa, C.abre]), diez: nu(dC, 'diez', C.diez + .2), lametones: par(dC, 'lametones', [C.lametones, C.despega]), despega: nu(dC, 'despega', C.despega + .15), resbala: par(dC, 'resbala', [C.despega + .1, C.despega + .8]),
      pulgar: nu(dC, 'pulgar', C.pulgar + .25), vuelta: li(dC, 'vuelta', [C.vuelta, C.vuelta + .9]), elnombre: nu(dC, 'elnombre', C.elnombre), siguiente: li(dC, 'siguiente', [C.siguiente + .6, C.siguiente + 1.4]), otro: li(dC, 'otro', [C.otro + .3, C.otro + 1.1]),
      dedo: par(dC, 'dedo', [C.dedo + .1, C.dedo + 2.3]), digno: par(dC, 'digno', [C.abre2 - 1.8, C.abre2]) },
    SKABO: { abaco: li(dB, 'abacoPasadas', m8CadaSK(B.abaco + .1, B.total - .1, .14)), gira: nu(dB, 'gira', B.gira), lengua: nu(dB, 'lengua', B.lenguacae + .2), bolsas: nu(dB, 'bolsas', B.saca + .4), monedas: par(dB, 'monedas', [B.vuelca + .12, B.vuelca + .9]),
      muerde: nu(dB, 'muerde', B.muerde + .5), pilas: li(dB, 'pilas', [B.cuenta + .2, B.pila2 + .2, B.pila3 + .2]), tres: nu(dB, 'tres', B.selleva + .3), sello: nu(dB, 'sello', B.sello), impreso: nu(dB, 'impreso', B.impreso + 1.1), silencio: par(dB, 'silencio', [B.silencio, B.quelopague]) },
    SKVER: { hilo: par(dV, 'hilo', [V.hilo, V.oreja]), chasquido: nu(dV, 'chasquido', V.oreja), frasco: nu(dV, 'frasco', V.frasco + 1), rosa: nu(dV, 'rosa', V.rosa), tapa: nu(dV, 'tapa', V.tapa), etiqueta: nu(dV, 'etiqueta', V.etiqueta),
      coge: nu(dV, 'coge', V.alarga + .55), vuelta: par(dV, 'vuelta', [V.alarga + .4, V.alarga + 1.5]), deja: nu(dV, 'deja', V.deja + 1.15) },
    SKPRE: { pasos: tramos(dP, 'pasos', [[P.pasea, P.apoya + .5, .55], [P.para, P.paraque - .2, .55], [P.dicta, P.acambio - .3, .6]]), acta: nu(dP, 'acta', P.acta + .3), pluma: tramos(dP, 'pluma', [[P.acta + 1.1, P.acta + 5]]),
      grieta: nu(dP, 'grieta', P.pierdan), lengua: par(dP, 'lengua', [P.dicta, P.acambio]), lenguaFuera: nu(dP, 'lenguaFuera', P.funciona + .6), firma: par(dP, 'firma', [P.firma, P.firma + 1.5]), runa: nu(dP, 'runa', P.runa) },
    SKPED: { impreso: nu(dD, 'impreso', D.impreso + .1), lapiz: par(dD, 'lapiz', [D.lapiz, D.lapiz + .7]), coge: nu(dD, 'coge', D.lapiz + .8), escribe: par(dD, 'escribe', [D.escribe, D.cabeza]), escribe2: par(dD, 'escribe2', [D.escribe2, D.escribe2 + 1.6]),
      recoge: nu(dD, 'recoge', D.sella - .6), sello: nu(dD, 'sello', D.sella), deja: nu(dD, 'deja', D.escribe2 + 1.7), fondo, vuelve },
    SKSIT: { anda: par(dS, 'anda', [S.A + .1, S.para - .2]), descuelga: nu(dS, 'descuelga', S.descuelga), moja: nu(dS, 'moja', S.moja), escribe: par(dS, 'escribe', [S.escribe, S.escribe + 2.4]), cuelga: nu(dS, 'cuelga', S.cuelga),
      pelusa: { coge: nu(pS, 'coge', S.pelusa + .4), protesta: par(pS, 'protesta', [S.protesta, S.protesta + 1.2]), devuelve: nu(pS, 'devuelve', S.devuelve + .7) }, sienta: par(dS, 'sienta', [S.sienta, S.sienta + .8]), clac: nu(dS, 'clac', S.clac), sonrie: nu(dS, 'sonrie', S.sonrie) },
    SKSAL: { baja: par(dZ, 'baja', [Z.depie, Z.depie + 1.5]), anda: par(dZ, 'anda', [Z.depie + 1.6, Z.depie + 2.8]), lameton: nu(dZ, 'lameton', Z.brusca), lomo: nu(dZ, 'lomo', Z.brusca + 1.05), contratos: par(dZ, 'contratos', [Z.contratos, Z.contratos + 1.44]),
      desenvaina: par(dZ, 'desenvaina', [Z.desenvaina, Z.desenvaina + 1.2]), nota: nu(dZ, 'nota', Z.nota), brilla: par(dZ, 'brilla', [Z.brilla, Z.abre]), abre: nu(dZ, 'abre', Z.abre), cae },
    SKFIN: { losa: nu(dF, 'losa', F.piedra), temporada: nu(dF, 'temporada', F.temporada), creditos: nu(dF, 'creditos', F.creditos) },
    SKESP: { rueda: par(dX, 'rueda', [X.empuja, X.deja]), deja: nu(dX, 'deja', X.deja), seva: nu(dX, 'seva', X.seva), aplana: par(dX, 'aplana', [X.seva + .7, X.seva + 2.4]), sabana: par(dX, 'sabana', [X.sabana, X.sabana + 1.05, X.reflejo - .35]),
      reflejo: par(dX, 'reflejo', [X.reflejo, X.reflejo + 1.5]), aliento: par(dX, 'aliento', [X.acorde + .1, X.acorde + 1.45, X.acorde + 3.1]), negro: nu(dX, 'negro', X.negro) } }; }
/* la línea de Grímr que cae dentro del tema del salto ([desde, hasta] o null) */
function m8AnotaSK(t0, t1) { const d = DLG.find(d => d.who === 'grimr' && d.t > t0 + 1 && d.t < t1 - 1); return d ? [d.t - .25, d.t + (d.tw ?? d.txt.length / 15) + .2] : null; }
function m8NumSK(x) { return typeof x === 'number' && isFinite(x); }
const SON_SK = m8TiemposSK(true);   /* con las marcas al cargar; otra vez, con todo cargado, al montar la partitura (filmEventsSK) */
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* GRÍMR: su piedra medio segundo antes de cada línea suya. En SKPRE, más floja (es el silencio). DESDE LA OREJA, por el camino cercano (m8CercaSK) */
function m8GrimrSK(E, at) { const o = SKVER.oreja; for (const d of DLG) if (d.who === 'grimr') { if (!/[a-záéíóúüñ]/i.test(d.txt)) continue; const pre = d.t >= SKPRE.A && d.t < SKPRE.END, v = (d.txt.length < 7 ? .75 : 1) * (pre ? .65 : 1);
    if (d.t < o) at(Math.max(0, d.t - .55), a => sonGrimrSK(a, v)); else at(d.t - .55, a => m8PiedraSK(a, v * .9, 3.4, m8CercaSK('piedra'))); } }
/* 1 · HUELGA: NADA de música. Andar, sentarse, los saltitos de Pliego, Brusca que se tumba, la pelusa que la reconoce y avisa a las demás (y se le suben al lomo),
   la que asoma en la pausa larga, EL CRAC del bocadillo, levantarse y sacudirse el polvo, la lengua con el contrato, la pluma, LA RUNA que aparece sola, y al timbre */
function m8HueSK(E, at) { const X = SON_SK.SKHUE, P = X.pelusa;
  if (X.anda) m8PasosSK(at, X.anda[0] + .1, X.anda[1], .5, .7, 10);
  at(X.sienta[0], a => { cloth(a, .5, .55); m8CrujeSK(a + .3, .5, 3, { dur: .3 }); }); at(X.sienta[0] + .7, a => { thump(a, .35, 95); m8PolvoSK(a + .02, .5); }); at(X.sienta[1] - .2, a => cloth(a, .3, .4));
  if (X.pliego) for (let t = X.pliego[0]; t < X.pliego[1]; t += .3) { const tt = t; at(tt, a => m8SaltitoSK(a, .8, Math.round(tt * 10))); }
  { const [a0, a1] = X.tumba; for (let t = a0, k = 0; t < a1 - .4; t += .3, k++) { const kk = k; at(t, a => m8PasoSK(a, .35, 40 + kk)); } at(a1 - .3, a => { thump(a, .35, 80); cloth(a + .05, .4, .4); m8PolvoSK(a + .05, .4); noiseHit(a + .5, .5, { type: 'bandpass', f: 600, f2: 300, q: 1, vol: .03, atk: .2, dest: sonBusSK('sfx') }); }); }
  at(P.asoma, a => m8PelusaSK(a, .7, 1, { pan: .3 })); at(P.susto, a => { m8PelusaSK(a, 1, 2, { pan: .3, f: 4200 }); m8PelusaSK(a + .08, .8, 3, { pan: .3, f: 4400 }); }); at(P.avisa, a => m8PelusasSK(a, .8, 3, 4, { pan: .2 }));
  P.asoman.forEach((t, k) => at(t, a => m8PelusaSK(a, .6, 10 + k))); at(P.van[0], a => { const D = Math.max(.4, P.van[1] - P.van[0]); for (let k = 0; k < D / .06; k++) noiseHit(a + k * .06, .012, { type: 'bandpass', f: 2400 + 900 * hsh(k, 1801), q: 3, vol: .012, dest: sonBusSK('sfx') }); });
  if (P.lomo) { at(P.lomo[0], a => m8PelusaSK(a, .7, 20, { pan: 0 })); at(P.lomo[1], a => { noiseHit(a, .05, { type: 'lowpass', f: 900, vol: .03, brown: true, dest: sonBusSK('sfx') }); m8PelusaSK(a + .05, .5, 21, { pan: 0, baja: true }); }); }
  at(X.sola[0], a => m8PelusaSK(a, .55, 30, { pan: -.4 })); at(X.sola[1], a => m8PelusaSK(a, .5, 31, { pan: -.4, baja: true }));
  at(X.crac, a => m8GrietaSK(a, .9, 1)); at(SKHUE.huelgaE - 1.7 + 4 * (SKI_ANIM_T_34.golpeaSuelo || .1), a => { thump(a, .55, 92); m8CrujeSK(a, .5, 9, { dur: .2 }); m8PolvoSK(a + .03, .5); });
  at(X.levanta[0], a => { cloth(a, .5, .55); m8CrujeSK(a + .2, .5, 5, { dur: .3 }); });
  { const [s0, s1] = X.sacude; for (let t = s0 + .15, k = 0; t < s1; t += .28, k++) { const kk = k; at(t, a => { noiseHit(a, .05, { type: 'bandpass', f: 900 + 200 * hsh(kk, 1803), q: 1.2, vol: .06, dest: sonBusSK('sfx') }); if (kk < 3) m8PolvoSK(a + .02, .45); }); } }
  at(X.lengua, a => m8LenguaSK(a, .8, 'saca', 1)); at(X.contrato[0] + .4, a => paperFlip(a, .4));
  at(X.firma[0], a => m8LapizSK(a, Math.max(.4, X.firma[1] - X.firma[0] - .2), 1, { s: 3 })); at(X.firma[1], a => m8RunaSK(a, 1, 1));
  if (X.alTimbre) m8PasosSK(at, X.alTimbre[0] + .1, X.alTimbre[1], .5, .7, 60); }
/* 2 · LA VENTANILLA: el timbre (nada), otra vez más fuerte (nada); el papel «Vuelvo en un momento.» y EL ÓRGANO DEL ALMACÉN, cálido, muy bajo. La puerta sin
   pomo, ¡BLUP!, y cuatro compases del vals de la Recolectora mientras se coloca y se pone los manguitos; el órgano vuelve. El rollo que sale de debajo, SE
   SUELTA Y RUEDA por el mostrador, CAE y SIGUE por el pasillo (cada vez más lejos)… las pelusas, ofendidas; y al final, re mayor en «...Vamos.» */
function m8MosSK(E, at) { const M = SKMOS, X = SON_SK.SKMOS, F = X.factura;
  X.toques.forEach((t, k) => at(t, a => m8TimbreSK(a, k ? 1.25 : .9, !k)));
  if (X.pasos) m8PasosSK(at, X.pasos[0] + .1, X.pasos[1], .5, .7, 80);
  at(X.vuelvo[0] + .1, a => paperFlip(a, .25));
  m8OrganoSK(E, [M.cartel + .3, M.puerta + .2, X.blup - .2], .55, { seco: true, k0: 0 });
  at(X.puerta[0], a => m8PuertaSK(a, Math.max(.6, X.puerta[1] - X.puerta[0]), 1)); at(X.blup, a => m8BlupSK(a, 1.1));
  { const c = 1.9, t0 = X.blup + .9; sonTocaSK(E, { ver: 'viscosa', tema: TEMA_RECOLECTORA_SK, t0, compas: c, forma: [['A', 0, 4]], v: .75, mel: b => m8HablanSK(t0 + b * c, t0 + (b + 1) * c) < .35 });
    at(X.vuelve[0], a => sonBabosaSK(a, Math.max(.6, X.vuelve[1] - X.vuelve[0]), .6, { s: 2 })); if (X.cierra) at(X.cierra[1], a => m8PuertaCierraSK(a, .8));
    X.manguitos.forEach((t, k) => at(t, a => m8ManguitoSK(a, 1, k)));
    m8OrganoSK(E, m8CadaSK(t0 + 4 * c + .3, X.rollo[3] - .4, 5.6).concat([X.rollo[3] - .4]), .5, { seco: true, k0: 1, s: 10 }); }
  at(X.rollo[0], a => m8RolloSK(a, 1)); at(X.rollo[1], a => m8RolloSK(a, 1, true));
  at(F.suelta, a => m8RuedaPapelSK(a, Math.max(.4, F.cae - F.suelta), 1, { f: 360, vuelta: 5, vuelta1: 8, pan0: -.1, pan1: .25 }));
  at(F.cae, a => m8CaePapelSK(a, 1));
  at(F.cae + .2, a => m8RuedaPapelSK(a, Math.max(.6, F.sigue - F.cae - .2), .9, { f: 300, vuelta: 7, pan0: .25, pan1: .5 }));
  at(F.sigue, a => m8RuedaPapelSK(a, Math.max(1, F.pierde + 1.4 - F.sigue), .8, { f: 300, fk: .7, vuelta: 7, vuelta1: 5, pan0: .5, pan1: -.3, v1: .15, dest: sonBusSK('lejos') }));
  at(F.pierde + .9, a => { const d = sonBusSK('muylejos'); tone(120, a, .2, .05, 'sine', 80, d, .003); noiseHit(a, .1, { type: 'lowpass', f: 400, vol: .04, brown: true, dest: d }); });
  at(X.ofendidas, a => m8OfendidasSK(a, 1, 3));
  m8OrganoSK(E, m8CadaSK(M.cobrando - .3, M.vamos - .2, 5.4).concat([M.vamos - .2]), .5, { k0: 2, s: 20, vidrio: true });
  at(M.vamos - .2, a => sonConBusSK('sala', () => { sonArmonioSK(M8_ALM_SK[3], a, M.END - M.vamos + .2, .55, { atk: 1, rel: .6, aire: .5, brillo: 1100 }); sonCuerdasSK([38, 50], a, M.END - M.vamos, .35, { atk: 1, rel: .6, f: 700 }); }));
  [['ski', .75], ['brusca', .45], ['pliego', .5]].forEach(([w, v], j) => { const t0 = X.vamos[w]; if (w === 'pliego') { for (let t = t0; t < M.END - .2; t += .3) { const tt = t; at(tt, a => m8SaltitoSK(a, .6, Math.round(tt * 10))); } } else m8PasosSK(at, t0, M.END - .1, w === 'ski' ? .5 : .32, v, 90 + j * 20, { papel: true }); }); }
/* 3 · COTEJAR: el pasillo (el órgano entra muy bajo y se va), los pasos de SKI sobre la factura, los saltitos de Pliego, las escobitas de las pelusas; cada línea
   que Pliego lee, una luz; CADA FRASCO QUE SE ENCIENDE, UN VIDRIO, SU NOTA Y LOS CUATRO COMPASES DE SU MUNDO EN CAJA DE MÚSICA (la Fragua, con martillos). La
   lengua que apunta y repasa, la tapa, LOS DIEZ A LA VEZ (un acorde), los lametones, la etiqueta que se despega y resbala, el pulgar, la vuelta… y EL NOMBRE:
   la nota de Ganga, sola. Las otras dos vueltas, el dedo que pasa por las letras y la tapa, muy digna */
function m8CotSK(E, at) { const C = SKCOT, X = SON_SK.SKCOT;
  m8OrganoSK(E, [C.pasillo + .2, C.fila + 1.2, C.costado - .2], .4, { seco: true, k0: 2, s: 30 });
  X.pasos.forEach(([a0, a1], j) => m8PasosSK(at, a0 + .05, a1, .45, .6, 100 + j * 13, { papel: true, agacha: .7 }));
  X.saltitos.forEach(([a0, a1]) => { for (let t = a0 + .05; t < a1; t += .3) { const tt = t; at(tt, a => m8SaltitoSK(a, .5, Math.round(tt * 10))); } });
  { const [b0, b1] = X.barren; for (let t = b0 + .3, k = 0; t < b1; t += .46, k++) { const kk = k; at(t + .04 * hsh(k, 1811), a => m8BarreSK(a, .8, kk, kk % 2 ? .45 : .15)); } }
  /* las líneas, los frascos y los recuerdos (las dos primeras se encienden a la vez: un recuerdo para las dos) */
  const L = X.lineas.slice().sort((a, b) => a.enciende - b.enciende), G = []; for (const l of L) { const g = G[G.length - 1]; if (g && Math.abs(g.t - l.enciende) < .3) g.ns.push(l.n); else G.push({ t: l.enciende, ns: [l.n] }); }
  X.lineas.forEach(l => { if (m8NumSK(l.lee)) at(l.lee, a => m8LuzSK(a, 1)); });
  /* el vidrio baja si cae sobre una línea (el de Brann tapaba «Por Brann.», que es corta: 7,9 dB de voz) */
  G.forEach((g, i) => { g.ns.forEach((n, j) => { const tv = g.t + j * .18, vv = .9 * (1 - .5 * m8HablanSK(tv, tv + .6)); at(tv, a => m8VidrioSK(a, M8_FRASCOS_SK[(n - 1) % 10], vv, n % 2 ? -.25 : .25)); });
    const sig = G[i + 1] ? G[i + 1].t : null, t0 = g.t + .35, c = sig ? clamp((sig - .4 - t0) / 4, .95, 1.7) : 1.45, q = Math.max(...g.ns); m8RecuerdoSK(at, q, t0, c, q === 10 ? .9 : .8); });
  at(X.margen, a => m8LenguaSK(a, .7, 'escribe', 2, 1.6)); { const [r0, r1] = X.repasa; for (let t = r0, k = 0; t < r1; t += .45, k++) { const kk = k; at(t, a => m8LenguaSK(a, .6, 'toca', kk)); } }
  at(X.tapa[0], a => m8TapaPliegoSK(a, 1, true)); at(X.tapa[1], a => m8TapaPliegoSK(a, .8));
  at(X.diez, a => { M8_FRASCOS_SK.forEach((n, k) => m8VidrioSK(a + k * .035, n, .55, (k - 4.5) * .12)); sonConBusSK('sala', () => { sonArmonioSK([38, 50, 57, 62, 66], a + .1, 4.2, .6, { atk: 1.4, rel: 2, aire: .4, brillo: 1200 }); sonCuerdasSK([50, 57, 62, 66, 71], a + .1, 4, .45, { atk: 1.5, rel: 2.2, f: 1600 }); }); });
  { const [l0, l1] = X.lametones; for (let t = l0 + .1; t < l1 - .1; t += .45) at(t, a => m8LametonSK(a, .8)); }
  at(X.despega, a => m8DespegaSK(a, 1)); at(X.resbala[0], a => m8ResbalaSK(a, X.resbala[1] - X.resbala[0], 1));
  at(X.pulgar, a => noiseHit(a, .03, { type: 'bandpass', f: 1200, q: 2, vol: .05, dest: sonBusSK('sfx') }));
  [X.vuelta, X.siguiente, X.otro].forEach((V, k) => { at(V[0], a => m8EtiquetaSK(a, .9, 40 + k * 2)); if (V.length > 2) at(V[2], a => m8EtiquetaSK(a, .6, 41 + k * 2)); });
  at(X.elnombre, a => m8NotaGangaSK(a, .55, 7, sonBusSK('sala')));
  at(X.dedo[0], a => m8DedoSK(a, X.dedo[1] - X.dedo[0], .9, 7, { roza: true }));
  at(X.digno[0], a => m8TapaPliegoSK(a, 1, true)); at(X.digno[1], a => m8TapaPliegoSK(a, .8)); }
/* 4 · PAGAR: el ábaco de frascos pequeños (cada cuenta), el órgano cálido muy bajo, el papel que gira y LA LENGUA QUE SE CAE; las bolsas, las monedas de Hvítmark
   volcadas, la mordida, las pilas, las tres últimas; EL SELLO PAGADO; el impreso; el silencio del «De usted.» (nada); y al elegir, re mayor, quieto, hasta la oreja */
function m8AboSK(E, at) { const B = SKABO, X = SON_SK.SKABO;
  X.abaco.forEach((t, k) => at(t, a => m8AbacoSK(a, .8, k, -.2 + .3 * hsh(k, 1821))));
  m8OrganoSK(E, m8CadaSK(B.abaco + .2, X.silencio[0] - .1, 5.8).concat([X.silencio[0] - .1]), .45, { seco: true, k0: 0, s: 40, vidrio: true });
  at(X.gira, a => m8PapelSK(a, .8, .6)); at(X.lengua, a => m8LenguaCaeSK(a, 1));
  at(B.hambre, a => sonBabosaSK(a, 1.6, .45, { s: 5 }));
  at(X.bolsas, a => { cloth(a - .3, .3, .4); m8BolsaSK(a, 1, 1); m8BolsaSK(a + .35, .9, 2); }); at(X.monedas[0], a => m8VuelcaSK(a, X.monedas[1] - X.monedas[0], 1, 3));
  at(X.muerde, a => m8MuerdeSK(a, 1)); X.pilas.forEach((t, k) => at(t, a => m8PilaSK(a, 1, k))); at(X.tres, a => { for (let k = 0; k < 3; k++) m8MonedaSK(a + k * .12, .7, 90 + k); cloth(a + .3, .2, .3); });
  at(X.sello, a => m8SelloSK(a, 1)); at(X.impreso, a => m8PapelSK(a, .8, .4));
  at(B.elegir2 + .8, a => sonConBusSK('sala', () => { const du = B.oreja - B.elegir2 + .6; sonArmonioSK([38, 50, 57, 62, 66], a, du, .5, { atk: 2.2, rel: 1.8, aire: .5, brillo: 1000 }); sonCuerdasSK([50, 57, 62], a, du, .4, { atk: 2.4, rel: 2, f: 900 }); })); }
/* 5 · VERLO: sin música. El hilo negro, EL CHASQUIDO (pequeño, casi educado) y el éter que cierra; el frasco en el mostrador, lo rosa que llega (apenas nada), la
   tapa que se enrosca sola, la etiqueta que se escribe sola; cogerlo, darle la vuelta (la nota de Ganga, más flojita: el nombre) y dejarlo con mucho cuidado */
function m8VerSK(E, at) { const V = SKVER, X = SON_SK.SKVER;
  at(X.hilo[0], a => m8HiloSK(a, X.hilo[1] - X.hilo[0], .9)); at(X.chasquido, a => m8ChasquidoSK(a, .8)); at(X.chasquido + .1, a => sonEterSK(a, 1.2, .08, { corto: true }));   /* su grave (re1-re2) llevaba el techo a 0,836: flojo */
  at(X.frasco, a => m8FrascoPosaSK(a, .9)); at(X.rosa, a => m8LlenaSK(a, Math.max(1.2, X.tapa - X.rosa - .2), 1)); at(X.tapa, a => m8RoscaSK(a, 1.2, 1));
  at(X.etiqueta + .2, a => m8LapizSK(a, 1.8, .8, { s: 7 })); at(X.coge, a => m8FrascoPosaSK(a, .5, true)); at(X.vuelta[0], a => m8EtiquetaSK(a, .7, 50));
  at(V.elnombre, a => m8NotaGangaSK(a, .32, 5, sonBusSK('sala'))); at(X.deja, a => m8FrascoPosaSK(a, .8, true));
  /* desde que el frasco toca el mostrador, el órgano del almacén muy bajito (re mayor, sin brillo): le da cuerpo a la escena sin empujar la voz contra el techo */
  at(X.frasco - .2, a => sonConBusSK('sala', () => sonArmonioSK([38, 45, 50, 54], a, V.END - X.frasco + .2, .3, { atk: 1.6, rel: .5, aire: .3, brillo: 800 }))); }
/* 6 · LA PREGUNTA: SILENCIO. Los pasos de SKI, el acta, la pluma, LA GRIETA QUE CRECE, la lengua que escribe el contrato nuevo y lo tiende, la firma y la runa,
   un poco más deprisa que antes */
function m8PreSK(E, at) { const X = SON_SK.SKPRE;
  X.pasos.forEach(([a0, a1, r], j) => m8PasosSK(at, a0 + .05, a1, clamp(m8NumSK(r) ? r : .55, .35, 1.2), .6, 200 + j * 17));
  at(X.acta, a => m8TapaPliegoSK(a, .8)); X.pluma.forEach(([a0, a1], j) => at(a0, a => m8LapizSK(a, a1 - a0, .55, { s: 30 + j })));
  at(X.grieta, a => m8GrietaSK(a, .4, 2));   /* cae encima de la voz de Grímr: floja (con .75 la voz quedaba a 4,6 dB) */
  at(X.lengua[0], a => m8LenguaSK(a, .7, 'saca', 4)); at(X.lengua[0] + .6, a => m8LenguaSK(a, .55, 'escribe', 5, Math.max(1, X.lengua[1] - X.lengua[0] - 1)));
  at(X.lenguaFuera, a => m8LenguaSK(a, .7, 'saca', 6));
  at(X.firma[0], a => m8LapizSK(a, Math.max(.4, X.firma[1] - X.firma[0]), 1, { s: 9 })); at(X.runa, a => m8RunaSK(a, 1, 1.5)); }
/* 7 · EL PEDIDO: el impreso, el lápiz que cruza la rendija, el órgano cálido (bajito); «Un espejo.»: un brillo de cristal frío; escribir; «No hay prisa.» y la risa:
   re mayor; el sello ADMITIDO; ella lo mira un segundo de más: TODO CALLA; el corte al pasillo y la vuelta */
function m8PedSK(E, at) { const D = SKPED, X = SON_SK.SKPED;
  at(X.impreso, a => m8PapelSK(a, .8, .5)); at(X.lapiz[0], a => sonRuidoSK(a, Math.max(.3, X.lapiz[1] - X.lapiz[0]), { type: 'bandpass', f: 900, f2: 1300, q: 2, vol: .03, atk: .05, rel: .1, dest: sonBusSK('sfx') })); at(X.coge, a => noiseHit(a, .03, { type: 'bandpass', f: 1500, q: 2, vol: .05, dest: sonBusSK('sfx') }));
  m8OrganoSK(E, [D.impreso + .3, D.espejo - .2, D.todoesto, D.prisa - .2], .42, { seco: true, k0: 1, s: 50 });
  at(D.espejoE + .1, a => m8EspejoSK(a, 1, 2.4));
  at(X.escribe[0], a => m8LapizSK(a, X.escribe[1] - X.escribe[0], 1, { s: 41 })); at(X.escribe2[0], a => m8LapizSK(a, X.escribe2[1] - X.escribe2[0], 1, { s: 43 }));
  at(D.rie - .1, a => sonConBusSK('sala', () => { const du = D.mira - D.rie + .1; sonArmonioSK(M8_ALM_SK[3], a, du, .5, { atk: .8, rel: .05, aire: .4, brillo: 1100 }); sonCuerdasSK([38, 50, 57], a, du, .4, { atk: .9, rel: .05, f: 800 }); }));
  at(X.recoge, a => m8PapelSK(a, .7, .4)); at(X.sello, a => m8SelloSK(a, .9)); at(X.deja, a => noiseHit(a, .03, { type: 'bandpass', f: 1100, q: 2, vol: .06, dest: sonBusSK('sfx') }));
  at(D.presumida + 1.2, a => sonConBusSK('sala', () => sonArmonioSK([38, 45, 50, 57], a, D.END - D.presumida - 1.2, .35, { atk: .6, rel: .4, aire: .4, brillo: 1000 }))); }
/* 8 · EL DÉCIMO SITIO: el tema de SKI despacio, con voces graves (A entera, del décimo nicho a un pelo antes del clac); los pasos por la balda, la etiqueta, el
   dedo que escribe NI GANAS, la pelusa que protesta, sentarse… y EL CLAC LEJANO, solo. Tras la sonrisa, un acorde de voces, muy bajito */
function m8SitSK(E, at) { const S = SKSIT, X = SON_SK.SKSIT, c = (X.clac - .8 - S.decimo) / 8;
  sonTocaSK(E, { ver: 'm8voces', t0: S.decimo, compas: c, forma: [['A', 0, 8]], v: .9 });
  m8PasosSK(at, X.anda[0] + .1, X.anda[1], .55, .6, 300);
  at(X.descuelga, a => m8EtiquetaSK(a, 1, 61)); at(X.moja, a => noiseHit(a, .08, { type: 'bandpass', f: 1800, f2: 900, q: 2, vol: .03, atk: .02, dest: sonBusSK('sfx') }));
  at(X.escribe[0], a => m8DedoSK(a, X.escribe[1] - X.escribe[0], 1, 3)); at(X.cuelga, a => { m8EtiquetaSK(a, 1, 62); noiseHit(a + .12, .015, { type: 'bandpass', f: 2600, q: 4, vol: .05, dest: sonBusSK('sfx') }); });
  at(X.pelusa.coge, a => noiseHit(a, .05, { type: 'highpass', f: 4000, vol: .015, dest: sonBusSK('sfx') })); { const [p0, p1] = X.pelusa.protesta; for (let t = p0, k = 0; t < p1; t += .17, k++) { const kk = k; at(t, a => m8PelusaSK(a, .7, 70 + kk, { pan: .2, f: 3800 })); } }
  at(X.pelusa.devuelve, a => m8PelusaSK(a, .6, 80, { pan: .2, baja: true }));
  at(X.sienta[0], a => cloth(a, .4, .5)); at(X.sienta[1], a => m8CrujeSK(a, .8, 33, { dur: .4 }));
  at(X.clac, a => m8ClacLejosSK(a, 1.6, -1));
  at(X.sonrie + .5, a => sonConBusSK('sala', () => sonCoroSK([38, 45, 50, 54], a, Math.max(1, S.END - X.sonrie), .4, { voc: 'mm', atk: .9, rel: .8 }))); }
/* 9 · EL SIGUIENTE SALTO: bajar de la balda, la pelusa que se sube al lomo de Brusca, los contratos uno encima del otro; «¿Listo?» y nada (es la primera vez que
   se lo preguntan); desenvainar: LA NOTA DE GANGA y EL TEMA ENTERO, CON TODO (A y el final de B: el «re» de arriba cae ya en el túnel); el suelo que brilla, que
   se abre, y caen */
function m8SalSK(E, at) { const X = SON_SK.SKSAL;
  m8PasosSK(at, X.baja[0], X.baja[1], .42, .7, 400); m8PasosSK(at, X.anda[0], X.anda[1], .5, .65, 410);
  at(X.lameton, a => m8LametonSK(a, .7)); at(X.lomo, a => { m8PelusaSK(a, .7, 90, { pan: .3 }); m8PelusaSK(a + .25, .5, 91, { pan: .3, baja: true }); });
  at(X.contratos[0], a => paperFlip(a, .5)); at(X.contratos[0] + .6, a => paperFlip(a, .45)); at(X.contratos[1], a => m8TapaPliegoSK(a, .35, true));   /* su eco caía encima de «¿Listo?» */
  at(X.desenvaina[0], a => m8DesenvainaSK(a, X.desenvaina[1] - X.desenvaina[0], 1)); at(X.nota + .15, a => cloth(a, .7, .5)); at(X.nota + .9, a => { m8NotaGangaSK(a, .7, 4); sonBrilloEterSK(a, .6); });   /* corta: con 8 s, su re5 seguía sonando bajo las dos líneas de después */
  { const t0 = X.nota, fin = X.cae[1] - .2, c = (fin - t0) / 16; /* A y B, enteros: */ /* «Se anota.» de Grímr cae en medio: ahí la orquesta deja un agujero (la misma partitura, en tres tramos; a .5 la voz quedaba a 1,9 dB) */
    const an = m8AnotaSK(X.nota, fin), base = { ver: 'm8todo', t0, compas: c, forma: [['A', 0, 8], ['B', 0, 8]], ganga: true };
    sonTocaSK(E, Object.assign({}, base, { v: 1, hasta: an ? an[0] : fin + .05 })); if (an) { sonTocaSK(E, Object.assign({}, base, { v: .15, desde: an[0], hasta: an[1] })); sonTocaSK(E, Object.assign({}, base, { v: 1, desde: an[1], hasta: fin + .05 })); }
    at(t0 + 15 * c, a => sonConBusSK('epica', () => { sonPlatoSK(a, .8, 2.4); sonTimbalSK(50, a, .9); sonCoroSK([50, 57, 62, 66], a, 2, .8, { voc: 'aa', atk: .1, rel: .6 }); })); }
  at(X.brilla[0], a => sonBrillaSK(a, X.brilla[1] - X.brilla[0], 1));
  at(X.abre, a => { const d = sonBusSK('sfxSala'); sonRuidoSK(a, .9, { type: 'bandpass', f: 180, f2: 420, q: 1.4, brown: true, vol: .3, atk: .1, rel: .3, dest: d }); m8CrujeSK(a, 1.2, 61, { dur: .7 }); m8CrujeSK(a + .25, 1, 63, { dur: .6 }); thump(a + .8, .6, 60); sonBrilloEterSK(a + .3, .7);
    /* el suelo se cae a trozos durante tres segundos */ [1.15, 1.7, 2.15, 2.5].forEach((u, k) => { m8CrujeSK(a + u, .9, 65 + k * 2, { dur: .4 }); thump(a + u + .18, .45 + .06 * k, 66 - 4 * k); }); });
  /* SALTA: se agacha (tela), empuja (golpe seco en la tabla) y el aire */
  at(SKSAL.salta, a => cloth(a, .34, .6)); at(SKSAL.salta + .34, a => { thump(a, .75, 88); m8CrujeSK(a, .8, 77, { dur: .25 }); sonRuidoSK(a, 1.15, { type: 'bandpass', f: 380, f2: 1500, q: .8, vol: .13, atk: .5, rel: .4, dest: sonBusSK('sfxSala') }); cloth(a + .15, .9, .7); });
  at(X.cae[0], a => { const du = Math.max(.6, X.cae[1] - X.cae[0]); sonCaeVacioSK(a, du, .8); sonTunelSK(a, du + .4, .5); }); }
/* 10 · SE ANOTA: la losa, la piedra de Grímr (por el camino cercano), el cincel que talla FIN DE LA PRIMERA TEMPORADA y los créditos: el tema en folk, ocho
   compases, con su acorde final corto (para que el espejo empiece en silencio) */
function m8FinSK(E, at) { const F = SKFIN, X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); at(X.temporada, a => m8TallaSK(a, 2.3, .9));
  const c = (F.END - 1.6 - X.creditos) / 8; sonTocaSK(E, { ver: 'folk', t0: X.creditos, compas: c, forma: [['A', 0, 8]] });
  at(X.creditos + 8 * c, a => sonConBusSK('mus', () => { sonZanfonaSK(62, a, 1.1, .9); sonZanfonaSK(57, a, 1.1, .6); sonMarcoSK(a, .9); sonChienSK(a, .6, .2); sonCoroSK([38, 45, 50], a, 1.1, .6, { voc: 'mm', atk: .1, rel: .3 }); })); }
/* 11 · EL ESPEJO: el pasillo vacío (aire); la Recolectora empuja algo con ruedecitas, lo deja, se va, se aplana; la sábana resbala (dos tirones); el brillo frío
   del espejo; LOS ONCE FRASCOS del reflejo se encienden de arriba abajo (once notas casi sin voz) y EL ACORDE DE GRÍMR, CON DOS NOTAS, que crece con su aliento y
   SE CORTA EN SECO en el negro */
function m8EspSK(E, at) { const X = SON_SK.SKESP, Q = SKESP;
  at(X.rueda[0], a => m8RuedasSK(a, X.rueda[1] - X.rueda[0], 1)); at(X.seva, a => sonBabosaSK(a, Math.max(.6, X.aplana[0] - X.seva), .6, { aleja: true, s: 9 })); at(X.aplana[0], a => m8AplanaSK(a, X.aplana[1] - X.aplana[0], .7));
  at(X.sabana[0], a => m8SabanaSK(a, .4, .8)); at(X.sabana[1], a => m8SabanaSK(a, Math.max(.4, X.sabana[2] - X.sabana[1]), 1));
  /* la sábana cae del todo (con el acorde) y se amontona en el suelo; y, al final, DOS ALIENTOS contra el cristal */
  at(Q.acorde - .1, a => { m8SabanaSK(a, .7, 1.3); thump(a + .62, .3, 70); m8PolvoSK(a + .66, .5); });
  [[2.35, .7], [3.95, 1]].forEach(([u, k]) => at(Q.acorde + u, a => { const d = sonBusSK('sfxSala'); noiseHit(a - .05, .95, { type: 'bandpass', f: 1300, f2: 620, q: .7, vol: .075 * k, atk: .22, dest: d }); noiseHit(a, .8, { type: 'lowpass', f: 420, vol: .05 * k, atk: .2, brown: true, dest: d }); }));
  at(X.reflejo[0], a => m8EspejoSK(a, .8, X.reflejo[1] - X.reflejo[0] + 1));
  const A = X.aliento, t0 = Math.min(Q.acorde, A[0] - .1); at(t0, a => m8DosNotasSK(a, A[1] - t0, X.negro - t0, 1));
  [74, 71, 69, 66, 62, 69, 66, 62, 57, 50, 45].forEach((n, k) => at(X.reflejo[0] + .1 + k * .15 + (k > 4 ? 1.35 : 0), a => sonCajitaSK(n + 12, a, .22, -25, sonBusSK('sala')))); }
/* ===================================================================== LA OREJA: LA VOZ DE GRÍMR, MÁS CERCA ===================================================================== */
/* Desde SKVER.oreja los bleeps de Grímr (y su piedra) van por un camino que NO pasa por el lado sordo: seco, con presencia y un poco a la izquierda
   (MUS_SK.m8.cv y .cp, montados en filmAudioInitSK; entran en AU.master, con su ganancia, tras deshacer la oreja sorda). Los bleeps salen del motor por AU.bV (la ranura de las voces, que se rehace en cada salto); para
   desviarlos, m8VozCercaSK cambia AU.bV un instante por un nodo propio (por salto, en la caché de la serie) mientras se programa el bleep (y su timbre, si lo
   trae). Quién va por dónde lo decide m8BleepSK, que es la que llama FILM.events (99_pelicula.js) para cada bleep: nada se marca ni se programa dos veces. */
function m8CercaSK(que) { const M8 = MUS_SK.m8, dest = M8 && (que === 'piedra' ? M8.cp : M8.cv); if (!dest || dest.context !== AU.ac) return que === 'piedra' ? sonBusSK('piedra') : AU.bV;
  return sonNodoSK('m8:cerca:' + que, () => { const g = AU.ac.createGain(); g.connect(dest); return { en: g, sal: [g] }; }).en; }
function m8VozCercaSK(at, b) { const p = AU.bV; AU.bV = m8CercaSK('voz'); try { bleep(at, b); } finally { AU.bV = p; } }
/* el reparto de los bleeps (lo llama FILM.events de 99_pelicula.js para cada uno): los de Grímr desde la oreja, por el camino cercano; los demás, como siempre */
function m8BleepSK(at, b) { if (b.who === 'grimr' && b.t >= SKVER.oreja - .05) m8VozCercaSK(at, b); else bleep(at, b); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, m8TiemposSK()); } catch (e) { console.warn('sonido · tiempos', e); }
  /* el tema entero del salto va con todo: bajo las voces se agacha más que el resto de la película (con .3, SKI quedaba a 7 dB) */
  try { const Z = SON_SK.SKSAL, S = SON_SK.SKSIT; SON_SK.agacheEsp = [[SKSIT.decimo, S.clac - .8, .15], [Z.nota, Z.cae[0], .14]]; } catch (e) { }   /* y las voces graves del décimo sitio (con .3, «No os acordáis.» quedaba a 4,7 dB) */
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', m8GrimrSK); parte('SKHUE', m8HueSK); parte('SKMOS', m8MosSK); parte('SKCOT', m8CotSK); parte('SKABO', m8AboSK);
  parte('SKVER', m8VerSK); parte('SKPRE', m8PreSK); parte('SKPED', m8PedSK); parte('SKSIT', m8SitSK); parte('SKSAL', m8SalSK); parte('SKFIN', m8FinSK); parte('SKESP', m8EspSK);
  return E.filter(([t]) => m8NumSK(t) && t >= 0 && t < SKESP.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS, EL ECO Y LA OREJA ===================================================================== */
/* la mezcla del capítulo: el volumen, la voz, los ambientes por sitio (el aire va a rachas), el agache, el recorte por escena (antes del compresor), la ganancia
   tras él (post), el eco largo del almacén por sitio y LA OREJA (sordo: cuánto baja el estante de agudos y el nivel del lado izquierdo; cerca: la voz de Grímr) */
const MEZCLA8_SK = { vol: 3.0, voz: 1.5,
  amb: { room: { ventanilla: .011, pasillo: .01, nave: .011, fin: .006, espejo: .008 }, hondo: { ventanilla: .008, pasillo: .011, nave: .01, nada: .008, espejo: .013 }, aire: { ventanilla: .003, pasillo: .003, nave: .004, espejo: .003 } },
  racha: ['aire'],
  agache: { def: .3, grimr: .16, quien: { recolectora: .3 }, sfx: .6, amb: .55, piedra: .3 },
  trim: { SKINT: .85, SKHUE: 1.8, SKMOS: 1.6, SKCOT: 2.4, SKABO: 1.6, SKVER: 3.0, SKPRE: 2.5, SKPED: 2.6, SKSIT: 1.75, SKSAL: 1.4, SKFIN: 1.4, SKESP: 2.1 },
  post: { SKHUE: 1.04, SKCOT: 1.19, SKVER: 1.75, SKPRE: 1.25, SKPED: 1.25, SKSIT: 1.05, SKSAL: 1.16, SKFIN: 1.14, SKESP: 1.19 },   /* rehechos con la voz de Grímr ya por AU.master (antes sonaba 9 dB más baja desde la oreja) */
  eco: { ventanilla: .4, pasillo: .55, nave: .6, espejo: .65 },
  sordo: { db: -10, f: 1600, nivel: .75 }, cerca: { voz: 1, pan: -.3, presencia: 3, piedra: .17, agache: .3 } };   /* piedra .17 por AU.master = el nivel que tenía (.5 sin el ×3) */
function filmAudioInitSK() { const ac = AU.ac, M = sonMasterSK(MEZCLA8_SK), solo = M.solo, Z = MEZCLA8_SK;
  auBed('room', AU.brown, 'lowpass', 220, .5); auBed('hondo', AU.brown, 'lowpass', 120, .7); auBed('aire', AU.white, 'bandpass', 2400, .35);
  /* EL ECO LARGO Y LEJANO del almacén (el del capítulo 5): los efectos (tras su agache) y un hilo de las voces, por dos retardos largos en anillo, oscuros */
  { const en = ac.createGain(), vz = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), d1 = ac.createDelay(1), d2 = ac.createDelay(1), f1 = ac.createGain(), sal = ac.createGain(), p1 = ac.createStereoPanner(), p2 = ac.createStereoPanner();
    hp.type = 'highpass'; hp.frequency.value = 260; lp.type = 'lowpass'; lp.frequency.value = 1300; d1.delayTime.value = .41; d2.delayTime.value = .29; f1.gain.value = .3; sal.gain.value = 0; p1.pan.value = -.55; p2.pan.value = .55; vz.gain.value = .18;
    M.S.so.connect(en); AU.voz.connect(vz); vz.connect(en); en.connect(hp); hp.connect(lp); lp.connect(d1); d1.connect(d2); d2.connect(f1); f1.connect(d1); d1.connect(p1); d2.connect(p2); p1.connect(sal); p2.connect(sal); sal.connect(AU.master); M.m8eco = sal; }
  /* LA OREJA: todo lo que llega al máster pasa por aquí; el canal izquierdo, por un estante de agudos y una ganancia que mueve filmBedsSK con sordoSK(t). El
     reparto a estéreo va primero (un mono se copia a los dos lados) */
  const pre = ac.createGain(), sp = ac.createChannelSplitter(2), mg = ac.createChannelMerger(2), hs = ac.createBiquadFilter(), gL = ac.createGain();
  pre.channelCount = 2; pre.channelCountMode = 'explicit'; pre.channelInterpretation = 'speakers'; hs.type = 'highshelf'; hs.frequency.value = Z.sordo.f; hs.gain.value = 0; gL.gain.value = 1;
  try { AU.master.disconnect(); } catch (e) { } AU.master.connect(pre); pre.connect(sp); sp.connect(hs, 0); hs.connect(gL); gL.connect(mg, 0, 0); sp.connect(mg, 1, 1); mg.connect(M.trim);
  /* LA VOZ DE GRÍMR, MÁS CERCA: los bleeps (cv) y la piedra (cp), sin pasar por la reverb ni por el eco, con presencia y un poco a la izquierda. Entran
     por AU.master como todo (su volumen, el fundido, la pausa); el lado sordo se les deshace antes con la oreja al revés (ihs / igL: el estante de
     agudos con la ganancia contraria es su inverso exacto), así la oreja no los toca. (Antes iban directos a M.trim y se saltaban el ×3 de AU.master:
     Grímr sonaba 9 dB más bajo desde la oreja.) */
  const cv = ac.createGain(), cp = ac.createGain(), pk = ac.createBiquadFilter(), pn = ac.createStereoPanner(), isp = ac.createChannelSplitter(2), img = ac.createChannelMerger(2), ihs = ac.createBiquadFilter(), igL = ac.createGain();
  pk.type = 'peaking'; pk.frequency.value = 2500; pk.Q.value = .9; pk.gain.value = Z.cerca.presencia; pn.pan.value = Z.cerca.pan;
  cv.gain.value = solo === 'resto' ? 0 : (Z.voz ?? 1.5) * Z.cerca.voz; cp.gain.value = solo === 'voz' ? 0 : Z.cerca.piedra;
  ihs.type = 'highshelf'; ihs.frequency.value = Z.sordo.f; ihs.gain.value = 0; igL.gain.value = 1;
  cv.connect(pk); pk.connect(pn); cp.connect(pn); pn.connect(isp); isp.connect(ihs, 0); ihs.connect(igL); igL.connect(img, 0, 0); isp.connect(img, 1, 1); img.connect(AU.master);
  M.m8 = { hs, gL, cv, cp, ihs, igL, solo };
  /* EL LIMITADOR RÁPIDO, delante del techo suave de la serie: el compresor del máster (ataque de 4 ms) deja pasar el arranque de cada bleep, y en las
     escenas casi sin nada (Verlo) o con todo (el salto) el techo trabajaba de limitador y el pico se quedaba en 0,836. Este (ataque de 1 ms, con la
     anticipación de 6 ms del compresor del navegador) los coge antes: el pico queda en ~0,75 sin tocar lo que está por debajo de −3 dB. El navegador
     le pone una ganancia de compensación (la curva en 0 dB, elevada a 0,6): la quita lc. */
  if (!solo && M.post) { const lim = ac.createDynamicsCompressor(), lc = ac.createGain(), te = ac.createWaveShaper(), T = -3, R = 20;
    lim.threshold.value = T; lim.knee.value = 0; lim.ratio.value = R; lim.attack.value = .001; lim.release.value = .12; lc.gain.value = Math.pow(10, T * (1 - 1 / R) * .6 / 20);
    te.curve = sonCurvaSK('techo', x => { const m = Math.abs(x); return Math.sign(x) * (m <= .7 ? m : .7 + .14 * Math.tanh((m - .7) / .14)); });
    try { M.post.disconnect(); } catch (e) { } M.post.connect(lim); lim.connect(lc); lc.connect(te); te.connect(ac.destination); M.m8.lim = lim; } }
function filmBedsSK(t, n) { const r = sonMezclaSK(t, n, SON_SK, MEZCLA8_SK), M = MUS_SK; if (!r) return;
  if (M.m8eco) M.m8eco.gain.setTargetAtTime(MEZCLA8_SK.eco[r.P] ?? 0, n, r.corte ? .05 : .3);
  if (M.m8) { const s = typeof sordoSK === 'function' ? clamp(sordoSK(t)) : 0, Z = MEZCLA8_SK.sordo; M.m8.hs.gain.setTargetAtTime(Z.db * s, n, .08); M.m8.gL.gain.setTargetAtTime(1 - (1 - Z.nivel) * s, n, .08);
    M.m8.ihs.gain.setTargetAtTime(-Z.db * s, n, .08); M.m8.igL.gain.setTargetAtTime(1 / (1 - (1 - Z.nivel) * s), n, .08);
    /* la piedra del camino cercano se asienta bajo la línea de Grímr, como la de la serie (agache.piedra): si no, su cola de 3 s tapa la voz */
    if (M.m8.solo !== 'voz') M.m8.cp.gain.setTargetAtTime(MEZCLA8_SK.cerca.piedra * (r.ha === 'grimr' ? MEZCLA8_SK.cerca.agache : 1), n, r.ha ? .2 : .4); } }
