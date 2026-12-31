/* =====================================================================
   SKI · CAPÍTULO 2 «PRIMER CONTRATO» · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C
   Lo común de la serie (el máster, el agache y el parón, los buses, la partitura en texto, los instrumentos de siempre, EL TEMA DE SKI y sus
   versiones, Grímr, el éter, el túnel, el almacén, la losa y los créditos) está en ../../src/30_musica.js. Aquí, lo del bosque de setas:
   · LOS INSTRUMENTOS DEL BOSQUE: sonFlautaSK, sonFagotSK, sonArpaSK, sonMarimbaSK (la marimba de setas: blanda, con un «pok» de sombrero),
     sonClavecinSK (Pliego) y sonContrabajoSK (el Hongo: arco cansado que se cae de afinación, o pizzicato).
   · LOS TEMAS: TEMA_BOSQUE_SK (sol mayor, 6/8, siciliana; A, B y T = la torcida en sol menor, con el do# del tritono), TEMA_PLIEGO_SK (un
     minueto pedante en fa: escalas, mordentes y bajo de Alberti; M = en fa menor, para «contratos honrados, con márgenes») y TEMA_HONGO_SK
     (re menor, arrastrado; M = en re mayor, el del final). Versiones nuevas (en VERSION_SK de lo común): pastoral, aldea, torcida, pliego,
     hongo, nocturna (el tema de SKI íntimo, con arpa y flauta), fuga (la huida con marimba) y lucha (el tema de SKI en menor, tenso).
   · SE VA TORCIENDO (sonTuerceSK(t), 0…1): cuanto más avanza el capítulo, más desafinan el arpa, la flauta y la marimba, más grave suena la
     marimba y más manda el fagot; en «Lo que queda» vuelve a estar limpio.
   · LOS SONIDOS: botes en el sombrero, esporas, el ¡plof! en el musgo, el té y las tazas, la pluma (firmas), la cinta de medir, la guirnalda,
     la olla, las risitas, la palmada, la trampilla, la tapa de Pliego, la cadena, el bastón del Hongo (¡TOC! ¡TIC! ¡TONC! ¡PLONC!), las agujas
     y la mecedora, las setas que se encienden, las antorchas de luciérnaga, Brusca que se come un contrato, las redes de micelio, el cucharón
     bumerán, las lanzas de las amanitas, las raíces que se cortan, el puente que se descuelga, las amanitas que rebotan en las esporas, el
     desierto con algo enorme debajo y los grillos de la noche.
   · LA INFRAESTRUCTURA DEL CAPÍTULO: filmAudioInitSK (sonMasterSK + lechos), filmBedsSK (sonMezclaSK con MEZCLA_SK y los grillos), filmEventsSK.
   · LA INTRO (SKINT): la cabecera de la serie, sonCabeceraSK (../../src/31_cabecera_musica.js) con las opciones de 45_intro.js (INT_OPC_SK);
     su sitio es 'intro' (sin ambiente: solo la cabecera) y su enlace (timbal, aire y cuerdas) entra en el túnel de SKATE.
   · LO QUE PUBLICA PARA LAS ESCENAS: SON_SK (los tiempos, por escena: SON_SK.SKATE.botes, .brusca…; SON_SK.SKPUE.golpesEpica para golpeSK).
     LO QUE LEE: aldTiemposSK() (D1, 50_aldea.js) y huiTiemposSK() (D2, 60_huida.js), con guarda; si no están, las marcas de 07_dialogos.js.
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS por escena, picos, la voz frente al resto) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
/* ===================================================================== LOS INSTRUMENTOS DEL BOSQUE ===================================================================== */
/* un desafine en cents para la nota de las tantas (k = cuánto se ha torcido, 0…1) */
const sonDesafinaSK = (k, s) => k ? (hsh(s * 13.7, 41) - .5) * 90 * k : 0;
/* la flauta: seno con un poco de segundo armónico, el aire en banda, la nota que llega desde abajo y vibrato tarde. o.cents · o.dest */
function sonFlautaSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.08, dur), dest = sonDestSK(o.dest), pk = .026 * v, fin = at + d + .1;
  const g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .05); g.gain.setValueAtTime(pk * .85, at + d * .8); g.gain.linearRampToValueAtTime(0, at + d); g.connect(dest);
  l.frequency.value = 5.2; lg.gain.setValueAtTime(0, at); lg.gain.linearRampToValueAtTime(0, at + Math.min(.25, d * .4)); lg.gain.linearRampToValueAtTime(f * .006, at + Math.min(d, .7)); l.connect(lg); l.start(at); l.stop(fin);
  for (const [m, a, tp] of [[1, 1, 'sine'], [2, .12, 'triangle'], [3, .04, 'sine']]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f * m * .985, at); os.frequency.exponentialRampToValueAtTime(f * m, at + .05); lg.connect(os.frequency); og.gain.value = a; os.connect(og); og.connect(g); os.start(at); os.stop(fin); }
  noiseHit(at, d, { type: 'bandpass', f: Math.min(9000, f * 2), q: 3, vol: .006 * v, atk: .03, dest }); noiseHit(at, .05, { type: 'highpass', f: 3500, vol: .006 * v, dest }); }
/* el fagot: sierra y cuadrada por una caja nasal (banda en 480, pico en 1150); o.stac (picado), o.cae (semitonos que se cae: el «wah» cómico) */
function sonFagotSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.06, o.stac ? Math.min(dur, .16) : dur), dest = sonDestSK(o.dest), pk = .03 * v, fin = at + d + .15;
  const bp = ac.createBiquadFilter(), pkf = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain(); bp.type = 'bandpass'; bp.frequency.value = 480; bp.Q.value = .9; pkf.type = 'peaking'; pkf.frequency.value = 1150; pkf.Q.value = 2; pkf.gain.value = 7; lp.type = 'lowpass'; lp.frequency.value = 2600;
  bp.connect(pkf); pkf.connect(lp); lp.connect(g); g.connect(dest); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .035); g.gain.setValueAtTime(pk * .8, at + d * .75); g.gain.linearRampToValueAtTime(0, at + d + .05);
  for (const [tp, a, dt] of [['sawtooth', 1, -4], ['square', .45, 5]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f * .99, at); os.frequency.exponentialRampToValueAtTime(f, at + .03);
    if (o.cae) { os.frequency.setValueAtTime(f, at + d * .3); os.frequency.exponentialRampToValueAtTime(f * Math.pow(2, o.cae / 12), at + d); } os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(bp); os.start(at); os.stop(fin); }
  noiseHit(at, .03, { type: 'bandpass', f: 900, q: 2, vol: .006 * v, dest }); }
/* el arpa: triángulo y armónicos por un paso bajo que se cierra, ataque seco y una cola larga */
function sonArpaSK(n, at, dur = 2, v = 1, o = {}) { const ac = AU.ac, f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.3, dur), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(o.dest), pk = .03 * v;
  lp.type = 'lowpass'; lp.Q.value = .7; lp.frequency.setValueAtTime(Math.min(10000, f * 10), at); lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2.2), at + d * .5);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .003); g.gain.exponentialRampToValueAtTime(.0003, at + d); lp.connect(g); g.connect(dd);
  for (const [tp, m, a] of [['triangle', 1, 1], ['sine', 2, .35], ['sine', 3, .12]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.value = f * m; og.gain.value = a; os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .05); }
  noiseHit(at, .008, { type: 'bandpass', f: Math.min(6000, f * 4), q: 2, vol: .006 * v, dest: dd }); }
/* LA MARIMBA DE SETAS: el parcial de marimba (×4) y el de la barra (×9,9), y debajo el «pok» de un sombrero blando que baja un pelo */
function sonMarimbaSK(n, at, v = 1, o = {}) { const f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = sonDestSK(o.dest), du = o.dur ?? .55;
  tone(f, at, du, .055 * v, 'sine', f * .995, d, .002); tone(f * 4, at, du * .22, .016 * v, 'sine', null, d, .001); tone(f * 9.9, at, .04, .005 * v, 'sine', null, d, .001);
  tone(f * 1.5, at, .07, .02 * v, 'sine', f * .9, d, .002); noiseHit(at, .02, { type: 'lowpass', f: 1800, vol: .02 * v, dest: d }); }
/* EL CLAVECÍN de Pliego: dos registros (8' y 4') de sierra por un paso bajo que se cierra rápido, y el picado de la pluma de la púa */
function sonClavecinSK(n, at, dur = .5, v = 1, o = {}) { const ac = AU.ac, f = NT(n), d = Math.max(.12, dur), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain(), dd = sonDestSK(o.dest), pk = .017 * v;
  hp.type = 'highpass'; hp.frequency.value = 180; lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(Math.min(11000, f * 14), at); lp.frequency.exponentialRampToValueAtTime(Math.max(700, f * 3), at + Math.min(.35, d));
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .002); g.gain.exponentialRampToValueAtTime(pk * .3, at + Math.min(.25, d)); g.gain.setValueAtTime(pk * .3, at + d); g.gain.linearRampToValueAtTime(0, at + d + .06); hp.connect(lp); lp.connect(g); g.connect(dd);
  for (const [m, a, dt] of [[1, 1, -3], [1, .7, 4], [2, .45, 1]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = 'sawtooth'; os.frequency.value = f * m; os.detune.value = dt; og.gain.value = a; os.connect(og); og.connect(hp); os.start(at); os.stop(at + d + .1); }
  noiseHit(at, .006, { type: 'highpass', f: 3500, vol: .012 * v, dest: dd }); }
/* EL CONTRABAJO del Hongo: arco (sierra por un paso bajo, ataque lento, vibrato cansado y la nota que se cae o.cae cents al final) o, con o.pizz, pellizcado */
function sonContrabajoSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), dd = sonDestSK(o.dest);
  if (o.pizz) { tone(f, at, Math.max(.4, dur), .1 * v, 'triangle', f * .995, dd, .004); tone(f * 2, at, .25, .025 * v, 'sine', null, dd, .003); noiseHit(at, .02, { type: 'lowpass', f: 700, vol: .03 * v, dest: dd }); return; }
  const d = Math.max(.3, dur), atk = Math.min(o.atk ?? .22, d * .5), lp = ac.createBiquadFilter(), g = ac.createGain(), pk = .05 * v, fin = at + d + .4;
  lp.type = 'lowpass'; lp.Q.value = .8; lp.frequency.setValueAtTime(300, at); lp.frequency.linearRampToValueAtTime(900, at + atk); lp.frequency.linearRampToValueAtTime(650, at + d);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.linearRampToValueAtTime(pk * .75, at + d); g.gain.linearRampToValueAtTime(0, at + d + .3); lp.connect(g); g.connect(dd);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 4.1; vg.gain.setValueAtTime(0, at); vg.gain.linearRampToValueAtTime(9, at + d); vib.connect(vg); vib.start(at); vib.stop(fin);
  for (const [dt, m, a] of [[-5, 1, 1], [6, 1, .8], [0, 2, .25]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = 'sawtooth'; os.frequency.setValueAtTime(f * m, at); if (o.cae) { os.frequency.setValueAtTime(f * m, at + d * .6); os.frequency.linearRampToValueAtTime(f * m * Math.pow(2, o.cae / 1200), at + d + .2); }
    os.detune.value = dt; vg.connect(os.detune); og.gain.value = a; os.connect(og); og.connect(lp); os.start(at); os.stop(fin); }
  sonRuidoSK(at, d, { type: 'bandpass', f: 1400, q: 1.5, vol: .004 * v, atk: atk, rel: .2, dest: dd }); }
/* ===================================================================== LOS TEMAS DEL CAPÍTULO ===================================================================== */
const TEMA_BOSQUE_SK = {
  A: sonParteSK('d5:2 b4:1 c5:2 a4:1 | b4:3 g4:3 | a4:2 b4:1 c5:2 e5:1 | d5:5 r:1 | e5:2 d5:1 c5:2 b4:1 | a4:2 g4:1 a4:2 b4:1 | g4:2 a4:1 f#4:2 a4:1 | g4:5 r:1', 'G,Am | G | Am,C | D | C | Am,D | G,D | G'),
  B: sonParteSK('b4:3 c5:2 d5:1 | e5:3 d5:3 | c5:2 b4:1 a4:2 g4:1 | a4:5 r:1 | b4:3 c5:2 d5:1 | g5:3 e5:3 | d5:2 c5:1 b4:2 a4:1 | g4:5 r:1', 'G | C | Am,Em | D | G | C | G,D | G'),
  T: sonParteSK('d5:2 bb4:1 c5:2 a4:1 | bb4:3 g4:3 | a4:2 bb4:1 c5:2 eb5:1 | d5:5 r:1 | eb5:2 d5:1 c5:2 bb4:1 | a4:2 g4:1 a4:2 bb4:1 | g4:2 a4:1 f#4:2 c#5:1 | g4:5 r:1', 'Gm | Gm | Cm,Eb | D7 | Eb | Cm,D | Gm,D | Gm') };
const TEMA_PLIEGO_SK = {
  A: sonParteSK('f5:1 e5:1 f5:1 g5:1 a5:2 | c5:2 c5:2 r:2 | d5:1 e5:1 f5:1 d5:1 bb4:2 | a4:2 g4:2 r:2 | a4:1 bb4:1 c5:1 d5:1 e5:1 f5:1 | g5:2 e5:2 c5:2 | f5:1 c5:1 a4:1 c5:1 g4:1 e4:1 | f4:4 r:2', 'F | C | Bb | C | F | C | F,C | F'),
  M: sonParteSK('f5:1 e5:1 f5:1 g5:1 ab5:2 | c5:2 c5:2 r:2 | db5:1 c5:1 bb4:1 db5:1 bb4:2 | ab4:2 g4:2 r:2 | ab4:1 bb4:1 c5:1 db5:1 e5:1 f5:1 | g5:2 e5:2 c5:2 | f5:1 c5:1 ab4:1 c5:1 g4:1 e4:1 | f4:4 r:2', 'Fm | C | Bbm | C | Fm | C | Fm,C | Fm') };
const TEMA_HONGO_SK = {
  A: sonParteSK('d3:3 c3:3 | a2:6 | bb2:2 a2:1 g2:3 | a2:6 | f2:3 g2:3 | a2:2 bb2:1 a2:3 | g2:2 f2:1 e2:3 | d2:6', 'Dm | Dm | Gm | A | Dm | Gm,Dm | C,A | Dm'),
  M: sonParteSK('d3:3 c#3:3 | a2:6 | b2:2 a2:1 g2:3 | a2:6 | f#2:3 g2:3 | a2:2 b2:1 a2:3 | g2:2 f#2:1 e2:3 | d2:6', 'D | D | G | A | D | G,D | Em,A | D') };
/* CUÁNTO SE HA TORCIDO EL BOSQUE en t (0 limpio … 1 siniestro): sube desde «Todavía» hasta la Seta Mayor al otro lado del puente; en «Lo que queda», limpio */
function sonTuerceSK(t) { const P = [[0, 0], [SKALD.todavia, 0], [SKALD.acenar, .2], [SKMAY.senota, .35], [SKSOT.A, .45], [SKCEN.A, .6], [SKCEN.antorchas, .75], [SKPUE.otro_lado, 1], [SKPUE.END, 1], [SKPUE.END + .01, 0]];
  for (let i = 1; i < P.length; i++) if (t < P[i][0]) { const [a, x] = P[i - 1], [b, y] = P[i]; return x + (y - x) * clamp((t - a) / Math.max(1e-3, b - a)); } return 0; }
Object.assign(VERSION_SK, {
  /* PASTORAL (el bosque de día): flauta arriba, arpa en arpegio, fagot en el bajo y la marimba en los tiempos débiles; con o.suave, sin marimba */
  pastoral: { bus: 'sala', paso(s, A, t, v, I, put) { const o = I.o, k = o.torcer ?? sonTuerceSK(t), c = sonDesafinaSK(k, t), e8 = I.e8;
      if (s === 0 || (s === 3 && I.split)) put(t, a => sonFagotSK(A.r + 12, a, (I.split ? 3 : 6) * e8 * .92, (.55 + .5 * k) * v, { cents: c }));
      const arp = [A.r + 12, A.n[0], A.n[1], A.n[2], A.n[0] + 12, A.n[1] + 12]; put(t, a => sonArpaSK(arp[s] + (k > .6 && s === 4 ? -6 : 0), a, 1.8, (s ? .5 : .7) * v, { cents: c }));
      if (!o.suave && (s === 2 || s === 5)) put(t, a => sonMarimbaSK(A.n[2] + (k > .4 ? 0 : 12), a, .35 * v, { cents: c })); },
    mel(n, a, d, v, I) { const k = I.o.torcer ?? sonTuerceSK(a); sonFlautaSK(n + (I.o.oct ?? 12), a, d * .95, .9 * v, { cents: sonDesafinaSK(k, a + 1) }); } },
  /* LA ALDEA (comedia de pueblo): um-pa-pa de fagot picado, la marimba con la melodía y el acorde, un taco de madera; o.fl(b): la flauta dobla */
  aldea: { bus: 'mus', paso(s, A, t, v, I, put) { const o = I.o, k = o.torcer ?? sonTuerceSK(t), c = sonDesafinaSK(k, t);
      if (s === 0) put(t, a => { sonFagotSK(A.r + 12, a, .2, .8 * v, { stac: true, cents: c }); sonPizzSK(A.r, a, .8 * v, .3); });
      if (s === 3) put(t, a => sonFagotSK(A.r + 19 > 61 ? A.r + 7 : A.r + 19, a, .2, .7 * v, { stac: true, cents: c }));
      if (s === 1 || s === 4) put(t, a => A.n.forEach((nn, i) => sonMarimbaSK(nn + (k > .4 ? 0 : 12), a + i * .008, .22 * v, { cents: c, dur: .3 })));
      if (s === 2 || s === 5) put(t, a => sonMarcoSK(a, .25 * v, 'aro')); },
    mel(n, a, d, v, I) { const k = I.o.torcer ?? sonTuerceSK(a), c = sonDesafinaSK(k, a + 2); sonMarimbaSK(n + 12, a, .62 * v, { cents: c }); if (I.o.fl && I.o.fl(I.b)) sonFlautaSK(n + 12, a, d * .9, .55 * v, { cents: c }); } },
  /* LA TORCIDA (lo siniestro): el fagot con la melodía abajo, el contrabajo en pizzicato, la marimba grave, el arpa desafinada y un trémolo de cuerdas */
  torcida: { bus: 'sala', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0) put(t, a => { sonContrabajoSK(A.r, a, .6, .9 * v, { pizz: true }); sonArpaSK(A.n[0], a, 2.4, .45 * v, { cents: -25 }); sonArpaSK(A.n[2], a + .03, 2.4, .4 * v, { cents: 30 });
        if (I.o.trem) sonCuerdasSK([A.r, A.r + 1], a, 6 * e8, .45 * v, { atk: .4, trem: 8, f: 900, rel: .3 }); });
      if (s === 3) put(t, a => { sonContrabajoSK(A.r + 7 > 49 ? A.r - 5 : A.r + 7, a, .5, .7 * v, { pizz: true }); sonMarimbaSK(A.r + 12, a, .4 * v, { cents: 20 }); });
      if (I.o.tambor && (s === 0 || s === 3)) put(t, a => sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, (s ? .35 : .5) * v)); },
    mel(n, a, d, v) { sonFagotSK(n - 12, a, d * .85, .85 * v, { cents: (hsh(a, 3) - .5) * 30 }); } },
  /* PLIEGO: el clavecín con la melodía (mordente en las notas largas) y un bajo de Alberti; o.lento (el triste) */
  pliego: { bus: 'mus', paso(s, A, t, v, I, put) { const alb = [A.r + 12, A.n[2], A.n[1], A.n[2], A.r + 12, A.n[2]];
      if (!I.o.solo || s % 2 === 0) put(t, a => sonClavecinSK(alb[s] - (s ? 12 : 0), a, I.e8 * .9, (s ? .35 : .5) * v)); },
    mel(n, a, d, v, I) { const e8 = I.e8; if (d >= 2 * e8 && e8 > .12) { sonClavecinSK(n, a, .08, .8 * v); sonClavecinSK(n + 2, a + .06, .06, .7 * v); sonClavecinSK(n, a + .12, d - .12, .85 * v); } else sonClavecinSK(n, a, d * .8, .9 * v); } },
  /* EL HONGO: el contrabajo con arco (cansado: cada nota larga se cae un poco) y el arpa, de vez en cuando, en el primer tiempo */
  hongo: { bus: 'sala', paso(s, A, t, v, I, put) { if (s === 0 && I.o.arpa) put(t, a => [A.r + 12, ...A.n].forEach((nn, i) => sonArpaSK(nn, a + i * .07, 2.6, .45 * v))); },
    mel(n, a, d, v) { sonContrabajoSK(n, a, d * .93, v, { cae: d > 1.5 ? -35 : -12, atk: .25 }); } },
  /* NOCTURNA (el anochecer): el tema de SKI despacio, la flauta, el arpa en arpegio y cuerdas lejos */
  nocturna: { bus: 'sala', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0 || (s === 3 && I.split)) { const du = (I.split ? 3 : 6) * e8; put(t, a => sonCuerdasSK([A.r + 12, ...A.n], a, du, .42 * v, { atk: .6, rel: .9, f: 1400 })); }
      const arp = [A.r + 12, A.n[0], A.n[1], A.n[2], A.n[1], A.n[0]]; put(t, a => sonArpaSK(arp[s] + (s === 3 ? 12 : 0), a, 2.4, (s ? .42 : .6) * v)); },
    mel(n, a, d, v) { sonFlautaSK(n + 12, a, d * .92, .75 * v); } },
  /* LA FUGA: la huida de siempre con la marimba de setas doblando la melodía */
  fuga: { bus: 'mus', paso(s, A, t, v, I, put) { VERSION_SK.huida.paso(s, A, t, v, I, put); },
    mel(n, a, d, v, I) { VERSION_SK.huida.mel(n, a, d, v, I); sonMarimbaSK(n + 12, a, .45 * v); } },
  /* LA LUCHA (el puente): el tema de SKI en menor con metales con sordina, contrabajo picado en cada corchea, timbal y tambor */
  lucha: { bus: 'mus', paso(s, A, t, v, I, put) {
      put(t, a => sonContrabajoSK(A.r, a, .18, (s % 3 ? .55 : .9) * v, { pizz: true }));
      if (s === 0) put(t, a => { sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .7 * v); sonTamborSK(a, .5 * v); });
      if (s === 3) put(t, a => sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .45 * v));
      if (s === 5) put(t, a => sonMarcoSK(a, .3 * v, 'aro')); },
    mel(n, a, d, v) { sonMetalesSK([n - 12], a, Math.min(d * .8, .5), .7 * v, { mute: true, brillo: 2600 }); sonFagotSK(n - 24, a, d * .7, .5 * v, { stac: d < .3 }); } } });
/* ===================================================================== LOS SONIDOS ===================================================================== */
/* las esporas: un soplo blando y un brillo de chispas finas que caen (s: la semilla) */
function sonEsporasSK(at, dur = 1, v = 1, s = 0, dest) { const d = dest || sonBusSK('sfx'); noiseHit(at, .25, { type: 'bandpass', f: 1500, f2: 600, q: .8, vol: .05 * v, atk: .03, dest: d });
  const n = Math.round(4 + 5 * dur); for (let k = 0; k < n; k++) { const h = hsh(k + s * 17, 211), a = at + .05 + dur * Math.pow(k / n, 1.2) + .04 * h, f = 3800 + 3600 * hsh(k, s + 213); tone(f, a, .12 + .1 * h, .005 * v * (1 - .6 * k / n), 'sine', f * 1.01, d, .004); } }
/* el bote en el sombrero de una seta: la membrana (un «bum» blando), el muelle que sube y tiembla («boing») y un soplo de esporas; k: cuál bote */
function sonBoteSetaSK(at, v = 1, k = 0) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), f0 = 150 + 25 * k, du = .4 + .45 * v;
  os.type = 'triangle'; os.frequency.setValueAtTime(f0, at); os.frequency.exponentialRampToValueAtTime(f0 * 2.6, at + du * .3); os.frequency.exponentialRampToValueAtTime(f0 * 2, at + du);
  l.frequency.value = 11; lg.gain.setValueAtTime(f0 * .3, at); lg.gain.exponentialRampToValueAtTime(1, at + du); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.11 * v, at + .01); g.gain.exponentialRampToValueAtTime(.0005, at + du); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + du + .05); l.stop(at + du + .05);
  tone(95, at, .25, .28 * v, 'sine', 55, d, .003); noiseHit(at, .07, { type: 'lowpass', f: 500, vol: .14 * v, brown: true, dest: d }); sonEsporasSK(at + .02, .5 + .5 * v, .7 * v, k); }
/* ¡PLOF! en el musgo: un golpe sordo, el musgo que cede y un soplo de esporas */
function sonPlofSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); thump(at, .9 * v, 68); noiseHit(at, .22, { type: 'lowpass', f: 900, vol: .14 * v, brown: true, dest: d }); noiseHit(at + .02, .3, { type: 'bandpass', f: 700, q: .7, vol: .05 * v, atk: .05, dest: d }); sonEsporasSK(at + .05, .6, .5 * v, s + 5); }
/* un paso en el musgo (o.madera: en tablas o raíces, hueco; o.pan) */
function sonPasoMusgoSK(at, v = 1, o = {}) { const d = sonPanSK(sonBusSK('sfx'), o.pan || 0), h = hsh(o.s ?? 0, 401);
  noiseHit(at, .06, { type: 'lowpass', f: 700 + 500 * h, vol: .06 * v, brown: true, dest: d }); tone(100 + 30 * h, at, .06, .03 * v, 'sine', 70, d, .002); noiseHit(at + .01, .04, { type: 'bandpass', f: 1600 + 900 * h, q: 1.2, vol: .012 * v, dest: d });
  if (o.madera) { tone(230 + 80 * h, at, .1, .05 * v, 'triangle', 190, d, .002); noiseHit(at, .03, { type: 'bandpass', f: 900, q: 3, vol: .04 * v, dest: d }); } }
/* los aldeanos que salen: muchos pasitos (de t0 a t1, n pies, s semilla) */
function sonPisadasSK(at_, t0, t1, n = 3, v = .5, s = 0) { for (let j = 0; j < n; j++) for (let t = t0 + .07 * j, k = 0; t < t1; k++, t += .15 + .05 * hsh(j, 7)) { const kk = k; at_(t, a => sonPasoMusgoSK(a, v * (.6 + .4 * hsh(kk, j)), { s: kk + j * 31 + s, pan: (j - (n - 1) / 2) * .4 })); } }
/* los pájaros del bosque de día (por el ambiente: se agachan con él) */
function sonPajarosSK(at, v = 1, s = 0) { const d = AU.bA, n = 2 + Math.floor(3 * hsh(s, 71)), f0 = 2600 + 1600 * hsh(s, 73), p = (hsh(s, 75) - .5) * 1.4, dd = sonPanSK(d, p);
  for (let k = 0; k < n; k++) { const a = at + k * (.09 + .05 * hsh(s, 77)), f = f0 * (1 + .12 * hsh(k, s)); tone(f, a, .07, .01 * v, 'sine', f * 1.35, dd, .006); } }
/* el té: el chorro (la taza que se llena sube de tono), el gorgoteo y la taza que tintinea al final */
function sonTeSK(at, dur = 1.8, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 5; bp.frequency.setValueAtTime(700, at); bp.frequency.exponentialRampToValueAtTime(2300, at + dur); l.frequency.value = 13; lg.gain.value = .35; am.gain.value = .65; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + .1); g.gain.setValueAtTime(.12 * v, at + dur - .15); g.gain.linearRampToValueAtTime(0, at + dur); s.connect(bp); bp.connect(am); am.connect(g); g.connect(d); s.start(at, hsh(at, 9) * 2); l.start(at); s.stop(at + dur + .05); l.stop(at + dur + .05);
  sonTazaSK(at + dur + .1, .7 * v, 3); }
/* la taza de porcelana: tres parciales cortos */
function sonTazaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), k = 1 + .08 * (hsh(s, 61) - .5); [[2900, 1, .35], [4150, .6, .25], [6300, .3, .15]].forEach(([f, a, du]) => tone(f * k, at, du, .02 * v * a, 'sine', f * k * .998, d, .001)); noiseHit(at, .01, { type: 'highpass', f: 4000, vol: .03 * v, dest: d }); }
/* la pluma: trazos rasposos (más finos y más rápidos que un lápiz) y, si firma, la rúbrica que sube y el punto */
function sonPlumaSK(at, dur, v = 1, rubrica = true, s = 0) { const d = sonBusSK('sfx'); let t = at, k = 0;
  while (t < at + dur - .12) { const h = hsh(k + s * 11, 501), du = .05 + .1 * h; sonRuidoSK(t, du, { type: 'bandpass', f: 4200 + 2200 * hsh(k, 503 + s), f2: 3600 + 1500 * h, q: 2.2, vol: .035 * v, vol2: .02 * v, atk: .008, rel: .02, dest: d }); t += du + .02 + .05 * hsh(k, 507); k++; }
  if (rubrica) { noiseHit(at + dur - .1, .18, { type: 'bandpass', f: 2500, f2: 6000, q: 2, vol: .04 * v, atk: .1, dest: d }); noiseHit(at + dur + .1, .012, { type: 'bandpass', f: 2600, q: 2, vol: .05 * v, dest: d }); } }
/* la cinta de medir: sale con su carraca y vuelve de golpe (¡clac!) */
function sonCintaSK(at, v = 1, sale = .7) { const ac = AU.ac, d = sonBusSK('sfx'), s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(2200, at); bp.frequency.linearRampToValueAtTime(3200, at + sale); l.type = 'square'; l.frequency.setValueAtTime(30, at); l.frequency.linearRampToValueAtTime(48, at + sale); lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .05); g.gain.setValueAtTime(.06 * v, at + sale - .05); g.gain.linearRampToValueAtTime(0, at + sale); s.connect(bp); bp.connect(am); am.connect(g); g.connect(d); s.start(at, 1); l.start(at); s.stop(at + sale + .05); l.stop(at + sale + .05);
  const r = at + sale + .35; noiseHit(r, .12, { type: 'bandpass', f: 1500, f2: 4500, q: 1.5, vol: .05 * v, atk: .08, dest: d }); noiseHit(r + .12, .015, { type: 'highpass', f: 3000, vol: .08 * v, dest: d }); tone(1400, r + .12, .05, .03 * v, 'triangle', 1100, d, .001); }
/* la guirnalda de hongos: un roce y los hongos que chocan blanditos */
function sonGuirnaldaSK(at, v = 1) { const d = sonBusSK('sfx'); cloth(at, .4, .5 * v); for (let k = 0; k < 5; k++) tone(500 + 300 * hsh(k, 91), at + .1 + k * .05, .06, .015 * v, 'sine', 380, d, .002); }
/* la olla enorme: borbotones graves que suben y el hervor */
function sonOllaSK(at, dur, v = 1) { const d = sonBusSK('sfx'); sonRuidoSK(at, dur, { type: 'lowpass', f: 380, brown: true, vol: .05 * v, atk: .5, rel: .6, dest: d });
  for (let t = at + .1, k = 0; t < at + dur - .2; k++) { const h = hsh(k, 601), f = 110 + 170 * h; tone(f, t, .1 + .08 * h, .05 * v, 'sine', f * 2.1, d, .01); t += .09 + .22 * hsh(k, 603); } }
/* las risitas de los aldeanos: «ji, ji, ji» en tres voces que se pisan */
function sonRisitasSK(at, v = 1, voces = 3) { const d = sonBusSK('sfx'); for (let j = 0; j < voces; j++) { const f0 = 900 + 350 * hsh(j, 31), a0 = at + j * .13 + .05 * hsh(j, 33), n = 3 + (j % 2);
  for (let k = 0; k < n; k++) { const a = a0 + k * (.11 + .02 * j), f = f0 * (1 - .04 * k); tone(f, a, .07, .016 * v, 'triangle', f * .82, sonPanSK(d, (j - 1) * .5), .004); } } }
/* la palmada de la Seta Mayor */
function sonPalmadaSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .05, { type: 'bandpass', f: 1100, q: 1, vol: .22 * v, dest: d }); noiseHit(at, .03, { type: 'highpass', f: 2500, vol: .1 * v, dest: d }); noiseHit(at + .012, .04, { type: 'bandpass', f: 1500, q: 1.4, vol: .1 * v, dest: d }); }
/* la trampilla: se abre (bisagras que chirrían y madera) o se cierra de golpe */
function sonTrampillaSK(at, v = 1, cierra = false) { const d = sonBusSK('sfxSala');
  if (cierra) { thump(at, 1.1 * v, 80); noiseHit(at, .2, { type: 'bandpass', f: 420, q: 1.2, vol: .2 * v, dest: d }); for (let k = 0; k < 4; k++) noiseHit(at + .05 + k * .05, .02, { type: 'bandpass', f: 1600 + 800 * hsh(k, 7), q: 3, vol: .04 * v * (1 - k * .2), dest: d }); return; }
  creak(at, .9 * v); creak(at + .35, .7 * v); tone(700, at + .1, .5, .01 * v, 'sawtooth', 1050, d, .1); noiseHit(at + .7, .08, { type: 'bandpass', f: 500, q: 1.5, vol: .1 * v, dest: d }); }
/* LA TAPA DE PLIEGO: se abre (bisagra de latón que chirría un poco) o se cierra de golpe (madera, dientes y herrajes que tintinean) */
function sonTapaSK(at, v = 1, golpe = false) { const d = sonBusSK('sfx');
  if (golpe) { thump(at, .8 * v, 120); noiseHit(at, .04, { type: 'bandpass', f: 900, q: 2, vol: .16 * v, dest: d }); tone(380, at, .08, .05 * v, 'triangle', 300, d, .001);
    for (let k = 0; k < 4; k++) tone(3000 + 2200 * hsh(k, 17), at + .02 + k * .03, .14, .008 * v, 'sine', null, d, .001); return; }
  const ac = AU.ac, os = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); os.type = 'sawtooth'; os.frequency.setValueAtTime(260, at); os.frequency.linearRampToValueAtTime(360, at + .35); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .05); g.gain.setTargetAtTime(0, at + .3, .06); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + .6); noiseHit(at + .38, .03, { type: 'bandpass', f: 700, q: 2, vol: .05 * v, dest: d }); }
/* LA CADENA: n eslabones que tintinean (o.arrastra: el roce por el suelo); el eslabón que se abre solo: sonEslabonSK */
function sonCadenaSK(at, v = 1, n = 4, s = 0) { const d = sonBusSK('sfx'); for (let k = 0; k < n; k++) { const h = hsh(k + s * 7, 701), a = at + k * (.05 + .07 * h), kk = 1 + .1 * (hsh(k, s + 703) - .5);
  noiseHit(a, .015, { type: 'highpass', f: 3500, vol: .05 * v, dest: d }); [[2250, 1, .18], [3420, .6, .12], [5100, .3, .08]].forEach(([f, x, du]) => tone(f * kk, a, du, .012 * v * x, 'sine', null, d, .001)); } }
function sonEslabonSK(at, v = 1) { const d = sonBusSK('sfx'); [[3100, 1, .6], [4700, .5, .4], [6900, .25, .25]].forEach(([f, x, du]) => tone(f, at, du, .02 * v * x, 'sine', f * .998, d, .001)); noiseHit(at, .01, { type: 'highpass', f: 4000, vol: .05 * v, dest: d }); sonCadenaSK(at + .25, .7 * v, 3, 9); }
/* Brusca se come un contrato: el papel que se arruga, el masticar y el trago */
function sonComeSK(at, dur = 1.4, v = 1) { const d = sonBusSK('sfx');
  for (let t = at, k = 0; t < at + dur * .55; k++) { noiseHit(t, .03, { type: 'bandpass', f: 2500 + 3000 * hsh(k, 801), q: 1.6, vol: .04 * v * (1 - .5 * (t - at) / dur), dest: d }); t += .025 + .05 * hsh(k, 803); }
  for (let t = at + .2, k = 0; t < at + dur - .25; k++, t += .2) sonMasticaSK(t, 1.1 * v, k + 40);
  const g = at + dur - .1; tone(320, g, .18, .05 * v, 'sine', 120, d, .01); thump(g + .1, .35 * v, 110); }
/* el desenvaine: el acero que roza la vaina y se queda sonando */
function sonDesenvainaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .38, { type: 'bandpass', f: 2400, f2: 5200, q: 2.5, vol: .06 * v, atk: .3, dest: d }); [[2730, .8, 1.1], [3980, .5, .8], [5230, .3, .5]].forEach(([f, a, du]) => tone(f, at + .36, du, .014 * v * a, 'sine', f * .998, d, .002)); }
/* EL BASTÓN DEL HONGO: 'toc' (madera contra acero), 'tic' (el desvío fino), 'tonc' (de través: a SKI le vibran los brazos), 'plonc' (en la cabeza),
   'engancha' (el pie: roce, aire y al suelo), 'frente' (el toque en la frente) */
function sonBastonSK(at, v = 1, tipo = 'toc') { const d = sonBusSK('sfx'), ac = AU.ac;
  const madera = (f, k) => { tone(f, at, .12, .09 * v * k, 'triangle', f * .8, d, .001); noiseHit(at, .03, { type: 'bandpass', f: f * 3, q: 2, vol: .08 * v * k, dest: d }); };
  if (tipo === 'tic') { madera(1500, .5); tone(4100, at, .2, .012 * v, 'sine', null, d, .001); whoosh(at + .05, .2, .25 * v, 900, 2600); return; }
  if (tipo === 'tonc') { madera(420, 1.2); sonEspadaSK(at, .8 * v, 31); sonVibraSK(at, v); return; }
  if (tipo === 'plonc') { tone(260, at, .3, .12 * v, 'triangle', 210, d, .002); tone(780, at, .12, .03 * v, 'sine', 600, d, .002); noiseHit(at, .04, { type: 'bandpass', f: 900, q: 2, vol: .1 * v, dest: d }); sonEstrellasSK(at + .2, .8 * v, 2); return; }
  if (tipo === 'engancha') { madera(650, .6); noiseHit(at + .04, .25, { type: 'bandpass', f: 1200, f2: 500, q: 1, vol: .06 * v, dest: d }); tone(1300, at + .05, .35, .016 * v, 'sine', 500, d, .01); sonPlofSK(at + .4, .8 * v, 3); return; }
  if (tipo === 'frente') { tone(1100, at, .08, .05 * v, 'triangle', 900, d, .001); noiseHit(at, .02, { type: 'bandpass', f: 2500, q: 2, vol: .05 * v, dest: d }); return; }
  madera(800, 1); [[1870, .6, .5], [2730, .4, .35]].forEach(([f, a, du]) => tone(f, at, du, .02 * v * a, 'sine', f * .997, d, .001)); }
/* a SKI le vibran los brazos: el «bwoiiing» de la hoja (triángulo con un vibrato que se apaga) */
function sonVibraSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'triangle'; os.frequency.value = 210; l.frequency.value = 14;
  lg.gain.setValueAtTime(35, at); lg.gain.exponentialRampToValueAtTime(2, at + 1.3); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .03); g.gain.exponentialRampToValueAtTime(.0005, at + 1.3); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + 1.4); l.stop(at + 1.4); }
/* las agujas de punto (dos tonos que se alternan) y la mecedora que cruje */
function sonAgujasSK(at_, t0, t1, v = 1) { for (let t = t0, k = 0; t < t1; k++) { const kk = k; at_(t, a => { const d = sonBusSK('sfxSala'), f = kk % 2 ? 2650 : 3150; tone(f, a, .03, .01 * v, 'triangle', null, d, .001); noiseHit(a, .01, { type: 'highpass', f: 5000, vol: .008 * v, dest: d }); });
  t += .19 + .07 * hsh(k, 11) + (k % 14 === 13 ? .9 : 0); } }
function sonMecedoraSK(at, v = 1, s = 0) { const ac = AU.ac, d = sonBusSK('sfxSala'), os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), f = 55 + 10 * hsh(s, 3);
  os.type = 'sawtooth'; os.frequency.setValueAtTime(f, at); os.frequency.linearRampToValueAtTime(f * 1.4, at + .35); bp.type = 'bandpass'; bp.frequency.value = 650 + 200 * hsh(s, 5); bp.Q.value = 7;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.035 * v, at + .08); g.gain.setTargetAtTime(0, at + .3, .07); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + .6); }
/* LAS SETAS QUE SE ENCIENDEN: un «fuuum» que se abre y su nota de cristal */
function sonEnciendeSK(at, n, v = 1) { const d = sonBusSK('sala'); noiseHit(at, .4, { type: 'bandpass', f: 400, f2: 1600, q: 1.5, vol: .025 * v, atk: .25, dest: d }); sonCampanaSK(n, at + .2, .55 * v, d); tone(NT(n) / 2, at + .2, 1.6, .006 * v, 'sine', null, d, .3); }
/* las antorchas de luciérnaga: un zumbido de alas (dos senos con trémolo rápido) y chispas */
function sonLuciernagasSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), g = ac.createGain(), fin = at + dur + .1; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.02 * v, at + .8); g.gain.setValueAtTime(.02 * v, at + dur - .8); g.gain.linearRampToValueAtTime(0, at + dur); g.connect(d);
  for (const [f, r] of [[190, 37], [236, 31], [300, 43]]) { const os = ac.createOscillator(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'triangle'; os.frequency.value = f; l.frequency.value = r; lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); os.connect(am); am.connect(g); os.start(at); l.start(at); os.stop(fin); l.stop(fin); }
  for (let t = at + .3, k = 0; t < at + dur - .3; k++) { const f = 4000 + 3000 * hsh(k, 21); tone(f, t, .06, .004 * v, 'sine', f * 1.1, d, .002); t += .2 + .5 * hsh(k, 23); } }
/* LAS REDES DE MICELIO: el lanzamiento, el «fuap» al caer encima y el estirón pegajoso; y cortarlas: tres tajos y las fibras que saltan */
function sonRedSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'); whoosh(at, .45, .6 * v, 300, 1300); noiseHit(at + .45, .15, { type: 'bandpass', f: 650, q: 1.2, vol: .12 * v, dest: d });
  const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), a = at + .55; os.type = 'sawtooth'; os.frequency.setValueAtTime(95, a); os.frequency.linearRampToValueAtTime(60, a + .6); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 6;
  g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.05 * v, a + .1); g.gain.setTargetAtTime(0, a + .5, .08); os.connect(bp); bp.connect(g); g.connect(d); os.start(a); os.stop(a + .9); cloth(a, .6, .7 * v); }
function sonCortaRedSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); whoosh(at - .08, .12, .45 * v, 900, 3200); for (let k = 0; k < 4; k++) noiseHit(at + k * .02, .02, { type: 'bandpass', f: 2600 + 1500 * hsh(k, s + 11), q: 3, vol: .05 * v, dest: d }); tone(620, at, .12, .02 * v, 'triangle', 420, d, .002); }
/* EL CUCHARÓN BUMERÁN: el giro (ruido con trémolo de rotación) que se va hacia un lado, se aleja, vuelve; y el ¡BONC! de olla en la cabeza */
function sonCucharonSK(at, dur, v = 1) { const ac = AU.ac, s = ac.createBufferSource(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), pn = ac.createStereoPanner(), fin = at + dur + .05;
  s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.setValueAtTime(1100, at); bp.frequency.linearRampToValueAtTime(650, at + dur * .5); bp.frequency.linearRampToValueAtTime(1400, at + dur);
  l.frequency.setValueAtTime(15, at); l.frequency.linearRampToValueAtTime(11, at + dur * .5); l.frequency.linearRampToValueAtTime(17, at + dur); lg.gain.value = .48; am.gain.value = .52; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.1 * v, at + .15); g.gain.linearRampToValueAtTime(.025 * v, at + dur * .5); g.gain.linearRampToValueAtTime(.14 * v, at + dur); g.gain.linearRampToValueAtTime(0, at + dur + .04);
  pn.pan.setValueAtTime(0, at); pn.pan.linearRampToValueAtTime(.85, at + dur * .45); pn.pan.linearRampToValueAtTime(-.2, at + dur);
  s.connect(bp); bp.connect(am); am.connect(g); g.connect(pn); pn.connect(sonBusSK('sfx')); s.start(at, .5); l.start(at); s.stop(fin); l.stop(fin); }
function sonBoncSK(at, v = 1) { const d = sonBusSK('sfx'); [[520, 1, .45], [1310, .55, .3], [2380, .3, .2], [3700, .15, .12]].forEach(([f, a, du]) => tone(f, at, du, .06 * v * a, 'triangle', f * .985, d, .001)); thump(at, .6 * v, 120); noiseHit(at, .03, { type: 'highpass', f: 2500, vol: .1 * v, dest: d }); sonEstrellasSK(at + .25, v, 2); }
/* las lanzas de las amanitas: el aire de la acometida y, si para, el choque de asta y punta */
function sonLanzaSK(at, v = 1, choca = false, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan); noiseHit(at, .22, { type: 'bandpass', f: 600, f2: 2400, q: 1.2, vol: .09 * v, atk: .14, dest: d });
  if (choca) { tone(700, at + .2, .12, .07 * v, 'triangle', 560, d, .001); sonEspadaSK(at + .2, .7 * v, 41, pan); } }
/* LAS RAÍCES: crujen (fibras que se rompen cada vez más seguidas y gemidos de madera) y se cortan (¡CRAC! y el latigazo) */
function sonRaizCrujeSK(at, dur, v = 1) { const d = sonBusSK('sfx'); for (let t = at, k = 0; t < at + dur; k++) { const u = (t - at) / dur, h = hsh(k, 901); noiseHit(t, .03, { type: 'bandpass', f: 1000 + 2400 * h, q: 2.5, vol: (.03 + .06 * u) * v, dest: d }); if (h > .75) creak(t, .5 * v); t += .3 * (1 - u * .8) * (.5 + h); } }
function sonRaizCortaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .05, { type: 'highpass', f: 1800, vol: .18 * v, dest: d }); tone(190, at, .3, .14 * v, 'triangle', 70, d, .002); noiseHit(at, .2, { type: 'lowpass', f: 1200, vol: .12 * v, brown: true, dest: d }); whoosh(at + .05, .3, .4 * v, 1800, 500); }
/* el puente que se descuelga: el gemido largo, el aire hacia abajo y el golpe contra la pared del barranco */
function sonPuenteCaeSK(at, v = 1) { const d = sonBusSK('sfxSala'); creak(at, 1.2 * v); creak(at + .3, v); noiseHit(at + .2, 1.2, { type: 'bandpass', f: 1500, f2: 250, q: .8, vol: .1 * v, atk: .5, dest: d });
  thump(at + 1.4, 1.3 * v, 60); noiseHit(at + 1.4, .4, { type: 'lowpass', f: 800, vol: .2 * v, brown: true, dest: d }); for (let k = 0; k < 6; k++) noiseHit(at + 1.45 + k * .07, .04, { type: 'bandpass', f: 600 + 900 * hsh(k, 13), q: 2, vol: .05 * v, dest: d }); }
/* una amanita que cae (el silbato que baja) y rebota en las esporas (un «buoing» blando y una nube) */
function sonCaeSilbaSK(at, dur, v = 1, pan = 0) { tone(1400, at, dur, .016 * v, 'sine', 380, sonPanSK(sonBusSK('sfx'), pan), .02); }
function sonReboteEsporasSK(at, v = 1, s = 0, pan = 0) { const ac = AU.ac, d = sonPanSK(sonBusSK('sfx'), pan), os = ac.createOscillator(), g = ac.createGain(), f = 110 + 30 * hsh(s, 3);
  os.type = 'sine'; os.frequency.setValueAtTime(f, at); os.frequency.exponentialRampToValueAtTime(f * 2.4, at + .18); os.frequency.exponentialRampToValueAtTime(f * 1.7, at + .5);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + .02); g.gain.exponentialRampToValueAtTime(.0005, at + .55); os.connect(g); g.connect(d); os.start(at); os.stop(at + .6);
  noiseHit(at, .4, { type: 'lowpass', f: 1300, vol: .1 * v, brown: true, atk: .03, dest: d }); sonEsporasSK(at + .05, .8, .8 * v, s + 50, d); }
/* resbalar por el sombrero: un chirrido de goma que baja y el roce */
function sonDeslizaSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  os.type = 'sine'; os.frequency.setValueAtTime(700, at); os.frequency.exponentialRampToValueAtTime(260, at + dur); l.frequency.value = 7; lg.gain.value = 25; l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.02 * v, at + .1); g.gain.linearRampToValueAtTime(0, at + dur); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + dur + .05); l.stop(at + dur + .05);
  sonRuidoSK(at, dur, { type: 'bandpass', f: 900, q: .9, vol: .03 * v, atk: .1, rel: .2, dest: d }); }
/* EL DESIERTO DEL CAPÍTULO 3: el viento con arena y algo enorme que nada debajo (un gemido muy grave que sube y baja) */
function sonDesiertoSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala');
  sonRuidoSK(at, dur, { type: 'bandpass', f: 600, f2: 900, q: .7, vol: .05 * v, vol2: .07 * v, atk: .4, rel: .8, dest: d }); sonRuidoSK(at, dur, { type: 'highpass', f: 4500, vol: .012 * v, atk: .5, rel: .8, dest: d });
  const os = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), a = at + .6, du = Math.max(1, dur - .6); os.type = 'sawtooth'; os.frequency.setValueAtTime(52, a); os.frequency.linearRampToValueAtTime(68, a + du * .45); os.frequency.linearRampToValueAtTime(44, a + du);
  lp.type = 'lowpass'; lp.frequency.value = 260; lp.Q.value = 2; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.12 * v, a + du * .4); g.gain.linearRampToValueAtTime(0, a + du); os.connect(lp); lp.connect(g); g.connect(d); os.start(a); os.stop(a + du + .05);
  tone(36, a, du, .25 * v, 'sine', 31, d, du * .4); sonRuidoSK(a + du * .3, du * .5, { type: 'lowpass', f: 300, brown: true, vol: .05 * v, atk: .4, rel: .4, dest: d }); }
/* LA PELEA (la que dibujen D1 y D2): cada golpe por su tipo, los movimientos de SKI y los parones. Tipos: los del bastón (toc, tic, tonc, plonc,
   engancha, frente), metal/parada (acero contra acero), lanza, madera, golpe (cuerpo), suelo/culo (al musgo), red, cucharon, esporas; lo demás, un golpe sordo */
function sonLuchaSK(E, at, X) { const Mv = X.movs || {};
  for (const g of X.golpes || []) { const t = g[0], ti = String(g[1] || ''), f = g[2] ?? .5, v = .7 + f, tx = typeof g[3] === 'string' ? g[3].replace(/[¡!]/g, '').toLowerCase() : '';
    const bas = { toc: 'toc', tic: 'tic', tonc: 'tonc', plonc: 'plonc', clac: 'engancha' }[tx];
    if (/^(toc|tic|tonc|plonc|engancha|frente)$/.test(ti)) at(t, a => sonBastonSK(a, v, ti));
    else if (ti === 'madera' && bas) at(t, a => sonBastonSK(a, v, bas));
    else if (ti === 'golpe' && tx === 'toc') at(t, a => sonBastonSK(a, v, 'frente'));
    else if (/baston/.test(ti)) at(t, a => sonBastonSK(a, v, 'toc'));
    else if (/metal|parada|clang/.test(ti)) at(t, a => sonParadaSK(a, v));
    else if (/lanza/.test(ti)) at(t, a => sonLanzaSK(a - .2, v, true));
    else if (/madera/.test(ti)) at(t, a => sonBastonSK(a, v, 'toc'));
    else if (/culo|suelo|musgo/.test(ti)) at(t, a => { sonPlofSK(a, v, (t * 7) | 0); if (/culo/.test(ti)) sonEstrellasSK(a + .18, 1, 2); });
    else if (/red/.test(ti)) at(t, a => sonRedSK(a, v));
    else if (/cuchar|bonc/.test(ti)) at(t, a => sonBoncSK(a, v));
    else if (/espora|rebota/.test(ti)) at(t, a => sonReboteEsporasSK(a, v, (t * 3) | 0));
    else if (/golpe|recibe/.test(ti)) at(t, a => { thump(a, .6 + f, 100); noiseHit(a, .05, { type: 'bandpass', f: 1500, q: 1, vol: .15 * v }); cloth(a, .25, .7); });
    else at(t, a => thump(a, v, 90)); }
  const aire = (t, du, v, f0, f1) => { if (t != null) at(t, a => whoosh(a, du, v, f0, f1)); };
  aire(Mv.tajo, .25, .6, 500, 2600); aire(Mv.tajoH, .3, .7, 500, 2800); aire(Mv.estocada, .18, .55, 800, 3000); aire(Mv.tajoArriba, .25, .7, 600, 3400); aire(Mv.parada, .12, .4, 700, 2200); aire(Mv.contra, .1, .6, 900, 3200);
  for (const k of ['esquiva', 'esquiva2']) if (Mv[k] != null) at(Mv[k], a => { cloth(a, .25, .8); whoosh(a, .2, .3, 300, 1000); });
  for (const k of ['rodar', 'rueda']) if (Mv[k] != null) at(Mv[k], a => { cloth(a, .5, .9); for (let j = 0; j < 3; j++) sonPasoMusgoSK(a + .08 + j * .15, .8, { s: 50 + j }); });
  if (Mv.resbala != null) at(Mv.resbala, a => sonRuidoSK(a, .45, { type: 'bandpass', f: 1100, f2: 500, q: 1, vol: .05, atk: .02, rel: .2, dest: sonBusSK('sfx') }));
  if (Mv.tropiezo != null) at(Mv.tropiezo, a => tone(1500, a, .32, .016, 'sine', 520, sonBusSK('sfx'), .01));
  if (Mv.recibe != null) at(Mv.recibe, a => { thump(a, .7, 100); cloth(a, .3, .6); });
  if (Mv.vibra != null && !(X.golpes || []).some(g => Math.abs(g[0] - Mv.vibra) < .35 && /tonc/i.test(g[1] + ' ' + (g[3] || '')))) at(Mv.vibra, a => sonVibraSK(a, .7));   /* los brazos que vibran (si el ¡TONC! no lo trae ya) */
  if (Mv.espadaAtascada != null) at(Mv.espadaAtascada, a => { tone(240, a, .15, .08, 'triangle', 180, sonBusSK('sfx'), .001); creak(a + .1, .6); });
  sonParonesSK(at, X.parones, X.silencioParon ?? .14); }
/* los golpes de una lista que NO caen (±0,06 s) en ninguno de esos instantes (los que ya suenan con su sonido propio) */
function sonQuitaSK(golpes, ts) { const T = ts.flat().filter(x => typeof x === 'number'); return (golpes || []).filter(g => !T.some(x => Math.abs(g[0] - x) < .06)); }
/* ===================================================================== LOS TIEMPOS (SON_SK) =====================================================================
   Por escena, con su nombre (SON_SK.SKATE…), para que lo lean 50_aldea.js (aldSonSK) y 60_huida.js. Lo que dibujan D1 y D2 manda (aldTiemposSK,
   huiTiemposSK, con guarda); si no lo publican, los de reserva, sacados de las marcas de 07_dialogos.js. */
const SON_SK = (() => { const A = SKATE, L = SKALD, M = SKMAY, T = SKTRO, N = SKNOC, S = SKSOT, C = SKCEN, H = SKHUI, P = SKPUE, Q = SKQUE, Z = SKSAL2, F = SKFIN;
  const cada = (t0, t1, p, f = (t, k) => t) => { const o = []; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
  let D1 = {}, D2 = {}; try { if (typeof aldTiemposSK === 'function') D1 = aldTiemposSK() || {}; } catch (e) { D1 = {}; } try { if (typeof huiTiemposSK === 'function') D2 = huiTiemposSK() || {}; } catch (e) { D2 = {}; }
  const dA = D1.SKATE || {}, dL = D1.SKALD || {}, dM = D1.SKMAY || {}, dT = D1.SKTRO || {}, dN = D1.SKNOC || {}, dS = D1.SKSOT || {};
  const dC = D2.SKCEN || {}, dH = D2.SKHUI || {}, dP = D2.SKPUE || {}, dQ = D2.SKQUE || {}, dZ = D2.SKSAL2 || {}, dF = D2.SKFIN || {};
  const no = x => x == null || (Array.isArray(x) && !x.length), de = (o, k, def) => no(o[k]) ? def : o[k];
  /* los botes y el ¡plof!; Brusca masca (sin pisar las líneas de Grímr) */
  const botes = de(dA, 'botes', [A.bote1, A.bote2, A.bote3]), brusca = de(dA, 'brusca', A.brusca), musgo = de(dA, 'musgo', A.musgo);
  const grimr = DLG.filter(d => d.who === 'grimr'), libre = t => !DLG.some(d => t > d.t - .35 && t < d.t + (d.tw ?? d.txt.length / 12) + .35);
  /* el combate cómico del tronco y el del puente (los de reserva: seis golpes que no se repiten; en el puente, lanzas y una parada) */
  const tc = T.combate, troGolpes = [[tc + 1.0, 'toc', .5], [tc + 2.4, 'tic', .4], [tc + 3.8, 'tonc', .8], [tc + 5.4, 'plonc', .6], [tc + 7.0, 'engancha', .6], [tc + 8.4, 'frente', .4]];
  const troCulo = de(dT, 'culo', T.culo);
  const pc = P.combate, pueGolpes = [[pc + 1.2, 'lanza', .5], [pc + 2.6, 'lanza', .4], [pc + 4.3, 'golpe', .5], [pc + 6.0, 'lanza', .6], [pc + 7.9, 'lanza', .5]];
  const parada = de(dP, 'parada', P.parada), contra = de(dP, 'contra', parada + .32);
  const hombro = de(dH, 'hombro', H.hombro + .2), ay = de(dH, 'ay', H.ay - .05);
  const huiB = (hombro - .2 - H.corre) / 35, fin2 = (H.END - .7 - (H.arte - .05)) / 6;
  return {
    /* dónde estamos (decide los lechos y el agache): [desde, nombre] */
    lugares: [[0, 'negro'], [SKINT.A, 'intro'], [A.tunel, 'tunel'], [A.esporas, 'bosque'], [L.A, 'aldea'], [M.casa, 'casa'], [T.A, 'camino'], [T.entra, 'tronco'], [N.A, 'atardecer'], [S.A, 'aldeaNoche'],
      [S.sotano, 'sotano'], [SKCEN.A, 'cena'], [H.A, 'aldeaNoche'], [P.A, 'barranco'], [Z.A, 'bosqueNoche'], [Z.cae, 'nada'], [Z.almacen, 'almacen'], [Z.cae2, 'nada'], [Z.desierto, 'desierto'], [F.A, 'fin']],
    /* LOS SILENCIOS DE COMEDIA: [desde, hasta, cuánto ambiente queda]; la música se calla del todo */
    mudos: [[A.silencio_seta, A.normal - .05, .6], [M.senotaE + .1, M.problema - .1, .8], [T.miran, T.otro - .1, .8], [S.cenaE + .05, S.dequien - .05, .8],
      [C.rapidoE + .05, C.arranca - .02, 1], [hombro + .05, H.arte - .15, .6]],
    /* agaches especiales (la música que tiene que oírse un poco debajo de la voz): [desde, hasta, nivel] */
    agacheEsp: [[M.lengua, M.cierra, .4], [T.combate, troCulo, .5], [H.A, H.END, .4]],
    eterFases: ETER_FASES_SK, grimr: grimr.map(d => d.t),
    SKATE: { tunel: [A.tunel, de(dA, 'esporas', A.esporas)], esporas: de(dA, 'esporas', A.esporas), silbido: [de(dA, 'silbido', A.cae - .9), botes[0]], cae: A.cae, botes,
      fuerzas: de(dA, 'botesFuerza', [1, .7, .45]), musgo, brusca, bruscaSilbido: de(dA, 'bruscaSilbido', brusca - .7),
      mascar: cada(brusca + .6, A.levanta, .45).filter(libre), levanta: A.levanta, vista: A.mira_bosque, arrodilla: de(dA, 'seArrodilla', A.seta_chica + .5),
      pastoral: { t0: A.mira_bosque, compas: (A.silencio_seta - A.mira_bosque) / 8 }, pff: de(dA, 'pff', A.silencio_seta + 1.0), remate: A.normalE + .15, ojos: de(dA, 'ojosSeta', A.normalE + 1.0),
      pajaros: cada(A.esporas + 2, A.END, 2.3, (t, k) => t + 1.4 * hsh(k, 3)) },
    SKALD: { tema1: { t0: L.sendero, compas: (L.todavia - L.sendero) / 22 }, tema2: { t0: L.visita, compas: (L.acenar - L.visita) / 16 }, cartel: de(dL, 'cartel', L.cartel) + 1.0,
      puertas: de(dL, 'puertas', L.salen), sombreros: de(dL, 'sombreros', L.salen + .4), salen: [L.salen, L.salen + 2.2], guirnalda: de(dL, 'guirnalda', L.guirnalda + .35),
      cinta: de(dL, 'cinta', [L.mide + .4, L.mide + 1.2]), todavia: L.todavia, olla: [de(dL, 'olla', L.olla), L.libro - .2],
      firma: de(dL, 'firmaLibro', L.firme + 1.0), acenar: L.acenar, risitas: de(dL, 'risitas', L.risitas), humor: L.humor, pajaros: cada(L.A + 1, L.acenar, 2.6, (t, k) => t + 1.5 * hsh(k, 5)) },
    SKMAY: { entra: de(dM, 'entra', M.casa), te: de(dM, 'te', [M.coma + .3, M.coma + 2.3]), tazas: [M.huesosE + .3, M.problema - .4], casa: { t0: M.casa, compas: 1.75 }, senota: M.senota,
      problema: { t0: M.problema, compas: (M.palmada - M.problema) / 12 }, palmada: de(dM, 'palmada', M.palmada), trampilla: de(dM, 'trampilla', M.trampilla),
      sale: de(dM, 'pliegoSale', M.trampilla + .7), aterriza: de(dM, 'pliegoAterriza', M.trampilla + 1.25), tapa: de(dM, 'lengua', M.lengua) - .45, lengua: de(dM, 'lengua', M.lengua),
      escribe: de(dM, 'escribe', M.contrato), pliego: { t0: M.lengua, compas: (M.noleido - M.lengua) / 8 }, firmas: de(dM, 'firmas', [M.firma1, M.firma2, M.firma3, M.firma4]),
      salta: de(dM, 'pliegoSalta', M.cierra - .2), cierra: de(dM, 'trampillaGolpe', M.cierra + .8) },
    SKTRO: { pasos: cada(T.camino, T.desenvaina - .2, .4), desenvaina: de(dT, 'desenvaina', T.desenvaina + .15), entra: de(dT, 'grito', T.entra + .05), dentro: de(dT, 'puerta', T.dentro), miran: T.miran,
      hongo: { t0: T.otro - .3, compas: 2.4, hasta: troCulo }, combate: { t0: T.combate, compas: (troCulo - T.combate) / 10 }, golpes: de(dT, 'golpes', troGolpes), parones: de(dT, 'parones', []),
      movs: de(dT, 'movs', {}), quites: de(dT, 'hongo', []).filter(h => h[1] !== 'teje'), culo: troCulo,
      hongo2: { t0: T.firmado - .2, compas: (T.catorce - T.firmado + .2) / 15 }, ovillos: T.mira_ovillos, catorce: T.catorce, pajaros: cada(T.A + .5, T.entra, 2.2) },
    SKNOC: { encienden: [0, .45, .85, 1.2, 1.5, 1.78, 2.03, 2.25].map((x, i) => [de(dN, 'encienden', N.encienden) + x, [74, 76, 79, 81, 83, 86, 88, 91][i]]),
      nocturna: { t0: N.encienden + 2.8, compas: (N.bajan - N.encienden - 2.8) / 16 }, brusca: N.brusca, levanta: de(dN, 'levanta', N.vamos + .6),
      salta: de(dN, 'salta', N.bajan + .2), aterriza: de(dN, 'aterriza', N.bajan + 1.25), bruscaAterriza: de(dN, 'bruscaAterriza', N.bajan + 1.6) },
    SKSOT: { puerta: de(dS, 'puerta', S.sotano - .4), cuela: [S.cuela, S.sotano], trampilla: de(dS, 'trampilla', S.sotano - .2), escalera: de(dS, 'escalera', [S.sotano + .3, S.sotano + 2.6]), peldanos: de(dS, 'peldanos', null), peldanosBrusca: de(dS, 'peldanosBrusca', null),
      cadena: cada(S.pliego + .3, S.clausula, 1.1), pluma: [S.pliego, S.clausula - .2], cena: S.cenaE + .05,
      preciosa: S.preciosaE + .05, come: de(dS, 'come', S.come), nam: de(dS, 'nam', S.come + .5), margenes: { t0: S.margenes, compas: (S.salir - S.margenes) / 5 }, alivio: S.loquequieras,
      tajo: de(dS, 'tajo', S.cadena - .27), golpe: de(dS, 'cadenaGolpe', S.cadena), parones: de(dS, 'parones', [[S.cadena, .22]]), vibra: de(dS, 'vibra', S.cadena + .22), eslabon: de(dS, 'cadenaRota', S.cadena + 1.8) },
    SKCEN: { trampilla: de(dC, 'trampilla', C.trampilla + .1), antorchas: [C.antorchas, C.END], torcida: { t0: C.antorchas, compas: (C.arranca - C.antorchas) / 16 }, coge: de(dC, 'coge', C.rapidoE + .05), arranca: de(dC, 'arranca', C.arranca) },
    SKHUI: { tema: { t0: H.corre, compas: huiB, compases: cada(H.corre, hombro - .2, huiB) }, golpes: de(dH, 'golpes', []), parones: de(dH, 'parones', []), movs: de(dH, 'movs', {}), tema2: { t0: H.arte - .05, compas: fin2 }, final: H.END - .7,
      pasos: de(dH, 'pasos', cada(H.corre + .05, H.END - .5, .27).filter(t => (t < H.tejados || t > H.callejon) && (t < hombro - .3 || t > H.arte))),
      sombreros: de(dH, 'tejados', [H.tejados + .4, H.tejados + 1.1, H.tejados + 1.7, H.tejados + 2.2]), frenazo: de(dH, 'frenazo', H.callejon + 1.2),
      baches: de(dH, 'baches', cada(H.corre + .3, H.puente, .54)), amanitas: de(dH, 'amanitas', { lanzas: [H.amanitas + .4, H.amanitas + 1.6], esquiva: H.amanitas + .55, rueda: H.amanitas + 1.75 }),
      redes: de(dH, 'redes', { lanza: H.redes + .2, atrapa: H.redes + .8, cortes: [H.redes + 2.3, H.redes + 2.75, H.redes + 3.2] }), cucharon: de(dH, 'cucharon', { lanza: H.cucharon + .3, golpe: ay }),
      ay, hombro, eter: de(dH, 'eter', { t0: hombro + .35, dur: 2.4 }), cabezazo: de(dH, 'cabezazo', null) },
    SKPUE: { combate: { t0: P.combate, compas: (parada - .05 - P.combate) / 16, hasta: parada - .05 }, golpes: de(dP, 'golpes', pueGolpes), parones: de(dP, 'parones', [[parada, .3]]), movs: de(dP, 'movs', {}),
      amanitas: de(dP, 'amanitas', null), tablas: de(dP, 'tablas', []), barandilla: de(dP, 'barandilla', []), lanzas: de(dP, 'lanzas', null), golpeSki: de(dP, 'golpeSki', null),
      parada, contra, epica: { t0: contra, compas: 1.2 }, acorde: contra + 1.2, mira: P.mira, cortes: de(dP, 'cortes', [P.corta + .25, P.corta + .95]), caen: de(dP, 'caen', P.caen),
      rebotes: de(dP, 'rebotes', [P.caen + 1.5, P.caen + 1.85, P.caen + 2.3, P.caen + 2.9]), rebotesTodos: de(dP, 'rebotesTodos', null), pertiga: de(dP, 'pertiga', null),
      otro: { t0: P.otro_lado, compas: 1.9, hasta: P.come }, come: de(dP, 'come', P.come + .2), traga: de(dP, 'traga', P.come + 1.6),
      ingerido: P.ingeridoE + .05, preciosa: P.preciosa2E + .05,
      golpesEpica: [[parada, 1], [contra, .9], [contra + .6, .5], [contra + 1.2, 1]] },
    SKQUE: { gafas: de(dQ, 'gafas', [Q.hongo + .2, Q.hongo + .5]), hongo: { t0: Q.hongo - .2, compas: 2.1, hasta: Q.aldeanos }, bufanda: de(dQ, 'bufanda', Q.bufanda + .3), puesta: de(dQ, 'puesta', Q.cuarta + .5),
      sopa: Q.sopa2E + .05, sienta: de(dQ, 'sienta', Q.sienta + .3),
      pliego: { t0: Q.nuevo, compas: (Q.firmo - Q.nuevo) / 8 }, firma: de(dQ, 'firma', Q.firmo + .3), contigo: Q.contigoE + .1, brusca: de(dQ, 'aparta', Q.brusca + 1.0) },
    SKSAL2: { brilla: [Z.brilla, Z.cae], tapa: de(dZ, 'tapa', Z.quees - .25), cae: [Z.cae, de(dZ, 'aterriza', Z.almacen + .25)], aterriza: de(dZ, 'aterriza', Z.almacen + .25), pliegoCae: de(dZ, 'pliegoCae', Z.almacen + .7),
      tictac: { t0: Z.almacen + .5, fin: Z.cae2 }, caja: { t0: Z.almacen + 1.0, fin: Z.frasco }, frasco: Z.frasco, cae2: [de(dZ, 'cae2', Z.cae2), Z.desierto], desierto: [Z.desierto, Z.END], asoma: de(dZ, 'asoma', Z.desierto + .45) },
    SKFIN: { losa: de(dF, 'losa', F.piedra), creditos: { t0: F.creditos, compas: .952 } } }; })();
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* 1 · ATERRIZAJE: el túnel, la lluvia de esporas (arpa que baja), la caída, LOS TRES BOTES, el ¡plof!, Brusca encima (y masca), LA VISTA (la pastoral) y la seta chica */
function sonAteSK(E, at) { const A = SKATE, X = SON_SK.SKATE;
  at(X.tunel[0], a => sonTunelSK(a, X.tunel[1] - X.tunel[0]));
  at(X.esporas, a => { sonEsporasSK(a, 2.6, 1.2, 1); sonConBusSK('sala', () => [86, 83, 79, 76, 74, 71, 67].forEach((n, i) => sonArpaSK(n, a + .2 + i * .14, 2.2, .6))); });
  at(X.silbido[0], a => { sonCaeSilbaSK(a, X.silbido[1] - X.silbido[0], 1, -.1); sonCaeVacioSK(a, X.silbido[1] - X.silbido[0]); });
  X.botes.forEach((t, k) => at(t, a => sonBoteSetaSK(a, X.fuerzas[k] ?? .4, k)));
  at(X.musgo, a => sonPlofSK(a, 1)); at(X.bruscaSilbido, a => sonCaeSilbaSK(a, Math.max(.3, X.brusca - X.bruscaSilbido), .7, .2)); at(X.brusca, a => { sonPlofSK(a, .8, 2); noiseHit(a + .05, .15, { type: 'bandpass', f: 400, q: 1, vol: .06, dest: sonBusSK('sfx') }); sonMasticaSK(a + .5, 1, 1); });
  X.mascar.forEach((t, k) => at(t, a => sonMasticaSK(a, .7, k)));
  at(X.levanta, a => { cloth(a, .6, .7); sonConBusSK('sala', () => [67, 71, 74, 79, 83, 86].forEach((n, i) => sonArpaSK(n, a + .6 + i * .12, 2.4, .45))); });
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'pastoral', t0: X.pastoral.t0, compas: X.pastoral.compas, forma: [['A', 0, 8]], hasta: A.silencio_seta, torcer: 0 });
  at(X.arrodilla, a => cloth(a, .4, .5)); at(X.pff, a => sonEsporasSK(a, .5, .5, 7));
  at(X.ojos, a => sonConBusSK('mus', () => { sonPizzSK(79, a, .7, .15); sonPizzSK(86, a + .12, .6, .2); }));
  at(X.remate, a => sonConBusSK('mus', () => { sonMarimbaSK(67, a, .7); sonMarimbaSK(74, a + .22, .6); sonMarimbaSK(79, a + .44, .8); }));
  X.pajaros.forEach((t, k) => at(t, a => sonPajarosSK(a, 1, k))); }
/* 2 · LA ALDEA: la comedia de pueblo en la marimba (dos tandas, con la flauta), el cartel (dos notas de clavecín: la letra fina de Pliego), los aldeanos que
   salen, la guirnalda, la cinta, «Todavía.» (el primer giro), la olla, la firma en el libro, «...A cenar.» (el golpe siniestro) y las risitas */
function sonAldSK(E, at) { const L = SKALD, X = SON_SK.SKALD;
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'aldea', t0: X.tema1.t0, compas: X.tema1.compas, forma: [['A', 0, 8], ['B', 0, 8], ['A', 0, 6]], fl: b => b >= 8 && b < 16, hasta: L.todavia - .02 });
  at(X.cartel, a => sonConBusSK('mus', () => { sonClavecinSK(77, a, .2, .7); sonClavecinSK(81, a + .12, .35, .6); }));
  [0, .35, .8].forEach((dt, k) => at(X.puertas + dt, a => creak(a, .5 - .1 * k))); [0, .2, .45].forEach(dt => at(X.sombreros + dt, a => cloth(a, .25, .35)));
  sonPisadasSK(at, X.salen[0], X.salen[1], 4, .45, 3);
  at(X.guirnalda, a => sonGuirnaldaSK(a, 1)); at(X.cinta[0], a => sonCintaSK(a, 1, Math.max(.3, X.cinta[1] - X.cinta[0] - .35)));
  at(L.todavia, a => sonConBusSK('sala', () => { sonFagotSK(43, a, 1.6, .9, { cae: -1 }); sonArpaSK(55, a, 2.4, .5, { cents: -30 }); sonArpaSK(61, a + .04, 2.4, .45, { cents: 25 }); }));
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'aldea', t0: X.tema2.t0, compas: X.tema2.compas, forma: [['B', 0, 8], ['A', 0, 8]], fl: b => b < 4, hasta: L.acenar - .02 });
  at(X.olla[0], a => sonOllaSK(a, X.olla[1] - X.olla[0], 1));
  at(X.firma, a => sonPlumaSK(a, .9, 1, true, 2));
  at(X.acenar, a => sonConBusSK('sala', () => { sonFagotSK(31, a, 2.4, 1); sonContrabajoSK(31, a, 2.4, .8, { cae: -40 }); sonMarimbaSK(43, a + .02, .9, { cents: -20 }); sonArpaSK(49, a, 3, .5, { cents: 30 }); sonArpaSK(55, a + .05, 3, .5); }));
  at(X.risitas, a => sonRisitasSK(a, 1, 3));
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'aldea', t0: X.humor - .1, compas: 1.3, forma: [['A', 4, 4]], hasta: L.END - .2, v: .7, torcer: .3 });
  X.pajaros.forEach((t, k) => at(t, a => sonPajarosSK(a, .8, k + 30))); }
/* 3 · LA SETA MAYOR: la pastoral de casa (arpa y flauta, sin marimba), el té y las tazas, «Se nota mucho» (y su silencio), el problema (la torcida, bajito),
   LA PALMADA, la trampilla, la tapa, EL TEMA DE PLIEGO (clavecín) bajo el contrato, las CUATRO FIRMAS (cada una con su acorde) y la trampilla que se cierra */
function sonMaySK(E, at) { const M = SKMAY, X = SON_SK.SKMAY;
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'pastoral', t0: X.casa.t0, compas: X.casa.compas, forma: [['B', 0, 8]], suave: true, hasta: M.senota, v: .8, oct: 0 });
  at(X.entra, a => { creak(a, .5); for (let k = 0; k < 3; k++) sonPasoMusgoSK(a + .3 + k * .35, .6, { s: k + 80, madera: true }); });
  at(X.te[0], a => sonTeSK(a, Math.max(.6, X.te[1] - X.te[0] - .1), 1)); X.tazas.forEach((t, k) => at(t, a => sonTazaSK(a, .8, k)));
  at(M.senota + .3, a => sonConBusSK('sala', () => { sonCuerdasSK([43, 44, 55], a, 3, .55, { atk: .8, f: 900, rel: .4 }); sonFagotSK(31, a, 2.8, .7); }));
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'torcida', t0: X.problema.t0, compas: X.problema.compas, forma: [['T', 0, 8], ['T', 4, 4]], hasta: M.palmada, v: .6, trem: true });
  at(X.palmada, a => sonPalmadaSK(a, 1)); at(X.trampilla, a => sonTrampillaSK(a, 1)); at(X.sale, a => whoosh(a, .4, .4, 300, 900)); at(X.aterriza, a => { thump(a, .7, 120); sonTapaSK(a + .02, .4, true); });
  at(X.tapa, a => sonTapaSK(a, 1)); at(X.lengua, a => { noiseHit(a, .5, { type: 'bandpass', f: 900, f2: 2600, q: 1.2, vol: .05, atk: .2, dest: sonBusSK('sfx') }); paperFlip(a + .45, .6); });
  at(X.escribe, a => sonPlumaSK(a, Math.max(1, X.firmas[0] - X.escribe - .4), .5, false, 7));
  sonTocaSK(E, { tema: TEMA_PLIEGO_SK, ver: 'pliego', t0: X.pliego.t0, compas: X.pliego.compas, forma: [['A', 0, 8]], hasta: M.cierra });
  X.firmas.forEach((t, k) => { at(t, a => sonPlumaSK(a, .5, 1.1, true, k + 10)); at(t + .55, a => sonConBusSK('mus', () => [[53, 57, 60], [53, 57, 60], [52, 55, 60], [41, 53, 57, 65]][k].forEach((n, i) => sonClavecinSK(n + 12, a + i * .015, .4, .55)))); });
  at(M.noleido + .2, a => sonConBusSK('mus', () => { sonClavecinSK(77, a, .12, .5); sonClavecinSK(76, a + .14, .12, .5); sonClavecinSK(74, a + .28, .4, .5); }));
  at(X.salta, a => { whoosh(a, .3, .4, 400, 1200); sonTapaSK(a + .25, .7, true); }); at(X.cierra, a => sonTrampillaSK(a, 1, true)); }
/* 4 · EL TRONCO HUECO: el camino, «Peligro, delante.», el desenvaine (y un metal que presume), dentro: las agujas y la mecedora, el silencio de las miradas,
   EL CONTRABAJO DEL HONGO, el combate cómico (el tema de SKI en huida contra el contrabajo, que ni se inmuta), el culetazo (el trombón que se cae),
   el Hongo (otra vez), las bufandas (con arpa), «Tres.» y la cláusula catorce (dos notas de clavecín, en menor) */
function sonTroSK(E, at) { const T = SKTRO, X = SON_SK.SKTRO;
  X.pasos.forEach((t, k) => at(t, a => sonPasoMusgoSK(a, .6, { s: k })));
  at(X.desenvaina, a => { sonDesenvainaSK(a, 1); sonConBusSK('mus', () => sonMetalesSK([50, 54, 57], a + .35, .5, .8, { sfz: true })); });
  at(X.entra, a => { whoosh(a, .5, .6, 300, 1500); for (let k = 0; k < 4; k++) sonPasoMusgoSK(a + k * .22, 1, { s: 20 + k, madera: true }); });
  sonAgujasSK(at, X.dentro + .3, T.END - .3, 1); for (let t = X.dentro + .5, k = 0; t < T.END - .5; t += 1.7, k++) { const kk = k; at(t, a => sonMecedoraSK(a, .8, kk)); }
  sonTocaSK(E, { tema: TEMA_HONGO_SK, ver: 'hongo', t0: X.hongo.t0, compas: X.hongo.compas, forma: [['A', 0, 8]], hasta: X.hongo.hasta });
  sonTocaSK(E, { ver: 'huida', t0: X.combate.t0, compas: X.combate.compas, forma: [['A', 0, 8], ['B', 0, 2]], ligero: false, hasta: X.culo - .02, v: .85 });
  sonLuchaSK(E, at, X); X.quites.forEach(([t, q]) => at(t, a => whoosh(a, q === 'barre' ? .35 : .2, q === 'barre' ? .5 : .35, 500, 1800)));
  at(X.culo, a => { thump(a, 1.1, 66); noiseHit(a, .35, { type: 'lowpass', f: 1500, vol: .1 }); sonEstrellasSK(a + .18, 1, 2); sonConBusSK('mus', () => sonMetalesSK([45], a + .1, 1.1, .9, { smear: -5, brillo: 1500 })); });
  sonTocaSK(E, { tema: TEMA_HONGO_SK, ver: 'hongo', t0: X.hongo2.t0, compas: X.hongo2.compas, forma: [['A', 0, 8], ['A', 0, 7]], arpa: true, hasta: X.catorce, v: .9 });
  at(X.ovillos, a => sonConBusSK('sala', () => { sonFlautaSK(74, a, 1.2, .6); sonFlautaSK(71, a + 1.2, 1.6, .55); }));
  at(X.catorce + 1.2, a => sonConBusSK('mus', () => { sonClavecinSK(65, a, .3, .6); sonClavecinSK(64, a + .32, .9, .6); sonClavecinSK(49, a + .32, .9, .4); }));
  X.pajaros.forEach((t, k) => at(t, a => sonPajarosSK(a, .7, k + 60))); }
/* 5 · EL ANOCHECER: las setas que se encienden una a una (de cristal), LA NOCTURNA (el tema de SKI íntimo, con arpa y flauta), Brusca y bajar resbalando */
function sonNocSK(E, at) { const N = SKNOC, X = SON_SK.SKNOC;
  X.encienden.forEach(([t, n], k) => at(t, a => sonEnciendeSK(a, n, .9 - k * .05)));
  sonTocaSK(E, { ver: 'nocturna', tema: TEMA_SK, t0: X.nocturna.t0, compas: X.nocturna.compas, forma: [['I', 0, 8], ['I', 0, 8]], mel: b => b < 4 || (b >= 8 && b < 12) || b >= 14, hasta: N.bajan });
  at(X.brusca, a => { cloth(a, .4, .4); sonMasticaSK(a + .6, .6, 3); });
  at(X.levanta, a => cloth(a, .5, .5));
  at(X.salta, a => sonDeslizaSK(a, Math.max(.4, X.aterriza - X.salta), 1)); at(X.aterriza, a => sonPlofSK(a, .7, 9)); at(X.bruscaAterriza, a => sonPlofSK(a, .5, 11)); }
/* 6 · EL SÓTANO: la noche (grillos), colarse (pizzicato y fagot de puntillas), la trampilla, la cadena y la pluma de Pliego, la cláusula catorce (y su silencio),
   la letra pequeña preciosa (un trino), Brusca se come un contrato, «con márgenes» (el tema de Pliego en menor, despacio), el alivio y LA CADENA ROTA */
function sonSotSK(E, at) { const S = SKSOT, X = SON_SK.SKSOT;
  { const [a0, a1] = X.cuela, B = (a1 - a0) / 4; for (let k = 0; k < 16; k++) { const t = a0 + k * B / 4, n = [43, 46, 48, 49][k % 4] - (k >= 8 ? 2 : 0); at(t, a => sonConBusSK('mus', () => { sonPizzSK(n, a, k % 4 ? .7 : 1, .2); if (k % 2 === 0) sonFagotSK(n + 12, a, .15, .5, { stac: true }); })); } }
  at(X.puerta, a => creak(a, .45)); at(X.trampilla, a => sonTrampillaSK(a, .6));
  if (X.peldanos) {   // un paso por peldaño de la escalera 3D (aldTiemposSK): SKI y, detrás, la pezuña de Brusca
    X.peldanos.forEach((t, k) => at(t, a => { sonPasoMusgoSK(a, .5, { s: k + 90, madera: true }); if (k % 3 === 1) creak(a + .05, .35); }));
    (X.peldanosBrusca || []).forEach((t, k) => at(t, a => sonPasoMusgoSK(a, .32, { s: k + 120, madera: true })));
  } else for (let t = X.escalera[0], k = 0; t < X.escalera[1]; t += .48, k++) { const kk = k; at(t, a => { sonPasoMusgoSK(a, .5, { s: kk + 90, madera: true }); if (kk % 2) creak(a + .05, .35); }); }
  X.cadena.forEach((t, k) => at(t, a => sonCadenaSK(a, .6, 3, k))); at(X.pluma[0], a => sonPlumaSK(a, X.pluma[1] - X.pluma[0], .7, false, 30));
  at(X.cena, a => sonConBusSK('sala', () => { sonFagotSK(34, a, 2, .9, { cae: -2 }); sonClavecinSK(53, a, 1.2, .5); sonClavecinSK(54, a + .02, 1.2, .5); }));
  at(X.preciosa, a => sonConBusSK('mus', () => { for (let k = 0; k < 6; k++) sonClavecinSK(k % 2 ? 79 : 77, a + k * .07, .07, .6); sonClavecinSK(77, a + .45, .5, .7); sonClavecinSK(65, a + .45, .5, .45); }));
  at(X.come, a => sonComeSK(a, Math.max(1.2, X.nam - X.come + 1), 1));
  sonTocaSK(E, { tema: TEMA_PLIEGO_SK, ver: 'pliego', t0: X.margenes.t0, compas: X.margenes.compas, forma: [['M', 0, 4], ['M', 6, 2]], solo: true, hasta: S.salir, v: .8 });
  at(X.alivio, a => sonConBusSK('sala', () => { sonFlautaSK(74, a, .8, .7); sonFlautaSK(81, a + .45, .5, .6); sonFlautaSK(83, a + .7, .4, .6); }));
  at(X.tajo, a => whoosh(a, .25, .6, 600, 2800)); at(X.golpe, a => sonParadaSK(a, 1)); at(X.vibra, a => sonVibraSK(a, 1)); sonParonesSK(at, X.parones, .12);
  at(X.eslabon, a => sonEslabonSK(a, 1)); }
/* 7 · LA CENA: la trampilla, las antorchas de luciérnaga, LA TORCIDA ENTERA (con tambor), «Una. Huir.», el silencio y el arranque de la huida */
function sonCenSK(E, at) { const C = SKCEN, X = SON_SK.SKCEN;
  at(X.trampilla, a => sonTrampillaSK(a, 1)); at(X.antorchas[0], a => sonLuciernagasSK(a, X.antorchas[1] - X.antorchas[0], .5));
  at(X.coge, a => { cloth(a, .4, .7); sonTapaSK(a + .15, .5, true); });
  sonPisadasSK(at, X.antorchas[0], X.antorchas[0] + 1.6, 4, .35, 70);
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'torcida', t0: X.torcida.t0, compas: X.torcida.compas, forma: [['T', 0, 8], ['T', 0, 8]], tambor: true, trem: true, hasta: C.rapidoE });
  at(X.arranca, a => sonConBusSK('mus', () => { sonRedobleSK(a, SKHUI.corre - a, .15, 1); sonMetalesSK([45, 50, 57], a + .3, SKHUI.corre - a - .35, .8, { atk: .5 }); })); }
/* 8 · HUIR ES UNA TÉCNICA: EL TEMA DE SKI EN FUGA (35 compases), los pasos y los baches de Pliego, las amanitas, las redes, EL CUCHARÓN BUMERÁN (¡BONC!),
   los tejados, el hombro (el éter; la música se calla), «Huir bien es un arte!» (vuelve la huida, heroica) y el puente */
function sonHuiSK(E, at) { const H = SKHUI, X = SON_SK.SKHUI;
  sonTocaSK(E, { ver: 'fuga', t0: X.tema.t0, compas: X.tema.compas, forma: [['A', 0, 8], ['B', 0, 8], ['A', 0, 8], ['B', 0, 8], ['A', 0, 3]], heroico: false, tp: b => b >= 16, hasta: X.hombro + .05 });
  sonTocaSK(E, { ver: 'fuga', t0: X.tema2.t0, compas: X.tema2.compas, forma: [['B', 2, 6]], heroico: true, tp: () => true, hasta: X.final });
  at(X.final, a => sonConBusSK('mus', () => { sonMetalesSK([50, 54, 57, 62], a, .7, 1.3, { sfz: true }); sonTubaSK(38, a, .6, 1.2); sonPlatoSK(a, .8, 1.8); sonTamborSK(a, 1); }));
  X.pasos.forEach((t, k) => at(t, a => sonPasoMusgoSK(a, .55, { s: k + 100, pan: -.1 })));
  X.sombreros.forEach((t, k) => at(t, a => sonBoteSetaSK(a, k < 3 ? .75 : .5, k + 1))); at(X.frenazo, a => { sonRuidoSK(a, .55, { type: 'bandpass', f: 1300, f2: 500, q: 1, vol: .07, atk: .02, rel: .2, dest: sonBusSK('sfx') }); cloth(a, .4, .7); });
  X.baches.forEach((t, k) => at(t, a => { const d = sonBusSK('sfx'); noiseHit(a, .025, { type: 'bandpass', f: 800 + 200 * (k % 3), q: 2.5, vol: .035, dest: d }); if (k % 3 === 0) for (let j = 0; j < 2; j++) tone(3200 + 900 * hsh(k, j), a + .01 + j * .02, .08, .005, 'sine', null, d, .001); }));
  /* las amanitas: dos acometidas que esquiva y rueda (Pliego por el aire y cazado) y las dos lanzas que chocan entre ellas */
  const Am = X.amanitas; (Am.lanzas || []).forEach((t, k) => { if (t !== Am.choque) at(t - .2, a => sonLanzaSK(a, 1, false, k % 2 ? .4 : -.3)); });
  if (Am.choque != null) at(Am.choque - .2, a => sonLanzaSK(a, 1.1, true, 0));
  if (Am.esquiva != null) at(Am.esquiva, a => { cloth(a, .25, .8); whoosh(a, .2, .3, 300, 1000); });
  if (Am.rueda != null) at(Am.rueda, a => { cloth(a, .5, .9); for (let j = 0; j < 3; j++) sonPasoMusgoSK(a + .08 + j * .15, .8, { s: 150 + j }); whoosh(a + .1, .5, .4, 600, 1600); });
  if (Am.cazaPliego != null) at(Am.cazaPliego, a => { sonTapaSK(a, .7, true); cloth(a, .3, .6); });
  /* las redes: el lanzamiento, el ¡FLOP! encima (con el forcejeo) y el ¡RAS! del tajo hacia arriba */
  const R = X.redes; if (R.lanza != null) at(R.lanza, a => sonRedSK(a, 1)); if (R.atrapa != null) at(R.atrapa, a => { cloth(a, .9, .8); noiseHit(a + .3, .5, { type: 'bandpass', f: 700, q: 1.5, vol: .05, atk: .2, dest: sonBusSK('sfx') }); });
  (R.cortes || []).forEach((t, k) => at(t, a => sonCortaRedSK(a, 1.2, k)));
  /* EL CUCHARÓN: se va girando, lo esquiva, vuelve por detrás (¡CLONC!) y se va otra vez a la mano del cocinero */
  const K = X.cucharon; if (K.lanza != null && K.golpe != null) { at(K.lanza - .1, a => whoosh(a, .25, .5, 500, 1800)); at(K.lanza, a => sonCucharonSK(a, Math.max(.8, K.golpe - K.lanza), 1)); at(K.golpe, a => sonBoncSK(a, 1));
    if (K.esquiva != null) at(K.esquiva, a => { cloth(a, .25, .6); });
    if (K.vuelve != null && K.vuelve > K.golpe + .3) { at(K.golpe + .05, a => sonCucharonSK(a, K.vuelve - K.golpe - .05, .6)); at(K.vuelve, a => { tone(520, a, .2, .03, 'triangle', 500, sonBusSK('sfx'), .001); cloth(a, .15, .4); }); }
    sonParonesSK(at, [[K.golpe, .3]], .1); }
  /* EL HOMBRO: la lanza, el golpe, el éter; y el cabezazo de Brusca a la amanita */
  at(X.hombro - .25, a => sonLanzaSK(a, 1.1, false, .3)); at(X.hombro, a => { thump(a, .7, 110); noiseHit(a, .06, { type: 'bandpass', f: 900, q: 1, vol: .15 }); cloth(a, .3, .7); });
  at(X.eter.t0, a => sonEterSK(a, X.eter.dur, .9, { corto: true }));
  if (X.cabezazo != null) at(X.cabezazo, a => { thump(a, .9, 95); sonBastonSK(a + .02, .7, 'toc'); sonPlofSK(a + .5, .7, 21); });
  const yaSuenan = [Am.choque, Am.cazaPliego, R.atrapa, R.lanza, R.cortes || [], K.golpe, X.hombro, X.cabezazo];
  sonLuchaSK(E, at, { golpes: sonQuitaSK(X.golpes, yaSuenan), movs: X.movs || {}, parones: X.parones || [] }); }
/* 9 · EL PUENTE DE RAÍCES: el viento del barranco, «¡Alto!», LA LUCHA (el tema en menor, tenso), PARADA Y CONTRA (el parón y LA ÉPICA CORTA: la cabeza del tema
   y un acorde que se queda), la espada que se mira, LAS RAÍCES, EL PUENTE QUE CAE, LAS AMANITAS QUE REBOTAN, la Seta Mayor al otro lado (la torcida del todo),
   Brusca se come el original y «...ingerido.» (el clavecín triunfal) */
/* LAS AMANITAS DEL PUENTE (SKPUE): el molinete (el aire cortado en pulsos, dos por vuelta), el barrido (rasante y grave), el cabezazo (el sombrero de
   goma: ¡BOING!), las tablas (crujen o saltan), la barandilla de raíces (se comba y devuelve; se espantan los bichitos), los pinchazos en las tablas
   (el último se clava y vibra), la lanza que se parte (¡CHAS!: astillas) y la que cae girando al barranco (el zumbido que se aleja) */
function sonMolineteSK(at, dur, v = 1) { const d = sonBusSK('sfx'), n = Math.floor(dur / .24); for (let k = 0; k < n; k++) noiseHit(at + k * .24, .2, { type: 'bandpass', f: 650 + 140 * (k % 2), f2: 1900, q: 1.6, vol: .05 * v * (.7 + .3 * (k % 2)), atk: .09, dest: d }); }
function sonBarridoSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at - .14, .32, { type: 'bandpass', f: 280, f2: 1300, q: 1, vol: .11 * v, atk: .18, dest: d }); noiseHit(at, .18, { type: 'lowpass', f: 500, vol: .05 * v, brown: true, dest: d }); }
function sonSetazoSK(at, v = 1) { sonBoteSetaSK(at, v, 2); thump(at, .6 * v, 120); noiseHit(at, .06, { type: 'bandpass', f: 900, q: 1, vol: .07 * v, dest: sonBusSK('sfx') }); }
function sonTablaSK(at, f = .5, modo = 'cruje') { const d = sonBusSK('sfx');
  if (modo === 'salta') { noiseHit(at, .05, { type: 'bandpass', f: 1600, q: 2, vol: .15 * f, dest: d }); tone(320, at, .12, .05 * f, 'triangle', 200, d, .001); thump(at + .16, .35 * f, 110); noiseHit(at + .16, .05, { type: 'bandpass', f: 1200, q: 2, vol: .09 * f, dest: d }); }
  else { creak(at, .3 + .5 * f); tone(170 + 60 * f, at, .18, .018 * f, 'sawtooth', 130, d, .02); } }
function sonBarandillaSK(at, f = 1) { const d = sonBusSK('sfx'); creak(at, .9 * f); creak(at + .18, .6 * f); tone(95, at, .5, .06 * f, 'triangle', 140, d, .02);
  noiseHit(at + .05, .5, { type: 'bandpass', f: 2600, f2: 1800, q: 3, vol: .03 * f, atk: .1, dest: d }); for (let k = 0; k < 5; k++) tone(3200 + k * 260, at + .05 + k * .05, .06, .005 * f, 'sine', 3600 + k * 200, d, .005); }
function sonPinchaSK(at, v = 1, clava = false) { const d = sonBusSK('sfx'); whoosh(at - .08, .1, .3 * v, 900, 2600); noiseHit(at, .04, { type: 'bandpass', f: 1800, q: 2.5, vol: .13 * v, dest: d });
  tone(clava ? 210 : 380, at, clava ? .3 : .1, .045 * v, 'triangle', clava ? 190 : 300, d, .001); if (clava) sonVibraSK(at + .02, .45 * v); }
function sonLanzaRotaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .09, { type: 'highpass', f: 2200, vol: .18 * v, dest: d }); noiseHit(at + .01, .12, { type: 'bandpass', f: 900, q: 1.4, vol: .12 * v, dest: d });
  tone(520, at, .05, .04 * v, 'square', 260, d, .001); for (let k = 0; k < 4; k++) noiseHit(at + .05 + k * .04, .03, { type: 'bandpass', f: 2500 + 400 * k, q: 3, vol: .045 * v, dest: d }); }
function sonLanzaCaeSK(at, dur, v = 1, pan = 0) { const d = sonPanSK(sonBusSK('sfx'), pan), du = Math.max(.4, dur);
  for (let k = 0; k * .17 < du; k++) { const u = k * .17 / du; noiseHit(at + k * .17, .13, { type: 'bandpass', f: 1500 - 900 * u, q: 1.6, vol: .04 * v * (1 - .75 * u), atk: .06, dest: d }); }
  tone(1300, at + .25, du - .25, .007 * v, 'sine', 320, d, .05); noiseHit(at + du, .25, { type: 'lowpass', f: 400, vol: .03 * v, brown: true, dest: d }); }
function sonPueAmSK(at, X) { const M = X.amanitas || {}, d = () => sonBusSK('sfx');
  if (M.molinete) at(M.molinete[0], a => sonMolineteSK(a, M.molinete[1] - M.molinete[0], .9));
  if (M.barrido != null) at(M.barrido, a => sonBarridoSK(a, 1));
  if (M.salto) { at(M.salto[0] - .2, a => { cloth(a, .2, .5); thump(a + .2, .3, 140); whoosh(a + .2, .35, .5, 500, 2200); }); at(M.salto[1], a => { thump(a, .5, 120); cloth(a, .2, .5); }); }
  if (M.agacha != null) at(M.agacha, a => cloth(a, .25, .6));
  if (M.cabezazo) { at(M.cabezazo[0] + .2, a => { for (let k = 0; k < 2; k++) noiseHit(a + k * .16, .08, { type: 'bandpass', f: 900, q: 1, vol: .045, dest: d() }); }); at(M.cabezazo[1] - .12, a => whoosh(a, .14, .5, 500, 1800)); at(M.cabezazo[1], a => sonSetazoSK(a, 1.05)); }
  if (M.plof != null) at(M.plof, a => { sonPlofSK(a, .85, 3); sonEstrellasSK(a + .2, .8, 1); });
  if (M.tambalea) for (let s = M.tambalea[0]; s < M.tambalea[1] - .2; s += .32) at(s, a => whoosh(a, .25, .22, 400, 1200));
  if (M.engancha != null) at(M.engancha, a => sonBastonSK(a, .6, 'engancha'));
  if (M.tiron != null) at(M.tiron, a => { cloth(a, .3, .8); whoosh(a, .2, .4, 300, 900); });
  if (M.ataca != null) at(M.ataca, a => sonLanzaSK(a - .1, .9, false));
  (M.pincha || []).forEach((t, k) => at(t, a => sonPinchaSK(a, .8 + .1 * k, k === 2)));
  if (M.tira) at(M.tira[0] + .1, a => { creak(a, .45); creak(a + .3, .35); });
  if (M.pong != null) at(M.pong, a => { sonBastonSK(a, 1, 'toc'); sonBoteSetaSK(a + .02, .65, 4); });
  if (M.giro) at(M.giro[0] + .05, a => whoosh(a, .45, .5, 600, 2000));
  if (M.aterriza != null) at(M.aterriza, a => { thump(a, .4, 130); sonEstrellasSK(a + .1, .6, 1); });
  if (M.grito != null) at(M.grito, a => { tone(300, a, .45, .025, 'sawtooth', 380, d(), .03); tone(250, a + .02, .45, .02, 'sawtooth', 320, d(), .03); });
  if (M.pisan != null) at(M.pisan, a => { thump(a, .9, 70); thump(a + .03, .6, 90); });
  (M.saltitos || []).forEach(t => at(t, a => cloth(a, .12, .3)));
  if (M.salta != null) at(M.salta, a => whoosh(a, .4, .55, 400, 1800));
  if (M.combinado != null) at(M.combinado, a => whoosh(a - .05, .2, .75, 500, 2600));
  (M.recibe || []).forEach(t => at(t + .05, a => cloth(a, .3, .6)));
  if (M.huye != null) at(M.huye + .1, a => tone(900, a, .5, .016, 'square', 1300, d(), .02));
  (X.tablas || []).forEach(([t, f, m]) => at(t, a => sonTablaSK(a, f, m)));
  (X.barandilla || []).forEach(([t, f]) => at(t, a => sonBarandillaSK(a, f)));
  if (X.golpeSki != null) at(X.golpeSki + .05, a => cloth(a, .4, .8));
  if (X.lanzas) { at(X.lanzas.rota, a => sonLanzaRotaSK(a, 1)); (X.lanzas.cae || []).forEach(([t0, t1, p]) => at(t0, a => sonLanzaCaeSK(a, t1 - t0, .9, p))); } }
function sonPueSK(E, at) { const P = SKPUE, X = SON_SK.SKPUE;
  at(P.alto - .3, a => sonConBusSK('mus', () => sonMetalesSK([43, 46, 50], a, .5, .8, { sfz: true, mute: true })));
  sonTocaSK(E, { tema: TEMA_SK, ver: 'lucha', t0: X.combate.t0, compas: X.combate.compas, forma: [['Am', 0, 8], ['Am', 0, 8]], hasta: X.combate.hasta });
  sonLuchaSK(E, at, { golpes: sonQuitaSK(X.golpes, [X.parada, X.contra, X.cortes, X.caen, X.come, X.rebotes]), movs: X.movs, parones: X.parones });
  if (X.amanitas) sonPueAmSK(at, X);
  if (X.pertiga != null) at(X.pertiga, a => { whoosh(a, .5, .6, 400, 1600); sonBoteSetaSK(a + .45, .4, 4); });
  at(X.parada, a => { sonParadaSK(a, 1.2); sonConBusSK('mus', () => sonPlatoSK(a, .6, 1.2)); });
  at(X.contra, a => { whoosh(a - .1, .15, .7, 900, 3400); sonEspadaSK(a, 1, 88, .2); });
  sonTocaSK(E, { ver: 'epica', t0: X.epica.t0, compas: X.epica.compas, forma: [['A', 0, 1]], hasta: X.acorde });
  at(X.acorde, a => sonConBusSK('epica', () => { sonCuerdasSK([38, 50, 54, 57, 62], a, 2.2, 1.2, { atk: .03, f: 2200, rel: 1.4 }); sonCoroSK([50, 54, 57, 62], a, 2, .9, { voc: 'aa', atk: .05, rel: 1.2 }); sonMetalesSK([50, 54, 57, 62], a, 1.4, 1, { brillo: 2600 }); sonTamborSK(a, 1.1); sonTimbalSK(38, a, 1); sonPlatoSK(a, 1, 2.6); }));
  at(X.mira, a => sonConBusSK('sala', () => { [74, 78, 81, 86, 90].forEach((n, i) => sonArpaSK(n, a + .2 + i * .09, 2, .5)); sonBrilloEterSK(a + .7, .3, sonBusSK('sala')); }));
  X.cortes.forEach((t, k) => at(t, a => { whoosh(a - .15, .2, .6, 600, 2600); sonRaizCortaSK(a, k ? 1.1 : .8); }));
  at(X.cortes[0] + .1, a => sonRaizCrujeSK(a, Math.max(.5, X.caen - X.cortes[0] - .1), 1));
  at(X.caen, a => sonPuenteCaeSK(a, 1));
  /* las amanitas: cada una cae silbando y rebota en las esporas (con rebotesTodos, cada bote suyo, más flojo cada vez) */
  const RT = X.rebotesTodos && X.rebotesTodos.length ? X.rebotesTodos : X.rebotes.map(t => [t, t + .7]);
  RT.forEach((L, j) => { const p = [-.5, .4, -.1, .6][j % 4]; if (!L || !L.length) return; at(Math.max(X.caen, L[0] - 1.1), a => sonCaeSilbaSK(a, Math.min(1.05, L[0] - X.caen), .8, p));
    L.forEach((t, k) => at(t, a => sonReboteEsporasSK(a, Math.max(.3, 1 - .35 * k - .08 * j), j * 5 + k, p))); });
  sonTocaSK(E, { tema: TEMA_BOSQUE_SK, ver: 'torcida', t0: X.otro.t0, compas: X.otro.compas, forma: [['T', 0, 8]], trem: true, hasta: X.otro.hasta, v: .9 });
  at(X.come, a => sonComeSK(a, Math.max(.8, X.traga - X.come + .1), 1.1));
  at(X.ingerido, a => sonConBusSK('mus', () => { [65, 69, 72, 77].forEach((n, i) => sonClavecinSK(n, a + i * .08, .15, .7)); sonClavecinSK(81, a + .36, .6, .8); [53, 57, 60].forEach(n => sonClavecinSK(n, a + .36, .6, .45)); }));
  at(X.preciosa, a => sonConBusSK('mus', () => { for (let k = 0; k < 6; k++) sonClavecinSK(k % 2 ? 79 : 77, a + k * .07, .07, .55); sonClavecinSK(77, a + .45, .5, .65); })); }
/* 10 · LO QUE QUEDA: el Hongo (el contrabajo, ahora en mayor), la bufanda, «...Sopa.» (el fagot que se cae), sentarse, el contrato nuevo (Pliego en mayor,
   ligero), la firma, «Contigo, sí.» (la cabeza del tema de SKI en la flauta) y Brusca, que no */
function sonQueSK(E, at) { const Q = SKQUE, X = SON_SK.SKQUE;
  X.gafas.forEach((t, k) => at(t, a => tone([3520, 4186][k % 2], a, .5, .008, 'sine', null, sonBusSK('sala'), .01)));
  sonTocaSK(E, { tema: TEMA_HONGO_SK, ver: 'hongo', t0: X.hongo.t0, compas: X.hongo.compas, forma: [['M', 0, 8]], arpa: true, hasta: X.hongo.hasta, v: .9 });
  at(X.puesta, a => cloth(a, .6, .5));
  at(X.bufanda, a => { cloth(a, .7, .6); sonConBusSK('sala', () => [62, 66, 69, 74].forEach((n, i) => sonArpaSK(n, a + .2 + i * .1, 2.4, .5))); });
  at(X.sopa, a => sonConBusSK('mus', () => sonFagotSK(43, a, 1.1, 1, { cae: -4 })));
  at(X.sienta, a => { creak(a, .6); cloth(a, .4, .5); });
  sonTocaSK(E, { tema: TEMA_PLIEGO_SK, ver: 'pliego', t0: X.pliego.t0, compas: X.pliego.compas, forma: [['A', 0, 8]], hasta: Q.firmo, v: .85 });
  at(X.firma, a => { sonPlumaSK(a, .7, 1, true, 50); sonConBusSK('sala', () => [67, 71, 74, 79].forEach((n, i) => sonArpaSK(n, a + .8 + i * .08, 2, .45))); });
  sonTocaSK(E, { ver: 'nocturna', tema: TEMA_SK, t0: X.contigo, compas: 1.6, forma: [['A', 0, 1]], v: .9, hasta: X.contigo + 1.6 });
  at(X.brusca, a => { whoosh(a - .1, .2, .4, 700, 2000); paperFlip(a, .7); sonConBusSK('mus', () => { sonPizzSK(50, a + .1, 1.2, .2); sonPizzSK(45, a + .28, 1.2, .3); }); }); }
/* 11 · EL SIGUIENTE SALTO: el suelo que brilla, Pliego que se cierra de golpe, la caída, EL ALMACÉN (el reloj, la caja de música y el frasco «Hombro izq.»),
   otra caída y EL DESIERTO con algo enorme debajo */
function sonSal2SK(E, at) { const X = SON_SK.SKSAL2;
  at(X.brilla[0], a => sonBrillaSK(a, X.brilla[1] - X.brilla[0] + .5, 1)); at(X.tapa, a => sonTapaSK(a, 1.1, true));
  at(X.cae[0], a => sonTunelSK(a, X.cae[1] - X.cae[0])); at(X.aterriza, a => sonAterrizaSK(a, 1)); at(X.pliegoCae, a => { sonTapaSK(a, 1, true); thump(a, .5, 130); });
  sonTictacSK(at, X.tictac.t0, X.tictac.fin, 1, 1); sonCajaSK(E, X.caja.t0, X.caja.fin);
  at(X.frasco, a => sonFrascoSK(a, 1));
  at(X.cae2[0], a => sonCaeVacioSK(a, X.cae2[1] - X.cae2[0] + .3)); at(X.desierto[0], a => sonDesiertoSK(a, X.desierto[1] - X.desierto[0] + .4, 1));
  at(X.asoma, a => { tone(41, a, 2.5, .3, 'sine', 33, sonBusSK('sfxSala'), .6); sonRuidoSK(a, 2, { type: 'bandpass', f: 400, f2: 1200, q: .8, vol: .02, vol2: .06, atk: 1.2, rel: .6, dest: sonBusSK('sfxSala') }); }); }
/* 12 · SE ANOTA: la losa, Grímr (en sonGrimrTodoSK) y LOS CRÉDITOS: el tema en folk */
function sonCierreSK(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', (E2) => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', sonGrimrTodoSK); parte('SKATE', sonAteSK); parte('SKALD', sonAldSK); parte('SKMAY', sonMaySK); parte('SKTRO', sonTroSK); parte('SKNOC', sonNocSK); parte('SKSOT', sonSotSK);
  parte('SKCEN', sonCenSK); parte('SKHUI', sonHuiSK); parte('SKPUE', sonPueSK); parte('SKQUE', sonQueSK); parte('SKSAL2', sonSal2SK); parte('SKFIN', sonCierreSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL AGACHE ===================================================================== */
/* la mezcla del capítulo: el volumen, la voz, los ambientes por sitio (la brisa va a rachas), el agache y el recorte por escena (antes del compresor) */
const MEZCLA_SK = { vol: 3.0, voz: 1.5,
  amb: { brisa: { negro: .002, bosque: .007, aldea: .005, camino: .007, atardecer: .006, aldeaNoche: .004, barranco: .012, bosqueNoche: .004, desierto: .004 },
    hojas: { bosque: .0025, aldea: .0015, camino: .0025, atardecer: .0015 },
    chispa: { bosque: .0012, aldea: .0006, camino: .0008, atardecer: .0008, bosqueNoche: .0006 },
    room: { casa: .011, tronco: .011, sotano: .013, cena: .013, almacen: .011, fin: .007 }, hondo: { barranco: .016, sotano: .004, cena: .004, desierto: .018, nada: .006 },
    grillos: { atardecer: .0025, aldeaNoche: .004, barranco: .003, bosqueNoche: .003 } },
  racha: ['brisa'],
  agache: { def: .32, bosque: .22, atardecer: .13, aldea: .3, casa: .55, sotano: .5, cena: .13, tronco: .25, almacen: .16, bosqueNoche: .2, grimr: .16, sfx: .62, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKATE: 1.6, SKALD: 1.1, SKMAY: 2.0, SKTRO: 1.7, SKNOC: 2.1, SKSOT: 2.0, SKCEN: 1.4, SKHUI: 1, SKPUE: 1.75, SKQUE: 2.5, SKSAL2: 1.5, SKFIN: 1 },
  /* donde el compresor ya no deja subir con el recorte (la voz de Pliego y el combate llenan el compresor), la ganancia tras él (el techo guarda el pico) */
  post: { SKMAY: 1.12, SKSOT: 1.15, SKCEN: 1.1, SKPUE: 1.13, SKQUE: 1.17, SKSAL2: 1.1 } };
function filmAudioInitSK() { const ac = AU.ac; sonMasterSK(MEZCLA_SK);
  /* LOS LECHOS: la brisa del bosque, las hojas, las chispas de las esporas, la habitación, lo hondo (el barranco, el desierto) */
  auBed('brisa', AU.white, 'bandpass', 650, .5); auBed('hojas', AU.white, 'highpass', 4200, .5); auBed('chispa', AU.white, 'bandpass', 7200, 4);
  auBed('room', AU.brown, 'lowpass', 220, .5); auBed('hondo', AU.brown, 'lowpass', 120, .7);
  /* LOS GRILLOS (de noche): dos senos a 4,3 y 4,65 kHz, con el raspado (cuadrada a ~30 Hz) en tandas (cuadrada a ~1,5 Hz) */
  { const g = ac.createGain(); g.gain.value = 0; g.connect(AU.amb);
    for (const [f, r, p] of [[4300, 31, 1.4], [4650, 27, 1.9]]) { const o = ac.createOscillator(), a1 = ac.createGain(), a2 = ac.createGain(), l1 = ac.createOscillator(), l2 = ac.createOscillator(), g1 = ac.createGain(), g2 = ac.createGain();
      o.frequency.value = f; l1.type = 'square'; l1.frequency.value = r; l2.type = 'square'; l2.frequency.value = p; a1.gain.value = .5; g1.gain.value = .5; a2.gain.value = .5; g2.gain.value = .5;
      l1.connect(g1); g1.connect(a1.gain); l2.connect(g2); g2.connect(a2.gain); o.connect(a1); a1.connect(a2); a2.connect(g); o.start(0); l1.start(0); l2.start(0); }
    AU.bedL.grillos = { g }; } }
function filmBedsSK(t, n) { sonMezclaSK(t, n, SON_SK, MEZCLA_SK); }
