/* =====================================================================
   SKI · ESPECIAL «EL HOMBRE DE LA ESPADA BARATA» (el cruce con Ramiro Lagos) · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras)
   Los instrumentos de la serie, sus versiones del tema, el máster y la mezcla de cada cuadro son los de ../../src/30_musica.js; la cabecera, sonCabeceraSK.
   Aquí, lo del especial (prefijo mc, nombres en CR): LA BANDA DE RAMIRO (sus temas, reescritos nota por nota de sus propias películas), los sonidos de
   Almagre, los de la pelea, y la partitura escena a escena. Da filmEventsSK(), filmAudioInitSK() y filmBedsSK(t, n) a 99_pelicula.js.
     · EL TEMA DE RAMIRO (MC_RIFF_CR): contrabajo que camina, escobillas y metales con sordina · EL ACORDE DE ESPÍAS (mcEspiasCR) · EL TEMA DEL BAR TEQUILA
       (MC_BLUES_CR) · EL CUAC (mcCuacCR).
     · SKI EN ALMAGRE: su tema tocado por la banda de Ramiro, a destiempo. TRES MANERAS: el tema de Ramiro tres veces, y cada parte acaba en el mismo platillo.
     · LA PELEA: primero el tema de SKI solo; llega el de Ramiro; con el barrio, LOS DOS A LA VEZ Y A COMPÁS (en el estanque iban cada uno por su lado).
       Dos silencios: el puño del gigante («Retirado.») y la mirada de los dos.
     · LA SILLA, LO QUE FALTA Y EL VALE: casi sin música. Unas notas sueltas de piano; en «Tú.», nada, y nada después durante un buen rato.
   Los instantes finos los publican las escenas (estTiemposSK, treTiemposSK, silTiemposSK, dieTiemposSK, peaPistasA…E).
   NADA DE ESTO SE HA ESCUCHADO: está medido (pruebas/audio.js), no oído.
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
/* ===================================================================== PAPEL, BOLÍGRAFO Y SELLO ===================================================================== */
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
/* ===================================================================== EL TEJADO: EL GRAN ESCÁNER Y LAS COPIAS ===================================================================== */
/* EL PAPEL QUE SE LEVANTA: un folio se despliega y es un SKI gris (de at a at + dur: el papel que cruje cada vez más arriba y el «¡fump!» al quedarse de pie) */
function mcLevantaCR(at, dur = 1.2, v = 1, s = 0) { const d = sonBusSK('sfx'), n = Math.max(4, Math.round(dur * 7)); for (let k = 0; k < n; k++) { const u = k / n, a = at + u * dur + .03 * hsh(k, 821 + s); noiseHit(a, .05, { type: 'bandpass', f: 1500 + 2600 * u, q: 1.4, vol: .04 * v * (.5 + .5 * u), dest: d }); }
  noiseHit(at + dur, .12, { type: 'lowpass', f: 900, brown: true, vol: .08 * v, dest: d }); paperFlip(at + dur, .5 * v); }
/* un SALTITO a la pata coja de un SKI de papel (un golpe ligero y el papel que cruje) · el gris que se cae (el papel que se aplasta) */
function mcSaltitoCR(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan), k = 1 + .2 * (hsh(s, 831) - .5); tone(190 * k, at, .06, .04 * v, 'sine', 120 * k, d, .002); noiseHit(at, .035, { type: 'bandpass', f: 2600 * k, q: 1.6, vol: .03 * v, dest: d }); }
function mcFoliosCR(at, dur = 2, v = 1, s = 0) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 1500, f2: 900, q: .7, vol: .02 * v, vol2: .008 * v, atk: .4, rel: D * .5, dest: d });
  for (let k = 0; k < Math.round(D * 6); k++) { const a = at + D * hsh(k + s * 9, 891); noiseHit(a, .06, { type: 'highpass', f: 2600 + 2400 * hsh(k, 893 + s), vol: .02 * v, dest: sonPanSK(d, (hsh(k, 895) - .5) * 1.6) }); } }
/* un pliegue de papel (uno: el crujido seco y el roce) · la pasta (el papel mojado que se aplasta del todo) */
function mcPliegueCR(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan); noiseHit(at, .05, { type: 'highpass', f: 3000 + 900 * hsh(s, 883), vol: .04 * v, dest: d }); noiseHit(at + .02, .1, { type: 'bandpass', f: 1800, q: 1, vol: .022 * v, atk: .04, dest: d }); }
function mcPastaCR(at, v = 1, s = 0) { const d = sonBusSK('sfx'); noiseHit(at, .35, { type: 'lowpass', f: 700, f2: 220, brown: true, vol: .16 * v, atk: .02, dest: d }); tone(120, at, .25, .05 * v, 'sine', 70, d, .01); mcChorreaCR(at + .1, .5, .4 * v, s + 60); }
/* ===================================================================== RETIRAR UN ÁNADE: LA TAPA ===================================================================== */
/* algo grande CRUJE (de at a at + dur: el metal que se queja a golpes, cada vez más) */
function mcCrujeCR(at, dur = 1.6, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), D = Math.max(.5, dur), o = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + D + .1;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(44, at); o.frequency.linearRampToValueAtTime(72, at + D); bp.type = 'bandpass'; bp.Q.value = 4; bp.frequency.setValueAtTime(380, at); bp.frequency.linearRampToValueAtTime(620, at + D); l.type = 'square'; l.frequency.setValueAtTime(8, at); l.frequency.linearRampToValueAtTime(15, at + D);
  lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.08 * v, at + .2); g.gain.linearRampToValueAtTime(.14 * v, at + D); g.gain.linearRampToValueAtTime(0, at + D + .05);
  o.connect(am); am.connect(bp); bp.connect(g); g.connect(d); o.start(at); l.start(at); o.stop(fin); l.stop(fin); creak(at + .1, .6 * v); creak(at + D * .6, .8 * v); }
/* Pliego abre la tapa (la bisagra) · la Copia: su «tac» de plástico */
function mcAbreTapaCR(at, v = 1) { creak(at, .6 * v); noiseHit(at + .1, .3, { type: 'bandpass', f: 800, f2: 1500, q: 1.2, vol: .05 * v, atk: .05, dest: sonBusSK('sfx') }); paperFlip(at + .45, .6 * v); }
function mcTacCR(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 3, vol: .07 * v, dest: d }); tone(640, at, .05, .03 * v, 'triangle', 520, d, .001); }
/* cuánto de [t0, t1] se habla (0…1); f(d) elige las líneas que cuentan · ¿está libre el compás b de una lista de compases? */
function mcHablanCR(t0, t1, f) { let s = 0; for (const d of DLG) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
function mcLibreCR(bars, umbral = .2, f) { return b => mcHablanCR(bars[b], bars[b + 1], f) < umbral; }
/* los compases de [t0, t1]: n iguales de unos `dur` s · o que aceleran de d0 a d1 s (ajustados para caer justo en t1) */
function mcCompasesCR(t0, t1, dur) { const n = Math.max(1, Math.round((t1 - t0) / dur)), o = []; for (let k = 0; k <= n; k++) o.push(t0 + k * (t1 - t0) / n); return o; }
function mcAcelCR(t0, t1, d0, d1) { const n = Math.max(1, Math.round((t1 - t0) / ((d0 + d1) / 2))), L = [], o = [t0]; for (let k = 0; k < n; k++) L.push(d0 + (d1 - d0) * (n > 1 ? k / (n - 1) : 0)); const s = (t1 - t0) / L.reduce((a, b) => a + b, 0); let t = t0; for (const d of L) { t += d * s; o.push(t); } o[n] = t1; return o; }
/* un pájaro de Almagre (determinista: s es la semilla) · los pájaros de un sitio de t0 a t1 (uno cada `cada` s de media) */
function mcPajaroCR(at, v = 1, s = 0) { const n = 2 + Math.floor(hsh(s, 951) * 3), d = sonPanSK(sonBusSK('lejos'), (hsh(s, 953) - .5) * 1.4); for (let k = 0; k < n; k++) { const f = 2600 + 1600 * hsh(s * 3 + k, 955); tone(f, at + k * .11, .07, .012 * v, 'sine', f * 1.35, d, .004); } }
function mcPajarosCR(at_, t0, t1, cada = 3, v = 1, s = 0) { for (let t = t0 + cada * hsh(s, 957), k = 0; t < t1 - .3; k++) { const tt = t, kk = k; at_(tt, a => mcPajaroCR(a, v * (.6 + .4 * hsh(kk, 959 + s)), kk + s * 41)); t += cada * (.5 + hsh(k, 961 + s)); } }
/* ===================================================================== LO NUEVO DE ESTA VUELTA ===================================================================== */
/* el golpe de una pelea: 'espada' (acero y papel duro) · 'papel' (un cuerpo de papel) · 'cuerpo' (SKI) · 'corte' (el tajo que pasa) · 'enorme' (el gigante) */
function mcGolpeCR(at, tipo, v = 1, s = 0) { const d = sonBusSK('sfxSala');
  if (tipo === 'espada') { sonParadaSK(at, .8 * v); noiseHit(at, .06, { type: 'bandpass', f: 1500 + 500 * hsh(s, 971), q: 1.6, vol: .14 * v, dest: d }); }
  else if (tipo === 'papel') { thump(at, .8 * v, 95); noiseHit(at, .09, { type: 'bandpass', f: 1300, q: 1, vol: .2 * v, dest: d }); mcPliegueCR(at + .04, 1.4 * v, s); }
  else if (tipo === 'cuerpo') { mcCuerpoCR(at, v); }
  else if (tipo === 'corte') { sonEspadaSK(at - .12, .9 * v, s); mcRasgaCR(at, .7 * v, s); }
  else { mcFoliosCR(at, .9, 2.2 * v, s); thump(at, 1.5 * v, 48); noiseHit(at, .5, { type: 'lowpass', f: 480, brown: true, vol: .4 * v, dest: d }); tone(62, at, .9, .3 * v, 'sine', 30, d, .004); } }
/* EL ¡RAS! del papel que se rasga: muchos chasquidos seguidos que suben */
function mcRasgaCR(at, v = 1, s = 0) { const d = sonBusSK('sfx'); for (let k = 0; k < 16; k++) noiseHit(at + k * .017, .03, { type: 'bandpass', f: 1500 + 190 * k + 500 * hsh(k, 973 + s), q: 1.3, vol: .11 * v * (1 - k / 22), dest: d }); sonRuidoSK(at, .32, { type: 'highpass', f: 2600, f2: 5200, vol: .07 * v, vol2: .02 * v, atk: .01, rel: .12, dest: d }); }
/* un paso del gigante de folios */
function mcPasoGiganteCR(at, v = 1, s = 0) { thump(at, 1.2 * v, 44); mcFoliosCR(at, .7, 1.4 * v, s); sonConBusSK('mus', () => sonTimbalSK(33, at, .7 * v)); }
/* una farola que se enciende (el arco y el zumbido corto) · una gota en una ruina */
function mcFarolaCR(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); noiseHit(at, .025, { type: 'highpass', f: 4200, vol: .05 * v, dest: d }); tone(880 + 60 * hsh(s, 977), at + .02, .5, .006 * v, 'sine', null, d, .05); tone(110, at + .02, .7, .012 * v, 'triangle', null, d, .1); }
function mcGotaCR(at, v = 1, s = 0) { const d = sonPanSK(sonBusSK('lejos'), (hsh(s, 979) - .5) * 1.4), f = 900 + 700 * hsh(s, 981); tone(f, at, .07, .03 * v, 'sine', f * 1.7, d, .002); }
/* el piano solo de las escenas calladas: unas notas del riff de Ramiro, despacio */
function mcSoloCR(at, ns, paso = .9, v = 1, dur = 2.6) { sonConBusSK('mus', () => ns.forEach((n, i) => { if (n) mcPianoCR(n, at + i * paso, v, dur); })); }
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* los instantes del especial: las marcas de 07_dialogos.js y lo que publican las escenas (estTiemposSK, treTiemposSK, dieTiemposSK; las listas de golpes
   de la pelea, peaPistasA…E). lugares = [[desde, sitio]…] para los ambientes · mudos = los silencios en que se calla la música */
function mcTiemposCR() { const E = SKEST, T = SKTRE, L = SKSIL, P = SKPEL, F = SKFAL, V = SKVAL, D = SKDIE, X = { SKEST: estTiemposSK().SKEST, SKTRE: treTiemposSK().SKTRE, SKSIL: silTiemposSK(), ...dieTiemposSK() };
  X.lugares = [[0, 'intro'], [SKRUI.A, 'ruinas'], [E.A, 'estanque'], [E.plaza, 'plaza'], [T.A, 'bar'], [X.SKTRE.platillos[0] + .5, 'plaza2'], [X.SKTRE.platillos[1] + .5, 'banco'], [L.A, 'tarde'], [L.farolas, 'noche'], [P.A, 'pelea'], [F.A, 'papel'], [V.A, 'vale'], [V.caen, 'caida'],
    [D.bar, 'barFin'], [D.noche, 'noche'], [D.tunel2, 'caida'], [SKFIN.A, 'fin']];
  X.mudos = [[T.tres - .05, X.SKTRE.platillos[2] - .9, 1], [P.empujon + .3, P.coge, 1], [V.antes, V.despues + 1.6, 1]]; X.agacheEsp = []; return X; }
let SON_SK = null;
/* ===================================================================== LA PARTITURA, ESCENA A ESCENA ===================================================================== */
/* nivel de la banda: 2 (todo) donde casi no se habla, 1 (contrabajo y escobillas) bajo las voces */
function mcNivelCR(bars, umbral = .3) { return b => mcHablanCR(bars[b], bars[b + 1]) < umbral ? 2 : 1; }
const mcMusCR = f => a => sonConBusSK('mus', () => f(a));
/* 1 · NO HAY NADIE: goteras, papel, hierro viejo; el tema de SKI, íntimo, una vez, mientras busca; después, el miedo */
function mcRuiCR(E, at) { const S = SKRUI; for (let k = 0, t = S.plof3 + 1; t < S.END; k++, t += .9 + 1.9 * hsh(k, 983)) { const kk = k, tt = t; at(tt, a => mcGotaCR(a, .7 + .5 * hsh(kk, 985), kk)); }
  at(S.avion + .2, a => whoosh(a, S.plof1 - S.avion - 1.4, .25, 700, 1700)); [S.plof1, S.plof2, S.plof3].forEach((t, i) => at(t, a => { mcCuerpoCR(a, [.9, .7, .6][i]); mcFoliosCR(a, 1.2, 1.8, i); }));
  at(S.sale, a => mcFoliosCR(a, .8, 1.6, 7)); at(S.torno + .2, a => mcCrujeCR(a, .9, .6)); at(S.empuja, a => mcCrujeCR(a, Math.max(.6, S.rodea - S.empuja), .9)); at(ruiPistas().choca, a => mcTocCR(a, 1)); at(S.cajon + .05, a => mcAbreTapaCR(a, 1.4)); at(S.contrato, a => paperFlip(a, 1));
  sonTocaSK(E, { ver: 'intima', t0: S.nadieE, compas: 1.9, forma: [['A', 0, 8]], desde: S.nadieE, hasta: S.contrato + 1.4, v: .6 });
  at(S.peligro - .1, mcMusCR(a => sonCuerdasSK([38, 45, 50], a, S.mariposa - S.peligro, .7, { atk: .1, rel: .6, f: 1200 }))); at(S.desenvaina, a => mcDesenvainaCR(a, 1)); at(S.foto, a => paperFlip(a, 1)); at(S.foto + .1, mcMusCR(a => mcEspiasCR(a, .9, 2)));
  at(S.maximo, mcMusCR(a => sonCuerdasSK([37, 44, 49], a, S.miedo - S.maximo, .8, { atk: .1, rel: .6, f: 1300 }))); at(S.cartel, mcMusCR(a => mcSoloCR(a + .1, [64, 67, 69, 71], .32, .9, 1.4)));
  at(S.vacio, mcMusCR(a => sonCuerdasSK([33, 40], a, S.END - S.vacio, .9, { atk: 1.6, rel: .4, f: 700 }))); at(S.junta, a => sonEterSK(a, S.mano - S.junta, .8)); for (let k = 0; k < 5; k++) at(S.mano + .1 + k * .3, a => mcPliegueCR(a, 1.5, k + 20)); at(S.entero, a => mcLevantaCR(a, 1.4, 1.4, 3));
  for (let k = 0; k < 6; k++) at(S.entero + 1.5 + k * .55, a => mcSaltitoCR(a, 1.5, k)); at(S.paso, mcMusCR(a => sonTimbalSK(33, a, .8))); }
/* 2 · ALMAGRE: el estanque, el pato, el tema de Ramiro y la plaza con el tema de SKI a destiempo */
function mcEstCR(E, at) { const X = SON_SK.SKEST, S = SKEST, B = mcCompasesCR(S.lagos, S.plaza, 2.35), D = mcCompasesCR(S.plaza, S.END, 2.2);
  mcPajarosCR(at, S.A + .5, X.plaza, 2.6, 1, 1); mcPajarosCR(at, X.plaza, S.END, 3.4, .7, 2);
  X.chofs.forEach((t, i) => at(t, a => mcChofCR(a, [1, .8, 1.1][i] ?? 1, ['ski', 'cabra', 'cofre'][i] || 'ski', i))); [S.pato1, S.pato2, S.pato3].forEach((t, i) => { at(t, a => mcPioCR(a, 1, i, i === 2)); at(t + .1, mcMusCR(a => sonPizzSK(50 + i * 2, a, .9))); });
  at(X.flota, a => mcBarcaCR(a, 2.2, 1)); at(X.sale, a => { mcChorreaCR(a, 1.4, 1, 1); mcPasoMojadoCR(a + .5, 1, 1); mcPasoMojadoCR(a + 1, .8, 2); }); at(X.pato + .3, mcMusCR(a => mcEspiasCR(a, 1, 2.2)));
  mcBandaCR(E, { bars: B, ver: 'espias', tim: 'banda', nivel: mcNivelCR(B, .3), v: .9 }); at(S.ramiroE + .1, mcMusCR(a => [64, 67, 69, 71].forEach((n, i) => mcPianoCR(n + 12, a + i * .2, .8, .5))));
  X.orilla.forEach((t, i) => at(t, a => mcPasoMojadoCR(a, .8, i + 5))); X.pios.forEach((t, i) => at(t, a => { mcPioCR(a, 1, i, i === 0); mcPioCR(a + .35, .7, i + 9); })); at(X.nenufar, a => mcNenufarCR(a, 1));
  mcBandaCR(E, { bars: D, ver: 'destiempo', partes: ['A', 'B'], nivel: mcNivelCR(D, .35), mel: mcLibreCR(D, .35), v: .85 });
  at(X.saludan, a => mcSaludanCR(a, 1)); at(X.tetera, a => mcTeteraCR(a, 1)); X.barre.forEach((t, k) => { const lejos = t > X.saludan ? Math.max(.25, 1 - (t - X.saludan - 1.3) / 3.5) : 1; at(t, a => mcBarreCR(a, (k % 2 ? .45 : .65) * lejos, k)); });
  at(X.torrija, a => mcTorrijaCR(a, 1, false)); X.come.forEach((t, i) => at(t, a => mcTorrijaCR(a, 1 - i * .2, true))); at(X.clavel, a => mcClavelCR(a, 1)); }
/* 3 · TRES MANERAS: una pieza en tres partes, cada una acaba en el mismo platillo; el tercero, sin redoble */
function mcTreCR(E, at) { const X = SON_SK.SKTRE, S = SKTRE, [p1, p2, p3] = X.platillos, ba = k => mcCompasesCR(X[k].t0, X[k].t1, X[k].compas); at(X.musica, mcMusCR(a => mcEspiasCR(a, .8, 1.6)));
  /* 1 · el bar: blues lento, piano y saxo; bajo Tequila, el acorde del narrador; la banda se calla con el vaso */
  const B1 = ba('bar'); mcBandaCR(E, { bars: B1, ver: 'espias', tim: 'bar', nivel: b => mcHablanCR(B1[b], B1[b + 1], d => d.who === 'tequila') > .3 ? 1 : 2, mel: mcLibreCR(B1, .3), v: .9 });
  for (const d of DLG) if (d.who === 'tequila' && d.t >= S.A && d.t < S.vaso) { const du = d.tw ?? d.txt.length / 15; at(d.t - .1, a => mcNarraCR(a, du + .6, 'm', .8)); }
  at(X.puerta, a => { mcPuertaCR(a, 1); mcLuzPuertaCR(a + .12, 1); }); at(X.carga[0], a => mcCargaCR(a, X.carga[1] - X.carga[0], 1)); at(X.vaso[0], a => mcVasoCR(a, X.vaso[1] - X.vaso[0], 1)); at(X.vaso[1], a => mcVasoParaCR(a, 1));
  at(S.tajoU + .1, a => sonEspadaSK(a, 1, 1)); at(X.clava + .02, a => { sonMaderaSK(a, 1.4, 55); thump(a, .8, 90); }); at(X.tac, a => mcVasoParaCR(a, .8)); at(X.toc, a => mcTocCR(a, 1)); at(X.taburete, a => { mcCuerpoCR(a, .9); creak(a + .1, .7); }); at(X.resbala[0], a => cloth(a, Math.max(.4, X.resbala[1] - X.resbala[0]), .9)); at(X.resbala[1], a => mcCuerpoCR(a, 1));
  const B1b = ba('vuelta1'); mcBandaCR(E, { bars: B1b, ver: 'espias', tim: 'bar', nivel: () => 1, k0: 2, v: .85, hasta: p1 - .95 });
  at(p1 - .95, mcMusCR(a => sonRedobleSK(a, .9, .2, .9))); at(p1 - .55, a => mcIrisCR(a, .55, 1)); at(p1, a => mcPlatilloCR(a, 1));
  /* 2 · la plaza: la banda entera, con el tema de SKI tropezando por debajo */
  const B2 = ba('plaza'); mcBandaCR(E, { bars: B2, ver: 'espias', tim: 'banda', ski: true, nivel: mcNivelCR(B2, .3), v: .9 });
  at(X.tajo[0], a => mcTajoCR(a, X.tajo[1] - X.tajo[0], 1)); for (const [i, t] of [X.estocada, X.barre, X.alto].entries()) at(t, a => { sonEspadaSK(a, .9, i + 3); whoosh(a + .1, .3, .5, 700, 2200); }); at(X.pisa, a => { mcTocCR(a, .8); sonEspadaSK(a, .4, 7); }); at(X.tira[0], a => mcCrujeCR(a, X.tira[1] - X.tira[0], .5));
  at(X.pretil, a => mcTocCR(a, .5)); at(X.equilibrio[0], a => mcCrujeCR(a, 1.6, .35)); at(X.patada, a => mcPatadaCR(a, 1)); at(X.vuela, a => mcVuelaCR(a, X.chof - X.vuela, 1)); at(X.chof, a => mcChofCR(a, 1.1, 'fuente', 7));
  at(X.patada, mcMusCR(a => sonMetalesSK([52, 59, 63, 66], a, .25, 1, { mute: true, sfz: true }))); at(p2 - .95, mcMusCR(a => sonRedobleSK(a, .9, .2, .9))); at(p2 - .55, a => mcIrisCR(a, .55, 1)); at(p2, a => mcPlatilloCR(a, 1));
  /* 3 · el banco: contrabajo, escobillas y vibráfono; se calla antes de «Tú.» y no vuelve hasta que se levantan */
  const B3 = ba('banco'); mcBandaCR(E, { bars: B3, ver: 'espias', tim: 'vibes', nivel: mcNivelCR(B3, .3), v: .8, hasta: S.cual }); at(X.sienta, a => mcBancoCR(a, 1)); at(S.ensena, a => paperFlip(a, .8));
  const B4 = ba('banco2'); mcBandaCR(E, { bars: B4, ver: 'espias', tim: 'vibes', nivel: () => 1, k0: 1, v: .75, hasta: X.tres - .05 }); at(p3, a => mcPlatilloCR(a, 1)); }
/* 4 · LA SILLA LIBRE: casi nada. Dos frases de piano mientras anochece; desde la trampa, solo la plaza; y al final, lo que viene */
function mcSilCR(E, at) { const S = SKSIL, T = SON_SK.SKSIL; mcPajarosCR(at, S.A, S.farolas, 3.6, .8, 5); at(T.asoma + .1, a => sonEspadaSK(a, .25, 2)); T.toca.forEach((t, i) => at(t, a => mcTocCR(a, .4 - i * .1))); at(T.sienta, a => creak(a, .6));
  at(S.tarde + .4, a => mcSoloCR(a, [52, 64, 67, 69], .62, .8)); at(S.patitos + .2, a => mcSoloCR(a, [64, 67, 69, 71, 69, 67, 64], .58, .75)); T.pats.forEach((t, i) => at(t, a => mcPioCR(a, .8, i, i === 1))); T.luces.forEach((t, i) => at(t, a => mcFarolaCR(a, 1, i)));
  at(S.calla + .3, a => mcSoloCR(a, [52, 59, 67], .8, .6, 3)); T.serv.forEach((t, i) => at(t, a => paperFlip(a, .7 - i * .2))); T.avisos.forEach((t, i) => at(t, a => mcPliegueCR(a, 1.3, i + 40)));
  at(S.carteles, mcMusCR(a => sonCuerdasSK([33, 40], a, S.END - S.carteles, .75, { atk: 1.8, rel: .3, f: 620 }))); at(S.no, mcMusCR(a => sonTimbalSK(33, a, .6))); at(T.pie, a => mcSaltitoCR(a, 1.7, 3)); at(T.pie, mcMusCR(a => sonTimbalSK(33, a, .9))); }
/* 5 · LA PELEA: A, el tema de SKI contra sí mismo · B, llega Ramiro con el suyo · C, los dos con el barrio · D, el gigante (graves) y el silencio de «Retirado.» · E, los dos temas a la vez, a compás */
function mcPelCR(E, at) { const S = SKPEL, A = peaPistasA(), B = peaPistasB(), C = peaPistasC(), D = peaPistasD(), Z = peaPistasE(), g = (t, tipo, v = 1) => at(t, a => mcGolpeCR(a, tipo, v, Math.round(t * 7) % 97)), hit = (t, ns, v = 1) => at(t, mcMusCR(a => sonMetalesSK(ns, a, .28, v, { mute: true, sfz: true })));
  const banda = (t0, t1, o) => { const b = o.acel ? mcAcelCR(t0, t1, ...o.acel) : mcCompasesCR(t0, t1, o.c || 2); mcBandaCR(E, { bars: b, nivel: mcNivelCR(b, .4), ...o }); };
  sonParonesSK(at, [...A.golpes, ...B.golpes, ...C.golpes, ...D.golpes, ...Z.golpes].filter(x => x[1] >= .1));
  /* A */
  at(S.A, mcMusCR(a => sonCuerdasSK([33, 40, 45], a, S.p1 - S.A, .7, { atk: .5, rel: .3, f: 800 }))); at(S.p1 + .1, a => { mcDesenvainaCR(a, 1); mcDesenvainaCR(a + .12, .7); });
  sonTocaSK(E, { ver: 'huida', t0: S.corre, compas: .95, forma: [['A', 0, 8], ['B', 0, 8], ['A', 0, 8]], mel: b => mcHablanCR(S.corre + b * .95, S.corre + (b + 1) * .95) < .4, hasta: S.cabezazo - .05, v: .85 });
  g(A.tajo, 'corte'); at(S.canto, a => mcPliegueCR(a, 1.5, 1)); g(A.par, 'espada', .9); g(A.par2, 'espada', 1); g(A.corte, 'corte'); A.sac.forEach(t => g(t, 'espada', .6)); g(A.cruce, 'espada', 1.1); at(A.cruce + .2, a => mcCrujeCR(a, 1.1, .5)); at(S.resbala, a => cloth(a, .5, .9)); at(A.coz, a => mcPatadaCR(a, 1)); g(A.coz + .42, 'cuerpo'); g(A.cab, 'papel', 1.2); at(A.cab, a => mcTocCR(a, 1)); hit(A.cab, [50, 56, 62, 68]);
  sonTocaSK(E, { ver: 'huida', t0: S.poncho + .1, compas: .85, forma: [['B', 0, 4]], hasta: S.rasga - .05, v: .8 }); at(S.vuelaP, a => { sonEspadaSK(a, .9, 5); whoosh(a, .6, .7, 500, 2000); }); at(S.rasga, a => mcRasgaCR(a, 1.3)); at(S.rasga + .1, a => mcFoliosCR(a, 1.4, 2, 5)); [0, .4, .76].forEach((d, i) => at(S.tresP - .1 + d, a => mcLevantaCR(a, .4, 1.4, i))); at(S.tresP, mcMusCR(a => sonCuerdasSK([32, 39, 44], a, S.entraR - S.tresP, .8, { atk: .2, rel: .3, f: 900 })));
  /* B */
  at(S.entraR + .1, mcMusCR(a => mcEspiasCR(a, 1, 2.2))); banda(S.yaseE, S.p12, { ver: 'espias', tim: 'banda', c: 1.95, v: 1 }); at(S.p8 + .3, a => sonEspadaSK(a, .9, 8)); g(B.atra, 'corte'); g(B.canto, 'corte'); at(S.doblez, a => { for (let k = 0; k < 6; k++) mcPliegueCR(a + k * .16, 1.3, k + 50); }); at(B.som, a => { whoosh(a, B.choca - B.som, .6, 900, 2600); cloth(a, .2, .7); }); g(B.choca, 'papel', .9); g(B.choca + .4, 'cuerpo', .8);
  at(B.agua, a => mcChofCR(a, .7, 'cofre', 3)); at(S.deshace, a => { mcPastaCR(a, 1, 4); mcChorreaCR(a + .2, 1.4, .8, 4); });
  /* C */
  banda(S.p12, S.calma, { ver: 'dos', partes: ['A', 'B'], c: 1.9, v: 1 }); at(C.riega, a => { mcChorreaCR(a, 1, 1.4, 8); mcPastaCR(a + .5, 1, 5); }); at(C.chorro, a => { sonRuidoSK(a, .7, { type: 'highpass', f: 2600, vol: .1, atk: .02, rel: .2, dest: sonBusSK('sfx') }); mcPastaCR(a + .5, 1, 6); }); g(C.plaf, 'papel', 1.4); at(C.plaf, a => mcTocCR(a, .8)); at(S.p16 + .3, a => mcChorreaCR(a, 1, 1.2, 9)); C.bolo.forEach((t, i) => { g(t, 'papel', .9); hit(t, [57 + i * 3, 64 + i * 3], .7); });
  /* D */
  at(S.papeles, a => mcFoliosCR(a, S.gigante - S.papeles + 1.8, 2.4, 3)); at(S.papeles, mcMusCR(a => sonCuerdasSK([33, 40, 45], a, S.p17 - S.papeles, .9, { atk: 1.8, rel: .3, f: 800 }))); at(S.gigante, mcMusCR(a => sonRedobleSK(a, 2.2, .1, .7))); [S.gigante + 2.4, S.gigante + 2.85, S.claveles + .8, S.ramtres + .4, S.ramtres + 1.2, S.sombra, S.sombra + .8].forEach((t, i) => at(t, a => mcPasoGiganteCR(a, .8, i))); g(D.pisa, 'enorme', .9);
  D.exacto.forEach((t, i) => { g(t, 'corte', .8); hit(t, [52 + i, 59 + i, 63 + i], .7); }); at(S.sombra, mcMusCR(a => { sonRedobleSK(a, S.empujon - S.sombra, .15, 1); sonCuerdasSK([33, 39, 45], a, S.empujon - S.sombra, 1, { atk: .4, rel: .05, f: 1100 }); })); g(D.puno, 'enorme', 1.2);
  at(S.alza, mcMusCR(a => sonCuerdasSK([31, 38], a, S.entierra - S.alza, .9, { atk: .6, rel: .4, f: 900 }))); at(S.coge + .1, a => mcFoliosCR(a, 1, 1.8, 11)); D.coz.forEach(t => at(t, a => mcPatadaCR(a, .6))); at(D.man, a => { whoosh(a - .3, .3, .9, 300, 1400); }); g(D.man, 'enorme', .7); at(S.entierra, a => mcFoliosCR(a, 1.6, 2.4, 13));
  at(S.mano + .3, a => mcPliegueCR(a, 1.4, 60)); at(S.sombrero, a => mcSoloCR(a, [64, 67, 69, 71], .3, 1, 1.5)); at(S.lanza, mcMusCR(a => sonRedobleSK(a, D.corta - S.lanza, .1, 1))); at(S.lanza + .1, a => { sonEspadaSK(a, .8, 11); whoosh(a, .6, .7, 500, 1900); }); g(S.cogeS + .15, 'espada', .5); at(S.estalla, a => { mcRasgaCR(a, 1.3, 2); mcFoliosCR(a, 1.6, 2.4, 14); }); hit(S.estalla, [50, 57, 62, 69]); g(D.corta, 'corte', 1.4); hit(D.corta, [52, 59, 64, 71], 1.2); at(D.corta + .4, a => mcFoliosCR(a, 1.6, 2, 15)); at(S.toldo + .1, a => { mcCuerpoCR(a, 1); cloth(a, .6, 1.2); });
  /* E */
  at(S.rodean, a => mcFoliosCR(a, 1.4, 1.8, 17)); at(S.rodean + .1, mcMusCR(a => mcEspiasCR(a, .9, 1.8, -2))); banda(S.pelear, S.molinoA, { ver: 'espias', tim: 'vibes', c: 2.4, v: .8, nivel: () => 1 }); banda(S.molinoA, S.mareo, { ver: 'dos', partes: ['A'], acel: [1.9, 1.3], v: 1.05 }); at(S.molinoA + .2, a => mcRasgaCR(a, .5, 4)); Z.golpe.forEach((t, i) => { g(t, 'papel', .8 + .06 * i); at(t - .1, a => whoosh(a, .2, .6, 600, 2400)); });
  at(S.mareo + .1, a => sonEstrellasSK(a, .8, 2)); at(S.clava, a => mcFoliosCR(a, 1.4, 2.2, 19)); [.4, .9].forEach((d, i) => at(S.clava + d, a => mcPasoGiganteCR(a, .8, i + 9))); banda(S.clava, Z.cab - .1, { ver: 'dos', partes: ['B'], c: 1.7, v: 1.05 }); at(Z.pisa, a => { sonMaderaSK(a, 1, 60); mcVuelaCR(a + .1, .8, 1.1); }); g(Z.cab, 'enorme', 1); at(Z.cab, a => mcRasgaCR(a, 1, 6)); hit(Z.cab, [50, 57, 64, 69], 1.2);
  at(S.tambalea, a => mcFoliosCR(a, 1.4, 1.8, 21)); [0, .2, .4, .6, .8, 1].forEach((d, i) => at(S.patitos + .1 + d, mcMusCR(a => sonPizzSK(62 + [0, 3, 5, 6, 5, 3][i], a, .8)))); at(S.patitos + .2, a => { mcPioCR(a, 1, 1); mcPioCR(a + .5, .8, 2); }); at(S.canos + .2, a => { mcChorreaCR(a, 1.6, 1.8, 12); mcPastaCR(a + .5, .8, 9); }); at(S.mirapie, mcMusCR(a => mcEspiasCR(a, .8, 1.8)));
  banda(S.lanzaG, S.siega + .5, { ver: 'dos', partes: ['A'], acel: [1.5, 1.1], v: 1.1 }); at(S.lanzaG + .15, a => { whoosh(a, 1, 1, 400, 2400); sonEspadaSK(a, .8, 13); }); at(S.falla, a => whoosh(a, .4, .6, 1500, 500)); at(Z.coz, a => { mcTocCR(a, 1); mcPatadaCR(a, .7); }); at(S.vueltaG, a => whoosh(a, Z.seg - S.vueltaG, 1.1, 300, 2800)); g(Z.seg, 'corte', 1.5); hit(Z.seg, [52, 59, 64, 71, 76], 1.3); at(S.atrapa + .15, a => mcTocCR(a, .8)); at(S.mirada + .3, mcMusCR(a => sonVibrafonoSK(71, a, 2.4, .6, { motor: 5 })));
  at(S.cae, a => { mcCrujeCR(a, 1.2, .9); mcFoliosCR(a, 1.6, 2.4, 23); }); at(S.cae + .2, mcMusCR(a => sonRedobleSK(a, Z.tierra - S.cae - .25, .1, .9))); at(Z.tierra, a => { mcChofCR(a, 1.5, 'ski', 9); mcChofCR(a + .05, 1.2, 'cofre', 10); }); g(Z.tierra, 'enorme', 1.2); hit(Z.tierra, [40, 47, 52, 59, 64], 1.2); at(Z.tierra + .4, a => mcChorreaCR(a, 2.2, 1.6, 15)); }
/* 6 · LO QUE FALTA: el papel mojado que cae y nada más; cuando encajan las manos, cinco notas; al andar, un contrabajo que cojea */
function mcFalCR(E, at) { const S = SKFAL; for (let k = 0, t = S.A + .3; t < S.nocontesta; k++) { const u = (t - S.A) / (S.nocontesta - S.A), kk = k; at(t, a => mcSaltitoCR(a, .45 * (1 - .6 * u), kk, (hsh(kk, 991) - .5) * 1.6)); t += (.18 + .3 * hsh(k, 993)) * (1 + 2.4 * u); }
  at(S.mano + .8, a => { mcTocCR(a, .3); mcChorreaCR(a, .8, .8, 3); }); at(S.sale, a => mcChorreaCR(a, 1.8, 1.1, 4)); at(S.sale + 3, a => mcPastaCR(a, .6, 2)); for (let k = 0; k < 4; k++) at(S.viene + .2 + k * .55, a => mcPasoMojadoCR(a, .6, k)); at(S.levanta, a => { cloth(a, .2, .6); sonEspadaSK(a, .35, 2); }); at(S.suelta + 1.95, a => { sonMaderaSK(a, 1, 58); tone(1900, a, .4, .02, 'sine', null, sonBusSK('sfxSala'), .002); });
  at(S.encaja, a => sonBrilloEterSK(a, .7)); at(S.encaja + .1, mcMusCR(a => [62, 69, 74, 77, 81].forEach((n, i) => sonVibrafonoSK(n, a + i * .42, 3, .55, { motor: 3 })))); at(S.baja + .3, a => mcSoloCR(a, [52, 64], .7, .7, 3));
  for (let k = 0, t = S.pasos + .1; t < S.para + .2; k++) { const kk = k; at(t, a => { mcSaltitoCR(a, kk % 2 ? .7 : 1.2, kk); if (kk % 2 === 0) sonConBusSK('mus', () => mcBajoCR([40, 43, 45, 47, 45, 43][(kk / 2) % 6], a, .8, .7)); }); t += k % 2 ? .62 : .38; }
  for (let k = 0; k < 4; k++) at(S.paz + k * .3, a => mcSaltitoCR(a, .6, k + 9)); at(S.torrija + .6, a => mcTorrijaCR(a, .8, false)); at(S.come + .6, a => mcTorrijaCR(a, .9, true)); at(S.cae + .5, a => mcPastaCR(a, .3, 1)); [.7, 1.1, 1.5].forEach((d, i) => at(S.brusca + d, a => sonMasticaSK(a, 1.2, i))); }
/* 7 · VALE POR UNA SILLA: ni una nota hasta mucho después de «Tú.»; el papel, el bolígrafo; y la despedida */
function mcValCR(E, at) { const S = SKVAL; at(S.va + .2, a => mcSoloCR(a, [52, 0, 59], .8, .55, 3)); [S.ve1, S.ve2, S.ve3].forEach((t, i) => at(t + .4, a => i === 0 ? sonMasticaSK(a, 1, 3) : i === 2 ? mcPioCR(a, .6, 4) : creak(a, .2))); at(S.respaldo + .5, a => creak(a, .4)); at(S.suelta + .3, a => creak(a, .3)); at(S.despues + 2.2, a => mcSoloCR(a, [64, 67, 69, 71], 1.0, .7, 3.4));
  at(S.facturas - .3, a => paperFlip(a, .8)); at(S.ras + .1, a => mcRasgaCR(a, 1.1, 3)); at(S.boli + .1, a => mcTacCR(a, .8)); at(S.vale, a => mcBoliCR(a, 2, 1, 1)); [S.vuelta1, S.vuelta2].forEach(t => at(t + .3, a => paperFlip(a, .8))); at(S.deja + 1.2, a => mcPliegueCR(a, 1.2, 4)); at(S.deja + 1.6, a => mcSoloCR(a, [69, 71, 74, 76], .7, .6, 3));
  at(S.brillo, a => sonBrillaSK(a, S.pagada - S.brillo + .8, .8)); at(S.caen, a => { mcVuelaCR(a, .8, .8); MC_RIFF_CR.slice(15).forEach(([s, n, d]) => sonConBusSK('mus', () => mcTrompetaCR(n, a + (s - 15) * .2, d * .2, .8))); }); }
/* 8 · LAS DIEZ Y PICO: la caída, el bar (el tema del Bar Tequila), el vaso que da la curva, el minuto que avanza; la plaza de noche; y la caída otra vez */
function mcDieCR(E, at) { const X = SON_SK.SKDIE, S = SKDIE, B = mcCompasesCR(S.bar, S.desliza, 3.3); at(X.tunel1[0], a => { sonTunelSK(a, 1.4, 1); sonCaeVacioSK(a + 1.2, X.tunel1[1] - X.tunel1[0] - 1.6, .6); });
  mcBandaCR(E, { bars: B, ver: 'blues', de: 0, nivel: b => mcHablanCR(B[b], B[b + 1], d => d.who === 'tequila') > .35 ? 1 : 2, mel: mcLibreCR(B, .3), piano: b => b % 2 === 1, v: .9 });
  for (const d of DLG) if (d.who === 'tequila' && d.t >= S.A && d.t < S.desliza) { const du = d.tw ?? d.txt.length / 15, ix = clamp(Math.floor((d.t - B[0]) / (B[1] - B[0])), 0, 11); at(d.t - .1, a => mcNarraCR(a, du + .6, MC_BLUES_CR.acordes[ix], .8)); }
  at(X.desliza[0], a => mcVasoCurvaCR(a, X.desliza[1] - X.desliza[0], 1)); at(X.desliza[1], a => { mcVasoParaCR(a, 1); sonConBusSK('mus', () => sonMetalesSK([55, 58, 62, 65], a, .25, .8, { mute: true, sfz: true })); }); at(X.sonrie, a => mcFinalBarCR(a, .9, 72, 2)); at(X.aguja - .5, a => sonRelojSK(a, 0, .8)); at(X.aguja, a => { sonRelojSK(a, 1, 1.6); mcTocCR(a, .35); });
  for (let k = 0; k < 5; k++) at(S.noche + .3 + k * .5, a => mcSaltitoCR(a, .9, k)); at(S.noche + .4, a => mcSoloCR(a, [52, 64, 67, 69, 71], .6, .75, 3)); at(X.sienta, a => creak(a, .4)); at(S.lado + .4, a => mcSoloCR(a, [69, 67, 64, 59, 52], .62, .75, 3.2)); at(X.tunel2[0], a => { sonTunelSK(a, 1.2, .8); sonCaeVacioSK(a + 1, X.tunel2[1] - X.tunel2[0] - 1, .5); });
  sonTocaSK(E, { ver: 'intima', t0: S.pausaF, compas: 1.8, forma: [['A', 0, 4]], hasta: S.END - .4, v: .7 }); }
/* 9 · NO CONSTA: la losa, el sello y los créditos (el tema en folk) */
function mcFinCR(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); at(X.sello, a => mcSelloCR(a, 1, true)); sonCreditosSK(E, at, X.creditos, .952, 8); }
/* el «Cuac.» de Ramiro: sus letras se callan y suena un cuac */
function mcVocesCR(E, at) { const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || []; let k = 0;
  for (const d of DLG) { if (d.who !== 'ramiro' || !/Cuac/.test(d.txt)) continue; const w = d.tw ?? d.txt.length / 15, mias = BL.filter(b => b.who === 'ramiro' && b.t >= d.t - .05 && b.t <= d.t + w + .3); mias.forEach(b => { b.mute = true; }); const t = k++ === 0 ? SON_SK.SKEST.cuac : mias.length ? mias[0].t : d.t + .3; at(t, a => mcCuacCR(a, 1)); } }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]); SON_SK = mcTiemposCR();
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', sonGrimrTodoSK); parte('voces', mcVocesCR);
  parte('SKRUI', mcRuiCR); parte('SKEST', mcEstCR); parte('SKTRE', mcTreCR); parte('SKSIL', mcSilCR); parte('SKPEL', mcPelCR); parte('SKFAL', mcFalCR); parte('SKVAL', mcValCR); parte('SKDIE', mcDieCR); parte('SKFIN', mcFinCR);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL AGACHE ===================================================================== */
const MEZCLA_CR = { vol: 3.0, voz: 1.5,
  amb: { aire: { ruinas: .007, estanque: .006, plaza: .004, plaza2: .004, banco: .006, tarde: .005, noche: .004, vale: .005, pelea: .003, papel: .006 }, agua: { estanque: .012 },
    fuente: { plaza: .006, plaza2: .012, banco: .004, tarde: .004, noche: .005, pelea: .004, papel: .013, vale: .01 }, gente: { plaza: .01, plaza2: .007, tarde: .005 },
    room: { ruinas: .008, bar: .008, barFin: .008, fin: .005 } },
  racha: ['aire'], agache: { def: .3, plaza: .26, bar: .28, barFin: .28, grimr: .16, quien: { tequila: .34 }, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKRUI: 1.6, SKEST: 1.6, SKTRE: 1.6, SKSIL: 1.9, SKPEL: 1.5, SKFAL: 2.15, SKVAL: 2.3, SKDIE: 1.6, SKFIN: 1 }, post: { SKFAL: 1.25, SKVAL: 1.18 } };
function filmAudioInitSK() { const M = sonMasterSK(MEZCLA_CR);
  auBed('aire', AU.white, 'bandpass', 900, .4); auBed('agua', AU.brown, 'bandpass', 520, .7); auBed('fuente', AU.white, 'bandpass', 1600, .6); auBed('gente', AU.white, 'bandpass', 700, 1.2); auBed('room', AU.brown, 'lowpass', 220, .5); return M; }
function filmBedsSK(t, n) { if (!SON_SK) SON_SK = mcTiemposCR(); sonMezclaSK(t, n, SON_SK, MEZCLA_CR); }
