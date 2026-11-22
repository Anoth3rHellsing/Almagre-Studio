/* =====================================================================
   DR. NO CONSTA · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · EL GRAN ESCÁNER: su vals es el de Madame Dúplex en menor y grave (valsDuplexMenorSV: re menor, 3/4 a 120, negra 0,5 s, compás 1,5 s), y encima el
     «chuc-chuc» de la copiadora (chucJ) en el uno y el dos de cada compás, que no para mientras copia (SON_DN.DNREJ.chucs); cada dos compases, la barra
     de luz que barre (barridoJ, SON_DN.DNREJ.barras); y su zumbido (lechos 'escaner' y 'barraLuz', solo en el tejado). Desde que la Copia se mira, el
     chuc-chuc se acelera hasta el 99 % y ATASCO (`atasco`): el pitido de cuatro (atascoJ), ¡PFFFT! (`pfft`, pfftJ) y se corta todo: el zumbido, el vals,
     el chuc-chuc. Queda la lluvia.
     EN ALMAGRE el escáner es la banda de luz que cruza el cielo (`haz`): suena lejos, como un trueno de papel (sonHazDN: el retumbo que crece mientras se
     acerca, el chuc-chuc a su tempo, el zumbido que pasa como un avión y, cuando está encima, un desgarrón de papel enorme y un golpe grave);
   · LAS COPIAS GRISES: nacen de un folio (sonNaceDN: el folio planea, toca el suelo y la copia se levanta con un susurro que sube y la raya de luz);
     con el agua, ¡CHOF! y la tinta que corre (un siseo que baja) y el folio mojado que cae (sonChofDN, 1 s); en blanco, un borrón y el folio que planea
     (sonBlancoGrisDN). En la plaza llena de copias, un murmullo de «no consta» por bocina, lejos (sonMurmulloGrisDN). Su voz: la de la megafonía;
   · LA FUENTE A TOPE: la llave (sonLlaveFuenteDN), el chorro que sale (sonChorroDN) y, desde `abre`, el agua cayendo sobre la plaza (lechos de 'fuente'
     y salpicones); cada ¡CHOF!; las cajas que se abren; el aplauso y una fanfarria corta. Y la luz otra vez;
   · LA COPIA: su tema (temaCopiaSV, el de «Solo para tus votos») cuando entra en el bar y en el siete; sus «tac» al andar; su atasco: el temblor de la
     cartulina (sonTiemblaDN) y «cuec, cuec, cuec», cada uno más pequeño y más fotocopiado (cuecDN). Y EL «...CUAC» (DNYA.cuac): cuacDN, un graznido que
     empieza siendo su «cuec» (gris, con el zumbido de la red dentro) y acaba siendo el de Ramiro (claro, sin zumbido); debajo, el acorde de Ramiro (el
     de espías: mi menor con séptima mayor) SE RESUELVE A MI MAYOR, y el tema de Ramiro (RRIFF) suena en mayor y lento hasta casa: la primera vez en la saga;
   · LA RESERVA: el pulso de la Copia (temaCopiaSV sin tema: la chapa en el uno, el golpe sordo en el tres, el pedal) mientras sale del ascensor y lee la
     orden; el pedal que crece hasta el sello; el sello DUPLICADO · EXPULSADA (compulsaSV: el re menor que se tuerce); se queda en blanco (sonBlancoDN). Su
     voz (la de 10_copias.js: la de la Copia, medio tono más grave, en pulso estrecho) aquí se aplana más: las letras casi en la misma nota;
   · EL BAR: el tema del bar (musTemaBarMQ) por su bus (musBusMQ); Tequila narra sobre su acorde (sonNarraMQ: dentro del bar, el del compás; fuera, el
     suyo) y la banda se calla; la puerta (la campanilla); la banda se para en seco cuando entra la Copia y suena su tema; vuelve; se para para el vaso
     (que se desliza, ¡toc!, vuelve, ¡toc! y un golpe de toda la banda); la copiadora de juguete se atasca (pequeño); se calla; la tensión debajo de
     «...Yo soy su original» y el acorde final debajo de «Yo me atasco.» (la chapa de la Copia justo antes);
   · Rejilla: la lluvia (lechos), el ding-dong (dingMN), la megafonía por bocina (megaVozMT), el motivo de Blas antes de cada pregunta, el ascensor (llega:
     zumbido, ding, puertas; se va: puertas), el siete por dentro (motor, ruedas, lluvia en las ventanillas), el arco que pita (dos veces), el hilo musical
     del vestíbulo; en el epílogo, el boli (celo, tachón, «las torrijas», la firma), el sello y la lluvia del ventanal;
   · el cartel: el neón letra a letra (RAMIRO LAGOS VOLVERÁ y «(con copia)», como en «Panorama»), la banda desde dentro (el tema de Ramiro como blues
     lento) y, después del golpe final, su eco fotocopiado (la chapa y la última nota en cuadrada: la copia).
   Las marcas son las de src/07_dialogos.js; LOS INSTANTES EXACTOS DE CADA SONIDO ESTÁN EN SON_DN, por escena (léela con guarda:
   `typeof SON_DN !== 'undefined'`). Todo el foley suena desde aquí: las escenas no añaden sonido, dibujan contra la tabla. Las voces son de
   70_pelicula.js (FILM.bleeps); aquí se retocan: la megafonía y las copias grises (megaVozMT, por bocina), la Reserva (más grave y plana), Blas (más
   presente), Tequila (como en «Panorama»), Carmen dentro de la caja (sorda) y el «Cuac» (sus letras se callan: suena cuacDN).
   Ojo: musTemaBarMQ baja la melodía mirando el guion de «Panorama» (DLG_MQ, en este build): aquí se le pasa bajoVoz/bajoTodo 1 y quien baja la banda
   debajo de las voces es filmBedsDN (el volumen del bus del bar, por hablaDN).
   ===================================================================== */
function r2DN(x) { return Math.round(x * 100) / 100; }
/* lo que dura la banda de luz al cruzar el cielo (para el sonido y para hazCieloDN) */
const HAZ_DN = 3.2;
/* ---------- utilidades ---------- */
/* un sitio lejano: un paso bajo hacia el bus de ambiente (que lleva reverberación) */
function lejosSonDN(f = 1200) { const lp = AU.ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = f; lp.Q.value = .6; lp.connect(AU.bA); return lp; }
/* ¿habla alguien en t? (las líneas de este guion mientras se escriben; d.tw lo pone dlgPrep al cargar) */
function hablaDN(t) { for (const d of DLG) { const w = d.tw ?? 2; if (t >= d.t - .1 && t <= d.t + w + .15) return true; } return false; }
/* ---------- el Gran Escáner ---------- */
/* la banda de luz que cruza el cielo de Almagre, lejos: un trueno de papel. dur: lo que tarda en cruzar (encima, en at + dur/2) */
function sonHazDN(at, dur = HAZ_DN, v = 1) { const d = lejosSonDN(1500), m = at + dur * .5, ac = AU.ac;
  ruidoMN(at, dur + 1.8, { type: 'lowpass', f: 150, f2: 260, brown: true, vol: .11 * v, vol2: .05 * v, atk: dur * .5, rel: 1.5, dest: d });   /* el retumbo, que crece hasta tenerla encima */
  ruidoMN(at, dur + .8, { type: 'bandpass', f: 600, f2: 1400, q: 1.4, vol: .028 * v, vol2: .01 * v, atk: dur * .5, rel: .9, dest: d });    /* el aire que barre */
  const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(68, at); o.frequency.linearRampToValueAtTime(90, m); o.frequency.linearRampToValueAtTime(62, at + dur + 1);   /* la lámpara que pasa, como un avión */
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.018 * v, m); g.gain.linearRampToValueAtTime(0, at + dur + 1); o.connect(g); g.connect(d); o.start(at); o.stop(at + dur + 1.1);
  for (let k = 0; k * .5 < dur + .6; k++) { if (k % 3 === 2) continue; const a0 = at + k * .5, w = .2 + .8 * Math.sin(PI * clamp(k * .5 / (dur + .6)));   /* el chuc-chuc, a su tempo */
    noiseHit(a0, .08, { type: 'lowpass', f: 650, vol: .1 * v * w, dest: d }); tone(120, a0, .22, .07 * v * w, 'sine', 60, d, .004); noiseHit(a0 + .15, .05, { type: 'bandpass', f: 1800, q: 2, vol: .03 * v * w, dest: d }); }
  for (let k = 0; k < 64; k++) { const u = k / 64, a0 = m - .2 + u * 1.4 + .025 * hsh(k, 91);   /* el desgarrón de papel, enorme y oscuro (lejos) */
    noiseHit(a0, .05 + .04 * hsh(k, 95), { type: 'bandpass', f: 800 + 1700 * hsh(k, 93), q: 1.2, vol: .055 * v * (1 - u * .8), dest: d }); }
  tone(56, m - .12, 1.5, .13 * v, 'sine', 34, d, .05); noiseHit(m - .12, 1.3, { type: 'lowpass', f: 420, f2: 90, vol: .11 * v, brown: true, atk: .08, dest: d }); }
/* el vals del escáner, en el tejado: el de Dúplex en menor y grave (sin clavecín); el chuc-chuc y las barras van aparte (SON_DN.DNREJ) */
function valsEscanerDN(E, a, b, v = 1) { valsDuplexMenorSV(E, a, b, v); }
/* la barra del escáner que barre la cartulina de una copia (la Reserva o la Copia): escanerTN, más cerca y más seco */
function sonScanDN(at, dur = .7, v = 1, baja = false) { escanerTN(at, .6 * v, dur, { baja }); }
/* ---------- las copias grises ---------- */
/* nace una copia: el folio planea y toca el suelo (0–0,42 s) y de él se levanta la copia con un susurro de papel que sube y la raya de luz (0,42–0,95) */
function sonNaceDN(at, v = 1, k = 0) { const p = 1 + .1 * (hsh(k, 101) - .5);
  for (let j = 0; j < 5; j++) noiseHit(at + j * .08 + .015 * hsh(j, k + 103), .05, { type: 'bandpass', f: (1100 + 500 * hsh(j, k + 105)) * p, q: 1.2, vol: .03 * v * (1 - j * .12), atk: .015 });
  noiseHit(at + .42, .012, { type: 'highpass', f: 3500, vol: .025 * v }); tone(240 * p, at + .42, .05, .015 * v, 'sine', 160);
  noiseHit(at + .45, .5, { type: 'bandpass', f: 1500 * p, f2: 4600 * p, q: 1.6, vol: .045 * v, atk: .32 }); { const w = planoSV(620 * p, at + .45, .45, .0035 * v, 'sine'); w.frequency.setValueAtTime(620 * p, at + .45); w.frequency.exponentialRampToValueAtTime(1900 * p, at + .9); }
  for (let j = 0; j < 6; j++) noiseHit(at + .5 + j * .07, .02, { type: 'highpass', f: 4200 + 1500 * hsh(j, k + 107), vol: .014 * v }); }
/* ¡CHOF!: el agua da en la copia de papel; la tinta le corre (un siseo que baja) y en un segundo cae el folio mojado */
function sonChofDN(at, v = 1, k = 0) { const p = 1 + .12 * (hsh(k, 111) - .5);
  noiseHit(at, .26, { type: 'bandpass', f: 1900 * p, f2: 700 * p, q: .8, vol: .26 * v }); noiseHit(at, .07, { type: 'lowpass', f: 850, vol: .2 * v, brown: true }); tone(280 * p, at, .1, .05 * v, 'sine', 130);
  for (let j = 0; j < 6; j++) noiseHit(at + .03 + j * .03, .09, { type: 'bandpass', f: 1400 + 2400 * hsh(j, k + 113), q: 2.2, vol: .07 * v * (1 - j * .12) });
  ruidoMN(at + .1, 1.0, { type: 'bandpass', f: 3800 * p, f2: 850 * p, q: 2, vol: .035 * v, vol2: .012 * v, atk: .06, rel: .3 }); tone(900 * p, at + .15, .9, .006 * v, 'triangle', 220 * p);
  noiseHit(at + 1.0, .09, { type: 'lowpass', f: 700, vol: .07 * v, brown: true }); tone(170 * p, at + 1.0, .07, .02 * v, 'sine', 110); }
/* una copia gris se queda en blanco: el borrón (un soplo que baja) y el folio que cae planeando (1,5 s) */
function sonBlancoGrisDN(at, v = 1, k = 0) { const p = 1 + .12 * (hsh(k, 121) - .5);
  noiseHit(at, .28, { type: 'bandpass', f: 3400 * p, f2: 600 * p, q: 1.4, vol: .05 * v, atk: .02 }); tone(1500 * p, at, .25, .006 * v, 'sine', 300 * p);
  for (let j = 0; j < 5; j++) noiseHit(at + .35 + j * .24 + .05 * hsh(j, k + 123), .09, { type: 'bandpass', f: (850 + 400 * hsh(j, k + 125)) * p, q: 1, vol: .028 * v * (1 - j * .12), atk: .03 });
  noiseHit(at + 1.6, .012, { type: 'highpass', f: 3200, vol: .02 * v }); }
/* la lluvia de folios en blanco sobre Almagre (dur): cientos de hojas que planean */
function sonFoliosDN(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 1700, f2: 1100, q: .7, vol: .022 * v, vol2: .01 * v, atk: .8, rel: 1.6, dest: AU.bA });
  for (let d = 0, k = 0; d < dur - .1; k++) { const u = d / dur, e = Math.min(1, u / .12) * Math.min(1, (1 - u) / .4); noiseHit(at + d, .06 + .05 * hsh(k, 131), { type: 'bandpass', f: 800 + 2200 * hsh(k, 133), q: 1.1, vol: .035 * v * e * (.4 + .6 * hsh(k, 135)), atk: .02, dest: AU.bA });
    d += .035 + .09 * hsh(k, 137); } }
/* la plaza llena de copias: un murmullo de bocina, lejos («no consta», «no consta»…): golpes de tres letras cuadradas por un altavoz */
function sonMurmulloGrisDN(at, dur, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1250; bp.Q.value = 1.1; hp.type = 'highpass'; hp.frequency.value = 380; bp.connect(hp); hp.connect(lejosSonDN(2200));
  for (let d = .2, k = 0; d < dur - .4; k++) { const f = 250 + 90 * hsh(k, 141), n = 3 + Math.floor(hsh(k, 143) * 3); for (let j = 0; j < n; j++) planoSV(f * (1 + .06 * (hsh(j, k + 145) - .5)), at + d + j * .085, .05, .02 * v, 'square', bp); d += .7 + 1.1 * hsh(k, 147); } }
/* la caja de ARCHIVO: el cartón que se dobla y la tapa que cae (o, con abre, las solapas que se abren de un empujón) */
function sonCajaDN(at, v = 1, abre = false) { if (abre) { noiseHit(at, .14, { type: 'bandpass', f: 900, f2: 1600, q: 1.2, vol: .09 * v, atk: .02 }); thump(at + .02, .1 * v, 180); noiseHit(at + .1, .06, { type: 'bandpass', f: 600, q: 1.4, vol: .06 * v }); creak(at + .05, .25 * v); return; }
  whoosh(at - .35, .3, .25 * v, 700, 1500); noiseHit(at, .08, { type: 'bandpass', f: 700, q: 1.6, vol: .12 * v }); thump(at, .22 * v, 150); noiseHit(at + .03, .12, { type: 'bandpass', f: 1500, f2: 900, q: 1, vol: .04 * v }); }
/* la voz de dentro de la caja: la letra, sorda (b = el bleep) */
function vozCajaDN(at, b, v = 1) { const ac = AU.ac, o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), d = b.dur * 1.15, pk = b.vol * 1.7 * v;
  oscW(o, b.wave || 'square'); o.frequency.setValueAtTime(b.f, at); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 1.2; g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .006); g.gain.setValueAtTime(pk, at + d * .7); g.gain.linearRampToValueAtTime(0, at + d);
  o.connect(lp); lp.connect(g); g.connect(AU.bV); o.start(at); o.stop(at + d + .02); }
/* ---------- la fuente ---------- */
/* la llave de la fuente nueva, a tope: el volante de hierro que chirría al girar y el golpe del tope */
function sonLlaveFuenteDN(at, v = 1) { const s = planoSV(520, at, .42, .006 * v, 'sawtooth'); s.frequency.setValueAtTime(520, at); s.frequency.linearRampToValueAtTime(740, at + .42);
  for (let j = 0; j < 5; j++) noiseHit(at + j * .085, .03, { type: 'bandpass', f: 1900 + 300 * j, q: 4, vol: .03 * v }); thump(at + .45, .14 * v, 160); for (const [f, a] of [[880, .01], [1310, .006]]) tone(f, at + .45, .4, a * v, 'sine', f * .99); }
/* el chorro que sale (la fuente a tope): el gorgoteo de la tubería, el reventón de agua hacia arriba y el abanico que cae */
function sonChorroDN(at, v = 1) { ruidoMN(at - .4, .5, { type: 'lowpass', f: 300, f2: 700, brown: true, vol: .05 * v, atk: .35, rel: .05 });
  noiseHit(at, .6, { type: 'bandpass', f: 500, f2: 2600, q: .7, vol: .16 * v, atk: .05 }); noiseHit(at, .12, { type: 'lowpass', f: 900, vol: .14 * v, brown: true }); thump(at, .2 * v, 90);
  ruidoMN(at + .2, 2.6, { type: 'bandpass', f: 2200, f2: 1300, q: .6, vol: .07 * v, vol2: .03 * v, atk: .4, rel: 1.4 }); }
/* el agua cayendo sobre la plaza (un segundo de salpicones: lo que da en los adoquines, en los toldos, en las copias) */
function sonLluviaFuenteDN(at, v = 1, seed = 0) { for (let k = 0; k < 11; k++) { const a0 = at + hsh(k, seed + 151), h = hsh(k, seed + 153);
  noiseHit(a0, .02 + .03 * h, { type: 'bandpass', f: 1200 + 3400 * h, q: 1.4, vol: .018 * v * (.4 + .6 * hsh(k, seed + 155)), dest: AU.bA }); } }
/* «¡Se han ido!»: tres notas de metal y su acorde (ta, ta, taaa) */
function fanfarriaDN(at, v = 1) { [[72, 0, .13], [76, .15, .13], [79, .3, .9]].forEach(([n, d, l]) => { lead(n, at + d, l, .32 * v, 'square'); lead(n - 12, at + d, l, .18 * v, 'pulse'); });
  pad([60, 64, 67], at + .3, 1.1, .45 * v, 'sawtooth'); tri(48, at + .3, 1.0, .8 * v); nkick(at + .3, .6 * v); }
/* ---------- la Copia y la Reserva ---------- */
/* «cuec»: el graznido de la Copia (cuecMN) con parámetros: o.d (lo que dura) · o.p (la altura: 1) · o.zz (el zumbido de la red: 0,35; más, más fotocopiado) */
function cuecDN(at, v = 1, o = {}) { const ac = AU.ac, os = ac.createOscillator(), o2 = ac.createOscillator(), bp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), d = o.d ?? .3, p = o.p ?? 1, zz = o.zz ?? .35, pk = .12 * v;
  os.type = 'sawtooth'; os.frequency.setValueAtTime(168 * p, at); os.frequency.linearRampToValueAtTime(122 * p, at + d); o2.type = 'square'; o2.frequency.setValueAtTime(173 * p, at); o2.frequency.linearRampToValueAtTime(116 * p, at + d);
  bp.type = 'bandpass'; bp.Q.value = 2.5; bp.frequency.setValueAtTime(820, at); bp.frequency.linearRampToValueAtTime(580, at + d); am.gain.value = 1 - zz; l.type = 'square'; l.frequency.value = 50; lg.gain.value = zz; l.connect(lg); lg.connect(am.gain);
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .02); g.gain.setValueAtTime(pk, at + d * .6); g.gain.linearRampToValueAtTime(0, at + d); os.connect(bp); o2.connect(bp); bp.connect(am); am.connect(g); g.connect(AU.bS);
  for (const x of [os, o2, l]) { x.start(at); x.stop(at + d + .05); } tone(50, at, d + .2, .025 * v, 'sawtooth', null, AU.bS); }
/* «...Cuac.»: la primera vez. Empieza siendo su «cuec» (sierra y cuadrada graves que se rozan, por un filtro gris, con los 50 Hz de la red dentro) y acaba
   siendo el de Ramiro (la sierra clara de quack, a 300 Hz, por su filtro de 1100): se cruzan a la mitad, y el zumbido se va con el gris */
function cuacDN(at, v = 1) { const ac = AU.ac, d = .5, x = at + .2;
  const gris = ac.createGain(), g1 = ac.createGain(), bp1 = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), a1 = ac.createOscillator(), a2 = ac.createOscillator();
  a1.type = 'sawtooth'; a1.frequency.setValueAtTime(170, at); a1.frequency.linearRampToValueAtTime(240, x); a2.type = 'square'; a2.frequency.setValueAtTime(175, at); a2.frequency.linearRampToValueAtTime(236, x);
  bp1.type = 'bandpass'; bp1.Q.value = 2.5; bp1.frequency.setValueAtTime(820, at); bp1.frequency.linearRampToValueAtTime(1000, x); am.gain.value = .65; l.type = 'square'; l.frequency.value = 50; lg.gain.value = .35; l.connect(lg); lg.connect(am.gain);
  g1.gain.value = 0; g1.gain.setValueAtTime(0, at); g1.gain.linearRampToValueAtTime(.12 * v, at + .02); g1.gain.setValueAtTime(.12 * v, at + .1); g1.gain.linearRampToValueAtTime(0, x + .1);
  a1.connect(bp1); a2.connect(bp1); bp1.connect(am); am.connect(g1); g1.connect(gris); gris.connect(AU.bS); for (const n of [a1, a2, l]) { n.start(at); n.stop(x + .15); }
  const o = ac.createOscillator(), g2 = ac.createGain(), bp2 = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(250, at + .08); o.frequency.linearRampToValueAtTime(300, x); o.frequency.linearRampToValueAtTime(234, at + d);
  bp2.type = 'bandpass'; bp2.frequency.setValueAtTime(900, at + .08); bp2.frequency.linearRampToValueAtTime(1100, x); bp2.Q.value = 3; g2.gain.value = 0; g2.gain.setValueAtTime(0, at + .08); g2.gain.linearRampToValueAtTime(.075 * v, x); g2.gain.setValueAtTime(.075 * v, at + d - .12); g2.gain.setTargetAtTime(0, at + d - .1, .035);
  o.connect(bp2); bp2.connect(g2); g2.connect(AU.bS); o.start(at + .08); o.stop(at + d + .25);
  tone(50, at, .3, .022 * v, 'sawtooth', null, AU.bS); }
/* el temblor de la cartulina atascada (dur): el plástico que castañetea contra sí mismo, cada vez más flojo */
function sonTiemblaDN(at, dur, v = 1) { for (let d = 0, k = 0; d < dur - .05; k++) { const u = d / dur, w = v * (1 - .55 * u); noiseHit(at + d, .02, { type: 'bandpass', f: 3000 + 1300 * hsh(k, 161), q: 6, vol: .022 * w }); if (k % 4 === 0) tone(1650 + 200 * hsh(k, 163), at + d, .03, .006 * w, 'triangle', 2300);
  d += .05 + .035 * hsh(k, 165); } }
/* la Reserva se queda en blanco: la imagen se borra de golpe (un barrido que cae), el temblor y la estática que se apaga; y la cartulina vacía, que suena hueca */
function sonBlancoDN(at, v = 1) { const s = planoSV(1800, at, .32, .012 * v, 'sawtooth'); s.frequency.setValueAtTime(1800, at); s.frequency.exponentialRampToValueAtTime(110, at + .32);
  noiseHit(at, .35, { type: 'bandpass', f: 4200, f2: 500, q: 1.6, vol: .09 * v, atk: .01 }); sonTiemblaDN(at + .05, .5, .8 * v); estaticaSV(at + .1, .8, .6 * v, true);
  tacSV(at + .6, .45 * v, 1, .2); tone(310, at + .62, .25, .02 * v, 'triangle', 280); }
/* la patada a la consola (o la que devuelve la Reserva, con copia: lo mismo, con su nota cuadrada): el pie, la chapa que retumba */
function sonPatadaDN(at, v = 1, copia = false) { kick3(at, .8 * v); for (const [f, a, d] of [[233, .04, .7], [367, .025, .5], [611, .014, .35], [977, .007, .25]]) tone(f, at + .01, d, a * v, 'sine', f * .985);
  noiseHit(at + .01, .1, { type: 'bandpass', f: 900, q: 1.3, vol: .1 * v }); if (copia) notaCopiaSV(52, at + .01, .09, .5 * v); }
/* Ramiro, al suelo: el golpe, la gabardina y un cuac pequeño */
function sonCaidaDN(at, v = 1) { thump(at, .3 * v, 120); cloth(at - .05, .3, .5 * v); noiseHit(at, .06, { type: 'bandpass', f: 600, q: 1.5, vol: .06 * v }); quack(at + .22, .45 * v, 280); }
/* la puerta del ascensor de Rejilla: llega (dur de zumbido que baja, el ding y las puertas que se abren) */
function sonAscensorLlegaDN(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), z = at + dur;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(118, at); o.frequency.exponentialRampToValueAtTime(52, z); lp.type = 'lowpass'; lp.frequency.value = 480; g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.022 * v, at + .4); g.gain.setValueAtTime(.022 * v, z - .2); g.gain.linearRampToValueAtTime(0, z);
  o.connect(lp); lp.connect(g); g.connect(AU.bS); o.start(at); o.stop(z + .05); ruidoMN(at, dur, { type: 'lowpass', f: 300, vol: .018 * v, brown: true, atk: .3, rel: .2 });
  tone(1568, z, 1.3, .036 * v, 'sine'); tone(3136, z, .5, .01 * v, 'sine'); tone(1568, z, .3, .005 * v, 'square');
  noiseHit(z + .1, .75, { type: 'bandpass', f: 560, f2: 900, q: 1, vol: .05 * v, atk: .15 }); thump(z + .85, .12 * v, 140); }
/* las puertas del ascensor que se cierran */
function sonAscensorCierraDN(at, v = 1) { noiseHit(at, .6, { type: 'bandpass', f: 900, f2: 520, q: 1, vol: .05 * v, atk: .12 }); thump(at + .62, .2 * v, 120); }
/* el siete por dentro (dur): el motor por el suelo, las ruedas en el asfalto mojado y los baches */
function sonSieteDN(at, dur, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), fin = at + dur, pk = .016 * v; lp.type = 'lowpass'; lp.frequency.value = 260; lp.Q.value = .8;
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .3); g.gain.setValueAtTime(pk, fin - .3); g.gain.linearRampToValueAtTime(0, fin); lp.connect(g); g.connect(AU.bS);
  for (const [m, tp, k] of [[1, 'sawtooth', 1], [1.5, 'square', .4], [2.02, 'sawtooth', .3]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; og.gain.value = k; os.frequency.setValueAtTime(58 * m, at);
    for (let d = 2; d < dur; d += 4) os.frequency.linearRampToValueAtTime((58 + 6 * Math.sin(d * .7)) * m, at + d); os.connect(og); og.connect(lp); os.start(at); os.stop(fin + .05); }
  ruedasMN(at, dur, .35 * v); ruidoMN(at, dur, { type: 'bandpass', f: 2600, q: .8, vol: .008 * v, atk: .3, rel: .3 });
  for (let d = 1.1, k = 0; d < dur - .4; k++) { thump(at + d, .05 * v, 90 + 30 * hsh(k, 171)); noiseHit(at + d, .05, { type: 'bandpass', f: 1500, q: 3, vol: .012 * v }); d += 1.6 + 1.8 * hsh(k, 173); } }
/* el arco del vestíbulo, que deniega: un zumbido grave y feo (uno por cada expulsado) */
function sonArcoDN(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2200, q: 4, vol: .04 * v }); planoSV(185, at, .4, .05 * v); planoSV(196, at, .4, .03 * v); planoSV(370, at, .4, .01 * v, 'sawtooth'); }
/* ---------- el tema de Ramiro, en mayor y lento ---------- */
/* RRIFF hasta su primer «mi» de vuelta (corcheas 0–10), en MI MAYOR (aMayorCB: sol → sol#, re → re#, do → do#) y a e8 por corchea, con su guitarra sin
   trémolo y una caja de música arriba; la última nota, larga, sobre el acorde de mi mayor */
const RIFF_DN = { e8: .34, hasta: 10 };
function riffMayorDN(E, a, v = 1) { const e8 = RIFF_DN.e8;
  for (const [s, n, d] of RRIFF) { if (s > RIFF_DN.hasta) continue; const m = aMayorCB(n), fin = s === RIFF_DN.hasta, dur = fin ? .8 : d * e8 * .92;
    E.push([r2DN(a + s * e8), at => { surf(m, at, dur, .55 * v, false); mbox(m + 12, at, (fin ? .4 : .28) * v); if (fin) { mbox(m + 24, at + .02, .22 * v); pad([52, 56, 59, 64], at, 1.0, .5 * v); tri(40, at, .8, .7 * v); } }]); } }
/* el acorde de Ramiro (el de espías: mi menor con séptima mayor y novena) que se resuelve a mi mayor en `r` */
function sonResuelveDN(at, r, v = 1) { const d0 = Math.max(.3, r - at);
  pad([52, 55, 59, 63, 66], at, d0 + .15, .6 * v, 'triangle'); tri(40, at, d0, .6 * v);
  pad([52, 56, 59, 64, 68], r, 3.4, .62 * v, 'triangle'); tri(40, r, 3.2, .7 * v); mbox(80, r, .3 * v); }
/* ---------- los instantes exactos (para las escenas) ---------- */
/* SON_DN, por escena (todo en segundos de película). Arriba: q (la negra del tema de la Copia: 0,6) · compas (2,4) · vals { q: 0,5, compas: 1,5 } (el del
   escáner) · bar { q: 0,9, compas: 3,6 } (el tema del bar) · haz (lo que dura la banda de luz al cruzar: 3,2) · narra [[desde, hasta, 'ESCENA.clave']…].
   DNPRO · lluvia (desde el primer cuadro) · ding (el ding-dong antes del parte) · zumba (el ascensor empieza a sonar, subiendo) · ascensor (DING: llega; las
     puertas se abren entre puertas[0] y puertas[1]) · pulso [de, a] (el pulso de la Copia mientras la Reserva sale y lee) · tacs [5] (la Reserva sale del
     ascensor: un tac por negra) · blas [t, t] (el motivo de Blas, antes de la 445 y la 446) · tacsMesa [4] (va a la mesa) · coge (coge la orden: el papel)
     · tension [de, a] (el pedal que crece hasta el sello) · sello (EL SELLO: DUPLICADO · EXPULSADA; el golpe hacia delante y el inserto) · vaso (la Copia
     coge el vaso del clavel) · tacsSale [4] (se va) · cierra (las puertas del ascensor se cierran).
   DNTTL · tema (el pulso empieza) · compases [4] · barra (la barra de luz empieza a barrer) · barraFin (acaba: = golpe) · golpe (el título entero: entra el
     tema de la Copia, lleno) · fin (el último golpe).
   DNOCHO · campanas [8] · haz (la banda de luz empieza a cruzar el cielo; hazFin, acaba) · nace (EL FOLIO EMPIEZA A CAER: la Carmen gris está de pie en
     nace + 0,95; = grisDN nace) · mete (la Carmen gris agarra a la de verdad) · caja (la caja de ARCHIVO se cierra) · plastifica, plastificaFin · llega ·
     pasos [4] · regadera (el clinc del asa) · riega (la regadera se inclina) · agua [de, a] · chof (EL AGUA DA EN LA COPIA: = grisDN moja; en 1 s es un folio)
     · tinta [de, a] · abre (la caja se abre: sale Carmen) · mas (la luz pasa otra vez; masFin) · nacen [6] (las copias de DNV.PLAZA.grises, en orden) · pedal
     [de, a] (la tensión, de copia1 al chof).
   DNFUENTE · murmullo [de, a] (el «no consta» de la plaza llena de copias) · llave (Rosa gira la llave: el chirrido) · abre (EL CHORRO SALE: = fuenteTopeDN
     abre) · chof [6] (cada copia que se moja: = grisDN moja) · cajas [3] (se abren) · aplauso, aplausoFin · fanfarria · haz, hazFin · otra (= nacen[0]) ·
     nacen [8] (las copias nuevas) · pedal [de, a] (crece hasta el bar y se corta).
   DNBAR · tema [de, a] (el tema del bar, hasta que se abre la puerta) · narra · entra (LA PUERTA SE ABRE: la campanilla; la banda se para en seco) · tacs [3]
     (la Copia entra) · gotas [5] (chorrea) · copia [de, a] (su tema) · papel (el inserto) · papelSello (el sello que cae en la ficha) · retoma [de, a] (vuelve
     la banda) · vaso (Tequila lo desliza) · para (¡toc!: ella lo para) · devuelve (lo devuelve) · vuelve (¡toc!: llega a Tequila, y el golpe de la banda) ·
     rosa (la puerta: entran Rosa y la Tetera) · juguete (la copiadora de juguete en la barra: se pone en marcha) · atasco (se atasca: el pitido pequeño) ·
     mira (la tensión) · decide (la chapa de la Copia, antes de «Yo me atasco.») · fin (el acorde final).
   DNREJ · siete [de, a] (el siete por dentro) · tema [de, a] (el tema de la Copia, en el siete) · frena · arco [t, t] (el arco pita: EXPULSADO, EXPULSADA) ·
     abre (Blas abre la puerta) · blas · hilo [de, a] (el hilo musical del vestíbulo) · puertaTejado · escaner (el zumbido) · vals [de, a] · compases [t…]
     (cada compás del vals) · chucs [t…] (CADA CHUC DEL ESCÁNER: el uno y el dos de cada compás, y desde mira, cada vez más deprisa) · barras [t…] (la barra
     de luz del escáner, cada dos compases) · patada (el pie en la consola) · scan [de, a] (la barra recorre a la Reserva) · devuelta (la Reserva devuelve
     la patada) · cae (Ramiro, al suelo) · frente (las dos se escanean a la vez: [de, a]) · quietas (se quedan quietas: el vals se calla) · tension [de, a] ·
     espejo (Ramiro saca el espejo: el destello) · mira (la Copia se mira) · scanMira [de, a] · atascoCopia (la Copia se atasca: tiembla) · cuec [4] ·
     tiembla [de, a] · blanco (LA RESERVA SE QUEDA EN BLANCO) · atasco (el escáner: el pitido de cuatro, en el 99 %) · pfft (¡PFFFT!: humo de tóner; se corta
     todo) · folios (Almagre: la lluvia de folios) · blancos [6] (las copias grises se quedan en blanco: = grisDN blanco) · cajas [3] (se abren) · narra.
   DNYA · cuec [6] (la Copia sigue atascada) · tiembla [de, a] · tapa (el sombrero sobre el espejo) · vuelve (se queda quieta) · cuac (EL GRAZNIDO: el «Cuac»
     de su línea, letra por letra) · resuelve (el acorde de Ramiro se resuelve a mayor) · riff [9] (cada nota del tema de Ramiro en mayor) · fin (la última).
   DNEPI · lluvia · ding · blas · boli (despega el boli de su esquina: el celo) · tacha (la raya que tacha COPIAR ALMAGRE; tachaFin) · escribe [de, a] (LAS
     TORRIJAS) · firma (la firma nueva; firmaFin) · sello (COMPULSADA) · boton (tres notas, después de «Es una receta.») · ventanal.
   DNCAR · apaga (TEQUILA se apaga) · zumbido (el clac) · neon [18] (RAMIRO LAGOS VOLVERÁ, sin espacios) · sub [10] («(con copia)», sin espacios) · campana ·
     tema · compases [4] · golpe (el acorde final) · eco (la copia: la chapa y la nota en cuadrada). */
const SON_DN = (() => { const r2 = r2DN, q = TEMACOP_SV.q, cp = 4 * q, qV = 60 / DUPLEX_T.bpm, cpV = 3 * qV, qB = TEMASON_MQ.q, cpB = 4 * qB;
  const mas = (t0, Ls) => Ls.map(d => r2(t0 + d)), cada = (t0, n, paso) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005), letra = (t, i) => { const d = linea(t); return d ? r2(t + revLineaMT(d.txt, d.mood)[i]) : t; };
  const narraDe = (S, ks) => ks.map(k => [r2(S[k] - .15), r2(S[k + 'E'] + .1)]);
  const letras = (t0, txt, paso, jit, seed, pal) => { const L = []; let t = t0, k = 0; for (const ch of txt) { if (ch === ' ') { t += pal; continue; } L.push(r2(t + jit * (hsh(k, seed) - .5))); t += paso; k++; } return L; };
  /* DIRECCIÓN: DOS · Rejilla, la planta 100, jueves 6:00 */
  const P = DNPRO, pulsoP = r2(P.entra + 1.2), kMesa = Math.ceil((P.mesa + .2 - pulsoP) / q - 1e-6), selloP = r2(P.sello + .5);
  const DNPRO_ = { lluvia: P.A, ding: r2(P.parte - 1.42), zumba: r2(P.entra - 2.6), ascensor: r2(P.entra + .15), puertas: [r2(P.entra + .25), r2(P.entra + 1.0)], pulso: [pulsoP, r2(P.porque - .3)],
    tacs: cada(pulsoP, 5, q), blas: [r2(P.p445 - .34), r2(P.p446 - .34)], tacsMesa: cada(r2(pulsoP + kMesa * q), 4, q), coge: r2(P.mesa + 2.6), tension: [r2(P.regla - .1), selloP], sello: selloP,
    vaso: r2(P.llevar + .4), tacsSale: cada(r2(P.sale + .2), 4, q), cierra: r2(P.sale + 2.6) };
  /* TÍTULOS: el pulso desde el principio; la barra barre en el segundo compás; el golpe en el tercero, y el tema de la Copia, lleno, dos compases */
  const TT = DNTTL, temaT = r2(TT.A + .2), golpeT = r2(temaT + 2 * cp);
  const DNTTL_ = { tema: temaT, compases: cada(temaT, 4, cp), barra: r2(temaT + cp), barraFin: golpeT, golpe: golpeT, fin: r2(TT.END - .3) };
  /* VECINOS GRISES · Almagre, la plaza, 8:00 */
  const O = DNOCHO, hazO = r2(O.haz + .1), naceO = r2(O.copia1 + .3), chofO = r2(O.chof + .3), masO = r2(O.mas + .2);
  const DNOCHO_ = { campanas: cada(O.A + .25, 8, .62), haz: hazO, hazFin: r2(hazO + HAZ_DN), nace: naceO, mete: r2(O.caja + .1), caja: r2(O.caja + .7), plastifica: r2(O.plastifica + .2), plastificaFin: r2(O.plastifica + 1.3),
    llega: O.llega, pasos: cada(O.llega, 4, .32), regadera: r2(O.llega + 1.35), riega: O.chof, agua: [r2(O.chof + .1), r2(O.chof + 1.15)], chof: chofO, tinta: [chofO, r2(chofO + 1)], abre: r2(O.abre + .3),
    mas: masO, masFin: r2(masO + HAZ_DN), nacen: cada(r2(masO + .6), 6, .35), pedal: [r2(O.copia1 - .2), chofO] };
  /* LA FUENTE */
  const F = DNFUENTE, abreF = r2(F.abre + .5), hazF = r2(F.haz + .1), otraF = r2(F.otra + .1);
  const DNFUENTE_ = { murmullo: [r2(masO + 2.0), abreF], llave: r2(F.abre + .1), abre: abreF, chof: mas(F.chof, [0, .53, .98, 1.53, 2.08, 2.68]), cajas: mas(F.aplauso, [.1, .48, .93]),
    aplauso: r2(F.aplauso + .35), aplausoFin: r2(F.haz - .1), fanfarria: r2(F.aplauso + .3), haz: hazF, hazFin: r2(hazF + HAZ_DN), otra: otraF, nacen: cada(otraF, 8, .32), murmullo2: [r2(otraF + 2.4), F.END], pedal: [r2(F.otra + .2), F.END] };
  /* EL CLUB · el bar. El tema hasta la puerta; el de la Copia (4 compases); la banda otra vez hasta el juguete (parada para el vaso) */
  const B = DNBAR, temaB = r2(B.A + .3), puertaB = r2(B.entra + .3), copiaB = r2(B.entra + .5), retomaB = r2(copiaB + 4 * cp), vasoB = r2(B.vaso + .4), paraB = r2(vasoB + 1.4), devB = r2(B.devuelve + .3), vuelveB = r2(devB + 1.2), jugB = r2(B.juguete + .3);
  const DNBAR_ = { tema: [temaB, puertaB], narra: narraDe(B, ['narra1', 'narra2']), entra: puertaB, tacs: cada(copiaB, 3, q), gotas: mas(B.entra, [.9, 1.5, 2.3, 3.4, 4.6]), copia: [copiaB, retomaB],
    papel: B.papel, papelSello: r2(B.papel + .7), retoma: [retomaB, jugB], vaso: vasoB, para: paraB, devuelve: devB, vuelve: vuelveB, rosa: r2(B.rosa + .2), juguete: jugB, atasco: r2(jugB + .6),
    mira: r2(B.mira + .1), decide: r2(B.yomeatasco - .15), fin: r2(B.yomeatascoE + .25) };
  /* EL TEJADO: el siete, el vestíbulo, el tejado (el vals y el chuc-chuc hasta el atasco), y Almagre */
  const R = DNREJ, valsR = r2(R.tejado + .4), quietasR = r2(R.frente + 1.3), atascoR = r2(R.pct99 + 1.45), chucs = [], compases = [], barras = [];
  for (let k = 0; ; k++) { const t0 = valsR + k * cpV; if (t0 >= R.mira - .01) break; chucs.push(r2(t0)); if (t0 + qV < R.mira - .01) chucs.push(r2(t0 + qV)); if (t0 < R.frente + .3) compases.push(r2(t0)); if (k % 2 === 0) barras.push(r2(t0)); }
  { let t = chucs[chucs.length - 1], d = qV; while (true) { d = Math.max(.16, d * .9); t += d; if (t > atascoR - .12) break; chucs.push(r2(t)); } }
  const atCopia = r2(R.mira + 1.0);
  const DNREJ_ = { siete: [R.A, R.arco], tema: [r2(R.siete + .2), r2(R.siete + .2 + 4 * cp)], frena: r2(R.siempreE - .6), arco: mas(R.arco, [.5, 1.2]), abre: r2(R.arco + 1.8), blas: r2(R.p447 - .34),
    hilo: [r2(R.arco + .1), R.tejado], puertaTejado: R.tejado, escaner: R.tejado, vals: [valsR, r2(R.frente + .3)], compases, chucs, barras,
    patada: r2(R.patada + .4), scan: [r2(R.patada + .75), r2(R.patada + 1.45)], devuelta: r2(R.patada + 1.55), cae: r2(R.patada + 2.0),
    frente: [r2(R.frente + .4), r2(R.frente + 1.2)], quietas: quietasR, tension: [quietasR, R.mira], espejo: r2(R.espejo + .4), mira: R.mira, scanMira: [r2(R.mira + .2), r2(R.mira + .8)],
    atascoCopia: atCopia, cuec: mas(atCopia, [.2, .7, 1.15, 1.55]), tiembla: [atCopia, R.folios], blanco: r2(R.mira + 2.9), atasco: atascoR, pfft: r2(atascoR + 1.0),
    folios: R.folios, blancos: mas(R.folios, [.15, .4, .7, .95, 1.25, 1.6]), cajas: mas(R.folios, [2.3, 2.8, 3.4]), narra: narraDe(R, ['narra3', 'narra4']) };
  /* YA ESTÁ · el «...Cuac.» y el acorde que se resuelve */
  const Y = DNYA, tapaY = r2(Y.tapa + .3), cuacY = letra(Y.cuac, 3), resY = r2(cuacY + .9), riffY = RRIFF.filter(([s]) => s <= RIFF_DN.hasta).map(([s]) => r2(resY + s * RIFF_DN.e8));
  const DNYA_ = { cuec: mas(Y.atasco, [0, .5, 1.0, 1.55, 2.15]).concat([r2(Y.yaestaE + .1)]), tiembla: [Y.A, tapaY], tapa: tapaY, vuelve: r2(Y.vuelve + .2), cuac: cuacY, resuelve: resY, riff: riffY, fin: riffY[riffY.length - 1] };
  /* UNA RECETA · Rejilla, la planta 100, viernes */
  const X = DNEPI;
  const DNEPI_ = { lluvia: X.A, ding: r2(X.parte - 1.42), blas: [r2(X.p448 - .34)], boli: r2(X.tacha + .3), tacha: r2(X.tacha + .9), tachaFin: r2(X.tacha + 1.35), escribe: [r2(X.tacha + 1.6), r2(X.torrijas + .05)],   /* (LAS TORRIJAS se escribe cuando la megafonía lo dice) */
    firma: r2(X.firma + .1), firmaFin: r2(X.firma + .7), sello: r2(X.firma + .82), boton: r2(X.recetaE + .1), ventanal: X.ventanal };
  /* CARTEL (como en «Panorama»: el tema de Ramiro como blues lento, desde dentro) */
  const K = DNCAR, temaK = r2(K.A + .6), neonK = letras(K.A + 1.1, 'RAMIRO LAGOS VOLVERÁ', .21, .05, 21, .3), subK = letras(neonK[neonK.length - 1] + .8, '(con copia)', .09, .02, 23, .12), golpeK = r2(temaK + 14 * RAMBAR_MQ.q);
  const DNCAR_ = { apaga: r2(K.A + .5), zumbido: r2(K.A + 1.0), neon: neonK, sub: subK, campana: r2(subK[subK.length - 1] + .3), tema: temaK, compases: cada(temaK, 4, 4 * RAMBAR_MQ.q), golpe: golpeK, eco: r2(golpeK + .45) };
  const narra = [];
  for (const [nom, Z, ks] of [['DNBAR', DNBAR_, ['narra1', 'narra2']], ['DNREJ', DNREJ_, ['narra3', 'narra4']]]) Z.narra.forEach(([a, b], i) => narra.push([a, b, nom + '.' + ks[i]]));
  return { q, compas: cp, vals: { q: qV, compas: cpV }, bar: { q: qB, compas: cpB }, haz: HAZ_DN, narra,
    DNPRO: DNPRO_, DNTTL: DNTTL_, DNOCHO: DNOCHO_, DNFUENTE: DNFUENTE_, DNBAR: DNBAR_, DNREJ: DNREJ_, DNYA: DNYA_, DNEPI: DNEPI_, DNCAR: DNCAR_ }; })();
/* el acorde de cada línea del narrador fuera del bar (dentro, el del compás del tema) */
const NARRA_AC_DN = { 'DNREJ.narra3': 'm', 'DNREJ.narra4': 'VI' };
/* ---------- la partitura ---------- */
function filmEventsDN() {
  const E = [], at = (t, f) => E.push([t, f]), Y = SON_DN, T = TEMASON_MQ, cpB = 4 * T.q;
  const P = Y.DNPRO, TT = Y.DNTTL, O = Y.DNOCHO, F = Y.DNFUENTE, B = Y.DNBAR, R = Y.DNREJ, A = Y.DNYA, X = Y.DNEPI, K = Y.DNCAR;
  const gorriones = (a0, b0, v = 1) => { for (let t = a0, k = 0; t < b0; k++) { const kk = k; at(t, a => sonGorrionesMT(a, v, kk + a0)); t += 1.3 + 2.6 * hsh(k, a0); } };
  const tacs = (Ls, v = .45, sordo = .5) => Ls.forEach((t, k) => at(t, a => tacSV(a, v, k, sordo)));
  /* LAS VOCES: la megafonía y las copias grises, por la bocina (megaVozMT en lugar de su bleep); la Reserva, la voz de la Copia más grave y más plana; Blas,
     bajito, más presente; Tequila, como en «Panorama»; Carmen, dentro de la caja, sorda; y del «...Cuac.» se callan las letras (suena cuacDN) */
  const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = d => BL.filter(b => b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001);
  const VZ = typeof ELENCO !== 'undefined' && ELENCO.tequila && ELENCO.tequila.voz ? ELENCO.tequila.voz : null, cen = (VZ ? VZ.base : 440) * ((MOODS.lento || {}).pitch ?? .94), kT = clamp(cen, 135, 205) / cen;
  for (const d of DLG) { const L = deLinea(d);
    if (d.who === 'megafonia') for (const b of L) { b.mute = true; at(b.t, a => megaVozMT(a, b, 1.3)); }
    if (d.who === 'gris') for (const b of L) { b.mute = true; at(b.t, a => megaVozMT(a, { f: (b.f0 ?? b.f) * .92, vol: b.vol, dur: b.dur }, 1.25)); }
    if (d.who === 'reserva' && L.length) { for (const b of L) b.f0 = b.f0 ?? b.f; const med = L.reduce((s, b) => s + b.f0, 0) / L.length; for (const b of L) b.f = (med + (b.f0 - med) * .3) * .96; }
    if (d.who === 'blas') for (const b of L) { b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * (d.mood === 'bajito' ? 1.8 : 1.1); if (d.mood === 'bajito') { b.dur0 = b.dur0 ?? b.dur; b.dur = b.dur0 * 1.4; } }
    if (d.who === 'tequila' && Math.abs(kT - 1) > .001) for (const b of L) { b.f0 = b.f0 ?? b.f; b.f = b.f0 * kT; b.wave = 'triangle'; }
    if (d.who === 'carmen' && Math.abs(d.t - DNOCHO.oiga) < .01) for (const b of L) { b.mute = true; at(b.t, a => vozCajaDN(a, b, 1)); }
    if (d.who === 'copia' && Math.abs(d.t - DNYA.cuac) < .01) for (const b of L) b.mute = true; }
  /* EL NARRADOR: fuera del bar, el acorde de su línea; dentro, el del compás del tema (se vuelve a tocar si el compás cambia de acorde) */
  for (const [t0, t1, key] of Y.narra) { const g = key.startsWith('DNBAR') ? [B.tema[0], 0] : null;
    if (!g) { const ch = NARRA_AC_DN[key] || 'm'; at(t0, a => sonNarraMQ(a, t1 - t0 + 1.2, ch, 1)); continue; }
    const chAt = t => T.acordes[(g[1] + Math.floor((t - g[0]) / cpB + 1e-6)) % 12], golpes = [[t0, chAt(t0)]];
    for (let k = Math.ceil((t0 - g[0]) / cpB + 1e-6); g[0] + k * cpB < t1 - .3; k++) { const tb = g[0] + k * cpB, ch = chAt(tb + .01); if (ch !== golpes[golpes.length - 1][1]) golpes.push([tb, ch]); }
    golpes.forEach(([tt, ch], i) => { const fin = i + 1 < golpes.length ? golpes[i + 1][0] + .4 : t1 + 1.2; at(tt, a => sonNarraMQ(a, fin - tt, ch, .9)); }); }
  /* DIRECCIÓN: DOS · la planta 100 (lechos: la lluvia, lejísimos; el fluorescente). Ding-dong y el parte; el ascensor que llega (zumbido, ding, puertas); EL PULSO de
     la Copia mientras sale la Reserva (sus tacs) y lee la orden; silencio para «...¿Por qué?» «¿Por qué?»; el pedal que crece hasta EL SELLO (compulsaSV: el re
     menor que se tuerce); el motivo de Blas; el vaso del clavel; los tacs de la Copia que se va y las puertas */
  at(P.ding, a => dingMN(a, .7)); at(P.zumba, a => sonAscensorLlegaDN(a, P.ascensor - P.zumba, .9)); P.blas.forEach(t => at(t, a => motivoBlasMT(a, .32)));
  temaCopiaSV(E, P.pulso[0], P.pulso[1], { sinTema: true, v: .4 }); tacs(P.tacs, .42, .6); tacs(P.tacsMesa, .4, .6); at(P.coge, a => { paperFlip(a, .7); noiseHit(a + .08, .2, { type: 'bandpass', f: 2600, f2: 3600, q: 2, vol: .02, atk: .06 }); });
  at(P.tension[0], a => pedalCopiaMN(a, P.tension[1] - P.tension[0], .35)); at(P.sello, a => compulsaSV(a, .8));
  at(P.vaso, a => { tone(1900, a, .12, .012, 'sine', 1880); noiseHit(a, .02, { type: 'bandpass', f: 2400, q: 3, vol: .025 }); }); tacs(P.tacsSale, .42, .6); at(P.cierra, a => sonAscensorCierraDN(a, .9));
  /* TÍTULOS: el pulso de la Copia; la barra de luz de la fotocopiadora (el barrido que sube); el golpe y el tema, lleno */
  temaCopiaSV(E, TT.tema, TT.fin - .05, { temaDesde: 2, lleno: true, v: .55 }); at(TT.barra, a => { barridoJ(a, TT.barraFin - TT.barra, 1.0); zumbidoJ(a, TT.barraFin - TT.barra, 3); });
  at(TT.golpe, a => { thump(a, .5, 60); noiseHit(a, .35, { type: 'highpass', f: 3000, vol: .06 }); chucJ(a, 1); }); at(TT.fin, a => { chapaMN(a, .7); thump(a, .3, 55); });
  /* VECINOS GRISES: la plaza (gorriones, la fuente: lechos), las ocho; LA LUZ (el trueno de papel); el folio y la Carmen gris; su pedal; la caja; Carmen, sorda; la
     plastificadora; Ramiro y la regadera; ¡CHOF!; la caja que se abre; la luz otra vez y las copias que nacen por toda la plaza */
  gorriones(DNOCHO.A + .3, O.haz - .3, 1.5); gorriones(O.chof + 1.4, O.mas - .2, 1.0); sonCampanadasMQ(E, O.campanas, 1, { lejos0: .15, lejos1: .45 });
  at(O.haz, a => sonHazDN(a, HAZ_DN, 1)); at(O.nace, a => sonNaceDN(a, 1, 0)); at(O.pedal[0], a => pedalSV(a, O.pedal[1] - O.pedal[0], .2, .06));
  at(O.mete, a => { cloth(a, .3, .5); whoosh(a, .3, .3, 600, 1400); }); at(O.caja, a => sonCajaDN(a, 1)); at(O.plastifica, a => bzzPlastSV(a, O.plastificaFin - O.plastifica, .7));
  O.pasos.forEach((t, k) => at(t, a => stepTap(a, .5, 760 + 40 * (k % 2)))); at(O.regadera, a => sonRegaderaMQ(a, .8)); at(O.riega, a => sonRegaderaMQ(a, .8, true)); at(O.agua[0], a => sonAguaCaeMQ(a, O.agua[1] - O.agua[0], .8));
  at(O.chof, a => sonChofDN(a, 1, 0)); at(r2DN(O.chof + 1.2), a => { pizzMN(64, a, .45); pizzMN(71, a + .3, .45); }); at(O.abre, a => sonCajaDN(a, .9, true));
  at(O.mas, a => sonHazDN(a, HAZ_DN, 1.1)); O.nacen.forEach((t, k) => at(t, a => sonNaceDN(a, .8 - .05 * k, k + 1)));
  /* LA FUENTE: el murmullo de las copias; el pedal (desde la segunda luz hasta la llave); la llave; EL CHORRO (y el agua sobre la plaza, cada segundo); ¡CHOF!
     ×6; las cajas; el aplauso y la fanfarria; la luz; las copias nuevas; el pedal, hasta el bar */
  at(F.murmullo[0], a => sonMurmulloGrisDN(a, F.murmullo[1] - F.murmullo[0], 3)); at(F.murmullo2[0], a => sonMurmulloGrisDN(a, F.murmullo2[1] - F.murmullo2[0], 3.3));
  at(r2DN(O.mas + .6), a => pedalCopiaMN(a, F.abre - O.mas - .6, .25));
  at(F.llave, a => sonLlaveFuenteDN(a, 1)); at(F.abre, a => sonChorroDN(a, 1)); for (let t = F.abre + .6, k = 0; t < DNFUENTE.END - .3; t += 1, k++) { const kk = k; at(r2DN(t), a => sonLluviaFuenteDN(a, 1, kk)); }
  F.chof.forEach((t, k) => at(t, a => sonChofDN(a, .9 - .04 * k, k + 1))); F.cajas.forEach((t, k) => at(t, a => sonCajaDN(a, .8, true)));
  at(F.aplauso, a => sonAplausoCV(a, F.aplausoFin - F.aplauso, .8, { sube: .4, baja: .9 })); at(F.fanfarria, a => fanfarriaDN(a, .9));
  at(F.haz, a => sonHazDN(a, HAZ_DN, 1.1)); F.nacen.forEach((t, k) => at(t, a => sonNaceDN(a, .75 - .04 * k, k + 10)));
  at(F.pedal[0], a => pedalCopiaMN(a, F.pedal[1] - F.pedal[0], .3));
  /* EL CLUB: el tema del bar (sordo para el narrador); LA PUERTA: la banda se para en seco y entra la Copia con su tema; las gotas; el sello de la ficha; la
     banda vuelve; el vaso, ida y vuelta (la banda se para; ¡toc!, ¡toc! y el golpe); la puerta otra vez; el juguete que se atasca; la tensión; la chapa y el
     acorde final */
  const callaN = B.narra.map(([a, b]) => [a, b, 'narra']);
  musTemaBarMQ(E, B.tema[0], B.tema[1], { de: 0, bajoVoz: 1, bajoTodo: 1, calla: callaN, corta: B.tema[1] });
  at(B.entra, a => sonPuertaBarMQ(a, .8)); temaCopiaSV(E, B.copia[0], B.copia[1] - .02, { una: true, v: .42, pedal: false }); tacs(B.tacs, .45, .3); B.gotas.forEach((t, k) => at(t, a => gotaSV(a, .5 - .05 * k)));
  at(B.papel, a => paperFlip(a, .6)); at(B.papelSello, a => sonSelloNC(a, .55));
  { const k5 = Math.ceil((B.vuelve - B.retoma[0]) / cpB - 1e-6);
    musTemaBarMQ(E, B.retoma[0], B.retoma[1], { de: 0, bajoVoz: 1, bajoTodo: 1, piano: [k5, 99], calla: [[B.vaso - .05, B.vuelve + .02, 'stop']], corta: B.retoma[1] }); }
  at(B.vaso, a => sonVasoDeslizaMQ(a, B.para - B.vaso, .9)); at(B.para, a => sonVasoParaMQ(a, .8)); at(B.devuelve, a => sonVasoDeslizaMQ(a, B.vuelve - B.devuelve, .85));
  at(B.vuelve, a => { sonVasoParaMQ(a, .9); const d = musBusMQ(); T.comp.m.forEach((n, i) => musPianoMQ(n, a + .02 + i * .01, .6, .5, d)); musBajoMQ(48, a + .02, 1, .5, d); musEscobillaMQ(a + .02, 1.2, 'golpe', d); });
  at(B.rosa, a => sonPuertaBarMQ(a, .7)); at(r2DN(B.rosa + 1.3), a => sonCierraBarMQ(a, .6));
  at(B.juguete, a => { thump(a, .08, 220); noiseHit(a, .02, { type: 'bandpass', f: 2200, q: 3, vol: .04 }); }); at(r2DN(B.juguete + .15), a => { barridoJ(a, .4, .5); chucJ(a + .05, .3); chucJ(a + .3, .3); });
  at(B.atasco, a => { for (let k = 0; k < 4; k++) tone(2637, a + k * .14, .07, .022, 'square'); noiseHit(a + .55, .5, { type: 'highpass', f: 1500, f2: 4000, vol: .05, atk: .02 }); papelJ(a + .6, .8, .35); });
  at(B.mira, a => sonNarraMQ(a, B.decide - B.mira + .2, 'v', .8)); at(B.decide, a => { chapaMN(a, .55); thump(a, .2, 58); }); at(B.fin, a => musFinalMQ(a, .9, musBusMQ(), 72));
  /* EL TEJADO. El siete: motor, ruedas y lluvia; el tema de la Copia, bajito. El vestíbulo: el arco (dos), Blas, el hilo musical. El tejado: el zumbido (lechos),
     el vals de Dúplex en menor, el chuc-chuc y la barra; la patada y la devuelta; las dos que se escanean y se quedan quietas (el pedal crece); el espejo; la
     Copia se mira: se atasca (tiembla, cuec, cuec); la Reserva, en blanco; el chuc-chuc se acelera hasta el 99 %: ATASCO y ¡PFFFT! Almagre: la lluvia de folios */
  at(R.siete[0], a => sonSieteDN(a, R.siete[1] - R.siete[0] + .05, 1)); temaCopiaSV(E, R.tema[0], R.tema[1] - .02, { una: true, v: .34, pedal: false }); at(R.frena, a => frenoJ(a, .6));
  R.arco.forEach(t => at(t, a => sonArcoDN(a, 1))); at(R.abre, a => { creak(a, .6); thump(a + .3, .08, 140); }); at(R.blas, a => motivoBlasMT(a, .32)); hiloMusicalMN(E, R.hilo[0], R.hilo[1], { v: .45 });
  at(R.puertaTejado, a => { rafagaMN(a, 2.4, .9); noiseHit(a, .05, { type: 'bandpass', f: 800, q: 1.5, vol: .06 }); });
  valsEscanerDN(E, R.vals[0], R.vals[1], .85); R.chucs.forEach((t, k) => at(t, a => chucJ(a, t > R.mira ? .5 + .4 * clamp((t - R.mira) / (R.atasco - R.mira)) : .45)));
  R.barras.forEach(t => at(t, a => barridoJ(a, 1.2, .45)));
  at(R.patada, a => sonPatadaDN(a, 1)); at(R.scan[0], a => sonScanDN(a, R.scan[1] - R.scan[0], 1)); at(R.devuelta, a => sonPatadaDN(a, 1, true)); at(R.cae, a => sonCaidaDN(a, 1));
  at(R.frente[0], a => { sonScanDN(a, R.frente[1] - R.frente[0], 1); sonScanDN(a + .02, R.frente[1] - R.frente[0], .8, true); }); at(R.tension[0], a => pedalCopiaMN(a, R.tension[1] - R.tension[0], .35));
  at(R.espejo, a => { cloth(a - .25, .25, .35); clingJ(a, .45); }); at(R.scanMira[0], a => sonScanDN(a, R.scanMira[1] - R.scanMira[0], 1.1));
  at(R.tiembla[0], a => sonTiemblaDN(a, R.tiembla[1] - R.tiembla[0], 1)); R.cuec.forEach((t, k) => at(t, a => cuecDN(a, .9 - .15 * k, { d: .3 - .03 * k, p: 1 + .04 * k, zz: .35 + .12 * k })));
  at(R.blanco, a => sonBlancoDN(a, 1)); at(R.atasco, a => atascoJ(a, 1.2)); at(R.pfft, a => { pfftJ(a, 1.1); ruidoMN(a + .2, 2.2, { type: 'highpass', f: 2600, vol: .03, vol2: .01, atk: .2, rel: 1 }); tone(200, a + .3, 1.4, .03, 'sawtooth', 55); });
  at(R.folios, a => sonFoliosDN(a, DNREJ.END - R.folios - .2, 1)); R.blancos.forEach((t, k) => at(t, a => sonBlancoGrisDN(a, .6, k)));
  R.cajas.forEach(t => at(t, a => sonCajaDN(a, .55, true))); gorriones(R.folios + 4.2, DNREJ.END - .4, .8);
  /* YA ESTÁ: la Copia, atascada (tiembla; cuec, cuec), hasta el sombrero; se queda quieta; «...Cuac.»: el graznido mitad y mitad, el acorde de Ramiro que se
     resuelve, y el tema de Ramiro en mayor, lento */
  at(A.tiembla[0], a => sonTiemblaDN(a, A.tiembla[1] - A.tiembla[0], .7)); A.cuec.forEach((t, k) => at(t, a => cuecDN(a, .6 - .06 * k, { d: .26 - .02 * k, p: 1.06 + .03 * k, zz: .55 + .06 * k })));
  at(A.tapa, a => { cloth(a - .2, .3, .5); thump(a, .06, 200); noiseHit(a, .1, { type: 'lowpass', f: 900, vol: .04, brown: true }); }); at(A.vuelve, a => { tacSV(a, .35, 0, .4); nicSV(a + .2, .4); });
  at(A.cuac, a => cuacDN(a, 1)); at(A.cuac, a => sonResuelveDN(a, a + (A.resuelve - A.cuac), 1)); riffMayorDN(E, A.resuelve, 1);
  /* UNA RECETA: la planta 100; ding-dong y el parte; Blas; el boli (el celo), el tachón, LAS TORRIJAS, la firma y el sello; tres notas de caja de música; el ventanal */
  at(X.ding, a => dingMN(a, .7)); X.blas.forEach(t => at(t, a => motivoBlasMT(a, .32)));
  at(X.boli, a => { noiseHit(a, .25, { type: 'highpass', f: 2600, f2: 5200, vol: .035, atk: .04 }); noiseHit(a + .26, .01, { type: 'bandpass', f: 3000, q: 4, vol: .04 }); });
  at(X.tacha, a => { noiseHit(a, X.tachaFin - X.tacha, { type: 'bandpass', f: 2900, f2: 3600, q: 3, vol: .05, atk: .02 }); }); at(X.escribe[0], a => garabatoMN(a, 10, .9)); at(X.escribe[1], a => garabatoMN(a, 8, .8));
  at(X.firma, a => garabatoMN(a, 6, 1)); at(X.sello, a => sonSelloNC(a, .7)); at(X.boton, a => { mbox(76, a, .45); mbox(80, a + .3, .4); mbox(83, a + .6, .45); pad([64, 68, 71], a + .6, 2.4, .35); });
  for (let t = X.ventanal + .2, k = 0; t < DNEPI.END - .3; t += 1, k++) { const kk = k; at(t, a => sonLluviaPlastMT(a, .5, kk + 700, 5)); }
  /* CARTEL: TEQUILA se apaga; el clac; RAMIRO LAGOS VOLVERÁ, letra a letra, y «(con copia)», más pequeño; una campanada lejos; la banda, desde dentro: el tema de
     Ramiro como blues lento, con el acorde final; y su eco fotocopiado */
  at(K.apaga, a => { noiseHit(a, .02, { type: 'bandpass', f: 1800, q: 3, vol: .05 }); planoSV(120, a, .08, .01, 'sawtooth'); }); at(K.zumbido, a => sonNeonClacMQ(a, .8));
  K.neon.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .75, k + 80))); K.sub.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .35, k + 120))); at(K.campana, a => sonCampanaMQ(a, .7, { lejos: .6 }));
  musTemaRamiroMQ(E, K.tema, K.golpe, { v: .9 }); at(K.eco, a => { chapaMN(a, .3); notaCopiaSV(48, a, 1.1, .35); notaCopiaSV(60, a + .01, 1.1, .2); });
  return E; }
/* ---------- los lechos y dónde estamos ---------- */
function filmAudioInitDN() { AU.vol = 3.8; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7);
  auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('aguaAlta', AU.white, 'bandpass', 3400, .8);
  /* la fuente a tope: el chorro (un siseo ancho) y el agua que cae en los adoquines */
  auBed('chorro', AU.white, 'bandpass', 2300, .6); auBed('cae', AU.brown, 'bandpass', 900, .7);
  /* la lluvia: sorda (detrás de un cristal) · plast (el cuerpo del cristal) · media (al aire) · clara (los agudos, al aire) */
  auBed('lluSorda', AU.brown, 'lowpass', 330, .5); auBed('lluPlast', AU.brown, 'bandpass', 620, .7); auBed('lluMedia', AU.white, 'bandpass', 1900, .5); auBed('lluClara', AU.white, 'highpass', 5200, .4);
  /* el humo de tóner, después del ¡PFFFT! */
  auBed('humo', AU.white, 'highpass', 3600, .5);
  /* los lechos con altura (muy bajos: un lecho tonal es una nota): el fluorescente de Rejilla, el neón (120 Hz), el Gran Escáner (60 Hz con sus armónicos) y la
     barra de luz (un zumbido fino, como una lámpara de fotocopiadora) */
  const tonal = (nombre, parciales, f, tipo = 'lowpass', qq = .7) => { const g = ac.createGain(), fl = ac.createBiquadFilter(); g.gain.value = 0; fl.type = tipo; fl.frequency.value = f; fl.Q.value = qq; fl.connect(g); g.connect(AU.amb);
    for (const [fr, k, w] of parciales) { const o = ac.createOscillator(), og = ac.createGain(); o.type = w || 'sine'; o.frequency.value = fr; og.gain.value = k; o.connect(og); og.connect(fl); o.start(0); } AU.bedL[nombre] = { g, fl }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('neon', [[120, 1, 'sawtooth'], [240, .3, 'square']], 900, 'bandpass', .9);
  tonal('escaner', [[60, 1, 'sawtooth'], [120, .6], [180, .3], [61.5, .5, 'sawtooth']], 520); tonal('barraLuz', [[1180, .5], [2360, .3, 'square'], [1187, .4]], 2400, 'bandpass', 1.2);
  /* el ventilador del techo del bar: aire que late con las aspas */
  const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), am = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); s.buffer = AU.white; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 650;
  am.gain.value = .6; lfo.frequency.value = 1.6; lg.gain.value = .4; lfo.connect(lg); lg.connect(am.gain); g.gain.value = 0; s.connect(lp); lp.connect(am); am.connect(g); g.connect(AU.amb); s.start(0, Math.random() * 2); lfo.start(0);
  AU.bedL.ventilador = { g, fl: lp, s }; SONBUS_MQ.bar = null; SONBUS_MQ.narra = null; }
/* dónde estamos (decide los lechos y el filtro del bus del bar). LOS CORTES DE IMAGEN TIENEN QUE CAER AQUÍ:
   cien (Rejilla, la planta 100: el prólogo) · titulos · plaza (Almagre, 8:00) · plazaGris (desde que nace la primera copia: la gente se calla) · fuente (desde
   SON_DN.DNFUENTE.abre: el agua a tope) · bar (todo DNBAR) · siete (DNREJ.A → DNREJ.arco) · vestibulo (DNREJ.arco → DNREJ.tejado) · tejado (DNREJ.tejado →
   SON_DN.DNREJ.pfft: el zumbido del escáner) · tejadoParado (pfft → DNREJ.folios: la lluvia y el humo) · folios (DNREJ.folios → END: Almagre) · tejadoYa
   (DNYA) · cien (DNEPI.A → DNEPI.ventanal) · ventanal (→ DNEPI.END: la lluvia, más cerca) · cartel (DNCAR) · fin */
function lugarDN(t) { const Y = SON_DN, Ls = [[DNPRO.END, 'cien'], [DNTTL.END, 'titulos'], [Y.DNOCHO.nace, 'plaza'], [Y.DNFUENTE.abre, 'plazaGris'], [DNFUENTE.END, 'fuente'], [DNBAR.END, 'bar'],
    [DNREJ.arco, 'siete'], [DNREJ.tejado, 'vestibulo'], [Y.DNREJ.pfft, 'tejado'], [DNREJ.folios, 'tejadoParado'], [DNREJ.END, 'folios'], [DNYA.END, 'tejadoYa'], [DNEPI.ventanal, 'cien'],
    [DNEPI.END, 'ventanal'], [DNCAR.END, 'cartel']];
  for (const [b, n] of Ls) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo */
const AMB_DN = { room: { cien: .007, titulos: .003, bar: .007, siete: .004, vestibulo: .008, ventanal: .006 },
  calle: { plaza: .004, plazaGris: .004, fuente: .003, folios: .004, cartel: .003 }, viento: { plaza: .004, plazaGris: .005, fuente: .003, tejado: .006, tejadoParado: .007, tejadoYa: .006, folios: .004, cartel: .003 },
  gente: { plaza: .016, plazaGris: .007, fuente: .006, folios: .008 }, agua: { plaza: .014, plazaGris: .014, fuente: .026, folios: .015, cartel: .007 }, aguaAlta: { plaza: .004, plazaGris: .004, fuente: .01, folios: .004, cartel: .002 },
  chorro: { fuente: .006 }, cae: { fuente: .012 },
  lluSorda: { cien: .006, titulos: .004, siete: .012, vestibulo: .005, ventanal: .016 }, lluPlast: { siete: .007, ventanal: .005 }, lluMedia: { tejado: .007, tejadoParado: .008, tejadoYa: .008 },
  lluClara: { tejado: .0016, tejadoParado: .0018, tejadoYa: .0018 }, humo: { tejadoParado: .002 },
  zumbido: { cien: .0022, vestibulo: .002, ventanal: .002 }, neon: { cartel: .0018 }, escaner: { tejado: .0035, titulos: .001 }, barraLuz: { tejado: .0012 }, ventilador: { bar: .012 } };
/* el bus del bar: dentro, claro; el cartel, desde dentro (sordo); en lo demás, abierto (no suena nada por él) */
const SONLUG_DN = { bar: { v: 1, f: 14000, h: 30 }, cartel: { v: .8, f: 2400, h: 90 }, fin: { v: 1, f: 14000, h: 30 } };
/* los cortes secos (el lecho cambia en 0,05 s) */
const CORTES_DN = [DNPRO.END, DNTTL.END, SON_DN.DNFUENTE.abre, DNFUENTE.END, DNBAR.END, DNREJ.arco, DNREJ.tejado, SON_DN.DNREJ.pfft, DNREJ.folios, DNREJ.END, DNYA.END, DNEPI.END];
function filmBedsDN(t, n) { const P = lugarDN(t), tc = CORTES_DN.some(x => Math.abs(t - x) < .7) ? .05 : .4;
  bedSet('hiss', .002, n, tc); for (const k in AMB_DN) bedSet(k, AMB_DN[k][P] ?? 0, n, tc);
  /* el bus del bar: su sitio y, debajo de las voces, un poco más bajo (lo que en «Panorama» hacía hablaSonMQ) */
  const B = SONBUS_MQ, L = SONLUG_DN[P] || SONLUG_DN.fin, duck = P === 'bar' && hablaDN(t) ? .62 : 1; B.lug = P === 'bar' || P === 'cartel' ? P : 'fin'; musBusMQ();
  B.bar.g.gain.setTargetAtTime(L.v * duck, n, P === 'bar' ? .12 : tc); B.bar.lp.frequency.setTargetAtTime(L.f, n, tc); B.bar.hp.frequency.setTargetAtTime(L.h, n, tc); }
