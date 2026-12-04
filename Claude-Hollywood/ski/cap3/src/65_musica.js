/* =====================================================================
   SKI · CAPÍTULO 3 «LA ESPADA BARATA» · LA MÚSICA Y EL SONIDO (todo sintetizado: WebAudio, sin muestras) · agente C
   Lo común de la serie (el máster, el agache y el parón, los buses, la partitura en texto, los instrumentos, EL TEMA DE SKI y sus versiones, Grímr,
   el éter, el túnel, el almacén, la losa y los créditos) está en ../../src/30_musica.js, con los instrumentos nuevos del desierto (sonOudSK,
   sonDarbukaSK, sonCrotalosSK, sonPalmasSK, sonAcordeonSK y sonBallenaSK). Aquí, lo del Mar de Dunas:
   · LOS INSTRUMENTOS DEL CAPÍTULO: sonPifanoSK (la flauta barata: desafina y tiembla, o.temblor 0…1), sonLataSK (el tambor de lata: 'golpe',
     'grave' y 'tic') y sonBordonSK (el bordón grave del desierto: dos sierras por un paso bajo que respira).
   · LOS TEMAS: TEMA_DUNAS_SK (re hijaz, 6/8: A, B y S = EL TEMA DE SKI EN HIJAZ, para el combate) y TEMA_TENAZAS_SK (sol menor armónico: la feria).
     Versiones nuevas (en VERSION_SK de lo común): dunas (oud, darbuka y, con o.cuerdas / o.crot / o.palmas, más), zoco (el mercado: palmas,
     crótalos, darbuka), feria (Tenazas: el acordeón con um-pa-pa de oud), barata (EL TEMA DE SKI BARATO: flauta desafinada y lata; o.afina(t)
     dice cuánto ha mejorado y se le van sumando darbuka, oud, cuerdas, metales y timbal), duelo (la Vieja: cuerdas en trémolo, timbales,
     darbuka y metales con sordina), oasis (íntima: silbido, oud en arpegio y cuerdas) y epicaDunas (la épica de la serie con darbuka y oud).
   · SE VA AFINANDO (sonAfinaSK(t), 1 … 0): 1 al empezar el montaje, 0 en el combo limpio del cactus (SKENT.combo).
   · LOS SONIDOS: rodar por la arena, el golpe en la duna, la espada que gira y se clava, el surco de la aleta, ¡GLUP!, las gotas que tintinean,
     la espada que se dobla (un «boing» oxidado), ¡CLONK!, el ábaco, el sello, la ola de arena, la tragada, el jugo, el estornudo, el géiser, lo que
     cae del cielo (bola entera, bola rota, carreta, cartel, SKI), la rama de cactus, las púas, la pinza, EL TAMBOR DE AGUIJÓN (un solo golpe grave
     cada vez que asiente), la tapa de Pliego, la firma, Brusca que se come el papelito, sacar espadas, rebuscar en la olla, el camaleón, la
     hoguera, el latido y el goteo de la barriga, el resoplido, el ojo, la cola, la campanilla, las bolas de la caravana y la desbandada, las
     burbujas y el timbre de la ventanilla del capítulo 4.
   · LA INFRAESTRUCTURA DEL CAPÍTULO: filmAudioInitSK (sonMasterSK + lechos: viento, arena, hondo, sala, aullido de la calavera, gentío del
     mercado, hoguera, grillos, tripa de la ballena y agua), filmBedsSK (sonMezclaSK con MEZCLA3_SK) y filmEventsSK.
   · LA INTRO (SKINT): la cabecera de la serie, sonCabeceraSK (../../src/31_cabecera_musica.js) con INT_OPC_SK; su enlace entra en el túnel.
   · LO QUE PUBLICA: SON_SK (los tiempos por escena: SON_SK.SKDUN.clava…, SON_SK.SKENT.combo…, y golpes para golpeSK: SON_SK.SKENT.golpesEpica,
     SON_SK.SKVIE.golpes). LO QUE LEE: merTiemposSK() (D1, 50_mercado.js) y balTiemposSK() (D2, 60_ballena.js), con guarda: {SKDUN: {...}, …}; si no
     están, las marcas de 07_dialogos.js. Las claves que lee de cada escena están en sonTiemposSK (las que falten, por marcas).
   NADA DE ESTO SE HA ESCUCHADO: está medido (LUFS por escena, picos, la voz frente al resto) con pruebas/audio.js y __renderSong, no oído.
   ===================================================================== */
/* ===================================================================== LOS INSTRUMENTOS DEL CAPÍTULO ===================================================================== */
/* LA FLAUTA BARATA (un pífano de lata): triángulo con segundo y tercer armónico, soplo, la nota que llega desde abajo y un vibrato que tiembla
   (o.temblor 0…1: cuanto más, más tiembla, más desafina al entrar y más aire); o.cents, o.chillido (un gallo al empezar), o.dest */
function sonPifanoSK(n, at, dur, v = 1, o = {}) { const ac = AU.ac, w = clamp(o.temblor ?? 0), f = NT(n) * Math.pow(2, (o.cents ?? 0) / 1200), d = Math.max(.07, dur), dest = sonDestSK(o.dest), pk = .022 * v, fin = at + d + .1;
  const g = ac.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .03); g.gain.setValueAtTime(pk * .85, at + d * .8); g.gain.linearRampToValueAtTime(0, at + d); g.connect(dest);
  const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 6.2 + 3.5 * w; lg.gain.setValueAtTime(6 + 4 * w, at); lg.gain.linearRampToValueAtTime(10 + 45 * w, at + d); l.connect(lg); l.start(at); l.stop(fin);
  for (const [m, a, tp] of [[1, 1, 'triangle'], [2, .22 + .2 * w, 'sine'], [3, .14, 'sine']]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f * m * (1 - .025 - .04 * w), at); os.frequency.exponentialRampToValueAtTime(f * m, at + .05 + .06 * w); lg.connect(os.detune); og.gain.value = a; os.connect(og); og.connect(g); os.start(at); os.stop(fin); }
  noiseHit(at, d, { type: 'bandpass', f: Math.min(9000, f * 2), q: 2.5, vol: .007 * v * (1 + 1.5 * w), atk: .03, dest });
  if (o.chillido) tone(f * 2.02, at, .07, .012 * v, 'square', f * 1.9, dest, .002); }
/* EL TAMBOR DE LATA: 'golpe' (la lata: parciales inarmónicos de hojalata), 'grave' (el cubo boca abajo) y 'tic' (el borde con la baqueta) */
function sonLataSK(at, v = 1, tipo = 'golpe', dest) { const d = sonDestSK(dest);
  if (tipo === 'grave') { tone(205, at, .2, .12 * v, 'triangle', 165, d, .001); tone(540, at, .1, .03 * v, 'sine', 500, d, .001); noiseHit(at, .05, { type: 'bandpass', f: 950, q: 2, vol: .08 * v, dest: d }); return; }
  if (tipo === 'tic') { noiseHit(at, .02, { type: 'bandpass', f: 4300, q: 3, vol: .05 * v, dest: d }); tone(1900, at, .03, .009 * v, 'square', null, d, .001); return; }
  noiseHit(at, .06, { type: 'bandpass', f: 2700, q: 3, vol: .1 * v, dest: d }); [[740, 1, .2], [1315, .7, .14], [1985, .5, .1], [3150, .3, .07]].forEach(([f, a, du]) => tone(f, at, du, .025 * v * a, 'triangle', f * .97, d, .001)); }
/* EL BORDÓN del desierto: sierras (a ±6 cents) por un paso bajo que respira (o.f, a 0,23 Hz) y un seno debajo de la primera nota; o.atk, o.rel, o.dest */
function sonBordonSK(ns, at, dur, v = 1, o = {}) { const ac = AU.ac, d = Math.max(.3, dur), dd = sonDestSK(o.dest), lp = ac.createBiquadFilter(), g = ac.createGain(), pk = .016 * v, atk = Math.min(o.atk ?? .5, d * .5), rel = o.rel ?? .8, fin = at + d + rel + .1, f0 = o.f ?? 420;
  lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(f0, at); const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = .23; lg.gain.value = f0 * .35; l.connect(lg); lg.connect(lp.frequency); l.start(at); l.stop(fin);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + rel); lp.connect(g); g.connect(dd);
  for (const n of ns) for (const dt of [-6, 6]) { const os = ac.createOscillator(); os.type = 'sawtooth'; os.frequency.value = NT(n); os.detune.value = dt; os.connect(lp); os.start(at); os.stop(fin); }
  const s = ac.createOscillator(), sg = ac.createGain(); s.frequency.value = NT(ns[0]); sg.gain.value = 1.4; s.connect(sg); sg.connect(g); s.start(at); s.stop(fin); }
/* ===================================================================== LOS TEMAS DEL CAPÍTULO ===================================================================== */
/* EL DESIERTO en re hijaz (re mi♭ fa# sol la si♭ do): A (la arena), B (la caravana: arriba) y S (EL TEMA DE SKI con el mi♭ y el si♭: el duelo) */
const TEMA_DUNAS_SK = {
  A: sonParteSK('d4:2 eb4:1 f#4:2 g4:1 | a4:3 g4:2 f#4:1 | g4:2 a4:1 bb4:2 a4:1 | a4:5 r:1 | c5:2 bb4:1 a4:2 g4:1 | f#4:2 g4:1 a4:2 f#4:1 | g4:2 f#4:1 eb4:2 f#4:1 | d4:5 r:1', 'D | D | Gm | D | Cm | D | Gm,Eb | D'),
  B: sonParteSK('a4:3 d5:2 c5:1 | bb4:2 a4:1 g4:2 a4:1 | bb4:3 c5:2 d5:1 | a4:5 r:1 | d5:2 eb5:1 d5:2 c5:1 | bb4:2 a4:1 g4:2 f#4:1 | g4:2 a4:1 f#4:2 eb4:1 | d4:5 r:1', 'D | Gm,D | Gm | D | D | Gm | Cm,D | D'),
  S: sonParteSK('d4:3 a4:2 bb4:1 | c5:2 bb4:1 a4:2 f#4:1 | g4:2 a4:1 bb4:2 d5:1 | a4:5 r:1 | d4:3 a4:2 bb4:1 | c5:2 d5:1 eb5:2 c5:1 | d5:2 c5:1 a4:2 f#4:1 | g4:2 eb4:1 d4:3', 'D | Cm,D | Gm | D | D | Cm | D | Gm,D') };
/* LA FERIA DE TENAZAS (sol menor armónico: el re hijaz es su dominante), para el acordeón */
const TEMA_TENAZAS_SK = {
  A: sonParteSK('g4:1 a4:1 bb4:1 d5:2 bb4:1 | c5:1 bb4:1 a4:1 g4:2 d4:1 | eb5:2 d5:1 c5:2 bb4:1 | a4:3 d4:3 | g4:1 a4:1 bb4:1 d5:2 g5:1 | f#5:2 eb5:1 d5:2 c5:1 | bb4:1 a4:1 g4:1 a4:2 f#4:1 | g4:5 r:1', 'Gm | Gm,D | Cm | D7 | Gm | D7 | Gm,D7 | Gm') };
/* CUÁNTO HA MEJORADO EL TEMA BARATO en t (1 desafinado del todo … 0 limpio): baja a saltos por los cortes del montaje hasta el combo */
function sonAfinaSK(t) { const N = SKENT, P = [[N.montaje, 1], [N.quita1, .86], [N.quita2, .72], [N.pliego, .56], [N.brusca, .46], [N.arrastra, .36], [N.noche2, .14], [N.combo, 0]];
  if (t < P[0][0]) return 1; for (let i = P.length - 1; i >= 0; i--) if (t >= P[i][0] - .05) return P[i][1]; return 1; }
const sonQuintaSK = A => A.r + 19 > 57 ? A.r + 7 : A.r + 19;   /* la quinta del acorde, en la octava del bajo */
Object.assign(VERSION_SK, {
  /* EL DESIERTO: el oud con la melodía (trémolo en las notas largas, y alguna que llega deslizando), el bajo de oud en 1 (y en 4 si cambia), la darbuka
     (dum · – · tek · dum · ka · tek); o.suave (sin borde), o.cuerdas (un colchón de cuerdas), o.crot (crótalos en 4), o.palmas, o.ney (el silbido dobla) */
  dunas: { bus: 'sala', paso(s, A, t, v, I, put) { const o = I.o, e8 = I.e8;
      if (s === 0) put(t, a => { sonDarbukaSK(a, (o.suave ? .45 : .7) * v, 'dum'); sonOudSK(A.r + 12, a, I.B * .9, .45 * v); if (o.cuerdas) sonCuerdasSK([A.r + 12, ...A.n], a, (I.split ? 3 : 6) * e8, .55 * v * o.cuerdas, { atk: .4, rel: .6, f: 1500 }); });
      if (s === 3) put(t, a => { sonDarbukaSK(a, (o.suave ? .3 : .45) * v, 'dum'); if (I.split) { sonOudSK(A.r + 12, a, I.B * .45, .4 * v); if (o.cuerdas) sonCuerdasSK([A.r + 12, ...A.n], a, 3 * e8, .55 * v * o.cuerdas, { atk: .3, rel: .6, f: 1500 }); } });
      if (o.suave) return;
      if (s === 2) put(t, a => sonDarbukaSK(a, .4 * v, 'tek')); if (s === 5) put(t, a => sonDarbukaSK(a, .34 * v, 'tek')); if (s === 4) put(t, a => sonDarbukaSK(a, .22 * v, 'ka'));
      if (o.palmas && (s === 0 || s === 3)) put(t, a => sonPalmasSK(a, .45 * v, 4, I.b * 6 + s));
      if (o.crot && s === 3) put(t, a => sonCrotalosSK(a, .35 * v, { corto: I.b % 2 === 1, s: I.b })); },
    mel(n, a, d, v, I) { sonOudSK(n, a, d + .25, .85 * v, { trem: d >= 3 * I.e8 ? 11 : 0, desliza: d >= 2 * I.e8 && I.k % 2 ? .6 : 0 }); if (I.o.ney) sonSilbaSK(n + 12, a, d * .95, .35 * v); } },
  /* EL ZOCO (el mercado de Varadero): darbuka en cada corchea, palmas en 1 y 4, crótalos apagados en 3 y abiertos en 6 (un compás sí y otro no), bajo de oud */
  zoco: { bus: 'mus', paso(s, A, t, v, I, put) { const pat = ['dum', 'ka', 'tek', 'dum', 'tek', 'ka'], vv = [.72, .24, .42, .52, .38, .28];
      put(t, a => sonDarbukaSK(a, vv[s] * v, pat[s]));
      if (s === 0 || s === 3) put(t, a => { sonOudSK(s ? sonQuintaSK(A) : A.r + 12, a, I.e8 * 2.5, .55 * v); sonPalmasSK(a, .5 * v, 5, I.b * 7 + s); });
      if (s === 2) put(t, a => sonCrotalosSK(a, .3 * v, { corto: true, s: I.b }));
      if (s === 5 && I.b % 2) put(t, a => sonCrotalosSK(a, .26 * v, { s: I.b + 50 })); },
    mel(n, a, d, v, I) { sonOudSK(n, a, d + .2, .8 * v, { trem: d >= 3 * I.e8 ? 12 : 0 }); if (I.o.ney && I.o.ney(I.b)) sonSilbaSK(n + 12, a, d * .9, .3 * v); } },
  /* LA FERIA de Tenazas: el acordeón con la melodía; um-pa-pa (bajo de oud en 1 y 4, el acordeón picado en las otras), darbuka y, con o.crot, crótalos */
  feria: { bus: 'mus', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0) put(t, a => { sonOudSK(A.r + 12, a, e8 * 2, .7 * v); sonDarbukaSK(a, .45 * v, 'dum'); });
      if (s === 3) put(t, a => { sonOudSK(sonQuintaSK(A), a, e8 * 2, .6 * v); sonDarbukaSK(a, .3 * v, 'dum'); });
      if (s === 1 || s === 4) put(t, a => sonAcordeonSK(A.n, a, e8 * .7, .5 * v, { stac: true }));
      if (s === 2 || s === 5) put(t, a => { sonAcordeonSK(A.n, a, e8 * .7, .42 * v, { stac: true }); sonDarbukaSK(a, .2 * v, 'tek'); });
      if (s === 5 && I.o.crot) put(t, a => sonCrotalosSK(a, .28 * v, { corto: true, s: I.b })); },
    mel(n, a, d, v) { sonAcordeonSK([n], a, d * .92, .85 * v); } },
  /* EL TEMA DE SKI BARATO: la flauta desafinada y la lata; con o.afina(t) (sonAfinaSK) se va arreglando: darbuka (< 0,75), bajo de oud (< 0,5),
     el oud dobla (< 0,6), cuerdas (< 0,32), metales (< 0,25) y timbal (< 0,15). o.soloLata: solo la lata (Brusca mira) */
  barata: { bus: 'mus', paso(s, A, t, v, I, put) { const o = I.o, k = o.afina ? o.afina(t) : 1, e8 = I.e8, q = 1 - k;
      if (s === 0) put(t, a => sonLataSK(a, .8 * v, 'grave'));
      if (s === 3) put(t, a => sonLataSK(a, .6 * v, k > .5 ? 'golpe' : 'grave'));
      if (s === 2 || s === 5) put(t, a => sonLataSK(a, .5 * v, k > .6 ? 'golpe' : 'tic'));
      if (o.soloLata) return;
      if (k < .75) { if (s === 0 || s === 3) put(t, a => sonDarbukaSK(a, (s ? .35 : .55) * v * q, 'dum')); if (s === 2 || s === 5) put(t, a => sonDarbukaSK(a, .3 * v * q, 'tek')); }
      if (k < .5 && (s === 0 || s === 3)) put(t, a => sonOudSK(s ? sonQuintaSK(A) : A.r + 12, a, e8 * 2.6, .6 * v * q));
      if (k < .32 && (s === 0 || (s === 3 && I.split))) { const du = (I.split ? 3 : 6) * e8; put(t, a => sonCuerdasSK([A.r + 12, ...A.n], a, du, .6 * v * q, { atk: .2, f: 1600 })); }
      if (k < .15 && s === 0) put(t, a => sonTimbalSK(A.r + 12 <= 55 ? A.r + 12 : A.r, a, .5 * v)); },
    mel(n, a, d, v, I) { const o = I.o; if (o.soloLata) return; const k = o.afina ? o.afina(o.t0 + I.b * I.B + .01) : 1, c = (hsh(n * 3.1 + I.b * 1.7, 7) - .5) * 120 * k - 28 * k;
      sonPifanoSK(n + 12, a, d * .9, (.8 + .25 * k) * v, { cents: c, temblor: k, chillido: k > .5 && hsh(I.b * 5.3, n) > .72 });
      if (k < .6) sonOudSK(n, a, d + .2, .7 * v * (1 - k), { trem: d >= 3 * I.e8 ? 11 : 0 });
      if (k < .25) sonMetalesSK([n], a, d * .9, .55 * v * (1 - 3 * k), { brillo: 2400 }); } },
  /* EL DUELO (la Vieja): cuerdas graves en trémolo, timbal y darbuka en 1 y 4, el borde en las otras, tambor cada dos compases y un redoble cada
     cuatro; la melodía (TEMA_DUNAS_SK.S) en metales con sordina y oud */
  duelo: { bus: 'mus', paso(s, A, t, v, I, put) { const e8 = I.e8, tb = A.r + 12 <= 55 ? A.r + 12 : A.r;
      if (s === 0) put(t, a => { sonCuerdasSK([A.r, A.r + 12], a, 6 * e8, .9 * v, { atk: .05, trem: 9, f: 1100, rel: .2 }); sonTimbalSK(tb, a, .7 * v); sonDarbukaSK(a, .7 * v, 'dum'); if (I.k % 2 === 0) sonTamborSK(a, .55 * v); });
      else if (s === 3) put(t, a => { sonTimbalSK(tb, a, .45 * v); sonDarbukaSK(a, .5 * v, 'dum'); });
      else put(t, a => sonDarbukaSK(a, (s === 4 ? .4 : .28) * v, s === 2 || s === 5 ? 'tek' : 'ka'));
      if (I.k % 4 === 3 && s === 3) put(t, a => sonRedobleSK(a, 3 * e8, .15, .7)); },
    mel(n, a, d, v) { sonMetalesSK([n - 12], a, Math.min(d * .85, .6), .75 * v, { mute: true, sfz: d < .5, brillo: 2400 }); sonOudSK(n, a, d + .15, .75 * v, { trem: d > .6 ? 12 : 0 }); } },
  /* EL OASIS (lo íntimo): el silbido con la melodía, el oud en arpegio y unas cuerdas lejos */
  oasis: { bus: 'sala', paso(s, A, t, v, I, put) { const e8 = I.e8;
      if (s === 0 || (s === 3 && I.split)) { const du = (I.split ? 3 : 6) * e8; put(t, a => sonCuerdasSK([A.r + 12, ...A.n], a, du, .45 * v, { atk: .6, rel: .9, f: 1300 })); }
      const arp = [A.r + 12, null, A.n[1], null, A.n[2], A.n[0] + 12]; if (arp[s] != null) put(t, a => sonOudSK(arp[s], a, 1.5, (s ? .38 : .55) * v)); },
    mel(n, a, d, v) { sonSilbaSK(n + 12, a, d * .92, .8 * v); } },
  /* LA ÉPICA DEL DESIERTO: la épica de la serie con la darbuka en 1, 3, 4 y 6 y el oud en trémolo doblando la melodía arriba */
  epicaDunas: { bus: 'epica', paso(s, A, t, v, I, put) { VERSION_SK.epica.paso(s, A, t, v, I, put); if (s === 0 || s === 3) put(t, a => sonDarbukaSK(a, (s ? .5 : .8) * v, 'dum')); if (s === 2 || s === 5) put(t, a => sonDarbukaSK(a, .45 * v, 'tek')); },
    mel(n, a, d, v, I) { VERSION_SK.epica.mel(n, a, d, v, I); sonOudSK(n + 12, a, d + .15, .6 * v, { trem: d > .5 ? 13 : 0 }); } } });
/* ===================================================================== LOS SONIDOS ===================================================================== */
/* un paso en la arena (s: semilla) y muchos (de t0 a t1, cada p) */
function sonPasoArenaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), h = hsh(s, 401); noiseHit(at, .09, { type: 'bandpass', f: 1800 + 900 * h, q: .9, vol: .03 * v, dest: d }); noiseHit(at, .06, { type: 'lowpass', f: 500, brown: true, vol: .05 * v, dest: d }); }
function sonPasosArenaSK(at_, t0, t1, p = .42, v = .6, s = 0) { for (let t = t0, k = 0; t < t1; k++, t += p * (.9 + .2 * hsh(k, s + 3))) { const kk = k; at_(t, a => sonPasoArenaSK(a, v, kk + s)); } }
/* el golpe contra la duna: el golpe sordo, la arena que salta y la que llueve después */
function sonArenaGolpeSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'); thump(at, .9 * v, 72); noiseHit(at, .3, { type: 'lowpass', f: 1100, vol: .16 * v, brown: true, dest: d });
  noiseHit(at + .02, .7, { type: 'highpass', f: 4200, vol: .05 * v, atk: .04, dest: d }); noiseHit(at + .03, .5, { type: 'bandpass', f: 1900 + 400 * hsh(s, 5), q: .8, vol: .04 * v, atk: .05, dest: d }); }
/* RODAR POR LA DUNA como una croqueta: el roce largo y, en cada vuelta (n), un golpe blando, arena y tela */
function sonRodarSK(at, dur, v = 1, n) { const d = sonBusSK('sfx'), k = n || Math.max(2, Math.round(dur / .42));
  sonRuidoSK(at, dur, { type: 'bandpass', f: 2600, f2: 1400, q: .7, vol: .035 * v, atk: .1, rel: .3, dest: d });
  for (let i = 0; i < k; i++) { const a = at + i * dur / k, h = hsh(i, 17); noiseHit(a, .09, { type: 'lowpass', f: 700, vol: .1 * v * (.7 + .3 * h), brown: true, dest: d }); tone(95 + 20 * h, a, .1, .07 * v, 'sine', 60, d, .002); cloth(a + .05, .2, .35 * v); } }
/* la hoja que vibra (un «bwoiing» de acero: triángulo con un vibrato rápido que se apaga) */
function sonHojaVibraSK(at, v = 1, f = 330, dur = 1) { const ac = AU.ac, d = sonBusSK('sfx'), os = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain();
  os.type = 'triangle'; os.frequency.value = f; l.frequency.value = 17; lg.gain.setValueAtTime(f * .12, at); lg.gain.exponentialRampToValueAtTime(f * .005, at + dur); l.connect(lg); lg.connect(os.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.045 * v, at + .01); g.gain.exponentialRampToValueAtTime(.0005, at + dur); os.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + dur + .05); l.stop(at + dur + .05); }
/* la espada que gira por el aire (un soplo por vuelta) y la que se clava en la arena (¡CHUNC! y vibra) */
function sonEspadaGiraSK(at, dur, v = 1, vueltas = 3) { const p = dur / vueltas; for (let k = 0; k < vueltas; k++) { const a = at + k * p; whoosh(a, p * .9, .45 * v * (1 - .12 * k), 700, 2600); noiseHit(a + p * .45, .05, { type: 'highpass', f: 5000, vol: .02 * v, dest: sonBusSK('sfx') }); } }
function sonClavaArenaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .12, { type: 'bandpass', f: 1600, f2: 500, q: 1.2, vol: .14 * v, dest: d }); thump(at, .35 * v, 140); sonHojaVibraSK(at + .02, .8 * v, 300, .9); noiseHit(at + .05, .4, { type: 'highpass', f: 4500, vol: .025 * v, atk: .03, dest: d }); }
/* EL SURCO DE LA ALETA: arena que se abre, lo grave que nada debajo y el siseo; o.aleja (se va: de fuerte a nada) */
function sonSurcoSK(at, dur, v = 1, o = {}) { const d = sonBusSK('sfxSala'), v0 = o.aleja ? 1 : .2, v1 = o.aleja ? .08 : 1, D = Math.max(.5, dur);
  sonRuidoSK(at, D, { type: 'bandpass', f: o.aleja ? 1500 : 650, f2: o.aleja ? 600 : 1700, q: .8, vol: .06 * v * v0, vol2: .06 * v * v1, atk: D * .2, rel: D * .25, dest: d });
  sonRuidoSK(at, D, { type: 'lowpass', f: 160, brown: true, vol: .14 * v * v0, vol2: .14 * v * v1, atk: D * .3, rel: D * .3, dest: d });
  sonRuidoSK(at, D, { type: 'highpass', f: 5200, vol: .018 * v * v0, vol2: .018 * v * v1, atk: D * .2, rel: D * .3, dest: d }); }
/* ¡GLUP!: la arena que sorbe, el trago (una vocal que sube y se cae) y el «p» */
function sonGlupSK(at, v = 1) { const ac = AU.ac, d = sonBusSK('sfxSala');
  sonRuidoSK(Math.max(0, at - .35), .45, { type: 'lowpass', f: 300, f2: 1200, brown: true, vol: .05 * v, vol2: .25 * v, atk: .3, rel: .05, dest: d });
  const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(); os.type = 'sawtooth'; os.frequency.setValueAtTime(110, at); os.frequency.exponentialRampToValueAtTime(260, at + .16); os.frequency.exponentialRampToValueAtTime(70, at + .32);
  bp.type = 'bandpass'; bp.Q.value = 5; bp.frequency.setValueAtTime(350, at); bp.frequency.exponentialRampToValueAtTime(900, at + .15); bp.frequency.exponentialRampToValueAtTime(250, at + .32);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.22 * v, at + .03); g.gain.setTargetAtTime(0, at + .25, .05); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + .5);
  tone(160, at, .35, .3 * v, 'sine', 45, d, .005); tone(90, at + .3, .2, .3 * v, 'sine', 50, d, .002); noiseHit(at + .3, .06, { type: 'lowpass', f: 600, vol: .15 * v, brown: true, dest: d }); }
/* UNA GOTA (un frasquito de agua que se paga): el cristal que tintinea y el «plip» del agua dentro */
function sonGotaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), k = 1 + .1 * (hsh(s, 71) - .5);
  [[3100, 1, .4], [4650, .5, .3], [7020, .3, .2]].forEach(([f, a, du]) => tone(f * k, at, du, .018 * v * a, 'sine', f * k * .999, d, .001));
  tone(900 * k, at + .03, .07, .03 * v, 'sine', 1800 * k, d, .002); noiseHit(at, .01, { type: 'highpass', f: 5000, vol: .03 * v, dest: d }); }
/* LA ESPADA QUE SE DOBLA: el chirrido oxidado y el «boiiing» que se cae */
function sonDoblaSK(at, v = 1, s = 0) { const ac = AU.ac, d = sonBusSK('sfx'), f = 150 + 15 * hsh(s, 3);
  const os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain();
  os.type = 'sawtooth'; os.frequency.setValueAtTime(95, at); os.frequency.linearRampToValueAtTime(70, at + .35); bp.type = 'bandpass'; bp.frequency.value = 1300; bp.Q.value = 5; l.type = 'square'; l.frequency.value = 38; lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.06 * v, at + .05); g.gain.setTargetAtTime(0, at + .3, .05); os.connect(am); am.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(at + .6); l.stop(at + .6);
  const b = ac.createOscillator(), bg = ac.createGain(), w = ac.createOscillator(), wg = ac.createGain(), a = at + .22;
  b.type = 'triangle'; b.frequency.setValueAtTime(f * 1.5, a); b.frequency.exponentialRampToValueAtTime(f * .8, a + .8); w.frequency.value = 12; wg.gain.setValueAtTime(f * .15, a); wg.gain.exponentialRampToValueAtTime(2, a + .9); w.connect(wg); wg.connect(b.frequency);
  bg.gain.setValueAtTime(0, a); bg.gain.linearRampToValueAtTime(.07 * v, a + .015); bg.gain.exponentialRampToValueAtTime(.0005, a + .95); b.connect(bg); bg.connect(d); b.start(a); w.start(a); b.stop(a + 1); w.stop(a + 1); }
/* enderezarla contra la rodilla (o sobre la piedra): el crujido al revés y un «tin» */
function sonEnderezaSK(at, v = 1) { const d = sonBusSK('sfx'); creak(at, .7 * v); tone(140, at + .3, .25, .05 * v, 'triangle', 210, d, .01); noiseHit(at + .45, .03, { type: 'bandpass', f: 2600, q: 3, vol: .05 * v, dest: d }); tone(2730, at + .45, .5, .01 * v, 'sine', null, d, .002); }
/* ¡CLONK!: acero contra piedra viva (hueco y sordo) y la hoja que vibra */
function sonClonkSK(at, v = 1) { const d = sonBusSK('sfxSala'); [[310, 1, .5], [745, .55, .35], [1170, .35, .25], [1730, .2, .15]].forEach(([f, a, du]) => tone(f, at, du, .09 * v * a, 'triangle', f * .97, d, .001));
  thump(at, .9 * v, 110); noiseHit(at, .05, { type: 'bandpass', f: 1600, q: 1, vol: .2 * v, dest: d }); noiseHit(at, .25, { type: 'lowpass', f: 500, vol: .12 * v, brown: true, dest: d }); sonHojaVibraSK(at + .03, 1.1 * v, 250, 1.2); }
/* EL ÁBACO de la Patrona: n cuentas de madera que chocan */
function sonAbacoSK(at, v = 1, n = 5, s = 0) { const d = sonBusSK('sfx'); let a = at; for (let k = 0; k < n; k++) { const h = hsh(k + s * 11, 91); noiseHit(a, .02, { type: 'bandpass', f: 2400 + 900 * h, q: 4, vol: .07 * v, dest: d }); tone(1300 + 500 * h, a, .035, .025 * v, 'triangle', null, d, .001);
  if (h > .55) noiseHit(a + .018, .015, { type: 'bandpass', f: 2900, q: 4, vol: .04 * v, dest: d }); a += .07 + .11 * hsh(k, s + 93); } }
/* EL SELLO de la caravana: el aire, ¡CHAC! y el papel */
function sonSelloSK(at, v = 1) { const d = sonBusSK('sfxSala'); whoosh(at - .12, .12, .3 * v, 500, 1500); thump(at, .8 * v, 150); noiseHit(at, .05, { type: 'bandpass', f: 800, q: 1.5, vol: .2 * v, dest: d }); tone(240, at, .1, .06 * v, 'triangle', 190, d, .001); noiseHit(at + .03, .08, { type: 'highpass', f: 3000, vol: .05 * v, dest: d }); }
/* LA OLA DE ARENA: el rugido que crece y rompe, el siseo y el golpe */
function sonOlaArenaSK(at, dur, v = 1) { const d = sonBusSK('sfxSala');
  sonRuidoSK(at, dur, { type: 'lowpass', f: 380, f2: 900, brown: true, vol: .2 * v, vol2: .35 * v, atk: dur * .3, rel: dur * .5, dest: d });
  sonRuidoSK(at, dur, { type: 'bandpass', f: 700, f2: 2400, q: .6, vol: .04 * v, vol2: .1 * v, atk: dur * .35, rel: dur * .5, dest: d });
  sonRuidoSK(at + dur * .3, dur * .7, { type: 'highpass', f: 4000, vol: .035 * v, atk: .2, rel: dur * .5, dest: d }); thump(at + dur * .4, 1.1 * v, 55); }
/* LA TRAGADA: el aire que entra, una vocal enorme que sube y se hunde y el golpe del trago */
function sonTragaSK(at, v = 1, dur = 1.6) { const ac = AU.ac, d = sonBusSK('sfxSala');
  sonRuidoSK(Math.max(0, at - .5), .7, { type: 'bandpass', f: 300, f2: 1400, q: .7, vol: .03 * v, vol2: .18 * v, atk: .5, rel: .1, dest: d });
  const os = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(); os.type = 'sawtooth'; os.frequency.setValueAtTime(70, at); os.frequency.exponentialRampToValueAtTime(140, at + dur * .2); os.frequency.exponentialRampToValueAtTime(35, at + dur);
  bp.type = 'bandpass'; bp.Q.value = 4; bp.frequency.setValueAtTime(260, at); bp.frequency.exponentialRampToValueAtTime(600, at + dur * .2); bp.frequency.exponentialRampToValueAtTime(150, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.35 * v, at + .05); g.gain.setTargetAtTime(0, at + dur * .7, dur * .12); os.connect(bp); bp.connect(g); g.connect(d); os.start(at); os.stop(at + dur + .5);
  tone(110, at, dur, .4 * v, 'sine', 32, d, .01); noiseHit(at + dur * .25, .4, { type: 'lowpass', f: 800, vol: .15 * v, brown: true, dest: d }); thump(at + dur * .3, v, 50); }
/* EL JUGO que burbujea y salpica (por la cueva) */
function sonJugoSK(at, dur = 1, v = 1, s = 0) { const d = sonBusSK('cuevaFx'); noiseHit(at, .2, { type: 'bandpass', f: 1200, q: .8, vol: .1 * v, dest: d });
  const n = Math.round(6 + 10 * dur); for (let k = 0; k < n; k++) { const h = hsh(k + s * 7, 51), a = at + dur * k / n + .03 * h, f = 180 + 420 * hsh(k, s + 53); tone(f, a, .06 + .05 * h, .035 * v * (1 - .5 * k / n), 'sine', f * (1.8 + .6 * h), d, .004); } }
/* EL ESTORNUDO: el «aaa…» (el aire que entra y una vocal enorme que sube durante inhala s) y ¡CHÚ! en at */
function sonEstornudoSK(at, inhala = 1.5, v = 1) { const d = sonBusSK('sfxSala'), a0 = Math.max(0, at - inhala), di = at - a0;
  sonRuidoSK(a0, di, { type: 'bandpass', f: 400, f2: 1800, q: .8, vol: .02 * v, vol2: .16 * v, atk: di * .9, rel: .05, dest: d });
  sonBallenaSK(a0, di + .1, .8 * v, { f: [45, 70, 110], pico: .6, atk: .8, dest: d });
  noiseHit(at, 1.2, { type: 'bandpass', f: 2500, f2: 600, q: .5, vol: .45 * v, atk: .01, dest: d }); noiseHit(at, .9, { type: 'lowpass', f: 700, brown: true, vol: .5 * v, atk: .01, dest: d }); tone(90, at, .8, .5 * v, 'sine', 35, d, .003); thump(at, 1.4 * v, 50); }
/* EL GÉISER de arena: el chorro que ruge, lo que sube y la arena que llueve */
function sonGeiserSK(at, dur, v = 1) { const d = sonBusSK('sfxSala');
  sonRuidoSK(at, dur, { type: 'lowpass', f: 500, f2: 1400, brown: true, vol: .3 * v, vol2: .12 * v, atk: .08, rel: dur * .4, dest: d });
  sonRuidoSK(at, dur, { type: 'bandpass', f: 900, f2: 4000, q: .6, vol: .14 * v, vol2: .04 * v, atk: .05, rel: dur * .5, dest: d });
  sonRuidoSK(at + dur * .4, dur * .9, { type: 'highpass', f: 4500, vol: .04 * v, atk: .5, rel: dur * .4, dest: d }); tone(60, at, dur * .6, .4 * v, 'sine', 40, d, .01); thump(at, 1.3 * v, 45); }
/* LO QUE CAE DEL CIELO: el silbato que baja (dur) y el golpe según lo que sea: 'bola' (entera), 'rota' (y los cántaros hechos trizas), 'carreta' (madera y
   una rueda que se va rodando), 'cartel' (¡PLAF!) y 'ski' (a la arena, con la espada que vibra) */
function sonCaeSilbaSK(at, dur, v = 1, pan = 0) { tone(1700, at, Math.max(.2, dur), .016 * v, 'sine', 330, sonPanSK(sonBusSK('sfx'), pan), .02); }
function sonImpactoSK(at, tipo = 'bola', v = 1, s = 0) { const d = sonBusSK('sfxSala');
  if (tipo === 'bola' || tipo === 'rota') { thump(at, 1.2 * v, 60); noiseHit(at, .35, { type: 'lowpass', f: 900, vol: .25 * v, brown: true, dest: d }); noiseHit(at + .02, .6, { type: 'highpass', f: 4000, vol: .04 * v, atk: .05, dest: d }); }
  if (tipo === 'rota') { noiseHit(at + .01, .15, { type: 'bandpass', f: 2200, q: .8, vol: .2 * v, dest: d });
    for (let k = 0; k < 14; k++) { const h = hsh(k + s * 5, 61), a = at + .02 + .5 * Math.pow(k / 14, 1.4) + .03 * h, f = 1800 + 3800 * hsh(k, s + 63); tone(f, a, .06 + .1 * h, .02 * v * (1 - .5 * k / 14), 'sine', f * .99, sonPanSK(d, (h - .5) * 1.2), .001); noiseHit(a, .02, { type: 'highpass', f: 3500, vol: .03 * v, dest: d }); } }
  if (tipo === 'carreta') { thump(at, v, 80); noiseHit(at, .3, { type: 'bandpass', f: 500, q: 1, vol: .25 * v, dest: d }); creak(at + .1, v); for (let k = 0; k < 6; k++) noiseHit(at + .05 + k * .06, .04, { type: 'bandpass', f: 700 + 900 * hsh(k, s + 9), q: 2.5, vol: .08 * v, dest: d });
    for (let k = 0; k < 7; k++) noiseHit(at + .6 + k * (.22 - .02 * k), .05, { type: 'bandpass', f: 600, q: 2, vol: .05 * v * (1 - k / 8), dest: d }); }
  if (tipo === 'cartel') { noiseHit(at, .08, { type: 'bandpass', f: 1100, q: 1.2, vol: .25 * v, dest: d }); tone(420, at, .12, .07 * v, 'triangle', 300, d, .001); thump(at, .5 * v, 130); }
  if (tipo === 'ski') { sonArenaGolpeSK(at, 1.1 * v, s); sonHojaVibraSK(at + .05, .7 * v, 280, .9); } }
/* LA RAMA DE CACTUS que se corta limpia: el tajo, el ¡CHAS! vegetal y la rama que cae */
function sonRamaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(Math.max(0, at - .05), .12, { type: 'highpass', f: 3500, f2: 8000, vol: .18 * v, atk: .08, dest: d }); noiseHit(at, .04, { type: 'bandpass', f: 2600, q: 2, vol: .2 * v, dest: d }); tone(780, at, .06, .05 * v, 'triangle', 600, d, .001);
  noiseHit(at + .01, .1, { type: 'bandpass', f: 1300, q: 3, vol: .06 * v, dest: d }); thump(at + .55, .45 * v, 120); noiseHit(at + .55, .2, { type: 'lowpass', f: 1200, vol: .06 * v, brown: true, dest: d }); }
/* el tajo contra el cactus (madera blanda) y LAS PÚAS que vuelven («fft-fft-fft» y los pinchazos) */
function sonCactusSK(at, v = 1) { const d = sonBusSK('sfx'); whoosh(Math.max(0, at - .15), .18, .5 * v, 600, 2600); noiseHit(at, .06, { type: 'bandpass', f: 900, q: 1.5, vol: .15 * v, dest: d }); tone(300, at, .1, .06 * v, 'triangle', 220, d, .001); }
function sonPuasSK(at, v = 1, n = 9) { const d = sonBusSK('sfx'); for (let k = 0; k < n; k++) { const h = hsh(k, 401), a = at + k * .045 + .02 * h, f = 2000 + 2500 * h; tone(f, a, .08, .012 * v, 'sine', f * .5, sonPanSK(d, h - .5), .003); noiseHit(a + .08, .015, { type: 'bandpass', f: 3000 + 2000 * h, q: 4, vol: .05 * v, dest: d }); } }
/* LA PINZA de Aguijón (o de Tenazas): quitina contra quitina (o contra el acero) */
function sonPinzaSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .025, { type: 'bandpass', f: 2100, q: 3, vol: .18 * v, dest: d }); tone(900, at, .05, .05 * v, 'square', 700, d, .001); tone(1700, at + .005, .04, .02 * v, 'triangle', null, d, .001); }
/* EL TAMBOR DE AGUIJÓN: un solo golpe grave cada vez que asiente (sol0 que tarda en irse, el parche y la sala) */
function sonTamborAguijonSK(at, v = 1) { const d = sonBusSK('sfxSala'); tone(49, at, 2.2, .45 * v, 'sine', 41, d, .004); tone(98, at, .5, .14 * v, 'sine', 70, d, .003); tone(147, at, .18, .05 * v, 'triangle', 100, d, .002);
  noiseHit(at, .2, { type: 'lowpass', f: 380, vol: .3 * v, brown: true, dest: d }); noiseHit(at, .03, { type: 'bandpass', f: 900, q: 1, vol: .06 * v, dest: d }); }
/* LA TAPA DE PLIEGO: 'golpe' (se cierra de golpe), 'canto' (cae de canto) y 'abre' (la bisagra) */
function sonCofreSK(at, v = 1, tipo = 'golpe') { const d = sonBusSK('sfx');
  if (tipo === 'abre') { creak(at, .6 * v); tone(300, at, .35, .02 * v, 'sawtooth', 420, d, .05); return; }
  thump(at, .7 * v, tipo === 'canto' ? 160 : 120); noiseHit(at, .04, { type: 'bandpass', f: 900, q: 2, vol: .15 * v, dest: d }); tone(380, at, .08, .05 * v, 'triangle', 300, d, .001);
  for (let k = 0; k < 3; k++) tone(3000 + 2000 * hsh(k, 17), at + .02 + k * .03, .12, .007 * v, 'sine', null, d, .001); }
/* la lengua de Pliego que se desenrolla hasta el suelo (el pergamino y el ¡flap!) */
function sonLenguaSK(at, dur = 1.2, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, dur, { type: 'bandpass', f: 900, f2: 2600, q: 1.2, vol: .05 * v, atk: dur * .4, dest: d }); paperFlip(at + dur - .1, .7 * v); noiseHit(at + dur, .05, { type: 'bandpass', f: 700, q: 1.5, vol: .08 * v, dest: d }); }
/* LA FIRMA: la pluma que rasca (dur) y la rúbrica */
function sonFirmaSK(at, dur, v = 1, s = 0) { const d = sonBusSK('sfx'); let t = at, k = 0; while (t < at + dur - .15) { const h = hsh(k + s * 11, 501), du = .05 + .09 * h; sonRuidoSK(t, du, { type: 'bandpass', f: 4000 + 2000 * hsh(k, 503 + s), q: 2.2, vol: .035 * v, atk: .008, rel: .02, dest: d }); t += du + .02 + .04 * hsh(k, 507); k++; }
  noiseHit(at + dur - .12, .16, { type: 'bandpass', f: 2500, f2: 6000, q: 2, vol: .04 * v, atk: .08, dest: d }); }
/* BRUSCA SE COME EL PAPELITO: el papel que se arruga, el masticar y el trago */
function sonComePapelSK(at, dur = 1.6, v = 1) { const d = sonBusSK('sfx'); for (let t = at, k = 0; t < at + dur * .5; k++) { noiseHit(t, .03, { type: 'bandpass', f: 2500 + 3000 * hsh(k, 801), q: 1.6, vol: .04 * v, dest: d }); t += .03 + .05 * hsh(k, 803); }
  for (let t = at + .25, k = 0; t < at + dur - .3; k++, t += .2) sonMasticaSK(t, 1.1 * v, k + 40); const g = at + dur - .12; tone(320, g, .18, .05 * v, 'sine', 120, d, .01); thump(g + .1, .3 * v, 110); }
/* SACAR UNA ESPADA de la concha (el acero que roza y se queda sonando) y REBUSCAR en la olla (chatarra que choca) */
function sonSacaEspadaSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), k = 1 + .04 * hsh(s, 9); noiseHit(at, .45, { type: 'bandpass', f: 1800, f2: 5000, q: 2.5, vol: .05 * v, atk: .35, dest: d });
  for (let j = 0; j < 3; j++) tone(1200 + 900 * hsh(j, s), at + j * .1, .12, .01 * v, 'triangle', null, d, .001);
  [[2730, .8, 1.2], [3980, .5, .9], [5230, .3, .6]].forEach(([f, a, du]) => tone(f * k, at + .44, du, .014 * v * a, 'sine', f * k * .998, d, .002)); }
function sonRebuscaSK(at, dur, v = 1) { const d = sonBusSK('sfx'); for (let t = at, k = 0; t < at + dur; k++) { const h = hsh(k, 811), f = 800 + 3000 * h;
  tone(f, t, .12 + .2 * h, .014 * v, 'triangle', f * .98, sonPanSK(d, (hsh(k, 815) - .5) * .8), .001); noiseHit(t, .03, { type: 'bandpass', f: 2000 + 2000 * h, q: 2, vol: .05 * v, dest: d }); if (h < .2) thump(t, .2 * v, 200); t += .08 + .17 * hsh(k, 813); } }
/* EL CAMALEÓN que cambia de color al regatear (un «bluip» que sube o baja) */
function sonCamaleonSK(at, v = 1, s = 0) { const d = sonBusSK('sfx'), up = s % 2 === 0, f0 = 400 + 200 * hsh(s, 21); tone(f0, at, .25, .025 * v, 'sine', up ? f0 * 2.2 : f0 * .5, d, .01); tone(f0 * 1.5, at + .03, .2, .01 * v, 'triangle', up ? f0 * 3 : f0 * .7, d, .01); }
/* LA HOGUERA: chasquidos sueltos de t0 a t1 (el rumor lo pone el lecho) */
function sonFuegoSK(at_, t0, t1, v = 1) { for (let t = t0, k = 0; t < t1; k++) { const h = hsh(k, 901), kk = k; at_(t, a => { const d = sonBusSK('sfx'); noiseHit(a, .012 + .02 * h, { type: 'bandpass', f: 1800 + 3000 * hsh(kk, 903), q: 1.5, vol: .03 * v * (.4 + h), dest: d }); if (h > .8) noiseHit(a + .02, .01, { type: 'highpass', f: 5000, vol: .02 * v, dest: d }); });
  t += .06 + .5 * Math.pow(hsh(k, 905), 2); } }
/* DENTRO DE LA BALLENA: el latido lento (pum-pum) y una gota que cae en un charco (por la cueva) */
function sonLatidoBallenaSK(at, v = 1) { const d = sonBusSK('cuevaFx'); tone(46, at, .35, .4 * v, 'sine', 34, d, .01); noiseHit(at, .12, { type: 'lowpass', f: 250, vol: .15 * v, brown: true, dest: d }); tone(40, at + .3, .4, .28 * v, 'sine', 30, d, .01); noiseHit(at + .3, .1, { type: 'lowpass', f: 220, vol: .1 * v, brown: true, dest: d }); }
function sonGoteraSK(at, v = 1, s = 0) { const d = sonBusSK('cuevaFx'), f = 900 + 900 * hsh(s, 31); tone(f, at, .09, .03 * v, 'sine', f * 1.9, d, .002); tone(f * .5, at + .01, .05, .01 * v, 'sine', null, d, .002); }
/* LA VIEJA: el resoplido ofendido (el aire por el espiráculo y un gruñido), el ojo que se abre (un párpado del tamaño de una puerta), la cola que barre */
function sonResoplidoSK(at, v = 1, dur = 1.2) { const d = sonBusSK('sfxSala'); noiseHit(at, dur, { type: 'bandpass', f: 500, f2: 1600, q: .7, vol: .25 * v, atk: .08, dest: d }); noiseHit(at, dur * .7, { type: 'lowpass', f: 300, brown: true, vol: .3 * v, atk: .05, dest: d });
  sonBallenaSK(at + .1, dur, .4 * v, { f: [70, 60, 40], ronco: 1, dest: d }); }
function sonOjoSK(at, v = 1, dur = 1.6) { const ac = AU.ac, d = sonBusSK('sfxSala'), os = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), fin = at + dur + .2;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(38, at); os.frequency.linearRampToValueAtTime(55, at + dur); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = 4; l.type = 'square'; l.frequency.setValueAtTime(14, at); l.frequency.linearRampToValueAtTime(8, at + dur); lg.gain.value = .5; am.gain.value = .5; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12 * v, at + .3); g.gain.setTargetAtTime(0, at + dur * .8, .1); os.connect(am); am.connect(bp); bp.connect(g); g.connect(d); os.start(at); l.start(at); os.stop(fin); l.stop(fin);
  noiseHit(at + dur * .7, .3, { type: 'bandpass', f: 700, q: 2, vol: .04 * v, dest: d }); tone(41, at, dur + .5, .25 * v, 'sine', 39, d, .4); }
function sonColaSK(at, v = 1) { const d = sonBusSK('sfxSala'); noiseHit(Math.max(0, at - .35), .9, { type: 'bandpass', f: 200, f2: 1200, q: .7, vol: .3 * v, atk: .45, dest: d }); sonRuidoSK(at, 1.2, { type: 'highpass', f: 3500, vol: .06 * v, vol2: .01 * v, atk: .05, rel: .8, dest: d });
  thump(at + .1, v, 60); noiseHit(at, .5, { type: 'lowpass', f: 600, brown: true, vol: .25 * v, dest: d }); }
/* LA CAMPANILLA: la espada que se clava en carne blanda… y suena como su nombre */
function sonCampanillaSK(at, v = 1) { const d = sonBusSK('cuevaFx'); noiseHit(at, .1, { type: 'bandpass', f: 600, q: 1.2, vol: .25 * v, dest: d }); tone(150, at, .3, .2 * v, 'sine', 90, d, .002); sonCampanaSK(81, at + .08, 1.2 * v, d); sonCampanaSK(76, at + .3, .8 * v, d); sonHojaVibraSK(at + .02, .6 * v, 220, 1.1); }
/* resbalar por la barriga (un roce húmedo y chapoteos) y ser arrastrado por la arena */
function sonResbalaSK(at, dur, v = 1) { const d = sonBusSK('cuevaFx'); sonRuidoSK(at, dur, { type: 'bandpass', f: 600, f2: 300, q: 1.2, vol: .08 * v, atk: .15, rel: .3, dest: d }); for (let k = 0; k < dur * 8; k++) { const h = hsh(k, 701), f = 200 + 300 * h; tone(f, at + k / 8 + .05 * h, .08, .04 * v, 'sine', f * 1.7, d, .005); } }
function sonArrastreSK(at, dur, v = 1) { const d = sonBusSK('sfx'); sonRuidoSK(at, dur, { type: 'bandpass', f: 1500, f2: 900, q: .8, vol: .07 * v, vol2: .03 * v, atk: .06, rel: .3, dest: d }); sonRuidoSK(at, dur, { type: 'lowpass', f: 300, brown: true, vol: .08 * v, vol2: .03 * v, atk: .05, rel: .3, dest: d }); cloth(at, Math.min(.8, dur), .6 * v); }
/* LAS BOLAS DE LA CARAVANA que ruedan (el rumor y los botes) y LA DESBANDADA (cada uno por su lado, chillando) */
function sonBolasSK(at, dur, v = 1) { const d = sonBusSK('sfx'); sonRuidoSK(at, dur, { type: 'lowpass', f: 180, brown: true, vol: .1 * v, atk: Math.min(.8, dur * .3), rel: Math.min(.8, dur * .3), dest: d }); sonRuidoSK(at, dur, { type: 'bandpass', f: 900, q: .7, vol: .015 * v, atk: Math.min(.8, dur * .3), rel: Math.min(.8, dur * .3), dest: d });
  for (let t = at + .3, k = 0; t < at + dur - .3; k++) { noiseHit(t, .08, { type: 'lowpass', f: 400, vol: .04 * v * (.5 + hsh(k, 601)), brown: true, dest: d }); t += .35 + .5 * hsh(k, 603); } }
function sonDesbandadaSK(at, dur, v = 1) { const d = sonBusSK('sfx'); sonBolasSK(at, dur, 1.4 * v); for (let k = 0; k < 9; k++) { const h = hsh(k, 621), a = at + dur * .8 * hsh(k, 623), f = 900 + 1100 * h; tone(f, a, .22, .02 * v, 'square', f * (k % 2 ? 1.5 : .6), sonPanSK(d, (h - .5) * 1.6), .01); } }
/* el agua del capítulo 4: burbujas y el timbre de la ventanilla («¡el siguiente!») */
function sonBurbujasSK(at, dur, v = 1, s = 0) { const d = sonBusSK('sfxSala'), n = Math.round(dur * 7); for (let k = 0; k < n; k++) { const h = hsh(k + s * 3, 931), a = at + dur * hsh(k, 933), f = 300 + 700 * h; tone(f, a, .07, .025 * v, 'sine', f * 2.2, d, .004); } }
function sonTimbreSK(at, v = 1) { const d = sonBusSK('sfxSala'); [[1568, 1, 1.4], [3170, .4, .8], [4700, .2, .5]].forEach(([f, a, du]) => tone(f, at, du, .03 * v * a, 'sine', f * .999, d, .001)); }
/* la vaina vacía (dos toques huecos donde no hay nada), escupir arena y la arena que cae de un bolsillo */
function sonVainaSK(at, v = 1) { const d = sonBusSK('sfx'); for (let k = 0; k < 2; k++) { tone(520 - 40 * k, at + k * .18, .1, .05 * v, 'triangle', 420, d, .001); noiseHit(at + k * .18, .03, { type: 'bandpass', f: 1400, q: 3, vol: .06 * v, dest: d }); } }
function sonEscupeSK(at, v = 1) { const d = sonBusSK('sfx'); noiseHit(at, .06, { type: 'bandpass', f: 2200, q: 1.5, vol: .12 * v, dest: d }); tone(700, at, .05, .02 * v, 'square', 400, d, .002); noiseHit(at + .05, .4, { type: 'highpass', f: 4500, vol: .03 * v, atk: .03, dest: d }); }
function sonArenillaSK(at, v = 1, dur = .6) { noiseHit(at, dur, { type: 'highpass', f: 5000, vol: .035 * v, atk: .05, dest: sonBusSK('sfx') }); noiseHit(at + .02, dur * .6, { type: 'bandpass', f: 2600, q: 1, vol: .015 * v, atk: .05, dest: sonBusSK('sfx') }); }
/* los remates de comedia (por el bus de efectos: los silencios de la música no los callan): el acordeón que resopla, el «ta-chán» del acordeón y el gallo de la flauta */
function sonResuelloSK(at, v = 1) { sonAcordeonSK([55, 58], at, .9, v, { cae: -5, fuelle: true, dest: sonBusSK('sfx') }); }
function sonTachanSK(at, v = 1, ns = [55, 62]) { const d = sonBusSK('sfx'); sonAcordeonSK(ns, at, .1, .9 * v, { stac: true, dest: d }); sonAcordeonSK(ns.map(n => n + 7), at + .2, .35, v, { dest: d }); sonDarbukaSK(at + .2, .5 * v, 'dum', d); }
function sonGalloSK(at, v = 1) { const d = sonBusSK('sfx'); sonLataSK(at, .8 * v, 'golpe', d); sonPifanoSK(86, at + .05, .3, v, { cents: -60, temblor: 1, chillido: true, dest: d }); }
/* ===================================================================== LOS TIEMPOS (SON_SK) =====================================================================
   Por escena (SON_SK.SKDUN…), para que lo lean 50_mercado.js y 60_ballena.js. Lo que dibujan D1 y D2 manda: merTiemposSK() y balTiemposSK(), con guarda,
   en la forma {SKDUN: {clave: segundo, …}, …}; las claves que se leen son las de cada escena aquí abajo (de(dX, 'clave', reserva)); lo que falte sale de
   las marcas de 07_dialogos.js. Se calcula al cargar y otra vez al montar el sonido (filmEventsSK), por si D1 o D2 publican tarde. */
function sonTiemposSK(soloMarcas) { const D = SKDUN, V = SKVAR, P = SKPAT, G = SKGAN, N = SKENT, J = SKVIE, B = SKDEN, M = SKMED, Q = SKQUE, Z = SKSAL, F = SKFIN;
  const lee = f => { try { const r = f(); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
  const D1 = !soloMarcas && typeof merTiemposSK === 'function' ? lee(merTiemposSK) : {}, D2 = !soloMarcas && typeof balTiemposSK === 'function' ? lee(balTiemposSK) : {};
  const dD = D1.SKDUN || {}, dV = D1.SKVAR || {}, dP = D1.SKPAT || {}, dG = D1.SKGAN || {}, dN = D1.SKENT || {};
  /* D2 (balTiemposSK) publica en su forma; aquí se traduce a la mía (lo que no traduzco se lee tal cual) */
  const n1 = x => Array.isArray(x) ? x[0] : x, tr = (o, f) => { if (!o) return {}; try { const r = Object.assign({}, o); for (const [k, v] of Object.entries(f(o))) if (v != null) r[k] = v; else delete r[k]; return r; } catch (e) { return {}; } };
  const dJ = tr(D2.SKVIE, o => ({ salta: o.salto, endereza: n1(o.endereza), cola: o.coletazo ?? n1(o.cola), boca: n1(o.boca) }));
  const dB = tr(D2.SKDEN, o => ({ resbala: o.resbala != null ? [o.resbala, o.llega ?? o.resbala + 1] : null, contrae: o.contrae != null ? [o.contrae, o.temblor ?? o.contrae + 2] : null, estornudo: o.achis }));
  const dM = tr(D2.SKMED, o => ({ vieja: o.resoplidos && o.resoplidos[0], abaco: o.abaco != null ? [o.abaco, SKMED.cincuentaE + .1, o.da ?? SKMED.diecisiete + 2.4] : null }));
  const dQ = tr(D2.SKQUE, o => { const g = (o.golpes || []).map(x => x[0]); return { endereza: g.filter(t => t < SKQUE.cruz), endereza2: g.filter(t => t > SKQUE.suspira), cruz: o.clava }; });
  const dZ = tr(D2.SKSAL, o => ({ brilla: null, cierra: o.clac, aterriza: o.almacen, cae: null, caeT: o.cae, masca: o.paraMasticar }));
  const dF = tr(D2.SKFIN, o => ({ creditos: null }));
  const no = x => x == null || (typeof x === 'number' && !isFinite(x)) || (Array.isArray(x) && !x.length), de = (o, k, def) => no(o[k]) ? def : o[k];
  const cada = (t0, t1, p, f = (t, k) => t) => { const o = []; for (let t = t0, k = 0; t < t1 - 1e-6; t += p, k++) o.push(f(t, k)); return o; };
  /* ---------- 1 · ATERRIZAJE ---------- */
  const pl = de(dD, 'pliego', D.pliego), pl3 = Array.isArray(pl) ? pl : [pl, pl + .55, pl + .75];   /* D1 lee «pliego» como número (cae de canto); el bote y el abrirse van en pliegoT */
  const impacto = de(dD, 'impacto', D.cae + .85), rueda = de(dD, 'rueda', [D.rueda, D.espada]), clava = de(dD, 'clava', D.clava + .3), glup = de(dD, 'glup', D.glup + .2);
  /* ---------- 5 · EL MONTAJE: los cortes (manda la marca: D1 corta ahí) y, dentro, los golpes ---------- */
  const combo = { tajo: N.combo + .9, parada: N.combo + 1.7, estocada: N.combo + 2.5, rama: N.combo + 3.1, ...(dN.combo && typeof dN.combo === 'object' ? dN.combo : {}) };
  const asiente1 = de(dN, 'asiente', N.asiente + .5);
  /* ---------- 6 · LA VIEJA ---------- */
  const salta = de(dJ, 'salta', J.salta + .3), caeV = de(dJ, 'cae', J.cae + .2), clonk = de(dJ, 'clonk', J.clonk + .4), traga = de(dJ, 'traga', J.traga + .8);
  /* ---------- 7 · DENTRO ---------- */
  const chu = de(dB, 'estornudo', B.estornudo + 1.0);
  /* ---------- 8 · A MEDIAS ---------- */
  const caen = de(dM, 'caen', { bola1: [M.bola1, M.bola1 + 1.0], bola2: [M.bola2, M.bola2 + .9], carreta: [M.carreta, M.carreta + .8], cartel: [M.cartel, M.cartel + .7], ski: [M.ski, M.ski + 1.6] });
  const asiente2 = de(dM, 'asiente', M.asiente + .4);
  return {
    /* dónde estamos (decide los lechos y el agache): [desde, nombre] */
    lugares: [[0, 'negro'], [SKINT.A, 'intro'], [D.tunel, 'tunel'], [D.cielo, 'cielo'], [D.cae, 'dunas'], [V.mercado, 'mercado'], [V.puesto, 'puesto'], [P.A, 'calavera'], [P.dentro, 'oficina'],
      [G.A, 'puesto'], [N.A, 'tarde'], [N.noche, 'noche'], [J.A, 'amanecer'], [J.salta, 'combate'], [B.A, 'barriga'], [M.A, 'dunas'], [Q.A, 'oasis'], [Z.cae, 'nada'], [Z.almacen, 'almacen'],
      [Z.cae2, 'nada'], [Z.ciudad, 'agua'], [F.A, 'fin']],
    /* LOS SILENCIOS DE COMEDIA: [desde, hasta, cuánto ambiente queda]; la música se calla del todo (los efectos y los remates siguen) */
    mudos: [[glup + .35, D.cuenta - .1, .7], [V.barataE + .05, V.contrato - .1, .8], [P.incluidaE + .05, P.lengua - .1, .8], [G.gangaE + .02, G.impropio - .05, .9],
      [de(dG, 'dobla', G.dobla + .3) + .05, G.garantia - .05, .8], [N.asiente - .05, N.noche2 - .05, .9], [J.silencio, J.vibra, .3], [J.holaE + .05, J.clonk - .02, 1],
      [M.amedias - .05, M.rota, .9], [M.asiente - .05, M.leccion4 - .1, .9]],
    /* agaches especiales (la música que tiene que oírse un poco debajo de la voz): [desde, hasta, nivel] */
    agacheEsp: [[N.cactus, N.combo, .45], [J.clonk, J.boca, .4]],
    grimr: DLG.filter(d => d.who === 'grimr').map(d => d.t),
    SKDUN: { tunel: [D.tunel, D.cielo], cielo: D.cielo, cae: D.cae, impacto, rueda, vueltas: de(dD, 'vueltas', 9), vuela: de(dD, 'vuela', [D.espada, clava - .05]), clava,
      brusca: de(dD, 'brusca', D.brusca + .5), pliego: pl3[0], pliegoT: pl3, mmf: de(dD, 'mmf', null), sacude: de(dD, 'sacude', [D.sacude + .1, D.sacude + .6, D.sacude + 1.1]),
      aleta: [de(dD, 'aleta', D.aleta), glup], acerca: D.acerca, glup, aleja: [de(dD, 'aleja', D.aleja), D.vaina + .4], vaina: de(dD, 'vaina', D.vaina + .6),
      escupe: de(dD, 'escupe', [D.arena + .3, D.arena + .8, D.arena + 1.3]), levanta: de(dD, 'levanta', D.levanta + .2), pasos: de(dD, 'pasos', cada(D.caminan + .2, D.END + 1, .42)),
      bordon: [D.cuentaE + .1, D.levanta + .4], tema: { t0: D.levanta, compas: (V.costillas - D.levanta) / 6 } },
    SKVAR: { costillas: { t0: V.costillas, compas: (V.cartel - V.costillas) / 3 }, cartel: V.cartel, nosefia: de(dV, 'nosefia', V.cartel + 2.2),
      zoco: { t0: V.mercado, compas: (V.puesto - V.mercado) / 9 }, camaleon: de(dV, 'camaleon', [V.camaleon + .4, V.camaleon + 1.2, V.camaleon + 2.0, V.camaleon + 2.8]),
      gotas: de(dV, 'gotas', [V.gotas + .5, V.gotas + .85, V.gotas + 1.2, V.gotas + 1.9]), pasos: cada(V.mercado + .3, V.puesto, .5),
      feria: { t0: V.puesto, compas: (V.muestra - V.puesto) / 8 }, saca: de(dV, 'saca', [V.saca1 + .5, V.saca2 + .5, V.saca3 + .5]), rebusca: de(dV, 'rebusca', [V.rebusca + .2, V.saca - .1]),
      ganga: de(dV, 'ganga', V.saca + .8), esesta: V.esestaE + .15, bolsillos: de(dV, 'bolsillos', [V.bolsillos + .3, V.bolsillos + 1.3]), arenilla: de(dV, 'arenilla', V.bolsillos + 1.8), trato: de(dV, 'trato', null), destellos: de(dV, 'destellos', []), trastos: de(dV, 'trastos', []), raspa: de(dV, 'raspa', null), polvoGanga: de(dV, 'polvoGanga', null), nic: de(dV, 'nic', null), siempre: V.siempre2E + .1 },
    SKPAT: { calavera: P.calavera, dentro: de(dP, 'puerta', P.dentro + .2), tablon: P.tablon, patrona: de(dP, 'bola', P.patrona + .2), ostinato: [P.patrona + 1.2, P.firmo],
      abaco: de(dP, 'abaco', [P.escolta + 3.2]), lengua: de(dP, 'lengua', P.lengua + .2), ami: P.amiE + .05, firma: de(dP, 'firma', [P.firma + .1, P.sello - .15]), sello: de(dP, 'sello', P.sello + .3),
      gotas: de(dP, 'gotas', [P.adelanto + .6, P.adelanto + 1.5, P.adelanto + 2.4]), retira: de(dP, 'retira', null) },
    SKGAN: { feria: { t0: G.puesto, compas: (G.paga - G.puesto) / 2 }, gotas: de(dG, 'gotas', [G.paga + .4, G.paga + 1.0, G.paga + 1.6]), cobra: de(dG, 'cobra', G.paga + 2.1), coge: de(dG, 'coge', G.coge + .5),
      pueblo: G.pueblo, gallo: G.gangaE + .15, alza: [G.alza, de(dG, 'dobla', G.dobla + .3)], dobla: de(dG, 'dobla', G.dobla + .3), recibo: de(dG, 'recibo', G.recibo + .4),
      come: de(dG, 'come', [G.come + .1, G.come + 2.2]), tenia: G.teniaE + .1, nam: de(dG, 'nam', null) },
    SKENT: { caravana: { t0: N.caravana, compas: (N.noche - N.caravana) / 8 }, bolas: [N.caravana, N.noche], noche: N.noche, fuego: [N.noche, N.END], oud: N.noche + .4,
      /* el montaje, tramo a tramo: [desde, hasta, compases, parte, compás de la parte] (EL TEMA DE SKI: A y B), y lo que pasa dentro de cada uno */
      montaje: [[N.montaje, N.quita1, 6, 'A', 0], [N.quita1, N.quita2, 4, 'A', 6], [N.quita2, N.pliego, 4, 'B', 2], [N.pliego, N.brusca, 4, 'B', 6], [N.brusca, N.arrastra, 2, 'A', 2],
        [N.arrastra, N.asiente, 3, 'A', 4], [N.noche2, N.combo, 2, 'B', 6]],
      cactus: de(dN, 'cactus', N.cactus + .8), puas: de(dN, 'puas', N.cactus + 1.35),
      quita: de(dN, 'quita', [N.quita1 + .9, N.quita2 + .9]), vuela: de(dN, 'vuela', [[N.quita1 + .95, N.quita1 + 1.9], [N.quita2 + .95, N.quita2 + 1.9]]), cuenta: de(dN, 'cuenta', [N.uno + .3, N.dos + .3]),
      pliego: de(dN, 'pliego', null), masca: de(dN, 'masca', cada(N.brusca + .3, N.arrastra - .2, .45)),
      arrastra: de(dN, 'arrastra', [N.arrastra + .5, N.arrastra + .6, N.arrastra + 2.6]), asiente: asiente1, combo, dobla: de(dN, 'dobla', N.dobla + .4),
      golpesEpica: [[combo.tajo, .7], [combo.parada, .8], [combo.estocada, .9], [combo.rama, 1]], parones: de(dN, 'parones', []), dedo: de(dN, 'dedo', null), toque: de(dN, 'toque', []), ramaCae: de(dN, 'ramaCae', null) },
    SKVIE: { amanecer: J.amanecer, bolas: [J.amanecer, J.silencio], vibra: [J.vibra, J.aleta], aleta: [de(dJ, 'aleta', J.aleta), J.desbandada + 1], desbandada: de(dJ, 'desbandada', J.desbandada + .2),
      salta, tapa: J.tapa, cae: caeV, ola: de(dJ, 'ola', [J.ola, J.planta]), planta: de(dJ, 'planta', J.planta + .3), ojo: de(dJ, 'ojo', J.ojo + .2), clonk,
      duelo: { t0: J.clonk, compas: (J.boca - J.clonk) / 8 }, endereza: de(dJ, 'endereza', J.endereza + .3), cola: de(dJ, 'cola', J.cola + .6), rueda: de(dJ, 'rueda', J.rueda + .1),
      boca: de(dJ, 'boca', J.boca + .2), traga, golpes: [[caeV, 1], [clonk, .8], [de(dJ, 'cola', J.cola + .6), .7], [traga, 1]], parones: de(dJ, 'parones', []),
      tiembla: de(dJ, 'tiembla', []), cierra: de(dJ, 'cierra', J.traga + .75), hunde: de(dJ, 'hunde', J.traga + 1.15), lomo: de(dJ, 'lomo', null), parpadeo: de(dJ, 'parpadeo', null), levanta: de(dJ, 'levanta', null) },
    SKDEN: { latidos: cada(B.oscuro + .4, B.traga, 1.7), goteras: cada(B.oscuro + .8, B.END - .3, 1.25, (t, k) => t + .6 * hsh(k, 7)), algas: B.algas, cosas: de(dB, 'cosas', [B.cosas + .5, B.cosas + 1.6, B.cosas + 2.8]),
      empunadura: B.empunadura, jugo: de(dB, 'jugo', B.jugo + .3), eter: de(dB, 'eter', { t0: B.eter, dur: 2.4 }), traga: de(dB, 'traga', B.traga + .2), resbala: de(dB, 'resbala', [B.resbala, B.clava]),
      clava: de(dB, 'clava', B.clava + .3), contrae: de(dB, 'contrae', [B.contrae + .2, B.temblor + .1]), chu, inhala: dB.aaa != null ? Math.max(.5, Math.min(2.2, chu - dB.aaa + .5)) : Math.min(2.2, chu - B.temblor - .3), gota: de(dB, 'gota', null), tiembla: de(dB, 'tiembla', []) },
    SKMED: { geiser: de(dM, 'geiser', M.geiser), caen, vieja: de(dM, 'vieja', M.vieja_se_va + .4), levanta: de(dM, 'levanta', M.levanta), fanfarria: M.ganado + .25,
      rota: de(dM, 'rota', M.rota + .3), abaco: de(dM, 'abaco', [M.abaco + .2, M.cincuentaE + .1, M.diecisiete + 2.4]), ostinato: [M.rota + .4, M.toque], toque: de(dM, 'toque', M.toque + .5),
      asiente: asiente2, cierre: M.yaestaE + .2, tiembla: de(dM, 'tiembla', []), hunde: de(dM, 'hunde', M.vieja_se_va + .1), resoplidos: de(dM, 'resoplidos', null), alza: de(dM, 'alza', null), tambor: de(dM, 'tambor', null) },
    SKQUE: { oasis: { t0: Q.oasis, compas: (Q.END - .4 - Q.oasis) / 12 }, endereza: de(dQ, 'endereza', cada(Q.endereza + .3, Q.cruz - .2, .62)), cruz: de(dQ, 'cruz', Q.cruz + .8),
      dobla: de(dQ, 'dobla', Q.dobla + .4), suspira: de(dQ, 'suspira', Q.suspira + .2), endereza2: de(dQ, 'endereza2', [Q.suspira + 1.2, Q.suspira + 1.8]) },
    SKSAL: { brilla: [Z.brilla, Z.cae], masca: cada(Z.brilla + .1, de(dZ, 'masca', Z.cierra), .4), cierra: de(dZ, 'cierra', Z.cierra + .25), cae: [de(dZ, 'caeT', Z.cae), de(dZ, 'aterriza', Z.almacen + .25)],
      aterriza: de(dZ, 'aterriza', Z.almacen + .25), tictac: { t0: Z.almacen + .5, fin: Z.cae2 }, frasco: de(dZ, 'frasco', Z.almacen + .9), caja: de(dZ, 'caja', Z.caja + .1),
      cae2: [de(dZ, 'cae2', Z.cae2), Z.ciudad], ciudad: [Z.ciudad, Z.END], timbre: de(dZ, 'timbre', Z.ciudad + 2.6) },
    SKFIN: { losa: de(dF, 'losa', F.piedra), creditos: { t0: F.creditos, compas: .952 } } }; }
const SON_SK = sonTiemposSK();   /* y otra vez al montar la partitura (filmEventsSK), con todo cargado. OJO: D1 lee de aquí al dibujar (merSonSK), así que las claves que lee guardan su forma */
/* ===================================================================== LAS ESCENAS ===================================================================== */
/* el ostinato seco de la Patrona: pizzicato en sol menor que va y viene (sol · re | re · la), el borde de la darbuka a contratiempo y un oud de vez en cuando */
function sonPatronaOstSK(at_, t0, t1, v = 1) { const p = .62; for (let t = t0, k = 0; t < t1 - .1; k++, t += p) { const kk = k; at_(t, a => sonConBusSK('mus', () => {
  sonPizzSK(kk % 4 < 2 ? (kk % 2 ? 50 : 43) : (kk % 2 ? 45 : 38), a, .9 * v, .25); if (kk % 2) sonDarbukaSK(a, .16 * v, 'ka'); if (kk % 8 === 0) sonOudSK(55, a, .5, .4 * v); })); } }
/* los retumbos que publica D2 ([t, fuerza, dur]): solo los largos (los cortos ya llevan su golpe); un rugido grave, sin ataque, bajo los efectos */
function sonTiemblaSK(at, L, v = 1) { (L || []).forEach(([t, f, d]) => { if (!(d > 0)) return; at(t, a => sonRuidoSK(a, d, { type: 'lowpass', f: 110, f2: 70, brown: true, vol: .18 * f * v, vol2: 0, atk: .12, rel: d * .6, dest: sonBusSK('sfxSala') })); }); }
/* 1 · ATERRIZAJE: el túnel, EL CIELO BLANCO (se abre el desierto: bordón, cuerdas, oud en trémolo, el ney lejos), la caída, el cabezazo, LA CROQUETA (cada
   vuelta, una nota de oud que baja y un golpe de darbuka; ¡ta-chán! al pie), la espada que gira (tres notas que suben) y se clava, Brusca de pie, Pliego de
   canto, LA ALETA (el surco que se acerca, el canto lejos y re y mi♭ que se pisan cada vez más deprisa), ¡GLUP! (y el silencio), la vaina vacía, el bordón
   bajo el diálogo, Pliego escupe arena y EL TEMA DEL DESIERTO hasta Varadero */
function sonDunSK(E, at) { const D = SKDUN, X = SON_SK.SKDUN;
  at(X.tunel[0], a => sonTunelSK(a, X.tunel[1] - X.tunel[0]));
  at(X.cielo, a => { const du = X.cae - X.cielo; sonConBusSK('sala', () => { sonBordonSK([38, 45], a, du + .8, 1, { atk: .4, rel: 1.2 }); sonCuerdasSK([50, 57, 62, 66], a, du, .75, { atk: 1.2, f: 1800, rel: .8 });
    sonOudSK(62, a + .2, 1.6, .85, { trem: 12, desliza: 1 }); sonOudSK(69, a + 1.9, 1.7, .75, { trem: 12, desliza: .5 }); sonCrotalosSK(a + .1, .55); sonSilbaSK(81, a + .6, 2.2, .4); sonSilbaSK(78, a + 2.8, 1.1, .35); }); sonCaeVacioSK(a, du + .3, .9); });
  at(X.cae, a => sonCaeSilbaSK(a, X.impacto - X.cae, 1, -.1));
  at(X.impacto, a => { sonArenaGolpeSK(a, 1.2); sonConBusSK('mus', () => sonLataSK(a, .6, 'grave')); });
  const [r0, r1] = X.rueda, nv = X.vueltas, pv = (r1 - r0) / nv, esc = [69, 67, 66, 63, 62, 57, 55, 54, 51, 50, 45];
  at(r0, a => sonRodarSK(a, r1 - r0, 1, nv));
  for (let k = 0; k < nv; k++) at(r0 + k * pv, a => sonConBusSK('mus', () => { sonOudSK(esc[Math.min(k, esc.length - 1)], a, pv * 1.4, .7); sonDarbukaSK(a, .38, k % 2 ? 'tek' : 'dum'); }));
  at(r1, a => sonConBusSK('mus', () => { sonDarbukaSK(a, .75, 'dum'); [38, 50, 57, 62].forEach((n, i) => sonOudSK(n, a + i * .03, 1.4, .7)); sonCrotalosSK(a + .05, .45, { corto: true }); }));
  const pg = (X.vuela[1] - X.vuela[0]) / 3; at(X.vuela[0], a => sonEspadaGiraSK(a, Math.max(.3, X.vuela[1] - X.vuela[0]), 1, 3));
  [66, 69, 74].forEach((n, k) => at(X.vuela[0] + k * pg, a => sonConBusSK('mus', () => sonOudSK(n, a, .35, .6))));
  at(X.clava, a => { sonClavaArenaSK(a, 1); sonConBusSK('mus', () => { sonOudSK(38, a, 1, .8); sonDarbukaSK(a, .5, 'dum'); }); });
  at(X.brusca, a => { thump(a, .45, 120); sonArenillaSK(a, .6, .4); sonMasticaSK(a + .5, .9, 2); sonMasticaSK(a + .9, .8, 3); });
  const [p0, p1, p2] = X.pliegoT; if (X.mmf != null) at(X.mmf, a => { noiseHit(a, .3, { type: 'lowpass', f: 500, f2: 300, vol: .12, atk: .03, dest: sonBusSK('sfx') }); sonArenillaSK(a, .4, .3); }); at(p0, a => sonCofreSK(a, 1, 'canto')); at(p1, a => sonCofreSK(a, .5, 'golpe')); at(p2, a => sonCofreSK(a, 1, 'abre'));
  X.sacude.forEach(t => at(t, a => { sonArenillaSK(a, .8, .35); cloth(a, .25, .5); }));
  const [al0, gl] = X.aleta;
  at(al0, a => { sonSurcoSK(a, gl - al0, 1); sonBallenaSK(a + .3, 3.4, .55, { bus: 'lejos', f: [52, 88, 46], alto: .7 }); sonConBusSK('sala', () => sonCuerdasSK([38, 39], a, gl - al0, .9, { atk: Math.max(.3, gl - al0 - .3), trem: 8, f: 700, rel: .05 })); });
  { let t = X.acerca, p = .55, k = 0; while (t < gl - .12) { const kk = k; at(t, a => sonConBusSK('mus', () => { sonOudSK(kk % 2 ? 39 : 38, a, .4, .8); if (kk % 2 === 0) sonTimbalSK(38, a, .35 + .03 * kk); })); t += p; p = Math.max(.17, p * .9); k++; } }
  at(gl, a => sonGlupSK(a, 1.1));
  at(X.aleja[0], a => { sonSurcoSK(a, X.aleja[1] - X.aleja[0], .8, { aleja: true }); sonBallenaSK(a + .5, 2.4, .35, { bus: 'lejos', f: [60, 80, 70] }); });
  at(X.vaina, a => sonVainaSK(a, 1));
  at(X.bordon[0], a => sonConBusSK('sala', () => sonBordonSK([38, 45], a, X.bordon[1] - X.bordon[0], .45, { atk: 2, rel: 1.5, f: 320 })));
  X.escupe.forEach((t, k) => at(t, a => sonEscupeSK(a, 1 - .2 * k)));
  at(X.levanta, a => cloth(a, .5, .6));
  sonTocaSK(E, { tema: TEMA_DUNAS_SK, ver: 'dunas', t0: X.tema.t0, compas: X.tema.compas, forma: [['A', 0, 6]], cuerdas: .5, ney: true, hasta: SKVAR.costillas - .02 });
  X.pasos.forEach((t, k) => at(t, a => sonPasoArenaSK(a, .55, k))); }
/* 2 · VARADERO: el tema del desierto llega a su cima con las costillas (B, con cuerdas, palmas y crótalos), el cartel (y «NO SE FÍA»: el acordeón lo firma),
   EL ZOCO (darbuka, palmas y crótalos), el camaleón, las gotas, LA FERIA DE TENAZAS (el acordeón), las tres espadas buenas (redoble de darbuka y su acorde:
   Partecielos brilla, el Lamento llora, la sin nombre pesa), «¿Y la más barata?» (se calla la feria), rebuscar en la olla, GANGA (el acordeón resopla),
   «Porque es esta.» (¡tin!), los bolsillos vacíos (cae arenilla) y «Siempre.» (la feria cierra) */
function sonVarSK(E, at) { const V = SKVAR, X = SON_SK.SKVAR;
  sonTocaSK(E, { tema: TEMA_DUNAS_SK, ver: 'dunas', t0: X.costillas.t0, compas: X.costillas.compas, forma: [['B', 0, 3]], cuerdas: 1, crot: true, palmas: true, hasta: V.cartel - .02 });
  at(X.cartel, a => sonConBusSK('sala', () => { sonOudSK(50, a, 2, .8); sonOudSK(62, a, 2.4, .9, { trem: 12 }); sonCuerdasSK([38, 50, 54, 57], a, 2.2, .8, { atk: .1, f: 1800, rel: 1 }); sonCrotalosSK(a, .6); sonDarbukaSK(a, .8, 'dum'); }));
  at(X.nosefia, a => sonTachanSK(a, .8, [55, 58]));
  sonTocaSK(E, { tema: TEMA_DUNAS_SK, ver: 'zoco', t0: X.zoco.t0, compas: X.zoco.compas, forma: [['B', 0, 8], ['A', 7, 1]], hasta: V.puesto - .03 });
  X.camaleon.forEach((t, k) => at(t, a => sonCamaleonSK(a, 1, k))); X.gotas.forEach((t, k) => at(t, a => sonGotaSK(a, .9, k)));
  X.pasos.forEach((t, k) => at(t, a => sonPasoArenaSK(a, .35, k + 400)));
  sonTocaSK(E, { tema: TEMA_TENAZAS_SK, ver: 'feria', t0: X.feria.t0, compas: X.feria.compas, forma: [['A', 0, 8]], crot: true, hasta: V.muestra - .03 });
  X.saca.forEach((t, k) => { at(t - .9, a => sonConBusSK('mus', () => { for (let j = 0; j < 8; j++) sonDarbukaSK(a + j * .1, .2 + .06 * j, j % 2 ? 'ka' : 'tek'); }));
    at(t, a => { sonSacaEspadaSK(a, 1, k); const b = a + .45; sonConBusSK('mus', () => {
      if (k === 0) { sonAcordeonSK([62, 66, 69, 74], b, 1.4, .9, { fuelle: true }); sonCrotalosSK(b, .7); sonCampanaSK(86, b + .05, .8, sonBusSK('mus')); sonCampanaSK(93, b + .2, .6, sonBusSK('mus')); sonDarbukaSK(b, .8, 'dum'); }
      if (k === 1) { sonAcordeonSK([55, 58, 62], b, 1.6, .7, { cae: -1 }); sonCuerdasSK([43, 50], b, 1.8, .7, { atk: .3, f: 900 }); sonTimbalSK(43, b, .6); }
      if (k === 2) { sonCuernoSK(38, b, 1.6, .7, sonBusSK('mus')); sonTimbalSK(38, b, .9); sonDarbukaSK(b, .6, 'dum'); } }); }); });
  at(X.rebusca[0], a => sonRebuscaSK(a, X.rebusca[1] - X.rebusca[0], 1));
  X.destellos.forEach((t, k) => at(t, a => sonCampanaSK([93, 86, 81][k % 3], a, .25, sonBusSK('sfx'))));
  X.trastos.forEach((t, k) => at(t, a => { sonImpactoSK(a, 'rota', .35, k + 50); sonEspadaSK(a + .05, .25, k + 50); }));
  if (X.raspa != null) at(X.raspa, a => sonRuidoSK(a, .5, { type: 'bandpass', f: 2200, f2: 1400, q: 1.5, vol: .05, vol2: .02, atk: .02, rel: .1, dest: sonBusSK('sfx') }));
  if (X.polvoGanga != null) at(X.polvoGanga, a => sonArenillaSK(a, .6, .5));
  if (X.nic != null) at(X.nic, a => sonEspadaSK(a, .2, 33));
  if (X.trato != null) at(X.trato, a => { cloth(a, .25, .5); sonCrotalosSK(a + .1, .3, { corto: true }); });
  at(X.ganga, a => { sonResuelloSK(a, 1); sonDoblaSK(a + .7, .35, 5); });
  at(X.esesta, a => sonDarbukaSK(a + .2, .7, 'sak', sonBusSK('sfx')));   /* la campanilla de feria la pone el bocadillo de Tenazas al acabar (timbre «carton»): aquí solo el golpe seco, después */
  X.bolsillos.forEach(t => at(t, a => cloth(a, .4, .7))); at(X.arenilla, a => sonArenillaSK(a, 1, .7));
  sonTocaSK(E, { tema: TEMA_TENAZAS_SK, ver: 'feria', t0: X.siempre, compas: .85, forma: [['A', 6, 2]], hasta: SKPAT.calavera }); }
/* 3 · LA PATRONA: la calavera por fuera (el aire en las cuencas, el bordón y el oud grave), los pasos huecos en el hueso, EL TABLÓN (cuerdas que rozan, la
   ballena lejos y un timbal), la Patrona llega con su bola, su ostinato seco (pizzicato, borde de darbuka), el ábaco, «Va incluida.» (silencio y la ballena
   lejos), la lengua de Pliego, «Me tiene a mí.» (un acorde tierno de oud), la firma, ¡EL SELLO! y las tres gotas (y ni una más: dos cuentas del ábaco) */
function sonPatSK(E, at) { const P = SKPAT, X = SON_SK.SKPAT;
  at(X.calavera, a => sonConBusSK('sala', () => { sonBordonSK([38, 45], a, P.dentro - P.calavera + .5, .8); [[50, 0, 1.4], [51, 1.4, .4], [50, 1.8, 1.6]].forEach(([n, dt, du]) => sonOudSK(n, a + .3 + dt, du + .3, .7, { trem: du > 1 ? 9 : 0 })); }));
  at(X.dentro, a => { creak(a, .6); const d = sonBusSK('sfxSala'); for (let k = 0; k < 4; k++) { tone(190 + 20 * (k % 2), a + .4 + k * .38, .08, .05, 'triangle', 150, d, .002); noiseHit(a + .4 + k * .38, .03, { type: 'bandpass', f: 1300, q: 2, vol: .04, dest: d }); } });
  at(X.tablon, a => { sonConBusSK('sala', () => { sonCuerdasSK([38, 39, 45], a, 3.6, .6, { atk: 1, f: 800, trem: 6 }); sonTimbalSK(38, a + 2.6, .5); }); sonBallenaSK(a + .8, 3, .5, { bus: 'lejos', f: [50, 75, 40] }); });
  at(X.patrona, a => { sonBolasSK(a, 1.4, .7); thump(a + 1.3, .5, 90); });
  sonPatronaOstSK(at, X.ostinato[0], X.ostinato[1], 1);
  X.abaco.forEach((t, k) => at(t, a => sonAbacoSK(a, 1, 6, k)));
  at(P.incluidaE + .05, a => sonBallenaSK(a, 1.4, .4, { bus: 'lejos', f: [44, 62, 38] }));
  at(X.lengua, a => sonLenguaSK(a, 1, 1));
  at(X.ami, a => sonConBusSK('sala', () => [50, 55, 58, 62].forEach((n, i) => sonOudSK(n, a + i * .07, 1.6, .55))));
  at(X.firma[0], a => sonFirmaSK(a, Math.max(.5, X.firma[1] - X.firma[0]), 1, 3)); at(X.sello, a => sonSelloSK(a, 1));
  X.gotas.forEach((t, k) => at(t, a => sonGotaSK(a, 1, k + 10))); if (X.retira != null) at(X.retira, a => cloth(a, .35, .5)); at(X.gotas[X.gotas.length - 1] + .8, a => sonAbacoSK(a, .7, 2, 9)); }
/* 4 · LA ESPADA BARATA: la feria (dos compases), las tres gotas y la pinza que cobra, coger a Ganga, GRÍMR Y LAS ESPADAS DE SU PUEBLO (el lur, voces graves y
   un tambor de marco en cada nombre), «Ganga.» (silencio y el gallo de la flauta barata), ALZARLA AL SOL (crece todo… y se dobla: el trombón que se cae),
   el papelito, Brusca se lo come y «Tenía.» (¡ta-chán!) */
function sonGanSK(E, at) { const G = SKGAN, X = SON_SK.SKGAN;
  sonTocaSK(E, { tema: TEMA_TENAZAS_SK, ver: 'feria', t0: X.feria.t0, compas: X.feria.compas, forma: [['A', 4, 2]], crot: true, hasta: G.paga });
  X.gotas.forEach((t, k) => at(t, a => sonGotaSK(a, 1, k + 20))); at(X.cobra, a => sonPinzaSK(a, .8));
  at(X.coge, a => { cloth(a, .3, .5); creak(a + .1, .5); });
  const L = DLG.find(d => d.who === 'grimr' && /Hjalta/.test(d.txt));
  if (L) { const r = L.tw ? L.txt.length / L.tw : 10, fin = G.puebloE, nombres = ['Hjalta', 'Mordedora', 'Sed de'].map(w => L.t + Math.max(0, L.txt.indexOf(w)) / r);
    at(L.t - .3, a => sonConBusSK('sala', () => { sonCuernoSK(38, a, fin - L.t, .8); sonCoroSK([38, 45], a, fin - L.t, .7, { voc: 'mm', atk: 1.2 }); }));
    nombres.forEach((t, k) => at(t, a => sonConBusSK('sala', () => { sonMarcoSK(a, .9); sonChienSK(a, .5, .25); if (k === 2) sonCuernoSK(45, a, 1.5, .6); }))); }
  at(X.gallo, a => sonGalloSK(a, 1));
  const [a0, a1] = X.alza, du = Math.max(.8, a1 - a0);
  at(a0, a => sonConBusSK('epica', () => { sonCoroSK([50, 57, 62, 66], a, du, .9, { voc: 'oo', a: 'aa', atk: du * .8, crece: 1, rel: .15 }); sonCuerdasSK([38, 50, 62, 66, 69], a, du, 1, { atk: du * .7, f: 2600, rel: .15 });
    sonMetalesSK([50, 57, 62], a + du * .45, du * .55, .9, { atk: du * .4, brillo: 2600 }); sonRedobleSK(a + du * .5, du * .5, .1, .9); }));
  at(a0 + .4, a => { sonRuidoSK(a, du - .4, { type: 'bandpass', f: 600, f2: 900, q: .6, vol: .02, vol2: .06, atk: 1, rel: .5, dest: sonBusSK('sfx') }); sonCrotalosSK(a + du * .6, .5, { dest: sonBusSK('sfx') }); });
  at(X.dobla, a => { sonDoblaSK(a, 1); sonMetalesSK([45], a + .25, 1.1, .9, { smear: -5, brillo: 1500, dest: sonBusSK('sfx') }); });
  at(X.recibo, a => paperFlip(a, .8)); at(X.come[0], a => sonComePapelSK(a, Math.max(.8, X.come[1] - X.come[0]), 1));
  at(X.tenia + .35, a => sonTachanSK(a, .9, [55, 58]));   /* tras la campanilla del bocadillo */ if (X.nam != null) at(X.nam, a => sonMasticaSK(a, 1, 80)); }
/* 5 · ENTRENAR A GOLPES: LA CARAVANA al sol bajo (el tema del desierto, B, con cuerdas y crótalos; las bolas que ruedan), la noche (la hoguera, los grillos y el
   oud solo), las lecciones en seco y EL MONTAJE: EL TEMA DE SKI BARATO, tramo a tramo (cada corte, más afinado: sonAfinaSK), el cactus y sus púas, la pinza
   que quita la espada (vuela y se clava; uno… dos), Pliego de rival (la tapa y la parada, a tiempo), Brusca mastica (solo la lata), el arrastre, EL TAMBOR
   DE AGUIJÓN (todo calla), la noche que sube (redoble) y EL COMBO: la épica del desierto, tajo, parada, estocada y LA RAMA (el acorde entero); «...¿Has
   visto eso?» y la hoja que se dobla */
function sonEntSK(E, at) { const N = SKENT, X = SON_SK.SKENT;
  sonTocaSK(E, { tema: TEMA_DUNAS_SK, ver: 'dunas', t0: X.caravana.t0, compas: X.caravana.compas, forma: [['B', 0, 8]], cuerdas: .8, crot: true, hasta: N.noche - .05 });
  at(X.bolas[0], a => sonBolasSK(a, X.bolas[1] - X.bolas[0], .8)); sonPasosArenaSK(at, N.sale, N.noche - .3, .5, .4, 300);
  sonFuegoSK(at, X.fuego[0], X.fuego[1], 1);
  [[62, 0, 1], [63, 1, .4], [66, 1.4, .8], [67, 2.2, .5], [69, 2.7, .8]].forEach(([n, dt, du]) => at(X.oud + dt, a => sonConBusSK('sala', () => sonOudSK(n, a, du + .4, .7, { trem: du > .7 ? 10 : 0, desliza: .5 }))));   /* acaba antes de «Lección uno» */
  /* el montaje: el tema barato, tramo a tramo */
  at(N.montaje - .02, a => sonConBusSK('mus', () => { sonLataSK(a, .9, 'golpe'); sonLataSK(a + .18, .6, 'tic'); }));
  X.montaje.forEach(([t0, t1, n, parte, k0], i) => sonTocaSK(E, { ver: 'barata', tema: TEMA_SK, t0, compas: (t1 - t0) / n, forma: [[parte, k0, n]], afina: sonAfinaSK, soloLata: i === 4, hasta: t1 - .03 }));
  const ult = X.montaje[X.montaje.length - 1]; at(ult[0], a => sonConBusSK('epica', () => sonRedobleSK(a, ult[1] - ult[0] - .05, .1, 1)));
  at(X.cactus, a => sonCactusSK(a, 1)); at(X.puas, a => sonPuasSK(a, 1));
  X.quita.forEach((t, i) => { at(t, a => { sonPinzaSK(a, 1); sonEspadaSK(a + .01, .5, 60 + i); }); const [v0, v1] = X.vuela[i] || [t + .05, t + 1];
    at(v0, a => sonEspadaGiraSK(a, Math.max(.3, v1 - v0), .9, 2)); at(v1, a => sonClavaArenaSK(a, .6)); sonPasosArenaSK(at, v1 + .15, v1 + 1.2, .2, .6, 500 + i * 9); });
  X.cuenta.forEach((t, i) => { for (let j = 0; j <= i; j++) at(t + j * .2, a => sonPinzaSK(a, .4)); at(t + .05, a => sonConBusSK('mus', () => sonCrotalosSK(a, .3, { s: 70 + i }))); });
  { const [t0, t1] = [N.pliego, N.brusca], B = (t1 - t0) / 4, P0 = X.pliego || [1, 2, 3, 4, 5, 6, 7].map(j => [t0 + j * B / 2, j % 2 ? 'tapa' : 'parada']);
    /* D1 publica solo los instantes (Pliego muerde): la tapa y, enseguida, la parada de SKI */
    const P = P0.flatMap(x => Array.isArray(x) ? [x] : [[x, 'tapa'], [x + .1, 'parada']]);
    P.forEach(([t, ti]) => at(t, a => { if (ti === 'tapa') sonCofreSK(a, .7, 'golpe'); else { sonEspadaSK(a, .55, (t * 13) | 0); thump(a, .3, 160); } })); }
  X.masca.forEach((t, k) => at(t, a => sonMasticaSK(a, 1, k + 70)));
  { const [tq, d0, d1] = X.arrastra; at(tq, a => { sonPinzaSK(a, 1); sonEspadaSK(a, .6, 66); }); at(d0, a => sonArrastreSK(a, Math.max(.4, d1 - d0), 1)); }
  at(X.asiente, a => sonTamborAguijonSK(a, 1));
  [].concat(X.toque).forEach(t => at(t, a => sonTamborAguijonSK(a, .75)));   /* el tambor de Aguijón también en sus toques de pinza (D1: SKENT.toque) */
  const C = X.combo; sonTocaSK(E, { ver: 'epicaDunas', tema: TEMA_SK, t0: N.combo, compas: Math.max(.9, (C.rama - N.combo) / 2), forma: [['A', 0, 2]], hasta: C.rama - .02 });
  at(C.tajo, a => { whoosh(a - .12, .2, .7, 600, 3200); sonCactusSK(a, .6); }); at(C.parada, a => { whoosh(a - .08, .12, .5, 700, 2200); sonEspadaSK(a, .9, 71); });
  at(C.estocada, a => { whoosh(a - .1, .14, .7, 900, 3400); sonCactusSK(a, .5); }); at(C.rama, a => sonRamaSK(a, 1.2)); if (X.ramaCae != null) at(X.ramaCae, a => { thump(a, .7, 90); sonArenillaSK(a, .6, .5); }); if (X.dedo != null) at(X.dedo, a => sonCrotalosSK(a, .25, { corto: true, s: 9 }));
  at(C.rama, a => sonConBusSK('epica', () => { sonCuerdasSK([38, 50, 54, 57, 62], a, 3.2, 1.2, { atk: .03, f: 2400, rel: 1.6 }); sonCoroSK([50, 54, 57, 62], a, 3, .9, { voc: 'aa', atk: .05, rel: 1.4 });
    sonMetalesSK([50, 54, 57, 62], a, 1.6, 1, { brillo: 2800 }); sonOudSK(74, a, 2.4, .8, { trem: 13 }); sonTamborSK(a, 1.2); sonTimbalSK(38, a, 1.1); sonPlatoSK(a, 1, 3); sonDarbukaSK(a, .9, 'dum'); sonCrotalosSK(a + .1, .6); }));
  at(N.mira + .2, a => sonConBusSK('sala', () => { sonBrilloEterSK(a, .3, sonBusSK('sala')); sonCuerdasSK([62, 66, 69], a, 3.4, .45, { atk: 1, f: 2000, rel: 1.2 }); }));
  at(X.dobla, a => { sonDoblaSK(a, .9, 2); sonMetalesSK([45], a + .25, .9, .7, { smear: -4, brillo: 1500, dest: sonBusSK('sfx') }); });
  sonParonesSK(at, X.parones); }
/* 6 · LA VIEJA: el amanecer (cuerdas frías y el ney lejos, las bolas), EL SILENCIO, la arena que vibra, LA ALETA (el surco, el canto y re–mi♭ cada vez más
   deprisa), la desbandada, EL SALTO (el canto entero, el coro grave, los timbales), el sol tapado, ¡BUM!, la ola de arena, SKI se planta (la flauta barata,
   otra vez desafinada), EL OJO, «...Hola.» (silencio), ¡CLONK! y EL DUELO (el tema de SKI en hijaz), enderezar, la cola, rodar, LA BOCA y LA TRAGADA */
function sonVieSK(E, at) { const J = SKVIE, X = SON_SK.SKVIE;
  at(X.amanecer, a => sonConBusSK('sala', () => { sonCuerdasSK([62, 66, 69, 74], a, J.silencio - J.amanecer, .55, { atk: 2, f: 2200, rel: .6 }); [[81, .8, 1.6], [78, 2.6, .8], [76, 3.4, 1.6]].forEach(([n, dt, du]) => sonSilbaSK(n, a + dt, du, .4)); }));
  at(X.bolas[0], a => sonBolasSK(a, X.bolas[1] - X.bolas[0], .6));
  at(X.vibra[0], a => { const du = X.vibra[1] - X.vibra[0] + .6, d = sonBusSK('sfxSala'); tone(32, a, du, .3, 'sine', 38, d, du * .7); sonRuidoSK(a, du, { type: 'highpass', f: 3800, vol: .002, vol2: .05, atk: du * .8, rel: .2, dest: d }); for (let k = 0; k < du * 6; k++) noiseHit(a + k / 6, .05, { type: 'bandpass', f: 2600, q: 3, vol: .012 * k / (du * 6), dest: d }); });
  const [al0, al1] = X.aleta;
  at(al0, a => { sonSurcoSK(a, al1 - al0, 1.3); sonBallenaSK(a + .2, 3.6, .9, { f: [44, 96, 52], alto: 1, pico: .5 }); sonConBusSK('sala', () => sonCuerdasSK([38, 39], a, X.salta - al0, 1, { atk: X.salta - al0 - .4, trem: 9, f: 800, rel: .05 })); });
  { let t = al0 + .4, p = .6, k = 0; while (t < X.salta - .1) { const kk = k; at(t, a => sonConBusSK('mus', () => { sonOudSK(kk % 2 ? 39 : 38, a, .4, .9); sonTimbalSK(kk % 2 ? 39 : 38, a, .4 + .025 * kk); if (kk % 4 === 0) sonDarbukaSK(a, .5, 'dum'); })); t += p; p = Math.max(.15, p * .92); k++; } }
  at(X.desbandada, a => sonDesbandadaSK(a, 3, 1));
  at(X.salta, a => { sonOlaArenaSK(Math.max(0, a - .2), 1.6, .9); sonBallenaSK(a, 3.4, 1.3, { f: [48, 110, 55], pico: .35, ronco: .6, alto: 1 }); const dt = X.cae - X.salta;
    sonConBusSK('epica', () => { sonTamborSK(a, 1.3); sonPlatoSK(a, 1, 2.5); sonCoroSK([38, 45, 50, 54], a, dt, 1.1, { voc: 'oo', a: 'aa', atk: .5, rel: .3 }); sonCuerdasSK([26, 38, 45], a, dt, 1, { atk: .3, f: 900, rel: .2 }); });
    for (let k = 0; k * .11 < dt - .15; k++) sonConBusSK('epica', () => sonTimbalSK(k % 2 ? 45 : 38, a + k * .11, .3 + .5 * k * .11 / dt)); });
  at(X.tapa, a => { sonConBusSK('epica', () => sonCuerdasSK([62, 69, 74], a, X.cae - X.tapa, .6, { atk: .8, f: 2500, rel: .1 })); noiseHit(a, 1.5, { type: 'lowpass', f: 300, brown: true, vol: .15, atk: .6, dest: sonBusSK('sfxSala') }); });
  at(X.cae, a => { thump(a, 1.6, 45); sonImpactoSK(a, 'bola', 1.4); sonConBusSK('epica', () => { sonTamborSK(a, 1.5); sonTimbalSK(38, a, 1.3); sonPlatoSK(a, 1.2, 3); sonMetalesSK([38, 45, 50], a, 1.2, 1.1, { sfz: true }); }); });
  at(X.ola[0], a => { sonOlaArenaSK(a, X.ola[1] - X.ola[0], 1); cloth(a + .8, .8, .8); sonDesbandadaSK(a + .4, 1.8, .5); });
  at(X.planta, a => sonConBusSK('mus', () => { sonLataSK(a, .9, 'grave'); [[62, 0, .45, -35], [69, .45, .3, 25], [71, .75, .7, -50]].forEach(([n, dt, du, c]) => sonPifanoSK(n + 12, a + dt, du, .9, { cents: c, temblor: .6 })); sonDarbukaSK(a + .75, .6, 'dum'); }));
  at(X.ojo, a => { sonOjoSK(a, 1, 1.3); sonBallenaSK(a + .3, 1, .5, { f: [41, 52, 38] }); });   /* acaba antes de «...Hola.» */
  at(X.clonk, a => { sonClonkSK(a, 1.1); sonDoblaSK(a + .5, .8, 4); });
  sonTocaSK(E, { tema: TEMA_DUNAS_SK, ver: 'duelo', t0: X.duelo.t0, compas: X.duelo.compas, forma: [['S', 0, 8]], hasta: X.boca - .05 });
  at(X.endereza, a => sonEnderezaSK(a, 1)); at(X.cola, a => sonColaSK(a, 1.1));
  at(X.rueda, a => { whoosh(a, .3, .6, 500, 2000); sonRodarSK(a + .3, 1, .8, 2); cloth(a + 1.3, .3, .6); });
  at(X.boca, a => { sonRuidoSK(a, J.traga - J.boca + .8, { type: 'lowpass', f: 250, f2: 700, brown: true, vol: .05, vol2: .25, atk: 1.5, rel: .2, dest: sonBusSK('sfxSala') }); sonBallenaSK(a + .3, 2.2, .7, { f: [36, 44, 34], ronco: .3 });
    sonConBusSK('epica', () => sonCoroSK([38, 39, 45], a, J.traga - J.boca + .6, .9, { voc: 'oo', atk: 1.2, rel: .2 })); });
  at(X.traga, a => { sonTragaSK(a, 1.3, 1.8); sonConBusSK('epica', () => { sonTimbalSK(38, a, 1.2); sonMetalesSK([38, 45], a + .1, 1.4, 1, { smear: -6, brillo: 1300 }); }); });
  at(J.nosueltesE + .3, a => tone(34, a, 2, .25, 'sine', 30, sonBusSK('sfxSala'), .3));
  at(X.cierra, a => { thump(a, 1.1, 55); noiseHit(a, .25, { type: 'lowpass', f: 400, brown: true, vol: .3, dest: sonBusSK('sfxSala') }); });
  at(X.hunde, a => sonOlaArenaSK(a, 2.2, .7));
  if (X.lomo != null) at(X.lomo, a => sonArenillaSK(a, .7, 1.2));
  if (X.levanta != null) at(X.levanta, a => cloth(a, .4, .6));
  sonTiemblaSK(at, X.tiembla);
  sonParonesSK(at, X.parones); }
/* 7 · DENTRO DE LA BALLENA: la oscuridad (bordón grave, el latido lento, el goteo con eco), LAS ALGAS (un brillo que tiembla), lo tragado, LA EMPUÑADURA (la
   cabeza del tema de SKI en menor, en el oud, despacio), el jugo, EL ÉTER (la mano derecha), la tragada desde dentro, resbalar, LA CAMPANILLA, la tensión
   que sube, las contracciones y EL ESTORNUDO */
function sonDenSK(E, at) { const B = SKDEN, X = SON_SK.SKDEN;
  at(B.oscuro, a => sonConBusSK('cueva', () => { sonBordonSK([26, 33], a, B.traga - B.oscuro, .9, { f: 260, atk: 2.5, rel: 2 }); sonCoroSK([38, 45], a + 2, B.traga - B.oscuro - 2, .45, { voc: 'mm', atk: 3, rel: 1.5 }); }));
  X.latidos.forEach(t => at(t, a => sonLatidoBallenaSK(a, .8))); X.goteras.forEach((t, k) => at(t, a => sonGoteraSK(a, .9, k)));
  at(X.algas, a => { sonBrillaSK(a, 3, .8); sonConBusSK('cueva', () => sonCuerdasSK([74, 81, 86], a, 8, .3, { atk: 2, f: 3000, trem: 4, rel: 2 })); });
  X.cosas.forEach((t, k) => at(t, a => { const d = sonBusSK('cuevaFx'); if (k === 0) { tone(300, a, .4, .06, 'triangle', 280, d, .002); tone(610, a, .25, .02, 'sine', null, d, .002); } else if (k === 1) creak(a, .8); else { noiseHit(a, .06, { type: 'bandpass', f: 900, q: 1.5, vol: .1, dest: d }); tone(260, a, .15, .05, 'triangle', 200, d, .001); } }));
  at(X.empunadura, a => sonConBusSK('cueva', () => { const e = .34; [[62, 0, 3], [69, 3, 2], [70, 5, 1], [72, 6, 3]].forEach(([n, p, d]) => sonOudSK(n - 12, a + p * e, d * e + .3, .75, { trem: d >= 3 ? 9 : 0, desliza: p === 0 ? .6 : 0 }));
    sonCuerdasSK([38, 50, 53, 57], a, 8 * e, .5, { atk: 1.2, f: 1100, rel: .6 }); }));   /* solo la cabeza: acaba antes de «...Era una buena espada.» */
  at(X.jugo, a => sonJugoSK(a, 1.4, 1)); at(X.eter.t0, a => sonEterSK(a, X.eter.dur, 1));
  at(X.traga, a => { sonTragaSK(a, .8, 2); sonRuidoSK(a, 2, { type: 'lowpass', f: 160, brown: true, vol: .3, vol2: .1, atk: .3, rel: 1, dest: sonBusSK('cuevaFx') }); });
  at(X.resbala[0], a => sonResbalaSK(a, Math.max(.5, X.resbala[1] - X.resbala[0]), 1));
  at(X.traga, a => sonConBusSK('sala', () => sonCuerdasSK([38, 39, 50], a, X.contrae[0] - X.traga, .9, { atk: 1.5, trem: 9, f: 1000, rel: .3 })));
  at(X.clava, a => sonCampanillaSK(a, 1));
  X.contrae.forEach((t, k) => at(t, a => { sonRuidoSK(a, 1.6, { type: 'lowpass', f: 200, f2: 500, brown: true, vol: .15 + .1 * k, vol2: .05, atk: .6, rel: .8, dest: sonBusSK('cuevaFx') }); thump(a + .6, .8 + .3 * k, 50); }));
  { const c0 = X.contrae[0], du = X.chu - c0; at(c0, a => sonConBusSK('epica', () => { sonCoroSK([38, 45, 50], a, du, .8, { voc: 'oo', a: 'aa', atk: du * .9, crece: 1, rel: .1 }); sonRedobleSK(a + du * .4, du * .6, .1, 1); }));
    for (let k = 0; k * .14 < du - .1; k++) at(c0 + k * .14, a => sonConBusSK('epica', () => sonTimbalSK(38, a, .2 + .6 * k * .14 / du))); }
  at(X.chu, a => sonEstornudoSK(a, X.inhala, 1.2));
  if (X.gota != null) at(X.gota, a => sonGotaSK(a, 1, 55));
  sonTiemblaSK(at, X.tiembla, .8); }
/* 8 · A MEDIAS: EL GÉISER, lo que cae del cielo por orden (cada golpe con su nota: bola entera, bola rota, carreta, cartel y SKI), la Vieja que se va ofendida
   (resoplido, canto y una tuba muy digna que baja), «¡He ganado!» (una fanfarria que «A medias» corta en seco), los cántaros rotos, el ábaco y el ostinato de la
   Patrona, la pinza en la mano, EL TAMBOR DE AGUIJÓN y una cadencia de oud */
function sonMedSK(E, at) { const M = SKMED, X = SON_SK.SKMED;
  const C = X.caen, orden = ['bola1', 'bola2', 'carreta', 'cartel', 'ski'], tipo = { bola1: 'bola', bola2: 'rota', carreta: 'carreta', cartel: 'cartel', ski: 'ski' }, nota = { bola1: 38, bola2: 45, carreta: 50, cartel: 57, ski: 62 };
  at(X.geiser, a => { sonGeiserSK(a, Math.max(2, (C.bola1 ? C.bola1[0] : X.geiser + 3.6) - X.geiser + 1.5), 1.1); sonConBusSK('epica', () => { sonTamborSK(a, 1.2); sonPlatoSK(a, 1, 2.5); sonMetalesSK([50, 57, 62], a, .6, .9, { sfz: true }); }); });
  orden.forEach((k, i) => { const L = C[k]; if (!L) return; const [t0, t1] = L; at(t0, a => sonCaeSilbaSK(a, Math.max(.3, t1 - t0), .9, [-.4, .3, -.1, .5, 0][i]));
    at(t1, a => { sonImpactoSK(a, tipo[k], 1, i); sonConBusSK('mus', () => { sonOudSK(nota[k], a, .8, .8); sonDarbukaSK(a, .6, k === 'ski' ? 'dum' : ['dum', 'tek', 'ka', 'tek'][i % 4]); if (k === 'ski') sonLataSK(a + .15, .8, 'golpe'); }); }); });
  const R = X.resoplidos || [X.vieja]; R.forEach((t, k) => at(t, a => sonResoplidoSK(a, 1 - .25 * k, 1.5 - .4 * k))); at(R[0] + 1.2, a => sonBallenaSK(a, 2.5, .7, { f: [80, 95, 40], ronco: .4 }));
  at(X.hunde, a => sonOlaArenaSK(a, 3, .6));
  if (X.alza != null) at(X.alza, a => cloth(a, .3, .5));
  sonTiemblaSK(at, X.tiembla, .7);
  [50, 48, 46, 45, 43, 42, 39, 38].forEach((n, i) => at(R[0] + .8 + i * .42, a => sonConBusSK('mus', () => { sonTubaSK(n, a, i === 7 ? 1.2 : .38, 1.1); if (i === 0 || i === 7) sonDarbukaSK(a, .5, 'dum'); })));
  at(X.levanta, a => cloth(a, .5, .6));
  at(X.fanfarria, a => sonConBusSK('mus', () => { sonMetalesSK([62, 66, 69], a, .25, .8, { sfz: true }); sonMetalesSK([62, 66, 69, 74], a + .3, 1.2, .9); sonLataSK(a, .7, 'grave'); sonTimbalSK(50, a + .3, .6); }));
  at(X.rota, a => { const d = sonBusSK('sfx'); for (let k = 0; k < 5; k++) tone(2400 + 1800 * hsh(k, 77), a + k * .23, .1, .012, 'sine', null, d, .001); });
  X.abaco.forEach((t, k) => at(t, a => sonAbacoSK(a, 1, 6, k + 30)));
  sonPatronaOstSK(at, X.ostinato[0], X.ostinato[1], .9);
  at(X.toque, a => { sonPinzaSK(a, 1); sonEspadaSK(a + .01, .3, 99); });
  const TB = X.tambor || { asiente: X.asiente }; at(TB.asiente ?? X.asiente, a => sonTamborAguijonSK(a, 1)); if (TB.toque != null) at(TB.toque, a => sonTamborAguijonSK(a, .75));   /* D2: el tambor en el cuadro 2 de asiente y de toque */
  at(X.cierre, a => sonConBusSK('sala', () => { [[67, 0, .5], [66, .5, .25], [63, .75, .5], [66, 1.25, .25], [62, 1.5, 1.6]].forEach(([n, dt, du]) => sonOudSK(n, a + dt, du + .3, .8, { trem: du > 1 ? 10 : 0 })); sonDarbukaSK(a + 1.5, .5, 'dum');   /* el primer golpe es el tambor del bocadillo de Aguijón */ sonCrotalosSK(a + 1.5, .4); sonBordonSK([38, 45], a, 2, .5, { atk: .3, rel: .8 }); })); }
/* 9 · LO QUE QUEDA: el oasis al atardecer (el tema de SKI en la armonía íntima: silbido, oud en arpegio y cuerdas; sin melodía bajo las voces), enderezar
   sobre la piedra (toques con cuidado), la empuñadura en la arena, la hoja que se dobla otra vez, el suspiro y dos toques */
function sonQueSK(E, at) { const Q = SKQUE, X = SON_SK.SKQUE;
  sonTocaSK(E, { ver: 'oasis', tema: TEMA_SK, t0: X.oasis.t0, compas: X.oasis.compas, forma: [['I', 0, 8], ['I', 4, 4]], mel: b => b < 4 || b >= 10, hasta: Q.END - .05 });
  X.endereza.forEach((t, k) => at(t, a => { sonEspadaSK(a, .3, k + 120); noiseHit(a, .04, { type: 'bandpass', f: 1100, q: 2, vol: .06, dest: sonBusSK('sfx') }); }));
  at(X.cruz, a => { thump(a, .3, 140); sonArenillaSK(a + .05, .6, .5); });
  at(X.dobla, a => sonDoblaSK(a, .55, 7)); at(X.suspira, a => noiseHit(a, .9, { type: 'bandpass', f: 700, f2: 400, q: .8, vol: .05, atk: .3, dest: sonBusSK('sfx') }));
  X.endereza2.forEach((t, k) => at(t, a => { sonEspadaSK(a, .3, k + 140); noiseHit(a, .04, { type: 'bandpass', f: 1100, q: 2, vol: .06, dest: sonBusSK('sfx') }); })); }
/* 10 · EL SIGUIENTE SALTO: el suelo que brilla (Brusca masca… y deja de mascar), Pliego se cierra de golpe, la caída, EL ALMACÉN (el reloj, el frasco nuevo
   «Mano dcha.» y, en la caja «Índice dcho.», dos púas de la caja de música, en menor), otra caída y LA CIUDAD HUNDIDA (el capítulo 4: burbujas, un vals
   ahogado de tuba y campanitas, y el timbre de la ventanilla) */
function sonSalSK(E, at) { const Z = SKSAL, X = SON_SK.SKSAL;
  at(X.brilla[0], a => sonBrillaSK(a, X.brilla[1] - X.brilla[0] + .5, 1)); X.masca.forEach((t, k) => at(t, a => sonMasticaSK(a, .8, k + 90))); at(X.cierra, a => sonCofreSK(a, 1.1, 'golpe'));
  at(X.cae[0], a => sonTunelSK(a, Math.max(.6, X.cae[1] - X.cae[0]))); at(X.aterriza, a => sonAterrizaSK(a, 1));
  sonTictacSK(at, X.tictac.t0, X.tictac.fin, 1, 1); at(X.frasco, a => sonFrascoSK(a, 1));
  at(X.caja, a => { sonCajitaSK(86, a, .7, -30); sonCajitaSK(81, a + .45, .6, 20); sonConBusSK('sala', () => sonCuerdasSK([38, 39], a, 1.3, .4, { atk: .3, f: 700 })); });
  at(X.cae2[0], a => sonCaeVacioSK(a, X.cae2[1] - X.cae2[0] + .3));
  at(X.ciudad[0], a => { sonBurbujasSK(a, X.ciudad[1] - X.ciudad[0], 1); sonRuidoSK(a, X.ciudad[1] - X.ciudad[0], { type: 'lowpass', f: 400, brown: true, vol: .12, atk: .4, rel: .6, dest: sonBusSK('sfxSala') }); });
  { const b = .5, t0 = X.ciudad[0] + .4, mel = [[77, 0], [81, 1], [84, 2], [82, 3], [79, 4], [76, 5], [77, 6]], bajo = [41, 48, 41]; for (let k = 0; k < 9; k++) { const t = t0 + k * b; if (t > X.ciudad[1] - .3) break;
    at(t, a => sonConBusSK('sala', () => { if (k % 3 === 0) sonTubaSK(bajo[(k / 3) | 0], a, .4, .9); else [65, 69, 72].forEach((n, i) => sonCajitaSK(n, a + i * .01, .4, 0, sonBusSK('sala'))); const m = mel.find(x => x[1] === k); if (m) sonCampanaSK(m[0], a, .8, sonBusSK('sala')); })); } }
  at(X.timbre, a => sonTimbreSK(a, 1)); }
/* 11 · SE ANOTA: la losa, Grímr (en sonGrimrTodoSK) y LOS CRÉDITOS: el tema en folk */
function sonCierreSK(E, at) { const X = SON_SK.SKFIN; at(X.losa, a => sonLosaSK(a, 1)); sonCreditosSK(E, at, X.creditos.t0, X.creditos.compas, 8); }
function filmEventsSK() { const E = [], at = (t, f) => E.push([t, f]);
  try { Object.assign(SON_SK, sonTiemposSK()); } catch (e) { console.warn('sonido · tiempos', e); }
  const parte = (nombre, fn) => { try { fn(E, at); } catch (e) { console.warn('sonido · ' + nombre, e); } };
  parte('SKINT', E2 => sonCabeceraSK(E2, SKINT.A, INT_OPC_SK)); parte('Grímr', sonGrimrTodoSK); parte('SKDUN', sonDunSK); parte('SKVAR', sonVarSK); parte('SKPAT', sonPatSK); parte('SKGAN', sonGanSK);
  parte('SKENT', sonEntSK); parte('SKVIE', sonVieSK); parte('SKDEN', sonDenSK); parte('SKMED', sonMedSK); parte('SKQUE', sonQueSK); parte('SKSAL', sonSalSK); parte('SKFIN', sonCierreSK);
  return E.filter(([t]) => t >= 0 && t < SKFIN.END + 1); }
/* ===================================================================== EL MÁSTER, LOS LECHOS Y EL AGACHE ===================================================================== */
/* la mezcla del capítulo: el volumen, la voz, los ambientes por sitio (el viento y la arena van a rachas), el agache, el recorte por escena (antes del
   compresor), la ganancia tras él (post) y el paso bajo (bajo el agua de la ciudad hundida, todo ahogado) */
const MEZCLA3_SK = { vol: 3.0, voz: 1.5,
  amb: { viento: { negro: .002, cielo: .012, dunas: .009, tarde: .007, amanecer: .005, combate: .008, calavera: .006, mercado: .003, puesto: .002, oasis: .004, noche: .002 },
    arena: { cielo: .003, dunas: .004, tarde: .003, amanecer: .002, combate: .004, calavera: .002 },
    hondo: { dunas: .006, amanecer: .01, combate: .012, barriga: .016, nada: .006, agua: .014 },
    room: { oficina: .012, almacen: .011, fin: .007 }, aullido: { calavera: .008, oficina: .002 },
    gentio: { mercado: .03, puesto: .018, oficina: .003 }, fuego: { noche: .02 }, grillos: { noche: .003, oasis: .0015 }, tripa: { barriga: .02 }, agua: { agua: .03 } },
  racha: ['viento', 'arena', 'aullido'],
  agache: { def: .3, cielo: .25, dunas: .25, mercado: .22, puesto: .25, oficina: .35, noche: .4, barriga: .22, oasis: .3, almacen: .2, grimr: .16, sfx: .6, amb: .55, piedra: .45 },
  trim: { SKINT: .92, SKDUN: 1.5, SKVAR: 1.3, SKPAT: 1.8, SKGAN: 1.6, SKENT: 1.4, SKVIE: 1.1, SKDEN: 1.6, SKMED: 1.4, SKQUE: 2.2, SKSAL: 1.5, SKFIN: 1 },
  post: { SKVAR: 1.12, SKPAT: 1.2, SKENT: 1.12, SKMED: 1.18, SKDEN: 1.06 },
  lp: t => t >= SKSAL.ciudad && t < SKSAL.END ? 1100 : 20000 };
function filmAudioInitSK() { const ac = AU.ac; sonMasterSK(MEZCLA3_SK);
  /* LOS LECHOS: el viento y la arena, lo hondo (debajo de la duna, la barriga), la sala (la oficina, el almacén), el aire en las cuencas de la calavera,
     la hoguera y el agua */
  auBed('viento', AU.white, 'bandpass', 520, .6); auBed('arena', AU.white, 'highpass', 5500, .5); auBed('hondo', AU.brown, 'lowpass', 120, .7); auBed('room', AU.brown, 'lowpass', 220, .5);
  auBed('aullido', AU.white, 'bandpass', 440, 14); auBed('fuego', AU.brown, 'bandpass', 500, .7); auBed('agua', AU.brown, 'lowpass', 350, .7);
  /* EL GENTÍO del mercado: ruido por dos bandas de voz (650 y 1400 Hz) que suben y bajan a tres ritmos (las conversaciones que se cruzan) */
  { const g = ac.createGain(), am = ac.createGain(), s = ac.createBufferSource(); g.gain.value = 0; am.gain.value = .55; s.buffer = AU.white; s.loop = true;
    for (const [f, q, k] of [[650, 1, 1], [1400, 1.6, .6]]) { const b = ac.createBiquadFilter(), bg = ac.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; bg.gain.value = k; s.connect(b); b.connect(bg); bg.connect(am); }
    for (const [r, x] of [[.7, .2], [1.9, .15], [3.3, .1]]) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = r; lg.gain.value = x; l.connect(lg); lg.connect(am.gain); l.start(0); }
    am.connect(g); g.connect(AU.amb); s.start(0, Math.random() * 2); AU.bedL.gentio = { g }; }
  /* LA TRIPA de la Vieja: un gorgoteo grave que respira (paso de banda en 260 Hz con la ganancia a 0,18 Hz) */
  { const g = ac.createGain(), am = ac.createGain(), s = ac.createBufferSource(), b = ac.createBiquadFilter(), l = ac.createOscillator(), lg = ac.createGain(); g.gain.value = 0; s.buffer = AU.brown; s.loop = true;
    b.type = 'bandpass'; b.frequency.value = 260; b.Q.value = 2.5; am.gain.value = .6; l.frequency.value = .18; lg.gain.value = .4; l.connect(lg); lg.connect(am.gain); s.connect(b); b.connect(am); am.connect(g); g.connect(AU.amb); s.start(0, 1); l.start(0); AU.bedL.tripa = { g }; }
  /* LOS GRILLOS (de noche): dos senos a 4,3 y 4,65 kHz, con el raspado (cuadrada a ~30 Hz) en tandas (cuadrada a ~1,5 Hz) */
  { const g = ac.createGain(); g.gain.value = 0; g.connect(AU.amb);
    for (const [f, r, p] of [[4300, 31, 1.4], [4650, 27, 1.9]]) { const o = ac.createOscillator(), a1 = ac.createGain(), a2 = ac.createGain(), l1 = ac.createOscillator(), l2 = ac.createOscillator(), g1 = ac.createGain(), g2 = ac.createGain();
      o.frequency.value = f; l1.type = 'square'; l1.frequency.value = r; l2.type = 'square'; l2.frequency.value = p; a1.gain.value = .5; g1.gain.value = .5; a2.gain.value = .5; g2.gain.value = .5;
      l1.connect(g1); g1.connect(a1.gain); l2.connect(g2); g2.connect(a2.gain); o.connect(a1); a1.connect(a2); a2.connect(g); o.start(0); l1.start(0); l2.start(0); }
    AU.bedL.grillos = { g }; } }
function filmBedsSK(t, n) { sonMezclaSK(t, n, SON_SK, MEZCLA3_SK); }
