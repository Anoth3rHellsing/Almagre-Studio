/* =====================================================================
   LAS GOTERAS SON ETERNAS · LA MÚSICA Y EL FOLEY
   · el fuego (crepitar de «El Juramento Roto», el estallido, los cristales, la sirena de bomberos), la gotera que revienta (inundaP),
     la fedora bumerán (whoosh de ida y vuelta);
   · el órgano de Sinergia (villain) para la Junta; un motivo nuevo, el del Octavo: tres notas graves que se apagan con un siseo
     (octavoGE), cada vez que sale la gota quemada;
   · el tema de Rosa (vals en fa, de ¿Truco o pato?) en caja de música tras el salto y entero en «Mejor»; el tema de Ramiro roto en la
     duda ante la puerta y entero, con batería, en el búnker; la marcha de A.L.M.A. cuando entran en la Torre;
   · los motivos de cada antiguo villano en su habitación (Beige, el Barón, Témpano, Tarifa, Botones, Caudal); el de Lina y el de Fermín
   ===================================================================== */
function octavoGE(at, v = 1) { for (const [d, n] of [[0, 38], [.5, 37], [1.0, 31]]) { tone(NT(n), at + d, 1.1, .05 * v, 'sawtooth', NT(n) * .97); tone(NT(n + 12), at + d, .9, .02 * v, 'triangle'); }
  noiseHit(at + 1.4, 1.6, { type: 'highpass', f: 3000, f2: 1200, vol: .05 * v, atk: .05 }); }
function estallidoGE(at, v = 1) { boom(at, 1.1 * v); cristalesP(at + .05, .8 * v); noiseHit(at, 2.4, { type: 'lowpass', f: 1400, f2: 200, vol: .25 * v, brown: true }); }
function sirenaBomberosGE(at, dur, v = 1) { for (let k = 0; k < dur / 1.4; k++) { tone(660, at + k * 1.4, .7, .02 * v, 'sawtooth', 880); tone(880, at + k * 1.4 + .7, .7, .02 * v, 'sawtooth', 660); } }
function filmEventsGE() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO: el órgano de Sinergia; la cerilla que se arrastra; el humo; el Octavo */
  villain(E, QPRO.A + .4, QPRO.humo, .35); at(QPRO.cerilla + .3, a => noiseHit(a, 1.6, { type: 'bandpass', f: 2600, q: 2, vol: .02 })); at(QPRO.humo, a => octavoGE(a, .9));
  /* TÍTULOS: tres gotas en el cubo; la cuarta es negra y sisea */ for (const d of [1.0, 3.2, 5.4]) at(QTTL.A + d, a => gotaP(a, 1.2)); theme(E, QTTL.A + 3.4, QTTL.A + 8.8, { drums: false, chords: true, box: true, v: .55 }); at(QTTL.A + 9.0, a => { gotaP(a, .8); noiseHit(a + .02, 1.6, { type: 'highpass', f: 3200, f2: 1500, vol: .07 }); octavoGE(a + .3, .6); });
  /* A.L.M.A.: la noche y las goteras; el tema de Rosa muy bajo; el timbre de Clavija; ¡BUM!; el fuego; la fedora; la gotera; el salto */
  for (let k = 0; k < 10; k++) at(QCAL.A + 1 + k * 1.6, a => gotaP(a, .5)); temaRosaTP(E, QCAL.calma, QCAL.ring, { v: .32, vel: .9 }); at(QCAL.ring, a => timbrePQ(a, .7, 1));
  at(QCAL.bum, a => estallidoGE(a, 1)); at(QCAL.bum + .4, a => fuegoJ(a, QCAL.END - QCAL.bum - .4, 1.4)); villain(E, QCAL.fuego, QCAL.fedora, .35); at(QCAL.salida, a => doorSlam(a, .5));
  at(QCAL.fedora, a => { whoosh(a, .5, .9, 600, 2600); whoosh(a + .55, .5, .7, 2600, 600); }); at(QCAL.fedora + .5, a => { thump(a, .8, 140); noiseHit(a, .3, { type: 'bandpass', f: 900, q: 1, vol: .15 }); inundaP(a + .05, 2.2, 1.2); });
  at(QCAL.agua + .4, a => noiseHit(a, 2.2, { type: 'highpass', f: 2400, f2: 900, vol: .12, atk: .05 })); theme(E, QCAL.agua + .6, QCAL.END, { drums: true, chords: true, v: .5 }); at(QCAL.salta + .3, a => whoosh(a, .9, 1, 300, 1600));
  /* LA ESQUINA: los cristales; el golpe en la acera; el regaño (silencio); «No»; el tema de Rosa; la sirena; el Octavo en la marca */
  at(QSAL.cristal, a => cristalesP(a, 1.2)); at(QSAL.cae + 2.3, a => { thump(a, 1, 80); cloth(a + .1, .6, 1); }); at(QSAL.A, a => fuegoJ(a, QSAL.END - QSAL.A, 1));
  at(QSAL.no + .6, a => { for (const n of [65, 69, 72, 77]) mbox(n, a + (n - 65) * .05, .6); }); temaRosaTP(E, QSAL.no + 1.4, QSAL.marca, { v: .45, strings: true }); at(QSAL.marca, a => octavoGE(a, 1)); at(QSAL.sirena, a => sirenaBomberosGE(a, 3, .9));
  /* LO NORMAL: el rumor de la gente; los cubos; el megáfono; el hielo; la centralita; el amanecer; la marcha bajita; el motivo de Lina */
  at(QCAD.A, a => rumorMO(a, 6, 1)); for (let k = 0; k < 14; k++) at(QCAD.cadena + k * 1.1, a => { noiseHit(a, .3, { type: 'bandpass', f: 900, q: 1, vol: .04 }); }); motivoTP(E, 'beige', QCAD.orden, .5); motivoTP(E, 'secamanos', QCAD.seco, .4); at(QCAD.hielo, a => hieloP(a, .7));
  at(QCAD.ahumada, a => tonoLineaPQ(a, 1.4, .6)); temaRosaTP(E, QCAD.amanecer, QCAD.lina, { v: .4, vel: .9, strings: true }); motivoTP(E, 'tarifa', QCAD.gratis, .4); motivoTP(E, 'lina', QCAD.lina, .5); at(QCAD.reloj + .2, a => octavoGE(a, .7)); marchaALMA(E, QCAD.dias, QCAD.END, { v: .4 });
  /* UPS: los pájaros del parque; el chapuzón; el cubo; el secamanos; el vapor; el agua que vuelve */
  for (let k = 0; k < 8; k++) at(QEST.A + 1 + k * 2.4, a => { tone(2800 + hsh(k, 1) * 800, a, .08, .01, 'sine', 3400); tone(3200, a + .1, .06, .008, 'sine', 2600); });
  at(QEST.bucea + .35, a => chapuzonJ(a, 1)); at(QEST.cubo + .3, a => splash(a, .8)); at(QEST.cubo + 1.2, a => aguaE(a, 1.4, .8)); at(QEST.cuac, a => quack(a, .5, 300)); at(QEST.carraspea + .6, a => chapuzonJ(a, .8));
  motivoTP(E, 'secamanos', QEST.espalda, .6); at(QEST.pfff, a => { secadorAP(a, 1.8, 1.4); whoosh(a, 1.6, 1, 200, 1400); noiseHit(a + .4, 2.4, { type: 'highpass', f: 2000, f2: 600, vol: .1, atk: .3 }); }); at(QEST.ups, a => { for (const n of [76, 72, 67]) mbox(n, a + (76 - n) * .04, .5); }); at(QEST.pi, a => tone(1900, a, .12, .03, 'square', 2300));
  at(QEST.rio, a => inundaP(a, 6, .9)); marchaALMA(E, QEST.abajo, QEST.END, { v: .45 });
  /* EL CUARTEL: el calorcito (el tema de A.G.U.A. de antes, en caja de música); Témpano; el cajón; el Octavo en el sobre; el tema de Rosa; Lina */
  for (let k = 0; k < 6; k++) at(QCUA.A + 1 + k * 2.2, a => gotaP(a, .4)); theme(E, QCUA.entra, QCUA.grados, { drums: false, chords: false, box: true, v: .4 }); motivoTP(E, 'tempano', QCUA.grados, .45);
  at(QCUA.cajon + .2, a => { noiseHit(a, .4, { type: 'bandpass', f: 500, vol: .08 }); }); at(QCUA.abre, a => paperFlip(a, 1)); at(QCUA.abre + .8, a => octavoGE(a, .9)); temaRosaTP(E, QCUA.hicimos, QCUA.cafe, { v: .4 }); motivoTP(E, 'lina', QCUA.cafe, .45);
  /* EL MONTAJE: la marcha de A.L.M.A. en caja de música; la estática; el timbre; el órgano de la Junta; el clic; el tema de la centralita */
  marchaALMA(E, QMON.A + .3, QMON.ring, { v: .4 }); at(QMON.pantalla, a => noiseHit(a, 1.2, { type: 'highpass', f: 3000, vol: .05 })); at(QMON.ring, a => timbrePQ(a, .9, 1)); at(QMON.noexiste - .2, a => clicPQ(a, 1));
  villain(E, QMON.clic, QMON.vuelve, .4); at(QMON.vuelve, a => colgarPQ(a, 1)); temaClavijaPQ(E, QMON.oimos, QMON.END, { v: .5, mayor: true, campanillas: true, linea: false }); at(QMON.logo + .4, a => paperFlip(a, 1));
  /* SIN CIVILES: el tema de Ramiro, pensativo; las chinchetas; el timbre de Próspero; la marcha; Fermín; el tema de Rosa de noche */
  theme(E, QPLN.corcho, QPLN.rejilla, { drums: false, chords: true, box: true, v: .35, up: -1 }); for (let k = 0; k < 8; k++) at(QPLN.chinchetas + k * .22, a => tone(2400, a, .03, .03, 'square'));
  motivoTP(E, 'lina', QPLN.rejilla, .5); at(QPLN.bien, a => { for (const n of [79, 83, 86]) mbox(n, a + (n - 79) * .04, .5); }); at(QPLN.escribe, a => { for (let k = 0; k < 6; k++) noiseHit(a + k * .2, .1, { type: 'bandpass', f: 3000, q: 2, vol: .03 }); });
  marchaALMA(E, QPLN.flechas, QPLN.escotilla, { v: .45 }); at(QPLN.escotilla, a => { noiseHit(a, .6, { type: 'bandpass', f: 400, vol: .08 }); thump(a + .5, .5, 120); }); motivoTP(E, 'fermin', QPLN.nohesido, .5); temaRosaTP(E, QPLN.noche, QPLN.END, { v: .4, vel: .85 });
  /* PROTOCOLO 7: el autobús, la alarma del simulacro, el rumor de los becarios, el café, Lola; la marcha a contracorriente; el escáner; el atasco */
  at(QSIM.A + .4, a => motorMO(a, 3.2, .9)); at(QSIM.alarma, a => { for (let k = 0; k < 6; k++) alarmBeep(a + k * 1.2, 4); }); at(QSIM.fila, a => { for (let k = 0; k < 24; k++) stepTap(a + k * .3, .5, 1500); });
  motivoTP(E, 'valeria', QSIM.gratis, .5); motivoTP(E, 'lola', QSIM.lola, .5); marchaALMA(E, QSIM.contra, QSIM.END, { v: .55 }); at(QSIM.arco + .4, a => { tone(880, a, 1.4, .02, 'sine', 1760); }); at(QSIM.atasco, a => { copiaP(a, 1.2, 1); noiseHit(a + .4, .5, { type: 'highpass', f: 3500, vol: .1 }); }); motivoTP(E, 'duplex', QSIM.atasco, .5);
  /* LA PLANTA 60: el silencio y el órgano; la centralita; el montacargas que baja */
  villain(E, QP60.vacia, QP60.sotano, .3); at(QP60.oigo, a => tonoLineaPQ(a, 2, .6)); at(QP60.baja, a => { chirridoRueda(a, 3.4, .7); noiseHit(a, 3.6, { type: 'lowpass', f: 200, vol: .12, brown: true, atk: .4 }); });
  /* LA PUERTA: la alarma roja; los pitidos del lector; el tema de Ramiro roto en la duda; Fermín; tic, tic; ¡CLAC!; la puerta que gira */
  at(QPUE.A, a => { for (let k = 0; k < 8; k++) tone(520, a + k * 1.2, .5, .012, 'sawtooth', 500); }); for (const c of [QPUE.rosa + .2, QPUE.baron + .2, QPUE.ceroE - .4]) at(c, a => { tone(220, a, .25, .05, 'square'); tone(180, a + .3, .35, .05, 'square'); });
  at(QPUE.cero, a => { for (let k = 0; k < 3; k++) tone(1200, a + k * .3, .08, .03, 'square'); }); motivoTP(E, 'beige', QPUE.protocolo, .35); temaRoto(E, QPUE.duda, QPUE.toca, .8); motivoTP(E, 'fermin', QPUE.montacargas, .5);
  at(QPUE.tiembla + 1.2, a => { for (let k = 0; k < 6; k++) noiseHit(a + k * .5, .05, { type: 'bandpass', f: 2600, q: 3, vol: .06 }); }); at(QPUE.nohesido - .2, a => { thump(a, .8, 160); noiseHit(a, .2, { type: 'bandpass', f: 1800, q: 2, vol: .12 }); chirridoRueda(a + .4, 1.6, .6); });
  at(QPUE.sido, a => { for (const n of [72, 76, 79, 84]) mbox(n, a + (n - 72) * .03, .7); }); at(QPUE.cuac, a => quack(a, .6, 300));
  /* HABITACIÓN POR HABITACIÓN: el tema de Ramiro con batería y un motivo por puerta */
  at(QBUN.A, a => { for (let k = 0; k < 4; k++) alarmBeep(a + .6 + k * 1.6, 3); }); theme(E, QBUN.cadauno, QBUN.puerta, { drums: true, chords: true, v: .5 }); motivoTP(E, 'botones', QBUN.bot, .5); at(QBUN.bot + .3, a => { for (let k = 0; k < 18; k++) tone(300 + k * 60, a + k * .04, .05, .02, 'square'); });
  villain(E, QBUN.fila, QBUN.fila + 2, .3); at(QBUN.archivados - .4, a => doorSlam(a, .8)); at(QBUN.rociadores, a => noiseHit(a, 1.2, { type: 'highpass', f: 2000, vol: .1, atk: .05 })); at(QBUN.hielo + .3, a => hieloP(a, 1)); at(QBUN.pfff, a => secadorAP(a, 1.2, 1.2));
  at(QBUN.puertas, a => chirridoRueda(a, 1.4, .6)); at(QBUN.pago - .3, a => monedasP(a, .8, 1)); at(QBUN.estanteria, a => whoosh(a, .5, .8, 300, 900)); at(QBUN.custodia - .3, a => { doorSlam(a, 1.2); tone(1400, a + .02, 1.2, .04, 'sine', 1380); });
  /* la pelea, golpe a golpe (los tiempos son los de 56_bunker) */ { const B = QBUN, pasos = (t0, n, dt = .24, v = .22) => at(t0, a => { for (let k = 0; k < n; k++) thump(a + k * dt, v, 70 + (k % 2) * 12); });
    const k1 = B.patadaA, k2 = k1 + .8, k3 = k1 + 1.5; pasos(B.carga + .6, 8, .25); at(k1 - .3, a => whoosh(a, .3, .6, 500, 2400)); at(k1, a => kick3(a, 1.1)); at(k1 + .55, a => { cristalesP(a, .7); thump(a, .9, 70); chispaMO(a + .05, .35); });
    at(k2, a => kick3(a, 1)); at(k2 + .4, a => { golpeJ(a, 1.3); thump(a, .6, 90); }); at(k3, a => boingJ(a, 1)); at(k3 + .42, a => doorSlam(a, .3));
    at(B.apagon, a => { tone(320, a, 1.3, .07, 'sawtooth', 40); noiseHit(a, .08, { type: 'highpass', f: 3000, vol: .1 }); });
    const p = B.pelea, ka = p, kb = p + .8, kc = p + 1.0, kd = p + 1.8, ke = p + 2.7, kf = p + 3.8, tm = kb + .45; pasos(B.cargan + .5, 10, .2, .26);
    at(ka, a => kick3(a, 1.1)); at(ka + .4, a => { doorSlam(a, .8); tone(900, a + .01, .5, .03, 'square', 860); }); at(kb, a => boingJ(a, 1)); at(kc, a => boingJ(a, .8)); at(tm, a => { doorSlam(a, 1.1); noiseHit(a + .05, .6, { type: 'highpass', f: 2500, vol: .08, atk: .02 }); });
    at(kd, a => { thump(a, .7, 150); whoosh(a - .1, .3, .5, 800, 2000); }); at(ke + .35, a => { doorSlam(a, .9); tone(1300, a + .02, .8, .03, 'sine', 1280); }); at(kf - .35, a => whoosh(a, .35, .7, 400, 2600)); at(kf, a => { kick3(a, 1.1); kick3(a + .07, .8); }); at(kf + .35, a => cristalesP(a, .35));
    at(B.para, a => tone(950, a, .28, .06, 'sawtooth', 140)); pasos(B.fila + .2, 8, .15, .18); pasos(B.armario + .2, 12, .19, .16); at(B.archivados - .05, a => { thump(a, .9, 110); noiseHit(a, .05, { type: 'bandpass', f: 1400, vol: .12 }); });
    const h0 = B.hielo; pasos(h0 + 1.2, 3, .17, .2); at(h0 + 1.75, a => whoosh(a, 1.0, .6, 1400, 300)); at(h0 + 2.75, a => { doorSlam(a, 1); tone(1400, a + .02, 1.2, .04, 'sine', 1380); }); at(h0 + 2.9, a => { doorSlam(a, .7); tone(1100, a + .02, .9, .03, 'sine', 1090); });
    const cz = B.cruzan; pasos(B.puertas - .2, 6, .18, .2); pasos(cz, 10, .2, .16); at(cz + 1.95, a => tone(180, a, .35, .05, 'square', 150)); at(cz + 2.3, a => { boingJ(a, .7); tone(700, a, .12, .08, 'sine', 1400); }); }
  motivoTP(E, 'lina', QBUN.bien, .45); at(QBUN.patada, a => kick3(a, 1.2)); at(QBUN.patada + .5, a => { doorSlam(a, 1.4); thump(a + .3, 1.2, 60); });
  /* LA JUNTA, CON LUZ: el órgano entero; «él» (el Octavo); Caudal; la celda (siseo); el Octavo en la chincheta */
  villain(E, QJUN.luz, QJUN.calla, .45); at(QJUN.tarea + .6, a => octavoGE(a, 1.1)); at(QJUN.custodia + .2, a => { doorSlam(a, 1); tone(1400, a, 1, .03, 'sine'); }); at(QJUN.celda, a => noiseHit(a, 3, { type: 'highpass', f: 3000, f2: 1500, vol: .03, atk: .5 }));
  at(QJUN.carta, a => octavoGE(a, .9)); at(QJUN.chincheta, a => { tone(2400, a, .03, .03, 'square'); octavoGE(a + .6, .8); });
  /* MEJOR: la marcha del alcalde y los aplausos; el silencio de la duda; «Mejor»: el tema de Rosa entero; la pluma; la placa */
  at(QVIE.A, a => rumorMO(a, 5, .8)); motivoTP(E, 'lola', QVIE.lola, .45); marchaMO(E, QVIE.escalinata, QVIE.aplauso + 1, .45); at(QVIE.aplauso, a => vitoresTP(a, 2, .8)); motivoTP(E, 'severino', QVIE.fe, .4);
  at(QVIE.mejor + .9, a => { for (const n of [65, 69, 72, 77]) mbox(n, a + (n - 65) * .05, .7); }); temaRosaTP(E, QVIE.mira, QVIE.END, { v: .55, strings: true }); at(QVIE.linea + .8, a => { for (let k = 0; k < 10; k++) noiseHit(a + k * .18, .1, { type: 'bandpass', f: 3200, q: 2, vol: .025 }); });
  at(QVIE.firma + .3, a => { for (let k = 0; k < 6; k++) noiseHit(a + k * .2, .12, { type: 'bandpass', f: 2800, q: 2, vol: .03 }); vitoresTP(a + 1.6, 1.6, .5); }); at(QVIE.cuac, a => quack(a, .5, 300));
  /* DE GUARDIA: el tema de la centralita; los motivos; el dúo de Lina y Fermín; el tema de Rosa en caja de música; la gota negra */
  temaClavijaPQ(E, QVIG.A + .4, QVIG.yo, { v: .4, mayor: true, campanillas: true, linea: false }); motivoTP(E, 'fermin', QVIG.yo, .45); duoLinaFerminPQ(E, QVIG.cafe, .6); temaRosaTP(E, QVIG.venda, QVIG.oscuro + 1.6, { v: .4, vel: .9 });
  at(QVIG.avisa + .2, a => cloth(a, .6, .6)); at(QVIG.cuac1, a => quack(a, .4, 300)); at(QVIG.cuac2, a => quack(a, .4, 280)); for (let k = 0; k < 5; k++) at(QVIG.oscuro + k * 1.2, a => gotaP(a, .5));
  at(QVIG.tsss, a => { gotaP(a, .6); noiseHit(a + .02, 1.8, { type: 'highpass', f: 3200, f2: 1400, vol: .08 }); }); at(QVIG.tsss + .6, a => octavoGE(a, 1));
  /* EL CARTEL: el tema de Ramiro entero */ theme(E, QCAR.A + .6, QCAR.END - 1, { drums: true, chords: true, v: .6 });
  return E; }
function filmAudioInitGE() { AU.vol = 3.5;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('calle', AU.brown, 'bandpass', 380, .7); auBed('fuego', AU.brown, 'lowpass', 500, .8); auBed('agua', AU.white, 'bandpass', 1400, .5); auBed('zumbido', AU.brown, 'bandpass', 120, .9); }
function lugarGE(t) { const L = [[QPRO.END, 'interior'], [QTTL.END, 'tit'], [QCAL.bum, 'interior'], [QCAL.END, 'fuego'], [QSAL.END, 'fuegoCalle'], [QCAD.END, 'calle'], [QEST.END, 'parque'], [QCUA.END, 'cuartel'], [QMON.END, 'cuartel'], [QPLN.END, 'cuartel'],
    [QSIM.END, 'calle'], [QP60.END, 'interior'], [QPUE.END, 'bunker'], [QBUN.END, 'bunker'], [QJUN.END, 'interior'], [QVIE.escalinata, 'calle'], [QVIE.END, 'plaza'], [QVIG.END, 'cuartel']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
function filmBedsGE(t, n) { const P = lugarGE(t), k = .12;
  bedSet('hiss', .003 * k, n); bedSet('room', (P === 'interior' || P === 'cuartel' ? .05 : 0) * k, n); bedSet('gente', (P === 'plaza' ? .05 : P === 'calle' ? .03 : 0) * k, n); bedSet('calle', (P.startsWith('calle') || P === 'fuegoCalle' ? .05 : 0) * k, n);
  bedSet('fuego', (P === 'fuego' ? .12 : P === 'fuegoCalle' ? .07 : 0) * k, n); bedSet('agua', (P === 'cuartel' ? .02 : P === 'parque' ? .03 : 0) * k, n); bedSet('zumbido', (P === 'bunker' ? .08 : 0) * k, n); }
