/* =====================================================================
   SKI · CAPÍTULO 4 «PRECIO POR KILO» · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C
   Lo común de la serie (el máster, el agache, los buses, la partitura en texto, los instrumentos, EL TEMA DE SKI, Grímr, el éter, el túnel, el almacén, la losa y
   los créditos) está en ../../src/30_musica.js, con LOS INSTRUMENTOS DEL MAR que estrena este capítulo (sonArpaPedalSK, sonArpaGlisSK, sonVibrafonoSK,
   sonCelestaSK, sonTubaLigadaSK, sonClaveSK, sonCastanuelasSK, sonMaquinaSK y sonTimbreMostradorSK), LA RECOLECTORA (TEMA_RECOLECTORA_SK, VERSION_SK.viscosa,
   sonBabosaSK y sonFrascosSK: vuelve en otros mundos) y VERSION_SK.arpa (el tema en arpa sola). Aquí, lo de Bajamar (todo con el prefijo m4):
   · LOS TEMAS: TEMA_BAJAMAR_SK (fa mayor, 3/4 escrito en corcheas: «fa la do' | si♭ sol mi | fa», el vals que asomó al final del capítulo 3). A y B: el vals;
     M: en menor (DECOMISADO); H: con séptimas mayores (el hilo musical); P: el minueto de Pliego (del capítulo 2), que aquí es feliz.
     Versiones nuevas (en VERSION_SK): bajamar (la ciudad: arpa que sube en arpegios, vibráfono, colchón grave y burbujas afinadas; o.lidio = el si natural),
     oficina (EL VALS DE MÁQUINAS DE ESCRIBIR: tuba en 1, teclas en 2 y 3, la campanilla del margen al acabar la frase y el retorno de carro, de platillo,
     cayendo en el 1 siguiente; o.vamp(b), o.galope(t), o.timbre, o.clave(b)), esgrima (EL TEMA DE SKI con clave y castañuelas; o.lento = a cámara lenta) e
     hilo (el hilo musical de sala de espera, por megafonía: m4MegafonoSK).
   · EL AGUA EN LA MEZCLA (filmBedsSK): bajo el agua, música, efectos y ambiente pasan por un paso bajo que es EL RELOJ DEL CAPÍTULO: se abre con el ¡POP! de la
     burbuja y se va cerrando con burbujaSK(t) (5,8 kHz recién puesta; 2,6 kHz con la pompa en la nariz; 1,15 kHz sin burbuja; MEZCLA4_SK.agua), y se abre
     del todo con la burbuja que paga la Recolectora; a cámara lenta, más cerrado. EL ECO DE PISCINA (dos retardos cortos que se cruzan y tiemblan;
     MEZCLA4_SK.eco, por sitio) solo lo reciben la música y los efectos. LAS VOCES VAN LIMPIAS: ni paso bajo ni eco.
   · LOS SONIDOS (m4…SK): ¡CHOF!, hundirse, burbujas, ¡POP! y «pif», respirar, el suspiro colectivo, el dispensador de números, el marcador, el plato de la
     báscula, la aguja, la alarma, el sello de caucho y los ocho de doña Octavia, el pez globo que se hincha y se deshincha, la tarjeta húmeda, el tarro, las
     espadas bajo el agua, el tajo lento, «tic», la espada en los expedientes, la sirena, la soga, ¡PLOM!, despegar el Sello Mayor, la rueda, el martillo, el
     lápiz, el ronquido del rape, el cangrejito, posarse en el fondo, la campanada de las doce y EL PASO EN EL POLVO del almacén.
   · LA INFRAESTRUCTURA: filmAudioInitSK (sonMasterSK + lechos: mar, corriente, hondo, sala y el gentío de peces + el eco de piscina),
     filmBedsSK (sonMezclaSK con MEZCLA4_SK) y filmEventsSK. LA INTRO (SKINT): sonCabeceraSK con INT_OPC_SK.
   · LO QUE PUBLICA: SON_SK (los tiempos por escena: SON_SK.SKMAR.pop, SON_SK.SKSEL.plom…; los compases de cada música: SON_SK.SKVEN.compases, SON_SK.SKREC.vals,
     SON_SK.SKDUE.tema; y golpes para golpeSK: SON_SK.SKDUE.golpes, SON_SK.SKSEL.golpes). LO QUE LEE: lo que publiquen las escenas en sus
     <prefijo>TiemposSK() (ateTiemposSK, queTiemposSK…: todas, con guarda), en la forma {SKMAR: {clave: segundo, …}, SKBAJ: {…}, …}; lo que falte sale de las
     marcas de 07_dialogos.js. Las claves, su forma
     y su reserva están en m4TiemposSK (nu = un instante; par = [desde, hasta…]; li = una lista de instantes, y [] = «no suena»).
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS por escena, picos, la voz frente al resto) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
/* ===================================================================== LOS SONIDOS DEL CAPÍTULO ===================================================================== */
/* UNA BURBUJA («blup»: un seno que sube desde f hasta f·k) y MUCHAS: o.n por segundo durante dur; o.sube (cada vez más agudas: se van hacia arriba), o.f [de, a],
   o.pan (cuánto se abren), o.crece / o.mengua, o.dest */
function m4BurbujaSK(at, v = 1, f = 500, dest, k = 2.1) { tone(f, at, .05 + 22 / f, .03 * v, 'sine', f * k, dest || sonBusSK('sfxSala'), .004); }
function m4BurbujasSK(at, dur, v = 1, s = 0, o = {}) { const d = o.dest || sonBusSK('sfxSala'), n = Math.max(1, Math.round(dur * (o.n ?? 7))), F = o.f || [300, 1000];
  for (let k = 0; k < n; k++) { const h = hsh(k + s * 3, 931), u = hsh(k, 933 + s), f = (F[0] + (F[1] - F[0]) * h) * (o.sube ? 1 + o.sube * u : 1), w = o.mengua ? 1 - .8 * u : o.crece ? .2 + .8 * u : 1;
    m4BurbujaSK(at + dur * u, v * w * (.6 + .4 * hsh(k, 935)), f, o.pan ? sonPanSK(d, (hsh(k, 937 + s) - .5) * 2 * o.pan) : d); } }
/* las burbujas sueltas del fondo (de t0 a t1, a tandas de 4 s) */
function m4AmbBurbujasSK(at_, t0, t1, v = 1, s = 0, n = 1.1) { for (let t = t0, k = 0; t < t1 - .2; t += 4, k++) { const kk = k, du = Math.min(4, t1 - t); at_(t, a => m4BurbujasSK(a, du, .5 * v, s + kk * 7, { n, sube: .5, f: [260, 1100], pan: .8, dest: sonBusSK('lejos') })); } }
/* un muelle que se queda temblando (la aguja de la báscula, la espada clavada): triángulo con un vibrato rápido que se apaga */
function m4MuelleSK(at, v = 1, f = 330, dur = 1, dest) { const ac = AU.ac, d = dest || sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  os.type = 'triangle'; os.frequency.value = f; l.frequency.value = 17; lg.gain.setValueAtTime(f * .12, at); lg.gain.exponentialRampToValueAtTime(f * .005, at + dur); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.045 * v, at + .01); g.gain.exponentialRampToValueAtTime(.0005, at + dur); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + dur + .05); l.stop(at + dur + .05); }
/* ¡CHOF!: el golpe contra el agua oído desde abajo (lo grave que revienta, la corona de espuma y la nube de burbujas que sube) */
function m4ChofSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala');
  noiseHit(at, .5, { type: 'lowpass', f: 900, f2: 180, brown: true, vol: .5 * v, atk: .008, dest: d }); noiseHit(at, .32, { type: 'bandpass', f: 2200, f2: 500, q: .7, vol: .2 * v, atk: .004, dest: d }); tone(95, at, .7, .4 * v, 'sine', 34, d, .004); thump(at, 1.1 * v, 60);
  sonRuidoSK(at + .05, 1.3, { type: 'highpass', f: 3600, vol: .07 * v, vol2: .004 * v, atk: .03, rel: 1, dest: d });
  m4BurbujasSK(at + .08, 1.7, 1.2 * v, s + 5, { n: 16, mengua: true, sube: .9, f: [200, 800], pan: .6, dest: d }); }
/* HUNDIRSE: el agua que se cierra encima (un rumor que baja y se oscurece) y las burbujas que se escapan */
function m4HundeSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'); sonRuidoSK(at, dur, { type: 'lowpass', f: 700, f2: 140, brown: true, vol: .22 * v, vol2: .1 * v, atk: .3, rel: dur * .4, dest: d }); tone(120, at, dur, .1 * v, 'sine', 46, d, dur * .25);
  m4BurbujasSK(at, dur, .8 * v, 11, { n: 5, sube: .6, f: [260, 700], pan: .5, dest: d }); }
/* ¡POP!: la burbuja encajada en la cabeza (el corcho, la goma que se asienta y el aire de dentro); grande = la de larga duración (más grave, con su brillo) */
function m4PopSK(at, v = 1, grande) { const d = sonBusSK(grande ? 'sfxSala' : 'sfx'), k = grande ? .72 : 1;
  noiseHit(at, .012, { type: 'bandpass', f: 1500 * k, q: .8, vol: .3 * v, dest: d }); tone(380 * k, at, .06, .22 * v, 'sine', 1500 * k, d, .001); tone(190 * k, at, .09, .14 * v, 'sine', 90, d, .001);
  tone(980 * k, at + .07, .16, .03 * v, 'triangle', 640 * k, d, .01); noiseHit(at + .05, .3, { type: 'highpass', f: 4800, vol: .03 * v, atk: .03, dest: d });
  if (grande) { [84, 88, 91, 96].forEach((n, i) => tone(NT(n), at + .08 + i * .05, 1.1, .009 * v, 'sine', null, d, .02)); m4BurbujasSK(at + .1, .8, .7 * v, 23, { n: 12, sube: 1, f: [500, 1400], mengua: true, dest: d }); } }
/* «pif»: la burbuja encoge un poco (la goma que cede, el aire que se va y una burbujita) */
function m4PifSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), k = 1 + .1 * (hsh(s, 961) - .5); tone(1650 * k, at, .09, .04 * v, 'triangle', 880 * k, d, .004); noiseHit(at + .02, .16, { type: 'highpass', f: 5200, vol: .022 * v, atk: .02, dest: d }); m4BurbujaSK(at + .13, .7 * v, 900 * k, d); }
/* respirar dentro de la burbuja: 'hondo' (por fin) y 'ahogo' (tres bocanadas cortas) */
function m4RespiraSK(at, v = 1, tipo = 'hondo') { const d = sonBusSK('sfx');
  if (tipo === 'ahogo') { for (let k = 0; k < 3; k++) noiseHit(at + k * .26, .16, { type: 'bandpass', f: 1300 + 200 * k, f2: 1900, q: 1.6, vol: .035 * v, atk: .08, dest: d }); return; }
  noiseHit(at, .7, { type: 'bandpass', f: 800, f2: 1900, q: 1.3, vol: .06 * v, atk: .5, dest: d }); noiseHit(at + .8, .9, { type: 'bandpass', f: 1500, f2: 600, q: 1, vol: .05 * v, atk: .12, dest: d }); }
/* EL SUSPIRO COLECTIVO de la cola: n peces a la vez (cada uno, un «haaa…» que cae y la burbuja que se le escapa); n = 1: el de las telarañas de alga */
function m4SuspiroSK(at, v = 1, n = 9, s = 0) { const ac = AU.ac, D = sonBusSK('sfxSala'), r = 1 / Math.sqrt(n);
  for (let j = 0; j < n; j++) { const h = hsh(j + s * 17, 971), a = at + (n > 1 ? .12 * h : 0), d = sonPanSK(D, n > 1 ? (j / (n - 1) - .5) * 1.5 : 0), du = 1 + .5 * hsh(j, 973), f0 = 150 + 190 * h;
    const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(); os.type = 'sawtooth'; os.frequency.setValueAtTime(f0 * 1.25, a); os.frequency.exponentialRampToValueAtTime(f0 * .7, a + du); bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(900, a); bp.frequency.exponentialRampToValueAtTime(480, a + du);
    g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.05 * v * r, a + .12); g.gain.linearRampToValueAtTime(0, a + du); os.connect(bp); bp.connect(g); g.connect(d); os.start(a); os.stop(a + du + .05);
    noiseHit(a, du, { type: 'bandpass', f: 1100, f2: 500, q: .9, vol: .09 * v * r, atk: .1, dest: d }); m4BurbujaSK(a + du * (.5 + .4 * h), v * r, 500 + 500 * h, d); } }
/* EL DISPENSADOR DE NÚMEROS: la manivela, el papel que sale a tirones, el corte y un «tin» */
function m4DispensadorSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .04, { type: 'bandpass', f: 800, q: 1.5, vol: .16 * v, dest: d }); tone(240, at, .08, .07 * v, 'triangle', 170, d, .001);
  for (let k = 0; k < 9; k++) noiseHit(at + .1 + k * .03, .018, { type: 'bandpass', f: 2600 + 150 * k, q: 3, vol: .05 * v, dest: d });
  noiseHit(at + .42, .16, { type: 'highpass', f: 3000, f2: 5500, vol: .07 * v, atk: .01, dest: d }); tone(2637, at + .62, .5, .012 * v, 'sine', null, d, .002); }
/* EL MARCADOR de turno: las paletas que caen (flap-flap-flap-clac) y el «din-don» de sala de espera */
function m4MarcadorSK(at, v = 1, amago) { const d = sonBusSK('sfxSala');
  /* amago (Bajamar): la paleta gira medio giro, destella y vuelve a salir el mismo número (0,42 s): el clac y un golpecito de chasco; sin carillón */
  if (amago) { for (let k = 0; k < 6; k++) noiseHit(at + k * .065, .03, { type: 'highpass', f: 2400 + 250 * k, vol: .06 * v, dest: d }); noiseHit(at + .42, .03, { type: 'bandpass', f: 1200, q: 2, vol: .13 * v, dest: d }); tone(300, at + .42, .05, .04 * v, 'triangle', 220, d, .001);
    tone(233, at + .56, .2, .05 * v, 'triangle', 160, d, .006); tone(466, at + .56, .12, .012 * v, 'sine', 320, d, .006); return; }
  for (let k = 0; k < 4; k++) noiseHit(at + k * .055, .03, { type: 'highpass', f: 2400 + 300 * k, vol: .06 * v, dest: d });
  noiseHit(at + .24, .03, { type: 'bandpass', f: 1200, q: 2, vol: .12 * v, dest: d }); tone(300, at + .24, .05, .04 * v, 'triangle', 220, d, .001);
  [[88, 0], [84, .42]].forEach(([n, dt]) => { const f = NT(n), a = at + .34 + dt; tone(f, a, 1.1, .03 * v, 'sine', null, d, .004); tone(f * 2, a, .5, .008 * v, 'sine', null, d, .004); tone(f * 1.003, a, .9, .012 * v, 'sine', null, d, .004); }); }
/* EL PLATO DE LA BÁSCULA al pisarlo: latón del tamaño de una plaza (parciales graves que baten) y el muelle */
function m4PlatoSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), k = 1 + .05 * (hsh(s, 981) - .5); [[142, 1, 1.6], [331, .6, 1.1], [588, .4, .8], [913, .22, .5], [1410, .12, .3]].forEach(([f, a, du]) => { tone(f * k, at, du, .07 * v * a, 'sine', f * k * .992, d, .003); tone(f * k * 1.006, at, du * .8, .03 * v * a, 'sine', null, d, .003); });
  noiseHit(at, .06, { type: 'lowpass', f: 700, vol: .12 * v, brown: true, dest: d }); creak(at + .12, .5 * v); }
/* LA AGUJA: sube a golpes de trinquete (cada vez más deprisa y más agudos) de t0 a t1, tiembla de t1 a t2 y salta en t2 (¡sproing!) */
function m4AgujaSK(at_, t0, t1, t2, v = 1) { const n = Math.max(4, Math.round((t1 - t0) * 9)), du = Math.max(.2, t2 - t1);
  for (let k = 0; k < n; k++) { const u = k / n; at_(t0 + (t1 - t0) * (1 - Math.pow(1 - u, 1.6)), a => { const d = sonBusSK('sfx'); noiseHit(a, .014, { type: 'bandpass', f: 1800 + 2200 * u, q: 4, vol: .06 * v * (.5 + .5 * u), dest: d }); tone(500 + 900 * u, a, .03, .012 * v, 'square', null, d, .001); }); }
  at_(t1, a => { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'triangle'; os.frequency.setValueAtTime(1300, a); os.frequency.linearRampToValueAtTime(1500, a + du); l.frequency.setValueAtTime(14, a); l.frequency.linearRampToValueAtTime(26, a + du); lg.gain.value = 90; l.connect(lg); lg.connect(os.frequency);
    g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.012 * v, a + .05); g.gain.linearRampToValueAtTime(.03 * v, a + du); g.gain.linearRampToValueAtTime(0, a + du + .03); os.connect(g); g.connect(d); os.start(a); l.start(a); os.stop(a + du + .1); l.stop(a + du + .1); });
  at_(t2, a => { const d = sonBusSK('sfxSala'); tone(420, a, .3, .07 * v, 'triangle', 1900, d, .004); m4MuelleSK(a + .05, 1.3 * v, 760, 1, d); noiseHit(a, .03, { type: 'bandpass', f: 2400, q: 2, vol: .1 * v, dest: d }); }); }
/* LA ALARMA de la aduana: el timbre de martillo (19 golpes por segundo) y la bocina de la luz roja (a pulsos) */
function m4AlarmaSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), D = Math.max(.3, dur), n = Math.round(D * 19);
  for (let k = 0; k < n; k++) { const a = at + k / 19, w = v * (k < 3 ? .6 + .13 * k : 1); noiseHit(a, .01, { type: 'bandpass', f: 2500, q: 2, vol: .05 * w, dest: d }); [[1240, 1], [2905, .6], [4120, .35]].forEach(([f, x]) => tone(f, a, .12, .022 * w * x, 'sine', f * .998, d, .001)); }
  const os = ac.createOscillator(), g = ac.createGain(), e = ac.createGain(), lp = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain(); os.type = 'square'; os.frequency.value = 196; lp.type = 'lowpass'; lp.frequency.value = 900; l.type = 'square'; l.frequency.value = 2.6; lg.gain.value = .5; g.gain.value = .5; l.connect(lg); lg.connect(g.gain);
  e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(.045 * v, at + .02); e.gain.setValueAtTime(.045 * v, at + D - .03); e.gain.linearRampToValueAtTime(0, at + D); os.connect(lp); lp.connect(g); g.connect(e); e.connect(d); os.start(at); l.start(at); os.stop(at + D + .05); l.stop(at + D + .05); }
/* EL SELLO DE CAUCHO: el aire, ¡TUNC! (el caucho, la mesa), el papel y la goma que se despega · LOS OCHO DE DOÑA OCTAVIA a la vez, de lado a lado */
function m4SelloSK(at, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfxSala'), pan), k = 1 + .1 * (hsh(s, 991) - .5); noiseHit(Math.max(0, at - .1), .1, { type: 'bandpass', f: 500, f2: 1300, q: 1, vol: .03 * v, atk: .09, dest: d });
  tone(150 * k, at, .13, .2 * v, 'sine', 80 * k, d, .002); noiseHit(at, .04, { type: 'bandpass', f: 620 * k, q: 1.4, vol: .22 * v, dest: d }); tone(265 * k, at, .09, .06 * v, 'triangle', 215 * k, d, .001); noiseHit(at + .03, .07, { type: 'highpass', f: 3200, vol: .04 * v, dest: d });
  tone(430 * k, at + .09, .07, .012 * v, 'triangle', 620 * k, d, .01); }
function m4Sellos8SK(at, v = 1, s = 0) { for (let j = 0; j < 8; j++) m4SelloSK(at + .012 * j * hsh(j + s, 993), v * .5, j + s * 8, (j / 7 - .5) * 1.5); thump(at, .9 * v, 75); noiseHit(at, .12, { type: 'lowpass', f: 420, brown: true, vol: .2 * v, dest: sonBusSK('sfxSala') }); for (let j = 0; j < 4; j++) paperFlip(at + .12 + j * .07, .5 * v); }
/* EL PEZ GLOBO se hincha (un globo que se estira: la goma que chirría cada vez más aguda, el aire que entra y «¡pomf!» al llegar; o.nivel 1 o 2: más grave y
   más gordo) o, con o.des, se deshincha (la pedorreta que baja, con sus burbujas) */
function m4GloboSK(at, dur = 1.2, v = 1, o = {}) { const ac = AU.ac, d = sonBusSK('sfx'), D = Math.max(.3, dur), os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + D + .15, niv = o.nivel ?? 1;
  if (o.des) { os.type = 'sawtooth'; os.frequency.setValueAtTime(420, at); os.frequency.exponentialRampToValueAtTime(70, at + D); l.type = 'square'; l.frequency.setValueAtTime(48, at); l.frequency.exponentialRampToValueAtTime(11, at + D); bp.type = 'bandpass'; bp.Q.value = 1.5; bp.frequency.setValueAtTime(1500, at); bp.frequency.exponentialRampToValueAtTime(380, at + D);
    noiseHit(at, D, { type: 'bandpass', f: 3200, f2: 900, q: .8, vol: .07 * v, atk: .02, dest: d }); m4BurbujasSK(at, D, .7 * v, 31, { n: 10, sube: 1, mengua: true, dest: d }); }
  else { const f0 = 300 / niv; os.type = 'sawtooth'; os.frequency.setValueAtTime(f0, at); os.frequency.exponentialRampToValueAtTime(f0 * 2.6, at + D); l.type = 'sawtooth'; l.frequency.setValueAtTime(18, at); l.frequency.linearRampToValueAtTime(42, at + D); bp.type = 'bandpass'; bp.Q.value = 6; bp.frequency.setValueAtTime(700, at); bp.frequency.exponentialRampToValueAtTime(2300, at + D);
    noiseHit(at, D, { type: 'bandpass', f: 600, f2: 2400, q: 1, vol: .05 * v, atk: D * .8, dest: d }); }
  lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.09 * v, at + .04); g.gain.setValueAtTime(.09 * v, at + D * .85); g.gain.linearRampToValueAtTime(0, at + D); os.connect(am); am.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(fin); l.stop(fin);
  if (!o.des) { tone(90 / niv, at + D, .18, .2 * v, 'sine', 60 / niv, d, .003); noiseHit(at + D, .05, { type: 'bandpass', f: 500, q: 1.2, vol: .1 * v, dest: d }); } }
/* la goma que roza (ya no cabe en la ventanilla): dos chirridos cortos */
function m4RozaSK(at, v = 1) { const d = sonBusSK('sfx'); for (let k = 0; k < 2; k++) { const a = at + k * .2; tone(700 + 150 * k, a, .13, .035 * v, 'sawtooth', 1250 + 200 * k, d, .02); noiseHit(a, .12, { type: 'bandpass', f: 2100, q: 5, vol: .03 * v, atk: .05, dest: d }); } }
/* la tarjeta húmeda en la mano (¡plap!) y EL TARRO: 'saca' (lo saca de dentro: la succión, el «¡pop!» y los frascos que se recolocan) y 'posa' (cristal gordo en el suelo) */
function m4PlapSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .04, { type: 'bandpass', f: 900, q: 1, vol: .14 * v, dest: d }); tone(260, at, .07, .08 * v, 'sine', 120, d, .002); tone(700, at + .05, .08, .02 * v, 'sine', 1300, d, .01); }
function m4TarroSK(at, v = 1, tipo = 'saca') { const d = sonBusSK('sfxSala');
  if (tipo === 'posa') { [[230, 1, .9], [612, .5, .6], [1175, .25, .35]].forEach(([f, a, du]) => tone(f, at, du, .09 * v * a, 'sine', f * .996, d, .002)); noiseHit(at, .03, { type: 'bandpass', f: 800, q: 1.2, vol: .12 * v, dest: d }); thump(at, .4 * v, 100); return; }
  noiseHit(at, .7, { type: 'bandpass', f: 300, f2: 1100, q: 2.2, vol: .14 * v, atk: .6, dest: d }); tone(110, at + .7, .14, .22 * v, 'sine', 330, d, .003); noiseHit(at + .7, .04, { type: 'bandpass', f: 1000, q: 1, vol: .14 * v, dest: d }); sonFrascosSK(at + .85, .8 * v, 2, 9, d); }
/* LAS ESPADAS BAJO EL AGUA: el choque, lento y apagado (acero una octava abajo por un paso bajo, que se cae de tono al irse, el golpe sordo y su estela) */
function m4EspadaAguaSK(at, v = 1, s = 0, pan = 0) { const ac = AU.ac, d0 = sonPanSK(sonBusSK('sfxSala'), pan), lp = ac.createBiquadFilter(), k = 1 + .06 * (hsh(s, 307) - .5); lp.type = 'lowpass'; lp.frequency.value = 1700; lp.Q.value = .7; lp.connect(d0);
  noiseHit(at, .09, { type: 'bandpass', f: 900, q: 1, vol: .14 * v, atk: .012, dest: lp }); tone(120, at, .5, .16 * v, 'sine', 62, d0, .01);
  [[610, 1, 2.2], [935, .7, 1.7], [1370, .5, 1.3], [1790, .3, .9]].forEach(([f, a, du]) => { tone(f * k, at, du, .045 * v * a, 'sine', f * k * .955, lp, .012); tone(f * k * 1.007, at, du * .8, .02 * v * a, 'sine', f * k * .96, lp, .012); });
  m4BurbujasSK(at + .05, .9, .6 * v, s + 40, { n: 9, sube: .8, mengua: true, f: [350, 900], dest: d0 }); }
/* EL TAJO A CÁMARA LENTA: el agua que se aparta despacio (crece hasta el final de dur) y la estela de burbujas */
function m4TajoAguaSK(at, dur, v = 1, s = 0, pan = 0) { const d = sonPanSK(sonBusSK('sfxSala'), pan), D = Math.max(.3, dur); sonRuidoSK(at, D, { type: 'bandpass', f: 220, f2: 620, q: .9, vol: .03 * v, vol2: .16 * v, atk: D * .7, rel: D * .25, brown: true, dest: d });
  sonRuidoSK(at, D, { type: 'bandpass', f: 900, f2: 1900, q: 1.2, vol: .004 * v, vol2: .03 * v, atk: D * .75, rel: D * .2, dest: d }); tone(70, at, D, .1 * v, 'sine', 120, d, D * .7);
  m4BurbujasSK(at + D * .25, D * .9, .55 * v, s + 60, { n: 8, sube: .7, crece: true, f: [300, 950], dest: d }); }
/* «TIC»: la punta mellada de Ganga en el fajín (seco, pequeño, a velocidad normal: un toque y el acero que se queda sonando muy fino) */
function m4TicSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .008, { type: 'bandpass', f: 3400, q: 3, vol: .16 * v, dest: d }); tone(2794, at, .09, .03 * v, 'sine', null, d, .001); tone(4186, at, .7, .012 * v, 'sine', 4170, d, .001); tone(4186 * 1.004, at, .6, .006 * v, 'sine', null, d, .001); tone(520, at, .03, .02 * v, 'triangle', 400, d, .001); }
/* LA ESPADA EN LOS EXPEDIENTES: se clava (el papel que cede, el golpe, la espada que tiembla dentro y los folios que se posan) y se desclava */
function m4ClavaExpSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .1, { type: 'bandpass', f: 1700, f2: 450, q: 1, vol: .26 * v, atk: .004, dest: d }); thump(at, .9 * v, 95); noiseHit(at, .2, { type: 'lowpass', f: 500, brown: true, vol: .2 * v, dest: d }); m4MuelleSK(at + .04, .9 * v, 150, 1.1, d);
  for (let k = 0; k < 9; k++) paperFlip(at + .08 + .09 * k + .03 * hsh(k, 71), .55 * v * (1 - k / 11)); m4BurbujasSK(at + .05, .9, .6 * v, 71, { n: 10, sube: 1, mengua: true, dest: d }); }
function m4DesclavaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .3, { type: 'bandpass', f: 500, f2: 1600, q: 1.5, vol: .1 * v, atk: .25, dest: d }); tone(140, at + .3, .09, .16 * v, 'sine', 420, d, .002); noiseHit(at + .3, .02, { type: 'bandpass', f: 1300, q: 1, vol: .14 * v, dest: d }); paperFlip(at + .36, .6 * v); paperFlip(at + .5, .4 * v); }
/* LA SIRENA del desayuno, por toda la ciudad: dos bocinas que suben, aguantan y caen, y su eco en las calles */
function m4SirenaSK(at, dur = 2.4, v = 1, seco) { const ac = AU.ac, D0 = Math.max(1, dur), rel = seco ? .05 : .3;   /* seco: calla en at + dur (los ecos también), sin cola propia */
  for (const [bus, k, dt, fb] of [['sfxSala', 1, 0, 1], ['lejos', .8, .19, .985], ['lejos', .5, .41, 1.012]]) { const d = sonBusSK(bus), lp = ac.createBiquadFilter(), g = ac.createGain(), a = at + dt, D = seco ? Math.max(.4, D0 - dt - rel) : D0; lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.setValueAtTime(500, a); lp.frequency.linearRampToValueAtTime(1700, a + D * .3); lp.frequency.linearRampToValueAtTime(900, a + D);
    g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.05 * v * k, a + .15); g.gain.setValueAtTime(.05 * v * k, a + D * (seco ? 1 : .75)); g.gain.linearRampToValueAtTime(0, a + D + rel); lp.connect(g); g.connect(d);
    for (const m of [1, 1.26]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.setValueAtTime(196 * m * fb, a); os.frequency.exponentialRampToValueAtTime(392 * m * fb, a + D * .3); os.frequency.setValueAtTime(392 * m * fb, a + D * .7); os.frequency.exponentialRampToValueAtTime(250 * m * fb, a + D + .3); os.connect(lp); os.start(a); os.stop(a + D + .4); } } }
/* LA SOGA que se tensa (el cáñamo que cruje cada vez más deprisa y más agudo, hasta el final de dur) */
function m4SogaSK(at, dur, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala'), D = Math.max(.3, dur), os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + D + .1;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(62, at); os.frequency.linearRampToValueAtTime(96, at + D); bp.type = 'bandpass'; bp.Q.value = 5; bp.frequency.setValueAtTime(700, at); bp.frequency.linearRampToValueAtTime(1250, at + D); l.type = 'square'; l.frequency.setValueAtTime(9, at); l.frequency.linearRampToValueAtTime(24, at + D); lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .08); g.gain.linearRampToValueAtTime(.1 * v, at + D); g.gain.linearRampToValueAtTime(0, at + D + .04); os.connect(am); am.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(fin); l.stop(fin);
  noiseHit(at, D, { type: 'bandpass', f: 1800, f2: 2600, q: 2, vol: .02 * v, atk: D * .8, dest: d }); }
/* ¡PLOM! · EL SELLO MAYOR cae: el aire que empuja, el golpe (el caucho, la mesa y el suelo de la catedral), lo que tiembla, el polvo de tinta que se posa y los papeles */
function m4PlomSK(at, v = 1, s = 0) { const d = sonBusSK('cuevaFx'), x = sonBusSK('sfx');
  noiseHit(Math.max(0, at - .28), .28, { type: 'bandpass', f: 180, f2: 900, q: .7, vol: .2 * v, atk: .26, dest: x });
  tone(64, at, 1.5, .55 * v, 'sine', 27, d, .004); tone(128, at, .45, .3 * v, 'sine', 50, x, .003); tone(240, at, .2, .22 * v, 'triangle', 85, x, .002); thump(at, 1.5 * v, 52);
  noiseHit(at, .09, { type: 'bandpass', f: 700, q: .8, vol: .4 * v, dest: x }); noiseHit(at, .7, { type: 'lowpass', f: 420, brown: true, vol: .5 * v, dest: d }); noiseHit(at + .01, .05, { type: 'highpass', f: 2800, vol: .1 * v, dest: x });
  for (let k = 0; k < 8; k++) { const h = hsh(k + s * 5, 1001), a = at + .06 + .07 * k + .03 * h, f = 1500 + 2600 * h; noiseHit(a, .02, { type: 'bandpass', f, q: 4, vol: .05 * v * (1 - k / 9), dest: d }); tone(f * .6, a, .05, .008 * v, 'sine', null, d, .001); }
  sonRuidoSK(at + .05, 2, { type: 'highpass', f: 3000, f2: 1500, vol: .05 * v, vol2: .002 * v, atk: .05, rel: 1.6, dest: d }); for (let k = 0; k < 5; k++) paperFlip(at + .25 + .13 * k, .5 * v * (1 - k / 6)); }
/* EL SELLO MAYOR se levanta: el caucho que se despega de la tinta (y ¡pop!), la soga y el trinquete */
function m4DespegaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala'), D = Math.max(.6, dur); m4SogaSK(at, D, .6 * v); noiseHit(at, .35, { type: 'bandpass', f: 400, f2: 1500, q: 2.5, vol: .1 * v, atk: .3, dest: d }); tone(170, at + .35, .1, .12 * v, 'sine', 380, d, .003);
  for (let k = 0; k < Math.round((D - .4) * 4); k++) { const a = at + .4 + k / 4; noiseHit(a, .02, { type: 'bandpass', f: 1500, q: 3, vol: .05 * v, dest: d }); tone(380, a, .04, .014 * v, 'square', 300, d, .001); } }
/* LA RUEDA del Sello Mayor: un diente de hierro (¡clac!) y, cada tres, el eje que se queja */
function m4RuedaClacSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'), k = 1 + .1 * (hsh(s, 1011) - .5); noiseHit(at, .03, { type: 'bandpass', f: 1300 * k, q: 2.5, vol: .16 * v, dest: d }); tone(260 * k, at, .12, .08 * v, 'triangle', 190 * k, d, .001); tone(845 * k, at, .25, .02 * v, 'sine', 838 * k, d, .001); if (s % 3 === 0) creak(at + .03, .4 * v); }
/* EL MARTILLO DE SUBASTA: ¡toc! (la maza y el taco de madera) */
function m4MartilloSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(at, .012, { type: 'highpass', f: 2600, vol: .16 * v, dest: d }); noiseHit(at, .04, { type: 'bandpass', f: 1500, q: 2, vol: .26 * v, dest: d }); tone(470, at, .1, .16 * v, 'triangle', 330, d, .001); tone(235, at, .16, .12 * v, 'sine', 180, d, .001); tone(1120, at, .06, .03 * v, 'sine', null, d, .001); }
/* EL LÁPIZ de la Recolectora: tacha (un trazo recto, decidido) o escribe (trazos cortos y el punto) */
function m4LapizSK(at, dur, v = 1, tacha, s = 0) { const d = sonBusSK('sfx'); if (tacha) { sonRuidoSK(at, Math.max(.12, dur), { type: 'bandpass', f: 2600, f2: 3400, q: 1.6, vol: .05 * v, vol2: .08 * v, atk: .03, rel: .04, dest: d }); return; }
  let t = at, k = 0; while (t < at + dur - .06) { const h = hsh(k + s * 11, 1021), du = .05 + .1 * h; sonRuidoSK(t, du, { type: 'bandpass', f: 2900 + 1500 * hsh(k, 1023 + s), q: 2, vol: .045 * v, atk: .01, rel: .02, dest: d }); t += du + .02 + .05 * hsh(k, 1025); k++; } noiseHit(at + dur, .015, { type: 'bandpass', f: 2000, q: 3, vol: .05 * v, dest: d }); }
/* EL RONQUIDO del rape (o.agudo: el de doña Octavia): la carraca grave al tomar agua y el silbido con burbujas al soltarla (2,4 s en total) */
function m4RonquidoSK(at, v = 1, o = {}) { const ac = AU.ac, d = o.dest || sonBusSK('sfxSala'), k = o.agudo ? 1.7 : 1, os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), D = 1.1;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(52 * k, at); os.frequency.linearRampToValueAtTime(70 * k, at + D); bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.setValueAtTime(260 * k, at); bp.frequency.linearRampToValueAtTime(420 * k, at + D); l.type = 'square'; l.frequency.setValueAtTime(19, at); l.frequency.linearRampToValueAtTime(27, at + D); lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.16 * v, at + D * .7); g.gain.linearRampToValueAtTime(0, at + D + .08); os.connect(am); am.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + D + .2); l.stop(at + D + .2);
  const b = at + D + .25; tone(880 * k, b, 1.1, .02 * v, 'sine', 560 * k, d, .15); noiseHit(b, 1, { type: 'bandpass', f: 1500, f2: 800, q: 1.5, vol: .03 * v, atk: .2, dest: d }); m4BurbujasSK(b + .1, .9, .5 * v, o.s ?? 3, { n: 7, sube: 1, f: [500, 1200], dest: d }); }
/* Pliego escupe UN CANGREJITO: «¡ptu!», y el cangrejito se va de lado (unas castañuelas diminutas) */
function m4CangrejoSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .05, { type: 'bandpass', f: 1900, q: 1.5, vol: .12 * v, dest: d }); tone(620, at, .05, .03 * v, 'square', 380, d, .002); m4BurbujaSK(at + .04, .8 * v, 700, d);
  for (let k = 0; k < 10; k++) sonCastanuelasSK(at + .35 + k * .075, .16 * v * (1 - k / 14), k % 2 ? 'pi' : 'ta', { dest: d, pan: -.1 - .08 * k }); }
/* posarse en el fondo: nada cae, todo se posa (un golpe blando, la arena que se levanta despacio y unas burbujas) */
function m4PosaSK(at, v = 1, s = 0) { const d = sonBusSK('sfxSala'); tone(80 + 20 * hsh(s, 5), at, .3, .2 * v, 'sine', 45, d, .01); noiseHit(at, .35, { type: 'lowpass', f: 500, brown: true, vol: .16 * v, atk: .03, dest: d }); noiseHit(at + .05, .6, { type: 'bandpass', f: 1200, f2: 600, q: .7, vol: .03 * v, atk: .1, dest: d });
  m4BurbujasSK(at + .1, .7, .4 * v, s + 80, { n: 6, sube: 1, dest: d }); }
/* LAS DOCE: una campanada del reloj de la sala (campana de torre: zumbido, fundamental, tercera menor, quinta y octava) */
function m4CampanadaSK(at, v = 1, n = 57) { const d = sonBusSK('sfxSala'), f = NT(n); [[.5, .5, 4], [1, 1, 3.2], [1.19, .5, 2.4], [1.5, .3, 1.8], [2, .45, 1.5], [2.74, .2, .9], [4.07, .1, .5]].forEach(([m, a, du]) => tone(f * m, at, du, .05 * v * a, 'sine', f * m * .998, d, .003));
  tone(f * 1.006, at, 2.6, .02 * v, 'sine', null, d, .003); noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1, vol: .08 * v, dest: d }); }
/* EL PASO EN EL POLVO del almacén: la bota en la madera, el polvo que cruje y la sala enorme que lo devuelve. En seco: aquí ya no hay agua */
function m4PasoPolvoSK(at, v = 1) { const d = sonBusSK('cuevaFx'), x = sonBusSK('sfx'); tone(92, at, .22, .22 * v, 'sine', 55, x, .003); noiseHit(at, .05, { type: 'bandpass', f: 600, q: 1, vol: .16 * v, dest: x }); noiseHit(at + .01, .16, { type: 'bandpass', f: 2100, f2: 1300, q: .8, vol: .05 * v, atk: .02, dest: x });
  noiseHit(at, .1, { type: 'lowpass', f: 700, brown: true, vol: .12 * v, dest: d }); noiseHit(at + .02, .5, { type: 'highpass', f: 4200, vol: .012 * v, atk: .08, dest: d }); }
/* del capítulo 3 (viven en su 65_musica.js): el tambor de Aguijón («No la sueltes.») y la tapa de Pliego */
function m4TamborAguijonSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(49, at, 2.2, .45 * v, 'sine', 41, d, .004); tone(98, at, .5, .14 * v, 'sine', 70, d, .003); tone(147, at, .18, .05 * v, 'triangle', 100, d, .002);
  noiseHit(at, .2, { type: 'lowpass', f: 380, vol: .3 * v, brown: true, dest: d }); noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1, vol: .06 * v, dest: d }); }
function m4CofreSK(at, v = 1) { const d = sonBusSK('sfx'); thump(at, .7 * v, 120); noiseHit(at, .04, { type: 'bandpass', f: 900, q: 2, vol: .15 * v, dest: d }); tone(380, at, .08, .05 * v, 'triangle', 300, d, .001); for (let k = 0; k < 3; k++) tone(3000 + 2000 * hsh(k, 17), at + .02 + k * .03, .12, .007 * v, 'sine', null, d, .001); }
/* tragar (Brusca) y el trombón triste de dos notas (la tuba que se cae: por los efectos, que los silencios no callan) */
function m4TragaSK(at, v = 1) { const d = sonBusSK('sfx'); tone(320, at, .18, .05 * v, 'sine', 120, d, .01); thump(at + .1, .3 * v, 110); m4BurbujaSK(at + .25, .6 * v, 420, d); }
function m4TristeSK(at, v = 1, n = 46) { const d = sonBusSK('sfx'); sonTubaLigadaSK(n, at, .42, .9 * v, { dest: d }); sonTubaLigadaSK(n - 1, at + .5, 1.1, v, { desde: n, cae: -4, dest: d }); }
/* TECLEAR de t0 a t1 (una ráfaga a máquina, con sus espacios); o.p = el paso, o.bus ('lejos': la oficina de al lado), o.pan */
function m4TecleoSK(at_, t0, t1, v = 1, s = 0, o = {}) { const p = o.p ?? .085; for (let t = t0, k = 0; t < t1 - .02; k++) { const kk = k, h = hsh(k + s * 7, 1031); at_(t, a => sonMaquinaSK(a, v * (.7 + .3 * h), h < .12 ? 'espacio' : 'tecla', { s: kk + s, dest: sonBusSK(o.bus || 'sfx'), pan: o.pan })); t += p * (.75 + .6 * hsh(k, 1033 + s)) + (h < .12 ? p : 0); } }
/* LA OFICINA DE AL LADO (de t0 a t1): ráfagas sueltas de máquina de escribir, lejos, con algún margen y algún retorno de carro */
function m4OficinaLejosSK(at_, t0, t1, v = 1, s = 0) { for (let t = t0 + .4 * hsh(s, 3), k = 0; t < t1 - 1; k++) { const h = hsh(k + s * 5, 1041), du = .35 + .9 * h, kk = k; m4TecleoSK(at_, t, t + du, .8 * v, s + k * 3, { bus: 'lejos', p: .11 });
  if (h > .7) at_(t + du + .1, a => { const d = sonBusSK('lejos'); sonMaquinaSK(a, .9 * v, 'campanilla', { dest: d }); if (kk % 2) sonMaquinaSK(a + .25, .9 * v, 'carro', { dest: d }); }); t += du + .9 + 2.6 * hsh(k, 1043 + s); } }
/* LA MEGAFONÍA de Bajamar (para el hilo musical): un altavoz de lata (300 Hz – 2,6 kHz con la nariz en 1,3 kHz) que suena en la sala */
function m4MegafonoSK() { return sonNodoSK('m4:megafono', () => { const ac = AU.ac, en = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), pk = ac.createBiquadFilter(), x = ac.createGain(), y = ac.createGain();
  hp.type = 'highpass'; hp.frequency.value = 420; hp.Q.value = .8; lp.type = 'lowpass'; lp.frequency.value = 2600; lp.Q.value = .8; pk.type = 'peaking'; pk.frequency.value = 1300; pk.Q.value = 1.6; pk.gain.value = 7; x.gain.value = .9; y.gain.value = .6;
  en.connect(hp); hp.connect(pk); pk.connect(lp); lp.connect(x); x.connect(AU.bM); lp.connect(y); y.connect(MUS_SK.salaIn); return { en, sal: [x, y] }; }).en; }
/* cuánto de [t0, t1] se habla (0…1); f(d) elige las líneas que cuentan */
function m4HablanSK(t0, t1, f) { let s = 0; for (const d of DLG) { if (f && !f(d)) continue; const a = d.t - .1, b = d.t + (d.tw ?? d.txt.length / 15) + .15; s += Math.max(0, Math.min(t1, b) - Math.max(t0, a)); } return clamp(s / Math.max(.01, t1 - t0)); }
/* ===================================================================== LOS TEMAS DEL CAPÍTULO ===================================================================== */
/* BAJAMAR (fa mayor, 3/4 en corcheas): A y B, el vals · M, en menor (DECOMISADO) · H, con séptimas mayores (el hilo musical) · P, el minueto de Pliego */
const TEMA_BAJAMAR_SK = (() => { const A = 'f5:2 a5:2 c6:2 | bb5:2 g5:2 e5:2 | f5:4 a5:2 | g5:4 r:2 | f5:2 a5:2 c6:2 | d6:2 bb5:2 g5:2 | a5:2 g5:2 e5:2 | f5:4 r:2';
  return { A: sonParteSK(A, 'F | C7 | F | C | F | Bb | C7 | F'),
    B: sonParteSK('a5:4 g5:2 | f5:4 d5:2 | d5:2 f5:2 g5:2 | c5:4 r:2 | a5:4 g5:2 | f5:2 e5:2 d5:2 | c5:2 e5:2 g5:2 | f5:4 r:2', 'F | Dm | Gm | C | F | Dm | C7 | F'),
    M: sonParteSK('f5:2 ab5:2 c6:2 | bb5:2 g5:2 e5:2 | f5:6', 'Fm | C7 | Fm'),
    H: sonParteSK(A, 'Fmaj7 | C7 | Fmaj7 | C7 | Fmaj7 | Bbmaj7 | C7 | Fmaj7'),
    P: sonParteSK('f5:1 e5:1 f5:1 g5:1 a5:2 | c5:2 c5:2 r:2 | d5:1 e5:1 f5:1 d5:1 bb4:2 | a4:2 g4:2 r:2 | a4:1 bb4:1 c5:1 d5:1 e5:1 f5:1 | g5:2 e5:2 c5:2 | f5:1 c5:1 a4:1 c5:1 g4:1 e4:1 | f4:4 r:2', 'F | C | Bb | C | F | C | F,C | F') }; })();
Object.assign(VERSION_SK, {
  /* LA CIUDAD: el arpa sube en arpegios (todo aquí sube, como las burbujas), el colchón grave, el vibráfono con la melodía (y el arpa encima) y burbujas afinadas
     (o.burbujas 0…1: cuántas); o.lidio (el si natural en los acordes mayores: el frío), o.quieta (el arpegio a negras), o.colchon */
  bajamar: { bus: 'sala', paso(s, A, t, v, I, put) { const o = I.o, e8 = I.e8, may = A.n.some(n => (n - A.r) % 12 === 4), arp = [A.r + 12, A.n[0], A.n[1], A.n[2], o.lidio && may ? A.r + 30 : A.n[0] + 12, A.n[1] + 12];
      if (s === 0) put(t, a => { sonCuerdasSK([A.r, A.r + 7, A.r + 12], a, 6 * e8, .7 * v * (o.colchon ?? 1), { atk: Math.min(.8, 2 * e8), rel: .9, f: 520, vib: 3 }); sonArpaPedalSK(A.r, a, 6 * e8, .5 * v); });
      if (!o.quieta || s % 2 === 0) put(t, a => sonArpaPedalSK(arp[s], a, Math.max(1.4, 4 * e8), (s ? .42 : .6) * v));
      if (o.burbujas && s % 2 && hsh(I.b * 6 + s, 77) < o.burbujas) put(t + e8 * .5, a => m4BurbujaSK(a, .35 * v, NT(A.n[(I.b + s) % 3] + 12) / 2, sonBusSK('sala'), 2)); },
    mel(n, a, d, v) { sonVibrafonoSK(n, a, Math.max(1.6, d + 1), .9 * v, { motor: 4.2 }); sonArpaPedalSK(n + 12, a + .015, 1.6, .3 * v); } },
  /* EL VALS DE MÁQUINAS DE ESCRIBIR: tuba en 1, teclas en 2 y 3 (con su pizzicato), la campanilla del margen en el último compás de cada frase de cuatro y EL
     RETORNO DE CARRO de platillo (la carraca antes y el tope en el 1 siguiente); la melodía, en vibráfono seco y pizzicato. o.vamp(b) o true (solo tuba y teclas),
     o.galope(t) 0…1 (teclas en todas las corcheas: el galope), o.timbre (el de mostrador, afinado), o.clave(b) (el clave dobla: manda Pliego), o.sinCarro */
  oficina: { bus: 'mus', paso(s, A, t, v, I, put) { const o = I.o, e8 = I.e8, G = o.galope ? o.galope(t) : 0, frase = I.k % 4, sd = I.b * 6 + s, vamp = typeof o.vamp === 'function' ? o.vamp(I.b) : o.vamp, cd = Math.min(.3, e8 * 1.6);
      if (s === 0) { put(t, a => { sonTubaSK(A.r, a, e8 * (G > .5 ? 1.1 : 1.5), (vamp ? .6 : .85) * v); if (!vamp || G) sonPizzSK(A.r + 12, a, .5 * v, .25); });
        if (frase === 0 && I.b > 0 && !o.sinCarro) put(t - cd, a => sonMaquinaSK(a, .75 * v, 'carro', { dur: cd, s: sd })); }
      if (s === 2 || s === 4) { put(t, a => { sonMaquinaSK(a, .7 * v, 'tecla', { s: sd, pan: s === 2 ? -.25 : .25 }); if (!vamp) A.n.forEach((n, i) => sonPizzSK(n, a + i * .006, .3 * v, .16)); });
        if (s === 4 && !G) put(t + e8 * .5, a => sonMaquinaSK(a, .45 * v, 'tecla', { s: sd + 1, pan: .25 })); }
      if (G > .3 && s % 2) put(t, a => sonMaquinaSK(a, .4 * v * G, 'tecla', { s: sd + 2 }));
      if (s === 3 && frase === 3 && !o.sinCarro) put(t, a => sonMaquinaSK(a, .7 * v, 'campanilla'));
      if (s === 3 && I.split) put(t, a => sonTubaSK(A.r, a, e8 * 1.2, .7 * v));
      if (o.timbre && s === 4 && frase === 1) put(t, a => sonTimbreMostradorSK(a, .3 * v, { n: A.n[2] + 36 > 100 ? A.n[2] + 24 : A.n[2] + 36, dur: .9 })); },
    mel(n, a, d, v, I) { sonVibrafonoSK(n, a, Math.min(.5, d + .12), .95 * v, { seco: true }); sonPizzSK(n + 12, a, .55 * v, .2); if (I.o.clave && I.o.clave(I.b)) sonClaveSK(n, a, Math.min(.4, d), .8 * v); } },
  /* LA ESGRIMA: el clave con la melodía a dos octavas y el bajo en 1 y 4, los acordes arpegiados en 3 y 6, y las castañuelas (ta en 1 y 4, pi en 3, el redoble
     en 6). Con o.lento (0…1), A CÁMARA LENTA: las castañuelas graves y largas, los arpegios desgranados, un colchón de cuerdas que sostiene, el timbal cada dos
     compases y el vibráfono doblando arriba (lo que queda de brillo bajo el agua) */
  esgrima: { bus: 'mus', paso(s, A, t, v, I, put) { const o = I.o, e8 = I.e8, L = o.lento ?? 0, q = I.split ? A.r + 12 : (A.r + 7 > 49 ? A.r - 5 : A.r + 7) + 12;
      if (s === 0) put(t, a => { sonClaveSK(A.r + 12, a, e8 * 2.6, .9 * v); sonClaveSK(A.r, a, e8 * 2.6, .5 * v); sonCastanuelasSK(a, .55 * v, 'ta', { lento: L, pan: -.3 }); if (L && !(I.b % 2)) sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .4 * v);
        if (L) sonCuerdasSK([A.r + 12, ...A.n], a, 6 * e8, .5 * v, { atk: e8, rel: .8, f: 900, vib: 4 }); });
      if (s === 3) put(t, a => { sonClaveSK(q, a, e8 * 2.4, .75 * v); sonCastanuelasSK(a, .45 * v, 'ta', { lento: L, pan: .3 }); });
      if (s === 2 || s === 5) put(t, a => { A.n.forEach((n, i) => sonClaveSK(n + 12, a + i * (L ? .07 : .018), e8 * 1.4, .45 * v)); if (s === 5) sonCastanuelasSK(a, .4 * v, 'ria', { lento: L * .8, pan: .3 }); else sonCastanuelasSK(a, .3 * v, 'pi', { lento: L, pan: -.3 }); });
      if (!L && (s === 1 || s === 4)) put(t, a => sonCastanuelasSK(a, .22 * v, 'pi', { pan: -.3 })); },
    mel(n, a, d, v, I) { sonClaveSK(n + 12, a, d * .95, .95 * v); sonClaveSK(n, a + .008, d * .9, .55 * v); if (I.o.lento) sonVibrafonoSK(n + 12, a, d + .8, .3 * v, { motor: 3 }); } },
  /* EL HILO MUSICAL de sala de espera (por megafonía): el vals de Bajamar con séptimas mayores, bajo, escobillas y un vibráfono con el motor a toda marcha */
  hilo: { bus: 'mus', paso(s, A, t, v, I, put) { const e8 = I.e8, sw = s % 2 ? e8 * .16 : 0;
      if (s === 0) put(t, a => { const d = m4MegafonoSK(); tone(NT(A.r + 12), a, e8 * 1.8, .09 * v, 'triangle', null, d, .01); noiseHit(a, e8 * 1.5, { type: 'bandpass', f: 2300, q: .8, vol: .02 * v, atk: .02, dest: d }); });
      if (s === 2 || s === 4) put(t, a => { const d = m4MegafonoSK(); A.n.forEach(n => tone(NT(n + 12), a, e8 * 1.2, .022 * v, 'triangle', null, d, .012)); noiseHit(a, .03, { type: 'bandpass', f: 2500, q: 1.5, vol: .03 * v, dest: d }); });
      if (s === 3 && I.b % 2) put(t + sw, a => tone(NT(A.r + 19), a, e8, .06 * v, 'triangle', null, m4MegafonoSK(), .01));
      if (s === 5) put(t + sw, a => noiseHit(a, .02, { type: 'bandpass', f: 2600, q: 2, vol: .018 * v, dest: m4MegafonoSK() })); },
    mel(n, a, d, v) { sonVibrafonoSK(n, a, Math.max(.9, d + .5), 1.1 * v, { motor: 6.2, dest: m4MegafonoSK() }); } } });
/* una frase suelta de una parte (n compases desde k0, a `compas` s cada uno): f(nota, a, duración, compás) la toca */
function m4FraseSK(at, P, k0, n, t0, compas, f) { for (let i = 0; i < n; i++) for (const [p, nn, d] of P.mels[(k0 + i) % P.mels.length]) at(t0 + (i + p / 6) * compas, a => f(nn, a, d * compas / 6, i)); }
/* ¿está libre de diálogo el compás b? (para la melodía: solo donde no se habla) */
function m4LibreSK(t0, compas, umbral = .2, f) { return b => m4HablanSK(t0 + b * compas, t0 + (b + 1) * compas, f) < umbral; }
/* ===================================================================== LOS TIEMPOS ===================================================================== */
/* Por escena (SON_SK.SKMAR…), para que los lean las escenas. Lo que dibujan los directores manda: cada módulo de escenas publica <prefijo>TiemposSK() en la
   forma {SKMAR: {clave: segundo, …}, …} (se leen todas, con guarda). Cada clave se lee con su forma: nu (un instante; si llega una lista, el primero), par ([desde, hasta…]: si llega un
   número, se desplaza la reserva; si llegan menos, el resto sale de la reserva), li (una lista de instantes: un número vale por [número] y [] es «no suena») y
   cam ({campo: segundo}). Lo que falte sale de las marcas de 07_dialogos.js. Se calcula al cargar y otra vez al montar el sonido (filmEventsSK).
   LOS COMPASES DE CADA MÚSICA salen de las marcas (no de D1/D2): la imagen puede leerlos de aquí (SON_SK.SKVEN.compases, SON_SK.SKREC.vals…). */
function m4TiemposSK(soloMarcas) { const M = SKMAR, B = SKBAJ, S = SKBAS, R = SKREC, V = SKVEN, U = SKDUE, L = SKSEL, P = SKPER, Q = SKQUE, Z = SKSAL, F = SKFIN;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }, ob = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  /* quién publica: cualquier función global <prefijo>TiemposSK() de las escenas (ateTiemposSK, queTiemposSK, aduTiemposSK, selTiemposSK…); de lo que devuelva
     solo se leen las claves de escena (SKMAR…SKFIN); si dos publican la misma escena, se suman (manda la última) */
  const D = {}; if (!soloMarcas) for (const k of Object.keys(globalThis)) { if (!/^[a-z][a-z0-9]*TiemposSK$/.test(k) || /^(m4|cab|son)TiemposSK$/.test(k) || typeof globalThis[k] !== 'function') continue;
    const r = lee(globalThis[k]); for (const q in r) if (/^SK[A-Z]{3}$/.test(q) && ob(r[q]) === r[q]) D[q] = Object.assign(D[q] || {}, r[q]); }
  const dM = ob(D.SKMAR), dB = ob(D.SKBAJ), dS = ob(D.SKBAS), dR = ob(D.SKREC), dV = ob(D.SKVEN), dU = ob(D.SKDUE), dL = ob(D.SKSEL), dP = ob(D.SKPER), dQ = ob(D.SKQUE), dZ = ob(D.SKSAL), dF = ob(D.SKFIN);
  const num = x => typeof x === 'number' && isFinite(x);
  const nu = (o, k, def) => { const x = Array.isArray(o[k]) ? o[k][0] : o[k]; return num(x) ? x : def; };
  const par = (o, k, def) => { let x = o[k]; if (num(x)) x = [x]; if (!Array.isArray(x) || !x.length || !x.every(num)) return def; const r = def.map((d, i) => i < x.length ? x[i] : d + x[x.length - 1] - def[x.length - 1]); for (let i = 1; i < r.length; i++) r[i] = Math.max(r[i], r[i - 1] + .05); return r; };
  const li = (o, k, def) => { const x = o[k]; if (num(x)) return [x]; if (!Array.isArray(x)) return def; return x.map(y => Array.isArray(y) ? y[0] : y).filter(num); };
  const cam = (o, k, def) => { const x = ob(o[k]), r = { ...def }; for (const c in def) if (num(x[c])) r[c] = x[c]; return r; };
  /* el agache de UNA línea (la que dice `who` cerca de t): [desde, hasta, nivel] */
  const linea = (who, t, niv) => { const d = num(t) ? DLG.filter(q => q.who === who && Math.abs(q.t - t) < 1.6).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0] : null; return d ? [d.t - .15, d.t + (d.tw ?? d.txt.length / 15) + .15, niv] : [-2, -1, niv]; };
  const cada = (t0, t1, p, f = t => t) => { const o = []; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
  /* ---------- 1 · MAR ABIERTO ---------- */
  const chof = nu(dM, 'chof', M.chof), pop = nu(dM, 'pop', M.pop + .05);
  /* ---------- 5 · EL MONTAJE DE VENTANILLAS: [desde, hasta, compases, parte del vals, compás de la parte]; entre marcador y manana, el parón del marcador ---------- */
  const tramos = [[V.sale, V.v3, 2, 'A', 0], [V.v3, V.poliza, 4, 'A', 2], [V.poliza, V.marcador, 4, 'B', 0], [V.manana, V.octavia, 10, 'A', 0], [V.octavia, V.come, 5, 'B', 0], [V.come, V.traga, 3, 'B', 5],
    [V.traga, V.otro, 3, 'A', 0], [V.otro, V.balda, 4, 'A', 3], [V.balda, V.letra, 6, 'B', 2]];
  const compases = []; for (const [a, b, n] of tramos) for (let k = 0; k < n; k++) compases.push(a + k * (b - a) / n);
  const cOct = (V.come - V.octavia) / 5;
  /* ---------- 6 · EL DUELO ---------- */
  const tic = nu(dU, 'tic', U.tic + .2), combo = cam(dU, 'combo', { tajo: U.combo + .8, parada: U.combo + 2.0, estocada: U.combo + 3.2 }), clava = nu(dU, 'clava', U.clava + .5);
  const tajo = par(dU, 'tajo', [U.tajo + .3, U.tajo + 2.6]), rampa = par(dU, 'rampa', [U.rampa + .3, U.rampa + 2.0, U.rampa + 3.6]), desarma = par(dU, 'desarma', [U.desarma + .4, U.desarma + 2.2]);
  const cLento = (U.combo - U.estocada1) / 12, hilo = { t0: U.sevan, compas: (U.END - U.sevan) / 8 };
  /* ---------- 7 · EL SELLO ---------- */
  const plom = nu(dL, 'plom', L.plom + .25), plom2 = nu(dL, 'plom2', L.plom2 + .25), rueda = par(dL, 'rueda', [L.rueda + .2, L.rueda + 3.0]);
  /* ---------- 4 y 8 · LOS VALSES DE LA RECOLECTORA ---------- */
  const cRec = (R.buenosdias - R.sombra) / 4, nRec = Math.max(4, Math.round((R.END - R.sombra) / cRec)), nPer = Math.max(4, Math.round((P.END - P.desliza) / cRec));
  return {
    /* dónde estamos (decide los lechos, el eco y el agache): [desde, nombre] */
    lugares: [[0, 'negro'], [SKINT.A, 'intro'], [M.tunel, 'tunel'], [chof, 'mar'], [M.fondo, 'fondo'], [B.A, 'ciudad'], [S.A, 'aduana'], [R.A, 'deposito'], [V.A, 'ventanillas'], [V.balda, 'deposito'],
      [V.letra, 'ventanillas'], [U.A, 'subastas'], [U.vacia, 'vacia'], [L.A, 'sello'], [P.A, 'subastas'], [Q.A, 'borde'], [Z.cae, 'nada'], [Z.almacen, 'almacen'], [F.A, 'fin']],
    /* LOS SILENCIOS: [desde, hasta, cuánto ambiente queda]; la música se calla del todo (los efectos siguen) */
    mudos: [[S.anteriorE + .05, S.sinnombre - .05, .7], [R.silencio, R.intranquila - .05, .8], [V.marcador + .1, V.manana - .05, 1], [V.letra + .1, V.disposicion - .05, .8], [U.silencio, U.tocado - .05, .6],
      [plom + .06, L.levanta, .5], [Q.silencio - .2, Q.tenazas - .1, 1], [Z.aterriza + .8, Z.END, 1]],
    /* agaches especiales: [desde, hasta, nivel]. A cámara lenta el tema se oye bajo las voces; en «No la sueltes.» (Aguijón, un segundo) casi calla */
    agacheEsp: [[U.nosueltes - .15, U.nosueltesE + .1, .07], linea('funcionario', V.poliza, .11), linea('globo', V.manana2, .085), linea('pliego', L.valido, .14), [U.lento, U.tic, .34]],
    grimr: DLG.filter(d => d.who === 'grimr').map(d => d.t),
    SKMAR: { tunel: [M.tunel, chof], chof, chofs: li(dM, 'chofs', [chof + .25, chof + .5]), hunde: M.hunde, mofletes: nu(dM, 'mofletes', M.mofletes + .3), brusca: li(dM, 'brusca', [M.brusca + .4, M.brusca + .9, M.brusca + 1.4]),
      pliego: par(dM, 'pliego', [M.pliego + .2, M.pliego + 2.2]), fondo: li(dM, 'fondo', [M.fondo + .3, M.fondo + .9, M.fondo + 1.5]), pop, respira: nu(dM, 'respira', M.respira + .2),
      mira: li(dM, 'mira', [M.mira + .5, M.mira + 1.5, M.mira + 2.5]), cangrejito: nu(dM, 'cangrejito', M.cangrejito + .6), pif: li(dM, 'pif', [M.encoge + .5]),
      /* lo que la imagen propone (sin reserva: si no se publica, no suena) */
      glub: li(dM, 'glub', []), pasa: li(dM, 'pasa', []), blubs: li(dM, 'blubs', []), vuelve: li(dM, 'vuelve', []), gotas: li(dM, 'gotas', []),
      bajamar: { t0: M.cortesia, compas: (M.tresdiasE - M.cortesia) / 8 } },
    SKBAJ: { ciudad: (v => { const n = Math.max(1, Math.round((B.colas - v) / 2.6)); return { t0: v, n, compas: (B.colas - v) / n }; })(nu(dB, 'vuela', typeof ATE_BAJ_SK !== 'undefined' && num(ATE_BAJ_SK.tVuela) && ATE_BAJ_SK.tVuela < B.colas - 1 ? ATE_BAJ_SK.tVuela : B.ciudad)),   /* la ciudad se revela en el corte a la grúa */
      vals: { t0: B.colas, compas: (B.marcador - B.colas) / 10 }, numero: nu(dB, 'numero', B.numero + .9), marcador: nu(dB, 'marcador', B.marcador + .5), cambia: num(nu(dB, 'marcador', NaN)),
      suspiro: nu(dB, 'suspiro', B.suspiro + .9), minueto: [B.lee, B.b12], fondo: { t0: B.b12, compas: (B.megusta - B.b12) / 8 }, margen: B.megustaE + .15, pif: li(dB, 'pif', []), algas: li(dB, 'algas', []), coge: li(dB, 'coge', []), alga: li(dB, 'alga', []), corre: li(dB, 'corre', []),
      aduana: { t0: B.aduana, compas: (S.sala - B.aduana) / 3 } },
    SKBAS: { vals: { t0: S.sala, compas: (S.sube - S.sala) / 16 }, brusca: nu(dS, 'brusca', S.brusca + .6), pliego: nu(dS, 'pliego', S.pliego + .5), timbre: S.companeroE + .12, sube: nu(dS, 'sube', S.sube + 1.2),
      aguja: par(dS, 'aguja', [S.aguja + .2, S.aguja + 1.2, S.aguja + 2.1]), campana: par(dS, 'campana', [S.campana + .1, S.eter - .5]), giran: nu(dS, 'giran', S.giran + .5),
      tasacion: par(dS, 'tasacion', [S.tasacion + .3, S.tasacion + 1.9, S.tasacion + 2.4]), varadero: S.varadero + .4, etiqueta: nu(dS, 'etiqueta', S.etiqueta + 1.4), teclas: S.skiE + .08, cursor: nu(dS, 'cursor', S.anterior + .25),
      pif: li(dS, 'pif', [S.calla + 1.4]), tema: S.buscaotraE + .15 },
    SKREC: { triste: { t0: R.deposito + .5, compas: (R.sombra - R.deposito - .9) / 3 }, vals: { t0: R.sombra, compas: cRec, n: nRec }, entra: par(dR, 'entra', [R.entra, R.chistera - .2]), chistera: nu(dR, 'chistera', R.chistera + .5),
      tarjeta: nu(dR, 'tarjeta', R.tarjeta + 1.0), examina: par(dR, 'examina', [R.examina + .2, R.oncemil - .3]), tarro: par(dR, 'tarro', [R.tarro + .4, R.tarro + 2.0]), inclina: nu(dR, 'inclina', R.inclina + .4),
      frascos: li(dR, 'frascos', []), seva: par(dR, 'seva', [R.seva + .2, R.END - .3]), pif: li(dR, 'pif', []),
      detras: par(dR, 'detras', [R.examina + 5.3, R.merma + 3.94]), guarda: nu(dR, 'guarda', R.esperarE - .5), aparta: nu(dR, 'aparta', R.seva + .55) },
    SKVEN: { tramos, compases, galope: [V.octavia, V.balda], sello3: nu(dV, 'sello3', V.v3 + 2.2), timbre: li(dV, 'timbre', [V.bien + .1]), marcador: nu(dV, 'marcador', V.marcador + .5), suspiro: nu(dV, 'suspiro', V.marcador + 1.1),
      hincha: li(dV, 'hincha', [V.hincha1 + .3, V.hincha2 + .4]), atasca: nu(dV, 'atasca', V.hincha2 + 1.7), sellos8: li(dV, 'sellos8', [1, 2, 3, 4].map(k => V.octavia + k * cOct)),
      come: par(dV, 'come', [V.come + .2, V.traga - .2]), traga: nu(dV, 'traga', V.traga + 1.2), numero: nu(dV, 'numero', V.otro + 1.0), pif: li(dV, 'pif', [V.balda + 1.4]), para: V.letra,
      puerta: par(dV, 'puerta', [V.puerta + .3, V.puerta + 1.2, V.puerta + 2.6]), floreo: V.pezespadaE + .1, lupa: nu(dV, 'lupa', V.letra + 1.45), cierra: nu(dV, 'cierra', V.pezespada + 3.85), giran: nu(dV, 'giran', V.puerta + .4) },
    SKDUE: { ceremonia: { t0: U.sala, compas: (U.enguardia - U.sala) / 4 }, saludo: nu(dU, 'saludo', U.saludo + .8), lento: U.lento, tema: { t0: U.estocada1, compas: cLento, n: 12 }, remate: { t0: U.combo, compas: (U.tic - U.combo) / 4 },
      estocada1: par(dU, 'estocada1', [U.estocada1 + .3, U.estocada1 + 2.3]), tajo, tambor: U.nosueltes - .4, desarma, rampa, clava, combo, tic, deshincha: par(dU, 'deshincha', [U.silencio + .5, U.silencio + 2.1]),
      desclava: nu(dU, 'desclava', U.desclava + .9), sirena: (z => [z[0], Math.max(z[0] + .6, Math.min(z[1], U.queeseso - .8))])(par(dU, 'sirena', [U.sirena, U.sirena + 2.4])), banderin: nu(dU, 'banderin', U.lento + .1), ceja: nu(dU, 'ceja', U.desarma + 2.6), lacre: nu(dU, 'lacre', U.ganado + 1), cuadra: nu(dU, 'cuadra', U.silencio + 1.2),
      masca: li(dU, 'masca', cada(U.lento + .6, tic - .3, .72).filter(t => t < U.nosueltes - 1 || t > U.nosueltesE + .5)),   /* Brusca masca a velocidad normal durante la cámara lenta */ levantan: nu(dU, 'levantan', U.sirena + 1.0), sevan: par(dU, 'sevan', [U.sevan, U.cafe - .3]), hilo,
      pif: li(dU, 'pif', [U.vacia + .8]), ella: U.comido - .6, parones: Array.isArray(dU.parones) ? dU.parones.filter(x => Array.isArray(x) && num(x[0]) && num(x[1])) : [],
      golpes: [[tajo[1], .7], [desarma[0], .6], [rampa[1], .8], [clava, 1], [combo.tajo, .6], [combo.parada, .8], [tic, 1]] },
    SKSEL: { hilo: { t0: L.A, compas: hilo.compas }, ronca: li(dL, 'ronca', cada(L.octavia + .4, L.muerde - 2, 3.1).filter(t => m4HablanSK(t, t + 2.4) < .3)), pasos: li(dL, 'pasos', cada(L.puntillas + .3, L.acta - .2, .55)), acta: nu(dL, 'acta', L.acta + .5),
      cuadra: li(dL, 'cuadra', [L.acta + 1.2, L.acta + 1.7, L.acta + 2.2]), muerde: nu(dL, 'muerde', L.muerde + .5), tira: par(dL, 'tira', [L.muerde + .8, plom - .1]), plom, levanta: par(dL, 'levanta', [L.levanta + .2, L.levanta + 2.4]),
      eter: cam(dL, 'eter', { t0: L.eter, dur: 2.4 }), alisa: nu(dL, 'alisa', L.alisa + .4), pompa: L.pompa, pif: li(dL, 'pif', [L.pompa + .4]), salto: nu(dL, 'salto', L.acta + .25), copiaPosa: nu(dL, 'copiaPosa', L.copia + 1.65), rueda, clacs: li(dL, 'clacs', cada(rueda[0], rueda[1] + .01, (rueda[1] - rueda[0]) / 5)),
      copia: nu(dL, 'copia', L.copia + .6), tira2: par(dL, 'tira2', [L.tira + .2, plom2 - .1]), plom2, aprobado: nu(dL, 'aprobado', L.aprobado + .9), ojo: par(dL, 'ojo', [L.ojo + .3, L.ojo + .9, L.ojo + 1.4, L.ojo + 1.9]),
      duerme: nu(dL, 'duerme', L.duerme + .5), golpes: [[plom, 1], [plom2, 1]] },
    SKPER: { campanadas: li(dP, 'campanadas', [P.doce + .1, P.doce + 1.5]),   /* el reloj está parado en las doce: no cuenta la hora; dos toques, lejos, que solo dicen «se reanuda la sesión» */
      planta: nu(dP, 'planta', P.planta + .4), sella: nu(dP, 'sella', P.sella + 1.7), descuelga: nu(dP, 'descuelga', P.sella + 2.6),
      martillo: nu(dP, 'martillo', P.sella + 2.95), golpes: li(dP, 'golpes', []), tasas: li(dP, 'tasas', [P.tasas + 1.0, P.tasas + 2.2, P.tasas + 3.4, P.tasas + 4.7]), cuarenta: P.tasasE + .08,
      vals: { t0: P.desliza, compas: (P.END - P.desliza) / nPer, n: nPer }, desliza: par(dP, 'desliza', [P.desliza + .2, P.desliza + 2.2]), burbuja: nu(dP, 'burbuja', P.burbuja + .05), respira: nu(dP, 'respira', P.burbuja + 1.5),
      lapiz: par(dP, 'lapiz', [P.lapiz + .3, P.lapiz + .9, P.lapiz + 1.5, P.lapiz + 3.2]), chistera: nu(dP, 'chistera', P.chistera + .8), rastro: par(dP, 'rastro', [P.rastro + .1, P.END - .2]) },
    SKQUE: { tema: { t0: Q.borde, compas: (Q.silencio - .4 - Q.borde) / 11 }, ronca: li(dQ, 'ronca', cada(Q.borde + 1.2, Q.END - 2, 5.4)), masca: li(dQ, 'masca', cada(Q.borde + .6, Q.ofendida - .3, .8)),
      dobla: nu(dQ, 'dobla', Q.silencio + 2.8), guarda: nu(dQ, 'guarda', Q.silencio + 4.0), final: Q.ondea + .2 },
    SKSAL: { brilla: par(dZ, 'brilla', [Z.brilla, Z.cae]), cierra: nu(dZ, 'cierra', Z.cierra + .25), traga: nu(dZ, 'traga', Z.cierra + .7), cae: par(dZ, 'cae', [Z.cae, Z.almacen]), frasco: nu(dZ, 'frasco', Z.almacen + 1.2),
      aterriza: li(dZ, 'aterriza', [Z.aterriza, Z.aterriza + .25, Z.aterriza + .5]), grimr: Z.nocontesta + .3, paso: nu(dZ, 'paso', Z.paso + 1.2),
      ronca: li(dZ, 'ronca', (per => cada(Math.ceil((Z.A + .2) / per) * per, Z.cae - .8, per))(typeof BAJ_RONCA_SK !== 'undefined' && num(BAJ_RONCA_SK.per) ? BAJ_RONCA_SK.per : 3.8)),
      tiembla: par(dZ, 'tiembla', [Z.cae - 2, Z.cae]), abre: nu(dZ, 'abre', Z.pasillo + .2) },
    SKFIN: { losa: nu(dF, 'losa', F.piedra), creditos: { t0: F.creditos, compas: .952 } } }; }
const SON_SK = m4TiemposSK();   /* y otra vez al montar la partitura (filmEventsSK), con todo cargado */
/* ===================================================================== LAS ESCENAS ===================================================================== */
const M4_FA_SK = [5, 7, 9, 10, 0, 2, 4];   /* la escala de fa mayor (para los glissandos de arpa de Bajamar) */
/* EL VALS DE LA RECOLECTORA, compás a compás según quién habla: ella (o nadie: está haciendo algo) = todo (tuba, celesta y melodía); otro = solo la tuba,
   que no se va; Grímr o un silencio = nada. o.nivel(b, desde, hasta) lo decide a mano (null = lo de siempre) */
function m4ValsRecSK(E, t0, compas, n, o = {}) { const esR = d => d.who === 'recolectora', esG = d => d.who === 'grimr';
  const niv = b => { const a = t0 + b * compas, z = a + compas, m = a + compas * .5; if (o.nivel) { const x = o.nivel(b, a, z); if (x != null) return x; }
    if (SON_SK.mudos.some(([m0, m1]) => m >= m0 && m < m1)) return 0; if (m4HablanSK(a, z, esG) > .3) return 0; if (m4HablanSK(a, z, esR) > .12) return 2; return m4HablanSK(a, z) > .3 ? 1 : 2; };
  const forma = []; for (let k = 0; k < n; k += 8) forma.push([(k / 8) % 2 ? 'B' : 'A', 0, Math.min(8, n - k)]);
  sonTocaSK(E, { ver: 'viscosa', tema: TEMA_RECOLECTORA_SK, t0, compas, forma, nivel: niv, mel: b => niv(b) > 1, cuerdas: o.cuerdas, v: o.v ?? 1, desde: o.desde, hasta: o.hasta }); }
/* 1 · MAR ABIERTO: el túnel, ¡CHOF! (y los otros dos), hundirse (un arpa que baja, cada vez más oscura: aún no hay burbuja y todo suena a 1 kHz), los mofletes,
   las burbujas de Brusca, Pliego que cae a plomo, posarse en el fondo, ¡POP! (se abre el oído: un glissando de arpa y el vibráfono), el vals de Bajamar muy
   quieto bajo el burbujero, respirar, las tres miradas, el cangrejito y el primer «pif» */
function m4MarSK(E, at) { const M = SKMAR, X = SON_SK.SKMAR;
  at(X.tunel[0], a => sonTunelSK(a, Math.max(.6, X.tunel[1] - X.tunel[0]), .9));
  at(X.chof, a => m4ChofSK(a, 1, 1)); X.chofs.forEach((t, k) => at(t, a => m4ChofSK(a, .55 - .1 * k, k + 2)));
  at(X.hunde, a => { m4HundeSK(a, Math.max(1, M.pliego - X.hunde), 1); sonConBusSK('sala', () => sonCuerdasSK([38, 45, 53], a, Math.max(2, M.blub - X.hunde), .9, { atk: 1.5, rel: 1.5, f: 600 })); });
  { const N = [86, 81, 77, 74, 69, 65, 62, 57, 53, 50], p = Math.max(.4, (M.blub - X.hunde - 1.2) / N.length); N.forEach((n, i) => at(X.hunde + .4 + i * p, a => sonConBusSK('sala', () => sonArpaPedalSK(n, a, 3, .8 - .04 * i)))); }
  at(X.mofletes, a => { const d = sonBusSK('sfx'); tone(190, a, .35, .06, 'triangle', 300, d, .05); m4BurbujaSK(a + .3, .8, 520, d); });
  X.brusca.forEach((t, k) => at(t, a => { m4BurbujaSK(a, 1, 380 + 60 * k); m4BurbujaSK(a + .09, .7, 520 + 60 * k); }));
  at(X.pliego[0], a => { const du = Math.max(.3, X.pliego[1] - X.pliego[0]); tone(520, a, du, .03, 'sine', 110, sonBusSK('sfxSala'), .1); m4BurbujasSK(a, du, .6, 13, { n: 8, sube: 1 }); });   /* se sale del cuadro por abajo: no se le oye tocar fondo */
  X.glub.forEach(t => at(t, a => { m4BurbujaSK(a, 1.2, 210, null, 1.7); m4BurbujaSK(a + .11, .8, 300); m4CofreSK(a + .16, .45); }));
  X.pasa.forEach(t => at(t, a => { const d = sonBusSK('sfxSala'); sonRuidoSK(a - .25, .6, { type: 'bandpass', f: 900, f2: 260, q: 1.2, vol: .02, vol2: .1, atk: .25, rel: .3, brown: true, dest: d }); m4BurbujasSK(a, .5, .5, 14, { n: 9, sube: 1 }); }));
  X.blubs.forEach((t, k) => at(t, a => { m4BurbujaSK(a, .55, 330 + 50 * k, sonBusSK('sfx')); m4BurbujaSK(a + .08, .4, 470 + 50 * k, sonBusSK('sfx')); }));
  if (X.vuelve.length > 1) for (let t = X.vuelve[0], k = 0; t < X.vuelve[1] - .05; t += .4, k++) { const kk = k; at(t, a => m4PosaSK(a, .22, kk + 7)); }
  X.gotas.forEach(t => { for (let i = 0; i < 17; i++) at(t + i * .04 + .02 * hsh(i, 71), a => tone(1900 + 900 * hsh(i, 73), a, .035, .009, 'sine', 1200, sonBusSK('sfx'), .002)); });
  X.fondo.forEach((t, k) => at(t, a => m4PosaSK(a, 1 - .15 * k, k)));
  at(X.pop, a => { m4PopSK(a, 1.1); sonConBusSK('sala', () => { sonArpaGlisSK(60, 89, a + .12, .8, .55, { escala: M4_FA_SK }); [65, 69, 72].forEach((n, i) => sonVibrafonoSK(n + 12, a + .9 + i * .03, 3, .5, { motor: 4.2 })); }); });
  sonTocaSK(E, { ver: 'bajamar', tema: TEMA_BAJAMAR_SK, t0: X.bajamar.t0, compas: X.bajamar.compas, forma: [['A', 0, 8]], quieta: true, burbujas: .4, v: .75, mel: m4LibreSK(X.bajamar.t0, X.bajamar.compas, .15), hasta: M.tresdiasE });
  at(X.respira, a => m4RespiraSK(a, 1));
  X.mira.forEach((t, k) => at(t, a => sonConBusSK('sala', () => sonVibrafonoSK([77, 74, 70][k % 3], a, .4, .7, { seco: true }))));
  at(X.cangrejito, a => m4CangrejoSK(a, 1)); X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1, k)));
  m4AmbBurbujasSK(at, X.chof + 2.5, M.END, 1, 1); }
/* 2 · BAJAMAR: el telón de algas y, en el corte a la grúa, la ciudad se abre (arpa, vibráfono, colchón y burbujas; con el si natural, que es el frío), las colas (entra EL VALS DE MÁQUINAS DE ESCRIBIR,
   con las oficinas de al lado), el dispensador de números, el marcador que NO cambia (y la música se para a esperarlo), el suspiro del pez del alga, EL SUSPIRO COLECTIVO, el minueto de Pliego en el clave (lee el
   cartel y es feliz), Bajamar muy quieta bajo las voces, la campanilla del margen tras «Me gusta.» y el vals hacia la aduana */
function m4BajSK(E, at) { const B = SKBAJ, X = SON_SK.SKBAJ, T = TEMA_BAJAMAR_SK;
  [72, 76, 79, 82].forEach((n, i) => at(X.ciudad.t0 - 1.2 + i * .3, a => sonConBusSK('sala', () => sonArpaPedalSK(n, a, 2, .5 + .1 * i))));
  at(X.ciudad.t0, a => sonConBusSK('sala', () => { sonArpaGlisSK(53, 89, a, 1.2, .5, { escala: M4_FA_SK }); sonCuerdasSK([29, 41, 48], a, Math.max(3.2, X.ciudad.n * X.ciudad.compas), .9, { atk: .6, rel: 1.5, f: 420 }); }));
  sonTocaSK(E, { ver: 'bajamar', tema: T, t0: X.ciudad.t0, compas: X.ciudad.compas, forma: [['A', 0, X.ciudad.n]], lidio: true, burbujas: .7 });
  sonTocaSK(E, { ver: 'oficina', tema: T, t0: X.vals.t0, compas: X.vals.compas, forma: [['A', 0, 8], ['A', 0, 2]], mel: b => b < 8, vamp: b => b >= 8, timbre: true, hasta: X.marcador });
  at(X.numero, a => m4DispensadorSK(a, 1)); if (X.cambia) at(X.marcador, a => m4MarcadorSK(a, 1, !(typeof ATE_BAJ_SK !== 'undefined' && ATE_BAJ_SK.pasa18))); at(X.suspiro, a => m4SuspiroSK(a, 1.1, 9, 1));
  if (X.algas.length) at(X.algas[0], a => { const du = Math.max(.6, (X.algas[1] ?? X.algas[0] + 2) - X.algas[0]); sonRuidoSK(a, du, { type: 'bandpass', f: 500, f2: 1300, q: .8, vol: .07, vol2: .015, atk: .3, rel: du * .5, dest: sonBusSK('sfxSala') }); m4BurbujasSK(a, du, .5, 22, { n: 5, sube: 1, pan: .7 }); });
  X.coge.forEach(t => at(t, a => paperFlip(a, .5))); X.alga.forEach(t => at(t, a => m4SuspiroSK(a, .5, 1, 5)));
  if (X.corre.length > 1) for (let t = X.corre[0], k = 0; t < X.corre[1] - .03; t += .14, k++) { const kk = k; at(t, a => { const d = sonBusSK('sfx'); tone(240 + 30 * (kk % 2), a, .05, .035, 'triangle', 150, d, .002); noiseHit(a, .03, { type: 'bandpass', f: 1100, q: 2, vol: .035, dest: d }); }); }
  m4FraseSK(at, T.P, 0, 2, X.minueto[0], (X.minueto[1] - X.minueto[0]) / 2, (n, a, d) => sonConBusSK('mus', () => sonClaveSK(n + 12, a, d * .9, .7)));
  sonTocaSK(E, { ver: 'bajamar', tema: T, t0: X.fondo.t0, compas: X.fondo.compas, forma: [['B', 0, 8]], quieta: true, burbujas: .5, v: .8, mel: m4LibreSK(X.fondo.t0, X.fondo.compas, .15), hasta: B.megusta - .1 });
  at(X.margen, a => sonMaquinaSK(a, .9, 'campanilla', { dest: sonBusSK('sfx') })); X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1, k + 2)));
  sonTocaSK(E, { ver: 'oficina', tema: T, t0: X.aduana.t0, compas: X.aduana.compas, forma: [['A', 5, 3]], timbre: true });
  m4OficinaLejosSK(at, B.colas, B.END, 1, 2); m4AmbBurbujasSK(at, B.A, B.END, .8, 2); }
/* 3 · LA BÁSCULA: el vals de la aduana (la melodía, solo donde no se habla), el plato bajo Brusca, bajo Pliego y bajo SKI, el timbre de «Compañero.», LA AGUJA
   (sube, tiembla, salta), LA ALARMA, todos giran, la tasación A PLUMA (rasca renglón a renglón, gira el papel), cinco notas del desierto bajo «Varadero»,
   la etiqueta (y el vals en menor: DECOMISADO), tres teclas para «SKI.» (y el cursor salta a la casilla roja), el silencio del nombre con su «pif», y la cabeza del tema en arpa tras «Busca otra.» */
function m4BasSK(E, at) { const S = SKBAS, X = SON_SK.SKBAS, T = TEMA_BAJAMAR_SK, c = X.vals.compas, libre = m4LibreSK(X.vals.t0, c, .2);
  at(X.vals.t0 - .3, a => sonConBusSK('mus', () => sonMaquinaSK(a, .75, 'carro', { dur: .3 })));
  sonTocaSK(E, { ver: 'oficina', tema: T, t0: X.vals.t0, compas: c, forma: [['A', 0, 8], ['B', 0, 8]], mel: libre, vamp: b => !libre(b), timbre: true, hasta: S.sube });
  at(X.brusca, a => m4PlatoSK(a, .9, 1)); at(X.pliego, a => { m4PlatoSK(a, .5, 2); m4CofreSK(a + .02, .8); }); at(X.timbre, a => sonTimbreMostradorSK(a, .8, { dest: sonBusSK('sfxSala') }));
  at(X.sube, a => m4PlatoSK(a, 1.1, 3)); m4AgujaSK(at, X.aguja[0], X.aguja[1], X.aguja[2], 1);
  at(X.campana[0], a => m4AlarmaSK(a, X.campana[1] - X.campana[0], .62)); at(X.giran, a => { cloth(a, .3, .8); cloth(a + .08, .3, .6); m4BurbujasSK(a, .6, .6, 21, { n: 10, pan: .8 }); });
  { const du = Math.max(.4, X.tasacion[1] - X.tasacion[0]), n = Math.max(2, Math.round(du / .42)); for (let k = 0; k < n; k++) { const kk = k; at(X.tasacion[0] + k * du / n, a => m4LapizSK(a, du / n - .09, 1.15, false, 7 + kk)); } }   /* a pluma: renglón a renglón */
  at(X.tasacion[1], a => paperFlip(a, .8)); at(X.tasacion[2], a => { paperFlip(a, .9); m4PlapSK(a + .03, .35); });
  [62, 63, 66, 67, 69].forEach((n, i) => at(X.varadero + i * .32, a => sonConBusSK('sala', () => sonArpaPedalSK(n + 12, a, 1.6, .5))));
  at(X.etiqueta, a => { m4PlapSK(a, .8); paperFlip(a + .04, .8); });
  sonTocaSK(E, { ver: 'oficina', tema: T, t0: X.etiqueta + .25, compas: .78, forma: [['M', 0, 3]], sinCarro: true, v: .9, hasta: S.nombre - .2 });
  for (let i = 0; i < 3; i++) at(X.teclas + i * .11, a => sonMaquinaSK(a, .9, 'tecla', { s: i + 40, dest: sonBusSK('sfx') }));
  at(X.cursor, a => sonMaquinaSK(a, .8, 'espacio', { s: 44, dest: sonBusSK('sfx') }));   /* el cursor salta a la casilla roja */
  X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1, k + 4)));
  at(X.tema, a => sonConBusSK('sala', () => { sonArpaPedalSK(74, a, 2.6, .8); sonArpaPedalSK(50, a + .01, 2.6, .4); sonArpaPedalSK(81, a + .66, 2, .7); sonArpaPedalSK(83, a + 1.1, 2.4, .75); }));
  m4OficinaLejosSK(at, S.A, S.campana, .9, 3); m4OficinaLejosSK(at, S.eterE, S.calla, .8, 4); m4AmbBurbujasSK(at, S.A, S.END, .5, 3, .6); }
/* 4 · EL DEPÓSITO: el vals de Bajamar en menor, en arpa sola (la balda), los frascos de las estanterías y LA RECOLECTORA: su vals entra con la sombra (la tuba
   sola, cuatro compases antes que ella), el deslizar, la chistera (y los frascos de dentro), la tarjeta húmeda, el tarro (lo saca, lo posa), la reverencia y el
   silencio tras «Yo solo quiero lo negro.»; se va deslizándose con su vals */
function m4RecSK(E, at) { const R = SKREC, X = SON_SK.SKREC, W = X.vals;
  sonTocaSK(E, { ver: 'arpa', tema: TEMA_BAJAMAR_SK, t0: X.triste.t0, compas: X.triste.compas, forma: [['M', 0, 3]], sinArp: true, v: .8, hasta: R.sombra });
  at(R.balda + .4, a => sonFrascosSK(a, .6, 3, 4, sonBusSK('lejos')));
  m4ValsRecSK(E, W.t0, W.compas, W.n, { nivel: (b, a) => b < 2 ? 1 : b < 4 ? 2 : a >= R.seva - W.compas * .5 ? (b >= W.n - 1 ? 1 : 2) : null, hasta: R.END + W.compas });
  at(X.entra[0], a => sonBabosaSK(a, X.entra[1] - X.entra[0], .9, { acerca: true })); at(X.chistera, a => { cloth(a, .25, .5); sonFrascosSK(a + .15, .7, 2, 1); }); at(X.tarjeta, a => m4PlapSK(a, 1));
  at(X.examina[0], a => sonBabosaSK(a, X.examina[1] - X.examina[0], .42, { s: 2 })); at(X.tarro[0], a => m4TarroSK(a, 1, 'saca')); at(X.tarro[1], a => m4TarroSK(a, 1, 'posa'));
  at(X.inclina, a => sonFrascosSK(a, .9, 4, 2)); X.frascos.forEach((t, k) => at(t, a => sonFrascosSK(a, .7, 2 + k % 2, k + 5)));
  if (X.detras[1] - X.detras[0] > 1) { at(X.detras[0], a => sonBabosaSK(a, X.detras[1] - X.detras[0], .3, { s: 4, dest: sonBusSK('lejos') })); at((X.detras[0] + X.detras[1]) / 2, a => sonFrascosSK(a, .35, 3, 11, sonBusSK('lejos'))); }
  if (isFinite(X.guarda)) at(X.guarda, a => { cloth(a, .3, .5); sonFrascosSK(a + .45, .4, 2, 9); });
  at(X.aparta, a => { m4BurbujasSK(a, .9, .5, 61, { n: 8, pan: .6 }); cloth(a + .1, .3, .4); });
  at(X.seva[0], a => sonBabosaSK(a, X.seva[1] - X.seva[0], .9, { aleja: true, s: 3 })); X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1, k + 6)));
  m4AmbBurbujasSK(at, R.A, R.END, .5, 4, .6); }
/* 5 · VENTANILLAS: EL MONTAJE. El vals de máquinas de escribir, tramo a tramo y cada vez más deprisa (1,30 s el compás al salir; 0,53 al final: el galope,
   con teclas en todas las corcheas), y SE PARA EN SECO en la letra pequeña (el retorno de carro, la campanilla y nada). Dentro: el sello de la ventanilla 3,
   el timbre, el marcador (parón y suspiro), el pez globo que se hincha dos veces (y ya no cabe), los ocho sellos de doña Octavia en el 1 de cuatro compases,
   Brusca que se come el número (y traga), el dispensador y el «pif» de la balda. Luego, Pliego lee (solo las oficinas, lejos), la puerta, la espada que llega
   antes que él y, tras «…es un pez espada», el floreo de clave y castañuelas que abre el duelo */
function m4VenSK(E, at) { const V = SKVEN, X = SON_SK.SKVEN, T = TEMA_BAJAMAR_SK, gal = t => clamp((t - X.galope[0]) / Math.max(.1, X.galope[1] - X.galope[0]));
  X.tramos.forEach(([a, b, n, parte, k0], i) => sonTocaSK(E, { ver: 'oficina', tema: T, t0: a, compas: (b - a) / n, forma: [[parte, k0, n]], galope: gal, timbre: i < 4, clave: () => i >= 6, hasta: b - .02, v: .92 + .02 * i }));
  at(X.sello3, a => m4SelloSK(a, .9, 3)); X.timbre.forEach(t => at(t, a => sonTimbreMostradorSK(a, .9, { dest: sonBusSK('sfxSala') })));
  at(X.marcador, a => m4MarcadorSK(a, 1)); at(X.suspiro, a => m4SuspiroSK(a, .9, 9, 3));
  X.hincha.forEach((t, k) => at(t, a => m4GloboSK(a, 1.1, 1, { nivel: k + 1 }))); at(X.atasca, a => m4RozaSK(a, 1));
  X.sellos8.forEach((t, k) => { at(t, a => m4Sellos8SK(a, 1, k)); at(t + .5, a => paperFlip(a, .55)); });
  for (let t = X.come[0], k = 0; t < X.come[1]; t += .4, k++) { const kk = k; at(t, a => sonMasticaSK(a, 1.2, kk + 30)); } at(X.traga, a => m4TragaSK(a, 1));
  at(X.numero, a => m4DispensadorSK(a, .9)); X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1, k + 8)));
  at(X.para - .28, a => sonMaquinaSK(a, 1, 'carro', { dur: .28, dest: sonBusSK('sfx') })); at(X.para, a => { const d = sonBusSK('sfxSala'); sonMaquinaSK(a, 1, 'campanilla', { dest: d }); thump(a, .5, 110); });
  at(X.lupa, a => { const d = sonBusSK('sfx'); tone(2637, a, .09, .022, 'sine', null, d, .002); tone(3951, a, .06, .01, 'sine', null, d, .002); });   /* la lupa se para en la línea */
  if (X.cierra < V.END - .15) at(X.cierra, a => m4CofreSK(a, .9));
  m4OficinaLejosSK(at, X.para + 1.6, V.puerta, .7, 6);
  at(X.puerta[0], a => { creak(a, 1); tone(70, a, .5, .12, 'sine', 48, sonBusSK('sfxSala'), .05); });
  if (isFinite(X.giran)) at(X.giran, a => { m4BurbujasSK(a, .5, .7, 62, { n: 14, sube: 1, pan: .8 }); cloth(a, .25, .6); });   /* toda la cola se gira a la vez */
  at(X.puerta[1], a => { const d = sonBusSK('sfxSala'); m4TajoAguaSK(a, .8, .5, 9); tone(2637, a + .6, 1.2, .012, 'sine', 2600, d, .01); tone(3951, a + .6, .9, .006, 'sine', null, d, .01); });
  at(X.puerta[2], a => sonConBusSK('mus', () => { sonCastanuelasSK(a, .6, 'ria'); [50, 57, 62, 65].forEach((n, i) => sonClaveSK(n, a + i * .03, 1.2, .6)); }));
  at(X.floreo, a => sonConBusSK('mus', () => { [62, 65, 69, 74, 73, 74].forEach((n, i) => sonClaveSK(n + 12, a + i * .1, i === 5 ? 1 : .14, .8)); [38, 50, 57, 62, 65, 69].forEach((n, i) => sonClaveSK(n, a + .62 + i * .025, 1.4, .6));
    for (let k = 0; k < 6; k++) sonCastanuelasSK(a + k * .1, .3 + .06 * k, k % 2 ? 'pi' : 'ta'); sonCastanuelasSK(a + .62, .7, 'ria'); })); }
/* 6 · JUICIO POR ESGRIMA: la ceremonia (la cabeza del tema en clave y castañuelas), las castañuelas que cuentan bajo las palabras, y A CÁMARA LENTA (desde
   SKDUE.lento: el tiempo que se estira) EL TEMA DE SKI A MITAD DE TEMPO: A y media B en doce compases de 1,85 s, con el clave desgranado, las castañuelas
   graves, el colchón y el timbal; cada tajo, el agua que se aparta y su estela; cada choque, acero apagado; el tambor de Aguijón («No la sueltes.»), el éter
   que no suelta, la rampa (el acero que resbala), la espada en los expedientes; el remate (tajo, parada, estocada) acelera, un hueco… «TIC» (solo) y, un cuarto de segundo después, EL TEMA A TEMPO NORMAL
   un compás y medio, hasta el silencio. El globo se deshincha, don Estoque se desclava, el tema en arpa bajo «Es usted una persona», LA SIRENA, todos se
   levantan y se van, EL HILO MUSICAL y, sobre él, dos compases de la Recolectora: «Yo ya he comido.» */
function m4DueSK(E, at) { const U = SKDUE, X = SON_SK.SKDUE;
  sonTocaSK(E, { ver: 'esgrima', t0: X.ceremonia.t0, compas: X.ceremonia.compas, forma: [['A', 0, 4]], hasta: U.enguardia - .05, v: .9 });
  at(X.saludo, a => m4TajoAguaSK(a, .6, .5, 3));
  for (let t = U.enguardia + .5, k = 0; t < X.lento - .3; t += 1, k++) { const kk = k; at(t, a => sonCastanuelasSK(a, .3, kk % 2 ? 'pi' : 'ta', { dest: sonBusSK('sfx'), pan: kk % 2 ? .3 : -.3 })); }
  at(X.lento, a => { const d = sonBusSK('sfxSala'); tone(520, a, 1.5, .05, 'sine', 120, d, .05); sonRuidoSK(a, 1.6, { type: 'lowpass', f: 2400, f2: 300, vol: .1, vol2: .03, atk: .1, rel: 1, brown: true, dest: d }); });
  sonTocaSK(E, { ver: 'esgrima', t0: X.tema.t0, compas: X.tema.compas, forma: [['A', 0, 8], ['B', 0, 4]], lento: 1, hasta: X.remate.t0 - .02 });
  sonTocaSK(E, { ver: 'esgrima', t0: X.remate.t0, compas: X.remate.compas, forma: [['B', 4, 4]], lento: .35, hasta: X.tic - .12, v: 1.05 });
  sonTocaSK(E, { ver: 'huida', heroico: true, t0: X.tic + .28, compas: .952, forma: [['A', 0, 2]], hasta: U.silencio - .02 });
  at(X.estocada1[0], a => m4TajoAguaSK(a, X.estocada1[1] - X.estocada1[0], 1, 1, .3));
  at(X.tajo[0], a => m4TajoAguaSK(a, X.tajo[1] - X.tajo[0], .9, 2, -.3)); at(X.tajo[1], a => m4EspadaAguaSK(a, 1, 1));
  at(X.tambor, a => m4TamborAguijonSK(a, .36));
  X.masca.forEach((t, k) => at(t, a => sonMasticaSK(a, .4, k + 90)));
  if (isFinite(X.lacre)) at(X.lacre, a => { m4PlapSK(a, .6); thump(a, .3, 120); }); if (isFinite(X.cuadra)) at(X.cuadra, a => m4CofreSK(a, .4));
  at(X.banderin, a => { cloth(a, .25, .8); cloth(a + .12, .2, .5); }); at(X.ceja, a => tone(540, a, .13, .028, 'triangle', 800, sonBusSK('sfx'), .01));
  at(X.desarma[0], a => { m4EspadaAguaSK(a, .9, 2, .2); m4TajoAguaSK(a + .1, Math.max(.4, X.desarma[1] - X.desarma[0] - .1), .7, 3); }); at(X.desarma[1], a => { sonBrilloEterSK(a, .5); thump(a, .4, 80); });
  at(X.rampa[0], a => m4TajoAguaSK(a, X.rampa[1] - X.rampa[0], 1, 4, .3));
  at(X.rampa[1], a => { m4EspadaAguaSK(a, 1.1, 5); sonRuidoSK(a, Math.max(.3, X.rampa[2] - X.rampa[1]), { type: 'bandpass', f: 900, f2: 2400, q: 7, vol: .05, vol2: .1, atk: .05, rel: .1, dest: sonBusSK('sfxSala') }); });
  at(X.clava, a => m4ClavaExpSK(a, 1));
  at(X.combo.tajo, a => m4EspadaAguaSK(a, .9, 6, -.3)); at(X.combo.parada, a => m4EspadaAguaSK(a, 1.1, 7, .3)); at(X.combo.estocada, a => m4TajoAguaSK(a, Math.max(.3, X.tic - X.combo.estocada), 1, 6));
  at(X.tic, a => m4TicSK(a, 1.3)); sonParonesSK(at, X.parones);
  at(X.deshincha[0], a => m4GloboSK(a, X.deshincha[1] - X.deshincha[0], .9, { des: true })); at(X.desclava, a => m4DesclavaSK(a, 1));
  sonTocaSK(E, { ver: 'arpa', t0: U.buenalid, compas: (U.sirena - U.buenalid) / 2, forma: [['I', 0, 2]], mel: () => false, v: .7, hasta: U.sirena - .1 });
  at(X.sirena[0], a => m4SirenaSK(a, X.sirena[1] - X.sirena[0], 1, true)); at(X.levantan, a => { m4BurbujasSK(a, 1.2, .8, 50, { n: 14, sube: 1, pan: .8 }); cloth(a, .5, .8); cloth(a + .15, .5, .6); });
  at(X.sevan[0], a => { const du = Math.max(.5, X.sevan[1] - X.sevan[0]); sonRuidoSK(a, du, { type: 'lowpass', f: 320, vol: .12, vol2: .02, atk: .2, rel: du * .5, brown: true, dest: sonBusSK('sfxSala') }); m4BurbujasSK(a, du, .7, 51, { n: 9, mengua: true, pan: .8 }); });
  sonTocaSK(E, { ver: 'hilo', tema: TEMA_BAJAMAR_SK, t0: X.hilo.t0, compas: X.hilo.compas, forma: [['H', 0, 8]], v: .75 });
  X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1, k + 10)));
  at(X.ella, a => sonConBusSK('sala', () => { sonTubaLigadaSK(38, a, 2.4, .7, { desde: 39 }); [62, 65, 69].forEach((n, i) => sonCelestaSK(n + 12, a + .7 + i * .03, .4, { dur: .9 })); [74, 77, 81].forEach((n, i) => sonCelestaSK(n + 12, a + 3.1 + i * .22, .7, { dur: 1.4 })); })); }
/* 7 · LA HORA DEL DESAYUNO: el hilo musical sigue en la catedral (y doña Octavia ronca encima), de puntillas (pizzicato), el acta y los tres toques de lengua,
   el mordisco, LA SOGA, ¡PLOM! (y el hilo se corta), el sello que se despega: DENEGADO (la tuba que se cae), EL ÉTER EN EL PIE, el relieve que se alisa, la
   pompa (re y mi♭ que se pisan, cada vez más: no queda aire), LA RUEDA (cada diente, una nota del arpegio de re que sube), la copia, la soga, ¡PLOM!:
   APROBADO (la fanfarria), el ojo de doña Octavia (tres miradas, tres notas que bajan) y, cuando se duerme, el hilo otra vez */
function m4SelSK(E, at) { const L = SKSEL, X = SON_SK.SKSEL, T = TEMA_BAJAMAR_SK, H = X.hilo;
  sonTocaSK(E, { ver: 'hilo', tema: T, t0: H.t0, compas: H.compas, forma: [['H', 0, Math.max(1, Math.ceil((X.plom - H.t0) / H.compas))]], v: .65, hasta: X.plom - .03 });
  X.ronca.forEach((t, k) => at(t, a => m4RonquidoSK(a, .45, { agudo: true, s: k })));
  X.pasos.forEach((t, k) => at(t, a => { sonConBusSK('sala', () => sonPizzSK([62, 65, 62, 69][k % 4], a, .55, .16)); m4BurbujaSK(a + .05, .4, 600 + 80 * (k % 3)); }));
  at(X.salto, a => { tone(300, a, .22, .035, 'sine', 720, sonBusSK('sfxSala'), .03); m4BurbujaSK(a + .12, .5, 700); });
  at(X.acta, a => { paperFlip(a, .8); tone(180, a + .06, .08, .05, 'sine', 120, sonBusSK('sfx'), .003); }); X.cuadra.forEach(t => at(t, a => m4PlapSK(a, .4)));
  at(X.muerde, a => { sonMasticaSK(a, 1.5, 3); creak(a + .05, .5); }); at(X.tira[0], a => m4SogaSK(a, X.tira[1] - X.tira[0], 1)); at(X.plom, a => m4PlomSK(a, .85, 1));
  at(X.levanta[0], a => m4DespegaSK(a, X.levanta[1] - X.levanta[0], 1)); at(X.levanta[1] + .15, a => m4TristeSK(a, 1));
  at(X.eter.t0, a => sonEterSK(a, X.eter.dur, 1)); at(X.alisa, a => { const d = sonBusSK('sfx'); sonBrilloEterSK(a, .6, d); noiseHit(a, .7, { type: 'bandpass', f: 2600, f2: 500, q: 1.5, vol: .04, atk: .05, dest: d }); });
  at(X.pompa, a => { sonConBusSK('sala', () => sonCuerdasSK([38, 39], a, Math.max(1, X.plom2 - X.pompa), .8, { atk: 3, rel: .15, f: 700, vib: 6 })); m4RespiraSK(a + 1, .8, 'ahogo'); }); X.pif.forEach((t, k) => at(t, a => m4PifSK(a, 1.1, k + 12)));
  X.clacs.forEach((t, k) => at(t, a => { m4RuedaClacSK(a, 1, k); sonConBusSK('sala', () => { const n = [62, 69, 71, 74, 78, 81][Math.min(k, 5)]; sonPizzSK(n, a, .8, .3); sonArpaPedalSK(n + 12, a, 1.5, .5); }); }));
  at(X.copia, a => { m4CofreSK(a, .8); paperFlip(a + .1, .9); }); at(X.copiaPosa, a => { paperFlip(a, .7); m4PlapSK(a + .02, .35); }); at(X.tira2[0], a => m4SogaSK(a, X.tira2[1] - X.tira2[0], 1)); at(X.plom2, a => m4PlomSK(a, .95, 2));
  at(X.aprobado, a => sonConBusSK('epica', () => { sonMetalesSK([57, 62, 66], a, .16, 1, { sfz: true }); sonMetalesSK([57, 62, 66], a + .2, .14, .9, { sfz: true }); sonMetalesSK([62, 66, 69, 74], a + .4, 1.4, 1.1, { brillo: 2600 }); sonTimbalSK(50, a + .4, .9); sonPlatoSK(a + .4, .5, 1.6);
    sonArpaGlisSK(62, 98, a + .4, .7, .5); }));
  at(X.ojo[0], a => m4BurbujaSK(a, .9, 900)); [1, 2, 3].forEach(i => at(X.ojo[i], a => sonConBusSK('sala', () => { sonPizzSK([65, 64, 62][i - 1], a, .7, .2); sonVibrafonoSK([77, 76, 74][i - 1], a, .4, .5, { seco: true }); })));
  at(X.duerme, a => m4RonquidoSK(a, .8, { agudo: true, s: 9 })); sonTocaSK(E, { ver: 'hilo', tema: T, t0: L.duerme, compas: H.compas, forma: [['H', 6, 2]], v: .55, hasta: SKPER.doce });
  m4AmbBurbujasSK(at, L.A, L.END, .4, 7, .5); }
/* 8 · PERSONA: las doce (el reloj está parado: dos toques lejanos, sin contar la hora), Pliego planta el acta, don Lenguado sella y descuelga la etiqueta, EL MARTILLO, las tasas (un timbre pegado en el tablero, con su campanita apagada, por cada
   una y la campanilla del margen en «Cuarenta sellos.»), la tarjeta húmeda que se desliza: EL VALS DE LA RECOLECTORA entra antes de que hable, LA BURBUJA
   NUEVA (¡POP! grande: el oído se abre del todo, un glissando de arpa y el acorde de fa), respirar, EL LÁPIZ (tacha y escribe), la chistera y el rastro */
function m4PerSK(E, at) { const P = SKPER, X = SON_SK.SKPER, W = X.vals;
  X.campanadas.forEach((t, k) => at(t, a => m4CampanadaSK(a, .8 - .12 * k)));
  at(X.planta, a => { m4CofreSK(a, 1); thump(a, .5, 120); paperFlip(a + .05, .8); }); at(X.sella, a => m4SelloSK(a, 1, 6)); at(X.descuelga, a => { noiseHit(a, .02, { type: 'bandpass', f: 2600, q: 3, vol: .08, dest: sonBusSK('sfx') }); paperFlip(a + .03, .7); });
  at(X.martillo, a => m4MartilloSK(a, 1)); X.golpes.forEach(t => at(t, a => m4MartilloSK(a, .8)));
  X.tasas.forEach((t, k) => at(t, a => { m4PlapSK(a, .55); sonTimbreMostradorSK(a + .03, .3, { apagado: true, n: 93 + 2 * (k % 3), dest: sonBusSK('sfx') }); }));   /* cada tasa, un timbre (de los de pegar) en el tablero: el papel mojado y, debajo, la campanita */ at(X.cuarenta, a => sonMaquinaSK(a, .9, 'campanilla', { dest: sonBusSK('sfx') }));
  m4ValsRecSK(E, W.t0, W.compas, W.n, { nivel: (b, a) => b < 1 ? 1 : a >= X.rastro[0] - W.compas * .5 ? (b >= W.n - 1 ? 1 : 2) : null, hasta: P.END + W.compas });
  at(X.desliza[0], a => sonBabosaSK(a, X.desliza[1] - X.desliza[0], .5, { acerca: true, s: 5 })); at(X.desliza[1], a => { m4PlapSK(a, .9); sonFrascosSK(a + .1, .5, 2, 7); });
  at(X.burbuja, a => { m4PopSK(a, 1.2, true); sonConBusSK('sala', () => { sonArpaGlisSK(60, 96, a + .1, .9, .6, { escala: M4_FA_SK }); [65, 69, 72, 77].forEach((n, i) => sonVibrafonoSK(n + 12, a + 1 + i * .03, 3.5, .55, { motor: 4.2 })); }); });
  at(X.respira, a => m4RespiraSK(a, 1.1));
  at(X.lapiz[0], a => m4LapizSK(a, X.lapiz[1] - X.lapiz[0], 1, true)); at(X.lapiz[2], a => m4LapizSK(a, X.lapiz[3] - X.lapiz[2], 1, false, 2));
  at(X.chistera, a => { cloth(a, .25, .5); sonFrascosSK(a + .15, .7, 2, 8); }); at(X.rastro[0], a => sonBabosaSK(a, X.rastro[1] - X.rastro[0], .9, { aleja: true, s: 6 })); }
/* 9 · LO QUE QUEDA: EL TEMA DE SKI EN ARPA SOLA (la armonía íntima; la melodía, solo donde no se habla; al final, en armónicos) que se queda sin resolver antes
   del silencio. En el silencio: el rape que ronca, la etiqueta que se dobla y se guarda. Y, cuando Ganga ondea sola, el final que faltaba: «sol mi re» */
function m4QueSK(E, at) { const Q = SKQUE, X = SON_SK.SKQUE, tm = X.tema;
  sonTocaSK(E, { ver: 'arpa', t0: tm.t0, compas: tm.compas, forma: [['I', 0, 8], ['I', 4, 3]], mel: m4LibreSK(tm.t0, tm.compas, .25), armonicos: b => b >= 8, hasta: Q.silencio - .3 });
  X.ronca.forEach((t, k) => at(t, a => m4RonquidoSK(a, .5, { s: k + 20 }))); X.masca.forEach((t, k) => at(t, a => sonMasticaSK(a, .6, k + 60)));
  at(X.dobla, a => { paperFlip(a, .8); paperFlip(a + .35, .6); }); at(X.guarda, a => cloth(a, .3, .5));
  at(X.final, a => sonConBusSK('sala', () => { const e = .42; sonArpaPedalSK(79, a, 2, .85); sonArpaPedalSK(76, a + 2 * e, 2, .75); sonArpaPedalSK(74, a + 3 * e, 4, .9); sonArpaPedalSK(50, a + 3 * e, 4, .6); sonArpaPedalSK(38, a + 3 * e + .02, 4, .4);
    sonCuerdasSK([50, 57], a + 3 * e, 2.6, .4, { atk: .8, rel: 1.2, f: 900 }); }));
  m4AmbBurbujasSK(at, Q.A, Q.END, .5, 9, .5); }
/* 10 · EL SIGUIENTE SALTO: el fondo que brilla, Pliego se cierra, Brusca traga, la caída (el túnel y, ya en el almacén, el aire y el reloj: tres tics), el
   frasco nuevo, y esta vez ATERRIZAN. Desde ahí, nada: ni reloj, ni sala. «…¿Y el siguiente?» EL ACORDE DE GRÍMR, largo, solo. Y un paso en el polvo */
function m4SalSK(E, at) { const X = SON_SK.SKSAL, t1 = X.aterriza[0] ?? SKSAL.aterriza;
  at(X.brilla[0], a => sonBrillaSK(a, X.brilla[1] - X.brilla[0] + .5, .6)); if (X.tiembla[0] < X.brilla[1] - .5) at(X.tiembla[0], a => sonBrillaSK(a, X.brilla[1] - X.tiembla[0] + .3, .8));   /* sube despacio y solo llega a tope al final */ at(X.cierra, a => m4CofreSK(a, 1.1)); at(X.traga, a => m4TragaSK(a, .8));
  at(X.cae[0], a => sonTunelSK(a, Math.max(.6, X.cae[1] - X.cae[0]), .9)); at(X.cae[1], a => sonCaeVacioSK(a, Math.max(.4, t1 - X.cae[1]), .8));
  sonTictacSK(at, X.cae[1] + .3, t1 - .1, 1, 1); at(X.frasco, a => sonFrascoSK(a, 1));
  X.aterriza.forEach((t, k) => at(t, a => { sonAterrizaSK(a, 1 - .25 * Math.min(k, 2)); if (k === 2) m4CofreSK(a + .03, .7); }));
  X.ronca.forEach((t, k) => at(t, a => m4RonquidoSK(a, .4, { s: k + 40 })));   /* la farola sigue roncando hasta la caída */
  at(X.tiembla[0], a => { const du = Math.max(.5, X.tiembla[1] - X.tiembla[0]); sonRuidoSK(a, du, { type: 'lowpass', f: 70, f2: 190, vol: .02, vol2: .2, atk: .2, rel: .1, brown: true, dest: sonBusSK('sfx') }); });
  if (isFinite(X.abre)) at(X.abre, a => m4CofreSK(a, .45));
  at(X.grimr, a => sonGrimrSK(a, 1.1, 6)); at(X.paso, a => m4PasoPolvoSK(a, 1)); }
/* 11 · SE ANOTA: la losa, Grímr (en sonGrimrTodoSK) y LOS CRÉDITOS: el tema en folk */
function m4FinSK(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, m4TiemposSK()); } catch (e) { console.warn('sonido · tiempos', e); }
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', sonGrimrTodoSK); parte('SKMAR', m4MarSK); parte('SKBAJ', m4BajSK); parte('SKBAS', m4BasSK); parte('SKREC', m4RecSK);
  parte('SKVEN', m4VenSK); parte('SKDUE', m4DueSK); parte('SKSEL', m4SelSK); parte('SKPER', m4PerSK); parte('SKQUE', m4QueSK); parte('SKSAL', m4SalSK); parte('SKFIN', m4FinSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS, EL AGUA Y EL AGACHE ===================================================================== */
/* la mezcla del capítulo: el volumen, la voz, los ambientes por sitio (la corriente va a rachas), el agache (la música de la Recolectora se queda más cerca
   bajo su voz), el recorte por escena (antes del compresor), la ganancia tras él (post), EL AGUA (el paso bajo de música, efectos y ambiente: Hz sin burbuja,
   con la pompa, con la burbuja llena y el tope a cámara lenta) y EL ECO DE PISCINA por sitio (0…1; las voces no lo llevan) */
const MEZCLA4_SK = { vol: 3.0, voz: 1.5,
  amb: { mar: { mar: .03, fondo: .024, ciudad: .016, aduana: .01, deposito: .012, ventanillas: .01, subastas: .01, vacia: .014, sello: .012, borde: .024 },
    hondo: { mar: .012, fondo: .012, ciudad: .006, deposito: .01, vacia: .008, sello: .012, borde: .012, nada: .006, almacen: .012 },
    corriente: { mar: .006, fondo: .005, ciudad: .003, borde: .006 },
    room: { aduana: .008, ventanillas: .006, subastas: .008, vacia: .01, sello: .012, almacen: .011, fin: .007 },
    peces: { ciudad: .02, aduana: .012, ventanillas: .016, subastas: .022 } },
  racha: ['corriente'],
  agache: { def: .3, ciudad: .23, aduana: .24, ventanillas: .2, borde: .3, almacen: .2, grimr: .16, quien: { recolectora: .32 }, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKMAR: 1.85, SKBAJ: 1.7, SKBAS: 1.95, SKREC: 1.38, SKVEN: 1.8, SKDUE: 1.5, SKSEL: 1.8, SKPER: 1.45, SKQUE: 2.5, SKSAL: 1.65, SKFIN: 1 },
  post: { SKMAR: 1.1, SKBAJ: 1.12, SKBAS: 1.16, SKREC: .92, SKVEN: 1.2, SKDUE: 1.08, SKSEL: 1.18, SKQUE: 1.17, SKSAL: 1.08 },
  agua: { seco: 1150, pompa: 2600, llena: 6000, lento: 2400 },
  eco: { mar: .3, fondo: .3, ciudad: .32, aduana: .22, deposito: .3, ventanillas: .2, subastas: .26, vacia: .34, sello: .2, borde: .28 },
  lp: t => m4AguaSK(t) };
/* EL AGUA: el paso bajo de todo lo que no es voz. Es el reloj del capítulo: sigue a burbujaSK(t) (05_base.js) */
function m4AguaSK(t) { const G = MEZCLA4_SK.agua; if (t < SON_SK.SKMAR.chof || t >= SKSAL.cae) return 20000;
  const b = t < SON_SK.SKMAR.pop || typeof burbujaSK !== 'function' ? 0 : burbujaSK(t); if (!(b > 0)) return G.seco;
  const f = G.pompa + (G.llena - G.pompa) * Math.pow(clamp((b - .1) / 1.05), .8); return t >= SKDUE.lento && t < SKDUE.tic ? Math.min(f, G.lento) : f; }
function filmAudioInitSK() { const ac = AU.ac, M = sonMasterSK(MEZCLA4_SK);
  /* LOS LECHOS: el mar (lo que se oye con la cabeza bajo el agua), lo hondo, la corriente (a rachas) y la sala (las oficinas, la catedral, el almacén) */
  auBed('mar', AU.brown, 'lowpass', 350, .7); auBed('hondo', AU.brown, 'lowpass', 120, .7); auBed('corriente', AU.white, 'bandpass', 420, .5); auBed('room', AU.brown, 'lowpass', 220, .5);
  /* EL GENTÍO DE PECES (las colas, las gradas): ruido por dos bandas graves (420 y 950 Hz) que suben y bajan a tres ritmos, con un gorgoteo encima */
  { const g = ac.createGain(), am = ac.createGain(), s = ac.createBufferSource(); g.gain.value = 0; am.gain.value = .55; s.buffer = AU.white; s.loop = true;
    for (const [f, q, k] of [[420, 1.2, 1], [950, 1.8, .5]]) { const b = ac.createBiquadFilter(), bg = ac.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; bg.gain.value = k; s.connect(b); b.connect(bg); bg.connect(am); }
    for (const [r, x] of [[.6, .2], [1.7, .15], [2.9, .1], [6.3, .08]]) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = r; lg.gain.value = x; l.connect(lg); lg.connect(am.gain); l.start(0); }
    am.connect(g); g.connect(AU.amb); s.start(0, 1.1); AU.bedL.peces = { g }; }
  /* EL ECO DE PISCINA: lo que sale de la música y de los efectos (después del agache y del paso bajo; las voces no), por dos retardos cortos (83 y 127 ms) que
     se cruzan, tiemblan un poco (el agua se mueve) y se abren a los lados. Su nivel lo pone filmBedsSK según el sitio (MEZCLA4_SK.eco) */
  { const en = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), d1 = ac.createDelay(.3), d2 = ac.createDelay(.3), f1 = ac.createGain(), f2 = ac.createGain(), sal = ac.createGain(), p1 = ac.createStereoPanner(), p2 = ac.createStereoPanner();
    hp.type = 'highpass'; hp.frequency.value = 320; lp.type = 'lowpass'; lp.frequency.value = 3000; d1.delayTime.value = .083; d2.delayTime.value = .127; f1.gain.value = .42; f2.gain.value = .38; sal.gain.value = 0; p1.pan.value = -.6; p2.pan.value = .6;
    M.M.so.connect(en); M.S.so.connect(en); en.connect(hp); hp.connect(lp); lp.connect(d1); d1.connect(f1); f1.connect(d2); d2.connect(f2); f2.connect(d1); d1.connect(p1); d2.connect(p2); p1.connect(sal); p2.connect(sal); sal.connect(AU.master);
    for (const [r, x, d] of [[.31, .0025, d1], [.23, .003, d2]]) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = r; lg.gain.value = x; l.connect(lg); lg.connect(d.delayTime); l.start(0); }
    M.m4eco = sal; } }
function filmBedsSK(t, n) { MEZCLA4_SK.agache.quien.recolectora = t >= SKDUE.A && t < SKDUE.END ? .2 : .32;   /* en la sala vacía, bajo «Yo ya he comido.», el hilo se agacha más */
  const r = sonMezclaSK(t, n, SON_SK, MEZCLA4_SK), M = MUS_SK; if (r && M.m4eco) M.m4eco.gain.setTargetAtTime(MEZCLA4_SK.eco[r.P] ?? 0, n, r.corte ? .05 : .3); }
