/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» (el cruce con Ramiro Lagos) · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente CC
   Los instrumentos de la serie, sus versiones del tema, el máster y la mezcla de cada cuadro son los de ../../src/30_musica.js; la cabecera, sonCabeceraSK. Aquí,
   lo del especial (prefijo mc, nombres en CR): LA BANDA DE RAMIRO (que no viene en el montaje: está reescrita aquí, nota por nota, de sus películas), los
   sonidos de Almagre y de Rejilla, los tiempos (SON_SK) y la partitura escena a escena. Da filmEventsSK(), filmAudioInitSK() y filmBedsSK(t, n) a 99_pelicula.js.
   LA BANDA DE RAMIRO (de «Licencia para graznar», «Panorama para mordisquear», «Sin tiempo para marchitarse», «Dr. No Consta»)
     · EL TEMA DE RAMIRO (MC_RIFF_CR, el riff de espías: mi menor que sube con la sexta mayor y vuelve, cuatro compases de 4/4 en corcheas con swing; Em · Em ·
       D · C). Aquí, en género de espías y nada más: CONTRABAJO que camina (mcBajoCR), ESCOBILLAS (mcEscobillaCR: barrido en cada negra, golpe en 2 y 4, roce
       en el tresillo) y METALES CON SORDINA (sonMetalesSK mute: los golpes en el «y» del 2 y la trompeta con la melodía), con el vibráfono de espías arriba.
       mcBandaCR(E, {ver: 'espias', tim: 'banda' | 'bar' (piano y saxo) | 'vibes' (solo vibráfono, sin golpes)}).
     · EL ACORDE DE ESPÍAS (mcEspiasCR): mi menor con séptima mayor y novena, en trémolo de vibráfono, con el contrabajo en mi y la sordina.
     · EL TEMA DEL BAR TEQUILA (MC_BLUES_CR, el de «Panorama»): blues lento en do menor de doce compases en 12/8, saxo (mcSaxoCR), piano (mcPianoCR), contrabajo
       y escobillas; bajo cada línea de Tequila que narra, el acorde largo del narrador (mcNarraCR) y la banda se queda en bajo y escobillas.
     · LA MEGAFONÍA DE SINERGIA: el ding-dong (mi · sol · do, mcDingDongCR) por la bocina (mcBocinaCR: la tele del escaparate, la pared de la planta cien, el
       tejado); SU VOZ es una cinta lenta: sus letras se callan y suenan aquí (mcMegaVozCR: la nota de su bleep un pelo más grave y más larga, con el
       bamboleo de la cinta, por la bocina y con el rebote de la planta vacía); el atasco, ding · ding · ding (mcDingCR, cada vez más bajo) y la cinta que
       vuelve (mcVuelveCR). Y el hilo musical gris de Sinergia (mcHiloCR), bajísimo, por los altavoces.
     · EL CUAC DE RAMIRO (mcCuacCR): el de sus películas (una sierra a 300 Hz que cae, por un paso de banda en 1100 Hz), seco, uno. Las letras de «...Cuac.»
       se callan y suena él.
   LAS MÚSICAS DEL ESPECIAL
     · ALMAGRE (SKEST): el amanecer en el estanque sin música (agua, pájaros); al aparecer el pato, EL ACORDE DE ESPÍAS; desde «Lagos.», el tema de Ramiro
       (contrabajo y escobillas bajo las voces; la trompeta, solo donde no se habla) y, tras «Ramiro Lagos.», las cuatro primeras notas en el piano.
       SKI EN ALMAGRE (la plaza): EL TEMA DE SKI TOCADO POR LA BANDA DE RAMIRO, A DESTIEMPO (mcBandaCR ver 'destiempo'): la banda swinguea en 4/4 y la trompeta
       toca el 6/8 de SKI en corcheas rectas, un pelo tarde y a su aire; cada frase de seis cae en un sitio distinto del compás.
     · REJILLA (SKNOV): la lluvia (lechos), el ding-dong, la cinta lenta de la megafonía y el hilo gris; el atasco (SKNOV.ding1…3).
     · TRES MANERAS (SKTRE.musica): UNA PIEZA EN TRES PARTES, el tema de Ramiro tres veces, y cada parte acaba en EL MISMO GOLPE DE PLATILLO (mcPlatilloCR):
       1, el bar (piano y saxo, como blues lento; la banda se para con el vaso); 2, la plaza (la banda entera, y el tema de SKI tropezando por debajo); 3, el
       banco (contrabajo, escobillas y vibráfono). Los dos primeros platillos llegan tras un redoble; EL TERCERO LLEGA SIN GOLPE PREVIO (silencio y ¡plas!).
     · EL TEJADO (SKORI): la lluvia, más fuerte fuera de la marquesina; el chuc-chuc del escáner (mcChucCR) y, en la pelea, LOS DOS TEMAS A LA VEZ, POR FIN A
       COMPÁS (mcBandaCR ver 'dos', en 12/8: el contrabajo y el trombón con sordina tocan el riff de Ramiro, en re; la trompeta y el vibráfono, el tema de SKI;
       dos compases de SKI por cada uno de Ramiro), con el chuc-chuc en el 1 y el 3 y acelerando con él. SKORI.silencio: solo la lluvia. La mano en el
       cristal: la música se calla, la máquina se ahoga (cada chuc más lento y más grave) y se para.
     · EL BAR (SKDIE): el tema del Bar Tequila, piano y saxo. LA CAÍDA (SKRET, SKDIE): el túnel y la caída al vacío de la serie.
   LOS INSTANTES FINOS: los publican las escenas (estTiemposSK, novTiemposSK, treTiemposSK, oriTiemposSK, dieTiemposSK… cualquier <prefijo>TiemposSK()) como
     {SKEST: {clave: segundo…}, …}; se leen con guarda (mcTiemposCR); lo que falte sale de las marcas de 07_dialogos.js. Las claves, su forma y su reserva, en
     mcTiemposCR (nu = un instante; par = [desde, hasta…]; li = una lista, y [] = «no suena»).
   NADA DE ESTO SE HA ESCUCHADO: está medido (pruebas/audio.js: LUFS por escena, picos y la voz frente al resto), no oído.
   ===================================================================== */
/* ===================================================================== LA BANDA DE RAMIRO: LOS INSTRUMENTOS ===================================================================== */
/* el contrabajo pizzicato: la cuerda (triángulo que se apaga y un seno debajo), el armónico del pellizco y el dedo */
function mcBajoCR(n, at, v = 1, dur = .6, dest) { const f = NT(n), d = sonDestSK(dest); tone(f, at, dur, .1 * v, 'triangle', f * .996, d, .006); tone(f, at, dur * 1.1, .07 * v, 'sine', null, d, .01);
  tone(f * 2, at, .08, .024 * v, 'triangle', f * 1.92, d, .002); noiseHit(at, .025, { type: 'bandpass', f: 500 + f, q: 1.4, vol: .022 * v, dest: d }); }
/* las escobillas: 'barre' (el barrido en círculo, en cada negra) · 'golpe' (en 2 y 4) · 'roce' (el tresillo del swing) */
function mcEscobillaCR(at, v = 1, tipo = 'barre', dest) { const d = sonDestSK(dest);
  if (tipo === 'barre') noiseHit(at, .5, { type: 'bandpass', f: 4200, q: .7, vol: .012 * v, atk: .2, dest: d });
  else if (tipo === 'golpe') { noiseHit(at, .14, { type: 'bandpass', f: 2600, q: .7, vol: .032 * v, atk: .006, dest: d }); noiseHit(at, .2, { type: 'highpass', f: 5000, vol: .013 * v, atk: .01, dest: d }); }
  else noiseHit(at, .06, { type: 'highpass', f: 6500, vol: .011 * v, atk: .01, dest: d }); }
/* el piano de bar: triángulo (y otro un pelo desafinado: la sala), la octava en pulso estrecho que se apaga deprisa (el ataque) y el macillo */
function mcPianoCR(n, at, v = 1, dur = 1.6, dest) { const f = NT(n), d = sonDestSK(dest), dd = Math.max(.25, dur), k = n < 50 ? 1.3 : 1;
  tone(f, at, dd, .045 * v * k, 'triangle', null, d, .003); tone(f * 1.003, at, dd * .8, .015 * v, 'triangle', null, d, .003); tone(f * 2, at, Math.min(.45, dd * .35), .01 * v, 'pulse12', null, d, .002);
  tone(Math.min(f * 3, AU.ac.sampleRate * .45), at, .12, .004 * v, 'sine', null, d, .002); noiseHit(at, .012, { type: 'bandpass', f: Math.min(6000, f * 5), q: 2, vol: .008 * v, dest: d }); }
/* el saxo tenor: sierra por un paso bajo que se abre al soplar y una nariz en 1,1 kHz; entra desde un cuarto de tono abajo, vibrato tarde; o.cae (se cae al
   final de las notas largas) · o.suave (entra despacio) · o.dest */
function mcSaxoCR(n, at, dur, v = 1, o = {}) { const ac = AU.ac, os = ac.createOscillator(), lp = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), g = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain(), f = NT(n), d = Math.max(.08, dur),
    amp = .036 * v, atk = o.suave ? Math.min(.35, d * .4) : .04, dest = sonDestSK(o.dest), fin = at + d + .12;
  os.type = 'sawtooth'; os.frequency.value = f; os.detune.setValueAtTime(-55, at); os.detune.linearRampToValueAtTime(0, at + .07);
  if (o.cae && d > .5) { os.detune.setValueAtTime(0, at + d - .16); os.detune.linearRampToValueAtTime(-110, at + d + .06); }
  vib.frequency.value = 4.8; vg.gain.setValueAtTime(0, at); vg.gain.setValueAtTime(0, at + Math.min(.3, d * .5)); vg.gain.linearRampToValueAtTime(d > .5 ? 14 : 4, at + d); vib.connect(vg); vg.connect(os.detune);
  lp.type = 'lowpass'; lp.Q.value = 1.6; lp.frequency.setValueAtTime(f * 1.5, at); lp.frequency.linearRampToValueAtTime(f * 3.2 + 500, at + .09); lp.frequency.linearRampToValueAtTime(f * 2.4 + 350, at + d);
  pk.type = 'peaking'; pk.frequency.value = 1100; pk.Q.value = 1.2; pk.gain.value = 5;
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(amp, at + atk); g.gain.linearRampToValueAtTime(amp * .8, at + Math.max(atk + .01, d * .7)); g.gain.linearRampToValueAtTime(0, at + d + .08);
  os.connect(lp); lp.connect(pk); pk.connect(g); g.connect(dest); os.start(at); vib.start(at); os.stop(fin); vib.stop(fin);
  noiseHit(at, Math.min(.3, d), { type: 'bandpass', f: Math.min(3000, f * 3), q: 1.2, vol: .006 * v, atk: .03, dest }); }
/* la trompeta con sordina (la melodía de espías) */
function mcTrompetaCR(n, at, dur, v = 1, dest) { sonMetalesSK([n], at, Math.max(.1, dur), .85 * v, { mute: true, brillo: 2900, dest }); }
/* EL ACORDE DE ESPÍAS: mi menor con séptima mayor y novena (mi · sol · si · re# · fa#), en trémolo de vibráfono, con el contrabajo en mi, la sordina y un platillo
   que se abre. tr: transporte (semitonos) */
function mcEspiasCR(at, v = 1, dur = 2.2, tr = 0, dest) { const d = sonDestSK(dest); mcBajoCR(40 + tr, at, 1.2 * v, Math.max(1, dur), d);
  [64, 67, 71, 75, 78].forEach((n, i) => sonVibrafonoSK(n + tr, at + i * .025, dur + .6, .65 * v, { motor: 6.5, dest: d }));
  sonMetalesSK([55 + tr, 59 + tr, 63 + tr, 66 + tr], at, dur * .8, .7 * v, { mute: true, brillo: 2200, atk: .12, dest: d });
  sonRuidoSK(at, dur, { type: 'highpass', f: 6000, vol: .002 * v, vol2: .012 * v, atk: dur * .8, rel: .2, dest: d }); }
/* EL GOLPE DE PLATILLO de «Tres maneras» (el mismo las tres veces): platillo, timbal, contrabajo en mi, la sordina en sfz y un golpe sordo */
function mcPlatilloCR(at, v = 1) { const d = sonBusSK('mus'); sonPlatoSK(at, 1.25 * v, 3, d); sonTimbalSK(40, at, 1.1 * v, d); mcBajoCR(40, at, 1.4 * v, 1.6, d); thump(at, .5 * v, 60);
  sonMetalesSK([52, 59, 63, 66], at, .3, 1.1 * v, { mute: true, sfz: true, dest: d }); sonVibrafonoSK(76, at, 2.6, .5 * v, { motor: 6.5, dest: d }); }
/* ===================================================================== LA BANDA DE RAMIRO: LOS TEMAS ===================================================================== */
/* EL TEMA DE RAMIRO: [corchea desde el principio de los cuatro compases, nota, corcheas] en mi menor (Em · Em · D · C), como en «Licencia para graznar» */
const MC_RIFF_CR = [[0, 64, 1], [1, 67, 1], [2, 69, 1], [3, 71, 2], [5, 73, 1], [6, 71, 1], [7, 69, 1], [8, 67, 2], [10, 64, 1], [11, 66, 1], [12, 67, 3], [15, 71, 1],
  [16, 76, 2], [18, 74, 1], [19, 71, 1], [20, 69, 2], [22, 67, 1], [23, 69, 1], [24, 71, 4], [28, 64, 4]];
/* los acordes del riff, compás a compás: el bajo (raíz en la octava 2), si es menor, y el voicing de los golpes (sin fundamental: novenas, de espías) */
const MC_RIFF_AC_CR = [{ r: 40, m: true, v: [55, 59, 62, 66] }, { r: 40, m: true, v: [55, 59, 62, 66] }, { r: 38, m: false, v: [54, 57, 60, 64] }, { r: 36, m: false, v: [52, 55, 59, 62] }];
/* EL TEMA DEL BAR TEQUILA (el de «Panorama»): doce compases (m: Cm9 · iv: Fm9 · vi: A♭9 · v: G7♭9); mel = [tresillo desde el principio de la forma (12 por
   compás), nota, tresillos]; comp = el piano (sin fundamental); narra = el acorde del narrador; colchon = lo que sostiene el saxo si el piano lleva la melodía */
const MC_BLUES_CR = { acordes: ['m', 'iv', 'm', 'm', 'iv', 'iv', 'm', 'm', 'vi', 'v', 'm', 'v'], raiz: { m: 48, iv: 41, vi: 44, v: 43 },
  comp: { m: [58, 62, 63, 67], iv: [56, 60, 63, 67], vi: [54, 58, 60, 63], v: [53, 56, 59, 62] },
  narra: { m: [36, 63, 67, 70, 74], iv: [41, 63, 67, 68, 72], vi: [44, 60, 63, 66, 70], v: [43, 65, 68, 71, 74] }, colchon: { m: 63, iv: 68, vi: 66, v: 65 },
  mel: [[0, 67, 3], [3, 70, 2], [5, 72, 7], [12, 75, 3], [15, 72, 2], [17, 70, 1], [18, 68, 6], [24, 67, 2], [26, 66, 1], [27, 65, 2], [29, 63, 7],
    [39, 60, 2], [41, 63, 1], [42, 65, 2], [44, 66, 1], [45, 67, 3], [48, 68, 3], [51, 72, 3], [54, 75, 6], [60, 77, 2], [62, 75, 1], [63, 72, 3], [66, 70, 2], [68, 68, 4],
    [72, 67, 6], [78, 63, 2], [80, 62, 1], [81, 60, 3], [93, 70, 3], [96, 72, 3], [99, 68, 2], [101, 66, 1], [102, 63, 6], [108, 71, 3], [111, 68, 3], [114, 65, 3], [117, 62, 3],
    [120, 63, 3], [123, 62, 2], [125, 60, 7], [132, 67, 3], [135, 71, 3], [138, 74, 3], [141, 68, 3]] };
/* el hilo musical gris de Sinergia: fa mayor, cuatro acordes (F · Dm · Gm · C7) y una melodía que no va a ninguna parte */
const MC_HILO_CR = { ac: [[41, [57, 60, 65]], [38, [57, 62, 65]], [43, [58, 62, 67]], [36, [58, 64, 67]]], mel: [[0, 72, 2], [2, 69, 2], [4, 70, 2], [6, 67, 2]] };
/* una corchea con swing de tresillo (la de dentro cae en el tercer tresillo): s corcheas desde el principio de un compás de 4/4 que dura B */
function mcSwingCR(s, B) { return (Math.floor(s / 2) + (s % 2 ? 2 / 3 : 0)) * B / 4; }
/* un bajo que camina: raíz, quinta, tercera (o la séptima menor del blues) y la nota de al lado de la siguiente raíz; todo entre re2 y re3 */
function mcCaminaCR(r, sig, menor, blues) { const f = n => { while (n > 50) n -= 12; while (n < 38) n += 12; return n; }, r3 = f(r + (blues ? 10 : menor ? 3 : 4)); return [f(r), f(r + 7), r3, Math.abs(f(sig) - 1 - r3) <= Math.abs(f(sig) + 1 - r3) ? f(sig) - 1 : f(sig) + 1]; }
/* LA BANDA: mcBandaCR(E, o) toca compás a compás. o.bars = [t0, t1, …, tn] (los n compases y dónde acaba el último: pueden acelerar) · o.ver:
     'espias'    el tema de Ramiro (4/4 con swing). o.tim: 'banda' (trompeta con sordina, vibráfono arriba y golpes de sordina en el «y» del 2 y en el 4) ·
                 'bar' (saxo con la melodía, piano en los golpes) · 'vibes' (el vibráfono solo con la melodía, sin golpes). o.ski: el tema de SKI tropezando
                 por debajo (vibráfono grave, a destiempo). o.k0 (el compás del riff por el que empieza) · o.tr (transporte)
     'destiempo' el tema de SKI tocado por la banda de Ramiro: el contrabajo y las escobillas en 4/4 con swing; la trompeta (o el vibráfono, o.tim 'vibes')
                 con el 6/8 de SKI en corcheas rectas (corchea = media negra de la banda), un pelo tarde y desigual. El bajo sigue la armonía de SKI donde va la
                 melodía. o.partes: las partes del tema de SKI en orden (['A', 'B'])
     'dos'       LOS DOS A LA VEZ, A COMPÁS: 12/8 (cuatro negras con puntillo); el contrabajo y el trombón con sordina con el riff de Ramiro en re; la trompeta y el
                 vibráfono con el tema de SKI (dos compases de 6/8 por cada uno de 12/8; o.partes); escobillas en tresillo; el vibráfono marca el acorde de SKI
     'blues'     el tema del Bar Tequila (12/8; cada compás, una vuelta de la forma desde o.de); o.piano(b): el piano lleva la melodía en ese compás
   o.nivel(b) → 0 (calla), 1 (solo contrabajo y escobillas, bajitos), 2 (todo) · o.mel(b) (¿melodía en el compás b?) · o.v · o.bus ('mus') · o.desde/o.hasta */
function mcBandaCR(E, o) { const bars = o.bars, n = bars.length - 1, v = o.v ?? 1, bus = o.bus || 'mus', desde = o.desde ?? -1e9, hasta = o.hasta ?? 1e9, tr = o.tr ?? 0, tim = o.tim || 'banda';
  const put = (t, f) => { if (t >= desde - 1e-4 && t < hasta - 1e-4) E.push([t, a => sonConBusSK(bus, () => f(a))]); };
  const niv = b => (o.nivel ? o.nivel(b) : 2), mel = b => niv(b) > 1 && (!o.mel || o.mel(b)), roce = b => (o.ver === 'dos' || o.ver === 'blues') ? 3 : 4;
  /* lo común: el contrabajo (las notas que se le den) y las escobillas, en cada negra de cada compás */
  const ritmo = (b, t0, B, beats, notas, w) => { const q = B / beats; for (let j = 0; j < beats; j++) { const t = t0 + j * q, nb = notas ? notas[j] : null;
      if (nb != null) put(t, a => mcBajoCR(nb, a, .62 * w * v, q * .85)); put(t, a => mcEscobillaCR(a, .9 * w * v, 'barre')); if (j % 2) put(t, a => mcEscobillaCR(a, w * v, 'golpe'));
      put(t + q * 2 / 3, a => mcEscobillaCR(a, .7 * w * v, 'roce')); } };
  if (o.ver === 'espias') for (let b = 0; b < n; b++) { const L = niv(b); if (!L) continue; const t0 = bars[b], B = bars[b + 1] - t0, kk = ((o.k0 ?? 0) + b) % 4, A = MC_RIFF_AC_CR[kk], S = MC_RIFF_AC_CR[(kk + 1) % 4], w = L > 1 ? 1 : .6;
    ritmo(b, t0, B, 4, mcCaminaCR(A.r + tr, S.r + tr, A.m), w);
    if (L > 1 && tim === 'banda') { put(t0 + mcSwingCR(3, B), a => sonMetalesSK(A.v.map(x => x + tr), a, B / 8, .55 * v, { mute: true, sfz: true })); put(t0 + mcSwingCR(6, B), a => sonMetalesSK(A.v.map(x => x + tr), a, B / 10, .35 * v, { mute: true, sfz: true })); }
    if (L > 1 && tim === 'bar') { put(t0, a => A.v.forEach((x, i) => mcPianoCR(x + tr, a + i * .012, .42 * v, B * .45))); put(t0 + mcSwingCR(5, B), a => A.v.forEach((x, i) => mcPianoCR(x + tr, a + i * .012, .28 * v, .3))); }
    if (mel(b)) for (const [s, nn, d] of MC_RIFF_CR) { if (Math.floor(s / 8) !== kk) continue; const p = s % 8, t = t0 + mcSwingCR(p, B), du = Math.max(.08, t0 + mcSwingCR(p + d, B) - t - .03), m = nn + tr;
      if (tim === 'bar') put(t, a => mcSaxoCR(m - 12, a, du, .9 * v, { cae: d >= 4 }));
      else if (tim === 'vibes') put(t, a => sonVibrafonoSK(m + 12, a, du + 1, .75 * v, { motor: 5.5 }));
      else put(t, a => { mcTrompetaCR(m, a, du * .9, v); sonVibrafonoSK(m + 12, a, du + .6, .22 * v, { motor: 5.5 }); }); }
    if (o.ski && L > 1) { const P = TEMA_SK.A, e = B / 8; for (let k = 0; k < 2; k++) for (const [p, nn, d] of P.mels[(b * 2 + k) % 8]) { const tt = t0 + (k * 6 + p) * e * (8 / 12) * 1.0 + (hsh(b * 13 + p, 51) - .3) * .09;
        put(tt, a => sonVibrafonoSK(nn - 12, a, d * e, .5 * v, { seco: true })); } } }
  if (o.ver === 'destiempo') { const partes = o.partes || ['A'], T0 = bars[0], q0 = (bars[n] - T0) / (n * 4), e = q0 / 2, N = [];   /* la corchea de SKI: media negra media de la banda */
    partes.forEach((pt, ip) => TEMA_SK[pt].mels.forEach((bar, k) => bar.forEach(([p, nn, d]) => N.push([((ip * 8 + k) * 6 + p) * e, nn, d * e, ip * 8 + k, pt]))));
    const total = partes.length * 8 * 6 * e, acorde = t => { const u = ((t - T0) % total + total) % total, kb = Math.floor(u / (6 * e)), pt = partes[Math.floor(kb / 8) % partes.length], acs = TEMA_SK[pt].acs[kb % 8]; return acs[acs.length > 1 && (u / e) % 6 >= 3 ? 1 : 0]; };
    for (let b = 0; b < n; b++) { const L = niv(b); if (!L) continue; const t0 = bars[b], B = bars[b + 1] - t0, A = acorde(t0 + .01), S = acorde(bars[b + 1] + .01), w = L > 1 ? 1 : .6;
      ritmo(b, t0, B, 4, mcCaminaCR(A.r, S.r, false), w);
      if (L > 1 && tim !== 'vibes') put(t0 + mcSwingCR(3, B), a => sonMetalesSK(A.n.map(x => x + 12), a, B / 8, .4 * v, { mute: true, sfz: true })); }
    for (let r = 0; ; r++) { let fuera = false; for (const [u, nn, d, kb] of N) { const t = T0 + r * total + u; if (t >= bars[n]) { fuera = true; break; } let b = 0; while (b < n - 1 && t >= bars[b + 1]) b++;
        if (!mel(b)) continue; const late = .04 + .07 * hsh(kb * 7 + u * 3, 61), oct = hsh(kb * 5 + u, 63) < .08 ? -12 : 0, du = Math.max(.1, d * .92);
        if (tim === 'vibes') put(t + late, a => sonVibrafonoSK(nn + 12 + oct, a, du + .8, .7 * v, { motor: 5.5 })); else put(t + late, a => mcTrompetaCR(nn + 12 + oct, a, du, .9 * v)); }
      if (fuera || r > 40) break; } }
  if (o.ver === 'dos') { const partes = o.partes || ['A', 'B'];
    for (let b = 0; b < n; b++) { const L = niv(b); if (!L) continue; const t0 = bars[b], B = bars[b + 1] - t0, u = B / 12, kk = b % 4, w = L > 1 ? 1 : .6;
      ritmo(b, t0, B, 4, null, w);
      for (const [s, nn, d] of MC_RIFF_CR) { if (Math.floor(s / 8) !== kk) continue; const p = s % 8, t = t0 + (3 * Math.floor(p / 2) + (p % 2 ? 2 : 0)) * u, du = Math.max(.1, d * 1.5 * u * .92), m = nn - 2 - 24;
        put(t, a => mcBajoCR(m, a, .75 * w * v, du + .15)); if (L > 1) put(t, a => sonMetalesSK([m + 12], a, du, .45 * v, { mute: true, brillo: 1700 })); }
      for (let h = 0; h < 2; h++) { const kS = b * 2 + h, pt = partes[Math.floor(kS / 8) % partes.length], P = TEMA_SK[pt], acs = P.acs[kS % 8], ts = t0 + h * 6 * u;
        acs.forEach((A, j) => { if (L > 1) put(ts + j * 3 * u, a => A.n.forEach((x, i) => sonVibrafonoSK(x + 12, a + i * .01, 3 * u * (acs.length > 1 ? 1 : 2), .32 * v, { motor: 5 }))); });
        if (mel(b)) for (const [p, nn, d] of P.mels[kS % 8]) { const t = ts + p * u, du = Math.max(.1, d * u * .92); put(t, a => { mcTrompetaCR(nn + 12, a, du, v); sonVibrafonoSK(nn + 12, a, du + .5, .2 * v, { motor: 5 }); }); } } } }
  if (o.ver === 'blues') { const Z = MC_BLUES_CR;
    for (let b = 0; b < n; b++) { const L = niv(b); if (!L) continue; const t0 = bars[b], B = bars[b + 1] - t0, tri = B / 12, ix = ((o.de ?? 0) + b) % 12, ch = Z.acordes[ix], R = Z.raiz[ch], sig = Z.raiz[Z.acordes[(ix + 1) % 12]], w = L > 1 ? 1 : .55;
      const piano = o.piano && o.piano(b); ritmo(b, t0, B, 4, mcCaminaCR(R, sig, true, true), w);
      if (L > 1) for (const [p, ww, d] of (piano ? [[0, .45, 1.8]] : [[0, .5, 1.8], [5, .32, .35], [11, .32, .35]])) put(t0 + p * tri, a => Z.comp[ch].forEach((x, i) => mcPianoCR(x, a + i * .012, ww * v, d)));
      if (mel(b)) for (const [s, nn, d] of Z.mel) { if (Math.floor(s / 12) !== ix) continue; const t = t0 + (s % 12) * tri, du = d * tri;
        if (piano) put(t, a => mcPianoCR(nn, a, .7 * v, Math.max(.6, du * 1.4))); else put(t, a => mcSaxoCR(nn, a, du * .95, .9 * v, { cae: d >= 6 })); }
      if (piano && L > 1) put(t0, a => mcSaxoCR(Z.colchon[ch], a, B * .9, .3 * v, { suave: true })); } } }
/* el acorde largo del narrador (Tequila): la fundamental grave y arriba la novena, arpegiadas despacio, por encima de su voz */
function mcNarraCR(at, dur, ch = 'm', v = 1) { const ns = MC_BLUES_CR.narra[ch] || MC_BLUES_CR.narra.m, d = sonBusSK('sala');
  mcPianoCR(ns[0], at, .3 * v, dur * .9, d); ns.slice(1).forEach((x, i) => mcPianoCR(x, at + .05 + i * .045, .38 * v, dur, d)); }
/* el acorde final del bar: el piano arpegiado, el contrabajo, el saxo que se queda en `sax` y un barrido largo */
function mcFinalBarCR(at, v = 1, sax = 72, dur = 3.3) { const d = sonBusSK('mus'); MC_BLUES_CR.narra.m.forEach((x, i) => mcPianoCR(x, at + i * .035, (i ? .5 : .75) * v, dur + 1, d)); mcBajoCR(36, at, .9 * v, 2.4, d);
  mcSaxoCR(sax, at + .04, dur, .8 * v, { dest: d }); mcEscobillaCR(at, .7 * v, 'golpe', d); noiseHit(at, 1.4, { type: 'bandpass', f: 4300, q: .7, vol: .014 * v, atk: .5, dest: d }); }
/* EL HILO MUSICAL GRIS (por los altavoces de Sinergia): de t0 a t1, compás de `c` s; o.bocina ('pared' | 'tele') */
function mcHiloCR(E, t0, t1, o = {}) { const c = o.c ?? 2.4, v = o.v ?? 1, H = MC_HILO_CR, at = (t, f) => { if (t < t1 - .05) E.push([t, f]); };
  for (let k = 0, t = t0; t < t1 - .05; k++, t += c) { const [r, ns] = H.ac[k % 4], tt = t;
    at(tt, a => { const d = mcBocinaCR(o.bocina || 'pared', 'mus'); tone(NT(r + 12), a, c * .45, .06 * v, 'triangle', null, d, .01); ns.forEach((x, i) => tone(NT(x), a + i * .01, c * .8, .016 * v, 'triangle', null, d, .03)); });
    at(tt + c / 2, a => { const d = mcBocinaCR(o.bocina || 'pared', 'mus'); tone(NT(r + 19), a, c * .4, .045 * v, 'triangle', null, d, .01); ns.forEach((x, i) => tone(NT(x), a + i * .01, c * .4, .01 * v, 'triangle', null, d, .03)); });
    if (k % 2 === 0) for (const [p, x, d] of H.mel) at(tt + p * c / 8, a => sonVibrafonoSK(x - (k % 4 ? 2 : 0), a, d * c / 8 + .5, .45 * v, { motor: 0, dest: mcBocinaCR(o.bocina || 'pared', 'mus') })); } }
/* ===================================================================== SINERGIA: LA BOCINA, LA MEGAFONÍA Y EL ATASCO ===================================================================== */
/* una bocina (en caché por salto): 'tele' (el altavoz del televisor del escaparate: estrecho, con zumbido) · 'pared' (la de la planta cien: sin graves, nasal, con
   la sala) · 'tejado' (al aire, bajo la lluvia). que: 'voz' (al bus de las voces), 'mus' (a la música) o 'sfx' */
function mcBocinaCR(tipo = 'pared', que = 'sfx') { return sonNodoSK('mc:bocina:' + tipo + ':' + que, () => { const ac = AU.ac, en = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), x = ac.createGain(), sal = [x];
  const tl = tipo === 'tele'; hp.type = 'highpass'; hp.frequency.value = tl ? 520 : 400; hp.Q.value = .8; lp.type = 'lowpass'; lp.frequency.value = tl ? 3000 : 3400; lp.Q.value = .9; pk.type = 'peaking'; pk.frequency.value = tl ? 1700 : 1250; pk.Q.value = 1.4; pk.gain.value = tl ? 8 : 6;
  en.connect(hp); hp.connect(pk); pk.connect(lp); lp.connect(x); x.gain.value = 1;
  x.connect(que === 'voz' ? AU.bV : que === 'mus' ? AU.bM : AU.bS); if (que !== 'voz' && tipo === 'pared') { const y = ac.createGain(); y.gain.value = .4; lp.connect(y); y.connect(que === 'mus' ? MUS_SK.salaIn : MUS_SK.salaFx); sal.push(y); }
  return { en, sal }; }).en; }
/* EL DING-DONG de Sinergia: mi · sol · do (1,3 s) con el clic del micrófono que se abre */
function mcDingDongCR(at, v = 1, tipo = 'pared') { const d = mcBocinaCR(tipo, 'sfx'); noiseHit(at, .22, { type: 'bandpass', f: 1400, q: 3, vol: .05 * v, atk: .01, dest: d });
  [76, 79, 72].forEach((n, k) => { const f = NT(n), a0 = at + .08 + k * .4; tone(f, a0, k === 2 ? 1.1 : .7, .07 * v, 'sine', null, d); tone(f * 2, a0, .3, .02 * v, 'sine', null, d); tone(f * 3.01, a0, .12, .008 * v, 'sine', null, d); tone(f, a0, .35, .012 * v, 'square', null, d); }); }
/* un panel nuevo del anuncio en la tele (el clic del rótulo y un «tin» de la sintonía, cada uno en otra nota) */
function mcPanelCR(at, v = 1, k = 0) { const d = mcBocinaCR('tele', 'sfx'), f = NT([79, 76, 81, 74, 83, 72][k % 6]); noiseHit(at, .015, { type: 'bandpass', f: 2400, q: 3, vol: .04 * v, dest: d }); tone(f, at + .02, .35, .03 * v, 'sine', null, d, .003); tone(f * 2, at + .02, .12, .008 * v, 'sine', null, d, .002); }
/* un «ding» del atasco (k = 0, 1, 2: cada uno un pelo más bajo y más corto, como una cinta que se para) */
function mcDingCR(at, v = 1, k = 0, tipo = 'pared') { const d = mcBocinaCR(tipo, 'sfx'), f = NT(76) * (1 - .025 * k); tone(f, at, .55 - .1 * k, .08 * v, 'sine', f * (1 - .01 * k), d); tone(f * 2, at, .2, .02 * v, 'sine', null, d); tone(f, at, .25, .014 * v, 'square', null, d);
  noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 4, vol: .04 * v, dest: d }); }
/* la cinta vuelve (después del atasco): arranca desde abajo (la sierra que sube) y el clic */
function mcVuelveCR(at, v = 1, tipo = 'pared') { const d = mcBocinaCR(tipo, 'sfx'); tone(90, at, .4, .05 * v, 'sawtooth', 620, d, .05); noiseHit(at, .35, { type: 'bandpass', f: 900, f2: 2400, q: 1.4, vol: .03 * v, atk: .2, dest: d });
  noiseHit(at + .4, .015, { type: 'bandpass', f: 2600, q: 4, vol: .06 * v, dest: d }); }
/* UNA LETRA DE LA MEGAFONÍA: la nota de su bleep (b = {t, f, vol, dur}) por la bocina, una cinta lenta: un pelo más grave, un tercio más larga y con el bamboleo
   de la cinta (fija por letra: la frase ondula); en la planta vacía, el rebote (tres ecos). El compresor aplasta los picos: para que se oiga, se sostiene */
function mcMegaVozCR(at, b, tipo = 'pared', v = 1) { const ac = AU.ac, d = mcBocinaCR(tipo, 'voz'), dur = b.dur * 1.35, wow = 1 + .012 * Math.sin(b.t * 4.1) + .006 * Math.sin(b.t * 11.3), f = b.f * .97 * wow;
  const ecos = tipo === 'tele' ? [[0, 1]] : tipo === 'tejado' ? [[0, 1], [.14, .28], [.29, .09]] : [[0, 1], [.11, .4], [.23, .17], [.36, .07]];
  for (const [dt, w] of ecos) { const os = ac.createOscillator(), g = ac.createGain(), a0 = at + dt, pk = b.vol * 2.3 * v * w; oscW(os, 'square'); os.frequency.setValueAtTime(f, a0); os.frequency.linearRampToValueAtTime(f * .985, a0 + dur);
    g.gain.value = 0; g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(pk, a0 + .005); g.gain.setValueAtTime(pk, a0 + dur * .7); g.gain.linearRampToValueAtTime(0, a0 + dur); os.connect(g); g.connect(d); os.start(a0); os.stop(a0 + dur + .02); }
  if (tipo === 'tele') noiseHit(at, dur, { type: 'bandpass', f: 4200, q: .8, vol: .004 * v, dest: d }); }
/* EL CUAC DE RAMIRO (el de sus películas): una sierra a 300 Hz que cae a 234 por un paso de banda en 1100 Hz; seco, uno. Por el bus de las voces: es su voz */
function mcCuacCR(at, v = 1, f = 300) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * .78, at + .16);
  bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 3; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.16 * v, at + .015); g.gain.setValueAtTime(.16 * v, at + .12); g.gain.setTargetAtTime(0, at + .14, .03);
  o.connect(bp); bp.connect(g); g.connect(AU.bV); o.start(at); o.stop(at + .32); noiseHit(at, .14, { type: 'bandpass', f: 1250, q: 2, vol: .03 * v, dest: AU.bV }); }
/* ===================================================================== LOS SONIDOS DE ALMAGRE ===================================================================== */
/* ¡CHOF!: algo que cae al estanque. tam: 'ski' · 'cabra' (más pequeño) · 'cofre' (Pliego: grave, de madera) · 'fuente' (SKI en la fuente: piedra y agua que rebosa) */
function mcChofCR(at, v = 1, tam = 'ski', s = 0) { const d = sonBusSK('sfxSala'), k = { ski: 1, cabra: 1.4, cofre: .68, fuente: .9 }[tam] || 1, w = v * (tam === 'cabra' ? .7 : 1);
  noiseHit(at, .45 / k + .1, { type: 'lowpass', f: 1200 * k, f2: 220 * k, brown: true, vol: .42 * w, atk: .006, dest: d }); noiseHit(at, .3, { type: 'bandpass', f: 2400 * Math.sqrt(k), f2: 700, q: .7, vol: .2 * w, atk: .004, dest: d });
  tone(120 * k, at, .5 / k, .3 * w, 'sine', 45 * k, d, .004); thump(at, .8 * w / k, 70 * k);
  for (let j = 0; j < 12; j++) { const h = hsh(j + s * 13, 701), a = at + .12 + .9 * h * h, f = (1400 + 2200 * hsh(j, 703 + s)) * Math.sqrt(k); tone(f, a, .05, .014 * w * (1 - .6 * h), 'sine', f * .6, d, .002); }
  sonRuidoSK(at + .05, 1.1, { type: 'highpass', f: 3400, vol: .05 * w, vol2: .003 * w, atk: .03, rel: .9, dest: d });
  if (tam === 'cofre') { tone(240, at + .02, .12, .1 * v, 'triangle', 170, d, .002); noiseHit(at + .02, .05, { type: 'bandpass', f: 800, q: 2, vol: .12 * v, dest: d }); }
  if (tam === 'fuente') { noiseHit(at, .05, { type: 'bandpass', f: 500, q: 1.5, vol: .2 * v, dest: d }); sonRuidoSK(at + .3, 1.6, { type: 'bandpass', f: 1500, q: .7, vol: .05 * v, vol2: .01 * v, atk: .2, rel: 1, dest: d }); } }
/* el agua que chorrea (salir del estanque, sentarse mojado): gotas y un chapoteo pequeño, dur s */
function mcChorreaCR(at, dur = 1, v = 1, s = 0) { const d = sonBusSK('sfx'), n = Math.max(3, Math.round(dur * 9)); for (let j = 0; j < n; j++) { const a = at + dur * hsh(j + s * 7, 711), f = 900 + 1800 * hsh(j, 713 + s); tone(f, a, .04, .011 * v, 'sine', f * .55, d, .002); }
  noiseHit(at, Math.min(.5, dur), { type: 'bandpass', f: 700, f2: 1300, q: 1.2, vol: .04 * v, brown: true, atk: .05, dest: d }); }
/* un paso mojado (chof pequeño en la hierba o en las losas) */
function mcPasoMojadoCR(at, v = 1, s = 0) { const d = sonBusSK('sfx'); tone(140 + 20 * hsh(s, 721), at, .1, .07 * v, 'sine', 80, d, .004); noiseHit(at, .12, { type: 'bandpass', f: 900 + 300 * hsh(s, 723), q: 1.6, vol: .05 * v, brown: true, dest: d }); tone(1600, at + .05, .04, .008 * v, 'sine', 900, d, .002); }
/* ¿pío?: un patito (dos notas que suben; o.pregunta: la segunda más arriba) */
function mcPioCR(at, v = 1, s = 0, pregunta = false) { const d = sonPanSK(sonBusSK('sfx'), (hsh(s, 731) - .5) * .8), f = 2500 + 500 * hsh(s, 733);
  tone(f, at, .08, .018 * v, 'sine', f * 1.25, d, .004); tone(f * 1.1, at + .11, pregunta ? .14 : .08, .016 * v, 'sine', f * (pregunta ? 1.6 : 1.3), d, .004); }
/* desenvainar a Ganga: el acero que roza la vaina, el clic y lo que se queda sonando */
function mcDesenvainaCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .32, { type: 'bandpass', f: 2600, f2: 6200, q: 3.5, vol: .07 * v, atk: .25, dest: d }); tone(900, at, .3, .008 * v, 'sawtooth', 2400, d, .25);
  noiseHit(at + .32, .02, { type: 'bandpass', f: 3800, q: 3, vol: .1 * v, dest: d }); [[1870, .5, 1.6], [2730, .3, 1.2], [3980, .15, .8]].forEach(([f, a, du]) => tone(f, at + .32, du, .016 * v * a, 'sine', f * .998, d, .002)); }
/* SKI gira sobre sí mismo con la espada fuera (dos pasadas de aire) */
function mcGiraCR(at, dur = 2, v = 1) { const n = Math.max(2, Math.round(dur / .7)); for (let k = 0; k < n; k++) { const a = at + k * dur / n; whoosh(a, .45, .5 * v, 500, 2600); } }
/* la torrija: en la mano (blanda, el azúcar) y el mordisco (crujiente; y le gusta: dos notas de celesta) */
function mcTorrijaCR(at, v = 1, mordisco = false) { const d = sonBusSK('sfx');
  if (!mordisco) { noiseHit(at, .07, { type: 'lowpass', f: 700, brown: true, vol: .1 * v, dest: d }); tone(220, at, .08, .05 * v, 'sine', 150, d, .003); for (let k = 0; k < 4; k++) noiseHit(at + .04 + k * .02, .01, { type: 'highpass', f: 5000, vol: .02 * v, dest: d }); return; }
  for (let k = 0; k < 5; k++) noiseHit(at + k * .028 + .01 * hsh(k, 741), .03, { type: 'bandpass', f: 2400 + 2400 * hsh(k, 743), q: 1.6, vol: .06 * v, dest: d }); tone(130, at, .08, .05 * v, 'sine', 90, d, .003); }
/* el clavel: el tallo que se parte y Brusca que masca */
function mcClavelCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .015, { type: 'highpass', f: 3600, vol: .08 * v, dest: d }); tone(1800, at, .05, .02 * v, 'triangle', 900, d, .002); for (let k = 0; k < 4; k++) sonMasticaSK(at + .25 + k * .3, 1.1 * v, k + 70); }
/* la escoba del cazo (un barrido) · la tetera que pasa con prisa (su pitido, dos notas) · LOS VECINOS SALUDAN (cinco «¡eh!» de alturas distintas, de lado a lado) */
function mcBarreCR(at, v = 1, s = 0) { noiseHit(at, .28, { type: 'bandpass', f: 2800 + 600 * hsh(s, 751), q: .8, vol: .035 * v, atk: .12, dest: sonPanSK(sonBusSK('sfx'), -.4) }); }
function mcTeteraCR(at, v = 1) { const d = sonPanSK(sonBusSK('sfx'), .5); tone(1900, at, .5, .01 * v, 'sine', 2050, d, .05); tone(2850, at, .45, .005 * v, 'sine', 3050, d, .05); for (let k = 0; k < 6; k++) noiseHit(at + k * .09, .04, { type: 'bandpass', f: 1800, q: 3, vol: .015 * v, dest: d }); }
function mcSaludanCR(at, v = 1) { for (let k = 0; k < 5; k++) { const h = hsh(k, 761), d = sonPanSK(sonBusSK('sfx'), (k / 4 - .5) * 1.4), f = 330 + 420 * h, a = at + k * .22 + .08 * hsh(k, 763);
    tone(f, a, .12, .02 * v, 'square', f * 1.3, d, .01); tone(f * 1.26, a + .1, .1, .014 * v, 'square', f * 1.1, d, .01); } }
/* el nenúfar que se le cae (un plop blando) · Pliego flota como una barca (la madera que cruje y el agua que lame) */
function mcNenufarCR(at, v = 1) { const d = sonBusSK('sfx'); tone(320, at, .09, .05 * v, 'sine', 180, d, .004); noiseHit(at, .1, { type: 'lowpass', f: 900, brown: true, vol: .06 * v, dest: d }); mcChorreaCR(at + .05, .5, .4 * v, 3); }
function mcBarcaCR(at, dur = 2, v = 1) { creak(at, .35 * v); creak(at + dur * .55, .25 * v); sonRuidoSK(at, dur, { type: 'bandpass', f: 600, q: 1.4, brown: true, vol: .02 * v, vol2: .01 * v, atk: .4, rel: .6, dest: sonBusSK('sfx') }); }
/* ===================================================================== LOS SONIDOS DE REJILLA Y DE SINERGIA ===================================================================== */
/* la tele del escaparate que se enciende: el clonc del botón, el chasquido del tubo y su pitido fino */
function mcTeleCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .03, { type: 'bandpass', f: 1200, q: 2, vol: .08 * v, dest: d }); tone(260, at, .06, .04 * v, 'triangle', 180, d, .002);
  noiseHit(at + .08, .35, { type: 'highpass', f: 3000, f2: 7000, vol: .03 * v, atk: .02, dest: d }); tone(7800, at + .1, 2.4, .0025 * v, 'sine', null, d, .3); tone(60, at + .08, 1.4, .02 * v, 'sawtooth', null, mcBocinaCR('tele', 'sfx'), .05); }
/* EL SIETE (el autobús de Rejilla): el motor que llega, el freno de aire y las puertas plegables; dur s */
function mcSieteCR(at, dur = 2.6, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), lp = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), o2 = ac.createOscillator(), D = Math.max(1, dur), fin = at + D + .3;
  lp.type = 'lowpass'; lp.frequency.value = 320; o.type = 'sawtooth'; o.frequency.setValueAtTime(52, at); o.frequency.linearRampToValueAtTime(38, at + D * .7); o2.type = 'square'; o2.frequency.setValueAtTime(26, at); o2.frequency.linearRampToValueAtTime(19, at + D * .7);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .4); g.gain.linearRampToValueAtTime(.03 * v, at + D * .7); g.gain.linearRampToValueAtTime(0, fin); o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(d); o.start(at); o2.start(at); o.stop(fin); o2.stop(fin);
  const fr = at + D * .62; tone(1650, fr, .5, .008 * v, 'sawtooth', 1500, d, .1); noiseHit(fr + .35, .6, { type: 'highpass', f: 2500, vol: .06 * v, atk: .02, dest: d });
  noiseHit(fr + .8, .4, { type: 'bandpass', f: 900, f2: 1600, q: 1, vol: .06 * v, atk: .05, dest: d }); thump(fr + 1.15, .25 * v, 140); }
/* el ascensor llega: el ding y las puertas que se abren */
function mcAscensorCR(at, v = 1) { const d = sonBusSK('sfxSala'); tone(1318, at, 1.1, .03 * v, 'sine', null, d, .002); tone(1318 * 2.76, at, .4, .008 * v, 'sine', null, d, .002); tone(1760, at + .05, .9, .015 * v, 'sine', null, d, .002);
  noiseHit(at + .35, .7, { type: 'bandpass', f: 900, f2: 520, q: 1, vol: .05 * v, atk: .1, dest: d }); thump(at + 1.05, .2 * v, 130); }
/* el salto del susto (¡el pato!): el aire, la ropa, el golpe de sordina y la caída en los talones */
function mcSaltoCR(at, v = 1) { const d = sonBusSK('sfx'); whoosh(at - .12, .2, .6 * v, 700, 3200); cloth(at, .2, .7 * v); sonMetalesSK([62, 66, 70], at + .03, .2, .9 * v, { mute: true, sfz: true, dest: d }); thump(at + .42, .4 * v, 110); }
/* Pliego se derrite de gusto (un suspiro que cae) y se le cae la tapa */
function mcDerretidoCR(at, v = 1) { const d = sonBusSK('sfx'); tone(880, at, 1, .018 * v, 'sine', 330, d, .2); tone(440, at, 1, .01 * v, 'triangle', 165, d, .2); thump(at + .8, .55 * v, 120); noiseHit(at + .8, .05, { type: 'bandpass', f: 900, q: 2, vol: .12 * v, dest: d }); tone(380, at + .8, .08, .04 * v, 'triangle', 300, d, .001); }
/* la lengua de Pliego (se desenrolla, húmeda, y ¡tip!) y el carraspeo */
function mcLenguaCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .4, { type: 'bandpass', f: 1100, f2: 2800, q: 2, vol: .05 * v, atk: .1, dest: d }); tone(260, at, .35, .025 * v, 'triangle', 780, d, .05); tone(1500, at + .4, .06, .02 * v, 'sine', 600, d, .002);
  for (let k = 0; k < 2; k++) noiseHit(at + .75 + k * .22, .18, { type: 'bandpass', f: 520, f2: 380, q: 1.5, brown: true, vol: .1 * v, atk: .02, dest: d }); }
/* el vale (el cartón que se desliza) */
function mcValeCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .25, { type: 'bandpass', f: 2000, f2: 3200, q: 1.5, vol: .04 * v, atk: .05, dest: d }); paperFlip(at + .22, .6 * v); }
/* EL BOLI: firmar (trazos cortos de la punta, de at a at + dur) · o.celo: el de la Copia, pegado con celo a la esquina (el celo que cruje al moverlo) */
function mcBoliCR(at, dur = 1, v = 1, s = 0, celo = false) { const d = sonBusSK('sfx'); let t = at, k = 0;
  while (t < at + dur - .05) { const h = hsh(k + s * 11, 771), du = .04 + .1 * h; sonRuidoSK(t, du, { type: 'bandpass', f: 2900 + 1500 * hsh(k, 773 + s), q: 2, vol: .05 * v, atk: .01, rel: .02, dest: d });
    if (celo && k % 2 === 0) for (let j = 0; j < 3; j++) noiseHit(t + j * .015, .008, { type: 'highpass', f: 4500 + 800 * j, vol: .03 * v, dest: d }); t += du + .02 + .05 * hsh(k, 775); k++; }
  noiseHit(at + dur, .015, { type: 'bandpass', f: 2000, q: 3, vol: .05 * v, dest: d }); }
/* EL SELLO de caucho: el aire, ¡tunc!, el papel y la goma que se despega. grande: el COMPULSADO de la tarjeta (más cuerpo, la tinta que salpica, la piedra) */
function mcSelloCR(at, v = 1, grande = false) { const d = sonBusSK(grande ? 'cuevaFx' : 'sfxSala'), x = sonBusSK('sfx'), k = grande ? .75 : 1;
  noiseHit(Math.max(0, at - .1), .1, { type: 'bandpass', f: 500, f2: 1300, q: 1, vol: .03 * v, atk: .09, dest: x }); tone(150 * k, at, .14 / k, .22 * v, 'sine', 80 * k, x, .002); noiseHit(at, .04, { type: 'bandpass', f: 620 * k, q: 1.4, vol: .24 * v, dest: d });
  tone(265 * k, at, .09, .06 * v, 'triangle', 215 * k, x, .001); noiseHit(at + .03, .07, { type: 'highpass', f: 3200, vol: .04 * v, dest: x }); tone(430, at + .1, .07, .012 * v, 'triangle', 620, x, .01);
  if (grande) { thump(at, 1.2 * v, 60); noiseHit(at, .5, { type: 'lowpass', f: 400, brown: true, vol: .3 * v, dest: d }); for (let j = 0; j < 6; j++) noiseHit(at + .03 + .05 * j, .02, { type: 'bandpass', f: 1800 + 900 * hsh(j, 781), q: 3, vol: .03 * v, dest: x }); } }
/* ===================================================================== LOS SONIDOS DEL BAR Y DE LAS PALIZAS ===================================================================== */
/* la patada a la puerta del bar: el golpe, la puerta contra la pared, la campanilla y la bisagra */
function mcPuertaCR(at, v = 1) { const d = sonBusSK('sfxSala'); thump(at, 1.1 * v, 80); noiseHit(at, .2, { type: 'bandpass', f: 420, q: 1.2, vol: .25 * v, dest: d }); tone(180, at, .3, .07 * v, 'triangle', 120, d, .002);
  thump(at + .16, .6 * v, 110); noiseHit(at + .16, .1, { type: 'bandpass', f: 700, q: 1.4, vol: .14 * v, dest: d });
  for (let k = 0; k < 7; k++) { const a = at + .18 + k * .07 + .02 * hsh(k, 791), f = [2093, 2637, 3136][k % 3]; tone(f, a, .35, .012 * v * (1 - k / 9), 'sine', null, d, .002); } creak(at + .5, .5 * v); }
/* pasos que cargan (la bota en la madera del bar) */
function mcCargaCR(at, dur = 1, v = 1) { const n = Math.max(2, Math.round(dur / .22)); for (let k = 0; k < n; k++) { const a = at + k * dur / n, d = sonBusSK('sfx'); tone(95, a, .12, .1 * v, 'sine', 60, d, .003); noiseHit(a, .05, { type: 'bandpass', f: 700, q: 1.2, vol: .07 * v, dest: d }); } whoosh(at + dur - .3, .3, .5 * v, 600, 2600); }
/* EL VASO que se desliza por la barra (de at a at + dur: la madera barnizada y el cristal que canta un poco) y SE PARA EN UNA MANO (o en un ala): el golpecito,
   los hielos y el gas */
function mcVasoCR(at, dur = 1, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.3, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 1900, q: 2.5, vol: .03 * v, vol2: .045 * v, atk: .08, rel: .05, dest: d }); tone(1240, at, D, .004 * v, 'sine', 1180, d, .1);
  sonRuidoSK(at, D, { type: 'lowpass', f: 300, brown: true, vol: .03 * v, atk: .1, rel: .05, dest: d }); }
function mcVasoParaCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .02, { type: 'bandpass', f: 1600, q: 2, vol: .1 * v, dest: d }); tone(2200, at, .4, .012 * v, 'sine', 2190, d, .002);
  for (let k = 0; k < 3; k++) tone(3000 + 1100 * hsh(k, 801), at + .04 + k * .05, .12, .008 * v, 'sine', null, d, .002); sonRuidoSK(at + .05, .9, { type: 'highpass', f: 5500, vol: .006 * v, vol2: .001 * v, atk: .05, rel: .6, dest: d }); }
/* EL VASO QUE RODEA EL CLAVEL (SKDIE, integración): el mismo deslizar que mcVasoCR, pero siguiendo el carril de 58_diez.js (dieCarrilCR): frena solo
   (p = 1 − (1 − u)^2,3), el roce baja con la velocidad, el cristal se tuerce arriba y abajo en los dos giros de la curva y el sonido va de Tequila (derecha) al pico */
function mcVasoCurvaCR(at, dur = 1.2, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), D = Math.max(.4, dur), N = 64, s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner(), o = ac.createOscillator(), og = ac.createGain();
  const F = new Float32Array(N), G = new Float32Array(N), P = new Float32Array(N), FO = new Float32Array(N), GO = new Float32Array(N);
  for (let i = 0; i < N; i++) { const u = i / (N - 1), p = 1 - Math.pow(1 - u, 2.3), vel = Math.pow(1 - u, 1.3), b = Math.sin(Math.PI * p), lat = 4 * b * (1 - b) * Math.cos(Math.PI * p), ent = Math.min(1, u / .06), sal = Math.min(1, (1 - u) / .04);
    F[i] = 1250 + 950 * vel + 520 * lat * vel; G[i] = (.012 + .05 * vel) * ent * sal * v; P[i] = .45 - .6 * p; FO[i] = 1240 * (1 + .05 * lat); GO[i] = .005 * v * ent * sal * (.4 + .6 * vel); }
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 2.4; o.type = 'sine';
  bp.frequency.setValueCurveAtTime(F, at, D); g.gain.setValueAtTime(0, Math.max(0, at - .01)); g.gain.setValueCurveAtTime(G, at, D); pan.pan.setValueCurveAtTime(P, at, D);
  o.frequency.setValueCurveAtTime(FO, at, D); og.gain.setValueAtTime(0, Math.max(0, at - .01)); og.gain.setValueCurveAtTime(GO, at, D);
  s.connect(bp); bp.connect(g); g.connect(pan); o.connect(og); og.connect(pan); pan.connect(d); s.start(at, hsh(at, 7) * 2); o.start(at); s.stop(at + D + .05); o.stop(at + D + .05);
  sonRuidoSK(at, D, { type: 'lowpass', f: 300, brown: true, vol: .03 * v, vol2: .008 * v, atk: .1, rel: .05, dest: d }); }
/* LA PUERTA DEL BAR SE ABRE DE UNA PATADA (SKTRE, integración): tras el portazo, la calle que entra con la luz: el aire, el rumor de la plaza y un brillo
   alto, como de luz que se cuela; se apaga en dos segundos */
function mcLuzPuertaCR(at, v = 1) { const d = sonBusSK('sfx'); whoosh(at + .02, .35, .5 * v, 300, 1800);
  sonRuidoSK(at + .05, 2.4, { type: 'bandpass', f: 700, q: 1.1, vol: .03 * v, vol2: .006 * v, atk: .12, rel: 1.4, dest: d });
  [84, 88, 91, 96].forEach((n, i) => tone(NT(n), at + .08 + i * .05, 1.9, .0035 * v, 'sine', NT(n) * 1.004, d, .12)); }
/* EL IRIS DE ESPÍA que se cierra antes del platillo (SKTRE, integración): un siseo que sube y se estrecha hasta el clic del cierre, justo en el golpe */
function mcIrisCR(at, dur = .55, v = 1) { const d = sonBusSK('sfx'), D = Math.max(.2, dur);
  sonRuidoSK(at, D, { type: 'bandpass', f: 7200, f2: 2400, q: 1.3, vol: .012 * v, vol2: .05 * v, atk: .08, rel: .03, dest: d });
  tone(5200, at, D, .002 * v, 'sine', 1900, d, D * .8); noiseHit(at + D - .02, .03, { type: 'bandpass', f: 3200, q: 3, vol: .06 * v, dest: d }); tone(2600, at + D - .02, .06, .012 * v, 'triangle', 2100, d, .001); }
/* EL SIETE EN LA PARADA DEL BANCO (SKTRE, integración): llega (el motor que baja, el chirrido del freno y el freno de aire), el «pfff» de la puerta
   al abrirse y al cerrarse, el ralentí (bajísimo: no rompe el silencio de antes del platillo 3) y el arranque */
function mcBusLlegaCR(at, dur = 3, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), lp = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), o2 = ac.createOscillator(), D = Math.max(1, dur), fin = at + D + .4;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(380, at); lp.frequency.linearRampToValueAtTime(200, at + D); o.type = 'sawtooth'; o.frequency.setValueAtTime(58, at); o.frequency.linearRampToValueAtTime(34, at + D); o2.type = 'square'; o2.frequency.setValueAtTime(29, at); o2.frequency.linearRampToValueAtTime(17, at + D);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.055 * v, at + .6); g.gain.linearRampToValueAtTime(.03 * v, at + D); g.gain.linearRampToValueAtTime(0, fin); o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(d); o.start(at); o2.start(at); o.stop(fin); o2.stop(fin);
  tone(1650, at + D - .9, .55, .008 * v, 'sawtooth', 1480, d, .12); noiseHit(at + D - .4, .45, { type: 'highpass', f: 2600, f2: 1800, vol: .03 * v, atk: .02, dest: d }); thump(at + D - .1, .2 * v, 120); }
function mcPfffCR(at, v = 1, abre = true) { const d = sonBusSK('sfx'); noiseHit(at, .6, { type: 'highpass', f: 2800, f2: 1700, vol: .075 * v, atk: .015, dest: d });
  noiseHit(at + .18, .32, { type: 'bandpass', f: abre ? 900 : 1500, f2: abre ? 1500 : 900, q: 1, vol: .05 * v, atk: .05, dest: d }); thump(at + (abre ? .5 : .45), (abre ? .2 : .32) * v, abre ? 140 : 110); if (!abre) noiseHit(at + .45, .03, { type: 'bandpass', f: 1200, q: 2, vol: .06 * v, dest: d }); }
function mcRalentiCR(at, dur = 4, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), lp = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), D = Math.max(.6, dur);
  lp.type = 'lowpass'; lp.frequency.value = 170; o.type = 'sawtooth'; o.frequency.value = 31; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.016 * v, at + .3); g.gain.setValueAtTime(.016 * v, at + D - .4); g.gain.linearRampToValueAtTime(0, at + D);
  o.connect(lp); lp.connect(g); g.connect(d); o.start(at); o.stop(at + D + .05); }
function mcArrancaCR(at, dur = 3, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), lp = ac.createBiquadFilter(), g = ac.createGain(), o = ac.createOscillator(), o2 = ac.createOscillator(), D = Math.max(1, dur);
  thump(at, .35 * v, 90); lp.type = 'lowpass'; lp.frequency.setValueAtTime(220, at); lp.frequency.linearRampToValueAtTime(650, at + D * .55); lp.frequency.linearRampToValueAtTime(300, at + D);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(30, at); o.frequency.exponentialRampToValueAtTime(74, at + D * .55); o.frequency.linearRampToValueAtTime(52, at + D); o2.type = 'square'; o2.frequency.setValueAtTime(15, at); o2.frequency.exponentialRampToValueAtTime(37, at + D * .55);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + D * .4); g.gain.linearRampToValueAtTime(0, at + D); o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(d); o.start(at); o2.start(at); o.stop(at + D + .05); o2.stop(at + D + .05); }
/* ¡TOC!: el ala de Ramiro (seco, de madera) */
function mcTocCR(at, v = 1) { const d = sonBusSK('sfxSala'); whoosh(at - .14, .14, .4 * v, 900, 3000); noiseHit(at, .03, { type: 'bandpass', f: 1500, q: 2, vol: .26 * v, dest: d }); tone(520, at, .1, .14 * v, 'triangle', 380, d, .001); tone(1040, at, .05, .03 * v, 'sine', null, d, .001); thump(at, .3 * v, 140); }
/* el cuerpo al suelo (y, si lleva vaso, el vaso no suena: no se derrama ni una gota) */
function mcCuerpoCR(at, v = 1) { thump(at, 1.1 * v, 70); noiseHit(at, .2, { type: 'lowpass', f: 500, brown: true, vol: .18 * v, dest: sonBusSK('sfxSala') }); cloth(at - .05, .3, .6 * v); thump(at + .14, .4 * v, 100); }
/* EL TAJO QUE NO DA: la hoja curva rodea al pato (el aire que da la vuelta, de at a at + dur: sube, gira y baja) y ni un golpe */
function mcTajoCR(at, dur = 1, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), D = Math.max(.4, dur), o = ac.createOscillator(), g = ac.createGain(), pan = ac.createStereoPanner();
  whoosh(at, D * .45, .9 * v, 500, 3400); whoosh(at + D * .45, D * .55, .7 * v, 3400, 700);
  o.type = 'sine'; o.frequency.setValueAtTime(1500, at); o.frequency.linearRampToValueAtTime(900, at + D * .5); o.frequency.linearRampToValueAtTime(1700, at + D); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.012 * v, at + D * .3); g.gain.linearRampToValueAtTime(0, at + D);
  pan.pan.setValueAtTime(-.7, at); pan.pan.linearRampToValueAtTime(.7, at + D); o.connect(g); g.connect(pan); pan.connect(d); o.start(at); o.stop(at + D + .05); }
/* la patada voladora: el aire, el golpe y la ropa · salir volando (el aire largo) */
function mcPatadaCR(at, v = 1) { const d = sonBusSK('sfxSala'); whoosh(at - .22, .22, .7 * v, 700, 3000); thump(at, 1.2 * v, 85); noiseHit(at, .07, { type: 'bandpass', f: 950, q: 1.3, vol: .22 * v, dest: d }); noiseHit(at, .03, { type: 'highpass', f: 3500, vol: .12 * v, dest: d }); cloth(at + .02, .25, .6 * v); }
function mcVuelaCR(at, dur = 1, v = 1) { whoosh(at, Math.max(.3, dur), .9 * v, 350, 1900); cloth(at + .1, .4, .5 * v); }
/* el banco mojado: sentarse chorreando (el agua que se aplasta) y la madera */
function mcBancoCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .3, { type: 'bandpass', f: 600, f2: 1400, q: 3, brown: true, vol: .12 * v, atk: .03, dest: d }); creak(at + .05, .5 * v); mcChorreaCR(at + .1, 1.2, .6 * v, 5); }
/* sacudirse la gabardina: a un lado y a otro, cada vez más despacio, y las gotas */
function mcSacudeCR(at, v = 1) { const d = sonBusSK('sfx'); for (let k = 0; k < 11; k++) { const u = k / 11, a = at + k * .055 * (1 + .5 * u), w = v * Math.sin(Math.PI * Math.min(1, u + .12)); noiseHit(a, .05, { type: 'bandpass', f: k % 2 ? 1500 : 950, q: 1.1, vol: .1 * w + .001, atk: .012, dest: d }); }
  mcChorreaCR(at + .1, .8, .7 * v, 9); }
/* tragar (Brusca) */
function mcTragaCR(at, v = 1) { const d = sonBusSK('sfx'); tone(320, at, .18, .05 * v, 'sine', 120, d, .01); thump(at + .1, .3 * v, 110); }
/* ===================================================================== EL TEJADO: EL GRAN ESCÁNER Y LAS COPIAS ===================================================================== */
/* LA BARRA DE LUZ que pasa (de at a at + dur): el zumbido de la lámpara que barre de un lado a otro y el pitido fino */
function mcBarraCR(at, dur = 1.5, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), D = Math.max(.4, dur), o = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), pan = ac.createStereoPanner();
  o.type = 'sawtooth'; o.frequency.value = 98; bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(500, at); bp.frequency.linearRampToValueAtTime(2400, at + D * .5); bp.frequency.linearRampToValueAtTime(500, at + D);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .12); g.gain.setValueAtTime(.06 * v, at + D - .15); g.gain.linearRampToValueAtTime(0, at + D); pan.pan.setValueAtTime(-.6, at); pan.pan.linearRampToValueAtTime(.6, at + D);
  o.connect(bp); bp.connect(g); g.connect(pan); pan.connect(d); o.start(at); o.stop(at + D + .05); tone(3520, at, D, .003 * v, 'sine', 3480, d, .1); noiseHit(at, .02, { type: 'bandpass', f: 2200, q: 4, vol: .05 * v, dest: d }); }
/* CHUC-CHUC: una vuelta de la máquina (dos golpes de rodillo); p = la altura (1; menos, ahogándose) · neg (con tóner negro: más grave y más largo) */
function mcChucCR(at, v = 1, p = 1, neg = false, s = 0) { const d = sonBusSK('sfxSala'), k = p * (1 + .04 * (hsh(s, 811) - .5));
  for (const [dt, w, f] of [[0, 1, 1], [.16 / Math.max(.5, p), .75, 1.3]]) { const a = at + dt; tone(115 * k * f, a, .13, .14 * v * w, 'sine', 70 * k * f, d, .003); noiseHit(a, .07, { type: 'bandpass', f: 720 * k * f, q: 1.5, vol: .1 * v * w, dest: d }); noiseHit(a, .025, { type: 'highpass', f: 3000, vol: .035 * v * w, dest: d }); }
  if (neg) tone(62 * k, at, .3, .1 * v, 'sine', 45 * k, d, .004); }
/* LA BANDEJA escupe un folio (el roce y el papel que cae); neg: un folio negro (pesado de tóner) */
function mcBandejaCR(at, v = 1, neg = false) { const d = sonBusSK('sfx'); noiseHit(at, neg ? .32 : .24, { type: 'bandpass', f: neg ? 1300 : 1900, f2: neg ? 2100 : 3000, q: 1.5, vol: .045 * v, atk: .04, dest: d }); paperFlip(at + (neg ? .3 : .22), .55 * v); if (neg) thump(at + .32, .15 * v, 150); }
/* EL PAPEL QUE SE LEVANTA: un folio se despliega y es un SKI gris (de at a at + dur: el papel que cruje cada vez más arriba y el «¡fump!» al quedarse de pie) */
function mcLevantaCR(at, dur = 1.2, v = 1, s = 0) { const d = sonBusSK('sfx'), n = Math.max(4, Math.round(dur * 7)); for (let k = 0; k < n; k++) { const u = k / n, a = at + u * dur + .03 * hsh(k, 821 + s); noiseHit(a, .05, { type: 'bandpass', f: 1500 + 2600 * u, q: 1.4, vol: .04 * v * (.5 + .5 * u), dest: d }); }
  noiseHit(at + dur, .12, { type: 'lowpass', f: 900, brown: true, vol: .08 * v, dest: d }); paperFlip(at + dur, .5 * v); }
/* un SALTITO a la pata coja de un SKI de papel (un golpe ligero y el papel que cruje) · el gris que se cae (el papel que se aplasta) */
function mcSaltitoCR(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan), k = 1 + .2 * (hsh(s, 831) - .5); tone(190 * k, at, .06, .04 * v, 'sine', 120 * k, d, .002); noiseHit(at, .035, { type: 'bandpass', f: 2600 * k, q: 1.6, vol: .03 * v, dest: d }); }
function mcCaeGrisCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .16, { type: 'lowpass', f: 1100, brown: true, vol: .1 * v, dest: d }); for (let k = 0; k < 4; k++) noiseHit(at + .03 * k, .04, { type: 'bandpass', f: 2000 + 700 * k, q: 1.2, vol: .04 * v, dest: d }); }
/* muchos saltitos (la turba a la pata coja): n por segundo de at a at + dur, de lado a lado */
function mcTurbaCR(at_, t0, t1, n = 6, v = 1, s = 0) { for (let t = t0, k = 0; t < t1 - .02; k++) { const kk = k, tt = t; at_(tt, a => mcSaltitoCR(a, v * (.5 + .5 * hsh(kk, 841 + s)), kk + s * 31, (hsh(kk, 843 + s) - .5) * 1.6)); t += (.4 + 1.2 * hsh(k, 845 + s)) / n; } }
/* LOS DOCE GIRAN LA CABEZA A LA VEZ (doce roces de papel en 60 ms) · uno agarra el brazo (el papel que se arruga) */
function mcGiranCR(at, v = 1) { for (let k = 0; k < 12; k++) noiseHit(at + .06 * hsh(k, 851), .12, { type: 'bandpass', f: 1800 + 1600 * hsh(k, 853), q: 1.5, vol: .025 * v, atk: .03, dest: sonPanSK(sonBusSK('sfx'), (k / 11 - .5) * 1.6) }); }
function mcAgarraCR(at, v = 1) { const d = sonBusSK('sfx'); for (let k = 0; k < 6; k++) noiseHit(at + k * .035, .04, { type: 'bandpass', f: 1500 + 2500 * hsh(k, 861), q: 1.4, vol: .06 * v, dest: d }); cloth(at, .25, .5 * v); }
/* CHOF BLANDO: un SKI de papel sale a la lluvia y se deshace (el papel mojado que se aplasta y escurre) */
function mcChofBlandoCR(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), k = 1 + .15 * (hsh(s, 871) - .5); noiseHit(at, .28, { type: 'lowpass', f: 900 * k, f2: 300, brown: true, vol: .22 * v, atk: .01, dest: d });
  noiseHit(at, .3, { type: 'bandpass', f: 1300 * k, f2: 500, q: 1, vol: .08 * v, dest: d }); tone(170 * k, at, .2, .07 * v, 'sine', 90, d, .005); mcChorreaCR(at + .1, .6, .5 * v, s + 20); }
/* el antebrazo de éter empuja (el golpe en el papel y un hilo del brillo del éter) · tropezar y llevarse a tres por delante */
function mcEscudoCR(at, v = 1) { thump(at, .6 * v, 120); noiseHit(at, .08, { type: 'bandpass', f: 1600, q: 1.2, vol: .1 * v, dest: sonBusSK('sfx') }); sonBrilloEterSK(at + .02, .25 * v); }
function mcTropiezaCR(at, v = 1) { mcCargaCR(at - .25, .35, .7 * v); for (let k = 0; k < 3; k++) mcCaeGrisCR(at + .1 + k * .13, .9 * v); thump(at + .45, .7 * v, 90); }
/* la mano de éter, plantada en el cristal (la palma, el cristal que canta y el golpe sordo) */
function mcManoCristalCR(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .05, { type: 'bandpass', f: 1200, q: 1.5, vol: .2 * v, dest: d }); thump(at, .5 * v, 110);
  [[2210, .5, 1.4], [3315, .3, 1], [4870, .15, .6]].forEach(([f, a, du]) => tone(f, at, du, .018 * v * a, 'sine', f * .997, d, .002)); sonBrilloEterSK(at + .05, .45 * v); }
/* el pitido de la consola (la luz roja que parpadea) */
function mcPitidoCR(at, v = 1) { tone(1976, at, .12, .016 * v, 'square', null, sonBusSK('sfx'), .003); }
/* la máquina SE PARA: el motor que se viene abajo y el clonc del final */
function mcParaCR(at, v = 1) { const d = sonBusSK('sfxSala'); tone(95, at, 1, .08 * v, 'sawtooth', 28, d, .02); noiseHit(at, .9, { type: 'bandpass', f: 900, f2: 200, q: 1.2, vol: .05 * v, atk: .05, dest: d }); thump(at + .95, .5 * v, 90); noiseHit(at + .95, .03, { type: 'bandpass', f: 1400, q: 2, vol: .1 * v, dest: d }); }
/* LOS GRISES SE QUEDAN EN BLANCO (se les va el tóner: un barrido fino que baja, de at a at + dur) · cada uno que se dobla (dos pliegues) · LOS FOLIOS AL VUELO */
function mcBlancoCR(at, dur = 1.4, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, dur, { type: 'highpass', f: 7000, f2: 1600, vol: .03 * v, vol2: .01 * v, atk: .2, rel: .6, dest: d }); [88, 93, 98].forEach((n, i) => tone(NT(n), at + i * .12, dur, .004 * v, 'sine', NT(n) * .97, d, .3)); }
function mcDoblaCR(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan); for (let k = 0; k < 2; k++) { const a = at + k * .2; noiseHit(a, .05, { type: 'highpass', f: 3000 + 900 * hsh(s + k, 881), vol: .035 * v, dest: d }); noiseHit(a + .02, .1, { type: 'bandpass', f: 1800, q: 1, vol: .02 * v, atk: .04, dest: d }); } }
function mcFoliosCR(at, dur = 2, v = 1, s = 0) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 1500, f2: 900, q: .7, vol: .02 * v, vol2: .008 * v, atk: .4, rel: D * .5, dest: d });
  for (let k = 0; k < Math.round(D * 6); k++) { const a = at + D * hsh(k + s * 9, 891); noiseHit(a, .06, { type: 'highpass', f: 2600 + 2400 * hsh(k, 893 + s), vol: .02 * v, dest: sonPanSK(d, (hsh(k, 895) - .5) * 1.6) }); } }
/* un pliegue de papel (uno: el crujido seco y el roce) · la pasta (el papel mojado que se aplasta del todo) */
function mcPliegueCR(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan); noiseHit(at, .05, { type: 'highpass', f: 3000 + 900 * hsh(s, 883), vol: .04 * v, dest: d }); noiseHit(at + .02, .1, { type: 'bandpass', f: 1800, q: 1, vol: .022 * v, atk: .04, dest: d }); }
function mcPastaCR(at, v = 1, s = 0) { const d = sonBusSK('sfx'); noiseHit(at, .35, { type: 'lowpass', f: 700, f2: 220, brown: true, vol: .16 * v, atk: .02, dest: d }); tone(120, at, .25, .05 * v, 'sine', 70, d, .01); mcChorreaCR(at + .1, .5, .4 * v, s + 60); }
/* LOS SKI GRISES (22_grises.js), para que las escenas los disparen en el t0 de cada animación: at(t0, a => mcGrisCR(a, tipo, o)). Los instantes de dentro salen de
   griTiemposCR() (con guarda; si no está, los de KC1). tipo: 'cojea' (un tap de papel en cada aterrizaje, t0 + k·salto; o.n saltos) · 'cae' (aterriza y cae de
   bruces) · 'agarra' (agarra y tirones; o.n tirones) · 'empujado' · 'vuela' · 'chof' (chof blando, se dobla y pasta) · 'dobla' (dos pliegues y el suelo) · 'nace'
   (sale del escáner: la bandeja, toca el suelo, se despliega y queda listo) · 'blanco' · 'ficha' (el becario: el clac del reloj). o = {v, s (semilla), pan, n} */
function mcGrisCR(at, tipo, o = {}) { let T = {}; if (typeof griTiemposCR === 'function') { try { T = griTiemposCR() || {}; } catch (e) { T = {}; } }
  const g = T[tipo] || {}, v = o.v ?? 1, s = o.s ?? 0, pan = o.pan ?? 0, k_ = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
  switch (tipo) {
    case 'cojea': { const p = k_(T.salto, .46); for (let k = 0; k < (o.n ?? 1); k++) mcSaltitoCR(at + k * p, v * (.8 + .2 * hsh(s + k, 885)), s + k, pan); break; }
    case 'cae': mcSaltitoCR(at + k_(g.aterriza, .48), v, s, pan); mcCaeGrisCR(at + k_(g.cae, 1.25), v); break;
    case 'agarra': { const a0 = at + k_(g.agarra, .42), p = k_(g.tiron, .16); mcAgarraCR(a0, v); for (let k = 1; k <= (o.n ?? 3); k++) mcPliegueCR(a0 + k * p, .7 * v, s + k, pan); break; }
    case 'empujado': mcCaeGrisCR(at + k_(g.golpe, 0), .7 * v); break;
    case 'vuela': whoosh(at + k_(g.golpe, 0), .4, .6 * v, 600, 2400); mcCaeGrisCR(at + k_(g.cae, .8), v); break;
    case 'chof': mcChofBlandoCR(at + k_(g.blando, 0), v, s); mcPliegueCR(at + k_(g.dobla, .99), .8 * v, s, pan); mcPastaCR(at + k_(g.pasta, 1.48), v, s); break;
    case 'dobla': mcPliegueCR(at + k_(g.pliegue1, .21), v, s, pan); mcPliegueCR(at + k_(g.pliegue2, .63), v, s + 1, pan); mcCaeGrisCR(at + k_(g.suelo, 1.4), .6 * v); break;
    case 'nace': { const su = at + k_(g.suelo, .48), de = at + k_(g.despliega, .88), li = at + k_(g.listo, 1.44); mcBandejaCR(at + k_(g.sale, 0), .8 * v); mcSaltitoCR(su, v, s, pan); mcLevantaCR(su + .05, Math.max(.3, li - su - .05), v, s); break; }
    case 'blanco': mcBlancoCR(at, Math.max(.6, k_(g.fin, 1.4)), .6 * v); break;
    case 'ficha': mcFicharCR(at + k_(g.clac, .7) - .22, v); break; } }
/* ===================================================================== RETIRAR UN ÁNADE: LA TAPA ===================================================================== */
/* el escáner vacío CRUJE (de at a at + dur: el metal que se queja a golpes, cada vez más) · la bisagra que se suelta (¡ping! y el clonc) */
function mcCrujeCR(at, dur = 1.6, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), D = Math.max(.5, dur), o = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + D + .1;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(44, at); o.frequency.linearRampToValueAtTime(72, at + D); bp.type = 'bandpass'; bp.Q.value = 4; bp.frequency.setValueAtTime(380, at); bp.frequency.linearRampToValueAtTime(620, at + D); l.type = 'square'; l.frequency.setValueAtTime(8, at); l.frequency.linearRampToValueAtTime(15, at + D);
  lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .2); g.gain.linearRampToValueAtTime(.14 * v, at + D); g.gain.linearRampToValueAtTime(0, at + D + .05);
  o.connect(am); am.connect(bp); bp.connect(g); g.connect(d); o.start(at); l.start(at); o.stop(fin); l.stop(fin); creak(at + .1, .6 * v); creak(at + D * .6, .8 * v); }
function mcSueltaCR(at, v = 1) { const d = sonBusSK('sfxSala'); [[1780, .5, .9], [2930, .3, .6], [4410, .15, .4]].forEach(([f, a, du]) => tone(f, at, du, .03 * v * a, 'sine', f * .99, d, .001)); noiseHit(at, .02, { type: 'bandpass', f: 3000, q: 3, vol: .12 * v, dest: d });
  thump(at + .1, .6 * v, 100); noiseHit(at + .1, .08, { type: 'bandpass', f: 800, q: 1.4, vol: .12 * v, dest: d }); creak(at + .25, .7 * v); }
/* LA TAPA CAE (enorme): el aire que empuja, el golpe (el plástico de una puerta contra el suelo mojado), lo que retumba, el agua que salta y lo que tiembla */
function mcTapaCR(at, v = 1) { const d = sonBusSK('cuevaFx'), x = sonBusSK('sfx'); noiseHit(Math.max(0, at - .35), .35, { type: 'bandpass', f: 180, f2: 900, q: .7, vol: .22 * v, atk: .33, dest: x });
  tone(58, at, 1.6, .5 * v, 'sine', 26, d, .004); tone(116, at, .5, .3 * v, 'sine', 46, x, .003); tone(230, at, .2, .2 * v, 'triangle', 90, x, .002); thump(at, 1.5 * v, 50);
  noiseHit(at, .09, { type: 'bandpass', f: 700, q: .8, vol: .38 * v, dest: x }); noiseHit(at, .8, { type: 'lowpass', f: 420, brown: true, vol: .45 * v, dest: d });
  noiseHit(at + .01, .5, { type: 'bandpass', f: 2600, f2: 800, q: .7, vol: .14 * v, atk: .01, dest: x }); for (let k = 0; k < 9; k++) { const h = hsh(k, 901), a = at + .05 + .06 * k + .03 * h, f = 1300 + 2600 * h; noiseHit(a, .02, { type: 'bandpass', f, q: 4, vol: .045 * v * (1 - k / 10), dest: d }); }
  sonRuidoSK(at + .05, 2, { type: 'highpass', f: 3000, f2: 1500, vol: .04 * v, vol2: .002 * v, atk: .05, rel: 1.6, dest: d }); mcChorreaCR(at + .2, 1.2, .8 * v, 30); }
/* EL PLACAJE: el aire, los dos cuerpos que caen uno detrás de otro y el agua del suelo */
function mcPlacajeCR(at, v = 1) { whoosh(at - .25, .25, .7 * v, 600, 2400); thump(at, 1 * v, 75); thump(at + .09, .8 * v, 95); cloth(at, .35, .8 * v); noiseHit(at + .05, .5, { type: 'bandpass', f: 2400, f2: 700, q: .7, vol: .14 * v, atk: .01, dest: sonBusSK('sfxSala') }); mcChorreaCR(at + .2, .9, .6 * v, 40); }
/* Pliego abre la tapa (la bisagra) · la Copia: su «tac» de plástico · la barra del escáner de mano por la cartulina (el pitido y el barrido corto) */
function mcAbreTapaCR(at, v = 1) { creak(at, .6 * v); noiseHit(at + .1, .3, { type: 'bandpass', f: 800, f2: 1500, q: 1.2, vol: .05 * v, atk: .05, dest: sonBusSK('sfx') }); paperFlip(at + .45, .6 * v); }
function mcTacCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 3, vol: .07 * v, dest: d }); tone(640, at, .05, .03 * v, 'triangle', 520, d, .001); }
function mcEscaneaCR(at, v = 1) { mcBarraCR(at, .9, .6 * v); tone(1976, at + .95, .14, .02 * v, 'square', null, sonBusSK('sfx'), .003); }
/* ===================================================================== LAS DIEZ: LA OFICINA DE LA PLANTA TREINTA ===================================================================== */
/* EL RELOJ DE FICHAR: la tarjeta que entra, el ¡clac! del troquel y la campanita */
function mcFicharCR(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .18, { type: 'bandpass', f: 2200, f2: 1500, q: 1.4, vol: .04 * v, atk: .05, dest: d }); noiseHit(at + .22, .03, { type: 'bandpass', f: 1300, q: 2, vol: .2 * v, dest: d });
  tone(300, at + .22, .08, .08 * v, 'triangle', 210, d, .001); thump(at + .22, .35 * v, 140); tone(2637, at + .26, .5, .012 * v, 'sine', null, d, .002); }
/* LA MÁQUINA DE CAFÉ: el botón, el motor (de at a at + dur), el chorro en el vaso de plástico y la última gota */
function mcCafeCR(at, dur = 2, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(1, dur); tone(1568, at, .08, .012 * v, 'square', null, d, .002); sonRuidoSK(at + .15, D - .3, { type: 'bandpass', f: 240, q: 2, brown: true, vol: .05 * v, atk: .1, rel: .2, dest: d });
  tone(120, at + .15, D - .3, .015 * v, 'sawtooth', 118, d, .1); sonRuidoSK(at + .5, D - .8, { type: 'bandpass', f: 1500, q: 1.5, vol: .025 * v, atk: .1, rel: .2, dest: d }); tone(1300, at + D, .06, .012 * v, 'sine', 700, d, .002); }
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* cuánto de [t0, t1] se habla (0…1); f(d) elige las líneas que cuentan · ¿está libre el compás b de una lista de compases? */
function mcHablanCR(t0, t1, f) { let s = 0; for (const d of DLG) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
function mcLibreCR(bars, umbral = .2, f) { return b => mcHablanCR(bars[b], bars[b + 1], f) < umbral; }
/* los compases de [t0, t1]: n iguales de unos `dur` s · o que aceleran de d0 a d1 s (ajustados para caer justo en t1) */
function mcCompasesCR(t0, t1, dur) { const n = Math.max(1, Math.round((t1 - t0) / dur)), o = []; for (let k = 0; k <= n; k++) o.push(t0 + k * (t1 - t0) / n); return o; }
function mcAcelCR(t0, t1, d0, d1) { const n = Math.max(1, Math.round((t1 - t0) / ((d0 + d1) / 2))), L = [], o = [t0]; for (let k = 0; k < n; k++) L.push(d0 + (d1 - d0) * (n > 1 ? k / (n - 1) : 0)); const s = (t1 - t0) / L.reduce((a, b) => a + b, 0); let t = t0; for (const d of L) { t += d * s; o.push(t); } o[n] = t1; return o; }
/* un pájaro de Almagre (determinista: s es la semilla) · los pájaros de un sitio de t0 a t1 (uno cada `cada` s de media) */
function mcPajaroCR(at, v = 1, s = 0) { const n = 2 + Math.floor(hsh(s, 951) * 3), d = sonPanSK(sonBusSK('lejos'), (hsh(s, 953) - .5) * 1.4); for (let k = 0; k < n; k++) { const f = 2600 + 1600 * hsh(s * 3 + k, 955); tone(f, at + k * .11, .07, .012 * v, 'sine', f * 1.35, d, .004); } }
function mcPajarosCR(at_, t0, t1, cada = 3, v = 1, s = 0) { for (let t = t0 + cada * hsh(s, 957), k = 0; t < t1 - .3; k++) { const tt = t, kk = k; at_(tt, a => mcPajaroCR(a, v * (.6 + .4 * hsh(kk, 959 + s)), kk + s * 41)); t += cada * (.5 + hsh(k, 961 + s)); } }
/* LOS TIEMPOS DEL ESPECIAL: las marcas de 07_dialogos.js y, encima, lo que publiquen las escenas (cualquier función global <prefijo>TiemposSK() que
   devuelva {SKEST: {clave: segundo…}, …}; si dos publican la misma escena, se suman y manda la última). nu = un instante · par = [desde, hasta] · li = una
   lista ([] = «no suena») · ba = los compases de un tramo: o una lista de inicios (con el final), o {t0, t1, compas} */
function mcTiemposCR(soloMarcas) { const E = SKEST, N = SKNOV, T = SKTRE, O = SKORI, R = SKRET, D = SKDIE, F = SKFIN;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const P = {}; if (!soloMarcas) for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m4|cab|son|mc)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue;
    const r = lee(globalThis[k]); for (const q in r) if (/^SK[A-Z]{3}$/.test(q) && ob(r[q]) === r[q]) P[q] = Object.assign(P[q] || {}, r[q]); }
  /* la utilería (24_utileria.js) publica aparte, con otro nombre: los paneles del anuncio, la tapa del escáner y la tarjeta del final */
  const U = !soloMarcas && typeof utiTiemposCR === 'function' ? lee(utiTiemposCR) : {}, uN = ob(ob(U.SKNOV).paneles), uT = ob(ob(U.SKRET).tapa), uF = ob(U.SKFIN), un = (x, d) => (typeof x === 'number' && isFinite(x) ? x : d);
  const dE = ob(P.SKEST), dN = ob(P.SKNOV), dT = ob(P.SKTRE), dO = ob(P.SKORI), dR = ob(P.SKRET), dD = ob(P.SKDIE), dF = ob(P.SKFIN), num = x => typeof x === 'number' && isFinite(x);
  const nu = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][0] : o[k]; return num(x) ? x : def; };
  const par = (o, k, def) => { let x = o[k]; if (num(x)) x = [x]; if (!Array.isArray(x) || !x.length || !x.every(num)) return def; const r = def.map((d, i) => i < x.length ? x[i] : d + x[x.length - 1] - def[x.length - 1]); for (let i = 1; i < r.length; i++) r[i] = Math.max(r[i], r[i - 1] + .05); return r; };
  const li = (o, k, def) => { const x = o[k]; if (num(x)) return [x]; if (!Array.isArray(x)) return def; return x.map(y => Array.isArray(y) ? y[0] : y).filter(num); };
  const ba = (o, k, t0, t1, dur, acel) => { const x = o[k]; if (Array.isArray(x) && x.length > 1 && x.every(num)) return x.slice().sort((a, b) => a - b); const y = ob(x), a = num(y.t0) ? y.t0 : t0, b = num(y.t1) ? y.t1 : t1;
    if (acel) return mcAcelCR(a, b, num(y.compas0) ? y.compas0 : acel[0], num(y.compas1) ? y.compas1 : acel[1]); return mcCompasesCR(a, b, num(y.compas) ? y.compas : dur); };
  const X = {};
  X.SKEST = { chofs: li(dE, 'chofs', [E.chof1, E.chof2, E.chof3]), flota: nu(dE, 'flota', E.flota), sale: nu(dE, 'sale', E.sale), desenvaina: nu(dE, 'desenvaina', E.gira - .45), gira: par(dE, 'gira', [E.gira, E.gira + 1.8]),
    pato: nu(dE, 'pato', E.pato), banda: ba(dE, 'banda', E.esunpato, E.plaza, 2.35), cuac: nu(dE, 'cuac', NaN), orilla: li(dE, 'orilla', [E.orilla, E.orilla + .45, E.orilla + .9, E.orilla + 1.35]), nenufar: nu(dE, 'nenufar', E.nenufar),
    pios: li(dE, 'pios', [E.orilla + .6, E.orilla + 2.2, E.debe + .3]), plaza: nu(dE, 'plaza', E.plaza), saludan: nu(dE, 'saludan', E.saludan), tetera: nu(dE, 'tetera', E.saludan + 2.4), destiempo: ba(dE, 'destiempo', E.plaza, E.END, 2.2),
    torrija: nu(dE, 'torrija', E.torrija + .3), come: li(dE, 'come', [E.come, E.come + .5]), clavel: nu(dE, 'clavel', E.clavel), barre: li(dE, 'barre', [0, 1, 2, 3].map(k => E.plaza + 1 + k * 6.5)) };
  X.SKNOV = { tele: nu(dN, 'tele', N.tele), dingdong: nu(dN, 'dingdong', un(uN.dingdong, N.dingdong)),
    paneles: li(dN, 'paneles', ['espada', 'nomina', 'busca', 'tarea', 'planta', 'llueve'].map(k => uN[k]).filter(num)), hiloTele: par(dN, 'hiloTele', [N.dingdong + 1.3, N.llueveE]), destiempo: ba(dN, 'destiempo', N.llueveE, N.siete, 2.15),
    siete: par(dN, 'siete', [N.siete, N.rejilla]), cien: nu(dN, 'cien', N.cien), dingdong2: nu(dN, 'dingdong2', N.visita - 1.3), hilo: par(dN, 'hilo', [N.cien + 1.4, N.ding1]), hilo2: par(dN, 'hilo2', [N.vuelve + .5, N.END]),
    salto: nu(dN, 'salto', N.salto), derretido: nu(dN, 'derretido', N.derretido + .4), lengua: nu(dN, 'lengua', N.lengua), dings: li(dN, 'dings', [N.ding1, N.ding2, N.ding3]), vuelve: nu(dN, 'vuelve', N.vuelve),
    vale: nu(dN, 'vale', N.vale), firma: par(dN, 'firma', [N.firma, N.firma + 1]), firmacopia: par(dN, 'firmacopia', [N.firmacopia, N.firmacopia + 1.3]) };
  X.SKTRE = { musica: nu(dT, 'musica', T.musica), bar: ba(dT, 'bar', T.bar, T.vaso, 2.45), puerta: nu(dT, 'puerta', T.puerta), carga: par(dT, 'carga', [T.carga, T.vaso]), vaso: par(dT, 'vaso', [T.vaso, T.coge]),
    toc: nu(dT, 'toc', T.toc), suelo: nu(dT, 'suelo', T.suelo), vuelta1: ba(dT, 'vuelta1', T.suelo + .8, T.platillo1, 2.6), platillos: li(dT, 'platillos', [T.platillo1, T.platillo2, T.platillo3]),
    plaza: ba(dT, 'plaza', T.acecha, T.patada, 2.2), tajo: par(dT, 'tajo', [T.tajo, T.rodea + .6]), patada: nu(dT, 'patada', T.patada), vuela: par(dT, 'vuela', [T.vuela, T.chof]), chof: nu(dT, 'chof', T.chof),
    banco: ba(dT, 'banco', T.banco, T.cae, 2.5), sienta: nu(dT, 'sienta', T.banco + .4), vuelta: nu(dT, 'vuelta', T.vuelta), cae: nu(dT, 'cae', T.cae), levanta: nu(dT, 'levanta', T.levanta),
    banco2: ba(dT, 'banco2', T.levanta + .3, T.tres, 2.6), llueve: nu(dT, 'llueve', T.llueve), cala: nu(dT, 'cala', T.cala), tres: nu(dT, 'tres', T.tres),
    bus: par(dT, 'bus', [T.levanta + 1.6, T.llueve - .2]), abre: nu(dT, 'abre', T.llueve + .1), cierra: nu(dT, 'cierra', T.platillo3 - .55), arranca: nu(dT, 'arranca', T.platillo3 - .1) };
  const chA = O.chuc, fin1 = O.silencio, ch2 = O.solucion + 1, ch3 = O.espaldas;
  X.SKORI = { pone: nu(dO, 'pone', O.pone), barra: par(dO, 'barra', [O.barra, O.chuc]), chucs: li(dO, 'chucs', [...(() => { const o = []; for (let t = chA; t < fin1 - .2; t += 1.1) o.push(t); for (let t = ch2; t < ch3 - .2; t += .9) o.push(t); return o; })()]),
    bandejas: li(dO, 'bandejas', [O.copia1, O.copia2, O.copia3]), coja: nu(dO, 'coja', O.coja), vamp: ba(dO, 'vamp', O.copia1, O.silencio, 2.2), giran: nu(dO, 'giran', O.giran), oscuro: ba(dO, 'oscuro', O.giran, O.espaldas, 2.25),
    vienen: par(dO, 'vienen', [O.vienen, O.agarra + .5]), agarra: nu(dO, 'agarra', O.agarra), ascensor: nu(dO, 'ascensor', O.ascensor), pelea: ba(dO, 'pelea', O.espaldas, O.mano, 0, [2.4, 1.8]), bandeja: nu(dO, 'bandeja', O.bandeja),
    ala: nu(dO, 'ala', O.ala), patada: nu(dO, 'patada', O.patadaR), chofs: li(dO, 'chofs', [O.chof1, O.chof2, O.chof3, O.chof4]), escudo: nu(dO, 'escudo', O.escudo), tropieza: nu(dO, 'tropieza', O.tropieza),
    mano: nu(dO, 'mano', O.mano), barra2: par(dO, 'barra2', [O.barra2, O.negro1]), negros: li(dO, 'negros', [O.negro1, O.negro2, O.negro3]), escupe: par(dO, 'escupe', [O.escupe, O.tonerbajo]), ahoga: par(dO, 'ahoga', [O.tonerbajo, O.para]),
    para: nu(dO, 'para', O.para), blanco: par(dO, 'blanco', [O.blanco, O.doblan]), doblan: par(dO, 'doblan', [O.doblan, O.hojas]), hojas: par(dO, 'hojas', [O.hojas, O.END]) };
  X.SKRET = { cruje: par(dR, 'cruje', [un(uT.cruje, R.cruje), un(uT.suelta, R.suelta)]), suelta: nu(dR, 'suelta', un(uT.suelta, R.suelta)), tira: nu(dR, 'tira', R.tira), placaje: nu(dR, 'placaje', R.placaje), tapa: nu(dR, 'tapa', un(uT.golpe, R.tapa)), lee: nu(dR, 'lee', R.lee),
    dings: li(dR, 'dings', [R.ding1, R.ding2, R.ding3]), copia: li(dR, 'copia', [R.copia, R.copia + .35]), escanea: nu(dR, 'escanea', R.escanea), sello: nu(dR, 'sello', R.sello), brillo: par(dR, 'brillo', [R.brillo, R.menu]),
    come: li(dR, 'come', [R.come, R.come + .45, R.come + .9]), traga: nu(dR, 'traga', R.come + 1.3), sacude: nu(dR, 'sacude', R.sacude), vibes: ba(dR, 'vibes', R.sacude, R.caen, 2.6), cuac: nu(dR, 'cuac', NaN),
    caen: nu(dR, 'caen', R.caen), tunel: nu(dR, 'tunel', R.tunel) };
  X.SKDIE = { blues: ba(dD, 'blues', D.bar, D.desliza, 3.35), desliza: par(dD, 'desliza', [D.desliza, D.para]), mira: nu(dD, 'mira', D.mira), sonrie: nu(dD, 'sonrie', D.sonrie), hilo: par(dD, 'hilo', [D.cien + .6, D.caida]),
    ficha: nu(dD, 'ficha', D.ficha + .7), cafe: par(dD, 'cafe', [D.cafe, D.cafe + 2]), caida: par(dD, 'caida', [D.caida, D.funde]) };
  X.SKFIN = { losa: nu(dF, 'losa', un(uF.piedra, F.piedra)), sello: nu(dF, 'sello', un(uF.sello, F.sello)), creditos: { t0: nu(dF, 'creditos', F.creditos), compas: nu(ob(dF.creditos), 'compas', .952) } };
  X.lugares = [[0, 'intro'], [E.A, 'estanque'], [X.SKEST.plaza, 'plaza'], [N.A, 'tienda'], [N.siete, 'siete'], [N.rejilla, 'calle'], [N.cien, 'cien'], [T.A, 'bar'], [T.platillo1 + .5, 'plaza2'],
    [T.platillo2 + .5, 'banco'], [X.SKTRE.llueve, 'bancoLluvia'], [O.A, 'tejado'], [X.SKRET.placaje, 'fuera'], [X.SKRET.caen, 'caida'], [D.A, 'barFin'], [D.cien, 'treinta'], [X.SKDIE.caida[0], 'caida'], [F.A, 'fin']];
  X.mudos = [[X.SKTRE.tres - .05, X.SKTRE.platillos[2] - .9, 1], [O.silencio, O.solucion - .05, 1]];
  X.agacheEsp = [];
  return X; }
const SON_SK = mcTiemposCR();   /* y otra vez al montar la partitura (filmEventsSK), con todo cargado */
/* ===================================================================== LA PARTITURA, ESCENA A ESCENA ===================================================================== */
/* nivel de la banda: 2 (todo) donde casi no se habla, 1 (contrabajo y escobillas) bajo las voces */
function mcNivelCR(bars, umbral = .3) { return b => mcHablanCR(bars[b], bars[b + 1]) < umbral ? 2 : 1; }
/* 1 · ALMAGRE: el estanque, el pato, el tema de Ramiro y la plaza con el tema de SKI a destiempo */
function mcEstCR(E, at) { const X = SON_SK.SKEST, S = SKEST;
  mcPajarosCR(at, S.A + .5, X.plaza, 2.6, 1, 1); mcPajarosCR(at, X.plaza, S.END, 3.4, .7, 2);
  X.chofs.forEach((t, i) => at(t, a => mcChofCR(a, [1, .8, 1.1][i] ?? 1, ['ski', 'cabra', 'cofre'][i] || 'ski', i)));
  at(X.flota, a => mcBarcaCR(a, 2.2, 1)); at(X.sale, a => { mcChorreaCR(a, 1.4, 1, 1); mcPasoMojadoCR(a + .5, 1, 1); mcPasoMojadoCR(a + 1, .8, 2); });
  at(X.desenvaina, a => mcDesenvainaCR(a, 1)); at(X.gira[0], a => mcGiraCR(a, X.gira[1] - X.gira[0], 1));
  at(X.pato + .3, a => sonConBusSK('mus', () => mcEspiasCR(a, 1, 2.2)));
  /* el tema de Ramiro: contrabajo y escobillas bajo las voces; la trompeta solo donde nadie habla; y, tras «Ramiro Lagos.», las cuatro primeras notas al piano */
  const B = X.banda; mcBandaCR(E, { bars: B, ver: 'espias', tim: 'banda', nivel: mcNivelCR(B, .3), v: .9 });
  at(S.ramiroE + .1, a => sonConBusSK('mus', () => [64, 67, 69, 71].forEach((n, i) => mcPianoCR(n + 12, a + i * .2, .8, .5))));
  X.orilla.forEach((t, i) => at(t, a => mcPasoMojadoCR(a, .8, i + 5))); X.pios.forEach((t, i) => at(t, a => { mcPioCR(a, 1, i, i === 0); mcPioCR(a + .35, .7, i + 9); }));
  at(X.nenufar, a => mcNenufarCR(a, 1));
  /* la plaza: el tema de SKI tocado por la banda de Ramiro, a destiempo; los vecinos, la escoba, la tetera; la torrija y el clavel */
  const D = X.destiempo; mcBandaCR(E, { bars: D, ver: 'destiempo', partes: ['A', 'B'], nivel: mcNivelCR(D, .35), mel: mcLibreCR(D, .35), v: .85 });
  at(X.saludan, a => mcSaludanCR(a, 1)); at(X.tetera, a => mcTeteraCR(a, 1)); X.barre.forEach((t, k) => { const lejos = t > X.saludan ? Math.max(.25, 1 - (t - X.saludan - 1.3) / 3.5) : 1; at(t, a => mcBarreCR(a, (k % 2 ? .45 : .65) * lejos, k)); });
  at(X.torrija, a => mcTorrijaCR(a, 1, false)); X.come.forEach((t, i) => at(t, a => mcTorrijaCR(a, 1 - i * .2, true))); at(X.clavel, a => mcClavelCR(a, 1)); }
/* 2 · EL ANUNCIO: la tele, el ding-dong, el hilo gris por la tele, el siete, Rejilla, la planta cien, la lengua y el atasco */
function mcNovCR(E, at) { const X = SON_SK.SKNOV, S = SKNOV;
  at(X.tele, a => mcTeleCR(a, 1)); at(X.dingdong, a => mcDingDongCR(a, 1, 'tele'));
  mcHiloCR(E, X.hiloTele[0], X.hiloTele[1], { bocina: 'tele', v: .7, c: 2.4 }); X.paneles.forEach((t, i) => at(t, a => mcPanelCR(a, 1, i)));
  const D = X.destiempo; mcBandaCR(E, { bars: D, ver: 'destiempo', partes: ['B', 'A'], nivel: () => 1, mel: () => false, v: .7 });
  at(X.siete[0], a => mcSieteCR(a, X.siete[1] - X.siete[0], 1));
  at(X.cien, a => mcAscensorCR(a, 1)); at(X.dingdong2, a => mcDingDongCR(a, .9, 'pared'));
  mcHiloCR(E, X.hilo[0], X.hilo[1], { bocina: 'pared', v: .45, c: 2.4 }); mcHiloCR(E, X.hilo2[0], X.hilo2[1], { bocina: 'pared', v: .45, c: 2.4 });
  at(X.salto, a => mcSaltoCR(a, 1)); at(X.derretido, a => mcDerretidoCR(a, 1)); at(X.lengua, a => mcLenguaCR(a, 1));
  X.dings.forEach((t, i) => at(t, a => mcDingCR(a, 1, i, 'pared'))); at(X.vuelve, a => mcVuelveCR(a, 1, 'pared'));
  at(X.vale, a => mcValeCR(a, 1)); at(X.firma[0], a => mcBoliCR(a, X.firma[1] - X.firma[0], 1, 1)); at(X.firmacopia[0], a => mcBoliCR(a, X.firmacopia[1] - X.firmacopia[0], .9, 2, true)); }
/* 3 · TRES MANERAS: una pieza en tres partes, cada una acaba en el mismo platillo; el tercero, sin redoble */
function mcTreCR(E, at) { const X = SON_SK.SKTRE, S = SKTRE, [p1, p2, p3] = X.platillos, mus = f => a => sonConBusSK('mus', () => f(a));
  at(X.musica, mus(a => mcEspiasCR(a, .8, 1.6)));
  /* 1 · el bar: el tema de Ramiro como blues lento, piano y saxo; bajo Tequila, el acorde del narrador; la banda se calla con el vaso */
  const B1 = X.bar; mcBandaCR(E, { bars: B1, ver: 'espias', tim: 'bar', nivel: b => mcHablanCR(B1[b], B1[b + 1], d => d.who === 'tequila') > .3 ? 1 : 2, mel: mcLibreCR(B1, .3), v: .9 });
  for (const d of DLG) if (d.who === 'tequila' && d.t >= S.A && d.t < S.vaso) { const du = d.tw ?? d.txt.length / 15; at(d.t - .1, a => mcNarraCR(a, du + .6, 'm', .8)); }
  at(X.puerta, a => { mcPuertaCR(a, 1); mcLuzPuertaCR(a + .12, 1); }); at(X.carga[0], a => mcCargaCR(a, X.carga[1] - X.carga[0], 1));
  at(X.vaso[0], a => mcVasoCR(a, X.vaso[1] - X.vaso[0], 1)); at(X.vaso[1], a => mcVasoParaCR(a, 1)); at(X.toc, a => mcTocCR(a, 1)); at(X.suelo, a => { mcCuerpoCR(a, 1); mcVasoParaCR(a + .05, .35); });
  const B1b = X.vuelta1; mcBandaCR(E, { bars: B1b, ver: 'espias', tim: 'bar', nivel: () => 1, k0: 2, v: .85, hasta: p1 - .95 });
  at(p1 - .95, mus(a => sonRedobleSK(a, .9, .2, .9))); at(p1 - .55, a => mcIrisCR(a, .55, 1)); at(p1, a => mcPlatilloCR(a, 1));
  /* 2 · la plaza: la banda entera, con el tema de SKI tropezando por debajo; el tajo que rodea, la patada, la fuente */
  const B2 = X.plaza; mcBandaCR(E, { bars: B2, ver: 'espias', tim: 'banda', ski: true, nivel: mcNivelCR(B2, .3), v: .9 });
  at(X.tajo[0], a => mcTajoCR(a, X.tajo[1] - X.tajo[0], 1)); at(X.patada, a => mcPatadaCR(a, 1)); at(X.vuela[0], a => mcVuelaCR(a, X.vuela[1] - X.vuela[0], 1)); at(X.chof, a => mcChofCR(a, 1.1, 'fuente', 7));
  at(X.patada, mus(a => sonMetalesSK([52, 59, 63, 66], a, .25, 1, { mute: true, sfz: true })));
  at(p2 - .95, mus(a => sonRedobleSK(a, .9, .2, .9))); at(p2 - .55, a => mcIrisCR(a, .55, 1)); at(p2, a => mcPlatilloCR(a, 1));
  /* 3 · el banco: contrabajo, escobillas y vibráfono; se calla en «Es una trampa», vuelve al levantarse; la lluvia; y el platillo sin redoble */
  const B3 = X.banco; mcBandaCR(E, { bars: B3, ver: 'espias', tim: 'vibes', nivel: mcNivelCR(B3, .3), v: .85, hasta: X.cae });
  at(X.sienta, a => mcBancoCR(a, 1)); at(X.vuelta, a => paperFlip(a, .8)); at(X.cae, mus(a => mcEspiasCR(a, .75, 2)));
  at(X.levanta, a => { mcChorreaCR(a, 1, .9, 11); creak(a, .4); });
  const B4 = X.banco2; mcBandaCR(E, { bars: B4, ver: 'espias', tim: 'vibes', nivel: () => 1, k0: 1, v: .8, hasta: X.tres - .05 });
  at(X.cala, a => { cloth(a, .4, .5); MC_RIFF_CR.slice(0, 5).forEach(([s, n, d]) => sonConBusSK('mus', () => mcTrompetaCR(n, a + s * .2, d * .2, .8))); });
  /* el siete: llega por detrás durante «Si no lo canjeo…», abre, espera al ralentí (bajísimo, dentro del silencio), cierra tras «Cuenta.» y arranca con el platillo */
  /* el freno de aire y el pfff de la puerta se apartan del «Llueve.» de Ramiro (311,85–312,2), que es corto y caía debajo: 7,5 dB de voz */
  at(X.bus[0], a => mcBusLlegaCR(a, X.bus[1] - X.bus[0], .9)); at(X.abre + .3, a => mcPfffCR(a, .85, true)); at(X.abre + .6, a => mcRalentiCR(a, Math.max(.6, X.arranca - X.abre - .6), .8));
  at(X.cierra, a => mcPfffCR(a, .9, false)); at(X.arranca, a => mcArrancaCR(a, 3, 1));
  at(p3, a => mcPlatilloCR(a, 1)); }
/* 4 · EL ORIGINAL: el escáner, las copias, el silencio, la pelea con los dos temas a la vez, la mano en el cristal y la máquina que se ahoga */
function mcOriCR(E, at) { const X = SON_SK.SKORI, mus = f => a => sonConBusSK('mus', () => f(a));
  at(X.pone, a => { paperFlip(a, .7); creak(a + .2, .4); }); at(X.barra[0], a => mcBarraCR(a, X.barra[1] - X.barra[0], 1));
  X.chucs.forEach((t, i) => at(t, a => mcChucCR(a, .9, 1, false, i))); X.bandejas.forEach((t, i) => at(t, a => { mcBandejaCR(a, 1); mcLevantaCR(a + .35, 1.1, 1, i); }));
  mcTurbaCR(at, X.coja, SKORI.silencio - .3, 1.6, .7, 1);
  const V = X.vamp; mcBandaCR(E, { bars: V, ver: 'espias', tim: 'vibes', nivel: () => 1, mel: () => false, v: .7 });
  at(X.giran, a => { mcGiranCR(a, 1); sonConBusSK('mus', () => mcEspiasCR(a, .8, 2.2, -2)); });
  const Os = X.oscuro; mcBandaCR(E, { bars: Os, ver: 'espias', tim: 'vibes', nivel: () => 1, mel: () => false, tr: -2, v: .75, desde: X.giran + 1.2 });
  mcTurbaCR(at, X.vienen[0], X.vienen[1], 7, .9, 2); at(X.agarra, a => mcAgarraCR(a, 1)); at(X.ascensor, a => mcAscensorCR(a, .9));
  /* la pelea: LOS DOS TEMAS A LA VEZ, A COMPÁS (12/8, acelerando); el chuc-chuc en el 1 y el 3 (en cada negra desde la bandeja) */
  const P = X.pelea; mcBandaCR(E, { bars: P, ver: 'dos', partes: ['A', 'B'], nivel: mcNivelCR(P, .45), v: .95 });
  for (let b = 0; b < P.length - 1; b++) { const B = P[b + 1] - P[b]; for (let j = 0; j < 4; j++) { const t = P[b] + j * B / 4; if (j % 2 && t < X.bandeja) continue; at(t, a => mcChucCR(a, .75, 1, false, b * 4 + j)); } }
  for (let t = X.bandeja; t < X.mano - .3; t += 1.1) at(t + .4, a => mcBandejaCR(a, .7));
  mcTurbaCR(at, P[0], X.mano - .3, 4, .7, 3);
  at(X.ala, a => mcTocCR(a, 1)); at(X.patada, a => mcPatadaCR(a, 1)); X.chofs.forEach((t, i) => at(t, a => mcChofBlandoCR(a, 1 - i * .1, i))); at(X.escudo, a => mcEscudoCR(a, 1)); at(X.tropieza, a => mcTropiezaCR(a, 1));
  /* la mano en el cristal: la música se calla; la barra, los tres negros, la consola roja; la máquina se ahoga (cada chuc más lento y más grave) y se para */
  at(X.mano, a => mcManoCristalCR(a, 1)); at(X.barra2[0], a => mcBarraCR(a, X.barra2[1] - X.barra2[0], 1.1));
  X.negros.forEach((t, i) => at(t, a => { mcChucCR(a, 1, .9, true, 50 + i); mcBandejaCR(a + .35, 1, true); }));
  for (let t = X.escupe[0], k = 0; t < X.escupe[1] - .1; t += .22, k++) { const kk = k; at(t, a => mcChucCR(a, .8, 1.05, false, 60 + kk)); if (k % 2 === 0) at(t + .1, a => mcPitidoCR(a, 1)); }
  { const [t0, t1] = X.ahoga; let t = t0, k = 0; while (t < t1 - .2) { const u = (t - t0) / (t1 - t0), kk = k; at(t, a => mcChucCR(a, .85 - .3 * u, 1 - .45 * u, false, 80 + kk)); t += .3 + .6 * u; k++; } }
  at(X.para, a => mcParaCR(a, 1)); at(X.blanco[0], a => mcBlancoCR(a, X.blanco[1] - X.blanco[0], 1));
  for (let k = 0; k < 8; k++) { const kk = k; at(X.doblan[0] + (X.doblan[1] - X.doblan[0] - .4) * k / 8, a => mcDoblaCR(a, .9, kk, (kk / 7 - .5) * 1.4)); }
  at(X.hojas[0], a => { mcFoliosCR(a, X.hojas[1] - X.hojas[0], 1); sonConBusSK('sala', () => [62, 66, 69, 73, 76].forEach((n, i) => sonVibrafonoSK(n, a + .3 + i * .08, 2.4, .45, { motor: 4 }))); }); }
/* 5 · RETIRADO: la tapa, el contrato, la torrija pagada, el cuac y la caída */
function mcRetCR(E, at) { const X = SON_SK.SKRET, mus = f => a => sonConBusSK('mus', () => f(a));
  at(X.cruje[0], a => mcCrujeCR(a, X.cruje[1] - X.cruje[0], 1)); at(X.suelta, a => mcSueltaCR(a, 1)); at(X.tira, a => whoosh(a, .45, .8, 400, 2200));
  at(X.placaje, a => mcPlacajeCR(a, 1)); at(X.tapa, a => mcTapaCR(a, 1)); at(X.lee, a => mcAbreTapaCR(a, 1));
  X.dings.forEach((t, i) => at(t, a => mcDingCR(a, 1, i, 'tejado'))); X.copia.forEach((t, i) => at(t, a => mcTacCR(a, 1 - i * .2))); at(X.escanea, a => mcEscaneaCR(a, 1)); at(X.sello, a => mcSelloCR(a, 1));
  at(X.brillo[0], a => sonBrillaSK(a, Math.max(.8, X.brillo[1] - X.brillo[0]), 1)); X.come.forEach((t, i) => at(t, a => sonMasticaSK(a, 1.2, 90 + i))); at(X.traga, a => mcTragaCR(a, 1));
  at(X.sacude, a => mcSacudeCR(a, 1));
  const V = X.vibes; mcBandaCR(E, { bars: V, ver: 'espias', tim: 'vibes', nivel: mcNivelCR(V, .3), v: .75 });
  /* la caída: la última frase del riff en la trompeta con sordina, el vacío y el tema de SKI íntimo, y el túnel de la serie */
  at(X.caen, a => { MC_RIFF_CR.slice(15).forEach(([s, n, d]) => sonConBusSK('mus', () => mcTrompetaCR(n, a + (s - 15) * .24, d * .24, .8))); sonCaeVacioSK(a, Math.max(1, Math.min(X.tunel - X.caen - .2, SKRET.hadichocuac - X.caen - .3)), .55); });
  sonTocaSK(E, { ver: 'intima', t0: X.caen + 2.2, compas: 1.9, forma: [['A', 0, 4]], hasta: X.tunel - .1, v: .7 });
  at(X.tunel, a => sonTunelSK(a, 1.4, 1)); }
/* 6 · LAS DIEZ: el bar (el tema del Bar Tequila), el vaso que se desliza, la oficina de la planta treinta, el café y la caída */
function mcDieCR(E, at) { const X = SON_SK.SKDIE, S = SKDIE;
  const B = X.blues; mcBandaCR(E, { bars: B, ver: 'blues', de: 0, nivel: b => mcHablanCR(B[b], B[b + 1], d => d.who === 'tequila') > .35 ? 1 : 2, mel: mcLibreCR(B, .3), piano: b => b % 2 === 1, v: .9 });
  for (const d of DLG) if (d.who === 'tequila' && d.t >= S.A && d.t < S.desliza) { const du = d.tw ?? d.txt.length / 15, ix = Math.floor((d.t - B[0]) / (B[1] - B[0])) % 12; at(d.t - .1, a => mcNarraCR(a, du + .6, MC_BLUES_CR.acordes[Math.max(0, ix)], .8)); }
  at(X.desliza[0], a => mcVasoCurvaCR(a, X.desliza[1] - X.desliza[0], 1)); at(X.desliza[1], a => { mcVasoParaCR(a, 1); sonConBusSK('mus', () => sonMetalesSK([55, 58, 62, 65], a, .25, .8, { mute: true, sfz: true })); });
  at(X.sonrie, a => mcFinalBarCR(a, .9, 72, 2));
  mcHiloCR(E, X.hilo[0], X.hilo[1], { bocina: 'pared', v: .4, c: 2.4 });
  at(X.ficha - .22, a => mcFicharCR(a, 1)); at(X.cafe[0], a => mcCafeCR(a, X.cafe[1] - X.cafe[0], 1));
  at(X.caida[0], a => { sonTunelSK(a, 1.4, 1); sonCaeVacioSK(a + 1.2, Math.max(1, X.caida[1] - X.caida[0] - 1.2), .8); }); }
/* 7 · NO CONSTA: la losa, el COMPULSADO de la tarjeta y los créditos (el tema en folk) */
function mcFinCR(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); at(X.sello, a => mcSelloCR(a, 1, true)); sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
/* LAS VOCES QUE SUENAN AQUÍ: las letras de la megafonía (por su bocina: la tele antes del siete, el tejado y la tapa en SKORI y SKRET, la pared en el resto) y
   el «...Cuac.» de Ramiro (sus letras se callan y suena un cuac, en la primera letra). Las letras se marcan con b.mute (99_pelicula.js no toca las mudas) */
function mcVocesCR(E, at) { const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || [], N = SKNOV, O = SKORI, R = SKRET;
  const bocina = t => t < N.siete ? 'tele' : (t >= O.A && t < R.END) ? 'tejado' : 'pared';
  for (const b of BL) if (b.who === 'megafonia') { b.mute = true; const tp = bocina(b.t); at(b.t, a => mcMegaVozCR(a, b, tp, 1)); }
  const fijos = [SON_SK.SKEST.cuac, NaN, SON_SK.SKRET.cuac]; let k = 0;
  for (const d of DLG) { if (d.who !== 'ramiro' || !/Cuac/.test(d.txt)) continue; const w = d.tw ?? d.txt.length / 15, mias = BL.filter(b => b.who === 'ramiro' && b.t >= d.t - .05 && b.t <= d.t + w + .3);
    mias.forEach(b => { b.mute = true; }); const t = isFinite(fijos[k]) ? fijos[k] : (mias.length ? mias[0].t : d.t + .3); at(t, a => mcCuacCR(a, 1)); k++; } }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, mcTiemposCR()); } catch (e) { console.warn('sonido · tiempos', e); }
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', sonGrimrTodoSK); parte('voces', mcVocesCR);
  parte('SKEST', mcEstCR); parte('SKNOV', mcNovCR); parte('SKTRE', mcTreCR); parte('SKORI', mcOriCR); parte('SKRET', mcRetCR); parte('SKDIE', mcDieCR); parte('SKFIN', mcFinCR);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL AGACHE ===================================================================== */
/* la mezcla del especial: los ambientes por sitio (la lluvia de Rejilla: sorda tras el plástico, media y clara al aire; la marquesina; el agua del estanque y
   la fuente; el gentío de la plaza; la sala), el agache, el recorte por escena (antes del compresor) y la ganancia tras él (post) */
const MEZCLA_CR = { vol: 3.0, voz: 1.5,
  amb: { aire: { estanque: .006, plaza: .004, plaza2: .004, banco: .006, tienda: .003 },
    agua: { estanque: .012 },
    fuente: { plaza: .006, plaza2: .012, banco: .003, bancoLluvia: .002 },
    gente: { plaza: .01, plaza2: .007, tienda: .007 },
    room: { siete: .006, cien: .007, bar: .008, barFin: .008, treinta: .007, fin: .005 },
    calle: { calle: .009, siete: .01 },
    lluSorda: { siete: .012, calle: .009, cien: .006, tejado: .012, fuera: .012, treinta: .01, bancoLluvia: .008 },
    lluMedia: { calle: .006, tejado: .005, fuera: .009, bancoLluvia: .007 },
    lluClara: { calle: .0015, tejado: .0012, fuera: .006, bancoLluvia: .003 },
    marquesina: { tejado: .008 } },
  racha: ['aire', 'lluClara'],
  agache: { def: .3, plaza: .26, bar: .28, barFin: .28, cien: .3, grimr: .16, quien: { megafonia: .22, tequila: .34 }, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKEST: 1.6, SKNOV: 1.6, SKTRE: 1.6, SKORI: 1.9, SKRET: 1.95, SKDIE: 1.6, SKFIN: 1 },
  post: { SKORI: 1.06, SKRET: 1.08 } };
function filmAudioInitSK() { const M = sonMasterSK(MEZCLA_CR);
  auBed('aire', AU.white, 'bandpass', 900, .4); auBed('agua', AU.brown, 'bandpass', 520, .7); auBed('fuente', AU.white, 'bandpass', 1600, .6); auBed('gente', AU.white, 'bandpass', 700, 1.2);
  auBed('room', AU.brown, 'lowpass', 220, .5); auBed('calle', AU.brown, 'lowpass', 160, .6);
  auBed('lluSorda', AU.brown, 'lowpass', 330, .5); auBed('lluMedia', AU.white, 'bandpass', 1900, .5); auBed('lluClara', AU.white, 'highpass', 5200, .4); auBed('marquesina', AU.white, 'bandpass', 3200, 2);
  return M; }
function filmBedsSK(t, n) { sonMezclaSK(t, n, SON_SK, MEZCLA_CR); }
