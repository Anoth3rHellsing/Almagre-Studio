/* =====================================================================
   DR. NO CONSTA · LA MÚSICA Y EL FOLEY (todo sintetizado) · SEGUNDA VERSIÓN: el final de la segunda temporada, con pelea
   · LAS PELEAS (musAccionDN): el tema de espías de Ramiro (RRIFF, de «Licencia para graznar») como música de acción, más deprisa (♩ = 160: negra 0,375 s,
     compás 1,5 s): guitarra surf, bajo de surf en corcheas, batería (bombo en 1, 3 y el «y» del 3; caja en 2 y 4; charles; pandereta) y golpes de acorde.
     En Rejilla, más oscuro (o.oscuro: mi · mi · do · si, órgano debajo, timbales, sin pandereta). Con los becarios, épica: un coro de 8 bits (musCoroDN) y,
     desde que luchan, en mayor. La melodía baja debajo de las voces (hablaDN). Los GOLPES caen en negras de esa rejilla: SON_DN.<escena>.golpes (Ramiro) y
     .golpesCopia (la Copia DEVUELVE el mismo golpe 0,07 s después: cada golpe doble suena como dos golpes casi juntos, golpeDueloTN de «Operación Tóner»
     sin y con plástico); .golpesK (0 canto de ala ¡PAF! · 1 patada voladora ¡ZAS! · 2 patada giratoria ¡¡ZAS!!); las copias grises golpeadas se arrugan
     (¡PLAF!: sonPlafDN, en .plafs) y con el agua, ¡CHOF! (sonChofDN, en .chofs). Antes de cada golpe, el aire (whoosh, 0,22 s antes).
   · EL CAMIÓN gris de Sinergia: el motor (sonMotorCamionDN, en trozos de 1 s: una curva de vueltas por escena), el arranque, las marchas (un clonc y el
     motor que baja), el charco (¡SPLASH!: sonCharcoCamionDN), el freno de mano (la carraca: sonFrenoManoDN), el derrape (sonDerrapeDN), la parada (las
     cajas que se corren) y la caja de Rosa que se abre;
   · EL TOQUE DE QUEDA: los altavoces de la plaza (el toc-toc en el micro y el acople: sonAcopleDN; el ding-dong del pueblo: sonDingPuebloDN, más cálido
     que el de Rejilla), la voz de Don Próspero por megafonía (sonAltavozDN: como megaVozMT de «Sin tiempo», pero con triángulo, más grave y con el eco largo
     de la plaza), una sirena suave (sonSirenaDN, lejos), la gente que corre y la marcha de A.L.M.A. (marchaALMA) al final;
   · LA BÓVEDA: dentro, ECO DE BÚNKER (un envío de los buses de voz y de efectos a una red de retardos: AU.ecoDN, que abre filmBedsDN); el murmullo de los
     vecinos, las bombillas en jaula (lecho 'zumbido'), el agua que reparte Lina, el volante y la compuerta que se cierra (¡CLONG!: sonCompuertaDN), el
     motivo de la Tetera, su copiadora de juguete (chuc-chuc) y su atasco pequeño (sonAtascoPeqDN: atascoJ corto); el tema de la Copia en «Yo me atasco.»;
   · REJILLA: el siete (motor, ruedas, lluvia; el tema de la Copia bajito), el arco que pita dos veces, el hilo musical, la megafonía; el arco IMPRIME
     Ramiros grises (chuc + barrido + el susurro del folio, uno detrás de otro) y la pelea, espalda con espalda, oscura;
   · LOS BECARIOS: el murmullo de tres mil (sonMurmulloBecasDN y el lecho 'gente'), el ding-dong y «Fase dos», SILENCIO después de «Para que nada cambie»
     (se callan los lechos, lugar 'silencio'), el recuerdo (el tema de Lina en caja de música: los aviones de «Desde Rejilla con amor»), LOS AVIONES DE PAPEL
     (sonAvionesDN: un aleteo de miles), cada esquina de plástico que se levanta (¡crec!: sonCrecDN), LA LLUVIA QUE ENTRA de golpe (sonLluviaEntraDN, y el
     lecho al aire), las copias que se deshacen y la pelea épica con coro;
   · EL TEJADO (DNTEJ): el vals de Dúplex en menor (valsDuplexMenorSV) con el chuc-chuc y la barra, la patada devuelta, el espejo, el atasco: el pitido de
     cuatro (atascoJ) y ¡PFFFT!; en Almagre, la lluvia de folios, la compuerta de la bóveda que se abre y los vítores, lejos;
   · YA ESTÁ (DNYA): lo de la primera versión, en sus marcas nuevas: los «cuec», el sombrero, EL «...CUAC» (cuacDN) y el acorde de Ramiro que se resuelve a
     mi mayor con su tema en mayor (riffMayorDN);
   · LA SALIDA: la lluvia al aire, los paraguas (lluviaGolpeTN), los pasos de muchos (sonPasosMuchosDN, mojados), el tema de Lina en menor y lento, el siete
     que llega y se va, y LA TORRE QUE SE APAGA: un clac por planta (sonClacPlantaDN), cada vez más deprisa, y el zumbido que se va;
   · EL EPÍLOGO: Almagre por la mañana (gorriones, la calle de la imprenta: martillos y cajas; el tema de Lina en mayor, con flauta), el bar (su tema,
     musTemaBarMQ, los dos vasos, el boli de la receta, la firma, tres notas) y Rejilla vacía (solo la lluvia y la megafonía);
   · EL CARTEL: el neón letra a letra, el tema de Ramiro como blues desde dentro del bar, su eco fotocopiado y EL ACORDE DE FIN DE TEMPORADA (sonTemporadaDN).
   Las marcas son las de src/07_dialogos.js; LOS INSTANTES EXACTOS DE CADA SONIDO ESTÁN EN SON_DN, por escena (léela con guarda:
   `typeof SON_DN !== 'undefined'`). Todo el foley suena desde aquí: las escenas no añaden sonido, dibujan contra la tabla. Las voces son de
   70_pelicula.js (FILM.bleeps); aquí se retocan: la megafonía y las copias grises (megaVozMT, por bocina), Don Próspero en el toque de queda (sonAltavozDN),
   la Reserva (más grave y plana), Blas (más presente), Tequila (como en «Panorama») y el «Cuac» (sus letras se callan: suena cuacDN).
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
/* ---------- la música de acción ---------- */
/* la rejilla de las peleas: ♩ = 160 (negra 0,375 s, compás 1,5 s). Los golpes de SON_DN caen en sus negras */
const ACCION_DN = { bpm: 160, q: .375, compas: 1.5 };
/* el coro de 8 bits (los becarios): pulso estrecho con vibrato lento y su doble desafinado, que entra despacio ("aah") */
function musCoroDN(ns, at, dur, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), a2 = Math.min(.35, dur * .3), pk = .011 * v; lp.type = 'lowpass'; lp.frequency.value = 2300; lp.Q.value = .7;
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + a2); g.gain.setValueAtTime(pk, at + dur - .25); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(AU.bM);
  const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 5.2; vg.gain.value = 9; vib.connect(vg); vib.start(at); vib.stop(at + dur + .05);
  for (const n of ns) for (const dt of [-7, 7]) { const o = ac.createOscillator(); oscW(o, 'pulse'); o.frequency.value = NT(n); o.detune.value = dt; vg.connect(o.detune); o.connect(lp); o.start(at); o.stop(at + dur + .05); } }
/* la música de acción: el tema de espías de Ramiro, rápido, con batería y bajo de surf. a, b: de dónde a dónde (b, exclusivo) · o.v · o.c0 (compás de la
   frase por el que empieza: 0…3) · o.oscuro (Rejilla: mi · mi · do · si, órgano, timbales, sin pandereta, la guitarra una octava más grave doblada en
   sierra) · o.coro (el coro de 8 bits, desde o.coroDesde) · o.mayorDesde (desde ahí, en mayor) · o.intro (compases solo de batería y bajo, con redoble) ·
   o.pausas [[de, a]…] (silencio: un golpe de acorde al empezar y un platillo en el primer uno después) · o.stab (un golpe de acorde final en b) */
function musAccionDN(E, a, b, o = {}) { const A = ACCION_DN, q = A.q, e8 = q / 2, cp = A.compas, v = o.v ?? 1, osc = !!o.oscuro, intro = o.intro ?? 0, P = o.pausas || [], c0 = o.c0 ?? 0;
  const SH = osc ? [0, 0, -4, -5] : [0, 0, -2, -4], CHm = osc ? [[52, 55, 59], [52, 55, 59], [48, 52, 55], [47, 51, 54]] : RCH;
  /* en mayor: mi · mi · si · la/do# (la melodía, por aMayorCB, cae bien encima: en el tercer compás hace de si siete), con el bajo raíz-quinta-octava */
  const CHM = [[52, 56, 59], [52, 56, 59], [51, 54, 59], [49, 52, 57]], RZM = [40, 40, 47, 45], BM = [0, 0, 7, 0, 12, 0, 4, 7];
  const enPausa = t => P.some(([p0, p1]) => t >= p0 - .001 && t < p1), may = t => o.mayorDesde != null && t >= o.mayorDesde - .001, mm = (n, t) => may(t) ? aMayorCB(n) : n;
  const chDe = (i, t) => may(t) ? CHM[i] : CHm[i], CH = CHm;
  const put = (t, f) => { if (t >= a - .001 && t < b - .001 && !enPausa(t)) E.push([r2DN(t), f]); }, duck = t => hablaDN(t) ? .45 : 1, dz = t => hablaDN(t) ? .6 : 1;
  for (let k = 0; ; k++) { const t0 = a + k * cp; if (t0 >= b - .01) break; const i = (k + c0) % 4, sh = SH[i], ini = k < intro;
    for (let j = 0; j < 8; j++) { const t = t0 + j * e8, bs = may(t) ? RZM[i] + BM[j] : RBASS[j] + sh, w = v * dz(t);
      put(t, at => tri(bs, at, e8 * .8, .85 * w));
      if (osc && j % 2 === 0) put(t, at => lead(bs + 12, at, e8 * .9, .14 * w, 'sawtooth'));
      if (ini) { if (j % 4 === 0) put(t, at => nkick(at, .8 * w)); if (k === intro - 1 && j >= 4) put(t, at => { nsnare(at, (.4 + .1 * j) * w); nsnare(at + e8 / 2, (.35 + .1 * j) * w); }); else if (j % 2) put(t, at => nhat(at, .5 * w)); continue; }
      if (j === 0 || j === 4 || j === 5) put(t, at => nkick(at, (j === 5 ? .6 : 1) * w * (osc ? 1.1 : 1)));
      if (j === 2 || j === 6) put(t, at => nsnare(at, .75 * w));
      put(t, at => nhat(at, (j % 2 ? .45 : .8) * w));
      if (!osc && j % 2) put(t, at => tamb(at, .5 * w));
      if (osc && j === 7) put(t, at => thump(at, .22 * w, 110));
      if (j === 3 || j === 7) put(t, at => { for (const n of chDe(i, t)) lead(n + 12, at, e8 * .7, .2 * w, 'pulse'); }); }
    if (ini) continue;
    if (osc) put(t0, at => organ(CH[i].map(n => n - 12), at, cp * .98, .5 * v * dz(t0)));
    if (o.coro && t0 >= (o.coroDesde ?? a) - .001) put(t0, at => musCoroDN(chDe(i, t0).map(n => n + 12), at, cp * .98, .9 * v * (hablaDN(t0 + .7) ? .6 : 1)));
    for (const [s, n, d] of RRIFF) { if (Math.floor(s / 8) !== i) continue; const t = t0 + (s % 8) * e8, dur = Math.min(d * e8, b - t), nn = mm(n, t);
      put(t, at => { surf(nn, at, dur, .8 * v * duck(t), d > 1); if (osc) lead(nn - 12, at, dur * .9, .16 * v * duck(t), 'sawtooth'); }); } }
  for (const [p0, p1] of P) { if (p0 < a || p0 >= b) continue; const k1 = Math.ceil((p1 - a) / cp - 1e-6), t1 = a + k1 * cp;
    E.push([r2DN(p0), at => { for (const n of CH[0]) lead(n + 12, at, .5, .3 * v, 'pulse'); tri(40, at, .5, .9 * v); nkick(at, 1 * v); noiseHit(at, .5, { type: 'highpass', f: 5000, vol: .05 * v, dest: AU.bM }); }]);
    if (t1 < b) E.push([r2DN(t1), at => noiseHit(at, .9, { type: 'highpass', f: 4500, f2: 7000, vol: .06 * v, dest: AU.bM })]); }
  if (o.stab) E.push([r2DN(b), at => { const ch = may(b) ? [52, 56, 59] : CH[0]; for (const n of ch) lead(n + 12, at, .9, .3 * v, 'pulse'); pad(ch, at, 1.6, .6 * v, 'sawtooth'); tri(40, at, 1.2, .9 * v); nkick(at, 1 * v); noiseHit(at, 1.4, { type: 'highpass', f: 4500, f2: 7000, vol: .06 * v, dest: AU.bM }); }]); }
/* ---------- los golpes ---------- */
/* un golpe de la pelea. quien: 'ramiro' (golpeDueloTN), 'copia' (el mismo golpe dado por una cartulina plastificada), 'gris' (un Ramiro gris de papel:
   el golpe más flojo y con el papel que cruje), 'becario' (con una caja de cartón o un paraguas: el bonk hueco) · k: 0 canto ¡PAF! · 1 patada ¡ZAS! · 2 giratoria.
   El aire de antes (sonAireDN) va en su propio evento, 0,22 s antes del golpe */
function sonAireDN(at, v = 1, k = 0) { whoosh(at, .22, .35 * v, 700 + 200 * k, 2200); }
function sonGolpeDN(at, v = 1, k = 0, quien = 'ramiro') {
  if (quien === 'becario') { boxThud(at, .55 * v); noiseHit(at, .06, { type: 'bandpass', f: 520, q: 1.4, vol: .1 * v }); tone(190, at, .12, .05 * v, 'triangle', 120); return; }
  golpeDueloTN(at, (quien === 'gris' ? .45 : .6) * v, k, quien === 'copia'); if (quien === 'gris') papelJ(at + .02, .25, .5 * v); }
/* ¡PLAF!: a una copia gris de papel le dan y se arruga: el golpe sordo en el papel, el crujido (una ráfaga de chasquidos que se espacian) y el folio que cae */
function sonPlafDN(at, v = 1, k = 0) { const p = 1 + .15 * (hsh(k, 201) - .5);
  noiseHit(at, .07, { type: 'bandpass', f: 900 * p, q: 1, vol: .16 * v }); thump(at, .14 * v, 160 * p);
  for (let j = 0, d = .01; j < 14; j++) { noiseHit(at + d, .018 + .02 * hsh(j, k + 203), { type: 'bandpass', f: (2200 + 3200 * hsh(j, k + 205)) * p, q: 1.6, vol: .06 * v * (1 - j * .05) }); d += .012 + .022 * hsh(j, k + 207) + j * .003; }
  noiseHit(at + .55, .1, { type: 'bandpass', f: 1100, q: 1, vol: .035 * v, atk: .03 }); }
/* ---------- el camión gris de Sinergia ---------- */
/* el motor, un trozo (dur) que va de f0 a f1 (las vueltas: 45 al ralentí, ~90 a tope): sierra y cuadrada, su suboctava, el traqueteo del diésel (la amplitud
   a un cuarto de su frecuencia) y el ruido grave; entra y sale en 0,18 s para que los trozos se encadenen. lejos: aparcado, desde la plaza */
function sonMotorCamionDN(at, dur, f0, f1, v = 1, lejos = false) { const ac = AU.ac, lp = ac.createBiquadFilter(), am = ac.createGain(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), z = at + dur, x = .18, pk = .03 * v;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(260 + 4 * f0, at); lp.frequency.linearRampToValueAtTime(260 + 4 * f1, z); lp.Q.value = .9; am.gain.value = .62; l.type = 'square'; l.frequency.setValueAtTime(f0 * .25, at); l.frequency.linearRampToValueAtTime(f1 * .25, z); lg.gain.value = .38; l.connect(lg); lg.connect(am.gain);
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + x); g.gain.setValueAtTime(pk, z - x); g.gain.linearRampToValueAtTime(0, z); lp.connect(am); am.connect(g); g.connect(lejos ? lejosSonDN(500) : AU.bS);
  for (const [m, tp, k] of [[1, 'sawtooth', 1], [1.5, 'square', .3], [.5, 'sawtooth', .7], [2.01, 'sawtooth', .25]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; og.gain.value = k; os.frequency.setValueAtTime(f0 * m, at); os.frequency.linearRampToValueAtTime(f1 * m, z); os.connect(og); og.connect(lp); os.start(at); os.stop(z + .02); }
  l.start(at); l.stop(z + .02); ruidoMN(at, dur, { type: 'lowpass', f: 170 + f1, vol: .03 * v * (lejos ? .5 : 1), brown: true, atk: x, rel: x, dest: lejos ? AU.bA : AU.bS }); }
/* el arranque: el motor de arranque (cuatro «rrr») y, en at + 0,85, el motor que coge con un petardeo */
function sonArranqueCamionDN(at, v = 1) { for (let k = 0; k < 4; k++) { const a0 = at + k * .2; noiseHit(a0, .15, { type: 'lowpass', f: 420, vol: .1 * v, brown: true, atk: .02 }); tone(62, a0, .14, .05 * v, 'square', 48); }
  thump(at + .85, .4 * v, 70); noiseHit(at + .85, .3, { type: 'lowpass', f: 700, f2: 200, vol: .14 * v, brown: true }); for (let k = 0; k < 3; k++) noiseHit(at + .95 + k * .09, .05, { type: 'bandpass', f: 380, q: 1.4, vol: .07 * v }); }
/* una marcha: el clonc de la palanca, el embrague y un chirrido corto de engranaje */
function sonMarchaCamionDN(at, v = 1) { thump(at, .22 * v, 150); noiseHit(at, .06, { type: 'bandpass', f: 700, q: 1.6, vol: .08 * v }); noiseHit(at + .04, .09, { type: 'bandpass', f: 2600, q: 3, vol: .025 * v }); tone(330, at, .1, .02 * v, 'triangle', 240); }
/* ¡SPLASH!: el camión entra en un charco grande: la ola, el agua que sube en abanico y la que vuelve a caer en la caja de carga */
function sonCharcoCamionDN(at, v = 1) { noiseHit(at, .9, { type: 'bandpass', f: 2600, f2: 650, q: .7, vol: .26 * v, atk: .01 }); noiseHit(at, 1.2, { type: 'lowpass', f: 900, f2: 200, vol: .2 * v, brown: true }); tone(480, at, .3, .04 * v, 'sine', 900);
  for (let k = 0; k < 4; k++) splash(at + .05 + k * .07, .9 * v); ruidoMN(at + .3, 1.5, { type: 'bandpass', f: 3200, f2: 1300, q: .8, vol: .06 * v, vol2: .01 * v, atk: .1, rel: .8 });
  for (let k = 0; k < 16; k++) noiseHit(at + .5 + 1.2 * hsh(k, 211), .03, { type: 'bandpass', f: 1500 + 3000 * hsh(k, 213), q: 1.6, vol: .03 * v }); }
/* el freno de mano: la carraca (siete dientes) y la palanca que tope */
function sonFrenoManoDN(at, v = 1) { for (let k = 0; k < 7; k++) { noiseHit(at + k * .032, .012, { type: 'bandpass', f: 3300, q: 6, vol: .1 * v }); tone(2100, at + k * .032, .015, .012 * v, 'triangle'); } lever(at + .24); }
/* el derrape (dur): las ruedas que chillan en el asfalto mojado (dos sierras que tiemblan, por un filtro estrecho), el siseo y la gravilla; se apaga al final */
function sonDerrapeDN(at, dur, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), z = at + dur, pk = .03 * v; bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 4;
  g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .08); g.gain.setValueAtTime(pk * .8, z - dur * .4); g.gain.linearRampToValueAtTime(0, z); bp.connect(g); g.connect(AU.bS);
  l.frequency.value = 23; lg.gain.value = 45; l.connect(lg); l.start(at); l.stop(z + .02);
  for (const f of [1080, 1150]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f, at); o.frequency.linearRampToValueAtTime(f * .8, z); lg.connect(o.detune); o.connect(bp); o.start(at); o.stop(z + .02); }
  ruidoMN(at, dur, { type: 'highpass', f: 2400, vol: .04 * v, vol2: .01 * v, atk: .05, rel: dur * .3 }); ruidoMN(at, dur, { type: 'lowpass', f: 380, vol: .05 * v, brown: true, atk: .1, rel: dur * .3 }); }
/* la parada: el golpe del camión que se queda quieto, las cajas de ARCHIVO que se corren en la caja de carga y la chapa que retumba */
function sonParadaCamionDN(at, v = 1) { boxThud(at, .8 * v); for (let k = 0; k < 4; k++) boxThud(at + .1 + k * .11 + .04 * hsh(k, 221), .35 * v * (1 - k * .15)); frameRattle(at + .05, .7 * v, 8);
  for (const [f, a2, d] of [[231, .04, .9], [377, .025, .6], [612, .012, .4]]) tone(f, at, d, a2 * v, 'sine', f * .98); }
/* subirse de un salto a la caja de carga: el aire, el pie en la chapa y la chapa que suena */
function sonSaltoChapaDN(at, v = 1, copia = false) { whoosh(at - .3, .3, .3 * v, 500, 1800); thump(at, .3 * v, copia ? 170 : 110); tone(copia ? 410 : 230, at, .5, .03 * v, 'sine', copia ? 400 : 226); if (copia) tacSV(at + .02, .5 * v, 0, .2); else cloth(at - .05, .3, .5 * v); }
/* ---------- el toque de queda ---------- */
/* la voz por los altavoces de la plaza (b = el bleep): como megaVozMT, pero con triángulo y cuadrada, más grave, y el eco largo de las fachadas */
function sonAltavozDN(at, b, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 950; bp.Q.value = .75; hp.type = 'highpass'; hp.frequency.value = 230; bp.connect(hp); hp.connect(AU.bV);
  const d = b.dur * 1.3; for (const [dt, w] of [[0, 1], [.17, .38], [.39, .18], [.64, .08]]) for (const [tp, k] of [['triangle', 1], ['square', .45]]) { const os = ac.createOscillator(), g = ac.createGain(), a0 = at + dt, pk = b.vol * 2.3 * v * w * k;
    oscW(os, tp); os.frequency.setValueAtTime(b.f * .94, a0); g.gain.value = 0; g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(pk, a0 + .006); g.gain.setValueAtTime(pk, a0 + d * .7); g.gain.linearRampToValueAtTime(0, a0 + d); os.connect(g); g.connect(bp); os.start(a0); os.stop(a0 + d + .02); } }
/* el micro de la plaza: dos golpecitos (toc, toc) y el acople que pita y se corta */
function sonAcopleDN(at, v = 1) { for (const d of [0, .15]) { thump(at + d, .12 * v, 140); noiseHit(at + d, .03, { type: 'bandpass', f: 1200, q: 1.5, vol: .05 * v }); }
  const s = planoSV(1900, at + .27, .32, .009 * v, 'sine'); s.frequency.setValueAtTime(1900, at + .27); s.frequency.linearRampToValueAtTime(2250, at + .59); noiseHit(at + .6, .012, { type: 'bandpass', f: 2600, q: 4, vol: .04 * v }); }
/* el ding-dong del pueblo: tres campanitas (do · mi · sol) por la bocina, más cálido que el de Rejilla */
function sonDingPuebloDN(at, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = .6; bp.connect(AU.bS);
  [72, 76, 79].forEach((n, k) => { const f = NT(n), a0 = at + k * .28; tone(f, a0, 1.3, .045 * v, 'sine', f * .998, bp); tone(f * 2.76, a0, .4, .008 * v, 'sine', null, bp); tone(f * 2, a0, .7, .01 * v, 'triangle', null, bp); }); }
/* una sirena suave, lejos (dur): sube en 1,8 s, se sostiene y baja en 2 s; otra vez */
function sonSirenaDN(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), z = at + dur, pk = .007 * v; o.type = 'triangle'; o2.type = 'sawtooth'; lp.type = 'lowpass'; lp.frequency.value = 1300;
  for (const [os, m] of [[o, 1], [o2, 1.004]]) { os.frequency.setValueAtTime(300 * m, at); for (let d = 0; d < dur; d += 4.6) { os.frequency.linearRampToValueAtTime(620 * m, at + Math.min(dur, d + 1.8)); os.frequency.setValueAtTime(620 * m, at + Math.min(dur, d + 2.6)); os.frequency.linearRampToValueAtTime(300 * m, at + Math.min(dur, d + 4.6)); } }
  const k2 = ac.createGain(); k2.gain.value = .35; o.connect(lp); o2.connect(k2); k2.connect(lp); g.gain.value = 0; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + 1.2); g.gain.setValueAtTime(pk, z - 1); g.gain.linearRampToValueAtTime(0, z);
  lp.connect(g); g.connect(lejosSonDN(1500)); o.start(at); o2.start(at); o.stop(z + .02); o2.stop(z + .02); }
/* ---------- la bóveda ---------- */
/* la compuerta redonda de acero se cierra: ¡CLONG! (parciales de chapa gruesa que no casan, el golpe y los cerrojos). abre: se abre (el siseo, el volante y un clonc menor) */
function sonCompuertaDN(at, v = 1, abre = false) { if (abre) { ruidoMN(at, .7, { type: 'highpass', f: 2600, vol: .04 * v, vol2: .01 * v, atk: .05, rel: .3 }); creak(at + .1, .5 * v); creak(at + .5, .45 * v); clacMN(at + .9, .6 * v); thump(at + 1.1, .25 * v, 80); for (const [f, a2] of [[118, .05], [281, .025]]) tone(f, at + 1.1, 1.2, a2 * v, 'sine', f * .99); return; }
  thump(at, .9 * v, 58); noiseHit(at, .35, { type: 'lowpass', f: 1300, vol: .16 * v }); for (const [f, a2, d] of [[87, .14, 2.6], [208, .075, 2.0], [341, .05, 1.6], [529, .03, 1.2], [811, .02, .9], [1237, .01, .5]]) tone(f, at, d, a2 * v, 'sine', f * .985);
  clacMN(at + .38, .7 * v); clacMN(at + .55, .6 * v); }
/* el volante de la compuerta, girando (tres chirridos) y el siseo hidráulico */
function sonVolanteDN(at, v = 1) { for (let k = 0; k < 3; k++) creak(at + k * .32, .5 * v); ruidoMN(at + .7, .5, { type: 'highpass', f: 2800, vol: .03 * v, atk: .1, rel: .2 }); }
/* el atasco pequeño de la copiadora de juguete: cuatro pitidos agudos, un soplo y unos papelitos (atascoJ, en pequeño y corto) */
function sonAtascoPeqDN(at, v = 1) { for (let k = 0; k < 4; k++) tone(2637, at + k * .12, .06, .02 * v, 'square'); noiseHit(at + .5, .35, { type: 'highpass', f: 1500, f2: 4000, vol: .045 * v, atk: .02 }); tone(140, at, .4, .02 * v, 'sawtooth', 80); papelJ(at + .55, .5, .3 * v); }
/* el agua del manantial, a vasos: el gluglú y el tintineo */
function sonVasosAguaDN(at, v = 1) { for (let k = 0; k < 7; k++) tone(380 + 260 * hsh(k, 231), at + k * .1, .07, .02 * v, 'sine', 700 + 300 * hsh(k, 233)); for (let k = 0; k < 3; k++) tone(2400 + 300 * k, at + .9 + k * .25, .25, .008 * v, 'sine'); }
/* ---------- los becarios ---------- */
/* el murmullo de tres mil becarios (dur): sílabas de 8 bits graves por un filtro de sala, muchas a la vez, y el cuerpo de la multitud. b0, b1: si entra y sale
   despacio (false en los trozos de en medio, que se encadenan cada 4 s con 0,3 s de solape) */
function sonMurmulloBecasDN(at, dur, v = 1, s = 0, b0 = true, b1 = true) { const ac = AU.ac, bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 720; bp.Q.value = .9; bp.connect(lejosSonDN(1300));
  ruidoMN(at, dur, { type: 'bandpass', f: 520, q: .7, vol: .035 * v, brown: true, atk: b0 ? Math.min(1, dur * .3) : .3, rel: b1 ? Math.min(1, dur * .3) : .3, dest: AU.bA });
  for (let d = .05, k = 0; d < dur - .1; k++) { const f = 150 + 190 * hsh(k, s + 241); planoSV(f, at + d, .05 + .06 * hsh(k, s + 243), .012 * v * (.5 + .5 * hsh(k, s + 245)), hsh(k, s + 247) < .5 ? 'triangle' : 'square', bp); d += .03 + .06 * hsh(k, s + 249); } }
/* los aviones de papel (dur): un aleteo de miles (chasquidos de papel muy seguidos), el aire que barren y unos cuantos que pasan cerca */
function sonAvionesDN(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 1300, f2: 2300, q: .8, vol: .05 * v, vol2: .03 * v, atk: dur * .25, rel: dur * .3 });
  for (let d = 0, k = 0; d < dur - .05; k++) { const u = d / dur, e = Math.min(1, u / .2) * Math.min(1, (1 - u) / .3); noiseHit(at + d, .02 + .015 * hsh(k, 251), { type: 'bandpass', f: 1800 + 2600 * hsh(k, 253), q: 2, vol: .03 * v * e * (.4 + .6 * hsh(k, 255)) }); d += .01 + .02 * hsh(k, 257); }
  for (let k = 0; k < 6; k++) avionSndMN(at + .3 + k * (dur - 1) / 6 + .2 * hsh(k, 259), .7 * v); }
/* ¡crec!: se levanta la esquina del plástico de una ventana: el chasquido, la funda que se despega (un rasgado que sube) y el aleteo del plástico suelto */
function sonCrecDN(at, v = 1, k = 0) { const p = 1 + .2 * (hsh(k, 261) - .5); noiseHit(at, .012, { type: 'highpass', f: 4200, vol: .12 * v }); tone(1600 * p, at, .03, .02 * v, 'triangle', 1100 * p);
  noiseHit(at + .02, .2, { type: 'bandpass', f: 2200 * p, f2: 5200 * p, q: 2.2, vol: .07 * v, atk: .02 }); const s = planoSV(900 * p, at + .02, .16, .004 * v, 'sawtooth'); s.frequency.setValueAtTime(900 * p, at + .02); s.frequency.exponentialRampToValueAtTime(2400 * p, at + .18);
  noiseHit(at + .26, .08, { type: 'bandpass', f: 700, q: 1, vol: .04 * v }); }
/* la lluvia que entra de golpe por las ventanas: la ráfaga, el estruendo del agua al aire que se queda, un trueno lejos y el agua en las baldosas */
function sonLluviaEntraDN(at, v = 1) { ruidoMN(at, 2.6, { type: 'bandpass', f: 800, f2: 3200, q: .5, vol: .1 * v, vol2: .04 * v, atk: .25, rel: 1.4 }); noiseHit(at, .6, { type: 'lowpass', f: 600, vol: .14 * v, brown: true, atk: .1 }); truenoJ(at + .2, .35 * v);
  for (let k = 0; k < 3; k++) sonLluviaFuenteDN(at + .3 + k, .8 * v, 300 + k); }
/* los pasos de muchos (dur): suelas y, si mojado, el chapoteo (b0, b1: como en el murmullo) */
function sonPasosMuchosDN(at, dur, v = 1, mojado = false, s = 0, b0 = true, b1 = true) { for (let d = .05, k = 0; d < dur - .05; k++) { const u = d / dur, e = (b0 ? Math.min(1, u / .15) : 1) * (b1 ? Math.min(1, (1 - u) / .2) : 1), w = v * e * (.5 + .5 * hsh(k, s + 271));
  noiseHit(at + d, .035, { type: 'bandpass', f: 500 + 700 * hsh(k, s + 273), q: 1.8, vol: .05 * w, dest: AU.bA }); if (mojado) noiseHit(at + d + .01, .05, { type: 'bandpass', f: 2200 + 1500 * hsh(k, s + 275), q: 2, vol: .02 * w, dest: AU.bA }); d += .07 + .09 * hsh(k, s + 277); } }
/* la Torre se apaga: el clac de un relé por planta (k: cuál, más lejos y más grave cuanto más abajo) y el zumbido que se va */
function sonClacPlantaDN(at, v = 1, k = 0) { const p = 1 - .025 * k; noiseHit(at, .03, { type: 'bandpass', f: 2200 * p, q: 3, vol: .09 * v, dest: AU.bA }); tone(620 * p, at, .05, .03 * v, 'square', 320 * p, AU.bA); thump(at, .12 * v, 90 * p); tone(100, at, .35, .006 * v, 'sine', 50, AU.bA); }
/* ---------- el epílogo ---------- */
/* un martillazo en la calle de la imprenta (tablas y clavos) */
function sonMartilloDN(at, v = 1, k = 0) { const p = 1 + .12 * (hsh(k, 281) - .5); noiseHit(at, .045, { type: 'bandpass', f: 1900 * p, q: 3, vol: .1 * v, dest: AU.bA }); tone(430 * p, at, .08, .04 * v, 'triangle', 300 * p, AU.bA); thump(at, .08 * v, 180 * p); }
/* EL FIN DE LA TEMPORADA: mi mayor entero (el acorde de Ramiro resuelto), bombo, timbal, platillo y la caja de música arriba */
function sonTemporadaDN(at, v = 1) { pad([40, 47, 52, 56, 59, 64, 68], at, 4.2, .8 * v, 'sawtooth'); pad([52, 56, 59, 64], at, 4.2, .6 * v, 'triangle'); tri(40, at, 3.4, .9 * v); tri(28, at, 3.4, .5 * v);
  nkick(at, 1.1 * v); thump(at, .5 * v, 82); noiseHit(at, 2.6, { type: 'highpass', f: 4200, f2: 7500, vol: .07 * v, dest: AU.bM }); for (const [d, n] of [[0, 76], [.12, 80], [.24, 83], [.36, 88]]) mbox(n, at + d, .55 * v); surf(64, at, 1.6, .7 * v, true); }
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
/* SON_DN, por escena (todo en segundos de película). LOS NOMBRES NO CAMBIAN (los leen las escenas a la vez, con guarda); si se mueve un tiempo, se mueve aquí.
   Arriba: q (la negra del tema de la Copia: 0,6) · compas (2,4) · vals { q: 0,5, compas: 1,5 } (el del escáner) · bar { q: 0,9, compas: 3,6 } (el tema del
   bar) · accion { q: 0,375, compas: 1,5 } (las peleas) · haz (lo que dura la banda de luz al cruzar: 3,2) · narra [[desde, hasta, 'ESCENA.clave']…] ·
   lugares [[hasta, 'lugar']…] (lo que devuelve lugarDN: un lugar dura hasta su instante; LOS CORTES DE IMAGEN ENTRE SITIOS CAEN AHÍ).
   EN CADA PELEA (mismas claves en todas): accion [de, a] (la música de acción) · golpes [t…] (EL INSTANTE DEL IMPACTO de Ramiro: pon ahí la pose de golpe)
     · golpesCopia [t…] (el mismo golpe devuelto por la Copia: golpes + 0,07) · golpesK [k…] (por golpe: 0 canto de ala ¡PAF! · 1 patada voladora ¡ZAS! ·
     2 patada giratoria ¡¡ZAS!!) · plafs [t…] (las copias grises golpeadas se arrugan: ¡PLAF!; = golpes + 0,03) · chofs [t…] (¡CHOF!: copias que se mojan; =
     grisDN moja) · pausas [[de, a]…] (la música se para: silencio con un golpe de acorde al principio).
   DNPRO · lluvia (desde el primer cuadro) · ding (el ding-dong antes del parte) · zumba (el ascensor empieza a sonar, subiendo) · ascensor (DING: llega; las
     puertas se abren entre puertas[0] y puertas[1]) · pulso [de, a] (el pulso de la Copia mientras la Reserva sale y lee) · tacs [5] (la Reserva sale del
     ascensor: un tac por negra) · blas [t, t] (el motivo de Blas, antes de la 445 y la 446) · tacsMesa [4] (va a la mesa) · coge (coge la orden: el papel)
     · tension [de, a] (el pedal que crece hasta el sello) · sello (EL SELLO: DUPLICADO · EXPULSADA; el golpe hacia delante y el inserto) · vaso (la Copia
     coge el vaso del clavel) · tacsSale [4] (se va) · cierra (las puertas del ascensor se cierran).
   DNTTL · tema (el pulso empieza) · compases [4] · barra (la barra de luz empieza a barrer) · barraFin (acaba: = golpe) · golpe (el título entero: entra el
     tema de la Copia, lleno) · fin (el último golpe).
   DNEST · tema [de, a] (el tema de Ramiro en caja de música: el amanecer) · tacs [4] (la Copia llega por el sendero; el último, en `llega`) · gotas [t…] (la
     Copia chorrea) · despierta (Ramiro se quita el sombrero de la cara: chapoteo) · copia [de, a] (el tema de la Copia, dos compases) · primera (un acorde,
     después de «La primera vez.») · haz, hazFin (la banda de luz cruza el cielo) · pedal [de, a] · campanas [8] (las ocho, lejos) · sale (RAMIRO SALE DEL
     AGUA DE UN SALTO: el chapuzón y el acorde de espías) · pasos [t…] (echan a correr) · redoble [de, a] (la batería que lleva a la plaza).
   DNOCHO · murmullo [de, a] (el «no consta» de la plaza llena de copias) · motor [de, a] (el camión, al ralentí, junto a la parada) · cargan [t…] (cajas de
     ARCHIVO que caen en el camión) · pedal [de, a] · accion · golpes (10: los dos primeros son LA PATADA DOBLE de `patada`; los otros ocho, `avanzan`) ·
     golpesCopia · golpesK · plafs · pausas (la del «Una copia no se moja.») · regadera (Ramiro coge la regadera: el clinc del asa) · riega (se inclina) · agua
     [de, a] · chof (EL AGUA DA EN LA COPIA: = grisDN moja) · tinta [de, a] · chofs [t…] (la Copia empuja copias al chorro de la fuente) · caja (LA CAJA DE
     ROSA SUBE AL CAMIÓN: el golpe en la chapa y el pestillo) · fin (la música se para) · acorde (el de espías, debajo de «...Con Rosa, no.») · arranca (el
     camión arranca: el motor de arranque; coge en arranca + 0,85).
   DNCAMION · accion (empieza en DNOCHO.arranca + 1, en la plaza, y sigue hasta el freno) · motor [de, a] (el motor del camión en marcha, de DNOCHO.arranca a
     parada) · marchas [t…] (cada marcha: el clonc y el motor que baja) · salta (Ramiro cae en la caja de carga) · saltaCopia (la Copia, detrás) · golpes (6
     intercambios en `pelea`: Ramiro pega) · golpesCopia (la Copia pega a la vez: + 0,07) · golpesGris (EL RAMIRO GRIS DEVUELVE el golpe a Ramiro: una negra
     después, + 0,375) · golpesK · plafs · pausas (la de «¡Deja de copiarme!» × 2) · charco (¡SPLASH!: el camión entra en el charco) · sombrero (Ramiro coge
     agua con el sombrero) · chof (se la echa al Ramiro gris: ¡CHOF!) · palanca (LA COPIA TIRA DEL FRENO DE MANO: la carraca; la música se corta) · derrape [de,
     a] · parada (el camión se para: las cajas se corren) · cala (el motor se cala) · abre (las solapas de la caja de Rosa se abren) · rosa (Rosa sale) · tema
     [de, a] (el tema de Rosa, bajito).
   DNFUENTE · murmullo [de, a] · llave (Rosa gira la llave: el chirrido) · abre (EL CHORRO SALE: = fuenteTopeDN abre) · chof [6] (cada copia que se moja: =
     grisDN moja) · cajas [3] (se abren) · aplauso, aplausoFin · fanfarria · haz, hazFin · otra (= nacen[0]) · nacen [8] (las copias nuevas) · murmullo2 [de, a]
     · pedal [de, a] · acople (EL ALTAVOZ, al acabar «Imprime más deprisa…»: toc, toc y el acople) · ding (el ding-dong del pueblo) · toque (Don Próspero por megafonía) · sirena [de, a] · corren
     [de, a] (la gente corre) · marcha [de, a] (la marcha de A.L.M.A.).
   DNBOVEDA · murmullo [de, a] (los vecinos apiñados) · agua (Lina reparte: el gluglú) · volante (empieza a girar) · cierra (¡CLONG!: la compuerta cerrada) ·
     tetera (su motivo) · juguete (la copiadora de juguete se pone en marcha: chuc-chuc) · atasco (SE ATASCA: el atasco pequeño) · mira (todos miran a la Copia:
     la tensión) · original (una nota de la Copia, grave) · decide (la chapa, antes de «Yo me atasco.») · tema [de, a] (EL TEMA DE LA COPIA, después de «Yo me
     atasco.») · abre (la compuerta se abre: salen).
   DNREJ · siete [de, a] (el siete por dentro) · tema [de, a] (el tema de la Copia, en el siete) · frena · arco [t, t] (el arco pita: EXPULSADO, EXPULSADA) ·
     hilo [de, a] (el hilo musical) · imprime (el arco empieza a imprimir: el barrido) · nacen [5] (CADA RAMIRO GRIS QUE SALE DEL ARCO: = grisDN nace) · espalda
     (el acorde de espías) · accion (oscura) · golpes (10, en `pelea`) · golpesCopia · golpesK · plafs · imprimeMas [t…] (el arco sigue imprimiendo: un chuc
     cada compás; = más copias que nacen) · rodean (la música se para) · pasos [t…] (las copias se acercan) · pedal [de, a].
   DNBECAS · murmullo [de, a] (tres mil becarios) · ding · sube (el murmullo sube, indignado: `murmullo`) · blas [t, t] (antes de la 447 y la 448) · silencio
     [de, a] (NADA SUENA: después de «Para que nada cambie.») · recuerdo [de, a] (el tema de Lina en caja de música) · torrija (un acorde cálido) · aviones [de, a]
     (TRES MIL AVIONES: el aleteo) · pasan [t…] (los que pasan cerca) · accion (épica: dos compases de batería y desde ahí, con coro; en mayor desde `luchan`)
     · coro (desde cuándo canta el coro) · crecs [8] (cada esquina de plástico que se levanta: ¡crec!) · llueve (LA LLUVIA ENTRA DE GOLPE) · chofs [7] (las
     copias que se deshacen con la lluvia) · pausas (la música se para cuando entra la lluvia) · golpes (8, en `luchan`) · golpesCopia · golpesK · plafs ·
     golpesBecas [t…] (los becarios pegan: con cajas y paraguas) · fin (el golpe de acorde final) · ascensor (el ding del ascensor del tejado).
   DNTEJ · puertaTejado · escaner (el zumbido) · becarios [de, a] (suben detrás: pasos y murmullo) · vals [de, a] · compases [t…] (cada compás del vals) ·
     chucs [t…] (CADA CHUC DEL ESCÁNER: el uno y el dos de cada compás, y desde mira, cada vez más deprisa) · barras [t…] (la barra de luz, cada dos compases)
     · patada (el pie en la consola) · golpes [patada] · scan [de, a] (la barra recorre a la Reserva) · devuelta (la Reserva devuelve la patada) · devueltas
     [devuelta] · cae (Ramiro, al suelo) · frente [de, a] (las dos se escanean a la vez) · quietas (se quedan quietas: el vals se calla) · tension [de, a] ·
     espejo (el destello) · mira (la Copia se mira) · scanMira [de, a] · atascoCopia (se atasca: tiembla) · cuec [4] · tiembla [de, a] · blanco (LA RESERVA SE
     QUEDA EN BLANCO) · atasco (el escáner: el pitido de cuatro, en el 99 %) · pfft (¡PFFFT!: humo de tóner; se corta todo) · folios (Almagre: la lluvia de
     folios) · blancos [6] (las copias grises se quedan en blanco: = grisDN blanco) · cajas [3] (se abren) · compuerta (la de la bóveda se abre, lejos) ·
     vitores [de, a] · narra.
   DNYA · cuec [6] (la Copia sigue atascada) · tiembla [de, a] · tapa (el sombrero sobre el espejo) · vuelve (se queda quieta) · cuac (EL GRAZNIDO: el «Cuac»
     de su línea, letra por letra) · resuelve (el acorde de Ramiro se resuelve a mayor) · riff [9] (cada nota del tema de Ramiro en mayor) · fin (la última).
   DNSALIDA · lluvia · ding · pasos [de, a] (la fila de becarios, bajo la lluvia) · paraguas [t…] (gotas en los paraguas) · blas · tema [de, a] (el tema de Lina,
     en menor y lento) · invitado (una nota de la Copia) · siete (el siete llega: el freno) · puerta (se abren las puertas) · arranca (se va) · clacs [12] (LA
     TORRE SE APAGA: un clac por planta, de arriba abajo, cada vez más deprisa) · apagada (el último: se va el zumbido) · final (el acorde, después de
     «...Dirección: ninguna.»).
   DNEPI · tema [de, a] (el tema de Lina en mayor, con flauta: la calle de la imprenta) · martillos [t…] · cajas [t…] (los becarios descargan) · blas · bar [de, a]
     (el tema del bar) · vasos [t, t] (Tequila desliza dos vasos) · paran [t, t] · boli (la Copia despega el boli de su esquina) · tacha, tachaFin (la raya en
     COPIAR ALMAGRE) · escribe [t, t] («COPIAR ALMAGRE:» y «LAS TORRIJAS») · firma, firmaFin · sello (COMPULSADA) · boton (tres notas, después de «Es una
     receta.») · bienvenida (la banda, cálida) · ultima (CORTE A REJILLA VACÍA: se acaba el bar; solo lluvia) · ding · nadie.
   DNCAR · apaga (TEQUILA se apaga) · zumbido (el clac) · neon [18] (RAMIRO LAGOS VOLVERÁ, sin espacios) · sub [10] («(con copia)», sin espacios) · campana ·
     tema · compases [4] · golpe (el acorde final de la banda) · temporada (FIN DE LA SEGUNDA TEMPORADA: el acorde de fin de temporada; = golpe) · eco (la
     copia: la chapa y la nota en cuadrada). */
const SON_DN = (() => { const r2 = r2DN, q = TEMACOP_SV.q, cp = 4 * q, qV = 60 / DUPLEX_T.bpm, cpV = 3 * qV, qB = TEMASON_MQ.q, cpB = 4 * qB, qA = ACCION_DN.q, cpA = ACCION_DN.compas;
  const mas = (t0, Ls) => Ls.map(d => r2(t0 + d)), cada = (t0, n, paso) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso));
  const linea = t => DLG.find(x => Math.abs(x.t - t) < .005), letra = (t, i) => { const d = linea(t); return d ? r2(t + revLineaMT(d.txt, d.mood)[i]) : t; };
  const narraDe = (S, ks) => ks.map(k => [r2(S[k] - .15), r2(S[k + 'E'] + .1)]);
  const letras = (t0, txt, paso, jit, seed, pal) => { const L = []; let t = t0, k = 0; for (const ch of txt) { if (ch === ' ') { t += pal; continue; } L.push(r2(t + jit * (hsh(k, seed) - .5))); t += paso; k++; } return L; };
  /* la rejilla de una pelea: el instante de la negra k desde a0; y el uno de compás más cercano por arriba */
  const neg = (a0, ks) => ks.map(k => r2(a0 + k * qA)), unoTras = (a0, t) => r2(a0 + Math.ceil((t - a0) / cpA - 1e-6) * cpA), d07 = L => L.map(t => r2(t + .07)), d03 = L => L.map(t => r2(t + .03));
  /* DIRECCIÓN: DOS · Rejilla, la planta 100, jueves 6:00 (sin cambios) */
  const P = DNPRO, pulsoP = r2(P.entra + 1.2), kMesa = Math.ceil((P.mesa + .2 - pulsoP) / q - 1e-6), selloP = r2(P.sello + .5);
  const DNPRO_ = { lluvia: P.A, ding: r2(P.parte - 1.42), zumba: r2(P.entra - 2.6), ascensor: r2(P.entra + .15), puertas: [r2(P.entra + .25), r2(P.entra + 1.0)], pulso: [pulsoP, r2(P.porque - .3)],
    tacs: cada(pulsoP, 5, q), blas: [r2(P.p445 - .34), r2(P.p446 - .34)], tacsMesa: cada(r2(pulsoP + kMesa * q), 4, q), coge: r2(P.mesa + 2.6), tension: [r2(P.regla - .1), selloP], sello: selloP,
    vaso: r2(P.llevar + .4), tacsSale: cada(r2(P.sale + .2), 4, q), cierra: r2(P.sale + 2.6) };
  /* TÍTULOS (sin cambios): el pulso desde el principio; la barra barre en el segundo compás; el golpe en el tercero, y el tema de la Copia, lleno */
  const TT = DNTTL, temaT = r2(TT.A + .2), golpeT = r2(temaT + 2 * cp);
  const DNTTL_ = { tema: temaT, compases: cada(temaT, 4, cp), barra: r2(temaT + cp), barraFin: golpeT, golpe: golpeT, fin: r2(TT.END - .3) };
  /* EL ESTANQUE · Almagre, el parque, 7:55 */
  const ES = DNEST, hazE = r2(ES.haz + .1), saleE = r2(ES.sale + .3);
  const DNEST_ = { tema: [r2(ES.A + .4), r2(ES.lagos - .1)], tacs: cada(r2(ES.llega - 1.8), 4, .6), gotas: mas(ES.llega, [.5, 1.3, 2.2, 3.4, 4.9, 6.1, 7.8, 9.6, 11.9, 14.2]), despierta: r2(ES.despierta + .2),
    copia: [r2(ES.copiado - .2), r2(ES.copiado - .2 + 2 * cp)], primera: r2(ES.primeraE + .05), haz: hazE, hazFin: r2(hazE + HAZ_DN), pedal: [hazE, saleE], campanas: cada(r2(ES.plaza + .2), 8, .62),
    sale: saleE, pasos: cada(r2(saleE + .7), 6, .19), redoble: [r2(DNEST.END - 1.0), DNEST.END] };
  /* LA PLAZA · 8:00: la patada doble, la regadera, se abren paso; la caja de Rosa sube al camión */
  const O = DNOCHO, a0O = r2(O.patada + .15), golO = neg(a0O, [2, 5, 37, 40, 42, 45, 48, 50, 53, 56]), chofO = r2(O.chof + .3), finO = unoTras(a0O, O.caja + .25);
  const DNOCHO_ = { murmullo: [r2(O.A + .3), O.patada], motor: [O.A, r2(O.arranca + .1)], cargan: mas(O.A, [1.4, 3.6, 5.9]).concat(mas(O.cajas, [.6, 2.0])), pedal: [O.plaza, a0O],
    accion: [a0O, finO], golpes: golO, golpesCopia: d07(golO), golpesK: [1, 0, 0, 1, 0, 2, 0, 1, 0, 2], plafs: d03(golO), pausas: [[r2(O.nosemoja - .15), chofO]],
    regadera: r2(O.regadera + .45), riega: O.chof, agua: [r2(O.chof + .1), r2(O.chof + 1.15)], chof: chofO, tinta: [chofO, r2(chofO + 1)], chofs: mas(O.avanzan, [3.0, 6.1]),
    caja: r2(O.caja + .2), fin: finO, acorde: r2(O.conrosaE + .05), arranca: r2(O.arranca + .1) };
  /* CON ROSA, NO · el camión en marcha por la calle Almagre */
  const C = DNCAMION, a0C = r2(O.arranca + 1.0), golC = neg(a0C, [15, 19, 23, 26, 29, 32]), palC = r2(C.freno + .35), parC = r2(C.freno + 2.45);
  const DNCAMION_ = { accion: [a0C, palC], motor: [r2(O.arranca + .95), r2(parC + .25)], marchas: mas(C.A, [2.2, 6.5, 12.0]), salta: r2(C.salta + .8), saltaCopia: r2(C.salta + 1.9),
    golpes: golC, golpesCopia: d07(golC), golpesGris: golC.map(t => r2(t + qA)), golpesK: [0, 1, 0, 2, 0, 1], plafs: d03(golC), pausas: [[r2(C.deja - .1), r2(C.deja2E + .1)]],
    charco: r2(C.charco + .5), sombrero: r2(C.charco + 1.3), chof: r2(C.charco + 2.1), palanca: palC, derrape: [r2(C.freno + .45), r2(C.freno + 2.4)], parada: parC, cala: r2(C.freno + 2.7),
    abre: r2(C.abre + .6), rosa: r2(C.rosa + .2), tema: [r2(C.rosa + .4), r2(C.END - .1)] };
  /* TOQUE DE QUEDA · la fuente y los altavoces */
  const F = DNFUENTE, abreF = r2(F.abre + .5), hazF = r2(F.haz + .1), otraF = r2(F.otra + .1);
  const DNFUENTE_ = { murmullo: [r2(F.A + .2), abreF], llave: r2(F.abre + .1), abre: abreF, chof: mas(F.chof, [.9, 1.0, 1.2, 1.6, 2.1, 2.7]), cajas: mas(F.aplauso, [.1, .48, .93]),
    aplauso: r2(F.aplauso + .35), aplausoFin: r2(F.haz - .1), fanfarria: r2(F.aplauso + .3), haz: hazF, hazFin: r2(hazF + HAZ_DN), otra: otraF, nacen: cada(otraF, 8, .32), murmullo2: [r2(otraF + 2.4), F.altavoz],
    pedal: [r2(F.otra + .2), F.altavoz], acople: r2(F.deprisaE + .02), ding: r2(F.altavoz + .25), toque: F.toque, sirena: [r2(F.toqueE + .2), F.END], corren: [F.corren, F.END], marcha: [r2(F.bovedaE + .1), r2(F.END - .1)] };
  /* LA BÓVEDA DE A.L.M.A. */
  const V = DNBOVEDA, cierraV = r2(V.cierra + .5);
  const DNBOVEDA_ = { murmullo: [V.A, V.END], agua: r2(V.agua + .6), volante: r2(cierraV - 1.1), cierra: cierraV, tetera: r2(V.tetera + .1), juguete: r2(V.regla1 + .5), atasco: r2(V.regla1E - .35),
    mira: r2(V.mira + .1), original: r2(V.original - .05), decide: r2(V.yomeatasco - .15), tema: [r2(V.yomeatascoE + .1), r2(V.END - .05)], abre: r2(V.van + .3) };
  /* ESPALDA CON ESPALDA · el siete y el vestíbulo */
  const R = DNREJ, a0R = r2(R.espalda2E + .1), golR = neg(a0R, [2, 4, 6, 9, 11, 14, 16, 19, 21, 24]), finR = unoTras(a0R, R.rodean);
  const DNREJ_ = { siete: [R.A, R.arco], tema: [r2(R.siete + .2), r2(R.siete + .2 + 4 * cp)], frena: r2(R.siempreE - .6), arco: mas(R.arco, [.5, 1.2]), hilo: [r2(R.arco + .1), R.imprime],
    imprime: r2(R.imprime + .1), nacen: mas(R.imprime, [.3, .9, 1.5, 2.1, 2.7]), espalda: r2(R.espalda + .05), accion: [a0R, finR], golpes: golR, golpesCopia: d07(golR), golpesK: [0, 1, 0, 2, 0, 1, 0, 0, 2, 1], plafs: d03(golR),
    pausas: [], contras: [r2(golR[2] + .46), r2(golR[6] + .46), r2(golR[8] + .45)], imprimeMas: cada(r2(R.pelea + .2), 9, cpA), rodean: finR, pasos: cada(r2(R.rodean + .2), 9, .32), pedal: [finR, R.END] };
  /* LOS BECARIOS · la rebelión */
  const B = DNBECAS, a0B = r2(B.aviones + .2), golB = neg(a0B, [35, 37, 39, 42, 44, 46, 49, 51]), llB = r2(B.llueve + .05);
  const DNBECAS_ = { murmullo: [r2(B.A + .2), r2(B.nadaE - .05)], ding: r2(B.fase - 1.42), sube: r2(B.murmullo + .1), blas: [r2(B.p447 - .34), r2(B.p448 - .34)], silencio: [r2(B.nadaE - .05), r2(B.fichabamos - .3)],
    recuerdo: [r2(B.fichabamos - .3), r2(B.aviones)], torrija: r2(B.torrijaE + .05), aviones: [a0B, r2(a0B + 5.5)], pasan: mas(B.aviones, [.5, 1.1, 1.8, 2.6, 3.3]),
    accion: [a0B, unoTras(a0B, B.camino + .6)], coro: r2(a0B + 2 * cpA), mayor: unoTras(a0B, B.luchan), crecs: mas(B.ventanas, [.3, .8, 1.25, 1.7, 2.1, 2.5, 2.9, 3.25]), llueve: llB,
    chofs: mas(B.llueve, [.9, 1.3, 1.6, 2.0, 2.5, 2.9, 3.4]), pausas: [[r2(B.llueve - .05), r2(B.llueve + 1.45)]], golpes: golB, golpesCopia: d07(golB), golpesK: [1, 0, 2, 0, 1, 0, 0, 2], plafs: d03(golB),
    golpesBecas: neg(a0B, [36, 40, 43, 47, 50]), fin: unoTras(a0B, B.camino + .6), ascensor: r2(B.END - .9) };
  /* EL TEJADO: el vals y el chuc-chuc hasta el atasco; y Almagre */
  const T = DNTEJ, valsT = r2(T.tejado + .4), quietasT = r2(T.frente + 1.3), atascoT = r2(T.pct99 + 1.45), chucs = [], compases = [], barras = [];
  for (let k = 0; ; k++) { const t0 = valsT + k * cpV; if (t0 >= T.mira - .01) break; chucs.push(r2(t0)); if (t0 + qV < T.mira - .01) chucs.push(r2(t0 + qV)); if (t0 < T.frente + .3) compases.push(r2(t0)); if (k % 2 === 0) barras.push(r2(t0)); }
  { let t = chucs[chucs.length - 1], d = qV; while (true) { d = Math.max(.16, d * .9); t += d; if (t > atascoT - .12) break; chucs.push(r2(t)); } }
  const atCopia = r2(T.mira + 1.0), patT = r2(T.patada + .4), devT = r2(T.patada + 1.55);
  const DNTEJ_ = { puertaTejado: T.A, escaner: T.A, becarios: [r2(T.A + .6), r2(T.pct64 + 3)], vals: [valsT, r2(T.frente + .3)], compases, chucs, barras,
    patada: patT, golpes: [patT], golpesK: [1], scan: [r2(T.patada + .75), r2(T.patada + 1.45)], devuelta: devT, devueltas: [devT], cae: r2(T.patada + 2.0),
    frente: [r2(T.frente + .4), r2(T.frente + 1.2)], quietas: quietasT, tension: [quietasT, T.mira], espejo: r2(T.espejo + .4), mira: T.mira, scanMira: [r2(T.mira + .2), r2(T.mira + .8)],
    atascoCopia: atCopia, cuec: mas(atCopia, [.2, .7, 1.15, 1.55]), tiembla: [atCopia, T.folios], blanco: r2(T.mira + 2.9), atasco: atascoT, pfft: r2(atascoT + 1.0),
    folios: T.folios, blancos: mas(T.folios, [.15, .4, .7, .95, 1.25, 1.6]), cajas: mas(T.folios, [2.3, 2.8, 3.4]), compuerta: r2(T.folios + 2.0), vitores: [r2(T.folios + 2.6), r2(T.folios + 6.4)], narra: narraDe(T, ['narra3', 'narra4']) };
  /* YA ESTÁ · el «...Cuac.» y el acorde que se resuelve (lo de siempre, en sus marcas nuevas) */
  const Y = DNYA, tapaY = r2(Y.tapa + .3), cuacY = letra(Y.cuac, 3), resY = r2(cuacY + .9), riffY = RRIFF.filter(([s]) => s <= RIFF_DN.hasta).map(([s]) => r2(resY + s * RIFF_DN.e8));
  const DNYA_ = { cuec: mas(Y.atasco, [0, .5, 1.0, 1.55, 2.15]).concat([r2(Y.yaestaE + .1)]), tiembla: [Y.A, tapaY], tapa: tapaY, vuelve: r2(Y.vuelve + .2), cuac: cuacY, resuelve: resY, riff: riffY, fin: riffY[riffY.length - 1] };
  /* REJILLA, SOLA · la fila al siete; la Torre se apaga */
  const S = DNSALIDA, clacs = []; { let t = r2(S.vacia + .15), d = .3; for (let k = 0; k < 12; k++) { clacs.push(r2(t)); t += d; d = Math.max(.08, d * .86); } }
  const DNSALIDA_ = { lluvia: S.A, ding: r2(S.proyectos - 1.42), pasos: [S.salida, r2(S.siete + .6)], paraguas: [], blas: r2(S.p449 - .34), tema: [r2(S.fila + .2), r2(S.vacia)], invitado: r2(S.invitado - .1),
    siete: r2(S.siete + .2), puerta: r2(S.siete + .8), arranca: r2(S.siete + 1.5), clacs, apagada: r2(clacs[clacs.length - 1] + .25), final: r2(S.ningunaE + .1) };
  for (let t = S.A + .4, k = 0; t < S.END - .3; k++) { DNSALIDA_.paraguas.push(r2(t)); t += .35 + .5 * hsh(k, 291); }
  /* UNA RECETA · Almagre, la calle de la imprenta; el bar; Rejilla vacía */
  const X = DNEPI, martillos = []; for (let t = X.imprenta + .6, k = 0; t < X.bar - .4; k++) { martillos.push(r2(t)); t += (k % 4 === 3 ? 1.1 : .42) + .1 * hsh(k, 293); }
  const vasoX = r2(X.vaso + .1);
  const DNEPI_ = { tema: [r2(X.A + .3), r2(X.bar - .1)], martillos, cajas: mas(X.imprenta, [1.0, 3.3, 6.1, 8.7, 10.4]), blas: r2(X.p450 - .34), bar: [r2(X.bar + .3), X.ultima],
    vasos: [vasoX, r2(vasoX + .25)], paran: [r2(vasoX + 1.0), r2(vasoX + 1.3)], boli: r2(X.orden + .2), tacha: r2(X.orden + .6), tachaFin: r2(X.orden + 1.05),
    escribe: [r2(X.esorden + .3), r2(X.esordenE + .1)], firma: r2(X.firma + .1), firmaFin: r2(X.firma + .7), sello: r2(X.firma + .82), boton: r2(X.recetaE + .1), bienvenida: r2(X.bienvenidaE + .05),
    ultima: X.ultima, ding: r2(X.parte - 1.42), nadie: X.nadie };
  /* CARTEL (como en «Panorama»: el tema de Ramiro como blues lento, desde dentro) y el acorde de fin de temporada */
  const K = DNCAR, temaK = r2(K.A + .6), neonK = letras(K.A + 1.1, 'RAMIRO LAGOS VOLVERÁ', .21, .05, 21, .3), subK = letras(neonK[neonK.length - 1] + .8, '(con copia)', .09, .02, 23, .12), golpeK = r2(temaK + 14 * RAMBAR_MQ.q);
  const DNCAR_ = { apaga: r2(K.A + .5), zumbido: r2(K.A + 1.0), neon: neonK, sub: subK, campana: r2(subK[subK.length - 1] + .3), tema: temaK, compases: cada(temaK, 4, 4 * RAMBAR_MQ.q), golpe: golpeK, temporada: golpeK, eco: r2(golpeK + .45) };
  const narra = [];
  for (const [nom, Z, ks] of [['DNBOVEDA', { narra: narraDe(V, ['narra1']) }, ['narra1']], ['DNTEJ', DNTEJ_, ['narra3', 'narra4']]]) Z.narra.forEach(([a, b], i) => narra.push([a, b, nom + '.' + ks[i]]));
  /* dónde estamos: [hasta, lugar] */
  const lugares = [[DNPRO.END, 'cien'], [DNTTL.END, 'titulos'], [DNEST.END, 'estanque'], [DNOCHO.END, 'plaza'], [parC, 'camion'], [DNCAMION.END, 'calleAlmagre'], [abreF, 'plazaGris'], [DNFUENTE.END, 'fuente'],
    [DNBOVEDA.END, 'boveda'], [DNREJ.arco, 'siete'], [DNREJ.END, 'vestibulo'], [DNBECAS_.silencio[0], 'becas'], [DNBECAS_.silencio[1], 'silencio'], [llB, 'becas'], [DNBECAS.END, 'becasLluvia'],
    [DNTEJ_.pfft, 'tejado'], [DNTEJ.folios, 'tejadoParado'], [DNTEJ.END, 'folios'], [DNYA.END, 'tejadoYa'], [DNSALIDA.END, 'salida'], [DNEPI.bar, 'imprenta'], [DNEPI.ultima, 'bar'], [DNEPI.END, 'cienVacia'], [DNCAR.END, 'cartel']];
  return { q, compas: cp, vals: { q: qV, compas: cpV }, bar: { q: qB, compas: cpB }, accion: { q: qA, compas: cpA }, haz: HAZ_DN, narra, lugares,
    DNPRO: DNPRO_, DNTTL: DNTTL_, DNEST: DNEST_, DNOCHO: DNOCHO_, DNCAMION: DNCAMION_, DNFUENTE: DNFUENTE_, DNBOVEDA: DNBOVEDA_, DNREJ: DNREJ_, DNBECAS: DNBECAS_, DNTEJ: DNTEJ_, DNYA: DNYA_,
    DNSALIDA: DNSALIDA_, DNEPI: DNEPI_, DNCAR: DNCAR_ }; })();
/* el acorde de cada línea del narrador fuera del bar */
const NARRA_AC_DN = { 'DNBOVEDA.narra1': 'm', 'DNTEJ.narra3': 'm', 'DNTEJ.narra4': 'VI' };
/* ---------- la partitura ---------- */
function filmEventsDN() {
  const E = [], at = (t, f) => E.push([t, f]), Y = SON_DN, T = TEMASON_MQ, cpB = 4 * T.q;
  const P = Y.DNPRO, TT = Y.DNTTL, ES = Y.DNEST, O = Y.DNOCHO, C = Y.DNCAMION, F = Y.DNFUENTE, V = Y.DNBOVEDA, R = Y.DNREJ, B = Y.DNBECAS, J = Y.DNTEJ, A = Y.DNYA, S = Y.DNSALIDA, X = Y.DNEPI, K = Y.DNCAR;
  const gorriones = (a0, b0, v = 1) => { for (let t = a0, k = 0; t < b0; k++) { const kk = k; at(t, a => sonGorrionesMT(a, v, kk + a0)); t += 1.3 + 2.6 * hsh(k, a0); } };
  const tacs = (Ls, v = .45, sordo = .5) => Ls.forEach((t, k) => at(t, a => tacSV(a, v, k, sordo)));
  /* cada golpe de una pelea: Ramiro, la Copia que devuelve el mismo 0,07 s después, y las copias grises que se arrugan */
  const pelea = (Z, v = 1, plaf = true) => Z.golpes.forEach((t, i) => { const k = (Z.golpesK || [])[i] ?? 0;
    at(r2DN(t - .22), a => sonAireDN(a, v, k)); at(t, a => sonGolpeDN(a, v, k, 'ramiro')); at(Z.golpesCopia[i], a => sonGolpeDN(a, .9 * v, k, 'copia')); if (plaf) at(Z.plafs[i], a => { sonPlafDN(a, .8 * v, i); sonPlafDN(a + .07, .65 * v, i + 50); }); });
  /* el motor del camión: trozos de 1 s por una curva [[t, vueltas]…] */
  const motor = (a0, b0, curva, v = 1, lejos = false) => { const f = t => { let i = 0; while (i < curva.length - 2 && t >= curva[i + 1][0]) i++; const [t0, f0] = curva[i], [t1, f1] = curva[i + 1]; return f0 + (f1 - f0) * clamp((t - t0) / (t1 - t0)); };
    for (let t = a0; t < b0 - .05; t += 1) { const d = Math.min(1.18, b0 - t), t0 = r2DN(t); at(t0, a => sonMotorCamionDN(a, d, f(t0), f(t0 + d), v, lejos)); } };
  /* LAS VOCES: la megafonía y las copias grises, por la bocina (megaVozMT en lugar de su bleep); Don Próspero, en el toque de queda, por los altavoces de la plaza;
     la Reserva, la voz de la Copia más grave y más plana; Blas, bajito, más presente; Tequila, como en «Panorama»; y del «...Cuac.» se callan las letras (suena cuacDN) */
  const BL = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = d => BL.filter(b => b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001);
  const VZ = typeof ELENCO !== 'undefined' && ELENCO.tequila && ELENCO.tequila.voz ? ELENCO.tequila.voz : null, cen = (VZ ? VZ.base : 440) * ((MOODS.lento || {}).pitch ?? .94), kT = clamp(cen, 135, 205) / cen;
  const altavoz = [DNFUENTE.toque, DNFUENTE.boveda];
  for (const d of DLG) { const L = deLinea(d);
    if (d.who === 'megafonia') for (const b of L) { b.mute = true; at(b.t, a => megaVozMT(a, b, 1.3)); }
    if (d.who === 'gris') for (const b of L) { b.mute = true; at(b.t, a => megaVozMT(a, { f: (b.f0 ?? b.f) * .92, vol: b.vol, dur: b.dur }, 1.25)); }
    if (d.who === 'prospero' && altavoz.some(x => Math.abs(d.t - x) < .01)) for (const b of L) { b.mute = true; at(b.t, a => sonAltavozDN(a, b, 1.5)); }
    if (d.who === 'reserva' && L.length) { for (const b of L) b.f0 = b.f0 ?? b.f; const med = L.reduce((s, b) => s + b.f0, 0) / L.length; for (const b of L) { b.f = (med + (b.f0 - med) * .3) * .96; b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * 1.4; } }
    if (d.who === 'blas') for (const b of L) { b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * (d.mood === 'bajito' ? 1.8 : 1.1); if (d.mood === 'bajito') { b.dur0 = b.dur0 ?? b.dur; b.dur = b.dur0 * 1.4; } }
    if (d.who === 'tequila' && Math.abs(kT - 1) > .001) for (const b of L) { b.f0 = b.f0 ?? b.f; b.f = b.f0 * kT; b.wave = 'triangle'; }
    if (d.who === 'copia' && Math.abs(d.t - DNYA.cuac) < .01) for (const b of L) b.mute = true; }
  /* EL NARRADOR (fuera del bar): el acorde de su línea */
  for (const [t0, t1, key] of Y.narra) { const ch = NARRA_AC_DN[key] || 'm'; at(t0, a => sonNarraMQ(a, t1 - t0 + 1.2, ch, 1)); }
  /* DIRECCIÓN: DOS (sin cambios) · la planta 100. Ding-dong y el parte; el ascensor que llega; EL PULSO de la Copia mientras sale la Reserva y lee la orden;
     silencio para «...¿Por qué?» «¿Por qué?»; el pedal que crece hasta EL SELLO; el motivo de Blas; el vaso del clavel; los tacs de la Copia que se va y las puertas */
  at(P.ding, a => dingMN(a, .7)); at(P.zumba, a => sonAscensorLlegaDN(a, P.ascensor - P.zumba, .9)); P.blas.forEach(t => at(t, a => motivoBlasMT(a, .32)));
  temaCopiaSV(E, P.pulso[0], P.pulso[1], { sinTema: true, v: .4 }); tacs(P.tacs, .42, .6); tacs(P.tacsMesa, .4, .6); at(P.coge, a => { paperFlip(a, .7); noiseHit(a + .08, .2, { type: 'bandpass', f: 2600, f2: 3600, q: 2, vol: .02, atk: .06 }); });
  at(P.tension[0], a => pedalCopiaMN(a, P.tension[1] - P.tension[0], .35)); at(P.sello, a => compulsaSV(a, .8));
  at(P.vaso, a => { tone(1900, a, .12, .012, 'sine', 1880); noiseHit(a, .02, { type: 'bandpass', f: 2400, q: 3, vol: .025 }); }); tacs(P.tacsSale, .42, .6); at(P.cierra, a => sonAscensorCierraDN(a, .9));
  /* TÍTULOS (sin cambios): el pulso de la Copia; la barra de luz de la fotocopiadora; el golpe y el tema, lleno */
  temaCopiaSV(E, TT.tema, TT.fin - .05, { temaDesde: 2, lleno: true, v: .55 }); at(TT.barra, a => { barridoJ(a, TT.barraFin - TT.barra, 1.0); zumbidoJ(a, TT.barraFin - TT.barra, 3); });
  at(TT.golpe, a => { thump(a, .5, 60); noiseHit(a, .35, { type: 'highpass', f: 3000, vol: .06 }); chucJ(a, 1); }); at(TT.fin, a => { chapaMN(a, .7); thump(a, .3, 55); });
  /* EL ESTANQUE: el amanecer (gorriones, el agua: lechos; el tema de Ramiro en caja de música); la Copia llega chorreando; Ramiro se quita el sombrero; el tema de
     la Copia, dos compases; la luz que barre el cielo (el trueno de papel) y la tensión; las ocho, lejos; el salto fuera del agua y la batería que lleva a la plaza */
  gorriones(DNEST.A + .3, ES.haz - .3, .9); theme(E, ES.tema[0], ES.tema[1], { box: true, bass: false, v: .28 }); at(ES.tema[0], a => pad([52, 55, 59, 62], a, ES.tema[1] - ES.tema[0] + 1, .22));
  tacs(ES.tacs, .4, .4); ES.gotas.forEach((t, k) => at(t, a => gotaSV(a, .45 - .02 * k)));
  at(ES.despierta, a => { cloth(a, .3, .4); splash(a + .1, .4); bubbles(a + .2, .4, .3); });
  temaCopiaSV(E, ES.copia[0], ES.copia[1], { una: true, forma: [0, 1], v: .22, pedal: false }); at(ES.primera, a => { mbox(76, a, .4); mbox(71, a + .02, .3); pad([52, 55, 59, 64], a, 2.4, .5); });
  at(ES.haz, a => sonHazDN(a, HAZ_DN, .7)); at(ES.pedal[0], a => pedalCopiaMN(a, ES.pedal[1] - ES.pedal[0], .2)); sonCampanadasMQ(E, ES.campanas, .8, { lejos0: .5, lejos1: .6 });
  at(r2DN(ES.sale - .2), a => whoosh(a, .4, .5, 500, 2400)); at(ES.sale, a => { splash(a, 1.4); splash(a + .06, 1.1); bubbles(a + .1, .6, .5); spyChord(a + .15, .7, 1.6); });
  ES.pasos.forEach((t, k) => at(t, a => stepTap(a, .5, 900 + 60 * (k % 2))));
  at(ES.redoble[0], a => { for (let k = 0; k < 8; k++) nsnare(a + k * ACCION_DN.q / 2, (.35 + .08 * k)); nkick(a, .7); });
  /* LA PLAZA: el murmullo de las copias; el camión, al ralentí; las cajas que cargan; la tensión; LA PELEA (música de acción, golpes dobles, ¡PLAF!); el «Una copia
     no se moja.» en silencio; la regadera y ¡CHOF!; se abren paso; la caja de Rosa sube; silencio; el acorde; el camión arranca */
  at(O.murmullo[0], a => sonMurmulloGrisDN(a, O.murmullo[1] - O.murmullo[0], 1.0)); motor(O.motor[0], O.motor[1], [[O.motor[0], 44], [O.motor[1], 46]], .25, true);
  O.cargan.forEach((t, k) => at(t, a => { boxThud(a, .45); noiseHit(a + .05, .08, { type: 'bandpass', f: 400, q: 1.2, vol: .05 }); }));
  at(O.pedal[0], a => pedalCopiaMN(a, O.pedal[1] - O.pedal[0], .15));
  musAccionDN(E, O.accion[0], O.accion[1], { v: .3, pausas: O.pausas, stab: true }); pelea(O, .75);
  at(O.regadera, a => sonRegaderaMQ(a, .8)); at(O.riega, a => sonRegaderaMQ(a, .8, true)); at(O.agua[0], a => sonAguaCaeMQ(a, O.agua[1] - O.agua[0], .8));
  at(O.chof, a => sonChofDN(a, 1.1, 0)); O.chofs.forEach((t, k) => at(t, a => { sonChofDN(a, .9, k + 3); splash(a, .5); }));
  at(O.caja, a => { boxThud(a, .8); for (const [f, a2] of [[240, .03], [395, .018]]) tone(f, a + .02, .6, a2, 'sine', f * .98); clacMN(a + .3, .5); });
  at(O.acorde, a => spyChord(a, .6, 2.0)); at(O.arranca, a => sonArranqueCamionDN(a, 1));
  /* CON ROSA, NO: el camión (motor por trozos, las marchas); la pelea en la caja de carga: Ramiro pega, la Copia pega a la vez, el Ramiro gris devuelve; «¡Deja
     de copiarme!» en silencio; ¡SPLASH!; el sombrero; ¡CHOF!; EL FRENO DE MANO: la música se corta; el derrape; la parada; se cala; la caja; Rosa; su tema */
  motor(C.motor[0], C.motor[1], [[C.motor[0], 50], [r2DN(C.motor[0] + 1.2), 80], [C.marchas[0], 92], [r2DN(C.marchas[0] + .25), 62], [C.marchas[1], 94], [r2DN(C.marchas[1] + .25), 66],
    [C.marchas[2], 92], [r2DN(C.marchas[2] + .25), 68], [C.palanca, 86], [C.derrape[1], 48], [C.parada, 40], [C.motor[1], 36]], 1);
  C.marchas.forEach(t => at(t, a => sonMarchaCamionDN(a, 1))); at(r2DN(C.salta - .3), a => sonSaltoChapaDN(a + .3, 1)); at(r2DN(C.saltaCopia - .3), a => sonSaltoChapaDN(a + .3, .9, true));
  musAccionDN(E, C.accion[0], C.accion[1], { v: .3, pausas: C.pausas }); pelea(C, .75);
  C.golpesGris.forEach((t, i) => { at(r2DN(t - .22), a => sonAireDN(a, .7, C.golpesK[i])); at(t, a => { sonGolpeDN(a, .9, C.golpesK[i], 'gris'); quack(a + .12, .3, 260); }); });
  at(C.charco, a => sonCharcoCamionDN(a, 1)); at(C.sombrero, a => { cloth(a, .25, .4); splash(a + .05, .45); }); at(r2DN(C.chof - .3), a => { whoosh(a, .3, .4, 600, 2000); sonChofDN(a + .3, 1.1, 7); });
  at(C.palanca, a => sonFrenoManoDN(a, 1)); at(C.derrape[0], a => sonDerrapeDN(a, C.derrape[1] - C.derrape[0], 1)); at(C.parada, a => { sonParadaCamionDN(a, 1); spyChord(a + .1, .55, 1.6); });
  at(C.cala, a => { for (let k = 0; k < 3; k++) { thump(a + k * .22, .18 - .04 * k, 70); noiseHit(a + k * .22, .08, { type: 'lowpass', f: 500, vol: .06, brown: true }); } });
  at(C.abre, a => { sonCajaDN(a, 1, true); creak(a + .15, .5); }); at(C.rosa, a => { cloth(a, .4, .5); stepTap(a + .5, .5, 800); });
  temaRosaTP(E, C.tema[0], C.tema[1], { v: .22, vel: .9, strings: true });
  /* TOQUE DE QUEDA: el murmullo; la llave; EL CHORRO; ¡CHOF! ×6; las cajas; el aplauso y la fanfarria; la luz; las copias nuevas; el pedal; LOS ALTAVOCES (el
     micro, el acople, el ding-dong del pueblo y Don Próspero); la sirena; la gente que corre; la marcha de A.L.M.A. */
  at(F.murmullo[0], a => sonMurmulloGrisDN(a, F.murmullo[1] - F.murmullo[0], .9)); at(F.murmullo2[0], a => sonMurmulloGrisDN(a, F.murmullo2[1] - F.murmullo2[0], 1.1));
  at(F.murmullo[0], a => pedalCopiaMN(a, F.abre - F.murmullo[0], .12));
  at(F.llave, a => sonLlaveFuenteDN(a, 1)); at(F.abre, a => sonChorroDN(a, 1)); for (let t = F.abre + .6, k = 0; t < DNFUENTE.END - .3; t += 1, k++) { const kk = k; at(r2DN(t), a => sonLluviaFuenteDN(a, .7, kk)); }
  F.chof.forEach((t, k) => at(t, a => sonChofDN(a, .9 - .04 * k, k + 1))); F.cajas.forEach(t => at(t, a => sonCajaDN(a, .8, true)));
  at(F.aplauso, a => sonAplausoCV(a, F.aplausoFin - F.aplauso, .8, { sube: .4, baja: .9 })); at(F.fanfarria, a => fanfarriaDN(a, .9));
  at(F.haz, a => sonHazDN(a, HAZ_DN, 1.1)); F.nacen.forEach((t, k) => at(t, a => sonNaceDN(a, .75 - .04 * k, k + 10))); at(F.pedal[0], a => pedalCopiaMN(a, F.pedal[1] - F.pedal[0], .18));
  at(F.acople, a => sonAcopleDN(a, 1)); at(F.ding, a => sonDingPuebloDN(a, 1)); at(F.sirena[0], a => sonSirenaDN(a, F.sirena[1] - F.sirena[0] + .4, 1));
  at(F.corren[0], a => sonPasosMuchosDN(a, F.corren[1] - F.corren[0] + .2, .9, true, 3)); marchaALMA(E, F.marcha[0], F.marcha[1], { v: .25 });
  /* LA BÓVEDA (eco de búnker: filmBedsDN): el murmullo; el agua; el volante y ¡CLONG!; el narrador; la Tetera; la copiadora de juguete y su atasco pequeño; la tensión;
     la nota de la Copia; la chapa; EL TEMA DE LA COPIA después de «Yo me atasco.»; la compuerta que se abre */
  for (let t = V.murmullo[0] + .2, k = 0; t < V.murmullo[1] - .5; t += 4, k++) { const d = Math.min(4.3, V.murmullo[1] - t), kk = k, b1 = t + 4 >= V.murmullo[1] - .5; at(r2DN(t), a => sonMurmulloBecasDN(a, d, .35, 40 + kk, kk === 0, b1)); }
  at(V.agua, a => sonVasosAguaDN(a, 1)); at(V.volante, a => sonVolanteDN(a, 1)); at(V.cierra, a => sonCompuertaDN(a, .8));
  motivoTP(E, 'tetera', V.tetera, .22); at(V.juguete, a => { thump(a, .08, 220); barridoJ(a + .15, .4, .35); chucJ(a + .2, .2); chucJ(a + .5, .2); chucJ(a + .8, .2); }); at(V.atasco, a => sonAtascoPeqDN(a, .45));
  at(V.mira, a => pedalCopiaMN(a, V.decide - V.mira + .2, .2)); at(V.original, a => { notaCopiaSV(40, a, 1.4, .3); pad([40, 47, 52], a, 2.2, .2); });
  at(V.decide, a => { chapaMN(a, .55); thump(a, .2, 58); }); temaCopiaSV(E, V.tema[0], V.tema[1], { una: true, forma: [0, 1], v: .42, pedal: false }); at(V.tema[0], a => pad([50, 57, 62], a, V.tema[1] - V.tema[0], .45));
  at(V.abre, a => sonCompuertaDN(a, .8, true));
  /* ESPALDA CON ESPALDA. El siete: motor, ruedas y lluvia; el tema de la Copia, bajito; frena. El vestíbulo: el arco (dos), el hilo musical, la megafonía. EL ARCO
     IMPRIME: barrido y cinco Ramiros grises; el acorde de espías; LA PELEA (oscura): golpes dobles, ¡PLAF!; el arco sigue imprimiendo; los rodean: la tensión */
  at(R.siete[0], a => sonSieteDN(a, R.siete[1] - R.siete[0] + .05, .75)); temaCopiaSV(E, R.tema[0], R.tema[1] - .02, { una: true, v: .2, pedal: false }); at(R.frena, a => frenoJ(a, .6));
  R.arco.forEach(t => at(t, a => sonArcoDN(a, 1))); hiloMusicalMN(E, R.hilo[0], R.hilo[1], { v: .45 });
  at(R.imprime, a => { barridoJ(a, 2.8, .9); zumbidoJ(a, 3, 2); }); R.nacen.forEach((t, k) => at(t, a => { chucJ(a, .7); sonNaceDN(a + .05, .75, k + 30); }));
  at(R.espalda, a => spyChord(a, .7, 1.8)); musAccionDN(E, R.accion[0], R.accion[1], { v: .3, oscuro: true, stab: true }); pelea(R, .75);
  /* las tres veces que una copia les pega a ELLOS (53_rejilla: ataques en golpes[2] + .46, [6] + .46, [8] + .45): golpe sordo y un quejido corto */
  R.contras.forEach((t, k) => { at(r2DN(t - .2), a => sonAireDN(a, .55, 0)); at(t, a => { sonGolpeDN(a, .8, 0, 'gris'); quack(a + .1, .25, 220 - 20 * k); }); });
  R.imprimeMas.forEach((t, k) => at(t, a => { chucJ(a, .45); sonNaceDN(a + .05, .4, k + 40); }));
  at(R.pedal[0], a => pedalCopiaMN(a, R.pedal[1] - R.pedal[0] + .2, .22)); R.pasos.forEach((t, k) => at(t, a => { stepTap(a, .35, 1500 + 120 * (k % 3)); paperFlip(a + .03, .25); }));
  at(R.pedal[0], a => sonMurmulloGrisDN(a, R.pedal[1] - R.pedal[0], 1.2));
  /* LOS BECARIOS: el murmullo de tres mil; el ding-dong; «Fase dos»; el murmullo que sube; Blas; SILENCIO; el recuerdo (el tema de Lina, caja de música); la torrija;
     TRES MIL AVIONES; la música épica con coro; ¡crec! en cada ventana; LA LLUVIA ENTRA; las copias se deshacen; la pelea (en mayor); el ascensor */
  for (let t = B.murmullo[0], k = 0; t < B.murmullo[1] - .3; t += 4, k++) { const d = Math.min(4.3, B.murmullo[1] - t), kk = k, sube = t + d > B.sube && t < B.silencio[0], b1 = t + 4 >= B.murmullo[1] - .3; at(r2DN(t), a => sonMurmulloBecasDN(a, d, sube ? .55 : .4, 60 + kk, kk === 0, b1)); }
  at(B.ding, a => dingMN(a, .7)); B.blas.forEach(t => at(t, a => motivoBlasMT(a, .32))); at(B.sube, a => rumorMO(a, 3, .3));
  motivo(E, B.recuerdo[0] + .3, B.recuerdo[1], LINA_T, { v: .13, box: true, bass: true, pad: .5 }); at(B.torrija, a => pad([57, 61, 64, 69], a, 2.2, .5));
  at(B.aviones[0], a => sonAvionesDN(a, B.aviones[1] - B.aviones[0], 1)); B.pasan.forEach((t, k) => at(t, a => avionSndMN(a, .9 - .08 * k)));
  musAccionDN(E, B.accion[0], B.accion[1], { v: .3, intro: 2, coro: true, coroDesde: B.coro, mayorDesde: B.mayor, pausas: B.pausas, stab: true }); pelea(B, .7);
  B.golpesBecas.forEach((t, k) => { at(r2DN(t - .22), a => sonAireDN(a, .6, 0)); at(t, a => { sonGolpeDN(a, .9, 0, 'becario'); sonPlafDN(a + .03, .6, k + 80); }); });
  B.crecs.forEach((t, k) => at(t, a => sonCrecDN(a, 1 - .04 * k, k))); at(B.llueve, a => sonLluviaEntraDN(a, 1)); B.chofs.forEach((t, k) => at(t, a => sonChofDN(a, .8 - .04 * k, k + 20)));
  at(B.ascensor, a => { tone(1318, a, 1.2, .03, 'sine'); tone(1046, a + .3, 1.2, .026, 'sine'); });
  /* EL TEJADO. El zumbido (lechos), el vals de Dúplex en menor, el chuc-chuc y la barra; los becarios que suben; la patada y la devuelta; las dos que se escanean y se
     quedan quietas; el espejo; la Copia se mira: se atasca; la Reserva, en blanco; el chuc-chuc se acelera hasta el 99 %: ATASCO y ¡PFFFT! Almagre: la lluvia de
     folios, las copias en blanco, la compuerta de la bóveda que se abre y los vítores */
  at(J.puertaTejado, a => { rafagaMN(a, 2.4, .9); noiseHit(a, .05, { type: 'bandpass', f: 800, q: 1.5, vol: .06 }); });
  at(J.becarios[0], a => sonPasosMuchosDN(a, J.becarios[1] - J.becarios[0], .45, false, 9)); at(r2DN(J.becarios[0] + 1), a => sonMurmulloBecasDN(a, J.becarios[1] - J.becarios[0] - 1, .3, 90));
  valsEscanerDN(E, J.vals[0], J.vals[1], .32); J.chucs.forEach(t => at(t, a => chucJ(a, t > J.mira ? .45 + .4 * clamp((t - J.mira) / (J.atasco - J.mira)) : .35)));
  J.barras.forEach(t => at(t, a => barridoJ(a, 1.2, .35)));
  at(J.patada, a => sonPatadaDN(a, 1)); at(J.scan[0], a => sonScanDN(a, J.scan[1] - J.scan[0], 1)); at(J.devuelta, a => sonPatadaDN(a, 1, true)); at(J.cae, a => sonCaidaDN(a, 1));
  at(J.frente[0], a => { sonScanDN(a, J.frente[1] - J.frente[0], 1); sonScanDN(a + .02, J.frente[1] - J.frente[0], .8, true); }); at(J.tension[0], a => pedalCopiaMN(a, J.tension[1] - J.tension[0], .15));
  at(J.espejo, a => { cloth(a - .25, .25, .35); clingJ(a, .45); }); at(J.scanMira[0], a => sonScanDN(a, J.scanMira[1] - J.scanMira[0], 1.1));
  at(J.tiembla[0], a => sonTiemblaDN(a, J.tiembla[1] - J.tiembla[0], 1)); J.cuec.forEach((t, k) => at(t, a => cuecDN(a, .9 - .15 * k, { d: .3 - .03 * k, p: 1 + .04 * k, zz: .35 + .12 * k })));
  at(J.blanco, a => sonBlancoDN(a, 1)); at(J.atasco, a => atascoJ(a, 1.2)); at(J.pfft, a => { pfftJ(a, 1.1); ruidoMN(a + .2, 2.2, { type: 'highpass', f: 2600, vol: .03, vol2: .01, atk: .2, rel: 1 }); tone(200, a + .3, 1.4, .03, 'sawtooth', 55); });
  at(J.folios, a => sonFoliosDN(a, DNTEJ.END - J.folios - .2, 1)); J.blancos.forEach((t, k) => at(t, a => sonBlancoGrisDN(a, .6, k)));
  J.cajas.forEach(t => at(t, a => sonCajaDN(a, .55, true))); at(J.compuerta, a => { const d = lejosSonDN(900); thump(a, .3, 70); for (const [f, a2] of [[87, .05], [208, .03]]) tone(f, a, 1.4, a2, 'sine', f * .99, d); });
  at(J.vitores[0], a => { vitoresJ(a, J.vitores[1] - J.vitores[0], .45); aplausoJ(a + .3, J.vitores[1] - J.vitores[0] - .3, .35); }); gorriones(J.folios + 4.2, DNTEJ.END - .4, .8);
  /* YA ESTÁ: la Copia, atascada (tiembla; cuec, cuec), hasta el sombrero; se queda quieta; «...Cuac.»: el graznido mitad y mitad, el acorde de Ramiro que se
     resuelve, y el tema de Ramiro en mayor, lento */
  at(A.tiembla[0], a => sonTiemblaDN(a, A.tiembla[1] - A.tiembla[0], .7)); A.cuec.forEach((t, k) => at(t, a => cuecDN(a, .6 - .06 * k, { d: .26 - .02 * k, p: 1.06 + .03 * k, zz: .55 + .06 * k })));
  at(A.tapa, a => { cloth(a - .2, .3, .5); thump(a, .06, 200); noiseHit(a, .1, { type: 'lowpass', f: 900, vol: .04, brown: true }); }); at(A.vuelve, a => { tacSV(a, .35, 0, .4); nicSV(a + .2, .4); });
  at(A.cuac, a => cuacDN(a, 1)); at(A.cuac, a => sonResuelveDN(a, a + (A.resuelve - A.cuac), 1)); riffMayorDN(E, A.resuelve, 1);
  /* REJILLA, SOLA: la lluvia al aire y en los paraguas; los pasos de la fila; el ding-dong y el parte de cierre; Blas; el tema de Lina, en menor y lento; la nota de la
     Copia; el siete (llega, abre, se va); LA TORRE SE APAGA, planta a planta; «...Dirección: ninguna.»; el acorde */
  at(S.ding, a => dingMN(a, .7)); for (let t = S.pasos[0], k = 0; t < S.pasos[1] - .3; t += 3, k++) { const d = Math.min(3.3, S.pasos[1] - t), kk = k, b1 = t + 3 >= S.pasos[1] - .3; at(r2DN(t), a => sonPasosMuchosDN(a, d, .4, true, 120 + kk, kk === 0, b1)); }
  S.paraguas.forEach(t => at(t, a => lluviaGolpeTN(a, .35))); at(S.blas, a => motivoBlasMT(a, .32));
  motivo(E, S.tema[0], S.tema[1], LINA_T, { v: .12, box: true, bass: true, pad: .6, minor: true, bpm: 80 }); at(S.invitado, a => notaCopiaSV(52, a, 1.2, .4));
  at(S.siete, a => { motorJ(a, 2, .7, .5); frenoJ(a + .4, .7); }); at(S.puerta, a => puertaBusJ(a, .7)); at(S.arranca, a => motorJ(a, 2.6, .6, 1));
  S.clacs.forEach((t, k) => at(t, a => sonClacPlantaDN(a, .9 - .04 * k, k))); at(S.apagada, a => { tone(100, a, 1.6, .014, 'sine', 40); noiseHit(a, 1, { type: 'lowpass', f: 300, f2: 60, vol: .05, brown: true }); });
  at(S.final, a => { pad([40, 47, 52, 55], a, 3.6, .55); tri(28, a, 3.2, .5); });
  /* UNA RECETA. La calle de la imprenta: gorriones, martillos, cajas; el tema de Lina en mayor, con flauta; Blas. El bar: su tema; los dos vasos; el boli, el tachón,
     LAS TORRIJAS, la firma y el sello; tres notas; la banda que se calla en el corte. Rejilla vacía: la lluvia; el ding-dong y el parte; «...Nadie.» */
  gorriones(X.tema[0], X.tema[1], .8); X.martillos.forEach((t, k) => at(t, a => sonMartilloDN(a, .55, k))); X.cajas.forEach(t => at(t, a => boxThud(a, .4)));
  motivo(E, X.tema[0], X.tema[1], LINA_T, { v: .15, box: true, bass: true, pad: .4, flute: .5 }); at(X.blas, a => motivoBlasMT(a, .32));
  musTemaBarMQ(E, X.bar[0], X.bar[1], { de: 0, bajoVoz: 1, bajoTodo: 1, calla: [[X.vasos[0] - .05, X.paran[1] + .05, 'stop']], corta: X.bar[1] });
  X.vasos.forEach((t, i) => at(t, a => sonVasoDeslizaMQ(a, X.paran[i] - t, .85))); X.paran.forEach(t => at(t, a => sonVasoParaMQ(a, .8)));
  at(X.boli, a => { noiseHit(a, .25, { type: 'highpass', f: 2600, f2: 5200, vol: .035, atk: .04 }); noiseHit(a + .26, .01, { type: 'bandpass', f: 3000, q: 4, vol: .04 }); });
  at(X.tacha, a => { noiseHit(a, X.tachaFin - X.tacha, { type: 'bandpass', f: 2900, f2: 3600, q: 3, vol: .05, atk: .02 }); }); at(X.escribe[0], a => garabatoMN(a, 10, .9)); at(X.escribe[1], a => garabatoMN(a, 8, .8));
  at(X.firma, a => garabatoMN(a, 6, 1)); at(X.sello, a => sonSelloNC(a, .7)); at(X.boton, a => { mbox(76, a, .45); mbox(80, a + .3, .4); mbox(83, a + .6, .45); pad([64, 68, 71], a + .6, 2.4, .2); });
  at(X.bienvenida, a => { const d = destCorteTN(a + (X.ultima - X.bienvenida), musBusMQ()); T.comp.m.forEach((n, i) => musPianoMQ(n, a + i * .012, .45, 1.6, d)); musBajoMQ(48, a, .7, 1.6, d); });
  at(X.ding, a => dingMN(a, .6)); for (let t = X.ultima + .2, k = 0; t < DNEPI.END - .3; t += 1, k++) { const kk = k; at(r2DN(t), a => sonLluviaPlastMT(a, .5, kk + 700, 5)); }
  /* CARTEL: TEQUILA se apaga; el clac; RAMIRO LAGOS VOLVERÁ, letra a letra, y «(con copia)», más pequeño; una campanada lejos; la banda, desde dentro: el tema de
     Ramiro como blues lento, con el acorde final; su eco fotocopiado; Y EL ACORDE DE FIN DE TEMPORADA */
  at(K.apaga, a => { noiseHit(a, .02, { type: 'bandpass', f: 1800, q: 3, vol: .05 }); planoSV(120, a, .08, .01, 'sawtooth'); }); at(K.zumbido, a => sonNeonClacMQ(a, .8));
  K.neon.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .75, k + 80))); K.sub.forEach((t, k) => at(t, a => sonNeonLetraMQ(a, .35, k + 120))); at(K.campana, a => sonCampanaMQ(a, .7, { lejos: .6 }));
  musTemaRamiroMQ(E, K.tema, K.golpe, { v: .9 }); at(K.eco, a => { chapaMN(a, .3); notaCopiaSV(48, a, 1.1, .35); notaCopiaSV(60, a + .01, 1.1, .2); });
  at(K.temporada, a => sonTemporadaDN(a, .9));
  return E; }
/* ---------- los lechos y dónde estamos ---------- */
function filmAudioInitDN() { AU.vol = 3.8; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7);
  auBed('gente', AU.brown, 'bandpass', 700, .9); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('aguaAlta', AU.white, 'bandpass', 3400, .8);
  /* la carretera que corre debajo del camión: el rumor de las ruedas y el aire */
  auBed('carretera', AU.brown, 'bandpass', 380, .6); auBed('aire', AU.white, 'bandpass', 1500, .4);
  /* la fuente a tope: el chorro (un siseo ancho) y el agua que cae en los adoquines */
  auBed('chorro', AU.white, 'bandpass', 2300, .6); auBed('cae', AU.brown, 'bandpass', 900, .7);
  /* la lluvia: sorda (detrás de un cristal) · plast (el cuerpo del cristal) · media (al aire) · clara (los agudos, al aire) */
  auBed('lluSorda', AU.brown, 'lowpass', 330, .5); auBed('lluPlast', AU.brown, 'bandpass', 620, .7); auBed('lluMedia', AU.white, 'bandpass', 1900, .5); auBed('lluClara', AU.white, 'highpass', 5200, .4);
  /* el humo de tóner, después del ¡PFFFT! */
  auBed('humo', AU.white, 'highpass', 3600, .5);
  /* los lechos con altura (muy bajos: un lecho tonal es una nota): el fluorescente de Rejilla y las bombillas de la bóveda, el neón (120 Hz), el Gran Escáner (60 Hz
     con sus armónicos) y la barra de luz (un zumbido fino, como una lámpara de fotocopiadora) */
  const tonal = (nombre, parciales, f, tipo = 'lowpass', qq = .7) => { const g = ac.createGain(), fl = ac.createBiquadFilter(); g.gain.value = 0; fl.type = tipo; fl.frequency.value = f; fl.Q.value = qq; fl.connect(g); g.connect(AU.amb);
    for (const [fr, k, w] of parciales) { const o = ac.createOscillator(), og = ac.createGain(); o.type = w || 'sine'; o.frequency.value = fr; og.gain.value = k; o.connect(og); og.connect(fl); o.start(0); } AU.bedL[nombre] = { g, fl }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('neon', [[120, 1, 'sawtooth'], [240, .3, 'square']], 900, 'bandpass', .9);
  tonal('escaner', [[60, 1, 'sawtooth'], [120, .6], [180, .3], [61.5, .5, 'sawtooth']], 520); tonal('barraLuz', [[1180, .5], [2360, .3, 'square'], [1187, .4]], 2400, 'bandpass', 1.2);
  /* el ventilador del techo del bar: aire que late con las aspas */
  const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), am = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); s.buffer = AU.white; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 650;
  am.gain.value = .6; lfo.frequency.value = 1.6; lg.gain.value = .4; lfo.connect(lg); lg.connect(am.gain); g.gain.value = 0; s.connect(lp); lp.connect(am); am.connect(g); g.connect(AU.amb); s.start(0, Math.random() * 2); lfo.start(0);
  AU.bedL.ventilador = { g, fl: lp, s }; SONBUS_MQ.bar = null; SONBUS_MQ.narra = null;
  /* EL ECO DE BÚNKER (y de los vestíbulos grandes de Rejilla): un envío de la voz y de los efectos a dos retardos que se realimentan, oscuros; filmBedsDN lo abre */
  const en = ac.createGain(), d1 = ac.createDelay(1), d2 = ac.createDelay(1), f1 = ac.createGain(), f2 = ac.createGain(), lpE = ac.createBiquadFilter(), sal = ac.createGain();
  en.gain.value = 0; d1.delayTime.value = .13; d2.delayTime.value = .29; f1.gain.value = .42; f2.gain.value = .36; lpE.type = 'lowpass'; lpE.frequency.value = 2200; sal.gain.value = .8;
  AU.voz.connect(en); AU.sfx.connect(en); en.connect(lpE); lpE.connect(d1); lpE.connect(d2); d1.connect(f1); f1.connect(d1); d2.connect(f2); f2.connect(d2); d1.connect(sal); d2.connect(sal); sal.connect(AU.master);
  AU.ecoDN = en; }
/* dónde estamos (decide los lechos, el eco y el filtro del bus del bar). LOS CORTES DE IMAGEN ENTRE SITIOS TIENEN QUE CAER AQUÍ (SON_DN.lugares):
   cien (el prólogo) · titulos · estanque (DNEST) · plaza (DNOCHO: la pelea) · camion (DNCAMION.A → SON_DN.DNCAMION.parada: en marcha) · calleAlmagre (→ END: parado)
   · plazaGris (DNFUENTE.A → SON_DN.DNFUENTE.abre) · fuente (→ END) · boveda (DNBOVEDA: eco de búnker) · siete (DNREJ.A → DNREJ.arco) · vestibulo (→ END) · becas
   (DNBECAS → silencio[0]) · silencio (→ silencio[1]: nada) · becas (→ SON_DN.DNBECAS.llueve) · becasLluvia (→ END: la lluvia, dentro) · tejado (DNTEJ.A →
   SON_DN.DNTEJ.pfft) · tejadoParado (→ DNTEJ.folios) · folios (→ END: Almagre) · tejadoYa (DNYA) · salida (DNSALIDA: Rejilla, la calle, la lluvia al aire) ·
   imprenta (DNEPI.A → DNEPI.bar) · bar (→ DNEPI.ultima) · cienVacia (→ END: Rejilla vacía, solo la lluvia) · cartel (DNCAR) · fin */
function lugarDN(t) { for (const [b, n] of SON_DN.lugares) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo */
const AMB_DN = { room: { cien: .007, titulos: .003, boveda: .012, bar: .007, siete: .004, vestibulo: .008, becas: .008, becasLluvia: .006, cienVacia: .005 },
  calle: { plaza: .004, camion: .006, calleAlmagre: .006, plazaGris: .004, fuente: .003, folios: .004, salida: .004, imprenta: .005, cartel: .003 },
  viento: { estanque: .003, plaza: .004, camion: .008, calleAlmagre: .004, plazaGris: .005, fuente: .003, tejado: .006, tejadoParado: .007, tejadoYa: .006, folios: .004, salida: .004, cartel: .003 },
  carretera: { camion: .016 }, aire: { camion: .006 },
  gente: { plaza: .005, plazaGris: .006, fuente: .006, folios: .008, boveda: .01, becas: .014, becasLluvia: .01, tejadoYa: .004, imprenta: .005 },
  agua: { estanque: .011, plaza: .014, plazaGris: .014, fuente: .018, folios: .015, cartel: .007 }, aguaAlta: { estanque: .002, plaza: .004, plazaGris: .004, fuente: .01, folios: .004, cartel: .002 },
  chorro: { fuente: .005 }, cae: { fuente: .009 },
  lluSorda: { cien: .006, titulos: .004, siete: .012, vestibulo: .005, becas: .005, cienVacia: .016 }, lluPlast: { siete: .007, becas: .003, cienVacia: .005 },
  lluMedia: { tejado: .006, tejadoParado: .008, tejadoYa: .008, becasLluvia: .012, salida: .011 }, lluClara: { tejado: .0016, tejadoParado: .0018, tejadoYa: .0018, becasLluvia: .003, salida: .0025 },
  humo: { tejadoParado: .002 },
  zumbido: { cien: .0022, boveda: .003, vestibulo: .002, becas: .0015, becasLluvia: .0012 }, neon: { cartel: .0018 }, escaner: { tejado: .0026, titulos: .001 }, barraLuz: { tejado: .0012 }, ventilador: { bar: .012 } };
/* el eco: la bóveda, mucho; los vestíbulos de Rejilla, algo */
const ECO_DN = { boveda: .34, vestibulo: .12, becas: .16, silencio: .16, becasLluvia: .12 };
/* el bus del bar: dentro, claro; el cartel, desde dentro (sordo); en lo demás, abierto (no suena nada por él) */
const SONLUG_DN = { bar: { v: 1, f: 14000, h: 30 }, cartel: { v: .8, f: 2400, h: 90 }, fin: { v: 1, f: 14000, h: 30 } };
/* los cortes secos (el lecho cambia en 0,05 s) */
const CORTES_DN = SON_DN.lugares.map(([t]) => t);
function filmBedsDN(t, n) { const P = lugarDN(t), tc = CORTES_DN.some(x => Math.abs(t - x) < .7) ? .05 : .4;
  bedSet('hiss', P === 'silencio' ? 0 : .002, n, tc); for (const k in AMB_DN) bedSet(k, AMB_DN[k][P] ?? 0, n, tc);
  if (AU.ecoDN) AU.ecoDN.gain.setTargetAtTime(ECO_DN[P] ?? 0, n, .1);
  /* el bus del bar: su sitio y, debajo de las voces, un poco más bajo (lo que en «Panorama» hacía hablaSonMQ) */
  const B = SONBUS_MQ, L = SONLUG_DN[P] || SONLUG_DN.fin, duck = P === 'bar' && hablaDN(t) ? .62 : 1; B.lug = P === 'bar' || P === 'cartel' ? P : 'fin'; musBusMQ();
  B.bar.g.gain.setTargetAtTime(L.v * duck, n, P === 'bar' ? .12 : tc); B.bar.lp.frequency.setTargetAtTime(L.f, n, tc); B.bar.hp.frequency.setTargetAtTime(L.h, n, tc); }
