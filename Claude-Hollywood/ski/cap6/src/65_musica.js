/* =====================================================================
   SKI · CAPÍTULO 6 «PAGA DOBLE» · LA MÚSICA Y EL SONIDO · agente C6
   Lo común (el máster, el agache, los buses, la partitura en texto, los instrumentos, el tema de SKI, Grímr, el éter, el túnel, la losa y los
   créditos) está en ../../src/30_musica.js, que este capítulo NO toca. Aquí, todo lo de la Casa (m6…SK): los sonidos, las músicas, los tiempos
   (SON_SK) y la partitura escena a escena. Da filmEventsSK(), filmAudioInitSK() y filmBedsSK(t, n) a 99_pelicula.js.
   LA CASA ES UNA CAJA DE MÚSICA: todo el capítulo suena a peine metálico (m6PuaSK: una púa de la caja, sobre sonCajitaSK) y, debajo, el TIC del
     engranaje (m6TicsSK: tic, tac… al ritmo de la cuerda; dentro del tabique se oye más y con eco, porque ahí está el mecanismo).
   EL VALS DE LA CASA (M6_CASA_SK) tiene dos mitades, una de cada bando, y no se oyen juntas hasta que la casa tiene cuerda:
     · A, LA MARCHA DEL REGIMIENTO (6/8, a dos; re mayor, de corneta): | re5·3 la4·3 | re5·2 mi5·1 fa#5·3 | mi5·2 re5·1 do#5·2 si4·1 | la4·6 | si4·3 sol5·3 |
       fa#5·2 mi5·1 re5·3 | mi5·2 la4·1 do#5·2 mi5·1 | re5·6 |  (D | D | A | A | G | D | A7 | D). Tambor de hojalata, corneta de juguete y la caja.
     · B, EL MINUÉ DE LA CORTE (3/4): | fa#5·2 sol5·2 la5·2 | si5·4 la5·2 | sol5·2 fa#5·2 mi5·2 | fa#5·4 re5·2 | mi5·2 fa#5·2 sol5·2 | la5·2 sol5·2 fa#5·2 |
       mi5·4 do#5·2 | re5·6 |  (D | G | A | D | A7 | D | A7 | D). Celesta, cucharillas y tazas, y la caja.
     · Am: A en menor, para el tabique (la casa por dentro, en grave, con eco).
     · EL VALS ENTERO (M6_VER_SK.vals: A y B seguidas, con todo: caja, tambor, celesta, pizzicato y cucharilla) solo suena con la cuerda general (SKREL.musica).
   LA CUERDA (cuerdaSK(t), 05_base.js) ES EL RELOJ DE LA MÚSICA: cada música va sobre una rejilla de corcheas (m6RejSK) que se estira cuando baja la cuerda
     (m6FacSK: el tempo, de 1 a 0,48) y su tono baja (m6CaeSK: hasta 1,3 semitonos sin cuerda). Cada vez que un juguete se para (SKREG.undosP, SKREG.sepaP,
     SKENR.desmayo, SKREL.rindaseP, rompP, rompasP) LA MÚSICA DA UN TIRÓN: hipa (MUS_SK.paron, 0,3 s), se atrasa (la rejilla mete una pausa) y suena la llave
     que se para (m6ParaSK). EN SKREL.paran SE PARA DEL TODO: el disco que se para (m6DiscoParaSK, lo que dura `paran`) y, de SKREL.silencio a SKREL.irnos,
     NADA: ni música, ni tic, ni ambiente (mudo con ambiente 0). Sin cuerda no vuelve el tic hasta SKREL.musica.
   LO QUE SUENA DÓNDE (el detalle, encima de cada función de escena): GRA la lana, la canica, la caja que despierta, el clic de la lámpara · REG el tambor
     lejos, la marcha a cámara lenta, la tropa, el Coronel (hojalata, el traqueteo) · COR el montaplatos (polea, cuerda, botón), los escalones que suben como
     notas, el Tentetieso (bong que vuelve y cabezazo), EL MINUÉ y, en la conversación seria, casi nada: una púa suelta de vez en cuando; los toc (lleno, éter,
     hueca) · ENR marcha y minué a doble velocidad, alternando con cada viaje de viajesSK() (abajo marcha, arriba minué), cada vez más cortos; se cortan en
     seco en los errores · ROD el rastro, el pasillo, la corriente y el contrabajo del Ratón (re–mi♭) · TES el tema en grave con eco, la respiración del Ratón
     (tabRespiraSK) y sus bigotes (contrabajo con arco), el CLAC con eco de pared, la persecución, el crac y el éter, los botones · REL los dos ejércitos (la
     marcha a la izquierda, el minué a la derecha, cada vez más lentos), EL PARÓN, tres palabras por vuelta (tres notas y la llave que se para), la placa, el
     ariete, tres vueltas de llave (cada una un escalón) y EL VALS ENTERO · COB el vals sigue bajo la paga, los sacos, el suelo que brilla, el clic del ojo de
     la Durmiente y la lluvia de botones · SAL el vals de lejos en el almacén, CORTADO por los martillos sobre yunque (a compás: los de la forja de E4) y el
     tema de la Compañía Gris (HVÍTMARK, capítulo 1: zanfona, marcos, chien y voces) · FIN la losa, un martillazo muy lejos y los créditos.
   LOS INSTANTES FINOS: los publican las escenas (abaTiemposSK, corTiemposSK, enrTiemposSK, tesTiemposSK, relTiemposSK… cualquier <prefijo>TiemposSK()) como
     {SKGRA: {clave: segundo…}…}; se leen con guarda (m6TiemposSK); lo que falte sale de las marcas de 07_dialogos.js. La lista de claves, en m6TiemposSK.
   NADA DE ESTO SE HA ESCUCHADO: está medido (pruebas/audio.js: LUFS por escena, picos y la voz frente al resto), no oído.
   ===================================================================== */
/* ===================================================================== LA CUERDA Y LA REJILLA ===================================================================== */
function m6CuerdaSK(t) { return typeof cuerdaSK === 'function' ? clamp(cuerdaSK(t)) : 1; }
function m6FacSK(t) { return .48 + .52 * m6CuerdaSK(t); }                       /* el tempo (1 con cuerda) */
function m6CaeSK(t) { return 1.3 * Math.pow(1 - m6CuerdaSK(t), 1.4); }          /* lo que baja el tono, en semitonos */
/* las corcheas de t0 a t1 (y una más): cada una dura e8 / fac(t); al pasar por un tirón, una pausa (o.pausa) */
function m6RejSK(t0, t1, e8, o = {}) { const G = [], fac = o.fac || m6FacSK, T = (o.tirones || []).filter(x => x > t0).sort((a, b) => a - b); let t = t0, k = 0;
  while (t < t1 && G.length < 6000) { G.push(t); let dt = e8 / Math.max(.25, fac(t)); while (k < T.length && T[k] < t) k++; if (k < T.length && T[k] < t + dt) { dt += o.pausa ?? .45; k++; } t += dt; }
  G.push(t); return G; }
/* a quién se oye entre t0 y t1 (0…1; f filtra las líneas; DLG y DLG2) */
function m6HablanSK(t0, t1, f) { let s = 0; for (const L of [DLG, typeof DLG2 !== 'undefined' ? DLG2 : []]) for (const d of L) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
/* lo que suena bajo una voz cede: 1 sin nadie, `k` si alguien habla en [t − 0,1, t + 0,15] */
function m6CedeSK(t, k = .3) { return m6HablanSK(t - .1, t + .15) > .05 ? k : 1; }
/* un destino que CEDE bajo las voces (integración): una ganancia hacia d que baja a k mientras alguien habla entre t y t + du (a = el instante de t en el
   contexto; f filtra las líneas). Para los sonidos largos (un tono tenso, un arrastre) que, si no, atraviesan una línea bajita */
function m6BajoVozSK(d, a, t, du, k = .2, f) { const g = AU.ac.createGain(), W = []; g.gain.setValueAtTime(1, a); g.connect(d);
  for (const L of [DLG, typeof DLG2 !== 'undefined' ? DLG2 : []]) for (const x of L) { if (f && !f(x)) continue; const v0 = x.t - .2, v1 = x.t + (x.tw ?? x.txt.length / 15) + .15; if (v1 > t && v0 < t + du) W.push([v0, v1]); }
  W.sort((p, q) => p[0] - q[0]); const U = []; for (const w of W) { const u = U[U.length - 1]; if (u && w[0] <= u[1] + .3) u[1] = Math.max(u[1], w[1]); else U.push(w.slice()); }
  for (const [v0, v1] of U) { g.gain.setTargetAtTime(k, a + Math.max(0, v0 - t), .06); g.gain.setTargetAtTime(1, a + Math.max(0, v1 - t), .2); } return g; }
/* el nivel de cada compás según quién habla: 2 = todo · 1 = el acompañamiento (o.habla) · 0 = nada (mudos y Grímr) */
function m6NivSK(o = {}) { return (a, z) => { const m = (a + z) / 2; if (((typeof SON_SK !== 'undefined' && SON_SK.mudos) || []).some(([m0, m1]) => m >= m0 && m < m1)) return 0; if (o.calla && o.calla(a, z)) return 0;
  if (m6HablanSK(a, z, d => d.who === 'grimr') > .3) return o.grimr ?? 0; if (o.siempre && o.siempre(a, z)) return 2; return m6HablanSK(a, z) > (o.umbral ?? .3) ? (o.habla ?? 1) : 2; }; }
const m6CadaSK = (t0, t1, p, f = t => t) => { const o = []; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
/* ===================================================================== LA CAJA DE MÚSICA Y SUS INSTRUMENTOS ===================================================================== */
let M6_PAN_SK = null;   /* el destino con panorama de la música en curso (m6TocaSK con o.pan): lo leen los instrumentos de las versiones */
function m6DSK(d) { return d || M6_PAN_SK || sonDestSK(); }
/* una púa del peine (la caja de música): sonCajitaSK, cada púa con su desafinación, y el pellizco del cilindro */
function m6PuaSK(n, at, v = 1, o = {}) { const d = m6DSK(o.dest); while (n > 96) n -= 12;   /* el 4,07 de la púa no pasa de Nyquist */ sonCajitaSK(n, at, v, o.cents ?? (hsh(Math.round(n), 621) - .5) * 26, d); if (n > 70) noiseHit(at, .004, { type: 'highpass', f: 6500, vol: .006 * v, dest: d }); }
/* el TIC del engranaje (k par: tic; impar: tac) */
function m6TicSK(at, v = 1, k = 0) { const d = m6DSK(), p = k % 2 ? .8 : 1; noiseHit(at, .008, { type: 'highpass', f: 4200 * p, vol: .02 * v, dest: d }); tone(2350 * p, at, .02, .006 * v, 'sine', 2200 * p, d, .001); tone(610 * p, at, .03, .008 * v, 'triangle', 480 * p, d, .001); }
/* el tambor de hojalata (de juguete): o.redoble (s: un redoble que crece), o.aro (el canto), o.dest */
function m6TamborJugSK(at, v = 1, o = {}) { const d = m6DSK(o.dest);
  if (o.redoble) { const D = o.redoble, n = Math.max(3, Math.round(D * 26)); for (let k = 0; k < n; k++) noiseHit(at + k * D / n, .035, { type: 'bandpass', f: 2200, q: 1.3, vol: .055 * v * (.35 + .65 * k / n), dest: d }); return; }
  if (o.aro) { noiseHit(at, .012, { type: 'bandpass', f: 3600, q: 3, vol: .05 * v, dest: d }); tone(1310, at, .03, .012 * v, 'triangle', null, d, .001); return; }
  noiseHit(at, .09, { type: 'bandpass', f: 1900, q: .9, vol: .13 * v, dest: d }); noiseHit(at, .025, { type: 'highpass', f: 5200, vol: .035 * v, dest: d }); tone(196, at, .13, .1 * v, 'sine', 140, d, .002); tone(790, at, .06, .022 * v, 'triangle', 700, d, .001); tone(1255, at, .05, .01 * v, 'sine', null, d, .001); }
/* la corneta de juguete: un pulso estrecho por una caja nasal, que llega desde abajo, con vibrato tarde y el soplo */
function m6CornetaSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), D = Math.max(.1, dur), os = ac.createOscillator(), hp = ac.createBiquadFilter(), bp = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), dd = m6DSK(o.dest), pk = .03 * v, fin = at + D + .12;
  oscW(os, 'pulse12'); os.frequency.setValueAtTime(f * .93, at); os.frequency.exponentialRampToValueAtTime(f, at + .045); l.frequency.value = 5.6; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(f * .006, at + Math.min(D, .6)); l.connect(lg); lg.connect(os.frequency);
  hp.type = 'highpass'; hp.frequency.value = 380; bp.type = 'bandpass'; bp.frequency.value = 1450; bp.Q.value = 1.2; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .02); g.gain.setValueAtTime(pk * .8, at + D * .75); g.gain.linearRampToValueAtTime(0, at + D + .05);
  os.connect(hp); hp.connect(bp); bp.connect(g); g.connect(dd); os.start(at); l.start(at); os.stop(fin); l.stop(fin); noiseHit(at, .05, { type: 'bandpass', f: 2600, q: 1, vol: .008 * v, dest: dd }); }
/* el contrabajo con arco (los bigotes del Ratón): dos sierras por un paso bajo, el roce del arco y vibrato; o.trem (Hz), o.marcato (corto y con acento), o.f */
function m6ArcoSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), D = Math.max(.15, dur), mc = !!o.marcato, atk = mc ? .02 : Math.min(o.atk ?? .4, D * .5), rel = mc ? .12 : (o.rel ?? .5), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = m6DSK(o.dest), pk = .045 * v, fin = at + D + rel + .1;
  lp.type = 'lowpass'; lp.frequency.value = o.f ?? (mc ? 1100 : 650); lp.Q.value = .9; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk * (mc ? 1.4 : 1), at + atk); if (mc) g.gain.linearRampToValueAtTime(pk * .6, at + .12); g.gain.setValueAtTime(mc ? pk * .6 : pk, at + D); g.gain.linearRampToValueAtTime(0, at + D + rel);
  let out = g; if (o.trem) { const am = ac.createGain(), tl = ac.createOscillator(), tg = ac.createGain(); am.gain.value = .55; tl.frequency.value = o.trem; tg.gain.value = .45; tl.connect(tg); tg.connect(am.gain); tl.start(at); tl.stop(fin); g.connect(am); out = am; } out.connect(dd); lp.connect(g);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(mc ? 2 : 9, at + D); vib.connect(vg); vib.start(at); vib.stop(fin);
  for (const dt of [-6, 5]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = f; os.detune.value = dt; vg.connect(os.detune); os.connect(lp); os.start(at); os.stop(fin); }
  sonRuidoSK(at, D + rel * .5, { type: 'bandpass', f: Math.min(4000, f * 7), q: 2, vol: .006 * v, atk, rel, dest: dd }); }
/* porcelana (un toque), la cucharilla contra la taza (o.n toques) */
function m6PorcelanaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfxSala'), o.pan || 0), k = 1 + .08 * (hsh(s, 781) - .5), f = (o.f ?? 2350) * k; noiseHit(at, .006, { type: 'highpass', f: 5000, vol: .05 * v, dest: d });
  [[1, 1, .28], [2.32, .5, .16], [3.9, .22, .09]].forEach(([m, a, du]) => { const ff = f * m; if (ff < 9500) tone(ff, at, du * (o.dur ?? 1), .03 * v * a, 'sine', ff * .998, d, .001); }); }
function m6CucharillaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(m6DSK(o.dest), o.pan ?? .2), k = 1 + .05 * (hsh(s, 783) - .5);
  for (let i = 0; i < (o.n ?? 1); i++) { const a = at + i * .09, f = 3150 * k * (i % 2 ? 1.06 : 1); tone(f, a, .2, .016 * v * (1 - i * .2), 'sine', f * .999, d, .001); tone(f * 2.71, a, .06, .005 * v, 'sine', null, d, .001); noiseHit(a, .005, { type: 'highpass', f: 6000, vol: .016 * v, dest: d }); } }
/* ===================================================================== LOS SONIDOS DE LA CASA ===================================================================== */
/* LA LLAVE QUE SE PARA: los últimos dientes de la carraca, cada vez más separados, el golpe sordo del muelle y un temblor que se apaga (o.dest) */
function m6ParaSK(at, v = 1, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfx'), o.pan || 0), q = o.k ?? 1; let a = at;   /* o.k: más deprisa (< 1) */
  [.06, .09, .14, .21, .3].forEach((g, k) => { noiseHit(a, .01, { type: 'bandpass', f: 2700 - 160 * k, q: 3, vol: .06 * v * (1 - k * .13), dest: d }); tone(1180 - 90 * k, a, .02, .012 * v, 'triangle', null, d, .001); a += g * q; });
  tone(140, a, .14, .1 * v, 'sine', 90, d, .002); noiseHit(a, .05, { type: 'lowpass', f: 500, vol: .07 * v, brown: true, dest: d }); tone(520, a + .02, .45 * q, .01 * v, 'sine', 480, d, .01); }
/* la carraca de dar cuerda: n dientes en dur; o.grande (la cuerda general: grave, pesada, con el muelle que gime y sala) */
function m6CarracaSK(at, n, dur, v = 1, o = {}) { const G = !!o.grande, d = o.dest || sonBusSK(G ? 'cuevaFx' : 'sfx'), f0 = G ? 900 : 2500;
  for (let k = 0; k < n; k++) { const a = at + dur * k / n + .01 * hsh(k, 641); noiseHit(a, G ? .03 : .012, { type: 'bandpass', f: f0 * (1 + .08 * hsh(k, 643)), q: 2.5, vol: (G ? .16 : .06) * v, dest: d }); tone(G ? 210 : 1250, a, G ? .08 : .025, (G ? .09 : .015) * v, 'triangle', G ? 140 : null, d, .001); }
  if (G) { sonRuidoSK(at, dur, { type: 'bandpass', f: 180, f2: 420, q: 3, vol: .05 * v, atk: dur * .6, rel: .1, dest: d }); tone(55, at, dur, .1 * v, 'sawtooth', 82, d, dur * .5); } }
/* HOJALATA: chapa contra chapa (parciales de lata, cortos) · el traqueteo (un juguete sacudido) · un paso de hojalata */
function m6HojalataSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfxSala'), o.pan || 0), k = 1 + .14 * (hsh(s, 611) - .5), du = o.dur ?? 1;
  noiseHit(at, .025, { type: 'bandpass', f: 2600 * k, q: 1.6, vol: .12 * v, dest: d }); [[640, 1, .18], [1150, .7, .14], [1790, .5, .1], [2730, .35, .07], [3900, .2, .05]].forEach(([f, a, x]) => tone(f * k, at, x * du, .028 * v * a, 'triangle', f * k * .99, d, .001)); tone(150 * k, at, .08, .05 * v, 'sine', 100, d, .002); }
function m6TraqueteoSK(at, dur, v = 1) { const n = Math.round(dur * 17); for (let k = 0; k < n; k++) { const u = k / n; m6HojalataSK(at + u * dur + .02 * hsh(k, 651), v * (.45 + .4 * Math.sin(PI * u)), k, { dur: .45, pan: (k % 2 ? .3 : -.3) }); }
  sonRuidoSK(at, dur, { type: 'bandpass', f: 3200, q: 2, vol: .01 * v, atk: .05, rel: .2, dest: sonBusSK('sfx') }); }
function m6PasoLataSK(at, v = 1, s = 0, o = {}) { m6HojalataSK(at, .5 * v, s, { dur: .4, pan: o.pan }); tone(95 + 20 * hsh(s, 653), at, .08, .08 * v, 'sine', 60, sonPanSK(sonBusSK('sfxSala'), o.pan || 0), .002); }
/* LA LANA: caer en ella (un golpe mullido y el roce) y el roce al andar */
function m6CaeLanaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); noiseHit(at, .3, { type: 'lowpass', f: 260, vol: .3 * v, brown: true, dest: d }); tone(72, at, .25, .2 * v, 'sine', 44, d, .004);
  sonRuidoSK(at + .02, .7, { type: 'bandpass', f: 1300 + 300 * hsh(s, 661), f2: 700, q: .7, vol: .05 * v, atk: .03, rel: .5, dest: d }); }
function m6LanaSK(at, dur, v = 1) { sonRuidoSK(at, Math.max(.3, dur), { type: 'bandpass', f: 900, f2: 1400, q: .6, vol: .025 * v, atk: .2, rel: .3, dest: sonBusSK('sfxSala') }); }
/* LA CANICA: un rumor de cristal enorme que rueda y pasa a un palmo (de izquierda a derecha), con la lana que tiembla */
function m6CanicaSK(at, dur, v = 1, u = .55) { const ac = AU.ac, D = Math.max(1, dur), pn = ac.createStereoPanner(), fin = at + D + .2; pn.pan.setValueAtTime(-.9, at); pn.pan.linearRampToValueAtTime(.9, at + D); pn.connect(sonBusSK('sfxSala'));
  const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); s.buffer = AU.brown; s.loop = true; lp.type = 'lowpass'; lp.frequency.setValueAtTime(140, at); lp.frequency.linearRampToValueAtTime(460, at + D * u); lp.frequency.linearRampToValueAtTime(150, at + D);
  l.frequency.setValueAtTime(2.2, at); l.frequency.linearRampToValueAtTime(3.6, at + D * u); lg.gain.value = .35; am.gain.value = .65; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.8 * v, at + D * u); g.gain.linearRampToValueAtTime(0, at + D); s.connect(lp); lp.connect(am); am.connect(g); g.connect(pn); s.start(at, .4); l.start(at); s.stop(fin); l.stop(fin);
  [[610, 1], [1290, .6], [2140, .35], [3330, .2]].forEach(([f, a]) => { tone(f * 1.05, at + D * .2, D * .75, .014 * v * a, 'sine', f * .95, pn, D * .35); tone(f * 1.053, at + D * .2, D * .6, .007 * v * a, 'sine', f * .952, pn, D * .35); });
  tone(48, at + D * .4, D * .45, .22 * v, 'sine', 39, pn, D * .15); sonRuidoSK(at, D, { type: 'bandpass', f: 1000, q: .7, vol: .006 * v, vol2: .02 * v, atk: D * u, rel: D * (1 - u) * .9, dest: pn }); }
/* EL CLIC DE LA LÁMPARA (el sol de la Casa): el interruptor y, al encenderse, el filamento que parpadea y zumba; al apagarse, el zumbido que cae */
function m6LamparaSK(at, v = 1, enciende = true, dl = .05) { const d = sonBusSK('sfxSala'); noiseHit(at, .012, { type: 'highpass', f: 3000, vol: .22 * v, dest: d }); noiseHit(at, .03, { type: 'bandpass', f: 1300, q: 2, vol: .18 * v, dest: d }); tone(160, at, .1, .14 * v, 'sine', 90, d, .002); noiseHit(at + .06, .02, { type: 'bandpass', f: 2200, q: 3, vol: .07 * v, dest: d });
  if (!enciende) { tone(100, at, .7, .012 * v, 'sawtooth', 55, d, .002); return; }
  const l0 = at + Math.max(.03, dl); [0, .08, .19].forEach((dt, k) => tone(100, l0 + dt, .05, .012 * v, 'sawtooth', null, d, .004)); tone(100, l0 + .25, 1.8, .008 * v, 'sawtooth', null, d, .25); sonRuidoSK(l0 + .25, 1.8, { type: 'bandpass', f: 120, q: 3, vol: .02 * v, vol2: 0, atk: .3, rel: 1.3, dest: d }); }
/* LOS BOTONES: uno (hueso o pasta), muchos (una cascada de n en dur) y la lluvia */
function m6BotonSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfx'), o.pan ?? (hsh(s, 607) - .5) * .8), h = hsh(s, 601), f = 2200 + 900 * h;
  noiseHit(at, .01, { type: 'highpass', f: 4000, vol: .045 * v, dest: d }); tone(f, at, .05, .022 * v, 'sine', f * .97, d, .001); tone(f * 2.3, at, .025, .007 * v, 'sine', null, d, .001); tone(420 + 100 * h, at, .04, .018 * v, 'triangle', 300, d, .002); }
function m6BotonesSK(at, n, dur, v = 1, s = 0, o = {}) { for (let k = 0; k < n; k++) { const u = (k + hsh(k, s + 671)) / n, a = at + dur * Math.pow(u, o.curva ?? 1); m6BotonSK(a, v * (.6 + .4 * hsh(k, 673)), k + s * 37, o); if (hsh(k, s + 675) > .55) m6BotonSK(a + .07 + .05 * hsh(k, 677), v * .35, k + s * 37 + 9, o); } }
function m6LluviaSK(at, dur, v = 1, s = 0) { const n = Math.round(dur * 14); for (let k = 0; k < n; k++) { const u = (k + hsh(k, s + 681)) / n; m6BotonSK(at + u * dur, v * (.4 + .6 * hsh(k, 683)) * (1 - .5 * u), k + 500 + s, { pan: (hsh(k, 685) - .5) * 1.6 }); } }
/* EL MONTAPLATOS: la polea y la cuerda (dir +1 sube, −1 baja; dur lo que tarda), la cesta de mimbre y el fieltro de la zarpa */
function m6PoleaSK(at, dur, v = 1, dir = 1) { const D = Math.max(.12, dur), d = sonBusSK('sfxSala'), sube = dir > 0;
  sonRuidoSK(at, D, { type: 'bandpass', f: sube ? 520 : 1350, f2: sube ? 1350 : 520, q: 2, vol: .06 * v, atk: Math.min(.06, D * .3), rel: Math.min(.1, D * .3), dest: d });
  const n = Math.max(1, Math.round(D / .3)); for (let k = 0; k < n; k++) { const a = at + D * k / n + .02, f = 1500 + 300 * hsh(k, 691) + (sube ? 120 : -120) * k / n; tone(f, a, .08, .01 * v, 'sine', f * 1.14, d, .015); }
  if (D > .45) m6CestaSK(at + D - .05, .6 * v, Math.round(at)); }
function m6CestaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); for (let k = 0; k < 4; k++) { const h = hsh(k + s, 695); noiseHit(at + k * .05 + .03 * h, .04, { type: 'bandpass', f: 1700 + 1100 * h, q: 6, vol: .05 * v, dest: d }); } noiseHit(at, .06, { type: 'lowpass', f: 400, vol: .08 * v, brown: true, dest: d }); }
function m6ZarpaSK(at, v = 1, s = 0) { m6BotonSK(at, v, s, { pan: .2 }); noiseHit(at + .03, .06, { type: 'lowpass', f: 380, vol: .05 * v, brown: true, dest: sonBusSK('sfx') }); }
/* EL TENTETIESO: el bong hueco que vuelve (un péndulo amortiguado: el sonido se mece) y el cabezazo (con estrellitas) */
function m6BongSK(at, v = 1, dur = 1.6) { const ac = AU.ac, d = sonBusSK('sfxSala'), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), fin = at + dur + .2; am.gain.value = .6; l.frequency.setValueAtTime(2.2, at); l.frequency.linearRampToValueAtTime(1.4, at + dur); lg.gain.setValueAtTime(.4, at); lg.gain.linearRampToValueAtTime(.05, at + dur); l.connect(lg); lg.connect(am.gain); am.connect(d); l.start(at); l.stop(fin);
  [[196, 1, 1], [470, .45, .7], [902, .22, .45], [1490, .1, .3]].forEach(([f, a, x]) => tone(f, at, dur * x, .06 * v * a, 'sine', f * .985, am, .003)); noiseHit(at, .04, { type: 'bandpass', f: 800, q: 1.5, vol: .1 * v, dest: d }); sonRuidoSK(at, dur, { type: 'lowpass', f: 180, brown: true, vol: .08 * v, vol2: 0, atk: .02, rel: dur * .8, dest: am }); }
function m6CabezazoSK(at, v = 1) { const d = sonBusSK('sfxSala'); thump(at, .7 * v, 110); noiseHit(at, .04, { type: 'bandpass', f: 650, q: 1.4, vol: .25 * v, dest: d }); tone(300, at, .14, .12 * v, 'triangle', 180, d, .002); m6BongSK(at, .55 * v, .9); sonEstrellasSK(at + .12, .55 * v, 1); }
/* LOS TOC: 'lleno' (el pecho de SKI: sordo y con cuerpo) · 'eter' (el hombro: otra cosa, oscura, con su brillo) · 'hueca' (la muñeca de al lado: porcelana hueca) */
function m6TocSK(at, v = 1, tipo = 'lleno') { const d = sonBusSK('sfxSala');
  if (tipo === 'hueca') { noiseHit(at, .02, { type: 'bandpass', f: 1250, q: 3, vol: .12 * v, dest: d }); [[523, 1, .45], [1347, .5, .3], [2133, .28, .16], [3390, .12, .08]].forEach(([f, a, x]) => tone(f, at, x, .04 * v * a, 'sine', f * .997, sonBusSK('cuevaFx'), .001)); return; }
  tone(130, at, .16, .22 * v, 'sine', 90, d, .003); noiseHit(at, .06, { type: 'lowpass', f: 480, vol: .12 * v, brown: true, dest: d }); noiseHit(at, .015, { type: 'bandpass', f: 900, q: 1.4, vol: .05 * v, dest: d });
  if (tipo === 'eter') { tone(NT(38), at + .02, .9, .05 * v, 'sine', NT(39), d, .04); tone(NT(39) * 2, at + .05, .6, .012 * v, 'sine', null, d, .1); sonBrilloEterSK(at + .08, .3 * v, sonBusSK('sfx')); } }
/* los doce pares de ojos de cristal que se giran a la vez */
function m6OjosSK(at, v = 1, n = 12, s = 0) { for (let k = 0; k < n; k++) { const h = hsh(k, s + 701), a = at + .1 * h, d = sonPanSK(sonBusSK('sfx'), (k / (n - 1) - .5) * 1.4), f = 3300 + 1200 * hsh(k, s + 703); tone(f, a, .02, .01 * v, 'sine', f * .96, d, .001); noiseHit(a, .006, { type: 'highpass', f: 5500, vol: .02 * v, dest: d }); } }
/* papel: arrancar (y masticar: sonMasticaSK) y LA TIRA LARGA de papel pintado */
function m6ArrancaSK(at, v = 1, s = 0, o = {}) { const d = sonBusSK('sfx'), k = o.tela ? .55 : 1; noiseHit(at, .2, { type: 'bandpass', f: 1800 * k, f2: 5200 * k, q: .8, vol: .12 * v, atk: .015, dest: d }); for (let j = 0; j < 6; j++) noiseHit(at + .02 + j * .028, .014, { type: 'highpass', f: (3200 + 300 * j + 400 * hsh(j, s)) * k, vol: .045 * v, dest: d }); }
function m6PapelSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.5, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 1600, f2: 3600, q: .9, vol: .06 * v, vol2: .09 * v, atk: .1, rel: .15, dest: d });
  const n = Math.round(D * 22); for (let k = 0; k < n; k++) noiseHit(at + D * (k + hsh(k, 711)) / n, .012, { type: 'highpass', f: 3000 + 2000 * hsh(k, 713), vol: .035 * v, dest: d }); }
/* el lápiz, la lengua de Pliego, su tapa y la madera que cruje (los del capítulo 5, aquí con su nombre) */
function m6LapizSK(at, dur, v = 1, s = 0) { const d = sonBusSK('sfx'), n = Math.max(1, Math.round(dur / .17)); for (let k = 0; k < n; k++) { const h = hsh(k + s * 11, 741), a = at + k * dur / n + .03 * h, du = .06 + .08 * h; noiseHit(a, du, { type: 'bandpass', f: 2300 + 1500 * h, f2: 2000 + 1200 * hsh(k, s + 743), q: 1.6, vol: .04 * v, atk: .012, dest: d }); } }
function m6LenguaSK(at, v = 1, tipo = 'saca', s = 0) { const d = sonBusSK('sfx');
  if (tipo === 'toca') { noiseHit(at, .03, { type: 'bandpass', f: 3000, q: 2, vol: .05 * v, dest: d }); tone(900, at, .05, .02 * v, 'sine', 1500, d, .003); return; }
  const sube = tipo === 'saca', du = sube ? .5 : .32, n = sube ? 9 : 7; noiseHit(at, du, { type: 'bandpass', f: sube ? 1200 : 3200, f2: sube ? 3400 : 1100, q: 1.2, vol: .05 * v, atk: du * .4, dest: d });
  for (let k = 0; k < n; k++) { const u = k / n; noiseHit(at + du * (sube ? u * u : Math.sqrt(u)), .016, { type: 'highpass', f: 2600 + 2000 * hsh(k, s + 751), vol: .03 * v, dest: d }); } }
function m6CrujeSK(at, v = 1, s = 0, o = {}) { const ac = AU.ac, d = o.dest || sonBusSK('sfxSala'), h = hsh(s, 711), os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), du = (o.dur ?? .45) * (.7 + .6 * h), f0 = (o.f ?? 52) + 40 * h;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, at); os.frequency.linearRampToValueAtTime(f0 * (1.35 + .3 * hsh(s, 713)), at + du * .55); os.frequency.linearRampToValueAtTime(f0 * 1.1, at + du); bp.type = 'bandpass'; bp.frequency.value = (o.bp ?? 700) + 600 * hsh(s, 715); bp.Q.value = 7;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + du * .3); g.gain.linearRampToValueAtTime(.045 * v, at + du * .7); g.gain.linearRampToValueAtTime(0, at + du); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + du + .05); }
function m6TapaSK(at, v = 1, cierra) { const d = sonBusSK('sfx'); if (cierra) { noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1.5, vol: .12 * v, dest: d }); tone(210, at, .08, .07 * v, 'triangle', 140, d, .002); return; }
  noiseHit(at, .015, { type: 'bandpass', f: 2800, q: 4, vol: .05 * v, dest: d }); m6CrujeSK(at + .03, .5 * v, 47, { dur: .3, dest: d }); paperFlip(at + .22, .4 * v); }
/* los pasos en tablas barnizadas (huecos) y las pezuñas de Brusca */
function m6PasoSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfxSala'), o.pan || 0), h = hsh(s, 721); tone(115 + 30 * h, at, .1, .12 * v, 'sine', 70, d, .003); noiseHit(at, .03, { type: 'bandpass', f: 700 + 300 * h, q: 1.6, vol: .09 * v, dest: d }); }
function m6PezunaSK(at, v = 1, s = 0, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfxSala'), o.pan || 0), h = hsh(s, 725); noiseHit(at, .02, { type: 'bandpass', f: 1600 + 600 * h, q: 2.5, vol: .07 * v, dest: d }); tone(820 + 200 * h, at, .03, .02 * v, 'triangle', 600, d, .001); }
/* «Hace frío»: el carámbano del capítulo 5, siempre el mismo (aquí, de recuerdo) */
function m6CarambanoSK(at, v = 1) { const x = sonBusSK('sfx'); noiseHit(at, .006, { type: 'highpass', f: 5200, vol: .3 * v, dest: x }); noiseHit(at + .001, .03, { type: 'bandpass', f: 2600, q: 3, vol: .12 * v, dest: x }); tone(196, at, .07, .16 * v, 'sine', 120, x, .002);
  [[2093, 1, .16], [3340, .7, .11], [5274, .5, .08], [7460, .28, .05]].forEach(([f, a, du]) => tone(f, at, du, .07 * v * a, 'sine', f * .992, x, .001)); }
function m6PolvoSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .35, { type: 'highpass', f: 3000, vol: .03 * v, atk: .05, dest: d }); noiseHit(at, .14, { type: 'lowpass', f: 500, vol: .07 * v, brown: true, atk: .01, dest: d }); }
/* EL CEPO: ¡CLAC! (la barra que se cierra en el aire, el muelle que vibra) y EL ECO QUE SUBE POR LA PARED (los rebotes de tesTiemposSK, cada uno más arriba y más lejos) */
function m6CepoSK(at, v = 1, ecos) { const EC = ecos && ecos.length ? ecos : [0, 1, 2, 3, 4].map(k => .72 + k * .2); const x = sonBusSK('sfx'), G = sonBusSK('cuevaFx');
  noiseHit(at, .02, { type: 'highpass', f: 2500, vol: .4 * v, dest: x }); noiseHit(at, .08, { type: 'bandpass', f: 900, q: 1, vol: .38 * v, dest: x }); tone(70, at, .55, .5 * v, 'sine', 38, x, .002); tone(230, at, .2, .2 * v, 'triangle', 120, x, .001);
  [[420, 1, 1.1], [1130, .6, .7], [1870, .4, .45], [2950, .25, .3]].forEach(([f, a, du]) => { tone(f, at, du, .05 * v * a, 'triangle', f * .99, G, .001); tone(f * 1.006, at, du * .8, .025 * v * a, 'sine', null, G, .001); }); noiseHit(at, .45, { type: 'lowpass', f: 600, vol: .3 * v, brown: true, dest: G });
  EC.forEach((dt, j) => { const k = j + 1, a = at + dt, p = (k % 2 ? -1 : 1) * (.25 + .12 * k), w = v * Math.pow(.62, k), bus = sonPanSK(sonBusSK(k < 3 ? 'lejos' : 'muylejos'), p);
    noiseHit(a, .07, { type: 'bandpass', f: 900 - 90 * k, q: 1.2, vol: .3 * w, dest: bus }); tone(110, a, .25, .25 * w, 'sine', 70, bus, .003); tone(420, a, .3, .04 * w, 'triangle', 410, bus, .002); }); }
/* EL RATÓN: respira (dentro, que sube; fuera, que baja, larga), las uñas en la madera, la boca que se abre encima, el crac, masticar una vez, el pfff y frotarse */
function m6RespiraSK(at, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, 1.5, { type: 'bandpass', f: 420, f2: 900, q: 1.1, vol: .03 * v, vol2: .06 * v, atk: 1.1, rel: .3, dest: d }); sonRuidoSK(at + 1.5, 2.2, { type: 'lowpass', f: 700, f2: 260, brown: true, vol: .12 * v, vol2: .02 * v, atk: .15, rel: 1.6, dest: d }); }
function m6UnasSK(at, dur, v = 1, s = 0, o = {}) { const n = Math.round(dur * (o.rate ?? 14)); for (let k = 0; k < n; k++) { const h = hsh(k, s + 731), a = at + dur * (k + h) / n, u = k / Math.max(1, n - 1), p = o.pan ? o.pan[0] + (o.pan[1] - o.pan[0]) * u : (h - .5) * .8, d = sonPanSK(sonBusSK('sfxSala'), p);
    noiseHit(a, .012, { type: 'bandpass', f: 2400 + 1800 * hsh(k, s + 733), q: 3, vol: .05 * v * (o.fade ? 1 - .7 * u : 1), dest: d }); } }
function m6BocaSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), os = ac.createOscillator(), lp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + dur + .2;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(62, at); os.frequency.linearRampToValueAtTime(74, at + dur); lp.type = 'lowpass'; lp.frequency.value = 520; l.frequency.value = 24; lg.gain.value = .45; am.gain.value = .55; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + dur * .8); g.gain.linearRampToValueAtTime(0, at + dur); os.connect(lp); lp.connect(am); am.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(fin); l.stop(fin);
  sonRuidoSK(at, dur, { type: 'highpass', f: 3500, vol: .004 * v, vol2: .03 * v, atk: dur * .7, rel: .1, dest: d }); }
function m6CracSK(at, v = 1) { const d = sonBusSK('sfx'); [[0, 1], [.045, .7], [.07, .45]].forEach(([dt, a], k) => { const t = at + dt; noiseHit(t, .014, { type: 'bandpass', f: 1900 + 500 * k, q: 1.3, vol: .42 * v * a, dest: d }); noiseHit(t, .006, { type: 'highpass', f: 4500, vol: .2 * v * a, dest: d }); tone(330 - 40 * k, t, .035, .16 * v * a, 'triangle', 170, d, .001); });
  tone(95, at, .16, .3 * v, 'sine', 52, d, .003); noiseHit(at + .09, .1, { type: 'lowpass', f: 420, vol: .1 * v, brown: true, dest: d }); }
function m6MasticaGrandeSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .12, { type: 'bandpass', f: 700, q: 1, vol: .18 * v, brown: true, dest: d }); for (let k = 0; k < 4; k++) noiseHit(at + .02 + k * .03, .03, { type: 'bandpass', f: 1800 + 900 * hsh(k, 741), q: 2, vol: .06 * v, dest: d }); tone(85, at, .2, .18 * v, 'sine', 55, d, .003); }
function m6PfffSK(at, v = 1, dur = .7) { const ac = AU.ac, d = sonBusSK('sfx'), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), os = ac.createOscillator(), lp = ac.createBiquadFilter(), fin = at + dur + .1;
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.frequency.setValueAtTime(1500, at); bp.frequency.linearRampToValueAtTime(900, at + dur); bp.Q.value = .8; l.type = 'square'; l.frequency.value = 29; lg.gain.value = .4; am.gain.value = .6; l.connect(lg); lg.connect(am.gain);
  os.type = 'sawtooth'; os.frequency.setValueAtTime(95, at); os.frequency.linearRampToValueAtTime(70, at + dur); lp.type = 'lowpass'; lp.frequency.value = 700; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.35 * v, at + .03); g.gain.linearRampToValueAtTime(.15 * v, at + dur * .6); g.gain.linearRampToValueAtTime(0, at + dur);
  s.connect(bp); bp.connect(am); os.connect(lp); lp.connect(am); am.connect(g); g.connect(d); s.start(at); os.start(at); l.start(at); s.stop(fin); os.stop(fin); l.stop(fin); }
function m6FrotaSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + dur + .1;
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.frequency.value = 2200; bp.Q.value = 1.2; l.frequency.value = 5.5; lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .1); g.gain.linearRampToValueAtTime(0, at + dur);
  s.connect(bp); bp.connect(am); am.connect(g); g.connect(d); s.start(at, .9); l.start(at); s.stop(fin); l.stop(fin); }
/* LA LLAVE: arrastrada (latón por la madera, con sus tumbos), metida en la cerradura como un ariete, y el brillo de la placa de latón */
function m6ArrastraSK(at, dur, v = 1, dest) { const d = dest || sonBusSK('sfxSala'), D = Math.max(.4, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 720, q: 1.3, vol: .05 * v, atk: .1, rel: .2, dest: d }); sonRuidoSK(at, D, { type: 'lowpass', f: 200, brown: true, vol: .1 * v, atk: .1, rel: .2, dest: d });
  const n = Math.max(1, Math.round(D / .34)); for (let k = 0; k < n; k++) { const a = at + D * (k + .5 * hsh(k, 751)) / n; tone(410 + 30 * hsh(k, 753), a, .25, .02 * v, 'triangle', 400, d, .002); noiseHit(a, .04, { type: 'bandpass', f: 1100, q: 1.5, vol: .05 * v, dest: d }); } }
function m6CerraduraSK(at, v = 1) { const d = sonBusSK('sfxSala'), G = sonBusSK('cuevaFx'); thump(at, .9 * v, 60); noiseHit(at, .06, { type: 'bandpass', f: 700, q: 1.2, vol: .3 * v, dest: d }); noiseHit(at + .05, .4, { type: 'bandpass', f: 1500, f2: 2600, q: 2, vol: .06 * v, atk: .05, dest: d });
  [[310, 1, 1.4], [820, .5, .9], [1370, .3, .6]].forEach(([f, a, du]) => tone(f, at, du, .05 * v * a, 'triangle', f * .995, G, .002)); noiseHit(at + .48, .03, { type: 'bandpass', f: 1000, q: 2, vol: .15 * v, dest: d }); tone(180, at + .48, .1, .1 * v, 'triangle', 120, d, .001); }
function m6LatonSK(at, v = 1, dest) { const d = dest || sonBusSK('cuevaFx'); [[1568, 1], [2349, .7], [3136, .5], [4699, .3]].forEach(([f, a], k) => { tone(f, at + k * .07, 2.2, .012 * v * a, 'sine', f * 1.004, d, .3); tone(f * 1.003, at + k * .07, 1.8, .006 * v * a, 'sine', null, d, .3); }); tone(NT(50), at, 2.4, .02 * v, 'sine', null, d, .5); }
/* LA CUERDA GENERAL: una vuelta de llave enorme (la carraca grande, el muelle que gime) que sube un escalón (k: 0, 1, 2) · EL MECANISMO QUE ARRANCA */
function m6GiraSK(at, dur, v = 1, k = 0) { m6CarracaSK(at, 9, dur * .85, v, { grande: true }); const n = [50, 54, 57][k % 3], d = sonBusSK('cueva');
  at += dur * .85; sonConBusSK('cueva', () => { sonTimbalSK([38, 42, 45][k % 3], at, .9 + .2 * k); sonCampanaSK(n + 12, at, 1.2 + .3 * k, d); sonCampanaSK(n + 24, at + .01, .6, d); }); m6TamborJugSK(at, .8 + .2 * k, { dest: sonBusSK('sala') }); }
function m6MecanismoSK(at, dur, v = 1) { const d = sonBusSK('cuevaFx'), n = 22; let a = at; for (let k = 0; k < n; k++) { const u = k / n; noiseHit(a, .015, { type: 'bandpass', f: 1500 + 1200 * u, q: 3, vol: .07 * v, dest: d }); tone(300 + 400 * u, a, .03, .02 * v, 'triangle', null, d, .001); a += dur / n * 2 * (1 - u * .9); }
  tone(45, at, dur, .1 * v, 'sawtooth', 110, d, dur * .6); sonRuidoSK(at, dur, { type: 'bandpass', f: 300, f2: 1200, q: 1.5, vol: .02 * v, vol2: .06 * v, atk: dur * .7, rel: .2, dest: d });
  [62, 66, 69, 74, 78, 81, 86, 90].forEach((n2, i) => m6PuaSK(n2 + 12, at + dur * .7 + i * .045, .7 * v, { dest: sonBusSK('caja') })); }
/* EL DISCO QUE SE PARA (SKREL.paran): el acorde de la caja que cae de tono y se frena, el cilindro que se detiene y todas las llaves a la vez */
function m6DiscoParaSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('caja'), D = Math.max(.6, dur), fin = at + D + .2;
  [[62, 1], [66, .7], [69, .7], [74, .5], [81, .35]].forEach(([n, a], i) => { const f = NT(n + 12), os = ac.createOscillator(), g = ac.createGain(); os.frequency.setValueAtTime(f, at); os.frequency.exponentialRampToValueAtTime(f * .55, at + D); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.02 * v * a, at + .01); g.gain.linearRampToValueAtTime(.012 * v * a, at + D * .6); g.gain.linearRampToValueAtTime(0, at + D); os.connect(g); g.connect(d); os.start(at); os.stop(fin); });
  const n = 9; let a = at; for (let k = 0; k < n; k++) { const u = k / n; noiseHit(a, .015, { type: 'bandpass', f: 2200 - 1000 * u, q: 3, vol: .05 * v * (1 - .5 * u), dest: d }); a += .05 + .17 * u * u; }
  for (let k = 0; k < 6; k++) m6ParaSK(at + .05 + .06 * k + .03 * hsh(k, 761), .45, { pan: (k / 5 - .5) * 1.5, k: .45 }); }   /* todas acaban antes de `silencio` */
/* sacos de botones (golpe pesado y el tintineo dentro), terrones en el cofre de Pliego, la porcelana del desmayo, roer */
function m6SacoSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); tone(92, at, .25, .26 * v, 'sine', 55, d, .003); noiseHit(at, .14, { type: 'lowpass', f: 450, vol: .18 * v, brown: true, dest: d }); m6BotonesSK(at + .03, 4, .16, .7 * v, s, { dest: d }); }
function m6TerronSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), h = hsh(s, 771); tone(520 + 200 * h, at, .06, .05 * v, 'triangle', 380, d, .001); noiseHit(at, .03, { type: 'bandpass', f: 1100 + 400 * h, q: 2, vol: .06 * v, dest: d }); tone(190, at, .1, .05 * v, 'sine', 140, d, .002); }
function m6DesmayoSK(at, v = 1) { [[0, 1], [.09, .6], [.15, .35], [.2, .2]].forEach(([dt, a], k) => m6PorcelanaSK(at + dt, v * a, k + 40, { f: 1500 + 300 * k, pan: .3 })); noiseHit(at, .03, { type: 'bandpass', f: 800, q: 1.5, vol: .08 * v, dest: sonBusSK('sfxSala') }); }
function m6RoeSK(at, dur, v = 1, s = 0) { const n = Math.round(dur * 11); for (let k = 0; k < n; k++) { const a = at + dur * (k + .4 * hsh(k, s + 781)) / n; noiseHit(a, .03, { type: 'bandpass', f: 1900 + 900 * hsh(k, s + 783), q: 2.2, vol: .05 * v, dest: sonBusSK('sfxSala') }); noiseHit(a, .015, { type: 'lowpass', f: 500, vol: .03 * v, brown: true, dest: sonBusSK('sfxSala') }); } }
/* el ojo de la Durmiente (el párpado de porcelana: clic) · el plop del frasco · olfatear · el yunque (martillo de forja) */
function m6OjoSK(at, v = 1, cierra) { const d = sonBusSK('cuevaFx'), x = sonBusSK('sfx'); noiseHit(at, .008, { type: 'highpass', f: 3800, vol: .3 * v, dest: x }); tone(cierra ? 1480 : 1760, at, .05, .1 * v, 'sine', cierra ? 1400 : 1740, d, .001); tone(4186, at, .3, .03 * v, 'sine', 4170, d, .001);
  noiseHit(at + .085, .012, { type: 'bandpass', f: 2400, q: 2.5, vol: .22 * v, dest: x }); tone(cierra ? 988 : 1175, at + .085, .09, .08 * v, 'sine', null, d, .001); tone(147, at + .085, .5, .12 * v, 'sine', 140, d, .004); }
function m6PlopSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(190, at, .11, .24 * v, 'sine', 560, d, .006); tone(95, at, .14, .1 * v, 'sine', 60, d, .006); tone(1480, at + .1, .35, .012 * v, 'sine', 1475, d, .003); }
function m6OlfateaSK(at, v = 1, n = 3, s = 0) { for (let k = 0; k < n; k++) noiseHit(at + k * .13 + .02 * hsh(k, s + 791), .08, { type: 'bandpass', f: 2300 + 500 * hsh(k, s + 793), q: 1.1, vol: .05 * v, atk: .02, dest: sonBusSK('sfx') }); }
function m6YunqueSK(at, v = 1, o = {}) { const d = sonPanSK(o.dest || sonBusSK('sfxSala'), o.pan || 0); noiseHit(at, .03, { type: 'highpass', f: 2500, vol: .12 * v, dest: d });
  [[1180, 1, 1.4], [2650, .6, .9], [3720, .4, .6], [5100, .25, .4]].forEach(([f, a, du]) => tone(f, at, du, .032 * v * a, 'triangle', f * .995, d, .001)); tone(110, at, .25, .22 * v, 'sine', 55, d, .002); noiseHit(at, .08, { type: 'lowpass', f: 600, vol: .14 * v, brown: true, dest: d }); }
/* ===================================================================== LOS TEMAS Y SUS VERSIONES ===================================================================== */
const M6_CASA_SK = {
  A: sonParteSK('d5:3 a4:3 | d5:2 e5:1 f#5:3 | e5:2 d5:1 c#5:2 b4:1 | a4:6 | b4:3 g5:3 | f#5:2 e5:1 d5:3 | e5:2 a4:1 c#5:2 e5:1 | d5:6', 'D | D | A | A | G | D | A7 | D'),
  B: sonParteSK('f#5:2 g5:2 a5:2 | b5:4 a5:2 | g5:2 f#5:2 e5:2 | f#5:4 d5:2 | e5:2 f#5:2 g5:2 | a5:2 g5:2 f#5:2 | e5:4 c#5:2 | d5:6', 'D | G | A | D | A7 | D | A7 | D'),
  Am: sonParteSK('d5:3 a4:3 | d5:2 e5:1 f5:3 | e5:2 d5:1 c#5:2 bb4:1 | a4:6 | bb4:3 g5:3 | f5:2 e5:1 d5:3 | e5:2 a4:1 c#5:2 e5:1 | d5:6', 'Dm | Dm | A | A | Gm | Dm | A7 | Dm') };
/* EL MOTIVO DE LA COMPAÑÍA GRIS (Hvítmark, capítulo 1: re dórico; allí es HVIT_SK, que no se carga aquí) */
const M6_GRIS_SK = { A: sonParteSK('d4:2 e4:1 f4:2 e4:1 | d4:3 c4:3 | d4:2 f4:1 a4:2 g4:1 | f4:2 e4:1 d4:3', 'Dm | C | Dm | C,Dm') };
const m6FxSK = (x, I) => typeof x === 'function' ? x(I) : (x ?? 0);
/* las versiones (paso(s, A, t, v, I, put, dn): cada corchea; mel(n, a, d, v, I): cada nota, ya bajada de tono). I.niv: 2 todo, 1 acompañamiento */
const M6_VER_SK = {
  /* LA CAJA SOLA: el bajo en 1 (y la quinta en 4) y la melodía en el peine */
  caja: { paso(s, A, t, v, I, put, dn) { if (s === 0) put(t, a => m6PuaSK(A.r + 24 - dn, a, .6 * v)); if (s === 3 && I.niv > 1) put(t, a => m6PuaSK((A.r + 7 > 49 ? A.r - 5 : A.r + 7) + 24 - dn, a, .4 * v)); },
    mel(n, a, d, v) { m6PuaSK(n + 12, a, .95 * v); } },
  /* LA MARCHA DEL REGIMIENTO (a dos): el tambor de hojalata en 1 y en 4 (un redoble antes del 1 cada cuatro compases), la caja con el bajo y la quinta;
     la melodía, la corneta de juguete (o.corneta) doblada por la caja */
  marcha: { paso(s, A, t, v, I, put, dn) { const tb = m6FxSK(I.o.tambor ?? 1, I), q = A.r + 7 > 49 ? A.r - 5 : A.r + 7;
      if (s === 0) put(t, a => { if (tb) m6TamborJugSK(a, (I.k % 2 ? .75 : 1) * v * tb); m6PuaSK(A.r + 24 - dn, a, .8 * v); });
      if (s === 3) put(t, a => { if (tb) m6TamborJugSK(a, .5 * v * tb); m6PuaSK(q + 24 - dn, a, .6 * v); });
      if (s === 5 && tb && I.niv > 1 && I.k % 4 === 3) put(t, a => m6TamborJugSK(a, .45 * v * tb, { redoble: I.e8 * .9 })); },
    mel(n, a, d, v, I) { const c = m6FxSK(I.o.corneta, I); if (c) m6CornetaSK(n, a, Math.max(.12, d * .88), v * c); m6PuaSK(n + 12, a, (c ? .55 : .95) * v); } },
  /* EL MINUÉ DE LA CORTE (a tres): el bajo en el peine y, cada dos compases, la taza en su plato; en 2 y 3, la celesta y la cucharilla (o.tazas) */
  minue: { paso(s, A, t, v, I, put, dn) { const tz = m6FxSK(I.o.tazas, I);
      if (s === 0) put(t, a => { m6PuaSK(A.r + 24 - dn, a, .8 * v); if (tz && I.k % 2 === 0) m6PorcelanaSK(a + .02, .4 * v * tz, I.k, { f: 1750 * Math.pow(2, -dn / 12), dest: m6DSK() }); });
      if ((s === 2 || s === 4) && I.niv > 1) put(t + .03, a => { A.n.forEach((n, i) => sonCelestaSK(n + 12 - dn, a + i * .02, (s === 2 ? .3 : .24) * v, { dur: .8, dest: m6DSK() })); if (tz) m6CucharillaSK(a, (s === 2 ? .7 : .5) * v * tz, I.k * 2 + s); });
      if ((s === 2 || s === 4) && I.niv === 1) put(t, a => m6PuaSK(A.n[1] + 12 - dn, a, .3 * v)); },
    mel(n, a, d, v) { sonCelestaSK(n + 12, a + .02, .75 * v, { dur: Math.max(.9, d + .4), dest: m6DSK() }); m6PuaSK(n + 12, a, .6 * v); } },
  /* EL VALS ENTERO DE LA CASA (con la cuerda general): pizzicato, el peine y el tambor en 1; la celesta, el peine y el canto del tambor en 2 y 3 (y la
     cucharilla en B); un redoble cada ocho; la melodía en el peine con la celesta y, en A, la corneta (o.corneta) */
  vals: { paso(s, A, t, v, I, put) { const tb = m6FxSK(I.o.tambor ?? 1, I), B = I.parte === 'B';
      if (s === 0) put(t, a => { sonPizzSK(A.r, a, 1.3 * v, .5, m6DSK()); sonPizzSK(A.r + 12, a, .5 * v, .3, m6DSK()); m6PuaSK(A.r + 24, a, .7 * v); if (tb) m6TamborJugSK(a, (I.k % 2 ? .5 : .75) * v * tb); });
      if ((s === 2 || s === 4) && I.niv > 1) put(t + .02, a => { A.n.forEach((n, i) => sonCelestaSK(n + 12, a + i * .015, (s === 2 ? .34 : .28) * v, { dur: .7, dest: m6DSK() })); m6PuaSK(A.n[0] + 24, a, .35 * v); if (tb) m6TamborJugSK(a, .25 * v * tb, { aro: true }); if (B) m6CucharillaSK(a, .5 * v, I.k + s); });
      if ((s === 2 || s === 4) && I.niv === 1) put(t, a => m6PuaSK(A.n[0] + 24, a, .35 * v));
      if (s === 5 && tb && I.niv > 1 && I.k % 8 === 7) put(t, a => m6TamborJugSK(a, .4 * v * tb, { redoble: I.e8 * .9 })); },
    mel(n, a, d, v, I) { m6PuaSK(n + 12, a, v); sonCelestaSK(n + 12, a + .015, .42 * v, { dur: Math.max(.8, d + .3), dest: m6DSK() }); const c = m6FxSK(I.o.corneta, I); if (I.parte === 'A' && c) m6CornetaSK(n, a, Math.max(.12, d * .85), .55 * v * c); } },
  /* EN GRAVE (el tabique): el peine una octava abajo, con el bajo doblado; la melodía, sin octava arriba */
  grave: { paso(s, A, t, v, I, put, dn) { if (s === 0) put(t, a => { m6PuaSK(A.r + 12 - dn, a, .9 * v); m6PuaSK(A.r - dn, a, .45 * v); }); if (s === 3 && I.niv > 1) put(t, a => m6PuaSK(A.n[0] - dn, a, .4 * v)); },
    mel(n, a, d, v) { m6PuaSK(n, a, .9 * v); m6PuaSK(n - 12, a + .01, .3 * v); } },
  /* LA PERSECUCIÓN: el contrabajo marcato en cada corchea par, el peine grave en las impares, el timbal en 1; la melodía, grave y deprisa */
  persigue: { paso(s, A, t, v, I, put) { if (s % 2 === 0) put(t, a => m6ArcoSK(A.r + (s === 4 ? 7 : 0), a, I.e8 * .8, (s ? .6 : .9) * v, { marcato: true })); else put(t, a => m6PuaSK(A.r + 12 + (s === 3 ? 7 : 0), a, .55 * v));
      if (s === 0) put(t, a => sonTimbalSK(38, a, (I.k % 2 ? .5 : .8) * v, m6DSK())); if (s === 3) put(t, a => m6TamborJugSK(a, .35 * v)); },
    mel(n, a, d, v) { m6PuaSK(n, a, .8 * v); m6PuaSK(n - 12, a, .5 * v); } } };
/* toca un tema compás a compás sobre una rejilla de corcheas G (el compás b va de G[6b] a G[6b + 6]): o = { ver, tema, forma: [[parte, compás, cuántos]…],
   v, bus, pan, desde, hasta, niv(desde, hasta, b) (0/1/2), cae(t) (semitonos que baja), corneta, tambor, tazas (número o función del compás) } */
function m6TocaSK(E, G, o) { const T = o.tema || M6_CASA_SK, V = M6_VER_SK[o.ver], v = o.v ?? 1, desde = o.desde ?? -1e9, hasta = o.hasta ?? 1e9, bus = o.bus || 'caja', cae = o.cae || (() => 0);
  const put = (t, f) => { if (t >= desde - 1e-4 && t < hasta - 1e-4) E.push([t, a => sonConBusSK(bus, () => { M6_PAN_SK = o.pan ? sonPanSK(sonBusSK(bus), o.pan) : null; try { f(a); } finally { M6_PAN_SK = null; } })]); };
  let b = 0; for (const [parte, k0, n] of o.forma) { const P = T[parte];
    for (let i = 0; i < n; i++, b++) { const j0 = b * 6; if (j0 + 6 >= G.length || G[j0] >= hasta) return; const k = k0 + i, acs = P.acs[k % P.acs.length], a0 = G[j0], z0 = G[j0 + 6];
      const I = { b, k, parte, o, e8: (z0 - a0) / 6, niv: o.niv ? o.niv(a0, z0, b) : 2 }; if (!I.niv) continue;
      for (let s = 0; s < 6; s++) { const ts = G[j0 + s]; V.paso(s, acs[acs.length > 1 && s >= 3 ? 1 : 0], ts, v, I, put, cae(ts)); }
      if (I.niv > 1 || o.melSiempre) for (const [p, nn, d] of P.mels[k % P.mels.length]) { const ta = G[j0 + p], tb = G[Math.min(G.length - 1, j0 + p + d)], dn = cae(ta); put(ta, a => V.mel(nn - dn, a, tb - ta, v, I)); } } } }
/* LOS MARTINETES DE LA FORJA (la misma cuenta que D.golpes de tabForjaSK, 29_tabique.js): seis yunques; los pares en la parte, los impares a contratiempo */
const M6_YUNQUES_SK = [-2350, -1500, -760, 900, 1620, 2420];
function m6GolpesSK(ta, tb, t0, bpm) { const R = []; M6_YUNQUES_SK.forEach((x, k) => { const off = (k % 2 ? .5 : 0) + (k === 4 ? .25 : 0); for (let n = Math.ceil((ta - t0) * bpm / 60 + off); ; n++) { const tg = t0 + (n - off) * 60 / bpm; if (tg >= tb) break; if (tg >= ta) R.push({ t: tg, k, x }); } }); return R.sort((a, b) => a.t - b.t); }
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* Por escena (SON_SK.SKGRA…). Lo que dibujan los directores manda: cada módulo de escenas publica <prefijo>TiemposSK() (abaTiemposSK, corTiemposSK, enrTiemposSK,
   tesTiemposSK, relTiemposSK…) como {SKGRA: {clave: valor…}…}; se leen todas, con guarda, y con LAS MISMAS CLAVES que publican. nu: un instante · par:
   [desde, hasta…] (si llegan menos, el resto se desplaza) · li: una lista ([] = no suena) · obj: un objeto {a, b…}. Lo que falte sale de las marcas.
   LAS CLAVES QUE SE LEEN (entre paréntesis, la reserva):
     SKGRA (abaTiemposSK)  fumf {ski, brusca, pliego} (caen + 1,3 / 1,55 / 1,75) · botes [3] · silla [sube, llega] · hilo · tiembla [empieza, máximo, calma] ·
            canica {entra, pasa, sale} · susto · clic (la luz: clic + 0,32) · pasta
     SKREG (abaTiemposSK)  tambor · pasos [10] · ordenanzas {llegan [2], coge [2], lleva [2], echan, clac} · coronel [entra, se planta] · vuelta [2] · busca [2] · vuelve ·
            oooh [2] · tapa · sacude [paso, sacude, suelta] · saltitos [2] · firma [firma, inserto, sello] · gorro [2] · bolsa [saca, suelta] · cuadra · sube [2] ·
            lengua (la marca) · para (= el primer tirón) · sepaP (el segundo) · repasa · senala · aparte [echan a andar, corte] · inserto [entra, sale]
     SKGRA (abaTiemposSK)  motas [2] (el polvo en el haz) · corte (el fin de las motas) · fumf · botes · silla · hilo · tiembla · canica · susto · clic · pasta
     SKCOR (corTiemposSK)  pasos [2] · boton · tira · viaje [sale, llega] · gorro · cesta · empuja [2] · cabezazo [2] (el BONG: el golpe del Tentetieso) · pasa [2] ·
            puerta · ojosPuerta · tetera [2] · taza · bebe · servilleta · toctoc [2] · toc · ojos · grieta · nudillos · manonegra · lengua [sale, firma] ·
            tapete [2] · botones · clic · noche
     SKENR (enrTiemposSK)  viajes [[n, sale, llega, dir]…] (mandan sobre viajesSK(): la ráfaga es más corta) · rafaga [empieza, acaba] · gorroBrusca · revistas [3] · fogonazos [[t, 'revista'|'merienda']…] · parte · cuadra · silla · terrones [2] · recoge ·
            ojos (el primer error) · desmayo · clavo · cojin · roidos [3]
     SKROD (enrTiemposSK)  olfateo [2] · llegan · pared (el corte de «La pared, sí.») · entran [2]
     SKTES                 llegan (salen del agujero; cae aún en SKROD)
     SKTES (tesTiemposSK)  montana · llave · raton · brazo · frio · puntillas · sentado · desenvaina · gancho · tira · clac · eco [4] (los rebotes del clac) · ojo ·
            persecucion · nave · vuelta · frena · boca · vuelve · mete · crac · mastica · pfff · retrocede · botonesPliego [n] · bolsa · echa [12] · ordena
     SKREL (relTiemposSK)  salen · seParan [3] (= los tres últimos tirones) · arrastra [[desde, hasta]…] · cargan (la marca) · taza [empieza a girar, se para, se cae] · cuentaBotones [2] · vueltas [3] (la carraca: 1,1 s) ·
            papel [2] · gurruno · placa · carrera [2] · clonc · giras [3] (cada vuelta de la cuerda general acaba: ahí el escalón) · tapas [2] · musica · clic ·
            gira (el rellano gira) · parejas [2] · bailan
     SKCOB (relTiemposSK)  senas [2] · sacos [n] (o cada saco nuevo de sacosSK) · brilla · ojo (el clic del ojo de la Durmiente: ahí acaba el vals) · abre · caen · tunel [2]
     SKSAL (relTiemposSK)  llena · escribe [2] · pasan [2] · aterriza · compas {bpm, t0} (o forja) · golpes [[t, yunque]…] (los martinetes) · silueta [2] · brann
     SKFIN (relTiemposSK)  losa · martillo
   LO QUE SE PUBLICA PARA LA IMAGEN: SON_SK.SKREL.vals {t0, e8, compas} (el vals de la casa: compás de 6 corcheas), SON_SK.SKSAL.forja {t0, bpm} (que la forja
   se dibuje con ese t0 y ese bpm: así los martillazos caen con los fogonazos), SON_SK.tirones (los instantes en que la música da el tirón).
   LOS CORTES (SKGRA.cortes, SKENR.cortes, SKROD.cortes): se leen (SON_SK.cortes) y NO SUENAN: un corte de plano no lleva golpe; están para quien los quiera. */
function m6TiemposSK(soloMarcas) { const G = SKGRA, R = SKREG, C = SKCOR, N = SKENR, O = SKROD, S = SKTES, L = SKREL, P = SKCOB, Z = SKSAL, F = SKFIN;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const Dd = {}; if (!soloMarcas) for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m6|m5|cab|son)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue;
    const r = lee(globalThis[k]); for (const q in r) if (/^SK[A-Z]{3}$/.test(q) && ob(r[q]) === r[q]) Dd[q] = Object.assign(Dd[q] || {}, r[q]); }
  const dG = ob(Dd.SKGRA), dR = ob(Dd.SKREG), dC = ob(Dd.SKCOR), dN = ob(Dd.SKENR), dO = ob(Dd.SKROD), dS = ob(Dd.SKTES), dL = ob(Dd.SKREL), dP = ob(Dd.SKCOB), dZ = ob(Dd.SKSAL), dF = ob(Dd.SKFIN), oR = ob(dR.ordenanzas);
  const num = x => typeof x === 'number' && isFinite(x);
  const nu = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][0] : o[k]; return num(x) ? x : def; };
  const par = (o, k, def) => { let x = o[k]; if (num(x)) x = [x]; if (!Array.isArray(x) || !x.length || !x.every(num)) return def; const r = def.map((d, i) => i < x.length ? x[i] : d + x[x.length - 1] - def[x.length - 1]); for (let i = 1; i < r.length; i++) r[i] = Math.max(r[i], r[i - 1] + .05); return r; };
  const li = (o, k, def) => { const x = o[k]; if (num(x)) return [x]; if (!Array.isArray(x)) return def; return x.map(y => Array.isArray(y) ? y[0] : y).filter(num); };
  const pares = (o, k, def) => { const x = o[k]; if (!Array.isArray(x)) return def; const r = x.filter(p => Array.isArray(p) && p.length > 1 && num(p[0]) && num(p[1])); if (r.length) return r; return x.length > 1 && x.every(num) ? [x.slice(0, 2)] : def; };
  const obj = (o, k, ks, def) => { const q = ob(o[k]); return ks.map((kk, i) => num(q[kk]) ? q[kk] : def[i]); };
  const cada = m6CadaSK;
  const V = (() => { const V0 = typeof viajesSK === 'function' ? viajesSK() : [], P0 = Array.isArray(dN.viajes) ? dN.viajes.filter(v => Array.isArray(v) && num(v[1]) && num(v[2])) : [];
    return V0.map(v => { const q = P0.find(w => w[0] === v.n); return q ? { ...v, t: q[1], dur: Math.max(.2, q[2] - q[1]), dir: q[3] ?? v.dir } : v; }); })();   /* los viajes que dibuja enrTiemposSK mandan */
  /* los sacos de la paga: cada vez que sacosSK sube */
  const sacos = []; if (typeof sacosSK === 'function') { let n0 = 0; for (let t = P.saco1 - .05; t < P.caen; t += .02) { const n = sacosSK(t); if (n > n0) { sacos.push(t); n0 = n; } } }
  const forja = (() => { const x = dZ.forja ?? dZ.compas ?? dZ.martillos; if (num(x)) return { t0: x, bpm: 100 }; const q = ob(x); return { t0: num(q.t0) ? q.t0 : Z.martillos, bpm: num(q.bpm) ? q.bpm : 100 }; })();
  const valsE8 = .19, valsT0 = nu(dL, 'musica', L.musica) + .9;
  const tir = [nu(dR, 'para', R.undosP), nu(dR, 'sepaP', R.sepaP), N.desmayo + .3, ...par(dL, 'seParan', [L.rindaseP, L.rompP, L.rompasP])];
  const fog = Array.isArray(dN.fogonazos) ? dN.fogonazos.filter(f => Array.isArray(f) && num(f[0])) : V.filter(v => v.n > 5 && v.n < 23).map(v => [v.t + .55 * v.dur, v.dir < 0 ? 'revista' : 'merienda']);
  return {
    lugares: [[0, 'negro'], [G.A, 'pradera'], [C.A, 'escalera'], [C.salon, 'salon'], [N.A, 'casa'], [O.A, 'pasillo'], [S.A, 'tabique'], [L.A, 'rellano'], [P.caen, 'nada'], [Z.A, 'almacen'], [Z.aterrizan, 'forja'], [F.A, 'fin']],
    /* LOS SILENCIOS: [desde, hasta, ambiente que queda] · el de la casa parada, sin nada */
    mudos: [[C.ojos, C.grieta + .3, .7], [N.error1 + .05, N.desmayo + .2, .8], [N.error2 + .05, N.yeso - .15, .8], [S.quieto, S.pfff - .05, .6], [L.silencio - .02, L.irnos - .08, 0], [L.pausa + .1, L.comunitaria - .15, .7], [P.bonito - .12, P.bonitoE + .1, .75]],   /* «No acaba nunca…»: el vals calla y quedan los sacos */
    cortes: [...li(dG, 'cortes', []), ...li(dN, 'cortes', []), ...li(dO, 'cortes', [])],   /* no suenan */
    agacheEsp: [[N.A, N.END, .26], [Z.aterrizan, Z.END, .1]],   /* en la forja, bajo una voz, la música casi se va */
    tirones: tir,
    sinTic: [[L.paran, L.musica], [C.ojos, C.grieta + .3], [N.error1, N.desmayo + .2], [S.quieto, S.pfff], [L.pausa, L.comunitaria]],
    SKGRA: { fumf: obj(dG, 'fumf', ['ski', 'brusca', 'pliego'], [G.caen + 1.3, G.caen + 1.55, G.caen + 1.75]), botes: li(dG, 'botes', []), silla: par(dG, 'silla', [G.silla + .15, G.dedal - .1]), hilo: nu(dG, 'hilo', G.hilo + .3),
      tiembla: par(dG, 'tiembla', [G.rumor, G.canica + 1, G.canica + 3.2]), canica: obj(dG, 'canica', ['entra', 'pasa', 'sale'], [G.canica, G.canica + 1.5, G.canica + 3.2]), susto: nu(dG, 'susto', G.canica + 1.7), clic: nu(dG, 'clic', G.clic + .32), pasta: nu(dG, 'pasta', G.dia + .2),
      motas: par(dG, 'motas', [G.A + .1, G.A + 1.1]), corte: nu(dG, 'corte', G.A + 1.1) },
    SKREG: { marcha: m6RejSK(R.desfile, R.END + 3, .42, { tirones: tir }), tambor: nu(dR, 'tambor', R.tambor + .45), pasos: li(dR, 'pasos', []),
      llegan: par(oR, 'llegan', [R.ordenanzas, R.ordenanzas + .9]), coge: par(oR, 'coge', [R.ordenanzas + .9, R.ordenanzas + 1.5]), lleva: par(oR, 'lleva', [R.ordenanzas + 1.5, R.carro + .3]), echan: nu(oR, 'echan', R.carro + .4), clac: nu(oR, 'clac', R.carro + .8),
      coronel: par(dR, 'coronel', [R.coronel, R.repasa]), vuelta: par(dR, 'vuelta', [R.vuelta, R.vuelta + .6]), busca: par(dR, 'busca', [R.busca, R.busca + 1.4]), vuelve: nu(dR, 'vuelve', R.oooh - 1), oooh: par(dR, 'oooh', [R.oooh + .2, R.oooh + 2]),
      tapa: nu(dR, 'tapa', R.tapa), sacude: par(dR, 'sacude', [R.sacude, R.sacude + .3, R.sacude + 2]), saltitos: li(dR, 'saltitos', []), lengua: nu(dR, 'lengua', R.lengua), firma: par(dR, 'firma', [R.firma + .1, R.firma + .8, R.firma + 1.4]),
      gorro: par(dR, 'gorro', [R.gorro, R.gorro + .6]), bolsa: par(dR, 'bolsa', [R.anticipo, R.anticipo + .6]), cuadra: nu(dR, 'cuadra', R.vive + 4), sube: par(dR, 'sube', [R.arriba - .6, R.arriba]),
      repasa: nu(dR, 'repasa', R.repasa), senala: nu(dR, 'senala', R.autonomo), aparte: par(dR, 'aparte', [R.autonomo + 1, R.autonomo + 2.5]), inserto: par(dR, 'inserto', [R.firma, R.firma + 4]) },
    SKCOR: { minue: m6RejSK(C.salon + .4, C.toctoc + 1, .3), minue2: m6RejSK(C.llave - .4, C.clic + 1, .3), cestaAbajo: C.cesta + .3, pasos: par(dC, 'pasos', [C.A, C.A + 2.9]), boton: nu(dC, 'boton', C.paga + .55), tira: nu(dC, 'tira', C.tira),
      viaje: par(dC, 'viaje', [C.tira + .25, C.llegan]), gorro: nu(dC, 'gorro', C.quita + .4), cesta: nu(dC, 'cesta', C.llegan), empuja: li(dC, 'empuja', [C.empujon1 + .3, C.empujon2 + .3]), cabezazo: li(dC, 'cabezazo', [C.vuelve1 + .45, C.vuelve2 + .45]),
      pasa: par(dC, 'pasa', [C.brusca + .1, C.debajo + .35]), puerta: nu(dC, 'puerta', C.salon), ojosPuerta: nu(dC, 'ojosPuerta', C.salon + .7), sienta: C.sienta + .4, tetera: par(dC, 'tetera', [C.sirven + .7, C.mirataza - .2]), taza: nu(dC, 'taza', C.mirataza),
      bebe: nu(dC, 'bebe', C.bebe + .5), servilleta: nu(dC, 'servilleta', C.servilleta), toctoc: li(dC, 'toctoc', [C.toctoc + .25, C.toctoc + 1]), toc: nu(dC, 'toc', C.toc), ojos: nu(dC, 'ojos', C.ojos + .35), grieta: nu(dC, 'grieta', C.grieta + .9),
      nudillos: nu(dC, 'nudillos', C.nudillos + .39), manonegra: nu(dC, 'manonegra', C.manonegra), lengua: par(dC, 'lengua', [C.firma - 1.2, C.firma + .15]), tapete: par(dC, 'tapete', [C.tapete, C.tapete + 1.15]), botones: nu(dC, 'botones', C.anticipo + .9),
      clic: nu(dC, 'clic', C.clic + .25), noche: nu(dC, 'noche', C.noche) },
    SKENR: { viajes: V, revistas: li(dN, 'revistas', [N.revista1 + 1, N.revista2 + .35, N.revistacabra + .9]), fogonazos: fog, cabra: N.cabra + .5, parte: nu(dN, 'parte', N.parte + .28), cuadra: nu(dN, 'cuadra', N.cuadra), silla: nu(dN, 'silla', N.silla + .5),
      terrones: li(dN, 'terrones', [N.terrones, N.terrones + .4]), recoge: nu(dN, 'recoge', N.recoge), ojos: nu(dN, 'ojos', N.error1 + .75), ojos2: N.error2 + .3, desmayo: nu(dN, 'desmayo', N.desmayo), clavo: nu(dN, 'clavo', N.clavo + .1), cojin: nu(dN, 'cojin', N.cojin + .1),
      roidos: li(dN, 'roidos', [N.roido, N.roido2]),
      rafaga: par(dN, 'rafaga', [N.rafaga, N.rafaga + 6]), gorroBrusca: nu(dN, 'gorroBrusca', N.cabra) },
    SKROD: { olfateo: par(dO, 'olfateo', [O.A, O.agujero]), llegan: nu(dO, 'llegan', O.agujero + 1.9), entran: par(dO, 'entran', [O.entran, O.END - .2]), pasos0: O.pasillo, pared: nu(dO, 'pared', O.pared + 3.4) },
    SKTES: { grave: m6RejSK(S.tabique + .3, S.cepo + 2, .36), montana: nu(dS, 'montana', S.montana), llave: nu(dS, 'llave', S.llave + 1.6), raton: nu(dS, 'raton', S.raton), brazo: nu(dS, 'brazo', S.brazo + .9), frio: nu(dS, 'frio', S.frio),
      puntillas: nu(dS, 'puntillas', S.puntillas), sentado: nu(dS, 'sentado', S.sentado + .5), desenvaina: nu(dS, 'desenvaina', S.desenvaina + .6), gancho: nu(dS, 'gancho', S.engancha + 1.6), tira: nu(dS, 'tira', S.tira), clac: nu(dS, 'clac', S.clac),
      eco: li(dS, 'eco', [0, 1, 2, 3].map(k => S.clac + .72 + k * .2)), ojo: nu(dS, 'ojo', S.ojo + .25), persecucion: nu(dS, 'persecucion', S.persecucion), nave: nu(dS, 'nave', S.persecucion + 2.55), vuelta: nu(dS, 'vuelta', S.persecucion + 4.75),
      frena: nu(dS, 'frena', S.atras - .8), boca: nu(dS, 'boca', S.boca), vuelve: nu(dS, 'vuelve', S.vuelve + .3), mete: nu(dS, 'mete', S.crac - .3), crac: nu(dS, 'crac', S.crac), mastica: nu(dS, 'mastica', S.mastica), pfff: nu(dS, 'pfff', S.pfff + .35),
      retrocede: nu(dS, 'retrocede', S.retrocede), botonesPliego: li(dS, 'botonesPliego', cada(S.persecucion + .38, S.boca - .1, .19)), bolsa: nu(dS, 'bolsa', S.bolsa), echa: li(dS, 'echa', cada(S.echa + 1.05, S.echa + 1.9, .07)),
      ordena: nu(dS, 'ordena', S.ordena + .15), cuenta: cada(S.cuenta + .3, S.cuenta + 2.3, .33), asiente: S.asiente + .3, llegan: nu(dS, 'llegan', S.A - .2) },
    SKREL: { vals: { t0: valsT0, e8: valsE8, compas: valsE8 * 6 }, arrastra: pares(dL, 'arrastra', [[L.salen, L.ejercitos]]), cargan: nu(dL, 'cargan', L.cargan), taza: par(dL, 'taza', [L.giran + 1, L.paran, L.musica + 1.6]),
      cuentaBotones: par(dL, 'cuentaBotones', [L.bolsa, L.bolsa + 1.6]), vueltas: li(dL, 'vueltas', [L.vuelta1 + .1, L.vuelta2 + .1, L.vuelta3 + .1]), papel: par(dL, 'papel', [L.papel + .5, L.papel + 2]), gurruno: nu(dL, 'gurruno', L.papel + 3.3),
      placa: nu(dL, 'placa', L.papel + 2), carrera: par(dL, 'carrera', [L.ariete, L.ariete + 1.4]), clonc: nu(dL, 'clonc', L.ariete + 1.4), gira: [L.gira1, L.gira2, L.gira3], giras: par(dL, 'giras', [L.gira1 + 1.1, L.gira2 + 1.1, L.gira3 + 1.1]),
      tapas: par(dL, 'tapas', [L.musica, L.musica + 1.4]), musica: nu(dL, 'musica', L.musica), clic: nu(dL, 'clic', L.clic), giraRellano: nu(dL, 'gira', L.gira), parejas: par(dL, 'parejas', [L.gira + .1, L.gira + 2.1]), bailan: nu(dL, 'bailan', L.bailan), salen: nu(dL, 'salen', L.A + .2) },
    SKCOB: { senas: li(dP, 'senas', [P.sena]), sacos: li(dP, 'sacos', sacos), brilla: nu(dP, 'brilla', P.brilla), ojo: nu(dP, 'ojo', P.durmiente + .9), abre: nu(dP, 'abre', P.caen), caen: nu(dP, 'caen', P.caen + .45), tunel: par(dP, 'tunel', [P.caen + 1.1, P.END]) },
    SKSAL: { llena: nu(dZ, 'llena', Z.frasco - .1), escribe: par(dZ, 'escribe', [Z.frasco + .5, Z.frasco + 2.7]), pasan: par(dZ, 'pasan', [Z.pelusa + .05, Z.pelusa + .95]), aterriza: nu(dZ, 'aterriza', Z.aterrizan + .45), forja,
      golpes: Array.isArray(dZ.golpes) && dZ.golpes.some(g => Array.isArray(g) && num(g[0])) ? dZ.golpes.filter(g => Array.isArray(g) && num(g[0])).map(([t, k]) => ({ t, k: k | 0, x: M6_YUNQUES_SK[k | 0] ?? 0 })) : m6GolpesSK(Z.aterrizan, Z.END, forja.t0, forja.bpm),
      silueta: par(dZ, 'silueta', [Z.silueta - .2, Z.silueta + 1.3]), brann: nu(dZ, 'brann', Z.brann) },
    SKFIN: { losa: nu(dF, 'losa', F.piedra), martillo: nu(dF, 'martillo', F.martillo), creditos: { t0: F.creditos, compas: .952 } } }; }
const SON_SK = m6TiemposSK();   /* y otra vez al montar la partitura (filmEventsSK), con todo cargado */
/* ===================================================================== LO DE TODO EL CAPÍTULO ===================================================================== */
/* GRÍMR: su piedra medio segundo antes de cada línea (floja en «Hace frío», más en «...Hace polvo.») */
function m6GrimrSK(E, at) { for (const d of DLG) if (d.who === 'grimr') { const v = /polvo/.test(d.txt) ? .4 : /frío/.test(d.txt) ? .55 : d.txt.length < 7 ? .75 : 1; at(Math.max(0, d.t - .55), a => sonGrimrSK(a, v)); } }
/* EL TIC DEL ENGRANAJE: de la alfombra al almacén, cada vez más despacio con la cuerda; dentro del tabique, más fuerte y con eco; casi nada en la
   conversación seria; nada en los silencios ni mientras la casa no tiene cuerda (de SKREL.paran a SKREL.musica) */
function m6TicsSK(E, at) { const X = SON_SK, T1 = SKCOB.caen; let t = SKGRA.A + 2.4, k = 0;
  while (t < T1) { const dentro = t >= SKTES.A && t < SKREL.A, conv = t >= SKCOR.toctoc && t < SKCOR.manonegra + 2.6;
    if (!X.sinTic.some(([a, b]) => t >= a && t < b)) { const kk = k, v = (dentro ? 1.6 : 1) * (conv ? .5 : 1), bus = dentro ? 'cueva' : 'mus'; at(t, a => sonConBusSK(bus, () => m6TicSK(a, v, kk))); }
    t += .5 / m6FacSK(t); k++; } }
/* LOS TIRONES: cada juguete que se para (su llave, la música que hipa) */
function m6TironesSK(E, at) { SON_SK.tirones.forEach((t, k) => { at(t, a => m6ParaSK(a, .8, { pan: k % 2 ? .3 : -.3 }));
    at(t - .02, a => { const P = MUS_SK.paron; if (!P) return; P.gain.cancelScheduledValues(a); P.gain.setTargetAtTime(.04, a, .015); P.gain.setTargetAtTime(1, a + .32, .08); }); }); }
/* EL MONTAPLATOS: los 28 viajes de viajesSK() (la polea y la cuerda, lo que tarde cada uno) y el botón en la zarpa de Serrín en cada pago */
function m6ViajesSK(E, at) { for (const v of SON_SK.SKENR.viajes) { const r = v.n > 5 && v.n < 23 ? .75 : 1; at(v.t, a => m6PoleaSK(a, v.dur, r, v.dir)); const tp = v.n === 1 ? SON_SK.SKCOR.boton : v.pago; at(tp, a => m6ZarpaSK(a, .8 * r, v.n)); } }
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* 1 · ES GRANDE: caen en la lana (el aire que baja y tres golpes mullidos; Pliego rebota); en el cielo de florecitas, LA CAJA DE MÚSICA DESPIERTA (los dos
   primeros compases de la marcha); la Durmiente (tres púas altas, raras); «Es grande.» (un golpe muy grave); mira (la marcha en el peine, entera) con la
   torre de la silla (una campana grave al llegar al asiento), el dedal (una gota que resuena) y el hilo de Pliego; el rumor, la lana que tiembla y LA CANICA,
   de lado a lado (lo más fuerte cuando pasa por detrás de SKI); el susto; EL CLIC de la lámpara y el día: un arpegio de la caja y Brusca que pasta */
function m6GraSK(E, at) { const G = SKGRA, X = SON_SK.SKGRA, [ce, cp, cs] = X.canica, [t0, t1, t2] = X.tiembla;
  at(G.caen + .1, a => sonCaeVacioSK(a, Math.max(.6, X.fumf[0] - G.caen - .15), .7)); X.fumf.forEach((t, k) => at(t, a => m6CaeLanaSK(a, k ? .7 : 1, k))); X.botes.forEach((t, k) => at(t, a => m6CaeLanaSK(a, .32 - .08 * k, k + 5)));
  m6TocaSK(E, m6RejSK(G.cielo + .2, G.peligro + 2, .42, { fac: () => 1 }), { ver: 'caja', forma: [['A', 0, 2]], v: .8, hasta: G.peligro - .1 });
  [[86, 0], [81, .5], [89, 1.1]].forEach(([n, dt]) => at(G.durmiente + .7 + dt, a => m6PuaSK(n, a, .7, { dest: sonBusSK('cueva'), cents: -25 })));
  at(G.grandeE - .1, a => { tone(49, a, 1.3, .3, 'sine', 41, sonBusSK('sfxSala'), .01); noiseHit(a, .2, { type: 'lowpass', f: 300, vol: .12, brown: true, dest: sonBusSK('sfxSala') }); });
  m6TocaSK(E, m6RejSK(G.mira, t0 + 2, .27, { fac: () => 1 }), { ver: 'caja', forma: [['A', 0, 8]], v: .85, niv: m6NivSK({ habla: 1 }), hasta: t0 });
  at(X.silla[1], a => sonConBusSK('cueva', () => { sonCampanaSK(50, a, .9); sonCampanaSK(38, a, .6); }));
  at(G.dedal + .3, a => { m6PuaSK(69, a, .9, { dest: sonBusSK('lejos') }); m6PuaSK(69, a + .38, .45, { dest: sonBusSK('muylejos') }); m6PuaSK(69, a + .76, .25, { dest: sonBusSK('muylejos') }); });
  at(X.hilo, a => { sonRuidoSK(a, 1.2, { type: 'bandpass', f: 3400, f2: 4600, q: 6, vol: .02, atk: .05, rel: .1, dest: sonBusSK('sfx') }); [74, 76, 78, 79].forEach((n, i) => m6PuaSK(n + 12, a + i * .3, .4, { dest: sonBusSK('caja') })); });
  at(t0, a => sonRuidoSK(a, t2 - t0, { type: 'lowpass', f: 110, f2: 220, brown: true, vol: .02, vol2: .2, atk: Math.max(.3, t1 - t0), rel: Math.max(.3, t2 - t1), dest: sonBusSK('sfxSala') })); at(t0 + .2, a => m6LanaSK(a, t2 - t0, 1.2));
  at(ce, a => m6CanicaSK(a, cs - ce, 1.1, clamp((cp - ce) / Math.max(.1, cs - ce), .2, .8)));
  at(X.susto, a => { whoosh(a, .25, .35, 700, 1800); cloth(a, .2, .4); m6PuaSK(93, a + .02, .5, { dest: sonBusSK('caja'), cents: 30 }); });
  at(G.clic, a => m6LamparaSK(a, 1, true, X.clic - G.clic));
  [62, 66, 69, 74, 78, 81, 86].forEach((n, i) => at(G.dia + .1 + i * .08, a => sonConBusSK('caja', () => m6PuaSK(n + 12, a, .8 - i * .05)))); at(G.dia + .7, a => sonConBusSK('caja', () => [62, 66, 69].forEach(n => sonCelestaSK(n + 12, a, .4))));
  m6CadaSK(X.pasta + .3, G.END - .1, .45).forEach((t, k) => at(t, a => sonMasticaSK(a, .7, k)));
  { const [m0, m1] = X.motas; m6CadaSK(m0 + .05, Math.min(m1, X.corte) - .05, .23).forEach((t, k) => at(t, a => m6PuaSK([93, 98, 95, 100][k % 4], a, .22, { dest: sonBusSK('lejos'), cents: 20 }))); } }   /* las motas en el haz: brillitos hasta el corte */
/* 2 · EL REGIMIENTO: un tambor de hojalata lejos, a la izquierda; LA MARCHA A CÁMARA LENTA (tambor, corneta de juguete y caja) sobre la rejilla que se estira
   con la cuerda, con los pasos de hojalata de la columna; el que se para (la llave y el tirón: m6TironesSK); los ordenanzas lo agarran, lo llevan, lo echan
   y ¡clac! sobre los otros diez; el Coronel (una llamada de corneta, sus pasos rígidos y la cuerda que le chirría); la vuelta, la búsqueda de la llave en la
   espalda, las cabezas que se giran (oooh: chapas y un glissando de la caja). Desde el diálogo, la marcha sigue en la caja, sin corneta: entera cuando nadie
   habla, el bajo cuando se habla, nada con Grímr. La tapa, se pa… (tirón), el traqueteo del ordenanza, los saltitos de Pliego, la lengua, la firma y el
   sello, el gorro de papel, la bolsa (catorce botones), el Coronel se cuadra (tacón y tambor) y la cámara que sube (un arpegio) */
function m6RegSK(E, at) { const R = SKREG, X = SON_SK.SKREG, Gm = X.marcha;
  for (let t = R.tambor, k = 0; t < R.desfile - .2; t += 1.3, k++) at(t, a => m6TamborJugSK(a, .9, { dest: sonPanSK(sonBusSK('lejos'), -.6) }));
  m6TocaSK(E, Gm, { ver: 'marcha', forma: [['A', 0, 8], ['A', 0, 8], ['A', 0, 8], ['A', 0, 8]], corneta: I => I.b < 7 ? 1 : 0, tambor: I => I.b < 7 ? 1 : .45, v: .95, cae: m6CaeSK, niv: m6NivSK({ habla: 1 }), hasta: R.END - .4 });
  const pasos = X.pasos.length ? X.pasos : Gm.filter((t, j) => j % 3 === 0 && t < R.undosP);
  pasos.forEach((t, kk) => at(t + .02, a => { for (let i = 0; i < 3; i++) m6PasoLataSK(a + .025 * i + .02 * hsh(kk, i), .35, kk * 3 + i, { pan: -.4 + .4 * i }); }));
  m6CadaSK(X.llegan[0] + .1, X.llegan[1], .34).forEach((t, k) => at(t, a => m6PasoLataSK(a, .4, 80 + k, { pan: .3 })));   /* los ordenanzas llegan */
  at(X.coge[0], a => { m6HojalataSK(a, .7, 3); cloth(a + .05, .25, .4); }); at(X.coge[1], a => m6HojalataSK(a, .5, 4, { dur: .6 }));
  m6CadaSK(X.lleva[0], X.lleva[1], .34).forEach((t, k) => at(t, a => m6PasoLataSK(a, .45, 90 + k, { pan: .2 })));
  at(X.echan, a => whoosh(a, .3, .4, 500, 1400)); at(X.clac, a => { [0, .1, .17, .3].forEach((dt, i) => m6HojalataSK(a + dt, .8 - i * .15, 10 + i, { pan: .3 })); m6CrujeSK(a + .2, .6, 9, { dur: .5 }); });
  [57, 62, 66, 69].forEach((n, i) => at(X.coronel[0] - .9 + i * .18, a => sonConBusSK('caja', () => m6CornetaSK(n, a, i === 3 ? .7 : .16, .9))));
  for (let t = X.coronel[0] + .1, k = 0; t < X.coronel[1]; t += .55, k++) at(t, a => m6PasoLataSK(a, .8, k + 30)); at(X.coronel[1], a => { m6HojalataSK(a, .9, 33); m6CarracaSK(a + .1, 5, .5, .5); });
  at(X.vuelta[0], a => { whoosh(a, .35, .5, 500, 1500); cloth(a + .05, .3, .4); }); at(X.vuelta[1], a => m6HojalataSK(a, .5, 21));
  m6CadaSK(X.busca[0] + .15, X.busca[1], .4).forEach((t, k) => at(t, a => { m6HojalataSK(a, .25, 40 + k, { dur: .3 }); cloth(a, .12, .3); })); at(X.vuelve, a => cloth(a, .3, .4));
  { const [o0, o1] = X.oooh, n = Math.max(4, Math.round((o1 - o0) / .12)); for (let k = 0; k < n; k++) at(o0 + (o1 - o0) * (k + hsh(k, 611)) / n, a => m6HojalataSK(a, .18, 120 + k, { dur: .25, pan: (hsh(k, 613) - .5) * 1.6 }));
    [69, 71, 73, 74, 76, 78].forEach((nn, i) => at(o0 + i * (o1 - o0) / 6, a => m6PuaSK(nn + 12, a, .45, { dest: sonBusSK('caja') }))); }
  at(X.repasa, a => { m6HojalataSK(a, .3, 36, { dur: .5 }); m6CarracaSK(a + .15, 3, .3, .35); });   /* el Coronel repasa: le chirría la cuerda */
  at(X.senala, a => sonConBusSK('caja', () => m6CornetaSK(74, a + .05, .14, .5)));   /* «¡Un autónomo!» */
  m6CadaSK(X.aparte[0] + .1, X.aparte[1], .48).forEach((t, k) => at(t, a => m6PasoLataSK(a, .3, 170 + k, { pan: -.2 })));   /* se lo llevan aparte */
  at(X.inserto[0], a => paperFlip(a, .5)); at(X.inserto[1] - .1, a => paperFlip(a, .3));   /* el contrato entra y sale */
  at(X.tapa, a => m6TapaSK(a, 1)); at(X.sacude[0], a => m6PasoLataSK(a, .7, 140)); at(X.sacude[1], a => m6TraqueteoSK(a, Math.max(.6, X.sacude[2] - X.sacude[1]), 1)); at(X.sacude[2], a => m6HojalataSK(a, .7, 150));
  if (X.saltitos.length > 1) m6CadaSK(X.saltitos[0] + .1, X.saltitos[1], .3).forEach((t, k) => at(t, a => { m6PasoSK(a, .3, k + 160); paperFlip(a + .03, .15); }));
  at(X.lengua, a => m6LenguaSK(a, .8, 'saca'));
  at(X.firma[0], a => m6LapizSK(a, Math.max(.6, X.firma[2] - X.firma[0] - .2), 1, 3)); at(X.firma[2], a => { thump(a, .4, 160); noiseHit(a, .04, { type: 'bandpass', f: 900, q: 1.4, vol: .1, dest: sonBusSK('sfx') }); });
  at(X.gorro[0], a => { paperFlip(a, .9); paperFlip(a + .25, .6); }); at(X.gorro[1], a => cloth(a, .3, .4));
  at(X.bolsa[0], a => cloth(a, .25, .4)); at(X.bolsa[1], a => m6BotonesSK(a, 14, .9, .8, 1));
  at(X.cuadra, a => { m6HojalataSK(a, 1, 51); m6TamborJugSK(a + .05, .8, { dest: sonBusSK('sfxSala') }); m6TamborJugSK(a + .22, .6, { dest: sonBusSK('sfxSala') }); });
  [62, 66, 69, 74, 78, 81].forEach((n, i) => at(X.sube[0] + .2 + i * Math.max(.08, (X.sube[1] - X.sube[0]) / 7), a => m6PuaSK(n + 12, a, .45, { dest: sonBusSK('caja') }))); }
/* 3 · LAS DE ARRIBA: llegan andando; la escalera (un contrabajo lejos: es una pared); la cesta abajo; el VIAJE (la polea, en m6ViajesSK; el botón en la zarpa)
   y LOS ESCALONES QUE PASAN COMO PISOS: una púa más aguda por escalón; el gorro guardado; la cesta en el rellano; el Tentetieso (lo empujan, se mece y vuelve:
   ¡BONG! y el cabezazo, dos veces); Brusca y SKI por debajo. EL SALÓN: la puerta (un arpegio de celesta) y doce pares de ojos que la miran; EL MINUÉ DE
   PORCELANA (celesta, cucharillas, tazas y la caja), bajo la Marquesa solo el acompañamiento; sentarse, el té de visita (la tetera que no vierte nada, la
   taza, sorber aire), la servilleta. LA CONVERSACIÓN SERIA: casi nada, una púa suelta de vez en cuando; el toc, toc (lleno), el toc (éter), los doce pares de
   ojos, la grieta, los nudillos (hueca) y la mano negra. Luego, el minué otra vez, flojo, bajo el negocio; la lengua, la firma, el tapete, los botones; el
   clic que apaga la lámpara y tres púas que bajan: la noche */
function m6CorSK(E, at) { const C = SKCOR, X = SON_SK.SKCOR;
  m6CadaSK(X.pasos[0] + .1, X.pasos[1], .4).forEach((t, k) => { at(t, a => m6PasoSK(a, .5, k + 200)); at(t + .2, a => m6PezunaSK(a, .4, k)); });
  at(C.escalera + .2, a => sonConBusSK('sala', () => { m6ArcoSK(38, a, 3, .7, { atk: 1, rel: 1.2 }); m6ArcoSK(45, a + .4, 2.6, .4, { atk: 1, rel: 1.2 }); }));
  at(X.cestaAbajo, a => m6CestaSK(a, 1, 3));
  { const [t0, t1] = X.viaje, n = Math.max(2, Math.floor((t1 - t0) / .55)), ESC = [62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86, 88]; for (let k = 0; k < n; k++) at(t0 + .3 + k * (t1 - t0 - .3) / n, a => sonConBusSK('caja', () => { m6PuaSK(ESC[Math.min(ESC.length - 1, k)] + 12, a, .55); whoosh(a, .25, .12, 300, 900); })); }
  at(X.gorro, a => { paperFlip(a, .8); cloth(a + .2, .25, .4); }); at(X.cesta, a => { m6CestaSK(a, 1.2, 7); thump(a, .3, 120); });
  X.empuja.forEach((t, k) => at(t, a => { cloth(a, .2, .5); noiseHit(a, .04, { type: 'bandpass', f: 600, q: 1.3, vol: .1 + .05 * k, dest: sonBusSK('sfxSala') }); m6BongSK(a + .05, .3, .8); }));
  X.cabezazo.forEach((t, k) => { at(t - .45, a => whoosh(a, .4, .3 + .1 * k, 300, 900)); at(t, a => m6CabezazoSK(a, .8 + .25 * k)); });
  for (let t = X.pasa[0], k = 0; t < X.pasa[1]; t += .22, k++) at(t, a => m6PezunaSK(a, .7, k)); at(X.pasa[1], a => cloth(a, .4, .5));
  at(X.puerta, a => { m6CrujeSK(a, .5, 15, { dur: .6, f: 70, bp: 900 }); [62, 69, 74, 78, 81, 86].forEach((n, i) => sonConBusSK('caja', () => sonCelestaSK(n + 12, a + .1 + i * .09, .55 - i * .04))); }); at(X.ojosPuerta, a => m6OjosSK(a, .9, 12, 5));
  const niv = m6NivSK({ habla: 1 });
  m6TocaSK(E, X.minue, { ver: 'minue', forma: [['B', 0, 8], ['B', 0, 8]], tazas: 1, v: .9, cae: m6CaeSK, niv, hasta: C.toctoc - .4 });
  at(X.sienta, a => { m6CrujeSK(a, .7, 11, { dur: .35, f: 80, bp: 1100 }); m6PorcelanaSK(a + .3, .5, 2, { f: 1900 }); });
  at(X.tetera[0], a => { m6PorcelanaSK(a, .7, 3, { f: 1650, dur: 1.2 }); m6PorcelanaSK(a + .08, .4, 4, { f: 1700 }); sonRuidoSK(a + .2, Math.max(.4, X.tetera[1] - X.tetera[0] - .2), { type: 'highpass', f: 5000, vol: .006, atk: .2, rel: .3, dest: sonBusSK('sfxSala') }); });
  at(X.tetera[1], a => m6PorcelanaSK(a, .6, 5, { f: 2100 })); at(X.taza, a => m6PorcelanaSK(a, .5, 6, { f: 2400 }));
  at(X.bebe, a => noiseHit(a, .5, { type: 'bandpass', f: 1100, f2: 650, q: 1.5, vol: .05, atk: .15, dest: sonBusSK('sfx') })); at(X.bebe + .9, a => { m6PorcelanaSK(a, .8, 7, { f: 1900 }); m6PorcelanaSK(a + .05, .4, 8, { f: 1400 }); });
  at(X.servilleta, a => { m6ArrancaSK(a, 1, 2, { tela: true }); [0, 1, 2].forEach(k => sonMasticaSK(a + .35 + k * .31, .9, k + 3)); });
  /* la conversación: las púas sueltas (en la pentatónica de la caja de la Marquesa) */
  const sueltas = [[C.rellenoE + .3, 81], [C.tambienE + .4, 76], [C.ojos + 1.3, 78], [X.grieta + .3, 73], [C.queriaE + .2, 71], [C.elegidoE + .4, 69], [C.manonegra + 1.4, 57]];
  sueltas.forEach(([t, n], k) => at(t, a => m6PuaSK(n + 12, a, .75, { dest: sonBusSK(k === 2 || k === 3 ? 'sfxSala' : 'caja') })));
  X.toctoc.forEach((t, k) => at(t, a => m6TocSK(a, 1 - .1 * k, 'lleno'))); at(X.toc, a => m6TocSK(a, 1, 'eter')); at(X.ojos, a => m6OjosSK(a, 1, 12, 1));
  at(X.grieta, a => { noiseHit(a, .35, { type: 'bandpass', f: 5200, q: 4, vol: .02, atk: .1, dest: sonBusSK('sfx') }); tone(2637, a + .05, .5, .006, 'sine', 2620, sonBusSK('sfx'), .1); });
  at(X.nudillos, a => m6TocSK(a, 1, 'hueca')); at(X.manonegra, a => sonBrilloEterSK(a, .35, sonBusSK('sfx')));
  m6TocaSK(E, X.minue2, { ver: 'minue', forma: [['B', 0, 8], ['B', 0, 8], ['B', 0, 8]], tazas: .7, v: .7, cae: m6CaeSK, niv, hasta: C.clic - .1 });
  at(X.lengua[0], a => m6LenguaSK(a, .8, 'saca')); at(X.lengua[1], a => m6LapizSK(a, 1.2, 1, 5)); at(X.tapete[0], a => cloth(a, Math.max(.4, X.tapete[1] - X.tapete[0]), .7)); at(X.botones, a => m6BotonesSK(a, 14, 1.0, .8, 2));
  at(C.clic, a => m6LamparaSK(a, 1, false)); [74, 69, 62].forEach((n, i) => at(X.noche + .3 + i * .45, a => sonConBusSK('caja', () => m6PuaSK(n + 12, a, .7 - i * .1, { cents: -20 })))); }
/* 4 · EL ENREDO: MARCHA Y MINUÉ A DOBLE VELOCIDAD, uno por viaje (viajesSK(): abajo marcha, arriba minué), cada uno desde el principio y cortado en seco por la
   polea del siguiente: en la ráfaga apenas cabe una nota (y cada fogonazo, su golpe: el canto del tambor en la revista, la taza en la merienda). Las tres
   revistas (redoble y corneta), la cabra en la fila, el parte, el Coronel se cuadra (tacón y tambor), Pliego en su silla y los terrones; EL ERROR (el minué
   se corta: doce pares de ojos) y LA MUÑECA QUE SE DESMAYA (la cabeza en el plato); el otro error (la marcha se corta); el clavo y el cojín (re–mi♭ en el
   peine grave: el mismo ladrón), lo roído (los mismos dientes, y el contrabajo del Ratón); «Eso es precioso» (un acorde) */
function m6EnrSK(E, at) { const N = SKENR, X = SON_SK.SKENR, V = X.viajes, seg = [];
  for (let i = 1; i < V.length; i++) { const v = V[i], sig = V[i + 1] ? V[i + 1].t : N.END + .5;
    if (v.n === 23) seg.push([v.t, N.revistacabra, 'B'], [N.revistacabra, N.silla, 'A'], [N.silla, sig, 'B']);
    else if (v.n === 25) seg.push([v.t, N.error1, 'B']); else if (v.n === 26) seg.push([v.t, N.error2, 'A']); else if (v.n === 27) seg.push([v.t, N.cojin, 'B']);
    else seg.push([v.t, sig, v.dir < 0 ? 'A' : 'B']); }
  const niv = m6NivSK({ habla: 1 });
  seg.forEach(([t0, t1, p]) => m6TocaSK(E, m6RejSK(t0 + .04, t1 + 2, .15), { ver: p === 'A' ? 'marcha' : 'minue', forma: [[p, 0, 8], [p, 0, 8]], corneta: .8, tambor: .8, tazas: .7, v: .85, cae: m6CaeSK, niv, hasta: t1 - .03 }));
  X.fogonazos.forEach(([t, q], k) => at(t, a => q === 'revista' ? m6TamborJugSK(a, .5, { aro: true }) : m6PorcelanaSK(a, .35, k + 60, { f: 2000 })));
  X.revistas.forEach((t, k) => at(t, a => { m6TamborJugSK(a - .3, .5, { redoble: .3 }); sonConBusSK('caja', () => m6CornetaSK(69, a, .3, .6)); }));
  at(X.rafaga[0], a => whoosh(a, .35, .18, 900, 2200)); at(X.rafaga[1], a => m6TamborJugSK(a, .35, { aro: true }));   /* la ráfaga de viajes: entra y acaba */
  at(X.gorroBrusca, a => paperFlip(a, .45));   /* el gorro de papel, en la cabeza de Brusca */
  at(X.cabra, a => sonBalidoSK(a, .5, .6)); at(X.parte, a => { m6ArrancaSK(a, 1, 4); [0, 1, 2].forEach(k => sonMasticaSK(a + .35 + k * .3, .9, k + 7)); });
  at(X.cuadra, a => { m6HojalataSK(a, 1, 50); m6TamborJugSK(a + .05, .9, { dest: sonBusSK('sfxSala') }); m6TamborJugSK(a + .2, .7, { dest: sonBusSK('sfxSala') }); });
  at(X.silla, a => m6CrujeSK(a, .7, 13, { dur: .35, f: 90, bp: 1200 })); X.terrones.forEach((t, k) => { at(t, a => m6TerronSK(a, .9, 2 * k)); at(t + .17, a => m6TerronSK(a, .6, 2 * k + 1)); }); at(X.recoge, a => paperFlip(a, .8));
  at(X.ojos, a => m6OjosSK(a, 1, 12, 3)); at(X.ojos2, a => [0, .1, .17].forEach((dt, i) => m6HojalataSK(a + dt, .3, 60 + i, { dur: .3, pan: i - 1 }))); at(X.desmayo + .9, a => m6DesmayoSK(a, 1));
  [X.clavo, X.cojin].forEach(t => at(t, a => sonConBusSK('sala', () => { m6PuaSK(50, a, 1); m6PuaSK(51, a + .7, .9); m6ArcoSK(38, a, 2.2, .45, { atk: .6, rel: 1 }); })));
  X.roidos.forEach((t, k) => { at(t, a => m6RoeSK(a, 1.2, .9 - .15 * k, k)); at(t + .2, a => sonConBusSK('sala', () => { m6ArcoSK(38, a, .9, .6 - .1 * k, { atk: .2 }); m6ArcoSK(39, a + .9, 1.1, .6 - .1 * k, { atk: .2 }); })); });
  at(N.preciosoE + .1, a => sonConBusSK('caja', () => { [62, 66, 69, 74].forEach((n, i) => m6PuaSK(n + 12, a + i * .06, .6)); [66, 69, 74].forEach(n => sonCelestaSK(n + 12, a + .3, .35)); })); }
/* 5 · EL RODAPIÉ: Brusca olfatea; los pasos por las tablas barnizadas (y las pezuñas); el agujero: la corriente que entra y EL CONTRABAJO DEL RATÓN (re, y
   mi♭ en «Peligro. Dentro.»); el tema en menor, en grave, en los huecos del diálogo; entran (los pasos se van) */
function m6RodSK(E, at) { const O = SKROD, X = SON_SK.SKROD, [e0, e1] = X.entran;
  m6CadaSK(X.olfateo[0] + .3, X.olfateo[1], 1.3).forEach((t, k) => at(t, a => m6OlfateaSK(a, .9, 3, k)));
  at(X.pared, a => thump(a, .18, 70));   /* «La pared, sí.»: el contrapicado; un golpe sordo, por debajo de Grímr */
  for (let t = X.pasos0, k = 0; t < e1; t += .42, k++) { if (t > X.llegan && t < e0) continue;   /* en el agujero, hablando, no se anda */ const u = clamp((t - e0) / Math.max(.3, e1 - e0)); at(t, a => { m6PasoSK(a, .65 * (1 - .8 * u), k, { dest: u > 0 ? sonBusSK('lejos') : null }); m6PezunaSK(a + .2, .5 * (1 - .8 * u), k); }); }
  at(O.agujero, a => sonRuidoSK(a, O.END - O.agujero + .5, { type: 'bandpass', f: 230, f2: 380, q: .7, vol: .025, atk: 1.5, rel: 1, dest: sonBusSK('sfxSala') }));
  at(O.agujero + .4, a => sonConBusSK('sala', () => m6ArcoSK(38, a, O.dentro - O.agujero - .2, .7, { atk: 1.2 }))); at(O.dentro - .1, a => sonConBusSK('sala', () => m6ArcoSK(39, a, 2.6, .45, { atk: .3, trem: 6, f: 380 })));
  m6TocaSK(E, m6RejSK(O.dijiste, O.END + 2, .36), { ver: 'grave', forma: [['Am', 0, 8]], bus: 'cueva', v: .8, cae: m6CaeSK, niv: m6NivSK({ habla: 1 }), hasta: O.END }); }
/* 6 · EL TESORO: el tabique (el tic del mecanismo, más fuerte y con eco, y el polvo que cae); EL TEMA DE LA CASA EN GRAVE, en menor, con eco de tabique; la
   montaña que brilla (púas y celesta que suben); la Llave (una campana grave de latón); EL RATÓN: respira (tabRespiraSK: dentro y fuera, con los botones que
   se mueven) y sus bigotes, contrabajo con arco (re y mi♭). El brazo de porcelana. «Hace frío.» (el carámbano del capítulo 5, de recuerdo) y «...Hace polvo.»
   (un soplo de polvo). De puntillas (cada paso, un botón y una púa que sube); Pliego se sienta en los botones. EL CEPO: el muelle tenso (una nota que se
   tensa) y el óxido; el filo, la anilla, tirar… ¡CLAC! con los cuatro rebotes por la pared (los de tesTiemposSK). EL OJO (el contrabajo crece) y LA
   PERSECUCIÓN (contrabajo marcato, peine grave, timbal y tambor; un golpe en cada corte; la Llave a rastras, las uñas, cada botón que pierde Pliego, las
   pezuñas); Pliego se queda atrás, la boca encima, el brazo dentro, el CRAC y el éter. Masticar una vez, LA CARA (silencio y una púa), el pfff, frotarse y
   huir; Brusca asiente; contar los botones, echárselos (doce), y ordenarlos por colores (el tema de la casa, por fin en mayor) */
function m6TesSK(E, at) { const S = SKTES, X = SON_SK.SKTES, niv = m6NivSK({ habla: 1 });
  [0, .4, .8].forEach((dt, k) => at(X.llegan + dt, a => m6PasoSK(a, .35, k + 40, { dest: sonBusSK('cuevaFx') })));   /* salen del agujero */
  for (let t = S.A + .7, k = 0; t < X.clac; t += 1.1 + .9 * hsh(k, 801), k++) at(t, a => noiseHit(a, .02, { type: 'bandpass', f: 3000 + 2000 * hsh(k, 803), q: 4, vol: .012, dest: sonBusSK('cuevaFx') }));
  m6TocaSK(E, X.grave, { ver: 'grave', forma: [['Am', 0, 8], ['Am', 0, 8], ['Am', 0, 8]], bus: 'cueva', v: .9, cae: m6CaeSK, niv, hasta: S.cepo - .2 });
  at(X.montana + .3, a => sonConBusSK('caja', () => { [62, 66, 69, 74, 78, 81, 86, 90, 93].forEach((n, i) => m6PuaSK(n + 12, a + i * .07, .55)); [74, 81, 86].forEach((n, i) => sonCelestaSK(n + 12, a + .7 + i * .1, .35)); }));
  at(X.llave, a => sonConBusSK('cueva', () => { sonCampanaSK(50, a, 1.4); sonCampanaSK(38, a + .02, 1); }));
  for (let c = Math.ceil(X.raton / 3.8) * 3.8, k = 0; c < X.clac + 1; c += 3.8, k++) { const kk = k, w = m6HablanSK(c, c + 3.8) > .1 ? .5 : 1; at(c, a => m6RespiraSK(a, w)); at(c + 1.35, a => m6BotonesSK(a, 3, .25, .35 * m6CedeSK(c + 1.35, .4), kk + 9, { dest: sonBusSK('sfxSala') })); }   /* bajo las voces respira más bajo */
  for (let t = X.raton + .3, k = 0; t < S.cepo - 1; t += 4.6, k++) at(t, a => sonConBusSK('sala', () => m6ArcoSK(k % 3 === 2 ? 39 : 38, a, 4.2, .45, { atk: 1.2, rel: 1 })));
  at(X.brazo, a => m6PorcelanaSK(a, .8, 9, { f: 1580, dur: 2.2 }));
  at(X.frio - .3, a => m6CarambanoSK(a, .5)); at(S.polvo - .2, a => m6PolvoSK(a, .8));
  { const ESC = [50, 52, 53, 55, 57, 58, 60, 62]; for (let t = X.puntillas + .1, k = 0; t < X.sentado - .1; t += .38, k++) at(t, a => { m6BotonSK(a, .45, k + 80, { dest: sonBusSK('sfxSala') }); sonConBusSK('cueva', () => m6PuaSK(ESC[k % ESC.length] + 12, a, .5)); }); }
  at(X.sentado, a => m6BotonesSK(a, 10, .6, .7, 3, { dest: sonBusSK('sfxSala') }));
  at(S.cepo, a => { const du = Math.max(.5, X.clac - S.cepo - .15), d = m6BajoVozSK(sonBusSK('sfx'), a, S.cepo, du, .12); tone(1318.5, a, du, .01, 'sine', 1400, d, du * .7); tone(2637, a, du, .003, 'sine', 2800, d, du * .8); m6CrujeSK(a + .3, .6, 21, { dur: .7, f: 120, bp: 1500 }); m6CrujeSK(a + 1.6, .5, 22, { dur: .6, f: 140, bp: 1600 }); });
  at(X.desenvaina, a => { noiseHit(a, .4, { type: 'bandpass', f: 3000, f2: 6000, q: 2, vol: .06, atk: .05, dest: sonBusSK('sfx') }); tone(2400, a + .35, .7, .012, 'sine', 2390, sonBusSK('sfx'), .002); });
  at(X.gancho, a => { m6HojalataSK(a, .3, 70, { dur: .3 }); tone(3100, a, .3, .01, 'sine', null, sonBusSK('sfx'), .001); }); at(X.tira, a => noiseHit(a, Math.max(.3, X.clac - X.tira - .05), { type: 'bandpass', f: 900, f2: 1400, q: 1.5, vol: .06, atk: .1, dest: sonBusSK('sfxSala') }));
  at(X.clac, a => m6CepoSK(a, .8, X.eco.map(t => t - X.clac)));
  at(X.ojo, a => { const du = Math.max(.6, X.persecucion - X.ojo); noiseHit(a, .15, { type: 'bandpass', f: 600, f2: 1200, q: 3, vol: .05, atk: .05, dest: sonBusSK('sfxSala') }); sonConBusSK('sala', () => { m6ArcoSK(38, a, du, .9, { atk: du - .3, rel: .1 }); m6ArcoSK(39, a + .4, du - .4, .6, { atk: Math.max(.2, du - .6), rel: .1 }); }); });
  { const t0 = X.persecucion, t1 = X.boca, du = t1 - t0; m6TocaSK(E, m6RejSK(t0, t1 + 1, .13, { fac: () => 1 }), { ver: 'persigue', forma: [['Am', 0, 8], ['Am', 0, 8]], bus: 'sala', v: .9, hasta: t1 });
    at(t0, a => { m6ArrastraSK(a, du, 1); m6UnasSK(a, du, 1.1, 1, { rate: 16 }); }); for (let t = t0 + .1, k = 0; t < t1; t += .18, k++) at(t, a => m6PezunaSK(a, .5, k, { pan: .4 }));
    [X.nave, X.vuelta].forEach(t => at(t, a => { sonConBusSK('sala', () => sonTimbalSK(38, a, 1)); m6TamborJugSK(a, .6); }));
    X.botonesPliego.forEach((t, k) => { if (k % 3 === 0 || hsh(k, 861) > .8) at(t, a => m6BotonSK(a, .22 + .14 * hsh(k, 863), k + 200, { pan: -.4 + .2 * hsh(k, 865) })); });   /* textura: uno de cada tres, más alguno suelto */ at(X.frena, a => whoosh(a, .4, .25, 1200, 500)); }
  /* los gestos de la carrera (tesSaltoSK, tesVueltaSK): el salto por encima del botón, la caída con la Llave, el botón que se tumba, el derrape y la Llave que suelta */
  if (typeof tesSaltoSK === 'function') { const [j0, j1] = tesSaltoSK(), tv = tesVueltaSK().tv; at(j0 + .06, a => whoosh(a, .35, .22, 500, 1400)); at(j1 - .06, a => { thump(a, .4, 100); m6HojalataSK(a + .02, .45, 91, { dur: .3 }); m6BotonSK(a + .1, .5, 92, { dest: sonBusSK('sfxSala') }); });
    at(tv - .42, a => noiseHit(a, .4, { type: 'bandpass', f: 1500, f2: 600, q: 2, vol: .08, atk: .03, dest: sonBusSK('sfxSala') })); at(tv - .02, a => { m6HojalataSK(a, .6, 93, { dur: .5 }); thump(a, .3, 90); }); }
  at(S.atras + .3, a => m6BotonesSK(a, 8, .8, .7, 5, { dest: sonBusSK('sfxSala') }));
  at(X.boca, a => { const du = Math.max(.4, X.crac - X.boca); m6BocaSK(a, du, 1); sonConBusSK('sala', () => m6ArcoSK(39, a, du, .6, { trem: 9, atk: .3, rel: .05 })); });
  at(X.vuelve, a => whoosh(a, .3, .6, 600, 2000)); at(X.mete, a => { cloth(a, .2, .4); noiseHit(a, .15, { type: 'lowpass', f: 600, vol: .08, brown: true, dest: sonBusSK('sfxSala') }); });
  at(X.crac, a => m6CracSK(a, .65)); at(S.eter, a => sonEterSK(a, 2.2, .2, { dest: m6BajoVozSK(sonBusSK('sfx'), a, S.eter, 2.4, .45) }));   /* bajo «Antebrazo derecho. Se anota.», el éter cede */
  at(X.mastica, a => m6MasticaGrandeSK(a, 1)); at(S.quieto + .5, a => m6PuaSK(81, a, .7, { dest: sonBusSK('cuevaFx'), cents: 30 })); at(X.pfff, a => m6PfffSK(a, 1, .7));
  at(X.retrocede, a => { m6FrotaSK(a, 1.8, 1); m6UnasSK(a + .3, 1.8, .8, 2, { rate: 10, pan: [0, .9], fade: true }); });
  at(X.asiente, a => sonBalidoSK(a, .35, .4));
  X.cuenta.forEach((t, k) => at(t, a => { m6BotonSK(a, .6, k + 300, { dest: sonBusSK('sfxSala'), pan: .2 }); if (k % 2 === 0) sonConBusSK('cueva', () => sonPizzSK(38 + [0, 2, 3, 5, 7, 8, 10][(k / 2) % 7], a, .5, .3)); }));
  at(S.bolsa - .2, a => sonConBusSK('sala', () => m6ArcoSK(38, a, 1.2, .5, { atk: .2 }))); at(X.bolsa, a => cloth(a, .3, .5)); if (X.echa.length) { const e0 = Math.min(...X.echa), e1 = Math.max(...X.echa); at(e0, a => m6BotonesSK(a, X.echa.length, Math.max(.3, e1 - e0), .7, 6, { dest: sonBusSK('sfxSala') })); }   /* los doce, como una cascada */
  m6CadaSK(X.ordena, S.END - .1, .26).forEach((t, k) => at(t, a => m6BotonSK(a, .4, k + 400, { dest: sonBusSK('sfxSala'), pan: -.5 + (k % 6) * .2 })));
  m6TocaSK(E, m6RejSK(S.ordena + .2, S.END + 2, .24), { ver: 'grave', forma: [['A', 0, 2]], bus: 'cueva', v: .85, cae: m6CaeSK, hasta: S.END }); }
/* 7 · EL RELLANO: la Llave a rastras (tres tramos); LOS DOS EJÉRCITOS: la marcha por la izquierda y el minué por la derecha, a la vez, cada vez más lentos y
   más graves (la cuerda: 0,16 → 0), y la taza que gira en su plato cada vez más despacio; el tambor que carga, a tumbos; ¡SE PARAN!: el disco que se para y
   todas las llaves; DE `silencio` A `irnos`, NADA. Sin cuerda: los botones que se cuentan. TRES PALABRAS POR VUELTA: la carraca de dar cuerda y tres notas
   (marcha, minué, marcha), cada una más grave, que se paran con la línea. La tira de papel pintado, la placa de latón (un brillo), el gurruño, el silencio,
   el ariete (corre, ¡clonc!, la Llave entra), TRES VUELTAS DE LLAVE (cada una un escalón: re, fa#, la, en el instante en que la vuelta acaba) y LAS TAPAS: EL
   MECANISMO QUE ARRANCA y EL VALS ENTERO, por primera vez, con todo (hasta el ojo de la Durmiente); la taza que se cae; el clic de la lámpara; el rellano
   que gira; las parejas */
function m6RelSK(E, at) { const L = SKREL, X = SON_SK.SKREL, niv = m6NivSK({ habla: 1 }), ojo = SON_SK.SKCOB.ojo;
  at(X.salen, a => cloth(a, .2, .3));   /* salen */
  X.arrastra.forEach(([a0, a1], k) => at(a0, a => m6ArrastraSK(a, Math.max(.4, a1 - a0), k === 1 ? .5 : .6, m6BajoVozSK(sonBusSK('sfxSala'), a, a0, a1 - a0, .3))));   /* el arrastre cede bajo las voces («Cuerda general…») */
  m6TocaSK(E, m6RejSK(L.ejercitos, L.paran + 6, .42), { ver: 'marcha', forma: [['A', 0, 8], ['A', 0, 8]], corneta: .7, tambor: .8, v: .8, pan: -.55, cae: m6CaeSK, niv, hasta: L.paran });
  m6TocaSK(E, m6RejSK(L.ejercitos + 1.3, L.paran + 6, .3), { ver: 'minue', forma: [['B', 0, 8], ['B', 0, 8], ['B', 0, 8]], tazas: .6, v: .8, pan: .55, cae: m6CaeSK, niv, hasta: L.paran });
  { const [z0, z1] = X.taza; let t = z0, g = .07, k = 0; while (t < z1 - .02 && k < 300) { const kk = k; at(t, a => m6PorcelanaSK(a, .18 + .1 * hsh(kk, 831), kk + 500, { f: 2300, dur: .4, pan: .35 })); t += g; g *= 1.045; k++; } }
  at(X.taza[2], a => { m6PorcelanaSK(a, .9, 520, { f: 1900, pan: .3 }); m6PorcelanaSK(a + .11, .6, 521, { f: 2500, pan: .3 }); m6PorcelanaSK(a + .19, .35, 522, { f: 1700, pan: .3 }); thump(a, .15, 300); });
  { let a = X.cargan, g = .16; while (a < L.paran - .1) { const t = a; at(t, x => m6TamborJugSK(x, .5, { dest: sonBusSK('sfxSala') })); a += g; g *= 1.12; } }
  at(L.paran, a => m6DiscoParaSK(a, L.silencio - L.paran - .05, 1));
  at(X.cuentaBotones[0], a => cloth(a, .25, .35)); [0, .4, .75, 1].forEach((u, k) => at(X.cuentaBotones[0] + .2 + u * (X.cuentaBotones[1] - X.cuentaBotones[0] - .2), a => m6BotonSK(a, .5, k + 540, { dest: sonBusSK('sfxSala') })));
  const tres = [[L.rindase, L.rindaseP, 'A'], [L.romp, L.rompP, 'B'], [L.rompas, L.rompasP, 'A']];
  X.vueltas.forEach(t => at(t, a => m6CarracaSK(a, 7, 1.1, .9)));
  tres.forEach(([t0, t1, p], k) => { const ns = p === 'A' ? [74, 69, 74] : [78, 79, 81], du = t1 - t0, T = [0, .3, .68].map(u => t0 + .05 + u * du);
    T.forEach((t, i) => at(t, a => sonConBusSK('caja', () => { const n = ns[i] - 1.3 - .5 * i - .3 * k; m6PuaSK(n + 12, a, .8); if (p === 'A') { m6CornetaSK(n, a, Math.min(.5, du * .3), .6); m6TamborJugSK(a, .5); } else sonCelestaSK(n + 12, a, .5, { dur: 1 }); }))); });
  at(X.papel[0], a => m6PapelSK(a, X.papel[1] - X.papel[0], 1)); at(X.placa, a => m6LatonSK(a, .7, m6BajoVozSK(sonBusSK('cuevaFx'), a, X.placa, 2.5, .3)));
  at(X.gurruno, a => { for (let k = 0; k < 9; k++) noiseHit(a + k * .05 + .03 * hsh(k, 841), .05, { type: 'bandpass', f: 1800 + 2400 * hsh(k, 843), q: 1, vol: .035, dest: sonBusSK('sfx') }); });
  at(X.carrera[0], a => { const du = X.carrera[1] - X.carrera[0]; m6ArrastraSK(a, du, .8); for (let k = 0; k < du / .2; k++) m6PasoSK(a + k * .2, .5, k + 60); }); at(X.clonc, a => m6CerraduraSK(a, 1));
  X.gira.forEach((t, k) => { const du = Math.max(.4, X.giras[k] - t); at(t, a => m6GiraSK(a, du / .85, 1, k)); });
  at(X.tapas[0], a => m6MecanismoSK(a, Math.max(.6, X.tapas[1] - X.tapas[0]), 1));
  const V = X.vals, Gv = m6RejSK(V.t0, ojo + 2, V.e8, { fac: () => 1 });
  m6TocaSK(E, Gv, { ver: 'vals', forma: [['A', 0, 8], ['B', 0, 8], ['A', 0, 8], ['B', 0, 8], ['A', 0, 8], ['B', 0, 8]], corneta: 1, tambor: 1, v: 1, niv: m6NivSK({ habla: 1, siempre: a => a < SKCOB.A }), hasta: ojo - .02 });
  at(X.clic, a => m6LamparaSK(a, .9, true)); at(X.giraRellano, a => sonRuidoSK(a, 4.2, { type: 'bandpass', f: 380, q: 1.2, vol: .02, atk: 1, rel: 1.5, dest: sonBusSK('cuevaFx') }));
  m6CadaSK(X.parejas[0], X.parejas[1], .25).forEach((t, k) => at(t, a => m6PasoLataSK(a, .2, k + 560, { pan: (hsh(k, 851) - .5) * 1.4 }))); }
/* 8 · LA PAGA: el vals sigue (bajo las voces, solo el acompañamiento); las señas; los sacos (golpe y tintineo; la montaña: uno tras otro, cada vez más
   deprisa); el suelo que brilla; EL CLIC del ojo de la Durmiente (el vals se acaba ahí); el suelo que se abre, la caída y el túnel, entre una lluvia de botones */
function m6CobSK(E, at) { const X = SON_SK.SKCOB;
  X.senas.forEach(t => at(t, a => { whoosh(a, .3, .2, 600, 1400); cloth(a, .2, .3); }));
  X.sacos.forEach((t, k) => { const v = (k < 4 ? 1 : .5) * m6CedeSK(t, .25); at(t, a => m6SacoSK(a, v, k)); });
  at(X.brilla, a => sonBrillaSK(a, Math.max(1, X.ojo - X.brilla), 1)); at(X.ojo, a => m6OjoSK(a, 1.1, true));
  at(X.abre, a => { m6CrujeSK(a, .8, 31, { dur: .4, f: 60, bp: 600 }); thump(a + .2, .5, 90); noiseHit(a + .2, .1, { type: 'lowpass', f: 500, vol: .12, brown: true, dest: sonBusSK('sfxSala') }); });
  at(X.caen, a => { sonCaeVacioSK(a, Math.max(.6, X.tunel[1] - X.caen), 1); m6LluviaSK(a, Math.max(.6, X.tunel[1] - X.caen), .8, 1); }); at(X.tunel[0], a => sonTunelSK(a, Math.max(.6, X.tunel[1] - X.tunel[0]) + .4, .5)); }
/* 9 · EL SIGUIENTE SALTO: el almacén de pasada (el vals, de lejos, en la caja; el acorde de Grímr en el armonio; un clac de dominó lejísimos); el frasco
   que se llena (su brillo y un plop) y lo que se escribe; las pelusas que pasan; ATERRIZAN: el golpe, el calor (la lava, en filmBedsSK), Y LOS MARTILLOS
   CORTAN EL VALS: los seis martinetes a compás (los golpes de relTiemposSK: los mismos de la forja), y sobre ellos EL TEMA DE LA COMPAÑÍA GRIS (zanfona,
   marcos, chien y voces graves); la silueta: el cuerno grave y, al quedar entera, la tuba de Brann (re la re, la del capítulo 1) */
function m6SalSK(E, at) { const Z = SKSAL, X = SON_SK.SKSAL, F = X.forja, beat = 60 / F.bpm, b0 = X.brann - 1.3, b1 = (Z.brannE ?? X.brann + 1.8) + .2;   /* «...Brann.» (bajito): la forja calla */
  m6TocaSK(E, m6RejSK(Z.A + .2, X.aterriza + 2, .19, { fac: () => 1 }), { ver: 'caja', forma: [['A', 0, 8]], bus: 'lejos', v: 1.4, hasta: X.aterriza });
  at(Z.A + .3, a => sonConBusSK('sala', () => sonArmonioSK([33, 45, 51, 58], a, X.aterriza - Z.A - .6, .5, { atk: 1.2, rel: .4, aire: .6 })));
  at(Z.A + 1.8, a => { const d = sonPanSK(sonBusSK('muylejos'), .5); tone(122, a, .16, .05, 'sine', 80, d, .003); noiseHit(a, .09, { type: 'lowpass', f: 380, vol: .04, brown: true, dest: d }); });
  at(X.llena, a => { sonFrascoSK(a, .7); m6PlopSK(a + .1, .8); }); at(X.escribe[0], a => m6LapizSK(a, Math.max(.5, X.escribe[1] - X.escribe[0]), .8, 7));
  at(X.pasan[0], a => { whoosh(a, Math.max(.3, X.pasan[1] - X.pasan[0]), .2, 900, 2500); tone(3600, a + .3, .06, .012, 'sine', 4500, sonBusSK('sfx'), .004); });
  at(X.aterriza, a => { sonAterrizaSK(a, 1.1); sonRuidoSK(a, 2, { type: 'lowpass', f: 160, brown: true, vol: .25, vol2: .08, atk: .1, rel: 1.4, dest: sonBusSK('sfxSala') }); });
  for (const g of X.golpes) { if (g.t >= b0 && g.t < b1) continue; const v = (g.k % 2 ? .45 : .8) * m6CedeSK(g.t, .15), p = clamp(g.x / 3000, -1, 1) * .8; at(g.t, a => m6YunqueSK(a, v, { pan: p })); }
  for (let t = X.aterriza + .4, k = 0; t < Z.END; t += .3 + .4 * hsh(k, 821), k++) { const w = .015 * m6CedeSK(t, .2); at(t, a => noiseHit(a, .02, { type: 'highpass', f: 2500 + 2500 * hsh(k, 823), vol: w, dest: sonBusSK('sfxSala') })); }
  { const t0 = F.t0 + 2 * beat * Math.max(1, Math.ceil(1.1 / (2 * beat))); sonTocaSK(E, { tema: M6_GRIS_SK, ver: 'trinchera', t0, compas: 2 * beat, forma: [['A', 0, 4], ['A', 0, 4], ['A', 0, 4]], voces: true, v: .9, hasta: X.brann - 1.2 }); }
  at(b1 + .05, a => { m6YunqueSK(a, 1.1, { pan: -.2 }); sonConBusSK('mus', () => sonTubaSK(38, a, .9, 1.1)); });   /* y vuelve: un martillazo y el re de Brann */
  at(X.silueta[0], a => sonCuernoSK(38, a, 2.4, 1.1, sonBusSK('sala'))); [[38, 0], [33, .45], [38, .9]].forEach(([n, dt]) => at(X.silueta[1] + dt, a => sonConBusSK('mus', () => sonTubaSK(n, a, .38, 1.1)))); }
/* 10 · SE ANOTA: la losa, Grímr (en m6GrimrSK), UN MARTILLAZO MUY LEJOS con su eco y los créditos: el tema en folk */
function m6FinSK(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1));
  at(X.martillo, a => { m6YunqueSK(a, 1.4, { dest: sonBusSK('muylejos') }); m6YunqueSK(a + .55, .6, { dest: sonPanSK(sonBusSK('muylejos'), -.5) }); m6YunqueSK(a + 1.1, .3, { dest: sonPanSK(sonBusSK('muylejos'), .5) }); });
  sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, m6TiemposSK()); } catch (e) { console.warn('sonido · tiempos', e); }
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', m6GrimrSK); parte('el tic', m6TicsSK); parte('los tirones', m6TironesSK); parte('el montaplatos', m6ViajesSK);
  parte('SKGRA', m6GraSK); parte('SKREG', m6RegSK); parte('SKCOR', m6CorSK); parte('SKENR', m6EnrSK); parte('SKROD', m6RodSK); parte('SKTES', m6TesSK); parte('SKREL', m6RelSK); parte('SKCOB', m6CobSK); parte('SKSAL', m6SalSK); parte('SKFIN', m6FinSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL ECO ===================================================================== */
/* la mezcla del capítulo: el volumen, la voz, los ambientes por sitio, el agache, el recorte por escena (antes del compresor), la ganancia tras él (post) y el
   ECO por sitio (0…1: el tabique, el pasillo, la forja) */
const MEZCLA6_SK = { vol: 3.0, voz: 1.5,
  amb: { room: { pradera: .008, escalera: .01, salon: .009, casa: .009, pasillo: .011, rellano: .01, almacen: .01, fin: .006 }, hondo: { tabique: .014, pasillo: .006, forja: .012, almacen: .008, nada: .006 },
    aire: { pradera: .003, rellano: .002, tabique: .002, pasillo: .003 }, lava: { forja: .05 } },
  racha: ['aire'],
  agache: { def: .3, grimr: .16, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKGRA: 1.82, SKREG: 1.88, SKCOR: 1.76, SKENR: 1.72, SKROD: 1.8, SKTES: 1.9, SKREL: 1.85, SKCOB: 1.6, SKSAL: 1.32, SKFIN: 1.05 },
  post: { SKGRA: 1.04, SKREG: 1.12, SKCOR: 1.04, SKENR: 1.03, SKROD: 1.05, SKTES: 1.05 },
  eco: { tabique: .6, pasillo: .35, rellano: .15, forja: .3, almacen: .45 } };
function filmAudioInitSK() { const ac = AU.ac, M = sonMasterSK(MEZCLA6_SK);
  /* LOS LECHOS: la habitación (grave), lo hondo (el tabique, la forja), el aire (a rachas) y LA LAVA (un rumor muy grave que burbujea) */
  auBed('room', AU.brown, 'lowpass', 220, .5); auBed('hondo', AU.brown, 'lowpass', 110, .7); auBed('aire', AU.white, 'bandpass', 2400, .35); auBed('lava', AU.brown, 'lowpass', 75, .8);
  /* EL ECO (el del almacén del capítulo 5): lo que sale de los efectos y un hilo de las voces, por dos retardos en anillo, oscuros y abiertos a los lados;
     la música no entra (así el silencio del rellano no deja cola). El nivel lo pone filmBedsSK según el sitio (MEZCLA6_SK.eco) */
  { const en = ac.createGain(), vz = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), d1 = ac.createDelay(1), d2 = ac.createDelay(1), f1 = ac.createGain(), sal = ac.createGain(), p1 = ac.createStereoPanner(), p2 = ac.createStereoPanner();
    hp.type = 'highpass'; hp.frequency.value = 260; lp.type = 'lowpass'; lp.frequency.value = 1300; d1.delayTime.value = .37; d2.delayTime.value = .26; f1.gain.value = .34; sal.gain.value = 0; p1.pan.value = -.55; p2.pan.value = .55; vz.gain.value = .2;
    M.S.so.connect(en); AU.voz.connect(vz); vz.connect(en); en.connect(hp); hp.connect(lp); lp.connect(d1); d1.connect(d2); d2.connect(f1); f1.connect(d1); d1.connect(p1); d2.connect(p2); p1.connect(sal); p2.connect(sal); sal.connect(AU.master); M.m6eco = sal; } }
function filmBedsSK(t, n) { const r = sonMezclaSK(t, n, SON_SK, MEZCLA6_SK), M = MUS_SK; if (r && M.m6eco) M.m6eco.gain.setTargetAtTime(r.mudo ? 0 : (MEZCLA6_SK.eco[r.P] ?? 0), n, r.corte || r.mudo ? .05 : .3); }
