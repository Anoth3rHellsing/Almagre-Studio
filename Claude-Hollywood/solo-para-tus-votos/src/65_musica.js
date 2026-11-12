/* =====================================================================
   SOLO PARA TUS VOTOS · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · el tema de la Copia (temaCopiaSV): re menor, 4/4, ♩ = 100 (la negra, 0,6 s, es también el paso de la Copia: un «tac» por tiempo).
     El pulso de chapa del tejado (chapaMN) puesto en compás (la chapa en el uno, un golpe sordo en el tres) sobre su pedal de sierra, y
     encima el tema de espías de Ramiro (RRIFF, de «Licencia para graznar») FOTOCOPIADO: las mismas notas en el mismo sitio, pero un tono
     y una octava abajo, en onda cuadrada (con su «doble imagen»: la misma onda 27 ms después y un pelo baja, y el zumbido de la red
     dentro, como el «cuec»), todas igual de largas, sin trémolo, sin muelle y sin swing. El bajo no camina: desfila. La copiadora que
     la imprimió (chucJ) hace de caja;
   · la marcha de la campaña (marchaCampSV): fa mayor, ♩ = 130, ocho compases; la percusión es una máquina de escribir (teclas, la barra
     espaciadora en el dos y el cuatro, la campanilla del carro y el retorno cada dos compases), bajo de triángulo y un mirlitón;
   · el vals de Dúplex por la cara de atrás (valsDuplexMenorSV): el mismo vals, una octava abajo, con el mi bemol y sin clavecín;
   · las cuatro notas de Blas (temaBlasSV): fa · la · sol · ¿do?: primas del motivo de Lina (fa · la · do…), se quedan en la dominante,
     como una pregunta. La quinta nota (fa: a casa) solo suena cuando se pone nombre;
   · el recuento (recuentoSV): cada voto es un ¡CLAC! (la caja), cada vez más juntos; dos notas, una por columna (caja de música para
     «en blanco», cuadrada para la Copia), que suben a la par y acaban al unísono: empate;
   · foley: el «tac» (y el «ñic») de la cartulina plastificada, el ¡PLAF!, la plastificadora, el fogonazo y la estática, la visión de
     copia, el arco que deniega, el sello COMPULSADA, gotas y agua sobre plástico, aplausos de cartón, el ascensor, la firma, la tiza…
   Las marcas son las de src/07_dialogos.js; los instantes exactos de cada sonido están en SON_SV (léela con guarda:
   `typeof SON_SV !== 'undefined'`). Volumen: de −14 a −16 LUFS por capítulo; el tejado, la víspera y el epílogo, más bajos (−16,5 a −17,5).
   AU.vol va a 3,8 (no a 2,9): es un episodio de mucha voz baja y sin hilo musical casi hasta el final, y con 2,9 los capítulos hablados se quedaban en −17.
   El compresor del motor lo iguala casi todo por arriba: lo que tiene que sonar pequeño se escribe con v muy por debajo.
   Silencios del guion (callan también los lechos: lugarSV devuelve 'calla'): de SVCAN.tac a SVCAN.presentado (solo los «tac» y el pulso
   de la Copia), el silencio tras la pregunta de Blas (SVDEB.silencio), SVDEB.duda, de SVDIA.ultimo al último ¡CLAC!, y de SVREC.queda
   a SVREC.vitores (ahí solo el redoble de «saca»).
   ===================================================================== */
/* ---------- instrumentos ---------- */
/* una nota fotocopiada: onda cuadrada, plana de principio a fin (ni ataque ni caída: todas iguales), con su doble imagen y los 50 Hz
   de la red dentro. o = {f (filtro: 1500), dest} */
function notaCopiaSV(n, at, dur, v = 1, o = {}) { const ac = AU.ac, f = NT(n), lp = ac.createBiquadFilter(), am = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(), d = Math.max(.06, dur), pk = .075 * v, fin = at + d + .09;
  lp.type = 'lowpass'; lp.frequency.value = o.f ?? 2000; lp.Q.value = .7; am.gain.value = .8; l.type = 'square'; l.frequency.value = 50; lg.gain.value = .2; l.connect(lg); lg.connect(am.gain);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .004); g.gain.setValueAtTime(pk, at + d); g.gain.linearRampToValueAtTime(0, at + d + .012);
  for (const [dt, c, k] of [[0, 0, 1], [.027, -9, .45]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = 'square'; os.frequency.value = f; os.detune.value = c; og.gain.value = k; os.connect(og); og.connect(lp); os.start(at + dt); os.stop(fin); }
  lp.connect(am); am.connect(g); g.connect(o.dest || AU.bM); l.start(at); l.stop(fin); }
/* el pedal de la Copia sin crecer (pedalCopiaMN crece hasta el final y se corta; este entra, se queda y se va): tres sierras en re grave */
function pedalSV(at, dur, v = 1, rel = .5) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), atk = Math.min(1.2, dur * .3), r = Math.min(rel, dur * .4); lp.type = 'lowpass'; lp.Q.value = 1.2; lp.frequency.setValueAtTime(150, at); lp.frequency.linearRampToValueAtTime(250, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.075 * v, at + atk); g.gain.setValueAtTime(.075 * v, at + dur - r); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(AU.bM);
  for (const f of [36.71, 36.95, 73.6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(lp); o.start(at); o.stop(at + dur + .05); } }
/* un tono plano (un zumbador): sin la caída de `tone` */
function planoSV(f, at, dur, vol, type = 'square', dest) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(); oscW(o, type); o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .006); g.gain.setValueAtTime(vol, at + dur); g.gain.linearRampToValueAtTime(0, at + dur + .02);
  o.connect(g); g.connect(dest || AU.bS); o.start(at); o.stop(at + dur + .06); return o; }
/* el mirlitón de la campaña: un pulso estrecho por un filtro de nariz, que llega a cada nota desde un pelo más abajo */
function nasalSV(n, at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), bp = ac.createBiquadFilter(), g = ac.createGain(), d = Math.max(.07, dur), pk = .075 * v, f = NT(n);
  oscW(o, 'pulse12'); o.frequency.setValueAtTime(f * .965, at); o.frequency.exponentialRampToValueAtTime(f, at + .035); bp.type = 'bandpass'; bp.frequency.value = 1250; bp.Q.value = 1.5;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .012); g.gain.setValueAtTime(pk, at + d * .8); g.gain.linearRampToValueAtTime(0, at + d); o.connect(bp); bp.connect(g); g.connect(AU.bM); o.start(at); o.stop(at + d + .03); }
/* la máquina de escribir: una tecla, la barra espaciadora, la campanilla del carro y el retorno */
function teclaSV(at, v = 1, k = 0) { noiseHit(at, .012, { type: 'bandpass', f: 2900 + (k % 3) * 350, q: 4, vol: .085 * v, dest: AU.bM }); tone(1250 - (k % 2) * 180, at, .018, .022 * v, 'square', 700, AU.bM, .001); noiseHit(at + .004, .03, { type: 'lowpass', f: 700, vol: .05 * v, brown: true, dest: AU.bM }); }
function espacioSV(at, v = 1) { noiseHit(at, .05, { type: 'lowpass', f: 1000, vol: .12 * v, dest: AU.bM }); tone(175, at, .07, .08 * v, 'sine', 110, AU.bM); noiseHit(at + .01, .02, { type: 'bandpass', f: 2100, q: 3, vol: .04 * v, dest: AU.bM }); }
function campanillaSV(at, v = 1) { tone(2793, at, .7, .035 * v, 'sine', 2780, AU.bM, .002); tone(2793 * 2.7, at, .3, .009 * v, 'sine', null, AU.bM, .002); noiseHit(at, .006, { type: 'highpass', f: 6000, vol: .03 * v, dest: AU.bM }); }
function retornoSV(at, v = 1) { noiseHit(at, .2, { type: 'bandpass', f: 1300, f2: 3200, q: 3, vol: .075 * v, atk: .04, dest: AU.bM }); for (let k = 0; k < 6; k++) noiseHit(at + k * .03, .01, { type: 'bandpass', f: 3600, q: 6, vol: .03 * v, dest: AU.bM });
  tone(140, at + .21, .08, .08 * v, 'sine', 90, AU.bM); noiseHit(at + .21, .03, { type: 'bandpass', f: 1100, q: 2, vol: .08 * v, dest: AU.bM }); }
/* ---------- el tema de la Copia ---------- */
const TEMACOP_SV = { q: .6, tr: -14, bajo: [38, 38, 36, 34] };   /* la negra · la fotocopia baja un tono y una octava (de mi menor a re menor) · re · re · do · si♭ (el mi · mi · re · do de Ramiro) */
/* o.v · o.vel · o.sinTema (solo el pulso: la chapa en el uno, el golpe sordo en el tres y el pedal) · o.temaDesde (el compás desde el que entra
   el tema: antes, solo el pulso) · o.forma (qué compases del tema, de 0 a 3) · o.una (la forma una sola vez) · o.lleno (el bajo doblado, un
   órgano de quintas y, muy por debajo, el tema también en su octava de siempre, como si el original se transparentase: los títulos) · o.corta (el pedal crece hasta b y se corta en seco, como en el
   tejado) · o.pedal (false: sin pedal) */
function temaCopiaSV(E, a, b, o = {}) { const T = TEMACOP_SV, v = o.v ?? 1, q = T.q / (o.vel ?? 1), e8 = q / 2, F = o.forma || [0, 1, 2, 3], lleno = !!o.lleno, desde = o.sinTema ? Infinity : (o.temaDesde ?? 0);
  if (o.pedal !== false) E.push([a - .2, at => (o.corta ? pedalCopiaMN : pedalSV)(at, b - a + .2, (o.corta ? .8 : .45) * v)]);
  for (let k = 0; ; k++) { const t0 = a + k * q * 4; if (t0 >= b - .05 || (o.una && k >= F.length)) break; const tema = k >= desde, i = F[(k - (tema && desde !== Infinity ? desde : 0)) % F.length], bs = T.bajo[i];
    const put = (d, fn) => { if (t0 + d < b - .01) E.push([t0 + d, fn]); };
    put(0, at => chapaMN(at, (tema ? .36 : .6) * v));                                                                              /* la chapa, en el uno */
    put(q * 2, at => { thump(at, (tema ? .24 : .34) * v, 58); noiseHit(at, .07, { type: 'bandpass', f: 520, q: 1, vol: .06 * v }); });            /* un golpe sordo, en el tres */
    if (!tema) continue;
    for (const c of [1, 3]) put(c * q, at => chucJ(at, .55 * v));                                                                 /* la copiadora hace de caja: dos y cuatro */
    for (let c = 0; c < 4; c++) put(c * q, at => { tri(bs, at, q * .5, .55 * v); if (lleno) tri(bs + 12, at, q * .5, .3 * v); });   /* el bajo no camina: desfila */
    if (lleno) put(0, at => cuerdasMN([bs + 12, bs + 19, bs + 24], at, q * 4 - .1, .6 * v, { atk: .04, rel: .1, f: 700 }));
    for (const [s, n] of RRIFF) { if (Math.floor(s / 8) !== i) continue;                                                           /* el tema de Ramiro, nota por nota, todas iguales */
      put((s % 8) * e8, at => { notaCopiaSV(n + T.tr, at, e8 * .82, v); if (lleno) notaCopiaSV(n + T.tr + 12, at, e8 * .82, .28 * v, { f: 2600 }); }); } } }
/* ---------- la marcha de la campaña ---------- */
const CAMP_SV = { q: .46,
  /* por compás: [bajo, acorde] · fa · fa · do7 · fa · si♭ · fa · do7 · fa */
  arm: [[41, [65, 69, 72]], [41, [65, 69, 72]], [36, [64, 70, 72]], [41, [65, 69, 72]], [46, [65, 70, 74]], [41, [65, 69, 72]], [36, [64, 70, 72]], [41, [65, 69, 72]]],
  /* [corchea dentro de los ocho compases (8 por compás), nota, corcheas] */
  mel: [[0, 72, 1], [1, 72, 1], [2, 77, 2], [4, 81, 2], [6, 77, 2], [8, 81, 1], [9, 79, 1], [10, 77, 2], [12, 72, 2], [14, 72, 2],
    [16, 76, 1], [17, 76, 1], [18, 79, 2], [20, 82, 2], [22, 79, 2], [24, 81, 1], [25, 82, 1], [26, 81, 1], [27, 79, 1], [28, 77, 4],
    [32, 82, 3], [35, 82, 1], [36, 86, 2], [38, 82, 2], [40, 81, 3], [43, 81, 1], [44, 84, 2], [46, 81, 2],
    [48, 79, 1], [49, 81, 1], [50, 82, 1], [51, 84, 1], [52, 86, 1], [53, 84, 1], [54, 82, 1], [55, 79, 1], [56, 77, 2], [58, 72, 2], [60, 77, 4]],
  teclas: [0, 2, 3, 4, 6, 8, 10, 11, 12, 14] };   /* las semicorcheas (16 por compás) en que cae una tecla */
/* o.v · o.vel · o.c0 (compás por el que empieza) · o.esqueleto (solo el bajo, la barra espaciadora y cuatro teclas: con la Copia delante)
   · o.contenida (la melodía, a media voz, y sin acordes: el día de votar) · o.mel (false: sin melodía) */
function marchaCampSV(E, a, b, o = {}) { const T = CAMP_SV, v = o.v ?? 1, q = T.q / (o.vel ?? 1), e8 = q / 2, s16 = q / 4, esq = !!o.esqueleto, c0 = o.c0 ?? 0;
  for (let k = 0; ; k++) { const t0 = a + k * q * 4; if (t0 >= b - .05) break; const i = (k + c0) % 8, [bs, ch] = T.arm[i]; const put = (d, fn) => { if (t0 + d < b - .01) E.push([t0 + d, fn]); };
    for (let c = 0; c < 4; c++) { if (c % 2 === 0) put(c * q, at => tri(c ? bs + 7 : bs, at, q * .7, (esq ? .55 : .85) * v));                 /* um… */
      else { put(c * q, at => espacioSV(at, (esq ? .6 : 1) * v)); if (!esq && !o.contenida) put(c * q, at => { for (const n of ch) lead(n, at, q * .32, .1 * v, 'square'); }); } }   /* …pa */
    for (const s of T.teclas) if (!esq || s === 0 || s === 6 || s === 8 || s === 11) put(s * s16, at => teclaSV(at, (s % 4 === 0 ? 1 : .7) * v, s));
    if (i % 2 === 1 && !esq) { put(3 * q, at => campanillaSV(at, v)); put(3.5 * q, at => retornoSV(at, .9 * v)); }                              /* ¡tin! y el carro vuelve */
    if (!esq && o.mel !== false) for (const [s, n, d] of T.mel) { if (Math.floor(s / 8) !== i) continue; put((s % 8) * e8, at => nasalSV(n, at, d * e8 * .88, (o.contenida ? .55 : 1) * v)); } } }
/* ---------- Dúplex por detrás y Tarifa sin aire ---------- */
/* el vals de Madame Dúplex (valsDuplex), oscuro: una octava abajo, el mi vuelto mi bemol (y mi bemol mayor donde había sol menor), sin clavecín ni «chuc»: un órgano bajo */
function valsDuplexMenorSV(E, a, b, v = 1) { const q = 60 / DUPLEX_T.bpm, CH = [[38, [50, 53, 57]], [39, [51, 55, 58]], [45, [49, 52, 55]], [38, [50, 53, 57]]], MEL = [[0, 62, 1], [1, 65, 1], [2, 63, 1], [3, 62, 1], [4, 58, 2], [6, 57, 1], [7, 61, 1], [8, 64, 1], [9, 62, 3]];
  for (let bar = 0; ; bar++) { const t0 = a + bar * q * 3; if (t0 >= b - .05) break; const [root, ch] = CH[bar % 4], len = Math.min(q * 3, b - t0);
    E.push([t0, at => { tri(root - 12, at, len * .95, .5 * v); tri(root, at, len * .5, .25 * v); thump(at, .08 * v, 80); pad(ch, at, len, .3 * v, 'sawtooth'); }]);
    for (let k = 1; k < 3; k++) { const at0 = t0 + k * q; if (at0 < b - .01) E.push([at0, at => { for (const n of ch) lead(n, at, q * .28, .07 * v, 'square'); }]); }
    for (const [s, n, d] of MEL) { if (Math.floor(s / 3) !== bar % 4) continue; const at0 = t0 + (s % 3) * q; if (at0 >= b - .01) continue; const dd = Math.min(d * q * .95, b - at0);
      E.push([at0, at => { lead(n, at, dd, .15 * v, 'square'); lead(n - 12, at, dd, .08 * v, 'sawtooth'); }]); } } }
/* el ragtime de Tarifa, que se desinfla: un compás como siempre y, en el segundo, cada nota llega más tarde, más baja y más floja */
function ragDesinflaSV(E, a, v = 1) { const e8 = 60 / 132 / 2; ragtime(E, a, a + e8 * 8 - .02, v, 132); let t = a + e8 * 8;
  [79, 81, 79, 76, 74, 72, 67, 60].forEach((n, k) => { const tt = t, w = v * (1 - k * .1); E.push([tt, at => { piano(n - k * .45, at, .7 * w); if (k % 2 === 0) piano(36 - k * .45, at, .6 * w); }]); t += e8 * (1 + .25 * k); });
  E.push([t, at => { noiseHit(at, .7, { type: 'bandpass', f: 1100, f2: 280, q: 1.5, vol: .05 * v, atk: .05 }); tone(175, at, .7, .03 * v, 'triangle', 82); }]); }
/* una moneda en un platillo: canta, bota dos veces y se queda */
function monedaSV(at, v = 1) { for (const [d, w] of [[0, 1], [.085, .5], [.14, .28]]) { noiseHit(at + d, .006, { type: 'highpass', f: 6000, vol: .05 * v * w }); for (const [f, a, l] of [[2417, .034, .5], [3893, .02, .32], [5407, .01, .2]]) tone(f, at + d, l * (.5 + .5 * w), a * v * w, 'sine', f * .997); } }
/* ---------- las cuatro notas de Blas ---------- */
const BLAS_SV = { e8: .36, mel: [77, 81, 79, 84] };   /* fa · la · sol · ¿do? */
/* cuatro notas que preguntan (se quedan en el do, sobre un acorde que no decide). o.v · o.vel · o.silba (silbadas, en vez de la caja de música)
   · o.pad (false: sin el acorde colgado) · o.n (solo las n primeras) · o.resuelve (true: la quinta nota, fa, a casa, tres corcheas después del do;
   un número: el segundo exacto en que cae) */
function temaBlasSV(E, a, b, o = {}) { const v = o.v ?? 1, e8 = BLAS_SV.e8 / (o.vel ?? 1), voz = (n, at, dur, w) => o.silba ? silbaMN(n + 12, at, dur, .55 * w) : mbox(n, at, .8 * w);
  BLAS_SV.mel.slice(0, o.n ?? 4).forEach((n, k) => { const t = a + k * e8; if (t < b - .01) E.push([t, at => { voz(n, at, k === 3 ? e8 * 3 : e8 * .92, v * (k === 3 ? 1 : .85));
    if (k === 0 && !o.silba) mbox(n - 12, at + .012, .22 * v); if (k === 3 && o.pad !== false) pad([60, 65, 70], at, e8 * 6, .5 * v); }]); });
  if (o.resuelve) { const t5 = typeof o.resuelve === 'number' ? o.resuelve : a + 6 * e8; if (t5 < b - .01) E.push([t5, at => { voz(77, at, e8 * 4, v); if (!o.silba) { mbox(65, at + .012, .4 * v); mbox(89, at + e8, .3 * v); } pad([53, 57, 60, 65], at, 3.2, .7 * v); }]); } }
/* ---------- foley ---------- */
/* «ñic»: el plástico, que se queja al doblarse lo poco que se dobla */
function nicSV(at, v = 1, p = 1) { tone(1650 * p, at, .075, .034 * v, 'triangle', 2500 * p, AU.bS, .012); noiseHit(at, .07, { type: 'bandpass', f: 3100 * p, f2: 4300 * p, q: 9, vol: .05 * v, atk: .015 }); }
/* «tac»: la esquina de la cartulina plastificada contra el suelo: el canto de plástico duro, la cartulina que canta un instante, el suelo, y,
   pegado, el «ñic». k = cuál (los impares, la otra esquina: un pelo más grave); sordo (0…1): sobre moqueta */
function tacSV(at, v = 1, k = 0, sordo = 0) { const p = k % 2 ? .93 : 1, w = v * (1 - .5 * sordo), hi = 1 - .7 * sordo;
  noiseHit(at, .03, { type: 'bandpass', f: 3000 * p, q: 1.4, vol: .36 * w * hi }); noiseHit(at, .01, { type: 'highpass', f: 5000, vol: .12 * w * hi }); tone(1180 * p, at, .04, .085 * w * hi, 'triangle', 860 * p); tone(2360 * p, at, .02, .05 * w * hi, 'triangle', 1900 * p); tone(3300 * p, at, .012, .04 * w * hi, 'square');
  tone(230, at, .04, .04 * w, 'sine', 140); noiseHit(at, .025, { type: 'lowpass', f: 600, vol: .05 * w, brown: true }); nicSV(at + .075, w * hi, p); }
/* ¡PLAF!: la cartulina cae plana sobre una mesa: el aire que aplasta, el plástico, la madera y el tembleque de después */
function plafSV(at, v = 1) { noiseHit(at, .09, { type: 'lowpass', f: 2400, vol: .46 * v }); noiseHit(at, .03, { type: 'bandpass', f: 3400, q: 2, vol: .3 * v }); noiseHit(at, .05, { type: 'bandpass', f: 1300, q: 1.2, vol: .2 * v }); thump(at, .3 * v, 110); tone(240, at, .1, .06 * v, 'triangle', 170);
  for (let k = 0; k < 4; k++) { const a2 = at + .07 + k * .045 * (1 + k * .15), w = v * Math.pow(.6, k); noiseHit(a2, .014, { type: 'bandpass', f: 2700 - k * 150, q: 4, vol: .1 * w }); tone(1100, a2, .02, .03 * w, 'triangle', 850); }
  nicSV(at + .3, .7 * v); }
/* la plastificadora: el motor que sube, el aire caliente, el plástico que crepita, los rodillos que chirrían a cada vuelta y el «clonc» del final */
function bzzPlastSV(at, dur, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(); lp.type = 'lowpass'; lp.frequency.value = 760; lp.Q.value = 2;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.04 * v, at + .3); g.gain.setValueAtTime(.04 * v, at + dur - .3); g.gain.linearRampToValueAtTime(0, at + dur); lp.connect(g); g.connect(AU.bS);
  for (const [m, type] of [[1, 'sawtooth'], [2.01, 'sawtooth'], [3.02, 'square']]) { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(48 * m, at); o.frequency.exponentialRampToValueAtTime(96 * m, at + dur * .3); o.frequency.setValueAtTime(96 * m, at + dur - .35); o.frequency.exponentialRampToValueAtTime(40 * m, at + dur); o.connect(lp); o.start(at); o.stop(at + dur + .05); }
  ruidoMN(at, dur, { type: 'bandpass', f: 1100, f2: 1700, q: .6, vol: .028 * v, atk: .4, rel: .3 });
  for (let k = 0, d = .25; d < dur - .15; k++) { noiseHit(at + d, .012 + .02 * hsh(k, 71), { type: 'highpass', f: 3800 + hsh(k, 73) * 3000, vol: .06 * v * (.4 + .6 * hsh(k, 75)) }); d += .025 + .09 * hsh(k, 77); }
  for (let d = .45, k = 0; d < dur - .2; d += .43, k++) { tone(2050 + 120 * (k % 2), at + d, .16, .02 * v, 'sine', 2500, AU.bS, .03); noiseHit(at + d, .14, { type: 'bandpass', f: 2300, f2: 2900, q: 12, vol: .05 * v, atk: .04 }); }
  thump(at + dur, .4 * v, 130); noiseHit(at + dur, .04, { type: 'bandpass', f: 1500, q: 2, vol: .1 * v }); }
/* estática: chasquidos sueltos sobre un siseo. Crece (el Gran Escáner, que se enciende solo) o, con cae, se apaga (la cola del fogonazo) */
function estaticaSV(at, dur, v = 1, cae = false) { ruidoMN(at, dur, { type: 'highpass', f: 5200, vol: (cae ? .03 : .005) * v, vol2: (cae ? .002 : .022) * v, atk: .02, rel: .1 });
  for (let k = 0, d = 0; d < dur - .03; k++) { const u = d / dur, e = cae ? 1 - u : .25 + .75 * u; if (hsh(k, 81) < .35 + .65 * e) noiseHit(at + d, .008 + .02 * hsh(k, 83), { type: 'bandpass', f: 2500 + hsh(k, 85) * 4500, q: 2 + 6 * hsh(k, 87), vol: .11 * v * e * (.4 + .6 * hsh(k, 89)) });
    d += .02 + .09 * hsh(k, 91); } }
/* el fogonazo: una carga que sube 1,5 s (el destello cae en at + 1,5), el chasquido, el golpe grave y una cola de estática */
function fogonazoSndSV(at, v = 1) { const ac = AU.ac, o = ac.createOscillator(), g = ac.createGain(), c = 1.5, z = at + c;
  o.type = 'sawtooth'; o.frequency.setValueAtTime(55, at); o.frequency.exponentialRampToValueAtTime(260, z - .35); o.frequency.exponentialRampToValueAtTime(2400, z);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.02 * v, at + c * .5); g.gain.linearRampToValueAtTime(.085 * v, z - .02); g.gain.linearRampToValueAtTime(0, z + .01); o.connect(g); g.connect(AU.bS); o.start(at); o.stop(z + .05);
  ruidoMN(at, c, { type: 'bandpass', f: 500, f2: 5200, q: 2.5, vol: .012 * v, vol2: .1 * v, atk: .05, rel: .02 });
  noiseHit(z, .035, { type: 'highpass', f: 4500, vol: .4 * v }); tone(2600, z, .05, .08 * v, 'square', 500);
  tone(62, z + .01, 1.1, .34 * v, 'sine', 31); noiseHit(z + .01, .9, { type: 'lowpass', f: 700, f2: 110, vol: .22 * v, brown: true }); estaticaSV(z + .06, 1.7, .9 * v, true); }
/* la visión de copia: la barra del escáner, los rótulos que se escriben solos (siempre los mismos once pitidos: es una máquina) y el dato fijado. Dura 1,8 s */
function visionSndSV(at, v = 1) { tone(180, at, 1.5, .012 * v, 'sawtooth', 360); noiseHit(at, 1.4, { type: 'bandpass', f: 900, f2: 2600, q: 5, vol: .018 * v, atk: .5 });
  [0, .09, .18, .36, .45, .63, .72, .81, .99, 1.17, 1.26].forEach((d, k) => planoSV([1760, 1568, 2093, 1760, 1397, 2093, 1760, 1568, 1397, 1760, 2093][k], at + d, .04, .016 * v));
  planoSV(1175, at + 1.5, .07, .02 * v); planoSV(1175, at + 1.62, .14, .02 * v); }
/* el arco, que deniega: dos zumbidos graves y feos, el segundo más bajo y más largo */
function pitidoArcoSV(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2200, q: 4, vol: .04 * v }); for (const [d, f, l] of [[0, 196, .2], [.3, 165, .36]]) { planoSV(f, at + d, l, .05 * v); planoSV(f * 1.06, at + d, l, .03 * v); planoSV(f * 2, at + d, l, .01 * v, 'sawtooth'); } }
/* el sello COMPULSADA: un pamMN más grave, sobre plástico, con la chapa de la Copia dentro; y, debajo, un re menor que se vence un tono entero: el momento en que todo se tuerce */
function compulsaSV(at, v = 1) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), d = 3;
  thump(at, .85 * v, 78); noiseHit(at, .05, { type: 'bandpass', f: 1500, q: 1.6, vol: .3 * v }); tone(400, at, .08, .12 * v, 'triangle', 220); noiseHit(at + .012, .11, { type: 'lowpass', f: 420, vol: .2 * v, brown: true });
  noiseHit(at, .014, { type: 'bandpass', f: 2700, q: 3.5, vol: .1 * v }); tone(1180, at, .03, .04 * v, 'triangle', 860); noiseHit(at + .04, .5, { type: 'lowpass', f: 600, f2: 150, vol: .1 * v, brown: true }); chapaMN(at + .01, .5 * v);
  lp.type = 'lowpass'; lp.Q.value = .8; lp.frequency.setValueAtTime(1100, at); lp.frequency.exponentialRampToValueAtTime(260, at + d); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.034 * v, at + .03); g.gain.setTargetAtTime(0, at + .35, .75); lp.connect(g); g.connect(AU.bM);
  for (const [n, k] of [[38, 1], [45, .8], [50, .8], [53, .9], [57, .5]]) for (const c of [-7, 6]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = 'sawtooth'; os.detune.value = c; os.frequency.setValueAtTime(NT(n), at); os.frequency.setValueAtTime(NT(n), at + .25); os.frequency.exponentialRampToValueAtTime(NT(n - 2), at + d);
    og.gain.value = k; os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .1); } }
/* una gota sobre plástico: no moja, suena */
function gotaSV(at, v = 1) { tone(2100, at, .045, .05 * v, 'sine', 1100); tone(760, at + .004, .05, .03 * v, 'triangle', 600); noiseHit(at, .01, { type: 'bandpass', f: 4200, q: 5, vol: .06 * v }); tone(3300, at + .05, .05, .008 * v, 'sine', 3900); }
/* un vaso de agua contra plástico: el «chof», lo que salpica, el agua que resbala y las gotas que acaban en la moqueta */
function aguaSV(at, v = 1) { noiseHit(at, .18, { type: 'bandpass', f: 2600, f2: 1300, q: .8, vol: .4 * v }); noiseHit(at, .05, { type: 'lowpass', f: 900, vol: .3 * v, brown: true }); tone(300, at, .09, .05 * v, 'sine', 160); noiseHit(at, .016, { type: 'bandpass', f: 2700, q: 3.5, vol: .1 * v });
  for (let k = 0; k < 7; k++) noiseHit(at + .03 + k * .028, .1, { type: 'bandpass', f: 1500 + hsh(k, 61) * 2600, q: 2.5, vol: .09 * v * (1 - k * .1) });
  ruidoMN(at + .15, 1.1, { type: 'bandpass', f: 3200, f2: 1800, q: 3, vol: .045 * v, vol2: .006 * v, atk: .05, rel: .3 });
  for (let k = 0; k < 6; k++) { const d = .45 + k * .17 + hsh(k, 63) * .08; gotaSV(at + d, .5 * v * (1 - k * .1)); tone(190, at + d + .13, .05, .03 * v, 'sine', 120); } }
/* aplausos de manos de cartón: golpes blandos y sordos, muchos; entran deprisa y se van apagando uno a uno */
function aplausoSV(at, dur, v = 1) { const env = u => Math.min(1, u / .12) * Math.min(1, (1 - u) / .3);
  for (let k = 0, d = 0; d < dur; k++) { const e = env(d / dur), f = 500 + hsh(k, 41) * 700; noiseHit(at + d, .05 + .03 * hsh(k, 43), { type: 'lowpass', f: f * 2, vol: .15 * v * (.5 + .5 * hsh(k, 45)) * (.25 + .75 * e), brown: true }); noiseHit(at + d, .025, { type: 'bandpass', f, q: 1.5, vol: .09 * v * e });
    if (k % 3 === 0) tone(150 + hsh(k, 47) * 70, at + d, .05, .05 * v * e, 'sine', 90); d += (.5 + hsh(k, 49)) / (5 + 22 * e); } }
function murmulloSV(at, dur, v = 1) { ruidoMN(at, dur, { type: 'bandpass', f: 520, q: .7, vol: .1 * v, brown: true, atk: dur * .3, rel: dur * .4 });
  for (let k = 0; k < dur * 7; k++) { const f = 190 + hsh(k, 51) * 170; tone(f, at + k / 7 + hsh(k, 53) * .08, .11, .024 * v * Math.sin(Math.PI * Math.min(1, k / 7 / dur)), 'triangle', f * (.8 + .35 * hsh(k, 55))); } }
/* el ascensor: las puertas se cierran, el zumbido sube durante dur y, arriba, un «ding» (cae en at + dur) */
function ascensorSV(at, dur, v = 1) { const ac = AU.ac, o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), z = at + dur;
  noiseHit(at, .35, { type: 'bandpass', f: 700, f2: 420, q: 1, vol: .06 * v, atk: .1 }); thump(at + .3, .22 * v, 120);
  o.type = 'sawtooth'; o.frequency.setValueAtTime(52, at + .3); o.frequency.exponentialRampToValueAtTime(124, z); lp.type = 'lowpass'; lp.frequency.value = 480; g.gain.setValueAtTime(0, at + .3); g.gain.linearRampToValueAtTime(.025 * v, at + .55); g.gain.setValueAtTime(.025 * v, z - .15); g.gain.linearRampToValueAtTime(0, z);
  o.connect(lp); lp.connect(g); g.connect(AU.bS); o.start(at + .3); o.stop(z + .05); ruidoMN(at + .3, dur - .3, { type: 'lowpass', f: 300, vol: .02 * v, brown: true, atk: .2, rel: .15 });
  tone(1568, z, 1.3, .04 * v, 'sine'); tone(3136, z, .5, .012 * v, 'sine'); tone(1568, z, .3, .006 * v, 'square'); }
/* un bolígrafo que firma a ritmo de máquina: trazos idénticos, uno cada 0,125 s, sin levantar la punta; y el punto final */
function firmaSndSV(at, dur, v = 1) { const paso = .125, n = Math.max(2, Math.floor(dur / paso)); for (let k = 0; k < n; k++) noiseHit(at + k * paso, .085, { type: 'bandpass', f: k % 2 ? 3300 : 2700, q: 3, vol: (k % 4 === 0 ? .14 : .1) * v, atk: .008 });
  noiseHit(at + n * paso + .06, .012, { type: 'bandpass', f: 2200, q: 4, vol: .12 * v }); tone(260, at + n * paso + .06, .04, .02 * v, 'sine', 180); }
/* un palote de tiza: toca la pizarra y baja */
function tizaSV(at, v = 1) { noiseHit(at, .012, { type: 'bandpass', f: 1800, q: 2, vol: .09 * v }); tone(320, at, .04, .03 * v, 'sine', 200); noiseHit(at + .01, .13, { type: 'bandpass', f: 2900, f2: 3600, q: 2.2, vol: .075 * v, atk: .02 }); tone(3050, at + .03, .09, .006 * v, 'sine', 3400); }
/* una cartulina que sale de la ranura: roza, se suelta y vibra */
function papeletaSndSV(at, v = 1) { noiseHit(at, .3, { type: 'bandpass', f: 1700, f2: 2900, q: 2.2, vol: .07 * v, atk: .1 }); noiseHit(at + .3, .015, { type: 'bandpass', f: 2400, q: 4, vol: .08 * v }); tone(900, at + .3, .04, .02 * v, 'triangle', 700); noiseHit(at + .33, .06, { type: 'highpass', f: 3500, vol: .03 * v }); }
/* el ¡CLAC! de la Copia: el mismo reloj de fichar, una quinta abajo y con la chapa dentro */
function clacGraveSV(at, v = 1) { noiseHit(at, .035, { type: 'bandpass', f: 1500, q: 3, vol: .16 * v }); tone(560, at, .04, .05 * v, 'square', 360);
  thump(at + .05, .75 * v, 70); noiseHit(at + .05, .06, { type: 'bandpass', f: 800, q: 1.5, vol: .18 * v }); tone(131, at + .05, .25, .05 * v, 'triangle', 123); tone(987, at + .1, .3, .018 * v, 'triangle', 790); chapaMN(at + .05, .4 * v); }
/* Severino es un reloj: mientras da fe, se le oye (tic… tac…, uno cada medio segundo) */
function tictacSV(E, a, b, v = 1) { for (let k = 0; a + k * .5 < b - .05; k++) E.push([a + k * .5, at => { planoSV(k % 2 ? 1800 : 2400, at, .018, .022 * v); noiseHit(at, .008, { type: 'bandpass', f: 3200, q: 5, vol: .03 * v }); }]); }
/* la megafonía se enciende: lo contrario de megaOffMN (el clic, el quejido que sube y el soplo del altavoz) */
function megaOnSV(at, v = 1) { noiseHit(at, .02, { type: 'bandpass', f: 2800, q: 4, vol: .14 * v }); thump(at, .2 * v, 170); tone(60, at + .02, .7, .05 * v, 'sawtooth', 520); noiseHit(at + .05, .8, { type: 'bandpass', f: 500, f2: 1800, q: 2, vol: .035 * v, atk: .5 }); planoSV(1300, at + .75, .03, .03 * v); }
/* ---------- el recuento ---------- */
/* n golpes de a a b, cada vez más juntos (el hueco entre dos golpes acaba siendo menos de la mitad que al empezar) */
function votosRecSV(a, b, n) { const L = [a], w = k => 2.2 - 1.2 * k / Math.max(1, n - 2); let s = 0, t = a; for (let k = 0; k < n - 1; k++) s += w(k); for (let k = 0; k < n - 1; k++) { t += w(k) * (b - a) / s; L.push(Math.round(t * 100) / 100); } return L; }
/* cada voto, un ¡CLAC! que hace de caja; los pares son de «en blanco» (caja de música) y los impares de «Ramiro Lagos» (cuadrada): dos notas que suben por
   re menor, la segunda desde más abajo y más deprisa, hasta acabar las dos en el mismo re: empate. Debajo, un pedal que crece y se corta en b. o.pasos · o.v */
function recuentoSV(E, a, b, o = {}) { const n = o.pasos ?? 28, v = o.v ?? 1, L = votosRecSV(a, b - .5, n), SC = [55, 57, 58, 60, 62, 64, 65, 67, 69, 70, 72, 74], m = Math.ceil(n / 2);
  L.forEach((t, k) => { const u = k / Math.max(1, n - 1), i = k >> 1, w = m > 1 ? i / (m - 1) : 1, na = SC[Math.round(lerp(4, 11, w))], nb = SC[Math.round(lerp(0, 11, w))];
    E.push([t, at => { clacMN(at, (.6 + .35 * u) * v); if (k % 2 === 0) { mbox(na, at + .04, (.6 + .3 * u) * v); mbox(na + 12, at + .04, .2 * v); } else notaCopiaSV(nb, at + .04, .14, (.8 + .4 * u) * v); }]); });
  E.push([a, at => { const d = b - a; cuerdasMN([26, 38], at, d, 1.1 * v, { atk: d * .95, rel: .06, f: 420 }); cuerdasMN([86, 87], at, d, .16 * v, { atk: d * .95, rel: .06, f: 2400 }); }]); }
/* ---------- los instantes exactos (para las escenas) ---------- */
/* cuántos «tac» lleva dados la Copia en el segundo t, con decimales (el balanceo hacia el siguiente): vale 1 justo en el primer «tac» de la lista, 2 en el
   segundo… y se queda en L.length. Para copiaSV(…, { fase: faseTacSV(t, SON_SV.tacsCan) }) */
function faseTacSV(t, L) { const q = TEMACOP_SV.q; if (!L || !L.length || t <= L[0] - q) return 0; let k = 0; while (k < L.length && L[k] <= t) k++; if (k >= L.length) return L.length; const prev = k ? L[k - 1] : L[0] - q; return k + clamp((t - prev) / (L[k] - prev)); }
const SON_SV = (() => { const P = SVPRO, C = SVCOP, V = SVVOT, N = SVCAN, M = SVCAM, D = SVDEB, O = SVNOC, I = SVDIA, R = SVREC, F = SVFIR, X = SVFIN, q = TEMACOP_SV.q, bar = q * 4, r2 = x => Math.round(x * 100) / 100;
  const tacs = (t0, n) => Array.from({ length: n }, (_, k) => r2(t0 + k * q)), mas = (t0, L) => L.map(d => r2(t0 + d));
  const ttl = r2(SVTTL.A + .4), car = r2(SVCAR.A + .4), clacsDuplex = mas(I.duplexvota, [.55, 1.55]), clacsCola = []; for (let k = 0; I.cola + .4 + k * CAMP_SV.q * 2 < I.numtresE - .3; k++) clacsCola.push(r2(I.cola + .4 + k * CAMP_SV.q * 2));
  return { tac: q,                                                                                       /* lo que tarda un «tac» de la Copia (0,6 s: una negra de su tema) */
    /* EL TEJADO: la estática por el escáner (de… a…) · fogonazo: el t0 de fogonazoSV (la barra empieza a barrer) · fogBlanco: el blanco total (el chasquido) ·
       chapasPro: los golpes de chapa (el segundo cae en SVPRO.alza) · vision: los pitidos de la visión de copia · cuec · pasosPro: sus pasos hacia la puerta */
    estatica: [r2(P.chispa + .2), r2(P.fogonazo + .1)], fogonazo: r2(P.fogonazo + .1), fogBlanco: r2(P.fogonazo + .45), chapasPro: mas(P.alza, [-bar, 0, bar, 2 * bar]), vision: r2(P.vision + .1), cuec: r2(P.cuec + .3), pasosPro: mas(P.puerta + .4, [0, .45, .9, 1.35, 1.8, 2.25]),
    /* TÍTULOS: la primera nota del tema · el uno de cada compás (cuatro, y el golpe final) · el ¡CLAC! del título (el uno del tercer compás) · el golpe final */
    ttlTema: ttl, ttlCompases: mas(ttl, [0, bar, 2 * bar, 3 * bar, 4 * bar]), ttlClac: r2(ttl + 2 * bar), ttlFin: r2(ttl + 4 * bar),
    /* LA COPISTERÍA: los dos sellos del encargado · la puerta · la visión (SVCOP.mira) · cuec2 · viste: gabardina, fedora y gafas · enciende: el interruptor · lista: el piloto
       verde · sube: se tumba en la bandeja · plast: [entra entre los rodillos, sale] · plastPie: se pone de pie de un golpe (su primer «tac») · brillo · gotas: las tres ·
       tacsCop: se va (cinco «tac») · visionVotar: la visión ante el aviso */
    sellosEnc: mas(C.copisteria, [.8, 2.2]), puerta: r2(C.entra + .2), visionCop: r2(C.mira + .15), cuec2: r2(C.cuec2 + .3), viste: mas(C.viste, [.25, 1.1, 1.9]), enciende: r2(C.enciende + .2), lista: r2(C.plastifica - .25),
    sube: r2(C.plastifica + .25), plast: [r2(C.plastifica + .6), r2(C.sale - .2)], plastPie: r2(C.sale + 1.1), brillo: r2(C.sale + 1.7), gotas: mas(C.agua, [.5, 1.2, 1.9]), tacsCop: tacs(C.tac + .3, 5), visionVotar: r2(C.cartel + .2),
    /* ¿QUÉ ES VOTAR?: los ¡CLAC! sueltos de la cola (ocho antes de que pite el arco y tres después) · el arco pita · cartera: Severino abre la cartera · reglas: el sello de cada regla (justo después de «Uno.», «Dos.», «Tres.») · el «cuac» */
    clacsVot: [r2(V.vestibulo + .5), r2(V.vestibulo + 2.2), r2(V.archivo + 1.1), r2(V.archivoE + .2), r2(V.noconstaE + .2), r2(V.notarioE + .18), r2(V.junta + 2.3), r2(V.junta + 4.6), r2(V.vuelva + 1.1), r2(V.vuelva + 2.9), r2(V.votarE + .2)], arco: r2(V.arco + .3), cartera: r2(V.reglas + .3), reglas: [r2(V.regla1 + .5), r2(V.regla2 + .5), r2(V.regla3 + .55)], cuac: r2(V.cuac + .3),
    /* CANDIDATURAS: pams: ADMITIDA, ADMITIDO, ADMITIDO (en blanco) y COMPULSADA · tacsCan: la Copia cruza el vestíbulo (cinco «tac»; el último, ante el mostrador) · plaf: cae plana
       sobre el mostrador · tacsCot: se pone de pie (el primero) y llega al lado de Ramiro (tres más) · vistos: pico, sombrero, gabardina · coincide · cuacR y cuecC ·
       patada: la pata, arriba (el timbal) · baja: y abajo */
    pams: [r2(N.pam1 + .35), r2(N.pam2 + .35), r2(N.pam3 + .35), r2(N.pam4 + .45)], tacsCan: tacs(N.tac + .15, 5), plaf: r2(N.tiende + .9), tacsCot: tacs(N.coteja2 + .45, 4), vistos: mas(N.coincide, [.39, 1.45, 2.6]), coincide: r2(N.coincide + 3.67),
    cuacR: r2(N.cuacR + .05), cuecC: r2(N.cuecC + .1), patada: r2(N.patada + .3), baja: r2(N.baja + .4),
    /* LA CAMPAÑA: aguaSale: el agua sale del vaso (el t0 de aguaVueloSV) · agua: le da a la Copia, 0,45 s después (el «chof») · brocha: dos brochazos de cola · pega: el folio, a la
       pared · escribeBlas: escribe «NO LO SÉ.» (de… a…) */
    aguaSale: r2(M.vaso + .85), agua: r2(M.vaso + 1.3), brocha: mas(M.alba, [.3, 1.0]), pega: r2(M.alba + 1.6), escribeBlas: [r2(M.noloseE + .1), r2(M.noloseE + 1.3)],
    /* EL DEBATE: los sellos de la planta 30: el primero (sellosG0) y cada cuánto (paso) · paran: se van parando de… a… (ya ninguno) · murmullo: de… a… · notas: las tres
       respuestas de los becarios · ecos: los tres ecos de la Copia · tacDeb: el «tac» de la Copia en su atril · aplauso: de… a… (lo corta Lina) */
    sellosG0: D.debate, paso: .625, paran: [r2(D.vosotros + .4), r2(D.vosotros + 2.8)], murmullo: [r2(D.murmullo + .1), r2(D.vosotros - .1)], notas: [r2(D.cinco + .25), r2(D.planta + .2), r2(D.pregunte + .2)],
    ecos: [r2(D.eco5 + .15), r2(D.ecoplanta + .15), r2(D.ecopregunte + .15)], tacDeb: r2(D.tacdeb + .5), aplauso: [r2(D.aplauso + .1), r2(D.repetido - .15)],
    /* LA VÍSPERA: el «tac» (y la chapa) del reflejo */
    tacNoc: r2(O.reflejo + 1.2),
    /* SE VOTA: clacsDia: todos los ¡CLAC! (doce de la cola, uno cada 0,92 s, y los dos de Dúplex) · clacsDuplex: sus dos votos · tacsDia: los dos «tac» de la Copia · clacCopia: su
       ¡CLAC!, más grave · clacBlas: el último, solo */
    clacsDia: clacsCola.concat(clacsDuplex), clacsDuplex, tacsDia: tacs(I.copiavota + .3, 2), clacCopia: r2(I.copiavota + .3 + 2 * q), clacBlas: r2(I.ultimo + 3.6),
    /* EL RECUENTO: tizas: el palote de Dúplex y el cero de Tarifa · votos: los 28 golpes de la carrera (los pares, «en blanco»; los impares, «Ramiro Lagos») · queda: se calla todo ·
       papeleta: saca la última de la ranura · redoble: de… a… · ultima: el palote del último voto · vitores: de… a… (se apagan con los «tac») · tacsRec: la Copia cruza hasta la pizarra */
    tizas: [r2(R.rduplex + 2.15), r2(R.rtarifa + 1.7)], votos: votosRecSV(r2(R.carrera + .2), r2(R.queda - .6), 28), queda: R.queda, papeleta: r2(R.saca + .25), redoble: [r2(R.saca + .15), r2(R.gana - .2)], ultima: r2(R.gana + 1.5),
    vitores: [r2(R.vitores + .1), r2(R.tacrec + 1.9)], tacsRec: tacs(R.tacrec + .2, 5),
    /* QUIEN FIRMA, MANDA: tacsFir: hasta el ascensor (tres) · ascensor: [las puertas se cierran, el «ding» de arriba] · tacsCien: sobre la moqueta de la planta 100 (tres, sordos) ·
       firma: el boli, de… a… · sellito: «(copia compulsada)» · flop: el tubo empieza a bajar · flopCae: el golpe (¡FLOP!) · circular: el papel · megaOn: el piloto verde ·
       ding: el ding-dong · sellosVuelven: el primer sello de todos a la vez (y luego uno cada `paso`) · escribe: el rotulador en la pegatina, de… a… · blasNota: la quinta nota
       («...Blas») · doyfe: el sello del acta */
    tacsFir: tacs(F.ascensor + .1, 3), ascensor: [r2(F.ascensor + 1.7), r2(F.cien + .3)], tacsCien: tacs(F.cien + 1.0, 3), firma: [r2(F.firma + .35), r2(F.firma + 2.85)], sellito: r2(F.firma + 3.1), flop: r2(F.tubo + .9), flopCae: r2(F.tubo + 1.28),
    circular: r2(F.circular + .25), megaOn: r2(F.megaf + .3), ding: r2(F.recuerda - 1.45), sellosVuelven: r2(F.sellan + .5), escribe: [r2(F.piensa + .4), r2(F.piensa + 2.2)], blasNota: r2(F.blas + .22), doyfe: r2(F.oposicionE - .25),
    /* DE MOMENTO: el ding-dong de la planta 100 · el último «cuec» */
    dingFin: r2(X.susilla - 1.45), cuecFin: r2(X.cuecfin + .3),
    /* CARTEL: la primera nota del tema · carPam: el sello COPIA COMPULSADA (el uno del tercer compás) · carBoli: «(el original)», de… a… · carSilbido: tres notas del tema de Ramiro, el de verdad */
    carTema: car, carPam: r2(car + 2 * bar), carBoli: [r2(car + 2 * bar + 2.1), r2(car + 2 * bar + 3.2)], carSilbido: r2(car + 2 * bar + 3.6) }; })();
/* ---------- la partitura ---------- */
function filmEventsSV() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); }, Z = SON_SV, q = TEMACOP_SV.q, bar = q * 4, vbar = 3 * 60 / DUPLEX_T.bpm, mbar = CAMP_SV.q * 4;
  const pasos = (t, n = 3, v = .3, dt = .24) => S(t, n, dt, (a, k) => stepTap(a, v * (1 - k * .12), 900 + k * 60));
  const tacs = (L, v = 1, sordo = 0) => L.forEach((t, k) => at(t, a => tacSV(a, v, k, sordo)));
  const ramiro4 = (t, v = .5, e8 = .3) => RRIFF.slice(0, 4).forEach(([, n], k) => at(t + k * e8, a => mbox(n + 12, a, v)));                              /* las cuatro primeras notas del tema de Ramiro, en caja de música */
  const copia4 = (t, v = 1) => RRIFF.slice(0, 4).forEach(([, n], k) => at(t + k * q / 2, a => notaCopiaSV(n + TEMACOP_SV.tr, a, q / 2 * .82, v)));          /* y las mismas cuatro, fotocopiadas */
  /* LA LLEGADA: el tejado, de noche: viento. El charco seco cruje. Estática por el Gran Escáner, que crece; la carga, el FOGONAZO y su cola; nada. El pulso de la Copia, solo (cuatro
     golpes de chapa sobre el pedal, que crece y se corta: el segundo, cuando se levanta); la visión de copia; del silencio, «...Cuec.»; y sus pasos, secos, hacia la puerta */
  at(SVPRO.A + .3, a => rafagaMN(a, 3.6, .8)); at(SVPRO.charco + .3, a => rafagaMN(a, 2.8, .5)); for (const d of [.9, 1.7, 2.2]) at(SVPRO.charco + d, a => noiseHit(a, .03, { type: 'bandpass', f: 1500 + d * 300, q: 3, vol: .03 }));
  at(Z.estatica[0], a => estaticaSV(a, Z.estatica[1] - Z.estatica[0], 1.6)); at(Z.fogBlanco - 1.5, a => fogonazoSndSV(a, 1));
  at(SVPRO.figura + .1, a => ruidoMN(a, 2.4, { type: 'highpass', f: 3000, vol: .012, vol2: .002, atk: .3, rel: 1.2 }));
  temaCopiaSV(E, Z.chapasPro[0], SVPRO.cuec - .2, { sinTema: true, corta: true, v: .24 });
  S(SVPRO.alza + .3, 4, .35, (a, k) => noiseHit(a, .04, { type: 'bandpass', f: 1300 + k * 250, q: 3, vol: .025 }));                                    /* el tóner seco, que se cuartea al levantarse */
  at(Z.vision, a => visionSndSV(a, .8)); at(Z.cuec, a => cuecMN(a, .9));
  Z.pasosPro.forEach(t => at(t, a => { stepTap(a, .8, 700); noiseHit(a + .02, .05, { type: 'highpass', f: 2600, vol: .03 }); })); at(SVPRO.puerta + .2, a => rafagaMN(a, 3, .5));
  /* TÍTULOS: el tema de la Copia, entero y lleno: cuatro compases. El ¡CLAC! del título cae en el uno del tercero (donde el tema salta arriba) y el último golpe se queda sonando */
  temaCopiaSV(E, Z.ttlTema, Z.ttlFin, { lleno: true, v: .42 }); at(Z.ttlClac, a => { clacMN(a, 1); pamMN(a + .045, .7); });
  at(Z.ttlFin, a => { chapaMN(a, .35); notaCopiaSV(38, a, .9, .3, { f: 700 }); notaCopiaSV(50, a, .9, .25); tri(26, a, 1.1, .2); });
  /* LA COPISTERÍA: copiadoras dormidas (lecho); el encargado sella; la puerta y unos pasos secos; la visión de copia; «...Cuec.»; se viste (la gabardina, la fedora, las gafas);
     la plastificadora se enciende, se calienta y… lo más ruidoso de la escena; vapor; se pone de pie de un golpe (el primer «tac») y brilla; el dispensador gotea: tres gotas que
     no mojan; se va (tac, tac, tac: su pulso con ella) y, ante el aviso, las cuatro primeras notas del tema, que se quedan en el aire */
  Z.sellosEnc.forEach(t => at(t, a => pamMN(a, .5))); at(Z.sellosEnc[1] + .5, a => paperFlip(a, .6));
  at(Z.puerta, a => creak(a, .6)); S(SVCOP.entra + .8, 4, .42, a => { stepTap(a, .45, 700); noiseHit(a + .02, .05, { type: 'highpass', f: 2600, vol: .015 }); });
  at(Z.visionCop, a => visionSndSV(a, .9)); at(Z.cuec2, a => cuecMN(a, .8));
  at(Z.viste[0], a => cloth(a, .5, 1.1)); at(Z.viste[1], a => { cloth(a, .2, .7); thump(a + .12, .08, 300); }); at(Z.viste[2], a => { click(a, 1.3); click(a + .13, 1.1); });
  at(Z.enciende, a => { click(a, 1.6); thump(a, .12, 200); tone(50, a + .03, 1.3, .03, 'sawtooth', 100); tone(100, a + .03, 1.3, .012, 'sine', 200); }); at(Z.lista, a => { tone(1568, a, .25, .03, 'sine'); tone(2093, a + .12, .35, .03, 'sine'); });
  at(Z.sube, a => { thump(a, .3, 150); creak(a + .05, .4); }); at(Z.plast[0], a => bzzPlastSV(a, Z.plast[1] - Z.plast[0], 1));
  at(Z.plast[1] + .1, a => ruidoMN(a, 1.6, { type: 'highpass', f: 4200, vol: .035, vol2: .003, atk: .06, rel: 1 })); at(Z.plast[1] + .25, a => plafSV(a, .45));
  at(Z.plastPie, a => tacSV(a, 1.2)); at(Z.brillo, a => { tone(3520, a, .5, .012, 'sine', 5274); tone(5274, a + .12, .4, .006, 'sine'); });
  at(SVCOP.agua + .2, a => { tone(140, a, .12, .04, 'sine', 260); tone(180, a + .1, .1, .03, 'sine', 320); }); Z.gotas.forEach((t, k) => at(t, a => gotaSV(a, 1 - k * .1)));
  tacs(Z.tacsCop, 1.1); temaCopiaSV(E, Z.tacsCop[0], SVCOP.END - .04, { temaDesde: 2, v: .6 }); at(Z.visionVotar, a => visionSndSV(a, .7));
  /* ¿QUÉ ES VOTAR?: el vestíbulo sin megafonía ni hilo musical: ¡CLAC! sueltos. Severino es un reloj. El arco deniega (dos veces). La marcha del alcalde, dos compases, con Próspero
     (uno más con «Por exceso de amabilidad» y tres cuando explica qué es votar). Severino hace tictac mientras da fe. La cartera; un sello por regla (do, re, mi). Todos miran a Ramiro: su tema arranca (cuatro notas) y la pata baja */
  pasos(SVVOT.vestibulo + .2, 4, .3, .3); Z.clacsVot.forEach(t => { at(t, a => clacMN(a, 1)); pasos(t + .45, 2, .2); });
  at(SVVOT.junta + .1, a => campanaTP(72, a, .3)); tictacSV(E, SVVOT.junta + .2, SVVOT.juntaE, 1); tictacSV(E, SVVOT.doyfe, SVVOT.regla3E + .2, 1); tictacSV(E, SVVOT.viernes, SVVOT.viernesE, 1); at(Z.arco, a => pitidoArcoSV(a, 1)); at(Z.arco + 1.05, a => pitidoArcoSV(a, .6));
  marchaMO(E, SVVOT.expulsado - .1, SVVOT.expulsado + 3.9, .4); marchaMO(E, SVVOT.amabilidad - .1, SVVOT.amabilidad + 1.9, .35); marchaMO(E, SVVOT.pueblo - .05, SVVOT.pueblo + 5.95, .32);
  at(Z.cartera, a => { click(a, 1.5); click(a + .18, 1.3); }); at(Z.cartera + .7, a => { thump(a, .2, 160); paperFlip(a + .1, .7); });
  Z.reglas.forEach((t, k) => at(t, a => { pamMN(a, 1.2); tone(NT(72 + k * 2), a, .22, .014, 'triangle'); }));
  at(SVVOT.miranR + .1, a => cloth(a, .4, 1.1)); ramiro4(SVVOT.miranR + .35, .5, .214); at(SVVOT.cuac - .35, a => stepTap(a, .5, 600)); at(Z.cuac, a => quack(a, .45, 235));
  at(SVVOT.viernesE + .35, a => clacMN(a, .9));
  /* CANDIDATURAS: Dúplex: su vals (cuatro compases); se gira: el mismo vals, oscuro (dos); «Las dos»: el vals otra vez, y el sello cae donde iría el tercer compás. Tarifa: su ragtime
     y dos monedas; ¡PAM! El becario: sus cuatro notas (y otra vez, más lentas, con «No tengo»); ¡PAM! sobre una línea vacía. Y TAC: se calla todo; cinco «tac» y el pulso de la Copia,
     que crece bajo «Ramiro Lagos» y se corta. ¡PLAF! Severino, que es un reloj, mira a Ramiro: tic… tac… tic. El cotejo, con un redoble flojo y tres vistos; ¡Cuac!, cuec, casi.
     Un pedal bajo «El reglamento dice lo que dice», nada… y COMPULSADA. La pata sube (timbal, y el tema de Ramiro arranca) y baja (otro, más flojo). «...Observan.»: una nota */
  valsDuplex(E, SVCAN.gira - 4 * vbar, SVCAN.gira, 1.1); at(SVCAN.gira + .2, a => { cloth(a, .3, .8); whoosh(a, .3, .3, 500, 1500); });
  valsDuplexMenorSV(E, SVCAN.bajare - .1, SVCAN.bajare - .1 + 2 * vbar, 1.1); valsDuplex(E, Z.pams[0] - 2 * vbar, Z.pams[0], 1.1); at(Z.pams[0], a => pamMN(a, 1.25));
  motivoTarifa(E, SVCAN.tarifa - .1, .8); S(SVCAN.cuesta + 1.45, 2, .22, a => monedaSV(a, .9)); ragtime(E, SVCAN.nada - .05, SVCAN.nadaE, .45, 132); at(Z.pams[1], a => pamMN(a, 1.25));
  pasos(SVCAN.cola - .5, 3, .3); temaBlasSV(E, SVCAN.cola + .1, SVCAN.candidatos, { v: .7 }); at(SVCAN.nosale + .3, a => cloth(a, .3, .7)); pasos(SVCAN.nosale + .6, 3, .25, .3);
  temaBlasSV(E, SVCAN.notengo + .1, SVCAN.enblanco + 1.5, { v: .6, vel: .8 }); at(Z.pams[2], a => pamMN(a, 1.1));
  tacs(Z.tacsCan, 1.2); temaCopiaSV(E, Z.tacsCan[0], SVCAN.presentado - .1, { sinTema: true, corta: true, v: .8 }); at(SVCAN.miran + .2, a => cloth(a, .5, 1.2));
  at(Z.plaf - .3, a => whoosh(a, .3, .5, 900, 300)); at(Z.plaf, a => plafSV(a, 1.2));
  temaCopiaSV(E, SVCAN.escopia, SVCAN.nosemuevaE, { sinTema: true, corta: true, v: .32 }); tictacSV(E, SVCAN.coteja2 + .6, Z.coincide, 1);   /* la Copia sigue ahí: su pulso, muy bajo, mientras Severino la examina */
  S(SVCAN.original + .25, 3, .45, (a, k) => planoSV(k % 2 ? 1800 : 2400, a, .02, .02));
  tacs(Z.tacsCot, .9); at(SVCAN.coincide - .15, a => redobleRR(a, Z.coincide - SVCAN.coincide + .15, .15, .5, false));
  Z.vistos.forEach((t, k) => at(t, a => { noiseHit(a, .07, { type: 'bandpass', f: 2600, f2: 3600, q: 3, vol: .06, atk: .01 }); tone(NT(74 + k * 2), a, .2, .014, 'triangle'); })); at(Z.coincide, a => nsnare(a, .5));
  at(Z.cuacR, a => quack(a, 1, 300)); at(Z.cuecC, a => cuecMN(a, .9)); at(SVCAN.casi + .45, a => garabatoMN(a, 3, .7));
  at(SVCAN.compulsada + .3, a => { const d = SVCAN.pam4 - SVCAN.compulsada - .35; cuerdasMN([26, 38, 45], a, d, .9, { atk: d * .95, rel: .06, f: 380 }); });
  at(Z.pams[3], a => compulsaSV(a, 1.3));
  at(Z.patada - .3, a => whoosh(a, .3, .5, 400, 1600)); at(Z.patada, a => timbalRR(a, .9, 40)); theme(E, Z.patada + .05, Z.patada + .75, { bass: false, v: .55 }); at(Z.patada + .8, a => cloth(a, .25, 1));
  at(Z.baja, a => { timbalRR(a, .45, 38); stepTap(a + .05, .5, 600); });
  at(SVCAN.eco1 - .45, a => nicSV(a, .9)); at(SVCAN.eco1 + .15, a => notaCopiaSV(50, a, 1.3, .5)); at(SVCAN.eco1E + .3, a => chapaMN(a, .5));
  /* LA CAMPAÑA: la marcha de oficina, cortada por cada número: el vals de Dúplex (¡Más café!) y su cara de atrás (Menos café); la marcha; el ragtime de Tarifa y sus monedas. Dentro,
     con la Copia, la marcha se queda en su esqueleto y cada eco suyo lleva una nota del tema fotocopiado (re · fa · sol). Dúplex se para: el carro vuelve, ¡tin!, y su vals, que acaba
     oscuro. El vaso: un tropiezo, el agua en el aire y ¡CHOF!: resbala. «Eso lo decía yo. Y era mentira»: el vals, por detrás. Fuera, la brocha y el folio; las cuatro notas de Blas;
     escribe; alguien las silba, y la marcha se despide con su campanilla */
  marchaCampSV(E, SVCAM.A + .4, SVCAM.mascafe - .12, { v: 1.3 }); at(SVCAM.mascafe - .12, a => campanillaSV(a, 1));
  valsDuplex(E, SVCAM.mascafe - .1, SVCAM.menoscafe, 1.1); valsDuplexMenorSV(E, SVCAM.menoscafe, SVCAM.menoscafe + vbar, 1.1);
  marchaCampSV(E, SVCAM.unadelas, SVCAM.puesto + .1, { v: 1.2, c0: 2 }); motivoTarifa(E, SVCAM.puesto + .1, .8); at(SVCAM.folletos + 1.4, a => monedaSV(a, .9));
  ragtime(E, SVCAM.otro, SVCAM.otroE, .4, 132); at(SVCAM.otro + 1.05, a => monedaSV(a, .9));
  marchaCampSV(E, SVCAM.eco + .3, SVCAM.duplexve + .1, { esqueleto: true, v: 1 });
  at(SVCAM.ecomar + .12, a => notaCopiaSV(50, a, 1.1, .5)); at(SVCAM.ecosiesta + .12, a => notaCopiaSV(53, a, 1.5, .5));
  at(SVCAM.duplexve + .1, a => { retornoSV(a, 1); campanillaSV(a + .24, .8); });
  valsDuplex(E, SVCAM.esmia - .1, SVCAM.esmia - .1 + 2 * vbar, .9); valsDuplexMenorSV(E, SVCAM.demasiado, SVCAM.vaso - .05, 1);
  pasos(SVCAM.vaso + .3, 2, .35, .3); at(Z.aguaSale - .12, a => { thump(a, .2, 180); cloth(a, .15, .7); }); at(Z.aguaSale, a => whoosh(a, .45, .35, 1200, 2600)); at(Z.agua, a => aguaSV(a, 1.1));
  at(SVCAM.nomoja2 + .12, a => notaCopiaSV(55, a, 1.6, .5)); for (const d of [.9, 1.6]) at(SVCAM.nomoja2 + d, a => gotaSV(a, .6));
  valsDuplexMenorSV(E, SVCAM.mentira, SVCAM.mentira + 2 * vbar, 1);
  for (const t of Z.brocha) at(t, a => noiseHit(a, .4, { type: 'bandpass', f: 900, f2: 1700, q: 1.2, vol: .05, atk: .12 })); at(Z.pega, a => { paperFlip(a, .9); thump(a + .05, .12, 220); });
  temaBlasSV(E, SVCAM.fichar + .1, SVCAM.poneso, { v: .7 }); at(Z.escribeBlas[0], a => garabatoMN(a, 9, .8));
  temaBlasSV(E, SVCAM.verdadero + 1.1, SVCAM.END, { v: .7, silba: true, pad: false }); marchaCampSV(E, SVCAM.END - mbar - .05, SVCAM.END - .02, { v: .9, c0: 7 });
  /* EL DEBATE: los sellos de la planta 30, de fondo; la sintonía de Lola. Dúplex: un compás de vals por cada cara. «Tiempo»: una campanita. Tarifa: ragtime y tres monedas. El becario:
     sus cuatro notas; un murmullo; y, con la pregunta, las cuatro notas otra vez mientras los sellos SE PARAN. Silencio. Tres respuestas: fa · la · do, en caja de música (el motivo
     de Lina, nota a nota). Tac: la Copia. Tres ecos: las mismas tres notas, una octava abajo y cuadradas. Aplausos de cartón, hasta que Lina los corta. Ramiro da un paso (su tema:
     cuatro notas) y la Copia lo repite (las mismas cuatro, fotocopiadas). Duda: nada. «Consta»: un sello pequeño */
  sellosMN(E, Z.sellosG0, Z.paran[1] + .1, { v: .8, para: Z.paran[0], paraDur: Z.paran[1] - Z.paran[0] }); motivoTP(E, 'lola', SVDEB.debate + .5, .6);
  valsDuplex(E, SVDEB.mas - .1, SVDEB.menos - .04, .7); valsDuplexMenorSV(E, SVDEB.menos - .04, SVDEB.menos - .04 + vbar, .7); at(SVDEB.tiempo1 + .1, a => clingJ(a, .35));
  ragtime(E, SVDEB.tres - .1, SVDEB.nohay - .1, .4, 132); S(SVDEB.tresE - .5, 3, .2, a => monedaSV(a, .8));
  temaBlasSV(E, SVDEB.nose + .1, SVDEB.murmullo, { v: .7 }); at(Z.murmullo[0], a => murmulloSV(a, Z.murmullo[1] - Z.murmullo[0], 1));
  temaBlasSV(E, SVDEB.vosotros + .25, SVDEB.silencio + 2, { v: .9, vel: .85 });
  [77, 81, 84].forEach((n, k) => { at(Z.notas[k], a => { mbox(n, a, .7); mbox(n - 12, a + .012, .25); }); at(Z.ecos[k], a => notaCopiaSV(n - 12, a, [1.3, .8, 1.9][k], .5)); });
  at(Z.tacDeb, a => { tacSV(a, 1.1); chapaMN(a, .35); }); at(Z.aplauso[0], a => aplausoSV(a, Z.aplauso[1] - Z.aplauso[0], 2));
  pasos(SVDEB.levanta + .3, 2, .4, .3); theme(E, SVDEB.levanta + .5, SVDEB.levanta + 1.2, { bass: false, v: .5 }); copia4(SVDEB.econosoy + .1, .6);
  at(SVDEB.losdosE + .25, a => pamMN(a, .6));
  /* LA VÍSPERA: la ciudad por la ventana abierta (lecho), la máquina de café. Las cuatro notas de Blas, lentas; con Alba, el tema de Lina en caja de música, despacio: el motivo y
     su respuesta. Ante el cristal, con «Yo no quiero mandar», cuatro notas del tema de Ramiro. Y en el reflejo: un «tac», solo, y un golpe de chapa */
  at(SVNOC.ventana + .2, a => rafagaMN(a, 3, .35)); at(SVNOC.ventana + .5, a => cafeteraJ(a, 1.4, .8));
  temaBlasSV(E, SVNOC.sigano - .15, SVNOC.preguntas + 2, { v: .5, vel: .8 }); temaBlasSV(E, SVNOC.mandar + 1.7, SVNOC.desayunar, { v: .5, vel: .8, pad: false });
  temaLinaMN(E, SVNOC.desayunar + .15, SVNOC.ramiro + .6, { box: true, forma: [0, 1], una: true, vel: .7, v: .36 });
  at(SVNOC.ramiro + .5, a => rafagaMN(a, 2.4, .4)); ramiro4(SVNOC.noquiero + .1, .4, .42);
  at(Z.tacNoc, a => { tacSV(a, .9); chapaMN(a, .35); pedalSV(a, 2.4, .35, 1.2); });
  /* SE VOTA: la cola vota: un ¡CLAC! cada dos tiempos (0,92 s) de la marcha, que va contenida. Dúplex: un compás de vals y ¡CLAC!; se gira: un compás oscuro y ¡CLAC! El esqueleto de
     la marcha mientras discuten. Tarifa: su ragtime, que se desinfla. La Copia: tac, tac, ¡CLAC! (más grave). Y el último: SILENCIO… y un solo ¡CLAC! */
  marchaCampSV(E, Z.clacsDia[0], SVDIA.duplexvota + .1, { contenida: true, v: .6 }); Z.clacsDia.forEach(t => { at(t, a => clacMN(a, 1.1)); pasos(t + .4, 2, .2); });
  valsDuplex(E, Z.clacsDuplex[1] - vbar, Z.clacsDuplex[1], .7); valsDuplexMenorSV(E, Z.clacsDuplex[1], Z.clacsDuplex[1] + vbar, .7);
  marchaCampSV(E, SVDIA.somosdos, SVDIA.otrocopiaE, { esqueleto: true, v: .6 });
  ragDesinflaSV(E, SVDIA.tarifavota + .1, .45); at(SVDIA.tarifavota + .9, a => cloth(a, .2, .6));
  tacs(Z.tacsDia, 1.1); at(Z.tacsDia[0], a => { chapaMN(a, .5); pedalCopiaMN(a, Z.clacCopia - Z.tacsDia[0], .6); }); at(Z.clacCopia, a => clacGraveSV(a, 1.2));
  at(Z.clacBlas, a => clacMN(a, 1.3));
  /* EL RECUENTO: la tiza: un palote, un cero (y una moneda que Tarifa no cobra). La carrera: recuentoSV. «Queda una»: SILENCIO. La saca: un redoble largo, que se corta. «...Ramiro
     Lagos»: el último palote. Vítores, aplausos y EL TEMA DE RAMIRO, el de verdad, entero… hasta «Yo no». Tac, tac, tac: los aplausos se apagan. «¡Protesto!»: un timbal. «Es legal»:
     el tema de la Copia, entero, dos compases y su golpe. Con Blas, sus cuatro notas, sin resolver; «Ese no soy yo»: cuatro de Ramiro; y la pregunta, que se queda en el aire… y un
     golpe de chapa en el negro */
  at(Z.tizas[0], a => tizaSV(a, 1)); at(Z.tizas[1], a => { tizaSV(a, .9); tizaSV(a + .16, .8); }); at(SVREC.devolver + 1, a => monedaSV(a, .6));
  recuentoSV(E, Z.votos[0], SVREC.queda - .1, { pasos: Z.votos.length });
  at(Z.papeleta, a => papeletaSndSV(a, 1.1)); at(Z.redoble[0], a => redobleRR(a, Z.redoble[1] - Z.redoble[0], .4, 2.2, false)); at(Z.ultima, a => { tizaSV(a, 1.1); timbalRR(a + .02, .4, 38); });
  at(Z.vitores[0], a => { vitoresTP(a, 3.2, 1); aplausoSV(a + .2, Z.vitores[1] - Z.vitores[0] - .2, 1.6); }); theme(E, Z.vitores[0] + .1, Z.vitores[0] + .1 + 12 * SB - .06, { drums: true, chords: true, v: .8 });   /* tres compases: se corta justo antes de «Yo no» */
  tacs(Z.tacsRec, 1.2); at(Z.tacsRec[0], a => chapaMN(a, .5)); at(SVREC.protesto, a => { timbalRR(a, .8, 45); nsnare(a, .8); });
  const rl = SVREC.legal + .05; temaCopiaSV(E, rl, rl + 2 * bar, { lleno: true, forma: [0, 1], una: true, v: .5 }); at(rl + 2 * bar, a => { chapaMN(a, .4); notaCopiaSV(38, a, .9, .4, { f: 700 }); tri(26, a, 1, .25); });
  temaBlasSV(E, SVREC.blasmira + .7, SVREC.lamia + 1, { v: .6, vel: .8 }); ramiro4(SVREC.nosoy2 + .1, .45, .42);
  temaBlasSV(E, SVREC.quienes + 1.1, SVREC.END, { v: .75, vel: .8 }); at(SVREC.quienesE + .6, a => chapaMN(a, .5));
  /* QUIEN FIRMA, MANDA: tres «tac» hasta el ascensor; las puertas, el zumbido que sube y el «ding»; tres «tac» sordos sobre la moqueta de la planta 100. La firma, a ritmo de
     máquina, sobre el pedal de la Copia, que crece y se corta con el sellito. Abajo: ¡FLOP! El papel. Leen la circular: el pulso de la Copia, muy bajo, ya suena en la planta 30. La megafonía SE ENCIENDE; el ding-dong. Y los sellos VUELVEN, todos a la vez,
     con el hilo musical (fuertes dos compases; luego, de fondo). El rotulador en la pegatina mientras suenan las cuatro notas de Blas… y, con «...Blas», la quinta. El sello del acta.
     «Preguntar»: el motivo de Lina */
  tacs(Z.tacsFir, 1.1); at(Z.tacsFir[0], a => chapaMN(a, .4)); at(Z.ascensor[0], a => ascensorSV(a, Z.ascensor[1] - Z.ascensor[0], 1)); tacs(Z.tacsCien, .9, .7);
  at(Z.firma[0] - .2, a => pedalCopiaMN(a, Z.sellito - Z.firma[0] + .2, .6)); at(Z.firma[0], a => firmaSndSV(a, Z.firma[1] - Z.firma[0], 1.2)); at(Z.sellito, a => pamMN(a, .5));
  at(Z.flop, a => flopMN(a, 1.1)); at(SVFIR.firmadoE, a => murmulloSV(a, 1.2, .9)); at(Z.circular, a => paperFlip(a, .9)); temaCopiaSV(E, SVFIR.circ1 - .3, SVFIR.haycircular - .1, { sinTema: true, v: .4 }); at(SVFIR.haycircular + .6, a => murmulloSV(a, Z.megaOn - SVFIR.haycircular - .6, 1.2)); at(Z.megaOn, a => megaOnSV(a, 1)); at(Z.ding, a => dingMN(a, .9));
  const v0 = Z.sellosVuelven, v1 = v0 + 8 * Z.paso, v2 = v1 + 12 * Z.paso; at(v0 - .25, a => cloth(a, .3, 1.2));
  sellosMN(E, v0, v1 - .02, { v: 2.6 }); sellosMN(E, v1, v2 - .02, { v: 1.5 }); sellosMN(E, v2, SVFIR.END - .02, { v: .8 });
  hiloMusicalMN(E, v0, v1, { v: 1.8 }); hiloMusicalMN(E, v1, v2, { v: 1.4, c0: 2 }); hiloMusicalMN(E, v2, SVFIR.END, { v: .65, c0: 1 });
  S(Z.escribe[0], 4, (Z.escribe[1] - Z.escribe[0]) / 4, (a, k) => noiseHit(a, .3, { type: 'bandpass', f: 1500 + k * 120, f2: 2300, q: 2.5, vol: .04, atk: .06 }));
  temaBlasSV(E, SVFIR.piensa + .45, SVFIR.END, { resuelve: Z.blasNota, v: .9, pad: false }); at(Z.doyfe, a => pamMN(a, 1));
  temaLinaMN(E, SVFIR.preguntar + .15, SVFIR.END + .3, { box: true, forma: [0], una: true, v: .55 });
  /* DE MOMENTO: la calle, de noche. El vals de Dúplex, muy lento, dos compases. Arriba, la planta 100 encendida: un golpe de chapa, lejos. «...De momento.»: el tema de Ramiro, lento y
     en menor (con el do natural), que acaba justo en el corte. Dentro: casi nada: el plástico, el ding-dong, la megafonía, la silla… y «...Cuec.» */
  at(SVFIN.A + .3, a => rafagaMN(a, 3.2, .5)); motivo(E, SVFIN.hecha - .1, SVFIN.hecha - .1 + 6 * 60 / 80, DUPLEX_T, { v: .3, bpm: 80, box: false, brass: .5, bass: true, chords: true });
  at(SVFIN.mira + .4, a => { chapaMN(a, .3); pad([62, 69], a, 3.5, .5); });
  [64, 67, 69, 71, 72, 71, 69, 67].forEach((n, k) => at(SVFIN.demomento - .35 + k * .34, a => { pizzMN(n, a, .8, k === 7 ? .9 : .4); mbox(n + 12, a, .3); }));
  at(SVFIN.cien2 + 1.2, a => nicSV(a, .8)); at(Z.dingFin, a => dingMN(a, .8)); at(SVFIN.silla + .5, a => nicSV(a, .8)); at(SVFIN.silla + 1.5, a => nicSV(a, .7)); at(Z.cuecFin, a => cuecMN(a, .9));
  /* CARTEL: el tema de la Copia, dos compases; donde iría el tercero, el sello: COPIA COMPULSADA. El pulso sigue, solo, otros dos compases; alguien escribe a boli; y, al final,
     alguien silba tres notas del tema de Ramiro. El de verdad */
  temaCopiaSV(E, Z.carTema, Z.carPam, { forma: [0, 1], una: true, v: .48 }); at(Z.carPam, a => compulsaSV(a, .8)); temaCopiaSV(E, Z.carPam, Z.carPam + 2 * bar, { sinTema: true, v: .4 });
  at(Z.carBoli[0], a => garabatoMN(a, 9, 1)); RRIFF.slice(0, 3).forEach(([, n], k) => at(Z.carSilbido + k * .3, a => silbaMN(n + 12, a, k === 2 ? .7 : .27, .6)));
  return E; }
function filmAudioInitSV() { AU.vol = 3.8; const ac = AU.ac;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('aire', AU.brown, 'bandpass', 480, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7); auBed('gente', AU.brown, 'bandpass', 700, .9);
  /* dos lechos con altura: el zumbido de los fluorescentes (100 Hz y sus armónicos) y el de las copiadoras dormidas (dos veces 50 Hz, casi iguales: baten despacio, como si respirasen) */
  const tonal = (name, fs, lpf) => { const g = ac.createGain(), lp = ac.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = lpf; lp.connect(g); g.connect(AU.amb);
    for (const [f, k] of fs) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f; og.gain.value = k; o.connect(og); og.connect(lp); o.start(0); } AU.bedL[name] = { g, fl: lp }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('copias', [[49.7, 1], [50.15, 1], [100.3, .5], [149.2, .3], [150.4, .25], [250, .08]], 900); }
/* dónde estamos: tejado · tit · copisteria · vestibulo · calla (los silencios del guion) · calleDia · pasillo (la planta 30, con la Copia) · oficina (la planta 30, sellando) ·
   quietos (la planta 30 sin sellos: desde la pregunta de Blas hasta la primera circular) · vispera · vestVacio · cien (la planta 100: casi nada) · calleNoche · fin */
function lugarSV(t) { const Z = SON_SV, L = [[SVPRO.END, 'tejado'], [SVTTL.END, 'tit'], [SVCOP.END, 'copisteria'], [SVCAN.tac - .15, 'vestibulo'], [SVCAN.presentado - .1, 'calla'], [SVCAN.END, 'vestibulo'],
    [SVCAM.eco, 'calleDia'], [SVCAM.alba, 'pasillo'], [SVCAM.END, 'calleDia'], [Z.paran[1], 'oficina'], [SVDEB.cinco - .1, 'calla'], [SVDEB.duda, 'quietos'], [SVDEB.losdos - .1, 'calla'], [SVDEB.END, 'quietos'], [SVNOC.END, 'vispera'],
    [SVDIA.ultimo - .2, 'vestibulo'], [SVDIA.END, 'calla'], [SVREC.queda - .1, 'vestibulo'], [SVREC.vitores, 'calla'], [SVREC.END, 'vestibulo'], [SVFIR.cien, 'vestVacio'], [SVFIR.tubo, 'cien'], [Z.sellosVuelven, 'quietos'], [SVFIR.END, 'oficina'],
    [SVFIN.cien2, 'calleNoche'], [SVFIN.END, 'cien']];
  for (const [b, n] of L) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo; en los silencios del guion se van casi del todo, y deprisa */
const AMB_SV = { room: { copisteria: .02, vestibulo: .03, calla: .003, pasillo: .02, oficina: .02, quietos: .02, vispera: .008, vestVacio: .02, cien: .006 },
  aire: { copisteria: .008, vestibulo: .012, pasillo: .03, oficina: .035, quietos: .028, vispera: .006, vestVacio: .008 },
  zumbido: { copisteria: .003, vestibulo: .005, pasillo: .005, oficina: .006, quietos: .004, vispera: .003, vestVacio: .004 }, copias: { copisteria: .012 },
  viento: { tejado: .009, calleDia: .004, vispera: .006, cien: .003, calleNoche: .007 }, calle: { tejado: .005, calleDia: .03, vispera: .012, calleNoche: .018, cien: .003 }, gente: { vestibulo: .006, calleDia: .012 } };
const CORTES_SV = [SVCAN.tac, SVCAN.presentado, SVDEB.cinco, SVDEB.duda, SVDEB.losdos, SVDIA.ultimo, SVREC.queda, SVREC.vitores];
function filmBedsSV(t, n) { const P = lugarSV(t), calla = P === 'calla', tc = calla || CORTES_SV.some(x => Math.abs(t - x) < .7) ? .06 : .4;
  bedSet('hiss', calla ? .0008 : .003, n, tc); for (const k in AMB_SV) bedSet(k, AMB_SV[k][P] ?? 0, n, tc); }
