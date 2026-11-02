/* =====================================================================
   ¡PROTESTO! · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de la sala: do menor, 120, contrabajo en ostinato, caja con escobillas, piano picado y cuerdas que suben cuando el fiel se mueve
   · el alegato: silencio total antes del grito; luego el tema de Ramiro como marcha, que gana un instrumento con cada prueba
     (del bajo solo a la orquesta entera en «…Cuac»)
   · Trizas: un motivo frío de sintetizador con la trituradora de percusión; Fiel: el «clin» de las pesas y el mazo
   · los bocadillos (golpe grave y silbido; el de Teo, pequeño y desafinado, se desinfla), el tema de Rosa (de «¿Truco o pato?»),
     el hilo musical de Botones, la marcha de A.L.M.A., el tema roto de Ramiro
   · foley: murmullos, el timbre del ujier, papel, sellos, goteras, lluvia, el candado, el autobús, las cosquillas, «psss»
   ===================================================================== */
const SQ_PR = .5;   // la negra a 120
const SA_B = [36, 36, 43, 36, 39, 36, 43, 41], SA_CH = [[48, 51, 55], [44, 48, 51], [46, 50, 53], [43, 47, 50]], SA_MEL = [[0, 72, 1], [1, 75, 1], [2, 79, 2], [4, 80, 1], [5, 79, 1], [6, 75, 1], [7, 74, 1], [8, 71, 2], [10, 72, 4]];
function escobillaPR(at, v = 1) { noiseHit(at, .16, { type: 'bandpass', f: 4200, q: .6, vol: .035 * v, atk: .05, dest: AU.bM }); }
function temaSalaPR(E, a, b, o = {}) { const v = o.v ?? 1, q = SQ_PR;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4;
    for (let k = 0; k < 8; k++) { const at0 = t0 + k * q / 2; if (at0 >= b) break; E.push([at0, at => tri(SA_B[k] + (i === 1 ? -4 : i === 2 ? -2 : i === 3 ? -5 : 0), at, q * .4, .85 * v)]); if (k % 4 === 2) E.push([at0, at => escobillaPR(at, v)]); }
    if (o.piano !== false) for (const k of [1, 3]) if (t0 + k * q < b) E.push([t0 + k * q, at => { for (const n of SA_CH[i]) piano(n + 12, at, .32 * v); }]);
    if (o.cuerdas) E.push([t0, at => pad(SA_CH[i].map(n => n + 12 + (o.sube ? bar : 0) % 3), at, Math.min(q * 4, b - t0) + .1, .35 * v * (o.cuerdas === true ? 1 : o.cuerdas), 'sawtooth')]);
    if (o.mel) for (const [s, n, d] of SA_MEL) { if (Math.floor(s / 4) !== bar % 3) continue; const at0 = t0 + (s % 4) * q; if (at0 < b) E.push([at0, at => piano(n, at, .7 * v)]); } } }
/* el motivo de Trizas: tres notas frías y la trituradora a tiempo */
function trituraPR(at, dur = 1, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 520, q: 1.4, vol: .07 * v, atk: .03 }); for (let k = 0; k < dur * 14; k++) noiseHit(at + k / 14, .04, { type: 'bandpass', f: 1500 + hsh(k, at) * 900, q: 3, vol: .035 * v }); tone(78, at, dur, .05 * v, 'sawtooth', 70); }
function motivoTrizasPR(E, a, v = 1) { for (const [d, n] of [[0, 62], [.28, 61], [.56, 55], [1.1, 62]]) E.push([a + d, at => lead(n, at, .24, .32 * v, 'square')]); E.push([a + .02, at => trituraPR(at, .5, .7 * v)]); E.push([a, at => tri(38, at, 1.2, .6 * v)]); }
/* Su Señoría Fiel: el clin de las pesas y el mazo de madera */
function clinPR(at, v = 1) { tone(2240, at, .5, .03 * v, 'sine'); tone(3360, at + .005, .3, .012 * v, 'sine'); tone(1120, at, .25, .015 * v, 'triangle'); }
function mazoPR(at, v = 1) { thump(at, .9 * v, 110); noiseHit(at, .06, { type: 'bandpass', f: 900, q: 2, vol: .16 * v }); noiseHit(at + .01, .3, { type: 'lowpass', f: 400, vol: .08 * v, brown: true }); }
/* los bocadillos: golpe grave + silbido; el pequeño, desafinado; el que se desinfla */
function bocaPR(at, tam = 'm', v = 1) { if (tam === 'xl') { boom(at, 1.1 * v); whoosh(at - .25, .3, .9 * v, 300, 2600); for (const n of [43, 50, 55, 59]) lead(n, at, 1.3, .5 * v, 'sawtooth'); return; }
  if (tam === 'p') { tone(330, at, .2, .05 * v, 'square', 350); thump(at, .3 * v, 160); return; } whoosh(at - .15, .2, .5 * v, 500, 2400); thump(at, .6 * v, 120); for (const n of tam === 'f' ? [50, 56] : [55, 62]) lead(n, at, .5, .3 * v, 'square'); }
function desinflaPR(at, v = 1) { noiseHit(at, .9, { type: 'bandpass', f: 1400, f2: 300, q: 1, vol: .06 * v, atk: .05 }); tone(520, at, .9, .03 * v, 'triangle', 180); }
/* la prueba: el sello que cae y el papel */
function pruebaSonPR(at, v = 1) { whoosh(at, .35, .5 * v, 900, 3200); selloJ(at + .5, 1.2 * v); tone(1046, at + .5, .4, .03 * v, 'square'); }
function murmulloPR(at, dur = 1.6, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 600, q: .6, vol: .06 * v, atk: dur * .3, brown: true }); for (let k = 0; k < dur * 6; k++) tone(180 + hsh(k, at) * 160, at + k / 6, .12, .012 * v, 'triangle', 150 + hsh(k + 1, at) * 120); }
function gaspPR(at, v = 1) { noiseHit(at, .5, { type: 'bandpass', f: 1800, f2: 2600, q: .8, vol: .07 * v, atk: .05 }); }
function papelPRs(at, v = 1) { for (let k = 0; k < 5; k++) noiseHit(at + k * .05, .05, { type: 'highpass', f: 3000, vol: .04 * v }); }
function candadoPR(at, v = 1) { tone(2800, at, .05, .05 * v, 'square'); tone(1900, at + .06, .06, .04 * v, 'square'); thump(at + .05, .25 * v, 200); }
function psssPR(at, dur, v = 1) { for (let k = 0; k < dur * 3; k++) noiseHit(at + k / 3 + hsh(k, 3) * .1, .25, { type: 'highpass', f: 5000, vol: .03 * v, atk: .05 }); }
function cosquillasPR(at, dur, v = 1) { for (let k = 0; k < dur * 8; k++) tone(900 + (k % 3) * 220, at + k / 8, .06, .025 * v, 'square'); }
function cajaPR(at, v = 1) { thump(at, .4 * v, 140); noiseHit(at, .08, { type: 'bandpass', f: 700, vol: .06 * v }); }
/* las notas del hilo musical que se escapa del timbre */
function timbrePR(E, a, b, v = 1) { E.push([a, at => { tone(1318, at, .4, .04 * v, 'sine'); tone(1046, at + .35, .5, .04 * v, 'sine'); }]); hiloMusical(E, a + .7, b, .45 * v); }
/* el alegato: el tema de Ramiro como UNA marcha continua (en fase desde «Primero»); cada compás pide sus capas a capas(t) y los compases
   que caen en un hueco se callan sin reiniciar el tema (antes cada prueba volvía a empezar la melodía y se solapaba) */
function marchaAlegatoPR(E, a, b, capas, huecos = []) { const up = 0;
  for (let bar = 0; ; bar++) { const t0 = a + bar * SB * 4; if (t0 >= b - .05) break; if (huecos.some(([h0, h1]) => t0 + SB * 4 > h0 && t0 < h1)) continue; const o = capas(t0), v = o.v ?? .6;
    for (let q = 0; q < 8; q++) { const at0 = t0 + q * S8; if (at0 >= b) break;
      E.push([at0, at => tri(RBASS[q] + up + (bar % 4 === 2 ? -2 : bar % 4 === 3 ? -4 : 0), at, S8 * .8, .9 * v)]);
      if (o.drums) { if (q % 4 === 0) E.push([at0, at => nkick(at, .9 * v)]); if (q % 4 === 2) E.push([at0, at => nsnare(at, .8 * v)]); E.push([at0, at => nhat(at, (q % 2 ? .5 : .9) * v)]); if (q % 2) E.push([at0, at => tamb(at, .6 * v)]); }
      else if (o.hats) E.push([at0, at => nhat(at, (q % 2 ? .3 : .6) * v)]); }
    if (o.chords) E.push([t0, at => { for (const n of RCH[bar % 4]) lead(n + 12 + up, at, SB * .5, .25 * v, 'pulse'); }]);
    if (o.melody) for (const [st, n, d] of RRIFF) { if (Math.floor(st / 8) !== bar % 4) continue; const at0 = t0 + (st % 8) * S8; if (at0 >= b) continue;
      E.push([at0, o.box ? (at => mbox(n + 12 + up, at, .8 * v)) : (at => surf(n + up, at, Math.min(d * S8, b - at0), .9 * v, d > 1))]); } } }
/* ---------- la partitura ---------- */
function filmEventsPR() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* LA JUNTA: el órgano de Sinergia muy bajo; la trituradora en la oscuridad; el cajón */
  villain(E, QPRO.A + .4, QPRO.rrr, .35); at(QPRO.rrr, a => trituraPR(a, 2.6, 1)); at(QPRO.rrr + .2, a => { for (const n of [62, 61, 55]) lead(n, a + (n === 62 ? 0 : n === 61 ? .3 : .6), .3, .3, 'square'); });
  at(QPRO.cajon + .4, a => { noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .1 }); thump(a + .25, .7, 90); });
  /* TÍTULOS: el mazo a cámara lenta (un silbido que baja), el golpe y el bocadillo; el tema de la sala, una vez entero */
  at(QTTL.A + .4, a => whoosh(a, 2.8, .5, 2400, 300)); at(QTTL.A + 3.2, a => { mazoPR(a, 1.3); bocaPR(a, 'xl', 1); }); temaSalaPR(E, QTTL.A + 4.2, QTTL.END - .3, { v: .8, cuerdas: .7, mel: true });
  /* LA PLAZA: Próspero, los murmullos, los expedientes (cada uno con su golpe y su sello), la Carta en órgano */
  motivoTP(E, 'prospero', QPZA.pros - .2, .9); at(QPZA.murmullo, a => murmulloPR(a, 1.6, 1)); at(QPZA.expedientes + .4, a => pad([48, 55, 60], a, 3, .3));
  for (let i = 0; i < 6; i++) { const t0 = QPZA.montaje + i * 2.1; at(t0, a => papelPRs(a, .8)); at(t0 + .67, a => { thump(a, .9, 120); noiseHit(a, .06, { type: 'bandpass', f: 1800, vol: .1 }); quack(a + .02, .3, 380); }); at(t0 + .95, a => selloJ(a, 1.1)); at(t0 + 1.3, a => mbox([72, 76, 79, 84, 79, 76][i], a, .6)); }
  theme(E, QPZA.montaje, QPZA.montaje + 12.6, { drums: true, chords: false, box: true, v: .55 });
  at(QPZA.doyfe, a => tictacJ(a, 2.2, .4)); at(QPZA.beige + 1.4, a => boing(a)); at(QPZA.carta, a => organ([48, 55, 60, 64], a, 6, .35)); at(QPZA.art12 - .2, a => organ([53, 57, 60, 65], a, 4, .3));
  at(QPZA.rejilla, a => pad([45, 48, 51], a, 3, .4, 'sawtooth')); at(QPZA.murmullo2, a => murmulloPR(a, 1.3, 1.2)); motivoTP(E, 'prospero', QPZA.tres, 1);
  /* LA OBRA: la marcha de A.L.M.A. (hacen lo que mejor saben hacer) */
  marchaALMA(E, QOBR.A + .2, QOBR.timbre - .2, { v: .6 }); at(QOBR.duplex + .6, a => { for (let k = 0; k < 3; k++) noiseHit(a + k * .3, .2, { type: 'bandpass', f: 2000, vol: .05 }); }); at(QOBR.baron + 1.1, a => noiseHit(a, 1.2, { type: 'bandpass', f: 900, vol: .08, atk: .2 }));
  at(QOBR.tempano + .3, a => { for (let k = 0; k < 6; k++) mbox(96 - k * 2, a + k * .14, .4); }); for (let k = 0; k < 6; k++) at(QOBR.tarifa - .8 + k * .18, a => tone(1800, a, .03, .03, 'square'));
  timbrePR(E, QOBR.hilo, QOBR.hilo + 2.6, 1); at(QOBR.caudal, a => { thump(a, .5, 70); tone(196, a + .3, 1.2, .04, 'sine'); }); at(QOBR.cartel, a => { campanaTP(72, a, .6); vitoresTP(a + .2, 1.2, .4); }); at(QOBR.cartel + 1.7, a => boing(a));
  /* EL AUTOBÚS: el motor que llega, el freno, la puerta; Fiel con su clin; Trizas y su trituradora */
  at(QBUS.A + .4, a => noiseHit(a, 3.2, { type: 'lowpass', f: 300, vol: .14, atk: .6, brown: true })); at(QBUS.bus + 2.6, a => noiseHit(a, .9, { type: 'highpass', f: 2500, f2: 1200, vol: .1, atk: .02 })); at(QBUS.bus + 3, a => puertaBusJ(a, 1));
  at(QBUS.baja - .4, a => pad([45, 48, 52], a, 3.4, .35, 'sawtooth')); for (const m of [QBUS.fiel, QBUS.fiel + 3.4, QBUS.fiel + 5.4]) at(m - .1, a => clinPR(a, 1.2)); at(QBUS.fiel, a => { for (const [d, n] of [[0, 64], [.5, 67], [1, 71], [1.6, 69]]) mbox(n, a + d, .5); });
  motivoTrizasPR(E, QBUS.trizas, 1); at(QBUS.tritura, a => trituraPR(a, 1.4, 1.2)); at(QBUS.frase + 2.4, a => fallidoTP(a, .6)); at(QBUS.lina, a => pad([50, 53, 57], a, 4, .35)); at(QBUS.lina + 4.3, a => quack(a, .3, 300));
  /* A.L.M.A.: el tema de Rosa, tierno; Botones con su hilo musical; las miradas, en silencio con una caja de música */
  temaRosaTP(E, QALM.A + .4, QALM.botones - .4, { v: .5, strings: true }); timbrePR(E, QALM.botones, QALM.miradas, .7);
  at(QALM.miradas, a => { mbox(77, a, .5); mbox(72, a + 1.8, .45); mbox(74, a + 3.6, .5); }); at(QALM.miradas, a => pad([53, 57, 60], a, 5.6, .3));
  /* SE ABRE LA SESIÓN: el timbre del ujier (hilo musical), el mazo; el tema de la sala; Trizas; el pato */
  timbrePR(E, QSE1.timbre, QSE1.abre - .3, .8); at(QSE1.abre + .05, a => mazoPR(a, 1)); for (const m of [QSE1.abre - .3, QSE1.abre + 1.9]) at(m, a => clinPR(a));
  temaSalaPR(E, QSE1.abre + 1.2, QSE1.quien + 2, { v: .55, cuerdas: .6 }); motivoTrizasPR(E, QSE1.acusa - .2, .8); at(QSE1.traicion + .6, a => { stingerJ(a, .6); }); at(QSE1.pato + .9, a => quack(a, .4, 300)); at(QSE1.pato + 2.6, a => selloJ(a, .7));
  /* LA PRIMERA PROTESTA */ at(QPT1.protesto, a => bocaPR(a, 'p', 1)); at(QPT1.denegada, a => mazoPR(a, .8)); at(QPT1.denegada + .2, a => desinflaPR(a, 1)); at(QPT1.espina + 1, a => fallidoTP(a, .4));
  /* BOTONES: su hilo musical de fondo, cada planta con su «ding»; las cosquillas; el silencio */
  hiloMusical(E, QBOT.sube, QBOT.p6, .3); for (const m of [QBOT.p1, QBOT.p2, QBOT.pm1, QBOT.p3, QBOT.p4, QBOT.p5, QBOT.p6]) at(m, a => tone(1318, a, .5, .035, 'sine'));
  at(QBOT.p2 + 1.6, a => fallidoTP(a, .4)); timbrePR(E, QBOT.hilo, QBOT.hilo + 1.8, 1); motivoTrizasPR(E, QBOT.turno, .8); at(QBOT.pulsa, a => cosquillasPR(a, QBOT.todo + 1.8 - QBOT.pulsa, 1));
  at(QBOT.todo + 1.9, a => { stingerJ(a, 1); gaspPR(a, 1); }); at(QBOT.silencio + 1.6, a => pad([44, 47, 51], a, 4, .3, 'sawtooth')); at(QBOT.caja, a => cajaPR(a)); at(QBOT.etiqueta, a => { selloJ(a, 1); tone(196, a, .8, .04, 'triangle'); });
  /* LINA: el tema de la sala con cuerdas; la protesta de Valeria; la cámara sobre Ramiro */
  temaSalaPR(E, QLIN.A + .2, QLIN.oido, { v: .45, cuerdas: .5, piano: false }); motivoTP(E, 'lina', QLIN.fiesta - .2, .6); at(QLIN.traiciono, a => stingerJ(a, .7)); at(QLIN.valeria, a => bocaPR(a, 'm', .7));
  at(QLIN.ramiro, a => { pad([40, 47, 52], a, 3.4, .4, 'sawtooth'); tri(28, a, 3.4, .8); });
  /* SE SUSPENDE */ at(QSUS.mazo, a => mazoPR(a, 1.1)); at(QSUS.mazo + .4, a => pad([48, 51, 55], a, 3, .3));
  /* LA NOCHE: lluvia; el tema de Rosa en caja de música; la caja; las pruebas una a una (un mbox por hilo); «…Cuac» */
  temaRosaTP(E, QNOC.porque - 1, QNOC.lina, { v: .45 }); at(QNOC.lina, a => { for (const [d, n] of [[0, 79], [.6, 76], [1.2, 74]]) mbox(n, a + d, .4); }); at(QNOC.caudal, a => { thump(a, .5, 70); });
  at(QNOC.abre, a => cajaPR(a)); at(QNOC.nota, a => papelPRs(a, .8)); at(QNOC.poco, a => fallidoTP(a, .5)); at(QNOC.cajon, a => pad([45, 48, 52], a, 6, .35)); at(QNOC.agua, a => { gotaP(a, 1.2); gotaP(a + .5, 1); });
  at(QNOC.plast, a => { mbox(76, a, .4); mbox(79, a + .4, .4); }); at(QNOC.sale, a => { for (let k = 0; k < 6; k++) tone(800, a + k * .2, .04, .02, 'square'); });
  at(QNOC.cuac - .2, a => { pad([52, 55, 59], a, 3, .4); quack(a + .4, .35, 300); });
  /* BAJO LA LLUVIA: el motivo de Lina, solo en caja de música */
  /* LA LAGUNA: lluvia, el motivo de Lina; el salto (¡CHOF!) */ at(QLAG.A + .4, a => pad([45, 52, 57], a, 8, .25)); for (let k = 0; k < 2; k++) motivoTP(E, 'lina', QLAG.cree + k * 6.5, .55);
  at(QLAG.mira, a => { mbox(83, a, .4); mbox(79, a + .8, .35); mbox(76, a + 1.6, .3); }); at(QLAG.cuac + .2, a => quack(a, .35, 300)); at(QLAG.salta, a => whoosh(a, .5, .5, 600, 1800)); at(QLAG.salta + 1, a => { noiseHit(a, .8, { type: 'lowpass', f: 1800, f2: 400, vol: .2, atk: .01 }); thump(a, .6, 120); });
  /* EL BUCEO: bajo el agua todo suena hondo; el tema de Ramiro roto, en caja de música, muy lento; el cajón; las burbujas */
  at(QBUC.A, a => { pad([40, 47, 52], a, QBUC.asoma - QBUC.A, .4, 'sine'); tri(28, a, QBUC.asoma - QBUC.A, .5); }); temaRoto(E, QBUC.nada, QBUC.asoma - .6, .5);
  for (let t = QBUC.A + .3; t < QBUC.asoma - .5; t += .9) at(t, a => { tone(300 + hsh(t, 1) * 300, a, .08, .02, 'sine', 600 + hsh(t, 2) * 400); });
  at(QBUC.cajon + .4, a => { noiseHit(a, 1, { type: 'lowpass', f: 500, vol: .12, atk: .2, brown: true }); thump(a + .8, .4, 90); }); at(QBUC.coge + .3, a => { mbox(76, a, .5); mbox(83, a + .3, .5); });
  at(QBUC.asoma, a => { noiseHit(a, .6, { type: 'bandpass', f: 1200, vol: .1, atk: .02 }); }); at(QBUC.prueba, a => { for (const n of [64, 67, 71, 76]) mbox(n, a + (n - 64) * .04, .45); });
  /* EL FISCAL EN LA JAULA: Trizas; el coche; «vuelve a ser necesaria»; el clic; el silencio con las goteras y el tema de Rosa sin melodía */
  motivoTrizasPR(E, QFIS.entra, .7); at(QFIS.condenan, a => pad([44, 47, 51], a, 5, .3, 'sawtooth')); at(QFIS.coche + .4, a => papelPRs(a)); at(QFIS.necesaria, a => { for (const n of [53, 57, 60]) mbox(n + 12, a + (n - 53) * .1, .35); });
  at(QFIS.clic, a => candadoPR(a, 1.2)); at(QFIS.sale + .4, a => trituraPR(a, .6, .5)); for (let t = QFIS.sola; t < QFIS.END - .5; t += 1.5) at(t, a => gotaP(a, .9)); at(QFIS.sola, a => pad([41, 48, 53, 57], a, 13, .3));
  /* EL AMANECER */ at(QAMA.A + .3, a => pad([53, 57, 60, 64], a, QAMA.END - QAMA.A - .3, .5)); temaRosaTP(E, QAMA.A + .6, QAMA.papel, { v: .42 }); at(QAMA.manta + 2.4, a => { mbox(72, a, .45); mbox(77, a + .5, .45); }); at(QAMA.papel, a => papelPRs(a)); at(QAMA.papel + .3, a => stingerJ(a, .5));
  /* ROSA EN EL ESTRADO: lluvia; el tema de la sala con cuerdas que suben; el silencio de la pregunta; «…No»; la sala estalla */
  at(QEST.estrado + .1, a => clinPR(a)); temaSalaPR(E, QEST.sube, QEST.pregunta + 1.2, { v: .5, cuerdas: .7, sube: true }); at(QEST.pregunta + 1.6, a => tri(31, a, 4.4, .7));
  at(QEST.no, a => { piano(55, a, .5); piano(50, a + .9, .4); }); at(QEST.estalla, a => { murmulloPR(a, 1.8, 1.6); gaspPR(a, 1.2); }); at(QEST.orden, a => mazoPR(a, 1.2)); at(QEST.orden + .1, a => mazoPR(a + .35, 1));
  /* EL ALEGATO DEL FISCAL: su motivo, frío y seguro, sobre el ostinato */ temaSalaPR(E, QALF.A, QALF.END, { v: .5, piano: false, cuerdas: .5 }); motivoTrizasPR(E, QALF.quien, .9);
  /* ¡PROTESTO!: silencio total (nada suena en el último segundo y medio); el grito; luego la marcha que crece */
  at(QPRT.protesto, a => bocaPR(a, 'xl', 1.2)); at(QPRT.eco, a => { gaspPR(a, 1); murmulloPR(a + .2, .8, .8); }); at(QPRT.clin, a => { clinPR(a, 1.4); clinPR(a + .3, 1); });
  at(QPRT.baja, a => { for (let k = 0; k < 4; k++) tone(800, a + k * .25, .04, .02, 'square'); });
  at(QPRT.art1 - .2, a => organ([52, 59, 64], a, 3.2, .35)); at(QPRT.tritura, a => trituraPR(a, .9, 1.2)); motivoTrizasPR(E, QPRT.conciencia, .8);
  for (const [m, i] of [[QPRT.pA, 0], [QPRT.pB, 1], [QPRT.pC, 2], [QPRT.pD, 3]]) at(m, a => pruebaSonPR(a, 1));
  marchaAlegatoPR(E, QPRT.uno, QPRT.final + 2, t => t < QPRT.pA ? { hats: true, v: .5 } : t < QPRT.pB ? { hats: true, melody: true, box: true, v: .55 } : t < QPRT.pC ? { drums: true, melody: true, box: true, v: .6 }
    : t < QPRT.pD ? { drums: true, chords: true, melody: true, box: true, v: .62 } : t < QPRT.gasp ? { drums: true, chords: true, melody: true, v: .66 } : { chords: true, melody: true, box: true, v: .5 }, [[QPRT.gasp, QPRT.cuatro]]);
  at(QPRT.abrio + .4, a => trituraPR(a, .6, .7));
  at(QPRT.manip, a => { boom(a, .8); for (const n of [40, 47, 52, 56]) lead(n, a, 1.2, .4, 'sawtooth'); });
  at(QPRT.gasp, a => gaspPR(a, 1.4)); at(QPRT.protT, a => bocaPR(a, 'f', 1)); at(QPRT.denT, a => mazoPR(a, 1.2)); at(QPRT.denT + .1, a => desinflaPR(a, .8)); at(QPRT.denT + 1.4, a => { tone(240, a, .6, .05, 'square', 90); noiseHit(a, .4, { type: 'bandpass', f: 600, vol: .08 }); });
  at(QPRT.final + 2.2, a => pad([52, 59, 64, 67], a, 3, .35));
  at(QPRT.cuac, a => { quack(a + .1, .4, 300); for (const n of [40, 52, 59, 64, 67, 71]) lead(n, a + .4, 1.6, .28, 'sawtooth'); boom(a + .4, .5); });
  at(QPRT.aguja, a => { for (let k = 0; k < 10; k++) tone(1100 + (k % 2) * 60, a + k * .4, .05, .02, 'square'); clinPR(a + 1.6, 1); clinPR(a + 4.2, 1.3); }); at(QPRT.aguja + 1.6, a => tri(28, a, 3.6, .8));
  /* EL VEREDICTO: el silencio; el mazo; «No culpable»: el sol, los vítores y el tema de Rosa mezclado con el de Ramiro en mayor */
  at(QVER.mazo, a => mazoPR(a, 1.4)); at(QVER.noculpable + .6, a => { for (const n of [52, 56, 59, 64, 68]) lead(n, a, 1.8, .26, 'sawtooth'); campanaTP(76, a, .7); });
  at(QVER.estalla, a => vitoresTP(a, 2.8, .9)); temaRosaTP(E, QVER.estalla + .2, QVER.pros, { v: .55, strings: true, up: 0 });
  motivoTP(E, 'prospero', QVER.pros, .8); at(QVER.nongrata, a => { selloJ(a, 1.2); vitoresTP(a + .3, 1.4, .6); }); at(QVER.miran, a => { tone(196, a, .4, .04, 'triangle'); tone(185, a + .4, .5, .04, 'triangle'); });
  theme(E, QVER.planes, QVER.carpeta, { drums: false, box: true, v: .45 }); at(QVER.carpeta, a => trituraPR(a, 1.6, 1.3)); motivoTrizasPR(E, QVER.prisa + .2, .7);
  /* EL EPÍLOGO: lluvia y goteras; el tema de Rosa; el secreto (psss); «…Ahora sí»; la bombilla */
  temaRosaTP(E, QEPI.A + 1, QEPI.fervor - .4, { v: .4 });
  motivoTP(E, 'valeria', QEPI.fervor, .5); at(QEPI.susurro, a => psssPR(a, 3.2, 1)); at(QEPI.que, a => { boing(a); }); at(QEPI.mira, a => { mbox(72, a, .5); mbox(76, a + 1.3, .5); mbox(79, a + 2.6, .55); pad([60, 64, 67], a, 4, .25); });
  at(QEPI.mejor, a => partyHorn(a + 1.3)); temaRosaTP(E, QEPI.arrep, QEPI.final + 3, { v: .42, strings: true }); at(QEPI.final + 2.4, a => { noiseHit(a, .05, { type: 'bandpass', f: 1500, vol: .05 }); tone(60, a, .3, .03, 'sine'); });
  for (let t = QEPI.final; t < QEPI.END; t += 1.6) at(t, a => gotaP(a, .7));
  /* LA JUNTA: el órgano; la gota; el cajón */ villain(E, QJUN.A + .2, QJUN.gota, .35); at(QJUN.gota + 1.2, a => gotaP(a, 2)); at(QJUN.gota + 1.8, a => { noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .1 }); thump(a + .25, .7, 90); });
  /* EL CARTEL: el bocadillo y el tema de la sala, en mayor y con todo */ at(QCAR.A + 1.6, a => bocaPR(a, 'xl', 1)); theme(E, QCAR.A + 2.2, QCAR.END - 1, { drums: true, chords: true, v: .7 });
  return E;
}
function filmAudioInitPR() { AU.vol = 2.95;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('lluvia', AU.white, 'bandpass', 2600, .5); auBed('calle', AU.brown, 'bandpass', 380, .7); }
function lugarPR(t) { if (t < QPRO.END) return 'junta'; if (t < QTTL.END) return 'tit'; if (t < QOBR.A) return 'plaza'; if (t < QBUS.A) return 'sala'; if (t < QALM.A) return 'plaza'; if (t < QSE1.A) return 'alma';
  if (t < QNOC.A) return 'sala'; if (t < QLAG.A) return 'almaLl'; if (t < QBUC.A) return 'calleLl'; if (t < QFIS.A) return win(t, QBUC.A, QBUC.asoma) ? 'agua' : 'calleLl'; if (t < QEST.A) return 'almaLl'; if (t < QVER.noculpable + 2) return 'salaLl'; if (t < QEPI.A) return 'sala';
  if (t < QJUN.A) return win(t, QEPI.fervor, QEPI.arrep) ? 'calleLl' : 'almaLl'; if (t < QJUN.END) return 'junta'; return 'fin'; }
/* los ambientes, muy por debajo de la música (la lección de «¿Truco o pato?») */
const AMB_PR = .12;
function filmBedsPR(t, n) { const P = lugarPR(t), k = AMB_PR, silencio = win(t, QALF.END - 1.4, QPRT.protesto) ? 0 : 1;
  bedSet('hiss', .003 * k, n); bedSet('room', (/sala|alma|junta/.test(P) ? .04 : 0) * k * silencio, n); bedSet('gente', (P === 'plaza' ? .05 : /sala/.test(P) ? .02 : 0) * k * silencio, n);
  bedSet('lluvia', (/Ll/.test(P) ? (P === 'calleLl' ? .09 : .05) : 0) * k * silencio, n); bedSet('calle', (P === 'plaza' || P === 'calleLl' ? .03 : 0) * k, n); }
