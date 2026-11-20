/* =====================================================================
   PANORAMA PARA MORDISQUEAR · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · EL TEMA DE TEQUILA (= el del bar): un blues lento de bar de cine negro en do menor, de doce compases (Cm9 · Fm9 · Cm9 · Cm9 · Fm9 · Fm9 · Cm9 · Cm9 ·
     Ab9 · G7♭9 · Cm9 · G7♭9), en 12/8: negra 0,9 s, compás 3,6 s, tresillo 0,3 s. Saxo de 8 bits (pulso estrecho con filtro, que entra desde abajo y cae al final
     de las notas largas), piano de 8 bits (triángulo y pulso, con macillo), contrabajo pizzicato que camina y escobillas (barrido, golpe en 2 y 4, roce en el
     tresillo). En el segundo coro el piano toma la melodía y el saxo sostiene notas largas. TODO LO QUE SUENA EN EL BAR VA POR UN BUS PROPIO (musBusMQ) con
     filtro y volumen que decide lugarMQ: en la plaza, desde que se enciende el neón (SON_MQ.MQBAR.tema), muy bajo y sordo, como si saliera por la puerta;
     en `puerta` sube de golpe; dentro (`dentro`), alto y claro. Bajo las líneas del guion, la melodía baja un poco (bajoVoz);
   · EL NARRADOR: cada línea de Tequila que no le dice a nadie va sobre un acorde largo de piano (de novena: Cm9, Fm9, A♭maj9, y G7♭9 cuando la frase se
     tensa), con un poco más de reverberación (musNarraBusMQ). Dentro del bar el acorde es el del compás del tema, y la banda se calla mientras habla (calla
     'narra': quedan el bajo y las escobillas, bajitos). SON_MQ.narra trae todas: [desde, hasta, 'ESCENA.clave'];
   · LOS MORDISCOS: crunch de hoja (crujiente, pequeño) y masticar de conejo (deprisa: cinco por segundo); siempre fuera de la vista de Ramiro;
   · EL RELOJ DE LA TORRE: campana en sol, con su tercera menor (la de las campanas de verdad), lejos y con el eco de la plaza. Da la hora al empezar cada
     escena de Almagre (10, 11, 2, 4, 6; las 9, sordas, desde dentro del bar) y las diez de la noche al final de «Fui yo», debajo de «Aquí siempre son las diez»;
   · EL NEÓN: el clac del transformador (`zumbido`: desde ahí zumba, un lecho de 120 Hz muy bajo), cada letra que prende con su chisporroteo (`neon`), y el
     parpadeo; la prueba de las cuatro, con todo apagado, chisporrotea una vez;
   · Rejilla: la lluvia (lechos), la marquesina, el ding-dong (dingMN) y la megafonía por la bocina (megaVozMT); el motivo de Blas antes de cada pregunta;
   · Almagre: gorriones, la fuente, la gente; el siete; la regadera, la persiana, la brocha, las lamas, la paloma; el acecho de la trampa (el bajo del tema de
     Ramiro, pizzicato, de puntillas) y el acorde de espías en «...Hay un topo.»;
   · el bar: el ventilador del techo, la campanilla de la puerta, el vaso que se desliza por la barra (la banda se para: el roce, el ¡toc!, y un golpe de
     toda la banda), el reloj parado (un tic que no sigue), el guiño del piano a «Lagos. Ramiro Lagos.» (las cuatro primeras notas del tema de Ramiro); a
     las nueve, la gente y los vasos; la lámpara: ¡clic!, la banda se calla en seco, y queda el zumbido de la lámpara hasta «Por eso.»;
   · el cartel: la banda, desde dentro, toca el tema de Ramiro como blues lento, mientras el neón cambia a RAMIRO LAGOS VOLVERÁ; y una campanada lejos.
   Las marcas son las de src/07_dialogos.js; LOS INSTANTES EXACTOS DE CADA SONIDO ESTÁN EN SON_MQ, por escena (léela con guarda). Todo el foley suena
   desde aquí: las escenas no añaden sonido, dibujan contra la tabla. Las voces son de 70_pelicula.js (FILM.bleeps); aquí se retocan: la megafonía
   (megaVozMT), Blas (bajito, más presente) y Tequila (grave, lento, sostenido: triángulo en lugar del seno del ánimo 'lento').
   ===================================================================== */
function r2SonMQ(x) { return Math.round(x * 100) / 100; }
/* ---------- el tema ---------- */
/* la forma: doce compases; acordes por función (m: Cm9 · iv: Fm9 · vi: A♭9 · v: G7♭9). raiz: el bajo · comp: el piano (sin fundamental) · narra: el acorde del
   narrador (la fundamental grave y arriba la novena, por encima de la voz de Tequila: deja libre de 100 a 300 Hz) · colchon: lo que sostiene el saxo cuando
   el piano lleva la melodía · mel: [tresillo desde el principio de la forma (12 por compás), nota, tresillos] · relleno: el piano, en el compás 8, cuando el saxo calla */
const TEMASON_MQ = { q: .9, acordes: ['m', 'iv', 'm', 'm', 'iv', 'iv', 'm', 'm', 'vi', 'v', 'm', 'v'], raiz: { m: 48, iv: 41, vi: 44, v: 43, VI: 44 },
  comp: { m: [58, 62, 63, 67], iv: [56, 60, 63, 67], vi: [54, 58, 60, 63], v: [53, 56, 59, 62], VI: [55, 58, 60, 63] },
  narra: { m: [36, 63, 67, 70, 74], iv: [41, 63, 67, 68, 72], vi: [44, 60, 63, 66, 70], v: [43, 65, 68, 71, 74], VI: [44, 63, 67, 70, 72] },
  colchon: { m: 63, iv: 68, vi: 66, v: 65 },
  mel: [[0, 67, 3], [3, 70, 2], [5, 72, 7], [12, 75, 3], [15, 72, 2], [17, 70, 1], [18, 68, 6], [24, 67, 2], [26, 66, 1], [27, 65, 2], [29, 63, 7],
    [39, 60, 2], [41, 63, 1], [42, 65, 2], [44, 66, 1], [45, 67, 3], [48, 68, 3], [51, 72, 3], [54, 75, 6], [60, 77, 2], [62, 75, 1], [63, 72, 3], [66, 70, 2], [68, 68, 4],
    [72, 67, 6], [78, 63, 2], [80, 62, 1], [81, 60, 3], [93, 70, 3], [96, 72, 3], [99, 68, 2], [101, 66, 1], [102, 63, 6], [108, 71, 3], [111, 68, 3], [114, 65, 3], [117, 62, 3],
    [120, 63, 3], [123, 62, 2], [125, 60, 7], [132, 67, 3], [135, 71, 3], [138, 74, 3], [141, 68, 3]],
  relleno: [[3, 72, 1], [4, 75, 1], [5, 77, 1], [6, 78, 1], [7, 79, 3]] };
/* el acorde de cada línea del narrador fuera del bar (dentro, el del compás) */
const NARRA_AC_MQ = { 'MQPRO.llovia': 'm', 'MQPRO.demasiado': 'VI', 'MQDIEZ.llegue': 'm', 'MQDIEZ.unpato': 'iv', 'MQDIEZ.reconoci': 'v', 'MQDIEZ.tierna': 'VI',
  'MQONCE.durmio': 'iv', 'MQONCE.comemos': 'm', 'MQCUATRO.papelera': 'm', 'MQCUATRO.nomemovi': 'v', 'MQCUATRO.escalera': 'm' };
/* el tema de Ramiro (RRIFF, de «Licencia para graznar»), bajado a do menor para el cartel: acordes por compás */
const RAMBAR_MQ = { tr: -4, q: .6, acordes: ['m', 'm', 'VII', 'VI'], raiz: [48, 48, 46, 44], comp: [[58, 62, 63, 67], [58, 62, 63, 67], [55, 60, 62, 65], [55, 60, 63, 67]] };
/* ---------- los buses ---------- */
/* el del bar: entrada → paso alto → paso bajo → volumen → AU.bM; lugarMQ decide el filtro (SONLUG_MQ). Se rehace cuando el motor rehace sus buses (al saltar) */
const SONLUG_MQ = { plaza: { v: .22, f: 650, h: 120 }, plazaBar: { v: .22, f: 650, h: 120 }, puerta: { v: .85, f: 2600, h: 60 }, bar: { v: 1, f: 14000, h: 30 }, barLleno: { v: .9, f: 9000, h: 40 },
  interroga: { v: 1, f: 14000, h: 30 }, barFin: { v: .95, f: 12000, h: 30 }, cartel: { v: .8, f: 2400, h: 90 }, fin: { v: 1, f: 14000, h: 30 } };
const SONBUS_MQ = { bar: null, narra: null, lug: 'fin' };
function musBusMQ() { const B = SONBUS_MQ; if (B.bar && B.bar.de === AU.bM) return B.bar.en; const ac = AU.ac, en = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain(), L = SONLUG_MQ[B.lug] || SONLUG_MQ.fin;
  hp.type = 'highpass'; hp.Q.value = .5; hp.frequency.value = L.h; lp.type = 'lowpass'; lp.Q.value = .7; lp.frequency.value = L.f; g.gain.value = L.v;
  en.connect(hp); hp.connect(lp); lp.connect(g); g.connect(AU.bM); B.bar = { en, hp, lp, g, de: AU.bM }; return en; }
/* el del narrador: a AU.bM y, además, un envío a la reverberación del motor (se desconecta al rehacerse, para que nada siga sonando después de saltar) */
function musNarraBusMQ() { const B = SONBUS_MQ; if (B.narra && B.narra.de === AU.bM) return B.narra.en; if (B.narra) { try { B.narra.s.disconnect(); } catch (e) { } }
  const ac = AU.ac, en = ac.createGain(), s = ac.createGain(); s.gain.value = .6; en.connect(AU.bM); en.connect(s); s.connect(AU.rev); B.narra = { en, s, de: AU.bM }; return en; }
function destSonMQ(k) { return k === 'bar' ? musBusMQ() : k === 'narra' ? musNarraBusMQ() : AU.bM; }
/* ---------- los instrumentos ---------- */
/* piano de 8 bits: triángulo (y otro un pelo desafinado: la sala), la octava en pulso que se apaga deprisa (el ataque) y el macillo */
function musPianoMQ(n, at, v = 1, dur = 1.6, dest) { const f = NT(n), d = dest || AU.bM, dd = Math.max(.25, dur), k = n < 50 ? 1.3 : 1;
  tone(f, at, dd, .05 * v * k, 'triangle', null, d, .003); tone(f * 1.003, at, dd * .8, .016 * v, 'triangle', null, d, .003);
  tone(f * 2, at, Math.min(.45, dd * .35), .011 * v, 'pulse12', null, d, .002); tone(f * 3, at, .12, .004 * v, 'sine', null, d, .002);
  noiseHit(at, .012, { type: 'bandpass', f: Math.min(6000, f * 5), q: 2, vol: .008 * v, dest: d }); }
/* saxo de 8 bits: pulso con un paso bajo que se abre al soplar; entra desde un cuarto de tono abajo; vibrato tarde; o.cae (la nota se cae al final) · o.suave
   (entra despacio: las notas de colchón) · o.dest */
function musSaxMQ(n, at, dur, v = 1, o = {}) { const ac = AU.ac, os = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain(), f = NT(n), d = Math.max(.08, dur), pk = .05 * v,
    atk = o.suave ? Math.min(.35, d * .4) : .045, dest = o.dest || AU.bM;
  oscW(os, 'pulse'); os.frequency.setValueAtTime(f, at); os.detune.setValueAtTime(-55, at); os.detune.linearRampToValueAtTime(0, at + .07);
  if (o.cae && d > .5) { os.detune.setValueAtTime(0, at + d - .16); os.detune.linearRampToValueAtTime(-110, at + d + .06); }
  vib.frequency.value = 4.8; vg.gain.setValueAtTime(0, at); vg.gain.setValueAtTime(0, at + Math.min(.3, d * .5)); vg.gain.linearRampToValueAtTime(d > .5 ? 14 : 4, at + d); vib.connect(vg); vg.connect(os.detune);
  lp.type = 'lowpass'; lp.Q.value = 2.2; lp.frequency.setValueAtTime(f * 1.6, at); lp.frequency.linearRampToValueAtTime(f * 3.4 + 600, at + .09); lp.frequency.linearRampToValueAtTime(f * 2.6 + 400, at + d);
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.linearRampToValueAtTime(pk * .8, at + Math.max(atk + .01, d * .7)); g.gain.linearRampToValueAtTime(0, at + d + .08);
  os.connect(lp); lp.connect(g); g.connect(dest); os.start(at); vib.start(at); os.stop(at + d + .12); vib.stop(at + d + .12);
  noiseHit(at, Math.min(.3, d), { type: 'bandpass', f: Math.min(3000, f * 3), q: 1.2, vol: .006 * v, atk: .03, dest }); }
/* contrabajo pizzicato: la cuerda (triángulo que se apaga), el armónico del pellizco y el dedo */
function musBajoMQ(n, at, v = 1, dur = .7, dest) { const f = NT(n), d = dest || AU.bM; tone(f, at, dur, .12 * v, 'triangle', f * .996, d, .004); tone(f * 2, at, .07, .03 * v, 'triangle', f * 1.9, d, .002);
  noiseHit(at, .03, { type: 'bandpass', f: 600 + f, q: 1.4, vol: .025 * v, dest: d }); }
/* escobillas: 'barre' (el barrido en círculo, en cada negra) · 'golpe' (en 2 y 4) · 'roce' (el tresillo del swing) */
function musEscobillaMQ(at, v = 1, tipo = 'barre', dest) { const d = dest || AU.bM;
  if (tipo === 'barre') noiseHit(at, .6, { type: 'bandpass', f: 4300, q: .7, vol: .013 * v, atk: .24, dest: d });
  else if (tipo === 'golpe') { noiseHit(at, .14, { type: 'bandpass', f: 2600, q: .7, vol: .034 * v, atk: .006, dest: d }); noiseHit(at, .2, { type: 'highpass', f: 5000, vol: .014 * v, atk: .01, dest: d }); }
  else noiseHit(at, .06, { type: 'highpass', f: 6500, vol: .012 * v, atk: .01, dest: d }); }
/* el acorde final: el piano arpegiado, el bajo, el saxo que se queda en `sax` y un barrido largo */
function musFinalMQ(at, v = 1, dest, sax = 72) { const T = TEMASON_MQ; T.narra.m.forEach((n, i) => musPianoMQ(n, at + i * .035, (i ? .55 : .8) * v, 4.5, dest)); musBajoMQ(48, at, .9 * v, 2.6, dest);
  musSaxMQ(sax, at + .04, 3.3, .8 * v, { dest, suave: false }); noiseHit(at, 1.6, { type: 'bandpass', f: 4300, q: .7, vol: .016 * v, atk: .5, dest }); musEscobillaMQ(at, .7 * v, 'golpe', dest); }
/* el acorde del narrador: la fundamental, grave; las demás, arpegiadas despacio y sostenidas (piano largo y un colchón de triángulo, muy bajo) */
function sonNarraMQ(at, dur, ch, v = 1) { const ns = TEMASON_MQ.narra[ch] || TEMASON_MQ.narra.m, d = musNarraBusMQ();
  musPianoMQ(ns[0], at, (ns[0] < 40 ? .3 : .45) * v, dur * .9, d); ns.slice(1).forEach((n, i) => musPianoMQ(n, at + .05 + i * .045, .42 * v, dur, d)); pad(ns.slice(1), at + .2, dur, .32 * v); }
/* ---------- el tema del bar, desde a hasta b ---------- */
/* o.de (el compás de la forma por el que empieza: 0…11) · o.v · o.bus ('bar' | 'mus') · o.piano [k0, k1] (compases, contados desde a, en que el piano lleva la
   melodía) · o.calla [[t0, t1, 'narra' | 'stop' | 'guino']] (narra: solo bajo y escobillas, bajitos; stop: nada; guino: sin melodía ni piano) · o.bajoVoz (lo que baja la melodía bajo una
   línea: .55) · o.bajoTodo (lo que baja lo demás: .72) ·
   o.corta (corte seco: lo que suene se apaga ahí) · o.fin (el acorde final, en ese instante) · o.finSax (la nota del saxo en el final) · o.vBajo, o.vEsc, o.vComp, o.vSax */
function musTemaBarMQ(E, a, b, o = {}) { const T = TEMASON_MQ, q = T.q, tr = q / 3, cp = 4 * q, v = o.v ?? 1, de = o.de ?? 0, bus = o.bus ?? 'bar', callas = o.calla || [], duck = o.bajoVoz ?? .55;
  const calla = t => { for (const [t0, t1, m] of callas) if (t >= t0 - .001 && t < t1) return m; return null; };
  const hasta = t => { let x = b; for (const [t0] of callas) if (t0 > t + .01 && t0 < x) x = t0; return x; };
  const dst = (t, ring) => o.corta != null && t + ring > o.corta ? (at => destCorteTN(at + (o.corta - t), destSonMQ(bus))) : (() => destSonMQ(bus));
  const at_ = (t, f) => { if (t >= a - .001 && t < b - .001) E.push([r2SonMQ(t), f]); };
  const fold = n => { while (n > 50) n -= 12; while (n < 38) n += 12; return n; }, dz = (t, d = q) => hablaSonMQ(t, d) ? (o.bajoTodo ?? .72) : 1;
  for (let k = 0; ; k++) { const t0 = a + k * cp; if (t0 >= b - .01) break; const ix = (de + k) % 12, ch = T.acordes[ix], R = T.raiz[ch], nx = T.raiz[T.acordes[(ix + 1) % 12]];
    const lead = o.piano && k >= o.piano[0] && k < o.piano[1] ? 'piano' : 'sax', r3 = fold(R + 10), walk = [R, fold(R + 7), r3, Math.abs(nx - 1 - r3) <= Math.abs(nx + 1 - r3) ? nx - 1 : nx + 1];
    for (let j = 0; j < 4; j++) { const t = t0 + j * q, m = calla(t); if (m === 'stop') continue; const wB = (m === 'narra' ? .6 : 1) * v * (o.vBajo ?? 1) * dz(t), wE = (m === 'narra' ? .55 : 1) * v * (o.vEsc ?? 1) * dz(t), D = dst(t, q);
      at_(t, at => musBajoMQ(walk[j], at, .62 * wB, q * .85, D(at))); at_(t, at => musEscobillaMQ(at, .9 * wE, 'barre', D(at))); if (j % 2) at_(t, at => musEscobillaMQ(at, wE, 'golpe', D(at)));
      if (calla(t + 2 * tr) !== 'stop') at_(t + 2 * tr, at => musEscobillaMQ(at, .7 * wE, 'roce', D(at))); }
    if (o.comp !== false) for (const [p, w, d] of (lead === 'piano' ? [[0, .45, 1.8]] : [[0, .5, 1.8], [5, .32, .35], [11, .32, .35]])) { const t = t0 + p * tr; if (calla(t)) continue; const D = dst(t, d), wc = w * v * (o.vComp ?? 1) * dz(t, d);
      at_(t, at => { const dd = D(at); T.comp[ch].forEach((n, i) => musPianoMQ(n, at + i * .012, wc, d, dd)); }); }
    if (o.melodia !== false) for (const [s, n, dt] of T.mel) { if (Math.floor(s / 12) !== ix) continue; const t = t0 + (s % 12) * tr; if (calla(t)) continue; const dur = Math.min(dt * tr, hasta(t) - t), w = (hablaSonMQ(t, Math.min(dur, .6)) ? duck : 1) * v;
      if (dur < .1) continue; const D = dst(t, dur + .2);
      if (lead === 'sax') at_(t, at => musSaxMQ(n, at, dur * .95, .9 * w * (o.vSax ?? 1), { dest: D(at), cae: dt >= 6 })); else at_(t, at => musPianoMQ(n, at, .75 * w, Math.max(.6, dur * 1.4), D(at))); }
    if (lead === 'piano' && o.colchon !== false && !calla(t0)) { const dur = Math.min(cp * .92, hasta(t0) - t0), D = dst(t0, dur); if (dur > .3) at_(t0, at => musSaxMQ(T.colchon[ch], at, dur, .32 * v, { dest: D(at), suave: true })); }
    if (lead === 'sax' && ix === 7) for (const [p, n, dt] of T.relleno) { const t = t0 + p * tr; if (calla(t)) continue; const w = (hablaSonMQ(t, .3) ? duck : 1) * v, D = dst(t, dt * tr * 1.5); at_(t, at => musPianoMQ(n, at, .5 * w, dt * tr * 1.5, D(at))); } }
  if (o.fin != null) E.push([o.fin, at => musFinalMQ(at, v * (o.vFin ?? 1), destSonMQ(bus), o.finSax ?? 72)]); }
/* ¿habla alguien entre t y t + dur? (las líneas del guion, mientras se escriben) */
function hablaSonMQ(t, dur = 0) { for (const d of DLG) { const w = d.tw ?? 2; if (t + dur >= d.t - .08 && t <= d.t + w + .12) return true; } return false; }
/* la posición de una corchea del tema de Ramiro, con swing de tresillo (la corchea de dentro cae en el tercer tresillo) */
function musCorcheaMQ(a, s, q) { return a + (Math.floor(s / 2) + (s % 2 ? 2 / 3 : 0)) * q; }
/* EL TEMA DE RAMIRO, en el bar: el riff de «Licencia para graznar» a saxo, en do menor y con swing; piano, contrabajo y escobillas; y el acorde final en `fin` */
function musTemaRamiroMQ(E, a, fin, o = {}) { const R = RAMBAR_MQ, q = o.q ?? R.q, v = o.v ?? 1, bus = o.bus ?? 'bar', D = () => destSonMQ(bus), at_ = (t, f) => { if (t < fin - .001) E.push([r2SonMQ(t), f]); };
  for (let bar = 0; bar < 4; bar++) { const t0 = a + bar * 4 * q, rt = R.raiz[bar], nx = R.raiz[(bar + 1) % 4], walk = [rt, rt + 7 > 55 ? rt - 5 : rt + 7, rt + 3, nx + 1];
    for (let j = 0; j < 4; j++) { const t = t0 + j * q; at_(t, at => { musBajoMQ(walk[j], at, .85 * v, q * .85, D()); musEscobillaMQ(at, .85 * v, 'barre', D()); if (j % 2) musEscobillaMQ(at, .9 * v, 'golpe', D()); });
      at_(t + q * 2 / 3, at => musEscobillaMQ(at, .6 * v, 'roce', D())); }
    at_(t0, at => R.comp[bar].forEach((n, i) => musPianoMQ(n, at + i * .012, .45 * v, 1.6, D()))); at_(t0 + 1.66 * q, at => R.comp[bar].forEach((n, i) => musPianoMQ(n, at + i * .012, .3 * v, .3, D()))); }
  for (const [s, n, d] of RRIFF) { if (s >= 28) continue; const t = musCorcheaMQ(a, s, q), dur = musCorcheaMQ(a, s + d, q) - t - .03; at_(t, at => musSaxMQ(n + R.tr, at, dur, .85 * v, { dest: D(), cae: d >= 4 })); }
  E.push([fin, at => musFinalMQ(at, v, D(), 60)]); }
/* ---------- el reloj de la torre ---------- */
/* una campanada: en sol (196 Hz) con sus parciales de campana (el zumbido una octava abajo, la tercera menor, la quinta, el nominal…), el badajo y el eco de la
   plaza. o.grave (la primera: más cuerpo y más larga) · o.lejos 0…1 (sin agudos, más baja) · o.sordo (desde dentro del bar: solo lo grave) */
function sonCampanaMQ(at, v = 1, o = {}) { const f0 = 196, lejos = o.lejos ?? 0, sordo = !!o.sordo, d = AU.bA, k = 1 - .55 * lejos, g = o.grave ? 1.35 : 1;
  for (const [m, a, dd] of [[.5, .35, 3.4], [1, 1, 2.6], [1.19, .7, 2.0], [1.5, .35, 1.4], [2, .55, 1.6], [2.51, .22, .9], [2.99, .2, .8], [4.07, .12, .5]]) {
    if (sordo && m > 1.6) continue; const hi = m > 1.6 ? 1 - .7 * lejos : 1, aa = .01 * a * v * k * hi * (m === .5 ? g * g : g); if (aa < .0005) continue;
    tone(f0 * m, at, dd * g * (sordo ? .7 : 1), aa, 'sine', f0 * m * .997, d, .003); }
  noiseHit(at, .04, { type: 'bandpass', f: sordo ? 700 : 1300, q: 1.2, vol: .014 * v * k });
  if (!sordo) for (const [dt, w] of [[.21, .2], [.43, .08]]) tone(f0 * 2, at + dt, .5, .005 * w * v * k, 'sine', null, d); }
/* las horas: la primera, grave; las demás, cada vez más lejos (o.lejos0 → o.lejos1) */
function sonCampanadasMQ(E, Ls, v = 1, o = {}) { Ls.forEach((t, k) => { const u = Ls.length > 1 ? k / (Ls.length - 1) : 0, lj = (o.lejos0 ?? .2) + ((o.lejos1 ?? .45) - (o.lejos0 ?? .2)) * u;
  E.push([t, at => sonCampanaMQ(at, v * (1 - (o.cae ?? .25) * u), { grave: k === 0, lejos: lj, sordo: o.sordo })]); }); }
/* el minutero de la torre, cuando Ramiro lo mira: un clonc de hierro, lejos */
function sonMinuteroMQ(at, v = 1) { tone(330, at, .25, .02 * v, 'triangle', 300, AU.bA, .002); tone(523, at, .12, .008 * v, 'sine', null, AU.bA, .002); noiseHit(at, .03, { type: 'bandpass', f: 900, q: 2, vol: .025 * v, dest: AU.bA }); }
/* ---------- el neón ---------- */
/* el clac del transformador al encenderse (desde ahí zumba: el lecho 'neon') */
function sonNeonClacMQ(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 1800, q: 3, vol: .07 * v }); thump(at, .06 * v, 120); planoSV(120, at + .01, .18, .01 * v, 'sawtooth'); }
/* una letra que prende: el cebador (tic), dos a cuatro chispazos de zumbido cortado y el fzzz del gas que se enciende */
function sonNeonLetraMQ(at, v = 1, k = 0) { const h = j => hsh(k * 7 + j, 131); noiseHit(at, .008, { type: 'bandpass', f: 2600, q: 4, vol: .045 * v });
  const n = 2 + Math.floor(h(0) * 3); for (let j = 0; j < n; j++) { const a0 = at + .03 + j * (.035 + .03 * h(j + 1)); noiseHit(a0, .018, { type: 'highpass', f: 3500 + 2500 * h(j + 5), vol: .03 * v }); planoSV(120, a0, .02 + .02 * h(j + 9), .01 * v, 'sawtooth'); }
  const a1 = at + .06 + n * .055; noiseHit(a1, .16, { type: 'bandpass', f: 2400, f2: 900, q: 1.3, vol: .026 * v, atk: .01 }); planoSV(240, a1, .12, .004 * v, 'square'); }
/* el letrero entero se apaga un instante y vuelve (un parpadeo): el zumbido que se corta en dos golpes y el chasquido */
function sonNeonParpadeoMQ(at, v = 1) { for (const [dt, w] of [[0, 1], [.11, .6], [.2, .8]]) { noiseHit(at + dt, .02, { type: 'highpass', f: 4000, vol: .035 * v * w }); planoSV(120, at + dt, .04, .012 * v * w, 'sawtooth'); } }
/* la prueba del neón apagado: el clac, dos chispas, medio segundo de zumbido que no llega a prender y se muere hacia abajo (pfff) */
function sonNeonPruebaMQ(at, v = 1) { sonNeonClacMQ(at, .7 * v); for (let j = 0; j < 3; j++) noiseHit(at + .12 + j * .06, .02, { type: 'highpass', f: 4200 + 600 * j, vol: .04 * v });
  const s = planoSV(120, at + .14, .45, .012 * v, 'sawtooth'); s.frequency.setValueAtTime(120, at + .3); s.frequency.exponentialRampToValueAtTime(55, at + .6); noiseHit(at + .35, .4, { type: 'bandpass', f: 1600, f2: 500, q: 1, vol: .02 * v, atk: .05 }); }
/* ---------- foley ---------- */
/* ¡crunch!: un mordisco de hoja tierna: crujiente y pequeño (siete chasquidos en 70 ms), el desgarro y la mandíbula */
function sonCrunchMQ(at, v = 1, k = 0) { for (let j = 0; j < 7; j++) noiseHit(at + j * .01 + .006 * hsh(j, k + 11), .01, { type: 'highpass', f: 3000 + 3800 * hsh(j, k + 13), vol: .055 * v * (1 - j * .08) });
  noiseHit(at + .01, .07, { type: 'bandpass', f: 2100, f2: 1500, q: 1.2, vol: .045 * v }); noiseHit(at + .05, .09, { type: 'bandpass', f: 4200, f2: 2800, q: 3, vol: .016 * v, atk: .02 }); tone(190, at, .06, .025 * v, 'sine', 120); }
/* el conejo mastica: deprisa y con la boca cerrada; cada vez un crujidito menor */
function sonMordisqueaMQ(at, v = 1, k = 0) { noiseHit(at, .06, { type: 'lowpass', f: 700 + 120 * (k % 2), vol: .04 * v, brown: true, atk: .012 }); noiseHit(at + .015, .008, { type: 'highpass', f: 4200, vol: .022 * v / (1 + .5 * k) }); tone(220 + 30 * (k % 2), at, .04, .012 * v, 'sine', 160); }
/* una maleta de cartón duro: el golpe hueco y el cierre que tintinea */
function sonMaletaMQ(at, v = 1) { thump(at, .09 * v, 150); noiseHit(at, .05, { type: 'bandpass', f: 600, q: 1.5, vol: .06 * v }); tone(2900, at + .02, .08, .006 * v, 'sine', 2800); noiseHit(at + .02, .01, { type: 'highpass', f: 5000, vol: .02 * v }); }
/* la maleta arrastrada por el suelo mojado (o los adoquines): un roce con tropiezos */
function sonArrastraMQ(at, dur, v = 1, seed = 0) { ruidoMN(at, dur, { type: 'bandpass', f: 900, q: 1.1, vol: .018 * v, atk: .1, rel: .15 }); for (let d = .1, k = 0; d < dur - .1; k++) { noiseHit(at + d, .03, { type: 'bandpass', f: 500 + 400 * hsh(k, seed), q: 1.5, vol: .03 * v }); d += .18 + .14 * hsh(k, seed + 3); } }
/* la llave enorme de hierro del Ayuntamiento: tintineo grave y el golpe contra la palma */
function sonLlaveMQ(at, v = 1) { for (let j = 0; j < 4; j++) { const a0 = at + j * .07 + .02 * hsh(j, 5); for (const [f, a] of [[1180, .016], [1790, .01], [2730, .006]]) tone(f * (1 + .03 * j), a0, .35, a * v * (1 - j * .15), 'sine', f * .995); }
  noiseHit(at + .32, .03, { type: 'bandpass', f: 1100, q: 2, vol: .05 * v }); thump(at + .32, .05 * v, 170); }
/* la cerradura de la persiana: la llave que entra, la vuelta y el ¡clac! */
function sonCerrojoMQ(at, v = 1) { noiseHit(at, .12, { type: 'bandpass', f: 2600, q: 3, vol: .03 * v, atk: .03 }); creak(at + .12, .35 * v); noiseHit(at + .38, .02, { type: 'bandpass', f: 2200, q: 3, vol: .1 * v }); thump(at + .38, .08 * v, 160); }
/* la persiana sube: las lamas de chapa que se enrollan (un traqueteo que acelera y frena, cada vez más agudo), el tambor de arriba y el tope; luego, el polvo */
function sonPersianaMQ(at, dur, v = 1) { let d = 0, k = 0; while (d < dur) { const u = d / dur, f = 1300 + 1100 * u + 300 * hsh(k, 21); noiseHit(at + d, .02, { type: 'bandpass', f, q: 3, vol: .05 * v * (.6 + .4 * hsh(k, 23)) }); tone(f * .5, at + d, .03, .008 * v, 'triangle', f * .45); d += .028 + .05 * Math.pow(Math.abs(u - .5) * 2, 2); k++; }
  ruidoMN(at, dur, { type: 'lowpass', f: 380, vol: .03 * v, brown: true, atk: .2, rel: .2 }); thump(at + dur, .14 * v, 110); noiseHit(at + dur, .06, { type: 'bandpass', f: 1500, q: 1.5, vol: .07 * v }); noiseHit(at + dur + .05, .7, { type: 'bandpass', f: 1100, f2: 600, q: .6, vol: .02 * v, atk: .1 }); }
/* una pincelada en el cristal: las cerdas mojadas (un fsss que sube) y un gemido mínimo del cristal */
function sonBrochaMQ(at, v = 1, k = 0) { const p = 1 + .12 * (hsh(k, 31) - .5), d = .22 + .12 * hsh(k, 33); noiseHit(at, d, { type: 'bandpass', f: 2300 * p, f2: 3300 * p, q: 2, vol: .035 * v, atk: d * .35 }); if (k % 3 === 2) tone(2600 * p, at + d * .6, .1, .004 * v, 'sine', 2900 * p); }
/* la tartera de Rosa: la tapa de metal que salta y tintinea */
function sonTarteraMQ(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 3, vol: .06 * v }); for (const [f, a, d] of [[2430, .018, .35], [3610, .01, .25], [5120, .005, .15]]) tone(f, at + .01, d, a * v, 'sine', f * .996); sonPlopCV(at + .2, .35 * v); tone(1900, at + .45, .2, .008 * v, 'sine', 1880); }
/* las lamas que se cuelgan y caen: una cascada de tablillas (doce chasquidos de madera ligera) */
function sonLamasMQ(at, v = 1) { for (let j = 0; j < 14; j++) { const a0 = at + j * .042 + .012 * hsh(j, 41), f = 1700 + 1200 * hsh(j, 43); noiseHit(a0, .016, { type: 'bandpass', f, q: 4, vol: .045 * v * (1 - j * .04) }); tone(f * .55, a0, .03, .006 * v, 'triangle', f * .5); }
  noiseHit(at + .62, .3, { type: 'bandpass', f: 1400, q: 1, vol: .015 * v, atk: .05 }); }
/* el hilo: el nudo que se aprieta (un gemido corto) · tenso: el tirón (un ping de cuerda) */
function sonHiloMQ(at, v = 1, tenso = false) { if (tenso) { tone(330, at, .25, .03 * v, 'triangle', 300); tone(660, at, .1, .01 * v, 'sine'); noiseHit(at, .015, { type: 'bandpass', f: 2000, q: 3, vol: .03 * v }); }
  else { tone(900, at, .14, .01 * v, 'triangle', 1400); noiseHit(at, .14, { type: 'bandpass', f: 2600, f2: 3600, q: 4, vol: .02 * v, atk: .05 }); } }
/* una regadera de zinc: colgarla (clinc) · que se vuelca (el asa que chirría y la chapa que suena hueca) */
function sonRegaderaMQ(at, v = 1, vuelca = false) { if (!vuelca) { for (const [f, a] of [[1520, .012], [2340, .007]]) tone(f, at, .3, a * v, 'sine', f * .995); noiseHit(at, .02, { type: 'bandpass', f: 2200, q: 3, vol: .03 * v }); return; }
  const s = planoSV(620, at, .18, .006 * v, 'square'); s.frequency.setValueAtTime(620, at); s.frequency.exponentialRampToValueAtTime(380, at + .18); for (const [f, a] of [[520, .03], [790, .016], [1340, .008]]) tone(f, at + .12, .5, a * v, 'sine', f * .98); noiseHit(at + .12, .05, { type: 'bandpass', f: 900, q: 1.5, vol: .05 * v }); }
/* el agua de la regadera, encima del alcalde (dur): el chorro que cae en la chistera y en los hombros, y lo que salpica al suelo */
function sonAguaCaeMQ(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 1300, f2: 800, q: .8, vol: .06 * v, vol2: .03 * v, atk: .05, rel: .3 }); ruidoMN(at, dur, { type: 'lowpass', f: 600, vol: .05 * v, brown: true, atk: .04, rel: .3 });
  noiseHit(at, .12, { type: 'bandpass', f: 1800, q: 1, vol: .08 * v }); for (let k = 0; k < dur * 14; k++) noiseHit(at + .05 + k / 14 + .03 * hsh(k, 51), .03, { type: 'highpass', f: 3200 + 2000 * hsh(k, 53), vol: .025 * v * (1 - k / (dur * 16)) }); }
/* ¡clong!: la regadera vacía contra los adoquines, y dos botes */
function sonClongMQ(at, v = 1) { for (const [dt, w] of [[0, 1], [.24, .45], [.4, .2]]) { for (const [f, a, d] of [[410, .04, .5], [645, .025, .4], [1130, .014, .25], [1870, .006, .15]]) tone(f, at + dt, d * (dt ? .5 : 1), a * v * w, 'sine', f * .99); noiseHit(at + dt, .04, { type: 'bandpass', f: 2400, q: 1.5, vol: .07 * v * w }); } }
/* la paloma que se va: aleteos */
function sonAleteoMQ(at, v = 1, n = 7) { for (let k = 0; k < n; k++) noiseHit(at + k * .075 + .01 * hsh(k, 61), .05, { type: 'bandpass', f: 900 + 300 * hsh(k, 63), q: 1, vol: .05 * v * (1 - k / (n + 2)), atk: .01 }); }
/* la puerta del bar: el pomo, la madera que se queja y la campanilla de encima (tilín) */
function sonPuertaBarMQ(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 1800, q: 3, vol: .05 * v }); creak(at + .05, .5 * v); for (const [dt, f] of [[.1, 2637], [.19, 3520], [.31, 2637], [.42, 3136]]) { tone(f, at + dt, .5, .012 * v, 'sine', f * .998); tone(f * 2.76, at + dt, .12, .003 * v, 'sine'); } }
/* la puerta que se cierra detrás (la calle se apaga) */
function sonCierraBarMQ(at, v = 1) { thump(at, .12 * v, 130); noiseHit(at, .05, { type: 'bandpass', f: 700, q: 1.4, vol: .05 * v }); tone(2637, at + .03, .3, .006 * v, 'sine'); }
/* el vaso se desliza por la barra (dur): el roce del culo del vaso en la madera (cada vez más lento: baja), el cristal que canta un poco y el gas */
function sonVasoDeslizaMQ(at, dur, v = 1) { const ac = AU.ac, s = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 1.6;
  bp.frequency.setValueAtTime(2300, at); bp.frequency.exponentialRampToValueAtTime(900, at + dur); g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .06); g.gain.linearRampToValueAtTime(.03 * v, at + dur * .7); g.gain.linearRampToValueAtTime(0, at + dur);
  s.connect(bp); bp.connect(g); g.connect(AU.bS); s.start(at, Math.random() * 2); s.stop(at + dur + .05);
  ruidoMN(at, dur, { type: 'lowpass', f: 420, vol: .03 * v, vol2: .012 * v, brown: true, atk: .05, rel: .2 }); const c = planoSV(2950, at + .05, dur - .15, .0035 * v, 'sine'); c.frequency.setValueAtTime(2950, at + .05); c.frequency.linearRampToValueAtTime(2900, at + dur);
  for (let d = .1, k = 0; d < dur - .1; k++) { noiseHit(at + d, .012, { type: 'bandpass', f: 1400 + 600 * hsh(k, 71), q: 3, vol: .022 * v }); d += .07 + .18 * (d / dur) + .03 * hsh(k, 73); } }
/* ¡toc!: el vaso se para: el culo en la madera, el cristal que suena y el gas que burbujea (1,2 s) */
function sonVasoParaMQ(at, v = 1) { tone(900, at, .06, .05 * v, 'triangle', 680); thump(at, .07 * v, 210); noiseHit(at, .02, { type: 'bandpass', f: 2600, q: 2.5, vol: .06 * v });
  for (const [f, a] of [[3120, .012], [4710, .005]]) tone(f, at + .005, .5, a * v, 'sine', f * .999); for (let k = 0; k < 16; k++) noiseHit(at + .15 + k * .07 + .04 * hsh(k, 75), .012, { type: 'highpass', f: 5200 + 2000 * hsh(k, 77), vol: .012 * v * (1 - k / 18) }); }
/* el reloj parado del bar: un tic… y el muelle que no puede (zzt) */
function sonRelojParadoMQ(at, v = 1) { noiseHit(at, .012, { type: 'bandpass', f: 3200, q: 4, vol: .06 * v }); tone(1800, at, .03, .012 * v, 'square'); noiseHit(at + .5, .25, { type: 'bandpass', f: 2600, f2: 1800, q: 5, vol: .012 * v, atk: .05 }); tone(240, at + .52, .2, .008 * v, 'triangle', 200); }
/* la lámpara del interrogatorio: la cadenita (dos clics) y la pantalla de chapa que se balancea (tin); el zumbido es el lecho 'lampara' */
function sonLamparaMQ(at, v = 1) { noiseHit(at - .08, .015, { type: 'bandpass', f: 2800, q: 4, vol: .05 * v }); noiseHit(at, .02, { type: 'bandpass', f: 2200, q: 3, vol: .1 * v }); thump(at, .05 * v, 200); for (const [f, a] of [[1760, .008], [2650, .004]]) tone(f, at + .03, .6, a * v, 'sine', f * .998); planoSV(100, at + .02, .4, .006 * v, 'sawtooth'); }
/* las orejas que bajan: el pelo (fff) y una nota grave de piano, sola */
function sonOrejasMQ(at, v = 1) { noiseHit(at, .4, { type: 'bandpass', f: 1300, f2: 600, q: .7, vol: .03 * v, atk: .1 }); musPianoMQ(36, at + .25, .6 * v, 2.2, musNarraBusMQ()); }
/* el agave pincha: la púa (un tic agudo) y un cuac de los pequeños */
function sonPinchaMQ(at, v = 1, cuac = true) { noiseHit(at, .006, { type: 'highpass', f: 6000, vol: .05 * v }); tone(3700, at, .05, .01 * v, 'sine', 4200); if (cuac) quack(at + .12, .45 * v, 360); }
/* el ventilador del techo y los vasos de la gente: un tintineo pequeño */
function sonVasosMQ(at, v = 1, k = 0) { const p = 1 + .08 * (hsh(k, 81) - .5); for (const [f, a] of [[3160, .016], [5080, .006], [2093, .005]]) tone(f * p, at, .35, a * v, 'sine', f * p * .999); noiseHit(at, .01, { type: 'highpass', f: 6000, vol: .02 * v }); }
/* Ramiro se despierta de golpe: el resoplido y un cuac pequeño */
function sonDespiertaMQ(at, v = 1) { noiseHit(at, .14, { type: 'bandpass', f: 700, f2: 1300, q: 1.2, vol: .05 * v, atk: .02 }); quack(at + .16, .5 * v, 330); cloth(at + .1, .25, .3 * v); }
/* ---------- los instantes exactos (para las escenas) ---------- */
/* SON_MQ, por escena. Arriba: q (la negra del tema: 0,9 s) · compas (3,6) · tresillo (0,3) · narra [[desde, hasta, 'ESCENA.clave']…] (todas las líneas del
   narrador: el acorde empieza 0,15 s antes de la primera letra) · crunch [c1, c2, c3].
   MQPRO · lluvia (desde el primer cuadro) · bus (al ralentí en la parada) · blas [t, t] (su motivo, antes de cada pregunta) · ding · funda (EL INSERTO: la funda
     se cierra y salta: fwip-plaf) · sello (el sello de la ficha) · narra · arrastra [de, a] (la maleta por el suelo mojado) · sube (el escalón: el conejo sube al
     siete) · maleta [t, t] (los dos golpes de la maleta en los escalones) · busPuerta (se cierra) · busSale (arranca).
   MQTTL · lluvia · zumbido (el clac del transformador: desde ahí zumba) · neon [23] (cada letra de PANORAMA PARA MORDISQUEAR, sin espacios: el tic del cebador)
     · tartamudea (la Q, otra vez, 0,5 s antes del golpe) · golpe (el saxo: «sol · si♭ · do», el acorde y el bajo) · tema [de, a] (las escobillas entran en
     `de`; el contrabajo, un compás antes del golpe).
   MQDIEZ · campanas [10] · bus (al ralentí) · busPuerta (se cierra) · busSale (arranca y se va) · baja (el escalón) · maleta [3] (escalón, escalón, suelo) · arrastra [de, a] · sienta (se sube
     al banco) · husmea [3] (el hocico: snif, snif, snif) · narra · minutero (Ramiro mira la torre: clonc) · crunch1 · mastica [6].
   MQONCE · campanas [11] (la primera grave; las demás, alejándose) · llave · cerrojo · persiana [de, a] (sube) · polvo · cabecea (el bostezo) · ronca, roncas [t…] ·
     narra · crunch2 · mastica [6] · despierta · brocha [t…] (cada pincelada: B, A, R).
   MQDOS · campanas [2] · tartera · guardia (el ala del sombrero) · lamas · crunch3, crunches [3] (la planta se queda sin hojas) · mastica [3] · topo (Ramiro se
     vuelve) · espias (el acorde de espías: «...Hay un topo.»).
   MQCUATRO · campanas [4] · cuelga (la regadera, del respaldo) · nudo · esconde · acecho [de, a] (el bajo de puntillas) · narra · paloma (zurea) · vuela ·
     pasos [4] (el alcalde) · hilo (el tirón) · vuelca · agua [de, a] · clong · gotas [3] · neonPrueba (chisporrotea una vez, apagado).
   MQBAR · campanas [6] · zumbido (el clac) · neon [7] (T E Q U I L A) · parpadeo · tema (el tema del bar empieza: sordo, desde la puerta) · compases [t…] (cada
     compás del tema) · puerta (se abre: la campanilla, y la música sube de golpe) · cierra (la puerta, detrás) · dentro (el bar) · narra («Entró como entran
     los espías»: la banda se calla) · guino (el piano: las cuatro primeras notas del tema de Ramiro) · piano [de, a] (el piano lleva la melodía) · vaso (empieza a
     deslizarse) · para (¡toc!, delante de Ramiro, y el golpe de la banda) · reloj (tic… zzt) · fin (el acorde final del tema).
   MQNUEVE · campanas [9] (sordas, desde dentro) · tema [de, a] (el bar lleno: la banda, hasta la lámpara) · vasos [t…] (tintineos de la gente) · maceta (la maceta en
     la barra) · lampara (¡CLIC!: la banda se calla en seco; zumba la lámpara) · orejas · agave (la maceta del agave en la barra) · pincha · retoma (la banda vuelve:
     después de «Por eso.») · compases [t…] (desde retoma) · bus (el siete arranca, fuera) · narra · diez [10] (las diez: la primera, con «Aquí siempre son las
     diez») · busSale · fin (el acorde final).
   MQEPI · ding · lluvia (el ventanal: la lluvia, más cerca) · pincha · scan (la barra de la Copia) · letrero [3] (cada línea).
   MQCAR · apaga (TEQUILA se apaga) · zumbido · neon [18] (RAMIRO LAGOS VOLVERÁ, sin espacios) · sub [10] («(a las diez)», sin espacios) · campana (una, lejos) ·
     tema (el tema de Ramiro, en el bar) · compases [4] · golpe (el acorde final). */
const SON_MQ = (() => { const r2 = r2SonMQ, T = TEMASON_MQ, q = T.q, cp = 4 * q, mas = (t0, Ls) => Ls.map(d => r2(t0 + d)), cada = (t0, n, paso) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005), tw = t => { const d = linea(t); return d ? revLineaMT(d.txt, d.mood).slice(-1)[0] : 2; };
  const narraDe = (S, ks) => ks.map(k => [r2(S[k] - .15), r2(S[k + 'E'] + .1)]);
  const letras = (t0, txt, paso, jit, seed, pal) => { const L = []; let t = t0, k = 0; for (const ch of txt) { if (ch === ' ') { t += pal; continue; } L.push(r2(t + jit * (hsh(k, seed) - .5))); t += paso; k++; } return L; };
  /* DEMASIADO PELO · Rejilla, la parada, 6:30 */
  const P = MQPRO, subeP = r2(P.sube + 1.75), busSaleP = r2(P.sale + .9);
  const MQPRO_ = { lluvia: P.A, bus: r2(P.A + .2), blas: [P.p443, P.p444].map(t => r2(t - .34)), ding: r2(P.parte - 1.2), funda: r2(P.funda + .2), sello: r2(P.funda + 1.4), narra: narraDe(P, ['llovia', 'demasiado']),
    arrastra: [r2(P.casosE + .2), r2(subeP - .5)], sube: subeP, maleta: mas(subeP, [-.05, .38]), busPuerta: r2(busSaleP - .5), busSale: busSaleP };
  /* TÍTULOS */
  const TT = MQTTL, neonT = letras(TT.A + 1.4, 'PANORAMA PARA MORDISQUEAR', .15, .05, 3, .4), golpeT = r2(neonT[neonT.length - 1] + .6);
  const MQTTL_ = { lluvia: TT.A, zumbido: r2(TT.A + .7), neon: neonT, tartamudea: r2(golpeT - .5), golpe: golpeT, tema: [r2(golpeT - 6 * q), r2(TT.END - .2)] };
  /* LAS DIEZ */
  const D = MQDIEZ, crunch1 = r2(D.nibble1 + 1.1), bajaD = r2(D.baja + .55), sientaD = r2(D.sienta + 1.5);
  const MQDIEZ_ = { campanas: cada(D.A + .45, 10, .82), bus: r2(D.A + .1), busPuerta: r2(D.local - .3), busSale: r2(D.local + .2), baja: bajaD, maleta: mas(bajaD, [-.05, .4, .95]), arrastra: [r2(bajaD + 1.1), r2(D.local + 1.5)], sienta: sientaD,
    husmea: mas(D.mira, [.6, .78, .96]), narra: narraDe(D, ['llegue', 'unpato', 'reconoci', 'tierna']), minutero: r2(D.nibble1 + .25), crunch1, mastica: cada(crunch1 + .25, 6, .2) };
  /* LAS ONCE */
  const O = MQONCE, crunch2 = r2(O.nibble2 + .9), desp = r2(O.despierta + .15), roncas = []; for (let t = O.cabecea + 2.0; t < desp - .9; t += 2.6) roncas.push(r2(t));
  const MQONCE_ = { campanas: cada(O.A + .3, 11, .66), llave: r2(O.llave + .8), cerrojo: r2(O.persiana + .1), persiana: mas(O.persiana, [.6, 2.4]), polvo: r2(O.persiana + 2.45), cabecea: r2(O.cabecea + .8),
    ronca: roncas[0], roncas, narra: narraDe(O, ['durmio', 'comemos']), crunch2, mastica: cada(crunch2 + .25, 6, .2), despierta: desp, brocha: mas(O.letrero, [.3, .75, 1.1, 1.8, 2.2, 2.6, 3.4, 3.8, 4.2]) };
  /* HAY UN TOPO · las dos */
  const S = MQDOS, crunch3 = r2(S.nibble3 + 1.0);
  const MQDOS_ = { campanas: cada(S.A + .35, 2, 1.0), tartera: r2(S.tartera + 1.0), guardia: r2(S.guardia + .4), lamas: r2(S.lamas + .5), crunch3, crunches: mas(crunch3, [0, .55, 1.1]), mastica: cada(crunch3 + 1.3, 3, .2),
    topo: r2(S.topo + .3), espias: r2(S.hayuntopo + .15) };
  /* LA TRAMPA · las cuatro */
  const C = MQCUATRO, hilo = r2(C.cae + .25);
  const MQCUATRO_ = { campanas: cada(C.A + .3, 4, .75), cuelga: r2(C.trampa + 1.4), nudo: r2(C.trampa + 2.3), esconde: r2(C.esconde + .5), acecho: [r2(C.esconde + 1.0), hilo], narra: narraDe(C, ['papelera', 'nomemovi', 'escalera']),
    paloma: r2(C.paloma + .35), vuela: r2(C.nopalomaE + .15), pasos: cada(C.alcalde + .3, 4, .5), hilo, vuelca: r2(C.cae + .45), agua: [r2(C.cae + .65), r2(C.cae + 1.75)], clong: r2(C.cae + 1.85), gotas: mas(C.cae, [2.3, 2.9, 3.7]),
    neonPrueba: r2(C.mira + 1.0) };
  /* BAR TEQUILA · las seis. El tema empieza con el neón (en la plaza, sordo) y sigue dentro; el acorde final cae en el primer compás de do menor desde «Para los
     que esperan el siete» */
  const B = MQBAR, temaB = r2(B.neon), neonB = letras(B.neon + .3, 'TEQUILA', .27, .1, 9, 0), vasoB = r2(B.vaso + .5), paraB = r2(B.vaso + 2.0);
  const finB = (() => { for (let k = 0; ; k++) { const t = temaB + k * cp; if (t >= B.esperan - 1.0 && T.acordes[k % 12] === 'm') return r2(t); if (t > B.END) return r2(B.END - 3); } })();
  const MQBAR_ = { campanas: cada(B.A + .25, 6, .8), zumbido: r2(B.neon + .05), neon: neonB, parpadeo: r2(neonB[neonB.length - 1] + .55), tema: temaB, compases: cada(temaB, Math.round((finB - temaB) / cp) + 1, cp),
    puerta: r2(B.entra + .5), cierra: r2(B.dentro - .25), dentro: B.dentro, narra: narraDe(B, ['entro']), guino: r2(B.lagos + tw(B.lagos) + .05), piano: [r2(temaB + 12 * cp), finB],
    vaso: vasoB, para: paraB, reloj: r2(B.reloj + .6), fin: finB };
  /* FUI YO · las nueve. La banda toca dos compases y la lámpara la corta en el tres; vuelve después de «Por eso.» por el compás 6 de la forma para acabar en do
     menor justo debajo de «Aquí siempre son las diez.» */
  const N = MQNUEVE, lampara = r2(N.lampara + 1.1), temaN = r2(lampara - 2 * cp), retoma = r2(N.poresoE + .3), deN = 5, finN = r2(retoma + 5 * cp), diez = cada(N.buenoscasosE + .15, 10, .7);
  const MQNUEVE_ = { campanas: cada(N.A + .3, 9, .7), tema: [temaN, lampara], vasos: mas(N.A, [1.4, 3.1, 4.6, 5.9]), maceta: r2(N.lampara + .5), lampara, orejas: r2(N.orejas + .6), agave: r2(N.perdonTE + .9), pincha: r2(N.pincha + .8),
    retoma, de: deN, compases: cada(retoma, 6, cp), bus: r2(N.bus + .3), narra: narraDe(N, ['noche', 'buenoscasos']), diez, busSale: r2(diez[0] + .5), fin: finN };
  /* PINCHA · Rejilla, la planta 100 */
  const X = MQEPI, scan = r2(X.letrero + .3);
  const MQEPI_ = { ding: r2(X.parte - 1.42), lluvia: X.lluvia, pincha: r2(X.toca + 1.0), scan, letrero: mas(scan, [1.0, 1.7, 2.4]) };
  /* CARTEL */
  const K = MQCAR, temaK = r2(K.A + .6), neonK = letras(K.A + 1.1, 'RAMIRO LAGOS VOLVERÁ', .21, .05, 21, .3), subK = letras(neonK[neonK.length - 1] + .8, '(a las diez)', .09, .02, 23, .12);
  const MQCAR_ = { apaga: r2(K.A + .5), zumbido: r2(K.A + 1.0), neon: neonK, sub: subK, campana: r2(subK[subK.length - 1] + .3), tema: temaK, compases: cada(temaK, 4, 4 * RAMBAR_MQ.q), golpe: r2(temaK + 14 * RAMBAR_MQ.q) };
  const narra = [], NK = { MQPRO: ['llovia', 'demasiado'], MQDIEZ: ['llegue', 'unpato', 'reconoci', 'tierna'], MQONCE: ['durmio', 'comemos'], MQCUATRO: ['papelera', 'nomemovi', 'escalera'], MQBAR: ['entro'], MQNUEVE: ['noche', 'buenoscasos'] };
  for (const [nom, Z] of [['MQPRO', MQPRO_], ['MQDIEZ', MQDIEZ_], ['MQONCE', MQONCE_], ['MQCUATRO', MQCUATRO_], ['MQBAR', MQBAR_], ['MQNUEVE', MQNUEVE_]]) Z.narra.forEach(([a, b], i) => narra.push([a, b, nom + '.' + NK[nom][i]]));
  return { q, compas: cp, tresillo: r2(q / 3), narra, crunch: [crunch1, crunch2, crunch3],
    MQPRO: MQPRO_, MQTTL: MQTTL_, MQDIEZ: MQDIEZ_, MQONCE: MQONCE_, MQDOS: MQDOS_, MQCUATRO: MQCUATRO_, MQBAR: MQBAR_, MQNUEVE: MQNUEVE_, MQEPI: MQEPI_, MQCAR: MQCAR_ }; })();
/* ---------- la partitura ---------- */
function filmEventsMQ() {
  const E = [], at = (t, f) => E.push([t, f]), Y = SON_MQ, T = TEMASON_MQ, q = T.q, cp = 4 * q;
  const P = Y.MQPRO, TT = Y.MQTTL, D = Y.MQDIEZ, O = Y.MQONCE, S = Y.MQDOS, C = Y.MQCUATRO, B = Y.MQBAR, N = Y.MQNUEVE, X = Y.MQEPI, K = Y.MQCAR;
  const gorriones = (a0, b0, v = 1) => { for (let t = a0, k = 0; t < b0; k++) { const kk = k; at(t, a => sonGorrionesMT(a, v, kk + a0)); t += 1.3 + 2.6 * hsh(k, a0); } };
  const mastica = (Ls, v = .8) => Ls.forEach((t, k) => at(t, a => sonMordisqueaMQ(a, v, k)));
  /* LAS VOCES: la megafonía, por la bocina (megaVozMT en lugar de su bleep); Blas, bajito, más presente; TEQUILA: la suya (10_tequila.js: 175 Hz × 0,94, triángulo,
     larga y cayendo); aquí solo se vigila que quede entre 135 y 205 Hz (si no, se lleva ahí, en triángulo) */
  const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = d => BL.filter(b => b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001);
  const VZ = typeof ELENCO !== 'undefined' && ELENCO.tequila && ELENCO.tequila.voz ? ELENCO.tequila.voz : null, cen = (VZ ? VZ.base : 440) * ((MOODS.lento || {}).pitch ?? .94), kT = clamp(cen, 135, 205) / cen;
  for (const d of DLG) { const L = deLinea(d);
    if (d.who === 'megafonia') for (const b of L) { b.mute = true; at(b.t, a => megaVozMT(a, b, 1.3)); }
    if (d.who === 'blas') for (const b of L) { b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * (d.mood === 'bajito' ? 1.8 : 1.1); if (d.mood === 'bajito') { b.dur0 = b.dur0 ?? b.dur; b.dur = b.dur0 * 1.4; } }
    if (d.who === 'tequila' && Math.abs(kT - 1) > .001) for (const b of L) { b.f0 = b.f0 ?? b.f; b.f = b.f0 * kT; b.wave = 'triangle'; } }
  /* EL NARRADOR: fuera del bar, el acorde de su línea; dentro, el del compás del tema (se vuelve a tocar si el compás cambia de acorde) */
  for (const [t0, t1, key] of Y.narra) { const g = key.startsWith('MQBAR') ? [B.tema, 0] : key.startsWith('MQNUEVE') ? [N.retoma, N.de] : null;
    if (!g) { const ch = NARRA_AC_MQ[key] || 'm'; at(t0, a => sonNarraMQ(a, t1 - t0 + 1.2, ch, 1)); continue; }
    const chAt = t => T.acordes[(g[1] + Math.floor((t - g[0]) / cp + 1e-6)) % 12], golpes = [[t0, chAt(t0)]];
    for (let k = Math.ceil((t0 - g[0]) / cp + 1e-6); g[0] + k * cp < t1 - .3; k++) { const tb = g[0] + k * cp, ch = chAt(tb + .01); if (ch !== golpes[golpes.length - 1][1]) golpes.push([tb, ch]); }
    golpes.forEach(([tt, ch], i) => { const fin = i + 1 < golpes.length ? golpes[i + 1][0] + .4 : t1 + 1.2; at(tt, a => sonNarraMQ(a, fin - tt, ch, .9)); }); }
  /* DEMASIADO PELO: la parada de Rejilla bajo la lluvia (lechos), y la lluvia que tamborilea en la marquesina; el siete al ralentí. El motivo de Blas; ding-dong y el
     parte por la bocina; la funda que no cierra (fwip… ¡plaf!) y el sello; la maleta, arrastrada y en los escalones; la puerta; el siete se va */
  for (let t = MQPRO.A + .2, k = 0; t < MQPRO.END - .3; k++) { const tt = t; at(tt, a => lluviaGolpeTN(a, .2)); t += .55 + .6 * hsh(k, 67); }
  at(P.bus, a => sonBusCV(a, MQPRO.END - P.bus - .15, .42, { sale: P.busSale - P.bus })); P.blas.forEach(t => at(t, a => motivoBlasMT(a, .32))); at(P.ding, a => dingMN(a, .7));
  at(P.funda, a => { noiseHit(a - .3, .28, { type: 'bandpass', f: 2200, f2: 3400, q: 2.5, vol: .03, atk: .1 }); sonPlopCV(a, .45); noiseHit(a + .03, .35, { type: 'bandpass', f: 3200, f2: 1700, q: 3, vol: .028, atk: .01 }); });
  at(P.sello, a => sonSelloNC(a, .6)); at(P.arrastra[0], a => sonArrastraMQ(a, P.arrastra[1] - P.arrastra[0], .7, 3)); P.maleta.forEach((t, k) => at(t, a => sonMaletaMQ(a, .8 - .15 * k))); at(P.busPuerta, a => puertaBusJ(a, .55));
  /* TÍTULOS: la lluvia fina; el clac del neón y cada letra que prende; la Q que tartamudea; las escobillas desde el principio, el contrabajo un compás antes del golpe, y
     en el golpe el saxo: sol · si♭ · do (las tres primeras notas del tema de Tequila), sobre el acorde del narrador */
  { const [e0, e1] = TT.tema, g = TT.golpe; at(TT.zumbido, a => sonNeonClacMQ(a, .8)); TT.neon.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .75, k))); at(TT.tartamudea, a => sonNeonParpadeoMQ(a, .6));
    for (let j = 0; ; j++) { const t = e0 + j * q; if (t >= e1) break; const w = t >= g - cp ? .9 : .6; at(t, a => musEscobillaMQ(a, w, 'barre')); if (j % 2) at(t, a => musEscobillaMQ(a, w, 'golpe')); at(t + 2 * q / 3, a => musEscobillaMQ(a, .5, 'roce')); }
    [48, 55, 46, 47].forEach((n, j) => at(g - cp + j * q, a => musBajoMQ(n, a, .8, q * .85))); at(g, a => { musBajoMQ(48, a, .9, 2.4); sonNarraMQ(a, e1 - g + .6, 'm', .85); });
    for (const [s, n, d] of T.mel.slice(0, 3)) { const t = g + s * q / 3, dur = s === 5 ? e1 - t - .1 : d * q / 3 * .95; at(t, a => musSaxMQ(n, a, dur, .9, { cae: s === 5 })); } }
  /* LAS DIEZ: la plaza (gorriones, la fuente: lechos), las diez en la torre, el siete al ralentí que se apaga; la maleta; el banco; el hocico; el minutero; ¡crunch! */
  gorriones(MQDIEZ.A + .3, MQDIEZ.END - .4, 1.6); sonCampanadasMQ(E, D.campanas, 1, { lejos0: .15, lejos1: .4 });
  at(D.bus, a => sonBusCV(a, D.busSale - D.bus + 4, .32, { sale: D.busSale - D.bus })); at(D.busPuerta, a => puertaBusJ(a, .45));
  D.maleta.forEach((t, k) => at(t, a => sonMaletaMQ(a, .8 - .1 * k))); at(D.arrastra[0], a => sonArrastraMQ(a, D.arrastra[1] - D.arrastra[0], .45, 7));
  at(D.sienta, a => { sonMaletaMQ(a - .5, .45); creak(a, .35); cloth(a + .05, .3, .35); }); D.husmea.forEach(t => at(t, a => sonSnifMT(a, .45, .1)));
  at(D.minutero, a => sonMinuteroMQ(a, 1)); at(D.crunch1, a => sonCrunchMQ(a, 1, 1)); mastica(D.mastica);
  /* LAS ONCE: once campanadas (la primera grave; las demás se van alejando bajo el alcalde); la llave; la persiana; el bostezo; ronquidos; ¡crunch!; el despertar; la brocha */
  gorriones(MQONCE.A + .3, MQONCE.END - .4, 1.5); sonCampanadasMQ(E, O.campanas, 1, { lejos0: .1, lejos1: .8, cae: .55 });
  at(O.llave, a => sonLlaveMQ(a, .9)); at(O.cerrojo, a => sonCerrojoMQ(a, .8)); at(O.persiana[0], a => sonPersianaMQ(a, O.persiana[1] - O.persiana[0], .8)); at(O.cabecea, a => yawn(a, 330));
  O.roncas.forEach(t => at(t, a => sonRoncaMT(a, .7))); at(O.crunch2, a => sonCrunchMQ(a, .9, 2)); mastica(O.mastica, .7); at(O.despierta, a => sonDespiertaMQ(a, .9)); O.brocha.forEach((t, k) => at(t, a => sonBrochaMQ(a, .8, k)));
  /* LAS DOS: dos campanadas; la tartera; el ala del sombrero; las lamas; la planta se queda sin hojas (tres mordiscos); Ramiro se vuelve (dos notas que bajan: un palito);
     «...Hay un topo.»: el acorde de espías */
  gorriones(MQDOS.A + .3, MQDOS.END - .4, 1.4); sonCampanadasMQ(E, S.campanas, 1, { lejos0: .15, lejos1: .3 });
  at(S.tartera, a => sonTarteraMQ(a, .8)); at(S.guardia, a => cloth(a, .2, .35)); at(S.lamas, a => sonLamasMQ(a, .8)); S.crunches.forEach((t, k) => at(t, a => sonCrunchMQ(a, 1 - .1 * k, 3 + k))); mastica(S.mastica, .7);
  at(S.topo, a => { whoosh(a, .3, .35, 600, 1800); pizzMN(67, a + .35, .5); pizzMN(60, a + .62, .5); }); at(S.espias, a => spyChord(a, .35, 2.0));
  /* LAS CUATRO: cuatro campanadas; la regadera colgada; el nudo; Ramiro tras la papelera; EL ACECHO: el bajo del tema de Ramiro, pizzicato y de puntillas, en do menor
     (debajo del narrador, que también está en do menor), hasta el tirón del hilo; la paloma; los pasos del alcalde; el hilo, la regadera, el agua, ¡clong!; las gotas;
     la prueba del neón */
  gorriones(MQCUATRO.A + .3, MQCUATRO.END - .4, 1.3); sonCampanadasMQ(E, C.campanas, 1, { lejos0: .15, lejos1: .35 });
  at(C.cuelga, a => sonRegaderaMQ(a, .8)); at(C.nudo, a => sonHiloMQ(a, .9)); at(C.esconde, a => { cloth(a, .35, .45); tone(700, a + .2, .2, .01, 'sine', 690); thump(a + .2, .04, 300); });
  { const [a0, a1] = C.acecho, paso = .45; for (let k = 0; a0 + k * paso < a1 - .1; k++) { const n = RBASS[k % 8] - 4 + 12 + [0, 0, -2, -4][Math.floor(k / 8) % 4], t = a0 + k * paso; at(t, a => pizzMN(n, a, k % 2 ? .22 : .32, .22)); } }
  at(C.paloma, a => sonPalomaCV(a, .8)); at(r2SonMQ(C.paloma + 1.5), a => sonPalomaCV(a, .6)); at(C.vuela, a => sonAleteoMQ(a, .8)); C.pasos.forEach((t, k) => at(t, a => stepTap(a, .55, 700 + 30 * (k % 2))));
  at(C.hilo, a => sonHiloMQ(a, 1, true)); at(C.vuelca, a => sonRegaderaMQ(a, 1, true)); at(C.agua[0], a => sonAguaCaeMQ(a, C.agua[1] - C.agua[0], 1)); at(C.clong, a => sonClongMQ(a, .8));
  C.gotas.forEach((t, k) => at(t, a => gotaSV(a, .45 - .1 * k))); at(C.neonPrueba, a => sonNeonPruebaMQ(a, .9));
  /* BAR TEQUILA: seis campanadas; el neón (clac, siete letras, un parpadeo); EL TEMA, desde la puerta (sordo) y, en `puerta`, de golpe; la campanilla; dentro, la banda
     se calla para el narrador, el piano le guiña a Ramiro, se para para el vaso (roce… ¡toc! y el golpe de toda la banda) y en el segundo coro el piano lleva la melodía;
     el reloj parado; el acorde final */
  gorriones(MQBAR.A + .3, B.puerta, .6); sonCampanadasMQ(E, B.campanas, .9, { lejos0: .2, lejos1: .45 });
  at(B.zumbido, a => sonNeonClacMQ(a, .9)); B.neon.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .9, k + 40))); at(B.parpadeo, a => sonNeonParpadeoMQ(a, .8));
  at(B.puerta, a => sonPuertaBarMQ(a, .8)); at(B.cierra, a => sonCierraBarMQ(a, .7));
  musTemaBarMQ(E, B.tema, B.fin, { de: 0, piano: [12, 99], fin: B.fin, calla: [[B.narra[0][0], B.narra[0][1], 'narra'], [B.guino - .05, B.guino + 1.3, 'guino'], [B.vaso - .05, B.para, 'stop']] });
  at(B.guino, a => { const d = musBusMQ(); [72, 75, 77, 79].forEach((n, i) => musPianoMQ(n, a + i * .3, .55, i === 3 ? .9 : .4, d)); });
  at(B.vaso, a => sonVasoDeslizaMQ(a, B.para - B.vaso, .9)); at(B.para, a => { sonVasoParaMQ(a, .9); const d = musBusMQ(); T.comp.m.forEach((n, i) => musPianoMQ(n, a + .02 + i * .01, .6, .5, d)); musBajoMQ(48, a + .02, 1, .5, d); musEscobillaMQ(a + .02, 1.2, 'golpe', d); });
  at(B.reloj, a => sonRelojParadoMQ(a, .9));
  /* FUI YO: nueve campanadas, sordas, desde dentro; la gente y sus vasos; la banda, dos compases; la maceta y ¡CLIC!: la banda se corta en seco (zumba la lámpara); las
     orejas; el agave; pincha; después de «Por eso.» vuelve la banda, bajito; el siete arranca fuera; el narrador; LAS DIEZ, debajo de «Aquí siempre son las diez»; el
     siete se va; el acorde final */
  sonCampanadasMQ(E, N.campanas, .9, { sordo: true, lejos0: .3, lejos1: .5 }); N.vasos.forEach((t, k) => at(t, a => sonVasosMQ(a, .5, k)));
  musTemaBarMQ(E, N.tema[0], N.tema[1], { de: 0, corta: N.lampara, v: .9 }); at(N.maceta, a => sonMacetaMT(a, .8)); at(N.lampara, a => sonLamparaMQ(a, 1));
  at(N.orejas, a => sonOrejasMQ(a, .9)); at(N.agave, a => sonMacetaMT(a, .9)); at(N.pincha, a => sonPinchaMQ(a, .9));
  musTemaBarMQ(E, N.retoma, N.fin, { de: N.de, fin: N.fin, v: .85, calla: N.narra.map(([a, b]) => [a, b, 'narra']) });
  at(N.bus, a => sonBusCV(a, MQNUEVE.END - N.bus - .2, .3, { sale: N.busSale - N.bus })); sonCampanadasMQ(E, N.diez, .95, { lejos0: .3, lejos1: .5, cae: .3 });
  /* PINCHA: la planta 100 (lechos: la lluvia, lejísimos; el fluorescente); ding-dong y el parte por la bocina; la púa; la barra de la Copia y su letrero (pips); y el
     ventanal: la lluvia contra el cristal, más cerca */
  at(X.ding, a => dingMN(a, .7)); at(X.pincha, a => sonPinchaMQ(a, .7, false)); at(X.scan, a => escanerTN(a, .5, .9)); X.letrero.forEach((t, k) => at(t, a => sonPipsCV(a, [10, 12, 14][k], .5)));
  for (let t = X.lluvia + .2, k = 0; t < MQEPI.END - .3; t += 1, k++) { const kk = k; at(t, a => sonLluviaPlastMT(a, .5, kk + 500, 5)); }
  /* CARTEL: TEQUILA se apaga; el clac; RAMIRO LAGOS VOLVERÁ, letra a letra, y «(a las diez)», más pequeño; una campanada lejos; y la banda, desde dentro: el tema de
     Ramiro como blues lento, con el acorde final */
  at(K.apaga, a => { noiseHit(a, .02, { type: 'bandpass', f: 1800, q: 3, vol: .05 }); planoSV(120, a, .08, .01, 'sawtooth'); }); at(K.zumbido, a => sonNeonClacMQ(a, .8));
  K.neon.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .75, k + 80))); K.sub.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .35, k + 120))); at(K.campana, a => sonCampanaMQ(a, .7, { lejos: .6 }));
  musTemaRamiroMQ(E, K.tema, K.golpe, { v: .9 });
  return E; }
function filmAudioInitMQ() { AU.vol = 3.8; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7);
  auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('aguaAlta', AU.white, 'bandpass', 3400, .8);
  /* la lluvia: sorda (detrás de un cristal) · plast (el cuerpo del cristal de la planta 100) · media (al aire) · clara (los agudos, al aire) */
  auBed('lluSorda', AU.brown, 'lowpass', 330, .5); auBed('lluPlast', AU.brown, 'bandpass', 620, .7); auBed('lluMedia', AU.white, 'bandpass', 1900, .5); auBed('lluClara', AU.white, 'highpass', 5200, .4);
  /* los lechos con altura (muy bajos: un lecho tonal es una nota): el fluorescente de Rejilla, el transformador del neón (120 Hz) y la lámpara del interrogatorio */
  const tonal = (nombre, parciales, f, tipo = 'lowpass', qq = .7) => { const g = ac.createGain(), fl = ac.createBiquadFilter(); g.gain.value = 0; fl.type = tipo; fl.frequency.value = f; fl.Q.value = qq; fl.connect(g); g.connect(AU.amb);
    for (const [fr, k, w] of parciales) { const o = ac.createOscillator(), og = ac.createGain(); o.type = w || 'sine'; o.frequency.value = fr; og.gain.value = k; o.connect(og); og.connect(fl); o.start(0); } AU.bedL[nombre] = { g, fl }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('neon', [[120, 1, 'sawtooth'], [240, .3, 'square']], 900, 'bandpass', .9); tonal('lampara', [[100, 1], [200, .4], [300, .15]], 1500);
  /* el ventilador del techo: aire que late con las aspas */
  const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), am = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); s.buffer = AU.white; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 650;
  am.gain.value = .6; lfo.frequency.value = 1.6; lg.gain.value = .4; lfo.connect(lg); lg.connect(am.gain); g.gain.value = 0; s.connect(lp); lp.connect(am); am.connect(g); g.connect(AU.amb); s.start(0, Math.random() * 2); lfo.start(0);
  AU.bedL.ventilador = { g, fl: lp, s }; SONBUS_MQ.bar = null; SONBUS_MQ.narra = null; }
/* dónde estamos (decide los lechos y el filtro del bus del bar): parada (Rejilla, la parada, lloviendo) · titulos, titulosNeon (desde el clac) · plaza (Almagre, de día)
   · plazaBar (desde el clac del neón de las seis: zumba el neón y el tema sale, sordo, por la puerta) · puerta (abierta: el tema sube de golpe) · bar (dentro: alto y
   claro; el ventilador) · barLleno (las nueve: la gente) · interroga (de la lámpara a «Por eso.»: solo la lámpara y el ventilador) · barFin (vuelve la gente, bajito)
   · cien (la planta 100) · ventanal (la lluvia, más cerca) · cartel (la plaza de noche y el neón; la banda, desde dentro) · fin */
function lugarMQ(t) { const Y = SON_MQ, Ls = [[MQPRO.END, 'parada'], [Y.MQTTL.zumbido, 'titulos'], [MQTTL.END, 'titulosNeon'], [Y.MQBAR.zumbido, 'plaza'], [Y.MQBAR.puerta, 'plazaBar'], [MQBAR.dentro, 'puerta'], [MQBAR.END, 'bar'],
    [Y.MQNUEVE.lampara, 'barLleno'], [Y.MQNUEVE.retoma, 'interroga'], [MQNUEVE.END, 'barFin'], [Y.MQEPI.lluvia, 'cien'], [MQEPI.END, 'ventanal'], [MQCAR.END, 'cartel']];
  for (const [b, n] of Ls) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo */
const AMB_MQ = { room: { bar: .007, barLleno: .006, interroga: .007, barFin: .006, cien: .007, ventanal: .006, titulos: .003, titulosNeon: .003, cartel: .003 },
  calle: { parada: .007, plaza: .004, plazaBar: .004, puerta: .003, cartel: .003 }, viento: { parada: .004, plaza: .004, plazaBar: .003, cartel: .003 },
  gente: { plaza: .016, plazaBar: .01, puerta: .007, barLleno: .014, barFin: .008 }, agua: { plaza: .014, plazaBar: .012, puerta: .008, cartel: .007 }, aguaAlta: { plaza: .004, plazaBar: .003, cartel: .002 },
  lluSorda: { parada: .012, titulos: .006, titulosNeon: .006, cien: .006, ventanal: .016 }, lluMedia: { parada: .007, titulos: .003, titulosNeon: .003 }, lluClara: { parada: .0016, titulos: .0014, titulosNeon: .0014 }, lluPlast: { ventanal: .005 },
  zumbido: { cien: .0022, ventanal: .002 }, neon: { titulosNeon: .0016, plazaBar: .0018, puerta: .0014, cartel: .0018 }, lampara: { interroga: .0022, barFin: .0008 }, ventilador: { bar: .012, barLleno: .009, interroga: .012, barFin: .009 } };
/* los cortes secos (el lecho cambia en 0,05 s): a los títulos, a Almagre, la puerta del bar, dentro, las nueve, LA LÁMPARA, a Rejilla y al cartel */
const CORTES_MQ = [MQPRO.END, MQTTL.END, SON_MQ.MQBAR.puerta, MQBAR.dentro, MQBAR.END, SON_MQ.MQNUEVE.lampara, MQNUEVE.END, MQEPI.END];
function filmBedsMQ(t, n) { const P = lugarMQ(t), tc = CORTES_MQ.some(x => Math.abs(t - x) < .7) ? .05 : .4;
  bedSet('hiss', .002, n, tc); for (const k in AMB_MQ) bedSet(k, AMB_MQ[k][P] ?? 0, n, tc);
  const B = SONBUS_MQ, L = SONLUG_MQ[P] || SONLUG_MQ.fin; B.lug = P; musBusMQ(); B.bar.g.gain.setTargetAtTime(L.v, n, tc); B.bar.lp.frequency.setTargetAtTime(L.f, n, tc); B.bar.hp.frequency.setTargetAtTime(L.h, n, tc); }
