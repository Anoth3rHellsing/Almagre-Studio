/* =====================================================================
   AGUA PASADA v2 · diálogos, rótulos y sonido de las escenas nuevas (tiempo nuevo)
   ===================================================================== */
const GF2 = { look: -1 }, RS2 = { spy: true, feet: true };
const DLG2 = [
  /* prólogo: la llamada de la Junta (el altavoz de baquelita de la Dirección) */
  { t: 55.8, who: 'junta', mood: 'grave', txt: '¿Ha fallado ya?', face: false, hold: .5 },
  { t: 58.6, who: 'grifo', mood: 'grave', txt: 'No.', face: false, hold: .5 },
  { t: 60.6, who: 'junta', mood: 'grave', txt: 'Entonces haga que falle.', face: false, hold: .6 },
  /* acto III (v4): Rosa no explica nada; abre el cajón, lo cierra y llama a alguien (el porqué llega en el epílogo) */
  { t: 337.6, who: 'rosa', mood: 'lento', txt: 'No lo entendería, agente.', hold: .4 },
  { t: 340.8, who: 'lina', mood: 'prisa', txt: 'Inténtelo.', face: { angry: true }, hold: .3 },
  { t: 346.2, who: 'rosa', mood: 'lento', txt: 'Él se lo explicará.', hold: .4 },
  { t: 350.0, who: 'ramiro', mood: 'tecnico', txt: '...¿Quién?', face: RS2, hold: .6 },
  /* la duda */
  { t: 418.8, who: 'rosa', txt: '¿Qué pasa a medianoche, señor?', hold: .1 },
  { t: 422.4, who: 'grifo', mood: 'grave', txt: 'Usted quería que nos necesitaran.', face: GF2, hold: .2 },
  { t: 425.5, who: 'grifo', mood: 'grave', txt: 'Así nos necesitarán siempre.', face: GF2, hold: .2 },
  /* la laguna: el Grifo por la radio */
  { t: 488.6, who: 'grifo', mood: 'grave', txt: 'Corran, agentes.', face: GF2, hold: .3 },
  { t: 490.8, who: 'grifo', mood: 'grave', txt: 'El agua siempre encuentra un hueco.', face: GF2, hold: .5 },
  /* el banco */
  { t: 501.6, who: 'lola', mood: 'bajito', txt: 'Aviso: crecida del río.', face: { sad: true }, hold: .3 },
  { t: 504.4, who: 'lola', mood: 'bajito', txt: 'No salgan de casa.', face: { sad: true }, hold: .4 },
  { t: 523.8, who: 'ramiro', mood: 'bajito', txt: 'Necesito ayuda.', face: RS2, hold: 1.2 },
  { t: 535.2, who: 'beige', txt: 'Agente.', face: { party: true }, hold: .3 },
  { t: 537.0, who: 'beige', txt: 'En la playa aprendí...', face: { party: true }, hold: .2 },
  { t: 539.8, who: 'beige', mood: 'lento', txt: '...que el orden sirve para algo más que para archivar.', face: { party: true }, hold: .3 },
  /* las llegadas */
  { t: 553.0, who: 'secamanos', txt: '¿Alguien necesita secarse?', face: { happy: true }, hold: .4 },
  { t: 561.6, who: 'tempano', txt: 'Yo enfrío. Si hace falta.', face: {}, hold: .4 },
  { t: 568.4, who: 'tarifa', txt: '¿Qué le cobro? ¿Una inundación?', face: { smirk: true }, hold: .3 },
  { t: 574.2, who: 'duplex', txt: 'Por triplicado, querido.', face: {}, hold: .3 },
  { t: 579.0, who: 'botones', txt: '¿A qué planta, agente?', face: { happy: true }, hold: .3 },
  { t: 583.0, who: 'caudal', mood: 'lento', txt: 'Tengo un almacén. Vacío.', face: { happy: true }, hold: .6 },
  /* el plan de Próspero */
  /* v4: la revelación a mitad de película: el papel es de Rejilla y, por detrás, la orden de abrir la presa a medianoche */
  { t: 640.6, who: 'prospero', txt: 'Ese papel...', face: { wet: true }, hold: .2 },
  { t: 642.2, who: 'prospero', txt: 'Conozco ese papel. Me despidieron con él.', face: { wet: true }, hold: .1 },
  { t: 645.6, who: 'prospero', txt: 'Es de Rejilla. Y por detrás...', face: { noHat: true }, hold: 0 },
  { t: 650.4, who: 'lina', mood: 'bajito', txt: '...La presa. A medianoche.', face: { wide: true }, hold: .2 },
  { t: 653.0, who: 'prospero', mood: 'lento', txt: 'No vamos a perder nada. Ni una casa.', face: { noHat: true }, hold: .1 },
  { t: 656.0, who: 'prospero', mood: 'prisa', txt: 'Once y cuarto...', face: { noHat: true }, hold: .1 },
  { t: 658.0, who: 'ramiro', mood: 'tecnico', txt: 'Eso lo hago yo. Solo.', face: RS2, hold: .4 },
  { t: 661.4, who: 'prospero', mood: 'prisa', txt: 'Y veinte: el dique, en la ribera.', face: { noHat: true }, hold: .1 },
  { t: 663.6, who: 'beige', mood: 'prisa', txt: 'Por orden alfabético.', face: { party: true }, hold: .2 },
  { t: 665.4, who: 'prospero', mood: 'prisa', txt: 'Y media: el Barón seca el embalse.', face: { noHat: true }, hold: .1 },
  { t: 667.7, who: 'secamanos', txt: 'Con los planos del cohete.', face: { happy: true }, hold: .2 },
  { t: 669.7, who: 'prospero', mood: 'prisa', txt: 'Menos veinte: la ribera, a la bóveda.', face: { noHat: true }, hold: .1 },
  { t: 672.0, who: 'caudal', mood: 'lento', txt: 'Es estanca.', face: { happy: true }, hold: .3 },
  { t: 674.8, who: 'beige', txt: 'Cada uno hace una sola cosa...', face: { party: true }, hold: .2 },
  { t: 677.8, who: 'beige', mood: 'lento', txt: '...pero la hace muy bien.', face: { party: true }, hold: .3 },
  { t: 680.6, who: 'tetera', txt: 'Café para todos, cielos.', face: {}, hold: .4 },
  /* en paralelo */
  { t: 724.2, who: 'beige', mood: 'prisa', txt: '¡Por orden alfabético!', face: { party: true }, hold: .3 },
  { t: 727.6, who: 'pipa', mood: 'prisa', txt: '¡Saco!', face: { happy: true }, hold: .2 },
  { t: 729.4, who: 'duplex', txt: 'Otro ciento, queridos.', face: {}, hold: .3 },
  { t: 749.8, who: 'secamanos', mood: 'prisa', txt: '¡Encendido!', face: { happy: true }, hold: .3 },
  { t: 752.0, who: 'secamanos', mood: 'lento', txt: '...¿Encendido?', face: { wide: true }, hold: .2 },
  { t: 754.0, who: 'beige', mood: 'prisa', txt: 'Barón: solo se enciende cuando te vas.', face: { party: true }, hold: .2 },
  { t: 757.0, who: 'secamanos', txt: '¡Ah!', face: { wide: true }, hold: .2 },
  { t: 774.0, who: 'lola', txt: 'Vecinos de la ribera: a la bóveda Caudal.', face: {}, hold: .3 },
  { t: 777.6, who: 'caudal', mood: 'lento', txt: 'Pasen. Los custodio.', face: { happy: true }, hold: .3 },
  { t: 780.6, who: 'prospero', txt: 'Primero los pequeños.', face: { wet: true }, hold: .4 },
  { t: 801.4, who: 'prospero', mood: 'prisa', txt: '¡Baja! ¡Dos rayas!', face: { wet: true }, hold: .2 },
  { t: 804.2, who: 'prospero', txt: 'Hemos ganado veinte minutos.', face: { wet: true, happy: true }, hold: .4 },
  { t: 812.6, who: 'lina', txt: 'Agente.', face: {}, hold: .3 },
  { t: 814.4, who: 'lina', txt: 'La he recortado de mi caja.', face: { happy: true }, hold: .2 },
  { t: 817.6, who: 'lina', txt: 'No es de A.G.U.A. Es nuestra.', face: { happy: true }, hold: .5 },
  { t: 823.8, who: 'ramiro', mood: 'tecnico', txt: 'Cuac.', hold: .6 },
  /* la presa */
  { t: 842.4, who: 'grifo', mood: 'grave', txt: 'Medianoche.', face: GF2, hold: .3 },
  { t: 844.2, who: 'grifo', mood: 'grave', txt: 'Abran.', face: GF2, hold: .4 },
  { t: 866.6, who: 'duplex', mood: 'prisa', txt: '¡Copia, por favor!', face: {}, hold: .3 },
  { t: 886.4, who: 'secamanos', mood: 'prisa', txt: '¡Secando!', face: { happy: true }, hold: .3 },
  { t: 893.0, who: 'tempano', txt: 'Quietas.', face: {}, hold: .3 },
  { t: 902.6, who: 'grifo', mood: 'grave', txt: '¿Un pato?', face: GF2, hold: .2 },
  { t: 905.0, who: 'grifo', mood: 'grave', txt: '¿Contra el agua?', face: GF2, hold: .2 },
  { t: 907.2, who: 'ramiro', mood: 'tecnico', txt: 'Contra usted.', hold: .6 },
  { t: 936.2, who: 'rosa', mood: 'prisa', txt: '¡Compuerta de emergencia!', face: {}, hold: .4 },
  { t: 942.0, who: 'grifo', mood: 'grave', txt: 'El agua siempre encuentra un hueco.', face: GF2, hold: .6 },
  { t: 951.2, who: 'tarifa', txt: 'Esta la pago yo.', face: { smirk: true }, hold: .4 },
  { t: 953.4, who: 'secamanos', mood: 'prisa', txt: '¡Arriba!', face: { happy: true }, hold: .2 },
  { t: 959.6, who: 'tempano', txt: 'Quieto, grifo.', face: {}, hold: .3 },
  { t: 961.0, who: 'tarifa', mood: 'prisa', txt: '¡Cobro por adelantado!', face: { smirk: true }, hold: .2 },
  { t: 963.0, who: 'botones', mood: 'miedo', txt: 'No... suelto... el botón.', face: { wide: true }, hold: .3 },
  { t: 968.6, who: 'rosa', mood: 'prisa', txt: '¡Apártese!', face: { angry: true }, hold: .2 },
  { t: 970.0, who: 'lina', txt: 'No.', face: {}, hold: .4 },
  { t: 972.0, who: 'ramiro', mood: 'tecnico', txt: 'La llave.', hold: .6 },
  { t: 978.4, who: 'beige', txt: 'Agente. Somos diez.', face: { party: true }, hold: .4 },
  { t: 991.6, who: 'lina', mood: 'lento', txt: 'Medio cerrado, gotea.', face: {}, hold: .2 },
  { t: 993.6, who: 'ramiro', mood: 'tecnico', txt: 'Una vuelta más.', hold: .5 },
  { t: 1003.4, who: 'fermin', txt: 'Ya sé hacerlo.', face: { happy: true }, hold: .6 },
  /* la Junta */
  { t: 1064.2, who: 'junta', mood: 'grave', txt: 'Ha vuelto a no fallar.', hold: .6 },
  { t: 1068.4, who: 'junta', mood: 'grave', txt: 'Busquen otro grifo.', hold: 1.0 },
];
const LABELS2 = [
  { t0: 498.0, t1: 501.4, big: '22:40', small: 'PLAZA MAYOR', col: '#bfd4ff' },
  { t0: 634.6, t1: 637.6, big: '23:20', small: 'ESTACIÓN A.L.M.A.', col: '#ffd84a' },
  { t0: 710.6, t1: 713.6, big: '23:15', small: 'CUARTEL DE A.G.U.A.', col: '#8affd0' },
  { t0: 722.4, t1: 725.0, big: '23:20', small: 'LA RIBERA', col: '#bfd4ff' },
  { t0: 746.4, t1: 749.2, big: '23:30', small: 'EMBALSE DEL NORTE', col: '#bfd4ff' },
  { t0: 772.4, t1: 775.2, big: '23:40', small: 'BÓVEDA CAUDAL', col: '#ffd84a' },
  { t0: 826.4, t1: 829.4, big: '23:58', small: 'CAMINO DE LA PRESA', col: '#bfd4ff' },
  { t0: 840.6, t1: 843.6, big: '00:00', small: 'PRESA DEL NORTE', col: '#bfd4ff' },
  { t0: 1061.0, t1: 1063.6, big: 'CIUDAD REJILLA', small: 'LA JUNTA DE SINERGIA', col: '#c0c0c8' },
];
/* ---------- sonido nuevo ---------- */
/* la música de jefe final, de recreativa de 16 bits: bajo cuadrado en corcheas, arpegio, batería; La menor – Fa – Sol – Mi */
const JEFE_B = [45, 41, 43, 40], JEFE_AR = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]], JEFE_MEL = [76, 0, 74, 76, 79, 0, 76, 74, 72, 0, 71, 72, 74, 0, 71, 68];
function jefeMusica(E, a, b, o = {}) { const q = 60 / (o.bpm ?? 150) / 2, v = o.v ?? 1; let i = 0;
  for (let t = a; t < b - q; t += q, i++) { const bar = Math.floor(i / 16) % 4, st = i % 16, at0 = t;
    E.push([at0, at => { tone(NT(JEFE_B[bar] - 12 + (st % 2 ? 12 : 0)), at, q * .9, .045 * v, 'square'); }]);
    E.push([at0, at => { tone(NT(JEFE_AR[bar][st % 3] + 12), at, q * .5, .016 * v, 'square'); }]);
    if (st % 4 === 0) E.push([at0, at => thump(at, .55 * v, 70)]); if (st % 8 === 4) E.push([at0, at => noiseHit(at, .12, { type: 'bandpass', f: 1800, q: .7, vol: .12 * v })]); if (st % 2 === 1) E.push([at0, at => noiseHit(at, .03, { type: 'highpass', f: 7000, vol: .05 * v })]);
    if (o.mel !== false && i % 32 >= 16) { const n = JEFE_MEL[st]; if (n) E.push([at0, at => tone(NT(n), at, q * 1.6, .03 * v, 'pulse')]); } } }
function golpeP(at, v = 1) { thump(at, .7 * v, 90); noiseHit(at, .09, { type: 'bandpass', f: 1600, q: .8, vol: .18 * v }); }
function plocP(at, v = 1) { tone(700, at, .12, .05 * v, 'sine', 180); noiseHit(at, .1, { type: 'lowpass', f: 1400, vol: .1 * v }); splash(at + .02, .4 * v); }
function pfffP(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 2600, f2: 4800, q: .5, vol: .09 * v, atk: .02 }); }
function sirenaP(at, dur, v = 1) { for (let k = 0; k < dur / 1.2; k++) tone(620, at + k * 1.2, 1.2, .035 * v, 'sawtooth', 920); }
function tickP(at, v = 1) { tone(1200, at, .06, .04 * v, 'square'); }
function monedaP(at, v = 1) { tone(1568, at, .08, .05 * v, 'square'); tone(2093, at + .08, .3, .05 * v, 'square'); }
function joinP(at, v = 1) { [60, 64, 67, 72, 76, 79, 84].forEach((n, k) => tone(NT(n), at + k * .07, .16, .04 * v, 'square')); }
function telefonoP(at, dur, v = 1) { for (let k = 0; k < dur / 2; k++) for (let j = 0; j < 10; j++) tone(j % 2 ? 480 : 440, at + k * 2 + j * .05, .05, .03 * v, 'square'); }
function chorroP(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 900, f2: 1500, q: .4, vol: .14 * v, atk: .1 }); noiseHit(at, dur, { type: 'lowpass', f: 300, vol: .1 * v, atk: .1, brown: true }); }
function filmEventsV2() { const E = [], at = (t, f) => E.push([t, f]);
  /* prólogo: el teléfono de la Junta */ telefonoP && at(53.6, a => telefonoP(a, 2, .9)); at(64.6, a => { tone(300, a, .05, .05, 'square'); thump(a, .3, 200); });
  /* acto I: el cajón de Rosa */ at(148.6, a => { noiseHit(a, .4, { type: 'lowpass', f: 800, vol: .08 }); thump(a + .5, .3, 160); });
  /* el cajón (v4): se entreabre y se cierra; el timbre de debajo de la mesa; la puerta que nadie abre */ at(336.6, a => pad([38, 41, 45], a, 17, .6, 'sawtooth')); for (let t = 337; t < 354; t += 1.1) at(t, a => gotaP(a, .6));
  at(341.6, a => noiseHit(a, .5, { type: 'lowpass', f: 700, vol: .1 })); at(343.4, a => { noiseHit(a, .25, { type: 'lowpass', f: 500, vol: .12 }); thump(a + .2, .3, 160); });
  for (let k = 0; k < 6; k++) at(344.7 + k * .45, a => tone(196, a, .3, .035, 'square', 190)); at(348.4, a => thump(a, .6, 60));
  /* la revelación a mitad de película: el dorso de la factura; la tarjeta boca abajo se da la vuelta cuando Ramiro gira la primera rueda */
  at(646.6, a => paperFlip(a, 1)); at(647.2, a => pad([37, 40, 44], a, 4, .5, 'sawtooth')); at(649.6, a => thump(a, .7, 70)); at(738.6, a => { paperFlip(a, 1); spyChord(a + .3, .6, 1); });
  /* el epílogo: el cajón de cartas, por fin */ at(1026.2, a => pad([38, 41, 45], a, 16, .45)); at(1033.4, a => paperFlip(a, 1)); at(1040, a => mbox(69, a, .4)); at(1043.6, a => mbox(64, a, .4));
  /* la duda */ temaGrifo(E, 418.8, 428.4, { v: .5, organ: false }); at(421.6, a => pad([37, 40, 44], a, 6, .5, 'sawtooth'));
  /* la laguna */ for (const t of [483.4, 484.2, 485.0]) at(t, a => splash(a, .8)); at(486.8, a => truenoJ(a, 1)); at(488.4, a => noiseHit(a, 5.6, { type: 'bandpass', f: 1800, q: .4, vol: .03 }));
  /* el banco: casi mudo; la gota que rompe el reflejo; las ruedas; el silbido y la percusión de A.L.M.A. */
  at(498, a => pad([45, 48, 52], a, 24, .45)); at(510.4, a => gotaP(a, 2.2)); for (const [d, n] of [[514, 76], [518, 74], [522, 72]]) at(d, a => mbox(n, a, .3));
  for (let t = 532; t < 536.6; t += .28) at(t, a => noiseHit(a, .1, { type: 'lowpass', f: 300, vol: .08, brown: true })); at(BAN.SILBA, a => tone(2600, a, .9, .05, 'sine', 2900));
  for (let t = BAN.SILBA + 1, i = 0; t < LLE.A; t += .75, i++) at(t, a => thump(a, .3 + i * .03, 90));
  /* las llegadas, cada vez más deprisa: cada uno con su tema y la batería que acelera */
  motivoBaron(E, 551.6, .8); motivoTempano(E, 560.6, .8); motivoTarifa(E, 567.6, .8); valsDuplex(E, 573.4, 577.8, .8); hiloMusical(E, 578.4, 581.8, .5); valsCaudal(E, 582.4, 587.6, { v: .55, mayor: true });
  for (let t = LLE.A, q = .7; t < LLE.END; t += q, q = Math.max(.32, q * .985)) at(t, a => { thump(a, .35, 90); noiseHit(a + q / 2, .03, { type: 'highpass', f: 7000, vol: .03 }); });
  /* el plan */ at(638, a => { doorSlam(a, .5); }); at(640.4, a => pad([50, 53, 57], a, 14, .45)); golpe(E, 655.2, 673.2, { v: .6, motif: true, bpm: 112 }); for (let k = 0; k < 5; k++) at(655.6 + k * 3.2, a => { thump(a, .3, 300); tone(1800, a, .04, .02, 'square'); }); at(674.6, a => spyChord(a, .6, 1));
  /* en paralelo: la marcha de A.L.M.A. por debajo de todo */
  marchaALMA(E, 722, 784, { v: .55 }); marchaALMA(E, 800, 840, { v: .7, mel: true });
  for (let t = 711; t < 721; t += .45) at(t, a => stepTap(a, .5, 900)); at(713, a => pad([38, 41, 45], a, 9, .5, 'sawtooth'));
  at(724, a => megafonoJ(a, .8)); at(728, a => copiaP(a, 6, .7)); for (let t = 726; t < 734; t += .6) at(t, a => thump(a, .2, 140));
  for (const t of [738, 742, 761]) at(t, a => chirridoRueda(a, 2.6, .7)); at(739, a => inundaP(a, 7, .8)); at(743, a => inundaP(a, 3, .6)); at(762, a => inundaP(a, 9, 1));
  at(750, a => { tone(140, a, .4, .05, 'square'); }); at(752, a => { tone(110, a, .25, .04, 'square'); tone(90, a + .3, .25, .04, 'square'); }); at(756.6, a => cloth(a, .6, 1)); at(758, a => { secadorAP(a, 2, 1.4); whoosh(a, 2, 1.2, 300, 1800); boom(a + .1, .5); });
  at(768.6, a => cloth(a, .8, 1)); at(770, a => pad([45, 48, 52], a, 2.2, .7));
  at(773, a => { chirridoRueda(a, 3.6, .5); clang(a + 3.6, .7); }); at(774, a => noiseHit(a, 3, { type: 'bandpass', f: 1800, q: .4, vol: .03 }));
  at(784, a => { inundaP(a, 11, 1.2); bubbles(a + 2, 6, 1); }); at(788, a => cristalesP(a, .8)); for (const t of [787, 788.4, 789.6, 790.6]) at(t, a => { noiseHit(a, .2, { type: 'highpass', f: 3000, vol: .1 }); tone(80, a, .3, .05, 'square', 40); }); at(795, a => bubbles(a, 5, 1.2));
  at(803.6, a => pad([50, 54, 57, 62], a, 4, .6)); at(820.6, a => cloth(a, 1, 1)); at(821.2, a => { spyChord(a, .9, 2); neonP(a, 1, .6); }); at(823.8, a => quack(a, 1, 300));
  for (let t = 827; t < 839; t += .5) at(t, a => stepTap(a, .4, 700));
  /* la presa */ for (const t of [842.0, 870.4, 906.2, 936.6, 960.4]) at(t + .3, a => truenoJ(a, 1)); at(840.6, a => chirridoRueda(a, 2.4, .9)); at(841.4, a => { inundaP(a, 4.6, 1.2); boom(a + 1, .6); });
  jefeMusica(E, 846, 932.4, { v: .75 });
  peleaSonidos(at);
  at(866.6, a => copiaP(a, 1.8, 1)); for (let i = 0; i < 5; i++) at(868 + i * .4, a => quack(a, .6, 240)); at(886, a => secadorAP(a, 6, 1.2)); at(898.6, a => { for (let k = 0; k < 4; k++) quack(a + k * .3, .3, 180 - k * 20); });
  at(909, a => chorroP(a, 7, 1));
  at(932.6, a => { boom(a, 1); whoosh(a, 1.4, 1.2, 2000, 300); }); at(936, a => sirenaP(a, 10, 1)); for (let t = 940.4; t < 946; t += 1) at(t, a => gotaP(a, 1.4)); for (let k = 0; k < 5; k++) at(946 + k * .8, a => tickP(a, 1));
  at(950, a => { monedaP(a, 1.2); clang(a + .2, .4); }); at(951, a => joinP(a, 1)); at(952.4, a => joinP(a, 1.1));
  marchaALMA(E, 953, 975, { v: .9, mel: true }); at(953.2, a => secadorAP(a, 2, 1)); at(956, a => { clang(a, 1.2); boom(a, .5); }); at(959, a => hieloP(a, 1.4)); at(959.4, a => monedasP(a, 2, 1.2));
  for (let k = 0; k < 8; k++) at(962 + k * .35, a => tone(1400 + (k % 2) * 300, a, .1, .025, 'square')); at(968.6, a => whoosh(a, .5, .8, 600, 2200)); at(972.4, a => { whoosh(a, 1, 1, 900, 300); thump(a + .8, .7, 80); });
  at(976, a => chirridoRueda(a, 3, .8)); for (const [, , , t0] of RUEDA2) at(t0, a => { stepTap(a, 1, 900); tone(NT(62 + Math.round((t0 - 979) / 1.4) * 2), a + .2, .5, .03, 'triangle'); });
  at(988, a => chirridoRueda(a, 7, 1.4)); marchaALMA(E, 988, 995, { v: 1, mel: true }); at(995.2, a => { clacE(a, 1.6); boom(a + .1, .7); });
  at(997.7, a => gotaP(a, 2.4)); at(998.6, a => pad([50, 54, 57, 62, 66], a, 6, .9)); at(1003.4, a => thump(a, .5, 120)); at(1004.6, a => vitoresAP(a, 4, .6));
  /* la Junta */ at(1060.6, a => pad([36, 39, 43], a, 14, .5, 'sawtooth')); at(1061, a => telefonoP(a, 3, .7)); at(1070, a => thump(a, .6, 70));
  return E; }
