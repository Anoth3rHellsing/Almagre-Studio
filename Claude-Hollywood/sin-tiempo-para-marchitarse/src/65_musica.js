/* =====================================================================
   SIN TIEMPO PARA MARCHITARSE · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · LA LLUVIA es el personaje sonoro, y va por lechos (lugarMT decide cuáles): FUERA, SIEMPRE, SORDA: en la planta 100, lejísimos (un rumor grave detrás del
     cristal); en la planta 30, más cerca: el rumor, el tamborileo sobre el plástico de la ventana (sonLluviaPlastMT) y, por el agujerito de boli, un silbido
     fino de aire; en la calle, con cuerpo y sobre la marquesina. Y EN SON_MT.MTGOT.entra ENTRA DE GOLPE: se abren los agudos (lluClara, lluMedia), las gotas
     sueltas caen cerca (sonSalpicaMT) y el chorro da en la moqueta (sonChorroMT): es la primera vez que en Rejilla se oye llover dentro. No vuelve a cerrarse;
   · LAS GOTAS son el reloj de la planta 30: SON_MT.MTGOT.gotas trae el instante de cada ¡plic! (sonPlicMT: la burbuja y el cristal, más grave cuanta más agua
     hay). Van de 2 a 3 s, irregulares. Las que caen cuando Blas ya ha bajado de las cajas (desde `gotasVaso` en adelante) dan en el cartón (sonPofMT): el reloj
     sigue, pero ya no llena nada. En el epílogo gotea la Copia, despacio, dentro del vaso lleno;
   · EL AGUA: el chorro en la moqueta → en el plástico de la Copia (`moja`) → en el vaso (`cae`), y el vaso que se llena: un soplo afinado QUE SUBE al
     llenarse (sonLlenaMT; sonNivelMT(t) da el nivel 0…1 que suena en cada momento, para el letrero y para el dibujo);
   · BLAS: tres notas de caja de música, la · sol · ¿do? (las tres últimas de sus cuatro de «Solo para tus votos»: se queda arriba, en la dominante). Suenan,
     muy cortas, en el hueco de antes de cada «Pregunta cuatrocientas…» (SON_MT.blas). Cuando afirma, una sola vez y despacio (SON_MT.MTGOT.afirma, sobre
     «Esta no.»): la · sol · fa: las dos primeras iguales y la tercera, en vez de subir, baja a casa (el fa que en SV solo sonaba «cuando se pone nombre»);
   · LA MEGAFONÍA: su ding-dong (dingMN) antes de cada parte; su voz, enlatada (megaVozMT en lugar de su bleep: por la bocina y con el rebote de una planta
     vacía); se atasca en «por... por... por...» (sonAtascoMT sigue el atasco después de la línea, hasta el clic); en el epílogo la cinta se para en «idén...»;
   · EL HILO MUSICAL gris (hiloMusicalMN, bajísimo): en la planta 100 y en la 30. SE CORTA EN SECO EN `entra`, en el uno de su bucle, y ya no vuelve;
   · la Copia: sus «tac» (tacSV); su tema (temaCopiaSV, dos compases) UNA SOLA VEZ, en «Yo me mojo.», con el agua. Su voz es plana desde siempre: en
     «...¿A qué?», y solo ahí, las dos últimas letras suben;
   · EL SILENCIO: de MTEPI.cursor a MTEPI.aque no hay ni un evento ni lluvia (lugarMT → 'calla'): la sala y UNA gota en el vaso (SON_MT.MTEPI.gota);
   · Almagre: gorriones, la fuente, las diez en el reloj de la torre (lejos), y un compás del tema de Ramiro, muy bajito, en «Yo lo llevo.» / «Yo la llevo.»;
   · títulos: el motivo de Blas, dos veces; a la tercera, el sello cae donde iba la tercera nota, y esa nota la da el pétalo al posarse. Cartel: el tema de
     Ramiro (cuatro compases), el sello en el uno del tercero, y al final, una gota.
   Las marcas son las de src/07_dialogos.js; LOS INSTANTES EXACTOS DE CADA SONIDO ESTÁN EN SON_MT, por escena (léela con guarda:
   `typeof SON_MT !== 'undefined'`). Todo el foley suena desde aquí: las escenas no añaden sonido, dibujan contra la tabla.
   Las voces son de 70_pelicula.js (FILM.bleeps); aquí se retocan: la megafonía (megaVozMT), Blas (más presente), las de Almagre (un cuarto más largas) y la
   última pregunta de la Copia.
   Tres notas para quien toque esto: (1) el compresor del motor aplasta todo lo que pasa de su umbral: una voz no sube por subirle el volumen, sube por
   sostenerla (letras más largas, rebotes); (2) un golpe que sale del silencio marca más pico que su volumen: el ¡TIC! de la ventana es grande por lo que dura
   y por su cuerpo (el latigazo de la lámina va 8 ms detrás del chasquido, para que no sumen), y los ¡plic! van bajos; (3) los sonidos largos (el chorro, el
   vaso que se llena) van partidos en tramos que se pisan, para que quien salte a `llena` los oiga.
   Volumen (medido, no escuchado): AU.vol 3,8; de −15,1 a −17,5 LUFS por capítulo; el pico del motor, 0,65 como mucho. Por ventanas de 0,25 s (RMS): la planta 30 antes de
   la lluvia, −27 dB (por encima de 4 kHz, −36); un ¡plic!, −23,5; el ¡TIC!, −20,5; el cuarto de segundo de antes de `entra`, −29; LA ENTRADA, −17,7 (por encima de 4 kHz,
   −24: doce decibelios más de agudos de golpe) y la lluvia dentro, −20 (−27 de agudos), −22 cuando hablan; el silencio de antes de «...¿A qué?», −37, con su gota a
   −26; la megafonía, −18; Blas, bajito, −20; la Copia, −15; la planta 100 sin nadie, −29 con hilo musical y −31,5 sin él; la plaza sin nadie, −31.
   ===================================================================== */
function r2MT(x) { return Math.round(x * 100) / 100; }
/* cuándo se escribe cada letra de una línea del guion (lo mismo que dlgPrep): segundos desde que empieza; el último es lo que tarda entera */
function revLineaMT(txt, mood) { const cps = (MOODS[mood || 'normal'] || MOODS.normal).cps, L = []; let tt = 0;
  for (let i = 0; i < txt.length; i++) { const ch = txt[i]; L.push(tt); tt += 1 / cps; if (ch === ',') tt += .14; if ('.!?'.includes(ch) && txt[i + 1] === ' ') tt += .3; if (ch === '…') tt += .45; } L.push(tt); return L; }
/* para quien dibuja: cuántos instantes de la lista han pasado ya en t, cuándo fue el último y cuánto hace (y cuánto falta para el siguiente) */
function faseSonMT(t, L) { let n = 0, ult = -99, sig = Infinity; for (const q of L || []) { if (q <= t) { n++; if (q > ult) ult = q; } else if (q < sig) sig = q; } return { n, ult, hace: t - ult, falta: sig - t }; }
/* ---------- la megafonía ---------- */
/* una letra de la megafonía: la nota de su bleep (b = { f, vol, dur }) por la bocina de pared (sin graves), un tercio más larga (arrastra: es una cinta) y con el rebote de una
   planta vacía (tres ecos). El compresor del motor aplasta los picos de una onda cuadrada: para que se oiga más no sirve subirla; hay que sostenerla */
function megaVozMT(at, b, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1250; bp.Q.value = 1.1; hp.type = 'highpass'; hp.frequency.value = 380; bp.connect(hp); hp.connect(AU.bV);
  const d = b.dur * 1.35; for (const [dt, w] of [[0, 1], [.11, .42], [.23, .18], [.36, .07]]) { const os = ac.createOscillator(), g = ac.createGain(), a0 = at + dt, pk = b.vol * 2.4 * v * w; oscW(os, 'square'); os.frequency.setValueAtTime(b.f, a0); g.gain.value = 0;
    g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(pk, a0 + .004); g.gain.setValueAtTime(pk, a0 + d * .7); g.gain.linearRampToValueAtTime(0, a0 + d); os.connect(g); g.connect(bp); os.start(a0); os.stop(a0 + d + .02); } }
/* la megafonía, atascada después de su línea: «por…», «por…» (las mismas tres letras, cada 0,4 s, y el salto de la cinta), un zumbido de red que crece, un
   acople que sube… y el clic que la corta en at + dur */
function sonAtascoMT(at, dur = 2, v = 1) { const paso = .4, n = Math.max(1, Math.floor((dur - .25) / paso)), f = 308;
  for (let k = 0; k < n; k++) { const a0 = at + k * paso, w = v * (1 - k * .05); for (let j = 0; j < 3; j++) megaVozMT(a0 + j * .071, { f: f * [.916, 1.084, .972][j] * (1 - k * .012), vol: .03, dur: .05 }, 1.4 * w); noiseHit(a0 + .24, .03, { type: 'bandpass', f: 1800, q: 4, vol: .03 * w }); }
  planoSV(100, at, dur, .009 * v, 'sawtooth'); ruidoMN(at, dur, { type: 'bandpass', f: 1400, q: 3, vol: .005 * v, vol2: .026 * v, atk: .1, rel: .04 });
  const s = planoSV(1900, at + dur * .5, dur * .5 - .03, .006 * v, 'sine'); s.frequency.setValueAtTime(1900, at + dur * .5); s.frequency.exponentialRampToValueAtTime(2900, at + dur);
  noiseHit(at + dur, .02, { type: 'bandpass', f: 2800, q: 4, vol: .12 * v }); thump(at + dur, .12 * v, 170); }
/* la cinta se para a media palabra: la voz se viene abajo un instante y un clic */
function sonCintaMT(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 1.2; oscW(o, 'square'); o.frequency.setValueAtTime(300, at); o.frequency.exponentialRampToValueAtTime(120, at + .22);
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.07 * v, at + .01); g.gain.linearRampToValueAtTime(0, at + .22); o.connect(g); g.connect(bp); bp.connect(AU.bV); o.start(at); o.stop(at + .26);
  noiseHit(at + .23, .015, { type: 'bandpass', f: 2600, q: 4, vol: .07 * v }); }
/* ---------- Blas ---------- */
const BLAS_MT = { e8: .11, pregunta: [81, 79, 84], afirma: [81, 79, 77] };   /* la · sol · ¿do? · · · la · sol · fa. */
/* el motivo de Blas, desde at. o.afirma (acaba hacia abajo, en casa, con su acorde) · o.e8 (lo que dura cada nota: 0,11 s; despacio, 0,5) · o.n (solo las n primeras) · o.tr (transporte) */
function motivoBlasMT(at, v = 1, o = {}) { const B = BLAS_MT, e8 = o.e8 ?? B.e8, N = o.afirma ? B.afirma : B.pregunta, tr = o.tr ?? 0;
  N.slice(0, o.n ?? 3).forEach((n, k) => { const a0 = at + k * e8; mbox(n + tr, a0, (k === 2 ? .9 : .7) * v); if (k === 2 && !o.afirma) mbox(n + tr + 12, a0 + .02, .16 * v);
    if (k === 2 && o.afirma) { mbox(n + tr - 12, a0 + .012, .45 * v); pad([53, 57, 60, 65].map(m => m + tr), a0, 3, .55 * v); } }); }
/* ---------- las gotas y el agua ---------- */
/* ¡plic!: una gota en el vaso: la burbuja (un seno que sube), el cristal que canta un instante y la gotita que rebota. nivel 0…1: cuánta agua hay (más
   agua, más grave y más redondo) · k: cuál (cada una, un pelo distinta) */
function sonPlicMT(at, v = 1, nivel = .1, k = 0) { const p = 1 + .07 * (hsh(k, 71) - .5), f = (1500 - 650 * clamp(nivel)) * p, d = AU.bS;
  tone(f * .62, at, .05, .05 * v, 'sine', f * 1.25, d, .002); tone(f * 2.05, at + .012, .16 + .1 * (1 - nivel), .013 * v, 'sine', f * 2.0, d, .001); tone(f * 3.3, at + .012, .07, .004 * v, 'sine', null, d, .001);
  noiseHit(at, .008, { type: 'bandpass', f: 4200, q: 4, vol: .03 * v }); tone(f * .9, at + .085 + .02 * hsh(k, 75), .03, .011 * v, 'sine', f * 1.5, d, .002); }
/* una gota en el cartón de las cajas: sorda */
function sonPofMT(at, v = 1, k = 0) { const p = 1 + .1 * (hsh(k, 73) - .5); tone(210 * p, at, .06, .03 * v, 'sine', 120 * p, AU.bS, .002); noiseHit(at, .03, { type: 'lowpass', f: 900, vol: .03 * v, brown: true }); noiseHit(at, .012, { type: 'bandpass', f: 1700 * p, q: 2, vol: .012 * v }); }
/* la lluvia contra el plástico de la ventana, oída desde dentro: un segundo de golpecitos huecos y blandos (la lámina tensa), cada uno a su aire */
function sonLluviaPlastMT(at, v = 1, seed = 0, n = 8) { for (let k = 0; k < n; k++) { const a0 = at + hsh(k, seed + 1), f = 190 + 200 * hsh(k, seed + 2), w = v * (.4 + .6 * hsh(k, seed + 3));
    tone(f, a0, .05, .012 * w, 'sine', f * .62, AU.bA, .003); noiseHit(a0, .02, { type: 'bandpass', f: 900 + 500 * hsh(k, seed + 4), q: 1.4, vol: .012 * w, dest: AU.bA }); } }
/* la lluvia DENTRO: un segundo de gotas sueltas que caen cerca (moqueta, mesas, cartón): claras, con agudos */
function sonSalpicaMT(at, v = 1, seed = 0, n = 13) { for (let k = 0; k < n; k++) { const a0 = at + hsh(k, seed + 5), h = hsh(k, seed + 6), w = v * (.35 + .65 * hsh(k, seed + 7));
    noiseHit(a0, .012 + .014 * h, { type: 'highpass', f: 4200 + 4200 * h, vol: .022 * w, dest: AU.bA }); if (k % 3 === 0) { const f = 1700 + 2300 * hsh(k, seed + 8); tone(f, a0, .035, .007 * w, 'sine', f * .6, AU.bA, .002); } } }
/* ¡TIC!: la esquina del plástico de la ventana, que se despega: el chasquido (grande: es una lámina de dos metros), el latigazo de la lámina entera y, detrás,
   el plástico que se queja mientras la esquina sube y se dobla hacia dentro (1,4 s), con el celo que va cediendo */
function sonTicVentanaMT(at, v = 1) { noiseHit(at, .012, { type: 'highpass', f: 4800, vol: .07 * v }); noiseHit(at, .03, { type: 'bandpass', f: 2600, q: 2.5, vol: .09 * v }); tone(2500, at, .03, .03 * v, 'triangle', 1500, AU.bS, .001);
  tone(300, at + .008, .1, .07 * v, 'sine', 140, AU.bS, .004); noiseHit(at + .008, .07, { type: 'lowpass', f: 700, vol: .06 * v, brown: true, atk: .004 });                 /* el latigazo de la lámina, 8 ms detrás del chasquido: no suman pico */
  noiseHit(at + .04, .02, { type: 'bandpass', f: 3100, q: 3, vol: .06 * v }); noiseHit(at + .04, .01, { type: 'highpass', f: 5200, vol: .04 * v });                           /* y un segundo chasquido, pegado: ti-c */
  ruidoMN(at + .05, 1.4, { type: 'bandpass', f: 1700, f2: 3800, q: 8, vol: .042 * v, vol2: .014 * v, atk: .08, rel: .5 }); const s = planoSV(1100, at + .06, 1.15, .008 * v, 'triangle'); s.frequency.setValueAtTime(1100, at + .06); s.frequency.exponentialRampToValueAtTime(2300, at + 1.25);
  for (let k = 0; k < 7; k++) { const d = .14 + k * .15 * (1 + .12 * k); noiseHit(at + d, .014, { type: 'highpass', f: 3600 + 500 * hsh(k, 77), vol: .045 * v * (1 - k * .1) }); } }
/* la lluvia ENTRA: la bocanada de aire de la calle y el primer golpe de agua en la moqueta */
function sonEntraMT(at, v = 1) { noiseHit(at, .7, { type: 'bandpass', f: 900, f2: 3200, q: .7, vol: .09 * v, atk: .06 }); noiseHit(at, .55, { type: 'highpass', f: 5000, vol: .045 * v, atk: .03 });
  noiseHit(at + .12, .22, { type: 'bandpass', f: 2000, f2: 1000, q: .9, vol: .1 * v }); thump(at + .12, .1 * v, 110); for (let k = 0; k < 6; k++) noiseHit(at + .16 + k * .035, .09, { type: 'bandpass', f: 1500 + hsh(k, 81) * 2600, q: 2.5, vol: .045 * v * (1 - k * .1) }); }
/* el chorro, durante dur: 'suelo' (cae en la moqueta: un siseo con cuerpo y un goteo sordo) · 'plastico' (le da a la Copia en la esquina: más claro, y
   tamborilea) · 'rebosa' (lo que sigue cayendo cuando el vaso ya está lleno: un hilo fino) */
function sonChorroMT(at, dur, v = 1, tipo = 'suelo', seed = 0) { const pl = tipo === 'plastico', rb = tipo === 'rebosa', atk = Math.min(.25, dur * .3), rel = Math.min(.5, dur * .3);
  ruidoMN(at, dur, { type: 'bandpass', f: pl ? 3000 : rb ? 2300 : 1300, q: pl ? 1.4 : 1, vol: (pl ? .02 : rb ? .011 : .024) * v, atk, rel });
  if (!rb) ruidoMN(at, dur, { type: pl ? 'highpass' : 'lowpass', f: pl ? 6000 : 480, vol: (pl ? .007 : .03) * v, brown: !pl, atk, rel });
  for (let d = .05, k = 0; d < dur - .05; k++) { const h = hsh(k, seed + 31), a0 = at + d;
    if (pl) { const f = 1900 + 900 * h; tone(f, a0, .04, .011 * v, 'sine', f * .55); noiseHit(a0, .01, { type: 'bandpass', f: 4200, q: 5, vol: .014 * v }); }
    else if (rb) { const f = 900 + 500 * h; tone(f, a0, .035, .007 * v, 'sine', f * 1.5); }
    else { tone(150 + 70 * h, a0, .05, .014 * v, 'sine', 95); noiseHit(a0, .03, { type: 'bandpass', f: 800 + 900 * h, q: 1.5, vol: .014 * v }); }
    d += (pl ? .09 : rb ? .2 : .13) * (.6 + .8 * hsh(k, seed + 33)); } }
/* el vaso que se llena. nudos = [[segundos desde at, nivel 0…1], …]: el aire que queda en el vaso canta cada vez más agudo (un soplo afinado, con su
   octava y media de cristal) y el borboteo se hace más grave y más lento. atk, rel: lo que tarda en entrar y en irse (para empalmar dos tramos) */
function sonLlenaMT(at, nudos, v = 1, atk = .2, rel = .12) { const ac = AU.ac, dur = nudos[nudos.length - 1][0], g = ac.createGain(), fr = n => 400 * Math.pow(4, clamp(n)); g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + atk); g.gain.setValueAtTime(.05 * v, at + dur - rel); g.gain.linearRampToValueAtTime(0, at + dur); g.connect(AU.bS);
  for (const [m, k, q] of [[1, 1, 11], [2.9, .3, 10]]) { const s = ac.createBufferSource(), bp = ac.createBiquadFilter(), sg = ac.createGain(); s.buffer = AU.white; s.loop = true; bp.type = 'bandpass'; bp.Q.value = q; sg.gain.value = k;
    bp.frequency.setValueAtTime(fr(nudos[0][1]) * m, at); for (const [d, n] of nudos.slice(1)) bp.frequency.exponentialRampToValueAtTime(fr(n) * m, at + d); s.connect(bp); bp.connect(sg); sg.connect(g); s.start(at, hsh(at, m) * 2); s.stop(at + dur + .05); }
  const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; og.gain.value = .11; o.frequency.setValueAtTime(fr(nudos[0][1]), at); for (const [d, n] of nudos.slice(1)) o.frequency.exponentialRampToValueAtTime(fr(n), at + d); o.connect(og); og.connect(g); o.start(at); o.stop(at + dur + .05);
  const niv = d => { for (let i = 1; i < nudos.length; i++) if (d <= nudos[i][0]) return lerp(nudos[i - 1][1], nudos[i][1], (d - nudos[i - 1][0]) / Math.max(.01, nudos[i][0] - nudos[i - 1][0])); return nudos[nudos.length - 1][1]; };
  for (let d = .04, k = 0; d < dur - .05; k++) { const n = niv(d), f = 980 - 520 * n + 260 * hsh(k, 83); tone(f, at + d, .04, .011 * v, 'sine', f * 1.6); d += (.07 + .05 * n) * (.6 + .9 * hsh(k, 85)); } }
/* ---------- foley ---------- */
/* el clavel, que se vuelve a vencer: se desliza (un «fiu» mínimo, hacia abajo) y la flor toca el borde del vaso */
function sonCaeClavelMT(at, v = 1) { tone(980, at, .3, .012 * v, 'sine', 430, AU.bS, .03); noiseHit(at, .26, { type: 'highpass', f: 4200, vol: .006 * v, atk: .1 }); tone(2700, at + .3, .05, .008 * v, 'sine', 2500, AU.bS, .001); noiseHit(at + .3, .008, { type: 'bandpass', f: 3600, q: 5, vol: .014 * v }); }
/* toc: la barra de ayer contra el canto de la mesa: dura como una piedra (madera seca y unas migas) */
function sonTocPanMT(at, v = 1, k = 0) { const p = k % 2 ? .92 : 1; noiseHit(at, .03, { type: 'bandpass', f: 1500 * p, q: 3, vol: .12 * v }); tone(560 * p, at, .05, .06 * v, 'triangle', 410 * p); tone(190, at, .07, .05 * v, 'sine', 120); noiseHit(at, .04, { type: 'lowpass', f: 600, vol: .05 * v, brown: true });
  for (let j = 0; j < 3; j++) noiseHit(at + .06 + .05 * j + .03 * hsh(j, k), .008, { type: 'highpass', f: 5200, vol: .012 * v }); }
/* ¡clic!: las tijeras de Carmen: las hojas que se cierran, el corte del tallo (verde: cruje) y el acero que canta un instante */
function sonClicTalloMT(at, v = 1) { noiseHit(at - .07, .07, { type: 'bandpass', f: 3000, f2: 5200, q: 3, vol: .03 * v, atk: .03 }); noiseHit(at, .01, { type: 'highpass', f: 5000, vol: .1 * v }); tone(3300, at, .02, .04 * v, 'square', 2300, AU.bS, .001);
  noiseHit(at, .03, { type: 'bandpass', f: 1500, q: 2, vol: .06 * v }); tone(4150, at + .01, .1, .009 * v, 'sine', 4100, AU.bS, .001); tone(240, at, .03, .02 * v, 'sine', 160); }
/* un mordisco de torrija: crujiente por fuera (la costra de azúcar: seis chasquidos en 90 ms) y blando por dentro */
function sonMuerdeMT(at, v = 1) { for (let k = 0; k < 6; k++) noiseHit(at + k * .015 + .008 * hsh(k, 91), .012, { type: 'highpass', f: 3200 + 2600 * hsh(k, 93), vol: .07 * v * (1 - k * .1) });
  noiseHit(at + .02, .13, { type: 'lowpass', f: 650, vol: .09 * v, brown: true, atk: .02 }); noiseHit(at + .03, .12, { type: 'bandpass', f: 520, f2: 300, q: 1.5, vol: .05 * v, atk: .02 }); tone(170, at + .02, .1, .03 * v, 'sine', 110); }
/* masticar con la boca cerrada: blando, con un crujidito cada vez menor */
function sonMasticaMT(at, v = 1, k = 0) { noiseHit(at, .09, { type: 'lowpass', f: 560 + 80 * (k % 2), vol: .06 * v, brown: true, atk: .02 }); tone(150 + 20 * (k % 2), at, .07, .02 * v, 'sine', 110); noiseHit(at + .02, .01, { type: 'highpass', f: 3800, vol: .028 * v / (1 + k) }); }
/* snif: Blas huele (dur: .16 corto; .5, hondo) */
function sonSnifMT(at, v = 1, dur = .16) { noiseHit(at, dur, { type: 'bandpass', f: 1300, f2: 2700, q: 2.2, vol: .05 * v, atk: dur * .45 }); noiseHit(at, dur, { type: 'highpass', f: 5200, vol: .012 * v, atk: dur * .5 }); }
/* un ronquido de cartón: pequeño (entra áspero, sale silbando) */
function sonRoncaMT(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), lp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), d = .7; o.type = 'sawtooth'; o.frequency.setValueAtTime(84, at); o.frequency.linearRampToValueAtTime(72, at + d);
  lp.type = 'bandpass'; lp.frequency.value = 420; lp.Q.value = 1.2; am.gain.value = .55; l.type = 'sawtooth'; l.frequency.value = 23; lg.gain.value = .45; l.connect(lg); lg.connect(am.gain);
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.04 * v, at + d * .5); g.gain.linearRampToValueAtTime(0, at + d); o.connect(lp); lp.connect(am); am.connect(g); g.connect(AU.bS); o.start(at); l.start(at); o.stop(at + d + .05); l.stop(at + d + .05);
  noiseHit(at, d, { type: 'bandpass', f: 700, q: 1.5, vol: .012 * v, atk: d * .5 }); tone(980, at + d + .25, .5, .006 * v, 'sine', 760, AU.bS, .15); noiseHit(at + d + .25, .5, { type: 'bandpass', f: 2600, q: 3, vol: .008 * v, atk: .2 }); }
/* una maceta de barro que se posa (madera o piedra): el golpe, el barro que canta corto y la tierra */
function sonMacetaMT(at, v = 1) { thump(at, .13 * v, 170); for (const [f, k, d] of [[720, .03, .14], [1130, .016, .1], [1790, .006, .07]]) tone(f, at, d, k * v, 'sine', f * .99, AU.bS, .002); noiseHit(at, .03, { type: 'bandpass', f: 1300, q: 1.5, vol: .06 * v }); noiseHit(at + .03, .1, { type: 'highpass', f: 3500, vol: .012 * v, atk: .03 }); }
/* la cafetera sirve en un vaso de cartón: la bomba, el chorro (el vaso se llena: sube) y las tres gotas del final. dur ≈ 1,1 s */
function sonCafeMT(at, dur = 1.1, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2400, q: 4, vol: .06 * v }); planoSV(100, at + .03, dur - .1, .008 * v, 'sawtooth'); planoSV(151, at + .03, dur - .1, .004 * v, 'square');
  ruidoMN(at + .08, dur - .1, { type: 'bandpass', f: 650, f2: 1500, q: 3, vol: .035 * v, atk: .08, rel: .12 }); ruidoMN(at + .08, dur - .1, { type: 'lowpass', f: 500, vol: .02 * v, brown: true, atk: .08, rel: .12 });
  for (let k = 0; k < 3; k++) { const f = 1100 + 150 * k; tone(f, at + dur + .1 + k * .19, .04, .012 * v * (1 - k * .25), 'sine', f * 1.5); } }
/* los frenos del siete: el chirrido corto y el aire */
function sonFrenaMT(at, v = 1) { tone(2300, at, .35, .008 * v, 'sine', 1900, AU.bS, .05); noiseHit(at + .3, .5, { type: 'highpass', f: 3200, vol: .05 * v, atk: .03 }); noiseHit(at + .3, .4, { type: 'bandpass', f: 1500, q: .8, vol: .03 * v, atk: .02 }); thump(at + .32, .1 * v, 80); }
/* gorriones: un corro que discute (de 4 a 7 píos cortos, que bajan y suben), lejos */
function sonGorrionesMT(at, v = 1, seed = 0) { const n = 4 + Math.floor(hsh(seed, 3) * 4); let d = 0; for (let k = 0; k < n; k++) { const f = 3300 + 1500 * hsh(k, seed + 5), w = .009 * v * (.5 + .5 * hsh(k, seed + 7));
    tone(f, at + d, .035, w, 'sine', f * .72, AU.bA, .004); tone(f * .75, at + d + .035, .03, w * .8, 'sine', f * 1.05, AU.bA, .004); d += .075 + .09 * hsh(k, seed + 9); } }
/* ---------- los instantes exactos (para las escenas) ---------- */
/* SON_MT, por escena. Arriba: tac (un «tac» de la Copia: 0,6 s) · hilo [empieza, se corta, compás] (el hilo musical de las plantas 100 y 30, seguido) · blas (cada vez que
   suena su motivo antes de una pregunta: empieza 0,34 s antes de la primera letra) · entra (= MTGOT.entra).
   MTPRO · hilo · ding (el ding-dong, 1,3 s) · petalo (se suelta) · petaloSuelo (toca la mesa) · endereza (EL TAC de la esquina contra el tallo) · cae (se vuelve a vencer) ·
     enderezas, caes: LAS DOS VECES (suenan las dos: tac… fiu… tac… fiu) · pregunta (su motivo) · tic (la esquina de la funda de la flor de Blas) · aprieta (plop) · tacAtras (la
     Copia) · letrero [CLAVEL: CAMBIA, PREVISIÓN: MARTES, ¿CONSERVAR?] · escribe [de, a] (el boli en el avión) · ascensor · bus (al ralentí, abajo) · busPuerta · busSale (arranca).
   MTTTL · papel (entra la circular) · motivo [t, t, t] (la · sol · ¿do?, cada nota a `nota` segundos; la tercera vez solo dos notas) · sello (¡PAM!, donde iba la tercera nota) ·
     petalo (se suelta) · petaloPapel = golpe (se posa en el papel y suena la nota que faltaba).
   MTALM · campanas (las diez, lejos) · bus (al ralentí) · busPara (se apaga) · busPuerta · avion (el papel) · pan [toc, toc] · clic (las tijeras cortan el tallo) · apunta,
     apuntaFin (el lápiz de Alba) · temaRamiro, temaRamiroFin (un compás).
   MTFUE · lluvia (desde el primer cuadro) · busLlega (se le oye venir) · frena (parado: el aire de los frenos) · puerta · pregunta · nota (desdobla el papel) · pano (lo levanta) ·
     doradas (las torrijas: tres notas) · muerde (EL mordisco) · mastica [5] · pasos · busSale · ascensor (se cierran las puertas; el «ding» de arriba es MTTOR.ascensor).
   MTTOR · ascensor (ding: llega) · fuente (la posa en la moqueta) · ding (megafonía) · registra [ficha, ficha] · ofrece (el plato, delante de la Copia) · tacPara (su tac: empieza
     a devolverlo, y se para) · pregunta · nota (la de Carmen) · bies [EN BIES: 45°, ESQUINA: DISPONIBLE] · canto (se pone de canto: ñic) · corta (¡TAC!) · tallito (toca la moqueta) ·
     vaso (AGUA: 9 %) · lluvia, lluviaFin (el ventanal: la lluvia se oye más cerca entre los dos) · idea (una nota).
   MTGOT · gotas: EL INSTANTE DE CADA ¡PLIC! (la gota se suelta `gotaCae` segundos antes; las `gotasVaso` primeras caen en el vaso; las demás, cuando Blas ya ha bajado, en el
     cartón de las cajas) · hincha [[t, dur]…] (el plástico de la ventana se hincha con el viento) · pregunta · ritmo [AGUA: 10 %, A ESTE RITMO: JUEVES] · ding · tacsGira [t, t]
     (se vuelve hacia el ascensor) · tacsVa [6] (y se va; el último, justo antes de `para`) · baja (Blas cae en la moqueta) · posaVaso · afirma [la, sol, fa] (SU AFIRMACIÓN,
     sobre «Esta no.») · atasco [por, por, por] (dentro de la línea) · atascoSigue (la megafonía sigue atascada sola) · atascoClic (el clic que la corta) · duda [¿CONSERVAR?
     empieza a parpadear, se escribe ¿REGAR?] · mira [la cafetera, el vaso de café, la ventana] (una nota por mirada) · cafetera (el chorro de café: 1,1 s) · sube (dos pasos en el
     cartón) · cruje [3] (el calor: chasquidos pequeños) · tic (¡TIC!: la esquina de la ventana; se dobla durante 1,4 s) · entra = corte (LA LLUVIA ENTRA y el hilo musical se
     corta) · asienta (la lluvia baja un poco: empiezan a hablar) · tacs [t, t, t] (la Copia va al chorro) · moja (el chorro le da en el plástico) · cae (la primera agua en el
     vaso) · tema, temaFin (su tema: «Yo me mojo.») · llena [de, a] (AGUA: 30 → 100 %: el tono sube deprisa) · lleno (AGUA: 100 %: destello) · nivel0, nivel [[t, nivel]…] (lo que
     dibuja sonNivelMT) · ronca, roncas [t, t].
   MTEPI · ding · cinta (la megafonía se para en «idén…») · cuenta [5] (cuenta las incidencias) · petalo (se suelta) · petaloSuelo · pregunta · snif, snifs [corto, hondo] ·
     cursor [aparece OLOR: NO CONSTA —SIN SONIDO—, «...¿A qué?»] · calla [de, a] (ni un evento, ni lluvia) · gota (LA gota, en el vaso) · gotas (todas las del epílogo: le gotean
     a la Copia dentro del vaso; la última, 0,75 s antes del negro) · tocaFlor (ñic) · tacha (la raya sobre CONSERVACIÓN: 0,45 s) · texto, escribe [R, I, E, G, O] · anade [de, a]
     («TODOS LOS DÍAS. A LAS SEIS.») · firma [de, a] · sello · querer [se tacha ¿CONSERVAR?, REGAR sin interrogación] · petalos3 [t, t, t] (a la funda) · funda (la cierra) ·
     muerde · mastica [4].
   MTFIN · campanas · bus · busPara · busPuerta · nota (el avión) · fuente (la loza, en el puesto) · funda (la saca) · pregunta (el motivo de Blas, de lejos, cuando Alba lee la
     442) · maceta (la posa en el puesto) · temaRamiro, temaRamiroFin · banco (se sienta) · posa (la maceta, a su lado) · cuac.
   MTCAR · papel · tema · compases [4] · sello (el uno del tercer compás) · escribe [de, a] («(a las diez de la noche)») · golpe (el acorde final) · gota (la última). */
const SON_MT = (() => { const P = MTPRO, T = MTTTL, A = MTALM, F = MTFUE, O = MTTOR, G = MTGOT, X = MTEPI, N = MTFIN, K = MTCAR, q = TEMACOP_SV.q, r2 = r2MT, e16 = HILO_MN.q / 4;
  const tacs = (t0, n, paso = q) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso)), mas = (t0, Ls) => Ls.map(d => r2(t0 + d));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005);
  const antes = t => r2(t - 3 * BLAS_MT.e8 - .01);                                                                       /* el motivo de Blas cabe en el hueco de antes de su pregunta: la tercera nota cae 0,12 s antes de la primera letra */
  /* el hilo musical: [empieza, se corta, el compás del bucle por el que empieza]: se corta en el uno de su bucle de cuatro compases (10 s) */
  const hiloDe = (desde, corte) => { const m = Math.floor((corte - desde) / e16); return [r2(corte - m * e16), r2(corte), ((64 - m % 64) % 64) / 16]; };
  /* PRÓLOGO · la planta 100, lunes a las seis */
  const petalo = r2(P.petalo + .6), MTPRO_ = { hilo: hiloDe(P.cien, P.bus), ding: r2(P.buenos - 1.45), petalo, petaloSuelo: r2(petalo + 1.5),
    endereza: r2(P.endereza + .75), cae: r2(P.endereza + 1.65), enderezas: mas(P.endereza, [.75, 2.25]), caes: mas(P.endereza, [1.65, 3.0]),
    pregunta: [P.p431, P.p432, P.p433].map(antes), tic: r2(P.tic + .9), aprieta: r2(P.tic + 1.65), tacAtras: r2(P.tic + 2.15), letrero: mas(P.letrero, [.3, 1.25, 2.2]), escribe: mas(P.avion, [.3, 1.9]),
    ascensor: r2(P.avionLE - .25), bus: r2(P.bus + .1), busPuerta: r2(P.bus + .7), busSale: r2(P.bus + 1.5) };
  /* TÍTULOS: el motivo de Blas dos veces; a la tercera, el sello cae donde iba la tercera nota; el pétalo se suelta, y al posarse da esa nota */
  const e8t = .2, MTTTL_ = { papel: r2(T.A + .4), motivo: mas(T.A, [1.2, 2.9, 4.6]), nota: e8t, sello: r2(T.A + 4.6 + 2 * e8t), petalo: r2(T.A + 6.0), petaloPapel: r2(T.A + 7.5), golpe: r2(T.A + 7.5) };
  /* PAN DE AYER · Almagre, lunes a las diez */
  const tr1 = r2(A.yolollevo - .1), MTALM_ = { campanas: tacs(A.A + .7, 10, 1.15), bus: r2(A.A + .2), busPara: r2(A.plaza + 1.6), busPuerta: r2(A.plaza + .4), avion: r2(A.avion - .25), pan: mas(A.pan, [.45, .85]), clic: r2(A.tallo + .95),
    apunta: r2(A.apunta + .25), apuntaFin: r2(A.apunta + 1.15), temaRamiro: tr1, temaRamiroFin: r2(tr1 + 4 * SB) };
  /* LA FUENTE · la parada de Rejilla, la una y media, lloviendo */
  const muerde = r2(F.muerde + 1.0), MTFUE_ = { lluvia: r2(F.A), busLlega: r2(F.llega - 1.4), frena: r2(F.llega + 1.9), puerta: r2(F.puerta + .3), pregunta: [antes(F.p434)], nota: r2(F.nota + .3), pano: r2(F.destapa + .5), doradas: r2(F.destapa + .95),
    muerde, mastica: mas(muerde, [.55, .95, 1.35, 1.75, 2.15]), pasos: r2(F.sube + .3), busSale: r2(F.sube + .2), ascensor: r2(F.sube + .7) };
  /* UN DEDO DE TALLO · la planta 100, las dos */
  const MTTOR_ = { ascensor: r2(O.cien - .1), fuente: r2(O.cien + .75), ding: r2(O.alimento - 1.45), registra: mas(O.registra, [.3, 1.1]), ofrece: r2(O.ofrece + .7), tacPara: r2(O.ofrece + 1.7), pregunta: [O.p435, O.p436, O.p437].map(antes), nota: r2(O.carmen + .3),
    bies: mas(O.bies, [.3, 1.3]), canto: r2(O.corta + .5), corta: r2(O.corta + 1.5), tallito: r2(O.corta + 1.95), vaso: r2(O.vaso + .35), lluvia: r2(O.lluvia), lluviaFin: r2(O.llueveE), idea: r2(O.idea + .5) };
  /* GOTA A GOTA · la planta 30, las dos y media */
  const tic = r2(G.tic + 1.15), entra = r2(G.chorro), baja = r2(G.para + .3);
  const gotas = (() => { const L = [r2(G.gota1 + 1.6)], hasta = (t1, k0) => { const t0 = L[L.length - 1], n = Math.max(1, Math.round((t1 - t0) / 2.45)), paso = (t1 - t0) / n; for (let j = 1; j < n; j++) L.push(r2(t0 + j * paso + .46 * (hsh(k0 + j, 7) - .5))); L.push(r2(t1)); };
    hasta(G.gota2 + 1.9, 0); hasta(G.gota3 + .1, 3); hasta(tic - 1.9, 11); return L; })();
  const dA = linea(G.atasco), rA = dA ? revLineaMT(dA.txt, dA.mood) : [0], pors = dA ? [...dA.txt.matchAll(/por/gi)].map(m => m.index).slice(-3) : [], atasco = dA && pors.length === 3 ? pors.map(i => r2(dA.t + rA[i])) : mas(G.atascoE, [-2.6, -1.5, -.7]);
  const atascoSigue = r2(dA ? dA.t + rA[rA.length - 1] + .06 : G.atascoE - .25), cae = r2(G.tacs + 2.65), llena = mas(G.llena, [.2, 5.0]), tema = r2(G.yomemojo - .08);
  const gotasVaso = gotas.filter(t => t < baja).length, nivel0 = r2(.09 + .0025 * gotasVaso);                              /* cada gota sube el vaso un cuarto de punto: de 9 % a 12 % */
  const MTGOT_ = { gotas, gotasVaso, gotaCae: .22, hincha: [[r2(G.treinta + 1.0), 2.4], [r2(G.encendida + .4), 2.2], [r2(G.todotiene - .3), 2.4]], pregunta: [G.p438, G.p439, G.p439b].map(antes), ritmo: mas(G.ritmo, [.2, 1.0]), ding: r2(G.sigue - 1.42),
    tacsGira: mas(G.gira, [.6, 1.2]), tacsVa: tacs(G.gira + 1.8, 6), baja, posaVaso: r2(G.para + .95), afirma: mas(G.estano, [.1, .6, 1.1]), atasco, atascoSigue, atascoClic: r2(G.duda + 1.3), duda: mas(G.duda, [.4, 2.1]), mira: mas(G.cafe, [.3, 1.1, 1.9]),
    cafetera: r2(G.sube + .3), sube: r2(G.sube + 1.7), cruje: mas(tic, [-1.0, -.55, -.25]), tic, entra, corte: entra, asienta: r2(G.elvaso - .15), tacs: mas(G.tacs, [.3, .9, 1.5]), moja: r2(G.tacs + 1.95), cae, tema, temaFin: r2(tema + 8 * q), llena, lleno: llena[1],
    nivel0, nivel: [[cae, nivel0], [llena[0], .3], [llena[1], 1]], ronca: r2(G.duerme + 1.2), roncas: mas(G.duerme, [1.2, 3.4]) };
  /* HUELE · la planta 100, martes a las seis. gotas: lo que le gotea a la Copia, dentro del vaso (ninguna de `cursor` a «...¿A qué?», salvo LA gota) */
  const gota = r2(X.cursor + 2.0), gotasE = (() => { const L = []; let t = X.cien + .9, k = 0; while (t < X.END - 2.5) { if (t < X.cursor - 1.4 || t > X.aqueE + .6) L.push(r2(t)); t += 5 + 2.6 * hsh(k++, 17); } L.push(gota, r2(X.END - .75)); return L.sort((a, b) => a - b); })();
  const muerde2 = r2(X.ultima + .7), MTEPI_ = { ding: r2(X.buenos - 1.45), cinta: r2(X.buenosE - .28), cuenta: mas(X.parte + .3, [0, .25, .5, .75, 1.0]), petalo: r2(X.petalo + .6), petaloSuelo: r2(X.petalo + 2.1), pregunta: [X.p440, X.p441].map(antes),
    snif: r2(X.huele + 1.1), snifs: mas(X.huele, [1.1, 1.6]), cursor: [r2(X.cursor + .3), r2(X.aque)], calla: [r2(X.cursor), r2(X.aque)], gota, gotas: gotasE, tocaFlor: r2(X.lunes + .7),
    tacha: r2(X.firma + .3), texto: 'RIEGO', escribe: mas(X.firma + 1.1, [0, .3, .6, .9, 1.2]), anade: mas(X.firma, [2.6, 3.5]), firma: mas(X.firma, [3.7, 4.7]), sello: r2(X.firma + 5.05), querer: mas(X.querer, [.3, 1.3]),
    petalos3: mas(X.petalos, [.4, .9, 1.4]), funda: r2(X.petalos + 2.1), muerde: muerde2, mastica: mas(muerde2, [.55, .95, 1.35, 1.75]) };
  /* SE DICE GRACIAS · Almagre, martes a las diez */
  const d442 = linea(N.p442), cita = d442 ? Math.max(0, d442.txt.indexOf('«')) : 17, tr2 = r2(N.yolallevo - .1);
  const MTFIN_ = { campanas: tacs(N.A + .7, 10, 1.15), bus: r2(N.A + .2), busPara: r2(N.plaza + 1.6), busPuerta: r2(N.plaza + .4), nota: r2(N.nota - .2), fuente: r2(N.fuente + .5), funda: r2(N.fuente + 1.3),
    pregunta: [antes(d442 ? d442.t + revLineaMT(d442.txt, d442.mood)[cita] : N.p442 + 1.07)], maceta: r2(N.maceta + .7), temaRamiro: tr2, temaRamiroFin: r2(tr2 + 4 * SB), banco: r2(N.banco + .8), posa: r2(N.banco + 1.6), cuac: r2(N.cuac + .35) };
  /* CARTEL: el tema de Ramiro (cuatro compases); el sello, en el uno del tercero; «(a las diez de la noche)», a boli, en el cuarto; el golpe; y una gota */
  const k0 = r2(K.A + .6), golpe = r2(k0 + 16 * SB), MTCAR_ = { papel: r2(K.A + .3), tema: k0, compases: tacs(k0, 4, SB * 4), sello: r2(k0 + 8 * SB), escribe: [r2(k0 + 12 * SB), r2(k0 + 15.5 * SB)], golpe, gota: r2(golpe + 1.9) };
  const hilo = hiloDe(O.cien + .2, entra);                                                                                /* el mismo hilo en la planta 100 y en la 30: no para entre las dos */
  const blas = [].concat(MTPRO_.pregunta, MTFUE_.pregunta, MTTOR_.pregunta, MTGOT_.pregunta, MTEPI_.pregunta);            /* cada vez que suena su motivo (empieza; dura 0,33 s) */
  return { tac: q, hilo, blas, entra,                                                                                    /* un «tac» de la Copia (0,6 s) · el hilo de las dos plantas · el motivo de Blas · la lluvia entra */
    MTPRO: MTPRO_, MTTTL: MTTTL_, MTALM: MTALM_, MTFUE: MTFUE_, MTTOR: MTTOR_, MTGOT: MTGOT_, MTEPI: MTEPI_, MTFIN: MTFIN_, MTCAR: MTCAR_ }; })();
/* el nivel del agua del vaso que suena en t (0…1): .09 al llegar a la planta 30 (AGUA: 9 %), un cuarto de punto más por cada gota que cae dentro (AGUA: 10 % en `ritmo`;
   .12 cuando Blas lo deja en el suelo), .3 cuando empieza `llena` y 1 en `lleno` */
function sonNivelMT(t) { const G = SON_MT.MTGOT, L = G.nivel; if (t <= L[0][0]) return .09 + .0025 * faseSonMT(t, G.gotas.slice(0, G.gotasVaso)).n;
  for (let i = 1; i < L.length; i++) if (t <= L[i][0]) return lerp(L[i - 1][1], L[i][1], (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return 1; }
/* ---------- la partitura ---------- */
function filmEventsMT() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); }, Y = SON_MT, q = Y.tac, bar = q * 4;
  const P = Y.MTPRO, T = Y.MTTTL, A = Y.MTALM, F = Y.MTFUE, O = Y.MTTOR, G = Y.MTGOT, X = Y.MTEPI, N = Y.MTFIN, K = Y.MTCAR;
  const e16 = HILO_MN.q / 4, hiloTramo = (H, a0, b0, v) => { const j0 = Math.max(0, Math.ceil((a0 - H[0]) / e16 - .001)); hiloMusicalMN(E, H[0] + j0 * e16, Math.min(b0, H[1]), { v, c0: (Math.round(H[2] * 16) + j0) / 16 }); };   /* un tramo del hilo musical, sin perder el compás */
  const pasos = (t, n = 3, v = .3, dt = .24, f = 620) => S(t, n, dt, (a, k) => stepTap(a, v * (1 - k * .08), f + k * 40));
  const pips = (Ls, n, v) => Ls.forEach((t, k) => at(t, a => sonPipsCV(a, Array.isArray(n) ? n[k] : n, v)));
  const motivos = (Ls, v = .32) => Ls.forEach(t => at(t, a => motivoBlasMT(a, v)));
  const cadaSeg = (a0, b0, f) => { for (let t = a0, k = 0; t < b0; t += 1, k++) { const kk = k; at(t, a => f(a, kk)); } };
  const gorriones = (a0, b0, v = 1) => { for (let t = a0, k = 0; t < b0; k++) { const kk = k; at(t, a => sonGorrionesMT(a, v, kk + a0)); t += 1.3 + 2.6 * hsh(k, a0); } };
  const campanadas = Ls => Ls.forEach((t, k) => at(t, a => sonCampanaCV(a, .2 - .012 * k)));
  /* las voces: la megafonía, enlatada (megaVozMT en lugar de su bleep); Blas, más presente (habla bajito casi siempre, en plantas vacías); y «...¿A qué?»: la Copia habla plano
     desde que existe; en su primera pregunta propia, y solo en esa, las dos últimas letras suben */
  const B = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = d => B.filter(b => b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001);
  for (const d of DLG) { if (d.who === 'megafonia') for (const b of deLinea(d)) { b.mute = true; at(b.t, a => megaVozMT(a, b, 1.3)); }
    if (d.who === 'blas') for (const b of deLinea(d)) { b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * (d.mood === 'bajito' ? 1.8 : 1.1); if (d.mood === 'bajito') { b.dur0 = b.dur0 ?? b.dur; b.dur = b.dur0 * 1.4; } }
    if (d.t >= MTALM.A && d.t < MTALM.END || d.t >= MTFIN.A) for (const b of deLinea(d)) { b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * 1.12; b.dur0 = b.dur0 ?? b.dur; b.dur = b.dur0 * 1.25; } }
  const dq = DLG.find(x => Math.abs(x.t - MTEPI.aque) < .005); if (dq) { const L = deLinea(dq); L.forEach((b, i) => { b.f0 = b.f0 ?? b.f; b.f = b.f0 * (i === L.length - 1 ? 1.26 : i === L.length - 2 ? 1.12 : 1); }); }
  /* UN PÉTALO: la planta 100, lunes a las seis: el hilo musical gris, para nadie, y la lluvia lejísimos. Ding-dong y el parte. Se suelta un pétalo y toca la mesa (casi nada). La Copia
     endereza el clavel con la esquina (tac)… y se vuelve a vencer; otra vez (tac)… y otra vez. El motivo de Blas antes de cada pregunta. ¡Tic!: el vapor del café le levanta la esquina
     a la funda de su flor; la aprieta (plop); la Copia, un tac atrás. Su letrero; el avión, a boli; el ascensor; y abajo, el siete de las seis y media, que se va */
  hiloTramo(P.hilo, 0, 999, .11); at(P.ding, a => dingMN(a, .7)); at(P.petaloSuelo, a => sonPetaloNC(a, 1.2));
  P.enderezas.forEach((t, k) => at(t, a => tacSV(a, .3, k, .5))); P.caes.forEach((t, k) => at(t, a => sonCaeClavelMT(a, 1 - .15 * k))); motivos(P.pregunta);
  at(P.tic, a => ticEsquinaTN(a, .7)); at(P.aprieta, a => sonPlopCV(a, .6)); at(P.tacAtras, a => tacSV(a, .4, 1, .6)); pips(P.letrero.slice(0, 2), [14, 17], .5); at(P.letrero[2], a => sonDefNC(a, 0, .7));
  at(P.escribe[0], a => garabatoMN(a, 9, .7)); at(P.ascensor, a => { campanaAsc(a, .4); noiseHit(a + .2, .35, { type: 'bandpass', f: 700, f2: 420, q: 1, vol: .035, atk: .1 }); });
  at(P.bus, a => sonBusCV(a, MTPRO.END - P.bus - .2, .42, { sale: P.busSale - P.bus })); at(P.busPuerta, a => puertaBusJ(a, .5));
  /* TÍTULOS: la circular entra (papel plastificado). El motivo de Blas, despacio: la · sol · ¿do?; otra vez, un tono arriba; y a la tercera, la · sol · y ¡PAM!: el sello cae donde iba
     la nota. El pétalo se suelta; cuando se posa en el papel, da él la nota que faltaba (y debajo, un acorde que no decide) */
  at(T.papel, a => { papeletaSndSV(a, .6); nicSV(a + .38, .3); }); at(T.motivo[0], a => { motivoBlasMT(a, .45, { e8: T.nota }); pizzMN(41, a, .4, .5); }); at(T.motivo[1], a => { motivoBlasMT(a, .45, { e8: T.nota, tr: 2 }); pizzMN(43, a, .4, .5); });
  at(T.motivo[2], a => { motivoBlasMT(a, .45, { e8: T.nota, n: 2 }); pizzMN(36, a, .4, .5); }); at(T.sello, a => sonSelloNC(a, .9)); at(T.golpe, a => { sonPetaloNC(a, 1.5); mbox(84, a + .03, .42); mbox(72, a + .05, .16); pad([48, 55, 58, 65], a + .03, 2.6, .35); });
  /* PAN DE AYER: Almagre a las diez: gorriones, la fuente, las diez en el reloj de la torre (lejos); el siete, que acaba de llegar, se apaga. El avión de Blas. Toc, toc: la barra de
     ayer contra el canto del puesto. ¡Clic!: las tijeras. Alba apunta. Y en «Yo lo llevo.», un compás del tema de Ramiro, muy bajito */
  gorriones(MTALM.A + .3, MTALM.END - .4, 1.8); campanadas(A.campanas); at(A.bus, a => sonBusCV(a, A.busPara - A.bus + 1.2, .3)); at(A.busPuerta, a => puertaBusJ(a, .4)); at(A.avion, a => paperFlip(a, .5));
  A.pan.forEach((t, k) => at(t, a => sonTocPanMT(a, .8, k))); at(A.clic, a => sonClicTalloMT(a, .8)); at(A.apunta, a => garabatoMN(a, 7, .6)); theme(E, A.temaRamiro, A.temaRamiroFin - .02, { v: .22 });
  /* LA FUENTE: la calle de Rejilla, de madrugada: la lluvia, con cuerpo, y sobre la marquesina. El siete viene, frena y abre. La nota de Rosa. El paño; las torrijas (tres notas de
     caja de música: lo único dorado). El mordisco: crujiente y blando; mastica. Se va con la fuente; el siete arranca; el ascensor */
  for (let t = MTFUE.A + .2, k = 0; t < MTFUE.END - .3; k++) { const tt = t; at(tt, a => lluviaGolpeTN(a, .22)); t += .55 + .6 * hsh(k, 61); }
  at(F.busLlega, a => sonBusCV(a, MTFUE.END - .15 - F.busLlega, .55, { llega: F.frena - F.busLlega, sale: F.busSale - F.busLlega })); at(F.frena, a => sonFrenaMT(a, .7)); at(F.puerta, a => puertaBusJ(a, .6)); motivos(F.pregunta);
  at(F.nota, a => pliegueMN(a, .7)); at(F.pano, a => cloth(a, .3, .5)); S(F.doradas, 3, .13, (a, k) => mbox([77, 81, 84][k], a, .3)); at(F.doradas, a => pad([53, 57, 60], a, 1.8, .3));
  at(F.muerde, a => sonMuerdeMT(a, 1)); F.mastica.forEach((t, k) => at(t, a => sonMasticaMT(a, .9, k))); pasos(F.pasos, 4, .22, .28); { const tA = Math.max(F.ascensor, MTFUE.END - .7); at(tA, a => ascensorSV(a, O.ascensor - tA, .5)); }   /* el ascensor entra con el fundido a negro (en la calle no hay ascensor que ver): de puente a la planta 100 */
  /* UN DEDO DE TALLO: la planta 100, las dos: el hilo musical, la lluvia lejísimos. La fuente, en la moqueta, y ding-dong: «Incidencia.» La megafonía registra (dos fichas). El plato;
     la Copia empieza a devolverlo (tac)… y se para. La nota de Carmen. Su letrero. De canto (ñic) y ¡TAC!: el corte; el dedo de tallo toca la moqueta. AGUA: 9 %. El ventanal: la
     lluvia, más cerca. Y una nota: la idea */
  hiloTramo(Y.hilo, 0, MTTOR.END, .11); hiloTramo(Y.hilo, MTTOR.END, 999, .09); pasos(O.ascensor + .25, 3, .2, .22); at(O.fuente, a => { sonPlatoNC(a, .35); thump(a, .05, 150); }); at(O.ding, a => dingMN(a, .7));
  O.registra.forEach((t, k) => at(t, a => { sonChucNC(a, .5, k); sonPipNC(a + .2, .5); })); at(O.ofrece, a => sonPlatoNC(a, .5)); at(O.tacPara, a => tacSV(a, .35, 0, .6)); motivos(O.pregunta);
  at(O.nota, a => pliegueMN(a, .7)); pips(O.bies, [12, 19], .5); at(O.canto, a => nicSV(a, .6)); at(O.corta, a => { tacSV(a, .6, 0, .35); noiseHit(a, .018, { type: 'highpass', f: 4200, vol: .06 }); tone(1700, a, .04, .03, 'triangle', 800); });
  at(O.tallito, a => { sonPetaloNC(a, 2); tone(900, a + .01, .03, .008, 'sine', 600); sonPetaloNC(a + .16, 1); }); at(O.vaso, a => sonPipsCV(a, 9, .5));
  cadaSeg(O.lluvia + .3, O.lluviaFin, (a, k) => sonLluviaPlastMT(a, .5, k + 300, 5)); at(O.idea, a => mbox(84, a, .25));
  /* GOTA A GOTA: la planta 30: el hilo musical, la lluvia detrás del plástico (el rumor, el tamborileo, el silbido del agujerito) y LAS GOTAS: cada una, su ¡plic! en el vaso; cuando
     Blas baja, siguen cayendo en el cartón. El letrero; ding-dong; tac, tac: la Copia se vuelve y se va (seis tacs más) hasta que Blas salta de las cajas. SU AFIRMACIÓN: la · sol · fa,
     una vez. El atasco, y el clic. ¿CONSERVAR? parpadea; ¿REGAR? Tres miradas: la · sol · ¿do? La cafetera; sube. El plástico cruje, ¡TIC!, se dobla… Y ENTRA LA LLUVIA: se corta el
     hilo musical, se abren los agudos, el chorro da en la moqueta. Tac, tac, tac; el chorro en su plástico; el agua en el vaso. «Yo me mojo.»: SU TEMA. El vaso se llena: el
     tono sube. AGUA: 100 %. Blas ronca */
  cadaSeg(MTGOT.A + .1, G.entra, (a, k) => sonLluviaPlastMT(a, .75, k, 8)); G.hincha.forEach(([t, d], k) => at(t, a => plastVentanaTN(a, d, .45 + .1 * k)));
  G.gotas.forEach((t, k) => at(t, a => k < G.gotasVaso ? sonPlicMT(a, .8, sonNivelMT(t), k) : sonPofMT(a, .8, k))); motivos(G.pregunta); pips(G.ritmo, [10, 20], .5); at(G.ding, a => dingMN(a, .65));
  G.tacsGira.concat(G.tacsVa).forEach((t, k) => at(t, a => tacSV(a, .45 - .02 * k, k, .55))); at(G.baja, a => { boxThud(a, .25); cloth(a - .12, .2, .3); }); at(G.posaVaso, a => { tone(1900, a, .1, .012, 'sine', 1880); thump(a, .04, 190); });
  at(G.afirma[0], a => motivoBlasMT(a, .45, { afirma: true, e8: G.afirma[1] - G.afirma[0] })); at(G.atascoSigue, a => sonAtascoMT(a, G.atascoClic - G.atascoSigue, .8));
  for (let t = G.duda[0], k = 0; t < G.duda[1] - .2; t += .55, k++) at(t, a => sonPipNC(a, .5, 1175)); at(G.duda[1], a => sonDefNC(a, 2, .7));
  G.mira.forEach((t, k) => at(t, a => { mbox(BLAS_MT.pregunta[k], a, k === 2 ? .38 : .3); if (k === 2) mbox(96, a + .02, .07); }));
  at(G.cafetera, a => sonCafeMT(a, 1.1, .8)); S(G.sube, 2, .42, (a, k) => boxThud(a, .16 - .03 * k)); G.cruje.forEach((t, k) => at(t, a => ticEsquinaTN(a, .16 + .09 * k)));
  at(G.tic, a => sonTicVentanaMT(a, 1.3)); at(G.entra, a => { click(a, 1.2); sonEntraMT(a, 1); });
  cadaSeg(G.entra + .15, MTGOT.END, (a, k) => sonSalpicaMT(a, 1, k, 13)); at(G.entra + .1, a => sonChorroMT(a, G.moja - G.entra + .1, .85, 'suelo', 1));
  G.tacs.forEach((t, k) => at(t, a => tacSV(a, .5, k, .45))); at(G.moja - .3, a => nicSV(a, .5, .9)); at(G.moja, a => { gotaSV(a, .6); sonChorroMT(a, G.llena[0] - G.moja + .4, 1, 'plastico', 2); }); at(G.llena[0], a => sonChorroMT(a, MTGOT.END - G.llena[0], 1, 'plastico', 4));
  at(G.cae, a => { sonPlicMT(a, 1, G.nivel0, 99); sonLlenaMT(a, [[0, G.nivel0], [G.llena[0] - G.cae + .15, .3]], 1, .2, .3); }); at(G.llena[0] - .15, a => sonLlenaMT(a, [[0, .3 - .0001], [.3, .3], [G.lleno - G.llena[0] + .15, 1]], 1, .3, .12)); temaCopiaSV(E, G.tema, G.temaFin - .02, { forma: [0, 1], una: true, v: .3 });
  at(G.lleno, a => { sonPlicMT(a, .8, 1, 98); mbox(86, a + .05, .3); mbox(93, a + .17, .22); sonPipNC(a + .3, .6); sonChorroMT(a + .1, MTGOT.END - G.lleno - .1, 1, 'rebosa', 3); }); G.roncas.forEach((t, k) => at(t, a => sonRoncaMT(a, .8 - .2 * k)));
  /* HUELE: la planta 100, martes a las seis: NO HAY HILO MUSICAL. La sala, la lluvia lejísimos y lo que le gotea a la Copia en el vaso lleno. Ding-dong; la cinta se para en
     «idén…»; cuenta (cinco fichas). El pétalo. Snif, snif. Y DE `cursor` A «...¿A qué?», NADA: ni el letrero suena. Una gota. Después: Blas se toca la flor (ñic); LA CIRCULAR: la
     raya, R · I · E · G · O, lo que añade, la firma de máquina, el sello; su letrero: tres teclas que borran y sus tres notas, que coinciden; los tres pétalos y la funda; el
     último mordisco; y una gota */
  at(X.ding, a => dingMN(a, .7)); at(X.cinta, a => sonCintaMT(a, .8)); X.cuenta.forEach((t, k) => at(t, a => { sonChucNC(a, .4, k); sonPipNC(a + .06, .4, 1175 + 60 * k); })); at(X.petaloSuelo, a => sonPetaloNC(a, 1.2)); motivos(X.pregunta);
  X.gotas.forEach((t, k) => at(t, a => sonPlicMT(a, t === X.gota ? .8 : .55, 1, k + 40))); X.snifs.forEach((t, k) => at(t, a => sonSnifMT(a, .8, k ? .34 : .16))); at(X.tocaFlor, a => nicSV(a, .35, 1.1));
  at(X.tacha, a => noiseHit(a, .42, { type: 'bandpass', f: 2600, f2: 3400, q: 3, vol: .07, atk: .04 })); X.escribe.forEach((t, k) => at(t, a => { noiseHit(a, .16, { type: 'bandpass', f: 2700 + 300 * (k % 3), f2: 3500, q: 3, vol: .065, atk: .02 }); noiseHit(a + .2, .01, { type: 'bandpass', f: 2200, q: 4, vol: .04 }); }));
  at(X.anade[0], a => garabatoMN(a, 7, 1.1)); at(X.firma[0], a => firmaSndSV(a, X.firma[1] - X.firma[0] - .1, .55)); at(X.sello, a => sonSelloNC(a, .9));
  S(X.querer[0], 3, .1, a => sonTeclaCopiaNC(a, .9, true)); at(X.querer[1], a => sonConstaNC(a, .5)); X.petalos3.forEach(t => at(t, a => sonPetaloNC(a, 2))); at(X.funda, a => { noiseHit(a - .25, .22, { type: 'bandpass', f: 2200, f2: 3400, q: 2.5, vol: .03, atk: .08 }); sonPlopCV(a, .4); });
  at(X.muerde, a => sonMuerdeMT(a, .9)); X.mastica.forEach((t, k) => at(t, a => sonMasticaMT(a, .8, k)));
  /* SE DICE GRACIAS: Almagre a las diez, otra vez: gorriones, la fuente, las diez. El siete; el avión. La fuente, vacía, en el puesto, y la funda de los pétalos. El motivo de Blas,
     de lejos, cuando Alba lee su pregunta. La maceta. «Yo la llevo.»: el tema de Ramiro, un compás. El banco; la maceta, a su lado. «...Cuac.» */
  gorriones(MTFIN.A + .3, MTFIN.END - .4, 1.8); campanadas(N.campanas); at(N.bus, a => sonBusCV(a, N.busPara - N.bus + 1.2, .3)); at(N.busPuerta, a => puertaBusJ(a, .4)); at(N.nota, a => paperFlip(a, .5));
  at(N.fuente, a => sonPlatoNC(a, .7)); at(N.funda, a => { nicSV(a, .3, 1.1); paperFlip(a + .05, .3); }); N.pregunta.forEach(t => at(t, a => motivoBlasMT(a, .22)));
  at(N.maceta, a => sonMacetaMT(a, .8)); theme(E, N.temaRamiro, N.temaRamiroFin - .02, { v: .22 }); at(N.banco, a => { creak(a, .3); cloth(a + .1, .25, .3); }); at(N.posa, a => sonMacetaMT(a, .6)); at(N.cuac, a => quack(a, .5, 290));
  /* CARTEL: la circular; el tema de Ramiro, cuatro compases, con batería; ¡PAM!: el sello, en el uno del tercero; el boli, en el cuarto; el acorde de espías; y, cuando se apaga, una gota */
  at(K.papel, a => papeletaSndSV(a, .6)); theme(E, K.tema, K.golpe - .02, { v: .75, drums: true, chords: true }); at(K.sello, a => sonSelloNC(a, 1)); at(K.escribe[0], a => garabatoMN(a, 14, .7));
  at(K.golpe, a => { spyChord(a, .6, 1.6); nkick(a, .8); tamb(a, .8); }); at(K.gota, a => sonPlicMT(a, .8, 1, 7));
  return E; }
function filmAudioInitMT() { AU.vol = 3.8; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('aguaAlta', AU.white, 'bandpass', 3400, .8);
  /* LA LLUVIA, en cuatro capas: sorda (lo que pasa un cristal o un plástico: el rumor) · plast (el cuerpo de la lámina de la ventana) · media (el cuerpo de la lluvia al aire) ·
     clara (los agudos: solo al aire libre y, desde `entra`, DENTRO). Y el silbido del agujerito */
  auBed('lluSorda', AU.brown, 'lowpass', 330, .5); auBed('lluPlast', AU.brown, 'bandpass', 620, .7); auBed('lluMedia', AU.white, 'bandpass', 1900, .5); auBed('lluClara', AU.white, 'highpass', 5200, .4); auBed('silbido', AU.white, 'bandpass', 5800, 16);
  /* un lecho con altura: el zumbido de los fluorescentes de Rejilla (muy bajo: un lecho tonal es una nota; en el silencio de «...¿A qué?» no está) */
  const g = ac.createGain(), lp = ac.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 2000; lp.connect(g); g.connect(AU.amb);
  for (const [f, k] of [[100, 1], [200, .5], [300, .2], [50, .5]]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f; og.gain.value = k; o.connect(og); og.connect(lp); o.start(0); } AU.bedL.zumbido = { g, fl: lp }; }
/* dónde estamos (decide los lechos): cien (la planta 100: la lluvia, lejísimos) · calleRejilla (el siete de las seis y media) · titulos · plaza (Almagre, por la mañana) · parada (la
   calle de Rejilla, lloviendo) · ventanal (la planta 100, mirando llover: la lluvia, algo más cerca) · treinta (la planta 30: la lluvia detrás del plástico y el silbido del agujerito) ·
   entra (los tres primeros segundos de la lluvia DENTRO: de golpe, sin nadie hablando) · dentro (sigue lloviendo dentro, un poco por debajo de las voces) · amanece (la planta 100 a las seis del martes: sin hilo musical) · calla (de `cursor` a «...¿A qué?»: la sala) · cartel · fin */
function lugarMT(t) { const Y = SON_MT, Ls = [[MTPRO.bus, 'cien'], [MTPRO.END, 'calleRejilla'], [MTTTL.END, 'titulos'], [MTALM.END, 'plaza'], [MTFUE.END, 'parada'], [Y.MTTOR.lluvia, 'cien'], [Y.MTTOR.lluviaFin, 'ventanal'], [MTTOR.END, 'cien'],
    [Y.MTGOT.entra, 'treinta'], [Y.MTGOT.asienta, 'entra'], [MTGOT.END, 'dentro'], [Y.MTEPI.calla[0], 'amanece'], [Y.MTEPI.calla[1], 'calla'], [MTEPI.END, 'amanece'], [MTFIN.END, 'plaza'], [MTCAR.END, 'cartel']];
  for (const [b, n] of Ls) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo */
const AMB_MT = { room: { cien: .007, ventanal: .006, treinta: .007, entra: .006, dentro: .006, amanece: .007, calla: .006, titulos: .004, cartel: .003 }, zumbido: { cien: .0022, ventanal: .002, treinta: .0016, amanece: .0016 },
  lluSorda: { cien: .006, ventanal: .016, treinta: .011, entra: .012, dentro: .009, amanece: .005, calleRejilla: .009, parada: .012, titulos: .006 }, lluPlast: { ventanal: .005, treinta: .0075, entra: .007, dentro: .005 },
  lluMedia: { calleRejilla: .0045, parada: .007, entra: .009, dentro: .006 }, lluClara: { calleRejilla: .0012, parada: .0016, entra: .007, dentro: .0052 }, silbido: { treinta: .012, entra: .004, dentro: .003 },
  calle: { calleRejilla: .009, parada: .007, plaza: .004, cartel: .002 }, viento: { calleRejilla: .004, parada: .004, plaza: .004, treinta: .001 }, gente: { plaza: .018 }, agua: { plaza: .014 }, aguaAlta: { plaza: .004 } };
/* los cortes secos (el lecho cambia en 0,05 s): a la calle, a los títulos, a Almagre y de vuelta, y LA ENTRADA DE LA LLUVIA. Lo demás (el ventanal, el silencio de «...¿A qué?») entra y sale despacio */
const CORTES_MT = [MTPRO.bus, MTTTL.END, MTALM.END, MTFUE.END, MTTOR.END, SON_MT.MTGOT.entra, MTGOT.END, MTEPI.END, MTFIN.END];
function filmBedsMT(t, n) { const P = lugarMT(t), tc = CORTES_MT.some(x => Math.abs(t - x) < .7) ? .05 : .4;
  bedSet('hiss', P === 'calla' ? .0004 : .002, n, tc); for (const k in AMB_MT) bedSet(k, AMB_MT[k][P] ?? 0, n, tc); }
