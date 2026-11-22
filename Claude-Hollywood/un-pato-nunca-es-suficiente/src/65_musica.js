/* =====================================================================
   UN PATO NUNCA ES SUFICIENTE · LA MÚSICA Y EL FOLEY (todo sintetizado)
   · la charanga de Almagre (chaTocaCV): un pasodoble de Carnaval en 8 bits, en fa mayor, 2/4, ♩ = 120: UN COMPÁS = 1 s Y EL UNO DE CADA COMPÁS CAE
     EN UN SEGUNDO ENTERO DE PELÍCULA (así cualquiera que dibuje a la banda puede llevar el compás con `t / SON_CV.compas`). Bombo en los tiempos,
     platillo en los contratiempos, un bombardino (el bajo: tónica y quinta; a ratos canta él) y dos trompetas de onda cuadrada (la segunda, un pelo
     tarde y un pelo baja: es una banda de pueblo). Cinco frases: la llamada (L), el paseíllo (A, fa mayor), la del torero (B, re menor, cadencia
     andaluza), el trío (C, si bemol, lento y cantado) y el estribillo (D, pregunta y respuesta), y una coda (Z); cinco maneras de tocarlas (1 solo el
     ritmo · 1,5 canta el bombardino · 2 una trompeta · 3 las dos, en terceras · 4 toda la banda, con caja) y descansos. Suena por su propio bus
     (chaBusCV: un filtro y un volumen que decide lugarCV): cerca en la plaza, a media voz bajo quien habla, lejos en el parque, detrás de una
     esquina en la cocina. Se calla sola varias veces (el bando, el siete que llega, el número del espejo, el ¡tic!) y UNA VEZ SE CORTA EN SECO;
   · el tema de la Copia (temaCopiaSV, de «Solo para tus votos»: re menor, ♩ = 100, un «tac» por negra): llega gris y solo, como siempre, y NO
     CAMBIA NI UNA NOTA en todo el episodio. Lo que cambia es lo que la charanga le pone debajo (acompCopiaCV), a su paso (la banda la sigue a
     ella): en el paseo, dos acordes (fa y do, tenidos, lejos); en el concurso, la banda entera (fa · fa · do · si bemol–do7 → FA: su re menor era
     el relativo de un fa mayor, y nadie se lo había dicho; la cadencia final la pone la banda, ella no la toca); en la despedida, además, el tema
     de Ramiro (ramiroMayorCV: RRIFF en fa mayor), que queda exactamente una tercera por encima del suyo, nota por nota: en el episodio anterior
     sonaron juntos en menor y en octavas (uno copiaba al otro); aquí hacen acorde;
   · el número del espejo (gestoEspejoCV): cada gesto de Ramiro, un motivo corto de xilófono y pizzicato; un «chuc» y la barra; y el mismo motivo,
     una octava abajo y cuadrado, SON_CV.eco segundos después. El bombo y el platillo de la banda lo siguen como en el circo;
   · foley nuevo: palmas (una persona, tres, la plaza), risas, el «¡Oooh!», el chin-pún (y la trompeta que falla), el plato que va y viene, los
     patos, la paloma, la campana del reloj, el burbujeo, el confeti, el plop, el farol, el siete.
   Las marcas son las de src/07_dialogos.js; LOS INSTANTES EXACTOS DE CADA SONIDO ESTÁN EN SON_CV (léela con guarda:
   `typeof SON_CV !== 'undefined'`), por escena: SON_CV.CVPLZ.tacs, SON_CV.CVESP.espejo… (y, arriba del todo, tac, compas, eco, espejo, carGolpe).
   Silencios del guion (lugarCV devuelve un lugar que calla: sin charanga y casi sin lecho): del ¡tic! al plop (CVHOR), de «fuera caretas» a las
   palmas (CVCNC, de `corte` a `palmas`), el recuerdo y «...Pegué yo primero» (CVESP), el hueco de la barra que no pasa y el corte final (CVEPI).
   El banco (CVPAS.nada) no calla: la charanga, muy lejos; una paloma; el agua; tres puntitos del contador.
   Volumen: AU.vol 3,8; de −14 a −17 LUFS por capítulo (el banco y el epílogo, más bajos); el pico del motor, por debajo de 0,85.
   ===================================================================== */
/* ---------- la charanga: su bus y sus instrumentos ---------- */
/* cada lugar: v (el volumen de la charanga), f (su filtro: lo que deja pasar de agudos), h (lo que quita de graves) y si calla (los silencios del guion) */
const LUG_CV = { cien: { v: 0, f: 900, h: 80 }, calleRejilla: { v: 0, f: 900, h: 80 }, titulos: { v: .5, f: 11000, h: 40 },
  plaza: { v: .6, f: 9000, h: 40 }, plazaHabla: { v: .2, f: 5200, h: 60 }, llega: { v: .16, f: 3000, h: 80 }, terraza: { v: .2, f: 4200, h: 70 },
  corro: { v: .26, f: 6000, h: 60 }, duelo: { v: .5, f: 6000, h: 60 }, recuerdo: { v: 0, f: 700, h: 120, calla: true }, callaPlaza: { v: 0, f: 1200, h: 100, calla: true },
  paseo: { v: .2, f: 3200, h: 110 }, parque: { v: .13, f: 1500, h: 240 }, banco: { v: .1, f: 1250, h: 280 }, nada: { v: .075, f: 1100, h: 300 },
  cocina: { v: .13, f: 640, h: 70 }, calla: { v: 0, f: 600, h: 100, calla: true }, tablado: { v: .75, f: 10000, h: 40 }, tabladoHabla: { v: .22, f: 5600, h: 60 }, tabladoTema: { v: .42, f: 8000, h: 50 },
  noche: { v: .16, f: 1700, h: 200 }, despedida: { v: .5, f: 5200, h: 70 }, rejilla: { v: 0, f: 900, h: 80 }, cartel: { v: .5, f: 10000, h: 40 }, fin: { v: 0, f: 900, h: 80, calla: true } };
const CHA_CV = { bus: null, de: null, lug: 'plaza', q: .5, compas: 1,
  /* los acordes: [la tónica del bombardino, su quinta, las dos notas del «pa» de las trompetas] */
  ac: { F: [53, 48, [69, 72]], C7: [48, 43, [70, 76]], Dm: [50, 45, [69, 74]], C: [48, 43, [67, 72]], Bb: [46, 41, [70, 74]], A: [45, 40, [69, 73]], F7: [53, 48, [69, 75]] },
  pc: { F: [5, 9, 0], C7: [0, 4, 7, 10], Dm: [2, 5, 9], C: [0, 4, 7], Bb: [10, 2, 5], A: [9, 1, 4], F7: [5, 9, 0, 3] },   /* las notas de cada acorde */
  FA: [0, 2, 4, 5, 7, 9, 10], SIB: [10, 0, 2, 3, 5, 7, 9],
  /* las frases: n compases · arm: el acorde de cada compás (o los dos, uno por tiempo) · mel / seg / con: [corchea desde el principio de la frase (4 por compás; admite medias), nota, corcheas]
     (seg: lo que la segunda trompeta toca por su cuenta; con: el contracanto del bombardino) · esc: la escala para las terceras de la segunda (sin ella no hace terceras: hace el «pa») */
  fr: {
    L: { n: 2, arm: ['C7', 'C7'], esc: null, mel: [[0, 72, 1], [1, 72, .5], [1.5, 72, .5], [2, 76, 1], [3, 79, 1], [4, 79, .5], [4.5, 81, .5], [5, 82, 1], [6, 84, 2]],
      seg: [[0, 67, 1], [1, 67, .5], [1.5, 67, .5], [2, 72, 1], [3, 76, 1], [4, 76, .5], [4.5, 77, .5], [5, 79, 1], [6, 79, 2]] },
    A: { n: 8, arm: ['F', 'F', 'C7', 'C7', 'C7', 'F', 'C7', 'F'], esc: 'FA', mel: [[0, 72, 1.5], [1.5, 77, .5], [2, 81, 1], [3, 77, 1], [4, 81, 2], [6, 79, 1], [7, 77, 1], [8, 76, 1.5], [9.5, 79, .5], [10, 82, 1], [11, 79, 1],
      [12, 82, 2], [14, 81, 1], [15, 79, 1], [16, 76, 1], [17, 77, 1], [18, 79, 1], [19, 82, 1], [20, 84, 2], [22, 81, 1], [23, 77, 1], [24, 79, 1], [25, 82, .5], [25.5, 81, .5], [26, 79, 1], [27, 76, 1], [28, 77, 2]] },
    B: { n: 8, arm: ['Dm', 'Dm', 'C', 'C', 'Bb', 'Bb', 'A', ['A', 'C7']], esc: null, mel: [[0, 74, 1], [1, 77, 1], [2, 81, 1.5], [3.5, 79, .5], [4, 77, 1], [5, 76, .5], [5.5, 77, .5], [6, 74, 2], [8, 72, 1], [9, 76, 1], [10, 79, 1.5], [11.5, 77, .5],
      [12, 76, 1], [13, 74, .5], [13.5, 76, .5], [14, 72, 2], [16, 70, 1], [17, 74, 1], [18, 77, 1.5], [19.5, 76, .5], [20, 74, 1], [21, 72, .5], [21.5, 74, .5], [22, 70, 2],
      [24, 69, .5], [24.5, 70, .5], [25, 73, .5], [25.5, 76, .5], [26, 79, .5], [26.5, 76, .5], [27, 73, .5], [27.5, 70, .5], [28, 69, 2], [30, 72, 1], [31, 76, 1]],
      seg: [[24, 57, .5], [24.5, 58, .5], [25, 61, .5], [25.5, 64, .5], [26, 67, .5], [26.5, 64, .5], [27, 61, .5], [27.5, 58, .5], [28, 64, 2]] },
    C: { n: 8, arm: ['Bb', 'Bb', 'F7', 'F7', 'F7', 'F7', 'Bb', ['Bb', 'C7']], esc: 'SIB', mel: [[0, 74, 2], [2, 77, 2], [4, 82, 3], [7, 81, 1], [8, 79, 2], [10, 75, 2], [12, 77, 4], [16, 72, 2], [18, 75, 2], [20, 81, 3], [23, 79, 1], [24, 77, 2], [26, 74, 2],
      [28, 70, 2], [30, 72, 1], [31, 76, 1]], con: [[5, 58, 1], [6, 62, 1], [7, 65, 1], [13, 57, 1], [14, 60, 1], [15, 63, 1], [21, 60, 1], [22, 63, 1], [23, 65, 1]] },
    D: { n: 8, arm: ['F', 'C7', 'C7', 'F', 'F', 'Bb', ['F', 'C7'], 'F'], esc: 'FA', mel: [[0, 77, .5], [.5, 77, .5], [1, 77, 1], [4, 79, .5], [4.5, 79, .5], [5, 79, 1], [8, 82, 1], [9, 81, 1], [10, 79, 1], [11, 76, 1], [12, 77, 1], [13, 81, 1], [14, 84, 2],
      [16, 84, .5], [16.5, 86, .5], [17, 84, 1], [18, 81, 2], [20, 82, .5], [20.5, 84, .5], [21, 82, 1], [22, 79, 2], [24, 77, 1], [25, 81, 1], [26, 79, 1], [27, 76, 1], [28, 77, 2]],
      seg: [[2, 72, .5], [2.5, 72, .5], [3, 72, 1], [6, 76, .5], [6.5, 76, .5], [7, 76, 1]] },
    Z: { n: 2, arm: ['C7', 'F'], esc: 'FA', mel: [[0, 84, .5], [.5, 82, .5], [1, 81, .5], [1.5, 79, .5], [2, 77, .5], [2.5, 76, .5], [3, 74, .5], [3.5, 72, .5], [4, 77, 1]] } } };
/* el bus de la charanga: entrada → quita graves → quita agudos → volumen → la música. Se rehace cuando el motor rehace sus buses (al saltar) y nace ya en su sitio */
function chaBusCV() { const C = CHA_CV; if (C.bus && C.de === AU.bM) return C.bus; const ac = AU.ac, en = ac.createGain(), hp = ac.createBiquadFilter(), lp = ac.createBiquadFilter(), g = ac.createGain(), L = LUG_CV[C.lug] || LUG_CV.plaza;
  hp.type = 'highpass'; hp.Q.value = .5; hp.frequency.value = L.h; lp.type = 'lowpass'; lp.Q.value = .6; lp.frequency.value = L.f; g.gain.value = L.v;
  en.connect(hp); hp.connect(lp); lp.connect(g); g.connect(AU.bM); C.bus = en; C.hp = hp; C.lp = lp; C.g = g; C.de = AU.bM; return en; }
/* una trompeta de 8 bits: onda cuadrada que llega a la nota desde un pelo más abajo, con el vibrato tarde. o.onda ('pulse': la segunda) · o.falla (se le rompe la nota) ·
   o.suave (entra despacio: las notas tenidas de lejos) · o.dest */
function chaTrompetaCV(n, at, dur, v = 1, o = {}) { const ac = AU.ac, os = ac.createOscillator(), g = ac.createGain(), vib = ac.createOscillator(), vg = ac.createGain(), f = NT(n), d = Math.max(.07, dur), pk = .034 * v, atk = o.suave ? Math.min(.18, d * .3) : .012;
  oscW(os, o.onda || 'square'); os.frequency.setValueAtTime(f * (o.falla ? .93 : .985), at); os.frequency.exponentialRampToValueAtTime(f, at + (o.falla ? .08 : .03));
  if (o.falla) { os.frequency.setValueAtTime(f, at + d * .4); os.frequency.exponentialRampToValueAtTime(f * 1.335, at + d * .44); os.frequency.setValueAtTime(f * 1.335, at + d * .52); os.frequency.exponentialRampToValueAtTime(f * .69, at + d * .62); os.frequency.exponentialRampToValueAtTime(f * .45, at + d); }
  vib.frequency.value = 5.6; vg.gain.setValueAtTime(0, at); vg.gain.setValueAtTime(0, at + Math.min(.18, d * .6)); vg.gain.linearRampToValueAtTime(o.falla ? 45 : 13, at + d); vib.connect(vg); vg.connect(os.detune);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + atk); g.gain.linearRampToValueAtTime(pk * .8, at + atk + Math.min(.07, d * .2)); g.gain.setValueAtTime(pk * .8, at + d * .82); g.gain.linearRampToValueAtTime(0, at + d);
  os.connect(g); g.connect(o.dest || chaBusCV()); os.start(at); vib.start(at); os.stop(at + d + .03); vib.stop(at + d + .03); }
/* el bombardino: triángulo con un poco de sierra, redondo */
function chaBombardinoCV(n, at, dur, v = 1, dest) { const ac = AU.ac, f = NT(n), d = Math.max(.08, dur), g = ac.createGain(), lp = ac.createBiquadFilter(), pk = .07 * v; lp.type = 'lowpass'; lp.frequency.value = Math.min(1500, f * 6); lp.Q.value = .6;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + .02); g.gain.setValueAtTime(pk, at + d * .8); g.gain.linearRampToValueAtTime(0, at + d); lp.connect(g); g.connect(dest || chaBusCV());
  for (const [tp, k] of [['triangle', 1], ['sawtooth', .2]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; os.frequency.setValueAtTime(f * .97, at); os.frequency.exponentialRampToValueAtTime(f, at + .04); og.gain.value = k; os.connect(og); og.connect(lp); os.start(at); os.stop(at + d + .03); } }
function chaBomboCV(at, v = 1, dest) { const d = dest || chaBusCV(); tone(112, at, .2, .17 * v, 'sine', 50, d, .006); tone(224, at, .05, .03 * v, 'triangle', 120, d, .003); noiseHit(at, .03, { type: 'lowpass', f: 900, vol: .05 * v, dest: d }); }
function chaPlatilloCV(at, v = 1, abierto = false, dest) { const d = dest || chaBusCV(); noiseHit(at, abierto ? .75 : .1, { type: 'highpass', f: 5400, vol: (abierto ? .05 : .04) * v, dest: d }); noiseHit(at, abierto ? .3 : .05, { type: 'bandpass', f: 3500, q: 1.2, vol: .028 * v, dest: d }); }
function chaCajaCV(at, v = 1, dest) { const d = dest || chaBusCV(); noiseHit(at, .07, { type: 'bandpass', f: 2100, q: .8, vol: .055 * v, dest: d }); tone(190, at, .05, .022 * v, 'triangle', 150, d, .003); }
/* un redoble de caja que crece de v0 a v1 (por el bus de la charanga) y se para en seco */
function chaRedobleCV(at, dur, v0 = .2, v1 = .8, dest) { const d = dest || chaBusCV(), n = Math.max(2, Math.round(dur * 22)); for (let k = 0; k < n; k++) { const u = k / n, w = v0 + (v1 - v0) * u * u; noiseHit(at + k * dur / n, .05, { type: 'highpass', f: 1700, vol: .008 + .06 * w, dest: d }); if (k % 2 === 0) tone(185, at + k * dur / n, .03, .012 * w, 'triangle', 150, d, .002); } }
/* la tercera de abajo de una nota, dentro de la escala */
function chaTerceraCV(n, esc) { const en = x => esc.includes(((x % 12) + 12) % 12); return en(n - 3) ? n - 3 : en(n - 4) ? n - 4 : n - 3; }
/* lo que toca la segunda trompeta debajo de una nota de la primera: si la nota es del acorde, la nota del acorde que le queda a una tercera (o, si no hay, a una sexta); si es de paso, su tercera */
function chaSegundaCV(n, nom, esc) { const pc = CHA_CV.pc[nom], es = x => pc.includes(((x % 12) + 12) % 12); if (!es(n)) return chaTerceraCV(n, esc); for (const d of [3, 4, 8, 9, 5]) if (es(n - d)) return n - d; return chaTerceraCV(n, esc); }
/* un tiempo (medio compás) de la charanga: F la frase, k el compás dentro de ella, j el tiempo (0 o 1), niv la manera de tocar, v, d el destino, hasta (segundos desde `at`: lo que
   empiece después no se toca) */
function chaTiempoCV(at, F, k, j, niv, v, d, hasta = 9) { const T = CHA_CV, q = T.q, e8 = q / 2, arm = F.arm[k], nom = Array.isArray(arm) ? arm[j] : arm, [raiz, quinta, pa] = T.ac[nom], cambia = Array.isArray(arm), fuerte = niv >= 4 ? 1.15 : niv >= 3 ? 1 : .85;
  const en = x => x >= k * 4 + j * 2 - 1e-6 && x < k * 4 + j * 2 + 2 - 1e-6, donde = x => (x - k * 4 - j * 2) * e8, ok = x => donde(x) < hasta - .005, id = k * 2 + j;
  chaBomboCV(at, (j ? .6 : 1) * fuerte * v, d); chaBombardinoCV(j && !cambia ? quinta : raiz, at, q * .62, .8 * fuerte * v, d);
  if (e8 < hasta) chaPlatilloCV(at + e8, (niv >= 4 ? .9 : niv >= 2 ? .6 : .45) * v, false, d);
  if (niv >= 4) for (const [x, w] of [[0, .7], [e8, .5], [e8 * 1.5, .35]]) if (x < hasta) chaCajaCV(at + x, w * v, d);
  if (niv === 1.5) for (const [x, n, l] of F.mel) if (en(x) && ok(x)) chaBombardinoCV(n - 12, at + donde(x) + .01, l * e8 * .92, .95 * v, d);   /* canta el bombardino */
  if (niv >= 2) { for (const [x, n, l] of F.mel) if (en(x) && ok(x)) chaTrompetaCV(n, at + donde(x) + .012 * hsh(x, id + 11), l * e8 * .9, (niv >= 4 ? 1.1 : niv >= 3 ? .95 : .85) * v, { dest: d });
    if (F.con) for (const [x, n, l] of F.con) if (en(x) && ok(x)) chaBombardinoCV(n, at + donde(x), l * e8 * .9, .7 * v, d); }
  if (niv >= 3) { const tarde = x => .014 + .02 * hsh(x, id + 13), seg = F.seg || [];
    for (const [x, n, l] of seg) if (en(x) && ok(x)) chaTrompetaCV(n - .08, at + donde(x) + tarde(x), l * e8 * .9, .8 * v, { onda: 'pulse', dest: d });
    if (F.esc) { for (const [x, n, l] of F.mel) if (en(x) && ok(x) && !seg.some(([y, , m]) => x >= y - 1e-6 && x < y + m)) chaTrompetaCV(chaSegundaCV(n, nom, T[F.esc]) - .08, at + donde(x) + tarde(x), l * e8 * .88, .68 * v, { onda: 'pulse', dest: d }); }
    else if (!seg.some(([y]) => en(y)) && e8 < hasta) for (const n of pa) chaTrompetaCV(n - .08, at + e8 + tarde(id), e8 * .5, .5 * v, { onda: 'pulse', dest: d }); } }
/* LA CHARANGA, de a a b (los dos, segundos enteros: el uno de cada compás). plan: [[frase, manera, compases], …] (sin frase: descanso; sin compases: la frase entera; si se acaba
   antes de b, vuelve a empezar). o.v · o.fin: 'pun' (chin en b − 0,5 y ¡pún! en b: la banda acaba) · 'deja' (se quedan sin tocar de uno en uno: una trompeta suelta una nota tarde
   y el bombo da dos golpes más él solo) · 'corta' (SE CORTA EN SECO en b, que no hace falta que sea entero, a media nota) · nada (se calla al acabar el compás) · o.vFin */
function chaTocaCV(E, a, b, plan, o = {}) { const v = o.v ?? 1, fin = o.fin, corta = fin === 'corta', tope = fin === 'pun' ? b - .5 : b; let c = 0, niv0 = 2, vueltas = 0;
  while (a + c < tope - .01 && vueltas++ < 40) for (const [fr, niv, nC] of plan) { const F = fr ? CHA_CV.fr[fr] : null, n = nC ?? (F ? F.n : 8);
    if (F && niv) { niv0 = niv; for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const te = a + c + k + j * .5; if (te >= tope - .01) break;
      E.push([te, at => chaTiempoCV(at, F, k % F.n, j, niv, v, corta && b - te < 2.5 ? destCorteTN(at + (b - te), chaBusCV()) : chaBusCV(), tope - te)]); } }
    c += n; if (a + c >= tope - .01) break; }
  const w = v * (o.vFin ?? 1);
  if (fin === 'pun') E.push([b - .5, at => sonChinPunCV(at, w * (niv0 >= 4 ? 1.1 : niv0 >= 3 ? .95 : .8), { dt: .5 })]);
  if (fin === 'deja') { E.push([b, at => { chaBomboCV(at, .7 * w); chaBombardinoCV(48, at, .3, .6 * w); chaTrompetaCV(71.7, at + .13, .2, .5 * w, { onda: 'pulse', falla: true }); }]); E.push([b + .5, at => chaBomboCV(at, .4 * w)]); } }
/* ¡chin-pún!: el chin (platillo, caja y la dominante) en `at` y el pún (bombo, platillo abierto y la tónica) o.dt después (0,3). o.falla: a la primera trompeta se le rompe la
   nota del pún · o.grande: con su ta-ta-ta delante y el acorde largo (el primer premio) */
function sonChinPunCV(at, v = 1, o = {}) { const d = chaBusCV(), z = at + (o.dt ?? .3), largo = o.grande ? .85 : o.falla ? .8 : .38;
  if (o.grande) for (let k = 0; k < 3; k++) { chaTrompetaCV(72, at - .375 + k * .125, .1, .8 * v); chaTrompetaCV(66.92, at - .375 + k * .125, .1, .6 * v, { onda: 'pulse' }); chaCajaCV(at - .375 + k * .125, .6 * v, d); }
  chaPlatilloCV(at, .8 * v, false, d); chaCajaCV(at, .8 * v, d); chaBombardinoCV(48, at, .18, .8 * v, d); chaTrompetaCV(76, at, .15, .8 * v); chaTrompetaCV(69.92, at, .15, .7 * v, { onda: 'pulse' });
  chaBomboCV(z, 1.1 * v, d); chaPlatilloCV(z, v, true, d); chaBombardinoCV(41, z, largo, .9 * v, d); chaBombardinoCV(53, z, largo, .5 * v, d);
  chaTrompetaCV(o.falla ? 81 : 77, z, largo, v, { falla: o.falla }); chaTrompetaCV(71.92, z + .015, o.falla ? .38 : largo, .75 * v, { onda: 'pulse' }); if (o.grande) chaTrompetaCV(81, z, largo, .7 * v); }
/* ---------- el tema de la Copia, acompañado ---------- */
/* lo que la charanga le pone debajo al tema de la Copia (que empieza en a y dura cuatro compases de 2,4 s; ella no cambia una nota). o.nivel: 'dos' (dos acordes tenidos, fa y do: el
   paseo) · 'banda' (la banda entera, a su paso: bombo en el uno y el tres, platillo en el dos y el cuatro, el «pa» de las trompetas a contratiempo y, al final, la cadencia que ella
   no toca: do7 y ¡FA! en a + 9,6) · 'noche' (lo mismo, casi sin percusión: notas tenidas) · 'cartel' (la banda entera y la caja). o.v */
function acompCopiaCV(E, a, o = {}) { const q = TEMACOP_SV.q, e8 = q / 2, bar = q * 4, v = o.v ?? 1, niv = o.nivel || 'banda', fin = a + 4 * bar, put = (t, f) => E.push([t, f]);
  const AC = [['F', 'F'], ['F', 'F'], ['C', 'C'], ['Bb', 'C7']], sus = { F: [69, 72], C: [67, 72], Bb: [70, 74], C7: [70, 76] };
  if (niv === 'dos') { put(a, at => { chaTrompetaCV(69, at, 2 * bar - .2, .5 * v, { suave: true }); chaTrompetaCV(71.92, at, 2 * bar - .2, .42 * v, { suave: true, onda: 'pulse' }); chaBombardinoCV(53, at, 2 * bar - .2, .5 * v); });
    put(a + 2 * bar, at => { chaTrompetaCV(67, at, bar - .15, .5 * v, { suave: true }); chaTrompetaCV(71.92, at, bar - .15, .42 * v, { suave: true, onda: 'pulse' }); chaBombardinoCV(48, at, bar - .15, .5 * v); }); return; }
  const noche = niv === 'noche', cartel = niv === 'cartel';
  for (let k = 0; k < 4; k++) for (let c = 0; c < 4; c++) { const t = a + k * bar + c * q, nom = AC[k][c >> 1], [raiz, quinta] = CHA_CV.ac[nom], pa = sus[nom], ultimo = k === 3 && c >= 2;
    put(t, at => { const d = chaBusCV();
      if (noche) { if (c === 0) chaBomboCV(at, .4 * v, d); if (c % 2 === 0) { chaBombardinoCV(c && AC[k][0] === AC[k][1] ? quinta : raiz, at, q * 1.9, .55 * v, d); chaTrompetaCV(pa[0], at, q * 1.9, .34 * v, { suave: true }); chaTrompetaCV(pa[1] - .08, at, q * 1.9, .28 * v, { suave: true, onda: 'pulse' }); } return; }
      if (c % 2 === 0) { chaBomboCV(at, (c ? .7 : 1) * v, d); chaBombardinoCV(c && nom !== 'C7' ? quinta : raiz, at, q * .7, .85 * v, d); } else chaPlatilloCV(at, .6 * v, false, d);
      if (cartel) for (const [x, w] of [[0, .6], [e8, .4], [e8 * 1.5, .3]]) chaCajaCV(at + x, w * v, d);
      if (ultimo) chaTrompetaCV([72, 76, 79, 82][(c - 2) * 2], at, e8 * .85, .85 * v);                                                   /* la subida a la cadencia: do · mi · sol · si bemol */
      else { chaTrompetaCV(pa[0], at + e8, e8 * .5, .6 * v); chaTrompetaCV(pa[1] - .08, at + e8 + .018, e8 * .5, .5 * v, { onda: 'pulse' }); }
      if (ultimo) { chaTrompetaCV([72, 76, 79, 82][(c - 2) * 2 + 1], at + e8, e8 * .85, .85 * v); if (c === 3) { chaPlatilloCV(at + e8, .7 * v, false, d); chaCajaCV(at + e8, .7 * v, d); } } }); }
  put(fin, at => { const d = chaBusCV();                                                                                                  /* ¡FA! */
    if (noche) { chaBombardinoCV(41, at, 2.6, .5 * v, d); chaBombardinoCV(53, at, 2.6, .4 * v, d); chaTrompetaCV(69, at, 2.4, .36 * v, { suave: true }); chaTrompetaCV(71.92, at, 2.4, .3 * v, { suave: true, onda: 'pulse' }); chaBomboCV(at, .5 * v, d); chaPlatilloCV(at, .35 * v, true, d); return; }
    chaBomboCV(at, 1.15 * v, d); chaPlatilloCV(at, v, true, d); chaCajaCV(at, .8 * v, d); chaBombardinoCV(41, at, 1.1, v, d); chaBombardinoCV(53, at, 1.1, .5 * v, d); chaTrompetaCV(81, at, 1.0, .9 * v); chaTrompetaCV(77, at, 1.0, .7 * v); chaTrompetaCV(71.92, at + .015, 1.0, .7 * v, { onda: 'pulse' }); }); }
/* el tema de Ramiro EN MAYOR (RRIFF en fa mayor: sol → sol#, re → re#, y medio tono arriba), al paso de la Copia y sin swing: queda una tercera por encima del tema de ella, nota por
   nota. o.nivel: 'noche' (pequeño: la guitarra sin trémolo y una caja de música) · 'cartel' (su guitarra surf de siempre). Y, con la cadencia de la banda, su última nota: la */
function ramiroMayorCV(E, a, o = {}) { const e8 = TEMACOP_SV.q / 2, v = o.v ?? 1, noche = o.nivel === 'noche', M = n => aMayorCB(n) + 1;
  for (const [s, n, d] of RRIFF) E.push([a + s * e8, at => { const m = M(n), dur = d * e8 * .92; if (noche) { lead(m, at, Math.min(dur, .5), .5 * v, 'pulse12'); mbox(m + 12, at, .3 * v); } else { surf(m, at, dur, .8 * v, d > 1); mbox(m + 12, at, .22 * v); } }]);
  E.push([a + 32 * e8, at => { if (noche) { lead(69, at, .8, .5 * v, 'pulse12'); mbox(81, at, .4 * v); mbox(77, at + .02, .25 * v); } else { surf(69, at, .9, .9 * v, true); mbox(81, at, .4 * v); mbox(89, at + .02, .25 * v); } }]); }
/* ---------- el número del espejo ---------- */
/* cada gesto, su motivo: [segundos desde el gesto, nota]. El de la Copia es el mismo, una octava abajo, cuadrado y con todas las notas iguales */
const ESPEJO_CV = { baja: [[0, 84], [.15, 81], [.3, 77]], salto: [[0, 77], [.1, 84], [.34, 77]], vuelta: [[0, 81], [.09, 82], [.18, 81], [.27, 79], [.36, 81]], asoma: [[0, 84], [.2, 81]], saludo: [[0, 77], [.11, 81], [.22, 84], [.33, 89]] };
function motivoEspejoCV(at, gesto, copia = false, v = 1) { for (const [d, n] of ESPEJO_CV[gesto] || []) { if (copia) notaCopiaSV(n - 12, at + d, .085, .6 * v); else { sonXiloCV(n, at + d, v); pizzMN(n - 12, at + d, .4 * v, .2); } } }
/* un gesto entero: el motivo de Ramiro en t (con el bombo de la banda), el «chuc» y la barra en t + ecoScan, y el motivo de la Copia en t + eco (con el platillo); k: cuál (alterna fa y do7) */
function gestoEspejoCV(E, t, gesto, o = {}) { const v = o.v ?? 1, k = o.k ?? 0, eco = SON_CV.eco, sc = SON_CV.ecoScan;
  E.push([t, at => { motivoEspejoCV(at, gesto, false, v); pizzMN(k % 2 ? 36 : 41, at, .6 * v, .32); chaBomboCV(at, .55 * v); }]);
  E.push([t + sc[0], at => escanerTN(at, .5 * v, sc[1] - sc[0])]);
  E.push([t + eco, at => { motivoEspejoCV(at, gesto, true, v); chaPlatilloCV(at, .45 * v); }]);
  E.push([t + eco + .3, at => { for (const n of (k % 2 ? [64, 70] : [65, 69])) pizzMN(n, at, .26 * v, .18); }]); }
/* ---------- foley ---------- */
/* una lámina de xilófono */
function sonXiloCV(n, at, v = 1) { const f = NT(n); tone(f, at, .22, .055 * v, 'sine', null, AU.bM, .002); tone(f * 3.93, at, .06, .016 * v, 'sine', null, AU.bM, .001); noiseHit(at, .008, { type: 'bandpass', f: Math.min(6000, f * 4), q: 2, vol: .02 * v, dest: AU.bM }); }
/* una palmada (k: de quién: cada uno tiene sus manos) */
function sonPalmaCV(at, v = 1, k = 0) { const p = 1 + .2 * (hsh(k, 3) - .5); for (const [d, f, w] of [[0, 1150, 1], [.007, 1750, .8], [.015, 2500, .5]]) noiseHit(at + d, .045, { type: 'bandpass', f: f * p, q: 1.3, vol: .085 * v * w }); tone(190 * p, at, .03, .018 * v, 'sine', 120); }
/* n personas dando palmas durante dur, cada una a su aire (la primera, exacta: una palmada cada 0,45 s desde `at`) */
function sonPalmasCV(at, dur, v = 1, n = 1, seed = 0) { for (let j = 0; j < n; j++) { const per = j ? .34 + .16 * hsh(j, seed + 5) : .45, d0 = j ? .05 + .3 * hsh(j, seed + 7) : 0;
    for (let d = d0, k = 0; d < dur - .02; k++) { sonPalmaCV(at + d, v * (j ? .55 + .35 * hsh(j, seed + 9) : 1), j + seed); d += per * (j ? 1 + .08 * (hsh(k, j + seed) - .5) : 1); } } }
/* el aplauso de la plaza: muchas palmas a la vez. o.sube / o.baja (segundos de entrada y de salida) · o.n (cuánta gente: 1) */
function sonAplausoCV(at, dur, v = 1, o = {}) { const su = Math.min(o.sube ?? .4, dur * .5), ba = Math.min(o.baja ?? 1, dur * .6), env = d => Math.min(1, d / su) * Math.min(1, (dur - d) / ba), dens = (o.n ?? 1) * 34;
  ruidoMN(at, dur, { type: 'bandpass', f: 1900, q: .6, vol: .022 * v, atk: su, rel: ba }); ruidoMN(at, dur, { type: 'highpass', f: 4200, vol: .007 * v, atk: su, rel: ba });
  for (let d = 0, k = 0; d < dur - .03; k++) { const e = env(d); noiseHit(at + d, .04, { type: 'bandpass', f: 950 + hsh(k, 61) * 1900, q: 1.3, vol: .045 * v * (.25 + .75 * e) * (.5 + .5 * hsh(k, 63)) }); d += (.5 + hsh(k, 65)) / (dens * (.2 + .8 * e)); } }
/* las risas del corro: n vecinos, cada uno con su «ja, ja, ja» (que baja y se apaga) */
function sonRisasCV(at, dur, v = 1, n = 4) { for (let j = 0; j < n; j++) { const f0 = 250 + hsh(j, 71) * 330, rate = 5.2 + hsh(j, 73) * 2.2, st = at + hsh(j, 75) * Math.min(.3, dur * .3), tp = ['triangle', 'square', 'pulse'][j % 3];
    for (let k = 0; st + k / rate < at + dur; k++) { const u = k / (rate * dur), f = f0 * (1.12 - .3 * u) * (k ? 1 : 1.15); tone(f, st + k / rate, .09, .018 * v * (1 - .55 * u) * (tp === 'triangle' ? 1.6 : 1), tp, f * .78, AU.bS, .008); noiseHit(st + k / rate, .05, { type: 'bandpass', f: f * 3.2, q: 3, vol: .01 * v * (1 - .5 * u) }); } } }
/* «¡Oooh!»: siete vecinos a la vez, cada uno en su nota, que suben y vuelven */
function sonOohCV(at, v = 1, dur = 1.1) { const ac = AU.ac, bp = ac.createBiquadFilter(), g = ac.createGain(), pk = .014 * v; bp.type = 'bandpass'; bp.Q.value = 1.1; bp.frequency.setValueAtTime(520, at); bp.frequency.linearRampToValueAtTime(780, at + dur * .45); bp.frequency.linearRampToValueAtTime(480, at + dur);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(pk, at + dur * .3); g.gain.setValueAtTime(pk, at + dur * .6); g.gain.linearRampToValueAtTime(0, at + dur); bp.connect(g); g.connect(AU.bS);
  for (let j = 0; j < 7; j++) { const os = ac.createOscillator(), f = 170 + hsh(j, 81) * 260, d0 = hsh(j, 83) * .12; os.type = j % 2 ? 'sawtooth' : 'triangle'; os.frequency.setValueAtTime(f, at + d0); os.frequency.linearRampToValueAtTime(f * (1.32 + .12 * hsh(j, 85)), at + dur * .5); os.frequency.linearRampToValueAtTime(f * 1.05, at + dur); os.connect(bp); os.start(at + d0); os.stop(at + dur + .05); }
  ruidoMN(at, dur, { type: 'bandpass', f: 700, q: .8, vol: .01 * v, atk: dur * .3, rel: dur * .4, brown: true }); }
/* el plato de papel que resbala por el suelo: va (sube de tono) o, con vuelta, vuelve (baja); y se para */
function sonPlatoCV(at, v = 1, vuelta = false) { noiseHit(at, .26, { type: 'bandpass', f: vuelta ? 2300 : 1400, f2: vuelta ? 1300 : 2400, q: 2.2, vol: .05 * v, atk: .05 }); noiseHit(at, .26, { type: 'highpass', f: 5000, vol: .012 * v, atk: .06 }); noiseHit(at + .27, .012, { type: 'bandpass', f: 1700, q: 3, vol: .035 * v }); }
/* los patos del estanque: n, cada uno con su voz (alguno repite) */
function sonPatosCV(at, v = 1, n = 3) { let d = 0; for (let k = 0; k < n; k++) { quack(at + d, v * (.6 + .4 * hsh(k, 91)), 330 + hsh(k, 93) * 180); if (hsh(k, 95) > .5) quack(at + d + .17, v * .5, 360 + hsh(k, 97) * 150); d += .38 + .4 * hsh(k, 99); } }
/* una paloma: cu-cuuu-cu (1,1 s) */
function sonPalomaCV(at, v = 1) { const ac = AU.ac; for (const [d, l, f0, f1] of [[0, .22, 400, 430], [.3, .5, 440, 395], [.88, .2, 400, 380]]) { const os = ac.createOscillator(), g = ac.createGain(), am = ac.createGain(), lf = ac.createOscillator(), lg = ac.createGain(), a0 = at + d, pk = .02 * v;
    os.type = 'sine'; os.frequency.setValueAtTime(f0, a0); os.frequency.linearRampToValueAtTime(f1, a0 + l); lf.type = 'sine'; lf.frequency.value = 27; am.gain.value = .6; lg.gain.value = .4; lf.connect(lg); lg.connect(am.gain);
    g.gain.setValueAtTime(0, a0); g.gain.linearRampToValueAtTime(pk, a0 + .05); g.gain.setValueAtTime(pk, a0 + l * .7); g.gain.linearRampToValueAtTime(0, a0 + l); os.connect(am); am.connect(g); g.connect(AU.bS); os.start(a0); lf.start(a0); os.stop(a0 + l + .03); lf.stop(a0 + l + .03); } }
/* la campana del reloj de la torre (que atrasa): un la un poco bajo, con su zumbido y sus parciales que no casan */
function sonCampanaCV(at, v = 1) { const f0 = 218; for (const [m, k, d] of [[.5, .35, 2.6], [1, 1, 2.2], [1.19, .55, 1.6], [1.5, .3, 1.2], [2.02, .6, 1.4], [2.52, .25, .9], [3.03, .18, .7], [4.2, .1, .45]]) tone(f0 * m, at, d, .03 * k * v, 'sine', f0 * m * .996); noiseHit(at, .04, { type: 'bandpass', f: 1400, q: 1, vol: .05 * v }); tone(f0 * 1.012, at + .02, 1.8, .01 * v, 'sine'); }
/* la masa madre: una burbuja gorda, que sube despacio y revienta flojo */
function sonBurbujaCV(at, v = 1) { const f = 150 + hsh(at, 3) * 90; tone(f, at, .13, .05 * v, 'sine', f * 2.1); tone(f * 2.4, at + .1, .03, .012 * v, 'sine', f * 3.4); noiseHit(at + .11, .012, { type: 'bandpass', f: 1500, q: 2, vol: .02 * v }); }
/* un puñado de confeti: casi nada */
function sonConfetiCV(at, v = 1) { noiseHit(at, .3, { type: 'highpass', f: 6200, vol: .014 * v, atk: .1 }); for (let k = 0; k < 5; k++) noiseHit(at + .12 + hsh(k, at) * .5, .01, { type: 'bandpass', f: 4200 + hsh(k, 7) * 2500, q: 5, vol: .012 * v }); }
/* plop: el ala aprieta la esquina contra la cartulina y el aire sale de debajo del plástico */
function sonPlopCV(at, v = 1) { tone(520, at, .07, .08 * v, 'sine', 150, AU.bS, .002); tone(1040, at, .03, .02 * v, 'sine', 400, AU.bS, .001); noiseHit(at, .012, { type: 'bandpass', f: 1300, q: 2, vol: .05 * v }); thump(at + .005, .1 * v, 170); noiseHit(at + .05, .12, { type: 'bandpass', f: 3000, f2: 2000, q: 8, vol: .018 * v, atk: .03 }); }
/* una llamita que crepita (dur ≤ 0,9); con sube, pregunta */
function sonLlamaCV(at, dur = .6, v = 1, sube = false) { const d = Math.min(.9, dur); noiseHit(at, d, { type: 'bandpass', f: 500, f2: sube ? 1700 : 900, q: .9, vol: .03 * v, atk: d * .4 }); for (let k = 0; k < d * 14; k++) noiseHit(at + hsh(k, at) * d, .012, { type: 'highpass', f: 3500 + hsh(k, 5) * 2500, vol: .028 * v * hsh(k, 9) }); }
/* Piloto abre los ojos dentro del farol: la llama, y dos notas (una por ojo) */
function sonFarolCV(at, v = 1) { sonLlamaCV(at, .5, v, true); tone(660, at + .12, .25, .02 * v, 'sine', 880); tone(988, at + .34, .4, .018 * v, 'sine', 1046); }
/* el farol de latón, que se posa en el suelo (o se coge por el asa, más flojo) */
function sonFarolPosaCV(at, v = 1) { thump(at, .1 * v, 210); for (const [f, k, d] of [[1480, .028, .35], [2210, .016, .25], [3350, .007, .15]]) tone(f, at, d, k * v, 'sine', f * .995); noiseHit(at, .015, { type: 'bandpass', f: 2600, q: 3, vol: .045 * v }); tone(1480, at + .09, .15, .007 * v, 'sine'); }
/* los pitidos de un letrero de la Copia que se escribe (n letras) */
function sonPipsCV(at, n = 8, v = 1) { for (let k = 0; k < n; k++) planoSV([1760, 1568, 2093, 1397][k % 4], at + k * .07, .03, .011 * v); }
/* toda una plaza da un paso atrás */
function sonPasoAtrasCV(at, v = 1) { for (let k = 0; k < 16; k++) { const d = hsh(k, 21) * .28; noiseHit(at + d, .05, { type: 'bandpass', f: 500 + hsh(k, 23) * 900, q: 1.6, vol: .03 * v }); tone(90 + hsh(k, 25) * 60, at + d, .07, .025 * v, 'sine', 60); } noiseHit(at, .45, { type: 'bandpass', f: 1500, f2: 800, q: .7, vol: .018 * v, atk: .1 }); }
/* la Copia entra en el estanque: su «tac», un chof pequeño y el agua, que le resbala por el plástico y gotea */
function sonChofCopiaCV(at, v = 1) { tacSV(at, .5 * v, 0, .5); noiseHit(at, .2, { type: 'bandpass', f: 2000, f2: 900, q: .8, vol: .11 * v }); noiseHit(at, .06, { type: 'lowpass', f: 800, vol: .07 * v, brown: true }); splash(at + .02, .5 * v); for (let k = 0; k < 4; k++) gotaSV(at + .35 + k * .22 + hsh(k, 31) * .08, .45 * v * (1 - k * .15)); }
/* el siete: el motor durante dur. o.llega (segundos que tarda en llegar y parar: viene de lejos y baja de vueltas) · o.sale (a los cuántos segundos arranca: sube de vueltas y se
   aleja hasta el final); sin ninguno de los dos, al ralentí */
function sonBusCV(at, dur, v = 1, o = {}) { const ac = AU.ac, lp = ac.createBiquadFilter(), g = ac.createGain(), fin = at + dur, ll = o.llega ?? 0, sa = o.sale == null ? null : at + Math.max(.05, o.sale), pk = .045 * v, ral = pk * .4;
  lp.type = 'lowpass'; lp.frequency.value = 280; lp.Q.value = .8; g.gain.setValueAtTime(0, at);
  if (ll) { g.gain.linearRampToValueAtTime(pk, at + ll * .7); g.gain.linearRampToValueAtTime(ral, at + ll + .3); } else g.gain.linearRampToValueAtTime(ral, at + .4);
  if (sa != null) { g.gain.setValueAtTime(ral, sa); g.gain.linearRampToValueAtTime(pk, Math.min(fin - .1, sa + .9)); g.gain.linearRampToValueAtTime(0, fin); } else { g.gain.setValueAtTime(ral, Math.max(at + ll + .35, fin - 1.5)); g.gain.linearRampToValueAtTime(0, fin); }
  lp.connect(g); g.connect(AU.bS);
  for (const [m, tp, k] of [[1, 'sawtooth', 1], [1.5, 'square', .4], [2.02, 'sawtooth', .3]]) { const os = ac.createOscillator(), og = ac.createGain(); os.type = tp; og.gain.value = k; os.frequency.setValueAtTime((ll ? 80 : 46) * m, at); if (ll) os.frequency.exponentialRampToValueAtTime(46 * m, at + ll);
    if (sa != null) { os.frequency.setValueAtTime(46 * m, sa); os.frequency.exponentialRampToValueAtTime(98 * m, Math.min(fin, sa + 1.7)); } os.connect(og); og.connect(lp); os.start(at); os.stop(fin + .05); }
  ruidoMN(at, dur, { type: 'lowpass', f: 220, vol: .022 * v, vol2: (sa != null ? .03 : .012) * v, brown: true, atk: Math.min(1, dur * .3), rel: Math.min(sa != null ? 2.5 : 1.2, dur * .4) }); }
/* ---------- los instantes exactos (para las escenas) ---------- */
function r2CV(x) { return Math.round(x * 100) / 100; }
const SON_CV = (() => { const P = CVPRO, T = CVTTL, Z = CVPLZ, C = CVCON, M = CVESP, D = CVDEV, S = CVPAS, H = CVHOR, N = CVCNC, R = CVPAR, X = CVEPI, K = CVCAR, q = TEMACOP_SV.q, bar = q * 4, r2 = r2CV;
  const tacs = (t0, n, paso = q) => Array.from({ length: n }, (_, k) => r2(t0 + k * paso)), mas = (t0, Ls) => Ls.map(d => r2(t0 + d)), alza = t => Math.ceil(t - 1e-6);   /* alza: el uno del primer compás de la charanga desde t (un segundo entero) */
  const ttl = alza(T.A + 1), g0 = r2(M.espejo + .24), fuera = alza(N.fuera + .9), temaCnc = r2(N.nocopiado - 4 * bar), temaPar = r2(R.cuac - 4 * bar), car = r2(K.A + .1), tic = r2(H.calor + 1.9), plop = r2(H.aprieta + 2.9);
  const espejo = ['baja', 'salto', 'vuelta', 'asoma', 'saludo'].map((g, k) => [r2(g0 + k * 2 * q), g]);
  const CVPRO_ = { ding: r2(P.parte - 1.45), dings: [r2(P.parte - 1.45), r2(P.hasalido - 1.45)], pulso: r2(P.cien + .4), acorde: r2(P.volvere + .1), tacs: tacs(P.tac + .3, 4), ascensor: r2(P.tac + 2.45),
    bus: r2(P.bus + .1), busPuerta: r2(P.bus + .7), busSale: r2(P.bus + 1.4) };
  const CVTTL_ = { redoble: [r2(T.A + .1), ttl], tema: ttl, compases: tacs(ttl, 9, 1), golpe: ttl + 7 };
  const CVPLZ_ = { charanga0: alza(Z.A), chin: r2(alza(Z.bando - 1) - .5), bando: alza(Z.bando - 1), vuelve: alza(Z.ramiros), cucuac: r2(Z.cucuac + .05), calla: alza(Z.bus - 1),
    bus: r2(Z.bus + .15), busFrena: r2(Z.bus + .9), puerta: r2(Z.bus + 1.55), tacs: tacs(Z.bus + 2.2, 3), tacsCentro: tacs(Z.bus + 2.2 + 3 * q, 9), tema: r2(Z.bus + 2.2), busSale: r2(Z.plastico + .3),
    aplauso: [r2(Z.aplauso + .1), r2(Z.nodisfraz + .9)], vuelve2: alza(Z.aplauso + .5), confetis: [r2(Z.aplauso + .3), r2(Z.aplauso + 1.0), r2(Z.aplauso + 1.8), r2(Z.quieta + .4), r2(Z.quieta + 1.6)], cuac: r2(Z.cuac + .35), quieta: r2(Z.quieta + .5) };
  const CVCON_ = { goma: r2(C.goma + .1), pasosTeo: r2(C.farol + .2), farol: r2(C.farol + 1.1), enciendo: r2(C.enciendo + .3), coge: r2(C.porsiacaso + .2), todavia: r2(C.todaviaE + .2) };
  const CVESP_ = { pasos: r2(M.frente + .3), planta: r2(M.frente + 1.9), vision: r2(M.frente + 2.2), calla: alza(M.guardia - 1), guardia: r2(M.guardia + .2), scan1: [r2(M.guardia + .2 + bar), r2(M.guardia + .2 + bar + 2 * q)],
    redoble: [r2(M.dale - .3), r2(M.amaga + 1.95)], amaga: r2(M.amaga + .35), scan2: [r2(M.amaga + .95), r2(M.amaga + 1.95)], quieto: r2(M.amaga + 1.95),
    espejo, eco: q, ecoScan: [.3, .58], ecos: espejo.map(([t]) => r2(t + q)), espejoFin: r2(g0 + 10 * q), risas: espejo.slice(0, 4).map(([t]) => r2(t + q + .35)).concat([r2(g0 + 10 * q)]),
    recuerdo: mas(M.recuerdo + .2, [0, 1.4, 2.8]), ya: r2(M.ya + .3), baja: r2(M.baja + .7), farolSuelo: r2(M.baja + 1.5), bajaC: [r2(M.baja + 1.8), r2(M.baja + 2.5)], vuelve: alza(M.baja + 2.6) };
  const plato = r2(D.bunuelo + 1.0), CVDEV_ = { descanso: alza(D.A - .2), sombrero: r2(D.sombrero + .3), scan: [r2(D.sombrero + 1.0), r2(D.sombrero + 1.9)], saludoC: r2(D.sombrero + 1.9), oh: r2(D.sombrero + 2.15), vuelve0: alza(D.buenos),
    calla: alza(D.blasE - 1), bandeja: r2(D.bunuelo + .3), plato, idas: mas(plato + q, [0, 2 * q, 4 * q]), empujes: mas(plato + 2 * q, [0, 2 * q, 4 * q]), mira: r2(D.mira + .3),
    acepta: r2(D.acepta + .3), queda: r2(D.acepta + .3 + q), palmas: r2(D.acepta + 1.3), vuelve: alza(D.cuentale + .2), cuac: r2(D.cuac + .35), cuec: r2(D.cuec + .1), fin: alza(D.palabrasE) };
  const temaPas = r2(S.calle + .35), CVPAS_ = { tacs: tacs(temaPas, 11), tema: temaPas, acordes: [temaPas, r2(temaPas + 2 * bar)], campana: r2(S.reloj + .5), campanas: mas(S.reloj + .5, [0, .9, 1.8]), vuelve: alza(temaPas + 4 * bar + .3),
    tacsEstanque: tacs(S.estanque + .2, 4), carrerilla: r2(S.chof + .2), chof: r2(S.chof + .9), entraTacs: tacs(S.entra + .3, 3), chofC: r2(S.entra + .3 + 3 * q), patos: r2(S.entra + 2.8),
    sienta: r2(S.banco + .7), banco: r2(S.banco + 1.8), nada: [S.nada, S.lomejor], cuenta: mas(S.nada + 1.2, [0, 1.6, 3.2]), paloma: r2(S.nada + 1.9), agua: r2(S.nada + 3.7) };
  const CVHOR_ = { pan: r2(H.pan + .65), burbuja: r2(H.masa + .6), burbujas: [r2(H.masa + .6), r2(H.masa + 1.5), r2(H.masa + 2.1), r2(H.masa1E + .2), r2(H.masa2E + .2), r2(H.todosCE + .1)], calla: alza(H.calor + .5),
    calor: [r2(H.calor + .3), tic], tic, silencio: [tic, plop], pasosR: r2(H.aprieta + .5), ala: r2(H.aprieta + 1.9), plop, letrero: r2(H.letrero + .2), vuelve: alza(H.letrero + .9) };
  const clavel = r2(N.clavel + .75), palmas = r2(N.clavel + 1.0), CVCNC_ = { charanga0: alza(N.A + .2), calla1: alza(N.doyfeE - 1), redoble: r2(N.tercer - .5),
    redobles: [[r2(N.tercer - .5), r2(N.tercero + .1)], [r2(N.segundo - .2), r2(N.segundoE + .1)], [r2(N.primero - .2), r2(N.premio + .1)]], premios: [r2(N.tercero + .1), r2(N.segundoE + .1), r2(N.premio + .1)], falla: r2(N.tercero + .4),
    cucuac: r2(N.cucuac + .05), aplauso1: r2(N.premio + .25), aplauso1Fin: r2(N.fuera2 - .1), redobleFuera: [r2(N.fuera2E - .1), fuera], fuera, scan: [r2(fuera + .6), r2(fuera + 1.8)], corte: r2(fuera + 2.25),
    pasoAtras: r2(N.silencio + .8), paso: r2(N.paso + .5), pasos: [r2(N.paso + .5), r2(N.paso + 1.0)], sombrero: r2(N.paso + 1.6), sube: r2(N.clavel + .1), clavel,
    palmas, palmasSolas: mas(palmas, [0, .45, .9]), palmasTres: r2(palmas + 1.35), aplauso: [r2(temaCnc), r2(N.graciasCarmen - .3)], tema: temaCnc, chin: r2(temaCnc + 4 * bar - q / 2), final: r2(temaCnc + 4 * bar) };
  const CVPAR_ = { charanga0: alza(R.A + .2), calla: alza(R.cuandoquierasE - .2), motor: r2(R.parada), elige: [r2(R.elige + .35), r2(R.elige + 2.45)], acorde: r2(R.volvere + .1), tacs: tacs(R.sube + .25, 3), vuelve: r2(R.sube + 2.2),
    cuec: r2(R.cuec + .35), cuecR: r2(R.cuecR + .05), puerta: r2(R.sale + .15), sale: r2(R.sale + .95), tema: temaPar, final: r2(temaPar + 4 * bar), cuac: r2(R.cuac + .35) };
  const eH = HILO_MN.q / 4, pasosHilo = Math.max(16, Math.ceil((X.no + 2.4 - X.cien) / eH / 16) * 16);   /* el hilo musical vuelve en el uno de un compás suyo (2,5 s) */
  const CVEPI_ = { hilo: r2(X.cien), ding: r2(X.parte - 1.45), noScan: r2(X.no + .9), hueco: [r2(X.no + .9), r2(X.cien + pasosHilo * eH)], hiloCompas: pasosHilo / 16, torrijas: r2(X.torrijasE + .1), corte: r2(X.noconstaE + .6) };
  const CVCAR_ = { tema: car, compases: mas(car, [0, bar, 2 * bar, 3 * bar]), golpe: r2(car + 4 * bar), boli: [r2(car + 4 * bar - 1.3), r2(car + 4 * bar - .15)] };
  return { tac: q, compas: CHA_CV.compas, negra: CHA_CV.q,                                              /* un «tac» de la Copia (0,6 s) · un compás de la charanga (1 s; el uno, en cada segundo entero) · su negra (0,5 s) */
    espejo, eco: q, ecoScan: [.3, .58], ttlTema: ttl, ttlGolpe: ttl + 7, carTema: car, carGolpe: CVCAR_.golpe, carBoli: CVCAR_.boli,
    /* cuándo toca la banda su pasodoble ([de, a]: compases de 1 s) y cuándo acompaña a la Copia a su paso ([de, a]: negras de 0,6 s desde `de`) */
    charanga: [[ttl, CVPLZ_.bando], [CVPLZ_.vuelve, CVPLZ_.calla], [CVPLZ_.vuelve2, CVESP_.calla], [CVESP_.vuelve, CVDEV_.descanso], [CVDEV_.vuelve0, CVDEV_.calla], [CVDEV_.vuelve, CVDEV_.fin], [CVPAS_.vuelve, CVHOR_.calla],
      [CVHOR_.vuelve, CVCNC_.calla1], [fuera, CVCNC_.corte], [CVPAR_.charanga0, CVPAR_.calla]],
    acompana: [[temaPas, r2(temaPas + 3 * bar)], [temaCnc, r2(temaCnc + 4 * bar + q)], [temaPar, r2(temaPar + 4 * bar + bar)], [car, r2(car + 4 * bar + q)]],
    CVPRO: CVPRO_, CVTTL: CVTTL_, CVPLZ: CVPLZ_, CVCON: CVCON_, CVESP: CVESP_, CVDEV: CVDEV_, CVPAS: CVPAS_, CVHOR: CVHOR_, CVCNC: CVCNC_, CVPAR: CVPAR_, CVEPI: CVEPI_, CVCAR: CVCAR_ }; })();
/* la banda en el segundo t, para quien la dibuje: { toca (0 o 1), fase (compases desde que empezó; el uno, en cada entero), golpe (1 en cada tiempo, y cae a 0 antes del siguiente) } */
function faseCharangaCV(t) { for (const [a, b] of SON_CV.charanga) if (t >= a && t < b) { const f = t - a, u = (t / CHA_CV.q) % 1; return { toca: 1, fase: f, golpe: Math.max(0, 1 - u * 2.2) }; }
  for (const [a, b] of SON_CV.acompana) if (t >= a && t < b) { const f = (t - a) / (2 * SON_CV.tac), u = ((t - a) / SON_CV.tac) % 1; return { toca: 1, fase: f, golpe: Math.max(0, 1 - u * 2.2) }; }
  return { toca: 0, fase: 0, golpe: 0 }; }
/* ---------- la partitura ---------- */
function filmEventsCV() {
  const E = [], at = (t, f) => E.push([t, f]), S = (t, n, dt, f) => { for (let k = 0; k < n; k++) at(t + k * dt, a => f(a, k)); }, Y = SON_CV, q = Y.tac, bar = q * 4, vbar = 3 * 60 / DUPLEX_T.bpm;
  const P = Y.CVPRO, T = Y.CVTTL, Z = Y.CVPLZ, C = Y.CVCON, M = Y.CVESP, D = Y.CVDEV, W = Y.CVPAS, H = Y.CVHOR, N = Y.CVCNC, R = Y.CVPAR, X = Y.CVEPI, K = Y.CVCAR;
  const pasos = (t, n = 3, v = .3, dt = .24, f = 900) => S(t, n, dt, (a, k) => stepTap(a, v * (1 - k * .08), f + k * 60));
  const tacs = (Ls, v = 1, sordo = 0) => Ls.forEach((t, k) => at(t, a => tacSV(a, v, k, sordo)));
  const cuac = (t, v = .8, f = 300) => at(t, a => quack(a, v, f)), cucuac = t => at(t, a => { quack(a, .5, 520); quack(a + .17, .75, 430); });
  const pajaros = (a0, b0, v = .5, cada = 3.2) => { for (let t = a0, k = 0; t < b0; k++) { const tt = t; at(tt, a => chirp(a, v)); t += cada * (.6 + .8 * hsh(k, a0)); } };
  /* ASUNTOS PENDIENTES: la planta 100, de noche: casi nada. El pulso de la Copia, solo (la chapa, cada 2,4 s, sobre su pedal). Ding-dong y el parte. «Volveré.»: un acorde abierto,
     sin tercera (como hace tres semanas). Tac, tac, tac, tac, sobre la moqueta; el ascensor. Abajo, el siete: cierra la puerta y se va. Ding-dong: «Dirección ha salido» */
  temaCopiaSV(E, P.pulso, CVPRO.bus - .1, { sinTema: true, v: .3 }); P.dings.forEach((t, k) => at(t, a => dingMN(a, k ? .6 : .8)));
  at(P.acorde, a => { pad([38, 45, 50, 57, 62], a, 3.2, .45); cuerdasMN([38, 45, 50], a, 2.2, .4, { atk: .3, rel: 1.2 }); });
  tacs(P.tacs, .8, .6); at(P.ascensor, a => { noiseHit(a, .35, { type: 'bandpass', f: 700, f2: 420, q: 1, vol: .05, atk: .1 }); thump(a + .3, .18, 120); });
  at(P.bus, a => sonBusCV(a, CVPRO.END - P.bus - .2, .9, { sale: P.busSale - P.bus })); at(P.busPuerta, a => puertaBusJ(a, .6));
  /* TÍTULOS: un redoble que sale del gris… y LA CHARANGA: la llamada, el paseíllo entero (con el golpe en su sexto compás: el sombrero de cartón cae en la «O») y la coda, que ya
     suena en la plaza y acaba en ¡chin-pún! para que hable el alcalde */
  at(T.redoble[0], a => chaRedobleCV(a, T.redoble[1] - T.redoble[0], .1, .8));
  chaTocaCV(E, T.tema, Z.bando, [['L', 4], ['A', 4], ['Z', 4]], { fin: 'pun' }); at(T.golpe, a => { chaPlatilloCV(a, 1.1, true); chaBomboCV(a, .9); chaCajaCV(a, .9); });
  /* MARTES DE CARNAVAL: el bando, sin música. La charanga vuelve con el barrido de los Ramiros (la del torero, y el estribillo). «¡Cu-cuac!» Llega el siete… y la banda se va
     quedando sin tocar. Frena, abre la puerta: tac, tac, tac: EL TEMA DE LA COPIA, gris y solo, como siempre. Y la plaza aplaude el disfraz: confeti, y la charanga otra vez,
     encima de su último compás. Al final, sola en medio de la plaza, un golpe de chapa debajo del trío */
  chaTocaCV(E, Z.vuelve, Z.calla, [['B', 2], ['D', 3]], { fin: 'deja' }); cucuac(Z.cucuac);
  at(Z.bus, a => sonBusCV(a, Z.busSale - Z.bus + 4.2, .9, { llega: Z.busFrena - Z.bus, sale: Z.busSale - Z.bus })); at(Z.busSale - .6, a => puertaBusJ(a, .45)); at(Z.busFrena, a => frenoJ(a, .5)); at(Z.puerta, a => puertaBusJ(a, .7));
  tacs(Z.tacs, .6); tacs(Z.tacsCentro, .45); temaCopiaSV(E, Z.tema, Z.tema + 4 * bar - .02, { una: true, v: .44 });
  at(Z.aplauso[0], a => sonAplausoCV(a, Z.aplauso[1] - Z.aplauso[0], .9, { sube: .5, baja: 1.3 })); Z.confetis.forEach(t => at(t, a => sonConfetiCV(a, .9)));
  chaTocaCV(E, Z.vuelve2, M.calla, [['A', 3], ['C', 2], ['C', 1.5], ['B', 2], [null, 0, 4], ['D', 2], ['A', 1.5], ['B', 2]], { fin: 'deja' });
  cuac(Z.cuac, .7, 290); at(Z.quieta, a => { chapaMN(a, .2); pedalSV(a, 2.4, .22, 1.0); }); pajaros(CVPLZ.plaza, CVPLZ.bus, .4, 4);
  /* LA VISITA: la terraza: la charanga, a media plaza, debajo de todo. «...Viene a devolver la visita»: la banda descansa. La goma de la Tetera. Teo y el farol: la llamita abre
     los ojos (dos notas). Ramiro lo coge por el asa. «Todavía.»: un golpe de chapa, lejos */
  motivoTP(E, 'tetera', C.goma, .28); pasos(C.pasosTeo, 4, .3, .3, 700); at(C.farol, a => sonFarolCV(a, 1)); at(C.enciendo, a => sonLlamaCV(a, .6, .8, true));
  at(C.coge, a => { sonFarolPosaCV(a, .5); cloth(a, .2, .5); }); at(C.todavia, a => { chapaMN(a, .22); pedalSV(a, 2.2, .22, 1.0); }); pajaros(CVCON.terraza, CVCON.END, .35, 5);
  /* EL ESPEJO: Ramiro llega con el farol; el letrero de la Copia (ORIGINAL: LOCALIZADO). La banda lo ve y se calla. EN GUARDIA: un compás del duelo de hace tres semanas (su tema, con
     todo) y, con el «chuc» y la barra, el mismo compás fotocopiado. La plaza cree que es un número: la caja de la banda redobla; levanta el ala; la barra; ella la levanta… y el
     redoble se para: nadie pega. EL NÚMERO: cinco gestos y sus cinco ecos (gestoEspejoCV), las risas del corro, cada vez más, y ¡chin-pún! Tres viñetas grises: tres notas que bajan
     (re · do · si bemol: su bajo). «...Pegué yo primero.»: nada. Dúplex: su vals, y por detrás, oscuro. Baja el ala; el farol, al suelo; la barra; ella baja la suya. Y la charanga vuelve */
  pasos(M.pasos, 4, .35, .38, 650); at(M.planta, a => stepTap(a, .5, 600)); at(M.vision, a => sonPipsCV(a, 10, .7));
  at(M.guardia - .2, a => { whoosh(a, .2, .3, 500, 1600); cloth(a + .05, .2, .7); }); dueloTN(E, M.guardia, M.scan1[0] + bar - .02, { v: .36, vR: 1.25, forma: [0] });
  at(M.scan1[0], a => escanerTN(a, .9, M.scan1[1] - M.scan1[0])); at(M.redoble[0], a => chaRedobleCV(a, M.redoble[1] - M.redoble[0], .12, .9));
  at(M.amaga - .3, a => whoosh(a, .35, .45, 400, 1800)); at(M.amaga, a => cloth(a, .2, .8)); at(M.scan2[0], a => escanerTN(a, 1, M.scan2[1] - M.scan2[0]));
  M.espejo.forEach(([t, g], k) => gestoEspejoCV(E, t, g, { k })); at(M.espejoFin - .3, a => sonChinPunCV(a, .85, { dt: .3 }));
  M.risas.forEach((t, k) => at(t, a => { if (k < 4) sonRisasCV(a, .7, .4 + .13 * k, 2 + k); else { sonRisasCV(a, 1.2, .95, 7); sonAplausoCV(a + .1, .85, .45, { sube: .15, baja: .5 }); } }));
  M.recuerdo.forEach((t, k) => at(t, a => { papeletaSndSV(a, .45); thump(a + .3, .2, 95 - 8 * k); noiseHit(a + .3, .05, { type: 'bandpass', f: 900, q: 1, vol: .05 }); notaCopiaSV([50, 48, 46][k], a + .3, .8, .34, { f: 800 }); sonPipsCV(a + .55, 5, .45); }));
  valsDuplex(E, CVESP.tresveces - .1, CVESP.tresveces - .1 + vbar - .05, .45); valsDuplexMenorSV(E, CVESP.tejado - .1, CVESP.tejado - .1 + 2 * vbar - .05, .55); valsDuplexMenorSV(E, CVESP.devuelve - .1, CVESP.devuelve - .1 + 2 * vbar - .05, .5);
  at(M.ya, a => sonLlamaCV(a, .5, .7, true)); at(M.baja, a => cloth(a, .35, .8)); at(M.farolSuelo, a => sonFarolPosaCV(a, 1)); at(M.bajaC[0], a => escanerTN(a, .7, M.bajaC[1] - M.bajaC[0]));
  chaTocaCV(E, M.vuelve, D.descanso, [['C', 2]], { fin: 'pun', vFin: .7 });
  /* DEVUELVE: se quita el sombrero (el motivo del saludo); la barra; el pato impreso, sin sombrero (el mismo motivo, una octava abajo): «¡Oooh!». Los buenos días, con el paseíllo
     cantado por el bombardino. EL BUÑUELO: el plato va (dos láminas de xilófono), vuelve (tac, y las mismas dos notas, cuadradas), va, vuelve, va, vuelve. «Se dice gracias»: Rosa
     (dos notas que preguntan) y, con «...Has tardado, Lagos», su tema. El plato va otra vez… y no vuelve. Unas palmas. Y el estribillo, hasta «Con palabras, Lagos» */
  at(D.sombrero, a => { cloth(a, .25, .8); motivoEspejoCV(a + .05, 'saludo', false, .9); }); at(D.scan[0], a => escanerTN(a, .9, D.scan[1] - D.scan[0])); at(D.saludoC, a => motivoEspejoCV(a, 'saludo', true, .9)); at(D.oh, a => sonOohCV(a, 1, 1.1));
  chaTocaCV(E, D.vuelve0, D.calla, [['A', 1.5], ['Z', 2]], { fin: 'pun', vFin: .8 });
  pasos(D.bandeja, 3, .3, .3, 800); at(D.plato, a => { thump(a, .07, 260); noiseHit(a, .03, { type: 'bandpass', f: 1800, q: 2, vol: .04 }); });
  D.idas.forEach(t => at(t, a => { sonPlatoCV(a, .9); sonXiloCV(72, a, .7); sonXiloCV(77, a + .13, .7); pizzMN(41, a, .45, .3); }));
  D.empujes.forEach((t, k) => at(t, a => { tacSV(a, .7, k); sonPlatoCV(a + .04, .9, true); notaCopiaSV(65, a, .085, .45); notaCopiaSV(60, a + .13, .085, .45); }));
  at(D.mira, a => mbox(74, a, .4)); at(D.mira + RO_Q, a => { mbox(76, a, .4); tri(36, a, 1.1, .2); }); temaRosaTP(E, CVDEV.tardado + .15, CVDEV.tardado + .15 + 2 * 3 * RO_Q - .05, { v: .26 });
  at(D.acepta, a => { sonPlatoCV(a, .9); sonXiloCV(72, a, .7); sonXiloCV(77, a + .13, .7); pizzMN(41, a, .45, .3); }); at(D.palmas, a => sonPalmasCV(a, 1.0, .6, 4, 11));
  chaTocaCV(E, D.vuelve, D.fin, [['D', 2], ['Z', 2]], { fin: 'pun', vFin: .8 }); cuac(D.cuac, .8, 300); at(D.cuec, a => cuecMN(a, .8)); at(D.fin - .72, a => escanerTN(a, .5, .72));   /* la última barra: le devuelve el sombrero al pato impreso (la dibuja sceneDevuelveCV) */ pajaros(CVDEV.buenos, CVDEV.END, .35, 5);
  /* EL PASEO: tac, tac, tac: el tema de la Copia otra vez, y la charanga, lejos, LE PONE DOS ACORDES DEBAJO (fa, y do). La campana del reloj, que atrasa. El parque: la banda se oye
     desde muy lejos (el trío, la del torero…). La carrerilla y ¡CHOF! «Tú entra»: tac, tac, tac, chof (pequeño), y gotea. Los patos. El banco: él se sienta; ella se apoya: tac.
     Y NADA: la charanga, muy lejos (el trío: canta el bombardino); una paloma; el agua; tres puntitos del contador */
  W.tacs.forEach((t, k) => at(t, a => tacSV(a, t < CVPAS.almagre - .1 ? .42 : .3, k))); temaCopiaSV(E, W.tema, W.tema + 4 * bar - .02, { una: true, v: .3 });   /* debajo de las dos frases, los «tac» más flojos */ acompCopiaCV(E, W.tema, { nivel: 'dos' }); W.campanas.forEach((t, k) => at(t, a => sonCampanaCV(a, .8 - .12 * k)));
  chaTocaCV(E, W.vuelve, H.calla, [['C', 2], ['B', 2], ['D', 2], ['C', 1.5], ['C', 2], ['A', 2, 6], [null, 0, 2], ['D', 2], ['A', 2], ['B', 2, 6], ['Z', 2]], { fin: 'pun', vFin: .8 });
  tacs(W.tacsEstanque, .4); pasos(W.carrerilla, 3, .4, .22, 700); at(W.chof, a => { chofTN(a, .9); splash(a + .03, .8); bubbles(a + .3, .8, .5); });
  tacs(W.entraTacs, .42); W.entraTacs.slice(2).forEach(t => at(t, a => gotaSV(a + .03, .6))); at(W.chofC, a => sonChofCopiaCV(a, .6)); at(W.patos, a => sonPatosCV(a, .6, 4));
  at(W.sienta, a => { cloth(a, .3, .6); creak(a + .15, .25); }); at(W.banco, a => { tacSV(a, .55, 0, .2); tone(170, a, .09, .03, 'sine', 110); });
  at(W.paloma, a => sonPalomaCV(a, .6)); W.cuenta.forEach(t => at(t, a => planoSV(1568, a, .03, .006)));
  at(W.agua, a => { ruidoMN(a, 1.5, { type: 'bandpass', f: 480, f2: 900, q: .8, vol: .012, atk: .6, rel: .8, brown: true }); tone(1300, a + .7, .05, .006, 'sine', 800); tone(1700, a + 1.05, .04, .004, 'sine', 1000); });
  pajaros(CVPAS.estanque, CVPAS.nada, .5, 3.4); pajaros(CVPAS.lomejor, CVPAS.END, .4, 4);
  /* TODOS LOS DÍAS: la cocina: el horno (lecho), y la charanga detrás de la esquina. El pan de ayer: toc, toc. La masa madre burbujea. La banda acaba su pieza (¡chin-pún!, lejos)…
     el aire del horno… ¡TIC!: la esquina. Y SILENCIO: ni una nota hasta el plop (dos pasos, el ala, nada más). PLOP. «Hoy no.» El letrero. Y, cuando Ramiro habla, la banda vuelve,
     con el trío, muy bajo: tres frases y tres ecos */
  S(H.pan, 2, .2, a => { thump(a, .2, 250); noiseHit(a, .025, { type: 'bandpass', f: 1500, q: 2.5, vol: .07 }); tone(520, a, .04, .02, 'triangle', 400); }); H.burbujas.forEach((t, k) => at(t, a => sonBurbujaCV(a, .9 - .06 * k)));
  at(H.calor[0], a => ruidoMN(a, H.tic - H.calor[0], { type: 'highpass', f: 5200, vol: .002, vol2: .014, atk: .3, rel: .012 })); at(H.tic, a => ticEsquinaTN(a, 1));
  pasos(H.pasosR, 2, .14, .5, 600); at(H.ala, a => cloth(a, .3, .3)); at(H.plop, a => sonPlopCV(a, 1)); at(H.letrero, a => sonPipsCV(a, 14, .6));
  chaTocaCV(E, H.vuelve, N.calla1, [['C', 1.5], ['C', 2], ['D', 1.5, 6], ['L', 4], ['D', 3, 4], ['Z', 3]], { fin: 'pun' });
  /* FUERA CARETAS: el tablado: la llamada y el estribillo, y la banda acaba para que hable el alcalde. Tres premios: redoble y ¡chin-pún! (en el tercero, el del Ramiro de verdad,
     a la trompeta se le rompe la nota; risas); el primero, con su ta-ta-ta y el aplauso de la plaza. «¡...fuera caretas!»: redoble… TODAS LAS FEDORAS, y el paseíllo con toda la banda;
     la barra… y LA CHARANGA SE CORTA EN SECO, a media nota. Nada. La plaza da un paso atrás. Ramiro: dos pasos, y el sombrero. Sus cuatro frases, sobre nada. Carmen sube; el clavel.
     UNAS PALMAS, SOLAS (tres); luego tres vecinos; luego toda la plaza, y LA BANDA ENTERA ACOMPAÑA EL TEMA DE LA COPIA, a su paso, hasta la cadencia que ella no toca: ¡FA! */
  N.redobles.forEach(([a0, b0]) => at(a0, a => chaRedobleCV(a, b0 - a0, .15, .75))); cucuac(N.cucuac);
  at(N.premios[0], a => sonChinPunCV(a, .95, { falla: true })); at(N.premios[0] + 1.0, a => sonRisasCV(a, .6, .45, 4)); at(N.premios[1], a => sonChinPunCV(a, .95)); at(N.premios[2], a => sonChinPunCV(a, 1.1, { grande: true }));
  at(N.aplauso1, a => sonAplausoCV(a, N.aplauso1Fin - N.aplauso1, 1, { sube: .3, baja: .9 })); at(N.redobleFuera[0], a => chaRedobleCV(a, N.redobleFuera[1] - N.redobleFuera[0], .2, .9));
  at(N.fuera, a => { chaPlatilloCV(a, 1.1, true); whoosh(a, .3, .35, 600, 2000); cloth(a + .05, .3, .9); }); chaTocaCV(E, N.fuera, N.corte, [['A', 4]], { fin: 'corta' });
  at(N.scan[0], a => escanerTN(a, 1, N.scan[1] - N.scan[0])); at(N.pasoAtras, a => sonPasoAtrasCV(a, 1));
  N.pasos.forEach((t, k) => at(t, a => { stepTap(a, .4, 520); thump(a, .06, 150); })); at(N.sombrero, a => cloth(a, .25, .7)); S(N.sube, 3, .24, a => { stepTap(a, .3, 480); thump(a, .05, 160); });
  at(N.clavel, a => { nicSV(a, .5); tone(1500, a + .05, .05, .01, 'triangle', 1100); });
  at(N.palmas, a => sonPalmasCV(a, N.palmasTres - N.palmas - .1, 1, 1, 3)); at(N.palmasTres, a => sonPalmasCV(a, N.aplauso[0] - N.palmasTres + .5, .9, 3, 7));
  at(N.aplauso[0], a => sonAplausoCV(a, N.aplauso[1] - N.aplauso[0], 1.1, { sube: .8, baja: 4 }));
  temaCopiaSV(E, N.tema, N.tema + 4 * bar - .02, { una: true, v: .4, pedal: false }); acompCopiaCV(E, N.tema, { nivel: 'banda' });
  /* VOLVERÉ: la parada, de noche: grillos, el siete al ralentí, y la banda, que ya recoge: el trío, lejísimos. «Vuelve cuando quieras.»: se calla. La barra, despacio: no cambia
     nada. «Volveré.»: el acorde de hace tres semanas, y esta vez con su tercera. Sube: tac, tac, tac. «...Cuec.» «Cuec.» La puerta; el siete se va. Y LOS DOS TEMAS, JUNTOS Y EN
     MAYOR: el de ella, sin cambiar una nota; el de Ramiro, una tercera por encima; debajo, la banda, bajito. La cadencia cae en «...Cuac.» */
  at(R.motor, a => sonBusCV(a, R.sale + 6.5 - R.motor, .45, { sale: R.sale - R.motor })); chaTocaCV(E, R.charanga0, R.calla, [['C', 1.5], ['C', 2, 4]], {});
  for (let t = CVPAR.A + .4, k = 0; t < CVPAR.END - .5; k++) { const tt = t, f = 4100 + hsh(k, 3) * 500; if (tt < R.tema - .5 || tt > R.final + 1) at(tt, a => { for (let j = 0; j < 3; j++) tone(f, a + j * .055, .03, .006, 'sine'); }); t += .7 + 1.1 * hsh(k, 5); }
  at(R.elige[0], a => escanerTN(a, .7, R.elige[1] - R.elige[0])); at(R.acorde, a => { pad([41, 48, 53, 57, 62, 65], a, 3.4, .5); cuerdasMN([41, 53, 57], a, 2.2, .4, { atk: .3, rel: 1.2 }); mbox(74, a, .26); mbox(69, a + .02, .2); });
  tacs(R.tacs, .6, .25); at(R.vuelve, a => nicSV(a, .7)); at(R.cuec, a => cuecMN(a, .8)); cuac(R.cuecR, .8, 245); at(R.puerta, a => puertaBusJ(a, .7));
  temaCopiaSV(E, R.tema, R.tema + 4 * bar - .02, { una: true, v: .34, pedal: false }); ramiroMayorCV(E, R.tema, { nivel: 'noche' }); acompCopiaCV(E, R.tema, { nivel: 'noche' }); cuac(R.cuac, .7, 300);
  /* NO CONSTA: la planta 100: el hilo musical gris de siempre, bajísimo. Ding-dong y el parte. «¿Lo plastifico?»: y donde tendría que sonar la barra… el hilo musical se para: nada.
     Vuelve. «Hacemos torrijas.»: cuatro notas del trío de la charanga, de muy lejos. «No consta.» Y se corta en seco */
  hiloMusicalMN(E, X.hilo, X.noScan, { v: .13 }); hiloMusicalMN(E, X.hueco[1], X.corte, { v: .13, c0: X.hiloCompas % 4 });
  at(X.ding, a => dingMN(a, .7)); [[0, 74], [.5, 77], [1, 82], [1.75, 81]].forEach(([d, n]) => at(X.torrijas + d, a => mbox(n, a, .13))); at(X.corte, a => click(a, 1.2));
  /* CARTEL: los dos temas, juntos y en mayor, con toda la banda y la caja; alguien escribe a boli «(los dos)»; y el golpe final: ¡FA! */
  temaCopiaSV(E, K.tema, K.golpe - .02, { una: true, v: .42, pedal: false }); ramiroMayorCV(E, K.tema, { nivel: 'cartel' }); acompCopiaCV(E, K.tema, { nivel: 'cartel' });
  at(K.boli[0], a => garabatoMN(a, 7, .9)); at(K.golpe, a => { timbalRR(a, .5, 41); mbox(81, a, .4); });
  return E; }
function filmAudioInitCV() { AU.vol = 3.8; const ac = AU.ac; CHA_CV.bus = null; CHA_CV.de = null;
  auBed('room', AU.brown, 'lowpass', 180, .5); auBed('hiss', AU.white, 'highpass', 7000, .5); auBed('viento', AU.white, 'bandpass', 700, .5); auBed('calle', AU.brown, 'lowpass', 260, .7); auBed('gente', AU.brown, 'bandpass', 700, .9);
  auBed('hojas', AU.white, 'bandpass', 3200, .6); auBed('agua', AU.brown, 'bandpass', 520, .8); auBed('fuego', AU.brown, 'lowpass', 320, .6);
  /* dos lechos con altura: el zumbido de los fluorescentes de Rejilla y el horno de Brasa y Bruma (grave y cálido: dos notas casi iguales, que baten despacio) */
  const tonal = (name, fs, lpf) => { const g = ac.createGain(), lp = ac.createBiquadFilter(); g.gain.value = 0; lp.type = 'lowpass'; lp.frequency.value = lpf; lp.connect(g); g.connect(AU.amb);
    for (const [f, k] of fs) { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f; og.gain.value = k; o.connect(og); og.connect(lp); o.start(0); } AU.bedL[name] = { g, fl: lp }; };
  tonal('zumbido', [[100, 1], [200, .5], [300, .2], [50, .5]], 2000); tonal('horno', [[82.4, 1], [82.62, .8], [110, .5], [164.9, .3], [220.4, .14]], 500); }
/* dónde estamos (decide el volumen y el filtro de la charanga, y los lechos): cien (la planta 100) · calleRejilla · titulos · plaza (la fiesta, de cerca) · plazaHabla (la plaza,
   debajo de quien habla) · llega (el siete y la Copia: la plaza contiene el aliento) · terraza · corro · duelo (la guardia, el amago y el número) · recuerdo y callaPlaza (callan) · paseo ·
   parque · banco · nada (el plano quieto: lo más lejos) · cocina (detrás de una esquina) · calla (del tic al plop; el hueco y el corte del epílogo) · tablado · tabladoHabla · tabladoTema (la banda acompaña a la Copia) ·
   noche · despedida · rejilla · cartel · fin */
function lugarCV(t) { const Y = SON_CV, Ls = [[CVPRO.bus, 'cien'], [CVPRO.END, 'calleRejilla'], [CVTTL.END, 'titulos'], [Y.CVPLZ.bando + .4, 'plaza'], [CVPLZ.bus, 'plazaHabla'], [CVPLZ.aplauso, 'llega'], [CVPLZ.nodisfraz, 'plaza'], [CVPLZ.END, 'plazaHabla'],
    [CVCON.END, 'terraza'], [CVESP.guardia, 'corro'], [CVESP.recuerdo, 'duelo'], [CVESP.primero - .3, 'recuerdo'], [CVESP.baja, 'callaPlaza'], [CVDEV.END, 'corro'],
    [CVPAS.estanque, 'paseo'], [CVPAS.banco, 'parque'], [CVPAS.nada, 'banco'], [CVPAS.lomejor, 'nada'], [CVPAS.END, 'banco'],
    [Y.CVHOR.tic - .05, 'cocina'], [Y.CVHOR.plop + 1.0, 'calla'], [CVHOR.END, 'cocina'], [CVCNC.doyfe, 'tablado'], [CVCNC.tercer - .5, 'tabladoHabla'], [Y.CVCNC.corte, 'tablado'], [Y.CVCNC.palmas - .1, 'callaPlaza'],
    [CVCNC.graciasRosa, 'tablado'], [CVCNC.END, 'tabladoTema'], [Y.CVPAR.tema - .3, 'noche'], [CVPAR.END, 'despedida'], [Y.CVEPI.hueco[0], 'rejilla'], [Y.CVEPI.hueco[1], 'calla'], [Y.CVEPI.corte, 'rejilla'], [CVEPI.END, 'calla'], [CVCAR.END, 'cartel']];
  for (const [b, n] of Ls) if (t < b) return n; return 'fin'; }
/* los ambientes, por debajo de todo; en los silencios del guion se van casi del todo, y deprisa */
const AMB_CV = { room: { cien: .007, rejilla: .008, cocina: .008, calla: .001 }, zumbido: { cien: .0025, rejilla: .003 }, calle: { calleRejilla: .014, plaza: .004, plazaHabla: .003, noche: .006, despedida: .006, cartel: .003 },
  viento: { cien: .002, calleRejilla: .004, plaza: .003, plazaHabla: .002, llega: .003, terraza: .002, corro: .002, duelo: .002, callaPlaza: .0025, paseo: .003, parque: .004, banco: .003, nada: .003, tablado: .003, tabladoHabla: .002, tabladoTema: .002, noche: .003, despedida: .003, cartel: .002 },
  gente: { plaza: .013, plazaHabla: .009, llega: .004, terraza: .008, corro: .009, duelo: .006, callaPlaza: .0012, paseo: .006, tablado: .014, tabladoHabla: .009, tabladoTema: .011, cartel: .004 },
  hojas: { paseo: .001, parque: .003, banco: .0025, nada: .002, noche: .001 }, agua: { parque: .008, banco: .005, nada: .0045 }, horno: { cocina: .0028 }, fuego: { cocina: .007, calla: .0007 } };
const CORTES_CV = [SON_CV.CVHOR.tic - .05, SON_CV.CVCNC.corte, SON_CV.CVEPI.hueco[0], SON_CV.CVEPI.corte, CVESP.recuerdo, CVPLZ.aplauso, SON_CV.CVCNC.palmas - .1, CVTTL.END, CVEPI.END];
function filmBedsCV(t, n) { const P = lugarCV(t), L = LUG_CV[P] || LUG_CV.fin, C = CHA_CV, tc = CORTES_CV.some(x => Math.abs(t - x) < .7) ? .05 : .35;
  bedSet('hiss', L.calla ? .0006 : .0025, n, tc); for (const k in AMB_CV) bedSet(k, AMB_CV[k][P] ?? 0, n, tc);
  C.lug = P; chaBusCV(); C.g.gain.setTargetAtTime(L.v, n, tc); C.lp.frequency.setTargetAtTime(L.f, n, tc); C.hp.frequency.setTargetAtTime(L.h, n, tc); }
