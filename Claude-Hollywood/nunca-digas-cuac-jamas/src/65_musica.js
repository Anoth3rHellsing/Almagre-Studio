/* =====================================================================
   NUNCA DIGAS CUAC JAMÁS · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · LA MÁQUINA DE ESCRIBIR es la percusión del episodio: una tecla (sonTeclaNC: un clac seco, cada una un pelo distinta), la barra espaciadora
     (sonEspacioNC, más grave), la campanilla (sonDingNC) y el retorno de carro (sonRetornoNC). Los títulos y el cartel SE TECLEAN A COMPÁS: las
     teclas caen en las semicorcheas del tema de Ramiro (títulos, ♩ = 140) y en las corcheas del vals (cartel); las hojas de Ramiro se teclean con
     el pico (despacio, y con una duda antes de «Cuac.»); la carta, al dictado: Lina va 0,2 s detrás de la voz de la Copia, letra por letra;
   · EL TEMA DE ROSA Y RAMIRO (valsNC): el tema de espías de Ramiro (RRIFF, de «Licencia para graznar»), en mi mayor (aMayorCB), a la mitad de
     velocidad y EN VALS: su ritmo de siempre es 3 + 3 + 2 corcheas, así que cada grupo de tres es un compás y el de dos se estira a tres: doce
     compases. Caja de música (mbox), un bajo pellizcado en el uno y dos notas en el dos y el tres. ENTERO SOLO SUENA UNA VEZ, después de
     «...Te quiero», y partido por el letrero de la Copia: la pregunta (compases 1–6, que se quedan colgando de la dominante) va bajo «...Has
     tardado, Ramiro»; el cursor de ¿REGISTRAR? parpadea sobre nada; y cuando escribe NO, el vals contesta (compases 7–12) y cierra. Se insinúa
     (cuatro notas, y se corta) las dos veces que Rosa le endereza el sombrero, vuelve corto en «...Contigo» y, alegre y deprisa, en el cartel;
   · la Copia: su tema (temaCopiaSV, sin tocarle una nota) solo cuando anda: al irse de la planta 100, al llegar al estanque y al subir al siete.
     Sus letreros: pips (sonPipsCV); cada definición de querer, dos notas planas que preguntan (re y otra, cada vez medio tono más arriba) y un
     pip (sonDefNC); las cuatro juntas no coinciden (sonSumaNC); «...Quiero» es un acorde pequeño de re mayor, y «QUERER: CONSTA», su arpegio;
   · el registro: la voz plana de la Copia y un «chuc» de ficha por frase (sonChucNC), SIN NADA DEBAJO (lugarNC → 'archivo': callan los lechos);
   · la terraza: el mar (sonOlaNC: una ola cada 5–6 s, por su propio bus, que lugarNC acerca y aleja) y el apuntador: un pip bajo el mantel;
   · la radio: la sintonía de Lola (sintoniaNC: sol · si · re · sol, con el eco del altavoz) y su voz por la megafonía (megaVozNC) cuando se la
     oye desde la plaza o la terraza. Cuando lee la carta de Ramiro se queda sola la voz;
   · EL SILENCIO: de «Llevo desde Reyes…» a «...Te quiero» (SON_NC.NCRAD.calla) no hay ni un evento: solo el mar, muy bajo. Después, UNA OLA.
   Las marcas son las de src/07_dialogos.js; LOS INSTANTES EXACTOS DE CADA SONIDO ESTÁN EN SON_NC (léela con guarda:
   `typeof SON_NC !== 'undefined'`), por escena: SON_NC.NCRAD.ola, SON_NC.NCTTL.teclas… Las listas de teclas traen UN INSTANTE POR CARÁCTER DEL
   TEXTO, ESPACIOS INCLUIDOS (el texto va al lado: `texto`, `textos`): la letra i se escribe en teclas[i].
   Dos notas para quien toque esto: (1) el compresor del motor aplasta todo lo que pasa de su umbral: un vals con v ≈ 1 mide lo mismo que un grito; lo que va bajo una voz se
   escribe con v ≈ 0,3, y valsNC baja aún más las notas que caen bajo una línea del guion (hablanNC); (2) las voces son de 70_pelicula.js (FILM.bleeps), pero aquí se retocan
   tres: Lola por el altavoz (megaVozNC en lugar de su bleep), la Copia cuando apunta desde debajo de la mesa (a la mitad) y la megafonía y Blas en la planta 100 (más presentes).
   Volumen (medido, no escuchado): AU.vol 3,8; de −14,4 a −16,5 LUFS por capítulo (el epílogo, −17,3); el pico del motor, 0,73 como mucho. Del silencio al susurro: el mar solo, −40 dB; una ola en
   el silencio, −27; LA ola, −18; el vals, −20; un «bajito», −22; una voz normal, −17; el hilo musical de Rejilla, −29.
   ===================================================================== */
function r2NC(x) { return Math.round(x * 100) / 100; }
/* ---------- el ritmo de quien teclea ---------- */
/* los instantes de un texto tecleado a mano: uno por carácter (espacios incluidos). o.cps (teclas por segundo: 7) · o.pausa (lo que se para después
   de la barra espaciadora: .22) · o.punto (después de . : y ,) · o.jit (cuánto varía de una a otra: .35) · o.duda ({ índice: segundos de más antes
   de esa tecla }) · o.sem */
function ritmoTeclasNC(t0, txt, o = {}) { const cps = o.cps ?? 7, L = []; let t = t0;
  [...txt].forEach((ch, i) => { if (o.duda && o.duda[i]) t += o.duda[i]; L.push(r2NC(t)); t += (1 + (o.jit ?? .35) * (hsh(i, (o.sem ?? 1) + txt.length) - .5)) / cps; if (ch === ' ') t += o.pausa ?? .22; if ('.:,'.includes(ch)) t += o.punto ?? .25; }); return L; }
/* lo que se teclea al dictado: cada carácter, `lag` segundos después de que la Copia lo diga (los tiempos de la voz son los de dlgPrep: sus letras
   por segundo y sus pausas en comas y puntos) */
function dictadoNC(t0, txt, o = {}) { const cps = o.cps ?? 12, lag = o.lag ?? .2, L = []; let tt = 0;
  [...txt].forEach((ch, i) => { L.push(r2NC(t0 + tt + lag + .02 * (hsh(i, txt.length) - .5))); tt += 1 / cps; if (ch === ',') tt += .14; if ('.!?'.includes(ch) && txt[i + 1] === ' ') tt += .3; }); return L; }
/* para quien dibuja: cuántas teclas de la lista han caído ya en t, cuándo cayó la última y cuánto queda de su golpe (1 → 0 en 0,09 s) */
function faseTeclasNC(t, L) { let n = 0, ult = -99; for (const q of L || []) if (q <= t) { n++; if (q > ult) ult = q; } return { n, ult, golpe: Math.max(0, 1 - (t - ult) / .09) }; }
/* ---------- la máquina de escribir ---------- */
/* una tecla: el tipo contra el rodillo (seco y corto), la palanca que vuelve y la mesa. k: cuál (cada una suena un pelo distinta) · o.dest */
function sonTeclaNC(at, v = 1, k = 0, o = {}) { const d = o.dest || AU.bS, a = hsh(k, 17), b = hsh(k, 29), w = v * (.82 + .36 * hsh(k, 41));
  noiseHit(at, .012, { type: 'bandpass', f: 2500 + 1300 * a, q: 3.5, vol: .14 * w, dest: d }); tone(1050 + 420 * b, at, .016, .03 * w, 'square', 620, d, .001);
  noiseHit(at + .003, .028, { type: 'lowpass', f: 620 + 200 * b, vol: .07 * w, brown: true, dest: d }); tone(190 + 40 * a, at, .03, .024 * w, 'sine', 120, d, .002);
  noiseHit(at + .034 + .01 * a, .008, { type: 'bandpass', f: 4300, q: 6, vol: .018 * w, dest: d }); }
/* la barra espaciadora: más grave y más ancha */
function sonEspacioNC(at, v = 1, o = {}) { const d = o.dest || AU.bS; noiseHit(at, .045, { type: 'lowpass', f: 900, vol: .15 * v, dest: d }); tone(165, at, .07, .09 * v, 'sine', 100, d, .002); noiseHit(at + .008, .018, { type: 'bandpass', f: 1900, q: 3, vol: .035 * v, dest: d }); }
/* ¡ding!: la campanilla del final de la línea */
function sonDingNC(at, v = 1, o = {}) { const d = o.dest || AU.bS, f = 2637; tone(f, at, .9, .034 * v, 'sine', f * .997, d, .002); tone(f * 2.76, at, .32, .009 * v, 'sine', null, d, .002); tone(f * 5.4, at, .12, .004 * v, 'sine', null, d, .001); noiseHit(at, .006, { type: 'highpass', f: 6000, vol: .028 * v, dest: d }); }
/* el retorno de carro: el arrastre (la carraca, cada vez más aguda) y el tope */
function sonRetornoNC(at, v = 1, dur = .34, o = {}) { const d = o.dest || AU.bS, n = Math.max(4, Math.round(dur / .028)); noiseHit(at, dur, { type: 'bandpass', f: 1200, f2: 3000, q: 3, vol: .06 * v, atk: dur * .25, dest: d });
  for (let k = 0; k < n; k++) noiseHit(at + k * dur / n, .009, { type: 'bandpass', f: 3300 + 60 * k, q: 6, vol: .028 * v, dest: d });
  tone(135, at + dur, .08, .075 * v, 'sine', 88, d, .002); noiseHit(at + dur, .03, { type: 'bandpass', f: 1000, q: 2, vol: .075 * v, dest: d }); }
/* la hoja entra en el rodillo (la rueda, diente a diente) o, con sale, sale de un tirón */
function sonHojaNC(at, v = 1, sale = false) { const n = sale ? 9 : 7, dur = sale ? .22 : .5;
  for (let k = 0; k < n; k++) { const a0 = at + dur * (sale ? k / n : Math.pow(k / n, .8)); noiseHit(a0, .012, { type: 'bandpass', f: 2600 + (sale ? 90 : -40) * k, q: 5, vol: .04 * v }); tone(700, a0, .012, .008 * v, 'square', 500, AU.bS, .001); }
  noiseHit(at, dur + .1, { type: 'highpass', f: sale ? 3200 : 2600, vol: (sale ? .04 : .022) * v, atk: dur * .4 }); }
/* una hoja que se arruga en el ala (dur ≤ 0,9) */
function sonArrugaNC(at, v = 1, dur = .5) { const d = Math.min(.9, dur), n = Math.round(d * 26); noiseHit(at, d, { type: 'bandpass', f: 2400, f2: 3600, q: .8, vol: .035 * v, atk: d * .3 });
  for (let k = 0; k < n; k++) noiseHit(at + d * hsh(k, 51), .012, { type: 'highpass', f: 2800 + 3000 * hsh(k, 53), vol: .05 * v * (.4 + .6 * hsh(k, 55)) }); }
/* la bola de papel: vuela (`vuelo` segundos) y cae: tres botes, cada vez menos */
function sonBolaNC(at, v = 1, vuelo = .4) { whoosh(at, vuelo * .8, .22 * v, 700, 1800); for (const [d, w] of [[vuelo, 1], [vuelo + .16, .5], [vuelo + .27, .25]]) { noiseHit(at + d, .03, { type: 'bandpass', f: 1700, q: 1.5, vol: .05 * v * w }); noiseHit(at + d, .05, { type: 'highpass', f: 4000, vol: .02 * v * w }); } }
/* ---------- la Copia: el registro y sus letreros ---------- */
/* «chuc»: una ficha del registro: el cajón del fichero que la suelta, el cartón contra el tope y un clic. k: cuál */
function sonChucNC(at, v = 1, k = 0) { const p = 1 + .08 * (hsh(k, 61) - .5); noiseHit(at, .06, { type: 'lowpass', f: 850 * p, vol: .1 * v }); thump(at, .13 * v, 150 * p); noiseHit(at + .012, .02, { type: 'bandpass', f: 2100 * p, q: 2.5, vol: .06 * v });
  tone(330 * p, at, .05, .03 * v, 'triangle', 210, AU.bS, .002); noiseHit(at + .13, .035, { type: 'bandpass', f: 2700, q: 3, vol: .028 * v }); }
/* un pitido de alarma pequeño: n pitidos, dos notas que se turnan */
function sonAlarmaNC(at, v = 1, n = 4) { for (let k = 0; k < n; k++) planoSV(k % 2 ? 1568 : 2093, at + k * .13, .07, .018 * v); }
/* una fila de la cuenta: un redoble de tecleo de contador (cada vez más agudo) y el clac del número que se queda. k: la fila */
function sonContadorNC(at, dur = .5, v = 1, k = 0) { const n = Math.max(4, Math.round(dur * 30)); for (let j = 0; j < n; j++) { const a0 = at + j * dur / n; planoSV(900 + 700 * j / n + 80 * k, a0, .01, .009 * v); noiseHit(a0, .008, { type: 'bandpass', f: 3200, q: 5, vol: .02 * v }); }
  noiseHit(at + dur, .02, { type: 'bandpass', f: 2200, q: 3, vol: .07 * v }); planoSV(1318 + 80 * k, at + dur, .05, .016 * v); }
/* un «bip», solo (el cero) */
function sonBipNC(at, v = 1, f = 660) { planoSV(f, at, .18, .03 * v); planoSV(f * 2, at, .18, .006 * v, 'triangle'); }
/* un «pip» verde, pequeño (la barra que late bajo el mantel; el cursor) */
function sonPipNC(at, v = 1, f = 1568) { planoSV(f, at, .035, .013 * v, 'triangle'); planoSV(f * 1.5, at + .045, .03, .008 * v, 'triangle'); }
/* una tecla del letrero de la Copia: escribe (un clic y una nota plana) o, con borra, borra (más grave, y cae) */
function sonTeclaCopiaNC(at, v = 1, borra = false) { noiseHit(at, .01, { type: 'bandpass', f: borra ? 1900 : 3000, q: 4, vol: .05 * v }); const o = planoSV(borra ? 880 : 1568, at, .05, .02 * v); if (borra) { o.frequency.setValueAtTime(880, at); o.frequency.exponentialRampToValueAtTime(590, at + .07); } }
/* la Copia apunta una definición de querer: dos notas planas que preguntan (re y otra: cada definición, medio tono más arriba) y un pip. k: 0…3 */
function sonDefNC(at, k = 0, v = 1) { notaCopiaSV(62, at, .11, .5 * v); notaCopiaSV([66, 67, 68, 69][k % 4], at + .16, .2, .5 * v); sonPipNC(at + .46, v); }
/* las cuatro a la vez: no coinciden */
function sonSumaNC(at, v = 1) { for (const [k, n] of [66, 67, 68, 69].entries()) notaCopiaSV(n, at + k * .03, .34, .26 * v); sonPipsCV(at + .12, 14, .5 * v); }
/* «QUERER: CONSTA»: las mismas notas, y ahora sí coinciden: re · fa sostenido · la */
function sonConstaNC(at, v = 1) { notaCopiaSV(62, at, .11, .45 * v); notaCopiaSV(66, at + .16, .11, .45 * v); notaCopiaSV(69, at + .32, .34, .45 * v); sonPipNC(at + .74, v); }
/* ---------- el mar ---------- */
/* dónde estamos: mar (cuánto se oyen las olas: su bus) y calla (los silencios del guion: sin siseo) */
const LUG_NC = { cien: { mar: 0 }, calleRejilla: { mar: 0 }, titulos: { mar: 0 }, plaza: { mar: 0 }, cabina: { mar: 0 }, alma: { mar: 0 }, estanque: { mar: 0 }, archivo: { mar: 0, calla: true }, tarde: { mar: 0 },
  almaTarde: { mar: 0 }, anochece: { mar: 0 }, terraza: { mar: 1.8 }, mesa: { mar: 1.4 }, radio: { mar: 0 }, escucha: { mar: 1.2 }, carta: { mar: .14, calla: true }, sobremesa: { mar: 1 }, calla: { mar: .3, calla: true },
  ola: { mar: .75 }, vals: { mar: .5 }, parada: { mar: 0 }, rejilla: { mar: 0 }, corte: { mar: 0, calla: true }, cartel: { mar: 0 }, fin: { mar: 0, calla: true } };
const MAR_NC = { bus: null, de: null, g: null, lug: 'fin' };
/* el bus del mar: las olas → volumen (lo decide lugarNC) → el ambiente. Se rehace cuando el motor rehace sus buses (al saltar) y nace ya en su sitio */
function marBusNC() { const M = MAR_NC; if (M.bus && M.de === AU.bA) return M.bus; const g = AU.ac.createGain(); g.gain.value = (LUG_NC[M.lug] || LUG_NC.fin).mar ?? 0; g.connect(AU.bA); M.bus = M.g = g; M.de = AU.bA; return g; }
/* una ola: sube (un rumor grave que crece durante o.sube: 1,4 s), ROMPE en at + o.sube y se retira (la espuma, que se apaga en o.baja: 2,4 s) */
function sonOlaNC(at, v = 1, o = {}) { const su = o.sube ?? 1.4, ba = o.baja ?? 2.4, d = marBusNC(), z = at + su;
  ruidoMN(at, su + ba * .6, { type: 'lowpass', f: 220, f2: 700, vol: .05 * v, vol2: .012 * v, atk: su, rel: ba * .3, brown: true, dest: d });
  ruidoMN(z - .1, ba, { type: 'bandpass', f: 1500, f2: 2600, q: .5, vol: .026 * v, vol2: .004 * v, atk: .2, rel: ba * .4, dest: d });
  ruidoMN(z + .25, ba * .9, { type: 'highpass', f: 4200, vol: .006 * v, vol2: .001 * v, atk: .4, rel: ba * .4, dest: d }); }
/* ---------- foley ---------- */
/* el buzón se traga una carta: el papel por la ranura, la chapa (que suena a hueco) y la trampilla */
function sonBuzonNC(at, v = 1) { noiseHit(at, .14, { type: 'bandpass', f: 2600, f2: 1500, q: 2, vol: .04 * v, atk: .03 }); tone(196, at + .15, .22, .05 * v, 'triangle', 180, AU.bS, .003); tone(523, at + .15, .12, .014 * v, 'sine', 500, AU.bS, .002);
  noiseHit(at + .15, .03, { type: 'bandpass', f: 900, q: 1.5, vol: .05 * v }); noiseHit(at + .27, .015, { type: 'bandpass', f: 2300, q: 4, vol: .035 * v }); }
/* el sobre del alcalde, que no cabe: cartón contra chapa (el buzón canta un momento) */
function sonSobreNC(at, v = 1) { thump(at, .16 * v, 170); noiseHit(at, .05, { type: 'bandpass', f: 1300, q: 1.2, vol: .08 * v }); for (const [f, k, d] of [[294, .04, .4], [741, .018, .28], [1180, .008, .18]]) tone(f, at, d, k * v, 'sine', f * .99, AU.bS, .002); noiseHit(at + .04, .08, { type: 'highpass', f: 3000, vol: .02 * v }); }
/* el sello de Severino: ¡pam! (el tampón y la mesa) y la goma que se despega */
function sonSelloNC(at, v = 1) { pamMN(at, v); noiseHit(at + .09, .05, { type: 'bandpass', f: 2600, q: 3, vol: .025 * v }); }
/* un pétalo que toca la mesa: casi nada */
function sonPetaloNC(at, v = 1) { noiseHit(at, .05, { type: 'highpass', f: 5200, vol: .006 * v, atk: .02 }); tone(2400, at + .02, .04, .0025 * v, 'sine', 1900); }
/* un plato (o una taza) que se posa en una mesa */
function sonPlatoNC(at, v = 1) { thump(at, .07 * v, 230); for (const [f, k, d] of [[1870, .022, .3], [3120, .012, .2], [4650, .005, .12]]) tone(f, at, d, k * v, 'sine', f * .996, AU.bS, .002); noiseHit(at, .012, { type: 'bandpass', f: 2900, q: 3, vol: .04 * v }); }
/* gente que corre: n corredores durante dur, cada uno a su paso */
function sonCarreraNC(at, dur, v = 1, n = 3, seed = 0) { for (let j = 0; j < n; j++) { const per = .17 + .07 * hsh(j, seed + 3), f = 650 + 500 * hsh(j, seed + 5);
    for (let d = .1 * hsh(j, seed + 7), k = 0; d < dur; k++, d += per) { const w = v * (.5 + .5 * Math.sin(Math.PI * Math.min(1, d / dur + .15))); stepTap(at + d, .32 * w, f * (k % 2 ? 1.08 : 1)); if (k % 2 === 0) thump(at + d, .035 * w, 140); } } }
/* una terraza entera que se vuelve a mirar: sillas, ropa y un cubierto que alguien suelta */
function sonSillasNC(at, v = 1) { for (let k = 0; k < 7; k++) { const d = hsh(k, 71) * .55; if (k % 2) creak(at + d, .22 * v); else cloth(at + d, .25, .35 * v); noiseHit(at + d, .03, { type: 'bandpass', f: 500 + 700 * hsh(k, 73), q: 1.5, vol: .025 * v }); } sonPlatoNC(at + .5, .35 * v); }
/* ---------- la radio ---------- */
/* LA SINTONÍA DE LOLA: cuatro notas (sol · si · re · sol: las cuatro primeras de su motivo), pop y cuadradas, con el eco del altavoz (la misma frase
   dos veces más, por la bocina, cada vez más lejos). o.megafonia: se oye solo por el altavoz (sin la toma directa ni la batería). Dura 1,1 s */
function sintoniaNC(at, v = 1, o = {}) { const ac = AU.ac, N = [67, 71, 74, 79], paso = .115, bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1700; bp.Q.value = 1.4; bp.connect(AU.bM);
  N.forEach((n, k) => { const a0 = at + k * paso, l = k === 3 ? .34 : .1; if (!o.megafonia) { lead(n, a0, l, .5 * v, 'square'); lead(n + 12, a0, l * .6, .16 * v, 'pulse'); }
    for (const [dt, w] of (o.megafonia ? [[0, 1], [.21, .4], [.42, .16]] : [[.21, .42], [.42, .17]])) { const os = ac.createOscillator(), og = ac.createGain(), a1 = a0 + dt, pk = .09 * v * w; oscW(os, 'square'); os.frequency.value = NT(n);
      og.gain.setValueAtTime(0, a1); og.gain.linearRampToValueAtTime(pk, a1 + .005); og.gain.setValueAtTime(pk, a1 + l * .8); og.gain.linearRampToValueAtTime(0, a1 + l); os.connect(og); og.connect(bp); os.start(a1); os.stop(a1 + l + .03); } });
  if (!o.megafonia) { nkick(at, .5 * v); nsnare(at + 2 * paso, .35 * v); nkick(at + 3 * paso, .5 * v); tamb(at + 3 * paso, .5 * v); } noiseHit(at + 3 * paso, .5, { type: 'bandpass', f: 2400, q: .7, vol: .012 * v, atk: .02, dest: AU.bM }); }
/* una letra de la voz de Lola por el altavoz: la nota de su bleep (b = { f, vol, dur }), por la bocina, con su rebote en la plaza */
function megaVozNC(at, b, v = 1) { const ac = AU.ac, bp = ac.createBiquadFilter(), hp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.3; hp.type = 'highpass'; hp.frequency.value = 500; bp.connect(hp); hp.connect(AU.bV);
  for (const [dt, w] of [[0, 1], [.09, .3], [.19, .11]]) { const os = ac.createOscillator(), g = ac.createGain(), a0 = at + dt, pk = b.vol * 2.2 * v * w; oscW(os, 'square'); os.frequency.setValueAtTime(b.f, a0);
    g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(pk, a0 + .004); g.gain.setValueAtTime(pk, a0 + b.dur * .7); g.gain.linearRampToValueAtTime(0, a0 + b.dur); os.connect(g); g.connect(bp); os.start(a0); os.stop(a0 + b.dur + .02); } }
/* ---------- el tema de Rosa y Ramiro ---------- */
/* RRIFF va en corcheas, agrupadas 3 + 3 + 2: en vals, cada corchea de los grupos de tres es un tiempo y el grupo de dos se estira (2 + 1).
   mel: [tiempo desde el principio (3 por compás), nota (en mi mayor, una octava arriba: la caja de música), tiempos]; arm: el acorde de cada compás;
   ac: [el bajo, las dos notas del «dos» y el «tres»] */
const VALS_NC = (() => { const B = [0, 1, 2, 3, 4, 5, 6, 8], en = s => Math.floor(s / 8) * 9 + B[s % 8], mel = RRIFF.map(([s, n, d]) => [en(s), aMayorCB(n) + 12, en(s + d) - en(s)]);
  mel[mel.length - 2][2] = 3; mel[mel.length - 1][0] = 30; mel[mel.length - 1][2] = 6;                                  /* el final: si (un compás) y mi, a casa, en el uno del penúltimo */
  return { q: .5, mel, arm: ['E', 'E', 'E', 'C#m', 'A', 'B', 'C#m', 'A', 'E', 'B', 'E', 'E'], ac: { E: [40, [68, 71]], 'C#m': [49, [64, 68]], A: [45, [64, 69]], B: [47, [63, 69]] } }; })();
/* ¿alguien está diciendo una línea del guion en t? (la música agacha la cabeza bajo quien habla) */
function hablanNC(t) { for (const d of DLG) if (t >= d.t - .08 && t <= d.t + (d.tw ?? 1.5) + .12) return true; return false; }
/* EL VALS, desde a. o.q (el tiempo: 0,5 s) · o.de (el compás por el que empieza: 0) · o.n (cuántos compases: 12) · o.v · o.bajoVoz (cuánto baja cada nota que cae bajo una
   línea del guion: .7) · o.corta (segundos desde a: lo que empiece después no se toca: se queda a medias) · o.bajo (false: solo la melodía) · o.alegre (el cartel: una voz
   cuadrada doblando y pandereta) */
function valsNC(E, a, o = {}) { const V = VALS_NC, q = o.q ?? V.q, de = o.de ?? 0, n = o.n ?? 12, v0 = o.v ?? 1, bv = o.bajoVoz ?? .7, tope = o.corta ?? Infinity, b0 = de * 3, b1 = (de + n) * 3;
  const put = (b, f) => { const t = a + (b - b0) * q, v = v0 * (hablanNC(t) ? bv : 1); if ((b - b0) * q < tope - .005) E.push([t, at => f(at, v)]); };
  for (const [b, nota, d] of V.mel) if (b >= b0 && b < b1) put(b, (at, v) => { mbox(nota, at, .8 * v); if (o.alegre) lead(nota - 12, at, Math.min(.5, d * q * .9), .3 * v, 'pulse12'); });
  if (o.bajo === false) return;
  for (let k = de; k < de + n; k++) { const [bs, ch] = V.ac[V.arm[k]]; put(k * 3, (at, v) => { pizzMN(bs, at, .55 * v, q * 1.7); if (o.alegre) nkick(at, .35 * v); });
    for (const j of [1, 2]) put(k * 3 + j, (at, v) => { for (const m of ch) mbox(m, at, .17 * v); if (o.alegre) tamb(at, .5 * v); }); } }
/* el tema de Ramiro de siempre (guitarra surf, mi menor, ♩ = 140), cuatro compases: los títulos. En los dos primeros la batería es la máquina de
   escribir (las teclas caen en sus semicorcheas); en los dos últimos entra la de verdad */
function temaTitulosNC(E, a, v = 1) { for (let c = 0; c < 4; c++) { const t0 = a + c * SB * 4, baja = c === 2 ? -2 : c === 3 ? -4 : 0;
    for (let k = 0; k < 8; k++) { const a0 = t0 + k * S8; E.push([a0, at => tri(RBASS[k] + baja, at, S8 * .8, .9 * v)]);
      if (c >= 2) { if (k % 4 === 0) E.push([a0, at => nkick(at, .8 * v)]); if (k % 4 === 2) E.push([a0, at => nsnare(at, .7 * v)]); E.push([a0, at => nhat(at, (k % 2 ? .5 : .9) * v)]); if (k % 2) E.push([a0, at => tamb(at, .5 * v)]); } }
    E.push([t0, at => { for (const n of RCH[c]) lead(n + 12, at, SB * .5, .25 * v, 'pulse'); }]);
    for (const [s, n, d] of RRIFF) if (Math.floor(s / 8) === c) E.push([t0 + (s % 8) * S8, at => surf(n, at, d * S8, (c < 2 ? .7 : .9) * v, d > 1)]); } }
/* ---------- los instantes exactos (para las escenas) ---------- */
const SON_NC = (() => { const P = NCPRO, T = NCTTL, Z = NCPLZ, A = NCALM, G = NCEST, Q = NCQUE, C = NCCAR, N = NCCEN, R = NCRAD, D = NCPAR, X = NCEPI, F = NCFIN, q = TEMACOP_SV.q, bar = q * 4, r2 = r2NC, hilo = HILO_MN.q * 4;
  const tacs = (t0, n, paso = q) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso)), mas = (t0, Ls) => Ls.map(d => r2(t0 + d)), ult = L => L[L.length - 1];
  const rej = (t0, paso, Ls) => Ls.map(k => r2(t0 + k * paso + .012 * (hsh(k, 3) - .5)));                               /* teclas en una rejilla de compás, con un pelo de pulso humano */
  const dice = (t, def) => { const d = DLG.find(x => Math.abs(x.t - t) < .005); return d ? d.txt : def; };               /* lo que dice la línea del guion que empieza en t */
  /* PRÓLOGO */
  const petalo = r2(P.clavel + .8), NCPRO_ = { hilo: [r2(P.cien), r2(P.cien + Math.floor((P.noconsta + 1.9 - P.cien) / hilo) * hilo)], ding: r2(P.domingo - 1.45), petalo, petaloSuelo: r2(petalo + 1.5),
    letrero: [r2(P.letrero + .3), r2(P.noconsta + .15), r2(P.noconsta + 1.72)], tacs: tacs(P.tac + .3, 4), tema: r2(P.tac + .3), ascensor: r2(P.tac + 2.45), bus: r2(P.bus + .1), busPuerta: r2(P.bus + .7), busSale: r2(P.bus + 1.4) };
  /* TÍTULOS: «NUNCA DIGAS CUAC JAMÁS» en las semicorcheas del tema de Ramiro. El carácter 11 (el espacio entre DIGAS y CUAC) es el retorno de carro */
  const tema = r2(T.A + 1.2), s16 = SB / 4, titulo = 'NUNCA DIGAS CUAC JAMÁS', NCTTL_ = { texto: titulo, rodillo: r2(T.A + .45), tema, teclas: rej(tema, s16, [0, 1, 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 27, 28, 29, 30]),
    ding: r2(tema + 32 * s16), retorno2: r2(tema + 32 * s16 + .14), compases: tacs(tema, 4, SB * 4), golpe: r2(tema + 16 * SB) }; NCTTL_.retorno = NCTTL_.teclas[11];
  /* EL BUZÓN */
  const NCPLZ_ = { sintonia: r2(Z.holi - 1.15), sello: r2(Z.doyfeE - .1), cartas: [r2(Z.buzon + .5), r2(Z.buzon + 1.5), r2(Z.doblalaE + .15)], nocabe: r2(Z.nocabe - .35), nocabe2: r2(Z.nocabe + .55), dobla: r2(Z.doblala + .9), lina: r2(Z.laprimera + .2) };
  /* DOS CINTAS: las dos hojas de Ramiro («Rosa: Cuac.»): la primera, despacio y con una duda antes de «Cuac.»; la segunda, de carrerilla */
  const hojaTxt = 'Rosa: Cuac.', hoja1 = ritmoTeclasNC(A.maquina + .3, hojaTxt, { cps: 5.2, pausa: .1, punto: .08, jit: .3, duda: { 6: .4 } }), hoja2 = ritmoTeclasNC(A.clac + .2, hojaTxt, { cps: 8.5, pausa: .05, punto: .04, jit: .3, sem: 5 });
  const ding2 = r2(ult(hoja2) + .2), NCALM_ = { texto: hojaTxt, hoja1, hoja2, teclas: hoja1.concat(hoja2), dings: [r2(ult(hoja1) + .24), ding2], otraHoja: r2(A.clac - .25), saca: r2(ding2 + .2), bola: r2(ding2 + .42), tira: r2(ding2 + .9),
    puerta: r2(A.rosa + .25), temaRosa: r2(A.rosa + .55), cuac: r2(A.cuac + .35), sombrero: r2(A.sombrero + .5), seVa: r2(A.sombrero + 1.9) };
  /* EL REGISTRO */
  const cuenta = mas(G.cuenta + .4, [0, .65, 1.3, 1.95]), NCEST_ = { cuac: r2(G.cuac + .35), patos: r2(G.sevan + .3), tacs: tacs(G.tac + .3, 4), tema: r2(G.tac + .3), letrero: [r2(G.letrero + .2), r2(G.letrero + 1.2)],
    scan: [r2(G.registro + .3), r2(G.registro + 1.8)], fichas: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'].map(k => r2(G[k] - .05)), alarma: r2(G.r6 + .4), tapa: r2(G.esono + .1), cuenta, cero: r2(G.cuenta + 2.75), detu: r2(G.detu + .2) };
  /* QUERER */
  const NCQUE_ = { cafe: r2(Q.cafe + .3), cafeDa: r2(Q.cafe + 1.5), defs: [r2(Q.esoC + .45), r2(Q.tambienC + .75), r2(Q.gracias + 1.0), r2(Q.torcido + 1.0)], corazon: [r2(Q.taza + .6), r2(Q.taza + 2.4)], chistera: r2(Q.puerta + .9),
    agacha: r2(Q.agachate + .9), pasosRosa: r2(Q.sombrero + .3), endereza: r2(Q.sombrero + 1.7), suma: r2(Q.cuatro + .5), altavoz: r2(Q.unahora - .6) };
  /* LA CARTA: Lina teclea al dictado (0,2 s detrás de la voz de la Copia); las tres malas se tachan (una ráfaga de equis); todo en la misma hoja */
  const TX = { cabecera: 'Rosa:', m1: dice(C.sinergia, 'Esto huele a sinergia.'), m2: dice(C.aburrido, 'Su plan tiene un fallo. Es aburridísimo.'), m3: dice(C.connata, 'Con nata, Valeria.'),
    c1: dice(C.c1, 'Aquí no pasa nada. Es lo mejor que tiene.'), c2: dice(C.c2, 'Yo me mojo.'), c3: dice(C.c3, 'Para eso sí.'), c4: dice(C.c4, 'Todos los días.'), firma: dice(C.c5, 'Lagos. Ramiro Lagos.') };
  const cabecera = ritmoTeclasNC(C.dicta + 1.0, TX.cabecera, { cps: 9, jit: .3 }), malas = { m1: dictadoNC(C.sinergia, TX.m1), m2: dictadoNC(C.aburrido, TX.m2), m3: dictadoNC(C.connata, TX.m3) };
  const tachones = { m1: tacs(C.no1 + .15, 8, .065), m2: tacs(C.tampoco + .2, 10, .065), m3: tacs(C.deotra + .12, 9, .055) };
  const carta = { c1: dictadoNC(C.c1, TX.c1), c2: dictadoNC(C.c2, TX.c2), c3: dictadoNC(C.c3, TX.c3), c4: dictadoNC(C.c4, TX.c4), firma: dictadoNC(C.c5, TX.firma) };
  const dings = ['c1', 'c2', 'c3', 'c4'].map(k => r2(ult(carta[k]) + .2)), retornos = [r2(ult(cabecera) + .22)].concat(['m1', 'm2', 'm3'].map(k => r2(ult(tachones[k]) + .12)), dings.map(t => r2(t + .13)));
  const teclasLina = [].concat(cabecera, malas.m1, tachones.m1, malas.m2, tachones.m2, malas.m3, tachones.m3, carta.c1, carta.c2, carta.c3, carta.c4, carta.firma).sort((x, y) => x - y);
  const pam = r2(C.pam + .3), NCCAR_ = { textos: TX, hoja: r2(C.dicta + .4), cabecera, malas, tachones, carta, teclasLina, dings, retornos, barra: [r2(C.barra + .3), r2(C.barra + 2.5)], dingCarta: r2(C.carta + .28), saca: r2(C.carta + 1.7), dobla: r2(C.carta + 2.1),
    corren: r2(C.corren + .1), campana: r2(C.corren + .8), llegan: r2(C.corren + 2.6), pam, buzon: r2(pam + .75), ocho: tacs(pam + 1.2, 8, 1), idea: r2(C.mirala + .8) };
  /* EL MAR: una ola cada 5–6 s, contadas hacia atrás y hacia delante desde LA OLA (la de después de «...Te quiero»): el instante en que rompe cada una */
  const ola = r2(R.ola + .3), olas = (() => { const L = [ola]; let t = ola, k = 0; while (t - 5.6 > N.terraza - 1) { t -= 5.1 + .9 * hsh(k++, 7); L.unshift(r2(t)); } t = ola; while (t + 6 < R.END + 2) { t += 5.2 + .9 * hsh(k++, 9); L.push(r2(t)); } return L; })();
  /* LA CENA */
  const NCCEN_ = { mar: olas.filter(t => t < N.END), pasosRosa: r2(N.mesa + .2), sienta: r2(N.mesa + 1.5), rendija: r2(N.apunta + .2), apunta: ['a1', 'a2', 'a3', 'a4'].map(k => r2(N[k] - .12)), mantel: [r2(N.mantel + .5), r2(N.mantel + 1.5)],
    tacs: [r2(N.salE - .75), r2(N.salE - .15)], plato: r2(N.plato + .8) };
  /* ESTA VA PARA ROSA */
  const vq = VALS_NC.q, vq2 = .47, vals = r2(ola + 1), no = r2(R.norepetido + .58), vals2 = r2(no + .5), NCRAD_ = { mar: olas.filter(t => t >= N.END), sintonia: r2(R.abro - 1.1), sobres: [r2(R.paraLina - .25), r2(R.paraTeo - .25), r2(R.paraRosa - .3)], silencio: r2(R.silencio + .2),
    ooh: r2(R.ooh + .25), falta: r2(R.falta + .5), calla: [r2(R.esperando), r2(ola - 1.3)], barraOff: r2(R.solo + .5), tacAtras: r2(R.solo + 1.3), sombrero: r2(R.solo + 2.3), olaSube: r2(ola - 1.3), ola,
    vals, valsCompases: tacs(vals, 6, 3 * vq), valsCuelga: r2(vals + 17 * vq), cuac: r2(R.cuac + .35), registra: mas(R.registra + .15, [0, .63, 1.26, 1.89]), no, noTeclas: [no, r2(no + .4)], vals2, vals2Tiempo: vq2, vals2Compases: tacs(vals2, 5, 3 * vq2), valsFin: r2(vals2 + 12 * vq2),
    apaga: r2(R.niapuntado + .9), sintoniaFin: r2(R.oyentesE + .25) };
  /* CONTIGO */
  const NCPAR_ = { motor: r2(D.parada), scan: [r2(D.conjuga + .2), r2(D.conjuga + 1.6)], conjuga: mas(D.conjuga, [1.9, 2.25, 2.65]), acorde: r2(D.quiero + .1), tacs: tacs(D.sube + .3, 3), tema: r2(D.sube + .3), puerta: r2(D.sale - .2), sale: r2(D.sale + .3),
    contigo: r2(D.contigoL + .45), contigoFin: r2(D.contigoL + .45 + 5 * .46), endereza: r2(D.contigoL + 2.3) };
  /* NO CONSTA: el hilo musical se corta en seco en el uno de un compás suyo (2,5 s) */
  const corte = r2(X.cien + Math.floor((X.END - .25 - X.cien) / hilo) * hilo), cur = r2(X.cursor + .2), NCEPI_ = { hilo: [r2(X.cien), corte], ding: r2(X.parte - 1.45), cursor: [cur, r2(X.noconsta)], cursorPips: tacs(cur, 4, .55), endereza: r2(X.endereza + .7), consta: r2(X.endereza + 1.4), corte };
  /* CARTEL: «RAMIRO LAGOS VOLVERÁ» en las corcheas de un vals alegre (el compás, 0,9 s) */
  const k0 = r2(F.A + .5), hb = .15, NCFIN_ = { texto: 'RAMIRO LAGOS VOLVERÁ', texto2: '(de tú)', tema: k0, compases: tacs(k0, 8, 6 * hb), teclas: rej(k0, hb, [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 21]), ding: r2(k0 + 24 * hb), retorno: r2(k0 + 25 * hb),
    teclas2: rej(k0, hb, [30, 31, 32, 33, 34, 35, 36]), golpe: r2(k0 + 42 * hb) };
  return { tac: q, vals: vq, mar: olas, ola,                                                                              /* un «tac» de la Copia (0,6 s) · un tiempo del vals (0,5 s) · todas las olas · LA ola */
    NCPRO: NCPRO_, NCTTL: NCTTL_, NCPLZ: NCPLZ_, NCALM: NCALM_, NCEST: NCEST_, NCQUE: NCQUE_, NCCAR: NCCAR_, NCCEN: NCCEN_, NCRAD: NCRAD_, NCPAR: NCPAR_, NCEPI: NCEPI_, NCFIN: NCFIN_ }; })();
/* ---------- la partitura ---------- */
function filmEventsNC() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); }, Y = SON_NC, q = Y.tac, bar = q * 4, vq = Y.vals, vbar = 3 * 60 / DUPLEX_T.bpm;
  const P = Y.NCPRO, T = Y.NCTTL, Z = Y.NCPLZ, A = Y.NCALM, G = Y.NCEST, Q = Y.NCQUE, C = Y.NCCAR, N = Y.NCCEN, R = Y.NCRAD, D = Y.NCPAR, X = Y.NCEPI, F = Y.NCFIN;
  const pasos = (t, n = 3, v = .3, dt = .24, f = 900) => S(t, n, dt, (a, k) => stepTap(a, v * (1 - k * .08), f + k * 60));
  const tacs = (Ls, v = 1, sordo = 0) => Ls.forEach((t, k) => at(t, a => tacSV(a, v, k, sordo)));
  const pajaros = (a0, b0, v = .5, cada = 3.2) => { for (let t = a0, k = 0; t < b0; k++) { const tt = t; at(tt, a => chirp(a, v)); t += cada * (.6 + .8 * hsh(k, a0)); } };
  const teclea = (Ls, txt, v = 1, k0 = 0) => Ls.forEach((t, i) => at(t, a => txt[i] === ' ' ? sonEspacioNC(a, v) : sonTeclaNC(a, v, i + k0)));
  const pips = (Ls, n, v) => Ls.forEach((t, k) => at(t, a => sonPipsCV(a, Array.isArray(n) ? n[k] : n, v)));
  /* las voces: lo que Lola dice y se oye por un altavoz (megaVozNC en lugar de su bleep: las cartas y el aviso de las cinco), lo que la Copia apunta desde debajo de la mesa
     (bajito: a la mitad) y, en la planta 100, la megafonía (× 1,3 al amanecer y × 1,6 a medianoche: retumba en una planta vacía) y Blas (× 1,5), más presentes: el epílogo se quedaba en −18,5 LUFS */
  const B = (typeof FILM !== 'undefined' && FILM.bleeps) || [], deLinea = t0 => { const d = DLG.find(x => Math.abs(x.t - t0) < .005); return d ? B.filter(b => b.t >= d.t - .001 && b.t <= d.t + (d.tw ?? 6) + .001) : []; };
  for (const t0 of [NCQUE.unahora, NCRAD.paraLina, NCRAD.paraTeo, NCRAD.paraRosa, NCRAD.l1, NCRAD.l2, NCRAD.l3]) for (const b of deLinea(t0)) { b.mute = true; at(b.t, a => megaVozNC(a, b, 1)); }
  for (const [k, Ls] of [[.5, [NCCEN.a1, NCCEN.a2, NCCEN.a3, NCCEN.a4]], [1.3, [NCPRO.domingo, NCPRO.invitacion, NCPRO.noconsta]], [1.6, [NCEPI.parte, NCEPI.noconstaM]], [1.5, [NCEPI.quepaso, NCEPI.bonito]]]) for (const t0 of Ls) for (const b of deLinea(t0)) { b.vol0 = b.vol0 ?? b.vol; b.vol = b.vol0 * k; }
  /* SIN SERVICIO: la planta 100, domingo: el hilo musical gris, bajísimo, para nadie; ding-dong y el parte. Al clavel se le cae un pétalo (casi nada). El letrero de la Copia. Con
     «Querer: no consta» el hilo musical se acaba, y «...Cuando quieras.» va sobre nada. Tac, tac, tac, tac: SU TEMA (dos compases), el ascensor, y abajo, el siete */
  hiloMusicalMN(E, P.hilo[0], P.hilo[1], { v: .11 }); at(P.ding, a => dingMN(a, .7)); at(P.petaloSuelo, a => sonPetaloNC(a, 1)); pips(P.letrero, [16, 9, 9], .5);
  tacs(P.tacs, .7, .6); temaCopiaSV(E, P.tema, P.tema + 2 * bar - .02, { forma: [0, 1], una: true, v: .3 });
  at(P.ascensor, a => { campanaAsc(a, .5); noiseHit(a + .2, .35, { type: 'bandpass', f: 700, f2: 420, q: 1, vol: .04, atk: .1 }); });
  at(P.bus, a => sonBusCV(a, NCPRO.END - P.bus - .2, .6, { sale: P.busSale - P.bus })); at(P.busPuerta, a => puertaBusJ(a, .6));
  /* TÍTULOS: la máquina teclea «NUNCA DIGAS CUAC JAMÁS» en las semicorcheas del tema de Ramiro (el bajo y la guitarra van debajo: la batería es ella); retorno entre las dos
     líneas; ¡ding! en el uno del tercer compás, y ahí entra la batería de verdad; el tema acaba y se queda un acorde de espías */
  at(T.rodillo, a => sonHojaNC(a, .6)); temaTitulosNC(E, T.tema, .8); T.teclas.forEach((t, i) => at(t, a => i === 11 ? sonRetornoNC(a, .7, .2) : T.texto[i] === ' ' ? sonEspacioNC(a, .9) : sonTeclaNC(a, 1, i)));
  at(T.ding, a => sonDingNC(a, 1.1)); at(T.retorno2, a => sonRetornoNC(a, .6, .3)); at(T.golpe, a => { spyChord(a, .6, 1.6); nkick(a, .8); tamb(a, .8); });
  /* EL BUZÓN: la plaza a las once: pájaros, gente. La sintonía de Lola. Severino sella («Doy fe»). El buzón se traga dos cartas; el sobre del alcalde choca, dos veces; Doña
     Clemencia se lo dobla, y entra. Tres notas de Lina («Guardo la primera») */
  pajaros(NCPLZ.plaza, NCPLZ.END, .4, 4); at(Z.sintonia, a => sintoniaNC(a, 1)); at(Z.sello, a => sonSelloNC(a, .7)); Z.cartas.forEach((t, k) => at(t, a => { if (k < 2) paperFlip(a - .12, .5); sonBuzonNC(a, .9); }));
  at(Z.nocabe, a => sonSobreNC(a, .9)); at(Z.nocabe2, a => sonSobreNC(a, 1)); at(Z.dobla, a => pliegueMN(a, .9)); S(Z.lina, 3, .3, (a, k) => mbox([79, 83, 86][k], a, .3));
  /* DOS CINTAS: A.L.M.A. Ramiro teclea con el pico: «Rosa:»… una duda… «Cuac.» ¡Ding! Otra hoja: lo mismo, de carrerilla; ¡ding!; la saca, la arruga y la tira. La puerta: Rosa,
     con dos compases de su vals. «...Cuac.» Le endereza el sombrero: CUATRO NOTAS DEL TEMA DE LOS DOS (mi · sol sostenido · la · si…), y se corta */
  teclea(A.hoja1, A.texto, .95); at(A.dings[0], a => { sonDingNC(a, .9); sonRetornoNC(a + .16, .5, .22); }); at(A.otraHoja, a => sonHojaNC(a, .7)); teclea(A.hoja2, A.texto, .85, 20); at(A.dings[1], a => sonDingNC(a, .8));
  at(A.saca, a => sonHojaNC(a, .8, true)); at(A.bola, a => sonArrugaNC(a, .9, .42)); at(A.tira, a => sonBolaNC(a, .8, .4));
  at(A.puerta, a => { creak(a, .5); thump(a + .5, .12, 130); }); pasos(A.puerta + .7, 3, .25, .3, 800); temaRosaTP(E, A.temaRosa, A.temaRosa + 2 * 3 * RO_Q - .05, { v: .22 });
  at(A.cuac, a => quack(a, .6, 290)); at(A.sombrero, a => cloth(a, .2, .5)); valsNC(E, A.sombrero, { n: 2, corta: 1.9, v: .3 }); pasos(A.seVa, 4, .22, .3, 800);
  /* EL REGISTRO: el estanque: pájaros, agua. «...Cuac.»; los patos contestan y se van. Tac, tac, tac, tac: la Copia y su tema. Su letrero. Dúplex: un compás de vals por cada cara.
     LA BARRA, despacio… y EL REGISTRO: un «chuc» por ficha Y NADA DEBAJO. En «La quiero mucho», un pitido de alarma pequeño; Ramiro intenta taparla con el sombrero. LA CUENTA: tres
     redobles de contador y, en la última fila, un clic y un «bip», solo: DE TÚ: 0 */
  pajaros(NCEST.A + .5, G.scan[0], .5, 3.4); pajaros(NCEST.r7E + .5, NCEST.END, .4, 4); at(G.cuac, a => quack(a, .6, 290)); at(G.patos, a => { sonPatosCV(a, .5, 3); for (let k = 0; k < 4; k++) splash(a + .5 + k * .32, .25 - .04 * k); });
  tacs(G.tacs, .45); temaCopiaSV(E, G.tema, G.tema + 2 * bar - .02, { forma: [0, 1], una: true, v: .26 }); pips(G.letrero, 10, .5);
  valsDuplex(E, NCEST.nosabe - .1, NCEST.nosabe - .1 + vbar - .05, .4); valsDuplexMenorSV(E, NCEST.yasondos - .1, NCEST.yasondos - .1 + vbar - .05, .5);
  at(G.scan[0], a => escanerTN(a, .8, G.scan[1] - G.scan[0])); G.fichas.forEach((t, k) => at(t, a => sonChucNC(a, .9, k))); at(G.alarma, a => sonAlarmaNC(a, .8)); at(G.tapa, a => { whoosh(a, .25, .3, 500, 1500); cloth(a + .1, .2, .6); });
  G.cuenta.forEach((t, k) => at(t, a => k < 3 ? sonContadorNC(a, .5, .8, k) : sonTeclaCopiaNC(a, .9))); at(G.cero, a => sonBipNC(a, .9)); at(G.detu, a => sonPipsCV(a, 14, .5));
  /* QUERER: la plaza a las cinco. Cuatro viñetas, cada una con su motivo mínimo y, cuando la Copia apunta, dos notas que preguntan y un pip: el café (los pasos de Fermín, su
     trino, la taza); el corazón (el lápiz de Valeria y cuatro notas); la chistera (¡toc! contra el dintel; Doña Clemencia se la agacha); el sombrero (los pasos de Rosa, y las
     cuatro notas del tema de los dos, que se cortan). La suma: las cuatro notas a la vez: no coinciden. Y el altavoz: la sintonía, por la bocina */
  pajaros(NCQUE.A + .5, NCQUE.END, .35, 4.5); pasos(Q.cafe, 3, .25, .3, 800); S(Q.cafe + .2, 4, .11, (a, k) => mbox(k % 2 ? 73 : 72, a, .16)); at(Q.cafeDa, a => sonPlatoNC(a, .4)); Q.defs.forEach((t, k) => at(t, a => sonDefNC(a, k, .8)));
  at(Q.corazon[0], a => garabatoMN(a, 9, .5)); S(Q.corazon[0] + .1, 4, .45, (a, k) => mbox([72, 76, 79, 81][k], a, .28)); pasos(NCQUE.puerta + .2, 3, .3, .22, 500);
  at(Q.chistera, a => { thump(a, .12, 200); noiseHit(a, .03, { type: 'bandpass', f: 1500, q: 2, vol: .05 }); tone(420, a, .1, .02, 'triangle', 300); }); at(Q.agacha, a => { cloth(a, .3, .5); tone(520, a + .05, .25, .014, 'sine', 300); });
  pasos(Q.pasosRosa, 5, .22, .28, 850); at(Q.endereza, a => cloth(a, .2, .5)); valsNC(E, Q.endereza, { n: 2, corta: 1.9, v: .3 }); at(Q.suma, a => sonSumaNC(a, .8)); at(Q.altavoz, a => sintoniaNC(a, .9, { megafonia: true }));
  /* LA CARTA: A.L.M.A. al anochecer. La hoja entra; «Rosa:». La Copia dicta y Lina teclea 0,2 s detrás, letra por letra: las tres malas (y, a cada «No», una ráfaga de equis y
     el retorno); LA BARRA, despacio: busca; las cuatro buenas, cada una con su ¡ding! y su retorno; la firma. EL INSERTO: ¡ding!, y la hoja sale de un tirón; la doblan. La
     plaza: corren; un toque del reloj de la torre (menos uno). ¡PAM!: el sello; el buzón se la traga… y dan las ocho, de lejos. Ramiro mira a la Copia: una nota suya, y un pip */
  at(C.hoja, a => sonHojaNC(a, .7)); teclea(C.cabecera, C.textos.cabecera, .75, 40);
  for (const k of ['m1', 'm2', 'm3']) { teclea(C.malas[k], C.textos[k], .7, k.charCodeAt(1) * 7); C.tachones[k].forEach(t => at(t, a => sonTeclaNC(a, k === 'm3' ? 1 : .85, 8))); }
  for (const k of ['c1', 'c2', 'c3', 'c4', 'firma']) teclea(C.carta[k], C.textos[k], .75, k.charCodeAt(1) * 5);
  C.dings.forEach(t => at(t, a => sonDingNC(a, .7))); C.retornos.forEach(t => at(t, a => sonRetornoNC(a, .5, .22))); at(C.barra[0], a => escanerTN(a, .7, C.barra[1] - C.barra[0]));
  at(C.dingCarta, a => sonDingNC(a, 1)); at(C.saca, a => sonHojaNC(a, .9, true)); at(C.dobla, a => pliegueMN(a, .8));
  at(C.corren, a => sonCarreraNC(a, C.llegan - C.corren, .9, 3, 2)); at(C.campana, a => sonCampanaCV(a, .5)); at(C.pam, a => sonSelloNC(a, 1)); at(C.buzon, a => sonBuzonNC(a, 1));
  C.ocho.forEach((t, k) => at(t, a => sonCampanaCV(a, .3 - .025 * k))); at(C.idea, a => { notaCopiaSV(50, a, .4, .22, { f: 800 }); sonPipNC(a + .5, .8); });
  /* LA CENA: EL MAR (una ola cada 5–6 s: suenan todas por su bus, y lugarNC decide cuánto) y nada de música. Rosa llega (la tarima) y se sienta. EL APUNTADOR: un pip cuando
     se enciende la rendija y otro cada vez que la Copia apunta; su frase, bajito. El mantel: un roce de tela, largo. Tac, tac: la Copia sale. El tercer plato */
  Y.mar.forEach((t, k) => { const grande = t === Y.ola, su = grande ? 1.3 : 1.4; at(t - su, a => sonOlaNC(a, grande ? 1.5 : 1.1 + .6 * hsh(k, 13), { sube: su, baja: grande ? 3 : 2.2 + .6 * hsh(k, 15) })); });
  S(N.pasosRosa, 4, .3, (a, k) => { stepTap(a, .22, 520); thump(a, .04, 150 - 6 * k); }); at(N.sienta, a => { creak(a, .3); cloth(a + .15, .3, .4); });
  at(N.rendija, a => sonPipNC(a, .6, 1175)); N.apunta.forEach(t => at(t, a => sonPipNC(a, .8))); at(N.mantel[0], a => cloth(a, N.mantel[1] - N.mantel[0], .7)); tacs(N.tacs, .4, .3);
  at(N.plato, a => { sonPlatoNC(a, .8); sonPlatoNC(a + .4, .3); });
  for (const [a0, b0] of [[NCCEN.terraza + 1, NCCEN.apunta], [NCCEN.buenas, NCCEN.plato], [NCRAD.paraLina, R.silencio - 1]]) for (let t = a0, k = 0; t < b0; k++) { const tt = t, f = 2600 + 1500 * hsh(k, a0); at(tt, a => tone(f, a, .12, .004, 'sine', f * .99)); t += 2.5 + 3.5 * hsh(k, a0 + 1); }   /* cubiertos de las otras mesas */
  /* ESTA VA PARA ROSA: la cabina: la sintonía; cada carta, un sobre, y la voz de Lola ya por el altavoz de la terraza. «Y esta va para Rosa Mijares.»: la terraza entera se vuelve: sillas… y se calla. LA CARTA:
     sola la voz. «¡Oooh!» «Falta una»: el letrero (DE TÚ: 0). Y desde «Llevo desde Reyes…» NO HAY NI UN EVENTO MÁS que las olas, muy bajas: ni la barra que se apaga, ni el tac,
     ni el sombrero. «Rosa.» «...Te quiero.» UNA OLA. Y EL VALS: la pregunta (seis compases, que se quedan colgando) bajo «...Has tardado, Ramiro» y «...Cuac»; el letrero de la
     Copia se escribe sobre la última nota, y ¿REGISTRAR? parpadea sobre nada (y sobre «No lo ha repetido.»); N, O: y el vals contesta (un pelo más deprisa: 0,47 s el tiempo) y llega a casa bajo
     «Hay cosas que no se copian». Lola, que no se ha enterado: su sintonía */
  at(R.sintonia, a => sintoniaNC(a, 1)); R.sobres.forEach(t => at(t, a => paperFlip(a, .6))); at(R.silencio, a => sonSillasNC(a, .6)); at(R.ooh, a => sonOohCV(a, .9, 1.1)); at(R.falta, a => sonPipsCV(a, 8, .4));
  valsNC(E, R.vals, { n: 6, v: .34, bajoVoz: .6 }); at(R.cuac, a => quack(a, .45, 290)); pips(R.registra, [11, 16, 13, 12], .45); R.noTeclas.forEach(t => at(t, a => sonTeclaCopiaNC(a, 1)));
  valsNC(E, R.vals2, { de: 6, n: 5, q: R.vals2Tiempo, v: .34, bajoVoz: .6 }); at(R.valsFin, a => { for (const [k, n] of [64, 68, 71, 76].entries()) mbox(n, a + .05 + k * .07, .1); }); at(R.sintoniaFin, a => sintoniaNC(a, .8));
  /* CONTIGO: la parada, de noche: grillos y el siete al ralentí. La barra, una vez, despacio. Dos teclas que borran y una que escribe: QUIERO. «...Quiero.»: un acorde pequeño de
     re mayor. Tac, tac, tac: sube, con su tema (dos compases); la puerta; el siete se va. Los dos solos: nada. «...Contigo.»: el vals, corto: cuatro notas… y a casa */
  for (let t = NCPAR.A + .4, k = 0; t < NCPAR.END - .5; k++) { const tt = t, f = 4100 + hsh(k, 3) * 500; if (tt < D.tema - .5 || tt > D.sale + 3) at(tt, a => { for (let j = 0; j < 3; j++) tone(f, a + j * .055, .03, .006, 'sine'); }); t += .7 + 1.1 * hsh(k, 5); }
  at(D.motor, a => sonBusCV(a, D.sale + 4.5 - D.motor, .3, { sale: D.sale - D.motor })); at(D.scan[0], a => escanerTN(a, .6, D.scan[1] - D.scan[0]));
  D.conjuga.forEach((t, k) => at(t, a => sonTeclaCopiaNC(a, 1, k < 2))); at(D.acorde, a => { pad([50, 57, 62, 66], a, 2.4, .35); mbox(78, a, .2); mbox(74, a + .02, .15); mbox(69, a + .04, .12); });
  tacs(D.tacs, .5, .25); temaCopiaSV(E, D.tema, D.tema + 2 * bar - .02, { forma: [0, 1], una: true, v: .28 }); at(D.puerta, a => puertaBusJ(a, .7));
  valsNC(E, D.contigo, { n: 2, q: .46, corta: 1.5, v: .4 }); at(D.contigoFin, a => { mbox(88, a, .32); pizzMN(40, a, .24, .9); for (const [k, n] of [68, 71, 76].entries()) mbox(n, a + .06 + k * .06, .09); pad([52, 56, 59], a, 2, .2); }); at(D.endereza, a => cloth(a, .2, .4));
  /* NO CONSTA: la planta 100: el hilo musical gris, bajísimo. Ding-dong y el parte. El cursor: cuatro pips. Con la esquina, endereza el clavel: TAC. «QUERER: CONSTA»: sus tres
     notas, que ahora coinciden. Y el hilo musical SE CORTA EN SECO en el uno de un compás */
  hiloMusicalMN(E, X.hilo[0], X.hilo[1], { v: .11 }); at(X.ding, a => dingMN(a, .7)); X.cursorPips.forEach(t => at(t, a => sonPipNC(a, .5, 1175)));
  at(X.endereza, a => tacSV(a, .5, 0, .5)); at(X.consta, a => sonConstaNC(a, .5)); at(X.corte, a => click(a, 1.2));
  /* CARTEL: «RAMIRO LAGOS VOLVERÁ» en las corcheas del vals, alegre (la barra espaciadora cae en los unos); ¡ding!; «(de tú)»; y el golpe: mi mayor y la campanilla */
  valsNC(E, F.tema, { q: .3, n: 6, v: .5, alegre: true }); teclea(F.teclas, F.texto, .6, 60); at(F.ding, a => sonDingNC(a, .8)); at(F.retorno, a => sonRetornoNC(a, .45, .28)); teclea(F.teclas2, F.texto2, .55, 90);
  at(F.compases[6], a => { mbox(88, a, .4); lead(76, a, .25, .15, 'pulse12'); pizzMN(47, a, .28, .5); nkick(a, .18); }); S(F.compases[6] + .3, 2, .3, (a, k) => { for (const m of [63, 69]) mbox(m, a, .085); tamb(a, .25); mbox([83, 87][k], a, .28); });
  at(F.golpe, a => { sonDingNC(a, .9); pizzMN(40, a, .4, 1.2); nkick(a, .3); for (const [k, n] of [64, 68, 71, 76, 80, 88].entries()) mbox(n, a + k * .035, k === 5 ? .4 : .16); pad([52, 56, 59, 64], a, 2.4, .3); });
  return E; }
function filmAudioInitNC() { AU.vol = 3.8; const ac = AU.ac; MAR_NC.bus = null; MAR_NC.de = null; MAR_NC.g = null;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7); auBed('gente', AU.brown, 'bandpass', 700, .9);
  auBed('hojas', AU.white, 'bandpass', 3200, .6); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('mar', AU.brown, 'lowpass', 420, .5);
  /* un lecho con altura: el zumbido de los fluorescentes de Rejilla (muy bajo: un lecho tonal es una nota) */
  const g = ac.createGain(), lp = ac.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = 2000; lp.connect(g); g.connect(AU.amb);
  for (const [f, k] of [[100, 1], [200, .5], [300, .2], [50, .5]]) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f; og.gain.value = k; o.connect(og); og.connect(lp); o.start(0); } AU.bedL.zumbido = { g, fl: lp }; }
/* dónde estamos (decide los lechos y cuánto se oye el mar): cien (la planta 100) · calleRejilla · titulos · plaza (por la mañana) · cabina (Lola, de día) · alma · estanque ·
   archivo (EL REGISTRO: nada debajo) · tarde (la plaza a las cinco) · almaTarde · anochece (la plaza: corren) · terraza · mesa (el apuntador: el plano corto) · radio (la cabina,
   de noche: sin mar) · escucha (la terraza oye la radio) · carta (Lola lee la de Ramiro: sola la voz) · sobremesa · calla (de «Llevo desde Reyes…» a la ola: solo el mar, muy
   bajo) · ola · vals · parada · rejilla · corte (tras el corte en seco) · cartel · fin */
function lugarNC(t) { const Y = SON_NC, Ls = [[NCPRO.bus, 'cien'], [NCPRO.END, 'calleRejilla'], [NCTTL.END, 'titulos'], [NCPLZ.holi - .3, 'plaza'], [NCPLZ.cierra + 1.28, 'cabina'], [NCPLZ.END, 'plaza'], [NCALM.END, 'alma'],
    [Y.NCEST.scan[0], 'estanque'], [NCEST.r7E + .2, 'archivo'], [NCEST.END, 'estanque'], [NCQUE.END, 'tarde'], [NCCAR.corren, 'almaTarde'], [NCCAR.END, 'anochece'],
    [NCCEN.apunta, 'terraza'], [NCCEN.mantel, 'mesa'], [NCCEN.END, 'terraza'], [NCRAD.paraLina - .2, 'radio'], [Y.NCRAD.silencio + .5, 'escucha'], [NCRAD.ooh, 'carta'], [Y.NCRAD.calla[0], 'sobremesa'], [Y.NCRAD.calla[1], 'calla'],
    [Y.NCRAD.vals, 'ola'], [NCRAD.oyentes - .2, 'vals'], [NCRAD.END, 'radio'], [NCPAR.END, 'parada'], [Y.NCEPI.corte, 'rejilla'], [NCEPI.END, 'corte'], [NCFIN.END, 'cartel']];
  for (const [b, n] of Ls) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo; en los silencios del guion se van casi del todo, y deprisa */
const AMB_NC = { room: { cien: .007, rejilla: .008, alma: .009, almaTarde: .009, cabina: .006, radio: .006 }, zumbido: { cien: .0022, rejilla: .0026 }, calle: { calleRejilla: .014, plaza: .003, tarde: .003, anochece: .004, parada: .006 },
  viento: { cien: .002, calleRejilla: .004, plaza: .003, estanque: .003, tarde: .003, anochece: .003, terraza: .002, mesa: .0015, escucha: .0015, sobremesa: .0015, ola: .002, vals: .0015, parada: .003 },
  gente: { plaza: .011, cabina: .003, tarde: .009, anochece: .006, terraza: .004, mesa: .002, escucha: .002, sobremesa: .0015, vals: .0015 }, hojas: { estanque: .003, parada: .001 }, agua: { plaza: .002, tarde: .002, estanque: .008 },
  mar: { terraza: .0035, mesa: .003, escucha: .0025, carta: .0008, sobremesa: .0025, calla: .004, ola: .004, vals: .0025 } };
const CORTES_NC = [NCTTL.END, NCPLZ.holi - .3, NCPLZ.cierra + 1.28, NCPLZ.END, NCALM.END, SON_NC.NCEST.scan[0], NCEST.r7E + .2, NCEST.END, NCQUE.END, NCCAR.corren, NCCAR.END, NCCEN.END, NCRAD.paraLina - .2, NCRAD.oyentes - .2, NCRAD.END, NCPAR.END, SON_NC.NCEPI.corte, NCEPI.END];
function filmBedsNC(t, n) { const P = lugarNC(t), L = LUG_NC[P] || LUG_NC.fin, corte = CORTES_NC.some(x => Math.abs(t - x) < .7), tc = corte ? .05 : .35;
  bedSet('hiss', L.calla ? .0005 : .0022, n, tc); for (const k in AMB_NC) bedSet(k, AMB_NC[k][P] ?? 0, n, tc);
  MAR_NC.lug = P; marBusNC(); MAR_NC.g.gain.setTargetAtTime(L.mar ?? 0, n, corte ? .08 : .5); }
