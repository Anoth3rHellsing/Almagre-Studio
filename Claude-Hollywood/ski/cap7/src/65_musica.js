/* =====================================================================
   SKI · CAPÍTULO 7 «LA COMPAÑÍA GRIS» · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C7
   Los instrumentos, el tema de SKI y sus versiones, el máster y la mezcla de cada cuadro son de la serie (../../src/30_musica.js; la cabecera,
   31_cabecera_musica.js). Aquí, lo de la Fragua Honda (prefijo m7): los sonidos, las músicas, el pulso, los tiempos (SON_SK) y la partitura escena a escena.
   Da filmEventsSK(), filmAudioInitSK() y filmBedsSK(t, n) a 99_pelicula.js.
   · EL PULSO: LOS MARTILLOS SON LA PERCUSIÓN. Un solo compás para todo el capítulo: 85 golpes por minuto (P = 0,706 s), anclado en SKRUE.pelea (la primera
     nota del tema de SKI cae en un golpe; el «re» final del tema, en SKRUE.vuelve). m7PulsoSK(t) lo publica para quien anima a los Tiznes y para los
     directores (ver su comentario). Los martillos suenan desde SKTPD.A hasta SKTAR.brilla y paran SOLO donde lo dice el guion: SKGUA.fuelle («silencio, solo
     el fuelle») hasta SKGUA.devuelve · SKRUE.silencio (Brann colgando) hasta SKRUE.campana (vuelven con el alba) · SKCUE.losiento (la disculpa: nada debajo)
     hasta SKCUE.recibo · SKTAR.brilla (la piedra) hasta SKTAR.agujero (cuando SKI ya no está, siguen, lejos). Cerca o lejos según el sitio (m7LejosSK).
     El martillo de Rescoldo va aparte, encima, a compás (SON_SK.SKGUA.rescoldo: cuándo golpea; se para en el aire en SKGUA.detiene).
   · LAS MÚSICAS
     · LA FRAGUA: el coro grave de los Tiznes, sin letra (boca cerrada y «oo»), en re dórico, un acorde cada cuatro golpes (M7_CORO_SK: Rem Do Si♭ Do Rem Do Sol Rem):
       al revelarse la Fragua (SKENC), a ras de suelo (SKGUA, de baja a fuelle) y, en el alba, por primera vez en MAYOR y abierto («aa»).
     · LA COMPAÑÍA GRIS: el motivo de Hvítmark del capítulo 1 (M7_HVIT_SK, re dórico: «re mi fa mi | re do | re fa la sol | fa mi re»), en VERSION_SK.m7casa
       (tambores de marco, chien, zanfona, voces graves, kantele y unas cuerdas tibias: aquí suena a casa) en el reencuentro (SKTPD.encima…tarros); en
       zanfona sola y lejos (VERSION_SK.m7lejos) en la guardia; muy bajo tras la disculpa (SKCUE.recibo…blup).
     · BRANN: un metal grave, dos notas (re2 y la2: m7BrannSK): «buenas noticias» sube, «malas noticias» baja; al girarse (SKTPD.gira), un la1 solo.
     · GANGA: hasta SKGUA.agua suena a lata (m7CloncSK: desenvainar, la uña). Desde SKGUA.nota tiene SU NOTA (m7NotaGangaSK): re5, limpia y larga (≈8 s), que es
       LA PRIMERA NOTA DEL TEMA DE SKI (silbado una octava arriba: re4 → re5). Vuelve en SKRUE.nodobla, al soltarla en SKRUE.suelta (suena contra el hierro),
       en SKTAR.ganga (sola, bajito) y dobla el primer «re» del tema en la pasarela.
     · LA PASARELA: EL TEMA DE SKI ENTERO Y BIEN, por primera vez (A y B, dieciséis compases de dos golpes: VERSION_SK.m7fragua, con trompas, cuerdas, coro, tuba
       y el yunque afinado en cada golpe), de SKRUE.pelea a SKRUE.vuelve; un golpe por truco (SON_SK.SKRUE.golpes, para golpeSK).
     · BRANN COLGANDO: de SKRUE.silencio al crac, NADA: la lava (más alta, que respira), y lo imprescindible (la espada que cae sonando, el tssss).
     · EL ALBA: el rayo (cuerdas altas, arpa, el coro en mayor) y la campana de la fragua (re3); los martillos vuelven.
     · LA DISCULPA: SKCUE.losiento, nada debajo (ni martillos). Luego, la Compañía muy bajo.
     · LA RECOLECTORA: su vals (TEMA_RECOLECTORA_SK, viscosa) a tres golpes por compás, con una rueda de carro en el uno.
     · EL TARRO DE VUELTA: el motivo de Hvítmark en el cuerno, con viento y voces graves (VERSION_SK.m7hvit); se corta en seco en SKTAR.brilla.
     · SKCAI: SIN MÚSICA (el único salto de la serie sin ella). Solo aire; la piedra de Grímr, flojita. El almacén; el timbre solo se ve. SKFIN: la tarjeta, en seco
       (la losa y la piedra de Grímr); SKFIN.silencio, nada; los créditos, como siempre (el tema en folk; M7_OPC_SK.creditosMudos = true los calla).
   · LOS INSTANTES FINOS: los publican las escenas en <prefijo>TiemposSK() (pagTiemposSK, guaTiemposSK, rueTiemposSK, cueTiemposSK, caiTiemposSK… cualquiera) con
     la forma {SKRUE: {clave: segundo, …}, …}; se leen con guarda (m7TiemposSK, que lista las claves); lo que falte sale de las marcas de 07_dialogos.js.
   NADA DE ESTO SE HA ESCUCHADO: está medido (pruebas/audio.js: LUFS por escena, picos y la voz frente al resto), no oído.
   ===================================================================== */
const M7_OPC_SK = { bpm: 85, creditosMudos: false };
/* ===================================================================== EL PULSO ===================================================================== */
/* m7PulsoSK(t) → { n, fase, bpm, P (= T), t0, sig, compas, suena, golpe, lejos }
     n       el número del último golpe (entero; 0 = el de SKRUE.pelea; negativo antes)        t0, sig   cuándo fue ese golpe y cuándo cae el siguiente (s)
     fase    0…1 desde el último golpe (0 = el martillo pega ahora; el martillo arriba hacia 0,5) P, bpm    el periodo (0,706 s) y los golpes por minuto (85)
     compas  0 o 1: primer o segundo golpe del compás de dos (la música va en compases de dos golpes; el vals de la Recolectora, de tres)
     suena   ¿suenan los martillos en t? (false en los parones del guion, antes de SKTPD y después de SKTAR)
     golpe   0…1: el impacto que se apaga (exp(−fase·P/0,12)), ya multiplicado por suena: para un destello, una chispa, un temblor
     lejos   0 (encima) … 1 (muy lejos): cómo de cerca suena la Fragua en ese sitio
   Es barata (aritmética) y no depende del sonido: se puede llamar en cada cuadro y en la carga. m7GolpesSK(t0, t1, todos) → los instantes de los golpes que
   suenan en [t0, t1) (con todos = true, también los de los parones). El ancla y los parones salen de las marcas y, si los publica, de rueTiemposSK().SKRUE.pelea. */
function m7PulsoBaseSK() { const c = m7PulsoBaseSK.c; if (c) return c;
  const T = SKTPD, G = SKGUA, R = SKRUE, C = SKCUE, A = SKTAR; let ancla = R.pelea;
  if (!m7PulsoBaseSK.leyendo) { m7PulsoBaseSK.leyendo = true; try { if (typeof rueTiemposSK === 'function') { const r = rueTiemposSK(), x = r && r.SKRUE && r.SKRUE.pelea; const y = Array.isArray(x) ? x[0] : x; if (typeof y === 'number' && isFinite(y)) ancla = y; } } catch (e) { } m7PulsoBaseSK.leyendo = false; }
  const P = 60 / M7_OPC_SK.bpm;
  return m7PulsoBaseSK.c = { P, ancla, mudos: [[-1e9, T.A], [G.fuelle, G.devuelve], [R.silencio, R.campana], [C.losiento - .3, C.recibo], [A.brilla, A.agujero], [A.END, 1e9]],
    lejos: [[T.A, .8], [SKENC.fragua, .6], [SKENC.martillos, .3], [SKENC.martillos + 1.5, .6], [G.A, .72], [G.baja, .12], [G.sube, .72], [R.A, .62], [R.alba, .75], [C.A, .72], [A.A, .8]] }; }
function m7LejosSK(t) { const L = m7PulsoBaseSK().lejos; let x = 1; for (const [a, v] of L) if (t >= a) x = v; return x; }
function m7PulsoSK(t) { const B = m7PulsoBaseSK(), P = B.P, u = (t - B.ancla) / P, n = Math.floor(u), fase = u - n, t0 = B.ancla + n * P, suena = !B.mudos.some(([a, b]) => t0 >= a && t0 < b);
  return { n, fase, bpm: M7_OPC_SK.bpm, P, T: P, t0, sig: t0 + P, compas: ((n % 2) + 2) % 2, suena, golpe: suena ? Math.exp(-fase * P / .12) : 0, lejos: m7LejosSK(t) }; }
function m7GolpesSK(t0, t1, todos) { const B = m7PulsoBaseSK(), o = []; for (let n = Math.ceil((t0 - B.ancla) / B.P - 1e-9); ; n++) { const t = B.ancla + n * B.P; if (t >= t1) break; if (todos || !B.mudos.some(([a, b]) => t >= a && t < b)) o.push(+t.toFixed(4)); } return o; }
/* el golpe del pulso más cercano a t (para encajar algo a compás) */
function m7AlGolpeSK(t) { const B = m7PulsoBaseSK(); return B.ancla + Math.round((t - B.ancla) / B.P) * B.P; }
/* ===================================================================== LOS SONIDOS DE LA FRAGUA ===================================================================== */
/* EL YUNQUE: un martillo contra el hierro, afinado (n), con su chasquido; o.du (cuánto suena), o.cuerpo (el golpe grave del yunque), o.pan */
function m7YunqueSK(at, v = 1, n = 81, dest, o = {}) { const d = o.pan ? sonPanSK(dest || sonBusSK('sfxSala'), o.pan) : dest || sonBusSK('sfxSala'), f = NT(n), du = o.du ?? .9;
  noiseHit(at, .012, { type: 'highpass', f: 3600, vol: .12 * v, dest: d }); noiseHit(at, .03, { type: 'bandpass', f: Math.min(6000, f * 1.3), q: 2, vol: .07 * v, dest: d });
  [[1, 1, du], [2.76, .45, du * .55], [5.4, .22, du * .3], [8.93, .1, du * .18]].forEach(([m, a, dd]) => tone(Math.min(f * m, 16000), at, dd, .03 * v * a, 'sine', Math.min(f * m, 16000) * .999, d, .001));
  if (o.cuerpo) { tone(f / 4, at, .14, .1 * v * o.cuerpo, 'triangle', f / 6, d, .002); noiseHit(at, .05, { type: 'lowpass', f: 600, brown: true, vol: .08 * v * o.cuerpo, dest: d }); } }
/* LOS MARTILLOS DE LA FRAGUA (cientos): un golpe del pulso = el de delante y la ola de las filas (cuatro más, desfasados hasta 0,11 s, por todo el estéreo).
   L = lo lejos (0 encima … 1 muy lejos): cerca, por los efectos con su sala; lejos, por el ambiente, oscuro; muy lejos, solo el golpe sordo. s = la semilla */
const M7_YUNQUES_SK = [74, 76, 79, 81, 69, 86, 77];
function m7MartillosSK(at, v = 1, L = .7, s = 0) { const c = clamp(1 - L / .45), lj = clamp((L - .15) / .5), mu = clamp((L - .55) / .4);
  for (let k = 0; k < 5; k++) { const h = hsh(k + s * 5, 1101), a = at + (k ? .015 + .095 * hsh(k, 1103 + s) : 0), n = M7_YUNQUES_SK[(k + s) % 7] + (h > .7 ? 12 : 0), w = v * (k ? .4 + .25 * h : 1), pan = k ? (hsh(k, 1105 + s) - .5) * 1.6 : 0;
    if (c > 0) { const d = sonPanSK(sonBusSK('sfxSala'), pan * .9), f = NT(n); noiseHit(a, .01, { type: 'highpass', f: 3400, vol: .08 * w * c, dest: d }); tone(f, a, .5, .022 * w * c, 'sine', f * .999, d, .001); tone(f * 2.76, a, .25, .008 * w * c, 'sine', null, d, .001); }
    if (lj > 0) { const d = sonPanSK(sonBusSK('lejos'), pan), f = NT(n - 12); tone(f, a, .7, .03 * w * lj, 'sine', f * .999, d, .002); noiseHit(a, .03, { type: 'bandpass', f: 900, q: 1.5, vol: .05 * w * lj, dest: d }); } }
  if (mu > 0) { const d = sonBusSK('muylejos'); tone(110, at, .35, .07 * v * mu, 'sine', 80, d, .003); noiseHit(at, .1, { type: 'lowpass', f: 300, brown: true, vol: .06 * v * mu, dest: d }); }
  if (c > .3) tone(58, at, .2, .07 * v * c, 'sine', 42, sonBusSK('sfxSala'), .003); }
/* EL MARTILLO DE RESCOLDO: más grave, más lleno, el viejo sabe dónde da; con chispas cuando forja la hoja */
function m7RescoldoSK(at, v = 1, chispas) { const d = sonBusSK('sfxSala'); m7YunqueSK(at, 1.1 * v, 74, d, { cuerpo: 1, du: 1.3 }); thump(at, .45 * v, 85);
  if (chispas) for (let k = 0; k < 7; k++) noiseHit(at + .01 + .03 * k + .02 * hsh(k, 1111), .008, { type: 'highpass', f: 5000 + 2500 * hsh(k, 1113), vol: .05 * v * (1 - k / 8), dest: d }); }
/* el martillito de Chispa (del tamaño de una cuchara): tin */
function m7MartillitoSK(at, v = 1) { const d = sonBusSK('sfx'); tone(3520, at, .25, .02 * v, 'sine', 3500, d, .001); tone(5274, at, .12, .008 * v, 'sine', null, d, .001); noiseHit(at, .006, { type: 'highpass', f: 6000, vol: .05 * v, dest: d }); }
/* GANGA A LATA (antes de templarla): ¡clonc! (hojalata, sorda, con su traqueteo) */
function m7CloncSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .03, { type: 'bandpass', f: 1700, q: 3.5, vol: .14 * v, dest: d }); tone(523, at, .22, .05 * v, 'triangle', 470, d, .001); tone(1244, at, .12, .02 * v, 'square', 1180, d, .001);
  tone(1979, at, .08, .01 * v, 'sine', null, d, .001); for (let k = 1; k < 3; k++) noiseHit(at + .06 * k, .02, { type: 'bandpass', f: 1500 + 400 * k, q: 3, vol: .04 * v / k, dest: d }); }
/* GANGA TEMPLADA · SU NOTA: re5, limpia y larga; la primera nota del tema de SKI (o.n la cambia; dur, cuánto suena) */
function m7NotaGangaSK(at, v = 1, dur = 8, dest, n = 74) { const d = dest || sonBusSK('sfxSala'), f = NT(n);
  noiseHit(at, .006, { type: 'highpass', f: 5200, vol: .06 * v, dest: d }); tone(f, at, dur, .05 * v, 'sine', null, d, .004); tone(f * 1.0016, at, dur * .9, .022 * v, 'sine', null, d, .02);
  tone(f * 2, at, dur * .45, .011 * v, 'sine', null, d, .003); tone(f * 3.003, at, dur * .22, .004 * v, 'sine', null, d, .003); tone(f * 4.01, at, dur * .12, .002 * v, 'sine', null, d, .002); }
/* desenvainar: el acero que roza la vaina; a lata, acaba en traqueteo; templada, en su nota */
function m7DesenvainaSK(at, v = 1, templada) { const d = sonBusSK('sfx'); sonRuidoSK(at, .45, { type: 'bandpass', f: 2400, f2: 4300, q: 3, vol: .04 * v, vol2: .09 * v, atk: .05, rel: .04, dest: d });
  if (templada) m7NotaGangaSK(at + .45, .5 * v, 4); else m7CloncSK(at + .45, .55 * v); }
/* la bolsa de paga (cuero que pesa y monedas de verdad) y unas monedas sueltas (pesar la bolsa) */
function m7MonedasSK(at, v = 1, n = 6, s = 0, dest) { const d = dest || sonBusSK('sfx'); for (let k = 0; k < n; k++) { const h = hsh(k + s * 9, 1121), a = at + .035 * k + .03 * h, f = 2600 + 2600 * hsh(k, 1123 + s);
  tone(f, a, .16, .012 * v, 'sine', f * .998, d, .001); tone(f * 1.48, a, .09, .006 * v, 'sine', null, d, .001); noiseHit(a, .006, { type: 'highpass', f: 5000, vol: .025 * v, dest: d }); } }
function m7BolsaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); tone(150, at, .12, .12 * v, 'sine', 90, d, .003); noiseHit(at, .07, { type: 'lowpass', f: 700, brown: true, vol: .14 * v, dest: d }); cloth(at, .15, .4 * v); m7MonedasSK(at + .01, .9 * v, 9, s, d); }
/* el cuaderno de Brann: abre / cierra (cuero, el golpe de las tapas) · las páginas · el boli (trazos cortos; o.firma: una firma de un tirón) */
function m7CuadernoSK(at, v = 1, cierra) { const d = sonBusSK('sfx'); cloth(at, .25, .5 * v); if (cierra) { tone(160, at + .2, .1, .1 * v, 'sine', 100, d, .003); noiseHit(at + .2, .05, { type: 'bandpass', f: 600, q: 1, vol: .12 * v, dest: d }); } else paperFlip(at + .15, .6 * v); }
function m7PaginasSK(at, n = 3, v = 1, p = .35) { for (let k = 0; k < n; k++) paperFlip(at + k * p, v * (1 - .1 * k)); }
function m7BoliSK(at, dur, v = 1, s = 0, firma) { const d = sonBusSK('sfx'); if (firma) { sonRuidoSK(at, Math.max(.2, dur), { type: 'bandpass', f: 3000, f2: 3800, q: 1.6, vol: .045 * v, vol2: .06 * v, atk: .02, rel: .05, dest: d }); return; }
  let t = at, k = 0; while (t < at + dur - .06) { const du = .05 + .1 * hsh(k + s * 11, 1131); sonRuidoSK(t, du, { type: 'bandpass', f: 2900 + 1500 * hsh(k, 1133 + s), q: 2, vol: .04 * v, atk: .01, rel: .02, dest: d }); t += du + .03 + .05 * hsh(k, 1135); k++; } }
/* pasos en hierro (la pasarela, la escalera): la bota, la chapa que vibra */
function m7PasoHierroSK(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfxSala'), pan), h = hsh(s, 1141); tone(120 + 40 * h, at, .1, .1 * v, 'sine', 80, d, .002); noiseHit(at, .03, { type: 'bandpass', f: 1100 + 500 * h, q: 1.5, vol: .07 * v, dest: d }); tone(880 + 300 * h, at, .18, .006 * v, 'sine', null, d, .001); }
/* LOS TRASGOS, A CORO: 'celebra' (se le echan encima: el ¡eeeh! de muchos), 'risas' (jo, jo: cada uno a su aire), 'persigue' (corren en fila por la chapa) y
   'amontona' (frenan en seco y se apilan: cuerpos, cascos y algún «¡uf!») */
function m7TrasgosSK(at, dur, v = 1, tipo = 'celebra', s = 0) { const ac = AU.ac, D = sonBusSK('sfxSala');
  if (tipo === 'persigue') { for (let t = 0, k = 0; t < dur - .05; t += .09 + .05 * hsh(k, 1151 + s), k++) m7PasoHierroSK(at + t, .55 * v, k + s, (hsh(k, 1153) - .5) * 1.2); return; }
  if (tipo === 'amontona') { for (let k = 0; k < 9; k++) { const a = at + k * .07 + .03 * hsh(k, 1155 + s), w = v * (1 - k / 12); thump(a, .35 * w, 90 + 30 * hsh(k, 1157)); noiseHit(a, .05, { type: 'bandpass', f: 1800 + 900 * hsh(k, 1159), q: 2.5, vol: .06 * w, dest: D }); if (k % 3 === 1) m7VozTrasgoSK(a + .03, .5 * w, k + s, 'uf'); } return; }
  const n = tipo === 'risas' ? 7 : 9, r = 1 / Math.sqrt(n);
  for (let j = 0; j < n; j++) { const h = hsh(j + s * 13, 1161), a = at + .25 * h, du = Math.max(.3, dur * (.6 + .4 * hsh(j, 1163))), d = sonPanSK(D, (j / (n - 1) - .5) * 1.6), f0 = 170 + 160 * h;
    const os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
    os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, a); os.frequency.linearRampToValueAtTime(f0 * (tipo === 'risas' ? .85 : 1.3), a + du); bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.value = tipo === 'risas' ? 750 : 900 + 300 * h;
    l.type = 'square'; l.frequency.value = tipo === 'risas' ? 5.5 + 1.5 * h : 9; lg.gain.value = tipo === 'risas' ? .5 : .15; am.gain.value = tipo === 'risas' ? .5 : .85; l.connect(lg); lg.connect(am.gain);
    g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.05 * v * r, a + .06); g.gain.linearRampToValueAtTime(.035 * v * r, a + du * .7); g.gain.linearRampToValueAtTime(0, a + du); os.connect(bp); bp.connect(am); am.connect(g); g.connect(d); os.start(a); l.start(a); os.stop(a + du + .05); l.stop(a + du + .05); }
  if (tipo === 'celebra') sonRuidoSK(at, dur, { type: 'bandpass', f: 1100, q: .8, vol: .05 * v, vol2: .02 * v, atk: .1, rel: dur * .5, dest: D }); }
/* la voz de UN trasgo sin palabras: 'uf' (el golpe), 'oh' (admirado), 'eh' */
function m7VozTrasgoSK(at, v = 1, s = 0, tipo = 'uf') { const d = sonBusSK('sfx'), f = 200 + 120 * hsh(s, 1171); if (tipo === 'oh') { tone(f, at, .4, .03 * v, 'sawtooth', f * 1.25, d, .03); return; }
  tone(f * 1.2, at, .14, .03 * v, 'sawtooth', f * .7, d, .01); noiseHit(at, .1, { type: 'bandpass', f: 900, q: 1.5, vol: .04 * v, dest: d }); }
/* EL OGRO: 'alegria' (¡OHO!, levanta a SKI), 'aprieta' (el abrazo que no acaba, con la espada cruzada), 'olla' (gruñe dentro de la olla), 'tarro' (dentro del cristal) */
function m7OgroSK(at, v = 1, tipo = 'alegria') { const ac = AU.ac, d = sonBusSK('sfxSala'), D = tipo === 'aprieta' ? 1.6 : tipo === 'alegria' ? .8 : .6, os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), lp = ac.createBiquadFilter();
  const f0 = tipo === 'alegria' ? 95 : 68; os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, at); os.frequency.linearRampToValueAtTime(tipo === 'alegria' ? 150 : f0 * .9, at + D * .6); os.frequency.linearRampToValueAtTime(f0 * .8, at + D);
  bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(420, at); bp.frequency.linearRampToValueAtTime(tipo === 'alegria' ? 720 : 380, at + D * .5); lp.type = 'lowpass'; lp.frequency.value = tipo === 'olla' || tipo === 'tarro' ? 450 : 3000;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.14 * v, at + .06); g.gain.setValueAtTime(.12 * v, at + D * .8); g.gain.linearRampToValueAtTime(0, at + D);
  if (tipo === 'aprieta') { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 7; lg.gain.value = 6; l.connect(lg); lg.connect(os.frequency); l.start(at); l.stop(at + D + .1); creak(at + .3, .8 * v); creak(at + .9, .6 * v); }
  os.connect(bp); bp.connect(lp); lp.connect(g); g.connect(d); os.start(at); os.stop(at + D + .1); }
/* LA OLLA CALADA: un gong sordo (hierro colado, grave, sin brillo) y el ogro que retumba dentro */
function m7OllaSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(d);
  [[1, 1, 1.6], [1.47, .6, 1.1], [2.09, .4, .8], [2.56, .25, .6], [3.3, .12, .4]].forEach(([m, a, du]) => tone(98 * m, at, du, .09 * v * a, 'sine', 98 * m * .995, lp, .002)); thump(at, .7 * v, 70); noiseHit(at, .04, { type: 'bandpass', f: 700, q: 1, vol: .14 * v, dest: d }); m7OgroSK(at + .3, .6 * v, 'olla'); }
/* LA LENGUA DE PLIEGO: ¡flup! (sale, pega un número y vuelve) */
function m7LenguaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), k = 1 + .1 * (hsh(s, 1181) - .5); noiseHit(at, .09, { type: 'bandpass', f: 700 * k, f2: 2600 * k, q: 2.2, vol: .09 * v, atk: .02, dest: d }); tone(320 * k, at + .08, .05, .05 * v, 'sine', 700 * k, d, .003); paperFlip(at + .12, .35 * v); noiseHit(at + .18, .08, { type: 'bandpass', f: 2400, f2: 900, q: 2, vol: .05 * v, dest: d }); }
/* un trasgo de la fila que cae (el dominó): cuerpo, casco y la chapa */
function m7ClacTrasgoSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), h = hsh(s, 1191); thump(at, .5 * v, 95 + 25 * h); noiseHit(at, .04, { type: 'bandpass', f: 1600 + 700 * h, q: 2, vol: .1 * v, dest: d }); tone(700 + 200 * h, at, .2, .015 * v, 'sine', null, d, .001); }
/* EL MAZAZO (madera contra casco) y EL BONG DE VOLVER (el tentetieso que se levanta: un muelle grave que se queda temblando y una campanada de hierro) */
function m7MazoSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .04, { type: 'bandpass', f: 1300, q: 1.5, vol: .26 * v, dest: d }); tone(380, at, .12, .14 * v, 'triangle', 230, d, .001); tone(1830, at, .5, .02 * v, 'sine', null, d, .001); thump(at, .8 * v, 90); }
function m7BongSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), D = 1.3;
  os.type = 'triangle'; os.frequency.value = 140; l.frequency.setValueAtTime(9, at); l.frequency.linearRampToValueAtTime(4, at + D); lg.gain.setValueAtTime(40, at); lg.gain.exponentialRampToValueAtTime(2, at + D); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + .01); g.gain.exponentialRampToValueAtTime(.0005, at + D); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + D + .05); l.stop(at + D + .05);
  [[1, 1, 1.4], [2.7, .4, .8], [5.2, .15, .4]].forEach(([m, a, du]) => tone(220 * m, at, du, .04 * v * a, 'sine', 220 * m * .998, d, .002)); }
/* LE ZUMBAN LAS MANOS al ogro (bzzzz que tiembla y se apaga) */
function m7ZumbanSK(at, dur = 1.6, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), bp = ac.createBiquadFilter(), g = ac.createGain();
  os.type = 'sawtooth'; os.frequency.setValueAtTime(120, at); os.frequency.exponentialRampToValueAtTime(80, at + dur); l.frequency.setValueAtTime(31, at); l.frequency.linearRampToValueAtTime(14, at + dur); lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 1.4; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .03); g.gain.exponentialRampToValueAtTime(.0005, at + dur); os.connect(am); am.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + dur + .05); l.stop(at + dur + .05); }
/* EL CAÑÓN DE CAMPAÑA: 'lona' (lo destapan: la lona y las ruedas), 'mecha' (dur s de chisporroteo) y 'disparo' (el fogonazo, el cuerpo, el golpe en el pecho y lo que cae) */
function m7CanonSK(at, v = 1, tipo = 'disparo', dur = 1) { const d = sonBusSK('sfx');
  if (tipo === 'lona') { cloth(at, .5, 1.2 * v); cloth(at + .2, .4, .8 * v); for (let k = 0; k < 4; k++) { const a = at + .5 + k * .18; tone(900 + 120 * k, a, .1, .01 * v, 'sawtooth', 700, d, .01); noiseHit(a, .04, { type: 'bandpass', f: 600, q: 1.5, vol: .04 * v, dest: d }); } return; }
  if (tipo === 'mecha') { sonRuidoSK(at, dur, { type: 'highpass', f: 3500, vol: .015 * v, vol2: .03 * v, atk: .05, rel: .05, dest: d }); for (let t = 0, k = 0; t < dur; t += .04 + .07 * hsh(k, 1201), k++) noiseHit(at + t, .01, { type: 'highpass', f: 4000 + 3000 * hsh(k, 1203), vol: .03 * v, dest: d }); return; }
  noiseHit(at, .1, { type: 'highpass', f: 1200, vol: .3 * v, dest: d }); tone(70, at, 1.2, .5 * v, 'sine', 26, d, .003); tone(140, at, .3, .16 * v, 'triangle', 60, d, .002);
  sonRuidoSK(at, 2.4, { type: 'lowpass', f: 1500, f2: 160, brown: true, vol: .8 * v, vol2: .08 * v, atk: .004, rel: 1.6, dest: d }); sonRuidoSK(at + .02, 3, { type: 'lowpass', f: 600, f2: 120, brown: true, vol: .35 * v, vol2: .05 * v, atk: .01, rel: 2, dest: sonBusSK('cuevaFx') });
  for (let k = 0; k < 14; k++) { const t = at + .3 + 1.8 * Math.pow(hsh(k, 1205), 1.5); noiseHit(t, .025, { type: 'bandpass', f: 1800 + 3000 * hsh(k, 1207), q: 2, vol: .03 * v * Math.max(0, 1 - (t - at) / 2.4), dest: d }); } }
/* EL HIERRO: 'parte' (la pasarela se parte: el gemido, los remaches que saltan y el chasquido), 'cede' (el tramo se dobla y se va: el chirrido que baja) e 'impacto'
   (abajo, mucho después: la lava se lo traga; lejos, sordo) */
function m7HierroSK(at, v = 1, tipo = 'parte') { const ac = AU.ac, d = sonBusSK('sfxSala');
  if (tipo === 'impacto') { const L = sonBusSK('muylejos'), J = sonBusSK('lejos'); tone(55, at, 1.6, .3 * v, 'sine', 30, L, .02); noiseHit(at, .8, { type: 'lowpass', f: 400, brown: true, vol: .4 * v, atk: .03, dest: L }); m7LavaSK(at + .2, 1.4 * v, 7, J); m7LavaSK(at + .6, v, 8, J); return; }
  if (tipo === 'cede') { const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), D = 1.6; os.type = 'sawtooth'; os.frequency.setValueAtTime(260, at); os.frequency.exponentialRampToValueAtTime(70, at + D); bp.type = 'bandpass'; bp.Q.value = 6; bp.frequency.setValueAtTime(1400, at); bp.frequency.exponentialRampToValueAtTime(500, at + D);
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .1); g.gain.linearRampToValueAtTime(0, at + D); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + D + .05); sonRuidoSK(at + .4, 1.6, { type: 'bandpass', f: 1600, f2: 300, q: .7, vol: .05 * v, vol2: .01 * v, atk: .2, rel: 1, dest: d }); return; }
  const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(); os.type = 'sawtooth'; os.frequency.setValueAtTime(52, at); os.frequency.linearRampToValueAtTime(38, at + 1.2); bp.type = 'bandpass'; bp.Q.value = 4; bp.frequency.value = 380;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + .5); g.gain.linearRampToValueAtTime(0, at + 1.3); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + 1.4);
  for (let k = 0; k < 6; k++) { const a = at + .3 + k * .13 + .05 * hsh(k, 1211), f = 1800 + 1600 * hsh(k, 1213); tone(f, a, .2, .02 * v, 'sine', f * .97, d, .001); noiseHit(a, .015, { type: 'highpass', f: 3000, vol: .07 * v, dest: d }); }
  const c = at + 1.15; noiseHit(c, .12, { type: 'bandpass', f: 1500, q: .7, vol: .4 * v, dest: d }); tone(110, c, .5, .3 * v, 'sine', 45, d, .002); noiseHit(c, .5, { type: 'lowpass', f: 900, brown: true, vol: .3 * v, dest: d }); }
/* LA LAVA: un «glop» (una burbuja gorda que revienta) · y la que respira (un oleaje lento, grave) */
function m7LavaSK(at, v = 1, s = 0, dest) { const d = dest || sonBusSK('sfxSala'), h = hsh(s, 1221), f = 70 + 40 * h; tone(f, at, .35, .06 * v, 'sine', f * .55, d, .02); noiseHit(at, .25, { type: 'lowpass', f: 350, brown: true, vol: .08 * v, atk: .05, dest: d }); noiseHit(at + .2, .03, { type: 'bandpass', f: 900 + 500 * h, q: 2, vol: .02 * v, dest: d }); }
function m7LavaRespiraSK(at, dur, v = 1) { sonRuidoSK(at, dur, { type: 'lowpass', f: 160, f2: 260, brown: true, vol: .02 * v, vol2: .09 * v, atk: dur * .55, rel: dur * .4, dest: sonBusSK('sfxSala') }); }
/* la lava del fondo (de t0 a t1, a tandas de 4 s: o.n glops por segundo; o.respira: además, el oleaje) */
function m7LavaAmbSK(at_, t0, t1, v = 1, s = 0, o = {}) { for (let t = t0, k = 0; t < t1 - .3; t += 4, k++) { const kk = k, du = Math.min(4, t1 - t), n = Math.max(1, Math.round(du * (o.n ?? .6)));
  for (let j = 0; j < n; j++) at_(t + du * hsh(j + kk * 7, 1231 + s), a => m7LavaSK(a, v * (.5 + .5 * hsh(j, 1233 + kk)), kk * 7 + j + s, o.dest ? o.dest() : sonBusSK('lejos')));
  if (o.respira) at_(t, a => m7LavaRespiraSK(a, du, o.respira)); } }
/* TSSSS: el bronce al rojo contra la pierna (crece hasta el final de dur, con sus chasquidos) · ¡CRAC! (seco, de hueso y de éter) */
function m7TsssSK(at, dur, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.4, dur); sonRuidoSK(at, D, { type: 'highpass', f: 2600, f2: 5200, vol: .02 * v, vol2: .12 * v, atk: D * .8, rel: .08, dest: d }); sonRuidoSK(at, D, { type: 'bandpass', f: 900, f2: 1400, q: 1, vol: .005 * v, vol2: .04 * v, atk: D * .9, rel: .05, dest: d });
  for (let t = .1, k = 0; t < D; t += .06 + .12 * hsh(k, 1241), k++) noiseHit(at + t, .012, { type: 'highpass', f: 3500, vol: .05 * v * (t / D), dest: d }); }
function m7CracSK(at, v = 1) { const d = sonBusSK('sfx'); [[0, 1], [.04, .7], [.07, .4]].forEach(([dt, a]) => { noiseHit(at + dt, .014, { type: 'highpass', f: 2200, vol: .4 * v * a, dest: d }); noiseHit(at + dt, .03, { type: 'bandpass', f: 900, q: 1.2, vol: .25 * v * a, dest: d }); }); tone(90, at, .4, .3 * v, 'sine', 40, d, .002); thump(at, .6 * v, 70); }
/* LA CAMPANA DE LA FRAGUA: grande, en re3 (el zumbido, la tercera menor, la quinta y la octava), larga */
function m7CampanaSK(at, v = 1, n = 50) { const d = sonBusSK('sfxSala'), f = NT(n); [[.5, .6, 6], [1, 1, 5], [1.19, .45, 3.5], [1.5, .3, 2.6], [2, .5, 2.2], [2.52, .2, 1.4], [3.01, .14, 1], [4.07, .08, .6]].forEach(([m, a, du]) => tone(f * m, at, du, .06 * v * a, 'sine', f * m * .998, d, .003));
  tone(f * 1.004, at, 4, .025 * v, 'sine', null, d, .003); noiseHit(at, .04, { type: 'bandpass', f: 800, q: 1, vol: .1 * v, dest: d }); }
/* EL CASCO DE BRANN (con cuernos, que no sale): k = 0, 1 (se atasca: chapa y cuerno que rozan) y 2 (sale: el chirrido y ¡plonc!) */
function m7CascoSK(at, v = 1, k = 0) { const d = sonBusSK('sfx'); if (k < 2) { noiseHit(at, .05, { type: 'bandpass', f: 1500 + 300 * k, q: 2, vol: .12 * v, dest: d }); tone(620 + 80 * k, at, .25, .025 * v, 'sine', 600, d, .001); tone(300, at + .1, .2, .02 * v, 'sawtooth', 280, d, .02); return; }
  tone(500, at, .25, .02 * v, 'sawtooth', 1100, d, .05); tone(240, at + .25, .2, .1 * v, 'sine', 400, d, .002); noiseHit(at + .25, .04, { type: 'bandpass', f: 1200, q: 1.5, vol: .14 * v, dest: d }); tone(1240, at + .25, .4, .02 * v, 'sine', null, d, .001); }
/* LOS TARROS: 'cristal' (cristal gordo contra la piedra), 'rosca' (la tapa que se enrosca), 'dentro' (trasgos que dan en el cristal) y 'vacios' (el viento en los tarros vacíos: soplo hueco) */
function m7TarroSK(at, v = 1, tipo = 'cristal', s = 0) { const d = sonBusSK('sfxSala'), k = 1 + .1 * (hsh(s, 1251) - .5);
  if (tipo === 'rosca') { for (let j = 0; j < 5; j++) { const a = at + j * .07; tone(1900 * k + 60 * j, a, .05, .012 * v, 'sawtooth', 1700 * k, d, .005); noiseHit(a, .03, { type: 'bandpass', f: 2600, q: 4, vol: .04 * v, dest: d }); } tone(1480 * k, at + .38, .5, .02 * v, 'sine', null, d, .002); return; }
  if (tipo === 'dentro') { for (let j = 0; j < 4; j++) { const a = at + j * .12 + .04 * hsh(j, 1253 + s); tone(1150 * k, a, .15, .015 * v, 'sine', null, d, .002); noiseHit(a, .02, { type: 'lowpass', f: 900, vol: .05 * v, dest: d }); } m7VozTrasgoSK(at + .1, .35 * v, s, 'eh'); return; }
  if (tipo === 'vacios') { [57, 62, 64].forEach((n, j) => sonBotellaSK(n, at + j * .5, 2.2, .45 * v, { dest: sonBusSK('lejos'), pan: (j - 1) * .5 })); return; }
  [[230, 1, .9], [612, .5, .6], [1175, .25, .35], [1930, .12, .2]].forEach(([f, a, du]) => tone(f * k, at, du, .08 * v * a, 'sine', f * k * .996, d, .002)); noiseHit(at, .03, { type: 'bandpass', f: 800, q: 1.2, vol: .1 * v, dest: d }); thump(at, .35 * v, 100); }
/* LA CARAVANA DE LA RECOLECTORA: ¡blup! (llega) y la rueda de carro (madera que cruje, el aro en la piedra) */
function m7BlupSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(150, at, .16, .2 * v, 'sine', 420, d, .01); tone(300, at + .02, .1, .05 * v, 'sine', 700, d, .01); noiseHit(at, .1, { type: 'lowpass', f: 600, brown: true, vol: .1 * v, dest: d }); }
function m7RuedaCarroSK(at, v = 1, s = 0, dest) { const d = dest || sonBusSK('sfxSala'), h = hsh(s, 1261); creak(at, .5 * v); noiseHit(at, .05, { type: 'bandpass', f: 500 + 200 * h, q: 1.5, vol: .06 * v, dest: d }); tone(95 + 20 * h, at, .1, .05 * v, 'sine', 70, d, .003); }
/* LA PALADA DE ESCORIA: la pala que entra (rasca) y la pasta negra que cae (pesada, fría, con su gorgoteo de brea) */
function m7PaladaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, .3, { type: 'bandpass', f: 1800, f2: 900, q: 1.2, vol: .06 * v, vol2: .03 * v, atk: .04, rel: .1, dest: d });
  const b = at + .45 + .1 * hsh(s, 1271); tone(110, b, .25, .1 * v, 'sine', 55, d, .01); noiseHit(b, .2, { type: 'lowpass', f: 500, brown: true, vol: .12 * v, dest: d }); tone(170, b + .12, .2, .02 * v, 'sine', 330, d, .02); }
/* EL POZO DE LA ESCORIA: brea que burbujea, despacio (dur s), y un brillo de éter que casi no se oye */
function m7PozoSK(at, dur, v = 1, s = 0) { const d = sonBusSK('sfxSala'); for (let t = 0, k = 0; t < dur - .3; t += .35 + .5 * hsh(k, 1281 + s), k++) { const f = 90 + 70 * hsh(k, 1283 + s); tone(f, at + t, .3, .05 * v, 'sine', f * 1.6, d, .05); noiseHit(at + t + .2, .05, { type: 'lowpass', f: 700, brown: true, vol: .05 * v, dest: d }); }
  sonBrilloEterSK(at + dur * .3, .18 * v, d); }
/* EL FUELLE (Chispa, con todo el cuerpo): el aire que entra y sale (dur s), el cuero que cruje y el fuego que se aviva */
function m7FuelleSK(at, dur = 1.4, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); sonRuidoSK(at, D * .55, { type: 'bandpass', f: 380, f2: 900, q: .9, vol: .02 * v, vol2: .09 * v, atk: D * .4, rel: .1, dest: d });
  sonRuidoSK(at + D * .55, D * .45, { type: 'bandpass', f: 500, f2: 260, q: .9, vol: .03 * v, vol2: .005 * v, atk: .05, rel: D * .3, dest: d }); creak(at + .05, .35 * v); sonRuidoSK(at + D * .5, .5, { type: 'lowpass', f: 500, brown: true, vol: .08 * v, atk: .1, rel: .3, dest: d }); }
/* EL FUEGO: la llamarada (se aviva: meter la hoja) y el chisporroteo (dur s) */
function m7FuegoSK(at, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, 1.6, { type: 'lowpass', f: 300, f2: 1400, brown: true, vol: .12 * v, vol2: .04 * v, atk: .15, rel: 1, dest: d }); m7ChisporroteoSK(at + .1, 1.4, 1.4 * v, 3); }
function m7ChisporroteoSK(at, dur, v = 1, s = 0, dest) { const d = dest || sonBusSK('sfxSala'); for (let t = 0, k = 0; t < dur; t += .05 + .22 * hsh(k, 1291 + s), k++) noiseHit(at + t, .012, { type: 'bandpass', f: 1800 + 3000 * hsh(k, 1293 + s), q: 2, vol: .03 * v * (.4 + .6 * hsh(k, 1295)), dest: d }); }
/* EL VAPOR de la pila (la hoja al rojo en el agua): el siseo enorme que baja y el agua que hierve */
function m7VaporSK(at, dur = 1.8, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .05, { type: 'lowpass', f: 600, brown: true, vol: .15 * v, dest: d }); sonRuidoSK(at, dur, { type: 'highpass', f: 2200, f2: 1100, vol: .16 * v, vol2: .02 * v, atk: .02, rel: dur * .6, dest: d });
  for (let k = 0; k < 10; k++) { const a = at + .2 + dur * .7 * hsh(k, 1301), f = 500 + 700 * hsh(k, 1303); tone(f, a, .06, .012 * v, 'sine', f * 1.8, d, .004); } }
/* LA COMPUERTA DE BRONCE: el gemido del metal enorme (que suda) y las gotas que chisporrotean al caer */
function m7CompuertaSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('cuevaFx'), os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), D = 2.4; os.type = 'sawtooth'; os.frequency.setValueAtTime(41, at); os.frequency.linearRampToValueAtTime(47, at + D); bp.type = 'bandpass'; bp.frequency.value = 220; bp.Q.value = 5;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.1 * v, at + .8); g.gain.linearRampToValueAtTime(0, at + D); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + D + .1);
  for (let k = 0; k < 4; k++) { const a = at + .4 + .5 * k + .2 * hsh(k, 1311); tone(1200, a, .05, .01 * v, 'sine', 2200, sonBusSK('sfxSala'), .002); noiseHit(a + .05, .25, { type: 'highpass', f: 3500, vol: .02 * v, atk: .02, dest: sonBusSK('sfxSala') }); } }
/* LA RUEDA de la compuerta (un timón de hierro: nadie la toca, pero cruje) */
function m7RuedaSK(at, v = 1) { const d = sonBusSK('sfxSala'); creak(at, .7 * v); tone(330, at + .1, .6, .012 * v, 'sine', 320, d, .05); }
/* la mano que se escurre (la piel que resbala… y nada) y el viento por el agujero (un tono hueco, grave) */
function m7EscurreSK(at, v = 1) { const d = sonBusSK('sfx'); sonRuidoSK(at, .6, { type: 'bandpass', f: 1500, f2: 600, q: 1.2, vol: .05 * v, vol2: .01 * v, atk: .03, rel: .4, dest: d }); tone(420, at + .1, .4, .01 * v, 'sine', 300, d, .05); }
function m7AgujeroSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, dur, { type: 'bandpass', f: 320, f2: 240, q: 6, vol: .02 * v, vol2: .05 * v, atk: dur * .4, rel: dur * .4, dest: d }); }
/* la piedra que brilla (como sonBrillaSK, pero por los efectos: la música ya se ha callado) */
function m7BrillaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'); [81, 86, 88, 93].forEach((n, i) => { const f = NT(n); tone(f, at + i * dur * .12, dur * (1 - i * .12), .01 * v, 'sine', f * 1.06, d, dur * .4); }); sonRuidoSK(at, dur, { type: 'highpass', f: 4000, f2: 8000, vol: .001, vol2: .014 * v, atk: .1, rel: .4, dest: d }); }
/* Brann resopla (dos, tres bocanadas de oso) */
function m7ResoplaSK(at, v = 1, n = 3) { const d = sonBusSK('sfx'); for (let k = 0; k < n; k++) noiseHit(at + k * .55, .45, { type: 'bandpass', f: 600 - 60 * k, f2: 300, q: 1.2, vol: .07 * v * (1 - .2 * k), atk: .08, dest: d }); }
/* cuánto de [t0, t1] se habla (0…1); f(d) elige las líneas que cuentan · ¿está libre el compás b? */
function m7HablanSK(t0, t1, f) { let s = 0; for (const d of DLG) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
function m7LibreSK(t0, compas, umbral = .2, f) { return b => m7HablanSK(t0 + b * compas, t0 + (b + 1) * compas, f) < umbral; }
/* ===================================================================== LOS TEMAS Y LAS VERSIONES ===================================================================== */
/* EL MOTIVO DE HVÍTMARK / LA COMPAÑÍA GRIS (del capítulo 1: re dórico) */
const M7_HVIT_SK = { A: sonParteSK('d4:2 e4:1 f4:2 e4:1 | d4:3 c4:3 | d4:2 f4:1 a4:2 g4:1 | f4:2 e4:1 d4:3', 'Dm | C | Dm | C,Dm') };
/* EL CORO DE LOS TIZNES: ocho acordes en re dórico (un acorde por compás de cuatro golpes) y el del alba, en mayor */
const M7_CORO_SK = [[38, 45, 50, 53], [36, 43, 48, 52], [34, 41, 50, 53], [36, 43, 48, 55], [38, 45, 50, 57], [36, 43, 52, 55], [31, 43, 47, 50], [38, 45, 50, 53]], M7_ALBA_SK = [38, 45, 50, 54, 57, 62];
Object.assign(VERSION_SK, {
  /* LA PASARELA: el tema de SKI entero y bien. En cada golpe del pulso (1 y 4), el yunque afinado a la fundamental, el timbal y el marco; cuerdas graves, tuba y el
     coro de los Tiznes en «aa» sosteniendo el acorde; la melodía en trompas a dos octavas con las cuerdas arriba; un redoble al cerrar cada frase de B.
     o.ganga: la nota de Ganga dobla el primer «re» */
  m7fragua: { bus: 'epica', paso(s, A, t, v, I, put) { const e8 = I.e8, du = (I.split ? 3 : 6) * e8, q = A.r + 7 > 49 ? A.r - 5 : A.r + 7;
      if (s === 0 || (s === 3 && I.split)) put(t, a => { sonCuerdasSK([A.r, A.r + 12], a, du * .95, v, { atk: .06, f: 1500 }); sonTubaSK(A.r, a, du * .8, .7 * v); sonCoroSK(A.n, a, du, .5 * v, { voc: 'aa', atk: .2, rel: .5 }); });
      if (s === 0) put(t, a => { m7YunqueSK(a, .8 * v, A.r + 36, sonDestSK(), { cuerpo: .7 }); sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .55 * v); sonMarcoSK(a, .6 * v); });
      if (s === 3) put(t, a => { m7YunqueSK(a, .55 * v, q + 36, sonDestSK()); sonMarcoSK(a, .4 * v, 'alto'); if (!I.split) sonTubaSK(q, a, e8 * 1.4, .55 * v); });
      if (s === 5) put(t, a => sonMarcoSK(a, .25 * v, 'aro'));
      if (I.parte === 'B' && I.k % 4 === 3 && s === 3) put(t, a => sonRedobleSK(a, 3 * e8, .15, .7)); },
    mel(n, a, d, v, I) { sonMetalesSK([n, n - 12], a, d * .95, .85 * v, { brillo: 2600 }); sonCuerdasSK([n + 12], a, d, .5 * v, { atk: .05, f: 3000 }); if (I.o.ganga && I.b === 0 && n === 62) m7NotaGangaSK(a, .55, 5, sonDestSK()); } },
  /* LA COMPAÑÍA, QUE AQUÍ SUENA A CASA: los tambores de marco y el chien de la trinchera, las voces graves con la boca cerrada, el kantele que arpegia y unas
     cuerdas tibias; la melodía, en la zanfona */
  m7casa: { bus: 'mus', paso(s, A, t, v, I, put) { const B = I.B;
      if (s === 0) put(t, a => { sonMarcoSK(a, .75 * v); if (I.b % 2 === 0) sonChienSK(a, .4 * v, .2); sonCoroSK([A.r, A.r + 7], a, B * (I.split ? .48 : .95), .4 * v, { voc: 'mm', atk: .4, rel: .6 }); sonCuerdasSK([A.r + 12, ...A.n], a, B * .95, .3 * v, { atk: .5, rel: .6, f: 1300 }); sonKanteleSK(A.r + 12, a, 2, .55 * v); });
      if (s === 3) put(t, a => { sonMarcoSK(a, .45 * v); if (I.split) sonCoroSK([A.r, A.r + 7], a, B * .48, .4 * v, { voc: 'mm', atk: .3, rel: .6 }); });
      if (s === 2) put(t, a => sonKanteleSK(A.n[1], a, 1.6, .4 * v)); if (s === 4) put(t, a => sonKanteleSK(A.n[2], a, 1.5, .35 * v));
      if (s === 5) put(t, a => sonMarcoSK(a, .22 * v, 'aro')); },
    mel(n, a, d, v) { sonZanfonaSK(n, a, d * .95, .85 * v); } },
  /* LA ZANFONA LEJOS (la guardia: casi nada): la melodía y, cada dos compases, el bordón */
  m7lejos: { bus: 'lejos', paso(s, A, t, v, I, put) { if (s === 0 && I.b % 2 === 0) put(t, a => sonZanfonaSK(A.r + 12, a, I.B * 1.9, .3 * v)); },
    mel(n, a, d, v) { sonZanfonaSK(n, a, d * .95, .8 * v); } },
  /* EL TARRO DE VUELTA: el motivo de Hvítmark en el cuerno (una octava abajo), las voces graves y el viento que sube a rachas */
  m7hvit: { bus: 'sala', paso(s, A, t, v, I, put) { const B = I.B;
      if (s === 0) put(t, a => { sonCoroSK([A.r, A.r + 7, A.r + 12], a, B * (I.split ? .48 : .95), .45 * v, { voc: 'mm', atk: .6, rel: .8 }); sonRuidoSK(a, B, { type: 'bandpass', f: 500 + 300 * hsh(I.b, 1321), f2: 900 + 500 * hsh(I.b, 1323), q: .8, vol: .01 * v, vol2: .03 * v, atk: B * .5, rel: B * .4, dest: sonDestSK() }); });
      if (s === 3 && I.split) put(t, a => sonCoroSK([A.r, A.r + 7], a, B * .48, .45 * v, { voc: 'mm', atk: .4, rel: .8 })); },
    mel(n, a, d, v) { sonCuernoSK(n - 12, a, d * .92, .8 * v, sonDestSK()); } } });
/* BRANN: dos notas de metal grave (re2 y la2): 'buenas' sube, 'malas' baja; 'gira': un la1 solo, largo, con las cuerdas graves y el marco */
function m7BrannSK(at, tipo = 'buenas', v = 1) { const d = sonBusSK('mus');
  if (tipo === 'gira') { sonTubaSK(33, at, 2.6, .9 * v, d); sonMetalesSK([33, 45], at, 2.4, .6 * v, { brillo: 900, dest: d }); sonConBusSK('sala', () => sonCuerdasSK([33, 45], at, 3, .7 * v, { atk: .4, rel: 1, f: 700 })); sonMarcoSK(at, .8 * v, 'bajo', d); return; }
  const [a, b] = tipo === 'buenas' ? [38, 45] : [45, 38]; sonMetalesSK([a, a + 12], at, .42, .75 * v, { brillo: 1100, dest: d }); sonTubaSK(a, at, .4, .8 * v, d);
  sonMetalesSK([b, b + 12], at + .5, 1.1, .8 * v, { brillo: 1100, dest: d, smear: tipo === 'malas' ? -1 : 0 }); sonTubaSK(b, at + .5, 1.1, .85 * v, d); }
/* EL CORO DE LOS TIZNES de t0 a t1, un acorde cada cuatro golpes (en los golpes del pulso); o.v, o.k0 (por qué acorde empieza), o.voc */
function m7CoroSK(at_, t0, t1, o = {}) { const B = m7PulsoBaseSK(), c = 4 * B.P, a0 = m7AlGolpeSK(t0); for (let t = a0, k = o.k0 ?? 0; t < t1 - .5; t += c, k++) { const ns = M7_CORO_SK[k % 8], du = Math.min(c, t1 - t) * 1.02;
  at_(t, a => sonConBusSK('sala', () => sonCoroSK(ns, a, du, (o.v ?? .6), { voc: k % 2 ? 'oo' : (o.voc ?? 'mm'), atk: Math.min(1.2, du * .4), rel: .9 }))); } }
/* EL VALS DE LA RECOLECTORA, compás a compás según quién habla (ella o nadie = todo; otro = la tuba; Grímr o un silencio = nada), con la rueda de carro en el uno */
function m7ValsSK(E, at, t0, compas, n, o = {}) { const esR = d => d.who === 'recolectora', esG = d => d.who === 'grimr';
  const niv = b => { const a = t0 + b * compas, z = a + compas, m = a + compas * .5; if (o.nivel) { const x = o.nivel(b, a, z); if (x != null) return x; }
    if (SON_SK.mudos.some(([m0, m1]) => m >= m0 && m < m1)) return 0; if (m7HablanSK(a, z, esG) > .3) return 0; if (m7HablanSK(a, z, esR) > .12) return 2; return m7HablanSK(a, z) > .3 ? 1 : 2; };
  const forma = []; for (let k = 0; k < n; k += 8) forma.push([(k / 8) % 2 ? 'B' : 'A', 0, Math.min(8, n - k)]);
  sonTocaSK(E, { ver: 'viscosa', tema: TEMA_RECOLECTORA_SK, t0, compas, forma, nivel: niv, mel: b => niv(b) > 1, v: o.v ?? 1, hasta: o.hasta });
  for (let b = 0; b < n; b++) { const t = t0 + b * compas; if (t >= (o.hasta ?? 1e9)) break; const nv = niv(b); if (nv > 0) at(t, a => m7RuedaCarroSK(a, (o.ruedas ?? .5) * (nv > 1 ? 1 : .35), b, sonBusSK('sala'))); } }
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* Por escena (SON_SK.SKRUE…), para que los lean las escenas. Lo que publiquen los directores manda: cualquier <prefijo>TiemposSK() global (pagTiemposSK,
   guaTiemposSK, rueTiemposSK, cueTiemposSK, caiTiemposSK…) con la forma {SKRUE: {clave: segundo, …}, …}. Formas: nu (un instante; si llega una lista, el primero),
   par ([desde, hasta…]: un número desplaza la reserva), li (una lista de instantes; [] = «no suena»). Lo que falte sale de las marcas, con los
   retrasos de los informes de la primera tanda (K5: el cuaderno se cierra a t0+1,14, la bolsa suelta las monedas a +0,6, el casco hace plop a +1,28, el mazazo
   a +0,3, el fogonazo del cañón a +0,12; K6: el clonc de Rescoldo en 234,9; E6: el plof en psrTiemposSK). LAS CLAVES QUE SE LEEN:
     SKTPD  desenvaina, gira, cuaderno, paginas (li), bolsa, pesa (li), salen (li), copias (li), encima, ogro, abrazo, tarros, etiqueta
     SKENC  fragua, compuerta, rueda, cierra (el golpe de las tapas; igual en SKRUE), lengua, martillos, firma (par), copias (li)
     SKGUA  baja, detiene, clonc, fuego, trabaja, rescoldo (lista de [desde, hasta]: cuándo golpea el viejo), martillito, mandil (par), pozo (par), paladas (li),
            agua, nota, devuelve, pasos (li: la subida), tercera, azul
     SKRUE  cuerno, fila (par), copias (li), cierra, risas, pelea (también el ancla del pulso), corre (par), frena, olla, numeros (li), empuja, domino (li: los seis;
            si no, filaClacsSK()), mazazo, suelo, vuelve, agarra, nodobla, zumban, cuentas (li), dedo, aterriza, canon, blanco, disparo, parte, cede, impacto (si no, psrTiemposSK().plof), suelta, manos, resbala (par),
            apoya (par: hasta el crac), crac, eter, palanca (par), caen (li), alba, campana
     SKCUE  resopla, abre, paga, pagina, levanta, casco (li: los tres tiempos del casco), firma (par), blup, chistera, asoma, gira (par), desmayo, pasa, tarro (par), lapiz (par)
     SKTAR  tarros (li), ogro (li), paladas (li; de serie, ninguna), martillito, tapa, bolsas, pie, brilla, cede, agarra, escurre, cae, salta, agujero, apunta (par)
     SKCAI  cae, corte, aterrizan (li), masca (par), tapa        SKFIN  losa, talla (par), creditos
   Y PUBLICA: SON_SK.SKRUE.tema ({t0, compas, fin}: el tema de SKI en la pasarela), SON_SK.SKRUE.golpes (para golpeSK: un golpe por truco), SON_SK.SKCUE.vals ({t0,
   compas, n}), SON_SK.SKGUA.rescoldo y SON_SK.SKGUA.fuelle ([desde, hasta]), además de m7PulsoSK. */
function m7TiemposSK(soloMarcas) { const T = SKTPD, E = SKENC, G = SKGUA, R = SKRUE, C = SKCUE, A = SKTAR, Z = SKCAI, F = SKFIN;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const Dd = {}; if (!soloMarcas) for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m7|cab|son)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue;
    const r = lee(globalThis[k]); for (const q in r) if (/^SK[A-Z]{3}$/.test(q) && ob(r[q]) === r[q]) Dd[q] = Object.assign(Dd[q] || {}, r[q]); }
  const dT = ob(Dd.SKTPD), dE = ob(Dd.SKENC), dG = ob(Dd.SKGUA), dR = ob(Dd.SKRUE), dC = ob(Dd.SKCUE), dA = ob(Dd.SKTAR), dZ = ob(Dd.SKCAI), dF = ob(Dd.SKFIN);
  const num = x => typeof x === 'number' && isFinite(x);
  const nu = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][0] : o[k]; return num(x) ? x : def; };
  const par = (o, k, def) => { let x = o[k]; if (num(x)) x = [x]; if (!Array.isArray(x) || !x.length || !x.every(num)) return def; const r = def.map((d, i) => i < x.length ? x[i] : d + x[x.length - 1] - def[x.length - 1]); for (let i = 1; i < r.length; i++) r[i] = Math.max(r[i], r[i - 1] + .05); return r; };
  const li = (o, k, def) => { const x = o[k]; if (num(x)) return [x]; if (!Array.isArray(x)) return def; return x.map(y => Array.isArray(y) ? y[0] : y).filter(num); };
  const pares = (o, k, def) => Array.isArray(o[k]) && o[k].every(x => Array.isArray(x) && num(x[0]) && num(x[1])) ? o[k] : def;
  const cada = (t0, t1, p) => { const o = []; for (let t = t0; t < t1 - 1e-6; t += p) o.push(t); return o; };
  m7PulsoBaseSK.c = null; const PB = m7PulsoBaseSK(), P = PB.P;
  let psr = {}; try { if (typeof psrTiemposSK === 'function') psr = ob(psrTiemposSK()); } catch (e) { }   /* la pasarela (24_pasarela.js): plof = cuando el tramo llega a la lava */
  /* el tema de la pasarela: dieciséis compases de dos golpes desde la pelea */
  const pelea = nu(dR, 'pelea', R.pelea), tema = { t0: pelea, compas: 2 * P, fin: pelea + 32 * P };
  const clacs = li(dR, 'domino', typeof filaClacsSK === 'function' ? filaClacsSK() : cada(R.domino, R.mazazo - .4, .35)), frena = nu(dR, 'frena', R.frena + .2), olla = nu(dR, 'olla', R.olla), vuelve = nu(dR, 'vuelve', R.vuelve + .3);
  const cVals = 3 * P, vals0 = m7AlGolpeSK(C.chistera), nVals = Math.max(4, Math.floor((C.END - vals0) / cVals));
  return {
    lugares: [[0, 'negro'], [SKINT.A, 'intro'], [T.A, 'cornisa'], [E.fragua, 'borde'], [G.A, 'pasarela'], [G.baja, 'suelo'], [G.sube, 'pasarela'], [R.A, 'pasarela'], [R.silencio, 'colgando'],
      [R.crac, 'pasarela'], [R.alba, 'alba'], [C.A, 'pasarela'], [A.A, 'cornisa'], [Z.A, 'caida'], [Z.aterrizan - .001, 'almacen'], [F.A, 'fin']],
    /* LOS SILENCIOS: [desde, hasta, cuánto ambiente queda]; la música calla del todo (los efectos y el ambiente siguen) */
    mudos: [[G.fuelle, G.devuelve, 1], [R.silencio, R.crac, 1], [C.losiento - .12, C.recibo - .1, 1], [A.brilla, A.agujero, 1], [Z.A, Z.END, 1], [F.A, F.creditos - .05, 1]],
    agacheEsp: [[T.encima, T.tarros, .18], [tema.t0, tema.fin, .42], [R.alba, R.albavoz - .1, .5], [vals0, C.END, .2], [A.tapa, A.brilla, .2]],   /* la Compañía que suena a casa (SKTPD), el vals y el motivo de Hvítmark: más abajo cuando habla alguien */
    SKTPD: { desenvaina: nu(dT, 'desenvaina', T.desenvaina + .3), gira: nu(dT, 'gira', T.gira + .2), cuaderno: nu(dT, 'cuaderno', T.cuaderno + .15), paginas: li(dT, 'paginas', [T.paginas + .1, T.paginas + .55, T.paginas + 1.0]), linea: T.linea + .3,
      bolsa: nu(dT, 'bolsa', T.bolsa + .6), saca: T.saca + .2, pesa: li(dT, 'pesa', [T.pesa + .3, T.pesa + 1.1]), ojos: T.ojos, encima: nu(dT, 'encima', T.encima + .1), salen: li(dT, 'salen', [T.muchos + .65, T.muchos + 1.4, T.esski + 1.3]), copias: li(dT, 'copias', []), ogro: nu(dT, 'ogro', T.ogro + .3), abrazo: nu(dT, 'abrazo', T.abrazo + .3),
      casa: { t0: m7AlGolpeSK(T.encima), compas: 2 * P }, tarros: nu(dT, 'tarros', T.tarros + .3), etiqueta: nu(dT, 'etiqueta', T.etiqueta + .2), callado: m7AlGolpeSK(T.callado + .1) },
    SKENC: { fragua: nu(dE, 'fragua', E.fragua), compuerta: nu(dE, 'compuerta', E.compuerta + .3), rueda: nu(dE, 'rueda', E.rueda + .5), cierra: nu(dE, 'cierra', E.cierra + 1.14), lengua: nu(dE, 'lengua', E.lengua + .2),
      martillos: nu(dE, 'martillos', E.martillos), firma: par(dE, 'firma', [E.firma + .2, E.firma + 1.4]), copias: li(dE, 'copias', [E.copias + .2, E.copias + 1.0, E.copias + 1.8]) },
    SKGUA: { baja: nu(dG, 'baja', G.baja), rescoldo: pares(dG, 'rescoldo', [[G.baja + .8, nu(dG, 'detiene', G.detiene)], [nu(dG, 'trabaja', G.trabaja), G.pozo]]), detiene: nu(dG, 'detiene', G.detiene),
      fuelle: [nu(dG, 'trabaja', G.trabaja), G.agua], clonc: nu(dG, 'clonc', G.clonc + .04), fuego: nu(dG, 'fuego', G.fuego + .3), martillito: nu(dG, 'martillito', G.martillito + .3), mandil: par(dG, 'mandil', [G.mandil + .2, G.baja - .2]),
      pozo: par(dG, 'pozo', [G.pozo, G.hombro]), paladas: li(dG, 'paladas', [G.pozo + .4, G.pozo + 1.6, G.tiembla + .8]), tiembla: G.tiembla, agua: nu(dG, 'agua', G.agua + .3), nota: nu(dG, 'nota', G.nota + .1),
      devuelve: nu(dG, 'devuelve', G.devuelve + .2), pasos: li(dG, 'pasos', cada(G.sube + .2, G.tercera - .2, .55)), tercera: nu(dG, 'tercera', G.tercera + .3), azul: nu(dG, 'azul', G.azul + .2),
      lejos1: { t0: m7AlGolpeSK(G.sentados), compas: 4 * P, n: 4 }, lejos2: { t0: m7AlGolpeSK(G.rien), compas: 4 * P, n: 2 } },
    SKRUE: { cuerno: nu(dR, 'cuerno', R.cuerno), fila: par(dR, 'fila', [R.fila, R.hora - .2]), copias: li(dR, 'copias', [R.copia1 + .2, R.copia2 + .2, R.copia3 + .2]), cierra: nu(dR, 'cierra', R.cierra + 1.14), risas: nu(dR, 'risas', R.risas),
      pelea, tema, corre: par(dR, 'corre', [R.setas + .1, R.frena]), frena, olla, numeros: li(dR, 'numeros', cada(R.numeros + .2, R.empuja - .2, .45)), empuja: nu(dR, 'empuja', R.empuja + .2), domino: clacs, mazazo: nu(dR, 'mazazo', R.mazazo + .3),
      suelo: nu(dR, 'suelo', R.suelo + .3), vuelve, agarra: nu(dR, 'agarra', R.agarra + .2), nodobla: nu(dR, 'nodobla', R.nodobla + .1), zumban: nu(dR, 'zumban', R.zumban + .1), cuentas: li(dR, 'cuentas', cada(R.cuentas + .2, R.dedo - .1, .3)),
      dedo: nu(dR, 'dedo', R.dedo + .1), aterriza: nu(dR, 'aterriza', R.zumban + .63), canon: nu(dR, 'canon', R.canon + .1), blanco: nu(dR, 'blanco', R.blanco), disparo: nu(dR, 'disparo', R.disparo + .12), parte: nu(dR, 'parte', R.parte), cede: nu(dR, 'cede', R.cede), impacto: nu(dR, 'impacto', num(psr.plof) ? psr.plof : R.silencio + .3),
      cuelga: R.cuelga, suelta: nu(dR, 'suelta', R.suelta + .35), manos: nu(dR, 'manos', R.manos + .1), resbala: par(dR, 'resbala', [R.resbala, R.apoya - .1]), apoya: par(dR, 'apoya', [R.apoya, R.crac]), crac: nu(dR, 'crac', R.crac), eter: nu(dR, 'eter', R.eter),
      palanca: par(dR, 'palanca', [R.planta, R.sube]), caen: li(dR, 'caen', [R.caen + .2, R.caen + .45]), alba: nu(dR, 'alba', R.alba), campana: nu(dR, 'campana', R.campana + .1),
      golpes: [[frena, .8], [olla, 1], [clacs[clacs.length - 1], .7], [nu(dR, 'mazazo', R.mazazo + .3), .8], [vuelve, 1]] },
    SKCUE: { resopla: nu(dC, 'resopla', C.resopla), mirapierna: C.mirapierna + .3, abre: nu(dC, 'abre', C.abre + .15), paga: nu(dC, 'paga', C.paga + .6), pagina: nu(dC, 'pagina', C.pagina + .2), levanta: nu(dC, 'levanta', C.levanta + .2),
      casco: li(dC, 'casco', [C.casco + .25, C.casco + .75, C.casco + 1.28]), compania: { t0: m7AlGolpeSK(C.recibo), compas: 2 * P }, firma: par(dC, 'firma', [C.firma + .1, C.firma + 1.2]), blup: nu(dC, 'blup', C.blup + .2),
      chistera: nu(dC, 'chistera', C.chistera + .4), asoma: nu(dC, 'asoma', C.asoma + .2), gira: par(dC, 'gira', [C.gira, C.gira + 2.1]), desmayo: nu(dC, 'desmayo', C.desmayo + .6), pasa: nu(dC, 'pasa', C.pasa + .2),
      tarro: par(dC, 'tarro', [C.tarro + .1, C.tarro + 1.1]), lapiz: par(dC, 'lapiz', [C.nueve + .2, C.nueve + 1.4]), vals: { t0: vals0, compas: cVals, n: nVals } },
    SKTAR: { tarros: li(dA, 'tarros', [A.tarros + .2, A.tarros + .8, A.tarros + 1.5]), ogro: li(dA, 'ogro', [A.ogro + .3, A.ogro + .9]), paladas: li(dA, 'paladas', []), cede: nu(dA, 'cede', A.agarra - .58), martillito: nu(dA, 'martillito', A.chispa + .5),
      tapa: nu(dA, 'tapa', A.tapa + .2), hvit: { t0: A.tapa + .2, compas: 4 * P }, bolsas: nu(dA, 'bolsas', A.bolsas + .3), ganga: A.ganga + .2, pie: nu(dA, 'pie', A.pie + .5), negro: A.negro, brilla: nu(dA, 'brilla', A.brilla),
      agarra: nu(dA, 'agarra', A.agarra + .1), escurre: nu(dA, 'escurre', A.escurre + .2), cae: nu(dA, 'cae', A.cae), salta: nu(dA, 'salta', A.salta + .3), agujero: nu(dA, 'agujero', A.agujero), apunta: par(dA, 'apunta', [A.apunta + .1, A.guarda - .2]) },
    SKCAI: { cae: nu(dZ, 'cae', Z.cae), corte: nu(dZ, 'corte', Z.aterrizan), aterrizan: li(dZ, 'aterrizan', [Z.aterrizan + .17, Z.aterrizan + .52, Z.aterrizan + .84]),
      masca: par(dZ, 'masca', [Z.aterrizan + 1.02, Z.END]), tapa: nu(dZ, 'tapa', Z.aterrizan + 2.14) },   /* el timbre del mostrador NO suena (D13: en SKCAI solo se ve; el chiste es del capítulo 8) */
    SKFIN: { losa: nu(dF, 'losa', F.piedra), talla: par(dF, 'talla', [F.eter17, F.eter17 + 1.4]), creditos: { t0: nu(dF, 'creditos', F.creditos), compas: .952 } } }; }
const SON_SK = m7TiemposSK(true);   /* y otra vez, con lo que publiquen las escenas, al montar la partitura (filmEventsSK) */
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* LOS MARTILLOS, todo el capítulo: un golpe por pulso que suena (m7GolpesSK), lejos o cerca según el sitio; en SKENC.martillos (1,5 s: hasta que SKI contesta), más presentes y
   más fuertes; y la ola de las filas a contratiempo cuando se está a ras de suelo */
function m7MartillosTodoSK(E, at) { const P = m7PulsoBaseSK().P, M = SKENC.martillos;
  m7GolpesSK(SKTPD.A, SKTAR.END).forEach((t, k) => { const L = m7LejosSK(t), v = (t >= M && t < M + 1.5 ? 1.15 : 1) * (m7HablanSK(t - .1, t + .35) > .3 ? (L < .45 ? .38 : .32) : 1);   /* bajan cuando alguien habla (integración: eran ×0,55 y ×0,7, y los golpes lejanos tapaban las líneas sueltas) */ at(t, a => m7MartillosSK(a, v, L, k)); if (L < .3 && k % 2) at(t + P / 2, a => m7MartillosSK(a, .35, L + .2, k + 500)); }); }
/* LA LAVA Y EL FUEGO (el fondo de todo el capítulo): glops lejos en la cornisa y en la pasarela, el chisporroteo a ras de suelo; colgando, la lava cerca y que respira */
function m7FondoSK(E, at) { const G = SKGUA, R = SKRUE;
  m7LavaAmbSK(at, SKTPD.A, G.baja, .6, 1, { n: .35 }); m7LavaAmbSK(at, G.sube, R.silencio, .8, 2, { n: .5 }); m7LavaAmbSK(at, R.crac, SKTAR.END, .7, 4, { n: .4 });
  m7LavaAmbSK(at, R.silencio, R.crac, 1.1, 3, { n: .8, respira: 1, dest: () => sonBusSK('sfxSala') });
  for (let t = G.baja, k = 0; t < G.sube - 1; t += 3, k++) { const kk = k; at(t, a => m7ChisporroteoSK(a, 3, .5, kk + 20, sonBusSK('sfxSala'))); } }
/* GRÍMR: su piedra medio segundo antes de cada línea (como siempre); en la caída, flojita */
function m7GrimrSK(E, at) { sonGrimrTodoSK(E, at, d => d.t >= SKCAI.A && d.t < SKCAI.END ? .45 : null); }
/* 1 · TRES PAGAS Y UNA DISCULPA: la cornisa (martillos lejos), Ganga a lata, Brann se gira (su la1), el cuaderno, la bolsa (monedas de verdad), los ojos en lo
   oscuro, los trasgos que se le echan encima, el ogro, LA COMPAÑÍA QUE SUENA A CASA (de encima a tarros), los tarros vacíos que silban, dos compases del vals de
   la Recolectora en «etiqueta» y, cuando SKI se queda callado, el cuerno de Hvítmark, lejos, una frase */
function m7TpdSK(E, at) { const T = SKTPD, X = SON_SK.SKTPD;
  at(X.desenvaina, a => m7DesenvainaSK(a, 1, false)); at(X.gira, a => m7BrannSK(a, 'gira', .9));
  at(X.cuaderno, a => m7CuadernoSK(a, 1)); X.paginas.forEach((t, k) => at(t, a => paperFlip(a, .8 - .1 * k))); at(X.linea, a => tone(2093, a, .08, .01, 'sine', null, sonBusSK('sfx'), .002));
  at(X.saca, a => cloth(a, .3, .6)); at(X.bolsa, a => m7BolsaSK(a, 1, 1)); X.pesa.forEach((t, k) => at(t, a => m7MonedasSK(a, .8, 5, k + 3)));
  at(X.ojos, a => sonConBusSK('sala', () => sonCuerdasSK([38, 39], a, T.esski - X.ojos, .45, { atk: 1.2, rel: .3, f: 600, trem: 7 })));
  X.salen.forEach((t, k) => at(t, a => { m7PasoHierroSK(a, .3, k + 20, (k - 1) * .6); cloth(a + .05, .15, .3); })); X.copias.forEach((t, k) => at(t, a => paperFlip(a, .6)));
  at(X.encima, a => m7TrasgosSK(a, 1.6, 1, 'celebra', 1)); at(X.ogro, a => m7OgroSK(a, 1, 'alegria')); at(X.abrazo, a => { cloth(a, .4, .7); m7PasoHierroSK(a + .1, .4, 3); });
  const W = X.casa, nC = Math.max(4, Math.floor((T.tarros - W.t0) / W.compas));
  sonTocaSK(E, { ver: 'm7casa', tema: M7_HVIT_SK, t0: W.t0, compas: W.compas, forma: [['A', 0, nC]], mel: m7LibreSK(W.t0, W.compas, .1), v: .85, hasta: T.tarros - .1 });   /* la melodía, solo en los compases sin nadie hablando (con .25 tapaba el «Pim.» de SKI) */
  at(X.tarros, a => m7TarroSK(a, 1, 'vacios')); at(X.etiqueta, a => sonConBusSK('sala', () => { [[74, 0, 2], [77, 2, 1], [81, 3, 3]].forEach(([n, p, d]) => sonCelestaSK(n + 12, a + p * .35, .45, { dur: d * .5 + .6 })); sonTubaLigadaSK(38, a, 1.6, .45, { desde: 37 }); }));
  sonTocaSK(E, { ver: 'm7lejos', tema: M7_HVIT_SK, t0: X.callado, compas: 2 * m7PulsoBaseSK().P, forma: [['A', 0, 2]], v: 1.1, hasta: T.END + .4 }); }
/* 2 · EL ENCARGO: la cornisa y LA FRAGUA ABAJO (el coro de los Tiznes sube, los martillos se acercan, un pedal grave), la compuerta que suda, la rueda; las notas de
   Brann; el cuaderno que se cierra; la lengua de Pliego; LOS MARTILLOS SUENAN ABAJO (y el coro otra vez); la firma y las tres copias */
function m7EncSK(E, at) { const N = SKENC, X = SON_SK.SKENC;
  at(X.fragua, a => sonConBusSK('sala', () => { sonCuerdasSK([26, 38], a, 6, .8, { atk: 2, rel: 2, f: 500 }); sonTimbalSK(38, a + .2, .5); }));
  m7CoroSK(at, X.fragua, N.cierra, { v: .55 }); at(X.compuerta, a => m7CompuertaSK(a, 1)); at(X.rueda, a => m7RuedaSK(a, 1));
  at(N.buenas, a => m7BrannSK(a, 'buenas')); at(N.malas, a => m7BrannSK(a, 'malas')); at(X.cierra - .2, a => m7CuadernoSK(a, 1, true));
  at(X.lengua, a => m7LenguaSK(a, .7, 1));
  m7CoroSK(at, X.martillos, X.martillos + 1.6, { v: .55, k0: 4 }); m7CoroSK(at, N.firma, N.END, { v: .5, k0: 5 });   /* calla mientras SKI dice «Si cobro, cumplo» */ at(X.firma[0], a => m7BoliSK(a, X.firma[1] - X.firma[0], 1, 0, true)); X.copias.forEach((t, k) => at(t, a => { m7BoliSK(a, .55, .8, 0, true); paperFlip(a + .6, .5); })); }
/* 3 · LA GUARDIA: casi nada. La zanfona lejos (dos frases), Brusca se come un mandil, SKI baja entre yunques (los martillos, cerca, y el coro de los Tiznes debajo de
   todo), el martillo de Rescoldo que se para en el aire, ¡clonc! (lata), el fuego, el viejo forja (su martillo con chispas, el fuelle de Chispa), el martillito,
   el pozo y las paladas, el silencio del fuelle, el vapor de la pila y LA NOTA DE GANGA; los martillos vuelven; la subida en silencio (pasos en hierro), la
   tercera marca y la boca del cráter que se pone azul (un armónico que no se va) */
function m7GuaSK(E, at) { const G = SKGUA, X = SON_SK.SKGUA, P = m7PulsoBaseSK().P;
  for (const W of [X.lejos1, X.lejos2]) sonTocaSK(E, { ver: 'm7lejos', tema: M7_HVIT_SK, t0: W.t0, compas: W.compas, forma: [['A', 0, W.n]], mel: m7LibreSK(W.t0, W.compas, .3), v: 1 });
  { const du = Math.max(.6, X.mandil[1] - X.mandil[0]); for (let t = X.mandil[0], k = 0; t < X.mandil[0] + du; t += .32, k++) { const kk = k; at(t, a => sonMasticaSK(a, 1.1, kk + 40)); } }
  m7CoroSK(at, G.baja + .5, G.fuelle - .2, { v: .35 });
  for (const [a0, a1] of X.rescoldo) m7GolpesSK(a0, a1).forEach((t, k) => { const w = m7HablanSK(t - .1, t + .4) > .3 ? .45 : 1; at(t, a => m7RescoldoSK(a, w, t >= X.fuego)); });
  at(X.clonc, a => m7CloncSK(a, 1.2)); at(X.clonc + .1, a => sonRuidoSK(a, .42, { type: 'bandpass', f: 2600, f2: 4200, q: 5, vol: .02, vol2: .035, atk: .04, rel: .05, dest: sonBusSK('sfxSala') })); at(X.clonc + .55, a => m7CloncSK(a, .7));   /* la uña baja por la hoja y vuelve a sonar a lata */
  at(G.toca + .45, a => sonEterSK(a, .7, .16));   /* el dedo de Pim en el brazo negro */ at(X.fuego, a => m7FuegoSK(a, 1)); at(X.martillito, a => { m7MartillitoSK(a, 1); m7MartillitoSK(a + .35, .7); });
  m7GolpesSK(X.fuelle[0], X.fuelle[1]).filter((t, k) => k % 2 === 0).forEach(t => { const w = t >= G.fuelle ? 1.3 : m7HablanSK(t, t + 1.3) > .3 ? .5 : .8; at(t, a => m7FuelleSK(a, 2 * P * .95, w)); });
  at(X.pozo[0], a => m7PozoSK(a, X.pozo[1] - X.pozo[0], .8, 1)); X.paladas.forEach((t, k) => at(t, a => m7PaladaSK(a, .9, k)));
  at(X.tiembla, a => sonBrilloEterSK(a, .15, sonBusSK('sfx')));
  at(X.agua, a => m7VaporSK(a, 1.9, 1)); at(X.nota, a => m7NotaGangaSK(a, 1.1, 9));
  X.pasos.forEach((t, k) => at(t, a => m7PasoHierroSK(a, .6, k, .1)));
  at(X.tercera, a => { m7LavaSK(a, .5, 2, sonBusSK('sfx')); tone(1568, a + .1, .4, .006, 'sine', null, sonBusSK('sfx'), .01); });
  at(X.azul, a => sonConBusSK('sala', () => { sonCuerdasSK([86, 93], a, G.END - X.azul + 1, .25, { atk: 1.4, rel: 1.2, f: 5000, vib: 3 }); })); }
/* 4 · QUE NADIE LA TOQUE: el cuerno de la Compañía, la fila que sube (pasos y marcos a compás), las copias, el cuaderno, Brann; las risas; EL TEMA DE SKI ENTERO
   (con un golpe por truco: la persecución y el montón, la olla, los números, el dominó, el mazazo y el bong de volver); el abrazo del ogro y LA NOTA (no se dobla);
   las manos que zumban; las cuentas; el cañón (la lona, el redoble, el blanco, el disparo); el hierro que se parte y cede, y abajo, tarde, la lava. SILENCIO hasta
   el crac (solo la lava, la espada que cae sonando su nota, el resbalón, tssss). El éter. La palanca. EL ALBA: el rayo y la campana; los martillos vuelven */
function m7RueSK(E, at) { const R = SKRUE, X = SON_SK.SKRUE, P = m7PulsoBaseSK().P, W = X.tema;
  at(X.cuerno, a => { sonCuernoSK(45, a, .7, 1); sonCuernoSK(50, a + .85, 1.3, 1.1); });
  m7GolpesSK(X.fila[0], X.fila[1] + .01).forEach((t, k) => at(t, a => { sonConBusSK('mus', () => sonMarcoSK(a, k % 2 ? .5 : .8)); for (let j = 0; j < 3; j++) m7PasoHierroSK(a + j * P / 3, .5, k * 3 + j, (j - 1) * .5); }));
  X.copias.forEach((t, k) => at(t, a => paperFlip(a, .8))); at(X.cierra - .2, a => m7CuadernoSK(a, 1.1, true));
  at(R.malas, a => m7BrannSK(a, 'malas')); at(R.buenas, a => m7BrannSK(a, 'buenas'));
  at(X.risas, a => { m7TrasgosSK(a, 1.6, 1, 'risas', 2); cloth(a + .8, .3, .6); });
  sonTocaSK(E, { ver: 'm7fragua', t0: W.t0, compas: W.compas, forma: [['A', 0, 8], ['B', 0, 8]], ganga: true, v: .95, hasta: W.fin + 1.2 });
  at(X.corre[0], a => m7TrasgosSK(a, X.corre[1] - X.corre[0], 1, 'persigue', 3));
  at(X.frena, a => { tone(1400, a - .2, .25, .02, 'sawtooth', 900, sonBusSK('sfx'), .02); m7TrasgosSK(a + .1, 1, 1, 'amontona', 4); });
  at(X.olla - .5, a => noiseHit(a, .3, { type: 'bandpass', f: 900, f2: 2600, q: 1, vol: .06, atk: .2, dest: sonBusSK('sfx') })); at(X.olla, a => m7OllaSK(a, 1));
  X.numeros.forEach((t, k) => at(t, a => m7LenguaSK(a, .7, k + 2))); at(X.empuja, a => tone(900, a, .05, .02, 'triangle', 700, sonBusSK('sfx'), .002));
  X.domino.forEach((t, k) => at(t, a => m7ClacTrasgoSK(a, .8 + .04 * k, k)));
  at(X.mazazo, a => { m7MazoSK(a, 1); [[1, 1, 1.4], [1.47, .5, .9], [2.09, .3, .6]].forEach(([m, w, du]) => tone(98 * m, a, du, .06 * w, 'sine', 98 * m * .996, sonBusSK('sfxSala'), .002)); });   /* ¡BONG! (el mazo en la olla calada) */ at(X.suelo, a => { thump(a, .6, 80); noiseHit(a, .05, { type: 'bandpass', f: 1400, q: 2, vol: .08, dest: sonBusSK('sfxSala') }); }); at(X.vuelve, a => m7BongSK(a, 1));
  /* el del mazo (54_pelea.js): viene corriendo y gritando, Ganga lo para (la nota, corta) y le corta el mango (¡tac!); la cabeza del mazo cae lejos */
  { const K = RUE_K_SK; at(K.para - .7, a => { m7TrasgosSK(a, .7, .8, 'persigue', 7); for (let j = 0; j < 4; j++) m7PasoHierroSK(a + j * .16, .5, j, -.5 + j * .1); });
    at(K.para, a => { thump(a, .6, 85); m7NotaGangaSK(a, .6, 9); }); at(K.corta, a => { m7ClacTrasgoSK(a, .9, 3); noiseHit(a, .06, { type: 'bandpass', f: 2400, q: 1.2, vol: .12, dest: sonBusSK('sfxSala') }); }); at(K.corta + .6, a => m7HierroSK(a, .35, 'impacto')); }
  X.golpes.forEach(([t, w]) => at(t, a => sonConBusSK('epica', () => { sonTimbalSK(38, a, .6 * w); sonMetalesSK([50, 57, 62], a, .3, .6 * w, { sfz: true }); })));
  /* después del tema: los marcos de la Compañía, quietos, hasta el abrazo; el abrazo aprieta (cuerdas que se cierran) y LA NOTA, con el re mayor */
  m7GolpesSK(W.fin + 1.2, X.agarra).forEach((t, k) => at(t, a => sonConBusSK('mus', () => sonMarcoSK(a, k % 2 ? .3 : .5))));
  at(X.agarra, a => { m7OgroSK(a, 1, 'aprieta'); sonConBusSK('sala', () => sonCuerdasSK([50, 51, 56], a, X.nodobla - X.agarra, .6, { atk: X.nodobla - X.agarra, rel: .05, f: 1400, trem: 9 })); });
  at(X.nodobla, a => { m7NotaGangaSK(a, 1.1, 8); sonConBusSK('epica', () => { sonMetalesSK([50, 57, 62, 66], a + .05, 1.6, .7, { brillo: 2200 }); sonTimbalSK(50, a, .6); }); });
  at(X.zumban, a => m7ZumbanSK(a, 1.6, 1)); at(X.aterriza, a => { thump(a, .5, 95); cloth(a, .2, .4); }); X.cuentas.forEach((t, k) => at(t, a => sonConBusSK('mus', () => sonPizzSK([62, 64, 65, 67, 69][k % 5], a, .5, .15)))); at(X.dedo, a => sonConBusSK('mus', () => sonPizzSK(74, a, .8, .3)));
  at(R.artilleria, a => sonConBusSK('mus', () => { sonTubaSK(33, a, 1.2, .8); sonMetalesSK([33, 45], a, 1.1, .5, { brillo: 900 }); }));
  at(X.canon, a => { m7CanonSK(a, 1, 'lona'); sonConBusSK('mus', () => sonRedobleSK(a + 1, X.disparo - X.canon - 1.2, .05, .55)); });
  at(X.blanco, a => sonConBusSK('epica', () => sonMetalesSK([50, 51, 56], a, .5, .8, { sfz: true, brillo: 2400 })));
  at(R.barato, a => m7CanonSK(a, .8, 'mecha', Math.max(.5, X.disparo - R.barato - .05)));
  at(X.disparo, a => m7CanonSK(a, 1, 'disparo')); at(X.parte, a => m7HierroSK(a, 1, 'parte')); at(X.cede, a => m7HierroSK(a, 1, 'cede'));
  at(X.cuelga, a => sonConBusSK('sala', () => sonCuerdasSK([38], a, R.silencio - X.cuelga, .6, { atk: .4, rel: .05, f: 500 })));
  at(X.impacto, a => m7HierroSK(a, .8, 'impacto'));
  /* el silencio: solo lo imprescindible */
  at(X.suelta, a => { noiseHit(a, .03, { type: 'bandpass', f: 1800, q: 1.5, vol: .12, dest: sonBusSK('sfxSala') }); m7NotaGangaSK(a, .55, 6); m7NotaGangaSK(a + .32, .2, 3); });
  at(X.manos, a => cloth(a, .25, .5)); at(X.resbala[0], a => sonRuidoSK(a, Math.max(.4, X.resbala[1] - X.resbala[0]), { type: 'bandpass', f: 700, f2: 1500, q: 1.2, vol: .03, vol2: .06, atk: .2, rel: .2, dest: sonBusSK('sfxSala') }));
  at(X.apoya[0], a => m7TsssSK(a, X.apoya[1] - X.apoya[0], 1)); at(X.crac, a => m7CracSK(a, 1)); at(X.crac + .25, a => sonEterSK(a, .9, .5)); at(X.eter, a => sonEterSK(a, 2.6, .2));   /* el éter brota con el crac y se queda debajo de Grímr («Pierna derecha…») */
  at(X.palanca[0], a => { m7OgroSK(a, .35, 'aprieta'); sonConBusSK('sala', () => sonCuerdasSK([38, 45], a, R.alba - X.palanca[0] + .3, .55, { atk: R.alba - X.palanca[0], rel: .3, f: 900 })); });
  X.caen.forEach((t, k) => at(t, a => { thump(a, .7 - .2 * k, 75); m7PasoHierroSK(a, .6, k + 9); }));
  /* EL ALBA */
  { const du = Math.max(2.5, R.albavoz - X.alba - .1); at(X.alba, a => sonConBusSK('sala', () => { sonCuerdasSK([74, 78, 81, 86], a, du, .7, { atk: 1.8, rel: 1.6, f: 4200 }); sonArpaGlisSK(62, 98, a + .2, 1.4, .45); sonCoroSK(M7_ALBA_SK, a + .4, du - .4, .55, { voc: 'oo', a: 'aa', atk: 2, rel: 1.4 }); })); }   /* el rayo; se aparta cuando hablan */
  at(X.campana, a => m7CampanaSK(a, .9));
  m7CoroSK(at, X.campana + .3, R.END + 2.5, { v: .22, voc: 'oo' }); }
/* 5 · CONTABILIDAD: Brann resopla, la pierna que humea, el cuaderno, sus dos notas, la paga, la página; el casco en tres tiempos; LO SIENTO: nada; luego la Compañía
   muy bajo; la firma del recibo; ¡blup!, la caravana y EL VALS DE LA RECOLECTORA con su rueda de carro; Pliego se desmaya; el tarro y el lápiz */
function m7CueSK(E, at) { const C = SKCUE, X = SON_SK.SKCUE, W = X.vals, Q = X.compania;
  at(X.resopla, a => m7ResoplaSK(a, 1, 3)); at(X.mirapierna, a => sonRuidoSK(a, 2, { type: 'highpass', f: 3200, vol: .015, vol2: .005, atk: .3, rel: 1, dest: sonBusSK('sfx') }));
  at(X.abre, a => m7CuadernoSK(a, 1)); at(C.malas, a => m7BrannSK(a, 'malas')); at(C.buenas, a => m7BrannSK(a, 'buenas'));
  at(X.paga, a => m7BolsaSK(a, 1, 2)); at(X.pagina, a => m7PaginasSK(a, 3, .7, .3)); at(X.levanta, a => { creak(a, .8); cloth(a + .1, .4, .5); });
  X.casco.forEach((t, k) => at(t, a => m7CascoSK(a, 1, k)));
  sonTocaSK(E, { ver: 'm7casa', tema: M7_HVIT_SK, t0: Q.t0, compas: Q.compas, forma: [['A', 0, Math.max(2, Math.floor((X.blup - Q.t0) / Q.compas))]], mel: m7LibreSK(Q.t0, Q.compas, .3), v: .4, hasta: X.blup - .1 });
  at(X.firma[0], a => m7BoliSK(a, X.firma[1] - X.firma[0], 1, 0, true));
  at(X.blup, a => { m7BlupSK(a, 1); m7TarroSK(a + .3, .5, 'cristal', 3); m7RuedaCarroSK(a + .5, .8, 1); m7RuedaCarroSK(a + .9, .6, 2); });
  m7ValsSK(E, at, W.t0, W.compas, W.n, { nivel: (b) => b < 2 ? 1 : null, hasta: C.END + .2 });
  at(X.chistera, a => { cloth(a, .25, .5); sonFrascosSK(a + .15, .6, 2, 1); }); at(X.asoma, a => sonBabosaSK(a, 1.6, .6, { s: 1 }));
  at(X.gira[0], a => sonBabosaSK(a, X.gira[1] - X.gira[0], .5, { s: 2 })); at(X.desmayo, a => { thump(a, .5, 110); m7VozTrasgoSK(a - .2, .3, 5, 'oh'); });
  at(X.pasa, a => sonBabosaSK(a, 1.4, .4, { s: 3 })); at(X.tarro[0], a => { cloth(a, .2, .4); sonFrascosSK(a + .1, .5, 2, 4); }); at(X.tarro[1], a => m7TarroSK(a, .7, 'cristal', 4));
  at(X.lapiz[0], a => m7BoliSK(a, X.lapiz[1] - X.lapiz[0], .9, 3)); }
/* 6 · EL TARRO DE VUELTA: los trasgos en los tarros (cristal, roscas, golpecitos), el ogro en dos, las paladas, el martillito; EL MOTIVO DE HVÍTMARK en el cuerno, con
   viento (de tapa a brilla, donde se corta en seco); las bolsas al hombro; Ganga suena sola, bajito; el pie en el tarro; la piedra brilla; la mano que se escurre;
   Brusca salta; el viento por el agujero; los martillos, lejos, otra vez; Brann apunta */
function m7TarSK(E, at) { const A = SKTAR, X = SON_SK.SKTAR, H = X.hvit;
  X.tarros.forEach((t, k) => at(t, a => { m7TarroSK(a, X.tarros.length > 4 ? .55 : .8, 'cristal', k); if (k % 3 === 0 || X.tarros.length <= 4) { m7TarroSK(a + .25, .6, 'dentro', k); m7TarroSK(a + .45, .7, 'rosca', k); } }));
  X.ogro.forEach((t, k) => at(t, a => { m7TarroSK(a, 1.1, 'cristal', k + 5); if (k === X.ogro.length - 1) m7OgroSK(a + .1, .5, 'tarro'); }));
  X.paladas.forEach((t, k) => at(t, a => m7PaladaSK(a, .8, k + 4))); at(X.martillito, a => { m7MartillitoSK(a, 1); m7VozTrasgoSK(a + .35, .4, 9, 'oh'); });
  at(X.tapa, a => m7TarroSK(a, .5, 'rosca', 9));
  sonTocaSK(E, { ver: 'm7hvit', tema: M7_HVIT_SK, t0: H.t0, compas: H.compas, forma: [['A', 0, 4], ['A', 0, 4]], mel: m7LibreSK(H.t0, H.compas, .3), v: 1, hasta: X.brilla });
  at(X.bolsas, a => { m7MonedasSK(a, .8, 7, 6); cloth(a, .3, .5); }); at(X.ganga, a => m7NotaGangaSK(a, .45, 7));
  at(X.pie, a => m7TarroSK(a, .6, 'cristal', 11)); at(X.negro, a => sonEterSK(a, 1.2, .3, { corto: true })); at(X.brilla, a => m7BrillaSK(a, 1.8, 1));
  at(X.cede, a => { creak(a, .6); noiseHit(a, .3, { type: 'lowpass', f: 500, brown: true, vol: .08, atk: .05, dest: sonBusSK('sfxSala') }); }); at(X.agarra, a => cloth(a, .2, .6)); at(X.escurre, a => m7EscurreSK(a, 1)); at(X.cae, a => sonCaeVacioSK(a, 1.6, .5));
  at(X.salta, a => sonBalidoSK(a, .7, .7)); at(X.agujero, a => m7AgujeroSK(a, A.END - X.agujero, 1)); at(X.apunta[0], a => m7BoliSK(a, X.apunta[1] - X.apunta[0], .8, 5)); }
/* 7 · LA CAÍDA: sin música. Solo aire (un hilo que cae y el aire del lecho); el mucho rato, casi nada; el corte seco al almacén, el aterrizaje (los tres) y Brusca que
   masca (callada cuando alguien habla). El timbre del mostrador solo se ve: no suena (es el chiste del capítulo 8) */
function m7CaiSK(E, at) { const Z = SKCAI, X = SON_SK.SKCAI;
  at(X.cae, a => sonCaeVacioSK(a, 3, .6)); at(X.cae + 3, a => sonRuidoSK(a, Z.rato - X.cae - 3, { type: 'bandpass', f: 500, f2: 380, q: .7, vol: .012, vol2: .008, atk: 1, rel: 2, dest: sonBusSK('sfx') }));
  at(Z.siguiente, a => sonRuidoSK(a, Z.aterrizan - Z.siguiente, { type: 'bandpass', f: 380, f2: 900, q: .7, vol: .006, vol2: .02, atk: Z.aterrizan - Z.siguiente - .3, rel: .2, dest: sonBusSK('sfx') }));
  X.aterrizan.forEach((t, k) => at(t, a => sonAterrizaSK(a, 1 - .25 * k))); at(X.tapa, a => cloth(a, .2, .4));
  for (let t = X.masca[0], k = 0; t < X.masca[1] - .3; t += .34 + .1 * hsh(k, 1331), k++) { if (m7HablanSK(t, t + .3) > .3) continue; const kk = k; at(t, a => sonMasticaSK(a, .55, kk + 60)); } }
/* 8 · SE ANOTA: la losa, Grímr (ÉTER: 17 % · Se anota) y, tras el silencio, los créditos (el tema en folk, como siempre) */
function m7FinSK(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); at(X.talla[0], a => sonRuidoSK(a, X.talla[1] - X.talla[0], { type: 'bandpass', f: 2400, f2: 1600, q: 1.4, vol: .025, vol2: .01, atk: .1, rel: .3, dest: sonBusSK('sfx') })); if (!M7_OPC_SK.creditosMudos) sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, m7TiemposSK()); } catch (e) { console.warn('sonido · tiempos', e); }
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', m7GrimrSK); parte('los martillos', m7MartillosTodoSK); parte('el fondo', m7FondoSK);
  parte('SKTPD', m7TpdSK); parte('SKENC', m7EncSK); parte('SKGUA', m7GuaSK); parte('SKRUE', m7RueSK); parte('SKCUE', m7CueSK); parte('SKTAR', m7TarSK); parte('SKCAI', m7CaiSK); parte('SKFIN', m7FinSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL AGACHE ===================================================================== */
/* la mezcla del capítulo: los lechos por sitio (la lava, lo hondo del volcán, la sala de piedra, el aire del cráter a rachas, el fuego), el agache, el recorte por
   escena (antes del compresor) y la ganancia tras él (post) */
const MEZCLA7_SK = { vol: 3.0, voz: 1.5,
  amb: { lava: { pasarela: .012, colgando: .032, alba: .01, borde: .006, cornisa: .004, suelo: .004 }, hondo: { cornisa: .012, borde: .014, pasarela: .01, colgando: .012, suelo: .012, alba: .008, caida: .004, almacen: .01 },
    room: { suelo: .01, almacen: .011, fin: .007, cornisa: .005 }, aire: { cornisa: .002, pasarela: .003, alba: .004, caida: .009 }, fuego: { suelo: .004, cornisa: .0015, borde: .002 } },
  racha: ['aire'],
  agache: { def: .3, grimr: .16, quien: { recolectora: .32 }, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKTPD: 1.7, SKENC: 1.7, SKGUA: 2.15, SKRUE: 1.5, SKCUE: 1.7, SKTAR: 1.6, SKCAI: 2.8, SKFIN: 1 },
  post: { SKCAI: 1.25 } };
function filmAudioInitSK() { sonMasterSK(MEZCLA7_SK);
  auBed('lava', AU.brown, 'lowpass', 140, .8); auBed('hondo', AU.brown, 'lowpass', 90, .7); auBed('room', AU.brown, 'lowpass', 260, .5); auBed('aire', AU.white, 'bandpass', 700, .4); auBed('fuego', AU.white, 'bandpass', 1500, .4); }
/* EL REALCE (integración): la cola del alba (de la palanca al final de SKRUE) se quedaba en −17 LUFS; se sube tras el compresor, solo ahí */
function m7RealceSK(t) { const R = SKRUE; return t >= R.planta - .6 && t < R.END ? 1.45 : 1; }
function filmBedsSK(t, n) { const r = sonMezclaSK(t, n, SON_SK, MEZCLA7_SK), M = MUS_SK, k = m7RealceSK(t);
  if (r && k !== 1 && M.post && !M.solo) M.post.gain.setTargetAtTime((MEZCLA7_SK.post[sonEscenaSK(t)] ?? 1) * k, n, .3);
  if (r && r.ha && !r.mudo && t >= SKGUA.A && t < SKGUA.baja && M.A) M.A.duck.gain.setTargetAtTime(.32, n, .1);   /* la guardia de noche: el lecho (lava, lo hondo, el aire) tapaba a Pim («¿Duele?»); bajo la voz, más abajo */
  return r; }
