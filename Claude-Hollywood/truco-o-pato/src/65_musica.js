/* =====================================================================
   ¿TRUCO O PATO? · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema tenebroso de la Noche de Ánimas: re menor, 92, clave picada, contrabajo en pizzicato, órgano, campanas y un theremín;
     en re mayor (o.maj) al final: el mismo tema, ya sin miedo
   · el tema de Rosa: un vals tierno en fa mayor (caja de música y cuerdas)
   · el tema de cada personaje en su primer plano (los de la temporada y unos motivos nuevos y cortos)
   · foley: grillos, río, el goteo, el aceite, el hornillo, los toc-toc, el candado, risas, «¡buu!», campanadas, farolillos
   ===================================================================== */
const QA_TP = 60 / 92;
/* el theremín: un seno con vibrato que llega deslizándose */
function thereminTP(n, at, dur, v = 1, from) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine';
  const f = NT(n); o.frequency.setValueAtTime(from ? NT(from) : f * .97, at); o.frequency.exponentialRampToValueAtTime(f, at + .18); lfo.frequency.value = 5.6; lg.gain.value = f * .012; lfo.connect(lg); lg.connect(o.frequency);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.05 * v, at + .12); g.gain.setValueAtTime(.05 * v, at + dur - .25); g.gain.linearRampToValueAtTime(0, at + dur); o.connect(g); g.connect(AU.bM || AU.bS); o.start(at); o.stop(at + dur + .05); lfo.start(at); lfo.stop(at + dur + .05); }
/* la clave picada y las campanas tubulares */
function claveTP(n, at, v = 1) { tone(NT(n), at, .32, .028 * v, 'square', undefined, AU.bM || AU.bS); tone(NT(n + 12), at, .18, .01 * v, 'square', undefined, AU.bM || AU.bS); }
function campanaTP(n, at, v = 1) { for (const [m, a, d] of [[1, .05, 3.2], [2.76, .018, 2.0], [5.4, .01, 1.2]]) tone(NT(n) * m, at, d, a * v, 'sine', undefined, AU.bM || AU.bS); }
/* ---------- el tema tenebroso ---------- */
const AN_MEL = [[0, 74, 1], [1, 77, 1], [2, 81, 1], [3, 80, 1], [4, 79, 2], [6, 77, 1], [7, 76, 1], [8, 74, 1], [9, 76, 1], [10, 77, 1], [11, 73, 1], [12, 74, 4]];
const AN_MELM = [[0, 74, 1], [1, 78, 1], [2, 81, 1], [3, 83, 1], [4, 81, 2], [6, 78, 1], [7, 76, 1], [8, 74, 1], [9, 76, 1], [10, 78, 1], [11, 73, 1], [12, 74, 4]];
const AN_B = [38, 34, 31, 33], AN_BM = [38, 35, 31, 33], AN_CH = [[62, 65, 69], [58, 62, 65], [55, 58, 62], [57, 61, 64]], AN_CHM = [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]];
function temaAnimasTP(E, a, b, o = {}) { const q = QA_TP / (o.vel ?? 1), v = o.v ?? 1, M = o.maj ? AN_MELM : AN_MEL, B = o.maj ? AN_BM : AN_B, CH = o.maj ? AN_CHM : AN_CH;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 4; if (t0 >= b - .05) break; const i = bar % 4;
    for (let k = 0; k < 4; k++) { const at0 = t0 + k * q; if (at0 >= b) break; E.push([at0, at => tri(B[i] - (k % 2 ? 0 : 12) + (k === 3 ? 7 : 0), at, q * .5, .8 * v)]); if (o.clave !== false) E.push([at0 + q / 2, at => { for (const n of CH[i]) claveTP(n, at, .7 * v); }]); }
    if (o.organ !== false && bar % 2 === 0) E.push([t0, at => organ(CH[i].map(n => n - 12), at, q * 7.6, (o.maj ? .35 : .45) * v)]);
    if (o.drums) for (let k = 0; k < 8; k++) { const at0 = t0 + k * q / 2; if (at0 >= b) break; if (k % 4 === 0) E.push([at0, at => nkick(at, .8 * v)]); if (k % 4 === 2) E.push([at0, at => nsnare(at, .6 * v)]); E.push([at0, at => nhat(at, .35 * v)]); }
    if (o.mel !== false) for (const [s, n, d] of M) { if (Math.floor(s / 4) !== i) continue; const at0 = t0 + (s % 4) * q; if (at0 >= b) continue; E.push([at0, o.box ? (at => mbox(n, at, .8 * v)) : (at => thereminTP(n, at, Math.min(d * q, b - at0) * .95, v))]); }
    if (o.bells && i === 0) E.push([t0, at => campanaTP(o.maj ? 74 : 62, at, .8 * v)]); } }
/* ---------- el tema de Rosa: vals en fa mayor ---------- */
const RO_Q = 60 / 88, RO_MEL = [[0, 72, 1], [1, 77, 1], [2, 79, 1], [3, 81, 2], [5, 79, 1], [6, 77, 2], [8, 74, 1], [9, 76, 3]], RO_B = [41, 38, 34, 36], RO_CH = [[65, 69, 72], [62, 65, 69], [58, 62, 65], [60, 64, 67]];
function temaRosaTP(E, a, b, o = {}) { const q = RO_Q / (o.vel ?? 1), v = o.v ?? 1;
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const i = bar % 4;
    E.push([t0, at => tri(RO_B[i] - 12, at, q * 1.6, .7 * v)]); for (const k of [1, 2]) if (t0 + k * q < b) E.push([t0 + k * q, at => { for (const n of RO_CH[i]) mbox(n, at, .22 * v); }]);
    if (o.strings) E.push([t0, at => pad(RO_CH[i].map(n => n - 12), at, q * 3.2, .5 * v)]);
    for (const [s, n, d] of RO_MEL) { if (Math.floor(s / 3) !== i) continue; const at0 = t0 + (s % 3) * q; if (at0 < b) E.push([at0, at => mbox(n + (o.up ?? 0), at, .85 * v)]); } } }
/* ---------- los motivos de cada personaje (4–5 s, para su primer plano) ---------- */
function motivoTP(E, id, a, v = 1) { const at = (t, f) => E.push([a + t, f]);
  switch (id) {
    case 'beige': villain(E, a, a + 4.6, .45 * v); break;
    case 'tempano': motivoTempano(E, a, .8 * v); break;
    case 'secamanos': motivoBaron(E, a, .8 * v); break;
    case 'tarifa': motivoTarifa(E, a, .8 * v); break;
    case 'duplex': valsDuplex(E, a, a + 4.6, .7 * v); break;
    case 'caudal': valsCaudal(E, a, a + 4.6, { v: .55 * v, mayor: true }); break;
    case 'botones': hiloMusical(E, a, a + 4.6, .5 * v); break;
    case 'rosaura': case 'evaristo': case 'pituca': ULLOA.valsUlloa(E, a, 2, { v: .7 * v }); break;
    case 'lola': for (let k = 0; k < 8; k++) at(k * .26, t => lead([67, 71, 74, 79, 74, 71, 76, 79][k], t, .22, .3 * v, 'square')); at(0, t => { nkick(t, .6 * v); nkick(t + 1.04, .6 * v); nsnare(t + .52, .5 * v); nsnare(t + 1.56, .5 * v); }); at(2.1, t => partyHorn(t)); break;
    case 'valeria': case 'teo': { const q = 60 / 96; for (let k = 0; k < 8; k++) at(k * q * (k % 2 ? .82 : 1.18) / 2 + Math.floor(k / 2) * q * 0, t => mbox([72, 76, 79, 81, 79, 76, 74, 72][k], t, .7 * v)); for (let k = 0; k < 4; k++) at(k * q, t => tri([45, 50, 52, 50][k] - 12, t, q * .8, .7 * v)); at(0, t => pad([60, 64, 69], t, 3.6, .4 * v)); break; }
    case 'tetera': at(0, t => tone(1400, t, .9, .03 * v, 'sine', 2100)); at(1.1, t => tone(2100, t, .6, .025 * v, 'sine', 1800)); for (let k = 0; k < 4; k++) at(1.8 + k * .3, t => mbox([79, 83, 86, 91][k], t, .6 * v)); break;
    case 'prospero': for (const [d, ns] of [[0, [60, 64, 67]], [.4, [60, 64, 67]], [.8, [65, 69, 72]], [1.6, [67, 71, 74]], [2.4, [72, 76, 79]]]) at(d, t => { for (const n of ns) lead(n, t, .34, .16 * v, 'sawtooth'); }); at(0, t => nkick(t, .7 * v)); at(2.4, t => nsnare(t, .7 * v)); break;
    case 'lina': for (let k = 0; k < 6; k++) at(k * .3, t => mbox([79, 83, 86, 84, 83, 79][k], t, .7 * v)); at(0, t => pad([67, 71, 74], t, 3, .35 * v)); break;
    case 'fermin': for (let k = 0; k < 16; k++) at(k * .11, t => mbox(k % 2 ? 72 : 73, t, .35 * v)); at(1.8, t => booJ(t, .5 * v)); break;
    case 'pipaOro': case 'pipa': case 'tito': for (let k = 0; k < 8; k++) at(k * .2, t => mbox([84, 86, 88, 91, 88, 86, 84, 79][k], t, .6 * v)); at(1.7, t => { quack(t, .4, 600); quack(t + .2, .4, 700); quack(t + .4, .4, 800); }); break;
    case 'severino': at(0, t => tictacJ(t, 3.4, .6 * v)); at(.2, t => campanaTP(72, t, .5 * v)); break;
    case 'ramiro': theme(E, a, a + 4.6, { drums: false, chords: true, box: true, v: .5 * v }); break;
  } }
/* ---------- foley ---------- */
function tocTP(at, v = 1) { for (let k = 0; k < 3; k++) { thump(at + k * .32, .5 * v, 220); noiseHit(at + k * .32, .05, { type: 'bandpass', f: 1800, q: 2, vol: .05 * v }); } }
function fritoTP(at, dur, v = 1) { noiseHit(at, dur, { type: 'highpass', f: 2600, f2: 3400, vol: .05 * v, atk: .3 }); for (let k = 0; k < dur * 8; k++) noiseHit(at + k / 8 + hsh(k, at) * .1, .03, { type: 'highpass', f: 4000, vol: .04 * v }); }
function fallidoTP(at, v = 1) { for (const [d, f0, f1] of [[0, 392, 370], [.35, 370, 349], [.7, 349, 330], [1.05, 330, 247]]) tone(f0, at + d, d === 1.05 ? .8 : .32, .04 * v, 'sawtooth', f1); }
function campanadasTP(at, n = 12, v = 1) { for (let k = 0; k < n; k++) campanaTP(k % 2 ? 57 : 62, at + k * .22, .9 * v); }
function vitoresTP(at, dur, v = 1) { vitoresJ(at, dur, v); aplausoJ(at + .2, dur, v * .8); }
/* ---------- la partitura ---------- */
function filmEventsTP() {
  const E = [], at = (t, f) => E.push([t, f]);
  /* PRÓLOGO: grillos, el «¡buu!» de Pituca, el tema de Ramiro roto, muy bajo */
  for (let t = 3; t < PRO.END - 2; t += 1.3 + hsh(t, 2) * .9) at(t, a => grilloJ(a, .7));
  at(4, a => pad([50, 57, 62], a, 12, .4)); at(16.2, a => booJ(a, .7)); at(19.8, a => quack(a, .3, 300)); temaRoto(E, 23, 44, .55); at(39.8, a => thereminTP(74, a, 3, .5, 81));
  /* TÍTULOS: el tema tenebroso completo, con campanas */
  at(TTL.A + .2, a => { whoosh(a, 1.2, .5, 200, 900); }); at(TTL.A + 1.6, a => { campanaTP(50, a, 1); boom(a + .02, .3); }); temaAnimasTP(E, TTL.A + 1.6, TTL.END - .4, { bells: true, v: .75 });
  at(TTL.A + 3.4, a => { for (let k = 0; k < 4; k++) whoosh(a + k * .9, .4, .25, 600, 1400); });
  /* ACTO I · A.L.M.A.: la mañana; los motivos de cada villano en su frase; el tema de Rosa en la jaula */
  temaAnimasTP(E, AMN.A + .6, 74, { maj: true, box: true, clave: false, organ: false, v: .62 });
  for (const [id, t0] of [['beige', 77.0], ['tempano', 82.0], ['secamanos', 86.8], ['tarifa', 91.8], ['duplex', 96.6], ['botones', 102.0], ['caudal', 106.6]]) motivoTP(E, id, t0, 1);
  at(108.6, a => pad([53, 57, 62], a, 6, .35)); at(114.6, a => pad([45, 48, 52], a, 15, .38)); for (let t = 115; t < 129; t += 1.8) at(t, a => gotaP(a, .45)); at(118.8, a => { mbox(69, a, .4); mbox(65, a + .9, .35); mbox(64, a + 1.8, .3); });
  /* LA PLAZA: la banda de Próspero, la ordenanza, el vals de los Ulloa, la broma de Fermín, los niños, el goteo */
  motivoTP(E, 'prospero', 131.4, 1); at(138.6, a => organ([48, 55, 60, 64], a, 6, .4)); motivoTP(E, 'rosaura', 147.4, .8);
  at(152.4, a => booJ(a, .6)); at(155.9, a => { stingerJ(a, .9); }); at(159.4, a => { tictacJ(a, 1.2, .5); }); at(161.4, a => selloJ(a, 1.2));
  motivoTP(E, 'pipa', 166.4, .9); motivoTP(E, 'ramiro', 175.0, .7); at(177.4, a => boing(a)); hiloMusical(E, 181, 186, .3);
  for (let t = 186.2; t < 200; t += 1.6) at(t, a => gotaP(a, 1.2)); at(186.4, a => pad([50, 53, 56], a, 8, .45, 'sawtooth')); at(190.2, a => { thump(a, .5, 80); }); at(200.6, a => pad([57, 62, 66], a, 3.4, .3));
  /* BRASA Y BRUMA: prisa (ragtime) que se apaga cuando Teo habla de su segunda; «¿se lo pides tú?» */
  ragtime(E, COC.A + .4, 216.2, .28, 132); for (let t = 205; t < 235; t += 1.8) at(t, a => fritoTP(a, 1.4, .5));
  at(216.6, a => pad([50, 53, 57], a, 8, .45)); temaRoto(E, 220.4, 232.4, .55); at(232.8, a => quack(a, .4, 300));
  /* LA PETICIÓN: el silencio de la jaula; «¿Teo... ha dicho eso?»; Rosa se levanta: su tema, por primera vez */
  at(PIDE.A + .2, a => pad([45, 48, 52], a, 10, .3)); for (let t = 238.4; t < 250; t += 2.6) at(t, a => gotaP(a, .5));
  at(250.8, a => pad([53, 57, 60], a, 5, .4)); at(PIDE.SACO, a => thump(a, .6, 120)); temaRosaTP(E, 255.4, PIDE.END - .2, { v: .55, strings: true }); at(260.2, a => tone(1400, a, .8, .03, 'sine', 2000));
  /* CUATROCIENTOS: el avance rápido; ¡ding! */
  ragtime(E, FFW.A + .3, FFW.END - 2.2, .42, 172); for (let t = FFW.A; t < FFW.END - 2; t += .9) at(t, a => fritoTP(a, .8, .55)); at(FFW.A + .2, a => whoosh(a, .8, .5, 300, 2400));
  at(284.0, a => { campanaAsc(a, 1); vitoresTP(a + .3, 2.0, .6); });
  /* EL CORCHO: «Siempre pasa algo» */
  at(ATA.A + .2, a => pad([50, 53, 57], a, 8, .4)); temaRoto(E, 288.4, 299.4, .8); for (let t = 294; t < 300; t += 1.6) at(t, a => gotaP(a, .9)); temaRosaTP(E, 299.6, ATA.END - .4, { v: .4 });
  /* EL DESFILE: el tema tenebroso con la gente; cada primer plano con su tema, encima de un lecho del tema en voz baja */
  at(DES.A + .1, a => { campanaTP(50, a, .9); vitoresTP(a + .5, 3, .35); }); temaAnimasTP(E, DES.A + .2, DES.CU - .1, { drums: true, bells: true, v: .9 });
  temaAnimasTP(E, DES.CU, DES.GRUPO[0], { v: .22, mel: false, drums: false, organ: false });
  CUS_TP.forEach(([id], i) => motivoTP(E, id, DES.CU + i * DES.CUD + .15, .9));
  temaAnimasTP(E, DES.GRUPO[0], 389.6, { v: .55, drums: true }); temaRoto(E, 389.6, DES.END - .6, .5);
  /* EL PASAJE DEL TERROR: el vals de los Ulloa, Botones, los sustos y las risas, el «¡buu!» fallido */
  ULLOA.valsUlloa(E, MAN.A + .4, 6, { v: .6 }); motivoTP(E, 'botones', 408.2, .8); at(414.2, a => creak(a, .8));
  at(MAN.DENTRO[0] + .4, a => pad([50, 53, 56, 59], a, 6, .45, 'sawtooth')); for (const [d, n] of [[1, 74], [2.2, 77], [3.4, 80]]) at(MAN.DENTRO[0] + d, a => thereminTP(n, a, 1.1, .6));
  at(416.3, a => booJ(a, 1)); at(418.1, a => stingerJ(a, .8)); at(422.6, a => risasJ(a, 2.4, .6)); ULLOA.valsUlloa(E, 423.4, 4, { v: .45 });
  at(429.3, a => booJ(a, .8)); at(431.9, a => fallidoTP(a, 1)); temaRoto(E, 434.2, MAN.END - .4, .55);
  /* LA RIBERA: el río y los grillos; la fiesta, muy lejos; lo que siente Ramiro (el tema roto, despacio); «Pues vaya a verla»: el tema de Rosa */
  for (let t = RIB.A + 2; t < RIB.END - 2; t += 1.4 + hsh(t, 4) * .8) at(t, a => grilloJ(a, .6));
  temaAnimasTP(E, RIB.A + 1, 492, { v: .1, mel: false, drums: true, organ: false }); temaRoto(E, 463.6, 483.6, .5);
  at(484.0, a => { cloth(a, .6, .6); for (let k = 0; k < 4; k++) mbox([79, 83, 86, 91][k], a + .3 + k * .14, .5); });
  at(492.6, a => pad([45, 52, 57], a, 18, .45)); temaRoto(E, 499.8, 510.6, .6); at(507.2, a => { mbox(69, a, .5); mbox(64, a + 1.2, .4); });
  temaRosaTP(E, 511.4, 523.0, { v: .4, vel: .9 }); at(519.0, a => pad([53, 57, 60], a, 5, .35));
  /* LA JAULA: la radio lejos, toc-toc, «¿truco o trato?», el candado, el silencio; el tema de Rosa, triste; el perdón; el abrazo */
  temaAnimasTP(E, JAU.A + .4, 533.6, { v: .12, mel: false, drums: true, organ: false, maj: true }); at(JAU.TOC, a => tocTP(a, 1)); at(537.8, a => { mbox(79, a, .5); mbox(74, a + .25, .5); });
  at(540.4, a => { for (let k = 0; k < 3; k++) mbox([76, 79, 84][k], a + k * .12, .4); }); at(548.8, a => { cerrojoJ(a, 1.2); creak(a + .4, .7); }); at(551.2, a => pad([53, 57, 60], a, 4, .3));
  at(555.2, a => { for (let k = 0; k < 6; k++) stepTap(a + k * .5, .4, 1200); });
  temaRosaTP(E, 564.0, 589.8, { v: .38, vel: .85, strings: true }); at(590.4, a => pad([53, 57, 60, 65], a, 3, .5));
  at(JAU.ABRAZO[0], a => { pad([53, 57, 60, 65, 69], a, 13, .6); campanaTP(77, a + .1, .6); }); temaRosaTP(E, JAU.ABRAZO[0] + .2, JAU.ABRAZO[1] + 1, { v: .7, strings: true, up: 12 });
  theme(E, JAU.ABRAZO[0] + 1.6, JAU.ABRAZO[1], { drums: false, chords: false, box: true, v: .3, up: 5 });
  at(606.2, a => pad([53, 57, 60], a, 6, .35)); at(612.6, a => { cerrojoJ(a + .3, 1.2); tone(1900, a + .35, .25, .02, 'triangle'); });
  temaRosaTP(E, 614.2, JAU.END - .3, { v: .4, up: 7 });
  /* LAS DOCE · LA LLEGADA: la fiesta… y se corta en seco al verla. El silencio. El abrazo de Teo. A.L.M.A. la acoge. Rosa se da cuenta. El corazón de oro. Las campanadas. TODOS. */
  marchaALMA(E, MED.A + .4, 628.2, { v: .45 }); at(626.6, a => vitoresTP(a, 1.6, .5)); at(628.2, a => { tone(300, a, .5, .03, 'sawtooth', 70); });
  at(629.0, a => pad([50, 53, 56], a, 9, .35, 'sawtooth')); for (let t = 630; t < 638.6; t += 1.4) at(t, a => gotaP(a, .5));
  at(639.3, a => stingerJ(a, .6)); temaRosaTP(E, 641.4, 650, { v: .6, strings: true }); theme(E, 643.6, 650, { drums: false, chords: false, box: true, v: .3, up: 5 });
  for (const [id, t0] of [['beige', 650.2], ['tarifa', 655.4], ['tempano', 657.8], ['secamanos', 660.4], ['caudal', 662.8]]) motivoTP(E, id, t0, .7);
  at(665.2, a => pad([50, 53, 57], a, 2.6, .4)); at(668.0, a => { campanaTP(74, a, .7); }); marchaALMA(E, 669.8, 676, { v: .4 }); at(671.6, a => vitoresTP(a, 3, .7));
  temaAnimasTP(E, 676, 692, { maj: true, box: true, clave: false, organ: false, v: .45 }); at(690.2, a => pad([53, 57, 60, 65], a, 4, .45));
  temaRosaTP(E, 692.4, 706.0, { v: .4, up: 7 }); theme(E, 698.6, 706.0, { drums: false, chords: true, box: true, v: .45, up: 5 }); at(703.0, a => { campanaTP(81, a, .5); });
  at(MED.DOCE - .2, a => campanadasTP(a, 12, .9));
  temaAnimasTP(E, MED.GRUPO[0], MED.GRUPO[1], { maj: true, drums: true, bells: true, v: .8 }); marchaALMA(E, MED.GRUPO[0], MED.GRUPO[1], { v: .3, mel: false });
  for (const [id, d] of [['beige', 0], ['tempano', 1.0], ['secamanos', 2.0], ['caudal', 3.0], ['lola', 4.0], ['lina', 5.0], ['pipa', 6.0]]) motivoTP(E, id, MED.GRUPO[0] + d, .4);
  for (let k = 0; k < 14; k++) at(MED.FAROL + k * .5, a => tone(1800 + k * 60, a, .5, .006, 'sine'));
  at(716.4, a => pad([50, 56], a, .8, .3)); at(717.0, a => { booJ(a, 1); boing(a + .3); }); at(719.3, a => { risasJ(a, 2.6, .7); vitoresTP(a + .4, 3, .5); });
  theme(E, 721.8, MED.END - 1, { drums: true, chords: true, v: .7 });
  /* LA VUELTA A LA CELDA: el tema de Rosa, muy bajo; la puerta. EL AMANECER: el tema de Ramiro, entero, en caja de música */
  temaRosaTP(E, EPI.A + .6, EPI.AMANECER - .6, { v: .35, vel: .85 }); at(732.8, a => { cerrojoJ(a, .8); }); at(740.8, a => { creak(a, .6); cerrojoJ(a + 1.4, 1); });
  temaRosaTP(E, EPI.AMANECER + 1, EPI.AMANECER + 14, { v: .32, vel: .9 }); at(EPI.AMANECER + 17.8, a => paperFlip(a, 1)); at(EPI.AMANECER + 19.6, a => { thump(a, .2, 900); }); theme(E, EPI.AMANECER + 14.4, EPI.END - .8, { drums: false, box: true, chords: true, v: .5, up: 3 });
  at(770.4, a => quack(a, .8, 300));
  /* LA JUNTA: un dron grave, el teléfono, la gota */
  at(JUN.A + .2, a => pad([26, 33, 38], a, 15, .6, 'sawtooth')); at(JUN.A + 1, a => { for (let k = 0; k < 3; k++) tone(1400, a + k * .5, .3, .02, 'square'); }); at(JUN.A + 14.4, a => { gotaP(a, 2.4); tone(220, a, 1.6, .03, 'sine', 180); });
  /* CARTEL: el tema tenebroso en mayor, entero */
  at(CAR.A + .6, a => campanaTP(62, a, 1)); temaAnimasTP(E, CAR.A + 1.2, CAR.END - 2.2, { maj: true, drums: true, bells: true, v: .68 }); at(CAR.END - 2.2, a => { campanaTP(74, a, 1); spyChord(a + .1, .7, 2); });
  return E;
}
function filmAudioInitTP() { AU.vol = 2.95;
  auBed('noche', AU.white, 'bandpass', 5200, 6); auBed('rio', AU.brown, 'bandpass', 380, .7); auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5);
  auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('cocina', AU.white, 'bandpass', 2400, .6); auBed('viento', AU.white, 'bandpass', 900, .5); }
function lugarTP(t) { if (t < PRO.END) return 'rio'; if (t < TTL.END) return 'tit'; if (t < AMN.END) return 'alma'; if (t < PZ1.END) return 'plazaDia'; if (t < COC.END) return 'cocina'; if (t < PIDE.END) return 'alma'; if (t < FFW.END) return 'cocina'; if (t < ATA.END) return 'alma';
  if (t < DES.END) return 'plaza'; if (t < MAN.END) return win(t, ...MAN.DENTRO) ? 'mansion' : 'jardin'; if (t < RIB.END) return 'rio'; if (t < JAU.END) return 'alma'; if (t < MED.END) return 'plaza'; if (t < EPI.END) return 'alma'; if (t < JUN.END) return 'junta'; return 'fin'; }
/* los ambientes, al 10 % de la primera versión (el director los quiere de fondo, apenas) */
const AMB_TP = .1;
function filmBedsTP(t, n) { const P = lugarTP(t), k = AMB_TP;
  bedSet('hiss', .003 * k, n); bedSet('noche', (P === 'rio' || P === 'jardin' ? .012 : P === 'plaza' ? .004 : 0) * k, n); bedSet('rio', (P === 'rio' ? .05 : 0) * k, n);
  bedSet('room', (P === 'alma' || P === 'mansion' || P === 'junta' ? .04 : 0) * k, n); bedSet('gente', (P === 'plaza' ? (win(t, 628.4, 650) ? .01 : .05) : P === 'plazaDia' ? .025 : P === 'jardin' ? .02 : P === 'mansion' ? .012 : 0) * k, n);
  bedSet('cocina', (P === 'cocina' ? .012 : 0) * k, n); bedSet('viento', (P === 'jardin' || P === 'rio' ? .008 : 0) * k, n); }
