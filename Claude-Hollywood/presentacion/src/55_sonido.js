/* =====================================================================
   ALMAGRE STUDIOS · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · la sintonía de Severino abre y cierra; cada género trae su música: el tema de Ramiro, la noche de la mansión,
     el gancho de Medialuna en caja de música, un piano de cine mudo, el órgano del Doctor Beige
   · el botón: un «ding» de ascensor; la campanilla; aplausos, redobles, platillos, chispas y cañones de confeti
   ===================================================================== */
/* el «buu» de los fantasmas: un tono que baja con vibrato */
function buuAS(at, v = 1) { for (const [f, d] of [[392, 0], [330, .04]]) tone(f, at + d, 1.1, .05 * v, 'triangle', f * .7, AU.bV); }
/* el ding de ascensor de Monsieur Botones (dos notas) */
function dingAS(at, v = 1) { tone(1318.5, at, 1.2, .06 * v, 'sine', 1318); tone(1046.5, at + .22, 1.6, .06 * v, 'sine', 1046); tone(2637, at, .5, .015 * v, 'sine'); }
/* la risa eléctrica de un aparato con cosquillas */
function cosquillasAS(at, dur, v = 1) { for (let k = 0; k < dur * 9; k++) tone(900 + (k % 3) * 160 + hsh(k, 4) * 80, at + k / 9, .07, .025 * v, 'square', 1200, AU.bV); }
/* el chasquido de la claqueta */
function clacAS(at, v = 1) { noiseHit(at, .03, { type: 'bandpass', f: 2200, q: 1.5, vol: .3 * v }); tone(420, at, .05, .08 * v, 'square', 200); }
/* piano de cine mudo: un ragtime de dos compases */
function mudoAS(E, a, b, v = 1) { const q = 60 / 168, B = [[36, 48], [43, 52], [41, 53], [43, 50]], M = [72, 76, 79, 76, 74, 77, 81, 77, 76, 72, 74, 71, 72, 79, 76, 72];
  for (let k = 0; ; k++) { const t0 = a + k * q; if (t0 >= b) break; const bar = Math.floor(k / 4) % 4; E.push([t0, at => pianoN(k % 2 ? B[bar][1] : B[bar][0], at, .5 * v, .3)]); E.push([t0, at => pianoN(M[k % 16], at, .55 * v, .3)]); } }
function filmEventsAS() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* la sala se apaga; redoble; se abre el telón con la sintonía */
  at(AS.DIM[0], a => cheerT(a, 2, .45)); at(AS.OPEN[0] - 1.2, a => drumRoll(a, 1.2, 1)); at(AS.OPEN[0], a => cymbal(a, 1));
  jingleEvents(E, AS.OPEN[0], AS.ESP - .2, { tv: false });
  at(AS.OPEN[1] - .2, a => sparkHiss(a, 2, .8)); at(AS.BIEN, a => { fanfare(a, 1); applauseT(a, 2.6, 1); cheerT(a, 2.4, .8); sparkHiss(a, 2.2, .8); });
  /* ¡espías!: el acorde de espía y el tema de Ramiro; la cuerda baja y aterriza */
  at(AS.ESP, a => spyChord(a, .8, 1.6)); theme(E, AS.ESP + .2, AS.SUS - .1, { drums: true, chords: true, v: .8 });
  at(AS.ROPE[0], a => whoosh(a, 1.8, .6, 2200, 500)); at(AS.ROPE[1], a => thump(a, .8, 80)); at(AS.CUAC, a => quack(a, 1, 300));
  /* ¡sustos!: la noche de la mansión, el latido, el «buu» y el grito de Fermín */
  at(AS.SUS, a => pad([45, 48, 52, 56], a, 4.6, .9, 'sine')); for (let t = AS.SUS + .3; t < AS.BUU; t += .8) at(t, a => heartU(a, .9));
  at(AS.GH[0], a => shimmer(a, 1.6, .9)); at(AS.BUU, a => buuAS(a, 1.2)); at(AS.AY, a => { boing(a); squish(a + .5, 1); }); at(AS.AY + .9, a => jiji(a, 1));
  /* ¡amor!: el gancho en caja de música */
  songL(E, AS.AMOR, AS.CINE - .2, { bpm: 132, hook: 'box', chords: false, bass: true, pad: true, v: .55 });
  at(AS.CAFE, a => { for (const [i, n] of [84, 88, 91].entries()) mbox(n, a + i * .12, .7); });
  /* ¡cine!: redoble, claqueta, ¡acción! y el piano de cine mudo */
  at(AS.CINE - .1, a => drumRoll(a, 1, .7)); for (let k = 0; k < 3; k++) at(AS.CINE + k * .9, a => tone(880, a, .12, .03, 'square'));
  at(AS.CLAP, a => clacAS(a, 1)); at(AS.ACC, a => stabT(a, 1)); mudoAS(E, AS.ACC + .3, AS.YMAS - .1, .9);
  /* y villanos: redoble, ¡bum!, el órgano; cada uno aparece con un «puf» */
  at(AS.YMAS + .2, a => drumRoll(a, 1.5, .8)); at(AS.VIL, a => { boom(a, .9); cymbal(a, .6); }); villain(E, AS.VIL, AS.BOTON - .2, .9);
  for (const p of AS.POP) at(p, a => { popU(a, 1); whoosh(a, .4, .4, 600, 1600); });
  at(45.6, a => noiseHit(a, 1, { type: 'bandpass', f: 900, f2: 300, q: .7, vol: .08, atk: .1 }));   // el «brrr» de Témpano
  at(AS.CASI + .6, a => { cosquillasAS(a, 1.6, .7); for (let k = 0; k < 6; k++) tone(110 + (k % 2) * 30, a + k * .26, .22, .04, 'sawtooth', 100); });
  /* el botón de suscribirse */
  at(AS.BOTON + 1.4, a => stabT(a, 1)); at(AS.MIRAN, a => { for (let k = 0; k < 10; k++) tone(1600, a + k * .2, .1, .02, 'square'); cosquillasAS(a + .2, 2.4, .9); });
  at(AS.SOLO + .6, a => drumRoll(a, 1.8, .5)); for (let t = AS.WALK[0]; t < AS.WALK[1]; t += 1 / 3) at(t, a => woodStep(a, .5));
  at(AS.PRESS, a => { dingAS(a, 1.2); applauseT(a + .3, 1.8, .8); cheerT(a + .3, 1.6, .6); }); at(AS.DING, a => dingAS(a, .5));
  /* la campanilla: Fermín vuelve a saltar */
  at(AS.CAMP, a => pad([60, 64, 67], a, 2.4, .6)); for (let k = 0; k < 10; k++) at(AS.RING + k * .16, a => bellT(a, 1)); at(AS.AY2, a => { boing(a); squish(a + .5, 1); }); at(AS.AY2 + 1, a => jiji(a, .8));
  /* el final: la sintonía en mayor, la reverencia, confeti y aplauso; se cierra el telón */
  jingleEvents(E, AS.PRONTO, AS.CARD + .4, { tv: false }); at(AS.BOW, a => { fanfare(a, 1.1); cannon(a, 1); cannon(a + .2, .8); sparkHiss(a, 2.4, .9); applauseT(a + .4, 4.4, 1.3); cheerT(a + .4, 4, 1); });
  at(AS.CLOSE[0], a => applauseT(a, 2.6, .8));
  /* el cartel */
  at(AS.CARD + .1, a => shimmer(a, 1.6, .8)); songL(E, AS.CARD + 1.2, AS.END - 2.6, { bpm: 132, hook: 'box', chords: true, bass: true, v: .5 }); at(AS.END - 2.6, a => fanfare(a, .9));
  /* voz */
  for (const b of FILM.bleeps) at(b.t, a => bleep(a, b));
  return E;
}
function filmAudioInitAS() { AU.vol = 2.5; auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('crowd', AU.brown, 'bandpass', 520, .7); }
function filmBedsAS(t, n) { const card = t > AS.CARD; bedSet('hiss', .004, n); bedSet('room', card ? 0 : .03, n); bedSet('crowd', card ? 0 : t < AS.DIM[1] ? .07 : t > AS.BOW ? .03 : .012, n); }
