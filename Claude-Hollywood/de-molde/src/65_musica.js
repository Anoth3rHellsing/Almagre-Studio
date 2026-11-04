/* =====================================================================
   DE MOLDE · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de Cícero: un vals lento en fa mayor (I–vi–IV–V), piano y acordeón, con la percusión de los tipos de plomo
     (el clic de cada letra en el componedor) en el segundo y el tercer tiempo. En menor (re menor) en la llamada y el paseo;
     despacio y solo de piano en lo agridulce; entero, con cuerdas y caja, al amanecer y en el cartel;
   · la marcha del alcalde (bombo, caja y metales cuadrados) en las obras; el motivo de Próspero (de «¿Truco o pato?»);
   · la batalla que no llega en la presa: tambores graves y un ostinato que sube… y se corta en seco con el ¡CLONC!; un pájaro;
   · foley: la prensa (husillo, golpe, papel), el plomo que hierve, el teléfono, el autobús, el camión, las olas, la calle,
     la plaza, los rumores, el viento del cañón, la chispa del cable.
   ===================================================================== */
const VQ_MO = .62;   // la negra del vals (≈ 97 por minuto, en 3/4)
const VCH_MO = { mayor: [[41, [53, 57, 60]], [38, [50, 53, 57]], [46, [50, 53, 58]], [36, [52, 55, 60]]], menor: [[38, [50, 53, 57]], [46, [50, 53, 58]], [43, [50, 55, 58]], [45, [52, 57, 61]]] };
/* la melodía: [corchea dentro de las cuatro barras, nota, corcheas de duración] (fa mayor; en menor se baja con la tabla) */
const VMEL_MO = [[0, 72, 2], [2, 69, 2], [4, 65, 2], [6, 67, 2], [8, 69, 2], [10, 70, 2], [12, 74, 3], [15, 72, 1], [16, 70, 2], [18, 69, 2], [20, 67, 4]];
const MENOR_MO = { 72: 69, 69: 65, 65: 62, 67: 64, 70: 67, 74: 70, 77: 74, 76: 73 };
function clicTipoMO(at, v = 1) { tone(3400 + hsh(at * 7, 3) * 600, at, .018, .045 * v, 'square'); noiseHit(at, .025, { type: 'bandpass', f: 5200, q: 2, vol: .035 * v }); }
function acordeonMO(ns, at, dur, v = 1) { for (const n of ns) { lead(n, at, dur, .07 * v, 'square'); lead(n + .08, at, dur, .05 * v, 'sawtooth'); } }
function temaCiceroMO(E, a, b, o = {}) { const q = VQ_MO / (o.vel ?? 1), v = o.v ?? 1, CH = o.menor ? VCH_MO.menor : VCH_MO.mayor, up = o.up ?? 0;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const [bs, ch] = CH[bar % 4];
    E.push([t0, at => tri(bs + up, at, q * .9, .8 * v)]);
    for (const k of [1, 2]) if (t0 + k * q < b) { if (o.acordeon !== false) E.push([t0 + k * q, at => acordeonMO(ch.map(n => n + up), at, q * .6, .7 * v)]); if (o.piano) E.push([t0 + k * q, at => { for (const n of ch) piano(n + 12 + up, at, .2 * v); }]); }
    if (o.clics !== false) for (const k of [1, 2]) if (t0 + k * q < b) E.push([t0 + k * q, at => clicTipoMO(at, .9 * v)]);
    if (o.caja) { E.push([t0, at => nkick(at, .6 * v)]); for (const k of [1, 2]) E.push([t0 + k * q, at => nhat(at, .6 * v)]); }
    if (o.cuerdas) E.push([t0, at => pad(ch.map(n => n + 12 + up), at, Math.min(q * 3, b - t0) + .1, .3 * v * (o.cuerdas === true ? 1 : o.cuerdas))]);
    if (o.mel !== false) for (const [st, n, d] of VMEL_MO) { if (Math.floor(st / 6) !== bar % 4) continue; const at0 = t0 + (st % 6) * q / 2; if (at0 >= b) continue; const nn = (o.menor ? (MENOR_MO[n] ?? n - 3) : n) + up;
      E.push([at0, o.caja2 ? (at => mbox(nn, at, .8 * v)) : (at => piano(nn, at, .75 * v))]); } } }
/* la marcha del alcalde (sus obras): bombo y caja, tuba y metales cuadrados en do mayor */
const MCH_MO = [[48, [60, 64, 67]], [53, [60, 65, 69]], [55, [59, 62, 67]], [48, [60, 64, 67]]];
function marchaMO(E, a, b, v = 1) { const q = .5; for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const [bs, ch] = MCH_MO[bar % 4];
    for (let k = 0; k < 4; k++) { const at0 = t0 + k * q; if (at0 >= b) break; E.push([at0, at => tri(k % 2 ? bs + 7 : bs, at, q * .5, .8 * v)]); E.push([at0, at => (k % 2 ? nsnare : nkick)(at, .7 * v)]); if (k % 2) E.push([at0, at => { for (const n of ch) lead(n, at, q * .4, .12 * v, 'square'); }]); }
    if (bar % 2 === 0) for (const [d, n] of [[0, 72], [.5, 76], [1, 79], [1.5, 76]]) if (t0 + d < b) E.push([t0 + d, at => lead(n, at, .4, .14 * v, 'sawtooth')]); } }
/* la batalla que no llega: tambores graves, ostinato que sube; se corta en seco en «fin» */
function batallaMO(E, a, fin, v = 1) { for (let k = 0; ; k++) { const t0 = a + k * .4; if (t0 >= fin - .05) break; const u = (t0 - a) / (fin - a);
    E.push([t0, at => tri([38, 38, 41, 38, 43, 41, 38, 36][k % 8] + Math.floor(u * 3) * 2, at, .32, (.6 + u * .5) * v)]); if (k % 2 === 0) E.push([t0, at => thump(at, (.5 + u * .6) * v, 70)]); if (k % 8 === 7) E.push([t0, at => nsnare(at, .8 * v)]); }
  E.push([a, at => pad([50, 53, 57], at, fin - a, .3 * v, 'sawtooth')]); }
/* ---------- foley ---------- */
function prensaGolpeMO(at, v = 1) { creak(at, .5 * v); thump(at + .35, 1.1 * v, 70); noiseHit(at + .35, .08, { type: 'bandpass', f: 900, q: 1.5, vol: .1 * v }); }
function timbreMovilMO(at, n = 3, v = 1) { for (let k = 0; k < n; k++) for (const [d, f] of [[0, 1568], [.12, 2093], [.24, 1760], [.36, 2349]]) tone(f, at + k * 1.0 + d, .1, .045 * v, 'square'); }
function clinPagoMO(at, v = 1) { tone(1760, at, .2, .05 * v, 'sine'); tone(2637, at + .14, .5, .05 * v, 'sine'); }
function cuelgaMO(at, v = 1) { for (let k = 0; k < 3; k++) tone(480, at + k * .3, .18, .035 * v, 'square'); }
function motorMO(at, dur, v = 1, f = 90) { noiseHit(at, dur, { type: 'lowpass', f: 260, vol: .1 * v, atk: .4, brown: true }); tone(f, at, dur, .05 * v, 'sawtooth', f * .9); }
function frenoMO(at, v = 1) { noiseHit(at, .7, { type: 'bandpass', f: 3200, f2: 2400, q: 6, vol: .04 * v, atk: .05 }); noiseHit(at + .6, .3, { type: 'highpass', f: 2000, vol: .05 * v }); }
function puertaBusMO(at, v = 1) { noiseHit(at, .4, { type: 'bandpass', f: 1800, q: .8, vol: .06 * v, atk: .02 }); thump(at + .38, .4 * v, 160); }
function hierveMO(at, dur, v = 1) { for (let k = 0; k < dur * 10; k++) noiseHit(at + k / 10 + hsh(k, at) * .08, .04, { type: 'bandpass', f: 900 + hsh(k, 2) * 900, q: 4, vol: .03 * v }); noiseHit(at, dur, { type: 'lowpass', f: 400, vol: .04 * v, atk: .3, brown: true }); }
function chorroAireMO(at, dur, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 700, f2: 1400, q: .7, vol: .09 * v, atk: .15 }); }
function chispaMO(at, v = 1) { noiseHit(at, .4, { type: 'highpass', f: 3000, vol: .12 * v }); for (let k = 0; k < 8; k++) tone(2000 + hsh(k, 9) * 3000, at + k * .03, .03, .03 * v, 'square'); boom(at + .05, .6 * v); }
function clongMO(at, v = 1) { thump(at, 1.2 * v, 60); tone(110, at, 1.4, .1 * v, 'square', 70); noiseHit(at, .5, { type: 'bandpass', f: 600, q: 2, vol: .1 * v }); }
function rumorMO(at, dur = 1.6, v = 1) { noiseHit(at, dur, { type: 'bandpass', f: 600, q: .6, vol: .06 * v, atk: dur * .3, brown: true }); for (let k = 0; k < dur * 6; k++) tone(180 + hsh(k, at) * 160, at + k / 6, .12, .012 * v, 'triangle', 150 + hsh(k + 1, at) * 120); }
function campanaDiaMO(at, v = 1) { campanaTP(72, at, .6 * v); campanaTP(79, at + .3, .4 * v); }
/* ---------- la partitura ---------- */
function filmEventsMO() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO: el tema tranquilo (piano y tipos); el móvil; el autobús; el camión y el sello de VENDIDO */
  temaCiceroMO(E, QPRO.A + .6, QPRO.suena, { v: .55, acordeon: false, piano: true }); at(QPRO.suena, a => timbreMovilMO(a, 2, 1));
  temaCiceroMO(E, QPRO.cuelgan, QPRO.camion - .4, { v: .4, acordeon: true });
  at(QPRO.cuelgan + .6, a => motorMO(a, 2.4, 1)); at(QPRO.bus + 2.2, a => frenoMO(a, 1)); at(QPRO.bus + 2.4, a => puertaBusMO(a, 1)); at(QPRO.hasta + 3.0, a => puertaBusMO(a, .8)); at(QPRO.arranca, a => motorMO(a, 3.6, 1.2, 80));
  at(QPRO.camion - 1.0, a => motorMO(a, 2.8, 1.1, 70)); at(QPRO.camion + 1.4, a => frenoMO(a, .8)); at(QPRO.camion + 1.6, a => { noiseHit(a, .3, { type: 'bandpass', f: 500, vol: .1 }); thump(a + .2, .6, 100); });
  at(QPRO.vendido, a => { selloJ(a, 1.6); for (const n of [50, 53, 57]) lead(n, a + .1, 2.2, .14, 'sawtooth'); });
  /* TÍTULOS: una letra que cae (clic) por cada tipo; el golpe de la prensa; el tema entero y alegre */
  for (let i = 0; i < 8; i++) at(QTTL.A + i * .42 + .2, a => clicTipoMO(a, 1.4)); at(QTTL.A + 5.2, a => prensaGolpeMO(a, 1.3)); at(QTTL.A + 5.7, a => paperFlip(a, 1.2));
  temaCiceroMO(E, QTTL.A + 5.8, QTTL.END - .2, { v: .75, caja: true, cuerdas: .6 });
  /* EL QUIOSCO: la calle; un piano triste; la gota del Eco mojado */
  temaCiceroMO(E, QKIO.A + .4, QKIO.END - .4, { v: .32, menor: true, acordeon: false, piano: true, clics: false }); for (let k = 0; k < 5; k++) at(QKIO.ultimo + 1 + k * 1.4, a => gotaP(a, .8));
  /* LA PLAZA: Próspero; la libreta (lápiz); «¡Hacen falta manos!»: la marcha y los vítores */
  motivoTP(E, 'prospero', QPZA.pros - .2, .9); for (const k of ['uno', 'dos', 'tres']) at(QPZA[k], a => { noiseHit(a, .5, { type: 'bandpass', f: 3000, q: 1, vol: .03, atk: .05 }); });
  at(QPZA.tres + 3.2, a => tictacJ(a, 2.0, .4)); at(QPZA.alzan, a => vitoresTP(a, 2.4, .8)); marchaMO(E, QPZA.manos, QPZA.END, .6);
  /* LOS TURISTAS: el autobús, la puerta; el folleto (papel); el tema de Fermín */
  at(QBUS.A + .2, a => motorMO(a, 3, 1.1)); at(QBUS.bus + 2.6, a => frenoMO(a, 1)); at(QBUS.bus + 3.0, a => puertaBusMO(a, 1)); motivoTP(E, 'fermin', QBUS.turistas, .7);
  at(QBUS.lee, a => paperFlip(a, 1.2)); temaCiceroMO(E, QBUS.tinta, QBUS.END - .3, { v: .45, caja2: true, clics: true });
  /* LA PLAYA: el tema ligero; el móvil; la llamada sin música; el clin; las olas solas y el gorro que se lleva el viento */
  temaCiceroMO(E, QPLY.A + .4, QPLY.suena, { v: .5, caja2: true, cuerdas: .4 }); at(QPLY.suena, a => timbreMovilMO(a, 2, 1));
  at(QPLY.novuelvas, a => { tri(41, a, 3, .6); pad([53, 56, 60], a, 4, .25, 'sawtooth'); }); at(QPLY.clin, a => clinPagoMO(a, 1)); at(QPLY.cinco + .4, a => piano(57, a, .6)); at(QPLY.cuelgan, a => cuelgaMO(a, 1));
  at(QPLY.silencio + 2.0, a => whoosh(a, 1.4, .6, 600, 1800)); for (let k = 0; k < 3; k++) at(QPLY.silencio + 1 + k * 1.7, a => chirp(a, 1.2));
  /* EL PASEO: el tema en menor, despacio; la obra (golpes de pala); los villanos (Beige y Témpano); el cartel: COMPLETO; la fuente */
  temaCiceroMO(E, QPAS.A + .4, QPAS.fuente, { v: .5, menor: true, vel: .85, acordeon: true, clics: false }); for (let k = 0; k < 6; k++) at(QPAS.fermin - 1 + k * .55, a => { thump(a, .4, 180); noiseHit(a, .06, { type: 'bandpass', f: 2000, vol: .05 }); });
  motivoTP(E, 'beige', QPAS.beige - .4, .5); at(QPAS.cartel + 1.6, a => selloJ(a, 1.4)); temaCiceroMO(E, QPAS.fuente + .6, QPAS.END, { v: .4, menor: true, vel: .7, acordeon: false, piano: true, clics: false });
  /* LA PREGUNTA: Próspero; el pensamiento (un acorde gris); NON GRATA (sello); el silencio; «…Yo» y el tema que empieza bajito; «Pues hacemos otra» en mayor */
  motivoTP(E, 'prospero', QPRE.pros - .2, .7); at(QPRE.piensa, a => pad([48, 51, 54], a, 3, .25, 'sawtooth')); at(QPRE.nongrata + .4, a => selloJ(a, 1.4)); at(QPRE.oye, a => mbox(84, a, .5));
  at(QPRE.yo, a => piano(65, a, .8)); temaCiceroMO(E, QPRE.giran, QPRE.otra, { v: .3, acordeon: false, piano: true, clics: false });
  at(QPRE.otra, a => { for (const n of [53, 57, 60, 65]) lead(n, a, 2.4, .12, 'sawtooth'); campanaTP(77, a, .5); }); temaCiceroMO(E, QPRE.otra + .6, QPRE.END, { v: .5, cuerdas: .5 });
  /* DESDE CERO: la marcha y el tema del vals alternados; la prensa que llega (arrastre); el plomo que hierve; el aire del Barón; las campanas de cada día */
  marchaMO(E, QOBR.A + .4, QOBR.dia2 - .3, .5); at(QOBR.obra, a => noiseHit(a, 2.4, { type: 'lowpass', f: 300, vol: .08, atk: .2, brown: true })); at(QOBR.plomo + .4, a => hierveMO(a, 4.2, 1)); at(QOBR.fuu, a => chorroAireMO(a, 2.4, 1));
  at(QOBR.cuela, a => noiseHit(a, 1.0, { type: 'highpass', f: 2500, vol: .06, atk: .05 })); at(QOBR.dia2, a => campanaDiaMO(a)); temaCiceroMO(E, QOBR.dia2 + .4, QOBR.dia3 - .3, { v: .55, caja2: false, clics: true, cuerdas: .3 });
  for (let k = 0; k < 4; k++) at(QOBR.compone + k * .5, a => clicTipoMO(a, 1.6)); at(QOBR.sello, a => prensaGolpeMO(a, .9)); at(QOBR.reves, a => boing(a, .6));
  at(QOBR.dia3, a => campanaDiaMO(a)); marchaMO(E, QOBR.dia3 + .4, QOBR.END, .55); at(QOBR.placa, a => { vitoresTP(a, 2.4, .9); for (const n of [60, 64, 67, 72]) lead(n, a, 1.6, .14, 'sawtooth'); });
  /* LA PRESA: la batalla que no llega, cortada por el ¡CLONC!; el silencio, el pájaro; «¿Ya?»: un boing; Ramiro se va */
  batallaMO(E, QPRS.A + .4, QPRS.clonc, .7); at(QPRS.clonc, a => { clongMO(a, 1.2); chispaMO(a + .1, 1); }); at(QPRS.nada + 1.4, a => chirp(a, 1.4)); at(QPRS.nada + 3.4, a => chirp(a, 1));
  at(QPRS.ya + .6, a => boing(a, .5)); theme(E, QPRS.dormir, QPRS.END - .2, { drums: false, chords: true, box: true, v: .35 });
  /* EL APAGÓN: un zumbido que se apaga; la radio muerta (estática); los rumores; «¡Calma!» */
  at(QAPA.A + .2, a => { tone(100, a, 1.6, .06, 'sawtooth', 30); noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .08 }); }); at(QAPA.muerta, a => noiseHit(a, 1.4, { type: 'bandpass', f: 2400, q: .5, vol: .05 }));
  at(QAPA.ataque, a => rumorMO(a, 3.6, 1.2)); at(QAPA.enchufa, a => { piano(65, a, .6); piano(72, a + .4, .5); });
  /* LA IMPRENTA A OSCURAS: el tema despacio con los tipos de ritmo (la cadena); la palanca entre todos (tres golpes); el primer pliego: acorde mayor */
  temaCiceroMO(E, QIMP.A + .6, QIMP.tinta, { v: .45, vel: .9, acordeon: true, clics: true }); for (let k = 0; k < 24; k++) at(QIMP.cadena + .6 + k * .38, a => clicTipoMO(a, 1.2));
  at(QIMP.pipa - .2, a => boing(a, .4)); at(QIMP.tinta, a => { noiseHit(a, 1.6, { type: 'bandpass', f: 1200, q: 1, vol: .04, atk: .3 }); });
  for (let k = 0; k < 3; k++) at(QIMP.tiran + k * .7, a => { creak(a, .5); thump(a + .2, .7, 90); }); at(QIMP.pliego - .1, a => prensaGolpeMO(a, 1.3)); at(QIMP.pliego + .3, a => paperFlip(a, 1.4));
  at(QIMP.seleee, a => { for (const n of [53, 57, 60, 65, 69]) lead(n, a, 2.6, .12, 'sawtooth'); campanaTP(77, a, .5); }); temaCiceroMO(E, QIMP.tendido, QIMP.END, { v: .55, cuerdas: .5 });
  /* EL REPARTO: los niños que corren (pasos rápidos); la plaza a la luz de las velas: el tema en caja de música */
  for (let k = 0; k < 16; k++) at(QREP.corren + k * .16, a => stepTap(a, .5, 1600)); temaCiceroMO(E, QREP.lee, QREP.END, { v: .4, caja2: true, acordeon: false, clics: false, cuerdas: .4 });
  /* EL AMANECER: el arranque de la turbina (un zumbido que sube); las luces (un acorde por farola); el tema entero, con cuerdas y caja */
  at(QAMA.turbina, a => { tone(40, a, 5.4, .08, 'sawtooth', 120); noiseHit(a, 5, { type: 'lowpass', f: 200, f2: 900, vol: .06, atk: 2 }); }); for (let k = 0; k < 6; k++) at(QAMA.luces + k * .6, a => mbox([65, 69, 72, 77, 81, 84][k], a, .7));
  at(QAMA.luces, a => vitoresTP(a + 2.4, 2.6, .8)); temaCiceroMO(E, QAMA.luz, QAMA.END + .3, { v: .7, caja: true, cuerdas: .8 });
  /* EL PRIMER EJEMPLAR: la caja registradora del quiosco; la moneda que cae; «Seis»: dos notas */
  temaCiceroMO(E, QCIE.A + .4, QCIE.END - .4, { v: .5, caja2: true, cuerdas: .3 }); at(QCIE.paga, a => { tone(2600, a, .1, .05, 'square'); tone(1300, a + .1, .3, .04, 'sine'); }); at(QCIE.junta + .7, a => { tone(2093, a, .4, .06, 'sine'); tone(3136, a + .02, .3, .03, 'sine'); thump(a, .2, 600); });
  at(QCIE.lee, a => paperFlip(a, 1)); motivoTP(E, 'prospero', QCIE.bienvenido, .6);
  /* RADIO MEDIALUNA: la sintonía (el motivo de Lola), el pop bajito; el periódico (papel); el contador: un arpegio que sube; la calle con sus radios: el tema en caja de música */
  at(QRAD.A + .4, a => { for (let k = 0; k < 4; k++) tone(880 + k * 220, a + k * .09, .08, .04, 'square'); }); motivoTP(E, 'lola', QRAD.holi - .4, .7); temaCiceroMO(E, QRAD.holi + 1.8, QRAD.oyentes, { v: .32, caja2: true, clics: false, acordeon: false, piano: true });
  at(QRAD.hoja, a => paperFlip(a, 1.3)); for (let k = 0; k < 10; k++) at(QRAD.oyentes + k * .22, a => mbox(72 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][k], a, .6)); at(QRAD.oyentes + 2.3, a => { vitoresTP(a, 1.6, .6); campanaTP(84, a, .4); });
  temaCiceroMO(E, QRAD.senor, QRAD.END, { v: .5, caja2: true, cuerdas: .4 });
  /* LA COLA: el tema con caja, alegre; la caja registradora en cada compra; «Se acabaron»: un boing; «el doble»: el motivo de Próspero */
  temaCiceroMO(E, QCOL.A + .4, QCOL.acabaron - .2, { v: .55, caja: true, cuerdas: .3 }); for (let k = 0; k < 7; k++) at(QCOL.cola + 1 + k * 1.9, a => { tone(2600, a, .08, .035, 'square'); tone(1300, a + .08, .2, .03, 'sine'); });
  at(QCOL.acabaron, a => boing(a, .5)); motivoTP(E, 'prospero', QCOL.doble, .6);
  /* LO AGRIDULCE: el tema solo de piano, despacio, en menor; las letras que vuelven a su cajetín (un clic cada una) */
  temaCiceroMO(E, QAGR.A + .8, QAGR.movil + 2, { v: .45, menor: true, vel: .6, acordeon: false, piano: false, clics: false });
  for (let k = 0; k < 22; k++) at(QAGR.compone + k * .18, a => clicTipoMO(a, .9)); for (let k = 0; k < 22; k++) at(QAGR.distribuye + k * .38, a => clicTipoMO(a, .7 + (k % 3) * .1));
  at(QAGR.toc, a => tocTP(a, 1.1));
  /* LA PUERTA: el farol; el tema suave; «nadie se queda en la calle»: el acorde mayor con cuerdas */
  temaCiceroMO(E, QPUE.A + .6, QPUE.nadie, { v: .3, acordeon: false, piano: true, clics: false, vel: .8 }); at(QPUE.nadie + .4, a => { pad([53, 57, 60, 65], a, 4, .3); campanaTP(77, a, .4); });
  temaCiceroMO(E, QPUE.pagado, QPUE.END, { v: .42, cuerdas: .6, clics: false });
  /* EL HOTEL MEDIALUNA: la campanilla del mostrador; la llave; el bordado (caja de música); «Gracias, Almagre»: el tema entero; la ventana que se enciende */
  at(QHOT.entra, a => { tone(2093, a, .6, .05, 'sine'); tone(3136, a + .01, .4, .02, 'sine'); }); at(QHOT.llave + 1.2, a => { tone(2600, a, .1, .04, 'square'); tone(3200, a + .1, .1, .03, 'square'); });
  temaCiceroMO(E, QHOT.entra + .4, QHOT.bordado, { v: .4, caja2: true, clics: false, acordeon: false, piano: true }); for (let k = 0; k < 6; k++) at(QHOT.bordado + k * .5, a => mbox([77, 76, 74, 72, 74, 77][k], a, .6));
  temaCiceroMO(E, QHOT.gracias, QHOT.END + .6, { v: .65, cuerdas: .9, clics: true, caja: false }); at(QHOT.ventana + 1.2, a => { campanaTP(84, a, .5); for (const n of [65, 69, 72, 77]) lead(n, a, 3, .1, 'sawtooth'); });
  /* LA JUNTA: el órgano; el cajón */ villain(E, QJUN.A + .2, QJUN.cajon, .35); at(QJUN.cajon + .2, a => { noiseHit(a, .3, { type: 'bandpass', f: 400, vol: .1 }); thump(a + .25, .7, 90); });
  /* EL CARTEL: el golpe de la prensa y el tema entero */ at(QCAR.A + .4, a => prensaGolpeMO(a, 1.2)); temaCiceroMO(E, QCAR.A + 1.0, QCAR.END - 1.2, { v: .7, caja: true, cuerdas: .7 });
  return E;
}
function filmAudioInitMO() { AU.vol = 2.95;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('mar', AU.brown, 'lowpass', 600, .4);
  auBed('calle', AU.brown, 'bandpass', 380, .7); auBed('viento', AU.white, 'bandpass', 500, .4); auBed('fuente', AU.white, 'bandpass', 1800, .5); auBed('velas', AU.brown, 'lowpass', 120, .5); }
function lugarMO(t) { const L = [[QPRO.END, 'villa'], [QTTL.END, 'tit'], [QKIO.END, 'calle'], [QBUS.END, 'plaza'], [QPLY.END, 'mar'], [QPAS.fuente, 'calle'], [QPRE.END, 'plaza'], [QOBR.dia3, 'imprenta'], [QOBR.END, 'molde'],
    [QPRS.END, 'presa'], [QAPA.END, 'noche'], [QIMP.END, 'velas'], [QREP.lee - .4, 'noche'], [QREP.END, 'noche'], [QAMA.luces, 'presa'], [QAMA.END, 'plaza'], [QCIE.END, 'molde'], [QRAD.escuchan, 'imprenta'], [QRAD.END, 'calle'], [QCOL.END, 'molde'], [QAGR.END, 'imprenta'], [QPUE.END, 'noche'], [QHOT.ventana, 'imprenta'], [QHOT.END, 'noche'], [QJUN.END, 'junta']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
/* los ambientes, muy por debajo de la música (la lección de «¿Truco o pato?») */
const AMB_MO = .12;
function filmBedsMO(t, n) { const P = lugarMO(t), k = AMB_MO, ola = .55 + .45 * Math.sin(t * 1.05);
  bedSet('hiss', .003 * k, n); bedSet('room', (/imprenta|velas|junta/.test(P) ? .05 : 0) * k, n); bedSet('gente', (P === 'plaza' ? .05 : P === 'noche' ? .02 : P === 'molde' ? .02 : 0) * k, n);
  bedSet('calle', (P === 'calle' || P === 'villa' ? .05 : P === 'molde' ? .02 : 0) * k, n); bedSet('mar', (P === 'mar' ? .16 * ola : 0) * k, n); bedSet('viento', (P === 'presa' ? .06 : P === 'noche' ? .015 : 0) * k, n);
  bedSet('fuente', (P === 'plaza' ? .02 : 0) * k, n); bedSet('velas', (P === 'velas' ? .04 : 0) * k, n); }
